const CACHE = 'study-buddy-v1';
const FILES = [
  './',
  './index.html',
  './style.css',
  './data.js',
  './app.js',
  './careerData.js',
  './career.js',
  './admin.js',
  './robot.jpg',
  './manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE ? caches.delete(k) : null))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
