import Link from "next/link";

const HEADING_FONT = "var(--font-brand), 'Cormorant Garamond', Georgia, serif";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-[#000000] border-t border-[#2A2A2A] text-[#F7F3EA]/70 text-xs w-full min-w-0 overflow-x-clip">
      <div className="max-w-7xl mx-auto w-full min-w-0 px-4 lg:px-6 pt-10 pb-8">
        <p className="text-center tracking-[0.25em] text-[#F7F3EA] font-normal text-sm" style={{ fontFamily: HEADING_FONT }}>
          KROSSFORD
        </p>
        <p className="text-center text-xs text-[#F7F3EA]/60 mt-2 tracking-widest uppercase">Direct From KROSSFORD</p>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-6 text-xs uppercase tracking-widest">
          <Link href="/shop" className="hover:text-[#D4C29A]">Shop</Link>
          <Link href="/shop?category=For Her" className="hover:text-[#D4C29A]">For Her</Link>
          <Link href="/b2b" className="hover:text-[#D4C29A]">B2B Wholesale</Link>
          <Link href="/customize" className="hover:text-[#D4C29A]">Customize</Link>
          <Link href="/contact" className="hover:text-[#D4C29A]">Contact</Link>
        </div>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 text-xs">
          <Link href="/shipping" className="hover:text-[#D4C29A]">Shipping</Link>
          <Link href="/returns" className="hover:text-[#D4C29A]">Returns</Link>
          <Link href="/privacy-policy" className="hover:text-[#D4C29A]">Privacy</Link>
          <Link href="/terms" className="hover:text-[#D4C29A]">Terms</Link>
          <Link href="/faq" className="hover:text-[#D4C29A]">FAQs</Link>
        </div>

        <div className="text-center mt-6 space-y-1.5">
          <p className="text-xs break-words">Email: <a href="mailto:info@krossford.com" className="text-[#D4C29A] hover:underline">info@krossford.com</a></p>
          <p className="text-xs break-words">WhatsApp: <a href="https://wa.me/923030006759" target="_blank" rel="noopener noreferrer" className="text-[#D4C29A] hover:underline">+92 303 0006759</a></p>
        </div>

        <div className="flex justify-center items-center gap-2 mt-5">
          <a href="https://www.facebook.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full border border-[#D4C29A]/30 text-[#D4C29A] flex items-center justify-center text-xs hover:bg-[#D4C29A] hover:text-[#000000] transition-colors shrink-0">f</a>
          <a href="https://www.instagram.com/krossford.enterprises/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 rounded-full border border-[#D4C29A]/30 text-[#D4C29A] flex items-center justify-center text-xs hover:bg-[#D4C29A] hover:text-[#000000] transition-colors shrink-0">IG</a>
          <a href="https://www.pinterest.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-8 h-8 rounded-full border border-[#D4C29A]/30 text-[#D4C29A] flex items-center justify-center text-xs hover:bg-[#D4C29A] hover:text-[#000000] transition-colors shrink-0">P</a>
          <a href="https://www.linkedin.com/in/krossford-enterprises/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 rounded-full border border-[#D4C29A]/30 text-[#D4C29A] flex items-center justify-center text-xs hover:bg-[#D4C29A] hover:text-[#000000] transition-colors shrink-0">in</a>
        </div>

        <p className="text-center text-xs text-[#F7F3EA]/50 mt-5 break-words">PayFast - 【entity-Visa¦canonical_name=Visa】 / 【entity-Mastercard¦canonical_name=Mastercard】 - 【entity-Payoneer¦canonical_name=Payoneer】 - Wise / SWIFT (B2B Bulk Only) - Bank Alfalah - 【entity-PayPal¦canonical_name=PayPal】 (On Request)</p>

        <p className="text-center text-xs leading-relaxed mt-4 break-words">
          © {currentYear} <span style={{ fontFamily: HEADING_FONT }} className="text-[#F7F3EA]">KROSSFORD ENTERPRISES</span>. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}