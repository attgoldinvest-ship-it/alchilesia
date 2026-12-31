"use client";
import { useEffect, useRef } from "react";
import { Lightbulb } from "lucide-react";
import Mascota from "./Mascota";
import { pesos } from "./SimuladorInversion";
import { TODAS } from "@/data/temario";
import { RECURSOS, cerrarNomina, decidirNomina, destinosNomina, hayOportunidad, pasivo } from "@/lib/juego";

// Un color fijo por inversión (paleta validada para daltonismo sobre fondo oscuro).
export const COLOR = { efectivo: "#338ced", ahorro: "#e76624", cetes: "#00a888", fondo: "#d28e05", inmuebles: "#e24d8b", cripto: "#0aac23", staking: "#9887ef", activos: "#eb6263" };
const signo = (n) => `${n > 0 ? "+" : ""}${pesos(n)}`;
const recurso = (id) => RECURSOS.find((r) => r.id === id);
const OTROS = { efectivo: "Dejarlo a la mano", gusto: "Darme un gusto", deuda: "Pagar mi deuda" };
const QUE_HACE = {
  ahorro: "Seguro. Casi no crece", cetes: "Seguro. Crece poco", fondo: "Sube y baja. Para años", inmuebles: "Te paga renta", cripto: "Muy arriesgado",
  staking: "Te paga, pero puede caer", efectivo: "Para imprevistos. No crece", gusto: "Se gasta",
};
const nombreDe = (id) => recurso(id)?.nombre ?? OTROS[id];

function mensaje(destino, monto) {
  const r = recurso(destino);
  if (destino === "gusto") return "Se vale de vez en cuando. Esta quincena tu dinero no creció.";
  if (destino === "deuda") return `Pagaste ${pesos(monto)}. Son unos ${pesos(Math.round((monto * 0.45) / 12))} menos de intereses cada mes.`;
  if (destino === "efectivo") return "Lo tienes listo para un imprevisto. Pero guardado no crece, y la inflación le quita valor.";
  if (r.tasa) return `Te dará unos ${pesos(Math.round((monto * r.tasa) / 12))} más cada mes.${destino === "staking" ? " Ojo: su precio puede caer." : ""}`;
  return destino === "cripto" ? "Puede subir mucho o caer mucho. En la próxima quincena ves cómo te fue." : "Puede subir o bajar. En la próxima quincena ves cómo te fue.";
}

