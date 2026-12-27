// Mise à jour PWA TransPrix : vérifie les nouvelles versions et propose un rechargement sûr.
(function () {
  if (!('serviceWorker' in navigator)) return;

  var hadController = !!navigator.serviceWorker.controller;
  var notice = null;
  var checkInProgress = false;
  var lastCheck = 0;

  function languageIsEnglish() {
    try { return localStorage.getItem('transprix_langue') === 'en'; }
    catch (error) { return document.documentElement.lang === 'en'; }
  }

  function showUpdateNotice() {
    if (notice || !hadController || !document.body) return;
    var en = languageIsEnglish();
    notice = document.createElement('div');
    notice.setAttribute('role', 'status');
    notice.setAttribute('aria-live', 'polite');
    notice.style.cssText = 'position:fixed;z-index:2147483000;top:12px;left:50%;transform:translateX(-50%);width:min(520px,calc(100% - 24px));box-sizing:border-box;padding:12px 14px;border:1px solid #c9dced;border-radius:13px;background:#fff;box-shadow:0 8px 28px rgba(0,0,0,.18);display:flex;align-items:center;gap:12px;font:600 13px/1.4 system-ui,sans-serif;color:#24445f;';
    var message = document.createElement('span');
    message.textContent = en ? 'A new version of TransPrix is ready.' : 'Une nouvelle version de TransPrix est disponible.';
    message.style.flex = '1';
    var button = document.createElement('button');
    button.type = 'button';
    button.textContent = en ? 'Refresh' : 'Actualiser';
    button.style.cssText = 'border:0;border-radius:8px;padding:9px 13px;background:#1769b2;color:#fff;font-weight:700;cursor:pointer;';
    button.addEventListener('click', function () { window.location.reload(); });
    notice.appendChild(message);
    notice.appendChild(button);
    document.body.appendChild(notice);
  }

  function checkForUpdate(force) {
    var now = Date.now();
    if (checkInProgress || (!force && now - lastCheck < 5 * 60 * 1000)) return;
    checkInProgress = true;
    lastCheck = now;
    navigator.serviceWorker.getRegistration().then(function (registration) {
      if (registration) return registration.update();
    }).catch(function () {
      // Une vérification impossible (hors ligne, serveur inaccessible) ne bloque pas l'application.
    }).then(function () { checkInProgress = false; }, function () { checkInProgress = false; });
  }

  navigator.serviceWorker.addEventListener('controllerchange', function () {
    // Ne jamais recharger de force : l'utilisateur peut avoir un trajet ou un formulaire en cours.
    // La notification laisse le choix du moment de l'actualisation.
    showUpdateNotice();
  });

  window.addEventListener('load', function () { checkForUpdate(true); }, { once: true });
  window.addEventListener('focus', function () { checkForUpdate(false); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') checkForUpdate(false);
  });
})();
