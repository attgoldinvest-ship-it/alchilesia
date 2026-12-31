// Precios reales de Kraken (canal público, sin clave). Solo se leen: nunca se envía una orden.
// Devuelve { [id]: { precio, dia } } con lo que haya llegado; {} si no hay conexión.
export function leerPrecios(ids, espera = 5000) {
  return new Promise((listo) => {
    const r = {};
    let s;
    const fin = () => { clearTimeout(id); if (s) { s.onmessage = s.onclose = s.onerror = null; s.close(); } listo(r); };
    const id = setTimeout(fin, espera);
    try { s = new WebSocket("wss://ws.kraken.com/v2"); } catch { return fin(); }
    s.onopen = () => s.send(JSON.stringify({ method: "subscribe", params: { channel: "ticker", symbol: ids } }));
    s.onmessage = (ev) => {
      let m;
      try { m = JSON.parse(ev.data); } catch { return; }
      if (m.channel !== "ticker" || !Array.isArray(m.data)) return;
      for (const { symbol, last, change_pct: dia } of m.data) if (last > 0) r[symbol] = { precio: last, dia: Number.isFinite(dia) ? dia : 0 };
      if (ids.every((x) => r[x])) fin();
    };
    s.onclose = s.onerror = fin;
  });
}
