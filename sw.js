// Keeps a copy of the app on the phone, so it opens without a connection. Online it always takes the newest files.
'use strict';
const STORE = 'pdf-reader';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-style.js', 'icon-180.png', 'icon-512.png', 'icons/detailed-180.png', 'icons/soft-180.png', 'icons/glass-180.png', 'lib/pdf.min.js', 'lib/pdf.worker.min.js'];

self.addEventListener('install', e => e.waitUntil(caches.open(STORE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const store = await caches.open(STORE);
    const stop = new AbortController(), wait = setTimeout(() => stop.abort(), 4000);
    try {
      const fresh = await fetch(e.request.url, { cache: 'no-cache', signal: stop.signal });
      if (!fresh.ok) throw new Error(fresh.status);
      await store.put(e.request, fresh.clone());
      return fresh;
    } catch (x) {
      return await store.match(e.request, { ignoreSearch: true }) || Response.error();
    } finally { clearTimeout(wait); }
  })());
});