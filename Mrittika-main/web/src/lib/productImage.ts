const BODY_OIL_IMAGE = "/images/products/body-oil/collection.webp";

const BODY_OIL_PARENT_SLUGS = new Set(["mrittika-body-oil"]);

const BODY_OIL_VARIANT_SLUGS = new Set([
  "santal-ambrosia",
  "lavender-elixir",
  "vanilla-mocha-vibes",
]);

export function resolveProductImage(slug?: string | null, stored?: string | null): string {
  if (slug && BODY_OIL_VARIANT_SLUGS.has(slug)) {
    if (stored && stored.trim()) return stored;
    return `/images/products/body-oil/${slug}.webp`;
  }
  if (slug && BODY_OIL_PARENT_SLUGS.has(slug)) return BODY_OIL_IMAGE;
  if (stored && stored.trim()) return stored;
  if (slug) return `/images/products/${slug}.webp`;
  return BODY_OIL_IMAGE;
}
