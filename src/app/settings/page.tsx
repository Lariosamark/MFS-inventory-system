'use client'

import { useState, useEffect } from 'react'
import {
  Settings2, Database, Bell, Palette, Save,
  CheckCircle, Loader2, ExternalLink,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { getCategories } from '@/lib/supabase'
import type { Category } from '@/lib/types'
import { cn } from '@/lib/utils'

type Tab = 'general' | 'database' | 'categories' | 'notifications'

export default function SettingsPage() {
  const [tab,        setTab]        = useState<Tab>('general')
  const [categories, setCategories] = useState<Category[]>([])
  const [loading,    setLoading]    = useState(false)
  const [saved,      setSaved]      = useState(false)

  useEffect(() => {
    getCategories().then(c => setCategories(c as Category[])).catch(() => {})
  }, [])

  const handleSave = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSaved(true)
      toast.success('Settings saved')
      setTimeout(() => setSaved(false), 2000)
    }, 800)
  }

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'general',       label: 'General',       icon: <Settings2 size={14} /> },
    { id: 'database',      label: 'Database',      icon: <Database  size={14} /> },
    { id: 'categories',    label: 'Categories',    icon: <Palette   size={14} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell      size={14} /> },
  ]

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>
          Settings
        </h1>
        <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>
          Configure your inventory system
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

        {/* Tabs sidebar */}
        <nav className="space-y-1">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-left transition-all"
              style={tab === t.id ? {
                background: '#16a34a',
                color: '#ffffff',
                boxShadow: '0 2px 8px rgba(22,163,74,0.3)',
              } : {
                background: 'transparent',
                color: 'var(--text-muted)',
              }}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </nav>

        {/* Tab content panel */}
        <div
          className="md:col-span-3 rounded-2xl p-5 space-y-5"
          style={{
            background: 'var(--bg-card)',
            border: '1.5px solid var(--border-default)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          {tab === 'general'       && <GeneralSettings />}
          {tab === 'database'      && <DatabaseSettings />}
          {tab === 'categories'    && <CategoriesSettings categories={categories} />}
          {tab === 'notifications' && <NotificationSettings />}

          {/* Save button */}
          <div
            className="flex justify-end pt-4"
            style={{ borderTop: '1.5px solid var(--border-default)' }}
          >
            <button
              onClick={handleSave}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white
                         disabled:opacity-50 transition-all"
              style={{ background: '#16a34a' }}
            >
              {loading
                ? <Loader2 size={14} className="animate-spin" />
                : saved
                ? <CheckCircle size={14} />
                : <Save size={14} />
              }
              {saved ? 'Saved!' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Section title ──────────────────────────────────────────────────────────────
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="text-[10px] font-bold uppercase tracking-widest mb-3"
      style={{ color: 'var(--text-muted)' }}
    >
      {children}
    </h3>
  )
}

// ── Field row ─────────────────────────────────────────────────────────────────
function FieldRow({ label, description, children }: {
  label: string; description?: string; children: React.ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{label}</p>
        {description && (
          <p className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{description}</p>
        )}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

// ── Toggle ─────────────────────────────────────────────────────────────────────
function Toggle({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked)
  return (
    <button
      onClick={() => setOn(o => !o)}
      className="relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200"
      style={{ background: on ? '#16a34a' : 'var(--border-strong)' }}
    >
      <span
        className="inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform duration-200"
        style={{ transform: on ? 'translateX(18px)' : 'translateX(2px)' }}
      />
    </button>
  )
}

// ── Input ──────────────────────────────────────────────────────────────────────
function Input({ placeholder, defaultValue, readOnly, type = 'text' }: {
  placeholder?: string; defaultValue?: string; readOnly?: boolean; type?: string
}) {
  return (
    <input
      type={type}
      className="input-base text-xs"
      placeholder={placeholder}
      defaultValue={defaultValue}
      readOnly={readOnly}
    />
  )
}

// ── General Settings ───────────────────────────────────────────────────────────
function GeneralSettings() {
  return (
    <div className="space-y-5">
      <SectionTitle>Company</SectionTitle>
      <div className="space-y-3">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Company Name
          </label>
          <Input placeholder="Your Company Name" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Currency
            </label>
            <Input placeholder="PHP" defaultValue="PHP" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Timezone
            </label>
            <Input placeholder="Asia/Manila" defaultValue="Asia/Manila" />
          </div>
        </div>
      </div>

      <div className="space-y-3" style={{ borderTop: '1.5px solid var(--border-default)', paddingTop: '16px' }}>
        <SectionTitle>Preferences</SectionTitle>
        <FieldRow label="Scanner sound" description="Play beep on successful scan">
          <Toggle defaultChecked />
        </FieldRow>
        <FieldRow label="Auto-submit on scan" description="Immediately process stock movements">
          <Toggle />
        </FieldRow>
        <FieldRow label="Low stock notifications" description="Show alerts when stock is low">
          <Toggle defaultChecked />
        </FieldRow>
      </div>
    </div>
  )
}

// ── Database Settings ──────────────────────────────────────────────────────────
function DatabaseSettings() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
  return (
    <div className="space-y-4">
      <SectionTitle>Supabase Connection</SectionTitle>

      <div
        className="flex items-center gap-2.5 rounded-xl p-3 text-xs font-semibold"
        style={url ? {
          background: '#f0fdf4',
          border: '1.5px solid #bbf7d0',
          color: '#15803d',
        } : {
          background: '#fffbeb',
          border: '1.5px solid #fcd34d',
          color: '#92400e',
        }}
      >
        <div
          className="h-2 w-2 rounded-full"
          style={{ background: url ? '#16a34a' : '#f59e0b', animation: url ? 'pulse 2s infinite' : 'none' }}
        />
        {url ? `Connected · ${url}` : 'Not configured — set NEXT_PUBLIC_SUPABASE_URL in .env.local'}
      </div>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Supabase URL
          </label>
          <Input placeholder="https://xxx.supabase.co" defaultValue={url} readOnly />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Anon Key
          </label>
          <Input type="password" placeholder="Set in .env.local" readOnly />
        </div>
      </div>

      <a
        href="https://supabase.com/dashboard"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-xs font-semibold transition-colors"
        style={{ color: '#16a34a' }}
      >
        <ExternalLink size={12} />
        Open Supabase Dashboard
      </a>
    </div>
  )
}

// ── Categories Settings ────────────────────────────────────────────────────────
function CategoriesSettings({ categories }: { categories: Category[] }) {
  return (
    <div className="space-y-4">
      <SectionTitle>Product Categories</SectionTitle>
      {categories.length === 0 ? (
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          No categories found. Run the schema SQL in Supabase to add categories.
        </p>
      ) : (
        <div className="space-y-2">
          {categories.map(c => (
            <div
              key={c.id}
              className="flex items-center justify-between rounded-xl px-3 py-2.5"
              style={{ background: 'var(--bg-secondary)', border: '1.5px solid var(--border-default)' }}
            >
              <div className="flex items-center gap-2.5">
                <div className="h-3 w-3 rounded-full" style={{ background: c.color }} />
                <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {c.name}
                </span>
              </div>
              <span
                className="text-[10px] font-mono"
                style={{ color: 'var(--text-muted)' }}
              >
                {c.id.slice(0, 8)}…
              </span>
            </div>
          ))}
        </div>
      )}
      <p className="text-[10px]" style={{ color: 'var(--text-placeholder)' }}>
        Manage categories directly in your Supabase dashboard.
      </p>
    </div>
  )
}

// ── Notification Settings ──────────────────────────────────────────────────────
function NotificationSettings() {
  return (
    <div className="space-y-4">
      <SectionTitle>Stock Alerts</SectionTitle>
      <div className="space-y-3">
        <FieldRow label="Low stock alerts" description="Notify when quantity hits minimum">
          <Toggle defaultChecked />
        </FieldRow>
        <FieldRow label="Out of stock alerts" description="Notify when a product hits zero">
          <Toggle defaultChecked />
        </FieldRow>
        <FieldRow label="Restock reminders" description="Weekly digest of items to reorder">
          <Toggle />
        </FieldRow>
      </div>

      <div className="space-y-3" style={{ borderTop: '1.5px solid var(--border-default)', paddingTop: '16px' }}>
        <SectionTitle>Channels</SectionTitle>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Email
          </label>
          <Input placeholder="alerts@yourcompany.com" />
        </div>
        <FieldRow label="In-app notifications" description="Show alerts in the top bar">
          <Toggle defaultChecked />
        </FieldRow>
      </div>
    </div>
  )
}
