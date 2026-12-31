"use client";
import { useState } from "react";
import { X } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import { AVATARES, urlAvatar } from "@/lib/avatares";

// Nombre y foto en una sola pantalla. Sirve para el primer ingreso y para
// cambiarlos después desde Perfil (cuando recibe onCerrar).
export default function NombreUsuario({ userId, email, sugerido, avatarActual, onGuardado, onCerrar }) {
  const [valor, setValor] = useState(() => (sugerido || "").trim().slice(0, 20).trim());
  const [avatar, setAvatar] = useState(() => avatarActual || AVATARES[Math.floor(Math.random() * AVATARES.length)]);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const nombre = valor.trim();

  async function guardar(ev) {
    ev.preventDefault();
    if (guardando) return;
    if (nombre.length < 3 || nombre === "Estudiante") {
      setError(nombre === "Estudiante" ? "Elige otro nombre, ese ya lo usa la app." : "Escribe al menos 3 letras.");
      return;
    }
    setGuardando(true);
    setError("");
    const [r1, r2] = await Promise.all([
      supabase.from("profiles").update({ nombre, avatar }).eq("id", userId),
      email ? supabase.from("perfil_privado").upsert({ id: userId, email }) : { error: null },
    ]);
    setGuardando(false);
    if (r1.error || r2.error) { setError("No se pudo guardar. Revisa tu internet e intenta otra vez."); return; }
    onGuardado({ nombre, avatar });
  }

  return (
    <div className="fixed inset-0 z-50 bg-bg overflow-y-auto" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
      <form onSubmit={guardar} className="min-h-full max-w-[400px] mx-auto px-6 py-8 flex flex-col justify-center gap-7">
        <div className="relative">
          <h1 className="text-[28px] font-[800] tracking-[-0.03em] leading-tight pr-12">{onCerrar ? "Tu nombre y foto" : "Primero, ¿cómo te llamamos?"}</h1>
          <p className="text-[15px] text-muted mt-1.5">Así te verán los demás en el Ranking.</p>
          {onCerrar && <button type="button" onClick={onCerrar} aria-label="Cerrar" className="absolute -top-1 -right-2 w-11 h-11 flex items-center justify-center text-muted"><X size={22} /></button>}
        </div>

        <label className="flex flex-col gap-2 text-[14px] font-bold">
          Nombre o apodo
          <input
            value={valor}
            onChange={(e) => { setValor(e.target.value); setError(""); }}
            maxLength={20}
            autoComplete="nickname"
            placeholder="Por ejemplo: Lupita"
            aria-invalid={!!error}
            aria-describedby="nombre-nota"
            className={`w-full min-h-12 px-4 rounded-chip bg-surface border-2 outline-none text-[16px] font-semibold ${error ? "border-[#FF3B5C]" : "border-border focus:border-accent"}`}
          />
          <span id="nombre-nota" role={error ? "alert" : undefined} className={`text-[13px] font-normal ${error ? "text-[#FF6B81]" : "text-muted"}`}>{error || "De 3 a 20 letras. No uses tu nombre completo."}</span>
        </label>

        <fieldset>
          <legend className="text-[14px] font-bold mb-2">Tu foto</legend>
          <div className="grid grid-cols-5 gap-2.5">
            {AVATARES.map((a, i) => (
              <button key={a} type="button" onClick={() => setAvatar(a)} aria-pressed={a === avatar} aria-label={`Foto ${i + 1}`} className={`aspect-square rounded-xl overflow-hidden border-[3px] transition-all ${a === avatar ? "border-accent" : "border-transparent opacity-60"}`}>
                <img src={urlAvatar(a)} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </fieldset>

        <button type="submit" disabled={guardando} className="w-full min-h-12 rounded-chip bg-accent text-black font-bold disabled:opacity-50">{guardando ? "Guardando…" : onCerrar ? "Guardar" : "Continuar"}</button>
        {!onCerrar && <p className="text-[13px] text-muted text-center -mt-3">Los puedes cambiar después en Perfil.</p>}
      </form>
    </div>
  );
}
