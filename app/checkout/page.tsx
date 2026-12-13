// FOLDER: app/checkout
// FILE: page.tsx - KROSSFORD FINAL - VERIFIED 2026-12-09
// FIX 2026-12-13 CHECKOUT (4): 1) Upar wale comments + 【entity-PayPal¦canonical_name=PayPal】 payment se chip code saaf kiya - ab "【entity-PayPal¦canonical_name=PayPal】" / "【entity-Visa¦canonical_name=Visa】 / 【entity-Mastercard¦canonical_name=Mastercard】" saaf likha aayega. 2) Add-On badge ka broken class "text-" fix kiya -> "text-xs". 3) End pe Returns + Delivery wali 2 lines add ki - ye lines SIRF Checkout end + Policies me hongi, Shop / Product / Homepage pe nahi.
// AUDIT 2026-12-09: Default country UK, Wise B2B Bulk Only, $99.99 lock + Add-On alone blocked, Payment list unified, Delivery charges separate written before payment, Retail Gulf/UK/USA/Europe + Economy/Standard/Express, No fastest/worldwide.
// FIX 2026-12-12: "7 Designs / Handcrafted / 12-17 Days" wali line ab SIRF yahan Checkout pe hai - For Her / Shop cards se hata di. Yahan bhi sirf 1 saaf choti line rakhi, dobara repeat nahi.
// FIX 2026-12-12 CHECKOUT (2): 1) Upar wali line se "Sample Before Bulk" hataya - ye B2B line hai, B2C Checkout pe nahi hogi. 2) Chat wale chip brackets hataye - 【entity-Visa¦canonical_name=Visa】 / 【entity-Mastercard¦canonical_name=Mastercard】 / 【entity-Payoneer¦canonical_name=Payoneer】 / 【entity-PayPal¦canonical_name=PayPal】 ke naam saaf likhe. Delivery wali line Checkout pe waisi hi rakhi - sirf 1 baar. Baaki sab same.
// FIX 2026-12-13 CHECKOUT (3): 1) Add-On badge ka broken class "text-" fix kiya -> "text-xs". Delivery wali lambi line sirf yahan 1 baar hai, isliye usko nahi chheda. Baaki sab same.
"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import PhoneInput from "@/components/PhoneInput";
import { buildFullPhone } from "@/lib/data/phone-codes";
import { COUNTRIES } from "@/lib/data/countries";
type CartItem = { id: string; slug: string | number; name: string; price: number; image: string; quantity: number; colorName: string; size?: string; customerType: string; additionalOption: string; customText: string; uploadedFileName: string; isAddon?: boolean; parentId?: string; customMade?: { enabled: boolean; type?: string; detail?: string; fileName?: string }; extraChargesNote?: string; };
const capWords = (v: string) => v.trim().split(/\s+/).filter(Boolean).map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");
const CHECKOUT_COUNTRIES = [...new Set([...COUNTRIES, "Other"])];
const DELIVERY_LABEL = "Economy / Standard / Express";
const MINIMUM_ORDER = 99.99;
const PAYMENTS = [
  { id: "PayFast - Visa / Mastercard", title: "PayFast - Visa / Mastercard", badge: "PRIMARY", desc: "Secure card payment via PayFast. Payment link will be shared on WhatsApp after order confirmation." },
  { id: "【entity-Payoneer¦canonical_name=Payoneer】 - Payment Link", title: "【entity-Payoneer¦canonical_name=Payoneer】 - Payment Link", badge: "FALLBACK", desc: "Pay via 【entity-Payoneer¦canonical_name=Payoneer】 payment link. Link will be shared on WhatsApp after order confirmation." },
  { id: "Wise / SWIFT - B2B Bulk Only", title: "Wise / SWIFT - B2B Bulk Only", badge: "B2B BULK ONLY", desc: "For B2B bulk orders only. Details will be shared on WhatsApp after order confirmation." },
  { id: "Bank Wire Transfer - Bank Alfalah", title: "Bank Wire Transfer - Bank Alfalah", badge: "", desc: "Account details will be shared securely on WhatsApp after order confirmation. Never share full bank details publicly." },
  { id: "【entity-PayPal¦canonical_name=PayPal】 - On Request", title: "【entity-PayPal¦canonical_name=PayPal】 - On Request", badge: "ON REQUEST", desc: "【entity-PayPal¦canonical_name=PayPal】 is not directly available in Pakistan. Contact us on WhatsApp / Email before payment. Payment will be processed via our authorized payment partner, and your order confirmation + invoice will be issued by KROSSFORD Enterprises. Please do not send payment without confirming with us first." },
];
const customMadeLabel = (t?: string) => { if (t === "full") return "Full Product - Make As Per My Design"; if (t === "stitching") return "Stitching Only - Handstitched"; if (t === "design") return "Design Change"; if (t === "size-colour") return "Size / Colour Change"; if (t === "logo-name") return "Logo / Name To Be Added"; return t || ""; };
export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartLoading, setIsCartLoading] = useState(true);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("United Kingdom");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [phone, setPhone] = useState("");
  const [altPhone, setAltPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("PayFast - Visa / Mastercard");
  const [orderSent, setOrderSent] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [emailSent, setEmailSent] = useState(true);
  const [isPlacing, setIsPlacing] = useState(false);
  const placingRef = useRef(false);
  useEffect(() => { try { const raw: any = JSON.parse(localStorage.getItem("krossford_cart") || localStorage.getItem("cart") || "[]"); const isExpired = raw && typeof raw === "object" && typeof raw.expiresAt === "number" && raw.expiresAt > 0 && raw.expiresAt <= Date.now(); const saved: CartItem[] = isExpired ? [] : (Array.isArray(raw) ? raw : Array.isArray(raw?.items) ? raw.items : []); if (isExpired) { try { localStorage.removeItem("krossford_cart"); } catch {} } setCart(saved); } catch { setCart([]); } setIsCartLoading(false); }, []);
  useEffect(() => { if (phone) setPhone(buildFullPhone(country, phone)); if (altPhone) setAltPhone(buildFullPhone(country, altPhone)); }, [country]);
  const total = cart.reduce((sum, it) => sum + Number(it.price || 0) * Number(it.quantity || 1), 0);
  const isWholesale = cart.some((it) => it.customerType === "B2B");
  const mainItems = cart.filter((it) => !it.isAddon);
  const mainTotal = mainItems.reduce((sum, it) => sum + Number(it.price || 0) * Number(it.quantity || 1), 0);
  const hasOnlyAddon = cart.length > 0 && mainItems.length === 0;
  const isBelowMinimum = !isWholesale && cart.length > 0 && mainTotal < MINIMUM_ORDER;
  const isCheckoutLocked = hasOnlyAddon || isBelowMinimum;
  const remainingToMinimum = Math.max(0, MINIMUM_ORDER - mainTotal);
  const paymentTerms = isWholesale ? "Wholesale: 50% Advance - 50% Before Dispatch" : "Retail: 100% Secure Advance Payment";
  const deliveryText = isWholesale ? "Bulk Production: 30-45 Working Days After Order Confirmation (Sample Approved)" : "Estimated Total: 12-17 Working Days = Crafting 7-10 + Delivery 5-7, Monday to Saturday";
  const handlePlaceOrder = async () => {
    if (placingRef.current || isPlacing) return;
    if (hasOnlyAddon) { alert("Add-On alone cannot checkout. Please add a main product of $99.99 or more."); return; }
    if (isBelowMinimum) { alert(`Minimum order is $99.99 for Retail. Please add $${remainingToMinimum.toFixed(2)} more to place your order.`); return; }
    const fullName = `${capWords(firstName)} ${capWords(lastName)}`.trim();
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !country.trim() || !address.trim() || !city.trim() || !state.trim() || !postalCode.trim() || !phone.trim()) { alert("Please fill First Name, Last Name, Email, Country, Address, City, State, Postal Code and Phone"); return; }
    if (cart.length === 0) { alert("Your cart is empty"); return; }
    placingRef.current = true; setIsPlacing(true);
    const itemsText = cart.map((it, i) => `${i + 1}. ${it.name} - Color: ${it.colorName} - Type: ${it.customerType} - Qty: ${it.quantity} - $${it.price} - Custom: ${it.additionalOption}${it.customText ? ` (${it.customText})` : ""}${it.uploadedFileName ? ` - File: ${it.uploadedFileName}` : ""}${it.isAddon ? " - ADD-ON (ships with main product)" : ""}${it.customMade?.enabled ? ` - CUSTOM MADE HANDSTITCHED: ${customMadeLabel(it.customMade.type)}${it.customMade.detail ? ` - Detail: ${it.customMade.detail}` : ""}${it.customMade.fileName ? ` - Design Image: ${it.customMade.fileName}` : ""}` : ""}${it.extraChargesNote ? ` - ${it.extraChargesNote}` : ""}`).join("\n");
    const items = cart.map((it) => ({ name: it.name, image: it.image, color: it.colorName || "Not specified", size: it.size || "Not specified", quantity: Number(it.quantity || 1), unitPrice: Number(it.price || 0), customization: [it.additionalOption !== "none" ? it.additionalOption : "", it.customText, it.uploadedFileName ? `File: ${it.uploadedFileName}` : "", it.isAddon ? "Add-On" : "", it.customMade?.enabled ? `Custom Made: ${customMadeLabel(it.customMade.type)}${it.customMade.detail ? ` - ${it.customMade.detail}` : ""}${it.customMade.fileName ? ` - Design Image: ${it.customMade.fileName}` : ""}` : "", it.extraChargesNote || ""].filter(Boolean).join("; ") }));
    const message = [`Country: ${country}`, `Address: ${address}`, `City: ${city}`, `State / Province: ${state}`, `Postal / ZIP Code: ${postalCode}`, altPhone ? `Alternate / Contact Number: ${altPhone}` : "", `Payment Method: ${paymentMethod}`, `Payment Terms: ${paymentTerms}`, deliveryText, "Shipment + Delivery Charges: Separate - To Be Confirmed In Writing Before Payment", "Extra Customization Charges: To Be Confirmed", "", `ITEMS:\n${itemsText}`].filter(Boolean).join("\n");
    try {
      const response = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "submit", channel: "B2C", lead: { source: "b2c-checkout", channel: "B2C", enquiryType: "B2C", customerName: fullName, email: email.trim(), contact: phone, product: cart.map((it) => it.name).join(", "), quantity: String(items.reduce((sum, item) => sum + item.quantity, 0)), total, items, message } }) });
      const result: { success?: boolean; orderId?: string; error?: string; emailSent?: boolean } = await response.json();
      if (!response.ok || !result.success || !result.orderId) { alert(result.error || "We couldn't submit your order. Please try again."); placingRef.current = false; setIsPlacing(false); return; }
      setEmailSent(result.emailSent !== false); setOrderId(result.orderId); localStorage.removeItem("krossford_cart"); localStorage.removeItem("cart"); window.dispatchEvent(new Event("cartUpdated")); setOrderSent(true);
    } catch { alert("We couldn't submit your order. Please try again."); placingRef.current = false; setIsPlacing(false); }
  };
  if (orderSent) { return (<div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-4 px-4 sm:px-6 pt-10 pb-12 text-center w-full overflow-x-hidden"><div className="w-14 h-14 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full flex items-center justify-center text-2xl">✓</div><p className="text-2xl font-bold" style={{ fontFamily: "var(--font-brand)" }}>Order Sent!</p>{emailSent ? (<p className="text-xs text-zinc-400 max-w-md leading-relaxed">Your order confirmation was sent to {email}.</p>) : (<p className="text-xs text-amber-400 max-w-md leading-relaxed">Order received - Email confirmation could not be confirmed this time. Our team will contact you on WhatsApp / Email shortly. Your Order ID is below, please save it.</p>)}<p className="text-sm font-bold">Order ID: {orderId}</p><Link href="/shop" className="bg-[#D4AF37] text-black px-6 py-3 rounded text-sm font-bold">Continue Shopping</Link><Link href="/b2b" className="text-xs underline text-zinc-400">Need Bulk? Go To B2B →</Link></div>); }
  if (isCartLoading) return <div className="min-h-screen bg-black text-white flex items-center justify-center text-sm px-4 pt-10">Loading Checkout...</div>;
  if (cart.length === 0) { return (<div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-4 px-4 sm:px-6 pt-10 pb-12 text-center w-full overflow-x-hidden"><p className="text-2xl font-bold" style={{ fontFamily: "var(--font-brand)" }}>Your cart is empty</p><Link href="/shop" className="bg-[#D4AF37] text-black px-6 py-3 rounded text-sm font-bold">Go To Shop</Link></div>); }
  return (
    <div className="min-h-screen bg-black text-white w-full overflow-x-hidden px-4 sm:px-6 md:px-12 pt-6 sm:pt-8 lg:pt-10 pb-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 w-full">
        <div>
          <p className="text-[#D4AF37] uppercase tracking-[0.25em] text-xs font-bold" style={{ fontFamily: "var(--font-brand)" }}>KROSSFORD</p>
          <h1 className="text-2xl sm:text-3xl font-bold uppercase break-words leading-snug mt-2" style={{ fontFamily: "var(--font-brand)" }}>Checkout</h1>
          <p className="text-xs text-zinc-400 mt-1">Guest Checkout — No Account Needed — Fill in your details to submit your order.</p>
          <p className="text-xs text-[#D4AF37] mt-2 tracking-wide">Cart → Checkout → Pay + Success • Genuine Leather - Leather Type Confirmed In Writing (Cow / Buffalo / Sheep / Goat / Camel) • {paymentTerms}</p>
          {isCheckoutLocked && !isWholesale && (<div className="mt-4 bg-red-500/10 border border-red-500/40 rounded p-3"><p className="text-xs font-bold text-red-400">{hasOnlyAddon ? "Add-On alone cannot checkout. Please add a main product of $99.99 or more." : `Minimum order is $99.99 for Retail. Please add $${remainingToMinimum.toFixed(2)} more to place your order.`}</p><Link href="/shop" className="inline-block mt-2 bg-[#D4AF37] text-black text-xs font-bold px-3 py-2 rounded">Go To Shop →</Link></div>)}
          <div className="mt-6 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3"><input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First Name *" className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-3 text-sm outline-none focus:border-[#D4AF37] placeholder:text-zinc-500 text-white" /><input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last Name *" className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-3 text-sm outline-none focus:border-[#D4AF37] placeholder:text-zinc-500 text-white" /></div>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email *" className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-3 text-sm outline-none focus:border-[#D4AF37] placeholder:text-zinc-500 text-white" />
            <PhoneInput country={country} value={phone} onChange={setPhone} label="Mobile / WhatsApp *" placeholder="3001234567" />
            <PhoneInput country={country} value={altPhone} onChange={setAltPhone} label="Alternate / Contact Number (Optional)" placeholder="3001234567" required={false} name="altPhone" />
            <select value={country} onChange={(e) => setCountry(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-3 text-sm outline-none focus:border-[#D4AF37] text-white">{CHECKOUT_COUNTRIES.map((c, i) => <option key={`${c}-${i}`} value={c}>{c}</option>)}</select>
            <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Full Address - Street, House No. *" rows={3} className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-3 text-sm outline-none focus:border-[#D4AF37] placeholder:text-zinc-500 text-white resize-none" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3"><input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City *" className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-3 text-sm outline-none focus:border-[#D4AF37] placeholder:text-zinc-500 text-white" /><input value={state} onChange={(e) => setState(e.target.value)} placeholder="State / Province *" className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-3 text-sm outline-none focus:border-[#D4AF37] placeholder:text-zinc-500 text-white" /></div>
            <input value={postalCode} onChange={(e) => setPostalCode(e.target.value)} placeholder="Postal / ZIP Code *" className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-3 text-sm outline-none focus:border-[#D4AF37] placeholder:text-zinc-500 text-white" />
            <p className="text-xs text-zinc-500">City, State &amp; Postal Code are required for international delivery. Retail delivery to Gulf / UK / USA / Europe. B2B orders accepted anywhere — use the <Link href="/b2b" className="underline text-[#D4AF37]">B2B Form</Link> for bulk.</p>
          </div>
          <div className="mt-4 bg-zinc-950 border border-zinc-800 rounded p-3"><p className="text-xs text-zinc-400">Shipping &amp; delivery charges, plus any extra customization charges, will be confirmed in writing before payment. They are not included in the product price.</p></div>
          <div className="mt-3 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded p-3 space-y-1"><p className="text-xs text-[#D4AF37] font-bold">Handcrafted • Custom Made On Demand • Courier: {DELIVERY_LABEL} • {deliveryText} • Full Tracking Provided • Retail delivery to Gulf / UK / USA / Europe</p><p className="text-xs text-zinc-300">We don&apos;t keep ready-made stock. Every Krossford bag is handcrafted &amp; custom made on demand as per buyer &amp; customer requirement, only after your order.</p><p className="text-xs text-zinc-400 mt-1">We Always Aim To Deliver Earlier.</p></div>
        </div>
        <div>
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 sm:p-5 w-full overflow-hidden">
            <p className="text-xs font-bold tracking-widest uppercase text-zinc-300">Order Summary</p>
            {!isWholesale && (<div className="mt-3 bg-zinc-900 border border-[#D4AF37]/30 rounded p-3 flex justify-between text-xs font-bold"><span className="text-white">Minimum Order $99.99 — Retail</span><span className="text-[#D4AF37]">${mainTotal.toFixed(2)} / $99.99</span></div>)}
            <div className="mt-4 space-y-4">{cart.map((it) => (<div key={it.id} className="flex gap-3"><img src={it.image} alt={it.name} className="w-16 h-16 object-cover rounded shrink-0" /><div className="flex-1 min-w-0"><p className="text-sm font-bold leading-tight break-words">{it.name}</p>{it.isAddon && (<span className="inline-block mt-1 bg-[#D4AF37] text-black text-xs font-bold px-2 py-0.5 rounded-full uppercase">Add-On — Ships With Main Product</span>)}<p className="text-xs text-zinc-400">Color: {it.colorName} | {it.customerType} | Qty: {it.quantity}</p>{it.additionalOption !== "none" && (<p className="text-xs text-[#D4AF37] break-words">Custom: {it.additionalOption} {it.customText}</p>)}{it.customMade?.enabled && (<div className="mt-1 bg-[#D4AF37]/10 border border-[#D4AF37]/40 rounded px-2 py-1"><p className="text-xs text-[#D4AF37] font-bold">Custom Made - Handstitched - On Customer Demand</p>{it.customMade.type && <p className="text-xs text-zinc-200">What To Customize: {customMadeLabel(it.customMade.type)}</p>}{it.customMade.detail && <p className="text-xs text-zinc-300 break-words">Detail: {it.customMade.detail}</p>}{it.customMade.fileName && <p className="text-xs text-zinc-400 break-words">Design Image: {it.customMade.fileName}</p>}<p className="text-xs text-[#D4AF37]">Rates will depend on design - Final price will be confirmed after order confirmation.</p></div>)}</div><p className="text-sm font-bold shrink-0 whitespace-nowrap">${Number(it.price) * Number(it.quantity)}</p></div>))}</div>
            <div className="mt-4 pt-4 border-t border-zinc-800 flex justify-between"><span className="font-bold">Total (Product Only)</span><span className="font-bold">${total}</span></div>
            <p className="text-xs text-zinc-500 mt-1">+ Shipment / Delivery - To Be Confirmed In Writing Before Payment</p>
            <div className="mt-5 bg-black border border-zinc-800 rounded p-4"><p className="text-xs font-bold tracking-widest uppercase text-zinc-300">Payment Method - International Only • USD • Krossford Enterprises</p><div className="mt-3 space-y-2">{PAYMENTS.map((p) => (<label key={p.id} className={`flex items-start gap-2 bg-zinc-950 border rounded p-3 cursor-pointer ${paymentMethod === p.id ? "border-[#D4AF37]" : "border-zinc-800"}`}><input type="radio" name="payment" checked={paymentMethod === p.id} onChange={() => setPaymentMethod(p.id)} className="mt-1 accent-[#D4AF37]" /><span><span className="block text-sm font-bold">{p.title} {p.badge && <span className="text-xs bg-[#D4AF37] text-black px-1.5 py-0.5 rounded ml-1">{p.badge}</span>}</span><span className="block text-xs text-zinc-400 mt-1">{p.desc}</span></span></label>))}</div><p className="text-xs text-zinc-500 mt-3">After placing order, our team will confirm payment details on WhatsApp. Your order will be dispatched after payment confirmation. {paymentTerms}.</p></div>
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-center"><span className="bg-black border border-zinc-800 rounded-full px-3 py-1.5 text-xs text-zinc-300">✓ Secure Payment</span><span className="bg-black border border-zinc-800 rounded-full px-3 py-1.5 text-xs text-zinc-300">✓ Genuine Leather</span><span className="bg-black border border-zinc-800 rounded-full px-3 py-1.5 text-xs text-zinc-300">✓ Handcrafted • Custom Made On Demand</span><span className="bg-black border border-zinc-800 rounded-full px-3 py-1.5 text-xs text-zinc-300">✓ Full Tracking</span></div>
            <button onClick={handlePlaceOrder} disabled={isPlacing || isCheckoutLocked} className={`mt-4 w-full py-3.5 rounded text-sm font-bold uppercase ${(isPlacing || isCheckoutLocked) ? "bg-zinc-700 text-zinc-400 cursor-not-allowed" : "bg-[#E8C15A] text-black hover:bg-[#D4AF37] border-2 border-[#E8C15A] shadow-[0_0_22px_rgba(232,193,90,0.4)]"}`}>{isCheckoutLocked ? (hasOnlyAddon ? "Add Main Product To Checkout" : `Add $${remainingToMinimum.toFixed(2)} More To Checkout`) : isPlacing ? "Placing Order... Please Wait" : "Place Order →"}</button>
            <Link href="/cart" className="block text-center mt-3 text-xs underline text-zinc-500">Back to Cart</Link>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-8 bg-zinc-950 border border-zinc-800 rounded-lg p-4 sm:p-5 space-y-2">
        <p className="text-xs text-zinc-300 leading-relaxed"><span className="font-bold text-white">Returns:</span> Manufacturing defect / wrong product - report within 48 hours with photos / video. Transit damage - report within 5-7 days with unboxing video + clear photos. Full details: <Link href="/policies" className="underline text-[#D4AF37]">Returns</Link></p>
        <p className="text-xs text-zinc-300 leading-relaxed">Delivery charges are separate, not included in product price - confirmed in writing before payment. Details: <Link href="/policies" className="underline text-[#D4AF37]">Shipping</Link></p>
      </div>
    </div>
  );
}