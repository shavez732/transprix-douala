import {t} from "./i18n.js";
let map=null,layer=null,markers=[];
export function clearMap(){if(layer)layer.clearLayers();markers=[];}
// Libérer les écouteurs et tuiles Leaflet avant de remplacer la vue SPA.
export function destroyMap(){if(map){map.remove();map=null;layer=null;markers=[];}}
export function showMap(containerId,center,places,onSelect){
  const el=document.getElementById(containerId);
  if(!el||!window.L)return false;
  if(map&&map.getContainer()!==el){map.remove();map=null;layer=null;markers=[];}
  if(!map){map=L.map(containerId,{zoomControl:false,preferCanvas:true}).setView(center,12);
    L.control.zoom({zoomInTitle:t("map_zoom_in"),zoomOutTitle:t("map_zoom_out")}).addTo(map);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
    layer=L.layerGroup().addTo(map);
  }else{map.invalidateSize();map.setView(center,12);clearMap();}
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
  if(!m)return false;
  map.setView([place.lat,place.lon],16);m.marker.openPopup();return true;
}

export function resetMap(center){if(map&&center){map.closePopup();map.setView(center,12);map.invalidateSize();}}
