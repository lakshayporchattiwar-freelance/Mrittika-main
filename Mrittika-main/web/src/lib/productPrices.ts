import { requireAdmin } from "./supabase"
import { products as staticProducts } from "@/data/products"

export async function getServerPrice(slug: string): Promise<number | null> {
  try {
    const supabase = requireAdmin()
    const { data } = await supabase.from("products").select("price").eq("slug", slug).single()
    if (data && typeof data.price === "number") return data.price
  } catch {}
  try {
    const supabase = requireAdmin()
    const { data } = await supabase.from("product_variants").select("price").eq("slug", slug).single()
    if (data && typeof data.price === "number") return data.price
  } catch {}
  const sp = staticProducts.find((p) => p.slug === slug)
  if (sp) return sp.price
  const variant = staticProducts.flatMap((p) => p.variants || []).find((v) => v.slug === slug)
  return variant ? variant.price : null
}

export async function getServerPrices(slugs: string[]): Promise<Record<string, number>> {
  const out: Record<string, number> = {}
  await Promise.all(slugs.map(async (s) => {
    const p = await getServerPrice(s)
    if (p !== null) out[s] = p
  }))
  return out
}
