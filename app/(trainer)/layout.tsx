import Sidebar from '@/components/trainer/Sidebar'

export default function TrainerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      <Sidebar />
      <main className="flex-1 ml-0 lg:ml-64 min-h-screen overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
