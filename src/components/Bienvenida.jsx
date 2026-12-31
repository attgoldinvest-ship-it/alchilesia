"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, Check, Heart, Medal, RotateCcw, X } from "lucide-react";
import Mascota from "@/components/Mascota";
import { BLOQUES, TODAS, UNIDADES } from "@/data/temario";

const pesos = (n) => "$" + Math.round(n).toLocaleString("es-MX");
const PASOS = 4; // las cuatro cosas que se pueden tocar

// Página de bienvenida: se ve una vez, antes de crear la cuenta. Cada parte se toca, no solo se lee.
export default function Bienvenida({ onEmpezar, onEntrar }) {
  const [hechos, setHechos] = useState(() => new Set());
  const hecho = (id) => setHechos((h) => (h.has(id) ? h : new Set(h).add(id)));
  const van = hechos.size;

  return (
    <div className="fixed inset-0 z-50 bg-bg flex flex-col" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
      <header className="shrink-0 w-full max-w-[1040px] mx-auto px-5 h-14 flex items-center gap-2.5">
        <img src="/icon-192.png" alt="" className="w-8 h-8" />
        <span className="text-[17px] font-[800] tracking-[-0.02em]">NiroAcademy</span>
        <button onClick={onEntrar} className="ml-auto min-h-11 px-2 text-[15px] font-semibold text-white/85">Ya tengo cuenta</button>
      </header>
      <div className="h-1 bg-surface shrink-0" role="progressbar" aria-label="Lo que ya probaste" aria-valuemin={0} aria-valuemax={PASOS} aria-valuenow={van}>
        <div className="h-full bg-accent origin-left transition-transform duration-700 ease-out" style={{ transform: `scaleX(${van / PASOS})` }} />
      </div>

      <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden scroll-smooth">
        <div className="max-w-[1040px] mx-auto px-5">
          <Inicio onHecho={() => hecho("billete")} />
          <Prueba onHecho={() => hecho("prueba")} />
          <Quincena onHecho={() => hecho("quincena")} />
          <Camino />
          <TuVida onHecho={() => hecho("vida")} />
          <Gracias van={van} />
        </div>
      </main>

      <div className="shrink-0 border-t border-border bg-bg px-5 pt-3" style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom, 0px))" }}>
        <button onClick={onEmpezar} className="block w-full max-w-[400px] mx-auto min-h-13 rounded-chip bg-accent text-black text-[17px] font-[800] transition-transform active:scale-[0.98]">Empezar gratis</button>
      </div>
    </div>
  );
}

// Aparece al llegar a ella. Con "menos movimiento" activado en el celular, sale ya puesta.
function Parte({ children, className = "", ...p }) {
  const ref = useRef(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisto(true); o.disconnect(); } }, { threshold: 0.18 });
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return <section ref={ref} data-visto={visto} className={`parte py-14 md:py-24 ${className}`} {...p}>{children}</section>;
}
const Titulo = ({ children }) => <h2 className="text-[28px] md:text-[40px] font-[800] tracking-[-0.03em] leading-[1.1] text-balance">{children}</h2>;

// 1. De qué va: mueves los años y el billete se encoge.
function Inicio({ onHecho }) {
  const [anos, setAnos] = useState(0);
  const vale = 10000 / 1.05 ** anos;
  return (
    <section className="py-5 md:py-16 grid md:grid-cols-2 gap-5 md:gap-14 items-center">
      <div>
        <div className="saluda w-fit"><Mascota size={60} /></div>
        <h1 className="mt-2 text-[32px] md:text-[54px] font-[800] tracking-[-0.035em] leading-[1.05] text-balance">Aprende a cuidar e invertir tu dinero jugando</h1>
        <p className="mt-3 text-[17px] text-white/75 leading-relaxed max-w-[42ch]">Lecciones de 3 minutos, en palabras simples. No necesitas saber nada antes.</p>
      </div>
      <div className="rounded-card bg-surface border border-border p-5">
        <p className="text-[16px] font-bold">Guardas $10,000 en un cajón. Mueve los años:</p>
        <div className="h-32 md:h-40 flex items-center justify-center" aria-hidden="true">
          <div className="w-60 h-28 rounded-[14px] bg-[#1F6B45] border-2 border-[#4ADE80]/50 flex items-center justify-center relative transition-transform duration-300 ease-out" style={{ transform: `scale(${Math.max(0.3, vale / 10000)}) rotate(${-anos / 4}deg)` }}>
            <span className="absolute inset-2 rounded-[9px] border border-[#4ADE80]/35" />
            <span className="text-[30px] font-[800] text-[#D6FFE4]">$10,000</span>
          </div>
        </div>
        <input type="range" min={0} max={25} value={anos} onChange={(e) => { setAnos(+e.target.value); if (+e.target.value > 4) onHecho(); }} aria-label="Años guardado" aria-valuetext={`${anos} años`} className="w-full h-11 accent-[#FF6B2D]" />
        <p className="text-[17px] leading-snug min-h-[3.1em]" aria-live="polite">
          {anos === 0 ? "Hoy compra lo que cuesta $10,000." : <>En {anos} {anos === 1 ? "año" : "años"} compra lo que hoy cuesta <b className="text-accent tabular-nums">{pesos(vale)}</b>. Nadie te robó.</>}
        </p>
        <p className="text-[13px] text-muted mt-1">Ejemplo con precios que suben 5% al año.</p>
      </div>
      <p className="md:col-span-2 flex items-center justify-center gap-2 text-[15px] text-muted"><ArrowDown size={18} className="baja" />Baja y pruébala sin cuenta</p>
    </section>
  );
}

