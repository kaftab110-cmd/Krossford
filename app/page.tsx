// FOLDER: app
// FILE: page.tsx
// FINAL LOCKED - Iske baad koi change nahi hoga. Website: https://www.krossford.com
// ORDER: Navbar -> ROW 1: 7 Buttons CAPSULE -> ROW 2: Bikers & Car Racing Gear CAPSULE -> CLICK PE SIRF 1 BOX KHULEGA -> BEST SELLERS 8 -> LEATHER TYPES 5 -> KROSSFORD + Our Story + Bespoke -> Retail + Wholesale Box -> Combo Deals -> Why Shop With Us (Trust Boxes)
// HOMEPAGE PILLS - FINAL LOCKED - Total 8, Isi Order Me: 1. LEATHER ACCESSORIES, 2. BELTS, 3. WALLETS, 4. HANDBAGS, 5. LEATHER JACKETS, 6. GIFT SETS, 7. LUGGAGE & TRAVEL, 8. BIKERS & CAR RACING GEAR
// STRUCTURE - 2 LEVEL ONLY: Category > Sub-Category > Product. 3 Level NAHI. DUPLICATE: 1 Main + Max 1 Also Show In. FOOTWEAR KABHI NAHI. FOR HER sirf Tag hai, Category NAHI.
// SUB-CATEGORIES FINAL LOCKED - Neeche CATEGORY_GROUPS / LARGE_GROUPS me shop.ts wale CATEGORY_TREE jaisi hi hain. Handbags me Duffle NAHI hai, wo Luggage me hai.
// BUTTON STYLE LOCKED: CAPSULE - rounded-full - h-10 - px-4 - text-xs - Upar aur Neeche dono rows SAME capsule - Luxury Button: bg #14110D, text #F5F1E8, hover #C9A96A
// CLICK RULE: Shuru me SAB BAND - 1 button click = sirf uska box khulega - Dusra click = pehla band
// GEAR RULE: Bikers & Car Racing Gear - Suits nahi - Footwear kabhi nahi
// TOP 8 ONLY ON FRONT
// NO WhatsApp - NO AI Chatbot - NO Copyright - Yahan NO Top Banner - Wo Navbar me hai
// LEATHER PRODUCTS / LEATHER TYPE - NO Hides - NO Horse
// LEATHER IMAGES: leather-cow.webp, leather-buffalo.webp, leather-sheep.webp, leather-goat.webp, leather-camel.webp
// HOMEPAGE RULE: NO PRICE - Homepage pe sirf Image + Name + View Product - Price sirf Product Page pe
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
      { name: "Leather Journal / Diary", href: "/shop?search=journal", slug: "leather-journal-diary" },
      { name: "Keychain / Key Holder", href: "/shop?search=keychain", slug: "keychain-key-holder" },
      { name: "Passport Holder", href: "/shop?search=passport", slug: "passport-holder" },
      { name: "Card Holder", href: "/shop?search=card%20holder", slug: "card-holder" },
      { name: "Sunglass Case", href: "/shop?search=sunglass", slug: "sunglass-case" },
      { name: "Watch Strap", href: "/shop?search=watch%20strap", slug: "watch-strap" },
    ],
  },
  {
    key: "belts",
    name: "Belts",
    icon: "◆",
    title: "Belts — Choose Your Belt",
    viewAll: "View All Belts →",
    viewAllHref: "/shop?category=Belts",
    subs: [
      { name: "Casual Belt", href: "/shop?category=Belts&search=casual", slug: "casual-belt" },
      { name: "Formal Belt", href: "/shop?category=Belts&search=formal", slug: "formal-belt" },
      { name: "Braided Belt", href: "/shop?category=Belts&search=braided", slug: "braided-belt" },
      { name: "Western / Cowboy Belt", href: "/shop?category=Belts&search=western", slug: "western-cowboy-belt" },
      { name: "Automatic Buckle Belt", href: "/shop?category=Belts&search=automatic", slug: "automatic-buckle-belt" },
    ],
  },
  {
    key: "wallets",
    name: "Wallets",
    icon: "◈",
    title: "Wallets — Choose Your Style",
    viewAll: "View All Wallets →",
    viewAllHref: "/shop?category=Wallets",
    subs: [
      { name: "Slim Card Holder", href: "/shop?category=Wallets&search=slim", slug: "slim-card-holder" },
      { name: "Bifold Wallet", href: "/shop?category=Wallets&search=bifold", slug: "bifold-wallet" },
      { name: "Trifold Wallet", href: "/shop?category=Wallets&search=trifold", slug: "trifold-wallet" },
      { name: "Mini Wallet", href: "/shop?category=Wallets&search=mini", slug: "mini-wallet" },
      { name: "Long Wallet", href: "/shop?category=Wallets&search=long", slug: "long-wallet" },
      { name: "Zip Wallet", href: "/shop?category=Wallets&search=zip", slug: "zip-wallet" },
      { name: "Money Clip Wallet", href: "/shop?category=Wallets&search=money%20clip", slug: "money-clip-wallet" },
      { name: "Card Holder + Coin Pouch", href: "/shop?category=Wallets&search=coin", slug: "card-holder-coin-pouch" },
    ],
  },
  {
    key: "handbags",
    name: "Handbags",
    icon: "✦",
    title: "Handbags — Choose Your Bag",
    viewAll: "View All Handbags →",
    viewAllHref: "/shop?category=Handbags",
    subs: [
      { name: "Tote Bag", href: "/shop?category=Handbags&search=tote", slug: "tote-bag" },
      { name: "Crossbody Bag", href: "/shop?category=Handbags&search=crossbody", slug: "crossbody-bag" },
      { name: "Shoulder Bag", href: "/shop?category=Handbags&search=shoulder", slug: "shoulder-bag" },
      { name: "Clutch", href: "/shop?category=Handbags&search=clutch", slug: "clutch" },
      { name: "Messenger Bag", href: "/shop?category=Handbags&search=messenger", slug: "messenger-bag" },
      { name: "Backpack", href: "/shop?category=Handbags&search=backpack", slug: "backpack" },
    ],
  },
  {
    key: "jackets",
    name: "Leather Jackets",
    icon: "◈",
    title: "Leather Jackets — Choose Your Jacket",
    viewAll: "View All Jackets →",
    viewAllHref: "/shop?category=Leather%20Jackets",
    subs: [
      { name: "Biker Jacket", href: "/shop?category=Leather%20Jackets&search=biker", slug: "biker-jacket" },
      { name: "Bomber Jacket", href: "/shop?category=Leather%20Jackets&search=bomber", slug: "bomber-jacket" },
      { name: "Racer Jacket", href: "/shop?category=Leather%20Jackets&search=racer", slug: "racer-jacket" },
      { name: "Aviator Jacket", href: "/shop?category=Leather%20Jackets&search=aviator", slug: "aviator-jacket" },
      { name: "Blazer Jacket", href: "/shop?category=Leather%20Jackets&search=blazer", slug: "blazer-jacket" },
    ],
  },
  {
    key: "gift-sets",
    name: "Gift Sets",
    icon: "✦",
    title: "Gift Sets — Choose Your Gift Set",
    viewAll: "View All Gift Sets →",
    viewAllHref: "/shop?category=GIFT%20SETS",
    subs: [
      { name: "Quran Cover Gift Set", href: "/shop?category=GIFT%20SETS&search=quran%20cover", slug: "quran-cover-gift-set" },
      { name: "For Him Gift Set", href: "/shop?category=GIFT%20SETS&search=for%20him", slug: "for-him-gift-set" },
      { name: "For Her Gift Set", href: "/shop?category=GIFT%20SETS&search=for%20her", slug: "for-her-gift-set" },
      { name: "Bible Cover Gift Set", href: "/shop?category=GIFT%20SETS&search=bible%20cover", slug: "bible-cover-gift-set" },
      { name: "Couple Gift Set", href: "/shop?category=GIFT%20SETS&search=couple", slug: "couple-gift-set" },
    ],
  },
  {
    key: "luggage-travel",
    name: "Luggage & Travel",
    icon: "◆",
    title: "Luggage & Travel — Choose Your Travel Bag",
    viewAll: "View All Luggage & Travel →",
    viewAllHref: "/shop?category=LUGGAGE%20%26%20TRAVEL",
    subs: [
      { name: "Travel Duffle Bag", href: "/shop?category=LUGGAGE%20%26%20TRAVEL&search=travel%20duffle", slug: "travel-duffle-bag" },
      { name: "Weekender Bag", href: "/shop?category=LUGGAGE%20%26%20TRAVEL&search=weekender", slug: "weekender-bag" },
      { name: "Garment Bag", href: "/shop?category=LUGGAGE%20%26%20TRAVEL&search=garment", slug: "garment-bag" },
      { name: "Toiletry / Wash Bag", href: "/shop?category=LUGGAGE%20%26%20TRAVEL&search=toiletry", slug: "toiletry-wash-bag" },
      { name: "Luggage Tag Set", href: "/shop?category=LUGGAGE%20%26%20TRAVEL&search=luggage%20tag", slug: "luggage-tag-set" },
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
      { name: "Biker Gloves", href: "/shop?search=biker%20gloves", slug: "biker-gloves" },
      { name: "Racing Gloves", href: "/shop?search=racing%20gloves", slug: "racing-gloves" },
      { name: "Biker Vest", href: "/shop?search=biker%20vest", slug: "biker-vest" },
      { name: "Racing Suit / Jacket", href: "/shop?search=racing%20suit", slug: "racing-suit-jacket" },
      { name: "Knee / Elbow Guards", href: "/shop?search=knee%20guards", slug: "knee-elbow-guards" },
    ],
  },
];

