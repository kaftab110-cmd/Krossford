"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// ===== COMBO BANNER - HOME + COMBO PAGE KE LIYE =====
// Rule: Jab Combo page LIVE hoga, tabhi ye banner dikhega
// Jab COMING SOON hoga, banner khud chhup jayega - kuch karne ki zaroorat nahi
export default function ComboBanner() {
  const [live, setLive] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/site-settings", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setLive(d.combo_live === true || d.combo_live === "true"))
      .catch(() => setLive(false));
  }, []);

  // Agar LIVE nahi hai to banner mat dikhao
  if (live !== true) return null;

  return (
    <section className="mx-auto max-w-7xl w-full min-w-0 px-4 sm:px-6 py-6 overflow-hidden">
      <div className="relative overflow-hidden rounded-xl border border-amber-400/40 bg-zinc-950">
        <div className="grid grid-cols-1 md:grid-cols-2 min-w-0">
          {/* LEFT - TEXT */}
          <div className="p-5 sm:p-8 flex flex-col justify-center min-w-0">
            <p className="text-xs tracking-[0.25em] uppercase text-amber-400 font-bold break-words">Limited Combo Deal</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 leading-tight break-words">
              Bag + Wallet.
              <br />
              Save More Together.
            </h2>
            <p className="text-sm text-zinc-400 mt-3 leading-relaxed break-words">
              Handcrafted full-grain leather combo. Made to order. Sample before bulk. Ships via fastest delivery.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-5">
              <Link href="/combo-deals" className="w-full sm:w-auto text-center bg-amber-400 text-black px-6 py-3 rounded-md text-xs font-bold uppercase tracking-widest hover:bg-amber-300 break-words">
                View Combo Deals →
              </Link>
              <Link href="/shop" className="w-full sm:w-auto text-center border border-zinc-600 text-white px-6 py-3 rounded-md text-xs font-bold uppercase tracking-widest hover:border-amber-400 hover:text-amber-400 break-words">
                Shop Collection
              </Link>
            </div>
            <p className="text-xs text-zinc-500 mt-4 break-words">Bag + Wallet • 100% Real Leather</p>
          </div>

          {/* RIGHT - IMAGE - MOBILE FIX: pehle min-h- toota hua tha, ab pakki height hai */}
          <div className="relative min-h- sm:min-h- md:min-h- w-full min-w-0 bg-black overflow-hidden">
            <img
              src="/images/wallet.jpg"
              alt="Krossford Bag + Wallet Combo"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).src = "/images/leather-duffle-bag.jpg"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/20 to-transparent" />
            <span className="absolute top-4 right-4 bg-amber-400 text-black text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest whitespace-nowrap">
              Save With Combo
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}