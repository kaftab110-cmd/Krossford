"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { MAIN_CATEGORIES, getSubCategoriesForCategory, resolveMainCategory, resolveAlsoShowInMain } from "@/lib/data/shop";
type Product = { id: number; name: string; price: number; category: string; subCategory?: string; alsoShowIn?: string; image: string; stock: number; description: string; is_active: boolean; slug?: string; forHer?: boolean; forHim?: boolean };
// CATEGORIES - LOCKED: Sirf Shop wali 8 Categories. Purani wali (Card Holders / Bags / Apparel / Travel & Office / Custom & Gifts / Sets) yahan NAHI - warna Shop se match nahi hoga.
// Sub-Category - CATEGORY_TREE se aayegi. Category pehle, phir Sub-Category. Bina Sub-Category ke Save NAHI hoga.
// Also Show In - Max 1. Main Category + Max 1 Also. Duplicate product NAHI banana.
// FIX - ADMIN AUDIT: Dikhega / Filter / List wali Category ab resolveMainCategory se aayegi - Sub pehle, Category baad me. Edit Full dabate hi purani Category (Bags/Apparel/Sets) nayi Main me convert ho jayegi, taake Save dabate hi purani wapas save na ho.
// FIX - ADMIN AUDIT 2: getMain / getAlso ab poora product (naam samet) bhejenge - Sub khaali wale Biker Gloves ka Main naam se Bikers niklega. Tooti classes text- -> text-xs kar di.
// FIX - ADMIN PRICE SYSTEM: Final Prices yahin se manage hongi. Price yahan se save karte hi Supabase me save hogi aur sab customers ko nayi price dikhegi. shop.ts wali price sirf Default / Fallback hai. Price 0 ya khaali save nahi hogi.
// FIX 2026-12-11: Refresh button lagaya - Supabase se nayi list dobara aayegi.
const CATEGORIES = [...MAIN_CATEGORIES] as string[];
const slugify = (s: string) => String(s || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const getMain = (p: Product | any): string => resolveMainCategory(p as any) || p?.category || "";
const getAlso = (p: Product | any): string => resolveAlsoShowInMain(p as any) || p?.alsoShowIn || p?.also_show_in || "";
const getSub = (p: Product | any): string => p?.subCategory || p?.subcategory || "";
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
  // PRICE ONLY - Sirf price badalne ke liye, poora Edit khole bina
  const [priceOnlyId, setPriceOnlyId] = useState<number | null>(null);
  const [priceOnlyValue, setPriceOnlyValue] = useState("");
  const [savingPriceId, setSavingPriceId] = useState<number | null>(null);
  const load = async () => { setLoading(true); try { const res = await fetch("/api/products?all=true"); const j = await res.json() as { products?: Product[] }; setProducts(j.products || []); } catch { setProducts([]); } setLoading(false); setRefreshing(false); };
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
    try { const fd = new FormData(); fd.append("file", f); const res = await fetch("/api/upload", { method: "POST", body: fd }); const j = await res.json().catch(() => ({})); if (res.ok && (j.url || j.image)) { setImage(j.url || j.image); setMsg("✅ Photo upload ho gayi!"); } else setMsg("Photo upload nahi hui — link paste kar do ya dobara try karo."); }
    catch { setMsg("Photo upload nahi hui — link paste kar do."); } setUploading(false);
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
    const res = await fetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name.trim(), slug: finalSlug, price: Number(price), category, subCategory, alsoShowIn: alsoShowIn || null, image: image.trim(), stock: Number(stock) || 10, description: description.trim(), forHer, forHim, is_active: true }) });
    const j = await res.json() as { ok?: boolean; error?: string };
    if (!j.ok) { setMsg(j.error || "Save nahi hua"); setSaving(false); return; }
    setMsg("✅ Product save ho gaya! Ab Shop pe dikhega.");
    setName(""); setPrice(""); setImage(""); setStock("10"); setDescription(""); setSlug(""); setSlugTouched(false); setForHer(false); setForHim(false); setCategory(""); setSubCategory(""); setAlsoShowIn("");
    load(); setSaving(false); setTimeout(() => setMsg(""), 3000);
  };
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const del = async (id: number, name: string) => {
    if (!confirm(`"${name}" ko DELETE karna hai? Ye wapas nahi aayega.`)) return;
    setMsg("Deleting..."); setDeletingId(id);
    try {
      const res = await fetch(`/api/products?id=${id}`, { method: "DELETE", headers: { "Content-Type": "application/json", "x-product-id": String(id) }, body: JSON.stringify({ id }) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || j.ok === false) { setMsg(`❌ Delete nahi hua: ${j.error || "API ne mana kar diya"} — HIDE dabao, wo 100% kaam karega.`); setDeletingId(null); return; }
      setProducts((prev) => prev.filter((x) => x.id !== id));
      setMsg(`✅ "${name}" delete ho gaya. Shop se bhi gayab ho jayega.`);
      setDeletingId(null); load();
    } catch { setMsg("❌ Delete nahi hua — Internet / API masla hai. HIDE dabao."); setDeletingId(null); }
  };
  const toggleLive = async (p: Product) => {
    const next = !p.is_active;
    setProducts((prev) => prev.map((x) => x.id === p.id ? { ...x, is_active: next } : x));
    const res = await fetch(`/api/products?id=${p.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: p.id, is_active: next }) });
    if (!res.ok) { setProducts((prev) => prev.map((x) => x.id === p.id ? { ...x, is_active: p.is_active } : x)); setMsg("Live / Hide save nahi hua — dobara try karo."); }
    else setMsg(next ? `✅ ${p.name} - LIVE ho gaya, Shop pe dikhega.` : `✅ ${p.name} - HIDE ho gaya, Shop pe nahi dikhega.`);
  };
  const startEdit = (p: Product) => { setEditId(p.id); setEditName(p.name); setEditPrice(String(p.price)); setEditStock(String(p.stock)); setEditCategory(getMain(p)); setEditSubCategory(getSub(p)); setEditAlsoShowIn(getAlso(p)); setEditImage(p.image || ""); setEditDescription(p.description || ""); setEditForHer(!!p.forHer); setEditForHim(!!p.forHim); setPriceOnlyId(null); };
  // PRICE ONLY SAVE - Sirf price Supabase me update hogi, baaki sab same rahega. Sab customers ko nayi price dikhegi.
  const savePriceOnly = async (p: Product) => {
    const newPrice = Number(priceOnlyValue);
    if (!newPrice || newPrice <= 0) { setMsg("Price 0 se zyada likho!"); return; }
    setSavingPriceId(p.id);
    const res = await fetch(`/api/products?id=${p.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: p.id, price: newPrice }) });
    if (!res.ok) { setMsg("Price save nahi hui — dobara try karo."); setSavingPriceId(null); return; }
    setProducts((prev) => prev.map((x) => x.id === p.id ? { ...x, price: newPrice } : x));
    setPriceOnlyId(null); setSavingPriceId(null);
    setMsg(`✅ ${p.name} - Nayi Price $${newPrice} save ho gayi! Ab sab customers ko yahi price dikhegi.`);
  };
  const saveEdit = async () => {
    if (editId === null) return;
    if (!editName.trim()) { setMsg("Naam zaroori hai!"); return; }
    if (!editPrice || Number(editPrice) <= 0) { setMsg("Price 0 se zyada honi chahiye!"); return; }
    if (!editCategory) { setMsg("Category zaroori hai!"); return; }
    if (!editSubCategory) { setMsg("Sub-Category zaroori hai — bina Sub-Category ke Save nahi hoga!"); return; }
    if (editAlsoShowIn && editAlsoShowIn === editCategory) { setMsg("Also Show In, Main Category jaisa nahi ho sakta!"); return; }
    const res = await fetch(`/api/products?id=${editId}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: editId, name: editName.trim(), price: Number(editPrice), stock: Number(editStock), category: editCategory, subCategory: editSubCategory, alsoShowIn: editAlsoShowIn || null, image: editImage.trim(), description: editDescription.trim(), forHer: editForHer, forHim: editForHim }) });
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
        <div className="flex flex-wrap justify-between items-center gap-2 border-b border-zinc-800 pb-4"><Link href="/admin" className="bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded text-xs font-bold hover:border-amber-400">← Back to Dashboard</Link><span className="text-xs text-zinc-400">Total: {products.length} • Supabase</span></div>
        <h1 className="font-serif tracking-[0.25em] font-bold text-amber-400 uppercase text-center text-2xl">KROSSFORD Products</h1>
        <div className="bg-amber-400/10 border border-amber-400/40 rounded p-4 text-xs leading-relaxed text-zinc-200"><p className="font-bold text-amber-400">💰 FINAL PRICE YAHIN SE MANAGE HOGI</p><p className="text-zinc-400 mt-1">Yahan se price badlo → Save dabao → Supabase me save hogi → Sab customers ko nayi price dikhegi. shop.ts wali price sirf Default / Fallback hai. Sirf price badalni hai to har product ke neeche <b>Price Edit</b> dabao, poora Edit Full kholne ki zaroorat nahi.</p><p className="text-zinc-400">Category pehle chuno, phir Sub-Category — bina Sub-Category ke Save nahi hoga. For Her tick = For Her + Shop me dikhega. For Him tick = For Him + Shop me dikhega. Dono tick = Teenon me dikhega. Also Show In (Max 1) = Product 2 jagah dikhega, duplicate nahi banega. Live / Hide: Hide karo to Shop pe nahi dikhega.</p></div>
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
        </form>
        <div className="flex flex-col md:flex-row gap-3"><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search product... Naam / Category / Sub-Category" className="flex-1 bg-zinc-900 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400 placeholder:text-zinc-500" /><button onClick={handleRefresh} disabled={refreshing} className="bg-amber-400 text-black px-4 py-2 rounded text-xs font-bold uppercase disabled:opacity-60 shrink-0">{refreshing ? "Refreshing..." : "↻ Refresh"}</button><div className="flex gap-2 flex-wrap">{["All", ...CATEGORIES].map((f) => (<button key={f} type="button" onClick={() => setCatFilter(f)} className={catFilter === f ? "px-3 py-1.5 rounded text-xs font-bold border bg-amber-400 text-black border-amber-400" : "px-3 py-1.5 rounded text-xs font-bold border bg-zinc-900 border-zinc-700 text-zinc-300"}>{f}</button>))}</div></div>
        {loading ? (<div className="bg-zinc-900 border border-zinc-800 p-6 rounded text-center text-xs text-zinc-400">Loading products from Supabase...</div>) : filtered.length === 0 ? (<div className="bg-zinc-900 border border-zinc-800 p-6 rounded text-center text-xs text-zinc-400">No products yet - Upar se add karo.</div>) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{filtered.map((p) => (
            <div key={p.id} className="bg-zinc-900 border border-zinc-800 p-4 rounded space-y-2 text-xs">
              {p.image ? <img src={p.image} alt={p.name} className="w-full h-32 object-cover rounded" /> : null}
              <p className="font-bold text-white break-words">{p.name} <span className={`ml-1 px-2 py-0.5 rounded text-xs ${p.is_active ? "bg-green-600 text-white" : "bg-zinc-700 text-zinc-300"}`}>{p.is_active ? "LIVE" : "HIDDEN"}</span>{p.forHer ? <span className="ml-1 px-2 py-0.5 rounded text-xs bg-pink-600 text-white">FOR HER</span> : null}{p.forHim ? <span className="ml-1 px-2 py-0.5 rounded text-xs bg-blue-600 text-white">FOR HIM</span> : null}{getAlso(p) ? <span className="ml-1 px-2 py-0.5 rounded text-xs bg-amber-500 text-black">ALSO: {getAlso(p)}</span> : null}</p>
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
              {editId === p.id ? (<div className="space-y-2"><input value={editName} onChange={(e) => setEditName(e.target.value)} placeholder="Naam" className="w-full bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400" /><div className="flex gap-2 flex-wrap"><input value={editPrice} onChange={(e) => setEditPrice(e.target.value)} placeholder="New Price" className="w-full sm:w-24 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400" /><input value={editStock} onChange={(e) => setEditStock(e.target.value)} placeholder="Stock" className="w-full sm:w-20 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400" /></div><div className="flex gap-2 flex-wrap"><select value={editCategory} onChange={(e) => onEditCategoryChange(e.target.value)} className="flex-1 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400 cursor-pointer"><option value="">Category chuno</option>{editCategoryOptions.map((c) => <option key={c} value={c}>{CATEGORIES.includes(c) ? c : `⚠ Purani: ${c} — Nayi chuno`}</option>)}</select><select value={editSubCategory} onChange={(e) => setEditSubCategory(e.target.value)} disabled={!editCategory} className="flex-1 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400 cursor-pointer disabled:opacity-50"><option value="">Sub-Category chuno — zaroori</option>{editSubList.map((s) => <option key={s} value={s}>{s}</option>)}{editSubCategory && !editSubList.includes(editSubCategory) ? <option value={editSubCategory}>⚠ Purani: {editSubCategory}</option> : null}</select><select value={editAlsoShowIn} onChange={(e) => setEditAlsoShowIn(e.target.value)} disabled={!editCategory} className="flex-1 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400 cursor-pointer disabled:opacity-50"><option value="">Also Show In — Max 1 (Optional)</option>{CATEGORIES.filter((c) => c !== editCategory).map((c) => <option key={c} value={c}>{c}</option>)}</select></div><input value={editImage} onChange={(e) => setEditImage(e.target.value)} placeholder="Image Link" className="w-full bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400" /><input value={editDescription} onChange={(e) => setEditDescription(e.target.value)} placeholder="Description" className="w-full bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded text-xs outline-none focus:border-amber-400" /><div className="flex gap-2 flex-wrap"><label className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded cursor-pointer"><input type="checkbox" checked={editForHer} onChange={(e) => setEditForHer(e.target.checked)} className="accent-pink-500" /> For Her</label><label className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 px-2 py-1.5 rounded cursor-pointer"><input type="checkbox" checked={editForHim} onChange={(e) => setEditForHim(e.target.checked)} className="accent-blue-500" /> For Him</label><button onClick={saveEdit} className="bg-green-600 px-3 py-1.5 rounded font-bold text-xs uppercase">Save</button><button onClick={() => setEditId(null)} className="bg-zinc-800 px-3 py-1.5 rounded font-bold text-xs uppercase">Cancel</button></div></div>) : (
                <div className="flex gap-2 flex-wrap"><button onClick={() => { setPriceOnlyId(p.id); setPriceOnlyValue(String(p.price)); setEditId(null); }} className="bg-amber-400 text-black px-3 py-1 rounded font-bold text-xs uppercase">💰 Price Edit</button><button onClick={() => startEdit(p)} className="bg-zinc-700 text-white px-3 py-1 rounded font-bold text-xs uppercase">Edit Full</button><button onClick={() => toggleLive(p)} className={`px-3 py-1 rounded font-bold text-xs uppercase ${p.is_active ? "bg-zinc-800 text-zinc-200" : "bg-green-600 text-white"}`}>{p.is_active ? "Hide" : "Make Live"}</button><button disabled={deletingId === p.id} onClick={() => del(p.id, p.name)} className={`px-3 py-1 rounded font-bold text-xs uppercase ${deletingId === p.id ? "bg-zinc-700 text-zinc-400" : "bg-red-600"}`}>{deletingId === p.id ? "Deleting..." : "Delete"}</button></div>
              )}
            </div>
          ))}</div>
        )}
      </div>
    </div>
  );
}