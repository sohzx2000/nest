// Serve from the phone first so the app opens without signal; refresh the copy in the background.
const CACHE = 'expenses-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const cache = caches.open(CACHE);
  const fresh = cache.then(c => fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }));
  e.respondWith(cache.then(c => c.match(e.request)).then(hit => hit || fresh));
  e.waitUntil(fresh.catch(() => {}));
});
