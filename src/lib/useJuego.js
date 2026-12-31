"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { RECURSOS, cartaPorId, juegoNuevo, terminarLeccion } from "./juego";
import { cargarPortafolio, guardarPortafolio } from "./progreso";

// El portafolio vive en la cuenta (tabla `portafolios`) y se copia en el celular,
// así abre al instante y funciona sin internet. `mov` cuenta los cambios: gana el mayor.
const clave = (id) => `cc_portafolio_v3_${id}`;
const NUMEROS = ["mov", "efectivo", "deuda", "sueldo", "gastos", "bonos", "perfectas", ...RECURSOS.map((r) => r.id)];
const sano = (g) => g?.v === 3 && NUMEROS.every((k) => Number.isFinite(g[k])) && Array.isArray(g.activos) && Array.isArray(g.tablero) && (!g.carta || !!cartaPorId(g.carta));

function leer(id) {
  try {
    const g = JSON.parse(localStorage.getItem(clave(id)));
    if (sano(g)) return g;
  } catch {}
  return null;
}
function escribir(id, g) {
  try { localStorage.setItem(clave(id), JSON.stringify(g)); } catch {}
}

export function useJuego(userId) {
  const [e, setE] = useState(null);
  const [toast, setToast] = useState(null);
  const [antes, setAntes] = useState(null); // lo que se muestra mientras gira la ruleta
  const ref = useRef(null); // siempre el último estado: evita perder cambios entre renders
  const timer = useRef(null);
  const subir = useRef(() => {});

  useEffect(() => {
    if (!userId) { ref.current = null; setE(null); return; }
    let vivo = true, espera = null, leido = false, ocupado = false, subido = -1;
    const enCuenta = userId !== "preview-demo";
    const poner = (g) => { ref.current = g; setE(g); escribir(userId, g); };
    // Lo de la cuenta entra solo si es más nuevo que lo de este celular.
    const adoptar = (g) => { if (vivo && sano(g) && (!ref.current || g.mov > ref.current.mov)) { poner(g); subido = g.mov; } };

    async function sincronizar(releer = false) {
      if (!enCuenta || !vivo || ocupado) return;
      ocupado = true;
      let fallo = false; // sin internet no se insiste: se reintenta con el próximo cambio o al volver
      // Nunca se sube nada sin haber leído antes: un celular nuevo no debe pisar tu cuenta.
      if (!leido || releer) {
        const r = await cargarPortafolio(userId);
        if (r.ok) { leido = true; adoptar(r.estado); } else fallo = true;
      }
      const g = ref.current;
      if (vivo && !fallo && leido && g && g.mov > 0 && g.mov !== subido) {
        const r = await guardarPortafolio(userId, g);
        if (r.ok) { subido = g.mov; adoptar(r.estado); } else fallo = true;
      }
      ocupado = false;
      if (vivo && !fallo && ref.current?.mov > 0 && ref.current.mov !== subido) programar(); // hubo cambios mientras tanto
    }
    const programar = () => { clearTimeout(espera); espera = setTimeout(() => sincronizar(), 800); };
    subir.current = programar;

    ref.current = leer(userId);
    setE(ref.current);
    // Sin copia aquí: primero se pregunta a la cuenta; si tarda, se empieza con uno nuevo.
    const arranque = () => { if (vivo && !ref.current) { ref.current = juegoNuevo(); setE(ref.current); } };
    const limite = setTimeout(arranque, enCuenta ? 4000 : 0);
    sincronizar().then(arranque);

    const alCambiarVista = () => (document.hidden ? sincronizar() : sincronizar(true));
    const alVolverInternet = () => sincronizar(true);
    document.addEventListener("visibilitychange", alCambiarVista);
    window.addEventListener("online", alVolverInternet);
    return () => {
      vivo = false;
      subir.current = () => {};
      [espera, limite, timer.current].forEach(clearTimeout);
      document.removeEventListener("visibilitychange", alCambiarVista);
      window.removeEventListener("online", alVolverInternet);
    };
  }, [userId]);

  const cambiar = useCallback((fn) => {
    if (!ref.current || !userId) return null;
    const n = fn(ref.current);
    if (n === ref.current) return n;
    ref.current = { ...n, mov: ref.current.mov + 1 };
    setE(ref.current);
    escribir(userId, ref.current);
    subir.current();
    return ref.current;
  }, [userId]);

  const alTerminarLeccion = useCallback((datos) => {
    const n = cambiar((x) => terminarLeccion(x, datos));
    if (!n) return;
    setToast(n.aviso);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 4500);
    return n;
  }, [cambiar]);

  const reiniciar = useCallback(() => cambiar(() => juegoNuevo()), [cambiar]);
  return { e, visible: antes ?? e, antes, setAntes, cambiar, alTerminarLeccion, reiniciar, toast };
}
