export interface LegalPage {
  title: string;
  slug: string;
  href: string;
  shortDescription: string;
}

// CANONICAL LEGAL PAGES ONLY - 2026-12-09 FIX
// Rule: slug === href ka aakhri hissa hona chahiye. Agar slug "shipping" hai to href "/shipping" hoga, "/shipping-policy" nahi.
// Is se pehle Shipping ka slug "shipping" tha lekin href "/shipping-policy" tha - isi liye 2 folders bane hue the aur live pe confusion thi.
// FIX December 9, 2026 - Privacy ka canonical route "/privacy-policy" hi rakha hai, kyunki asal folder app/privacy-policy hai, app/privacy hai hi nahi. Folder ka naam badalne se 404 aayega, isliye legal.ts ko folder se match kiya hai.

export const legalPages: LegalPage[] = [
  {
    title: "Terms & Conditions",
    slug: "terms",
    href: "/terms",
    shortDescription: "The terms governing use of the KROSSFORD website and services for retail customers and wholesale buyers.",
  },
  {
    title: "Privacy Policy",
    slug: "privacy-policy",
    href: "/privacy-policy",
    shortDescription: "How we collect, use, and protect personal information.",
  },
  {
    title: "Shipping Policy",
    slug: "shipping",
    href: "/shipping",
    shortDescription: "Shipping methods, delivery estimates, costs, and destination restrictions for retail and wholesale.",
  },
  {
    title: "Returns & Refunds",
    slug: "returns",
    href: "/returns",
    shortDescription: "Information about return requests, refunds, and product issues for retail and wholesale orders.",
  },
  {
    title: "Impressum",
    slug: "impressum",
    href: "/impressum",
    shortDescription: "Business information and legal notices.",
  },
];

// LEGAL_PAGES alias - taake purani files jo LEGAL_PAGES use karti hain wo bhi chalen
export const LEGAL_PAGES = legalPages;

function normalizeSlug(slug: string): string {
  if (slug === "shipping-policy") return "shipping";
  if (slug === "returns-and-refunds") return "returns";
  if (slug === "privacy") return "privacy-policy";
  if (slug === "terms-of-service" || slug === "terms-and-conditions") return "terms";
  if (slug === "store-policy") return "terms";
  return slug;
}

export function getLegalPage(slug: string): LegalPage | undefined {
  return legalPages.find((page) => page.slug === normalizeSlug(slug));
}

export function getLegalPages(): LegalPage[] {
  return legalPages;
}

export function getLegalPageBySlug(slug: string): LegalPage | undefined {
  return getLegalPage(slug);
}

export function getOtherLegalPages(currentSlug: string): LegalPage[] {
  const current = normalizeSlug(currentSlug);
  return legalPages.filter((page) => page.slug !== current);
}