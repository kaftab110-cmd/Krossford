// FOLDER: app/b2b
// FILE: page.tsx - KROSSFORD B2B / WHOLESALE - TRUST-FIRST - UPDATED 2026-12-09
// TRUST-FIRST 2026-12-09: Hero "Pehle Sample, Phir Bulk" + 4-Step Process + What You Get Before Bulk + What We Will NOT Do — login / form / ID-password system SAME hai, kuch delete nahi kiya.
// FIX 2026-12-09: "Shop Retail - 1 Piece" -> "Shop Retail - $99.99 Minimum". "Login To Wholesale Prices" -> "Login To Wholesale Quotation" (andar price nahi, quotation hai).
// LOCKED: No guessed prices - Price only on Written Quotation. Order only after Written Quotation + Sample Approval + Written Confirmation. B2B login is enquiry/quotation only, never payment/order confirmation. No fake reviews, no fake certificates, no "guaranteed / lifetime / 24/7 / cheapest".
"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { COUNTRIES } from "../../lib/data/countries";
import PhoneInput from "@/components/PhoneInput";
import { buildFullPhone } from "@/lib/data/phone-codes";

const WHATSAPP_NUMBER = "923030006759";

// SYSTEM GENERATED ID / PASSWORD - Buyer does not create anything manually
// Buyer requests access - system generates ID + Password automatically
const makeBuyerId = () => {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `KROSS-B2B-${n}`;
};
const makePassword = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let p = "";
  for (let i = 0; i < 8; i++) p += chars[Math.floor(Math.random() * chars.length)];
  return p;
};

// B2B PRODUCTS - NO HARDCODED PRICES - December 9, 2026 FIX
// PEHLE IS FILE ME ANDAZA PRICES HARDCODED THE: Jacket $45 / $38 / $32 / $27, Biker Suit $120 / $105 / $92 / $82, Bags $28 / $23 / $19 / $15
// YE GALAT THA - KROSSFORD RULE: Koi andaza / guess pricing nahi - Wholesale price SIRF Written Quotation me milega, Sample Approval ke baad
// Ab is file me koi price nahi hai - Sirf MOQ + Sample First + Timeline hai - Price Quotation se aayegi, Admin / Written Quotation se manage hogi
// "Pay 50% & Confirm Order" button bhi hataya - Pehle wo button Sample Approval ke baghair hi order confirm kar deta tha - Terms ke khilaaf tha
// Ab button hai: "Request Wholesale Quote" - Order confirm SIRF Sample Approval + Written Quotation + 50% Advance ke baad hoga
const B2B_PRODUCTS = [
  {
    name: "Leather Jacket - Biker / Bomber",
    img: "/images/biker-jacket.jpg",
    desc: "Full-Grain / Sheep Leather. Custom Logo, Sizes XS-3XL.",
    moq: "MOQ: 50+ Pcs",
    tag: "BEST FOR B2B",
    productType: "Leather Jacket",
    quantity: "50",
    unit: "Pcs",
  },
  {
    name: "Leather Biker Suit - 2 Piece",
    img: "/images/biker-suit.jpg",
    desc: "CE Protection Ready. Custom Fit, Team / Brand Orders.",
    moq: "MOQ: 25+ Sets",
    tag: "HIGH MARGIN",
    productType: "Biker Suit",
    quantity: "25",
    unit: "Sets",
  },
  {
    name: "Bags, Belts & Wallets - Bulk",
    img: "/images/leather-duffle-bag.jpg",
    desc: "Bags, Belts, Card Holders, Keychains. White Label Available.",
    moq: "MOQ: 100+ Pcs",
    tag: "WHITE LABEL",
    productType: "Bag",
    quantity: "100",
    unit: "Pcs",
  },
];

