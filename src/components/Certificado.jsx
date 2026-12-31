"use client";
import { useEffect, useMemo, useState } from "react";
import { Medal, Trophy, X } from "lucide-react";
import { BLOQUES } from "@/data/temario";

const COLORES_CONFETI = ["#FF6B2D", "#FFC24B", "#16D97C", "#7C5CFF", "#1CC6C6"];

const DATOS = {
  ...Object.fromEntries(Object.values(BLOQUES).map((b) => [b.id, { titulo: b.nombre, sub: "NiroAcademy", desc: `Aprobó el examen de este tema. Sabe ${b.logro}.`, Icono: Medal }])),
  curso: { titulo: "Curso completo", sub: "NiroAcademy", desc: `Aprobó los ${Object.keys(BLOQUES).length} exámenes: finanzas, inversión, seguros y retiro, estafas, cripto, divisas y riesgo.`, Icono: Trophy },
  // Los que se ganaron antes de que hubiera exámenes.
  bloque1: { titulo: "Inversión tradicional", sub: "NiroAcademy", desc: "Completó todas las lecciones de este tema.", Icono: Medal },
  cursoviejo: { titulo: "Curso completo", sub: "NiroAcademy, primera edición", desc: "Completó todas las lecciones de inversión tradicional y cripto.", Icono: Trophy },
};

// Folio determinista por usuario+tipo (no cambia cada vez que se abre).
function folio(userId, tipo) {
  const base = (userId || "tu") + "-" + tipo;
  let h = 0;
  for (let i = 0; i < base.length; i++) h = (h * 31 + base.charCodeAt(i)) >>> 0;
  return "CC-" + ((h % 900000) + 100000);
}

export default function Certificado({ tipo, userId, nombre, onCerrar }) {
  const esVistaPrevia = tipo.startsWith("preview:"); // todavía no lo gana
  const d = DATOS[tipo.replace("preview:", "")] || DATOS.curso;
  const [confeti, setConfeti] = useState([]);

  useEffect(() => {
    if (esVistaPrevia) return;
    const piezas = Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      dx: (Math.random() * 2 - 1) * 120,
      rot: Math.random() * 720 - 360,
      dur: 1.6 + Math.random(),
      delay: Math.random() * 0.3,
      color: COLORES_CONFETI[i % COLORES_CONFETI.length],
    }));
    setConfeti(piezas);
    const t = setTimeout(() => setConfeti([]), 3000);
    return () => clearTimeout(t);
  }, [esVistaPrevia]);

  const fecha = useMemo(
    () => new Date().toLocaleDateString("es-MX", { day: "2-digit", month: "short", year: "numeric" }),
    []
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-5">
      {confeti.map((c) => (
        <div
          key={c.id}
          className="fixed top-[-5%] w-2 h-2 rounded-sm pointer-events-none"
          style={{
            left: `${c.left}%`,
            background: c.color,
            "--dx": `${c.dx}px`,
            "--rot": `${c.rot}deg`,
            animation: `confCae ${c.dur}s cubic-bezier(.3,.6,.4,1) both`,
            animationDelay: `${c.delay}s`,
          }}
        />
      ))}

      <div className="relative w-full max-w-[400px] rounded-card bg-surface border-2 border-accent/40 px-7 py-9 flex flex-col items-center text-center gap-4">
        <button onClick={onCerrar} aria-label="Cerrar" className="absolute top-2 right-2 w-11 h-11 flex items-center justify-center text-muted transition-transform active:scale-90">
          <X size={18} />
        </button>

        <div className="w-16 h-16 rounded-full bg-accent/15 border-2 border-accent flex items-center justify-center">
          <d.Icono size={28} className="text-accent" />
        </div>

        {esVistaPrevia && (
          <span className="text-[13px] font-bold text-muted">Así se verá cuando lo ganes</span>
        )}
        <h1 className="text-[24px] font-[800] leading-tight">{d.titulo}</h1>
        <p className="text-[13px] text-accent font-semibold">{d.sub}</p>
        <p className="text-[15px] text-white/85 leading-relaxed">{d.desc}</p>

        <div className="w-full h-px bg-border my-1" />

        <div className="w-full flex items-center justify-between text-left">
          <div>
            <p className="text-[13px] text-muted">Otorgado a</p>
            <p className="font-bold text-[14px]">{nombre || "Tú"}</p>
          </div>
          <div className="text-right">
            <p className="text-[13px] text-muted">Fecha</p>
            <p className="font-bold text-[14px]">{fecha}</p>
          </div>
        </div>
        {!esVistaPrevia && <p className="text-[13px] text-muted tabular-nums">Folio {folio(userId, tipo)}</p>}

        <button
          onClick={onCerrar}
          className="w-full py-3 rounded-chip bg-accent text-black font-bold mt-2 transition-transform active:scale-[0.98]"
        >
          {esVistaPrevia ? "Cerrar" : "¡Genial!"}
        </button>
      </div>
    </div>
  );
}
