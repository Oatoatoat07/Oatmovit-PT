import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function ClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Get client profile + base profile
  const { data: client } = await supabase
    .from('client_profiles')
    .select(`*, profiles:user_id (full_name, avatar_url, created_at)`)
    .eq('user_id', id)
    .eq('trainer_id', user?.id)
    .single()

  if (!client) notFound()

  // Get assigned programs
  const { data: programs } = await supabase
    .from('programs')
    .select('id, name, status, start_date, end_date, created_at')
    .eq('client_id', id)
    .order('created_at', { ascending: false })

  // Get recent check-ins
  const { data: checkins } = await supabase
    .from('checkins')
    .select('id, created_at, weight_kg, body_fat_pct, notes, mood_score')
    .eq('client_id', id)
    .order('created_at', { ascending: false })
    .limit(5)

  const profile = client.profiles as { full_name: string; avatar_url: string | null; created_at: string } | null

  const GOAL_TH: Record<string, string> = {
    weight_loss: 'ลดน้ำหนัก', muscle_gain: 'เพิ่มกล้ามเนื้อ',
    endurance: 'เพิ่มความอึด', general_fitness: 'ฟิตโดยรวม',
    rehabilitation: 'ฟื้นฟูร่างกาย', sport_specific: 'กีฬาเฉพาะทาง',
  }
  const LEVEL_TH: Record<string, string> = {
    beginner: 'มือใหม่', intermediate: 'กลาง', advanced: 'ขั้นสูง',
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Back */}
      <Link href="/trainer/clients" className="text-sm mb-4 inline-flex items-center gap-1 transition-colors hover:opacity-70"
        style={{ color: 'var(--color-text-muted)' }}>
        ← กลับ
      </Link>

      {/* Header card */}
      <div className="rounded-2xl border p-6 mb-6" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white flex-shrink-0"
            style={{ background: 'var(--color-primary-gradient, var(--color-primary))' }}>
            {profile?.full_name?.charAt(0) ?? '?'}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold font-['Prompt']" style={{ color: 'var(--color-text-primary)' }}>
              {profile?.full_name}
            </h1>
            <p className="text-sm mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
              เริ่มต้น: {profile?.created_at ? new Date(profile.created_at).toLocaleDateString('th-TH') : '—'}
            </p>
          </div>
          <Link href={`/trainer/programs/new?clientId=${id}`}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-white flex-shrink-0 transition-opacity hover:opacity-80"
            style={{ background: 'var(--color-primary-gradient, var(--color-primary))' }}>
            + สร้างโปรแกรม
          </Link>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-5 border-t" style={{ borderColor: 'var(--color-border)' }}>
          {[
            { label: 'เป้าหมาย', value: GOAL_TH[client.primary_goal] ?? '—' },
            { label: 'ระดับ', value: LEVEL_TH[client.experience_level] ?? '—' },
            { label: 'น้ำหนักเริ่ม', value: client.current_weight_kg ? `${client.current_weight_kg} kg` : '—' },
            { label: 'เป้าน้ำหนัก', value: client.target_weight_kg ? `${client.target_weight_kg} kg` : '—' },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="text-xs mb-1" style={{ color: 'var(--color-text-muted)' }}>{label}</p>
              <p className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Programs */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-lg font-['Prompt']" style={{ color: 'var(--color-text-primary)' }}>โปรแกรม</h2>
            <Link href={`/trainer/programs/new?clientId=${id}`}
              className="text-xs font-medium hover:opacity-70 transition-colors"
              style={{ color: 'var(--color-primary)' }}>
              + เพิ่ม
            </Link>
          </div>
          <div className="space-y-3">
            {!programs || programs.length === 0 ? (
              <div className="rounded-xl border p-6 text-center" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}>
                <p className="text-sm">ยังไม่มีโปรแกรม</p>
                <Link href={`/trainer/programs/new?clientId=${id}`}
                  className="mt-3 inline-block px-4 py-1.5 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-80"
                  style={{ background: 'var(--color-primary-gradient, var(--color-primary))' }}>
                  สร้างโปรแกรมแรก
                </Link>
              </div>
            ) : programs.map((prog) => (
              <Link key={prog.id} href={`/trainer/programs/${prog.id}`}
                className="block rounded-xl border p-4 transition-colors hover:opacity-80"
                style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <div className="flex items-center justify-between">
                  <p className="font-medium" style={{ color: 'var(--color-text-primary)' }}>{prog.name}</p>
                  <span className={`text-xs px-2 py-0.5 rounded font-medium ${prog.status === 'active' ? 'text-[#16A34A] bg-[#16A34A]/10' : 'text-[#64748B] bg-[#64748B]/10'}`}>
                    {prog.status === 'active' ? 'กำลังใช้' : prog.status === 'draft' ? 'ร่าง' : 'เสร็จสิ้น'}
                  </span>
                </div>
                {prog.start_date && (
                  <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                    {new Date(prog.start_date).toLocaleDateString('th-TH')} — {prog.end_date ? new Date(prog.end_date).toLocaleDateString('th-TH') : 'ไม่กำหนด'}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* Check-ins */}
        <section>
          <h2 className="font-semibold text-lg font-['Prompt'] mb-3" style={{ color: 'var(--color-text-primary)' }}>เช็คอินล่าสุด</h2>
          <div className="space-y-3">
            {!checkins || checkins.length === 0 ? (
              <div className="rounded-xl border p-6 text-center" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}>
                <p className="text-sm">ยังไม่มีการเช็คอิน</p>
              </div>
            ) : checkins.map((ci) => (
              <div key={ci.id} className="rounded-xl border p-4" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
                    {new Date(ci.created_at).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                  {ci.mood_score && (
                    <span className="text-lg">{['😞','😕','😐','🙂','😄'][ci.mood_score - 1] ?? '😐'}</span>
                  )}
                </div>
                <div className="flex gap-4 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  {ci.weight_kg && <span>⚖️ {ci.weight_kg} kg</span>}
                  {ci.body_fat_pct && <span>📊 {ci.body_fat_pct}% fat</span>}
                </div>
                {ci.notes && (
                  <p className="text-xs mt-2" style={{ color: 'var(--color-text-muted)' }}>{ci.notes}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Health info */}
        {(client.health_limitations?.length > 0 || client.injuries?.length > 0) && (
          <section className="lg:col-span-2">
            <h2 className="font-semibold text-lg font-['Prompt'] mb-3" style={{ color: 'var(--color-text-primary)' }}>ข้อมูลสุขภาพ</h2>
            <div className="rounded-xl border p-4" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
              <div className="grid sm:grid-cols-2 gap-4">
                {client.health_limitations?.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-muted)' }}>ข้อจำกัดสุขภาพ</p>
                    <div className="flex flex-wrap gap-2">
                      {client.health_limitations.map((h: string) => (
                        <span key={h} className="text-xs px-2 py-1 rounded bg-[#DC2626]/10 text-[#DC2626]">{h}</span>
                      ))}
                    </div>
                  </div>
                )}
                {client.injuries?.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-muted)' }}>การบาดเจ็บ</p>
                    <div className="flex flex-wrap gap-2">
                      {client.injuries.map((inj: string) => (
                        <span key={inj} className="text-xs px-2 py-1 rounded bg-[#D97706]/10 text-[#D97706]">{inj}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
