// FOLDER: components
// FILE: CookieBanner.tsx - KROSSFORD FINAL - NEW 2026-12-12
// Cookie consent banner - chota sa neeche wala, luxury colors me.
// Accept = cart / region / language yaad rahega. Decline = site chalegi, yaad nahi rakhega.
// Ek baar choice kar li to dobara nahi puchega - localStorage me save hota hai.
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("krossford_cookie_consent");
      if (!saved) {
        // 1 sec baad dikhao taake page pehle load ho jaye, customer ko tang na kare
        const t = setTimeout(() => setShow(true), 1000);
        return () => clearTimeout(t);
      }
    } catch {
      setShow(true);
    }
  }, []);

  const choose = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem("krossford_cookie_consent", value);
    } catch {}
    setShow(false);
  };

  if (!mounted || !show) return null;

  return (
    <div
      suppressHydrationWarning
      className="fixed bottom-0 left-0 right-0 z-[70] px-3 pb-3 sm:px-6 sm:pb-4"
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="max-w-4xl mx-auto bg-[#14110D] text-[#F5F1E8] border border-[#C9A96A]/40 rounded-md shadow-lg px-4 py-3 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <p className="flex-1 text-xs sm:text-sm leading-relaxed text-[#F5F1E8]/90">
          We use cookies to improve your shopping experience — to remember your cart, region and language.{" "}
          <Link href="/privacy-policy" className="text-[#C9A96A] underline underline-offset-2">
            Learn more
          </Link>
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            suppressHydrationWarning
            onClick={() => choose("declined")}
            className="h-10 px-4 rounded-md border border-[#F5F1E8]/30 text-xs font-normal uppercase tracking-[0.12em] hover:border-[#C9A96A] transition-colors cursor-pointer"
          >
            Decline
          </button>
          <button
            suppressHydrationWarning
            onClick={() => choose("accepted")}
            className="h-10 px-5 rounded-md bg-[#C9A96A] text-[#14110D] text-xs font-normal uppercase tracking-[0.12em] hover:bg-[#F5F1E8] transition-colors cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}