import { products } from "@/data/products";

export const knownProductSlugs = new Set(products.map((p) => p.slug));

export const knownVariantSlugs = new Set(
  products.flatMap((p) => (p.variants || []).map((v) => v.slug))
);

export function isKnownProductSlug(slug: string): boolean {
  return knownProductSlugs.has(slug);
}

export function isKnownVariantSlug(slug: string): boolean {
  return knownVariantSlugs.has(slug);
}

export function isKnownCartItem(item: {
  slug: string;
  variantKey?: string | null;
}): boolean {
  if (!item?.slug) return false;
  if (item.variantKey) {
    return (
      isKnownVariantSlug(item.variantKey) &&
      (isKnownProductSlug(item.slug) || isKnownVariantSlug(item.slug))
    );
  }
  return isKnownProductSlug(item.slug) || isKnownVariantSlug(item.slug);
}