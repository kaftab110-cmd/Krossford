// lib/data/privacy.ts - FINAL - UPDATED December 9, 2026
// 1. Date update - November 12, 2026 se December 9, 2026 kiya - Terms / Impressum se match karne ke liye
// 2. Payment list fix - Terms / Checkout wali same list hai: PayFast 【entity-Visa¦canonical_name=Visa】/【entity-Mastercard¦canonical_name=Mastercard】, 【entity-Payoneer¦canonical_name=Payoneer】, Wise/SWIFT B2B Only, Bank Alfalah, 【entity-PayPal¦canonical_name=PayPal】 On Request
// 3. Region fix - Retail: Gulf, UK, USA, Europe + B2B anywhere
// 4. Courier rule - 3 services ka mention hai: Economy / Standard / Express - Kisi courier company ka naam kahin nahi likha - DHL / 【entity-FedEx¦canonical_name=FedEx】 / 【entity-UPS¦canonical_name=UPS】 ka naam Privacy me nahi hai, aur site pe kahin bhi nahi likhna
// 5. Cart / Wishlist / Cookies wali sahi line rakhi hai - localStorage (krossford_cart + krossford_wishlist) - cookies se nahi chalta
// 6. Tone same rakha - "Your Trust Is Our Craft" wala style rakha hua hai, legal wali boring language nahi ki
// 7. FIX December 9, 2026 - Payment line me "Wise / SWIFT - B2B Bulk 50+ Only" tha, jo galat tha - Ab "Wise / SWIFT - B2B Bulk Only" kiya - 50+ hataya, kyunki B2B MOQ alag se likha hua hai

export const privacyContent = {
  title: "Privacy Policy",
  lastUpdated: "December 9, 2026",
  sections: [
    {
      heading: "Your Trust Is Our Craft.",
      paragraphs: [
        "At KROSSFORD, we handcraft leather goods that last for years. We treat your privacy the same way - with care, honesty, and respect.",
        "This policy is simple: We collect only what we need to deliver your order perfectly. Nothing more. We never sell your data. Never.",
      ],
    },
    {
      heading: "1. What We Collect - And Why",
      paragraphs: [
        "We only ask for what is needed to serve you:",
      ],
      bullets: [
        "Your Name & Contact - So we can confirm your order and update you on WhatsApp / Email.",
        "Your Shipping Address - So your bag reaches you safely. Retail shipping: Gulf, UK, USA, Europe. B2B orders are accepted from anywhere.",
        "Your Order Details - Including your custom engraving or logo, so we make exactly what you asked for.",
        "For wholesale buyers, this may also include Company Name and business contact details for quotation and invoicing.",
      ],
    },
    {
      heading: "2. Your Payment Is Always Safe",
      paragraphs: [
        "When you pay, your payment details go directly to your chosen payment provider - PayFast - Visa / Mastercard (Primary), Payoneer - Payment Link (Fallback), Wise / SWIFT - B2B Bulk Only, Bank Wire Transfer - Bank Alfalah, PayPal - On Request.",
        "We never see, store, or save your card number, CVV, or bank details. Payment details are handled only by your chosen payment provider. Please never send your card number, CVV or bank password to us on WhatsApp or email.",
        "For our B2B partners, we follow a fair and transparent system: 50% Advance to start production, 50% Before Dispatch. You always know where your money is. Retail orders are 100% advance payment.",
      ],
    },
    {
      heading: "3. We Never Sell Your Data",
      paragraphs: [
        "This is our promise, in writing.",
        "Your information is shared ONLY with the people who need it to deliver your order - like your courier partner for shipping, and your payment provider for payment. No one else. Not for ads. Not for money. Never. We share only your name, address and phone number with the courier, so they can deliver to you.",
        "For delivery, we offer 3 services - Economy, Standard and Express. You choose the service that suits you. Delivery charges are confirmed in writing before payment. We do not mention any courier company name on this site.",
        "Your custom logo designs and personal engravings are 100% yours. We will never reuse or share them without your permission.",
      ],
    },
    {
      heading: "4. You Are In Control",
      paragraphs: [
        "You own your data. You can at any time:",
      ],
      bullets: [
        "Ask us what information we have about you.",
        "Ask us to correct it or delete it.",
        "Ask us to stop contacting you.",
      ],
    },
    {
      heading: "5. A Small Note On Cart, Wishlist & Cookies",
      paragraphs: [
        "Your Cart and Wishlist are saved in your own browser using local storage (krossford_cart and krossford_wishlist) - not cookies - so your cart does not disappear when you change pages. This stays on your device.",
        "We do not use analytics trackers or a cookie-consent banner in our own code. You can clear your Cart and Wishlist anytime by clearing your browser storage / site data.",
        "Our site is hosted on Vercel. Hosting infrastructure may process technical information like IP address and browser information as part of standard web delivery.",
      ],
    },
    {
      heading: "Our Commitment",
      paragraphs: [
        "100% Genuine Leather - Leather Type Confirmed In Writing (Cow / Buffalo / Sheep / Goat / Camel) | Sample Before Bulk | Custom Logo Available",
        "If you ever feel your privacy was not respected, tell us directly. We will fix it. Because for KROSSFORD, a customer / buyer is not an order number - you are part of our story.",
        "Questions? hello@krossford.com - A real person will reply within 48 hours, not a robot.",
      ],
    },
  ],
};