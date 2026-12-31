"use client";
import { memo, useEffect, useMemo, useRef } from "react";
import { LoaderPinwheel, Lock, Medal, RotateCcw, Target } from "lucide-react";
import { BLOQUES } from "@/data/temario";

// Un solo camino continuo para TODO el curso — sin tarjetas separando
// unidades (el usuario lo pidió explícito: "se ven separadas las cards,
// eso no me gusta"). Los títulos de unidad son separadores de texto,
// la línea pasa de una unidad a la siguiente sin cortes.

const ALTO_NODO = 108;
// Espacio del bloque de título: separado en 3 tramos para que respire tanto
// del último nodo de la unidad anterior como del primer nodo de esta.
const GAP_ANTES_HEADER = 52; // último nodo de la unidad previa → texto del título
const GAP_DESPUES_HEADER = 56; // texto del título → primer nodo de esta unidad
const ALTO_BLOQUE = 64; // nombre del bloque, arriba de su primera unidad
const ALTO_EXAMEN = 128;
const LADOS = [50, 66, 34];

function construirItems(unidades) {
  const items = [];
  let y = 8;
  let indiceGlobal = 0;
  unidades.forEach((u, i) => {
    const abre = unidades[i - 1]?.bloque !== u.bloque; // primera unidad de su bloque
    // La primera unidad no necesita el gap "de separación del nodo anterior"
    // (no hay nodo anterior) — evita un hueco enorme antes de "UNIDAD 1".
    const gapAntes = (i === 0 ? 8 : GAP_ANTES_HEADER) + (abre ? ALTO_BLOQUE : 0);
    if (abre) items.push({ tipo: "bloque", bloque: u.bloque, top: y + gapAntes - ALTO_BLOQUE });
    items.push({ tipo: "header", unidad: u, top: y + gapAntes });
    y += gapAntes + GAP_DESPUES_HEADER;
    u.lecciones.forEach((l) => {
      indiceGlobal++;
      items.push({
        tipo: "nodo",
        leccion: l,
        numero: indiceGlobal, // numeración continua 1..N de todo el curso, no por unidad
        top: y,
        left: LADOS[(indiceGlobal - 1) % 3],
      });
      y += ALTO_NODO;
    });
    if (unidades[i + 1]?.bloque !== u.bloque) {
      items.push({ tipo: "examen", bloque: u.bloque, top: y + 6 });
      y += ALTO_EXAMEN;
    }
  });
  return { items, alto: y };
}

