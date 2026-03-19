'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { ScanLine, CheckCircle, Volume2, VolumeX, Keyboard, Activity } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  onScan: (barcode: string) => void
  active: boolean
}

const SPEED = 50
const MIN   = 3

export default function BarcodeScanner({ onScan, active }: Props) {
  const [status,  setStatus]  = useState<'idle' | 'scanning' | 'success'>('idle')
  const [code,    setCode]    = useState('')
  const [sound,   setSound]   = useState(true)
  const [count,   setCount]   = useState(0)
  const bufRef   = useRef('')
  const timeRef  = useRef(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const beep = useCallback((ok: boolean) => {
    if (!sound) return
    try {
      const ctx  = new (window.AudioContext || (window as any).webkitAudioContext)()
      const osc  = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain); gain.connect(ctx.destination)
      osc.frequency.value = ok ? 1047 : 330
      osc.type = 'sine'
      gain.gain.setValueAtTime(0.1, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15)
      osc.start(); osc.stop(ctx.currentTime + 0.15)
    } catch (_) {}
  }, [sound])

  const handleCode = useCallback((raw: string) => {
    const trimmed = raw.trim()
    if (trimmed.length < MIN) return
    setCode(trimmed); setStatus('success'); setCount(c => c + 1)
    beep(true); onScan(trimmed)
    setTimeout(() => { setStatus('idle'); setCode('') }, 2000)
  }, [beep, onScan])

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if ((tag === 'INPUT' || tag === 'TEXTAREA') && e.target !== inputRef.current) return
      const now = Date.now()
      if (e.key === 'Enter') {
        if (bufRef.current.length >= MIN) handleCode(bufRef.current)
        bufRef.current = ''; timeRef.current = 0; return
      }
      if (e.key.length === 1) {
        const diff = now - timeRef.current
        bufRef.current = (timeRef.current === 0 || diff < SPEED) ? bufRef.current + e.key : e.key
        setStatus('scanning')
        timeRef.current = now
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, handleCode])

  useEffect(() => { if (active) inputRef.current?.focus() }, [active])

  return (
    <div
      className="relative rounded-2xl overflow-hidden transition-all"
      style={{
        border: `2px solid ${status === 'success' ? 'var(--green-500)' : status === 'scanning' ? '#3b82f6' : active ? 'var(--border)' : 'var(--border)'}`,
        background: status === 'success' ? 'var(--green-50)' : status === 'scanning' ? '#eff6ff' : 'var(--bg-card)',
      }}
      onClick={() => inputRef.current?.focus()}
    >
      <input ref={inputRef} type="text" className="sr-only" readOnly tabIndex={active ? 0 : -1} />

      <div className="flex flex-col items-center justify-center text-center p-8 min-h-[200px] gap-4">
        {/* Icon */}
        <div
          className="h-20 w-20 rounded-2xl flex items-center justify-center relative"
          style={{ background: status === 'success' ? 'var(--green-100)' : status === 'scanning' ? '#dbeafe' : 'var(--bg-muted)' }}
        >
          {status === 'success'  ? <CheckCircle size={36} style={{ color: 'var(--green-600)' }} />
          : status === 'scanning' ? <Activity size={36} style={{ color: '#2563eb' }} className="animate-pulse" />
          : <ScanLine size={36} style={{ color: active ? 'var(--text-muted)' : 'var(--text-subtle)' }} />}
          {active && status === 'idle' && (
            <span className="absolute inset-0 rounded-2xl animate-ping" style={{ border: `2px solid var(--green-400)`, opacity: 0.3 }} />
          )}
        </div>

        {/* Text */}
        <div>
          {status === 'success' ? (
            <>
              <p className="text-sm font-bold" style={{ color: 'var(--text-black)' }}>Barcode Detected!</p>
              <p className="mt-1 font-mono text-xs" style={{ color: 'var(--green-700)' }}>{code}</p>
            </>
          ) : status === 'scanning' ? (
            <p className="text-sm font-semibold animate-pulse" style={{ color: '#1d4ed8' }}>Reading barcode…</p>
          ) : active ? (
            <>
              <p className="text-sm font-semibold" style={{ color: 'var(--text-black)' }}>Ready to Scan</p>
              <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>Point your scanner and pull the trigger</p>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>Scanner Inactive</p>
              <p className="mt-1 text-xs" style={{ color: 'var(--text-subtle)' }}>Enable scanning below</p>
            </>
          )}
        </div>

        {/* Status dot */}
        {active && (
          <div className="flex items-center gap-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: status === 'scanning' ? '#3b82f6' : 'var(--green-500)' }} />
            Listening for scanner{count > 0 && ` · ${count} scans`}
          </div>
        )}
      </div>

      {/* Sound toggle */}
      <button
        onClick={e => { e.stopPropagation(); setSound(s => !s) }}
        className="absolute bottom-3 right-3 h-7 w-7 rounded-lg flex items-center justify-center transition-all"
        style={{ background: 'var(--bg-muted)', color: 'var(--text-muted)' }}
      >
        {sound ? <Volume2 size={13} /> : <VolumeX size={13} />}
      </button>

      {/* HID badge */}
      <div className="absolute top-3 left-3">
        <div className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold"
          style={active
            ? { background: 'var(--green-100)', color: 'var(--green-700)', border: '1px solid var(--green-300)' }
            : { background: 'var(--bg-muted)', color: 'var(--text-muted)', border: '1px solid var(--border)' }
          }>
          <Keyboard size={10} />
          {active ? 'HID Ready' : 'Offline'}
        </div>
      </div>
    </div>
  )
}
