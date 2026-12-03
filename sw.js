const CACHE_NAME = 'transprix-douala-v18';

const ASSETS = [
  './',
  'index.html',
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

// Installation : mise en cache des fichiers, même si un fichier optionnel manque.
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      await Promise.all(
        ASSETS.map(async (asset) => {
          try {
            await cache.add(new Request(asset, { cache: 'reload' }));
          } catch (error) {
            console.warn('Fichier non mis en cache :', asset);
          }
        })
      );

      await self.skipWaiting();
    })()
  );
});

// Activation : suppression des anciennes versions TransPrix uniquement.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter((key) =>
            key.startsWith('transprix-douala-') &&
            key !== CACHE_NAME
          )
          .map((key) => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

// Gestion hors connexion.
self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Ne jamais intercepter les services externes.
  if (url.origin !== self.location.origin) return;

  // Ne traiter que les ressources de TransPrix.
  if (!url.pathname.startsWith(APP_SCOPE)) return;

  // Navigation : Internet d'abord, puis page enregistrée hors connexion.
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);

          if (response && response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(INDEX_URL, response.clone());
          }

          return response;
        } catch (error) {
          const cachedPage = await caches.match(INDEX_URL);

          if (cachedPage) return cachedPage;

          return new Response(
            'TransPrix : page indisponible hors connexion. Ouvrez le site une première fois avec Internet.',
            {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            }
          );
        }
      })()
    );

    return;
  }

  // Ressources statiques : réseau d'abord, cache en secours.
  const isStaticFile =
    request.destination === 'script' ||
    request.destination === 'style' ||
    request.destination === 'image' ||
    request.destination === 'font' ||
    /\.(js|css|svg|png|jpe?g|webp|json)$/i.test(url.pathname);

  if (!isStaticFile) return;

  event.respondWith(
    (async () => {
      try {
        const response = await fetch(request);

        if (response && response.ok && response.type === 'basic') {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }

        return response;
      } catch (error) {
        const cachedFile = await caches.match(request);

        if (cachedFile) return cachedFile;

        return new Response('Ressource indisponible hors connexion.', {
          status: 503
        });
      }
    })()
  );
});
