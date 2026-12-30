import {tr} from "./i18n.js";
// Compte natif SPA : même projet Firebase et mêmes chemins de données que le site classique.
const config={apiKey:'AIzaSyCxhzHkHagTtIEcBDOshZIXhuGsIDNx-UM',authDomain:'transprix-cameroun.firebaseapp.com',databaseURL:'https://transprix-cameroun-default-rtdb.europe-west1.firebasedatabase.app',projectId:'transprix-cameroun',storageBucket:'transprix-cameroun.firebasestorage.app',messagingSenderId:'364045909556',appId:'1:364045909556:web:16b08ede2c4da1e33c5461'};
let listener=()=>{}, state=undefined, service=null;
let stats={visits:null,online:null,likes:null,liked:false};
const statsListeners=new Set();
export function watchStats(fn){statsListeners.add(fn);fn(stats);return ()=>statsListeners.delete(fn);}
function publishStats(patch){stats={...stats,...patch};for(const fn of statsListeners)fn(stats);}

export function watchAccount(fn){listener=fn;if(state!==undefined)fn(state);}
function publish(value){state=value;listener(value);}
const pendingEmail='transprix_email_link',pendingProfile='transprix_pending_profile',pendingAction='transprix_email_action';
const tx=tr;
function accountError(fr,en){const e=new Error(tx(fr,en));e.transprixLocalized=true;return e;}
const messages={
 'auth/invalid-email':['Adresse e-mail invalide.','Invalid email address.'],
 'auth/expired-action-code':['Lien expiré. Demandez un nouveau lien.','This link has expired. Request a new one.'],
 'auth/invalid-action-code':['Lien invalide ou déjà utilisé.','This link is invalid or has already been used.'],
 'auth/network-request-failed':['Connexion réseau impossible.','Network connection failed.'],
 'auth/too-many-requests':['Trop de tentatives. Réessayez plus tard.','Too many attempts. Try again later.'],
 'auth/operation-not-allowed':['Connexion par lien e-mail non activée.','Email-link sign-in is not enabled.'],
 'auth/unauthorized-continue-uri':['Adresse de retour non autorisée dans Firebase.','The return URL is not authorized in Firebase.'],
 'auth/credential-already-in-use':['Cette adresse est déjà associée à un compte.','This email address is already linked to an account.']
};
function error(e){
 if(e?.transprixLocalized)return e;
 const pair=messages[e?.code];
 const localized=new Error(pair?tx(...pair):e?.code?tx('Service de compte indisponible. Réessayez plus tard.','Account service is unavailable. Try again later.'):tx('Service de compte indisponible.','Account service is unavailable.'));
 localized.transprixLocalized=true;return localized;
}
async function init(){
 const [app,auth]=await Promise.all([import('https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js')]);
 // Le site classique utilise l’application Firebase par défaut. Le même nom
 // est nécessaire pour retrouver sa persistance Auth lors du changement d’interface.
 const a=app.getApps().find(x=>x.name==='[DEFAULT]')||app.initializeApp(config),u=auth.getAuth(a);
 let dbApi=null,d=null;
 // La base de données est initialisée en parallèle, sans retarder la restauration
 // de Firebase Auth ni l'affichage de l'identité déjà connectée.
 const dbReady=import('https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js').then(api=>{dbApi=api;d=api.getDatabase(a);return true;});
 dbReady.catch(e=>console.warn('Base de données TransPrix indisponible ; authentification conservée.',e));
 // Les deux interfaces utilisent la persistance locale du même projet Firebase.
 // Dans un navigateur, Firebase utilise déjà LOCAL par défaut ; si le réglage
 // explicite échoue (stockage momentanément indisponible), ne pas abandonner
 // l'écoute d'authentification ni faire disparaître une session restaurable.
 const persistenceReady=auth.setPersistence(u,auth.browserLocalPersistence).catch(e=>{
  console.warn('Persistance locale Firebase non reconfigurée ; conservation de la session existante.',e);
 });
 const ready=()=>new Promise(resolve=>{
  let off=()=>{};
  off=auth.onAuthStateChanged(u,user=>{off();resolve(user);});
 });
 let anonymousSignIn=null;
 const ensureAnonymous=async()=>{
  await persistenceReady;
  if(u.currentUser)return u.currentUser;
  if(!anonymousSignIn)anonymousSignIn=auth.signInAnonymously(u).then(result=>result.user).finally(()=>{anonymousSignIn=null;});
  return anonymousSignIn;
 };
 const read=async uid=>{await dbReady;return (await dbApi.get(dbApi.ref(d,'users/'+uid))).val()||{};};
 const save=async (uid,values)=>{await dbReady;const old=await read(uid);const profile={...old,...values,email:u.currentUser?.email||old.email||'',updatedAt:Date.now()};if(!profile.createdAt)profile.createdAt=Date.now();await dbApi.update(dbApi.ref(d,'users/'+uid),profile);return profile;};
 let accountReadGeneration=0;
 const show=async user=>{
  const generation=++accountReadGeneration;
  if(!user||user.isAnonymous){publish(null);return;}
  const base={name:user.displayName||'',email:user.email||'',city:'',country:'',phone:'',contributions:0,revisions:0,points:0};
  // L'identité Firebase est affichée dès sa restauration : une lecture lente ou
  // indisponible de la fiche ne doit jamais faire apparaître le membre déconnecté.
  publish(base);
  try{
   const p=await read(user.uid);
   if(generation!==accountReadGeneration||u.currentUser?.uid!==user.uid)return;
   publish({...base,name:p.name||base.name,email:user.email||p.email||base.email,city:p.city||'',country:p.country||'',phone:p.phone||p.telephone||'',contributions:Number(p.contributionsCount||0),revisions:Number(p.revisionsCount||0),points:Number(p.points||0)});
  }catch(e){console.warn('Profil TransPrix indisponible ; session Firebase conservée.',e);}
 };
 // Même compteur et même fenêtre de 30 minutes que le site classique.
 const visitKey='transprix_last_counted_visit_v2';
 const countVisit=async()=>{await dbReady;let count=true;const now=Date.now();try{const last=Number(localStorage.getItem(visitKey)||0);count=!last||now-last>=30*60*1000;if(count)localStorage.setItem(visitKey,String(now));}catch{}if(count)await dbApi.runTransaction(dbApi.ref(d,'stats/totalVisits'),v=>(Number(v)||0)+1);};
 // Même présence que le classique : une connexion par onglet, signal toutes
 // les 30 s, expiration à 90 s et comptage par UID (pas par onglet).
 const TTL=90000, HEARTBEAT=30000;
 let connected=false, snapshot=null, offset=0, heartbeat=null, presenceOff=null, presenceRef=null, generation=0, connectionGeneration=0;
 const refresh=()=>{
  if(!connected||snapshot===null){publishStats({online:null});return;}
  const now=Date.now()+offset;
  const count=Object.values(snapshot).filter(connections=>connections&&typeof connections==='object'&&Object.values(connections).some(c=>c&&typeof c.lastSeen==='number'&&now-c.lastSeen<TTL&&now-c.lastSeen>=-5000)).length;
  publishStats({online:count});
 };
 dbReady.then(()=>{
  dbApi.onValue(dbApi.ref(d,'stats/totalVisits'),s=>publishStats({visits:Number(s.val()||0)}),()=>publishStats({visits:null}));
  dbApi.onValue(dbApi.ref(d,'.info/serverTimeOffset'),s=>{offset=Number(s.val())||0;refresh();});
  dbApi.onValue(dbApi.ref(d,'presence'),s=>{snapshot=s.val()||{};refresh();},()=>{snapshot=null;refresh();});
  dbApi.onValue(dbApi.ref(d,'stats/likes'),s=>{const v=s.val()||{};publishStats({likes:Object.values(v).filter(x=>x===true).length,liked:!!u.currentUser&&v[u.currentUser.uid]===true});},()=>publishStats({likes:null,liked:false}));
 }).catch(()=>{publishStats({visits:null,online:null,likes:null,liked:false});});
 const clearHeartbeat=()=>{if(heartbeat!==null)clearInterval(heartbeat);heartbeat=null;};
 const stop=async()=>{
  ++generation;clearHeartbeat();
  if(presenceOff){presenceOff();presenceOff=null;}
  const r=presenceRef;presenceRef=null;
  // Le nettoyage distant est facultatif : ne jamais attendre le réseau pour
  // libérer le compte ou relancer la présence. onDisconnect assure le secours.
  if(r&&dbApi&&d)dbApi.remove(r).catch(e=>console.warn('Nettoyage présence',e));
 };
 const presence=async user=>{
  await dbReady;
  const stopping=stop(),g=generation;await stopping;
  if(g!==generation||!user||u.currentUser?.uid!==user.uid)return;
  presenceOff=dbApi.onValue(dbApi.ref(d,'.info/connected'),async snap=>{
   if(g!==generation)return;
   connected=snap.val()===true;refresh();clearHeartbeat();
   const attempt=++connectionGeneration;
   if(!connected){presenceRef=null;return;}
   if(u.currentUser?.uid!==user.uid)return;
   const id=globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
   const r=dbApi.ref(d,'presence/'+user.uid+'/'+id);
   const active=()=>g===generation&&attempt===connectionGeneration&&connected&&u.currentUser?.uid===user.uid;
   try{
    await dbApi.onDisconnect(r).remove();
    if(!active())return;
    const now=Date.now()+offset;
    await dbApi.set(r,{connectedAt:now,lastSeen:now});
    if(!active()){try{await dbApi.remove(r);}catch{}return;}
    presenceRef=r;
    heartbeat=setInterval(()=>{if(active())dbApi.update(r,{lastSeen:Date.now()+offset}).catch(e=>console.warn('Signal présence',e));},HEARTBEAT);
   }catch(e){console.warn('Présence TransPrix',e);if(active())publishStats({online:null});}
  },e=>{connected=false;clearHeartbeat();refresh();console.warn('Connexion présence',e);});
 };
 // Actualiser aussi lorsque les signaux expirent sans nouvel événement Firebase.
 setInterval(refresh,5000);
 const migrate=async(from,to)=>{if(from===to)return;await dbReady;await dbApi.runTransaction(dbApi.ref(d,'stats/likes'),v=>{if(!v||v[from]!==true)return;const n={...v};n[to]=true;delete n[from];return n;});};
 const url=new URL(location.href);
 if(auth.isSignInWithEmailLink(u,url.href)){
  await persistenceReady;
  const email=localStorage.getItem(pendingEmail)||window.prompt(tx('Confirmez votre adresse e-mail pour terminer la connexion :','Confirm your email address to complete sign-in:'));
  if(email){
   const action=localStorage.getItem(pendingAction)||'login';
   let profile=null;
   try{profile=JSON.parse(localStorage.getItem(pendingProfile)||'null');}catch{profile=null;}
   let before=await ready();
   try{
    if(action==='register'&&!before)before=await ensureAnonymous();
    // Même garde-fou que le site classique : l'inscription doit rattacher
    // le lien e-mail à la session anonyme qui a initié le formulaire.
    let result;
    if(action==='register'){
     if(!before?.isAnonymous)throw accountError('Session d’inscription indisponible. Recommencez l’inscription.','Registration session unavailable. Please start again.');
     result=await auth.linkWithCredential(before,auth.EmailAuthProvider.credentialWithLink(email.trim(),url.href));
    }else{
     // Le classique ferme explicitement la session anonyme avant le login.
     // On garde son UID pour transférer ensuite son J’aime au compte membre.
     if(before?.isAnonymous){await stop();await auth.signOut(u);}
     result=await auth.signInWithEmailLink(u,email.trim(),url.href);
     if(auth.getAdditionalUserInfo(result)?.isNewUser){
      try{await auth.deleteUser(result.user);}finally{if(u.currentUser)await auth.signOut(u);}
      throw accountError('Aucun compte associé à cette adresse.','No account is associated with this address.');
     }
     if(before?.isAnonymous)try{await migrate(before.uid,result.user.uid);}catch(e){console.warn('Migration du like',e);}
    }
    if(action==='register'&&profile)await save(result.user.uid,profile);
    [pendingEmail,pendingProfile,pendingAction].forEach(k=>localStorage.removeItem(k));
    history.replaceState({},document.title,location.pathname+'#/profile');
   }catch(e){alert(error(e).message);}
  }
 }
 let first=true,resolveInitialAuth;
 const initialAuthReady=new Promise(resolve=>{resolveInitialAuth=resolve;});
 auth.onAuthStateChanged(u,async user=>{
  try{
   if(first){first=false;resolveInitialAuth(user);countVisit().catch(e=>console.warn('Compteur visites',e));}
   publishStats({liked:false});
   if(user){
    dbReady.then(()=>dbApi.get(dbApi.ref(d,'stats/likes/'+user.uid))).then(s=>{if(u.currentUser?.uid===user.uid)publishStats({liked:s.val()===true});}).catch(()=>{});
    presence(user).catch(e=>console.warn('Présence TransPrix',e));
   }else{
    stop().catch(e=>console.warn('Arrêt présence TransPrix',e));
   }
   await show(user);
  }catch(e){if(first){first=false;resolveInitialAuth(u.currentUser||null);}console.warn('Compte TransPrix',e);}
 });
 // Ne pas rendre les actions disponibles avant la restauration de l'état Firebase.
 await initialAuthReady;
 return async (operation,values={})=>{
  if(operation==='login'||operation==='register'){
   await persistenceReady;
   if(operation==='register')await ensureAnonymous();
   const email=String(values.email||'').trim().toLowerCase();
   localStorage.setItem(pendingEmail,email);localStorage.setItem(pendingAction,operation);if(operation==='register')localStorage.setItem(pendingProfile,JSON.stringify(values));else localStorage.removeItem(pendingProfile);
   await auth.sendSignInLinkToEmail(u,email,{url:location.origin+location.pathname,handleCodeInApp:true});return {};
  }
  const user=u.currentUser;
  if(operation==='logout'){await persistenceReady;await stop();await auth.signOut(u);await ensureAnonymous();return {};}
  if(operation==='like'){const activeUser=user||await ensureAnonymous();await dbReady;const result=await dbApi.runTransaction(dbApi.ref(d,'stats/likes'),v=>{const n=v&&typeof v==='object'?{...v}:{};if(n[activeUser.uid]===true)delete n[activeUser.uid];else n[activeUser.uid]=true;return n;});return {liked:result.snapshot.val()?.[activeUser.uid]===true};}
  if(!user||user.isAnonymous)throw accountError('Connexion requise.','Sign-in required.');
  if(operation==='update'){await save(user.uid,values);await show(user);return {};}
  throw accountError('Action inconnue.','Unknown action.');
 };
}
// Une seule initialisation partagée par toutes les actions du module. En cas
// d'échec transitoire, la promesse est libérée pour permettre une nouvelle tentative.
export function startAccount(){
 if(!service)service=init().catch(e=>{service=null;console.warn('Compte TransPrix indisponible',e);throw e;});
 return service;
}
export async function accountAction(operation,values){try{const action=await startAccount();return await action(operation,values);}catch(e){throw error(e);}}
