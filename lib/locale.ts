"use client";

import { useState, useEffect, useCallback } from "react";

/* ============================================================
   KROSSFORD — CENTRAL LOCALE SYSTEM — LOCKED
   Navbar isi system ko chalata hai.
   Baaki pages sirf isi file ko padhenge.
   localStorage keys — Navbar wali hi:
   krossford_region | krossford_currency | krossford_language
   Event: krossford-locale-changed
   ============================================================ */

export type RegionCode = "US" | "UK" | "AE" | "DE" | "FR" | "ES" | "IT";
export type LangCode = "en" | "de" | "fr" | "es" | "it" | "ar";
export type CurrencyCode = "USD" | "GBP" | "AED" | "EUR";

export type LocaleState = {
  region: RegionCode;
  currency: CurrencyCode;
  language: LangCode;
};

export const REGIONS: Record<RegionCode, { label: string; currency: CurrencyCode; defaultLang: LangCode }> = {
  US: { label: "US - USD", currency: "USD", defaultLang: "en" },
  UK: { label: "UK - GBP", currency: "GBP", defaultLang: "en" },
  AE: { label: "AE - AED", currency: "AED", defaultLang: "ar" },
  DE: { label: "DE - EUR", currency: "EUR", defaultLang: "de" },
  FR: { label: "FR - EUR", currency: "EUR", defaultLang: "fr" },
  ES: { label: "ES - EUR", currency: "EUR", defaultLang: "es" },
  IT: { label: "IT - EUR", currency: "EUR", defaultLang: "it" },
};

export const LANGS: { code: LangCode; label: string }[] = [
  { code: "en", label: "ENGLISH" },
  { code: "de", label: "DEUTSCH" },
  { code: "fr", label: "FRANCAIS" },
  { code: "es", label: "ESPANOL" },
  { code: "it", label: "ITALIANO" },
  { code: "ar", label: "ARABIC" },
];

/* Base price hamesha USD me hoga. Yahan se convert hoga. */
/* Rates approximate hain — Admin Panel se baad me badal sakte ho. */
export const CURRENCY_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  GBP: 0.79,
  AED: 3.67,
  EUR: 0.92,
};

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  USD: "$",
  GBP: "£",
  AED: "AED ",
  EUR: "€",
};

const DEFAULT_LOCALE: LocaleState = {
  region: "US",
  currency: "USD",
  language: "en",
};

function isRegion(v: string | null): v is RegionCode {
  return v === "US" || v === "UK" || v === "AE" || v === "DE" || v === "FR" || v === "ES" || v === "IT";
}

function isLang(v: string | null): v is LangCode {
  return v === "en" || v === "de" || v === "fr" || v === "es" || v === "it" || v === "ar";
}

function isCurrency(v: string | null): v is CurrencyCode {
  return v === "USD" || v === "GBP" || v === "AED" || v === "EUR";
}

/* localStorage se current locale padho — Navbar ne jo save kiya hai wahi */
export function readLocale(): LocaleState {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const regionRaw = localStorage.getItem("krossford_region");
    const currencyRaw = localStorage.getItem("krossford_currency");
    const langRaw = localStorage.getItem("krossford_language");

    const region: RegionCode = isRegion(regionRaw) ? regionRaw : DEFAULT_LOCALE.region;
    const currency: CurrencyCode = isCurrency(currencyRaw)
      ? currencyRaw
      : REGIONS[region]?.currency || DEFAULT_LOCALE.currency;
    const language: LangCode = isLang(langRaw)
      ? langRaw
      : REGIONS[region]?.defaultLang || DEFAULT_LOCALE.language;

    return { region, currency, language };
  } catch {
    return DEFAULT_LOCALE;
  }
}

