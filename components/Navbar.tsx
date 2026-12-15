"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { readCartItems } from "@/lib/cart";

const FOR_HER_ITEMS = [
  { name: "Women's Wallets", href: "/shop?category=For Her&search=wallet" },
  { name: "Women's Bags", href: "/shop?category=For Her&search=bag" },
  { name: "Women's Card Holders", href: "/shop?category=For Her&search=card" },
  { name: "Women's Travel", href: "/shop?category=For Her&search=passport" },
  { name: "Women's Gifts", href: "/shop?category=For Her&search=gift" },
];

const FACEBOOK_URL = "https://www.facebook.com/krossfordenterprises/";
const HEADING_FONT = "var(--font-brand), 'Cormorant Garamond', Georgia, serif";

/* ---------- REGION + LANGUAGE + CURRENCY — LOCKED SYSTEM ---------- */
/* Region = Currency. Language alag se bhi change ho sakti hai. */
/* Choice localStorage me save hoti hai, poori site isi ko padhegi. */
/* Navbar change karte hi CustomEvent + localStorage bhejta hai. */
/* Baaki pages isi ko sun kar apni language + price badlenge. */
type RegionCode = "US" | "UK" | "AE" | "DE" | "FR" | "ES" | "IT";
type LangCode = "en" | "de" | "fr" | "es" | "it" | "ar";

const REGIONS: { code: RegionCode; label: string; currency: string; defaultLang: LangCode }[] = [
  { code: "US", label: "US - USD", currency: "USD", defaultLang: "en" },
  { code: "UK", label: "UK - GBP", currency: "GBP", defaultLang: "en" },
  { code: "AE", label: "AE - AED", currency: "AED", defaultLang: "ar" },
  { code: "DE", label: "DE - EUR", currency: "EUR", defaultLang: "de" },
  { code: "FR", label: "FR - EUR", currency: "EUR", defaultLang: "fr" },
  { code: "ES", label: "ES - EUR", currency: "EUR", defaultLang: "es" },
  { code: "IT", label: "IT - EUR", currency: "EUR", defaultLang: "it" },
];

const LANGS: { code: LangCode; label: string }[] = [
  { code: "en", label: "ENGLISH" },
  { code: "de", label: "DEUTSCH" },
  { code: "fr", label: "FRANCAIS" },
  { code: "es", label: "ESPANOL" },
  { code: "it", label: "ITALIANO" },
  { code: "ar", label: "ARABIC" },
];

