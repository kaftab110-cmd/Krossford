"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

// REGION / LANGUAGE / PRICE - BASE - LOCKED RULES
// 1. Base price hamesha USD me hai (shop.ts me $25, $49...). Ye file price ko CONVERT karke dikhati hai, shop.ts ki price kabhi nahi badalti.
// 2. Rates yahan FIXED hain - live API baad me lagegi. Abhi ke liye approx rates hain, checkout se pehle verify kar lena.
// 3. Language abhi sirf UI labels ke liye hai - product naam/description English hi rahenge taake SEO na toote.

export type RegionCode = "US" | "UK" | "EU" | "PK" | "AE" | "CA" | "AU";
export type LangCode = "en" | "ur";

type Region = { code: RegionCode; label: string; flag: string; currency: string; symbol: string; rate: number; locale: string };
export const REGIONS: Region[] = [
  { code: "US", label: "United States", flag: "US", currency: "USD", symbol: "$", rate: 1, locale: "en-US" },
  { code: "UK", label: "United Kingdom", flag: "UK", currency: "GBP", symbol: "£", rate: 0.79, locale: "en-GB" },
  { code: "EU", label: "Europe", flag: "EU", currency: "EUR", symbol: "€", rate: 0.92, locale: "de-DE" },
  { code: "PK", label: "Pakistan", flag: "PK", currency: "PKR", symbol: "Rs ", rate: 278, locale: "en-PK" },
  { code: "AE", label: "UAE", flag: "AE", currency: "AED", symbol: "AED ", rate: 3.67, locale: "en-AE" },
  { code: "CA", label: "Canada", flag: "CA", currency: "CAD", symbol: "C$ ", rate: 1.36, locale: "en-CA" },
  { code: "AU", label: "Australia", flag: "AU", currency: "AUD", symbol: "A$ ", rate: 1.52, locale: "en-AU" },
];

export const LABELS: Record<LangCode, Record<string, string>> = {
  en: { shop: "Shop", viewProduct: "View Product", wishlist: "Wishlist", cart: "Cart", search: "Search products", forHer: "For Her" },
  ur: { shop: "Shop", viewProduct: "Product Dekhen", wishlist: "Wishlist", cart: "Cart", search: "Products search karen", forHer: "For Her" },
};

type Ctx = { region: Region; setRegion: (r: Region) => void; lang: LangCode; setLang: (l: LangCode) => void; formatPrice: (usd: number) => string; t: (k: string) => string };
const RegionCtx = createContext<Ctx | null>(null);

export function RegionProvider({ children }: { children: ReactNode }) {
  const [region, setRegionState] = useState<Region>(REGIONS[0]);
  const [lang, setLangState] = useState<LangCode>("en");
  useEffect(() => {
    try {
      const savedR = localStorage.getItem("krossford_region");
      const savedL = localStorage.getItem("krossford_lang");
      if (savedR) { const f = REGIONS.find((r) => r.code === savedR); if (f) setRegionState(f); }
      if (savedL === "ur" || savedL === "en") setLangState(savedL);
    } catch {}
  }, []);
  const setRegion = (r: Region) => { setRegionState(r); try { localStorage.setItem("krossford_region", r.code); } catch {} };
  const setLang = (l: LangCode) => { setLangState(l); try { localStorage.setItem("krossford_lang", l); } catch {} };
  const formatPrice = (usd: number) => {
    const v = usd * region.rate;
    if (region.currency === "PKR") return `${region.symbol}${Math.round(v).toLocaleString("en-PK")}`;
    return `${region.symbol}${v.toFixed(2)}`;
  };
  const t = (k: string) => LABELS[lang][k] || LABELS.en[k] || k;
  return <RegionCtx.Provider value={{ region, setRegion, lang, setLang, formatPrice, t }}>{children}</RegionCtx.Provider>;
}
export function useRegion() { const c = useContext(RegionCtx); if (!c) return { region: REGIONS[0], setRegion: () => {}, lang: "en" as LangCode, setLang: () => {}, formatPrice: (usd: number) => `$${usd.toFixed(2)}`, t: (k: string) => k }; return c; }

// Navbar ke upar wali patli bar - Region + Language selector. Luxury theme same.
export function RegionBar() {
  const { region, setRegion, lang, setLang } = useRegion();
  return (
    <div className="w-full bg-[#14110D] text-[#F5F1E8]">
      <div className="mx-auto max-w-[1200px] px-3 sm:px-6 py-2 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-[11px] tracking-widest uppercase">
        <span className="hidden sm:block opacity-80">Worldwide Delivery • Custom Made On Demand</span>
        <div className="flex items-center gap-2">
          <label className="opacity-80">Region:</label>
          <select suppressHydrationWarning value={region.code} onChange={(e) => { const f = REGIONS.find((r) => r.code === e.target.value); if (f) setRegion(f); }} className="bg-[#14110D] text-[#F5F1E8] border border-[#C9A96A]/40 rounded-[2px] px-2 py-1 text-[11px] uppercase cursor-pointer outline-none">
            {REGIONS.map((r) => (<option key={r.code} value={r.code}>{r.flag} - {r.currency}</option>))}
          </select>
          <span className="opacity-40">|</span>
          <label className="opacity-80">Language:</label>
          <select suppressHydrationWarning value={lang} onChange={(e) => setLang(e.target.value as LangCode)} className="bg-[#14110D] text-[#F5F1E8] border border-[#C9A96A]/40 rounded-[2px] px-2 py-1 text-[11px] uppercase cursor-pointer outline-none">
            <option value="en">English</option>
            <option value="ur">Urdu (Roman)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
