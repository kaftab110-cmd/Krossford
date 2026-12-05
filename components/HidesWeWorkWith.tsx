"use client";
import Link from "next/link";

export default function HidesWeWorkWith() {
  const hides = [
    {
      no: "1.",
      title: "COWHIDE",
      img: "/images/leather-duffle-bag.jpg",
      bestFor: "Jackets, Bags & Belts",
      feel: "Strong & Classic Look",
    },
    {
      no: "2.",
      title: "BUFFALO LEATHER",
      img: "/images/leather-messenger-bag.jpg",
      bestFor: "Duffles, Wallets & Heavy Duty Products",
      feel: "Tough & Rugged",
    },
    {
      no: "3.",
      title: "GOATSKIN",
      img: "/images/leather-gloves.jpg",
      bestFor: "Gloves, Jackets & Soft Goods",
      feel: "Soft & Lightweight",
    },
    {
      no: "4.",
      title: "SHEEPSKIN",
      img: "/images/leather-journal.jpg",
      bestFor: "Jackets, Gloves & Luxury Soft Goods",
      feel: "Super Soft & Smooth",
    },
    {
      no: "5.",
      title: "CAMEL LEATHER - LIMITED",
      img: "/images/leather-vest.jpg",
      bestFor: "Jackets & Fashion Goods",
      feel: "Unique Texture & Durable",
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center space-y-3 mb-12">
        <span style={{ fontSize: "12px" }} className="font-mono tracking-widest text-amber-400 uppercase">Material Selection Only</span>
        <h2 className="sm:text-3xl font-serif tracking-widest uppercase" style={{ fontSize: "28px" }}>Leather Hides</h2>
        <p style={{ fontSize: "12px" }} className="text-zinc-400 tracking-widest uppercase">We don&apos;t sell raw hides. Select a hide to craft your finished product.</p>
        <p style={{ fontSize: "12px" }} className="text-zinc-400 tracking-widest uppercase">Choose Your Leather - Crafted As Per Your Requirement</p>
        <p style={{ fontSize: "12px" }} className="text-[#D4AF37] tracking-widest uppercase">Hide Type Is Confirmed In Writing Before Production • Camel Availability - Confirm Before Order</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {hides.map((hide) => (
          <div key={hide.title} className="bg-zinc-950/60 border border-zinc-800 rounded-2xl overflow-hidden hover:border-[#D4AF37] transition-colors">
            <img src={hide.img} alt={hide.title} className="w-full aspect-[4/3] object-cover" />
            <div className="space-y-3 p-6 sm:p-6">
              <h3 className="text-xl sm:text-2xl font-serif tracking-widest text-amber-400 uppercase">{hide.no} {hide.title}</h3>
              <p className="sm:text-base text-zinc-300" style={{ fontSize: "15px" }}><span className="text-zinc-500 uppercase tracking-wider" style={{ fontSize: "12px" }}>Best For:</span> {hide.bestFor}</p>
              <p className="sm:text-base text-zinc-300" style={{ fontSize: "15px" }}><span className="text-zinc-500 uppercase tracking-wider" style={{ fontSize: "12px" }}>Feel / Look:</span> {hide.feel}</p>
              <p style={{ fontSize: "12px" }} className="text-zinc-400 tracking-widest uppercase">Colours: Brown • Black • Tan • Natural</p>
              <div className="border-t border-zinc-800 pt-4">
                <p style={{ fontSize: "12px" }} className="text-center text-zinc-500 tracking-widest uppercase">Thickness &amp; Finish As Per Customer Requirement</p>
              </div>
              <Link href="/contact" className="inline-block border border-[#D4AF37] text-[#D4AF37] px-4 py-2 rounded text-xs font-bold tracking-wide hover:bg-[#D4AF37] hover:text-black">View Hide Details</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}