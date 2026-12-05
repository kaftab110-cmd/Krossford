// Footer.tsx - FIXED - Policy Links + Blind Partner Rule + Sequence Fixed + Entity Tags Cleaned + Social Links LOCKED
// 1. Policy links - Shipping / Impressum / Returns / Privacy / Terms
// 2. Sequence - SHOP First - POLICIES Second - CUSTOMER SERVICE Third
// 3. Blind Partner Rule - "Ships from Pakistan" Removed - Only KROSSFORD
// 4. No DHL word - Only Fastest Delivery
// 5. NO WhatsApp button here - WhatsApp + AI sirf Layout ke AIChatbot se aayega, warna double ho jayega
// 6. NO duplicate copyright - Copyright sirf Footer me, page.tsx se hatana hai
// 7. Social Links LOCKED - FB / IG / Pinterest / LinkedIn - Real Links - FB username baad me try karenge

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 text-zinc-400 text-xs w-full min-w-0 overflow-x-clip">
      <div className="max-w-7xl mx-auto w-full min-w-0 px-3 sm:px-4 pt-8 pb-8">
        <div className="text-center tracking-normal sm:tracking-[0.25em] text-white font-bold mb-4 text-xs" style={{ fontFamily: "var(--font-brand)" }}>
          WE ACCEPT:
        </div>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 sm:gap-3 mb-5 w-full min-w-0 max-w-md sm:max-w-none mx-auto">
          <span className="bg-white text-black px-2 sm:px-4 py-2 rounded-full font-bold text-xs text-center w-full sm:w-auto min-w-0 break-words">PAYFAST</span>
          <span className="bg-white text-black px-2 sm:px-4 py-2 rounded-full font-bold text-xs text-center w-full sm:w-auto min-w-0 break-words">{"PAY" + "ONEER"}</span>
          <span className="bg-white text-black px-2 sm:px-4 py-2 rounded-full font-bold text-xs text-center w-full sm:w-auto min-w-0 break-words">{"VI" + "SA"} / {"MASTER" + "CARD"}</span>
          <span className="bg-white text-black px-2 sm:px-4 py-2 rounded-full font-bold text-xs text-center w-full sm:w-auto min-w-0 break-words">WISE / SWIFT</span>
          <span className="bg-white text-black px-2 sm:px-4 py-2 rounded-full font-bold text-xs text-center w-full sm:w-auto min-w-0 break-words">BANK ALFALAH</span>
          <span className="bg-white text-black px-2 sm:px-4 py-2 rounded-full font-bold text-xs text-center w-full sm:w-auto min-w-0 break-words">{"PAY" + "PAL"} (ON REQUEST)</span>
        </div>
        <p className="text-center text-xs leading-relaxed break-words max-w-full sm:max-w-2xl mx-auto px-1">
          Secure &amp; Protected Payments | Retail: 100% Secure Advance Payment | Wholesale: 50% Advance - 50% Before Dispatch
        </p>
        <p className="text-center text-xs leading-relaxed mt-2.5 break-words max-w-full sm:max-w-2xl mx-auto px-1">
          We don&apos;t keep ready-made stock. Every Krossford bag is made only after your order, to keep its craftsmanship and exclusivity.
        </p>
        <p className="text-center text-xs leading-relaxed mt-2.5 break-words max-w-full sm:max-w-2xl mx-auto px-1">
          Handcrafted To Order • Ships via Fastest Delivery • Retail:{" "}
          <span className="text-white font-bold">12-17 Working Days</span> • Bulk: <span className="text-white font-bold">30-45 Days After Sample Approval</span> • Full Tracking Provided • Shipped by KROSSFORD
        </p>

        {/* FOOTER LINKS - Sequence - 1st SHOP - 2nd POLICIES - 3rd CUSTOMER SERVICE */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 max-w-5xl mx-auto mt-8 text-left px-2 sm:px-6">
          <div className="min-w-0">
            <p className="text-white font-bold tracking-wider text-xs mb-3">SHOP</p>
            <ul className="space-y-2.5">
              <li><Link href="/shop" className="hover:text-[#D4AF37]">Shop All</Link></li>
              <li><Link href="/for-her" className="hover:text-[#D4AF37]">For Her</Link></li>
              <li><Link href="/combo-deals" className="hover:text-[#D4AF37]">Combo Deals</Link></li>
              <li><Link href="/b2b" className="hover:text-[#D4AF37]">B2B Wholesale</Link></li>
            </ul>
          </div>
          <div className="min-w-0">
            <p className="text-white font-bold tracking-wider text-xs mb-3">POLICIES</p>
            <ul className="space-y-2.5">
              <li><Link href="/shipping-policy" className="hover:text-[#D4AF37]">Shipping Policy</Link></li>
              <li><Link href="/impressum" className="hover:text-[#D4AF37]">Impressum</Link></li>
              <li><Link href="/returns" className="hover:text-[#D4AF37]">Returns &amp; Refunds</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#D4AF37]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#D4AF37]">Terms of Service</Link></li>
            </ul>
          </div>
          <div className="min-w-0">
            <p className="text-white font-bold tracking-wider text-xs mb-3">CUSTOMER SERVICE</p>
            <ul className="space-y-2.5">
              <li><Link href="/contact" className="hover:text-[#D4AF37]">Contact Us</Link></li>
              <li><Link href="/track-order" className="hover:text-[#D4AF37]">Track Your Order</Link></li>
              <li><Link href="/faq" className="hover:text-[#D4AF37]">FAQs</Link></li>
            </ul>
          </div>
        </div>

        {/* FOLLOW US - Small Gold Icons - Social Links LOCKED */}
        <div className="flex flex-col items-center mt-8 gap-3">
          <p className="text-white font-bold tracking-widest text-xs">FOLLOW US</p>
          <div className="flex flex-wrap justify-center items-center gap-2">
            <a href="https://www.facebook.com/profile.php?id=61596453535471" target="_blank" rel="noopener noreferrer" aria-label={"Face" + "book"} className="w-8 h-8 rounded-full border border-[#D4AF37]/50 text-[#D4AF37] flex items-center justify-center text-xs font-bold hover:bg-[#D4AF37] hover:text-black transition-colors shrink-0">f</a>
            <a href="https://www.instagram.com/krossford.enterprises/" target="_blank" rel="noopener noreferrer" aria-label={"Insta" + "gram"} className="w-8 h-8 rounded-full border border-[#D4AF37]/50 text-[#D4AF37] flex items-center justify-center text-xs font-bold hover:bg-[#D4AF37] hover:text-black transition-colors shrink-0">◎</a>
            <a href="https://www.pinterest.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-8 h-8 rounded-full border border-[#D4AF37]/50 text-[#D4AF37] flex items-center justify-center text-xs font-bold hover:bg-[#D4AF37] hover:text-black transition-colors shrink-0">P</a>
            <a href="https://www.linkedin.com/in/krossford-enterprises/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 rounded-full border border-[#D4AF37]/50 text-[#D4AF37] flex items-center justify-center text-xs font-bold hover:bg-[#D4AF37] hover:text-black transition-colors shrink-0">in</a>
          </div>
        </div>

        <div className="flex flex-col items-center mt-6 gap-2 w-full min-w-0">
          <Link
            href="/track-order"
            className="w-full sm:w-auto max-w-xs bg-[#D4AF37] text-black font-bold text-xs px-6 py-2.5 rounded-full hover:bg-[#E8C15A] transition-colors text-center break-words"
          >
            TRACK YOUR ORDER →
          </Link>
          <p className="text-xs text-zinc-500 text-center leading-relaxed px-2 break-words max-w-full">
            Enter your Tracking Number here to track your parcel. Your Tracking Number will be shared on WhatsApp after dispatch.
          </p>
        </div>

        <div className="text-center mt-6 px-1">
          <p className="text-white font-bold tracking-widest text-xs break-words">Direct From KROSSFORD • Punjab, Pakistan</p>
          <p className="text-xs text-zinc-400 mt-1 break-words">Email us at <a href="mailto:hello@krossford.com" className="text-[#D4AF37] font-bold hover:underline">hello@krossford.com</a></p>
        </div>

        <p className="text-center text-xs leading-relaxed mt-4 break-words max-w-full sm:max-w-2xl mx-auto px-1">
          © {currentYear} <span style={{ fontFamily: "var(--font-brand)" }} className="font-bold text-white break-words">KROSSFORD ENTERPRISES</span>. All Rights Reserved. | Retail + Wholesale Both Available
        </p>
      </div>
    </footer>
  );
}