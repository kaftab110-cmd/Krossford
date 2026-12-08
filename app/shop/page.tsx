"use client";
import { useState, useEffect, useMemo, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { products, MAIN_CATEGORIES, getProductsByCategory, getProductsByMainCategory, getProductsBySubCategory, getProductDesigns, getSubCategoriesForCategory, getCategoryFromSlug, getSubCategoryFromSlug, categorySlug, subCategorySlug, resolveCategory, resolveAlsoShowInMain, resolveMainCategory } from "@/lib/data/shop";
export const dynamic = "force-dynamic";
const WISHLIST_KEY = "krossford_wishlist";

// SHOP PAGE - FINAL LOCKED - Iske baad koi change nahi hoga. Website: https://www.krossford.com
// SUB-CATEGORY - LOCKED: Sub-Categories shop.ts ke CATEGORY_TREE se aati hain - koi naam se guess nahi. Wallets > Slim Card Holder, Bifold Wallet... / Handbags > Tote Bag, Crossbody Bag... (Handbags me Duffle NAHI hai, wo Luggage me hai)
// CATEGORIES ORDER - FINAL LOCKED: All, For Her, For Him, phir MAIN_CATEGORIES isi order me: Leather Accessories, Belts, Wallets, Handbags, Leather Jackets, Gift Sets, Luggage & Travel, Bikers & Car Racing Gear
// STRUCTURE - 2 LEVEL ONLY: Category > Sub-Category > Product. DUPLICATE: 1 Main + Max 1 Also Show In. FOOTWEAR KABHI NAHI. FOR HER sirf Tag hai, Category NAHI.
// URL: /shop?category=wallets&sub=slim-card-holder
// Purane links ke liye map - Bags->Handbags, Apparel->Leather Jackets, Accessories->Leather Accessories, Sets->Gift Sets
// ALSO SHOW IN - LOCKED: 1 Main + Max 1 Also Show In. Also wala product Also category ke All me dikhega, uski Sub-Category pill me NAHI.
// FIX - CARD: Delivery wali line Shop card se hata di. Delivery sirf Product Page pe dikhegi. Card pe sirf "1 Design Available" rahega.
const DISPLAY_CATEGORIES = ["All", "For Her", "For Him", ...MAIN_CATEGORIES] as string[];
const LEGACY_TO_MAIN: Record<string, string> = {
  "Bags": "Handbags",
  "Handbag": "Handbags",
  "Apparel": "Leather Jackets",
  "Jackets": "Leather Jackets",
  "Jacket": "Leather Jackets",
  "Accessories": "Leather Accessories",
  "Card Holders": "Wallets",
  "Travel & Office": "Leather Accessories",
  "Custom & Gifts": "Leather Accessories",
  "Sets": "Gift Sets",
};
const normalizeDisplayCategory = (cat: string): string => {
  const c = String(cat || "All").trim();
  if (!c || c === "All") return "All";
  if (c === "For Her" || c === "for-her" || c === "for her") return "For Her";
  if (c === "For Him" || c === "for-him" || c === "for him") return "For Him";
  const fromSlug = getCategoryFromSlug(c);
  if (fromSlug) return fromSlug;
  if ((MAIN_CATEGORIES as readonly string[]).includes(c)) return c;
  if (LEGACY_TO_MAIN[c]) return LEGACY_TO_MAIN[c];
  const resolved = resolveCategory(c);
  if (LEGACY_TO_MAIN[resolved]) return LEGACY_TO_MAIN[resolved];
  return c;
};
const displayLabel = (cat: string): string => cat;
// FIX - CARD CATEGORY: Card pe raw p.category (Apparel) nahi, Main Category dikhegi - Racing Suit -> Bikers & Car Racing Gear
const cardCategory = (p: any): string => resolveMainCategory(p) || normalizeDisplayCategory(p.category) || p.category || "";
// FIX - BIKERS FALLBACK: Purana Admin product jiska Category Accessories / Apparel hai lekin naam me glove / vest / suit / guard hai, wo Bikers ka hi hai
const isBikersByName = (p: any): boolean => { const n = String(p.name || "").toLowerCase(); return n.includes("glove") || n.includes("vest") || n.includes("suit") || n.includes("guard"); };

const getCardImages = (p: any): string[] => {
  const designs: { name: string; images: string[] }[] = p?.designs?.length
    ? p.designs.map((d: any) => ({ name: d.name || "Design 1", images: [...new Set((d.images || []).filter(Boolean))] as string[] })).filter((d: { images: string[] }) => d.images.length > 0)
    : (getProductDesigns(p) as { name: string; images: string[] }[]);
  const first: string[] = designs?.[0]?.images?.length ? (designs[0].images as string[]) : [];
  if (first.length) return [...new Set(first.filter(Boolean))];
  return [...new Set([p.image, ...(p.gallery || [])].filter((x): x is string => Boolean(x)))];
};
const getDesignCount = (p: any): number => {
  if (p?.designs?.length) return p.designs.filter((d: any) => (d.images || []).length > 0).length;
  try { return getProductDesigns(p).length; } catch { return 1; }
};
function ShopPageInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const urlCategory = searchParams.get("category") || "All";
  const urlSearch = searchParams.get("search") || "";
  const urlSub = searchParams.get("sub") || "All";
  const [activeCategory, setActiveCategory] = useState(() => normalizeDisplayCategory(urlCategory));
  const [activeSub, setActiveSub] = useState(urlSub);
  const [searchQuery, setSearchQuery] = useState(urlSearch);
  useEffect(() => { if (urlCategory) setActiveCategory(normalizeDisplayCategory(urlCategory)); }, [urlCategory]);
  useEffect(() => { setSearchQuery(urlSearch); }, [urlSearch]);
  useEffect(() => { setActiveSub(urlSub); }, [urlSub]);
  const [sortBy, setSortBy] = useState<"featured" | "name">("featured");
  const [adminProducts, setAdminProducts] = useState<any[]>([]);
  useEffect(() => {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3000);
    fetch("/api/products", { cache: "no-store", signal: ctrl.signal }).then(r => r.json()).then(j => {
      const list = (j.products || []).filter((p: any) => p.is_active !== false).map((p: any, i: number) => ({
        id: 100000 + (p.id || i), name: p.name, slug: p.slug || `admin-${p.id}`, price: Number(p.price) || 0,
        category: p.category || "Wallets", image: p.image || "/images/wallet.jpg", gallery: p.image ? [p.image] : [],
        designs: p.designs?.length ? p.designs : [{ name: "Design 1", images: p.gallery?.length ? p.gallery : (p.image ? [p.image] : []) }],
        description: p.description || "Handcrafted - Full-Grain Leather", badge: "NEW", forHer: !!p.forHer, forHim: !!p.forHim, stock: p.stock ?? 10,
        walletType: p.walletType || "", subCategory: p.subCategory || p.subcategory || p.walletType || "", alsoShowIn: p.alsoShowIn || p.also_show_in || "",
      }));
      setAdminProducts(list);
    }).catch(() => setAdminProducts([])).finally(() => clearTimeout(t));
    return () => { clearTimeout(t); ctrl.abort(); };
  }, []);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  useEffect(() => { try { const raw = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]"); setWishlistIds(raw.map((i: any) => String(i.id))); } catch {} }, []);
  const toggleWishlist = (p: any) => {
    try {
      const raw = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
      const id = String(p.id);
      let next;
      if (raw.some((i: any) => String(i.id) === id)) next = raw.filter((i: any) => String(i.id) !== id);
      else next = [...raw, { id: p.id, name: p.name, category: p.category, price: p.price, image: p.image, leather: p.leather || "", quantity: 1, colorName: "", slug: p.slug, customerType: "B2C" }];
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
      setWishlistIds(next.map((i: any) => String(i.id)));
      window.dispatchEvent(new Event("wishlistUpdated"));
    } catch {}
  };
  // FIX: Category hamesha Main Category se - Handbags->Bags, Jackets->Apparel wala purana alias ab shop.ts ke MAIN_CATEGORY_SHOP_MAP se hota hai.
  const resolvedCategory = resolveCategory(activeCategory);
  const subList = activeCategory === "All" || activeCategory === "For Her" || activeCategory === "For Him" ? [] : getSubCategoriesForCategory(activeCategory);
  const activeSubName = useMemo(() => {
    if (!activeSub || activeSub === "All") return "All";
    return getSubCategoryFromSlug(activeCategory, activeSub) || activeSub;
  }, [activeSub, activeCategory]);
  const filtered = useMemo(() => {
    let base: any[] = [];
    if (activeCategory === "All") base = [...products, ...adminProducts];
    else if (activeCategory === "For Her") base = [...products.filter((p) => p.forHer), ...adminProducts.filter((p: any) => p.forHer)];
    else if (activeCategory === "For Him") base = [...products.filter((p) => p.forHim), ...adminProducts.filter((p: any) => p.forHim)];
    else base = [...getProductsByMainCategory(activeCategory), ...adminProducts.filter((p: any) => {
      const main = normalizeDisplayCategory(p.category);
      if (main === activeCategory) return true;
      if (resolveAlsoShowInMain(p) === activeCategory) return true;
      if (activeCategory === "Leather Accessories" && ["Custom & Gifts", "Travel & Office", "Accessories"].includes(p.category)) return true;
      if (activeCategory === "Bikers & Car Racing Gear" && isBikersByName(p)) return true;
      if (activeCategory === "Leather Jackets" && String(p.category || "").toLowerCase().includes("apparel") && (String(p.name || "").toLowerCase().includes("jacket") || String(p.name || "").toLowerCase().includes("blazer"))) return true;
      return false;
    })];
    let list = [...new Map(base.map((p: any) => [p.slug, p])).values()];
    // FOR HER / FOR HIM: sirf tag wale - male / female products kabhi mix nahi
    if (activeCategory === "For Her") list = list.filter((p: any) => p.forHer);
    if (activeCategory === "For Him") list = list.filter((p: any) => p.forHim);
    // SUB-CATEGORY filter - pehle shop.ts ka sachcha subCategory, phir slug, phir purana walletType fallback
    // Also Show In wala product apni Main Category ki Sub-Category me hi aayega, Also wali Sub-Category pill me NAHI
    if (activeSubName && activeSubName !== "All") {
      const shopFiltered = getProductsBySubCategory(activeCategory, activeSubName);
      const shopSlugs = new Set(shopFiltered.map((p) => p.slug));
      const adminFiltered = adminProducts.filter((p: any) => {
        if (!list.some((x: any) => x.slug === p.slug)) return false;
        // FIX: Bikers wala Admin product - Category Accessories / Apparel bhi ho to Sub pill me aaye, sirf naam se pehchano
        const inMain = normalizeDisplayCategory(p.category) === activeCategory || (activeCategory === "Bikers & Car Racing Gear" && isBikersByName(p));
        if (!inMain) return false;
        if (p.subCategory && (p.subCategory === activeSubName || subCategorySlug(p.subCategory) === subCategorySlug(activeSubName))) return true;
        if (p.walletType && String(p.walletType).toLowerCase() === String(activeSubName).toLowerCase()) return true;
        // FIX: Purana Admin product jiska subCategory khaali hai - naam se match karo (Biker Gloves -> "Gloves" wala hissa)
        if (!p.subCategory && String(p.name || "").toLowerCase().includes(String(activeSubName).toLowerCase().split(" ").pop() || "")) return true;
        return false;
      });
      const adminSlugs = new Set(adminFiltered.map((p: any) => p.slug));
      // Agar kisi product ka subCategory abhi khaali hai (purana admin product), to naam se fallback - naya product hamesha subCategory ke saath aayega
      const fallback = list.filter((p: any) => !shopSlugs.has(p.slug) && !adminSlugs.has(p.slug) && !p.subCategory && String(p.name || "").toLowerCase().includes(String(activeSubName).toLowerCase().split(" ")[0]));
      list = list.filter((p: any) => shopSlugs.has(p.slug) || adminSlugs.has(p.slug) || fallback.some((f: any) => f.slug === p.slug));
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) list = list.filter((p: any) => [p.name, p.description, p.category, p.slug].some((f: any) => String(f || "").toLowerCase().includes(q)));
    if (sortBy === "name") list.sort((a: any, b: any) => String(a.name).localeCompare(String(b.name)));
    return list;
  }, [activeCategory, activeSubName, searchQuery, sortBy, adminProducts]);
  const [slideIndex, setSlideIndex] = useState<Record<number, number>>({});
  const [sliderPaused, setSliderPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const pauseTimer = useRef<any>(null);
  const pauseAuto = () => { setSliderPaused(true); if (pauseTimer.current) clearTimeout(pauseTimer.current); pauseTimer.current = setTimeout(() => setSliderPaused(false), 8000); };
  const filteredIds = filtered.map((p: any) => p.id).join(",");
  useEffect(() => {
    if (sliderPaused) return;
    const t = setInterval(() => { setSlideIndex((prev) => { const next = { ...prev }; filtered.forEach((p: any) => { const total = getCardImages(p).length; if (total > 1) next[p.id] = ((prev[p.id] ?? 0) + 1) % total; }); return next; }); }, 4000);
    return () => clearInterval(t);
  }, [sliderPaused, filteredIds, activeCategory]);
  const goTo = (id: number, total: number, dir: 1 | -1) => { pauseAuto(); setSlideIndex((prev) => ({ ...prev, [id]: (((prev[id] ?? 0) + dir + total) % total) })); };
  const goToIndex = (id: number, idx: number) => { pauseAuto(); setSlideIndex((prev) => ({ ...prev, [id]: idx })); };
  const pushUrl = (cat: string, sub: string) => {
    const params = new URLSearchParams();
    if (cat && cat !== "All") params.set("category", categorySlug(cat));
    if (sub && sub !== "All") params.set("sub", subCategorySlug(sub));
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };
  const pickCategory = (cat: string) => { setActiveCategory(cat); setActiveSub("All"); setSearchQuery(""); pushUrl(cat, "All"); };
  const pickSub = (sub: string) => { setActiveSub(sub); pushUrl(activeCategory, sub); };
  return (
    <main className="bg-[#F5F1E8] text-[#14110D] min-h-screen w-full min-w-0 overflow-x-hidden">
      <section className="mx-auto max-w-7xl w-full min-w-0 px-3 sm:px-6 pt-6 sm:pt-8 pb-6 text-center"><h1 className="uppercase tracking-widest break-words text-[#14110D]" style={{ fontFamily: "var(--font-heading), 'Cormorant Garamond', Georgia, serif", fontSize: "28px", fontWeight: 500 }}>{activeCategory === "For Her" ? "For Her Collection" : activeCategory === "For Him" ? "For Him Collection" : activeCategory === "All" ? "Shop Collection" : activeCategory}</h1><p className="text-xs text-[#14110D]/70 tracking-widest uppercase mt-2 break-words px-1">{activeCategory === "For Her" ? `Curated For Her - ${filtered.length} Products - Handcrafted - Genuine Leather` : activeCategory === "For Him" ? `Curated For Him - ${filtered.length} Products - Handcrafted - Genuine Leather` : `${filtered.length} Products - Handcrafted - Genuine Leather`}</p><p className="text-xs text-[#14110D]/60 tracking-wider mt-2">Handcrafted - Custom Made On Demand - Estimated Total: Retail 12-17 Working Days - Bulk 30-45 Days After Sample Approval</p></section>
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 px-3 sm:px-6 pb-4 w-full min-w-0 max-w-3xl sm:max-w-none mx-auto">{DISPLAY_CATEGORIES.map((cat) => { const count = cat === "All" ? products.length + adminProducts.length : cat === "For Her" ? products.filter((p) => p.forHer).length + adminProducts.filter((p: any) => p.forHer).length : cat === "For Him" ? products.filter((p) => p.forHim).length + adminProducts.filter((p: any) => p.forHim).length : getProductsByMainCategory(cat).length + adminProducts.filter((p: any) => normalizeDisplayCategory(p.category) === cat || resolveAlsoShowInMain(p) === cat).length; return (<button key={cat} onClick={() => pickCategory(cat)} className={`w-full sm:w-auto px-2 sm:px-4 py-2.5 rounded-md text-xs font-normal uppercase tracking-widest border cursor-pointer text-center whitespace-nowrap ${activeCategory === cat ? "bg-[#14110D] text-[#F5F1E8] border-[#14110D]" : "bg-white text-[#14110D]/70 border-[#E8E0D0] hover:border-[#C9A96A]"}`}>{displayLabel(cat)} ({count})</button>); })}</div>
      {subList.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2 px-3 sm:px-6 pb-6 w-full min-w-0 max-w-7xl mx-auto">
          <button onClick={() => pickSub("All")} className={`px-4 py-2 rounded-md text-xs uppercase tracking-widest border cursor-pointer ${activeSubName === "All" ? "bg-[#14110D] text-[#F5F1E8] border-[#14110D]" : "bg-white text-[#14110D]/70 border-[#E8E0D0] hover:border-[#C9A96A]"}`}>All {activeCategory}</button>
          {subList.map((sub) => (<button key={sub} onClick={() => pickSub(sub)} className={`px-4 py-2 rounded-md text-xs uppercase tracking-widest border cursor-pointer ${activeSubName === sub ? "bg-[#14110D] text-[#F5F1E8] border-[#14110D]" : "bg-white text-[#14110D]/70 border-[#E8E0D0] hover:border-[#C9A96A]"}`}>{sub}</button>))}
        </div>
      )}
      <div className="mx-auto max-w-7xl w-full min-w-0 px-3 sm:px-6 pb-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between"><input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search products - wallet, tote, crossbody..." className="flex-1 min-w-0 w-full bg-white border border-[#E8E0D0] focus:border-[#C9A96A] outline-none rounded-md px-4 py-3 text-sm placeholder:text-[#14110D]/40 text-[#14110D]" /><label className="flex items-center gap-2 text-xs text-[#14110D]/70 uppercase tracking-widest shrink-0">Sort:<select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="flex-1 sm:flex-none min-w-0 bg-white border border-[#E8E0D0] focus:border-[#C9A96A] outline-none rounded-md px-3 py-3 text-sm text-[#14110D] cursor-pointer"><option value="featured">Featured</option><option value="name">Name: A to Z</option></select></label></div>
      {searchQuery && (<p className="text-center text-xs text-[#C9A96A] tracking-widest uppercase pb-4">Showing results for {searchQuery} in {activeCategory}</p>)}
      {filtered.length === 0 ? (<p className="text-center text-sm text-[#14110D]/70 pb-16">No products found for {searchQuery} in {activeCategory}. Try another search or category.</p>) : (
      <section className="mx-auto max-w-7xl w-full min-w-0 px-3 sm:px-6 pb-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {filtered.map((p: any) => {
          const cardImages = getCardImages(p);
          const hasSlider = cardImages.length > 1;
          const curIdx = slideIndex[p.id] ?? 0;
          const currentImage = hasSlider ? cardImages[curIdx % cardImages.length] : (cardImages[0] || p.image);
          const wished = wishlistIds.includes(String(p.id));
          const designCount = getDesignCount(p);
          return (
          <div key={p.id} className="bg-white border border-[#E8E0D0] rounded-md overflow-hidden group hover:border-[#C9A96A] flex flex-col">
            <Link href={`/product/${p.slug}`}>
              <div className="relative aspect-[4/3] bg-[#F5F1E8] overflow-hidden cursor-pointer" onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }} onTouchEnd={(e) => { if (touchStartX.current === null || !hasSlider) return; const dx = e.changedTouches[0].clientX - touchStartX.current; if (dx < -50) goTo(p.id, cardImages.length, 1); if (dx > 50) goTo(p.id, cardImages.length, -1); touchStartX.current = null; }}>
                <img src={currentImage} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                {p.badge && <span className="absolute top-3 left-3 bg-[#14110D] text-[#F5F1E8] text-xs font-normal px-2 py-1 uppercase">{p.badge}</span>}
                {p.forHer && <span className="absolute top-3 right-3 bg-[#C9A96A] text-[#14110D] text-xs font-normal px-2 py-1 uppercase rounded">For Her</span>}
                <span className="absolute bottom-3 left-3 bg-black/80 text-white text-xs px-2 py-1">Click To View Designs</span>
                {hasSlider && (<span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full z-10">{(curIdx % cardImages.length) + 1} / {cardImages.length}</span>)}
                {hasSlider && (<><button type="button" aria-label="Previous photo" onClick={(e) => { e.preventDefault(); e.stopPropagation(); goTo(p.id, cardImages.length, -1); }} className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center text-lg leading-none opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">‹</button><button type="button" aria-label="Next photo" onClick={(e) => { e.preventDefault(); e.stopPropagation(); goTo(p.id, cardImages.length, 1); }} className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center text-lg leading-none opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">›</button></>)}
                {hasSlider && (<div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">{cardImages.map((_, i) => (<button key={i} type="button" aria-label={`Go to photo ${i + 1}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); goToIndex(p.id, i); }} className={`rounded-full transition-all ${i === (curIdx % cardImages.length) ? "w-4 h-2 bg-[#C9A96A]" : "w-2 h-2 bg-white/70"}`} />))}</div>)}
              </div>
            </Link>
            <div className="p-4 sm:p-5 space-y-3 min-w-0 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2"><span className="text-xs text-[#C9A96A] uppercase tracking-widest">{cardCategory(p)}{p.forHer ? " - For Her" : ""}{p.forHim ? " - For Him" : ""}</span>
                <button type="button" aria-label={wished ? "Remove from wishlist" : "Save to wishlist"} onClick={() => toggleWishlist(p)} className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center text-base leading-none ${wished ? "bg-[#14110D] text-[#F5F1E8] border-[#14110D]" : "border-[#E8E0D0] text-[#14110D]/60 hover:border-[#C9A96A] hover:text-[#C9A96A]"}`}>{wished ? "♥" : "♡"}</button>
              </div>
              <Link href={`/product/${p.slug}`}><h3 className="text-sm font-normal uppercase text-[#14110D] hover:text-[#C9A96A] cursor-pointer break-words leading-snug whitespace-normal min-h-[2.5rem] line-clamp-none">{p.name}</h3></Link>
              <p className="text-xs text-[#14110D]/70 line-clamp-2 min-h-">{p.description}</p>
              <p className="text-xs text-[#14110D]/70">{designCount} {designCount === 1 ? "Design" : "Designs"} Available</p>
              <div className="flex flex-col sm:flex-row gap-2 mt-auto pt-1"><Link href={`/product/${p.slug}`} className="flex-1 block text-center bg-[#14110D] text-[#F5F1E8] text-xs font-normal uppercase py-3 rounded-md whitespace-nowrap">View Product →</Link><button type="button" onClick={() => toggleWishlist(p)} className={`flex-1 block text-center text-xs font-normal uppercase py-3 rounded-md border ${wished ? "bg-[#F5F1E8] border-[#C9A96A] text-[#14110D]" : "bg-white border-[#E8E0D0] text-[#14110D]"}`}>{wished ? "♥ Saved" : "♡ Wishlist"}</button></div>
            </div>
          </div>
          );
        })}
      </section>
      )}
      <section className="mx-auto max-w-7xl px-3 sm:px-6 pb-16 text-center">
        <p className="text-sm leading-7 text-[#14110D]/70 max-w-3xl mx-auto">Shop handcrafted full-grain leather bags, wallets, belts and gloves at KROSSFORD. Vegetable-tanned, hand-finished. Order a paid sample first, then order bulk with confidence. Leather care - clean, condition and store dry - keeps your leather beautiful for years.</p>
      </section>
    </main>
  );
}
export default function ShopPage() { return (<Suspense fallback={<main className="bg-[#F5F1E8] text-[#14110D] min-h-screen w-full min-w-0 flex flex-col items-center justify-center gap-3 px-4 text-center"><p className="text-3xl font-normal uppercase tracking-widest text-[#14110D]">Shop Collection</p><p className="text-xs text-[#14110D]/70 tracking-widest uppercase">Loading products - Handcrafted - Genuine Leather</p></main>}><ShopPageInner /></Suspense>); }