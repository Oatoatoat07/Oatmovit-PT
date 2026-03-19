import { createClient } from '@/lib/supabase/server'
import ThemeToggle from '@/components/ThemeToggle'

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user?.id).single()

  return (
    <div className="p-5 pb-24 space-y-4">
      <h1 className="text-2xl font-bold font-['Prompt'] mb-6" style={{ color: 'var(--color-text-primary)' }}>โปรไฟล์</h1>

      {/* Profile card */}
      <div className="rounded-xl p-5 border" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full bg-[#FF6B2B]/20 flex items-center justify-center text-[#FF6B2B] text-2xl font-bold">
            {profile?.full_name?.charAt(0) ?? '?'}
          </div>
          <div>
            <p className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>{profile?.full_name}</p>
            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{user?.email}</p>
          </div>
        </div>
        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>โปรไฟล์จะมีข้อมูลครบในสัปดาห์ถัดไป</p>
      </div>

      {/* Settings card */}
      <div className="rounded-xl border overflow-hidden" style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
        <div className="px-5 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>ตั้งค่า</p>
        </div>
        <div className="px-2 py-2">
          <div className="flex items-center justify-between px-3 py-2.5">
            <span className="text-sm" style={{ color: 'var(--color-text-primary)' }}>ธีม</span>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </div>
  )
}
