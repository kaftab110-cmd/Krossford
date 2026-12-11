// FOLDER: app/admin/b2b
// FILE: page.tsx - KROSSFORD ADMIN - B2B BUYERS ONLY - GOOGLE SHEET SYSTEM - UPDATED 2026-12-11
// FIX 2026-12-11: Refresh button lagaya - naya Buyer aaye to dobara Code daale baghair list refresh hogi. Pending ka 4th card lagaya - Pending sabse important hai.
// LOCKED: No Buyer ID - Login Email + Password se hai. Password kabhi nahi dikhega. Price sirf Written Quotation. B2C / Retail yahan nahi hoga.
"use client";
import { useState } from "react";
import Link from "next/link";

// GOOGLE SHEET API - CENTRAL B2B SYSTEM - Public B2B wali same URL - Do not change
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

type Buyer = { name?: string; company?: string; email?: string; phone?: string; country?: string; product?: string; quantity?: string; whiteLabel?: string; status?: string; createdAt?: string | number };

export default function AdminB2B() {
  const [adminCode, setAdminCode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [buyers, setBuyers] = useState<Buyer[]>([]);
  const [search, setSearch] = useState("");
  const [adminError, setAdminError] = useState("");
  const [adminLoading, setAdminLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [copied, setCopied] = useState("");

  const loadBuyers = async (code: string) => {
    try {
      const r = await callB2BApi({ action: "list", adminCode: code });
      if (r.ok) { setBuyers(r.buyers || []); return true; }
      setAdminError(r.error || "Wrong Admin Code.");
      return false;
    } catch { setAdminError("Connection failed. Try again."); return false; }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError("");
    setAdminLoading(true);
    const ok = await loadBuyers(adminCode.trim());
    if (ok) setUnlocked(true);
    setAdminLoading(false);
  };

  // FIX 2026-12-11: Refresh - Code dobara daale baghair Sheet se nayi list laao
  const handleRefresh = async () => {
    setAdminError("");
    setRefreshing(true);
    await loadBuyers(adminCode.trim());
    setRefreshing(false);
  };

  const updateStatus = async (email: string, status: "approved" | "blocked") => {
    try {
      const r = await callB2BApi({ action: "setStatus", adminCode: adminCode.trim(), email, status });
      if (r.ok) await loadBuyers(adminCode.trim());
      else setAdminError(r.error || "Update failed.");
    } catch { setAdminError("Connection failed."); }
  };

  const copyEmail = async (b: Buyer) => {
    try {
      await navigator.clipboard.writeText(b.email || "");
      setCopied(b.email || "");
      setTimeout(() => setCopied(""), 2000);
    } catch {}
  };

  const filtered = buyers.filter((b) => `${b.name} ${b.company} ${b.email} ${b.phone} ${b.country} ${b.product}`.toLowerCase().includes(search.toLowerCase()));
  const activeCount = buyers.filter((b) => b.status === "approved").length;
  const blockedCount = buyers.filter((b) => b.status === "blocked").length;
  const pendingCount = buyers.filter((b) => b.status === "pending").length;

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white p-6">
        <div className="max-w-md mx-auto space-y-6 pt-10">
          <div className="text-center space-y-2">
            <p className="text-xs tracking-widest uppercase text-amber-400 font-bold">KROSSFORD Admin — B2B Buyers</p>
            <h1 className="text-2xl uppercase tracking-wider">Approve / Block B2B Buyers</h1>
            <p className="text-sm text-zinc-400">Buyers are Auto-Approved. Use this panel only to block an incorrect / fake buyer. List comes from Google Sheet.</p>
          </div>
          <form onSubmit={handleUnlock} className="bg-zinc-900 border border-amber-400/40 rounded-xl p-6 space-y-4">
            <label className="text-xs uppercase text-zinc-300">Admin Code *</label>
            <input type="password" value={adminCode} onChange={(e) => setAdminCode(e.target.value)} placeholder="Admin Code" required className="w-full bg-zinc-950 border border-zinc-800 rounded px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none" />
            {adminError && <p className="text-xs text-red-400 text-center">{adminError}</p>}
            <button type="submit" disabled={adminLoading} className="w-full bg-amber-400 text-black font-bold text-xs uppercase tracking-widest py-3 rounded hover:bg-amber-300">{adminLoading ? "Checking..." : "Unlock Admin Panel →"}</button>
          </form>
          <Link href="/admin" className="block text-center text-xs underline text-amber-400">← Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
          <Link href="/admin" className="bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded text-xs font-bold hover:border-amber-400">← Back to Dashboard</Link>
          <span className="text-xs text-zinc-400">B2B Wholesale — Bulk Buyers Only</span>
        </div>

        <h1 className="font-serif tracking-[0.25em] font-bold text-amber-400 uppercase text-center text-2xl">B2B Wholesale - Buyers</h1>
        <p className="text-center text-xs text-zinc-400">Sirf Bulk Buyers — Retail Customer Yahan Nahi Hoga • Price on Written Quotation Only • 50% Advance - 50% Before Dispatch</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="bg-zinc-900 border border-zinc-800 rounded p-4"><p className="text-2xl font-bold text-amber-400">{buyers.length}</p><p className="text-xs text-zinc-400 uppercase tracking-widest mt-1">Total B2B Buyers</p></div>
          <div className="bg-zinc-900 border border-zinc-800 rounded p-4"><p className="text-2xl font-bold text-green-400">{activeCount}</p><p className="text-xs text-zinc-400 uppercase tracking-widest mt-1">Approved</p></div>
          <div className="bg-zinc-900 border border-zinc-800 rounded p-4"><p className="text-2xl font-bold text-yellow-300">{pendingCount}</p><p className="text-xs text-zinc-400 uppercase tracking-widest mt-1">Pending</p></div>
          <div className="bg-zinc-900 border border-zinc-800 rounded p-4"><p className="text-2xl font-bold text-red-400">{blockedCount}</p><p className="text-xs text-zinc-400 uppercase tracking-widest mt-1">Blocked</p></div>
        </div>
        {adminError && <p className="text-center text-xs text-red-400">{adminError}</p>}

        {/* B2B PRICING — NO FIXED PRICE — ONLY WRITTEN QUOTATION */}
        <div className="bg-zinc-900 border border-amber-400/40 rounded p-4 space-y-2">
          <h2 className="text-sm font-bold text-white">B2B Pricing — Written Quotation Only</h2>
          <p className="text-xs text-zinc-300">B2B me koi fixed price nahi hai. Price sirf <span className="text-amber-400 font-bold">Written Quotation</span> pe hogi — Product + Quantity + Custom Logo / Design dekh ke.</p>
          <p className="text-xs text-zinc-300">MOQ — Jackets: 50+ • Biker Suit: 25+ Sets • Bags / Belts / Wallets: 100+ • Price Quotation pe confirm hogi.</p>
          <p className="text-xs text-zinc-500">Payment: 50% Advance — 50% Before Dispatch • Bulk Production: 30-45 Working Days After Sample Approval • FOB Standard, CIF on Request</p>
          <p className="text-xs text-zinc-500">Retail Price / Retail Sale / Retail Discount yahan nahi dikhega — Ye sirf B2B hai.</p>
        </div>

        {/* B2B TERMS — SIRF B2B */}
        <div className="bg-zinc-900 border border-zinc-800 rounded p-4 space-y-1">
          <h2 className="text-sm font-bold text-white">B2B Terms — Bulk Only</h2>
          <p className="text-xs text-zinc-400">1. Sample pehle approve hoga, phir Bulk confirm hoga.</p>
          <p className="text-xs text-zinc-400">2. Order sirf Written Quotation + Sample Approval + Written Confirmation ke baad confirm hoga.</p>
          <p className="text-xs text-zinc-400">3. B2B Login sirf Enquiry / Quotation ke liye hai — Payment / Order Confirmation nahi hai.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search - Name / Company / Email / Phone..." className="flex-1 bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm outline-none focus:border-amber-400 placeholder:text-zinc-500" />
          <button onClick={handleRefresh} disabled={refreshing} className="bg-amber-400 text-black text-xs font-bold uppercase tracking-widest px-5 py-3 rounded hover:bg-amber-300 disabled:opacity-60 shrink-0">{refreshing ? "Refreshing..." : "↻ Refresh List"}</button>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded p-4">
          <p className="text-sm font-bold">Total B2B Buyers: {buyers.length} — From Google Sheet</p>
          {filtered.length === 0 ? (
            <p className="text-xs text-zinc-500 mt-3">No B2B buyer yet. Jab buyer Public B2B pe signup karega, wo yahan Sheet se aa jayega.</p>
          ) : (
            <div className="space-y-3 mt-4">
              {filtered.map((b) => (
                <div key={b.email} className="border border-zinc-800 rounded p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-amber-400 break-words">{b.company || b.name} {b.status === "blocked" && <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded ml-1">BLOCKED</span>} {b.status === "pending" && <span className="text-xs bg-yellow-600 text-white px-2 py-0.5 rounded ml-1">PENDING</span>}</p>
                    <p className="text-xs text-zinc-300 mt-1 break-words">{b.name || ""} {b.company ? `• ${b.company}` : ""}</p>
                    <p className="text-xs text-zinc-500 break-words">{b.email || ""} {b.phone ? `• ${b.phone}` : ""} {b.country ? `• ${b.country}` : ""}</p>
                    <p className="text-xs text-zinc-500 mt-1">Product: {b.product || "-"} • Qty: {b.quantity || "-"} • White Label: {b.whiteLabel || "-"}</p>
                    <p className="text-xs text-zinc-500 mt-1">Status: {(b.status || "pending").toUpperCase()}</p>
                    <p className="text-xs text-zinc-500 mt-1">Password: •••••••• — Password yahan nahi dikhega — Facebook / Gmail jaisa system hai.</p>
                  </div>
                  <div className="flex gap-2 shrink-0 flex-wrap">
                    <button onClick={() => copyEmail(b)} className="bg-zinc-800 border border-zinc-700 text-xs font-bold px-3 py-2 rounded hover:border-amber-400">{copied === b.email ? "Copied ✓" : "Copy Email"}</button>
                    <button disabled title="Password Reset — Coming Soon — Auto Email 60 Min" className="bg-zinc-800 border border-zinc-700 text-zinc-500 text-xs font-bold px-3 py-2 rounded cursor-not-allowed">Reset — Coming Soon</button>
                    <button onClick={() => b.email && updateStatus(b.email, "approved")} className="text-xs font-bold px-3 py-2 rounded border border-green-500 text-green-400">✓ Approve</button>
                    <button onClick={() => b.email && updateStatus(b.email, "blocked")} className="text-xs font-bold px-3 py-2 rounded border border-red-500 text-red-400">✕ Block</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="text-center text-xs text-zinc-500">B2B Buyers Google Sheet me save hain — Public B2B aur Admin B2B dono wohi Sheet dekhte hain. Password Reset — Note me hai — Baad me Auto Email 60 Min wala system aayega.</p>
      </div>
    </div>
  );
}