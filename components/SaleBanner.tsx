"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
// SALE BANNER - HOME PAGE KE LIYE
// Rule: Jab Sale page LIVE hoga, tabhi ye banner dikhega. Jab COMING SOON hoga, banner khud chhup jayega
// FIX 1: Courier company ka naam nahi - sirf "fastest delivery" hai
// FIX 2: Galat photo fallback nahi - Duffle fail ho to Wallet nahi dikhega, photo chhup jayegi aur gradient + text rahega
// FIX 3: Tooti hui classes min-h- / md:min-h- fix ki - mobile pe image kat rahi thi
export default function SaleBanner() {
  const [live, setLive] = useState<boolean | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  useEffect(() => {
    fetch("/api/site-settings", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setLive(d.sale_live === true || d.sale_live === "true"))
      .catch(() => setLive(false));
  }, []);
  if (live !== true) return null;
  return (
    <section className="mx-auto max-w-7xl w-full min-w-0 px-4 sm:px-6 py-6 overflow-hidden">
      <div className="relative overflow-hidden rounded-xl border border-red-500/40 bg-zinc-950">
        <div className="grid grid-cols-1 md:grid-cols-2 min-w-0">
          <div className="p-5 sm:p-8 flex flex-col justify-center min-w-0">
            <p className="text-xs tracking-[0.25em] uppercase text-red-400 font-bold break-words">Limited Time Sale</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 leading-tight break-words">Sale Is Live.<br />Premium Leather, Better Price.</h2>
            <p className="text-sm text-zinc-400 mt-3 leading-relaxed break-words">Handcrafted full-grain leather pieces at special sale prices. Made to order. Ships via fastest delivery.</p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-5">
              <Link href="/sale" className="w-full sm:w-auto text-center bg-red-500 text-white px-6 py-3 rounded-md text-xs font-bold uppercase tracking-widest hover:bg-red-600 break-words">View Sale →</Link>
              <Link href="/shop" className="w-full sm:w-auto text-center border border-zinc-600 text-white px-6 py-3 rounded-md text-xs font-bold uppercase tracking-widest hover:border-red-400 hover:text-red-400 break-words">Shop Collection</Link>
            </div>
            <p className="text-xs text-zinc-500 mt-4 break-words">Sale prices for a limited time only.</p>
          </div>
          <div className="relative min-h- md:min-h- w-full min-w-0 bg-zinc-900 flex items-center justify-center overflow-hidden">
            {!imgFailed ? (
              <img src="/images/leather-duffle-bag.jpg" alt="Krossford Sale - Premium Leather" className="absolute inset-0 w-full h-full object-cover" onError={() => setImgFailed(true)} />
            ) : (
              <p className="relative z-10 text-[#D4AF37] text-sm font-bold uppercase tracking-widest px-6 text-center">Premium Leather • Sale Live</p>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/20 to-transparent" />
            <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest whitespace-nowrap">Sale Live</span>
          </div>
        </div>
      </div>
    </section>
  );
}