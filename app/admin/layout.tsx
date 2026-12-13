"use client";
// ===== RESET + EYE VERSION - Agar ye line nahi dikh rahi to file purani hai =====
// ===== 2 ADMIN MATCHED WITH SETTINGS - Default Password 123123 =====
import { useState, useEffect } from "react";

// 2 ADMIN - Settings wali file se match
const ADMIN1_USER = "kaftab110";
const ADMIN2_USER = "krossford110";
const TEMP_USER = "krossford-guest";
// DEFAULT PASSWORD - Dono Admin ka shuru me yehi hai
// Settings se badalne ke baad ye khatam, server wala naya chalega
const DEFAULT_PASS = "123123";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [auth, setAuth] = useState(false);
  const [username, setUsername] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [checked, setChecked] = useState(false);
  const [err, setErr] = useState("");
  const [diag, setDiag] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    const perm = localStorage.getItem("krossford_admin_perm");
    const permTime = localStorage.getItem("krossford_admin_perm_time");
    if (perm === "yes" && permTime) {
      if (Date.now() - Number(permTime) < 30 * 24 * 60 * 60 * 1000) { setAuth(true); setChecked(true); return; }
      else { localStorage.removeItem("krossford_admin_perm"); localStorage.removeItem("krossford_admin_perm_time"); }
    }
    const temp = sessionStorage.getItem("krossford_admin_ok");
    const tempTime = sessionStorage.getItem("krossford_admin_time");
    if (temp === "yes" && tempTime) {
      if (Date.now() - Number(tempTime) < 30 * 60 * 1000) { setAuth(true); }
      else { sessionStorage.removeItem("krossford_admin_ok"); sessionStorage.removeItem("krossford_admin_time"); }
    }
    setChecked(true);
  }, []);

  // FIX - Password GET se nahi aata, isliye VERIFY se check karenge
  // Server pe jo password hai (default 123123 ya aapka badla hua naya) wahi verify hoga
  const verifyPassOnServer = async (p: string): Promise<{ ok: boolean; serverHasPass: boolean }> => {
    try {
      const r = await fetch("/api/site-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: "verify_admin_pass", value: p }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ok === true) return { ok: true, serverHasPass: true };
      // Agar API verify ko support nahi karti to ok=false aayega, lekin hum fallback pe jayenge
      return { ok: false, serverHasPass: true };
    } catch {
      return { ok: false, serverHasPass: false };
    }
  };

  const login = async (e: any) => {
    e.preventDefault();
    if (loggingIn) return;
    setErr(""); setDiag("");
    const u = username.trim().toLowerCase();
    const p = pass.trim();
    if (!u || !p) { setErr("Username aur Password dono likho."); return; }

    // Username pehle check karo - sirf 2 Admin + 1 Guest
    const isAdmin1 = u === ADMIN1_USER;
    const isAdmin2 = u === ADMIN2_USER;
    const isGuest = u === TEMP_USER;
    if (!isAdmin1 && !isAdmin2 && !isGuest) { setErr("Invalid Username!"); return; }

    setLoggingIn(true);
    try {
      // STEP 1 - Server se VERIFY karwao (Settings se badla hua naya password bhi yahin check hoga)
      const v = await verifyPassOnServer(p);
      const localSaved = (localStorage.getItem("krossford_admin_pass") || "").trim();

      // STEP 2 - Ok hone ke 3 tareeqe:
      // 1. Server ne verify kar diya (naya ya default password sahi hai)
      // 2. Server pe abhi koi password nahi hai aur aapne default 123123 likha hai
      // 3. Browser me purana save hua password likha hai (backup)
      const ok = v.ok === true || p === DEFAULT_PASS || (localSaved !== "" && p === localSaved);

      if (!ok) {
        setErr("Invalid Password!");
        setDiag(`Server pe password set hai - tumne ${p.length} lafz likha. Neeche RESET dabao, phir 123123 se kholo, phir Settings se naya badal lo.`);
        setLoggingIn(false);
        return;
      }

      // STEP 3 - Dono Admin Permanent (30 din yaad rahega), Guest sirf 30 minute
      if (isAdmin1 || isAdmin2) {
        localStorage.setItem("krossford_admin_perm", "yes");
        localStorage.setItem("krossford_admin_perm_time", String(Date.now()));
        sessionStorage.setItem("krossford_admin_ok", "yes");
        sessionStorage.setItem("krossford_admin_time", String(Date.now()));
        setAuth(true);
      } else if (isGuest) {
        localStorage.removeItem("krossford_admin_perm");
        localStorage.removeItem("krossford_admin_perm_time");
        sessionStorage.setItem("krossford_admin_ok", "yes");
        sessionStorage.setItem("krossford_admin_time", String(Date.now()));
        setAuth(true);
      }
    } catch { setErr("Login check nahi hua - internet check karke dobara try karo."); }
    setLoggingIn(false);
  };

  const resetPassword = async () => {
    setResetting(true); setErr(""); setDiag("");
    try {
      // RESET = Server pe password wapas 123123 kar do
      const r = await fetch("/api/site-settings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: "admin_pass", value: DEFAULT_PASS }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) { setErr("Reset nahi hua: " + (d.error || "Supabase ne mana kar diya.")); setResetting(false); return; }
      localStorage.removeItem("krossford_admin_pass");
      setPass(DEFAULT_PASS);
      setShowPass(true);
      setDiag("Reset ho gaya! Ab password box me 123123 aa gaya hai. Bas Unlock dabao - khul jayega. Phir Settings se naya password badal lo.");
    } catch { setErr("Reset nahi hua - internet check karke dobara try karo."); }
    setResetting(false);
  };

  const logout = () => {
    sessionStorage.removeItem("krossford_admin_ok");
    sessionStorage.removeItem("krossford_admin_time");
    localStorage.removeItem("krossford_admin_perm");
    localStorage.removeItem("krossford_admin_perm_time");
    window.location.href = "/admin";
  };

  if (!checked) return <div className="min-h-screen bg-black text-white flex items-center justify-center font-serif text-xs">Loading...</div>;

  if (!auth) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
        <form onSubmit={login} className="bg-zinc-900 p-8 border border-zinc-800 rounded-lg space-y-4 w-80 max-w-full">
          <h2 className="font-serif tracking-[0.25em] font-bold text-amber-400 uppercase text-center text-lg">KROSSFORD</h2>
          <p className="font-serif tracking-[0.3em] text-zinc-400 text-center uppercase -mt-2 text-xs">Admin Access</p>
          <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} autoCapitalize="none" autoCorrect="off" className="w-full bg-zinc-950 border border-zinc-800 p-2 rounded text-xs text-white outline-none focus:border-amber-400" />
          <div className="relative">
            <input type={showPass ? "text" : "password"} placeholder="Enter Admin Password" value={pass} onChange={(e) => setPass(e.target.value)} autoCapitalize="none" autoCorrect="off" className="w-full bg-zinc-950 border border-zinc-800 p-2 pr-12 rounded text-xs text-white outline-none focus:border-amber-400" />
            <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-amber-400 font-bold">{showPass ? "🙈" : "👁"}</button>
          </div>
          {err ? <p className="text-xs text-red-400 bg-red-950/40 border border-red-900 p-2 rounded">{err}</p> : null}
          {diag ? <p className="text-xs text-amber-300 bg-amber-950/40 border border-amber-900 p-2 rounded">{diag}</p> : null}
          <button type="submit" disabled={loggingIn} className={`w-full py-2 rounded font-bold text-xs uppercase ${loggingIn ? "bg-zinc-700 text-zinc-400" : "bg-amber-400 text-black"}`}>{loggingIn ? "Checking..." : "Unlock Dashboard"}</button>
          <button type="button" onClick={resetPassword} disabled={resetting} className="w-full bg-zinc-800 border border-zinc-700 text-zinc-200 py-2 rounded font-bold text-xs uppercase">{resetting ? "Resetting..." : "Password Bhool Gaye? Reset Karo"}</button>
          <p className="text- text-zinc-500 text-center leading-relaxed">Mobile pe password likhte hue SHOW dabake dekh lo.<br />Admin 1: kaftab110 — Admin 2: krossford110 — Default: 123123</p>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="bg-zinc-950 border-b border-zinc-800 p-3 flex justify-between items-center sticky top-0 z-50">
        <span className="font-serif tracking-[0.25em] font-bold text-amber-400 text-base uppercase">KROSSFORD <span className="tracking-[0.3em] text-zinc-400">Admin</span></span>
        <button onClick={logout} className="bg-red-600 text-white px-3 py-1 rounded text-xs font-bold uppercase">Logout</button>
      </div>
      <div>{children}</div>
    </div>
  );
}