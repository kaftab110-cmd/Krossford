"use client";
// app/admin/products/new/page.tsx - Admin: Image Upload + Detail + Live
// MASTER FINAL - ALL PROJECT ISI SYSTEM PE CHALEGA
// PART 6 ADMIN RULE: Pehle Category, phir Sub-Category. Bina Sub-Category ke Save NAHI hoga. Plus Tag: FOR HER / FOR HIM / Also Show In (Max 1).
// PART 4 DUPLICATE RULE: 1 Product = 1 Entry. 1 Main + Max 1 Also. FOR HER Category NAHI, sirf Tag. FOOTWEAR KABHI NAHI.
// PART 5 D SYSTEM: Folder + Colour + Design Code D1 se path code khud banayega. Colour Change = Naya Product NAHI.
// Purani Categories (Bags / Jackets / For Her / Collections) HATA DI - Sirf 8 MAIN_CATEGORIES hain.
import { useState } from "react";
import Link from "next/link";
import { MAIN_CATEGORIES, getSubCategoriesForCategory } from "@/lib/data/shop";

const slugify = (s: string) => String(s || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function NewProductPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [alsoShowIn, setAlsoShowIn] = useState("");
  const [forHer, setForHer] = useState(false);
  const [forHim, setForHim] = useState(false);
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [folder, setFolder] = useState("");
  const [designCode, setDesignCode] = useState("D1");
  const [colour, setColour] = useState("Black");
  const [description, setDescription] = useState("");
  const [stock, setStock] = useState("100");
  const [image, setImage] = useState("");
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const onNameChange = (v: string) => { setName(v); if (!slugTouched) setSlug(slugify(v)); if (!folder) setFolder(slugify(v)); };
  const onCategoryChange = (v: string) => { setCategory(v); setSubCategory(""); setAlsoShowIn(""); };
  const subList = category ? getSubCategoriesForCategory(category) : [];

  const handleImage = async (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    setMsg("");
    const form = new FormData();
    form.append("file", file);
    const r = await fetch("/api/upload", { method: "POST", body: form });
    const d = await r.json();
    setUploading(false);
    if (d.ok) { setImage(d.url); setMsg("✅ Image upload ho gayi"); }
    else setMsg("❌ Image upload fail: " + d.error);
  };

  const handleSave = async () => {
    if (!name.trim() || !price.trim()) { setMsg("❌ Name aur Price zaroori hai"); return; }
    if (!category) { setMsg("❌ Category zaroori hai — pehle Category chuno!"); return; }
    if (!subCategory) { setMsg("❌ Sub-Category zaroori hai — bina Sub-Category ke Save nahi hoga!"); return; }
    if (alsoShowIn && alsoShowIn === category) { setMsg("❌ Also Show In, Main Category jaisa nahi ho sakta!"); return; }
    if (!image) { setMsg("❌ Pehle image upload karo"); return; }
    const finalSlug = slugify(slug || name);
    if (!finalSlug) { setMsg("❌ Slug nahi bana — Naam likho."); return; }
    setSaving(true);
    setMsg("");
    const r = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), slug: finalSlug, price: Number(price), category, subCategory, alsoShowIn: alsoShowIn || null, folder: slugify(folder || name), designCode: designCode.toUpperCase(), colour, description, stock: Number(stock) || 100, image, forHer, forHim, is_active: true }),
    });
    const d = await r.json();
    setSaving(false);
    if (d.ok) {
      setMsg("✅ LIVE HO GAYA! Product site pe aa gaya.");
      setName(""); setPrice(""); setDescription(""); setStock("100"); setImage(""); setPreview(""); setSlug(""); setSlugTouched(false); setCategory(""); setSubCategory(""); setAlsoShowIn(""); setForHer(false); setForHim(false); setFolder(""); setDesignCode("D1"); setColour("Black");
    } else setMsg("❌ " + (d.error || "Save nahi hua"));
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 sm:p-8">
      <div className="max-w-2xl mx-auto">
        <Link href="/admin" className="text-xs underline text-zinc-400">← Back to Admin</Link>
        <h1 className="text-2xl font-bold mt-4">Add New Product — Live</h1>
        <p className="text-xs text-zinc-400 mt-1">Photo device se upload karo, detail likho, Live dabao. Koi file paste nahi karni. Category pehle, phir Sub-Category — bina Sub ke Save nahi hoga.</p>

        <div className="mt-6 space-y-4 bg-zinc-950 border border-zinc-800 rounded-lg p-5">
          <div>
            <label className="text-xs font-bold uppercase text-zinc-400">Product Image * — Device Se Upload</label>
            <label className="mt-2 w-full border-2 border-dashed border-zinc-700 rounded-lg px-3 py-6 text-center block cursor-pointer hover:border-[#D4AF37] bg-black">
              {preview ? <img src={preview} alt="Preview" className="w-full max-h-72 object-contain mx-auto rounded" /> : <span className="text-sm text-zinc-400">📷 Click Karke Apne Device Se Image Select Karo</span>}
              <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
            </label>
            {uploading && <p className="text-xs text-yellow-400 mt-2">Uploading...</p>}
            {image && <p className="text-xs text-green-400 mt-2 break-all">Saved: {image}</p>}
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-zinc-400">Product Name *</label>
            <input value={name} onChange={(e) => onNameChange(e.target.value)} placeholder="e.g. Messenger Bag" className="mt-1 w-full border border-zinc-700 rounded px-3 py-2.5 text-sm bg-black outline-none focus:border-[#D4AF37]" />
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-zinc-400">Slug — Naam se khud ban jayega</label>
            <input value={slug} onChange={(e) => { setSlug(slugify(e.target.value)); setSlugTouched(true); }} placeholder="messenger-bag" className="mt-1 w-full border border-zinc-700 rounded px-3 py-2.5 text-sm bg-black outline-none focus:border-[#D4AF37]" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold uppercase text-zinc-400">Price ($) *</label>
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="129" className="mt-1 w-full border border-zinc-700 rounded px-3 py-2.5 text-sm bg-black outline-none focus:border-[#D4AF37]" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-zinc-400">Stock</label>
              <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="100" className="mt-1 w-full border border-zinc-700 rounded px-3 py-2.5 text-sm bg-black outline-none focus:border-[#D4AF37]" />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-zinc-400">Category * — Pehle ye</label>
            <select value={category} onChange={(e) => onCategoryChange(e.target.value)} className="mt-1 w-full border border-zinc-700 rounded px-3 py-2.5 text-sm bg-black outline-none focus:border-[#D4AF37] cursor-pointer">
              <option value="">Category chuno — pehle ye</option>
              {MAIN_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-zinc-400">Sub-Category * — Zaroori hai</label>
            <select value={subCategory} onChange={(e) => setSubCategory(e.target.value)} disabled={!category} className="mt-1 w-full border border-zinc-700 rounded px-3 py-2.5 text-sm bg-black outline-none focus:border-[#D4AF37] cursor-pointer disabled:opacity-50">
              <option value="">{category ? "Sub-Category chuno — zaroori hai" : "Pehle Category chuno"}</option>
              {subList.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-zinc-400">Also Show In — Max 1 (Optional)</label>
            <select value={alsoShowIn} onChange={(e) => setAlsoShowIn(e.target.value)} disabled={!category} className="mt-1 w-full border border-zinc-700 rounded px-3 py-2.5 text-sm bg-black outline-none focus:border-[#D4AF37] cursor-pointer disabled:opacity-50">
              <option value="">Also Show In — Max 1 (Optional)</option>
              {MAIN_CATEGORIES.filter((c) => c !== category).map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <p className="text-xs text-zinc-500 mt-1">Travel Duffle Bag = Main Luggage &amp; Travel, Also Handbags. Quran Cover = Main Gift Sets, Also Leather Accessories. Duplicate product NAHI banana.</p>
          </div>

          <div className="flex gap-2 flex-wrap">
            <label className="flex items-center gap-2 text-xs bg-black border border-zinc-700 px-3 py-2.5 rounded cursor-pointer"><input type="checkbox" checked={forHer} onChange={(e) => setForHer(e.target.checked)} className="accent-pink-500" /> FOR HER — Tag (Category NAHI)</label>
            <label className="flex items-center gap-2 text-xs bg-black border border-zinc-700 px-3 py-2.5 rounded cursor-pointer"><input type="checkbox" checked={forHim} onChange={(e) => setForHim(e.target.checked)} className="accent-blue-500" /> FOR HIM — Tag</label>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold uppercase text-zinc-400">Design Folder</label>
              <input value={folder} onChange={(e) => setFolder(slugify(e.target.value))} placeholder="long-wallet-croc-no-flap" className="mt-1 w-full border border-zinc-700 rounded px-3 py-2.5 text-sm bg-black outline-none focus:border-[#D4AF37]" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-zinc-400">Design Code</label>
              <input value={designCode} onChange={(e) => setDesignCode(e.target.value.toUpperCase())} placeholder="D1" className="mt-1 w-full border border-zinc-700 rounded px-3 py-2.5 text-sm bg-black outline-none focus:border-[#D4AF37]" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-zinc-400">Colour</label>
              <select value={colour} onChange={(e) => setColour(e.target.value)} className="mt-1 w-full border border-zinc-700 rounded px-3 py-2.5 text-sm bg-black outline-none focus:border-[#D4AF37] cursor-pointer">
                <option>Black</option><option>Dark Brown</option><option>Cognac Tan</option>
              </select>
            </div>
          </div>
          <p className="text-xs text-zinc-500">D System: Design / Texture / Flap-Button change = Naya Folder, Naya D. Colour change = Naya Product NAHI. Path: /products/{"{category}"}/{"{sub-category}"}/{"{folder}"}/{"{colour}"}/D1-1.jpg</p>

          <div>
            <label className="text-xs font-bold uppercase text-zinc-400">Detail / Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. Handmade full-grain leather, RFID protection..." rows={4} className="mt-1 w-full border border-zinc-700 rounded px-3 py-2.5 text-sm bg-black outline-none focus:border-[#D4AF37]" />
          </div>

          {msg && <p className="text-sm font-bold">{msg}</p>}

          <button onClick={handleSave} disabled={saving || uploading} className="w-full bg-[#D4AF37] text-black py-3 rounded font-bold uppercase text-sm hover:bg-amber-300 disabled:opacity-50">
            {saving ? "Saving..." : "✅ Live Kar Do"}
          </button>
          <Link href="/shop" className="block text-center text-xs underline text-zinc-400">Shop Pe Dekho →</Link>
        </div>
      </div>
    </div>
  );
}
