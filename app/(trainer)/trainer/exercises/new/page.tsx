'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

const MUSCLES = ['chest','back','shoulders','biceps','triceps','forearms','quads','hamstrings','glutes','calves','core','full_body','cardio']
const EQUIPMENT = ['barbell','dumbbell','cable','machine','bodyweight','kettlebell','resistance_band','smith_machine','trx','cardio_machine','other']
const DIFFICULTIES = ['beginner','intermediate','advanced']

const MUSCLE_TH: Record<string,string> = {
  chest:'อก', back:'หลัง', shoulders:'ไหล่', biceps:'ไบเซ็ป', triceps:'ไตรเซ็ป',
  forearms:'ปลายแขน', quads:'ต้นขาหน้า', hamstrings:'ต้นขาหลัง', glutes:'สะโพก',
  calves:'น่อง', core:'แกนกลาง', full_body:'เต็มร่างกาย', cardio:'คาร์ดิโอ',
}
const EQUIP_TH: Record<string,string> = {
  barbell:'บาร์เบล', dumbbell:'ดัมเบล', cable:'เคเบิล', machine:'เครื่อง',
  bodyweight:'น้ำหนักตัวเอง', kettlebell:'เคตเทิลเบล', resistance_band:'แบนด์',
  smith_machine:'สมิทแมชชีน', trx:'TRX', cardio_machine:'เครื่องคาร์ดิโอ', other:'อื่นๆ',
}

export default function NewExercisePage() {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: '',
    name_th: '',
    primary_muscle: 'chest',
    equipment: 'barbell',
    difficulty: 'beginner',
    video_url: '',
    instructions: '',
    instructions_th: '',
    tips: '',
    is_compound: false,
    tags: '',
  })

  function set(field: string, value: string | boolean) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const tags = form.tags.split(',').map(t => t.trim()).filter(Boolean)

    const { error } = await supabase.from('exercises').insert({
      name: form.name,
      name_th: form.name_th || null,
      primary_muscle: form.primary_muscle,
      equipment: form.equipment,
      difficulty: form.difficulty,
      video_url: form.video_url || null,
      instructions: form.instructions || null,
      instructions_th: form.instructions_th || null,
      tips: form.tips || null,
      is_compound: form.is_compound,
      is_custom: true,
      tags,
    })

    if (error) {
      setError('เกิดข้อผิดพลาด: ' + error.message)
      setLoading(false)
      return
    }

    router.push('/trainer/exercises')
    router.refresh()
  }

  return (
    <div className="p-6 max-w-2xl">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/trainer/exercises" className="text-[#A0A0A0] hover:text-white transition-colors text-sm">
          ← กลับ
        </Link>
        <h1 className="text-2xl font-bold text-white font-['Prompt']">เพิ่มท่าใหม่</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-[#A0A0A0] mb-1">ชื่อท่า (EN) *</label>
            <input type="text" value={form.name} onChange={e => set('name', e.target.value)} required
              className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#FF6B2B]" />
          </div>
          <div>
            <label className="block text-sm text-[#A0A0A0] mb-1">ชื่อท่า (TH)</label>
            <input type="text" value={form.name_th} onChange={e => set('name_th', e.target.value)}
              className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#FF6B2B]" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-[#A0A0A0] mb-1">กล้ามเนื้อหลัก *</label>
            <select value={form.primary_muscle} onChange={e => set('primary_muscle', e.target.value)}
              className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#FF6B2B]">
              {MUSCLES.map(m => <option key={m} value={m}>{MUSCLE_TH[m] ?? m}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#A0A0A0] mb-1">อุปกรณ์ *</label>
            <select value={form.equipment} onChange={e => set('equipment', e.target.value)}
              className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#FF6B2B]">
              {EQUIPMENT.map(eq => <option key={eq} value={eq}>{EQUIP_TH[eq] ?? eq}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#A0A0A0] mb-1">ระดับ *</label>
            <select value={form.difficulty} onChange={e => set('difficulty', e.target.value)}
              className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#FF6B2B]">
              {DIFFICULTIES.map(d => <option key={d} value={d}>{d === 'beginner' ? 'เริ่มต้น' : d === 'intermediate' ? 'กลาง' : 'สูง'}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm text-[#A0A0A0] mb-1">URL วิดีโอ YouTube (unlisted)</label>
          <input type="url" value={form.video_url} onChange={e => set('video_url', e.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#FF6B2B]" />
        </div>

        <div>
          <label className="block text-sm text-[#A0A0A0] mb-1">วิธีทำ (EN)</label>
          <textarea value={form.instructions} onChange={e => set('instructions', e.target.value)} rows={3}
            className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#FF6B2B] resize-none" />
        </div>

        <div>
          <label className="block text-sm text-[#A0A0A0] mb-1">วิธีทำ (TH)</label>
          <textarea value={form.instructions_th} onChange={e => set('instructions_th', e.target.value)} rows={3}
            className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#FF6B2B] resize-none" />
        </div>

        <div>
          <label className="block text-sm text-[#A0A0A0] mb-1">เคล็ดลับจากโค้ช</label>
          <textarea value={form.tips} onChange={e => set('tips', e.target.value)} rows={2}
            className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#FF6B2B] resize-none" />
        </div>

        <div>
          <label className="block text-sm text-[#A0A0A0] mb-1">แท็ก (คั่นด้วยจุลภาค)</label>
          <input type="text" value={form.tags} onChange={e => set('tags', e.target.value)}
            placeholder="chest, push, barbell"
            className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#FF6B2B]" />
        </div>

        <div className="flex items-center gap-3">
          <button type="button" onClick={() => set('is_compound', !form.is_compound)}
            className={`w-12 h-6 rounded-full transition-colors ${form.is_compound ? 'bg-[#FF6B2B]' : 'bg-[#2A2A2A]'}`}>
            <span className={`block w-5 h-5 bg-white rounded-full mx-0.5 transition-transform ${form.is_compound ? 'translate-x-6' : ''}`} />
          </button>
          <label className="text-sm text-[#A0A0A0]">ท่า Compound (หลายกล้ามเนื้อ)</label>
        </div>

        {error && <p className="text-[#EF4444] text-sm">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading}
            className="px-6 py-3 bg-[#FF6B2B] hover:bg-[#E05A1F] disabled:opacity-50 text-white font-semibold rounded-xl transition-colors">
            {loading ? 'กำลังบันทึก...' : 'บันทึกท่า'}
          </button>
          <Link href="/trainer/exercises"
            className="px-6 py-3 bg-[#1A1A1A] hover:bg-[#2A2A2A] text-[#A0A0A0] font-semibold rounded-xl transition-colors flex items-center">
            ยกเลิก
          </Link>
        </div>
      </form>
    </div>
  )
}
