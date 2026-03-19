'use client'

import { useEffect, useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts'
import { TrendingUp, Package, DollarSign, AlertTriangle, Loader2 } from 'lucide-react'
import { getProducts, getCategories } from '@/lib/supabase'
import type { Product, Category } from '@/lib/types'
import { formatCurrency } from '@/lib/utils'

const COLORS = ['#14b86a', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

export default function ReportsPage() {
  const [products,   setProducts]   = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading,    setLoading]    = useState(true)

  useEffect(() => {
    Promise.all([getProducts(), getCategories()])
      .then(([p, c]) => {
        setProducts(p as Product[])
        setCategories(c as Category[])
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  // Category breakdown
  const catData = categories.map(c => {
    const items = products.filter(p => p.category_id === c.id)
    return {
      name:  c.name,
      count: items.length,
      value: items.reduce((s, p) => s + p.quantity * p.unit_price, 0),
    }
  }).filter(c => c.count > 0)

  // Stock level distribution
  const stockDist = [
    { name: 'In Stock',    value: products.filter(p => p.quantity > p.min_quantity * 2).length },
    { name: 'Moderate',    value: products.filter(p => p.quantity > p.min_quantity && p.quantity <= p.min_quantity * 2).length },
    { name: 'Low Stock',   value: products.filter(p => p.quantity > 0 && p.quantity <= p.min_quantity).length },
    { name: 'Out of Stock',value: products.filter(p => p.quantity === 0).length },
  ].filter(d => d.value > 0)

  const DIST_COLORS = ['#14b86a', '#f59e0b', '#ef4444', '#7d8fa2']

  const totalValue    = products.reduce((s, p) => s + p.quantity * p.unit_price, 0)
  const totalCost     = products.reduce((s, p) => s + p.quantity * p.cost_price,  0)
  const grossMargin   = totalValue > 0 ? ((totalValue - totalCost) / totalValue * 100).toFixed(1) : '0'
  const topProducts   = [...products].sort((a, b) => b.quantity * b.unit_price - a.quantity * a.unit_price).slice(0, 5)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-display">Reports</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Inventory analytics and insights</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={24} className="animate-spin text-green-600 dark:text-green-400" />
        </div>
      ) : (
        <>
          {/* Summary stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Total SKUs',     value: products.length,        icon: <Package size={18} />,     color: 'text-blue-400',   bg: 'bg-blue-500/10' },
              { label: 'Retail Value',   value: formatCurrency(totalValue), icon: <TrendingUp size={18} />, color: 'text-green-600 dark:text-green-400',  bg: 'bg-green-600 dark:bg-green-500/10' },
              { label: 'Cost Value',     value: formatCurrency(totalCost),  icon: <DollarSign size={18} />, color: 'text-purple-400', bg: 'bg-purple-500/10' },
              { label: 'Gross Margin',   value: `${grossMargin}%`,      icon: <TrendingUp size={18} />, color: 'text-amber-400',  bg: 'bg-amber-500/10' },
            ].map(({ label, value, icon, color, bg }) => (
              <div key={label} className="glass-card p-4 stat-card">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg mb-3 ${bg} ${color}`}>
                  {icon}
                </div>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            {/* Category value bar chart */}
            <div className="glass-card p-5">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Value by Category</h2>
              {catData.length === 0 ? (
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center py-10">No categorized products</p>
              ) : (
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={catData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2e3a4a" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: '#7d8fa2', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#7d8fa2', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                    <Tooltip
                      contentStyle={{ background: '#1a2433', border: '1px solid #2e3a4a', borderRadius: 8, fontSize: 11 }}
                      formatter={(v: number) => [formatCurrency(v), 'Value']}
                    />
                    <Bar dataKey="value" fill="#14b86a" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Stock distribution pie */}
            <div className="glass-card p-5">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Stock Distribution</h2>
              {stockDist.length === 0 ? (
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center py-10">No products yet</p>
              ) : (
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={stockDist}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {stockDist.map((_, i) => (
                        <Cell key={i} fill={DIST_COLORS[i % DIST_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ background: '#1a2433', border: '1px solid #2e3a4a', borderRadius: 8, fontSize: 11 }}
                    />
                    <Legend
                      iconSize={8}
                      wrapperStyle={{ fontSize: 11, color: '#7d8fa2' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Top products by value */}
          <div className="glass-card p-5">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Top Products by Value</h2>
            {topProducts.length === 0 ? (
              <p className="text-xs text-gray-500 dark:text-gray-400">No products yet.</p>
            ) : (
              <div className="space-y-3">
                {topProducts.map((p, i) => {
                  const val     = p.quantity * p.unit_price
                  const maxVal  = topProducts[0].quantity * topProducts[0].unit_price
                  const pct     = maxVal > 0 ? (val / maxVal * 100) : 0
                  return (
                    <div key={p.id} className="flex items-center gap-4">
                      <span className="w-5 text-[10px] font-bold text-gray-500 dark:text-gray-400 text-right shrink-0">#{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-gray-900 dark:text-white truncate">{p.name}</span>
                          <span className="text-xs font-semibold text-green-600 dark:text-green-400 ml-2 shrink-0">{formatCurrency(val)}</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-green-600 to-green-500 transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-[10px] text-gray-500 dark:text-gray-400 shrink-0 w-12 text-right">
                        qty {p.quantity}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
