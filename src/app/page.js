"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Medal, Play, RotateCcw } from "lucide-react";
import Tip from "@/components/Tip";
import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import Camino from "@/components/Camino";
import Practica from "@/components/Practica";
import Ranking from "@/components/Ranking";
import RuletaBonus from "@/components/Juego";
import { ElegirMeta, RenglonMeta } from "@/components/Meta";
import { metaDe } from "@/data/metas";
import Nomina from "@/components/Nomina";
import Oportunidad, { AvisoOportunidad } from "@/components/Oportunidad";
import Portafolio from "@/components/Portafolio";
import Perfil from "@/components/Perfil";
import Onboarding from "@/components/Onboarding";
import Certificado from "@/components/Certificado";
import Login from "@/components/Login";
import Bienvenida from "@/components/Bienvenida";
import NombreUsuario from "@/components/NombreUsuario";
import InstalarApp, { useCapturaInstallPrompt, yaVistoOInstalado } from "@/components/InstalarApp";
import SinCorazones from "@/components/SinCorazones";
import Cargando from "@/components/Cargando";
import Ayuda from "@/components/Ayuda";
import AbrirEnNavegador from "@/components/AbrirEnNavegador";
import MuerteSubita, { InvitacionMuerteSubita } from "@/components/MuerteSubita";
import { UNIDADES, TODAS, LECCIONES_CON_CONTENIDO, BLOQUES, siguienteDe } from "@/data/temario";
import { useSesion } from "@/lib/useSesion";
import { useJuego } from "@/lib/useJuego";
import { LECCIONES_POR_GIRO, faltanParaGiro, hayOportunidad, quincenaDelDia, patrimonio, quebro } from "@/lib/juego";
import { RuletaCamino } from "@/components/RuletaAvance";
import { bancoExamen, bancoVuelta, estadoExamen, filasDe, leerExtras, siguientePaso, NOMBRE_VUELTA, VUELTAS_TOTAL } from "@/lib/vueltas";
import { cargarProgreso, cargarPerfil, guardarProgreso, regenerarCorazones } from "@/lib/progreso";
import { registrarServiceWorker } from "@/lib/pwa";
import VidasPanel from "@/components/Vidas";
import { dentroDeOtraApp, esStandalone } from "@/lib/dispositivo";


// Vista previa (?preview=1) — deja explorar la app sin login real mientras
// Google OAuth sigue bloqueado. Datos de ejemplo, nunca toca Supabase.
// Quitar cuando el login real esté resuelto para todos.
const PERFIL_PREVIEW = {
  nombre: "Vista previa", xp: 340, racha: 5, corazones: 2,
  corazon_perdido_en: new Date(Date.now() - 10 * 60000).toISOString(),
  es_admin: false, // así se ve para un usuario normal — sin acceso a /admin
};
const USUARIO_PREVIEW = { id: "preview-demo", email: "tu@correo.com", user_metadata: {} };

