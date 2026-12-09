// Panel del contador: siempre trae la versión más reciente; si no hay internet, muestra la última guardada.
const CACHE = 'checador-panel-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'icon-192.png']).catch(() => {}))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate' || !/\/(index\.html)?$/.test(new URL(e.request.url).pathname)) return;
  e.respondWith(fetch(e.request).then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put('./', copia)); return r; })
    .catch(() => caches.match('./')));
});
