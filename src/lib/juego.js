// Juego de flujo de dinero — lógica pura (sin React ni Supabase). Dinero ficticio.
// Meta: que lo que ganan tus inversiones al mes pague tus gastos.
import { CARTAS } from "../data/cartas.js";

export const SALDO_INICIAL = 100000;
export const LECCIONES_POR_GIRO = 3;
export const BONO_POR_NUMERO = 3000; // la ruleta paga su número × esto
export const PASO_MOVER = 5000;
const TASA_DEUDA = 0.45;
const PROB_SORPRESA = 0.22;
const PROB_OPORTUNIDAD = 0.5; // al terminar una lección; si no, llega sola a las 4–10 horas
const TIPOS_OPORTUNIDAD = ["negocio", "propiedad", "ahorro", "mercado", "cripto", "oportunidad"];

// Oportunidades con el precio real del día. Se abren con la lección que explica ese tipo de inversión.
export const REALES = [
  { id: "SPYx/USD", nombre: "S&P 500", nota: "Las 500 empresas más grandes de Estados Unidos, juntas", leccion: "tm_u3l2" },
  { id: "NVDAx/USD", nombre: "NVIDIA", nota: "Una sola empresa: hace chips para computadoras", leccion: "tm_u3l3" },
  { id: "BTC/USD", nombre: "Bitcoin", nota: "La moneda digital más conocida", leccion: "tm_u7l6" },
  { id: "ETH/USD", nombre: "Ethereum", nota: "La segunda moneda digital más grande", leccion: "tm_u7l6" },
];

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
    libre: false, festejado: false,
    quiero: null, dia: null, dias: 0, nuevo: null, meses: 0, nomina: null, ultima: null, reales: [], real: null, proxOpo: 0,
  };
}

export const rentaActivos = (e) => e.activos.reduce((s, a) => s + a.flujo, 0);
export const interesDe = (e, r) => Math.round((e[r.id] * r.tasa) / 12);
export const pasivo = (e) => RECURSOS.reduce((s, r) => s + interesDe(e, r), 0) + rentaActivos(e);
export const interesDeuda = (e) => Math.round((e.deuda * TASA_DEUDA) / 12);
// Lo que te queda cada mes: entradas menos gastos e intereses de tus deudas.
export const flujoMes = (e) => e.sueldo + rentaActivos(e) + interesDe(e, RECURSOS.find((r) => r.renta)) - e.gastos - interesDeuda(e);
export const esLibre = (e) => pasivo(e) - interesDeuda(e) >= e.gastos;
export const valorReales = (e) => (e.reales || []).reduce((s, a) => s + a.valor, 0);
export const patrimonio = (e) => e.efectivo + valorReales(e) + CUENTAS.reduce((s, k) => s + e[k], 0) - e.deuda + e.activos.reduce((s, a) => s + a.valor - a.debe, 0);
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
  const validas = candidatas.filter((c) => (!c.si || c.si(n)) && !n.unicas?.includes(c.id));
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
  let n = { ...e, premio: giro.bono, bonos: e.bonos - 1, giros: e.giros + 1, efectivo: e.efectivo + giro.bono };
  const vistas = leccionId ? new Set([...hechas, leccionId]) : hechas;
  const de = (f) => CARTAS.filter((c) => f(c) && permitida(c, vistas) && (!c.si || c.si(n)));
  if (!numero) return { e: repartir(n, de((c) => c.tipo === cae.id), "tablero", azar), giro };

  const p = e.pos + numero;
  n.pos = p % n.tablero.length;
  if (p >= n.tablero.length) n.tablero = nuevoTablero(azar); // cada vuelta el tablero cambia
  const tema = (id) => id?.replace(/l?\d+$/, ""); // tm_u3l6 → tm_u3, tm_sg3 → tm_sg
  const unidad = tema(leccionId);
  const delTema = unidad ? de((c) => tema(c.leccion) === unidad && c.opciones.length > 1 && !n.usadas.includes(c.id)) : [];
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
  // Lo que cambia el sueldo o los gastos para siempre se toma una sola vez.
  if (ef.sueldo || ef.gastos) n.unicas = [...(e.unicas || []), e.carta];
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
  const n = { ...e, carta: null, orden: null, origen: null, resultado: null, premio: 0 };
  if (e.origen === "oportunidad") return { ...n, proxOpo: siguienteOportunidad(azar) };
  // De repente: a veces sale otra sin haber caído en ella. Nunca dos sorpresas seguidas.
  if (e.origen !== "sorpresa" && !quebro(n) && azar() < PROB_SORPRESA) {
    return repartir(n, ((t) => CARTAS.filter((c) => c.tipo === t && permitida(c, hechas)))(azar() < 0.7 ? "trampa" : "suerte"), "sorpresa", azar);
  }
  return n;
}

