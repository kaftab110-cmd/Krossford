import "./globals.css";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatbot from "@/components/AIChatbot";
import SiteShell from "@/lib/providers";

const headingFont = Cormorant_Garamond({
  weight: ["500", "600"],
  display: "swap",
  variable: "--font-heading",
  subsets: ["latin"],
});

const bodyFont = Inter({
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://www.krossford.com"),
  title: "Krossford - Handcrafted Full-Grain Leather Goods | Wallets, Bags, Jackets",
  description: "Krossford - Handcrafted full-grain leather goods. Wallets, bags, belts, jackets, gloves and custom made on demand leather products.",
};

// SOCIAL BAR - RIGHT SIDE VERTICAL FIXED - OFFICIAL COLOURS - 2026-12-09
// 【entity-WhatsApp¦canonical_name=WhatsApp】 isme NAHI hai - 【entity-WhatsApp¦canonical_name=WhatsApp】 pehle se AIChatbot me bottom-right me hai, duplicate nahi karna.
const SOCIAL_BAR = [
  { name: "Facebook", href: "https://www.facebook.com/krossfordenterprises/", label: "f", style: { background: "#1877F2" } },
  { name: "Instagram", href: "https://www.instagram.com/krossford.enterprises/", label: "◎", style: { background: "linear-gradient(45deg,#F58529,#DD2A7B,#8134AF,#515BD4)" } },
  { name: "Pinterest", href: "https://www.pinterest.com/krossfordenterprises/", label: "P", style: { background: "#E60023" } },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/krossford-enterprises/", label: "in", style: { background: "#0A66C2" } },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable} overflow-x-clip`}>
      <body
        className="bg-[#F5F1E8] text-[#14110D] min-h-screen w-full min-w-0 overflow-x-clip antialiased flex flex-col selection:bg-[#C9A96A] selection:text-[#14110D]"
        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
      >
        <SiteShell>
          <div className="w-full min-w-0 overflow-x-clip flex-1 flex flex-col">
            <Navbar />
            <div className="w-full min-w-0 overflow-x-clip flex-1">{children}</div>
          </div>
          <Footer />
          {/* RIGHT SIDE VERTICAL SOCIAL BAR - Middle right, fixed, official colours */}
          <div className="fixed right-1.5 sm:right-2 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2">
            {SOCIAL_BAR.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name} className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-white text- sm:text-xs font-bold shadow-md shrink-0" style={s.style}>
                {s.label}
              </a>
            ))}
          </div>
          <AIChatbot />
        </SiteShell>
      </body>
    </html>
  );
}