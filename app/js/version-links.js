// Libellés des liens entre les interfaces SPA et classique.
// La préférence PWA est gérée par app/js/main.js pour éviter les écritures concurrentes.
(function () {
  'use strict';
  function refresh() {
    var en = false;
    try { en = localStorage.getItem('transprix_langue') === 'en'; } catch (_) {}
    document.querySelectorAll('a[data-tp-version="classic"]').forEach(function (link) {
      if (link.classList.contains('spa-classic-cta')) {
        var lead = link.querySelector(':scope > span');
        var emphasis = link.querySelector(':scope > strong');
        if (lead) lead.textContent = en ? 'Open the' : 'Ouvrir la';
        if (emphasis) emphasis.textContent = en ? 'classic view' : 'vue classique';
      } else {
        var drawerLabel = link.querySelector('.drawer-icon + span');
        if (drawerLabel) drawerLabel.textContent = en ? 'Classic site' : 'Site classique';
        else if (link.classList.contains('classic-link')) link.textContent = en ? 'Open the classic view ↗' : 'Ouvrir la vue classique ↗';
      }
    });
  }
  document.addEventListener('click', function (event) {
    if (event.target && event.target.closest && event.target.closest('#btnLangue, #btnLangueVilles')) setTimeout(refresh, 0);
  });
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', function (event) {
    if (event.key === 'transprix_langue' || event.key === null) refresh();
  });
  refresh();
})();
