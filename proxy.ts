import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// PROXY - SERVER-SIDE AUTO-DETECT ROBOT - LOCKED RULES
// 1. Page khulne SE PEHLE visitor ka country IP se pakda jata hai.
// 2. Country se Region + Currency + Language ka cookie lagta hai.
// 3. Agar visitor ne pehle se apni choice save ki hai (cookie hai) to usko NAHI chheda jata.
// 4. Pakistan / Urdu NAHI hai - PK IP aaye to bhi default US milega.
// 5. PINK FIX + 404 FIX pehle wale same hain - unko nahi chheda.

type RegionCode = "US" | "UK" | "EU" | "AE" | "CA" | "AU";
type LangCode = "en" | "de" | "fr" | "es" | "it" | "ar";

const REGION_LANGS: Record<RegionCode, LangCode[]> = {
  US: ["en"],
  UK: ["en"],
  EU: ["en", "de", "fr", "es", "it"],
  AE: ["en", "ar"],
  CA: ["en", "fr"],
  AU: ["en"],
};

const DEFAULT_LANG: Record<RegionCode, LangCode> = {
  US: "en",
  UK: "en",
  EU: "en",
  AE: "en",
  CA: "en",
  AU: "en",
};

function regionFromCountry(country: string): RegionCode {
  const c = (country || "").toUpperCase().trim();
  if (["AE", "SA", "QA", "KW", "OM", "BH", "JO", "LB"].includes(c)) return "AE";
  if (["GB", "UK", "IE"].includes(c)) return "UK";
  if (["CA"].includes(c)) return "CA";
  if (["AU", "NZ"].includes(c)) return "AU";
  if (["DE", "FR", "ES", "IT", "NL", "BE", "AT", "CH", "PT", "GR", "PL", "CZ", "SK", "HU", "SE", "NO", "DK", "FI", "LU", "MT", "SI", "HR", "RO", "BG", "EE", "LV", "LT"].includes(c)) return "EU";
  return "US";
}

function langFromHeader(acceptLang: string, region: RegionCode): LangCode {
  const langs = REGION_LANGS[region];
  const header = (acceptLang || "").toLowerCase();
  const parts = header.split(",").map((p) => p.split(";")[0].trim().slice(0, 2));
  for (const p of parts) {
    if ((["en", "de", "fr", "es", "it", "ar"] as string[]).includes(p) && langs.includes(p as LangCode)) return p as LangCode;
  }
  return DEFAULT_LANG[region];
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname.toLowerCase();

  // PINK FIX - purana pink link -> naya link
  if (pathname.includes("ladies-wallet-pink")) {
    return NextResponse.redirect(new URL("/product/ladies-wallet", request.url));
  }

  // 404 FIX - /products/ladies-wallet -> /product/ladies-wallet
  if (pathname === "/products/ladies-wallet") {
    return NextResponse.redirect(new URL("/product/ladies-wallet", request.url));
  }

  // Visitor ka country - pehle Vercel header, phir geo, warna US (PK NAHI)
  const country =
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    (request as any).geo?.country ||
    "US";

  const response = NextResponse.next();
  response.headers.set('x-visitor-country', country);

  // Agar visitor ki saved choice hai to usko mat chhedo
  const savedRegion = request.cookies.get("krossford_region")?.value;
  if (savedRegion && (["US", "UK", "EU", "AE", "CA", "AU"] as string[]).includes(savedRegion)) {
    return response;
  }

  // Naya visitor - country se Region + Language
  const region = regionFromCountry(country);
  const savedLang = request.cookies.get("krossford_lang")?.value as LangCode | undefined;
  const lang = savedLang && REGION_LANGS[region].includes(savedLang)
    ? savedLang
    : langFromHeader(request.headers.get("accept-language") || "", region);

  // Cookie 1 saal ke liye - dobara aayega to wahi Region / Language khulega
  const oneYear = 60 * 60 * 24 * 365;
  response.cookies.set("krossford_region", region, { path: "/", maxAge: oneYear, sameSite: "lax" });
  response.cookies.set("krossford_lang", lang, { path: "/", maxAge: oneYear, sameSite: "lax" });
  response.headers.set("x-krossford-region", region);
  response.headers.set("x-krossford-lang", lang);

  return response;
}

export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)',
};