let map=null,layer=null,markers=[],mapContainer=null;
export function clearMap(){if(layer){layer.clearLayers();}markers=[];}
export function showMap(containerId,center,places,onSelect){
  const el=document.getElementById(containerId);
  if(!el||!window.L) return false;
  if(map && map.getContainer()!==el){map.remove();map=null;layer=null;markers=[];}
  if(!map){map=L.map(containerId,{zoomControl:true,preferCanvas:true}).setView(center,12);mapContainer=el;
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
    layer=L.layerGroup().addTo(map);
  }else{map.invalidateSize();map.setView(center,12);clearMap();}
  places.forEach(place=>{
    const marker=L.marker([place.lat,place.lon]).addTo(layer);
    marker.bindPopup(`<strong>${escapeHtml(place.name)}</strong><br><small>${escapeHtml(place.city)}</small><br><button class="map-popup-action" data-place="${escapeHtml(place.id)}">Choisir ce lieu</button>`);
    marker.on("popupopen",()=>{const b=document.querySelector(".map-popup-action");if(b)b.onclick=()=>onSelect(place);});
    markers.push(marker);
  });
  setTimeout(()=>map.invalidateSize(),120);
  return true;
}
export function focusPlace(place){if(map&&place){map.setView([place.lat,place.lon],16);const m=markers.find(x=>{const p=x.getLatLng();return Math.abs(p.lat-place.lat)<1e-8&&Math.abs(p.lng-place.lon)<1e-8;});if(m)m.openPopup();}}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
