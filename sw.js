const NAMA_CACHE = "awas-boncos-cache-v1";
const ASET_UTAMA = ["./", "./index.html", "./manifest.json", "./icon.png"];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(NAMA_CACHE).then((cache) => cache.addAll(ASET_UTAMA))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Mengutamakan versi terbaru dari internet, pakai cache jika sedang offline
self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request)
      .then((responBaru) => {
        const salinan = responBaru.clone();
        caches.open(NAMA_CACHE).then((cache) => cache.put(event.request, salinan));
        return responBaru;
      })
      .catch(() => caches.match(event.request))
  );
});