function curva(puntos) {
  if (puntos.length < 2) return "";
  let d = `M ${puntos[0].x} ${puntos[0].y}`;
  for (let i = 1; i < puntos.length; i++) {
    const p0 = puntos[i - 1];
    const p1 = puntos[i];
    const midY = (p0.y + p1.y) / 2;
    d += ` C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export default function Camino({ unidades, estadoDe, onSeleccionar, vueltas = {}, repetir, examenDe, onExamen, ruletaEn = null, metaEn = null, anchoBox = 400 }) {
  // unidades es un import estático de temario.js — nunca cambia entre
  // renders, así que esto se calcula UNA sola vez en vez de en cada
  // render del padre (ej. cada 30s por el sondeo de corazones, o cada
  // vez que se toca cualquier otra parte de la app). Antes recalculaba
  // las posiciones de los nodos siempre, aunque nada hubiera cambiado.
  const { items, alto } = useMemo(() => construirItems(unidades), [unidades]);
  const nodos = useMemo(() => items.filter((i) => i.tipo === "nodo"), [items]);
  const puntosPx = useMemo(
    () => nodos.map((n) => ({ x: (n.left / 100) * anchoBox, y: n.top })),
    [nodos, anchoBox]
  );

  // Al entrar, baja hasta la lección que sigue (con el camino largo había que buscarla).
  const cajaRef = useRef(null);
  const activa = nodos.findIndex((n) => estadoDe(n.leccion) === "active");
  useEffect(() => {
    if (activa > 1) cajaRef.current?.querySelector('[data-activa="true"]')?.scrollIntoView({ block: "center" });
  }, [activa]);

  let ultimaHechaIdx = -1;
  nodos.forEach((n, i) => {
    if (estadoDe(n.leccion) === "done") ultimaHechaIdx = i;
  });

  return (
    <div ref={cajaRef} className="relative mx-auto" style={{ height: alto, maxWidth: anchoBox }}>
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox={`0 0 ${anchoBox} ${alto}`}
        fill="none"
        preserveAspectRatio="none"
      >
        <path d={curva(puntosPx)} stroke="#2A2A2E" strokeWidth="8" strokeLinecap="round" strokeDasharray="12 14" opacity="0.9" />
        {ultimaHechaIdx > 0 && (
          <path d={curva(puntosPx.slice(0, ultimaHechaIdx + 1))} stroke="#FF6B2D" strokeWidth="8" strokeLinecap="round" opacity="0.25" />
        )}
      </svg>

      {items.map((it) =>
        it.tipo === "bloque" ? (
          <h2 key={`b-${it.bloque}`} className="absolute left-0 right-0 px-2 text-[21px] font-[800] tracking-[-0.03em]" style={{ top: it.top }}>{BLOQUES[it.bloque].nombre}</h2>
        ) : it.tipo === "examen" ? (
          <div key={`x-${it.bloque}`} className="absolute left-0 right-0 px-2" style={{ top: it.top }}><Examen bloque={it.bloque} estado={examenDe(it.bloque).estado} onClick={() => onExamen(it.bloque)} /></div>
        ) : it.tipo === "header" ? (
          <div
            key={`h-${it.unidad.id}`}
            className="absolute left-0 right-0 px-2"
            style={{ top: it.top }}
          >
            <div className="text-[11px] font-bold tracking-[0.14em] text-accent uppercase">
              {it.unidad.titulo}
            </div>
            <div className="font-bold tracking-tight text-[15px] mt-0.5">{it.unidad.subtitulo}</div>
          </div>
        ) : (
          <div
            key={it.leccion.id}
            className="absolute -translate-x-1/2"
            style={{ top: it.top, left: `${it.left}%` }}
          >
            <Nodo
              numero={it.numero}
              estado={estadoDe(it.leccion)}
              leccion={it.leccion}
              onSeleccionar={onSeleccionar}
              ruleta={it.leccion.id === ruletaEn}
              meta={!!metaEn?.has(it.leccion.id)}
              vueltas={vueltas[it.leccion.id] ?? 0}
              repite={!!repetir?.has(it.leccion.id)}
            />
          </div>
        )
      )}
    </div>
  );
}

// Cierra cada bloque: 10 preguntas y el certificado.
function Examen({ bloque, estado, onClick }) {
  const n = BLOQUES[bloque].nombre;
  const estilo = { done: "bg-accent border-accent text-black", listo: "bg-surface border-accent", locked: "bg-surface border-border border-dashed text-muted" }[estado];
  return (
    <button onClick={onClick} aria-disabled={estado === "locked"} className={`w-full min-h-[84px] px-4 py-3 rounded-card border-2 flex items-center gap-4 text-left active:scale-[0.98] transition-transform ${estilo}`}>
      <span className={`w-12 h-12 rounded-full shrink-0 flex items-center justify-center ${estado === "done" ? "bg-black/15" : "bg-bg"}`}>{estado === "locked" ? <Lock size={20} /> : <Medal size={24} className={estado === "listo" ? "text-accent" : ""} />}</span>
      <span className="flex-1 min-w-0">
        <span className="block text-[16px] font-[800] leading-snug">{estado === "done" ? "Certificado ganado" : `Examen: ${n}`}</span>
        <span className="block text-[14px] leading-snug mt-0.5">{estado === "done" ? `${n}. Toca para verlo` : estado === "listo" ? "10 preguntas. Con 8 bien ganas tu certificado" : "Se abre al terminar este bloque"}</span>
      </span>
    </button>
  );
}

// Anillo de 3 partes alrededor del número: una por vuelta.
const ARCO = 2 * Math.PI * 33;
function Anillo({ van }) {
  return (
    <svg viewBox="0 0 72 72" className="absolute -inset-2 w-[72px] h-[72px] -rotate-90 pointer-events-none" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <circle key={i} cx="36" cy="36" r="33" fill="none" strokeWidth="4" strokeLinecap="round" stroke={i < van ? "#FF6B2D" : "#3A3A40"} strokeDasharray={`${ARCO / 3 - 9} ${ARCO}`} strokeDashoffset={-(ARCO / 3) * i - 4.5} />
      ))}
    </svg>
  );
}

// memo() — sin esto, los nodos se volvían a renderizar completos cada
// vez que el padre lo hacía (ej. cada 30s por el sondeo de corazones),
// aunque su propio estado/número no hubiera cambiado en absoluto. Ahora
// React se salta el re-render de un nodo si sus props son las mismas —
// requiere que `leccion` y `onSeleccionar` tengan identidad estable entre
// renders (vienen de un import estático y de useCallback en page.js).
const Nodo = memo(function Nodo({ estado, numero, leccion, onSeleccionar, ruleta, meta, vueltas, repite }) {
  // Siempre muestra el número — decisión ya validada con el usuario en el
  // prototipo HTML ("solo números", extendido a todos los estados incluido
  // el bloqueado). El estado se comunica por color/borde, no por ícono.
  const onClick = () => onSeleccionar(leccion);
  const base = "w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold border-2 shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-transform hover:scale-105 tabular-nums";
  const porEstado = {
    done: "bg-accent border-accent text-black",
    active: "bg-surface border-accent text-white shadow-[0_0_0_6px_rgba(255,107,45,0.15),0_0_30px_rgba(255,107,45,0.3)]",
    // Borde más claro y sólido que "locked" — a simple vista antes se
    // confundían (ambos usaban el mismo border-border oscuro), y parecía
    // que TODO estaba bloqueado aunque la mayoría sí era clicable.
    default: "bg-surface border-[#4A4A50] text-white",
    locked: "bg-surface border-border border-dashed text-muted opacity-50",
  };

  return (
    <button onClick={onClick} aria-disabled={estado === "locked"} data-activa={estado === "active"} aria-label={`Lección ${numero}: ${leccion.titulo}. ${{ done: `${vueltas} de 3 vueltas${repite ? ". Te toca repetirla" : ""}`, active: "Es la que sigue", default: "Disponible", locked: "Bloqueada" }[estado]}${ruleta ? ". Aquí puede salir la ruleta" : ""}${meta ? ". Es parte de tu meta" : ""}`} className="relative flex flex-col items-center gap-2">
      {repite && <span className="absolute left-[calc(50%+42px)] top-3 flex items-center gap-1 whitespace-nowrap pl-1.5 pr-2.5 py-1 rounded-full bg-[#FFC24B] text-black text-[13px] font-bold"><RotateCcw size={15} strokeWidth={3} />Repetir</span>}
      {ruleta && <span className="absolute left-[calc(50%+34px)] top-3 flex items-center gap-1 whitespace-nowrap pl-1 pr-2.5 py-1 rounded-full bg-white text-black text-[13px] font-bold"><LoaderPinwheel size={18} />Ruleta</span>}
      {meta && !ruleta && estado !== "done" && <span className="absolute left-[calc(50%+34px)] top-3 flex items-center gap-1 whitespace-nowrap pl-1.5 pr-2.5 py-1 rounded-full bg-surface border border-accent text-[13px] font-bold"><Target size={16} className="text-accent" />Tu meta</span>}
      <div className="relative">{estado === "done" && <Anillo van={vueltas} />}<div className={`${base} ${porEstado[estado]}`}>{numero}</div></div>
      <div className="h-6 text-[13px] font-bold text-center">
        {estado === "active" && <span className="inline-block px-2.5 py-0.5 rounded-full bg-accent text-black animate-bounce motion-reduce:animate-none">Vas aquí</span>}
      </div>
    </button>
  );
});
