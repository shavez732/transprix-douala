// Service Worker propre à la SPA TransPrix.
// Cache isolé du site classique ; interface instantanée et données actualisées à la demande.
const APP_SCOPE = new URL('./', self.registration.scope).pathname;
const CACHE_PREFIX = 'transprix-douala-spa-' + encodeURIComponent(APP_SCOPE) + '-';
const CACHE_NAME = CACHE_PREFIX + 'v252';
const NETWORK_TIMEOUT_MS = 30000;
const HTML_WAIT_MS = 10000;
const HTML_REVALIDATE_MS = 10 * 60 * 1000;
const CITY_REVALIDATE_MS = 6 * 60 * 60 * 1000;
const RETRY_MS = 10 * 60 * 1000;
const STATIC_REVALIDATE_MS = 24 * 60 * 60 * 1000;
const MEDIA_REVALIDATE_MS = 7 * 24 * 60 * 60 * 1000;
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
const CITY_DATA_PATHS = new Set([
  '../douala.js','../yaounde.js','../bafoussam.js','../garoua.js','../bertoua.js',
  '../buea.js','../ebolowa.js','../bamenda.js','../ngaoundere.js','../maroua.js'
].map(asset => new URL(asset, self.registration.scope).pathname));
const PAGES = {'': 'index.html', 'index.html': 'index.html'};
const ROOT_PAGES = new Set(['../', '../index.html', '../launch.html', '../villes.html'].map(asset => new URL(asset, self.registration.scope).pathname));
const pendingUpdates = new Map();

self.addEventListener('message', event => {
  if (event.data?.type === 'TRANSPRIX_GET_VERSION' && event.ports?.[0]) {
    event.ports[0].postMessage({type:'TRANSPRIX_VERSION', cache:CACHE_NAME, version:CACHE_NAME.split('-').pop()});
  }
});

