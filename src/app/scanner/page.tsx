'use client'

import { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import {
  ScanLine, Package, ArrowDown, ArrowUp, Search, Hash,
  CheckCircle, XCircle, Loader2, ToggleLeft, ToggleRight,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { getProductByBarcode, addStockMovement, logScan } from '@/lib/supabase'
import type { Product } from '@/lib/types'
import { formatCurrency, getStockStatus, cn } from '@/lib/utils'

// Dynamic import avoids SSR issues with AudioContext
const BarcodeScanner = dynamic(() => import('@/components/BarcodeScanner'), { ssr: false })

type ScanAction = 'lookup' | 'stock_in' | 'stock_out'

export default function ScannerPage() {
  const [scannerOn,  setScannerOn]  = useState(false)
  const [action,     setAction]     = useState<ScanAction>('lookup')
  const [qty,        setQty]        = useState(1)
  const [loading,    setLoading]    = useState(false)
  const [product,    setProduct]    = useState<Product | null>(null)
  const [notFound,   setNotFound]   = useState(false)
  const [lastScan,   setLastScan]   = useState('')
  const [manualCode, setManualCode] = useState('')

  const processBarcode = useCallback(async (barcode: string) => {
    if (loading) return
    setLoading(true)
    setNotFound(false)
    setLastScan(barcode)

    try {
      const found = await getProductByBarcode(barcode) as Product | null

      if (!found) {
        setNotFound(true)
        setProduct(null)
        await logScan(barcode, null, action, qty, false)
        toast.error(`No product found for: ${barcode}`)
        setLoading(false)
        return
      }

      setProduct(found)

      if (action === 'stock_in') {
        await addStockMovement(found.id, 'in', qty, `Scanner stock-in: ${barcode}`)
        await logScan(barcode, found.id, action, qty, true)
        toast.success(`+${qty} added to "${found.name}"`)
      } else if (action === 'stock_out') {
        if (found.quantity < qty) {
          toast.error(`Insufficient stock (only ${found.quantity} available)`)
          await logScan(barcode, found.id, action, qty, false)
        } else {
          await addStockMovement(found.id, 'out', qty, `Scanner stock-out: ${barcode}`)
          await logScan(barcode, found.id, action, qty, true)
          toast.success(`-${qty} removed from "${found.name}"`)
        }
      } else {
        await logScan(barcode, found.id, action, qty, true)
        toast.success(`Found: ${found.name}`)
      }
    } catch (_) {
      toast.error('Error processing scan')
    } finally {
      setLoading(false)
    }
  }, [loading, action, qty])

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const code = manualCode.trim()
    if (!code) return
    processBarcode(code)
    setManualCode('')
  }

  const stockStatus = product ? getStockStatus(product.quantity, product.min_quantity) : null

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-display">Barcode Scanner</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          Plug in your barcode scanner and scan — or type a code manually
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Left panel */}
        <div className="lg:col-span-3 space-y-4">

          {/* Action + qty selector */}
          <div className="glass-card p-4 space-y-3">
            {/* Action tabs */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-2">
                Scan Action
              </p>
              <div className="flex rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 text-xs font-semibold">
                {(['lookup', 'stock_in', 'stock_out'] as ScanAction[]).map(a => (
                  <button
                    key={a}
                    onClick={() => setAction(a)}
                    className={cn(
                      'flex-1 py-2.5 transition-colors',
                      action === a
                        ? a === 'stock_in'  ? 'bg-green-600 text-white'
                          : a === 'stock_out' ? 'bg-red-500 text-white'
                          : 'bg-blue-500 text-white'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-white/5',
                    )}
                  >
                    {a === 'stock_in' ? '＋ Stock In' : a === 'stock_out' ? '－ Stock Out' : '🔍 Lookup'}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            {action !== 'lookup' && (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-2">
                  Quantity per Scan
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQty(q => Math.max(1, q - 1))}
                    className="h-9 w-9 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white text-lg
                               hover:border-gray-400 transition-colors"
                  >−</button>
                  <span className="w-12 text-center text-lg font-bold text-gray-900 dark:text-white">{qty}</span>
                  <button
                    onClick={() => setQty(q => q + 1)}
                    className="h-9 w-9 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white text-lg
                               hover:border-gray-400 transition-colors"
                  >+</button>
                  <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">units per scan</span>
                </div>
              </div>
            )}
          </div>

          {/* Scanner widget */}
          <BarcodeScanner onScan={processBarcode} active={scannerOn} />

          {/* Enable / disable toggle */}
          <button
            onClick={() => setScannerOn(o => !o)}
            className={cn(
              'w-full flex items-center justify-center gap-3 rounded-xl py-3.5 text-sm font-semibold transition-all border',
              scannerOn
                ? 'bg-red-500/15 border-red-500/40 text-red-400 hover:bg-red-500/25'
                : 'bg-green-600 border-green-600 text-white hover:bg-green-700 animate-pulse-green',
            )}
          >
            {scannerOn
              ? <><ToggleRight size={20} /> Disable Scanner</>
              : <><ToggleLeft  size={20} /> Enable Scanner</>
            }
          </button>

          {/* Manual entry */}
          <div className="glass-card p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Hash size={13} className="text-gray-500 dark:text-gray-400" />
              <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">Manual Entry</p>
            </div>
            <form onSubmit={handleManualSubmit} className="flex gap-2">
              <input
                type="text"
                value={manualCode}
                onChange={e => setManualCode(e.target.value)}
                placeholder="Type or paste barcode / SKU…"
                className="input-base flex-1 font-mono text-xs"
              />
              <button
                type="submit"
                disabled={!manualCode.trim() || loading}
                className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-green-700 disabled:opacity-40 transition-colors shrink-0"
              >
                {loading ? <Loader2 size={14} className="animate-spin" /> : <Search size={14} />}
                Search
              </button>
            </form>
            <p className="text-[10px] text-gray-400 dark:text-gray-500">
              Works even when scanner is disabled — useful for manual lookups.
            </p>
          </div>
        </div>

        {/* Result panel */}
        <div className="lg:col-span-2 space-y-4">
          {/* Last scanned */}
          {lastScan && (
            <div className="glass-card p-4">
              <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Last Scanned</p>
              <p className="font-mono text-sm text-green-700 dark:text-green-300 truncate">{lastScan}</p>
            </div>
          )}

          {/* Product result */}
          {loading ? (
            <div className="glass-card p-10 flex flex-col items-center justify-center text-center">
              <Loader2 size={32} className="text-green-600 dark:text-green-400 animate-spin mb-3" />
              <p className="text-sm text-gray-500 dark:text-gray-400">Looking up product…</p>
            </div>
          ) : notFound ? (
            <div className="glass-card p-10 flex flex-col items-center justify-center text-center">
              <XCircle size={36} className="text-red-400 mb-3" />
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Product Not Found</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-mono">{lastScan}</p>
            </div>
          ) : product ? (
            <ProductCard product={product} action={action} qty={qty} />
          ) : (
            <div className="glass-card p-10 flex flex-col items-center justify-center text-center">
              <ScanLine size={36} className="text-gray-300 dark:border-gray-600 mb-3" />
              <p className="text-sm text-gray-500 dark:text-gray-400">Waiting for scan…</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                {scannerOn ? 'Scanner is active' : 'Enable scanner or use manual entry'}
              </p>
            </div>
          )}

          {/* How to use tip */}
          <div className="glass-card p-4 space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">How it works</p>
            <ol className="space-y-1.5 text-xs text-gray-500 dark:text-gray-400">
              {[
                'Plug in your USB or Bluetooth barcode scanner',
                'Click "Enable Scanner" above',
                'Select an action (Lookup / Stock In / Stock Out)',
                'Scan any barcode — results appear instantly',
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="shrink-0 flex h-4 w-4 items-center justify-center rounded-full
                                   bg-gray-100 dark:bg-gray-800 text-[9px] font-bold text-gray-500 dark:text-gray-400 mt-0.5">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProductCard({ product, action, qty }: { product: Product; action: ScanAction; qty: number }) {
  const status = getStockStatus(product.quantity, product.min_quantity)
  return (
    <div className="glass-card overflow-hidden animate-slide-up">
      <div className={cn(
        'h-1 w-full',
        action === 'stock_in'  ? 'bg-green-500' :
        action === 'stock_out' ? 'bg-red-400'   : 'bg-blue-400',
      )} />
      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white leading-snug">{product.name}</h2>
            {product.sku && <p className="text-xs text-gray-500 dark:text-gray-400 font-mono mt-0.5">{product.sku}</p>}
          </div>
          <CheckCircle size={20} className="text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg bg-gray-100 dark:bg-gray-800 p-3">
            <p className="text-gray-500 dark:text-gray-400 mb-1">Current Stock</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{product.quantity}</p>
          </div>
          <div className="rounded-lg bg-gray-100 dark:bg-gray-800 p-3">
            <p className="text-gray-500 dark:text-gray-400 mb-1">Unit Price</p>
            <p className="text-lg font-bold text-green-600 dark:text-green-400">{formatCurrency(product.unit_price)}</p>
          </div>
        </div>

        {action !== 'lookup' && (
          <div className={cn(
            'flex items-center gap-2 rounded-lg p-3 text-sm font-semibold',
            action === 'stock_in'
              ? 'bg-green-600 border border-green-700 text-white'
              : 'bg-red-500/10 border border-red-500/20 text-red-400',
          )}>
            {action === 'stock_in' ? <ArrowDown size={16} /> : <ArrowUp size={16} />}
            {action === 'stock_in' ? `+${qty} units added` : `-${qty} units removed`}
          </div>
        )}

        <div className="flex items-center gap-2">
          <span className={cn('badge', status.bg, status.color)}>
            <span className={cn('h-1.5 w-1.5 rounded-full', status.dot)} />
            {status.label}
          </span>
          {product.location && (
            <span className="text-xs text-gray-500 dark:text-gray-400">📍 {product.location}</span>
          )}
        </div>

        {product.description && (
          <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">{product.description}</p>
        )}
      </div>
    </div>
  )
}
