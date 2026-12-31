import { admin, enviarPushAUsuario } from "@/lib/server/pushAdmin";
import { mensajePara } from "@/lib/server/recordatorios";

// Recordatorios (ver vercel.json, horas del centro de México):
//   manana 9:00  → la lección que le toca, por su nombre
//   tarde  14:00 → un giro sin usar, una oportunidad, o le falta una lección para la ruleta
//   noche  20:00 → racha a punto de perderse
// Nunca a quien ya terminó una lección hoy (salvo el giro). Quien lleva días
// sin entrar recibe cada vez menos, y después de 60 días ninguno.
const TURNOS = new Set(["manana", "tarde", "noche"]);

export async function GET(req) {
  // Vercel Cron manda este encabezado; el secreto en la URL es para probar a mano.
  const url = new URL(req.url);
  const secreto = process.env.CRON_SECRET;
  if (!secreto || (req.headers.get("authorization") !== `Bearer ${secreto}` && url.searchParams.get("secret") !== secreto)) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  const turno = url.searchParams.get("turno") || "noche";
  if (!TURNOS.has(turno)) return Response.json({ error: "Turno desconocido" }, { status: 400 });

  // Solo quien tiene avisos activos y ya puso su nombre.
  const { data: subs, error: e1 } = await admin.from("push_subscriptions").select("user_id");
  if (e1) return Response.json({ error: e1.message }, { status: 500 });
  const ids = [...new Set(subs.map((s) => s.user_id))];
  let enviados = 0;
  // En grupos chicos: cabe en los límites de tiempo y de filas (1,000; el curso tiene 107 lecciones).
  for (let i = 0; i < ids.length; i += 9) {
    const grupo = ids.slice(i, i + 9);
    const [perfiles, avance, juegos] = await Promise.all([
      admin.from("profiles").select("id, nombre, racha, ultima_actividad, created_at").in("id", grupo).neq("nombre", "Estudiante"),
      admin.from("progreso").select("user_id, leccion_id").in("user_id", grupo).eq("completada", true).like("leccion_id", "tm\\_%"),
      turno !== "noche" ? admin.from("portafolios").select("user_id, estado").in("user_id", grupo) : { data: [] },
    ]);
    if (perfiles.error || avance.error) return Response.json({ error: (perfiles.error || avance.error).message, enviados }, { status: 500 });
    const n = await Promise.all(perfiles.data.map(async (u) => {
      const hechas = new Set(avance.data.filter((f) => f.user_id === u.id).map((f) => f.leccion_id));
      const m = mensajePara(turno, { u, hechas, juego: juegos.data?.find((j) => j.user_id === u.id)?.estado });
      return m && (await enviarPushAUsuario(u.id, m)) ? 1 : 0;
    }));
    enviados += n.reduce((a, b) => a + b, 0);
  }
  return Response.json({ ok: true, turno, enviados });
}
