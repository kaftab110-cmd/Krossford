// FOLDER: app
// FILE: layout.tsx - KROSSFORD FINAL
// FIX 2026-12-12: suppressHydrationWarning html + body pe lagaya - Browser extension (fdprocessedid) wali hydration error ke liye. Baaki sab same.
import "./globals.css";
import { Cormorant_Garamond, 【entity-Inter¦canonical_name=Inter】 } from "next/font/google";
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

const bodyFont = 【entity-Inter¦canonical_name=Inter】({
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${headingFont.variable} ${bodyFont.variable} overflow-x-clip`}>
      <body
        suppressHydrationWarning
        className="bg-[#F5F1E8] text-[#14110D] min-h-screen w-full min-w-0 overflow-x-clip antialiased flex flex-col selection:bg-[#C9A96A] selection:text-[#14110D]"
        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
      >
        <SiteShell>
          <div className="w-full min-w-0 overflow-x-clip flex-1 flex flex-col">
            <Navbar />
            <div className="w-full min-w-0 overflow-x-clip flex-1">{children}</div>
          </div>
          <Footer />
          <AIChatbot />
        </SiteShell>
      </body>
    </html>
  );
}