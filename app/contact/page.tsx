"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PhoneInput from "@/components/PhoneInput";
import { buildFullPhone } from "@/lib/data/phone-codes";
import { COUNTRIES } from "@/lib/data/countries";
import { useKrossfordLocale, type LangCode } from "@/lib/locale";

const WHATSAPP_NUMBER = "923030006759";

function makeRef() {
  const y = new Date().getFullYear();
  const n = Math.floor(1000 + Math.random() * 9000);
  return `KF-ENQ-${y}-${n}`;
}

function makeMaths() { const a = Math.floor(Math.random() * 8) + 2; const b = Math.floor(Math.random() * 8) + 2; return { a, b, ans: a + b }; }

/* ---------- CONTACT DICTIONARY — isi file ki lines ---------- */
const CONTACT_T: Record<LangCode, Record<string, string>> = {
  en: { top: "KROSSFORD - Contact Us", title: "Contact Us", special: "You are special to us.", priority: "Your enquiry is our first priority. We reply fast, with a clear answer.", direct: "Direct From KROSSFORD", matters: "Your Message Matters", quick: "Quick Reply", quickDesc: "Fast reply is our main priority.", real: "Real Person", realDesc: "Every message is read by a real person.", clear: "Clear Answer", clearDesc: "No waiting. No confusion. Clear answer.", trust: "We value your trust. We value your time.", tell: "Tell Us What You Need", write: "Write your enquiry. We will reply soon.", name: "Your Name *", namePh: "Your Full Name", email: "Email *", phone: "Phone / WhatsApp", country: "Country", message: "Message *", messagePh: "Write your enquiry here...", upload: "Upload File (Optional)", maxFiles: "Max 5 files.", human: "Human Verification", robot: "I'm not a robot", answer: "Answer", newQ: "New Q", send: "Send Enquiry", sending: "Sending... Please Wait...", thank: "Thank You", sentTitle: "Enquiry Sent!", ref: "Your Reference:", sentDesc: "You are special to us. Your enquiry is our first priority. We will reply soon on Email / WhatsApp.", pressSend: "Please press Send on WhatsApp if it is open.", another: "Send Another", verifyFail: "Verification failed. Please try again.", tickRobot: "Please tick 'I'm not a robot' first.", wrongAns: "Wrong answer. Please try again.", waitMoment: "Please wait a moment and try again.", loading: "Loading...", emailLabel: "Email:", whatsappLabel: "WhatsApp:" },
  de: { top: "KROSSFORD - Kontakt", title: "Kontakt", special: "Sie sind uns besonders wichtig.", priority: "Ihre Anfrage ist unsere erste Priorität. Wir antworten schnell, mit einer klaren Antwort.", direct: "Direkt Von KROSSFORD", matters: "Ihre Nachricht Zählt", quick: "Schnelle Antwort", quickDesc: "Schnelle Antwort ist unsere Hauptpriorität.", real: "Echte Person", realDesc: "Jede Nachricht wird von einer echten Person gelesen.", clear: "Klare Antwort", clearDesc: "Kein Warten. Keine Verwirrung. Klare Antwort.", trust: "Wir schätzen Ihr Vertrauen. Wir schätzen Ihre Zeit.", tell: "Sagen Sie Uns Was Sie Brauchen", write: "Schreiben Sie Ihre Anfrage. Wir antworten bald.", name: "Ihr Name *", namePh: "Ihr Vollständiger Name", email: "E-Mail *", phone: "Telefon / WhatsApp", country: "Land", message: "Nachricht *", messagePh: "Schreiben Sie Ihre Anfrage hier...", upload: "Datei Hochladen (Optional)", maxFiles: "Max. 5 Dateien.", human: "Menschliche Verifizierung", robot: "Ich bin kein Roboter", answer: "Antwort", newQ: "Neue Frage", send: "Anfrage Senden", sending: "Wird gesendet... Bitte warten...", thank: "Danke", sentTitle: "Anfrage Gesendet!", ref: "Ihre Referenz:", sentDesc: "Sie sind uns besonders wichtig. Ihre Anfrage ist unsere erste Priorität. Wir antworten bald per E-Mail / WhatsApp.", pressSend: "Bitte drücken Sie Senden auf WhatsApp, wenn es offen ist.", another: "Weitere Senden", verifyFail: "Verifizierung fehlgeschlagen. Bitte erneut versuchen.", tickRobot: "Bitte zuerst 'Ich bin kein Roboter' ankreuzen.", wrongAns: "Falsche Antwort. Bitte erneut versuchen.", waitMoment: "Bitte einen Moment warten und erneut versuchen.", loading: "Wird geladen...", emailLabel: "E-Mail:", whatsappLabel: "WhatsApp:" },
  fr: { top: "KROSSFORD - Contact", title: "Contact", special: "Vous êtes spécial pour nous.", priority: "Votre demande est notre première priorité. Nous répondons vite, avec une réponse claire.", direct: "Directement De KROSSFORD", matters: "Votre Message Compte", quick: "Réponse Rapide", quickDesc: "Une réponse rapide est notre priorité principale.", real: "Vraie Personne", realDesc: "Chaque message est lu par une vraie personne.", clear: "Réponse Claire", clearDesc: "Pas d'attente. Pas de confusion. Réponse claire.", trust: "Nous valorisons votre confiance. Nous valorisons votre temps.", tell: "Dites-Nous Ce Dont Vous Avez Besoin", write: "Écrivez votre demande. Nous répondrons bientôt.", name: "Votre Nom *", namePh: "Votre Nom Complet", email: "E-Mail *", phone: "Téléphone / WhatsApp", country: "Pays", message: "Message *", messagePh: "Écrivez votre demande ici...", upload: "Télécharger Un Fichier (Optionnel)", maxFiles: "Max. 5 fichiers.", human: "Vérification Humaine", robot: "Je ne suis pas un robot", answer: "Réponse", newQ: "Nouvelle Question", send: "Envoyer La Demande", sending: "Envoi en cours... Veuillez patienter...", thank: "Merci", sentTitle: "Demande Envoyée!", ref: "Votre Référence:", sentDesc: "Vous êtes spécial pour nous. Votre demande est notre première priorité. Nous répondrons bientôt par E-mail / WhatsApp.", pressSend: "Veuillez appuyer sur Envoyer sur WhatsApp si c'est ouvert.", another: "Envoyer Une Autre", verifyFail: "Échec de vérification. Veuillez réessayer.", tickRobot: "Veuillez d'abord cocher 'Je ne suis pas un robot'.", wrongAns: "Mauvaise réponse. Veuillez réessayer.", waitMoment: "Veuillez attendre un moment et réessayer.", loading: "Chargement...", emailLabel: "E-mail:", whatsappLabel: "WhatsApp:" },
  es: { top: "KROSSFORD - Contacto", title: "Contacto", special: "Eres especial para nosotros.", priority: "Tu consulta es nuestra primera prioridad. Respondemos rápido, con una respuesta clara.", direct: "Directo De KROSSFORD", matters: "Tu Mensaje Importa", quick: "Respuesta Rápida", quickDesc: "La respuesta rápida es nuestra prioridad principal.", real: "Persona Real", realDesc: "Cada mensaje lo lee una persona real.", clear: "Respuesta Clara", clearDesc: "Sin espera. Sin confusión. Respuesta clara.", trust: "Valoramos tu confianza. Valoramos tu tiempo.", tell: "Dinos Qué Necesitas", write: "Escribe tu consulta. Te responderemos pronto.", name: "Tu Nombre *", namePh: "Tu Nombre Completo", email: "Correo *", phone: "Teléfono / WhatsApp", country: "País", message: "Mensaje *", messagePh: "Escribe tu consulta aquí...", upload: "Subir Archivo (Opcional)", maxFiles: "Máx. 5 archivos.", human: "Verificación Humana", robot: "No soy un robot", answer: "Respuesta", newQ: "Nueva Pregunta", send: "Enviar Consulta", sending: "Enviando... Por favor espera...", thank: "Gracias", sentTitle: "¡Consulta Enviada!", ref: "Tu Referencia:", sentDesc: "Eres especial para nosotros. Tu consulta es nuestra primera prioridad. Te responderemos pronto por Correo / WhatsApp.", pressSend: "Por favor pulsa Enviar en WhatsApp si está abierto.", another: "Enviar Otra", verifyFail: "Verificación fallida. Inténtalo de nuevo.", tickRobot: "Primero marca 'No soy un robot'.", wrongAns: "Respuesta incorrecta. Inténtalo de nuevo.", waitMoment: "Espera un momento e inténtalo de nuevo.", loading: "Cargando...", emailLabel: "Correo:", whatsappLabel: "WhatsApp:" },
  it: { top: "KROSSFORD - Contatto", title: "Contatto", special: "Sei speciale per noi.", priority: "La tua richiesta è la nostra prima priorità. Rispondiamo in fretta, con una risposta chiara.", direct: "Direttamente Da KROSSFORD", matters: "Il Tuo Messaggio Conta", quick: "Risposta Veloce", quickDesc: "La risposta veloce è la nostra priorità principale.", real: "Persona Vera", realDesc: "Ogni messaggio è letto da una persona vera.", clear: "Risposta Chiara", clearDesc: "Nessuna attesa. Nessuna confusione. Risposta chiara.", trust: "Valorizziamo la tua fiducia. Valorizziamo il tuo tempo.", tell: "Dicci Di Cosa Hai Bisogno", write: "Scrivi la tua richiesta. Ti risponderemo presto.", name: "Il Tuo Nome *", namePh: "Il Tuo Nome Completo", email: "E-Mail *", phone: "Telefono / WhatsApp", country: "Paese", message: "Messaggio *", messagePh: "Scrivi la tua richiesta qui...", upload: "Carica File (Opzionale)", maxFiles: "Max. 5 file.", human: "Verifica Umana", robot: "Non sono un robot", answer: "Risposta", newQ: "Nuova Domanda", send: "Invia Richiesta", sending: "Invio in corso... Attendi...", thank: "Grazie", sentTitle: "Richiesta Inviata!", ref: "Il Tuo Riferimento:", sentDesc: "Sei speciale per noi. La tua richiesta è la nostra prima priorità. Ti risponderemo presto via E-mail / WhatsApp.", pressSend: "Premi Invia su WhatsApp se è aperto.", another: "Invia Un'Altra", verifyFail: "Verifica fallita. Riprova.", tickRobot: "Spunta prima 'Non sono un robot'.", wrongAns: "Risposta sbagliata. Riprova.", waitMoment: "Attendi un momento e riprova.", loading: "Caricamento...", emailLabel: "E-Mail:", whatsappLabel: "WhatsApp:" },
  ar: { top: "KROSSFORD - اتصل بنا", title: "اتصل بنا", special: "أنت مميز لدينا.", priority: "استفسارك هو أولويتنا الأولى. نرد بسرعة، بإجابة واضحة.", direct: "مباشرة من KROSSFORD", matters: "رسالتك مهمة", quick: "رد سريع", quickDesc: "الرد السريع هو أولويتنا الرئيسية.", real: "شخص حقيقي", realDesc: "كل رسالة يقرأها شخص حقيقي.", clear: "إجابة واضحة", clearDesc: "لا انتظار. لا ارتباك. إجابة واضحة.", trust: "نقدر ثقتك. نقدر وقتك.", tell: "أخبرنا بما تحتاجه", write: "اكتب استفسارك. سنرد قريباً.", name: "اسمك *", namePh: "اسمك الكامل", email: "البريد *", phone: "هاتف / واتساب", country: "الدولة", message: "الرسالة *", messagePh: "اكتب استفسارك هنا...", upload: "رفع ملف (اختياري)", maxFiles: "حد أقصى 5 ملفات.", human: "تحقق بشري", robot: "أنا لست روبوتاً", answer: "الإجابة", newQ: "سؤال جديد", send: "إرسال الاستفسار", sending: "جارٍ الإرسال... انتظر...", thank: "شكراً لك", sentTitle: "تم إرسال الاستفسار!", ref: "مرجعك:", sentDesc: "أنت مميز لدينا. استفسارك هو أولويتنا الأولى. سنرد قريباً على البريد / واتساب.", pressSend: "اضغط إرسال على واتساب إذا كان مفتوحاً.", another: "إرسال آخر", verifyFail: "فشل التحقق. حاول مرة أخرى.", tickRobot: "ضع علامة على 'أنا لست روبوتاً' أولاً.", wrongAns: "إجابة خاطئة. حاول مرة أخرى.", waitMoment: "انتظر لحظة وحاول مرة أخرى.", loading: "جارٍ التحميل...", emailLabel: "البريد:", whatsappLabel: "واتساب:" },
};

