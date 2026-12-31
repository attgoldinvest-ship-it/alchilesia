import { TODAS } from "./temario";

// Lo que cada quien quiere lograr primero y las lecciones que lo explican.
export const METAS = [
  { id: "deudas", nombre: "Salir de deudas", lecciones: ["tm_u1l5", "tm_u1l3", "tm_u1l6", "tm_u1l7"] },
  { id: "ahorrar", nombre: "Ahorrar sin batallar", lecciones: ["tm_u1l5", "tm_u1l2", "tm_u2l2", "tm_u19l1", "tm_u3l1"] },
  { id: "invertir", nombre: "Empezar a invertir", lecciones: ["tm_u1l4", "tm_u2l1", "tm_u3l1", "tm_u3l2", "tm_u4l1"] },
  { id: "cripto", nombre: "Entender cripto", lecciones: ["tm_u3l5", "tm_u7l12", "tm_u7l13", "tm_u7l6", "tm_u8l3"] },
];
export const metaDe = (id) => METAS.find((m) => m.id === id) || null;
export const leccionesDe = (m) => TODAS.filter((l) => m.lecciones.includes(l.id));
