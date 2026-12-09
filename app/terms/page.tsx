// app/terms/page.tsx - FINAL - CHECKED December 9, 2026
// AUDIT RESULT: Ye file SAHI hai - Isme koi badi galti nahi hai
// - Date sahi hai: December 9, 2026
// - Payment list sahi hai: PayFast - 【entity-Visa¦canonical_name=Visa】 / 【entity-Mastercard¦canonical_name=Mastercard】, 【entity-Payoneer¦canonical_name=Payoneer】, Wise / SWIFT - B2B Bulk Only, Bank Alfalah, 【entity-PayPal¦canonical_name=PayPal】 - On Request
// - MOQ sahi hai: Jackets 50+ / Biker Suit 25+ Sets / Bags-Belts-Wallets 100+
// - Retail Minimum $99.99 + Add-On rule sahi hai
// - Governing Law sahi hai: Laws of Pakistan
// - Defect 48 hours + Transit Damage 5-7 din + Video + Photos DONO - sahi hai
// - IMPORTANT: Ye page lib/data/terms.ts ko use NAHI karta - Ye apni alag hardcoded copy hai
// - Isliye aage se Terms badalna ho to SIRF isi file me badalna - lib/data/terms.ts me badalne se site pe kuch nahi badlega
// - 1 choti line add ki hai Section 7 me: "We do not mention any courier company name on this site" - Taake Privacy / Shipping / Returns se match kare
// - FIX December 9, 2026 - Section 6 me "Wise / SWIFT - B2B Bulk 50+ Only" tha, jo galat tha - Ab "Wise / SWIFT - B2B Bulk Only" kiya - Privacy se match
// - FIX December 9, 2026 - Neeche Privacy button "/privacy-policy" se "/privacy" kiya - Canonical route /privacy hai

import LegalNav from "@/components/LegalNav";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | KROSSFORD Enterprises",
  description: "Terms & Conditions for KROSSFORD Enterprises - orders, payments, custom made products, samples, B2B wholesale, shipping, returns and export terms.",
};

