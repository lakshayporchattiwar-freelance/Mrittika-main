"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import type { ShopProduct } from "@/lib/shopProducts";
import type { ShopProductVariant } from "@/lib/shopProducts";
import VariantSelector from "@/components/VariantSelector";
import styles from "./BodyOilPurchasePanel.module.css";

type BodyOilPurchasePanelProps = {
  product: ShopProduct;
  variants: ShopProductVariant[];
  selectedSlug?: string;
  onSelectedSlugChange?: (slug: string) => void;
};

export default function BodyOilPurchasePanel({
  product,
  variants,
  selectedSlug: selectedSlugProp,
  onSelectedSlugChange,
}: BodyOilPurchasePanelProps) {
  const { addItem } = useCart();
  const router = useRouter();
  const [internalSlug, setInternalSlug] = useState<string>(variants[0]?.slug || "");
  const [buyNowLoading, setBuyNowLoading] = useState(false);

  const selectedSlug = selectedSlugProp ?? internalSlug;
  const selected = variants.find((v) => v.slug === selectedSlug) || variants[0] || null;

  const handleSelect = (slug: string) => {
    if (selectedSlugProp) {
      onSelectedSlugChange?.(slug);
    } else {
      setInternalSlug(slug);
    }
  };

  const handleAdd = () => {
    if (!selected) return;
    addItem({
      id: product.id,
      lineId: `${product.id}-${selected.slug}`,
      name: `${product.name} — ${selected.name}`,
      slug: selected.slug || product.slug,
      price: selected.price ?? product.price,
      mrp: product.mrp ?? product.comparePrice,
      qty: 1,
      image: selected.image ?? product.image,
      variantKey: selected.slug,
      variantName: selected.name,
      sku: selected.sku,
    });
  };

  const handleBuyNow = () => {
    if (!selected) return;
    setBuyNowLoading(true);
    addItem({
      id: product.id,
      lineId: `${product.id}-${selected.slug}`,
      name: `${product.name} — ${selected.name}`,
      slug: selected.slug || product.slug,
      price: selected.price ?? product.price,
      mrp: product.mrp ?? product.comparePrice,
      qty: 1,
      image: selected.image ?? product.image,
      variantKey: selected.slug,
      variantName: selected.name,
      sku: selected.sku,
    });
    router.push("/checkout");
  };

  if (!selected) {
    return (
      <div className={styles.panel}>
        <button className="btn btn-primary btn-lg" disabled>
          Loading…
        </button>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <VariantSelector variants={variants} value={selected?.slug || ""} onChange={handleSelect} />
      <div className={styles.actions}>
        <button className="btn btn-primary btn-lg" onClick={handleAdd}>
          Add to Cart
        </button>
        <button
          className="btn btn-secondary btn-lg"
          onClick={handleBuyNow}
          disabled={buyNowLoading}
        >
          {buyNowLoading ? "Processing…" : "Buy Now"}
        </button>
      </div>
    </div>
  );
}
