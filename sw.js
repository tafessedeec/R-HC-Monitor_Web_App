const APP = 'monitor-app-v1', TILES = 'monitor-tiles-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url), tile = /tile\.openstreetmap\.org|arcgisonline\.com/.test(u.host);
  if (!tile && u.origin !== location.origin) return;
  e.respondWith(caches.open(tile ? TILES : APP).then(async c => {
    const hit = await c.match(e.request);
    if (tile && hit) return hit;
    try {
      const r = await fetch(e.request);
      if (r.ok) {
        await c.put(e.request, r.clone());
        if (tile) c.keys().then(k => k.slice(0, -600).forEach(x => c.delete(x)));
      }
      return r;
    } catch (x) { if (hit) return hit; throw x; }
  }));
});
