import { NextRequest, NextResponse } from 'next/server'
import { searchLocalProducts, isLikelyModelNumber } from '@/lib/localProductSearch'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const barcode = searchParams.get('barcode')?.trim()

  if (!barcode) {
    return NextResponse.json({ error: 'barcode is required' }, { status: 400 })
  }

  // ── 1. Check local product database first (UNV + Ruijie) ─────────────────
  // This works for model numbers AND registered barcodes
  const localResult = searchLocalProducts(barcode)
  if (localResult?.found) {
    return NextResponse.json({
      ...localResult,
      barcode,
    })
  }

  // ── 2. If it looks like a model number but wasn't found locally ───────────
  // Don't bother hitting food/retail APIs for model numbers like "IPC2221SE-..."
  if (isLikelyModelNumber(barcode)) {
    return NextResponse.json({
      found:   false,
      barcode,
      errors:  [],
      message: `Model number "${barcode}" not found in UNV/Ruijie database. Check spelling or add it manually.`,
    })
  }

  const errors: string[] = []

  // ── 3. Open Food Facts v0 (free, no key) ──────────────────────────────────
  try {
    const res = await fetch(
      `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`,
      {
        headers: {
          'User-Agent': 'InvenTrack/1.0 (inventory management app)',
          'Accept':     'application/json',
        },
        signal: AbortSignal.timeout(8000),
      }
    )

    if (res.ok) {
      const data = await res.json()
      const p    = data?.product

      if (data?.status === 1 && p) {
        const name =
          p.product_name_en ||
          p.product_name    ||
          p.abbreviated_product_name || ''

        if (name.trim()) {
          return NextResponse.json({
            found:       true,
            source:      'Open Food Facts',
            name:        name.trim(),
            description: p.brands ?? '',
            brand:       p.brands ?? '',
            category:    mapCategory(p.categories_tags ?? []),
            image_url:   p.image_front_url ?? p.image_url ?? '',
            barcode,
          })
        }
      } else {
        errors.push('OpenFoodFacts: barcode not in food database')
      }
    } else {
      errors.push(`OpenFoodFacts: HTTP ${res.status}`)
    }
  } catch (err: any) {
    errors.push(`OpenFoodFacts: ${err?.message ?? 'timeout'}`)
  }

  // ── 4. UPC Item DB (100 free/day) ─────────────────────────────────────────
  try {
    const res = await fetch(
      `https://api.upcitemdb.com/prod/trial/lookup?upc=${barcode}`,
      {
        headers: {
          'Accept':       'application/json',
          'User-Agent':   'InvenTrack/1.0',
          'Content-Type': 'application/json',
        },
        signal: AbortSignal.timeout(8000),
      }
    )

    const text = await res.text()

    if (res.ok) {
      const data = JSON.parse(text)
      const item = data?.items?.[0]
      if (item?.title) {
        return NextResponse.json({
          found:       true,
          source:      'UPC Item DB',
          name:        item.title        ?? '',
          description: item.description  ?? item.brand ?? '',
          brand:       item.brand        ?? '',
          category:    item.category     ?? '',
          image_url:   item.images?.[0]  ?? '',
          barcode,
        })
      } else {
        errors.push('UPCItemDB: no product data returned')
      }
    } else if (res.status === 429) {
      errors.push('UPCItemDB: daily limit reached (100/day free tier)')
    } else {
      errors.push(`UPCItemDB: HTTP ${res.status}`)
    }
  } catch (err: any) {
    errors.push(`UPCItemDB: ${err?.message ?? 'timeout'}`)
  }

  // ── 5. Datakick open product DB ────────────────────────────────────────────
  try {
    const res = await fetch(
      `https://www.datakick.org/api/items/${barcode}`,
      {
        headers: { 'Accept': 'application/json', 'User-Agent': 'InvenTrack/1.0' },
        signal: AbortSignal.timeout(6000),
      }
    )
    if (res.ok) {
      const data = await res.json()
      if (data?.name) {
        return NextResponse.json({
          found:       true,
          source:      'Datakick',
          name:        data.name       ?? '',
          description: data.brand_name ?? '',
          brand:       data.brand_name ?? '',
          category:    '',
          image_url:   data.images?.[0]?.full ?? '',
          barcode,
        })
      }
    }
  } catch (_) {}

  // ── Nothing found ──────────────────────────────────────────────────────────
  return NextResponse.json({
    found:   false,
    barcode,
    errors,
    message: 'Product not found in any database — fill in details manually',
  })
}

// ── Category mapper ────────────────────────────────────────────────────────────
function mapCategory(tags: string[]): string {
  const map: Record<string, string> = {
    'alcoholic-beverages': 'Alcohol',
    'beers':               'Beer',
    'wines':               'Wine',
    'spirits':             'Spirits',
    'whisky':              'Spirits',
    'vodkas':              'Spirits',
    'rums':                'Spirits',
    'gins':                'Spirits',
    'beverages':           'Beverages',
    'soft-drinks':         'Soft Drinks',
    'sodas':               'Soft Drinks',
    'waters':              'Water',
    'juices':              'Juice',
    'coffees':             'Coffee',
    'teas':                'Tea',
    'snacks':              'Snacks',
    'chocolates':          'Confectionery',
    'dairy':               'Dairy',
    'cheeses':             'Dairy',
    'milks':               'Dairy',
    'breads':              'Bakery',
    'frozen-foods':        'Frozen',
    'meats':               'Meat',
    'cleaning-products':   'Cleaning',
    'personal-care':       'Personal Care',
  }
  for (const tag of tags) {
    const clean = tag.replace(/^[a-z]{2}:/, '').toLowerCase()
    for (const [key, label] of Object.entries(map)) {
      if (clean.includes(key)) return label
    }
  }
  if (tags.length > 0) {
    return tags[0].replace(/^[a-z]{2}:/, '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
  }
  return ''
}
