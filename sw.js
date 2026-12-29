
// Cache Storage est partagé par origine : isoler chaque déploiement par scope.
const CACHE_PREFIX = 'transprix-douala-' + encodeURIComponent(new URL(self.registration.scope).pathname) + '-';
const CACHE_NAME = CACHE_PREFIX + 'v224';

// Ces ressources conditionnent l'ouverture et les fonctions principales des deux interfaces.
// Une nouvelle version ne doit pas s'activer si l'une d'elles manque.
const CORE_ASSETS = [
  'index.html',
  'launch.html',
  'manifest.json',
  'villes.html',
  'app/index.html',
  'app/css/app.css',
  'app/js/main.js',
  'app/js/data.js',
  'app/js/city-categories.js',
  'app/js/account.js',
  'app/js/contributions.js',
  'app/js/engine.js',
  'app/js/help.js',
  'app/js/i18n.js',
  'app/js/legal.js',
  'app/js/map.js',
  'app/js/version-links.js',
  'sw.js',
  'douala.js',
  'yaounde.js',
  'bafoussam.js',
  'garoua.js',
  'bertoua.js',
  'buea.js',
  'ebolowa.js',
  'bamenda.js',
  'ngaoundere.js',
  'maroua.js'
];

// Ressources secondaires : leur absence ne doit pas bloquer une mise à jour.
const ASSETS = [
  './',
  ...CORE_ASSETS,
  'manifest.json',
  'icon.svg',
  'icon-192.png',
  'icon-512.png',
  'icon-512-maskable.png',
  'apple-touch-icon.png',
  'images/logo-transprix.png',
  'guide-transprix.pdf',
  'guide-transprix-en.pdf',
  'Guide-SPA-FR.pdf',
  'Guide-SPA-EN.pdf',
  'images/douala.jpg',
  'images/yaounde.jpg',
  'images/bafoussam.jpg',
  'images/garoua.jpg',
  'images/bertoua.jpg',
  'images/buea.jpg',
  'images/ebolowa.jpg',
  'images/bamenda.jpg',
  'images/ngaoundere.jpg',
  'images/maroua.jpg',
  'cameroon-regions.png'
];

// Ressources Leaflet conservées pour une utilisation hors connexion.
const LEAFLET_ASSETS = [
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
];

const APP_SCOPE = new URL('./', self.location.href).pathname;

// Communication avec l'interface pour afficher la version active.
self.addEventListener('message', (event) => {
  if (
    event.data &&
    event.data.type === 'TRANSPRIX_GET_VERSION' &&
    event.ports &&
    event.ports[0]
  ) {
    event.ports[0].postMessage({
      type: 'TRANSPRIX_VERSION',
      cache: CACHE_NAME,
      version: CACHE_NAME.split('-').pop()
    });
  }
});

// Installation : les ressources essentielles sont obligatoires,
// les ressources secondaires sont téléchargées au mieux.
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    const fetchAndCache = async (asset, required) => {
      const url = new URL(asset, self.registration.scope);
      const response = await fetch(new Request(url, { cache: 'reload' }));

      if (!response || !response.ok) {
        const error = new Error(
          'Ressource ' +
          (response ? response.status : 'sans réponse') +
          ' : ' + asset
        );

        if (required) throw error;

        console.warn(
          'Ressource secondaire non mise en cache :',
          asset,
          response && response.status
        );
        return;
      }

      await cache.put(url, response.clone());
    };

    const runPool = async (assets, required) => {
      let next = 0;
      let failure = null;

      const worker = async () => {
        while (next < assets.length && !failure) {
          const asset = assets[next++];

          try {
            await fetchAndCache(asset, required);
          } catch (error) {
            if (required) {
              failure = failure || error;
            } else {
              console.warn(
                'Téléchargement secondaire impossible :',
                asset,
                error
              );
            }
          }
        }
      };

      await Promise.all(Array.from({ length: 4 }, worker));

      if (failure) throw failure;
    };

    try {
      // Le socle essentiel doit être complet.
      await runPool(CORE_ASSETS, true);

      // Les ressources de confort restent facultatives.
      await runPool(
        ASSETS.filter(asset => !CORE_ASSETS.includes(asset)),
        false
      );

      // Une panne du CDN ne bloque pas l'installation du reste.
      await Promise.all(LEAFLET_ASSETS.map(async url => {
        try {
          const response = await fetch(
            new Request(url, { mode: 'cors', cache: 'reload' })
          );

          if (!response.ok) {
            throw new Error('HTTP ' + response.status);
          }

          await cache.put(url, response);
        } catch (error) {
          console.warn(
            'Leaflet non disponible hors ligne :',
            url,
            error
          );
        }
      }));
    } catch (error) {
      // Ne jamais activer un cache incomplet.
      try {
        await caches.delete(CACHE_NAME);
      } catch (cleanupError) {
        console.warn(
          'Nettoyage du cache incomplet impossible :',
          cleanupError
        );
      }

      console.error(
        'Installation PWA interrompue : ressource essentielle manquante.',
        error
      );

      throw error;
    }

    await self.skipWaiting();
  })());
});

