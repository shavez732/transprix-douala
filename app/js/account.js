import {tr} from "./i18n.js";

// Comptes membres temporairement désactivés dans la SPA.
// Firebase Realtime Database reste utilisé uniquement pour les statistiques
// publiques et les J’aime. Aucune dépendance à Firebase Authentication.
const config={apiKey:"AIzaSyCxhzHkagTtIEcBDOshZIXhuGsIDNx-UM",authDomain:"transprix-cameroun.firebaseapp.com",databaseURL:"https://transprix-cameroun-default-rtdb.europe-west1.firebasedatabase.app",projectId:"transprix-cameroun",storageBucket:"transprix-cameroun.firebasestorage.app",messagingSenderId:"364045909556",appId:"1:364045909556:web:16b08ede2c4da1e33c5461"};
const visitorKey="transprix_visitor_id_v1";
const visitKey="transprix_last_counted_visit_v2";
let listener=()=>{},state=null,service=null,dbApi=null,db=null;
let stats={visits:null,online:null,likes:null,liked:false};
const statsListeners=new Set();

function visitorId(){
 try{
  let id=localStorage.getItem(visitorKey);
  if(!id){id=globalThis.crypto?.randomUUID?.()||"visitor-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);localStorage.setItem(visitorKey,id);}
  return id;
 }catch{return "visitor-"+Date.now().toString(36);}
}
const visitor=visitorId();

export function watchStats(fn){statsListeners.add(fn);fn(stats);return ()=>statsListeners.delete(fn);}
function publishStats(patch){stats={...stats,...patch};for(const fn of statsListeners)fn(stats);}
export function watchAccount(fn){listener=fn;fn(state);}
function publishAccount(value){state=value;listener(value);}

async function init(){
 const appApi=await import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js");
 dbApi=await import("https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js");
 const app=appApi.getApps().find(x=>x.name==="[DEFAULT]")||appApi.initializeApp(config);
 db=dbApi.getDatabase(app);
 dbApi.onValue(dbApi.ref(db,"stats/totalVisits"),s=>publishStats({visits:Number(s.val()||0)}),()=>publishStats({visits:null}));
 dbApi.onValue(dbApi.ref(db,"stats/likes"),s=>{
  const likes=s.val()||{};
  publishStats({likes:Object.values(likes).filter(v=>v===true).length,liked:likes[visitor]===true});
 },()=>publishStats({likes:null,liked:false}));

 let count=true;
 const now=Date.now();
 try{
  const last=Number(localStorage.getItem(visitKey)||0);
  count=!last||now-last>=30*60*1000;
  if(count)localStorage.setItem(visitKey,String(now));
 }catch{}
 if(count)dbApi.runTransaction(dbApi.ref(db,"stats/totalVisits"),v=>(Number(v)||0)+1)
  .catch(e=>console.warn("Compteur de visites SPA",e));

 publishAccount(null);
 return async operation=>{
  if(operation!=="like")throw new Error(tr("Les comptes membres seront disponibles ultérieurement.","Member accounts will be available later."));
  const result=await dbApi.runTransaction(dbApi.ref(db,"stats/likes"),value=>{
   const likes=value&&typeof value==="object"?{...value}:{};
   likes[visitor]=likes[visitor]===true?false:true;
   return likes;
  });
  const likes=result.snapshot.val()||{};
  const liked=likes[visitor]===true;
  publishStats({likes:Object.values(likes).filter(v=>v===true).length,liked});
  return {liked};
 };
}

export function startAccount(){
 if(!service)service=init().catch(error=>{service=null;console.warn("Statistiques SPA indisponibles",error);throw error;});
 return service;
}
export async function accountAction(operation){
 const action=await startAccount();
 return action(operation);
}
