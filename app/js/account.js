import {tr} from "./i18n.js";
import compte from "./transprix-account-client.js";
const config={apiKey:'AIzaSyCxhzHkHagTtIEcBDOshZIXhuGsIDNx-UM',authDomain:'transprix-cameroun.firebaseapp.com',databaseURL:'https://transprix-cameroun-default-rtdb.europe-west1.firebasedatabase.app',projectId:'transprix-cameroun',storageBucket:'transprix-cameroun.firebasestorage.app',messagingSenderId:'364045909556',appId:'1:364045909556:web:16b08ede2c4da1e33c5461'};
let listener=()=>{},state=undefined,service=null,dbApi=null,db=null;
let stats={visits:null,online:null,likes:null,liked:false};const statsListeners=new Set();
let accountProfile=null,visitorLiked=false,anonymousLikesCount=0,accountLikesCount=0,likeSyncPromise=null,pendingAnonymousLikeWrite=Promise.resolve(),crossDeviceRefresh=null;
export function watchStats(fn){statsListeners.add(fn);fn(stats);return()=>statsListeners.delete(fn);}
function publishStats(p){stats={...stats,...p};for(const fn of statsListeners)fn(stats);}
function publishLikes(){publishStats({likes:anonymousLikesCount+accountLikesCount,liked:accountProfile?accountProfile.liked===true:visitorLiked});}
async function refreshAccountLikes(){try{const r=await compte.getLikeStats();accountLikesCount=Math.max(0,Number(r.likesCount)||0);publishLikes();}catch(e){console.warn("Compteur des J’aime de comptes indisponible",e);}}
async function syncAccountLike(p){
 if(!p?.userId){accountProfile=null;publishLikes();return;}
 accountProfile=p;
 if(likeSyncPromise)return likeSyncPromise;
 likeSyncPromise=(async()=>{
  await pendingAnonymousLikeWrite;
  const legacyRef=dbApi.ref(db,"stats/likes/"+visitor);
  const snap=await dbApi.get(legacyRef);
  const anonymousLiked=snap.val()===true;
  if(anonymousLiked){
   const result=await compte.syncLike(true);
   accountProfile=result.profile||accountProfile;
   try{await dbApi.remove(legacyRef);}catch(e){console.warn("Migration du J’aime local : nettoyage différé",e);}
  }
  await refreshAccountLikes();
  publishLikes();
 })().catch(e=>console.warn("Synchronisation du J’aime avec le compte",e)).finally(()=>{likeSyncPromise=null;});
 return likeSyncPromise;
}
export function watchAccount(fn){listener=fn;if(state!==undefined)fn(state);}
function publish(v){state=v;listener(v);}
function mapProfile(p){return p?{...p,name:[p.prenom,p.nom].filter(Boolean).join(" "),city:p.ville,country:p.pays,contributions:p.contributionsCount,revisions:p.revisionsCount,points:p.points}:null;}
const visitorKey="transprix_visitor_id_v1";
function getVisitorId(){try{let id=localStorage.getItem(visitorKey);if(!id){id=globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);localStorage.setItem(visitorKey,id)}return id}catch{return"session-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2)}}
const visitor=getVisitorId(),tx=tr;
function accountError(fr,en){const e=new Error(tx(fr,en));e.transprixLocalized=true;return e;}
function localized(e){return e?.transprixLocalized?e:accountError(e?.message||"Service de compte indisponible. Réessaie.","Account service unavailable. Try again.");}
async function init(){
 const appApi=await import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js");
 dbApi=await import("https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js");
 const app=appApi.getApps().find(x=>x.name==="[DEFAULT]")||appApi.initializeApp(config);db=dbApi.getDatabase(app);
 const visit=async()=>{let count=true;const now=Date.now();try{const last=Number(localStorage.getItem("transprix_last_counted_visit_v2")||0);count=!last||now-last>=1800000;if(count)localStorage.setItem("transprix_last_counted_visit_v2",String(now))}catch{}if(count)await dbApi.runTransaction(dbApi.ref(db,"stats/totalVisits"),v=>(Number(v)||0)+1)};
 const TTL=90000,HEARTBEAT=30000;let connected=false,snapshot=null,offset=0,heartbeat=null,off=null,presenceRef=null,generation=0,attempt=0;
 const refresh=()=>{if(!connected||snapshot===null){publishStats({online:null});return}const now=Date.now()+offset;publishStats({online:Object.values(snapshot).filter(conns=>conns&&typeof conns==="object"&&Object.values(conns).some(c=>c&&typeof c.lastSeen==="number"&&now-c.lastSeen<TTL&&now-c.lastSeen>=-5000)).length})};
 dbApi.onValue(dbApi.ref(db,"stats/totalVisits"),s=>publishStats({visits:Number(s.val()||0)}),()=>publishStats({visits:null}));
 dbApi.onValue(dbApi.ref(db,".info/serverTimeOffset"),s=>{offset=Number(s.val())||0;refresh()});
 dbApi.onValue(dbApi.ref(db,"presence"),s=>{snapshot=s.val()||{};refresh()},()=>{snapshot=null;refresh()});
 dbApi.onValue(dbApi.ref(db,"stats/likes"),s=>{const v=s.val()||{};anonymousLikesCount=Object.values(v).filter(x=>x===true).length;visitorLiked=v[visitor]===true;publishLikes();},()=>publishStats({likes:null,liked:accountProfile?accountProfile.liked===true:visitorLiked}));
 const stop=()=>{generation++;if(heartbeat)clearInterval(heartbeat);heartbeat=null;if(off){off();off=null}const r=presenceRef;presenceRef=null;if(r)dbApi.remove(r).catch(()=>{})};
 off=dbApi.onValue(dbApi.ref(db,".info/connected"),async s=>{const g=generation;connected=s.val()===true;refresh();if(heartbeat)clearInterval(heartbeat);heartbeat=null;const n=++attempt;if(!connected){presenceRef=null;return}const id=globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2),r=dbApi.ref(db,"presence/"+visitor+"/"+id),active=()=>g===generation&&n===attempt&&connected;try{await dbApi.onDisconnect(r).remove();if(!active())return;const now=Date.now()+offset;await dbApi.set(r,{connectedAt:now,lastSeen:now});if(!active()){dbApi.remove(r).catch(()=>{});return}presenceRef=r;heartbeat=setInterval(()=>{if(active())dbApi.update(r,{lastSeen:Date.now()+offset}).catch(()=>{})},HEARTBEAT)}catch(e){console.warn("Présence TransPrix",e);if(active())publishStats({online:null})}});
 setInterval(refresh,5000);await visit().catch(e=>console.warn("Compteur visites",e));
 const like=async()=>{
  if(likeSyncPromise)await likeSyncPromise;
  if(accountProfile?.userId){
   const result=await compte.toggleLike();
   accountProfile=result.profile||{...accountProfile,liked:result.liked===true};
   await refreshAccountLikes();publishLikes();return{liked:accountProfile.liked===true};
  }
  const write=dbApi.runTransaction(dbApi.ref(db,"stats/likes"),v=>{
   const n=v&&typeof v==="object"?{...v}:{};
   n[visitor]=n[visitor]===true?false:true;
   return n;
  });
  pendingAnonymousLikeWrite=write;
  let r;try{r=await write;}finally{if(pendingAnonymousLikeWrite===write)pendingAnonymousLikeWrite=Promise.resolve();}
  const all=r.snapshot.val()||{};visitorLiked=all[visitor]===true;anonymousLikesCount=Object.values(all).filter(x=>x===true).length;publishLikes();return{liked:visitorLiked};
 };
  compte.subscribe(s=>{const p=s?.profile||null;publish(mapProfile(p));syncAccountLike(p);});
 await compte.ready();publish(mapProfile(compte.getProfile()));await refreshAccountLikes();
 const refreshCrossDeviceState=()=>{
  if(document.visibilityState==="hidden"||!compte.getProfile()||crossDeviceRefresh)return;
  crossDeviceRefresh=(async()=>{await compte.refreshSession();await refreshAccountLikes();})()
   .catch(e=>console.warn("Actualisation du J’aime sur les autres appareils",e))
   .finally(()=>{crossDeviceRefresh=null;});
 };
 window.addEventListener("focus",refreshCrossDeviceState);
 document.addEventListener("visibilitychange",refreshCrossDeviceState);
 setInterval(refreshCrossDeviceState,60000);
 return async(op,v={})=>{if(op==="like"||op==="toggleLike")return like();if(op==="login")return compte.login(v.userId,v.password);if(op==="register")return compte.register(v);if(op==="verifyRegistration")return compte.verifyRegistration(v.userId,v.code);if(op==="startPasswordRecovery")return compte.startPasswordRecovery(v.userId,v.recoveryType,v.answer);if(op==="resetPassword")return compte.resetPassword(v.userId,v.code,v.newPassword,v.confirmation);if(op==="logout"){await compte.logout();return{}}if(op==="update"){const p=await compte.updateProfile(v);publish(p);return p}throw accountError("Action inconnue.","Unknown action.")};
}
export function startAccount(){if(!service)service=init().catch(e=>{service=null;throw e});return service}
export async function accountAction(op,v={}){try{
 if(op==="register")return await compte.register(v);
 if(op==="verifyRegistration")return await compte.verifyRegistration(v.userId,v.code);
 if(op==="login"){const r=await compte.login(v.userId,v.password);accountProfile=r.profile||null;publish(mapProfile(accountProfile));publishLikes();return r;}
 if(op==="startPasswordRecovery")return await compte.startPasswordRecovery(v.userId,v.recoveryType,v.answer);
 if(op==="resetPassword")return await compte.resetPassword(v.userId,v.code,v.newPassword,v.confirmation);
 if(op==="logout"){await compte.logout();accountProfile=null;publish(null);publishLikes();return{};}
 return await(await startAccount())(op,v);
 }catch(e){throw localized(e)}}
