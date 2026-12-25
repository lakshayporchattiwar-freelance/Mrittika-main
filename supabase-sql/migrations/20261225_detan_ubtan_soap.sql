-- Detan Ubtan Soap replaces retired Soft Glow Soap.
-- Historical orders/order_items are intentionally left untouched.

ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS tagline text,
  ADD COLUMN IF NOT EXISTS net_weight text,
  ADD COLUMN IF NOT EXISTS allergen_note text;

DELETE FROM public.reviews WHERE product_slug = 'soft-glow-soap';
DELETE FROM public.product_images WHERE product_id = 'f20545ea-f68f-4d4d-942f-ed65cf0d4502';
DELETE FROM public.products WHERE id = 'f20545ea-f68f-4d4d-942f-ed65cf0d4502';

INSERT INTO public.products (
  id, name, slug, description, price, compare_price, category, sku,
  stock, stock_quantity, weight, status, is_active, featured,
  images, badge, image_url, ingredients, how_to_use, benefits,
  good_to_know, is_new, mrp, tagline, net_weight, allergen_note
)
VALUES (
  '7c2e1f4a-9b3d-4e5a-8c6f-1d2b3a4e5f60',
  'Detan Ubtan Soap',
  'detan-ubtan-soap',
  'Goat milk ubtan soap with masoor dal, chandan, rose, multani mitti and mulethi. Helps reduce tan and supports brightening skin care.',
  149,
  NULL,
  'Body',
  'MDU-SOAP-001',
  100,
  100,
  0.15,
  'Active',
  TRUE,
  FALSE,
  ARRAY['/images/products/detan-ubtan-soap.webp'],
  NULL,
  '/images/products/detan-ubtan-soap.webp',
  ARRAY[
    'Goat milk soap base',
    'Masoor dal powder (red lentil)',
    'Chandan powder (sandalwood)',
    'Rose powder',
    'Multani mitti (Fuller''s earth)',
    'Mulethi (licorice root)'
  ],
  ARRAY[
    'Wet your skin with lukewarm water.',
    'Lather the soap between your palms.',
    'Massage gently over the skin in circular motions.',
    'Rinse thoroughly with water and pat dry.'
  ],
  ARRAY['Helps Reduce Tan', 'Brightening Care', 'Natural Glow Ritual'],
  'Inclusive of all taxes. Patch test before first use.',
  TRUE,
  NULL,
  'Reveal your skin''s natural glow.',
  '100 gm',
  'Contains goat milk.'
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  compare_price = EXCLUDED.compare_price,
  category = EXCLUDED.category,
  sku = EXCLUDED.sku,
  stock = EXCLUDED.stock,
  stock_quantity = EXCLUDED.stock_quantity,
  weight = EXCLUDED.weight,
  status = EXCLUDED.status,
  is_active = EXCLUDED.is_active,
  featured = EXCLUDED.featured,
  images = EXCLUDED.images,
  badge = EXCLUDED.badge,
  image_url = EXCLUDED.image_url,
  ingredients = EXCLUDED.ingredients,
  how_to_use = EXCLUDED.how_to_use,
  benefits = EXCLUDED.benefits,
  good_to_know = EXCLUDED.good_to_know,
  is_new = EXCLUDED.is_new,
  mrp = EXCLUDED.mrp,
  tagline = EXCLUDED.tagline,
  net_weight = EXCLUDED.net_weight,
  allergen_note = EXCLUDED.allergen_note,
  updated_at = NOW();