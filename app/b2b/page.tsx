// FOLDER: app/b2b
// FILE: page.tsx - KROSSFORD B2B / WHOLESALE - UPDATED 2026-12-13
// FIX 2026-12-13 NEW ENQUIRY: Logged-in buyer view me NEW ENQUIRY button. Product naam + image + sizes + customer demand (hide type, kitne pieces) ke saath. Email + WhatsApp dono pe jayega.
// FIX 2026-12-13 AUTO-COMPRESS: Badi image khud compress hoke jayegi. Chhoti image original jayegi. PDF / AI / DOC compress nahi hoga.
// FIX 2026-12-13 B2B (5): Password SHOW / HIDE eye button - Login + Signup + Reset New + Reset Confirm. IMAGE UPLOAD - Logo + Reference + Tech Pack asli files base64 ban ke /api/lead email ke saath attachments me jayengi.
// FLOW: Signup + Human Verify -> AUTO-APPROVED (Google Sheet) -> Login with Email + Password. No Buyer ID.
// LOCKED: No guessed prices - Price only on Written Quotation. B2B login is enquiry/quotation only, never payment/order confirmation. No fake reviews, no fake certificates, no "guaranteed / lifetime / 24/7 / cheapest".
// ENGLISH ONLY: No Roman Urdu on customer-facing UI.
"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { COUNTRIES } from "../../lib/data/countries";
import PhoneInput from "@/components/PhoneInput";
import { buildFullPhone } from "@/lib/data/phone-codes";

const WHATSAPP_NUMBER = "923030006759";

const B2B_API_URL =
  "https://script.google.com/macros/s/AKfycbzdx1auaXUlX77jiIMueMOIWch0b15fAzflgHrS7Ol9eMMpPOCdVpAUa1qPeZ4QdbIC/exec";

async function callB2BApi(data: Record<string, string>) {
  const body = new URLSearchParams(data);
  const res = await fetch(B2B_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  return res.json();
}

function makeEnquiryRef() {
  const y = new Date().getFullYear();
  const n = Math.floor(1000 + Math.random() * 9000);
  return `KF-${y}-${n}`;
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("File read failed: " + file.name));
    reader.readAsDataURL(file);
  });
}

// AUTO-COMPRESS: Sirf image compress hogi. Chhoti image waisi hi rahegi. PDF / AI / DOC ko haath nahi lagayega.
async function compressImageFile(file: File): Promise<{ file: File; wasCompressed: boolean; oldKB: number; newKB: number }> {
  const oldKB = Math.round(file.size / 1024);
  if (!file.type.startsWith("image/")) return { file, wasCompressed: false, oldKB, newKB: oldKB };
  if (file.size <= 1.5 * 1024 * 1024) return { file, wasCompressed: false, oldKB, newKB: oldKB };
  try {
    const bitmap = await createImageBitmap(file);
    const maxSide = 1920;
    let w = bitmap.width;
    let h = bitmap.height;
    if (w > maxSide || h > maxSide) {
      const scale = Math.min(maxSide / w, maxSide / h);
      w = Math.round(w * scale);
      h = Math.round(h * scale);
    }
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return { file, wasCompressed: false, oldKB, newKB: oldKB };
    ctx.drawImage(bitmap, 0, 0, w, h);
    let quality = 0.82;
    let blob: Blob | null = null;
    for (let i = 0; i < 2; i++) {
      blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/jpeg", quality));
      if (!blob) break;
      if (blob.size <= 1.5 * 1024 * 1024) break;
      quality = 0.68;
    }
    if (!blob) return { file, wasCompressed: false, oldKB, newKB: oldKB };
    const newName = file.name.replace(/\.(png|webp|heic|heif)$/i, ".jpg");
    const newFile = new File([blob], newName, { type: "image/jpeg", lastModified: Date.now() });
    const newKB = Math.round(newFile.size / 1024);
    if (newFile.size >= file.size) return { file, wasCompressed: false, oldKB, newKB: oldKB };
    return { file: newFile, wasCompressed: true, oldKB, newKB };
  } catch {
    return { file, wasCompressed: false, oldKB, newKB: oldKB };
  }
}

const B2B_PRODUCTS = [
  { name: "Leather Jacket - Biker / Bomber", img: "/images/biker-jacket.jpg", desc: "Full-Grain / Sheep Leather. Custom Logo, Sizes XS-3XL.", moq: "MOQ: 50+ Pcs", tag: "BEST FOR B2B", productType: "Leather Jacket", quantity: "50", unit: "Pcs" },
  { name: "Leather Biker Suit - 2 Piece", img: "/images/biker-suit.jpg", desc: "CE Protection Ready. Custom Fit, Team / Brand Orders.", moq: "MOQ: 25+ Sets", tag: "HIGH MARGIN", productType: "Biker Suit", quantity: "25", unit: "Sets" },
  { name: "Bags, Belts & Wallets - Bulk", img: "/images/leather-duffle-bag.jpg", desc: "Bags, Belts, Card Holders, Keychains. White Label Available.", moq: "MOQ: 100+ Pcs", tag: "WHITE LABEL", productType: "Bag", quantity: "100", unit: "Pcs" },
];

const TRUST_STEPS = [
  { no: "1", title: "Design Brief + Design Pack", desc: "Send your Design Brief + Logo Artwork + Reference Photos / Tech Pack. We will review and share a Written Quotation — price, MOQ and timeline, all in writing.", tag: "No payment here" },
  { no: "2", title: "Spec Confirmation", desc: "We confirm leather, colour, dimensions, hardware, lining, logo placement and packaging in writing. Nothing moves forward on guesswork.", tag: "Written Spec = Locked Spec" },
  { no: "3", title: "Sample First", desc: "A paid sample is made first. Check photos / video or approve the physical sample. Bulk moves forward only after the sample is approved.", tag: "Sample Approved = Green Signal" },
  { no: "4", title: "Written Confirmation + Production", desc: "After sample approval, Written Confirmation is shared. Only then is 50% Advance due. Production: 30-45 Working Days After Order Confirmation (Sample Approved).", tag: "50% Advance + 50% Before Dispatch" },
];
const BEFORE_BULK = [
  { title: "Written Quotation", desc: "Price, MOQ, material, colour, timeline — all in writing. No guessed price." },
  { title: "Approved Sample", desc: "Bulk will match the approved sample. Same material, same colour, same stitching." },
  { title: "QC Photos / Video", desc: "Before dispatch, check your goods. Any defect is reported before dispatch, not after." },
  { title: "Clear Export Terms", desc: "FOB (Standard), Incoterms 2020. CIF on request. Export via Pakistan Single Window through licensed clearing agent / freight forwarder." },
];
const WILL_NOT = [
  "We will not share a guessed price",
  "We will not start bulk without an approved sample",
  "We will not share your design / logo with any other buyer",
  "We will not make any guaranteed or lifetime promises",
  "We will not interfere in your price list",
  "No hidden charges — delivery charges are confirmed in writing before payment",
];

function makeMaths() {
  const a = Math.floor(Math.random() * 8) + 2;
  const b = Math.floor(Math.random() * 8) + 2;
  return { a, b, ans: a + b };
}

