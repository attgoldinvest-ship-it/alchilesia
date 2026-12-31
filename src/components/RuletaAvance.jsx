"use client";
import { Check, LoaderPinwheel } from "lucide-react";
import { LECCIONES_POR_GIRO } from "@/lib/juego";

// Tres casillas que se llenan con cada lección perfecta; al final, la ruleta.
export function Casillas({ van, grande = false }) {
  const t = grande ? "w-11 h-11" : "w-5 h-5";
  return (
    <span className={`flex items-center shrink-0 ${grande ? "gap-2.5" : "gap-1"}`} aria-hidden="true">
      {Array.from({ length: LECCIONES_POR_GIRO }, (_, i) => (
        <span key={i} className={`${t} rounded-full flex items-center justify-center ${i < van ? "bg-accent text-black" : "bg-bg border-2 border-dashed border-[#4A4A50]"}`}>{i < van && <Check size={grande ? 22 : 13} strokeWidth={3.5} />}</span>
      ))}
      <LoaderPinwheel size={grande ? 44 : 22} className={`${van >= LECCIONES_POR_GIRO ? "text-accent" : "text-muted"} ${grande && van >= LECCIONES_POR_GIRO ? "animate-spin motion-reduce:animate-none" : ""}`} />
    </span>
  );
}

const sinFallar = (n) => (n === 1 ? "1 lección sin fallar" : `${n} lecciones sin fallar`);

// Renglón del camino: cuánto falta, o el giro que ya tiene guardado.
export function RuletaCamino({ van, bonos, onGirar, onAyuda, corto, diario }) {
  if (bonos > 0) {
    return (
      <button onClick={onGirar} className="w-full min-h-12 px-4 rounded-chip bg-white text-black text-[15px] font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
        <LoaderPinwheel size={20} />{corto ? "Girar" : bonos === 1 ? "Tienes un giro. ¡Úsalo!" : `Tienes ${bonos} giros. ¡Úsalos!`}
      </button>
    );
  }
  return (
    <button onClick={onAyuda} aria-label={`Llevas ${van} de ${LECCIONES_POR_GIRO} para girar la ruleta`} className={`w-full min-h-12 px-4 rounded-chip bg-surface border border-border text-left flex items-center gap-3 ${corto ? "justify-center" : ""}`}>
      {!corto && <span className="flex-1 text-[14px] font-semibold leading-snug">{diario ? "Entra 3 días = 1\u00A0giro" : "3 lecciones sin fallar = 1\u00A0giro"}</span>}
      <Casillas van={van} />
    </button>
  );
}

// Durante las preguntas: si la lección todavía cuenta para la ruleta.
export function RuletaEnLeccion({ van, perfecta }) {
  const sale = van + 1 >= LECCIONES_POR_GIRO;
  return (
    <p role="status" className={`mb-4 flex items-center gap-2 text-[14px] font-semibold leading-snug ${perfecta ? "text-white" : "text-muted"}`}>
      <LoaderPinwheel size={20} className={`shrink-0 ${perfecta ? "text-accent" : ""}`} />
      {perfecta ? (sale ? "Si no fallas, ¡giras la ruleta!" : `Si no fallas, llevas ${van + 1} de ${LECCIONES_POR_GIRO} para girar la ruleta`) : "Esta ya no cuenta para la ruleta. No pierdes lo que llevas."}
    </p>
  );
}

// Al terminar la lección.
export function RuletaResultado({ van, perfecta }) {
  const ahora = van + (perfecta ? 1 : 0);
  const faltan = LECCIONES_POR_GIRO - ahora;
  return (
    <div className="w-full rounded-card bg-surface border border-border px-5 py-5 flex flex-col items-center gap-3">
      <Casillas van={ahora} grande />
      <p className="text-[16px] font-bold leading-snug">{faltan <= 0 ? "¡Te ganaste un giro!" : `Te ${faltan === 1 ? "falta" : "faltan"} ${sinFallar(faltan)} para girar la ruleta`}</p>
      {!perfecta && <p className="text-[14px] text-muted leading-snug">Esta tuvo errores y no sumó, pero no perdiste lo que llevas.</p>}
    </div>
  );
}
