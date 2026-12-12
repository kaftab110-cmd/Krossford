"use client";
import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import { products } from "@/lib/data/shop";

// COMBO DEALS - FINAL - ADMIN SE CHALEGA
// RULE: Admin se Deal aaye to wahi dikhegi, warna neeche wali 3 purani Deals (fallback) dikhengi.
// Admin Combo page se tum Deal banao gi - jis product ki inventory zyada hogi usko Deal me lagao gi.
// Combo Price LOCKED (fallback): Old Price = 2 Singles ka actual total (shop.ts se) - Save khud banega. Price haath se nahi likhni.
// CALCULATOR - TIERED DISCOUNT - AUTO:
// $ / € / £ 150 ki buying pe = 10% OFF - AUTO
// $ / € / £ 249 ki buying pe = 15% OFF - AUTO
// 150 se neeche = 0% - koi discount nahi
// Admin wali Deal ka discount alag se Admin se manage hoga - is Calculator rule se uska koi lena dena nahi.
// HEADING FIX: COMBO DEALS heading pe bg-transparent + text-white lock kiya - peeche gold box kabhi nahi aayega.
// FIX - COMBO AUDIT: 1) Calculator me Admin products bhi aayenge, sirf shop.ts nahi. 2) Fallback Combos ka Old Price ab haath se nahi, uske 2 Singles ke actual total se banega. 3) Dono dropdown me ek hi product ho to warning aayegi.
const combosFallback = [
  { tag: "BEST SELLER", title: "Messenger + Wallet Combo", desc: "Crossbody Messenger Bag - Jet Black + RFID Wallet", detail: "The perfect everyday combo - Bag + Wallet together, better value than buying separately.", save: 9, image: "/images/messenger-bag.jpg", alt: "Messenger and Wallet Combo", slugs: ["crossbody-messenger-bag", "minimalist-rfid-wallet"] },
  { tag: "TRAVEL", title: "Travel Combo", desc: "Duffle Bag + Passport Holder", detail: "A complete travel set - Duffle + Passport Holder, better value together.", save: 39, image: "/images/leather-duffle-bag.jpg", alt: "Travel Combo", slugs: ["travel-duffle-bag", "passport-holder"] },
  { tag: "DAILY USE", title: "Daily Use Combo", desc: "Tote Bag + Card Holder", detail: "A lightweight daily set - Tote + Card Holder, both essentials in one deal.", save: 29, image: "/images/tote-bag.jpg", alt: "Daily Use Combo", slugs: ["leather-tote-bag", "slim-card-holder"] },
];
// Fallback ke purane haath se likhe Old/Price - sirf tab kaam aayenge jab Single product na mile, taake page kabhi khaali na ho
const FALLBACK_OLD: Record<string, { oldPrice: number; price: number }> = {
  "Messenger + Wallet Combo": { oldPrice: 178, price: 169 },
  "Travel Combo": { oldPrice: 228, price: 189 },
  "Daily Use Combo": { oldPrice: 158, price: 129 },
};

// TIER RULE - $ / € / £ - same number, currency jo bhi ho
// 249+ = 15%, 150+ = 10%, is se neeche = 0%
function getTierDiscount(total: number) {
  if (total >= 249) return 15;
  if (total >= 150) return 10;
  return 0;
}

