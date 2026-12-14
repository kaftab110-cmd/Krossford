"use client";
import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { products, getProductDesigns, resolveMainCategory, buildDesignImages, type ProductColor } from "@/lib/data/shop";
import { readCartItems, saveCart } from "@/lib/cart";
import { useRegion } from "@/lib/region";
const PRODUCT_CUSTOMIZE_MODE: "BUTTON_ONLY" | "OFF" | "INLINE" = "BUTTON_ONLY";
const normalize = (s: string | number | null | undefined): string => String(s ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const FALLBACK_IMG = "/images/D2-Bifold-Black-Plain-Front.jpg";
const FIXED_COLORS: ProductColor[] = [
  { name: "Black", code: "#111111", image: "" },
  { name: "Dark Brown", code: "#3E2723", image: "" },
  { name: "Cognac Tan", code: "#B87333", image: "" },
];
function ViewChevron() { return (<span aria-hidden="true" style={{ width: 8, height: 8, flexShrink: 0, display: "inline-block", borderRight: "1.5px solid currentColor", borderTop: "1.5px solid currentColor", transform: "rotate(45deg)", marginLeft: 6, transition: "transform 0.2s ease" }} />); }
function SliderChevron({ dir }: { dir: "left" | "right" }) { return (<span aria-hidden="true" style={{ width: 9, height: 9, flexShrink: 0, display: "inline-block", borderLeft: dir === "left" ? "1.5px solid currentColor" : "none", borderBottom: dir === "left" ? "1.5px solid currentColor" : "none", borderRight: dir === "right" ? "1.5px solid currentColor" : "none", borderTop: dir === "right" ? "1.5px solid currentColor" : "none", transform: "rotate(45deg)" }} />); }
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
        if (!row) { if (!localProduct) setDbError("Product not found in Supabase for slug: " + slug); return; }
        let img = row.image || row.image_url || row.photo || FALLBACK_IMG;
        if (!img.startsWith("/") && !img.startsWith("http")) img = "/images/" + img;
        if (!img || img === "/images/") img = FALLBACK_IMG;
        setDbProduct({ id: row.id ?? slug, name: row.name || "Product", image: img, gallery: row.gallery?.length ? row.gallery : [img], designs: row.designs?.length ? row.designs : undefined, folder: row.folder || "", designCode: row.designCode || row.design_code || "D1", colour: row.colour || row.color || "Black", color: row.colour || row.color || "Black", description: row.description || "", category: row.category || "", badge: row.badge || "NEW", slug: row.slug || slug, aliases: [], price: Number(row.price || 0), colors: FIXED_COLORS, forHer: !!row.forHer, subCategory: row.subCategory || row.subcategory || "", alsoShowIn: row.alsoShowIn || row.also_show_in || "" });
      })
      .catch((e: any) => { if (!cancelled) setDbError(String(e?.message || e)); })
      .finally(() => { clearTimeout(timer); if (!cancelled) setDbLoading(false); });
    return () => { cancelled = true; clearTimeout(timer); controller.abort(); };
  }, [slug, retryCount]);
  const product: any = useMemo(() => {
    if (isDbSlug) return dbProduct;
    if (!localProduct) return dbProduct;
    if (!dbProduct) return localProduct;
    return { ...localProduct, name: dbProduct.name || localProduct.name, description: dbProduct.description || localProduct.description, price: Number(dbProduct.price) > 0 ? Number(dbProduct.price) : localProduct.price, category: dbProduct.category || localProduct.category, subCategory: dbProduct.subCategory || localProduct.subCategory, alsoShowIn: dbProduct.alsoShowIn || localProduct.alsoShowIn, forHer: dbProduct.forHer ?? localProduct.forHer, badge: dbProduct.badge || localProduct.badge };
  }, [localProduct, dbProduct, isDbSlug]);
  const displayCategory = product ? (resolveMainCategory(product) || product.category || "") : "";
  const productColors: ProductColor[] = FIXED_COLORS;
  const [selectedColor, setSelectedColor] = useState<ProductColor>(FIXED_COLORS[0]);
  const [selectedDesign, setSelectedDesign] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [mounted, setMounted] = useState(false);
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
  useEffect(() => { if (!product) return; document.title = `${product.name} - Handcrafted Full-Grain Leather | Krossford`; let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null; if (!meta) { meta = document.createElement("meta"); meta.name = "description"; document.head.appendChild(meta); } meta.content = `${product.name} - ${product.description} - ${formatPrice(product.price)}. Handcrafted for your order from full-grain leather.`; }, [product?.slug]);
  useEffect(() => { setMounted(true); try { const wl = JSON.parse(localStorage.getItem("krossford_wishlist") || "[]") as any[]; setIsLiked(!!wl.find((w: any) => String(w.slug) === String(product?.slug || product?.id))); } catch { setIsLiked(false); } setSelectedColor(FIXED_COLORS[0]); setSelectedDesign(0); setSelectedPhoto(0); setQuantity(1); setFailedImages(new Set()); setZoom(1); setPan({ x: 0, y: 0 }); autoPausedUntil.current = 0; }, [slug]);
  useEffect(() => { if (!hasSlider) return; const t = setInterval(() => { if (Date.now() < autoPausedUntil.current) return; setSelectedPhoto((prev) => (prev + 1) % safePhotos.length); }, 4000); return () => clearInterval(t); }, [hasSlider, safePhotos.length, slug, safeDesignIdx]);
  const handleColorChange = (c: ProductColor) => { setSelectedColor(c); setSelectedPhoto(0); setFailedImages(new Set()); };
  const goSlide = (dir: 1 | -1) => { autoPausedUntil.current = Date.now() + 8000; setSelectedPhoto((prev) => (prev + dir + safePhotos.length) % safePhotos.length); };
  const goToSlide = (i: number) => { autoPausedUntil.current = Date.now() + 8000; setSelectedPhoto(i); };
  const goToDesign = (i: number) => { autoPausedUntil.current = Date.now() + 8000; setSelectedDesign(i); setSelectedPhoto(0); setZoom(1); setPan({ x: 0, y: 0 }); };
  const zoomIn = () => { autoPausedUntil.current = Date.now() + 8000; setZoom((z) => Math.min(5, Math.round((z + 0.5) * 10) / 10)); };
  const zoomOut = () => { autoPausedUntil.current = Date.now() + 8000; setZoom((z) => Math.max(1, Math.round((z - 0.5) * 10) / 10)); };
  const zoomReset = () => { setZoom(1); setPan({ x: 0, y: 0 }); };
  const zoomToggle = () => { autoPausedUntil.current = Date.now() + 8000; setZoom((z) => (z > 1 ? 1 : 2)); setPan({ x: 0, y: 0 }); };
  if (!product && dbLoading) { return (<div className="min-h-screen bg-[#000000] text-[#F7F3EA] w-full min-w-0 flex items-center justify-center flex-col gap-4 p-4 sm:p-6 text-center break-words"><p className="text-xl font-bold">Loading product...</p><p className="text-xs text-[#F7F3EA]/60">Slug: {slug}</p><p className="text-xs text-[#F7F3EA]/60">Loading from /api/products...</p></div>); }
  if (!product) { return (<div className="min-h-screen bg-[#000000] text-[#F7F3EA] w-full min-w-0 flex items-center justify-center flex-col gap-4 p-4 sm:p-6 text-center break-words"><p className="text-xl font-bold">Product not found</p><p className="text-xs text-[#F7F3EA]/60">Slug: {slug}</p><p className="text-xs text-[#D4C29A]">{dbError || "Product not found in Supabase"}</p><button onClick={() => setRetryCount((c) => c + 1)} className="bg-[#141414] text-[#F7F3EA] px-5 py-2 rounded text-xs font-bold">Retry Again</button><Link href="/shop" className="bg-[#141414] text-[#F7F3EA] px-5 py-2 rounded text-xs font-bold">Back to Shop</Link><button onClick={() => { localStorage.removeItem("krossford_cart"); localStorage.removeItem("cart"); window.location.href = "/shop"; }} className="border border-[#2A2A2A] px-5 py-2 rounded text-xs">Clear Old Cart &amp; Go To Shop</button></div>); }
  const finalPrice = product.price;
  const isCustomizable = true;
  const showTotal = quantity > 1;
  const isAddonOnly = Number(finalPrice || 0) > 0 && Number(finalPrice || 0) < 99.99;
  const handleToggleWishlist = () => { const existing = JSON.parse(localStorage.getItem("krossford_wishlist") || "[]") as any[]; const foundIndex = existing.findIndex((it: any) => String(it.slug) === String(product.slug || product.id)); if (foundIndex > -1) { localStorage.setItem("krossford_wishlist", JSON.stringify(existing.filter((_: any, i: number) => i !== foundIndex))); setIsLiked(false); } else { localStorage.setItem("krossford_wishlist", JSON.stringify([...existing, { slug: product.slug || product.id, name: product.name, category: displayCategory, price: finalPrice, image: mainImage, quantity: quantity, colorName: selectedColor.name, design: currentDesignName, savedAt: Date.now() }])); setIsLiked(true); } window.dispatchEvent(new Event("wishlistUpdated")); };
  const handleMainAction = () => {
    const cartItem = { id: `${product.slug || product.id}-design${safeDesignIdx + 1}-${selectedColor.name}`, addedAt: Date.now(), slug: product.slug || product.id, name: product.name, category: displayCategory, price: finalPrice, image: mainImage, leather: product.description, quantity: quantity, colorName: selectedColor.name, colorCode: selectedColor.code, design: currentDesignName, customerType: "B2C", customMade: { enabled: false }, shipmentNote: "Delivery charges are separate - confirmed in writing before payment." };
    const existing = readCartItems<typeof cartItem>(); const foundIndex = existing.findIndex((it) => it.id === cartItem.id); if (foundIndex > -1) { existing[foundIndex].quantity = Number(existing[foundIndex].quantity || 1) + Number(quantity); } else { existing.push(cartItem); } saveCart(existing); window.dispatchEvent(new Event("storage")); window.location.href = "/cart";
  };
  const sameCategory = [...products].filter((p) => p.id !== product.id && (resolveMainCategory(p) || p.category) === displayCategory).sort((a, b) => Number(a.price) - Number(b.price));
  const otherCategory = [...products].filter((p) => p.id !== product.id && (resolveMainCategory(p) || p.category) !== displayCategory).sort((a, b) => Number(a.price) - Number(b.price));
  const related = [...sameCategory, ...otherCategory].slice(0, 3);
  const customizeHref = `/customize?product=${encodeURIComponent(product.name)}&colour=${encodeURIComponent(selectedColor.name)}&design=${encodeURIComponent(currentDesignName)}`;
  return (
    <div className="min-h-screen bg-[#000000] text-[#F7F3EA] w-full min-w-0 p-3 sm:p-6 lg:p-8 xl:p-12 overflow-x-hidden">
      <div className="max-w-6xl mx-auto w-full min-w-0">
        <p className="text-xs text-[#F7F3EA]/60 uppercase tracking-widest mb-6 break-words leading-relaxed"><Link href="/" className="hover:text-[#D4C29A] text-[#F7F3EA]/60">Home</Link> / <Link href="/shop" className="hover:text-[#D4C29A] text-[#F7F3EA]/60">Shop</Link> / <span className="text-[#D4C29A] font-semibold">{product.name}</span></p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 w-full min-w-0">
          <div className="min-w-0">
            <div className="relative w-full overflow-hidden rounded-md border border-[#2A2A2A] bg-[#141414] aspect-[4/3]" onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }} onTouchEnd={(e) => { if (touchStartX.current === null || !hasSlider) return; const dx = e.changedTouches[0].clientX - touchStartX.current; if (dx < -50) goSlide(1); if (dx > 50) goSlide(-1); touchStartX.current = null; }}>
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
                <button type="button" aria-label="Zoom Out" onClick={zoomOut} disabled={zoom <= 1} className="h-8 px-2 rounded-full bg-[#141414] text-[#F7F3EA] flex items-center justify-center text-xs font-bold leading-none disabled:opacity-40">Out</button>
                <span className="text-[#F7F3EA] text-xs font-bold min-w-10 text-center">{zoom.toFixed(1)}x</span>
                <button type="button" aria-label="Zoom In" onClick={zoomIn} disabled={zoom >= 5} className="h-8 px-2 rounded-full bg-[#D4C29A] text-[#000000] flex items-center justify-center text-xs font-bold leading-none disabled:opacity-40">In</button>
                {zoom > 1 && (<button type="button" aria-label="Reset Zoom" onClick={zoomReset} className="h-8 px-2 rounded-full bg-[#141414] text-[#F7F3EA] text-xs font-bold">Reset</button>)}
              </div>
              {hasSlider && (<><button type="button" aria-label="Previous photo" onClick={() => goSlide(-1)} className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/70 text-[#F7F3EA] flex items-center justify-center leading-none"><SliderChevron dir="left" /></button><button type="button" aria-label="Next photo" onClick={() => goSlide(1)} className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/70 text-[#F7F3EA] flex items-center justify-center leading-none"><SliderChevron dir="right" /></button><span className="absolute bottom-3 right-3 bg-black/70 text-[#F7F3EA] text-xs px-2 py-1 rounded-full z-10">{safePhoto + 1} / {safePhotos.length}</span><div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">{safePhotos.map((_, i) => (<button key={i} type="button" aria-label={`Go to photo ${i + 1}`} onClick={() => goToSlide(i)} className={`rounded-full transition-all ${i === safePhoto ? "w-4 h-2 bg-[#D4C29A]" : "w-2 h-2 bg-[#F7F3EA]/70"}`} />))}</div></>)}
            </div>
            {designs.length > 1 && (<div className="mt-6"><p className="text-xs font-bold uppercase tracking-widest text-[#F7F3EA]">Select Design: {currentDesignName}</p><div className="flex gap-3 mt-3 flex-wrap">{designs.map((d: any, i: number) => (<button key={d.name + i} onClick={() => goToDesign(i)} className={`rounded-md overflow-hidden cursor-pointer shrink-0 text-center ${safeDesignIdx === i ? "ring-2 ring-[#D4C29A]" : "ring-1 ring-[#2A2A2A]"}`}><img src={d.images[0]} alt={d.name} onError={() => markFailed(d.images[0])} className="w-20 h-20 sm:w-24 sm:h-24 object-cover" /><span className={`block text-xs py-1 px-1 ${safeDesignIdx === i ? "bg-[#000000] text-[#F7F3EA] font-bold" : "bg-[#141414] text-[#F7F3EA]/70"}`}>{d.name}</span></button>))}</div></div>)}
            {safePhotos.length > 1 && (<div className="mt-6"><p className="text-xs font-bold uppercase tracking-widest text-[#F7F3EA]">{currentDesignName} - Photos: {safePhoto + 1} / {safePhotos.length}</p><div className="flex gap-3 mt-3 flex-wrap">{safePhotos.map((g, i) => (<button key={g} onClick={() => goToSlide(i)} className={`w-16 h-16 sm:w-20 sm:h-20 rounded-md overflow-hidden cursor-pointer shrink-0 ${safePhoto === i ? "ring-2 ring-[#D4C29A]" : "ring-1 ring-[#2A2A2A]"}`}><img src={g} alt={`${currentDesignName} - Photo ${i + 1}`} onError={() => markFailed(g)} className="w-full h-full object-cover" /></button>))}</div></div>)}
            <div className="mt-6"><p className="text-xs font-bold uppercase tracking-widest text-[#F7F3EA]">Select Colour: {selectedColor.name}</p><div className="flex gap-3 mt-3 flex-wrap">{productColors.map((c: ProductColor) => (<button key={c.name} onClick={() => handleColorChange(c)} title={c.name} aria-label={c.name} style={{ background: c.code, width: 40, height: 40, borderRadius: "50%", border: selectedColor.name === c.name ? "3px solid #D4C29A" : "1px solid #2A2A2A", cursor: "pointer" }} />))}</div><div className="flex flex-wrap gap-2 mt-2">{productColors.map((c: ProductColor) => (<button key={c.name} onClick={() => handleColorChange(c)} className={`text-xs px-2.5 py-1 rounded-full border ${selectedColor.name === c.name ? "bg-[#000000] text-[#F7F3EA] font-bold border-[#000000]" : "border-[#2A2A2A] text-[#F7F3EA]/70"}`}>{c.name}</button>))}</div></div>
          </div>
          <div className="min-w-0">
            <p className="text-xs tracking-widest text-[#D4C29A] uppercase font-bold">Category: {displayCategory}</p>
            <h1 className="text-2xl sm:text-4xl uppercase mt-3 break-words leading-tight text-[#F7F3EA]" style={{ fontFamily: "var(--font-brand), 'Cormorant Garamond', Georgia, serif", fontWeight: 500 }}>{product.name}</h1>
            <p className="text-xl sm:text-2xl font-bold mt-3 text-[#F7F3EA] break-words">{formatPrice(finalPrice)}{showTotal ? (<span className="text-xs font-normal text-[#F7F3EA]/60 break-words"> - Total: {formatPrice(finalPrice * quantity)} for {quantity} {quantity > 1 ? "pcs" : "pc"}</span>) : null}</p>
            <p className="text-xs text-[#F7F3EA]/60 mt-2">{product.description}</p>
            {isAddonOnly && (<p className="mt-3 bg-[#D4C29A]/10 border border-[#D4C29A]/40 rounded-md px-3 py-2 text-xs font-bold text-[#F7F3EA]">Add-On Item - Add 2-4 products to reach $99.99 minimum order. This item alone cannot be ordered.</p>)}
            {product.badge && <span className="inline-block mt-3 bg-[#141414] border border-[#2A2A2A] text-[#D4C29A] text-xs px-2 py-1 uppercase">{product.badge}</span>}
            {isCustomizable && PRODUCT_CUSTOMIZE_MODE === "BUTTON_ONLY" && (<div className="mt-6"><Link href={customizeHref} className="flex sm:inline-flex items-center justify-center w-full sm:w-auto rounded-md h-11 px-5 text-xs font-bold uppercase tracking-widest bg-[#141414] text-[#F7F3EA] hover:bg-[#D4C29A] hover:text-[#000000]">I Want Custom Made Product <ViewChevron /></Link><p className="text-xs text-[#F7F3EA]/60 mt-2">Name / Logo / Colour - all on Customize page.</p></div>)}
            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center w-full min-w-0"><div className="flex items-center justify-between sm:justify-start border border-[#2A2A2A] rounded-md shrink-0 bg-[#141414] w-full sm:w-auto"><span className="text-xs text-[#F7F3EA]/60 uppercase pl-3 pr-1">Qty:</span><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity" className="px-3 py-2 hover:text-[#D4C29A] text-xs font-bold">Less</button><span className="px-2 font-bold min-w-8 text-center">{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity" className="px-3 py-2 hover:text-[#D4C29A] text-xs font-bold">More</button></div><button onClick={handleMainAction} className="flex-1 min-w-0 w-full sm:w-auto bg-[#141414] text-[#F7F3EA] py-3.5 px-3 rounded-md text-sm font-bold uppercase hover:bg-[#D4C29A] hover:text-[#000000] break-words leading-snug text-center">{`Add To Cart - ${formatPrice(finalPrice * quantity)}`}</button></div>
            <div className="mt-3 text-center"><Link href="/b2b" className="text-xs font-bold underline text-[#D4C29A] hover:text-[#F7F3EA] inline-flex items-center">Need Bulk? Go To B2B Wholesale <ViewChevron /></Link></div>
            <div className="mt-6 bg-[#141414] border border-[#2A2A2A] rounded-md p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F7F3EA]">How Krossford Works</p>
              <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
                <p className="text-[#F7F3EA]/70"><span className="text-[#D4C29A] font-bold">1. Genuine Full-Grain Leather -</span> Leather type confirmed in writing before you pay.</p>
                <p className="text-[#F7F3EA]/70"><span className="text-[#D4C29A] font-bold">2. Handcrafted For Your Order -</span> Cut, stitched and finished after your order.</p>
                <p className="text-[#F7F3EA]/70"><span className="text-[#D4C29A] font-bold">3. Checked Before Dispatch -</span> Every piece checked before it leaves us.</p>
                <p className="text-[#F7F3EA]/70"><span className="text-[#D4C29A] font-bold">4. Clear Returns -</span> Defect / wrong product - report with photos, we will sort it.</p>
              </div>
            </div>
            <button suppressHydrationWarning onClick={handleToggleWishlist} className="mt-4 w-full border border-[#F7F3EA] text-[#F7F3EA] text-xs uppercase font-bold py-3 rounded hover:bg-[#F7F3EA] hover:text-[#000000] transition-all">{mounted && isLiked ? "Saved in Wishlist" : "Add to Wishlist"}</button>
            <Link href="/shop" className="block text-center mt-3 text-xs underline text-[#F7F3EA]/60 hover:text-[#D4C29A]">Continue Shopping</Link>
          </div>
        </div>
        <div className="mt-10 bg-[#141414] border border-[#2A2A2A] rounded-md p-4 sm:p-5"><p className="text-xs tracking-widest uppercase text-[#F7F3EA]/60">Handcrafted Full-Grain Leather - Checked Before Dispatch - Leather Type Confirmed In Writing</p><p className="text-xs text-[#F7F3EA]/60 mt-2">Leather Care - KROSSFORD: clean, condition and store dry to keep your {product.name} beautiful for years.</p></div>
        <div className="mt-14 border-t border-[#2A2A2A] pt-8"><h2 className="text-lg uppercase tracking-widest text-[#F7F3EA]" style={{ fontFamily: "var(--font-brand), 'Cormorant Garamond', Georgia, serif", fontWeight: 500 }}>You May Also Like</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-5 w-full min-w-0">{related.map((p) => (<Link key={p.id} href={`/product/${p.slug}`} className="border border-[#2A2A2A] bg-[#141414] rounded-md overflow-hidden group hover:border-[#D4C29A] transition-colors"><div className="relative aspect-[4/3] bg-[#000000] overflow-hidden"><img src={p.image} alt={p.name} onError={(e) => { (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG; }} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div><div className="p-4"><p className="text-xs text-[#D4C29A] uppercase tracking-widest font-bold">{resolveMainCategory(p) || p.category}</p><h3 className="text-sm uppercase mt-1 text-[#F7F3EA] break-words leading-snug">{p.name}</h3><p className="text-xs text-[#F7F3EA]/60 mt-1 inline-flex items-center">View Product <ViewChevron /></p></div></Link>))}</div></div>
      </div>
    </div>
  );
}