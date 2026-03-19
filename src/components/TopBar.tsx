'use client'

import { Bell, Search, ScanLine, Sun, Moon } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTheme } from '@/components/ThemeProvider'

export default function TopBar() {
  const { theme, toggle } = useTheme()
  const router = useRouter()

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const q = (e.target as HTMLInputElement).value.trim()
      if (q) router.push(`/inventory?search=${encodeURIComponent(q)}`)
    }
  }

  return (
    <header
      className="flex h-14 shrink-0 items-center gap-3 px-5 lg:px-7"
      style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)', boxShadow: 'var(--shadow-xs)' }}
    >
      {/* Search */}
      <div className="flex-1 max-w-xs">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-subtle)' }} />
          <input
            type="text"
            placeholder="Search products, SKU…"
            onKeyDown={handleSearch}
            className="w-full h-9 pl-9 pr-3 rounded-lg text-[13px] outline-none transition-all"
            style={{
              background: 'var(--bg-muted)',
              border: '1px solid var(--border)',
              color: 'var(--text-black)',
              fontFamily: 'inherit',
            }}
            onFocus={e => { e.target.style.borderColor = 'var(--green-500)'; e.target.style.background = 'var(--bg-card)' }}
            onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.background = 'var(--bg-muted)' }}
          />
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 ml-auto">
        {/* Scan shortcut */}
        <Link
          href="/scanner"
          className="btn-primary"
          style={{ height: '34px', fontSize: '12px', padding: '0 12px' }}
        >
          <ScanLine size={14} />
          <span className="hidden sm:inline">Scan</span>
        </Link>

        {/* Theme toggle */}
        <button
          onClick={toggle}
          className="btn-secondary"
          style={{ height: '34px', width: '34px', padding: 0, justifyContent: 'center' }}
          title={theme === 'light' ? 'Dark mode' : 'Light mode'}
        >
          {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
        </button>

        {/* Notifications */}
        <button
          className="btn-secondary relative"
          style={{ height: '34px', width: '34px', padding: 0, justifyContent: 'center' }}
        >
          <Bell size={15} />
          <span
            className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full"
            style={{ background: 'var(--green-500)', outline: '2px solid var(--bg-card)' }}
          />
        </button>

        {/* Avatar */}
        <div
          className="flex h-[34px] w-[34px] items-center justify-center rounded-lg text-[11px] font-bold text-white select-none cursor-pointer"
          style={{ background: 'var(--green-600)' }}
        >
          MF
        </div>
      </div>
    </header>
  )
}
