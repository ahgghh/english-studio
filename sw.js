const CACHE_NAME = 'english-studio-v2.5.0';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon.svg',
  './css/styles.css',
  './js/app.js',
  './js/storage.js',
  './js/audio.js',
  './js/openrouter.js',
  './js/parentPanel.js',
  './js/curriculum/phonics.js',
  './js/curriculum/units.js',
  './js/curriculum/readings.js',
  './js/modes/soundEar.js',
  './js/modes/wordSpelling.js',
  './js/modes/speakScore.js',
  './js/modes/dailyReading.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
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
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;
  // Network-first so GitHub Pages updates appear immediately on first load; fallback to cache offline
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
