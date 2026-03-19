import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function ClientsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: clients } = await supabase
    .from('client_profiles')
    .select(`
      *,
      profiles:user_id (full_name, avatar_url)
    `)
    .eq('trainer_id', user?.id)
    .order('created_at', { ascending: false })

  const STATUS_TH: Record<string, string> = {
    lead: 'ลูกค้าใหม่', onboarding: 'กำลัง Onboard',
    active: 'Active', paused: 'หยุดพัก', expired: 'หมดอายุ',
  }
  const STATUS_COLOR: Record<string, string> = {
    lead: 'text-[#2563EB] bg-[#2563EB]/10',
    onboarding: 'text-[#D97706] bg-[#D97706]/10',
    active: 'text-[#16A34A] bg-[#16A34A]/10',
    paused: 'text-[#64748B] bg-[#64748B]/10',
    expired: 'text-[#DC2626] bg-[#DC2626]/10',
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold font-['Prompt']" style={{ color: 'var(--color-text-primary)' }}>ลูกค้า</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>{clients?.length ?? 0} คนทั้งหมด</p>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden border" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
        {!clients || clients.length === 0 ? (
          <div className="p-12 text-center" style={{ color: 'var(--color-text-muted)' }}>
            ยังไม่มีลูกค้า — ลูกค้าจะปรากฏที่นี่หลังจากสมัครและชำระเงินแล้ว
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
                  <th className="text-left px-4 py-3 font-medium">ชื่อ</th>
                  <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">แพ็กเกจ</th>
                  <th className="text-left px-4 py-3 font-medium">สถานะ</th>
                  <th className="text-left px-4 py-3 font-medium hidden md:table-cell">เป้าหมาย</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => {
                  const profile = client.profiles as { full_name: string } | null
                  return (
                    <tr key={client.id} className="border-b transition-colors hover:opacity-80" style={{ borderColor: 'var(--color-border)' }}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0"
                            style={{ backgroundColor: 'var(--color-primary)', color: '#fff', opacity: 0.85 }}>
                            {profile?.full_name?.charAt(0) ?? '?'}
                          </div>
                          <span className="font-medium" style={{ color: 'var(--color-text-primary)' }}>{profile?.full_name ?? 'ไม่ระบุ'}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell" style={{ color: 'var(--color-text-muted)' }}>—</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${STATUS_COLOR[client.status] ?? ''}`}>
                          {STATUS_TH[client.status] ?? client.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell" style={{ color: 'var(--color-text-muted)' }}>
                        {client.primary_goal?.replace('_', ' ') ?? '—'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Link href={`/trainer/clients/${client.user_id}`}
                          className="text-xs font-medium transition-colors hover:opacity-70"
                          style={{ color: 'var(--color-primary)' }}>
                          ดูข้อมูล →
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
