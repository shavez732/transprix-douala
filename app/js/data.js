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
function loadScript(src){
  return new Promise((resolve,reject)=>{
    const existing=[...document.scripts].find(s=>s.dataset.citySource===src);
    if(existing){ if(existing.dataset.loaded==="1") return resolve(); existing.addEventListener("load",resolve,{once:true}); existing.addEventListener("error",reject,{once:true}); return; }
    const s=document.createElement("script"); s.src=src; s.async=true; s.dataset.citySource=src;
    s.onload=()=>{s.dataset.loaded="1";resolve();}; s.onerror=()=>reject(new Error("Chargement impossible : "+src));
    document.head.appendChild(s);
  });
}
export async function loadCity(def){
  if(loaded.has(def.id)) return loaded.get(def.id);
  const promise=(async()=>{
    await loadScript("../"+def.file);
    const cfg=window[def.global];
    if(!cfg || !cfg.lieux) throw new Error("Structure de données non reconnue pour "+def.name);
    const places=Object.entries(cfg.lieux).map(([name,geo])=>{
      const classification=cfg.classificationEntreprises && (cfg.classificationEntreprises[name] || cfg.classificationEntreprises[name.toLowerCase()]);
      return {id:def.id+"-"+name.toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,70),name,city:def.name,cityId:def.id,lat:Number(geo.lat),lon:Number(geo.lon),category:classification?.categorie||classification?.category||"",subcategory:classification?.sousCategorie||classification?.subcategory||""};
    }).filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon));
    return {def,cfg,places};
  })();
  loaded.set(def.id,promise);
  try{return await promise;}catch(e){loaded.delete(def.id);throw e;}
}
export async function loadAllCities(){return Promise.all(CITY_DEFS.map(loadCity));}
export function cityDef(id){return CITY_DEFS.find(c=>c.id===id)||CITY_DEFS[0];}
