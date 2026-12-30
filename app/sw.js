// Service Worker propre à la SPA. Il partage l'origine et l'unique PWA TransPrix,
// mais possède son propre périmètre et son propre cycle de cache.
const APP_SCOPE = new URL('./', self.registration.scope).pathname;
const CACHE_PREFIX = 'transprix-douala-spa-' + encodeURIComponent(APP_SCOPE) + '-';
const CACHE_NAME = CACHE_PREFIX + 'v249';
const CORE_ASSETS = [
  'index.html', 'css/app.css',
  'js/main.js', 'js/account.js', 'js/city-categories.js',
  'js/contributions.js', 'js/data.js', 'js/engine.js', 'js/help.js',
  'js/i18n.js', 'js/legal.js', 'js/map.js', 'js/version-links.js'
];
const OPTIONAL_ASSETS = [
  '../index.html', '../launch.html', '../villes.html', '../manifest.json',
  '../version-links.js', '../icon.svg', '../icon-192.png', '../icon-512.png',
  '../icon-512-maskable.png', '../apple-touch-icon.png',
  '../images/logo-transprix.png', '../cameroon-regions.png',
  '../douala.js', '../yaounde.js', '../bafoussam.js', '../garoua.js',
  '../bertoua.js', '../buea.js', '../ebolowa.js', '../bamenda.js',
  '../ngaoundere.js', '../maroua.js',
  '../images/douala.jpg', '../images/yaounde.jpg', '../images/bafoussam.jpg',
  '../images/garoua.jpg', '../images/bertoua.jpg', '../images/buea.jpg',
  '../images/ebolowa.jpg', '../images/bamenda.jpg', '../images/ngaoundere.jpg',
  '../images/maroua.jpg', '../Guide-SPA-FR.pdf', '../Guide-SPA-EN.pdf',
  '../guide-transprix.pdf', '../guide-transprix-en.pdf'
];
const ROOT_ASSET_PATHS = new Set(OPTIONAL_ASSETS.map(asset => new URL(asset, self.registration.scope).pathname));
const PAGES = {'': 'index.html', 'index.html': 'index.html'};
const ROOT_PAGES = new Set(['../', '../index.html', '../launch.html', '../villes.html'].map(asset => new URL(asset, self.registration.scope).pathname));

self.addEventListener('message', event => {
  if (event.data?.type === 'TRANSPRIX_GET_VERSION' && event.ports?.[0]) {
    event.ports[0].postMessage({type:'TRANSPRIX_VERSION', cache:CACHE_NAME, version:CACHE_NAME.split('-').pop()});
  }
});

async function fetchAndCache(cache, asset, required) {
  const url = new URL(asset, self.registration.scope);
  const response = await fetch(new Request(url, {cache:'reload'}));
  if (!response?.ok || response.redirected || response.type !== 'basic') {
    if (required) throw new Error('Ressource SPA indisponible : ' + asset);
    return;
  }
  await cache.put(url, response.clone());
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      let next = 0, failure = null;
      const workers = Array.from({length:4}, async () => {
        while (next < CORE_ASSETS.length && !failure) {
          const asset = CORE_ASSETS[next++];
          try { await fetchAndCache(cache, asset, true); }
          catch (error) { failure ||= error; }
        }
      });
      await Promise.all(workers);
      if (failure) throw failure;
      // Les ressources partagées (villes, images, guides) seront mises en cache
      // à leur première utilisation, sans retarder l'installation de la SPA.
      await self.skipWaiting();
    } catch (error) {
      await caches.delete(CACHE_NAME).catch(() => {});
      console.error('Installation du cache SPA interrompue :', error);
      throw error;
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys().catch(() => []);
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

function fetchWithTimeout(request, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(new Request(request, {cache:'no-cache', signal:controller.signal}))
    .finally(() => clearTimeout(timer));
}

function cacheFirst(event, request) {
  return caches.open(CACHE_NAME).then(async cache => {
    try {
      const cached = await cache.match(request);
      if (cached) return cached;
    } catch (_) {}
    try {
      const response = await fetchWithTimeout(request, 7000);
      if (response?.ok && response.type === 'basic') {
        try { await cache.put(request, response.clone()); } catch (_) {}
      }
      return response || new Response('Ressource TransPrix indisponible.', {
        status:503, headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}
      });
    } catch (_) {
      return new Response('Ressource TransPrix indisponible. Réessayez lorsque la connexion sera disponible.', {
        status:503, headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}
      });
    }
  }).catch(() => new Response('Cache TransPrix indisponible.', {
    status:503, headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}
  }));
}

// Pour les documents, servir immédiatement la copie locale si elle existe,
// puis actualiser le cache en arrière-plan avec une limite de temps.
function staleWhileRevalidate(event, request) {
  const cachePromise = caches.open(CACHE_NAME);
  const cachedPromise = cachePromise.then(cache => cache.match(request)).catch(() => undefined);
  const update = cachePromise.then(async cache => {
    try {
      const response = await fetchWithTimeout(request, 3500);
      if (response?.ok && response.type === 'basic') {
        try { await cache.put(request, response.clone()); } catch (_) {}
      }
      return response;
    } catch (_) { return null; }
  }).catch(() => null);
  event.waitUntil(update.then(() => undefined));
  return cachedPromise.then(async cached => cached || (await update) || new Response(
    'TransPrix : page indisponible hors connexion. Réessayez lorsque la connexion sera disponible.',
    {status:503, headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}}
  ));
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate' && url.pathname.startsWith(APP_SCOPE)) {
    const relative = url.pathname.slice(APP_SCOPE.length);
    if (Object.prototype.hasOwnProperty.call(PAGES, relative)) {
      event.respondWith(staleWhileRevalidate(event, new Request(new URL(PAGES[relative], self.registration.scope), request)));
    }
    return;
  }
  if (request.mode === 'navigate' && ROOT_PAGES.has(url.pathname)) {
    event.respondWith(staleWhileRevalidate(event, request));
    return;
  }

  const inApp = url.pathname.startsWith(APP_SCOPE);
  const isAppStatic = inApp && (['script','style','image','font'].includes(request.destination) || /\.(?:js|css|svg|png|jpe?g|webp|json|pdf)$/i.test(url.pathname));
  const isSharedRootStatic = ROOT_ASSET_PATHS.has(url.pathname);
  if (isAppStatic || isSharedRootStatic) {
    event.respondWith(cacheFirst(event, request));
  }
});
