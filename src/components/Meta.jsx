"use client";
import { useEffect, useRef } from "react";
import { ChevronRight, Coins, CreditCard, Bitcoin, Target, TrendingUp } from "lucide-react";
import { METAS, leccionesDe, metaDe } from "@/data/metas";

const ICONO = { deudas: CreditCard, ahorrar: Coins, invertir: TrendingUp, cripto: Bitcoin };

export function OpcionesMeta({ elegida, onElegir }) {
  return (
    <div className="flex flex-col gap-3">
      {METAS.map((m) => {
        const Icono = ICONO[m.id];
        return (
          <button key={m.id} onClick={() => onElegir(m.id)} aria-pressed={elegida === m.id} className={`w-full min-h-14 px-5 rounded-chip bg-surface border-2 text-left text-[16px] font-semibold flex items-center gap-3 transition-transform active:scale-[0.98] ${elegida === m.id ? "border-accent" : "border-border"}`}>
            <Icono size={22} className="text-accent shrink-0" />{m.nombre}
          </button>
        );
      })}
    </div>
  );
}

// Renglón en Aprender: cuánto lleva de su meta. Al tocarlo se cambia.
export function RenglonMeta({ id, hechas, onClick }) {
  const m = metaDe(id);
  const van = m ? m.lecciones.filter((l) => hechas.has(l)).length : 0;
  return (
    <button onClick={onClick} className="w-full min-h-11 mb-3 px-1 flex items-center gap-2 text-left text-[14px]">
      <Target size={18} className="text-accent shrink-0" />
      <span className="flex-1 leading-snug">{!m ? <b>¿Qué quieres lograr primero?</b> : van === m.lecciones.length ? <><b>{m.nombre}:</b> ¡ya sabes cómo! Elige otra</> : <><b>{m.nombre}:</b> {van} de {m.lecciones.length} lecciones</>}</span>
      <ChevronRight size={18} className="text-muted shrink-0" />
    </button>
  );
}

export function ElegirMeta({ elegida, onElegir, onCerrar }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.focus();
    const tecla = (e) => e.key === "Escape" && onCerrar();
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-end sm:items-center justify-center p-4" onClick={onCerrar}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="meta-titulo" onClick={(e) => e.stopPropagation()} className="fade-in w-full max-w-[420px] max-h-full overflow-y-auto rounded-card bg-bg border-2 border-border px-5 py-6 flex flex-col gap-4 outline-none">
        <h2 id="meta-titulo" className="text-[21px] font-[800] leading-tight">¿Qué quieres lograr primero?</h2>
        <OpcionesMeta elegida={elegida} onElegir={onElegir} />
        <p className="text-[13px] text-muted">Te marcamos esas lecciones en el camino. No cambia tu avance.</p>
        <button onClick={onCerrar} className="min-h-11 text-[14px] font-semibold text-muted">Cerrar</button>
      </div>
    </div>
  );
}

// Para la intro: qué lecciones le tocan.
export function ListaMeta({ id }) {
  return (
    <ol className="flex flex-col gap-2 fade-in">
      {leccionesDe(metaDe(id)).slice(0, 4).map((l, i) => (
        <li key={l.id} className="flex items-center gap-3 text-[16px]"><span className="w-7 h-7 rounded-full bg-accent text-black text-[14px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>{l.titulo}</li>
      ))}
    </ol>
  );
}
