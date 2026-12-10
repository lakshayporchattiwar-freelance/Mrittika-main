import type { Metadata } from "next";
import styles from "../[slug]/policy.module.css";

export const metadata: Metadata = {
  title: "Shipping Policy — Mrittika",
  description: "Learn about Mrittika's shipping timelines, delivery partners, and coverage across India.",
};

export default function ShippingPolicyPage() {
  return (
    <section className={`section ${styles.policy}`}>
      <div className="container">
        <div className={styles.content}>
          <h1>Shipping Policy</h1>
          <p className="text-muted">Last updated: December 2026</p>

          <h2>Delivery Timelines</h2>
          <p>
            We aim to dispatch all orders <strong>within 24 hours</strong>. Once
            dispatched, delivery is estimated within{" "}
            <strong>5–7 days</strong> across India, depending on your pin code
            and courier serviceability. Delivery estimates are indicative and
            may vary due to courier factors or unforeseen events.
          </p>

          <h2>Free Shipping</h2>
          <p>
            Enjoy <strong>free shipping</strong> on all orders above{" "}
            <strong>₹799</strong>. Orders below this threshold incur a flat
            shipping fee of ₹49.
          </p>

          <h2>Courier Partner</h2>
          <p>
            We ship through <strong>Shiprocket</strong> to ensure reliable,
            trackable delivery to your doorstep. Tracking details are shared
            after dispatch by email/WhatsApp, and you can also track your order
            on our Track Order page.
          </p>

          <h2>Coverage</h2>
          <p>
            We deliver across India — from metro cities to tier-2 and tier-3
            towns. If you&apos;re unsure about delivery to your area, please
            reach out to us on WhatsApp.
          </p>

          <h2>International Shipping</h2>
          <p>
            We currently do <strong>not</strong> offer international shipping.
            We are working on it and hope to serve our global community soon.
          </p>

          <h2>Order Tracking</h2>
          <p>
            Once your order is dispatched, tracking details are shared by
            email/WhatsApp, and you can track it any time on our Track Order
            page. If you face any issues with delivery, please contact us on{" "}
            <strong>WhatsApp at 6000386664</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}
