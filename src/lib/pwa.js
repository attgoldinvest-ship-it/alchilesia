"use client";

export function registrarServiceWorker() {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
  const registrar = () => {
    navigator.serviceWorker.register("/sw.js").catch((e) => console.warn("SW:", e.message));
  };
  // React monta después de "load": si ya pasó, se registra de una vez.
  if (document.readyState === "complete") registrar();
  else window.addEventListener("load", registrar, { once: true });
}