// TRUST-FIRST CONTENT - No fake claims, only real process
const TRUST_STEPS = [
  { no: "1", title: "Enquiry", desc: "Tum design, logo, colour aur quantity bhejo. Hum Written Quotation denge — price, MOQ, timeline sab likhit me.", tag: "No payment here" },
  { no: "2", title: "Sample First", desc: "Paid sample banta hai. Tum photo / video dekho ya physical sample approve karo. Bulk tabhi aage badhega jab sample approve ho.", tag: "Sample Approved = Green Signal" },
  { no: "3", title: "Written Confirmation", desc: "Sample approve hone ke baad Written Confirmation hoti hai. Uske baad hi 50% Advance. Zubani baat pe koi order nahi.", tag: "50% Advance + 50% Before Dispatch" },
  { no: "4", title: "Production + QC", desc: "30-45 Working Days After Order Confirmation (Sample Approved). Dispatch se pehle tumhe production + QC photos / video milenge.", tag: "Tumhari approval ke baghair dispatch nahi" },
];
const BEFORE_BULK = [
  { title: "Written Quotation", desc: "Price, MOQ, material, colour, timeline — sab likhit me. Koi guess price nahi." },
  { title: "Approved Sample", desc: "Jo sample approve hoga, bulk usi jaisa banega. Same material, same colour, same stitching." },
  { title: "QC Photos / Video", desc: "Dispatch se pehle tum apna maal dekh lo. Koi defect ho to dispatch se pehle bataya jayega." },
  { title: "Clear Export Terms", desc: "FOB (Standard), Incoterms 2020. CIF on request. Export via Pakistan Single Window through licensed clearing agent / freight forwarder." },
];
const WILL_NOT = [
  "Koi guess price nahi denge",
  "Sample approve hue baghair bulk shuru nahi karenge",
  "Tumhara design / logo kisi aur buyer ko nahi denge",
  "Koi “guaranteed” ya “lifetime” waada nahi karenge",
  "Tumhari price list me interfere nahi karenge",
  "Koi hidden charges nahi — delivery charges payment se pehle likhit me confirm honge",
];

// SECURITY NOTE: Ye localStorage wala B2B login sirf enquiry / demo ke liye hai - Real secure login nahi hai.
// Buyer ka password browser ke localStorage me save hota hai - Isko kabhi real payment / real order confirmation ke liye use mat karna.
// Real B2B order hamesha Written Quotation + Sample Approval + WhatsApp / Email confirmation se hoga.

