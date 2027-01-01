let mapModulePromise=null,mapApi=null;
const getMapModule=()=>mapModulePromise||(mapModulePromise=import("./map.js").then(module=>(mapApi=module,module)));
const {setLanguage,language,t,translateMessage,tr}=await import("./i18n.js");
const {CITY_DEFS,loadCity,loadAvailableCities,cityDef}=await import("./data.js");
let accountModulePromise=null,engineModulePromise=null,legalModulePromise=null,helpModulePromise=null,contributionsModulePromise=null;
const getAccountModule=()=>accountModulePromise||(accountModulePromise=import("./account.js"));
const getEngineModule=()=>engineModulePromise||(engineModulePromise=import("./engine.js"));
const getLegalModule=()=>legalModulePromise||(legalModulePromise=import("./legal.js"));
const getHelpModule=()=>helpModulePromise||(helpModulePromise=import("./help.js"));
const getContributionsModule=()=>contributionsModulePromise||(contributionsModulePromise=import("./contributions.js"));

// Préférences de l’interface : repli en mémoire si le stockage est bloqué.
// Ce stockage de secours ne remplace pas celui de l’authentification.
const uiMemory=new Map(),uiPending=new Set();
const uiStorage={
 getItem(key){
  // Une écriture refusée reste disponible dans cet onglet, sans masquer
  // une suppression réelle effectuée par l’autre interface.
  if(uiPending.has(key))return uiMemory.get(key)??null;
  try{const value=localStorage.getItem(key);if(value===null)uiMemory.delete(key);else uiMemory.set(key,value);return value;}
  catch{return uiMemory.get(key)??null;}
 },
 setItem(key,value){value=String(value);uiMemory.set(key,value);try{localStorage.setItem(key,value);uiPending.delete(key);}catch{uiPending.add(key);}}
};

const view=document.getElementById("view");
const search=document.getElementById("globalSearch");
const clearSearch=document.getElementById("clearSearch");
const sharedCityKey="transprix_ville_active_v1";
let currentCityId=uiStorage.getItem(sharedCityKey)||"douala";
let cityRenderSequence=0;
let pendingMapLoadCancel=null;
function delayedLeafletLoad(sequence){
 if(pendingMapLoadCancel)pendingMapLoadCancel();
 return new Promise(resolve=>{
  const timer=setTimeout(async()=>{
   pendingMapLoadCancel=null;
   if(sequence!==cityRenderSequence||route()!=="map"){resolve(false);return;}
   try{const api=await getMapModule();if(sequence!==cityRenderSequence||route()!=="map"){resolve(false);return;}resolve(await api.ensureLeaflet());}catch{resolve(false);}
  },3000);
  pendingMapLoadCancel=()=>{clearTimeout(timer);pendingMapLoadCancel=null;resolve(false);};
 });
}
let pendingMapPlace=null;
let currentRoute="home",allLoaded=false,allPlaces=[],visiblePlaces=[],mapPlaces=[],mapResultPlaces=[],mapCityId=currentCityId,searchSequence=0;
let selectedDeparture=null,selectedArrival=null;
let lang=uiStorage.getItem("transprix_langue")||"fr";
setLanguage(lang);
// Les catégories restent stockées en français pour préserver filtres et identifiants ;
// seul leur libellé affiché suit la langue choisie.
const displayLabel=value=>translateMessage(value,"fr",language());
// Les identifiants restent français ; la recherche accepte les deux libellés locaux.
const searchableLabels=(...values)=>values.flatMap(value=>[value,translateMessage(value,"fr","en")]).filter(Boolean).join(" ");
function syncLanguageChrome(){
 const fr=language()==="fr";
 document.title=fr?"TransPrix — Application":"TransPrix — App";
 const description=document.querySelector('meta[name="description"]');
 if(description)description.content=tr("Explorez les villes, les lieux et préparez vos déplacements avec TransPrix Cameroun.","Explore cities, find places and plan journeys with TransPrix Cameroon.");
 const languageButton=document.getElementById("languageToggle");
 languageButton.textContent=fr?"🌐 EN":"🌐 FR";
 languageButton.setAttribute("aria-label",tr("Changer la langue de l’interface vers l’anglais","Switch the interface language to French"));
 languageButton.setAttribute("title",tr("Langue actuelle : français · Appuyer pour English","Current language: English · Tap for français"));
 languageButton.setAttribute("aria-pressed",String(!fr));
 languageButton.dataset.currentLanguage=fr?"fr":"en";
 const brand=document.querySelector(".brand");if(brand)brand.setAttribute("aria-label",tr("TransPrix Cameroun — Accueil","TransPrix Cameroon — Home"));
 search.placeholder=tr("Rechercher une ville ou un lieu…","Search for a city or place…");
 search.setAttribute("aria-label",tr("Rechercher une ville ou un lieu","Search for a city or place"));
 clearSearch.setAttribute("aria-label",tr("Effacer la recherche","Clear search"));
 const classicLink=document.querySelector(".tp-version-link");
 if(classicLink){classicLink.textContent=tr("Site classique","Classic site");classicLink.title=tr("Version classique","Classic version");}
 const skip=document.getElementById("skipToContent");if(skip)skip.textContent=tr("Aller au contenu","Skip to content");
 const installBanner=document.getElementById("spaInstallBanner");if(installBanner)installBanner.setAttribute("aria-label",tr("Installation TransPrix","Install TransPrix"));
 const menuLinks=document.getElementById("menuLinks");if(menuLinks)menuLinks.setAttribute("aria-label",tr("Navigation","Navigation"));
 const like=document.querySelector(".header-like");if(like)like.setAttribute("aria-label",tr("J’aime TransPrix","Like TransPrix"));
 document.querySelector(".bottom-nav").setAttribute("aria-label",tr("Navigation principale","Main navigation"));
 document.getElementById("openMainMenu").setAttribute("aria-label",tr("Ouvrir le menu principal","Open main menu"));
 document.getElementById("closeMainMenu").setAttribute("aria-label",tr("Fermer le menu","Close menu"));
}
syncLanguageChrome();

const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const countLabel=n=>`${n.toLocaleString(language()==="fr"?"fr-FR":"en-US")} ${t("places")}`;
let cityCountsCache = null;
let cityCountsPromise = null;
function cityCountText(id) {
 const count = Number(cityCountsCache?.[id]?.count);
 return Number.isSafeInteger(count) && count >= 0 ? countLabel(count) : "";
}
function updateCityCountElements() {
 document.querySelectorAll("[data-city-count]").forEach(el => {
  const label = cityCountText(el.dataset.cityCount);
  if (label) el.textContent = label;
 });
}
function chargerCompteursVillesSPA() {
 if (!cityCountsPromise) {
  cityCountsPromise = fetch("../city-counts.json", {cache:"no-cache"})
   .then(response => { if (!response.ok) throw new Error("Compteurs des villes indisponibles"); return response.json(); })
   .then(manifest => { cityCountsCache = manifest.cities || {}; updateCityCountElements(); return cityCountsCache; })
   .catch(() => { cityCountsPromise = null; return {}; });
 }
 return cityCountsPromise;
}
let tripState={}, compareReturn=false;
// Brouillon local à l’onglet + contrat partagé avec le site classique.
// Le contrat conserve les noms et la ville, jamais les résultats tarifaires.
const tripDraftKey="transprix_spa_trip_draft_v1";
const sharedTripKey="transprix_trajet_villes";
const placeUpdateSessionKey="transprix_spa_place_update_v1";
const cityExplorerStatePrefix="transprix_spa_city_explorer_v1:";
const validTripDraft=d=>!!(d&&CITY_DEFS.some(c=>c.id===d.city)&&typeof d.depart==="string"&&typeof d.arrivee==="string");
function readClassicTrip(){
 try{
  const raw=JSON.parse(localStorage.getItem(sharedTripKey)||"null");
  if(!raw||typeof raw!=="object")return null;
  const city=raw.departVille||raw.arriveeVille;
  const departure=String(raw.departNom||raw.depart||"").trim();
  const arrival=String(raw.arriveeNom||raw.arrivee||"").trim();
  if(!city||!CITY_DEFS.some(c=>c.id===city)||(raw.departVille&&raw.arriveeVille&&raw.departVille!==raw.arriveeVille)||(!departure&&!arrival))return null;
  return {city,depart:departure,arrivee:arrival,round:raw.round===true,calculated:false,updatedAt:Number(raw.updatedAt)||0};
 }catch{return null;}
}
let initialTripDraft=null;
try{
 const saved=JSON.parse(sessionStorage.getItem(tripDraftKey)||"null");
 if(validTripDraft(saved)&&saved.city===currentCityId)initialTripDraft=saved;
 else if(saved)sessionStorage.removeItem(tripDraftKey);
}catch{}
const classicTrip=readClassicTrip();
// Un transfert classique plus récent prime ; un ancien brouillon de session
// ne peut jamais réimposer une ville qui vient d’être changée dans le classique.
if(classicTrip&&(!initialTripDraft||classicTrip.updatedAt>Number(initialTripDraft.updatedAt||0))){
 initialTripDraft=classicTrip;
 try{sessionStorage.setItem(tripDraftKey,JSON.stringify({...classicTrip,updatedAt:classicTrip.updatedAt||Date.now(),source:"classic"}));}catch{}
}
let restoreTripResults=false;
if(validTripDraft(initialTripDraft)){
 currentCityId=initialTripDraft.city;tripState={depart:initialTripDraft.depart,arrivee:initialTripDraft.arrivee};compareReturn=initialTripDraft.round===true;
 restoreTripResults=initialTripDraft.calculated===true;
 uiStorage.setItem(sharedCityKey,currentCityId);
}
function saveTripDraft(city,depart,arrivee,round,calculated=false){
 restoreTripResults=false;
 if(!CITY_DEFS.some(c=>c.id===city))return;
 const departure=String(depart||"").trim(),arrival=String(arrivee||"").trim(),updatedAt=Date.now();
 const draft={city,depart:departure,arrivee:arrival,round:!!round,calculated:!!calculated,updatedAt};
 try{sessionStorage.setItem(tripDraftKey,JSON.stringify(draft));}catch{}
 // Même schéma que villes.html -> index.html ; pret=false invalide proprement un ancien trajet complet.
 try{localStorage.setItem(sharedTripKey,JSON.stringify({version:1,source:"spa",pret:!!(departure&&arrival),departVille:city,arriveeVille:city,departNom:departure,arriveeNom:arrival,round:!!round,updatedAt}));}catch{}
 uiStorage.setItem(sharedCityKey,city);
}
function activateCity(id){
 if(!CITY_DEFS.some(c=>c.id===id))return false;
 if(currentCityId!==id){
  currentCityId=id;mapCityId=id;tripState={depart:"",arrivee:""};compareReturn=false;
  saveTripDraft(id,"","",false,false);
 }else uiStorage.setItem(sharedCityKey,id);
 return true;
}

