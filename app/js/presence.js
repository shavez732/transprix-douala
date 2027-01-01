// Présence visiteurs SPA : aucun Firebase Auth ni compte anonyme requis.
const config={apiKey:"AIzaSyCxhzHkagTtIEcBDOshZIXhuGsIDNx-UM",databaseURL:"https://transprix-cameroun-default-rtdb.europe-west1.firebasedatabase.app",projectId:"transprix-cameroun",storageBucket:"transprix-cameroun.firebasestorage.app",messagingSenderId:"364045909556",appId:"1:364045909556:web:16b08ede2c4da1e33c5461"};
const visitorKey="transprix_visitor_id_v1",TTL=90000,HEARTBEAT=30000;
function visitorId(){try{let id=localStorage.getItem(visitorKey);if(!id){id=crypto.randomUUID();localStorage.setItem(visitorKey,id);}return id;}catch{return "visitor-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);}}
export function startPresence(onCount){
 let stopped=false,dbApi,db,connected=false,snapshot=null,offset=0,heartbeat=null,currentRef=null,connectionOff=null,tick=null,lastPublished=Symbol("unset");
 const visitor=visitorId(),tabId=globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
 const publish=()=>{if(stopped)return;let count=null;if(connected&&snapshot!==null){const now=Date.now()+offset;count=Object.values(snapshot).filter(conns=>conns&&typeof conns==="object"&&Object.values(conns).some(c=>c&&typeof c.lastSeen==="number"&&now-c.lastSeen<TTL&&now-c.lastSeen>=-5000)).length;}if(count===lastPublished)return;lastPublished=count;onCount(count);};
 const clearBeat=()=>{if(heartbeat!==null)clearInterval(heartbeat);heartbeat=null;};
 (async()=>{
  const appApi=await import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js");
  const databaseApi=await import("https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js");
  if(stopped)return;
  const app=appApi.getApps().find(x=>x.name==="[DEFAULT]")||appApi.initializeApp(config);
  dbApi=databaseApi;db=databaseApi.getDatabase(app);
  databaseApi.onValue(databaseApi.ref(db,".info/serverTimeOffset"),s=>{offset=Number(s.val())||0;publish();},()=>{});
  databaseApi.onValue(databaseApi.ref(db,"presence"),s=>{snapshot=s.val()||{};publish();},()=>{snapshot=null;publish();});
  tick=setInterval(publish,5000);
  connectionOff=databaseApi.onValue(databaseApi.ref(db,".info/connected"),async s=>{
   connected=s.val()===true;clearBeat();publish();
   if(!connected){currentRef=null;return;}
   const r=databaseApi.ref(db,"presence/"+visitor+"/"+tabId);
   try{
    await databaseApi.onDisconnect(r).remove();
    if(stopped||!connected)return;
    const now=Date.now()+offset;
    await databaseApi.set(r,{connectedAt:now,lastSeen:now});
    if(stopped||!connected){databaseApi.remove(r).catch(()=>{});return;}
    currentRef=r;
    heartbeat=setInterval(()=>{if(!stopped&&connected)databaseApi.update(r,{lastSeen:Date.now()+offset}).catch(()=>{});},HEARTBEAT);
   }catch(error){console.warn("Présence visiteurs SPA",error);publish();}
  },error=>{console.warn("Connexion présence SPA",error);connected=false;publish();});
 })().catch(error=>{console.warn("Initialisation présence SPA",error);publish();});
 return ()=>{stopped=true;clearBeat();if(tick!==null)clearInterval(tick);if(connectionOff)connectionOff();if(currentRef&&dbApi)dbApi.remove(currentRef).catch(()=>{});};
}
