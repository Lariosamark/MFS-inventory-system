'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Package, ScanLine, ArrowLeftRight,
  BarChart3, Settings, ChevronRight, Boxes, Menu, X,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/',          label: 'Dashboard',  icon: LayoutDashboard },
  { href: '/inventory', label: 'Inventory',  icon: Package },
  { href: '/scanner',   label: 'Scanner',    icon: ScanLine },
  { href: '/movements', label: 'Movements',  icon: ArrowLeftRight },
  { href: '/reports',   label: 'Reports',    icon: BarChart3 },
  { href: '/settings',  label: 'Settings',   icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/20 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile hamburger */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed top-4 left-4 z-50 lg:hidden flex h-8 w-8 items-center justify-center rounded-lg"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)', boxShadow: 'var(--shadow-sm)' }}
      >
        {open ? <X size={16} /> : <Menu size={16} />}
      </button>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-56 flex-col lg:relative lg:translate-x-0 lg:z-auto',
          'transition-transform duration-250 ease-out',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
        style={{ background: 'var(--bg-card)', borderRight: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}
      >

        {/* Logo */}
        <div className="flex h-14 shrink-0 items-center gap-2.5 px-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: 'var(--green-600)' }}>
            <Boxes size={17} color="#fff" />
          </div>
          <div>
            <p className="text-[13px] font-700 leading-none" style={{ color: 'var(--text-black)', fontWeight: 700 }}>MF Inventory</p>
            <p className="text-[10px] mt-0.5" style={{ color: 'var(--text-subtle)' }}>Management System</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          <p className="section-label px-3 mb-2 mt-1">Navigation</p>
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn('nav-link', active && 'active')}
              >
                <Icon size={16} />
                <span className="flex-1">{label}</span>
                {active && <ChevronRight size={13} />}
              </Link>
            )
          })}
        </nav>

        {/* Footer hint */}
        <div className="shrink-0 px-3 py-3" style={{ borderTop: '1px solid var(--border)' }}>
          <div className="rounded-lg p-3" style={{ background: 'var(--green-50)', border: '1px solid var(--green-200)' }}>
            <p className="text-[11px] font-600" style={{ fontWeight: 600, color: 'var(--green-700)' }}>Quick Scan</p>
            <p className="text-[10px] mt-0.5" style={{ color: 'var(--green-600)' }}>Go to Scanner to start</p>
          </div>
        </div>
      </aside>
    </>
  )
}
