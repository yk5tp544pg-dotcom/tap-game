/* Keeps a copy of the game on the phone so it opens without internet.
   When there is internet, it always gets the newest version first. */

const COPY = "snack-blob";
const FILES = ["./", "index.html", "style.css", "levels.js", "art.js", "sounds.js", "game.js",
               "manifest.webmanifest", "icon-180.png", "icon-512.png"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(COPY).then(c => c.addAll(FILES)));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const copies = await caches.open(COPY);
    try {
      const fresh = await fetch(e.request);
      if (fresh.ok) copies.put(e.request, fresh.clone());
      return fresh;
    } catch (offline) {
      return (await copies.match(e.request, { ignoreSearch: true })) || Response.error();
    }
  })());
});
