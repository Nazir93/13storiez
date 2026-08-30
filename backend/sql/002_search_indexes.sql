-- 002: search support (safe if extension unavailable — fallback index)
CREATE EXTENSION IF NOT EXISTS pg_trgm WITH SCHEMA public;

SET search_path TO shop;

-- Recreate trigram index if extension is present; otherwise btree on lower(title)
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_trgm') THEN
    EXECUTE 'CREATE INDEX IF NOT EXISTS idx_products_title_trgm ON shop.products USING gin (title gin_trgm_ops)';
    EXECUTE 'CREATE INDEX IF NOT EXISTS idx_products_description_trgm ON shop.products USING gin (description gin_trgm_ops)';
  ELSE
    EXECUTE 'CREATE INDEX IF NOT EXISTS idx_products_title_lower ON shop.products (lower(title))';
  END IF;
END $$;
