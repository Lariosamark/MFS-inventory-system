'use client'

import { useEffect, useState } from 'react'
import {
  ArrowDownCircle, ArrowUpCircle, RefreshCw, SlidersHorizontal,
  Loader2, Package, ChevronDown,
} from 'lucide-react'
import { getStockMovements, getProducts, addStockMovement } from '@/lib/supabase'
import type { StockMovement, Product } from '@/lib/types'
import { formatDate, formatCurrency, cn } from '@/lib/utils'
import toast from 'react-hot-toast'

const TYPE_COLORS = {
  in:         { bg: 'bg-green-50 dark:bg-green-900/20',   text: 'text-green-700 dark:text-green-400',  label: 'Stock In'    },
  out:        { bg: 'bg-red-500/10',    text: 'text-red-400',    label: 'Stock Out'   },
  adjustment: { bg: 'bg-blue-500/10',   text: 'text-blue-400',   label: 'Adjustment'  },
  scan:       { bg: 'bg-purple-500/10', text: 'text-purple-400', label: 'Scan'        },
}

export default function MovementsPage() {
  const [movements, setMovements] = useState<StockMovement[]>([])
  const [products,  setProducts]  = useState<Product[]>([])
  const [loading,   setLoading]   = useState(true)
  const [showForm,  setShowForm]  = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const [m, p] = await Promise.all([getStockMovements(), getProducts()])
      setMovements(m as StockMovement[])
      setProducts(p as Product[])
    } catch (_) {
      toast.error('Failed to load movements')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-display">Stock Movements</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Audit log of all inventory changes</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={load}
            className="flex items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800
                       px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:text-white transition-all"
          >
            <RefreshCw size={13} className={cn(loading && 'animate-spin')} />
            Refresh
          </button>
          <button
            onClick={() => setShowForm(s => !s)}
            className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2 text-xs font-semibold text-white hover:bg-green-700 dark:bg-green-600 transition-colors"
          >
            <SlidersHorizontal size={14} />
            Record Movement
          </button>
        </div>
      </div>

      {/* Quick form */}
      {showForm && (
        <QuickMovementForm
          products={products}
          onSaved={() => { setShowForm(false); load() }}
        />
      )}

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {(['in', 'out', 'adjustment', 'scan'] as const).map(type => {
          const count = movements.filter(m => m.type === type).length
          const c = TYPE_COLORS[type]
          return (
            <div key={type} className="glass-card p-4">
              <p className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
                {c.label}
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{count}</p>
            </div>
          )
        })}
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 size={24} className="animate-spin text-green-600 dark:text-green-400" />
          </div>
        ) : movements.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <ArrowDownCircle size={32} className="text-gray-300 dark:border-gray-600 mb-3" />
            <p className="text-sm text-gray-500 dark:text-gray-400">No movements recorded yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  {['Type', 'Product', 'Quantity', 'Reference', 'Notes', 'Date'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {movements.map(m => {
                  const c = TYPE_COLORS[m.type]
                  return (
                    <tr key={m.id} className="border-b border-gray-100 dark:border-gray-800 table-row-hover">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {m.type === 'in' || m.type === 'scan'
                            ? <ArrowDownCircle size={14} className="text-green-600 dark:text-green-400" />
                            : <ArrowUpCircle  size={14} className="text-red-400" />
                          }
                          <span className={cn('badge text-[10px]', c.bg, c.text)}>
                            {c.label}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-gray-100 dark:bg-gray-800">
                            <Package size={11} className="text-gray-500 dark:text-gray-400" />
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white truncate max-w-[120px]">
                            {(m as any).product?.name ?? '—'}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn(
                          'font-bold text-sm',
                          m.type === 'in' || m.type === 'scan'
                            ? 'text-green-600 dark:text-green-400'
                            : m.type === 'out' ? 'text-red-400' : 'text-blue-400',
                        )}>
                          {m.type === 'in' || m.type === 'scan' ? '+' : '-'}{m.quantity}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-gray-500 dark:text-gray-400 text-[10px]">
                        {m.reference ?? '—'}
                      </td>
                      <td className="px-4 py-3 text-gray-500 dark:text-gray-400 max-w-[180px] truncate">
                        {m.notes ?? '—'}
                      </td>
                      <td className="px-4 py-3 text-gray-500 dark:text-gray-400 whitespace-nowrap">
                        {formatDate(m.created_at)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Quick movement form ────────────────────────────────────────────────────────

function QuickMovementForm({
  products,
  onSaved,
}: {
  products: Product[]
  onSaved: () => void
}) {
  const [saving,    setSaving]    = useState(false)
  const [productId, setProductId] = useState('')
  const [type,      setType]      = useState<'in' | 'out' | 'adjustment'>('in')
  const [qty,       setQty]       = useState(1)
  const [notes,     setNotes]     = useState('')
  const [ref,       setRef]       = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!productId) return toast.error('Select a product')
    setSaving(true)
    try {
      await addStockMovement(productId, type, qty, notes || undefined, ref || undefined)
      toast.success('Movement recorded')
      onSaved()
    } catch (err: any) {
      toast.error(err?.message ?? 'Failed to record movement')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card p-5 animate-slide-up">
      <h3 className="text-xs font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">
        Record Stock Movement
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 items-end">
        {/* Product */}
        <div className="lg:col-span-2 space-y-1.5">
          <label className="text-[10px] font-medium text-gray-500 dark:text-gray-400">Product *</label>
          <div className="relative">
            <select
              value={productId}
              onChange={e => setProductId(e.target.value)}
              className="input-base text-xs pr-8 appearance-none"
              required
            >
              <option value="">Select product…</option>
              {products.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Type */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-medium text-gray-500 dark:text-gray-400">Type</label>
          <div className="relative">
            <select
              value={type}
              onChange={e => setType(e.target.value as any)}
              className="input-base text-xs pr-8 appearance-none"
            >
              <option value="in">Stock In</option>
              <option value="out">Stock Out</option>
              <option value="adjustment">Adjustment</option>
            </select>
            <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Qty */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-medium text-gray-500 dark:text-gray-400">Quantity</label>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={e => setQty(Number(e.target.value))}
            className="input-base text-xs"
            required
          />
        </div>

        {/* Notes */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-medium text-gray-500 dark:text-gray-400">Notes</label>
          <input
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Optional…"
            className="input-base text-xs"
          />
        </div>

        {/* Submit */}
        <div className="flex items-end">
          <button
            type="submit"
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-green-600 dark:bg-green-500 px-4 py-2.5
                       text-xs font-semibold text-white  hover:bg-green-700 dark:bg-green-600 disabled:opacity-50 transition-colors"
          >
            {saving ? <Loader2 size={13} className="animate-spin" /> : null}
            Save
          </button>
        </div>
      </div>
    </form>
  )
}
