"use client";
// Dónde se quedó a media lección. Vive en el aparato; se borra al terminarla.
const clave = (userId, leccionId) => `cc_avance_${userId}_${leccionId}`;

export function leerAvance(userId, leccionId, total) {
  try {
    const a = JSON.parse(localStorage.getItem(clave(userId, leccionId)));
    const bien = a && a.total === total && Number.isInteger(a.paso) && Number.isInteger(a.errores) && Array.isArray(a.faltan) && a.faltan.length && a.faltan.every((f) => f.i >= 0 && f.i < total);
    return bien ? a : null;
  } catch { return null; }
}
export function guardarAvance(userId, leccionId, a) {
  try { localStorage.setItem(clave(userId, leccionId), JSON.stringify(a)); } catch {}
}
export function borrarAvance(userId, leccionId) {
  try { localStorage.removeItem(clave(userId, leccionId)); } catch {}
}
