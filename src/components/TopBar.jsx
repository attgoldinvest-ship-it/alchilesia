"use client";
import { CircleHelp, Flame, Gem, Heart, Wallet } from "lucide-react";

// Top bar — specs de core.txt: 56px, fondo bg, border-bottom border, blur.
// Racha en cápsula acento; gemas y vidas en cápsulas surface, cada una con
// su propio ícono. Tocar cada una abre su explicación en Ayuda.
export default function TopBar({ racha = 0, gemas = 0, vidas = 0, saldo = null, onSaldo, onAyuda }) {
  return (
    <header
      className="px-4 border-b border-border bg-bg/90 backdrop-blur-xl sticky top-0 z-30"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="h-14 max-w-[480px] mx-auto flex items-center justify-between">
        <button onClick={() => onAyuda("racha")} aria-label={`Racha de ${racha} días. Ver qué es`} className="min-h-11 min-w-11 flex items-center">
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent/10 border border-accent/30">
            <Flame size={15} className="text-accent" fill="currentColor" />
            <span className="font-bold text-[13px] text-accent tabular-nums">{racha}</span>
          </span>
        </button>
        <div className="flex items-center gap-1">
          {saldo !== null && (
            <button onClick={onSaldo} aria-label={`Tu portafolio: ${saldo.toLocaleString("es-MX")} pesos`} className="min-h-11 flex items-center">
              <Capsula icon={<Wallet size={14} className="text-[#4ADE80]" />} valor={compacto(saldo)} />
            </button>
          )}
          <button onClick={() => onAyuda("xp")} aria-label={`${gemas} puntos XP. Ver qué son`} className="min-h-11 min-w-11 flex items-center justify-center">
            <Capsula icon={<Gem size={14} className="text-[#4CC9F0]" />} valor={gemas} />
          </button>
          <button onClick={() => onAyuda("vidas")} aria-label={`Te quedan ${vidas} de 3 vidas. Ver cómo funcionan`} className="min-h-11 flex items-center">
            <Corazones vidas={vidas} />
          </button>
          <button onClick={() => onAyuda("")} aria-label="Ayuda" className="w-11 h-11 -mr-3 flex items-center justify-center text-muted"><CircleHelp size={20} /></button>
        </div>
      </div>
    </header>
  );
}

// $103,400 → $103k — cabe junto a XP y corazones en pantallas de 360 px.
function compacto(n) {
  const a = Math.abs(n);
  const t = a >= 1e6 ? `${(a / 1e6).toFixed(1)}M` : a >= 1000 ? `${Math.floor(a / 1000)}k` : String(a);
  return `${n < 0 ? "-" : ""}$${t}`;
}

function Capsula({ icon, valor }) {
  return (
    <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-surface border border-border">
      {icon}
      <span className="text-xs font-bold tabular-nums">{valor}</span>
    </div>
  );
}

// Corazones individuales (máx. 3) en vez de un número — se ve de un vistazo
// cuántos quedan, y cuando quedan pocos (1 o 0) el borde y los corazones
// llenos pulsan: la misma urgencia de "se están acabando" que usa Duolingo.
function Corazones({ vidas }) {
  const bajo = vidas <= 1;
  return (
    <div
      className={`flex items-center gap-0.5 px-2 py-1.5 rounded-full bg-surface border transition-colors ${
        bajo ? "border-[#FF3B5C]/50" : "border-border"
      }`}
    >
      {[0, 1, 2].map((i) => {
        const lleno = i < vidas;
        return (
          <Heart
            key={i}
            size={13}
            className={`${lleno ? "text-[#FF3B5C]" : "text-[#3A3A3E]"} ${lleno && bajo ? "pulso-urgente" : ""}`}
            fill={lleno ? "currentColor" : "none"}
          />
        );
      })}
    </div>
  );
}
