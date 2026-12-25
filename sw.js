/* ScentDrift: einfacher Service Worker. Netz zuerst, immer beim Server nachgefragt,
   damit eine neue Version sofort erscheint. Zwischenspeicher nur als Reserve.
   Nur Dateien dieser Webseite werden bearbeitet, Karten, Wetter und Google nie. */
const C = 'scentdrift-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
      if (res.ok) { const k = res.clone(); caches.open(C).then(c => c.put(r, k)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match('./index.html')))
  );
});
