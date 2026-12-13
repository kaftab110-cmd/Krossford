// FOLDER: app/customize
// FILE: page.tsx - KROSSFORD B2C CUSTOMIZE - UPDATED 2026-12-13
// VERIFIED 2026-12-13: Is file me koi chip code [[...]] nahi hai. B2C only hai - B2B / Wholesale / MOQ / Quotation wali koi line nahi hai. Customer UI English-only hai. Baaki sab same.
// FIX 2026-12-13 PHONE: Phone simple text tha - ab Contact jaisa PhoneInput + Country dropdown hai. Galat country-code wali enquiry nahi aayegi. Baaki sab same.
// FIX 2026-12-13 VISIBLE: Heading "CUSTOMIZE YOUR PRODUCT" black-on-black thi - ab text-white + gold line ke saath. Select / Input ka text bhi feeka tha - ab text-white + placeholder-zinc-400.
// FLOW: B2C Customer apna product customize karega - Name / Initials / Logo / Colour / Leather.
// LOCKED: B2C only - Yahan B2B / Wholesale / MOQ / Quotation wali koi baat nahi hogi. Price product page wala hi rahega.
// FIX: Photo Base64 me nahi jayegi. Pehle Supabase bucket b2c-custom-designs me upload hogi, Email me sirf link jayega.
// ENGLISH ONLY: No Roman Urdu on customer-facing UI.
// FIX 2026-12-13 FROM-PRODUCT: Product page se /customize?product=...&colour=...&design=... aane pe product + colour pehle se bhara hua aayega. Upar gold box me "Customizing: ..." dikhega. Seedha /customize kholne pe purana default rahega.
// FIX 2026-12-13 COLOUR MAP + MATHS: 1) Product page "Dark Brown" bhejta tha, Customize me option "Brown" tha - select me alag extra option ban jaata tha. Ab Dark Brown -> Brown, Cognac Tan -> Tan / Cognac map hoga, email me bhi 1 hi naam jayega. 2) Maths question hamesha 2+3 se shuru hota tha - ab page khulte hi naya random sawal banega. Baaki sab same.
// FIX 2026-12-13 ASCII LOCK: -> aur - use kiya hai, taake -> / em-dash wale characters dobara mojibake (aEUR¢) na banen. Baaki sab same.
// FIX 2026-12-13 CUSTOMIZE LUXURY: 1) Background black se Ivory kiya - Shop / Contact jaisa. 2) Inputs white kiye. 3) Gold C9A96A kiya - ek hi gold. 4) Heading font-brand. 5) Send button -&gt; kiya. 6) Neeche wali delivery line hatayi. Baaki sab same.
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
  return `KF-CUST-${y}-${n}`;
}

async function compressImageFile(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  if (file.size <= 1.5 * 1024 * 1024) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const maxSide = 1920;
    let w = bitmap.width;
    let h = bitmap.height;
    if (w > maxSide || h > maxSide) { const s = Math.min(maxSide / w, maxSide / h); w = Math.round(w * s); h = Math.round(h * s); }
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/jpeg", 0.82));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.(png|webp|heic|heif)$/i, ".jpg"), { type: "image/jpeg", lastModified: Date.now() });
  } catch { return file; }
}

async function uploadToSupabase(file: File): Promise<string | null> {
  try {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("bucket", "b2c-custom-designs");
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const j = await res.json().catch(() => ({}));
    if (res.ok && (j.url || j.image)) return j.url || j.image;
    return null;
  } catch { return null; }
}

function makeMaths() { const a = Math.floor(Math.random() * 8) + 2; const b = Math.floor(Math.random() * 8) + 2; return { a, b, ans: a + b }; }

const mapColourFromProduct = (c: string): string => {
  const t = String(c || "").trim().toLowerCase();
  if (!t) return "";
  if (t === "black") return "Black";
  if (t === "dark brown" || t === "brown" || t === "chocolate brown") return "Brown";
  if (t === "cognac tan" || t === "tan / cognac" || t === "tan" || t === "cognac") return "Tan / Cognac";
  if (t === "burgundy") return "Burgundy";
  if (t === "navy" || t === "navy blue") return "Navy";
  return c.trim();
};

