# vers 40 : premier partenaire réel de test (Aux Plaisirs Gourmands, Le Mesnil-Saint-Denis) : avantage + fidélité
s=open('/mnt/user-data/outputs/Miam ride osm - vers 39.html',encoding='utf-8').read()
JS=r"""<script id="v40">
/* ===== vers 40 : partenaires de test (liste dans l'appli, à remplacer plus tard par la base Supabase) ===== */
/* Offre de test : le commerçant n'a pas encore été contacté. */
const PARTNER_LIST=[{name:'Aux Plaisirs Gourmands',addr:'7 Rue Raymond Berrurier, 78320 Le Mesnil-Saint-Denis',perk:'Un croissant offert',n:10,reward:'un croissant offert',test:true,
 hours:'Mo,Tu,Fr 06:30-13:30,15:30-20:00; Th 07:00-13:30,15:30-20:00; Sa,Su 07:00-13:30,16:00-19:00'}];
const pNorm=t=>(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
async function pCoord(P){
 if(P.lat!=null)return P;
 try{const k='mr_pc_'+pNorm(P.name),h=JSON.parse(localStorage.getItem(k)||'null');if(h&&h.lat){P.lat=h.lat;P.lng=h.lng;return P}}catch(e){}
 try{const r=await fetchT('https://api-adresse.data.gouv.fr/search/?limit=1&q='+encodeURIComponent(P.addr),{},6000);if(r.ok){const F=((await r.json()).features||[])[0];if(F){P.lng=F.geometry.coordinates[0];P.lat=F.geometry.coordinates[1];try{localStorage.setItem('mr_pc_'+pNorm(P.name),JSON.stringify({lat:P.lat,lng:P.lng}))}catch(e){}}}}catch(e){}
 return P}
function pInZone(P,pts,radiusM){return pts.some(c=>hav(c,P)*1000<=radiusM+300)}
PARTNER_LIST.forEach(P=>{LOY[P.name]={n:P.n,p:0,r:P.reward};if(P.hours)HRS[P.name]=osmHours(P.hours)});
{const o1=overpass0;overpass0=async function(pts,radiusM){
  const L=await o1.apply(this,arguments);
  for(const P of PARTNER_LIST){try{await pCoord(P);
   const nm=pNorm(P.name);let q=L.find(x=>pNorm(x.name)===nm||(P.lat!=null&&x.kind!=='cafe'&&hav(x,P)<0.12&&/plaisir|gourmand/.test(pNorm(x.name))));
   if(!q&&P.lat!=null&&pInZone(P,pts,radiusM)){q={id:'miam/'+nm.replace(/ /g,'-'),name:P.name,kind:'bakery',addr:P.addr,lat:P.lat,lng:P.lng,rating:0,reviews:0,hours:P.hours?osmHours(P.hours):null,_h:P.hours||null};L.push(q)}
   if(q){q.name=P.name;PARTNERS[q.id]={perk:P.perk+(P.test?' (offre de test)':'')}}
  }catch(e){try{console.log('partenaire : '+e.message)}catch(_){}}}
  return L}}
</script>
"""
i=s.rindex("</body>");s=s[:i]+JS+s[i:]
open('/mnt/user-data/outputs/Miam ride osm - vers 40.html','w',encoding='utf-8').write(s);print(len(s))
