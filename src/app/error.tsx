'use client'

import { useEffect } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => { console.error(error) }, [error])

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 gap-4">
      <div className="h-14 w-14 rounded-2xl flex items-center justify-center" style={{ background: '#fef2f2', border: '1px solid #fecaca' }}>
        <AlertTriangle size={24} style={{ color: '#dc2626' }} />
      </div>
      <div>
        <h2 className="text-[15px] font-bold mb-1" style={{ color: 'var(--text-black)' }}>Something went wrong</h2>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{error?.message || 'An unexpected error occurred'}</p>
        <p className="text-xs mt-2" style={{ color: 'var(--text-subtle)' }}>
          Make sure your <code>.env.local</code> has the correct Supabase credentials
        </p>
      </div>
      <button onClick={reset} className="btn-primary">
        <RefreshCw size={14} /> Try again
      </button>
    </div>
  )
}
