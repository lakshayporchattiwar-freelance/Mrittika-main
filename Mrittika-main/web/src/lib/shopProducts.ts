import { requireAdmin } from "./supabase"
import { products as staticProducts } from "@/data/products"

export interface ShopProductVariant {
  id: string
  productId: string
  name: string
  slug: string
  sku?: string
  price: number
  stock?: number
  image?: string
}

export interface ShopProduct {
  id: string
  name: string
  slug: string
  price: number
  mrp?: number
  comparePrice?: number
  rating: number
  reviewCount: number
  shortDescription: string
  image: string
  images: string[]
  description?: string
  benefits?: string[]
  ingredients?: string[]
  howToUse?: string[]
  goodToKnow?: string
  category?: string
  weight?: number
  stockQuantity?: number
  status?: string
  isNew?: boolean
  sku?: string
  netWeight?: string
  allergenNote?: string
  tagline?: string
  variants?: ShopProductVariant[]
}

function normalizeCategory(p: any): string | undefined {
  const raw = (p.category || "").trim()
  const lower = raw.toLowerCase()
  if (lower.includes("face")) return "Face"
  if (lower.includes("body") || lower.includes("soap")) return "Body"
  if (lower.includes("bundle") || lower.includes("kit")) return "Bundles"
  if (raw) return raw
  const slug = (p.slug || "").toLowerCase()
  const name = (p.name || "").toLowerCase()
  if (slug.includes("face") || name.includes("face pack") || name.includes("face-pack")) return "Face"
  if (slug.includes("soap") || name.includes("soap")) return "Body"
  if (slug.includes("bundle") || name.includes("bundle")) return "Bundles"
  return undefined
}

type ProductExtra = {
  tagline?: string
  netWeight?: string
  allergenNote?: string
  note?: string
}

function parseProductExtra(value: unknown): ProductExtra {
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>
    return {
      tagline: typeof obj.tagline === "string" ? obj.tagline : undefined,
      netWeight: typeof obj.netWeight === "string" ? obj.netWeight : undefined,
      allergenNote: typeof obj.allergenNote === "string" ? obj.allergenNote : undefined,
      note: typeof obj.note === "string" ? obj.note : undefined,
    }
  }
  if (typeof value !== "string") return {}
  const trimmed = value.trim()
  if (!trimmed.startsWith("{")) return {}
  try {
    return parseProductExtra(JSON.parse(trimmed))
  } catch {
    return {}
  }
}