function B2BPageInner() {
  const searchParams = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [emailStatus, setEmailStatus] = useState<"idle" | "sent" | "failed">("idle");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  // --- B2B LOGIN STATE - SYSTEM GENERATED ---
  const [buyer, setBuyer] = useState<any>(null);
  const [loginId, setLoginId] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [generated, setGenerated] = useState<{ id: string; pass: string } | null>(null);
  const [showRequest, setShowRequest] = useState(false);
  const [qtyMap, setQtyMap] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      const s = localStorage.getItem("krossford_b2b_session");
      if (s) {
        const sess = JSON.parse(s);
        const buyers = JSON.parse(localStorage.getItem("krossford_b2b_buyers") || "[]");
        const current = buyers.find((b: any) => b.buyerId === sess.buyerId);
        if (current && current.blocked) { localStorage.removeItem("krossford_b2b_session"); setBuyer(null); return; }
        setBuyer(sess);
      }
    } catch {}
  }, []);

  const [formData, setFormData] = useState({
    yourName: "",
    companyName: "",
    businessEmail: "",
    phone: "",
    altPhone: "",
    country: "United Kingdom",
    quantity: "100",
    productType: "Leather Jacket",
    otherProduct: "",
    whiteLabel: "Yes",
    message: "",
  });

  useEffect(() => {
    const p = searchParams.get("product");
    const qty = searchParams.get("qty");
    const color = searchParams.get("color");
    const design = searchParams.get("design");
    if (!p && !qty) return;
    setFormData((prev) => {
      let productType = prev.productType;
      let otherProduct = prev.otherProduct;
      if (p) {
        if (p.toLowerCase().includes("wallet")) productType = "Wallet";
        else if (p.toLowerCase().includes("jacket")) productType = "Leather Jacket";
        else if (p.toLowerCase().includes("suit")) productType = "Biker Suit";
        else if (p.toLowerCase().includes("belt")) productType = "Belt";
        else if (p.toLowerCase().includes("bag")) productType = "Bag";
        else if (p.toLowerCase().includes("card") || p.toLowerCase().includes("keychain")) productType = "Card Holder / Keychain";
        else { productType = "Others"; otherProduct = p; }
      }
      const msgParts = [];
      if (p) msgParts.push(`Product: ${p}`);
      if (color) msgParts.push(`Colour: ${color}`);
      if (design) msgParts.push(design);
      const prefillMsg = msgParts.join(" - ");
      return {
        ...prev,
        productType,
        otherProduct,
        quantity: qty || prev.quantity,
        message: prefillMsg ? (prev.message ? prev.message : `From Product Page - ${prefillMsg}. Please share wholesale quote.`) : prev.message,
      };
    });
  }, [searchParams]);

  useEffect(() => {
    if (formData.phone) setFormData((prev) => ({ ...prev, phone: buildFullPhone(prev.country, prev.phone) }));
    if (formData.altPhone) setFormData((prev) => ({ ...prev, altPhone: buildFullPhone(prev.country, prev.altPhone) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.country]);

  // --- LOGIN WITH SYSTEM GENERATED ID / PASSWORD ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const buyers = JSON.parse(localStorage.getItem("krossford_b2b_buyers") || "[]");
      const found = buyers.find((b: any) => b.buyerId === loginId.trim() && b.password === loginPass.trim());
      if (!found) { setLoginError("Wrong Buyer ID or Password. Please check your auto-generated ID / Password."); return; }
      if (found.blocked) { setLoginError("Your B2B account is BLOCKED. Please contact KROSSFORD on WhatsApp."); return; }
      localStorage.setItem("krossford_b2b_session", JSON.stringify(found));
      setBuyer(found);
    } catch { setLoginError("Login failed. Try again."); }
  };

  const handleLogout = () => {
    localStorage.removeItem("krossford_b2b_session");
    setBuyer(null);
    setLoginId("");
    setLoginPass("");
  };

  const handleGetQuote = (p: (typeof B2B_PRODUCTS)[number]) => {
    setFormData((prev) => ({ ...prev, productType: p.productType, quantity: p.quantity }));
    setSubmitted(false);
    setEmailStatus("idle");
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const getFinalProduct = () => {
    if (formData.productType === "Others") {
      return formData.otherProduct.trim() ? `Others - ${formData.otherProduct.trim()}` : "Others - Custom / Not Listed";
    }
    return formData.productType;
  };

  // --- REQUEST ACCESS - SYSTEM WILL GENERATE ID / PASSWORD ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalProduct = getFinalProduct();
    // SYSTEM GENERATES ID / PASSWORD - Buyer does not create anything manually
    const newId = makeBuyerId();
    const newPass = makePassword();
    const newBuyer = {
      buyerId: newId,
      password: newPass,
      name: formData.yourName,
      company: formData.companyName,
      email: formData.businessEmail,
      phone: formData.phone,
      country: formData.country,
      createdAt: Date.now(),
    };
    try {
      const buyers = JSON.parse(localStorage.getItem("krossford_b2b_buyers") || "[]");
      buyers.push(newBuyer);
      localStorage.setItem("krossford_b2b_buyers", JSON.stringify(buyers));
      localStorage.setItem("krossford_b2b_session", JSON.stringify(newBuyer));
      setBuyer(newBuyer);
    } catch {}
    setGenerated({ id: newId, pass: newPass });

    let emailOk = false;
    try {
      const qtyNum = parseInt(formData.quantity.replace(/[^0-9]/g, ""), 10) || 100;
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          lead: {
            source: "b2b-enquiry",
            enquiryType: "B2B",
            customerName: formData.yourName,
            yourName: formData.yourName,
            company: formData.companyName,
            email: formData.businessEmail,
            contact: formData.phone,
            phone: formData.phone,
            altPhone: formData.altPhone,
            country: formData.country,
            product: finalProduct,
            quantity: String(qtyNum),
            total: 0,
            message: `B2B Wholesale Inquiry\n\nYour Name: ${formData.yourName}\nCompany: ${formData.companyName}\nPhone: ${formData.phone || "Not given"}${formData.altPhone ? `\nAlternate: ${formData.altPhone}` : ""}\nCountry: ${formData.country}\nProduct Type: ${finalProduct}\nQuantity: ${formData.quantity}\nWhite Label: ${formData.whiteLabel}\nLogo: ${logoFile ? logoFile.name : "Not uploaded"}\n\nSYSTEM GENERATED B2B LOGIN:\nBuyer ID: ${newId}\nPassword: ${newPass}\n\nMessage:\n${formData.message || "Not given"}`,
            items: [{ title: finalProduct, quantity: qtyNum, notes: `White Label: ${formData.whiteLabel} | ${formData.message || ""}` }],
            paymentTerms: "Wholesale: 50% Advance, 50% Before Dispatch",
            shippingMethod: "FOB Standard, CIF on request - Incoterms 2020",
          },
        }),
      });
      const j: any = await res.json().catch(() => ({}));
      emailOk = res.ok && (j.success !== false);
    } catch (err) {
      console.error("B2B EMAIL FAILED:", err);
      emailOk = false;
    }
    setEmailStatus(emailOk ? "sent" : "failed");
    const msg = `Hello Krossford! NEW B2B / WHOLESALE INQUIRY\n\nYour Name: ${formData.yourName}\nCompany: ${formData.companyName}\nBusiness Email: ${formData.businessEmail}\nPhone / WhatsApp: ${formData.phone || "Not given"}${formData.altPhone ? `\nAlternate: ${formData.altPhone}` : ""}\nCountry: ${formData.country}\n\nProduct Type: ${finalProduct}\nEstimated Quantity: ${formData.quantity}\nWhite Label Needed: ${formData.whiteLabel}\nBrand Logo File: ${logoFile ? logoFile.name : "Not uploaded"}\n\nYOUR AUTO B2B LOGIN:\nBuyer ID: ${newId}\nPassword: ${newPass}\n\nMessage:\n${formData.message || "Not given"}\n\nPlease share Wholesale Quote in writing.\nPayment Terms: 50% Advance - 50% Before Dispatch\nSample First - Order confirmed only after Sample Approval\nBulk Production: 30-45 Working Days After Order Confirmation (Sample Approved)`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setEmailStatus("idle");
    setLogoFile(null);
    setGenerated(null);
    setFormData({
      yourName: "",
      companyName: "",
      businessEmail: "",
      phone: "",
      altPhone: "",
      country: "United Kingdom",
      quantity: "100",
      productType: "Leather Jacket",
      otherProduct: "",
      whiteLabel: "Yes",
      message: "",
    });
  };

  // --- IF LOGGED IN - SHOW WHOLESALE CATALOG - NO PRICES, QUOTATION ONLY ---
  if (buyer) {
    return (
      <main className="bg-black text-white min-h-screen py-16 px-6 sm:px-12">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-3 border-b border-zinc-800 pb-8">
            <span className="text-xs tracking-widest uppercase text-[#D4AF37] font-bold">KROSSFORD B2B Portal</span>
            <h1 className="text-3xl sm:text-4xl tracking-wider uppercase" style={{ fontFamily: "var(--font-brand)" }}>Welcome, {buyer.company || buyer.name}</h1>
            <p className="text-xs text-zinc-400">Buyer ID: <span className="text-[#D4AF37] font-bold">{buyer.buyerId}</span> • Wholesale Quotation On Request</p>
            <p className="text-xs text-zinc-400">Sample First • Order confirmed only after Sample Approval • 50% Advance — 50% Before Dispatch.</p>
            <button onClick={handleLogout} className="mt-3 border border-zinc-700 text-xs px-4 py-2 rounded hover:border-[#D4AF37] hover:text-[#D4AF37]">Logout</button>
          </div>

          {/* TRUST STRIP - LOGGED IN */}
          <div className="bg-zinc-950 border border-[#D4AF37]/40 rounded-xl p-5 text-center space-y-2">
            <p className="text-sm font-bold text-[#D4AF37]">Pehle Sample, Phir Bulk.</p>
            <p className="text-xs text-zinc-400 leading-relaxed">Bulk tabhi shuru hoga jab sample approve ho. Dispatch se pehle tumhe production + QC photos / video milenge. Tumhari approval ke baghair dispatch nahi hoga.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {B2B_PRODUCTS.map((p) => {
              const qty = qtyMap[p.name] ?? Number(p.quantity);
              return (
                <div key={p.name} className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden">
                  <div className="h-44 bg-zinc-900 overflow-hidden"><img src={p.img} alt={p.name} className="w-full h-full object-cover" /></div>
                  <div className="p-5 space-y-3">
                    <span className="text-xs tracking-widest uppercase text-[#D4AF37] font-semibold">{p.tag}</span>
                    <h3 className="text-sm uppercase tracking-wider">{p.name}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{p.desc}</p>
                    <div className="border border-[#D4AF37]/30 rounded-lg p-3 space-y-1 bg-black">
                      <p className="text-xs text-zinc-400">{p.moq} • White Label / Custom Logo Available</p>
                      <p className="text-xs text-[#D4AF37] font-bold">Price: On Written Quotation Only</p>
                      <p className="text-xs text-zinc-400">Higher quantity = Lower price. Final price depends on quantity, leather, design and logo — confirmed in writing before order.</p>
                    </div>
                    <div>
                      <label className="text-xs uppercase text-zinc-400">Quantity ({p.unit})</label>
                      <input type="number" min={Number(p.quantity)} value={qty} onChange={(e) => setQtyMap((prev) => ({ ...prev, [p.name]: Number(e.target.value) || Number(p.quantity) }))} className="w-full mt-1 bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm focus:border-[#D4AF37] focus:outline-none" />
                    </div>
                    <p className="text-xs text-zinc-400">Sample First • Bulk: 30-45 Working Days After Order Confirmation (Sample Approved)</p>
                    <a href={`/b2b?product=${encodeURIComponent(p.productType)}&qty=${qty}`} onClick={(e) => { e.preventDefault(); handleGetQuote(p); }} className="block text-center bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-widest px-3 py-3 rounded hover:bg-[#E8C15A]">Request Wholesale Quote →</a>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-center text-xs text-zinc-500">Prices will be managed from Admin Panel / Written Quotation. Sample Before Bulk • Bulk Production: 30-45 Working Days After Order Confirmation (Sample Approved) • Full Tracking</p>
        </div>
      </main>
    );
  }

  // --- IF NOT LOGGED IN - TRUST FIRST, THEN LOGIN + REQUEST ACCESS, NO PRICES ---
  return (
    <main className="bg-black text-white min-h-screen py-16 px-6 sm:px-12">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3 border-b border-zinc-800 pb-8">
          <span className="text-xs tracking-widest uppercase text-[#D4AF37] font-bold">KROSSFORD B2B Portal</span>
          <h1 className="text-3xl sm:text-4xl tracking-wider uppercase" style={{ fontFamily: "var(--font-brand)" }}>Pehle Sample, Phir Bulk.</h1>
          <p className="text-xs text-zinc-400 tracking-widest uppercase max-w-xl mx-auto">Wholesale access is by approval only. For serious bulk buyers only.</p>
          <p className="text-sm text-zinc-300 leading-relaxed max-w-2xl mx-auto">Bulk me sabse bara darr ye hota hai: “Advance de diya, maal kharab aa gaya to?” Isliye KROSSFORD me bulk ka order sample approve hone ke baad hi shuru hota hai. Tum pehle dekho, phir decide karo.</p>
          <p className="text-xs text-[#D4AF37]">Sample Before Bulk • 50% Advance - 50% Before Dispatch</p>
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 mt-4">
            <p className="text-xs text-zinc-300">Need Just 1 Piece? Retail price on Shop - No need to fill this form.</p>
            <a href="/shop" className="inline-block mt-2 bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded hover:bg-[#E8C15A]">Shop Retail - $99.99 Minimum →</a>
          </div>
        </div>

        {/* 4-STEP PROCESS */}
        <div className="space-y-4">
          <h2 className="text-center text-lg uppercase tracking-widest">How Bulk Order Works — 4 Clear Steps</h2>
          <p className="text-center text-xs text-zinc-400">Koi chhupa hua step nahi. Har step pe tumhe pata hoga paisa kahan hai aur maal kahan hai.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST_STEPS.map((s) => (
              <div key={s.no} className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-2">
                <p className="text-[#D4AF37] text-2xl font-bold">{s.no}</p>
                <p className="text-sm uppercase tracking-wider">{s.title}</p>
                <p className="text-xs text-zinc-400 leading-relaxed">{s.desc}</p>
                <p className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">{s.tag}</p>
              </div>
            ))}
          </div>
        </div>

        {/* WHAT YOU GET BEFORE BULK */}
        <div className="bg-zinc-950 border border-[#D4AF37]/40 rounded-xl p-6 space-y-4">
          <h2 className="text-center text-lg uppercase tracking-widest">Bulk Se Pehle Tumhe Kya Milega</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BEFORE_BULK.map((b) => (
              <div key={b.title} className="border border-zinc-800 rounded-lg p-3 space-y-1.5">
                <p className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">{b.title}</p>
                <p className="text-xs text-zinc-400 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* WHAT WE WILL NOT DO */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 space-y-4">
          <h2 className="text-center text-lg uppercase tracking-widest">Hum Kya NAHI Karenge</h2>
          <p className="text-center text-xs text-zinc-400">Apni limit khud batana hi sabse bara trust hai.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {WILL_NOT.map((w) => (
              <div key={w} className="border border-zinc-800 rounded-lg px-3 py-3 text-center"><p className="text-xs leading-relaxed">✕ {w}</p></div>
            ))}
          </div>
          <p className="text-center text-xs text-zinc-500 leading-relaxed">Sample / Small Orders: Courier — Standard, Express or Economy, Buyer chooses. Our responsibility is shipment from Pakistan only. VAT / Customs / Duty + clearance in your country is Buyer&apos;s responsibility. All terms confirmed in writing before dispatch.</p>
        </div>

        {/* LOGIN - SYSTEM GENERATED ID / PASSWORD */}
        <div className="bg-zinc-950 border border-[#D4AF37]/40 rounded-xl p-8 max-w-md mx-auto space-y-4">
          <h2 className="text-center text-lg uppercase tracking-widest">B2B Buyer Login</h2>
          <p className="text-center text-xs text-zinc-400">Login with your auto-generated Buyer ID + Password. You do not need to create anything manually.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div><label className="text-xs uppercase text-zinc-300">Buyer ID *</label><input value={loginId} onChange={(e) => setLoginId(e.target.value)} placeholder="e.g. KROSS-B2B-1234" required className="w-full mt-1 bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm focus:border-[#D4AF37] focus:outline-none" /></div>
            <div><label className="text-xs uppercase text-zinc-300">Password *</label><input type="password" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} placeholder="8 character password" required className="w-full mt-1 bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm focus:border-[#D4AF37] focus:outline-none" /></div>
            {loginError && <p className="text-xs text-red-400 text-center">{loginError}</p>}
            <button type="submit" className="w-full bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest py-3.5 rounded hover:bg-[#E8C15A]">Login To Wholesale Quotation →</button>
          </form>
          <button onClick={() => setShowRequest(!showRequest)} className="w-full text-center text-xs underline text-[#D4AF37]">{showRequest ? "Hide Request Form" : "No ID Yet? Request Wholesale Access →"}</button>
        </div>

        {submitted && generated && (
          <div className="bg-[#D4AF37]/10 border border-[#D4AF37] rounded-xl p-6 text-center space-y-3 max-w-md mx-auto">
            <p className="text-lg font-bold text-[#D4AF37]">Your B2B Login Ready!</p>
            <p className="text-xs text-zinc-300">System has generated your ID / Password automatically. Save it — you will login with this.</p>
            <div className="bg-black border border-zinc-800 rounded p-4 text-left space-y-1">
              <p className="text-sm">Buyer ID: <span className="font-bold text-[#D4AF37]">{generated.id}</span></p>
              <p className="text-sm">Password: <span className="font-bold text-[#D4AF37]">{generated.pass}</span></p>
            </div>
            <p className="text-xs text-zinc-400">This ID / Password has also been sent on WhatsApp + Email.</p>
            <button onClick={() => { setLoginId(generated.id); setLoginPass(generated.pass); setSubmitted(false); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="bg-[#D4AF37] text-black text-xs font-bold px-5 py-2.5 rounded">Use This ID To Login →</button>
          </div>
        )}

        {submitted && !generated && (
          <div className="bg-zinc-950 border border-[#D4AF37]/40 rounded-xl p-8 text-center space-y-3"><p className="text-lg uppercase">Request Received</p><p className="text-xs text-zinc-300">Our team will share quote in writing. {emailStatus === "sent" ? "Email + WhatsApp sent." : "Please press Send on WhatsApp."}</p><button onClick={handleReset} className="bg-[#D4AF37] text-black text-xs px-5 py-3 rounded">Submit Another</button></div>
        )}

        {showRequest && !submitted && (
          <form ref={formRef} onSubmit={handleSubmit} className="bg-zinc-950 border border-zinc-800 rounded-xl p-8 space-y-6 scroll-mt-24">
            <h3 className="text-center text-sm uppercase tracking-widest">Request Wholesale Access — System Will Generate Your ID / Password</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-300">Your Name *</label><input type="text" required placeholder="Your Full Name" value={formData.yourName} onChange={(e) => setFormData({ ...formData, yourName: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-xs text-white focus:border-[#D4AF37] focus:outline-none" /></div>
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-300">Company Name *</label><input type="text" required placeholder="Your Company Name" value={formData.companyName} onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-xs text-white focus:border-[#D4AF37] focus:outline-none" /></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-300">Business Email *</label><input type="email" required placeholder="you@company.com" value={formData.businessEmail} onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-xs text-white focus:border-[#D4AF37] focus:outline-none" /></div>
              <div className="space-y-2"><PhoneInput country={formData.country} value={formData.phone} onChange={(v) => setFormData({ ...formData, phone: v })} label="Phone / WhatsApp" placeholder="3001234567" required={false} /></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-300">Country / Target Market</label><select value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-xs text-white focus:border-[#D4AF37] focus:outline-none">{COUNTRIES.map((c, i) => <option key={`${c}-${i}`} value={c}>{c}</option>)}</select></div>
              <div className="space-y-2"><PhoneInput country={formData.country} value={formData.altPhone} onChange={(v) => setFormData({ ...formData, altPhone: v })} label="Alternate Number (Optional)" placeholder="3001234567" required={false} name="altPhone" /></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-300">Estimated Quantity</label><select value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-xs text-white focus:border-[#D4AF37] focus:outline-none"><option value="25">25 Units - Biker Suit</option><option value="50">50 Units</option><option value="100">100 Units</option><option value="500">500 Units</option><option value="1000+">1000+ Units</option></select></div>
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-300">Product Type</label><select value={formData.productType} onChange={(e) => setFormData({ ...formData, productType: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-xs text-white focus:border-[#D4AF37] focus:outline-none"><option value="Leather Jacket">Leather Jacket</option><option value="Biker Suit">Biker Suit - 2 Piece</option><option value="Belt">Belt</option><option value="Bag">Bag</option><option value="Wallet">Wallet</option><option value="Card Holder / Keychain">Card Holder / Keychain - Bulk</option><option value="Others">Others - Custom / Not Listed</option></select>
                {formData.productType === "Others" && (<input type="text" required placeholder="Please specify your product" value={formData.otherProduct} onChange={(e) => setFormData({ ...formData, otherProduct: e.target.value })} className="w-full bg-zinc-900 border border-[#D4AF37]/60 rounded px-4 py-3 text-xs text-white focus:border-[#D4AF37] focus:outline-none mt-2" />)}
              </div>
            </div>
            <div className="space-y-2"><label className="text-xs uppercase text-zinc-300">White Label Needed?</label><div className="flex items-center gap-6 pt-3 text-xs"><label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="whiteLabel" value="Yes" checked={formData.whiteLabel === "Yes"} onChange={(e) => setFormData({ ...formData, whiteLabel: e.target.value })} className="accent-[#D4AF37]" /><span>Yes</span></label><label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="whiteLabel" value="No" checked={formData.whiteLabel === "No"} onChange={(e) => setFormData({ ...formData, whiteLabel: e.target.value })} className="accent-[#D4AF37]" /><span>No</span></label></div></div>
            <div className="space-y-2"><label className="text-xs uppercase text-zinc-300">Brand Logo Upload (Optional)</label><input type="file" accept="image/*" onChange={(e) => setLogoFile(e.target.files?.[0] || null)} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-2.5 text-xs text-zinc-400 file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#D4AF37] file:text-black hover:file:bg-[#E8C15A]" />{logoFile && <p className="text-xs text-green-400">✅ {logoFile.name}</p>}</div>
            <div className="space-y-2"><label className="text-xs uppercase text-zinc-300">Project Specifications &amp; Message</label><textarea rows={4} placeholder="Mention sizing, finish, timeline..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded p-4 text-xs text-white focus:border-[#D4AF37] focus:outline-none" /></div>
            <button type="submit" className="w-full bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest py-4 rounded hover:bg-[#E8C15A] transition-colors">Request Access — System Will Generate My ID / Password →</button>
            <p className="text-center text-xs text-zinc-500">System will generate ID / Password automatically — you do not need to do anything manually. 50% Advance - 50% Before Dispatch • Bulk Production: 30-45 Working Days After Order Confirmation (Sample Approved)</p>
          </form>
        )}
      </div>
    </main>
  );
}

export default function B2BPage() {
  return (
    <Suspense fallback={<main className="bg-black text-white min-h-screen flex items-center justify-center text-sm">Loading B2B Form...</main>}>
      <B2BPageInner />
    </Suspense>
  );
}