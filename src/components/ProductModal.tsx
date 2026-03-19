'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import {
  X, Loader2, Package, ScanLine, CheckCircle,
  Search, Sparkles, AlertCircle, Upload, ImageIcon, Trash2,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { createProduct, updateProduct, supabase } from '@/lib/supabase'
import type { Product, Category } from '@/lib/types'
import { cn } from '@/lib/utils'

interface Props {
  product:    Product | null
  categories: Category[]
  onClose:    () => void
  onSaved:    () => void
}

interface LookupResult {
  found:        boolean
  source?:      string
  name?:        string
  description?: string
  brand?:       string
  category?:    string
  image_url?:   string
  message?:     string
  errors?:      string[]
}

const SCAN_SPEED_THRESHOLD = 50
const MIN_BARCODE_LENGTH   = 3

export default function ProductModal({ product, categories, onClose, onSaved }: Props) {
  const isEdit = !!product

  const [saving,        setSaving]        = useState(false)
  const [scannerActive, setScannerActive] = useState(false)
  const [scanStatus,    setScanStatus]    = useState<'idle' | 'scanning' | 'success'>('idle')
  const [lookupStatus,  setLookupStatus]  = useState<'idle' | 'loading' | 'found' | 'not_found'>('idle')
  const [lookupResult,  setLookupResult]  = useState<LookupResult | null>(null)
  const [modelQuery,    setModelQuery]    = useState('')
  const [modelResults,  setModelResults]  = useState<any[]>([])
  const [modelLoading,  setModelLoading]  = useState(false)
  const [showModelDrop, setShowModelDrop] = useState(false)
  const [imagePreview,  setImagePreview]  = useState<string>(product?.image_url ?? '')
  const [imageUploading,   setImageUploading]   = useState(false)
  const [barcodeConflict,  setBarcodeConflict]  = useState<string | null>(null)
  const barcodeCheckTimeout = useRef<NodeJS.Timeout>()

  const bufferRef          = useRef('')
  const lastKeyTime        = useRef(0)
  const barcodeInputRef    = useRef<HTMLInputElement>(null)
  const fileInputRef       = useRef<HTMLInputElement>(null)
  const modelSearchTimeout = useRef<NodeJS.Timeout>()

  const [form, setForm] = useState({
    name:         product?.name         ?? '',
    sku:          product?.sku          ?? '',
    barcode:      product?.barcode      ?? '',
    description:  product?.description  ?? '',
    category_id:  product?.category_id  ?? '',
    quantity:     product?.quantity     !== undefined ? String(product.quantity)     : '',
    min_quantity: product?.min_quantity !== undefined ? String(product.min_quantity) : '',
    unit_price:   product?.unit_price   !== undefined ? String(product.unit_price)   : '',
    cost_price:   product?.cost_price   !== undefined ? String(product.cost_price)   : '',
    location:     product?.location     ?? '',
    image_url:    product?.image_url    ?? '',
  })

  const set = (key: string, value: string) =>
    setForm(f => ({ ...f, [key]: value }))

  // Close on Escape
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  // Beep
  const beep = useCallback((success: boolean) => {
    try {
      const ctx  = new (window.AudioContext || (window as any).webkitAudioContext)()
      const osc  = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain); gain.connect(ctx.destination)
      osc.frequency.value = success ? 1047 : 330
      osc.type = 'sine'
      gain.gain.setValueAtTime(0.1, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15)
      osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.15)
    } catch (_) {}
  }, [])

  // ── Real-time barcode conflict check ────────────────────────────────────────
  const checkBarcodeConflict = useCallback((barcode: string) => {
    clearTimeout(barcodeCheckTimeout.current)
    setBarcodeConflict(null)
    if (!barcode.trim() || barcode.trim().length < 3) return

    barcodeCheckTimeout.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products?barcode=${encodeURIComponent(barcode.trim())}`)
        const data = await res.json()
        const existing = data.products?.[0]
        // If found and it's a different product (not the one being edited)
        if (existing && existing.id !== product?.id) {
          setBarcodeConflict(`Already used by: "${existing.name}"`)
        }
      } catch (_) {}
    }, 500)
  }, [product?.id])

  // ── Image upload ────────────────────────────────────────────────────────────
  const handleImageFile = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be under 5MB')
      return
    }

    // Show local preview immediately
    const localUrl = URL.createObjectURL(file)
    setImagePreview(localUrl)

    // Try uploading to Supabase Storage
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    if (!supabaseUrl || supabaseUrl.includes('your-project')) {
      // No Supabase configured — use base64 as fallback
      const reader = new FileReader()
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string
        setForm(f => ({ ...f, image_url: dataUrl }))
      }
      reader.readAsDataURL(file)
      toast.success('Image added (stored locally)')
      return
    }

    setImageUploading(true)
    try {
      const ext      = file.name.split('.').pop()
      const filename = `products/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
      const { data, error } = await supabase.storage
        .from('product-images')
        .upload(filename, file, { upsert: true })

      if (error) throw error

      const { data: urlData } = supabase.storage
        .from('product-images')
        .getPublicUrl(filename)

      const publicUrl = urlData.publicUrl
      setForm(f => ({ ...f, image_url: publicUrl }))
      setImagePreview(publicUrl)
      toast.success('Image uploaded')
    } catch (_) {
      // Fallback: store as base64
      const reader = new FileReader()
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string
        setForm(f => ({ ...f, image_url: dataUrl }))
      }
      reader.readAsDataURL(file)
      toast.success('Image added')
    } finally {
      setImageUploading(false)
    }
  }, [])

  const handleImageDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleImageFile(file)
  }, [handleImageFile])

  const removeImage = () => {
    setImagePreview('')
    setForm(f => ({ ...f, image_url: '' }))
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  // ── Barcode lookup ──────────────────────────────────────────────────────────
  const lookupBarcode = useCallback(async (barcode: string) => {
    if (!barcode.trim() || barcode.trim().length < MIN_BARCODE_LENGTH) return
    setLookupStatus('loading')
    setLookupResult(null)
    try {
      const res  = await fetch(`/api/barcode-lookup?barcode=${encodeURIComponent(barcode.trim())}`)
      const data: LookupResult = await res.json()
      setLookupResult(data)
      if (data.found) {
        setLookupStatus('found')
        setForm(f => ({
          ...f,
          barcode:     barcode.trim(),
          name:        f.name        || data.name        || '',
          description: f.description || data.description || data.brand || '',
          image_url:   f.image_url   || data.image_url   || '',
        }))
        if (data.image_url && !imagePreview) setImagePreview(data.image_url)
        beep(true)
        toast.success(`Found: ${data.name}`, { icon: '✨' })
      } else {
        setLookupStatus('not_found')
        beep(false)
      }
    } catch (_) {
      setLookupStatus('not_found')
      setLookupResult({ found: false, message: 'Lookup service unavailable' })
    }
  }, [beep, imagePreview])

  // ── Model number search ─────────────────────────────────────────────────────
  const searchModels = useCallback((q: string) => {
    clearTimeout(modelSearchTimeout.current)
    setModelQuery(q)
    if (q.trim().length < 2) { setModelResults([]); setShowModelDrop(false); return }
    setModelLoading(true)
    modelSearchTimeout.current = setTimeout(async () => {
      try {
        const res  = await fetch(`/api/model-search?q=${encodeURIComponent(q)}&limit=8`)
        const data = await res.json()
        setModelResults(data.results ?? [])
        setShowModelDrop(true)
      } catch (_) { setModelResults([]) }
      finally { setModelLoading(false) }
    }, 300)
  }, [])

  const applyModelResult = useCallback((item: any) => {
    setForm(f => ({
      ...f,
      name:        f.name        || item.name,
      description: f.description || item.description,
      sku:         f.sku         || item.model,
    }))
    setModelQuery(item.model)
    setShowModelDrop(false)
    setLookupResult({ found: true, source: `${item.brand} Local Database`, name: item.name, description: item.description, brand: item.brand, category: item.category })
    setLookupStatus('found')
    beep(true)
    toast.success(`${item.brand}: ${item.name}`, { icon: '✨' })
  }, [beep])

  // ── HID scanner ─────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!scannerActive) return
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if ((tag === 'INPUT' || tag === 'TEXTAREA') && e.target !== barcodeInputRef.current) return
      const now = Date.now()
      if (e.key === 'Enter') {
        const code = bufferRef.current.trim()
        if (code.length >= MIN_BARCODE_LENGTH) {
          setForm(f => ({ ...f, barcode: code }))
          setScanStatus('success')
          setScannerActive(false)
          lookupBarcode(code)
          setTimeout(() => setScanStatus('idle'), 2500)
        }
        bufferRef.current = ''; lastKeyTime.current = 0; return
      }
      if (e.key.length === 1) {
        const diff = now - lastKeyTime.current
        if (lastKeyTime.current === 0 || diff < SCAN_SPEED_THRESHOLD) {
          bufferRef.current += e.key; setScanStatus('scanning')
        } else { bufferRef.current = e.key }
        lastKeyTime.current = now
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [scannerActive, lookupBarcode])

  // ── Submit ──────────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) return toast.error('Product name is required')
    setSaving(true)
    try {
      const payload = {
        name:         form.name.trim(),
        sku:          form.sku.trim()         || null,
        barcode:      form.barcode.trim()     || null,
        description:  form.description.trim() || null,
        category_id:  form.category_id        || null,
        location:     form.location.trim()    || null,
        image_url:    form.image_url.trim()   || null,
        quantity:     form.quantity     !== '' ? Number(form.quantity)     : 0,
        min_quantity: form.min_quantity !== '' ? Number(form.min_quantity) : 0,
        unit_price:   form.unit_price   !== '' ? Number(form.unit_price)   : 0,
        cost_price:   form.cost_price   !== '' ? Number(form.cost_price)   : 0,
      }
      if (isEdit) { await updateProduct(product!.id, payload); toast.success('Product updated') }
      else { await createProduct(payload); toast.success('Product added') }
      onSaved()
    } catch (err: any) {
      const msg: string = err?.message ?? ''

      if (msg.includes('products_barcode_key') || msg.includes('barcode_key')) {
        toast.error('This barcode is already assigned to another product. Please use a different barcode or leave it empty.')
      } else if (msg.includes('products_sku_key') || msg.includes('sku_key')) {
        toast.error('This SKU is already in use. Please use a unique SKU.')
      } else if (msg.includes('unique constraint') || msg.includes('duplicate key')) {
        // Extract which field from the constraint name if possible
        const field = msg.match(/"products_([^"]+)_key"/)?.[1] ?? 'field'
        toast.error(`Duplicate value: the ${field} is already used by another product.`)
      } else {
        toast.error(msg || 'Failed to save product')
      }
    } finally { setSaving(false) }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div
        className="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl shadow-2xl animate-slide-up"
        style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border-default)' }}
      >
        {/* Header */}
        <div
          className="sticky top-0 z-10 flex items-center justify-between px-6 py-4"
          style={{ background: 'var(--bg-card)', borderBottom: '1.5px solid var(--border-default)' }}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl" style={{ background: '#dcfce7' }}>
              <Package size={16} style={{ color: '#16a34a' }} />
            </div>
            <h2 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {isEdit ? 'Edit Product' : 'Add New Product'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
            style={{ color: 'var(--text-muted)' }}
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">

          {/* ── IMAGE UPLOAD ─────────────────────────────────────────────── */}
          <Section title="Product Image">
            <div className="flex items-start gap-4">
              {/* Preview box */}
              <div
                className="relative shrink-0 h-28 w-28 rounded-2xl overflow-hidden flex items-center justify-center cursor-pointer group transition-all"
                style={{
                  background: 'var(--bg-secondary)',
                  border: imagePreview ? '2px solid #16a34a' : '2px dashed var(--border-strong)',
                }}
                onClick={() => fileInputRef.current?.click()}
                onDrop={handleImageDrop}
                onDragOver={e => e.preventDefault()}
              >
                {imageUploading ? (
                  <Loader2 size={24} className="animate-spin" style={{ color: '#16a34a' }} />
                ) : imagePreview ? (
                  <>
                    <img
                      src={imagePreview}
                      alt="Product"
                      className="h-full w-full object-contain p-1"
                      onError={() => setImagePreview('')}
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Upload size={20} className="text-white" />
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-1.5">
                    <ImageIcon size={24} style={{ color: 'var(--text-placeholder)' }} />
                    <span className="text-[10px] font-medium" style={{ color: 'var(--text-placeholder)' }}>
                      Click / Drop
                    </span>
                  </div>
                )}
              </div>

              {/* Upload controls */}
              <div className="flex-1 space-y-2">
                <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Upload or paste image URL
                </p>
                <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  JPG, PNG, WEBP up to 5MB. Drag & drop onto the box, or paste a URL below.
                </p>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-white transition-all"
                    style={{ background: '#16a34a' }}
                  >
                    <Upload size={12} /> Upload Image
                  </button>
                  {imagePreview && (
                    <button
                      type="button"
                      onClick={removeImage}
                      className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all"
                      style={{ background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' }}
                    >
                      <Trash2 size={12} /> Remove
                    </button>
                  )}
                </div>

                {/* URL input */}
                <input
                  type="url"
                  value={form.image_url.startsWith('data:') ? '' : form.image_url}
                  onChange={e => {
                    const url = e.target.value
                    set('image_url', url)
                    setImagePreview(url)
                  }}
                  placeholder="https://example.com/product.jpg"
                  className="input-base text-xs"
                />
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={e => {
                  const file = e.target.files?.[0]
                  if (file) handleImageFile(file)
                }}
              />
            </div>
          </Section>

          {/* ── UNV / RUIJIE MODEL SEARCH ─────────────────────────────────── */}
          <Section title="UNV / Ruijie Product Search">
            <p className="text-[10px] -mt-1" style={{ color: 'var(--text-muted)' }}>
              Type a model number to auto-fill product details
            </p>
            <div className="relative">
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-placeholder)' }} />
                <input
                  value={modelQuery}
                  onChange={e => searchModels(e.target.value)}
                  onFocus={() => modelResults.length > 0 && setShowModelDrop(true)}
                  onBlur={() => setTimeout(() => setShowModelDrop(false), 150)}
                  placeholder="e.g. IPC3614SB, RG-S1920GT, NVR301…"
                  className="input-base pl-9 font-mono text-xs"
                  autoComplete="off"
                />
                {modelLoading && <Loader2 size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 animate-spin" style={{ color: 'var(--text-muted)' }} />}
              </div>

              {showModelDrop && modelResults.length > 0 && (
                <div
                  className="absolute top-full left-0 right-0 z-50 mt-1 rounded-xl overflow-hidden shadow-2xl"
                  style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border-default)' }}
                >
                  {modelResults.map((item, i) => (
                    <button
                      key={i} type="button"
                      onMouseDown={() => applyModelResult(item)}
                      className="w-full flex items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-gray-50 dark:hover:bg-gray-800"
                      style={{ borderBottom: '1px solid var(--border-default)' }}
                    >
                      <div
                        className="shrink-0 mt-0.5 flex h-6 w-6 items-center justify-center rounded-lg text-[9px] font-bold text-white"
                        style={{ background: item.brand === 'UNV' ? '#2563eb' : item.brand === 'Ruijie' ? '#dc2626' : '#6b7280' }}
                      >
                        {item.brand === 'UNV' ? 'UN' : item.brand === 'Ruijie' ? 'RJ' : 'TL'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold" style={{ color: '#16a34a' }}>{item.model}</span>
                          <span className="text-[10px] rounded px-1.5 py-0.5" style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>{item.category}</span>
                        </div>
                        <p className="text-xs font-medium mt-0.5 truncate" style={{ color: 'var(--text-primary)' }}>{item.name}</p>
                        <p className="text-[10px] truncate" style={{ color: 'var(--text-muted)' }}>{item.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Section>

          {/* ── BARCODE SCANNER ───────────────────────────────────────────── */}
          <Section title="Barcode">
            <div className="space-y-2">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    ref={barcodeInputRef}
                    value={form.barcode}
                    onChange={e => {
                      set('barcode', e.target.value)
                      setLookupStatus('idle')
                      setLookupResult(null)
                      checkBarcodeConflict(e.target.value)
                    }}
                    placeholder={scannerActive ? 'Pull scanner trigger…' : 'Enter or scan barcode'}
                    className={cn(
                      'input-base font-mono pr-8 transition-all',
                      scannerActive && 'border-blue-400',
                      scanStatus === 'success' && 'border-green-500',
                    )}
                  />
                  <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
                    {scannerActive && scanStatus === 'scanning' && <div className="h-2.5 w-2.5 rounded-full bg-blue-400 animate-pulse" />}
                    {scanStatus === 'success' && <CheckCircle size={14} style={{ color: '#16a34a' }} />}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => lookupBarcode(form.barcode)}
                  disabled={!form.barcode.trim() || lookupStatus === 'loading'}
                  className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all disabled:opacity-40 shrink-0"
                  style={{ background: 'var(--bg-secondary)', border: '1.5px solid var(--border-default)', color: 'var(--text-secondary)' }}
                >
                  {lookupStatus === 'loading' ? <Loader2 size={13} className="animate-spin" /> : <Search size={13} />}
                  Lookup
                </button>
              </div>

              {barcodeConflict && (
                <div
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs"
                  style={{ background: '#fef2f2', border: '1.5px solid #fecaca', color: '#dc2626' }}
                >
                  <AlertCircle size={13} className="shrink-0" />
                  <span className="font-medium">Duplicate barcode — {barcodeConflict}</span>
                </div>
              )}

              <button
                type="button"
                onClick={() => { setScannerActive(a => !a); setScanStatus('idle'); bufferRef.current = ''; setLookupStatus('idle') }}
                className="w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-all"
                style={scannerActive ? {
                  background: '#eff6ff', border: '1.5px solid #93c5fd', color: '#1d4ed8',
                } : {
                  background: 'var(--bg-secondary)', border: '1.5px solid var(--border-default)', color: 'var(--text-secondary)',
                }}
              >
                <ScanLine size={14} className={scannerActive ? 'animate-pulse' : ''} />
                {scannerActive ? 'Stop Scanning' : 'Scan Barcode'}
              </button>

              {scannerActive && (
                <div
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs"
                  style={{ background: '#eff6ff', border: '1.5px solid #93c5fd', color: '#1e40af' }}
                >
                  <span className={cn('h-1.5 w-1.5 rounded-full shrink-0',
                    scanStatus === 'scanning' ? 'bg-blue-400 animate-pulse' :
                    scanStatus === 'success'  ? 'bg-green-500' : 'bg-blue-400 animate-pulse'
                  )} />
                  {scanStatus === 'success' ? 'Barcode captured!' : scanStatus === 'scanning' ? 'Reading…' : 'Point scanner at barcode and pull trigger'}
                </div>
              )}

              {/* Lookup result */}
              {lookupStatus === 'loading' && (
                <div className="flex items-center gap-3 rounded-xl p-4" style={{ background: 'var(--bg-secondary)', border: '1.5px solid var(--border-default)' }}>
                  <Loader2 size={18} className="animate-spin shrink-0" style={{ color: '#16a34a' }} />
                  <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>Looking up barcode…</p>
                </div>
              )}

              {lookupStatus === 'found' && lookupResult && (
                <div className="rounded-xl overflow-hidden" style={{ border: '1.5px solid #bbf7d0', background: '#f0fdf4' }}>
                  <div className="flex items-center gap-2 px-4 py-2.5" style={{ borderBottom: '1px solid #bbf7d0', background: '#dcfce7' }}>
                    <Sparkles size={13} style={{ color: '#16a34a' }} />
                    <p className="text-xs font-bold" style={{ color: '#15803d' }}>Product identified!</p>
                    <span className="ml-auto text-[10px]" style={{ color: '#4ade80' }}>via {lookupResult.source}</span>
                  </div>
                  <div className="p-4 flex gap-4">
                    {(lookupResult.image_url || imagePreview) && (
                      <img
                        src={lookupResult.image_url || imagePreview}
                        alt={lookupResult.name}
                        className="h-14 w-14 shrink-0 rounded-xl object-contain bg-white p-1"
                        onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                      />
                    )}
                    <div className="flex-1 min-w-0 space-y-1.5">
                      {lookupResult.name && <InfoRow label="Name" value={lookupResult.name} onUse={() => set('name', lookupResult.name!)} current={form.name} />}
                      {lookupResult.brand && <InfoRow label="Brand" value={lookupResult.brand} onUse={() => set('description', lookupResult.brand!)} current={form.description} />}
                      {lookupResult.description && lookupResult.description !== lookupResult.brand && (
                        <InfoRow label="Desc" value={lookupResult.description} onUse={() => set('description', lookupResult.description!)} current={form.description} />
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setForm(f => ({
                            ...f,
                            name:        lookupResult.name        || f.name,
                            description: lookupResult.description || lookupResult.brand || f.description,
                            image_url:   lookupResult.image_url   || f.image_url,
                          }))
                          if (lookupResult.image_url) setImagePreview(lookupResult.image_url)
                          toast.success('All fields filled')
                        }}
                        className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[10px] font-bold text-white"
                        style={{ background: '#16a34a' }}
                      >
                        <Sparkles size={10} /> Apply all
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {lookupStatus === 'not_found' && (
                <div className="rounded-xl p-3 space-y-1" style={{ background: '#fffbeb', border: '1.5px solid #fcd34d' }}>
                  <div className="flex items-center gap-2">
                    <AlertCircle size={14} style={{ color: '#d97706' }} />
                    <p className="text-xs font-semibold" style={{ color: '#92400e' }}>Not found in database</p>
                  </div>
                  <p className="text-[10px]" style={{ color: '#b45309' }}>
                    {lookupResult?.message ?? 'Fill in product details manually below'}
                  </p>
                  {lookupResult?.errors && lookupResult.errors.length > 0 && (
                    <details className="cursor-pointer">
                      <summary className="text-[10px]" style={{ color: '#d97706' }}>Show API errors</summary>
                      {lookupResult.errors.map((e, i) => (
                        <p key={i} className="font-mono text-[10px] mt-1" style={{ color: '#dc2626' }}>{e}</p>
                      ))}
                    </details>
                  )}
                </div>
              )}
            </div>
          </Section>

          {/* ── PRODUCT INFO ───────────────────────────────────────────────── */}
          <Section title="Product Information">
            <Field label="Product Name *">
              <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Enter product name" className="input-base" required />
            </Field>
            <Field label="SKU">
              <input value={form.sku} onChange={e => set('sku', e.target.value)} placeholder="e.g. WK-001" className="input-base" />
            </Field>
            <Field label="Description">
              <textarea value={form.description} onChange={e => set('description', e.target.value)} placeholder="Product description or brand" rows={2} className="input-base resize-none" />
            </Field>
          </Section>

          {/* ── CATEGORY & LOCATION ───────────────────────────────────────── */}
          <Section title="Category & Location">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Category">
                <select value={form.category_id} onChange={e => set('category_id', e.target.value)} className="input-base">
                  <option value="">Select category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </Field>
              <Field label="Location">
                <input value={form.location} onChange={e => set('location', e.target.value)} placeholder="e.g. Shelf A1" className="input-base" />
              </Field>
            </div>
          </Section>

          {/* ── STOCK ─────────────────────────────────────────────────────── */}
          <Section title="Stock Levels">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Current Quantity">
                <input type="number" min={0} value={form.quantity} onChange={e => set('quantity', e.target.value)} placeholder="0" className="input-base" />
              </Field>
              <Field label="Minimum Quantity">
                <input type="number" min={0} value={form.min_quantity} onChange={e => set('min_quantity', e.target.value)} placeholder="0" className="input-base" />
              </Field>
            </div>
          </Section>

          {/* ── PRICING ───────────────────────────────────────────────────── */}
          <Section title="Pricing">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Unit Price (₱)">
                <input type="number" min={0} step="0.01" value={form.unit_price} onChange={e => set('unit_price', e.target.value)} placeholder="0.00" className="input-base" />
              </Field>
              <Field label="Cost Price (₱)">
                <input type="number" min={0} step="0.01" value={form.cost_price} onChange={e => set('cost_price', e.target.value)} placeholder="0.00" className="input-base" />
              </Field>
            </div>
          </Section>

          {/* ── FOOTER ────────────────────────────────────────────────────── */}
          <div className="flex items-center justify-end gap-3 pt-2" style={{ borderTop: '1.5px solid var(--border-default)' }}>
            <button
              type="button" onClick={onClose}
              className="rounded-xl px-4 py-2 text-sm font-semibold transition-colors"
              style={{ color: 'var(--text-muted)' }}
            >
              Cancel
            </button>
            <button
              type="submit" disabled={saving || !!barcodeConflict}
              className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 transition-all"
              style={{ background: '#16a34a' }}
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              {isEdit ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function InfoRow({ label, value, onUse, current }: { label: string; value: string; onUse: () => void; current: string }) {
  const applied = current === value
  return (
    <div className="flex items-start gap-2">
      <span className="text-[10px] w-10 shrink-0 pt-0.5" style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span className="text-[10px] flex-1 min-w-0 truncate font-medium" style={{ color: 'var(--text-primary)' }}>{value}</span>
      <button
        type="button" onClick={onUse} disabled={applied}
        className="shrink-0 rounded px-2 py-0.5 text-[10px] font-semibold transition-colors"
        style={applied ? { color: '#16a34a' } : { color: 'var(--text-muted)' }}
      >
        {applied ? '✓' : 'Use'}
      </button>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h3 className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{title}</h3>
      {children}
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>{label}</label>
      {children}
    </div>
  )
}