// Activation : supprimer les anciennes versions de ce scope.
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter(key =>
            key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      );
    } catch (error) {
      console.warn('Nettoyage du cache impossible :', error);
    }

    await self.clients.claim();
  })());
});

// Lecture du cache avec protection contre les erreurs de stockage.
async function readCached(request, options) {
  try {
    const cache = await caches.open(CACHE_NAME);
    return await cache.match(request, options);
  } catch (error) {
    console.warn('Lecture du cache impossible :', error);
    return undefined;
  }
}

// Écriture du cache avec protection contre les erreurs de stockage.
async function storeCached(request, response) {
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response.clone());
  } catch (error) {
    console.warn('Écriture du cache impossible :', error);
  }
}

// Stratégie réseau d'abord, cache en secours.
// no-cache demande au navigateur de revalider sa copie HTTP.
async function networkFirst(request, cacheKey) {
  try {
    const response = await fetch(request, { cache: 'no-cache' });

    if (
      response &&
      response.ok &&
      !response.redirected &&
      response.type === 'basic'
    ) {
      await storeCached(cacheKey || request, response);
    }

    return response;
  } catch (error) {
    const cached = await readCached(cacheKey || request);

    if (cached) return cached;

    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Leaflet : cache d'abord pour limiter les téléchargements.
  if (LEAFLET_ASSETS.includes(url.href)) {
    event.respondWith((async () => {
      const cached = await readCached(request);

      if (cached) return cached;

      const response = await fetch(request);

      if (response.ok) {
        await storeCached(request, response);
      }

      return response;
    })());

    return;
  }

  // Ne traiter que les ressources de notre propre site.
  if (
    url.origin !== self.location.origin ||
    !url.pathname.startsWith(APP_SCOPE)
  ) {
    return;
  }

  // PAGES HTML : INTERNET D'ABORD, CACHE EN SECOURS.
  if (request.mode === 'navigate') {
    const scope = new URL(self.registration.scope);
    const relativePath = url.pathname.slice(scope.pathname.length);

    const pages = {
      '': 'index.html',
      'index.html': 'index.html',
      'launch.html': 'launch.html',
      'app/': 'app/index.html',
      'app/index.html': 'app/index.html',
      'villes.html': 'villes.html'
    };

    const page = Object.prototype.hasOwnProperty.call(
      pages,
      relativePath
    ) ? pages[relativePath] : null;

    // Ne pas transformer une adresse inconnue en page d'accueil.
    if (!page) return;

    event.respondWith((async () => {
      const canonical = new URL(page, scope);

      try {
        return await networkFirst(request, canonical);
      } catch (error) {
        return new Response(
          'TransPrix : page indisponible hors connexion.',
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

  const isScriptOrStyle =
    request.destination === 'script' ||
    request.destination === 'style';

  const isOtherStaticFile =
    request.destination === 'image' ||
    request.destination === 'font' ||
    /\.(svg|png|jpe?g|webp|json|pdf)$/i.test(url.pathname);

  // JAVASCRIPT ET CSS : INTERNET D'ABORD, CACHE EN SECOURS.
  if (isScriptOrStyle) {
    event.respondWith((async () => {
      try {
        return await networkFirst(request);
      } catch (error) {
        return new Response(
          'Code indisponible hors connexion.',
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

  // IMAGES, POLICES, PDF ET AUTRES FICHIERS :
  // CACHE D'ABORD POUR ÉCONOMISER LES DONNÉES.
  if (isOtherStaticFile) {
    event.respondWith((async () => {
      const cached = await readCached(request);

      if (cached) return cached;

      try {
        const response = await fetch(request);

        if (
          response &&
          response.ok &&
          response.type === 'basic'
        ) {
          await storeCached(request, response);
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
  }
});
