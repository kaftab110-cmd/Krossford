"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { readCartItems } from "@/lib/cart";

// MASTER FINAL - 8 CATEGORIES LOCKED ORDER: Leather Accessories, Belts, Wallets, Handbags, Leather Jackets, Gift Sets, Luggage & Travel, Bikers & Car Racing Gear
// FOR HER category NAHI hai - sirf tag/filter hai. FOOTWEAR kabhi nahi.
const SHOP_CATEGORIES = [
  { name: "Leather Accessories", href: "/shop?category=Leather%20Accessories" },
  { name: "Belts", href: "/shop?category=Belts" },
  { name: "Wallets", href: "/shop?category=Wallets" },
  { name: "Handbags", href: "/shop?category=Handbags" },
  { name: "Leather Jackets", href: "/shop?category=Leather%20Jackets" },
  { name: "Gift Sets", href: "/shop?category=Gift%20Sets" },
  { name: "Luggage & Travel", href: "/shop?category=Luggage%20%26%20Travel" },
  { name: "Bikers & Car Racing Gear", href: "/shop?category=Bikers%20%26%20Car%20Racing%20Gear" },
];

// FIXED - FOR HER: Sirf wo categories jo shop.ts me forHer:true rakhte hain.
// Pehle wale links galat the: /shop?category=Wallets&search=women
// "women" word kisi product ke naam/description me nahi hai, is liye wo links KHAALI khulte the.
// Ab: category=For Her + search wo word jo product ke naam me HAI (wallet / bag / card / passport / gift)
// Jackets / Belts / Accessories FOR HER me hata diye - un me koi forHer:true product hai hi nahi,
// wo links khaali khulte the, is liye dikhana dhoka hota.
const FOR_HER_ITEMS = [
  { name: "Women's Wallets", href: "/shop?category=For Her&search=wallet" },
  { name: "Women's Bags", href: "/shop?category=For Her&search=bag" },
  { name: "Women's Card Holders", href: "/shop?category=For Her&search=card" },
  { name: "Women's Travel", href: "/shop?category=For Her&search=passport" },
  { name: "Women's Gifts", href: "/shop?category=For Her&search=gift" },
];

// FACEBOOK - LOCKED: https://www.facebook.com/krossfordenterprises/
// profile.php?id=... wala link kahin nahi lagana. Neeche desktop + mobile dono me yehi link hai.
const FACEBOOK_URL = "https://www.facebook.com/krossfordenterprises/";

