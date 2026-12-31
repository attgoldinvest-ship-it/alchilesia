// Diccionario de la app: [palabra, definición, otras formas en que aparece].
// En las lecciones, estas palabras se pueden tocar para ver qué significan.
const G = [
  ["Prima","Lo que pagas por un seguro, casi siempre cada año.",[]],
  ["Suma asegurada","Lo máximo que te paga un seguro.",[]],
  ["Exclusiones","Lo que tu seguro NO cubre. Viene escrito en el contrato.",[]],
  ["Coaseguro","El porcentaje que pagas tú después del deducible.",[]],
  ["Preexistencia","Una enfermedad que ya tenías antes de contratar el seguro.",[]],
  ["Póliza","El contrato de tu seguro.",["pólizas"]],
  ["PPR","Plan Personal de Retiro: una cuenta para ahorrar hasta los 65 años.",[]],
  ["RESICO","Una forma de pagar impuestos para quien gana por su cuenta. Paga menos, pero no usa deducciones personales.",[]],
  ["Semanas cotizadas","Las semanas que trabajaste registrado en el IMSS. Cuentan para tu pensión.",[]],
  ["Udibono","Préstamo al gobierno que sube junto con la inflación.",["udibonos"]],
  ["BONDDIA","Fondo de cetesdirecto que puedes sacar cualquier día hábil.",[]],
  ["Crowdfunding","Juntar dinero de muchas personas para prestarlo o para un proyecto.",[]],
  ["Divisa","El dinero de otro país.",["divisas"]],
  ["Forex","Mercado donde se compran y venden monedas de distintos países.",[]],
  ["Materia prima","Algo que se saca de la tierra o se cultiva: oro, petróleo, maíz.",["materias primas"]],
  ["CFD","Contrato que sigue un precio sin que seas dueño de nada. Casi siempre usa dinero prestado.",[]],
  ["Opción binaria","Apuesta a que un precio subirá o bajará en minutos. Si fallas, pierdes todo lo que pusiste.",["opciones binarias"]],
  ["Ponzi","Fraude que paga a los viejos con el dinero de los nuevos.",[]],
  ["Halving","Cada cuatro años, más o menos, el premio por minar Bitcoin baja a la mitad.",[]],
  ["Token","Cripto que vive en la red de otra moneda.",["tokens"]],
  ["NFT","Certificado digital único. No es una moneda.",[]],
  ["Acción", "Un pedacito de una empresa. Si la empresa vale más, tu pedacito también.", ["acciones"]],
  ["Afore", "La cuenta donde se junta tu dinero para cuando te retires.", ["afores"]],
  ["Apalancamiento", "Operar con dinero prestado. Con 10x, $100 tuyos mueven $1,000: ganas o pierdes 10 veces más rápido.", ["apalancarte", "apalancado"]],
  ["Autocustodia", "Guardar tu cripto tú, sin que otra empresa la tenga.", []],
  ["Bitcoin", "La primera criptomoneda. Nadie la controla y su precio cambia mucho.", []],
  ["Blockchain", "Una libreta de movimientos copiada en miles de computadoras. Nadie puede borrar lo ya escrito.", ["cadena de bloques"]],
  ["Bono", "Un préstamo que le haces a un gobierno o a una empresa. Te pagan intereses.", ["bonos"]],
  ["Buró de Crédito", "El registro de cómo has pagado tus créditos. Los bancos lo ven antes de prestarte.", ["buró"]],
  ["CBDC", "Dinero digital que emite el banco central de un país.", []],
  ["CETES", "Un préstamo que le haces al gobierno de México. Al terminar el plazo te regresa tu dinero más un interés.", []],
  ["CNBV", "La autoridad que vigila a los bancos y financieras en México.", []],
  ["Comisión", "Lo que te cobran por usar un servicio o hacer una operación.", ["comisiones"]],
  ["CONDUSEF", "La oficina del gobierno que ayuda y defiende a quien usa bancos. Es gratis.", []],
  ["Custodia", "Quién guarda tu dinero o tu cripto: tú o una empresa.", []],
  ["Diversificar", "Repartir tu dinero en varias inversiones, para que una sola no te hunda.", ["diversificación"]],
  ["Dividendo", "La parte de la ganancia que algunas empresas reparten a sus dueños.", ["dividendos"]],
  ["Enganche", "Lo que pagas al inicio cuando compras algo a crédito.", []],
  ["Estado de cuenta", "El documento donde tu banco pone cuánto gastaste, cuánto debes y cuándo pagar.", []],
  ["ETF", "Una canasta con muchas empresas que se compra como si fuera una sola.", ["etfs"]],
  ["Exchange", "Una página o app donde se compra y se vende cripto.", ["exchanges", "cex"]],
  ["FIBRA", "Junta dinero de muchas personas para comprar plazas u oficinas, y reparte las rentas.", ["fibras"]],
  ["FOMO", "El miedo a quedarte fuera. Te empuja a comprar cuando ya subió mucho.", []],
  ["Fondo de emergencia", "Dinero guardado para imprevistos: de 3 a 6 meses de tus gastos básicos.", []],
  ["Fondo indexado", "Una inversión que copia a un grupo grande de empresas, sin adivinar cuál ganará.", ["fondos indexados"]],
  ["Frase semilla", "Las 12 o 24 palabras que abren tu wallet. Quien las tenga, tiene tu dinero.", []],
  ["Funding", "Un pago que se hacen entre sí quienes tienen un perpetuo abierto.", ["funding rate"]],
  ["Horizonte", "Cuánto tiempo falta para que necesites ese dinero.", ["horizonte de tiempo"]],
  ["Inflación", "Cuando los precios suben y tu dinero alcanza para menos.", []],
  ["Interés compuesto", "Ganar intereses también sobre los intereses que ya ganaste.", []],
  ["IPAB", "Protege tu dinero si quiebra un banco, hasta unos $3.5 millones.", []],
  ["ISR", "El impuesto que pagas por lo que ganas.", []],
  ["KYC", "La revisión de identidad: te piden identificación para abrir la cuenta.", []],
  ["Líquido", "Que lo puedes convertir en efectivo rápido y sin perder.", ["liquidez"]],
  ["Liquidación", "La plataforma cierra tu operación sola porque ya casi no te queda dinero en ella.", ["liquidado"]],
  ["Llave privada", "La clave secreta que permite mover tu cripto. No se comparte con nadie.", []],
  ["Long", "Apostar a que el precio sube.", []],
  ["Margen", "El dinero tuyo que pones como garantía cuando operas con préstamo.", []],
  ["Moneda meme", "Una cripto que nace de un chiste. Puede llegar a valer casi cero.", ["monedas meme"]],
  ["Perpetuo", "Un contrato que sigue el precio de algo sin que lo compres. No tiene fecha de fin.", ["perpetuos", "perp"]],
  ["Plusvalía", "Lo que sube de valor una propiedad con el tiempo.", []],
  ["PnL", "Tu ganancia o pérdida en una operación.", []],
  ["PROSOFIPO", "Protege tu dinero si quiebra una SOFIPO, hasta unos $220,000.", []],
  ["Rebalancear", "Volver a tu mezcla original: vender un poco de lo que creció y comprar de lo que se quedó atrás.", ["rebalanceo"]],
  ["Rendimiento", "Lo que gana tu inversión, casi siempre dicho en porcentaje al año.", ["rendimientos"]],
  ["Short", "Apostar a que el precio baja.", []],
  ["SOFIPO", "Una financiera más chica que un banco, autorizada para guardar tu ahorro.", ["sofipos"]],
  ["Spot", "Comprar de verdad: pagas y la cripto es tuya.", []],
  ["Stablecoin", "Una cripto que busca valer siempre lo mismo, casi siempre un dólar.", ["stablecoins"]],
  ["Staking", "Apartar tu cripto para ayudar a que una red funcione, a cambio de una recompensa.", []],
  ["Stop Loss", "Una orden que cierra tu operación cuando llegas a la pérdida máxima que aceptaste.", []],
  ["Swap", "Cambiar una cripto por otra.", []],
  ["Take Profit", "Una orden que cierra tu operación cuando llegas a la ganancia que querías.", []],
  ["Tasa", "El porcentaje que te pagan o te cobran, casi siempre al año.", ["tasas"]],
  ["Vault", "Una alcancía compartida: otra persona o un programa maneja el dinero de todos.", ["vaults"]],
  ["Volatilidad", "Qué tanto sube y baja un precio.", ["volátil"]],
  ["Wallet", "La app o aparato que guarda las llaves de tu cripto.", ["wallets"]],
];

