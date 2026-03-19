import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function WorkoutPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Get active program for this client
  const { data: program } = await supabase
    .from('programs')
    .select(`
      id, name, status, start_date, end_date, duration_weeks, trainer_notes,
      program_workouts (
        id, day_number, name,
        workout_exercises (
          id, order_index, sets, reps_min, reps_max, rest_seconds, notes,
          exercises (id, name_th, name_en, muscle_group, equipment, description_th)
        )
      )
    `)
    .eq('client_id', user?.id)
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  if (!program) {
    return (
      <div className="p-5 pb-24 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="text-5xl mb-4">⏳</div>
        <h2 className="text-xl font-bold font-['Prompt'] mb-2" style={{ color: 'var(--color-text-primary)' }}>
          รอโปรแกรมจากเทรนเนอร์
        </h2>
        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          เทรนเนอร์จะออกแบบโปรแกรมให้คุณเร็ว ๆ นี้
        </p>
      </div>
    )
  }

  const workouts = (program.program_workouts as WorkoutDay[])
    .sort((a, b) => a.day_number - b.day_number)

  return (
    <div className="p-5 pb-24 space-y-5">
      {/* Program header */}
      <div className="rounded-2xl p-5 text-white" style={{ background: 'var(--color-primary-gradient, var(--color-primary))' }}>
        <p className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">โปรแกรมของฉัน</p>
        <h1 className="text-xl font-bold font-['Prompt']">{program.name}</h1>
        <div className="flex items-center gap-4 mt-3 text-sm opacity-90">
          <span>📅 {program.duration_weeks} สัปดาห์</span>
          <span>🏋️ {workouts.length} วัน/สัปดาห์</span>
          {program.start_date && (
            <span>▶ {new Date(program.start_date).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })}</span>
          )}
        </div>
      </div>

      {/* Trainer notes */}
      {program.trainer_notes && (
        <div className="rounded-xl border p-4" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
          <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-muted)' }}>หมายเหตุจากเทรนเนอร์</p>
          <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{program.trainer_notes}</p>
        </div>
      )}

      {/* Workout days */}
      <div>
        <h2 className="font-semibold font-['Prompt'] mb-3" style={{ color: 'var(--color-text-primary)' }}>ตารางเทรน</h2>
        <div className="space-y-3">
          {workouts.map((workout) => {
            const exercises = (workout.workout_exercises as WorkoutExercise[])
              .sort((a, b) => a.order_index - b.order_index)

            const muscleGroups = [...new Set(exercises.map(e => e.exercises?.muscle_group).filter(Boolean))]

            return (
              <div key={workout.id} className="rounded-2xl border overflow-hidden"
                style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                {/* Day header */}
                <div className="px-4 py-3 border-b flex items-center justify-between"
                  style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg-tertiary)' }}>
                  <div>
                    <p className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>{workout.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                      {muscleGroups.join(' · ')}
                    </p>
                  </div>
                  <span className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
                    {exercises.length} ท่า
                  </span>
                </div>

                {/* Exercise list */}
                <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                  {exercises.map((ex, i) => (
                    <div key={ex.id} className="px-4 py-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                            style={{ background: 'var(--color-primary-gradient, var(--color-primary))' }}>
                            {i + 1}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-sm truncate" style={{ color: 'var(--color-text-primary)' }}>
                              {ex.exercises?.name_th}
                            </p>
                            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                              {ex.exercises?.name_en}
                            </p>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                            {ex.sets} × {ex.reps_min}{ex.reps_max !== ex.reps_min ? `–${ex.reps_max}` : ''}
                          </p>
                          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                            พัก {ex.rest_seconds}วิ
                          </p>
                        </div>
                      </div>
                      {ex.notes && (
                        <p className="text-xs mt-1.5 ml-10" style={{ color: 'var(--color-text-muted)' }}>💬 {ex.notes}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

type WorkoutDay = {
  id: string
  day_number: number
  name: string
  workout_exercises: WorkoutExercise[]
}

type WorkoutExercise = {
  id: string
  order_index: number
  sets: number
  reps_min: number
  reps_max: number
  rest_seconds: number
  notes: string | null
  exercises: {
    id: string
    name_th: string
    name_en: string
    muscle_group: string
    equipment: string
    description_th: string | null
  } | null
}
