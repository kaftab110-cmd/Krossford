// FOLDER: components
// FILE: AIChatbot.tsx - KROSSFORD FINAL - VERIFIED 2026-12-09 - NO CHANGE NEEDED
// FIX 2026-12-13: 1) Chat box ki tooti hui classes "sm:w-" + "h-" -> "sm:w-" + "h-" - pehle size apply hi nahi ho rahi thi, mobile pe box bigad raha tha. 2) Header se fake "Online" hataya -> "Replies on working hours" - team har waqt online nahi hoti, jhootha dawa nahi karna.
// FIX 2026-12-13 HUMAN LOOK: "Ask Krossford AI" -> "Chat With Us", "KROSSFORD AI Assistant" -> "Krossford - Chat With Us", emoji 💬 📷 ✅ ➤ hatake saaf lafz lagaye. Buyer ko AI-bani website nahi, human team wali website lagegi. Chat / WhatsApp ka kaam same hai. Baaki sab same.
// AUDIT 2026-12-09: WA+AI small locked bottom-right, chat box 380px x 520px fixed, MOQ sahi, price Product Page pe, delivery Retail 12-17 / Bulk 30-45 After Order Confirmation (Sample Approved), payment Retail 100% / Wholesale 50%+50%, WhatsApp text generic (Retail ko Bulk Quote nahi bolta).
// FIX - 2026-12-12 HYDRATION: Browser extension button pe fdprocessedid laga deta hai, server ko nazar nahi aata isliye hydration mismatch aata tha. Har <button> pe suppressHydrationWarning lagaya. Baaki sab same.
"use client";
import { useState, useRef, useEffect } from "react";
import { products } from "@/lib/data/shop";
type Msg = { sender: "user" | "ai"; text: string; image?: string };
const BUSINESS_WHATSAPP = "923030006759";
const WHATSAPP_LINK = `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent("Hi KROSSFORD, I want to order leather products.")}`;
export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ sender: "ai", text: "Hello! Welcome to KROSSFORD. How can I help you with your leather order today? You can also upload your design photo." }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isOpen, pendingImage]);
  useEffect(() => { if (isOpen) setTimeout(() => inputRef.current?.focus(), 100); }, [isOpen]);
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => { const file = e.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { setPendingImage(reader.result as string); setTimeout(() => inputRef.current?.focus(), 100); }; reader.readAsDataURL(file); e.target.value = ""; };
  const getOfflineReply = (q: string): string => {
    const lower = q.toLowerCase();
    const hasWord = (w: string) => new RegExp(`\\b${w}\\b`).test(lower);
    const isBulk = lower.includes("bulk") || lower.includes("b2b") || lower.includes("wholesale");
    if (isBulk) return `Absolutely! For ${q}, wholesale orders are available. MOQ: Leather Jacket 50+ Pcs • Biker Suit 25+ Sets • Bags / Belts / Wallets 100+ Pcs. Payment: 50% Advance + 50% Before Dispatch. Sample First - Order confirmed only after Sample Approval. Which product, color and logo or customization options do you need? Would you like to start with a sample or receive a wholesale quote in writing?`;
    if (lower.includes("price") || lower.includes("cost") || lower.includes("rate") || lower.includes("how much")) return `Prices depend on product, design, leather and quantity - Final price is shown on the Product Page. Shipping and delivery charges are separate and will be confirmed in writing before payment. Which product are you interested in?`;
    if (hasWord("hello") || hasWord("hi") || hasWord("hey")) return "Hello! Welcome to KROSSFORD. Which product are you interested in? Bag, wallet, jacket, or belt? Are you looking for a single item or a wholesale order?";
    if (lower.includes("b2c") || lower.includes("single")) return `Single-piece orders are available. Retail: Minimum Order $99.99 • 100% Advance • Delivery via Standard / Express / Economy courier service - Delivery charges confirmed in writing before payment.`;
    if (lower.includes("sample")) return "Paid samples are available. Sample First - Bulk order confirmed only after Sample Approval. Sample price and details will be confirmed in writing in your quotation.";
    if (lower.includes("shipment") || lower.includes("delivery") || lower.includes("shipping") || lower.includes("total") || lower.includes("courier")) return "Shipping and delivery charges are separate, not included in the product price, and will be confirmed in writing before payment. Your tracking number will be shared after dispatch. Estimated Total: Retail 12-17 Working Days • Bulk 30-45 Working Days After Order Confirmation (Sample Approved).";
    if (lower.includes("custom") || lower.includes("engrav") || lower.includes("logo") || lower.includes("design") || lower.includes("photo") || lower.includes("image") || lower.includes("glove")) return `Thanks for your design! For ${q}, custom names, engraving, and logos are available. Extra charges may apply and will be confirmed in writing with your order. You can also send the design on 【entity-WhatsApp¦canonical_name=WhatsApp】.`;
    if (lower.includes("payment") || lower.includes("pay")) return "Payment Terms: Retail - 100% Advance • Wholesale - 50% Advance + 50% Before Dispatch. Payment details will be shared on WhatsApp / Email after your order is confirmed in writing.";
    const found = products.find(p => lower.includes(p.name.toLowerCase().split(" ")[0]));
    if (found) return `${found.name} - ${found.description || found.category}. Please check the Product Page for final price, colour and designs. Select a colour and add it to your cart.`;
    return "You can select a product from the Shop page and check out, or place an order on 【entity-WhatsApp¦canonical_name=WhatsApp】. Would you like information about pricing, wholesale orders, samples, or shipping?";
  };
  const handleSend = async () => {
    if (!input.trim() && !pendingImage) return;
    const userMsg: Msg = { sender: "user", text: input.trim() || "Here is my design photo.", image: pendingImage || undefined };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages); setInput(""); setPendingImage(null); setLoading(true);
    try { const userLanguage = navigator.language || "en"; const userCountry = Intl.DateTimeFormat().resolvedOptions().timeZone; const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: newMessages, userLanguage, userCountry }) }); const data = await res.json(); if (!data.reply || data.reply.includes("Sorry, please try again")) { setMessages([...newMessages, { sender: "ai", text: getOfflineReply(userMsg.text) }]); } else { setMessages([...newMessages, { sender: "ai", text: data.reply }]); } } catch (e) { setMessages([...newMessages, { sender: "ai", text: getOfflineReply(userMsg.text) }]); }
    setLoading(false); setTimeout(() => inputRef.current?.focus(), 100);
  };
  const sendToWhatsApp = () => { const lastUserMsg = [...messages].reverse().find(m => m.sender === "user")?.text || "I want to order leather products"; const text = `Hi KROSSFORD, I want to order:\n${lastUserMsg}\n\nPlease send me Quote / Sample details.`; window.open(`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank"); };
  return (
    <>
      {!isOpen && (<div className="fixed right-3 bottom-3 sm:right-4 sm:bottom-4 z-50 flex flex-col items-end gap-1.5"><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-10 h-10 sm:w-11 sm:h-11 bg-[#25D366] rounded-full flex items-center justify-center text-xs font-bold shadow-lg border-2 border-white shrink-0" title="Chat on WhatsApp - +92303 0006759">WA</a><button suppressHydrationWarning onClick={() => setIsOpen(true)} className="bg-black text-white px-2.5 py-1.5 rounded-full shadow-lg text-xs font-bold border border-zinc-700 whitespace-nowrap shrink-0">Chat With Us</button></div>)}
      {isOpen && (<div className="fixed right-3 bottom-3 sm:right-4 sm:bottom-4 z-50 w-[calc(100vw-24px)] sm:w- max-w-[calc(100vw-24px)] h- max-h-[calc(100dvh-24px)] bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden border"><div className="bg-black text-white p-3 flex justify-between items-center gap-2 min-w-0"><div className="min-w-0"><p className="text-sm font-bold truncate">Krossford — Chat With Us</p><p className="text-xs text-zinc-400 truncate">Replies on working hours • WhatsApp +92303 0006759</p></div><button suppressHydrationWarning onClick={() => setIsOpen(false)} className="text-xl leading-none px-2 shrink-0 cursor-pointer">×</button></div><div className="flex-1 overflow-y-auto p-3 space-y-3 bg-zinc-50 min-h-0">{messages.map((m, i) => (<div key={i} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}><div className={`max-w-[80%] px-3 py-2 rounded-lg text-sm leading-relaxed whitespace-pre-line break-words ${m.sender === "user" ? "bg-black text-white" : "bg-white border text-black"}`}>{m.image && <img src={m.image} alt="design" className="w-full rounded mb-1" />}{m.text}</div></div>))}{loading && <p className="text-xs text-zinc-500">Krossford Team is typing...</p>}<div className="flex flex-col gap-2 pt-1"><button suppressHydrationWarning onClick={sendToWhatsApp} className="w-full bg-green-500 text-white py-2 rounded-full text-sm font-bold shadow">Continue on WhatsApp → - +92303 0006759</button></div><div ref={bottomRef} /></div>{pendingImage && (<div className="p-2 bg-zinc-100 border-t relative"><div className="relative inline-block"><img src={pendingImage} alt="preview" className="w-20 h-20 object-cover rounded-lg border" /><button suppressHydrationWarning onClick={() => setPendingImage(null)} className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">×</button></div><p className="text-xs text-zinc-500 mt-1">Image ready. Now write text below and press Send.</p></div>)}<div className="p-2 border-t flex gap-2 items-center bg-white min-w-0"><button suppressHydrationWarning onClick={() => fileRef.current?.click()} className="text-xs font-bold px-2 shrink-0" title="Upload design photo">Photo</button><input type="file" accept="image/*" ref={fileRef} className="hidden" onChange={handleImageSelect} /><input ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") handleSend(); }} placeholder="Type in any language..." autoFocus className="flex-1 border rounded-full px-3 py-2 text-sm outline-none bg-white text-black min-w-0" /><button suppressHydrationWarning onClick={handleSend} className="bg-black text-white px-3 py-2 rounded-full text-sm font-bold shrink-0">Send</button></div></div>)}
    </>
  );
}