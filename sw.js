
const CACHE_NAME = 'transprix-douala-v29';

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

// NOUVELLE TENTATIVE INDIVIDUELLE AVEC DELAI MAXIMAL.
async function telechargerAvecDelai(url, delaiMs) {
  const controller = new AbortController();
  const temporisateur = setTimeout(() => {
    controller.abort();
  }, delaiMs);

  try {
    return await fetch(
      new Request(url, {
        cache: 'reload',
        signal: controller.signal
      })
    );
  } finally {
    clearTimeout(temporisateur);
  }
}

// INSTALLATION : TELECHARGEMENT INITIAL EN PARALLELE,
// PUIS RECUPERATION INDIVIDUELLE DES FICHIERS EN ECHEC.
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    const anciensCaches = (await caches.keys())
      .filter(key =>
        key.startsWith('transprix-douala-') &&
        key !== CACHE_NAME
      )
      .sort(comparerVersionsCache);

    // ETAPE 1 : TOUS LES TELECHARGEMENTS INITIAUX DEMARRENT EN PARALLELE.
    // AUCUN DELAI MAXIMAL N'EST IMPOSE A CETTE ETAPE.
    const echecs = (await Promise.all(
      ASSETS.map(async (asset) => {
        const url = new URL(asset, self.registration.scope);

        try {
          const response = await fetch(
            new Request(url, { cache: 'reload' })
          );

          if (response && response.ok) {
            try {
              await cache.put(url, response.clone());
              console.log('Fichier téléchargé :', asset);
              return null;
            } catch (error) {
              console.warn('Enregistrement impossible :', asset, error);
              return {
                asset,
                url,
                nouvelleTentative: false
              };
            }
          }

          console.warn(
            'Nouvelle version indisponible :',
            asset,
            response && response.status
          );

          return {
            asset,
            url,
            nouvelleTentative: !!response && response.status >= 500
          };

        } catch (error) {
          console.warn('Téléchargement initial impossible :', asset, error);

          return {
            asset,
            url,
            nouvelleTentative: true
          };
        }
      })
    )).filter(Boolean);

    // ETAPE 2 : NOUVELLE TENTATIVE INDIVIDUELLE ET SEQUENTIELLE.
    // 15 SECONDES MAXIMUM POUR CHAQUE NOUVELLE TENTATIVE.
    // SEULEMENT LES FICHIERS EN ECHEC SONT CONCERNES.
    for (const element of echecs) {
      let fichierMisAJour = false;

      if (element.nouvelleTentative) {
        try {
          const response = await telechargerAvecDelai(
            element.url,
            15000
          );

          if (response && response.ok) {
            await cache.put(element.url, response.clone());
            fichierMisAJour = true;

            console.log(
              'Fichier récupéré lors de la nouvelle tentative :',
              element.asset
            );
          } else {
            console.warn(
              'Nouvelle tentative échouée :',
              element.asset,
              response && response.status
            );
          }

        } catch (error) {
          console.warn(
            'Nouvelle tentative impossible :',
            element.asset,
            error
          );
        }
      }

      // ETAPE 3 : SI NECESSAIRE, RECHERCHE DANS LES ANCIENS CACHES.
      // RECHERCHE SEQUENTIELLE, DU PLUS RECENT AU PLUS ANCIEN.
      // AUCUN DELAI ARTIFICIEL SUR LES LECTURES LOCALES.
      if (!fichierMisAJour) {
        for (const ancienNomCache of anciensCaches) {
          try {
            const ancienCache = await caches.open(ancienNomCache);
            const ancienneCopie = await ancienCache.match(
              element.url,
              { ignoreSearch: true }
            );

            if (ancienneCopie) {
              await cache.put(
                element.url,
                ancienneCopie.clone()
              );

              fichierMisAJour = true;

              console.warn(
                'Ancienne copie conservée pour :',
                element.asset,
                'depuis',
                ancienNomCache
              );

              break;
            }

          } catch (error) {
            console.warn(
              'Impossible de récupérer l’ancienne copie :',
              element.asset,
              ancienNomCache,
              error
            );
          }
        }
      }

      if (!fichierMisAJour) {
        console.warn(
          'Fichier absent de tous les caches :',
          element.asset
        );
      }
    }

    // FIN DES TRAITEMENTS : VERIFICATION DE LA COMPLETUDE DU NOUVEAU CACHE.
    const ressourcesManquantes = [];

    for (const asset of ASSETS) {
      const url = new URL(asset, self.registration.scope);

      try {
        const copie = await cache.match(
          url,
          { ignoreSearch: true }
        );

        if (!copie) {
          ressourcesManquantes.push(asset);
        }
      } catch (error) {
        ressourcesManquantes.push(asset);
      }
    }

    if (ressourcesManquantes.length > 0) {
      console.warn(
        'Installation incomplète. Ressources manquantes :',
        ressourcesManquantes
      );
    } else {
      console.log('Toutes les ressources sont présentes dans le nouveau cache.');
    }

    await self.skipWaiting();

  })());
});

// ACTIVATION : CONSERVATION DES ANCIENS CACHES
// SI LE NOUVEAU CACHE EST INCOMPLET.
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    let nouveauCacheComplet = true;

    for (const asset of ASSETS) {
      const url = new URL(asset, self.registration.scope);

      try {
        const copie = await cache.match(
          url,
          { ignoreSearch: true }
        );

        if (!copie) {
          nouveauCacheComplet = false;
          break;
        }
      } catch (error) {
        nouveauCacheComplet = false;
        break;
      }
    }

    if (nouveauCacheComplet) {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter(key =>
            key.startsWith('transprix-douala-') &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      );

      console.log('Anciens caches supprimés : nouveau cache complet.');

    } else {
      console.warn(
        'Anciens caches conservés : le nouveau cache est incomplet.'
      );
    }

    await self.clients.claim();
  })());
});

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
          headers: {
            'Content-Type': 'text/plain; charset=utf-8'
          }
        }
      );
    }
  })());
});
