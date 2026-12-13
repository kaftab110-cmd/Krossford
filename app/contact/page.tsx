// FOLDER: app/contact
// FILE: page.tsx - KROSSFORD CONTACT - ENQUIRY ONLY - UPDATED 2026-12-13
// VERIFIED: Enquiry-only - Name, Email, Country, Phone, Message, optional upload. No company, no alternate number, no order type, no quantity, no bulk, no delivery/returns box. Location only "Direct From KROSSFORD" - no Punjab / Pakistan. English-only. ASCII LOCKED - no mojibake chars.
// FIX 2026-12-13 CONTACT LUXURY: 1) Email + WhatsApp wala chota box form ke upar lagaya. 2) Send Enquiry button ko -&gt; kiya. 3) Heading ko font-brand diya. Baaki sab same.
"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PhoneInput from "@/components/PhoneInput";
import { buildFullPhone } from "@/lib/data/phone-codes";
import { COUNTRIES } from "@/lib/data/countries";

const WHATSAPP_NUMBER = "923030006759";

function makeRef() {
  const y = new Date().getFullYear();
  const n = Math.floor(1000 + Math.random() * 9000);
  return `KF-ENQ-${y}-${n}`;
}

function makeMaths() { const a = Math.floor(Math.random() * 8) + 2; const b = Math.floor(Math.random() * 8) + 2; return { a, b, ans: a + b }; }

const INPUT_CLS = "w-full bg-white border border-[#E8E0D0] rounded px-4 py-3 text-sm text-[#14110D] placeholder:text-[#14110D]/40 focus:border-[#C9A96A] focus:outline-none";
const SELECT_CLS = "w-full bg-white border border-[#E8E0D0] rounded px-4 py-3 text-sm text-[#14110D] focus:border-[#C9A96A] focus:outline-none";
const LABEL_CLS = "text-xs uppercase text-[#14110D] font-semibold";

