const cachePrefix = "saju-app-";
const cacheName = cachePrefix + "v2";
const files = [
  "/",
  "/saju.css?v=celestial",
  "/saju.mjs?v=pdf-download",
  "/calculate.mjs",
  "/readings.mjs",
  "/result-pdf.mjs",
  "/account.mjs",
  "/install.mjs",
  "/manifest.webmanifest",
  "/icons/saju-192.png",
  "/icons/saju-512.png",
  "/vendor/lunar.js",
  "/vendor/korean/dist/korean-lunar-calendar.mjs"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName)
      .map(key => caches.delete(key))
  )));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  const home = request.mode === "navigate" && url.pathname === "/";
  const path = url.pathname + url.search;
  if (!home && !files.includes(path)) return;
  event.respondWith(fetch(request).catch(async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(home ? "/" : request)) ?? Response.error();
  }));
});
