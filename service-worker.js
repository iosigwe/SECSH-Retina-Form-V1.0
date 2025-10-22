const CACHE_NAME = 'shalom-retina-v9-final2';
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/assets/shalom_logo.png',
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(caches.match(event.request).then(resp => {
    return resp || fetch(event.request).then(response => {
      try { caches.open(CACHE_NAME).then(cache => cache.put(event.request, response.clone())); } catch(e){}
      return response;
    }).catch(() => caches.match('/index.html'));
  }));
});
