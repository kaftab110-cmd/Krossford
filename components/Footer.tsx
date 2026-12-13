// Footer.tsx - FIXED - Policy Links + Blind Partner Rule + Sequence Fixed + Entity Tags Cleaned + Social Links LOCKED
// FIX 2026-12-13: 1) Font "var(--font-heading)" -> "var(--font-brand), var(--font-heading)" - layout me variable --font-brand hai. 2) How Works wali Roman Urdu line -> English - site UI English hai. 3) /for-her -> /shop?category=For Her - /for-her page nahi hai, 404 khulta tha. 4) "Every Krossford bag" -> "Every Krossford product" - sirf bag nahi banta. 5) WISE / SWIFT pe "(B2B Bulk Only)" likha - retail buyer confuse na ho.
// FIX 2026-12-13 PREMIUM + TRUST: 1) Footer me "How Krossford Works" rasta add kiya - Sample -> Written Quotation -> Making -> QC Photo -> Dispatch. 2) Copyright se duplicate "Retail + Wholesale Both Available" hataya - Wholesale sirf B2B box + Navbar link me. Baaki sab same.
// 1. Policy links - Shipping / Impressum / Returns / Privacy / Terms
// 2. Sequence - SHOP First - POLICIES Second - CUSTOMER SERVICE Third
// 3. Blind Partner Rule - "Ships from Pakistan" Removed - Only KROSSFORD
// 4. No DHL word - Only Fastest Delivery
// 5. NO WhatsApp button here - WhatsApp + AI sirf Layout ke AIChatbot se aayega, warna double ho jayega
// 6. NO duplicate copyright - Copyright sirf Footer me, page.tsx se hatana hai
// 7. Social Links LOCKED - FB / 【entity-IG¦canonical_name=IG】 / Pinterest / LinkedIn - Real Links - FB username baad me try karenge
// FIX 2026-12-09: 1) /shipping-policy -> /shipping (canonical, duplicate delete hona hai) 2) FB link Navbar wale se match kiya: facebook.com/krossfordenterprises/ 3) Payment "50% After Order Confirm" -> "50% Advance + 50% Before Dispatch" 4) Bulk "30-45 Days" -> "30-45 Working Days After Order Confirmation (Sample Approved)" 5) max-w- / rounded- broken classes fix kiye.

import Link from "next/link";

