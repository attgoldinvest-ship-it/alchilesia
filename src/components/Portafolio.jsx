"use client";
import { useEffect, useState } from "react";
import { ChevronDown, Lock } from "lucide-react";
import { Fin } from "./Juego";
import Tip from "./Tip";
import { COLOR } from "./Nomina";
import { AvisoOportunidad } from "./Oportunidad";
import { pesos } from "./SimuladorInversion";
import { TODAS } from "@/data/temario";
import {
  LECCIONES_POR_GIRO, PASO_MOVER, REALES, RECURSOS, SALDO_INICIAL, abierto, actualizarReales, esLibre, faltanParaGiro, flujoMes, interesDe, interesDeuda,
  mover, pasivo, patrimonio, precioVenta, quebro, rentaActivos, valorReales, venderActivo, venderReal,
} from "@/lib/juego";
import { leerPrecios } from "@/lib/precios";

export default function Portafolio({ juego, hechas, oportunidad, onGirar, onOportunidad }) {
  return (
    <div className="flex flex-col gap-4 pb-8">
      <h1 className="text-[24px] font-[800] tracking-[-0.03em] leading-none">Tu portafolio</h1>
      <Tip id="portafolio3" titulo="Dinero ficticio para practicar">Cada pregunta bien a la primera es un día trabajado. Con 10 llega tu quincena y decides qué hacer con lo que sobra. Toca un renglón para mover dinero cuando quieras.</Tip>
      {juego.e && <MiDinero juego={juego} hechas={hechas} oportunidad={oportunidad} onGirar={onGirar} onOportunidad={onOportunidad} />}
    </div>
  );
}

