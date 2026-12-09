// lib/data/shipping.ts - FINAL - UPDATED December 9, 2026
// 1. Date update - November 12, 2026 se December 9, 2026 - Terms / Privacy / Impressum se match karne ke liye
// 2. Courier rule - Pehle 2 jagah "Ships via DHL Express" likha tha - Ab 3 services: Economy / Standard / Express - Kisi courier company ka naam kahin nahi - DHL / FedEx / UPS ka naam nahi likhna
// 3. Location rule - Pehle "Karachi Port / Dry Port close to our facility" likha tha - Customer-facing me city / port ka naam nahi - Ab sirf "Pakistan" likha hai
// 4. Destination fix - Pehle vague "selected destinations" likha tha - Ab clear: Retail Gulf, UK, USA, Europe + B2B anywhere
// 5. Shipping charges fix - Delivery charges alag hain, product price me included nahi - Likhkit me confirm honge
// NOTE: Ye file app/shipping wali file se match karti hai - Dono me ek hi Shipping Policy honi chahiye

export const shippingContent = {
  title: "Shipping Policy",
  lastUpdated: "December 9, 2026",
  sections: [
    {
      heading: "Processing Time",
      paragraphs: [
        "Retail Orders (1 Piece): Estimated Total: 12-17 Working Days - Crafting 7-10 Working Days + Delivery 5-7 Working Days. Working Days means Monday to Saturday.",
        "Wholesale Orders: Estimated Bulk Production: 30-45 Working Days after Order Confirmation (Sample Approved). Exact production time depends on quantity, leather type, material, and design, and is confirmed in the agreement before you confirm the order.",
        "Actual processing estimates will be communicated before order confirmation or production commencement.",
      ],
    },
    {
      heading: "Shipping Destinations",
      paragraphs: [
        "Retail shipping: Gulf, UK, USA, Europe.",
        "B2B / Wholesale orders are accepted from anywhere, subject to shipping availability and legal requirements being confirmed in writing before dispatch.",
        "We do not promise delivery to every country, and we do not list specific countries as approved destinations without verified evidence.",
      ],
    },
    {
      heading: "Estimated Delivery Times",
      paragraphs: [
        "Retail Estimated Total: 12-17 Working Days - Crafting 7-10 Working Days + Delivery 5-7 Working Days. Working Days means Monday to Saturday.",
        "We will try our best to deliver as soon as possible, even before this time.",
        "Delivery estimates depend on the destination, courier service, processing time, and customs procedures.",
        "Delivery dates are estimates and are not guaranteed unless explicitly agreed in writing for a specific transaction.",
      ],
    },
    {
      heading: "Shipping Costs",
      paragraphs: [
        "Shipping costs are calculated according to the following factors:",
        "• Destination.",
        "• Shipment weight and dimensions.",
        "• Delivery method.",
        "• Packaging requirements.",
        "• Insurance, where applicable.",
        "• Remote-area surcharges and other known logistical costs.",
        "Delivery charges are separate - they are NOT included in the product price. Customers (Retail) and buyers (Wholesale) must receive the applicable shipping quotation and known additional charges before order confirmation or final payment. We do not promise that every possible future charge can be predicted in advance.",
        "Shipment Charges are paid by the Buyer - Freight + Insurance + Customs Clearance + Duty in your country are Buyer's responsibility, unless a different term is confirmed in writing in your Quotation / Agreement.",
      ],
    },
    {
      heading: "Bulk Export - FOB / CIF (Incoterms 2020)",
      paragraphs: [
        "Like other Pakistani exporters, bulk goods are first checked against your approved sample, then packed in export cartons.",
        "Customs clearance and container stuffing are done in Pakistan, where the container is sealed. The sealed container then moves to the port in Pakistan without reopening, for loading onto the vessel.",
        "FOB (Standard): Our responsibility is up to loading onto the vessel at the port in Pakistan. After loading, Buyer is responsible for Sea Freight, Marine Insurance, Import Clearance, Duties, and Taxes at your port.",
        "CIF Your Port (on request): We also arrange Sea Freight and Marine Insurance to your port. Risk still transfers to the Buyer once goods are loaded on board at origin. Import Clearance, Duties, and Taxes at your port remain the Buyer's responsibility.",
        "DDP is not offered because we cannot confirm Duty and Tax in your country in advance.",
      ],
    },
    {
      heading: "Customs, Import Duties and Taxes",
      paragraphs: [
        "International shipments may be subject to customs duties, import taxes, clearance fees, and other destination-related charges.",
        "Responsibility for these charges must follow applicable law and the delivery arrangement agreed with the customer (Retail) / buyer (Wholesale). We do not state that buyers are always responsible for every tax, nor do we attempt to exclude KROSSFORD's own statutory tax obligations.",
        "Buyer should check Duty / Tax with their own Customs before order. We do not guarantee Duty exemption.",
      ],
    },
    {
      heading: "Tracking and Delivery Updates",
      paragraphs: [
        "Retail / Sample / Small orders: By courier - 3 services: Economy, Standard or Express, buyer chooses. Tracking Provided. We do not mention any courier company name on this site.",
        "Tracking details will be shared when provided by the selected courier.",
        "KROSSFORD will communicate material shipment updates and provide reasonable tracking assistance to customers and buyers.",
        "For any tracking help, WhatsApp us: +92303 0006759",
      ],
    },
    {
      heading: "Delays and Delivery Issues",
      paragraphs: [
        "Customs inspections, courier disruptions, incorrect addresses, and unforeseen circumstances can affect estimated delivery times.",
        "KROSSFORD will communicate known delays and assist with reasonable resolution efforts.",
        "Nothing in this policy excludes or limits KROSSFORD's responsibilities under applicable law, including responsibilities arising from errors attributable to KROSSFORD.",
      ],
    },
    {
      heading: "Unavailable Destinations and Failed Delivery",
      paragraphs: [
        "KROSSFORD may decline an order before dispatch if shipping availability, legal requirements, or reasonable shipping costs cannot be confirmed.",
        "Failed delivery, refused shipments, and unpaid destination charges must be handled according to agreed order terms and applicable law. We do not declare all failed deliveries automatically non-refundable.",
      ],
    },
    {
      heading: "Retail + Wholesale Shipments",
      paragraphs: [
        "Retail (1 Piece): By courier - 3 services: Economy, Standard or Express, buyer chooses. Retail: 100% Advance Payment. Minimum order $99.99 for Retail orders.",
        "Wholesale: Production timelines, packaging, shipping costs, insurance, customs responsibilities, and delivery arrangements will be confirmed in a written quotation or purchase order before accepting business orders.",
        "Wholesale Payment: 50% Advance - 50% Before Dispatch.",
        "Commercial terms may vary according to the specific wholesale or bulk order.",
        "Final terms are those confirmed in writing in your Quotation / Agreement. If there is any difference between this Policy and your Agreement, your Agreement will apply.",
      ],
    },
  ],
};
