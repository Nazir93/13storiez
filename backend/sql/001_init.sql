-- 001: core shop schema
CREATE SCHEMA IF NOT EXISTS shop;
CREATE EXTENSION IF NOT EXISTS pgcrypto;
SET search_path TO shop;

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  price NUMERIC(12, 2) NOT NULL,
  old_price NUMERIC(12, 2),
  description TEXT NOT NULL,
  colors TEXT[] DEFAULT '{}',
  sizes TEXT[] DEFAULT '{}',
  images TEXT[] DEFAULT '{}',
  videos TEXT[] DEFAULT '{}',
  is_visible BOOLEAN NOT NULL DEFAULT FALSE,
  sku TEXT,
  model_parameters TEXT,
  temperature_range TEXT,
  category TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS filters (
  id SERIAL PRIMARY KEY,
  category_id TEXT NOT NULL,
  filter_type TEXT NOT NULL,
  filter_value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS complete_look (
  id SERIAL PRIMARY KEY,
  main_product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  related_product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS stylist_ideas (
  id SERIAL PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image TEXT,
  title TEXT,
  price TEXT,
  colors TEXT[] DEFAULT '{}'
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_visible ON products(is_visible);
CREATE INDEX IF NOT EXISTS idx_filters_category ON filters(category_id);
CREATE INDEX IF NOT EXISTS idx_stylist_ideas_product ON stylist_ideas(product_id);
CREATE INDEX IF NOT EXISTS idx_complete_look_main ON complete_look(main_product_id);