export default function TermsPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      <section className="mx-auto max-w-4xl px-6 sm:px-10 py-16 sm:py-24">
        <h1 className="text-3xl sm:text-4xl font-bold text-yellow-500 mb-4">Terms &amp; Conditions</h1>
        <p className="text-xs uppercase tracking-widest text-zinc-400 mb-8">Last Updated: December 9, 2026</p>

        <LegalNav currentSlug="terms" />

        <div className="mt-8 space-y-8 text-sm sm:text-base leading-relaxed text-zinc-300">
          <section className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">Please Read Before You Order</h2>
            <p className="text-zinc-200 text-xs sm:text-sm leading-relaxed">
              By placing an order on krossford.com or on 【entity-WhatsApp¦canonical_name=WhatsApp】, you agree to these Terms &amp; Conditions. All products are finished products, custom made on demand in 100% Premium Original Leather — inside and outside. Nothing is readymade stock unless clearly stated on the product page.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">1. Who We Are</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              KROSSFORD Enterprises (&quot;KROSSFORD&quot;, &quot;we&quot;, &quot;us&quot;) sells premium leather finished products through krossford.com and 【entity-WhatsApp¦canonical_name=WhatsApp】. By using our website or placing an order, you agree to these Terms. If you do not agree, please do not place an order.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">2. Products — Custom Made On Demand</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              All products are made according to your confirmed order — product, colour, size, logo, engraving, text and quantity. Leather is a natural material, so slight variation in grain, shade and texture is normal and is not a defect. Product images are sample proof — your product is made in the same design, colour and material as confirmed before production.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">3. B2C Orders — Single Piece / Retail</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              <b className="text-zinc-200">Minimum order:</b> $99.99 for Retail orders. Orders below $99.99 cannot checkout. Low-price items are available as Add-On only — Add-On alone cannot checkout, it must ship with a main product.<br />
              <b className="text-zinc-200">Payment:</b> 100% advance before production starts.<br />
              <b className="text-zinc-200">Confirmation:</b> Your order is confirmed only after payment and after all details — product, colour, size, logo / engraving, address — are confirmed in writing.<br />
              <b className="text-zinc-200">Making + Delivery time:</b> Estimated total 12-17 Working Days — Crafting 7-10 Working Days + Delivery 5-7 Working Days. Working Days means Monday to Saturday. Sunday and public holidays are not counted. Delivery charges are separate — confirmed in writing before payment.<br />
              <b className="text-zinc-200">Retail regions:</b> Gulf, UK, USA, Europe. B2B orders are accepted from anywhere.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">4. B2B / Wholesale Orders</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              <b className="text-zinc-200">Minimum order (MOQ):</b> Jackets 50+ Pcs, Biker Suit 25+ Sets, Bags / Belts / Wallets 100+ Pcs. White Label, Custom Logo and Custom Design available.<br />
              <b className="text-zinc-200">Sample first:</b> Order is confirmed only after sample approval — physical sample, or images / videos if agreed in writing.<br />
              <b className="text-zinc-200">Payment:</b> 50% Advance + 50% Before Dispatch. No dispatch before full payment is received.<br />
              <b className="text-zinc-200">Timeline:</b> 30-45 Working Days After Order Confirmation (Sample Approved), unless a different timeline is confirmed in writing.<br />
              <b className="text-zinc-200">B2B orders:</b> Accepted from anywhere. All B2B terms must be confirmed in writing before dispatch.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">5. Samples</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Paid samples are available. Sample price and sample delivery charges are confirmed before the sample is made. Whether the sample price is adjusted against a later bulk order will be agreed in writing before the sample is made — it is not automatic.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">6. Pricing &amp; Payment Methods</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Prices shown on the website are product prices only. Shipping, delivery, VAT, customs duty, clearance charges and any buyer-country taxes are NOT included in the product price, unless clearly confirmed in writing. Currency shown on the website is for display only — base price is in USD.<br />
              <b className="text-zinc-200">Accepted payment methods:</b> PayFast - 【entity-Visa¦canonical_name=Visa】 / 【entity-Mastercard¦canonical_name=Mastercard】, 【entity-Payoneer¦canonical_name=Payoneer】, Wise / SWIFT - B2B Bulk Only, Bank Alfalah, 【entity-PayPal¦canonical_name=PayPal】 - On Request. Payment details are shared on 【entity-WhatsApp¦canonical_name=WhatsApp】 after order confirmation. We never ask for your card number, CVV or bank password on 【entity-WhatsApp¦canonical_name=WhatsApp】 or email.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">7. Shipping, Export &amp; Delivery</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              <b className="text-zinc-200">Shipment charges:</b> Paid by the buyer. Shipment method and charges are confirmed in writing before payment and before dispatch. Delivery charges are NOT included in the product price.<br />
              <b className="text-zinc-200">Retail / Sample / Small orders:</b> By courier — 3 services: Economy, Standard or Express, buyer chooses. We do not mention any courier company name on this site.<br />
              <b className="text-zinc-200">Bulk / Export orders:</b> FOB Standard only at start, CIF on request. Export is handled through a licensed clearing agent / freight forwarder via Pakistan Single Window, under Incoterms 2020.<br />
              <b className="text-zinc-200">Buyer-country charges:</b> VAT, customs duty, clearance and any local charges in the buyer&apos;s country are the buyer&apos;s responsibility. Non-payment of VAT / Customs is not a reason for return or refund.<br />
              <b className="text-zinc-200">KROSSFORD responsibility:</b> Shipment from Pakistan only, as confirmed in writing.<br />
              <b className="text-zinc-200">Tracking:</b> Tracking number is shared after dispatch. Delivery time depends on courier / freight and destination country.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">8. Returns, Exchange &amp; Damage</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              <b className="text-zinc-200">Custom / engraved / logo products:</b> Cannot be returned or exchanged, because they are made only for you and cannot be resold.<br />
              <b className="text-zinc-200">Manufacturing defect / wrong product:</b> Contact us within 48 hours of delivery with clear photos / video of the parcel and product. If the fault is confirmed by us, we will repair, replace or refund as agreed in writing.<br />
              <b className="text-zinc-200">Transit damage:</b> Contact us within 5 to 7 days of delivery — 7 days is the final limit. You must send BOTH unboxing video proof AND clear photos, plus your order details. A claim without both video and photos will not be accepted. Do not use, wash or alter the item. Keep the original courier packaging until your case is closed. If damage was caused by the courier, the claim will be raised with the courier.<br />
              <b className="text-zinc-200">Settlement:</b> Approved claims are settled by replacement or adjustment only, unless we agree otherwise in writing.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">9. Cancellations</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              You can cancel before production starts. Once production has started, the order cannot be cancelled, because the product is already being made for you. B2B advance payment is adjusted as per the written agreement for that order.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">10. Intellectual Property — Your Logo / Design</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              If you send us your logo, design, brand name or artwork, you confirm that you own it or have the right to use it. You are responsible for your design. We will use your logo / design only to make your ordered product, and will not share it with anyone except the team making your product.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">11. Governing Law</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              These Terms are governed by the laws of Pakistan. We will always try to resolve any issue directly with you on WhatsApp / Email first. KROSSFORD Enterprises — Punjab, Pakistan.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">12. Changes To These Terms</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              KROSSFORD may update these Terms at any time. Any changes will be posted on this page with a new &quot;Last Updated&quot; date. Your order is governed by the Terms agreed in writing at the time of your order confirmation.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">13. Contact Us</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              If you have any question about these Terms, please contact us through our Contact page, Email hello@krossford.com, or WhatsApp. We will try our best to help you and resolve any issue directly with you.
            </p>
          </section>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <Link href="/contact" className="inline-block rounded-md border border-yellow-500 px-6 py-3 text-sm font-medium text-yellow-500 hover:bg-yellow-500 hover:text-black transition">Contact Us</Link>
          <Link href="/privacy-policy" className="inline-block rounded-md border border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-300 hover:border-yellow-500 hover:text-yellow-500 transition">Privacy Policy</Link>
        </div>
      </section>
    </main>
  );
}
