"use client";
import { useState } from "react";
import { SUPUESTOS, proyectar } from "@/lib/simulador";

// Lecciones que muestran el simulador, con valores que siguen su propio ejemplo.
export const SIMULADOR_EN = {
  tm_u1l1: { inicial: 10000, mensual: 0, anios: 10 },
  tm_u2l2: { inicial: 0, mensual: 1000, anios: 30 },
  tm_u3l1: { inicial: 30000, mensual: 0, anios: 1 },
  tm_u3l2: { inicial: 5000, mensual: 500, anios: 10 },
  tm_u4l3: { inicial: 0, mensual: 2000, anios: 10 },
};

export const pesos = (n) => (n < 0 ? "-$" : "$") + Math.abs(Math.round(n)).toLocaleString("es-MX");

const OPCIONES = [
  { id: "efectivo", nombre: "Bajo el colchón", color: "#9A9AA0" },
  { id: "cetes", nombre: "CETES", color: "#3498BE" },
  { id: "fondo", nombre: "Fondo de muchas empresas", color: "#E85A1E" },
];

export default function SimuladorInversion({ inicial = 10000, mensual = 500, anios = 10 }) {
  const [ini, setIni] = useState(inicial);
  const [men, setMen] = useState(mensual);
  const [an, setAn] = useState(anios);
  const [caida, setCaida] = useState(false);

  const filas = OPCIONES.map((o) => ({
    ...o,
    ...proyectar({ inicial: ini, mensual: men, anios: an, tasa: SUPUESTOS[o.id], caidaFinal: caida && o.id === "fondo" ? 0.3 : 0 }),
  }));
  const max = Math.max(...filas.map((f) => f.real), 1);
  const puesto = ini + men * 12 * an;

  return (
    <section className="rounded-card bg-surface border border-border px-5 py-5 flex flex-col gap-5" aria-label="Simulador de inversión">
      <div>
        <span className="text-[11px] font-bold tracking-[0.14em] text-accent uppercase">Pruébalo tú</span>
        <h2 className="text-[18px] font-[800] leading-tight mt-1">¿Dónde rinde más tu dinero?</h2>
      </div>

      <div className="flex flex-col gap-3">
        <Control etiqueta="Empiezo con" valor={pesos(ini)} min={0} max={100000} step={1000} v={ini} set={setIni} />
        <Control etiqueta="Agrego cada mes" valor={pesos(men)} min={0} max={5000} step={100} v={men} set={setMen} />
        <Control etiqueta="Lo dejo" valor={`${an} ${an === 1 ? "año" : "años"}`} min={1} max={40} step={1} v={an} set={setAn} />
      </div>

      <div className="flex flex-col gap-3.5" aria-live="polite">
        <p className="text-[13px] text-muted leading-relaxed">
          Pones <b className="text-white">{pesos(puesto)}</b> de tu bolsa. Esto compraría, <b className="text-white">en pesos de hoy</b>:
        </p>
        {filas.map((f) => (
          <div key={f.id}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[13px] font-semibold">{f.nombre}</span>
              <span className="text-[16px] font-[800] tabular-nums">{pesos(f.real)}</span>
            </div>
            <div className="h-3 mt-1.5">
              <div className="h-full rounded-r-[4px] transition-all duration-300 motion-reduce:transition-none" style={{ width: `${Math.max(1, (f.real / max) * 100)}%`, background: f.color }} />
            </div>
            <p className="text-[12px] text-muted mt-1">En tu cuenta verías {pesos(f.total)}</p>
          </div>
        ))}
      </div>

      <label className="flex items-center gap-3 min-h-11 text-[13px] cursor-pointer">
        <input type="checkbox" checked={caida} onChange={(e) => setCaida(e.target.checked)} className="w-5 h-5 accent-[#FF6B2D] shrink-0" />
        ¿Y si la bolsa cae 30% justo al final?
      </label>

      <p className="text-[12px] text-muted leading-relaxed">
        Es un ejemplo, no una promesa. Suponemos por año: CETES {SUPUESTOS.cetes}%, fondo {SUPUESTOS.fondo}%, inflación {SUPUESTOS.inflacion}%, sin impuestos ni comisiones. En la vida real cambian.
      </p>
    </section>
  );
}

function Control({ etiqueta, valor, min, max, step, v, set }) {
  return (
    <label className="block">
      <span className="flex justify-between text-[13px]">
        <span className="text-muted">{etiqueta}</span>
        <b className="tabular-nums">{valor}</b>
      </span>
      <input type="range" min={min} max={max} step={step} value={v} aria-valuetext={valor} onChange={(e) => set(Number(e.target.value))} className="w-full h-8 accent-[#FF6B2D]" />
    </label>
  );
}
