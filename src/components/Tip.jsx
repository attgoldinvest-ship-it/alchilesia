"use client";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

// Explicación corta que sale la primera vez en cada pantalla, hasta que la cierras.
export default function Tip({ id, titulo, children }) {
  const [ver, setVer] = useState(false);
  const clave = `cc_tip_${id}`;
  useEffect(() => {
    try { setVer(!localStorage.getItem(clave)); } catch {}
  }, [clave]);
  if (!ver) return null;
  function cerrar() {
    setVer(false);
    try { localStorage.setItem(clave, "1"); } catch {}
  }
  return (
    <div className="flex items-start gap-1 rounded-card bg-accent/10 border border-accent/30 pl-4 pr-1 py-1">
      <div className="flex-1 py-2.5">
        <p className="text-[14px] font-bold">{titulo}</p>
        <p className="text-[13px] text-white/85 leading-relaxed mt-0.5">{children}</p>
      </div>
      <button onClick={cerrar} aria-label="Cerrar explicación" className="w-11 h-11 shrink-0 flex items-center justify-center text-muted"><X size={16} /></button>
    </div>
  );
}
