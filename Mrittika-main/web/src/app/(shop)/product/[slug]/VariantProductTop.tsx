"use client";

import { useState } from "react";
import ProductGallery from "@/components/ProductGallery";
import BodyOilPurchasePanel from "@/components/BodyOilPurchasePanel";
import LiveProductRating from "@/components/LiveProductRating";
import type { ShopProduct, ShopProductVariant } from "@/lib/shopProducts";
import styles from "./product.module.css";

type VariantProductTopProps = {
  product: ShopProduct;
  variants: ShopProductVariant[];
};

export default function VariantProductTop({ product, variants }: VariantProductTopProps) {
  const [selectedSlug, setSelectedSlug] = useState(variants[0]?.slug || "");
  const selected = variants.find((v) => v.slug === selectedSlug) || variants[0] || null;
  const images = selected?.image ? [selected.image] : product.images;

  return (
    <div className={styles.topGrid}>
      <ProductGallery
        product={{ ...product, images }}
        aspectRatio="1 / 1"
        contain={false}
      />

      <div className={styles.details}>
        <div className={styles.badges}>
          <span className="badge">Natural</span>
          <span className="badge">Handcrafted</span>
          {product.isNew && <span className={styles.newBadge}>New</span>}
          {product.netWeight && <span className={styles.weightPill}>{product.netWeight}</span>}
        </div>
        <h1>{product.name}</h1>
        <div className={styles.rating}>
          <LiveProductRating slug={product.slug} fallback={product.rating} />
        </div>
        <div className={styles.price}>₹{selected?.price ?? product.price}</div>
        <p className={styles.shortDesc}>{product.shortDescription}</p>
        <BodyOilPurchasePanel
          product={product}
          variants={variants}
          selectedSlug={selected?.slug}
          onSelectedSlugChange={setSelectedSlug}
        />
        <div className={styles.trust}>
          <span>Free shipping</span>
          <span>Easy returns</span>
          <span>COD available</span>
        </div>
      </div>
    </div>
  );
}