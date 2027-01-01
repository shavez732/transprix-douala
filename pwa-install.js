// Rappels d'installation TransPrix partagés entre le site classique et la SPA.
(() => {
  const LAST_KEY = 'transprix_pwa_install_last_shown';
  const SIX_HOURS = 6 * 60 * 60 * 1000;
  const THREE_HOURS = 3 * 60 * 60 * 1000;
  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const apple = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const classic = !!document.getElementById('installToast');
  const toast = document.getElementById(classic ? 'installToast' : 'spaInstallToast');
  const banner = document.getElementById(classic ? 'btnPWAInstall' : 'spaInstallBanner');
  const installButton = document.getElementById(classic ? 'btnToastInstall' : 'installPwaToastButton');
  const dismissButton = document.getElementById(classic ? 'btnToastDismiss' : 'dismissPwaToast');
  const bannerButton = classic ? document.getElementById('btnPWAInstall') : document.getElementById('installPwaButton');
  let deferred = null, hideTimer = null, reminderTimer = null, installedThisSession = false;
  let cacheKey = 'transprix_pwa_cache_seen_' + (classic ? 'classic' : 'spa');
  let cacheChanged = false;

  const readLast = () => { try { return Number(localStorage.getItem(LAST_KEY)) || 0; } catch (_) { return 0; } };
  const writeLast = value => { try { localStorage.setItem(LAST_KEY, String(value)); } catch (_) {} };
  const installed = () => installedThisSession || isStandalone();
  const hide = () => {
    if (toast) { toast.style.display = 'none'; toast.hidden = true; }
    if (!classic && banner) banner.hidden = true;
    if (classic && banner) banner.style.display = 'none';
    clearTimeout(hideTimer);
  };
  const setCopy = () => {
    const en = (() => { try { return localStorage.getItem('transprix_langue') === 'en'; } catch (_) { return false; } })();
    if (!classic) {
      const title = toast?.querySelector('[data-install-toast-text]');
      if (title) title.textContent = en ? 'TransPrix can be installed on your home screen.' : 'TransPrix peut être installé sur votre écran d’accueil.';
      if (installButton) installButton.textContent = en ? 'Install' : 'Installer';
      if (bannerButton) bannerButton.textContent = en ? '📲 Install TransPrix' : '📲 Installer TransPrix';
      const bannerTitle = banner?.querySelector('[data-install-title]');
      const bannerDescription = banner?.querySelector('[data-install-description]');
      if (bannerTitle) bannerTitle.textContent = en ? 'Install TransPrix on your home screen' : 'Installez TransPrix sur votre écran d’accueil';
      if (bannerDescription) bannerDescription.textContent = en ? 'Open TransPrix quickly, just like a regular app.' : 'Retrouvez l’application rapidement, comme une application normale.';
    } else {
      const p = toast?.querySelector('p');
      if (p) p.innerHTML = en ? '<strong>Install TransPrix</strong><br>Add the app to your home screen for quick access.' : '<strong>Installer TransPrix</strong><br>Ajoutez l’application à votre écran d’accueil pour y accéder rapidement.';
      if (installButton) installButton.textContent = en ? 'Install' : 'Installer';
    }
    if (dismissButton) dismissButton.setAttribute('aria-label', en ? 'Close' : 'Fermer');
  };
  window.refreshPwaInstallButton = () => setCopy();
  const scheduleNext = () => {
    clearTimeout(reminderTimer);
    if (installed()) return;
    const elapsed = Date.now() - readLast();
    const wait = Math.max(1000, SIX_HOURS - elapsed);
    reminderTimer = setTimeout(() => show(true), wait);
  };
  function show(force = false) {
    if (installed() || !toast) return;
    if (!toast.hidden && toast.style.display === 'flex') { cacheChanged = false; return; }
    const now = Date.now();
    const previous = readLast();
    const dueByRefresh = isReload() && previous > 0 && now - previous >= THREE_HOURS;
    const dueByTime = previous === 0 || now - previous >= SIX_HOURS;
    if (!force && !cacheChanged && !dueByRefresh && !dueByTime) { scheduleNext(); return; }
    setCopy();
    toast.hidden = false;
    toast.style.display = 'flex';
    if (!classic && banner) banner.hidden = false;
    if (classic && banner) banner.style.display = 'block';
    writeLast(now);
    cacheChanged = false;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hide, 14000);
    scheduleNext();
  }
  function isReload() {
    try { return performance.getEntriesByType('navigation')[0]?.type === 'reload'; } catch (_) { return false; }
  }
  async function install() {
    if (deferred) {
      const prompt = deferred; deferred = null;
      try {
        await prompt.prompt();
        const result = await prompt.userChoice;
        if (result?.outcome === 'accepted') hide();
      } catch (error) { console.warn('Installation PWA non finalisée', error); }
      return;
    }
    const en = (() => { try { return localStorage.getItem('transprix_langue') === 'en'; } catch (_) { return false; } })();
    alert(apple
      ? (en ? 'On iPhone or iPad: open Safari’s Share menu, then choose “Add to Home Screen”.' : 'Sur iPhone ou iPad : ouvrez le menu Partager de Safari, puis choisissez « Sur l’écran d’accueil ».')
      : (en ? 'Open your browser menu and choose “Install app” or “Add to Home screen”, if available.' : 'Ouvrez le menu de votre navigateur puis choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil », si cette option est proposée.'));
  }
  if (installButton) installButton.addEventListener('click', install);
  if (bannerButton && bannerButton !== installButton) bannerButton.addEventListener('click', install);
  if (dismissButton) dismissButton.addEventListener('click', hide);
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferred = event;
    const previous = readLast();
    if (!previous || (isReload() && Date.now() - previous >= THREE_HOURS)) show(true);
    else scheduleNext();
  });
  window.addEventListener('appinstalled', () => { installedThisSession = true; hide(); clearTimeout(reminderTimer); });
  window.addEventListener('pageshow', () => { if (installed()) { hide(); clearTimeout(reminderTimer); } else checkDue(); });
  if (installed()) { hide(); return; }

  async function readCacheVersion() {
    if (!('serviceWorker' in navigator) || !('MessageChannel' in window)) return;
    try {
      const registration = await navigator.serviceWorker.getRegistration();
      const worker = registration?.active || navigator.serviceWorker.controller;
      if (!worker) return;
      const channel = new MessageChannel();
      const timeout = setTimeout(() => channel.port1.close(), 2000);
      channel.port1.onmessage = event => {
        if (event.data?.type !== 'TRANSPRIX_VERSION' || !/^[a-zA-Z0-9._-]{1,40}$/.test(event.data.version || '')) return;
        clearTimeout(timeout);
        try {
          const old = localStorage.getItem(cacheKey);
          if (old && old !== event.data.version) cacheChanged = true;
          localStorage.setItem(cacheKey, event.data.version);
        } catch (_) {}
        if (cacheChanged) show(true);
        channel.port1.close();
      };
      worker.postMessage({ type: 'TRANSPRIX_GET_VERSION' }, [channel.port2]);
    } catch (_) {}
  }
  function checkDue() {
    if (installed()) { hide(); clearTimeout(reminderTimer); return; }
    const previous = readLast();
    const elapsed = previous ? Date.now() - previous : SIX_HOURS;
    if (isReload() && previous && elapsed >= THREE_HOURS) show(true);
    else if (elapsed >= SIX_HOURS) show(true);
    else scheduleNext();
  }
  window.addEventListener('load', () => {
    setTimeout(checkDue, apple && !readLast() ? 1000 : 1400);
    readCacheVersion();
  }, { once: true });
  navigator.serviceWorker?.addEventListener('controllerchange', readCacheVersion);
  window.addEventListener('focus', checkDue);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { checkDue(); readCacheVersion(); } });
})();
