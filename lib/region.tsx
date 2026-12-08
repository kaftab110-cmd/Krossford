"use client";
import { createContext, useContext, useEffect, useState, useRef, ReactNode } from "react";

// REGION / LANGUAGE - DONO JURE HUE - LOCKED RULES
// 1. Base price hamesha USD me hai (shop.ts me $25, $49...). Ye file price ko CONVERT karke dikhati hai, shop.ts ki price kabhi nahi badalti.
// 2. Rates yahan FIXED hain - live API baad me lagegi. Abhi ke liye approx rates hain, checkout se pehle verify kar lena.
// 3. DONO JURE HUE - DONO TARAF SE:
//    Region badlo -> Language khud badlegi. US->English, UK->English, EU->Deutsch, AE->Arabic, CA->English, AU->English
//    Language badlo -> Region khud badlega. Deutsch/Espanol/Italiano->EU, Arabic->AE, Francais->EU (CA me ho to CA hi rahega), English->Region same rahega
// 4. SYNC: pehle proxy.ts wali cookie, phir localStorage, phir browser auto-detect.
// 5. Pakistan region + Urdu (Roman) NAHI hai - sirf US, UK, EU, AE, CA, AU hain.

export type RegionCode = "US" | "UK" | "EU" | "AE" | "CA" | "AU";
export type LangCode = "en" | "de" | "fr" | "es" | "it" | "ar";

type Region = { code: RegionCode; label: string; flag: string; currency: string; symbol: string; rate: number; locale: string; defaultLang: LangCode; langs: LangCode[] };
export const REGIONS: Region[] = [
  { code: "US", label: "United States", flag: "US", currency: "USD", symbol: "$", rate: 1, locale: "en-US", defaultLang: "en", langs: ["en"] },
  { code: "UK", label: "United Kingdom", flag: "UK", currency: "GBP", symbol: "£", rate: 0.79, locale: "en-GB", defaultLang: "en", langs: ["en"] },
  { code: "EU", label: "Europe", flag: "EU", currency: "EUR", symbol: "€", rate: 0.92, locale: "de-DE", defaultLang: "de", langs: ["en", "de", "fr", "es", "it"] },
  { code: "AE", label: "UAE", flag: "AE", currency: "AED", symbol: "AED ", rate: 3.67, locale: "en-AE", defaultLang: "ar", langs: ["en", "ar"] },
  { code: "CA", label: "Canada", flag: "CA", currency: "CAD", symbol: "C$ ", rate: 1.36, locale: "en-CA", defaultLang: "en", langs: ["en", "fr"] },
  { code: "AU", label: "Australia", flag: "AU", currency: "AUD", symbol: "A$ ", rate: 1.52, locale: "en-AU", defaultLang: "en", langs: ["en"] },
];

export const LANG_LABELS: Record<LangCode, string> = {
  en: "English",
  de: "Deutsch",
  fr: "Francais",
  es: "Espanol",
  it: "Italiano",
  ar: "Arabic",
};

// Language se Region ka map - Language badalne pe Region khud yahan se aayega
// English ka koi ek Region nahi - English har Region me hai, is liye English pe Region SAME rahega
export const LANG_TO_REGION: Record<Exclude<LangCode, "en">, RegionCode> = {
  de: "EU",
  fr: "EU",
  es: "EU",
  it: "EU",
  ar: "AE",
};

export const LABELS: Record<LangCode, Record<string, string>> = {
  en: { shop: "Shop", viewProduct: "View Product", wishlist: "Wishlist", cart: "Cart", search: "Search products", forHer: "For Her" },
  de: { shop: "Shop", viewProduct: "Produkt ansehen", wishlist: "Wunschliste", cart: "Warenkorb", search: "Produkte suchen", forHer: "For Her" },
  fr: { shop: "Boutique", viewProduct: "Voir le produit", wishlist: "Liste de souhaits", cart: "Panier", search: "Rechercher des produits", forHer: "For Her" },
  es: { shop: "Tienda", viewProduct: "Ver producto", wishlist: "Lista de deseos", cart: "Carrito", search: "Buscar productos", forHer: "For Her" },
  it: { shop: "Negozio", viewProduct: "Vedi prodotto", wishlist: "Lista dei desideri", cart: "Carrello", search: "Cerca prodotti", forHer: "For Her" },
  ar: { shop: "Shop", viewProduct: "View Product", wishlist: "Wishlist", cart: "Cart", search: "Search products", forHer: "For Her" },
};