function B2BPageInner() {
  const searchParams = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [enquiryRef, setEnquiryRef] = useState("");
  const [emailStatus, setEmailStatus] = useState<"idle" | "sent" | "failed">("idle");
  const [logoFiles, setLogoFiles] = useState<File[]>([]);
  const [refFiles, setRefFiles] = useState<File[]>([]);
  const [techPackFile, setTechPackFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState("");
  const [compressInfo, setCompressInfo] = useState("");
  const [uploading, setUploading] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  const [buyer, setBuyer] = useState<any>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [showRequest, setShowRequest] = useState(false);
  const [qtyMap, setQtyMap] = useState<Record<string, number>>({});

  // NEW ENQUIRY - LOGGED IN VIEW ONLY
  const [showNewEnquiry, setShowNewEnquiry] = useState(false);
  const [newEnquirySent, setNewEnquirySent] = useState(false);
  const [newEnquiryRef, setNewEnquiryRef] = useState("");
  const [newEnquirySending, setNewEnquirySending] = useState(false);
  const [newEnquiryMsg, setNewEnquiryMsg] = useState("");
  const [newEnquiryFiles, setNewEnquiryFiles] = useState<File[]>([]);
  const [newEnquiry, setNewEnquiry] = useState({
    product: "Leather Jacket - Biker / Bomber",
    hideType: "Full-Grain Cow Leather",
    quantity: "100",
    sizes: "XS-3XL",
    sizeBreakdown: "",
    colour: "Black",
    dimensions: "",
    hardware: "Gold - Zipper / Buckle",
    lining: "Satin - Black",
    logoPlacement: "Chest - Left",
    logoSize: "Small - Gold",
    packaging: "Gift Box + Dust Bag",
    targetDate: "",
    message: "",
    whiteLabel: "Yes",
  });
  const selectedNewProduct = B2B_PRODUCTS.find((p) => p.name === newEnquiry.product) || B2B_PRODUCTS[0];

  const [showForgot, setShowForgot] = useState(false);
  const [forgotStep, setForgotStep] = useState<1 | 2>(1);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotCode, setForgotCode] = useState("");
  const [forgotNewPass, setForgotNewPass] = useState("");
  const [forgotConfirmPass, setForgotConfirmPass] = useState("");
  const [showForgotNewPass, setShowForgotNewPass] = useState(false);
  const [showForgotConfirmPass, setShowForgotConfirmPass] = useState(false);
  const [forgotMsg, setForgotMsg] = useState("");
  const [forgotError, setForgotError] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [forgotDone, setForgotDone] = useState(false);

  const [humanChecked, setHumanChecked] = useState(false);
  const [maths, setMaths] = useState({ a: 2, b: 3, ans: 5 });
  const [mathsAnswer, setMathsAnswer] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [verifyError, setVerifyError] = useState("");
  const formStartTimeRef = useRef<number>(0);

  useEffect(() => {
    setMaths(makeMaths());
    formStartTimeRef.current = Date.now();
    try {
      const s = localStorage.getItem("krossford_b2b_session");
      if (s) setBuyer(JSON.parse(s));
    } catch {}
  }, []);

  const [formData, setFormData] = useState({
    yourName: "", companyName: "", businessEmail: "", password: "", phone: "", altPhone: "",
    country: "United Kingdom", quantity: "100", productType: "Leather Jacket", otherProduct: "", whiteLabel: "Yes", message: "",
    leatherType: "Full-Grain Cow Leather", colour: "Black", dimensions: "", hardware: "Gold - Zipper / Buckle",
    lining: "Satin - Black", logoPlacement: "Chest - Left", logoSize: "Small - Gold", packaging: "Gift Box + Dust Bag",
    qtyBreakdown: "", targetDate: "", techPackStatus: "No Tech Pack - Please Make It For Me",
  });
  const [showSignupPass, setShowSignupPass] = useState(false);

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
      return { ...prev, productType, otherProduct, quantity: qty || prev.quantity, colour: color || prev.colour, message: prefillMsg ? (prev.message ? prev.message : `From Product Page - ${prefillMsg}. Please share wholesale quote.`) : prev.message };
    });
  }, [searchParams]);

  useEffect(() => {
    if (formData.phone) setFormData((prev) => ({ ...prev, phone: buildFullPhone(prev.country, prev.phone) }));
    if (formData.altPhone) setFormData((prev) => ({ ...prev, altPhone: buildFullPhone(prev.country, prev.altPhone) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.country]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const r = await callB2BApi({ action: "login", email: loginEmail.trim(), password: loginPass.trim() });
      if (!r.ok) { setLoginError(r.error || "Wrong Email or Password. Please check and try again."); setLoginLoading(false); return; }
      const found = r.buyer;
      if (found.status === "blocked") { setLoginError("Your B2B account is BLOCKED. Please contact KROSSFORD on WhatsApp."); setLoginLoading(false); return; }
      if (found.status === "pending") { setLoginError("Your request is PENDING approval. Please wait for WhatsApp / Email confirmation."); setLoginLoading(false); return; }
      if (found.status !== "approved") { setLoginError("Your request is PENDING approval. Please wait."); setLoginLoading(false); return; }
      localStorage.setItem("krossford_b2b_session", JSON.stringify(found));
      setBuyer(found);
    } catch { setLoginError("Login failed. Try again."); }
    setLoginLoading(false);
  };

  const handleForgotSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotMsg("");
    setForgotError("");
    if (!forgotEmail.trim()) { setForgotError("Please enter your registered Email."); return; }
    setForgotLoading(true);
    try {
      const r: any = await callB2BApi({ action: "forgot_password_request", email: forgotEmail.trim().toLowerCase() });
      console.log("FORGOT RESPONSE:", r);
      if (r && r.ok) {
        setForgotSent(true);
        setForgotStep(2);
        setForgotMsg("6-digit code sent to your Email. Please check Inbox / Spam. Enter code + new password below.");
      } else {
        setForgotStep(1);
        setForgotSent(false);
        setForgotError(r?.error || "Code could not be sent automatically. Please tap WhatsApp below - we will send you a code / new password.");
      }
    } catch {
      setForgotStep(1);
      setForgotSent(false);
      setForgotError("Could not reach server. Please tap WhatsApp below - we will send you a code / new password.");
    }
    setForgotLoading(false);
  };

  const handleForgotVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotMsg("");
    setForgotError("");
    if (!forgotCode.trim() || forgotCode.trim().length !== 6) { setForgotError("Please enter the 6-digit code from your Email."); return; }
    if (!forgotNewPass || forgotNewPass.length < 6) { setForgotError("New password must be minimum 6 characters."); return; }
    if (forgotNewPass !== forgotConfirmPass) { setForgotError("New Password and Confirm Password do not match."); return; }
    setForgotLoading(true);
    try {
      const r: any = await callB2BApi({ action: "reset_password_with_code", email: forgotEmail.trim().toLowerCase(), code: forgotCode.trim(), newPassword: forgotNewPass });
      if (r && r.ok) {
        setForgotDone(true);
        setForgotMsg("Password reset successful! Now login above with your Email + New Password.");
        setLoginEmail(forgotEmail.trim().toLowerCase());
        setLoginPass("");
      } else {
        setForgotError(r?.error || "Wrong / Expired code. Please tap Resend Code or WhatsApp.");
      }
    } catch {
      setForgotError("Reset failed. Please try again or tap WhatsApp.");
    }
    setForgotLoading(false);
  };

  const handleForgotResend = async () => {
    setForgotError("");
    setForgotMsg("");
    setForgotLoading(true);
    try {
      const r: any = await callB2BApi({ action: "forgot_password_request", email: forgotEmail.trim().toLowerCase() });
      if (r && r.ok) setForgotMsg("New code sent to your Email. Please check Inbox / Spam.");
      else setForgotError(r?.error || "Could not resend automatically. Please tap WhatsApp below.");
    } catch { setForgotError("Could not resend. Please tap WhatsApp below."); }
    setForgotLoading(false);
  };

  const handleForgotWhatsApp = () => {
    const msg = `Hello Krossford! B2B PASSWORD RESET REQUEST\n\nEmail: ${forgotEmail.trim() || loginEmail.trim() || "Not given"}\n\nI forgot my B2B password. Please send me a 6-digit code / new password on Email / WhatsApp.\n\nMy old password is not working.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const resetForgotAll = () => {
    setShowForgot(false);
    setForgotStep(1);
    setForgotEmail("");
    setForgotCode("");
    setForgotNewPass("");
    setForgotConfirmPass("");
    setForgotMsg("");
    setForgotError("");
    setForgotSent(false);
    setForgotDone(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("krossford_b2b_session");
    setBuyer(null);
    setLoginEmail("");
    setLoginPass("");
    setShowNewEnquiry(false);
    setNewEnquirySent(false);
  };

  const handleGetQuote = (p: (typeof B2B_PRODUCTS)[number]) => {
    const qty = qtyMap[p.name] ?? Number(p.quantity);
    setFormData((prev) => ({ ...prev, productType: p.productType, quantity: String(qty) }));
    setSubmitted(false);
    setEmailStatus("idle");
    if (buyer) {
      const ref = makeEnquiryRef();
      const msg = `Hello Krossford! B2B WHOLESALE QUOTE REQUEST - ${ref}\n\nName: ${buyer.name || ""}\nCompany: ${buyer.company || ""}\nEmail: ${buyer.email || ""}\nPhone: ${buyer.phone || "On file"}\nCountry: ${buyer.country || ""}\n\nProduct: ${p.name}\nQuantity: ${qty} ${p.unit}\nWhite Label: Yes - Custom Logo\n\nPlease share Written Quotation - price, MOQ and timeline in writing.\nSample First - Order confirmed only after Sample Approval\nBulk Production: 30-45 Working Days After Order Confirmation (Sample Approved)`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
      return;
    }
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  // NEW ENQUIRY - CARD SE KHULEGA TO PRODUCT PEHLE SE SELECT HOGA
  const openNewEnquiry = (productName?: string, qty?: number) => {
    if (productName) setNewEnquiry((prev) => ({ ...prev, product: productName, quantity: qty ? String(qty) : prev.quantity }));
    setNewEnquirySent(false);
    setNewEnquiryMsg("");
    setShowNewEnquiry(true);
    setTimeout(() => document.getElementById("new-enquiry-form")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const handleNewEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewEnquiryMsg("");
    if (!newEnquiry.quantity || Number(newEnquiry.quantity) < 1) { setNewEnquiryMsg("Please enter quantity - how many pieces do you need?"); return; }
    setNewEnquirySending(true);
    const ref = makeEnquiryRef();
    setNewEnquiryRef(ref);
    const originalFiles = [...newEnquiryFiles];
    let finalFiles: File[] = originalFiles;
    try {
      const results = await Promise.all(originalFiles.map((f) => compressImageFile(f)));
      finalFiles = results.map((r) => r.file);
    } catch { finalFiles = originalFiles; }
    const brief = `NEW ENQUIRY (Logged-in Buyer) - ${ref}\n\nName: ${buyer?.name || ""}\nCompany: ${buyer?.company || ""}\nEmail: ${buyer?.email || ""}\nPhone: ${buyer?.phone || "On file"}\nCountry: ${buyer?.country || ""}\n\n--- CUSTOMER DEMAND ---\nProduct: ${newEnquiry.product}\nHide / Leather Type: ${newEnquiry.hideType}\nQuantity Needed: ${newEnquiry.quantity} Pcs\nSizes: ${newEnquiry.sizes}\nSize Breakdown: ${newEnquiry.sizeBreakdown || "Not given"}\nColour: ${newEnquiry.colour}\nDimensions: ${newEnquiry.dimensions || "Standard"}\nHardware: ${newEnquiry.hardware}\nLining: ${newEnquiry.lining}\nLogo Placement: ${newEnquiry.logoPlacement}\nLogo Size / Colour: ${newEnquiry.logoSize}\nPackaging: ${newEnquiry.packaging}\nWhite Label: ${newEnquiry.whiteLabel}\nTarget Delivery Date: ${newEnquiry.targetDate || "Not given"}\n\n--- MESSAGE ---\n${newEnquiry.message || "Not given"}`;
    let emailOk = false;
    try {
      const attachments: { filename: string; content: string; contentType: string }[] = [];
      for (const f of finalFiles) {
        const dataUrl = await fileToBase64(f);
        attachments.push({ filename: f.name, content: dataUrl, contentType: f.type || "application/octet-stream" });
      }
      const qtyNum = parseInt(String(newEnquiry.quantity).replace(/[^0-9]/g, ""), 10) || 1;
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          attachments,
          lead: {
            source: "b2b-enquiry", enquiryType: "B2B", customerName: buyer?.name || "", yourName: buyer?.name || "",
            company: buyer?.company || "", email: buyer?.email || "", contact: buyer?.phone || "", phone: buyer?.phone || "",
            country: buyer?.country || "", product: newEnquiry.product, quantity: String(qtyNum), total: 0,
            message: `B2B New Enquiry - Logged-in Buyer\nEnquiry Reference: ${ref}\n\n${brief}`,
            items: [{ title: newEnquiry.product, quantity: qtyNum, notes: `Ref: ${ref} | Hide: ${newEnquiry.hideType} | Sizes: ${newEnquiry.sizes} | Breakdown: ${newEnquiry.sizeBreakdown || "-"} | White Label: ${newEnquiry.whiteLabel}` }],
            paymentTerms: "Wholesale: 50% Advance, 50% Before Dispatch",
            shippingMethod: "FOB Standard, CIF on request - Incoterms 2020",
          },
        }),
      });
      const j: any = await res.json().catch(() => ({}));
      emailOk = res.ok && (j.success !== false);
    } catch { emailOk = false; }
    setNewEnquirySending(false);
    setNewEnquirySent(true);
    const msg = `Hello Krossford! NEW B2B ENQUIRY - ${ref}\n\n${brief}\n\nFiles sent by Email: ${finalFiles.length} file(s) with Reference ${ref}.\nPlease share Written Quotation - price, MOQ and timeline in writing.\nSample First - Order confirmed only after Sample Approval`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    setNewEnquiryMsg(emailOk ? "Enquiry sent - Email + 【entity-WhatsApp¦canonical_name=WhatsApp】." : "Enquiry sent on WhatsApp. Please check Email.");
  };

  const getFinalProduct = () => {
    if (formData.productType === "Others") return formData.otherProduct.trim() ? `Others - ${formData.otherProduct.trim()}` : "Others - Custom / Not Listed";
    return formData.productType;
  };

  const buildDesignBrief = (files: File[], ref: string) => {
    const logoNames = logoFiles.length ? logoFiles.map((f) => `${f.name}`).join(", ") : "Not uploaded";
    const refNames = refFiles.length ? refFiles.map((f) => `${f.name}`).join(", ") : "Not uploaded";
    const techName = techPackFile ? `${techPackFile.name}` : "Not uploaded";
    return `ENQUIRY REFERENCE: ${ref}\n\n--- DESIGN BRIEF ---\nProduct: ${getFinalProduct()}\nLeather Type: ${formData.leatherType}\nColour: ${formData.colour}\nDimensions / Size Run: ${formData.dimensions || "Not given - Standard Size"}\nHardware: ${formData.hardware}\nLining: ${formData.lining}\nLogo Placement: ${formData.logoPlacement}\nLogo Size / Colour: ${formData.logoSize}\nPackaging: ${formData.packaging}\nQuantity: ${formData.quantity}\nQuantity Breakdown (Colour / Size): ${formData.qtyBreakdown || "Not given"}\nTarget Delivery Date: ${formData.targetDate || "Not given"}\nTech Pack: ${formData.techPackStatus}\nWhite Label: ${formData.whiteLabel}\n\n--- DESIGN PACK FILES (Attached to Email) ---\nLogo Artwork Files: ${logoNames}\nReference Photo / Sketch Files: ${refNames}\nTech Pack / Spec Sheet File: ${techName}\nFinal Files Sent (${files.length}): ${files.map((f) => `${f.name} (${(f.size / 1024).toFixed(0)} KB)`).join(", ")}\n\n--- MESSAGE ---\n${formData.message || "Not given"}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setVerifyError("");
    setUploadStatus("");
    setCompressInfo("");
    if (honeypot.trim() !== "") { setVerifyError("Verification failed. Please try again."); return; }
    if (!humanChecked) { setVerifyError("Please tick 'I'm not a robot' first."); return; }
    if (parseInt(mathsAnswer.trim(), 10) !== maths.ans) {
      setVerifyError("Wrong answer. Please try again.");
      setMaths(makeMaths());
      setMathsAnswer("");
      return;
    }
    if (formStartTimeRef.current && Date.now() - formStartTimeRef.current < 3000) { setVerifyError("Please wait a moment and try again."); return; }
    const originalFiles: File[] = [...logoFiles, ...refFiles, ...(techPackFile ? [techPackFile] : [])];
    const originalTotal = originalFiles.reduce((s, f) => s + f.size, 0);
    if (originalTotal > 30 * 1024 * 1024) { setVerifyError("Total files too large - max 30MB total. Please remove some files or send rest on WhatsApp."); return; }
    const finalProduct = getFinalProduct();
    const ref = makeEnquiryRef();
    setEnquiryRef(ref);
    setUploading(true);
    setUploadStatus(originalFiles.length ? "Optimizing images... Please wait, do not close." : "");
    let finalFiles: File[] = originalFiles;
    try {
      const results = await Promise.all(originalFiles.map((f) => compressImageFile(f)));
      finalFiles = results.map((r) => r.file);
      const compressedOnes = results.filter((r) => r.wasCompressed);
      if (compressedOnes.length) {
        setCompressInfo(`Auto-compressed ${compressedOnes.length} image(s): ${compressedOnes.map((r) => `${r.file.name} ${(r.oldKB / 1024).toFixed(1)}MB → ${(r.newKB / 1024).toFixed(1)}MB`).join(", ")}`);
      }
    } catch {
      finalFiles = originalFiles;
    }
    const brief = buildDesignBrief(finalFiles, ref);
    try {
      const r = await callB2BApi({
        action: "signup",
        email: formData.businessEmail.toLowerCase().trim(),
        password: formData.password,
        name: formData.yourName,
        company: formData.companyName,
        phone: formData.phone,
        country: formData.country,
        product: finalProduct,
        quantity: formData.quantity,
        whiteLabel: formData.whiteLabel,
        message: `${brief} | Alt Phone: ${formData.altPhone || "Not given"} | Files Attached: ${finalFiles.length}`,
      });
      if (!r.ok) { setUploading(false); alert(r.error || "Signup failed. Please try again."); return; }
    } catch (err) {
      console.error("B2B SHEET SIGNUP FAILED:", err);
      setUploading(false);
      alert("Connection failed. Please try again.");
      return;
    }
    let emailOk = false;
    try {
      setUploadStatus(finalFiles.length ? `Sending ${finalFiles.length} file(s) with email... Please wait.` : "");
      const attachments: { filename: string; content: string; contentType: string }[] = [];
      for (const f of finalFiles) {
        const dataUrl = await fileToBase64(f);
        attachments.push({ filename: f.name, content: dataUrl, contentType: f.type || "application/octet-stream" });
      }
      const qtyNum = parseInt(formData.quantity.replace(/[^0-9]/g, ""), 10) || 100;
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          attachments: attachments,
          lead: {
            source: "b2b-enquiry", enquiryType: "B2B", customerName: formData.yourName, yourName: formData.yourName,
            company: formData.companyName, email: formData.businessEmail, contact: formData.phone, phone: formData.phone,
            altPhone: formData.altPhone, country: formData.country, product: finalProduct, quantity: String(qtyNum), total: 0,
            message: `B2B Signup - AUTO-APPROVED (Google Sheet)\nEnquiry Reference: ${ref}\n\nName: ${formData.yourName}\nCompany: ${formData.companyName}\nEmail: ${formData.businessEmail}\nPhone: ${formData.phone || "Not given"}${formData.altPhone ? `\nAlternate: ${formData.altPhone}` : ""}\nCountry: ${formData.country}\n\n${brief}`,
            items: [{ title: finalProduct, quantity: qtyNum, notes: `Ref: ${ref} | White Label: ${formData.whiteLabel} | ${formData.message || ""}` }],
            paymentTerms: "Wholesale: 50% Advance, 50% Before Dispatch",
            shippingMethod: "FOB Standard, CIF on request - Incoterms 2020",
          },
        }),
      });
      const j: any = await res.json().catch(() => ({}));
      emailOk = res.ok && (j.success !== false);
      setUploadStatus(finalFiles.length ? `Done - ${finalFiles.length} file(s) attached to email.` : "");
    } catch (err) { console.error("B2B EMAIL FAILED:", err); emailOk = false; setUploadStatus("Files could not be attached - enquiry text was sent. Please send files on WhatsApp with Reference."); }
    setUploading(false);
    setEmailStatus(emailOk ? "sent" : "failed");
    const msg = `Hello Krossford! NEW B2B ENQUIRY - ${ref}\n\nName: ${formData.yourName}\nCompany: ${formData.companyName}\nEmail: ${formData.businessEmail}\nPhone / WhatsApp: ${formData.phone || "Not given"}${formData.altPhone ? `\nAlternate: ${formData.altPhone}` : ""}\nCountry: ${formData.country}\n\n${brief}\n\nI have also sent my Design Pack files (${finalFiles.length} file(s)) by Email with Reference ${ref}. Please check Email attachments.\nPlease share Wholesale Quote in writing.\nPayment Terms: 50% Advance - 50% Before Dispatch\nSample First - Order confirmed only after Sample Approval\nBulk Production: 30-45 Working Days After Order Confirmation (Sample Approved)`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setEnquiryRef("");
    setEmailStatus("idle");
    setLogoFiles([]);
    setRefFiles([]);
    setTechPackFile(null);
    setUploadStatus("");
    setCompressInfo("");
    setHumanChecked(false);
    setMaths(makeMaths());
    setMathsAnswer("");
    setVerifyError("");
    setFormData({ yourName: "", companyName: "", businessEmail: "", password: "", phone: "", altPhone: "", country: "United Kingdom", quantity: "100", productType: "Leather Jacket", otherProduct: "", whiteLabel: "Yes", message: "", leatherType: "Full-Grain Cow Leather", colour: "Black", dimensions: "", hardware: "Gold - Zipper / Buckle", lining: "Satin - Black", logoPlacement: "Chest - Left", logoSize: "Small - Gold", packaging: "Gift Box + Dust Bag", qtyBreakdown: "", targetDate: "", techPackStatus: "No Tech Pack - Please Make It For Me" });
  };

  if (buyer) {
    return (
      <main suppressHydrationWarning className="bg-black text-white min-h-screen py-16 px-6 sm:px-12">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-3 border-b border-zinc-800 pb-8">
            <span className="text-xs tracking-widest uppercase text-[#D4AF37] font-bold">KROSSFORD B2B Portal</span>
            <h1 className="text-3xl sm:text-4xl tracking-wider uppercase text-white" style={{ fontFamily: "var(--font-brand)" }}>Welcome, {buyer.company || buyer.name}</h1>
            <p className="text-sm text-zinc-300">Email: <span className="text-[#D4AF37] font-bold">{buyer.email}</span> • Wholesale Quotation On Request</p>
            <p className="text-sm text-zinc-300">Sample First • Order confirmed only after Sample Approval • 50% Advance — 50% Before Dispatch.</p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button suppressHydrationWarning onClick={() => openNewEnquiry()} className="bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-widest px-6 py-3 rounded hover:bg-[#E8C15A]">+ New Enquiry</button>
              <button suppressHydrationWarning onClick={handleLogout} className="border border-zinc-700 text-xs text-white px-6 py-3 rounded hover:border-[#D4AF37] hover:text-[#D4AF37]">Logout</button>
            </div>
          </div>

          {/* NEW ENQUIRY FORM - LOGGED IN */}
          {showNewEnquiry && (
            <form id="new-enquiry-form" onSubmit={handleNewEnquirySubmit} className="bg-zinc-950 border border-[#D4AF37]/50 rounded-xl p-6 sm:p-8 space-y-6 scroll-mt-24">
              <div className="flex items-start justify-between gap-4">
                <div><h2 className="text-lg uppercase tracking-widest text-white">New Enquiry</h2><p className="text-xs text-zinc-300 mt-1">Select product, tell us hide + quantity + sizes — we will share Written Quotation.</p></div>
                <button suppressHydrationWarning type="button" onClick={() => setShowNewEnquiry(false)} className="text-zinc-400 text-xl leading-none">✕</button>
              </div>
              {newEnquirySent ? (
                <div className="bg-green-500/10 border border-green-500/40 rounded-lg p-5 text-center space-y-2">
                  <p className="text-sm font-bold text-green-300">✅ Enquiry Sent!</p>
                  <p className="text-sm font-bold text-[#D4AF37]">Your Enquiry Reference: {newEnquiryRef}</p>
                  <p className="text-xs text-zinc-300">{newEnquiryMsg}</p>
                  <button suppressHydrationWarning type="button" onClick={() => { setShowNewEnquiry(false); setNewEnquirySent(false); setNewEnquiryFiles([]); setNewEnquiry((prev) => ({ ...prev, message: "", sizeBreakdown: "" })); }} className="bg-[#D4AF37] text-black text-xs font-bold px-5 py-2.5 rounded">Done</button>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    <label className="text-xs uppercase text-zinc-200">1. Select Product *</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {B2B_PRODUCTS.map((p) => (
                        <button suppressHydrationWarning key={p.name} type="button" onClick={() => setNewEnquiry((prev) => ({ ...prev, product: p.name, quantity: String(qtyMap[p.name] ?? Number(p.quantity)) }))} className={`text-left border rounded-lg overflow-hidden ${newEnquiry.product === p.name ? "border-[#D4AF37] ring-1 ring-[#D4AF37]" : "border-zinc-800"}`}>
                          <div className="h-28 bg-zinc-900 overflow-hidden"><img src={p.img} alt={p.name} className="w-full h-full object-cover" /></div>
                          <div className="p-3"><p className="text-xs font-bold text-white uppercase leading-snug">{p.name}</p><p className="text-xs text-[#D4AF37] mt-1">{p.moq}</p></div>
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 bg-black border border-zinc-800 rounded-lg p-3">
                      <img src={selectedNewProduct.img} alt={selectedNewProduct.name} className="w-16 h-16 object-cover rounded" />
                      <div><p className="text-sm font-bold text-white">{selectedNewProduct.name}</p><p className="text-xs text-zinc-300">{selectedNewProduct.desc}</p><p className="text-xs text-[#D4AF37]">Price: On Written Quotation Only</p></div>
                    </div>
                  </div>
                  <div className="border-t border-zinc-800 pt-5 space-y-5">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#D4AF37]">Customer Demand — What Do You Need?</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Which Hide / Leather? *</label><select suppressHydrationWarning value={newEnquiry.hideType} onChange={(e) => setNewEnquiry({ ...newEnquiry, hideType: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Full-Grain Cow Leather</option><option>Sheep Leather</option><option>Goat Leather</option><option>Suede Leather</option><option>Buffalo Leather</option><option>Not Sure - Recommend Me</option></select></div>
                      <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">How Many Pieces? *</label><input suppressHydrationWarning type="number" min={1} required value={newEnquiry.quantity} onChange={(e) => setNewEnquiry({ ...newEnquiry, quantity: e.target.value })} placeholder="e.g. 100" className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /><p className="text-xs text-zinc-400">Total quantity — Jacket or Wallet, write total pieces here.</p></div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Sizes *</label><select suppressHydrationWarning value={newEnquiry.sizes} onChange={(e) => setNewEnquiry({ ...newEnquiry, sizes: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>XS-3XL</option><option>S-XL</option><option>M-XL</option><option>L-XL</option><option>One Size</option><option>Custom Sizes - Mention Below</option></select></div>
                      <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Size Breakdown (How Many Each?)</label><input suppressHydrationWarning type="text" placeholder="e.g. M 30, L 40, XL 30" value={newEnquiry.sizeBreakdown} onChange={(e) => setNewEnquiry({ ...newEnquiry, sizeBreakdown: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /></div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Colour</label><select suppressHydrationWarning value={newEnquiry.colour} onChange={(e) => setNewEnquiry({ ...newEnquiry, colour: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Black</option><option>Brown</option><option>Tan / Cognac</option><option>Burgundy</option><option>Navy</option><option>Custom Colour - Mention In Message</option></select></div>
                      <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Dimensions / Size Run</label><input suppressHydrationWarning type="text" placeholder="e.g. Jacket: XS-3XL / Wallet: 11 x 9 cm" value={newEnquiry.dimensions} onChange={(e) => setNewEnquiry({ ...newEnquiry, dimensions: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /></div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Hardware</label><select suppressHydrationWarning value={newEnquiry.hardware} onChange={(e) => setNewEnquiry({ ...newEnquiry, hardware: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Gold - Zipper / Buckle</option><option>Silver - Zipper / Buckle</option><option>Gunmetal / Black - Zipper / Buckle</option><option>Antique Brass</option><option>No Hardware</option></select></div>
                      <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Lining</label><select suppressHydrationWarning value={newEnquiry.lining} onChange={(e) => setNewEnquiry({ ...newEnquiry, lining: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Satin - Black</option><option>Satin - Custom Colour</option><option>Cotton - Black</option><option>Cotton - Custom Colour</option><option>No Lining</option></select></div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Logo Placement</label><select suppressHydrationWarning value={newEnquiry.logoPlacement} onChange={(e) => setNewEnquiry({ ...newEnquiry, logoPlacement: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Chest - Left</option><option>Chest - Right</option><option>Back - Centre</option><option>Inside Label</option><option>Belt Buckle</option><option>Wallet - Front Corner</option><option>Bag - Front Centre</option><option>No Logo - Plain</option></select></div>
                      <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Logo Size / Colour</label><select suppressHydrationWarning value={newEnquiry.logoSize} onChange={(e) => setNewEnquiry({ ...newEnquiry, logoSize: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Small - Gold</option><option>Small - Silver</option><option>Small - Black / Debossed</option><option>Medium - Gold</option><option>Medium - Silver</option><option>Large - Gold</option><option>As Per Artwork</option></select></div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Packaging</label><select suppressHydrationWarning value={newEnquiry.packaging} onChange={(e) => setNewEnquiry({ ...newEnquiry, packaging: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Gift Box + Dust Bag</option><option>Gift Box Only</option><option>Dust Bag Only</option><option>Polybag Only</option><option>Custom Packaging - Mention In Message</option></select></div>
                      <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Target Delivery Date (Optional)</label><input suppressHydrationWarning type="date" value={newEnquiry.targetDate} onChange={(e) => setNewEnquiry({ ...newEnquiry, targetDate: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /></div>
                    </div>
                    <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">White Label Needed?</label><div className="flex items-center gap-6 text-sm text-white"><label className="flex items-center gap-2 cursor-pointer"><input suppressHydrationWarning type="radio" name="newWhiteLabel" value="Yes" checked={newEnquiry.whiteLabel === "Yes"} onChange={(e) => setNewEnquiry({ ...newEnquiry, whiteLabel: e.target.value })} className="accent-[#D4AF37]" /><span>Yes</span></label><label className="flex items-center gap-2 cursor-pointer"><input suppressHydrationWarning type="radio" name="newWhiteLabel" value="No" checked={newEnquiry.whiteLabel === "No"} onChange={(e) => setNewEnquiry({ ...newEnquiry, whiteLabel: e.target.value })} className="accent-[#D4AF37]" /><span>No</span></label></div></div>
                    <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Upload Logo / Reference / Tech Pack (Optional)</label><input suppressHydrationWarning type="file" multiple accept="image/*,.pdf,.ai,.eps,.svg,.doc,.docx,.xls,.xlsx" onChange={(e) => setNewEnquiryFiles(Array.from(e.target.files || []).slice(0, 5))} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-2.5 text-xs text-zinc-300 file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#D4AF37] file:text-black hover:file:bg-[#E8C15A]" />{newEnquiryFiles.length > 0 && <p className="text-xs text-green-400">✅ {newEnquiryFiles.map((f) => f.name).join(", ")}</p>}<p className="text-xs text-zinc-400">Large photo will auto-compress. Total max 30MB.</p></div>
                    <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Message / Special Demand</label><textarea suppressHydrationWarning rows={3} placeholder="Anything else — stitching, embossing, extra pockets, labels..." value={newEnquiry.message} onChange={(e) => setNewEnquiry({ ...newEnquiry, message: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded p-4 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /></div>
                    {newEnquiryMsg && <p className="text-xs text-red-400">{newEnquiryMsg}</p>}
                    <button suppressHydrationWarning type="submit" disabled={newEnquirySending} className="w-full bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest py-4 rounded hover:bg-[#E8C15A]">{newEnquirySending ? "Sending... Please Wait..." : "Send New Enquiry →"}</button>
                    <p className="text-center text-xs text-zinc-400">Price: On Written Quotation Only • Sample First • Bulk: 30-45 Working Days After Order Confirmation (Sample Approved)</p>
                  </div>
                </>
              )}
            </form>
          )}

          <div className="bg-zinc-950 border border-[#D4AF37]/40 rounded-xl p-5 text-center space-y-2">
            <p className="text-sm font-bold text-[#D4AF37]">Sample First, Then Bulk.</p>
            <p className="text-sm text-zinc-300 leading-relaxed">Bulk starts only after the sample is approved. Before dispatch, you receive production + QC photos / video. No dispatch without your approval.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {B2B_PRODUCTS.map((p) => {
              const qty = qtyMap[p.name] ?? Number(p.quantity);
              return (
                <div key={p.name} className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden">
                  <div className="h-44 bg-zinc-900 overflow-hidden"><img src={p.img} alt={p.name} className="w-full h-full object-cover" /></div>
                  <div className="p-5 space-y-3">
                    <span className="text-xs tracking-widest uppercase text-[#D4AF37] font-semibold">{p.tag}</span>
                    <h3 className="text-sm uppercase tracking-wider text-white">{p.name}</h3>
                    <p className="text-sm text-zinc-300 leading-relaxed">{p.desc}</p>
                    <div className="border border-[#D4AF37]/30 rounded-lg p-3 space-y-1 bg-black">
                      <p className="text-xs text-zinc-300">{p.moq} • White Label / Custom Logo Available</p>
                      <p className="text-xs text-[#D4AF37] font-bold">Price: On Written Quotation Only</p>
                      <p className="text-xs text-zinc-300">Higher quantity = Lower price. Final price depends on quantity, leather, design and logo — confirmed in writing before order.</p>
                    </div>
                    <div>
                      <label className="text-xs uppercase text-zinc-200">Quantity ({p.unit})</label>
                      <input suppressHydrationWarning type="number" min={Number(p.quantity)} value={qty} onChange={(e) => setQtyMap((prev) => ({ ...prev, [p.name]: Number(e.target.value) || Number(p.quantity) }))} className="w-full mt-1 bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white focus:border-[#D4AF37] focus:outline-none" />
                    </div>
                    <p className="text-xs text-zinc-300">Sample First • Bulk: 30-45 Working Days After Order Confirmation (Sample Approved)</p>
                    <div className="space-y-2">
                      <button suppressHydrationWarning type="button" onClick={() => openNewEnquiry(p.name, qty)} className="block w-full text-center bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-widest px-3 py-3 rounded hover:bg-[#E8C15A]">New Enquiry →</button>
                      <a href={`/b2b?product=${encodeURIComponent(p.productType)}&qty=${qty}`} onClick={(e) => { e.preventDefault(); handleGetQuote(p); }} className="block text-center border border-zinc-700 text-white text-xs uppercase tracking-widest px-3 py-3 rounded hover:border-[#D4AF37]">Request Wholesale Quote →</a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-center text-xs text-zinc-400">Price: On Written Quotation Only. Sample Before Bulk • Bulk Production: 30-45 Working Days After Order Confirmation (Sample Approved) • Full Tracking</p>
        </div>
      </main>
    );
  }

  return (
    <main suppressHydrationWarning className="bg-black text-white min-h-screen py-16 px-6 sm:px-12">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3 border-b border-zinc-800 pb-8">
          <span className="text-xs tracking-widest uppercase text-[#D4AF37] font-bold">KROSSFORD B2B Portal</span>
          <h1 className="text-3xl sm:text-4xl tracking-wider uppercase text-white" style={{ fontFamily: "var(--font-brand)" }}>Sample First, Then Bulk.</h1>
          <p className="text-sm text-zinc-200 tracking-widest uppercase max-w-xl mx-auto">For serious bulk buyers only.</p>
          <p className="text-base text-zinc-100 leading-relaxed max-w-2xl mx-auto">The biggest fear in bulk buying is: “What if I pay advance and the goods are not as promised?” That is why at KROSSFORD, bulk production starts only after the sample is approved. You check first, then you decide.</p>
          <p className="text-xs text-[#D4AF37]">Sample Before Bulk • 50% Advance - 50% Before Dispatch</p>
        </div>

        <div className="space-y-4">
          <h2 className="text-center text-xl uppercase tracking-widest text-white">How Bulk Order Works — 4 Clear Steps</h2>
          <p className="text-center text-sm text-zinc-300">No hidden step. At every step you will know where your payment is and where your goods are.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST_STEPS.map((s) => (
              <div key={s.no} className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-2">
                <p className="text-[#D4AF37] text-2xl font-bold">{s.no}</p>
                <p className="text-sm uppercase tracking-wider text-white">{s.title}</p>
                <p className="text-sm text-zinc-300 leading-relaxed">{s.desc}</p>
                <p className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">{s.tag}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-zinc-950 border border-[#D4AF37]/40 rounded-xl p-6 space-y-4">
          <h2 className="text-center text-xl uppercase tracking-widest text-white">What You Get Before Bulk</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BEFORE_BULK.map((b) => (
              <div key={b.title} className="border border-zinc-800 rounded-lg p-3 space-y-1.5">
                <p className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">{b.title}</p>
                <p className="text-sm text-zinc-300 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 space-y-4">
          <h2 className="text-center text-xl uppercase tracking-widest text-white">What We Will NOT Do</h2>
          <p className="text-center text-sm text-zinc-300">Stating our own limits is the biggest trust.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {WILL_NOT.map((w) => (
              <div key={w} className="border border-zinc-800 rounded-lg px-3 py-3 text-center"><p className="text-sm text-zinc-100 leading-relaxed">✕ {w}</p></div>
            ))}
          </div>
          <p className="text-center text-xs text-zinc-400 leading-relaxed">Sample / Small Orders: Courier — Standard, Express or Economy, Buyer chooses. Our responsibility is shipment from Pakistan only. VAT / Customs / Duty + clearance in your country is Buyer&apos;s responsibility. All terms confirmed in writing before dispatch.</p>
        </div>

        <div className="bg-zinc-950 border border-[#D4AF37]/40 rounded-xl p-8 max-w-md mx-auto space-y-4">
          <h2 className="text-center text-xl uppercase tracking-widest text-white">B2B Buyer Login</h2>
          <p className="text-center text-sm text-zinc-300">Login with your Email + your Password. New here? Signup below.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div><label className="text-xs uppercase text-zinc-200">Email *</label><input suppressHydrationWarning type="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} placeholder="you@company.com" required className="w-full mt-1 bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /></div>
            <div><label className="text-xs uppercase text-zinc-200">Password *</label><div className="relative mt-1"><input suppressHydrationWarning type={showLoginPass ? "text" : "password"} value={loginPass} onChange={(e) => setLoginPass(e.target.value)} placeholder="Your Password" required className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 pr-12 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /><button suppressHydrationWarning type="button" onClick={() => setShowLoginPass(!showLoginPass)} aria-label={showLoginPass ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-lg leading-none">{showLoginPass ? "🙈" : "👁"}</button></div></div>
            {loginError && <p className="text-xs text-red-400 text-center">{loginError}</p>}
            <button suppressHydrationWarning type="submit" disabled={loginLoading} className="w-full bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest py-3.5 rounded hover:bg-[#E8C15A]">{loginLoading ? "Checking..." : "Login →"}</button>
          </form>
          <button suppressHydrationWarning onClick={() => { if (showForgot) resetForgotAll(); else { setShowForgot(true); setForgotStep(1); setForgotEmail(loginEmail); } }} className="w-full text-center text-xs underline text-[#D4AF37]">{showForgot ? "Back to Login" : "Forgot Password?"}</button>
          {showForgot && !forgotDone && (
            <div className="border border-[#D4AF37]/40 rounded-lg p-4 space-y-3 bg-black">
              <p className="text-sm font-bold text-white text-center">Reset Your Password {forgotStep === 2 ? "- Step 2: Verify Code" : "- Step 1: Send Code"}</p>
              {forgotStep === 1 && (
                <form onSubmit={handleForgotSendCode} className="space-y-3">
                  <p className="text-xs text-zinc-300 text-center leading-relaxed">Enter your registered B2B Email. We will send a 6-digit code to your Email.</p>
                  <div><label className="text-xs uppercase text-zinc-200">Registered Email *</label><input suppressHydrationWarning type="email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} placeholder="you@company.com" required className="w-full mt-1 bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /></div>
                  {forgotError && <p className="text-xs text-red-400 text-center">{forgotError}</p>}
                  {forgotMsg && <p className="text-xs text-green-400 text-center leading-relaxed">{forgotMsg}</p>}
                  <button suppressHydrationWarning type="submit" disabled={forgotLoading} className="w-full bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest py-3 rounded hover:bg-[#E8C15A]">{forgotLoading ? "Sending..." : "Send Code →"}</button>
                  {forgotSent && <button suppressHydrationWarning type="button" onClick={handleForgotWhatsApp} className="w-full border border-zinc-700 text-white text-xs uppercase tracking-widest py-3 rounded hover:border-[#D4AF37]">Request Code on WhatsApp →</button>}
                </form>
              )}
              {forgotStep === 2 && (
                <form onSubmit={handleForgotVerifyCode} className="space-y-3">
                  <p className="text-xs text-zinc-300 text-center leading-relaxed">Code sent to <span className="text-[#D4AF37] font-bold">{forgotEmail}</span>. Check Inbox / Spam. Code is valid for 15 minutes.</p>
                  <div><label className="text-xs uppercase text-zinc-200">6-Digit Code *</label><input suppressHydrationWarning type="text" inputMode="numeric" maxLength={6} value={forgotCode} onChange={(e) => setForgotCode(e.target.value.replace(/[^0-9]/g, ""))} placeholder="123456" required className="w-full mt-1 bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white tracking-[0.5em] text-center focus:border-[#D4AF37] focus:outline-none" /></div>
                  <div><label className="text-xs uppercase text-zinc-200">New Password *</label><div className="relative mt-1"><input suppressHydrationWarning type={showForgotNewPass ? "text" : "password"} value={forgotNewPass} onChange={(e) => setForgotNewPass(e.target.value)} placeholder="New Password - Min 6 characters" required minLength={6} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 pr-12 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /><button suppressHydrationWarning type="button" onClick={() => setShowForgotNewPass(!showForgotNewPass)} aria-label={showForgotNewPass ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-lg leading-none">{showForgotNewPass ? "🙈" : "👁"}</button></div></div>
                  <div><label className="text-xs uppercase text-zinc-200">Confirm New Password *</label><div className="relative mt-1"><input suppressHydrationWarning type={showForgotConfirmPass ? "text" : "password"} value={forgotConfirmPass} onChange={(e) => setForgotConfirmPass(e.target.value)} placeholder="Repeat New Password" required minLength={6} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 pr-12 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /><button suppressHydrationWarning type="button" onClick={() => setShowForgotConfirmPass(!showForgotConfirmPass)} aria-label={showForgotConfirmPass ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-lg leading-none">{showForgotConfirmPass ? "🙈" : "👁"}</button></div></div>
                  {forgotError && <p className="text-xs text-red-400 text-center">{forgotError}</p>}
                  {forgotMsg && <p className="text-xs text-green-400 text-center leading-relaxed">{forgotMsg}</p>}
                  <button suppressHydrationWarning type="submit" disabled={forgotLoading} className="w-full bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest py-3 rounded hover:bg-[#E8C15A]">{forgotLoading ? "Verifying..." : "Verify Code & Reset Password →"}</button>
                  <div className="flex gap-2">
                    <button suppressHydrationWarning type="button" onClick={handleForgotResend} disabled={forgotLoading} className="flex-1 border border-zinc-700 text-white text-xs py-2.5 rounded hover:border-[#D4AF37]">Resend Code</button>
                    <button suppressHydrationWarning type="button" onClick={() => { setForgotStep(1); setForgotCode(""); setForgotMsg(""); setForgotError(""); }} className="flex-1 border border-zinc-700 text-white text-xs py-2.5 rounded hover:border-[#D4AF37]">Change Email</button>
                  </div>
                  <button suppressHydrationWarning type="button" onClick={handleForgotWhatsApp} className="w-full border border-zinc-700 text-white text-xs uppercase tracking-widest py-3 rounded hover:border-[#D4AF37]">Request Code on WhatsApp →</button>
                </form>
              )}
              <button suppressHydrationWarning type="button" onClick={resetForgotAll} className="w-full text-center text-xs text-zinc-400 underline">Cancel</button>
            </div>
          )}
          {showForgot && forgotDone && (
            <div className="border border-green-500/40 rounded-lg p-4 space-y-3 bg-green-500/10 text-center">
              <p className="text-sm font-bold text-green-300">✅ Password Reset Successful!</p>
              <p className="text-xs text-zinc-100 leading-relaxed">{forgotMsg}</p>
              <button suppressHydrationWarning type="button" onClick={resetForgotAll} className="bg-[#D4AF37] text-black text-xs font-bold px-5 py-2.5 rounded">Back to Login →</button>
            </div>
          )}
          <button suppressHydrationWarning onClick={() => setShowRequest(!showRequest)} className="w-full text-center text-xs underline text-[#D4AF37]">{showRequest ? "Hide Signup Form" : "No Account Yet? Create B2B Account →"}</button>
        </div>

        {submitted && (
          <div className="bg-green-500/10 border border-green-500/40 rounded-xl p-6 text-center space-y-3 max-w-md mx-auto">
            <p className="text-lg font-bold text-green-300">✅ Account Created — Auto-Approved!</p>
            <p className="text-sm text-zinc-100 leading-relaxed">Your account is created and approved. Now login above with your Email + Password.</p>
            {enquiryRef && <p className="text-sm font-bold text-[#D4AF37]">Your Enquiry Reference: {enquiryRef}</p>}
            <p className="text-xs text-zinc-300 leading-relaxed">Your Design Pack files were attached to the Email we sent to KROSSFORD. If any file was too large, please send it on WhatsApp with this Reference Number.</p>
            {compressInfo && <p className="text-xs text-[#D4AF37]">{compressInfo}</p>}
            {uploadStatus && <p className="text-xs text-green-300">{uploadStatus}</p>}
            <p className="text-xs text-zinc-300">Status: {emailStatus === "sent" ? "Email + WhatsApp sent." : "Please press Send on WhatsApp."}</p>
            <button suppressHydrationWarning onClick={handleReset} className="bg-[#D4AF37] text-black text-xs px-5 py-3 rounded">Create Another</button>
          </div>
        )}

        {showRequest && !submitted && (
          <form ref={formRef} onSubmit={handleSubmit} className="bg-zinc-950 border border-zinc-800 rounded-xl p-8 space-y-6 scroll-mt-24">
            <h3 className="text-center text-base uppercase tracking-widest text-white">Create B2B Account</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Your Name *</label><input suppressHydrationWarning type="text" required placeholder="Your Full Name" value={formData.yourName} onChange={(e) => setFormData({ ...formData, yourName: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /></div>
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Company Name *</label><input suppressHydrationWarning type="text" required placeholder="Your Company Name" value={formData.companyName} onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Business Email *</label><input suppressHydrationWarning type="email" required placeholder="you@company.com" value={formData.businessEmail} onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /></div>
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Create Password *</label><div className="relative"><input suppressHydrationWarning type={showSignupPass ? "text" : "password"} required minLength={6} placeholder="Create a password you will remember" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 pr-12 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /><button suppressHydrationWarning type="button" onClick={() => setShowSignupPass(!showSignupPass)} aria-label={showSignupPass ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-lg leading-none">{showSignupPass ? "🙈" : "👁"}</button></div><p className="text-xs text-zinc-400">Minimum 6 characters. You will use this password to login.</p></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2"><PhoneInput country={formData.country} value={formData.phone} onChange={(v) => setFormData({ ...formData, phone: v })} label="Phone / WhatsApp" placeholder="3001234567" required={false} /></div>
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Country / Target Market</label><select suppressHydrationWarning value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none">{COUNTRIES.map((c, i) => <option key={`${c}-${i}`} value={c}>{c}</option>)}</select></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Alternate Number (Optional)</label><PhoneInput country={formData.country} value={formData.altPhone} onChange={(v) => setFormData({ ...formData, altPhone: v })} label="Alternate Number (Optional)" placeholder="3001234567" required={false} name="altPhone" /></div>
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Estimated Quantity</label><select suppressHydrationWarning value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option value="25">25 Units - Biker Suit</option><option value="50">50 Units</option><option value="100">100 Units</option><option value="500">500 Units</option><option value="1000+">1000+ Units</option></select></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Product Type</label><select suppressHydrationWarning value={formData.productType} onChange={(e) => setFormData({ ...formData, productType: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option value="Leather Jacket">Leather Jacket</option><option value="Biker Suit">Biker Suit - 2 Piece</option><option value="Belt">Belt</option><option value="Bag">Bag</option><option value="Wallet">Wallet</option><option value="Card Holder / Keychain">Card Holder / Keychain - Bulk</option><option value="Others">Others - Custom / Not Listed</option></select>
                {formData.productType === "Others" && (<input suppressHydrationWarning type="text" required placeholder="Please specify your product" value={formData.otherProduct} onChange={(e) => setFormData({ ...formData, otherProduct: e.target.value })} className="w-full bg-zinc-900 border border-[#D4AF37]/60 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none mt-2" />)}
              </div>
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">White Label Needed?</label><div className="flex items-center gap-6 pt-3 text-sm text-white"><label className="flex items-center gap-2 cursor-pointer"><input suppressHydrationWarning type="radio" name="whiteLabel" value="Yes" checked={formData.whiteLabel === "Yes"} onChange={(e) => setFormData({ ...formData, whiteLabel: e.target.value })} className="accent-[#D4AF37]" /><span>Yes</span></label><label className="flex items-center gap-2 cursor-pointer"><input suppressHydrationWarning type="radio" name="whiteLabel" value="No" checked={formData.whiteLabel === "No"} onChange={(e) => setFormData({ ...formData, whiteLabel: e.target.value })} className="accent-[#D4AF37]" /><span>No</span></label></div></div>
            </div>

            <div className="border-t border-zinc-800 pt-6 space-y-6">
              <div className="text-center space-y-1">
                <h4 className="text-base uppercase tracking-widest text-white">Design Brief — Tell Us Exactly What To Make</h4>
                <p className="text-xs text-zinc-300">Luxury manufacturers work from a written brief, not from guesswork. Fill this once — your quotation will be accurate.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Leather Type</label><select suppressHydrationWarning value={formData.leatherType} onChange={(e) => setFormData({ ...formData, leatherType: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Full-Grain Cow Leather</option><option>Sheep Leather</option><option>Goat Leather</option><option>Suede Leather</option><option>Buffalo Leather</option><option>Not Sure - Recommend Me</option></select></div>
                <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Colour</label><select suppressHydrationWarning value={formData.colour} onChange={(e) => setFormData({ ...formData, colour: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Black</option><option>Brown</option><option>Tan / Cognac</option><option>Burgundy</option><option>Navy</option><option>Custom Colour - Mention In Message</option></select></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Dimensions / Size Run</label><input suppressHydrationWarning type="text" placeholder="e.g. Jacket: XS-3XL / Wallet: 11 x 9 cm" value={formData.dimensions} onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /></div>
                <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Hardware</label><select suppressHydrationWarning value={formData.hardware} onChange={(e) => setFormData({ ...formData, hardware: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Gold - Zipper / Buckle</option><option>Silver - Zipper / Buckle</option><option>Gunmetal / Black - Zipper / Buckle</option><option>Antique Brass</option><option>No Hardware</option></select></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Lining</label><select suppressHydrationWarning value={formData.lining} onChange={(e) => setFormData({ ...formData, lining: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Satin - Black</option><option>Satin - Custom Colour</option><option>Cotton - Black</option><option>Cotton - Custom Colour</option><option>No Lining</option></select></div>
                <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Logo Placement</label><select suppressHydrationWarning value={formData.logoPlacement} onChange={(e) => setFormData({ ...formData, logoPlacement: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Chest - Left</option><option>Chest - Right</option><option>Back - Centre</option><option>Inside Label</option><option>Belt Buckle</option><option>Wallet - Front Corner</option><option>Bag - Front Centre</option><option>No Logo - Plain</option></select></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Logo Size / Colour</label><select suppressHydrationWarning value={formData.logoSize} onChange={(e) => setFormData({ ...formData, logoSize: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Small - Gold</option><option>Small - Silver</option><option>Small - Black / Debossed</option><option>Medium - Gold</option><option>Medium - Silver</option><option>Large - Gold</option><option>As Per Artwork</option></select></div>
                <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Packaging</label><select suppressHydrationWarning value={formData.packaging} onChange={(e) => setFormData({ ...formData, packaging: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>Gift Box + Dust Bag</option><option>Gift Box Only</option><option>Dust Bag Only</option><option>Polybag Only</option><option>Custom Packaging - Mention In Message</option></select></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Quantity Breakdown (Colour / Size)</label><input suppressHydrationWarning type="text" placeholder="e.g. Black 60, Brown 40 / M 30, L 40, XL 30" value={formData.qtyBreakdown} onChange={(e) => setFormData({ ...formData, qtyBreakdown: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /></div>
                <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Target Delivery Date (Optional)</label><input suppressHydrationWarning type="date" value={formData.targetDate} onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /></div>
              </div>
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Tech Pack Status</label><select suppressHydrationWarning value={formData.techPackStatus} onChange={(e) => setFormData({ ...formData, techPackStatus: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"><option>No Tech Pack - Please Make It For Me</option><option>I Have A Tech Pack - Uploading Below</option><option>I Have Reference Photos Only</option><option>I Have Sketch Only</option></select></div>
            </div>

            <div className="border-t border-zinc-800 pt-6 space-y-6">
              <div className="text-center space-y-1">
                <h4 className="text-base uppercase tracking-widest text-white">Design Pack — Upload Your Files</h4>
                <p className="text-xs text-zinc-300">Large photos are auto-optimized before sending. Small photos are sent as original. Files are attached to the Email we send to KROSSFORD.</p>
              </div>
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">1. Logo Artwork (Optional)</label><input suppressHydrationWarning type="file" accept=".ai,.eps,.svg,.pdf,.png,.jpg,.jpeg" multiple onChange={(e) => setLogoFiles(Array.from(e.target.files || []))} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-2.5 text-xs text-zinc-300 file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#D4AF37] file:text-black hover:file:bg-[#E8C15A]" /><p className="text-xs text-zinc-400">Preferred: Vector - AI / EPS / SVG / PDF. JPG / PNG also accepted. Max 5 files.</p>{logoFiles.length > 0 && <p className="text-xs text-green-400">✅ {logoFiles.map((f) => f.name).join(", ")}</p>}</div>
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">2. Reference Photo / Sketch (Optional)</label><input suppressHydrationWarning type="file" accept="image/*,.pdf" multiple onChange={(e) => setRefFiles(Array.from(e.target.files || []).slice(0, 5))} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-2.5 text-xs text-zinc-300 file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#D4AF37] file:text-black hover:file:bg-[#E8C15A]" /><p className="text-xs text-zinc-400">Front / Back / Inside / Detail photos. Max 5 files. If no tech pack, these photos are enough.</p>{refFiles.length > 0 && <p className="text-xs text-green-400">✅ {refFiles.map((f) => f.name).join(", ")}</p>}</div>
              <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">3. Tech Pack / Spec Sheet (Optional)</label><input suppressHydrationWarning type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg" onChange={(e) => setTechPackFile(e.target.files?.[0] || null)} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-2.5 text-xs text-zinc-300 file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#D4AF37] file:text-black hover:file:bg-[#E8C15A]" /><p className="text-xs text-zinc-400">If you have a tech pack, upload it here. If not, leave empty — we will make it for you.</p>{techPackFile && <p className="text-xs text-green-400">✅ {techPackFile.name}</p>}</div>
              {compressInfo && <p className="text-xs text-[#D4AF37] text-center">{compressInfo}</p>}
              {uploadStatus && <p className="text-xs text-green-300 text-center">{uploadStatus}</p>}
              <p className="text-xs text-zinc-400 text-center leading-relaxed">Total max 30MB. Badi photo auto-compress hoke chhoti ho jayegi — tumhe kuch karne ki zaroorat nahi. Baaki badi file WhatsApp pe Reference ke saath bhej dein.</p>
            </div>

            <div className="space-y-2"><label className="text-xs uppercase text-zinc-200">Project Specifications &amp; Message</label><textarea suppressHydrationWarning rows={4} placeholder="Mention anything not covered above — special stitching, embossing, extra pockets, labels..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded p-4 text-sm text-white focus:border-[#D4AF37] focus:outline-none" /></div>

            <div style={{ position: "absolute", left: "-9999px", height: 1, overflow: "hidden" }} aria-hidden="true">
              <label>Website</label>
              <input suppressHydrationWarning type="text" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" />
            </div>

            <div className="bg-black border border-[#D4AF37]/40 rounded-xl p-4 space-y-3">
              <p className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Human Verification — Please Verify You Are Human</p>
              <label className="flex items-center gap-3 cursor-pointer bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3">
                <input suppressHydrationWarning type="checkbox" checked={humanChecked} onChange={(e) => setHumanChecked(e.target.checked)} className="w-5 h-5 accent-[#D4AF37]" />
                <span className="text-sm text-white">I&apos;m not a robot</span>
              </label>
              <div className="flex items-center gap-3">
                <span className="text-sm bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 whitespace-nowrap text-white">{maths.a} + {maths.b} = ?</span>
                <input suppressHydrationWarning type="number" value={mathsAnswer} onChange={(e) => setMathsAnswer(e.target.value)} placeholder="Answer" required className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none" />
                <button suppressHydrationWarning type="button" onClick={() => { setMaths(makeMaths()); setMathsAnswer(""); }} className="text-xs underline text-zinc-300">New Q ↻</button>
              </div>
              <p className="text-xs text-zinc-400">This blocks robots / spam. For a real buyer it takes 5 seconds.</p>
              {verifyError && <p className="text-xs text-red-400">{verifyError}</p>}
            </div>

            <button suppressHydrationWarning type="submit" disabled={uploading} className="w-full bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest py-4 rounded hover:bg-[#E8C15A] transition-colors">{uploading ? "Optimizing + Sending... Please Wait..." : "Submit Design Brief → Auto-Approved"}</button>
            <p className="text-center text-xs text-zinc-400">Your account will be Auto-Approved, then you can login with your Email + Password. 50% Advance - 50% Before Dispatch • Bulk: 30-45 Working Days After Order Confirmation (Sample Approved)</p>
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