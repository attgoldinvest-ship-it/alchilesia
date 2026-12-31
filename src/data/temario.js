// Índice del curso para la app de React — resumen (títulos, conteos, ids de
// lección) derivado de ../../temario-maestro.txt, la fuente única real.
// NO duplica teoría ni preguntas (eso vive solo en contenido/produccion-*.js,
// que usa el prototipo HTML) — esto es solo lo necesario para pintar el
// camino/App Shell. Si el temario cambia, este archivo se actualiza a mano
// junto con él (regla #1 de reglas.txt: ojo con que no se desalineen).

// Cada bloque es un tema: al final tiene un examen y su certificado.
// El id del bloque también es fijo: con él se guarda el examen aprobado.
export const BLOQUES = {
  1: { id: "finanzas", nombre: "Finanzas personales", logro: "ordenar tu dinero, salir de deudas y proteger lo que ahorras" },
  2: { id: "invertir", nombre: "Invertir", logro: "elegir dónde poner tu dinero según tu plazo y tu riesgo" },
  3: { id: "seguros", nombre: "Seguros y retiro", logro: "entender una póliza, tu AFORE y un PPR antes de firmar" },
  4: { id: "estafas", nombre: "Estafas y tu plan", logro: "reconocer fraudes y pirámides, y seguir un plan propio" },
  5: { id: "cripto", nombre: "Cripto desde cero", logro: "entender, guardar y mover cripto sin perderla" },
  6: { id: "trading", nombre: "Divisas y trading", logro: "conocer divisas, materias primas y órdenes, y sus riesgos" },
  7: { id: "riesgo", nombre: "Riesgo y plan en cripto", logro: "medir el riesgo del dinero prestado y saber decir que no" },
};

// El id de una lección es fijo: con él se guarda el avance de cada persona.
// Por eso no siempre coincide con el número de unidad donde se muestra.
function unidad(id, bloque, titulo, lecciones) {
  return {
    id,
    bloque,
    titulo: `Unidad ${id}`,
    subtitulo: titulo,
    lecciones: lecciones.map(([l, t]) => ({ id: `tm_${l}`, titulo: t })),
  };
}

