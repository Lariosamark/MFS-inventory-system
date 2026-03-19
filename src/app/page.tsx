import { Suspense } from 'react'
import DashboardClient from '@/components/DashboardClient'

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardClient />
    </Suspense>
  )
}

function DashboardSkeleton() {
  return (
    <div className="space-y-5 animate-pulse">
      <div className="h-7 w-44 rounded-lg" style={{ background: 'var(--bg-muted)' }} />
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 rounded-xl" style={{ background: 'var(--bg-muted)' }} />
        ))}
      </div>
      <div className="h-64 rounded-xl" style={{ background: 'var(--bg-muted)' }} />
      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-56 rounded-xl" style={{ background: 'var(--bg-muted)' }} />
        ))}
      </div>
    </div>
  )
}
