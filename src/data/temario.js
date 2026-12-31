// Índice del curso para la app de React — resumen (títulos, conteos, ids de
// lección) derivado de ../../temario-maestro.txt, la fuente única real.
// NO duplica teoría ni preguntas (eso vive solo en contenido/produccion-*.js,
// que usa el prototipo HTML) — esto es solo lo necesario para pintar el
// camino/App Shell. Si el temario cambia, este archivo se actualiza a mano
// junto con él (regla #1 de reglas.txt: ojo con que no se desalineen).

export const BLOQUES = {
  1: { nombre: "Inversión tradicional", apodo: '"Con Cabeza"', color: "#FF6B2D" },
  2: { nombre: "Cripto funcional", apodo: null, color: "#4CC9F0" },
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
  unidad(4, 1, "Dónde puede vivir tu dinero", [
    ["u3l1", "CETES y cuentas de ahorro, paso a paso"],
    ["u3l2", "Fondos indexados / ETFs"],
    ["u3l3", "Acciones individuales"],
    ["u3l6", "Bonos, dividendos y FIBRAS: que te paguen seguido"],
    ["u3l4", "Bienes raíces"],
    ["u3l7", "¿Rentar o comprar casa?"],
    ["u3l5", "Cripto en tu portafolio"],
  ]),
  unidad(5, 1, "Cómo se ve en la práctica", [
    ["u4l1", "Abrir tu primera cuenta de inversión"],
    ["u4l2", "Comisiones: el ladrón silencioso"],
    ["u4l3", "Aportar cada mes (DCA)"],
    ["u4l4", "Rebalanceo"],
  ]),
  unidad(6, 1, "Las trampas", [
    ["u5l1", "Señales de estafa/pirámide"],
    ["u5l2", "FOMO y pánico"],
    ["u5l3", "Influencers de dinero fácil"],
    ["u5l4", "Sesgos mentales"],
  ]),
  unidad(7, 1, "Tu plan", [
    ["u6l1", "Arma tu regla simple"],
    ["u6l2", "Impuestos: lo básico"],
    ["u6l3", "Retiro: Afore vs. invertir por tu cuenta"],
    ["u6l4", "Repaso final + certificado"],
  ]),
  unidad(8, 2, "Qué es cripto y por qué importa", [
    ["u7l1", "Tu dinero ya es 90% digital"],
    ["u7l2", "Los 4 tipos de dinero digital"],
    ["u7l12", "Blockchain: una libreta que todos pueden ver"],
    ["u7l13", "Bitcoin, Ethereum, stablecoins y monedas meme"],
    ["u7l3", "CBDC: cuando el gobierno hace su propia cripto"],
    ["u7l4", "El riesgo de que todo sea digital y rastreable"],
    ["u7l5", "Cómo protegerte: efectivo, diversificación y autocustodia"],
    ["u7l6", "Wallets: tu wallet vs. tu cuenta en un exchange"],
    ["u7l7", "Not your keys, not your coins"],
    ["u7l11", "Centralizada vs. descentralizada vs. CBDC"],
  ]),
  unidad(9, 2, "Mover cripto sin perderla", [
    ["u7l9", "Práctica: abre tu wallet descentralizada de verdad"],
    ["u7l10", "Práctica: abre una cuenta en un exchange centralizado (CEX)"],
    ["u8l3", "Comprar cripto y mandarla a tu wallet"],
    ["u8l4", "Redes y direcciones: el error que no tiene reversa"],
    ["u8l8", "De cripto a pesos: cómo sacar tu dinero"],
    ["u8l9", "Impuestos en cripto: guarda tus registros"],
  ]),
  unidad(10, 2, "Spot vs. perpetuos", [
    ["u9l1", "Spot: comprar y ya"],
    ["u9l2", "Qué es un perpetuo (perp)"],
    ["u9l3", "Long y short: ganar cuando sube o cuando baja"],
    ["u8l5", "Ver números en rojo sin entrar en pánico"],
    ["u9l4", "Fees: el ladrón silencioso, versión cripto"],
  ]),
  unidad(11, 2, "Órdenes y ejecución", [
    ["u10l1", "Tipos de orden: mercado, límite, stop"],
    ["u10l5", "Leer una gráfica sin adivinar"],
    ["u10l2", "Take Profit / Stop Loss"],
    ["u10l3", "Scale Orders y TWAP: entrar/salir en partes"],
    ["u10l4", "Precio de entrada y ganancia real"],
    ["u10l6", "Cuánto arriesgar en cada operación"],
  ]),
  unidad(12, 2, "Margen y el riesgo que la gente ignora", [
    ["u11l1", "Margen y apalancamiento"],
    ["u11l2", "Funding Rate"],
    ["u11l3", "Liquidación"],
    ["u11l4", "Simulador de liquidación"],
  ]),
  unidad(13, 2, "Que tu cripto trabaje por ti", [
    ["u12l1", "Grid Bots"],
    ["u12l2", "Vaults"],
    ["u12l3", "Staking"],
    ["u12l4", "Copy Trading"],
  ]),
  unidad(14, 2, "Riesgos reales y letra chica", [
    ["u14l1", "Los 4 riesgos que sí existen"],
    ["u14l2", "Estafas específicas de cripto"],
    ["u14l4", "Leer los términos y el aviso de riesgos"],
  ]),
  unidad(15, 2, "Tu plan para operar con cabeza", [
    ["u15l1", "Comparativa final: tradicional vs. cripto"],
    ["u15l2", "Checklist antes de tu primera operación real"],
    ["u15l3", "Errores de principiante"],
    ["u15l4", "Repaso final + certificado"],
  ]),
];

export const TODAS = UNIDADES.flatMap((u) => u.lecciones.map((l) => ({ ...l, unidad: u })));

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
