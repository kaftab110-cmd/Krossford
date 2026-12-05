"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { readCartItems } from "@/lib/cart";

// NAVBAR - FINAL - MENU WESE HI + BRAND LEFT CORNER
// RULE FIXED: Navbar STICKY / FIXED NAHI - header relative hai - Scroll pe upar chala jayega
// ROW 1: KROSSFORD Left Corner + Menu Right (Wese Hi)
// ROW 2: CENTER MATTER CENTER ME + SOCIAL ICONS RIGHT SIDE - WISHLIST / CART KE NEECHE
// ROW 3: Shop By Category Line
// ROW 4: COMBO / SALE / ANNOUNCEMENTS - CENTER - CAPSULE SIZE LOCKED: h-10 px-4 text-xs - Homepage wale capsule jaisa hi
// FOR HER RULE LOCKED - Wallets jaisa: FOR HER click = sirf female items khulenge
//   Women's Wallets / Women's Handbags / Women's Jackets / Women's Belts / Women's Accessories
//   Andar item click = uska Shop page khulega - View All For Her = /for-her page

const FOR_HER_ITEMS = [
  { name: "Women's Wallets", href: "/shop?category=Wallets&search=women" },
  { name: "Women's Handbags", href: "/shop?category=Handbags&search=women" },
  { name: "Women's Jackets", href: "/shop?category=Jackets&search=women" },
  { name: "Women's Belts", href: "/shop?category=Belts&search=women" },
  { name: "Women's Accessories", href: "/shop?search=women%20accessories" },
];

