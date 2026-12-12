"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import AdminPagesControl from "@/components/AdminPagesControl";

type PRow = { id?: number; name?: string; price?: number; salePrice?: number; discount?: number; compareAt?: number; originalPrice?: number; description?: string };
type Order = { id?: number | string; order_id?: string; name?: string; email?: string; phone?: string; whatsapp?: string; country?: string; total?: string; amount?: string; subtotal?: string; lead_status?: string; status?: string; created_at?: string; message?: string; source?: string; enquiryType?: string; channel?: string };

function clean(v: unknown): string { const s = String(v === null || v === undefined ? "" : v).trim(); if (s.toUpperCase() === "EMPTY" || s.toUpperCase() === "NULL" || s === "-") return ""; return s; }
function fieldFromMessage(msg: string, label: string): string { const key = label + ":"; const idx = msg.indexOf(key); if (idx < 0) return ""; const rest = msg.slice(idx + key.length); const line = rest.split("\n")[0] || ""; return clean(line.trim()); }
function getTotalVal(o: Order): string { const direct = clean(o.total || o.amount); if (direct) return direct; const msg = o.message ? o.message : ""; return fieldFromMessage(msg, "Total"); }
// FIX 2026-12-11: B2B lead ko Retail stats se nikaalo - source / enquiryType / channel / message me se koi bhi B2B ho to wo Retail nahi hai
function isB2BLead(o: Order): boolean {
  const src = String((o as any).source || "").toLowerCase();
  const type = String((o as any).enquiryType || (o as any).enquiry_type || "").toLowerCase();
  const ch = String((o as any).channel || "").toLowerCase();
  const msg = String(o.message || "").toLowerCase();
  if (type === "b2b" || ch === "b2b" || src.includes("b2b")) return true;
  if (msg.includes("channel: b2b")) return true;
  if (msg.includes("b2b signup") || msg.includes("b2b enquiry") || msg.includes("new b2b enquiry")) return true;
  return false;
}

// ============ SIMPLE LISTING SYSTEM — 2026-12-12 — NOVA Jaisa Frontend Access ============
// RULE: 1 baar Admin se add karo -> All Collection + Category + Sub-Category + Tags me khud show hoga.
// FOR HER sirf TAG hai, Category nahi hai. Category / Sub-Category alag hai, Tag alag hai.
const CATEGORIES: Record<string, string[]> = {
  "Wallets": ["Slim Card Holder", "Bifold", "Trifold", "Mini Long", "Long Wallet"],
  "Belts": ["Casual", "Formal", "Western / Cowboy"],
  "Bags": ["Duffle Bag", "Weekender Bag", "Garment Bag", "Toiletry Bag", "Luggage Tag Set"],
  "Jackets": ["Biker Jacket", "Casual Jacket", "Racing Jacket"],
  "Accessories": ["Journal", "Keychain", "Passport Holder", "Watch Strap", "Gloves", "Apron", "Tool Roll"],
  "Gift Sets": ["Gift Set For Him", "Gift Set For Her", "Quran Cover Set", "Quran Cover + Tasbeeh Set", "Prayer Mat Cover", "Gift Box Set"],
  "Western / Hair-On": ["Hair-On Jackets", "Hair-On Coats", "Hair-On Vests", "Hair-On Pants", "Hair-On Shorts", "Hair-On Chaps", "Hair-On Hats", "Hair-On Bags", "Hair-On Duffle Bag", "Hair-On Backpack", "Hair-On Belts", "Hair-On Wallets", "Hair-On Accessories", "Hair-On Home", "Cowhide Hair-On Leather"],
};
const ALL_TAGS = ["FOR HER", "BEST SELLER", "NEW"];

