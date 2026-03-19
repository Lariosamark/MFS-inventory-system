-- ============================================================
-- Inventory System - Supabase Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- CATEGORIES
-- ============================================================
create table if not exists categories (
  id         uuid primary key default uuid_generate_v4(),
  name       text not null unique,
  color      text not null default '#14b86a',
  icon       text not null default 'Package',
  created_at timestamptz default now()
);

-- ============================================================
-- PRODUCTS / INVENTORY ITEMS
-- ============================================================
create table if not exists products (
  id            uuid primary key default uuid_generate_v4(),
  name          text not null,
  sku           text unique,
  barcode       text unique,
  description   text,
  category_id   uuid references categories(id) on delete set null,
  quantity       int  not null default 0,
  min_quantity   int  not null default 0,
  unit_price     numeric(12, 2) not null default 0,
  cost_price     numeric(12, 2) not null default 0,
  location       text,
  image_url      text,
  is_active      boolean default true,
  created_at     timestamptz default now(),
  updated_at     timestamptz default now()
);

-- ============================================================
-- STOCK MOVEMENTS (audit log)
-- ============================================================
create type movement_type as enum ('in', 'out', 'adjustment', 'scan');

create table if not exists stock_movements (
  id           uuid primary key default uuid_generate_v4(),
  product_id   uuid references products(id) on delete cascade,
  type         movement_type not null,
  quantity     int not null,
  notes        text,
  reference    text,
  created_at   timestamptz default now()
);

-- ============================================================
-- SCAN SESSIONS (barcode scanner logs)
-- ============================================================
create table if not exists scan_sessions (
  id         uuid primary key default uuid_generate_v4(),
  barcode    text not null,
  product_id uuid references products(id) on delete set null,
  action     text not null default 'lookup',   -- lookup | stock_in | stock_out
  quantity   int  not null default 1,
  success    boolean default true,
  created_at timestamptz default now()
);

-- ============================================================
-- INDEXES
-- ============================================================
create index if not exists idx_products_barcode    on products(barcode);
create index if not exists idx_products_sku        on products(sku);
create index if not exists idx_products_category   on products(category_id);
create index if not exists idx_movements_product   on stock_movements(product_id);
create index if not exists idx_movements_created   on stock_movements(created_at desc);
create index if not exists idx_scans_product       on scan_sessions(product_id);
create index if not exists idx_scans_created       on scan_sessions(created_at desc);

-- ============================================================
-- AUTO UPDATE updated_at
-- ============================================================
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger products_updated_at
  before update on products
  for each row execute function update_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY (optional – comment out if not using auth)
-- ============================================================
alter table categories      enable row level security;
alter table products        enable row level security;
alter table stock_movements enable row level security;
alter table scan_sessions   enable row level security;

-- Public read / authenticated write (adjust for your auth model)
create policy "Public read categories"      on categories      for select using (true);
create policy "Public read products"        on products        for select using (true);
create policy "Public read movements"       on stock_movements for select using (true);
create policy "Public read scans"           on scan_sessions   for select using (true);

create policy "Auth insert categories"      on categories      for insert with check (true);
create policy "Auth update categories"      on categories      for update using (true);
create policy "Auth delete categories"      on categories      for delete using (true);

create policy "Auth insert products"        on products        for insert with check (true);
create policy "Auth update products"        on products        for update using (true);
create policy "Auth delete products"        on products        for delete using (true);

create policy "Auth insert movements"       on stock_movements for insert with check (true);
create policy "Auth insert scans"           on scan_sessions   for insert with check (true);

-- Add your own categories via Supabase dashboard or insert statements.
-- Example:
-- insert into categories (name, color, icon) values ('Electronics', '#3b82f6', 'Cpu');

