// Mezcla sin tocar el original.
export function barajar(arr) {
  const copia = [...arr];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// En el contenido casi siempre la correcta es la B: aquí se mezclan las opciones
// en cada intento, para que haya que leer y no memorizar la posición.
const MEZCLABLES = new Set(["mcq", "case", "fill", "duelo", "versus"]);
export function mezclarOpciones(p) {
  if (!MEZCLABLES.has(p.tipo) || !Array.isArray(p.opciones) || !Number.isInteger(p.correcta)) return p;
  const orden = barajar(p.opciones.map((_, i) => i));
  return { ...p, opciones: orden.map((i) => p.opciones[i]), correcta: orden.indexOf(p.correcta) };
}
