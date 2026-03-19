import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(dateStr: string) {
  return new Intl.DateTimeFormat('en-PH', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(dateStr))
}

export function formatDateShort(dateStr: string) {
  return new Intl.DateTimeFormat('en-PH', {
    month: 'short', day: 'numeric',
  }).format(new Date(dateStr))
}

export function getStockStatus(qty: number, min: number) {
  if (qty === 0)      return { label: 'Out of Stock', color: '#dc2626', bg: '#fef2f2', border: '#fecaca', dot: '#dc2626' }
  if (qty <= min)     return { label: 'Low Stock',    color: '#d97706', bg: '#fffbeb', border: '#fcd34d', dot: '#f59e0b' }
  if (qty <= min * 2) return { label: 'Moderate',     color: '#ca8a04', bg: '#fefce8', border: '#fde047', dot: '#eab308' }
  return                     { label: 'In Stock',     color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0', dot: '#22c55e' }
}