const TRUST_BOXES = [
  { title: "Premium Quality", desc: "High-grade genuine leather, quality checked", icon: "✓" },
  { title: "Worldwide Shipping", desc: "Fast & reliable delivery worldwide", icon: "➤" },
  { title: "Wholesale Prices", desc: "Bulk pricing for B2B & wholesale orders", icon: "◆" },
  { title: "Secure Payments", desc: "Safe & secured transactions guaranteed", icon: "✓" },
  { title: "24/7 Support", desc: "Dedicated support team available anytime", icon: "◷" },
];

const REAL_COMBOS = [
  { title: "Bag + Wallet Set", desc: "Duffle / Messenger + RFID Wallet", slug: "combo-bag-wallet" },
  { title: "Jacket + Gloves Set", desc: "Leather Jacket + Gloves", slug: "combo-jacket-gloves" },
  { title: "Belt + Wallet Set", desc: "Belt + Wallet", slug: "combo-belt-wallet" },
];

// Luxury Capsule - SAB ek jese - Near Black bg, Ivory text, hover Muted Gold
// MOBILE FIX: max-w-full + px-3 mobile pe, taake button screen se bahar na nikle. Desktop pe waisa hi px-4.
const CAPSULE_BTN = "min-h-10 h-auto w-auto max-w-full shrink-0 inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-[#14110D] text-[#F5F1E8] hover:bg-[#C9A96A] hover:text-[#14110D] cursor-pointer whitespace-nowrap transition-colors";
const CAPSULE_ACTIVE = "bg-[#C9A96A] text-[#14110D]";
const CAPSULE_IDLE = "bg-[#14110D] text-[#F5F1E8]";
// Bikers Gear - SAB SE LAMBA button - Mobile pe text wrap hoga, Desktop pe 1 line. Is liye iska alag class hai.
const CAPSULE_BTN_LARGE = "min-h-10 h-auto w-auto max-w-full shrink-0 inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-[#14110D] text-[#F5F1E8] hover:bg-[#C9A96A] hover:text-[#14110D] cursor-pointer text-center transition-colors";
// Luxury VIEW Button - SAB VIEW buttons ek jese
const VIEW_BTN = "h-10 rounded- bg-[#14110D] text-[#F5F1E8] hover:bg-[#C9A96A] hover:text-[#14110D] text-xs font-normal uppercase tracking-[0.12em] flex items-center justify-center w-full transition-colors";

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
    <main className="bg-[#F5F1E8] text-[#14110D] min-h-screen w-full max-w-full overflow-x-clip relative box-border">

      {/* ROW 1 - 7 CAPSULE BUTTONS - FINAL ORDER: Accessories, Belts, Wallets, Handbags, Jackets, Gift Sets, Luggage */}
      <section className="mx-auto max-w- w-full px-4 lg:px-6 pt-6 pb-1 overflow-hidden min-w-0">
        <div className="flex flex-wrap justify-center gap-2.5 min-w-0">
          {CATEGORY_GROUPS.map((c) => {
            const isOpen = openSection === c.key;
            return (
              <button key={c.name} onClick={() => toggleSection(c.key)} className={`${CAPSULE_BTN} ${isOpen ? CAPSULE_ACTIVE : CAPSULE_IDLE}`}>
                <span className="text-xs shrink-0">{c.icon}</span>
                <span className="font-normal text- sm:text-xs uppercase tracking-[0.08em] sm:tracking-[0.12em]">{c.name}</span>
                <span className="text-xs shrink-0">{isOpen ? "▲" : "▼"}</span>
              </button>
            );
          })}
        </div>
        {openGroup && !isLargeOpen && (
          <div className="mt-2.5 border border-[#E8E0D0] rounded- bg-white p-3">
            <p className="text-center text-[#14110D] font-normal text-xs tracking-[0.2em] uppercase mb-2.5">{openGroup.title}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {openGroup.subs.map((w) => (
                <Link key={w.name} href={w.href} className="min-w-0 border border-[#E8E0D0] rounded- bg-white hover:border-[#C9A96A] transition-colors flex items-center justify-center px-2 py-3 text-center min-h-">
                  <span className="text-[#14110D] font-normal text-xs leading-snug">{w.name}</span>
                </Link>
              ))}
            </div>
            <Link href={openGroup.viewAllHref} className="block text-center text-[#C9A96A] text-xs font-normal uppercase tracking-[0.2em] mt-3">{openGroup.viewAll}</Link>
          </div>
        )}
      </section>

      {/* ROW 2 - BIKERS CAPSULE BUTTON - 8th Pill - Mobile pe wrap, Desktop pe 1 line */}
      <section className="mx-auto max-w- w-full px-4 lg:px-6 pt-2 pb-1 overflow-hidden min-w-0">
        <div className="flex flex-wrap justify-center gap-2.5 min-w-0">
          {LARGE_GROUPS.map((c) => {
            const isOpen = openSection === c.key;
            return (
              <button key={c.name} onClick={() => toggleSection(c.key)} className={`${CAPSULE_BTN_LARGE} ${isOpen ? CAPSULE_ACTIVE : CAPSULE_IDLE}`}>
                <span className="text-xs shrink-0">{c.icon}</span>
                <span className="font-normal text- sm:text-xs uppercase tracking-[0.08em] sm:tracking-[0.12em] leading-snug">{c.name}</span>
                <span className="text-xs shrink-0">{isOpen ? "▲" : "▼"}</span>
              </button>
            );
          })}
        </div>
        {openGroup && isLargeOpen && (
          <div className="mt-2.5 border border-[#E8E0D0] rounded- bg-white p-3">
            <p className="text-center text-[#14110D] font-normal text-xs tracking-[0.2em] uppercase mb-2.5">{openGroup.title}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {openGroup.subs.map((w) => (
                <Link key={w.name} href={w.href} className="min-w-0 border border-[#E8E0D0] rounded- bg-white hover:border-[#C9A96A] transition-colors flex items-center justify-center px-2 py-3 text-center min-h-">
                  <span className="text-[#14110D] font-normal text-xs leading-snug">{w.name}</span>
                </Link>
              ))}
            </div>
            <Link href={openGroup.viewAllHref} className="block text-center text-[#C9A96A] text-xs font-normal uppercase tracking-[0.2em] mt-3">{openGroup.viewAll}</Link>
          </div>
        )}
      </section>

      {siteSettings?.combo_live === true && <ComboBanner />}
      {siteSettings?.sale_live === true && <SaleBanner />}
      {siteSettings?.announcements_live === true && <AnnouncementsBanner />}

      {/* BEST SELLERS - SIRF VIEW BUTTON - NO PRICE - NO ADD-ON */}
      <section className="mx-auto max-w- w-full px-4 lg:px-6 py-12 sm:py-16 overflow-hidden section-luxury">
        <hr className="divider-gold mb-8" />
        <div className="text-center mb-8 px-1">
          <p className="label-luxury">Honest Craft • Handcrafted • Built To Last</p>
          <h2 className="mt-3 break-words">Start With Our Best Sellers</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TOP8.map((p) => {
            const cardImages = getTop8Images(p.slug, p.image);
            const hasSlider = cardImages.length > 1;
            const curIdx = slideIndex[p.slug] ?? 0;
            const currentImage = hasSlider ? cardImages[curIdx % cardImages.length] : p.image;
            return (
            <div key={p.slug} className="min-w-0 card-luxury p-3 sm:p-4 overflow-hidden group flex flex-col">
              <Link href={`/product/${p.slug}`} className="block min-w-0">
                <div
                  className="relative w-full aspect-video rounded- mb-4 overflow-hidden bg-[#F5F1E8]"
                  onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
                  onTouchEnd={(e) => {
                    if (touchStartX.current === null || !hasSlider) return;
                    const diff = e.changedTouches[0].clientX - touchStartX.current;
                    if (diff < -30) manualGo(p.slug, cardImages.length, 1);
                    if (diff > 30) manualGo(p.slug, cardImages.length, -1);
                    touchStartX.current = null;
                  }}
                >
                  <img src={currentImage} alt={p.name} className="w-full h-full object-cover rounded- group-hover:scale-105 transition-transform" />
                  {hasSlider && (
                    <>
                      <button aria-label="Previous Image" onClick={(e) => { e.preventDefault(); e.stopPropagation(); manualGo(p.slug, cardImages.length, -1); }} className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#14110D]/70 hover:bg-[#C9A96A] hover:text-[#14110D] text-[#F5F1E8] w-8 h-8 rounded-full flex items-center justify-center text-xl font-normal leading-none z-10 shrink-0">‹</button>
                      <button aria-label="Next Image" onClick={(e) => { e.preventDefault(); e.stopPropagation(); manualGo(p.slug, cardImages.length, 1); }} className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#14110D]/70 hover:bg-[#C9A96A] hover:text-[#14110D] text-[#F5F1E8] w-8 h-8 rounded-full flex items-center justify-center text-xl font-normal leading-none z-10 shrink-0">›</button>
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                        {cardImages.map((_, i) => (
                          <button key={i} aria-label={`Go to image ${i + 1}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); goToIndex(p.slug, i); }} className={`h-2 rounded-full cursor-pointer transition-all ${i === (curIdx % cardImages.length) ? "bg-[#C9A96A] w-4" : "bg-white/60 w-2"}`} />
                        ))}
                      </div>
                      <span className="absolute top-2 right-2 bg-[#14110D]/70 text-[#F5F1E8] text-xs px-2 py-1 rounded-full whitespace-nowrap">{(curIdx % cardImages.length) + 1} / {cardImages.length}</span>
                    </>
                  )}
                </div>
              </Link>
              <div className="min-w-0 flex-1">
                <span className="text-xs tracking-[0.2em] uppercase text-[#C9A96A] font-normal break-words">{p.tag}</span>
                <Link href={`/product/${p.slug}`}><h3 className="mt-1 hover:text-[#C9A96A] leading-snug break-words">{p.name}</h3></Link>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E8E0D0]">
                <Link href={`/product/${p.slug}`} className={VIEW_BTN}>View →</Link>
              </div>
            </div>
            );
          })}
        </div>
        <div className="text-center mt-8 px-1">
          <Link href="/shop" className="btn-luxury max-w-full break-words">View All Products →</Link>
        </div>
      </section>

      {/* LEATHER TYPES 5 */}
      <section className="mx-auto max-w- w-full px-4 lg:px-6 py-12 sm:py-16 overflow-hidden">
        <hr className="divider-gold mb-8" />
        <div className="flex items-center gap-4 mb-4">
          <span className="h-px flex-1 bg-[#C9A96A]/30" />
          <p className="text-[#14110D] text-xs sm:text-sm font-normal text-center leading-snug">Select a Leather Type to craft your finished product.</p>
          <span className="h-px flex-1 bg-[#C9A96A]/30" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {LEATHER_TYPES.map((h) => (
            <div key={h.name} className="min-w-0 card-luxury overflow-hidden text-center flex flex-col">
              <Link href="/shop" className="block">
                <div className="relative w-full aspect-video overflow-hidden shrink-0">
                  <img src={h.img} alt={h.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
              </Link>
              <div className="p-3 min-w-0 flex flex-col justify-center shrink-0 flex-1">
                <p className="text-[#14110D] font-normal text-xs sm:text-sm break-words">{h.name}</p>
                <p className="text-xs text-[#14110D]/70 mt-1 break-words leading-snug">{h.colors}</p>
                <p className="text-xs text-[#14110D] mt-2 border border-[#E8E0D0] inline-block self-center px-2 py-0.5 rounded-">View Product</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* KROSSFORD + Our Story + Bespoke - REVIEWS HATA DIYE (DEMO THE) */}
      <section className="mx-auto max-w- w-full px-4 lg:px-6 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-hidden">
        <div className="min-w-0 text-center lg:text-left">
          <p className="label-luxury break-words leading-relaxed">Premium Full-Grain Leather Goods - Retail + Wholesale</p>
          <h2 className="mt-2 break-words">KROSSFORD</h2>
          <p className="text-sm text-[#14110D]/70 mt-3 leading-relaxed break-words">Handcrafted leather bags, wallets and belts. Order a paid sample first, then order bulk with confidence. Custom logo and name engraving available.</p>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-5 text-center">
            <div className="min-w-0"><p className="text-[#14110D] font-normal text-sm break-words">Genuine Leather</p><p className="text-xs text-[#14110D]/70 mt-1 break-words leading-relaxed">Full-grain, genuine leather. Leather type confirmed in writing before you order.</p></div>
            <div className="min-w-0"><p className="text-[#14110D] font-normal text-sm break-words">Handicraft</p><p className="text-xs text-[#14110D]/70 mt-1 break-words leading-relaxed">Handcrafted with strong hand-finishing, built for long life.</p></div>
            <div className="min-w-0"><p className="text-[#14110D] font-normal text-sm break-words">Sample Before Bulk</p><p className="text-xs text-[#14110D]/70 mt-1 break-words leading-relaxed">Custom Logo Available - KROSSFORD</p></div>
            <div className="min-w-0"><p className="text-xs text-[#14110D]/70 mt-1 break-words leading-relaxed">✓ Handcrafted by Master Artisans<br />✓ Lifetime Craftsmanship Promise</p></div>
          </div>
          <Link href="/contact" className="btn-luxury max-w-full break-words mt-6">Book Private Consultation</Link>
        </div>
        <div className="min-w-0">
          <h2 className="text-center break-words">Our Story</h2>
          <p className="text-center label-luxury break-words leading-relaxed mt-2">Of Passion And Purpose</p>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mt-3">
            <img src="/images/leather-journal.jpg" alt="Crafting leather" className="w-full aspect-video object-cover rounded- min-w-0" />
            <img src="/images/leather-messenger-bag.jpg" alt="Measuring leather" className="w-full aspect-video object-cover rounded- min-w-0" />
            <img src="/images/belt.jpg" alt="Hand stitching" className="w-full aspect-video object-cover rounded- min-w-0" />
            <img src="/images/w1-1.jpg" alt="Finished wallet" className="w-full aspect-video object-cover rounded- min-w-0" />
          </div>
        </div>
        <div className="min-w-0 md:col-span-2 lg:col-span-1">
          <h2 className="text-center break-words">Bespoke Luxury</h2>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mt-3">
            <img src="/images/leather-duffle-bag.jpg" alt="Bespoke work" className="w-full aspect-video object-cover rounded- min-w-0" />
            <img src="/images/biker-jacket.jpg" alt="Bespoke work" className="w-full aspect-video object-cover rounded- min-w-0" />
            <img src="/images/crossbody-messenger-bag2.jpg" alt="Bespoke work" className="w-full aspect-video object-cover rounded- min-w-0" />
            <img src="/images/leather-tote-bag.jpg" alt="Bespoke work" className="w-full aspect-video object-cover rounded- min-w-0" />
          </div>
        </div>
      </section>

      {/* RETAIL + WHOLESALE BOX - SIRF YE BOX RAHEGA */}
      <section className="mx-auto max-w- w-full px-4 lg:px-6 pb-8 sm:pb-10 text-center overflow-hidden">
        <div className="card-luxury p-4 sm:p-6">
          <p className="text-sm uppercase tracking-[0.2em] break-words">Retail + Wholesale Both Available</p>
          <p className="text-xs text-[#14110D]/70 mt-2 break-words leading-relaxed">Retail: 1 Piece - Shop Directly. Wholesale: MOQ Applies - Jackets 50+, Biker Suit 25+, Bags / Belts / Wallets 100+ - White Label &amp; Custom Production.</p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 pt-3">
            <a href="/shop" className="btn-luxury w-full sm:w-auto break-words">Shop Retail - 1 Piece</a>
            <a href="/b2b" className="btn-luxury w-full sm:w-auto break-words">Get Wholesale Quote →</a>
          </div>
        </div>
      </section>

      {/* COMBO DEALS */}
      <section className="mx-auto max-w- w-full px-4 lg:px-6 pt-6 pb-6 text-center overflow-hidden">
        <h2 className="text-center break-words">Combo Deals</h2>
        <p className="text-xs text-[#14110D]/70 mb-4 break-words">Real Combo Sets — Save More With Sets</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {REAL_COMBOS.map((c) => (
            <div key={c.title} className="min-w-0 card-luxury p-4 text-center flex flex-col">
              <Link href="/combo-deals" className="flex-1">
                <p className="text-[#14110D] font-normal text-sm break-words">{c.title}</p>
                <p className="text-xs text-[#14110D]/70 mt-1 break-words">{c.desc}</p>
                <p className="text-xs font-normal text-[#C9A96A] uppercase tracking-[0.2em] mt-2">View Combo →</p>
              </Link>
            </div>
          ))}
        </div>
        <Link href="/combo-deals" className="btn-luxury max-w-full break-words mt-5">View All Combo Deals →</Link>
      </section>

      {/* WHY SHOP WITH US - TRUST BOXES - Neeche pb-28 taake WA + AI floating button content ke upar na chadhe */}
      <section className="mx-auto max-w- w-full px-4 lg:px-6 pb-28 sm:pb-16 overflow-hidden">
        <h2 className="text-center break-words">Why Shop With Us</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mt-6">
          {TRUST_BOXES.map((c) => (
            <div key={c.title} className="min-w-0 card-luxury p-3 sm:p-4 text-center">
              <p className="text-[#C9A96A] text-2xl">{c.icon}</p>
              <p className="text-[#14110D] font-normal text-xs sm:text-sm mt-2 break-words leading-snug">{c.title}</p>
              <p className="text-xs text-[#14110D]/70 mt-1 leading-relaxed break-words">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}