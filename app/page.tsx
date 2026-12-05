// FOLDER: app
// FILE: page.tsx
// ORDER: Navbar -> ROW 1: 5 Buttons CAPSULE -> ROW 2: Bikers & Car Racing Gear CAPSULE -> CLICK PE SIRF 1 BOX KHULEGA -> BEST SELLERS 8 -> LEATHER TYPES 5 -> KROSSFORD + Our Story + Bespoke + Reviews -> Why Krossford -> Combo Deals -> Trust Boxes
// BUTTON STYLE LOCKED: CAPSULE - rounded-full - CHOTA SIZE - h-10 - px-4 - text-xs - Upar aur Neeche dono rows SAME capsule - Reference Image wala size
// GOOGLE STANDARD RULE LOCKED:
//   Home / Listing card pe sirf Image + Name + View Product hota hai - Wahan ADD-ON NAHI hota
//   ADD-ON / Frequently Bought Together sirf PRODUCT PAGE pe hota hai - Add to Cart ke neeche - Is liye Home se ADD-ON hata diya
// CLICK RULE: Shuru me SAB BAND - 1 button click = sirf uska box khulega - Dusra click = pehla band
// GEAR RULE: Bikers & Car Racing Gear - Suits nahi
// TOP 8 ONLY ON FRONT
// NO WhatsApp - NO AI Chatbot - NO Copyright - Yahan NO Top Banner - Wo Navbar me hai
// LEATHER PRODUCTS / LEATHER TYPE - NO Hides - NO Horse
// LEATHER IMAGES: leather-cow.webp, leather-buffalo.webp, leather-sheep.webp, leather-goat.webp, leather-camel.webp
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import ComboBanner from "@/components/ComboBanner";
import SaleBanner from "@/components/SaleBanner";
import AnnouncementsBanner from "@/components/AnnouncementsBanner";
import { products, findProductBySlug, getProductDesigns } from "@/lib/data/shop";

const BEST = products.filter((p) => String((p as any).badge || "").toUpperCase().replace(/[\s_-]+/g, "") === "BESTSELLER");
const REST = products.filter((p) => !BEST.includes(p));
const ALL_SORTED = [...BEST, ...REST];
const isWalletProduct = (p: any) => {
  const s = `${p.slug} ${p.name}`.toLowerCase();
  return s.includes("wallet") || s.includes("card-holder") || s.includes("card holder") || s.includes("trifold") || s.includes("bifold");
};
const firstWallet = ALL_SORTED.find((p) => isWalletProduct(p));
const nonWallets = ALL_SORTED.filter((p) => !isWalletProduct(p));
const otherWallets = ALL_SORTED.filter((p) => isWalletProduct(p) && p !== firstWallet);
const TOP8 = [...(firstWallet ? [firstWallet] : []), ...nonWallets, ...otherWallets].slice(0, 8).map((p) => ({
  slug: p.slug,
  name: p.name,
  tag: (p as any).badge ?? "",
  image: p.image ?? "",
  price: (p as any).price ?? 0,
}));

const getTop8Images = (slug: string, fallback: string): string[] => {
  const found = findProductBySlug(slug);
  if (!found) return [fallback].filter(Boolean);
  const designs = getProductDesigns(found);
  const first = designs?.[0]?.images?.length ? designs[0].images : [];
  if (first.length) return [...new Set(first.filter(Boolean))];
  const all = [fallback, found?.image, ...(found?.gallery || [])].filter((x): x is string => Boolean(x));
  return [...new Set(all)];
};

const LEATHER_TYPES = [
  { name: "Cow Leather", img: "/images/leather-cow.webp", colors: "Brown • Black • Tan • Natural", slug: "cow-leather" },
  { name: "Buffalo Leather", img: "/images/leather-buffalo.webp", colors: "Brown • Black • Tan • Natural", slug: "buffalo-leather" },
  { name: "Sheep Leather", img: "/images/leather-sheep.webp", colors: "Brown • Black • Tan • Natural", slug: "sheep-leather" },
  { name: "Goat Leather", img: "/images/leather-goat.webp", colors: "Brown • Black • Tan • Natural", slug: "goat-leather" },
  { name: "Camel Leather", img: "/images/leather-camel.webp", colors: "Brown • Black • Tan • Natural", slug: "camel-leather" },
];

