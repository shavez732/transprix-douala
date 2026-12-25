
const CACHE_NAME = 'transprix-douala-v31';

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

const DELAI_TELECHARGEMENT_INITIAL = 30000;
const DELAI_RECUPERATION = 15000;

function comparerVersionsCache(a, b) {
  const numeroA = Number((a.match(/v(\d+)$/) || [])[1] || 0);
  const numeroB = Number((b.match(/v(\d+)$/) || [])[1] || 0);
  return numeroB - numeroA;
}

async function telechargerEtMettreEnCache(cache, url, delai, asset) {
  const controller = new AbortController();
  let timer;

  const operation = (async () => {
    const response = await fetch(
      new Request(url, {
        cache: 'reload',
        signal: controller.signal
      })
    );

    if (!response || !response.ok) {
      throw new Error(
        'Réponse réseau incorrecte : ' +
        (response ? response.status : 'aucune réponse')
      );
    }

    await cache.put(url, response.clone());

    return true;
  })();

  const expiration = new Promise((resolve, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error('Délai dépassé : ' + asset));
    }, delai);
  });

  try {
    await Promise.race([operation, expiration]);
    return true;
  } finally {
    clearTimeout(timer);
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {

    await caches.delete(CACHE_NAME);

    const cache = await caches.open(CACHE_NAME);

    const anciensCaches = (await caches.keys())
      .filter(key =>
        key.startsWith('transprix-douala-') &&
        key !== CACHE_NAME
      )
      .sort(comparerVersionsCache);

    const resultats = await Promise.all(
      ASSETS.map(async (asset) => {
        const url = new URL(asset, self.registration.scope);

        try {
          await telechargerEtMettreEnCache(
            cache,
            url,
            DELAI_TELECHARGEMENT_INITIAL,
            asset
          );

          return {
            asset: asset,
            url: url,
            reussi: true
          };

        } catch (error) {
          console.warn(
            'Échec du téléchargement initial :',
            asset,
            error
          );

          return {
            asset: asset,
            url: url,
            reussi: false
          };
        }
      })
    );

    await Promise.all(
      resultats
        .filter(resultat => !resultat.reussi)
        .map(async (resultat) => {

          let fichierRecupere = false;

          try {
            await telechargerEtMettreEnCache(
              cache,
              resultat.url,
              DELAI_RECUPERATION,
              resultat.asset
            );

            fichierRecupere = true;

            console.info(
              'Nouvelle version récupérée :',
              resultat.asset
            );

          } catch (error) {
            console.warn(
              'Deuxième tentative échouée :',
              resultat.asset,
              error
            );
          }

          if (!fichierRecupere) {

            for (const ancienNomCache of anciensCaches) {
              try {
                const ancienCache = await caches.open(ancienNomCache);

                const ancienneCopie = await ancienCache.match(
                  resultat.url,
                  { ignoreSearch: true }
                );

                if (ancienneCopie) {
                  await cache.put(
                    resultat.url,
                    ancienneCopie.clone()
                  );

                  fichierRecupere = true;

                  console.warn(
                    'Ancienne copie conservée :',
                    resultat.asset,
                    'depuis',
                    ancienNomCache
                  );

                  break;
                }

              } catch (error) {
                console.warn(
                  'Erreur de récupération dans :',
                  ancienNomCache,
                  resultat.asset,
                  error
                );
              }
            }
          }

          if (!fichierRecupere) {
            console.error(
              'Aucune copie disponible :',
              resultat.asset
            );
          }
        })
    );

    const fichiersManquants = [];

    for (const asset of ASSETS) {
      const url = new URL(asset, self.registration.scope);

      try {
        const copie = await cache.match(
          url,
          { ignoreSearch: true }
        );

        if (!copie) {
          fichiersManquants.push(asset);
        }

      } catch (error) {
        fichiersManquants.push(asset);
      }
    }

    if (fichiersManquants.length > 0) {

      console.error(
        'Installation refusée. Fichiers manquants :',
        fichiersManquants
      );

      await caches.delete(CACHE_NAME);

      throw new Error(
        'Installation annulée : cache incomplet.'
      );
    }

    console.info(
      'Les ' + ASSETS.length +
      ' ressources sont présentes dans le cache.'
    );

    await self.skipWaiting();

  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {

    const cache = await caches.open(CACHE_NAME);
    const fichiersManquants = [];

    for (const asset of ASSETS) {
      const url = new URL(asset, self.registration.scope);

      const copie = await cache.match(
        url,
        { ignoreSearch: true }
      );

      if (!copie) {
        fichiersManquants.push(asset);
      }
    }

    if (fichiersManquants.length > 0) {
      console.error(
        'Activation refusée : cache incomplet.',
        fichiersManquants
      );

      throw new Error(
        'Activation impossible avec un cache incomplet.'
      );
    }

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

    console.info('Service Worker activé avec succès.');

  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(APP_SCOPE)) return;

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
        const cached = await cache.match(
          request,
          { ignoreSearch: true }
        );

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
