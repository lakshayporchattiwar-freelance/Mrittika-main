# Mrittika Skin Rituals — Website Audit & Compliance Implementation Report

- **Website:** https://www.mrittikanaturals.co.in/
- **Source of truth:** `Mrittika_Website_Legal_Compliance_Developer_Brief.docx` (10 Dec 2026)
- **Branch:** `audit/compliance-brief` (staging — NOT merged to `main`; production legal pages unchanged until owner approval)
- **Date of implementation:** 10 December 2026

> This report records what was found and changed against the brief. It is a developer
> implementation record, not a legal opinion and not a certification of compliance.
> Nothing below invents a GSTIN, licence number, registration, grievance-officer
> detail, retention period, shelf life, certification, or efficacy claim.

---

## 1. Initial audit — stack & structure

| Layer | Finding |
|---|---|
| Frontend | Next.js 16 (App Router), TypeScript, Tailwind CSS v4, CSS modules |
| Backend | Next.js route handlers (`/api/*`) + Razorpay integration |
| Database | Supabase (Postgres) — `products`, `orders`, `order_items`, `product_variants`, `coupons`, `reviews` |
| Payments | Razorpay (prepaid) + COD flow |
| Shipping | Shiprocket adhoc order API (pickup "Nagpur") |
| Hosting | Vercel (auto-deploys from `main`) |
| Analytics | Google Analytics / Search Console per brief (verify tags in production — see §6) |

Pages reviewed: home, shop, product `[slug]`, cart, checkout, orders, order-success,
track, wishlist, contact, about, policies (terms/privacy/shipping/refund), dashboard,
auth. APIs reviewed: payment (create-order/verify/cod-order/webhook), orders, products,
coupons, shipping/track, shiprocket webhook, contact, reviews.

The free-shipping threshold is now **₹799** (₹49 below), consistent across cart,
checkout, both payment routes, the order store, Shiprocket payload, and the shipping
policy page — and a progress banner on cart/checkout shows the threshold.

## 2. Bugs identified & fixed

| # | Severity | Issue | Status |
|---|---|---|---|
| B1 | High | Body Oil image broken on Checkout & My Orders. Orders APIs built image as `/images/products/${slug}.webp` (404 for `mrittika-body-oil` and variant slugs); Checkout summary had no thumbnail. | **Fixed** — central `resolveProductImage()` (`src/lib/productImage.ts`) maps all body-oil slugs to the uncropped `collection.webp`; applied in order store, orders lib, orders API, product APIs, cart; checkout summary now shows a thumbnail. |
| B2 | High | Wrong legal entity "Mrittika Wellness Pvt. Ltd." in Privacy + Terms; footer "© Mrittika Wellness". Seller is a sole proprietorship. | **Fixed** (staging branch). |
| B3 | High | Obsolete `support@mrittika.in` / `privacy@mrittika.in` / `mrittika.in` references. | **Fixed** → verified `mrittikaskinrituals@gmail.com` / `mrittikanaturals.co.in`. |
| B4 | High | Terms jurisdiction "courts in Bengaluru, Karnataka" conflicts with business location. | **Fixed to neutral wording** + TODO for legal review (no forum selected). |
| B5 | High | Shipping policy said "1–2 business days", listed Delhivery, "5–7 business days". | **Fixed** → dispatch within 24 hours, Shiprocket only, estimated 5–7 days. |
| B6 | High | Refund policy: 7-day returns, unboxing-video condition, 5–7 business-day refunds. | **Rewritten** per brief (see §4). |
| B7 | Medium | Privacy: invented "3 years" retention; Delhivery listed; promo-email bullet; inaccurate cookies/analytics wording. | **Fixed** (retention claim removed pending confirmation). |
| B8 | Medium | Contact address showed only "Nagpur, Maharashtra". | **Changed to region-level**; full street address withheld pending public-display approval. |
| B9 | Medium | Shiprocket shipping charge derived incorrectly when a coupon was applied (prior fix, still on `main`). | Already fixed on `main` (`b0401bc`); verified consistent with ₹799 threshold. |
| B10 | Low | No GST invoice generation anywhere in code. | **Open — TODO** (see §5/§6). Not invented. |