export default function Home() {
  const router = useRouter();
  const [tab, setTab] = useState("aprender");
  const { usuario: usuarioReal, cargando, continuarConGoogle, registrarConCorreo, iniciarConCorreo, cerrarSesion } = useSesion();
  // esPreview SIEMPRE arranca en false (igual en servidor y cliente) — se
  // decide de verdad dentro de un useEffect, nunca leyendo `window` durante
  // el render, porque el servidor no tiene `window` y eso rompe la hidratación
  // (el HTML que manda el servidor tiene que ser idéntico al del primer
  // render del cliente, o React se queja y regenera todo el árbol).
  const [esPreview, setEsPreview] = useState(false);
  const [progreso, setProgreso] = useState(new Map());
  const [perfil, setPerfil] = useState(null);
  // perfil===null significa dos cosas distintas y hacía falta separarlas:
  // "todavía no terminó de cargar" vs "ya cargó y no hay nada" (ej. la
  // cuenta fue borrada desde el admin pero el navegador sigue con una
  // sesión vieja guardada) — sin este flag, el segundo caso se leía igual
  // que el primero y la pantalla de carga se quedaba esperando para
  // siempre. Bug real reportado.
  const [perfilCargado, setPerfilCargado] = useState(false);
  const [sinRed, setSinRed] = useState(false); // no se pudo leer la cuenta al entrar
  const [intento, setIntento] = useState(0);
  const [ayuda, setAyuda] = useState(null); // id de la pregunta con la que abre ("" = ninguna)
  const [editarPerfil, setEditarPerfil] = useState(false);
  const [verInstalar, setVerInstalar] = useState(false);
  const [aviso, setAviso] = useState("");
  const [otraApp, setOtraApp] = useState(false);
  const [entrada, setEntrada] = useState("login"); // sin sesión: "bienvenida" (primera vez) | "login" | "crear" | "entrar"
  const [verVidas, setVerVidas] = useState(false);
  const [ir, setIr] = useState(null); // a dónde manda la notificación: "leccion" | "juego"
  const [leccionAbierta, setLeccionAbierta] = useState(null);
  const [abierta, setAbierta] = useState({ modo: "nueva" }); // cómo se abrió: { modo, vuelta, bloque, preguntas, n }
  const [ganados, setGanados] = useState({}); // certificados de antes de los exámenes
  const [ruleta, setRuleta] = useState(null); // { leccionId } mientras la ruleta está en pantalla
  const [verMeta, setVerMeta] = useState(false);
  const [metaElegida, setMetaElegida] = useState(null); // se guarda en el portafolio en cuanto esté cargado
  const [verOportunidad, setVerOportunidad] = useState(false);
  const [onboardingOn, setOnboardingOn] = useState(false);
  const [instalarAppOn, setInstalarAppOn] = useState(false);
  const [certificado, setCertificado] = useState(null); // id del bloque | "curso" | "bloque1" y "cursoviejo" (los de antes) | "preview:…" | null
  const filasListas = useRef([]); // lo que se acaba de guardar, para pintarlo al cerrar
  const [mostrarSinCorazones, setMostrarSinCorazones] = useState(false);
  const [muerteSubitaInvite, setMuerteSubitaInvite] = useState(false);
  const [muerteSubitaOn, setMuerteSubitaOn] = useState(false);
  // Captura beforeinstallprompt lo antes posible — Chrome solo lo dispara
  // una vez por carga de página, así que hay que engancharlo desde el
  // arranque aunque la pantalla de instalar se muestre más adelante en
  // la secuencia (después del alias/onboarding, antes del Camino).
  const installPrompt = useCapturaInstallPrompt();

  useEffect(() => {
    registrarServiceWorker();
    try { setGanados({ bloque1: !!localStorage.getItem("cc_cert_bloque1"), curso: !!localStorage.getItem("cc_cert_curso") }); } catch {}
    setOtraApp(dentroDeOtraApp());
    try { if (!esStandalone() && !localStorage.getItem("cc_tuvo_cuenta")) setEntrada("bienvenida"); } catch {}
    // Se llega desde una notificación: con la app cerrada viene en la dirección,
    // con la app abierta lo avisa el service worker.
    const destino = new URLSearchParams(window.location.search).get("ir");
    if (destino) { setIr(destino); window.history.replaceState(null, "", "/"); }
    const oir = (e) => e.data?.ir && setIr(e.data.ir);
    navigator.serviceWorker?.addEventListener("message", oir);
    return () => navigator.serviceWorker?.removeEventListener("message", oir);
  }, []);

  useEffect(() => {
    if (!aviso) return;
    const id = setTimeout(() => setAviso(""), 3500);
    return () => clearTimeout(id);
  }, [aviso]);

  // Supabase manda un objeto nuevo cada vez que renueva la sesión: se depende
  // del id para no volver a cargar todo (y tapar la lección) al volver a la app.
  const usuarioId = usuarioReal?.id;
  const usuario = esPreview ? USUARIO_PREVIEW : usuarioReal;
  const juego = useJuego(usuario?.id);
  // Se calcula aquí arriba (antes de los early-return de carga) para poder
  // usarlo en la secuencia de pantallas de abajo — un hook no puede
  // depender de algo definido después de un return condicional.
  const necesitaNombre = usuario && perfil && perfil.nombre === "Estudiante";

  // undefined = no se pudo leer (sin internet): se conserva lo que ya había.
  // Antes eso se confundía con "la cuenta no existe" y cerraba la sesión.
  const ponerPerfil = useCallback((p) => { if (p !== undefined) { setPerfil(p); setSinRed(false); setPerfilCargado(true); } }, []);

  // Primer ingreso: nombre y foto → intro de tres pantallas → instalar → Camino.
  useEffect(() => {
    if (esPreview || !perfil || necesitaNombre || onboardingOn || instalarAppOn) return;
    if (!yaVistoOInstalado()) setInstalarAppOn(true);
  }, [esPreview, perfil, necesitaNombre, onboardingOn, instalarAppOn]);

  useEffect(() => {
    if (!usuarioReal) return;
    setPerfilCargado(false); // por si quedó en true de una sesión anterior
    setSinRed(false);
    try { localStorage.setItem("cc_tuvo_cuenta", "1"); } catch {}
    // Las dos hacen falta: sin el avance, el camino se vería vacío.
    Promise.all([cargarProgreso(usuarioReal.id), cargarPerfil(usuarioReal.id)]).then(([avance, p]) => {
      if (!avance || p === undefined) { setSinRed(true); return; }
      setProgreso(avance);
      setPerfil(p);
      setPerfilCargado(true);
    });
  }, [usuarioId, intento]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!sinRed) return;
    const otra = () => setIntento((n) => n + 1);
    window.addEventListener("online", otra);
    return () => window.removeEventListener("online", otra);
  }, [sinRed]);

  // La cuenta ya no existe de verdad (ej. un admin la borró) pero el
  // navegador todavía trae una sesión vieja guardada — cargarPerfil()
  // terminó, pero no encontró nada. En vez de quedarse trabado, se cierra
  // esa sesión fantasma y se manda de vuelta al login.
  useEffect(() => {
    if (!esPreview && usuarioReal && perfilCargado && perfil === null) {
      cerrarSesion();
    }
  }, [esPreview, usuarioReal, perfilCargado, perfil, cerrarSesion]);

  // Cuenta admin — no ve la app de estudiante (Camino/Ranking/Perfil), va
  // directo al panel. No aplica en vista previa (?preview=1), donde
  // PERFIL_PREVIEW.es_admin siempre es false a propósito.
  useEffect(() => {
    if (!esPreview && perfil?.es_admin) router.replace("/admin");
  }, [esPreview, perfil, router]);

  // Un solo efecto para las dos decisiones que dependen de la URL/localStorage
  // (nunca disponibles durante el render en el servidor) — todo secuencial,
  // así no hay forma de que una se dispare con el valor viejo de la otra.
  useEffect(() => {
    let enPreview = false;
    try {
      enPreview = new URLSearchParams(window.location.search).get("preview") === "1";
    } catch {}

    if (enPreview) {
      setEsPreview(true);
      setPerfil(PERFIL_PREVIEW);
      setProgreso(new Map(TODAS.slice(0, 8).map((l) => [l.id, { leccion_id: l.id, completada: true }])));
      return; // el onboarding es solo informativo, no aplica en vista previa
    }

    try {
      if (localStorage.getItem("cc_onboarding_pendiente")) setOnboardingOn(true); // cerró a medio ver
    } catch {}
  }, []);

  // Regenera corazones al entrar y cada 30s mientras la pestaña esté abierta.
  useEffect(() => {
    if (!usuarioReal || !perfilCargado) return;
    async function tick() {
      await regenerarCorazones(usuarioReal.id, 5);
      const p = await cargarPerfil(usuarioReal.id);
      ponerPerfil(p);
    }
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [usuarioId, perfilCargado, ponerPerfil]); // eslint-disable-line react-hooks/exhaustive-deps

  const completadas = useMemo(
    // Solo cuentan lecciones que siguen en el temario: quien terminó alguna que
    // ya se quitó no debe ver más del 100%.
    () => new Set(TODAS.filter((l) => progreso.get(l.id)?.completada).map((l) => l.id)),
    [progreso]
  );

  const extras = useMemo(() => leerExtras(progreso, completadas), [progreso, completadas]);
  // Hasta dónde llegó. Las lecciones que se agregan en medio del curso quedan
  // abiertas para quien ya pasó por ahí, sin regresarle su avance.
  const tope = useMemo(() => TODAS.reduce((m, l, i) => (completadas.has(l.id) ? i : m), -1), [completadas]);
  const siguienteGlobal = useMemo(() => siguienteDe(completadas), [completadas]);
  const paso = useMemo(() => siguientePaso(siguienteGlobal, completadas, extras), [siguienteGlobal, completadas, extras]);
  // Ruleta: cuántas perfectas lleva y en qué lección saldría si no falla.
  const juegoVivo = juego.visible && !quebro(juego.visible) ? juego.visible : null;
  const vanRuleta = juegoVivo ? LECCIONES_POR_GIRO - faltanParaGiro(juegoVivo) : null;
  // Llegan con el tiempo: se revisa en cada render (el sondeo de vidas repinta cada 30 s).
  const oportunidad = !!juegoVivo && hayOportunidad(juegoVivo, completadas);
  const meta = metaElegida ?? juego.e?.quiero ?? null;
  const { cambiar } = juego;
  const hayJuego = !!juego.e;
  useEffect(() => {
    if (metaElegida && hayJuego) cambiar((x) => (x.quiero === metaElegida ? x : { ...x, quiero: metaElegida }));
  }, [metaElegida, hayJuego, cambiar]);
  const leccionesMeta = useMemo(() => new Set(metaDe(meta)?.lecciones), [meta]);
  // Curso terminado: el tiempo sigue pasando, una quincena por cada día que entra.
  const cursoHecho = completadas.size > 0 && completadas.size === TODAS.length;
  useEffect(() => {
    if (!cursoHecho || !hayJuego) return;
    const revisar = () => !document.hidden && cambiar(quincenaDelDia);
    revisar();
    document.addEventListener("visibilitychange", revisar);
    return () => document.removeEventListener("visibilitychange", revisar);
  }, [cursoHecho, hayJuego, cambiar]);
  const leccionRuleta = useMemo(() => {
    if (vanRuleta === null || !siguienteGlobal) return null;
    const desde = TODAS.findIndex((l) => l.id === siguienteGlobal.id);
    return TODAS.slice(desde).filter((l) => !completadas.has(l.id))[LECCIONES_POR_GIRO - vanRuleta - 1]?.id ?? null;
  }, [vanRuleta, siguienteGlobal, completadas]);
  const saltadas = tope + 1 - completadas.size;

  const bloqueActual = BLOQUES[siguienteGlobal?.unidad?.bloque ?? 1];

  // Muerte Súbita — se invita una sola vez por cada múltiplo de 5 días de
  // racha (5, 10, 15…), nunca de más. Se guarda el último múltiplo ya
  // mostrado en localStorage para no repetir la invitación cada vez que
  // se abre la app con la misma racha.
  useEffect(() => {
    if (esPreview || !perfil?.racha || perfil.racha < 5) return;
    const multiplo = Math.floor(perfil.racha / 5) * 5;
    let ultimoMostrado = 0;
    try { ultimoMostrado = parseInt(localStorage.getItem("cc_muerte_subita_racha") || "0", 10); } catch {}
    if (multiplo > ultimoMostrado && completadas.size >= 3) {
      setMuerteSubitaInvite(true);
      try { localStorage.setItem("cc_muerte_subita_racha", String(multiplo)); } catch {}
    }
  }, [esPreview, perfil?.racha, completadas]);

  // useCallback con identidad estable — sin esto, Camino.jsx recibía una
  // función "nueva" en cada render del padre (ej. cada 30s por el sondeo
  // de corazones) y no había forma de saltarse el re-render de los
  // nodos aunque nada visible hubiera cambiado en ellos. Parte del arreglo
  // de los "lags" periódicos reportados.
  const estadoDe = useCallback(
    (leccion) => {
      if (completadas.has(leccion.id)) return "done";
      if (!LECCIONES_CON_CONTENIDO.has(leccion.id)) return "locked";
      if (siguienteGlobal && siguienteGlobal.id === leccion.id) return "active";
      return TODAS.findIndex((l) => l.id === leccion.id) < tope ? "default" : "locked";
    },
    [completadas, siguienteGlobal, tope]
  );

  const abrir = useCallback((leccion, como) => {
    setAbierta((a) => ({ ...como, n: (a.n || 0) + 1 }));
    setLeccionAbierta(leccion);
  }, []);
  const seleccionar = useCallback((leccion) => {
    if (estadoDe(leccion) === "locked") {
      setAviso(`Primero termina “${siguienteGlobal.titulo}”`);
      return;
    }
    const esRepaso = completadas.has(leccion.id);
    // Repasar una lección ya completada no cuesta corazones ni vuelve a sumar
    // XP, así que sigue disponible sin corazones — solo se bloquea abrir una
    // lección NUEVA (esa sí puede costar un corazón si fallas).
    if (!esRepaso && !esPreview && (perfil?.corazones ?? 3) <= 0) {
      setMostrarSinCorazones(true);
      return;
    }
    // Terminada: primero se repite si le costó; luego las vueltas 2 y 3; después, repaso normal.
    const vuelta = extras.vueltas[leccion.id] + 1;
    if (!esRepaso) abrir(leccion, { modo: "nueva" });
    else if (extras.repetir.has(leccion.id) || vuelta > VUELTAS_TOTAL) abrir(leccion, { modo: "repaso" });
    else abrir(leccion, { modo: "vuelta", vuelta, preguntas: bancoVuelta(leccion.id, vuelta, completadas, extras.repetir) });
  }, [estadoDe, completadas, esPreview, perfil, siguienteGlobal, extras, abrir]);

  const examenDe = useCallback((n) => estadoExamen(n, completadas, extras), [completadas, extras]);
  const abrirExamen = useCallback((n) => {
    const x = examenDe(n);
    if (x.estado === "done") setCertificado(BLOQUES[n].id);
    else if (x.repite) { setAviso(x.motivo); seleccionar(x.repite); }
    else if (x.estado === "locked") setAviso(x.motivo);
    else abrir({ id: `x:${BLOQUES[n].id}`, titulo: `Examen: ${BLOQUES[n].nombre}` }, { modo: "examen", bloque: n, preguntas: bancoExamen(n) });
  }, [examenDe, abrir, seleccionar]);
  // El botón grande: lección nueva, algo que repetir, un examen o la siguiente vuelta.
  const continuarPaso = () => (!paso ? repasarParaVida() : paso.tipo === "examen" ? abrirExamen(paso.bloque) : seleccionar(paso.leccion));

  // Desde la notificación se entra directo a la lección (o al portafolio).
  useEffect(() => {
    if (!ir || !perfilCargado || !perfil || necesitaNombre || onboardingOn || instalarAppOn) return;
    setIr(null);
    if (leccionAbierta || muerteSubitaOn) return; // no se interrumpe lo que está haciendo
    if (ir === "juego") setTab("juego");
    else if (siguienteGlobal) seleccionar(siguienteGlobal);
  }, [ir, perfilCargado, perfil, necesitaNombre, onboardingOn, instalarAppOn, leccionAbierta, muerteSubitaOn, siguienteGlobal, seleccionar]);

  // Aplica de inmediato el conteo de corazones que Practica.jsx YA conoce
  // (se actualizó en vivo con cada respuesta) — así el header cambia en el
  // mismo instante en que cierras, sin esperar el round-trip a Supabase que
  // antes dejaba ver el número viejo un momento (o hasta el siguiente poll
  // de 30s si no se volvía a tocar nada).
  function aplicarCorazonesOptimista(datos) {
    if (!datos) return;
    setPerfil((p) => (p ? { ...p, corazones: datos.corazones, corazon_perdido_en: datos.corazonPerdidoEn } : p));
  }

  // Cerrar a medias (la ✕, o "Entendido" del modal de sin corazones) SÍ
  // pudo haber costado un corazón real, aunque la lección no se completó.
  async function cerrarLeccion(datos) {
    aplicarCorazonesOptimista(datos);
    setLeccionAbierta(null);
    if (esPreview || !usuario) return;
    cargarPerfil(usuario.id).then(ponerPerfil); // en segundo plano, para todo lo demás (racha, xp…)
  }

  // Sin vidas: abre un repaso al azar de lo ya completado; al terminarlo vuelve una vida.
  function repasarParaVida(datos) {
    if (datos) aplicarCorazonesOptimista(datos);
    const hechas = TODAS.filter((l) => completadas.has(l.id) && LECCIONES_CON_CONTENIDO.has(l.id));
    if (!hechas.length) return;
    setMostrarSinCorazones(false);
    // De preferencia, algo que ya tenía pendiente de repetir.
    const primero = hechas.filter((l) => extras.repetir.has(l.id));
    const de = primero.length ? primero : hechas;
    abrir(de[Math.floor(Math.random() * de.length)], { modo: "repaso" });
  }

  // Muerte Súbita tiene sus propias 3 vidas; aquí solo se refresca el XP ganado.
  async function cerrarMuerteSubita() {
    setMuerteSubitaOn(false);
    if (esPreview || !usuario) return;
    cargarPerfil(usuario.id).then(ponerPerfil);
  }

  // Guarda el resultado de una lección, vuelta, repaso o examen. Responde si se pudo.
  async function guardarResultado(r) {
    const filas = filasDe({ ...r, modo: abierta.modo, vuelta: abierta.vuelta, bloque: abierta.bloque, leccion: leccionAbierta }, extras.repetir);
    if (filas.length && !esPreview && !(await guardarProgreso(usuario.id, filas))) return false;
    filasListas.current = filas;
    return true;
  }

  async function terminarLeccion(datos) {
    const idTerminada = leccionAbierta?.id, { modo, bloque } = abierta;
    const filas = filasListas.current;
    filasListas.current = [];
    // El curso mueve el portafolio (los repasos no, para que no se pueda farmear).
    if (datos?.cuenta && datos.total) {
      const antes = juego.e?.bonos ?? 0;
      const n = juego.alTerminarLeccion({ leccionId: modo === "nueva" ? idTerminada : null, correctas: datos.correctas, total: datos.total });
      if (n && n.bonos > antes && !quebro(n)) setRuleta({ leccionId: modo === "examen" ? null : idTerminada });
    }
    aplicarCorazonesOptimista(datos);
    setLeccionAbierta(null);
    // Se marca de una vez; la base ya lo confirmó en guardarResultado.
    if (filas.length) setProgreso((prev) => { const m = new Map(prev); filas.forEach((f) => m.set(f.leccion_id, f)); return m; });
    if (modo === "examen" && datos?.cuenta) {
      const listos = new Set([...extras.examenes, BLOQUES[bloque].id]);
      setCertificado(listos.size === Object.keys(BLOQUES).length ? "curso" : BLOQUES[bloque].id);
    }
    if (esPreview || !usuario) return;
    const nuevoProgreso = await cargarProgreso(usuario.id);
    if (nuevoProgreso) setProgreso(nuevoProgreso);
    cargarPerfil(usuario.id).then(ponerPerfil);
  }

  function cerrarOnboarding() {
    try { localStorage.removeItem("cc_onboarding_pendiente"); } catch {}
    setOnboardingOn(false);
  }

  function cerrarInstalarApp() {
    setInstalarAppOn(false);
  }

  // Mientras useSesion() todavía no resuelve si hay sesión, antes NO había
  // pantalla de espera — se caía directo a renderizar la app completa con
  // datos vacíos (el Camino, TopBar en 0, etc.) durante ese instante, un
  // parpadeo real de la interfaz equivocada antes de mostrar el login. Bug
  // corregido: pantalla de espera propia mientras se decide.
  if (cargando && !esPreview) {
    return <Cargando texto="Conectando…" />;
  }

  if (!usuario && otraApp) return <AbrirEnNavegador onSeguir={() => setOtraApp(false)} />;
  if (!usuario && entrada === "bienvenida") return <Bienvenida onEmpezar={() => setEntrada("crear")} onEntrar={() => setEntrada("entrar")} />;
  if (!usuario) {
    return <Login modoInicial={entrada === "login" ? null : entrada} onVolver={() => setEntrada("bienvenida")} onGoogle={continuarConGoogle} onRegistrarCorreo={registrarConCorreo} onIniciarCorreo={iniciarConCorreo} />;
  }

  // Mismo guard que el de arriba, pero para el instante entre "ya sabemos
  // que es admin" y que router.replace("/admin") realmente navegue — sin
  // esto se alcanzaba a ver un parpadeo del Camino de estudiante primero.
  if (!esPreview && perfil?.es_admin) {
    return <Cargando texto="Abriendo panel admin…" />;
  }

  // Bug real: entre que useSesion() ya confirmó la sesión (cargando=false)
  // y que cargarPerfil() termina de traer el perfil, `perfil` sigue en
  // null — en ese instante `necesitaNombre` evaluaba a false (null && ...)
  // y la app completa ya se mostraba interactiva, saltándose el alias
  // obligatorio durante esa ventana. Se cierra ese hueco esperando el
  // perfil antes de decidir si hace falta el alias — usando
  // `perfilCargado` (no `perfil === null`) para no quedarse esperando
  // para siempre si la cuenta ya no existe de verdad (ver el useEffect de
  // arriba, que cierra la sesión fantasma en ese caso).
  if (!esPreview && !perfilCargado && sinRed) {
    return (
      <div className="fixed inset-0 z-50 bg-bg flex flex-col items-center justify-center text-center gap-5 px-8">
        <h1 className="text-[24px] font-[800] leading-tight">No pudimos cargar tu avance</h1>
        <p className="text-[16px] text-muted leading-relaxed max-w-[300px]">Revisa tu internet. No perdiste nada: tu cuenta sigue abierta.</p>
        <button onClick={() => setIntento((n) => n + 1)} className="w-full max-w-[300px] min-h-12 rounded-chip bg-accent text-black font-bold">Intentar otra vez</button>
      </div>
    );
  }
  if (!esPreview && !perfilCargado) {
    return <Cargando texto="Cargando tu perfil…" />;
  }
  if (!esPreview && perfil === null) {
    // Ya se disparó cerrarSesion() en el useEffect — esto solo evita un
    // parpadeo del resto de la pantalla mientras esa sesión se cierra.
    return <Cargando texto="Cerrando sesión…" />;
  }

  return (
    // h-dvh + flex column, en vez de min-h-screen con el BottomNav en
    // "fixed" — en iOS Safari, la barra de herramientas dinámica hace que
    // los elementos fixed se desincronicen del viewport real durante el
    // scroll en páginas largas (bug real reportado: el menú aparecía a la
    // mitad del Camino al bajar). Con este contenedor de altura fija y
    // solo <main> con scroll interno, el menú nunca depende de "fixed" —
    // vive en el flujo normal, siempre visible, sin ese bug de iOS.
    <div className="relative h-dvh flex flex-col bg-bg text-white overflow-hidden">
      {/* Halo decorativo — solo se nota en pantallas anchas, evita que se
          sienta vacío alrededor de la columna centrada en desktop/tablet. */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(560px circle at 50% -10%, rgba(255,107,45,0.09), transparent 60%)",
        }}
      />
      {esPreview && (
        <div className="shrink-0 bg-accent text-black text-[11px] font-bold text-center py-1 tracking-wide">
          VISTA PREVIA — datos de ejemplo, no se guarda nada
        </div>
      )}
      <TopBar racha={perfil?.racha ?? 0} gemas={perfil?.xp ?? 0} vidas={perfil?.corazones ?? 3} saldo={juego.visible ? patrimonio(juego.visible) : null} onSaldo={() => setTab("juego")} onAyuda={setAyuda} onVidas={() => setVerVidas(true)} />

      <main key={tab} className="flex-1 min-h-0 overflow-y-auto max-w-[480px] mx-auto px-5 pt-7 w-full">
        {tab === "aprender" && (
          <>
            <div className="flex items-end justify-between px-1 mb-1.5">
              <h1 className="text-[28px] font-[800] tracking-[-0.03em] leading-none">
                NiroAcademy
              </h1>
              {!cargando && (
                <span className="text-[11px] font-bold text-accent tabular-nums leading-none pb-0.5">
                  {completadas.size}/{TODAS.length}
                </span>
              )}
            </div>
            <p className="text-[13px] text-muted px-1 mb-3">
              {cargando
                ? "Conectando…"
                : cursoHecho ? "Curso completo" : bloqueActual?.nombre}
            </p>
            <div className="h-1.5 rounded-full bg-surface overflow-hidden mx-1 mb-5">
              <div
                className="h-full bg-accent transition-all"
                style={{ width: `${TODAS.length ? Math.round((completadas.size / TODAS.length) * 100) : 0}%` }}
              />
            </div>

            {juego.e && <RenglonMeta id={meta} hechas={completadas} onClick={() => setVerMeta(true)} />}
            {!cargando && (siguienteGlobal || cursoHecho) && (
              <div className="sticky -top-7 z-20 -mx-5 px-5 py-2 mb-3 bg-bg">
                <button onClick={continuarPaso} className="w-full min-h-14 px-5 py-2.5 rounded-chip bg-accent text-black text-left flex items-center gap-3 transition-transform active:scale-[0.98]">
                  <span className="flex-1 min-w-0">
                    <span className="block text-[13px] font-semibold">{!paso ? "Terminaste el curso" : paso.tipo === "repetir" ? (paso.quedan > 1 ? `Repite esto. Tienes ${paso.quedan} pendientes` : "Repite esto antes de seguir") : paso.tipo === "examen" ? "Gana tu certificado" : paso.tipo === "vuelta" ? `Vuelta ${extras.vueltas[paso.leccion.id] + 1} de 3: ${NOMBRE_VUELTA[extras.vueltas[paso.leccion.id] + 1].toLowerCase()}` : completadas.size ? "Continuar" : "Empieza aquí"}</span>
                    <span className="block text-[16px] font-[800] leading-snug line-clamp-2">{paso?.tipo === "examen" ? `Examen: ${BLOQUES[paso.bloque].nombre}` : paso?.leccion.titulo ?? "Repasar una lección"}</span>
                  </span>
                  {paso?.tipo === "repetir" ? <RotateCcw size={22} strokeWidth={3} className="shrink-0" /> : paso?.tipo === "examen" ? <Medal size={24} className="shrink-0" /> : <Play size={20} fill="currentColor" className="shrink-0" />}
                </button>
                {siguienteGlobal && paso?.tipo !== "nueva" && <button onClick={() => seleccionar(siguienteGlobal)} className="w-full min-h-11 text-[14px] font-semibold text-muted">Mejor seguir con la lección nueva</button>}
                {juegoVivo && (
                  <div className={`mt-2 grid gap-2 ${oportunidad ? "grid-cols-2" : ""}`}>
                    <RuletaCamino corto={oportunidad} diario={cursoHecho} van={vanRuleta} bonos={juegoVivo.bonos} onGirar={() => setRuleta({ leccionId: null })} onAyuda={() => setAyuda("ruleta")} />
                    {oportunidad && <AvisoOportunidad corto onClick={() => setVerOportunidad(true)} />}
                  </div>
                )}
              </div>
            )}
            {saltadas > 0 && siguienteGlobal && (
              <Tip id="nuevas" titulo={saltadas === 1 ? "Hay 1 lección nueva" : `Hay ${saltadas} lecciones nuevas`}>Las verás en el camino con borde claro. Tu avance sigue igual: hazlas cuando quieras.</Tip>
            )}

            <Camino unidades={UNIDADES} estadoDe={estadoDe} onSeleccionar={seleccionar} vueltas={extras.vueltas} repetir={extras.repetir} examenDe={examenDe} onExamen={abrirExamen} ruletaEn={leccionRuleta} metaEn={leccionesMeta} />
          </>
        )}

        {tab === "juego" && <Portafolio juego={juego} hechas={completadas} oportunidad={oportunidad} onGirar={() => setRuleta({ leccionId: null })} onOportunidad={() => setVerOportunidad(true)} />}

        {tab === "ranking" && <Ranking userId={usuario?.id} />}

        {tab === "perfil" && (
          <Perfil
            perfil={perfil}
            userId={usuario?.id}
            onEditar={() => setEditarPerfil(true)}
            onAyuda={() => setAyuda("")}
            onInstalar={() => setVerInstalar(true)}
            onVerCertificado={(tipo) => setCertificado(tipo)}
            onCerrarSesion={cerrarSesion}
            examenes={extras.examenes}
            anteriores={ganados}
          />
        )}
      </main>

      <BottomNav activa={tab} onCambiar={setTab} />

      {leccionAbierta && (
        <Practica
          key={`${leccionAbierta.id}-${abierta.n}`}
          leccion={leccionAbierta}
          userId={usuario?.id}
          modo={abierta.modo}
          vuelta={abierta.vuelta}
          preguntas={abierta.preguntas}
          guardar={guardarResultado}
          dias={juegoVivo ? juegoVivo.dias || 0 : null}
          vanRuleta={vanRuleta}
          meta={leccionesMeta.has(leccionAbierta.id) ? metaDe(meta).nombre : null}
          corazones={perfil?.corazones ?? 3}
          corazonPerdidoEn={perfil?.corazon_perdido_en}
          onCerrar={cerrarLeccion}
          onTerminada={terminarLeccion}
          onRepasar={completadas.size ? repasarParaVida : undefined}
        />
      )}

      {mostrarSinCorazones && !leccionAbierta && (
        <SinCorazones corazonPerdidoEn={perfil?.corazon_perdido_en} onCerrar={() => setMostrarSinCorazones(false)} onRepasar={completadas.size ? () => repasarParaVida() : undefined} />
      )}

      {muerteSubitaInvite && !leccionAbierta && (
        <InvitacionMuerteSubita
          racha={perfil?.racha ?? 0}
          onAceptar={() => { setMuerteSubitaInvite(false); setMuerteSubitaOn(true); }}
          onRechazar={() => setMuerteSubitaInvite(false)}
        />
      )}

      {muerteSubitaOn && (
        <MuerteSubita
          userId={usuario?.id}
          completadas={[...completadas]}
          onCerrar={cerrarMuerteSubita}
        />
      )}

      {necesitaNombre && (
        <NombreUsuario
          userId={usuario.id}
          email={usuario.email}
          sugerido={usuario.user_metadata?.full_name || usuario.user_metadata?.name || ""}
          onGuardado={({ nombre, avatar }) => {
            try { localStorage.setItem("cc_onboarding_pendiente", "1"); } catch {}
            setOnboardingOn(true);
            setPerfil((p) => ({ ...p, nombre, avatar }));
          }}
        />
      )}

      {!necesitaNombre && onboardingOn && <Onboarding meta={meta} onMeta={setMetaElegida} onTerminar={cerrarOnboarding} />}

      {!necesitaNombre && !onboardingOn && instalarAppOn && (
        <InstalarApp prompt={installPrompt} onTerminar={cerrarInstalarApp} />
      )}

      {verMeta && !leccionAbierta && <ElegirMeta elegida={meta} onElegir={(id) => { setMetaElegida(id); setVerMeta(false); }} onCerrar={() => setVerMeta(false)} />}
      {editarPerfil && (
        <NombreUsuario
          userId={usuario.id}
          sugerido={perfil?.nombre}
          avatarActual={perfil?.avatar}
          onCerrar={() => setEditarPerfil(false)}
          onGuardado={({ nombre, avatar }) => { setPerfil((p) => ({ ...p, nombre, avatar })); setEditarPerfil(false); }}
        />
      )}
      {verInstalar && <InstalarApp prompt={installPrompt} onTerminar={() => setVerInstalar(false)} onCerrar={() => setVerInstalar(false)} />}
      {verVidas && !leccionAbierta && <VidasPanel vidas={perfil?.corazones ?? 3} corazonPerdidoEn={perfil?.corazon_perdido_en} onCerrar={() => setVerVidas(false)} onRepasar={completadas.size ? () => { setVerVidas(false); repasarParaVida(); } : undefined} />}
      {ayuda !== null && <Ayuda abrir={ayuda} onCerrar={() => setAyuda(null)} onIntro={() => { setAyuda(null); setOnboardingOn(true); }} />}
      {aviso && (
        <div role="status" className="fade-in fixed left-4 right-4 bottom-24 z-40 mx-auto max-w-[400px] rounded-chip bg-white text-black text-[15px] font-bold text-center px-4 py-3">{aviso}</div>
      )}

      {/* Tras una lección, uno a la vez: la ruleta (cada 3 sin fallar) → la quincena → la oportunidad. */}
      {juego.e && !leccionAbierta && !certificado && !muerteSubitaOn && !muerteSubitaInvite && !necesitaNombre && !onboardingOn && !instalarAppOn && (
        ruleta ? <RuletaBonus juego={juego} hechas={completadas} leccionId={ruleta.leccionId} onCerrar={() => setRuleta(null)} />
          : juego.e.nomina && !quebro(juego.e) ? <Nomina juego={juego} hechas={completadas} onOportunidad={() => setVerOportunidad(true)} />
          : verOportunidad && <Oportunidad juego={juego} hechas={completadas} onCerrar={() => setVerOportunidad(false)} onRepasar={(l) => abrir(l, { modo: "repaso" })} />
      )}

      {certificado && (
        <Certificado
          tipo={certificado}
          userId={usuario?.id}
          nombre={perfil?.nombre}
          onCerrar={() => setCertificado(null)}
        />
      )}
    </div>
  );
}
