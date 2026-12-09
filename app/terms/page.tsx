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
              By placing an order on krossford.com or on WhatsApp, you agree to these Terms &amp; Conditions. All products are finished products, custom made on demand in 100% Premium Original Leather — inside and outside. Nothing is readymade stock unless clearly stated on the product page.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">1. Who We Are</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              KROSSFORD Enterprises (&quot;KROSSFORD&quot;, &quot;we&quot;, &quot;us&quot;) sells premium leather finished products through krossford.com and WhatsApp. By using our website or placing an order, you agree to these Terms. If you do not agree, please do not place an order.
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
              <b className="text-zinc-200">Payment:</b> 100% advance before production starts.<br />
              <b className="text-zinc-200">Confirmation:</b> Your order is confirmed only after payment and after all details — product, colour, size, logo / engraving, address — are confirmed in writing.<br />
              <b className="text-zinc-200">Making time:</b> Confirmed before production starts. Custom made products take time — cutting, stitching, finishing and quality check are done by hand.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">4. B2B / Wholesale Orders — 50+ Units</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              <b className="text-zinc-200">Minimum order:</b> 50 units and above. White Label, Custom Logo and Custom Design available.<br />
              <b className="text-zinc-200">Sample first:</b> Order is confirmed only after sample approval — physical sample, or images / videos if agreed in writing.<br />
              <b className="text-zinc-200">Payment:</b> 50% Advance + 50% Before Dispatch. No dispatch before full payment is received.<br />
              <b className="text-zinc-200">Timeline:</b> 30-45 Working Days After Order Confirmation (Sample Approved), unless a different timeline is confirmed in writing.<br />
              <b className="text-zinc-200">B2B orders:</b> Accepted from anywhere. All B2B terms must be confirmed in writing before dispatch.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">5. Samples</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Paid samples are available. Sample price and sample delivery charges are confirmed before the sample is made. If you place a bulk order after sample approval, the sample price will be applied to your order as agreed in writing.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">6. Pricing</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Prices shown on the website are product prices only. Shipping, delivery, VAT, customs duty, clearance charges and any buyer-country taxes are NOT included in the product price, unless clearly confirmed in writing. Currency shown on the website is for display only — base price is in USD.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">7. Shipping, Export &amp; Delivery</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              <b className="text-zinc-200">Shipment charges:</b> Paid by the buyer. Shipment method and charges are confirmed before dispatch.<br />
              <b className="text-zinc-200">Sample / Small orders:</b> By courier — Standard, Express or Economy, buyer chooses.<br />
              <b className="text-zinc-200">Bulk / Export orders:</b> FOB Standard only at start, CIF on request. Export is handled through a licensed clearing agent / freight forwarder via Pakistan Single Window, under Incoterms 2020.<br />
              <b className="text-zinc-200">Buyer-country charges:</b> VAT, customs duty, clearance and any local charges in the buyer&apos;s country are the buyer&apos;s responsibility.<br />
              <b className="text-zinc-200">KROSSFORD responsibility:</b> Shipment from Pakistan only, as confirmed in writing.<br />
              <b className="text-zinc-200">Tracking:</b> Tracking number is shared after dispatch. Delivery time depends on courier / freight and destination country.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">8. Returns, Exchange &amp; Damage</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              <b className="text-zinc-200">Custom / engraved / logo products:</b> Cannot be returned or exchanged, because they are made only for you and cannot be resold.<br />
              <b className="text-zinc-200">Manufacturing defect / wrong product:</b> Contact us within 48 hours of delivery with clear photos / video of the parcel and product. If the fault is confirmed by us, we will repair, replace or refund as agreed in writing.<br />
              <b className="text-zinc-200">Transit damage:</b> Share clear photos / video of the outer parcel and damaged product on the same day of delivery, so we can raise it with the courier / forwarder.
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
            <h2 className="text-lg font-semibold text-white mb-3">11. Changes To These Terms</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              KROSSFORD may update these Terms at any time. Any changes will be posted on this page with a new &quot;Last Updated&quot; date. Your order is governed by the Terms agreed in writing at the time of your order confirmation.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">12. Contact Us</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              If you have any question about these Terms, please contact us through our Contact page or WhatsApp. We will try our best to help you and resolve any issue directly with you.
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