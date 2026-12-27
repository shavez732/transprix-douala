/* Préparation légère de la navigation classique → SPA, sans redirection automatique. */
(function(){
  'use strict';
  if(window.parent!==window || !/^https?:$/.test(location.protocol))return;
  const links=[...document.querySelectorAll('a[href="app/"],a[href="app/index.html"]')];
  if(!links.length)return;
  const base=new URL('app/',document.baseURI);
  let prepared=false, hoverTimer=null;
  const resources=['index.html','css/app.css','js/main.js','js/data.js','js/i18n.js','js/account.js','js/engine.js','js/contributions.js','js/help.js','js/legal.js','js/map.js'];
  function prepare(){
    if(prepared)return;
    const connection=navigator.connection;
    if(connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType||'')))return;
    prepared=true;
    // Ne jamais attendre ces hints pour naviguer. Le navigateur décide de leur priorité.
    for(const path of resources){
      const hint=document.createElement('link');hint.rel='prefetch';hint.href=new URL(path,base).href;document.head.appendChild(hint);
    }
  }
  function cancelHover(){if(hoverTimer!==null){clearTimeout(hoverTimer);hoverTimer=null;}}
  function reset(){cancelHover();for(const a of links){a.removeAttribute('aria-busy');a.classList.remove('tp-opening-spa');}}
  for(const a of links){
    a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){cancelHover();hoverTimer=setTimeout(()=>{hoverTimer=null;prepare();},120);}},{passive:true});
    a.addEventListener('pointerleave',cancelHover,{passive:true});
    a.addEventListener('focus',prepare);
    a.addEventListener('touchstart',prepare,{passive:true});
    a.addEventListener('click',e=>{
      if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target==='_blank')return;
      cancelHover();a.setAttribute('aria-busy','true');a.classList.add('tp-opening-spa');
      // Navigation native immédiate : pas d'attente de préchargement ni de délai artificiel.
    });
  }
  window.addEventListener('pageshow',reset);
  window.addEventListener('pagehide',reset);
})();
