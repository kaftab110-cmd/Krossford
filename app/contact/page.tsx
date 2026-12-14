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

const INPUT_CLS = "w-full bg-[#141414] border border-[#2A2A2A] rounded px-4 py-3 text-sm text-[#F7F3EA] placeholder:text-[#F7F3EA]/40 focus:border-[#D4C29A] focus:outline-none";
const SELECT_CLS = "w-full bg-[#141414] border border-[#2A2A2A] rounded px-4 py-3 text-sm text-[#F7F3EA] focus:border-[#D4C29A] focus:outline-none";
const LABEL_CLS = "text-xs uppercase text-[#F7F3EA] font-semibold";
function ViewChevron() { return (<span aria-hidden="true" style={{ width: 8, height: 8, flexShrink: 0, display: "inline-block", borderRight: "1.5px solid currentColor", borderTop: "1.5px solid currentColor", transform: "rotate(45deg)", marginLeft: 6, transition: "transform 0.2s ease" }} />); }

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
      <main className="bg-[#000000] text-[#F7F3EA] min-h-screen py-16 px-6 flex items-center justify-center">
        <div className="bg-[#141414] border border-[#D4C29A]/40 rounded-xl p-8 max-w-md w-full text-center space-y-3">
          <p className="text-xs tracking-widest uppercase text-[#D4C29A] font-bold">Thank You</p>
          <p className="text-lg font-bold text-[#F7F3EA]" style={{ fontFamily: "var(--font-brand), 'Cormorant Garamond', Georgia, serif" }}>Enquiry Sent!</p>
          <p className="text-sm font-bold text-[#D4C29A]">Your Reference: {ref}</p>
          <p className="text-xs text-[#F7F3EA]/70 leading-relaxed">You are special to us. Your enquiry is our first priority. We will reply soon on Email / WhatsApp.</p>
          <p className="text-xs text-[#F7F3EA]/60 leading-relaxed">Please press Send on WhatsApp if it is open.</p>
          <button onClick={() => { setSent(false); setFiles([]); setForm({ ...form, message: "" }); setHumanChecked(false); setMaths(makeMaths()); setMathsAnswer(""); }} className="bg-[#D4C29A] text-[#000000] text-xs font-bold px-5 py-3 rounded">Send Another</button>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#000000] text-[#F7F3EA] min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs tracking-widest uppercase text-[#D4C29A] font-bold">KROSSFORD - Contact Us</span>
          <h1 className="text-3xl sm:text-4xl uppercase tracking-wider" style={{ fontFamily: "var(--font-brand), 'Cormorant Garamond', Georgia, serif", fontWeight: 500 }}>Contact Us</h1>
          <p className="text-sm text-[#F7F3EA]/70 leading-relaxed max-w-xl mx-auto">You are special to us.</p>
          <p className="text-sm text-[#F7F3EA] leading-relaxed max-w-xl mx-auto">Your enquiry is our first priority. We reply fast, with a clear answer.</p>
          <p className="text-xs text-[#F7F3EA]/60">Direct From KROSSFORD</p>
        </div>

        <div className="bg-[#141414] border border-[#D4C29A]/40 rounded-xl p-5 space-y-3 text-center">
          <p className="text-xs tracking-widest uppercase text-[#D4C29A] font-bold">Your Message Matters</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            <div className="border border-[#2A2A2A] rounded-lg p-3"><p className="text-xs font-bold text-[#D4C29A]">Quick Reply</p><p className="text-xs text-[#F7F3EA]/70 mt-1 leading-relaxed">Fast reply is our main priority.</p></div>
            <div className="border border-[#2A2A2A] rounded-lg p-3"><p className="text-xs font-bold text-[#D4C29A]">Real Person</p><p className="text-xs text-[#F7F3EA]/70 mt-1 leading-relaxed">Every message is read by a real person.</p></div>
            <div className="border border-[#2A2A2A] rounded-lg p-3"><p className="text-xs font-bold text-[#D4C29A]">Clear Answer</p><p className="text-xs text-[#F7F3EA]/70 mt-1 leading-relaxed">No waiting. No confusion. Clear answer.</p></div>
          </div>
          <p className="text-xs text-[#F7F3EA]/60 leading-relaxed">We value your trust. We value your time.</p>
        </div>

        <div className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-center text-sm">
          <span>Email: <a href="mailto:info@krossford.com" className="text-[#D4C29A] font-semibold hover:underline">info@krossford.com</a></span>
          <span className="hidden sm:inline text-[#2A2A2A]">|</span>
          <span>WhatsApp: <a href="https://wa.me/923030006759" target="_blank" rel="noopener noreferrer" className="text-[#D4C29A] font-semibold hover:underline">+92 303 0006759</a></span>
        </div>

        <form onSubmit={handleSubmit} className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-1"><p className="text-sm font-bold text-[#F7F3EA]">Tell Us What You Need</p><p className="text-xs text-[#F7F3EA]/60">Write your enquiry. We will reply soon.</p></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1"><label className={LABEL_CLS}>Your Name *</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Full Name" className={INPUT_CLS} /></div>
            <div className="space-y-1"><label className={LABEL_CLS}>Email *</label><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" className={INPUT_CLS} /></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1"><PhoneInput country={form.country} value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} label="Phone / WhatsApp" placeholder="3001234567" required={false} /></div>
            <div className="space-y-1"><label className={LABEL_CLS}>Country</label><select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className={SELECT_CLS}>{COUNTRIES.map((c, i) => (<option key={`${c}-${i}`} value={c}>{c}</option>))}</select></div>
          </div>
          <div className="space-y-1"><label className={LABEL_CLS}>Message *</label><textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Write your enquiry here..." className={INPUT_CLS} /></div>
          <div className="space-y-1"><label className={LABEL_CLS}>Upload File (Optional)</label><input type="file" multiple accept="image/*,.pdf,.ai,.eps,.svg" onChange={(e) => setFiles(Array.from(e.target.files || []).slice(0, 5))} className="w-full bg-[#141414] border border-[#2A2A2A] rounded px-4 py-2.5 text-xs text-[#F7F3EA] file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#D4C29A] file:text-[#000000]" />{files.length > 0 && <p className="text-xs text-[#D4C29A]">{files.map((f) => f.name).join(", ")}</p>}<p className="text-xs text-[#F7F3EA]/60">Max 5 files.</p></div>

          <div style={{ position: "absolute", left: "-9999px", height: 1, overflow: "hidden" }} aria-hidden="true"><label>Website</label><input type="text" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" /></div>

          <div className="bg-[#000000] border border-[#D4C29A]/40 rounded-xl p-4 space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#D4C29A] font-bold">Human Verification</p>
            <label className="flex items-center gap-3 cursor-pointer bg-[#141414] border border-[#2A2A2A] rounded-lg px-4 py-3"><input type="checkbox" checked={humanChecked} onChange={(e) => setHumanChecked(e.target.checked)} className="w-5 h-5 accent-[#D4C29A]" /><span className="text-sm text-[#F7F3EA]">I&apos;m not a robot</span></label>
            <div className="flex items-center gap-3"><span className="text-sm bg-[#141414] border border-[#2A2A2A] rounded-lg px-4 py-3 whitespace-nowrap text-[#F7F3EA]">{maths.a} + {maths.b} = ?</span><input type="number" value={mathsAnswer} onChange={(e) => setMathsAnswer(e.target.value)} placeholder="Answer" required className="flex-1 bg-[#141414] border border-[#2A2A2A] rounded-lg px-4 py-3 text-sm text-[#F7F3EA] placeholder:text-[#F7F3EA]/40 focus:border-[#D4C29A] focus:outline-none" /><button type="button" onClick={() => { setMaths(makeMaths()); setMathsAnswer(""); }} className="text-xs underline text-[#F7F3EA]/70">New Q</button></div>
            {msg && <p className="text-xs text-[#D4C29A]">{msg}</p>}
          </div>

          <button type="submit" disabled={sending} className="w-full bg-[#D4C29A] text-[#000000] font-bold text-xs uppercase tracking-widest py-4 rounded hover:bg-[#F7F3EA] inline-flex items-center justify-center">{sending ? "Sending... Please Wait..." : <>Send Enquiry <ViewChevron /></>}</button>
        </form>
      </div>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<main className="bg-[#000000] text-[#F7F3EA] min-h-screen py-16 px-6 flex items-center justify-center"><p className="text-sm text-[#F7F3EA]/70">Loading...</p></main>}>
      <ContactInner />
    </Suspense>
  );
}