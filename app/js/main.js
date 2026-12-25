import {CITY_DEFS,loadCity,loadAllCities,cityDef} from "./data.js";
import {setLanguage,language,t} from "./i18n.js";
import {showMap,focusPlace} from "./map.js";

const view=document.getElementById("view");
const search=document.getElementById("globalSearch");
const clearSearch=document.getElementById("clearSearch");
let currentCityId=localStorage.getItem("transprix_spa_city")||"douala";
let currentRoute="home",allLoaded=false,allPlaces=[],visiblePlaces=[],mapPlaces=[],mapCityId=currentCityId,searchSequence=0;
let selectedDeparture=null,selectedArrival=null;
let lang=localStorage.getItem("transprix_spa_lang")||"fr";
setLanguage(lang);
document.getElementById("languageToggle").textContent=lang==="fr"?"EN":"FR";

const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const countLabel=n=>`${n.toLocaleString(language()==="fr"?"fr-FR":"en-US")} ${t("places")}`;
function route(){const h=location.hash.replace(/^#\/?/,"").split("/");return h[0]||"home";}
function setActiveNav(r){document.querySelectorAll(".nav-item").forEach(a=>a.classList.toggle("active",a.dataset.route===r));}
function headerSearch(q){search.value=q||"";clearSearch.classList.toggle("visible",!!q);}
function pageTitle(title,sub){return `<div class="page-title"><h1>${title}</h1><p>${sub}</p></div>`;}
function footer(){return `<p class="footer-note">${t("footer")}</p>`;}
function cityCard(c){return `<button class="city-card" data-city="${c.id}"><div class="city-photo"><img src="../images/${c.image}" alt="" onerror="this.outerHTML='<span>${c.emoji}</span>'"></div><div class="city-info"><strong>${c.name}</strong><small>${t("open_city")||"Explorer la ville"} →</small></div></button>`;}
function quickCard(icon,title,sub,href){return `<a class="quick-card" href="#/${href}"><span class="quick-icon">${icon}</span><strong>${title}</strong><small>${sub}</small></a>`;}
async function renderHome(){
 view.innerHTML=`<section class="hero"><div class="hero-copy"><p class="eyebrow">${t("eyebrow")}</p><h1>${t("hero_title")}</h1><p>${t("hero_text")}</p></div><div class="hero-visual"><svg viewBox="0 0 260 190" fill="none" aria-hidden="true"><path d="M25 145C67 95 90 165 137 103S206 78 235 35" stroke="white" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 11"/><circle cx="25" cy="145" r="10" fill="#fff"/><circle cx="235" cy="35" r="10" fill="#f4a340"/><path d="M108 42c0-15 12-27 27-27s27 12 27 27c0 20-27 48-27 48s-27-28-27-48Z" fill="#fff" fill-opacity=".95"/><circle cx="135" cy="42" r="8" fill="#0e6ba8"/></svg><span class="pin">✦</span></div></section>
 <div class="section-head"><div><h2>${t("quick_title")}</h2><p>${t("quick_sub")}</p></div></div>
 <div class="quick-grid">${quickCard("↗",t("q_trip"),t("q_trip_sub"),"trips")}${quickCard("▦",t("q_city"),t("q_city_sub"),"cities")}${quickCard("⌖",t("q_map"),t("q_map_sub"),"map")}${quickCard("◎",t("q_classic"),t("q_classic_sub"),"profile")}</div>
 <div class="section-head"><div><h2>${t("featured")}</h2><p>${t("featured_sub")}</p></div><a class="text-link" href="#/cities">${t("see_all")} →</a></div>
 <div class="city-grid">${CITY_DEFS.slice(0,5).map(cityCard).join("")}</div>${footer()}`;
}
async function renderCities(){
 view.innerHTML=pageTitle(t("cities_title"),t("cities_sub"))+`<div class="city-list">${CITY_DEFS.map(c=>`<button class="city-row" data-city="${c.id}"><span class="city-emoji">${c.emoji}</span><span><strong>${c.name}</strong><small>${t("loading")}</small></span><span class="arrow">›</span></button>`).join("")}</div>${footer()}`;
 const rows=[...view.querySelectorAll("[data-city]")];
 await Promise.all(rows.map(async row=>{try{const d=await loadCity(cityDef(row.dataset.city));row.querySelector("small").textContent=countLabel(d.places.length);}catch(e){row.querySelector("small").textContent=t("error");}}));
}
async function renderCity(id,q=""){
 currentCityId=id;localStorage.setItem("transprix_spa_city",id);
 const def=cityDef(id);view.innerHTML=pageTitle(def.name,t("loading"))+`<div class="toolbar"><button class="btn secondary" id="backCities">← ${t("back")}</button><input class="field" id="placeFilter" type="search" placeholder="${t("map_search")}" value="${esc(q)}"></div><div id="cityCount" class="muted small"></div><div id="places" class="place-list"></div>`;
 document.getElementById("backCities").onclick=()=>location.hash="#/cities";
 const d=await loadCity(def);visiblePlaces=d.places;document.getElementById("cityCount").textContent=countLabel(d.places.length);
 const input=document.getElementById("placeFilter");
 const draw=()=>{const query=norm(input.value);const filtered=d.places.filter(p=>norm(p.name).includes(query)||norm(p.category).includes(query)||norm(p.subcategory).includes(query)).slice(0,240);
 document.getElementById("places").innerHTML=filtered.length?filtered.map(p=>placeCard(p)).join(""):`<div class="empty">${t("no_results")}</div>`;};
 input.addEventListener("input",draw);draw();
}
function placeCard(p){return `<article class="place-card"><strong>${esc(p.name)}</strong><small>${esc(p.category||t("category"))}${p.subcategory?" · "+esc(p.subcategory):""}</small><div class="place-actions"><button class="btn secondary" data-show-map="${esc(p.id)}">${t("map_open")}</button><a class="btn ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}">${t("directions")}</a></div></article>`;}
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();}
async function ensureAll(){
 if(allLoaded)return allPlaces;
 view.insertAdjacentHTML("beforeend",`<p class="muted small" id="loadAllStatus">${t("loading")}</p>`);
 const data=await loadAllCities();allPlaces=data.flatMap(x=>x.places);visiblePlaces=allPlaces;allLoaded=true;return allPlaces;
}
async function renderMap(){
 const def=cityDef(mapCityId);
 view.innerHTML=pageTitle(t("map_title"),t("map_sub"))+`<div class="map-layout"><aside class="panel map-sidebar"><div class="form-group"><label>${t("filter_city")}</label><select class="field" id="mapCity" style="width:100%">${CITY_DEFS.map(c=>`<option value="${c.id}" ${c.id===mapCityId?"selected":""}>${c.name}</option>`).join("")}</select></div><div style="margin-top:13px"><input class="field" id="mapFilter" style="width:100%" placeholder="${t("map_search")}"></div><div id="mapCount" class="muted small" style="margin-top:12px"></div><div id="mapResults" class="map-results"></div><p class="map-note">${t("map_help")}</p></aside><div><div id="map"></div></div></div>${footer()}`;
 const mapCity=document.getElementById("mapCity"),filter=document.getElementById("mapFilter");
 async function update(){
  mapCityId=mapCity.value;currentCityId=mapCityId;localStorage.setItem("transprix_spa_city",mapCityId);
  const d=await loadCity(cityDef(mapCityId));const q=norm(filter.value);
  mapPlaces=d.places.filter(p=>norm(p.name).includes(q)||norm(p.category).includes(q)).slice(0,600);
  document.getElementById("mapCount").textContent=countLabel(mapPlaces.length);
  document.getElementById("mapResults").innerHTML=mapPlaces.slice(0,12).map(p=>`<button class="map-result" data-map-place="${esc(p.id)}"><strong>${esc(p.name)}</strong><small>${esc(p.category||p.city)}</small></button>`).join("");
  if(!window.L){document.getElementById("map").innerHTML=`<div class="empty">${t("map_error")}</div>`;return;}
  const ok=showMap("map",cityDef(mapCityId).center,mapPlaces,p=>{location.hash="#/trips";setTimeout(()=>selectPlaceFromMap(p),0);});
  if(!ok)document.getElementById("map").innerHTML=`<div class="empty">${t("map_error")}</div>`;
 }
 mapCity.onchange=update;filter.oninput=update;await update();
}
function selectPlaceFromMap(p){selectedDeparture=p;renderTrips();}
async function renderTrips(){
 view.innerHTML=pageTitle(t("trip_title"),t("trip_sub"))+`<section class="panel"><div class="trip-form"><div class="form-group"><label>${t("city")}</label><select id="tripCity" class="field">${CITY_DEFS.map(c=>`<option value="${c.id}" ${c.id===currentCityId?"selected":""}>${c.name}</option>`).join("")}</select></div><div class="form-group"><label>${t("departure")}</label><select id="tripDeparture" class="field"><option value="">${t("choose_place")}</option></select></div><div class="form-group"><label>${t("arrival")}</label><select id="tripArrival" class="field"><option value="">${t("choose_place")}</option></select></div></div><div class="trip-result" id="tripResult" hidden></div><div class="place-actions"><button class="btn" id="prepareTrip">${t("prepare")}</button></div><p class="muted small" style="line-height:1.6;margin:14px 0 0">${t("trip_hint")}</p></section>${footer()}`;
 const citySel=document.getElementById("tripCity"),dep=document.getElementById("tripDeparture"),arr=document.getElementById("tripArrival");
 async function fill(){currentCityId=citySel.value;localStorage.setItem("transprix_spa_city",currentCityId);const d=await loadCity(cityDef(currentCityId));const opts=d.places.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");dep.innerHTML=`<option value="">${t("choose_place")}</option>`+opts;arr.innerHTML=`<option value="">${t("choose_place")}</option>`+opts;
  if(selectedDeparture&&selectedDeparture.cityId===currentCityId)dep.value=selectedDeparture.id;
 }
 citySel.onchange=fill;await fill();
 document.getElementById("prepareTrip").onclick=async()=>{
  const d=await loadCity(cityDef(currentCityId));const p1=d.places.find(p=>p.id===dep.value),p2=d.places.find(p=>p.id===arr.value);
  const result=document.getElementById("tripResult");
  if(!p1||!p2){result.hidden=false;result.textContent=language()==="fr"?"Choisissez un départ et une destination.":"Choose a departure and destination.";return;}
  if(p1.id===p2.id){result.hidden=false;result.textContent=language()==="fr"?"Le départ et la destination doivent être différents.":"Departure and destination must be different.";return;}
  result.hidden=false;result.innerHTML=`<strong>${esc(p1.name)} → ${esc(p2.name)}</strong><p class="muted small">${esc(cityDef(currentCityId).name)}</p><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&origin=${p1.lat},${p1.lon}&destination=${p2.lat},${p2.lon}">${t("directions")} ↗</a>`;
 };
}
function renderProfile(){view.innerHTML=pageTitle(t("profile_title"),t("profile_sub"))+`<section class="panel"><div class="profile-grid"><div class="profile-tile"><span class="quick-icon">◎</span><strong>${t("profile_guest")}</strong><p class="muted small">${t("profile_guest_text")}</p></div><div class="profile-tile"><span class="quick-icon">♡</span><strong>TransPrix</strong><p class="muted small">${language()==="fr"?"Votre espace personnel et vos favoris seront ajoutés en réutilisant les services existants.":"Your personal space and saved places will be added using the existing services."}</p></div></div><div class="notice" style="margin-top:16px">${language()==="fr"?"Cette première livraison ne crée pas de faux compte et ne modifie pas Firebase. La connexion sera raccordée après audit de l’authentification actuelle.":"This first release does not create a fake account or modify Firebase. Sign-in will be connected after auditing the current authentication setup."}</div><div class="place-actions"><a class="btn secondary" href="../index.html">${t("classic")}</a></div></section>${footer()}`;}
async function render(){
 currentRoute=route();setActiveNav(currentRoute);headerSearch("");
 try{
  if(currentRoute==="home")await renderHome();
  else if(currentRoute==="cities")await renderCities();
  else if(currentRoute==="city")await renderCity(location.hash.split("/")[2]||currentCityId);
  else if(currentRoute==="trips")await renderTrips();
  else if(currentRoute==="map")await renderMap();
  else if(currentRoute==="profile")renderProfile();
  else await renderHome();
  view.focus({preventScroll:true});
 }catch(e){console.error(e);view.innerHTML=`<div class="empty"><div class="empty-icon">⚠️</div><strong>${t("error")}</strong><p class="small">${esc(e.message)}</p><button class="btn secondary" onclick="location.reload()">Réessayer</button></div>`;}
}
document.addEventListener("click",e=>{
 const city=e.target.closest("[data-city]");if(city){location.hash="#/city/"+city.dataset.city;return;}
 const mapBtn=e.target.closest("[data-show-map]");if(mapBtn){const id=mapBtn.dataset.showMap;const p=visiblePlaces.find(x=>x.id===id)||allPlaces.find(x=>x.id===id);if(p)mapCityId=p.cityId;location.hash="#/map";return;}
 const result=e.target.closest("[data-map-place]");if(result){const p=mapPlaces.find(x=>x.id===result.dataset.mapPlace);if(p)focusPlace(p);}
});
window.addEventListener("hashchange",render);
search.addEventListener("input",async()=>{
 const seq=++searchSequence;const q=norm(search.value);clearSearch.classList.toggle("visible",!!q);
 if(!q)return;
 if(q.length<2)return;
 view.innerHTML=pageTitle(t("search_results"),t("search_hint"))+`<div class="loading-state"><span class="loader"></span><p>${t("loading")}</p></div>`;
 try{
  const data=await ensureAll();if(seq!==searchSequence)return;const hits=data.filter(p=>norm(p.name).includes(q)||norm(p.city).includes(q)||norm(p.category).includes(q)).slice(0,100);
  view.innerHTML=pageTitle(t("search_results"),t("search_hint"))+(hits.length?`<div class="place-list">${hits.map(placeCard).join("")}</div>`:`<div class="empty">${t("no_results")}</div>`);
 }catch(e){if(seq===searchSequence)view.innerHTML=`<div class="empty">${t("error")}</div>`;}
});
clearSearch.onclick=()=>{search.value="";clearSearch.classList.remove("visible");render();};
document.getElementById("languageToggle").onclick=()=>{lang=language()==="fr"?"en":"fr";localStorage.setItem("transprix_spa_lang",lang);setLanguage(lang);document.getElementById("languageToggle").textContent=lang==="fr"?"EN":"FR";render();};
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("../sw.js").catch(err=>console.warn("Service Worker non enregistré",err)));}
if(!location.hash)location.hash="#/home";else render();
