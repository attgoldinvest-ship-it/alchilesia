// Juego de flujo de dinero — lógica pura (sin React ni Supabase). Dinero ficticio.
// Meta: que lo que ganan tus inversiones al mes pague tus gastos.
import { CARTAS } from "../data/cartas.js";

export const SALDO_INICIAL = 100000;
export const MESES_POR_LECCION = 2; // cada lección terminada avanza el tiempo del portafolio
export const LECCIONES_POR_GIRO = 3;
export const BONO_POR_NUMERO = 5000; // la ruleta paga su número × esto
export const PREMIO_LECCION = 3000;
export const COSTO_ERROR = 500;
export const PASO_MOVER = 5000;
const TASA_DEUDA = 0.45;
const PROB_SORPRESA = 0.22;

// Se desbloquean al terminar la lección que los explica. tasa = ejemplo por año, no una promesa.
export const RECURSOS = [
  { id: "ahorro", nombre: "Cuenta de ahorro", nota: "A salvo de robos, crece muy poco", leccion: "tm_u1l2", tasa: 0.03 },
  { id: "cetes", nombre: "CETES", nota: "Le prestas al gobierno: seguro, crece poco", leccion: "tm_u3l1", tasa: 0.07 },
  { id: "fondo", nombre: "Bolsa", nota: "Muchas empresas juntas: sube y baja", leccion: "tm_u3l2", tasa: 0 },
  { id: "inmuebles", nombre: "Bienes raíces", nota: "Un pedacito de edificios: te paga renta", leccion: "tm_u3l4", tasa: 0.075, renta: true },
  { id: "cripto", nombre: "Cripto", nota: "Puede subir mucho o perder la mitad", leccion: "tm_u7l6", tasa: 0 },
  { id: "staking", nombre: "Staking", nota: "Cripto apartada que paga: también puede caer", leccion: "tm_u12l3", tasa: 0.04 },
];
const CUENTAS = RECURSOS.map((r) => r.id);
export const abierto = (id, hechas) => { const r = RECURSOS.find((x) => x.id === id); return !r || hechas.has(r.leccion); };

// Ruleta DESIGUAL: el tamaño de cada rebanada (en grados) es su probabilidad real.
export const RULETA = [
  { id: 2, grados: 85 }, { id: 5, grados: 42 }, { id: "trampa", grados: 22 }, { id: 1, grados: 58 },
  { id: 4, grados: 50 }, { id: "suerte", grados: 15 }, { id: 3, grados: 68 }, { id: 6, grados: 20 },
];

const MAZO_CASILLAS = [
  "negocio", "negocio", "propiedad", "propiedad", "propiedad", "ahorro", "ahorro", "mercado", "mercado", "cripto",
  "cripto", "inflacion", "inflacion", "oportunidad", "oportunidad", "trampa", "trampa", "trampa", "suerte",
];

function revolver(lista, azar) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const nuevoTablero = (azar) => ["inicio", ...revolver(MAZO_CASILLAS, azar)];

export const cartaPorId = (id) => CARTAS.find((c) => c.id === id) || null;

export function juegoNuevo(azar = Math.random) {
  return {
    v: 3, mov: 0, giros: 0, pos: 0, tablero: nuevoTablero(azar), perfectas: 0, bonos: 0,
    efectivo: SALDO_INICIAL, ...Object.fromEntries(CUENTAS.map((k) => [k, 0])), activos: [], deuda: 0,
    sueldo: 14000, gastos: 9000, seguro: false,
    buenas: 0, decisiones: 0, usadas: [], carta: null, orden: null, origen: null, resultado: null,
    aviso: null, libre: false, festejado: false,
  };
}

