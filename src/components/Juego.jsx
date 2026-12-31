"use client";
import { useEffect, useRef, useState } from "react";
import { Bitcoin, Building2, Flag, Gift, Landmark, Lightbulb, Lock, ShieldCheck, ShoppingCart, Skull, Store, TrendingUp } from "lucide-react";
import Mascota from "./Mascota";
import Ruleta from "./Ruleta";
import { pesos } from "./SimuladorInversion";
import { TODAS } from "@/data/temario";
import { SALDO_INICIAL, cartaPorId, cerrarCarta, elegir, girar, pasivo, patrimonio, puedeElegir, tipoAbierto } from "@/lib/juego";

const TIPOS = {
  inicio: { nombre: "Inicio", Icono: Flag, color: "#FFFFFF" },
  negocio: { nombre: "Negocio", Icono: Store, color: "#FF6B2D" },
  propiedad: { nombre: "Propiedad", Icono: Building2, color: "#4ADE80" },
  ahorro: { nombre: "Ahorro", Icono: Landmark, color: "#4CC9F0" },
  mercado: { nombre: "Bolsa", Icono: TrendingUp, color: "#7FA8FF" },
  cripto: { nombre: "Cripto", Icono: Bitcoin, color: "#FFC24B" },
  inflacion: { nombre: "Inflación", Icono: ShoppingCart, color: "#FF8FA3" },
  oportunidad: { nombre: "Oportunidad", Icono: Lightbulb, color: "#B79BFF" },
  trampa: { nombre: "Trampa", Icono: Skull, color: "#FF3B5C" },
  suerte: { nombre: "Suerte", Icono: Gift, color: "#4ADE80" },
};
const signo = (n) => `${n > 0 ? "+" : ""}${pesos(n)}`;

// Casilla i (0-19) → celda del borde de una cuadrícula de 6×6, en sentido del reloj.
function celda(i) {
  if (i < 6) return { gridRow: 1, gridColumn: i + 1 };
  if (i < 11) return { gridRow: i - 4, gridColumn: 6 };
  if (i < 16) return { gridRow: 6, gridColumn: 16 - i };
  return { gridRow: 21 - i, gridColumn: 1 };
}

