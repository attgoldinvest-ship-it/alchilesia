"use client";
import { supabase } from "./supabaseClient";

// Trae el progreso como Map<leccionId, fila>. null = no se pudo leer (sin internet):
// quien llama conserva lo que ya tenía, nunca lo borra.
export async function cargarProgreso(userId) {
  const { data, error } = await supabase.from("progreso").select("*").eq("user_id", userId);
  if (error) { console.warn("cargarProgreso:", error.message); return null; }
  return new Map(data.map((f) => [f.leccion_id, f]));
}

// Guarda el resultado de un intento. Solo cuenta como "completada" (y por
// lo tanto desbloquea el siguiente nodo) si acertó TODAS las preguntas —
// si falló aunque sea una, el nodo se queda disponible para reintentar,
// no avanza el camino.
export async function guardarProgreso(userId, leccionId, { correctas, total }) {
  const { error } = await supabase.from("progreso").upsert(
    { user_id: userId, leccion_id: leccionId, completada: correctas === total, correctas, total, updated_at: new Date().toISOString() },
    { onConflict: "user_id,leccion_id" }
  );
  if (error) console.warn("guardarProgreso:", error.message);
  return !error;
}

// null = la cuenta ya no existe. undefined = no se pudo leer (sin internet).
export async function cargarPerfil(userId) {
  const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
  if (error) { console.warn("cargarPerfil:", error.message); return undefined; }
  return data;
}

export async function sumarXp(userId, xp) {
  const { error } = await supabase.rpc("sumar_xp", { uid: userId, monto: xp });
  if (error) console.warn("sumarXp:", error.message);
}

// Devuelve el valor REAL que confirma el servidor tras el ajuste — nunca
// hay que restar por nuestra cuenta en el cliente, porque el punto de
// partida (el `perfil` que ya teníamos en pantalla) puede estar
// desactualizado y desincronizar el bloqueo de "sin corazones".
export async function ajustarCorazones(userId, delta) {
  const { data, error } = await supabase.rpc("ajustar_corazones", { uid: userId, delta });
  if (error) { console.warn("ajustarCorazones:", error.message); return null; }
  return data?.[0] ?? null; // { corazones, corazon_perdido_en }
}

// Repasar una lección devuelve una vida (el servidor permite una cada 2 minutos).
export async function recuperarCorazon(userId) {
  const { data, error } = await supabase.rpc("recuperar_corazon", { uid: userId });
  if (error) { console.warn("recuperarCorazon:", error.message); return null; }
  return data?.[0] ?? null;
}

export async function registrarActividad(userId) {
  const { error } = await supabase.rpc("registrar_actividad", { uid: userId });
  if (error) console.warn("registrarActividad:", error.message);
}

export async function regenerarCorazones(userId, recargaMin = 5) {
  const { error } = await supabase.rpc("regenerar_corazones", { uid: userId, recarga_min: recargaMin });
  if (error) console.warn("regenerarCorazones:", error.message);
}

// Portafolio del juego. `ok: false` = no se pudo hablar con la base (sin
// internet, o falta correr supabase/seguridad-y-portafolio.sql): la app
// sigue con la copia del celular.
export async function cargarPortafolio(userId) {
  const { data, error } = await supabase.from("portafolios").select("estado").eq("user_id", userId).maybeSingle();
  if (error) { console.warn("cargarPortafolio:", error.message); return { ok: false }; }
  return { ok: true, estado: data?.estado ?? null };
}

// Devuelve lo que quedó guardado: si otro celular tenía algo más nuevo, regresa eso.
export async function guardarPortafolio(userId, estado) {
  const { data, error } = await supabase.from("portafolios").upsert({ user_id: userId, estado }, { onConflict: "user_id" }).select("estado").maybeSingle();
  if (error) { console.warn("guardarPortafolio:", error.message); return { ok: false }; }
  return { ok: true, estado: data?.estado ?? null };
}
