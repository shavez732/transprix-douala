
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

function comparerVersionsCache(a, b) {
  const numeroA = Number((a.match(/v(\d+)$/) || [])[1] || 0);
  const numeroB = Number((b.match(/v(\d+)$/) || [])[1] || 0);
  return numeroB - numeroA;
}

// INSTALLATION : CHAQUE FICHIER EST MIS À JOUR INDÉPENDAMMENT.
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const anciensCaches = (await caches.keys())
      .filter(key => key.startsWith('transprix-douala-') && key !== CACHE_NAME)
      .sort(comparerVersionsCache);

    for (const asset of ASSETS) {
      const url = new URL(asset, self.registration.scope);
      let fichierMisAJour = false;

      // 1. Essayer d'abord de télécharger la nouvelle version.
      try {
        const response = await fetch(new Request(url, { cache: 'reload' }));

        if (response && response.ok) {
          await cache.put(url, response.clone());
          fichierMisAJour = true;
        } else {
          console.warn('Nouvelle version indisponible :', asset, response && response.status);
        }
      } catch (error) {
        console.warn('Téléchargement impossible :', asset, error);
      }

      // 2. Si le téléchargement échoue, reprendre ce fichier
      // depuis le cache précédent.
      if (!fichierMisAJour) {
        for (const ancienNomCache of anciensCaches) {
          try {
            const ancienCache = await caches.open(ancienNomCache);
            const ancienneCopie = await ancienCache.match(url, { ignoreSearch: true });

            if (ancienneCopie) {
              await cache.put(url, ancienneCopie.clone());
              fichierMisAJour = true;
              console.warn('Ancienne copie conservée pour :', asset, 'depuis', ancienNomCache);
              break;
            }
          } catch (error) {
            console.warn('Impossible de récupérer l’ancienne copie :', asset, ancienNomCache, error);
          }
        }
      }

      // 3. Un fichier manquant ne bloque pas les autres.
      if (!fichierMisAJour) {
        console.warn('Fichier absent de tous les caches :', asset);
      }
    }

    await self.skipWaiting();
  })());
});

// ACTIVATION : SUPPRESSION DES ANCIENS CACHES.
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

// GESTION DES REQUÊTES.
self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(APP_SCOPE)) return;

  // PAGES HTML : NETWORK-FIRST.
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
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;

        const fallback = await cache.match(INDEX_URL);
        return fallback || new Response(
          'TransPrix : page indisponible hors connexion. Ouvrez le site une première fois avec Internet.',
          {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          }
        );
      }
    })());

    return;
  }

  // RESSOURCES STATIQUES : CACHE-FIRST.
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
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        }
      );
    }
  })());
});