function MiDinero({ juego, hechas, oportunidad, onGirar, onOportunidad }) {
  const { e, cambiar } = juego;
  const [abierta, setAbierta] = useState(null); // solo una fila abierta a la vez
  const reales = e.reales || [];
  // Lo comprado con precio real se actualiza al entrar.
  const ids = reales.map((a) => a.id).join();
  useEffect(() => {
    if (!ids) return;
    let vivo = true;
    leerPrecios(ids.split(",")).then((p) => vivo && cambiar((x) => actualizarReales(x, Object.fromEntries(Object.entries(p).map(([k, v]) => [k, v.precio])))));
    return () => { vivo = false; };
  }, [ids, cambiar]);

  if (quebro(e)) return <Fin e={e} triste onClick={juego.reiniciar} />;
  if (esLibre(e) && !e.festejado) return <Fin e={e} onClick={() => cambiar((x) => ({ ...x, festejado: true }))} />;

  const valorActivos = e.activos.reduce((s, a) => s + a.valor - a.debe, 0);
  // Se ve lo que ya se abrió (o lo que ya tienes) y solo el siguiente candado.
  const filas = RECURSOS.filter((r) => abierto(r.id, hechas) || e[r.id] > 0);
  const cerradas = RECURSOS.filter((r) => !filas.includes(r));
  const siguiente = cerradas[0] && TODAS.find((l) => l.id === cerradas[0].leccion);
  const partes = [["efectivo", e.efectivo], ...filas.map((r) => [r.id, e[r.id]]), ["activos", Math.max(0, valorActivos + valorReales(e))]].filter(([, v]) => v > 0);
  const pct = Math.max(0, Math.min(100, Math.round((pasivo(e) / e.gastos) * 100)));

  return (
    <>
      <section>
        <p className="text-[40px] font-[800] tabular-nums tracking-[-0.03em] leading-none">{pesos(patrimonio(e))}</p>
        <div className="flex gap-[2px] h-3 mt-4 rounded-full overflow-hidden" aria-hidden="true">
          {partes.map(([id, v]) => <div key={id} className="min-w-[4px] transition-all duration-500" style={{ flexGrow: v, flexBasis: 0, background: COLOR[id] }} />)}
        </div>
      </section>

      {oportunidad && <AvisoOportunidad onClick={onOportunidad} />}
      {e.bonos > 0 ? (
        <button onClick={onGirar} className="min-h-14 rounded-chip bg-accent text-black text-[16px] font-[800] active:scale-[0.98] transition-transform">
          {e.bonos === 1 ? "Tienes un giro: usarlo" : `Tienes ${e.bonos} giros: usar uno`}
        </button>
      ) : <Avance e={e} diario={TODAS.every((l) => hechas.has(l.id))} />}

      <section className="rounded-card bg-surface border border-border px-4 py-1 divide-y divide-border">
        <Fila color={COLOR.efectivo} nombre="Efectivo" valor={pesos(e.efectivo)} />
        {filas.map((r) => {
          const on = abierta === r.id;
          return (
            <div key={r.id}>
              <button onClick={() => setAbierta(on ? null : r.id)} aria-expanded={on} className="w-full text-left"><Fila color={COLOR[r.id]} nombre={r.nombre} valor={e[r.id] > 0 ? pesos(e[r.id]) : "Agregar"} flecha={on} /></button>
              {on && (
                <div className="pb-3.5 fade-in">
                  <p className="text-[13px] text-muted mb-2.5">{r.nota}{r.tasa > 0 && e[r.id] > 0 && `. Te da ${pesos(interesDe(e, r))} al mes`}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <Boton disabled={e[r.id] <= 0} onClick={() => cambiar((x) => mover(x, r.id, -PASO_MOVER))}>Sacar {pesos(PASO_MOVER)}</Boton>
                    <Boton disabled={e.efectivo <= 0} onClick={() => cambiar((x) => mover(x, r.id, PASO_MOVER))}>Meter {pesos(PASO_MOVER)}</Boton>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {reales.map((a) => {
          const on = abierta === a.id;
          const gana = a.valor - a.costo;
          return (
            <div key={a.id}>
              <button onClick={() => setAbierta(on ? null : a.id)} aria-expanded={on} className="w-full text-left"><Fila color={COLOR.activos} nombre={REALES.find((r) => r.id === a.id)?.nombre ?? a.id} valor={pesos(a.valor)} flecha={on} /></button>
              {on && (
                <div className="pb-3.5 fade-in">
                  <p className="text-[13px] text-muted mb-2.5">Con precio real. Pusiste {pesos(a.costo)}{gana === 0 ? " y vale lo mismo" : gana > 0 ? `: ganas ${pesos(gana)}` : `: pierdes ${pesos(-gana)}`}</p>
                  <Boton onClick={() => { setAbierta(null); cambiar((x) => venderReal(x, a.id)); }}>Vender todo</Boton>
                </div>
              )}
            </div>
          );
        })}
        {e.activos.map((a, i) => {
          const on = abierta === `a${i}`;
          return (
            <div key={`a${i}`}>
              <button onClick={() => setAbierta(on ? null : `a${i}`)} aria-expanded={on} className="w-full text-left"><Fila color={COLOR.activos} nombre={a.nombre} valor={pesos(a.valor - a.debe)} flecha={on} /></button>
              {on && (
                <div className="pb-3.5 fade-in">
                  <p className="text-[13px] text-muted mb-2.5">Te da {pesos(a.flujo)} al mes{a.debe > 0 && `. Al banco le debes ${pesos(a.debe)}`}</p>
                  <Boton onClick={() => { setAbierta(null); cambiar((x) => venderActivo(x, i)); }}>Vender con prisa: {pesos(precioVenta(a))}</Boton>
                </div>
              )}
            </div>
          );
        })}
        {e.deuda > 0 && (
          <div className="flex items-center gap-3 min-h-14 py-2">
            <p className="flex-1 text-[14px] font-semibold">Debes {pesos(e.deuda)}<span className="block text-[12px] text-muted font-normal">Te cuesta {pesos(interesDeuda(e))} al mes</span></p>
            <Boton disabled={e.efectivo <= 0} onClick={() => cambiar((x) => mover(x, "deuda"))}>Pagar</Boton>
          </div>
        )}
        {siguiente && (
          <div className="flex items-center gap-3 min-h-14 py-2 text-muted">
            <Lock size={14} className="shrink-0" />
            <p className="text-[13px] leading-snug"><b className="text-white">{cerradas[0].nombre}</b> se abre con la lección “{siguiente.titulo}”</p>
          </div>
        )}
      </section>

      <details className="group rounded-card bg-surface border border-border px-4">
        <summary className="list-none cursor-pointer py-3.5">
          <div className="flex justify-between items-center text-[14px] font-semibold"><span>Tu meta: vivir de tus inversiones</span><span className="flex items-center gap-1 tabular-nums">{pct}%<ChevronDown size={16} className="text-muted transition-transform group-open:rotate-180" /></span></div>
          <div className="h-2 rounded-full bg-bg overflow-hidden mt-2.5" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Avance a la meta">
            <div className="h-full bg-accent transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
        </summary>
        <div className="pb-4 flex flex-col gap-1.5 text-[13px]">
          <p className="text-muted mb-1">La logras cuando lo que dan tus inversiones paga tus gastos.</p>
          {[["Sueldo al mes", e.sueldo], ["Dan tus inversiones", pasivo(e)], ["Gastos", -e.gastos], ["Intereses de tu deuda", -interesDeuda(e)]].filter(([, v]) => v).map(([n, v]) => (
            <p key={n} className="flex justify-between"><span>{n}</span><b className="tabular-nums">{pesos(v)}</b></p>
          ))}
          <button onClick={() => window.confirm(`¿Empezar de nuevo con ${pesos(SALDO_INICIAL)}? Se borra tu portafolio.`) && juego.reiniciar()} className="min-h-11 mt-2 text-muted font-semibold">Empezar de nuevo</button>
        </div>
      </details>
      <p className="text-center text-[12px] text-muted">Dinero ficticio. Rendimientos de ejemplo.</p>
    </>
  );
}

function Avance({ e, diario }) {
  const faltan = faltanParaGiro(e);
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1.5" aria-hidden="true">
        {Array.from({ length: LECCIONES_POR_GIRO }, (_, i) => <span key={i} className={`w-3 h-3 rounded-full ${i < LECCIONES_POR_GIRO - faltan ? "bg-accent" : "bg-surface border border-border"}`} />)}
      </div>
      <p className="text-[13px] text-muted">3 {diario ? "días que entres" : "lecciones sin fallar"} = 1 giro. Te {faltan === 1 ? "falta 1" : `faltan ${faltan}`}</p>
    </div>
  );
}

function Fila({ color, nombre, valor, flecha }) {
  return (
    <span className="flex items-center gap-3 min-h-14">
      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
      <span className="flex-1 text-[15px] font-semibold">{nombre}</span>
      <span className={`text-[15px] tabular-nums ${valor === "Agregar" ? "text-muted" : "font-bold"}`}>{valor}</span>
      {flecha !== undefined && <ChevronDown size={16} className={`text-muted transition-transform ${flecha ? "rotate-180" : ""}`} />}
    </span>
  );
}

const Boton = (p) => <button {...p} className="min-h-11 px-4 rounded-chip bg-bg border border-border text-[13px] font-bold active:scale-[0.98] transition-transform disabled:opacity-35" />;
