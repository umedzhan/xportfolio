// Offline uchun service worker. Ro'yxat va versiyani scripts/prerender-meta.mjs build paytida qo'yadi.
// Sahifalar — avval tarmoq (yangi deploy darhol ko'rinadi), internet bo'lmasa kesh.
const VERSION = "__VERSION__";
const ASSETS = [/* __ASSETS__ */];
const CACHE = `portfolio-${VERSION}`;

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(["/", "/icons/logo.svg", ...ASSETS]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("portfolio-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const save = async (req, res) => {
  if (res.ok) await (await caches.open(CACHE)).put(req, res.clone());
  return res;
};

self.addEventListener("fetch", (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/_vercel/")) return;

  if (request.mode === "navigate") {
    // PDF va shu kabi fayllarga aralashmaymiz
    if (/\.\w+$/.test(url.pathname)) return;
    e.respondWith(
      fetch(request).catch(async () => (await caches.match(url.pathname)) ?? (await caches.match("/")) ?? Response.error()),
    );
    return;
  }
  if (/^\/(assets|images|icons)\//.test(url.pathname)) {
    e.respondWith(caches.match(request).then((hit) => hit ?? fetch(request).then((res) => save(request, res))));
  }
});
