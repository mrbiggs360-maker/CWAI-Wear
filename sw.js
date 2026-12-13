const C = 'cwai-wear-v1.9.5', A = ['./', './index.html', './manifest.json'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(A)));
});
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.map(x => x !== C && caches.delete(x)))).then(() => self.clients.claim())
));
