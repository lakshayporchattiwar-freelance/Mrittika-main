-- Create product_variants table for choosable variants (e.g. Body Oil fragrances)
CREATE TABLE IF NOT EXISTS product_variants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  sku TEXT,
  price INTEGER,
  stock_quantity INTEGER DEFAULT 100,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (product_id, slug)
);

ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read product variants"
  ON product_variants FOR SELECT USING (true);

CREATE POLICY "Service role full access on product variants"
  ON product_variants FOR ALL USING (true) WITH CHECK (true);

CREATE INDEX IF NOT EXISTS product_variants_product_id_idx ON product_variants(product_id);
CREATE INDEX IF NOT EXISTS product_variants_slug_idx ON product_variants(slug);

-- Insert Mrittika Body Oil product (idempotent)
WITH inserted_product AS (
  INSERT INTO products (name, slug, description, price, stock, weight, category, status, featured, images)
  VALUES (
    'Mrittika Body Oil',
    'mrittika-body-oil',
    'A nourishing body oil for dry skin that absorbs quickly without a greasy residue. Choose your signature fragrance.',
    369,
    100,
    0.10,
    'Body',
    'Active',
    false,
    ARRAY['/images/products/body-oil/collection.webp']
  )
  ON CONFLICT (slug) DO UPDATE SET
    name = EXCLUDED.name,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    stock = EXCLUDED.stock,
    weight = EXCLUDED.weight,
    category = EXCLUDED.category,
    status = EXCLUDED.status,
    featured = EXCLUDED.featured,
    images = EXCLUDED.images,
    updated_at = NOW()
  RETURNING id
)
INSERT INTO product_variants (product_id, name, slug, sku, price, stock_quantity, image_url)
SELECT id, 'Santal Ambrosia', 'santal-ambrosia', 'MBO-SANTAL-100', 369, 100, NULL FROM inserted_product
ON CONFLICT (product_id, slug) DO UPDATE SET
  name = EXCLUDED.name,
  sku = EXCLUDED.sku,
  price = EXCLUDED.price,
  stock_quantity = EXCLUDED.stock_quantity,
  image_url = EXCLUDED.image_url;

WITH inserted_product AS (
  SELECT id FROM products WHERE slug = 'mrittika-body-oil'
)
INSERT INTO product_variants (product_id, name, slug, sku, price, stock_quantity, image_url)
SELECT id, 'Lavender Elixir', 'lavender-elixir', 'MBO-LAVENDER-100', 369, 100, NULL FROM inserted_product
ON CONFLICT (product_id, slug) DO UPDATE SET
  name = EXCLUDED.name,
  sku = EXCLUDED.sku,
  price = EXCLUDED.price,
  stock_quantity = EXCLUDED.stock_quantity,
  image_url = EXCLUDED.image_url;

WITH inserted_product AS (
  SELECT id FROM products WHERE slug = 'mrittika-body-oil'
)
INSERT INTO product_variants (product_id, name, slug, sku, price, stock_quantity, image_url)
SELECT id, 'Vanilla Mocha Vibes', 'vanilla-mocha-vibes', 'MBO-VANILLA-100', 369, 100, NULL FROM inserted_product
ON CONFLICT (product_id, slug) DO UPDATE SET
  name = EXCLUDED.name,
  sku = EXCLUDED.sku,
  price = EXCLUDED.price,
  stock_quantity = EXCLUDED.stock_quantity,
  image_url = EXCLUDED.image_url;
