/* Keeps a copy of the game on the phone so it opens without internet.
   When there is internet, it always gets the newest version first. */

const COPY = "snack-blob";
const FILES = ["./", "index.html", "theme.js", "style.css", "levels.js", "art.js", "places.js", "ruins.js", "kingdom.js", "kingdomplay.js", "park.js", "parkplay.js", "harbor.js", "pirateplay.js", "sounds.js", "voices.js", "game.js",
               "wardrobe.js", "blob.js", "mustache.js", "costumes.js", "sunglasses.js", "curly.js", "chihuahua.js", "goatee.js", "catglasses.js", "bells.js", "heads.js", "specs.js", "aussie.js", "troupe.js", "dressup.js", "dressup.css", "progress.js", "treats.js", "stares.js", "scenes.js", "temple.js", "oddhouse.js", "camping.js", "island.js", "circus.js", "snowday.js", "toybox.js", "spooky.js", "space.js", "gags.js", "reactions.js", "personality.js", "acting.js", "skits.js", "cameos.js", "helpers.js", "teamwork.js", "title.js",
               "manifest.webmanifest", "icon-180.png", "icon-512.png"];

/* The recordings in the "voices" folder */
const VOICED = ["shaggy", "sunglasses", "mustache", "chihuahua", "curly", "goatee", "catglasses",
                "beard", "golfer", "wavy", "stubble", "redhead", "jolly", "specs", "aussie"];
for (const who of VOICED) for (const word of ["heck", "huh", "uhoh", "yum"]) FILES.push(`voices/${who}-${word}.mp3`);
const REALLY = [];                                         // the same list as in voices.js
for (const who of REALLY) FILES.push(`voices/${who}-really.mp3`);
FILES.push("voices/mustache-grunt.mp3", "voices/goatee-grunt.mp3");

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(COPY).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const copies = await caches.open(COPY);
    try {
      const fresh = await fetch(e.request, { cache: "no-cache" });   // always ask if there is a newer one
      if (fresh.ok) copies.put(e.request, fresh.clone());
      return fresh;
    } catch (offline) {
      return (await copies.match(e.request, { ignoreSearch: true })) || Response.error();
    }
  })());
});
