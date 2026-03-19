import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import ExerciseList from './ExerciseList'

export default async function ExercisesPage() {
  const supabase = await createClient()
  const { data: exercises } = await supabase
    .from('exercises')
    .select('*')
    .order('primary_muscle')
    .order('name')

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white font-['Prompt']">ท่าออกกำลังกาย</h1>
          <p className="text-[#A0A0A0] text-sm mt-1">{exercises?.length ?? 0} ท่าทั้งหมด</p>
        </div>
        <Link
          href="/trainer/exercises/new"
          className="flex items-center gap-2 px-4 py-2 bg-[#FF6B2B] hover:bg-[#E05A1F] text-white text-sm font-semibold rounded-xl transition-colors"
        >
          <span>+</span> เพิ่มท่าใหม่
        </Link>
      </div>

      <ExerciseList exercises={exercises ?? []} />
    </div>
  )
}
