"use client";
import { useEffect, useState } from "react";
import { partirPorTerminos } from "@/data/glosario";
import { Bell, X } from "lucide-react";
import Ejercicio from "./ejercicios/Ejercicio";
import SinCorazones from "./SinCorazones";
import Mascota from "./Mascota";
import SimuladorInversion, { SIMULADOR_EN } from "./SimuladorInversion";
import { TEORIA, PREGUNTAS } from "@/data/contenido";
import { barajar, mezclarOpciones } from "@/lib/preguntas";
import { guardarProgreso, sumarXp, ajustarCorazones, registrarActividad, recuperarCorazon } from "@/lib/progreso";
import { soportaPush, notificacionesActivas, activarNotificaciones } from "@/lib/push";

// Convierte **negrita** a <strong> real, sin HTML crudo — seguro porque el
// contenido es nuestro (contenido/produccion-*.js), no texto de usuarios.
// Con `marcar`, las palabras del diccionario se pueden tocar.
function conNegritas(texto, marcar) {
  if (!texto) return texto;
  const partes = texto.split(/(\*\*[^*]+\*\*)/g);
  return partes.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? <strong key={i}>{marcar ? marcar(p.slice(2, -2)) : p.slice(2, -2)}</strong> : marcar ? <span key={i}>{marcar(p)}</span> : p
  );
}

// Lecciones con preguntas que se apoyan en el contexto: ahí no se esconde.
const CONTEXTO_VISIBLE = new Set(["tm_u3l3", "tm_u7l4", "tm_u9l2", "tm_u9l3", "tm_u15l1"]);

// Una idea por pantalla. Los dos párrafos se juntan solo si son cortos.
function tarjetasDe(t, id) {
  if (!t) return [];
  const parrafos = t.texto.filter(Boolean);
  const juntos = parrafos.join(" ").split(/\s+/).length <= 45;
  return [
    ...(juntos ? [{ textos: parrafos }] : parrafos.map((p) => ({ textos: [p] }))),
    t.ejemplo && { etiqueta: "Ejemplo", color: "#4CC9F0", textos: [t.ejemplo] },
    SIMULADOR_EN[id] && { tipo: "simulador" },
    t.error && { etiqueta: "Ojo, error común", color: "#FF6B81", textos: [t.error] },
    { tipo: "dato" },
  ].filter(Boolean);
}

