// ============================================================
// Local Product Search Engine
// Matches barcodes AND model numbers against:
//   - UNV IP Cameras, NVRs, DVRs, PTZ, UAC
//   - UNV Analog Cameras (UAV series)
//   - Ruijie Switches, Routers, APs, Firewalls
// ============================================================

import { UNV_PRODUCTS, UNV_MODEL_PREFIXES, type LocalProduct } from './products-unv'
import { RUIJIE_PRODUCTS, RUIJIE_MODEL_PREFIXES }              from './products-ruijie'
import { UNV_ANALOG_PRODUCTS, UNV_ANALOG_MODEL_PREFIXES }      from './products-unv-analog'
import { TOOLS_PRODUCTS, TOOLS_MODEL_PREFIXES }                from './products-tools'

export const ALL_LOCAL_PRODUCTS: LocalProduct[] = [
  ...UNV_PRODUCTS,
  ...UNV_ANALOG_PRODUCTS,
  ...RUIJIE_PRODUCTS,
  ...TOOLS_PRODUCTS,
]

const ALL_MODEL_PREFIXES = [
  ...UNV_MODEL_PREFIXES,
  ...UNV_ANALOG_MODEL_PREFIXES,
  ...RUIJIE_MODEL_PREFIXES,
  ...TOOLS_MODEL_PREFIXES,
]

export interface SearchResult {
  found:       boolean
  source:      string
  name:        string
  description: string
  brand:       string
  category:    string
  image_url:   string
  model:       string
  matchType:   'barcode' | 'model_exact' | 'model_partial' | 'keyword'
}

// ── Main search function ───────────────────────────────────────────────────────
export function searchLocalProducts(query: string): SearchResult | null {
  if (!query?.trim()) return null
  const q = query.trim()

  // 1. Exact barcode match
  const barcodeMatch = ALL_LOCAL_PRODUCTS.find(p =>
    p.barcodes?.some(b => b === q)
  )
  if (barcodeMatch) return toResult(barcodeMatch, 'barcode')

  // 2. Exact model match (case-insensitive)
  const exactModel = ALL_LOCAL_PRODUCTS.find(p =>
    p.model.toLowerCase() === q.toLowerCase()
  )
  if (exactModel) return toResult(exactModel, 'model_exact')

  // 3. Partial model match if query looks like a model number
  if (isLikelyModelNumber(q)) {
    const partialModel = ALL_LOCAL_PRODUCTS.find(p =>
      p.model.toLowerCase().includes(q.toLowerCase()) ||
      q.toLowerCase().includes(
        p.model.toLowerCase().split('-').slice(0, 2).join('-').toLowerCase()
      )
    )
    if (partialModel) return toResult(partialModel, 'model_partial')
  }

  // 4. Keyword / fuzzy search
  const scored = ALL_LOCAL_PRODUCTS
    .map(p => ({ product: p, score: scoreProduct(p, q.toLowerCase()) }))
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)

  if (scored.length > 0) return toResult(scored[0].product, 'keyword')

  return null
}

// ── Check if a string looks like a model number ───────────────────────────────
export function isLikelyModelNumber(query: string): boolean {
  const q = query.toUpperCase()
  return ALL_MODEL_PREFIXES.some(prefix =>
    q.startsWith(prefix.toUpperCase())
  )
}

// ── Scoring for fuzzy keyword search ─────────────────────────────────────────
function scoreProduct(product: LocalProduct, query: string): number {
  let score = 0
  const name  = product.name.toLowerCase()
  const model = product.model.toLowerCase()
  const desc  = product.description.toLowerCase()
  const kw    = (product.keywords ?? []).join(' ').toLowerCase()

  if (model === query)                        score += 100
  if (model.includes(query))                  score += 50
  if (name.includes(query))                   score += 40
  if (kw.includes(query))                     score += 30
  if (desc.includes(query))                   score += 20
  if (product.brand.toLowerCase() === query)  score += 10

  const words = query.split(/[\s\-]+/).filter(w => w.length > 2)
  for (const word of words) {
    if (model.includes(word)) score += 15
    if (name.includes(word))  score += 10
    if (kw.includes(word))    score += 8
  }

  return score
}

function toResult(p: LocalProduct, matchType: SearchResult['matchType']): SearchResult {
  return {
    found:       true,
    source:      `${p.brand} Local Database`,
    name:        p.name,
    description: p.description,
    brand:       p.brand,
    category:    p.category,
    image_url:   p.image_url ?? '',
    model:       p.model,
    matchType,
  }
}
