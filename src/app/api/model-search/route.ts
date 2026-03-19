import { NextRequest, NextResponse } from 'next/server'
import { UNV_PRODUCTS } from '@/lib/products-unv'
import { RUIJIE_PRODUCTS } from '@/lib/products-ruijie'
import { TOOLS_PRODUCTS } from '@/lib/products-tools'

const ALL = [...UNV_PRODUCTS, ...RUIJIE_PRODUCTS, ...TOOLS_PRODUCTS]

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const q     = searchParams.get('q')?.trim().toLowerCase() ?? ''
  const brand = searchParams.get('brand')?.toLowerCase() ?? ''
  const limit = Math.min(Number(searchParams.get('limit') ?? '10'), 50)

  if (q.length < 2) {
    return NextResponse.json({ results: [] })
  }

  let results = ALL.filter(p => {
    if (brand && p.brand.toLowerCase() !== brand) return false
    return (
      p.model.toLowerCase().includes(q)       ||
      p.name.toLowerCase().includes(q)        ||
      p.description.toLowerCase().includes(q) ||
      (p.keywords ?? []).some(k => k.toLowerCase().includes(q))
    )
  })

  // Sort: exact model match first, then partial model, then name
  results = results.sort((a, b) => {
    const aModel = a.model.toLowerCase()
    const bModel = b.model.toLowerCase()
    if (aModel === q) return -1
    if (bModel === q) return 1
    if (aModel.startsWith(q)) return -1
    if (bModel.startsWith(q)) return 1
    return 0
  }).slice(0, limit)

  return NextResponse.json({
    results: results.map(p => ({
      model:       p.model,
      name:        p.name,
      description: p.description,
      category:    p.category,
      brand:       p.brand,
    })),
    total: results.length,
  })
}