export const rentaActivos = (e) => e.activos.reduce((s, a) => s + a.flujo, 0);
export const interesDe = (e, r) => Math.round((e[r.id] * r.tasa) / 12);
export const pasivo = (e) => RECURSOS.reduce((s, r) => s + interesDe(e, r), 0) + rentaActivos(e);
export const interesDeuda = (e) => Math.round((e.deuda * TASA_DEUDA) / 12);
// Lo que te queda cada mes: entradas menos gastos e intereses de tus deudas.
export const flujoMes = (e) => e.sueldo + rentaActivos(e) + interesDe(e, RECURSOS.find((r) => r.renta)) - e.gastos - interesDeuda(e);
export const esLibre = (e) => pasivo(e) - interesDeuda(e) >= e.gastos;
export const patrimonio = (e) => e.efectivo + CUENTAS.reduce((s, k) => s + e[k], 0) - e.deuda + e.activos.reduce((s, a) => s + a.valor - a.debe, 0);
export const quebro = (e) => patrimonio(e) < -50000;

// Un gasto sale de efectivo → ahorro → CETES → bolsa → …; lo que falte se vuelve deuda.
// Las propiedades y negocios NO se usan: no se venden de un día para otro.
function pagar(n, monto) {
  let falta = monto;
  for (const k of ["efectivo", ...CUENTAS]) {
    const usa = Math.min(n[k], falta);
    n[k] -= usa;
    falta -= usa;
  }
  n.deuda += falta;
}

function aplicar(e, ef) {
  const n = { ...e, activos: e.activos.map((a) => ({ ...a })) };
  if (ef.robo) n.efectivo *= 1 - (e.seguro ? ef.robo / 3 : ef.robo);
  if (ef.fondoPct) n.fondo *= 1 + ef.fondoPct;
  if (ef.criptoPct) { n.cripto *= 1 + ef.criptoPct; n.staking *= 1 + ef.criptoPct; }
  if (ef.deudaPct) n.deuda *= 1 + ef.deudaPct;
  if (ef.propiedadPct) n.activos.forEach((a) => { if (a.tipo === "propiedad") a.valor = Math.round(a.valor * (1 + ef.propiedadPct)); });
  if (ef.venderFondo) { n.efectivo += n.fondo * (1 + ef.venderFondo); n.fondo = 0; }
  for (const k of ["efectivo", ...CUENTAS, "deuda"]) if (ef[k]) n[k] = Math.max(0, n[k] + ef[k]);
  if (ef.sueldo) n.sueldo = Math.max(0, n.sueldo + ef.sueldo);
  if (ef.gastos) n.gastos = Math.max(6000, n.gastos + ef.gastos);
  if (ef.seguro) n.seguro = true;
  if (ef.activo) n.activos.push({ ...ef.activo });
  if (ef.gasto) pagar(n, ef.gasto);
  if (ef.accidente) pagar(n, e.seguro ? ef.accidente / 3 : ef.accidente);
  if (ef.impuesto) pagar(n, Math.max(0, patrimonio(e)) * ef.impuesto);
  if (ef.mesesSinSueldo) pagar(n, n.sueldo * ef.mesesSinSueldo);
  if (ef.pagarDeuda) { const p = Math.min(n.efectivo, n.deuda); n.efectivo -= p; n.deuda -= p; }
  for (const k of ["efectivo", ...CUENTAS, "deuda"]) n[k] = Math.round(n[k]);
  return n;
}

function repartir(n, candidatas, origen, azar) {
  const validas = candidatas.filter((c) => !c.si || c.si(n));
  const nuevas = validas.filter((c) => !n.usadas.includes(c.id));
  const mazo = nuevas.length ? nuevas : validas;
  if (!mazo.length) return n;
  const carta = mazo[Math.floor(azar() * mazo.length)];
  // Al agotarse un tipo se vuelve a barajar solo ese tipo.
  const base = nuevas.length ? n.usadas : n.usadas.filter((id) => !validas.some((c) => c.id === id));
  return { ...n, carta: carta.id, origen, resultado: null, orden: revolver(carta.opciones.map((_, i) => i), azar), usadas: [...base, carta.id] };
}