function ContactInner() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({ name: "", email: "", country: "United Kingdom", phone: "", message: "" });
  const [files, setFiles] = useState<File[]>([]);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [ref, setRef] = useState("");
  const [msg, setMsg] = useState("");
  const [humanChecked, setHumanChecked] = useState(false);
  const [maths, setMaths] = useState({ a: 2, b: 3, ans: 5 });
  const [mathsAnswer, setMathsAnswer] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const formStart = useRef(Date.now());

  useEffect(() => { setMaths(makeMaths()); }, []);

  useEffect(() => {
    const m = (searchParams.get("message") || "").trim();
    if (m) setForm((prev) => ({ ...prev, message: m }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (form.phone) setForm((prev) => ({ ...prev, phone: buildFullPhone(prev.country, prev.phone) }));
  }, [form.country]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    if (honeypot.trim() !== "") { setMsg("Verification failed. Please try again."); return; }
    if (!humanChecked) { setMsg("Please tick 'I'm not a robot' first."); return; }
    if (parseInt(mathsAnswer.trim(), 10) !== maths.ans) { setMsg("Wrong answer. Please try again."); setMaths(makeMaths()); setMathsAnswer(""); return; }
    if (Date.now() - formStart.current < 3000) { setMsg("Please wait a moment and try again."); return; }

    setSending(true);
    const newRef = makeRef();
    setRef(newRef);

    const brief = `CONTACT ENQUIRY - ${newRef}\n\nName: ${form.name}\nEmail: ${form.email}\nPhone / WhatsApp: ${form.phone || "Not given"}\nCountry: ${form.country}\n\n--- MESSAGE ---\n${form.message}\n\n--- FILES ---\n${files.length ? files.map((f) => f.name).join(", ") : "No file uploaded"}`;

    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          attachments: [],
          lead: {
            source: "contact",
            enquiryType: "Contact Enquiry",
            customerName: form.name,
            yourName: form.name,
            email: form.email,
            contact: form.phone,
            phone: form.phone,
            country: form.country,
            message: `Contact Enquiry\nReference: ${newRef}\n\n${brief}`,
            items: [{ title: "Contact Enquiry", quantity: 1, notes: `Ref: ${newRef}` }],
          },
        }),
      });
    } catch {}

    setSending(false);
    setSent(true);

    const wa = `Hello Krossford! CONTACT ENQUIRY - ${newRef}\n\n${brief}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(wa)}`, "_blank");
  };

  if (sent) {
    return (
      <main className="bg-[#F5F1E8] text-[#14110D] min-h-screen py-16 px-6 flex items-center justify-center">
        <div className="bg-white border border-green-500/40 rounded-xl p-8 max-w-md w-full text-center space-y-3">
          <p className="text-lg font-bold text-green-700">Enquiry Sent!</p>
          <p className="text-sm font-bold text-[#C9A96A]">Your Reference: {ref}</p>
          <p className="text-xs text-[#14110D]/70 leading-relaxed">We will reply on Email / WhatsApp. Please press Send on WhatsApp if it is open.</p>
          <button onClick={() => { setSent(false); setFiles([]); setForm({ ...form, message: "" }); setHumanChecked(false); setMaths(makeMaths()); setMathsAnswer(""); }} className="bg-[#14110D] text-[#F5F1E8] text-xs font-bold px-5 py-3 rounded">Send Another</button>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#F5F1E8] text-[#14110D] min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs tracking-widest uppercase text-[#C9A96A] font-bold">KROSSFORD - Contact Us</span>
          <h1 className="text-3xl sm:text-4xl uppercase tracking-wider" style={{ fontFamily: "var(--font-brand), 'Cormorant Garamond', Georgia, serif", fontWeight: 500 }}>Contact Us</h1>
          <p className="text-sm text-[#14110D]/70 leading-relaxed max-w-xl mx-auto">Send your enquiry. We will reply on Email / WhatsApp.</p>
          <p className="text-xs text-[#14110D]/60">Direct From KROSSFORD</p>
        </div>

        <div className="bg-white border border-[#E8E0D0] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-center text-sm">
          <span>Email: <a href="mailto:hello@krossford.com" className="text-[#C9A96A] font-semibold hover:underline">hello@krossford.com</a></span>
          <span className="hidden sm:inline text-[#E8E0D0]">|</span>
          <span>WhatsApp: <a href="https://wa.me/923030006759" target="_blank" rel="noopener noreferrer" className="text-[#C9A96A] font-semibold hover:underline">+92 303 0006759</a></span>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-[#E8E0D0] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1"><label className={LABEL_CLS}>Your Name *</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Full Name" className={INPUT_CLS} /></div>
            <div className="space-y-1"><label className={LABEL_CLS}>Email *</label><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" className={INPUT_CLS} /></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1"><PhoneInput country={form.country} value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} label="Phone / WhatsApp" placeholder="3001234567" required={false} /></div>
            <div className="space-y-1"><label className={LABEL_CLS}>Country</label><select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className={SELECT_CLS}>{COUNTRIES.map((c, i) => (<option key={`${c}-${i}`} value={c}>{c}</option>))}</select></div>
          </div>
          <div className="space-y-1"><label className={LABEL_CLS}>Message *</label><textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Write your enquiry here..." className={INPUT_CLS} /></div>
          <div className="space-y-1"><label className={LABEL_CLS}>Upload File (Optional)</label><input type="file" multiple accept="image/*,.pdf,.ai,.eps,.svg" onChange={(e) => setFiles(Array.from(e.target.files || []).slice(0, 5))} className="w-full bg-white border border-[#E8E0D0] rounded px-4 py-2.5 text-xs text-[#14110D] file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#14110D] file:text-white" />{files.length > 0 && <p className="text-xs text-green-600">{files.map((f) => f.name).join(", ")}</p>}<p className="text-xs text-[#14110D]/60">Max 5 files.</p></div>

          <div style={{ position: "absolute", left: "-9999px", height: 1, overflow: "hidden" }} aria-hidden="true"><label>Website</label><input type="text" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" /></div>

          <div className="bg-[#F5F1E8] border border-[#C9A96A]/40 rounded-xl p-4 space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#C9A96A] font-bold">Human Verification</p>
            <label className="flex items-center gap-3 cursor-pointer bg-white border border-[#E8E0D0] rounded-lg px-4 py-3"><input type="checkbox" checked={humanChecked} onChange={(e) => setHumanChecked(e.target.checked)} className="w-5 h-5 accent-[#C9A96A]" /><span className="text-sm text-[#14110D]">I&apos;m not a robot</span></label>
            <div className="flex items-center gap-3"><span className="text-sm bg-white border border-[#E8E0D0] rounded-lg px-4 py-3 whitespace-nowrap text-[#14110D]">{maths.a} + {maths.b} = ?</span><input type="number" value={mathsAnswer} onChange={(e) => setMathsAnswer(e.target.value)} placeholder="Answer" required className="flex-1 bg-white border border-[#E8E0D0] rounded-lg px-4 py-3 text-sm text-[#14110D] placeholder:text-[#14110D]/40 focus:border-[#C9A96A] focus:outline-none" /><button type="button" onClick={() => { setMaths(makeMaths()); setMathsAnswer(""); }} className="text-xs underline text-[#14110D]/70">New Q</button></div>
            {msg && <p className="text-xs text-red-500">{msg}</p>}
          </div>

          <button type="submit" disabled={sending} className="w-full bg-[#14110D] text-[#F5F1E8] font-bold text-xs uppercase tracking-widest py-4 rounded hover:bg-[#C9A96A] hover:text-[#14110D]">{sending ? "Sending... Please Wait..." : "Send Enquiry -&gt;"}</button>
        </form>
      </div>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<main className="bg-[#F5F1E8] text-[#14110D] min-h-screen py-16 px-6 flex items-center justify-center"><p className="text-sm text-[#14110D]/70">Loading...</p></main>}>
      <ContactInner />
    </Suspense>
  );
}