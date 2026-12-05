import "./globals.css";
import { Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatbot from "@/components/AIChatbot";

// KROSSFORD BRAND FONT - ONE VARIABLE, EVERYWHERE SAME
// Kahi bhi KROSSFORD likhna ho to: style={{ fontFamily: "var(--font-brand)" }} ya className="font-brand" use karo
// Font badalna ho to sirf yahan badlo - poori site pe khud badal jayega
const brandFont = Playfair_Display({
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-brand",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://www.krossford.com"),
  title: "Krossford - Handcrafted Full-Grain Leather Goods | Wallets, Bags, Jackets",
  description: "Krossford - Handcrafted full-grain leather goods. Wallets, bags, belts, jackets, gloves and custom made on demand leather products. Handcrafted • Vegetable-tanned • Sample before bulk. Ships worldwide with full tracking.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.krossford.com",
    siteName: "KROSSFORD",
    title: "Krossford - Handcrafted Full-Grain Leather Goods | Wallets, Bags, Jackets",
    description: "Krossford - Handcrafted full-grain leather goods. Wallets, bags, belts, jackets, gloves and custom made on demand leather products. Handcrafted • Vegetable-tanned • Sample before bulk. Ships worldwide with full tracking.",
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
    description: "Krossford - Handcrafted full-grain leather goods. Wallets, bags, belts, jackets, gloves and custom made on demand leather products. Handcrafted • Vegetable-tanned • Sample before bulk. Ships worldwide with full tracking.",
    images: ["/images/leather-duffle-bag.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${brandFont.variable} overflow-x-clip`}>
      <body
        className="bg-black text-white min-h-screen w-full min-w-0 overflow-x-clip antialiased flex flex-col selection:bg-[#D4AF37] selection:text-black"
        style={{ fontFamily: "var(--font-brand), 'Playfair Display', Georgia, serif" }}
      >
        <div className="w-full min-w-0 overflow-x-clip flex-1 flex flex-col">
          <Navbar />
          {/* FIXED: pt- wali tooti line hata di - Navbar sticky hai, isliye upar extra padding nahi chahiye. Ab page Navbar ke neeche se seedha shuru hoga. */}
          <div className="w-full min-w-0 overflow-x-clip flex-1">
            {children}
          </div>
        </div>
        <Footer />
        {/* SINGLE SOURCE: WhatsApp + AI Chatbot SIRF yahan se aayega. page.tsx se dobara mat lagana, warna double ho jayega. */}
        <AIChatbot />
      </body>
    </html>
  );
}