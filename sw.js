const CACHE_NAME = 'transprix-douala-v30';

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

// Délais de sécurité par fichier.
const DELAI_TELECHARGEMENT_INITIAL = 30000;
const DELAI_RECUPERATION = 15000;

// Classe les anciens caches du plus récent au plus ancien.
function comparerVersionsCache(a, b) {
  const numeroA = Number((a.match(/v(\d+)$/) || [])[1] || 0);
  const numeroB = Number((b.match(/v(\d+)$/) || [])[1] || 0);
  return numeroB - numeroA;
}

// Télécharge un fichier et attend aussi son enregistrement complet
// dans le cache avant de considérer l'opération comme réussie.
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

// INSTALLATION : TÉLÉCHARGEMENT PARALLÈLE ET RÉCUPÉRATION INDIVIDUELLE.
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {

    // V30 possède son propre cache : on repart d'un cache propre.
    // Les anciens caches, notamment V29, restent intacts.
    await caches.delete(CACHE_NAME);

    const cache = await caches.open(CACHE_NAME);

    const anciensCaches = (await caches.keys())
      .filter(key =>
        key.startsWith('transprix-douala-') &&
        key !== CACHE_NAME
      )
      .sort(comparerVersionsCache);

    // 1. TENTATIVE INITIALE : TOUS LES FICHIERS EN PARALLÈLE.
    // Chaque fichier dispose de sa propre limite de 30 secondes.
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

    // 2. RÉCUPÉRATION INDIVIDUELLE DES FICHIERS EN ÉCHEC.
    // Une nouvelle tentative réseau de 15 secondes est effectuée.
    // Les récupérations restent elles aussi parallèles.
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

          // 3. SI LE RÉSEAU ÉCHOUE ENCORE :
          // recherche de l'ancienne copie dans les caches,
          // du plus récent au plus ancien.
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

    // 4. VÉRIFICATION FINALE : AUCUN FICHIER NE DOIT MANQUER.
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

    // Si le cache est incomplet, on supprime V30 et on refuse
    // son installation. L'ancien Service Worker reste en place.
    if (fichiersManquants.length > 0) {

      console.error(
        'Installation V30 refusée. Fichiers manquants :',
        fichiersManquants
      );

      await caches.delete(CACHE_NAME);

      throw new Error(
        'Installation V30 annulée : cache incomplet.'
      );
    }

    // 5. Le nouveau Service Worker ne peut prendre la main
    // qu'après validation complète du nouveau cache.
    console.info(
      'V30 : les ' + ASSETS.length +
      ' ressources sont présentes dans le cache.'
    );

    await self.skipWaiting();

  })());
});


// ACTIVATION : VÉRIFICATION AVANT SUPPRESSION DES ANCIENS CACHES.
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {

    const cache = await caches.open(CACHE_NAME);
    const fichiersManquants = [];

    // Protection supplémentaire avant de supprimer V29 et les versions
    // précédentes.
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
        'Activation V30 refusée : cache incomplet.',
        fichiersManquants
      );

      throw new Error(
        'V30 ne peut pas être activé avec un cache incomplet.'
      );
    }

    // V30 est complet : les anciens caches peuvent être supprimés.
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

    console.info('Service Worker V30 activé avec succès.');

  })());
});


// INTERCEPTION DES REQUÊTES.
self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(APP_SCOPE)) return;


  // PAGES HTML : NETWORK-FIRST.
  // On cherche d'abord la version en ligne.
  // En cas de panne réseau, on utilise la copie en cache.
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
  // On utilise d'abord le cache, puis le réseau si nécessaire.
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


// =====================================================================
// BILAN DES AMÉLIORATIONS : VERSION 30 PAR RAPPORT À LA VERSION 29
// =====================================================================
//
// 1. TÉLÉCHARGEMENT PARALLÈLE
//    Les 33 ressources sont téléchargées simultanément.
//    Un fichier lent ne bloque plus le démarrage des autres.
//
// 2. DÉTECTION DES TÉLÉCHARGEMENTS BLOQUÉS
//    Chaque téléchargement initial dispose d'une limite de 30 secondes.
//    Cela évite qu'un Promise.all attende indéfiniment un fichier bloqué.
//
// 3. RÉCUPÉRATION INDIVIDUELLE
//    Seuls les fichiers ayant échoué sont retentés.
//    Cette deuxième tentative dispose de 15 secondes par fichier.
//
// 4. RETOUR AUX ANCIENS CACHES
//    Si la nouvelle tentative échoue, le système recherche l'ancienne
//    copie du fichier dans les caches précédents, du plus récent
//    au plus ancien.
//
// 5. PROTECTION CONTRE LES CACHES INCOMPLETS
//    Avant l'installation, chaque ressource est vérifiée.
//    Si une seule ressource manque, V30 est supprimé et son installation
//    est refusée. L'ancien Service Worker reste actif.
//
// 6. PROTECTION AVANT LA SUPPRESSION DE V29
//    Même pendant l'activation, une nouvelle vérification est effectuée.
//    Les anciens caches ne sont supprimés qu'après validation de V30.
//
// 7. NOUVEAU CACHE SÉPARÉ
//    V30 utilise son propre espace de stockage.
//    V29 reste disponible pendant la construction de V30.
//
// 8. FONCTIONNEMENT NORMAL CONSERVÉ
//    Pages HTML : NETWORK-FIRST.
//    Fichiers statiques : CACHE-FIRST.
//    Les autres règles de fonctionnement du Service Worker sont conservées.
//
// COMPORTEMENT EN CAS DE COUPURE INTERNET
//    - Coupure pendant un téléchargement : détection de l'échec.
//    - Retour d'Internet pendant la récupération : nouvelle version possible.
//    - Internet toujours absent : utilisation de l'ancienne copie si disponible.
//    - Ressource absente de toutes les versions : installation refusée.
//
// IMPORTANT POUR LES PROCHAINES MISES À JOUR
//    À chaque nouvelle modification du Service Worker, augmenter le numéro
//    du cache : V31, V32, etc. Ne pas réutiliser un ancien nom de cache.
//
// =====================================================================
