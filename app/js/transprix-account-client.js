/* Client TransPrix Compte — pont POST vers Google Apps Script, partagé par le site classique et la SPA. */
const TP_COMPTE_ENDPOINT="https://script.google.com/macros/s/AKfycbxLiuCoT_K7mQmGY81GvImd_9K4tduO8Xv619P0ywyep0ElnQtvr5i6PqFVYag9yFi2/exec";
const TP_TOKEN_KEY="transprix_compte_session_v1",TP_PROFILE_KEY="transprix_compte_profile_v1";
let frame=null,seq=0,profile=null,token="",listeners=new Set();
const pending=new Map(),origin=location.origin;
function ensureFrame(){if(frame?.isConnected)return frame;frame=document.createElement("iframe");frame.name="tpCompteBridgeFrame";frame.title="Service de compte TransPrix";frame.setAttribute("aria-hidden","true");frame.tabIndex=-1;frame.style.cssText="position:absolute;width:1px;height:1px;border:0;opacity:0;pointer-events:none;left:-10px;top:-10px";document.body.appendChild(frame);return frame;}
function emit(){const state=profile?{userId:profile.userId,name:[profile.prenom,profile.nom].filter(Boolean).join(" "),profile}:null;window.dispatchEvent(new CustomEvent("tp-compte-change",{detail:state}));listeners.forEach(fn=>{try{fn(state)}catch(e){console.warn(e)}});}
function request(action,payload={}){return new Promise((resolve,reject)=>{const f=ensureFrame(),requestId="tp-"+Date.now().toString(36)+"-"+(++seq).toString(36),timer=setTimeout(()=>{pending.delete(requestId);reject(new Error("Le service TransPrix Compte ne répond pas. Vérifie la connexion puis réessaie."))},25000);pending.set(requestId,{resolve,reject,timer});const form=document.createElement("form");form.method="POST";form.action=TP_COMPTE_ENDPOINT;form.target=f.name;form.acceptCharset="UTF-8";form.style.display="none";for(const [name,value] of Object.entries({parentOrigin:origin,requestId,action,payload:JSON.stringify(payload)})){const input=document.createElement("input");input.type="hidden";input.name=name;input.value=String(value);form.appendChild(input)}document.body.appendChild(form);form.submit();form.remove();});}
window.addEventListener("message",event=>{const trustedOrigin=event.origin==="https://script.google.com"||event.origin.endsWith(".googleusercontent.com");if(!trustedOrigin||!frame||event.source!==frame.contentWindow||!event.data||event.data.type!=="tp-account-api-result")return;const p=pending.get(event.data.requestId);if(!p)return;pending.delete(event.data.requestId);clearTimeout(p.timer);const r=event.data.result||{};if(!r.success&&r.error&&!r.code)p.reject(new Error(r.message||"La demande a échoué."));else p.resolve(r);});
function saveSession(t,p){token=String(t||"");profile=p||null;try{if(token)localStorage.setItem(TP_TOKEN_KEY,token);else localStorage.removeItem(TP_TOKEN_KEY);if(profile)localStorage.setItem(TP_PROFILE_KEY,JSON.stringify(profile));else localStorage.removeItem(TP_PROFILE_KEY)}catch(e){console.warn("Stockage local de session indisponible",e)}emit();}
async function restore(){try{token=localStorage.getItem(TP_TOKEN_KEY)||"";const raw=localStorage.getItem(TP_PROFILE_KEY);profile=raw?JSON.parse(raw):null}catch{token="";profile=null}if(!token){emit();return null}try{const r=await request("validateSession",{token});saveSession(token,r.profile);return r.profile}catch{saveSession("",null);return null}}
const ready=restore();
window.addEventListener("storage",event=>{
 if(event.key===TP_TOKEN_KEY||event.key===TP_PROFILE_KEY){
  restore().catch(error=>console.warn("Synchronisation de session TransPrix",error));
 }
});
const api={
 ready:()=>ready,getProfile:()=>profile,getToken:()=>token,
 subscribe(fn){listeners.add(fn);fn(profile?{userId:profile.userId,name:[profile.prenom,profile.nom].filter(Boolean).join(" "),profile}:null);return()=>listeners.delete(fn)},
 async register(data){await ready;return request("register",data)},
 async verifyRegistration(userId,code){await ready;return request("verifyRegistration",{userId,code})},
 async login(userId,password){await ready;const r=await request("login",{userId,password});saveSession(r.token,r.profile);return r},
 async updateProfile(profileData){await ready;if(!token)throw new Error("Connecte-toi pour modifier ton profil.");const r=await request("updateProfile",{token,profile:profileData});saveSession(token,r.profile);return r.profile},
 async syncLike(anonymousLiked){await ready;if(!token)throw new Error("Connecte-toi pour synchroniser ton J’aime.");const r=await request("syncLike",{token,anonymousLiked:anonymousLiked===true});if(r.profile)saveSession(token,r.profile);return r},
 async toggleLike(){await ready;if(!token)throw new Error("Connecte-toi pour gérer le J’aime de ton compte.");const r=await request("toggleLike",{token});if(r.profile)saveSession(token,r.profile);return r},
 async setLike(){await ready;if(!token)throw new Error("Connecte-toi pour associer ton J’aime au compte.");const r=await request("setLike",{token});if(r.profile)saveSession(token,r.profile);return r},
 async refreshSession(){await ready;if(!token)return null;const r=await request("validateSession",{token});if(r.profile)saveSession(token,r.profile);return r.profile||null},
 async getLikeStats(){await ready;return request("getLikeStats")},
 async startPasswordRecovery(userId,recoveryType,answer){await ready;return request("startPasswordRecovery",{userId,recoveryType,answer})},
 async resetPassword(userId,code,newPassword,confirmation){await ready;const r=await request("resetPassword",{userId,code,newPassword,confirmation});if(r.success)saveSession("",null);return r},
 async logout(){await ready;const t=token;saveSession("",null);if(t)try{await request("logout",{token:t})}catch(e){console.warn("Révocation de session différée",e)}}
};
window.transPrixCompte=api;window.transPrixAuth={...api,messageErreur:e=>e?.message||"Une erreur est survenue. Réessaie."};
export default api;