// Les anciens liens du site classique ?mode=update sont aussi des points d’entrée SPA.
function normalizePlaceUpdate(raw){
 if(!raw||!CITY_DEFS.some(c=>c.id===raw.cityId)||typeof raw.name!=="string"||!raw.name.trim()||raw.lat==null||String(raw.lat).trim()===""||raw.lon==null||String(raw.lon).trim()==="")return null;
 const lat=Number(raw.lat),lon=Number(raw.lon);
 if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return null;
 const def=CITY_DEFS.find(c=>c.id===raw.cityId);
 return {id:String(raw.id||raw.cityId+":"+raw.name+":"+lat+":"+lon),name:raw.name.trim(),cityId:raw.cityId,city:def.name,lat,lon,category:"",subcategory:""};
}
let pendingPlaceUpdate=null,invalidPlaceUpdate=false;
function clearPlaceUpdateQuery(){
 const params=new URLSearchParams(location.search);
 for(const key of ["mode","ville","lieu","lat","lon","id"])params.delete(key);
 const query=params.toString();
 history.replaceState(history.state,document.title,location.pathname+(query?"?"+query:"")+location.hash);
}
try{
 const params=new URLSearchParams(location.search);
 if(params.get("mode")==="update"){
  pendingPlaceUpdate=normalizePlaceUpdate({cityId:params.get("ville"),name:params.get("lieu"),lat:params.get("lat"),lon:params.get("lon"),id:params.get("id")});
  invalidPlaceUpdate=!pendingPlaceUpdate;
  if(pendingPlaceUpdate){try{sessionStorage.setItem(placeUpdateSessionKey,JSON.stringify(pendingPlaceUpdate));}catch{}currentCityId=pendingPlaceUpdate.cityId;uiStorage.setItem(sharedCityKey,currentCityId);}
  // Garder les paramètres pendant l’affichage : l’URL reste rechargeable et partageable.
  if(location.hash!=="#/place")history.replaceState(history.state,document.title,location.pathname+location.search+"#/place");
 }else if(!location.hash||location.hash==="#/place"){
  const saved=JSON.parse(sessionStorage.getItem(placeUpdateSessionKey)||"null");pendingPlaceUpdate=normalizePlaceUpdate(saved);
  if(pendingPlaceUpdate){currentCityId=pendingPlaceUpdate.cityId;uiStorage.setItem(sharedCityKey,currentCityId);}
 }
}catch{invalidPlaceUpdate=true;}
let account=null, accountKnown=false, accountLoadError=null;
async function accountRequest(operation,values={}){const api=await getAccountModule();return api.accountAction(operation,values);}
let liveStats={visits:null,online:null,likes:null,liked:false};
function updateStats(){
 const fmt=n=>n==null?'—':Number(n).toLocaleString(language()==='fr'?'fr-FR':'en-US');
 document.querySelectorAll('[data-live-stat]').forEach(el=>{el.textContent=fmt(liveStats[el.dataset.liveStat]);});
 const headerLike=document.querySelector(".header-like");
 if(headerLike){const fr=language()==="fr";headerLike.setAttribute("aria-label",liveStats.liked?(fr?"Retirer mon J’aime TransPrix":"Remove my TransPrix like"):(fr?"J’aime TransPrix":"Like TransPrix"));headerLike.setAttribute("aria-pressed",String(!!liveStats.liked));headerLike.classList.toggle("is-liked",!!liveStats.liked);headerLike.disabled=false;}
 const b=document.getElementById('toggleLike');if(b){b.setAttribute('aria-pressed',String(liveStats.liked));b.disabled=false;b.textContent=liveStats.liked?(language()==='fr'?'♥ Retirer mon J’aime':'♥ Unlike'):(language()==='fr'?'♡ J’aime TransPrix':'♡ Like TransPrix');}
}
function initializeAccount(){
 getAccountModule().then(api=>{
  api.watchStats(s=>{liveStats=s;updateStats();});
  api.startAccount().catch(error=>{accountLoadError=error;accountKnown=true;if(["profile","dashboard","register"].includes(route()))renderProfile();});
  api.watchAccount(value=>{account=value;accountKnown=true;accountLoadError=null;paintAccountNav();if(["profile","dashboard","register"].includes(route()))renderProfile();if(route()==="like")renderLike();});
 }).catch(error=>{accountLoadError=error;accountKnown=true;if(["profile","dashboard","register"].includes(route()))renderProfile();});
}
const headerLikeButton=document.querySelector(".header-like");
headerLikeButton?.addEventListener("click",async()=>{if(headerLikeButton.disabled)return;headerLikeButton.disabled=true;try{await accountRequest("toggleLike");}catch(e){alert(e.message||tr("Impossible de mettre à jour votre J’aime.","Unable to update your like."));}finally{headerLikeButton.disabled=false;}});
function route(){const h=location.hash.replace(/^#\/?/,"").split("/");return h[0]||"home";}
function paintAccountNav(){
 const a=document.querySelector('.nav-item[data-route="profile"]');if(!a)return;
 const icon=a.querySelector(".nav-icon");if(!icon)return;
 if(!icon.dataset.original)icon.dataset.original=icon.innerHTML;
 const initial=account?.name?.trim()?.[0]||account?.email?.trim()?.[0];
 if(initial){icon.textContent=initial.toLocaleUpperCase();icon.classList.add("account-initial");}else{icon.innerHTML=icon.dataset.original;icon.classList.remove("account-initial");}
}
function setActiveNav(r){document.querySelectorAll(".nav-item").forEach(a=>a.classList.toggle("active",a.dataset.route===r));}
function headerSearch(q){search.value=q||"";clearSearch.classList.toggle("visible",!!q);}
function pageTitle(title,sub){return `<div class="page-title"><h1>${title}</h1><p>${sub}</p></div>`;}
let activeCacheVersion="—", appWorkerRegistration=null;
function paintCacheVersion(){document.querySelectorAll('[data-cache-version]').forEach(el=>{el.textContent=activeCacheVersion;});}
function requestCacheVersion(){
 if(!('serviceWorker' in navigator)||!('MessageChannel' in window))return;
 Promise.resolve(appWorkerRegistration).then(reg=>{
  const worker=reg?.active||navigator.serviceWorker.controller;if(!worker)return;
  const channel=new MessageChannel();let settled=false;
  const timer=setTimeout(()=>{if(!settled)channel.port1.close();},1800);
  channel.port1.onmessage=e=>{if(e.data?.type!=='TRANSPRIX_VERSION'||!/^[a-zA-Z0-9._-]{1,40}$/.test(e.data.version||''))return;settled=true;clearTimeout(timer);activeCacheVersion=e.data.version;paintCacheVersion();

   channel.port1.close();};
  worker.postMessage({type:'TRANSPRIX_GET_VERSION'},[channel.port2]);
 }).catch(()=>{});
}
function footer(){const fr=language()==="fr";return `<footer class="app-footer"><div class="app-footer-brand"><strong>TransPrix <span>${tr('Cameroun','Cameroon')}</span></strong><small>${fr?'Mobilité urbaine · Informations et estimations':'Urban mobility · Information and estimates'}</small></div><nav aria-label="${fr?'Informations':'Information'}"><a href="#/about">${fr?'À propos':'About'}</a><a href="#/contact">${fr?'Contact':'Contact'}</a><a href="#/legal/notice">${fr?'Mentions légales':'Legal notice'}</a><a href="#/legal/privacy">${fr?'Confidentialité':'Privacy'}</a></nav><div class="app-footer-meta"><span>© 2027 TransPrix Cameroun · ${fr?'Tous droits réservés':'All rights reserved'}</span><span>${fr?'Version du cache':'Cache version'} <b data-cache-version>${esc(activeCacheVersion)}</b></span></div></footer>`;}
function renderAbout(){
 const fr=language()==="fr";
 view.innerHTML=`<div class="page-title"><h1>${tr('À propos de TransPrix','About TransPrix')}</h1><p>${tr('La plateforme citoyenne pour estimer en quelques secondes le juste prix des déplacements en moto-taxi et taxi urbain au Cameroun (Douala, Yaoundé, Bafoussam, Garoua, Bertoua, Buéa, Ebolowa, Bamenda, Ngaoundéré, Maroua).','A civic platform for estimating fair motorcycle-taxi and urban taxi fares in Cameroon (Douala, Yaoundé, Bafoussam, Garoua, Bertoua, Buea, Ebolowa, Bamenda, Ngaoundéré, Maroua).')}</p></div><section class="panel about-brand-panel"><div class="about-brand-mark"><img src="../images/logo-transprix.png" alt="TransPrix" onerror="this.style.display='none'"><div><strong>TransPrix</strong><span>${tr('Cameroun','Cameroon')}</span></div></div><p>${tr('TransPrix aide les usagers à explorer les villes, retrouver des lieux et préparer leurs déplacements en consultant les informations et estimations disponibles. Le projet évolue progressivement pour mieux servir les mobilités urbaines au Cameroun.','TransPrix helps people explore cities, find places and plan journeys using available information and estimates. The project is evolving to better serve urban mobility in Cameroon.')}</p><div class="about-values"><span>🇨🇲 ${tr('Ancrage camerounais','Rooted in Cameroon')}</span><span>📍 ${tr('Villes et lieux','Cities and places')}</span><span>↗ ${tr('Mobilité urbaine','Urban mobility')}</span></div></section><section class="panel about-info-panel"><h2>${tr('Informations sur l’application','Application information')}</h2><dl><div><dt>${tr('Plateforme','Platform')}</dt><dd>${tr('TransPrix Cameroun','TransPrix Cameroon')}</dd></div><div><dt>${tr('Développement','Development')}</dt><dd>SHL_Tech</dd></div><div><dt>${tr('Interface','Interface')}</dt><dd>${tr('Nouvelle expérience SPA','New SPA experience')}</dd></div><div><dt>${tr('Version du cache actif','Active cache version')}</dt><dd><strong data-cache-version>${esc(activeCacheVersion)}</strong></dd></div></dl><p class="muted small">${tr('La version du cache identifie les ressources techniques actuellement utilisées par cette installation. Elle peut évoluer lors des mises à jour et ne représente pas un numéro de version commerciale.','The cache version identifies the technical resources currently used by this installation. It can change during updates and is not a commercial app version.')}</p></section><section class="panel about-links-panel"><h2>${tr('Repères et informations utiles','Useful information')}</h2><div class="info-links"><a href="#/guide">${tr('Guide d’utilisation','User guide')} <span>›</span></a><a href="#/contact">${tr('Contacter l’équipe','Contact the team')} <span>›</span></a><a href="#/legal/notice">${tr('Mentions légales','Legal notice')} <span>›</span></a><a href="#/legal/terms">${tr('Conditions d’utilisation','Terms of use')} <span>›</span></a><a href="#/legal/privacy">${tr('Confidentialité','Privacy')} <span>›</span></a><a href="../index.html" data-tp-version="classic">${tr('Retrouver le site classique','Open the classic site')} <span>↗</span></a></div></section>${footer()}`;
 paintCacheVersion();
}
function cityCard(c){return `<button class="city-card" data-city="${c.id}"><div class="city-photo"><img src="../images/${c.image}" alt="" onerror="this.outerHTML='<span>${c.emoji}</span>'"></div><div class="city-info"><strong>${c.name}</strong><small class="city-place-count" data-city-count="${c.id}">${cityCountText(c.id)}</small><small>${t("open_city")||"Explorer la ville"} →</small></div></button>`;}
function quickCard(icon,title,sub,href){return `<a class="quick-card" href="#/${href}"><span class="quick-icon">${icon}</span><strong>${title}</strong><small>${sub}</small></a>`;}
function homeTripField(id,label,value){return `<div class="form-group trip-place-field"><label for="${id}">${label}</label><div class="trip-input-wrap"><input id="${id}" class="field" required autocomplete="off" aria-autocomplete="list" aria-controls="${id}Options" aria-expanded="false" value="${esc(value||"")}" placeholder="${language()==="fr"?(id==="homeDepart"?"Entrez le point de départ...":"Entrez la destination..."):(id==="homeDepart"?"Enter the departure point...":"Enter the destination...")}"><button class="trip-clear" type="button" id="${id}Clear" aria-label="${language()==="fr"?"Effacer":"Clear"}">×</button></div><div class="trip-options" id="${id}Options" role="listbox" hidden></div></div>`;}
let homeGuideIdleTimer=null,homeGuideActivityReady=false;

async function renderHome(){
 view.innerHTML=`<section class="hero"><div class="hero-copy"><p class="eyebrow">${t("eyebrow")}</p><span class="app-experience-tag"><span aria-hidden="true">✦</span> ${language()==="fr"?"Nouvelle expérience TransPrix":"The new TransPrix experience"}</span><h1>${t("hero_title")}</h1><p>${t("hero_text")}</p></div><div class="hero-visual"><svg viewBox="0 0 260 190" fill="none" aria-hidden="true"><path d="M25 145C67 95 90 165 137 103S206 78 235 35" stroke="white" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 11"/><circle cx="25" cy="145" r="10" fill="#fff"/><circle cx="235" cy="35" r="10" fill="#f4a340"/><path d="M108 42c0-15 12-27 27-27s27 12 27 27c0 20-27 48-27 48s-27-28-27-48Z" fill="#fff" fill-opacity=".95"/><circle cx="135" cy="42" r="8" fill="#0e6ba8"/></svg><span class="pin">✦</span></div></section>
 <div class="spa-announcement" role="status"><span aria-hidden="true">✨</span> <strong>${language()==="fr"?"À VENIR :":"COMING SOON:"}</strong> ${language()==="fr"?"Kribi, Édéa et Limbé bientôt disponibles !":"Kribi, Edéa and Limbe coming soon!"}</div>
 <section class="panel" id="homeTrip"><h2>${t("trip_title")}</h2><form id="homeTripForm" class="trip-form">
 <div class="form-group"><label for="homeCity">${t("city")}</label><select id="homeCity" class="field">${CITY_DEFS.map(c=>`<option value="${c.id}" ${c.id===currentCityId?"selected":""}>${c.name}</option>`).join("")}</select></div>
 ${homeTripField("homeDepart",t("departure"),tripState.depart)}
 ${homeTripField("homeArrival",t("arrival"),tripState.arrivee)}
 <button class="btn" id="homeCalculate" type="submit" disabled>${tr("Afficher le trajet","Show the route")}</button></form></section>
 <div class="section-head home-guide-heading"><div><h2>${t("quick_title")}</h2><p>${t("quick_sub")}</p></div><button type="button" class="guide-light home-guide-light" id="homeGuideLight" aria-label="${tr('Ouvrir le guide d’utilisation','Open user guide')}" title="${tr('Guide d’utilisation','User guide')}" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6m-5 3h4m-5-6c0-2-3-3.5-3-7a6 6 0 0 1 12 0c0 3.5-3 5-3 7z"/></svg></button></div>
 <div class="quick-grid home-shortcuts">${quickCard("↗",t("q_trip"),t("q_trip_sub"),"trips")}${quickCard("▦",t("q_city"),t("q_city_sub"),"cities")}${quickCard("⌖",t("q_map"),t("q_map_sub"),"map")}${quickCard("◎",t("nav_profile"),t("profile_guest"),"profile")}</div>
 <div class="section-head"><div><h2>${t("featured")}</h2><p>${t("featured_sub")}</p></div><a class="text-link" href="#/cities">${t("see_all")} →</a></div>
 <div class="city-carousel-controls"><button class="btn secondary" id="cityPrev" aria-label="${language()==="fr"?"Précédent":"Previous"}">‹</button><button class="btn secondary" id="cityNext" aria-label="${language()==="fr"?"Suivant":"Next"}">›</button></div><div class="city-grid city-carousel" id="homeCityCarousel">${CITY_DEFS.map(cityCard).join("")}</div>
 <section class="panel live-stats" aria-label="${language()==="fr"?"Activité TransPrix":"TransPrix activity"}"><span class="live-stat live-stat-visits">👁 ${language()==="fr"?"Visites totales":"Total visits"} : <strong data-live-stat="visits">—</strong></span><span class="live-stat live-stat-online">● ${language()==="fr"?"En ligne":"Online"} : <strong data-live-stat="online">—</strong></span><a class="live-stat live-stat-likes" href="#/like">♡ ${language()==="fr"?"J’aime":"Likes"} : <strong data-live-stat="likes">—</strong></a></section>
 <section class="home-services" aria-labelledby="servicesTitle"><div class="section-head"><div><h2 id="servicesTitle">${language()==="fr"?"Services et informations":"Services and information"}</h2><p>${language()==="fr"?"Contribuer, contacter et mieux utiliser TransPrix.":"Contribute, get in touch and learn to use TransPrix."}</p></div></div>
 <div class="service-grid">
 ${quickCard("🧾",language()==="fr"?"Signaler un trajet":"Report a route",language()==="fr"?"Un trajet manque dans les résultats ?":"A route missing from the results?","suggest")}
 ${quickCard("💶",language()==="fr"?"Proposer un tarif":"Suggest a fare",language()==="fr"?"Après avoir calculé votre trajet":"After calculating your journey","trips")}
 ${quickCard("📍",language()==="fr"?"Proposer ou corriger un lieu":"Suggest or correct a place",language()==="fr"?"Enrichir la carte TransPrix":"Improve the TransPrix map","place")}
 ${quickCard("☆",language()==="fr"?"Mes favoris":"My favorites",language()==="fr"?"Retrouver mes lieux enregistrés":"Find your saved places","favorites")}
 ${quickCard("✉",language()==="fr"?"Écrire un message":"Send a message",language()==="fr"?"Contacter l’équipe TransPrix":"Contact the TransPrix team","contact")}
 ${quickCard("🤝",language()==="fr"?"Soutenir le projet":"Support the project",language()==="fr"?"Contribuer à son développement":"Help it grow","donate")}
 ${quickCard("♡",language()==="fr"?"J’aime TransPrix":"Like TransPrix",language()==="fr"?"Soutenir la plateforme":"Support the platform","like")}
 ${quickCard("▤",language()==="fr"?"Guide d’utilisation":"User guide",language()==="fr"?"Comprendre les services":"Learn how to use the services","guide")}
 ${quickCard("⚖",language()==="fr"?"Informations légales":"Legal information",language()==="fr"?"Conditions et confidentialité":"Terms and privacy","legal")}
 </div></section>
 <section class="home-info" aria-labelledby="infoTitle"><div class="section-head"><div><h2 id="infoTitle">${language()==="fr"?"Informations pratiques":"Practical information"}</h2><p>${language()==="fr"?"Retrouvez les règles et les informations du service.":"Find service information and policies."}</p></div></div>
 <div class="info-links"><a href="#/legal/notice">${language()==="fr"?"Mentions légales":"Legal notice"} <span>›</span></a><a href="#/legal/terms">${language()==="fr"?"Conditions d’utilisation":"Terms of use"} <span>›</span></a><a href="#/legal/privacy">${language()==="fr"?"Confidentialité":"Privacy"} <span>›</span></a></div></section>${footer()}`;
 setupHomeGuide();
 updateStats();
 void chargerCompteursVillesSPA();
 const carousel=document.getElementById("homeCityCarousel");
 const prev=document.getElementById("cityPrev"),next=document.getElementById("cityNext");
 const move=dir=>carousel.scrollBy({left:dir*(carousel.firstElementChild?.getBoundingClientRect().width+12||180),behavior:"smooth"});
 prev.onclick=()=>move(-1);next.onclick=()=>move(1);
 const syncCarousel=()=>{prev.disabled=carousel.scrollLeft<=1;next.disabled=carousel.scrollLeft+carousel.clientWidth>=carousel.scrollWidth-1;};
 carousel.addEventListener("scroll",syncCarousel,{passive:true});requestAnimationFrame(syncCarousel);
 updateStats();
 const city=document.getElementById("homeCity"), form=document.getElementById("homeTripForm");
 const fields=[document.getElementById("homeDepart"),document.getElementById("homeArrival")];
 const submit=document.getElementById("homeCalculate");let places=[],loadSeq=0;
 const selected=new Map();
 const listFor=i=>document.getElementById(i.id+"Options");
 const close=i=>{listFor(i).hidden=true;i.setAttribute("aria-expanded","false");i.removeAttribute("aria-activedescendant");};
 const sync=()=>{submit.disabled=!(fields.every(i=>selected.has(i)&&selected.get(i).name===i.value)&&selected.get(fields[0])?.id!==selected.get(fields[1])?.id);fields.forEach(i=>{document.getElementById(i.id+"Clear").hidden=!i.value;});};
 const save=()=>{tripState={depart:fields[0].value,arrivee:fields[1].value};saveTripDraft(city.value,tripState.depart,tripState.arrivee,compareReturn);};
 function draw(i){fields.filter(x=>x!==i).forEach(close);const box=listFor(i),q=i.value.trim();if(!q||selected.has(i)){close(i);return;}
 const hits=suggestTripPlaces(places,q);box.innerHTML=hits.map(p=>`<button type="button" role="option" aria-selected="false" data-trip-option data-id="${esc(p.id)}"><strong>${esc(p.name)}</strong><small>${esc(displayLabel(p.subcategory||p.category||""))}</small></button>`).join("")||`<p class="trip-no-options">${language()==="fr"?"Aucun lieu correspondant":"No matching place"}</p>`;
 box.hidden=false;i.setAttribute("aria-expanded","true");}
 function choose(i,p){i.value=p.name;selected.set(i,p);close(i);save();sync();}
 fields.forEach(i=>{const box=listFor(i);i.addEventListener("input",()=>{selected.delete(i);save();sync();draw(i);});i.addEventListener("focus",()=>draw(i));i.addEventListener("blur",()=>setTimeout(()=>{if(!box.contains(document.activeElement))close(i);},100));
 box.addEventListener("pointerdown",e=>{if(e.target.closest("button"))e.preventDefault();});box.addEventListener("click",e=>{const b=e.target.closest("button[data-id]");const p=b&&places.find(x=>x.id===b.dataset.id);if(p)choose(i,p);});
 i.addEventListener("keydown",e=>{if(e.key==="Escape"){close(i);return;}if(box.hidden)return;const buttons=[...box.querySelectorAll("button[data-id]")];if(!buttons.length)return;let k=buttons.findIndex(b=>b.getAttribute("aria-selected")==="true");if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();k=k<0?(e.key==="ArrowDown"?0:buttons.length-1):(k+(e.key==="ArrowDown"?1:-1)+buttons.length)%buttons.length;buttons.forEach((b,j)=>b.setAttribute("aria-selected",String(j===k)));buttons[k].id=i.id+"Option"+k;i.setAttribute("aria-activedescendant",buttons[k].id);buttons[k].scrollIntoView({block:"nearest"});}else if(e.key==="Enter"&&k>=0){e.preventDefault();buttons[k].click();}});
 document.getElementById(i.id+"Clear").onclick=()=>{i.value="";selected.delete(i);close(i);save();sync();i.focus();};});
 async function fill(){const id=city.value,n=++loadSeq;places=[];selected.clear();fields.forEach(close);sync();try{const d=await loadCity(cityDef(id));if(!form.isConnected||n!==loadSeq||city.value!==id)return;places=d.places;fields.forEach(i=>{const p=places.find(x=>norm(x.name)===norm(i.value));if(p)selected.set(i,p);});sync();}catch(e){console.warn(e);}}
 city.onchange=()=>{currentCityId=city.value;uiStorage.setItem("transprix_ville_active_v1",currentCityId);fields.forEach(i=>i.value="");save();fill();};fill();
 form.onsubmit=e=>{e.preventDefault();if(submit.disabled)return;currentCityId=city.value;uiStorage.setItem("transprix_ville_active_v1",currentCityId);save();restoreTripResults=true;location.hash="#/trips";};
}
async function renderCities(){
 const fr=language()==="fr";
 view.innerHTML=pageTitle(t("cities_title"),t("cities_sub"))+`<section class="panel city-directory-map" aria-labelledby="cityMapTitle"><div class="city-directory-map-copy"><h2 id="cityMapTitle">${fr?"Les régions du Cameroun":"Regions of Cameroon"}</h2><p>${fr?"Un aperçu géographique pour situer les villes couvertes par TransPrix.":"A geographic overview to locate the cities covered by TransPrix."}</p></div><img src="../cameroon-regions.png" alt="${fr?"Carte des régions du Cameroun":"Map of the regions of Cameroon"}" width="1024" height="1536" decoding="async" fetchpriority="low"></section><div class="city-list">${CITY_DEFS.map(c=>`<button class="city-row" data-city="${c.id}"><span class="city-row-photo"><img src="../images/${c.image}" alt="${fr?`Vue de ${c.name}`:`View of ${c.name}`}" width="96" height="64" loading="lazy" decoding="async" onerror="this.outerHTML='<span class=city-emoji>${c.emoji}</span>'"></span><span class="city-row-copy"><strong>${c.name}</strong><small data-city-count="${c.id}">${cityCountText(c.id)}</small><small>${fr?"Consulter les lieux":"Browse places"}</small></span><span class="arrow">›</span></button>`).join("")}</div><section class="panel city-directory-help"><h2>${fr?"Besoin d’aide pour découvrir TransPrix ?":"Need help exploring TransPrix?"}</h2><p>${fr?"Consultez le guide d’utilisation et ses explications détaillées.":"Read the user guide for detailed explanations."}</p><a class="btn secondary" href="#/guide">${fr?"Ouvrir le guide d’utilisation":"Open the user guide"} →</a></section>${footer()}`;
 void chargerCompteursVillesSPA();
 // Le répertoire n'a besoin que des métadonnées des villes : les fichiers lourds
 // sont chargés uniquement à l'ouverture d'une ville ou lors d'une recherche globale.
}
async function renderCity(id,q=""){
 if(!CITY_DEFS.some(c=>c.id===id)){location.hash="#/cities";return;}
 const sequence=++cityRenderSequence;
 activateCity(id);
 const def=cityDef(id);view.innerHTML=pageTitle(def.name,t("loading"))+`<div class="toolbar"><button class="btn secondary" id="backCities">← ${t("back")}</button><div class="trip-input-wrap city-place-search"><input class="field" id="placeFilter" type="text" autocomplete="off" placeholder="${t("map_search")}" value="${esc(q)}"><button class="trip-clear" id="clearPlaceFilter" type="button" aria-label="${tr("Effacer la recherche","Clear search")}">×</button></div></div><nav class="city-explorer-nav" aria-label="${language()==="fr"?"Navigation dans les catégories":"Category navigation"}"><div id="cityBreadcrumbs" class="city-breadcrumbs"></div><div class="city-history-controls"><button class="btn secondary" id="cityHistoryBack" type="button" disabled aria-label="${language()==="fr"?"Étape précédente":"Previous step"}">←</button><button class="btn secondary" id="cityHistoryForward" type="button" disabled aria-label="${language()==="fr"?"Étape suivante":"Next step"}">→</button></div></nav><div id="cityCount" class="muted small"></div><div id="categoryTiles" class="category-tiles" aria-label="${t("category")}"></div><div class="city-filter-panel"><label for="categoryFilter">${t("category")}</label><select id="categoryFilter" class="field"><option value="">${language()==="fr"?"Toutes les catégories":"All categories"}</option></select><label for="subFilter">${language()==="fr"?"Sous-catégorie":"Subcategory"}</label><select id="subFilter" class="field"></select></div><div id="places" class="place-list"></div><div id="placePages" class="place-actions"></div>`;
 document.getElementById("backCities").onclick=()=>location.hash="#/cities";
 const placeSearchInput=document.getElementById("placeFilter");
 bindSearchClear(placeSearchInput,document.getElementById("clearPlaceFilter"));

 if(location.hash.split("?")[0].split("/")[3]){
  // Un lien partagé mal encodé ne doit pas bloquer toute la fiche ville.
  let name;
  try{name=decodeURIComponent(location.hash.split("?")[0].split("/").slice(3).join("/"));}
  catch{
   view.innerHTML=pageTitle(def.name,language()==="fr"?"Lien de lieu invalide.":"Invalid place link.")+`<div class="empty"><a class="btn secondary" href="#/city/${id}">${language()==="fr"?"Retour aux lieux":"Back to places"}</a></div>`;
   return;
  }
  const d=await loadCity(def); if(sequence!==cityRenderSequence||route()!=="city"||location.hash.split("/")[2]!==id)return; const placeId=new URLSearchParams(location.hash.split("?")[1]||"").get("id"); const p=d.places.find(x=>x.name===name&&(!placeId||x.id===placeId));
  if(!p){
   const fr=language()==="fr";
   view.innerHTML=pageTitle(def.name,fr?"Fiche introuvable":"Place not found")+`<section class="empty" role="status"><p>${fr?"La fiche demandée n’a pas été retrouvée dans la base de cette ville.":"The requested place was not found in this city’s database."}</p><a class="btn secondary" href="#/city/${id}">${fr?"Retour aux lieux":"Back to places"}</a></section>`;
   return;
  }
  renderPlace(p);return;
 }
 const d=await loadCity(def);if(sequence!==cityRenderSequence||route()!=="city"||!document.getElementById("cityCount")||!document.getElementById("placeFilter"))return;visiblePlaces=d.places;document.getElementById("cityCount").textContent=countLabel(d.places.length);
 const input=document.getElementById("placeFilter");
 const cat=document.getElementById("categoryFilter");
 for(const c of [...new Set(d.places.map(p=>p.category).filter(Boolean))].sort()){const o=document.createElement("option");o.value=c;o.textContent=displayLabel(c);cat.appendChild(o);}
 const tiles=document.getElementById("categoryTiles");
 const categories=[...new Set(d.places.map(p=>p.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
 const icons=[[/éduc|educ|école|ecole|univers|formation/i,"🎓"],[/santé|sante|hôpital|hopital|pharm|médical|medical/i,"🏥"],[/banque|financ|assurance|microfinance/i,"🏦"],[/transport|gare|station|route|mobilité|mobilite|voyage/i,"🚌"],[/commerce|magasin|marché|marche|boutique|distribution/i,"🛍️"],[/énergie|energie|carburant|électricité|electricite/i,"⛽"],[/eau|environnement|assainissement/i,"💧"],[/restaur|hotel|hôtel|hébergement|hebergement/i,"🍽️"],[/administr|diplom|service public|institution|justice/i,"🏛️"],[/sport|loisir|parc|espace vert/i,"⚽"],[/industrie|artisan|btp|production/i,"🏭"],[/relig|église|eglise|mosqu|culte/i,"🕌"],[/culture|patrimoine|tourisme|biblioth|cinéma|cinema/i,"🎭"],[/télécom|telecom|numérique|numerique/i,"📱"],[/sécurité|securite|police|secours/i,"🛡️"],[/funéra|funera|cimetière|cimetiere/i,"🕊️"],[/immobilier|foncier|logement/i,"🏘️"],[/professionnel|conseil|entreprise|services aux entreprises/i,"💼"],[/ong|association|communaut|proximité|proximite/i,"🤝"],[/quartier|secteur|village|localité|localite/i,"📍"]];
 const iconFor=c=>icons.find(([re])=>re.test(c))?.[1]||"📍";
 const sub=document.getElementById("subFilter"), pages=document.getElementById("placePages");let page=0;const size=40;
 const breadcrumb=document.getElementById("cityBreadcrumbs"),historyBack=document.getElementById("cityHistoryBack"),historyForward=document.getElementById("cityHistoryForward");
 const filterPanel=view.querySelector(".city-filter-panel");
 let level="categories", searchExpanded=false;
 const navHistory=[];let navIndex=-1,restoringNav=false;
 const snapshot=()=>({category:cat.value,subcategory:sub.value,query:input.value,page,level,searchExpanded});
 const saveExplorerState=()=>{try{sessionStorage.setItem(cityExplorerStatePrefix+id,JSON.stringify({state:snapshot(),history:navHistory,index:navIndex}));}catch{}};
 function updateBreadcrumb(){const parts=[{label:def.name},{label:level==="search"?(language()==="fr"?"Recherche":"Search"):(cat.value?displayLabel(cat.value):(language()==="fr"?"Catégories":"Categories"))}];if(level==="places"&&sub.value)parts.push({label:displayLabel(sub.value)});breadcrumb.innerHTML=parts.map((part,i)=>`${i?'<span aria-hidden="true">›</span>':''}<button type="button" data-crumb="${i}" ${i===parts.length-1?'aria-current="page"':''}>${esc(part.label)}</button>`).join("");}
 function syncHistoryButtons(){historyBack.disabled=navIndex<=0;historyForward.disabled=navIndex>=navHistory.length-1;}
 function recordNavigation(){if(restoringNav)return;const state=snapshot(),last=navHistory[navIndex];if(!last||JSON.stringify(last)!==JSON.stringify(state)){navHistory.splice(navIndex+1);navHistory.push(state);navIndex=navHistory.length-1;}syncHistoryButtons();saveExplorerState();}
 function restoreNavigation(state){restoringNav=true;cat.value=state.category;fillSub();sub.value=state.subcategory;input.value=state.query;searchExpanded=!!state.searchExpanded;page=state.page||0;level=state.level||(!state.category?"categories":state.subcategory?"places":"category");drawTiles();draw();updateBreadcrumb();restoringNav=false;syncHistoryButtons();saveExplorerState();}
 function fillSub(){sub.replaceChildren(new Option(language()==="fr"?"Toutes les sous-catégories":"All subcategories",""));for(const x of [...new Set(d.places.filter(p=>!cat.value||p.category===cat.value).map(p=>p.subcategory).filter(Boolean))].sort())sub.add(new Option(displayLabel(x),x));}
 function categoryPlaces(){return d.places.filter(p=>p.category===cat.value);}
 function drawTiles(){
  const allLabel=language()==="fr"?"Catégories":"Categories";
  if(level==="categories"){
   tiles.innerHTML=categories.map(c=>{const count=d.places.filter(p=>p.category===c).length;return `<button type="button" class="category-tile" data-category="${esc(c)}"><span class="category-symbol" aria-hidden="true">${iconFor(c)}</span><strong>${esc(displayLabel(c))}</strong><small>${countLabel(count)}</small></button>`;}).join("");
   if(filterPanel)filterPanel.hidden=true;
  }else if(level==="category"){
   const subs=[...new Set(categoryPlaces().map(p=>p.subcategory).filter(x=>x&&x!==cat.value))].sort((a,b)=>a.localeCompare(b));
   tiles.innerHTML=subs.map(x=>{const count=categoryPlaces().filter(p=>p.subcategory===x).length;return `<button type="button" class="category-tile" data-subcategory="${esc(x)}"><span class="category-symbol" aria-hidden="true">${iconFor(x)}</span><strong>${esc(displayLabel(x))}</strong><small>${countLabel(count)}</small></button>`;}).join("");
   if(filterPanel)filterPanel.hidden=true;
  }else{
   tiles.innerHTML="";if(filterPanel)filterPanel.hidden=true;
  }
 }
 function draw(){
  let filtered=d.places;
  if(level!=="categories"&&level!=="search"&&cat.value)filtered=filtered.filter(p=>p.category===cat.value);
  if(level==="places"&&sub.value)filtered=filtered.filter(p=>p.subcategory===sub.value);
  const query=searchText(input.value);
  if(query)filtered=searchPlaces(filtered,input.value);
  // Au niveau catégorie, les lieux sans sous-catégorie restent directement accessibles.
  if(level==="category")filtered=filtered.filter(p=>!p.subcategory||p.subcategory===p.category);
  const pageSize=level==="search"?(searchExpanded?300:8):size;
  const count=level==="search"&&!searchExpanded?1:Math.ceil(filtered.length/pageSize);page=Math.min(page,Math.max(0,count-1));
  const list=document.getElementById("places");
  const hasSubcategories=level==="category"&&categoryPlaces().some(p=>p.subcategory&&p.subcategory!==p.category);
  list.innerHTML=filtered.length?filtered.slice(page*pageSize,(page+1)*pageSize).map(p=>placeCard(p)).join(""):hasSubcategories?"":`<div class="empty">${t("no_results")}</div>`;
  const fr=language()==="fr";
  const pager=count>1?`<button class="btn secondary" id="prevPlaces" aria-label="${fr?"Page précédente":"Previous page"}" ${page===0?"disabled":""}>‹</button><span>${page+1} / ${count}</span><button class="btn secondary" id="nextPlaces" aria-label="${fr?"Page suivante":"Next page"}" ${page===count-1?"disabled":""}>›</button>`:"";
  const expand=level==="search"&&filtered.length>8?`<button class="btn secondary" id="expandCitySearch" type="button">${searchExpanded?(fr?"Réduire la liste":"Show fewer"):(fr?`Afficher davantage de résultats (${filtered.length})`:`Show more results (${filtered.length})`)}</button>`:"";
  pages.innerHTML=expand+pager;
  if(expand)document.getElementById("expandCitySearch").onclick=()=>{searchExpanded=!searchExpanded;page=0;draw();recordNavigation();};
  if(count>1){document.getElementById("prevPlaces").onclick=()=>{page--;draw();recordNavigation();};document.getElementById("nextPlaces").onclick=()=>{page++;draw();recordNavigation();};}
  const total=level==="categories"?d.places.length:level==="category"?categoryPlaces().length:filtered.length;
  document.getElementById("cityCount").textContent=countLabel(total);
  saveExplorerState();
 }
 tiles.onclick=e=>{
  const categoryButton=e.target.closest("[data-category]");
  if(categoryButton){input.value="";cat.value=categoryButton.dataset.category;fillSub();sub.value="";page=0;const hasSubs=categoryPlaces().some(p=>p.subcategory&&p.subcategory!==p.category);level=hasSubs?"category":"places";drawTiles();draw();updateBreadcrumb();recordNavigation();return;}
  const subButton=e.target.closest("[data-subcategory]");
  if(subButton){sub.value=subButton.dataset.subcategory;level="places";page=0;drawTiles();draw();updateBreadcrumb();recordNavigation();}
 };
 breadcrumb.onclick=e=>{const b=e.target.closest("[data-crumb]");if(!b)return;const index=Number(b.dataset.crumb);if(index===0){cat.value="";fillSub();sub.value="";input.value="";level="categories";}else if(index===1){input.value="";sub.value="";level=cat.value?"category":"categories";}page=0;drawTiles();draw();updateBreadcrumb();recordNavigation();};
 historyBack.onclick=()=>{if(navIndex>0){navIndex--;restoreNavigation(navHistory[navIndex]);}};
 historyForward.onclick=()=>{if(navIndex<navHistory.length-1){navIndex++;restoreNavigation(navHistory[navIndex]);}};
 cat.onchange=()=>{page=0;fillSub();sub.value="";level=cat.value?"category":"categories";drawTiles();draw();updateBreadcrumb();recordNavigation();};
 sub.onchange=()=>{page=0;level=sub.value?"places":cat.value?"category":"categories";drawTiles();draw();updateBreadcrumb();recordNavigation();};
 let citySearchTimer;
 input.addEventListener("input",()=>{clearTimeout(citySearchTimer);page=0;searchExpanded=false;if(input.value.trim())level="search";else level=cat.value?(sub.value?"places":"category"):"categories";citySearchTimer=setTimeout(()=>{if(!input.isConnected)return;drawTiles();draw();updateBreadcrumb();saveExplorerState();},150);});
 input.addEventListener("change",()=>recordNavigation());
 fillSub();
 try{
  const saved=JSON.parse(sessionStorage.getItem(cityExplorerStatePrefix+id)||"null");
  if(saved&&saved.state&&typeof saved.state==="object"){
   const state=saved.state;cat.value=typeof state.category==="string"?state.category:"";fillSub();sub.value=typeof state.subcategory==="string"?state.subcategory:"";input.value=typeof state.query==="string"?state.query:"";searchExpanded=!!state.searchExpanded;page=Number.isInteger(state.page)&&state.page>=0?state.page:0;level=["categories","category","places","search"].includes(state.level)?state.level:"categories";
   if(Array.isArray(saved.history)&&saved.history.every(x=>x&&typeof x==="object")){navHistory.push(...saved.history.slice(-100));navIndex=Math.max(-1,Math.min(navHistory.length-1,Number.isInteger(saved.index)?saved.index:navHistory.length-1));}
  }
 }catch{}
 drawTiles();draw();updateBreadcrumb();if(navIndex<0)recordNavigation();else syncHistoryButtons();saveExplorerState();
}
// Favoris locaux : identifiants stables, sans synchronisation de compte.
const favoriteKey="transprix_favorites_v1";
function readFavorites(){try{const a=JSON.parse(uiStorage.getItem(favoriteKey)||"[]");return Array.isArray(a)?a.filter(x=>typeof x==="string"):[];}catch{return [];}}
function toggleFavorite(id){const set=new Set(readFavorites());if(set.has(id))set.delete(id);else set.add(id);uiStorage.setItem(favoriteKey,JSON.stringify([...set]));return set.has(id);}
let favoriteQuery="",favoriteCity="";
async function renderFavorites(){
 const fr=language()==="fr";
 view.innerHTML=pageTitle(tr("Mes favoris","My favorites"),tr("Lieux enregistrés sur cet appareil.","Places saved on this device."))+`<p role="status">${t("loading")}</p>`;
 const root=view.firstElementChild;
 const data=await ensureAll();if(route()!=="favorites"||!root?.isConnected)return;
 const ids=readFavorites(), places=ids.map(id=>data.find(p=>p.id===id)).filter(Boolean);
 visiblePlaces=places;
 const cities=[...new Set(places.map(p=>p.cityId))];
 if(!cities.includes(favoriteCity))favoriteCity="";
 view.innerHTML=pageTitle(tr("Mes favoris","My favorites"),tr("Lieux enregistrés sur cet appareil.","Places saved on this device."))+
 (places.length?`<section class="panel"><div class="trip-form"><label>${tr("Rechercher dans les favoris","Search favorites")}<input class="field" id="favoriteSearch" value="${esc(favoriteQuery)}" placeholder="${tr("Nom ou catégorie…","Name or category…")}"></label><label>${tr("Ville","City")}<select class="field" id="favoriteCity"><option value="">${t("all_cities")}</option>${CITY_DEFS.filter(c=>cities.includes(c.id)).map(c=>`<option value="${c.id}" ${favoriteCity===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select></label></div><p class="muted small" id="favoriteCount" role="status"></p></section><div id="favoriteList" class="place-list"></div>`:`<div class="empty">${tr("Aucun favori enregistré. Ajoutez un lieu depuis sa fiche.","No saved favorites. Add a place from its details.")}</div>`)+footer();
 showPartialNotice();
 if(!places.length)return;
 const input=document.getElementById("favoriteSearch"),city=document.getElementById("favoriteCity"),list=document.getElementById("favoriteList");
 function draw(){const words=searchText(favoriteQuery).split(/\s+/).filter(Boolean);const hits=places.filter(p=>(!favoriteCity||p.cityId===favoriteCity)&&words.every(w=>searchText(searchableLabels(p.name,p.category,p.subcategory,p.city)).includes(w)));
 document.getElementById("favoriteCount").textContent=countLabel(hits.length)+" / "+places.length;
 list.innerHTML=hits.length?hits.map(p=>`<div>${placeCard(p)}<button class="btn secondary favorite-remove" data-remove-favorite="${esc(p.id)}">${tr("Retirer des favoris","Remove favorite")}</button></div>`).join(""):`<p class="empty">${t("no_results")}</p>`;
 }
 input.oninput=()=>{favoriteQuery=input.value;draw();};city.onchange=()=>{favoriteCity=city.value;draw();};draw();
}
function renderPlace(p){
 view.innerHTML=pageTitle(esc(p.name),esc(p.city)+" · "+esc(displayLabel(p.category||t("category")))+(p.subcategory?" · "+esc(displayLabel(p.subcategory)):""))+
 `<section class="panel city-place-detail"><p>Latitude : ${esc(p.latText??p.lat)}<br>Longitude : ${esc(p.lonText??p.lon)}</p>
 <div class="city-place-actions"><button class="city-place-action transfer" id="placeUseTrip">${tr("Utiliser pour le trajet","Use for trip")}</button>
 <a class="city-place-action" target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/?mlat=${encodeURIComponent(p.latText??p.lat)}&amp;mlon=${encodeURIComponent(p.lonText??p.lon)}#map=18/${encodeURIComponent(p.latText??p.lat)}/${encodeURIComponent(p.lonText??p.lon)}">Voir dans OpenStreetMap ↗</a>
 <a class="city-place-action" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent((p.latText??p.lat)+","+(p.lonText??p.lon))}">Google Maps</a>
 <button class="city-place-action" id="placeFavorite" aria-pressed="${readFavorites().includes(p.id)}"></button></div>
 <button class="city-place-update" id="placeUpdate">${tr("⌖ Mettre à jour sa localisation","⌖ Update your location")}</button></section>`;
 const fav=document.getElementById("placeFavorite");
 const syncFav=()=>{const on=readFavorites().includes(p.id);fav.setAttribute("aria-pressed",String(on));fav.textContent=on?tr("★ Retirer des favoris","★ Remove favorite"):tr("☆ Ajouter aux favoris","☆ Add favorite");};syncFav();
 fav.onclick=()=>{try{toggleFavorite(p.id);syncFav();}catch{fav.textContent=tr("Enregistrement impossible","Could not save");}};
 document.getElementById("placeUseTrip").onclick=()=>openPlaceTrip(p);
 document.getElementById("placeUpdate").onclick=()=>openPlaceUpdate(p);
}
function openPlaceUpdate(p){
 pendingPlaceUpdate=normalizePlaceUpdate(p);invalidPlaceUpdate=!pendingPlaceUpdate;
 if(pendingPlaceUpdate){try{sessionStorage.setItem(placeUpdateSessionKey,JSON.stringify(pendingPlaceUpdate));}catch{}}
 location.hash="#/place";
}
function openPlaceTrip(p){
 const fr=language()==="fr", draft=currentCityId===p.cityId?tripState:{};
 const d=document.createElement("dialog");d.className="city-trip-dialog";
 d.innerHTML=`<h3>${fr?"Préparer un trajet":"Prepare a trip"}</h3><p>${esc(p.name)} — ${esc(p.city)}</p>
 <p>${fr?"Départ":"Departure"} : ${esc(draft.depart||"—")}<br>${fr?"Arrivée":"Arrival"} : ${esc(draft.arrivee||"—")}</p>
 <div class="city-place-actions"><button class="city-place-action transfer" data-slot="depart">${fr?"Choisir comme départ":"Set as departure"}</button><button class="city-place-action" data-slot="arrivee">${fr?"Choisir comme arrivée":"Set as arrival"}</button></div>
 <button class="city-place-update" data-close>${fr?"Fermer":"Close"}</button>`;
 document.body.appendChild(d);
 d.querySelectorAll("[data-slot]").forEach(b=>b.onclick=()=>{d.close();selectPlaceForTrip(p,b.dataset.slot);});
 d.querySelector("[data-close]").onclick=()=>d.close();
 d.addEventListener("close",()=>d.remove(),{once:true});d.showModal();
}
function placeCard(p){const fr=language()==="fr";return `<article class="place-card city-place-card"><div class="city-place-top"><div><strong>${esc(p.icon||"📍")} ${esc(p.name)}</strong><small>${esc(p.city)} · ${esc(displayLabel(p.category||t("category")))}${p.subcategory?" · "+esc(displayLabel(p.subcategory)):""}</small></div><p class="place-coordinates">${esc(p.latText??p.lat)}<br>${esc(p.lonText??p.lon)}</p></div>
 <div class="city-place-actions"><button class="city-place-action transfer" data-use-trip="${esc(p.id)}">${tr("Utiliser pour le trajet","Use for trip")}</button>
 <button class="city-place-action" data-fiche="${esc(p.id)}">${tr("Fiche du lieu","Place details")}</button>
 <button class="city-place-action" data-show-map="${esc(p.id)}">${tr("Voir sur la carte","Show on map")}</button>
 <a class="city-place-action" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent((p.latText??p.lat)+","+(p.lonText??p.lon))}">${t("directions")}</a>
 <a class="city-place-action" target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/?mlat=${encodeURIComponent(p.latText??p.lat)}&amp;mlon=${encodeURIComponent(p.lonText??p.lon)}#map=18/${encodeURIComponent(p.latText??p.lat)}/${encodeURIComponent(p.lonText??p.lon)}">Voir dans OpenStreetMap</a>
 <a class="city-place-action" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent((p.latText??p.lat)+","+(p.lonText??p.lon))}">Google Maps</a></div>
 <button class="city-place-update" data-update-place="${esc(p.id)}">${tr("⌖ Mettre à jour sa localisation","⌖ Update your location")}</button></article>`;}
// Point d’entrée commun aux fiches, listes et carte : conserver le brouillon
// et ne pas laisser un même lieu aux deux extrémités du trajet.
function selectPlaceForTrip(p,slot){
 if(!p||!['depart','arrivee'].includes(slot))return;
 if(currentCityId!==p.cityId)tripState={depart:"",arrivee:""};
 currentCityId=p.cityId;uiStorage.setItem("transprix_ville_active_v1",p.cityId);
 const other=slot==="depart"?"arrivee":"depart";
 tripState={...tripState,[slot]:p.name};
 if(tripState[other]===p.name)tripState[other]="";
 saveTripDraft(p.cityId,tripState.depart,tripState.arrivee,compareReturn);
 showTripDraftNotice();
}
// Brouillon non modal : choisir un lieu ne bloque jamais l’exploration.
function showTripDraftNotice(){
 let notice=document.getElementById('tripDraftNotice');
 if(!notice){notice=document.createElement('aside');notice.id='tripDraftNotice';notice.className='trip-draft-notice';notice.setAttribute('aria-label',language()==='fr'?'Trajet en préparation':'Journey draft');view.before(notice);}
 const fr=language()==='fr';
 notice.innerHTML=`<div><strong>${fr?'Trajet en préparation':'Journey draft'}</strong><p>${fr?'Départ':'Departure'} : ${esc(tripState.depart||'—')} · ${fr?'Arrivée':'Arrival'} : ${esc(tripState.arrivee||'—')}</p></div><a class="btn secondary" href="#/trips">${fr?'Reprendre ou modifier le trajet':'Resume or edit journey'} →</a><button type="button" class="trip-draft-dismiss" aria-label="${fr?'Masquer':'Dismiss'}">×</button>`;
 notice.querySelector('button').onclick=()=>notice.remove();
 notice.querySelector('a').onclick=()=>{restoreTripResults=false;notice.remove();};
}

// Une seule commande d’effacement, synchronisée avec la valeur et les filtres.
function bindSearchClear(input,button){
 if(!input||!button)return;
 const sync=()=>{button.hidden=!input.value;};
 input.addEventListener("input",sync);input.addEventListener("change",sync);
 button.addEventListener("click",()=>{input.value="";input.dispatchEvent(new Event("input",{bubbles:true}));input.focus();});
 sync();
}
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();}
// Match words independently so punctuation and word order do not block a result.
function searchText(s){return norm(s).replace(/[^a-z0-9]+/g," ").trim();}
// Suggestions du simulateur classique : nom exact, préfixe, inclusion, mots, fautes.
function suggestTripPlaces(data,query){
 const q=searchText(query);if(!q)return [];
 const words=q.split(/\s+/);
 function distance(a,b){const row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let diagonal=row[0];row[0]=i;for(let j=1;j<=b.length;j++){const old=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,diagonal+(a[i-1]===b[j-1]?0:1));diagonal=old;}}return row[b.length];}
 function score(name){const n=searchText(name),parts=n.split(/\s+/);if(n===q)return 0;if(n.startsWith(q))return 10;if(n.includes(q))return 20;if(words.every(w=>parts.some(p=>p.includes(w))))return 30;if(words.every(w=>w.length>=4&&parts.some(p=>{const t=w.length<=6?1:2;return Math.abs(p.length-w.length)<=t&&distance(w,p)<=t;})))return 40;return Infinity;}
 return data.map(p=>({p,score:score(p.name)})).filter(x=>Number.isFinite(x.score)).sort((a,b)=>a.score-b.score||a.p.name.localeCompare(b.p.name,'fr')).slice(0,30).map(x=>x.p);
}
function searchPlaces(data,query){
 const q=searchText(query), words=q.split(/\s+/).filter(Boolean);
 if(!words.length)return [];
 return data.map((p,index)=>{
  const fields=[p.name,p.city,p.category,p.subcategory].map(v=>searchText(searchableLabels(v)));
  const joined=fields.join(" ");
  if(!words.every(w=>joined.includes(w)))return null;
  const name=fields[0];
  const score=name===q?0:name.startsWith(q)?1:name.includes(q)?2:words.every(w=>name.includes(w))?3:4;
  return {p,index,score};
 }).filter(Boolean).sort((a,b)=>a.score-b.score||a.index-b.index).map(x=>x.p);
}
let failedCities=[],allPending=null;
async function ensureAll(onProgress){
 if(allLoaded)return allPlaces;
 if(allPending)return allPending;
 allPending=(async()=>{
  const {cities,failed}=await loadAvailableCities((city,index,total,error)=>{
   if(city){allPlaces=allPlaces.filter(p=>p.cityId!==city.def.id).concat(city.places);visiblePlaces=allPlaces;}
   if(error&&!failedCities.some(c=>c.id===error.def.id))failedCities=[...failedCities,error.def];
   if(typeof onProgress==="function")onProgress({city,index,total,error,places:allPlaces});
  });
  failedCities=failed;allPlaces=cities.flatMap(x=>x.places);visiblePlaces=allPlaces;
  allLoaded=failed.length===0;
  if(!cities.length)throw Error(language()==="fr"?"Aucune ville disponible.":"No cities available.");
  return allPlaces;
 })();
 try{return await allPending;}finally{allPending=null;}
}
function showPartialNotice(){
 if(!failedCities.length)return;
 const fr=language()==="fr", notice=document.createElement("p");
 notice.className="muted small";notice.setAttribute("role","status");
 notice.textContent=(fr?"Villes temporairement indisponibles : ":"Temporarily unavailable cities: ")+failedCities.map(c=>c.name).join(", ")+". ";
 const retry=document.createElement("button");retry.type="button";retry.className="btn secondary";
 retry.textContent=fr?"Réessayer":"Retry";
 retry.onclick=()=>{if(currentRoute!=="favorites"&&search.value.trim().length>=2)search.dispatchEvent(new Event("input"));else render();};
 notice.append(retry);view.insertBefore(notice,view.children[1]||null);
}
// Transfert explicite depuis le simulateur classique vers la carte.
const mapHandoffKey="transprix_map_handoff_v1";
const mapHandoffSessionKey="transprix_map_handoff_active_v2";
function readMapHandoff(){
 try{const incoming=localStorage.getItem(mapHandoffKey);
  const h=JSON.parse(incoming||sessionStorage.getItem(mapHandoffSessionKey)||"null");
  if(!h||!CITY_DEFS.some(c=>c.id===h.city)||typeof h.depart!=="string"||typeof h.arrivee!=="string"||!h.depart.trim()||!h.arrivee.trim()||norm(h.depart)===norm(h.arrivee))return null;
  return h;
 }catch{return null;}
}
// Google Maps reste un lien externe : aucune clé, aucun appel API ni facturation.
function googlePanel(params,mode="view"){
 const fr=language()==="fr",box=document.createElement("section");box.className="panel provider-panel";
 const url=new URL(mode==="directions"?"https://www.google.com/maps/dir/":"https://www.google.com/maps/search/");
 url.searchParams.set("api","1");
 if(mode==="directions"){url.searchParams.set("travelmode","driving");url.searchParams.set("origin",params.origin);url.searchParams.set("destination",params.destination);}
 else url.searchParams.set("query",params.center);
 const actions=document.createElement("div");actions.className="place-actions map-provider-actions";
 const link=document.createElement("a");link.className="btn secondary";link.href=url.href;link.target="_blank";link.rel="noopener noreferrer";
 link.textContent=fr?"Ouvrir dans Google Maps ↗":"Open in Google Maps ↗";actions.append(link);
 const osm=document.createElement("a");osm.className="btn secondary";osm.target="_blank";osm.rel="noopener noreferrer";
 if(mode==="directions"){
  const [olat,olon]=String(params.origin||"").split(","),[dlat,dlon]=String(params.destination||"").split(",");
  osm.href=`https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${encodeURIComponent(olat.trim()+","+olon.trim())}%3B${encodeURIComponent(dlat.trim()+","+dlon.trim())}`;
 }else{const [lat,lon]=String(params.center||"").split(",");osm.href=`https://www.openstreetmap.org/?mlat=${encodeURIComponent(lat.trim())}&mlon=${encodeURIComponent(lon.trim())}#map=${encodeURIComponent(params.zoom||12)}/${encodeURIComponent(lat.trim())}/${encodeURIComponent(lon.trim())}`;}
 osm.textContent=fr?"Voir dans OpenStreetMap ↗":"View in OpenStreetMap ↗";actions.append(osm);box.append(actions);
 const note=document.createElement("p");note.className="muted small";note.textContent=fr?"Ouvrez ce lieu ou cet itinéraire dans le service cartographique choisi.":"Open this place or route in the selected map service.";box.append(note);return box;
}
function providerSelector(host,osm,google){
 // La carte intégrée reste visible ; les deux liens externes sont présentés
 // comme de vrais boutons, sans titre fournisseur redondant.
 osm.hidden=false;google.hidden=false;
 google.classList.add("map-external-provider");
}
async function renderMap(){
 const api=await getMapModule();
 if(route()!=="map")return;
 const mapRenderSequence=cityRenderSequence;
 const handoff=readMapHandoff();
 if(handoff){
  try{const raw=localStorage.getItem(mapHandoffKey);if(raw){sessionStorage.setItem(mapHandoffSessionKey,raw);if(localStorage.getItem(mapHandoffKey)===raw)localStorage.removeItem(mapHandoffKey);}}catch{}
  mapCityId=handoff.city;currentCityId=handoff.city;tripState={depart:handoff.depart,arrivee:handoff.arrivee};compareReturn=handoff.round===true;saveTripDraft(handoff.city,handoff.depart,handoff.arrivee,compareReturn);
 }
 const def=cityDef(mapCityId);
 const initialMapScope=mapCityId;
 view.innerHTML=pageTitle(t("map_title"),t("map_sub"))+`<div class="map-layout"><aside class="panel map-sidebar"><div class="form-group"><label for="mapCity">${t("filter_city")}</label><select class="field" id="mapCity" style="width:100%"><option value="all" ${initialMapScope==="all"?"selected":""}>${tr("Toutes les villes","All cities")}</option>${CITY_DEFS.map(c=>`<option value="${c.id}" ${c.id===initialMapScope?"selected":""}>${c.name}</option>`).join("")}</select></div><div style="margin-top:13px"><div class="trip-input-wrap"><input class="field" aria-label="${t("map_search")}" id="mapFilter" autocomplete="off" placeholder="${t("map_search")}"><button class="trip-clear" id="mapClearSearch" type="button" aria-label="${tr("Effacer la recherche","Clear search")}">×</button></div></div><div class="map-tools"><button type="button" class="btn secondary" id="mapClearFilter">${language()==="fr"?"Effacer la recherche":"Clear search"}</button><button type="button" class="btn secondary" id="mapReset">${language()==="fr"?"Recentrer la carte":"Reset map view"}</button></div><div id="mapCount" role="status" class="muted small" style="margin-top:12px"></div><div id="mapResults" class="map-results"></div><p class="map-note">${t("map_help")}</p></aside><div><div id="map"></div></div></div>${footer()}`;
 const leafletPromise=delayedLeafletLoad(mapRenderSequence);
 if(handoff){
  const fr=language()==="fr", panel=document.createElement("section");panel.className="panel map-handoff-panel";panel.setAttribute("aria-live","polite");
  panel.innerHTML=`<h2>${fr?"Votre trajet en voiture":"Your driving journey"}</h2><p>${esc(handoff.depart)} → ${esc(handoff.arrivee)} · ${esc(def.name)}</p><p>${fr?"Chargement des itinéraires et tarifs…":"Loading routes and fares…"}</p>`;
  view.querySelector(".map-layout").before(panel);
  const link=document.createElement("a");link.className="btn secondary";link.textContent=fr?"Ouvrir dans Google Maps":"Open in Google Maps";
  const url=new URL("https://www.google.com/maps/dir/");url.searchParams.set("api","1");url.searchParams.set("travelmode","driving");
  url.searchParams.set("origin",handoff.depart+", "+def.name+", Cameroon");url.searchParams.set("destination",handoff.arrivee+", "+def.name+", Cameroon");link.href=url.href;link.target="_blank";link.rel="noopener noreferrer";
  try{
   const d=await loadCity(def);if(!panel.isConnected||mapRenderSequence!==cityRenderSequence)return;
   // Le moteur indexe les noms normalisés : en cas de collision, il conserve la dernière entrée.
   const p1=d.places.findLast(p=>norm(p.name)===norm(handoff.depart)),p2=d.places.findLast(p=>norm(p.name)===norm(handoff.arrivee));
   if(!p1||!p2){panel.innerHTML=`<h2>${fr?"Trajet":"Journey"}</h2><p>${fr?"Un lieu est introuvable dans cette ville. Vérifiez les noms dans le simulateur.":"A place was not found in this city. Check the names in the simulator."}</p>`;panel.append(link);}
   else{
    url.searchParams.set("origin",`${p1.latText??p1.lat},${p1.lonText??p1.lon}`);url.searchParams.set("destination",`${p2.latText??p2.lat},${p2.lonText??p2.lon}`);link.href=url.href;
    const engine=await getEngineModule();const data=await engine.calculate(handoff.city,handoff.depart,handoff.arrivee);if(!panel.isConnected||mapRenderSequence!==cityRenderSequence)return;
    panel.innerHTML=`<h2>${fr?"Votre trajet en voiture":"Your driving journey"}</h2><p>${esc(p1.name)} → ${esc(p2.name)} · ${esc(def.name)}</p><p>${fr?"Carte OpenStreetMap · itinéraires OSRM / Valhalla":"OpenStreetMap · OSRM / Valhalla routes"}</p>`;
    const fares=document.createElement("p");
    const fareText=(label,x)=>{if(!x)return "";const parts=[];if(!data.bonanjo)parts.push(`${fr?"moto":"bike taxi"} ${x.moto??"—"}`);if(data.dang)parts.push(`taxi ${x.taxi??"—"}`);return parts.length?`${label} · ${parts.join(" / ")} FCFA`:"";};
    fares.textContent=(fr?"Tarifs : ":"Fares: ")+([fareText(fr?"officiel":"official",data.off),fareText("OSRM",data.osrm),fareText("Valhalla",data.valhalla)].filter(Boolean).join(" · ")||(fr?"indisponibles":"unavailable"));panel.append(fares);
    const details=document.createElement("div");details.className="place-list";
    for(const [label,p] of [[fr?"Départ":"Departure",p1],[fr?"Arrivée":"Arrival",p2]]){
     const item=document.createElement("article");item.className="place-card";
     const title=document.createElement("strong");title.textContent=label+" · "+p.name;item.append(title);
     const info=document.createElement("p");info.textContent=[def.name,displayLabel(p.category||""),displayLabel(p.subcategory||""),`${p.lat}, ${p.lon}`].filter(Boolean).join(" · ");item.append(info);details.append(item);
    }panel.append(details);
    const maps=document.createElement("div");panel.append(maps);
    const host=document.createElement("section");host.className="panel provider-panel";const heading=document.createElement("h3");heading.textContent="OpenStreetMap";host.append(heading);const route=document.createElement("div");host.append(route);maps.append(host);
    if(await leafletPromise)drawRoutes([data.osrm,data.valhalla].filter(Boolean),route);else route.textContent=fr?"Carte des itinéraires indisponible pour le moment.":"Route map is temporarily unavailable.";
    const google=googlePanel({origin:`${p1.latText??p1.lat},${p1.lonText??p1.lon}`,destination:`${p2.latText??p2.lat},${p2.lonText??p2.lon}`,mode:"driving"},"directions");maps.append(google);providerSelector(maps,host,google);panel.append(link);
   }
  }catch(e){if(panel.isConnected){panel.append(document.createTextNode(fr?" Impossible de charger le trajet.":" Could not load the journey."),link);}}
 }
 if(mapRenderSequence!==cityRenderSequence||route()!=="map")return;
 const mapCity=document.getElementById("mapCity"),filter=document.getElementById("mapFilter");
 const osmArea=document.getElementById("map").parentElement, mapHost=document.createElement("div");
 osmArea.before(mapHost);mapHost.append(osmArea);const osmTitle=document.createElement("h3");osmTitle.textContent="OpenStreetMap";osmArea.prepend(osmTitle);
 let googleArea=googlePanel({center:cityDef(mapCity.value).center.join(","),zoom:"12"});mapHost.append(googleArea);providerSelector(mapHost,osmArea,googleArea);
 function updateGoogleCity(){const replacement=googlePanel({center:(mapCity.value==="all"?[5.7,12.3]:cityDef(mapCity.value).center).join(","),zoom:"12"});replacement.hidden=googleArea.hidden;googleArea.replaceWith(replacement);googleArea=replacement;
  // Rebind provider controls to the replacement panel.
  mapHost.querySelector(':scope > .place-actions')?.remove();providerSelector(mapHost,osmArea,googleArea);
 }
 bindSearchClear(filter,document.getElementById("mapClearSearch"));
 const clearFilter=document.getElementById("mapClearFilter"),reset=document.getElementById("mapReset");
 clearFilter.onclick=()=>{filter.value="";filter.dispatchEvent(new Event("input",{bubbles:true}));filter.focus();};
 reset.onclick=()=>{api.resetMap(mapCity.value==="all"?[5.7,12.3]:cityDef(mapCity.value).center,mapCity.value==="all"?6:12);};
 let mapUpdateSequence=0;
 async function update(){
  const sequence=++mapUpdateSequence;
  // Retirer immédiatement les anciens résultats pendant le chargement.
  mapPlaces=[];api.clearMap();
  document.getElementById("mapCount").textContent=t("loading");
  document.getElementById("mapResults").innerHTML="";
  const scope=mapCity.value;
  if(scope!=="all")mapCityId=scope;
  let d,failed=[];
  try{
   if(scope==="all"){
    const available=await loadAvailableCities((city,index,total,error)=>{
     if(sequence!==mapUpdateSequence||!mapCity.isConnected)return;
     document.getElementById("mapCount").textContent=error
      ? (language()==="fr"?`Chargement des villes · ${index}/${total} (indisponible : ${error.def.name})`:`Loading cities · ${index}/${total} (unavailable: ${error.def.name})`)
      : (language()==="fr"?`Chargement de ${city.def.name} · ${index}/${total}`:`Loading ${city.def.name} · ${index}/${total}`);
    });failed=available.failed;
    d={places:available.cities.flatMap(c=>c.places)};
   }else d=await loadCity(cityDef(scope));
  }catch(e){
   if(sequence!==mapUpdateSequence||!mapCity.isConnected)return;
   document.getElementById("mapCount").textContent="";
   document.getElementById("mapResults").innerHTML=`<p class="empty" role="status">${t("error")}</p>`;
   return;
  }
  if(sequence!==mapUpdateSequence||!mapCity.isConnected)return;
  const q=searchText(filter.value);
  // Même recherche multi-mots et sans accents que dans les autres vues SPA.
  // Si aucun résultat direct, proposer les mêmes rapprochements de noms que le simulateur.
   const direct=q?searchPlaces(d.places,filter.value):d.places;
   const matches=q&&!direct.length?suggestTripPlaces(d.places,filter.value):direct;
  // Limiter les marqueurs à 300 pour préserver la fluidité sur mobile.
  // La liste conserve jusqu’à 600 résultats et se parcourt par petits lots.
  const resultPlaces=matches.slice(0,600);
  mapResultPlaces=resultPlaces;
  mapPlaces=resultPlaces.slice(0,300);
  const requested=pendingMapPlace;
  if(requested&&requested.cityId===mapCityId&&!q){
   const target=matches.find(p=>p.id===requested.id);
   if(target&&!mapPlaces.some(p=>p.id===target.id))mapPlaces=[...mapPlaces.slice(0,299),target];
  }
  const fr=language()==="fr", count=document.getElementById("mapCount"), list=document.getElementById("mapResults");
  count.textContent=matches.length>300?(fr?`${Math.min(matches.length,300)} lieux maximum sur la carte · ${Math.min(matches.length,600)} résultats dans la liste.`:`Up to ${Math.min(matches.length,300)} map markers · ${Math.min(matches.length,600)} list results.`):countLabel(matches.length);
  if(matches.length>600)count.textContent+=" · "+(fr?"Affinez la recherche pour réduire les résultats.":"Refine the search to narrow results.");
  if(failed.length)count.textContent+=" · "+tr("Villes indisponibles : ","Unavailable cities: ")+failed.map(c=>c.name).join(", ");
  if(!resultPlaces.length){list.innerHTML=`<p class="empty">${t("no_results")}</p>`;}
  else{
   list.innerHTML=`<div id="mapResultItems" class="map-results"></div><button type="button" id="mapMore" class="btn secondary">${fr?"Afficher plus":"Show more"}</button>`;
   const items=list.querySelector("#mapResultItems"),more=list.querySelector("#mapMore");let shown=0;
   const append=()=>{if(!items.isConnected)return;const end=Math.min(shown+12,resultPlaces.length);
    items.insertAdjacentHTML("beforeend",resultPlaces.slice(shown,end).map(p=>`<button type="button" class="map-result" data-map-place="${esc(p.id)}" aria-pressed="false"><strong>${esc(p.name)}</strong><small>${esc(p.city)} · ${esc(displayLabel(p.subcategory||p.category||""))}</small></button>`).join(""));
    shown=end;more.hidden=shown>=resultPlaces.length;};
   more.onclick=append;append();
  }
  const leafletReady=await leafletPromise;
  if(sequence!==mapUpdateSequence||!mapCity.isConnected)return;
  if(!leafletReady||!window.L){document.getElementById("map").innerHTML=`<div class="empty">${t("map_error")}</div>`;return;}
  const ok=api.showMap("map",scope==="all"?[5.7,12.3]:cityDef(scope).center,mapPlaces,(p,slot)=>selectPlaceFromMap(p,slot),scope==="all"?6:12);
  if(!ok)document.getElementById("map").innerHTML=`<div class="empty">${t("map_error")}</div>`;
  else if(requested&&requested===pendingMapPlace&&requested.cityId===mapCityId){
   const target=mapPlaces.find(p=>p.id===requested.id);
   pendingMapPlace=null;
   if(target)api.focusPlace(target);
  }
 }
 mapCity.onchange=()=>{
  pendingMapPlace=null;try{sessionStorage.removeItem(mapHandoffSessionKey);}catch{}
  const panel=view.querySelector(".map-handoff-panel");
  if(panel){for(const [host,map] of routeMaps){if(panel.contains(host)){map.remove();routeMaps.delete(host);}}panel.remove();}
  updateGoogleCity();update();
 };let filterTimer;filter.oninput=()=>{pendingMapPlace=null;++mapUpdateSequence;clearTimeout(filterTimer);filterTimer=setTimeout(update,150);};await update();
}
function selectPlaceFromMap(p,slot="depart"){selectPlaceForTrip(p,slot);}
async function renderTrips(){
 const engine=await getEngineModule();
 if(route()!=="trips")return;
 view.innerHTML=pageTitle(t("trip_title"),t("trip_sub"))+`<section class="panel"><form id="tripForm" class="trip-form"><div class="form-group"><label for="tripCity">${t("city")}</label><select id="tripCity" class="field">${CITY_DEFS.map(c=>`<option value="${c.id}" ${c.id===currentCityId?"selected":""}>${c.name}</option>`).join("")}</select></div><div class="form-group trip-place-field"><label for="tripDeparture">${t("departure")}</label><div class="trip-input-wrap"><input required id="tripDeparture" class="field" value="${esc(tripState.depart||"")}" autocomplete="off" aria-autocomplete="list" aria-controls="tripDepartureOptions" aria-expanded="false" placeholder="${language()==="fr"?"Entrez le point de départ...":"Enter the departure point..."}"><button class="trip-clear" id="clearDeparture" type="button" aria-label="${language()==="fr"?"Vider le départ":"Clear departure"}" title="${language()==="fr"?"Effacer":"Clear"}">×</button></div><div class="trip-options" id="tripDepartureOptions" role="listbox" hidden></div><button class="trip-fiche" id="ficheDeparture" type="button" hidden disabled>↗ ${language()==="fr"?"Voir la fiche du départ":"View departure details"}</button></div><div class="form-group trip-place-field"><label for="tripArrival">${t("arrival")}</label><div class="trip-input-wrap"><input required id="tripArrival" class="field" value="${esc(tripState.arrivee||"")}" autocomplete="off" aria-autocomplete="list" aria-controls="tripArrivalOptions" aria-expanded="false" placeholder="${language()==="fr"?"Entrez la destination...":"Enter the destination..."}"><button class="trip-clear" id="clearArrival" type="button" aria-label="${language()==="fr"?"Vider l’arrivée":"Clear arrival"}" title="${language()==="fr"?"Effacer":"Clear"}">×</button></div><div class="trip-options" id="tripArrivalOptions" role="listbox" hidden></div><button class="trip-fiche" id="ficheArrival" type="button" hidden disabled>↗ ${language()==="fr"?"Voir la fiche de la destination":"View destination details"}</button></div><label class="trip-return"><input type="checkbox" id="roundTrip" ${compareReturn?"checked":""}> ${language()==="fr"?"Comparer aussi le retour":"Compare return journey too"}</label><button class="btn" id="calculateTrip" type="submit">${t("prepare")}</button></form><div class="place-actions"><button class="btn secondary" id="swapTrip" type="button">🔄 ${language()==="fr"?"Inverser Départ et Arrivée":"Swap departure and arrival"}</button></div><div id="nativeResult" aria-live="polite"></div></section>${footer()}`;
 const city=document.getElementById("tripCity"),dep=document.getElementById("tripDeparture"),arr=document.getElementById("tripArrival"),result=document.getElementById("nativeResult"),round=document.getElementById("roundTrip"),calculateButton=document.getElementById("calculateTrip");let seq=0,cityPlaces=[];
 // Même commande de révélation que le classique, sans la traiter comme un lieu.
 const exportButton=document.createElement("button");exportButton.type="button";exportButton.className="btn secondary";exportButton.hidden=true;exportButton.textContent=language()==="fr"?"Exporter le cache OSRM (CSV)":"Export OSRM cache (CSV)";
 const exportStatus=document.createElement("p");exportStatus.setAttribute("role","status");calculateButton.after(exportButton,exportStatus);
 const updateExport=()=>{exportButton.hidden=![dep,arr].some(el=>norm(el.value)==="admincsv");exportStatus.textContent="";};
 exportButton.onclick=()=>{try{if(!engine.exportOSRMCache())exportStatus.textContent=language()==="fr"?"Aucun trajet OSRM en cache à exporter.":"No OSRM routes cached to export.";}catch{exportStatus.textContent=language()==="fr"?"Export impossible.":"Export failed.";}};
 const calculateLabel=calculateButton.textContent;
 function setCalculating(active){calculateButton.disabled=active;calculateButton.textContent=active?(language()==="fr"?"⏳ Calcul en cours…":"⏳ Calculating…"):calculateLabel;calculateButton.setAttribute("aria-busy",String(active));result.setAttribute("aria-busy",String(active));}
 let fillSeq=0,placesLoading=false;
 const fieldConfig=[{input:dep,slot:"depart",list:document.getElementById("tripDepartureOptions"),clear:document.getElementById("clearDeparture"),fiche:document.getElementById("ficheDeparture")},{input:arr,slot:"arrivee",list:document.getElementById("tripArrivalOptions"),clear:document.getElementById("clearArrival"),fiche:document.getElementById("ficheArrival")}];
 function exactPlace(input){const q=norm(input.value);return q?cityPlaces.find(p=>norm(p.name)===q)||null:null;}
 function closeOptions(config){config.list.hidden=true;config.input.setAttribute("aria-expanded","false");config.input.removeAttribute("aria-activedescendant");config.list.querySelectorAll('[aria-selected="true"]').forEach(b=>b.setAttribute("aria-selected","false"));}
 function refreshFiche(config){config.fiche.disabled=!exactPlace(config.input);}
 function drawOptions(config){updateExport();if(placesLoading){config.list.innerHTML=`<p class="trip-no-options" role="status">${t("loading")}</p>`;config.list.hidden=false;config.input.setAttribute("aria-expanded","true");return;}if(norm(config.input.value)==="admincsv"){closeOptions(config);return;}const q=searchText(config.input.value);if(!q){closeOptions(config);return;}const hits=suggestTripPlaces(cityPlaces,config.input.value);config.list.innerHTML=hits.length?hits.map((p,i)=>`<button type="button" role="option" aria-selected="false" data-trip-option="${esc(p.id)}"><strong>${esc(p.name)}</strong><small>${esc(displayLabel(p.subcategory||p.category||p.city||""))}</small></button>`).join(""):`<p class="trip-no-options">${language()==="fr"?"Aucun lieu correspondant":"No matching place"}</p>`;config.list.hidden=false;config.input.setAttribute("aria-expanded","true");}
 async function fill(){
  const id=city.value,n=++fillSeq;
  currentCityId=id;uiStorage.setItem("transprix_ville_active_v1",id);cityPlaces=[];placesLoading=true;
  fieldConfig.forEach(c=>{c.clear.hidden=!c.input.value;closeOptions(c);refreshFiche(c);});
  try{
   const d=await loadCity(cityDef(id));
   if(n!==fillSeq||city.value!==id||!city.isConnected)return;
   cityPlaces=d.places;placesLoading=false;
   fieldConfig.forEach(c=>{refreshFiche(c);closeOptions(c);});
  }catch(e){
   if(n!==fillSeq||city.value!==id||!city.isConnected)return;
   placesLoading=false;fieldConfig.forEach(closeOptions);
   result.textContent=language()==="fr"?"Impossible de charger les lieux de cette ville. Réessayez en sélectionnant la ville.":"Could not load this city's places. Select the city again to retry.";
   console.error(e);
  }
 }
 function changed(){updateExport();fieldConfig.forEach(c=>{c.clear.hidden=!c.input.value;});seq++;setCalculating(false);result.querySelectorAll(".native-route").forEach(h=>{const m=routeMaps.get(h);if(m){m.remove();routeMaps.delete(h);}});result.innerHTML="";result.removeAttribute("aria-busy");tripState={depart:dep.value,arrivee:arr.value};saveTripDraft(city.value,dep.value,arr.value,round.checked);fieldConfig.forEach(refreshFiche);}
 fieldConfig.forEach(config=>{
  config.input.addEventListener("input",()=>{changed();drawOptions(config);});
  config.input.addEventListener("focus",()=>{fieldConfig.forEach(c=>{if(c!==config)closeOptions(c);});});
  config.input.addEventListener("blur",()=>setTimeout(()=>{if(!config.list.contains(document.activeElement))closeOptions(config);},100));
  config.input.addEventListener("keydown",e=>{
   if(e.key==="Escape"){closeOptions(config);return;}
   if(config.list.hidden)return;
   const buttons=[...config.list.querySelectorAll("[data-trip-option]")];if(!buttons.length)return;
   let k=buttons.findIndex(b=>b.getAttribute("aria-selected")==="true");
   if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();k=k<0?(e.key==="ArrowDown"?0:buttons.length-1):(k+(e.key==="ArrowDown"?1:-1)+buttons.length)%buttons.length;buttons.forEach((b,j)=>b.setAttribute("aria-selected",String(j===k)));buttons[k].id=config.input.id+"Option"+k;config.input.setAttribute("aria-activedescendant",buttons[k].id);buttons[k].scrollIntoView({block:"nearest"});}
   else if(e.key==="Enter"&&k>=0){e.preventDefault();buttons[k].click();}
  });
  config.list.addEventListener("pointerdown",e=>{if(e.target.closest("[data-trip-option]"))e.preventDefault();});
  config.list.addEventListener("click",e=>{
  const b=e.target.closest("[data-trip-option]");
  if(!b)return;

  const p=cityPlaces.find(x=>x.id===b.dataset.tripOption);
  if(!p)return;

  config.input.value=p.name;
  closeOptions(config);
  changed();
});
  config.clear.onclick=()=>{config.input.value="";closeOptions(config);changed();config.input.focus();};
  config.fiche.onclick=()=>{const p=exactPlace(config.input);if(p)location.hash=`#/city/${encodeURIComponent(city.value)}/${encodeURIComponent(p.name)}?id=${encodeURIComponent(p.id)}`;};
 });
 city.onchange=()=>{dep.value="";arr.value="";fieldConfig.forEach(c=>closeOptions(c));changed();fill().catch(console.error);};
 round.onchange=()=>{compareReturn=round.checked;changed();};
 document.getElementById("swapTrip").onclick=()=>{
  const a=dep.value;dep.value=arr.value;arr.value=a;changed();
  fieldConfig.forEach(c=>{closeOptions(c);refreshFiche(c);});
  // Comme dans le classique, recalculer dans le nouveau sens si les deux lieux sont renseignés.
  if(dep.value.trim()&&arr.value.trim()&&exactPlace(dep)&&exactPlace(arr)&&norm(dep.value)!==norm(arr.value))document.getElementById("tripForm").requestSubmit();
 };
 updateExport();fill().catch(console.error);
 document.getElementById("tripForm").onsubmit=async e=>{e.preventDefault();if([dep,arr].some(el=>norm(el.value)==="admincsv")){updateExport();return;}const n=++seq;setCalculating(true);result.querySelectorAll(".native-route").forEach(h=>{const m=routeMaps.get(h);if(m){m.remove();routeMaps.delete(h);}});tripState={depart:dep.value.trim(),arrivee:arr.value.trim()};saveTripDraft(city.value,tripState.depart,tripState.arrivee,round.checked);result.innerHTML=`<p>${t("loading")}</p>`;
 try{
 const trip={...tripState}, both=round.checked;
 const [r,back]=await Promise.all([engine.calculate(city.value,trip.depart,trip.arrivee),both?engine.calculate(city.value,trip.arrivee,trip.depart):Promise.resolve(null)]);
 if(n!==seq||!result.isConnected)return;
 setCalculating(false);
 // Le résultat est recalculé à la reprise, jamais réutilisé comme tarif en cache.
 saveTripDraft(city.value,trip.depart,trip.arrivee,both,true);
 restoreTripResults=true;
 const fr=language()==="fr", money=v=>v==null?(fr?"Non renseigné":"Not available"):v+" FCFA";
 const card=(label,x,flags)=>`<article class="place-card fare-card"><strong>${label}</strong>${x?`${!flags.bonanjo?`<p class="fare-amount">🏍 ${fr?"Moto":"Bike taxi"} : <strong>${money(x.moto)}</strong></p>`:""}${flags.dang?`<p class="fare-amount">🚕 Taxi : <strong>${money(x.taxi)}</strong></p>`:""}${x.km?`<small>${esc(x.km)} km${x.dureeSecondes!=null&&Number.isFinite(Number(x.dureeSecondes))&&Number(x.dureeSecondes)>=0?` · ${Math.round(Number(x.dureeSecondes)/60)} min`:""}</small>`:""}${x.nombreAlternatives?`<p class="muted small">${esc(String(x.nombreAlternatives))} ${fr?"itinéraire(s) comparé(s)":"route(s) compared"}</p>`:""}${x.cheminTexte?`<p class="muted small">${esc(x.cheminTexte)}</p>`:""}`:`<p>${fr?"Indisponible":"Unavailable"}</p>`}</article>`;
 const sourceChip=(name,available,detail="")=>`<span class="trip-source ${available?"is-ready":"is-missing"}"><i aria-hidden="true">${available?"✓":"–"}</i><span><strong>${name}</strong>${detail?`<small>${detail}</small>`:""}</span></span>`;
 const section=(data,from,to,label)=>{
  const officialDetail=data.off?(data.csvStatus==="cache"?(fr?"Données enregistrées":"Cached data"):(fr?"Données actualisées":"Updated data")):(data.csvStatus==="unavailable"?(fr?"Source tarifaire inaccessible":"Fare source unavailable"):(fr?"Aucun tarif pour cette liaison":"No fare for this route"));
  return `<section class="trip-direction"><h2>${label}</h2><p class="trip-direction-line">${esc(from)} <span aria-hidden="true">→</span> ${esc(to)}</p><div class="trip-source-list">${sourceChip(fr?"Tarif officiel":"Official fare",!!data.off,officialDetail)}${sourceChip("OSRM",!!data.osrm,data.osrm?(fr?"Itinéraire calculé":"Route calculated"): (fr?"Estimation indisponible":"Estimate unavailable"))}${sourceChip("Valhalla",!!data.valhalla,data.valhalla?(fr?"Itinéraire calculé":"Route calculated"):(fr?"Estimation indisponible":"Estimate unavailable"))}</div><div class="place-list"><div class="official-fare-wrap">${card(fr?"Tarif officiel":"Official fare",data.off,data)}<button type="button" class="btn secondary official-fare-proposal" data-official-proposal="1" data-from="${esc(from)}" data-to="${esc(to)}">${data.off?(fr?"✏️ Proposer une correction ou un autre tarif":"✏️ Suggest a correction or another fare"):(fr?"📢 Proposer un tarif officiel pour ce trajet":"📢 Propose an official fare for this route")}</button><p class="muted small">${fr?"Le tarif officiel correspond au prix réellement pratiqué sur le terrain pour ce trajet.":"The official fare is the price actually charged for this journey."}</p></div>${card("OSRM · "+(fr?"Estimation":"Estimate"),data.osrm,data)}${card("Valhalla · "+(fr?"Estimation":"Estimate"),data.valhalla,data)}</div>${data.off?`<p class="notice fare-field-note">${fr?"ℹ️ À savoir : le tarif officiel correspond au prix réellement pratiqué sur le terrain pour ce trajet.":"ℹ️ The official fare is the price actually charged for this journey."}</p>`:""}${data.osrm||data.valhalla?`<p class="notice fare-field-note">${fr?"ℹ️ Information importante sur les tarifs estimés : les tarifs estimés sont indicatifs. Sur le terrain, ils peuvent varier d’environ ±100 FCFA selon la météo, l’heure et l’état de la route.":"ℹ️ Estimated fares are indicative. Actual fares may vary by approximately ±100 FCFA depending on weather, time of day and road conditions."}</p>`:""}${data.bonanjo?`<p class="notice">${fr?"Bonanjo : moto non desservie.":"Bonanjo: bike taxi not served."}</p>`:""}<div class="native-route"></div></section>`;
 };
 const directions=[r,...(back?[back]:[])],hasAny=directions.some(x=>x.off||x.osrm||x.valhalla);
 const noResult=!hasAny?`<aside class="trip-feedback is-warning" role="status"><strong>${fr?"Aucun résultat n’a pu être récupéré":"No results could be retrieved"}</strong><p>${!navigator.onLine?(fr?"Vous semblez hors connexion. Vérifiez votre réseau puis relancez le calcul.":"You appear to be offline. Check your connection and retry."):(fr?"Les sources de tarifs ou d’itinéraires n’ont pas répondu. Vos lieux sont conservés ; vous pouvez réessayer.":"Fare or routing sources did not respond. Your places are saved; you can retry.")}</p><button class="btn secondary" type="button" id="retryTrip">${fr?"Réessayer le calcul":"Retry calculation"}</button></aside>`:"";
 const fareNotice=directions.some(x=>!x.off)&&hasAny?`<p class="trip-feedback is-info" role="status">${fr?"Un tarif officiel n’est pas disponible pour chaque liaison. Les estimations restent indicatives et ne remplacent pas un tarif confirmé.":"An official fare is not available for every route. Estimates are indicative and do not replace a confirmed fare."}</p>`:"";
 result.innerHTML=`<header class="trip-results-heading"><span class="trip-results-kicker">${fr?"VOTRE DÉPLACEMENT":"YOUR JOURNEY"}</span><h2>${fr?"Résultats du trajet":"Journey results"}</h2><p>${fr?"Comparez les tarifs et les itinéraires disponibles.":"Compare available fares and routes."}</p></header>${noResult}${fareNotice}`+section(r,trip.depart,trip.arrivee,fr?"Aller":"Outbound")+(back?section(back,trip.arrivee,trip.depart,fr?"Retour":"Return"):"")+`<p class="muted small">${fr?"Les prix de chaque sens restent distincts. Les estimations sont indicatives.":"Each direction is priced separately. Estimates are indicative."}</p><div class="place-actions trip-result-actions"><button class="btn secondary" id="suggestFare">${fr?"Proposer un tarif":"Suggest a fare"}</button><button class="btn secondary" id="shareFare">${fr?"Partager":"Share"}</button><button class="btn secondary" id="closeTripResults" type="button">${fr?"Masquer les résultats":"Hide results"}</button><button class="btn secondary" id="newTrip" type="button">${fr?"Nouveau trajet":"New journey"}</button></div>`;
 const retry=document.getElementById("retryTrip");if(retry)retry.onclick=()=>document.getElementById("tripForm").requestSubmit();
 const closeResults=document.getElementById("closeTripResults");if(closeResults)closeResults.onclick=()=>{result.querySelectorAll(".native-route").forEach(h=>{const m=routeMaps.get(h);if(m){m.remove();routeMaps.delete(h);}});result.innerHTML="";saveTripDraft(city.value,dep.value,arr.value,round.checked,false);restoreTripResults=false;dep.focus();};
 const newTrip=document.getElementById("newTrip");if(newTrip)newTrip.onclick=()=>{dep.value="";arr.value="";round.checked=false;compareReturn=false;fieldConfig.forEach(c=>{closeOptions(c);refreshFiche(c);});changed();dep.focus();};
 const maps=result.querySelectorAll(".native-route");drawRoutes([r.osrm,r.valhalla].filter(Boolean),maps[0]);if(back)drawRoutes([back.osrm,back.valhalla].filter(Boolean),maps[1]);
 document.getElementById("suggestFare").onclick=()=>{window.tpFareContext={city:cityDef(city.value).name,trip,official:!!r.off};location.hash="#/fare-proposal";};
 result.querySelectorAll("[data-official-proposal]").forEach(button=>{
  button.onclick=()=>{
   const proposalTrip={depart:button.dataset.from,arrivee:button.dataset.to};
   window.tpFareContext={city:cityDef(city.value).name,trip:proposalTrip,official:true};
   location.hash="#/fare-proposal";
  };
 });
 document.getElementById("shareFare").onclick=async()=>{const describe=(data,from,to)=>`${from} → ${to}\n`+[[fr?"Officiel":"Official",data.off],["OSRM",data.osrm],["Valhalla",data.valhalla]].map(([name,x])=>`${name}: ${x?[!data.bonanjo?"Moto "+money(x.moto):"",data.dang?"Taxi "+money(x.taxi):""].filter(Boolean).join(" · "):"—"}`).join("\n");const text=describe(r,trip.depart,trip.arrivee)+(back?"\n\n"+describe(back,trip.arrivee,trip.depart):"")+"\n\n"+(fr?"Simule ici : ":"Simulate here: ")+new URL("?spa=1#/trips",location.href).href;try{if(navigator.share)await navigator.share({title:"TransPrix",text});else if(navigator.clipboard)await navigator.clipboard.writeText(text);else window.prompt(fr?"Copier le résultat":"Copy result",text);}catch(e){if(e.name!=="AbortError")window.prompt(fr?"Copier le résultat":"Copy result",text);}};

 }catch(err){if(n!==seq||!result.isConnected)return;
  setCalculating(false);
  const fr=language()==="fr",invalid=err?.message==="invalid";
  result.innerHTML=invalid?`<p class="trip-feedback is-warning" role="alert">${fr?"Choisissez deux lieux différents présents dans la ville sélectionnée.":"Choose two different places in the selected city."}</p>`:`<aside class="trip-feedback is-warning" role="alert"><strong>${fr?"Le calcul n’a pas pu aboutir":"The calculation could not be completed"}</strong><p>${!navigator.onLine?(fr?"Connexion indisponible. Reconnectez-vous puis réessayez.":"No connection. Reconnect and try again."):(fr?"Les données de cette ville n’ont pas pu être chargées. Vérifiez votre connexion et réessayez.":"This city’s data could not be loaded. Check your connection and retry.")}</p><button class="btn secondary" type="button" id="retryTrip">${fr?"Réessayer":"Retry"}</button></aside>`;
  const retry=document.getElementById("retryTrip");if(retry)retry.onclick=()=>document.getElementById("tripForm").requestSubmit();
 }
 };
 if(restoreTripResults){
  restoreTripResults=false;
  // Reprendre uniquement une recherche déjà aboutie dans cet onglet.
  if(dep.value.trim()&&arr.value.trim())document.getElementById("tripForm").requestSubmit();
 }
}
// Tracés et variantes : affichage natif dans la SPA, sans écran classique.
// Les polylignes Valhalla sont encodées avec une précision de 6 décimales.
// Une géométrie invalide ne doit pas faire échouer toute la carte du trajet.
function decodeRoute(s){
 if(typeof s!=="string"||!s)return [];
 let i=0,lat=0,lon=0,out=[];
 function read(){
  let value=0,shift=0,byte;
  do{
   if(i>=s.length||shift>30)throw Error("Tracé incomplet");
   byte=s.charCodeAt(i++)-63;
   if(byte<0||byte>63)throw Error("Tracé invalide");
   value+=(byte&31)*2**shift;shift+=5;
  }while(byte>=32);
  return value%2?-(Math.floor(value/2)+1):Math.floor(value/2);
 }
 try{
  while(i<s.length){
   lat+=read();lon+=read();
   if(Math.abs(lat)>90000000||Math.abs(lon)>180000000)throw Error("Coordonnées invalides");
   out.push([lat/1e6,lon/1e6]);
  }
 }catch{return [];}
 return out;
}
function routePoints(r){
 const g=r?.geometry;if(!g)return [];
 if(typeof g==="string")return decodeRoute(g);
 if(Array.isArray(g)){
  const legs=g.map(part=>typeof part==="string"?decodeRoute(part):[]);
  // Ne pas tracer une ligne artificielle à travers une étape illisible.
  return legs.every(leg=>leg.length>=2)?legs.flat():[];
 }
 if(g.type==="LineString"&&Array.isArray(g.coordinates)){
  if(!g.coordinates.every(p=>Array.isArray(p)&&Number.isFinite(p[0])&&Number.isFinite(p[1])&&Math.abs(p[0])<=180&&Math.abs(p[1])<=90))return [];
  return g.coordinates.map(p=>[p[1],p[0]]);
 }
 return [];
}
const routeMaps=new Map();
// Les cartes de trajet doivent être détruites avant le remplacement du DOM.
function releaseViewMaps(){
 for(const [host,map] of routeMaps){if(view.contains(host)){map.remove();routeMaps.delete(host);}}
 mapApi?.destroyMap();
}
function drawRoutes(results,host){
 if(!host)return;
 if(!window.L){host.innerHTML=`<p class="muted">${language()==="fr"?"Chargement de la carte des itinéraires…":"Loading route map…"}</p>`;getMapModule().then(api=>api.ensureLeaflet()).then(ok=>{if(ok&&host.isConnected)drawRoutes(results,host);else if(host.isConnected)host.textContent=language()==="fr"?"Carte des itinéraires indisponible.":"Route map unavailable.";}).catch(()=>{if(host.isConnected)host.textContent=language()==="fr"?"Carte des itinéraires indisponible.":"Route map unavailable.";});return;}
 const fr=language()==="fr",old=routeMaps.get(host);if(old){old.remove();routeMaps.delete(host);}
 const choices=results.flatMap(r=>r.alternatives?.length?r.alternatives:[r]).filter(r=>routePoints(r).length>1);
 if(!choices.length){host.innerHTML=`<p class="muted">${fr?"Tracé indisponible pour ce trajet.":"Route geometry unavailable."}</p>`;return;}
 host.innerHTML=`<h3>${fr?"Comparer les itinéraires":"Compare routes"}</h3><p class="muted small">${fr?"Sélectionnez une variante pour afficher son tracé.":"Select an alternative to display its route."}</p><div class="place-actions routeChoices" role="group" aria-label="${fr?"Variantes":"Alternatives"}"></div><div class="nativeRouteMap" style="height:320px;border-radius:12px" aria-label="${fr?"Carte du trajet":"Route map"}"></div>`;
 if(!window.L){host.lastElementChild.textContent=fr?"Carte indisponible":"Map unavailable";return;}
 const map=L.map(host.lastElementChild,{zoomControl:false});
 L.control.zoom({zoomInTitle:t("map_zoom_in"),zoomOutTitle:t("map_zoom_out")}).addTo(map);routeMaps.set(host,map);
 L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap contributors"}).addTo(map);
 const layer=L.layerGroup().addTo(map),buttons=[],counts={};
 function draw(r){
  layer.clearLayers();const pts=routePoints(r),line=L.polyline(pts,{weight:5}).addTo(layer);
  L.circleMarker(pts[0],{radius:7,color:"#16803c",fillOpacity:1}).bindTooltip(fr?"Départ":"Departure").addTo(layer);
  L.circleMarker(pts[pts.length-1],{radius:7,color:"#c33333",fillOpacity:1}).bindTooltip(fr?"Arrivée":"Arrival").addTo(layer);
  map.fitBounds(line.getBounds(),{padding:[20,20]});buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(choices[i]===r)));
 }
 choices.forEach(r=>{const b=document.createElement("button");b.type="button";b.className="btn secondary";counts[r.moteur]=(counts[r.moteur]||0)+1;const duration=r.dureeSecondes!=null&&Number.isFinite(Number(r.dureeSecondes))&&Number(r.dureeSecondes)>=0?` · ${Math.round(Number(r.dureeSecondes)/60)} min`:"";b.textContent=`${r.moteur} ${counts[r.moteur]} · ${r.km} km${duration}`;b.onclick=()=>draw(r);buttons.push(b);host.querySelector(".routeChoices").appendChild(b);});draw(choices[0]);
}
function renderLike(){
 const fr=language()==="fr";
 view.innerHTML=pageTitle(tr("J’aime TransPrix","Like TransPrix"),tr("Soutenez la plateforme avec votre compte.","Support the platform with your account."))+`<section class="panel"><p>${tr("J’aime au total","Total likes")} : <strong data-live-stat="likes">—</strong></p><p id="likeStatus" role="status"></p><button class="btn" id="toggleLike">♡ ${tr("J’aime TransPrix","Like TransPrix")}</button></section>`;
 updateStats();
 const status=view.querySelector("#likeStatus"),btn=view.querySelector("#toggleLike");

 btn.onclick=async()=>{btn.disabled=true;try{const result=await accountRequest("toggleLike");status.textContent=result.liked?tr("Vous aimez TransPrix.","You like TransPrix."):tr("Votre J’aime a été retiré.","Your like was removed.");}catch(e){status.textContent=e.message;}finally{btn.disabled=false;updateStats();}};
}
function memberNav(){
 const dashboard=route()==="dashboard";
 return `<nav class="member-nav" aria-label="${tr("Espace membre","Member area")}"><a href="#/profile" ${!dashboard?'aria-current="page"':''}><span aria-hidden="true">♙</span><span>${tr("Mon espace personnel","My personal space")}<small>${tr("Informations personnelles","Personal information")}</small></span></a><a href="#/dashboard" ${dashboard?'aria-current="page"':''}><span aria-hidden="true">▤</span><span>${tr("Mon tableau de bord","My dashboard")}<small>${tr("Activité et points","Activity and points")}</small></span></a></nav>`;
}
function renderProfile(){
 const title=pageTitle(tr("Mon espace personnel","My personal space"),tr("Consultez votre compte TransPrix.","Manage your TransPrix account."));
 const field=(label,name,value="",type="text",required=true,attrs="")=>`<label class="form-group profile-field"><span>${label}</span><input class="field" name="${name}" type="${type}" value="${esc(value??"")}" ${required?"required":""} ${attrs}></label>`;
 const mode=window.tpAccountMode||(route()==="register"?"register":"login");
 const noticeText=window.tpAccountNotice||"";window.tpAccountNotice="";
 if(route()==="dashboard"&&account){
  const tiles=[[tr("Contributions enregistrées","Recorded contributions"),account.contributions],[tr("Révisions enregistrées","Recorded reviews"),account.revisions],[tr("Points cumulés","Total points"),account.points],[tr("J’aime TransPrix","TransPrix like"),account.liked?tr("Oui","Yes"):tr("Non","No")]];
  view.innerHTML=pageTitle(tr("Mon tableau de bord","My dashboard"),tr("Votre activité et vos points sur TransPrix.","Your activity and points on TransPrix."))+memberNav()+`<section class="panel"><p>${tr("Bienvenue","Welcome")} <strong>${esc(account.name||account.userId)}</strong></p><p>${tr("Identifiant","Username")} : <strong>${esc(account.userId)}</strong></p><div class="profile-grid dashboard-tiles">${tiles.map(([label,n])=>`<div class="profile-tile"><strong>${label}</strong><p>${esc(n)}</p></div>`).join("")}<div class="profile-tile dashboard-email-tile"><strong>${tr("Membre actif","Active member")}</strong><p class="dashboard-email-value">${tr("Session ouverte","Signed in")}</p></div></div><button class="btn secondary" id="editAccountProfile" type="button">${tr("Modifier mon profil","Edit my profile")}</button><button class="btn secondary" id="logoutAccount" type="button">${tr("Se déconnecter","Sign out")}</button></section>`+footer();
  document.getElementById("editAccountProfile").onclick=()=>{location.hash="#/profile";};
  document.getElementById("logoutAccount").onclick=async()=>{try{await accountRequest("logout");window.tpAccountMode="login";location.hash="#/profile";}catch(e){alert(e.message);}};
  return;
 }
 if(account){
  view.innerHTML=title+memberNav()+`<section class="panel personal-profile-panel"><div class="personal-profile-heading"><span class="personal-profile-icon" aria-hidden="true">♙</span><div><h2>${tr("Mes informations personnelles","My personal information")}</h2><p>${tr("Identifiant :","Username:")} <strong>${esc(account.userId)}</strong></p></div></div><form id="accountForm" class="personal-profile-form"><div class="personal-profile-fields">${field(tr("Nom","Last name"),"nom",account.nom)}${field(tr("Prénom","First name"),"prenom",account.prenom)}${field(tr("Ville","City"),"ville",account.ville)}${field(tr("Pays","Country"),"pays",account.pays||"Cameroun")}</div><div class="place-actions"><button class="btn" type="submit">${tr("Enregistrer les modifications","Save changes")}</button><button class="btn secondary" type="button" id="logoutAccount">${tr("Se déconnecter","Sign out")}</button></div><p id="accountNotice" role="status" aria-live="polite">${esc(noticeText)}</p></form></section>`+footer();
  document.getElementById("logoutAccount").onclick=async()=>{try{await accountRequest("logout");window.tpAccountMode="login";renderProfile();}catch(e){document.getElementById("accountNotice").textContent=e.message;}};
 }else{
  let form="";
  if(mode==="register"){
   form=`<h2>${tr("Créer un compte","Create an account")}</h2>${field(tr("Identifiant souhaité","Username"),"userId","","text",true,'minlength="3" maxlength="30" pattern="[a-zA-Z0-9._-]{3,30}" autocomplete="username"')}${field(tr("Nom","Last name"),"nom")}${field(tr("Prénom","First name"),"prenom")}${field(tr("Ville","City"),"ville")}${field(tr("Pays","Country"),"pays","Cameroun")}${field(tr("Mot de passe","Password"),"password","","password",true,'minlength="8" maxlength="200" autocomplete="new-password"')}${field(tr("Confirmer le mot de passe","Confirm password"),"confirmation","","password",true,'minlength="8" maxlength="200" autocomplete="new-password"')}<label class="form-group profile-field"><span>${tr("Question personnelle de récupération","Recovery question")}</span><select class="field" name="recoveryType"><option value="enfance">${tr("Quel était ton prénom d'enfance ?","What was your childhood first name?")}</option><option value="animal">${tr("Quel était le nom de ton animal de compagnie ?","What was your pet's name?")}</option><option value="annee">${tr("Quelle est ta meilleure année ?","What was your best year?")}</option></select></label>${field(tr("Ta réponse personnelle","Your answer"),"recoveryAnswer")}`;
  }else if(mode==="verify"){
   form=`<h2>${tr("Confirmer la création du compte","Confirm account creation")}</h2><p>${tr("Recopie le code de confirmation ci-dessous.","Enter the confirmation code shown below.")}</p><div class="profile-tile" style="text-align:center;font-size:1.5rem;letter-spacing:.25em;font-weight:800">${esc(window.tpRegistrationCode||"")}</div>${field(tr("Code à 6 chiffres","6-digit code"),"code","","text",true,'inputmode="numeric" maxlength="6" pattern="[0-9]{6}" autocomplete="one-time-code")}`;
  }else if(mode==="recover"){
   form=`<h2>${tr("Récupérer mon compte","Recover my account")}</h2>${field(tr("Identifiant TransPrix","TransPrix username"),"userId")}${field(tr("Réponse personnelle","Personal answer"),"answer")}<label class="form-group profile-field"><span>${tr("Question de récupération","Recovery question")}</span><select class="field" name="recoveryType"><option value="enfance">${tr("Prénom d'enfance","Childhood first name")}</option><option value="animal">${tr("Nom de l'animal de compagnie","Pet's name")}</option><option value="annee">${tr("Meilleure année","Best year")}</option></select></label>`;
  }else if(mode==="reset"){
   form=`<h2>${tr("Définir un nouveau mot de passe","Set a new password")}</h2><p>${tr("Code de récupération","Recovery code")} : <strong>${esc(window.tpRecoveryCode||"")}</strong></p>${field(tr("Code à 6 chiffres","6-digit code"),"code","","text",true,'inputmode="numeric" maxlength="6" pattern="[0-9]{6}")}${field(tr("Nouveau mot de passe","New password"),"newPassword","","password",true,'minlength="8" maxlength="200" autocomplete="new-password")}${field(tr("Confirmer le mot de passe","Confirm password"),"confirmation","","password",true,'minlength="8" maxlength="200" autocomplete="new-password")}`;
  }else{
   form=`<h2>${tr("Se connecter","Sign in")}</h2>${field(tr("Identifiant TransPrix","TransPrix username"),"userId","","text",true,'autocomplete="username"')}${field(tr("Mot de passe","Password"),"password","","password",true,'autocomplete="current-password"')}`;
  }
  view.innerHTML=title+`<section class="panel"><form id="accountForm" class="trip-form">${form}<button class="btn" type="submit">${mode==="register"?tr("Continuer l'inscription","Continue registration"):mode==="verify"?tr("Confirmer et créer mon compte","Confirm and create account"):mode==="recover"?tr("Vérifier mes informations","Verify my details"):mode==="reset"?tr("Modifier le mot de passe","Change password"):tr("Se connecter","Sign in")}</button><p id="accountNotice" role="status" aria-live="polite">${esc(noticeText)}</p></form>${mode==="login"?`<button class="btn secondary" id="forgotAccount" type="button">${tr("Mot de passe oublié ?","Forgot password?")}</button><button class="btn secondary" id="switchAccount" type="button">${tr("Créer un compte","Create an account")}</button>`:mode==="register"?`<button class="btn secondary" id="switchAccount" type="button">${tr("Déjà membre ? Se connecter","Already a member? Sign in")}</button>`:mode==="recover"?`<button class="btn secondary" id="switchAccount" type="button">${tr("Retour à la connexion","Back to sign in")}</button>`: ""}</section>`+footer();
  document.getElementById("switchAccount")?.addEventListener("click",()=>{window.tpAccountMode="login";window.tpAccountNotice="";if(route()==="register")location.hash="#/profile";else renderProfile();});
  document.getElementById("forgotAccount")?.addEventListener("click",()=>{window.tpAccountMode="recover";renderProfile();});
 }
 const form=document.getElementById("accountForm");
 if(form)form.onsubmit=async e=>{
  e.preventDefault();const btn=form.querySelector('[type="submit"]'),notice=document.getElementById("accountNotice");btn.disabled=true;if(notice)notice.textContent=tr("Transmission de la demande au service de compte…","Sending your request to the account service…");
  try{
   const values=Object.fromEntries(new FormData(form));
   if(mode==="register"){
    if(values.password!==values.confirmation)throw new Error(tr("Les deux mots de passe ne correspondent pas.","The passwords do not match."));
    const result=await accountRequest("register",values);window.tpPendingRegId=values.userId.toLowerCase();window.tpRegistrationCode=result.code;window.tpAccountMode="verify";window.tpAccountNotice=result.message;renderProfile();
   }else if(mode==="verify"){
    const result=await accountRequest("verifyRegistration",{userId:window.tpPendingRegId,code:values.code});window.tpPendingRegId="";window.tpRegistrationCode="";window.tpAccountMode="login";window.tpAccountNotice=result.message;renderProfile();
   }else if(mode==="login"){
    await accountRequest("login",values);window.tpAccountMode="login";window.tpAccountNotice=tr("Connexion réussie.","Signed in successfully.");location.hash="#/dashboard";
   }else if(mode==="recover"){
    const result=await accountRequest("startPasswordRecovery",values);window.tpPendingRecoveryId=values.userId.toLowerCase();window.tpRecoveryCode=result.code;window.tpAccountMode="reset";window.tpAccountNotice=result.message;renderProfile();
   }else if(mode==="reset"){
    if(values.newPassword!==values.confirmation)throw new Error(tr("Les mots de passe ne correspondent pas.","The passwords do not match."));
    const result=await accountRequest("resetPassword",{userId:window.tpPendingRecoveryId,code:values.code,newPassword:values.newPassword,confirmation:values.confirmation});
    if(result.success){window.tpPendingRecoveryId="";window.tpRecoveryCode="";window.tpAccountMode="login";window.tpAccountNotice=result.message;renderProfile();}
    else{window.tpRecoveryCode=result.code;window.tpAccountNotice=result.message;renderProfile();}
   }else if(account){
    await accountRequest("update",values);window.tpAccountNotice=tr("Vos informations ont été enregistrées.","Your information has been saved.");renderProfile();
   }
  }catch(err){if(notice)notice.textContent=err.message||String(err);}
  finally{if(btn.isConnected)btn.disabled=false;}
 };
}
// Reprise de la dernière vue SPA sur une entrée sans fragment.
// Les liens explicites et l’historique du navigateur restent prioritaires.
const resumeKey="transprix_spa_last_view_v1";
const resumableRoutes=new Set(["about","home","cities","city","trips","map","favorites","profile","dashboard","support","contact","donate","guide","legal","like","suggest","place"]);
function rememberView(){
 const hash=location.hash;
 if(!hash.startsWith("#/")||!resumableRoutes.has(route()))return;
 // Une fiche peut être reprise ; les formulaires et résultats ne sont pas sauvegardés ici.
 uiStorage.setItem(resumeKey,hash);
}
function resumeView(){
 const saved=uiStorage.getItem(resumeKey);
 if(!saved||!/^#\/[a-z-]+(?:\/[^#]*)?$/.test(saved))return "#/home";
 const parts=saved.slice(2).split("/");
 if(!resumableRoutes.has(parts[0]))return "#/home";
 if(parts[0]==="city"&&!CITY_DEFS.some(c=>c.id===parts[1]))return "#/cities";
 return saved;
}
async function render({keepSearch=false}={}){
 rememberView();
 releaseViewMaps();
 const renderSequence=++cityRenderSequence;
 ++searchSequence;
 currentRoute=route();
 if(currentRoute!=="map"&&pendingMapLoadCancel)pendingMapLoadCancel();
 if(currentRoute!=="map"){try{sessionStorage.removeItem(mapHandoffSessionKey);}catch{}}
 if(currentRoute!=="place"){
  if(invalidPlaceUpdate)invalidPlaceUpdate=false;
  if(new URLSearchParams(location.search).get("mode")==="update")clearPlaceUpdateQuery();
 }
 if(currentRoute==="place"&&location.hash.split("/")[2]==="new"){
  pendingPlaceUpdate=null;invalidPlaceUpdate=false;try{sessionStorage.removeItem(placeUpdateSessionKey);}catch{}
  if(new URLSearchParams(location.search).get("mode")==="update")clearPlaceUpdateQuery();
 }
 if(currentRoute==="trips")document.getElementById("tripDraftNotice")?.remove();view.classList.toggle("geographic-view",["cities","city"].includes(currentRoute));if(currentRoute==="register")window.tpAccountMode="register";else if(currentRoute!=="profile")window.tpAccountMode="login";setActiveNav(currentRoute);if(!keepSearch)headerSearch("");
 
 try{
 if(currentRoute==="favorites"){try{await renderFavorites();}catch(e){if(renderSequence===cityRenderSequence)view.innerHTML=`<p class="empty">${esc(e.message)}</p>`;}return;}
 if(["profile","dashboard","register"].includes(currentRoute)){renderProfile();return;}
 if(currentRoute==="fare-proposal"){if(!window.tpFareContext){location.hash="#/trips";return;}const {renderFareProposal}=await getContributionsModule();if(renderSequence!==cityRenderSequence)return;renderFareProposal(view,{fr:language()==="fr",esc,...window.tpFareContext,onReturn:()=>{restoreTripResults=true;location.hash="#/trips";}});return;}
 if(currentRoute==="suggest"){const city=cityDef(currentCityId);const {renderSuggestion}=await getContributionsModule();if(renderSequence!==cityRenderSequence)return;renderSuggestion(view,{fr:language()==="fr",city:city?.name||currentCityId,esc});return;}
 if(["support","contact","donate","guide"].includes(currentRoute)){const {renderHelp}=await getHelpModule();if(renderSequence!==cityRenderSequence)return;renderHelp(view,currentRoute,{fr:language()==="fr",esc});return;}
 if(currentRoute==="place"){
  if(invalidPlaceUpdate){view.innerHTML=`<section class="panel"><p class="trip-feedback is-warning" role="alert">${language()==="fr"?"Le lien de correction est incomplet ou contient des coordonnées invalides. Ouvrez la fiche du lieu et relancez la correction.":"The correction link is incomplete or contains invalid coordinates. Open the place details and start the correction again."}</p><div class="place-actions"><a class="btn" href="#/place/new">${language()==="fr"?"Proposer un nouveau lieu":"Suggest a new place"}</a><a class="btn secondary" href="#/cities">${language()==="fr"?"Explorer les villes":"Explore cities"}</a></div></section>`;return;}
  const {renderPlaceProposal}=await getContributionsModule();if(renderSequence!==cityRenderSequence)return;renderPlaceProposal(view,{fr:language()==="fr",city:pendingPlaceUpdate?.cityId||currentCityId,cities:CITY_DEFS,esc,place:pendingPlaceUpdate,onClose:()=>{pendingPlaceUpdate=null;invalidPlaceUpdate=false;try{sessionStorage.removeItem(placeUpdateSessionKey);}catch{}if(new URLSearchParams(location.search).get("mode")==="update")clearPlaceUpdateQuery();}});return;
 }
 if(currentRoute==="legal"){const {renderLegal}=await getLegalModule();if(renderSequence!==cityRenderSequence)return;renderLegal(view,language()==="fr",location.hash.split("/")[2]||"");return;}
 if(currentRoute==="like"){renderLike();return;}
 if(currentRoute==="about"){renderAbout();return;}
  if(currentRoute==="home")await renderHome();
  else if(currentRoute==="cities")await renderCities();
  else if(currentRoute==="city")await renderCity(location.hash.split("/")[2]||currentCityId);
  else if(currentRoute==="trips")await renderTrips();
  else if(currentRoute==="map")await renderMap();
  else if(currentRoute==="profile")renderProfile();
  else await renderHome();
 }catch(e){if(renderSequence!==cityRenderSequence)return;console.error(e);view.innerHTML=`<div class="empty"><div class="empty-icon">⚠️</div><strong>${t("error")}</strong><p class="small">${esc(e.message)}</p><button class="btn secondary" onclick="location.reload()">${language()==="fr"?"Réessayer":"Try again"}</button></div>`;}
}
document.addEventListener("click",e=>{
 const useTrip=e.target.closest("[data-use-trip]");if(useTrip){const p=visiblePlaces.find(x=>x.id===useTrip.dataset.useTrip)||allPlaces.find(x=>x.id===useTrip.dataset.useTrip);if(p)openPlaceTrip(p);return;}
 const tripDeparture=e.target.closest("[data-trip-depart]");if(tripDeparture){const id=tripDeparture.dataset.tripDepart;const p=visiblePlaces.find(x=>x.id===id)||allPlaces.find(x=>x.id===id);if(p)selectPlaceForTrip(p,"depart");return;}
 const tripArrival=e.target.closest("[data-trip-arrival]");if(tripArrival){const id=tripArrival.dataset.tripArrival;const p=visiblePlaces.find(x=>x.id===id)||allPlaces.find(x=>x.id===id);if(p)selectPlaceForTrip(p,"arrivee");return;}
 const update=e.target.closest("[data-update-place]");if(update){const p=visiblePlaces.find(x=>x.id===update.dataset.updatePlace)||allPlaces.find(x=>x.id===update.dataset.updatePlace);if(p){pendingPlaceUpdate=normalizePlaceUpdate(p);invalidPlaceUpdate=!pendingPlaceUpdate;if(pendingPlaceUpdate){try{sessionStorage.setItem(placeUpdateSessionKey,JSON.stringify(pendingPlaceUpdate));}catch{}}location.hash="#/place";}return;}
 const remove=e.target.closest("[data-remove-favorite]");if(remove){try{if(readFavorites().includes(remove.dataset.removeFavorite))toggleFavorite(remove.dataset.removeFavorite);renderFavorites();}catch(err){console.error(err);}return;}
 const fiche=e.target.closest("[data-fiche]");if(fiche){const p=visiblePlaces.find(x=>x.id===fiche.dataset.fiche)||allPlaces.find(x=>x.id===fiche.dataset.fiche);if(p){location.hash="#/city/"+p.cityId+"/"+encodeURIComponent(p.name)+"?id="+encodeURIComponent(p.id);}return;}
 const city=e.target.closest("[data-city]");if(city){try{sessionStorage.removeItem(cityExplorerStatePrefix+city.dataset.city);}catch{}location.hash="#/city/"+city.dataset.city;return;}
 const mapBtn=e.target.closest("[data-show-map]");if(mapBtn){const id=mapBtn.dataset.showMap;const p=visiblePlaces.find(x=>x.id===id)||allPlaces.find(x=>x.id===id);if(p){mapCityId=p.cityId;pendingMapPlace={id:p.id,cityId:p.cityId};}if(location.hash==="#/map"){render();}else location.hash="#/map";return;}
 const result=e.target.closest("[data-map-place]");if(result){const p=mapResultPlaces.find(x=>x.id===result.dataset.mapPlace);if(p){document.querySelectorAll("[data-map-place]").forEach(b=>b.setAttribute("aria-pressed",String(b===result)));mapApi?.focusPlace(p);}}
});
// Le lien d’évitement ne doit pas être interprété comme une route SPA.
document.getElementById("skipToContent").addEventListener("click",e=>{e.preventDefault();view.focus();});
let navigationSequence=0;
window.addEventListener("hashchange",async()=>{
 const sequence=++navigationSequence, destination=location.hash;
 await render();
 if(sequence===navigationSequence&&location.hash===destination&&document.getElementById("spaMenu").hidden)view.focus({preventScroll:true});
});
let globalSearchTimer=null;
search.addEventListener("input",()=>{
 clearTimeout(globalSearchTimer);
 const seq=++searchSequence;const q=norm(search.value);clearSearch.classList.toggle("visible",!!search.value);
 // Ne pas effacer la première lettre pendant le retour à la vue courante.
 if(q.length<2){render({keepSearch:true});return;}
 view.innerHTML=pageTitle(t("search_results"),t("search_hint"))+`<div class="loading-state"><span class="loader"></span><p>${t("loading")}</p></div>`;
 globalSearchTimer=setTimeout(async()=>{
 if(seq!==searchSequence)return;
 try{
  const data=await ensureAll(({city,index,total,error})=>{
   if(seq!==searchSequence)return;
   const status=view.querySelector(".loading-state p");
   if(status)status.textContent=error
    ? (language()==="fr"?`Ville ignorée : ${error.def.name} · ${index}/${total}`:`Skipped: ${error.def.name} · ${index}/${total}`)
    : (language()==="fr"?`Chargement de ${city.def.name} · ${index}/${total}`:`Loading ${city.def.name} · ${index}/${total}`);
  });if(seq!==searchSequence)return;
  const hits=searchPlaces(data,q);
  const fr=language()==="fr",pageSize=50;let shown=0;
  view.innerHTML=pageTitle(t("search_results"),t("search_hint"))+(hits.length?`<p class="muted small" id="searchCount" role="status"></p><div class="place-list" id="searchList"></div><button class="btn secondary" id="searchMore" type="button">${fr?"Afficher plus":"Show more"}</button>`:`<div class="empty">${t("no_results")}</div>`);
  showPartialNotice();
  if(hits.length){const list=view.querySelector("#searchList"),more=view.querySelector("#searchMore"),count=view.querySelector("#searchCount");
   const append=()=>{if(seq!==searchSequence||!list.isConnected)return;const end=Math.min(shown+pageSize,hits.length);list.insertAdjacentHTML("beforeend",hits.slice(shown,end).map(placeCard).join(""));shown=end;count.textContent=fr?`${shown} sur ${hits.length} résultats`:`${shown} of ${hits.length} results`;more.hidden=shown>=hits.length;};
   more.onclick=append;append();}
 }catch(e){if(seq===searchSequence)view.innerHTML=`<div class="empty">${t("error")}</div>`;}
 },220);
});
clearSearch.onclick=()=>{clearTimeout(globalSearchTimer);search.value="";clearSearch.classList.remove("visible");render();};
let languageSwitching=false;
let requestedLanguage=null;
async function switchInterfaceLanguage(){
 if(languageSwitching)return;
 languageSwitching=true;
 const button=document.getElementById("languageToggle");
 button.disabled=true;button.setAttribute("aria-busy","true");
 try{
 const previous=language();
 const next=requestedLanguage || (previous==="fr"?"en":"fr");
 requestedLanguage=null;
 if(next===previous)return;
 const snapshot={scrollY:window.scrollY,fields:[],statuses:[],focus:null,cityExplorer:null};
 if(currentRoute==="city"){snapshot.cityExplorer={category:view.querySelector("#categoryFilter")?.value||"",subcategory:view.querySelector("#subFilter")?.value||"",query:view.querySelector("#placeFilter")?.value||""};}
 const active=document.activeElement;
 if(active&&active!==document.body){snapshot.focus={element:active,insideView:view.contains(active),id:active.id||"",name:active.getAttribute?.("name")||"",tag:active.tagName,selectionStart:typeof active.selectionStart==="number"?active.selectionStart:null,selectionEnd:typeof active.selectionEnd==="number"?active.selectionEnd:null};}
 view.querySelectorAll("input,select,textarea").forEach((el,index)=>{
  if(el.type==="file")return;
  snapshot.fields.push({id:el.id,name:el.getAttribute("name")||"",index,tag:el.tagName,type:el.type,value:el.value,checked:!!el.checked,selected:el.tagName==="SELECT"?Array.from(el.selectedOptions,o=>o.value):null});
 });
 // Ne restaurer que les messages simples identifiés : les régions composées
 // sont reconstruites par render() dans la nouvelle langue.
 view.querySelectorAll('[role="status"][id],[aria-live="polite"][id]').forEach(el=>{if(!el.children.length)snapshot.statuses.push({id:el.id,text:el.textContent,className:el.className});});
 lang=next;uiStorage.setItem("transprix_langue",lang);setLanguage(lang);syncLanguageChrome();window.refreshPwaInstallButton?.();
 if(!menu.hidden)drawMenu(menuLevel);
 if(!connectionNotice.hidden)updateConnectionNotice({type:connectionNotice.dataset.state==="offline"?"offline":"online"});
 // Le dictionnaire est embarqué dans i18n.js : aucun appel réseau ni attente de téléchargement.
 const query=search.value;
 await render();
 const controls=Array.from(view.querySelectorAll("input,select,textarea"));
 for(const saved of snapshot.fields){if(snapshot.cityExplorer&&["categoryFilter","subFilter","placeFilter"].includes(saved.id))continue;let el=saved.id?view.querySelector(`#${CSS.escape(saved.id)}`):null;if(!el&&saved.name)el=controls.find(x=>x.getAttribute("name")===saved.name&&x.tagName===saved.tag);if(!el)el=controls[saved.index];if(!el||el.type==="file")continue;try{if(saved.tag==="SELECT"&&saved.selected){Array.from(el.options).forEach(o=>o.selected=saved.selected.includes(o.value));}else if(el.type==="checkbox"||el.type==="radio")el.checked=saved.checked;else el.value=saved.value;}catch{}}
 // Les champs conditionnels doivent suivre la valeur restaurée, sans réinitialiser le formulaire.
 if(currentRoute==="fare-proposal"){
  const mode=view.querySelector('[name="type_trajet"]');
  if(mode)mode.dispatchEvent(new Event('change'));
 }
 // renderCity restaure déjà le niveau, la page, les filtres et l’historique
 // depuis le brouillon de l’explorateur. Redéclencher change/input ici
 // transformerait une liste de lieux en catégorie et ajouterait de fausses étapes.
 for(const saved of snapshot.statuses){const el=view.querySelector(`#${CSS.escape(saved.id)}`);if(el&&!el.children.length&&saved.text){const translated=translateMessage(saved.text,previous,next);if(translated!==saved.text){el.textContent=translated;el.className=saved.className;}}}
 if(snapshot.focus){let target=snapshot.focus.insideView?(snapshot.focus.id?view.querySelector(`#${CSS.escape(snapshot.focus.id)}`):null):snapshot.focus.element;if(snapshot.focus.insideView&&!target&&snapshot.focus.name)target=controls.find(x=>x.getAttribute("name")===snapshot.focus.name);if(target?.isConnected){target.focus({preventScroll:true});if(snapshot.focus.selectionStart!==null&&typeof target.setSelectionRange==="function")try{target.setSelectionRange(snapshot.focus.selectionStart,snapshot.focus.selectionEnd);}catch{}}}
 window.scrollTo({top:snapshot.scrollY,behavior:"auto"});
 if(query){search.value=query;clearSearch.classList.add("visible");if(query.trim().length>=2)search.dispatchEvent(new Event("input"));}

 const announcement=document.getElementById("languageAnnouncement");
 if(announcement)announcement.textContent=language()==="fr"?"Interface passée en français.":"Interface switched to English.";
 }finally{
  languageSwitching=false;button.disabled=false;button.removeAttribute("aria-busy");
  if(requestedLanguage!==null){requestedLanguage=null;queueMicrotask(syncSharedLanguage);}
 }
}
document.getElementById("languageToggle").addEventListener("click",switchInterfaceLanguage);
// Même préférence pour les deux interfaces et les onglets de la même origine.
// Une restauration depuis le cache de navigation ne relance pas le travail du trajet.
function syncSharedLanguage(){
 let saved=uiStorage.getItem("transprix_langue");
 saved=saved==="en"?"en":"fr";
 if(saved===language())return;
 requestedLanguage=saved;
 if(!languageSwitching)void switchInterfaceLanguage();
}
function syncSharedTrip(){
 const shared=readClassicTrip();
 if(!shared)return false;
 let saved=null;
 try{saved=JSON.parse(sessionStorage.getItem(tripDraftKey)||"null");}catch{}
 // Le trajet partagé peut venir de villes.html avec une ville différente.
 // N'importer que s'il est plus récent que le brouillon de cet onglet.
 if(validTripDraft(saved)&&shared.updatedAt<=Number(saved.updatedAt||0))return false;
 const cityChanged=shared.city!==currentCityId;
 if(cityChanged){currentCityId=shared.city;mapCityId=shared.city;}
 tripState={depart:shared.depart,arrivee:shared.arrivee};
 compareReturn=shared.round===true;
 restoreTripResults=false;
 try{sessionStorage.setItem(tripDraftKey,JSON.stringify({...shared,calculated:false,updatedAt:shared.updatedAt||Date.now(),source:"classic"}));}catch{}
 // Publier aussi la ville reçue afin que les autres onglets classiques suivent.
 uiStorage.setItem(sharedCityKey,shared.city);
 if(cityChanged&&route()==="city")location.hash="#/city/"+shared.city;
 else if(cityChanged||["home","trips"].includes(route()))void render();
 return true;
}
function syncSharedCity(){
 const next=uiStorage.getItem(sharedCityKey);
 if(!CITY_DEFS.some(c=>c.id===next))return;
 if(next!==currentCityId){
  // Si le classique vient de préparer un trajet pour cette ville, l’importer
  // avant de réinitialiser le brouillon ; ne jamais écraser ce transfert.
  const shared=readClassicTrip();
  if(shared&&shared.city===next){
   currentCityId=next;mapCityId=next;tripState={depart:shared.depart,arrivee:shared.arrivee};compareReturn=shared.round===true;restoreTripResults=false;
   try{sessionStorage.setItem(tripDraftKey,JSON.stringify({...shared,calculated:false,updatedAt:shared.updatedAt||Date.now(),source:"classic"}));}catch{}
   uiStorage.setItem(sharedCityKey,next);
  }else activateCity(next);
  if(["home","trips","map"].includes(route()))void render();
  else if(route()==="city")location.hash="#/city/"+next;
 }else syncSharedTrip();
}
window.addEventListener("storage",event=>{
 if(event.key==="transprix_langue"||event.key===null)syncSharedLanguage();
 if(event.key===sharedCityKey||event.key===null)syncSharedCity();
 if(event.key===sharedTripKey||event.key===null)syncSharedTrip();
});
window.addEventListener("pageshow",()=>{syncSharedLanguage();syncSharedCity();syncSharedTrip();});

if(!location.hash){
 try{history.replaceState(history.state,"",location.pathname+location.search+resumeView());}
 catch{location.hash=resumeView();}
}
void render().catch(error=>{console.error("Démarrage SPA :",error);view.innerHTML='<section class="panel"><h2>TransPrix n’a pas pu démarrer</h2><p>Réessayez de recharger la page.</p><button class="btn" type="button" onclick="location.reload()">Réessayer</button></section>';}).finally(initializeAccount);

// État réseau discret : le navigateur signale le réseau, pas la disponibilité de chaque service distant.
const connectionNotice=document.getElementById("connectionNotice");
let connectionNoticeTimer=null;
function updateConnectionNotice(event){
 clearTimeout(connectionNoticeTimer);
 if(navigator.onLine===false){
  connectionNotice.hidden=false;connectionNotice.dataset.state="offline";
  connectionNotice.textContent=language()==="fr"?"Hors connexion : les données déjà enregistrées restent accessibles. Les services en ligne peuvent être indisponibles.":"Offline: previously saved data remains available. Online services may be unavailable.";
  return;
 }
 if(event?.type==="online"){
  connectionNotice.hidden=false;connectionNotice.dataset.state="online";
  connectionNotice.textContent=language()==="fr"?"Connexion réseau détectée. Les services en ligne peuvent reprendre dans un instant.":"Network connection detected. Online services may resume shortly.";
  connectionNoticeTimer=setTimeout(()=>{if(navigator.onLine!==false)connectionNotice.hidden=true;},4200);
  return;
 }
 connectionNotice.hidden=true;
}
window.addEventListener("online",updateConnectionNotice);
window.addEventListener("offline",updateConnectionNotice);
document.getElementById("languageToggle").addEventListener("click",()=>{if(!connectionNotice.hidden)updateConnectionNotice({type:connectionNotice.dataset.state==="offline"?"offline":"online"});});
updateConnectionNotice();
// Menu natif : navigation interne, sans quitter la SPA.
const menu=document.getElementById('spaMenu'), shade=document.getElementById('menuShade'), menuButton=document.getElementById('openMainMenu');
let menuLevel='main';
// Le panneau est modal : les éléments derrière lui ne doivent pas recevoir le focus.
const menuBackground=[...menu.parentElement.children].filter(el=>el!==menu&&el!==shade);
const previousInert=new Map();
// Freeze the page at its current position, including on mobile browsers where
// overflow:hidden alone still permits background scrolling.
let menuScrollLock=null;
function lockMenuScroll(){
 if(menuScrollLock)return;
 const body=document.body;
 menuScrollLock={x:window.scrollX,y:window.scrollY,position:body.style.position,top:body.style.top,left:body.style.left,right:body.style.right,width:body.style.width};
 Object.assign(body.style,{position:'fixed',top:`-${menuScrollLock.y}px`,left:`-${menuScrollLock.x}px`,right:'0',width:'100%'});
}
function unlockMenuScroll(){
 if(!menuScrollLock)return;
 const saved=menuScrollLock;menuScrollLock=null;
 Object.assign(document.body.style,{position:saved.position,top:saved.top,left:saved.left,right:saved.right,width:saved.width});
 window.scrollTo({left:saved.x,top:saved.y,behavior:'instant'});
}
function setMenuBackgroundInert(enabled){
 if(enabled)lockMenuScroll();
 document.documentElement.classList.toggle('spa-menu-open',enabled);
 if(!enabled)unlockMenuScroll();
 if(enabled){menuBackground.forEach(el=>{previousInert.set(el,el.inert);el.inert=true;});}
 else{previousInert.forEach((wasInert,el)=>{el.inert=wasInert;});previousInert.clear();}
}
function closeMenu(restore=true){menu.hidden=true;shade.hidden=true;setMenuBackgroundInert(false);menuButton.setAttribute('aria-expanded','false');if(restore)menuButton.focus();}
function drawMenu(level='main'){
 menuLevel=level;const fr=language()==='fr';menu.setAttribute('aria-label',tr('Menu principal TransPrix','TransPrix main menu'));
 document.getElementById('menuHeading').textContent=level==='cities'?tr('Explorer les villes','Explore cities'):tr('Menu principal','Main menu');
 menuButton.setAttribute('aria-label',tr('Ouvrir le menu','Open menu'));document.getElementById('closeMainMenu').setAttribute('aria-label',tr('Fermer le menu','Close menu'));
 const link=(route,label,icon='›')=>`<a class="spa-menu-link" href="#/${route}"><span class="menu-link-icon" aria-hidden="true">${icon}</span><span class="menu-link-label">${label}</span><span class="menu-link-arrow" aria-hidden="true">›</span></a>`;
 const section=label=>`<h3 class="spa-menu-section">${label}</h3>`;
 const stats=`<div class="menu-stats"><span>${tr('Visites','Visits')} : <b data-live-stat="visits">—</b></span><span>${tr('En ligne','Online')} : <b data-live-stat="online">—</b></span><a href="#/like">${tr('J’aime','Likes')} : <b data-live-stat="likes">—</b></a></div>`;
 document.getElementById('menuLinks').innerHTML=level==='cities'?`<button class="spa-menu-back" type="button" data-menu-level="main">‹ ${tr('Retour au menu','Back to menu')}</button>${CITY_DEFS.map(c=>link('city/'+c.id,esc(c.name),c.emoji)).join('')}`:
 `<div class="spa-menu-feature">${link('trips',tr('Préparer un trajet','Plan a trip'),'↗')}<small>${tr('Le service principal · calculer et comparer','Main service · calculate and compare')}</small></div>`+
 section(tr('Navigation','Navigation'))+link('home',tr('Accueil','Home'),'⌂')+link('cities',tr('Villes et lieux','Cities and places'),'▦')+link('map',tr('Carte interactive','Interactive map'),'⌖')+
 section(tr('Mon espace','My account'))+(account?`<div class="spa-menu-identity">${esc(account.name||account.email)}</div>`+link('profile',tr('Mon profil','My profile'),'♙')+link('dashboard',tr('Tableau de bord','Dashboard'),'▤'):`${link('profile',tr('Se connecter','Sign in'),'♙')}${link('register',tr('Créer un compte','Create account'),'＋')}`)+link('favorites',tr('Mes favoris','My favorites'),'☆')+link('like',tr('J’aime TransPrix','Like TransPrix'),'♡')+
 section(tr('Contribuer','Contribute'))+link('suggest',tr('Signaler un trajet manquant','Report a missing route'),'🧾')+link('trips',tr('Calculer puis proposer un tarif','Calculate then suggest a fare'),'💶')+link('place/new',tr('Proposer un lieu','Suggest a place'),'📍')+link('donate',tr('Soutenir le projet','Support the project'),'🤝')+
 section(tr('Explorer les villes','Explore cities'))+`<button class="spa-menu-link spa-menu-city-button" type="button" data-menu-level="cities"><span class="menu-link-icon" aria-hidden="true">🏙</span><span class="menu-link-label">${tr('Choisir une ville','Choose a city')}</span><span class="menu-link-arrow">›</span></button>`+
 section(tr('Informations et aide','Information and help'))+link('about',tr('À propos de TransPrix','About TransPrix'),'🇨🇲')+link('contact',tr('Contact et assistance','Contact and support'),'✉')+link('guide',tr('Guide d’utilisation','User guide'),'▤')+link('legal',tr('Mentions légales et conditions','Legal notice and terms'),'⚖')+
 `<div class="spa-menu-footer"><a href="../index.html" data-tp-version="classic">${tr('Ouvrir le site classique','Open classic site')} ↗</a><small>${tr('TransPrix Cameroun','TransPrix Cameroon')} · SHL_Tech · ${tr('Cache','Cache')} <b data-cache-version>${esc(activeCacheVersion)}</b></small></div>`+stats;
 updateStats();paintCacheVersion();
}
menuButton.addEventListener('click',()=>{if(!menu.hidden){closeMenu();return;}drawMenu();menu.hidden=false;shade.hidden=false;setMenuBackgroundInert(true);menu.scrollTop=0;menuButton.setAttribute('aria-expanded','true');document.getElementById('closeMainMenu').focus();});
document.getElementById('closeMainMenu').addEventListener('click',()=>closeMenu());shade.addEventListener('click',()=>closeMenu());
menu.addEventListener('click',e=>{const level=e.target.closest('[data-menu-level]');if(level){drawMenu(level.dataset.menuLevel);menu.scrollTop=0;document.getElementById('menuLinks').querySelector('button,a')?.focus();return;}const a=e.target.closest('a');if(a){closeMenu(false);if(a.hash===location.hash)render();}});
document.addEventListener('keydown',e=>{
 if(menu.hidden)return;
 if(e.key==='Escape'){e.preventDefault();closeMenu();return;}
 if(e.key!=='Tab')return;
 const items=[...menu.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>el.getClientRects().length&&!el.closest('[hidden]'));
 if(!items.length){e.preventDefault();return;}
 const first=items[0],last=items[items.length-1],active=document.activeElement;
 if(e.shiftKey&&(active===first||!menu.contains(active))){e.preventDefault();last.focus();}
 else if(!e.shiftKey&&(active===last||!menu.contains(active))){e.preventDefault();first.focus();}
});
window.addEventListener('hashchange',()=>{if(!menu.hidden)closeMenu(false);});

// Préférence locale de thème : indépendante de la langue et des données du trajet.
// Le guide reste flottant sur l’accueil et s’efface lorsque l’utilisateur s’arrête.
document.getElementById("spaGuideLight")?.remove();
function showHomeGuide(){
 const button=document.getElementById("homeGuideLight");if(!button)return;
 clearTimeout(homeGuideIdleTimer);button.classList.remove("is-idle");
 homeGuideIdleTimer=setTimeout(()=>{if(button.isConnected&&document.activeElement!==button&&!button.matches(":hover"))button.classList.add("is-idle");},1450);
}
function setupHomeGuide(){
 const button=document.getElementById("homeGuideLight");if(!button)return;
 button.classList.remove("is-idle");showHomeGuide();
 if(homeGuideActivityReady)return;homeGuideActivityReady=true;
 ["scroll","wheel","touchmove"].forEach(type=>document.addEventListener(type,showHomeGuide,{passive:true}));
 document.addEventListener("keydown",event=>{if(["PageDown","PageUp","ArrowDown","ArrowUp","Home","End"," "].includes(event.key))showHomeGuide();});
 document.addEventListener("focusin",event=>{if(event.target?.id==="homeGuideLight")showHomeGuide();});
 document.addEventListener("focusout",event=>{if(event.target?.id==="homeGuideLight")showHomeGuide();});
}
view.addEventListener("click",async event=>{
 const trigger=event.target.closest("#homeGuideLight");if(!trigger)return;
 const dialog=document.createElement("dialog");dialog.className="spa-guide-dialog";
 dialog.setAttribute("aria-label",tr("Guide d’utilisation","User guide"));
 const close=document.createElement("button");close.type="button";close.className="btn secondary guide-close";close.textContent=tr("Fermer le guide","Close guide");
 const content=document.createElement("div");dialog.append(close,content);document.body.append(dialog);
 const {renderHelp}=await getHelpModule();if(!dialog.isConnected||!trigger.isConnected)return;renderHelp(content,"guide",{fr:language()==="fr",esc});
 if(typeof dialog.showModal!=="function"){dialog.remove();location.hash="/guide";return;}
 close.addEventListener("click",()=>dialog.close());
 dialog.addEventListener("click",e=>{if(e.target===dialog||e.target.closest('a[href^="#/"]'))dialog.close();});
 dialog.addEventListener("close",()=>{dialog.remove();if(trigger.isConnected)trigger.focus();},{once:true});
 dialog.showModal();
});
// Le bouton de thème précède toujours le sélecteur de langue.
let themeButton=document.getElementById("themeToggle");
const languageToggle=document.getElementById("languageToggle");
if(languageToggle){
 if(!themeButton){themeButton=document.createElement("button");themeButton.id="themeToggle";themeButton.type="button";themeButton.className="theme-toggle";}
 languageToggle.before(themeButton);
}
function applyTheme(dark){
 document.documentElement.classList.toggle("theme-dark",dark);
 if(themeButton){themeButton.innerHTML=dark?'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/></svg>';themeButton.setAttribute("aria-pressed",String(dark));themeButton.setAttribute("aria-label",dark?tr("Activer le mode clair","Use light mode"):tr("Activer le mode sombre","Use dark mode"));}
}
let darkTheme=uiStorage.getItem("transprix_spa_theme")==="dark";
applyTheme(darkTheme);
themeButton?.addEventListener("click",()=>{darkTheme=!darkTheme;applyTheme(darkTheme);uiStorage.setItem("transprix_spa_theme",darkTheme?"dark":"light");});


(function(root){
 const en=()=>{try{return localStorage.getItem('transprix_langue')==='en'}catch(_){return document.documentElement.lang==='en'}};
 const t=(fr,eng)=>en()?eng:fr;
 const isSpa=root.pathname+'app/index.html'===location.pathname;
 const safe=()=>{try{return !document.querySelector('dialog[open], form:focus-within, form input:not([type=hidden]), form textarea, form select, input:focus, textarea:focus, select:focus, [contenteditable="true"]:focus')}catch(_){return false}};
 const save=()=>{try{if(isSpa){localStorage.setItem('transprix_pwa_preferred_version','spa')}else{localStorage.setItem('transprix_pwa_preferred_version','classic');localStorage.setItem('transprix_classic_last_url',location.pathname.slice(root.pathname.length)+location.search+location.hash)}}catch(_){}};
 save();window.addEventListener('hashchange',save);window.addEventListener('pageshow',save);
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;try{const u=new URL(a.href,location.href);if(u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;const rel=u.pathname.slice(root.pathname.length);if(rel==='app/index.html'||rel==='app/'){localStorage.setItem('transprix_pwa_preferred_version','spa')}else if(rel==='index.html'||rel===''){localStorage.setItem('transprix_pwa_preferred_version','classic');localStorage.setItem('transprix_classic_last_url',rel+u.search+u.hash)}}catch(_){}},true);
 if(!('serviceWorker' in navigator))return;
 const appScope=new URL('./',location.href),appWorkerUrl=new URL('sw.js',appScope).href;
 let reg=null,busy=false,last=0,notice=null,changed=false,activateOnControllerChange=false;
 let had=!!navigator.serviceWorker.controller&&navigator.serviceWorker.controller.scriptURL===appWorkerUrl;
 function notifyActive(){
  if(notice||!document.body)return;
  notice=document.createElement('section');notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');
  notice.style.cssText='position:fixed;z-index:2147483000;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:min(320px,calc(100vw - 28px));box-sizing:border-box;padding:10px 12px;border:1px solid #d8e4ef;border-radius:13px;background:#fff;color:#24445f;box-shadow:0 10px 30px rgba(16,45,80,.22);font:12px/1.4 system-ui,sans-serif;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px 9px;align-items:center';
  const copy=document.createElement('div');copy.style.cssText='min-width:0;grid-column:1/-1';
  const title=document.createElement('strong');title.textContent=t('Nouvelle mise à jour','New update');title.style.cssText='display:block;margin-bottom:3px;font-size:13px;color:#173e69';
  const msg=document.createElement('span');msg.textContent=t('La nouvelle version est prête. Actualisez quand cela vous convient.','The new version is ready. Refresh when convenient.');copy.append(title,msg);
  const apply=document.createElement('button');apply.type='button';apply.textContent=t('Actualiser','Refresh');apply.style.cssText='width:auto;min-width:84px;margin:0;padding:8px 10px;border:0;border-radius:8px;background:#1769b2;color:#fff;font-size:12px;font-weight:700;cursor:pointer';apply.onclick=()=>location.reload();
  const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label',t('Fermer','Close'));close.style.cssText='width:28px;height:28px;margin:0;padding:0;border:0;border-radius:50%;background:#eef3f7;color:#52697e;font-size:20px;line-height:1;cursor:pointer';close.onclick=()=>{notice.remove();notice=null};
  notice.append(copy,apply,close);document.body.appendChild(notice);
 }
 function notifyWaiting(worker){
  if(notice||!document.body||!worker)return;
  notice=document.createElement('section');notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');
  notice.style.cssText='position:fixed;z-index:2147483000;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:min(320px,calc(100vw - 28px));box-sizing:border-box;padding:10px 12px;border:1px solid #d8e4ef;border-radius:13px;background:#fff;color:#24445f;box-shadow:0 10px 30px rgba(16,45,80,.22);font:12px/1.4 system-ui,sans-serif;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px 9px;align-items:center';
  const copy=document.createElement('div');copy.style.cssText='min-width:0;grid-column:1/-1';
  const title=document.createElement('strong');title.textContent=t('Nouvelle mise à jour','New update');title.style.cssText='display:block;margin-bottom:3px;font-size:13px;color:#173e69';
  const msg=document.createElement('span');msg.textContent=t('Une nouvelle version de la SPA est prête. Actualisez lorsque vos saisies sont terminées.','A new SPA version is ready. Refresh after finishing your entries.');copy.append(title,msg);
  const apply=document.createElement('button');apply.type='button';apply.textContent=t('Actualiser','Refresh');apply.style.cssText='width:auto;min-width:84px;margin:0;padding:8px 10px;border:0;border-radius:8px;background:#1769b2;color:#fff;font-size:12px;font-weight:700;cursor:pointer';apply.onclick=()=>{activateOnControllerChange=true;apply.disabled=true;worker.postMessage({type:'TRANSPRIX_ACTIVATE_UPDATE'});};
  const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label',t('Fermer','Close'));close.style.cssText='width:28px;height:28px;margin:0;padding:0;border:0;border-radius:50%;background:#eef3f7;color:#52697e;font-size:20px;line-height:1;cursor:pointer';close.onclick=()=>{notice.remove();notice=null};
  notice.append(copy,apply,close);document.body.appendChild(notice);
 }
 function watchUpdates(registration){const show=()=>{if(registration.waiting&&navigator.serviceWorker.controller)notifyWaiting(registration.waiting)};show();registration.addEventListener('updatefound',()=>{const installing=registration.installing;if(!installing)return;installing.addEventListener('statechange',()=>{if(installing.state==='installed'&&navigator.serviceWorker.controller)show()})})}
 async function check(force=false){
  if(navigator.onLine===false)return;
  if(!reg||busy||(!force&&Date.now()-last<60000))return;
  last=Date.now();busy=true;try{await reg.update()}catch(_){}finally{busy=false}
 }
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  const isAppController=navigator.serviceWorker.controller?.scriptURL===appWorkerUrl;
  if(had&&isAppController){changed=true;if(activateOnControllerChange){save();location.reload();return;}notifyActive();}
  had=isAppController;
  if(isAppController)requestCacheVersion();
 });
  // La SPA n'enregistre que son propre worker ; le site classique gère le sien lors de sa visite.
 navigator.serviceWorker.register(appWorkerUrl,{scope:appScope.pathname,updateViaCache:'none'}).then(r=>{reg=r;appWorkerRegistration=r;requestCacheVersion();watchUpdates(r);check(true)}).catch(()=>{});
 window.addEventListener('online',()=>check(true));window.addEventListener('focus',()=>check());window.addEventListener('pageshow',()=>check());document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
 // Geste réservé au haut de page, hors cartes, champs et zones défilantes.
 let start=null;document.addEventListener('touchstart',e=>{const el=e.target;if(e.touches.length!==1||window.scrollY>0||!safe()||el.closest('input,textarea,select,button,a,form,dialog,.leaflet-container,[data-no-refresh],.map, [role="dialog"]')){start=null;return}let p=el;while(p&&p!==document.body){if(p.scrollHeight>p.clientHeight+2&&/(auto|scroll)/.test(getComputedStyle(p).overflowY)){start=null;return}p=p.parentElement}start={x:e.touches[0].clientX,y:e.touches[0].clientY}}, {passive:true});
 document.addEventListener('touchend',async e=>{if(!start||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;start=null;if(dy<110||Math.abs(dx)>dy*.45||window.scrollY>0||!safe())return;await check(true);if(changed&&safe()){save();location.reload()}}, {passive:true});
 document.addEventListener('touchcancel',()=>{start=null},{passive:true});
})(new URL('../',location.href));
