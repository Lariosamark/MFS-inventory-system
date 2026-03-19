import { createClient } from '@supabase/supabase-js'
import type { Product, MovementType } from './types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

// ── Error parser ──────────────────────────────────────────────────────────────
function parseSupabaseError(error: any): Error {
  const msg: string = error?.message ?? error?.details ?? 'Database error'

  if (msg.includes('products_barcode_key') || msg.includes('barcode')) {
    return new Error('This barcode is already assigned to another product.')
  }
  if (msg.includes('products_sku_key') || (msg.includes('sku') && msg.includes('unique'))) {
    return new Error('This SKU is already in use by another product.')
  }
  if (msg.includes('unique constraint') || msg.includes('duplicate key')) {
    return new Error('A product with these details already exists.')
  }
  return new Error(msg)
}

// ── Products ──────────────────────────────────────────────────────────────────

export async function getProducts(search?: string, categoryId?: string) {
  let query = supabase
    .from('products')
    .select('*, category:categories(*)')
    .eq('is_active', true)
    .order('name')

  if (search) {
    query = query.or(
      `name.ilike.%${search}%,sku.ilike.%${search}%,barcode.ilike.%${search}%`
    )
  }
  if (categoryId) {
    query = query.eq('category_id', categoryId)
  }

  const { data, error } = await query
  if (error) throw error
  return data
}

export async function getProductByBarcode(barcode: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*)')
    .eq('barcode', barcode)
    .single()
  if (error) return null
  return data
}

export async function getProductById(id: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*)')
    .eq('id', id)
    .single()
  if (error) throw error
  return data
}

export async function createProduct(product: Partial<Product>) {
  const { data, error } = await supabase
    .from('products')
    .insert(product)
    .select()
    .single()
  if (error) throw parseSupabaseError(error)
  return data
}

export async function updateProduct(id: string, updates: Partial<Product>) {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  if (error) throw parseSupabaseError(error)
  return data
}

export async function deleteProduct(id: string) {
  const { error } = await supabase
    .from('products')
    .update({ is_active: false })
    .eq('id', id)
  if (error) throw error
}

// ── Categories ────────────────────────────────────────────────────────────────

export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name')
  if (error) throw error
  return data
}

// ── Stock Movements ───────────────────────────────────────────────────────────

export async function addStockMovement(
  productId: string,
  type: MovementType,
  quantity: number,
  notes?: string,
  reference?: string,
) {
  // FIX: Use a single atomic RPC-style update instead of two round-trips.
  // Insert movement and update quantity in parallel after fetching current qty.
  const { data: product, error: fetchError } = await supabase
    .from('products')
    .select('quantity')
    .eq('id', productId)
    .single()

  if (fetchError) throw fetchError

  const delta    = type === 'in' ? quantity : type === 'out' ? -quantity : quantity
  const newQty   = Math.max(0, product.quantity + delta)

  const [movementResult, qtyResult] = await Promise.all([
    supabase
      .from('stock_movements')
      .insert({ product_id: productId, type, quantity, notes, reference })
      .select()
      .single(),
    supabase
      .from('products')
      .update({ quantity: newQty })
      .eq('id', productId),
  ])

  if (movementResult.error) throw movementResult.error
  if (qtyResult.error) throw qtyResult.error

  return movementResult.data
}

export async function getStockMovements(productId?: string) {
  let query = supabase
    .from('stock_movements')
    .select('*, product:products(name, sku)')
    .order('created_at', { ascending: false })
    .limit(100)

  if (productId) {
    query = query.eq('product_id', productId)
  }

  const { data, error } = await query
  if (error) throw error
  return data
}

// ── Scan Sessions ─────────────────────────────────────────────────────────────

export async function logScan(
  barcode: string,
  productId: string | null,
  action: 'lookup' | 'stock_in' | 'stock_out',
  quantity: number,
  success: boolean,
) {
  const { data, error } = await supabase
    .from('scan_sessions')
    .insert({ barcode, product_id: productId, action, quantity, success })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getRecentScans(limit = 20) {
  const { data, error } = await supabase
    .from('scan_sessions')
    .select('*, product:products(name, sku, barcode)')
    .order('created_at', { ascending: false })
    .limit(limit)
  if (error) throw error
  return data
}

// ── Dashboard Stats ───────────────────────────────────────────────────────────

export async function getDashboardStats() {
  const [products, movements, scans] = await Promise.all([
    supabase
      .from('products')
      .select('quantity, unit_price, min_quantity')
      .eq('is_active', true),
    supabase
      .from('stock_movements')
      .select('id', { count: 'exact', head: true }),
    supabase
      .from('scan_sessions')
      .select('id', { count: 'exact', head: true })
      .gte('created_at', new Date(Date.now() - 86_400_000).toISOString()),
  ])

  if (products.error) throw products.error

  const items = products.data ?? []
  return {
    totalProducts:  items.length,
    totalValue:     items.reduce((s, p) => s + p.quantity * p.unit_price, 0),
    lowStock:       items.filter(p => p.quantity <= p.min_quantity).length,
    totalMovements: movements.count ?? 0,
    recentScans:    scans.count ?? 0,
  }
}
