import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function TrainerDashboardPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  // Get stats
  const { count: activeCount } = await supabase
    .from('client_profiles')
    .select('*', { count: 'exact', head: true })
    .eq('trainer_id', user?.id)
    .eq('status', 'active')

  const { count: onboardingCount } = await supabase
    .from('client_profiles')
    .select('*', { count: 'exact', head: true })
    .eq('trainer_id', user?.id)
    .eq('status', 'onboarding')

  // Unreviewed check-ins
  const { count: unreviewed } = await supabase
    .from('checkins')
    .select('*', { count: 'exact', head: true })
    .eq('trainer_reviewed', false)

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white font-['Prompt']">Dashboard</h1>
          <p className="text-[#A0A0A0] text-sm mt-1">
            {new Date().toLocaleDateString('th-TH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="ลูกค้า Active" value={activeCount ?? 0} color="text-[#22C55E]" />
        <StatCard label="รอโปรแกรม" value={onboardingCount ?? 0} color="text-[#EAB308]" />
        <StatCard label="เช็คอินรอตรวจ" value={unreviewed ?? 0} color="text-[#EF4444]" />
        <StatCard label="รายได้ MTD" value="—" color="text-[#FF6B2B]" prefix="฿" />
      </div>

      {/* Quick actions */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-white mb-3">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/trainer/clients" className="px-4 py-2.5 bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#FF6B2B] text-white text-sm font-medium rounded-xl transition-colors">
            👥 ดูลูกค้าทั้งหมด
          </Link>
          <Link href="/trainer/exercises/new" className="px-4 py-2.5 bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#FF6B2B] text-white text-sm font-medium rounded-xl transition-colors">
            🏋️ เพิ่มท่าใหม่
          </Link>
          <Link href="/trainer/settings" className="px-4 py-2.5 bg-[#FF6B2B] hover:bg-[#E05A1F] text-white text-sm font-medium rounded-xl transition-colors">
            ⚙️ ตั้งค่าเริ่มต้น
          </Link>
        </div>
      </div>

      {/* Getting started */}
      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5">
        <h2 className="text-lg font-semibold text-white mb-3">🚀 เริ่มต้นใช้งาน</h2>
        <ol className="space-y-2 text-sm text-[#A0A0A0]">
          <li className="flex gap-2">
            <span className="text-[#FF6B2B] font-bold">1.</span>
            ไปที่ <Link href="/trainer/settings" className="text-[#FF6B2B] underline">ตั้งค่า</Link> แล้วกด &quot;เพิ่มท่าออกกำลังกายเริ่มต้น&quot;
          </li>
          <li className="flex gap-2">
            <span className="text-[#FF6B2B] font-bold">2.</span>
            วิ่งไป Supabase Dashboard แล้วรัน SQL migration จากไฟล์ <code className="text-white bg-[#2A2A2A] px-1.5 py-0.5 rounded text-xs">supabase/migrations/001_initial_schema.sql</code>
          </li>
          <li className="flex gap-2">
            <span className="text-[#FF6B2B] font-bold">3.</span>
            สร้างบัญชีเทรนเนอร์ใน Supabase Auth แล้วตั้ง role = &apos;trainer&apos;
          </li>
          <li className="flex gap-2">
            <span className="text-[#FF6B2B] font-bold">4.</span>
            รับลูกค้าแรก!
          </li>
        </ol>
      </div>
    </div>
  )
}

function StatCard({ label, value, color, prefix }: { label: string; value: number | string; color: string; prefix?: string }) {
  return (
    <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-4">
      <p className="text-[#A0A0A0] text-xs mb-1">{label}</p>
      <p className={`text-2xl font-bold font-['Prompt'] ${color}`}>
        {prefix}{value}
      </p>
    </div>
  )
}
