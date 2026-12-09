const CACHE_NAME = 'english-studio-v5.0.1';
const AUDIO_CACHE_NAME = 'english-studio-static-voices-v4.1';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon.svg',
  './css/styles.css',
  './js/app.js',
  './js/vault.js',
  './js/storage.js',
  './js/cloudSync.js',
  './js/audio.js',
  './js/openrouter.js',
  './js/parentPanel.js',
  './js/curriculum/audioManifest.js',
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
      Promise.all(
        keys
          .filter(
            (k) =>
              k !== CACHE_NAME &&
              k !== AUDIO_CACHE_NAME &&
              k !== 'english-studio-persist-state-v3'
          )
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  // Immutable content-hashed static MP3 human voices: Cache-First for 0ms instant & offline playback!
  if (url.pathname.includes('/assets/audio/') && url.pathname.endsWith('.mp3')) {
    event.respondWith(
      caches.open(AUDIO_CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(event.request);
        if (cached) return cached;
        const res = await fetch(event.request);
        if (res && res.status === 200) {
          cache.put(event.request, res.clone());
        }
        return res;
      })
    );
    return;
  }

  // App code & HTML: Network-First so V3 updates appear immediately on iPad reload!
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