// ============ B2C — SIRF RETAIL — ISME B2B KI KOI BAAT NAHI ============
const B2C_CARDS = [
  { title: "Orders — Retail", desc: "Retail orders, status, total", href: "/admin/orders", guide: "Yahan se: Retail Order ka status badlo - New -> Confirmed -> Shipped -> Delivered. Naam, phone, country, total dekho. Ye sirf Retail ke orders hain, B2B ke nahi." },
  { title: "Customers — Retail", desc: "VIP, Repeat, New retail customers", href: "/admin/customers", guide: "Yahan se: Retail Customer ka total kharcha dekho. VIP kaun hai, Repeat kaun hai. WhatsApp / Email karo. Ye sirf Retail customers hain." },
  { title: "Products — Retail", desc: "Retail products add / edit / price", href: "/admin/products", guide: "Yahan se: Naya Retail product add karo - Category + Sub-Category select karo - FOR HER ho to tick karo - device se photo upload karo - Retail price badlo. Save karte hi Retail Shop pe live ho jayega. VS Code ki zaroorat nahi. 1 product All Collection + uski Category + Sub-Category + Tag me khud dikhega." },
  { title: "Sale & Deals — Retail", desc: "Retail discount check - price galti pakdo", href: "/admin/products", guide: "Yahan se: Retail Deal banane se pehle Dashboard ki PRICE WARNING dekho. Formula: Sale = Original × (1 − Discount ÷ 100). $149 × 0.80 = $119. Ek hi product ke 2 price mat rakho." },
  { title: "Events", desc: "90 - 45 - 30 - 20 - 10 - 0 reminder", href: "/admin/events", guide: "Yahan se: Shadi / Event ki date daalo. System 90, 45, 30, 20, 10, 0 din pehle yaad dilayega." },
  { title: "Settings — Retail", desc: "Retail site settings, info", href: "/admin/settings", guide: "Yahan se: Retail site ka naam, email, WhatsApp number badlo. Ye Retail wali jagah update hoga." },
];

// ============ B2B — SIRF BULK BUYER — ISME B2C KI KOI BAAT NAHI ============
const B2B_CARDS = [
  { title: "B2B Buyers — Bulk Only", desc: "Sirf bulk ke liye aaye hue buyers", href: "/admin/b2b", guide: "Yahan se: Sirf Bulk Buyer dekho - Jo buyer bulk ke liye aaya hai uski detail - Company, Country, Quantity. Retail customer yahan nahi hoga." },
  { title: "B2B Catalogs", desc: "Alag B2B catalogs - Leather / Apparel / Accessories", href: "/admin/b2b", guide: "Yahan se: B2B ke alag catalogs dekho. Retail wale products yahan nahi honge. B2B catalog alag hai." },
  { title: "B2B Quotations", desc: "Price on Written Quotation only", href: "/admin/b2b", guide: "Yahan se: Bulk buyer ko Written Quotation do. B2B me koi fixed price nahi hai. Price sirf Written Quotation pe hogi. Retail price yahan nahi dikhega." },
  { title: "B2B Samples", desc: "Sample pehle - Bulk baad me", href: "/admin/b2b", guide: "Yahan se: Sample Approval dekho. Pehle sample approve hoga, phir bulk confirm hoga. Bina sample ke bulk confirm nahi hoga." },
  { title: "B2B Terms", desc: "50% + 50% - 30-45 Days - FOB / CIF", href: "/admin/b2b", guide: "Yahan se: B2B Terms dekho - 50% Advance + 50% Before Dispatch - 30-45 Working Days - FOB Standard, CIF on Request. Retail wale terms yahan nahi honge." },
];

