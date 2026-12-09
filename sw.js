// Panel del contador: siempre trae la versión más reciente (sin caché); si no hay internet, muestra la última guardada.
const CACHE = 'checador-panel-v2';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['icon-192.png']).catch(() => {}))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.mode !== 'navigate' || !/\/(index\.html)?$/.test(u.pathname)) return;
  e.respondWith(fetch(u.href, { cache: 'no-store', credentials: 'same-origin' })
    .then(r => { if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put('./', copia)); } return r; })
    .catch(() => caches.match('./')));
});
