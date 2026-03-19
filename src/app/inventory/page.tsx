'use client'

import { Suspense, useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  Plus, Search, Package, Edit2, Trash2,
  AlertTriangle, ChevronDown, X, Loader2,
} from 'lucide-react'
import toast from 'react-hot-toast'
import {
  getProducts, getCategories, deleteProduct,
} from '@/lib/supabase'
import type { Product, Category } from '@/lib/types'
import { formatCurrency, getStockStatus, cn } from '@/lib/utils'
import ProductModal from '@/components/ProductModal'

function InventoryContent() {
  const searchParams = useSearchParams()
  const [products,   setProducts]   = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [search,     setSearch]     = useState(searchParams.get('search') ?? '')
  const [catFilter,  setCatFilter]  = useState('')
  const [stockFilter, setStockFilter] = useState('')
  const [loading,    setLoading]    = useState(true)
  const [showModal,  setShowModal]  = useState(false)
  const [editProduct, setEditProduct] = useState<Product | null>(null)
  const [deleting,   setDeleting]   = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const [p, c] = await Promise.all([
        getProducts(search || undefined, catFilter || undefined),
        getCategories(),
      ])
      let filtered = p as Product[]
      if (stockFilter === 'low') {
        filtered = filtered.filter(pr => pr.quantity <= pr.min_quantity && pr.quantity > 0)
      } else if (stockFilter === 'out') {
        filtered = filtered.filter(pr => pr.quantity === 0)
      }
      setProducts(filtered)
      setCategories(c as Category[])
    } catch (_) {
      toast.error('Failed to load inventory')
    } finally {
      setLoading(false)
    }
  }, [search, catFilter, stockFilter])

  useEffect(() => { load() }, [load])

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Archive "${name}"?`)) return
    setDeleting(id)
    try {
      await deleteProduct(id)
      toast.success(`${name} archived`)
      load()
    } catch (_) {
      toast.error('Failed to delete product')
    } finally {
      setDeleting(null)
    }
  }

  const openCreate = () => { setEditProduct(null); setShowModal(true) }
  const openEdit   = (p: Product) => { setEditProduct(p); setShowModal(true) }

  const totalValue = products.reduce((s, p) => s + p.quantity * p.unit_price, 0)
  const lowCount   = products.filter(p => p.quantity <= p.min_quantity).length

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-display">Inventory</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {products.length} product{products.length !== 1 ? 's' : ''} · Value: {formatCurrency(totalValue)}
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 transition-colors shrink-0 "
        >
          <Plus size={16} />
          Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="glass-card p-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Search */}
          <div className="relative flex-1 min-w-48">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search name, SKU, barcode…"
              className="input-base pl-9 h-9 text-xs"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:text-white">
                <X size={13} />
              </button>
            )}
          </div>

          {/* Category filter */}
          <div className="relative">
            <select
              value={catFilter}
              onChange={e => setCatFilter(e.target.value)}
              className="input-base h-9 text-xs pr-8 appearance-none"
              style={{ width: 150 }}
            >
              <option value="">All Categories</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 pointer-events-none" />
          </div>

          {/* Stock filter */}
          <div className="relative">
            <select
              value={stockFilter}
              onChange={e => setStockFilter(e.target.value)}
              className="input-base h-9 text-xs pr-8 appearance-none"
              style={{ width: 140 }}
            >
              <option value="">All Stock</option>
              <option value="low">Low Stock</option>
              <option value="out">Out of Stock</option>
            </select>
            <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 pointer-events-none" />
          </div>

          {lowCount > 0 && (
            <span className="flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-400">
              <AlertTriangle size={12} />
              {lowCount} low stock
            </span>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={24} className="animate-spin text-green-600 dark:text-green-400" />
          </div>
        ) : products.length === 0 ? (
          <EmptyState onAdd={openCreate} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  {['Product', 'SKU / Barcode', 'Category', 'Qty', 'Unit Price', 'Value', 'Status', ''].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map(p => {
                  const status = getStockStatus(p.quantity, p.min_quantity)
                  return (
                    <tr key={p.id} className="border-b border-gray-100 dark:border-gray-800 table-row-hover">
                      {/* Product */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {/* Image or fallback icon */}
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl overflow-hidden"
                            style={{ background: 'var(--bg-secondary)', border: '1.5px solid var(--border-default)' }}
                          >
                            {p.image_url ? (
                              <img
                                src={p.image_url}
                                alt={p.name}
                                className="h-full w-full object-contain p-0.5"
                                onError={e => {
                                  const el = e.currentTarget
                                  el.style.display = 'none'
                                  const parent = el.parentElement
                                  if (parent) parent.innerHTML = '<span style="font-size:18px">📦</span>'
                                }}
                              />
                            ) : (
                              <Package size={16} style={{ color: 'var(--text-muted)' }} />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-xs leading-tight" style={{ color: 'var(--text-primary)' }}>{p.name}</p>
                            {p.location && (
                              <p className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>📍 {p.location}</p>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* SKU / Barcode */}
                      <td className="px-4 py-3">
                        <div className="space-y-0.5">
                          {p.sku     && <p className="font-mono text-[10px] text-gray-700 dark:text-gray-300">{p.sku}</p>}
                          {p.barcode && <p className="font-mono text-[10px] text-gray-500 dark:text-gray-400">{p.barcode}</p>}
                          {!p.sku && !p.barcode && <p className="text-[10px] text-gray-400 dark:text-gray-500">—</p>}
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-4 py-3">
                        {p.category ? (
                          <span
                            className="badge text-[10px]"
                            style={{
                              background: `${p.category.color}20`,
                              color: p.category.color,
                            }}
                          >
                            {p.category.name}
                          </span>
                        ) : (
                          <span className="text-[10px] text-gray-400 dark:text-gray-500">—</span>
                        )}
                      </td>

                      {/* Qty */}
                      <td className="px-4 py-3">
                        <span className={cn(
                          'text-sm font-bold',
                          p.quantity === 0 ? 'text-red-400' :
                          p.quantity <= p.min_quantity ? 'text-amber-400' : 'text-gray-900 dark:text-white',
                        )}>
                          {p.quantity}
                        </span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500"> / {p.min_quantity}</span>
                      </td>

                      {/* Unit Price */}
                      <td className="px-4 py-3 text-xs text-green-600 dark:text-green-400 font-medium">
                        {formatCurrency(p.unit_price)}
                      </td>

                      {/* Total Value */}
                      <td className="px-4 py-3 text-xs text-gray-700 dark:text-gray-300">
                        {formatCurrency(p.quantity * p.unit_price)}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3">
                        <span className={cn('badge text-[10px]', status.bg, status.color)}>
                          <span className={cn('h-1.5 w-1.5 rounded-full', status.dot)} />
                          {status.label}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => openEdit(p)}
                            className="flex h-7 w-7 items-center justify-center rounded-lg
                                       text-gray-500 dark:text-gray-400 hover:text-green-600 dark:text-green-400 hover:bg-green-600 dark:bg-green-500/10
                                       transition-colors"
                          >
                            <Edit2 size={13} />
                          </button>
                          <button
                            onClick={() => handleDelete(p.id, p.name)}
                            disabled={deleting === p.id}
                            className="flex h-7 w-7 items-center justify-center rounded-lg
                                       text-gray-500 dark:text-gray-400 hover:text-red-400 hover:bg-red-500/10
                                       transition-colors disabled:opacity-40"
                          >
                            {deleting === p.id
                              ? <Loader2 size={13} className="animate-spin" />
                              : <Trash2 size={13} />
                            }
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Product Modal */}
      {showModal && (
        <ProductModal
          product={editProduct}
          categories={categories}
          onClose={() => setShowModal(false)}
          onSaved={() => { setShowModal(false); load() }}
        />
      )}
    </div>
  )
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800 mb-4">
        <Package size={28} className="text-gray-400 dark:text-gray-500" />
      </div>
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white">No products found</h3>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-xs">
        Add your first product or adjust the search filters
      </p>
      <button
        onClick={onAdd}
        className="mt-4 flex items-center gap-2 rounded-xl bg-green-600 dark:bg-green-500 px-4 py-2 text-xs font-semibold text-white  hover:bg-green-700 dark:bg-green-600 transition-colors"
      >
        <Plus size={13} /> Add Product
      </button>
    </div>
  )
}

export default function InventoryPage() {
  return (
    <Suspense fallback={
      <div className="space-y-4 animate-pulse">
        <div className="h-8 w-48 rounded-xl bg-gray-200 dark:bg-gray-700" />
        <div className="h-12 rounded-xl bg-gray-100 dark:bg-gray-800" />
        <div className="h-96 rounded-xl bg-gray-100 dark:bg-gray-800" />
      </div>
    }>
      <InventoryContent />
    </Suspense>
  )
}