const CATEGORY_GROUPS = [
  {
    key: "accessories",
    name: "Leather Accessories",
    icon: "✦",
    title: "Leather Accessories — Choose Your Accessory",
    viewAll: "View All Accessories →",
    viewAllHref: "/shop?search=accessories",
    subs: [
      { name: "Table Mat", href: "/shop?search=table%20mat", slug: "table-mat" },
      { name: "Mouse Pad", href: "/shop?search=mouse%20pad", slug: "mouse-pad" },
      { name: "Coaster Set", href: "/shop?search=coaster", slug: "coaster-set" },
      { name: "Keychain", href: "/shop?search=keychain", slug: "keychain" },
      { name: "Passport Holder", href: "/shop?search=passport", slug: "passport-holder" },
      { name: "Desk Organizer", href: "/shop?search=desk%20organizer", slug: "desk-organizer" },
    ],
  },
  {
    key: "belts",
    name: "Belts",
    icon: "▭",
    title: "Belts — Choose Your Belt",
    viewAll: "View All Belts →",
    viewAllHref: "/shop?category=Belts",
    subs: [
      { name: "Casual Belt", href: "/shop?category=Belts&search=casual", slug: "casual-belt" },
      { name: "Formal Belt", href: "/shop?category=Belts&search=formal", slug: "formal-belt" },
      { name: "Western Belt", href: "/shop?category=Belts&search=western", slug: "western-belt" },
      { name: "Braided Belt", href: "/shop?category=Belts&search=braided", slug: "braided-belt" },
    ],
  },
  {
    key: "wallets",
    name: "Wallets",
    icon: "▭",
    title: "Wallets — Choose Your Style",
    viewAll: "View All Wallets →",
    viewAllHref: "/shop?category=Wallets",
    subs: [
      { name: "Slim Card Holder", href: "/shop?category=Wallets&search=card%20holder", slug: "slim-card-holder" },
      { name: "Bifold Wallet", href: "/shop?category=Wallets&search=bifold", slug: "bifold-wallet" },
      { name: "Mini Long Wallet", href: "/shop?category=Wallets&search=mini", slug: "mini-long-wallet" },
      { name: "Long Wallets", href: "/shop?category=Wallets&search=long", slug: "long-wallet" },
    ],
  },
  {
    key: "handbags",
    name: "Handbags",
    icon: "◻",
    title: "Handbags — Choose Your Bag",
    viewAll: "View All Handbags →",
    viewAllHref: "/shop?category=Handbags",
    subs: [
      { name: "Tote Bag", href: "/shop?category=Handbags&search=tote", slug: "tote-bag" },
      { name: "Crossbody Bag", href: "/shop?category=Handbags&search=crossbody", slug: "crossbody-bag" },
      { name: "Shoulder Bag", href: "/shop?category=Handbags&search=shoulder", slug: "shoulder-bag" },
      { name: "Messenger Bag", href: "/shop?category=Handbags&search=messenger", slug: "messenger-bag" },
    ],
  },
  {
    key: "jackets",
    name: "Leather Jackets",
    icon: "◈",
    title: "Leather Jackets — Choose Your Jacket",
    viewAll: "View All Jackets →",
    viewAllHref: "/shop?category=Jackets",
    subs: [
      { name: "Biker Jacket", href: "/shop?category=Jackets&search=biker", slug: "biker-jacket" },
      { name: "Bomber Jacket", href: "/shop?category=Jackets&search=bomber", slug: "bomber-jacket" },
      { name: "Casual Jacket", href: "/shop?category=Jackets&search=casual", slug: "casual-jacket" },
      { name: "Vintage Jacket", href: "/shop?category=Jackets&search=vintage", slug: "vintage-jacket" },
    ],
  },
];