const INPUT_CLS = "w-full bg-[#141414] border border-[#2A2A2A] rounded px-4 py-3 text-sm text-[#F7F3EA] placeholder:text-[#F7F3EA]/40 focus:border-[#D4C29A] focus:outline-none";
const SELECT_CLS = "w-full bg-[#141414] border border-[#2A2A2A] rounded px-4 py-3 text-sm text-[#F7F3EA] focus:border-[#D4C29A] focus:outline-none";
const LABEL_CLS = "text-xs uppercase text-[#F7F3EA] font-semibold";
function ViewChevron() { return (<span aria-hidden="true" style={{ width: 8, height: 8, flexShrink: 0, display: "inline-block", borderRight: "1.5px solid currentColor", borderTop: "1.5px solid currentColor", transform: "rotate(45deg)", marginLeft: 6, transition: "transform 0.2s ease" }} />); }

function ContactInner() {
  const searchParams = useSearchParams();
  const { language } = useKrossfordLocale();
  const HT = CONTACT_T[language] || CONTACT_T.en;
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
    if (honeypot.trim() !== "") { setMsg(HT.verifyFail); return; }
    if (!humanChecked) { setMsg(HT.tickRobot); return; }
    if (parseInt(mathsAnswer.trim(), 10) !== maths.ans) { setMsg(HT.wrongAns); setMaths(makeMaths()); setMathsAnswer(""); return; }
    if (Date.now() - formStart.current < 3000) { setMsg(HT.waitMoment); return; }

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
          <p className="text-xs tracking-widest uppercase text-[#D4C29A] font-bold">{HT.thank}</p>
          <p className="text-lg font-bold text-[#F7F3EA]" style={{ fontFamily: "var(--font-brand), 'Cormorant Garamond', Georgia, serif" }}>{HT.sentTitle}</p>
          <p className="text-sm font-bold text-[#D4C29A]">{HT.ref} {ref}</p>
          <p className="text-xs text-[#F7F3EA]/70 leading-relaxed">{HT.sentDesc}</p>
          <p className="text-xs text-[#F7F3EA]/60 leading-relaxed">{HT.pressSend}</p>
          <button onClick={() => { setSent(false); setFiles([]); setForm({ ...form, message: "" }); setHumanChecked(false); setMaths(makeMaths()); setMathsAnswer(""); }} className="bg-[#D4C29A] text-[#000000] text-xs font-bold px-5 py-3 rounded">{HT.another}</button>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#000000] text-[#F7F3EA] min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs tracking-widest uppercase text-[#D4C29A] font-bold">{HT.top}</span>
          <h1 className="text-3xl sm:text-4xl uppercase tracking-wider" style={{ fontFamily: "var(--font-brand), 'Cormorant Garamond', Georgia, serif", fontWeight: 500 }}>{HT.title}</h1>
          <p className="text-sm text-[#F7F3EA]/70 leading-relaxed max-w-xl mx-auto">{HT.special}</p>
          <p className="text-sm text-[#F7F3EA] leading-relaxed max-w-xl mx-auto">{HT.priority}</p>
          <p className="text-xs text-[#F7F3EA]/60">{HT.direct}</p>
        </div>

        <div className="bg-[#141414] border border-[#D4C29A]/40 rounded-xl p-5 space-y-3 text-center">
          <p className="text-xs tracking-widest uppercase text-[#D4C29A] font-bold">{HT.matters}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            <div className="border border-[#2A2A2A] rounded-lg p-3"><p className="text-xs font-bold text-[#D4C29A]">{HT.quick}</p><p className="text-xs text-[#F7F3EA]/70 mt-1 leading-relaxed">{HT.quickDesc}</p></div>
            <div className="border border-[#2A2A2A] rounded-lg p-3"><p className="text-xs font-bold text-[#D4C29A]">{HT.real}</p><p className="text-xs text-[#F7F3EA]/70 mt-1 leading-relaxed">{HT.realDesc}</p></div>
            <div className="border border-[#2A2A2A] rounded-lg p-3"><p className="text-xs font-bold text-[#D4C29A]">{HT.clear}</p><p className="text-xs text-[#F7F3EA]/70 mt-1 leading-relaxed">{HT.clearDesc}</p></div>
          </div>
          <p className="text-xs text-[#F7F3EA]/60 leading-relaxed">{HT.trust}</p>
        </div>

        <div className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-center text-sm">
          <span>{HT.emailLabel} <a href="mailto:info@krossford.com" className="text-[#D4C29A] font-semibold hover:underline">info@krossford.com</a></span>
          <span className="hidden sm:inline text-[#2A2A2A]">|</span>
          <span>{HT.whatsappLabel} <a href="https://wa.me/923030006759" target="_blank" rel="noopener noreferrer" className="text-[#D4C29A] font-semibold hover:underline">+92 303 0006759</a></span>
        </div>

        <form onSubmit={handleSubmit} className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-1"><p className="text-sm font-bold text-[#F7F3EA]">{HT.tell}</p><p className="text-xs text-[#F7F3EA]/60">{HT.write}</p></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1"><label className={LABEL_CLS}>{HT.name}</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={HT.namePh} className={INPUT_CLS} /></div>
            <div className="space-y-1"><label className={LABEL_CLS}>{HT.email}</label><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" className={INPUT_CLS} /></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1"><PhoneInput country={form.country} value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} label={HT.phone} placeholder="3001234567" required={false} /></div>
            <div className="space-y-1"><label className={LABEL_CLS}>{HT.country}</label><select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className={SELECT_CLS}>{COUNTRIES.map((c, i) => (<option key={`${c}-${i}`} value={c}>{c}</option>))}</select></div>
          </div>
          <div className="space-y-1"><label className={LABEL_CLS}>{HT.message}</label><textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={HT.messagePh} className={INPUT_CLS} /></div>
          <div className="space-y-1"><label className={LABEL_CLS}>{HT.upload}</label><input type="file" multiple accept="image/*,.pdf,.ai,.eps,.svg" onChange={(e) => setFiles(Array.from(e.target.files || []).slice(0, 5))} className="w-full bg-[#141414] border border-[#2A2A2A] rounded px-4 py-2.5 text-xs text-[#F7F3EA] file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#D4C29A] file:text-[#000000]" />{files.length > 0 && <p className="text-xs text-[#D4C29A]">{files.map((f) => f.name).join(", ")}</p>}<p className="text-xs text-[#F7F3EA]/60">{HT.maxFiles}</p></div>

          <div style={{ position: "absolute", left: "-9999px", height: 1, overflow: "hidden" }} aria-hidden="true"><label>Website</label><input type="text" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" /></div>

          <div className="bg-[#000000] border border-[#D4C29A]/40 rounded-xl p-4 space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#D4C29A] font-bold">{HT.human}</p>
            <label className="flex items-center gap-3 cursor-pointer bg-[#141414] border border-[#2A2A2A] rounded-lg px-4 py-3"><input type="checkbox" checked={humanChecked} onChange={(e) => setHumanChecked(e.target.checked)} className="w-5 h-5 accent-[#D4C29A]" /><span className="text-sm text-[#F7F3EA]">{HT.robot}</span></label>
            <div className="flex items-center gap-3"><span className="text-sm bg-[#141414] border border-[#2A2A2A] rounded-lg px-4 py-3 whitespace-nowrap text-[#F7F3EA]">{maths.a} + {maths.b} = ?</span><input type="number" value={mathsAnswer} onChange={(e) => setMathsAnswer(e.target.value)} placeholder={HT.answer} required className="flex-1 bg-[#141414] border border-[#2A2A2A] rounded-lg px-4 py-3 text-sm text-[#F7F3EA] placeholder:text-[#F7F3EA]/40 focus:border-[#D4C29A] focus:outline-none" /><button type="button" onClick={() => { setMaths(makeMaths()); setMathsAnswer(""); }} className="text-xs underline text-[#F7F3EA]/70">{HT.newQ}</button></div>
            {msg && <p className="text-xs text-[#D4C29A]">{msg}</p>}
          </div>

          <button type="submit" disabled={sending} className="w-full bg-[#D4C29A] text-[#000000] font-bold text-xs uppercase tracking-widest py-4 rounded hover:bg-[#F7F3EA] inline-flex items-center justify-center">{sending ? HT.sending : <>{HT.send} <ViewChevron /></>}</button>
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