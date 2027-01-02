import {tr} from "./i18n.js";
import {parseCityFile} from "./city-categories.js";
// Réutilise directement les bases officielles déjà présentes à la racine du dépôt.
export const CITY_DEFS = [
  {id:"douala",name:"Douala",global:"configDouala",file:"douala.js",emoji:"🌊",image:"douala.jpg",center:[4.0511,9.7679]},
  {id:"yaounde",name:"Yaoundé",global:"configYaounde",file:"yaounde.js",emoji:"🏙️",image:"yaounde.jpg",center:[3.8480,11.5021]},
  {id:"bafoussam",name:"Bafoussam",global:"configBafoussam",file:"bafoussam.js",emoji:"🌄",image:"bafoussam.jpg",center:[5.4781,10.4175]},
  {id:"garoua",name:"Garoua",global:"configGaroua",file:"garoua.js",emoji:"☀️",image:"garoua.jpg",center:[9.3017,13.3977]},
  {id:"bertoua",name:"Bertoua",global:"configBertoua",file:"bertoua.js",emoji:"🌳",image:"bertoua.jpg",center:[4.5773,13.6846]},
  {id:"buea",name:"Buéa",global:"configBuea",file:"buea.js",emoji:"🌋",image:"buea.jpg",center:[4.1550,9.2410]},
  {id:"ebolowa",name:"Ebolowa",global:"configEbolowa",file:"ebolowa.js",emoji:"🌿",image:"ebolowa.jpg",center:[2.9001,11.1535]},
  {id:"bamenda",name:"Bamenda",global:"configBamenda",file:"bamenda.js",emoji:"⛰️",image:"bamenda.jpg",center:[5.9597,10.1453]},
  {id:"ngaoundere",name:"Ngaoundéré",global:"configNgaoundere",file:"ngaoundere.js",emoji:"🚉",image:"ngaoundere.jpg",center:[7.3277,13.5847]},
  {id:"maroua",name:"Maroua",global:"configMaroua",file:"maroua.js",emoji:"🌞",image:"maroua.jpg",center:[10.5910,14.3159]}
];

const loaded = new Map();
const CITY_LOAD_CONCURRENCY = 3;

// Un seul transfert par ville : le texte reçu est à la fois exécuté comme
// l'ancien script global et analysé pour retrouver les catégories/sous-catégories.
// Le Service Worker SPA fournit le cache stale-while-revalidate des fichiers de ville.
async function fetchAndExecuteCity(def) {
  const src = "../" + def.file;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  let response;
  try {
    response = await fetch(src, {cache:"default", signal:controller.signal});
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error(tr("Délai dépassé pour le chargement de ","Timed out loading ")+def.name);
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
  if (!response.ok) throw new Error(tr("Chargement impossible : ","Unable to load: ")+src);
  const source = await response.text();
  if (!source.trim()) throw new Error(tr("Fichier de données vide : ","Empty data file: ")+def.file);

  // Les bases de villes restent des scripts classiques (var configVille).
  // L'injection synchrone conserve leur contrat global sans second téléchargement.
  const script = document.createElement("script");
  script.dataset.citySource = src;
  script.textContent = source + "\n//# sourceURL=" + new URL(src, location.href).href;
  document.head.appendChild(script);
  script.remove();

  const cfg = window[def.global];
  if (!cfg || !cfg.lieux || typeof cfg.lieux !== "object") {
    throw new Error(tr("Structure de données non reconnue pour ","Unrecognized data structure for ")+def.name);
  }
  return {source,cfg};
}

export async function loadCity(def){
  if(loaded.has(def.id)) return loaded.get(def.id);
  const promise=(async()=>{
    const {source,cfg}=await fetchAndExecuteCity(def);
    // config.lieux reste la source de vérité pour le nombre, les noms et les coordonnées.
    // Le texte brut sert uniquement à retrouver les rubriques de classement.
    // Aucun lieu n'est supprimé sur la base d'une ressemblance de nom.
    const parsed=parseCityFile(source,cfg);
    const places=parsed.filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&
      Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180
    ).map(p=>({id:def.id+":"+p.name,name:p.name,city:def.name,cityId:def.id,
      lat:p.lat,lon:p.lon,latText:p.latRaw??String(p.lat),lonText:p.lonRaw??String(p.lon),category:p.category,subcategory:p.subcategory,icon:p.icon}));
    return {def,cfg,places};
  })();
  loaded.set(def.id,promise);
  try{return await promise;}catch(e){loaded.delete(def.id);throw e;}
}

// Charge un petit nombre de villes en parallèle. Chaque échec est isolé :
// une ville indisponible ne bloque jamais les autres résultats.
async function loadCityResults() {
  const results = new Array(CITY_DEFS.length);
  let cursor = 0;
  const worker = async () => {
    while (true) {
      const index = cursor++;
      if (index >= CITY_DEFS.length) return;
      try {
        results[index] = {status:"fulfilled",value:await loadCity(CITY_DEFS[index])};
      } catch (reason) {
        results[index] = {status:"rejected",reason};
      }
    }
  };
  const count = Math.min(CITY_LOAD_CONCURRENCY,CITY_DEFS.length);
  await Promise.all(Array.from({length:count},worker));
  return results;
}

export async function loadAllCities(){
  const results = await loadCityResults();
  const failed = results.filter(result=>result.status==="rejected");
  if (failed.length) { const error = new Error(tr("Certaines villes n'ont pas pu être chargées.","Some cities could not be loaded.")); error.causes = failed.map(result=>result.reason); throw error; }
  return results.map(result=>result.value);
}
export async function loadAvailableCities(){
  const results=await loadCityResults();
  return {cities:results.filter(r=>r.status==="fulfilled").map(r=>r.value),
    failed:CITY_DEFS.filter((_,i)=>results[i].status==="rejected")};
}
export function cityDef(id){return CITY_DEFS.find(c=>c.id===id)||CITY_DEFS[0];}
