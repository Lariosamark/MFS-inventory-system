export interface Category {
  id: string
  name: string
  color: string
  icon: string
  created_at: string
}

export interface Product {
  id: string
  name: string
  sku: string | null
  barcode: string | null
  description: string | null
  category_id: string | null
  category?: Category
  quantity: number
  min_quantity: number
  unit_price: number
  cost_price: number
  location: string | null
  image_url: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export type MovementType = 'in' | 'out' | 'adjustment' | 'scan'

export interface StockMovement {
  id: string
  product_id: string
  product?: Product
  type: MovementType
  quantity: number
  notes: string | null
  reference: string | null
  created_at: string
}

export interface ScanSession {
  id: string
  barcode: string
  product_id: string | null
  product?: Product
  action: 'lookup' | 'stock_in' | 'stock_out'
  quantity: number
  success: boolean
  created_at: string
}

export interface DashboardStats {
  totalProducts: number
  totalValue: number
  lowStock: number
  totalMovements: number
  recentScans: number
}