export async function getShopProducts(): Promise<ShopProduct[]> {
  const supabase = requireAdmin()

  const [
    { data: products },
    { data: reviews },
    { data: variants },
  ] = await Promise.all([
    supabase.from("products").select("*").eq("status", "Active").order("created_at", { ascending: false }),
    supabase.from("reviews").select("product_slug, rating"),
    supabase.from("product_variants").select("*"),
  ])

  if (!products || products.length === 0) return []

  const reviewMap = new Map<string, { count: number; total: number }>()
  for (const r of reviews || []) {
    const entry = reviewMap.get(r.product_slug) || { count: 0, total: 0 }
    entry.count++
    entry.total += r.rating
    reviewMap.set(r.product_slug, entry)
  }

  const variantMap = new Map<string, ShopProductVariant[]>()
  for (const v of variants || []) {
    const list = variantMap.get(v.product_id) || []
    list.push({
      id: v.id,
      productId: v.product_id,
      name: v.name,
      slug: v.slug,
      sku: v.sku || undefined,
      price: v.price ?? 0,
      stock: v.stock_quantity ?? undefined,
      image: v.image_url || undefined,
    })
    variantMap.set(v.product_id, list)
  }

  const staticVariantMap = new Map<string, ShopProductVariant[]>()
  for (const p of staticProducts) {
    if (p.variants && p.variants.length > 0) {
      staticVariantMap.set(p.slug, p.variants.map((v) => ({
        id: v.id,
        productId: v.productId,
        name: v.name,
        slug: v.slug,
        sku: v.sku || undefined,
        price: v.price,
        stock: v.stock || undefined,
        image: v.image || undefined,
      })))
    }
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ""

  return products.map((p: any) => {
    const resolvedImages = (p.images && p.images.length > 0 ? p.images : (p.image_url ? [p.image_url] : [])).map((url: string) => {
      if (!url) return url
      if (url.startsWith("http://") || url.startsWith("https://")) return url
      return url
    })

    const primaryImage = resolvedImages[0] || `/images/products/${p.slug}.webp`
    const rev = reviewMap.get(p.slug)
    const avgRating = rev ? Math.round((rev.total / rev.count) * 10) / 10 : 4.5
    const revCount = rev?.count || 0

    const dbVariants = variantMap.get(p.id)
    const variantsToAttach = dbVariants && dbVariants.length > 0 ? dbVariants : (staticVariantMap.get(p.slug) || undefined)

    const extra = parseProductExtra(p.good_to_know)
    const rawGoodToKnow =
      typeof p.good_to_know === "string" && p.good_to_know.trim().startsWith("{")
        ? undefined
        : p.good_to_know || undefined

    return {
      id: p.id,
      name: p.name,
      slug: p.slug,
      price: p.price,
      mrp: p.mrp || p.compare_price || undefined,
      comparePrice: p.compare_price || p.mrp || undefined,
      rating: avgRating,
      reviewCount: revCount,
      shortDescription: p.description || "",
      image: primaryImage,
      images: resolvedImages.length > 0 ? resolvedImages : [primaryImage],
      description: p.description || undefined,
      benefits: p.benefits || undefined,
      ingredients: p.ingredients || undefined,
      howToUse: p.how_to_use || undefined,
      goodToKnow: rawGoodToKnow || extra.note || undefined,
      category: normalizeCategory(p),
      weight: p.weight || undefined,
      stockQuantity: p.stock_quantity ?? p.stock ?? undefined,
      status: p.status || undefined,
      isNew: p.is_new || undefined,
      sku: p.sku || undefined,
      netWeight: p.net_weight || extra.netWeight || undefined,
      allergenNote: p.allergen_note || extra.allergenNote || undefined,
      tagline: p.tagline || extra.tagline || undefined,
      variants: variantsToAttach,
    }
  })
}

export async function getShopProductBySlug(slug: string): Promise<ShopProduct | null> {
  const all = await getShopProducts()
  return all.find((p) => p.slug === slug) || null
}

export async function getProductVariants(slug: string): Promise<ShopProductVariant[]> {
  try {
    const supabase = requireAdmin()
    const { data: prod } = await supabase.from("products").select("id").eq("slug", slug).single()
    if (prod?.id) {
      const { data } = await supabase
        .from("product_variants")
        .select("*")
        .eq("product_id", prod.id)
        .order("created_at", { ascending: true })
      if (data && data.length > 0) {
        type VariantRow = {
          id: string
          product_id: string
          name: string
          slug: string
          sku: string | null
          price: number | null
          stock_quantity: number | null
          image_url: string | null
        }
        return (data as VariantRow[]).map((v) => ({
          id: v.id,
          productId: v.product_id,
          name: v.name,
          slug: v.slug,
          sku: v.sku || undefined,
          price: v.price ?? 0,
          stock: v.stock_quantity ?? undefined,
          image: v.image_url || undefined,
        }))
      }
    }
  } catch {
    // fall through to static fallback
  }
  const staticProduct = staticProducts.find((p) => p.slug === slug)
  if (staticProduct?.variants) {
    return staticProduct.variants.map((v) => ({
      id: v.id,
      productId: v.productId,
      name: v.name,
      slug: v.slug,
      sku: v.sku || undefined,
      price: v.price,
      stock: v.stock || undefined,
      image: v.image || undefined,
    }))
  }
  return []
}
