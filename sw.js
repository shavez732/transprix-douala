// Cache Storage est partagé par origine : isoler chaque déploiement par scope.
const CACHE_PREFIX = 'transprix-douala-' + encodeURIComponent(new URL(self.registration.scope).pathname) + '-';
const CACHE_NAME = CACHE_PREFIX + 'v225';
const HTML_NETWORK_TIMEOUT_MS = 800;
const CORE_ASSETS = [
  'index.html', 'launch.html', 'manifest.json', 'villes.html',
  'app/index.html', 'app/css/app.css', 'app/js/main.js', 'app/js/data.js',
  'app/js/city-categories.js', 'app/js/account.js', 'app/js/contributions.js',
  'app/js/engine.js', 'app/js/help.js', 'app/js/i18n.js', 'app/js/legal.js',
  'app/js/map.js', 'app/js/version-links.js', 'sw.js',
  'douala.js', 'yaounde.js', 'bafoussam.js', 'garoua.js', 'bertoua.js',
  'buea.js', 'ebolowa.js', 'bamenda.js', 'ngaoundere.js', 'maroua.js'
];
const ASSETS = [
  './', ...CORE_ASSETS, 'manifest.json', 'icon.svg', 'icon-192.png',
  'icon-512.png', 'icon-512-maskable.png', 'apple-touch-icon.png',
  'images/logo-transprix.png', 'guide-transprix.pdf', 'guide-transprix-en.pdf',
  'Guide-SPA-FR.pdf', 'Guide-SPA-EN.pdf', 'images/douala.jpg', 'images/yaounde.jpg',
  'images/bafoussam.jpg', 'images/garoua.jpg', 'images/bertoua.jpg', 'images/buea.jpg',
  'images/ebolowa.jpg', 'images/bamenda.jpg', 'images/ngaoundere.jpg', 'images/maroua.jpg',
  'cameroon-regions.png'
];
const LEAFLET_ASSETS = [
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
];
const APP_SCOPE = new URL('./', self.location.href).pathname;
const PAGES = {
  '': 'index.html', 'index.html': 'index.html', 'launch.html': 'launch.html',
  'app/': 'app/index.html', 'app/index.html': 'app/index.html', 'villes.html': 'villes.html'
};
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'TRANSPRIX_GET_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({type:'TRANSPRIX_VERSION', cache:CACHE_NAME, version:CACHE_NAME.split('-').pop()});
  }
});
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const fetchAndCache = async (asset, required) => {
      const url = new URL(asset, self.registration.scope);
      const response = await fetch(new Request(url, {cache:'reload'}));
      if (!response || !response.ok || response.redirected) {
        const error = new Error('Ressource indisponible : ' + asset);
        if (required) throw error;
        console.warn(error); return;
      }
      await cache.put(url, response.clone());
    };
    const runPool = async (assets, required) => {
      let next = 0, failure = null;
      const worker = async () => {
        while (next < assets.length && !failure) {
          const asset = assets[next++];
          try { await fetchAndCache(asset, required); }
          catch (error) { if (required) failure = failure || error; else console.warn('Ressource secondaire :', asset, error); }
        }
      };
      await Promise.all(Array.from({length:4}, worker));
      if (failure) throw failure;
    };
    try {
      await runPool(CORE_ASSETS, true);
      await runPool(ASSETS.filter(asset => !CORE_ASSETS.includes(asset)), false);
      await Promise.all(LEAFLET_ASSETS.map(async url => {
        try {
          const response = await fetch(new Request(url, {mode:'cors', cache:'reload'}));
          if (!response.ok) throw new Error('HTTP ' + response.status);
          await cache.put(url, response);
        } catch (error) { console.warn('Leaflet hors ligne indisponible :', url, error); }
      }));
    } catch (error) {
      try { await caches.delete(CACHE_NAME); } catch (_) {}
      console.error('Installation PWA interrompue :', error); throw error;
    }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    } catch (error) { console.warn('Nettoyage du cache :', error); }
    await self.clients.claim();
  })());
});
async function readCached(request) {
  try { return await (await caches.open(CACHE_NAME)).match(request); }
  catch (error) { console.warn('Lecture cache :', error); return undefined; }
}
async function storeCached(request, response) {
  try { await (await caches.open(CACHE_NAME)).put(request, response.clone()); }
  catch (error) { console.warn('Écriture cache :', error); }
}
// Réseau prioritaire pour le HTML, avec secours rapide si une copie existe.
// La requête réseau peut continuer en arrière-plan pour actualiser le cache.
function networkFirstHTML(event, canonical) {
  const request = event.request;
  const cached = readCached(canonical);
  const network = (async () => {
    try {
      const response = await fetch(new Request(request, {cache:'no-cache'}));
      if (response.ok && !response.redirected && response.type === 'basic') {
        await storeCached(canonical, response);
      }
      if (!response.ok && response.status >= 500) return null;
      return response;
    } catch (_) { return null; }
  })();
  event.waitUntil(network.then(() => undefined));
  return (async () => {
    const fallback = await cached;
    let timer;
    const timeout = new Promise(resolve => { timer = setTimeout(() => resolve(null), HTML_NETWORK_TIMEOUT_MS); });
    // Sans copie locale, attendre le réseau plutôt que renvoyer une erreur prématurée.
    const response = fallback ? await Promise.race([network, timeout]) : await network;
    clearTimeout(timer);
    return response || fallback || new Response('TransPrix : page indisponible hors connexion.', {
      status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}
    });
  })();
}
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (LEAFLET_ASSETS.includes(url.href)) {
    event.respondWith((async () => {
      const cached = await readCached(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await storeCached(request, response);
      return response;
    })()); return;
  }
  if (url.origin !== self.location.origin || !url.pathname.startsWith(APP_SCOPE)) return;
  if (request.mode === 'navigate') {
    const scope = new URL(self.registration.scope);
    const relativePath = url.pathname.slice(scope.pathname.length);
    if (!Object.prototype.hasOwnProperty.call(PAGES, relativePath)) return;
    event.respondWith(networkFirstHTML(event, new URL(PAGES[relativePath], scope).toString()));
    return;
  }
  const isStaticFile = ['script','style','image','font'].includes(request.destination) ||
    /\.(js|css|svg|png|jpe?g|webp|json|pdf)$/i.test(url.pathname);
  if (!isStaticFile) return;
  event.respondWith((async () => {
    const cached = await readCached(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') await storeCached(request, response);
      return response;
    } catch (_) {
      return new Response('Ressource indisponible hors connexion.', {status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
  })());
});
