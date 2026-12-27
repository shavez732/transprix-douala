import {accountAction, watchAccount, startAccount, watchStats} from "./account.js";
import {renderLegal} from "./legal.js";
import {renderHelp} from "./help.js";
import {renderSuggestion,renderPlaceProposal,renderFareProposal} from "./contributions.js";
import {calculate} from "./engine.js";
import {CITY_DEFS,loadCity,loadAllCities,loadAvailableCities,cityDef} from "./data.js";
import {setLanguage,language,t,translateMessage} from "./i18n.js";
import {showMap,focusPlace,clearMap,resetMap} from "./map.js";

// Préférences de l’interface : repli en mémoire si le stockage est bloqué.
// Ce stockage de secours ne remplace pas celui de l’authentification.
const uiMemory=new Map();
const uiStorage={
 getItem(key){try{const value=localStorage.getItem(key);if(value!==null){uiMemory.set(key,value);return value;}}catch{}return uiMemory.get(key)??null;},
 setItem(key,value){value=String(value);uiMemory.set(key,value);try{localStorage.setItem(key,value);}catch{}}
};

const view=document.getElementById("view");
const search=document.getElementById("globalSearch");
const clearSearch=document.getElementById("clearSearch");
let currentCityId=uiStorage.getItem("transprix_ville_active_v1")||"douala";
let cityRenderSequence=0;
let pendingMapPlace=null;
let currentRoute="home",allLoaded=false,allPlaces=[],visiblePlaces=[],mapPlaces=[],mapCityId=currentCityId,searchSequence=0;
let selectedDeparture=null,selectedArrival=null;
let lang=uiStorage.getItem("transprix_langue")||"fr";
setLanguage(lang);
function syncLanguageChrome(){
 const fr=language()==="fr",tr=(a,b)=>fr?a:b;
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
 document.querySelector(".tp-version-link").textContent=tr("Site classique","Classic site");
 document.querySelector(".bottom-nav").setAttribute("aria-label",tr("Navigation principale","Main navigation"));
 document.getElementById("openMainMenu").setAttribute("aria-label",tr("Ouvrir le menu principal","Open main menu"));
 document.getElementById("closeMainMenu").setAttribute("aria-label",tr("Fermer le menu","Close menu"));
}
syncLanguageChrome();

