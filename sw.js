
const CACHE_NAME = 'transprix-douala-v27';

const ASSETS = [
  './',
  'index.html',
  'villes.html',
  'douala.js',
  'yaounde.js',
  'bafoussam.js',
  'garoua.js',
  'bertoua.js',
  'buea.js',
  'ebolowa.js',
  'bamenda.js',
  'ngaoundere.js',
  'maroua.js',
  'manifest.json',
  'icon.svg',
  'icon-192.png',
  'icon-512.png',
  'icon-512-maskable.png',
  'apple-touch-icon.png',
  'images/logo-transprix.png',
  'guide-transprix.pdf',
  'guide-transprix-en.pdf',
  'images/douala.jpg',
  'images/yaounde.jpg',
  'images/bafoussam.jpg',
  'images/garoua.jpg',
  'images/bertoua.jpg',
  'images/buea.jpg',
  'images/ebolowa.jpg',
  'images/bamenda.jpg',
  'images/ngaoundere.jpg',
  'images/maroua.jpg'
];

const APP_SCOPE = new URL('./', self.location.href).pathname;
const INDEX_URL = new URL('index.html', self.registration.scope).toString();

// INSTALLATION : LE NOUVEAU CACHE DOIT ÊTRE COMPLET
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    let cache;

    try {
      cache = await caches.open(CACHE_NAME);

      for (const asset of ASSETS) {
        const url = new URL(asset, self.registration.scope);

        const response = await fetch(new Request(url, {
          cache: 'reload'
        }));

        if (!response || !response.ok) {
          throw new Error(
            'Téléchargement impossible : ' + asset
          );
        }

        await cache.put(url, response);
      }

      // Le nouveau cache est complet : on peut prendre la relève.
      await self.skipWaiting();

    } catch (error) {
      // Installation annulée : suppression du cache incomplet.
      await caches.delete(CACHE_NAME);

      console.error(
        'Installation annulée : nouveau cache incomplet.',
        error
      );

      // Le navigateur conserve l'ancien service worker actif.
      throw error;
    }
  })());
});

// ACTIVATION : NETTOYAGE APRÈS INSTALLATION RÉUSSIE
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter(key =>
          key.startsWith('transprix-douala-') &&
          key !== CACHE_NAME
        )
        .map(key => caches.delete(key))
    );

    await self.clients.claim();
  })());
});

// CHARGEMENT DES PAGES ET DES RESSOURCES
self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(APP_SCOPE)) return;

  // PAGES HTML : NETWORK-FIRST
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);

      try {
        const response = await fetch(request);

        if (response && response.ok) {
          await cache.put(request, response.clone());

          if (url.pathname.endsWith('/')) {
            await cache.put(INDEX_URL, response.clone());
          }
        }

        return response;

      } catch (error) {
        const cached = await cache.match(request, {
          ignoreSearch: true
        });

        if (cached) return cached;

        const fallback = await cache.match(INDEX_URL);

        return fallback || new Response(
          'TransPrix : page indisponible hors connexion. Ouvrez le site une première fois avec Internet.',
          {
            status: 503,
            headers: {
              'Content-Type': 'text/plain; charset=utf-8'
            }
          }
        );
      }
    })());

    return;
  }

  // RESSOURCES STATIQUES : CACHE-FIRST
  const isStaticFile =
    request.destination === 'script' ||
    request.destination === 'style' ||
    request.destination === 'image' ||
    request.destination === 'font' ||
    /\.(js|css|svg|png|jpe?g|webp|json|pdf)$/i.test(url.pathname);

  if (!isStaticFile) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);

    if (cached) return cached;

    try {
      const response = await fetch(request);

      if (response && response.ok && response.type === 'basic') {
        await cache.put(request, response.clone());
      }

      return response;

    } catch (error) {
      return new Response(
        'Ressource indisponible hors connexion.',
        {
          status: 503,
          headers: {
            'Content-Type': 'text/plain; charset=utf-8'
          }
        }
      );
    }
  })());
});
