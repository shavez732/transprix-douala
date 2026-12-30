// Navigation du site classique vers la SPA.
// Les libellés sont définis dans index.html : ce script ne dépend pas du JavaScript de la SPA.
(function () {
  'use strict';
  var KEY = 'transprix_pwa_preferred_version';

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

  if (window.top === window.self) saveClassic();

  document.addEventListener('click', function (event) {
    var link = event.target && event.target.closest
      ? event.target.closest('[data-tp-version="spa"]') : null;
    if (!link) return;
    try { localStorage.setItem(KEY, 'spa'); } catch (_) {}
  });

  // Le bouton de langue agit dans le même document : réactualiser après son clic.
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
})();
