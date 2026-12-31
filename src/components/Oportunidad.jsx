"use client";
import { useEffect, useRef, useState } from "react";
import { Lightbulb, TrendingDown, TrendingUp } from "lucide-react";
import { Carta } from "./Juego";
import { pesos } from "./SimuladorInversion";
import { REALES, oportunidadAbierta, ponerReal, realesPara, resolverReal, sacarOportunidad } from "@/lib/juego";
import { leerPrecios } from "@/lib/precios";

const PROB_REAL = 0.4; // las demás son casos escritos
const COMPRA = 5000;

// Botón que avisa que llegó una. `corto` = va al lado de la ruleta.
export function AvisoOportunidad({ onClick, corto }) {
  return (
    <button onClick={onClick} className="w-full min-h-12 px-4 rounded-chip bg-white text-black text-[14px] font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
      <Lightbulb size={20} className="shrink-0" />{corto ? "Oportunidad" : "Te llegó una oportunidad"}
    </button>
  );
}

export default function Oportunidad({ juego, hechas, onCerrar, onRepasar }) {
  const { e, cambiar } = juego;
  const [fin, setFin] = useState(null); // resultado de una decisión con precio real
  const [lista, setLista] = useState(!!e.carta);

  // Se sortea al abrirla; si quedó una a medias, se vuelve a leer su precio. Sin conexión o si tarda, sale un caso escrito.
  useEffect(() => {
    if (lista) return;
    let vivo = true;
    (async () => {
      const posibles = realesPara(hechas);
      const r = e.real ? posibles.find((x) => x.id === e.real.id) : Math.random() < PROB_REAL ? posibles[Math.floor(Math.random() * posibles.length)] : null;
      const p = r && (await leerPrecios([r.id], 4000))[r.id];
      if (!vivo) return;
      cambiar((x) => { const y = { ...x, real: null }; return p ? ponerReal(y, { id: r.id, ...p }) : sacarOportunidad(y, hechas); });
      setLista(true);
    })();
    return () => { vivo = false; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const terminada = lista && !fin && !oportunidadAbierta(e);
  useEffect(() => { if (terminada) onCerrar(); }, [terminada]); // eslint-disable-line react-hooks/exhaustive-deps

  if (terminada) return null;
  if (e.carta) return <Carta juego={juego} hechas={hechas} onRepasar={onRepasar} />;
  if (!lista) return <Hoja titulo="Buscando tu oportunidad…" />;
  if (fin) return <Hoja titulo={fin.titulo}><p className="text-[15px] leading-relaxed">{fin.msg}</p><button onClick={() => setFin(null)} className="min-h-12 rounded-chip bg-accent text-black font-bold">Seguir</button></Hoja>;

  const { id, dia } = e.real;
  const { nombre, nota } = REALES.find((r) => r.id === id);
  const tengo = (e.reales || []).find((a) => a.id === id);
  const quieto = Math.abs(dia) < 0.3;
  const Icono = dia < 0 ? TrendingDown : TrendingUp;
  const monto = Math.min(COMPRA, e.efectivo);
  const decide = (accion, titulo, msg) => { setFin({ titulo, msg }); cambiar((x) => resolverReal(x, accion)); };
  return (
    <Hoja titulo={quieto ? `${nombre} casi no se movió hoy` : `${nombre} ${dia < 0 ? "bajó" : "subió"} ${Math.abs(dia).toFixed(1)}% en 24 horas`} arriba={<><Icono size={18} className="text-accent" />Precio real, ahora mismo</>}>
      <p className="text-[15px] leading-relaxed">{nota}. {tengo ? `Tienes ${pesos(tengo.valor)} aquí; pusiste ${pesos(tengo.costo)}.` : "¿Qué haces?"}</p>
      <p className="text-[13px] text-muted">Tienes {pesos(e.efectivo)} en efectivo</p>
      <div className="flex flex-col gap-2.5">
        <Opcion disabled={monto <= 0} onClick={() => decide({ comprar: COMPRA }, `Compraste ${pesos(monto)} de ${nombre}`, "Lo que pasó hoy no dice qué pasará mañana. Entra a tu portafolio otro día y verás cuánto vale, con el precio real.")}>Comprar {pesos(monto || COMPRA)}{tengo ? " más" : ""}</Opcion>
        {tengo && <Opcion onClick={() => decide({ vender: true }, "Vendiste", tengo.valor >= tengo.costo ? "Ya es ganancia de verdad: antes solo estaba en el papel." : "Ahora la pérdida ya es real. A veces conviene salir, pero no por el susto de un día.")}>Vender todo</Opcion>}
        <Opcion onClick={() => decide({}, tengo ? "Te quedaste como estabas" : "La dejaste pasar", tengo ? "No hacer nada también es una decisión. Un día no cambia un plan de años." : "Está bien. No tienes que comprar cada vez que algo se mueve.")}>{tengo ? "Quedarme como estoy" : "Dejarla pasar"}</Opcion>
      </div>
      <p className="text-[12px] text-muted">Es práctica: no compras nada de verdad. Precio de Kraken en dólares; no cuenta comisiones ni el cambio a pesos.</p>
    </Hoja>
  );
}

const Opcion = (p) => <button {...p} className="min-h-12 px-4 py-3 rounded-chip bg-bg border-2 border-border text-left text-[15px] font-semibold active:scale-[0.98] transition-transform disabled:opacity-45" />;

function Hoja({ titulo, arriba, children }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); }, [titulo]);
  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-end sm:items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="opo-titulo">
      <div ref={ref} tabIndex={-1} className="fade-in w-full max-w-[420px] max-h-full overflow-y-auto rounded-card bg-surface border-2 border-border px-5 py-6 flex flex-col gap-4 outline-none">
        {arriba && <p className="flex items-center gap-2 text-[13px] font-bold">{arriba}</p>}
        <h2 id="opo-titulo" className="text-[21px] font-[800] leading-tight">{titulo}</h2>
        {children}
      </div>
    </div>
  );
}
