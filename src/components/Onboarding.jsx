"use client";
import { useEffect, useState } from "react";
import { Flame, Heart, Utensils } from "lucide-react";
import Mascota from "./Mascota";
import { ListaMeta, OpcionesMeta } from "./Meta";

// Intro al crear la cuenta: cuatro pantallas donde la persona hace algo en cada una.
// Las reglas completas viven en Ayuda.
const TOTAL = 100000;

export default function Onboarding({ meta, onMeta, onTerminar }) {
  const [i, setI] = useState(0);
  const sigue = () => (i === 3 ? onTerminar() : setI(i + 1));
  const Pantalla = [Encoge, Meta, Vidas, Dinero][i];
  return (
    <div className="fixed inset-0 z-50 bg-bg flex flex-col" style={{ paddingTop: "env(safe-area-inset-top, 0px)", paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
      <div className="flex gap-1.5 px-6 pt-5 max-w-[440px] w-full mx-auto shrink-0" role="img" aria-label={`Pantalla ${i + 1} de 4`}>
        {[0, 1, 2, 3].map((n) => <span key={n} className={`flex-1 h-1.5 rounded-full transition-colors duration-500 ${n <= i ? "bg-accent" : "bg-surface"}`} />)}
      </div>
      <Pantalla key={i} onSigue={sigue} meta={meta} onMeta={onMeta} />
    </div>
  );
}

function Marco({ children, boton }) {
  return (
    <>
      <div className="flex-1 overflow-y-auto fade-in">
        <div className="min-h-full px-6 py-6 max-w-[440px] w-full mx-auto flex flex-col justify-center gap-6">{children}</div>
      </div>
      <div className="px-6 pt-2 pb-6 max-w-[440px] w-full mx-auto shrink-0 min-h-20">{boton}</div>
    </>
  );
}
const Titulo = ({ children }) => <h1 className="text-[28px] font-[800] leading-tight tracking-[-0.03em]">{children}</h1>;
const Boton = (p) => <button {...p} className="w-full min-h-13 rounded-chip bg-accent text-black text-[16px] font-bold transition-transform active:scale-[0.98]" />;

// 1) Descubre la inflación contestando. Mismos números que la lección 1: $100 → $105.
function Encoge({ onSigue }) {
  const [resp, setResp] = useState(null);
  const visto = resp !== null;
  return (
    <Marco boton={visto && <Boton onClick={onSigue}>Siguiente</Boton>}>
      <Titulo>Guardas $10,000 en una caja. Los sacas un año después.</Titulo>
      <div>
        <div className="grid grid-cols-5 gap-2" aria-hidden="true">
          {Array.from({ length: 20 }, (_, n) => (
            <span key={n} className={`aspect-[4/3] rounded-xl flex items-center justify-center transition-all duration-1000 ${visto && n === 19 ? "bg-transparent border-2 border-dashed border-[#FF6B81] text-[#FF6B81] scale-90" : "bg-surface border-2 border-border text-accent"}`}><Utensils size={20} /></span>
          ))}
        </div>
        <p className="text-[15px] text-muted mt-3" aria-live="polite">{visto ? <>Un año después cuesta $105. Te alcanza para <b className="text-white">95</b>.</> : <>Al guardarlos, una comida cuesta $100. Te alcanza para <b className="text-white">100</b>.</>}</p>
      </div>
      {visto ? (
        <div className="fade-in">
          <p className="text-[20px] font-[800]">{resp ? "¡Exacto!" : "Casi todos creemos eso."}</p>
          <p className="text-[16px] leading-relaxed mt-1">Tienes los mismos billetes, pero compran menos. Eso es la <b>inflación</b>, y aquí aprendes a ganarle.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-[18px] font-bold">¿Qué le pasó a tu dinero?</p>
          {[["Vale lo mismo", false], ["Compra menos", true]].map(([t, ok]) => (
            <button key={t} onClick={() => setResp(ok)} className="w-full min-h-13 px-5 rounded-chip bg-surface border-2 border-border text-left text-[16px] font-semibold transition-transform active:scale-[0.98]">{t}</button>
          ))}
        </div>
      )}
    </Marco>
  );
}

// 2) Elige qué quiere lograr y ve qué lecciones le tocan.
function Meta({ onSigue, meta, onMeta }) {
  return (
    <Marco boton={meta && <Boton onClick={onSigue}>Siguiente</Boton>}>
      <Titulo>¿Qué quieres lograr primero?</Titulo>
      <OpcionesMeta elegida={meta} onElegir={onMeta} />
      {meta && <div key={meta}><p className="text-[16px] font-bold mb-3">Aquí lo vas a aprender, en lecciones de 3 minutos:</p><ListaMeta id={meta} /></div>}
    </Marco>
  );
}

// 3) Falla a propósito para ver cómo funcionan las vidas.
const FALLOS = [
  ["Tienes 3 vidas", "Aquí equivocarse está bien. Compruébalo: falla una pregunta a propósito.", "Fallar a propósito"],
  ["No perdiste nada", "La primera vez te la preguntamos de nuevo. Ahora falla la misma otra vez.", "Fallar la misma"],
  ["Ahora sí, una menos", "Solo pierdes vida si fallas la misma dos veces. Regresa sola en 5 minutos.", "Siguiente"],
];
function Vidas({ onSigue }) {
  const [n, setN] = useState(0);
  const [titulo, texto, boton] = FALLOS[n];
  return (
    <Marco boton={<Boton onClick={() => (n === 2 ? onSigue() : setN(n + 1))}>{boton}</Boton>}>
      <div className="flex justify-center"><Mascota mood={n === 2 ? "triste" : "feliz"} size={110} /></div>
      <div className="flex justify-center gap-4" role="img" aria-label={`${n === 2 ? 2 : 3} de 3 vidas`}>
        {[0, 1, 2].map((v) => {
          const viva = !(n === 2 && v === 2);
          return <Heart key={v} size={52} fill={viva ? "currentColor" : "none"} className={`transition-all duration-500 ${viva ? "text-[#FF3B5C]" : "text-[#4A4A50] scale-75"}`} />;
        })}
      </div>
      <div key={n} className="fade-in text-center min-h-32" aria-live="polite">
        <Titulo>{titulo}</Titulo>
        <p className="text-[16px] text-muted leading-relaxed mt-2">{texto}</p>
      </div>
      <p className={`flex items-center justify-center gap-2 text-[15px] transition-opacity duration-500 ${n === 2 ? "" : "opacity-0"}`} aria-hidden={n !== 2}><Flame size={18} className="text-accent shrink-0" fill="currentColor" />Una lección al día cuida tu racha.</p>
    </Marco>
  );
}

// 4) Recibe el dinero del portafolio.
function Dinero({ onSigue }) {
  const [dado, setDado] = useState(false);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!dado) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(TOTAL); return; }
    let id;
    const t0 = performance.now();
    const paso = (t) => {
      const p = Math.min(1, Math.max(0, (t - t0) / 1400));
      setN(Math.round((TOTAL * (1 - (1 - p) ** 3)) / 100) * 100);
      if (p < 1) id = requestAnimationFrame(paso);
    };
    id = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(id);
  }, [dado]);
  return (
    <Marco boton={<Boton onClick={() => (dado ? onSigue() : setDado(true))}>{dado ? "¡Vamos!" : "Recibir mi dinero"}</Boton>}>
      <Titulo>{dado ? "Es tuyo para practicar" : "Tenemos algo para ti"}</Titulo>
      <div className="rounded-card bg-surface border-2 border-border px-6 py-7">
        <p className="text-[15px] text-muted">Tu portafolio de práctica</p>
        <p className="text-[46px] font-[800] tabular-nums tracking-[-0.04em] leading-none mt-2" aria-hidden="true">${n.toLocaleString("es-MX")}</p>
        <p className="sr-only" aria-live="polite">{dado ? "Recibiste 100,000 pesos ficticios" : ""}</p>
        <div className="h-3 rounded-full bg-bg overflow-hidden mt-5"><div className="h-full bg-[#4ADE80]" style={{ width: `${n / (TOTAL / 100)}%` }} /></div>
      </div>
      <p className={`text-[16px] leading-relaxed transition-opacity duration-700 ${dado ? "" : "opacity-0"}`} aria-hidden={!dado}>
        Son pesos ficticios. Cada pregunta bien es un día trabajado. Con 10 días llega tu quincena y tú decides qué hacer con lo que sobra. <b>Tu meta: que tus inversiones paguen tus gastos.</b>
      </p>
    </Marco>
  );
}