export default function AdminDashboard() {
  const [mode, setMode] = useState<"B2C" | "B2B">("B2C");
  const [orders, setOrders] = useState<Order[]>([]);
  const [priceWarnings, setPriceWarnings] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [showGuide, setShowGuide] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  // B2C Calculator — Sirf B2C me hai, B2B me nahi hai
  const [calcOriginal, setCalcOriginal] = useState<string>("");
  const [calcDiscount, setCalcDiscount] = useState<string>("");

  // ---- SIMPLE LISTING — QUICK ADD — Sirf B2C me ----
  const [qName, setQName] = useState("");
  const [qCategory, setQCategory] = useState("Western / Hair-On");
  const [qSub, setQSub] = useState("Hair-On Jackets");
  const [qTags, setQTags] = useState<string[]>([]);
  const [qPrice, setQPrice] = useState("");
  const [qOldPrice, setQOldPrice] = useState("");
  const [qCost, setQCost] = useState("");
  const [qDesc, setQDesc] = useState("");
  const [qImage, setQImage] = useState("");
  const [qSaving, setQSaving] = useState(false);
  const [qMsg, setQMsg] = useState("");

  const calcOrigNum = Number(calcOriginal) || 0;
  const calcDiscNum = Number(calcDiscount) || 0;
  const calcSale = calcOrigNum > 0 && calcDiscNum >= 0 && calcDiscNum <= 100 ? Math.round(calcOrigNum * (1 - calcDiscNum / 100)) : 0;
  const calcSaving = calcOrigNum > 0 && calcSale > 0 ? calcOrigNum - calcSale : 0;

  const loadDashboard = () => {
    setLoading(true);
    fetch("/api/lead", { cache: "no-store" }).then((r) => r.json()).then((d) => { if (Array.isArray(d)) setOrders(d as Order[]); else if (d && d.leads) setOrders(d.leads as Order[]); else setOrders([]); setLoading(false); setRefreshing(false); }).catch(() => { setOrders([]); setLoading(false); setRefreshing(false); });
    fetch("/api/products?all=true", { cache: "no-store" }).then((r) => r.json()).then((d) => { const list = (d.products || []) as PRow[]; const warns: string[] = []; const byName = new Map<string, number>(); list.forEach((pr) => { const nm = String(pr.name || "").trim().toLowerCase(); if (!nm) return; if (byName.has(nm) && byName.get(nm) !== Number(pr.price)) warns.push(`⚠ SAME NAAM - 2 PRICE: "${pr.name}" ek jagah $${byName.get(nm)} aur doosri jagah $${pr.price} hai - ek hi price rakho.`); else byName.set(nm, Number(pr.price)); }); list.forEach((pr) => { const orig = Number(pr.originalPrice || pr.compareAt || pr.price || 0); const disc = Number(pr.discount || 0); const sale = Number(pr.salePrice || 0); if (orig > 0 && disc > 40) warns.push(`⚠ DISCOUNT ZYADA: "${pr.name}" pe ${disc}% OFF hai - 40% se upar nahi jana.`); if (orig > 0 && disc > 0 && sale > 0) { const correct = Math.round(orig * (1 - disc / 100)); if (Math.abs(sale - correct) > 1) warns.push(`⚠ PRICE GALTI: "${pr.name}" - ${disc}% OFF pe sahi Sale $${correct} banta hai, likha $${sale} hai.`); if (sale >= orig) warns.push(`⚠ SALE GALTI: "${pr.name}" - Sale ($${sale}) Original ($${orig}) se kam hona chahiye.`); } if (String(pr.description || "").toUpperCase().includes("DHL")) warns.push(`⚠ COURIER NAAM: "${pr.name}" ki description me 【entity-DHL¦canonical_name=DHL】 likha hai - Fastest Delivery likho.`); }); setPriceWarnings([...new Set(warns)]); }).catch(() => {});
  };

  useEffect(() => { loadDashboard(); }, []);
  const handleRefresh = () => { setRefreshing(true); loadDashboard(); };

  // Category badli to Sub-Category usi Category ki pehli wali ho jaye
  const onCategoryChange = (cat: string) => { setQCategory(cat); setQSub((CATEGORIES[cat] || [])[0] || ""); };
  const toggleTag = (t: string) => { setQTags((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]); };

  // Quick Add — Save karte hi /api/products pe jayega, Shop pe live hoga
  const handleQuickAdd = async () => {
    if (!qName.trim()) { setQMsg("⚠ Naam likho pehle."); return; }
    if (!qPrice) { setQMsg("⚠ Price likho."); return; }
    setQSaving(true); setQMsg("");
    try {
      const res = await fetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: qName.trim(), category: qCategory, subCategory: qSub, sub_category: qSub, tags: qTags, price: Number(qPrice), salePrice: Number(qPrice), originalPrice: qOldPrice ? Number(qOldPrice) : Number(qPrice), compareAt: qOldPrice ? Number(qOldPrice) : undefined, cost: qCost ? Number(qCost) : undefined, description: qDesc.trim(), image: qImage.trim() || undefined, images: qImage.trim() ? [qImage.trim()] : [], status: "Active", isActive: true }) });
      if (!res.ok) throw new Error("save fail");
      setQMsg("✅ SAVE HO GAYA — Ye product ab All Collection + " + qCategory + " + " + qSub + (qTags.length ? " + " + qTags.join(" + ") : "") + " me dikhega.");
      setQName(""); setQPrice(""); setQOldPrice(""); setQCost(""); setQDesc(""); setQImage(""); setQTags([]);
      loadDashboard();
    } catch { setQMsg("❌ Save nahi hua — /api/products check karo, phir dobara try karo."); }
    setQSaving(false);
  };

  // FIX 2026-12-11: Saare Stats + Recent Orders sirf B2C leads se - B2B leads yahan se nikaal diye
  const b2cOrders = orders.filter((o) => !isB2BLead(o));
  const totalOrders = b2cOrders.length; let totalRevenue = 0; b2cOrders.forEach((o) => { const tv = getTotalVal(o); const n = Number(tv.replace(/[^0-9.]/g, "")); if (Number.isFinite(n)) totalRevenue = totalRevenue + n; });
  const customerSet = new Set<string>(); b2cOrders.forEach((o) => { const key = (clean(o.email) || clean(o.whatsapp || o.phone) || "").toLowerCase(); if (key) customerSet.add(key); }); const totalCustomers = customerSet.size;
  let newOrders = 0; b2cOrders.forEach((o) => { const s = clean(o.lead_status || o.status) || "New"; if (s.toLowerCase() === "new") newOrders = newOrders + 1; });
  const todayStr = new Date().toDateString(); let todayOrders = 0; b2cOrders.forEach((o) => { if (o.created_at && new Date(o.created_at).toDateString() === todayStr) todayOrders = todayOrders + 1; });

  const cards = mode === "B2C" ? B2C_CARDS : B2B_CARDS;

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6"><div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-4"><Link href="/" className="bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded text-xs font-bold hover:border-amber-400">← Back to Website</Link><div className="flex gap-2 items-center"><button onClick={handleRefresh} disabled={refreshing} className="bg-amber-400 text-black px-3 py-1.5 rounded text-xs font-bold uppercase disabled:opacity-60">{refreshing ? "Refreshing..." : "↻ Refresh"}</button><span className="text-xs text-zinc-400">Dashboard</span></div></div>
      <h1 className="font-serif tracking-[0.25em] font-bold text-amber-400 uppercase text-center text-2xl">KROSSFORD Admin Dashboard</h1>

      {/* MODE SWITCH — B2C ALAG / B2B ALAG */}
      <div className="flex justify-center gap-2">
        <button onClick={() => { setMode("B2C"); setShowGuide(false); }} className={mode === "B2C" ? "bg-amber-400 text-black font-bold text-sm px-8 py-3 rounded-full" : "bg-zinc-900 border border-zinc-700 text-zinc-300 font-bold text-sm px-8 py-3 rounded-full"}>B2C — RETAIL</button>
        <button onClick={() => { setMode("B2B"); setShowGuide(false); }} className={mode === "B2B" ? "bg-amber-400 text-black font-bold text-sm px-8 py-3 rounded-full" : "bg-zinc-900 border border-zinc-700 text-zinc-300 font-bold text-sm px-8 py-3 rounded-full"}>B2B — WHOLESALE</button>
      </div>
      <p className="text-center text-xs text-zinc-500">{mode === "B2C" ? "Ab sirf Retail dikh raha hai — B2B wali koi baat yahan nahi hai." : "Ab sirf Bulk Buyer dikh raha hai — Retail wali koi baat yahan nahi hai."}</p>

      <div className="text-center"><button onClick={() => setShowGuide(!showGuide)} className="inline-block bg-amber-400 hover:bg-amber-300 text-black font-bold text-sm tracking-wider px-8 py-3 rounded-full border-2 border-amber-200 shadow-[0_0_25px_rgba(251,191,36,0.6)] transition">{showGuide ? "HIDE GUIDE ↑" : mode === "B2C" ? "VIEW B2C GUIDE →" : "VIEW B2B GUIDE →"}</button><p className="text-zinc-500 mt-2 text-xs">Is button pe click karo - {mode === "B2C" ? "Retail" : "B2B"} wali guide nikal aayegi</p></div>

      {showGuide && mode === "B2C" ? (<div className="bg-amber-400/10 border border-amber-400/40 rounded p-4 space-y-3"><h2 className="font-bold text-amber-400 text-sm">📋 B2C GUIDE — Retail Kaise Chalana Hai — B2B Ki Baat Isme Nahi Hai</h2><div className="space-y-3 text-xs leading-relaxed text-zinc-200">
        <div className="bg-zinc-900 border border-zinc-800 rounded p-3"><p className="font-bold text-white">1. RETAIL ORDER AAYE TO KYA KARNA HAI?</p><p className="text-zinc-400 mt-1">Orders page kholo → Order ko View Detail karo → Customer ko WhatsApp karo → Mark Confirmed dabao → Jab bhej do to Mark Shipped → Jab mil jaye to Mark Delivered. Ye sirf Retail orders hain.</p></div>
        <div className="bg-zinc-900 border border-zinc-800 rounded p-3"><p className="font-bold text-white">2. RETAIL PRODUCT ADD KARNA HO TO?</p><p className="text-zinc-400 mt-1">Neeche QUICK ADD PRODUCT form kholo → Naam / Category / Sub-Category select karo → FOR HER ho to tick karo → Photo upload karo → SAVE dabao. Save karte hi product All Collection + uski Category + Sub-Category + Tag me khud dikhega. VS Code ki zaroorat nahi.</p></div>
        <div className="bg-zinc-900 border border-zinc-800 rounded p-3"><p className="font-bold text-white">3. RETAIL PRICE / STOCK BADALNI HO TO?</p><p className="text-zinc-400 mt-1">Products page kholo → Edit Price / Stock dabao → Nayi Retail price / stock likho → Save dabao. Retail Shop ki price khud badal jayegi. DEAL banani ho to pehle Dashboard ki PRICE WARNING + CALCULATOR dekho.</p></div>
        <div className="bg-zinc-900 border border-zinc-800 rounded p-3"><p className="font-bold text-white">4. RETAIL CUSTOMER KO WHATSAPP / EMAIL KARNA HO TO?</p><p className="text-zinc-400 mt-1">Customers page kholo → Jis Retail customer ko karna hai uske card me WhatsApp Chat ya Email History dabao.</p></div>
        <div className="bg-zinc-900 border border-zinc-800 rounded p-3"><p className="font-bold text-white">5. VS CODE KAB CHAHIYE, KAB NAHI?</p><p className="text-zinc-400 mt-1">✅ VS Code NAHI chahiye: Retail Order status, Customer dekhna, Product add karna, Retail Price / Stock badalna, Page Live / Hide karna.</p><p className="text-zinc-400">⚠ VS Code CHAHIYE (abhi ke liye): Website ka design badalna.</p></div>
        <div className="bg-zinc-900 border border-zinc-800 rounded p-3"><p className="font-bold text-white">6. RETAIL DEAL / SALE BANANI HO TO PRICE GALTI SE KAISE BACHNA HAI?</p><p className="text-zinc-400 mt-1">Formula: Sale = Original × (1 − Discount ÷ 100). Misal: $149 pe 20% OFF = $119. Agar galat price likha to RED warning aayega. Ek hi product ke 2 price mat rakho. Courier ka naam kahin nahi likhna - sirf Fastest Delivery. Retail Minimum $99.99 hai.</p></div>
      </div><div className="text-center"><button onClick={() => setShowGuide(false)} className="bg-zinc-900 border border-zinc-700 px-5 py-2 rounded-full text-xs font-bold">Close Guide ↑</button></div></div>) : null}

      {showGuide && mode === "B2B" ? (<div className="bg-amber-400/10 border border-amber-400/40 rounded p-4 space-y-3"><h2 className="font-bold text-amber-400 text-sm">📋 B2B GUIDE — Bulk Buyer Kaise Chalana Hai — Retail Ki Baat Isme Nahi Hai</h2><div className="space-y-3 text-xs leading-relaxed text-zinc-200">
        <div className="bg-zinc-900 border border-zinc-800 rounded p-3"><p className="font-bold text-white">1. BULK BUYER AAYE TO KYA KARNA HAI?</p><p className="text-zinc-400 mt-1">B2B Buyers kholo → Buyer ki Company / Country / Quantity dekho → Buyer ko WhatsApp / Email karo → Written Quotation do. Ye sirf Bulk buyers hain, Retail customer yahan nahi hoga.</p></div>
        <div className="bg-zinc-900 border border-zinc-800 rounded p-3"><p className="font-bold text-white">2. B2B ME PRICE KAISE DENI HAI?</p><p className="text-zinc-400 mt-1">B2B me koi fixed price nahi hai. Price sirf Written Quotation pe hogi. Buyer ko kabhi Retail price mat batana. Buyer ko kabhi $45 / $38 jaisi fixed price mat batana.</p></div>
        <div className="bg-zinc-900 border border-zinc-800 rounded p-3"><p className="font-bold text-white">3. SAMPLE KAISE DENA HAI?</p><p className="text-zinc-400 mt-1">Pehle Sample Approval lo → Sample approve hone ke baad hi Bulk confirm karo. Bina sample ke bulk confirm nahi karna. Timeline 30-45 Working Days hai.</p></div>
        <div className="bg-zinc-900 border border-zinc-800 rounded p-3"><p className="font-bold text-white">4. B2B PAYMENT / SHIPPING KAISE HOGI?</p><p className="text-zinc-400 mt-1">Payment: 50% Advance + 50% Before Dispatch - Written Confirmation ke baad. Shipping: FOB Standard, CIF on Request. Retail wali checkout yahan nahi hogi - sirf Enquiry + Quotation hogi.</p></div>
        <div className="bg-zinc-900 border border-zinc-800 rounded p-3"><p className="font-bold text-white">5. B2B ME KYA NAHI KARNA HAI?</p><p className="text-zinc-400 mt-1">❌ Retail Price mat batana ❌ Retail Sale / Discount mat batana ❌ Retail $99.99 wali baat mat karna ❌ B2B price ko public mat karna</p></div>
      </div><div className="text-center"><button onClick={() => setShowGuide(false)} className="bg-zinc-900 border border-zinc-700 px-5 py-2 rounded-full text-xs font-bold">Close Guide ↑</button></div></div>) : null}

      {/* QUICK ADD PRODUCT — SIRF B2C ME — NOVA Jaisa Simple Access */}
      {mode === "B2C" && (<div className="bg-zinc-900 border border-amber-400/40 rounded p-4 space-y-3"><h3 className="text-sm font-bold text-amber-400">➕ QUICK ADD PRODUCT — Frontend se Listing — VS Code Nahi Chahiye</h3><p className="text-xs text-zinc-400">1 baar yahan add karo — product khud dikhega: All Collection + Category + Sub-Category + Tag (FOR HER) me. FOR HER Category nahi hai, sirf tick hai.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <label className="block md:col-span-2"><span className="text-zinc-400">Product Naam *</span><input value={qName} onChange={(e) => setQName(e.target.value)} placeholder="KROSSFORD Hair-On Western Jacket - Brown & White" className="mt-1 w-full bg-zinc-950 border border-zinc-700 rounded px-3 py-2 text-white" /></label>
          <label className="block"><span className="text-zinc-400">Category *</span><select value={qCategory} onChange={(e) => onCategoryChange(e.target.value)} className="mt-1 w-full bg-zinc-950 border border-zinc-700 rounded px-3 py-2 text-white">{Object.keys(CATEGORIES).map((c) => (<option key={c} value={c}>{c}</option>))}</select></label>
          <label className="block"><span className="text-zinc-400">Sub-Category *</span><select value={qSub} onChange={(e) => setQSub(e.target.value)} className="mt-1 w-full bg-zinc-950 border border-zinc-700 rounded px-3 py-2 text-white">{(CATEGORIES[qCategory] || []).map((s) => (<option key={s} value={s}>{s}</option>))}</select></label>
          <div className="block md:col-span-2"><span className="text-zinc-400">Tags — Tick karo (FOR HER Category nahi hai)</span><div className="flex flex-wrap gap-2 mt-1">{ALL_TAGS.map((t) => (<label key={t} className={qTags.includes(t) ? "bg-amber-400 text-black font-bold px-3 py-1.5 rounded-full cursor-pointer" : "bg-zinc-950 border border-zinc-700 px-3 py-1.5 rounded-full cursor-pointer"}><input type="checkbox" checked={qTags.includes(t)} onChange={() => toggleTag(t)} className="hidden" />{t}</label>))}</div><p className="text-zinc-500 mt-1">Example: FOR HER tick kiya to ye product FOR HER filter + All Collection + {qCategory} + {qSub} me dikhega.</p></div>
          <label className="block"><span className="text-zinc-400">Sale Price ($) *</span><input value={qPrice} onChange={(e) => setQPrice(e.target.value)} inputMode="decimal" placeholder="189.99" className="mt-1 w-full bg-zinc-950 border border-zinc-700 rounded px-3 py-2 text-white" /></label>
          <label className="block"><span className="text-zinc-400">Old Price ($) — Cut wali</span><input value={qOldPrice} onChange={(e) => setQOldPrice(e.target.value)} inputMode="decimal" placeholder="229.99" className="mt-1 w-full bg-zinc-950 border border-zinc-700 rounded px-3 py-2 text-white" /></label>
          <label className="block"><span className="text-zinc-400">Cost (Rs) — Sirf tumko dikhega, customer ko nahi</span><input value={qCost} onChange={(e) => setQCost(e.target.value)} inputMode="decimal" placeholder="18000" className="mt-1 w-full bg-zinc-950 border border-zinc-700 rounded px-3 py-2 text-white" /></label>
          <label className="block"><span className="text-zinc-400">Photo Link / Upload Link</span><input value={qImage} onChange={(e) => setQImage(e.target.value)} placeholder="Photo upload karke link yahan paste karo" className="mt-1 w-full bg-zinc-950 border border-zinc-700 rounded px-3 py-2 text-white" /></label>
          <label className="block md:col-span-2"><span className="text-zinc-400">Description — Apne lafzon me, Nova ka text as-it-is copy mat karo</span><textarea value={qDesc} onChange={(e) => setQDesc(e.target.value)} rows={3} placeholder="Brown & White Cowhide Hair-On Western Jacket. Made to order. Each print varies. Light shedding at start is normal. Keep away from water / perfume." className="mt-1 w-full bg-zinc-950 border border-zinc-700 rounded px-3 py-2 text-white" /></label>
        </div>
        <div className="flex flex-wrap items-center gap-3"><button onClick={handleQuickAdd} disabled={qSaving} className="bg-amber-400 text-black font-bold text-sm px-6 py-2.5 rounded-full disabled:opacity-60">{qSaving ? "Saving..." : "✅ SAVE — Live Karo"}</button><Link href="/admin/products" className="bg-zinc-950 border border-zinc-700 px-4 py-2.5 rounded-full text-xs font-bold">Full Products Page → Edit / Hide / Delete</Link>{qMsg ? <p className="text-xs text-zinc-300">{qMsg}</p> : null}</div>
      </div>)}

      {/* PRICE WARNING — SIRF B2C ME DIKHEGA */}
      {mode === "B2C" && priceWarnings.length > 0 && (<div className="bg-red-950 border border-red-500 rounded p-4 space-y-1"><p className="font-bold text-red-200 text-sm">🚨 PRICE WARNING — Retail — Pehle ye theek karo, phir Deal live karo</p>{priceWarnings.map((w) => (<p key={w} className="text-xs text-red-200">{w}</p>))}<p className="text-zinc-300 text-xs">Formula: Sale = Original × (1 − Discount ÷ 100) — $149 × 0.80 = $119</p><Link href="/admin/products" className="inline-block mt-1 bg-red-600 px-4 py-2 rounded text-xs font-bold">Products me jaake theek karo →</Link></div>)}
      {mode === "B2C" && priceWarnings.length === 0 && !loading && (<div className="bg-emerald-950 border border-emerald-700 rounded p-3 text-xs text-emerald-200">✅ Retail Price Check OK - Koi price galti nahi mili. Formula: Sale = Original × (1 − Discount ÷ 100)</div>)}

      {/* CALCULATOR — SIRF B2C ME — B2B ME NAHI */}
      {mode === "B2C" && (<div className="bg-zinc-900 border border-amber-400/40 rounded p-4 space-y-3"><h3 className="text-sm font-bold text-amber-400">🧮 RETAIL CALCULATOR — Deal / Combo Ki Price Auto Nikalo</h3><p className="text-xs text-zinc-400">Original Price aur Discount likho — Sale Price khud nikal aayega. Ye sirf Retail ke liye hai — B2B me Calculator nahi hota, B2B me Quotation hoti hai.</p><div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs"><label className="block"><span className="text-zinc-400">Original Price ($)</span><input value={calcOriginal} onChange={(e) => setCalcOriginal(e.target.value)} inputMode="decimal" placeholder="149" className="mt-1 w-full bg-zinc-950 border border-zinc-700 rounded px-3 py-2 text-white" /></label><label className="block"><span className="text-zinc-400">Discount (%)</span><input value={calcDiscount} onChange={(e) => setCalcDiscount(e.target.value)} inputMode="decimal" placeholder="20" className="mt-1 w-full bg-zinc-950 border border-zinc-700 rounded px-3 py-2 text-white" /></label><div className="bg-zinc-950 border border-zinc-700 rounded px-3 py-2"><p className="text-zinc-400">Sale Price</p><p className="text-lg font-bold text-amber-400">${calcSale || "-"}</p><p className="text-zinc-500">Bachat: ${calcSaving || "-"}</p></div></div>{calcDiscNum > 40 && (<p className="text-xs text-red-300">⚠ Discount 40% se upar hai — 40% se upar nahi jana.</p>)}<p className="text-xs text-zinc-500">Formula: Sale = Original × (1 − Discount ÷ 100) — Example: $149 × 0.80 = $119</p></div>)}

      {/* B2B NOTE — B2B MODE ME PRICE WARNING / CALCULATOR NAHI DIKHEGA */}
      {mode === "B2B" && (<div className="bg-zinc-900 border border-zinc-800 rounded p-4"><p className="text-sm font-bold text-white">B2B Me Price Warning / Calculator Nahi Hota</p><p className="text-xs text-zinc-400 mt-1">B2B me price Calculator se nahi banti — Written Quotation se banti hai. Isliye yahan Warning / Calculator nahi dikh raha. Retail wali galti B2B me nahi aayegi.</p></div>)}

      {/* STATS — SIRF B2C ME — B2B KE STATS ALAG PAGE PE HONGAY */}
      {mode === "B2C" && (<div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded"><p className="text-zinc-400">TOTAL RETAIL CUSTOMERS</p><p className="text-xl font-bold text-white mt-1">{loading ? "..." : totalCustomers}</p><p className="text-zinc-500 mt-1">Unique Email / Phone se — Retail only</p></div>
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded"><p className="text-zinc-400">TOTAL RETAIL ORDERS</p><p className="text-xl font-bold text-green-400 mt-1">{loading ? "..." : totalOrders}</p><p className="text-zinc-500 mt-1">New: {loading ? "..." : newOrders} | Aaj: {loading ? "..." : todayOrders}</p></div>
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded"><p className="text-zinc-400">TOTAL RETAIL REVENUE</p><p className="text-xl font-bold text-amber-400 mt-1">{loading ? "..." : "$" + totalRevenue.toFixed(2)}</p><p className="text-zinc-500 mt-1">Retail orders ka total</p></div>
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded"><p className="text-zinc-400">NEW RETAIL ORDERS</p><p className="text-xl font-bold text-blue-400 mt-1">{loading ? "..." : newOrders}</p><p className="text-zinc-500 mt-1">Abhi confirm karne wale</p></div>
      </div>)}

      <AdminPagesControl />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{cards.map((c) => (<Link key={c.title} href={c.href} className="bg-zinc-900 border border-zinc-800 p-5 rounded space-y-2 hover:border-amber-400 block"><h3 className="text-sm font-bold text-white">{c.title}</h3><p className="text-xs text-zinc-400">{c.desc}</p><p className="text-xs text-amber-400/90 leading-relaxed">{c.guide}</p><p className="text-amber-400 font-bold uppercase text-xs">Open {c.title} -&gt;</p></Link>))}</div>

      {mode === "B2C" && (<div className="bg-zinc-900 border border-zinc-800 rounded p-4 space-y-3"><div className="flex justify-between items-center"><h3 className="text-sm font-bold text-white">Recent Retail Orders - Last 5</h3><Link href="/admin/orders" className="text-xs text-amber-400 font-bold">View All -&gt;</Link></div>{loading ? (<p className="text-xs text-zinc-500">Loading...</p>) : b2cOrders.length === 0 ? (<p className="text-xs text-zinc-500">Abhi koi retail order nahi hai.</p>) : (b2cOrders.slice(0, 5).map((o, i) => (<div key={String(o.id || o.order_id || i)} className="flex justify-between gap-2 border-b border-zinc-800 pb-2 last:border-0 text-xs"><div><p className="font-bold text-white">{clean(o.name) || "New Order"} <span className="text-amber-400 font-bold ml-1">{clean(o.order_id)}</span></p><p className="text-zinc-500">{clean(o.email) || ""} | {o.created_at ? new Date(o.created_at).toLocaleString() : ""}</p></div><div className="text-right shrink-0"><p className="font-bold text-amber-400">{getTotalVal(o) || "-"}</p><p className="text-zinc-500">{clean(o.lead_status || o.status) || "New"}</p></div></div>)))}</div>)}
    </div></div>
  );
}