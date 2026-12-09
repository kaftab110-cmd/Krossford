// IMPRESSUM - FINAL - UPDATED December 9, 2026 - lib/data/impressum.ts
// Single source for Impressum text. app/impressum/page.tsx sirf design dikhata hai.
// No fake address / registration / tax ID / person name.
// Registration / Tax details on request - never invented.
// UPDATE: Type lagaya + intro line isi file se aayegi, taake page.tsx me koi hardcoded text na rahe.

export type ImpressumSection = {
  heading: string;
  paragraphs: string[];
};

export const impressumContent: {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: ImpressumSection[];
} = {
  title: "Impressum",
  lastUpdated: "December 9, 2026",
  intro: "Legal notice for KROSSFORD - Pakistan law applies. Retail: Gulf, UK, USA, Europe. B2B orders accepted from anywhere.",
  sections: [
    {
      heading: "Governing Law — Pakistan",
      paragraphs: [
        "This website and all business dealings of KROSSFORD are governed by the laws of Pakistan. Any dispute arising from an order, product, payment, shipping or claim shall be settled under the laws of Pakistan. By ordering from KROSSFORD, the customer / buyer agrees to the laws of Pakistan.",
      ],
    },
    {
      heading: "Company Information",
      paragraphs: [
        "KROSSFORD Enterprises",
        "Punjab, Pakistan",
      ],
    },
    {
      heading: "Represented By",
      paragraphs: [
        "Founder & CEO, KROSSFORD Enterprises",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        "Phone / WhatsApp: +92303 0006759",
        "Email: hello@krossford.com",
      ],
    },
    {
      heading: "Business Registration & Tax Details",
      paragraphs: [
        "Business registration and tax details are available on request for B2B buyers, payment verification and customs / courier requirements. Please contact us on WhatsApp or Email and we will share the relevant details for your order.",
      ],
    },
    {
      heading: "Responsible for Content",
      paragraphs: [
        "Founder & CEO, KROSSFORD Enterprises",
        "Punjab, Pakistan",
      ],
    },
    {
      heading: "International Customers / Buyers — VAT / Tax — As Per Your Country Law",
      paragraphs: [
        "KROSSFORD product price is product price only. Delivery / shipment charges are separate and are confirmed in writing before payment and before dispatch.",
        "If any VAT / Tax / Customs Duty / Import Duty applies in your country, it shall be borne solely by you (Customer / Buyer) — as per the law of your own country. It is NOT included in our price. You shall pay it directly to your local courier / customs, as per your country's law.",
        "Example: KROSSFORD product price $189 = Product only. Delivery charges are confirmed separately. If $20 VAT / Tax applies in your country under your country's law, you shall pay that $20 — KROSSFORD shall not pay it.",
        "Non-payment of VAT / Tax / Customs under your country's law shall NOT be a reason for return or refund. Please check your country's VAT / Tax / Customs law before ordering.",
      ],
    },
    {
      heading: "Dispute Resolution",
      paragraphs: [
        "We will try our best to resolve any dispute by mutual discussion on WhatsApp / Email. If the dispute is not resolved, it shall be settled under the laws of Pakistan. We are not obligated to participate in dispute resolution proceedings before a consumer arbitration board in another country.",
      ],
    },
    {
      heading: "Liability for Content",
      paragraphs: [
        "As a service provider, we are responsible for our own content on these pages in accordance with the laws of Pakistan. However, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.",
      ],
    },
  ],
};