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
// Une ville indisponible ne doit pas laisser la recherche en attente indéfiniment.
function loadScript(src){
  return new Promise((resolve,reject)=>{
    let s=[...document.scripts].find(el=>el.dataset.citySource===src);
    if(s?.dataset.loaded==="1") { resolve(); return; }
    const fresh=!s;
    if(fresh){s=document.createElement("script");s.src=src;s.async=true;s.dataset.citySource=src;}
    let settled=false;
    const finish=(error)=>{
      if(settled)return;
      settled=true;clearTimeout(timer);
      s.removeEventListener("load",onLoad);s.removeEventListener("error",onError);
      if(error){s.remove();reject(new Error(tr("Chargement impossible : ","Unable to load: ")+src));}
      else{s.dataset.loaded="1";resolve();}
    };
    const onLoad=()=>finish(false),onError=()=>finish(true);
    const timer=setTimeout(onError,20000);
    s.addEventListener("load",onLoad,{once:true});s.addEventListener("error",onError,{once:true});
    if(fresh)document.head.appendChild(s);
  });
}
export async function loadCity(def){
  if(loaded.has(def.id)) return loaded.get(def.id);
  const promise=(async()=>{
    await loadScript("../"+def.file);
    const cfg=window[def.global];
    if(!cfg || !cfg.lieux) throw new Error(tr("Structure de données non reconnue pour ","Unrecognized data structure for ")+def.name);
    // config.lieux est la source de vérité pour le nombre et la liste des lieux.
    // Le fichier brut sert uniquement à retrouver les rubriques de classement.
    // Aucun lieu n'est supprimé sur la base d'une ressemblance de nom.
    const response=await fetch("../"+def.file,{cache:"no-cache"});
    if(!response.ok)throw new Error(tr("Lecture impossible : ","Unable to read: ")+def.file);
    const parsed=parseCityFile(await response.text(),cfg);
    const places=parsed.filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&
      Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180
    ).map(p=>({id:def.id+":"+p.name,name:p.name,city:def.name,cityId:def.id,
      lat:p.lat,lon:p.lon,latText:p.latRaw??String(p.lat),lonText:p.lonRaw??String(p.lon),category:p.category,subcategory:p.subcategory,icon:p.icon}));
    return {def,cfg,places};
  })();
  loaded.set(def.id,promise);
  try{return await promise;}catch(e){loaded.delete(def.id);throw e;}
}
// Les fichiers de villes sont chargés un par un, uniquement lorsqu’une vue en a besoin.
// Cela évite de saturer les connexions lentes et laisse chaque ville disponible dès son chargement.
export async function loadAllCities(onCityLoaded){
  const cities=[];
  for(let i=0;i<CITY_DEFS.length;i++){
    const def=CITY_DEFS[i];
    try{
      const city=await loadCity(def);
      cities.push(city);
      if(typeof onCityLoaded==="function")onCityLoaded(city,i+1,CITY_DEFS.length,null);
    }catch(error){
      if(typeof onCityLoaded==="function")onCityLoaded(null,i+1,CITY_DEFS.length,{def,error});
      throw error;
    }
  }
  return cities;
}
// Recherche globale : une seule ville est sollicitée à la fois ; les échecs n’arrêtent pas la suite.
export async function loadAvailableCities(onCityLoaded){
  const cities=[],failed=[];
  for(let i=0;i<CITY_DEFS.length;i++){
    const def=CITY_DEFS[i];
    try{
      const city=await loadCity(def);
      cities.push(city);
      if(typeof onCityLoaded==="function")onCityLoaded(city,i+1,CITY_DEFS.length,null);
    }catch(error){
      failed.push(def);
      if(typeof onCityLoaded==="function")onCityLoaded(null,i+1,CITY_DEFS.length,{def,error});
    }
  }
  return {cities,failed};
}
export function cityDef(id){return CITY_DEFS.find(c=>c.id===id)||CITY_DEFS[0];}