// Cada 10 días trabajados llega la quincena: qué entró, qué salió y qué hacer con lo que sobró.
export default function Nomina({ juego, hechas, onOportunidad }) {
  const curso = TODAS.every((l) => hechas.has(l.id));
  const { e, cambiar } = juego;
  const m = e.nomina;
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); }, [m?.destino]);
  if (!m) return null;

  const cerrar = () => cambiar(cerrarNomina);
  const inversiones = m.movio.reduce((s, x) => s + x.cambio, 0);
  const lineas = [["Sueldo", m.sueldo], ["Rentas y negocios", m.rentas], ["Gastos", -m.gastos], ["Intereses de tu deuda", -m.intereses]].filter(([, v]) => v);
  const decidir = m.sobra > 0 && !m.destino;
  const opo = !decidir && !e.bonos && hayOportunidad(e, hechas);
  const pct = Math.max(0, Math.min(100, Math.round((pasivo(e) / e.gastos) * 100)));
  const cerrada = RECURSOS.find((r) => !hechas.has(r.leccion) && r.id !== m.abre);
  const siguiente = cerrada && { r: cerrada, faltan: TODAS.slice(0, TODAS.findIndex((l) => l.id === cerrada.leccion) + 1).filter((l) => !hechas.has(l.id)).length };
  const previo = m.movio.find((x) => x.id === e.ultima);

  return (
    <div className="fixed inset-0 z-50 bg-bg overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="mes-titulo">
      <div ref={ref} tabIndex={-1} className="fade-in min-h-full max-w-[480px] mx-auto px-5 py-6 flex flex-col justify-center gap-4 outline-none">
        {decidir || m.sobra <= 0 ? (
          <>
            <h1 id="mes-titulo" className="text-[26px] font-[800] tracking-[-0.03em] leading-tight">Llegó tu quincena{curso && <span className="block text-[15px] font-normal tracking-normal text-muted mt-1">Terminaste el curso: ahora llega una cada día que entras.</span>}{!curso && m.mes <= 3 && <span className="block text-[15px] font-normal tracking-normal text-muted mt-1">Trabajaste 10 días: uno por cada pregunta bien. Entró tu sueldo ficticio y se pagaron tus gastos.</span>}</h1>
            <section className="rounded-card bg-surface border border-border px-4 py-3 text-[15px]">
              {lineas.map(([n, v]) => <p key={n} className="flex justify-between py-1"><span className="text-white/85">{n}</span><b className="tabular-nums">{signo(v)}</b></p>)}
              <p className="flex justify-between items-baseline border-t border-border mt-2 pt-2.5 text-[17px] font-[800]"><span>{m.sobra >= 0 ? "Te sobran" : "Te faltaron"}</span><span className="tabular-nums text-accent">{pesos(Math.abs(m.sobra))}</span></p>
            </section>
            {m.movio.length > 0 && (
              <section className="rounded-card bg-surface border border-border px-4 py-3 text-[14px]">
                <p className="flex justify-between font-bold"><span>Tus inversiones</span><span className="tabular-nums">{signo(inversiones)}</span></p>
                {m.movio.length > 1 && (
                  <ul className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5 text-[13px] text-muted">
                    {m.movio.map((x) => <li key={x.id} className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{ background: COLOR[x.id] }} />{nombreDe(x.id)} <span className="tabular-nums text-white">{signo(x.cambio)}</span></li>)}
                  </ul>
                )}
                {previo && <p className="text-[13px] text-muted mt-1.5">La quincena pasada elegiste {nombreDe(previo.id)}.{previo.cambio < 0 ? " Que baje es normal: lo que cuenta son los años." : ""}</p>}
              </section>
            )}
            {decidir ? (
              <>
                <h2 className="text-[19px] font-[800] leading-tight">¿Qué haces con esos {pesos(m.sobra)}?</h2>
                <div className="grid grid-cols-2 gap-2.5">
                  {destinosNomina(e, hechas).map((id) => (
                    <button key={id} onClick={() => cambiar((x) => decidirNomina(x, id))} className={`min-h-16 px-3.5 py-2.5 rounded-chip bg-surface border-2 text-left active:scale-[0.98] transition-transform ${id === m.abre ? "border-accent" : "border-border"}`}>
                      <span className="flex items-center gap-2 text-[15px] font-bold leading-tight">{COLOR[id] && <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: COLOR[id] }} />}{nombreDe(id)}</span>
                      <span className="block text-[13px] text-muted mt-0.5 leading-tight">{id === m.abre ? "¡Nuevo! Lo acabas de aprender" : id === "deuda" ? `Debes ${pesos(e.deuda)}. Cobra intereses` : QUE_HACE[id]}</span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                {m.sobra < 0 && <p className="text-[15px] leading-relaxed">Gastaste más de lo que entró. Salió de lo que tenías guardado.</p>}
                <button onClick={cerrar} className="min-h-12 rounded-chip bg-accent text-black font-bold">Seguir</button>
              </>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center text-center gap-4">
            <Mascota mood="feliz" size={88} />
            <h1 id="mes-titulo" className="text-[24px] font-[800] leading-tight">{m.destino === "gusto" ? "Te diste un gusto" : m.destino === "efectivo" ? `${pesos(m.monto)} a la mano` : m.destino === "deuda" ? "Debes menos" : `${nombreDe(m.destino)}: +${pesos(m.monto)}`}</h1>
            <p className="text-[16px] leading-relaxed text-white/85 max-w-[320px]">{mensaje(m.destino, m.monto)}</p>
            <div className="w-full rounded-card bg-surface border border-border px-4 py-3.5 text-left">
              <p className="text-[14px] font-semibold leading-snug">{pct ? `Tus inversiones ya pagan ${pct}% de tus gastos` : "Tu meta: que tus inversiones paguen tus gastos"}</p>
              <div className="h-2 rounded-full bg-bg overflow-hidden mt-2"><div className="h-full bg-accent transition-all duration-700" style={{ width: `${pct}%` }} /></div>
              <p className="text-[13px] text-muted mt-2 leading-snug">{siguiente ? <>Lo próximo que se abre: <b className="text-white">{siguiente.r.nombre}</b>, {siguiente.faltan === 1 ? "en la siguiente lección" : `en ${siguiente.faltan} lecciones`}.</> : "Al llegar a 100% ya no dependes de tu sueldo."}</p>
            </div>
            {opo && <p className="flex items-center gap-2 text-[15px] font-bold mt-2"><Lightbulb size={20} className="text-accent shrink-0" />Te llegó una oportunidad</p>}
            <div className="w-full flex flex-col gap-2 mt-2">
              <button onClick={() => { cerrar(); if (opo) onOportunidad(); }} className="min-h-12 rounded-chip bg-accent text-black font-bold active:scale-[0.98] transition-transform">{opo ? "Verla" : "Seguir"}</button>
              {opo && <button onClick={cerrar} className="min-h-12 text-[15px] text-muted font-semibold">Después</button>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
