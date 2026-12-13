import Link from "next/link";

const HEADING_FONT = "var(--font-brand), 'Cormorant Garamond', Georgia, serif";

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
          <span className="bg-[#F5F1E8] text-[#14110D] px-2 sm:px-4 py-2 rounded-md font-normal text-xs text-center w-full sm:w-auto min-w-0 break-words">【entity-PAYONEER¦canonical_name=PAYONEER】</span>
          <span className="bg-[#F5F1E8] text-[#14110D] px-2 sm:px-4 py-2 rounded-md font-normal text-xs text-center w-full sm:w-auto min-w-0 break-words">【entity-VISA¦canonical_name=VISA】 / 【entity-MASTERCARD¦canonical_name=MASTERCARD】</span>
          <span className="bg-[#F5F1E8] text-[#14110D] px-2 sm:px-4 py-2 rounded-md font-normal text-xs text-center w-full sm:w-auto min-w-0 break-words">WISE / SWIFT (B2B Bulk Only)</span>
          <span className="bg-[#F5F1E8] text-[#14110D] px-2 sm:px-4 py-2 rounded-md font-normal text-xs text-center w-full sm:w-auto min-w-0 break-words">BANK ALFALAH</span>
          <span className="bg-[#F5F1E8] text-[#14110D] px-2 sm:px-4 py-2 rounded-md font-normal text-xs text-center w-full sm:w-auto min-w-0 break-words">【entity-PAYPAL¦canonical_name=PAYPAL】 (ON REQUEST)</span>
        </div>
        <p className="text-center text-xs leading-relaxed break-words max-w-full sm:max-w-2xl mx-auto px-1">
          Secure &amp; Protected Payments | Retail: 100% Advance Payment
        </p>
        <p className="text-center text-xs leading-relaxed mt-2.5 break-words max-w-full sm:max-w-2xl mx-auto px-1">
          We don&apos;t keep ready-made stock. Every Krossford product is made only after your order, to keep its craftsmanship and exclusivity.
        </p>
        <p className="text-center text-xs leading-relaxed mt-2.5 break-words max-w-full sm:max-w-2xl mx-auto px-1">
          Handcrafted To Order | Ships via Economy / Standard / Express | Retail delivery timeline confirmed in writing | Full Tracking Provided | Shipped by KROSSFORD
        </p>
        <div className="max-w-5xl mx-auto mt-8 border border-[#C9A96A]/30 rounded-md p-4 text-center">
          <p className="text-[#F5F1E8] font-normal tracking-[0.2em] text-xs">HOW KROSSFORD WORKS</p>
          <p className="text-xs leading-relaxed mt-2 break-words">Browse -&gt; Order -&gt; Handcrafted -&gt; Dispatch</p>
          <p className="text-xs text-[#F5F1E8]/60 leading-relaxed mt-1 break-words">Your order is handcrafted after confirmation and dispatched with tracking.</p>
        </div>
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
              <li><Link href="/faq" className="hover:text-[#C9A96A]">FAQs</Link></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center mt-8 gap-3">
          <p className="text-[#F5F1E8] font-normal tracking-[0.2em] text-xs">FOLLOW US</p>
          <div className="flex flex-wrap justify-center items-center gap-2">
            <a href="https://www.facebook.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full border border-[#C9A96A]/30 text-[#C9A96A] flex items-center justify-center text-xs font-normal hover:bg-[#C9A96A] hover:text-[#14110D] transition-colors shrink-0">f</a>
            <a href="https://www.instagram.com/krossford.enterprises/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 rounded-full border border-[#C9A96A]/30 text-[#C9A96A] flex items-center justify-center text-xs font-normal hover:bg-[#C9A96A] hover:text-[#14110D] transition-colors shrink-0">IG</a>
            <a href="https://www.pinterest.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-8 h-8 rounded-full border border-[#C9A96A]/30 text-[#C9A96A] flex items-center justify-center text-xs font-normal hover:bg-[#C9A96A] hover:text-[#14110D] transition-colors shrink-0">P</a>
            <a href="https://www.linkedin.com/in/krossford-enterprises/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 rounded-full border border-[#C9A96A]/30 text-[#C9A96A] flex items-center justify-center text-xs font-normal hover:bg-[#C9A96A] hover:text-[#14110D] transition-colors shrink-0">in</a>
          </div>
        </div>
        <div className="flex flex-col items-center mt-6 gap-2 w-full min-w-0">
          <Link href="/track-order" className="btn-luxury w-full sm:w-auto max-w-xs text-center break-words">
            TRACK YOUR ORDER -&gt;
          </Link>
          <p className="text-xs text-[#F5F1E8]/60 text-center leading-relaxed px-2 break-words max-w-full">
            Enter your Tracking Number here to track your parcel. Your Tracking Number will be shared on WhatsApp after dispatch.
          </p>
        </div>
        <div className="text-center mt-6 px-1">
          <p className="text-[#F5F1E8] font-normal tracking-[0.2em] text-xs break-words">Direct From KROSSFORD</p>
          <p className="text-xs text-[#F5F1E8]/70 mt-1 break-words">Email us at <a href="mailto:hello@krossford.com" className="text-[#C9A96A] font-normal hover:underline">hello@krossford.com</a></p>
        </div>
        <p className="text-center text-xs leading-relaxed mt-4 break-words max-w-full sm:max-w-2xl mx-auto px-1">
          © {currentYear} <span style={{ fontFamily: HEADING_FONT }} className="font-normal text-[#F5F1E8] break-words">KROSSFORD ENTERPRISES</span>. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}