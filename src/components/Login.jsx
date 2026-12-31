"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { esStandalone } from "@/lib/dispositivo";

const ERRORES = [
  [/invalid login credentials/i, "El correo o la contraseña no coinciden. Si la primera vez entraste con Google, usa ese botón."],
  [/already registered/i, "Ya hay una cuenta con ese correo. Toca “Ya tengo cuenta”."],
  [/rate limit|too many/i, "Van muchos intentos seguidos. Espera unos minutos."],
  [/failed to fetch|network|load failed/i, "No hay conexión. Revisa tu internet e intenta otra vez."],
  [/password/i, "Esa contraseña es muy fácil. Prueba con una más larga."],
  [/email/i, "Revisa tu correo: algo está mal escrito."],
];
const explicar = (m = "") => ERRORES.find(([re]) => re.test(m))?.[1] || "No se pudo entrar. Intenta otra vez en un momento.";

// Se muestra solo cuando no hay sesión. La cuenta con correo queda lista al
// instante (autoconfirm en Supabase), sin correo de verificación.
export default function Login({ onGoogle, onRegistrarCorreo, onIniciarCorreo, modoInicial = null, onVolver }) {
  const [modo, setModo] = useState(modoInicial ?? "crear"); // "crear" | "entrar"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [ver, setVer] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const crear = modo === "crear";

  // Quien ya entró antes en este aparato, o abre la app instalada, casi seguro ya tiene cuenta.
  useEffect(() => {
    if (modoInicial) return;
    try { if (esStandalone() || localStorage.getItem("cc_tuvo_cuenta")) setModo("entrar"); } catch {}
  }, [modoInicial]);

  async function google() {
    setError("");
    const r = await onGoogle();
    if (r && !r.ok) setError(explicar(r.motivo));
  }

  async function enviar(e) {
    e.preventDefault();
    const correo = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(correo)) { setError("Escribe tu correo completo, por ejemplo: ana@correo.com"); return; }
    if (password.length < 6) { setError("La contraseña lleva al menos 6 letras o números."); return; }
    setEnviando(true);
    setError("");
    const r = crear ? await onRegistrarCorreo(correo, password) : await onIniciarCorreo(correo, password);
    setEnviando(false);
    if (!r.ok) setError(explicar(r.motivo));
  }

  const campo = "w-full min-h-12 px-4 rounded-chip bg-surface border-2 border-border focus:border-accent outline-none text-[16px]";
  return (
    <div className="fixed inset-0 z-50 bg-bg overflow-y-auto" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
      <div className="min-h-full max-w-[380px] mx-auto px-6 py-8 flex flex-col justify-center gap-5">
        <div>
          <img src="/icon-192.png" alt="" className="w-16 h-16 mb-3" />
          <h1 className="text-[32px] font-[800] tracking-[-0.03em] leading-tight">NiroAcademy</h1>
          <p className="text-[16px] text-muted leading-relaxed mt-1">Aprende a cuidar e invertir tu dinero en lecciones de 3 minutos. No necesitas saber nada antes.</p>
        </div>

        <button onClick={google} className="w-full min-h-12 rounded-chip bg-white text-black font-bold flex items-center justify-center gap-2.5 transition-transform active:scale-[0.98]">
          <GoogleIcon />
          Continuar con Google
        </button>

        <div className="flex items-center gap-3 text-[13px] text-muted">
          <div className="h-px bg-border flex-1" />o con tu correo<div className="h-px bg-border flex-1" />
        </div>

        <form onSubmit={enviar} noValidate className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-chip bg-surface border border-border">
            {[["crear", "Crear cuenta"], ["entrar", "Ya tengo cuenta"]].map(([id, t]) => (
              <button key={id} type="button" onClick={() => { setModo(id); setError(""); }} aria-pressed={modo === id} className={`min-h-11 rounded-[12px] text-[14px] font-bold ${modo === id ? "bg-white text-black" : "text-muted"}`}>{t}</button>
            ))}
          </div>
          <input type="email" inputMode="email" autoComplete="email" autoCapitalize="none" aria-label="Correo" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} placeholder="Tu correo" className={campo} />
          <div className="relative">
            <input type={ver ? "text" : "password"} autoComplete={crear ? "new-password" : "current-password"} autoCapitalize="none" aria-label="Contraseña" value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} placeholder={crear ? "Crea una contraseña (6 o más)" : "Tu contraseña"} className={`${campo} pr-13`} />
            <button type="button" onClick={() => setVer(!ver)} aria-label={ver ? "Ocultar contraseña" : "Mostrar contraseña"} className="absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-muted">{ver ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </div>
          {error && <p role="alert" className="text-[14px] text-[#FF6B81] leading-snug">{error}</p>}
          <button type="submit" disabled={enviando} className="w-full min-h-12 rounded-chip bg-accent text-black font-bold transition-transform active:scale-[0.98] disabled:opacity-50">{enviando ? "Un momento…" : crear ? "Crear mi cuenta" : "Entrar"}</button>
        </form>

        <p className="text-[13px] text-muted leading-relaxed">
          La cuenta guarda tu avance. Solo se ven tu apodo, foto y puntos. <Link href="/privacidad" className="underline underline-offset-2">Privacidad</Link>
        </p>
        <button onClick={onVolver} className="min-h-11 text-[15px] font-semibold text-white/85">¿Qué es NiroAcademy?</button>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.87 2.7-6.62z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.96v2.33A9 9 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.7V4.97H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.03l2.99-2.33z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.97l2.99 2.33C4.66 5.17 6.65 3.58 9 3.58z" />
    </svg>
  );
}
