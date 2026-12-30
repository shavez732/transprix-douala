import {loadCity,cityDef} from './data.js';
// Même normalisation que les champs de recherche de la SPA.
const normaliser=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
// Le stockage peut être indisponible (navigation privée, quota, restrictions).
// Une panne du cache ne doit pas empêcher le calcul d'un trajet.
const cacheStore={
 getItem(key){try{return localStorage.getItem(key);}catch{return null;}},
 setItem(key,value){try{localStorage.setItem(key,value);}catch{}},
 removeItem(key){try{localStorage.removeItem(key);}catch{}}
};
// Les noms seuls ne suffisent pas : une correction de coordonnées doit invalider le trajet.
export function routeCacheKey(engine, city, departure, arrival, p1, p2){
 return JSON.stringify(['transprix-route-v3',engine,city,departure,arrival,p1.lat,p1.lon,p2.lat,p2.lon]);
}
// Un cache incomplet ne doit pas bloquer une nouvelle requête réseau.
export function isUsableRouteCache(route, engine){
 if(!route||!Array.isArray(route.alternatives)||!route.alternatives.length)return false;
 const distance=Number.isFinite(route.distanceMetres)?route.distanceMetres/1000:route.distanceKm;
 if(!Number.isFinite(distance)||distance<=0)return false;
 if(engine==='OSRM')return route.geometry?.type==='LineString'&&Array.isArray(route.geometry.coordinates)&&route.geometry.coordinates.length>=2;
 if(engine==='Valhalla')return Array.isArray(route.geometry)&&route.geometry.length>0&&route.geometry.every(s=>typeof s==='string'&&s.length>0);
 return false;
}
export function refreshRouteFare(route, cfg){
 const km=Number.isFinite(route.distanceMetres)?route.distanceMetres/1000:route.distanceKm;
 if(!Number.isFinite(km)||km<=0)return null;
 const prix=cfg.bareme(km);
 return {...route,moto:prix.moto,taxi:prix.taxi};
}
export async function calculate(city,departure,arrival){
 const {cfg,places}=await loadCity(cityDef(city));
 const d=normaliser(departure),a=normaliser(arrival);
 const carte=Object.fromEntries(places.map(p=>[normaliser(p.name),p]));
 if(!d||!a||d===a||!carte[d]||!carte[a])throw new Error('invalid');
 const villeActive=city,villesConfig={[city]:cfg};
 const getLieuxActifs=()=>carte;
async function estimerTrajetOSRM(departKey, arriveeKey) {
  const carte = getLieuxActifs();
  const p1 = carte[departKey];
  const p2 = carte[arriveeKey];

  if (!p1 || !p2) return null;

  const cleCache = routeCacheKey('OSRM',villeActive,departKey,arriveeKey,p1,p2);

  // Vérifier le cache directionnel.
  const enCache = cacheStore.getItem(cleCache);

  if (enCache) {
    try {
      const cached = JSON.parse(enCache);
      if (isUsableRouteCache(cached,'OSRM')) {
        const refreshed=refreshRouteFare(cached,cfg);
        if(refreshed)return refreshed;
      }
      cacheStore.removeItem(cleCache);
    } catch (e) {
      cacheStore.removeItem(cleCache);
    }
  }

  const baseOSRM =
    "https://router.project-osrm.org/route/v1/driving/";

  const url =
    `${baseOSRM}${p1.lon},${p1.lat};${p2.lon},${p2.lat}` +
    (true ? "?alternatives=3&overview=full&geometries=geojson&steps=true" : "?alternatives=3&overview=false&steps=true");

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);

  try {
    const res = await fetch(url, {
      signal: ctrl.signal
    });

    if (!res.ok) return null;

    const data = await res.json();

    if (
      data.code !== "Ok" ||
      !Array.isArray(data.routes) ||
      data.routes.length === 0
    ) {
      return null;
    }

    // Comparer les distances de tous les itinéraires retournés.
    const routesValides = data.routes
      .filter(route =>
        Number.isFinite(route.distance) &&
        route.distance > 0
      )
      .sort((a, b) => a.distance - b.distance);

    if (!routesValides.length) return null;

    // Retenir l'itinéraire ayant la plus petite distance.
    const route = routesValides[0];

    const km = route.distance / 1000;

    // Appliquer le barème à la distance réelle.
    const prix = villesConfig[villeActive].bareme(km);

    const rues = [];

    (route.legs || []).forEach(leg => {
      (leg.steps || []).forEach(step => {
        const nom = (step.name || "").trim();

        if (nom && !rues.includes(nom)) {
          rues.push(nom);
        }
      });
    });

    const resultat = {
      moteur: "OSRM",
      alternatives: routesValides.map(r => ({moteur:"OSRM", geometry:r.geometry || null, km:(r.distance/1000).toFixed(2), dureeSecondes:r.duration})),
      geometry: route.geometry || null,
      moto: prix.moto,
      taxi: prix.taxi,
      km: km.toFixed(2),
      distanceMetres: route.distance,
      dureeSecondes: route.duration,
      nombreAlternatives: routesValides.length,
      cheminTexte: rues.length
        ? rues.slice(0, 6).join(" ➔ ")
        : "Itinéraire routier OSRM"
    };

    cacheStore.setItem(
      cleCache,
      JSON.stringify(resultat)
    );

    return resultat;

  } catch (e) {
    console.error("Erreur OSRM :", e);
    return null;

  } finally {
    clearTimeout(timer);
  }
}
    
