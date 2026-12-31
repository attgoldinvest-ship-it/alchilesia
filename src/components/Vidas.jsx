"use client";
import { useEffect, useRef, useState } from "react";
import { Clock, Flame, Heart, HeartCrack, RotateCcw } from "lucide-react";
import { tiempoRestante } from "./SinCorazones";

export function Corazones({ vidas, size = 13 }) {
  const bajo = vidas <= 1;
  return (
    <span className={`flex items-center gap-0.5 px-2 py-1.5 rounded-full bg-surface border transition-colors ${bajo ? "border-[#FF3B5C]/50" : "border-border"}`}>
      {[0, 1, 2].map((i) => (
        <Heart key={i} size={size} className={`transition-all duration-500 ${i < vidas ? "text-[#FF3B5C]" : "text-[#4A4A50]"} ${i < vidas && bajo ? "pulso-urgente" : ""}`} fill={i < vidas ? "currentColor" : "none"} />
      ))}
    </span>
  );
}

const REGLAS = [
  [Heart, "Fallas una pregunta", "No pierdes nada. Te decimos por qué y te la preguntamos otra vez al final, para que se te quede."],
  [HeartCrack, "Fallas la misma otra vez", "Ahí sí pierdes 1 vida."],
  [Clock, "Esperas 5 minutos", "Regresa 1 vida sola."],
  [RotateCcw, "Repasas una lección", "Recuperas 1 vida al momento."],
  [Flame, "Haces una lección al día", "Cuidas tu racha. Repasar también cuenta."],
];

// Se abre al tocar los corazones, en el inicio y dentro de la lección.
export default function VidasPanel({ vidas, corazonPerdidoEn, onCerrar, onRepasar }) {
  const [falta, setFalta] = useState(null);
  const boton = useRef(null);
  useEffect(() => {
    boton.current?.focus();
    const poner = () => setFalta(vidas < 3 ? tiempoRestante(corazonPerdidoEn, 5) : null);
    poner();
    const id = setInterval(poner, 1000);
    const tecla = (e) => e.key === "Escape" && onCerrar();
    window.addEventListener("keydown", tecla);
    return () => { clearInterval(id); window.removeEventListener("keydown", tecla); };
  }, [vidas, corazonPerdidoEn]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="fixed inset-0 z-[60] bg-black/75 flex items-end sm:items-center justify-center" onClick={onCerrar}>
      <div role="dialog" aria-modal="true" aria-labelledby="vidas-titulo" onClick={(e) => e.stopPropagation()} className="fade-in w-full max-w-[440px] max-h-[92dvh] overflow-y-auto bg-surface border border-border rounded-t-[28px] sm:rounded-card px-6 pt-7" style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 20px)" }}>
        <div className="flex justify-center gap-3" aria-hidden="true">
          {[0, 1, 2].map((i) => <Heart key={i} size={40} className={i < vidas ? "text-[#FF3B5C]" : "text-[#4A4A50]"} fill={i < vidas ? "currentColor" : "none"} />)}
        </div>
        <h2 id="vidas-titulo" className="text-[24px] font-[800] text-center mt-3">{vidas >= 3 ? "Tienes tus 3 vidas" : vidas === 0 ? "No te quedan vidas" : `Te ${vidas === 1 ? "queda 1 vida" : `quedan ${vidas} vidas`}`}</h2>
        {falta && <p className="text-[16px] text-center text-muted mt-1">La siguiente llega en <b className="text-white tabular-nums">{falta}</b></p>}
        <ul className="mt-5 flex flex-col gap-4">
          {REGLAS.map(([Icono, si, pasa]) => (
            <li key={si} className="flex items-start gap-3.5">
              <Icono size={22} className="text-[#FF6B81] shrink-0 mt-0.5" />
              <p className="text-[16px] leading-snug"><b>{si}</b><span className="block text-muted mt-0.5">{pasa}</span></p>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-1 mt-6">
          {vidas < 3 && onRepasar && <button onClick={onRepasar} className="w-full min-h-12 rounded-chip bg-accent text-black font-bold">Repasar y recuperar 1</button>}
          <button ref={boton} onClick={onCerrar} className={`w-full min-h-12 rounded-chip font-bold ${vidas < 3 && onRepasar ? "text-muted" : "bg-accent text-black"}`}>Entendido</button>
        </div>
      </div>
    </div>
  );
}
