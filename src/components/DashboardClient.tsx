'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Package, TrendingUp, AlertTriangle, Activity,
  Boxes, ChevronRight, RefreshCw, BarChart3,
  ArrowDownCircle, ArrowUpCircle, ScanLine,
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import {
  getDashboardStats, getProducts, getRecentScans,
  getStockMovements, getCategories,
} from '@/lib/supabase'
import type { DashboardStats, Product, StockMovement, Category } from '@/lib/types'
import { formatCurrency, getStockStatus, cn } from '@/lib/utils'

export default function DashboardClient() {
  const [stats,      setStats]      = useState<DashboardStats>({ totalProducts: 0, totalValue: 0, lowStock: 0, totalMovements: 0, recentScans: 0 })
  const [products,   setProducts]   = useState<Product[]>([])
  const [movements,  setMovements]  = useState<StockMovement[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState<string | null>(null)

  async function load() {
    setLoading(true)
    setError(null)
    const results = await Promise.allSettled([
      getDashboardStats(),
      getProducts(),
      getRecentScans(6),
      getStockMovements(),
      getCategories(),
    ])
    const [s, p, , mv, cat] = results
    if (s.status  === 'fulfilled') setStats(s.value as DashboardStats)
    if (p.status  === 'fulfilled') setProducts(p.value as Product[])
    if (mv.status === 'fulfilled') setMovements(mv.value as StockMovement[])
    if (cat.status=== 'fulfilled') setCategories(cat.value as Category[])
    if (results.every(r => r.status === 'rejected')) {
      setError('Could not connect. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local')
    }
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const chartData     = buildChartData(movements)
  const lowStockItems = products.filter(p => p.quantity <= p.min_quantity).slice(0, 5)
  const topProducts   = [...products].sort((a, b) => b.quantity * b.unit_price - a.quantity * a.unit_price).slice(0, 5)
  const recentMoves   = movements.slice(0, 6)
  const catData       = categories.map(c => ({
    name:  c.name.length > 10 ? c.name.slice(0, 10) + '…' : c.name,
    count: products.filter(p => p.category_id === c.id).length,
    color: c.color,
  })).filter(c => c.count > 0)

  return (
    <div className="space-y-5 animate-fade-in">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-sub">
            {new Date().toLocaleDateString('en-PH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <button onClick={load} className="btn-secondary" style={{ height: '34px', gap: '6px', fontSize: '12px' }}>
          <RefreshCw size={13} className={cn(loading && 'animate-spin')} />
          Refresh
        </button>
      </div>

      {/* Error banner */}
      {error && !loading && (
        <div className="rounded-xl p-4 flex items-start gap-3" style={{ background: '#fef9c3', border: '1px solid #fde047' }}>
          <AlertTriangle size={18} style={{ color: '#ca8a04', flexShrink: 0, marginTop: 1 }} />
          <div>
            <p className="text-sm font-semibold" style={{ color: '#713f12' }}>Database not connected</p>
            <p className="text-xs mt-1" style={{ color: '#854d0e' }}>{error}</p>
          </div>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'Total Products',  value: loading ? '—' : stats.totalProducts.toString(), sub: 'items tracked',    icon: Boxes,         color: '#2563eb', light: '#dbeafe' },
          { label: 'Inventory Value', value: loading ? '—' : formatCurrency(stats.totalValue), sub: 'retail value',   icon: TrendingUp,    color: '#16a34a', light: '#dcfce7' },
          { label: 'Low Stock',       value: loading ? '—' : stats.lowStock.toString(),     sub: 'need reorder',    icon: AlertTriangle, color: '#d97706', light: '#fef3c7', href: '/inventory', alert: stats.lowStock > 0 },
          { label: 'Movements',       value: loading ? '—' : stats.totalMovements.toString(), sub: 'all time',       icon: Activity,      color: '#7c3aed', light: '#ede9fe', href: '/movements' },
        ].map(({ label, value, sub, icon: Icon, color, light, href, alert }) => {
          const inner = (
            <div className="card stat-card p-4 relative overflow-hidden">
              {/* Accent bar top */}
              <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl" style={{ background: color }} />
              {alert && (
                <span className="absolute top-3 right-3 flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: color }} />
                  <span className="relative h-2 w-2 rounded-full" style={{ background: color }} />
                </span>
              )}
              <div className="flex h-9 w-9 items-center justify-center rounded-lg mb-3" style={{ background: light, color }}>
                <Icon size={18} />
              </div>
              <p className="text-2xl font-bold" style={{ color: 'var(--text-black)', letterSpacing: '-0.5px' }}>{value}</p>
              <p className="text-[13px] font-600 mt-0.5" style={{ fontWeight: 600, color: 'var(--text-dark)' }}>{label}</p>
              <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-subtle)' }}>{sub}</p>
            </div>
          )
          return href
            ? <Link key={label} href={href} className="block">{inner}</Link>
            : <div key={label}>{inner}</div>
        })}
      </div>

      {/* Chart full width */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm font-semibold" style={{ color: 'var(--text-black)' }}>Stock Movements</p>
            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Last 7 days — units in vs out</p>
          </div>
          <div className="flex items-center gap-4 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: '#16a34a' }} />In</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: '#3b82f6' }} />Out</span>
          </div>
        </div>
        {loading ? (
          <div className="h-48 flex items-center justify-center">
            <div className="h-6 w-6 rounded-full border-2 border-green-500 border-t-transparent animate-spin" />
          </div>
        ) : chartData.every(d => d.in === 0 && d.out === 0) ? (
          <div className="h-48 flex flex-col items-center justify-center gap-2">
            <BarChart3 size={28} style={{ color: 'var(--text-subtle)' }} />
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No movement data yet</p>
            <Link href="/movements" className="text-[12px] font-semibold flex items-center gap-1" style={{ color: 'var(--green-600)' }}>
              Record first movement <ChevronRight size={12} />
            </Link>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={chartData} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="gi" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#16a34a" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#16a34a" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="go" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: 'var(--text-subtle)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-subtle)', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12, boxShadow: 'var(--shadow-md)' }}
                labelStyle={{ color: 'var(--text-black)', fontWeight: 600 }}
              />
              <Area type="monotone" dataKey="in"  stroke="#16a34a" strokeWidth={2} fill="url(#gi)" dot={false} />
              <Area type="monotone" dataKey="out" stroke="#3b82f6" strokeWidth={2} fill="url(#go)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* 3-col row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Top products */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
            <p className="text-[13px] font-semibold" style={{ color: 'var(--text-black)' }}>Top Products</p>
            <Link href="/inventory" className="text-[11px] font-semibold flex items-center gap-0.5" style={{ color: 'var(--green-600)' }}>
              All <ChevronRight size={11} />
            </Link>
          </div>
          <div className="p-2">
            {loading ? <Skeleton rows={5} /> : topProducts.length === 0 ? (
              <Empty label="No products" link="/inventory" cta="Add product →" />
            ) : topProducts.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3 rounded-lg px-2 py-2 table-row-hover">
                <span className="text-[10px] font-bold w-4 text-center" style={{ color: 'var(--text-subtle)' }}>{i+1}</span>
                {/* Image or icon */}
                <div className="h-8 w-8 shrink-0 rounded-lg overflow-hidden flex items-center justify-center" style={{ background: 'var(--bg-muted)', border: '1px solid var(--border)' }}>
                  {p.image_url
                    ? <img src={p.image_url} alt={p.name} className="h-full w-full object-contain p-0.5" onError={e => { (e.target as HTMLImageElement).style.display='none' }} />
                    : <Package size={14} style={{ color: 'var(--text-subtle)' }} />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold truncate" style={{ color: 'var(--text-black)' }}>{p.name}</p>
                  {p.sku && <p className="text-[10px] font-mono" style={{ color: 'var(--text-subtle)' }}>{p.sku}</p>}
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[11px] font-bold" style={{ color: 'var(--green-700)' }}>{formatCurrency(p.quantity * p.unit_price)}</p>
                  <p className="text-[10px]" style={{ color: 'var(--text-subtle)' }}>qty {p.quantity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent movements */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
            <p className="text-[13px] font-semibold" style={{ color: 'var(--text-black)' }}>Recent Movements</p>
            <Link href="/movements" className="text-[11px] font-semibold flex items-center gap-0.5" style={{ color: 'var(--green-600)' }}>
              All <ChevronRight size={11} />
            </Link>
          </div>
          <div className="p-2 space-y-0.5">
            {loading ? <Skeleton rows={6} /> : recentMoves.length === 0 ? (
              <Empty label="No movements" link="/movements" cta="Record one →" />
            ) : recentMoves.map(m => (
              <div key={m.id} className="flex items-center gap-3 rounded-lg px-2 py-2 table-row-hover">
                <div className={cn(
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white',
                )} style={{ background: m.type === 'in' || m.type === 'scan' ? '#16a34a' : m.type === 'out' ? '#dc2626' : '#6366f1' }}>
                  {m.type === 'in' || m.type === 'scan' ? <ArrowDownCircle size={14} /> : <ArrowUpCircle size={14} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold truncate" style={{ color: 'var(--text-black)' }}>{(m as any).product?.name ?? '—'}</p>
                  <p className="text-[10px] capitalize" style={{ color: 'var(--text-muted)' }}>{m.type}</p>
                </div>
                <span className="text-[12px] font-bold shrink-0" style={{ color: m.type === 'in' || m.type === 'scan' ? '#16a34a' : '#dc2626' }}>
                  {m.type === 'in' || m.type === 'scan' ? '+' : '-'}{m.quantity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Low stock */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
            <div className="flex items-center gap-2">
              <p className="text-[13px] font-semibold" style={{ color: 'var(--text-black)' }}>Low Stock</p>
              {stats.lowStock > 0 && (
                <span className="badge" style={{ background: '#fef3c7', color: '#d97706', border: '1px solid #fde047' }}>
                  {stats.lowStock}
                </span>
              )}
            </div>
            <Link href="/inventory" className="text-[11px] font-semibold" style={{ color: 'var(--green-600)' }}>Manage →</Link>
          </div>
          <div className="p-2 space-y-0.5">
            {loading ? <Skeleton rows={5} /> : lowStockItems.length === 0 ? (
              <div className="flex flex-col items-center py-6 gap-2">
                <div className="h-10 w-10 rounded-full flex items-center justify-center" style={{ background: 'var(--green-100)' }}>
                  <Package size={18} style={{ color: 'var(--green-600)' }} />
                </div>
                <p className="text-[12px] font-semibold" style={{ color: 'var(--text-black)' }}>All stock healthy</p>
                <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>No items below minimum</p>
              </div>
            ) : lowStockItems.map(p => {
              const s = getStockStatus(p.quantity, p.min_quantity)
              return (
                <div key={p.id} className="flex items-center gap-3 rounded-lg px-2 py-2 table-row-hover">
                  {p.image_url ? (
                    <div className="h-7 w-7 shrink-0 rounded-lg overflow-hidden" style={{ border: '1px solid var(--border)' }}>
                      <img src={p.image_url} alt={p.name} className="h-full w-full object-contain p-0.5" onError={e => { (e.target as HTMLImageElement).style.display='none' }} />
                    </div>
                  ) : (
                    <span className="h-2 w-2 rounded-full shrink-0" style={{ background: s.dot }} />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold truncate" style={{ color: 'var(--text-black)' }}>{p.name}</p>
                    <p className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>{p.sku ?? '—'}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold" style={{ color: s.color }}>{p.quantity}</p>
                    <p className="text-[10px]" style={{ color: 'var(--text-subtle)' }}>/{p.min_quantity}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Category chart */}
        <div className="lg:col-span-2 card p-5">
          <p className="text-[13px] font-semibold mb-0.5" style={{ color: 'var(--text-black)' }}>Products by Category</p>
          <p className="text-[11px] mb-4" style={{ color: 'var(--text-muted)' }}>SKUs per category</p>
          {loading ? (
            <div className="h-32 flex items-center justify-center">
              <div className="h-6 w-6 rounded-full border-2 border-green-500 border-t-transparent animate-spin" />
            </div>
          ) : catData.length === 0 ? (
            <div className="h-32 flex items-center justify-center">
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No categories yet</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={130}>
              <BarChart data={catData} margin={{ top: 5, right: 0, left: -28, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: 'var(--text-subtle)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-subtle)', fontSize: 10 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
                  formatter={(v: number) => [v, 'Products']}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={32}>
                  {catData.map((c, i) => <Cell key={i} fill={c.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Quick actions */}
        <div className="card p-4">
          <p className="text-[13px] font-semibold mb-3" style={{ color: 'var(--text-black)' }}>Quick Actions</p>
          <div className="space-y-2">
            {[
              { href: '/inventory', label: 'Add Product',     sub: 'Create new item',     icon: <Package size={15} />,  color: '#16a34a', light: '#dcfce7' },
              { href: '/scanner',   label: 'Scan Barcode',    sub: 'Stock in / out',      icon: <ScanLine size={15} />, color: '#2563eb', light: '#dbeafe' },
              { href: '/movements', label: 'Record Movement', sub: 'Manual adjustment',   icon: <Activity size={15} />, color: '#7c3aed', light: '#ede9fe' },
              { href: '/reports',   label: 'View Reports',    sub: 'Analytics',           icon: <BarChart3 size={15} />,color: '#d97706', light: '#fef3c7' },
            ].map(a => (
              <Link key={a.href} href={a.href}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors"
                style={{ border: '1px solid var(--border)', background: 'var(--bg-card)' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-muted)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'var(--bg-card)')}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: a.light, color: a.color }}>
                  {a.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold" style={{ color: 'var(--text-black)' }}>{a.label}</p>
                  <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{a.sub}</p>
                </div>
                <ChevronRight size={13} style={{ color: 'var(--text-subtle)' }} />
              </Link>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}

// ── Helpers ────────────────────────────────────────────────────────────────────
function buildChartData(movements: StockMovement[]) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const day = d.toISOString().slice(0, 10)
    const label = d.toLocaleDateString('en-US', { weekday: 'short' })
    const dm = movements.filter(m => m.created_at.slice(0, 10) === day)
    return {
      date: label,
      in:  dm.filter(m => m.type === 'in').reduce((s, m) => s + m.quantity, 0),
      out: dm.filter(m => m.type === 'out').reduce((s, m) => s + m.quantity, 0),
    }
  })
}

function Skeleton({ rows }: { rows: number }) {
  return (
    <div className="p-2 space-y-2">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-8 rounded-lg animate-pulse" style={{ background: 'var(--bg-muted)', opacity: 1 - i * 0.15 }} />
      ))}
    </div>
  )
}

function Empty({ label, link, cta }: { label: string; link: string; cta: string }) {
  return (
    <div className="flex flex-col items-center py-8 gap-2 text-center">
      <p className="text-[12px]" style={{ color: 'var(--text-muted)' }}>{label}</p>
      <Link href={link} className="text-[11px] font-semibold" style={{ color: 'var(--green-600)' }}>{cta}</Link>
    </div>
  )
}