// La ruleta sale de repente cada 3 lecciones perfectas: un giro, un caso y se cierra sola.
export default function RuletaBonus({ juego, hechas, leccionId, onCerrar }) {
  const { e: real, antes, setAntes, cambiar } = juego;
  // Mientras gira se sigue viendo el estado de ANTES: el resultado no se adelanta.
  const e = antes ?? real;
  const girando = !!antes;
  const [ficha, setFicha] = useState(real.pos);
  const [rueda, setRueda] = useState({ rotacion: 0, ms: 0 });
  const [texto, setTexto] = useState("");
  const [jugado, setJugado] = useState(!!real.carta);
  const timer = useRef(null);
  useEffect(() => () => { clearTimeout(timer.current); setAntes(null); }, [setAntes]);

  const terminado = jugado && !girando && !e.carta;
  useEffect(() => { if (terminado) onCerrar(); }, [terminado]); // eslint-disable-line react-hooks/exhaustive-deps

  function lanzar() {
    if (jugado) return;
    let giro = null;
    cambiar((x) => { const r = girar(x, { leccionId, hechas }); giro = r.giro; return r.e; });
    if (!giro) return onCerrar();
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ms = quieto ? 0 : giro.ms;
    setAntes(real);
    setJugado(true);
    // Se suma hacia adelante hasta que el ángulo sorteado quede bajo la flecha.
    setRueda({ ms, rotacion: giro.vueltas * 360 + (360 - giro.angulo) });
    const pasos = typeof giro.id === "number" ? giro.id : 0;
    timer.current = setTimeout(() => {
      setTexto(giro.id === "trampa" ? "¡Trampa!" : giro.id === "suerte" ? "¡Suerte!" : `¡+${pesos(giro.bono)}! Avanzas ${giro.id}`);
      let i = 0;
      const paso = () => {
        if (quieto || i >= pasos) {
          setFicha((real.pos + pasos) % real.tablero.length);
          timer.current = setTimeout(() => setAntes(null), quieto ? 0 : 900);
          return;
        }
        i++;
        setFicha((real.pos + i) % real.tablero.length);
        timer.current = setTimeout(paso, 210);
      };
      paso();
    }, ms + 150);
  }

  return (
    <div className="fixed inset-0 z-50 bg-bg overflow-y-auto" role="dialog" aria-modal="true" aria-label="Ruleta">
      <div className="min-h-full max-w-[480px] mx-auto px-5 py-6 flex flex-col justify-center gap-5">
        <div className="text-center">
          <h1 className="text-[28px] font-[800] leading-tight">¡Ruleta!</h1>
          <p className="text-[14px] text-muted mt-1">Gana hasta $30,000 ficticios y luego decide qué hacer en un caso. ★ es suerte y ☠ es trampa.</p>
        </div>
        <div className="grid grid-cols-6 grid-rows-6 gap-1 aspect-square w-full">
          {e.tablero.map((tipo, i) => {
            const { Icono, color, nombre } = TIPOS[tipo];
            const aqui = i === ficha;
            const libre = tipoAbierto(tipo, hechas);
            return (
              <div key={i} style={celda(i)} role="img" aria-label={`${libre ? nombre : "Por desbloquear"}${aqui ? ", estás aquí" : ""}`} className={`rounded-[10px] border-2 flex items-center justify-center transition-colors ${aqui ? "bg-white border-accent" : "bg-surface border-border"}`}>
                {aqui ? <Mascota size={34} /> : libre ? <Icono size={19} style={{ color }} /> : <Lock size={14} className="text-border" />}
              </div>
            );
          })}
          <div className="flex items-center justify-center p-1" style={{ gridArea: "2 / 2 / 6 / 6" }}>
            <Ruleta {...rueda} girando={girando} deshabilitada={jugado} onGirar={lanzar} />
          </div>
        </div>
        <p className="text-center text-[24px] font-[800] min-h-9" aria-live="polite">{texto}</p>
        <button onClick={onCerrar} className={`min-h-11 text-[13px] text-muted font-semibold ${jugado ? "invisible" : ""}`}>Guardar para después</button>
      </div>
      {!girando && e.carta && <Carta juego={juego} hechas={hechas} />}
    </div>
  );
}

