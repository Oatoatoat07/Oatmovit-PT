'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

type Exercise = {
  id: string
  name_th: string
  name_en: string
  muscle_group: string
  equipment: string
}

type WorkoutDay = {
  day_number: number
  name: string
  exercises: WorkoutExercise[]
}

type WorkoutExercise = {
  exercise_id: string
  exercise_name: string
  sets: number
  reps_min: number
  reps_max: number
  rest_seconds: number
  notes: string
}

type Client = {
  user_id: string
  profiles: { full_name: string } | null
  primary_goal?: string
  experience_level?: string
  current_weight_kg?: number
  available_equipment?: string[]
}

type Props = {
  trainerId: string
  clients: { user_id: string; profiles: { full_name: string } | null }[]
  exercises: Exercise[]
  preselectedClientId?: string
  preselectedClient?: Client | null
}

const DAYS_OF_WEEK = ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์', 'อาทิตย์']

export default function ProgramBuilder({ trainerId, clients, exercises, preselectedClientId, preselectedClient }: Props) {
  const router = useRouter()
  const supabase = createClient()

  const [saving, setSaving] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [selectedClientId, setSelectedClientId] = useState(preselectedClientId ?? '')
  const [name, setName] = useState('')
  const [durationWeeks, setDurationWeeks] = useState(4)
  const [startDate, setStartDate] = useState('')
  const [trainerNotes, setTrainerNotes] = useState('')
  const [workouts, setWorkouts] = useState<WorkoutDay[]>([
    { day_number: 1, name: 'วันที่ 1', exercises: [] },
  ])
  const [exerciseSearch, setExerciseSearch] = useState('')
  const [activeDay, setActiveDay] = useState(0)
  const [error, setError] = useState('')

  const selectedClient = preselectedClient ?? clients.find(c => c.user_id === selectedClientId) as Client | undefined

  // Filter exercises for picker
  const filteredExercises = exercises.filter(ex =>
    exerciseSearch === '' ||
    ex.name_th.includes(exerciseSearch) ||
    ex.name_en.toLowerCase().includes(exerciseSearch.toLowerCase()) ||
    ex.muscle_group.includes(exerciseSearch)
  ).slice(0, 30)

  function addWorkoutDay() {
    setWorkouts(prev => [...prev, {
      day_number: prev.length + 1,
      name: `วันที่ ${prev.length + 1}`,
      exercises: [],
    }])
  }

  function removeWorkoutDay(idx: number) {
    setWorkouts(prev => prev.filter((_, i) => i !== idx).map((d, i) => ({ ...d, day_number: i + 1 })))
    if (activeDay >= idx) setActiveDay(Math.max(0, activeDay - 1))
  }

  function addExerciseToDay(ex: Exercise) {
    setWorkouts(prev => prev.map((day, i) =>
      i === activeDay
        ? { ...day, exercises: [...day.exercises, { exercise_id: ex.id, exercise_name: ex.name_th, sets: 3, reps_min: 8, reps_max: 12, rest_seconds: 60, notes: '' }] }
        : day
    ))
  }

  function updateExercise(dayIdx: number, exIdx: number, field: keyof WorkoutExercise, value: string | number) {
    setWorkouts(prev => prev.map((day, di) =>
      di === dayIdx
        ? { ...day, exercises: day.exercises.map((ex, ei) => ei === exIdx ? { ...ex, [field]: value } : ex) }
        : day
    ))
  }

  function removeExercise(dayIdx: number, exIdx: number) {
    setWorkouts(prev => prev.map((day, di) =>
      di === dayIdx ? { ...day, exercises: day.exercises.filter((_, ei) => ei !== exIdx) } : day
    ))
  }

  async function handleGenerateAI() {
    if (!selectedClientId) { setError('กรุณาเลือกลูกค้าก่อน'); return }
    setGenerating(true)
    setError('')
    try {
      const res = await fetch('/api/ai/generate-program', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientId: selectedClientId }),
      })
      if (!res.ok) throw new Error('AI generation failed')
      const data = await res.json()
      if (data.name) setName(data.name)
      if (data.workouts) setWorkouts(data.workouts)
      if (data.notes) setTrainerNotes(data.notes)
    } catch {
      setError('ไม่สามารถสร้างโปรแกรมด้วย AI ได้ในขณะนี้ — กรุณาสร้างด้วยตนเอง')
    } finally {
      setGenerating(false)
    }
  }

  async function handleSave(status: 'draft' | 'active') {
    if (!selectedClientId) { setError('กรุณาเลือกลูกค้า'); return }
    if (!name.trim()) { setError('กรุณาใส่ชื่อโปรแกรม'); return }
    setSaving(true)
    setError('')
    try {
      // 1. Create program
      const endDate = startDate && durationWeeks
        ? new Date(new Date(startDate).getTime() + durationWeeks * 7 * 86400000).toISOString().split('T')[0]
        : null

      const { data: program, error: progErr } = await supabase
        .from('programs')
        .insert({ trainer_id: trainerId, client_id: selectedClientId, name, status, duration_weeks: durationWeeks, start_date: startDate || null, end_date: endDate, trainer_notes: trainerNotes || null })
        .select()
        .single()
      if (progErr || !program) throw new Error(progErr?.message)

      // 2. Insert workouts
      for (const day of workouts) {
        if (day.exercises.length === 0) continue
        const { data: workout, error: wErr } = await supabase
          .from('program_workouts')
          .insert({ program_id: program.id, day_number: day.day_number, name: day.name })
          .select()
          .single()
        if (wErr || !workout) throw new Error(wErr?.message)

        // 3. Insert exercises
        const exRows = day.exercises.map((ex, i) => ({
          workout_id: workout.id,
          exercise_id: ex.exercise_id,
          order_index: i,
          sets: ex.sets,
          reps_min: ex.reps_min,
          reps_max: ex.reps_max,
          rest_seconds: ex.rest_seconds,
          notes: ex.notes || null,
        }))
        if (exRows.length > 0) {
          const { error: exErr } = await supabase.from('workout_exercises').insert(exRows)
          if (exErr) throw new Error(exErr.message)
        }
      }

      router.push(`/trainer/programs/${program.id}`)
    } catch (err) {
      setError(`บันทึกไม่สำเร็จ: ${(err as Error).message}`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold font-['Prompt']" style={{ color: 'var(--color-text-primary)' }}>สร้างโปรแกรม</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--color-text-muted)' }}>ออกแบบโปรแกรมเทรนให้ลูกค้า</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={handleGenerateAI} disabled={generating || !selectedClientId}
            className="px-4 py-2 rounded-xl text-sm font-semibold border transition-all disabled:opacity-40 flex items-center gap-2"
            style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)', backgroundColor: 'transparent' }}>
            {generating ? (
              <><span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />กำลังสร้าง...</>
            ) : '✨ สร้างด้วย AI'}
          </button>
          <button onClick={() => handleSave('draft')} disabled={saving}
            className="px-4 py-2 rounded-xl text-sm font-semibold border transition-all disabled:opacity-40"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
            บันทึกร่าง
          </button>
          <button onClick={() => handleSave('active')} disabled={saving}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80 disabled:opacity-40"
            style={{ background: 'var(--color-primary-gradient, var(--color-primary))' }}>
            {saving ? 'กำลังบันทึก...' : 'เปิดใช้งาน'}
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-xl text-sm text-[#DC2626] bg-[#DC2626]/10">{error}</div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Program Info */}
        <div className="space-y-4">
          {/* Client */}
          <div className="rounded-2xl border p-5" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
            <h2 className="font-semibold mb-4 font-['Prompt']" style={{ color: 'var(--color-text-primary)' }}>ข้อมูลโปรแกรม</h2>

            <label className="block mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--color-text-muted)' }}>ลูกค้า *</span>
              <select
                value={selectedClientId}
                onChange={e => setSelectedClientId(e.target.value)}
                disabled={!!preselectedClientId}
                className="w-full rounded-xl px-3 py-2.5 text-sm border focus:outline-none focus:ring-2 transition-colors disabled:opacity-60"
                style={{ backgroundColor: 'var(--color-bg-tertiary)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}>
                <option value="">เลือกลูกค้า...</option>
                {clients.map(c => (
                  <option key={c.user_id} value={c.user_id}>
                    {(c.profiles as { full_name: string } | null)?.full_name ?? c.user_id}
                  </option>
                ))}
              </select>
            </label>

            <label className="block mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--color-text-muted)' }}>ชื่อโปรแกรม *</span>
              <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="เช่น โปรแกรมลดไขมัน 4 สัปดาห์"
                className="w-full rounded-xl px-3 py-2.5 text-sm border focus:outline-none transition-colors"
                style={{ backgroundColor: 'var(--color-bg-tertiary)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }} />
            </label>

            <label className="block mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--color-text-muted)' }}>ระยะเวลา (สัปดาห์)</span>
              <input type="number" value={durationWeeks} onChange={e => setDurationWeeks(Number(e.target.value))} min={1} max={52}
                className="w-full rounded-xl px-3 py-2.5 text-sm border focus:outline-none transition-colors"
                style={{ backgroundColor: 'var(--color-bg-tertiary)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }} />
            </label>

            <label className="block mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--color-text-muted)' }}>วันเริ่มต้น</span>
              <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
                className="w-full rounded-xl px-3 py-2.5 text-sm border focus:outline-none transition-colors"
                style={{ backgroundColor: 'var(--color-bg-tertiary)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }} />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--color-text-muted)' }}>หมายเหตุเทรนเนอร์</span>
              <textarea value={trainerNotes} onChange={e => setTrainerNotes(e.target.value)} rows={3} placeholder="คำแนะนำพิเศษ..."
                className="w-full rounded-xl px-3 py-2.5 text-sm border focus:outline-none transition-colors resize-none"
                style={{ backgroundColor: 'var(--color-bg-tertiary)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }} />
            </label>
          </div>

          {/* Client info preview */}
          {selectedClient && (
            <div className="rounded-2xl border p-4" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--color-text-muted)' }}>ข้อมูลลูกค้า</p>
              <div className="space-y-2 text-sm">
                {[
                  { k: 'เป้าหมาย', v: (selectedClient as Client).primary_goal?.replace('_', ' ') },
                  { k: 'ระดับ', v: (selectedClient as Client).experience_level },
                  { k: 'น้ำหนัก', v: (selectedClient as Client).current_weight_kg ? `${(selectedClient as Client).current_weight_kg} kg` : null },
                ].filter(x => x.v).map(({ k, v }) => (
                  <div key={k} className="flex justify-between">
                    <span style={{ color: 'var(--color-text-muted)' }}>{k}</span>
                    <span style={{ color: 'var(--color-text-primary)' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Exercise Picker */}
          <div className="rounded-2xl border p-4" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--color-text-muted)' }}>เพิ่มท่าออกกำลังกาย</p>
            <input
              type="text"
              value={exerciseSearch}
              onChange={e => setExerciseSearch(e.target.value)}
              placeholder="ค้นหาท่า..."
              className="w-full rounded-xl px-3 py-2 text-sm border mb-3 focus:outline-none"
              style={{ backgroundColor: 'var(--color-bg-tertiary)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
            />
            <div className="space-y-1 max-h-56 overflow-y-auto">
              {filteredExercises.map(ex => (
                <button
                  key={ex.id}
                  onClick={() => addExerciseToDay(ex)}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm transition-colors hover:opacity-80 flex items-center justify-between"
                  style={{ color: 'var(--color-text-primary)' }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
                  <span>{ex.name_th}</span>
                  <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{ex.muscle_group}</span>
                </button>
              ))}
              {filteredExercises.length === 0 && (
                <p className="text-xs text-center py-4" style={{ color: 'var(--color-text-muted)' }}>ไม่พบท่าที่ค้นหา</p>
              )}
            </div>
          </div>
        </div>

        {/* Right: Workout Days */}
        <div className="lg:col-span-2 space-y-4">
          {/* Day Tabs */}
          <div className="flex gap-2 flex-wrap">
            {workouts.map((day, idx) => (
              <button
                key={idx}
                onClick={() => setActiveDay(idx)}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
                style={activeDay === idx
                  ? { background: 'var(--color-primary-gradient, var(--color-primary))', color: '#fff' }
                  : { backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)' }
                }>
                {day.name}
              </button>
            ))}
            <button
              onClick={addWorkoutDay}
              className="px-4 py-2 rounded-xl text-sm font-medium border transition-all hover:opacity-70"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)', backgroundColor: 'transparent' }}>
              + เพิ่มวัน
            </button>
          </div>

          {/* Active Day */}
          {workouts[activeDay] && (
            <div className="rounded-2xl border p-5" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
              <div className="flex items-center justify-between mb-4">
                <input
                  type="text"
                  value={workouts[activeDay].name}
                  onChange={e => setWorkouts(prev => prev.map((d, i) => i === activeDay ? { ...d, name: e.target.value } : d))}
                  className="font-semibold text-lg bg-transparent border-b focus:outline-none focus:border-current pb-0.5 font-['Prompt']"
                  style={{ color: 'var(--color-text-primary)', borderColor: 'var(--color-border)' }}
                />
                {workouts.length > 1 && (
                  <button onClick={() => removeWorkoutDay(activeDay)} className="text-xs text-[#DC2626] hover:opacity-70 transition-opacity">
                    ลบวันนี้
                  </button>
                )}
              </div>

              {workouts[activeDay].exercises.length === 0 ? (
                <div className="py-10 text-center" style={{ color: 'var(--color-text-muted)' }}>
                  <p className="text-3xl mb-2">🏋️</p>
                  <p className="text-sm">เลือกท่าออกกำลังกายจากรายการด้านซ้าย</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {workouts[activeDay].exercises.map((ex, exIdx) => (
                    <div key={exIdx} className="rounded-xl border p-4" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg-tertiary)' }}>
                      <div className="flex items-center justify-between mb-3">
                        <p className="font-medium text-sm" style={{ color: 'var(--color-text-primary)' }}>{ex.exercise_name}</p>
                        <button onClick={() => removeExercise(activeDay, exIdx)} className="text-xs text-[#DC2626] hover:opacity-70">ลบ</button>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                        {[
                          { label: 'เซ็ต', field: 'sets' as const, min: 1, max: 10 },
                          { label: 'Rep ต่ำ', field: 'reps_min' as const, min: 1, max: 50 },
                          { label: 'Rep สูง', field: 'reps_max' as const, min: 1, max: 50 },
                          { label: 'พัก (วิ)', field: 'rest_seconds' as const, min: 0, max: 300 },
                        ].map(({ label, field, min, max }) => (
                          <label key={field}>
                            <span className="block mb-1" style={{ color: 'var(--color-text-muted)' }}>{label}</span>
                            <input
                              type="number"
                              value={ex[field] as number}
                              onChange={e => updateExercise(activeDay, exIdx, field, Number(e.target.value))}
                              min={min} max={max}
                              className="w-full rounded-lg px-2 py-1.5 border focus:outline-none text-sm"
                              style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                            />
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