No `®` trademark misuse was found in the storefront. Secrets scan: `SUPABASE_SERVICE_ROLE_KEY`
and `RAZORPAY_KEY_SECRET` are referenced only in server-side code (no `NEXT_PUBLIC_` secret
keys); `.env` files are not tracked by git (only `.env.example`). Hardening note: split the
client/server Supabase clients so the service-role client is never imported near client code.

## 3. Files modified (this branch)

New:
- `web/src/lib/productImage.ts` — central product-image resolver (fixes B1).
- `web/src/lib/sellerInfo.ts` — single source of truth for confirmed seller details + TODOs.
- `AUDIT_REPORT.md` (this file).

Modified:
- `web/src/lib/orderStore.ts`, `web/src/lib/orders.ts`, `web/src/app/api/orders/route.ts` — image resolver.
- `web/src/app/api/products/[id]/route.ts`, `web/src/app/api/products/search/route.ts` — image resolver + don't storage-prefix local `/images/` paths.
- `web/src/app/(shop)/cart/page.tsx` — resolved thumbnail.
- `web/src/app/(shop)/checkout/page.tsx` + `checkout.module.css` — resolved thumbnail in summary.
- `web/src/app/(shop)/product/[slug]/page.tsx` — new "Product Information" section.
- `web/src/app/(shop)/policies/terms/page.tsx` — entity, domain, email, jurisdiction, grievance section.
- `web/src/app/(shop)/policies/privacy/page.tsx` — entity, sharing, retention, cookies/analytics, contact.
- `web/src/app/(shop)/policies/refund/page.tsx` — rewritten returns/cancellation/COD policy.
- `web/src/app/(shop)/policies/shipping/page.tsx` — dispatch, courier, tracking wording.
- `web/src/app/(shop)/contact/page.tsx` — address line.
- `web/src/components/Footer.tsx` — copyright/trade name.

## 4. Summary of implemented changes

- **Seller identity:** sole proprietorship — *Charvi Kailash Khandar, trading as Mrittika Skin
  Rituals* — applied consistently. Domain `mrittikanaturals.co.in`; contact
  `mrittikaskinrituals@gmail.com`. No GSTIN/licence invented. Udyam never presented as a
  cosmetics licence. No `®`.
- **Shipping:** dispatch within 24 hours; ₹49 below ₹799, free at/above ₹799; estimated
  5–7 days; Shiprocket only; tracking after dispatch.
- **Cancellation:** allowed before dispatch, with a clear request route (WhatsApp/email/order page).
- **Returns/Refunds:** no general returns (hygiene), statutory remedies preserved for
  damaged/defective/expired/deficient/spurious/incorrect goods; unboxing video **not**
  mandatory (photos accepted); refunds to original payment method; prepaid cancellation
  refunds initiated within 3 days (bank timelines may vary); COD refused/undelivered →
  contact + redelivery attempt, no penalty.
- **Privacy:** discloses name/phone/email/addresses, WhatsApp transactional order updates,
  Google Analytics, Razorpay, Shiprocket sharing; no promotional lists; no Meta Pixel claims;
  retention period removed pending confirmation.
- **Grievance:** clearly marked staging placeholder (officer not appointed); acknowledgement
  within 48 hours distinguished from redressal within the legally applicable one-month timeline.
- **Product pages:** new "Product Information" section — MRP inclusive of taxes, net quantity
  where confirmed (lip balm 5 g, body oil 100 ml), country of origin (Made in India),
  marketed-by (proprietor + Maharashtra), batch/mfg/expiry "printed on packaging", storage
  and caution lines. Ingredients/usage/warnings remain product-specific in their sections.
- **Body Oil image (B1):** fixed on checkout + orders as described above.

## 5. Unresolved issues

