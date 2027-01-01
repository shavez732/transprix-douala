/* Adaptateur de l'interface intégrée : le moteur classique reste la source des règles. */
(function(){
 if(!document.documentElement.classList.contains('tp-embedded'))return;
 const origin=location.origin;
 const send=(type,extra={})=>parent.postMessage({type,...extra},origin);
 const $=id=>document.getElementById(id);
 document.querySelectorAll('.tp-new-interface').forEach(e=>e.hidden=true);
 document.querySelectorAll('.tp-new-interface').forEach(e=>e.style.display='none');
 let routeMap=null, routeLayer=null, routeSeq=0;
 function decode6(str){let i=0,lat=0,lon=0,out=[];function n(){let v=0,shift=0,b;do{b=str.charCodeAt(i++)-63;v|=(b&31)<<shift;shift+=5;}while(b>=32&&i<str.length);return v&1?~(v>>1):v>>1;}while(i<str.length){lat+=n();lon+=n();out.push([lat/1e6,lon/1e6]);}return out;}
 function coords(r){if(!r?.geometry)return [];if(Array.isArray(r.geometry))return r.geometry.flatMap(decode6);if(r.geometry.type==='LineString')return r.geometry.coordinates.map(p=>[p[1],p[0]]);return [];}
 function leaflet(){if(window.L)return Promise.resolve(window.L);return new Promise((resolve,reject)=>{let s=document.createElement('script');s.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';s.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';s.crossOrigin='anonymous';s.onload=()=>resolve(window.L);s.onerror=reject;document.head.appendChild(s);});}
 window.tpAfficherTrace=async function(osrm,valhalla,trip){
  const seq=++routeSeq;let panel=$('tp-route-panel');if(!panel){panel=document.createElement('section');panel.id='tp-route-panel';panel.style.cssText='margin:16px 0;padding:12px;background:white;border-radius:12px';$('resultatBox').appendChild(panel);}
  let fr=true;try{fr=localStorage.getItem('transprix_langue')!=='en';}catch{}
  panel.innerHTML='<strong>'+(fr?'Itinéraire routier':'Driving route')+'</strong><div class="tp-route-controls"></div><div id="tp-route-map" style="height:320px;margin-top:8px;border-radius:8px"></div>';
  if(trip){
   const distances={}; for(const r of [osrm,valhalla]) if(r) distances[r.moteur]={km:r.km,dureeSecondes:r.dureeSecondes};
   send('tp-distance',{trip,distances});
  }
  const choices=[osrm,valhalla].filter(Boolean).flatMap(r=>r.alternatives?.length?r.alternatives:[r]).filter(r=>coords(r).length>1);if(!choices.length){panel.lastChild.textContent=fr?'Tracé indisponible hors connexion.':'Route unavailable offline.';return;}
  try{const L=await leaflet();if(seq!==routeSeq)return;
   if(!document.getElementById('tp-leaflet-css')){const link=document.createElement('link');link.id='tp-leaflet-css';link.rel='stylesheet';link.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';link.integrity='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';link.crossOrigin='anonymous';document.head.appendChild(link);}
   if(routeMap){routeMap.remove();routeMap=null;}routeMap=L.map('tp-route-map');L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors'}).addTo(routeMap);
   const controls=panel.querySelector('.tp-route-controls');
   const external=document.createElement('div');external.className='tp-route-external';panel.appendChild(external);
   function updateExternal(points){
    const a=points[0],b=points[points.length-1];
    const coord=p=>p.map(Number).join(',');
    const osm=new URL('https://www.openstreetmap.org/directions');
    osm.searchParams.set('engine','fossgis_osrm_car');osm.searchParams.set('route',coord(a)+';'+coord(b));
    const google=new URL('https://www.google.com/maps/dir/');
    google.searchParams.set('api','1');google.searchParams.set('origin',coord(a));google.searchParams.set('destination',coord(b));google.searchParams.set('travelmode','driving');
    external.replaceChildren();
    for(const [label,url] of [[fr?'Itinéraire voiture OpenStreetMap':'OpenStreetMap driving directions',osm],[fr?'Itinéraire voiture Google Maps':'Google Maps driving directions',google]]){
     const link=document.createElement('a');link.className='btn secondary';link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';link.textContent=label;external.appendChild(link);
    }
   }
   function draw(r){if(routeLayer)routeLayer.remove();routeLayer=L.layerGroup().addTo(routeMap);const points=coords(r);updateExternal(points);const line=L.polyline(points,{color:'#176ac0',weight:5}).addTo(routeLayer);L.circleMarker(points[0],{color:'green'}).addTo(routeLayer);L.circleMarker(points[points.length-1],{color:'red'}).addTo(routeLayer);routeMap.fitBounds(line.getBounds(),{padding:[20,20]});controls.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.engine===String(choices.indexOf(r)))));}
   choices.forEach(r=>{const b=document.createElement('button');b.type='button';b.dataset.engine=String(choices.indexOf(r));b.textContent=r.moteur+' '+(choices.filter(x=>x.moteur===r.moteur).indexOf(r)+1)+' · '+r.km+' km · '+Math.round(r.dureeSecondes/60)+' min';b.style.margin='4px';b.onclick=()=>draw(r);controls.appendChild(b);});draw(choices[0]);
  }catch(e){if(seq===routeSeq)panel.lastChild.textContent=fr?'Carte indisponible. Vérifiez la connexion.':'Map unavailable. Check your connection.';}
 };
 async function calculateAndSuggest(){
  try{await calculerPrix();if($('actionProposerTarif').style.display!=='none'){$('btnOuvrirPropositionTarif').click();$('formulaireTarifOfficiel').scrollIntoView({block:'start'});}}
  catch(e){console.error(e);}
 }
 function accountState(){
  const u=typeof utilisateurTransPrix!=='undefined'?utilisateurTransPrix:null;
  const p=typeof profilTransPrix!=='undefined'?profilTransPrix:null;
  send('tp-account',{account:u?{name:u.name,email:u.email,contributions:Number(p?.contributionsCount||0),revisions:Number(p?.revisionsCount||0),points:Number(p?.points||0),city:p?.city||"",country:p?.country||""}:null});
 }
 window.addEventListener('tp-account-change',accountState);
 function go(section){
  if(section==='accountLogin'){ouvrirModalCompte('login');return;}
  if(section==='accountEdit'){ouvrirModalCompte('profile');return;}
  if(section==='accountLogout'){deconnecterMembre();return;}

  if(section==='profile'){ouvrirModalCompte(typeof utilisateurTransPrix!=='undefined'&&utilisateurTransPrix?'dashboard':'login');return;}
  if(section==='suggestFare'){calculateAndSuggest();return;}
  if(section==='like'){go('trips');$('btnLikeTransPrix').click();return;}
  if(section==='register'){ouvrirModalCompte('register');return;}
  const id={trips:'titreApp',suggest:'formSuggestion',place:'blocPropositionLieu',support:'boxNumeros',guide:'guideModal',legal:'legalModal'}[section];
  if(section==='guide'||section==='legal'){ouvrirModal(id);return;}
  const el=$(id||'titreApp');if(el){for(let p=el;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;el.scrollIntoView({block:'start'});}
 }
 window.addEventListener('message',async e=>{if(e.origin!==origin||e.source!==parent||!e.data||e.data.type!=='tp-go')return;
  if(e.data.action==='accountRequest'){
   const {requestId,operation,values}=e.data;
   try{
    if(!window.transPrixAuth)throw new Error('Service de compte indisponible. Réessayez dans quelques secondes.');
    if(operation==='login')await window.transPrixAuth.login(String(values.userId||'').trim(),String(values.password||''));
    else if(operation==='register')await window.transPrixAuth.register(values);
    else if(operation==='update')await window.transPrixAuth.updateProfile(values);\n    else if(operation==='verifyRegistration')await window.transPrixAuth.verifyRegistration(values.userId,values.code);\n    else if(operation==='startPasswordRecovery')await window.transPrixAuth.startPasswordRecovery(values.userId,values.recoveryType,values.answer);\n    else if(operation==='resetPassword')await window.transPrixAuth.resetPassword(values.userId,values.code,values.newPassword,values.confirmation);
    else if(operation==='logout')await window.transPrixAuth.logout();
    else if(operation==='like'){const liked=await window.transPrixLike();send('tp-account-result',{requestId,ok:true,liked});return;}
    else throw new Error('Action inconnue');
    send('tp-account-result',{requestId,ok:true});
   }catch(error){send('tp-account-result',{requestId,ok:false,message:window.transPrixAuth?.messageErreur(error)||error.message});}
   return;
  }
  const {section,city,depart,arrivee,lang}=e.data;
  if(lang&&lang!==langueActive)basculerLangue();
  if(!['profile','register','accountLogin','accountEdit','accountLogout'].includes(section))document.querySelectorAll('.modal-backdrop.is-open').forEach(m=>fermerModal(m.id));
  if(city&&$('selectVille')?.querySelector('option[value="'+CSS.escape(city)+'"]')&&$('selectVille').value!==city){$('selectVille').value=city;await changerVille();}
  if(depart!=null)$('searchDepart').value=depart;if(arrivee!=null)$('searchArrivee').value=arrivee;actualiserBoutonsFicheTP();go(section);
 });
 document.addEventListener('change',e=>{if(e.target.id==='selectVille')send('tp-city',{city:e.target.value});});
 ['searchDepart','searchArrivee'].forEach(id=>$(id)?.addEventListener('input',()=>send('tp-trip',{depart:$('searchDepart').value,arrivee:$('searchArrivee').value,city:$('selectVille').value})));
 window.addEventListener('storage',e=>{if(e.key==='transprix_langue'&&(e.newValue==='en'?'en':'fr')!==langueActive)basculerLangue();});
 send('tp-ready');accountState();
})();
