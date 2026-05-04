const CACHE_NAME = 'impostor-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.png',
  './POP2.0.mp3',
  './bg_music.mp3',
  './Intro.mp4'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