1. **GST invoicing not implemented** — no invoice generation, numbering, or tax breakup exists in code. GSTIN (`27OTJPK7173L1ZO`, checksum-valid) and HSN (`3304 99 90`) were supplied by the owner on 2026-12-10: GSTIN is published (footer, product info, terms) and recorded in `sellerInfo.ts`; HSN `33049990` is now the Shiprocket payload default (beetroot lip balm retains `33041000`). Still needed before invoice implementation: GST rates per SKU, invoice timing/sequence. Do not hardcode assumed rates.
2. **Cosmetics manufacturing licence** — brief §4 is a business-level blocker outside website scope. Site copy stays factual; no licence number displayed or implied. Owner to obtain Maharashtra FDA guidance.
3. **Payment methods "all" unverified** — exact enabled methods in production Razorpay dashboard to be confirmed.
4. **Analytics/cookies in production** — verify actual GA tags/cookies + consent behaviour on the live site; Search Console is not a visitor tracker.
5. **Net quantities missing in site data** for face packs and soap (present only for lip balm/body oil) — owner to supply from packaging; not invented.
6. **`supabaseClient.ts` reads the service-role key** — safe today (no `NEXT_PUBLIC_` inlining), but recommend splitting client/server Supabase clients as hardening.
7. Pre-existing lint debt (`no-explicit-any`, set-state-in-effect) across the codebase — out of scope here; no new lint errors introduced.

## 6. Information requiring owner approval (TODO / do not publish yet)

- [ ] Full street address on Contact/policies (public-display permission + principal-place-of-business confirmation).
- [ ] Public display of phone `6000386664` (already used site-wide for support; confirm).
- [x] GSTIN `27OTJPK7173L1ZO` + HSN `3304 99 90` supplied by owner (2026-12-10) and published/applied. Still pending: legal name/address exactly as on registration certificate (street-address public display unconfirmed); GST rates per SKU; invoice automation decision.
- [ ] Grievance Officer appointment (self or appointee), name/designation/contact, complaint process.
- [ ] Governing-law jurisdiction wording (legal review — Bengaluru clause removed).
- [ ] Returns reporting window + final remedy choice (replacement vs refund), preserving statutory rights.
- [ ] Free-shipping threshold basis (before/after discount) — currently **before discount** (on items subtotal); confirm.
- [ ] COD undelivered: number/timing of contact attempts before cancellation.
- [ ] Return-address public disclosure.
- [ ] Exact enabled payment methods.
- [ ] Cookie/analytics configuration + consent mechanism.
- [ ] Trademark application number/class + approved wording (no `®`).
- [ ] Laboratory name/report details before any testing claim/logo.
- [ ] Age-restriction wording (18+ currently in Privacy).
- [ ] Data-retention schedule.
- [ ] Product label artwork check for every new declaration; net quantities for face packs/soap.

## 7. Testing report

Executed on this branch:
- ✅ `npx next build` — **passed** (TypeScript clean, all 57 pages generated).
- ✅ ESLint on changed/new library files — no new errors (7 pre-existing `any` errors in untouched code paths only).
- ✅ Static greps: no remaining `Wellness Pvt`, `mrittika.in`, `support@`/`privacy@` mismatches in storefront code; threshold ₹799 consistent; no secrets in client bundles found by scan.

**Not executed (require staging/production access — do not treat as passed):**
- Live Razorpay payment, COD end-to-end, Shiprocket order creation, email/WhatsApp delivery.
- Browser screenshots (none captured in this environment).
- Manual QA matrix from the brief §11 (homepage→mobile responsiveness, cancel/refund/invoice flows) — to run on the staging deployment. Key expected results are encoded in code: ₹49 below ₹799, free at/above ₹799, policy links from footer+checkout.

## 8. Screenshots

Not captured (no browser automation in this environment). Capture on the staging preview
for: product page (Body Oil + a face pack), cart, checkout (thumbnail + free-shipping
banner), My Orders (thumbnail), and each policy page — before requesting merge approval.

## 9. Deployment instructions

1. Review this branch diff + obtain owner/legal approval for policy text and every §6 item.
2. Fill/confirm the TODO items; remove visible TODO/placeholder markers only with approval.
3. Merge `audit/compliance-brief` → `main` only after approval (Vercel auto-deploys `main`). Do not deploy legal pages before sign-off.
4. Post-deploy smoke test: home, shop, each product page, add-to-cart, cart totals,
   ₹49 vs free-shipping boundary at ₹799, checkout (prepaid + COD), order confirmation,
   My Orders thumbnails, Track Order, all four policy pages, footer links — desktop + mobile.
5. Existing orders in Shiprocket are unaffected by policy-page changes; shipping-charge
   correctness for new orders is already handled on `main`.
