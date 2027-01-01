import {t} from "./i18n.js";
let map=null,layer=null,markers=[],leafletPromise=null;
export function ensureLeaflet(){
 if(window.L)return Promise.resolve(true);
 if(leafletPromise)return leafletPromise;
 leafletPromise=new Promise((resolve)=>{
  const cssUrl="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",jsUrl="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
  if(!document.querySelector('link[data-transprix-leaflet]')){const css=document.createElement("link");css.rel="stylesheet";css.href=cssUrl;css.integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";css.crossOrigin="";css.dataset.transprixLeaflet="1";document.head.append(css);}
  let script=document.querySelector('script[data-transprix-leaflet]');
  const finish=()=>resolve(!!window.L);
  if(script?.dataset.loaded==="1"&&window.L){finish();return;}
  if(!script){script=document.createElement("script");script.src=jsUrl;script.async=true;script.integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";script.crossOrigin="";script.dataset.transprixLeaflet="1";}
  let done=false;const settle=()=>{if(done)return;done=true;clearTimeout(timer);script.removeEventListener("load",onLoad);script.removeEventListener("error",onError);if(window.L)script.dataset.loaded="1";finish();};
  const onLoad=settle,onError=()=>{script.remove();settle();},timer=setTimeout(()=>{script.remove();settle();},8000);
  script.addEventListener("load",onLoad,{once:true});script.addEventListener("error",onError,{once:true});
  if(!script.isConnected)document.head.append(script);
 }).finally(()=>{if(!window.L)leafletPromise=null;});
 return leafletPromise;
}
export function clearMap(){if(layer)layer.clearLayers();markers=[];}
// Libérer les écouteurs et tuiles Leaflet avant de remplacer la vue SPA.
export function destroyMap(){if(map){map.remove();map=null;layer=null;markers=[];}}
export function showMap(containerId,center,places,onSelect,zoom=12){
  const el=document.getElementById(containerId);
  if(!el||!window.L)return false;
  if(map&&map.getContainer()!==el){map.remove();map=null;layer=null;markers=[];}
  if(!map){map=L.map(containerId,{zoomControl:false,preferCanvas:true,scrollWheelZoom:false}).setView(center,zoom);
    L.control.zoom({zoomInTitle:t("map_zoom_in"),zoomOutTitle:t("map_zoom_out")}).addTo(map);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
    layer=L.layerGroup().addTo(map);
    if(window.matchMedia?.("(pointer: coarse)").matches){
      const toggle=document.createElement("button");toggle.type="button";toggle.className="map-gesture-toggle btn secondary";
      const fr=document.documentElement.lang!=="en";
      const label=()=>{const active=map?.dragging.enabled();toggle.textContent=active?(fr?"Verrouiller la carte":"Lock map"):(fr?"Naviguer dans la carte":"Navigate the map");toggle.setAttribute("aria-pressed",String(!!active));};
      map.dragging.disable();label();el.before(toggle);
      toggle.addEventListener("click",()=>{if(!map||map.getContainer()!==el)return;if(map.dragging.enabled())map.dragging.disable();else map.dragging.enable();label();});
      map.on("unload",()=>toggle.remove());
    }
  }else{map.invalidateSize();map.setView(center,zoom);clearMap();}
  places.forEach(place=>{
    const marker=L.marker([place.lat,place.lon]).addTo(layer);
    // A separate DOM node per marker avoids binding another popup's button.
    const content=document.createElement('div');
    const name=document.createElement('strong');name.textContent=place.name;content.appendChild(name);
    content.appendChild(document.createElement('br'));
    const city=document.createElement('small');city.textContent=place.city;content.appendChild(city);
    content.appendChild(document.createElement('br'));
    const button=document.createElement('button');button.type='button';button.className='map-popup-action';
    button.textContent=t("map_depart");
    button.addEventListener('click',()=>onSelect(place,'depart'));content.appendChild(button);
    const arrival=document.createElement('button');arrival.type='button';arrival.className='map-popup-action';arrival.textContent=t("map_arrivee");
    arrival.addEventListener('click',()=>onSelect(place,'arrivee'));content.appendChild(arrival);
    marker.bindPopup(content);markers.push({marker,id:place.id});
  });
  const activeMap=map;
  requestAnimationFrame(()=>{if(map===activeMap&&activeMap.getContainer().isConnected)activeMap.invalidateSize();});
  return true;
}
export function focusPlace(place){
  if(!map||!place||!map.getContainer().isConnected)return false;
  const m=markers.find(x=>x.id===place.id);
  // Les résultats au-delà du plafond de marqueurs restent sélectionnables :
  // la carte se centre sur leurs coordonnées même sans épingle préchargée.
  map.setView([place.lat,place.lon],16);
  if(m)m.marker.openPopup();
  return true;
}

export function resetMap(center,zoom=12){if(map&&center){map.closePopup();map.setView(center,zoom);map.invalidateSize();}}
