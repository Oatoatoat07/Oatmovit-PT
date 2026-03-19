import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user?.id)
    .single()

  const { data: clientProfile } = await supabase
    .from('client_profiles')
    .select('*')
    .eq('user_id', user?.id)
    .single()

  // Check if there's an active program
  const { data: program } = await supabase
    .from('programs')
    .select('*, program_workouts(*)')
    .eq('client_id', user?.id)
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  const firstName = profile?.full_name?.split(' ')[0] ?? 'คุณ'

  if (!program) {
    // State A: Waiting for program
    return (
      <div className="p-5">
        <div className="mb-6">
          <p className="text-[#A0A0A0] text-sm">สวัสดี</p>
          <h1 className="text-2xl font-bold text-white font-['Prompt']">{firstName} 👋</h1>
        </div>

        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 text-center">
          <div className="text-5xl mb-4">🏋️</div>
          <h2 className="text-xl font-bold text-white font-['Prompt'] mb-2">กำลังออกแบบโปรแกรมให้คุณ</h2>
          <p className="text-[#A0A0A0] text-sm mb-6">
            เทรนเนอร์จะส่งโปรแกรมให้ภายใน 24 ชั่วโมง<br />ระหว่างนี้คุณสามารถ:
          </p>
          <div className="space-y-2">
            <Link href="/messages"
              className="flex items-center justify-center gap-2 w-full py-3 bg-[#FF6B2B] hover:bg-[#E05A1F] text-white font-semibold rounded-xl transition-colors text-sm">
              💬 ส่งข้อความหาเทรนเนอร์
            </Link>
            <Link href="/profile"
              className="flex items-center justify-center gap-2 w-full py-3 bg-[#1E1E1E] border border-[#2A2A2A] hover:border-[#3A3A3A] text-white font-semibold rounded-xl transition-colors text-sm">
              👤 ดูโปรไฟล์ของฉัน
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Get today's workout
  const today = new Date().getDay() || 7 // 1=Mon ... 7=Sun
  const todayWorkout = program.program_workouts?.find(
    (w: { day_of_week: number }) => w.day_of_week === today
  )

  if (!todayWorkout) {
    // State B: Rest day
    const nextWorkout = program.program_workouts?.find(
      (w: { day_of_week: number }) => w.day_of_week > today
    ) ?? program.program_workouts?.[0]

    return (
      <div className="p-5">
        <div className="mb-6">
          <p className="text-[#A0A0A0] text-sm">สวัสดี</p>
          <h1 className="text-2xl font-bold text-white font-['Prompt']">{firstName} 👋</h1>
        </div>

        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 text-center">
          <div className="text-5xl mb-3">😴</div>
          <h2 className="text-xl font-bold text-white font-['Prompt'] mb-1">วันนี้เป็นวันพัก</h2>
          <p className="text-[#A0A0A0] text-sm">
            {nextWorkout && `ถัดไป: ${nextWorkout.name_th ?? nextWorkout.name}`}
          </p>
        </div>
      </div>
    )
  }

  // State C: Today has workout
  return (
    <div className="p-5">
      <div className="mb-6">
        <p className="text-[#A0A0A0] text-sm">สวัสดี</p>
        <h1 className="text-2xl font-bold text-white font-['Prompt']">{firstName} 👋</h1>
      </div>

      <div className="bg-gradient-to-br from-[#FF6B2B]/20 to-[#1A1A1A] border border-[#FF6B2B]/30 rounded-2xl p-5 mb-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[#FF6B2B] text-xs font-medium">วันนี้</span>
          <span className="text-[#A0A0A0] text-xs">~{todayWorkout.estimated_duration_minutes} นาที</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-['Prompt'] mb-4">
          {todayWorkout.name_th ?? todayWorkout.name}
        </h2>
        <Link
          href={`/workout/${todayWorkout.id}`}
          className="flex items-center justify-center gap-2 w-full py-4 bg-[#FF6B2B] hover:bg-[#E05A1F] text-white font-bold rounded-xl transition-colors text-lg"
        >
          เริ่มเทรน →
        </Link>
      </div>

      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-4">
        <h3 className="text-sm font-semibold text-[#A0A0A0] mb-3">สัปดาห์นี้</h3>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {program.program_workouts?.map((w: { id: string; day_of_week: number; name: string; name_th?: string }) => {
            const dayNames = ['', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา']
            return (
              <div key={w.id} className={`flex-shrink-0 flex flex-col items-center gap-1 px-3 py-2 rounded-lg ${w.day_of_week === today ? 'bg-[#FF6B2B]/10 border border-[#FF6B2B]/30' : 'bg-[#1E1E1E]'}`}>
                <span className="text-xs text-[#666]">{dayNames[w.day_of_week ?? 1]}</span>
                <span className="text-[10px] text-[#A0A0A0] text-center leading-tight max-w-[50px] truncate">
                  {w.name_th ?? w.name}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