// ── La quincena ──
// Cada pregunta bien a la primera = 1 día trabajado. Con 10 días llega la quincena: la mitad de lo del mes.
export const DIAS_QUINCENA = 10;
const hoy = () => new Date().toLocaleDateString("en-CA"); // fecha del celular, AAAA-MM-DD
// Con el curso terminado llega una quincena cada día que entra, y cada 3 días gana un giro.
export const quincenaDelDia = (e) => (e.dia === hoy() || e.nomina || e.carta || quebro(e) ? e : { ...terminarLeccion({ ...e, dias: 0 }, { correctas: DIAS_QUINCENA, total: DIAS_QUINCENA }), dias: e.dias || 0 });
// Lección, vuelta o examen terminado: suma los días trabajados y, si ya junta 10, llega la quincena.
// `leccionId` dice si se abrió una inversión. Cada 3 sin fallar se gana un giro.
export function terminarLeccion(e, { leccionId = null, correctas, total }, azar = Math.random) {
  const dias = (e.dias || 0) + correctas;
  let n = { ...e, dias, dia: hoy(), nuevo: RECURSOS.find((r) => r.leccion === leccionId)?.id ?? e.nuevo ?? null };
  const perfecta = correctas >= total;
  if (perfecta) n.perfectas += 1;
  const giro = perfecta && n.perfectas % LECCIONES_POR_GIRO === 0;
  if (giro) n.bonos += 1;
  else if (azar() < PROB_OPORTUNIDAD) n.proxOpo = 0;
  if (dias >= DIAS_QUINCENA) n = pagarQuincena({ ...n, dias: dias - DIAS_QUINCENA }, azar);
  return n;
}

// Entra el sueldo, salen los gastos y las inversiones se mueven (supuestos de ejemplo, no pronósticos).
// Lo que sobra queda en efectivo y la persona decide dónde ponerlo.
const media = (x) => Math.round(x / 2);
function pagarQuincena(e, azar) {
  const n = { ...e, activos: e.activos.map((a) => ({ ...a, debe: Math.round(a.debe * (1 - 0.00165)) })) };
  const cripto = 0.88 + azar() * 0.2475; // −12% a +12.75%
  const por = { fondo: 0.97 + azar() * 0.0675, inmuebles: 0.993 + azar() * 0.0165, cripto, staking: cripto };
  for (const r of RECURSOS) n[r.id] = Math.round((e[r.id] + (r.tasa && !r.renta ? media(interesDe(e, r)) : 0)) * (por[r.id] ?? 1));
  const movio = RECURSOS.filter((r) => n[r.id] !== e[r.id]).map((r) => ({ id: r.id, cambio: n[r.id] - e[r.id] }));
  const q = { sueldo: media(e.sueldo), rentas: media(rentaActivos(e) + interesDe(e, RECURSOS.find((r) => r.renta))), gastos: media(e.gastos), intereses: media(interesDeuda(e)) };
  const sobra = q.sueldo + q.rentas - q.gastos - q.intereses;
  if (sobra >= 0) n.efectivo += sobra;
  else pagar(n, -sobra);
  n.meses = (e.meses || 0) + 1; // quincenas que lleva (el nombre se queda por las partidas guardadas)
  n.nomina = { mes: n.meses, ...q, sobra, movio, abre: e.nuevo ?? null, destino: null };
  n.nuevo = null;
  n.libre = esLibre(n);
  return n;
}

