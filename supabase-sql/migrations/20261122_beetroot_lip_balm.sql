-- Beetroot Lip Balm product
ALTER TABLE products ADD COLUMN IF NOT EXISTS mrp INTEGER;
ALTER TABLE products ADD COLUMN IF NOT EXISTS ingredients TEXT[] DEFAULT '{}';
ALTER TABLE products ADD COLUMN IF NOT EXISTS how_to_use TEXT[] DEFAULT '{}';
ALTER TABLE products ADD COLUMN IF NOT EXISTS benefits TEXT[] DEFAULT '{}';
ALTER TABLE products ADD COLUMN IF NOT EXISTS good_to_know TEXT;

INSERT INTO products (name, slug, description, price, mrp, category, sku, stock, stock_quantity, weight, status, is_active, images, ingredients, how_to_use, benefits, good_to_know)
VALUES (
  'Mrittika Beetroot Lip Balm',
  'beetroot-lip-balm',
  'Mrittika Beetroot Lip Balm is a nourishing blend of shea butter, cocoa butter, coconut oil, castor oil and beeswax, tinted naturally with beetroot. It hydrates, keeps lips soft and supple, and leaves a natural rosy tint. Enriched with Vitamin E to help protect dry lips, it is made to be carried everywhere and used through the day.',
  149,
  169,
  'Lip Care',
  'MBL-LIP-001',
  100,
  100,
  0.03,
  'Active',
  true,
  ARRAY['/images/products/beetroot-lip-balm.webp','/images/products/beetroot-lip-balm-back.webp','/images/products/beetroot-lip-balm-ingredients.webp'],
  ARRAY['Beetroot — Naturally tints and revives dull lips','Shea Butter — Deeply nourishes and softens','Cocoa Butter — Hydrates and keeps lips supple','Coconut Oil — Soothes and keeps lips moisturised','Castor Oil — Nourishes and maintains lip health','Beeswax — Creates a natural protective barrier','Vitamin E — Helps repair and protect dry lips'],
  ARRAY['Twist up the balm and glide it gently over clean, dry lips.','Reapply through the day whenever lips feel dry.','Apply before bed for overnight softness.'],
  ARRAY['Deeply moisturises','Soft and supple lips','100% natural ingredients','Natural beetroot tint'],
  'Net quantity: 5 gm. For external use only. Patch test before use. Store in a cool, dry place.'
)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price = 149,
  mrp = 169,
  category = EXCLUDED.category,
  sku = EXCLUDED.sku,
  stock = 100,
  stock_quantity = 100,
  weight = 0.03,
  status = 'Active',
  is_active = true,
  images = EXCLUDED.images,
  ingredients = EXCLUDED.ingredients,
  how_to_use = EXCLUDED.how_to_use,
  benefits = EXCLUDED.benefits,
  good_to_know = EXCLUDED.good_to_know;

INSERT INTO product_images (product_id, image_url, is_primary, sort_order)
SELECT id, '/images/products/beetroot-lip-balm.webp', true, 1
FROM products WHERE slug = 'beetroot-lip-balm'
ON CONFLICT DO NOTHING;

INSERT INTO product_images (product_id, image_url, is_primary, sort_order)
SELECT id, '/images/products/beetroot-lip-balm-back.webp', false, 2
FROM products WHERE slug = 'beetroot-lip-balm'
ON CONFLICT DO NOTHING;

INSERT INTO product_images (product_id, image_url, is_primary, sort_order)
SELECT id, '/images/products/beetroot-lip-balm-ingredients.webp', false, 3
FROM products WHERE slug = 'beetroot-lip-balm'
ON CONFLICT DO NOTHING;