export default function ComboDealsPage() {
  const [live, setLive] = useState<boolean | null>(true);
  const [adminCombos, setAdminCombos] = useState<any[]>([]);
  const [adminProducts, setAdminProducts] = useState<any[]>([]);
  // CALCULATOR STATE - 2 products - Discount ab AUTO hai, haath se nahi likhna
  const [prod1Slug, setProd1Slug] = useState<string>("crossbody-messenger-bag");
  const [prod2Slug, setProd2Slug] = useState<string>("minimalist-rfid-wallet");

  useEffect(() => {
    async function load() {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 3000);
        const res = await fetch("/api/site-settings", { cache: "no-store", signal: ctrl.signal });
        clearTimeout(t);
        if (!res.ok) return;
        const data = await res.json().catch(() => ({}));
        if (data && "combo_live" in data) setLive(data.combo_live === true || data.combo_live === "true");
      } catch {}
    }
    load();
  }, []);
  // ADMIN COMBOS - Admin se bani Deal aaye to wahi dikhegi, warna fallback
  useEffect(() => {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3000);
    fetch("/api/combo-deals", { cache: "no-store", signal: ctrl.signal }).then(r => r.json()).then(j => {
      const list = (j.combos || j.deals || []).filter((c: any) => c.is_active !== false && c.title && c.price !== undefined);
      if (list.length > 0) setAdminCombos(list);
    }).catch(() => {}).finally(() => clearTimeout(t));
    return () => { clearTimeout(t); ctrl.abort(); };
  }, []);
  // ADMIN PRODUCTS - Calculator ke liye, Shop wale merge jaisa hi
  useEffect(() => {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3000);
    fetch("/api/products", { cache: "no-store", signal: ctrl.signal }).then(r => r.json()).then(j => {
      const list = (j.products || []).filter((p: any) => p.is_active !== false && p.slug && p.name).map((p: any) => ({ slug: p.slug, name: p.name, price: Number(p.price) || 0 }));
      setAdminProducts(list);
    }).catch(() => setAdminProducts([])).finally(() => clearTimeout(t));
    return () => { clearTimeout(t); ctrl.abort(); };
  }, []);
  // Calculator + Fallback dono ke liye ek hi list - shop.ts pehle, Admin baad me, slug se dedupe
  const allProducts = useMemo(() => [...new Map([...products, ...adminProducts].map((p: any) => [p.slug, p])).values()], [adminProducts]);
  // Fallback Combos - Old Price = 2 Singles ka actual total, Combo Price = Old - Save
  const combos = useMemo(() => {
    if (adminCombos.length > 0) return adminCombos.map((c: any) => ({ tag: c.tag || "COMBO", title: c.title, desc: c.desc || c.description || "", detail: c.detail || "", oldPrice: Number(c.oldPrice ?? c.old_price ?? 0), price: Number(c.price || 0), image: c.image || "/images/messenger-bag.jpg", items: Array.isArray(c.items) ? c.items : [], alt: c.alt || c.title }));
    return combosFallback.map((c: any) => {
      const s1 = allProducts.find((p: any) => p.slug === c.slugs[0]);
      const s2 = allProducts.find((p: any) => p.slug === c.slugs[1]);
      if (s1 && s2) { const oldPrice = Number(s1.price || 0) + Number(s2.price || 0); return { ...c, oldPrice, price: oldPrice - c.save, items: [] }; }
      const fb = FALLBACK_OLD[c.title] || { oldPrice: 0, price: 0 };
      return { ...c, oldPrice: fb.oldPrice, price: fb.price, items: [] };
    });
  }, [adminCombos, allProducts]);

  // CALCULATOR MATH - Actual Price + Actual Price = Total -> Tier se Discount % AUTO -> Combo Price
  const calc = useMemo(() => {
    const p1 = allProducts.find((p: any) => p.slug === prod1Slug);
    const p2 = allProducts.find((p: any) => p.slug === prod2Slug);
    const price1 = Number(p1?.price || 0);
    const price2 = Number(p2?.price || 0);
    const total = price1 + price2;
    const pct = getTierDiscount(total);
    const discountAmt = (total * pct) / 100;
    const comboPrice = total - discountAmt;
    // Next tier tak kitna baaki hai - buyer ko batane ke liye
    const nextTierAt = total < 150 ? 150 : total < 249 ? 249 : null;
    const needMore = nextTierAt ? nextTierAt - total : 0;
    const nextTierPct = nextTierAt === 150 ? 10 : nextTierAt === 249 ? 15 : 0;
    return { p1, p2, price1, price2, total, pct, discountAmt, comboPrice, save: discountAmt, sameProduct: !!prod1Slug && prod1Slug === prod2Slug, nextTierAt, needMore, nextTierPct };
  }, [prod1Slug, prod2Slug, allProducts]);

  if (live === null) return null;
  if (!live) {
    return (
      <main className="bg-zinc-950 text-white min-h-screen pb-16 flex items-center justify-center px-3 sm:px-4 w-full min-w-0 overflow-x-hidden">
        <div className="max-w-xl mx-auto text-center space-y-5 w-full min-w-0">
          <p className="text-[#D4AF37] text-xs tracking-[0.35em] uppercase">Krossford</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl tracking-wide break-words leading-snug bg-transparent text-white" style={{ fontFamily: "var(--font-brand)", background: "transparent" }}>COMBO DEALS — COMING SOON</h1>
          <p className="text-zinc-400 text-sm tracking-wider leading-relaxed">Our combo deals will open soon. Handcrafted • Custom Made On Demand — Made As Per Buyer &amp; Customer Requirement.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2"><Link href="/shop" className="bg-[#E8C15A] text-black text-xs font-bold tracking-widest px-6 py-3 rounded hover:bg-[#D4AF37] text-center border-2 border-[#E8C15A]">SHOP RETAIL →</Link><Link href="/b2b" className="border-2 border-zinc-400 text-white text-xs font-bold tracking-widest px-6 py-3 rounded hover:border-[#D4AF37] text-center">B2B WHOLESALE →</Link></div>
        </div>
      </main>
    );
  }
  return (
    <main className="bg-zinc-950 text-white min-h-screen pb-16 w-full min-w-0 overflow-x-hidden">
      <div className="bg-[#D4AF37] text-black text-center text-xs font-bold tracking-widest py-2 px-4 break-words">COMBO DEALS - SAVE MORE TOGETHER - LIMITED TIME OFFER</div>
      <div className="max-w-7xl mx-auto px-4 mt-10 text-center bg-transparent">
        <h1 className="text-4xl md:text-5xl font-bold tracking-wide break-words bg-transparent text-white" style={{ background: "transparent" }}>COMBO DEALS</h1>
        <p className="text-zinc-400 text-sm mt-3 tracking-wider">BUY 2 PRODUCTS TOGETHER - BETTER VALUE THAN BUYING SEPARATELY - HANDCRAFTED - GENUINE LEATHER</p>
        <p className="text-zinc-500 text-sm mt-2 tracking-wider">Handcrafted • Custom Made On Demand • Estimated Total: 12-17 Working Days • Ships worldwide with full tracking</p>
        <p className="text-zinc-500 text-xs leading-relaxed max-w-2xl mx-auto mt-3 normal-case tracking-normal">Handcrafted from full-grain leather — vegetable-tanned, carefully cut and hand-finished by KROSSFORD. Fixed combo sets, fixed discount, no confusion. Sample before bulk.</p>
      </div>

      {/* FIXED COMBO DEALS - 3 CARDS - TEXT AB VISIBLE HAI */}
      <div className="max-w-7xl mx-auto px-4 mt-10 grid md:grid-cols-3 gap-6">
        {combos.map((c) => (
          <div key={c.title} className="bg-white text-black rounded-lg overflow-hidden shadow-xl">
            <div className="relative bg-[#F5EFE0] aspect-[4/3] overflow-hidden">
              <img src={c.image} alt={c.alt} className="w-full h-full object-cover" />
              <span className="absolute top-3 left-3 bg-[#D4AF37] text-black text-xs font-bold px-2 py-1">{c.tag}</span>
              <span className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold px-2 py-1">Save ${c.oldPrice - c.price}</span>
            </div>
            <div className="bg-zinc-950 text-white p-5">
              <h2 className="font-bold tracking-wide text-white text-base leading-snug">{c.title}</h2>
              <p className="text-zinc-200 text-sm mt-2 leading-relaxed">{c.desc}</p>
              {c.items && c.items.length > 0 ? (<ul className="mt-3 space-y-1 border-t border-zinc-800 pt-3">{c.items.map((it: any, i: number) => (<li key={i} className="flex justify-between text-sm"><span className="text-zinc-200">✓ {it.name}</span><span className="text-zinc-300">${Number(it.price || 0)}</span></li>))}<li className="flex justify-between text-sm pt-1 border-t border-zinc-800"><span className="text-zinc-400">Total (separately)</span><span className="text-zinc-400 line-through">${c.oldPrice}</span></li></ul>) : (<p className="text-zinc-200 text-sm mt-2 leading-relaxed">{c.detail}</p>)}
              <p className="mt-4"><span className="text-zinc-400 line-through mr-2">${c.oldPrice}</span><span className="text-[#D4AF37] font-bold text-lg">${c.price}</span></p>
              <Link href="/shop" className="mt-4 inline-block bg-[#D4AF37] text-black text-xs font-bold px-4 py-2 rounded">SHOP COMBO →</Link>
            </div>
          </div>
        ))}
      </div>

      {/* BUILD YOUR OWN COMBO - CALCULATOR - Koi bhi 2 Products + TIERED Discount AUTO */}
      <div className="max-w-7xl mx-auto px-4 mt-10">
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 sm:p-6">
          <h2 className="text-center text-sm font-bold tracking-widest text-[#D4AF37]">BUILD YOUR OWN COMBO — CALCULATOR</h2>
          <p className="text-center text-xs text-zinc-400 mt-2">Pick any 2 products. Their actual prices will add up, then your tier discount will apply automatically.</p>
          {/* TIER BADGES - $ / € / £ - same numbers */}
          <div className="flex flex-col sm:flex-row justify-center gap-2 mt-4 text-center">
            <span className={`text-xs font-bold px-3 py-2 rounded border ${calc.pct === 0 ? "bg-zinc-950 border-zinc-700 text-zinc-400" : "bg-zinc-950 border-zinc-700 text-zinc-400"}`}>Under 150 — 0% OFF</span>
            <span className={`text-xs font-bold px-3 py-2 rounded border ${calc.pct === 10 ? "bg-[#D4AF37] text-black border-[#D4AF37]" : "bg-zinc-950 border-zinc-700 text-zinc-400"}`}>150+ — 10% OFF</span>
            <span className={`text-xs font-bold px-3 py-2 rounded border ${calc.pct === 15 ? "bg-green-600 text-white border-green-600" : "bg-zinc-950 border-zinc-700 text-zinc-400"}`}>249+ — 15% OFF</span>
          </div>
          <p className="text-center text-xs text-zinc-500 mt-2">Applies to $ / € / £ — same buying amount, same discount.</p>
          <div className="grid sm:grid-cols-3 gap-3 mt-5">
            <label className="block">
              <span className="text-xs text-zinc-400 tracking-wider">PRODUCT 1</span>
              <select value={prod1Slug} onChange={(e) => setProd1Slug(e.target.value)} className="mt-1 w-full bg-zinc-950 border border-zinc-700 text-white text-sm rounded px-3 py-2.5 outline-none">
                {allProducts.map((p: any) => (<option key={p.slug} value={p.slug}>{p.name} — ${p.price}</option>))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs text-zinc-400 tracking-wider">PRODUCT 2</span>
              <select value={prod2Slug} onChange={(e) => setProd2Slug(e.target.value)} className="mt-1 w-full bg-zinc-950 border border-zinc-700 text-white text-sm rounded px-3 py-2.5 outline-none">
                {allProducts.map((p: any) => (<option key={p.slug} value={p.slug}>{p.name} — ${p.price}</option>))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs text-zinc-400 tracking-wider">DISCOUNT % (AUTO - Tier se)</span>
              <input type="number" value={calc.pct} readOnly className="mt-1 w-full bg-zinc-800 border border-zinc-700 text-[#D4AF37] font-bold text-sm rounded px-3 py-2.5 outline-none cursor-not-allowed" />
            </label>
          </div>
          {calc.sameProduct && (<p className="text-center text-xs text-amber-400 mt-3">2 alag products select karo — Combo hamesha 2 alag products ka hota hai.</p>)}
          {calc.nextTierAt && !calc.sameProduct && (<p className="text-center text-xs text-amber-400 mt-3">Add ${calc.needMore.toFixed(2)} more to unlock {calc.nextTierPct}% OFF — Tier {calc.nextTierAt}+</p>)}
          {calc.pct === 15 && !calc.sameProduct && (<p className="text-center text-xs text-green-400 mt-3">Best Tier Unlocked — 15% OFF on 249+</p>)}
          <div className="mt-5 bg-zinc-950 border border-zinc-800 rounded p-4 text-sm space-y-2">
            <p className="flex justify-between"><span className="text-zinc-300">{calc.p1?.name} (Actual Price)</span><span className="text-white font-bold">${calc.price1.toFixed(2)}</span></p>
            <p className="flex justify-between"><span className="text-zinc-300">{calc.p2?.name} (Actual Price)</span><span className="text-white font-bold">${calc.price2.toFixed(2)}</span></p>
            <p className="flex justify-between border-t border-zinc-800 pt-2"><span className="text-zinc-400">Total (Separately)</span><span className="text-zinc-400 line-through">${calc.total.toFixed(2)}</span></p>
            <p className="flex justify-between"><span className="text-zinc-400">Discount ({calc.pct}%) — Auto Tier</span><span className="text-green-400 font-bold">- ${calc.discountAmt.toFixed(2)}</span></p>
            <p className="flex justify-between border-t border-zinc-800 pt-2"><span className="text-white font-bold">Combo Price</span><span className="text-[#D4AF37] font-bold text-lg">${calc.comboPrice.toFixed(2)}</span></p>
            <p className="flex justify-between"><span className="text-white font-bold">You Save</span><span className="text-green-400 font-bold">Save ${calc.save.toFixed(2)}</span></p>
          </div>
          <p className="text-center text-xs text-zinc-500 mt-3">Formula: (Product 1 Price + Product 2 Price) - Auto Tier Discount % = Combo Price • 150+ = 10% • 249+ = 15%</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-10">
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 sm:p-5">
          <h2 className="text-center text-sm font-bold tracking-widest text-[#D4AF37]">1 PIECE vs 2 PIECE COMBO — HOW MUCH DO YOU SAVE?</h2>
          <p className="text-center text-xs text-zinc-400 mt-2">Buying separately costs more — buying as a combo costs less. See the table below.</p>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead><tr className="text-zinc-400 border-b border-zinc-800"><th className="py-2 pr-3">Combo</th><th className="py-2 pr-3">1 + 1 Separately (Old)</th><th className="py-2 pr-3">Combo Price</th><th className="py-2">You Save</th></tr></thead>
              <tbody>{combos.map((c) => (<tr key={c.title} className="border-b border-zinc-800 last:border-0"><td className="py-3 pr-3 font-bold text-white">{c.title}</td><td className="py-3 pr-3 text-zinc-400 line-through">${c.oldPrice}</td><td className="py-3 pr-3 text-[#D4AF37] font-bold">${c.price}</td><td className="py-3 text-green-400 font-bold">Save ${c.oldPrice - c.price}</td></tr>))}</tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-6 text-center"><p className="text-xs text-zinc-500 leading-relaxed">Handcrafted leather bags • Handcrafted leather wallets • Vegetable-tanned belts • Custom leather design • Sample before bulk • Leather care guide</p></div>
    </main>
  );
}