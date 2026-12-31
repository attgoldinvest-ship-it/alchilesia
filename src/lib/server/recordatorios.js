import { TEORIA } from "@/data/contenido";
import { metaDe } from "@/data/metas";
import { siguienteDe } from "@/data/temario";
import { hayOportunidad } from "@/lib/juego";

function diasDesde(fecha) {
  if (!fecha) return null;
  const hoy = new Date().toLocaleDateString("en-CA", { timeZone: "America/Mexico_City" });
  return Math.round((Date.parse(hoy) - Date.parse(fecha.slice(0, 10))) / 86400000);
}

// El portafolio lo guarda el celular: si uno viene dañado, no debe frenar los avisos de los demás.
function tieneOportunidad(juego, hechas) {
  try { return hayOportunidad(juego, hechas); } catch { return false; }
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
    if (juego.bonos > 0) return { title: "🎡 Tienes un giro sin usar", body: "Puedes ganar hasta $30,000 ficticios. Luego te toca decidir en un caso.", url: "/?ir=juego" };
    if (tieneOportunidad(juego, hechas)) return { title: "💡 Te llegó una oportunidad", body: "Antes de decir que sí: ¿cuánto cuesta, quién responde y qué pasa si sale mal?", url: "/?ir=juego" };
    if (activo > 0 && sig && juego.perfectas % 3 === 2) return { title: "🎡 Te falta 1 lección para la ruleta", body: `Haz “${sig.titulo}” sin fallar y giras.`, url: "/?ir=leccion" };
    return null;
  }
  if (activo === 0) return null;
  if (!sig) return activo !== null && activo <= 60 && (activo <= 2 || activo % 7 === 0) ? { title: "💰 Te llegó tu sueldo", body: "Pasó un mes en tu portafolio. Entra y decide qué hacer con lo que sobra.", url: "/?ir=juego" } : null;
  // El aviso ya enseña algo: el dato de la lección, si cabe.
  const dato = TEORIA[sig.id]?.dato?.replace(/\*\*/g, "");
  const meta = metaDe(juego?.quiero);
  if (activo === null) {
    const d = diasDesde(u.created_at);
    if (![1, 3, 7, 14].includes(d)) return null;
    return { title: "Tu primera lección te espera 👋", body: `“${sig.titulo}”. Son 3 minutos y no necesitas saber nada.`, url: "/?ir=leccion" };
  }
  if (activo > 60 || (activo > 2 && activo <= 14 && activo % 3) || (activo > 14 && activo % 7)) return null;
  if (activo > 2) return { title: `${u.nombre}, ¿seguimos? 📚`, body: `Te quedaste en “${sig.titulo}”. Toca aquí y continúas.`, url: "/?ir=leccion" };
  return { title: `Hoy toca: ${sig.titulo}`, body: meta?.lecciones.includes(sig.id) ? `Es parte de tu meta: ${meta.nombre.toLowerCase()}. Son 3 minutos.` : dato && dato.length <= 130 ? `${dato} Son 3 minutos.` : "Son 3 minutos. Toca aquí y empieza.", url: "/?ir=leccion" };
}