function getCookie(name: string): string {
  try {
    const m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
    return m ? decodeURIComponent(m[1]) : "";
  } catch { return ""; }
}

function setCookie(name: string, value: string) {
  try { document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`; } catch {}
}

function detectRegionFromBrowser(): Region {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const langs = (navigator.languages || [navigator.language || "en"]).join(" ").toLowerCase();
    if (tz.startsWith("Asia/Dubai") || tz.startsWith("Asia/Riyadh") || tz.startsWith("Asia/Qatar") || tz.startsWith("Asia/Kuwait") || tz.startsWith("Asia/Muscat") || langs.includes("ar")) return REGIONS[3];
    if (tz.startsWith("Europe/London") || tz === "Europe/Dublin") return REGIONS[1];
    if (tz.startsWith("Europe/") || langs.includes("de") || langs.includes("fr") || langs.includes("es") || langs.includes("it")) return REGIONS[2];
    if (tz.startsWith("Australia/") || tz.startsWith("Pacific/Auckland")) return REGIONS[5];
    if (tz.startsWith("America/Toronto") || tz.startsWith("America/Vancouver") || tz.startsWith("America/Montreal")) return REGIONS[4];
    if (tz.startsWith("America/")) return REGIONS[0];
  } catch {}
  return REGIONS[0];
}

function detectLangFromBrowser(region: Region): LangCode {
  try {
    const l = (navigator.language || "en").toLowerCase().slice(0, 2) as LangCode;
    if (region.langs.includes(l)) return l;
  } catch {}
  return region.defaultLang;
}

type Ctx = { region: Region; setRegion: (r: Region) => void; lang: LangCode; setLang: (l: LangCode) => void; formatPrice: (usd: number) => string; t: (k: string) => string };
const RegionCtx = createContext<Ctx | null>(null);

export function RegionProvider({ children }: { children: ReactNode }) {
  const [region, setRegionState] = useState<Region>(REGIONS[0]);
  const [lang, setLangState] = useState<LangCode>("en");
  const [mounted, setMounted] = useState(false);
  // FIX: setLang ko hamesha LATEST Region chahiye - purana wala pakad ke galat Region pe na jaye
  const regionRef = useRef<Region>(REGIONS[0]);
  const setRegionAndRef = (r: Region) => { regionRef.current = r; setRegionState(r); };
  useEffect(() => {
    setMounted(true);
    try {
      const cookieR = getCookie("krossford_region");
      const cookieL = getCookie("krossford_lang");
      const savedR = localStorage.getItem("krossford_region");
      const savedL = localStorage.getItem("krossford_lang");
      const code = cookieR || savedR || "";
      const found = REGIONS.find((r) => r.code === code);
      if (found) {
        setRegionAndRef(found);
        const l = cookieL || savedL || "";
        // FIX: Agar saved Language us Region ki list me nahi hai (jaise EU + ar) to default Language lo - galat combo wapas nahi aayega
        if (l && (["en", "de", "fr", "es", "it", "ar"] as string[]).includes(l) && found.langs.includes(l as LangCode)) setLangState(l as LangCode);
        else setLangState(found.defaultLang);
        return;
      }
      const autoR = detectRegionFromBrowser();
      const autoL = detectLangFromBrowser(autoR);
      setRegionAndRef(autoR);
      setLangState(autoL);
      try { localStorage.setItem("krossford_region", autoR.code); localStorage.setItem("krossford_lang", autoL); setCookie("krossford_region", autoR.code); setCookie("krossford_lang", autoL); } catch {}
    } catch {}
  }, []);
  // REGION badla -> LANGUAGE khud us Region ki main language pe aa jayegi
  const setRegion = (r: Region) => {
    setRegionAndRef(r);
    const nextLang: LangCode = r.defaultLang;
    setLangState(nextLang);
    try { localStorage.setItem("krossford_region", r.code); localStorage.setItem("krossford_lang", nextLang); setCookie("krossford_region", r.code); setCookie("krossford_lang", nextLang); } catch {}
  };
  // LANGUAGE badli -> REGION khud us Language wale Region pe aa jayega
  // English -> Region SAME rahega (English har jagah hai)
  // Francais -> CA me ho to CA hi rahega, warna EU
  const setLang = (l: LangCode) => {
    if (l === "en") {
      setLangState(l);
      try { localStorage.setItem("krossford_lang", l); setCookie("krossford_lang", l); } catch {}
      return;
    }
    let targetCode: RegionCode = LANG_TO_REGION[l];
    // FIX: Latest Region se check karo - purane wale se nahi
    if (l === "fr" && regionRef.current.code === "CA") targetCode = "CA";
    const target = REGIONS.find((r) => r.code === targetCode) || regionRef.current;
    setRegionAndRef(target);
    setLangState(l);
    try { localStorage.setItem("krossford_region", target.code); localStorage.setItem("krossford_lang", l); setCookie("krossford_region", target.code); setCookie("krossford_lang", l); } catch {}
  };
  const formatPrice = (usd: number) => {
    const v = usd * region.rate;
    return `${region.symbol}${v.toFixed(2)}`;
  };
  const t = (k: string) => LABELS[lang][k] || LABELS.en[k] || k;
  return <RegionCtx.Provider value={{ region, setRegion, lang, setLang, formatPrice, t }}>{children}</RegionCtx.Provider>;
}
export function useRegion() { const c = useContext(RegionCtx); if (!c) return { region: REGIONS[0], setRegion: () => {}, lang: "en" as LangCode, setLang: () => {}, formatPrice: (usd: number) => `$${usd.toFixed(2)}`, t: (k: string) => k }; return c; }

// Navbar ke upar wali patli bar - Region + Language dono jure hue hain.
// MOBILE FIX: Mobile pe 2 line me - Region ek line, Language doosri line. Koi cutting / overlap nahi.
// Language dropdown me SAARI 6 languages dikhengi - taake Language badalte hi Region khud badal jaye.
// Example: EU me ho aur ARABIC select karo -> Region khud AE ho jayega. AE me ho aur DEUTSCH select karo -> Region khud EU ho jayega.
export function RegionBar() {
  const { region, setRegion, lang, setLang } = useRegion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  // Hydration fix: Server aur pehli Client render dono me US / English hi dikhega, saved Region sirf mount ke baad aayega
  const showRegion = mounted ? region : REGIONS[0];
  const showLang = mounted ? lang : ("en" as LangCode);
  return (
    <div className="w-full min-w-0 overflow-hidden bg-[#14110D] text-[#F5F1E8]">
      <div className="mx-auto max-w-7xl w-full min-w-0 px-3 sm:px-6 py-2 flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-between gap-1.5 sm:gap-2 text- sm:text-xs tracking-wider sm:tracking-widest uppercase">
        <span className="hidden sm:block opacity-80 truncate">Worldwide Delivery • Custom Made On Demand</span>
        <div className="flex items-center justify-between sm:justify-center gap-2 w-full sm:w-auto min-w-0">
          <label className="opacity-80 shrink-0">Region:</label>
          <select suppressHydrationWarning value={showRegion.code} onChange={(e) => { const f = REGIONS.find((r) => r.code === e.target.value); if (f) setRegion(f); }} className="bg-[#14110D] text-[#F5F1E8] border border-[#C9A96A]/40 rounded-sm px-2 py-1 text- sm:text-xs uppercase cursor-pointer outline-none min-w-0 flex-1 sm:flex-none max-w- sm:max-w-none truncate">
            {REGIONS.map((r) => (<option key={r.code} value={r.code}>{r.flag} - {r.currency}</option>))}
          </select>
        </div>
        <div className="flex items-center justify-between sm:justify-center gap-2 w-full sm:w-auto min-w-0">
          <label className="opacity-80 shrink-0">Language:</label>
          <select suppressHydrationWarning value={showLang} onChange={(e) => setLang(e.target.value as LangCode)} className="bg-[#14110D] text-[#F5F1E8] border border-[#C9A96A]/40 rounded-sm px-2 py-1 text- sm:text-xs uppercase cursor-pointer outline-none min-w-0 flex-1 sm:flex-none max-w- sm:max-w-none truncate">
            {(Object.keys(LANG_LABELS) as LangCode[]).map((l) => (<option key={l} value={l}>{LANG_LABELS[l]}</option>))}
          </select>
        </div>
      </div>
    </div>
  );
}