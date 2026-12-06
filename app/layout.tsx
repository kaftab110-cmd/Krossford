import "./globals.css";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatbot from "@/components/AIChatbot";

// KROSSFORD HEADING FONT - ONLY Headings / Brand ke liye - Body pe kabhi nahi
const headingFont = Cormorant_Garamond({
  weight: ["500", "600"],
  display: "swap",
  variable: "--font-heading",
  subsets: ["latin"],
});

// BODY FONT - Body / Buttons / Cards / Sab text ke liye
const bodyFont = Inter({
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://www.krossford.com"),
  title: "Krossford - Handcrafted Full-Grain Leather Goods | Wallets, Bags, Jackets",
  description: "Krossford - Handcrafted full-grain leather goods. Wallets, bags, belts, jackets, gloves and custom made on demand leather products. Handcrafted - Vegetable-tanned - Sample before bulk. Ships worldwide with full tracking.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.krossford.com",
    siteName: "KROSSFORD",
    title: "Krossford - Handcrafted Full-Grain Leather Goods | Wallets, Bags, Jackets",
    description: "Krossford - Handcrafted full-grain leather goods. Wallets, bags, belts, jackets, gloves and custom made on demand leather products. Handcrafted - Vegetable-tanned - Sample before bulk. Ships worldwide with full tracking.",
    images: [
      {
        url: "/images/leather-duffle-bag.jpg",
        width: 1200,
        height: 630,
        alt: "Krossford Handcrafted Full-Grain Leather Duffle Bag",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Krossford - Handcrafted Full-Grain Leather Goods | Wallets, Bags, Jackets",
    description: "Krossford - Handcrafted full-grain leather goods. Wallets, bags, belts, jackets, gloves and custom made on demand leather products. Handcrafted - Vegetable-tanned - Sample before bulk. Ships worldwide with full tracking.",
    images: ["/images/leather-duffle-bag.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable} overflow-x-clip`}>
      <body
        className="bg-[#F5F1E8] text-[#14110D] min-h-screen w-full min-w-0 overflow-x-clip antialiased flex flex-col selection:bg-[#C9A96A] selection:text-[#14110D]"
        style={{ fontFamily: "var(--font-sans), Inter, sans-serif" }}
      >
        <div className="w-full min-w-0 overflow-x-clip flex-1 flex flex-col">
          <Navbar />
          <div className="w-full min-w-0 overflow-x-clip flex-1">
            {children}
          </div>
        </div>
        <Footer />
        <AIChatbot />
      </body>
    </html>
  );
}
