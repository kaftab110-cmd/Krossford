"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import PhoneInput from "@/components/PhoneInput";
import { buildFullPhone } from "@/lib/data/phone-codes";
import { COUNTRIES } from "@/lib/data/countries";
const WA = "WhatsApp";
const capWords = (v: string) => v.trim().split(/\s+/).filter(Boolean).map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");
const contact = {
  email: "hello@krossford.com",
  waNumber: "923030006759",
  waDisplay: "+92303 0006759",
  phone: "+92303 0006759",
  // FIX December 9, 2026 - Pehle "Ships Worldwide" likha tha - YE GALAT THA - Terms ke mutabiq Retail: Gulf, UK, USA, Europe + B2B anywhere hai - Worldwide nahi
  location: "Direct From KROSSFORD • Punjab, Pakistan • Retail: Gulf, UK, USA, Europe • B2B Orders Accepted From Anywhere • Return Address Shared By Support After Confirmation",
};
export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  // FIX December 9, 2026 - Pehle default country "United States" tha - Site ka default region UK hai - Ab default "United Kingdom" hai
  // FIX December 9, 2026 - Pehle orderType me sirf B2B options the - Retail customer ke liye koi option hi nahi tha - Ab "Retail / Single Piece" option add kiya hai, taake Retail customer bhi enquiry bhej sake
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "", orderType: "Retail / Single Piece", quantity: "", phone: "", altPhone: "", country: "United Kingdom" });
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  useEffect(() => {
    if (form.phone) setForm((prev) => ({ ...prev, phone: buildFullPhone(prev.country, prev.phone) }));
    if (form.altPhone) setForm((prev) => ({ ...prev, altPhone: buildFullPhone(prev.country, prev.altPhone) }));
  }, [form.country]);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;
    const remaining = 5 - files.length;
    if (selected.length > remaining) {
      alert(`You can add ${remaining} more photos (maximum 5).`);
    }
    const toAdd = selected.slice(0, remaining);
    const newPreviews = toAdd.map((f) => URL.createObjectURL(f));
    setFiles((prev) => [...prev, ...toAdd]);
    setPreviews((prev) => [...prev, ...newPreviews]);
    e.target.value = "";
  };
  const removeFile = (index: number) => {
    URL.revokeObjectURL(previews[index]);
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };
  const buildMessage = () => {
    const filesText = files.length > 0 ? `\n\nAttached Design / Images (${files.length}):\n${files.map((f, i) => `${i + 1}. ${f.name}`).join("\n")}\n(Note: Please attach the photos manually to ${WA} or email)` : "";
    return `Hello Krossford! NEW ENQUIRY\n\nName: ${capWords(form.name)}\nCompany: ${capWords(form.company)}\nEmail: ${form.email}\nCountry: ${form.country}\nPhone / ${WA}: ${form.phone || "Not given"}${form.altPhone ? `\nAlternate / Contact Number: ${form.altPhone}` : ""}\nOrder Type: ${form.orderType}\nQuantity: ${form.quantity}\n\nMessage: ${form.message}${filesText}`;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      alert("Please fill Name, Email and Message");
      return;
    }
    setSubmitting(true);
    setSubmissionError(null);
    const message = buildMessage();
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          lead: {
            source: "b2b-contact",
            customerName: capWords(form.name),
            email: form.email,
            contact: form.phone || form.altPhone,
            product: form.orderType,
            quantity: form.quantity,
            message,
          },
        }),
      });
      if (!response.ok) {
        throw new Error("Contact enquiry submission failed.");
      }
      setSent(true);
    } catch (error) {
      console.error("Contact enquiry submission failed:", error);
      setSubmissionError("We could not submit your enquiry. Please try again or use the direct contact options.");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen bg-zinc-950 text-white pt-32 pb-16 px-3 sm:px-6 md:px-12 w-full min-w-0 overflow-x-hidden">
      <div className="max-w-4xl mx-auto space-y-8 w-full min-w-0">
        <div className="text-center space-y-2 min-w-0">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-widest text-[#D4AF37] break-words leading-snug" style={{ fontFamily: "var(--font-brand)" }}>Contact Us</h1>
          <p className="text-xs text-zinc-400 uppercase tracking-widest break-words">Retail &amp; Wholesale Enquiries • Custom Made On Demand — Made As Per Buyer &amp; Customer Requirement.</p>
          {/* FIX December 9, 2026 - Pehle "Ships worldwide with full tracking" likha tha - Ab Terms wali line hai: Retail Gulf, UK, USA, Europe + B2B anywhere */}
          <p className="text-xs text-zinc-500 leading-relaxed max-w-2xl mx-auto mt-2 normal-case tracking-normal">Made from full-grain leather — vegetable-tanned, carefully cut and finished by KROSSFORD. Sample before bulk. Retail: Gulf, UK, USA, Europe • B2B orders accepted from anywhere • Full tracking.</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 w-full min-w-0">
          <Link href="/b2b" className="border border-[#D4AF37]/50 rounded-lg p-4 sm:p-5 bg-[#D4AF37]/5 hover:border-[#D4AF37] transition-colors text-center min-w-0">
            <p className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest break-words">I Want Bulk / Wholesale</p>
            <p className="text-xs text-zinc-400 mt-1 break-words">Jacket 50+ Pcs • Biker Suit 25+ Sets • Bags / Belts / Wallets 100+ Pcs</p>
            <p className="text-xs font-bold mt-2 underline break-words">Go To B2B Form →</p>
          </Link>
          <Link href="/shop" className="border border-zinc-800 rounded-lg p-4 sm:p-5 bg-zinc-900 hover:border-[#D4AF37] transition-colors text-center min-w-0">
            <p className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest break-words">I Want To Buy Retail</p>
            {/* FIX December 9, 2026 - Pehle "Order As Many Pieces As You Want" likha tha - Ye $99.99 Minimum se takrata tha - Ab Minimum $99.99 likha hai */}
            <p className="text-xs text-zinc-400 mt-1 break-words">Full-Grain Leather • Custom Made On Demand • Honest Price • Minimum Order $99.99</p>
            <p className="text-xs font-bold mt-2 underline break-words">Go To Shop →</p>
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 w-full min-w-0">
          <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 p-3 sm:p-6 rounded space-y-4 w-full min-w-0">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#D4AF37] break-words">Send Enquiry</h2>
            <input required placeholder="Full Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full min-w-0 bg-zinc-950 border border-zinc-800 rounded px-4 py-3 text-sm outline-none focus:border-[#D4AF37]" />
            <input placeholder="Company / Entity Name" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full min-w-0 bg-zinc-950 border border-zinc-800 rounded px-4 py-3 text-sm outline-none focus:border-[#D4AF37]" />
            <input required type="email" placeholder="Corporate Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full min-w-0 bg-zinc-950 border border-zinc-800 rounded px-4 py-3 text-sm outline-none focus:border-[#D4AF37]" />
            <select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="w-full min-w-0 bg-zinc-950 border border-zinc-800 rounded px-4 py-3 text-sm outline-none focus:border-[#D4AF37]">
              {COUNTRIES.map((c, i) => <option key={`${c}-${i}`} value={c}>{c}</option>)}
            </select>
            <PhoneInput country={form.country} value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} label={"Mobile / " + WA} placeholder="3001234567" required={false} />
            <PhoneInput country={form.country} value={form.altPhone} onChange={(v) => setForm({ ...form, altPhone: v })} label="Alternate / Contact Number (Optional)" placeholder="3001234567" required={false} name="altPhone" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
              <select value={form.orderType} onChange={(e) => setForm({ ...form, orderType: e.target.value })} className="w-full min-w-0 bg-zinc-950 border border-zinc-800 rounded px-4 py-3 text-sm outline-none focus:border-[#D4AF37]">
                <option>Retail / Single Piece</option>
                <option>Sample Piece - B2B</option>
                <option>Bulk Order - B2B</option>
                <option>Sample Request</option>
              </select>
              <input placeholder="Quantity? e.g. 50" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} className="w-full min-w-0 bg-zinc-950 border border-zinc-800 rounded px-4 py-3 text-sm outline-none focus:border-[#D4AF37]" />
            </div>
            <textarea required rows={4} placeholder="Tell us about your bulk order or sample request - quantity, leather type..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full min-w-0 bg-zinc-950 border border-zinc-800 rounded px-4 py-3 text-sm outline-none focus:border-[#D4AF37]" />
            <div className="min-w-0">
              <label className="block text-xs tracking-widest text-zinc-400 uppercase font-bold break-words">Upload Your Design / Image (Optional - Max 5)</label>
              <label className="mt-2 w-full border-2 border-dashed border-zinc-700 rounded px-4 py-5 text-center block cursor-pointer hover:border-[#D4AF37] bg-zinc-950">
                <span className="text-sm text-zinc-300 break-words">Click to Upload Image / Design (JPG / PNG)</span>
                <span className="block text-xs text-zinc-500 mt-1 break-words">Add your logo, design, or reference photo here.</span>
                <input type="file" accept="image/*" multiple className="hidden" onChange={handleFileChange} />
              </label>
              {previews.length > 0 && (
                <div className="mt-3">
                  <p className="text-xs text-green-400 break-words">✅ {files.length} / 5 Photos Selected</p>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {previews.map((src, i) => (
                      <div key={i} className="relative w-20 h-20 rounded overflow-hidden border border-zinc-700">
                        <img src={src} alt={files[i]?.name} className="w-full h-full object-cover" />
                        <button type="button" onClick={() => removeFile(i)} className="absolute top-0 right-0 bg-black/80 text-white text-xs w-5 h-5 leading-none">✕</button>
                        <span className="absolute bottom-0 left-0 right-0 bg-black/70 text-xs px-1 truncate">{files[i]?.name}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-[#D4AF37] mt-2 break-words">⚠ Photos are not uploaded from here — After sending the enquiry, please send your design on {WA} (+92303 0006759) or Email (hello@krossford.com) so we receive your design.</p>
                </div>
              )}
            </div>
            <button type="submit" disabled={submitting} className="w-full bg-[#25D366] text-black py-4 rounded text-xs font-bold uppercase tracking-wider hover:brightness-110 disabled:opacity-60 border-2 border-[#25D366] shadow-md">
              {submitting ? "Sending..." : "SEND ENQUIRY"}
            </button>
            {submissionError && <p role="alert" className="text-xs text-red-400 text-center break-words">{submissionError}</p>}
            {sent && <p className="text-xs text-green-400 text-center break-words">Enquiry sent to our team. Thank you!</p>}
            {sent && <button type="button" onClick={() => { setSent(false); setForm({ name: "", email: "", message: "", company: "", orderType: "Retail / Single Piece", quantity: "", phone: "", altPhone: "", country: "United Kingdom" }); setFiles([]); setPreviews([]); }} className="w-full bg-zinc-950 text-[#D4AF37] py-3 rounded text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/50 hover:bg-[#D4AF37] hover:text-black transition-colors">Send Another Enquiry</button>}
          </form>
          <div className="space-y-4 w-full min-w-0">
            <h2 className="text-xl font-semibold text-white mb-4 break-words" style={{ fontFamily: "var(--font-brand)" }}>Direct Touchpoints</h2>
            <a href={`mailto:${contact.email}`} className="block rounded-md border border-[#D4AF37]/20 px-4 sm:px-5 py-4 text-[#D4AF37] transition hover:border-[#D4AF37]/60 min-w-0">
              <span className="block text-xs text-zinc-400 uppercase break-words">Email Us</span>
              <span className="text-sm font-bold break-all">{contact.email}</span>
            </a>
            <a href={`https://wa.me/${contact.waNumber}?text=${encodeURIComponent("Hi KROSSFORD, I want to enquire about Retail or Wholesale / Bulk leather order.")}`} target="_blank" rel="noopener noreferrer" className="block rounded-md border border-[#25D366]/30 px-4 sm:px-5 py-4 transition hover:border-[#25D366] min-w-0">
              <span className="block text-xs text-zinc-400 uppercase break-words">{WA} / Phone</span>
              <span className="text-sm font-bold text-[#25D366] break-words">{contact.waDisplay} 💬 Chat Now</span>
            </a>
            <div className="block rounded-md border border-zinc-800 px-4 sm:px-5 py-4 min-w-0">
              <span className="block text-xs text-zinc-400 uppercase break-words">Delivery / Returns</span>
              <span className="text-sm font-bold text-zinc-300 break-words">{contact.location}</span>
            </div>
            <div className="block rounded-md border border-zinc-800 px-4 sm:px-5 py-4 bg-zinc-900 min-w-0">
              <span className="block text-xs text-zinc-400 uppercase break-words">Payment</span>
              {/* FIX December 9, 2026 - Pehle Wise / SWIFT pe "B2B Bulk 50+ Only" wali condition missing thi - Ab Terms wali poori list hai */}
              <span className="text-xs text-zinc-300 mt-1 block break-words">PAYFAST - VISA / MASTERCARD (Primary) | PAYONEER - Payment Link (Fallback) | WISE / SWIFT - B2B Bulk 50+ Only | BANK ALFALAH | PAYPAL - ON REQUEST</span>
              <span className="text-xs text-zinc-400 mt-1 block break-words">Retail: 100% Advance • Wholesale: 50% Advance - 50% Before Dispatch • Sample Before Bulk • Custom Made On Demand</span>
              <span className="text-xs text-zinc-500 mt-2 block break-words"> PayPal (On Request): PayPal is not directly available in Pakistan. Contact us on WhatsApp / Email before payment. Payment will be processed via our authorized payment partner, and your order confirmation + invoice will be issued by KROSSFORD Enterprises.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
