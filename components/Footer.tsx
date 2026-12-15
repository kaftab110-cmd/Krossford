"use client";
import Link from "next/link";
import { useKrossfordLocale, type LangCode } from "@/lib/locale";

const HEADING_FONT = "var(--font-brand), 'Cormorant Garamond', Georgia, serif";

/* ---------- FOOTER DICTIONARY — central locale.ts se language aayegi ---------- */
const FOOT_T: Record<LangCode, Record<string, string>> = {
  en: { direct: "Direct From KROSSFORD", shop: "Shop", forHer: "For Her", b2b: "B2B Wholesale", customize: "Customize", contact: "Contact", shipping: "Shipping", returns: "Returns", privacy: "Privacy", terms: "Terms", faqs: "FAQs", email: "Email:", whatsapp: "WhatsApp:", payments: "PayFast - 【entity-Visa¦canonical_name=Visa】 / 【entity-Mastercard¦canonical_name=Mastercard】 - 【entity-Payoneer¦canonical_name=Payoneer】 - Wise / SWIFT (B2B Bulk Only) - Bank Alfalah - 【entity-PayPal¦canonical_name=PayPal】 (On Request)", rights: "All Rights Reserved." },
  de: { direct: "Direkt Von KROSSFORD", shop: "Shop", forHer: "Für Sie", b2b: "B2B Großhandel", customize: "Anpassen", contact: "Kontakt", shipping: "Versand", returns: "Rückgabe", privacy: "Datenschutz", terms: "AGB", faqs: "FAQs", email: "E-Mail:", whatsapp: "WhatsApp:", payments: "PayFast - 【entity-Visa¦canonical_name=Visa】 / 【entity-Mastercard¦canonical_name=Mastercard】 - 【entity-Payoneer¦canonical_name=Payoneer】 - Wise / SWIFT (Nur B2B Großmengen) - Bank Alfalah - 【entity-PayPal¦canonical_name=PayPal】 (Auf Anfrage)", rights: "Alle Rechte Vorbehalten." },
  fr: { direct: "Directement De KROSSFORD", shop: "Boutique", forHer: "Pour Elle", b2b: "B2B Gros", customize: "Personnaliser", contact: "Contact", shipping: "Livraison", returns: "Retours", privacy: "Confidentialité", terms: "Conditions", faqs: "FAQs", email: "Email:", whatsapp: "WhatsApp:", payments: "PayFast - Visa / Mastercard - 【entity-Payoneer¦canonical_name=Payoneer】 - Wise / SWIFT (Gros B2B Uniquement) - Bank Alfalah - 【entity-PayPal¦canonical_name=PayPal】 (Sur Demande)", rights: "Tous Droits Réservés." },
  es: { direct: "Directo De KROSSFORD", shop: "Tienda", forHer: "Para Ella", b2b: "B2B Mayorista", customize: "Personalizar", contact: "Contacto", shipping: "Envío", returns: "Devoluciones", privacy: "Privacidad", terms: "Términos", faqs: "Preguntas", email: "Email:", whatsapp: "WhatsApp:", payments: "PayFast - Visa / Mastercard - Payoneer - Wise / SWIFT (Solo B2B Mayorista) - Bank Alfalah - PayPal (Bajo Pedido)", rights: "Todos Los Derechos Reservados." },
  it: { direct: "Direttamente Da KROSSFORD", shop: "Negozio", forHer: "Per Lei", b2b: "B2B Ingrosso", customize: "Personalizza", contact: "Contatto", shipping: "Spedizione", returns: "Resi", privacy: "Privacy", terms: "Termini", faqs: "FAQ", email: "Email:", whatsapp: "WhatsApp:", payments: "PayFast - 【entity-Visa¦canonical_name=Visa】 / 【entity-Mastercard¦canonical_name=Mastercard】 - 【entity-Payoneer¦canonical_name=Payoneer】 - Wise / SWIFT (Solo B2B Ingrosso) - Bank Alfalah - 【entity-PayPal¦canonical_name=PayPal】 (Su Richiesta)", rights: "Tutti I Diritti Riservati." },
  ar: { direct: "مباشرة من كروسفورد", shop: "المتجر", forHer: "لها", b2b: "B2B بالجملة", customize: "تخصيص", contact: "تواصل", shipping: "الشحن", returns: "الإرجاع", privacy: "الخصوصية", terms: "الشروط", faqs: "الأسئلة", email: "البريد:", whatsapp: "واتساب:", payments: "PayFast - فيزا / ماستر كارد - Payoneer - Wise / SWIFT (جملة B2B فقط) - Bank Alfalah - PayPal (عند الطلب)", rights: "جميع الحقوق محفوظة." },
};

