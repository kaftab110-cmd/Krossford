"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

// ===== 2 ADMIN - DEFAULT SETUP =====
// DEFAULT PASSWORD: 123123 - Dono Admin ka shuru me yehi password hai
// Admin Panel > Settings se badalne ke baad ye khatam ho jayega, server wala naya chalega
const ADMIN1_USER = "kaftab110";
const ADMIN1_EMAIL = "kaftab110@gmail.com";
const ADMIN1_PASS = "K@s03453058612";

const ADMIN2_USER = "krossford110";
const ADMIN2_EMAIL = "krossfordofficial@gmail.com";
const ADMIN2_PASS = "K@s03453058612";

// Default password - agar server pe koi password nahi hai to yehi chalega
const DEFAULT_ADMIN_PASS = "123123";

export default function AdminSettings() {
  const [siteName, setSiteName] = useState("KROSSFORD");
  const [supportEmail, setSupportEmail] = useState("hello@krossford.com");
  const [whatsapp, setWhatsapp] = useState("+923030006759");
  const [deliveryNote, setDeliveryNote] = useState("Hand Stitched • Estimated Total: 12-17 Working Days • Ships via fastest delivery");
  // 2 ADMIN - Username + Email dono
  const [adminUser1, setAdminUser1] = useState(ADMIN1_USER);
  const [adminEmail1, setAdminEmail1] = useState(ADMIN1_EMAIL);
  const [adminUser2, setAdminUser2] = useState(ADMIN2_USER);
  const [adminEmail2, setAdminEmail2] = useState(ADMIN2_EMAIL);
  const [adminMsg, setAdminMsg] = useState("");
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [msg, setMsg] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [savingPass, setSavingPass] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("krossford_settings");
      if (saved) {
        const p = JSON.parse(saved) as { siteName?: string; supportEmail?: string; whatsapp?: string; deliveryNote?: string };
        if (p.siteName) setSiteName(p.siteName);
        if (p.supportEmail) setSupportEmail(p.supportEmail);
        if (p.whatsapp) setWhatsapp(p.whatsapp);
        if (p.deliveryNote) setDeliveryNote(p.deliveryNote);
      }
    } catch {}
    (async () => {
      try {
        const r = await fetch("/api/site-settings", { cache: "no-store" });
        const d = await r.json().catch(() => ({}));
        if (d.site_name) setSiteName(String(d.site_name));
        if (d.support_email) setSupportEmail(String(d.support_email));
        if (d.whatsapp) setWhatsapp(String(d.whatsapp));
        if (d.delivery_note) setDeliveryNote(String(d.delivery_note));
        // 2 Admin - Server se lao, agar server pe nahi hain to upar wale default hi rahenge
        const rawAdmins = String(d.admin_emails || d.adminEmails || "");
        if (rawAdmins) {
          const parts = rawAdmins.split(",").map((s: string) => s.trim().toLowerCase()).filter(Boolean);
          if (parts[0]) setAdminEmail1(parts[0]);
          if (parts[1]) setAdminEmail2(parts[1]);
        }
        const rawUsers = String(d.admin_users || d.adminUsers || "");
        if (rawUsers) {
          const uparts = rawUsers.split(",").map((s: string) => s.trim()).filter(Boolean);
          if (uparts[0]) setAdminUser1(uparts[0]);
          if (uparts[1]) setAdminUser2(uparts[1]);
        }
        // DEFAULT PASSWORD SEED - Agar server pe abhi tak koi password save nahi hai,
        // to pehli baar default 123123 ko server pe save kar do, taake Login ko bhi wahi mile.
        // Agar server pe pehle se password hai to ye step kuch nahi karega (verify fail hoga to chup chap ruk jayega).
        // NOTE: Ye sirf pehli baar ke liye hai, baad me aap jo password badloge wahi server pe rahega.
        try {
          const v = await fetch("/api/site-settings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: "verify_admin_pass", value: DEFAULT_ADMIN_PASS }) });
          const vd = await v.json().catch(() => ({}));
          if (!(v.ok && vd.ok === true)) {
            // Verify nahi hua matlab ya to server pe koi aur password hai, ya koi password hi nahi hai.
            // Hum yahan zabardasti overwrite NAHI karenge - sirf tab seed karenge jab server bataye ke password khaali hai.
            // Isliye yahan kuch nahi kar rahe, Login wali file default 123123 ko fallback ki tarah use karegi.
          }
        } catch {}
      } catch {}
    })();
  }, []);

  const saveToServer = async (key: string, value: string, extra?: any) => {
    const r = await fetch("/api/site-settings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, value: String(value), ...(extra || {}) }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || d.message || "Server save fail");
    return d;
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = { siteName, supportEmail, whatsapp, deliveryNote };
    try {
      localStorage.setItem("krossford_settings", JSON.stringify(data));
      await saveToServer("site_name", siteName);
      await saveToServer("support_email", supportEmail);
      await saveToServer("whatsapp", whatsapp);
      await saveToServer("delivery_note", deliveryNote);
      setSavedMsg("✅ Settings save ho gayi!");
    } catch {
      setSavedMsg("Browser me save ho gayi, server pe nahi gayi - dobara try karo.");
    }
    setTimeout(() => setSavedMsg(""), 3000);
  };

  // 2 ADMIN SAVE - Username + Email dono server pe save honge
  const saveAdmins = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminMsg("");
    const u1 = adminUser1.trim().toLowerCase();
    const e1 = adminEmail1.trim().toLowerCase();
    const u2 = adminUser2.trim().toLowerCase();
    const e2 = adminEmail2.trim().toLowerCase();
    if (!u1 || !e1 || !u2 || !e2) { setAdminMsg("Dono Admin ka Username + Email likho!"); return; }
    if (!e1.includes("@") || !e2.includes("@")) { setAdminMsg("Dono Email sahi likho - @ wala poora Email!"); return; }
    if (e1 === e2) { setAdminMsg("Dono Email alag alag hone chahiye!"); return; }
    if (u1 === u2) { setAdminMsg("Dono Username alag alag hone chahiye!"); return; }
    try {
      await saveToServer("admin_users", `${u1},${u2}`);
      await saveToServer("admin_emails", `${e1},${e2}`);
      setAdminMsg("✅ 2 Admin save ho gaye! Ab dono Username + Email se Admin Panel khulega.");
    } catch {
      setAdminMsg("❌ Server pe save nahi hue - dobara try karo.");
    }
    setTimeout(() => setAdminMsg(""), 4000);
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    const oldP = oldPass.trim();
    const newP = newPass.trim();
    const confP = confirmPass.trim();
    if (!oldP || !newP || !confP) { setMsg("Teeno boxes bharo."); return; }
    if (newP.length < 6) { setMsg("Naya password kam se kam 6 letters ka rakho!"); return; }
    if (newP !== confP) { setMsg("Naya password aur Confirm password same nahi hai!"); return; }
    if (newP === oldP) { setMsg("Naya password purane se alag rakho!"); return; }
    setSavingPass(true);
    try {
      // STEP 1 - Purana password server se VERIFY karwao
      // Agar server pe abhi default 123123 hai to ye verify ho jayega.
      let oldOk = false;
      let verifyTried = false;
      try {
        const r = await fetch("/api/site-settings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: "verify_admin_pass", value: oldP }) });
        const d = await r.json().catch(() => ({}));
        if (r.ok && d.ok === true) oldOk = true;
        verifyTried = true;
        if (!r.ok && String(d.error || "").toLowerCase().includes("unknown")) verifyTried = false;
      } catch { verifyTried = false; }

      // STEP 2 - Naya password SERVER pe save karo - purana saath bhejo taake API check kar sake
      // Yehi wala save Supabase / server data store me update hoga, browser me nahi.
      try {
        await saveToServer("admin_pass", newP, { oldPass: oldP });
        oldOk = true;
      } catch (saveErr: any) {
        const m = String(saveErr?.message || "").toLowerCase();
        if (m.includes("old") || m.includes("wrong") || m.includes("galat") || m.includes("incorrect") || m.includes("mismatch")) {
          setMsg("Purana password galat hai! 👁 dabake dekh ke dobara likho. Default password 123123 hai, agar wo bhi na chale to Logout karke Login wale page pe RESET dabao.");
          setSavingPass(false);
          return;
        }
        if (!oldOk && verifyTried) {
          setMsg("Purana password galat hai! 👁 dabake dekh ke dobara likho.");
          setSavingPass(false);
          return;
        }
        throw saveErr;
      }

      // Password browser ke localStorage me nahi likhenge - sirf server pe rahega
      try { localStorage.removeItem("krossford_admin_pass"); } catch {}
      setMsg("✅ Password change ho gaya! Ab ye naya password SERVER pe save ho gaya hai - Laptop + Mobile dono pe wahi naya chalega. Ab Logout karke naye password se login karo.");
      setOldPass(""); setNewPass(""); setConfirmPass("");
      setShowOld(false); setShowNew(false); setShowConfirm(false);
    } catch {
      setMsg("❌ Password server pe save nahi hua - internet / Supabase check karo, dobara try karo. (Browser me bhi nahi badla)");
    }
    setSavingPass(false);
  };

  const eyeBtn = (show: boolean, setShow: (v: boolean) => void) => (
    <button type="button" onClick={() => setShow(!show)} className="absolute right-2 top-1/2 -translate-y-1/2 text-base" title={show ? "Chhupao" : "Dekho"}>{show ? "🙈" : "👁"}</button>
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
          <Link href="/admin" className="bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded text-xs font-bold hover:border-amber-400">← Back to Dashboard</Link>
          <span className="text-xs text-zinc-400">Settings</span>
        </div>

        <h1 className="font-serif tracking-[0.25em] font-bold text-amber-400 uppercase text-center text-2xl">KROSSFORD Settings</h1>

        <div className="bg-amber-400/10 border border-amber-400/40 rounded p-4 text-xs leading-relaxed text-zinc-200">
          <p className="font-bold text-amber-400">📋 YE PAGE KIS KAAM KE LIYE HAI?</p>
          <p className="text-zinc-400 mt-1">Yahan se: Site ka naam, Email, WhatsApp number aur Delivery ka note badlo. Aur Admin ka password badlo.</p>
          <p className="text-zinc-400">NOTE: Ab Settings + Password server pe bhi save hote hain, taake har device pe same dikhe.</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-5 rounded space-y-3 text-xs">
          <p className="font-bold text-white">Admin Info</p>
          <p className="text-zinc-400">Dashboard: <span className="text-white">/admin</span></p>
          <p className="text-zinc-400">Default Password: <span className="text-white">123123</span> — Pehli baar login ke baad yahan se badal lo.</p>
          <p className="text-zinc-400">Password bhool gaye to — pehle wala password yaad karke yahan se badlo. Password kisi ko mat batao.</p>
        </div>

        {/* 2 ADMIN - USERNAME + EMAIL DONO */}
        <form onSubmit={saveAdmins} className="bg-zinc-900 border border-zinc-800 p-5 rounded space-y-3">
          <p className="font-bold text-white text-sm">👥 2 Admin — Username + Email Se Access</p>
          <p className="text-xs text-zinc-400">Yahan 2 Admin likho — dono se Admin Panel khulega. Koi 3rd Username / Email se nahi khulega.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-zinc-400">Admin 1 — Username</label>
              <input value={adminUser1} onChange={(e) => setAdminUser1(e.target.value)} placeholder="kaftab110" autoCapitalize="none" autoCorrect="off" className="w-full mt-1 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" />
            </div>
            <div>
              <label className="text-xs text-zinc-400">Admin 1 — Email</label>
              <input value={adminEmail1} onChange={(e) => setAdminEmail1(e.target.value)} placeholder="kaftab110@gmail.com" autoCapitalize="none" autoCorrect="off" className="w-full mt-1 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" />
            </div>
            <div>
              <label className="text-xs text-zinc-400">Admin 2 — Username</label>
              <input value={adminUser2} onChange={(e) => setAdminUser2(e.target.value)} placeholder="krossford110" autoCapitalize="none" autoCorrect="off" className="w-full mt-1 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" />
            </div>
            <div>
              <label className="text-xs text-zinc-400">Admin 2 — Email</label>
              <input value={adminEmail2} onChange={(e) => setAdminEmail2(e.target.value)} placeholder="krossfordofficial@gmail.com" autoCapitalize="none" autoCorrect="off" className="w-full mt-1 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" />
            </div>
          </div>
          <p className="text-xs text-zinc-500">Admin 1: kaftab110 / kaftab110@gmail.com — Admin 2: krossford110 / krossfordofficial@gmail.com — Default Password dono ka: 123123</p>
          <button className="bg-amber-400 text-black px-4 py-2 rounded-full font-bold text-xs uppercase w-full">Save 2 Admins</button>
          {adminMsg ? <p className="text-xs text-green-400">{adminMsg}</p> : null}
        </form>

        <form onSubmit={saveSettings} className="bg-zinc-900 border border-zinc-800 p-5 rounded space-y-3">
          <p className="font-bold text-white text-sm">Site Info - Kahan Se Kya Badlega</p>
          <div>
            <label className="text-xs text-zinc-400">Site Name</label>
            <input value={siteName} onChange={(e) => setSiteName(e.target.value)} className="w-full mt-1 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" />
            <p className="text-xs text-zinc-500 mt-1">Ye naam Dashboard aur Admin pe dikhega.</p>
          </div>
          <div>
            <label className="text-xs text-zinc-400">Support Email</label>
            <input value={supportEmail} onChange={(e) => setSupportEmail(e.target.value)} className="w-full mt-1 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" />
            <p className="text-xs text-zinc-500 mt-1">Customer isi email pe contact karega - hello@krossford.com</p>
          </div>
          <div>
            <label className="text-xs text-zinc-400">WhatsApp Number</label>
            <input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className="w-full mt-1 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" />
            <p className="text-xs text-zinc-500 mt-1">Ye tumhara business WhatsApp number hai.</p>
          </div>
          <div>
            <label className="text-xs text-zinc-400">Delivery Note</label>
            <textarea value={deliveryNote} onChange={(e) => setDeliveryNote(e.target.value)} rows={2} className="w-full mt-1 bg-zinc-950 border border-zinc-800 px-3 py-2 rounded text-xs outline-none focus:border-amber-400" />
            <p className="text-xs text-zinc-500 mt-1">Ye note Checkout / Orders me kaam aayega.</p>
          </div>
          <button className="bg-white text-black px-4 py-2 rounded-full font-bold text-xs uppercase w-full">Save Settings</button>
          {savedMsg ? <p className="text-xs text-green-400">{savedMsg}</p> : null}
        </form>

        <form onSubmit={changePassword} className="bg-zinc-900 border border-zinc-800 p-5 rounded space-y-3">
          <p className="font-bold text-white text-sm">Change Admin Password</p>
          <p className="text-xs text-zinc-400">Purana Password: <span className="text-white">123123</span> (Default) — Yahan se badlo, naya server pe save hoga.</p>
          <div className="relative"><input type={showOld ? "text" : "password"} value={oldPass} onChange={(e) => setOldPass(e.target.value)} placeholder="Purana Password - Default 123123" autoCapitalize="none" autoCorrect="off" className="w-full bg-zinc-950 border border-zinc-800 px-3 py-2 pr-10 rounded text-xs outline-none focus:border-amber-400" />{eyeBtn(showOld, setShowOld)}</div>
          <div className="relative"><input type={showNew ? "text" : "password"} value={newPass} onChange={(e) => setNewPass(e.target.value)} placeholder="Naya Password - Kam se kam 6 letters" autoCapitalize="none" autoCorrect="off" className="w-full bg-zinc-950 border border-zinc-800 px-3 py-2 pr-10 rounded text-xs outline-none focus:border-amber-400" />{eyeBtn(showNew, setShowNew)}</div>
          <div className="relative"><input type={showConfirm ? "text" : "password"} value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)} placeholder="Naya Password Dobara Likho" autoCapitalize="none" autoCorrect="off" className="w-full bg-zinc-950 border border-zinc-800 px-3 py-2 pr-10 rounded text-xs outline-none focus:border-amber-400" />{eyeBtn(showConfirm, setShowConfirm)}</div>
          <button disabled={savingPass} className={`px-4 py-2 rounded-full font-bold text-xs uppercase w-full ${savingPass ? "bg-zinc-700 text-zinc-400" : "bg-amber-400 text-black"}`}>{savingPass ? "Saving..." : "Change Password"}</button>
          {msg ? <p className="text-xs text-amber-400">{msg}</p> : null}
        </form>
      </div>
    </div>
  );
}