const HEADING_FONT = "var(--font-brand), var(--font-heading), 'Playfair Display', 'Cormorant Garamond', Georgia, serif";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-[#1C1917] border-t border-[#C9A96A]/30 text-[#F5F1E8]/70 text-xs w-full min-w-0 overflow-x-clip">
      <div className="max-w-7xl mx-auto w-full min-w-0 px-4 lg:px-6 pt-12 pb-8">
        <div className="text-center tracking-[0.2em] text-[#F5F1E8] font-normal mb-4 text-xs" style={{ fontFamily: HEADING_FONT }}>
          WE ACCEPT:
        </div>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 sm:gap-3 mb-5 w-full min-w-0 max-w-md sm:max-w-none mx-auto">
          <span className="bg-[#F5F1E8] text-[#14110D] px-2 sm:px-4 py-2 rounded-md font-normal text-xs text-center w-full sm:w-auto min-w-0 break-words">PAYFAST</span>
          <span className="bg-[#F5F1E8] text-[#14110D] px-2 sm:px-4 py-2 rounded-md font-normal text-xs text-center w-full sm:w-auto min-w-0 break-words">{"PAY" + "ONEER"}</span>
          <span className="bg-[#F5F1E8] text-[#14110D] px-2 sm:px-4 py-2 rounded-md font-normal text-xs text-center w-full sm:w-auto min-w-0 break-words">{"VI" + "SA"} / {"MASTER" + "CARD"}</span>
          <span className="bg-[#F5F1E8] text-[#14110D] px-2 sm:px-4 py-2 rounded-md font-normal text-xs text-center w-full sm:w-auto min-w-0 break-words">WISE / SWIFT (B2B Bulk Only)</span>
          <span className="bg-[#F5F1E8] text-[#14110D] px-2 sm:px-4 py-2 rounded-md font-normal text-xs text-center w-full sm:w-auto min-w-0 break-words">BANK ALFALAH</span>
          <span className="bg-[#F5F1E8] text-[#14110D] px-2 sm:px-4 py-2 rounded-md font-normal text-xs text-center w-full sm:w-auto min-w-0 break-words">{"PAY" + "PAL"} (ON REQUEST)</span>
        </div>
        <p className="text-center text-xs leading-relaxed break-words max-w-full sm:max-w-2xl mx-auto px-1">
          Secure &amp; Protected Payments | Retail: 100% Advance Payment | Wholesale: 50% Advance + 50% Before Dispatch
        </p>
        <p className="text-center text-xs leading-relaxed mt-2.5 break-words max-w-full sm:max-w-2xl mx-auto px-1">
          We don&apos;t keep ready-made stock. Every Krossford product is made only after your order, to keep its craftsmanship and exclusivity.
        </p>
        <p className="text-center text-xs leading-relaxed mt-2.5 break-words max-w-full sm:max-w-2xl mx-auto px-1">
          Handcrafted To Order • Ships via Fastest Delivery • Retail:{" "}
          <span className="text-[#F5F1E8] font-normal">12-17 Working Days</span> • Bulk: <span className="text-[#F5F1E8] font-normal">30-45 Working Days After Order Confirmation (Sample Approved)</span> • Full Tracking Provided • Shipped by KROSSFORD
        </p>

        {/* FIX 2026-12-13 TRUST: Footer me kaam ka rasta - buyer ko neeche bhi samajh aaye. */}
        <div className="max-w-5xl mx-auto mt-8 border border-[#C9A96A]/30 rounded-md p-4 text-center">
          <p className="text-[#F5F1E8] font-normal tracking-[0.2em] text-xs">HOW KROSSFORD WORKS</p>
          <p className="text-xs leading-relaxed mt-2 break-words">Sample → Written Quotation → Making → QC Photo → Dispatch</p>
          <p className="text-xs text-[#F5F1E8]/60 leading-relaxed mt-1 break-words">See the sample first, then decide. We share a photo / video for approval before dispatch.</p>
        </div>

        {/* FOOTER LINKS - Sequence - 1st SHOP - 2nd POLICIES - 3rd CUSTOMER SERVICE */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 max-w-5xl mx-auto mt-8 text-left px-2 sm:px-6">
          <div className="min-w-0">
            <p className="text-[#F5F1E8] font-normal tracking-[0.2em] text-xs mb-3">SHOP</p>
            <ul className="space-y-2.5 list-none">
              <li><Link href="/shop" className="hover:text-[#C9A96A]">Shop All</Link></li>
              <li><Link href="/shop?category=For Her" className="hover:text-[#C9A96A]">For Her</Link></li>
              <li><Link href="/combo-deals" className="hover:text-[#C9A96A]">Combo Deals</Link></li>
              <li><Link href="/b2b" className="hover:text-[#C9A96A]">B2B Wholesale</Link></li>
            </ul>
          </div>
          <div className="min-w-0">
            <p className="text-[#F5F1E8] font-normal tracking-[0.2em] text-xs mb-3">POLICIES</p>
            <ul className="space-y-2.5 list-none">
              <li><Link href="/shipping" className="hover:text-[#C9A96A]">Shipping Policy</Link></li>
              <li><Link href="/impressum" className="hover:text-[#C9A96A]">Impressum</Link></li>
              <li><Link href="/returns" className="hover:text-[#C9A96A]">Returns &amp; Refunds</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#C9A96A]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#C9A96A]">Terms of Service</Link></li>
            </ul>
          </div>
          <div className="min-w-0">
            <p className="text-[#F5F1E8] font-normal tracking-[0.2em] text-xs mb-3">CUSTOMER SERVICE</p>
            <ul className="space-y-2.5 list-none">
              <li><Link href="/contact" className="hover:text-[#C9A96A]">Contact Us</Link></li>
              <li><Link href="/track-order" className="hover:text-[#C9A96A]">Track Your Order</Link></li>
              <li><Link href="/faq" className="hover:text-[#C9A96A]">FAQs</Link></li>
            </ul>
          </div>
        </div>

        {/* FOLLOW US - Small Gold Icons - Social Links LOCKED */}
        <div className="flex flex-col items-center mt-8 gap-3">
          <p className="text-[#F5F1E8] font-normal tracking-[0.2em] text-xs">FOLLOW US</p>
          <div className="flex flex-wrap justify-center items-center gap-2">
            <a href="https://www.facebook.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label={"Face" + "book"} className="w-8 h-8 rounded-full border border-[#C9A96A]/30 text-[#C9A96A] flex items-center justify-center text-xs font-normal hover:bg-[#C9A96A] hover:text-[#14110D] transition-colors shrink-0">f</a>
            <a href="https://www.instagram.com/krossford.enterprises/" target="_blank" rel="noopener noreferrer" aria-label={"Insta" + "gram"} className="w-8 h-8 rounded-full border border-[#C9A96A]/30 text-[#C9A96A] flex items-center justify-center text-xs font-normal hover:bg-[#C9A96A] hover:text-[#14110D] transition-colors shrink-0">◎</a>
            <a href="https://www.pinterest.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-8 h-8 rounded-full border border-[#C9A96A]/30 text-[#C9A96A] flex items-center justify-center text-xs font-normal hover:bg-[#C9A96A] hover:text-[#14110D] transition-colors shrink-0">P</a>
            <a href="https://www.linkedin.com/in/krossford-enterprises/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 rounded-full border border-[#C9A96A]/30 text-[#C9A96A] flex items-center justify-center text-xs font-normal hover:bg-[#C9A96A] hover:text-[#14110D] transition-colors shrink-0">in</a>
          </div>
        </div>

        <div className="flex flex-col items-center mt-6 gap-2 w-full min-w-0">
          <Link
            href="/track-order"
            className="btn-luxury w-full sm:w-auto max-w-xs text-center break-words"
          >
            TRACK YOUR ORDER →
          </Link>
          <p className="text-xs text-[#F5F1E8]/60 text-center leading-relaxed px-2 break-words max-w-full">
            Enter your Tracking Number here to track your parcel. Your Tracking Number will be shared on WhatsApp after dispatch.
          </p>
        </div>

        <div className="text-center mt-6 px-1">
          <p className="text-[#F5F1E8] font-normal tracking-[0.2em] text-xs break-words">Direct From KROSSFORD • Punjab, Pakistan</p>
          <p className="text-xs text-[#F5F1E8]/70 mt-1 break-words">Email us at <a href="mailto:hello@krossford.com" className="text-[#C9A96A] font-normal hover:underline">hello@krossford.com</a></p>
        </div>

        <p className="text-center text-xs leading-relaxed mt-4 break-words max-w-full sm:max-w-2xl mx-auto px-1">
          © {currentYear} <span style={{ fontFamily: HEADING_FONT }} className="font-normal text-[#F5F1E8] break-words">KROSSFORD ENTERPRISES</span>. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}