const LARGE_GROUPS = [
  {
    key: "racing-gear",
    name: "Bikers & Car Racing Gear",
    icon: "🏁",
    title: "Bikers & Car Racing Gear — Choose Your Gear",
    viewAll: "View All Racing Gear →",
    viewAllHref: "/shop?search=racing%20gear",
    subs: [
      { name: "Racing Gloves", href: "/shop?search=racing%20gloves", slug: "racing-gloves" },
      { name: "Racing Boots", href: "/shop?search=racing%20boots", slug: "racing-boots" },
      { name: "Racing Jacket", href: "/shop?search=racing%20jacket", slug: "racing-jacket" },
      { name: "Racing Pants", href: "/shop?search=racing%20pants", slug: "racing-pants" },
      { name: "Biker Suit", href: "/shop?search=biker%20suit", slug: "biker-suit" },
      { name: "Car Racing Suit", href: "/shop?search=car%20racing%20suit", slug: "car-racing-suit" },
    ],
  },
];

const TRUST_BOXES = [
  { title: "Premium Quality", desc: "High-grade genuine leather, quality checked", icon: "✓" },
  { title: "Worldwide Shipping", desc: "Fast & reliable delivery worldwide", icon: "➤" },
  { title: "Wholesale Prices", desc: "Bulk pricing for B2B & wholesale orders", icon: "◈" },
  { title: "Secure Payments", desc: "Safe & secured transactions guaranteed", icon: "✓" },
  { title: "24/7 Support", desc: "Dedicated support team available anytime", icon: "◷" },
];

const REAL_COMBOS = [
  { title: "Bag + Wallet Set", desc: "Duffle / Messenger + RFID Wallet", slug: "combo-bag-wallet" },
  { title: "Jacket + Gloves Set", desc: "Leather Jacket + Gloves", slug: "combo-jacket-gloves" },
  { title: "Belt + Wallet Set", desc: "Belt + Wallet", slug: "combo-belt-wallet" },
];

// CAPSULE SIZE - REFERENCE IMAGE WALA - SAB BUTTONS KE LIYE EK HI CLASS
const CAPSULE_BTN = "h-10 w-auto shrink-0 inline-flex items-center justify-center gap-2 px-4 rounded-full border bg-zinc-950 cursor-pointer whitespace-nowrap transition-colors";
const CAPSULE_ACTIVE = "border-yellow-600 bg-yellow-600/10";
const CAPSULE_IDLE = "border-yellow-600/30 hover:border-yellow-600";

