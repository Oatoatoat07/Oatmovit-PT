'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

const GOALS = [
  { value: 'fat_loss', label: 'ลดไขมัน', emoji: '🔥' },
  { value: 'muscle_gain', label: 'เพิ่มกล้ามเนื้อ', emoji: '💪' },
  { value: 'body_recomp', label: 'ฟิตหุ่น', emoji: '⚡' },
  { value: 'strength', label: 'เพิ่มความแข็งแรง', emoji: '🏋️' },
  { value: 'general_fitness', label: 'ฟิตเนสทั่วไป', emoji: '🏃' },
]

const EQUIPMENT_OPTIONS = [
  { value: 'barbell', label: 'Barbell' },
  { value: 'dumbbell', label: 'Dumbbell' },
  { value: 'cable', label: 'Cable Machine' },
  { value: 'smith_machine', label: 'Smith Machine' },
  { value: 'bodyweight', label: 'Bodyweight Only' },
  { value: 'resistance_band', label: 'Resistance Bands' },
  { value: 'kettlebell', label: 'Kettlebell' },
]

const STEPS = ['เป้าหมาย', 'ข้อมูลร่างกาย', 'ประสบการณ์', 'ไลฟ์สไตล์', 'สุขภาพ']

export default function OnboardingPage() {
  const router = useRouter()
  const supabase = createClient()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)

  const [data, setData] = useState({
    primary_goal: '',
    secondary_goal: '',
    gender: '',
    age: '',
    height_cm: '',
    weight_kg: '',
    body_fat_percent: '',
    experience: 'beginner',
    training_days_per_week: 3,
    session_duration_minutes: 60,
    available_equipment: ['bodyweight'] as string[],
    occupation: '',
    daily_activity_level: 'sedentary',
    sleep_hours_avg: 7,
    stress_level: 'moderate',
    injuries: '',
    medical_conditions: '',
  })

  function set(field: string, value: string | number | string[]) {
    setData(prev => ({ ...prev, [field]: value }))
  }

  function toggleEquipment(val: string) {
    const current = data.available_equipment
    if (val === 'full_gym') {
      set('available_equipment', ['barbell', 'dumbbell', 'cable', 'machine', 'smith_machine', 'kettlebell', 'resistance_band', 'trx', 'cardio_machine'])
      return
    }
    if (current.includes(val)) {
      set('available_equipment', current.filter(e => e !== val))
    } else {
      set('available_equipment', [...current, val])
    }
  }

  async function handleSubmit() {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    await supabase.from('client_profiles').update({
      primary_goal: data.primary_goal || null,
      secondary_goal: data.secondary_goal || null,
      gender: data.gender || null,
      age: data.age ? parseInt(data.age) : null,
      height_cm: data.height_cm ? parseFloat(data.height_cm) : null,
      weight_kg: data.weight_kg ? parseFloat(data.weight_kg) : null,
      body_fat_percent: data.body_fat_percent ? parseFloat(data.body_fat_percent) : null,
      experience: data.experience,
      training_days_per_week: data.training_days_per_week,
      session_duration_minutes: data.session_duration_minutes,
      available_equipment: data.available_equipment,
      occupation: data.occupation || null,
      daily_activity_level: data.daily_activity_level,
      sleep_hours_avg: data.sleep_hours_avg,
      stress_level: data.stress_level,
      injuries: data.injuries || null,
      medical_conditions: data.medical_conditions || null,
      status: 'onboarding',
      onboarding_completed: true,
      onboarding_completed_at: new Date().toISOString(),
    }).eq('user_id', user.id)

    router.push('/dashboard')
    router.refresh()
  }

  const progress = ((step + 1) / STEPS.length) * 100

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col">
      {/* Progress bar */}
      <div className="h-1 bg-[#2A2A2A]">
        <div className="h-full bg-[#FF6B2B] transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      <div className="flex-1 flex flex-col px-5 py-6 max-w-lg mx-auto w-full">
        {/* Header */}
        <div className="mb-6">
          <div className="flex gap-1 mb-4">
            {STEPS.map((s, i) => (
              <div key={s} className={`flex-1 h-1 rounded-full transition-colors ${i <= step ? 'bg-[#FF6B2B]' : 'bg-[#2A2A2A]'}`} />
            ))}
          </div>
          <p className="text-[#A0A0A0] text-sm">ขั้นตอนที่ {step + 1} จาก {STEPS.length}</p>
          <h1 className="text-2xl font-bold text-white font-['Prompt'] mt-1">{STEPS[step]}</h1>
        </div>

        {/* Step content */}
        <div className="flex-1">
          {step === 0 && (
            <div className="space-y-4">
              <p className="text-[#A0A0A0] text-sm">เป้าหมายหลักของคุณคืออะไร?</p>
              <div className="space-y-2">
                {GOALS.map(g => (
                  <button key={g.value} onClick={() => set('primary_goal', g.value)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-colors text-left ${
                      data.primary_goal === g.value
                        ? 'bg-[#FF6B2B]/10 border-[#FF6B2B] text-white'
                        : 'bg-[#1A1A1A] border-[#2A2A2A] text-[#A0A0A0] hover:border-[#3A3A3A]'
                    }`}>
                    <span className="text-2xl">{g.emoji}</span>
                    <span className="font-medium">{g.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <p className="text-[#A0A0A0] text-sm mb-2">เพศ</p>
                <div className="flex gap-2">
                  {[['male','ชาย'],['female','หญิง'],['other','อื่นๆ']].map(([v,l]) => (
                    <button key={v} onClick={() => set('gender', v)}
                      className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                        data.gender === v ? 'bg-[#FF6B2B]/10 border-[#FF6B2B] text-white' : 'bg-[#1A1A1A] border-[#2A2A2A] text-[#A0A0A0]'
                      }`}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="อายุ (ปี)" value={data.age} onChange={v => set('age', v)} type="number" placeholder="25" />
                <Field label="ส่วนสูง (cm)" value={data.height_cm} onChange={v => set('height_cm', v)} type="number" placeholder="170" />
                <Field label="น้ำหนัก (kg)" value={data.weight_kg} onChange={v => set('weight_kg', v)} type="number" placeholder="70" />
                <Field label="ไขมัน % (ถ้าทราบ)" value={data.body_fat_percent} onChange={v => set('body_fat_percent', v)} type="number" placeholder="ไม่ทราบ" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <p className="text-[#A0A0A0] text-sm mb-2">ระดับประสบการณ์</p>
                <div className="space-y-2">
                  {[
                    ['beginner','เพิ่งเริ่มต้น','ไม่เคยเวทเทรนมาก่อน'],
                    ['intermediate','พอมีประสบการณ์','เคยเทรน 6 เดือน+'],
                    ['advanced','มีประสบการณ์','เทรนมา 2 ปี+'],
                  ].map(([v,l,d]) => (
                    <button key={v} onClick={() => set('experience', v)}
                      className={`w-full flex flex-col px-4 py-3 rounded-xl border text-left transition-colors ${
                        data.experience === v ? 'bg-[#FF6B2B]/10 border-[#FF6B2B]' : 'bg-[#1A1A1A] border-[#2A2A2A] hover:border-[#3A3A3A]'
                      }`}>
                      <span className="font-medium text-white text-sm">{l}</span>
                      <span className="text-[#A0A0A0] text-xs mt-0.5">{d}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[#A0A0A0] text-sm mb-2">เทรนกี่วันต่อสัปดาห์? <span className="text-white font-bold">{data.training_days_per_week} วัน</span></p>
                <input type="range" min={2} max={6} value={data.training_days_per_week}
                  onChange={e => set('training_days_per_week', parseInt(e.target.value))}
                  className="w-full accent-[#FF6B2B]" />
              </div>
              <div>
                <p className="text-[#A0A0A0] text-sm mb-2">ระยะเวลาต่อครั้ง</p>
                <div className="flex gap-2">
                  {[30,45,60,90].map(m => (
                    <button key={m} onClick={() => set('session_duration_minutes', m)}
                      className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                        data.session_duration_minutes === m ? 'bg-[#FF6B2B]/10 border-[#FF6B2B] text-white' : 'bg-[#1A1A1A] border-[#2A2A2A] text-[#A0A0A0]'
                      }`}>
                      {m} นาที
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[#A0A0A0] text-sm mb-2">อุปกรณ์ที่มี</p>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => toggleEquipment('full_gym')}
                    className="col-span-2 py-2.5 rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] text-[#A0A0A0] text-sm hover:border-[#FF6B2B] transition-colors">
                    🏢 Full Gym (มีทุกอย่าง)
                  </button>
                  {EQUIPMENT_OPTIONS.map(eq => (
                    <button key={eq.value} onClick={() => toggleEquipment(eq.value)}
                      className={`py-2.5 rounded-xl border text-sm transition-colors ${
                        data.available_equipment.includes(eq.value)
                          ? 'bg-[#FF6B2B]/10 border-[#FF6B2B] text-white'
                          : 'bg-[#1A1A1A] border-[#2A2A2A] text-[#A0A0A0]'
                      }`}>
                      {eq.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <Field label="อาชีพ" value={data.occupation} onChange={v => set('occupation', v)} placeholder="พนักงานออฟฟิศ" />
              <div>
                <p className="text-[#A0A0A0] text-sm mb-2">ความเคลื่อนไหวในชีวิตประจำวัน</p>
                <div className="space-y-2">
                  {[
                    ['sedentary','นั่งทำงานทั้งวัน'],
                    ['lightly_active','เดินบ้าง'],
                    ['active','ค่อนข้างเคลื่อนไหว'],
                    ['very_active','ใช้แรงงานหนัก'],
                  ].map(([v,l]) => (
                    <button key={v} onClick={() => set('daily_activity_level', v)}
                      className={`w-full flex px-4 py-3 rounded-xl border text-left text-sm transition-colors ${
                        data.daily_activity_level === v ? 'bg-[#FF6B2B]/10 border-[#FF6B2B] text-white' : 'bg-[#1A1A1A] border-[#2A2A2A] text-[#A0A0A0]'
                      }`}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[#A0A0A0] text-sm mb-2">นอนเฉลี่ยกี่ชั่วโมง? <span className="text-white font-bold">{data.sleep_hours_avg} ชม.</span></p>
                <input type="range" min={4} max={10} step={0.5} value={data.sleep_hours_avg}
                  onChange={e => set('sleep_hours_avg', parseFloat(e.target.value))}
                  className="w-full accent-[#FF6B2B]" />
              </div>
              <div>
                <p className="text-[#A0A0A0] text-sm mb-2">ระดับความเครียด</p>
                <div className="flex gap-2">
                  {[['low','ต่ำ'],['moderate','ปานกลาง'],['high','สูง']].map(([v,l]) => (
                    <button key={v} onClick={() => set('stress_level', v)}
                      className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                        data.stress_level === v ? 'bg-[#FF6B2B]/10 border-[#FF6B2B] text-white' : 'bg-[#1A1A1A] border-[#2A2A2A] text-[#A0A0A0]'
                      }`}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#A0A0A0] mb-1">มีอาการบาดเจ็บหรือเจ็บตรงไหนไหม?</label>
                <textarea value={data.injuries} onChange={e => set('injuries', e.target.value)} rows={3}
                  placeholder="เช่น เข่าซ้ายปวด ไหล่ขวาเคยผ่าตัด..."
                  className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#FF6B2B] resize-none text-sm" />
              </div>
              <div>
                <label className="block text-sm text-[#A0A0A0] mb-1">มีโรคประจำตัวไหม?</label>
                <textarea value={data.medical_conditions} onChange={e => set('medical_conditions', e.target.value)} rows={3}
                  placeholder="เช่น เบาหวาน ความดัน หัวใจ..."
                  className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#FF6B2B] resize-none text-sm" />
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex gap-3 mt-8">
          {step > 0 && (
            <button onClick={() => setStep(s => s - 1)}
              className="px-6 py-3 bg-[#1A1A1A] border border-[#2A2A2A] text-white font-semibold rounded-xl">
              ← ย้อนกลับ
            </button>
          )}
          {step < STEPS.length - 1 ? (
            <button onClick={() => setStep(s => s + 1)}
              disabled={step === 0 && !data.primary_goal}
              className="flex-1 py-3 bg-[#FF6B2B] hover:bg-[#E05A1F] disabled:opacity-40 text-white font-semibold rounded-xl transition-colors">
              ถัดไป →
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={loading}
              className="flex-1 py-3 bg-[#FF6B2B] hover:bg-[#E05A1F] disabled:opacity-50 text-white font-bold rounded-xl transition-colors">
              {loading ? 'กำลังส่ง...' : 'ส่งข้อมูล ✓'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, type = 'text', placeholder }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string
}) {
  return (
    <div>
      <label className="block text-sm text-[#A0A0A0] mb-1">{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#FF6B2B] text-sm" />
    </div>
  )
}
