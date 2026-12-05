/* ===== vers 70 : guidage GPS et mode hors ligne ===== */
const GD={on:false,sim:null,watch:null,wl:null,voice:true,zoom:1,plan:null,s:0,off:0,offN:0,said:{},vis:{},last:null,speed:0,hd:0,acc:0,lastT:0,fix:null,pauseOpen:null,done:false};
const GZ=[150,300,600,1200],GKEY='mr_offl',gR=Math.PI/180;
const gj=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const gset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const gE=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const gKm=m=>m<950?(Math.max(10,Math.round(m/10)*10))+' m':(m/1000).toFixed(m<10000?1:0).replace('.',',')+' km';
const gDur=min=>min>=60?Math.floor(min/60)+' h '+String(Math.round(min%60)).padStart(2,'0'):Math.max(1,Math.round(min))+' min';
const gClock=d=>String(d.getHours()).padStart(2,'0')+'h'+String(d.getMinutes()).padStart(2,'0');
/* ---------- géométrie : tout en mètres autour du départ ---------- */
function gProj(lat0,lng0){const kx=Math.cos(lat0*gR)*111320;return{x:(lng)=>(lng-lng0)*kx,y:(lat)=>(lat-lat0)*110540,lng:(x)=>lng0+x/kx,lat:(y)=>lat0+y/110540}}
function gRDP(P,tol){const n=P.length;if(n<3)return P.map((p,i)=>i);const keep=new Uint8Array(n);keep[0]=keep[n-1]=1;const st=[[0,n-1]];
 while(st.length){const[a,b]=st.pop();let md=0,mi=-1;const ax=P[a][0],ay=P[a][1],bx=P[b][0],by=P[b][1],dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy;
  for(let i=a+1;i<b;i++){let t=L?((P[i][0]-ax)*dx+(P[i][1]-ay)*dy)/L:0;t=Math.max(0,Math.min(1,t));const ex=ax+t*dx-P[i][0],ey=ay+t*dy-P[i][1],d=ex*ex+ey*ey;if(d>md){md=d;mi=i}}
  if(md>tol*tol&&mi>0){keep[mi]=1;st.push([a,mi],[mi,b])}}
 const out=[];for(let i=0;i<n;i++)if(keep[i])out.push(i);return out}
