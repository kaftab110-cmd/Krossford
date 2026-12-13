import LegalNav from "@/components/LegalNav";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping Policy | KROSSFORD",
  description: "Shipping policy for KROSSFORD - handcrafted to order, 12-17 working days for retail. Delivery charges are separate and confirmed in writing before payment. VAT / Tax / Customs in customer country paid by customer.",
};

// SHIPPING POLICY - FINAL - UPDATED December 9, 2026 - app/shipping/page.tsx
// FIX 2026-12-13 SHIPPING (2): 1) Upar wale comments se chip code saaf kiya - ab " 【entity-Visa¦canonical_name=Visa】 / 【entity-Mastercard¦canonical_name=Mastercard】 / 【entity-Payoneer¦canonical_name=Payoneer】 / 【entity-PayPal¦canonical_name=PayPal】" saaf likha aayega. 2) End pe Returns + Delivery wali 2 lines ka chota summary box add kiya - ye lines SIRF Checkout end + Policies me hongi, Shop / Product / Homepage pe nahi. Baaki sab same.
// AUDIT - Is file me Terms se ULTI baatein thi, sab theek ki hain:
// 1. Date fix - November 25, 2026 se December 9, 2026 - Terms se match
// 2. CONTRADICTION FIX - Pehle likha tha "Shipping cost is included in the price up to clearance" - YE GALAT THA - Terms me likha hai "Delivery charges are NOT included in product price" - Ab sahi likha hai: Delivery charges SEPARATE hain, likhit me confirm honge
// 3. Payment list fix - Pehle 【entity-VISA¦canonical_name=Visa】 / 【entity-MASTERCARD¦canonical_name=Mastercard】 / WESTERN UNION / BANK TRANSFER thi - Ab Terms / Checkout wali same list: PayFast - 【entity-Visa¦canonical_name=Visa】 / 【entity-Mastercard¦canonical_name=Mastercard】, 【entity-Payoneer¦canonical_name=Payoneer】, Wise / SWIFT - B2B Bulk Only, Bank Alfalah, 【entity-PayPal¦canonical_name=PayPal】 - On Request
// 4. Destination fix - Pehle "Worldwide Delivery" likha tha - Ab clear: Retail Gulf, UK, USA, Europe + B2B anywhere
// 5. Courier rule - Pehle 3 services ka zikr hi nahi tha - Ab: 3 services Economy / Standard / Express, buyer chooses - Kisi courier company ka naam nahi
// 6. Bulk Export add kiya - Pehle FOB / CIF ka zikr hi nahi tha - Ab: FOB Standard, CIF on request, Pakistan Single Window, Incoterms 2020
// 7. Damage rule fix - Pehle likha tha "KROSSFORD shall not bear it" - Ab Terms wali line: Fault confirm hua to repair / replace / refund as agreed in writing
// 8. LegalNav add kiya - Pehle is page pe LegalNav tha hi nahi
// 9. Link fix - Pehle /returns-and-refunds tha (duplicate route) - Ab canonical /returns hai
// 10. NOTE: Ye page lib/data/shipping.ts ko use NAHI karta - Ye apni alag hardcoded copy hai - Aage se Shipping badalni ho to SIRF isi file me badalna
// 11. FIX December 9, 2026 - Section 8 me "Wise / SWIFT - B2B Bulk 50+ Only" tha, jo galat tha - Ab "Wise / SWIFT - B2B Bulk Only" kiya - Terms / Privacy se match
// GOOD PARTS RAKHE HAIN: Images + Videos at each step, Before Shipment "Yes, ship it" approval, Address check, Return Address, Delays rule