export const GLOSARIO = G.map(([palabra, definicion]) => ({ palabra, definicion }));

const POR_FORMA = new Map(G.flatMap(([p, d, otras]) => [p, ...otras].map((f) => [f.toLowerCase(), { palabra: p, definicion: d }])));
const FORMAS = [...POR_FORMA.keys()].sort((a, b) => b.length - a.length).join("|");

// Parte un texto en pedazos; los que son una palabra del diccionario traen `termino`.
// `vistos` evita marcar dos veces la misma palabra en la pantalla.
export function partirPorTerminos(texto, vistos) {
  const re = new RegExp(`(^|[^\\p{L}\\d])(${FORMAS})(?![\\p{L}\\d])(?! (?:para|de (?:maniobra|error)))`, "giu"); // sin "lookbehind" (no existe en iPhone viejos) ni "margen de error"
  const partes = [];
  let desde = 0;
  for (let m; (m = re.exec(texto)); ) {
    const termino = POR_FORMA.get(m[2].toLowerCase());
    if (!termino || vistos.has(termino.palabra)) continue;
    vistos.add(termino.palabra);
    const ini = m.index + m[1].length;
    if (ini > desde) partes.push({ texto: texto.slice(desde, ini) });
    partes.push({ texto: m[2], termino });
    desde = ini + m[2].length;
  }
  if (desde < texto.length) partes.push({ texto: texto.slice(desde) });
  return partes;
}