function gBuild(raw){ // raw={title,km,pts:[[lat,lng]],pauses:[{n,a,lat,lng,gift,adv}]}
 const lat0=raw.pts[0][0],lng0=raw.pts[0][1],pr=gProj(lat0,lng0);
 const XY=raw.pts.map(p=>[pr.x(p[1]),pr.y(p[0])]);const idx=gRDP(XY,3);const P=idx.map(i=>XY[i]);
 const cum=[0];for(let i=1;i<P.length;i++)cum.push(cum[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
 const pl={raw,pr,P,cum,L:cum[cum.length-1]};
 pl.pauses=(raw.pauses||[]).map(b=>{const x=pr.x(b.lng),y=pr.y(b.lat),sn=gSnap(pl,x,y,0,true);return Object.assign({},b,{x,y,s:sn.s})}).sort((a,b)=>a.s-b.s);
 pl.mans=gMans(pl);return pl}
function gPosAt(pl,s){const{P,cum}=pl;s=Math.max(0,Math.min(pl.L,s));let lo=0,hi=cum.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(cum[m]<=s)lo=m;else hi=m}
 const sg=cum[hi]-cum[lo]||1,t=(s-cum[lo])/sg;return[P[lo][0]+(P[hi][0]-P[lo][0])*t,P[lo][1]+(P[hi][1]-P[lo][1])*t,lo]}
const gAng=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1])/gR; // 0 = nord, sens horaire
const gNorm=a=>{a%=360;if(a>180)a-=360;if(a<=-180)a+=360;return a};
function gMans(pl){const{P,cum,L}=pl,cand=[];
 for(let i=1;i<P.length-1;i++){const s=cum[i];if(s<25||s>L-25)continue;const a=gPosAt(pl,s-35),c=gPosAt(pl,s+35),d=gNorm(gAng(P[i],c)-gAng(a,P[i]));if(Math.abs(d)>=35)cand.push({s,d:Math.abs(d)})}
 const groups=[];cand.forEach(c=>{const g=groups[groups.length-1];if(g&&c.s-g[g.length-1].s<50)g.push(c);else groups.push([c])});
 const out=groups.map(g=>{const best=g.reduce((a,b)=>b.d>a.d?b:a),s=best.s,a=gPosAt(pl,s-40),b=gPosAt(pl,s),c=gPosAt(pl,s+40),d=gNorm(gAng(b,c)-gAng(a,b));return{s,d}}).filter(m=>Math.abs(m.d)>=35);
 // fusionner deux virages à moins de 50 m (double virage)
 const res=[];out.forEach(m=>{const l=res[res.length-1];if(l&&m.s-l.s<50&&Math.sign(l.d)===Math.sign(m.d)){l.d=gNorm(l.d+m.d);l.s=(l.s+m.s)/2}else res.push(m)});
 res.forEach(m=>{const a=Math.abs(m.d),side=m.d>0?'droite':'gauche';m.side=side;
  if(a>=150){m.k='uturn';m.t='Fais demi-tour';m.v='fais demi-tour'}
  else if(a>=120){m.k='sharp';m.t='Tourne franchement à '+side;m.v='tourne franchement à '+side}
  else if(a>=65){m.k='turn';m.t='Tourne à '+side;m.v='tourne à '+side}
  else{m.k='slight';m.t='Légèrement à '+side;m.v='serre légèrement à '+side}});
 res.push({s:L,d:0,k:'end',t:'Arrivée',v:'tu es arrivé',side:''});return res}
function gSnap(pl,x,y,lastS,global){const{P,cum}=pl;let best=null;
 for(let i=0;i<P.length-1;i++){const ax=P[i][0],ay=P[i][1],dx=P[i+1][0]-ax,dy=P[i+1][1]-ay,L2=dx*dx+dy*dy;let t=L2?((x-ax)*dx+(y-ay)*dy)/L2:0;t=Math.max(0,Math.min(1,t));
  const px=ax+t*dx,py=ay+t*dy,lat=Math.hypot(x-px,y-py),s=cum[i]+t*Math.sqrt(L2),pen=global||(s>=lastS-80&&s<=lastS+2500)?0:150,c=lat+pen;
  if(!best||c<best.c)best={c,lat,s,x:px,y:py,i}}
 return best}
/* ---------- plan courant et sorties enregistrées ---------- */
function gCurRaw(){try{const R=(typeof S!=='undefined')&&(S.routeG||S.loopG);if(!R||!R.path||R.path.length<2)return null;
 const c=S.cur||{},pauses=[];(c.P||[]).forEach(b=>{const g=b&&b[9];if(g&&isFinite(g.lat)&&isFinite(g.lng)){pauses.push({n:b[0],a:b[1]||'',lat:g.lat,lng:g.lng,gift:!!b[6]})}});
 return{id:'g'+Date.now(),ts:Date.now(),title:(S.sumt||'Mon tracé'),km:R.km||c.km||0,pts:gThin(R.path.map(p=>[+p.lat.toFixed(5),+p.lng.toFixed(5)])),pauses}}catch(e){return null}}
function gThin(pts){if(pts.length<=2500)return pts;const out=[],st=pts.length/2500;for(let i=0;i<2500;i++)out.push(pts[Math.floor(i*st)]);out.push(pts[pts.length-1]);return out}
const gSaved=()=>gj(GKEY,[]);
function gSave(raw){const L=gSaved().filter(r=>!(r.title===raw.title&&Math.abs(r.km-raw.km)<.3));L.unshift(raw);while(L.length>5)L.pop();if(!gset(GKEY,L)){L.length=Math.min(L.length,2);gset(GKEY,L)}return L}
/* ---------- interface ---------- */
function gUI(){let O=document.getElementById('gd');if(O)return O;
 document.querySelector('.app').insertAdjacentHTML('beforeend','<div id="gd" role="dialog" aria-label="Guidage" hidden></div>');return document.getElementById('gd')}
