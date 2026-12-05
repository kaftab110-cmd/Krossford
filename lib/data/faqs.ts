export const faqs = [
  {
    question: "How do I get pricing for a product?",
    answer:
      "Krossford operates on an enquiry-based model. Simply contact us through the Contact Us page and we'll provide pricing, availability, and any additional details.",
  },
  {
    question: "How should I care for my leather product?",
    answer:
      "Keep your leather item clean and dry, avoid prolonged exposure to moisture and direct sunlight, and use a quality leather conditioner periodically to maintain its finish.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Delivery times vary by destination and product availability. Estimated shipping timelines will be shared when your enquiry is confirmed.",
  },
  {
    question: "Do you offer custom or made-to-order pieces?",
    answer:
      "Yes. We can discuss custom sizes, finishes, and selected design modifications during the enquiry process, subject to availability.",
  },
  {
    question: "What is your return policy?",
    answer:
      "Returns are generally accepted for eligible items within the specified return window. Custom or made-to-order products may not be eligible. Full details will be provided before purchase.",
  },
  {
    question: "How do I choose the correct size?",
    answer:
      "Please refer to our sizing guidance or contact our team with your measurements. We'll help you select the best fit before your order is confirmed.",
  },
  {
    question: "What type of leather do you use?",
    answer:
      "Our collections feature carefully selected premium leathers, including full-grain and vegetable-tanned options, chosen for their durability and character.",
  },
  {
    question: "What does a Wholesale Quotation include?",
    answer:
      "Every Wholesale Quotation is in writing and includes: Product, Hide Type (Cow / Buffalo / Sheep / Goat / Camel), Material, Colour, Size, Quantity (Style-wise + Colour-wise), Unit Price and Total Price, Price Term - FOB Port of Loading (Punjab, Pakistan) or CIF Your Port (Incoterms 2020), Payment Terms, Production Time, Packing Details, and Validity. FOB Price includes: Product Cost + Transport to Port + Export Packing + Port Charges + Export Clearance + Loading onto the Vessel. CIF Price includes: FOB Price + Sea Freight to Your Port + Marine Insurance. CIF Price is always higher than FOB Price because it includes Freight and Insurance. Quotation Validity is 30 days. After 30 days, price is revised as per leather, currency, and freight rates. We do not start any bulk order on verbal discussion alone - everything is confirmed in writing first.",
  },
  {
    question: "How are bulk orders shipped? What is FOB?",
    answer:
      "Our standard term for bulk sea shipments is FOB Port of Loading (Incoterms 2020). Our responsibility is up to Punjab, Pakistan: Production, Export Packing, Export Clearance, and Loading your goods onto the vessel at Karachi Port. After loading, the Buyer is responsible for: Sea Freight, Marine Insurance, Import Clearance, Duties, and Taxes at your port. CIF to your destination port is available on request for established buyers - in CIF we also arrange Sea Freight and Marine Insurance, but Import Clearance, Duties, and Taxes at your port remain the Buyer's responsibility. DDP is not offered because we cannot confirm Duty and Tax in your country in advance. Buyer should check Duty / Tax with their own Customs before order. We do not guarantee Duty exemption.",
  },
  {
    question: "How does export clearance work for bulk orders?",
    answer:
      "Like other Pakistani exporters, bulk goods are first checked against your approved sample, then packed in export cartons. Customs clearance and container stuffing are done at the Dry Port close to our facility, where the container is sealed. The sealed container then moves to Karachi Port without reopening, for loading onto the vessel. Sample takes 7-10 Days. Bulk Production takes 30-45 days after Sample Approval. Final inspection and packing takes 2-3 days.",
  },
  {
    question: "How are small orders and samples shipped?",
    answer:
      "You can choose Courier or Air Cargo. Courier takes an estimated 3-7 days door-to-door from Punjab, Pakistan to US, Europe, and Australia. Air Cargo takes an estimated 7-10 days. Shipment Charges are paid by the Buyer - Freight + Insurance + Customs Clearance + Duty in your country are Buyer's responsibility. If you have your own freight forwarder, we will hand over the goods to your forwarder. We confirm the shipping method and who pays what in writing before dispatch, so there is no dispute later.",
  },
  {
    question: "Do you accept PayPal?",
    answer:
      "PayPal (On Request): PayPal is not directly available in Pakistan. If you prefer PayPal, please contact us on WhatsApp / Email before payment. Payment will be processed via our authorized payment partner, and your order confirmation + invoice will be issued by KROSSFORD Enterprises. Please do not send payment without confirming with us first.",
  },
] as const;

// FAQ page imports these two names - isliye yahan se export karna zaroori hai
export const customerFaqs = [
  ...faqs.slice(0, 7),
  faqs[faqs.length - 1],
] as unknown as { question: string; answer: string }[];

export const buyerFaqs = [
  ...faqs.slice(7),
] as unknown as { question: string; answer: string }[];