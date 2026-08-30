-- 002: search support (soft-fail if pg_trgm unavailable)
SET search_path TO shop;

DO $$
BEGIN
  BEGIN
    CREATE EXTENSION IF NOT EXISTS pg_trgm WITH SCHEMA public;
  EXCEPTION
    WHEN insufficient_privilege THEN
      RAISE NOTICE 'pg_trgm: insufficient privilege, using btree fallback';
    WHEN OTHERS THEN
      RAISE NOTICE 'pg_trgm: unavailable (%), using btree fallback', SQLERRM;
  END;

  IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_trgm') THEN
    EXECUTE 'CREATE INDEX IF NOT EXISTS idx_products_title_trgm ON shop.products USING gin (title gin_trgm_ops)';
    EXECUTE 'CREATE INDEX IF NOT EXISTS idx_products_description_trgm ON shop.products USING gin (description gin_trgm_ops)';
  ELSE
    EXECUTE 'CREATE INDEX IF NOT EXISTS idx_products_title_lower ON shop.products (lower(title))';
  END IF;
END $$;