async function estimerTrajetValhalla(departKey, arriveeKey) {
  const carte = getLieuxActifs();
  const p1 = carte[departKey];
  const p2 = carte[arriveeKey];

  if (!p1 || !p2) return null;

  const cleCache = routeCacheKey('Valhalla',villeActive,departKey,arriveeKey,p1,p2);

  // Vérifier si le trajet existe déjà dans le cache.
  const enCache = cacheStore.getItem(cleCache);

  if (enCache) {
    try {
      const cached = JSON.parse(enCache);
      if (isUsableRouteCache(cached,'Valhalla')) {
        const refreshed=refreshRouteFare(cached,cfg);
        if(refreshed)return refreshed;
      }
      cacheStore.removeItem(cleCache);
    } catch (e) {
      cacheStore.removeItem(cleCache);
    }
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);

  try {
    const res = await fetch(
      "https://valhalla1.openstreetmap.de/route",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Client-Id": "shavez732.github.io/transprix-douala"
        },
        signal: ctrl.signal,
        body: JSON.stringify({
          locations: [
            { lat: p1.lat, lon: p1.lon },
            { lat: p2.lat, lon: p2.lon }
          ],
          costing: "auto",
          costing_options: {
            auto: {
              shortest: true,
              disable_hierarchy_pruning: true
            }
          },
          alternates: 3,
          units: "kilometers",
          language: "fr-FR",
          directions_type: "instructions"
        })
      }
    );

    if (!res.ok) {
      console.warn("Valhalla indisponible :", res.status);
      return null;
    }

    const data = await res.json();

    if (!data.trip || !data.trip.summary) {
      return null;
    }

    // Rassembler le trajet principal et ses alternatives.
    const trajets = [data.trip];

    if (Array.isArray(data.alternates)) {
      data.alternates.forEach(alt => {
        const trajet = alt.trip || alt;

        if (trajet && trajet.summary) {
          trajets.push(trajet);
        }
      });
    }

    // Comparer les distances reçues.
    const trajetsValides = trajets
      .filter(t =>
        Number.isFinite(t.summary.length) &&
        t.summary.length > 0
      )
      .sort((a, b) =>
        a.summary.length - b.summary.length
      );

    if (!trajetsValides.length) return null;

    // Retenir le trajet le plus court fourni.
    const trajet = trajetsValides[0];
    const km = trajet.summary.length;

    const prix = villesConfig[villeActive].bareme(km);

    // Récupérer les axes disponibles.
    const rues = [];

    (trajet.legs || []).forEach(leg => {
      (leg.maneuvers || []).forEach(m => {
        (m.street_names || []).forEach(nom => {
          if (nom && !rues.includes(nom)) {
            rues.push(nom);
          }
        });
      });
    });

    const resultat = {
      moteur: "Valhalla",
      alternatives: trajetsValides.map(r => ({moteur:"Valhalla", geometry:(r.legs || []).map(l=>l.shape).filter(Boolean), km:r.summary.length.toFixed(2), dureeSecondes:r.summary.time})),
      geometry: (trajet.legs || []).map(leg => leg.shape).filter(Boolean),
      moto: prix.moto,
      taxi: prix.taxi,
      km: km.toFixed(2),
      distanceKm: km,
      dureeSecondes: trajet.summary.time,
      nombreAlternatives: trajetsValides.length,
      cheminTexte: rues.length
        ? rues.slice(0, 6).join(" ➔ ")
        : "Axes non nommés par Valhalla"
    };

    cacheStore.setItem(
      cleCache,
      JSON.stringify(resultat)
    );

    return resultat;

  } catch (e) {
    console.error("Erreur Valhalla :", e);
    return null;

  } finally {
    clearTimeout(timer);
  }
}

    



 // Les trois sources sont indépendantes : les interroger en parallèle évite
 // que l'attente du CSV officiel retarde inutilement les deux moteurs routiers.
 const [fares,osrm,valhalla]=await Promise.all([
  official(city,cfg,carte),
  estimerTrajetOSRM(d,a),
  estimerTrajetValhalla(d,a)
 ]);
 const raw=fares.tarifs[d+'_'+a]||null;
 const bonanjo=city==='douala'&&/bonanjo/i.test(departure+' '+arrival);
 const dang=city==='ngaoundere'&&/\bdang\b/i.test(departure+' '+arrival);
 // Même règle que calculerPrix() dans index.html : Bonanjo masque la moto,
 // mais ne supprime pas l'existence du tarif officiel ni son formulaire de correction.
 const off=raw&&(dang?(raw.moto||raw.taxi):raw.moto)?raw:null;
 return {off,osrm,valhalla,bonanjo,dang,csvStatus:fares.status};
}
// CSV directionnel : mêmes conventions que le simulateur classique.
function cells(line){const out=[];let v='',q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'){if(q&&line[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===','&&!q){out.push(v.trim());v='';}else v+=c;}out.push(v.trim());return out;}
// Une réponse HTTP 200 peut être une page HTML de connexion ou d’erreur.
// Ne jamais remplacer un cache tarifaire utilisable par une telle réponse.
export function isFareCSV(csv){
 if(typeof csv!=='string')return false;
 const header=cells(csv.replace(/^\uFEFF/,'').split(/\r?\n/,1)[0]||'').map(x=>x.toLowerCase());
 return ['depart','arrivee','moto','taxi','typetrajet'].every(k=>header.includes(k));
}
export function parseFares(csv,carte){const tarifs={};if(!csv)return tarifs;const lines=csv.replace(/^\uFEFF/,'').split(/\r?\n/),h=cells(lines.shift()||'').map(x=>x.toLowerCase());const idx=Object.fromEntries(['depart','arrivee','moto','taxi','typetrajet','sens'].map(k=>[k,h.indexOf(k)]));for(const line of lines){if(!line.trim())continue;const c=cells(line),get=k=>c[idx[k]]||'',d=normaliser(get('depart')),a=normaliser(get('arrivee')),num=k=>{const n=parseInt(get(k).replace(/\D/g,''),10);return n>0?n:null;},moto=num('moto'),taxi=num('taxi'),type=get('typetrajet').toLowerCase();let sens=get('sens').toLowerCase();if(!d||!a||!carte[d]||!carte[a]||(!moto&&!taxi))continue;if(!sens)sens=type==='allerretour'?'global':'aller';const fare={moto,taxi};if(type==='allerretour'&&sens==='global'){tarifs[d+'_'+a]=fare;tarifs[a+'_'+d]=fare;}else if(type==='allersimple'&&sens==='aller')tarifs[d+'_'+a]=fare;else if(type==='allersimple'&&sens==='retour')tarifs[a+'_'+d]=fare;}return tarifs;}
const syncing=new Map();
// Même source de secours Douala que le site classique.
const URL_CSV_DOUALA_SECOURS='https://docs.google.com/spreadsheets/d/e/2PACX-1vSq9OEZUP1AT0zs08bc4G3Z4gmirf0g8tRq0WztCRCXsOfMf_tZTZI9qupwPm-8sPMDvGvHnTzGjaCo/pub?output=csv';
async function official(city,cfg,carte){const key='transprix_csv_'+city,stamp='transprix_csv_sync_at_'+city;let csv='';try{csv=cacheStore.getItem(key)||'';}catch{}if(!isFareCSV(csv))csv='';let status=csv?'cache':'unavailable';const url=(cfg.urlCSV&&cfg.urlCSV!=='https://google.com')?cfg.urlCSV:(city==='douala'?URL_CSV_DOUALA_SECOURS:'');if(url&&url!=='https://google.com'&&(!csv||Date.now()-Number(cacheStore.getItem(stamp)||0)>180000)){
 if(!syncing.has(city))syncing.set(city,(async()=>{const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),10000);try{const r=await fetch(url,{cache:'no-store',signal:ctrl.signal});if(!r.ok)throw Error('CSV');const text=await r.text();if(!isFareCSV(text))throw Error('CSV');try{cacheStore.setItem(key,text);cacheStore.setItem(stamp,String(Date.now()));}catch{}return text;}catch{return null;}finally{clearTimeout(timer);}})().finally(()=>syncing.delete(city)));
 const fresh=await syncing.get(city);if(fresh){csv=fresh;status='online';}
 }return {tarifs:parseFares(csv,carte),status};}

// Export du cache OSRM de la SPA : les clés incluent les coordonnées et le sens.
export function exportOSRMCache(){
 const rows=['Ville,Depart,Arrivee,Moto_FCFA,Taxi_FCFA,Distance_Km,Axes'];
 const cell=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
 try{
  for(let i=0;i<localStorage.length;i++){
   const key=localStorage.key(i);if(!key?.startsWith('["transprix-route-v3",'))continue;
   try{
    const [version,engine,city,depart,arrivee]=JSON.parse(key);
    if(version!=='transprix-route-v3'||engine!=='OSRM')continue;
    const data=JSON.parse(localStorage.getItem(key));if(!isUsableRouteCache(data,'OSRM'))continue;
    rows.push([cityDef(city)?.name||city,depart,arrivee,data.moto,data.taxi,data.km,data.cheminTexte].map(cell).join(','));
   }catch{}
  }
 }catch{return false;}
 if(rows.length===1)return false;
 const url=URL.createObjectURL(new Blob(['\uFEFF'+rows.join('\r\n')],{type:'text/csv;charset=utf-8;'}));
 const a=document.createElement('a');a.href=url;a.download='cache_osrm_transprix.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);return true;
}