const T: Record<LangCode, Record<string, string>> = {
  en: { topLeft: "WORLDWIDE DELIVERY • CUSTOM MADE ON DEMAND", region: "REGION:", language: "LANGUAGE:", home: "HOME", shop: "SHOP", forHer: "FOR HER", forHerTitle: "For Her | Choose Your Style", viewAll: "View All For Her", collections: "COLLECTIONS", b2b: "B2B WHOLESALE", about: "ABOUT", contact: "CONTACT US", wishlist: "WISHLIST", cart: "CART", menu: "MENU", brandSub: "PREMIUM LEATHER GOODS", heroTitle: "Leather Products & Apparel", heroSub: "Premium Leather Goods | Apparel | Finished Products | Crafted Quality", shopBy: "Shop By Category", footerNote: "Handcrafted | Custom Made On Demand" },
  de: { topLeft: "WELTWEITER VERSAND • AUF BESTELLUNG GEFERTIGT", region: "REGION:", language: "SPRACHE:", home: "START", shop: "SHOP", forHer: "FÜR SIE", forHerTitle: "Für Sie | Wählen Sie Ihren Stil", viewAll: "Alle Für Sie Ansehen", collections: "KOLLEKTIONEN", b2b: "B2B GROSSHANDEL", about: "ÜBER UNS", contact: "KONTAKT", wishlist: "WUNSCHLISTE", cart: "WARENKORB", menu: "MENÜ", brandSub: "PREMIUM LEDERWAREN", heroTitle: "Lederprodukte & Bekleidung", heroSub: "Premium Lederwaren | Bekleidung | Fertige Produkte | Handgefertigte Qualität", shopBy: "Nach Kategorie Einkaufen", footerNote: "Handgefertigt | Auf Bestellung Gefertigt" },
  fr: { topLeft: "LIVRAISON MONDIALE • FABRIQUÉ SUR COMMANDE", region: "RÉGION:", language: "LANGUE:", home: "ACCUEIL", shop: "BOUTIQUE", forHer: "POUR ELLE", forHerTitle: "Pour Elle | Choisissez Votre Style", viewAll: "Voir Tout Pour Elle", collections: "COLLECTIONS", b2b: "VENTE EN GROS B2B", about: "À PROPOS", contact: "CONTACT", wishlist: "LISTE DE SOUHAITS", cart: "PANIER", menu: "MENU", brandSub: "ARTICLES EN CUIR PREMIUM", heroTitle: "Produits En Cuir & Vêtements", heroSub: "Articles En Cuir Premium | Vêtements | Produits Finis | Qualité Artisanale", shopBy: "Acheter Par Catégorie", footerNote: "Fait Main | Fabriqué Sur Commande" },
  es: { topLeft: "ENVÍO MUNDIAL • HECHO A MEDIDA", region: "REGIÓN:", language: "IDIOMA:", home: "INICIO", shop: "TIENDA", forHer: "PARA ELLA", forHerTitle: "Para Ella | Elige Tu Estilo", viewAll: "Ver Todo Para Ella", collections: "COLECCIONES", b2b: "MAYORISTA B2B", about: "NOSOTROS", contact: "CONTACTO", wishlist: "LISTA DE DESEOS", cart: "CESTA", menu: "MENÚ", brandSub: "ARTÍCULOS DE CUERO PREMIUM", heroTitle: "Productos De Cuero & Ropa", heroSub: "Artículos De Cuero Premium | Ropa | Productos Terminados | Calidad Artesanal", shopBy: "Comprar Por Categoría", footerNote: "Hecho A Mano | Hecho A Medida" },
  it: { topLeft: "SPEDIZIONE IN TUTTO IL MONDO • SU MISURA", region: "REGIONE:", language: "LINGUA:", home: "HOME", shop: "NEGOZIO", forHer: "PER LEI", forHerTitle: "Per Lei | Scegli Il Tuo Stile", viewAll: "Vedi Tutto Per Lei", collections: "COLLEZIONI", b2b: "INGROSSO B2B", about: "CHI SIAMO", contact: "CONTATTO", wishlist: "LISTA DEI DESIDERI", cart: "CARRELLO", menu: "MENU", brandSub: "ARTICOLI IN PELLE PREMIUM", heroTitle: "Prodotti In Pelle & Abbigliamento", heroSub: "Articoli In Pelle Premium | Abbigliamento | Prodotti Finiti | Qualità Artigianale", shopBy: "Acquista Per Categoria", footerNote: "Fatto A Mano | Su Misura" },
  ar: { topLeft: "توصيل عالمي • صنع حسب الطلب", region: "المنطقة:", language: "اللغة:", home: "الرئيسية", shop: "المتجر", forHer: "لها", forHerTitle: "لها | اختاري أسلوبك", viewAll: "عرض الكل لها", collections: "التشكيلات", b2b: "بيع بالجملة B2B", about: "من نحن", contact: "اتصل بنا", wishlist: "قائمة الأمنيات", cart: "السلة", menu: "القائمة", brandSub: "منتجات جلدية فاخرة", heroTitle: "منتجات جلدية وملابس", heroSub: "منتجات جلدية فاخرة | ملابس | منتجات جاهزة | جودة مصنوعة بحرفية", shopBy: "تسوق حسب الفئة", footerNote: "صناعة يدوية | صنع حسب الطلب" },
};

function ForHerChevron({ open }: { open: boolean }) { return (<span aria-hidden="true" style={{ width: 8, height: 8, flexShrink: 0, display: "inline-block", borderRight: "1.5px solid currentColor", borderBottom: "1.5px solid currentColor", transform: open ? "rotate(225deg) translate(-1px, -1px)" : "rotate(45deg) translate(-1px, -1px)", transition: "transform 0.2s ease" }} />); }
function ViewChevron() { return (<span aria-hidden="true" style={{ width: 8, height: 8, flexShrink: 0, display: "inline-block", borderRight: "1.5px solid currentColor", borderTop: "1.5px solid currentColor", transform: "rotate(45deg)", marginLeft: 6, transition: "transform 0.2s ease" }} />); }