// 2. Una pregunta como las del curso.
const OPCIONES = ["Sí, está garantizado", "Solo con $1,000, por si acaso", "No le entro"];
function Prueba({ onHecho }) {
  const [e, setE] = useState(null);
  const bien = e === 2;
  const respuesta = useRef(null);
  useEffect(() => { if (e !== null) respuesta.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [e]);
  return (
    <Parte>
      <div className="grid md:grid-cols-2 gap-6 md:gap-14 items-center">
        <div>
          <Titulo>Así se aprende: decides tú</Titulo>
          <p className="mt-3 text-[17px] text-white/75 leading-relaxed max-w-[42ch]">Lees poquito y respondes con casos de la vida real. Si fallas, te explicamos y la vuelves a intentar.</p>
        </div>
        <div className="rounded-card bg-surface border border-border p-5">
          <p className="text-[15px] text-white/75">Un compañero te dice: “Pon $5,000. Ganas 15% cada mes, garantizado”.</p>
          <h3 className="text-[20px] font-[800] mt-1 mb-3">¿Le entras?</h3>
          <div className="flex flex-col gap-2.5">
            {OPCIONES.map((t, i) => {
              const color = e === null ? "border-border" : i === 2 && bien ? "border-[#4ADE80] bg-[#4ADE80]/10" : i === e ? "border-[#FF3B5C] bg-[#FF3B5C]/10 tiembla" : "border-border opacity-50";
              return (
                <button key={t} disabled={e !== null} onClick={() => { setE(i); if (i === 2) onHecho(); }} className={`min-h-13 px-4 rounded-chip border-2 text-left text-[16px] font-semibold flex items-center gap-2 transition-[transform,opacity,border-color] active:scale-[0.98] ${color}`}>
                  <span className="flex-1">{t}</span>
                  {e === i && (bien ? <Check size={20} className="text-[#4ADE80] salta" /> : <X size={20} className="text-[#FF6B81]" />)}
                </button>
              );
            })}
          </div>
          <div ref={respuesta} className="min-h-[116px] mt-4 scroll-mb-6" aria-live="polite">
            {e !== null && (
              <div className="fade-in">
                <p className="text-[16px] leading-snug"><b className={bien ? "text-[#4ADE80]" : "text-[#FF6B81]"}>{bien ? "¡Correcto! " : "No es esa. "}</b>{bien ? "15% al mes es más de 400% al año. Mucha ganancia y garantizada es estafa." : "Si pagan a los primeros, es con dinero de los nuevos. Luego se cae."}</p>
                {bien
                  ? <p className="mt-2.5 w-fit px-3 py-1.5 rounded-full bg-accent text-black text-[14px] font-[800] salta">+1 día de trabajo</p>
                  : <button onClick={() => setE(null)} className="mt-1 min-h-11 flex items-center gap-2 text-[15px] font-bold text-accent"><RotateCcw size={17} />Intentar otra vez</button>}
              </div>
            )}
          </div>
        </div>
      </div>
    </Parte>
  );
}

// 3. La quincena ficticia. Los rangos son ejemplos para comparar, no pronósticos.
const DESTINOS = [
  { id: "cetes", n: "CETES", color: "#0EA58A", min: 2625, max: 2700, t: "Se mueve muy poquito. Bueno para dormir tranquilo." },
  { id: "bolsa", n: "Bolsa", color: "#D9920A", min: 1900, max: 3200, t: "Un año sube y otro baja. Bueno para dentro de muchos años." },
  { id: "cripto", n: "Cripto", color: "#1FAE2B", min: 900, max: 5500, t: "Puede subir al doble o caer a menos de la mitad. Solo una parte chica." },
];
const TOPE = 5500;
function Quincena({ onHecho }) {
  const [d, setD] = useState(null);
  const x = DESTINOS.find((z) => z.id === d);
  return (
    <Parte>
      <div className="grid md:grid-cols-2 gap-6 md:gap-14 items-center">
        <div className="md:order-2">
          <Titulo>Practica con dinero ficticio</Titulo>
          <p className="mt-3 text-[17px] text-white/75 leading-relaxed max-w-[42ch]">Cada pregunta bien es un día de trabajo. Con 10 llega tu quincena y decides qué hacer con ella.</p>
        </div>
        <div className="rounded-card bg-surface border border-border p-5">
          <h3 className="text-[20px] font-[800]">Te sobran $2,500. ¿A dónde van?</h3>
          <div className="grid grid-cols-3 gap-2 mt-3">
            {DESTINOS.map((z) => (
              <button key={z.id} onClick={() => { setD(z.id); onHecho(); }} aria-pressed={d === z.id} className={`min-h-13 rounded-chip border-2 text-[15px] font-bold transition-transform active:scale-[0.96] ${d === z.id ? "border-white" : "border-border"}`}>
                <span className="inline-block w-2.5 h-2.5 rounded-full mr-1.5" style={{ background: z.color }} />{z.n}
              </button>
            ))}
          </div>
          <div className="mt-6 relative h-8 rounded-full bg-bg overflow-hidden" aria-hidden="true">
            <div className="absolute inset-0 rounded-full transition-[clip-path,background-color] duration-700 ease-out" style={{ background: x?.color ?? "#3A3A3E", clipPath: `inset(0 ${100 - ((x?.max ?? 2550) / TOPE) * 100}% 0 ${((x?.min ?? 2450) / TOPE) * 100}% round 999px)` }} />
            <div className="absolute inset-y-0 w-0.5 bg-white" style={{ left: `${(2500 / TOPE) * 100}%` }} />
          </div>
          <div className="min-h-[104px] mt-3" aria-live="polite">
            {x ? (
              <div key={d} className="fade-in">
                <p className="text-[17px] font-bold tabular-nums">En un año: entre {pesos(x.min)} y {pesos(x.max)}</p>
                <p className="text-[15px] text-white/75 mt-1 leading-snug">{x.t}</p>
              </div>
            ) : <p className="text-[15px] text-muted">Toca uno. La línea blanca son tus $2,500.</p>}
          </div>
          <p className="text-[13px] text-muted">Números de ejemplo. Nadie sabe cuánto vas a ganar.</p>
        </div>
      </div>
    </Parte>
  );
}

// 4. Los bloques, dibujados como el camino de la app.
function Camino() {
  const bloques = Object.entries(BLOQUES);
  const [b, setB] = useState("1");
  return (
    <Parte>
      <Titulo>{bloques.length} temas. Tú vas a tu ritmo</Titulo>
      <p className="mt-3 text-[17px] text-white/75 leading-relaxed max-w-[52ch]">Son {TODAS.length} lecciones. Al final de cada tema haces un examen y ganas tu certificado.</p>
      <div className="mt-6 grid grid-cols-4 md:grid-cols-7 gap-x-1.5 gap-y-5">
        {bloques.map(([n, x], i) => (
          <button key={n} onClick={() => setB(n)} aria-pressed={b === n} style={{ "--i": i }} className="nodo flex flex-col items-center gap-2 text-center">
            <span className={`w-16 h-16 rounded-full border-[3px] flex items-center justify-center text-[22px] font-[800] transition-[background-color,color,transform] duration-300 ${b === n ? "bg-accent border-accent text-black scale-110" : "border-accent/60 text-white"}`}>{n}</span>
            <span className={`text-[13px] md:text-[14px] font-semibold leading-tight ${b === n ? "text-white" : "text-white/65"}`}>{x.nombre}</span>
          </button>
        ))}
      </div>
      <p key={b} className="fade-in mt-5 text-[18px] leading-snug min-h-[3em] flex gap-3 max-w-[56ch]" aria-live="polite">
        <Medal size={24} className="text-accent shrink-0" />
        <span>Vas a {BLOQUES[b].logro}. <span className="text-muted whitespace-nowrap">{UNIDADES.filter((u) => u.bloque === +b).reduce((s, u) => s + u.lecciones.length, 0)} lecciones</span></span>
      </p>
    </Parte>
  );
}

// 5. Cómo se aplica: cada lección deja una tarea chica.
const TAREAS = ["Ver cuánto me paga mi cuenta de ahorro", "Apartar $200 el día que me pagan", "Activar la clave extra de WhatsApp"];
function TuVida({ onHecho }) {
  const [on, setOn] = useState([]);
  const lista = on.length === TAREAS.length;
  return (
    <Parte>
      <div className="grid md:grid-cols-2 gap-6 md:gap-14 items-center">
        <div>
          <Titulo>Lo que aprendes lo usas hoy</Titulo>
          <p className="mt-3 text-[17px] text-white/75 leading-relaxed max-w-[42ch]">Cada lección termina con una tarea chica para tu vida real. ¿Cuáles harías esta semana?</p>
        </div>
        <div>
          <ul className="flex flex-col gap-2.5">
            {TAREAS.map((t, i) => {
              const si = on.includes(i);
              return (
                <li key={t}>
                  <button role="checkbox" aria-checked={si} onClick={() => { setOn((o) => (si ? o.filter((k) => k !== i) : [...o, i])); onHecho(); }} className={`w-full min-h-15 px-4 rounded-chip border-2 flex items-center gap-3 text-left text-[16px] font-semibold transition-[border-color,transform] active:scale-[0.98] ${si ? "border-accent" : "border-border bg-surface"}`}>
                    <span className={`w-7 h-7 rounded-full border-2 shrink-0 flex items-center justify-center ${si ? "bg-accent border-accent text-black" : "border-hover"}`}>{si && <Check size={17} strokeWidth={3.5} className="salta" />}</span>
                    {t}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-[15px] min-h-[1.5em] text-white/75" aria-live="polite">{lista ? "Con eso ya empezaste mejor que ayer." : on.length ? `Llevas ${on.length} de ${TAREAS.length}.` : ""}</p>
        </div>
      </div>
    </Parte>
  );
}

// 6. Gracias. Tocar el corazón suelta más corazones.
function Gracias({ van }) {
  const [c, setC] = useState([]);
  const n = useRef(0);
  function lanzar() {
    const nuevos = Array.from({ length: 9 }, () => ({ id: n.current++, dx: Math.random() * 240 - 120, dy: -(90 + Math.random() * 130), r: Math.random() * 90 - 45, s: 14 + Math.random() * 16 }));
    setC((v) => [...v.slice(-27), ...nuevos]);
  }
  return (
    <Parte className="text-center flex flex-col items-center">
      <button onClick={lanzar} aria-label="Mandar corazones" className="relative w-28 h-28 rounded-full bg-surface border border-border flex items-center justify-center transition-transform active:scale-90">
        <Heart size={52} fill="currentColor" className="text-[#FF3B5C] late" />
        {c.map((x) => <Heart key={x.id} size={x.s} fill="currentColor" aria-hidden="true" onAnimationEnd={() => setC((v) => v.filter((y) => y.id !== x.id))} className="vuela absolute text-[#FF6B81] pointer-events-none" style={{ "--x": `${x.dx}px`, "--y": `${x.dy}px`, "--r": `${x.r}deg` }} />)}
      </button>
      <div className="mt-6"><Titulo>Gracias por estar aquí</Titulo></div>
      <p className="mt-3 text-[17px] text-white/75 leading-relaxed max-w-[40ch]">
        {van >= PASOS ? "Probaste todo. Ya diste el primer paso, y es el que más cuesta." : "Hicimos esto para que nadie pierda su dinero por algo que no le explicaron."}
      </p>
      <p className="mt-6 text-[14px] text-muted leading-relaxed max-w-[44ch]">Es gratis. Aquí no se invierte dinero de verdad ni te recomendamos qué comprar: te enseñamos a decidir.</p>
    </Parte>
  );
}
