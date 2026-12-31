"use client";
import { useEffect, useRef, useState } from "react";
import Mcq from "./Mcq";
import DosCartas from "./DosCartas";
import Fill from "./Fill";
import Case from "./Case";
import Slider from "./Slider";
import Multi from "./Multi";
import Order from "./Order";
import Match from "./Match";
import Classify from "./Classify";

const ETIQUETAS = {
  mcq: "Elige la respuesta correcta",
  tf: "Verdadero o falso",
  fill: "Completa el espacio",
  case: "Caso práctico",
  slider: "Calcula más o menos",
  multi: "Marca todas las correctas",
  order: "Ordena los pasos",
  match: "Relaciona cada pareja",
  classify: "Clasifica cada afirmación",
  duelo: "Elige la opción correcta",
  versus: "Elige la opción correcta",
};

const COMO = {
  fill: "Toca la palabra que falta.",
  slider: "Mueve el punto hasta tu respuesta y toca Comprobar. No tiene que ser exacta.",
  multi: "Puede haber más de una. Márcalas y toca Confirmar.",
  order: "Usa las flechas para subir o bajar cada paso. El primero va arriba.",
  match: "Toca una de la izquierda y luego su pareja de la derecha.",
  classify: "Toca A o B en cada frase.",
};

const COMPONENTES = {
  mcq: Mcq,
  tf: DosCartas,
  duelo: DosCartas,
  versus: DosCartas,
  fill: Fill,
  case: Case,
  slider: Slider,
  multi: Multi,
  order: Order,
  match: Match,
  classify: Classify,
};

// Dispatcher de los 10 estilos de ejercicio + pie de retroalimentación
// (mismo patrón que resolver()/lecPie en curso-inversiones.html, en React).
// `nota`: qué pasa si fallas (vuelve al final, o cuesta una vida).
export default function Ejercicio({ pregunta, onContinuar, onRespondido, nota }) {
  const enviado = useRef(false); // dos toques en "Continuar" cuentan como uno
  const [ok, setOk] = useState(null); // null = sin responder, true/false = resultado

  // Que la explicación y el botón se vean sin tener que bajar.
  const boton = useRef(null);
  useEffect(() => {
    if (ok === null) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    boton.current?.scrollIntoView({ block: "end", behavior: quieto ? "auto" : "smooth" });
  }, [ok]);

  const Comp = COMPONENTES[pregunta.tipo] || Mcq;
  const mostrarQ = pregunta.tipo !== "fill"; // fill ya muestra la frase con el hueco

  function resolver(resultado) {
    if (ok !== null) return;
    setOk(resultado);
    onRespondido?.(resultado);
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <div className="text-[14px] font-bold text-accent mb-2">
          {ETIQUETAS[pregunta.tipo] || ""}
        </div>
        {pregunta.ctx && <p className="text-[15px] leading-relaxed text-muted mb-2">{pregunta.ctx}</p>}
        {mostrarQ && <h2 className="text-[19px] font-bold leading-snug">{pregunta.q}</h2>}
        {COMO[pregunta.tipo] && ok === null && <p className="text-[14px] text-muted leading-relaxed mt-1.5">{COMO[pregunta.tipo]}</p>}
      </div>

      <Comp pregunta={pregunta} onResuelto={resolver} />

      {ok !== null && (
        <div
          role="status"
          className={`rounded-card border-2 px-5 py-4 flex items-start gap-3 ${
            ok ? "bg-[#4ADE80]/10 border-[#4ADE80]" : "bg-[#FF3B5C]/10 border-[#FF3B5C]"
          }`}
        >
          <span className="text-xl leading-none">{ok ? "✓" : "✕"}</span>
          <div>
            <b className="block text-[14px] mb-1">{ok ? "¡Correcto!" : "No es esa"}</b>
            <p className="text-[14px] text-white/85 leading-relaxed">{pregunta.expl}</p>
            {!ok && nota && <p className="text-[15px] font-bold mt-2.5 flex items-start gap-2">{nota}</p>}
          </div>
        </div>
      )}

      {ok !== null && (
        <button
          ref={boton}
          onClick={() => { if (enviado.current) return; enviado.current = true; onContinuar(ok); }}
          className={`w-full py-3.5 scroll-mb-6 rounded-chip font-bold ${ok ? "bg-[#4ADE80] text-black" : "bg-[#FF3B5C] text-white"}`}
        >
          Continuar
        </button>
      )}
    </div>
  );
}
