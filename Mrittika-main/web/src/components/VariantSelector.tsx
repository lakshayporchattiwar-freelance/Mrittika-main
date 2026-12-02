"use client";

import type { ShopProductVariant } from "@/lib/shopProducts";
import styles from "./VariantSelector.module.css";

type VariantSelectorProps = {
  variants: ShopProductVariant[];
  value: string;
  onChange: (slug: string) => void;
};

export default function VariantSelector({ variants, value, onChange }: VariantSelectorProps) {
  if (!variants || variants.length === 0) return null;
  return (
    <div className={styles.variantSelector}>
      <span className={styles.label}>Choose fragrance</span>
      <div className={styles.options}>
        {variants.map((v) => {
          const selected = v.slug === value;
          return (
            <button
              key={v.slug}
              className={`${styles.option} ${selected ? styles.selected : ""}`}
              onClick={() => onChange(v.slug)}
              aria-pressed={selected}
            >
              {v.name}
              {selected && <span className={styles.check}>✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
