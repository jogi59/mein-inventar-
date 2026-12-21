importScripts(
  'https://cdn.pushwoosh.com/webpush/v3/pushwoosh-service-worker.js'
  + self.location.search
);

const CACHE = 'inventar-v3';

const OFFLINE_DATEIEN = [
  './',
  './index.html',
  './manifest.webmanifest',
  './supabase.js',
  './zxing-browser.min.js'
];

self.addEventListener('install', event => {

  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(OFFLINE_DATEIEN))
      .then(() => self.skipWaiting())
  );

});

self.addEventListener('activate', event => {

  event.waitUntil(

    caches.keys().then(keys =>

      Promise.all(

        keys
          .filter(key =>
            key.startsWith('inventar-') &&
            key !== CACHE
          )
          .map(key => caches.delete(key))

      )

    ).then(() => self.clients.claim())

  );

});

self.addEventListener('fetch', event => {

  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {

    event.respondWith(

      fetch(event.request)

        .then(async response => {

          if (!response.ok) {
            throw new Error('Netzwerkfehler');
          }

          const cache = await caches.open(CACHE);

          await cache.put(
            './index.html',
            response.clone()
          );

          return response;

        })

        .catch(async () => {

          const cache = await caches.open(CACHE);

          return (
            await cache.match('./index.html')
          ) || Response.error();

        })

    );

    return;

  }

  const offlineDatei = OFFLINE_DATEIEN.find(datei =>
    new URL(datei, self.registration.scope).href
      === url.href
  );

  if (!offlineDatei) return;

  event.respondWith(

    caches.open(CACHE).then(async cache => {

      const gespeichert =
        await cache.match(offlineDatei);

      if (gespeichert) {
        return gespeichert;
      }

      const response = await fetch(event.request);

      if (response.ok) {

        await cache.put(
          offlineDatei,
          response.clone()
        );

      }

      return response;

    })

  );

});
