"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { GLOSARIO } from "@/data/glosario";
import { TODAS } from "@/data/temario";

// Si cambia una regla de la app, se cambia aquí también.
const PREGUNTAS = [
  { id: "empezar", q: "¿Cómo avanzo?", r: ["En Aprender, toca Continuar. Cada lección dura unos 3 minutos: primero lees, luego contestas.", "Al terminar una se abre la siguiente. Si te sales a la mitad, sigues donde te quedaste."] },
  { id: "vueltas", q: "¿Qué es el anillo de cada círculo?", r: ["Cada tema tiene 3 vueltas: aprende, practica y domina. Con cada una se llena una parte del anillo.", "Para avanzar basta la primera. Toca un círculo terminado para hacer la siguiente: trae preguntas nuevas y no pierdes vidas."] },
  { id: "repetir", q: "¿Por qué un círculo dice Repetir?", r: ["Porque fallaste 2 o más preguntas de ese tema, o salió mal en un examen. Repítelo con 1 error o menos y la marca se quita.", "Si juntas 3, el botón Continuar te lleva primero a repetirlos. También puedes seguir con lo nuevo."] },
  { id: "vidas", q: "¿Cómo funcionan las vidas?", r: ["Tienes 3. Si fallas una pregunta no pierdes nada: te la hacemos otra vez al final.", "Si fallas la misma por segunda vez, pierdes una vida.", "Regresa una cada 5 minutos. También recuperas una al repasar una lección que ya hiciste."] },
  { id: "xp", q: "¿Qué es el XP?", r: ["Son tus puntos. Ganas 10 por lección o vuelta, 15 si aciertas todo a la primera y 30 por examen. Con ellos subes en el Ranking."] },
  { id: "racha", q: "¿Qué es la racha?", r: ["Los días seguidos que terminas una lección, nueva o de repaso. Si un día no terminas ninguna, vuelve a empezar.", "El día cambia a la medianoche del centro de México."] },
  { id: "portafolio", q: "¿Qué es el portafolio?", r: ["Un juego para practicar lo que aprendes. Empiezas con $100,000 ficticios.", "Cada pregunta bien a la primera es un día trabajado. Con 10 días llega tu quincena: entra tu sueldo, se pagan tus gastos y tú decides qué hacer con lo que sobra. Cada inversión se abre cuando terminas su lección.", "La meta es que tus inversiones paguen tus gastos. Nada es dinero real."] },
  { id: "oportunidad", q: "¿Cuándo llegan las oportunidades?", r: ["Al azar: a veces al terminar una lección y otras mientras no estás. Solo son de temas que ya viste.", "Unas convienen y otras son trampas. Puedes dejarlas pasar.", "Algunas usan el precio real del momento, como el de Bitcoin. Lo que compres sigue ese precio en tu portafolio, con dinero ficticio."] },
  { id: "ruleta", q: "¿Cuándo sale la ruleta?", r: ["3 lecciones o vueltas sin fallar = 1 giro. No tienen que ser seguidas, y los repasos no cuentan.", "En Aprender ves cuántas llevas, y en el camino está marcada la lección donde puede salir.", "Te puede dar dinero ficticio, suerte o una trampa."] },
  { id: "final", q: "¿Y cuando termino el curso?", r: ["Tu portafolio sigue. Llega una quincena por cada día que entras y decides qué hacer con él.", "Cada 3 días que entras ganas un giro, y siguen llegando oportunidades. También puedes repasar cualquier lección."] },
  { id: "meta", q: "¿Para qué sirve mi meta?", r: ["Es lo que quieres lograr primero. Marcamos en el camino las lecciones que te ayudan. Puedes cambiarla en Aprender cuando quieras."] },
  { id: "muerte", q: "¿Qué es Muerte Súbita?", r: ["Un reto que aparece cada 5 días de racha. Tienes 12 segundos por pregunta y 3 vidas propias: no gastas las del curso."] },
  { id: "certificados", q: "¿Cómo gano los certificados?", r: ["Hay uno por cada tema, 7 en total. Termina las lecciones del bloque y aprueba su examen: 10 preguntas, 8 bien. Si no pasas, te marcamos qué repetir y lo intentas otra vez, sin perder vidas.", "Con los 7 ganas el del curso completo. Los ves en Perfil."] },
  { id: "instalar", q: "¿Cómo instalo la app?", r: ["En Perfil, toca “Cómo instalar la app”. Ahí salen los pasos para tu celular o computadora."] },
  { id: "avisos", q: "¿Cómo activo los recordatorios?", r: ["En Perfil, toca Activar notificaciones y acepta el permiso. Te avisamos de tu lección del día, tus giros, oportunidades y tu racha: 3 al día como mucho.", "En iPhone solo funciona si abres la app desde el ícono de tu pantalla de inicio."] },
  { id: "celular", q: "¿Y si cambio de celular?", r: ["Entra con la misma cuenta. Tus lecciones, puntos, racha y portafolio siguen ahí."] },
  { id: "real", q: "¿La app maneja mi dinero?", r: ["No. Aquí no depositas ni compras nada. Es para aprender, no es consejo para invertir. Nadie de la app te va a pedir dinero ni contraseñas."] },
];
const plano = (s) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");

