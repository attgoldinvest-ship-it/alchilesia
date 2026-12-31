"use client";

export function esStandalone() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

export function sistema() {
  if (typeof navigator === "undefined") return "otro";
  const ua = navigator.userAgent;
  // El iPad se presenta como Mac; se distingue porque tiene pantalla táctil.
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  return /android/i.test(ua) ? "android" : "compu";
}

// WhatsApp, Instagram, Facebook, TikTok… abren los enlaces en su propio
// navegador: ahí Google no deja iniciar sesión y la app no se puede instalar.
export function dentroDeOtraApp() {
  if (typeof navigator === "undefined" || esStandalone()) return false;
  const ua = navigator.userAgent;
  if (/FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|MicroMessenger|TikTok|musical_ly|BytedanceWebview|Snapchat|; wv\)/i.test(ua)) return true;
  return /iphone|ipad|ipod/i.test(ua) && /AppleWebKit/i.test(ua) && !/Safari\//i.test(ua);
}
