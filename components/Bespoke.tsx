import Link from "next/link";
import SafeImage from "./SafeImage";

const features = [
  "Private Design Consultation",
  "Premium Full-Grain Leather",
  "Handcrafted by Master Artisans",
  "Lifetime Craftsmanship Promise",
];

const images = [
  {
    src: "/images/bespoke-1.jpg",
    alt: "Krossford Bespoke Leather Consultation",
  },
  {
    src: "/images/bespoke-2.jpg",
    alt: "Krossford Leather Artisan",
  },
  {
    src: "/images/bespoke-3.jpg",
    alt: "Luxury Leather Workshop",
  },
  {
    src: "/images/bespoke-4.jpg",
    alt: "Master Leather Craftsman",
  },
];

// Hides - Only for material selection - Not for sale
// LOCKED - Horse REMOVED - Horse hide raw material not available in Pakistan
// Now only 5 hides - Cow / Buffalo / Sheep / Goat / Camel
const hides = ["Cow", "Buffalo", "Sheep", "Goat", "Camel"];
const colours = ["Brown", "Black", "Tan", "Natural"];

export default function Bespoke() {
  return (
    <section
      id="bespoke"
      aria-labelledby="bespoke-title"
      className="bg-zinc-950 py-24 text-white"
    >
      <div className="mx-auto grid max-w-7xl items-center justify-center gap-16 px-6 lg:grid-cols-2">
        <div className="flex flex-col items-center text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-yellow-500">
            Bespoke Luxury
          </span>

          <h2
            id="bespoke-title"
            className="mt-5 text-4xl font-bold leading-tight lg:text-5xl"
          >
            Crafted Exclusively For You
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">
            Every bespoke Krossford creation begins with a private consultation.
            Select your preferred leather, colour, stitching, hardware,
            dimensions and personal monogram to create a piece made exclusively
            for you.
          </p>

          <ul className="mt-10 space-y-4">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-center justify-center gap-3 text-zinc-200"
              >
                <span className="text-xl text-yellow-500">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 w-full max-w-xl space-y-4">
            <div>
              <p className="text-sm tracking-widest uppercase text-zinc-400 mb-2">Choose Your Hide — Material Selection Only</p>
              <div className="flex flex-wrap justify-center gap-2">
                {hides.map((h) => (
                  <span key={h} style={{ fontSize: "12px" }} className="border border-yellow-500/40 text-yellow-500 font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">{h}</span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm tracking-widest uppercase text-zinc-400 mb-2">Choose Your Colour</p>
              <div className="flex flex-wrap justify-center gap-2">
                {colours.map((c) => (
                  <span key={c} style={{ fontSize: "12px" }} className="border border-zinc-700 text-zinc-200 font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">{c}</span>
                ))}
              </div>
            </div>
            <p style={{ fontSize: "12px" }} className="text-zinc-500 leading-relaxed">
              Hides are not sold separately. Hide selection leads to custom manufacturing for your demand. Hide type is confirmed in writing before production.
            </p>
          </div>

          <Link
            href="/bespoke"
            className="mt-10 inline-flex rounded-lg bg-yellow-500 px-7 py-4 font-semibold text-black transition duration-300 hover:bg-yellow-400"
          >
            Book Private Consultation
          </Link>
          <p style={{ fontSize: "12px" }} className="mt-3 text-zinc-500 tracking-widest uppercase">
            Made To Order • Sample Before Bulk • Retail 12-17 Working Days • Bulk 30-45 Days After Sample Approval
          </p>
        </div>

        <div className="mx-auto grid w-full gap-5 grid-cols-2" style={{ maxWidth: "480px" }}>
          {images.map((image) => (
            <div
              key={image.src}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-yellow-500/20"
            >
              <SafeImage
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 240px"
                className="object-cover transition duration-700 group-hover:scale-105"
                fallbackClassName="flex h-full w-full items-center justify-center bg-zinc-800 text-sm text-zinc-400"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}