import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import type { ReactNode } from "react"
import { getShopProducts } from "@/lib/shopProducts"
import { getProductVariants } from "@/lib/shopProducts"
import { getUgcForProduct } from "@/lib/ugc"
import { getDiscountPercent } from "@/data/products"
import ProductCTA from "@/components/ProductCTA"
import BodyOilPurchasePanel from "@/components/BodyOilPurchasePanel"
import ProductGallery from "@/components/ProductGallery"
import { ProductReviews } from "@/components/ReviewSection"
import LiveProductRating from "@/components/LiveProductRating"
import UGCSection from "@/components/UGCSection"
import { Droplets, Heart, Leaf, Sparkles } from "lucide-react"
import styles from "./product.module.css"

type ProductPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const products = await getShopProducts()
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const products = await getShopProducts()
  const product = products.find((item) => item.slug === slug)
  if (!product) {
    return { title: "Product Not Found — Mrittika" }
  }
  return {
    title: `${product.name} — Mrittika`,
    description: product.description ?? product.shortDescription,
    openGraph: {
      title: `${product.name} — Mrittika`,
      description: product.shortDescription,
      images: [
        {
          url: product.image,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
  }
}

function renderBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    return <span key={i}>{part}</span>
  })
}

function AccordionItem({
  title,
  defaultOpen = false,
  children,
}: {
  title: string
  defaultOpen?: boolean
  children: ReactNode
}) {
  return (
    <details className={styles.accordionItem} open={defaultOpen}>
      <summary className={styles.accordionSummary}>{title}</summary>
      <div className={styles.accordionContent}>{children}</div>
    </details>
  )
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const products = await getShopProducts()
  const product = products.find((item) => item.slug === slug)

  if (!product) {
    notFound()
  }

  const ugcItems = await getUgcForProduct(product.slug)
  const variants = await getProductVariants(product.slug)
  const hasVariants = variants && variants.length > 0

  const productJsonLd = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": product.image,
    "description": product.description ?? product.shortDescription,
    "offers": {
      "@type": "Offer",
      "price": String(product.price),
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "seller": { "@type": "Organization", "name": "Mrittika" },
    },
    "brand": { "@type": "Brand", "name": "Mrittika" },
  };
  const isLipBalm = product.slug === "beetroot-lip-balm"
  const mrp = product.mrp ?? product.comparePrice
  const discount = getDiscountPercent(product.price, mrp)

  return (
    <section className={`section ${styles.product}`}>
      <div className="container">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link> / <Link href="/shop">Shop</Link> /{" "}
          <span>{product.name}</span>
        </div>

        <div className={styles.topGrid}>
          <ProductGallery
            product={product}
            aspectRatio={isLipBalm ? "3 / 4" : "1 / 1"}
            contain={isLipBalm}
          />

          <div className={styles.details}>
            <div className={styles.badges}>
              <span className="badge">Natural</span>
              <span className="badge">Handcrafted</span>
              {product.isNew && <span className={styles.newBadge}>New</span>}
              {isLipBalm && <span className={styles.weightPill}>5 gm</span>}
            </div>
            <h1>{product.name}</h1>
            <div className={styles.rating}>
              <LiveProductRating slug={product.slug} fallback={product.rating} />
            </div>
            <div className={styles.price}>
              ₹{product.price}
              {mrp && mrp > product.price && (
                <>
                  <span className={styles.mrp}>₹{mrp}</span>
                  <span className={styles.discountPill}>{discount}% OFF</span>
                </>
              )}
            </div>
            {isLipBalm && <p className={styles.taxNote}>Inclusive of all taxes</p>}
            <p className={styles.shortDesc}>{product.shortDescription}</p>
            {hasVariants ? (
              <BodyOilPurchasePanel product={product} variants={variants} />
            ) : (
              <ProductCTA productId={product.id} />
            )}
            <div className={styles.trust}>
              <span>Free shipping</span>
              <span>Easy returns</span>
              <span>COD available</span>
            </div>
          </div>
        </div>

        <UGCSection items={ugcItems} />

        {isLipBalm && (
          <div className={styles.benefitsGrid}>
            {[
              { icon: Droplets, label: "Deeply Moisturises" },
              { icon: Heart, label: "Soft & Supple Lips" },
              { icon: Leaf, label: "100% Natural" },
              { icon: Sparkles, label: "Natural Beetroot Tint" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className={styles.benefitCard}>
                <Icon size={24} className={styles.benefitIcon} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        )}

        <div className={styles.accordion}>
          <AccordionItem title="Description" defaultOpen>
            <p>{product.description ?? product.shortDescription}</p>
            {product.benefits && product.benefits.length > 0 && (
              <ul className={styles.benefitList}>
                {product.benefits.map((b, i) => (
                  <li key={i}>{renderBold(b)}</li>
                ))}
              </ul>
            )}
          </AccordionItem>

          {product.ingredients && product.ingredients.length > 0 && (
            <AccordionItem title="Ingredients">
              <ul className={styles.ingredientList}>
                {product.ingredients.map((item, i) => {
                  const parts = String(item).split(/\s*[—–-]\s*/)
                  const name = parts[0]
                  const benefit = parts.slice(1).join(" — ")
                  return (
                    <li key={i} className={styles.ingredientRow}>
                      <strong>{name}</strong>
                      {benefit && <span className={styles.ingredientBenefit}> — {benefit}</span>}
                    </li>
                  )
                })}
              </ul>
            </AccordionItem>
          )}

          {product.howToUse && product.howToUse.length > 0 && (
            <AccordionItem title="How to Use">
              <ol className={styles.steps}>
                {product.howToUse.map((step, index) => (
                  <li key={index} className={styles.step}>
                    <span className={styles.stepNumber}>{index + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </AccordionItem>
          )}

          {product.goodToKnow && (
            <AccordionItem title="Good to Know">
              <p style={{ whiteSpace: "pre-line" }}>{product.goodToKnow}</p>
            </AccordionItem>
          )}

          <AccordionItem title="Product Information">
            <div>
              <p><strong>MRP:</strong> ₹{mrp ?? product.price} (inclusive of all taxes)</p>
              {product.slug === "beetroot-lip-balm" && (
                <p><strong>Net Quantity:</strong> 5 g</p>
              )}
              {product.slug === "mrittika-body-oil" && (
                <p><strong>Net Quantity:</strong> 100 ml</p>
              )}
              <p><strong>Country of Origin:</strong> Made in India</p>
              <p><strong>Marketed By:</strong> Mrittika Skin Rituals (Proprietor: Charvi Kailash Khandar), Maharashtra, India · GSTIN: 27OTJPK7173L1ZO</p>
              <p><strong>Batch No. / Manufacturing Date / Expiry:</strong> Printed on the product packaging</p>
              <p><strong>Storage:</strong> Store in a cool, dry place away from direct sunlight. Keep the container closed after use.</p>
              <p><strong>Caution:</strong> For external use only. Perform a patch test before first use. Discontinue use if irritation occurs. Keep out of reach of children.</p>
              {/* TODO — OWNER APPROVAL REQUIRED: verify every declaration above
                  against the physical label artwork, and add confirmed net
                  quantities for face packs and soap once supplied (do not invent). */}
            </div>
          </AccordionItem>

          <AccordionItem title="Reviews">
            <ProductReviews productSlug={product.slug} />
          </AccordionItem>
        </div>

        <div className={styles.related}>
          <h2>You Might Also Love</h2>
          <div className={styles.relatedGrid}>
            {products
              .filter((item) => item.slug !== product.slug)
              .slice(0, 3)
              .map((item) => (
                <Link key={item.id} href={`/product/${item.slug}`} className={styles.relatedCard}>
                  <div className={styles.relatedImageWrap}>
                    <Image src={item.image} alt={item.name} fill className={styles.relatedImage} sizes="(max-width: 768px) 50vw, 180px" loading="lazy" />
                  </div>
                  <span>{item.name}</span>
                  <span className={styles.relatedPrice}>
                    ₹{item.price}
                    {(item.mrp ?? item.comparePrice) && (item.mrp ?? item.comparePrice)! > item.price && (
                      <span className={styles.relatedMrp}>₹{item.mrp ?? item.comparePrice}</span>
                    )}
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}
