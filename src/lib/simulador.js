// Cálculo del simulador de las lecciones. El juego de tablero vive en juego.js.

// Supuestos de EJEMPLO, no tasas vigentes ni promesas. Se muestran en pantalla.
export const SUPUESTOS = { efectivo: 0, cetes: 7, fondo: 9, inflacion: 5 };

// Valor final de un monto inicial + aportación mensual, y cuánto compra en pesos de hoy.
export function proyectar({ inicial, mensual, anios, tasa, caidaFinal = 0 }) {
  const i = tasa / 100 / 12;
  const n = anios * 12;
  const crece = (1 + i) ** n;
  const aportes = i === 0 ? mensual * n : mensual * ((crece - 1) / i);
  const total = (inicial * crece + aportes) * (1 - caidaFinal);
  return { total, real: total / (1 + SUPUESTOS.inflacion / 100) ** anios };
}
