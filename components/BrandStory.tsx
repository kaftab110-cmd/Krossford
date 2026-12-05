import { brandStorySection } from "@/lib/data/homepage";
import SafeImage from "./SafeImage";
import Link from "next/link";

// OUR STORY - Locked pattern
// Left: Text + Stories | Right: Working / Craftsmanship image
// Below: Cutting / Stitching / Finishing - 3 working steps
// Data comes from lib/data/homepage, structure stays same

const workingSteps = [
  { title: "Cutting", desc: "The selected hide is hand-cut. Every piece is measured with precision before stitching begins." },
  { title: "Stitching", desc: "Needle-stitched by hand. Strong, clean and premium finish - built to last for years." },
  { title: "Finishing", desc: "Edge, polish and quality check. Every piece is inspected before dispatch." },
];

export default function BrandStory() {
  return (
    <section
      id="brand-story"
      aria-labelledby="brand-story-title"
      className="bg-black py-20 text-white"
    >
      <div className="mx-auto grid max-w-7xl items-center justify-center gap-12 px-6 lg:grid-cols-2">
        <div className="flex flex-col items-center text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-yellow-500">
            {brandStorySection.subtitle}
          </span>

          <h2
            id="brand-story-title"
            className="mt-4 text-4xl font-bold"
          >
            {brandStorySection.title}
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-zinc-300">
            {brandStorySection.description}
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {brandStorySection.stories.map((story) => (
              <div key={story.id}>
                <h3 className="text-lg font-semibold text-yellow-500">
                  {story.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-zinc-300">
                  {story.description}
                </p>
              </div>
            ))}
          </div>

          <Link href="/about" className="mt-10 inline-block bg-yellow-500 hover:bg-yellow-400 text-black text-xs font-bold tracking-widest uppercase px-6 py-3 rounded transition-colors">
            Our Story →
          </Link>
        </div>

        <div className="mx-auto w-full max-w-xl overflow-hidden rounded-xl border border-yellow-500/20">
          <SafeImage
            src="/images/brand-story.jpg"
            alt="Krossford Brand Story - Working / Craftsmanship"
            width={700}
            height={900}
            className="h-auto w-full object-cover"
          />
          <p className="bg-zinc-950 text-center text-xs tracking-widest uppercase text-zinc-400 py-3 px-4">
            Handcrafted To Order • 100% Genuine Leather • Made With Craftsmanship
          </p>
        </div>
      </div>

      {/* WORKING / CRAFTSMANSHIP - 3 Steps - Same pattern */}
      <div className="mx-auto max-w-7xl px-6 mt-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {workingSteps.map((s, i) => (
            <div key={s.title} className="bg-zinc-950 border border-yellow-500/20 rounded-lg p-5 text-center">
              <span className="inline-flex w-9 h-9 rounded-full border border-yellow-500/50 items-center justify-center text-yellow-500 text-xs font-bold">
                {i + 1}
              </span>
              <h3 className="mt-3 text-sm font-bold uppercase tracking-widest text-yellow-500">{s.title}</h3>
              <p className="mt-2 text-xs leading-6 text-zinc-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}