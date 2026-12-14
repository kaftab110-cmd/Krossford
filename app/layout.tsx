import "./globals.css";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatbot from "@/components/AIChatbot";
import SiteShell from "@/lib/providers";
const headingFont = Cormorant_Garamond({ weight: ["500", "600"], display: "swap", variable: "--font-brand", subsets: ["latin"] });
const bodyFont = Inter({ weight: ["400", "500", "600"], display: "swap", variable: "--font-sans", subsets: ["latin"] });
export const metadata = { metadataBase: new URL("https://www.krossford.com"), title: "Krossford - Handcrafted Full-Grain Leather Goods | Wallets, Bags, Jackets", description: "Krossford - Handcrafted full-grain leather goods. Wallets, bags, belts, jackets, gloves and custom made on demand leather products." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${headingFont.variable} ${bodyFont.variable} overflow-x-clip`}>
      <body suppressHydrationWarning className="bg-[#000000] text-[#F7F3EA] min-h-screen w-full min-w-0 overflow-x-clip antialiased flex flex-col selection:bg-[#D4C29A] selection:text-[#000000]" style={{ fontFamily: "var(--font-sans), 【entity-Inter¦canonical_name=Inter】, sans-serif" }}>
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