// Una tarjeta sale solo si ya viste lo que toca: nada de cripto antes de su lección.
const efectosDe = (c) => c.opciones.flatMap((o) => (o.azar ? o.azar.map((a) => a.efecto) : [o.efecto]));
function permitida(c, hechas) {
  const efs = efectosDe(c);
  if (CUENTAS.some((k) => !abierto(k, hechas) && efs.some((ef) => ef[k]))) return false;
  if (efs.some((ef) => ef.activo?.tipo === "propiedad") && !abierto("inmuebles", hechas)) return false;
  return ["trampa", "suerte", "inflacion"].includes(c.tipo) || hechas.has(c.leccion);
}
export const tipoAbierto = (tipo, hechas) => tipo === "inicio" || CARTAS.some((c) => c.tipo === tipo && permitida(c, hechas));

// Bonus: la ruleta paga su número y trae un caso. El resultado ya está decidido al girar.
// Con `leccionId` se prefiere un caso de lo recién visto.
export function girar(e, { leccionId = null, hechas = new Set() } = {}, azar = Math.random) {
  if (e.carta || e.bonos < 1 || quebro(e)) return { e, giro: null };
  const angulo = azar() * 360;
  let acum = 0;
  const cae = RULETA.find((r) => (acum += r.grados) > angulo) || RULETA[RULETA.length - 1];
  const numero = typeof cae.id === "number" ? cae.id : 0;
  const giro = { id: cae.id, bono: numero * BONO_POR_NUMERO, angulo, vueltas: 5 + Math.floor(azar() * 5), ms: Math.round(2800 + azar() * 2600) };
  let n = { ...e, bonos: e.bonos - 1, giros: e.giros + 1, efectivo: e.efectivo + giro.bono };
  const vistas = leccionId ? new Set([...hechas, leccionId]) : hechas;
  const de = (f) => CARTAS.filter((c) => f(c) && permitida(c, vistas) && (!c.si || c.si(n)));
  if (!numero) return { e: repartir(n, de((c) => c.tipo === cae.id), "tablero", azar), giro };

  const p = e.pos + numero;
  n.pos = p % n.tablero.length;
  if (p >= n.tablero.length) n.tablero = nuevoTablero(azar); // cada vuelta el tablero cambia
  const unidad = leccionId?.match(/^tm_u\d+/)?.[0];
  const delTema = unidad ? de((c) => c.leccion.startsWith(`${unidad}l`) && c.opciones.length > 1 && !n.usadas.includes(c.id)) : [];
  const exactas = delTema.filter((c) => c.leccion === leccionId);
  const casilla = n.tablero[n.pos] === "inicio" ? "suerte" : n.tablero[n.pos];
  const mazo = [exactas, delTema, de((c) => c.tipo === casilla), de((c) => c.tipo !== "trampa")].find((m) => m.length) || [];
  n = repartir(n, mazo, mazo === exactas || mazo === delTema ? "curso" : "tablero", azar);
  if (n.pos && n.carta) n.tablero = n.tablero.map((t, i) => (i === n.pos ? cartaPorId(n.carta).tipo : t)); // la casilla coincide con el caso
  return { e: n, giro };
}

export const puedeElegir = (e, op) => !op.costo || e.efectivo >= op.costo;

export function elegir(e, indice, azar = Math.random) {
  const op = cartaPorId(e.carta)?.opciones[indice];
  if (!op || e.resultado || !puedeElegir(e, op)) return e;
  let salida = op;
  if (op.azar) {
    let r = azar();
    salida = op.azar.find((a) => (r -= a.p) < 0) || op.azar[op.azar.length - 1];
  }
  const n = aplicar(e, salida.efecto);
  const ef = salida.efecto;
  n.resultado = {
    bien: op.bien, msg: salida.msg, cambio: patrimonio(n) - patrimonio(e),
    pasivo: pasivo(n) - pasivo(e), gastos: n.gastos - e.gastos, sueldo: n.sueldo - e.sueldo,
    cubrio: e.seguro && !!(ef.robo || ef.accidente),
  };
  if (op.bien !== null) {
    n.decisiones = e.decisiones + 1;
    n.buenas = e.buenas + (op.bien ? 1 : 0);
  }
  n.libre = esLibre(n);
  return n;
}