// Dónde puede ir lo que sobró: solo lo que ya aprendió. "gusto" = se gasta.
export const destinosNomina = (e, hechas) => [
  ...(e.deuda > 0 ? ["deuda"] : []),
  ...RECURSOS.filter((r) => abierto(r.id, hechas) || r.id === e.nomina?.abre).map((r) => r.id),
  "efectivo", "gusto",
];
export function decidirNomina(e, destino) {
  if (!e.nomina || e.nomina.destino) return e;
  const monto = Math.max(0, Math.min(e.nomina.sobra, e.efectivo, destino === "deuda" ? e.deuda : Infinity));
  const n = { ...e, ultima: destino, nomina: { ...e.nomina, destino, monto } };
  if (destino !== "efectivo") n.efectivo -= monto;
  if (destino === "deuda") n.deuda -= monto;
  else if (CUENTAS.includes(destino)) n[destino] += monto;
  n.libre = esLibre(n);
  return n;
}
export const cerrarNomina = (e) => (e.nomina ? { ...e, nomina: null } : e);

// ── Oportunidades ──
// Llegan al azar y solo de temas que ya se vieron. Unas son casos escritos; otras usan el precio real del día.
const siguienteOportunidad = (azar) => Date.now() + (4 + azar() * 6) * 3600000;
function casosPara(e, hechas) {
  const tiene = new Set(e.activos.map((a) => a.nombre));
  return CARTAS.filter((c) => TIPOS_OPORTUNIDAD.includes(c.tipo) && permitida(c, hechas) && (!c.si || c.si(e)) && !e.unicas?.includes(c.id) && !efectosDe(c).some((ef) => ef.activo && tiene.has(ef.activo.nombre)));
}
export const realesPara = (hechas) => REALES.filter((r) => hechas.has(r.leccion));
export const oportunidadAbierta = (e) => !!(e.carta || e.real);
export const hayOportunidad = (e, hechas, ahora = Date.now()) => !quebro(e) && (oportunidadAbierta(e) || (ahora >= (e.proxOpo || 0) && (casosPara(e, hechas).length > 0 || realesPara(hechas).length > 0)));

// Saca un caso escrito. Prefiere los que no ha visto y, de esos, los de las lecciones más recientes
// (`hechas` viene en el orden del curso).
export function sacarOportunidad(e, hechas, azar = Math.random) {
  if (oportunidadAbierta(e)) return e;
  const orden = [...hechas];
  const casos = casosPara(e, hechas).sort((a, b) => orden.indexOf(b.leccion) - orden.indexOf(a.leccion));
  const nuevos = casos.filter((c) => !e.usadas.includes(c.id)).slice(0, 8);
  const n = repartir(e, nuevos.length ? nuevos : casos, "oportunidad", azar);
  return n.carta ? n : { ...e, proxOpo: siguienteOportunidad(azar) };
}
// Con precio real: { id, dia, precio }.
export const ponerReal = (e, real) => (oportunidadAbierta(e) ? e : { ...e, real });
export function resolverReal(e, { comprar = 0, vender = false }, azar = Math.random) {
  if (!e.real) return e;
  const { id, precio } = e.real;
  const lista = e.reales || [];
  const n = { ...e, real: null, proxOpo: siguienteOportunidad(azar) };
  const tengo = lista.find((a) => a.id === id);
  if (vender) return tengo ? venderReal(actualizarReales(n, { [id]: precio }), id) : n;
  const monto = Math.min(comprar, e.efectivo);
  if (monto <= 0) return n;
  const junto = { id, costo: (tengo?.costo || 0) + monto, u: (tengo?.u || 0) + monto / precio };
  return { ...n, efectivo: e.efectivo - monto, reales: [...lista.filter((a) => a.id !== id), { ...junto, valor: Math.round(junto.u * precio) }] };
}
export function actualizarReales(e, precios) {
  let cambio = false;
  const reales = (e.reales || []).map((a) => {
    const valor = precios[a.id] > 0 ? Math.round(a.u * precios[a.id]) : a.valor;
    if (valor === a.valor) return a;
    cambio = true;
    return { ...a, valor };
  });
  return cambio ? { ...e, reales } : e;
}
export function venderReal(e, id) {
  const a = (e.reales || []).find((x) => x.id === id);
  return a ? { ...e, efectivo: e.efectivo + a.valor, reales: e.reales.filter((x) => x !== a) } : e;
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