const INPUT_CLS = "w-full bg-white border border-[#E8E0D0] rounded px-4 py-3 text-sm text-[#14110D] placeholder:text-[#14110D]/40 focus:border-[#C9A96A] focus:outline-none";
const SELECT_CLS = "w-full bg-white border border-[#E8E0D0] rounded px-4 py-3 text-sm text-[#14110D] focus:border-[#C9A96A] focus:outline-none";
const LABEL_CLS = "text-xs uppercase text-[#14110D] font-semibold";

const PRODUCT_OPTIONS = ["Leather Wallet - Bifold", "Leather Wallet - Trifold", "Slim Card Holder", "Long Wallet", "Mini Wallet", "Leather Belt", "Leather Handbag", "Leather Duffle Bag", "Leather Jacket", "Keychain", "Quran Cover Set", "Gift Box Set", "Others - Mention In Message"];

function CustomizeInner() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({ name: "", email: "", phone: "", country: "United Kingdom", product: "Leather Wallet - Bifold", customType: "Name / Initials", customText: "", fontStyle: "Classic - Gold", leather: "Full-Grain Cow Leather", colour: "Black", hardware: "Gold", lining: "Black", packaging: "Gift Box + Dust Bag", message: "" });
  const [fromProduct, setFromProduct] = useState("");
  const [fromDesign, setFromDesign] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [ref, setRef] = useState("");
  const [msg, setMsg] = useState("");
  const [uploadStatus, setUploadStatus] = useState("");
  const [humanChecked, setHumanChecked] = useState(false);
  const [maths, setMaths] = useState({ a: 2, b: 3, ans: 5 });
  const [mathsAnswer, setMathsAnswer] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const formStart = useRef(Date.now());

  useEffect(() => { setMaths(makeMaths()); }, []);

  useEffect(() => {
    const p = (searchParams.get("product") || "").trim();
    const cRaw = (searchParams.get("colour") || "").trim();
    const c = mapColourFromProduct(cRaw);
    const d = (searchParams.get("design") || "").trim();
    if (!p && !c && !d) return;
    setForm((prev) => ({ ...prev, product: p || prev.product, colour: c || prev.colour }));
    if (p) setFromProduct(p);
    if (d) setFromDesign(d);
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
    if (form.customType !== "No Customization - Plain" && !form.customText.trim() && files.length === 0) { setMsg("Please write your Name / Text OR upload your Logo / Design."); return; }

    setSending(true);
    const newRef = makeRef();
    setRef(newRef);

    setUploadStatus(files.length ? "Uploading your design files... Please wait, do not close." : "");
    const uploadedUrls: string[] = [];
    for (const f of files) {
      const small = await compressImageFile(f);
      const url = await uploadToSupabase(small);
      if (url) uploadedUrls.push(`${f.name} -> ${url}`);
    }
    const filesText = uploadedUrls.length
      ? `\n\n--- YOUR DESIGN FILES (Supabase Links - Open To View) ---\n${uploadedUrls.join("\n")}`
      : (files.length ? `\n\n--- YOUR DESIGN FILES ---\n${files.map((f) => f.name).join(", ")} (Upload failed - please send on WhatsApp with Ref ${newRef})` : "\n\n--- YOUR DESIGN FILES ---\nNot uploaded");

    const brief = `B2C CUSTOMIZE REQUEST - ${newRef}\n\nName: ${form.name}\nEmail: ${form.email}\nPhone / WhatsApp: ${form.phone || "Not given"}\nCountry: ${form.country}\n\n--- WHAT TO CUSTOMIZE ---\nProduct: ${form.product}${fromDesign ? `\nDesign: ${fromDesign}` : ""}\nCustomization Type: ${form.customType}\nYour Text / Name: ${form.customText || "See uploaded design"}\nFont Style: ${form.fontStyle}\nLeather: ${form.leather}\nColour: ${form.colour}\nHardware: ${form.hardware}\nLining: ${form.lining}\nPackaging: ${form.packaging}${filesText}\n\n--- MESSAGE ---\n${form.message || "Not given"}`;

    let emailOk = false;
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          attachments: [],
          lead: {
            source: "b2c-customize",
            enquiryType: "B2C Customize",
            customerName: form.name,
            yourName: form.name,
            email: form.email,
            contact: form.phone,
            phone: form.phone,
            country: form.country,
            product: form.product,
            quantity: "1",
            total: 0,
            message: `B2C Customize Request\nReference: ${newRef}\n\n${brief}`,
            items: [{ title: form.product, quantity: 1, notes: `Ref: ${newRef} | Customize: ${form.customType} - ${form.customText || "Logo uploaded"}${fromDesign ? ` | Design: ${fromDesign}` : ""}` }],
          },
        }),
      });
      const j: any = await res.json().catch(() => ({}));
      emailOk = res.ok && (j.success !== false);
      setUploadStatus(uploadedUrls.length ? `Done - ${uploadedUrls.length} file link(s) sent in email.` : "");
    } catch { emailOk = false; setUploadStatus("Email could not be sent - please send on WhatsApp with Reference."); }

    setSending(false);
    setSent(true);

    const wa = `Hello Krossford! B2C CUSTOMIZE REQUEST - ${newRef}\n\n${brief}\n\nI have also sent my design file link(s) by Email with Reference ${newRef}. Please check Email links.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(wa)}`, "_blank");
  };

  if (sent) {
    return (
      <main className="bg-[#F5F1E8] text-[#14110D] min-h-screen py-16 px-6 flex items-center justify-center">
        <div className="bg-white border border-green-500/40 rounded-xl p-8 max-w-md w-full text-center space-y-3">
          <p className="text-lg font-bold text-green-700">Customize Request Sent!</p>
          <p className="text-sm font-bold text-[#C9A96A]">Your Reference: {ref}</p>
          <p className="text-xs text-[#14110D]/70 leading-relaxed">We will check your design and reply on Email / WhatsApp. Please press Send on WhatsApp if it is open.</p>
          {uploadStatus && <p className="text-xs text-green-700">{uploadStatus}</p>}
          <button onClick={() => { setSent(false); setFiles([]); setForm({ ...form, customText: "", message: "" }); setHumanChecked(false); setMaths(makeMaths()); setMathsAnswer(""); }} className="bg-[#14110D] text-[#F5F1E8] text-xs font-bold px-5 py-3 rounded">Send Another</button>
        </div>
      </main>
    );
  }

  const productOptions = PRODUCT_OPTIONS.includes(form.product) ? PRODUCT_OPTIONS : [form.product, ...PRODUCT_OPTIONS];
  const colourOptions = ["Black", "Brown", "Tan / Cognac", "Burgundy", "Navy", "Custom Colour - Mention In Message"];
  const colourSelectOptions = colourOptions.includes(form.colour) ? colourOptions : [form.colour, ...colourOptions];

  return (
    <main className="bg-[#F5F1E8] text-[#14110D] min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs tracking-widest uppercase text-[#C9A96A] font-bold">KROSSFORD - Make It Yours</span>
          <h1 className="text-3xl sm:text-4xl uppercase tracking-wider" style={{ fontFamily: "var(--font-brand), 'Cormorant Garamond', Georgia, serif", fontWeight: 500 }}>Customize Your Product</h1>
          <p className="text-sm text-[#14110D]/70 leading-relaxed max-w-xl mx-auto">Add your Name, Initials or Logo. Hand-made for you - same leather, same stitching, just yours.</p>
          {fromProduct && (
            <p className="inline-block bg-[#C9A96A]/10 border border-[#C9A96A]/40 rounded-full px-4 py-2 text-xs font-bold text-[#14110D]">
              Customizing: {fromProduct} - {form.colour}{fromDesign ? ` - ${fromDesign}` : ""}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-[#E8E0D0] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <p className="text-sm font-bold uppercase tracking-widest text-[#C9A96A]">1. Your Details</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1"><label className={LABEL_CLS}>Your Name *</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Full Name" className={INPUT_CLS} /></div>
              <div className="space-y-1"><label className={LABEL_CLS}>Email *</label><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" className={INPUT_CLS} /></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1"><PhoneInput country={form.country} value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} label="Phone / WhatsApp" placeholder="3001234567" required={false} /></div>
              <div className="space-y-1"><label className={LABEL_CLS}>Country</label><select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className={SELECT_CLS}>{COUNTRIES.map((c, i) => (<option key={`${c}-${i}`} value={c}>{c}</option>))}</select></div>
            </div>
          </div>

          <div className="border-t border-[#E8E0D0] pt-5 space-y-4">
            <p className="text-sm font-bold uppercase tracking-widest text-[#C9A96A]">2. Which Product?</p>
            <div className="space-y-1"><label className={LABEL_CLS}>Select Product *</label>
              <select value={form.product} onChange={(e) => { setForm({ ...form, product: e.target.value }); setFromProduct(""); setFromDesign(""); }} className={SELECT_CLS}>
                {productOptions.map((o) => (<option key={o}>{o}</option>))}
              </select>
            </div>
          </div>

          <div className="border-t border-[#E8E0D0] pt-5 space-y-4">
            <p className="text-sm font-bold uppercase tracking-widest text-[#C9A96A]">3. What To Customize?</p>
            <div className="space-y-1"><label className={LABEL_CLS}>Customization Type *</label>
              <select value={form.customType} onChange={(e) => setForm({ ...form, customType: e.target.value })} className={SELECT_CLS}>
                <option>Name / Initials</option><option>Name + Date</option><option>Logo - Upload Below</option><option>Logo + Name</option><option>Message / Quote</option><option>No Customization - Plain</option>
              </select>
            </div>
            <div className="space-y-1"><label className={LABEL_CLS}>Your Text - Name / Initials / Message</label><input value={form.customText} onChange={(e) => setForm({ ...form, customText: e.target.value })} placeholder="e.g. A. Khan  /  AK  /  Happy Birthday" className={INPUT_CLS} /><p className="text-xs text-[#14110D]/60">Exactly as you want it on the product. Check spelling - same will be made.</p></div>
            <div className="space-y-1"><label className={LABEL_CLS}>Font / Logo Style</label>
              <select value={form.fontStyle} onChange={(e) => setForm({ ...form, fontStyle: e.target.value })} className={SELECT_CLS}>
                <option>Classic - Gold</option><option>Classic - Silver</option><option>Classic - Black / Debossed</option><option>Bold - Gold</option><option>Bold - Silver</option><option>As Per Uploaded Logo</option>
              </select>
            </div>
            <div className="space-y-1"><label className={LABEL_CLS}>Upload Logo / Design / Reference (Optional)</label><input type="file" multiple accept="image/*,.pdf,.ai,.eps,.svg" onChange={(e) => setFiles(Array.from(e.target.files || []).slice(0, 5))} className="w-full bg-white border border-[#E8E0D0] rounded px-4 py-2.5 text-xs text-[#14110D] file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#14110D] file:text-white" />{files.length > 0 && <p className="text-xs text-green-700">{files.map((f) => f.name).join(", ")}</p>}<p className="text-xs text-[#14110D]/60">Max 5 files. Large photo will auto-compress. AI / EPS / SVG / PDF / JPG / PNG accepted.</p></div>
          </div>

          <div className="border-t border-[#E8E0D0] pt-5 space-y-4">
            <p className="text-sm font-bold uppercase tracking-widest text-[#C9A96A]">4. Leather &amp; Colour</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1"><label className={LABEL_CLS}>Leather</label><select value={form.leather} onChange={(e) => setForm({ ...form, leather: e.target.value })} className={SELECT_CLS}><option>Full-Grain Cow Leather</option><option>Sheep Leather</option><option>Goat Leather</option><option>Suede Leather</option><option>Buffalo Leather</option><option>Not Sure - Recommend Me</option></select></div>
              <div className="space-y-1"><label className={LABEL_CLS}>Colour</label><select value={form.colour} onChange={(e) => setForm({ ...form, colour: e.target.value })} className={SELECT_CLS}>{colourSelectOptions.map((o) => (<option key={o}>{o}</option>))}</select></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1"><label className={LABEL_CLS}>Hardware</label><select value={form.hardware} onChange={(e) => setForm({ ...form, hardware: e.target.value })} className={SELECT_CLS}><option>Gold</option><option>Silver</option><option>Gunmetal / Black</option><option>Antique Brass</option></select></div>
              <div className="space-y-1"><label className={LABEL_CLS}>Lining</label><select value={form.lining} onChange={(e) => setForm({ ...form, lining: e.target.value })} className={SELECT_CLS}><option>Black</option><option>Brown</option><option>Custom Colour</option></select></div>
            </div>
            <div className="space-y-1"><label className={LABEL_CLS}>Packaging</label><select value={form.packaging} onChange={(e) => setForm({ ...form, packaging: e.target.value })} className={SELECT_CLS}><option>Gift Box + Dust Bag</option><option>Gift Box Only</option><option>Dust Bag Only</option><option>Polybag Only</option></select></div>
          </div>

          <div className="space-y-1"><label className={LABEL_CLS}>Message / Special Note</label><textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Anything else - placement, size of name, gift note..." className={INPUT_CLS} /></div>

          <div style={{ position: "absolute", left: "-9999px", height: 1, overflow: "hidden" }} aria-hidden="true"><label>Website</label><input type="text" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" /></div>

          <div className="bg-[#F5F1E8] border border-[#C9A96A]/40 rounded-xl p-4 space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#C9A96A] font-bold">Human Verification</p>
            <label className="flex items-center gap-3 cursor-pointer bg-white border border-[#E8E0D0] rounded-lg px-4 py-3"><input type="checkbox" checked={humanChecked} onChange={(e) => setHumanChecked(e.target.checked)} className="w-5 h-5 accent-[#C9A96A]" /><span className="text-sm text-[#14110D]">I&apos;m not a robot</span></label>
            <div className="flex items-center gap-3"><span className="text-sm bg-white border border-[#E8E0D0] rounded-lg px-4 py-3 whitespace-nowrap text-[#14110D]">{maths.a} + {maths.b} = ?</span><input type="number" value={mathsAnswer} onChange={(e) => setMathsAnswer(e.target.value)} placeholder="Answer" required className="flex-1 bg-white border border-[#E8E0D0] rounded-lg px-4 py-3 text-sm text-[#14110D] placeholder:text-[#14110D]/40 focus:border-[#C9A96A] focus:outline-none" /><button type="button" onClick={() => { setMaths(makeMaths()); setMathsAnswer(""); }} className="text-xs underline text-[#14110D]/70">New Q</button></div>
            {msg && <p className="text-xs text-red-500">{msg}</p>}
          </div>

          {uploadStatus && <p className="text-xs text-green-700 text-center">{uploadStatus}</p>}
          <button type="submit" disabled={sending} className="w-full bg-[#14110D] text-[#F5F1E8] font-bold text-xs uppercase tracking-widest py-4 rounded hover:bg-[#C9A96A] hover:text-[#14110D]">{sending ? "Uploading + Sending... Please Wait..." : "Send Customize Request -&gt;"}</button>
        </form>
      </div>
    </main>
  );
}

export default function CustomizePage() {
  return (
    <Suspense fallback={<main className="bg-[#F5F1E8] text-[#14110D] min-h-screen py-16 px-6 flex items-center justify-center"><p className="text-sm text-[#14110D]/70">Loading...</p></main>}>
      <CustomizeInner />
    </Suspense>
  );
}