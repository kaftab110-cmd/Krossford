import LegalNav from "@/components/LegalNav";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum | KROSSFORD",
  description: "Legal notice / Impressum for Krossford - Pakistan law applies. International customers pay VAT / Tax as per their own country law.",
};

// IMPRESSUM - FINAL - CHECKED December 9, 2026 - app/impressum/page.tsx
// AUDIT RESULT: Ye file SAHI hai - Isme koi badi galti nahi hai
// - No fake address / registration / tax ID / person name invented - Sahi hai
// - Company: KROSSFORD Enterprises, Punjab, Pakistan - Sahi hai
// - Represented by: Founder & CEO - Naam invent nahi kiya - Sahi hai
// - Contact: hello@krossford.com / +92303 0006759 - Sahi hai
// - Governing Law: Pakistan - Sahi hai
// - Delivery charges separate - Terms se match - Sahi hai
// - Courier company ka naam kahin nahi - Sahi hai
// 2 CHOTI FIXES:
// 1. Last Updated date missing thi - Ab "Last Updated: December 9, 2026" add kiya - Terms / Privacy / Shipping / Returns se match
// 2. LegalNav neeche tha - Baqi legal pages me upar hota hai - Ab upar kar diya, taake sab pages ek jaisi lagen
// 3. Main pe bg-black + text-white + min-h-screen add kiya - Baqi legal pages jaisa dark theme

// NOTE: No fake legal data added here.
// Company name, region and contact below are the public business details already used across krossford.com.
// Registration / Tax details are shared on request for B2B verification - never invented, never shown as "coming soon" brackets.
const COMPANY_NAME = "KROSSFORD Enterprises";
const COMPANY_ADDRESS = "Punjab, Pakistan";
const CONTACT_EMAIL = "hello@krossford.com";
const CONTACT_PHONE = "+92303 0006759";

export default function ImpressumPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      <div className="mx-auto max-w-4xl px-6 py-16 text-gray-200">
        <h1 className="text-3xl font-bold text-white">Impressum</h1>
        <p className="mt-2 text-xs uppercase tracking-widest text-zinc-400">Last Updated: December 9, 2026</p>
        <p className="mt-2 text-sm text-gray-500">
          Legal notice for KROSSFORD - Pakistan law applies. Retail: Gulf, UK, USA, Europe. B2B orders accepted from anywhere.
        </p>

        <div className="mt-8">
          <LegalNav currentSlug="impressum" />
        </div>

        <section className="mt-10 space-y-2 rounded-lg border border-amber-400/40 bg-amber-400/10 p-6">
          <h2 className="text-xl font-semibold text-white">Governing Law — Pakistan</h2>
          <p className="text-sm text-zinc-300">
            This website and all business dealings of KROSSFORD are governed by the laws of Pakistan. Any dispute arising from an order, product, payment, shipping or claim shall be settled under the laws of Pakistan. By ordering from KROSSFORD, the customer / buyer agrees to the laws of Pakistan.
          </p>
        </section>

        <section className="mt-10 space-y-2">
          <h2 className="text-xl font-semibold text-white">Company Information</h2>
          <p>
            {COMPANY_NAME}
            <br />
            {COMPANY_ADDRESS}
          </p>
        </section>

        <section className="mt-10 space-y-2">
          <h2 className="text-xl font-semibold text-white">Represented By</h2>
          <p>Founder &amp; CEO, {COMPANY_NAME}</p>
        </section>

        <section className="mt-10 space-y-2">
          <h2 className="text-xl font-semibold text-white">Contact</h2>
          <p>
            Phone / WhatsApp: {CONTACT_PHONE}
            <br />
            Email:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:text-white">
              {CONTACT_EMAIL}
            </a>
          </p>
        </section>

        <section className="mt-10 space-y-2">
          <h2 className="text-xl font-semibold text-white">Business Registration &amp; Tax Details</h2>
          <p className="text-sm text-zinc-300">
            Business registration and tax details are available on request for B2B buyers, payment verification and customs / courier requirements. Please contact us on WhatsApp or Email and we will share the relevant details for your order.
          </p>
        </section>

        <section className="mt-10 space-y-2">
          <h2 className="text-xl font-semibold text-white">
            Responsible for Content
          </h2>
          <p>
            Founder &amp; CEO, {COMPANY_NAME}
            <br />
            {COMPANY_ADDRESS}
          </p>
        </section>

        <section className="mt-10 space-y-2 rounded-lg border border-amber-400/40 bg-amber-400/10 p-6">
          <h2 className="text-xl font-semibold text-white">
            International Customers / Buyers — VAT / Tax — As Per Your Country Law
          </h2>
          <p className="text-sm text-zinc-300">
            KROSSFORD product price is product price only. Delivery / shipment charges are separate and are confirmed in writing before payment and before dispatch.<br /><br />
            If any VAT / Tax / Customs Duty / Import Duty applies in your country, it shall be borne solely by you (Customer / Buyer) — as per the law of your own country. It is NOT included in our price. You shall pay it directly to your local courier / customs, as per your country&apos;s law.<br /><br />
            Example: KROSSFORD product price $189 = Product only. Delivery charges are confirmed separately. If $20 VAT / Tax applies in your country under your country&apos;s law, you shall pay that $20 — KROSSFORD shall not pay it.<br /><br />
            Non-payment of VAT / Tax / Customs under your country&apos;s law shall NOT be a reason for return or refund. Please check your country&apos;s VAT / Tax / Customs law before ordering.
          </p>
        </section>

        <section className="mt-10 space-y-2">
          <h2 className="text-xl font-semibold text-white">
            Dispute Resolution
          </h2>
          <p>
            We will try our best to resolve any dispute by mutual discussion on WhatsApp / Email. If the dispute is not resolved, it shall be settled under the laws of Pakistan. We are not obligated to participate in dispute resolution proceedings before a consumer arbitration board in another country.
          </p>
        </section>

        <section className="mt-10 space-y-2">
          <h2 className="text-xl font-semibold text-white">Liability for Content</h2>
          <p>
            As a service provider, we are responsible for our own content on
            these pages in accordance with the laws of Pakistan. However, we are not
            obligated to monitor transmitted or stored third-party information
            or to investigate circumstances that indicate illegal activity.
          </p>
        </section>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <Link href="/contact" className="inline-block rounded-md border border-yellow-500 px-6 py-3 text-sm font-medium text-yellow-500 hover:bg-yellow-500 hover:text-black transition">Contact Us</Link>
          <Link href="/terms" className="inline-block rounded-md border border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-300 hover:border-yellow-500 hover:text-yellow-500 transition">Terms &amp; Conditions</Link>
        </div>
      </div>
    </main>
  );
}
