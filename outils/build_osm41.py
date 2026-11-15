# vers 41 : les partenaires (avantage, fidélité, spécialités) viennent de la base Supabase (vue partners_public),
# modifiables par le boulanger depuis serveur/partenaires.html. Liste de secours intégrée si la base est injoignable.
import re
s=open('/mnt/user-data/outputs/Miam ride osm - vers 40.html',encoding='utf-8').read()
a=s.index('<script id="v40">');b=s.index('</script>',a)+len('</script>')
JS=r"""<script id="v41">
/* ===== vers 41 : partenaires lus dans la base (gérés par le boulanger), liste de secours si la base répond mal ===== */
/* Liste de secours : sert seulement si la table n'existe pas encore ou si la base est injoignable sans copie récente. */
const PARTNER_FALLBACK=[{id:'aux-plaisirs-gourmands',name:'Aux Plaisirs Gourmands',addr:'7 Rue Raymond Berrurier, 78320 Le Mesnil-Saint-Denis',perk:'Un croissant offert',n:10,reward:'un croissant offert',test:true,cats:[],
 hours:'Mo,Tu,Fr 06:30-13:30,15:30-20:00; Th 07:00-13:30,15:30-20:00; Sa,Su 07:00-13:30,16:00-19:00'}];
const PDATA={list:PARTNER_FALLBACK,t:0,src:'secours',keys:new Set(),names:new Set()};
const PTTL=5*60*1000;
const pNorm=t=>(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const pToks=t=>pNorm(t).split(' ').filter(w=>w.length>3&&!/^(boulangerie|patisserie|maison|chez|pains?|artisan)$/.test(w));
const pRow=r=>({id:r.id,name:r.name,addr:r.addr||'',lat:r.lat,lng:r.lng,hours:r.hours||'',perk:r.perk||'',n:r.loy_n||10,reward:r.loy_reward||'',cats:r.cats||[],test:!!r.test});
async function partnersFetch(){
 const r=await fetchT(PLACES_DB.url+'/rest/v1/partners_public?select=*&order=id',{headers:{apikey:PLACES_DB.key,Authorization:'Bearer '+PLACES_DB.key}},6000);
 if(!r.ok)throw new Error('partenaires '+r.status);return(await r.json()).map(pRow)}
async function partnersRefresh(force){
 if(!force&&Date.now()-PDATA.t<PTTL)return;
 let rows=null;
 try{rows=await partnersFetch();PDATA.src='base';try{localStorage.setItem('mr_partners',JSON.stringify({t:Date.now(),rows}))}catch(e){}}
 catch(e){
  try{const c=JSON.parse(localStorage.getItem('mr_partners')||'null');if(c&&c.rows){rows=c.rows;PDATA.src='copie'}}catch(_){}
  if(!rows){rows=PARTNER_FALLBACK;PDATA.src='secours'}}
 PDATA.list=rows;PDATA.t=Date.now();partnersApply()}
function partnersApply(){
 PDATA.names.forEach(n=>{if(LOY[n]&&LOY[n]._p)delete LOY[n]});PDATA.names.clear();
 for(const P of PDATA.list){const old=LOY[P.name];LOY[P.name]={n:P.n,p:(old&&old.p)||0,r:P.reward,_p:1};PDATA.names.add(P.name);if(P.hours){try{HRS[P.name]=osmHours(P.hours)}catch(e){}}}}
async function pCoord(P){
 if(P.lat!=null&&P.lng!=null)return P;
 try{const k='mr_pc_'+pNorm(P.name),h=JSON.parse(localStorage.getItem(k)||'null');if(h&&h.lat){P.lat=h.lat;P.lng=h.lng;return P}}catch(e){}
 try{const r=await fetchT('https://api-adresse.data.gouv.fr/search/?limit=1&q='+encodeURIComponent(P.addr),{},6000);if(r.ok){const F=((await r.json()).features||[])[0];if(F){P.lng=F.geometry.coordinates[0];P.lat=F.geometry.coordinates[1];try{localStorage.setItem('mr_pc_'+pNorm(P.name),JSON.stringify({lat:P.lat,lng:P.lng}))}catch(e){}}}}catch(e){}
 return P}
const pInZone=(P,pts,radiusM)=>pts.some(c=>hav(c,P)*1000<=radiusM+300);
function pMatch(x,P){if(x.kind==='cafe')return false;const a=pNorm(x.name),b=pNorm(P.name);if(a===b)return true;
 if(P.lat==null||hav(x,P)>0.06)return false;if(a.includes(b)||b.includes(a))return true;const ta=pToks(x.name),tb=pToks(P.name);return ta.some(w=>tb.includes(w))}
/* Appliqué après le cache : un partenaire ajouté ou modifié apparaît sans attendre la fin des 24 h du cache. */
{const o1=overpass;overpass=async function(pts,radiusM){
  const L0=await o1.apply(this,arguments),L=L0.filter(x=>!(x.id||'').startsWith('miam/'));
  try{await partnersRefresh()}catch(e){}
  PDATA.keys.forEach(k=>delete PARTNERS[k]);PDATA.keys.clear();
  for(const P of PDATA.list){try{await pCoord(P);
   let q=L.find(x=>pMatch(x,P));
   if(!q&&P.lat!=null&&pInZone(P,pts,radiusM)){q={id:'miam/'+P.id,name:P.name,kind:'bakery',addr:P.addr,lat:P.lat,lng:P.lng,rating:0,reviews:0,hours:P.hours?osmHours(P.hours):null,_h:P.hours||null};L.push(q)}
   if(q){q.name=P.name;if(P.hours&&!q.hours)q.hours=osmHours(P.hours);PARTNERS[q.id]={perk:P.perk+(P.test?' (offre de test)':''),cats:P.cats&&P.cats.length?P.cats:null};PDATA.keys.add(q.id)}
  }catch(e){try{console.log('partenaire : '+e.message)}catch(_){}}}
  return L}}
partnersApply();
</script>"""
s=s[:a]+JS+s[b:]
open('/mnt/user-data/outputs/Miam ride osm - vers 41.html','w',encoding='utf-8').write(s);print(len(s))
