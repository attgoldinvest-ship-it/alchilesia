"use client";
import { useEffect, useRef, useState } from "react";

// Precios reales de Kraken (canal público, sin clave) y compras con dinero FICTICIO.
// Aquí nunca se envía una orden: solo se leen precios. La partida vive en este dispositivo.
const WS = "wss://ws.kraken.com/v2";
const CLAVE = "cc_envivo_v2";
const INICIO = 1000;
const MONTO = 100;
const ACTIVOS = [
  { id: "BTC/USD", nombre: "Bitcoin", nota: "Moneda digital" },
  { id: "ETH/USD", nombre: "Ethereum", nota: "Moneda digital" },
  { id: "PAXG/USD", nombre: "Oro", nota: "Una onza" },
  { id: "SPYx/USD", nombre: "S&P 500", nota: "500 empresas de EE. UU." },
  { id: "NVDAx/USD", nombre: "NVIDIA", nota: "Una sola empresa" },
];

const usd = (n) => (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const nueva = () => ({ efectivo: INICIO, pos: {} });

function usePrecios() {
  const [precios, setPrecios] = useState({});
  const [conectado, setConectado] = useState(false);
  useEffect(() => {
    let ws, reintento, latido, vivo = true, espera = 1000;
    function conectar() {
      if (!vivo || document.hidden) return;
      const s = new WebSocket(WS);
      ws = s;
      s.onopen = () => {
        s.send(JSON.stringify({ method: "subscribe", params: { channel: "ticker", symbol: ACTIVOS.map((a) => a.id) } }));
        clearInterval(latido);
        latido = setInterval(() => s.readyState === 1 && s.send('{"method":"ping"}'), 30000);
      };
      s.onmessage = (ev) => {
        let m;
        try { m = JSON.parse(ev.data); } catch { return; }
        if (m.channel !== "ticker" || !Array.isArray(m.data)) return;
        const nuevos = {};
        for (const { symbol, last, change_pct: dia } of m.data) if (last > 0) nuevos[symbol] = { p: last, dia: Number.isFinite(dia) ? dia : null };
        espera = 1000;
        setConectado(true);
        setPrecios((x) => ({ ...x, ...nuevos }));
      };
      s.onclose = () => {
        if (ws !== s) return;
        clearInterval(latido);
        setConectado(false);
        if (vivo && !document.hidden) { reintento = setTimeout(conectar, espera); espera = Math.min(espera * 2, 30000); }
      };
    }
    function cerrar() {
      clearTimeout(reintento);
      clearInterval(latido);
      const s = ws;
      ws = null;
      s?.close();
      setConectado(false);
    }
    // En segundo plano se desconecta: no gasta datos ni batería.
    const visible = () => { cerrar(); if (!document.hidden) conectar(); };
    document.addEventListener("visibilitychange", visible);
    conectar();
    return () => { vivo = false; document.removeEventListener("visibilitychange", visible); cerrar(); };
  }, []);
  return { precios, conectado };
}

export default function EnVivo() {
  const { precios, conectado } = usePrecios();
  const [c, setC] = useState(nueva);
  const listo = useRef(false);

  useEffect(() => {
    try {
      const g = JSON.parse(localStorage.getItem(CLAVE));
      if (g && Number.isFinite(g.efectivo) && g.pos) setC(g);
    } catch {}
    listo.current = true;
  }, []);

  function guardar(n) {
    if (!listo.current) return;
    setC(n);
    try { localStorage.setItem(CLAVE, JSON.stringify(n)); } catch {}
  }
  function comprar(id) {
    const p = precios[id]?.p;
    const m = Math.min(MONTO, c.efectivo);
    if (!conectado || !p || m <= 0) return;
    const a = c.pos[id] || { u: 0, costo: 0 };
    guardar({ efectivo: c.efectivo - m, pos: { ...c.pos, [id]: { u: a.u + m / p, costo: a.costo + m } } });
  }
  function vender(id) {
    const p = precios[id]?.p;
    if (!conectado || !p || !c.pos[id]) return;
    const { [id]: a, ...resto } = c.pos;
    guardar({ efectivo: c.efectivo + a.u * p, pos: resto });
  }

  const tenidos = Object.entries(c.pos);
  const faltaPrecio = tenidos.some(([id]) => !precios[id]);
  const total = c.efectivo + tenidos.reduce((s, [id, a]) => s + a.u * (precios[id]?.p ?? 0), 0);

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-card bg-surface border border-border px-5 py-4">
        <p className="text-[12px] text-muted flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${conectado ? "bg-[#4ADE80]" : "bg-muted"}`} />
          {conectado ? "Precios reales, en vivo" : "Conectando con el mercado…"}
        </p>
        <p className="text-[28px] font-[800] tabular-nums leading-tight mt-1">{faltaPrecio ? "…" : usd(total)}</p>
        <p className="text-[13px] text-muted">
          {faltaPrecio ? "Esperando precios" : total - INICIO === 0 ? "Empiezas con $1,000 dólares ficticios" : `${total >= INICIO ? "Vas ganando" : "Vas perdiendo"} ${usd(Math.abs(total - INICIO))}`} · Efectivo {usd(c.efectivo)}
        </p>
      </div>

      {ACTIVOS.map(({ id, nombre, nota }) => {
        const x = precios[id];
        const a = c.pos[id];
        const g = a && x ? a.u * x.p - a.costo : null;
        return (
          <div key={id} className="rounded-card bg-surface border border-border px-4 py-4 flex flex-col gap-3">
            <div className="flex justify-between gap-3">
              <div><p className="text-[15px] font-bold">{nombre}</p><p className="text-[12px] text-muted">{nota}</p></div>
              <div className="text-right">
                <p className="text-[16px] font-[800] tabular-nums">{x ? usd(x.p) : "…"}</p>
                {x?.dia != null && <p className="text-[12px] text-muted tabular-nums">{x.dia >= 0 ? "▲ subió" : "▼ bajó"} {Math.abs(x.dia).toFixed(2)}% en 24 h</p>}
              </div>
            </div>
            {g !== null && <p className="text-[13px]">Pusiste {usd(a.costo)} y hoy vale <b>{usd(a.u * x.p)}</b>: {g >= 0 ? "ganas" : "pierdes"} {usd(Math.abs(g))}</p>}
            <div className="flex gap-2">
              <button onClick={() => comprar(id)} disabled={!conectado || !x || c.efectivo < 0.01} className="flex-1 min-h-11 rounded-chip bg-bg border-2 border-border text-[13px] font-bold disabled:opacity-40">Comprar {usd(Math.min(MONTO, c.efectivo < 0.01 ? MONTO : c.efectivo)).replace(".00", "")}</button>
              {a && <button onClick={() => vender(id)} disabled={!conectado || !x} className="flex-1 min-h-11 rounded-chip bg-bg border-2 border-border text-[13px] font-bold disabled:opacity-40">Vender todo</button>}
            </div>
          </div>
        );
      })}

      <p className="text-[12px] text-muted leading-relaxed">
        Es práctica: no compras nada de verdad. Los precios están en dólares y vienen de Kraken. El oro y la bolsa se leen de fichas digitales que siguen su precio, así que pueden variar un poco del oficial. No incluye comisiones ni es una recomendación.
      </p>
      <button onClick={() => window.confirm("¿Volver a empezar con $1,000 ficticios?") && guardar(nueva())} className="min-h-11 text-[13px] text-muted font-semibold">Empezar de nuevo</button>
    </div>
  );
}