// Pantalla completa de lección: teoría → preguntas (los 10 estilos) → resultado.
// Reemplaza el "márcalo completo al tocar el nodo" de la demo anterior —
// esto ya guarda en Supabase de verdad (progreso, xp, corazones).
export default function Practica({ leccion, userId, repaso = false, corazones = 3, corazonPerdidoEn = null, onCerrar, onTerminada, onRepasar }) {
  const teoria = TEORIA[leccion.id];
  // Se revuelve cada vez que se abre la lección (Practica se monta de nuevo
  // en cada intento) — así reintentar después de fallar no repite el mismo
  // orden, se siente distinto/más difícil de memorizar cada vez.
  // Cola: si fallas, la pregunta vuelve al final con las opciones en otro orden.
  // La vida se pierde solo al fallar la MISMA pregunta por segunda vez.
  const [cola, setCola] = useState(() => barajar(PREGUNTAS[leccion.id] || []).map((p) => ({ p: mezclarOpciones(p), fallos: 0 })));
  const [total] = useState(cola.length);
  // La teoría se muestra SIEMPRE que exista, incluso en repaso — repasar es
  // justo para reforzar el concepto, no solo repetir preguntas de memoria.
  // Lo único que cambia en repaso es que no cuesta corazones ni da XP.
  const [fase, setFase] = useState(teoria ? "teoria" : "practica");
  const [idx, setIdx] = useState(0);
  const tarjetas = tarjetasDe(teoria, leccion.id);
  const [paso, setPaso] = useState(0);
  const [saberMas, setSaberMas] = useState(false);
  const tarjeta = tarjetas[paso];
  const [palabra, setPalabra] = useState(null); // definición abierta
  const [noGuardo, setNoGuardo] = useState(false);
  const vistos = new Set(); // cada palabra se marca una sola vez por tarjeta
  const marcar = (t) =>
    partirPorTerminos(t, vistos).map((p, i) =>
      p.termino ? (
        <button key={i} onClick={() => setPalabra(palabra?.palabra === p.termino.palabra ? null : p.termino)} aria-expanded={palabra?.palabra === p.termino.palabra} className="inline text-left font-[inherit] underline decoration-dotted decoration-accent decoration-2 underline-offset-4">{p.texto}</button>
      ) : p.texto
    );
  const [correctas, setCorrectas] = useState(0);
  const [errores, setErrores] = useState(0); // preguntas que no salieron a la primera
  const [recuperada, setRecuperada] = useState(false);
  const [guardando, setGuardando] = useState(false);
  // Corazones en vivo durante la sesión — el perfil global tarda un poco en
  // refrescarse desde Supabase, así que se sigue el conteo local para poder
  // frenar de inmediato al llegar a 0, sin esperar ese round-trip.
  const [corazonesLocal, setCorazonesLocal] = useState(corazones);
  // Igual que hace la RPC ajustar_corazones en el servidor: el reloj de
  // recarga arranca en la PRIMERA vida perdida desde el máximo, no en cada
  // pérdida — si esta lección es la que causa esa primera pérdida (entró
  // con 3 llenos), se marca aquí mismo para que el contador ya tenga de
  // dónde partir sin esperar a refrescar el perfil completo.
  const [corazonPerdidoEnLocal, setCorazonPerdidoEnLocal] = useState(corazonPerdidoEn);
  const [sinCorazones, setSinCorazones] = useState(false);
  // Aviso de notificaciones — a propósito solo en la pantalla de teoría de
  // un quiz real (no repaso), que es cuando el usuario está más
  // comprometido con la sesión. Nunca se dispara el permiso nativo solo;
  // requiere el toque del usuario en "Activar", como exigen los
  // navegadores para no auto-rechazar el prompt.
  const [avisoNotif, setAvisoNotif] = useState(false);
  const [pidiendoNotif, setPidiendoNotif] = useState(false);

  useEffect(() => {
    if (repaso || !userId || !soportaPush()) return;
    let activo = true;
    notificacionesActivas().then((si) => {
      if (activo && !si) setAvisoNotif(true);
    });
    return () => { activo = false; };
  }, [repaso, userId]);

  async function activarNotifsDesdeQuiz() {
    if (pidiendoNotif) return;
    setPidiendoNotif(true);
    const r = await activarNotificaciones(userId);
    setPidiendoNotif(false);
    if (r.ok) setAvisoNotif(false);
  }

  async function continuar(ok) {
    const actual = cola[idx];
    if (!ok) {
      if (actual.fallos === 0) setErrores((n) => n + 1);
      else if (!repaso && userId) {
        // Se usa el valor que confirma el servidor, nunca nuestra propia resta.
        const real = await ajustarCorazones(userId, -1);
        const restantes = real ? real.corazones : Math.max(0, corazonesLocal - 1);
        setCorazonesLocal(restantes);
        if (real?.corazon_perdido_en) setCorazonPerdidoEnLocal(real.corazon_perdido_en);
        if (restantes <= 0) { setSinCorazones(true); return; }
      }
      setCola((c) => [...c, { p: mezclarOpciones(actual.p), fallos: actual.fallos + 1 }]);
      setIdx((i) => i + 1);
      return;
    }
    setCorrectas((c) => c + 1);
    if (idx + 1 < cola.length) { setIdx((i) => i + 1); return; }

    await terminar();
  }

  // Ya acertó todas: la lección queda completa.
  async function terminar() {
    setNoGuardo(false);
    setGuardando(true);
    if (userId && !repaso) {
      // Sin internet no se da por hecha: se avisa y se puede intentar otra vez.
      if (!(await guardarProgreso(userId, leccion.id, { correctas: total, total }))) {
        setGuardando(false);
        setNoGuardo(true);
        return;
      }
      await sumarXp(userId, errores === 0 ? 15 : 10);
      await registrarActividad(userId);
    } else if (userId) {
      await registrarActividad(userId); // repasar también cuida la racha
      const real = corazonesLocal < 3 ? await recuperarCorazon(userId) : null;
      if (real && real.corazones > corazonesLocal) {
        setCorazonesLocal(real.corazones);
        setCorazonPerdidoEnLocal(real.corazon_perdido_en);
        setRecuperada(true);
      }
    }
    setGuardando(false);
    setFase("resultado");
  }
  function irA(n) { setPalabra(null); setPaso(n); }

  const pct = total ? Math.round((correctas / total) * 100) : 0;

  // Manda el conteo real que YA conocemos aquí (se actualizó al instante en
  // cada respuesta) para que el header se actualice de inmediato al cerrar,
  // sin esperar un round-trip a Supabase — antes se veía el número viejo un
  // instante hasta que esa segunda consulta regresaba.
  function cerrar() {
    onCerrar({ corazones: corazonesLocal, corazonPerdidoEn: corazonPerdidoEnLocal });
  }

  return (
    <div className="fixed inset-0 z-50 bg-bg flex flex-col">
      <div className="px-4 border-b border-border shrink-0" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
        <div className="h-14 max-w-[480px] mx-auto flex items-center gap-3">
          <button onClick={cerrar} aria-label="Salir de la lección" className="w-11 h-11 -ml-3 shrink-0 text-muted text-xl leading-none">✕</button>
          {fase !== "resultado" && (
            <div className="flex-1 h-2 rounded-full bg-surface overflow-hidden">
              <div className="h-full bg-accent transition-all" style={{ width: `${fase === "teoria" ? Math.round(((paso + 1) / tarjetas.length) * 100) : pct}%` }} />
            </div>
          )}
          {repaso && <span className="text-[13px] font-bold text-muted shrink-0">Repaso, sin perder vidas</span>}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6 max-w-[480px] w-full mx-auto">
        {avisoNotif && fase === "teoria" && paso === 0 && (
          <div className="flex items-center gap-3 rounded-card bg-surface border border-accent/30 px-4 py-3.5 mb-4">
            <div className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
              <Bell size={14} className="text-accent" />
            </div>
            <p className="flex-1 text-[14px] text-white/90 leading-snug">
              ¿Te avisamos antes de perder tu racha?
            </p>
            <button
              onClick={activarNotifsDesdeQuiz}
              disabled={pidiendoNotif}
              className="shrink-0 px-3 min-h-11 rounded-chip bg-accent text-black text-[13px] font-bold transition-transform active:scale-95 disabled:opacity-50"
            >
              {pidiendoNotif ? "…" : "Activar"}
            </button>
            <button onClick={() => setAvisoNotif(false)} aria-label="Ahora no" className="shrink-0 w-11 h-11 -mr-3 flex items-center justify-center text-muted">
              <X size={14} />
            </button>
          </div>
        )}

        {fase === "teoria" && teoria && (
          <div className="flex flex-col gap-4">
            <h1 className="text-[26px] font-[800] leading-tight mb-1">{teoria.titulo}</h1>

            <div key={paso} className="fade-in min-h-[210px] flex flex-col justify-center gap-4">
              {tarjeta.tipo === "dato" ? (
                <>
                  <TarjetaTeoria etiqueta="Dato clave" texto={teoria.dato} marcar={marcar} acento />
                  {teoria.contexto && (CONTEXTO_VISIBLE.has(leccion.id) || saberMas ? (
                    <ParrafoEtiquetado etiqueta="Contexto" color="#9A9AA0" texto={teoria.contexto} />
                  ) : (
                    <button onClick={() => setSaberMas(true)} className="self-start min-h-11 text-[14px] font-semibold text-muted">Saber más</button>
                  ))}
                </>
              ) : tarjeta.tipo === "simulador" ? (
                <SimuladorInversion {...SIMULADOR_EN[leccion.id]} />
              ) : (
                <>
                  {tarjeta.etiqueta && <p className="text-[14px] font-bold" style={{ color: tarjeta.color }}>{tarjeta.etiqueta}</p>}
                  {tarjeta.textos.map((t) => <p key={t} className="text-[19px] text-white leading-[1.6]">{conNegritas(t, marcar)}</p>)}
                </>
              )}
              {palabra && (
                <div role="status" className="fade-in rounded-chip bg-surface border-l-4 border-accent px-4 py-3 text-[15px] leading-relaxed"><b>{palabra.palabra}:</b> {palabra.definicion}</div>
              )}
            </div>

            <button
              onClick={() => (paso + 1 < tarjetas.length ? irA(paso + 1) : setFase("practica"))}
              className="w-full py-3.5 rounded-chip bg-accent text-black font-bold mt-2"
            >
              {paso + 1 < tarjetas.length ? "Siguiente" : total ? "Empezar práctica" : "Cerrar"}
            </button>
            {paso > 0 && <button onClick={() => irA(paso - 1)} className="min-h-11 text-[14px] font-semibold text-muted">Atrás</button>}
          </div>
        )}

        {noGuardo && (
          <div className="flex flex-col items-center text-center gap-4 pt-16">
            <h1 className="text-[24px] font-[800] leading-tight">Terminaste, pero no se guardó</h1>
            <p className="text-[16px] text-muted leading-relaxed">Revisa tu internet y toca el botón. Tus respuestas siguen aquí.</p>
            <button onClick={terminar} className="w-full min-h-12 rounded-chip bg-accent text-black font-bold">Guardar otra vez</button>
          </div>
        )}

        {fase === "practica" && !guardando && !noGuardo && cola[idx] && (
          <>
            {cola[idx].fallos > 0 && <p className="text-[13px] font-bold text-accent mb-3">Otra oportunidad</p>}
            <Ejercicio
              key={idx}
              pregunta={cola[idx].p}
              onContinuar={continuar}
              nota={cola[idx].fallos === 0 || repaso ? "No pierdes vida. Te la pregunto otra vez al final." : "Segunda vez: pierdes una vida."}
            />
          </>
        )}

        {fase === "resultado" && (
          <div className="flex flex-col items-center text-center gap-4 pt-16">
            <Mascota mood="feliz" size={100} />
            <h1 className="text-[24px] font-[800]">{repaso ? "Repaso completado" : errores === 0 ? "¡Lección perfecta!" : "¡Lección completada!"}</h1>
            <p className="text-muted text-[15px]">
              {errores === 0 ? "Todas a la primera" : `${total - errores} de ${total} a la primera`}
              {!repaso && ` · +${errores === 0 ? 15 : 10} XP`}
            </p>
            {recuperada && <p className="text-[15px] font-bold text-[#FF6B81]">Recuperaste una vida. Tienes {corazonesLocal} de 3.</p>}
            {teoria?.haz && (
              <div className="w-full rounded-card bg-accent/10 border border-accent/30 px-5 py-4 text-left">
                <p className="text-[14px] font-bold text-accent">Hazlo hoy</p>
                <p className="text-[16px] leading-relaxed mt-1">{conNegritas(teoria.haz)}</p>
              </div>
            )}
            <button
              onClick={() => onTerminada({ correctas: total - errores, total, corazones: corazonesLocal, corazonPerdidoEn: corazonPerdidoEnLocal })}
              className="w-full py-3.5 rounded-chip font-bold mt-4 bg-accent text-black"
            >
              Continuar
            </button>
          </div>
        )}

        {guardando && <p className="text-center text-muted text-sm mt-4">Guardando…</p>}
      </div>

      {sinCorazones && <SinCorazones corazonPerdidoEn={corazonPerdidoEnLocal} onCerrar={cerrar} onRepasar={onRepasar && (() => onRepasar({ corazones: corazonesLocal, corazonPerdidoEn: corazonPerdidoEnLocal }))} />}
    </div>
  );
}

// Texto corrido con una etiqueta chica en línea — no es una caja, solo un
// color de acento al inicio del párrafo para que se distinga sin pesar
// visualmente. Ejemplo se ve azul, error rojo tenue, contexto gris neutro.
function ParrafoEtiquetado({ etiqueta, color, texto }) {
  return (
    <p className="text-[16px] text-white leading-[1.7]">
      <span className="font-bold" style={{ color }}>{etiqueta}: </span>
      {conNegritas(texto)}
    </p>
  );
}

function TarjetaTeoria({ etiqueta, texto, marcar, acento = false }) {
  return (
    <div
      className={`rounded-card px-5 py-4 border ${
        acento ? "bg-accent/[0.06] border-accent/30" : "bg-surface border-border"
      }`}
    >
      <b
        className={`block text-[14px] font-bold mb-1.5 ${
          acento ? "text-accent" : "text-muted"
        }`}
      >
        {etiqueta}
      </b>
      <span className="text-[17px] text-white leading-relaxed">{conNegritas(texto, marcar)}</span>
    </div>
  );
}
