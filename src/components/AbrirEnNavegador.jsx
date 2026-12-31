"use client";
import { useState } from "react";
import { ExternalLink, Copy, Check } from "lucide-react";
import { sistema } from "@/lib/dispositivo";

// Sale cuando el enlace se abrió dentro de WhatsApp, Instagram, Facebook, etc.
export default function AbrirEnNavegador({ onSeguir }) {
  const [copiado, setCopiado] = useState(false);
  const android = sistema() === "android";
  const url = window.location.origin;
  async function copiar() {
    try { await navigator.clipboard.writeText(url); setCopiado(true); } catch { window.prompt("Copia este enlace:", url); }
  }
  return (
    <div className="fixed inset-0 z-50 bg-bg overflow-y-auto">
      <div className="min-h-full max-w-[400px] mx-auto px-6 py-10 flex flex-col justify-center gap-6">
        <img src="/icon-192.png" alt="" className="w-20 h-20" />
        <div>
          <h1 className="text-[28px] font-[800] leading-tight tracking-[-0.03em]">Ábrela en {android ? "Chrome" : "Safari"}</h1>
          <p className="text-[16px] text-muted leading-relaxed mt-2">Estás viendo NiroAcademy dentro de otra app. Desde aquí no se puede instalar ni entrar con Google.</p>
        </div>
        {android ? (
          <a href={`intent://${window.location.host}/#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(url)};end`} className="w-full min-h-12 rounded-chip bg-accent text-black font-bold flex items-center justify-center gap-2"><ExternalLink size={18} />Abrir en Chrome</a>
        ) : (
          <ol className="flex flex-col gap-3 text-[16px] leading-relaxed list-decimal pl-5">
            <li>Toca los tres puntos o el ícono de compartir.</li>
            <li>Elige “Abrir en Safari” o “Abrir en el navegador”.</li>
          </ol>
        )}
        <button onClick={copiar} className="w-full min-h-12 rounded-chip bg-surface border-2 border-border font-bold flex items-center justify-center gap-2">{copiado ? <Check size={18} /> : <Copy size={18} />}{copiado ? "Copiado. Pégalo en tu navegador" : "¿No funcionó? Copia el enlace"}</button>
        <button onClick={onSeguir} className="min-h-11 text-[14px] text-muted font-semibold">Seguir aquí de todos modos</button>
      </div>
    </div>
  );
}