export default function Home() {
  const [siteSettings, setSiteSettings] = useState<{ combo_live?: boolean; sale_live?: boolean; announcements_live?: boolean } | null>(null);
  const [slideIndex, setSlideIndex] = useState<Record<string, number>>({});
  const [openSection, setOpenSection] = useState<string | null>(null);
  const pausedUntil = useRef<Record<string, number>>({});
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch("/api/site-settings", { cache: "no-store" });
        const data = await res.json();
        setSiteSettings(data);
      } catch {
        setSiteSettings({ combo_live: false, sale_live: false, announcements_live: false });
      }
    }
    loadSettings();
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      const now = Date.now();
      setSlideIndex((prev) => {
        const next = { ...prev };
        let changed = false;
        TOP8.forEach((p) => {
          const total = getTop8Images(p.slug, p.image).length;
          if (total <= 1) return;
          if ((pausedUntil.current[p.slug] || 0) > now) return;
          next[p.slug] = ((prev[p.slug] ?? 0) + 1) % total;
          changed = true;
        });
        return changed ? next : prev;
      });
    }, 4000);
    return () => clearInterval(t);
  }, []);

  const manualGo = (slug: string, total: number, dir: 1 | -1) => {
    pausedUntil.current[slug] = Date.now() + 8000;
    setSlideIndex((prev) => ({ ...prev, [slug]: (((prev[slug] ?? 0) + dir + total) % total) }));
  };
  const goToIndex = (slug: string, idx: number) => {
    pausedUntil.current[slug] = Date.now() + 8000;
    setSlideIndex((prev) => ({ ...prev, [slug]: idx }));
  };
  const toggleSection = (key: string) => setOpenSection((v) => (v === key ? null : key));
  const openGroup = [...CATEGORY_GROUPS, ...LARGE_GROUPS].find((g) => g.key === openSection);
  const isLargeOpen = openGroup ? LARGE_GROUPS.some((g) => g.key === openGroup.key) : false;

  return (
    <main className="bg-zinc-950 text-white min-h-screen w-full max-w-full overflow-x-clip relative box-border">

      {/* ROW 1 - 5 CAPSULE BUTTONS - REFERENCE SIZE - h-10 px-4 text-xs */}
      <section className="mx-auto max-w-7xl w-full px-3 sm:px-4 lg:px-6 pt-3 pb-1 overflow-hidden">
        <div className="flex flex-wrap justify-center gap-2.5">
          {CATEGORY_GROUPS.map((c) => {
            const isOpen = openSection === c.key;
            return (
              <button key={c.name} onClick={() => toggleSection(c.key)} className={`${CAPSULE_BTN} ${isOpen ? CAPSULE_ACTIVE : CAPSULE_IDLE}`}>
                <span className="text-yellow-600 text-xs shrink-0">{c.icon}</span>
                <span className="text-yellow-200 font-bold text-xs">{c.name}</span>
                <span className="text-yellow-600 text-xs shrink-0">{isOpen ? "▲" : "▼"}</span>
              </button>
            );
          })}
        </div>
        {openGroup && !isLargeOpen && (
          <div className="mt-2.5 border border-yellow-600/40 rounded-md bg-zinc-950 p-3">
            <p className="text-center text-yellow-200 font-bold text-xs tracking-widest uppercase mb-2.5">{openGroup.title}</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {openGroup.subs.map((w) => (
                <Link key={w.name} href={w.href} className="min-w-0 border border-yellow-600/30 rounded-md bg-black hover:border-yellow-600 transition-colors flex items-center justify-center px-2 py-3 text-center min-h-12">
                  <span className="text-yellow-200 font-bold text-xs leading-snug">{w.name}</span>
                </Link>
              ))}
            </div>
            <Link href={openGroup.viewAllHref} className="block text-center text-yellow-600 text-xs font-bold uppercase tracking-widest mt-3">{openGroup.viewAll}</Link>
          </div>
        )}
      </section>

      {/* ROW 2 - BIKERS CAPSULE BUTTON - ROW 1 WALA HI SIZE - h-10 px-4 text-xs */}
      <section className="mx-auto max-w-7xl w-full px-3 sm:px-4 lg:px-6 pt-2 pb-1 overflow-hidden">
        <div className="flex flex-wrap justify-center gap-2.5">
          {LARGE_GROUPS.map((c) => {
            const isOpen = openSection === c.key;
            return (
              <button key={c.name} onClick={() => toggleSection(c.key)} className={`${CAPSULE_BTN} ${isOpen ? CAPSULE_ACTIVE : CAPSULE_IDLE}`}>
                <span className="text-yellow-600 text-xs shrink-0">{c.icon}</span>
                <span className="text-yellow-200 font-bold text-xs">{c.name}</span>
                <span className="text-yellow-600 text-xs shrink-0">{isOpen ? "▲" : "▼"}</span>
              </button>
            );
          })}
        </div>
        {openGroup && isLargeOpen && (
          <div className="mt-2.5 border border-yellow-600/40 rounded-md bg-zinc-950 p-3">
            <p className="text-center text-yellow-200 font-bold text-xs tracking-widest uppercase mb-2.5">{openGroup.title}</p>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5">
              {openGroup.subs.map((w) => (
                <Link key={w.name} href={w.href} className="min-w-0 border border-yellow-600/30 rounded-md bg-black hover:border-yellow-600 transition-colors flex items-center justify-center px-2 py-3 text-center min-h-12">
                  <span className="text-yellow-200 font-bold text-xs leading-snug">{w.name}</span>
                </Link>
              ))}
            </div>
            <Link href={openGroup.viewAllHref} className="block text-center text-yellow-600 text-xs font-bold uppercase tracking-widest mt-3">{openGroup.viewAll}</Link>
          </div>
        )}
      </section>

      {siteSettings?.combo_live === true && <ComboBanner />}
      {siteSettings?.sale_live === true && <SaleBanner />}
      {siteSettings?.announcements_live === true && <AnnouncementsBanner />}

      {/* BEST SELLERS - SIRF VIEW BUTTON - NO ADD-ON - GOOGLE STANDARD */}
      <section className="mx-auto max-w-7xl w-full px-3 sm:px-4 lg:px-6 py-6 sm:py-8 overflow-hidden">
        <div className="text-center mb-6 px-1">
          <h2 className="text-lg sm:text-xl uppercase tracking-widest break-words">Start With Our Best Sellers</h2>
          <p className="text-xs text-zinc-400 tracking-widest uppercase mt-2 break-words">Honest Craft • Handcrafted • Built To Last</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {TOP8.map((p) => {
            const cardImages = getTop8Images(p.slug, p.image);
            const hasSlider = cardImages.length > 1;
            const curIdx = slideIndex[p.slug] ?? 0;
            const currentImage = hasSlider ? cardImages[curIdx % cardImages.length] : p.image;
            return (
            <div key={p.slug} className="min-w-0 border border-zinc-800 rounded-lg p-3 sm:p-4 bg-zinc-950 hover:border-yellow-600 transition-colors overflow-hidden group flex flex-col">
              <Link href={`/product/${p.slug}`} className="block min-w-0">
                <div
                  className="relative w-full aspect-video rounded-md mb-4 overflow-hidden bg-zinc-900"
                  onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
                  onTouchEnd={(e) => {
                    if (touchStartX.current === null || !hasSlider) return;
                    const diff = e.changedTouches[0].clientX - touchStartX.current;
                    if (diff < -30) manualGo(p.slug, cardImages.length, 1);
                    if (diff > 30) manualGo(p.slug, cardImages.length, -1);
                    touchStartX.current = null;
                  }}
                >
                  <img src={currentImage} alt={p.name} className="w-full h-full object-cover rounded-md group-hover:scale-105 transition-transform" />
                  {hasSlider && (
                    <>
                      <button aria-label="Previous Image" onClick={(e) => { e.preventDefault(); e.stopPropagation(); manualGo(p.slug, cardImages.length, -1); }} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-yellow-600 hover:text-black text-white w-8 h-8 rounded-full flex items-center justify-center text-xl font-bold leading-none z-10 shrink-0">‹</button>
                      <button aria-label="Next Image" onClick={(e) => { e.preventDefault(); e.stopPropagation(); manualGo(p.slug, cardImages.length, 1); }} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-yellow-600 hover:text-black text-white w-8 h-8 rounded-full flex items-center justify-center text-xl font-bold leading-none z-10 shrink-0">›</button>
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                        {cardImages.map((_, i) => (
                          <button key={i} aria-label={`Go to image ${i + 1}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); goToIndex(p.slug, i); }} className={`h-2 rounded-full cursor-pointer transition-all ${i === (curIdx % cardImages.length) ? "bg-yellow-600 w-4" : "bg-white/60 w-2"}`} />
                        ))}
                      </div>
                      <span className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full whitespace-nowrap">{(curIdx % cardImages.length) + 1} / {cardImages.length}</span>
                    </>
                  )}
                </div>
              </Link>
              <div className="min-w-0 flex-1">
                <span className="text-xs tracking-widest uppercase text-yellow-600 font-bold break-words">{p.tag}</span>
                <Link href={`/product/${p.slug}`}><h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider mt-1 hover:text-yellow-600 leading-snug break-words">{p.name}</h3></Link>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-800">
                <Link href={`/product/${p.slug}`} className="h-10 rounded bg-yellow-600 text-black hover:bg-yellow-200 text-xs font-bold uppercase tracking-wider flex items-center justify-center whitespace-nowrap w-full">View →</Link>
              </div>
            </div>
            );
          })}
        </div>
        <div className="text-center mt-8 px-1">
          <Link href="/shop" className="inline-block max-w-full bg-yellow-600 text-black text-xs uppercase tracking-widest font-bold px-6 sm:px-8 py-3.5 rounded hover:bg-yellow-200 break-words">View All Products →</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl w-full px-3 sm:px-4 lg:px-6 py-6 sm:py-8 overflow-hidden">
        <div className="flex items-center gap-4 mb-4">
          <span className="h-px flex-1 bg-yellow-600/40" />
          <p className="text-white text-xs sm:text-sm font-bold whitespace-nowrap">Select a Leather Type to craft your finished product.</p>
          <span className="h-px flex-1 bg-yellow-600/40" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
          {LEATHER_TYPES.map((h) => (
            <div key={h.name} className="min-w-0 border border-yellow-600/30 rounded-md overflow-hidden bg-zinc-950 hover:border-yellow-600 transition-colors group text-center flex flex-col">
              <Link href="/shop" className="block">
                <div className="relative w-full aspect-video overflow-hidden shrink-0">
                  <img src={h.img} alt={h.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
              </Link>
              <div className="p-2 min-w-0 flex flex-col justify-center shrink-0 flex-1">
                <p className="text-yellow-200 font-bold text-xs sm:text-sm break-words">{h.name}</p>
                <p className="text-xs text-zinc-300 mt-1 break-words leading-snug">{h.colors}</p>
                <p className="text-xs text-zinc-400 mt-2 border border-zinc-700 inline-block self-center px-2 py-0.5 rounded whitespace-nowrap">View Product</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl w-full px-3 sm:px-4 lg:px-6 py-8 sm:py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 overflow-hidden">
        <div className="min-w-0 text-center lg:text-left">
          <p className="text-xs tracking-widest uppercase text-yellow-200 break-words leading-relaxed">Premium Full-Grain Leather Goods - Retail + Wholesale</p>
          <h2 className="text-5xl sm:text-6xl font-black mt-2 break-words text-yellow-600">KROSSFORD</h2>
          <p className="text-sm text-zinc-300 mt-3 leading-relaxed break-words">Handcrafted leather bags, wallets and belts. Order a paid sample first, then order bulk with confidence. Custom logo and name engraving available.</p>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-5 text-center">
            <div className="min-w-0"><p className="text-yellow-200 font-bold text-sm break-words">Genuine Leather</p><p className="text-xs text-zinc-400 mt-1 break-words leading-relaxed">Full-grain, genuine leather. Leather type confirmed in writing before you order.</p></div>
            <div className="min-w-0"><p className="text-yellow-200 font-bold text-sm break-words">Handicraft</p><p className="text-xs text-zinc-400 mt-1 break-words leading-relaxed">Handcrafted with strong hand-finishing, built for long life.</p></div>
            <div className="min-w-0"><p className="text-yellow-200 font-bold text-sm break-words">Sample Before Bulk</p><p className="text-xs text-zinc-400 mt-1 break-words leading-relaxed">Custom Logo Available - KROSSFORD</p></div>
            <div className="min-w-0"><p className="text-xs text-zinc-300 mt-1 break-words leading-relaxed">✓ Handcrafted by Master Artisans<br />✓ Lifetime Craftsmanship Promise</p></div>
          </div>
          <Link href="/contact" className="inline-block max-w-full bg-yellow-200 text-black text-sm font-bold px-5 sm:px-6 py-2.5 rounded mt-6 break-words">Book Private Consultation</Link>
        </div>
        <div className="min-w-0">
          <h2 className="text-center text-yellow-200 tracking-widest uppercase text-base sm:text-lg break-words">Our Story</h2>
          <p className="text-center text-xs tracking-widest uppercase text-zinc-400 break-words leading-relaxed">Of Passion And Purpose<br />Sample Before Bulk</p>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mt-3">
            <img src="/images/leather-journal.jpg" alt="Crafting leather" className="w-full aspect-video object-cover rounded min-w-0" />
            <img src="/images/leather-messenger-bag.jpg" alt="Measuring leather" className="w-full aspect-video object-cover rounded min-w-0" />
            <img src="/images/belt.jpg" alt="Hand stitching" className="w-full aspect-video object-cover rounded min-w-0" />
            <img src="/images/w1-1.jpg" alt="Finished wallet" className="w-full aspect-video object-cover rounded min-w-0" />
          </div>
        </div>
        <div className="min-w-0 md:col-span-2 lg:col-span-1">
          <h2 className="text-center text-yellow-200 tracking-widest uppercase text-base sm:text-lg break-words">Bespoke Luxury</h2>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mt-3">
            <img src="/images/leather-duffle-bag.jpg" alt="Bespoke work" className="w-full aspect-video object-cover rounded min-w-0" />
            <img src="/images/biker-jacket.jpg" alt="Bespoke work" className="w-full aspect-video object-cover rounded min-w-0" />
            <img src="/images/crossbody-messenger-bag2.jpg" alt="Bespoke work" className="w-full aspect-video object-cover rounded min-w-0" />
            <img src="/images/leather-tote-bag.jpg" alt="Bespoke work" className="w-full aspect-video object-cover rounded min-w-0" />
          </div>
          <h3 className="text-center text-yellow-200 tracking-widest uppercase text-sm mt-5 break-words">Customer Reviews</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            <div className="min-w-0 border border-zinc-800 rounded p-4 bg-zinc-950 text-center">
              <p className="text-yellow-200">★★★★★</p>
              <p className="text-xs text-zinc-200 mt-2 leading-relaxed break-words">“The leather quality is outstanding. Genuine, durable, and exactly as described. Perfect for our boutique line.”</p>
              <p className="text-xs text-zinc-400 mt-2 break-words">— Sarah M., Boutique Owner</p>
            </div>
            <div className="min-w-0 border border-zinc-800 rounded p-4 bg-zinc-950 text-center">
              <p className="text-yellow-200">★★★★★</p>
              <p className="text-xs text-zinc-200 mt-2 leading-relaxed break-words">Excellent bulk order process and reliable shipping. Quality stays consistent every time — highly recommend!</p>
              <p className="text-xs text-zinc-400 mt-2 break-words">— James L., Retail Owner</p>
            </div>
          </div>
          <p className="text-center text-xs text-zinc-400 mt-3">Early Feedback</p>
          <Link href="/shop" className="block text-center bg-yellow-200 text-black text-xs font-bold uppercase tracking-widest py-2.5 rounded mt-2 break-words">Leave A Review / See Reviews</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl w-full px-3 sm:px-4 lg:px-6 pb-8 sm:pb-10 text-center overflow-hidden">
        <h2 className="text-yellow-200 tracking-widest uppercase font-bold break-words">Why Krossford</h2>
        <p className="text-sm text-zinc-300 mt-2 break-words px-1">Follow us for new products, leather products and combo deals.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-3 text-yellow-200">
          <a href="https://www.facebook.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 border border-yellow-600 rounded-full flex items-center justify-center shrink-0">f</a>
          <a href="https://www.instagram.com/krossford.enterprises/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 border border-yellow-600 rounded-full flex items-center justify-center shrink-0">◎</a>
          <a href="https://www.pinterest.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-8 h-8 border border-yellow-600 rounded-full flex items-center justify-center shrink-0">P</a>
          <a href="https://www.linkedin.com/in/krossford-enterprises/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 border border-yellow-600 rounded-full flex items-center justify-center shrink-0">in</a>
        </div>
        <p className="text-sm text-zinc-400 mt-3 break-words">@krossford</p>
        <div className="mt-6 border border-yellow-600/30 rounded-lg p-4 sm:p-6 bg-zinc-950">
          <p className="text-sm uppercase tracking-widest break-words">Retail + Wholesale Both Available</p>
          <p className="text-xs text-zinc-400 mt-2 break-words leading-relaxed">Retail: 1 Piece - Shop Directly. Wholesale: MOQ Applies - Jackets 50+, Biker Suit 25+, Bags / Belts / Wallets 100+ - White Label &amp; Custom Production.</p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 pt-3">
            <a href="/shop" className="inline-block w-full sm:w-auto bg-yellow-600 text-black text-xs uppercase tracking-widest font-bold px-6 py-3 rounded hover:bg-yellow-200 break-words">Shop Retail - 1 Piece</a>
            <a href="/b2b" className="inline-block w-full sm:w-auto border border-yellow-600 text-yellow-600 text-xs uppercase tracking-widest font-bold px-6 py-3 rounded hover:bg-yellow-200 break-words">Get Wholesale Quote →</a>
          </div>
        </div>
      </section>

      {/* COMBO DEALS - AB UPAR - WHY SHOP WITH US SE PEHLE */}
      <section className="mx-auto max-w-7xl w-full px-3 sm:px-4 lg:px-6 pt-6 pb-6 text-center overflow-hidden">
        <h2 className="text-center text-yellow-200 tracking-widest uppercase font-bold text-base sm:text-lg mb-4 break-words">Combo Deals</h2>
        <p className="text-xs text-zinc-400 mb-4 break-words">Real Combo Sets — Save More With Sets</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {REAL_COMBOS.map((c) => (
            <div key={c.title} className="min-w-0 border border-yellow-600/30 rounded-md p-4 bg-zinc-950 hover:border-yellow-600 transition-colors text-center flex flex-col">
              <Link href="/combo-deals" className="flex-1">
                <p className="text-yellow-200 font-bold text-sm break-words">{c.title}</p>
                <p className="text-xs text-zinc-300 mt-1 break-words">{c.desc}</p>
                <p className="text-xs font-bold text-yellow-600 uppercase tracking-widest mt-2 whitespace-nowrap">View Combo →</p>
              </Link>
            </div>
          ))}
        </div>
        <Link href="/combo-deals" className="inline-block max-w-full bg-yellow-600 text-black text-xs uppercase tracking-widest font-bold px-6 sm:px-8 py-3 rounded hover:bg-yellow-200 mt-5 break-words">View All Combo Deals →</Link>
      </section>

      {/* WHY SHOP WITH US - AB NEECHE - COMBO DEALS KE BAAD */}
      <section className="mx-auto max-w-7xl w-full px-3 sm:px-4 lg:px-6 pb-10 overflow-hidden">
        <h2 className="text-center text-yellow-200 tracking-widest uppercase font-bold text-base sm:text-lg mb-4 break-words">Why Shop With Us</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
          {TRUST_BOXES.map((c) => (
            <div key={c.title} className="min-w-0 border border-yellow-600/30 rounded-md p-3 sm:p-4 bg-zinc-950 text-center">
              <p className="text-yellow-200 text-2xl">{c.icon}</p>
              <p className="text-yellow-200 font-bold text-xs sm:text-sm mt-2 break-words leading-snug">{c.title}</p>
              <p className="text-xs text-zinc-300 mt-1 leading-relaxed break-words">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}