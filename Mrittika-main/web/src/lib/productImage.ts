const BODY_OIL_IMAGE = "/images/products/body-oil/collection.webp";

const BODY_OIL_SLUGS = new Set([
  "mrittika-body-oil",
  "santal-ambrosia",
  "lavender-elixir",
  "vanilla-mocha-vibes",
]);

export function resolveProductImage(slug?: string | null, stored?: string | null): string {
  if (slug && BODY_OIL_SLUGS.has(slug)) return BODY_OIL_IMAGE;
  if (stored && stored.trim()) return stored;
  if (slug) return `/images/products/${slug}.webp`;
  return BODY_OIL_IMAGE;
}
