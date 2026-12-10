"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Footer.module.css";

export default function Footer() {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard") || pathname.startsWith("/auth");

  if (isDashboard) return null;

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <h2>Mrittika.</h2>
          <p>Rooted in nature. Refined by ritual.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/orders">My Orders</Link>
        </div>

        <div>
          <h3>Help</h3>
          <Link href="/contact">Contact</Link>
          <Link href="/track">Track Order</Link>
          <Link href="/policies/shipping">Shipping</Link>
          <Link href="/policies/refund">Refund</Link>
          <Link href="/policies/terms">Terms</Link>
        </div>

        <div>
          <h3>Legal</h3>
          <Link href="/policies/privacy">Privacy Policy</Link>
          <Link href="/policies/shipping">Shipping Policy</Link>
          <Link href="/policies/refund">Refund Policy</Link>
          <Link href="/policies/terms">Terms & Conditions</Link>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>Made with ❤ for Indian Skin · © 2026 Mrittika Skin Rituals · GSTIN: 27OTJPK7173L1ZO</span>
        <div className={styles.payments}>
          <span>Razorpay</span>
          <span>UPI</span>
          <span>Visa</span>
          <span>Mastercard</span>
          <span>COD</span>
        </div>
        <a
          href="/auth/login"
          className="opacity-40 hover:opacity-80 transition-opacity text-[10px] tracking-widest uppercase"
          aria-label="Admin"
        >
          Admin
        </a>
      </div>
    </footer>
  );
}
