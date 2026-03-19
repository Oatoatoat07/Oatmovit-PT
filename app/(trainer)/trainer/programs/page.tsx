import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function ProgramsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: programs } = await supabase
    .from('programs')
    .select(`
      id, name, status, start_date, end_date, created_at,
      profiles:client_id (full_name)
    `)
    .eq('trainer_id', user?.id)
    .order('created_at', { ascending: false })

  const STATUS_TH: Record<string, string> = {
    draft: 'ร่าง', active: 'กำลังใช้', completed: 'เสร็จสิ้น',
  }
  const STATUS_COLOR: Record<string, string> = {
    draft: 'text-[#64748B] bg-[#64748B]/10',
    active: 'text-[#16A34A] bg-[#16A34A]/10',
    completed: 'text-[#2563EB] bg-[#2563EB]/10',
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold font-['Prompt']" style={{ color: 'var(--color-text-primary)' }}>โปรแกรม</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>{programs?.length ?? 0} โปรแกรมทั้งหมด</p>
        </div>
        <Link href="/trainer/programs/new"
          className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80"
          style={{ background: 'var(--color-primary-gradient, var(--color-primary))' }}>
          + สร้างโปรแกรม
        </Link>
      </div>

      {!programs || programs.length === 0 ? (
        <div className="rounded-2xl border p-16 text-center" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
          <div className="text-5xl mb-4">📋</div>
          <p className="font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>ยังไม่มีโปรแกรม</p>
          <p className="text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>สร้างโปรแกรมแรกให้ลูกค้าของคุณ</p>
          <Link href="/trainer/programs/new"
            className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80 inline-block"
            style={{ background: 'var(--color-primary-gradient, var(--color-primary))' }}>
            สร้างโปรแกรมแรก
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {programs.map((prog) => {
            const clientProfile = prog.profiles as { full_name: string } | null
            return (
              <Link key={prog.id} href={`/trainer/programs/${prog.id}`}
                className="block rounded-2xl border p-5 transition-all hover:shadow-md hover:-translate-y-0.5"
                style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-semibold leading-snug" style={{ color: 'var(--color-text-primary)' }}>{prog.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded font-medium whitespace-nowrap flex-shrink-0 ${STATUS_COLOR[prog.status]}`}>
                    {STATUS_TH[prog.status]}
                  </span>
                </div>
                <p className="text-sm mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                  👤 {clientProfile?.full_name ?? '—'}
                </p>
                {prog.start_date && (
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {new Date(prog.start_date).toLocaleDateString('th-TH')}
                    {prog.end_date ? ` — ${new Date(prog.end_date).toLocaleDateString('th-TH')}` : ''}
                  </p>
                )}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
