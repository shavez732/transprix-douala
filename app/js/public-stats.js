import {tr} from "./i18n.js";

// Statistiques publiques et J’aime TransPrix.
// Ce service est indépendant du profil membre et n'affiche aucun écran de connexion.
const config={apiKey:"AIzaSyCxhzHkHagTtIEcBDOshZIXhuGsIDNx-UM",authDomain:"transprix-cameroun.firebaseapp.com",databaseURL:"https://transprix-cameroun-default-rtdb.europe-west1.firebasedatabase.app",projectId:"transprix-cameroun",storageBucket:"transprix-cameroun.firebasestorage.app",messagingSenderId:"364045909556",appId:"1:364045909556:web:16b08ede2c4da1e33c5461"};
const listeners=new Set();
let stats={visits:null,likes:null,liked:false},service=null;
function publish(patch){stats={...stats,...patch};for(const fn of listeners){try{fn(stats);}catch(error){console.warn("Écouteur statistiques TransPrix",error);}}}
export function watchPublicStats(fn){listeners.add(fn);fn(stats);return()=>listeners.delete(fn);}
async function init(){
 const [appApi,authApi,dbApi]=await Promise.all([
  import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js"),
  import("https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js"),
  import("https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js")
 ]);
 const app=appApi.getApps().find(x=>x.name==="[DEFAULT]")||appApi.initializeApp(config);
 const auth=authApi.getAuth(app),db=dbApi.getDatabase(app);
 let firstAuth=true;
 const visitKey="transprix_last_counted_visit_v2";
 const countVisit=async()=>{
  let shouldCount=true,now=Date.now();
  try{const last=Number(localStorage.getItem(visitKey)||0);shouldCount=!last||now-last>=30*60*1000;if(shouldCount)localStorage.setItem(visitKey,String(now));}catch{}
  if(shouldCount)await dbApi.runTransaction(dbApi.ref(db,"stats/totalVisits"),value=>(Number(value)||0)+1);
 };
 dbApi.onValue(dbApi.ref(db,"stats/totalVisits"),snapshot=>publish({visits:Number(snapshot.val()||0)}),error=>{console.warn("Compteur des visites TransPrix",error);publish({visits:null});});
 dbApi.onValue(dbApi.ref(db,"stats/likes"),snapshot=>{
  const values=snapshot.val()||{};
  publish({likes:Object.values(values).filter(value=>value===true).length,liked:!!auth.currentUser&&values[auth.currentUser.uid]===true});
 },error=>{console.warn("Compteur des J’aime TransPrix",error);publish({likes:null,liked:false});});
 auth.onAuthStateChanged(user=>{
  if(firstAuth){firstAuth=false;countVisit().catch(error=>console.warn("Comptage des visites TransPrix",error));}
  publish({liked:false});
  if(user)dbApi.get(dbApi.ref(db,"stats/likes/"+user.uid)).then(snapshot=>{
   if(auth.currentUser?.uid===user.uid)publish({liked:snapshot.val()===true});
  }).catch(error=>console.warn("État du J’aime TransPrix",error));
 });
 return async operation=>{
  if(operation!=="like")throw new Error(tr("Action indisponible.","Action unavailable."));
  let user=auth.currentUser;
  if(!user)user=(await authApi.signInAnonymously(auth)).user;
  const result=await dbApi.runTransaction(dbApi.ref(db,"stats/likes"),value=>{
   const next=value&&typeof value==="object"?{...value}:{};
   if(next[user.uid]===true)delete next[user.uid];else next[user.uid]=true;
   return next;
  });
  const liked=result.snapshot.val()?.[user.uid]===true;
  publish({liked});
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
