import { siguienteDe } from "@/data/temario";

function diasDesde(fecha) {
  if (!fecha) return null;
  const hoy = new Date().toLocaleDateString("en-CA", { timeZone: "America/Mexico_City" });
  return Math.round((Date.parse(hoy) - Date.parse(fecha.slice(0, 10))) / 86400000);
}

export function mensajePara(turno, { u, hechas, juego }) {
  const activo = diasDesde(u.ultima_actividad);
  const sig = siguienteDe(hechas);
  if (turno === "noche") {
    if (activo !== 1 || !(u.racha > 0)) return null;
    return { title: `🔥 Tu racha de ${u.racha} ${u.racha === 1 ? "día" : "días"} se pierde hoy`, body: sig ? `Sálvala con “${sig.titulo}”. Son 3 minutos.` : "Repasa una lección y la salvas. Son 3 minutos.", url: "/?ir=leccion" };
  }
  if (turno === "tarde") {
    if (activo === null || activo > 2 || !juego) return null;
    if (juego.bonos > 0) return { title: "🎡 Tienes un giro sin usar", body: "Gira la ruleta y mira qué le pasa a tu dinero.", url: "/?ir=juego" };
    if (activo > 0 && sig && juego.perfectas % 3 === 2) return { title: "🎡 Te falta 1 lección para la ruleta", body: `Haz “${sig.titulo}” sin fallar y giras.`, url: "/?ir=leccion" };
    return null;
  }
  if (!sig || activo === 0) return null;
  if (activo === null) {
    const d = diasDesde(u.created_at);
    if (![1, 3, 7, 14].includes(d)) return null;
    return { title: "Tu primera lección te espera 👋", body: `“${sig.titulo}”. Son 3 minutos y no necesitas saber nada.`, url: "/?ir=leccion" };
  }
  if (activo > 60 || (activo > 2 && activo <= 14 && activo % 3) || (activo > 14 && activo % 7)) return null;
  if (activo > 2) return { title: `${u.nombre}, ¿seguimos? 📚`, body: `Te quedaste en “${sig.titulo}”. Toca aquí y continúas.`, url: "/?ir=leccion" };
  return { title: `Hoy toca: ${sig.titulo}`, body: "Son 3 minutos. Toca aquí y empieza.", url: "/?ir=leccion" };
}
