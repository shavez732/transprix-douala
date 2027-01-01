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
    var isSpaPage = location.pathname.indexOf('/app/') !== -1 || location.pathname.endsWith('/app');
    document.querySelectorAll('[data-tp-version]').forEach(function (link) {
      // Dans la SPA, conserver le libellé dédié et la structure typographique du bouton.
      // Ce traitement conditionnel ne change pas les libellés du site classique.
      if (isSpaPage && link.dataset.tpVersion === 'classic') {
        if (link.classList.contains('spa-classic-cta')) {
          var parts = link.querySelectorAll(':scope > span');
          var emphasis = link.querySelector(':scope > strong');
          if (parts.length) parts[0].textContent = en ? 'Open the' : 'Ouvrir la';
          if (emphasis) emphasis.textContent = en ? 'classic view' : 'vue classique';
        } else {
          link.textContent = en ? 'Open the classic view ↗' : 'Ouvrir la vue classique ↗';
        }
        return;
      }
      // Les liens du tiroir contiennent des pictogrammes et une flèche.
      // Ne modifier que le libellé, sans détruire leur structure ni leurs styles.
      var drawerLabel = link.querySelector('.drawer-icon + span');
      if (drawerLabel) {
        drawerLabel.textContent = link.dataset.tpVersion === 'spa'
          ? (en ? 'New interface' : 'Nouvelle interface')
          : (en ? 'Classic site' : 'Site classique');
        return;
      }
      if (link.dataset.tpVersion === 'classic' && link.querySelector('span')) {
        var icon = link.querySelector('span');
        link.replaceChildren(document.createTextNode(en ? 'Open the classic site ' : 'Retrouver le site classique '), icon);
        return;
      }
      link.textContent = link.dataset.tpVersion === 'spa'
  ? (en ? 'New TransPrix interface · App' : 'Nouvelle expérience TransPrix · App')
  : (en ? 'Open classic site ↗' : 'Ouvrir le site classique ↗');
    });
  }
  // Les simulateurs classiques embarqués dans la SPA ne doivent pas écraser
  // la préférence de l'interface parente.
  if (window.top === window.self) {
    // Déduire la racine du fichier chargé, pas du nom du dépôt (qui peut être « app »).
    var script = document.currentScript;
    if (script && script.src) {
      var spaPage = new URL('../../app/index.html', script.src);
      var spaPath = spaPage.pathname;
      var spaDirectory = spaPath.slice(0, spaPath.lastIndexOf('/') + 1);
      save(location.pathname === spaPath || location.pathname === spaDirectory ? 'spa' : 'classic');
    }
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
