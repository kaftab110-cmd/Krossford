// FOLDER: app/product/[slug]
// FILE: page.tsx - KROSSFORD FINAL - VERIFIED 2026-12-09
// AUDIT 2026-12-09: No Ships worldwide, MOQ category-wise, Delivery 12-17 = Crafting 7-10 + Delivery 5-7 Mon-Sat, charges separate written before payment, Returns 48h / 5-7 days + /returns link, Price from Supabase Admin / shop.ts fallback only, No courier names.
// FIX 2026-12-12: Product page se "Estimated Total: 12-17 Days" wali lambi line hatayi - ye sirf Checkout pe hogi. FOR HER badge yahan tha hi nahi, isliye kuch nahi chheda. Baaki sab same.
// FIX 2026-12-12 PRODUCT PAGE: 1) MOQ wali B2B line hatayi - ye sirf B2B page pe hogi, B2C product page pe nahi. Sirf "Need Bulk? Go To B2B" link rahega. 2) SELECT DESIGN heading sirf tab dikhega jab 2+ designs hon - 1 design ho to heading nahi dikhega. 3) Broken image fallback wallet.jpg hataya - wo file disk pe nahi hai, isliye D2-Bifold wali photo lagayi. 4) Price $99.99 se kam ho to Add-On warning dikhega. Baaki sab same.
// FIX 2026-12-12 PRODUCT PAGE (2): 1) Neeche wale paragraph se B2B line hatayi - "order a paid sample first, then order bulk" Retail product page pe nahi hogi. 2) Meta description se bhi wahi B2B + delivery line hatayi. 3) "Sample Before Bulk" chip hataya - uski jagah "Custom Made On Demand" chip lagaya. Baaki sab same.
// FIX 2026-12-12 PRODUCT HYDRATION: Wishlist localStorage se aati hai - server pe "Add to Wishlist", browser pe "Saved in Wishlist" banne se mismatch aata tha. mounted state lagaya + button pe suppressHydrationWarning. Baaki sab same.
"use client";
import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { products, getProductDesigns, resolveMainCategory, buildDesignImages, type ProductColor } from "@/lib/data/shop";
import { readCartItems, saveCart } from "@/lib/cart";
import { useRegion } from "@/lib/region";
const normalize = (s: string | number | null | undefined): string => String(s ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const FALLBACK_IMG = "/images/D2-Bifold-Black-Plain-Front.jpg";
const FIXED_COLORS: ProductColor[] = [
  { name: "Black", code: "#111111", image: "" },
  { name: "Dark Brown", code: "#3E2723", image: "" },
  { name: "Cognac Tan", code: "#B87333", image: "" },
];
export default function ProductPage() {
  const params = useParams();
  const { formatPrice } = useRegion();
  const slug = decodeURIComponent((params.slug as string) || "").trim();
  const localProduct = products.find((p) => { const target = normalize(slug); const candidates: (string | number)[] = [p.slug, p.id, p.name, ...(p.aliases || [])]; return candidates.some((c) => normalize(c) === target); });
  const isDbSlug = normalize(slug).startsWith("admin-");
  const [dbProduct, setDbProduct] = useState<any>(null);
  const [dbError, setDbError] = useState<string>("");
  const [dbLoading, setDbLoading] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  useEffect(() => {
    if (localProduct && !isDbSlug) { setDbLoading(false); return; }
    setDbLoading(true); setDbError(""); setDbProduct(null);
    let cancelled = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    fetch(`/api/products?slug=${encodeURIComponent(slug)}`, { cache: "no-store", signal: controller.signal })
      .then(async (r) => { try { return JSON.parse(await r.text()); } catch { return { products: [] }; } })
      .then((res: any) => {
        if (cancelled) return;
        if (res?.error) { setDbError(String(res.error)); return; }
        const rows: any[] = Array.isArray(res) ? res : res?.products || [];
        const row = rows.find((r: any) => normalize(r.slug) === normalize(slug) || normalize(`admin-${r.id}`) === normalize(slug) || normalize(r.id) === normalize(slug) || normalize(r.name) === normalize(slug));
        if (!row) { setDbError("Product not found in Supabase for slug: " + slug); return; }
        let img = row.image || row.image_url || row.photo || FALLBACK_IMG;
        if (!img.startsWith("/") && !img.startsWith("http")) img = "/images/" + img;
        if (!img || img === "/images/") img = FALLBACK_IMG;
        setDbProduct({ id: row.id ?? slug, name: row.name || "Product", image: img, gallery: row.gallery?.length ? row.gallery : [img], designs: row.designs?.length ? row.designs : undefined, folder: row.folder || "", designCode: row.designCode || row.design_code || "D1", colour: row.colour || row.color || "Black", color: row.colour || row.color || "Black", description: row.description || "", category: row.category || "", badge: row.badge || "NEW", slug: row.slug || slug, aliases: [], price: Number(row.price || 0), colors: FIXED_COLORS, forHer: !!row.forHer, subCategory: row.subCategory || row.subcategory || "", alsoShowIn: row.alsoShowIn || row.also_show_in || "" });
      })
      .catch((e: any) => { if (!cancelled) setDbError(String(e?.message || e)); })
      .finally(() => { clearTimeout(timer); if (!cancelled) setDbLoading(false); });
    return () => { cancelled = true; clearTimeout(timer); controller.abort(); };
  }, [slug, retryCount]);
  const product: any = isDbSlug ? dbProduct : (localProduct || dbProduct);
  const displayCategory = product ? (resolveMainCategory(product) || product.category || "") : "";
  const productColors: ProductColor[] = FIXED_COLORS;
  const [selectedColor, setSelectedColor] = useState<ProductColor>(FIXED_COLORS[0]);
  const [selectedDesign, setSelectedDesign] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [additionalOption, setAdditionalOption] = useState("none");
  const [addonAdded, setAddonAdded] = useState(false);
  const [additionalOpen, setAdditionalOpen] = useState(false);
  const [customMadeOpen, setCustomMadeOpen] = useState(false);
  const [customText, setCustomText] = useState("");
  const [isLiked, setIsLiked] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [customMadeEnabled, setCustomMadeEnabled] = useState(false);
  const [customMadeType, setCustomMadeType] = useState("");
  const [customMadeDetail, setCustomMadeDetail] = useState("");
  const [customMadeFile, setCustomMadeFile] = useState<File | null>(null);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const markFailed = (src: string) => { setFailedImages((prev) => { if (prev.has(src)) return prev; const next = new Set(prev); next.add(src); return next; }); };
  const touchStartX = useRef<number | null>(null);
  const autoPausedUntil = useRef<number>(0);
  const designs = useMemo(() => {
    if (!product) return [{ name: "Design 1", images: [FALLBACK_IMG] }];
    if (product.folder) {
      const imgs = buildDesignImages({ category: displayCategory || product.category, subCategory: product.subCategory || "", folder: product.folder, color: selectedColor.name, design: product.designCode || "D1" });
      return [{ name: `${product.designCode || "D1"} - ${product.name}`, images: imgs }];
    }
    if (product.designs?.length) return product.designs.map((d: any, i: number) => ({ name: d.name || `Design ${i + 1}`, images: [...new Set((d.images || []).filter(Boolean))] })).filter((d: any) => d.images.length > 0);
    return getProductDesigns(product);
  }, [product?.slug, product?.folder, product?.designCode, selectedColor.name, displayCategory]);
  const safeDesignIdx = Math.min(selectedDesign, designs.length - 1);
  const currentDesign = designs[safeDesignIdx] || designs[0];
  const currentDesignName = currentDesign?.name || `Design ${safeDesignIdx + 1}`;
  const designPhotosRaw: string[] = currentDesign?.images?.length ? currentDesign.images : [product?.image || FALLBACK_IMG];
  const designPhotosFiltered: string[] = designPhotosRaw.filter((g: string) => !failedImages.has(g));
  const safePhotos = designPhotosFiltered.length > 0 ? designPhotosFiltered : [FALLBACK_IMG];
  const safePhoto = Math.min(selectedPhoto, safePhotos.length - 1);
  const hasSlider = safePhotos.length > 1;
  const mainImage = failedImages.has(safePhotos[safePhoto]) ? FALLBACK_IMG : (safePhotos[safePhoto] || FALLBACK_IMG);
  useEffect(() => { if (!product) return; document.title = `${product.name} - Handcrafted Full-Grain Leather | Krossford`; let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null; if (!meta) { meta = document.createElement("meta"); meta.name = "description"; document.head.appendChild(meta); } meta.content = `${product.name} - ${product.description} - ${formatPrice(product.price)}. Handcrafted - Custom Made On Demand from full-grain leather.`; }, [product?.slug]);
  useEffect(() => { setMounted(true); try { const wl = JSON.parse(localStorage.getItem("krossford_wishlist") || "[]") as any[]; setIsLiked(!!wl.find((w: any) => String(w.slug) === String(product?.slug || product?.id))); } catch { setIsLiked(false); } setSelectedColor(FIXED_COLORS[0]); setSelectedDesign(0); setSelectedPhoto(0); setQuantity(1); setAdditionalOption("none"); setAddonAdded(false); setAdditionalOpen(false); setCustomMadeOpen(false); setCustomText(""); setUploadedFile(null); setCustomMadeEnabled(false); setCustomMadeType(""); setCustomMadeDetail(""); setCustomMadeFile(null); setFailedImages(new Set()); setZoom(1); setPan({ x: 0, y: 0 }); autoPausedUntil.current = 0; }, [slug]);
  useEffect(() => { if (!hasSlider) return; const t = setInterval(() => { if (Date.now() < autoPausedUntil.current) return; setSelectedPhoto((prev) => (prev + 1) % safePhotos.length); }, 4000); return () => clearInterval(t); }, [hasSlider, safePhotos.length, slug, safeDesignIdx]);
  const handleColorChange = (c: ProductColor) => { setSelectedColor(c); setSelectedPhoto(0); setFailedImages(new Set()); };
  const goSlide = (dir: 1 | -1) => { autoPausedUntil.current = Date.now() + 8000; setSelectedPhoto((prev) => (prev + dir + safePhotos.length) % safePhotos.length); };
  const goToSlide = (i: number) => { autoPausedUntil.current = Date.now() + 8000; setSelectedPhoto(i); };
  const goToDesign = (i: number) => { autoPausedUntil.current = Date.now() + 8000; setSelectedDesign(i); setSelectedPhoto(0); setZoom(1); setPan({ x: 0, y: 0 }); };
  const zoomIn = () => { autoPausedUntil.current = Date.now() + 8000; setZoom((z) => Math.min(5, Math.round((z + 0.5) * 10) / 10)); };
  const zoomOut = () => { autoPausedUntil.current = Date.now() + 8000; setZoom((z) => Math.max(1, Math.round((z - 0.5) * 10) / 10)); };
  const zoomReset = () => { setZoom(1); setPan({ x: 0, y: 0 }); };
  const zoomToggle = () => { autoPausedUntil.current = Date.now() + 8000; setZoom((z) => (z > 1 ? 1 : 2)); setPan({ x: 0, y: 0 }); };
  if (!product && dbLoading) { return (<div className="min-h-screen bg-black text-white w-full min-w-0 flex items-center justify-center flex-col gap-4 p-4 sm:p-6 text-center break-words"><p className="text-xl font-bold text-white">Loading product...</p><p className="text-xs text-zinc-300">Slug: {slug}</p><p className="text-xs text-zinc-300">Loading from /api/products...</p></div>); }
  if (!product) { return (<div className="min-h-screen bg-black text-white w-full min-w-0 flex items-center justify-center flex-col gap-4 p-4 sm:p-6 text-center break-words"><p className="text-xl font-bold text-white">Product not found</p><p className="text-xs text-zinc-300">Slug: {slug}</p><p className="text-xs text-red-400">{dbError || "Product not found in Supabase"}</p><button onClick={() => setRetryCount((c) => c + 1)} className="bg-[#D4AF37] text-black px-5 py-2 rounded text-xs font-bold">Retry Again</button><Link href="/shop" className="bg-[#D4AF37] text-black px-5 py-2 rounded text-xs font-bold">Back to Shop</Link><button onClick={() => { localStorage.removeItem("krossford_cart"); localStorage.removeItem("cart"); window.location.href = "/shop"; }} className="border border-zinc-600 px-5 py-2 rounded text-xs text-white">Clear Old Cart & Go To Shop</button></div>); }
  const finalPrice = product.price;
  const isCustomizable = true;
  const showTotal = quantity > 1;
  const isAddonOnly = Number(finalPrice || 0) > 0 && Number(finalPrice || 0) < 99.99;
  const addonLabel = additionalOption === "engraving" ? "Custom Name / Initials" : additionalOption === "image" ? "Upload Your Own Image" : additionalOption === "both" ? "Custom Text + Upload Image" : "";
  const handleAddAddon = () => { if ((additionalOption === "engraving" || additionalOption === "both") && !customText.trim()) { alert("Please enter your Name / Initials for engraving"); return; } if ((additionalOption === "image" || additionalOption === "both") && !uploadedFile) { alert("Please upload your image"); return; } setAddonAdded(true); };
  const handleToggleWishlist = () => { const existing = JSON.parse(localStorage.getItem("krossford_wishlist") || "[]") as any[]; const foundIndex = existing.findIndex((it: any) => String(it.slug) === String(product.slug || product.id)); if (foundIndex > -1) { localStorage.setItem("krossford_wishlist", JSON.stringify(existing.filter((_: any, i: number) => i !== foundIndex))); setIsLiked(false); } else { localStorage.setItem("krossford_wishlist", JSON.stringify([...existing, { slug: product.slug || product.id, name: product.name, category: displayCategory, price: finalPrice, image: mainImage, quantity: quantity, colorName: selectedColor.name, design: currentDesignName, savedAt: Date.now() }])); setIsLiked(true); } window.dispatchEvent(new Event("wishlistUpdated")); };
  const handleMainAction = () => {
    if (isCustomizable && (additionalOption === "engraving" || additionalOption === "both") && !customText.trim()) { alert("Please enter your Name / Initials for engraving"); return; }
    if ((additionalOption === "image" || additionalOption === "both") && !uploadedFile) { alert("Please upload your image"); return; }
    if (customMadeEnabled && !customMadeType) { alert("Please select what you want to customize."); return; }
    if (customMadeEnabled && !customMadeDetail.trim() && !customMadeFile) { alert("Please write your requirements or upload your design."); return; }
    const cartItem = { id: `${product.slug || product.id}-design${safeDesignIdx + 1}-${selectedColor.name}-${additionalOption}-${customText}`, addedAt: Date.now(), slug: product.slug || product.id, name: product.name, category: displayCategory, price: finalPrice, image: mainImage, leather: product.description, quantity: quantity, colorName: selectedColor.name, colorCode: selectedColor.code, design: currentDesignName, customerType: "B2C", additionalOption: additionalOption, customText: customText, uploadedFileName: uploadedFile ? uploadedFile.name : "", customMade: customMadeEnabled ? { enabled: true, type: customMadeType, detail: customMadeDetail, fileName: customMadeFile ? customMadeFile.name : "" } : { enabled: false }, extraChargesNote: customMadeEnabled || additionalOption !== "none" ? "Extra charges apply for customization - final price will be confirmed after order confirmation." : "", shipmentNote: "Delivery charges are separate - confirmed in writing before payment." };
    const existing = readCartItems<typeof cartItem>(); const foundIndex = existing.findIndex((it) => it.id === cartItem.id); if (foundIndex > -1) { existing[foundIndex].quantity = Number(existing[foundIndex].quantity || 1) + Number(quantity); } else { existing.push(cartItem); } saveCart(existing); window.dispatchEvent(new Event("storage")); window.location.href = "/cart";
  };
  const sameCategory = [...products].filter((p) => p.id !== product.id && (resolveMainCategory(p) || p.category) === displayCategory).sort((a, b) => Number(a.price) - Number(b.price));
  const otherCategory = [...products].filter((p) => p.id !== product.id && (resolveMainCategory(p) || p.category) !== displayCategory).sort((a, b) => Number(a.price) - Number(b.price));
  const related = [...sameCategory, ...otherCategory].slice(0, 3);
  return (
    <div className="min-h-screen bg-black text-white w-full min-w-0 p-3 sm:p-6 lg:p-8 xl:p-12 overflow-x-hidden">
      <div className="max-w-6xl mx-auto w-full min-w-0">
        <p className="text-xs text-zinc-300 uppercase tracking-widest mb-6 break-words leading-relaxed"><Link href="/" className="hover:text-[#D4AF37] text-zinc-300">Home</Link> / <Link href="/shop" className="hover:text-[#D4AF37] text-zinc-300">Shop</Link> / <span className="text-[#D4AF37] font-semibold">{product.name}</span></p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 w-full min-w-0">
          <div className="min-w-0">
            <div className="relative w-full overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 aspect-[4/3]" onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }} onTouchEnd={(e) => { if (touchStartX.current === null || !hasSlider) return; const dx = e.changedTouches[0].clientX - touchStartX.current; if (dx < -50) goSlide(1); if (dx > 50) goSlide(-1); touchStartX.current = null; }}>
              <img src={mainImage} alt={product.name} onError={() => markFailed(mainImage)} onDoubleClick={zoomToggle}
                onMouseDown={(e) => { if (zoom <= 1) return; setIsDragging(true); dragStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y }; }}
                onMouseMove={(e) => { if (!isDragging || !dragStart.current) return; setPan({ x: dragStart.current.panX + (e.clientX - dragStart.current.x), y: dragStart.current.panY + (e.clientY - dragStart.current.y) }); }}
                onMouseUp={() => { setIsDragging(false); dragStart.current = null; }}
                onMouseLeave={() => { setIsDragging(false); dragStart.current = null; }}
                onTouchStart={(e) => { if (zoom <= 1) return; const t = e.touches[0]; dragStart.current = { x: t.clientX, y: t.clientY, panX: pan.x, panY: pan.y }; }}
                onTouchMove={(e) => { if (!dragStart.current) return; const t = e.touches[0]; setPan({ x: dragStart.current.panX + (t.clientX - dragStart.current.x), y: dragStart.current.panY + (t.clientY - dragStart.current.y) }); }}
                onTouchEnd={() => { dragStart.current = null; }}
                draggable={false} style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: "center center", transition: isDragging ? "none" : "transform 0.2s ease" }} className={`w-full h-full object-cover select-none ${zoom > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"}`} />
              <div className="absolute top-2 left-2 z-30 flex items-center gap-1 bg-black/80 rounded-full p-1">
                <button type="button" aria-label="Zoom Out" onClick={zoomOut} disabled={zoom <= 1} className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center text-lg font-bold leading-none disabled:opacity-40">-</button>
                <span className="text-white text-xs font-bold min-w-10 text-center">{zoom.toFixed(1)}x</span>
                <button type="button" aria-label="Zoom In" onClick={zoomIn} disabled={zoom >= 5} className="w-8 h-8 rounded-full bg-[#D4AF37] text-black flex items-center justify-center text-lg font-bold leading-none disabled:opacity-40">+</button>
                {zoom > 1 && (<button type="button" aria-label="Reset Zoom" onClick={zoomReset} className="h-8 px-2 rounded-full bg-zinc-800 text-white text-xs font-bold">Reset</button>)}
              </div>
              {hasSlider && (<><button type="button" aria-label="Previous photo" onClick={() => goSlide(-1)} className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center text-lg leading-none">‹</button><button type="button" aria-label="Next photo" onClick={() => goSlide(1)} className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center text-lg leading-none">›</button><span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full z-10">{safePhoto + 1} / {safePhotos.length}</span><div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">{safePhotos.map((_, i) => (<button key={i} type="button" aria-label={`Go to photo ${i + 1}`} onClick={() => goToSlide(i)} className={`rounded-full transition-all ${i === safePhoto ? "w-4 h-2 bg-[#D4AF37]" : "w-2 h-2 bg-white/70"}`} />))}</div></>)}
            </div>
            <p className="text-xs text-zinc-300 mt-2">{product.description}</p>
            {designs.length > 1 && (<div className="mt-5"><p className="text-sm font-bold text-white">SELECT DESIGN: {currentDesignName}</p><div className="flex gap-3 mt-3 flex-wrap">{designs.map((d: any, i: number) => (<button key={d.name + i} onClick={() => goToDesign(i)} className={`rounded-lg overflow-hidden cursor-pointer shrink-0 text-center ${safeDesignIdx === i ? "ring-2 ring-[#D4AF37]" : "ring-1 ring-zinc-700"}`}><img src={d.images[0]} alt={d.name} onError={() => markFailed(d.images[0])} className="w-20 h-20 sm:w-24 sm:h-24 object-cover" /><span className={`block text-xs py-1 px-1 ${safeDesignIdx === i ? "bg-[#D4AF37] text-black font-bold" : "bg-zinc-900 text-zinc-200"}`}>{d.name}</span></button>))}</div></div>)}
            {safePhotos.length > 1 && (<div className="mt-5"><p className="text-sm font-bold text-white">{currentDesignName} - Photos: {safePhoto + 1} / {safePhotos.length}</p><div className="flex gap-3 mt-3 flex-wrap">{safePhotos.map((g, i) => (<button key={g} onClick={() => goToSlide(i)} className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden cursor-pointer shrink-0 ${safePhoto === i ? "ring-2 ring-[#D4AF37]" : "ring-1 ring-zinc-700"}`}><img src={g} alt={`${currentDesignName} - Photo ${i + 1}`} onError={() => markFailed(g)} className="w-full h-full object-cover" /></button>))}</div></div>)}
            <div className="mt-5"><p className="text-sm font-bold text-white">SELECT COLOUR: {selectedColor.name}</p><div className="flex gap-3 mt-3 flex-wrap">{productColors.map((c: ProductColor) => (<button key={c.name} onClick={() => handleColorChange(c)} title={c.name} aria-label={c.name} style={{ background: c.code, width: 40, height: 40, borderRadius: "50%", border: selectedColor.name === c.name ? "3px solid #D4AF37" : "1px solid #3f3f46", cursor: "pointer" }} />))}</div><div className="flex flex-wrap gap-2 mt-2">{productColors.map((c: ProductColor) => (<button key={c.name} onClick={() => handleColorChange(c)} className={`text-xs px-2.5 py-1 rounded-full border ${selectedColor.name === c.name ? "bg-[#D4AF37] text-black font-bold border-[#D4AF37]" : "border-zinc-700 text-zinc-200"}`}>{c.name}</button>))}</div></div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs"><span className="bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full text-zinc-200">100% Genuine Leather</span><span className="bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full text-zinc-200">Handcrafted</span><span className="bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full text-zinc-200">Custom Made On Demand</span></div>
          </div>
          <div className="min-w-0">
            <p className="text-xs tracking-widest text-[#D4AF37] uppercase font-bold">Category: {displayCategory}</p>
            <h1 className="text-xl sm:text-3xl font-bold uppercase mt-2 break-words leading-snug text-white">{product.name}</h1>
            <p className="text-lg sm:text-xl font-bold mt-2 text-[#D4AF37] break-words">{formatPrice(finalPrice)}{showTotal ? (<span className="text-xs font-normal text-zinc-300 break-words"> - Total: {formatPrice(finalPrice * quantity)} for {quantity} {quantity > 1 ? "pcs" : "pc"}</span>) : null}</p>
            {isAddonOnly && (<p className="mt-2 bg-[#D4AF37]/10 border border-[#D4AF37]/40 rounded-md px-3 py-2 text-xs font-bold text-[#D4AF37]">Add-On Item - Add 2-4 products to reach $99.99 minimum order. This item alone cannot be ordered.</p>)}
            <p className="text-xs text-[#D4AF37] mt-1 tracking-wide">Genuine Leather - Leather Type Confirmed In Writing (Cow / Buffalo / Sheep / Goat / Camel)</p>
            {product.badge && <span className="inline-block mt-2 bg-zinc-900 border border-[#D4AF37]/30 text-[#D4AF37] text-xs px-2 py-1 uppercase">{product.badge}</span>}
            {isCustomizable && (<div className="mt-6"><button type="button" onClick={() => setAdditionalOpen((v) => !v)} aria-expanded={additionalOpen} className={`rounded-full h-10 px-4 text-xs font-bold uppercase tracking-widest border transition-all ${additionalOpen || additionalOption !== "none" ? "bg-[#D4AF37] text-black border-[#D4AF37]" : "bg-zinc-950 text-white border-zinc-700 hover:border-[#D4AF37]"}`}>Additional Options {addonAdded && additionalOption !== "none" ? "✓ " : ""}{additionalOpen ? "▲" : "▼"}</button>{additionalOpen && (<div className="mt-3 bg-zinc-950 border border-zinc-800 rounded-lg p-4 sm:p-5"><div className="space-y-4"><label className="flex items-start gap-3 cursor-pointer"><input type="radio" name="additional" checked={additionalOption === "none"} onChange={() => { setAdditionalOption("none"); setAddonAdded(false); }} className="mt-1 w-4 h-4 accent-[#D4AF37] shrink-0" /><span className="flex-1 min-w-0"><span className="block text-sm font-medium text-white">No Additional Option</span><span className="text-xs text-zinc-300">Simple order without customization</span></span></label><label className="flex items-start gap-3 cursor-pointer"><input type="radio" name="additional" checked={additionalOption === "engraving"} onChange={() => { setAdditionalOption("engraving"); setAddonAdded(false); }} className="mt-1 w-4 h-4 accent-[#D4AF37] shrink-0" /><span className="flex-1 min-w-0"><span className="block text-sm font-medium text-white">Custom Name / Initials (Text Engraving)</span><span className="text-xs text-zinc-300">Your name will be engraved</span></span></label><label className="flex items-start gap-3 cursor-pointer"><input type="radio" name="additional" checked={additionalOption === "image"} onChange={() => { setAdditionalOption("image"); setAddonAdded(false); }} className="mt-1 w-4 h-4 accent-[#D4AF37] shrink-0" /><span className="flex-1 min-w-0"><span className="block text-sm font-medium text-white">Upload Your Own Image</span><span className="text-xs text-zinc-300">Upload your logo / design</span></span></label><label className="flex items-start gap-3 cursor-pointer"><input type="radio" name="additional" checked={additionalOption === "both"} onChange={() => { setAdditionalOption("both"); setAddonAdded(false); }} className="mt-1 w-4 h-4 accent-[#D4AF37] shrink-0" /><span className="flex-1 min-w-0"><span className="block text-sm font-medium text-white">Custom Text + Upload Image</span><span className="text-xs text-zinc-300">Both text and image</span></span></label>{additionalOption !== "none" && (<button onClick={() => { setAdditionalOption("none"); setAddonAdded(false); setCustomText(""); setUploadedFile(null); }} className="text-xs underline text-zinc-300">Clear Selection</button>)}</div>{additionalOption !== "none" && !addonAdded && (<button onClick={handleAddAddon} className="mt-4 w-full bg-[#D4AF37] text-black py-2.5 px-3 rounded-md text-xs font-bold uppercase tracking-widest hover:bg-amber-300">Add This Option →</button>)}{addonAdded && additionalOption !== "none" && (<p className="mt-4 bg-[#D4AF37]/10 border border-[#D4AF37]/40 rounded-md px-3 py-2 text-xs font-bold text-[#D4AF37]">✓ Add-On Added: {addonLabel}</p>)}{(additionalOption === "engraving" || additionalOption === "both") && (<div className="mt-4 bg-black border border-[#D4AF37]/30 rounded-md p-3"><label className="text-xs font-bold uppercase text-zinc-300">Enter Your Name / Initials *</label><input type="text" value={customText} onChange={(e) => setCustomText(e.target.value)} placeholder="e.g. A. Khan / AK" maxLength={20} className="mt-1 w-full border border-zinc-700 rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#D4AF37] bg-zinc-950 text-white" /><p className="text-xs text-zinc-300 mt-1">{customText.length} / 20</p></div>)}{(additionalOption === "image" || additionalOption === "both") && (<div className="mt-4 bg-black border border-[#D4AF37]/30 rounded-md p-3"><label className="text-xs font-bold uppercase text-zinc-300">Upload Your Image / Logo *</label><label className="mt-1 w-full border-2 border-dashed border-zinc-700 rounded-md px-3 py-5 text-center block cursor-pointer hover:border-[#D4AF37] bg-zinc-950"><span className="text-sm text-zinc-300">{uploadedFile ? `Selected: ${uploadedFile.name}` : "Click to Upload Image (JPG / PNG)"}</span><input type="file" accept="image/*" className="hidden" onChange={(e) => setUploadedFile(e.target.files?.[0] || null)} /></label></div>)}</div>)}</div>)}
            {isCustomizable && (<div className="mt-4"><button type="button" onClick={() => { const next = !customMadeOpen; setCustomMadeOpen(next); if (next) setCustomMadeEnabled(true); else { setCustomMadeEnabled(false); setCustomMadeType(""); setCustomMadeDetail(""); setCustomMadeFile(null); } }} aria-expanded={customMadeOpen} className={`rounded-full h-10 px-4 text-xs font-bold uppercase tracking-widest border transition-all ${customMadeOpen || customMadeEnabled ? "bg-[#D4AF37] text-black border-[#D4AF37]" : "bg-zinc-950 text-white border-[#D4AF37]/50 hover:border-[#D4AF37]"}`}>I Want Custom Made Product {customMadeOpen ? "▲" : "▼"}</button>{customMadeOpen && (<div className="mt-3 bg-zinc-950 border border-[#D4AF37]/30 rounded-lg p-4 sm:p-5"><div className="space-y-4"><div><p className="text-xs font-bold uppercase text-zinc-300">What Do You Want To Customize? *</p><div className="mt-2 space-y-2">{[{ v: "full", l: "Full Product", d: "Full product as per your requirements" }, { v: "stitching", l: "Stitching", d: "Stitching as per your requirement" }, { v: "design", l: "Design Change", d: "Change the design of this product" }, { v: "size-colour", l: "Size / Colour Change", d: "Size or colour as per your choice" }, { v: "logo-name", l: "Add Logo / Name", d: "Add logo, name or initials" }].map((o) => (<label key={o.v} className="flex items-start gap-3 cursor-pointer"><input type="radio" name="customMadeType" checked={customMadeType === o.v} onChange={() => setCustomMadeType(o.v)} className="mt-1 w-4 h-4 accent-[#D4AF37] shrink-0" /><span className="flex-1 min-w-0"><span className="block text-sm font-medium text-white">{o.l}</span><span className="text-xs text-zinc-300">{o.d}</span></span></label>))}</div></div><div><label className="text-xs font-bold uppercase text-zinc-300">Upload Design Image (Optional)</label><label className="mt-1 w-full border-2 border-dashed border-zinc-700 rounded-md px-3 py-5 text-center block cursor-pointer hover:border-[#D4AF37] bg-black"><span className="text-sm text-zinc-300">{customMadeFile ? `Selected: ${customMadeFile.name}` : "Click to Upload Design Image (JPG / PNG) - Optional"}</span><input type="file" accept="image/*" className="hidden" onChange={(e) => setCustomMadeFile(e.target.files?.[0] || null)} /></label></div><div><label className="text-xs font-bold uppercase text-zinc-300">Your Requirements *</label><textarea value={customMadeDetail} onChange={(e) => setCustomMadeDetail(e.target.value)} placeholder="e.g. Size, colour, pockets..." maxLength={500} rows={4} className="mt-1 w-full border border-zinc-700 rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#D4AF37] bg-black text-white" /><p className="text-xs text-zinc-300 mt-1">{customMadeDetail.length} / 500</p></div><button onClick={() => { setCustomMadeOpen(false); setCustomMadeEnabled(false); setCustomMadeType(""); setCustomMadeDetail(""); setCustomMadeFile(null); }} className="text-xs underline text-zinc-300">Clear Custom Made Selection</button></div></div>)}</div>)}
            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center w-full min-w-0"><div className="flex items-center justify-between sm:justify-start border border-zinc-700 rounded-md shrink-0 bg-zinc-950 w-full sm:w-auto"><span className="text-xs text-zinc-300 uppercase pl-3 pr-1">Qty:</span><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity" className="px-3 py-2 hover:text-[#D4AF37] text-base font-bold text-white">-</button><span className="px-2 font-bold min-w-8 text-center text-white">{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity" className="px-3 py-2 hover:text-[#D4AF37] text-base font-bold text-white">+</button></div><button onClick={handleMainAction} className="flex-1 min-w-0 w-full sm:w-auto bg-[#D4AF37] text-black py-3 px-3 rounded-md text-sm font-bold uppercase hover:bg-amber-300 break-words leading-snug text-center">{`Add To Cart - ${formatPrice(finalPrice * quantity)}`}</button></div>
            <div className="mt-3 text-center"><Link href="/b2b" className="text-xs font-bold underline text-[#D4AF37] hover:text-amber-300">Need Bulk? Go To B2B Wholesale -&gt;</Link></div>
            <div className="mt-3 bg-zinc-950 border border-zinc-800 rounded-lg p-3 space-y-1"><p className="text-xs text-zinc-300">Returns: Manufacturing defect / wrong product - report within 48 hours with photos / video. Transit damage - report within 5-7 days with unboxing video + clear photos. Full details: <Link href="/returns" className="underline text-[#D4AF37]">Returns</Link></p><p className="text-xs text-zinc-400">Delivery charges are separate, not included in product price - confirmed in writing before payment. Details: <Link href="/shipping" className="underline text-[#D4AF37]">Shipping</Link></p></div>
            <button suppressHydrationWarning onClick={handleToggleWishlist} className="mt-4 w-full border border-[#D4AF37] text-[#D4AF37] text-xs uppercase font-bold py-3 rounded hover:bg-[#D4AF37] hover:text-black transition-all">{mounted && isLiked ? "Saved in Wishlist" : "Add to Wishlist"}</button>
            <Link href="/shop" className="block text-center mt-3 text-xs underline text-zinc-300 hover:text-[#D4AF37]">Continue Shopping</Link>
          </div>
        </div>
        <div className="mt-10 bg-zinc-950 border border-zinc-800 rounded-lg p-4 sm:p-5"><p className="text-sm leading-7 text-zinc-300">Handcrafted from full-grain leather - vegetable-tanned, carefully cut and hand-finished by KROSSFORD. Choose your colour and design.</p><p className="mt-2 text-xs text-zinc-400">Leather Care - KROSSFORD: clean, condition and store dry to keep your {product.name} beautiful for years.</p></div>
        <div className="mt-14 border-t border-zinc-800 pt-8"><h2 className="text-lg font-bold uppercase tracking-widest text-white">You May Also Like</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-5 w-full min-w-0">{related.map((p) => (<Link key={p.id} href={`/product/${p.slug}`} className="border border-zinc-800 bg-zinc-950 rounded-lg overflow-hidden group hover:border-[#D4AF37] transition-colors"><div className="relative aspect-[4/3] bg-zinc-900 overflow-hidden"><img src={p.image} alt={p.name} onError={(e) => { (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG; }} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div><div className="p-4"><p className="text-xs text-[#D4AF37] uppercase tracking-widest font-bold">{resolveMainCategory(p) || p.category}</p><h3 className="text-sm font-semibold uppercase mt-1 text-white break-words leading-snug">{p.name}</h3><p className="text-xs text-zinc-300 mt-1">View Product -&gt;</p></div></Link>))}</div></div>
      </div>
    </div>
  );
}