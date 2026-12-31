"use client";
import { BONO_POR_NUMERO, RULETA } from "@/lib/juego";

const COLORES = { trampa: "#B3203B", suerte: "#1F7A45" };
const punto = (g, r) => {
  const a = ((g - 90) * Math.PI) / 180;
  return `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`;
};
const SEGMENTOS = RULETA.reduce((l, r, i) => {
  const ini = l.length ? l[l.length - 1].fin : 0;
  return [...l, { ...r, ini, fin: ini + r.grados, color: COLORES[r.id] ?? (i % 2 ? "#3A3A40" : "#29292E") }];
}, []);

// Rebanadas desiguales: su tamaño ES la probabilidad. `rotacion` la decide Juego.jsx.
export default function Ruleta({ rotacion, ms, girando, deshabilitada, onGirar }) {
  return (
    <div className="relative w-full max-w-[210px] aspect-square">
      <div className="absolute left-1/2 -top-1 -translate-x-1/2 z-10 w-0 h-0 border-x-[9px] border-x-transparent border-t-[16px] border-t-white" />
      <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true" style={{ transform: `rotate(${rotacion}deg)`, transition: `transform ${ms}ms cubic-bezier(0.12, 0.7, 0.1, 1)` }}>
        {SEGMENTOS.map((s) => {
          const medio = (s.ini + s.fin) / 2;
          const especial = typeof s.id === "string";
          return (
            <g key={s.id}>
              <path d={`M100 100 L${punto(s.ini, 98)} A98 98 0 0 1 ${punto(s.fin, 98)} Z`} fill={s.color} stroke="#0A0A0A" strokeWidth="2" />
              <g transform={`rotate(${medio} 100 100)`}>
                {especial ? (
                  <text x="100" y="26" textAnchor="middle" fontSize="17" fontWeight="800" fill="#fff">{s.id === "trampa" ? "☠" : "★"}</text>
                ) : (
                  <text x="100" y="28" textAnchor="middle" fontSize={s.grados < 30 ? 11 : 15} fontWeight="800" fill="#fff">${(s.id * BONO_POR_NUMERO) / 1000}k</text>
                )}
              </g>
            </g>
          );
        })}
      </svg>
      <button onClick={onGirar} disabled={deshabilitada} className="absolute inset-0 m-auto w-[78px] h-[78px] rounded-full bg-accent text-black text-[14px] font-[800] border-4 border-bg active:scale-95 transition-transform">
        {girando ? "…" : "GIRAR"}
      </button>
    </div>
  );
}
