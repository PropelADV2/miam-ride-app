# vers 37 : les boulangeries viennent d'abord de notre base Supabase (table places), Overpass en secours
s=open('/mnt/user-data/outputs/Miam ride osm - vers 36.html').read()
JS=r"""<script id="v37">
/* ===== vers 37 : base de lieux Supabase d'abord, Overpass en secours ===== */
const PLACES_DB={url:'https://fnhattfiiragkpgdiqdu.supabase.co',key:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZuaGF0dGZpaXJhZ2twZ2RpcWR1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQxNzQzODgsImV4cCI6MjEwOTc1MDM4OH0.1gkEv8VK24CyWFG0kpAXIGf6ANx0thigAzFB2ST1uUY'};
async function dbRpc(name,body,offset){
 const r=await fetchT(PLACES_DB.url+'/rest/v1/rpc/'+name+'?order=id&limit=1000&offset='+offset,{method:'POST',headers:{'Content-Type':'application/json',apikey:PLACES_DB.key,Authorization:'Bearer '+PLACES_DB.key},body:JSON.stringify(body)},9000);
 if(!r.ok)throw new Error('base '+r.status);return r.json()}
async function dbPlaces(pts,radiusM){
 if(kindCafe())throw new Error('cafés : pas dans la base');
 let name,body;
 if(pts.length===1){name='places_near';body={p_lat:pts[0].lat,p_lng:pts[0].lng,p_radius_m:Math.round(radiusM),p_kind:'bakery'}}
 else{let P=pts;if(P.length>120){const st=Math.ceil(P.length/120);P=P.filter((_,i)=>i%st===0)}name='places_near_path';body={p_pts:P.map(p=>({lat:+p.lat.toFixed(5),lng:+p.lng.toFixed(5)})),p_radius_m:Math.round(radiusM),p_kind:'bakery'}}
 const rows=[];for(let off=0;off<20000;off+=1000){const page=await dbRpc(name,body,off);rows.push(...page);if(page.length<1000)break}
 return osmClean(rows.map(r=>({id:r.id,name:r.name,kind:r.kind==='cafe'?'cafe':'bakery',addr:r.addr||'',lat:r.lat,lng:r.lng,rating:0,reviews:0,hours:r.hours?osmHours(r.hours):null,_h:r.hours||null})))}
{const o0=overpass0;overpass0=async function(pts,radiusM){
  try{OSMP('Recherche des boulangeries…');const L=await dbPlaces(pts,radiusM);if(L&&L.length){S.srcDB=true;return L}}catch(e){try{console.log('base de lieux indisponible : '+e.message)}catch(_){}}
  S.srcDB=false;return o0.apply(this,arguments)}}
</script>
"""
i=s.rindex("</body>");s=s[:i]+JS+s[i:]
open('/mnt/user-data/outputs/Miam ride osm - vers 37.html','w').write(s);print(len(s))