/* Kahi se bhi locale badalna ho to isi function se — Navbar bhi yahi karta hai */
export function setLocale(region: RegionCode, language: LangCode) {
  if (typeof window === "undefined") return;
  try {
    const currency = REGIONS[region]?.currency || "USD";
    localStorage.setItem("krossford_region", region);
    localStorage.setItem("krossford_currency", currency);
    localStorage.setItem("krossford_language", language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    window.dispatchEvent(
      new CustomEvent("krossford-locale-changed", {
        detail: { region, currency, language },
      })
    );
  } catch {
    /* ignore */
  }
}

/* ---------- PRICE ---------- */

/* USD price lo, Region currency me convert karke number do */
export function convertPrice(usdPrice: number, currency: CurrencyCode): number {
  const rate = CURRENCY_RATES[currency] ?? 1;
  return Math.round(usdPrice * rate * 100) / 100;
}

/* USD price lo, Region currency me ready string do — $99.99 / £78.99 / AED 366.33 / €91.99 */
export function formatPrice(usdPrice: number, currency?: CurrencyCode): string {
  const cur: CurrencyCode = currency || readLocale().currency || "USD";
  const converted = convertPrice(usdPrice, cur);
  try {
    return new Intl.NumberFormat(cur === "ar" as unknown as string ? "en-US" : "en-US", {
      style: "currency",
      currency: cur,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(converted);
  } catch {
    return `${CURRENCY_SYMBOLS[cur]}${converted.toFixed(2)}`;
  }
}

/* ---------- TRANSLATION DICTIONARY ---------- */
/* Har nayi line yahan add hogi. Page me hard-coded English nahi likhna. */
/* Agar kisi language me line nahi mili to English wapas aayegi — page kabhi khaali nahi hoga. */

export const DICT: Record<LangCode, Record<string, string>> = {
  en: {
    home: "HOME",
    shop: "SHOP",
    forHer: "FOR HER",
    collections: "COLLECTIONS",
    b2b: "B2B WHOLESALE",
    about: "ABOUT",
    contact: "CONTACT US",
    wishlist: "WISHLIST",
    cart: "CART",
    addToCart: "Add to Cart",
    buyNow: "Buy Now",
    viewAll: "View All",
    shopNow: "Shop Now",
    price: "Price",
    quantity: "Quantity",
    total: "Total",
    checkout: "Checkout",
    login: "Login",
    signup: "Create B2B Account",
    sampleFirst: "Sample First, Then Bulk.",
    moq: "Minimum Order (MOQ)",
    enquire: "Enquire Now",
    sendEnquiry: "Send Enquiry",
    search: "Search",
    bestSellers: "Best Sellers",
    shopByCategory: "Shop By Category",
    customMade: "Custom Made On Demand",
    worldwideDelivery: "Worldwide Delivery",
  },
  de: {
    home: "START",
    shop: "SHOP",
    forHer: "FÜR SIE",
    collections: "KOLLEKTIONEN",
    b2b: "B2B GROSSHANDEL",
    about: "ÜBER UNS",
    contact: "KONTAKT",
    wishlist: "WUNSCHLISTE",
    cart: "WARENKORB",
    addToCart: "In Den Warenkorb",
    buyNow: "Jetzt Kaufen",
    viewAll: "Alle Ansehen",
    shopNow: "Jetzt Einkaufen",
    price: "Preis",
    quantity: "Menge",
    total: "Gesamt",
    checkout: "Kasse",
    login: "Anmelden",
    signup: "B2B Konto Erstellen",
    sampleFirst: "Erst Muster, Dann Großmenge.",
    moq: "Mindestbestellmenge (MOQ)",
    enquire: "Jetzt Anfragen",
    sendEnquiry: "Anfrage Senden",
    search: "Suchen",
    bestSellers: "Bestseller",
    shopByCategory: "Nach Kategorie Einkaufen",
    customMade: "Auf Bestellung Gefertigt",
    worldwideDelivery: "Weltweiter Versand",
  },
  fr: {
    home: "ACCUEIL",
    shop: "BOUTIQUE",
    forHer: "POUR ELLE",
    collections: "COLLECTIONS",
    b2b: "VENTE EN GROS B2B",
    about: "À PROPOS",
    contact: "CONTACT",
    wishlist: "LISTE DE SOUHAITS",
    cart: "PANIER",
    addToCart: "Ajouter Au Panier",
    buyNow: "Acheter Maintenant",
    viewAll: "Voir Tout",
    shopNow: "Acheter Maintenant",
    price: "Prix",
    quantity: "Quantité",
    total: "Total",
    checkout: "Commander",
    login: "Connexion",
    signup: "Créer Un Compte B2B",
    sampleFirst: "Échantillon D'Abord, Puis En Gros.",
    moq: "Commande Minimum (MOQ)",
    enquire: "Demander Maintenant",
    sendEnquiry: "Envoyer La Demande",
    search: "Rechercher",
    bestSellers: "Meilleures Ventes",
    shopByCategory: "Acheter Par Catégorie",
    customMade: "Fabriqué Sur Commande",
    worldwideDelivery: "Livraison Mondiale",
  },
  es: {
    home: "INICIO",
    shop: "TIENDA",
    forHer: "PARA ELLA",
    collections: "COLECCIONES",
    b2b: "MAYORISTA B2B",
    about: "NOSOTROS",
    contact: "CONTACTO",
    wishlist: "LISTA DE DESEOS",
    cart: "CESTA",
    addToCart: "Añadir A La Cesta",
    buyNow: "Comprar Ahora",
    viewAll: "Ver Todo",
    shopNow: "Comprar Ahora",
    price: "Precio",
    quantity: "Cantidad",
    total: "Total",
    checkout: "Pagar",
    login: "Iniciar Sesión",
    signup: "Crear Cuenta B2B",
    sampleFirst: "Primero Muestra, Luego Al Por Mayor.",
    moq: "Pedido Mínimo (MOQ)",
    enquire: "Consultar Ahora",
    sendEnquiry: "Enviar Consulta",
    search: "Buscar",
    bestSellers: "Más Vendidos",
    shopByCategory: "Comprar Por Categoría",
    customMade: "Hecho A Medida",
    worldwideDelivery: "Envío Mundial",
  },
  it: {
    home: "HOME",
    shop: "NEGOZIO",
    forHer: "PER LEI",
    collections: "COLLEZIONI",
    b2b: "INGROSSO B2B",
    about: "CHI SIAMO",
    contact: "CONTATTO",
    wishlist: "LISTA DEI DESIDERI",
    cart: "CARRELLO",
    addToCart: "Aggiungi Al Carrello",
    buyNow: "Acquista Ora",
    viewAll: "Vedi Tutto",
    shopNow: "Acquista Ora",
    price: "Prezzo",
    quantity: "Quantità",
    total: "Totale",
    checkout: "Checkout",
    login: "Accedi",
    signup: "Crea Account B2B",
    sampleFirst: "Prima Il Campione, Poi L'Ingrosso.",
    moq: "Ordine Minimo (MOQ)",
    enquire: "Richiedi Ora",
    sendEnquiry: "Invia Richiesta",
    search: "Cerca",
    bestSellers: "Più Venduti",
    shopByCategory: "Acquista Per Categoria",
    customMade: "Su Misura",
    worldwideDelivery: "Spedizione In Tutto Il Mondo",
  },
  ar: {
    home: "الرئيسية",
    shop: "المتجر",
    forHer: "لها",
    collections: "التشكيلات",
    b2b: "بيع بالجملة B2B",
    about: "من نحن",
    contact: "اتصل بنا",
    wishlist: "قائمة الأمنيات",
    cart: "السلة",
    addToCart: "أضف إلى السلة",
    buyNow: "اشتر الآن",
    viewAll: "عرض الكل",
    shopNow: "تسوق الآن",
    price: "السعر",
    quantity: "الكمية",
    total: "الإجمالي",
    checkout: "الدفع",
    login: "تسجيل الدخول",
    signup: "إنشاء حساب B2B",
    sampleFirst: "العينة أولاً، ثم الجملة.",
    moq: "الحد الأدنى للطلب (MOQ)",
    enquire: "استفسر الآن",
    sendEnquiry: "إرسال الاستفسار",
    search: "بحث",
    bestSellers: "الأكثر مبيعاً",
    shopByCategory: "تسوق حسب الفئة",
    customMade: "صنع حسب الطلب",
    worldwideDelivery: "توصيل عالمي",
  },
};

/* Key do, us language ki line lo — nahi mili to English */
export function translate(key: string, language?: LangCode): string {
  const lang: LangCode = language || readLocale().language || "en";
  return DICT[lang]?.[key] || DICT.en[key] || key;
}

/* ---------- HOOK — HAR PAGE ISKO USE KAREGA ---------- */

export function useKrossfordLocale() {
  const [locale, setLocaleState] = useState<LocaleState>(DEFAULT_LOCALE);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const sync = () => setLocaleState(readLocale());
    sync();
    const onEvent = () => sync();
    window.addEventListener("krossford-locale-changed", onEvent);
    window.addEventListener("storage", onEvent);
    return () => {
      window.removeEventListener("krossford-locale-changed", onEvent);
      window.removeEventListener("storage", onEvent);
    };
  }, []);

  const t = useCallback(
    (key: string) => {
      return DICT[locale.language]?.[key] || DICT.en[key] || key;
    },
    [locale.language]
  );

  const price = useCallback(
    (usdPrice: number) => formatPrice(usdPrice, locale.currency),
    [locale.currency]
  );

  const changeLocale = useCallback((region: RegionCode, language: LangCode) => {
    setLocale(region, language);
    setLocaleState({ region, currency: REGIONS[region]?.currency || "USD", language });
  }, []);

  return {
    ...locale,
    mounted,
    t,
    price,
    convertPrice: (usd: number) => convertPrice(usd, locale.currency),
    formatPrice: (usd: number) => formatPrice(usd, locale.currency),
    changeLocale,
    isRTL: locale.language === "ar",
  };
}