// MASTER FINAL - Pills: sab ek size - rounded-full h-10 px-4
const NAV_CAPSULE = "h-10 inline-flex items-center justify-center px-4 rounded-full text-xs font-normal uppercase tracking-[0.12em] whitespace-nowrap bg-[#14110D] text-[#F5F1E8] hover:bg-[#C9A96A] hover:text-[#14110D] transition-colors";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const [forHerOpen, setForHerOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateCount = () => {
      try {
        const cart = readCartItems<{ quantity?: number }>();
        setCartCount(cart.reduce((sum, item) => sum + (item.quantity || 1), 0));
      } catch { setCartCount(0); }
    };
    const updateWishlist = () => {
      try {
        const w = JSON.parse(localStorage.getItem("krossford_wishlist") || "[]");
        if (Array.isArray(w) && w.length > 0) { setWishlistCount(w.length); return; }
        const legacy = JSON.parse(localStorage.getItem("wishlist") || "[]");
        setWishlistCount(Array.isArray(legacy) ? legacy.length : 0);
      } catch { setWishlistCount(0); }
    };
    updateCount(); updateWishlist();
    window.addEventListener("cartUpdated", updateCount);
    window.addEventListener("wishlistUpdated", updateWishlist);
    window.addEventListener("storage", updateCount);
    window.addEventListener("storage", updateWishlist);
    return () => {
      window.removeEventListener("cartUpdated", updateCount);
      window.removeEventListener("wishlistUpdated", updateWishlist);
      window.removeEventListener("storage", updateCount);
      window.removeEventListener("storage", updateWishlist);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => { setOpen(false); setForHerOpen(false); }, [pathname]);
  const cls = (h: string) => (pathname === h ? "text-[#14110D]" : "text-[#14110D]/70 hover:text-[#14110D] transition-colors");

  return (
    <header className="relative w-full min-w-0 overflow-x-clip bg-[#F5F1E8] border-b border-[#C9A96A]/30">
      <div className="hidden lg:block w-full max-w- mx-auto px-6 pt-2.5 pb-3 min-w-0 overflow-x-clip">
        <div className="flex items-center justify-between gap-6 min-w-0">
          <Link href="/" className="flex-none min-w-0">
            <span style={{ fontFamily: "var(--font-heading), 'Cormorant Garamond', Georgia, serif", fontSize: "44px", fontWeight: 500, letterSpacing: "0.02em", lineHeight: 1, margin: 0, whiteSpace: "nowrap", display: "block", color: "#14110D" }}>KROSSFORD</span>
            <span style={{ display: "block", height: "1px", width: "100%", background: "#C9A96A", opacity: 0.3, marginTop: "6px" }} />
            <span style={{ display: "block", fontSize: "10px", letterSpacing: "0.35em", color: "#C9A96A", marginTop: "5px", whiteSpace: "nowrap", fontWeight: 400, fontFamily: "var(--font-sans), Inter, sans-serif" }}>PREMIUM LEATHER GOODS</span>
          </Link>
          <nav className="flex items-center justify-end gap-4 text-sm font-normal tracking-wider min-w-0 flex-wrap">
            <Link href="/" className={pathname === "/" ? "text-[#14110D]" : "text-[#14110D]/70 hover:text-[#14110D]"}>HOME</Link>
            <Link href="/shop" className={cls("/shop")}>SHOP</Link>
            <div className="relative">
              <button onClick={() => setForHerOpen((v) => !v)} className={`${pathname === "/for-her" ? "text-[#14110D]" : "text-[#14110D]/70 hover:text-[#14110D]"} flex items-center gap-1 cursor-pointer transition-colors`}>
                FOR HER <span className="text-xs">{forHerOpen ? "▲" : "▼"}</span>
              </button>
              {forHerOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-64 border border-[#E8E0D0] rounded- bg-white p-3 shadow-lg z-[60]">
                  <p className="text-center text-[#C9A96A] font-normal text-xs tracking-[0.2em] uppercase mb-2.5">For Her — Choose Your Style</p>
                  <div className="flex flex-col gap-2">
                    {FOR_HER_ITEMS.map((item) => (
                      <Link key={item.name} href={item.href} onClick={() => setForHerOpen(false)} className="h-10 border border-[#E8E0D0] rounded- bg-white hover:border-[#C9A96A] transition-colors flex items-center justify-center px-2 text-center">
                        <span className="text-[#14110D] font-normal text-xs leading-snug whitespace-normal">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                  <Link href="/shop?category=For Her" onClick={() => setForHerOpen(false)} className="block text-center text-[#C9A96A] text-xs font-normal uppercase tracking-[0.2em] mt-3">View All For Her →</Link>
                </div>
              )}
            </div>
            <Link href="/collections" className={cls("/collections")}>COLLECTIONS</Link>
            <Link href="/b2b" className={cls("/b2b")}>B2B WHOLESALE</Link>
            <Link href="/about" className={cls("/about")}>ABOUT</Link>
            <Link href="/contact" className={cls("/contact")}>CONTACT US</Link>
            <Link href="/wishlist" className="text-[#14110D]/70 hover:text-[#14110D]">WISHLIST (<span suppressHydrationWarning>{mounted ? wishlistCount : 0}</span>)</Link>
            <Link href="/cart" className="text-[#14110D]/70 hover:text-[#14110D]">CART (<span suppressHydrationWarning>{mounted ? cartCount : 0}</span>)</Link>
          </nav>
        </div>
        <div className="flex items-center mt-2.5 min-w-0">
          <div className="flex-1 min-w-0" />
          <div className="text-center shrink-0 px-4 min-w-0">
            <p className="text-[#14110D] uppercase leading-tight" style={{ fontFamily: "var(--font-heading), 'Cormorant Garamond', Georgia, serif", fontSize: "30px", fontWeight: 500, letterSpacing: "0.02em" }}>Leather Products &amp; Fashion Apparel</p>
            <p className="text-[#14110D]/70 text-xs mt-1 tracking-wide">Premium Leather Goods • Finished Products • Bulk &amp; Wholesale • Crafted Quality</p>
          </div>
          <div className="flex-1 flex justify-end min-w-0">
            <div className="flex gap-2 text-[#14110D] text-xs">
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 border border-[#C9A96A]/30 bg-white rounded-full flex items-center justify-center shrink-0">f</a>
              <a href="https://www.instagram.com/krossford.enterprises/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 border border-[#C9A96A]/30 bg-white rounded-full flex items-center justify-center shrink-0">◎</a>
              <a href="https://www.pinterest.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-8 h-8 border border-[#C9A96A]/30 bg-white rounded-full flex items-center justify-center shrink-0">P</a>
              <a href="https://www.linkedin.com/in/krossford-enterprises/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 border border-[#C9A96A]/30 bg-white rounded-full flex items-center justify-center shrink-0">in</a>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-3 min-w-0 overflow-x-clip">
          <span className="h-px flex-1 min-w-0 bg-[#C9A96A]/30" />
          <span className="text-[#14110D] uppercase font-medium whitespace-nowrap shrink-0" style={{ fontFamily: "var(--font-heading), 'Cormorant Garamond', Georgia, serif", fontSize: "15px", letterSpacing: "0.28em" }}>Shop By Category</span>
          <span className="h-px flex-1 min-w-0 bg-[#C9A96A]/30" />
        </div>
        <div className="flex flex-wrap justify-center gap-2.5 pt-2.5 min-w-0">
          {SHOP_CATEGORIES.map((c) => (
            <Link key={c.name} href={c.href} className={NAV_CAPSULE}>{c.name}</Link>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-2.5 pt-2.5 min-w-0">
          <Link href="/combo-deals" className={NAV_CAPSULE}>COMBO DEALS</Link>
          <Link href="/sale" className={NAV_CAPSULE}>SALE</Link>
          <Link href="/announcements" className={NAV_CAPSULE}>ANNOUNCEMENTS</Link>
        </div>
      </div>
      <div className="lg:hidden w-full min-w-0 overflow-x-clip px-3 pt-3 pb-3">
        <div className="flex items-center justify-between gap-2 min-w-0">
          <Link href="/" className="flex-none min-w-0">
            <span style={{ fontFamily: "var(--font-heading), 'Cormorant Garamond', Georgia, serif", fontSize: "32px", fontWeight: 500, letterSpacing: "0.02em", lineHeight: 1, whiteSpace: "nowrap", display: "block", color: "#14110D" }}>KROSSFORD</span>
            <span style={{ display: "block", height: "1px", width: "100%", background: "#C9A96A", opacity: 0.3, marginTop: "5px" }} />
            <span style={{ display: "block", fontSize: "9px", letterSpacing: "0.3em", color: "#C9A96A", marginTop: "4px", whiteSpace: "nowrap", fontWeight: 400 }}>PREMIUM LEATHER GOODS</span>
          </Link>
          <button onClick={() => setOpen(true)} className="text-[#14110D] text-xs font-normal tracking-widest flex items-center gap-2 shrink-0" aria-label="Open Menu">
            <span className="w-9 h-9 flex items-center justify-center border border-[#C9A96A]/30 rounded- text-lg leading-none">☰</span> MENU
          </button>
        </div>
        <div className="flex justify-start gap-2 mt-3">
          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 border border-[#C9A96A]/30 bg-white rounded-full flex items-center justify-center text-[#14110D] text-xs">f</a>
          <a href="https://www.instagram.com/krossford.enterprises/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 border border-[#C9A96A]/30 bg-white rounded-full flex items-center justify-center text-[#14110D] text-xs">◎</a>
          <a href="https://www.pinterest.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-8 h-8 border border-[#C9A96A]/30 bg-white rounded-full flex items-center justify-center text-[#14110D] text-xs">P</a>
          <a href="https://www.linkedin.com/in/krossford-enterprises/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 border border-[#C9A96A]/30 bg-white rounded-full flex items-center justify-center text-[#14110D] text-xs">in</a>
        </div>
        <div className="text-center mt-3 min-w-0">
          <p className="text-[#14110D] uppercase leading-tight" style={{ fontFamily: "var(--font-heading), 'Cormorant Garamond', Georgia, serif", fontSize: "19px", fontWeight: 500 }}>Leather Products &amp; Fashion Apparel</p>
          <p className="text-[#14110D]/70 text-xs mt-1">Premium Leather Goods • Finished Products • Bulk &amp; Wholesale • Crafted Quality</p>
        </div>
        <div className="flex items-center gap-3 mt-3 min-w-0 overflow-x-clip">
          <span className="h-px flex-1 min-w-0 bg-[#C9A96A]/30" />
          <span className="text-[#14110D] uppercase font-medium text-xs tracking-[0.22em] whitespace-nowrap shrink-0">Shop By Category</span>
          <span className="h-px flex-1 min-w-0 bg-[#C9A96A]/30" />
        </div>
        <div className="flex flex-wrap justify-center gap-2 mt-3 min-w-0">
          {SHOP_CATEGORIES.map((c) => (
            <Link key={c.name} href={c.href} className={NAV_CAPSULE}>{c.name}</Link>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3 min-w-0">
          <Link href="/combo-deals" className={`${NAV_CAPSULE} px-2`}>COMBO DEALS</Link>
          <Link href="/sale" className={`${NAV_CAPSULE} px-2`}>SALE</Link>
          <Link href="/announcements" className={`${NAV_CAPSULE} px-2`}>ANNOUNCEMENTS</Link>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2 min-w-0">
          <Link href="/wishlist" className="h-10 px-1 text-xs font-normal text-[#14110D] border border-[#C9A96A]/30 bg-white rounded- flex items-center justify-center whitespace-nowrap">WISHLIST (<span suppressHydrationWarning>{mounted ? wishlistCount : 0}</span>)</Link>
          <Link href="/cart" className="h-10 px-1 text-xs font-normal text-[#14110D] border border-[#C9A96A]/30 bg-white rounded- flex items-center justify-center whitespace-nowrap">CART (<span suppressHydrationWarning>{mounted ? cartCount : 0}</span>)</Link>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-[60] flex justify-end lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="relative w-4/5 max-w-xs bg-[#F5F1E8] h-full p-6 flex flex-col justify-between border-l border-[#E8E0D0] text-[#14110D] overflow-y-auto">
            <div>
              <div className="flex justify-between items-center border-b border-[#E8E0D0] pb-4 mb-6">
                <span className="text-[#14110D] uppercase text-sm font-medium tracking-[0.22em]">MENU</span>
                <button onClick={() => setOpen(false)} className="text-[#14110D]/60 hover:text-[#14110D] p-2 text-lg font-normal shrink-0" aria-label="Close Menu">X</button>
              </div>
              <nav className="flex flex-col space-y-1 text-xs font-normal tracking-wider">
                <Link href="/" onClick={() => setOpen(false)} className="py-2 border-b border-[#E8E0D0] text-[#14110D]">HOME</Link>
                <Link href="/shop" onClick={() => setOpen(false)} className="py-2 border-b border-[#E8E0D0] text-[#14110D]">SHOP</Link>
                <button onClick={() => setForHerOpen((v) => !v)} className="py-2 border-b border-[#E8E0D0] text-[#14110D] flex items-center justify-between w-full text-left cursor-pointer">
                  FOR HER <span>{forHerOpen ? "▲" : "▼"}</span>
                </button>
                {forHerOpen && (
                  <div className="border border-[#E8E0D0] rounded- bg-white p-3 flex flex-col gap-2 mb-2">
                    {FOR_HER_ITEMS.map((item) => (
                      <Link key={item.name} href={item.href} onClick={() => { setForHerOpen(false); setOpen(false); }} className="h-10 border border-[#E8E0D0] rounded- flex items-center justify-center px-2 text-center">
                        <span className="text-[#14110D] font-normal text-xs">{item.name}</span>
                      </Link>
                    ))}
                    <Link href="/shop?category=For Her" onClick={() => { setForHerOpen(false); setOpen(false); }} className="block text-center text-[#C9A96A] text-xs font-normal uppercase tracking-[0.2em] mt-1">View All For Her →</Link>
                  </div>
                )}
                <p className="py-2 text-[#14110D]/60 tracking-[0.2em]">SHOP BY CATEGORY</p>
                {SHOP_CATEGORIES.map((c) => (
                  <Link key={c.name} href={c.href} onClick={() => setOpen(false)} className="py-2 border-b border-[#E8E0D0] text-[#14110D]">{c.name.toUpperCase()}</Link>
                ))}
                <Link href="/combo-deals" onClick={() => setOpen(false)} className="py-2 border-b border-[#E8E0D0] text-[#14110D]">COMBO DEALS</Link>
                <Link href="/sale" onClick={() => setOpen(false)} className="py-2 border-b border-[#E8E0D0] text-[#14110D]">SALE</Link>
                <Link href="/announcements" onClick={() => setOpen(false)} className="py-2 border-b border-[#E8E0D0] text-[#14110D]">ANNOUNCEMENTS</Link>
                <Link href="/collections" onClick={() => setOpen(false)} className="py-2 border-b border-[#E8E0D0] text-[#14110D]">COLLECTIONS</Link>
                <Link href="/b2b" onClick={() => setOpen(false)} className="py-2 border-b border-[#E8E0D0] text-[#14110D]">B2B WHOLESALE</Link>
                <Link href="/about" onClick={() => setOpen(false)} className="py-2 border-b border-[#E8E0D0] text-[#14110D]">ABOUT</Link>
                <Link href="/contact" onClick={() => setOpen(false)} className="py-2 border-b border-[#E8E0D0] text-[#14110D]">CONTACT US</Link>
                <Link href="/wishlist" onClick={() => setOpen(false)} className="py-2 border-b border-[#E8E0D0] text-[#14110D]">WISHLIST (<span suppressHydrationWarning>{mounted ? wishlistCount : 0}</span>)</Link>
                <Link href="/cart" onClick={() => setOpen(false)} className="py-2 border-b border-[#E8E0D0] text-[#14110D]">CART (<span suppressHydrationWarning>{mounted ? cartCount : 0}</span>)</Link>
              </nav>
            </div>
            <div className="text-xs text-[#14110D]/60 text-center border-t border-[#E8E0D0] pt-4">Handcrafted • Custom Made On Demand</div>
          </div>
        </div>
      )}
    </header>
  );
}