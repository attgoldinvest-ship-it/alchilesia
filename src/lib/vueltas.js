// Vueltas, repeticiones y exámenes — lógica pura.
// Todo vive en la tabla `progreso`, en filas aparte de las lecciones:
//   v:<lección> → vueltas hechas (en `correctas`) · r:<lección> → pendiente de repetir (completada = ya la repitió)
//   x:<bloque>  → examen (completada = aprobado, `correctas` = mejor resultado)
import { PREGUNTAS, VUELTAS } from "../data/contenido.js";
import { BLOQUES, TODAS, leccionesDeBloque } from "../data/temario.js";
import { barajar } from "./preguntas.js";

export const VUELTAS_TOTAL = 3;
export const PREGUNTAS_EXAMEN = 10;
export const PARA_APROBAR = 8;
const ERRORES_PARA_REPETIR = 2;
const REPETIR_PRIMERO = 3; // con tantas pendientes, Continuar manda a repetir antes de seguir

export const NOMBRE_VUELTA = { 1: "Aprende", 2: "Practica", 3: "Domina" };

// Resumen de lo que hay guardado. `hechas` = lecciones terminadas.
export function leerExtras(progreso, hechas) {
  const vueltas = {}, repetir = new Set(), examenes = new Set();
  for (const l of TODAS) {
    if (!hechas.has(l.id)) continue;
    vueltas[l.id] = Math.max(1, Math.min(VUELTAS_TOTAL, progreso.get(`v:${l.id}`)?.correctas ?? 1));
    const r = progreso.get(`r:${l.id}`);
    if (r && !r.completada) repetir.add(l.id);
  }
  for (const b of Object.values(BLOQUES)) if (progreso.get(`x:${b.id}`)?.completada) examenes.add(b.id);
  return { vueltas, repetir, examenes };
}

export const estadoExamen = (n, hechas, { repetir, examenes }) => {
  const ls = leccionesDeBloque(n);
  if (examenes.has(BLOQUES[n].id)) return { estado: "done" };
  const faltan = ls.filter((l) => !hechas.has(l.id)).length;
  if (faltan) return { estado: "locked", motivo: `Te ${faltan === 1 ? "falta 1 lección" : `faltan ${faltan} lecciones`} de este bloque para el examen` };
  const pend = ls.filter((l) => repetir.has(l.id));
  if (pend.length) return { estado: "locked", motivo: `Antes del examen, repite “${pend[0].titulo}”`, repite: pend[0] };
  return { estado: "listo" };
};

// Qué ofrece el botón Continuar: { tipo: "nueva" | "repetir" | "examen" | "vuelta", leccion | bloque }.
export function siguientePaso(siguiente, hechas, extras) {
  const pendientes = TODAS.filter((l) => extras.repetir.has(l.id));
  const i = siguiente ? TODAS.findIndex((l) => l.id === siguiente.id) : TODAS.length;
  const previo = TODAS[i - 1]?.unidad.bloque;
  // Al cerrar un bloque toca su examen, antes de empezar el siguiente.
  if (previo && previo !== siguiente?.unidad.bloque) {
    const x = estadoExamen(previo, hechas, extras);
    if (x.repite) return { tipo: "repetir", leccion: x.repite, quedan: pendientes.length };
    if (x.estado === "listo") return { tipo: "examen", bloque: previo };
  }
  if (pendientes.length >= REPETIR_PRIMERO || (!siguiente && pendientes.length)) return { tipo: "repetir", leccion: pendientes[0], quedan: pendientes.length };
  if (siguiente) return { tipo: "nueva", leccion: siguiente };
  const examen = Object.keys(BLOQUES).find((n) => estadoExamen(n, hechas, extras).estado === "listo");
  if (examen) return { tipo: "examen", bloque: Number(examen) };
  const vuelta = TODAS.filter((l) => extras.vueltas[l.id] < VUELTAS_TOTAL).sort((a, b) => extras.vueltas[a.id] - extras.vueltas[b.id])[0];
  return vuelta ? { tipo: "vuelta", leccion: vuelta } : null;
}

const con = (leccionId, ps) => (ps || []).map((p) => ({ ...p, leccionId }));

// Vuelta 2 o 3: dos preguntas nuevas de la lección y dos de repaso (primero de lo que le costó).
export function bancoVuelta(leccionId, vuelta, hechas, repetir) {
  const nuevas = con(leccionId, VUELTAS[leccionId]).slice((vuelta - 2) * 2, (vuelta - 1) * 2);
  const otras = [...hechas].filter((id) => id !== leccionId);
  const fuentes = [...barajar(otras.filter((id) => repetir.has(id))), ...barajar(otras.filter((id) => !repetir.has(id)))].slice(0, 2);
  return [...nuevas, ...fuentes.map((id) => barajar(con(id, PREGUNTAS[id]))[0])].filter(Boolean);
}

// Examen: 10 preguntas de 10 lecciones distintas del bloque (si el bloque es chico, se repite alguna lección).
export function bancoExamen(n) {
  const ls = barajar(leccionesDeBloque(n).map((l) => l.id));
  const bolsas = ls.map((id) => barajar([...con(id, PREGUNTAS[id]), ...con(id, VUELTAS[id])]));
  const banco = [];
  for (let v = 0; banco.length < PREGUNTAS_EXAMEN && v < 7; v++) for (const b of bolsas) if (b[v] && banco.length < PREGUNTAS_EXAMEN) banco.push(b[v]);
  return banco;
}

// Le costó: falló a la primera 2 o más preguntas de esta lección (en una vuelta, las de repaso no cuentan).
export const leCosto = ({ modo, leccion, errores, falladas }) => modo !== "examen" && (modo === "vuelta" ? falladas.filter((id) => id === leccion.id).length : errores) >= ERRORES_PARA_REPETIR;

// Filas que se guardan al terminar. falladas = lecciones de las preguntas que no salieron a la primera.
export function filasDe({ modo, leccion, bloque, vuelta, errores, total, falladas }, repetir) {
  const marca = (id, lista) => ({ leccion_id: `r:${id}`, completada: lista, correctas: lista ? 1 : 0, total: 1 });
  if (modo === "examen") {
    const bien = total - errores, aprobado = bien >= PARA_APROBAR;
    return [{ leccion_id: `x:${BLOQUES[bloque].id}`, completada: aprobado, correctas: bien, total }, ...(aprobado ? [] : [...new Set(falladas)].map((id) => marca(id, false)))];
  }
  const filas = [];
  if (modo === "nueva") filas.push({ leccion_id: leccion.id, completada: true, correctas: total, total });
  if (modo === "vuelta") filas.push({ leccion_id: `v:${leccion.id}`, completada: vuelta >= VUELTAS_TOTAL, correctas: vuelta, total: VUELTAS_TOTAL });
  if (leCosto({ modo, leccion, errores, falladas })) filas.push(marca(leccion.id, false));
  else if (repetir.has(leccion.id)) filas.push(marca(leccion.id, true));
  return filas;
}