export function Carta({ juego, hechas, onRepasar }) {
  const { e, cambiar } = juego;
  const carta = cartaPorId(e.carta);
  const ref = useRef(null);
  const r = e.resultado;
  useEffect(() => { ref.current?.focus(); }, [r, e.carta]);
  if (!carta) return null;
  const leccion = hechas.has(carta.leccion) && TODAS.find((l) => l.id === carta.leccion);

  const { nombre, Icono, color } = TIPOS[carta.tipo];
  const titulo = r && (r.bien === null ? "Así pasó" : r.bien ? "✓ Buena decisión" : "✕ Decisión riesgosa");
  const cambios = r && [
    r.cambio !== 0 && `${r.cambio > 0 ? "Ganaste" : "Perdiste"} ${pesos(Math.abs(r.cambio))}`,
    r.pasivo !== 0 && `${signo(r.pasivo)} al mes de tus inversiones`,
    r.sueldo !== 0 && `${signo(r.sueldo)} de sueldo al mes`,
    r.gastos !== 0 && `${r.gastos > 0 ? "Gastas" : "Ahorras"} ${pesos(Math.abs(r.gastos))} ${r.gastos > 0 ? "más " : ""}al mes`,
  ].filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-end sm:items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="carta-titulo">
      <div ref={ref} tabIndex={-1} className="fade-in w-full max-w-[420px] max-h-full overflow-y-auto rounded-card bg-surface border-2 px-5 py-6 flex flex-col gap-4 outline-none" style={{ borderColor: carta.tipo === "trampa" ? "#FF3B5C" : "#2A2A2E" }}>
        <div className="flex items-center gap-2 text-[13px] font-bold">
          <Icono size={18} style={{ color }} />
          {e.origen === "sorpresa" ? `¡De repente! ${nombre}` : e.premio && e.origen !== "oportunidad" ? `Ganaste ${pesos(e.premio)}. ${carta.opciones.length > 1 ? "Ahora decide" : nombre}` : e.origen === "curso" ? "Un caso de esta unidad" : e.origen === "oportunidad" ? "Te llegó una oportunidad" : nombre}
        </div>
        {!r ? (
          <>
            <div>
              <h2 id="carta-titulo" className="text-[21px] font-[800] leading-tight">{carta.titulo}</h2>
              <p className="text-[15px] leading-relaxed mt-2">{carta.texto}</p>
            </div>
            <p className="text-[13px] text-muted">Tienes {pesos(e.efectivo)} en efectivo.{e.origen === "oportunidad" && e.decisiones < 5 && " Puede convenirte o ser una trampa: revisa bien antes de elegir."}</p>
            <div className="flex flex-col gap-2.5">
              {(e.orden ?? carta.opciones.map((_, i) => i)).map((i) => {
                const op = carta.opciones[i];
                const puede = puedeElegir(e, op);
                return (
                  <button key={i} disabled={!puede} onClick={() => cambiar((x) => elegir(x, i))} className="min-h-12 px-4 py-3 rounded-chip bg-bg border-2 border-border text-left text-[14px] font-semibold active:scale-[0.98] transition-transform disabled:opacity-45">
                    {op.t}{!puede && <span className="block text-[12px] text-muted font-normal">No te alcanza el efectivo</span>}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <Mascota mood={r.bien === false || (r.bien === null && r.cambio < 0) ? "triste" : "feliz"} size={56} />
              <div>
                <h2 id="carta-titulo" className="text-[19px] font-[800] leading-tight">{titulo}</h2>
                {(cambios.length ? cambios : ["Tu dinero quedó igual"]).map((t) => <p key={t} className="text-[13px] text-muted tabular-nums">{t}</p>)}
              </div>
            </div>
            <p className="text-[15px] leading-relaxed">{r.msg}</p>
            {r.cubrio && <p className="text-[13px] flex items-center gap-2"><ShieldCheck size={16} className="text-[#4ADE80] shrink-0" />Tu seguro cubrió dos tercios.</p>}
            {leccion && <p className="text-[14px] text-muted">Lo viste en “{leccion.titulo}”.</p>}
            {e.decisiones > 0 && <p className="text-[14px] font-semibold">Llevas {e.buenas} de {e.decisiones} buenas decisiones.{e.origen === "oportunidad" && " La próxima oportunidad llega en unas horas."}</p>}
            {leccion && r.bien === false && onRepasar && <button onClick={() => { cambiar((x) => cerrarCarta(x, hechas)); onRepasar(leccion); }} className="min-h-12 rounded-chip bg-bg border-2 border-border font-bold">Repasar esa lección</button>}
            <button onClick={() => cambiar((x) => cerrarCarta(x, hechas))} className="min-h-12 rounded-chip bg-accent text-black font-bold active:scale-[0.98] transition-transform">Seguir</button>
          </>
        )}
      </div>
    </div>
  );
}

export function Fin({ e, onClick, triste }) {
  return (
    <div className="flex flex-col items-center text-center gap-4 pt-4">
      <Mascota mood={triste ? "triste" : "feliz"} size={100} />
      <h2 className="text-[24px] font-[800] leading-tight">{triste ? "Te quedaste sin dinero" : "¡Ya vives de tus inversiones!"}</h2>
      <p className="text-[15px] leading-relaxed">{triste ? "Tus deudas crecieron más que tu dinero. Primero se paga la deuda más cara." : `Te dan ${pesos(pasivo(e))} al mes y gastas ${pesos(e.gastos)}. Trabajar ahora es opcional.`}</p>
      <p className="text-[14px] text-muted">{e.decisiones > 0 && `${e.buenas} de ${e.decisiones} buenas decisiones. `}Tu dinero: {pesos(patrimonio(e))}</p>
      <button onClick={onClick} className="w-full min-h-12 rounded-chip bg-accent text-black font-bold">{triste ? `Empezar otra vez con ${pesos(SALDO_INICIAL)}` : "Seguir"}</button>
    </div>
  );
}
