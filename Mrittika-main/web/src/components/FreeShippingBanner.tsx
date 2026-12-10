"use client";

import styles from "./FreeShippingBanner.module.css";

export const FREE_SHIPPING_THRESHOLD = 799;

type FreeShippingBannerProps = {
  subtotal: number;
};

export default function FreeShippingBanner({ subtotal }: FreeShippingBannerProps) {
  const unlocked = subtotal >= FREE_SHIPPING_THRESHOLD;
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className={`${styles.banner} ${unlocked ? styles.unlocked : ""}`} role="status">
      <p className={styles.text}>
        {unlocked ? (
          <>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5a7a50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span>
              <strong>FREE delivery unlocked</strong> on this order!
            </span>
          </>
        ) : (
          <span>
            Add <strong>₹{remaining}</strong> more to unlock <strong>FREE delivery</strong> on orders above ₹{FREE_SHIPPING_THRESHOLD}
          </span>
        )}
      </p>
      {!unlocked && (
        <div className={styles.track} aria-hidden="true">
          <div className={styles.fill} style={{ width: `${progress}%` }} />
        </div>
      )}
    </div>
  );
}