export const UNIDADES = [
  unidad(1, 1, "Antes de invertir un peso", [
    ["u1l1", "Tu dinero se encoge"],
    ["u1l5", "Haz tu presupuesto en 10 minutos"],
    ["u1l2", "El colchón antes que todo"],
    ["u1l3", "Deuda cara vs. deuda barata"],
    ["u1l6", "Tarjeta de crédito: úsala sin pagar intereses"],
    ["u1l7", "Buró de Crédito: cómo cuidar tu historial"],
    ["u1l8", "Gana más: pide, vende o aprende"],
    ["u1l4", "¿Para qué estás invirtiendo?"],
  ]),
  unidad(2, 1, "La regla que gobierna todo", [
    ["u2l1", "Riesgo y ganancia van pegados"],
    ["u2l2", "El interés compuesto"],
    ["u2l3", "Diversificar: no todos los huevos en una canasta"],
    ["u2l4", "Volatilidad no es lo mismo que perder"],
  ]),
  unidad(3, 1, "Protege tu dinero", [
    ["u19l1", "Dónde guardar tu ahorro sin perderlo"],
    ["u19l2", "La llamada del 'banco' y otros fraudes"],
    ["u19l3", "Seguros: cuál te hace falta"],
    ["u19l4", "Beneficiarios: que tu familia no batalle"],
  ]),
  unidad(4, 2, "De lo seguro a los fondos", [
    ["rz1", "La escalera del riesgo"],
    ["u3l1", "CETES y cuentas de ahorro, paso a paso"],
    ["rz2", "Escalón bajo: CETES, BONDDIA, Bonos y Udibonos"],
    ["rz3", "Escalón medio: fondos de inversión"],
    ["u3l2", "Fondos y ETF: muchas empresas en una compra"],
  ]),
  unidad(5, 2, "Más ganancia posible, más riesgo", [
    ["u3l6", "Bonos, dividendos y FIBRAS: que te paguen seguido"],
    ["u3l4", "Bienes raíces"],
    ["u3l7", "¿Rentar o comprar casa?"],
    ["u3l3", "Acciones individuales"],
    ["rz4", "Prestar a otros: crowdfunding y préstamos en línea"],
    ["rz5", "Tu perfil: conservador, moderado o agresivo"],
    ["u3l5", "Cripto en tu portafolio"],
  ]),
  unidad(6, 2, "Cómo se ve en la práctica", [
    ["u4l1", "Abrir tu primera cuenta de inversión"],
    ["u4l2", "Comisiones: el ladrón silencioso"],
    ["u4l3", "Aportar cada mes (DCA)"],
    ["u4l4", "Rebalancear: regresa a tu plan"],
  ]),
  unidad(7, 3, "Seguros sin letra chica", [
    ["sg1", "Las palabras de tu póliza"],
    ["sg2", "Seguro de gastos médicos sin sorpresas"],
    ["sg3", "Seguro de auto: qué cubre cada nivel"],
    ["sg4", "Seguro de vida: temporal, vitalicio y dotal"],
    ["sg5", "Tu casa, y cómo reclamar un seguro"],
  ]),
  unidad(8, 3, "Tu retiro: AFORE y PPR", [
    ["u6l3", "AFORE o invertir por tu cuenta"],
    ["rt1", "Tu AFORE por dentro"],
    ["rt2", "Aportaciones voluntarias: poquito y siempre"],
    ["rt3", "PPR: tu plan personal de retiro"],
    ["rt4", "PPR: impuestos y letra chica"],
    ["rt5", "Sacar dinero de tu AFORE por desempleo"],
  ]),
  unidad(9, 4, "Las trampas", [
    ["u5l1", "Señales de una estafa"],
    ["es4", "WhatsApp robado y comprobantes falsos"],
    ["es3", "Préstamos por app: los montadeudas"],
    ["es5", "Empleo fácil y amor en línea"],
    ["es1", "Pirámide, Ponzi y multinivel: no son lo mismo"],
    ["u5l3", "Influencers de dinero fácil"],
    ["es2", "Ya caí: qué hacer paso a paso"],
  ]),
  unidad(10, 4, "Tu cabeza y tu plan", [
    ["u5l2", "Miedo a quedarte fuera y pánico"],
    ["u5l4", "Las trampas de tu mente"],
    ["u6l1", "Arma tu regla simple"],
    ["u6l2", "Impuestos: lo básico"],
    ["u6l4", "Repaso: el orden de tu dinero"],
  ]),
  unidad(11, 5, "Cómo nació cripto y qué tipos hay", [
    ["u7l1", "Tu dinero ya es 90% digital"],
    ["u7l2", "Los 4 tipos de dinero digital"],
    ["hc1", "Quién creó Bitcoin y por qué"],
    ["u7l12", "Blockchain: una libreta que todos pueden ver"],
    ["hc2", "Cómo nacen las monedas: minería y validación"],
    ["u7l13", "Bitcoin, Ethereum, stablecoins y monedas meme"],
    ["hc3", "El mapa de las criptos: qué tipo es cada una"],
  ]),
  unidad(12, 5, "Quién controla tu dinero digital", [
    ["u7l3", "CBDC: cuando el gobierno hace su propia cripto"],
    ["u7l4", "El riesgo de que todo sea digital y rastreable"],
    ["u7l5", "Cómo no depender de un solo sistema"],
    ["u7l6", "Wallets: tu wallet vs. tu cuenta en un exchange"],
    ["u7l7", "Si no tienes la llave, no es tuyo"],
    ["u7l11", "Exchange, wallet o dinero del gobierno"],
    ["hc4", "Formas de participar, de menos a más riesgo"],
  ]),
  unidad(13, 5, "Mover cripto sin perderla", [
    ["u7l9", "Práctica: abre tu propia wallet"],
    ["u7l10", "Práctica: abre una cuenta en un exchange"],
    ["u8l3", "Comprar cripto y mandarla a tu wallet"],
    ["u8l4", "Redes y direcciones: el error que no tiene reversa"],
    ["u8l8", "De cripto a pesos: cómo sacar tu dinero"],
    ["u8l9", "Impuestos en cripto: guarda tus registros"],
  ]),
  unidad(14, 6, "Divisas, materias primas y trading", [
    ["tr1", "Divisas: por qué sube y baja el dólar"],
    ["tr3", "Materias primas: oro, petróleo y maíz"],
    ["tr4", "Trading contra invertir"],
    ["tr2", "Forex: el mercado de monedas"],
    ["tr5", "CFD y opciones binarias: la azotea"],
    ["tr6", "Cómo saber si una plataforma es real"],
  ]),
  unidad(15, 6, "Comprar o apostar: spot y perpetuos", [
    ["u9l1", "Spot: comprar y ya"],
    ["u8l5", "Ver números en rojo sin entrar en pánico"],
    ["u9l2", "Perpetuos: apostar al precio sin comprar"],
    ["u9l3", "Long y short: ganar cuando sube o cuando baja"],
    ["u9l4", "Comisiones: lo que pagas sin notarlo"],
  ]),
  unidad(16, 6, "Tus órdenes, paso a paso", [
    ["u10l5", "Leer una gráfica sin adivinar"],
    ["u10l1", "Tipos de orden: mercado, límite, stop"],
    ["u10l2", "Decide tu salida antes de entrar"],
    ["u10l6", "Cuánto arriesgar en cada operación"],
    ["u10l4", "Precio de entrada y ganancia real"],
    ["u10l3", "Comprar en partes: Scale y TWAP"],
  ]),
  unidad(17, 7, "Dinero prestado: el riesgo que la gente ignora", [
    ["u11l1", "Operar con dinero prestado"],
    ["u11l2", "Funding: el pago que casi nadie ve"],
    ["u11l3", "Liquidación: cuando te sacan de la operación"],
    ["u11l4", "¿Cuánto tiene que bajar para sacarte?"],
  ]),
  unidad(18, 7, "Que tu cripto trabaje por ti", [
    ["u12l1", "Robots que compran y venden (grid bots)"],
    ["u12l2", "Vaults: la alcancía compartida"],
    ["u12l3", "Staking: te pagan por dejarla quieta"],
    ["u12l4", "Copiar a otra persona (copy trading)"],
  ]),
  unidad(19, 7, "Riesgos reales y letra chica", [
    ["u14l1", "Los 4 riesgos que sí existen"],
    ["u14l2", "Estafas específicas de cripto"],
    ["u14l4", "Leer los términos y el aviso de riesgos"],
  ]),
  unidad(20, 7, "Tu plan para operar con cabeza", [
    ["u15l1", "Lo que ya sabes también sirve en cripto"],
    ["u15l2", "Tu lista antes de la primera compra"],
    ["u15l3", "Errores de principiante"],
    ["u15l4", "Repaso: tu plan completo"],
  ]),
];

export const TODAS = UNIDADES.flatMap((u) => u.lecciones.map((l) => ({ ...l, unidad: u })));
export const leccionesDeBloque = (n) => TODAS.filter((l) => l.unidad.bloque === Number(n));

// La que sigue: después de la más avanzada, o si no, la primera que falte.
// Las lecciones que se agregan en medio no regresan a quien ya pasó por ahí.
export function siguienteDe(hechas) {
  const tope = TODAS.reduce((m, l, i) => (hechas.has(l.id) ? i : m), -1);
  return TODAS.find((l, i) => i > tope && !hechas.has(l.id)) || TODAS.find((l) => !hechas.has(l.id));
}

// ids con contenido de producción real (teoría + preguntas) ya escrito —
// ver contenido/MAPA_PRODUCCION.md. El resto se muestra como "Próximamente",
// nunca se inventa contenido que todavía no existe (regla #2/#7).
export const LECCIONES_CON_CONTENIDO = new Set(
  TODAS.map((l) => l.id)
);
