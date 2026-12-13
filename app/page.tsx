// FOLDER: app
// FILE: page.tsx - KROSSFORD FINAL - UPDATED 2026-12-13
// FIX 2026-12-13: TRUST_BOXES se B2B hataya - "Retail + B2B Delivery" -> "Retail Delivery", "Wholesale 50% + 50%" -> "Retail 100% Advance". Homepage B2C ke liye hai, B2B payment terms sirf /b2b page pe. Baaki sab same.
// FIX 2026-12-13 PREMIUM CLEAN: 1) Neeche wala duplicate "Retail + Wholesale Both Available" box hataya - B2B box upar pehle se hai, dobara nahi hoga. 2) KROSSFORD label se "Retail + Wholesale" hataya. 3) TRUST_BOXES se "Wholesale Quotation" box hataya - Wholesale sirf upar B2B box me. Baaki sab same. Heading LEATHER PRODUCTS & FASHION APPAREL same hai - Western Hair-On usi me aata hai.
// FIX 2026-12-13 HOMEPAGE B2B COMPACT: Homepage wala B2B block chhota kiya - 4 bade cards + lambi export paragraph hatayi. Ab sirf 1 line + 2 buttons. Detail sirf /b2b page pe. Baaki sab same.
// FIX 2026-12-13: Retail + Wholesale box se "MOQ applies" lafz hataya - MOQ sirf B2B page pe. "Wholesale: See B2B page for details" kar diya. Baaki sab same.
// FIX 2026-12-12: Hair-On Capsule add - GROUP_META me "Western / Hair-On" add kiya - ROW 2 me Bikers ke saath aayega - Baaki sab same - shop.ts me bhi MAIN_CATEGORIES + CATEGORY_TREE me Western / Hair-On add karna hai, warna capsule nahi dikhega.
// FIX 2026-12-12 (2): CHECKED - GROUP_META me Western / Hair-On maujood hai. CATEGORY_GROUPS slice(0,7)=ROW1, LARGE_GROUPS slice(7)=ROW2. Is file me aur change nahi. Capsule na dikhe to shop.ts check karo.
// FIX 2026-12-11 (2): Build fail theek kiya - prev[slug] -> prev[p.slug] - Line 64 wali galti. Baaki sab same.
// FIX 2026-12-11: Sirf 1 lafz add kiya - "Premium Full-Grain Leather Goods" -> "Premium Full-Grain Leather Goods & Apparel" - KROSSFORD wale section me. Baaki sab same. Appeal nahi, Apparel likha hai.
// FIX 2026-12-09: 1) Retail button "Shop Retail - 1 Piece" -> "Shop Retail - $99.99 Minimum" - 1 Piece likhne se $99.99 rule se takrata tha. 2) B2B Payment "Written confirmation on WhatsApp" -> "Written confirmation" - Email se bhi ho sakti hai. 3) "Lifetime Craftsmanship Promise" hataya -> "Quality Checked Before Dispatch" - Lifetime waada nahi karna. 4) Duplicate touchStartX line hatayi - Build fail ho raha tha. Baaki sab same.
// FIX 2026-12-09: Combo Deals section ko Why Shop With Us ke BAAD kiya - Locked order: Why Shop -> Combo -> Trust Boxes. Pehle ulta tha.
// FIX 2026-12-09: LEATHER TYPES .jpg -> .webp WAPAS - Disk pe files .webp hain, .jpg karne se 5 ke 5 broken ho gaye the. Rule: code ka extension hamesha disk wali file se match hoga.
// FIX 2026-12-09: Best Sellers slider D1 + D2 - getTop8Images ab sirf Design 1 nahi, saare designs ki images lega (max 8), taake D2 bhi slider me aaye.
// FIX 2026-12-12 HOMEPAGE: 1) KROSSFORD paragraph se B2B line hatayi - "B2B buyers: order a paid sample first, then order bulk" - B2B ka alag box upar pehle se hai, Story me dobara nahi hoga. 2) Best Sellers + Leather Types ki photos pe onError fallback lagaya - photo na mile to broken icon nahi aayega. 3) Best Sellers cards pe delivery line pehle se nahi hai - waisa hi rakha. Baaki sab same.
// FIX 2026-12-12 HOMEPAGE (2): 1) KROSSFORD mini-box se "Sample Before Bulk" hataya - uski jagah "Custom Made On Demand" lagaya. 2) Trust Boxes se "Sample first, then bulk" hataya - uski jagah "Written quotation on request" lagaya. 3) Neeche wale "Retail + Wholesale Both Available" box se MOQ numbers hataye - "Jackets 50+ / Biker Suit 25+ / Bags 100+" sirf B2B page pe honge, Homepage pe nahi. Sirf "Get Wholesale Quote" link rahega. Baaki sab same.
"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import ComboBanner from "@/components/ComboBanner";
import SaleBanner from "@/components/SaleBanner";
import AnnouncementsBanner from "@/components/AnnouncementsBanner";
import { products, findProductBySlug, getProductDesigns, CATEGORY_TREE, MAIN_CATEGORIES, categorySlug, subCategorySlug } from "@/lib/data/shop";
const BEST = products.filter((p) => String((p as any).badge || "").toUpperCase().replace(/[\s_-]+/g, "") === "BESTSELLER");
const REST = products.filter((p) => !BEST.includes(p));
const ALL_SORTED = [...BEST, ...REST];
const TOP8 = ALL_SORTED.slice(0, 8).map((p) => ({ slug: p.slug, name: p.name, tag: (p as any).badge ?? "", image: p.image ?? "" }));
const getTop8Images = (slug: string, fallback: string): string[] => { const found = findProductBySlug(slug); if (!found) return [fallback].filter(Boolean); const designs = getProductDesigns(found); const allDesignImages = (designs || []).flatMap((d: any) => d?.images || []).filter(Boolean); if (allDesignImages.length) return [...new Set(allDesignImages)].slice(0, 8); const all = [fallback, found?.image, ...(found?.gallery || [])].filter((x): x is string => Boolean(x)); return [...new Set(all)]; };
const LEATHER_TYPES = [
  { name: "Cow Leather", img: "/images/leather-cow.webp", colors: "Brown • Black • Tan • Natural", slug: "cow-leather" },
  { name: "Buffalo Leather", img: "/images/leather-buffalo.webp", colors: "Brown • Black • Tan • Natural", slug: "buffalo-leather" },
  { name: "Sheep Leather", img: "/images/leather-sheep.webp", colors: "Brown • Black • Tan • Natural", slug: "sheep-leather" },
  { name: "Goat Leather", img: "/images/leather-goat.webp", colors: "Brown • Black • Tan • Natural", slug: "goat-leather" },
  { name: "Camel Leather", img: "/images/leather-camel.webp", colors: "Brown • Black • Tan • Natural", slug: "camel-leather" },
];
const GROUP_META: Record<string, { key: string; icon: string; title: string; viewAll: string }> = {
  "Leather Accessories": { key: "accessories", icon: "✦", title: "Leather Accessories — Choose Your Accessory", viewAll: "View All Accessories →" },
  "Belts": { key: "belts", icon: "◆", title: "Belts — Choose Your Belt", viewAll: "View All Belts →" },
  "Wallets": { key: "wallets", icon: "◈", title: "Wallets — Choose Your Style", viewAll: "View All Wallets →" },
  "Handbags": { key: "handbags", icon: "✦", title: "Handbags — Choose Your Bag", viewAll: "View All Handbags →" },
  "Leather Jackets": { key: "jackets", icon: "◈", title: "Leather Jackets — Choose Your Jacket", viewAll: "View All Jackets →" },
  "Gift Sets": { key: "gift-sets", icon: "✦", title: "Gift Sets — Choose Your Gift Set", viewAll: "View All Gift Sets →" },
  "Luggage & Travel": { key: "luggage-travel", icon: "◆", title: "Luggage & Travel — Choose Your Travel Bag", viewAll: "View All Luggage & Travel →" },
  "Bikers & Car Racing Gear": { key: "racing-gear", icon: "🏁", title: "Bikers & Car Racing Gear — Choose Your Gear", viewAll: "View All Racing Gear →" },
  "Western / Hair-On": { key: "western-hair-on", icon: "✦", title: "Western / Hair-On — Choose Your Hair-On Style", viewAll: "View All Western / Hair-On →" },
};
const buildGroup = (name: string) => { const meta = GROUP_META[name] || { key: categorySlug(name), icon: "✦", title: `${name} — Choose Your ${name}`, viewAll: `View All ${name} →` }; return { key: meta.key, name, icon: meta.icon, title: meta.title, viewAll: meta.viewAll, viewAllHref: `/shop?category=${categorySlug(name)}`, subs: (CATEGORY_TREE[name] || []).map((sub) => ({ name: sub, href: `/shop?category=${categorySlug(name)}&sub=${subCategorySlug(sub)}`, slug: subCategorySlug(sub) })) }; };
const CATEGORY_GROUPS = (MAIN_CATEGORIES as readonly string[]).slice(0, 7).map((n) => buildGroup(n));
const LARGE_GROUPS = (MAIN_CATEGORIES as readonly string[]).slice(7).map((n) => buildGroup(n));
const TRUST_BOXES = [
  { title: "Premium Quality", desc: "Full-grain leather, quality checked", icon: "✓" },
  { title: "Retail Delivery", desc: "Retail delivery to Gulf, UK, USA, Europe", icon: "➤" },
  { title: "Clear Payment Terms", desc: "Retail 100% Advance • Confirmed in writing", icon: "✓" },
  { title: "WhatsApp + Email Support", desc: "Chat on WhatsApp or Email - Reply on working hours", icon: "◷" },
];
const REAL_COMBOS = [
  { title: "Bag + Wallet Set", desc: "Duffle / Messenger + RFID Wallet", slug: "combo-bag-wallet" },
  { title: "Jacket + Gloves Set", desc: "Leather Jacket + Gloves", slug: "combo-jacket-gloves" },
  { title: "Belt + Wallet Set", desc: "Belt + Wallet", slug: "combo-belt-wallet" },
];
const CAPSULE_BTN = "min-h-10 h-auto w-full sm:w-auto min-w-0 inline-flex items-center justify-center gap-1.5 px-2 sm:px-4 py-2 rounded-full bg-[#14110D] text-[#F5F1E8] hover:bg-[#C9A96A] hover:text-[#14110D] cursor-pointer text-center whitespace-normal break-words leading-tight transition-colors";
const CAPSULE_ACTIVE = "bg-[#C9A96A] text-[#14110D]";
const CAPSULE_IDLE = "bg-[#14110D] text-[#F5F1E8]";
const CAPSULE_BTN_LARGE = "min-h-10 h-auto w-full sm:w-auto min-w-0 inline-flex items-center justify-center gap-1.5 px-2 sm:px-4 py-2 rounded-full bg-[#14110D] text-[#F5F1E8] hover:bg-[#C9A96A] hover:text-[#14110D] cursor-pointer text-center whitespace-normal break-words leading-tight transition-colors";
const VIEW_BTN = "h-10 rounded-md bg-[#14110D] text-[#F5F1E8] hover:bg-[#C9A96A] hover:text-[#14110D] active:bg-[#C9A96A] active:text-[#14110D] text-xs font-normal uppercase tracking-[0.12em] flex items-center justify-center w-full transition-colors touch-manipulation relative z-10";
export default function Home() {
  const [siteSettings, setSiteSettings] = useState<{ combo_live?: boolean; sale_live?: boolean; announcements_live?: boolean } | null>(null);
  const [slideIndex, setSlideIndex] = useState<Record<string, number>>({});
  const [openSection, setOpenSection] = useState<string | null>(null);
  const pausedUntil = useRef<Record<string, number>>({});
  const touchStartX = useRef<number | null>(null);
  useEffect(() => { async function loadSettings() { try { const res = await fetch("/api/site-settings", { cache: "no-store" }); const data = await res.json(); setSiteSettings(data); } catch { setSiteSettings({ combo_live: false, sale_live: false, announcements_live: false }); } } loadSettings(); }, []);
  useEffect(() => { const t = setInterval(() => { const now = Date.now(); setSlideIndex((prev) => { const next = { ...prev }; let changed = false; TOP8.forEach((p) => { const total = getTop8Images(p.slug, p.image).length; if (total <= 1) return; if ((pausedUntil.current[p.slug] || 0) > now) return; next[p.slug] = ((prev[p.slug] ?? 0) + 1) % total; changed = true; }); return changed ? next : prev; }); }, 4000); return () => clearInterval(t); }, []);
  const manualGo = (slug: string, total: number, dir: 1 | -1) => { pausedUntil.current[slug] = Date.now() + 8000; setSlideIndex((prev) => ({ ...prev, [slug]: (((prev[slug] ?? 0) + dir + total) % total) })); };
  const goToIndex = (slug: string, idx: number) => { pausedUntil.current[slug] = Date.now() + 8000; setSlideIndex((prev) => ({ ...prev, [slug]: idx })); };
  const toggleSection = (key: string) => setOpenSection((v) => (v === key ? null : key));
  const openGroup = [...CATEGORY_GROUPS, ...LARGE_GROUPS].find((g) => g.key === openSection);
  const isLargeOpen = openGroup ? LARGE_GROUPS.some((g) => g.key === openGroup.key) : false;
  return (
    <main className="bg-[#F5F1E8] text-[#14110D] min-h-screen w-full max-w-full overflow-x-clip relative box-border">
      <section className="mx-auto max-w-7xl w-full px-4 lg:px-6 pt-6 pb-1 overflow-hidden min-w-0">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 sm:gap-2.5 min-w-0 w-full">
          {CATEGORY_GROUPS.map((c) => { const isOpen = openSection === c.key; return (<button key={c.name} onClick={() => toggleSection(c.key)} className={`${CAPSULE_BTN} ${isOpen ? CAPSULE_ACTIVE : CAPSULE_IDLE}`}><span className="text-xs shrink-0">{c.icon}</span><span className="font-normal text-xs uppercase tracking-[0.08em] sm:tracking-[0.12em]">{c.name}</span><span className="text-xs shrink-0">{isOpen ? "▲" : "▼"}</span></button>); })}
        </div>
        {openGroup && !isLargeOpen && (<div className="mt-2.5 border border-[#E8E0D0] rounded-md bg-white p-3"><p className="text-center text-[#14110D] font-normal text-xs tracking-[0.2em] uppercase mb-2.5">{openGroup.title}</p><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">{openGroup.subs.map((w) => (<Link key={w.name} href={w.href} className="min-w-0 border border-[#E8E0D0] rounded-md bg-white hover:border-[#C9A96A] transition-colors flex items-center justify-center px-2 py-3 text-center min-h-10"><span className="text-[#14110D] font-normal text-xs leading-snug">{w.name}</span></Link>))}</div><Link href={openGroup.viewAllHref} className="block text-center text-[#C9A96A] text-xs font-normal uppercase tracking-[0.2em] mt-3">{openGroup.viewAll}</Link></div>)}
      </section>
      <section className="mx-auto max-w-7xl w-full px-4 lg:px-6 pt-2 pb-1 overflow-hidden min-w-0">
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap sm:justify-center gap-2 sm:gap-2.5 min-w-0 w-full">
          {LARGE_GROUPS.map((c) => { const isOpen = openSection === c.key; return (<button key={c.name} onClick={() => toggleSection(c.key)} className={`${CAPSULE_BTN_LARGE} ${isOpen ? CAPSULE_ACTIVE : CAPSULE_IDLE}`}><span className="text-xs shrink-0">{c.icon}</span><span className="font-normal text-xs uppercase tracking-[0.08em] sm:tracking-[0.12em] leading-snug">{c.name}</span><span className="text-xs shrink-0">{isOpen ? "▲" : "▼"}</span></button>); })}
        </div>
        {openGroup && isLargeOpen && (<div className="mt-2.5 border border-[#E8E0D0] rounded-md bg-white p-3"><p className="text-center text-[#14110D] font-normal text-xs tracking-[0.2em] uppercase mb-2.5">{openGroup.title}</p><div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">{openGroup.subs.map((w) => (<Link key={w.name} href={w.href} className="min-w-0 border border-[#E8E0D0] rounded-md bg-white hover:border-[#C9A96A] transition-colors flex items-center justify-center px-2 py-3 text-center min-h-10"><span className="text-[#14110D] font-normal text-xs leading-snug">{w.name}</span></Link>))}</div><Link href={openGroup.viewAllHref} className="block text-center text-[#C9A96A] text-xs font-normal uppercase tracking-[0.2em] mt-3">{openGroup.viewAll}</Link></div>)}
      </section>
      {/* FIX 2026-12-13 HOMEPAGE B2B COMPACT: Sirf 1 line + 2 buttons. Detail / MOQ / Export terms sirf /b2b pe. */}
      <section className="mx-auto max-w-7xl w-full px-4 lg:px-6 pt-3 pb-1 overflow-hidden">
        <div className="rounded-md border border-[#C9A96A]/60 bg-[#14110D] text-[#F5F1E8] p-4 sm:p-5">
          <p className="text-center text-xs tracking-[0.2em] uppercase text-[#C9A96A]">B2B / Wholesale — White Label &amp; Custom Production</p>
          <h2 className="text-center text-lg sm:text-xl mt-2 break-words">For Brands, Shops &amp; Bulk Buyers</h2>
          <p className="text-center text-sm text-[#F5F1E8]/80 mt-2 leading-relaxed break-words">Sample First • Written Quotation • Bulk: 30-45 Working Days After Sample Approval • 50% Advance + 50% Before Dispatch</p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 mt-4"><a href="/b2b" className="h-10 px-5 rounded-md bg-[#C9A96A] text-[#14110D] hover:bg-[#F5F1E8] text-xs font-normal uppercase tracking-[0.12em] inline-flex items-center justify-center w-full sm:w-auto">Get Wholesale Quote →</a><a href="/contact" className="h-10 px-5 rounded-md border border-[#F5F1E8]/30 hover:border-[#C9A96A] text-xs font-normal uppercase tracking-[0.12em] inline-flex items-center justify-center w-full sm:w-auto">Book Private Consultation</a></div>
        </div>
      </section>
      {siteSettings?.combo_live === true && <ComboBanner />}
      {siteSettings?.sale_live === true && <SaleBanner />}
      {siteSettings?.announcements_live === true && <AnnouncementsBanner />}
      <section className="mx-auto max-w-7xl w-full px-4 lg:px-6 py-12 sm:py-16 overflow-hidden section-luxury">
        <hr className="divider-gold mb-8" />
        <div className="text-center mb-8 px-1"><p className="label-luxury">Honest Craft • Handcrafted • Built To Last</p><h2 className="mt-3 break-words">Start With Our Best Sellers</h2></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TOP8.map((p) => { const cardImages = getTop8Images(p.slug, p.image); const hasSlider = cardImages.length > 1; const curIdx = slideIndex[p.slug] ?? 0; const currentImage = hasSlider ? cardImages[curIdx % cardImages.length] : p.image; return (<div key={p.slug} className="min-w-0 card-luxury p-3 sm:p-4 overflow-hidden group flex flex-col"><Link href={`/product/${p.slug}`} className="block min-w-0"><div className="relative w-full aspect-video rounded-md mb-4 overflow-hidden bg-[#F5F1E8]" onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }} onTouchEnd={(e) => { if (touchStartX.current === null || !hasSlider) return; const diff = e.changedTouches[0].clientX - touchStartX.current; if (diff < -30) manualGo(p.slug, cardImages.length, 1); if (diff > 30) manualGo(p.slug, cardImages.length, -1); touchStartX.current = null; }}><img src={currentImage} alt={p.name} onError={(e) => { const t = e.currentTarget as HTMLImageElement; if (!t.src.endsWith("/images/D2-Bifold-Black-Plain-Front.jpg")) t.src = "/images/D2-Bifold-Black-Plain-Front.jpg"; }} className="w-full h-full object-cover rounded-md group-hover:scale-105 transition-transform" />{hasSlider && (<><button aria-label="Previous Image" onClick={(e) => { e.preventDefault(); e.stopPropagation(); manualGo(p.slug, cardImages.length, -1); }} className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#14110D]/70 hover:bg-[#C9A96A] hover:text-[#14110D] text-[#F5F1E8] w-8 h-8 rounded-full flex items-center justify-center text-xl font-normal leading-none z-10 shrink-0">‹</button><button aria-label="Next Image" onClick={(e) => { e.preventDefault(); e.stopPropagation(); manualGo(p.slug, cardImages.length, 1); }} className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#14110D]/70 hover:bg-[#C9A96A] hover:text-[#14110D] text-[#F5F1E8] w-8 h-8 rounded-full flex items-center justify-center text-xl font-normal leading-none z-10 shrink-0">›</button><div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">{cardImages.map((_, i) => (<button key={i} aria-label={`Go to image ${i + 1}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); goToIndex(p.slug, i); }} className={`h-2 rounded-full cursor-pointer transition-all ${i === (curIdx % cardImages.length) ? "bg-[#C9A96A] w-4" : "bg-white/60 w-2"}`} />))}</div><span className="absolute top-2 right-2 bg-[#14110D]/70 text-[#F5F1E8] text-xs px-2 py-1 rounded-full whitespace-nowrap">{(curIdx % cardImages.length) + 1} / {cardImages.length}</span></>)}</div></Link><div className="min-w-0 flex-1"><span className="text-xs tracking-[0.2em] uppercase text-[#C9A96A] font-normal break-words">{p.tag}</span><Link href={`/product/${p.slug}`}><h3 className="mt-1 hover:text-[#C9A96A] leading-snug break-words">{p.name}</h3></Link></div><div className="mt-4 pt-3 border-t border-[#E8E0D0]"><Link href={`/product/${p.slug}`} className={VIEW_BTN}>View →</Link></div></div>); })}
        </div>
        <div className="text-center mt-8 px-1"><Link href="/shop" className="btn-luxury max-w-full break-words">View All Products →</Link></div>
      </section>
      <section className="mx-auto max-w-7xl w-full px-4 lg:px-6 py-12 sm:py-16 overflow-hidden">
        <hr className="divider-gold mb-8" />
        <div className="flex items-center gap-4 mb-4"><span className="h-px flex-1 bg-[#C9A96A]/30" /><p className="text-[#14110D] text-xs sm:text-sm font-normal text-center leading-snug">Select a Leather Type to craft your finished product.</p><span className="h-px flex-1 bg-[#C9A96A]/30" /></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {LEATHER_TYPES.map((h) => (<div key={h.name} className="min-w-0 card-luxury overflow-hidden text-center flex flex-col"><Link href="/shop" className="block"><div className="relative w-full aspect-video overflow-hidden shrink-0"><img src={h.img} alt={h.name} onError={(e) => { const t = e.currentTarget as HTMLImageElement; if (!t.src.endsWith("/images/D2-Bifold-Black-Plain-Front.jpg")) t.src = "/images/D2-Bifold-Black-Plain-Front.jpg"; }} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform" /></div></Link><div className="p-3 min-w-0 flex flex-col justify-center shrink-0 flex-1"><p className="text-[#14110D] font-normal text-xs sm:text-sm break-words">{h.name}</p><p className="text-xs text-[#14110D]/70 mt-1 break-words leading-snug">{h.colors}</p><p className="text-xs text-[#14110D] mt-2 border border-[#E8E0D0] inline-block self-center px-2 py-0.5 rounded-md">View Product</p></div></div>))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl w-full px-4 lg:px-6 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-hidden">
        <div className="min-w-0 text-center lg:text-left"><p className="label-luxury break-words leading-relaxed">Premium Full-Grain Leather Goods &amp; Apparel</p><h2 className="mt-2 break-words">KROSSFORD</h2><p className="text-sm text-[#14110D]/70 mt-3 leading-relaxed break-words">Handcrafted leather bags, wallets and belts. Custom logo and name engraving available.</p><div className="grid grid-cols-2 gap-3 sm:gap-4 mt-5 text-center"><div className="min-w-0"><p className="text-[#14110D] font-normal text-sm break-words">Genuine Leather</p><p className="text-xs text-[#14110D]/70 mt-1 break-words leading-relaxed">Full-grain, genuine leather. Leather type confirmed in writing before you order.</p></div><div className="min-w-0"><p className="text-[#14110D] font-normal text-sm break-words">Handicraft</p><p className="text-xs text-[#14110D]/70 mt-1 break-words leading-relaxed">Handcrafted with strong hand-finishing, built for long life.</p></div><div className="min-w-0"><p className="text-[#14110D] font-normal text-sm break-words">Custom Made On Demand</p><p className="text-xs text-[#14110D]/70 mt-1 break-words leading-relaxed">Custom Logo Available - KROSSFORD</p></div><div className="min-w-0"><p className="text-xs text-[#14110D]/70 mt-1 break-words leading-relaxed">✓ Handcrafted by Master Artisans<br />✓ Quality Checked Before Dispatch</p></div></div><Link href="/contact" className="btn-luxury max-w-full break-words mt-6">Book Private Consultation</Link></div>
        <div className="min-w-0"><h2 className="text-center break-words">Our Story</h2><p className="text-center label-luxury break-words leading-relaxed mt-2">Of Passion And Purpose</p><div className="grid grid-cols-2 gap-2.5 sm:gap-3 mt-3"><img src="/images/our-story-1-journal-shiny.jpg" alt="Crafting leather" className="w-full aspect-video object-cover rounded-md min-w-0" /><img src="/images/our-story-2-messenger-shiny.jpg" alt="Measuring leather" className="w-full aspect-video object-cover rounded-md min-w-0" /><img src="/images/our-story-3-belt-shiny.jpg" alt="Hand stitching" className="w-full aspect-video object-cover rounded-md min-w-0" /><img src="/images/our-story-4-closeup-shiny.jpg" alt="Finished wallet" className="w-full aspect-video object-cover rounded-md min-w-0" /></div></div>
        <div className="min-w-0 md:col-span-2 lg:col-span-1"><h2 className="text-center break-words">Bespoke Luxury</h2><div className="grid grid-cols-2 gap-2.5 sm:gap-3 mt-3"><img src="/images/bespoke-1-duffle-shiny.jpg" alt="Bespoke work" className="w-full aspect-video object-cover rounded-md min-w-0" /><img src="/images/bespoke-2-jacket-shiny.jpg" alt="Bespoke work" className="w-full aspect-video object-cover rounded-md min-w-0" /><img src="/images/bespoke-3-open-messenger-shiny.jpg" alt="Bespoke work" className="w-full aspect-video object-cover rounded-md min-w-0" /><img src="/images/bespoke-4-gift-box-shiny.jpg" alt="Bespoke work" className="w-full aspect-video object-cover rounded-md min-w-0" /></div></div>
      </section>
      <section className="mx-auto max-w-7xl w-full px-4 lg:px-6 pb-28 sm:pb-16 overflow-hidden"><h2 className="text-center break-words">Why Shop With Us</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-6">{TRUST_BOXES.map((c) => (<div key={c.title} className="min-w-0 card-luxury p-3 sm:p-4 text-center"><p className="text-[#C9A96A] text-2xl">{c.icon}</p><p className="text-[#14110D] font-normal text-xs sm:text-sm mt-2 break-words leading-snug">{c.title}</p><p className="text-xs text-[#14110D]/70 mt-1 leading-relaxed break-words">{c.desc}</p></div>))}</div></section>
      <section className="mx-auto max-w-7xl w-full px-4 lg:px-6 pt-6 pb-6 text-center overflow-hidden"><h2 className="text-center break-words">Combo Deals</h2><p className="text-xs text-[#14110D]/70 mb-4 break-words">Real Combo Sets — Save More With Sets</p><div className="grid grid-cols-1 sm:grid-cols-3 gap-8">{REAL_COMBOS.map((c) => (<div key={c.title} className="min-w-0 card-luxury p-4 text-center flex flex-col"><Link href="/combo-deals" className="flex-1"><p className="text-[#14110D] font-normal text-sm break-words">{c.title}</p><p className="text-xs text-[#14110D]/70 mt-1 break-words">{c.desc}</p><p className="text-xs font-normal text-[#C9A96A] uppercase tracking-[0.2em] mt-2">View Combo →</p></Link></div>))}</div><Link href="/combo-deals" className="btn-luxury max-w-full break-words mt-5">View All Combo Deals →</Link></section>
    </main>
  );
}