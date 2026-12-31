/* Hozaifa Abozaid Portfolio — Offline-Ready Network-First Service Worker */
const CACHE = 'hoz-portfolio-seo-2026-v16';
const PRECACHE = [
  '/',
  '/ar/',
  '/es/',
  '/manifest.webmanifest',
  '/assets/app/portfolio-app.css?v=nb16',
  '/assets/app/portfolio-app.js?v=nb16',
  '/assets/logo-light.svg?v=nb16',
  '/assets/logo-dark.svg?v=nb16',
  '/assets/me.jpg',
  '/llms.txt',
  '/profile.json',
  '/assets/fonts/cairo-500.woff2',
  '/assets/fonts/cairo-700.woff2',
  '/assets/fonts/cairo-900.woff2',
  '/assets/fonts/sg-500.woff2',
  '/assets/fonts/sg-700.woff2'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(cache =>
      Promise.allSettled(PRECACHE.map(url => cache.add(url)))
    )
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          event.waitUntil(caches.open(CACHE).then(c => c.put(req, clone)));
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then(hit => {
          if (hit) return hit;
          if (req.mode === 'navigate') {
            if (url.pathname.startsWith('/ar')) return caches.match('/ar/');
            if (url.pathname.startsWith('/es')) return caches.match('/es/');
            return caches.match('/');
          }
          return Response.error();
        })
      )
  );
});