export default function ShippingPolicyPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      <section className="mx-auto max-w-4xl px-6 sm:px-10 py-16 sm:py-24">
        <h1 className="text-3xl sm:text-4xl font-bold text-yellow-500 mb-4" style={{ fontFamily: "var(--font-brand)" }}>Shipping Policy</h1>
        <p className="text-xs uppercase tracking-widest text-zinc-400 mb-8">Last Updated: December 9, 2026</p>

        <LegalNav currentSlug="shipping" />

        <div className="mt-8 space-y-8 text-sm sm:text-base leading-relaxed text-zinc-300">
          <section className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">Our Promise — We Will Satisfy Our Buyers</h2>
            <p className="text-zinc-200 text-xs sm:text-sm leading-relaxed">
              We will satisfy our buyers — within KROSSFORD policy — by replacement or adjustment. We will share images and videos at each step — cutting, making, packing, shipment — so you can see your product being made. We will ship only on buyer / customer demand — after your approval.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">1. Delivery Time — 12-17 Working Days</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Estimated total: 12-17 Working Days — Crafting time: 7-10 Working Days + Delivery: 5-7 Working Days. Working Days means Monday to Saturday — Sunday and public holidays are not counted. Full tracking is provided. We will try our best to deliver as soon as possible, and aim to deliver earlier than estimated.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">2. Why Crafting Takes Time</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Every KROSSFORD bag is made only after your order. We do not keep ready-made stock. Each piece is cut, stitched, and finished by hand for you. That is why crafting takes 7-10 Working Days.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">3. How Your Order Is Made — Images + Videos at Each Step</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              We will share images and videos at each step — 1. Cutting — 2. Making — 3. Finishing — 4. Packing — 5. Shipment. You can see your product being made. If you are not satisfied at any step, tell us on WhatsApp before shipment — we will stop here and correct it. We will never want KROSSFORD&apos;s reputation to be damaged in front of an international client.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">4. Before Shipment — We Will Inform You of Everything</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Before shipment, we will inform the buyer of everything — final product video and photos, final price, delivery charges, VAT / Tax / Customs rule, delivery time, and return rule. Shipment will be done only after the buyer / customer says: &quot;Yes, ship it.&quot; If the buyer does not confirm, we will not ship — we will stop here.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">5. Delivery — 3 Services, You Choose</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              <b className="text-zinc-200">Retail / Sample / Small orders:</b> By courier — 3 services: Economy, Standard or Express, buyer chooses. We do not mention any courier company name on this site.<br />
              <b className="text-zinc-200">Retail shipping:</b> Gulf, UK, USA, Europe. B2B orders are accepted from anywhere.<br />
              <b className="text-zinc-200">Bulk / Export orders:</b> FOB Standard only at start, CIF on request. Export is handled through a licensed clearing agent / freight forwarder via Pakistan Single Window, under Incoterms 2020.<br />
              After your order is dispatched, you will receive your tracking number on WhatsApp. You can track your parcel directly on the courier website. If your parcel is stuck, message us on WhatsApp with your tracking number and we will check with the courier.
            </p>
          </section>

          <section className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">6. Our Responsibility / Your Responsibility — Please Read Carefully</h2>
            <p className="text-zinc-200 text-xs sm:text-sm leading-relaxed">
              <b className="text-white">Our responsibility:</b> To dispatch your order from Pakistan — making the product, packing it, and handing it to the courier, as confirmed in writing.<br /><br />
              <b className="text-white">Your (Customer / Buyer) responsibility:</b> To receive the parcel in your country. If any VAT / Tax / Customs Duty / Import Duty applies in your country, it shall be borne solely by you (Customer / Buyer). It is NOT included in our price. You shall pay it directly to your local courier / customs.<br /><br />
              <span className="text-amber-300">Example: KROSSFORD product price $189 = Product only. Delivery charges are separate, confirmed in writing before payment. If $20 VAT / Tax applies in your country, you shall pay that $20 — KROSSFORD shall not pay it.</span>
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">7. Shipping Cost &amp; VAT / Tax / Customs</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Delivery charges are separate — they are NOT included in the product price. Delivery charges are confirmed in writing before payment and before dispatch. Prices do NOT include any VAT / Tax / Customs Duty / Import Duty charged by your country. If your country charges any VAT / Tax / Customs, you (Customer / Buyer) shall pay it directly to your local courier / customs. We cannot control or predict your country&apos;s VAT / Tax / Customs charges. Please check your country&apos;s rules before ordering. Non-payment of VAT / Tax / Customs shall not be a reason for return or refund.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">8. Order Confirmation &amp; Dispatch</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Your order is confirmed only after payment is received and we confirm it on WhatsApp. Retail orders: 100% advance payment before crafting starts. Minimum order $99.99 for Retail orders. Wholesale orders: 50% advance to start production — 50% before dispatch. Your order will not be dispatched until full payment is received. Accepted payment methods: PayFast - Visa / Mastercard, Payoneer, Wise / SWIFT - B2B Bulk Only, Bank Alfalah, PayPal - On Request. Your payment is processed securely through trusted third-party providers — we do not store your card details.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">9. Address — Please Check Carefully</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Please send your full delivery address correctly on WhatsApp — full name, street, city, postcode, and country, plus your phone number. Before shipment, we will send the address back to you for confirmation. If the address is wrong or incomplete, the courier may delay or return your parcel. If the courier returns your parcel because of a wrong address given by you, re-shipping cost shall be borne by you. If the address was written wrongly by us, we shall bear the re-shipping cost.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">10. Return Address — Same Location From Where the Shipment Was Sent</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              The return address shall be the same location from where the shipment was sent. The return address shall be mentioned on the shipment. If a return is approved, we will also send the correct return address on WhatsApp. Do not send any return without our written confirmation on WhatsApp.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">11. Delays</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              A small delay due to crafting, customs, or courier does not qualify for a return, refund, or cancellation. If your delivery is taking longer than 17 Working Days, message us on WhatsApp and we will check your tracking with the courier and update you.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">12. Damaged On Delivery — 5 to 7 Days + Video + Photos Proof</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              If your parcel arrives damaged, contact us on WhatsApp within 5 to 7 days of delivery — 7 days is the final limit. You must send BOTH — unboxing video proof AND clear photos — plus your order details. A claim without both video and photos shall not be accepted. Do not use, wash, or alter the item. Keep the original courier packaging until your case is closed. If damage was caused by the courier, the claim will be raised with the courier. If the fault is confirmed by us, we will repair, replace or refund as agreed in writing. Full details are on our Returns and Refunds page.
            </p>
          </section>

          <section className="rounded-lg border border-yellow-500/10 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">13. Settlement by Replacement / Adjustment Only</h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Approved claims shall be settled by replacement or adjustment only, unless we agree otherwise in writing. Return and refund shall arise only if KROSSFORD ships a wrong or damaged product. When the product is made on buyer demand and approved by the buyer before shipment, no return or refund shall arise.
            </p>
          </section>

          <section className="rounded-lg border border-[#D4AF37]/40 bg-zinc-950 p-6 space-y-2">
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed"><span className="font-bold text-white">Returns:</span> Manufacturing defect / wrong product - report within 48 hours with photos / video. Transit damage - report within 5-7 days with unboxing video + clear photos. Full details: <Link href="/returns" className="underline text-[#D4AF37]">Returns</Link></p>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">Delivery charges are separate, not included in product price - confirmed in writing before payment. Details: Shipping</p>
          </section>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <Link href="/contact" className="inline-block rounded-md border border-yellow-500 px-6 py-3 text-sm font-medium text-yellow-500 hover:bg-yellow-500 hover:text-black transition">Contact Us</Link>
          <Link href="/returns" className="inline-block rounded-md border border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-300 hover:border-yellow-500 hover:text-yellow-500 transition">Returns and Refunds</Link>
        </div>
      </section>
    </main>
  );
}