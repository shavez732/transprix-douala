const CACHE_NAME = 'transprix-douala-v114';

// Ces ressources conditionnent l'ouverture et les fonctions principales des deux interfaces.
// Une nouvelle version ne doit pas s'activer si l'une d'elles manque : l'ancienne
// version reste alors active et continue de servir l'application.
const CORE_ASSETS = [
  'index.html',
  'launch.html',
  'villes.html',
  'app/index.html',
  'app/css/app.css',
  'app/js/main.js',
  'app/js/account.js',
  'app/js/bridge.js',
  'app/js/contributions.js',
  'app/js/data.js',
  'app/js/engine.js',
  'app/js/help.js',
  'app/js/i18n.js',
  'app/js/legal.js',
  'app/js/map.js',
  'app/js/transition.js',
  'app/js/version-links.js',
  'pwa-update.js',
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

// Les visuels, icônes et guides enrichissent l'expérience, mais ne doivent pas
// empêcher une mise à jour fonctionnelle si un fichier secondaire est absent.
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

const APP_SCOPE = new URL('./', self.location.href).pathname;
const INDEX_URL = new URL('index.html', self.registration.scope).toString();


// Permet à l'interface d'afficher la version réellement active du cache.
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'TRANSPRIX_GET_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ type: 'TRANSPRIX_VERSION', cache: CACHE_NAME, version: CACHE_NAME.split('-').pop() });
  }
});

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const fetchAndCache = async (asset, required) => {
      const url = new URL(asset, self.registration.scope);
      const response = await fetch(new Request(url, { cache: 'reload' }));
      if (!response || !response.ok) {
        const error = new Error('Ressource ' + (response ? response.status : 'sans réponse') + ' : ' + asset);
        if (required) throw error;
        console.warn('Ressource secondaire non mise en cache :', asset, response && response.status);
        return;
      }
      await cache.put(url, response.clone());
    };
    const runPool = async (assets, required) => {
      let next = 0, failure = null;
      const worker = async () => {
        while (next < assets.length && !failure) {
          const asset = assets[next++];
          try { await fetchAndCache(asset, required); }
          catch (error) {
            if (required) failure = failure || error;
            else console.warn('Téléchargement secondaire impossible :', asset, error);
          }
        }
      };
      await Promise.all(Array.from({length: 4}, worker));
      if (failure) throw failure;
    };

    try {
      // Le shell, les modules et les dix bases de villes forment un socle indivisible.
      await runPool(CORE_ASSETS, true);
      // Les ressources de confort restent en best-effort.
      await runPool(ASSETS.filter(asset => !CORE_ASSETS.includes(asset)), false);
    } catch (error) {
      // Ne jamais activer un cache incomplet : l'ancienne version reste utilisable.
      try { await caches.delete(CACHE_NAME); } catch (cleanupError) {
        console.warn('Nettoyage du cache incomplet impossible :', cleanupError);
      }
      console.error('Installation PWA interrompue : ressource essentielle manquante.', error);
      throw error;
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(key =>
        key.startsWith('transprix-douala-') && key !== CACHE_NAME
      ).map(key => caches.delete(key)));
    } catch (error) { console.warn('Nettoyage du cache impossible :', error); }
    await self.clients.claim();
  })());
});

// Le stockage peut être indisponible (quota, mode privé, politique du navigateur).
// Une erreur de cache ne doit jamais empêcher une réponse réseau valide.
async function readCached(request, options) {
  try {
    const cache = await caches.open(CACHE_NAME);
    return await cache.match(request, options);
  } catch (error) {
    console.warn('Lecture du cache impossible :', error);
    return undefined;
  }
}
async function storeCached(request, response) {
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response.clone());
  } catch (error) {
    console.warn('Écriture du cache impossible :', error);
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(APP_SCOPE)) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cached = await readCached(request, { ignoreSearch: true });
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          await storeCached(request, response);
          if (url.pathname.endsWith('/')) {
            const pageName = url.pathname.includes('/app/') ? 'app/index.html' : 'index.html';
            await storeCached(new URL(pageName, self.registration.scope), response);
          }
        }
        return response;
      } catch (error) {
        const isApp = url.pathname.includes('/app/');
        const fallbackUrl = new URL(isApp ? 'app/index.html' : 'index.html', self.registration.scope);
        // Une navigation SPA ne doit pas basculer vers le site classique hors ligne.
        const fallback = await readCached(fallbackUrl);
        return fallback || new Response('TransPrix : page indisponible hors connexion.', {
          status: 503, headers: {'Content-Type':'text/plain; charset=utf-8'}
        });
      }
    })());
    return;
  }

  const isStaticFile = request.destination === 'script' ||
    request.destination === 'style' || request.destination === 'image' ||
    request.destination === 'font' ||
    /\.(js|css|svg|png|jpe?g|webp|json|pdf)$/i.test(url.pathname);

  if (!isStaticFile) return;
  event.respondWith((async () => {
    const cached = await readCached(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === 'basic') await storeCached(request, response);
      return response;
    } catch (error) {
      return new Response('Ressource indisponible hors connexion.', {
        status: 503, headers: {'Content-Type':'text/plain; charset=utf-8'}
      });
    }
  })());
});