async function fetchWithTimeout(request, timeoutMs = NETWORK_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(new Request(request.url, {method:'GET', headers:request.headers, credentials:request.credentials, cache:'no-cache', signal:controller.signal}));
  } finally {
    clearTimeout(timer);
  }
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    let next = 0;
    const worker = async () => {
      while (next < CORE_ASSETS.length) {
        const asset = CORE_ASSETS[next++];
        const url = new URL(asset, self.registration.scope);
        try {
          const response = await fetchWithTimeout(new Request(url), NETWORK_TIMEOUT_MS);
          if (!response?.ok || response.redirected || response.type !== 'basic') {
            throw new Error('Réponse invalide : ' + asset);
          }
          await cache.put(url, markChecked(response));
        } catch (error) {
          // Un fichier en échec ne fait pas échouer le préchargement des autres.
          console.warn('Préchargement SPA ignoré :', asset, error);
        }
      }
    };
    await Promise.all([worker(), worker()]);
    // Les villes, images et guides restent chargés uniquement lorsqu'ils sont utiles.
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys())
      .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .sort().reverse();
    // Garder le cache précédent pour servir de secours aux ressources manquantes.
    await Promise.all(old.slice(1).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function readCached(request) {
  try {
    const current = await (await caches.open(CACHE_NAME)).match(request);
    if (current) return current;
    const old = (await caches.keys())
      .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .sort().reverse();
    for (const key of old) {
      const match = await (await caches.open(key)).match(request);
      if (match) { const stale = markStale(match); await storeCached(request, stale); return stale; }
    }
  } catch (_) {}
  return undefined;
}

async function storeCached(request, response) {
  try { await (await caches.open(CACHE_NAME)).put(request, response.clone()); }
  catch (_) {}
}

function markStale(response) {
  const headers = new Headers(response.headers);
  headers.delete('X-TransPrix-Checked-At');
  headers.delete('X-TransPrix-Attempt-At');
  return new Response(response.clone().body, {status:response.status, statusText:response.statusText, headers});
}

function markChecked(response) {
  const headers = new Headers(response.headers);
  headers.set('X-TransPrix-Checked-At', String(Date.now()));
  headers.delete('X-TransPrix-Attempt-At');
  return new Response(response.clone().body, {status:response.status, statusText:response.statusText, headers});
}

function markAttempt(response) {
  const headers = new Headers(response.headers);
  headers.set('X-TransPrix-Attempt-At', String(Date.now()));
  return new Response(response.clone().body, {status:response.status, statusText:response.statusText, headers});
}

function updateInBackground(request) {
  const key = request.url;
  if (pendingUpdates.has(key)) return pendingUpdates.get(key);
  const task = (async () => {
    try {
      const response = await fetchWithTimeout(request);
      if (response?.ok && !response.redirected && response.type === 'basic') {
        await storeCached(request, markChecked(response));
        return response;
      }
    } catch (_) {}
    return null;
  })().finally(() => pendingUpdates.delete(key));
  pendingUpdates.set(key, task);
  return task;
}

function staleWhileRevalidate(event, request, waitMs = HTML_WAIT_MS, ttlMs = HTML_REVALIDATE_MS) {
  const cachedPromise = readCached(request);
  const update = cachedPromise.then(async cached => {
    const now = Date.now();
    const checkedAt = Number(cached?.headers.get('X-TransPrix-Checked-At') || 0);
    const attemptAt = Number(cached?.headers.get('X-TransPrix-Attempt-At') || 0);
    if (cached && checkedAt && now - checkedAt < ttlMs) return null;
    if (cached && attemptAt && now - attemptAt < RETRY_MS) return null;
    const fresh = await updateInBackground(request);
    // En cas de panne, limiter les nouvelles tentatives sans supprimer l'ancienne donnée.
    if (!fresh && cached) await storeCached(request, markAttempt(cached));
    return fresh;
  });
  event.waitUntil(update.then(() => undefined));
  return (async () => {
    const cached = await cachedPromise;
    if (cached) return cached;
    let timer;
    const timeout = new Promise(resolve => { timer = setTimeout(() => resolve(null), waitMs); });
    const fresh = await Promise.race([update, timeout]);
    clearTimeout(timer);
    return fresh || new Response(
      'TransPrix : page ou donnée indisponible pour le moment. Réessayez lorsque la connexion sera disponible.',
      {status:503, headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}}
    );
  })();
}
async function cacheFirst(request) {
  const cached = await readCached(request);
  if (cached) return cached;
  try {
    const response = await fetchWithTimeout(request);
    if (response?.ok && response.type === 'basic') await storeCached(request, response);
    return response || new Response('Ressource TransPrix indisponible.', {status:503});
  } catch (_) {
    return new Response('Ressource TransPrix indisponible. Réessayez lorsque la connexion sera disponible.', {
      status:503, headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}
    });
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate' && url.pathname.startsWith(APP_SCOPE)) {
    const relative = url.pathname.slice(APP_SCOPE.length);
    if (Object.prototype.hasOwnProperty.call(PAGES, relative)) {
      const canonical = new Request(new URL(PAGES[relative], self.registration.scope), {credentials:'same-origin'});
      event.respondWith(staleWhileRevalidate(event, canonical));
    }
    return;
  }
  if (request.mode === 'navigate' && ROOT_PAGES.has(url.pathname)) {
    event.respondWith(staleWhileRevalidate(event, request));
    return;
  }

  if (CITY_DATA_PATHS.has(url.pathname)) {
    event.respondWith(staleWhileRevalidate(event, request, HTML_WAIT_MS, CITY_REVALIDATE_MS));
    return;
  }

  const inApp = url.pathname.startsWith(APP_SCOPE);
  const isAppStatic = inApp && (['script','style','image','font'].includes(request.destination) || /\.(?:js|css|svg|png|jpe?g|webp|json|pdf)$/i.test(url.pathname));
  const isSharedRootStatic = ROOT_ASSET_PATHS.has(url.pathname);
  if (isAppStatic) {
    event.respondWith(cacheFirst(request));
    return;
  }
  if (isSharedRootStatic) {
    event.respondWith(staleWhileRevalidate(event, request, HTML_WAIT_MS, MEDIA_REVALIDATE_MS));
  }
});
