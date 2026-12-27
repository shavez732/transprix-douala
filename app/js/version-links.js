// Navigation entre les deux interfaces et mémorisation de la préférence PWA.
(function () {
  var KEY = 'transprix_pwa_preferred_version';
  function save(version) {
    if (version !== 'spa' && version !== 'classic') return;
    try { localStorage.setItem(KEY, version); } catch (error) {}
  }
  function refresh() {
    var en = false;
    try { en = localStorage.getItem('transprix_langue') === 'en'; } catch (error) {}
    document.querySelectorAll('[data-tp-version]').forEach(function (link) {
      link.textContent = link.dataset.tpVersion === 'spa'
        ? (en ? 'Open SPA' : 'Ouvrir la SPA')
        : (en ? 'Classic site' : 'Site classique');
    });
  }
  // Les simulateurs classiques embarqués dans la SPA ne doivent pas écraser
  // la préférence de l'interface parente.
  if (window.top === window.self) {
    save(location.pathname.indexOf('/app/') !== -1 ? 'spa' : 'classic');
  }
  document.addEventListener('click', function (event) {
    var link = event.target && event.target.closest
      ? event.target.closest('[data-tp-version]') : null;
    if (link) save(link.dataset.tpVersion);
    setTimeout(refresh, 0);
  });
  refresh();
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', refresh);
})();
