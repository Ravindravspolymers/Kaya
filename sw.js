/* KAYA service worker: works offline after the first open. Bump VER on every release. */
const VER = 'kaya-v1.3.0';
const CORE = ['./', 'index.html', 'styles.css', 'manifest.webmanifest', 'js/data.js', 'js/engine.js', 'js/store.js', 'js/ai.js', 'js/bodymap.js', 'js/app.js', 'vendor/xlsx.full.min.js', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VER).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.hostname.includes('deepseek.com') || u.hostname.includes('openai.com')) return; // AI calls never cached
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok && (u.origin === location.origin || u.hostname.includes('fonts.g'))) { const cp = res.clone(); caches.open(VER).then(c => c.put(e.request, cp)); }
    return res;
  }).catch(() => hit)));
});