export function cerrarCarta(e, hechas = new Set(), azar = Math.random) {
  if (!e.resultado) return e;
  const n = { ...e, carta: null, orden: null, origen: null, resultado: null, aviso: null };
  // De repente: a veces sale otra sin haber caído en ella. Nunca dos sorpresas seguidas.
  if (e.origen !== "sorpresa" && !quebro(n) && azar() < PROB_SORPRESA) {
    return repartir(n, ((t) => CARTAS.filter((c) => c.tipo === t && permitida(c, hechas)))(azar() < 0.7 ? "trampa" : "suerte"), "sorpresa", azar);
  }
  return n;
}

// Pasa el tiempo en el portafolio (supuestos de ejemplo, no pronósticos).
function avanzar(e, meses, azar) {
  const n = { ...e, activos: e.activos.map((a) => ({ ...a, debe: Math.round(a.debe * (1 - 0.0033 * meses)) })) };
  const flujo = flujoMes(e) * meses;
  for (const r of RECURSOS) if (r.tasa && !r.renta) n[r.id] += interesDe(e, r) * meses;
  const cripto = 0.76 + azar() * 0.51; // −24% a +27%
  n.fondo = Math.round(n.fondo * (0.94 + azar() * 0.15)); // −6% a +9%
  n.inmuebles = Math.round(n.inmuebles * (0.98 + azar() * 0.05));
  n.cripto = Math.round(n.cripto * cripto);
  n.staking = Math.round(n.staking * cripto);
  if (flujo >= 0) n.efectivo += flujo;
  else pagar(n, -flujo);
  return n;
}

// El curso mueve el portafolio: cada lección terminada = MESES_POR_LECCION meses. Perfecta suma premio; cada error resta.
// Cada 3 perfectas se gana un giro. `leccionId` dice si además se abrió una inversión.
export function terminarLeccion(e, { leccionId = null, correctas, total }, azar = Math.random) {
  const errores = Math.max(0, total - correctas);
  const n = avanzar(e, MESES_POR_LECCION, azar);
  if (errores) pagar(n, COSTO_ERROR * errores);
  else {
    n.efectivo += PREMIO_LECCION;
    n.perfectas += 1;
  }
  if (!errores && n.perfectas % LECCIONES_POR_GIRO === 0) n.bonos += 1;
  n.libre = esLibre(n);
  n.aviso = { errores, cambio: patrimonio(n) - patrimonio(e), abre: RECURSOS.find((r) => r.leccion === leccionId)?.nombre ?? null };
  return n;
}
export const faltanParaGiro = (e) => LECCIONES_POR_GIRO - (e.perfectas % LECCIONES_POR_GIRO);

// Mover dinero. monto negativo = regresar a efectivo.
export function mover(e, destino, monto) {
  if (e.carta) return e;
  if (destino === "deuda") {
    const p = Math.min(e.efectivo, e.deuda);
    return { ...e, efectivo: e.efectivo - p, deuda: e.deuda - p };
  }
  const tope = monto > 0 ? Math.min(monto, e.efectivo) : -Math.min(-monto, e[destino]);
  const n = { ...e, efectivo: e.efectivo - tope, [destino]: e[destino] + tope };
  n.libre = esLibre(n);
  return n;
}

// Vender con prisa cuesta 10% del valor.
export const precioVenta = (a) => Math.round(a.valor * 0.9 - a.debe);
export function venderActivo(e, i) {
  const a = e.activos[i];
  if (e.carta || !a) return e;
  const n = { ...e, activos: e.activos.filter((_, j) => j !== i) };
  const p = precioVenta(a);
  if (p >= 0) n.efectivo += p;
  else pagar(n, -p);
  n.libre = esLibre(n);
  return n;
}