function gArrow(m,sz){const d=m&&m.k!=='end'?m.d:0,r=34,ang=d*gR,ex=50+Math.sin(ang)*r,ey=50-Math.cos(ang)*r;
 if(m&&m.k==='end')return`<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" aria-hidden="true"><path d="M30 78V24l40 14-40 14" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
 const hx=Math.sin(ang+2.5)*16,hy=-Math.cos(ang+2.5)*16,jx=Math.sin(ang-2.5)*16,jy=-Math.cos(ang-2.5)*16;
 return`<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" aria-hidden="true"><path d="M50 92V50L${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M${(ex+hx).toFixed(1)} ${(ey+hy).toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}L${(ex+jx).toFixed(1)} ${(ey+jy).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
function gOpenLauncher(){const cur=gCurRaw(),L=gSaved(),off=navigator.onLine===false;
 const row=(r,k)=>`<div class="gdl"><div><b>${gE(r.title)}</b><small>${Math.round(r.km)} km · ${(r.pauses||[]).length} pause${(r.pauses||[]).length>1?'s':''} · ${new Date(r.ts).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}</small></div><div class="gdla"><button type="button" class="gdb y" data-gs="${k}">Démarrer</button><button type="button" class="gdb" data-gx="${k}" aria-label="Supprimer ${gE(r.title)}">Suppr.</button></div></div>`;
 const html=`<h3>Guidage GPS</h3><p class="gdn">${off?'<b>Tu es hors ligne.</b> ':''}Le guidage fonctionne sans réseau : il utilise seulement le GPS de ton téléphone et le tracé enregistré.</p>
  ${cur?`<div class="gdl gdcur"><div><b>${gE(cur.title)}</b><small>Tracé actuel · ${Math.round(cur.km)} km · ${cur.pauses.length} pause${cur.pauses.length>1?'s':''}</small></div><div class="gdla"><button type="button" class="gdb y" data-gc="1">Démarrer</button></div></div><p class="gdn">Démarrer enregistre aussi ce tracé sur ton téléphone pour le refaire sans réseau.</p>`:(L.length?'':'<p class="gdn">Génère d’abord un tracé sur l’accueil.</p>')}
  ${L.length?`<h4>Sorties enregistrées sur ce téléphone</h4>${L.map(row).join('')}`:''}
  <p class="gdn">Le fond de carte détaillé n’est pas encore téléchargé : en hors ligne, tu vois ton tracé, tes pauses et ta position.</p><button type="button" class="o" data-a="x">Fermer</button>`;
 sheet(html,S2=>{S2.querySelectorAll('[data-a]').forEach(b=>b.onclick=closeSheet);
  const c=S2.querySelector('[data-gc]');if(c)c.onclick=()=>{gSave(cur);closeSheet();gdStart(cur);gRowRefresh()};
  S2.querySelectorAll('[data-gs]').forEach(b=>b.onclick=()=>{const r=gSaved()[+b.dataset.gs];closeSheet();if(r)gdStart(r)});
  S2.querySelectorAll('[data-gx]').forEach(b=>b.onclick=()=>{const l=gSaved();l.splice(+b.dataset.gx,1);gset(GKEY,l);gOpenLauncher();gRowRefresh()})})}
function gdStart(raw){if(!raw||!raw.pts||raw.pts.length<2)return;const pl=gBuild(raw);Object.assign(GD,{on:true,plan:pl,s:0,off:0,offN:0,said:{},vis:{},last:null,speed:0,hd:0,acc:0,pauseOpen:null,done:false,fix:null,zoom:1,msg:'',lastT:0});
 const O=gUI();O.hidden=false;gDraw();gGps();try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(w=>GD.wl=w).catch(()=>{})}catch(e){}
 gSay('Guidage démarré. '+gKm(pl.L)+' à parcourir.')}
function gdStop(){GD.on=false;if(GD.watch!=null)try{navigator.geolocation.clearWatch(GD.watch)}catch(e){}GD.watch=null;clearInterval(GD.sim&&GD.sim.t);GD.sim=null;try{GD.wl&&GD.wl.release()}catch(e){}GD.wl=null;try{speechSynthesis.cancel()}catch(e){}const O=document.getElementById('gd');if(O)O.hidden=true}
function gSay(t){if(!GD.voice||!t)return;try{if(!('speechSynthesis' in window))return;const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';u.rate=1;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function gGps(){GD.gpsErr='';if(!navigator.geolocation){GD.gpsErr='Localisation indisponible sur cet appareil.';return}
 try{GD.watch=navigator.geolocation.watchPosition(p=>{if(GD.sim)return;gFix(p.coords.latitude,p.coords.longitude,p.coords.accuracy,p.coords.speed,p.coords.heading,p.timestamp)},e=>{GD.gpsErr=e.code===1?'Autorise la localisation pour utiliser le guidage.':'Position GPS introuvable pour l’instant…';gDraw()},{enableHighAccuracy:true,maximumAge:1000,timeout:20000})}catch(e){GD.gpsErr='Localisation indisponible.'}}
/* ---------- une position arrive ---------- */
function gFix(lat,lng,acc,spd,hd,ts){const pl=GD.plan;if(!GD.on||!pl)return;GD.gpsErr='';const x=pl.pr.x(lng),y=pl.pr.y(lat),now=ts||Date.now();
 if(GD.fix){const dx=x-GD.fix.x,dy=y-GD.fix.y,dd=Math.hypot(dx,dy),dt=Math.max(.2,(now-GD.fix.t)/1000);
  if(spd==null||!isFinite(spd))spd=dd/dt;if((hd==null||!isFinite(hd))&&dd>4)hd=gAng([GD.fix.x,GD.fix.y],[x,y]);
  if(dd>2||spd>1)GD.speed=GD.speed?GD.speed*.7+spd*.3:spd}
 if(hd!=null&&isFinite(hd))GD.hd=hd;GD.acc=acc||0;GD.fix={x,y,t:now};
 const sn=gSnap(pl,x,y,GD.s,false),tol=Math.max(45,(acc||0)*1.5);
 if(sn.lat>tol){GD.offN++;if(GD.offN>=3){GD.off=sn.lat;GD.snap=sn}}else{if(GD.off){GD.said.back=0;gSay('Tu es revenu sur le tracé.')}GD.offN=0;GD.off=0;GD.snap=sn;if(sn.s>GD.s-80)GD.s=Math.max(GD.s,Math.min(sn.s,GD.s+400))}
 gGuide();gDraw()}
function gNext(){const pl=GD.plan;return pl.mans.find(m=>m.s>GD.s+8)||pl.mans[pl.mans.length-1]}
function gGuide(){const pl=GD.plan,m=gNext(),d=m.s-GD.s,key=m.s.toFixed(0);
 if(m.k==='end'){if(d<60&&!GD.done){GD.done=true;gSay('Tu es arrivé. Bravo !')}}
 else{[[500,'a'],[200,'b'],[40,'c']].forEach(([th,id])=>{const k=key+id;if(d<=th&&!GD.said[k]){const lower=[[500,'a'],[200,'b'],[40,'c']].filter(x=>x[0]<th).some(x=>GD.said[key+x[1]]);GD.said[k]=1;if(lower)return;if(th===40)gSay(m.v.charAt(0).toUpperCase()+m.v.slice(1)+'.');else gSay('Dans '+(th===500?'cinq cents':'deux cents')+' mètres, '+m.v+'.')}})}
 if(GD.off&&!GD.said.off){GD.said.off=1;gSay('Tu t’écartes du tracé.')}if(!GD.off)GD.said.off=0;
 // pauses
 const f=GD.fix;GD.pauseOpen=null;pl.pauses.forEach((p,i)=>{if(GD.vis[i])return;const dp=f?Math.hypot(f.x-p.x,f.y-p.y):1e9;if(dp<120)GD.pauseOpen=i;
  if(p.s-GD.s<350&&p.s-GD.s>0&&!GD.said['p'+i]){GD.said['p'+i]=1;gSay('Pause chez '+p.n+' dans '+gKm(p.s-GD.s).replace(' m',' mètres')+'.')}})}
function gSimStart(){const pl=GD.plan;if(!pl)return;GD.sim={s:GD.s,k:5,off:0,t:null};clearInterval(GD.sim.t);
 GD.sim.t=setInterval(()=>{if(!GD.on||!GD.sim){return}const S2=GD.sim;S2.s=Math.min(pl.L,S2.s+6*.5*S2.k);const a=gPosAt(pl,S2.s),b=gPosAt(pl,S2.s+8),h=gAng(a,b);let x=a[0],y=a[1];if(S2.off){x+=Math.cos(h*gR)*S2.off;y-=Math.sin(h*gR)*S2.off}
  gFix(pl.pr.lat(y),pl.pr.lng(x),8,6*(S2.k>1?1:1),h,Date.now()+(GD.fix?0:0));if(S2.s>=pl.L)clearInterval(S2.t)},500);gDraw()}
/* ---------- dessin ---------- */
function gDraw(){const O=document.getElementById('gd');if(!O||!GD.on||!GD.plan)return;const pl=GD.plan,f=GD.fix,m=gNext(),d=m.s-GD.s,rem=Math.max(0,pl.L-GD.s),nm=pl.mans.filter(q=>q.s>m.s)[0];
 const W=O.clientWidth||390,H=Math.max(200,GD.mapH||((O.clientHeight||844)-132-250)),sc=(H*.66)/GZ[GD.zoom],cx=W/2,cy=H*.72,hd=f?(GD.hd||0):gAng(gPosAt(pl,GD.s),gPosAt(pl,GD.s+30));
 const me=f?[f.x,f.y]:gPosAt(pl,GD.s).slice(0,2);
 const tr=(x,y)=>{const dx=x-me[0],dy=y-me[1],a=hd*gR,rx=dx*Math.cos(a)-dy*Math.sin(a),ry=dx*Math.sin(a)+dy*Math.cos(a);return[cx+rx*sc,cy-ry*sc]};
 const R=GZ[GD.zoom]*2.2,seg=(a,b)=>{const pts=[];for(let s=a;s<b;s+=Math.max(6,(b-a)/220)){pts.push(gPosAt(pl,s))}pts.push(gPosAt(pl,b));return pts};
 let sA=Math.max(0,GD.s-R),sB=Math.min(pl.L,GD.s+R);const path=(pts)=>pts.map((p,i)=>(i?'L':'M')+tr(p[0],p[1]).map(v=>v.toFixed(1)).join(' ')).join('');
 const done=GD.s>sA+2?path(seg(sA,GD.s)):'',todo=path(seg(GD.s,sB));
 const mk=pl.pauses.map((p,i)=>{const[x,y]=tr(p.x,p.y);if(x<-30||x>W+30||y<-30||y>H+30)return'';return`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="13" fill="${GD.vis[i]?'#8A93A6':'#FFB03A'}" stroke="#fff" stroke-width="3"/><path d="M-5 -3h8v4a4 4 0 0 1-8 0zM3 -2h2a2 2 0 0 1 0 4h-2" fill="none" stroke="#1B1F27" stroke-width="1.8"/></g>`}).join('');
 const mp=gPosAt(pl,m.s),[mx,my]=tr(mp[0],mp[1]),mkM=m.k==='end'?'':`<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="7" fill="#fff" stroke="#E8407A" stroke-width="4"/>`;
 let offLine='';if(GD.off&&GD.snap){const[ax,ay]=tr(GD.snap.x,GD.snap.y);offLine=`<path d="M${cx} ${cy}L${ax.toFixed(1)} ${ay.toFixed(1)}" stroke="#FFB03A" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round" fill="none"/><circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="8" fill="none" stroke="#FFB03A" stroke-width="3"/>`}
 const arr=`<g transform="translate(${cx} ${cy})"><circle r="22" fill="#E8407A" opacity=".18"/><path d="M0 -15L11 12L0 6L-11 12Z" fill="#fff" stroke="#E8407A" stroke-width="3" stroke-linejoin="round"/></g>`;
 const nextP=pl.pauses.map((p,i)=>({p,i})).find(o=>!GD.vis[o.i]&&o.p.s>GD.s-100);
 const spdK=Math.round(GD.speed*3.6),avg=Math.max(15,Math.min(30,GD.speed*3.6>8?GD.speed*3.6:20)),eta=new Date(Date.now()+rem/1000/avg*3600000);
 const pct=Math.round(GD.s/pl.L*100);
 const top=GD.off?`<div class="gdtop off" aria-live="assertive"><div class="gdar">${gArrow({k:'slight',d:0},60)}</div><div><b>Tu t’écartes du tracé</b><small>À ${gKm(GD.off)} du tracé. Rejoins le point entouré.</small></div></div>`
  :`<div class="gdtop" aria-live="polite"><div class="gdar">${gArrow(m,64)}</div><div><b>${m.k==='end'?'Arrivée dans':'Dans'} ${gKm(Math.max(0,d))}</b><small>${gE(m.t)}${nm&&m.k!=='end'?' · ensuite : '+gE(nm.t.toLowerCase())+' dans '+gKm(nm.s-m.s):''}</small></div></div>`;
 const pz=GD.pauseOpen!=null?pl.pauses[GD.pauseOpen]:null;
 const status=GD.gpsErr?`<div class="gdst">${gE(GD.gpsErr)}</div>`:(!f?'<div class="gdst">Recherche du signal GPS…</div>':'');
 const net=navigator.onLine===false?'<span class="gdchip">Hors ligne</span>':'';
 O.innerHTML=`${top}<div class="gdmap"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Carte du tracé"><rect width="${W}" height="${H}" fill="#1B1F27"/>
  ${done?`<path d="${done}" fill="none" stroke="#5B6477" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`:''}<path d="${todo}" fill="none" stroke="#FF6A4D" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>${offLine}${mkM}${mk}${arr}</svg>
  ${net}${status}<div class="gdtl"><button type="button" class="gdr" id="gdz1" aria-label="Zoom avant">+</button><button type="button" class="gdr" id="gdz2" aria-label="Zoom arrière">−</button><button type="button" class="gdr" id="gdv" aria-pressed="${GD.voice}" aria-label="Annonces vocales">${GD.voice?'🔊':'🔇'}</button></div></div>
  ${pz?`<div class="gdp"><b>Pause chez ${gE(pz.n)}</b><small>${pz.gift?'Partenaire Miam Ride : prépare ton QR code. ':''}${gE(pz.a)}</small><button type="button" class="gdb y" id="gdpo">Repartir</button></div>`:''}
  <div class="gdbot"><div class="gdst3"><div><b>${gKm(rem)}</b><small>restants</small></div><div><b>${gClock(eta)}</b><small>arrivée</small></div><div><b>${spdK}</b><small>km/h</small></div></div>
  <div class="gdbar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
  <div class="gdnx">${nextP?`<small>Prochaine pause</small><b>${gE(nextP.p.n)}</b> · dans ${gKm(Math.max(0,nextP.p.s-GD.s))}`:'<small>Pas d’autre pause</small>'}</div>
  <div class="gdrow"><button type="button" class="gdb" id="gdq">Arrêter</button><button type="button" class="gdb dm-only" id="gdsm">${GD.sim?'Démo : ×'+GD.sim.k+' (changer)':'Démo : simuler la sortie'}</button>${GD.sim?`<button type="button" class="gdb dm-only" id="gdoff">Démo : ${GD.sim.off?'revenir sur le tracé':'sortir du tracé'}</button>`:''}</div></div>
  ${GD.done?`<div class="gdend"><div><h3>Tu es arrivé !</h3><p>${Math.round(pl.L/100)/10} km parcourus sur le tracé.</p><button type="button" class="gdb y" id="gdfin">Terminer</button></div></div>`:''}`;
 {const mp2=O.querySelector('.gdmap');const real=mp2?mp2.clientHeight:0;if(real>120&&Math.abs(real-H)>6&&!GD.rd){GD.mapH=real;GD.rd=1;try{gDraw()}finally{GD.rd=0}return}}
 const q=id=>O.querySelector(id);q('#gdz1').onclick=()=>{GD.zoom=Math.max(0,GD.zoom-1);gDraw()};q('#gdz2').onclick=()=>{GD.zoom=Math.min(GZ.length-1,GD.zoom+1);gDraw()};
 q('#gdv').onclick=()=>{GD.voice=!GD.voice;if(!GD.voice)try{speechSynthesis.cancel()}catch(e){}gDraw()};
 q('#gdq').onclick=()=>sheet('<h3>Arrêter le guidage ?</h3><p>Tu peux le relancer depuis l’accueil, avec ta sortie enregistrée.</p><button type="button" class="o d" data-a="y">Arrêter</button><button type="button" class="o" data-a="n">Continuer</button>',S2=>S2.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{closeSheet();if(b.dataset.a==='y')gdStop()}));
 const po=q('#gdpo');if(po)po.onclick=()=>{GD.vis[GD.pauseOpen]=1;GD.pauseOpen=null;gDraw()};
 const fin=q('#gdfin');if(fin)fin.onclick=gdStop;
 const sm=q('#gdsm');if(sm)sm.onclick=()=>{if(!GD.sim){gSimStart()}else{GD.sim.k=GD.sim.k===60?1:GD.sim.k===1?5:GD.sim.k===5?20:60}gDraw()};
 const so=q('#gdoff');if(so)so.onclick=()=>{GD.sim.off=GD.sim.off?0:120;gDraw()}}
/* ---------- point d'entrée sur l'accueil + bandeau hors ligne ---------- */
function gRowRefresh(){const go=document.getElementById('go'),w=go&&go.closest('.ctawrap');if(!w)return;let r=document.getElementById('gdRow');
 if(!r){w.insertAdjacentHTML('beforeend','<div class="ctasplit" id="gdRow" hidden style="margin-top:8px"><button class="cta2" id="gdOpen" type="button">Guidage GPS · rouler sans réseau</button></div>');r=document.getElementById('gdRow');document.getElementById('gdOpen').onclick=gOpenLauncher}
 const show=!!gCurRaw()||gSaved().length>0||navigator.onLine===false;r.hidden=!show}
function gNetBanner(){const off=navigator.onLine===false;let b=document.getElementById('gdOff');
 if(off&&!b){document.querySelector('.app').insertAdjacentHTML('afterbegin','<div id="gdOff" class="gdoff" role="status">Hors ligne · le guidage de tes sorties enregistrées reste disponible</div>')}
 else if(!off&&b)b.remove();gRowRefresh();if(GD.on)gDraw()}
window.addEventListener('online',gNetBanner);window.addEventListener('offline',gNetBanner);
setInterval(gRowRefresh,1500);gNetBanner();gRowRefresh();
window.MRGuide={start:gdStart,stop:gdStop,state:GD,build:gBuild,fix:gFix,saved:gSaved,save:gSave,sim:gSimStart};
