// Hält das Spiel auf dem Gerät bereit. VERSION setzt build-iphone.py; eine neue Version gilt ab dem übernächsten Start.
const LAGER = "idle-merge-1.12";
const DATEIEN = ["./", "index.html", "app.webmanifest", "symbol-180.png", "symbol-192.png", "symbol-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(n => Promise.all(n.filter(k => k.startsWith("idle-merge-") && k !== LAGER).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { if (e.request.method === "GET") e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(a => a || fetch(e.request))); });
