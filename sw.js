// Service worker do App Vistoria. Suba VERSAO a cada publicação.
const VERSAO = 'vv-p2-10b';
const ARQUIVOS = ['./', './index.html', './manifest.webmanifest', './jspdf.umd.min.js',
  './inter-latin-400-normal.woff2', './inter-latin-500-normal.woff2', './inter-latin-600-normal.woff2',
  './source-serif-4-latin-400-normal.woff2', './source-serif-4-latin-500-normal.woff2', './source-serif-4-latin-600-normal.woff2',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(fetch(r.url, {cache: 'no-cache', credentials: 'same-origin'}).then(resp => { const cp = resp.clone(); caches.open(VERSAO).then(c => c.put('./index.html', cp)); return resp; }).catch(() => caches.match('./index.html'))); return; }
  e.respondWith(caches.match(r, {ignoreSearch: true}).then(c => c || fetch(r)));
});
