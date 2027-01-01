import {tr} from "./i18n.js";

// Le module Compte de la SPA ne se connecte plus à Firebase.
// Les comptes membres sont désactivés dans cette interface.
// Les statistiques publiques et la présence relèvent d'autres services.
let listener=()=>{},state=null;
export function watchAccount(fn){listener=fn;fn(state);return ()=>{if(listener===fn)listener=()=>{};};}
export function accountAction(){
 return Promise.reject(new Error(tr("Cette fonction est temporairement indisponible dans la SPA.","This feature is temporarily unavailable in the SPA.")));
}
