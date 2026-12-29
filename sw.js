// Hors ligne : le réseau d'abord, la copie locale sinon.
const CACHE = 'babel-v7';
const FILES = ['./', 'app.js', 'contenu.js', 'contenu2.js', 'pods.js', 'jeu.js', 'aventure.js', 'cartes.js', 'defis.js', 'style.css', 'manifest.webmanifest', 'fonts/bricolage.woff2', 'fonts/figtree.woff2', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('babel-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), key = e.request.mode === 'navigate' ? './' : e.request;
    try {
      const r = await fetch(e.request, { cache: 'no-cache', signal: AbortSignal.timeout(4000) });
      if (r.ok) c.put(key, r.clone());
      return r;
    } catch { return (await c.match(key)) || Response.error(); }
  })());
});