export default function Footer() {
  const { language } = useKrossfordLocale();
  const t = FOOT_T[language] || FOOT_T.en;
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-[#000000] border-t border-[#2A2A2A] text-[#F7F3EA]/70 text-xs w-full min-w-0 overflow-x-clip">
      <div className="max-w-7xl mx-auto w-full min-w-0 px-4 lg:px-6 pt-10 pb-8">
        <p className="text-center tracking-[0.25em] text-[#F7F3EA] font-normal text-sm" style={{ fontFamily: HEADING_FONT }}>
          KROSSFORD
        </p>
        <p className="text-center text-xs text-[#F7F3EA]/60 mt-2 tracking-widest uppercase">{t.direct}</p>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-6 text-xs uppercase tracking-widest">
          <Link href="/shop" className="hover:text-[#D4C29A]">{t.shop}</Link>
          <Link href="/shop?category=For Her" className="hover:text-[#D4C29A]">{t.forHer}</Link>
          <Link href="/b2b" className="hover:text-[#D4C29A]">{t.b2b}</Link>
          <Link href="/customize" className="hover:text-[#D4C29A]">{t.customize}</Link>
          <Link href="/contact" className="hover:text-[#D4C29A]">{t.contact}</Link>
        </div>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 text-xs">
          <Link href="/shipping" className="hover:text-[#D4C29A]">{t.shipping}</Link>
          <Link href="/returns" className="hover:text-[#D4C29A]">{t.returns}</Link>
          <Link href="/privacy-policy" className="hover:text-[#D4C29A]">{t.privacy}</Link>
          <Link href="/terms" className="hover:text-[#D4C29A]">{t.terms}</Link>
          <Link href="/faq" className="hover:text-[#D4C29A]">{t.faqs}</Link>
        </div>

        <div className="text-center mt-6 space-y-1.5">
          <p className="text-xs break-words">{t.email} <a href="mailto:info@krossford.com" className="text-[#D4C29A] hover:underline">info@krossford.com</a></p>
          <p className="text-xs break-words">{t.whatsapp} <a href="https://wa.me/923030006759" target="_blank" rel="noopener noreferrer" className="text-[#D4C29A] hover:underline">+92 303 0006759</a></p>
        </div>

        <div className="flex justify-center items-center gap-2 mt-5">
          <a href="https://www.facebook.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full border border-[#D4C29A]/30 text-[#D4C29A] flex items-center justify-center text-xs hover:bg-[#D4C29A] hover:text-[#000000] transition-colors shrink-0">f</a>
          <a href="https://www.instagram.com/krossford.enterprises/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 rounded-full border border-[#D4C29A]/30 text-[#D4C29A] flex items-center justify-center text-xs hover:bg-[#D4C29A] hover:text-[#000000] transition-colors shrink-0">IG</a>
          <a href="https://www.pinterest.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-8 h-8 rounded-full border border-[#D4C29A]/30 text-[#D4C29A] flex items-center justify-center text-xs hover:bg-[#D4C29A] hover:text-[#000000] transition-colors shrink-0">P</a>
          <a href="https://www.linkedin.com/in/krossford-enterprises/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 rounded-full border border-[#D4C29A]/30 text-[#D4C29A] flex items-center justify-center text-xs hover:bg-[#D4C29A] hover:text-[#000000] transition-colors shrink-0">in</a>
        </div>

        <p className="text-center text-xs text-[#F7F3EA]/50 mt-5 break-words">{t.payments}</p>

        <p className="text-center text-xs leading-relaxed mt-4 break-words">
          © {currentYear} <span style={{ fontFamily: HEADING_FONT }} className="text-[#F7F3EA]">KROSSFORD ENTERPRISES</span>. {t.rights}
        </p>
      </div>
    </footer>
  );
}