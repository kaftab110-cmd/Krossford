"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

type Buyer = { buyerId: string; password: string; name?: string; company?: string; email?: string; phone?: string; country?: string; createdAt?: number; blocked?: boolean };

const TIERS = [
  { product: "Leather Jacket - Biker / Bomber", tiers: "50+ $45 • 200+ $38 • 500+ $32 • 1000+ $27", moq: "MOQ: 50 Pcs" },
  { product: "Leather Biker Suit - 2 Piece", tiers: "25+ $120 • 100+ $105 • 300+ $92 • 500+ $82", moq: "MOQ: 25 Sets" },
  { product: "Bags, Belts & Wallets - Bulk", tiers: "100+ $28 • 300+ $23 • 500+ $19 • 1000+ $15", moq: "MOQ: 100 Pcs" },
];

export default function AdminB2B() {
  const [buyers, setBuyers] = useState<Buyer[]>([]);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState("");

  const load = () => {
    try { setBuyers(JSON.parse(localStorage.getItem("krossford_b2b_buyers") || "[]")); }
    catch { setBuyers([]); }
  };
  useEffect(() => { load(); }, []);

  const save = (list: Buyer[]) => {
    setBuyers(list);
    localStorage.setItem("krossford_b2b_buyers", JSON.stringify(list));
  };

  const clearSessionIfBlocked = (id: string, blocked: boolean) => {
    if (!blocked) return;
    try {
      const sess = JSON.parse(localStorage.getItem("krossford_b2b_session") || "null");
      if (sess && sess.buyerId === id) localStorage.removeItem("krossford_b2b_session");
    } catch {}
  };

  const toggleBlock = (id: string) => {
    const target = buyers.find((b) => b.buyerId === id);
    const nextBlocked = !target?.blocked;
    save(buyers.map((b) => b.buyerId === id ? { ...b, blocked: nextBlocked } : b));
    clearSessionIfBlocked(id, nextBlocked);
  };

  const resetPassword = (id: string) => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let p = "";
    for (let i = 0; i < 8; i++) p += chars[Math.floor(Math.random() * chars.length)];
    save(buyers.map((b) => b.buyerId === id ? { ...b, password: p } : b));
    alert(`New Password for ${id}:\n${p}\n\nSend this to the buyer on WhatsApp / Email.`);
  };

  const deleteBuyer = (id: string) => {
    if (!confirm(`Delete buyer ${id}? This cannot be undone.`)) return;
    save(buyers.filter((b) => b.buyerId !== id));
    try {
      const sess = JSON.parse(localStorage.getItem("krossford_b2b_session") || "null");
      if (sess && sess.buyerId === id) localStorage.removeItem("krossford_b2b_session");
    } catch {}
  };

  const copyLogin = async (b: Buyer) => {
    try {
      await navigator.clipboard.writeText(`Buyer ID: ${b.buyerId}\nPassword: ${b.password}`);
      setCopied(b.buyerId);
      setTimeout(() => setCopied(""), 2000);
    } catch {}
  };

  const filtered = buyers.filter((b) => `${b.buyerId} ${b.name} ${b.company} ${b.email} ${b.country}`.toLowerCase().includes(search.toLowerCase()));

  const activeCount = buyers.filter((b) => !b.blocked).length;
  const blockedCount = buyers.filter((b) => b.blocked).length;

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
          <Link href="/admin" className="bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded text-xs font-bold hover:border-amber-400">← Back to Dashboard</Link>
          <span className="text-xs text-zinc-400">B2B Wholesale</span>
        </div>

        <h1 className="font-serif tracking-[0.25em] font-bold text-amber-400 uppercase text-center text-2xl">B2B Wholesale - Buyers</h1>
        <p className="text-center text-xs text-zinc-400">System-generated Buyer ID + Password • 50% Advance - 50% Before Dispatch • No prices are visible without login</p>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-zinc-900 border border-zinc-800 rounded p-4"><p className="text-2xl font-bold text-amber-400">{buyers.length}</p><p className="text-xs text-zinc-400 uppercase tracking-widest mt-1">Total Buyers</p></div>
          <div className="bg-zinc-900 border border-zinc-800 rounded p-4"><p className="text-2xl font-bold text-green-400">{activeCount}</p><p className="text-xs text-zinc-400 uppercase tracking-widest mt-1">Active</p></div>
          <div className="bg-zinc-900 border border-zinc-800 rounded p-4"><p className="text-2xl font-bold text-red-400">{blockedCount}</p><p className="text-xs text-zinc-400 uppercase tracking-widest mt-1">Blocked</p></div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded p-4 space-y-2">
          <h2 className="text-sm font-bold text-white">Tier Prices - Managed From Admin Panel</h2>
          {TIERS.map((t) => (
            <p key={t.product} className="text-xs text-zinc-300"><span className="text-amber-400 font-bold">{t.product}:</span> {t.tiers} <span className="text-zinc-500">• {t.moq}</span></p>
          ))}
          <p className="text-xs text-zinc-500">Note: These tiers are currently running from the B2B page. Later they will be managed from Supabase, so changing here will update the B2B page automatically.</p>
          <p className="text-xs text-zinc-500">Payment: Wholesale 50% Advance — 50% Before Dispatch • Bulk Production: 30-45 Days After Sample Approval</p>
        </div>

        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search - Buyer ID / Name / Company / Email..." className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm outline-none focus:border-amber-400 placeholder:text-zinc-500" />

        <div className="bg-zinc-900 border border-zinc-800 rounded p-4">
          <p className="text-sm font-bold">Total B2B Buyers: {buyers.length}</p>
          {filtered.length === 0 ? (
            <p className="text-xs text-zinc-500 mt-3">No B2B buyer yet. When a buyer submits Request Access, their Buyer ID will appear here automatically.</p>
          ) : (
            <div className="space-y-3 mt-4">
              {filtered.map((b) => (
                <div key={b.buyerId} className="border border-zinc-800 rounded p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-amber-400 break-words">{b.buyerId} {b.blocked && <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded ml-1">BLOCKED</span>}</p>
                    <p className="text-xs text-zinc-300 mt-1 break-words">{b.name || ""} {b.company ? `• ${b.company}` : ""}</p>
                    <p className="text-xs text-zinc-500 break-words">{b.email || ""} {b.phone ? `• ${b.phone}` : ""} {b.country ? `• ${b.country}` : ""}</p>
                    <p className="text-xs text-zinc-500 mt-1">Password: <span className="text-white font-bold">{b.password}</span> {b.createdAt ? `• Joined: ${new Date(b.createdAt).toLocaleDateString()}` : ""}</p>
                  </div>
                  <div className="flex gap-2 shrink-0 flex-wrap">
                    <button onClick={() => copyLogin(b)} className="bg-zinc-800 border border-zinc-700 text-xs font-bold px-3 py-2 rounded hover:border-amber-400">{copied === b.buyerId ? "Copied ✓" : "Copy ID + Password"}</button>
                    <button onClick={() => resetPassword(b.buyerId)} className="bg-amber-400 text-black text-xs font-bold px-3 py-2 rounded">Reset Password</button>
                    <button onClick={() => toggleBlock(b.buyerId)} className={`text-xs font-bold px-3 py-2 rounded border ${b.blocked ? "border-green-500 text-green-400" : "border-red-500 text-red-400"}`}>{b.blocked ? "Unblock" : "Block"}</button>
                    <button onClick={() => deleteBuyer(b.buyerId)} className="text-xs font-bold px-3 py-2 rounded border border-zinc-700 text-zinc-400 hover:border-red-500 hover:text-red-400">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="text-center text-xs text-zinc-500">Buyers are stored in this browser&apos;s localStorage — Supabase saving will be added later when payment gateway work starts.</p>
      </div>
    </div>
  );
}