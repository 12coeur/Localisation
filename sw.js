const CACHE = "position-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./stylevideo.css",
  "./style.css",
  "./Regulation.css",
  "./favicon.ico",
  "./Images/icone.png",
  "./Images/position-192x192.png",
  "./Images/position-512x512.png",
  "./Images/maskable-192x192.png",
  "./Images/maskable-512x512.png",
  "./Images/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
