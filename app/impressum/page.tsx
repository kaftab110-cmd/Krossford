import LegalNav from "@/components/LegalNav";
import Link from "next/link";
import { impressumContent } from "@/lib/data/impressum";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum | KROSSFORD",
  description: "Legal notice / Impressum for Krossford - Pakistan law applies. International customers pay VAT / Tax as per their own country law.",
};

export default function ImpressumPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      <div className="mx-auto max-w-4xl px-6 py-16 text-gray-200">
        <h1 className="text-3xl font-bold text-white">{impressumContent.title}</h1>
        <p className="mt-2 text-xs uppercase tracking-widest text-zinc-400">Last Updated: {impressumContent.lastUpdated}</p>
        <p className="mt-2 text-sm text-gray-500">
          Legal notice for KROSSFORD - Pakistan law applies. Retail: Gulf, UK, USA, Europe. B2B orders accepted from anywhere.
        </p>
        <div className="mt-8">
          <LegalNav currentSlug="impressum" />
        </div>
        <div className="space-y-10 mt-10">
          {impressumContent.sections.map((section: any) => {
            const isHighlight =
              section.heading.includes("Governing Law") ||
              section.heading.includes("VAT / Tax");
            return (
              <section
                key={section.heading}
                className={
                  isHighlight
                    ? "space-y-2 rounded-lg border border-amber-400/40 bg-amber-400/10 p-6"
                    : "space-y-2"
                }
              >
                <h2 className="text-xl font-semibold text-white">{section.heading}</h2>
                <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
                  {section.paragraphs.map((p: string, i: number) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <Link href="/contact" className="inline-block rounded-md border border-yellow-500 px-6 py-3 text-sm font-medium text-yellow-500 hover:bg-yellow-500 hover:text-black transition">Contact Us</Link>
          <Link href="/terms" className="inline-block rounded-md border border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-300 hover:border-yellow-500 hover:text-yellow-500 transition">Terms &amp; Conditions</Link>
        </div>
      </div>
    </main>
  );
}