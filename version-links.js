// Navigation entre le site classique et la SPA + affichage de la version du cache classique.
(function () {
  'use strict';
  var KEY = 'transprix_pwa_preferred_version';
  var badge = null;
  var updateNotice = null;
  var activationRequested = false;
  var cityCounts = null;

  function saveClassic() {
    try { localStorage.setItem(KEY, 'classic'); } catch (_) {}
  }

  function language() {
    return document.documentElement.lang === 'en' ? 'en' : 'fr';
  }

  function paintCityCounts() {
    if (!cityCounts) return;
    document.querySelectorAll('[data-city-count]').forEach(function (node) {
      var entry = cityCounts[node.getAttribute('data-city-count')];
      var count = Number(entry && entry.count);
      if (Number.isSafeInteger(count) && count >= 0) {
        node.textContent = count.toLocaleString(language() === 'en' ? 'en-US' : 'fr-FR');
      }
    });
  }

  function loadCityCounts() {
    if (!document.querySelector('[data-city-count]')) return;
    fetch(new URL('city-counts.json', document.baseURI).href, {cache:'no-cache'})
      .then(function (response) { if (!response.ok) throw new Error('Compteurs indisponibles'); return response.json(); })
      .then(function (data) { cityCounts = data && data.cities ? data.cities : {}; paintCityCounts(); })
      .catch(function () {});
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
    paintCityCounts();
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

  function showUpdateNotice(worker) {
    if (updateNotice || !worker || !navigator.serviceWorker.controller || document.documentElement.classList.contains('tp-embedded')) return;
    updateNotice = document.createElement('div');
    updateNotice.setAttribute('role', 'status');
    updateNotice.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:2147483000;display:flex;align-items:center;gap:10px;max-width:min(94vw,440px);padding:12px 14px;border:1px solid #d8e5ef;border-radius:13px;background:#fff;color:#173f62;box-shadow:0 5px 24px #102d5030;font:13px/1.4 Arial,sans-serif';
    var message = document.createElement('span');
    message.textContent = language() === 'en' ? 'A new TransPrix version is ready.' : 'Une nouvelle version de TransPrix est prête.';
    var apply = document.createElement('button');
    apply.type = 'button';
    apply.textContent = language() === 'en' ? 'Refresh' : 'Actualiser';
    apply.style.cssText = 'flex:none;border:0;border-radius:8px;padding:8px 11px;background:#174f79;color:#fff;font-weight:700;cursor:pointer';
    apply.addEventListener('click', function () {
      activationRequested = true;
      apply.disabled = true;
      worker.postMessage({type:'TRANSPRIX_ACTIVATE_UPDATE'});
    });
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = '×';
    close.setAttribute('aria-label', language() === 'en' ? 'Dismiss' : 'Fermer');
    close.style.cssText = 'flex:none;border:0;background:transparent;color:#60758a;font-size:22px;cursor:pointer';
    close.addEventListener('click', function () { updateNotice.remove(); updateNotice = null; });
    updateNotice.append(message, apply, close);
    document.body.appendChild(updateNotice);
  }

  function watchUpdates(registration) {
    function checkWaiting() {
      if (registration.waiting) showUpdateNotice(registration.waiting);
    }
    checkWaiting();
    registration.addEventListener('updatefound', function () {
      var installing = registration.installing;
      if (!installing) return;
      installing.addEventListener('statechange', function () {
        if (installing.state === 'installed') {
          if (navigator.serviceWorker.controller) checkWaiting();
          else askVersion(installing);
        }
      });
    });
  }

  function connectCacheVersion() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register(new URL('sw.js', document.baseURI).href, {updateViaCache:'none'})
      .then(function (registration) {
        askVersion(navigator.serviceWorker.controller || registration.active);
        watchUpdates(registration);
        navigator.serviceWorker.addEventListener('controllerchange', function () {
          askVersion(navigator.serviceWorker.controller);
          if (activationRequested) location.reload();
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
  loadCityCounts();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', connectCacheVersion, {once:true});
  } else {
    connectCacheVersion();
  }
})();
