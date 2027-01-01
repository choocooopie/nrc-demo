const CACHE = 'nrc-demo-shell-v4';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './assets/icon.png', './assets/avatar.png', './assets/home-campaign.jpg',
  './assets/route-a.jpg', './assets/route-b.jpg', './assets/route-c.jpg',
  './assets/route-d.jpg', './assets/route-e.jpg', './assets/thumb-a.jpg',
  './assets/thumb-b.jpg', './assets/thumb-c.jpg', './assets/thumb-indoor.jpg',
  './assets/shoe.jpg'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok) { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); }
    return response;
  }).catch(() => caches.match('./index.html'))));
});
