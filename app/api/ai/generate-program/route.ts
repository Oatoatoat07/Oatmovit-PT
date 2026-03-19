import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const { clientId } = await req.json()
    if (!clientId) return NextResponse.json({ error: 'clientId required' }, { status: 400 })

    const supabase = await createClient()

    // Auth check
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    // Get client profile
    const { data: client } = await supabase
      .from('client_profiles')
      .select(`*, profiles:user_id (full_name)`)
      .eq('user_id', clientId)
      .eq('trainer_id', user.id)
      .single()

    if (!client) return NextResponse.json({ error: 'Client not found' }, { status: 404 })

    // Get available exercises
    const { data: exercises } = await supabase
      .from('exercises')
      .select('id, name_th, name_en, muscle_group, equipment')
      .limit(80)

    const clientProfile = client.profiles as { full_name: string } | null
    const exerciseList = (exercises ?? []).slice(0, 80)

    // Build prompt
    const systemPrompt = `คุณเป็น AI Personal Trainer ผู้เชี่ยวชาญ ช่วยออกแบบโปรแกรมออกกำลังกายที่เหมาะสมกับลูกค้าแต่ละคน
ตอบเป็น JSON เท่านั้น ไม่มี markdown หรือ code block`

    const userPrompt = `ออกแบบโปรแกรมออกกำลังกาย 4 สัปดาห์สำหรับลูกค้าต่อไปนี้:

ชื่อ: ${clientProfile?.full_name}
เป้าหมาย: ${client.primary_goal}
ระดับ: ${client.experience_level}
น้ำหนักปัจจุบัน: ${client.current_weight_kg ?? 'ไม่ระบุ'} kg
เป้าหมายน้ำหนัก: ${client.target_weight_kg ?? 'ไม่ระบุ'} kg
อุปกรณ์ที่มี: ${client.available_equipment?.join(', ') ?? 'ไม่ระบุ'}
ข้อจำกัดสุขภาพ: ${client.health_limitations?.join(', ') || 'ไม่มี'}

รายการท่าออกกำลังกายที่มีในระบบ (ใช้เฉพาะ id จากรายการนี้):
${exerciseList.map(e => `- id: "${e.id}", ชื่อ: ${e.name_th}, กล้ามเนื้อ: ${e.muscle_group}, อุปกรณ์: ${e.equipment}`).join('\n')}

ส่งกลับ JSON format นี้:
{
  "name": "ชื่อโปรแกรม",
  "notes": "คำแนะนำสำหรับลูกค้า",
  "workouts": [
    {
      "day_number": 1,
      "name": "ชื่อวัน เช่น Day 1 - Push",
      "exercises": [
        {
          "exercise_id": "uuid จากรายการข้างบน",
          "exercise_name": "ชื่อท่า",
          "sets": 3,
          "reps_min": 8,
          "reps_max": 12,
          "rest_seconds": 60,
          "notes": "คำแนะนำเพิ่มเติม (ถ้ามี)"
        }
      ]
    }
  ]
}

สร้าง 3-5 วันเทรนต่อสัปดาห์ เหมาะกับระดับและเป้าหมายของลูกค้า`

    const GLM_API_KEY = process.env.GLM_API_KEY
    if (!GLM_API_KEY || GLM_API_KEY === 'PASTE_YOUR_GLM_API_KEY_HERE') {
      return NextResponse.json({ error: 'GLM_API_KEY ยังไม่ได้ตั้งค่า กรุณาเพิ่ม key ใน .env.local' }, { status: 503 })
    }

    const glmRes = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GLM_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'glm-4',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 4000,
      }),
    })

    if (!glmRes.ok) {
      const err = await glmRes.text()
      console.error('GLM error:', err)
      return NextResponse.json({ error: 'GLM API error' }, { status: 502 })
    }

    const glmData = await glmRes.json()
    const content = glmData.choices?.[0]?.message?.content ?? ''

    // Parse JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (!jsonMatch) return NextResponse.json({ error: 'Invalid AI response' }, { status: 502 })

    const program = JSON.parse(jsonMatch[0])
    return NextResponse.json(program)
  } catch (err) {
    console.error('generate-program error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
