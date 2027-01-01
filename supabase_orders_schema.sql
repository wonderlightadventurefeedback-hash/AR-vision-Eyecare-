-- Run this in your Supabase Dashboard -> SQL Editor to persist all AR VISION Eye Care orders
CREATE TABLE IF NOT EXISTS public.orders (
  id BIGSERIAL PRIMARY KEY,
  order_number TEXT UNIQUE NOT NULL,
  customer_id BIGINT,
  customer_email TEXT DEFAULT '',
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  whatsapp_number TEXT DEFAULT '',
  address TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT '',
  pincode TEXT NOT NULL DEFAULT '',
  payment_method TEXT NOT NULL DEFAULT 'upi',
  payment_status TEXT NOT NULL DEFAULT 'Pending',
  payment_reference TEXT DEFAULT '',
  order_notes TEXT DEFAULT '',
  coupon_code TEXT DEFAULT '',
  subtotal DOUBLE PRECISION NOT NULL DEFAULT 0,
  discount DOUBLE PRECISION NOT NULL DEFAULT 0,
  total_amount DOUBLE PRECISION NOT NULL DEFAULT 0,
  tax_amount DOUBLE PRECISION NOT NULL DEFAULT 0,
  idempotency_key TEXT,
  items_json TEXT NOT NULL DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'Pending',
  created_at TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT ''
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
