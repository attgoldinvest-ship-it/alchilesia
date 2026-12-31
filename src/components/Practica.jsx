"use client";
import { useEffect, useRef, useState } from "react";
import { partirPorTerminos } from "@/data/glosario";
import { Bell, BriefcaseBusiness, Heart, HeartCrack, Medal, RotateCcw } from "lucide-react";
import Ejercicio from "./ejercicios/Ejercicio";
import SinCorazones from "./SinCorazones";
import Mascota from "./Mascota";
import { RuletaEnLeccion, RuletaResultado } from "./RuletaAvance";
import VidasPanel, { Corazones } from "./Vidas";
import { borrarAvance, guardarAvance, leerAvance } from "@/lib/avance";
import SimuladorInversion, { SIMULADOR_EN } from "./SimuladorInversion";
import { TEORIA, PREGUNTAS } from "@/data/contenido";
import { DIAS_QUINCENA, LECCIONES_POR_GIRO } from "@/lib/juego";
import { NOMBRE_VUELTA, PARA_APROBAR, leCosto } from "@/lib/vueltas";
import { TODAS } from "@/data/temario";
import { barajar, mezclarOpciones } from "@/lib/preguntas";
import { sumarXp, ajustarCorazones, registrarActividad, recuperarCorazon } from "@/lib/progreso";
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
// modo: "nueva" (teoría y preguntas, con vidas) · "vuelta" (preguntas nuevas, sin perder vidas)
//       "repaso" (la misma otra vez) · "examen" (10 preguntas, una oportunidad cada una)
// guardar(resultado) escribe el avance y responde si se pudo.
export default function Practica({ leccion, modo = "nueva", vuelta = null, preguntas = null, guardar, dias = null, userId, vanRuleta = null, meta = null, corazones = 3, corazonPerdidoEn = null, onCerrar, onTerminada, onRepasar }) {
  const teoria = TEORIA[leccion.id];
  // Se revuelve cada vez que se abre la lección (Practica se monta de nuevo
  // en cada intento) — así reintentar después de fallar no repite el mismo
  // orden, se siente distinto/más difícil de memorizar cada vez.
  // Cola: si fallas, la pregunta vuelve al final con las opciones en otro orden.
  // La vida se pierde solo al fallar la MISMA pregunta por segunda vez.
  // Si se salió a la mitad, sigue donde se quedó (con sus fallos: salirse no los borra).
  const repaso = modo !== "nueva"; // no cuesta vidas ni se guarda a medias
  const examen = modo === "examen";
  const [banco] = useState(() => preguntas ?? PREGUNTAS[leccion.id] ?? []);
  const total = banco.length;
  const [previo] = useState(() => (repaso ? null : leerAvance(userId, leccion.id, total)));
  const [cola, setCola] = useState(() => (previo?.faltan ?? barajar(banco.map((_, i) => ({ i, fallos: 0 })))).map((f) => ({ ...f, p: mezclarOpciones(banco[f.i]) })));
  // La teoría se muestra SIEMPRE que exista, incluso en repaso — repasar es
  // justo para reforzar el concepto, no solo repetir preguntas de memoria.
  // Lo único que cambia en repaso es que no cuesta corazones ni da XP.
  const [fase, setFase] = useState(teoria && modo !== "vuelta" && previo?.fase !== "practica" ? "teoria" : "practica");
  const [idx, setIdx] = useState(0);
  const tarjetas = tarjetasDe(teoria, leccion.id);
  const [paso, setPaso] = useState(() => Math.min(previo?.paso ?? 0, Math.max(0, tarjetas.length - 1)));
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
  const [correctas, setCorrectas] = useState(() => total - cola.length);
  const [errores, setErrores] = useState(previo?.errores ?? 0); // preguntas que no salieron a la primera
  const falladas = useRef([]); // de qué lección era cada pregunta fallada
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
  const [verVidas, setVerVidas] = useState(false);

  useEffect(() => {
    if (repaso || fase === "resultado") return;
    const faltan = cola.slice(idx).map(({ i, fallos }) => ({ i, fallos }));
    if (faltan.length && (paso || fase === "practica")) guardarAvance(userId, leccion.id, { total, fase, paso, errores, faltan });
  }, [repaso, fase, cola, idx, paso, errores, userId, leccion.id, total]);
  // Se ofrece al terminar la lección. El permiso del celular solo sale si toca el botón.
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

  const otraVez = (x) => ({ i: x.i, p: mezclarOpciones(x.p), fallos: x.fallos + 1 });
  async function continuar(ok) {
    const actual = cola[idx];
    if (!ok && actual.fallos === 0) falladas.current.push(banco[actual.i].leccionId ?? leccion.id);
    if (examen) {
      // Una sola oportunidad por pregunta.
      if (ok) setCorrectas((c) => c + 1);
      else setErrores((n) => n + 1);
      if (idx + 1 < cola.length) setIdx((i) => i + 1);
      else await terminar();
      return;
    }
    if (!ok) {
      if (actual.fallos === 0) setErrores((n) => n + 1);
      else if (!repaso && userId) {
        // Se usa el valor que confirma el servidor, nunca nuestra propia resta.
        const real = await ajustarCorazones(userId, -1);
        const restantes = real ? real.corazones : Math.max(0, corazonesLocal - 1);
        setCorazonesLocal(restantes);
        if (real?.corazon_perdido_en) setCorazonPerdidoEnLocal(real.corazon_perdido_en);
        if (restantes <= 0) {
          // La pregunta fallada se queda pendiente para cuando vuelva.
          setCola((c) => [...c, otraVez(actual)]);
          setIdx((i) => i + 1);
          setSinCorazones(true);
          return;
        }
      }
      setCola((c) => [...c, otraVez(actual)]);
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
    const fallos = falladas.current.length + (previo?.errores ?? 0);
    // Sin internet no se da por hecha: se avisa y se puede intentar otra vez.
    if (userId && !(await guardar({ errores: fallos, total, falladas: falladas.current }))) {
      setGuardando(false);
      setNoGuardo(true);
      return;
    }
    if (userId && (modo === "nueva" || modo === "vuelta" || (examen && total - fallos >= PARA_APROBAR))) {
      if (modo === "nueva") borrarAvance(userId, leccion.id);
      await sumarXp(userId, xpDe(fallos));
    }
    if (userId && !repaso) await registrarActividad(userId);
    else if (userId && !examen) {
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
  const xpDe = (fallos) => (examen ? 30 : fallos === 0 ? 15 : 10);
  const aprobado = !examen || total - errores >= PARA_APROBAR;
  const cuenta = modo !== "repaso" && aprobado; // suma días, XP y giros
  function irA(n) { setPalabra(null); setPaso(n); }

  const pct = total ? Math.round(((examen ? idx : correctas) / total) * 100) : 0;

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
          {!repaso && fase !== "resultado" && (
            <button onClick={() => setVerVidas(true)} aria-label={`Te quedan ${corazonesLocal} de 3 vidas. Ver cómo funcionan`} className="min-h-11 shrink-0 flex items-center"><Corazones vidas={corazonesLocal} /></button>
          )}
          {repaso && <span className="text-[13px] font-bold text-muted shrink-0">{examen ? `Examen · ${Math.min(idx + 1, total)} de ${total}` : modo === "vuelta" ? `Vuelta ${vuelta} de 3 · ${NOMBRE_VUELTA[vuelta]}` : "Repaso, sin perder vidas"}</span>}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6 max-w-[480px] w-full mx-auto">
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
              {paso + 1 < tarjetas.length ? "Siguiente" : !total ? "Cerrar" : correctas || idx ? "Volver a las preguntas" : "Empezar práctica"}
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
            {(modo === "nueva" || modo === "vuelta") && vanRuleta !== null && <RuletaEnLeccion van={vanRuleta} perfecta={errores === 0} />}
            {previo?.fase === "practica" && idx === 0 && !cola[0].fallos && <p className="text-[15px] font-bold text-accent mb-3">Seguimos donde te quedaste</p>}
            {cola[idx].fallos > 0 && <p className="text-[15px] font-bold text-[#FF6B81] mb-3 flex items-center gap-2"><Heart size={18} fill="currentColor" className="shrink-0" />{repaso ? "Otra oportunidad" : "Esta ya la fallaste. Si fallas otra vez, pierdes 1 vida."}</p>}
            <Ejercicio
              key={idx}
              pregunta={cola[idx].p}
              onContinuar={continuar}
              nota={examen ? "Esta no suma. Sigue: necesitas 8 bien." : cola[idx].fallos === 0 || repaso
                ? <><Heart size={18} fill="currentColor" className="shrink-0" />No pierdes vida. Te la preguntamos otra vez al final.</>
                : <><HeartCrack size={18} className="shrink-0" />Pierdes 1 vida. {corazonesLocal <= 1 ? "Era la última." : `Te ${corazonesLocal === 2 ? "queda 1" : `quedan ${corazonesLocal - 1}`}.`}</>}
            />
            {teoria && !examen && <button onClick={() => { setPaso(0); setFase("teoria"); }} className="w-full min-h-11 mt-4 text-[14px] font-semibold text-muted">Leer la lección otra vez</button>}
          </>
        )}

        {fase === "resultado" && (
          <div className="flex flex-col items-center text-center gap-4 pt-4">
            {examen && aprobado ? <Medal size={72} className="text-accent" /> : <Mascota mood={aprobado ? "feliz" : "triste"} size={90} />}
            <h1 className="text-[24px] font-[800] leading-tight">{examen ? (aprobado ? "¡Aprobaste el examen!" : "Casi. Lo intentas otra vez") : modo === "vuelta" ? (vuelta === 3 ? "¡Tema dominado!" : "¡Segunda vuelta lista!") : repaso ? "Repaso completado" : errores === 0 ? "¡Lección perfecta!" : "¡Lección completada!"}</h1>
            <p className="text-muted text-[15px]">
              {examen ? `${total - errores} de ${total} bien` : errores === 0 ? "Todas a la primera" : `${total - errores} de ${total} a la primera`}
              {cuenta && ` · +${xpDe(errores)} XP`}
            </p>
            {cuenta && dias !== null && <Dias antes={dias} suma={total - errores} />}
            {leCosto({ modo, leccion, errores, falladas: falladas.current }) && <p className="w-full rounded-chip bg-surface border-2 border-[#FFC24B] px-4 py-3 text-left text-[15px] leading-snug flex items-center gap-3"><RotateCcw size={20} className="shrink-0 text-[#FFC24B]" />Esta te costó. La marcamos en tu camino para que la repitas.</p>}
            {examen && !aprobado && (
              <div className="w-full rounded-card bg-surface border-2 border-[#FFC24B] px-5 py-4 text-left">
                <p className="text-[15px] font-bold flex items-center gap-2"><RotateCcw size={18} className="text-[#FFC24B] shrink-0" />Necesitas {PARA_APROBAR}. Repite estas y vuelve:</p>
                <ul className="mt-2 flex flex-col gap-1.5 text-[15px] leading-snug">{[...new Set(falladas.current)].map((id) => <li key={id}>{TODAS.find((l) => l.id === id)?.titulo}</li>)}</ul>
              </div>
            )}
            {meta && !repaso && <p className="text-[15px] font-bold text-accent">Te acerca a tu meta: {meta.toLowerCase()}</p>}
            {recuperada && <p className="text-[15px] font-bold text-[#FF6B81]">Recuperaste una vida. Tienes {corazonesLocal} de 3.</p>}
            {(modo === "nueva" || modo === "vuelta") && vanRuleta !== null && <RuletaResultado van={vanRuleta} perfecta={errores === 0} />}
            {teoria?.haz && modo !== "vuelta" && !examen && (
              <div className="w-full rounded-card bg-accent/10 border border-accent/30 px-5 py-4 text-left">
                <p className="text-[14px] font-bold text-accent">Hazlo hoy</p>
                <p className="text-[16px] leading-relaxed mt-1">{conNegritas(teoria.haz)}</p>
              </div>
            )}
            {avisoNotif && (
              <div className="w-full rounded-card bg-surface border border-border px-5 py-4 text-left flex items-center gap-3">
                <Bell size={22} className="text-accent shrink-0" />
                <p className="flex-1 text-[15px] leading-snug">¿Te recordamos tu lección de mañana?</p>
                <button onClick={activarNotifsDesdeQuiz} disabled={pidiendoNotif} className="shrink-0 min-h-11 px-4 rounded-chip bg-white text-black text-[14px] font-bold disabled:opacity-50">{pidiendoNotif ? "…" : "Sí, avísame"}</button>
              </div>
            )}
            <button
              onClick={() => onTerminada({ correctas: total - errores, total, cuenta, corazones: corazonesLocal, corazonPerdidoEn: corazonPerdidoEnLocal })}
              className="w-full py-3.5 rounded-chip font-bold mt-4 bg-accent text-black"
            >
              {cuenta && vanRuleta === LECCIONES_POR_GIRO - 1 && errores === 0 ? "Girar la ruleta" : "Continuar"}
            </button>
          </div>
        )}

        {guardando && <p className="text-center text-muted text-sm mt-4">Guardando…</p>}
      </div>

      {verVidas && !sinCorazones && <VidasPanel vidas={corazonesLocal} corazonPerdidoEn={corazonPerdidoEnLocal} onCerrar={() => setVerVidas(false)} />}
      {sinCorazones && <SinCorazones corazonPerdidoEn={corazonPerdidoEnLocal} onCerrar={cerrar} onRepasar={onRepasar && (() => onRepasar({ corazones: corazonesLocal, corazonPerdidoEn: corazonPerdidoEnLocal }))} />}
    </div>
  );
}

// Cada pregunta bien a la primera es un día trabajado.
function Dias({ antes, suma }) {
  const junta = antes + suma, llega = junta >= DIAS_QUINCENA;
  const van = llega ? DIAS_QUINCENA : junta;
  return (
    <div className="w-full rounded-card bg-surface border border-border px-5 py-4 text-left">
      <p className="text-[16px] font-bold flex items-center gap-2"><BriefcaseBusiness size={20} className="text-accent shrink-0" />{suma === 0 ? "Esta vez no sumaste días" : `+${suma} ${suma === 1 ? "día trabajado" : "días trabajados"}`}</p>
      <div className="grid grid-cols-10 gap-1 mt-3" aria-hidden="true">
        {Array.from({ length: DIAS_QUINCENA }, (_, i) => <span key={i} className={`h-2.5 rounded-full ${i >= van ? "bg-bg" : i >= antes ? "bg-accent" : "bg-accent/45"}`} />)}
      </div>
      <p className="text-[14px] text-muted mt-2.5 leading-snug">{llega ? <b className="text-white">¡Te llegó tu quincena!</b> : `${junta} de ${DIAS_QUINCENA} para tu quincena. Cada pregunta bien a la primera es 1 día.`}</p>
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
