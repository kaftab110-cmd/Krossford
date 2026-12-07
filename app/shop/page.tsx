"use client";
import { useState, useEffect, useMemo, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { products, CATEGORIES, getProductsByCategory, getProductDesigns, resolveCategory } from "@/lib/data/shop";
export const dynamic = "force-dynamic";
const WISHLIST_KEY = "krossford_wishlist";

// SUB-CATEGORY - LOCKED
// Wallets ke sub = shop.ts wala walletType (Slim / Bifold / Long) - yehi sachchi sub-category hai.
// Baaki categories ke sub = product ke naam se (Tote / Messenger / Duffle / Jacket / Vest ...) - koi naya product nahi banaya.
const SUBCATEGORIES: Record<string, string[]> = {
  "Wallets": ["Slim Card Holders", "Bifold Wallet", "Long Wallet"],
  "Bags": ["Tote", "Messenger", "Duffle", "Crossbody", "Waist"],
  "Apparel": ["Jacket", "Vest", "Pants", "Suit"],
  "Belts": ["Belt"],
  "Card Holders": ["Card Holder"],
  "Accessories": ["Watch", "Phone", "Gloves", "Apron"],
  "Travel & Office": ["Passport", "Journal", "Desk", "Tool"],
  "Custom & Gifts": ["Tag", "Pouch"],
  "Sets": ["Business Set"],
  "For Her": ["Wallets", "Bags", "Card Holders", "Travel", "Gifts"],
};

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
  const urlCategory = searchParams.get("category") || "All";
  const urlSearch = searchParams.get("search") || "";
  const urlSub = searchParams.get("sub") || "All";
  const [activeCategory, setActiveCategory] = useState(urlCategory);
  const [activeSub, setActiveSub] = useState(urlSub);
  const [searchQuery, setSearchQuery] = useState(urlSearch);
  useEffect(() => { if (urlCategory) setActiveCategory(urlCategory); }, [urlCategory]);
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
        description: p.description || "Handcrafted - Full-Grain Leather", badge: "NEW", forHer: !!p.forHer, stock: p.stock ?? 10,
        walletType: p.walletType || "",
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
  // FIX: Category hamesha resolveCategory se - Handbags->Bags, Jackets->Apparel. Pehle raw category compare hota tha, is liye Handbags/Jackets khaali khulte the.
  const resolvedCategory = resolveCategory(activeCategory);
  const subList = SUBCATEGORIES[resolvedCategory] || SUBCATEGORIES[activeCategory] || [];
  const filtered = useMemo(() => {
    let list = [...getProductsByCategory(activeCategory), ...adminProducts.filter((p: any) => activeCategory === "All" || resolveCategory(p.category) === resolvedCategory || (activeCategory === "For Her" && p.forHer))];
    // FOR HER: sirf forHer:true - male products kabhi mix nahi
    if (activeCategory === "For Her") list = list.filter((p: any) => p.forHer);
    list = [...new Map(list.map((p: any) => [p.slug, p])).values()];
    // SUB-CATEGORY filter
    if (activeSub && activeSub !== "All") {
      const s = activeSub.toLowerCase();
      list = list.filter((p: any) => {
        if (p.walletType && String(p.walletType).toLowerCase() === s) return true;
        return String(p.name || "").toLowerCase().includes(s) || String(p.category || "").toLowerCase().includes(s);
      });
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) list = list.filter((p: any) => [p.name, p.description, p.category, p.slug].some((f: any) => String(f || "").toLowerCase().includes(q)));
    if (sortBy === "name") list.sort((a: any, b: any) => String(a.name).localeCompare(String(b.name)));
    return list;
  }, [activeCategory, resolvedCategory, activeSub, searchQuery, sortBy, adminProducts]);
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
  const pickCategory = (cat: string) => { setActiveCategory(cat); setActiveSub("All"); setSearchQuery(""); };
  return (
    <main className="bg-[#F5F1E8] text-[#14110D] min-h-screen w-full min-w-0 overflow-x-hidden">
      <section className="mx-auto max-w-[1200px] w-full min-w-0 px-3 sm:px-6 pt-6 sm:pt-8 pb-6 text-center"><h1 className="uppercase tracking-widest break-words text-[#14110D]" style={{ fontFamily: "var(--font-heading), 'Cormorant Garamond', Georgia, serif", fontSize: "28px", fontWeight: 500 }}>{activeCategory === "For Her" ? "For Her Collection" : "Shop Collection"}</h1><p className="text-xs text-[#14110D]/70 tracking-widest uppercase mt-2 break-words px-1">{activeCategory === "For Her" ? `Curated For Her - ${filtered.length} Products - Handcrafted - Genuine Leather` : `${filtered.length} Products - Handcrafted - Genuine Leather`}</p><p className="text-xs text-[#14110D]/60 tracking-wider mt-2">Handcrafted - Custom Made On Demand - Estimated Total: Retail 12-17 Working Days - Bulk 30-45 Days After Sample Approval</p></section>
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 px-3 sm:px-6 pb-4 w-full min-w-0 max-w-3xl sm:max-w-none mx-auto">{CATEGORIES.map((cat) => { const count = getProductsByCategory(cat).length + (cat === "All" ? adminProducts.length : adminProducts.filter((p: any) => resolveCategory(p.category) === resolveCategory(cat) || (cat === "For Her" && p.forHer)).length); return (<button key={cat} onClick={() => pickCategory(cat)} className={`w-full sm:w-auto px-2 sm:px-4 py-2.5 rounded-[2px] text-xs font-normal uppercase tracking-widest border cursor-pointer text-center whitespace-nowrap ${activeCategory === cat ? "bg-[#14110D] text-[#F5F1E8] border-[#14110D]" : "bg-white text-[#14110D]/70 border-[#E8E0D0] hover:border-[#C9A96A]"}`}>{cat} ({count})</button>); })}</div>
      {subList.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2 px-3 sm:px-6 pb-6 w-full min-w-0 max-w-[1200px] mx-auto">
          <button onClick={() => setActiveSub("All")} className={`px-4 py-2 rounded-[2px] text-xs uppercase tracking-widest border cursor-pointer ${activeSub === "All" ? "bg-[#14110D] text-[#F5F1E8] border-[#14110D]" : "bg-white text-[#14110D]/70 border-[#E8E0D0] hover:border-[#C9A96A]"}`}>All {resolvedCategory === "For Her" ? "For Her" : resolvedCategory}</button>
          {subList.map((sub) => (<button key={sub} onClick={() => setActiveSub(sub)} className={`px-4 py-2 rounded-[2px] text-xs uppercase tracking-widest border cursor-pointer ${activeSub === sub ? "bg-[#14110D] text-[#F5F1E8] border-[#14110D]" : "bg-white text-[#14110D]/70 border-[#E8E0D0] hover:border-[#C9A96A]"}`}>{sub}</button>))}
        </div>
      )}
      <div className="mx-auto max-w-[1200px] w-full min-w-0 px-3 sm:px-6 pb-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between"><input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search products - wallet, tote, crossbody..." className="flex-1 min-w-0 w-full bg-white border border-[#E8E0D0] focus:border-[#C9A96A] outline-none rounded-[2px] px-4 py-3 text-sm placeholder:text-[#14110D]/40 text-[#14110D]" /><label className="flex items-center gap-2 text-xs text-[#14110D]/70 uppercase tracking-widest shrink-0">Sort:<select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="flex-1 sm:flex-none min-w-0 bg-white border border-[#E8E0D0] focus:border-[#C9A96A] outline-none rounded-[2px] px-3 py-3 text-sm text-[#14110D] cursor-pointer"><option value="featured">Featured</option><option value="name">Name: A to Z</option></select></label></div>
      {searchQuery && (<p className="text-center text-xs text-[#C9A96A] tracking-widest uppercase pb-4">Showing results for {searchQuery} in {activeCategory}</p>)}
      {filtered.length === 0 ? (<p className="text-center text-sm text-[#14110D]/70 pb-16">No products found for {searchQuery} in {activeCategory}. Try another search or category.</p>) : (
      <section className="mx-auto max-w-[1200px] w-full min-w-0 px-3 sm:px-6 pb-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {filtered.map((p: any) => {
          const cardImages = getCardImages(p);
          const hasSlider = cardImages.length > 1;
          const curIdx = slideIndex[p.id] ?? 0;
          const currentImage = hasSlider ? cardImages[curIdx % cardImages.length] : (cardImages[0] || p.image);
          const wished = wishlistIds.includes(String(p.id));
          const designCount = getDesignCount(p);
          return (
          <div key={p.id} className="bg-white border border-[#E8E0D0] rounded-[2px] overflow-hidden group hover:border-[#C9A96A] flex flex-col">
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
              <div className="flex items-start justify-between gap-2"><span className="text-xs text-[#C9A96A] uppercase tracking-widest">{p.category}{p.forHer ? " - For Her" : ""}</span>
                <button type="button" aria-label={wished ? "Remove from wishlist" : "Save to wishlist"} onClick={() => toggleWishlist(p)} className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center text-base leading-none ${wished ? "bg-[#14110D] text-[#F5F1E8] border-[#14110D]" : "border-[#E8E0D0] text-[#14110D]/60 hover:border-[#C9A96A] hover:text-[#C9A96A]"}`}>{wished ? "♥" : "♡"}</button>
              </div>
              <Link href={`/product/${p.slug}`}><h3 className="text-sm font-normal uppercase text-[#14110D] hover:text-[#C9A96A] cursor-pointer break-words leading-snug whitespace-normal min-h-[2.5rem] line-clamp-none">{p.name}</h3></Link>
              <p className="text-xs text-[#14110D]/70 line-clamp-2 min-h-[2rem]">{p.description}</p>
              <p className="text-xs text-[#14110D]/70">{designCount} {designCount === 1 ? "Design" : "Designs"} Available - Delivery: Retail 12-17 Working Days - Bulk 30-45 Days After Sample Approval</p>
              <div className="flex flex-col sm:flex-row gap-2 mt-auto pt-1"><Link href={`/product/${p.slug}`} className="flex-1 block text-center bg-[#14110D] text-[#F5F1E8] text-xs font-normal uppercase py-3 rounded-[2px] whitespace-nowrap">View Product →</Link><button type="button" onClick={() => toggleWishlist(p)} className={`flex-1 block text-center text-xs font-normal uppercase py-3 rounded-[2px] border ${wished ? "bg-[#F5F1E8] border-[#C9A96A] text-[#14110D]" : "bg-white border-[#E8E0D0] text-[#14110D]"}`}>{wished ? "♥ Saved" : "♡ Wishlist"}</button></div>
            </div>
          </div>
          );
        })}
      </section>
      )}
      <section className="mx-auto max-w-[1200px] px-3 sm:px-6 pb-16 text-center">
        <p className="text-sm leading-7 text-[#14110D]/70 max-w-3xl mx-auto">Shop handcrafted full-grain leather bags, wallets, belts and gloves at KROSSFORD. Vegetable-tanned, hand-finished. Order a paid sample first, then order bulk with confidence. Leather care - clean, condition and store dry - keeps your leather beautiful for years.</p>
      </section>
    </main>
  );
}
export default function ShopPage() { return (<Suspense fallback={<main className="bg-[#F5F1E8] text-[#14110D] min-h-screen w-full min-w-0 flex flex-col items-center justify-center gap-3 px-4 text-center"><p className="text-3xl font-normal uppercase tracking-widest text-[#14110D]">Shop Collection</p><p className="text-xs text-[#14110D]/70 tracking-widest uppercase">Loading products - Handcrafted - Genuine Leather</p></main>}><ShopPageInner /></Suspense>); }