/* FIXED: pehle yahan "text-" aur "rounded-" adhoora tha */
const SELECT_STYLE = "bg-[#141414] text-[#F7F3EA] text-xs tracking-widest uppercase border border-[#2A2A2A] rounded-md px-2 py-1 cursor-pointer outline-none";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const [forHerOpen, setForHerOpen] = useState(false);
  const [region, setRegion] = useState<RegionCode>("US");
  const [lang, setLang] = useState<LangCode>("en");

  const applyLocale = (r: RegionCode, l: LangCode) => {
    setRegion(r); setLang(l);
    try {
      const currency = REGIONS.find((x) => x.code === r)?.currency || "USD";
      localStorage.setItem("krossford_region", r);
      localStorage.setItem("krossford_currency", currency);
      localStorage.setItem("krossford_language", l);
      /* Poori site ko batane ke liye — yehi sab pages sunenge */
      window.dispatchEvent(new CustomEvent("krossford-locale-changed", { detail: { region: r, currency, language: l } }));
      /* Browser ko bhi batana zaroori hai — warna neeche wala page English hi rehta hai */
      document.documentElement.lang = l;
      document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    } catch { /* ignore */ }
  };

  useEffect(() => {
    setMounted(true);
    try {
      const savedRegion = localStorage.getItem("krossford_region") as RegionCode | null;
      const savedLang = localStorage.getItem("krossford_language") as LangCode | null;
      if (savedRegion && REGIONS.some((x) => x.code === savedRegion)) {
        const l = savedLang && LANGS.some((x) => x.code === savedLang) ? savedLang : (REGIONS.find((x) => x.code === savedRegion)?.defaultLang || "en");
        applyLocale(savedRegion, l);
      } else {
        const bl = (navigator.language || "en").toLowerCase();
        if (bl.startsWith("ar")) applyLocale("AE", "ar");
        else if (bl.startsWith("de")) applyLocale("DE", "de");
        else if (bl.startsWith("fr")) applyLocale("FR", "fr");
        else if (bl.startsWith("es")) applyLocale("ES", "es");
        else if (bl.startsWith("it")) applyLocale("IT", "it");
        else if (bl === "en-gb" || bl === "en-uk") applyLocale("UK", "en");
        else applyLocale("US", "en");
      }
    } catch { /* first visit - default US / English */ }
    const updateCount = () => { try { const cart = readCartItems<{ quantity?: number }>(); setCartCount(cart.reduce((sum, item) => sum + (item.quantity || 1), 0)); } catch { setCartCount(0); } };
    const updateWishlist = () => { try { const w = JSON.parse(localStorage.getItem("krossford_wishlist") || "[]"); if (Array.isArray(w) && w.length > 0) { setWishlistCount(w.length); return; } const legacy = JSON.parse(localStorage.getItem("wishlist") || "[]"); setWishlistCount(Array.isArray(legacy) ? legacy.length : 0); } catch { setWishlistCount(0); } };
    updateCount(); updateWishlist();
    window.addEventListener("cartUpdated", updateCount); window.addEventListener("wishlistUpdated", updateWishlist); window.addEventListener("storage", updateCount); window.addEventListener("storage", updateWishlist);
    return () => { window.removeEventListener("cartUpdated", updateCount); window.removeEventListener("wishlistUpdated", updateWishlist); window.removeEventListener("storage", updateCount); window.removeEventListener("storage", updateWishlist); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { if (!open) return; const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); }; document.addEventListener("keydown", onKey); document.body.style.overflow = "hidden"; return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; }; }, [open]);
  useEffect(() => { setOpen(false); setForHerOpen(false); }, [pathname]);
  const cls = (h: string) => (pathname === h ? "text-[#F7F3EA]" : "text-[#F7F3EA]/70 hover:text-[#F7F3EA] transition-colors");
  const t = T[lang];
  const onRegionChange = (code: RegionCode) => { const r = REGIONS.find((x) => x.code === code); if (!r) return; applyLocale(code, r.defaultLang); };
  const onLangChange = (code: LangCode) => { applyLocale(region, code); };

  return (
    <header className="relative w-full min-w-0 overflow-x-clip bg-[#000000] border-b border-[#2A2A2A]">
      {/* TOP BAR — REGION + LANGUAGE */}
      <div className="w-full border-b border-[#2A2A2A] bg-[#000000]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs tracking-widest uppercase">
          <span className="text-[#F7F3EA]/70 hidden sm:block">{t.topLeft}</span>
          <div className="flex items-center gap-4 ml-auto">
            <label className="flex items-center gap-2 text-[#F7F3EA]/70"><span>{t.region}</span><select suppressHydrationWarning value={mounted ? region : "US"} onChange={(e) => onRegionChange(e.target.value as RegionCode)} className={SELECT_STYLE} aria-label="Region">{REGIONS.map((r) => (<option key={r.code} value={r.code}>{r.label}</option>))}</select></label>
            <label className="flex items-center gap-2 text-[#F7F3EA]/70"><span>{t.language}</span><select suppressHydrationWarning value={mounted ? lang : "en"} onChange={(e) => onLangChange(e.target.value as LangCode)} className={SELECT_STYLE} aria-label="Language">{LANGS.map((l) => (<option key={l.code} value={l.code}>{l.label}</option>))}</select></label>
          </div>
        </div>
      </div>

      <div className="hidden lg:block w-full max-w-7xl mx-auto px-6 pt-2.5 pb-3 min-w-0 overflow-x-clip">
        <div className="flex items-center justify-between gap-6 min-w-0">
          <Link href="/" className="flex-none min-w-0"><span style={{ fontFamily: HEADING_FONT, fontSize: "44px", fontWeight: 500, letterSpacing: "0.02em", lineHeight: 1, margin: 0, whiteSpace: "nowrap", display: "block", color: "#F7F3EA" }}>KROSSFORD</span><span style={{ display: "block", height: "1px", width: "100%", background: "#D4C29A", opacity: 0.3, marginTop: "6px" }} /><span style={{ display: "block", fontSize: "10px", letterSpacing: "0.35em", color: "#D4C29A", marginTop: "5px", whiteSpace: "nowrap", fontWeight: 400, fontFamily: "var(--font-sans), sans-serif" }}>{t.brandSub}</span></Link>
          <nav className="flex items-center justify-end gap-4 text-sm font-normal tracking-wider min-w-0 flex-wrap">
            <Link href="/" className={pathname === "/" ? "text-[#F7F3EA]" : "text-[#F7F3EA]/70 hover:text-[#F7F3EA]"}>{t.home}</Link>
            <Link href="/shop" className={cls("/shop")}>{t.shop}</Link>
            <div className="relative"><button suppressHydrationWarning aria-expanded={mounted ? forHerOpen : false} onClick={() => setForHerOpen((v) => !v)} className={`${pathname === "/for-her" ? "text-[#F7F3EA]" : "text-[#F7F3EA]/70 hover:text-[#F7F3EA]"} flex items-center gap-1 cursor-pointer transition-colors`}>{t.forHer} <ForHerChevron open={mounted ? forHerOpen : false} /></button>
              {mounted && forHerOpen && (<div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-64 border border-[#2A2A2A] rounded-md bg-[#141414] p-3 shadow-lg z-[60]"><p className="text-center text-[#D4C29A] font-normal text-xs tracking-[0.2em] uppercase mb-2.5">{t.forHerTitle}</p><div className="flex flex-col gap-2">{FOR_HER_ITEMS.map((item) => (<Link key={item.name} href={item.href} onClick={() => setForHerOpen(false)} className="h-10 border border-[#2A2A2A] rounded-md bg-[#141414] hover:border-[#D4C29A] transition-colors flex items-center justify-center px-2 text-center"><span className="text-[#F7F3EA] font-normal text-xs leading-snug whitespace-normal">{item.name}</span></Link>))}</div><Link href="/shop?category=For Her" onClick={() => setForHerOpen(false)} className="flex items-center justify-center text-center text-[#D4C29A] text-xs font-normal uppercase tracking-[0.2em] mt-3">{t.viewAll} <ViewChevron /></Link></div>)}
            </div>
            <Link href="/collections" className={cls("/collections")}>{t.collections}</Link><Link href="/b2b" className={cls("/b2b")}>{t.b2b}</Link><Link href="/about" className={cls("/about")}>{t.about}</Link><Link href="/contact" className={cls("/contact")}>{t.contact}</Link>
            <Link href="/wishlist" className="text-[#F7F3EA]/70 hover:text-[#F7F3EA]">{t.wishlist} (<span suppressHydrationWarning>{mounted ? wishlistCount : 0}</span>)</Link>
            <Link href="/cart" className="text-[#F7F3EA]/70 hover:text-[#F7F3EA]">{t.cart} (<span suppressHydrationWarning>{mounted ? cartCount : 0}</span>)</Link>
          </nav>
        </div>
        <div className="flex items-center mt-2.5 min-w-0"><div className="flex-1 min-w-0" /><div className="text-center shrink-0 px-4 min-w-0"><p className="text-[#F7F3EA] uppercase leading-tight" style={{ fontFamily: HEADING_FONT, fontSize: "30px", fontWeight: 500, letterSpacing: "0.02em" }}>{t.heroTitle}</p><p className="text-[#F7F3EA]/70 text-xs mt-1 tracking-wide">{t.heroSub}</p></div><div className="flex-1 flex justify-end min-w-0"><div className="flex gap-2 text-white text-xs"><a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold" style={{ background: "#1877F2" }}>f</a><a href="https://www.instagram.com/krossford.enterprises/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: "linear-gradient(45deg,#F58529,#DD2A7B,#8134AF,#515BD4)" }}>IG</a><a href="https://www.pinterest.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold" style={{ background: "#E60023" }}>P</a><a href="https://www.linkedin.com/in/krossford-enterprises/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold" style={{ background: "#0A66C2" }}>in</a></div></div></div>
        <div className="flex items-center gap-4 mt-3 min-w-0 overflow-x-clip"><span className="h-px flex-1 min-w-0 bg-[#D4C29A]/30" /><span className="text-[#F7F3EA] uppercase font-medium whitespace-nowrap shrink-0" style={{ fontFamily: HEADING_FONT, fontSize: "15px", letterSpacing: "0.28em" }}>{t.shopBy}</span><span className="h-px flex-1 min-w-0 bg-[#D4C29A]/30" /></div>
      </div>
      <div className="lg:hidden w-full min-w-0 overflow-x-clip px-3 pt-3 pb-3">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 min-w-0"><div className="flex justify-start min-w-0"><button suppressHydrationWarning onClick={() => setOpen(true)} className="text-[#F7F3EA] flex items-center justify-center shrink-0" aria-label="Open Menu"><span className="w-9 h-9 flex flex-col items-center justify-center gap-1 border border-[#D4C29A]/30 rounded-md leading-none"><span className="block w-4 h-px bg-[#F7F3EA]" /><span className="block w-4 h-px bg-[#F7F3EA]" /><span className="block w-4 h-px bg-[#F7F3EA]" /></span></button></div><Link href="/" className="min-w-0 text-center"><span style={{ fontFamily: HEADING_FONT, fontSize: "28px", fontWeight: 500, letterSpacing: "0.02em", lineHeight: 1, whiteSpace: "nowrap", display: "block", color: "#F7F3EA" }}>KROSSFORD</span><span style={{ display: "block", height: "1px", width: "100%", background: "#D4C29A", opacity: 0.3, marginTop: "5px" }} /><span style={{ display: "block", fontSize: "9px", letterSpacing: "0.3em", color: "#D4C29A", marginTop: "4px", whiteSpace: "nowrap", fontWeight: 400 }}>{t.brandSub}</span></Link><div className="min-w-0 w-9 shrink-0" /></div>
        <div className="flex justify-start gap-2 mt-3"><a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#1877F2" }}>f</a><a href="https://www.instagram.com/krossford.enterprises/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "linear-gradient(45deg,#F58529,#DD2A7B,#8134AF,#515BD4)" }}>IG</a><a href="https://www.pinterest.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#E60023" }}>P</a><a href="https://www.linkedin.com/in/krossford-enterprises/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#0A66C2" }}>in</a></div>
        <div className="text-center mt-3 min-w-0"><p className="text-[#F7F3EA] uppercase leading-tight" style={{ fontFamily: HEADING_FONT, fontSize: "19px", fontWeight: 500 }}>{t.heroTitle}</p><p className="text-[#F7F3EA]/70 text-xs mt-1">{t.heroSub}</p></div>
        <div className="flex items-center gap-3 mt-3 min-w-0 overflow-x-clip"><span className="h-px flex-1 min-w-0 bg-[#D4C29A]/30" /><span className="text-[#F7F3EA] uppercase font-medium text-xs tracking-[0.22em] whitespace-nowrap shrink-0">{t.shopBy}</span><span className="h-px flex-1 min-w-0 bg-[#D4C29A]/30" /></div>
      </div>
      {mounted && open && (<div className="fixed inset-0 z-[60] flex justify-start lg:hidden"><div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} /><div className="relative w-4/5 max-w-xs bg-[#000000] h-full p-6 flex flex-col justify-between border-r border-[#2A2A2A] text-[#F7F3EA] overflow-y-auto"><div><div className="flex justify-between items-center border-b border-[#2A2A2A] pb-4 mb-6"><span className="text-[#F7F3EA] uppercase text-sm font-medium tracking-[0.22em]">{t.menu}</span><button suppressHydrationWarning onClick={() => setOpen(false)} className="text-[#F7F3EA]/60 hover:text-[#F7F3EA] p-2 text-lg font-normal shrink-0" aria-label="Close Menu">X</button></div><nav className="flex flex-col space-y-1 text-xs font-normal tracking-wider"><Link href="/" onClick={() => setOpen(false)} className="py-2 border-b border-[#2A2A2A] text-[#F7F3EA]">{t.home}</Link><Link href="/shop" onClick={() => setOpen(false)} className="py-2 border-b border-[#2A2A2A] text-[#F7F3EA]">{t.shop}</Link><button suppressHydrationWarning aria-expanded={mounted ? forHerOpen : false} onClick={() => setForHerOpen((v) => !v)} className="py-2 border-b border-[#2A2A2A] text-[#F7F3EA] flex items-center justify-between w-full text-left cursor-pointer">{t.forHer} <ForHerChevron open={mounted ? forHerOpen : false} /></button>{mounted && forHerOpen && (<div className="border border-[#2A2A2A] rounded-md bg-[#141414] p-3 flex flex-col gap-2 mb-2">{FOR_HER_ITEMS.map((item) => (<Link key={item.name} href={item.href} onClick={() => { setForHerOpen(false); setOpen(false); }} className="h-10 border border-[#2A2A2A] rounded-md flex items-center justify-center px-2 text-center"><span className="text-[#F7F3EA] font-normal text-xs">{item.name}</span></Link>))}<Link href="/shop?category=For Her" onClick={() => { setForHerOpen(false); setOpen(false); }} className="flex items-center justify-center text-center text-[#D4C29A] text-xs font-normal uppercase tracking-[0.2em] mt-1">{t.viewAll} <ViewChevron /></Link></div>)}<Link href="/collections" onClick={() => setOpen(false)} className="py-2 border-b border-[#2A2A2A] text-[#F7F3EA]">{t.collections}</Link><Link href="/b2b" onClick={() => setOpen(false)} className="py-2 border-b border-[#2A2A2A] text-[#F7F3EA]">{t.b2b}</Link><Link href="/about" onClick={() => setOpen(false)} className="py-2 border-b border-[#2A2A2A] text-[#F7F3EA]">{t.about}</Link><Link href="/contact" onClick={() => setOpen(false)} className="py-2 border-b border-[#2A2A2A] text-[#F7F3EA]">{t.contact}</Link><Link href="/wishlist" onClick={() => setOpen(false)} className="py-2 border-b border-[#2A2A2A] text-[#F7F3EA]">{t.wishlist} (<span suppressHydrationWarning>{mounted ? wishlistCount : 0}</span>)</Link><Link href="/cart" onClick={() => setOpen(false)} className="py-2 border-b border-[#2A2A2A] text-[#F7F3EA]">{t.cart} (<span suppressHydrationWarning>{mounted ? cartCount : 0}</span>)</Link></nav></div><div className="text-xs text-[#F7F3EA]/60 text-center border-t border-[#2A2A2A] pt-4">{t.footerNote}</div></div></div>)}
    </header>
  );
}