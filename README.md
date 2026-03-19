# 📦 InvenTrack — Professional Inventory Management System

A full-stack inventory system built with **Next.js 14**, **Supabase**, and **Vite**, featuring real-time barcode scanning via the device camera.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📷 Barcode Scanner | Camera-based scanner using `@zxing/browser` with live overlay |
| 📦 Product Management | Full CRUD with SKU, barcode, category, pricing, location |
| 📊 Dashboard | Live stats, stock movement chart, low-stock alerts |
| 🔄 Stock Movements | Audit log of every in/out/adjustment with notes |
| 📈 Reports | Category breakdown, value charts, stock distribution |
| ⚙️ Settings | Supabase config, notifications, categories |
| 📱 Responsive | Works on mobile, tablet, and desktop |
| 🔊 Scanner Beep | Audio feedback on scan success/failure |

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone <your-repo>
cd inventory-system
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. In the **SQL Editor**, run `/supabase/schema.sql`
3. Copy your project URL and anon key

### 3. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 🗂️ Project Structure

```
src/
├── app/
│   ├── page.tsx            # Dashboard
│   ├── inventory/          # Product list + CRUD
│   ├── scanner/            # Barcode scanner
│   ├── movements/          # Stock movement log
│   ├── reports/            # Analytics charts
│   ├── settings/           # Config panel
│   └── api/products/       # REST API routes
├── components/
│   ├── Sidebar.tsx         # Navigation sidebar
│   ├── TopBar.tsx          # Header bar
│   ├── BarcodeScanner.tsx  # Camera scanner component
│   ├── DashboardClient.tsx # Dashboard widgets
│   └── ProductModal.tsx    # Create/edit product form
└── lib/
    ├── supabase.ts         # All DB queries
    ├── types.ts            # TypeScript interfaces
    └── utils.ts            # Helpers
supabase/
└── schema.sql              # Full DB schema + seed data
```

---

## 🔬 Barcode Scanner Usage

1. Navigate to **Scanner** page
2. Select action: **Lookup**, **Stock In**, or **Stock Out**
3. Set quantity if needed
4. Click **Start Camera** and point at a barcode
5. The system will auto-detect and look up the product in Supabase
6. Or type/paste a barcode manually in the text field

**Supported formats:** Code128, Code39, EAN-13, EAN-8, UPC-A, QR Code, Data Matrix, and more.

---

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Database:** Supabase (PostgreSQL + RLS)
- **Build Tool:** Vite (via Next.js)
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Scanner:** `@zxing/browser`
- **Icons:** Lucide React
- **Toasts:** react-hot-toast
- **Language:** TypeScript

---

## 📄 API Endpoints

| Method | Route | Description |
|---|---|---|
| GET | `/api/products` | List products (supports `?search=`, `?category=`, `?barcode=`) |
| POST | `/api/products` | Create a product |
| PUT | `/api/products` | Update a product (`{ id, ...fields }`) |
| DELETE | `/api/products?id=` | Soft-delete a product |

---

## 🔐 Supabase RLS

The schema sets up permissive RLS policies by default (public read, public write). For production, replace with auth-based policies:

```sql
-- Example: restrict writes to authenticated users
create policy "Auth users only" on products
  for insert with check (auth.role() = 'authenticated');
```

---

## 📦 Deployment

```bash
npm run build
npm start
```

Or deploy to **Vercel** (recommended for Next.js):

```bash
npx vercel
```

Set the three environment variables in the Vercel dashboard.
