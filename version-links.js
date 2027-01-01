// Navigation entre le site classique et la SPA + affichage de la version du cache classique.
(function () {
  'use strict';
  var KEY = 'transprix_pwa_preferred_version';
  var badge = null;
  var updateNotice = null;
  var activationRequested = false;
  var rootRegistration = null;
  var lastUpdateCheck = 0;
  var updateCheckRunning = false;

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

  function showUpdateNotice(worker) {
    if (updateNotice || !worker || !navigator.serviceWorker.controller || document.documentElement.classList.contains('tp-embedded')) return;
    updateNotice = document.createElement('div');
    updateNotice.setAttribute('role', 'status');
    updateNotice.style.cssText = 'position:fixed;left:50%;right:auto;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483000;box-sizing:border-box;width:min(460px,calc(100vw - 24px));max-width:460px;display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:10px;padding:12px 14px;border:1px solid #d8e5ef;border-radius:14px;background:#fff;color:#173f62;box-shadow:0 6px 26px #102d5033;font:14px/1.45 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:left;overflow-wrap:anywhere;';
    var message = document.createElement('span');
    message.style.cssText = 'display:block;min-width:0;margin:0;line-height:1.45;overflow-wrap:anywhere;';
    message.textContent = language() === 'en' ? 'A new TransPrix version is ready. Refresh when you are ready.' : 'Une nouvelle version de TransPrix est prête. Actualisez lorsque vous êtes prêt.';
    var apply = document.createElement('button');
    apply.type = 'button';
    apply.textContent = language() === 'en' ? 'Refresh' : 'Actualiser';
    apply.style.cssText = 'flex:none;min-height:40px;white-space:nowrap;border:0;border-radius:9px;padding:9px 12px;background:#174f79;color:#fff;font:700 13px/1.2 system-ui,sans-serif;cursor:pointer';
    apply.addEventListener('click', function () {
      activationRequested = true;
      apply.disabled = true;
      worker.postMessage({type:'TRANSPRIX_ACTIVATE_UPDATE'});
    });
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = '×';
    close.setAttribute('aria-label', language() === 'en' ? 'Dismiss' : 'Fermer');
    close.style.cssText = 'display:grid;place-items:center;flex:none;width:36px;height:36px;min-width:36px;border:0;border-radius:9px;background:#f1f5f8;color:#60758a;font:24px/1 system-ui,sans-serif;cursor:pointer';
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

  function checkForUpdate(force) {
    if (!rootRegistration || navigator.onLine === false || updateCheckRunning) return;
    if (!force && Date.now() - lastUpdateCheck < 15000) return;
    lastUpdateCheck = Date.now();
    updateCheckRunning = true;
    Promise.resolve(rootRegistration.update())
      .catch(function () {})
      .finally(function () { updateCheckRunning = false; });
  }

  function connectCacheVersion() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register(new URL('sw.js', document.baseURI).href, {updateViaCache:'none'})
      .then(function (registration) {
        rootRegistration = registration;
        askVersion(navigator.serviceWorker.controller || registration.active);
        checkForUpdate(true);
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
  window.addEventListener('online', function () { checkForUpdate(true); });
  window.addEventListener('focus', function () { checkForUpdate(false); });
  window.addEventListener('pageshow', function () { checkForUpdate(false); });
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) checkForUpdate(false);
  });
  // Même cadence de détection que la SPA : vérification régulière toutes les 15 secondes.
  window.setInterval(function () { checkForUpdate(false); }, 15000);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', connectCacheVersion, {once:true});
  } else {
    connectCacheVersion();
  }
})();