const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const countLabel=n=>`${n.toLocaleString(language()==="fr"?"fr-FR":"en-US")} ${t("places")}`;
let tripState={}, compareReturn=false;
// Brouillon de trajet limité à cet onglet ; aucun compte ni résultat tarifaire stocké.
const tripDraftKey="transprix_spa_trip_draft_v1";
function saveTripDraft(city,depart,arrivee,round,calculated=false){
 restoreTripResults=false;
 if(!CITY_DEFS.some(c=>c.id===city))return;
 try{sessionStorage.setItem(tripDraftKey,JSON.stringify({city,depart:String(depart||""),arrivee:String(arrivee||""),round:!!round,calculated:!!calculated}));}catch{}
}
try{
 const d=JSON.parse(sessionStorage.getItem(tripDraftKey)||"null");
 if(d&&CITY_DEFS.some(c=>c.id===d.city)&&typeof d.depart==="string"&&typeof d.arrivee==="string"){
  currentCityId=d.city;tripState={depart:d.depart,arrivee:d.arrivee};compareReturn=d.round===true;
 }
}catch{}
let restoreTripResults=false;
try{const d=JSON.parse(sessionStorage.getItem(tripDraftKey)||"null");restoreTripResults=!!(d&&d.calculated===true&&CITY_DEFS.some(c=>c.id===d.city)&&typeof d.depart==="string"&&typeof d.arrivee==="string");}catch{}
let account=null, accountKnown=false;
function accountRequest(operation,values={}){return accountAction(operation,values);}
let liveStats={visits:null,online:null,likes:null,liked:false};
function updateStats(){
 const fmt=n=>n==null?'—':Number(n).toLocaleString(language()==='fr'?'fr-FR':'en-US');
 document.querySelectorAll('[data-live-stat]').forEach(el=>{el.textContent=fmt(liveStats[el.dataset.liveStat]);});
 const b=document.getElementById('toggleLike');if(b&&liveStats.likes!==null){b.setAttribute('aria-pressed',String(liveStats.liked));b.textContent=liveStats.liked?(language()==='fr'?'♥ Retirer mon J’aime':'♥ Unlike'):(language()==='fr'?'♡ J’aime TransPrix':'♡ Like TransPrix');}
}
watchStats(s=>{liveStats=s;updateStats();});
startAccount().catch(()=>{});
watchAccount(value=>{account=value;accountKnown=true;if(["profile","dashboard","register"].includes(route()))renderProfile();if(route()==="like")renderLike();});
function route(){const h=location.hash.replace(/^#\/?/,"").split("/");return h[0]||"home";}
function setActiveNav(r){document.querySelectorAll(".nav-item").forEach(a=>a.classList.toggle("active",a.dataset.route===r));}
function headerSearch(q){search.value=q||"";clearSearch.classList.toggle("visible",!!q);}
function pageTitle(title,sub){return `<div class="page-title"><h1>${title}</h1><p>${sub}</p></div>`;}
let activeCacheVersion="—";
function paintCacheVersion(){document.querySelectorAll('[data-cache-version]').forEach(el=>{el.textContent=activeCacheVersion;});}
function requestCacheVersion(){
 if(!('serviceWorker' in navigator)||!('MessageChannel' in window))return;
 navigator.serviceWorker.ready.then(reg=>{
  const worker=navigator.serviceWorker.controller||reg.active;if(!worker)return;
  const channel=new MessageChannel();let settled=false;
  const timer=setTimeout(()=>{if(!settled)channel.port1.close();},1800);
  channel.port1.onmessage=e=>{if(e.data?.type!=='TRANSPRIX_VERSION'||!/^v\d+$/.test(e.data.version||''))return;settled=true;clearTimeout(timer);activeCacheVersion=e.data.version;paintCacheVersion();channel.port1.close();};
  worker.postMessage({type:'TRANSPRIX_GET_VERSION'},[channel.port2]);
 }).catch(()=>{});
}
requestCacheVersion();
function footer(){const fr=language()==="fr";return `<footer class="app-footer"><div class="app-footer-brand"><strong>TransPrix <span>Cameroun</span></strong><small>${fr?'Mobilité urbaine · Informations et estimations':'Urban mobility · Information and estimates'}</small></div><nav aria-label="${fr?'Informations':'Information'}"><a href="#/about">${fr?'À propos':'About'}</a><a href="#/contact">${fr?'Contact':'Contact'}</a><a href="#/legal/notice">${fr?'Mentions légales':'Legal notice'}</a><a href="#/legal/privacy">${fr?'Confidentialité':'Privacy'}</a></nav><div class="app-footer-meta"><span>© ${new Date().getFullYear()} TransPrix Cameroun · ${fr?'Tous droits réservés':'All rights reserved'}</span><span>${fr?'Version du cache':'Cache version'} <b data-cache-version>${esc(activeCacheVersion)}</b></span></div></footer>`;}
function renderAbout(){
 const fr=language()==="fr",tr=(a,b)=>fr?a:b;
 view.innerHTML=`<div class="page-title"><h1>${tr('À propos de TransPrix','About TransPrix')}</h1><p>${tr('Une plateforme camerounaise dédiée à l’information sur la mobilité urbaine.','A Cameroonian platform dedicated to urban mobility information.')}</p></div><section class="panel about-brand-panel"><div class="about-brand-mark"><img src="../images/logo-transprix.png" alt="TransPrix" onerror="this.style.display='none'"><div><strong>TransPrix</strong><span>Cameroun</span></div></div><p>${tr('TransPrix aide les usagers à explorer les villes, retrouver des lieux et préparer leurs déplacements en consultant les informations et estimations disponibles. Le projet évolue progressivement pour mieux servir les mobilités urbaines au Cameroun.','TransPrix helps people explore cities, find places and plan journeys using available information and estimates. The project is evolving to better serve urban mobility in Cameroon.')}</p><div class="about-values"><span>🇨🇲 ${tr('Ancrage camerounais','Rooted in Cameroon')}</span><span>📍 ${tr('Villes et lieux','Cities and places')}</span><span>↗ ${tr('Mobilité urbaine','Urban mobility')}</span></div></section><section class="panel about-info-panel"><h2>${tr('Informations sur l’application','Application information')}</h2><dl><div><dt>${tr('Plateforme','Platform')}</dt><dd>TransPrix Cameroun</dd></div><div><dt>${tr('Développement','Development')}</dt><dd>SHL_Tech</dd></div><div><dt>${tr('Interface','Interface')}</dt><dd>${tr('Nouvelle expérience SPA','New SPA experience')}</dd></div><div><dt>${tr('Version du cache actif','Active cache version')}</dt><dd><strong data-cache-version>${esc(activeCacheVersion)}</strong></dd></div></dl><p class="muted small">${tr('La version du cache identifie les ressources techniques actuellement utilisées par cette installation. Elle peut évoluer lors des mises à jour et ne représente pas un numéro de version commerciale.','The cache version identifies the technical resources currently used by this installation. It can change during updates and is not a commercial app version.')}</p></section><section class="panel about-links-panel"><h2>${tr('Repères et informations utiles','Useful information')}</h2><div class="info-links"><a href="#/guide">${tr('Guide d’utilisation','User guide')} <span>›</span></a><a href="#/contact">${tr('Contacter l’équipe','Contact the team')} <span>›</span></a><a href="#/legal/notice">${tr('Mentions légales','Legal notice')} <span>›</span></a><a href="#/legal/terms">${tr('Conditions d’utilisation','Terms of use')} <span>›</span></a><a href="#/legal/privacy">${tr('Confidentialité','Privacy')} <span>›</span></a><a href="../index.html" data-tp-version="classic">${tr('Retrouver le site classique','Open the classic site')} <span>↗</span></a></div></section>${footer()}`;
 paintCacheVersion();
}
function cityCard(c){return `<button class="city-card" data-city="${c.id}"><div class="city-photo"><img src="../images/${c.image}" alt="" onerror="this.outerHTML='<span>${c.emoji}</span>'"></div><div class="city-info"><strong>${c.name}</strong><small>${t("open_city")||"Explorer la ville"} →</small></div></button>`;}
function quickCard(icon,title,sub,href){return `<a class="quick-card" href="#/${href}"><span class="quick-icon">${icon}</span><strong>${title}</strong><small>${sub}</small></a>`;}
async function renderHome(){
 view.innerHTML=`<section class="hero"><div class="hero-copy"><p class="eyebrow">${t("eyebrow")}</p><span class="app-experience-tag"><span aria-hidden="true">✦</span> ${language()==="fr"?"Nouvelle expérience TransPrix":"The new TransPrix experience"}</span><h1>${t("hero_title")}</h1><p>${t("hero_text")}</p></div><div class="hero-visual"><svg viewBox="0 0 260 190" fill="none" aria-hidden="true"><path d="M25 145C67 95 90 165 137 103S206 78 235 35" stroke="white" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 11"/><circle cx="25" cy="145" r="10" fill="#fff"/><circle cx="235" cy="35" r="10" fill="#f4a340"/><path d="M108 42c0-15 12-27 27-27s27 12 27 27c0 20-27 48-27 48s-27-28-27-48Z" fill="#fff" fill-opacity=".95"/><circle cx="135" cy="42" r="8" fill="#0e6ba8"/></svg><span class="pin">✦</span></div></section>
 <section class="panel" id="homeTrip"><h2>${t("trip_title")}</h2><form id="homeTripForm" class="trip-form">
 <div class="form-group"><label for="homeCity">${t("city")}</label><select id="homeCity" class="field">${CITY_DEFS.map(c=>`<option value="${c.id}" ${c.id===currentCityId?"selected":""}>${c.name}</option>`).join("")}</select></div>
 <div class="form-group"><label for="homeDepart">${t("departure")}</label><input id="homeDepart" class="field" list="homePlaces" required value="${esc(tripState.depart||"")}" autocomplete="off"></div>
 <div class="form-group"><label for="homeArrival">${t("arrival")}</label><input id="homeArrival" class="field" list="homePlaces" required value="${esc(tripState.arrivee||"")}" autocomplete="off"></div>
 <datalist id="homePlaces"></datalist><button class="btn" type="submit">${t("prepare")}</button></form></section>
 <div class="section-head"><div><h2>${t("quick_title")}</h2><p>${t("quick_sub")}</p></div></div>
 <div class="quick-grid home-shortcuts">${quickCard("↗",t("q_trip"),t("q_trip_sub"),"trips")}${quickCard("▦",t("q_city"),t("q_city_sub"),"cities")}${quickCard("⌖",t("q_map"),t("q_map_sub"),"map")}${quickCard("◎",t("nav_profile"),t("profile_guest"),"profile")}</div>
 <div class="section-head"><div><h2>${t("featured")}</h2><p>${t("featured_sub")}</p></div><a class="text-link" href="#/cities">${t("see_all")} →</a></div>
 <div class="city-carousel-controls"><button class="btn secondary" id="cityPrev" aria-label="${language()==="fr"?"Précédent":"Previous"}">‹</button><button class="btn secondary" id="cityNext" aria-label="${language()==="fr"?"Suivant":"Next"}">›</button></div><div class="city-grid city-carousel" id="homeCityCarousel">${CITY_DEFS.map(cityCard).join("")}</div>
 <section class="panel live-stats" aria-label="${language()==="fr"?"Activité TransPrix":"TransPrix activity"}"><span>👁 ${language()==="fr"?"Visites totales":"Total visits"} : <strong data-live-stat="visits">—</strong></span><span>● ${language()==="fr"?"En ligne":"Online"} : <strong data-live-stat="online">—</strong></span><a href="#/like">♡ ${language()==="fr"?"J’aime":"Likes"} : <strong data-live-stat="likes">—</strong></a></section>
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
 const carousel=document.getElementById("homeCityCarousel");
 const prev=document.getElementById("cityPrev"),next=document.getElementById("cityNext");
 const move=dir=>carousel.scrollBy({left:dir*(carousel.firstElementChild?.getBoundingClientRect().width+12||180),behavior:"smooth"});
 prev.onclick=()=>move(-1);next.onclick=()=>move(1);
 const sync=()=>{prev.disabled=carousel.scrollLeft<=1;next.disabled=carousel.scrollLeft+carousel.clientWidth>=carousel.scrollWidth-1;};
 carousel.addEventListener("scroll",sync,{passive:true});requestAnimationFrame(sync);
 updateStats();
 const city=document.getElementById("homeCity"), form=document.getElementById("homeTripForm");
 async function options(){const id=city.value;document.getElementById("homePlaces").innerHTML="";try{const d=await loadCity(cityDef(id));if(!form.isConnected||city.value!==id)return;document.getElementById("homePlaces").innerHTML=d.places.map(p=>`<option value="${esc(p.name)}"></option>`).join("");}catch(e){console.warn(e);}}
 const hd=document.getElementById("homeDepart"),ha=document.getElementById("homeArrival");
 const saveHome=()=>{currentCityId=city.value;tripState={depart:hd.value,arrivee:ha.value};saveTripDraft(city.value,hd.value,ha.value,compareReturn);};
 hd.oninput=ha.oninput=saveHome;
 city.onchange=()=>{hd.value="";ha.value="";saveHome();options();};options();
 form.onsubmit=e=>{e.preventDefault();currentCityId=city.value;uiStorage.setItem("transprix_ville_active_v1",currentCityId);tripState={depart:document.getElementById("homeDepart").value.trim(),arrivee:document.getElementById("homeArrival").value.trim()};saveTripDraft(city.value,tripState.depart,tripState.arrivee,compareReturn);location.hash="#/trips";};
}
async function renderCities(){
 const fr=language()==="fr";
 view.innerHTML=pageTitle(t("cities_title"),t("cities_sub"))+`<section class="panel city-directory-map" aria-labelledby="cityMapTitle"><div class="city-directory-map-copy"><h2 id="cityMapTitle">${fr?"Les régions du Cameroun":"Regions of Cameroon"}</h2><p>${fr?"Un aperçu géographique pour situer les villes couvertes par TransPrix.":"A geographic overview to locate the cities covered by TransPrix."}</p></div><img src="../cameroon-regions.png" alt="${fr?"Carte des régions du Cameroun":"Map of the regions of Cameroon"}" width="1024" height="1536" decoding="async" fetchpriority="low"></section><div class="city-list">${CITY_DEFS.map(c=>`<button class="city-row" data-city="${c.id}"><span class="city-row-photo"><img src="../images/${c.image}" alt="${fr?`Vue de ${c.name}`:`View of ${c.name}`}" width="96" height="64" loading="lazy" decoding="async" onerror="this.outerHTML='<span class=city-emoji>${c.emoji}</span>'"></span><span class="city-row-copy"><strong>${c.name}</strong><small>${t("loading")}</small></span><span class="arrow">›</span></button>`).join("")}</div><section class="panel city-directory-help"><h2>${fr?"Besoin d’aide pour découvrir TransPrix ?":"Need help exploring TransPrix?"}</h2><p>${fr?"Consultez le guide d’utilisation et ses explications détaillées.":"Read the user guide for detailed explanations."}</p><a class="btn secondary" href="#/guide">${fr?"Ouvrir le guide d’utilisation":"Open the user guide"} →</a></section>${footer()}`;
 const rows=[...view.querySelectorAll("[data-city]")];
 await Promise.all(rows.map(async row=>{try{const d=await loadCity(cityDef(row.dataset.city));row.querySelector("small").textContent=countLabel(d.places.length);}catch(e){row.querySelector("small").textContent=t("error");}}));
}
async function renderCity(id,q=""){
 const sequence=++cityRenderSequence;
 currentCityId=id;uiStorage.setItem("transprix_ville_active_v1",id);
 const def=cityDef(id);view.innerHTML=pageTitle(def.name,t("loading"))+`<div class="toolbar"><button class="btn secondary" id="backCities">← ${t("back")}</button><input class="field" id="placeFilter" type="search" placeholder="${t("map_search")}" value="${esc(q)}"></div><nav class="city-explorer-nav" aria-label="${language()==="fr"?"Navigation dans les catégories":"Category navigation"}"><div id="cityBreadcrumbs" class="city-breadcrumbs"></div><div class="city-history-controls"><button class="btn secondary" id="cityHistoryBack" type="button" disabled aria-label="${language()==="fr"?"Étape précédente":"Previous step"}">←</button><button class="btn secondary" id="cityHistoryForward" type="button" disabled aria-label="${language()==="fr"?"Étape suivante":"Next step"}">→</button></div></nav><div id="cityCount" class="muted small"></div><div id="categoryTiles" class="category-tiles" aria-label="${t("category")}"></div><div class="city-filter-panel"><label for="categoryFilter">${t("category")}</label><select id="categoryFilter" class="field"><option value="">${language()==="fr"?"Toutes les catégories":"All categories"}</option></select><label for="subFilter">${language()==="fr"?"Sous-catégorie":"Subcategory"}</label><select id="subFilter" class="field"></select></div><div id="places" class="place-list"></div><div id="placePages" class="place-actions"></div>`;
 document.getElementById("backCities").onclick=()=>location.hash="#/cities";

 if(location.hash.split("/")[3]){
  const name=decodeURIComponent(location.hash.split("/").slice(3).join("/"));
  const d=await loadCity(def); if(sequence!==cityRenderSequence||route()!=="city"||location.hash.split("/")[2]!==id)return; const p=d.places.find(x=>x.name===name);
  if(!p){view.innerHTML=`<div class="empty">${t("no_results")}</div>`;return;}
  renderPlace(p);return;
 }
 const d=await loadCity(def);if(sequence!==cityRenderSequence||route()!=="city"||!document.getElementById("cityCount")||!document.getElementById("placeFilter"))return;visiblePlaces=d.places;document.getElementById("cityCount").textContent=countLabel(d.places.length);
 const input=document.getElementById("placeFilter");
 const cat=document.getElementById("categoryFilter");
 for(const c of [...new Set(d.places.map(p=>p.category).filter(Boolean))].sort()){const o=document.createElement("option");o.value=c;o.textContent=c;cat.appendChild(o);}
 const tiles=document.getElementById("categoryTiles");
 const categories=[...new Set(d.places.map(p=>p.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
 const icons=[[/transport|gare|station|route/i,"🚉"],[/santé|sante|hôpital|hopital|pharm/i,"✚"],[/éduc|educ|école|ecole|univers/i,"🎓"],[/commerce|magasin|marché|marche|boutique/i,"🛍"],[/restaur|hotel|hôtel|alimentation/i,"🍽"],[/administr|service|public/i,"🏛"],[/sport|loisir|parc/i,"⚽"],[/industrie|industri/i,"🏭"],[/relig|église|eglise|mosqu/i,"⛪"]];
 const iconFor=c=>icons.find(([re])=>re.test(c))?.[1]||"📍";
 const sub=document.getElementById("subFilter"), pages=document.getElementById("placePages");let page=0;const size=40;
 const breadcrumb=document.getElementById("cityBreadcrumbs"),historyBack=document.getElementById("cityHistoryBack"),historyForward=document.getElementById("cityHistoryForward");
 const navHistory=[];let navIndex=-1,restoringNav=false;
 const snapshot=()=>({category:cat.value,subcategory:sub.value,query:input.value,page});
 function updateBreadcrumb(){const all=language()==="fr"?"Tous les lieux":"All places";const parts=[{label:def.name,category:null,subcategory:null},{label:cat.value||all,category:cat.value||"",subcategory:""}];if(sub.value)parts.push({label:sub.value,category:cat.value,subcategory:sub.value});breadcrumb.innerHTML=parts.map((part,i)=>`${i?'<span aria-hidden="true">›</span>':''}<button type="button" data-crumb="${i}" ${i===parts.length-1?'aria-current="page"':''}>${esc(part.label)}</button>`).join("");}
 function syncHistoryButtons(){historyBack.disabled=navIndex<=0;historyForward.disabled=navIndex>=navHistory.length-1;}
 function recordNavigation(){if(restoringNav)return;const state=snapshot(),last=navHistory[navIndex];if(last&&last.category===state.category&&last.subcategory===state.subcategory&&last.query===state.query)return;navHistory.splice(navIndex+1);navHistory.push(state);navIndex=navHistory.length-1;syncHistoryButtons();}
 function restoreNavigation(state){restoringNav=true;cat.value=state.category;fillSub();sub.value=state.subcategory;input.value=state.query;page=state.page||0;drawTiles();draw();updateBreadcrumb();restoringNav=false;syncHistoryButtons();}
 function drawTiles(){tiles.innerHTML=["",...categories].map(c=>`<button type="button" class="category-tile" data-category="${esc(c)}" aria-pressed="${cat.value===c}"><span class="category-symbol" aria-hidden="true">${c?iconFor(c):"▦"}</span><strong>${esc(c|| (language()==="fr"?"Tous les lieux":"All places"))}</strong><small>${countLabel(c?d.places.filter(p=>p.category===c).length:d.places.length)}</small></button>`).join("");}
 tiles.onclick=e=>{const b=e.target.closest("[data-category]");if(!b)return;cat.value=b.dataset.category;cat.dispatchEvent(new Event("change"));};
 breadcrumb.onclick=e=>{const b=e.target.closest("[data-crumb]");if(!b)return;const index=Number(b.dataset.crumb);if(index===0){cat.value="";fillSub();sub.value="";}else if(index===1)sub.value="";page=0;drawTiles();draw();updateBreadcrumb();recordNavigation();};
 historyBack.onclick=()=>{if(navIndex>0){navIndex--;restoreNavigation(navHistory[navIndex]);}};
 historyForward.onclick=()=>{if(navIndex<navHistory.length-1){navIndex++;restoreNavigation(navHistory[navIndex]);}};
 function fillSub(){sub.replaceChildren(new Option(language()==="fr"?"Toutes les sous-catégories":"All subcategories",""));for(const x of [...new Set(d.places.filter(p=>!cat.value||p.category===cat.value).map(p=>p.subcategory).filter(Boolean))].sort())sub.add(new Option(x,x));}
 function draw(){const query=norm(input.value);const filtered=d.places.filter(p=>(!cat.value||p.category===cat.value)&&(!sub.value||p.subcategory===sub.value)&&(norm(p.name).includes(query)||norm(p.category).includes(query)||norm(p.subcategory).includes(query)));
 const count=Math.ceil(filtered.length/size);page=Math.min(page,Math.max(0,count-1));
 document.getElementById("places").innerHTML=filtered.length?filtered.slice(page*size,(page+1)*size).map(p=>placeCard(p)).join(""):`<div class="empty">${t("no_results")}</div>`;
 pages.innerHTML=count>1?`<button class="btn secondary" id="prevPlaces" ${page===0?"disabled":""}>‹</button><span>${page+1} / ${count}</span><button class="btn secondary" id="nextPlaces" ${page===count-1?"disabled":""}>›</button>`:"";
 if(count>1){document.getElementById("prevPlaces").onclick=()=>{page--;draw();};document.getElementById("nextPlaces").onclick=()=>{page++;draw();};}}
 cat.onchange=()=>{page=0;fillSub();drawTiles();draw();updateBreadcrumb();recordNavigation();};sub.onchange=()=>{page=0;draw();updateBreadcrumb();recordNavigation();};input.addEventListener("input",()=>{page=0;draw();});input.addEventListener("change",()=>recordNavigation());fillSub();drawTiles();draw();updateBreadcrumb();recordNavigation();
}
// Favoris locaux : identifiants stables, sans synchronisation de compte.
const favoriteKey="transprix_favorites_v1";
function readFavorites(){try{const a=JSON.parse(uiStorage.getItem(favoriteKey)||"[]");return Array.isArray(a)?a.filter(x=>typeof x==="string"):[];}catch{return [];}}
function toggleFavorite(id){const set=new Set(readFavorites());if(set.has(id))set.delete(id);else set.add(id);uiStorage.setItem(favoriteKey,JSON.stringify([...set]));return set.has(id);}
let favoriteQuery="",favoriteCity="";
async function renderFavorites(){
 const fr=language()==="fr",tr=(a,b)=>fr?a:b;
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
 function draw(){const q=norm(favoriteQuery);const hits=places.filter(p=>(!favoriteCity||p.cityId===favoriteCity)&&norm([p.name,p.category,p.subcategory,p.city].join(" ")).includes(q));
 document.getElementById("favoriteCount").textContent=countLabel(hits.length)+" / "+places.length;
 list.innerHTML=hits.length?hits.map(p=>`<div>${placeCard(p)}<button class="btn secondary favorite-remove" data-remove-favorite="${esc(p.id)}">${tr("Retirer des favoris","Remove favorite")}</button></div>`).join(""):`<p class="empty">${t("no_results")}</p>`;
 }
 input.oninput=()=>{favoriteQuery=input.value;draw();};city.onchange=()=>{favoriteCity=city.value;draw();};draw();
}
function renderPlace(p){
 const fr=language()==="fr", tr=(a,b)=>fr?a:b;
 const params=new URLSearchParams({mode:"update",ville:p.cityId,lieu:p.name,lat:String(p.lat),lon:String(p.lon),id:p.cityId+":"+p.name+":"+p.lat+":"+p.lon});
 view.innerHTML=pageTitle(esc(p.name),esc(p.city)+" · "+esc(p.category||t("category"))+(p.subcategory?" · "+esc(p.subcategory):""))+
 `<section class="panel"><p>Latitude : ${p.lat}<br>Longitude : ${p.lon}</p> <div class="place-actions"><button class="btn" id="placeTrip">${tr("Départ","Set as departure")}</button><button class="btn secondary" id="placeArrival">${tr("Arrivée","Set as arrival")}</button>
 <a class="btn secondary" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps?q=${p.lat},${p.lon}">Google Maps</a>
 <a class="btn secondary" target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/?mlat=${p.lat}&amp;mlon=${p.lon}#map=18/${p.lat}/${p.lon}">OpenStreetMap</a>
 <button class="btn secondary" id="placeFavorite" aria-pressed="${readFavorites().includes(p.id)}"></button>
 <button class="btn secondary" id="placeUpdate">${tr("Proposer une correction","Suggest a correction")}</button></div></section>`;
 const fav=document.getElementById("placeFavorite");
 const syncFav=()=>{const on=readFavorites().includes(p.id);fav.setAttribute("aria-pressed",String(on));fav.textContent=on?tr("★ Retirer des favoris","★ Remove favorite"):tr("☆ Ajouter aux favoris","☆ Add favorite");};syncFav();
 fav.onclick=()=>{try{toggleFavorite(p.id);syncFav();}catch{fav.textContent=tr("Enregistrement impossible","Could not save");}};
 document.getElementById("placeTrip").onclick=()=>selectPlaceForTrip(p,"depart");
 document.getElementById("placeArrival").onclick=()=>selectPlaceForTrip(p,"arrivee");
 document.getElementById("placeUpdate").onclick=()=>{renderPlaceProposal(view,{fr,city:p.cityId,cities:CITY_DEFS,esc,place:p});};
}
function placeCard(p){const fr=language()==="fr";return `<article class="place-card"><strong>${esc(p.name)}</strong><small>${esc(p.category||t("category"))}${p.subcategory?" · "+esc(p.subcategory):""}</small><p class="place-coordinates">${fr?"Latitude":"Latitude"} : ${Number(p.lat).toFixed(6)} · ${fr?"Longitude":"Longitude"} : ${Number(p.lon).toFixed(6)}</p><div class="place-actions"><button class="btn" data-trip-depart="${esc(p.id)}">${fr?"Choisir comme départ":"Set as departure"}</button><button class="btn secondary" data-trip-arrival="${esc(p.id)}">${fr?"Choisir comme arrivée":"Set as arrival"}</button><button class="btn secondary" data-fiche="${esc(p.id)}">${fr?"Fiche du lieu":"Place details"}</button><button class="btn secondary" data-show-map="${esc(p.id)}">${t("map_open")}</button><a class="btn ghost" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}&amp;travelmode=driving">${t("directions")}</a><a class="btn ghost" target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/?mlat=${p.lat}&amp;mlon=${p.lon}#map=18/${p.lat}/${p.lon}">OpenStreetMap</a></div></article>`;}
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
 if(location.hash==="#/trips")render();else location.hash="#/trips";
}
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();}
// Match words independently so punctuation and word order do not block a result.
function searchText(s){return norm(s).replace(/[^a-z0-9]+/g," ").trim();}
function searchPlaces(data,query){
 const q=searchText(query), words=q.split(/\s+/).filter(Boolean);
 if(!words.length)return [];
 return data.map((p,index)=>{
  const fields=[p.name,p.city,p.category,p.subcategory].map(searchText);
  const joined=fields.join(" ");
  if(!words.every(w=>joined.includes(w)))return null;
  const name=fields[0];
  const score=name===q?0:name.startsWith(q)?1:name.includes(q)?2:words.every(w=>name.includes(w))?3:4;
  return {p,index,score};
 }).filter(Boolean).sort((a,b)=>a.score-b.score||a.index-b.index).map(x=>x.p);
}
let failedCities=[],allPending=null;
async function ensureAll(){
 if(allLoaded)return allPlaces;
 if(allPending)return allPending;
 allPending=(async()=>{
  const {cities,failed}=await loadAvailableCities();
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
 retry.onclick=()=>{if(search.value.trim().length>=2)search.dispatchEvent(new Event("input"));else render();};
 notice.append(retry);view.insertBefore(notice,view.children[1]||null);
}
async function renderMap(){
 const def=cityDef(mapCityId);
 view.innerHTML=pageTitle(t("map_title"),t("map_sub"))+`<div class="map-layout"><aside class="panel map-sidebar"><div class="form-group"><label for="mapCity">${t("filter_city")}</label><select class="field" id="mapCity" style="width:100%">${CITY_DEFS.map(c=>`<option value="${c.id}" ${c.id===mapCityId?"selected":""}>${c.name}</option>`).join("")}</select></div><div style="margin-top:13px"><input class="field" aria-label="${t("map_search")}" id="mapFilter" style="width:100%" placeholder="${t("map_search")}"></div><div class="map-tools"><button type="button" class="btn secondary" id="mapClearFilter">${language()==="fr"?"Effacer la recherche":"Clear search"}</button><button type="button" class="btn secondary" id="mapReset">${language()==="fr"?"Recentrer la carte":"Reset map view"}</button></div><div id="mapCount" role="status" class="muted small" style="margin-top:12px"></div><div id="mapResults" class="map-results"></div><p class="map-note">${t("map_help")}</p></aside><div><div id="map"></div></div></div>${footer()}`;
 const mapCity=document.getElementById("mapCity"),filter=document.getElementById("mapFilter");
 const clearFilter=document.getElementById("mapClearFilter"),reset=document.getElementById("mapReset");
 clearFilter.onclick=()=>{filter.value="";update();filter.focus();};
 reset.onclick=()=>{resetMap(cityDef(mapCity.value).center);};
 let mapUpdateSequence=0;
 async function update(){
  const sequence=++mapUpdateSequence;
  // Retirer immédiatement les anciens résultats pendant le chargement.
  mapPlaces=[];clearMap();
  document.getElementById("mapCount").textContent=t("loading");
  document.getElementById("mapResults").innerHTML="";
  mapCityId=mapCity.value;currentCityId=mapCityId;uiStorage.setItem("transprix_ville_active_v1",mapCityId);
  let d;
  try{d=await loadCity(cityDef(mapCityId));}catch(e){
   if(sequence!==mapUpdateSequence||!mapCity.isConnected)return;
   document.getElementById("mapCount").textContent="";
   document.getElementById("mapResults").innerHTML=`<p class="empty" role="status">${t("error")}</p>`;
   return;
  }
  if(sequence!==mapUpdateSequence||!mapCity.isConnected)return;
  const q=norm(filter.value);
  const matches=d.places.filter(p=>[p.name,p.category,p.subcategory].some(v=>norm(v).includes(q)));
  // Limiter les marqueurs pour préserver la fluidité, sans masquer le plafond.
  mapPlaces=matches.slice(0,600);
  // Une fiche peut désigner un lieu au-delà du plafond des 600 marqueurs.
  const requested=pendingMapPlace;
  if(requested&&requested.cityId===mapCityId&&!q){
   const target=matches.find(p=>p.id===requested.id);
   if(target&&!mapPlaces.some(p=>p.id===target.id))mapPlaces=[...mapPlaces.slice(0,599),target];
  }
  const fr=language()==="fr", count=document.getElementById("mapCount"), list=document.getElementById("mapResults");
  count.textContent=matches.length>600?(fr?`600 lieux affichés sur ${matches.length}. Précisez la recherche.`:`Showing 600 of ${matches.length} places. Refine your search.`):countLabel(matches.length);
  if(!mapPlaces.length){list.innerHTML=`<p class="empty">${t("no_results")}</p>`;}
  else{
   list.innerHTML=`<div id="mapResultItems" class="map-results"></div><button type="button" id="mapMore" class="btn secondary">${fr?"Afficher plus":"Show more"}</button>`;
   const items=list.querySelector("#mapResultItems"),more=list.querySelector("#mapMore");let shown=0;
   const append=()=>{if(!items.isConnected)return;const end=Math.min(shown+12,mapPlaces.length);
    items.insertAdjacentHTML("beforeend",mapPlaces.slice(shown,end).map(p=>`<button type="button" class="map-result" data-map-place="${esc(p.id)}" aria-pressed="false"><strong>${esc(p.name)}</strong><small>${esc(p.subcategory||p.category||p.city)}</small></button>`).join(""));
    shown=end;more.hidden=shown>=mapPlaces.length;};
   more.onclick=append;append();
  }
  if(!window.L){document.getElementById("map").innerHTML=`<div class="empty">${t("map_error")}</div>`;return;}
  const ok=showMap("map",cityDef(mapCityId).center,mapPlaces,p=>selectPlaceFromMap(p));
  if(!ok)document.getElementById("map").innerHTML=`<div class="empty">${t("map_error")}</div>`;
  else if(requested&&requested===pendingMapPlace&&requested.cityId===mapCityId){
   const target=mapPlaces.find(p=>p.id===requested.id);
   pendingMapPlace=null;
   if(target)focusPlace(target);
  }
 }
 mapCity.onchange=()=>{pendingMapPlace=null;update();};filter.oninput=()=>{pendingMapPlace=null;update();};await update();
}
function selectPlaceFromMap(p){selectPlaceForTrip(p,"depart");}
async function renderTrips(){
 view.innerHTML=pageTitle(t("trip_title"),t("trip_sub"))+`<section class="panel"><form id="tripForm" class="trip-form"><div class="form-group"><label for="tripCity">${t("city")}</label><select id="tripCity" class="field">${CITY_DEFS.map(c=>`<option value="${c.id}" ${c.id===currentCityId?"selected":""}>${c.name}</option>`).join("")}</select></div><div class="form-group trip-place-field"><label for="tripDeparture">${t("departure")}</label><div class="trip-input-wrap"><input required id="tripDeparture" class="field" value="${esc(tripState.depart||"")}" autocomplete="off" aria-autocomplete="list" aria-controls="tripDepartureOptions" aria-expanded="false" placeholder="${language()==="fr"?"Saisissez puis choisissez un lieu…":"Type and choose a place…"}"><button class="trip-clear" id="clearDeparture" type="button" aria-label="${language()==="fr"?"Vider le départ":"Clear departure"}" title="${language()==="fr"?"Effacer":"Clear"}">×</button></div><div class="trip-options" id="tripDepartureOptions" role="listbox" hidden></div><button class="trip-fiche" id="ficheDeparture" type="button" disabled>↗ ${language()==="fr"?"Voir la fiche du départ":"View departure details"}</button></div><div class="form-group trip-place-field"><label for="tripArrival">${t("arrival")}</label><div class="trip-input-wrap"><input required id="tripArrival" class="field" value="${esc(tripState.arrivee||"")}" autocomplete="off" aria-autocomplete="list" aria-controls="tripArrivalOptions" aria-expanded="false" placeholder="${language()==="fr"?"Saisissez puis choisissez un lieu…":"Type and choose a place…"}"><button class="trip-clear" id="clearArrival" type="button" aria-label="${language()==="fr"?"Vider l’arrivée":"Clear arrival"}" title="${language()==="fr"?"Effacer":"Clear"}">×</button></div><div class="trip-options" id="tripArrivalOptions" role="listbox" hidden></div><button class="trip-fiche" id="ficheArrival" type="button" disabled>↗ ${language()==="fr"?"Voir la fiche de la destination":"View destination details"}</button></div><label class="trip-return"><input type="checkbox" id="roundTrip" ${compareReturn?"checked":""}> ${language()==="fr"?"Comparer aussi le retour":"Compare return journey too"}</label><button class="btn" id="calculateTrip" type="submit">${t("prepare")}</button></form><div class="place-actions"><button class="btn secondary" id="swapTrip" type="button">⇄ ${language()==="fr"?"Inverser":"Swap"}</button></div><div id="nativeResult" aria-live="polite"></div></section>${footer()}`;
 const city=document.getElementById("tripCity"),dep=document.getElementById("tripDeparture"),arr=document.getElementById("tripArrival"),result=document.getElementById("nativeResult"),round=document.getElementById("roundTrip"),calculateButton=document.getElementById("calculateTrip");let seq=0,cityPlaces=[];
 const calculateLabel=calculateButton.textContent;
 function setCalculating(active){calculateButton.disabled=active;calculateButton.textContent=active?(language()==="fr"?"⏳ Calcul en cours…":"⏳ Calculating…"):calculateLabel;calculateButton.setAttribute("aria-busy",String(active));result.setAttribute("aria-busy",String(active));}
 let fillSeq=0;
 const fieldConfig=[{input:dep,slot:"depart",list:document.getElementById("tripDepartureOptions"),clear:document.getElementById("clearDeparture"),fiche:document.getElementById("ficheDeparture")},{input:arr,slot:"arrivee",list:document.getElementById("tripArrivalOptions"),clear:document.getElementById("clearArrival"),fiche:document.getElementById("ficheArrival")}];
 function exactPlace(input){const q=norm(input.value);return q?cityPlaces.find(p=>norm(p.name)===q)||null:null;}
 function closeOptions(config){config.list.hidden=true;config.input.setAttribute("aria-expanded","false");}
 function refreshFiche(config){config.fiche.disabled=!exactPlace(config.input);}
 function drawOptions(config){const q=searchText(config.input.value);if(!q){closeOptions(config);return;}const hits=searchPlaces(cityPlaces,config.input.value).slice(0,9);config.list.innerHTML=hits.length?hits.map((p,i)=>`<button type="button" role="option" aria-selected="false" data-trip-option="${esc(p.id)}"><strong>${esc(p.name)}</strong><small>${esc(p.subcategory||p.category||p.city||"")}</small></button>`).join(""):`<p class="trip-no-options">${language()==="fr"?"Aucun lieu correspondant":"No matching place"}</p>`;config.list.hidden=false;config.input.setAttribute("aria-expanded","true");}
 async function fill(){
  const id=city.value,n=++fillSeq;
  currentCityId=id;uiStorage.setItem("transprix_ville_active_v1",id);cityPlaces=[];
  fieldConfig.forEach(c=>{closeOptions(c);refreshFiche(c);});
  try{
   const d=await loadCity(cityDef(id));
   if(n!==fillSeq||city.value!==id||!city.isConnected)return;
   cityPlaces=d.places;
   fieldConfig.forEach(c=>{refreshFiche(c);if(c.input.value.trim())drawOptions(c);});
  }catch(e){
   if(n!==fillSeq||city.value!==id||!city.isConnected)return;
   result.textContent=language()==="fr"?"Impossible de charger les lieux de cette ville. Réessayez en sélectionnant la ville.":"Could not load this city's places. Select the city again to retry.";
   console.error(e);
  }
 }
 function changed(){seq++;setCalculating(false);result.querySelectorAll(".native-route").forEach(h=>{const m=routeMaps.get(h);if(m){m.remove();routeMaps.delete(h);}});result.innerHTML="";result.removeAttribute("aria-busy");tripState={depart:dep.value,arrivee:arr.value};saveTripDraft(city.value,dep.value,arr.value,round.checked);fieldConfig.forEach(refreshFiche);}
 fieldConfig.forEach(config=>{
  config.input.addEventListener("input",()=>{changed();drawOptions(config);});
  config.input.addEventListener("focus",()=>{if(config.input.value.trim())drawOptions(config);});
  config.input.addEventListener("blur",()=>setTimeout(()=>{if(!config.list.contains(document.activeElement))closeOptions(config);},100));
  config.input.addEventListener("keydown",e=>{if(e.key==="Escape")closeOptions(config);});
  config.list.addEventListener("pointerdown",e=>{if(e.target.closest("[data-trip-option]"))e.preventDefault();});
  config.list.addEventListener("click",e=>{const b=e.target.closest("[data-trip-option]");if(!b)return;const p=cityPlaces.find(x=>x.id===b.dataset.tripOption);if(!p)return;config.input.value=p.name;closeOptions(config);changed();config.input.focus();});
  config.clear.onclick=()=>{config.input.value="";closeOptions(config);changed();config.input.focus();};
  config.fiche.onclick=()=>{const p=exactPlace(config.input);if(p)location.hash=`#/city/${encodeURIComponent(city.value)}/${encodeURIComponent(p.name)}`;};
 });
 city.onchange=()=>{dep.value="";arr.value="";fieldConfig.forEach(c=>closeOptions(c));changed();fill().catch(console.error);};
 round.onchange=()=>{compareReturn=round.checked;changed();};
 document.getElementById("swapTrip").onclick=()=>{const a=dep.value;dep.value=arr.value;arr.value=a;changed();fieldConfig.forEach(c=>{closeOptions(c);refreshFiche(c);});};
 fill().catch(console.error);
 document.getElementById("tripForm").onsubmit=async e=>{e.preventDefault();const n=++seq;setCalculating(true);result.querySelectorAll(".native-route").forEach(h=>{const m=routeMaps.get(h);if(m){m.remove();routeMaps.delete(h);}});tripState={depart:dep.value.trim(),arrivee:arr.value.trim()};saveTripDraft(city.value,tripState.depart,tripState.arrivee,round.checked);result.innerHTML=`<p>${t("loading")}</p>`;
 try{
 const trip={...tripState}, both=round.checked;
 const [r,back]=await Promise.all([calculate(city.value,trip.depart,trip.arrivee),both?calculate(city.value,trip.arrivee,trip.depart):Promise.resolve(null)]);
 if(n!==seq||!result.isConnected)return;
 setCalculating(false);
 // Le résultat est recalculé à la reprise, jamais réutilisé comme tarif en cache.
 saveTripDraft(city.value,trip.depart,trip.arrivee,both,true);
 restoreTripResults=true;
 const fr=language()==="fr", money=v=>v==null?(fr?"Non renseigné":"Not available"):v+" FCFA";
 const card=(label,x,flags)=>`<article class="place-card"><strong>${label}</strong>${x?`${!flags.bonanjo?`<p>🏍 ${fr?"Moto":"Bike taxi"} : ${money(x.moto)}</p>`:""}${flags.dang?`<p>🚕 Taxi : ${money(x.taxi)}</p>`:""}${x.km?`<small>${esc(x.km)} km · ${Math.round(x.dureeSecondes/60)} min</small>`:""}${x.cheminTexte?`<p class="muted small">${esc(x.cheminTexte)}</p>`:""}`:`<p>${fr?"Indisponible":"Unavailable"}</p>`}</article>`;
 const sourceChip=(name,available,detail="")=>`<span class="trip-source ${available?"is-ready":"is-missing"}"><i aria-hidden="true">${available?"✓":"–"}</i><span><strong>${name}</strong>${detail?`<small>${detail}</small>`:""}</span></span>`;
 const section=(data,from,to,label)=>{
  const officialDetail=data.off?(data.csvStatus==="cache"?(fr?"Données enregistrées":"Cached data"):(fr?"Données actualisées":"Updated data")):(data.csvStatus==="unavailable"?(fr?"Source tarifaire inaccessible":"Fare source unavailable"):(fr?"Aucun tarif pour cette liaison":"No fare for this route"));
  return `<section class="trip-direction"><h2>${label}</h2><p class="trip-direction-line">${esc(from)} <span aria-hidden="true">→</span> ${esc(to)}</p><div class="trip-source-list">${sourceChip(fr?"Tarif officiel":"Official fare",!!data.off,officialDetail)}${sourceChip("OSRM",!!data.osrm,data.osrm?(fr?"Itinéraire calculé":"Route calculated"): (fr?"Estimation indisponible":"Estimate unavailable"))}${sourceChip("Valhalla",!!data.valhalla,data.valhalla?(fr?"Itinéraire calculé":"Route calculated"):(fr?"Estimation indisponible":"Estimate unavailable"))}</div><div class="place-list">${card(fr?"Tarif officiel":"Official fare",data.off,data)}${card("OSRM · "+(fr?"Estimation":"Estimate"),data.osrm,data)}${card("Valhalla · "+(fr?"Estimation":"Estimate"),data.valhalla,data)}</div>${data.bonanjo?`<p class="notice">${fr?"Bonanjo : moto non desservie.":"Bonanjo: bike taxi not served."}</p>`:""}<div class="native-route"></div></section>`;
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
 document.getElementById("shareFare").onclick=async()=>{const describe=(data,from,to)=>`${from} → ${to}\n`+[[fr?"Officiel":"Official",data.off],["OSRM",data.osrm],["Valhalla",data.valhalla]].map(([name,x])=>`${name}: ${x?[!data.bonanjo?"Moto "+money(x.moto):"",data.dang?"Taxi "+money(x.taxi):""].filter(Boolean).join(" · "):"—"}`).join("\n");const text=describe(r,trip.depart,trip.arrivee)+(back?"\n\n"+describe(back,trip.arrivee,trip.depart):"");try{if(navigator.share)await navigator.share({title:"TransPrix",text});else if(navigator.clipboard)await navigator.clipboard.writeText(text);else window.prompt(fr?"Copier le résultat":"Copy result",text);}catch(e){if(e.name!=="AbortError")window.prompt(fr?"Copier le résultat":"Copy result",text);}};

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
function decodeRoute(s){
 if(typeof s!=="string"||!s)return [];
 let i=0,lat=0,lon=0,out=[];
 function read(){let v=0,shift=0,b;do{if(i>=s.length||shift>30)throw Error("Tracé incomplet");b=s.charCodeAt(i++)-63;v|=(b&31)<<shift;shift+=5;}while(b>=32);return v&1?~(v>>1):v>>1;}
 try{while(i<s.length){lat+=read();lon+=read();out.push([lat/1e6,lon/1e6]);}}catch{return [];}return out;
}
function routePoints(r){
 const g=r?.geometry;if(!g)return [];
 if(typeof g==="string")return decodeRoute(g);
 if(Array.isArray(g))return g.flatMap(part=>typeof part==="string"?decodeRoute(part):[]);
 if(g.type==="LineString"&&Array.isArray(g.coordinates))return g.coordinates.filter(p=>Array.isArray(p)&&Number.isFinite(p[0])&&Number.isFinite(p[1])).map(p=>[p[1],p[0]]);
 return [];
}
const routeMaps=new WeakMap();
function drawRoutes(results,host){
 if(!host)return;
 const fr=language()==="fr",old=routeMaps.get(host);if(old){old.remove();routeMaps.delete(host);}
 const choices=results.flatMap(r=>r.alternatives?.length?r.alternatives:[r]).filter(r=>routePoints(r).length>1);
 if(!choices.length){host.innerHTML=`<p class="muted">${fr?"Tracé indisponible pour ce trajet.":"Route geometry unavailable."}</p>`;return;}
 host.innerHTML=`<h3>${fr?"Comparer les itinéraires":"Compare routes"}</h3><p class="muted small">${fr?"Sélectionnez une variante pour afficher son tracé.":"Select an alternative to display its route."}</p><div class="place-actions routeChoices" role="group" aria-label="${fr?"Variantes":"Alternatives"}"></div><div class="nativeRouteMap" style="height:320px;border-radius:12px" aria-label="${fr?"Carte du trajet":"Route map"}"></div>`;
 if(!window.L){host.lastElementChild.textContent=fr?"Carte indisponible":"Map unavailable";return;}
 const map=L.map(host.lastElementChild);routeMaps.set(host,map);
 L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap contributors"}).addTo(map);
 const layer=L.layerGroup().addTo(map),buttons=[],counts={};
 function draw(r){
  layer.clearLayers();const pts=routePoints(r),line=L.polyline(pts,{weight:5}).addTo(layer);
  L.circleMarker(pts[0],{radius:7,color:"#16803c",fillOpacity:1}).bindTooltip(fr?"Départ":"Departure").addTo(layer);
  L.circleMarker(pts[pts.length-1],{radius:7,color:"#c33333",fillOpacity:1}).bindTooltip(fr?"Arrivée":"Arrival").addTo(layer);
  map.fitBounds(line.getBounds(),{padding:[20,20]});buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(choices[i]===r)));
 }
 choices.forEach(r=>{const b=document.createElement("button");b.type="button";b.className="btn secondary";counts[r.moteur]=(counts[r.moteur]||0)+1;const duration=Number.isFinite(Number(r.dureeSecondes))?` · ${Math.round(r.dureeSecondes/60)} min`:"";b.textContent=`${r.moteur} ${counts[r.moteur]} · ${r.km} km${duration}`;b.onclick=()=>draw(r);buttons.push(b);host.querySelector(".routeChoices").appendChild(b);});draw(choices[0]);
}
function renderLike(){
 const fr=language()==="fr",tr=(a,b)=>fr?a:b;
 view.innerHTML=pageTitle(tr("J’aime TransPrix","Like TransPrix"),tr("Soutenez la plateforme avec votre compte.","Support the platform with your account."))+`<section class="panel"><p>${tr("J’aime au total","Total likes")} : <strong data-live-stat="likes">—</strong></p><p id="likeStatus" role="status"></p><button class="btn" id="toggleLike">♡ ${tr("J’aime TransPrix","Like TransPrix")}</button></section>`;
 updateStats();
 const status=view.querySelector("#likeStatus"),btn=view.querySelector("#toggleLike");

 btn.onclick=async()=>{btn.disabled=true;try{const result=await accountRequest("like");status.textContent=result.liked?tr("Vous aimez TransPrix.","You like TransPrix."):tr("Votre J’aime a été retiré.","Your like was removed.");btn.textContent=result.liked?tr("Retirer mon J’aime","Unlike"):tr("J’aime TransPrix","Like TransPrix");}catch(e){status.textContent=e.message;}finally{btn.disabled=false;}};
}
function renderProfile(){
 const fr=language()==="fr",tr=(a,b)=>fr?a:b;
 const title=pageTitle(t("profile_title"),t("profile_sub"));
 const field=(label,name,value="",type="text",required=true)=>`<label class="form-group">${label}<input class="field" name="${name}" type="${type}" value="${esc(value)}" ${required?"required":""}></label>`;
 const mode=route()==="register"?"register":window.tpAccountMode||"login";
 if(route()==="dashboard"&&account){
  const tiles=[[tr("Contributions enregistrées","Recorded contributions"),account.contributions],[tr("Révisions enregistrées","Recorded reviews"),account.revisions],[tr("Points cumulés","Total points"),account.points]];
  view.innerHTML=pageTitle(tr("Mon tableau de bord","My dashboard"),tr("Espace membre","Member area"))+`<section class="panel"><p>${tr("Bienvenue","Welcome")} <strong>${esc(account.name||account.email)}</strong></p><div class="profile-grid">${tiles.map(([label,n])=>`<div class="profile-tile"><strong>${label}</strong><p>${esc(n)}</p></div>`).join("")}<div class="profile-tile"><strong>${tr("Membre actif","Active member")}</strong><p>${esc(account.email)}</p></div></div><p>${tr("Les compteurs reflètent les données enregistrées dans votre compte.","Counters reflect the data stored in your account.")}</p><a class="btn" href="#/profile">${tr("Mon profil","My profile")}</a></section>`+footer();return;
 }
 if(account){
  view.innerHTML=title+`<section class="panel"><h2>${esc(account.name)}</h2><p>${esc(account.email)}</p><div class="profile-grid">${[[tr("Contributions","Contributions"),account.contributions],[tr("Révisions","Reviews"),account.revisions],[tr("Points","Points"),account.points]].map(([label,n])=>`<div class="profile-tile"><strong>${label}</strong><p>${esc(n)}</p></div>`).join("")}</div><div class="place-actions"><button class="btn" id="editAccount">${tr("Modifier mon profil","Edit profile")}</button><button class="btn secondary" id="logoutAccount">${tr("Se déconnecter","Sign out")}</button></div><p id="accountNotice" role="status"></p></section>`+footer();
  document.getElementById("editAccount").onclick=()=>{window.tpAccountMode="edit";renderProfile();};
  document.getElementById("logoutAccount").onclick=async()=>{try{await accountRequest("logout");window.tpAccountMode="login";}catch(e){document.getElementById("accountNotice").textContent=e.message;}};
  if(mode!=="edit")return;
  view.innerHTML=title+`<section class="panel"><h2>${tr("Modifier mon profil","Edit profile")}</h2><form id="accountForm" class="trip-form">${field(tr("Nom complet","Full name"),"name",account.name)}${field(tr("Ville","City"),"city",account.city,"text",false)}${field(tr("Pays","Country"),"country",account.country||"Cameroun","text",false)}<button class="btn" type="submit">${tr("Enregistrer","Save")}</button><button class="btn secondary" type="button" id="cancelAccount">${tr("Annuler","Cancel")}</button><p id="accountNotice" role="status"></p></form></section>`;
  document.getElementById("cancelAccount").onclick=()=>{window.tpAccountMode="login";renderProfile();};
 }else{
  const reg=mode==="register";
  view.innerHTML=title+`<section class="panel"><h2>${reg?tr("Créer un compte","Create an account"):tr("Se connecter","Sign in")}</h2><form id="accountForm" class="trip-form">${reg?field(tr("Nom complet","Full name"),"name"):""}${field(tr("Adresse e-mail","Email address"),"email","","email")}${reg?field(tr("Ville","City"),"city","","text",false)+field(tr("Pays","Country"),"country","Cameroun","text",false):""}<p>${tr("Un lien sécurisé vous sera envoyé par e-mail, sans mot de passe.","A secure link will be sent by email. No password is needed.")}</p><button class="btn" type="submit">${tr("Envoyer le lien","Send link")}</button><p id="accountNotice" role="status"></p></form><button class="btn secondary" id="switchAccount">${reg?tr("Déjà membre ? Se connecter","Already a member? Sign in"):tr("Créer un compte","Create an account")}</button></section>`+footer();
  document.getElementById("switchAccount").onclick=()=>{if(route()==="register"){location.hash="#/profile";window.tpAccountMode="login";}else{window.tpAccountMode=reg?"login":"register";renderProfile();}};
 }
 const form=document.getElementById("accountForm");form.onsubmit=async e=>{e.preventDefault();const btn=form.querySelector('[type="submit"]'),notice=document.getElementById("accountNotice");btn.disabled=true;try{const values=Object.fromEntries(new FormData(form));await accountRequest(account?"update":mode==="register"?"register":"login",values);notice.textContent=account?tr("Profil enregistré.","Profile saved."):tr("Lien envoyé. Vérifiez votre boîte de réception et les courriers indésirables.","Link sent. Check your inbox and spam folder.");}catch(err){notice.textContent=err.message;}finally{btn.disabled=false;}};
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
async function render(){
 rememberView();
 ++cityRenderSequence;
 ++searchSequence;
 currentRoute=route();view.classList.toggle("geographic-view",["cities","city"].includes(currentRoute));if(currentRoute!=="profile")window.tpAccountMode="login";setActiveNav(currentRoute);headerSearch("");
 
 if(currentRoute==="favorites"){try{await renderFavorites();}catch(e){view.innerHTML=`<p class="empty">${esc(e.message)}</p>`;}return;}
 if(["profile","dashboard","register"].includes(currentRoute)){renderProfile();return;}
 if(currentRoute==="fare-proposal"){if(!window.tpFareContext){location.hash="#/trips";return;}renderFareProposal(view,{fr:language()==="fr",esc,...window.tpFareContext});return;}
 if(currentRoute==="suggest"){const city=cityDef(currentCityId);renderSuggestion(view,{fr:language()==="fr",city:city?.name||currentCityId,esc});return;}
 if(["support","contact","donate","guide"].includes(currentRoute)){renderHelp(view,currentRoute,{fr:language()==="fr",esc});return;}
 if(currentRoute==="place"){renderPlaceProposal(view,{fr:language()==="fr",city:currentCityId,cities:CITY_DEFS,esc});return;}
 if(currentRoute==="legal"){renderLegal(view,language()==="fr",location.hash.split("/")[2]||"");return;}
 if(currentRoute==="like"){renderLike();return;}
 if(currentRoute==="about"){renderAbout();return;}
 try{
  if(currentRoute==="home")await renderHome();
  else if(currentRoute==="cities")await renderCities();
  else if(currentRoute==="city")await renderCity(location.hash.split("/")[2]||currentCityId);
  else if(currentRoute==="trips")await renderTrips();
  else if(currentRoute==="map")await renderMap();
  else if(currentRoute==="profile")renderProfile();
  else await renderHome();
 }catch(e){console.error(e);view.innerHTML=`<div class="empty"><div class="empty-icon">⚠️</div><strong>${t("error")}</strong><p class="small">${esc(e.message)}</p><button class="btn secondary" onclick="location.reload()">${language()==="fr"?"Réessayer":"Try again"}</button></div>`;}
}
document.addEventListener("click",e=>{
 const tripDeparture=e.target.closest("[data-trip-depart]");if(tripDeparture){const id=tripDeparture.dataset.tripDepart;const p=visiblePlaces.find(x=>x.id===id)||allPlaces.find(x=>x.id===id);if(p)selectPlaceForTrip(p,"depart");return;}
 const tripArrival=e.target.closest("[data-trip-arrival]");if(tripArrival){const id=tripArrival.dataset.tripArrival;const p=visiblePlaces.find(x=>x.id===id)||allPlaces.find(x=>x.id===id);if(p)selectPlaceForTrip(p,"arrivee");return;}
 const remove=e.target.closest("[data-remove-favorite]");if(remove){try{if(readFavorites().includes(remove.dataset.removeFavorite))toggleFavorite(remove.dataset.removeFavorite);renderFavorites();}catch(err){console.error(err);}return;}
 const fiche=e.target.closest("[data-fiche]");if(fiche){const p=visiblePlaces.find(x=>x.id===fiche.dataset.fiche)||allPlaces.find(x=>x.id===fiche.dataset.fiche);if(p){currentCityId=p.cityId;location.hash="#/city/"+p.cityId+"/"+encodeURIComponent(p.name);}return;}
 const city=e.target.closest("[data-city]");if(city){location.hash="#/city/"+city.dataset.city;return;}
 const mapBtn=e.target.closest("[data-show-map]");if(mapBtn){const id=mapBtn.dataset.showMap;const p=visiblePlaces.find(x=>x.id===id)||allPlaces.find(x=>x.id===id);if(p){mapCityId=p.cityId;pendingMapPlace={id:p.id,cityId:p.cityId};}if(location.hash==="#/map"){render();}else location.hash="#/map";return;}
 const result=e.target.closest("[data-map-place]");if(result){const p=mapPlaces.find(x=>x.id===result.dataset.mapPlace);if(p){document.querySelectorAll("[data-map-place]").forEach(b=>b.setAttribute("aria-pressed",String(b===result)));focusPlace(p);}}
});
// Le lien d’évitement ne doit pas être interprété comme une route SPA.
document.getElementById("skipToContent").addEventListener("click",e=>{e.preventDefault();view.focus();});
let navigationSequence=0;
window.addEventListener("hashchange",async()=>{
 const sequence=++navigationSequence, destination=location.hash;
 await render();
 if(sequence===navigationSequence&&location.hash===destination&&document.getElementById("spaMenu").hidden)view.focus({preventScroll:true});
});
search.addEventListener("input",async()=>{
 const seq=++searchSequence;const q=norm(search.value);if(q.length>=2)clearSearch.classList.toggle("visible",!!q);
 if(!q){render();return;}
 if(q.length<2){render();return;}
 view.innerHTML=pageTitle(t("search_results"),t("search_hint"))+`<div class="loading-state"><span class="loader"></span><p>${t("loading")}</p></div>`;
 try{
  const data=await ensureAll();if(seq!==searchSequence)return;
  const hits=searchPlaces(data,q);
  const fr=language()==="fr",pageSize=50;let shown=0;
  view.innerHTML=pageTitle(t("search_results"),t("search_hint"))+(hits.length?`<p class="muted small" id="searchCount" role="status"></p><div class="place-list" id="searchList"></div><button class="btn secondary" id="searchMore" type="button">${fr?"Afficher plus":"Show more"}</button>`:`<div class="empty">${t("no_results")}</div>`);
  showPartialNotice();
  if(hits.length){const list=view.querySelector("#searchList"),more=view.querySelector("#searchMore"),count=view.querySelector("#searchCount");
   const append=()=>{if(seq!==searchSequence||!list.isConnected)return;const end=Math.min(shown+pageSize,hits.length);list.insertAdjacentHTML("beforeend",hits.slice(shown,end).map(placeCard).join(""));shown=end;count.textContent=fr?`${shown} sur ${hits.length} résultats`:`${shown} of ${hits.length} results`;more.hidden=shown>=hits.length;};
   more.onclick=append;append();}
 }catch(e){if(seq===searchSequence)view.innerHTML=`<div class="empty">${t("error")}</div>`;}
});
clearSearch.onclick=()=>{search.value="";clearSearch.classList.remove("visible");render();};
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
  snapshot.fields.push({id:el.id,name:el.getAttribute("name")||"",index,tag:el.tagName,type:el.type,value:el.value,checked:!!el.checked,selected:el.tagName==="SELECT"?Array.from(el.options).map(o=>o.selected):null});
 });
 view.querySelectorAll('[role="status"],[aria-live="polite"]').forEach((el,index)=>snapshot.statuses.push({id:el.id,index,text:el.textContent,className:el.className}));
 lang=next;uiStorage.setItem("transprix_langue",lang);setLanguage(lang);syncLanguageChrome();refreshPwaInstallButton();
 if(!menu.hidden)drawMenu(menuLevel);
 if(!connectionNotice.hidden)updateConnectionNotice({type:connectionNotice.dataset.state==="offline"?"offline":"online"});
 // Le dictionnaire est embarqué dans i18n.js : aucun appel réseau ni attente de téléchargement.
 const query=search.value;
 await render();
 const controls=Array.from(view.querySelectorAll("input,select,textarea"));
 for(const saved of snapshot.fields){let el=saved.id?view.querySelector(`#${CSS.escape(saved.id)}`):null;if(!el&&saved.name)el=controls.find(x=>x.getAttribute("name")===saved.name&&x.tagName===saved.tag);if(!el)el=controls[saved.index];if(!el||el.type==="file")continue;try{if(saved.tag==="SELECT"&&saved.selected){Array.from(el.options).forEach((o,i)=>o.selected=!!saved.selected[i]);}else if(el.type==="checkbox"||el.type==="radio")el.checked=saved.checked;else el.value=saved.value;}catch{}}
 // Les filtres de l’explorateur dépendent les uns des autres : restaurer
 // uniquement leurs valeurs DOM laisse parfois la sous-catégorie sans option.
 if(snapshot.cityExplorer){
  const category=view.querySelector("#categoryFilter"),subcategory=view.querySelector("#subFilter"),filter=view.querySelector("#placeFilter");
  if(category){category.value=snapshot.cityExplorer.category;category.dispatchEvent(new Event("change"));}
  if(subcategory){subcategory.value=snapshot.cityExplorer.subcategory;subcategory.dispatchEvent(new Event("change"));}
  if(filter){filter.value=snapshot.cityExplorer.query;filter.dispatchEvent(new Event("input"));}
 }
 const live=Array.from(view.querySelectorAll('[role="status"],[aria-live="polite"]'));
 for(const saved of snapshot.statuses){const el=saved.id?view.querySelector(`#${CSS.escape(saved.id)}`):live[saved.index];if(el){el.textContent=translateMessage(saved.text,previous,next);el.className=saved.className;}}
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
window.addEventListener("storage",event=>{if(event.key==="transprix_langue"||event.key===null)syncSharedLanguage();});
window.addEventListener("pageshow",syncSharedLanguage);

