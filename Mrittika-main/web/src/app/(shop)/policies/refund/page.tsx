import type { Metadata } from "next";
import styles from "../[slug]/policy.module.css";

export const metadata: Metadata = {
  title: "Returns & Refunds — Mrittika",
  description: "Mrittika's cancellation, returns and refund policy — no general returns; remedies for damaged or incorrect products; prepaid refunds to the original payment method.",
};

export default function RefundPolicyPage() {
  return (
    <section className={`section ${styles.policy}`}>
      <div className="container">
        <div className={styles.content}>
          <h1>Returns, Refunds &amp; Cancellation Policy</h1>
          <p className="text-muted">Last updated: December 2026</p>

          <h2>Cancellation</h2>
          <p>
            You may cancel your order <strong>before it is dispatched</strong>.
            To cancel, contact us on WhatsApp at <strong>6000386664</strong> or
            email <strong>mrittikaskinrituals@gmail.com</strong> with your order
            number, or use the cancel option on your order page where available.
            Once an order has been dispatched, it can no longer be cancelled
            through the website.
          </p>

          <h2>Returns</h2>
          <p>
            For hygiene and safety reasons, we do not offer general returns or
            accept returns of opened or used skincare products. This does not
            affect your statutory rights where a product is damaged, defective,
            expired, deficient, spurious, or incorrect.
          </p>

          <h2>Damaged, Defective or Incorrect Products</h2>
          {/* TODO — OWNER APPROVAL REQUIRED: confirm the reporting window and
              the final remedy choice (replacement / refund) before publishing
              specific timelines. Statutory remedies must be preserved. */}
          <p>
            If your product arrives damaged, defective, expired, deficient,
            spurious, or incorrect, please report it to us as soon as
            reasonably possible after delivery on WhatsApp at{" "}
            <strong>6000386664</strong> or by email at{" "}
            <strong>mrittikaskinrituals@gmail.com</strong>, sharing clear photos
            of the issue. An unboxing video is helpful evidence but is{" "}
            <strong>not mandatory</strong>. Depending on the issue, the remedy
            may include a replacement or a refund, as applicable under law.
          </p>

          <h2>Refunds</h2>
          <p>
            Approved refunds are made to your <strong>original payment
            method</strong> wherever applicable. For prepaid orders cancelled
            before dispatch, refunds are <strong>initiated within 3 days</strong>{" "}
            of the approved cancellation; the time taken for the amount to
            reflect depends on your bank or payment provider. For eligible COD
            orders, refunds are made via bank transfer to the details you
            provide.
          </p>

          <h2>COD Orders — Refused or Undelivered</h2>
          <p>
            If a Cash on Delivery order is refused or could not be delivered, we
            will contact you to understand the issue and attempt redelivery. We
            do not levy any penalty for a refused or undelivered COD order. If
            redelivery is not possible, the order may be cancelled after our
            contact attempts.
          </p>

          <h2>Contact Us</h2>
          <p>
            For cancellations, return requests, or refund queries, message us on{" "}
            <strong>WhatsApp at 6000386664</strong> or email{" "}
            <strong>mrittikaskinrituals@gmail.com</strong> with your order ID.
            We will guide you through the next steps.
          </p>
        </div>
      </div>
    </section>
  );
}
