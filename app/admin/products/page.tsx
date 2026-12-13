"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { MAIN_CATEGORIES, getSubCategoriesForCategory, resolveMainCategory, resolveAlsoShowInMain, products as SHOP_PRODUCTS } from "@/lib/data/shop";
type Product = { id: number; name: string; price: number; category: string; subCategory?: string; alsoShowIn?: string; image: string; stock: number; description: string; is_active: boolean; slug?: string; forHer?: boolean; forHim?: boolean; _source?: "supabase" | "shop"; _shopId?: number };
// CATEGORIES - LOCKED: Sirf Shop wali 9 Categories. Purani wali (Card Holders / Bags / Apparel / Travel & Office / Custom & Gifts / Sets) yahan NAHI - warna Shop se match nahi hoga.
// Sub-Category - CATEGORY_TREE se aayegi. Category pehle, phir Sub-Category. Bina Sub-Category ke Save NAHI hoga.
// Also Show In - Max 1. Main Category + Max 1 Also. Duplicate product NAHI banana.
// FIX - ADMIN AUDIT: Dikhega / Filter / List wali Category ab resolveMainCategory se aayegi - Sub pehle, Category baad me. Edit Full dabate hi purani Category (Bags/Apparel/Sets) nayi Main me convert ho jayegi, taake Save dabate hi purani wapas save na ho.
// FIX - ADMIN AUDIT 2: getMain / getAlso ab poora product (naam samet) bhejenge - Sub khaali wale Biker Gloves ka Main naam se Bikers niklega. Tooti classes text- -> text-xs kar di.
// FIX - ADMIN PRICE SYSTEM: Final Prices yahin se manage hongi. Price yahan se save karte hi Supabase me save hogi aur sab customers ko nayi price dikhegi. shop.ts wali price sirf Default / Fallback hai. Price 0 ya khaali save nahi hogi.
// FIX 2026-12-11: Refresh button lagaya - Supabase se nayi list dobara aayegi.
// FIX - 2026-12-12 FRONTEND EDIT ALL: Ab shop.ts wale saare products bhi isi Admin page pe dikhenge - Price Edit / Edit Full / Hide sab yahin se. shop.ts wale ki Price/Category edit karte hi wo Supabase me ban jayega aur uske baad se wahi Supabase wala chalega. shop.ts file ko browser se delete nahi kar sakte, isliye shop.ts wale ka Delete = Hide. Shop page ko Supabase wali Price/Hide ko pehle dekhna hai.
// FIX - 2026-12-12 HAIR-ON EASY: Category Western / Hair-On select karte hi Description me Hair-On wali line khud lag jayegi - Each Print Varies, Light Shedding... Agar pehle se lagi hai to dobara nahi lagegi. Admin se hi sab manage hoga, shop.ts kholne ki zaroorat nahi. Baaki sab same.
// FIX - 2026-12-13 SUPABASE BUCKET: Photo ab product-images bucket me save hogi. Bari photo khud compress hogi. Edit Full me bhi photo upload button lag gaya.
const CATEGORIES = [...MAIN_CATEGORIES] as string[];
const HAIR_ON_NOTE = "Each Print Varies, Light Shedding At Start Is Normal. Keep Away From Water And Perfume.";
const withHairOnNote = (desc: string, cat: string) => {
  const d = String(desc || "").trim();
  if (cat !== "Western / Hair-On") return d;
  if (d.includes("Each Print Varies")) return d;
  return d ? `${d} ${HAIR_ON_NOTE}` : HAIR_ON_NOTE;
};
const slugify = (s: string) => String(s || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const getMain = (p: Product | any): string => resolveMainCategory(p as any) || p?.category || "";
const getAlso = (p: Product | any): string => resolveAlsoShowInMain(p as any) || p?.alsoShowIn || p?.also_show_in || "";
const getSub = (p: Product | any): string => p?.subCategory || p?.subcategory || "";
// FIX - COMPRESS: Bari image ko browser me hi chhota karo, taake upload fail na ho. Chhoti image jaisi hai waisi hi jayegi.
const compressImage = (file: File): Promise<File> => {
  return new Promise((resolve) => {
    if (file.size <= 1024 * 1024) return resolve(file);
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const maxSide = 1600;
      let w = img.width;
      let h = img.height;
      if (w > maxSide || h > maxSide) {
        const ratio = Math.min(maxSide / w, maxSide / h);
        w = Math.round(w * ratio);
        h = Math.round(h * ratio);
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(file);
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => {
        if (!blob) return resolve(file);
        const newName = file.name.replace(/\.[^.]+$/, "") + ".jpg";
        resolve(new File([blob], newName, { type: "image/jpeg" }));
      }, "image/jpeg", 0.82);
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
    img.src = url;
  });
};
export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState(""); const [price, setPrice] = useState(""); const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState(""); const [alsoShowIn, setAlsoShowIn] = useState("");
  const [slug, setSlug] = useState(""); const [slugTouched, setSlugTouched] = useState(false);
  const [image, setImage] = useState(""); const [stock, setStock] = useState("10"); const [description, setDescription] = useState("");
  const [forHer, setForHer] = useState(false); const [forHim, setForHim] = useState(false); const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState(""); const [catFilter, setCatFilter] = useState("All");
  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState(""); const [editPrice, setEditPrice] = useState(""); const [editStock, setEditStock] = useState("");
  const [editCategory, setEditCategory] = useState(""); const [editSubCategory, setEditSubCategory] = useState(""); const [editAlsoShowIn, setEditAlsoShowIn] = useState(""); const [editImage, setEditImage] = useState(""); const [editDescription, setEditDescription] = useState("");
  const [editForHer, setEditForHer] = useState(false); const [editForHim, setEditForHim] = useState(false);
  const [msg, setMsg] = useState(""); const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [priceOnlyId, setPriceOnlyId] = useState<number | null>(null);
  const [priceOnlyValue, setPriceOnlyValue] = useState("");
  const [savingPriceId, setSavingPriceId] = useState<number | null>(null);
  const [editUploading, setEditUploading] = useState(false);
  const load = async () => { setLoading(true); try { const res = await fetch("/api/products?all=true"); const j = await res.json() as { products?: Product[] }; const supa = (j.products || []) as Product[]; const supaSlugs = new Set(supa.map((x) => slugify(x.slug || x.name))); const supaIds = new Set(supa.map((x) => x.id)); const shopMapped: Product[] = SHOP_PRODUCTS.filter((s) => !supaSlugs.has(slugify(s.slug)) && !supaIds.has(s.id)).map((s) => ({ id: s.id, name: s.name, price: s.price, category: getMain(s as any) || s.category, subCategory: getSub(s as any), alsoShowIn: getAlso(s as any), image: s.image, stock: 10, description: s.description, is_active: true, slug: s.slug, forHer: !!s.forHer, forHim: !!s.forHim, _source: "shop" as const, _shopId: s.id })); const supaMapped: Product[] = supa.map((x) => ({ ...x, _source: "supabase" as const })); const merged = [...supaMapped, ...shopMapped]; merged.sort((a, b) => a.name.localeCompare(b.name)); setProducts(merged); } catch { const shopMapped: Product[] = SHOP_PRODUCTS.map((s) => ({ id: s.id, name: s.name, price: s.price, category: getMain(s as any) || s.category, subCategory: getSub(s as any), alsoShowIn: getAlso(s as any), image: s.image, stock: 10, description: s.description, is_active: true, slug: s.slug, forHer: !!s.forHer, forHim: !!s.forHim, _source: "shop" as const, _shopId: s.id })); setProducts(shopMapped); } setLoading(false); setRefreshing(false); };
  useEffect(() => { load(); }, []);
  const handleRefresh = () => { setMsg(""); setRefreshing(true); load(); };
  const onNameChange = (v: string) => { setName(v); if (!slugTouched) setSlug(slugify(v)); };
  const onCategoryChange = (v: string) => { setCategory(v); setSubCategory(""); setAlsoShowIn(""); };
  const onEditCategoryChange = (v: string) => { setEditCategory(v); setEditSubCategory(""); setEditAlsoShowIn(""); };
  const subList = category ? getSubCategoriesForCategory(category) : [];
  const editSubList = editCategory ? getSubCategoriesForCategory(editCategory) : [];
  const editCategoryOptions = editCategory && !CATEGORIES.includes(editCategory) ? [editCategory, ...CATEGORIES] : CATEGORIES;
  const onImageFile = async (f: File | null) => {
    if (!f) return; setUploading(true); setMsg("");
    try {
      const smallFile = await compressImage(f);
      const fd = new FormData(); fd.append("file", smallFile); fd.append("bucket", "product-images");
      const res = await fetch("/api/upload", { method: "POST", body: fd }); const j = await res.json().catch(() => ({}));
      if (res.ok && (j.url || j.image)) { setImage(j.url || j.image); setMsg("✅ Photo upload ho gayi! Supabase me save ho gayi."); }
      else setMsg(`Photo upload nahi hui — ${j.error || "dobara try karo"}`);
    }
    catch { setMsg("Photo upload nahi hui — link paste kar do."); } setUploading(false);
  };
  const onEditImageFile = async (f: File | null) => {
    if (!f) return; setEditUploading(true); setMsg("");
    try {
      const smallFile = await compressImage(f);
      const fd = new FormData(); fd.append("file", smallFile); fd.append("bucket", "product-images");
      const res = await fetch("/api/upload", { method: "POST", body: fd }); const j = await res.json().catch(() => ({}));
      if (res.ok && (j.url || j.image)) { setEditImage(j.url || j.image); setMsg("✅ Photo upload ho gayi! Save dabao."); }
      else setMsg(`Photo upload nahi hui — ${j.error || "dobara try karo"}`);
    }
    catch { setMsg("Photo upload nahi hui — dobara try karo."); } setEditUploading(false);
  };
  const addProduct = async (e: React.FormEvent) => {
    e.preventDefault(); if (saving) return; setMsg("");
    if (!name.trim() || !price.trim()) { setMsg("Naam aur Price zaroori hai!"); return; }
    if (Number(price) <= 0) { setMsg("Price 0 se zyada honi chahiye!"); return; }
    if (!category) { setMsg("Category zaroori hai — pehle Category chuno!"); return; }
    if (!subCategory) { setMsg("Sub-Category zaroori hai — pehle Sub-Category chuno, warna Save nahi hoga!"); return; }
    if (alsoShowIn && alsoShowIn === category) { setMsg("Also Show In, Main Category jaisa nahi ho sakta!"); return; }
    const finalSlug = slugify(slug || name);
    if (!finalSlug) { setMsg("Slug nahi bana — Naam likho."); return; }
    setSaving(true);
    const res = await fetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name.trim(), slug: finalSlug, price: Number(price), category, subCategory, alsoShowIn: alsoShowIn || null, image: image.trim(), stock: Number(stock) || 10, description: withHairOnNote(description, category), forHer, forHim, is_active: true }) });
    const j = await res.json() as { ok?: boolean; error?: string };
    if (!j.ok) { setMsg(j.error || "Save nahi hua"); setSaving(false); return; }
    setMsg("✅ Product save ho gaya! Ab Shop pe dikhega.");
    setName(""); setPrice(""); setImage(""); setStock("10"); setDescription(""); setSlug(""); setSlugTouched(false); setForHer(false); setForHim(false); setCategory(""); setSubCategory(""); setAlsoShowIn("");
    load(); setSaving(false); setTimeout(() => setMsg(""), 3000);
  };
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const del = async (p: Product) => {
    if (!confirm(`"${p.name}" ko DELETE karna hai? Ye wapas nahi aayega.`)) return;
    setMsg("Deleting..."); setDeletingId(p.id);
    try {
      if (p._source === "shop") {
        const res = await fetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: p.name, slug: slugify(p.slug || p.name), price: p.price, category: getMain(p), subCategory: getSub(p), alsoShowIn: getAlso(p) || null, image: p.image, stock: p.stock, description: withHairOnNote(p.description, getMain(p)), forHer: !!p.forHer, forHim: !!p.forHim, is_active: false }) });
        const j = await res.json().catch(() => ({}));
        if (!res.ok || j.ok === false) { setMsg(`❌ Hide nahi hua: ${j.error || "API ne mana kar diya"} — HIDE dabao.`); setDeletingId(null); return; }
        setProducts((prev) => prev.filter((x) => x.id !== p.id)); setMsg(`✅ "${p.name}" Shop se hide ho gaya. (shop.ts file se delete browser se possible nahi, isliye Hide hi uska Delete hai.)`); setDeletingId(null); load(); return;
      }
      const res = await fetch(`/api/products?id=${p.id}`, { method: "DELETE", headers: { "Content-Type": "application/json", "x-product-id": String(p.id) }, body: JSON.stringify({ id: p.id }) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || j.ok === false) { setMsg(`❌ Delete nahi hua: ${j.error || "API ne mana kar diya"} — HIDE dabao, wo 100% kaam karega.`); setDeletingId(null); return; }
      setProducts((prev) => prev.filter((x) => x.id !== p.id));
      setMsg(`✅ "${p.name}" delete ho gaya. Shop se bhi gayab ho jayega.`);
      setDeletingId(null); load();
    } catch { setMsg("❌ Delete nahi hua — Internet / API masla hai. HIDE dabao."); setDeletingId(null); }
  };
  const toggleLive = async (p: Product) => {
    const next = !p.is_active;
    if (p._source === "shop") {
      const res = await fetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: p.name, slug: slugify(p.slug || p.name), price: p.price, category: getMain(p), subCategory: getSub(p), alsoShowIn: getAlso(p) || null, image: p.image, stock: p.stock, description: withHairOnNote(p.description, getMain(p)), forHer: !!p.forHer, forHim: !!p.forHim, is_active: next }) });
      if (!res.ok) { setMsg("Hide save nahi hua — dobara try karo."); return; }
      setMsg(next ? `✅ ${p.name} - LIVE ho gaya, Shop pe dikhega.` : `✅ ${p.name} - HIDE ho gaya, Shop pe nahi dikhega.`); load(); return;
    }
    setProducts((prev) => prev.map((x) => x.id === p.id ? { ...x, is_active: next } : x));
    const res = await fetch(`/api/products?id=${p.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: p.id, is_active: next }) });
    if (!res.ok) { setProducts((prev) => prev.map((x) => x.id === p.id ? { ...x, is_active: p.is_active } : x)); setMsg("Live / Hide save nahi hua — dobara try karo."); }
    else setMsg(next ? `✅ ${p.name} - LIVE ho gaya, Shop pe dikhega.` : `✅ ${p.name} - HIDE ho gaya, Shop pe nahi dikhega.`);
  };
  const startEdit = (p: Product) => { setEditId(p.id); setEditName(p.name); setEditPrice(String(p.price)); setEditStock(String(p.stock)); setEditCategory(getMain(p)); setEditSubCategory(getSub(p)); setEditAlsoShowIn(getAlso(p)); setEditImage(p.image || ""); setEditDescription(p.description || ""); setEditForHer(!!p.forHer); setEditForHim(!!p.forHim); setPriceOnlyId(null); };
  const savePriceOnly = async (p: Product) => {
    const newPrice = Number(priceOnlyValue);
    if (!newPrice || newPrice <= 0) { setMsg("Price 0 se zyada likho!"); return; }
    setSavingPriceId(p.id);
    if (p._source === "shop") {
      const res = await fetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: p.name, slug: slugify(p.slug || p.name), price: newPrice, category: getMain(p), subCategory: getSub(p), alsoShowIn: getAlso(p) || null, image: p.image, stock: p.stock, description: withHairOnNote(p.description, getMain(p)), forHer: !!p.forHer, forHim: !!p.forHim, is_active: true }) });
      if (!res.ok) { setMsg("Price save nahi hui — dobara try karo."); setSavingPriceId(null); return; }
      setMsg(`✅ ${p.name} - Nayi Price $${newPrice} save ho gayi! Ab se ye Admin wala product chalega, shop.ts wali purani price nahi.`); setPriceOnlyId(null); setSavingPriceId(null); load(); return;
    }
    const res = await fetch(`/api/products?id=${p.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: p.id, price: newPrice }) });
    if (!res.ok) { setMsg("Price save nahi hui — dobara try karo."); setSavingPriceId(null); return; }
    setProducts((prev) => prev.map((x) => x.id === p.id ? { ...x, price: newPrice } : x));
    setPriceOnlyId(null); setSavingPriceId(null);
    setMsg(`✅ ${p.name} - Nayi Price $${newPrice} save ho gayi! Ab sab customers ko yahi price dikhegi.`);
  };
  const saveEdit = async () => {
    if (editId === null) return;
    const editing = products.find((x) => x.id === editId);
    if (!editName.trim()) { setMsg("Naam zaroori hai!"); return; }
    if (!editPrice || Number(editPrice) <= 0) { setMsg("Price 0 se zyada honi chahiye!"); return; }
    if (!editCategory) { setMsg("Category zaroori hai!"); return; }
    if (!editSubCategory) { setMsg("Sub-Category zaroori hai — bina Sub-Category ke Save nahi hoga!"); return; }
    if (editAlsoShowIn && editAlsoShowIn === editCategory) { setMsg("Also Show In, Main Category jaisa nahi ho sakta!"); return; }
    if (editing?._source === "shop") {
      const res = await fetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: editName.trim(), slug: slugify(editing.slug || editName), price: Number(editPrice), stock: Number(editStock), category: editCategory, subCategory: editSubCategory, alsoShowIn: editAlsoShowIn || null, image: editImage.trim(), description: withHairOnNote(editDescription, editCategory), forHer: editForHer, forHim: editForHim, is_active: true }) });
      if (!res.ok) { setMsg("Edit save nahi hua — dobara try karo."); return; }
      setEditId(null); setMsg("✅ Edit save ho gaya! Ab se ye Admin wala product chalega, shop.ts wala purana nahi."); load(); return;
    }
    const res = await fetch(`/api/products?id=${editId}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: editId, name: editName.trim(), price: Number(editPrice), stock: Number(editStock), category: editCategory, subCategory: editSubCategory, alsoShowIn: editAlsoShowIn || null, image: editImage.trim(), description: withHairOnNote(editDescription, editCategory), forHer: editForHer, forHim: editForHim }) });
    if (!res.ok) { setMsg("Edit save nahi hua — dobara try karo."); return; }
    setEditId(null); setMsg("✅ Edit save ho gaya! Nayi price sab customers ko dikhegi."); load();
  };
  const whereWillShow = (p: Product) => {
    const parts = ["Shop"];
    if (getMain(p)) parts.push(getMain(p));
    if (getSub(p)) parts.push(getSub(p));
    if (getAlso(p)) parts.push(`Also: ${getAlso(p)}`);
    if (p.forHer) parts.push("For Her");
    if (p.forHim) parts.push("For Him");
    return parts.join(" + ");
  };
  const filtered = products.filter((p) => { if (catFilter !== "All" && getMain(p) !== catFilter && getAlso(p) !== catFilter) return false; if (search.trim()) { const s = search.toLowerCase(); const sub = String(getSub(p) || "").toLowerCase(); if (!p.name.toLowerCase().includes(s) && !getMain(p).toLowerCase().includes(s) && !sub.includes(s)) return false; } return true; });
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-4 sm:p-6 pt-24">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-2 border-b border-zinc-800 pb-4"><Link href="/admin" className="bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded text-xs font-bold hover:border-amber-400">← Back to Dashboard</Link><span className="text-xs text-zinc-400">Total: {products.length} • Supabase + Shop File</span></div>
        <h1 className="font-serif tracking-[0.25em] font-bold text-amber-400 uppercase text-center text-2xl">KROSSFORD Products</h1>
        <div className="bg-amber-400/10 border border-amber-400/40 rounded p-4 text-xs leading-relaxed text-zinc-200"><p className="font-bold text-amber-400">💰 FINAL PRICE YAHIN SE MANAGE HOGI — SAB PRODUCTS YAHIN HAIN</p><p className="text-zinc-400 mt-1">Shop File wale + Admin wale — dono isi list me hain. Kisi bhi product ki Price Edit dabao → nayi price Supabase me save hogi → Shop pe wahi dikhegi. Shop File wale pe pehli edit karte hi wo Admin wala ban jayega.</p><p className="text-zinc-400">Category pehle chuno, phir Sub-Category — bina Sub-Category ke Save nahi hoga. For Her tick = For Her + Shop me dikhega. Also Show In (Max 1) = Product 2 jagah dikhega, duplicate nahi banega. Live / Hide: Hide karo to Shop pe nahi dikhega. Shop File wale ka Delete = Hide, kyunki file ko browser se delete nahi kar sakte.</p><p className="text-amber-400 mt-1">🐄 Hair-On: Category Western / Hair-On chuno to Hair-On wali line Description me khud lag jayegi — tumhe likhne ki zaroorat nahi.</p></div>
        {msg ? <p className="text-xs text-green-400 bg-zinc-900 border border-zinc-800 p-3 rounded">{msg}</p> : null}
        <form onSubmit={addProduct} className="bg-zinc-900 border border-zinc-800 p-4 rounded space-y-3">
          <div className="flex flex-col md:flex-row gap-3"><input value={name} onChange={(e) => onNameChange(e.target.value)} placeholder="Product Naam" className="flex-1 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" /><input value={slug} onChange={(e) => { setSlug(slugify(e.target.value)); setSlugTouched(true); }} placeholder="slug - naam se khud ban jayega" className="flex-1 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" /><input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price - 49" type="number" className="w-full sm:w-28 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" /></div>
          <div className="flex flex-col md:flex-row gap-3 flex-wrap">
            <select value={category} onChange={(e) => onCategoryChange(e.target.value)} className="bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs flex-1 outline-none focus:border-amber-400 cursor-pointer"><option value="">Category chuno — pehle ye</option>{CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}</select>
            <select value={subCategory} onChange={(e) => setSubCategory(e.target.value)} disabled={!category} className="bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs flex-1 outline-none focus:border-amber-400 cursor-pointer disabled:opacity-50"><option value="">{category ? "Sub-Category chuno — zaroori hai" : "Pehle Category chuno"}</option>{subList.map((s) => <option key={s} value={s}>{s}</option>)}</select>
            <select value={alsoShowIn} onChange={(e) => setAlsoShowIn(e.target.value)} disabled={!category} className="bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs flex-1 outline-none focus:border-amber-400 cursor-pointer disabled:opacity-50"><option value="">Also Show In — Max 1 (Optional)</option>{CATEGORIES.filter((c) => c !== category).map((c) => <option key={c} value={c}>{c}</option>)}</select>
          </div>
          <div className="flex flex-col md:flex-row gap-3 flex-wrap"><input value={stock} onChange={(e) => setStock(e.target.value)} placeholder="Stock - 10" type="number" className="w-full sm:w-24 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" /><label className="flex items-center gap-2 text-xs bg-zinc-950 border border-zinc-800 px-3 py-2 rounded cursor-pointer"><input type="checkbox" checked={forHer} onChange={(e) => setForHer(e.target.checked)} className="accent-pink-500" /> For Her (ladies item)</label><label className="flex items-center gap-2 text-xs bg-zinc-950 border border-zinc-800 px-3 py-2 rounded cursor-pointer"><input type="checkbox" checked={forHim} onChange={(e) => setForHim(e.target.checked)} className="accent-blue-500" /> For Him (gents item)</label><button disabled={saving} className={`px-4 py-2 rounded font-bold text-xs uppercase ${saving ? "bg-zinc-700 text-zinc-400" : "bg-amber-400 text-black"}`}>{saving ? "Saving..." : "Add Product"}</button></div>
          <div className="flex flex-col md:flex-row gap-3"><label className="flex-1 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs cursor-pointer text-zinc-400">{uploading ? "Uploading photo..." : image ? `✅ Photo: ${image.split("/").pop()}` : "📷 Device se Photo Upload karo (click karo)"}<input type="file" accept="image/*" className="hidden" onChange={(e) => onImageFile(e.target.files?.[0] || null)} /></label><input value={image} onChange={(e) => setImage(e.target.value)} placeholder="Ya Image Link paste karo - https://..." className="flex-1 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" /></div>
          <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description - chhota sa (optional)" className="w-full bg-zinc-900 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" />
          {category === "Western / Hair-On" ? <p className="text-xs text-amber-400">🐄 Hair-On selected — Save dabate hi ye line khud lag jayegi: {HAIR_ON_NOTE}</p> : null}
        </form>
        <div className="flex flex-col md:flex-row gap-3"><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search product... Naam / Category / Sub-Category" className="flex-1 bg-zinc-900 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400 placeholder:text-zinc-500" /><button onClick={handleRefresh} disabled={refreshing} className="bg-amber-400 text-black px-4 py-2 rounded text-xs font-bold uppercase disabled:opacity-60 shrink-0">{refreshing ? "Refreshing..." : "↻ Refresh"}</button><div className="flex gap-2 flex-wrap">{["All", ...CATEGORIES].map((f) => (<button key={f} type="button" onClick={() => setCatFilter(f)} className={catFilter === f ? "px-3 py-1.5 rounded text-xs font-bold border bg-amber-400 text-black border-amber-400" : "px-3 py-1.5 rounded text-xs font-bold border bg-zinc-900 border-zinc-700 text-zinc-300"}>{f}</button>))}</div></div>
        {loading ? (<div className="bg-zinc-900 border border-zinc-800 p-6 rounded text-center text-xs text-zinc-400">Loading products from Supabase + Shop File...</div>) : filtered.length === 0 ? (<div className="bg-zinc-900 border border-zinc-800 p-6 rounded text-center text-xs text-zinc-400">No products yet - Upar se add karo.</div>) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{filtered.map((p) => (
            <div key={`${p._source}-${p.id}-${p.slug}`} className="bg-zinc-900 border border-zinc-800 p-4 rounded space-y-2 text-xs">
              {p.image ? <img src={p.image} alt={p.name} className="w-full h-32 object-cover rounded" /> : null}
              <p className="font-bold text-white break-words">{p.name} <span className={`ml-1 px-2 py-0.5 rounded text-xs ${p.is_active ? "bg-green-600 text-white" : "bg-zinc-700 text-zinc-300"}`}>{p.is_active ? "LIVE" : "HIDDEN"}</span><span className={`ml-1 px-2 py-0.5 rounded text-xs ${p._source === "shop" ? "bg-zinc-700 text-zinc-200" : "bg-amber-500 text-black"}`}>{p._source === "shop" ? "SHOP FILE" : "ADMIN"}</span>{p.forHer ? <span className="ml-1 px-2 py-0.5 rounded text-xs bg-pink-600 text-white">FOR HER</span> : null}{p.forHim ? <span className="ml-1 px-2 py-0.5 rounded text-xs bg-blue-600 text-white">FOR HIM</span> : null}{getAlso(p) ? <span className="ml-1 px-2 py-0.5 rounded text-xs bg-amber-500 text-black">ALSO: {getAlso(p)}</span> : null}</p>
              <p className="text-zinc-400">{getMain(p)}{getSub(p) ? ` • ${getSub(p)}` : " • ⚠ NO SUB-CATEGORY"} • Stock: {p.stock} {p.slug ? `• /product/${p.slug}` : "• NO SLUG"}</p>
              <div className="flex items-center gap-2 bg-amber-400/10 border border-amber-400/40 rounded px-3 py-2"><span className="font-bold text-amber-400">FINAL PRICE: ${p.price}</span><span className="text-zinc-400">— Yahi price customer ko dikhegi</span></div>
              <p className="text-emerald-400 font-bold">Dikhega: {whereWillShow(p)}</p>
              {p.description ? <p className="text-zinc-500 break-words">{p.description}</p> : null}
              {p.stock <= 5 ? <p className="text-amber-400 font-bold">⚠ Low Stock - Jaldi restock karo</p> : null}
              {priceOnlyId === p.id ? (
                <div className="flex gap-2 items-center bg-zinc-950 border border-amber-400/50 p-2 rounded">
                  <span className="font-bold text-amber-400">Nayi Price $</span>
                  <input autoFocus value={priceOnlyValue} onChange={(e) => setPriceOnlyValue(e.target.value)} type="number" placeholder="49" className="w-24 bg-zinc-900 border border-zinc-700 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400" />
                  <button disabled={savingPriceId === p.id} onClick={() => savePriceOnly(p)} className="bg-green-600 px-3 py-1.5 rounded font-bold text-xs uppercase">{savingPriceId === p.id ? "Saving..." : "Save Price"}</button>
                  <button onClick={() => setPriceOnlyId(null)} className="bg-zinc-800 px-3 py-1.5 rounded font-bold text-xs uppercase">Cancel</button>
                </div>
              ) : null}
              {editId === p.id ? (<div className="space-y-2"><input value={editName} onChange={(e) => setEditName(e.target.value)} placeholder="Naam" className="w-full bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400" /><div className="flex gap-2 flex-wrap"><input value={editPrice} onChange={(e) => setEditPrice(e.target.value)} placeholder="New Price" className="w-full sm:w-24 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400" /><input value={editStock} onChange={(e) => setEditStock(e.target.value)} placeholder="Stock" className="w-full sm:w-20 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400" /></div><div className="flex gap-2 flex-wrap"><select value={editCategory} onChange={(e) => onEditCategoryChange(e.target.value)} className="flex-1 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400 cursor-pointer"><option value="">Category chuno</option>{editCategoryOptions.map((c) => <option key={c} value={c}>{CATEGORIES.includes(c) ? c : `⚠ Purani: ${c} — Nayi chuno`}</option>)}</select><select value={editSubCategory} onChange={(e) => setEditSubCategory(e.target.value)} disabled={!editCategory} className="flex-1 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400 cursor-pointer disabled:opacity-50"><option value="">Sub-Category chuno — zaroori</option>{editSubList.map((s) => <option key={s} value={s}>{s}</option>)}{editSubCategory && !editSubList.includes(editSubCategory) ? <option value={editSubCategory}>⚠ Purani: {editSubCategory}</option> : null}</select><select value={editAlsoShowIn} onChange={(e) => setEditAlsoShowIn(e.target.value)} disabled={!editCategory} className="flex-1 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400 cursor-pointer disabled:opacity-50"><option value="">Also Show In — Max 1 (Optional)</option>{CATEGORIES.filter((c) => c !== editCategory).map((c) => <option key={c} value={c}>{c}</option>)}</select></div><label className="flex w-full bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs cursor-pointer text-zinc-400">{editUploading ? "Uploading photo..." : editImage ? `✅ Photo: ${editImage.split("/").pop()}` : "📷 Edit me bhi Device se Photo Upload karo (click karo)"}<input type="file" accept="image/*" className="hidden" onChange={(e) => onEditImageFile(e.target.files?.[0] || null)} /></label><input value={editImage} onChange={(e) => setEditImage(e.target.value)} placeholder="Image Link" className="w-full bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400" /><input value={editDescription} onChange={(e) => setEditDescription(e.target.value)} placeholder="Description" className="w-full bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400" /><div className="flex gap-2 flex-wrap"><label className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded cursor-pointer"><input type="checkbox" checked={editForHer} onChange={(e) => setEditForHer(e.target.checked)} className="accent-pink-500" /> For Her</label><label className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded cursor-pointer"><input type="checkbox" checked={editForHim} onChange={(e) => setEditForHim(e.target.checked)} className="accent-blue-500" /> For Him</label><button onClick={saveEdit} className="bg-green-600 px-3 py-1.5 rounded font-bold text-xs uppercase">Save</button><button onClick={() => setEditId(null)} className="bg-zinc-800 px-3 py-1.5 rounded font-bold text-xs uppercase">Cancel</button></div></div>) : (
                <div className="flex gap-2 flex-wrap"><button onClick={() => { setPriceOnlyId(p.id); setPriceOnlyValue(String(p.price)); setEditId(null); }} className="bg-amber-400 text-black px-3 py-1 rounded font-bold text-xs uppercase">💰 Price Edit</button><button onClick={() => startEdit(p)} className="bg-zinc-700 text-white px-3 py-1 rounded font-bold text-xs uppercase">Edit Full</button><button onClick={() => toggleLive(p)} className={`px-3 py-1 rounded font-bold text-xs uppercase ${p.is_active ? "bg-zinc-800 text-zinc-200" : "bg-green-600 text-white"}`}>{p.is_active ? "Hide" : "Make Live"}</button><button disabled={deletingId === p.id} onClick={() => del(p)} className={`px-3 py-1 rounded font-bold text-xs uppercase ${deletingId === p.id ? "bg-zinc-700 text-zinc-400" : "bg-red-600"}`}>{deletingId === p.id ? "Deleting..." : p._source === "shop" ? "Delete (Hide)" : "Delete"}</button></div>
              )}
            </div>
          ))}</div>
        )}
      </div>
    </div>
  );
}