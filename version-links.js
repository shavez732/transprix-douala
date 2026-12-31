// Navigation entre le site classique et la SPA + affichage de la version du cache classique.
(function () {
  'use strict';
  var KEY = 'transprix_pwa_preferred_version';
  var badge = null;

  function saveClassic() {
    try { localStorage.setItem(KEY, 'classic'); } catch (_) {}
  }

  function language() {
    return document.documentElement.lang === 'en' ? 'en' : 'fr';
  }

  function refresh() {
    var lang = language();
    document.querySelectorAll('[data-tp-version="spa"]').forEach(function (link) {
      var label = link.getAttribute(lang === 'en' ? 'data-label-en' : 'data-label-fr');
      if (!label) return;
      var drawerLabel = link.querySelector('.drawer-icon + span');
      if (drawerLabel) drawerLabel.textContent = label;
      else link.textContent = label;
    });
  }

  function showCacheVersion(version) {
    if (!version || !document.body || document.documentElement.classList.contains('tp-embedded')) return;
    if (!badge) {
      badge = document.createElement('small');
      badge.id = 'tp-classic-cache-version';
      badge.setAttribute('aria-label', 'Version du cache du site classique');
      badge.style.cssText = 'display:inline-block;margin:7px 8px 0;color:#718096;font:11px/1.4 Arial,sans-serif;opacity:.9';
      var target = document.querySelector('.footer-bottom') || document.querySelector('footer') || document.body;
      target.appendChild(badge);
    }
    badge.textContent = (language() === 'en' ? 'Cache version ' : 'Cache du site ') + version;
  }

  function askVersion(worker) {
    if (!worker || typeof MessageChannel === 'undefined') return;
    try {
      var channel = new MessageChannel();
      channel.port1.onmessage = function (event) {
        if (event.data && event.data.type === 'TRANSPRIX_VERSION') showCacheVersion(event.data.version);
        channel.port1.close();
      };
      worker.postMessage({type:'TRANSPRIX_GET_VERSION'}, [channel.port2]);
    } catch (_) {}
  }

  function connectCacheVersion() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register(new URL('sw.js', document.baseURI).href, {updateViaCache:'none'})
      .then(function (registration) {
        askVersion(navigator.serviceWorker.controller || registration.active);
        navigator.serviceWorker.addEventListener('controllerchange', function () {
          askVersion(navigator.serviceWorker.controller);
        });
        registration.addEventListener('updatefound', function () {
          var installing = registration.installing;
          if (installing) installing.addEventListener('statechange', function () {
            if (installing.state === 'activated') askVersion(installing);
          });
        });
      }).catch(function () {});
  }

  if (window.top === window.self) saveClassic();

  document.addEventListener('click', function (event) {
    var link = event.target && event.target.closest
      ? event.target.closest('[data-tp-version="spa"]') : null;
    if (!link) return;
    try { localStorage.setItem(KEY, 'spa'); } catch (_) {}
  });

  document.querySelectorAll('#btnLangue, #btnLangueVilles').forEach(function (languageButton) {
    languageButton.addEventListener('click', function () {
      setTimeout(refresh, 0);
    });
  });
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', function (event) {
    if (event.key === 'transprix_langue' || event.key === null) refresh();
  });
  refresh();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', connectCacheVersion, {once:true});
  } else {
    connectCacheVersion();
  }
})();