export default function Ayuda({ abrir, onCerrar, onIntro }) {
  const [vista, setVista] = useState("app");
  const [busca, setBusca] = useState("");
  const cerrarRef = useRef(null);
  useEffect(() => {
    cerrarRef.current?.focus();
    if (abrir) document.getElementById(`ayuda-${abrir}`)?.scrollIntoView({ block: "center" });
    const tecla = (e) => e.key === "Escape" && onCerrar();
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const palabras = useMemo(() => {
    const b = plano(busca.trim());
    return b ? GLOSARIO.filter((g) => plano(`${g.palabra} ${g.definicion}`).includes(b)) : GLOSARIO;
  }, [busca]);

  return (
    <div className="fixed inset-0 z-50 bg-bg flex flex-col" role="dialog" aria-modal="true" aria-label="Ayuda" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
      <div className="max-w-[480px] w-full mx-auto px-5 pt-3 pb-3 flex flex-col gap-3 shrink-0">
        <div className="flex items-center justify-between">
          <h1 className="text-[24px] font-[800] tracking-[-0.03em]">Ayuda</h1>
          <button ref={cerrarRef} onClick={onCerrar} aria-label="Cerrar ayuda" className="w-11 h-11 -mr-2 flex items-center justify-center text-muted"><X size={22} /></button>
        </div>
        <div className="grid grid-cols-2 gap-1 p-1 rounded-chip bg-surface border border-border">
          {[["app", "Cómo funciona"], ["palabras", "Diccionario"]].map(([id, t]) => (
            <button key={id} onClick={() => setVista(id)} aria-pressed={vista === id} className={`min-h-11 rounded-[12px] text-[14px] font-bold ${vista === id ? "bg-accent text-black" : "text-muted"}`}>{t}</button>
          ))}
        </div>
        {vista === "palabras" && (
          <label className="relative block">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Buscar una palabra" placeholder="Buscar una palabra" className="w-full min-h-12 pl-11 pr-4 rounded-chip bg-surface border-2 border-border focus:border-accent outline-none text-[16px]" />
          </label>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[480px] mx-auto px-5 pb-10">
          {vista === "app" ? (
            <div className="rounded-card bg-surface border border-border px-4 divide-y divide-border">
              {PREGUNTAS.map(({ id, q, r }) => (
                <details key={id} id={`ayuda-${id}`} open={id === abrir} className="group">
                  <summary className="list-none cursor-pointer min-h-14 flex items-center justify-between gap-3 text-[15px] font-semibold">{q}<ChevronDown size={18} className="text-muted shrink-0 transition-transform group-open:rotate-180" /></summary>
                  <div className="pb-4 flex flex-col gap-2 text-[15px] text-white/85 leading-relaxed">{r.map((t) => <p key={t}>{t}</p>)}</div>
                </details>
              ))}
            </div>
          ) : palabras.length ? (
            <dl className="rounded-card bg-surface border border-border px-4 divide-y divide-border">
              {palabras.map((g) => (
                <div key={g.palabra} className="py-3.5">
                  <dt className="text-[15px] font-bold">{g.palabra}</dt>
                  <dd className="text-[14px] text-white/85 leading-relaxed mt-0.5">{g.definicion}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-[14px] text-muted text-center pt-8">No encontramos “{busca}”. Prueba con otra palabra.</p>
          )}
          {vista === "app" && <button onClick={onIntro} className="w-full min-h-12 mt-4 rounded-chip bg-surface border border-border text-[15px] font-bold">Ver la introducción otra vez</button>}
          <p className="text-[12px] text-muted text-center mt-5">{TODAS.length} lecciones · {GLOSARIO.length} palabras en el diccionario</p>
        </div>
      </div>
    </div>
  );
}
