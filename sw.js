// Keeps a copy of the game so it opens without internet.
// Always tries the newest version first, and uses the saved copy only when offline.
const SAVED = 'bird-tag-2';
const FILES = ['./', 'three.module.min.js', 'peerjs.min.js', 'caveat-brush.woff2', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(SAVED).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('bird-tag-') && n !== SAVED).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(SAVED).then(c => c.put(key, copy))); }
    return r;
  }).catch(() => caches.match(key).then(r => r || Response.error())));
});