// CAPSULE SIZE - REFERENCE IMAGE WALA - Homepage page.tsx wala hi size
const NAV_CAPSULE = "h-10 inline-flex items-center justify-center px-4 rounded-full text-xs font-bold whitespace-nowrap";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  // FOR HER - Shuru me band, click pe khulega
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
  const cls = (h: string) => (pathname === h ? "text-[#D4AF37]" : "text-[#E8C15A] hover:text-white transition-colors");

  return (
    <header className="relative w-full bg-[#0a0a0a] border-b border-[#D4AF37]/30" style={{ overflow: "visible" }}>
      {/* DESKTOP */}
      <div className="hidden lg:block w-full mx-auto px-4 xl:px-6 pt-2.5 pb-3" style={{ overflow: "visible" }}>
        {/* ROW 1 - BRAND LEFT CORNER + MENU RIGHT WESE HI */}
        <div className="flex items-center justify-between gap-6" style={{ overflow: "visible" }}>
          <Link href="/" className="flex-none" style={{ overflow: "visible", display: "block", paddingLeft: "2px", paddingRight: "18px" }}>
            <span style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "44px", fontWeight: 900, letterSpacing: "0.06em", lineHeight: 1, margin: 0, whiteSpace: "nowrap", display: "block", color: "#D4AF37" }}>KROSSFORD</span>
            <span style={{ display: "block", height: "2px", width: "100%", background: "#D4AF37", marginTop: "6px" }} />
            <span style={{ display: "block", fontSize: "10px", letterSpacing: "0.35em", color: "#E8C15A", marginTop: "5px", whiteSpace: "nowrap", fontWeight: 700, fontFamily: "Georgia, serif" }}>PREMIUM LEATHER GOODS</span>
          </Link>
          <nav className="flex items-center justify-end gap-4 text-sm font-bold tracking-wider whitespace-nowrap">
            <Link href="/" className={pathname === "/" ? "text-[#D4AF37]" : "text-[#E8C15A] hover:text-white"}>HOME</Link>
            <Link href="/shop" className={cls("/shop")}>SHOP</Link>
            {/* FOR HER - BUTTON, LINK NAHI - CLICK = FEMALE ITEMS KHULENGE */}
            <div className="relative" style={{ overflow: "visible" }}>
              <button onClick={() => setForHerOpen((v) => !v)} className={`${pathname === "/for-her" ? "text-[#D4AF37]" : "text-[#E8C15A] hover:text-white"} flex items-center gap-1 cursor-pointer transition-colors`}>
                FOR HER <span className="text-xs">{forHerOpen ? "▲" : "▼"}</span>
              </button>
              {forHerOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-64 border border-[#D4AF37]/40 rounded-md bg-zinc-950 p-3 shadow-2xl shadow-black/60 z-[60]">
                  <p className="text-center text-[#E8C15A] font-bold text-xs tracking-widest uppercase mb-2.5">For Her — Choose Your Style</p>
                  <div className="flex flex-col gap-2">
                    {FOR_HER_ITEMS.map((item) => (
                      <Link key={item.name} href={item.href} onClick={() => setForHerOpen(false)} className="h-10 border border-[#D4AF37]/30 rounded-md bg-black hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors flex items-center justify-center px-2 text-center">
                        <span className="text-[#E8C15A] font-bold text-xs leading-snug whitespace-normal">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                  <Link href="/for-her" onClick={() => setForHerOpen(false)} className="block text-center text-[#D4AF37] text-xs font-bold uppercase tracking-widest mt-3">View All For Her →</Link>
                </div>
              )}
            </div>
            <Link href="/collections" className={cls("/collections")}>COLLECTIONS</Link>
            <Link href="/b2b" className={cls("/b2b")}>B2B WHOLESALE</Link>
            <Link href="/about" className={cls("/about")}>ABOUT</Link>
            <Link href="/contact" className={cls("/contact")}>CONTACT US</Link>
            <Link href="/wishlist" className="text-[#E8C15A] hover:text-white">WISHLIST (<span suppressHydrationWarning>{mounted ? wishlistCount : 0}</span>)</Link>
            <Link href="/cart" className="text-[#E8C15A] hover:text-white">CART (<span suppressHydrationWarning>{mounted ? cartCount : 0}</span>)</Link>
          </nav>
        </div>

        {/* ROW 2 - MATTER CENTER + SOCIAL RIGHT - WISHLIST / CART KE NEECHE */}
        <div className="flex items-center mt-2.5">
          {/* LEFT - KHALI - TAKE CENTER SACH ME CENTER RAHE */}
          <div className="flex-1" />
          {/* CENTER - MATTER - BILKUL CENTER */}
          <div className="text-center shrink-0 px-4">
            <p className="text-[#E8C15A] uppercase font-bold leading-tight" style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "30px", letterSpacing: "0.01em" }}>Leather Products &amp; Fashion Apparel</p>
            <p className="text-[#E8C15A]/90 text-xs mt-1 tracking-wide">Premium Leather Goods • Finished Products • Bulk &amp; Wholesale • Crafted Quality</p>
          </div>
          {/* RIGHT - SOCIAL ICONS - WISHLIST / CART KE NEECHE */}
          <div className="flex-1 flex justify-end">
            <div className="flex gap-2 text-[#E8C15A] text-xs">
              <a href="https://www.facebook.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 border border-[#D4AF37] bg-white/[0.04] rounded-full flex items-center justify-center shrink-0">f</a>
              <a href="https://www.instagram.com/krossford.enterprises/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 border border-[#D4AF37] bg-white/[0.04] rounded-full flex items-center justify-center shrink-0">◎</a>
              <a href="https://www.pinterest.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-8 h-8 border border-[#D4AF37] bg-white/[0.04] rounded-full flex items-center justify-center shrink-0">P</a>
              <a href="https://www.linkedin.com/in/krossford-enterprises/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 border border-[#D4AF37] bg-white/[0.04] rounded-full flex items-center justify-center shrink-0">in</a>
            </div>
          </div>
        </div>

        {/* ROW 3 - SHOP BY CATEGORY */}
        <div className="flex items-center gap-4 mt-3">
          <span className="h-px flex-1 bg-[#D4AF37]/60" />
          <span className="text-[#E8C15A] uppercase font-bold whitespace-nowrap" style={{ fontFamily: "Georgia, serif", fontSize: "15px", letterSpacing: "0.28em" }}>Shop By Category</span>
          <span className="h-px flex-1 bg-[#D4AF37]/60" />
        </div>

        {/* ROW 4 - BUTTONS CENTER - REFERENCE SIZE - h-10 px-4 text-xs */}
        <div className="flex flex-wrap justify-center gap-2.5 pt-2.5">
          <Link href="/combo-deals" className={`${NAV_CAPSULE} tracking-wider text-[#E8C15A] border border-[#D4AF37]/90 bg-[#D4AF37]/[0.08]`}>COMBO DEALS</Link>
          <Link href="/sale" className={`${NAV_CAPSULE} tracking-wider text-red-300 border border-red-500/80 bg-red-500/[0.08]`}>SALE</Link>
          <Link href="/announcements" className={`${NAV_CAPSULE} tracking-wider text-white border border-white/70 bg-white/[0.07]`}>ANNOUNCEMENTS</Link>
        </div>
      </div>

      {/* MOBILE - BRAND LEFT CORNER - SOCIAL RIGHT ME HI RAHEGA */}
      <div className="lg:hidden w-full px-3 pt-3 pb-3" style={{ overflow: "visible" }}>
        <div className="flex items-center justify-between gap-2" style={{ overflow: "visible" }}>
          <Link href="/" className="flex-none" style={{ overflow: "visible" }}>
            <span style={{ fontFamily: "Georgia, serif", fontSize: "32px", fontWeight: 900, letterSpacing: "0.06em", lineHeight: 1, whiteSpace: "nowrap", display: "block", color: "#D4AF37" }}>KROSSFORD</span>
            <span style={{ display: "block", height: "2px", width: "100%", background: "#D4AF37", marginTop: "5px" }} />
            <span style={{ display: "block", fontSize: "9px", letterSpacing: "0.3em", color: "#E8C15A", marginTop: "4px", whiteSpace: "nowrap", fontWeight: 700 }}>PREMIUM LEATHER GOODS</span>
          </Link>
          <button onClick={() => setOpen(true)} className="text-[#E8C15A] text-xs font-bold tracking-widest flex items-center gap-2 shrink-0" aria-label="Open Menu">
            <span className="w-9 h-9 flex items-center justify-center border border-[#D4AF37]/60 rounded text-lg leading-none">☰</span> MENU
          </button>
        </div>
        <div className="flex justify-start gap-2 mt-3">
          <a href="https://www.facebook.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 border border-[#D4AF37] rounded-full flex items-center justify-center text-[#E8C15A] text-xs">f</a>
          <a href="https://www.instagram.com/krossford.enterprises/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 border border-[#D4AF37] rounded-full flex items-center justify-center text-[#E8C15A] text-xs">◎</a>
          <a href="https://www.pinterest.com/krossfordenterprises/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-8 h-8 border border-[#D4AF37] rounded-full flex items-center justify-center text-[#E8C15A] text-xs">P</a>
          <a href="https://www.linkedin.com/in/krossford-enterprises/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 border border-[#D4AF37] rounded-full flex items-center justify-center text-[#E8C15A] text-xs">in</a>
        </div>
        <div className="text-center mt-3">
          <p className="text-[#E8C15A] uppercase font-bold leading-tight" style={{ fontFamily: "Georgia, serif", fontSize: "19px" }}>Leather Products &amp; Fashion Apparel</p>
          <p className="text-[#E8C15A]/90 text-xs mt-1">Premium Leather Goods • Finished Products • Bulk &amp; Wholesale • Crafted Quality</p>
        </div>
        <div className="flex items-center gap-3 mt-3">
          <span className="h-px flex-1 bg-[#D4AF37]/60" />
          <span className="text-[#E8C15A] uppercase font-bold text-xs tracking-[0.22em] whitespace-nowrap">Shop By Category</span>
          <span className="h-px flex-1 bg-[#D4AF37]/60" />
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          <Link href="/combo-deals" className={`${NAV_CAPSULE} px-2 tracking-wider text-[#E8C15A] border border-[#D4AF37]/80 bg-[#D4AF37]/[0.08]`}>COMBO DEALS</Link>
          <Link href="/sale" className={`${NAV_CAPSULE} px-2 tracking-wider text-red-300 border border-red-500/70 bg-red-500/[0.08]`}>SALE</Link>
          <Link href="/announcements" className={`${NAV_CAPSULE} px-2 tracking-wider text-white border border-white/60 bg-white/[0.07]`}>ANNOUNCEMENTS</Link>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <Link href="/wishlist" className="h-10 px-1 text-xs font-bold text-[#E8C15A] border border-[#D4AF37]/60 rounded-full flex items-center justify-center whitespace-nowrap">WISHLIST (<span suppressHydrationWarning>{mounted ? wishlistCount : 0}</span>)</Link>
          <Link href="/cart" className="h-10 px-1 text-xs font-bold text-[#E8C15A] border border-[#D4AF37]/60 rounded-full flex items-center justify-center whitespace-nowrap">CART (<span suppressHydrationWarning>{mounted ? cartCount : 0}</span>)</Link>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] flex justify-end lg:hidden">
          <div className="absolute inset-0 bg-black/80" onClick={() => setOpen(false)} />
          <div className="relative w-4/5 max-w-xs bg-zinc-950 h-full p-6 flex flex-col justify-between border-l border-zinc-800 text-white overflow-y-auto">
            <div>
              <div className="flex justify-between items-center border-b border-zinc-800 pb-4 mb-6">
                <span className="text-[#E8C15A] uppercase text-sm font-bold tracking-[0.22em]">MENU</span>
                <button onClick={() => setOpen(false)} className="text-zinc-400 hover:text-white p-2 text-lg font-bold shrink-0" aria-label="Close Menu">X</button>
              </div>
              <nav className="flex flex-col space-y-1 text-xs font-bold tracking-wider">
                <Link href="/" onClick={() => setOpen(false)} className="py-2 border-b border-zinc-900 text-[#E8C15A]">HOME</Link>
                <Link href="/shop" onClick={() => setOpen(false)} className="py-2 border-b border-zinc-900 text-[#E8C15A]">SHOP</Link>
                {/* FOR HER - MOBILE - CLICK = FEMALE ITEMS KHULENGE */}
                <button onClick={() => setForHerOpen((v) => !v)} className="py-2 border-b border-zinc-900 text-[#E8C15A] flex items-center justify-between w-full text-left cursor-pointer">
                  FOR HER <span>{forHerOpen ? "▲" : "▼"}</span>
                </button>
                {forHerOpen && (
                  <div className="border border-[#D4AF37]/40 rounded-md bg-black p-3 flex flex-col gap-2 mb-2">
                    {FOR_HER_ITEMS.map((item) => (
                      <Link key={item.name} href={item.href} onClick={() => { setForHerOpen(false); setOpen(false); }} className="h-10 border border-[#D4AF37]/30 rounded-md flex items-center justify-center px-2 text-center">
                        <span className="text-[#E8C15A] font-bold text-xs">{item.name}</span>
                      </Link>
                    ))}
                    <Link href="/for-her" onClick={() => { setForHerOpen(false); setOpen(false); }} className="block text-center text-[#D4AF37] text-xs font-bold uppercase tracking-widest mt-1">View All For Her →</Link>
                  </div>
                )}
                <Link href="/combo-deals" onClick={() => setOpen(false)} className="py-2 border-b border-zinc-900 text-[#E8C15A]">COMBO DEALS</Link>
                <Link href="/sale" onClick={() => setOpen(false)} className="py-2 border-b border-zinc-900 text-red-400">SALE</Link>
                <Link href="/announcements" onClick={() => setOpen(false)} className="py-2 border-b border-zinc-900 text-[#E8C15A]">ANNOUNCEMENTS</Link>
                <Link href="/collections" onClick={() => setOpen(false)} className="py-2 border-b border-zinc-900 text-[#E8C15A]">COLLECTIONS</Link>
                <Link href="/b2b" onClick={() => setOpen(false)} className="py-2 border-b border-zinc-900 text-[#E8C15A]">B2B WHOLESALE</Link>
                <Link href="/about" onClick={() => setOpen(false)} className="py-2 border-b border-zinc-900 text-[#E8C15A]">ABOUT</Link>
                <Link href="/contact" onClick={() => setOpen(false)} className="py-2 border-b border-zinc-900 text-[#E8C15A]">CONTACT US</Link>
                <Link href="/wishlist" onClick={() => setOpen(false)} className="py-2 border-b border-zinc-900 text-[#E8C15A]">WISHLIST (<span suppressHydrationWarning>{mounted ? wishlistCount : 0}</span>)</Link>
                <Link href="/cart" onClick={() => setOpen(false)} className="py-2 border-b border-zinc-900 text-[#E8C15A]">CART (<span suppressHydrationWarning>{mounted ? cartCount : 0}</span>)</Link>
              </nav>
            </div>
            <div className="text-xs text-zinc-500 text-center border-t border-zinc-900 pt-4">Handcrafted • Custom Made On Demand</div>
          </div>
        </div>
      )}
    </header>
  );
}