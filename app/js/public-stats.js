import {tr} from "./i18n.js";

// Statistiques publiques et J’aime TransPrix.
// Le J’aime visiteur partage le même identifiant local que le site classique
// et le service de présence SPA : aucune authentification membre n'est requise.
const config={apiKey:"AIzaSyCxhzHkHagTtIEcBDOshZIXhuGsIDNx-UM",databaseURL:"https://transprix-cameroun-default-rtdb.europe-west1.firebasedatabase.app",projectId:"transprix-cameroun",storageBucket:"transprix-cameroun.firebasestorage.app",messagingSenderId:"364045909556",appId:"1:364045909556:web:16b08ede2c4da1e33c5461"};
const visitorKey="transprix_visitor_id_v1";
const listeners=new Set();
let stats={visits:null,likes:null,liked:false},service=null;
function visitorId(){
 try{
  let id=localStorage.getItem(visitorKey);
  if(!id){id=globalThis.crypto?.randomUUID?.()||"visitor-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);localStorage.setItem(visitorKey,id);}
  return id;
 }catch{return "visitor-"+Date.now().toString(36);}
}
const visitor=visitorId();
function publish(patch){stats={...stats,...patch};for(const fn of listeners){try{fn(stats);}catch(error){console.warn("Écouteur statistiques TransPrix",error);}}}
export function watchPublicStats(fn){listeners.add(fn);fn(stats);return()=>listeners.delete(fn);}
async function init(){
 const [appApi,dbApi]=await Promise.all([
  import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js"),
  import("https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js")
 ]);
 const app=appApi.getApps().find(x=>x.name==="[DEFAULT]")||appApi.initializeApp(config),db=dbApi.getDatabase(app);
 let shouldCount=true,now=Date.now();
 const visitKey="transprix_last_counted_visit_v2";
 try{const last=Number(localStorage.getItem(visitKey)||0);shouldCount=!last||now-last>=30*60*1000;if(shouldCount)localStorage.setItem(visitKey,String(now));}catch{}
 dbApi.onValue(dbApi.ref(db,"stats/totalVisits"),snapshot=>publish({visits:Number(snapshot.val()||0)}),error=>{console.warn("Compteur des visites TransPrix",error);publish({visits:null});});
 dbApi.onValue(dbApi.ref(db,"stats/likes"),snapshot=>{
  const values=snapshot.val()||{};
  publish({likes:Object.values(values).filter(value=>value===true).length,liked:values[visitor]===true});
 },error=>{console.warn("Compteur des J’aime TransPrix",error);publish({likes:null,liked:false});});
 if(shouldCount)dbApi.runTransaction(dbApi.ref(db,"stats/totalVisits"),value=>(Number(value)||0)+1)
  .catch(error=>console.warn("Comptage des visites TransPrix",error));
 return async operation=>{
  if(operation!=="like")throw new Error(tr("Action indisponible.","Action unavailable."));
  const result=await dbApi.runTransaction(dbApi.ref(db,"stats/likes"),value=>{
   const next=value&&typeof value==="object"?{...value}:{};
   next[visitor]=next[visitor]===true?false:true;
   return next;
  });
  const values=result.snapshot.val()||{};
  const liked=values[visitor]===true;
  publish({likes:Object.values(values).filter(value=>value===true).length,liked});
  return {liked};
 };
}
export function startPublicStats(){
 if(!service)service=init().catch(error=>{service=null;throw error;});
 return service;
}
export async function publicStatsAction(operation){
 const action=await startPublicStats();
 return action(operation);
}