// Installation PWA : invitation commune à toutes les vues de la SPA.
const installPwaButton=document.getElementById("installPwaButton");
const installPwaToastButton=document.getElementById("installPwaToastButton");
const installPwaBanner=document.getElementById("spaInstallBanner");
const installPwaToast=document.getElementById("spaInstallToast");
const dismissPwaToast=document.getElementById("dismissPwaToast");
const INSTALL_DISMISSED_KEY="transprix_install_dismissed_session";
let deferredPwaInstall=null;
const isStandalonePwa=()=>window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true;
const isAppleMobile=/iphone|ipad|ipod/i.test(navigator.userAgent);
function isPwaInstalled(){
 const standalone=isStandalonePwa();
 if(standalone){try{localStorage.setItem("transprix_pwa_installed","1");}catch(e){}}
 try{return standalone||localStorage.getItem("transprix_pwa_installed")==="1";}catch(e){return standalone;}
}
function refreshPwaInstallButton(showToast){
 if(!installPwaButton||!installPwaBanner)return;
 const fr=language()==="fr";
 const installed=isPwaInstalled();
 installPwaBanner.hidden=installed;
 installPwaButton.textContent=fr?"📲 Installer TransPrix":"📲 Install TransPrix";
 installPwaButton.title=fr?"Installer TransPrix sur l’écran d’accueil":"Install TransPrix on your home screen";
 installPwaButton.setAttribute("aria-label",installPwaButton.title);
 const title=installPwaBanner.querySelector("[data-install-title]");
 const description=installPwaBanner.querySelector("[data-install-description]");
 const toastText=installPwaToast?.querySelector("[data-install-toast-text]");
 if(title)title.textContent=fr?"Installez TransPrix sur votre écran d’accueil":"Install TransPrix on your home screen";
 if(description)description.textContent=fr?"Retrouvez l’application rapidement, comme une application normale.":"Open TransPrix quickly, just like a regular app.";
 if(toastText)toastText.textContent=fr?"TransPrix peut être installé sur votre écran d’accueil.":"TransPrix can be added to your home screen.";
 if(showToast&&!installed){
  let dismissed=false;try{dismissed=sessionStorage.getItem(INSTALL_DISMISSED_KEY)==="1";}catch(e){}
  if(!dismissed&&installPwaToast)installPwaToast.hidden=false;
 }
 if(installed&&installPwaToast)installPwaToast.hidden=true;
}
async function launchPwaInstall(){
 if(deferredPwaInstall){
  const prompt=deferredPwaInstall;deferredPwaInstall=null;
  try{
   await prompt.prompt();
   const choice=await prompt.userChoice;
   if(choice.outcome!=="accepted")try{sessionStorage.setItem(INSTALL_DISMISSED_KEY,"1");}catch(e){}
  }catch(error){console.warn("Installation PWA non finalisée",error);}
  refreshPwaInstallButton(false);return;
 }
 const message=isAppleMobile
  ?(language()==="fr"?"Sur iPhone ou iPad : ouvrez le menu Partager de Safari, puis choisissez « Sur l’écran d’accueil ».":"On iPhone or iPad: open Safari’s Share menu, then choose ‘Add to Home Screen’.")
  :(language()==="fr"?"Pour installer TransPrix, ouvrez le menu de votre navigateur puis choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil », si cette option est proposée.":"To install TransPrix, open your browser menu and choose ‘Install app’ or ‘Add to Home screen’, if available.");
 alert(message);
}
window.addEventListener("beforeinstallprompt",event=>{
 event.preventDefault();deferredPwaInstall=event;refreshPwaInstallButton(true);
});
window.addEventListener("appinstalled",()=>{
 try{localStorage.setItem("transprix_pwa_installed","1");}catch(e){}
 deferredPwaInstall=null;refreshPwaInstallButton(false);
});
installPwaButton?.addEventListener("click",launchPwaInstall);
installPwaToastButton?.addEventListener("click",launchPwaInstall);
dismissPwaToast?.addEventListener("click",()=>{
 if(installPwaToast)installPwaToast.hidden=true;
 try{sessionStorage.setItem(INSTALL_DISMISSED_KEY,"1");}catch(e){}
});
refreshPwaInstallButton(false);
if(!isPwaInstalled())setTimeout(()=>refreshPwaInstallButton(true),900);
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("../sw.js",{updateViaCache:"none"}).then(()=>requestCacheVersion()).catch(err=>console.warn("Service Worker non enregistré",err)));navigator.serviceWorker.addEventListener("controllerchange",requestCacheVersion);}
if(!location.hash)location.replace(resumeView());else render();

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
function setMenuBackgroundInert(enabled){
 if(enabled){menuBackground.forEach(el=>{previousInert.set(el,el.inert);el.inert=true;});}
 else{previousInert.forEach((wasInert,el)=>{el.inert=wasInert;});previousInert.clear();}
}
function closeMenu(restore=true){menu.hidden=true;shade.hidden=true;setMenuBackgroundInert(false);menuButton.setAttribute('aria-expanded','false');if(restore)menuButton.focus();}
function drawMenu(level='main'){
 menuLevel=level;const fr=language()==='fr',tr=(a,b)=>fr?a:b;menu.setAttribute('aria-label',tr('Menu principal TransPrix','TransPrix main menu'));
 document.getElementById('menuHeading').textContent=level==='cities'?tr('Explorer les villes','Explore cities'):tr('Menu principal','Main menu');
 menuButton.setAttribute('aria-label',tr('Ouvrir le menu','Open menu'));document.getElementById('closeMainMenu').setAttribute('aria-label',tr('Fermer le menu','Close menu'));
 const link=(route,label,icon='›')=>`<a class="spa-menu-link" href="#/${route}"><span class="menu-link-icon" aria-hidden="true">${icon}</span><span class="menu-link-label">${label}</span><span class="menu-link-arrow" aria-hidden="true">›</span></a>`;
 const section=label=>`<h3 class="spa-menu-section">${label}</h3>`;
 const stats=`<div class="menu-stats"><span>${tr('Visites','Visits')} : <b data-live-stat="visits">—</b></span><span>${tr('En ligne','Online')} : <b data-live-stat="online">—</b></span><a href="#/like">${tr('J’aime','Likes')} : <b data-live-stat="likes">—</b></a></div>`;
 document.getElementById('menuLinks').innerHTML=level==='cities'?`<button class="spa-menu-back" type="button" data-menu-level="main">‹ ${tr('Retour au menu','Back to menu')}</button>${CITY_DEFS.map(c=>link('city/'+c.id,esc(c.name),c.emoji)).join('')}`:
 `<div class="spa-menu-feature">${link('trips',tr('Préparer un trajet','Plan a trip'),'↗')}<small>${tr('Le service principal · calculer et comparer','Main service · calculate and compare')}</small></div>`+
 section(tr('Navigation','Navigation'))+link('home',tr('Accueil','Home'),'⌂')+link('cities',tr('Villes et lieux','Cities and places'),'▦')+link('map',tr('Carte interactive','Interactive map'),'⌖')+
 section(tr('Mon espace','My account'))+(account?`<div class="spa-menu-identity">${esc(account.name||account.email)}</div>`+link('profile',tr('Mon profil','My profile'),'♙')+link('dashboard',tr('Tableau de bord','Dashboard'),'▤'):`${link('profile',tr('Se connecter','Sign in'),'♙')}${link('register',tr('Créer un compte','Create account'),'＋')}`)+link('favorites',tr('Mes favoris','My favorites'),'☆')+link('like',tr('J’aime TransPrix','Like TransPrix'),'♡')+
 section(tr('Contribuer','Contribute'))+link('suggest',tr('Signaler un trajet manquant','Report a missing route'),'🧾')+link('trips',tr('Calculer puis proposer un tarif','Calculate then suggest a fare'),'💶')+link('place',tr('Proposer ou corriger un lieu','Suggest or correct a place'),'📍')+link('donate',tr('Soutenir le projet','Support the project'),'🤝')+
 section(tr('Explorer les villes','Explore cities'))+`<button class="spa-menu-link spa-menu-city-button" type="button" data-menu-level="cities"><span class="menu-link-icon" aria-hidden="true">🏙</span><span class="menu-link-label">${tr('Choisir une ville','Choose a city')}</span><span class="menu-link-arrow">›</span></button>`+
 section(tr('Informations et aide','Information and help'))+link('about',tr('À propos de TransPrix','About TransPrix'),'🇨🇲')+link('contact',tr('Contact et assistance','Contact and support'),'✉')+link('guide',tr('Guide d’utilisation','User guide'),'▤')+link('legal',tr('Mentions légales et conditions','Legal notice and terms'),'⚖')+
 `<div class="spa-menu-footer"><a href="../index.html" data-tp-version="classic">${tr('Ouvrir le site classique','Open classic site')} ↗</a><small>TransPrix Cameroun · SHL_Tech · ${tr('Cache','Cache')} <b data-cache-version>${esc(activeCacheVersion)}</b></small></div>`+stats;
 updateStats();paintCacheVersion();
}
menuButton.addEventListener('click',()=>{if(!menu.hidden){closeMenu();return;}drawMenu();menu.hidden=false;shade.hidden=false;setMenuBackgroundInert(true);menuButton.setAttribute('aria-expanded','true');document.getElementById('closeMainMenu').focus();});
document.getElementById('closeMainMenu').addEventListener('click',()=>closeMenu());shade.addEventListener('click',()=>closeMenu());
menu.addEventListener('click',e=>{const level=e.target.closest('[data-menu-level]');if(level){drawMenu(level.dataset.menuLevel);document.getElementById('menuLinks').querySelector('button,a')?.focus();return;}const a=e.target.closest('a');if(a){closeMenu(false);if(a.hash===location.hash)render();}});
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
