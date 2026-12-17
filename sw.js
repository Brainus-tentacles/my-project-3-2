const CACHE_NAME = 'hearthscale-pwa-v20';
const CORE_ASSETS = [
  './',
  './index.html',
  './download.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icons/logo.jpg',
  './icons/favicon-32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './assets/app-background.jpg',
  './assets/knot-weave-background.jpg',
  './assets/kw-main-1-hero.jpg',
  './assets/kw-main-2-vibe.jpg',
  './assets/kw-main-3-qa.jpg',
  './assets/kw-main-4-scale.jpg',
  './assets/kw-main-5-partners.jpg',
  './assets/kw-module-1-moments.png',
  './assets/kw-module-2-vault.png',
  './assets/kw-module-3-notes.png',
  './assets/kw-module-4-checkins.png',
  './assets/kw-module-5-wishes.png',
  './assets/kw-module-6-aria.png',
  './assets/kw-avatar-kadee.jpg',
  './assets/kw-avatar-wayne.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Never intercept API calls, APK downloads, SSE streams, or external cloud sync endpoints
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/') || url.pathname.endsWith('.apk')) {
    return;
  }

  // Network-first so app updates arrive immediately, with offline cache fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const data = event.notification?.data || {};
  const targetUrl = './#view=partners';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.postMessage({
            type: 'open-knot-weave',
            pairKey: data.pairKey || null,
            alertId: data.alertId || null,
          });
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
