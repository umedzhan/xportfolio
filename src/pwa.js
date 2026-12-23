import { useSyncExternalStore } from "react";

// Brauzerning "ilova sifatida o'rnatish" taklifi — tugma/buyruq bosilguncha saqlab turiladi
let installEvent = null;
const listeners = new Set();
const set = (e) => {
  installEvent = e;
  listeners.forEach((l) => l());
};

export const canInstall = () => installEvent !== null;

export async function promptInstall() {
  const e = installEvent;
  if (!e) return;
  set(null); // hodisani faqat bir marta ishlatish mumkin
  await e.prompt();
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const useCanInstall = () => useSyncExternalStore(subscribe, canInstall);

export function setupPwa() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    set(e);
  });
  window.addEventListener("appinstalled", () => set(null));

  // Yangi deploy'dan keyin eski tab o'chgan JS faylni so'rasa — sahifani bir marta yangilaymiz
  window.addEventListener("vite:preloadError", (e) => {
    const last = Number(sessionStorage.getItem("reloadedAt") ?? 0);
    if (Date.now() - last < 10000) return;
    sessionStorage.setItem("reloadedAt", String(Date.now()));
    e.preventDefault();
    location.reload();
  });

  if (import.meta.env.PROD && "serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
  }
}
