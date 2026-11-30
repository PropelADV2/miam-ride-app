/* ===== vers 46 : onglet Communauté (maquette gratuite, données fictives, stockage sur le téléphone) ===== */
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CK='mr_com';
const CS=(()=>{let d={};try{d=JSON.parse(localStorage.getItem(CK)||'{}')||{}}catch(e){}
 return Object.assign({likes:{},saved:{},cm:{},fr:{lea:'friend',thomas:'friend',karim:'in',ines:'in'},mine:[],hid:{},blk:{},rsvp:{},gj:{roues:1},gmsg:{},ev:[],nt:[],ntSeen:0,ok:0,bio:'',sub:'fil',tab:'pour',xl:{},home:'Versailles',sc:'r25'},d)})();
const saveC=()=>{try{localStorage.setItem(CK,JSON.stringify(CS))}catch(e){}};
const meName=()=>(($('#meName')||{}).textContent||'Cycliste').trim()||'Cycliste';
const meFirst=()=>meName().split(' ')[0];
const CITIES={'Versailles':[48.8014,2.1301,'Île-de-France'],'Le Chesnay':[48.8215,2.1219,'Île-de-France'],'Chevreuse':[48.7065,2.0338,'Île-de-France'],'Saint-Quentin-en-Yvelines':[48.7840,2.0450,'Île-de-France'],'Rambouillet':[48.6430,1.8315,'Île-de-France'],'Saclay':[48.7330,2.1700,'Île-de-France'],'Paris':[48.8566,2.3522,'Île-de-France'],'Lyon':[45.7640,4.8357,'Auvergne-Rhône-Alpes'],'Bordeaux':[44.8378,-0.5792,'Nouvelle-Aquitaine'],'Houdan':[48.7936,1.6014,'Île-de-France'],'Dourdan':[48.5300,2.0100,'Île-de-France'],'Limours':[48.6470,2.0790,'Île-de-France'],'Montfort-l’Amaury':[48.7770,1.8100,'Île-de-France']};
const kmBetween=(a,b)=>{const R=Math.PI/180,x=Math.sin((b[0]-a[0])*R/2)**2+Math.cos(a[0]*R)*Math.cos(b[0]*R)*Math.sin((b[1]-a[1])*R/2)**2;return 12742*Math.asin(Math.sqrt(x))};
const homeC=()=>CITIES[CS.home]||CITIES['Versailles'];
const distCity=c=>{const t=CITIES[c];return t?Math.round(kmBetween(homeC(),t)):999};
const away=u=>u.d<1?'dans ta ville':'à '+u.d.toLocaleString('fr-FR')+' km';
const regOf=c=>(CITIES[c]||[0,0,''])[2];
const CU={
 lea:{n:'Léa Dupont',c:'Versailles',d:2,v:1,bk:14,km:3120,r:61,bio:'Boucles calmes le dimanche matin. Croissant obligatoire.'},
 thomas:{n:'Thomas Bernard',c:'Chevreuse',d:14,v:1,bk:9,km:2210,r:44,bio:'Je cherche toujours la plus belle montée de la vallée.'},
 ines:{n:'Inès Moreau',c:'Saint-Quentin-en-Yvelines',d:9,v:0,bk:5,km:880,r:19,bio:'Débutante motivée, je découvre le vélo de route.'},
 karim:{n:'Karim Haddad',c:'Rambouillet',d:22,v:1,bk:26,km:5400,r:102,bio:'Grandes sorties en forêt, vélo toujours bien entretenu.'},
 marion:{n:'Marion Petit',c:'Le Chesnay',d:3,v:0,bk:11,km:1560,r:37,bio:'Café, vélo, répéter.'},
 paul:{n:'Paul Lefèvre',c:'Saclay',d:18,v:0,bk:7,km:1900,r:40,bio:'Après le boulot, 40 km pour me vider la tête.'},
 chloe:{n:'Chloé Martin',c:'Lyon',d:0,v:1,bk:18,km:4300,r:88,bio:'Les monts du Lyonnais, mon terrain de jeu.'},
 hugo:{n:'Hugo Roux',c:'Bordeaux',d:0,v:0,bk:13,km:2750,r:51,bio:'Plat, vent et pain au chocolat, dans cet ordre.'}
};
const uOf=id=>id==='me'?{n:meName(),c:CS.home,d:0,v:0,bk:Math.min(BIKES.length-1,lvOf(XPOF())),km:ME.km,r:ME.rides,bio:CS.bio||''}:(CU[id]?Object.assign({},CU[id],{d:distCity(CU[id].c)}):CU[id]);
const hue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))%360;return h};
const avHTML=(id,cls)=>{const u=uOf(id)||{n:'?'};return `<button type="button" class="cmav ${cls||''}" data-u="${id}" style="background:hsl(${hue(u.n)} 75% 78%)" aria-label="Profil de ${esc(u.n)}">${esc((u.n[0]||'?').toUpperCase())}</button>`};
const ago=ts=>{const m=Math.max(1,Math.round((Date.now()-ts)/60000));return m<60?`il y a ${m} min`:m<1440?`il y a ${Math.round(m/60)} h`:`il y a ${Math.round(m/1440)} j`};
const nextDow=(dow,h)=>{const d=new Date();d.setHours(h,0,0,0);let a=(dow-d.getDay()+7)%7;if(a===0&&Date.now()>d.getTime())a=7;d.setDate(d.getDate()+a);return d.getTime()};
const fWhen=ts=>{const d=new Date(ts);return d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+' à '+d.getHours()+' h'+String(d.getMinutes()).padStart(2,'0')};
/* illustrations (aucune vraie photo dans la maquette) */
function scene(kind,seed){const h=(seed*47)%40;const g=`g${kind}${seed}`;
 if(kind==='boulangerie')return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Façade de boulangerie"><rect width="400" height="300" fill="#FFE3B8"/><rect y="230" width="400" height="70" fill="#B9A58A"/><rect x="60" y="70" width="280" height="170" fill="#F7C873" stroke="rgb(20,20,20)" stroke-width="4"/><g>${Array.from({length:8},(_,i)=>`<path d="M${60+i*35} 70h35v34q-17.5 14-35 0z" fill="${i%2?'#fff':'#E8407A'}" stroke="rgb(20,20,20)" stroke-width="3"/>`).join('')}</g><rect x="90" y="124" width="130" height="80" fill="#fff" stroke="rgb(20,20,20)" stroke-width="4"/><g fill="#E0953A" stroke="rgb(20,20,20)" stroke-width="2.5"><ellipse cx="120" cy="188" rx="22" ry="10"/><ellipse cx="165" cy="188" rx="22" ry="10"/><ellipse cx="205" cy="188" rx="18" ry="9"/><ellipse cx="140" cy="166" rx="22" ry="10"/><ellipse cx="185" cy="166" rx="22" ry="10"/></g><rect x="240" y="124" width="70" height="116" fill="#8A5A2E" stroke="rgb(20,20,20)" stroke-width="4"/><circle cx="296" cy="184" r="4" fill="#FFD21F"/><rect x="100" y="38" width="200" height="30" rx="6" fill="rgb(20,20,20)"/><text x="200" y="60" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="20" fill="#FFD21F">BOULANGERIE</text></svg>`;
 if(kind==='pause')return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Pause café et viennoiserie"><rect width="400" height="300" fill="hsl(${30+h} 80% 88%)"/><rect y="190" width="400" height="110" fill="#C98B52"/><ellipse cx="150" cy="230" rx="95" ry="24" fill="#fff" stroke="rgb(20,20,20)" stroke-width="4"/><path d="M95 222q55-60 110 0q-8 14-55 14t-55-14z" fill="#E0953A" stroke="rgb(20,20,20)" stroke-width="4"/><path d="M120 212q30-20 60 0M112 220q38-24 76 0" fill="none" stroke="#B9692A" stroke-width="3"/><rect x="262" y="176" width="64" height="54" rx="8" fill="#fff" stroke="rgb(20,20,20)" stroke-width="4"/><path d="M326 190q26 4 0 28" fill="none" stroke="rgb(20,20,20)" stroke-width="4"/><path d="M280 160q-8-14 0-26M304 160q-8-14 0-26" fill="none" stroke="rgb(20,20,20)" stroke-width="3" stroke-linecap="round"/><ellipse cx="294" cy="232" rx="50" ry="8" fill="#fff" stroke="rgb(20,20,20)" stroke-width="3"/></svg>`;
 if(kind==='foret')return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Route en forêt"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9B8"/><stop offset="1" stop-color="#9BD3A5"/></linearGradient></defs><rect width="400" height="300" fill="url(#${g})"/>${[30,95,310,370,170,240].map((x,i)=>`<g><rect x="${x-4}" y="${120+(i%3)*14}" width="8" height="120" fill="#5b3a1e"/><circle cx="${x}" cy="${110+(i%3)*14}" r="${34+(i%2)*8}" fill="hsl(${120+i*9} 45% ${30+i*3}%)" stroke="rgb(20,20,20)" stroke-width="3"/></g>`).join('')}<path d="M130 300L180 160h40L270 300z" fill="#6B6B6B" stroke="rgb(20,20,20)" stroke-width="4"/><path d="M200 300v-30M200 250v-24M200 210v-16" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`;
 return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Paysage au lever du soleil"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8407A"/><stop offset=".55" stop-color="#FF6A4D"/><stop offset="1" stop-color="#FFB03A"/></linearGradient></defs><rect width="400" height="300" fill="url(#${g})"/><circle cx="${110+h*4}" cy="150" r="46" fill="#FFE9A8"/><path d="M0 190q70-50 140-20t150-10q60 10 110-20v160H0z" fill="#3B6E8F" stroke="rgb(20,20,20)" stroke-width="3"/><path d="M0 230q90-40 170-10t230-20v100H0z" fill="#2F7A5B" stroke="rgb(20,20,20)" stroke-width="3"/><path d="M150 300q40-70 120-90l12 4q-70 30-90 86z" fill="#6B6B6B" stroke="rgb(20,20,20)" stroke-width="3"/>${[40,70,330,360].map((x,i)=>`<circle cx="${x}" cy="${222+(i%2)*10}" r="14" fill="#1F5C45" stroke="rgb(20,20,20)" stroke-width="3"/>`).join('')}</svg>`}
function bikeArt(idx){return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Le vélo"><defs><linearGradient id="gb${idx}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB03A"/><stop offset=".6" stop-color="#FF6A4D"/><stop offset="1" stop-color="#E8407A"/></linearGradient></defs><rect width="400" height="300" fill="url(#gb${idx})"/><rect y="220" width="400" height="80" fill="rgba(20,20,20,.18)"/><g transform="translate(40 70) scale(1.9)">${bikeSvg(idx,true).replace(/<svg[^>]*>/,'').replace('</svg>','')}</g></svg>`}
/* publications d'exemple */
const T0=Date.now(),MIN=60000;
const SEED=[
 {id:'p1',u:'lea',ts:T0-35*MIN,text:'Sortie tranquille ce matin. La boulangerie du km 31 vaut vraiment le détour !',loop:{name:'Boucle du plateau de Saclay',km:58,h:2.4,gain:410,stops:[],seed:3},lk:24,cm:[['thomas','Superbe, je la refais dimanche !',20],['marion','Le croissant de chez Levain, une merveille.',12]]},
 {id:'p2',u:'thomas',ts:T0-130*MIN,text:'Lever de soleil sur la vallée de Chevreuse, 7 h 15.',img:{scene:'campagne',seed:2},lk:41,cm:[['lea','Magnifique lumière.',90],['karim','On y retourne quand ?',60]]},
 {id:'p3',u:'karim',ts:T0-310*MIN,text:'Nouveau vélo reçu ce matin ! Premier test demain.',img:{bike:26},lk:63,cm:[['paul','Superbe, tu nous diras ce que ça donne.',200],['lea','Quelle belle bête !',180],['ines','Un jour j’aurai le même.',150]]},
 {id:'p4',u:'ines',ts:T0-700*MIN,text:'Ma première boucle de plus de 30 km. Merci pour les conseils !',loop:{name:'Boucle de la vallée de la Mauldre',km:36,h:1.7,gain:240,stops:[],seed:7},lk:58,cm:[['lea','Bravo, la suite sera plus facile !',600],['thomas','Bien joué.',500]]},
 {id:'p5',u:'marion',ts:T0-1500*MIN,text:'Pause du jour : le pain aux noix est incroyable.',img:{scene:'boulangerie',seed:1},lk:17,cm:[]},
 {id:'p6',u:'paul',ts:T0-2900*MIN,text:'Question aux habitués : vous préférez partir tôt ou après le déjeuner, l’hiver ?',lk:9,cm:[['karim','Tôt, avec un bon café avant.',2600],['marion','Après le déjeuner, le soleil est plus doux.',2500]]},
 {id:'p7',u:'lea',ts:T0-4300*MIN,text:'Petit café en terrasse avant de rentrer.',img:{scene:'pause',seed:3},lk:33,cm:[['paul','Bien mérité.',4000]]},
 {id:'p9',u:'chloe',ts:T0-900*MIN,text:'Col du Pilon ce matin, la vue valait les jambes lourdes.',img:{scene:'campagne',seed:4},lk:52,cm:[['hugo','Magnifique, bravo !',700]]},
 {id:'p10',u:'hugo',ts:T0-2000*MIN,text:'Boucle du bassin d’Arcachon, 85 km sans une côte.',loop:{name:'Autour du bassin d’Arcachon',km:85,h:3.3,gain:150,stops:[],seed:14},lk:30,cm:[]},
 {id:'p8',u:'karim',ts:T0-5800*MIN,text:'Grande boucle en forêt de Rambouillet, que du calme.',loop:{name:'Forêt de Rambouillet',km:92,h:3.8,gain:640,stops:[],seed:11},img:{scene:'foret',seed:1},lk:77,cm:[['thomas','Je note le tracé pour le week-end.',5500]]}
];
const allPosts=()=>CS.mine.concat(SEED).sort((a,b)=>b.ts-a.ts);
const postOf=id=>allPosts().find(p=>p.id===id);
const cmOf=p=>(p.cm||[]).map(c=>({u:c[0],t:c[1],ts:T0-c[2]*MIN})).concat((CS.cm[p.id]||[]));
const likesOf=p=>(p.lk||0)+(CS.likes[p.id]?1:0)+(p.xl||0)+(CS.xl[p.id]||0);
const frState=u=>u==='me'?'me':(CS.fr[u]||'none');
const GROUPS={
 roues:{n:'Les Roues Libres Versailles',m:124,c:'Versailles',about:'Club informel autour de Versailles. Sorties du dimanche, allure tranquille, boulangerie à mi-parcours.',rules:'Rendez-vous toujours en lieu public. Casque obligatoire. Personne n’est laissé derrière.',ev:[{id:'e1',t:'Boucle du dimanche',when:nextDow(0,9),place:'Parvis de la gare de Versailles Chantiers',km:62,pace:'22 à 24 km/h',max:12,going:['lea','thomas','marion'],stop:''},{id:'e2',t:'Sortie découverte, débutants bienvenus',when:nextDow(6,10),place:'Place d’Armes, Versailles',km:35,pace:'18 à 20 km/h',max:10,going:['ines','paul'],stop:''}],msg:[['lea','Qui est partant dimanche ? Il fera beau.',620],['thomas','Moi ! Je prends le départ à la gare.',560],['marion','Je viens aussi, avec une amie.',420]]},
 gravel:{n:'Gravel et croissants Yvelines',m:58,c:'Yvelines',about:'Chemins, forêts et boulangeries. Vélo gravel ou route large.',rules:'Respect des promeneurs et des cavaliers. On remporte ses déchets.',ev:[{id:'e3',t:'Forêt de Rambouillet, 70 km',when:nextDow(0,8),place:'Parking de la gare de Rambouillet',km:70,pace:'20 à 22 km/h',max:8,going:['karim'],stop:''}],msg:[['karim','Les chemins sont secs en ce moment.',900]]},
 elles:{n:'Filles à vélo Île-de-France',m:203,c:'Île-de-France',about:'Un groupe pour rouler entre nous, à tous les niveaux, dans la bienveillance.',rules:'Bienveillance avant tout. Pas de jugement sur le niveau ou le matériel.',ev:[{id:'e4',t:'Boucle café du samedi',when:nextDow(6,9),place:'Gare de Saint-Quentin-en-Yvelines',km:45,pace:'20 km/h',max:14,going:['ines','marion','lea'],stop:''}],msg:[['marion','Bienvenue à toutes les nouvelles !',1500]]}
};
/* ===== vers 56 : « Sortie du dimanche » par ville : une sortie proposée chaque semaine par l'appli, avec notification, tracé, groupe de la ville ===== */
CS.sun=CS.sun||{};CS.how=CS.how||{};CS.wish=CS.wish||{};CS.wx=CS.wx||{};CS.opened=CS.opened||{};
const SUNT={'Versailles':{pt:'Parvis de la gare de Versailles Chantiers',n:'Boucle du plateau de Saclay',km:58,g:410,seed:3,stop:''},
 'Le Chesnay':{pt:'Place de la mairie du Chesnay',n:'Boucle de la vallée de la Mauldre',km:46,g:290,seed:7,stop:''},
 'Chevreuse':{pt:'Place de la mairie de Chevreuse',n:'Vallée de Chevreuse, la belle montée',km:52,g:560,seed:5,stop:''},
 'Saint-Quentin-en-Yvelines':{pt:'Gare de Saint-Quentin-en-Yvelines',n:'Tour des étangs',km:44,g:230,seed:9,stop:''},
 'Rambouillet':{pt:'Parking de la gare de Rambouillet',n:'Forêt de Rambouillet',km:70,g:480,seed:11,stop:''},
 'Saclay':{pt:'Place du village de Saclay',n:'Plateau de Saclay, version calme',km:50,g:300,seed:2,stop:''},
 'Paris':{pt:'Porte Dauphine, côté bois de Boulogne',n:'De Paris à Versailles par la forêt',km:55,g:320,seed:4,stop:''},
 'Lyon':{pt:'Place Bellecour',n:'Monts du Lyonnais, en douceur',km:62,g:700,seed:13,stop:''},
 'Bordeaux':{pt:'Place des Quinconces',n:'Entre-deux-Mers, sans côte',km:68,g:260,seed:14,stop:''}};
const SUNP={};
const cgKey=c=>'v_'+String(c).toLowerCase().replace(/[^a-z]+/g,'');
function sunEv(city){const t=SUNT[city]||SUNT.Versailles,when=nextDow(0,9),wk=new Date(when).toISOString().slice(0,10),hs=Math.abs(hash(city));
 const c0=CITIES[city]||CITIES.Versailles;
 const near=Object.keys(CU).filter(k=>!CU[k].y).map(k=>[k,kmBetween(c0,CITIES[CU[k].c]||c0)]).filter(x=>x[1]<=30).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
 return{id:'sun_'+cgKey(city)+'_'+wk,t:t.n,when,place:t.pt,km:t.km,gain:t.g,seed:t.seed,h:+(t.km/23).toFixed(1),pace:'22 à 24 km/h',max:40,going:near.slice(0,4),extra:6+hs%12,stop:(SUNP[city]&&SUNP[city].p)?SUNP[city].p.name:'',city,near}}
function ensureCityGroup(city){const k=cgKey(city),e=sunEv(city),hs=Math.abs(hash(city));
 const g=GROUPS[k]||(GROUPS[k]={});Object.assign(g,{n:'Sorties du dimanche · '+city,m:40+hs%160,c:city,about:'Chaque dimanche matin, Miam Ride propose une boucle calme au départ de '+city+', avec une pause boulangerie. Viens seul ou accompagné, tout le monde est le bienvenu.',rules:'Rendez-vous toujours en lieu public. Casque obligatoire. Personne n’est laissé derrière, on roule à l’allure du groupe.',ev:[e],msg:e.near.length?[[e.near[0],'Qui vient dimanche ? Il fera beau, j’ai hâte.',240]]:[]});return g}
const sunN=e=>e.extra+e.going.length+(CS.rsvp[e.id]?1:0);
const SMALL_MIN=8;
const sunCities=()=>Object.keys(SUNT).filter(c=>CITIES[c]);
const mainCity=()=>{if(SUNT[CS.home])return CS.home;const l=sunCities().map(c=>[c,distCity(c)]).sort((a,b)=>a[1]-b[1]);return l.length?l[0][0]:'Versailles'};
const nearCities=()=>{const m=mainCity(),r=CS.sr||50;return sunCities().filter(c=>c!==m&&distCity(c)<=r).sort((a,b)=>distCity(a)-distCity(b))};
const wishN=c=>1+Math.abs(hash(c))%4+(CS.wish&&CS.wish[c]?1:0)+(CS.wx[c]||0);
function openCheck(){let fresh=null;Object.keys(CITIES).forEach(c=>{if(SUNT[c]||wishN(c)<SMALL_MIN)return;const hs=Math.abs(hash(c));SUNT[c]={pt:'Place de la mairie de '+c,n:'Boucle de '+c,km:44+hs%14,g:200+hs%160,seed:6+hs%9};if(!CS.opened[c]){CS.opened[c]=1;if(c===CS.home)fresh=c}});
 if(fresh){CS.nt.unshift({k:'open',u:'app',ts:Date.now(),t:'Boucle de '+fresh,c:fresh});saveC();setTimeout(()=>{try{pushNote('Ta sortie est ouverte à '+fresh+' !','Assez de cyclistes l’ont demandée. Première sortie dimanche à 9 h, viens !','',null)}catch(x){}},900)}}
function sunAuto(){openCheck();const c=mainCity(),e=sunEv(c);if(CS.sun[e.id])return;CS.sun[e.id]=1;CS.nt.unshift({k:'sun',u:'app',ts:Date.now(),t:e.t,c});saveC();
 setTimeout(()=>{try{pushNote('Sortie du dimanche · '+c,e.t+' · '+e.km+' km · dimanche 9 h. Tu viens ?','',null)}catch(x){}},900)}
function sunPause(city){const S0=SUNP[city];if(S0)return;SUNP[city]={s:'load'};
 (async()=>{try{const c0=CITIES[city];try{await partnersRefresh()}catch(e){}
  const rows=await dbRpc('places_near',{p_lat:c0[0],p_lng:c0[1],p_radius_m:4000,p_kind:'bakery'},0);
  const L=rows.filter(r=>r.name&&r.name!=='Boulangerie'&&r.lat!=null).map(r=>({id:r.id,name:r.name,addr:r.addr||'',lat:r.lat,lng:r.lng,d:hav({lat:c0[0],lng:c0[1]},r)}));
  let part=null;try{for(const x of L){const P=PDATA.list.find(P=>pMatch(Object.assign({kind:'bakery'},x),P));if(P){part={x,P};break}}}catch(e){}
  if(part)SUNP[city]={s:'ok',p:{name:part.x.name,addr:part.x.addr||part.P.addr,perk:part.P.perk}};
  else if(L.length){L.sort((a,b)=>a.d-b.d);SUNP[city]={s:'ok',p:{name:L[0].name,addr:L[0].addr,perk:''}}}
  else SUNP[city]={s:'none'}}catch(e){SUNP[city]={s:'none'}}
  try{ensureCityGroup(city)}catch(e){}
  try{if($('#cmFeed')&&!$('#pgCom').hidden&&CS.sub==='fil'){const y=window.scrollY;feedRender();}}catch(e){}})()}
const pauseHTML=city=>{sunPause(city);const s=SUNP[city];if(!s||s.s==='load')return 'Pause : recherche de la boulangerie…';if(s.s==='none')return 'Pause : boulangerie à confirmer';return `Pause : <b>${esc(s.p.name)}</b>${s.p.addr?' · '+esc(s.p.addr):''}${s.p.perk?' · '+esc(s.p.perk)+' (partenaire)':''}`};
const joinSun=(e)=>{const was=!!CS.rsvp[e.id];CS.rsvp[e.id]=was?0:1;if(!was){CS.gj[cgKey(e.city)]=1;ensureCityGroup(e.city);comToast('C’est noté ! Rendez-vous '+fWhen(e.when)+', '+e.place+'.')}saveC()};
function sunCard(){const c=mainCity(),e=sunEv(c),d=distCity(c),own=c===CS.home,j=!!CS.rsvp[e.id],gl=e.going,how=CS.how[e.id]||'';
 const far=own?'':`<div class="sfar"><p><b>Pas encore de sortie à ${esc(CS.home)}.</b> On te propose celle de ${esc(c)}, à ${d} km de chez toi.</p><div class="sbar"><i style="width:${Math.min(100,wishN(CS.home)/SMALL_MIN*100)}%"></i></div><p class="ssm">${wishN(CS.home)} cyclistes sur ${SMALL_MIN} veulent une sortie à ${esc(CS.home)}. À ${SMALL_MIN}, elle s’ouvre.</p><button type="button" class="cmbt" data-sw="1">${CS.wish[CS.home]?'✓ Tu es dans la liste (annuler)':'Je veux une sortie ici'}</button><button type="button" class="cmbt" data-sinv="1">Inviter des cyclistes de ${esc(CS.home)}</button><button type="button" class="cmbt dm-only" data-ssim="1">Simuler : les inscrits arrivent</button></div>`;
 const trav=(!own&&j)?`<div class="strv"><b>Comment tu y vas ?</b><div class="cmch"><button type="button" data-sh="bike" aria-pressed="${how==='bike'}">À vélo (+${d} km)</button><button type="button" data-sh="train" aria-pressed="${how==='train'}">Train avec mon vélo</button></div>${how==='bike'?`<p class="ssm">Pars ${Math.max(20,Math.round(d/20*60)+15)} min avant : ${d} km pour rejoindre le départ à ${esc(c)}. Retour libre ensuite.</p>`:how==='train'?`<p class="ssm">Prends un train avec emplacement vélo vers ${esc(c)}, puis rejoins le départ. Les horaires exacts seront dans la vraie version.</p>`:''}</div>`:'';
 return `<section class="cmsun" aria-label="Sortie du dimanche à ${esc(c)}"><div class="sh"><span class="sb">${own?'Sortie du dimanche · '+esc(c):'Sortie la plus proche · '+esc(c)+' · à '+d+' km'}</span><span class="sw">${esc(fWhen(e.when))}</span></div>
 <div class="sbd">${far}${CS.opened[c]&&own?'<p class="snew">Nouveau : cette sortie est ouverte grâce aux cyclistes de '+esc(c)+'. Merci !</p>':''}<h2>${esc(e.t)}</h2><p class="sm">La boucle de la semaine, proposée par Miam Ride. On roule ensemble, on s’arrête à la boulangerie.</p>
 <div class="sl2">${loopSvg(e.seed,null,340,150,[.5])}</div>
 <div class="lps"><div><b>${e.km} km</b>distance</div><div><b>${fmtH(e.h)}</b>durée</div><div><b>${e.gain} m</b>dénivelé</div></div>
 <p class="sw2"><b>Rendez-vous :</b> ${esc(e.place)} (lieu public)<br><b>Allure :</b> ${e.pace}<br><span class="sbk">${GIFT}${pauseHTML(e.city)}</span></p><p class="ssm">Lieu de rendez-vous proposé, confirmé avant la sortie.</p>
 <div class="mm">${gl.map(u=>avHTML(u,'sm')).join('')}<small>${sunN(e)} cyclistes partants</small></div>
 <div class="sa"><button type="button" class="cmbt ${j?'':'y'} big" data-sj="1">${j?'✓ Tu viens (annuler)':'Je viens dimanche'}</button>${trav}${j?`<div class="sa2"><button type="button" class="cmbt" data-st="1">Ouvrir le tracé</button><button type="button" class="cmbt" data-si="1">Inviter un ami</button></div>`:''}<div class="sa2"><button type="button" class="cmbt k" data-sg="1">Groupe et discussion</button><button type="button" class="cmbt dm-only" data-sn="1">Revoir la notif</button></div></div></div></section>${nearHTML()}`}
function nearHTML(){const L=nearCities(),r=CS.sr||50;
 return `<div class="snear"><div class="cmsl"><b>Autres sorties près de toi</b></div><div class="cmch" role="group" aria-label="Distance">${[25,50,100].map(k=>`<button type="button" data-sr="${k}" aria-pressed="${r===k}">${k} km</button>`).join('')}</div>${L.length?L.map(c=>{const e=sunEv(c),j=!!CS.rsvp[e.id];return `<div class="snr"><div class="tx"><b>${esc(c)}</b><small>à ${distCity(c)} km · ${e.km} km · ${sunN(e)} partants</small><small>${esc(fWhen(e.when))}</small></div><div class="snb"><button type="button" class="cmbt ${j?'':'y'}" data-sy="${esc(c)}">${j?'✓ Inscrit':'Je viens'}</button><button type="button" class="cmbt" data-sv2="${esc(c)}">Voir</button></div></div>`}).join(''):`<p class="cme" style="padding:8px 0">Aucune autre sortie dans ce rayon. Élargis la distance.</p>`}</div>`}
function sunBind(B){const c=mainCity(),e=sunEv(c),q=s=>B.querySelector(s);
 const sj=q('[data-sj]');if(sj)sj.onclick=()=>{joinSun(e);feedRender()};
 const st=q('[data-st]');if(st)st.onclick=()=>rfRedo(['',e.t,e.km,0,0,[],0,'']);
 const si=q('[data-si]');if(si)si.onclick=()=>{const m='Je roule dimanche à 9 h avec Miam Ride : '+e.t+' ('+e.km+' km), départ '+e.place+'. Viens avec moi !';if(navigator.share){navigator.share({text:m}).catch(()=>{})}else comToast('Invitation prête à envoyer (maquette) : '+m)};
 const sg=q('[data-sg]');if(sg)sg.onclick=()=>{ensureCityGroup(c);comGroup(cgKey(c))};
 const sn=q('[data-sn]');if(sn)sn.onclick=()=>{try{pushNote('Sortie du dimanche · '+c,e.t+' · '+e.km+' km · dimanche 9 h. Tu viens ?','',null)}catch(x){}};
 const sinv=q('[data-sinv]');if(sinv)sinv.onclick=()=>{const m='Il nous faut '+SMALL_MIN+' cyclistes pour ouvrir une sortie du dimanche à '+CS.home+' avec Miam Ride. Tu en es ?';if(navigator.share){navigator.share({text:m}).catch(()=>{})}else comToast('Invitation prête à envoyer (maquette) : '+m)};
 const ssim=q('[data-ssim]');if(ssim)ssim.onclick=()=>{CS.wx[CS.home]=(CS.wx[CS.home]||0)+Math.max(0,SMALL_MIN-wishN(CS.home));saveC();comRender()};
 const sw=q('[data-sw]');if(sw)sw.onclick=()=>{CS.wish[CS.home]=CS.wish[CS.home]?0:1;saveC();openCheck();comRender()};
 B.querySelectorAll('[data-sh]').forEach(b=>b.onclick=()=>{CS.how[e.id]=CS.how[e.id]===b.dataset.sh?'':b.dataset.sh;saveC();feedRender()});
 B.querySelectorAll('[data-sr]').forEach(b=>b.onclick=()=>{CS.sr=+b.dataset.sr;saveC();feedRender()});
 B.querySelectorAll('[data-sy]').forEach(b=>b.onclick=()=>{joinSun(sunEv(b.dataset.sy));feedRender()});
 B.querySelectorAll('[data-sv2]').forEach(b=>b.onclick=()=>{ensureCityGroup(b.dataset.sv2);comGroup(cgKey(b.dataset.sv2))});
 B.querySelectorAll('.cmsun [data-u]').forEach(b=>b.onclick=()=>comProfile(b.dataset.u))}
openCheck();ensureCityGroup(mainCity());

/* ---------- ossature ---------- */
const ICO={bell:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 17V11a6 6 0 0112 0v6l1.5 2h-15zM10 21h4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 ppl:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M3 20c0-3.6 2.8-6 6-6s6 2.4 6 6M16 5.5a3 3 0 010 5.8M18 14.5c2 .7 3.2 2.6 3.2 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
 plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
 heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.4a4.3 4.3 0 017.5 2.4C19.5 15.4 12 20 12 20z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
 heart0:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.4a4.3 4.3 0 017.5 2.4C19.5 15.4 12 20 12 20z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
 chat:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
 shr:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 13v7h14v-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 bm:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v17l-6-4.5L6 21z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
 bm1:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v17l-6-4.5L6 21z" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>'};
function comBuild(){
 const tb=document.querySelector('.tabbar');
 if(!tb.querySelector('[data-p="c"]')){const rec=tb.querySelector('[data-p="r"]');rec.insertAdjacentHTML('beforebegin','<button type="button" role="tab" data-p="c" aria-selected="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="16" r="3.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18.5" cy="16" r="3.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5.5 16h5.5l4.5-7.5M11 16L9.5 8M9.5 8h6M15.5 8.5l3 7.5M14.5 6.5h2.5M8 8h3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Communauté</button>');
  tb.querySelector('[data-p="c"]').onclick=()=>showPg('c')}
 const h=$('#pgHist');if(h&&!$('#pgCom'))h.insertAdjacentHTML('afterend','<div class="pg pgs" id="pgCom" hidden></div>');
 const app=document.querySelector('.app');
 if(!$('#comO'))app.insertAdjacentHTML('beforeend',['comO','comP','comU','comF','comN','comG','comW'].map(i=>`<div class="ov cmov" id="${i}" hidden role="dialog"></div>`).join('')+'<div class="cmsh" id="comS" hidden></div>')}
{const o=showPg;showPg=function(p){const pc=$('#pgCom');if(!pc)return o.apply(this,arguments);
 if(p==='c'){['pgHome','pgMap','pgHist','pgRec','pgFid','pgProf'].forEach(i=>{const e=$('#'+i);if(e)e.hidden=true});pc.hidden=false;
  document.querySelectorAll('.tabbar button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p==='c'));try{clearInterval(qrT)}catch(e){}
  comRender();if(!CS.ok)comWelcome();pc.scrollTo&&pc.scrollTo(0,0);return}
 pc.hidden=true;return o.apply(this,arguments)}}
const unseen=()=>Math.max(0,CS.nt.length-CS.ntSeen);
const reqN=()=>Object.values(CS.fr).filter(v=>v==='in').length;
function comRender(){const pc=$('#pgCom');if(!pc)return;sunAuto();
 const first=meFirst();
 pc.innerHTML=`<div class="cmh"><h1>Communauté</h1><div class="cmb"><button type="button" class="cmi" id="cmN" aria-label="Notifications">${ICO.bell}${unseen()?`<span class="bd">${unseen()}</span>`:''}</button><button type="button" class="cmi" id="cmSh" aria-label="Sécurité et confidentialité">${ICO.shield}</button><button type="button" class="cmi" id="cmF" aria-label="Mes amis">${ICO.ppl}${reqN()?`<span class="bd">${reqN()}</span>`:''}</button></div></div>
 <div class="cmseg" role="group" aria-label="Section"><button type="button" data-sub="fil" aria-pressed="${CS.sub==='fil'}">Fil</button><button type="button" data-sub="gr" aria-pressed="${CS.sub==='gr'}">Groupes</button></div>
 <div id="cmBody"></div>`;
 pc.querySelectorAll('[data-sub]').forEach(b=>b.onclick=()=>{CS.sub=b.dataset.sub;saveC();comRender()});
 $('#cmN').onclick=comNotifs;$('#cmSh').onclick=comSecurity;$('#cmF').onclick=()=>comFriends('amis');
 if(CS.sub==='fil')feedRender();else groupsRender()}
/* ---------- fil ---------- */
const CHIPS=[['pour','Pour toi'],['amis','Amis'],['pres','Autour de moi'],['saved','Enregistrés']];
const SCOPES=[['ville','Ma ville'],['r15','15 km'],['r25','25 km'],['r50','50 km'],['reg','Ma région']];
function inScope(u){const c=CU[u].c,d=distCity(c),sc=CS.sc||'r25';return sc==='ville'?c===CS.home:sc==='reg'?regOf(c)===regOf(CS.home):d<=parseInt(sc.slice(1))}
function feedList(){const f=CS.tab;return allPosts().filter(p=>{if(CS.hid[p.id]||CS.blk[p.u])return false;if(p.u!=='me'&&p.vis==='ami'&&frState(p.u)!=='friend')return false;
  if(f==='amis')return p.u==='me'||frState(p.u)==='friend';if(f==='pres')return p.u==='me'||inScope(p.u);if(f==='saved')return !!CS.saved[p.id];return true})}
function feedRender(){const B=$('#cmBody');
 B.innerHTML=`${sunCard()}<div class="cmq">${avHTML('me','')}<button type="button" class="tx" id="cmQ">Quoi de neuf, ${esc(meFirst())} ?</button><span class="qk"><button type="button" data-q="photo">Photo</button><button type="button" data-q="boucle">Boucle</button></span></div>
 <div class="cmch" role="group" aria-label="Filtrer le fil">${CHIPS.map(c=>`<button type="button" data-t="${c[0]}" aria-pressed="${CS.tab===c[0]}">${c[1]}</button>`).join('')}</div><div id="cmFeed"></div>`;
 B.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{CS.tab=b.dataset.t;saveC();feedRender()});
 $('#cmQ').onclick=()=>comCompose({});sunBind(B);B.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>comCompose({type:b.dataset.q}));
 B.querySelectorAll('.cmq [data-u]').forEach(b=>b.onclick=()=>comProfile('me'));
  if(CS.tab==='pres'){const sc=document.createElement('div');sc.className='cmsc';sc.innerHTML=`<div class="cmsl"><span>Autour de <b>${esc(CS.home)}</b></span><button type="button" class="cmbt" id="cmHome">Changer</button></div><div class="cmch" role="group" aria-label="Distance">${SCOPES.map(x=>`<button type="button" data-sc="${x[0]=== 'ville'?'ville':x[0]}" aria-pressed="${CS.sc===x[0]}">${x[1]}</button>`).join('')}</div>`;$('#cmFeed').before(sc);
   sc.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{CS.sc=b.dataset.sc;saveC();feedRender()});$('#cmHome').onclick=comHome}
 const L=feedList(),F=$('#cmFeed');
 F.innerHTML=L.length?L.map(cardHTML).join(''):`<p class="cme">${CS.tab==='pres'?'Aucune publication dans ce périmètre. Élargis à ta région ou change de ville.':CS.tab==='saved'?'Aucune publication enregistrée. Touche le signet sous une publication pour la retrouver ici.':CS.tab==='amis'?'Pas encore de publication de tes amis.':'Rien à voir pour l’instant.'}</p>`;
 bindCards(F)}
function mediaHTML(p){let h='',L2='';
 const IM=p.imgs&&p.imgs.length?p.imgs:(p.img?[p.img]:[]),one=m=>m.src?`<img class="ph" src="${m.src}" alt="Photo publiée par ${esc(uOf(p.u).n)}">`:m.bike!=null?bikeArt(m.bike):scene(m.scene,m.seed||1);
 if(IM.length===1)h+=`<div class="ph">${one(IM[0])}</div>`;
 else if(IM.length>1)h+=`<div class="carw"><div class="car" tabindex="0" aria-label="Photos de la publication">${IM.map(m=>`<div class="sl">${one(m)}</div>`).join('')}</div><span class="cnt">1/${IM.length}</span></div>`;
 if(p.loop){const L=p.loop;L2+=`<div class="lp"><div>${loopSvg(L.seed||3,null,340,170,L.stops.map((s,i)=>(i+1)/(L.stops.length+1)))}</div><div class="lps"><div><b>${String(L.km).replace('.',',')} km</b>distance</div><div><b>${fmtH(L.h)}</b>durée</div><div><b>${L.gain} m</b>dénivelé</div></div>${L.stops.length?`<div class="bkp">${L.stops.map(s=>`<span>${GIFT}${esc(s)}</span>`).join('')}</div>`:''}</div>`}
 h+=L2;
 if(p.loop)h+=`<div class="redo"><button type="button" class="p" data-redo="${p.id}">Refaire ce parcours</button></div>`;
 return h}
function cardHTML(p){const u=uOf(p.u),n=cmOf(p),liked=!!CS.likes[p.id],sv=!!CS.saved[p.id],last=n[n.length-1],fs=p.u==='me'?'':frState(p.u);
 const sub=`${esc(u.c)}${p.u!=='me'?' · '+away(u):''} · ${ago(p.ts)}${p.vis==='ami'?' · amis':''}`;
 return `<article class="cmp" data-pid="${p.id}"><div class="hd">${avHTML(p.u,'')}<button type="button" class="who" data-u="${p.u}"><b>${esc(u.n)}${u.v?'<span class="ck" title="Profil vérifié" aria-label="Profil vérifié">✓</span>':''}</b><small>${sub}</small></button><button type="button" class="mn" data-mn="${p.id}" aria-label="Plus d’options">⋯</button></div>
 ${p.text?`<p class="tx">${esc(p.text)}</p>`:''}${mediaHTML(p)}
 <div class="ac"><button type="button" data-lk="${p.id}" aria-pressed="${liked}" aria-label="J’aime">${liked?ICO.heart:ICO.heart0}<span>${likesOf(p)}</span></button><button type="button" data-cm="${p.id}" aria-label="Commentaires">${ICO.chat}<span>${n.length}</span></button><button type="button" data-sh="${p.id}" aria-label="Partager">${ICO.shr}</button><span class="sp"></span><button type="button" data-sv="${p.id}" aria-pressed="${sv}" aria-label="${sv?'Retirer des enregistrés':'Enregistrer'}">${sv?ICO.bm1:ICO.bm}</button></div>
 ${last?`<div class="cm"><p><b>${esc(uOf(last.u).n.split(' ')[0])}</b> ${esc(last.t)}</p>${n.length>1?`<button type="button" data-cm="${p.id}">Voir les ${n.length} commentaires</button>`:''}</div>`:''}</article>`}
function cardRefresh(id){const el=document.querySelector(`.cmp[data-pid="${id}"]`),p=postOf(id);if(!el||!p)return;const t=document.createElement('div');t.innerHTML=cardHTML(p);const n=t.firstChild;el.replaceWith(n);bindCards(n.parentNode,n)}
function bindCards(root,only){const q=s=>(only?only.querySelectorAll(s):root.querySelectorAll(s));
 q('[data-u]').forEach(b=>b.onclick=()=>comProfile(b.dataset.u));
 q('.car').forEach(c=>c.onscroll=()=>{const i=Math.round(c.scrollLeft/Math.max(1,c.clientWidth));c.nextElementSibling.textContent=(i+1)+'/'+c.children.length});
 q('[data-lk]').forEach(b=>b.onclick=()=>{const id=b.dataset.lk;CS.likes[id]=CS.likes[id]?0:1;saveC();cardRefresh(id)});
 q('[data-sv]').forEach(b=>b.onclick=()=>{const id=b.dataset.sv;CS.saved[id]=CS.saved[id]?0:1;saveC();if(CS.tab==='saved')feedRender();else cardRefresh(id)});
 q('[data-cm]').forEach(b=>b.onclick=()=>comComments(b.dataset.cm));
 q('[data-sh]').forEach(b=>b.onclick=()=>comToast('Lien copié (démo : aucun lien réel pour l’instant)'));
 q('[data-mn]').forEach(b=>b.onclick=()=>comMenu(b.dataset.mn));
 q('[data-redo]').forEach(b=>b.onclick=()=>{const p=postOf(b.dataset.redo);if(!p)return;rfRedo(['',p.loop.name,p.loop.km,0,0,[],0,''])})}
function comToast(t){try{pushNote('Communauté',t,'',null)}catch(e){}}
function comHome(){sheet(`<h3>Où roules-tu ?</h3><p>Le fil « Autour de moi » montre les publications des cyclistes proches de cette ville.</p>${Object.keys(CITIES).map(c=>`<button type="button" class="o" data-c="${esc(c)}">${CS.home===c?'✓ ':''}${esc(c)}<span style="color:var(--muted);font-weight:500"> · ${esc(CITIES[c][2])}</span></button>`).join('')}<button type="button" class="o" data-c="__gps">Utiliser ma position</button>`,S=>S.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=b.dataset.c;
  const set=v=>{CS.home=v;saveC();closeSheet();feedRender()};
  if(c!=='__gps')return set(c);
  if(!navigator.geolocation){comToast('Position indisponible');return}
  navigator.geolocation.getCurrentPosition(p=>{const me=[p.coords.latitude,p.coords.longitude];let best='Versailles',bd=1e9;Object.keys(CITIES).forEach(k=>{const d=kmBetween(me,CITIES[k]);if(d<bd){bd=d;best=k}});set(best)},()=>comToast('Active la localisation pour utiliser ta position'),{timeout:8000})}))}
/* ---------- feuille du bas (options, signalement) ---------- */
function sheet(html,bind){const S=$('#comS');S.innerHTML='<div>'+html+'</div>';S.hidden=false;S.onclick=e=>{if(e.target===S)S.hidden=true};if(bind)bind(S);return S}
const closeSheet=()=>{$('#comS').hidden=true};
function comMenu(id){const p=postOf(id);if(!p)return;const mine=p.u==='me',u=uOf(p.u);
 sheet(`<h3>${mine?'Ma publication':'Publication de '+esc(u.n)}</h3>${mine?'<button type="button" class="o d" data-a="del">Supprimer</button>':'<button type="button" class="o" data-a="hide">Masquer cette publication</button><button type="button" class="o d" data-a="rep">Signaler</button><button type="button" class="o d" data-a="blk">Bloquer '+esc(u.n)+'</button>'}<button type="button" class="o" data-a="x">Fermer</button>`,S=>S.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
  if(a==='del'){CS.mine=CS.mine.filter(x=>x.id!==id);saveC();closeSheet();feedRender()}
  else if(a==='hide'){CS.hid[id]=1;saveC();closeSheet();goneCard(id)}
  else if(a==='rep')comReport(id);
  else if(a==='blk')comBlock(p.u);
  else closeSheet()}))}
function goneCard(id){const el=document.querySelector(`.cmp[data-pid="${id}"]`);if(!el)return;el.className='cmp gone';el.innerHTML='Publication masquée. <button type="button" data-undo>Annuler</button>';el.querySelector('[data-undo]').onclick=()=>{delete CS.hid[id];saveC();feedRender()}}
function comReport(id){reportSheet('Pourquoi signales-tu cette publication ?',()=>{CS.hid[id]=1;saveC();feedRender()})}
function comBlock(uid){const u=uOf(uid);
 sheet(`<h3>Bloquer ${esc(u.n)} ?</h3><p>Vous ne verrez plus vos publications ni vos profils, et ${esc(u.n.split(' ')[0])} ne pourra plus t’envoyer de demande. Tu peux débloquer depuis « Mes amis ».</p><button type="button" class="o d" data-a="y">Bloquer</button><button type="button" class="o" data-a="n">Annuler</button>`,S=>S.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(b.dataset.a==='y'){CS.blk[uid]=1;delete CS.fr[uid];saveC();closeSheet();['comU'].forEach(i=>$('#'+i).hidden=true);comRender()}else closeSheet()}))}
/* ---------- commentaires ---------- */
function comComments(id){const p=postOf(id),O=$('#comO');if(!p)return;O.hidden=false;
 const draw=()=>{const n=cmOf(p);O.innerHTML=`<div class="sumh"><button class="ovx" type="button" id="cox" aria-label="Retour">←</button><h2>Commentaires</h2></div><div class="cmcm">${n.length?n.map(c=>`<div class="c">${avHTML(c.u,'sm')}<div class="b"><b>${esc(uOf(c.u).n)}</b>${esc(c.t)}<br><small>${ago(c.ts)}</small></div></div>`).join(''):'<p class="cme">Aucun commentaire. Lance la discussion.</p>'}</div><form class="cmsend" id="cof"><input type="text" id="coi" maxlength="240" placeholder="Ajouter un commentaire…" aria-label="Ton commentaire"><button type="submit" class="cmbt y">Envoyer</button></form>`;
  $('#cox').onclick=()=>{O.hidden=true;cardRefresh(id)};
  $('#cof').onsubmit=e=>{e.preventDefault();const v=$('#coi').value.trim();if(!v)return;(CS.cm[id]=CS.cm[id]||[]).push({u:'me',t:v,ts:Date.now()});saveC();draw()}};draw()}
/* ---------- profils ---------- */
function frBtns(uid){const s=frState(uid);if(s==='me')return'';
 if(s==='friend')return `<button type="button" class="cmbt k" data-f="rm">✓ Amis</button>`;
 if(s==='out')return `<button type="button" class="cmbt" data-f="cancel">Demande envoyée</button>`;
 if(s==='in')return `<button type="button" class="cmbt y" data-f="ok">Accepter</button><button type="button" class="cmbt" data-f="no">Refuser</button>`;
 return `<button type="button" class="cmbt y" data-f="add">Ajouter en ami</button>`}
function frAct(uid,a){const u=uOf(uid);
 if(a==='add'){CS.fr[uid]='out';saveC();comToast('Demande envoyée à '+u.n);if(uid==='marion'||uid==='paul')setTimeout(()=>{if(CS.fr[uid]==='out'){CS.fr[uid]='friend';CS.nt.unshift({k:'fr',u:uid,ts:Date.now()});saveC();comToast(u.n+' a accepté ta demande');if(!$('#pgCom').hidden)comRender()}},4000)}
 else if(a==='cancel'||a==='rm'||a==='no'){delete CS.fr[uid];saveC()}
 else if(a==='ok'){CS.fr[uid]='friend';saveC();comToast('Vous êtes maintenant amis')}}
function comProfile(uid){const O=$('#comU'),u=uOf(uid);if(!u)return;O.hidden=false;
 const draw=()=>{const ps=allPosts().filter(p=>p.u===uid&&!CS.hid[p.id]&&(uid==='me'||p.vis!=='ami'||frState(uid)==='friend')),nf=uid==='me'?Object.values(CS.fr).filter(v=>v==='friend').length:[0,3,5,8][hue(u.n)%4]+4;
  O.innerHTML=`<div class="sumh"><button class="ovx" type="button" id="cux" aria-label="Retour">←</button><h2>Profil</h2></div><div class="cmprof">${avHTML(uid,'big')}<h3>${esc(u.n)}${u.v?' <span class="ck" style="display:inline-flex;width:18px;height:18px;border-radius:50%;background:#1f8a4c;color:#fff;font:800 11px/18px Poppins;justify-content:center" aria-label="Profil vérifié">✓</span>':''}</h3><p>${esc(u.c)}${uid==='me'?'':' · '+away(u)}</p>${uid==='me'?`<textarea class="cminp" id="cubio" maxlength="140" placeholder="Ta présentation en une phrase" aria-label="Ma présentation">${esc(CS.bio)}</textarea>`:`<p>${esc(u.bio)}</p>`}<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${frBtns(uid)}</div></div>
  <div class="cmst"><div><b>${Math.round(u.km).toLocaleString('fr-FR')} km</b>parcourus</div><div><b>${u.r}</b>sorties</div><div><b>${nf}</b>amis</div></div>
  <div class="cmbk">Son vélo : ${esc(BIKES[u.bk][0])} ${esc(BIKES[u.bk][1])}${bikeSvg(u.bk,true).replace('width="64" height="38"','width="100%"')}</div>
  <h2 class="st" style="font-size:16px;margin:6px 0 8px">Publications</h2>${ps.length?ps.map(cardHTML).join(''):'<p class="cme">Aucune publication visible.</p>'}${uid==='me'?'':`<button type="button" class="cmbt big" data-a="blk">Bloquer ${esc(u.n.split(' ')[0])}</button>`}`;
  $('#cux').onclick=()=>{if(uid==='me'){const b=$('#cubio');if(b){CS.bio=b.value.slice(0,140);saveC()}}O.hidden=true;if(!$('#pgCom').hidden)comRender()};
  O.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{frAct(uid,b.dataset.f);draw()});
  const bk=O.querySelector('[data-a="blk"]');if(bk)bk.onclick=()=>comBlock(uid);
  O.querySelectorAll('.cmp').forEach(el=>{});bindCards(O);O.scrollTop=O.scrollTop};draw();O.scrollTop=0}
/* ---------- amis ---------- */
function comFriends(tab){const O=$('#comF');O.hidden=false;let q='';
 const draw=()=>{const fr=Object.keys(CS.fr).filter(k=>CS.fr[k]==='friend'),inn=Object.keys(CS.fr).filter(k=>CS.fr[k]==='in'),sg=Object.keys(CU).filter(k=>visUser(k)&&!CS.fr[k]&&!CS.blk[k]),bl=Object.keys(CS.blk).filter(k=>CS.blk[k]);
  const row=(k,btn,sub)=>`<div class="cmrow">${avHTML(k,'')}<button type="button" class="tx" data-u="${k}"><b>${esc(uOf(k).n)}</b><small>${sub||esc(uOf(k).c)+' · '+away(uOf(k))}</small></button><span class="bt">${btn}</span></div>`;
  const f=l=>l.filter(k=>uOf(k).n.toLowerCase().includes(q.toLowerCase()));
  const L=tab==='amis'?f(fr).map(k=>row(k,`<button type="button" class="cmbt" data-f="rm:${k}">Retirer</button>`)):tab==='dem'?f(inn).map(k=>row(k,`<button type="button" class="cmbt y" data-f="ok:${k}">Accepter</button><button type="button" class="cmbt" data-f="no:${k}">Refuser</button>`)):f(sg).map(k=>row(k,`<button type="button" class="cmbt y" data-f="add:${k}">Ajouter</button>`));
  O.innerHTML=`<div class="sumh"><button class="ovx" type="button" id="cfx" aria-label="Retour">←</button><h2>Mes amis</h2></div><div class="cmtabs"><button type="button" data-ft="amis" aria-pressed="${tab==='amis'}">Amis (${fr.length})</button><button type="button" data-ft="dem" aria-pressed="${tab==='dem'}">Demandes (${inn.length})</button><button type="button" data-ft="sug" aria-pressed="${tab==='sug'}">Suggestions</button></div><input class="cminp" type="search" id="cfq" placeholder="Chercher un cycliste" aria-label="Chercher un cycliste" value="${esc(q)}" style="margin:0 0 10px">${L.length?L.join(''):'<p class="cme">'+(tab==='dem'?'Aucune demande en attente.':tab==='amis'?'Pas encore d’amis. Regarde les suggestions.':'Plus de suggestions pour l’instant.')+'</p>'}${bl.length?`<h2 class="st" style="font-size:14px;margin:16px 0 6px">Personnes bloquées</h2>${bl.map(k=>row(k,`<button type="button" class="cmbt" data-f="unb:${k}">Débloquer</button>`,'Bloquée')).join('')}`:''}`;
  $('#cfx').onclick=()=>{O.hidden=true;if(!$('#pgCom').hidden)comRender()};
  O.querySelectorAll('[data-ft]').forEach(b=>b.onclick=()=>{tab=b.dataset.ft;draw()});
  const qi=$('#cfq');qi.oninput=()=>{q=qi.value;const pos=qi.selectionStart;draw();const n=$('#cfq');n.focus();n.setSelectionRange(pos,pos)};
  O.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>comProfile(b.dataset.u));
  O.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const[a,k]=b.dataset.f.split(':');if(a==='unb'){delete CS.blk[k];saveC()}else frAct(k,a);draw()})};draw()}
/* ---------- notifications ---------- */
function comNotifs(){const O=$('#comN');O.hidden=false;CS.ntSeen=CS.nt.length;saveC();
 const rq=Object.keys(CS.fr).filter(k=>CS.fr[k]==='in');
 const txt=n=>n.k==='like'?`<b>${esc(uOf(n.u).n)}</b> a aimé ta publication`:n.k==='cm'?`<b>${esc(uOf(n.u).n)}</b> a commenté : « ${esc(n.t)} »`:n.k==='fr'?`<b>${esc(uOf(n.u).n)}</b> a accepté ta demande d’ami`:n.k==='sun'?`<b>Sortie du dimanche</b> : ${esc(n.t)}. Tu viens ?`:n.k==='open'?`<b>Ta sortie est ouverte à ${esc(n.c)} !</b> Première boucle dimanche à 9 h.`:n.k==='mod'?`<b>Signalement reçu.</b> ${esc(n.t)}`:'';
 O.innerHTML=`<div class="sumh"><button class="ovx" type="button" id="cnx" aria-label="Retour">←</button><h2>Notifications</h2></div>${rq.map(k=>`<div class="cmrow">${avHTML(k,'')}<button type="button" class="tx" data-fr="1"><b>${esc(uOf(k).n)}</b><small>veut devenir ton ami</small></button></div>`).join('')}${CS.nt.length?CS.nt.map(n=>`<div class="cmrow">${(n.k==='sun'||n.k==='open'||n.k==='mod')?'<span class="cmav sun">M</span>':avHTML(n.u,'')}<button type="button" class="tx" ${(n.k==='sun'||n.k==='open'||n.k==='mod')?'data-sun="1"':''} ${n.p?`data-p="${n.p}"`:''}><b style="font-weight:500">${txt(n)}</b><small>${ago(n.ts)}</small></button></div>`).join(''):(rq.length?'':'<p class="cme">Rien de nouveau pour l’instant.</p>')}`;
 $('#cnx').onclick=()=>{O.hidden=true;comRender()};O.querySelectorAll('[data-fr]').forEach(b=>b.onclick=()=>{O.hidden=true;comFriends('dem')});
 O.querySelectorAll('[data-sun]').forEach(b=>b.onclick=()=>{O.hidden=true;CS.sub='fil';saveC();comRender()});O.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{O.hidden=true;comComments(b.dataset.p)});O.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>comProfile(b.dataset.u))}
/* ---------- publier ---------- */
let CP=null;
function shrink(file,cb){const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.7))};im.src=fr.result};fr.readAsDataURL(file)}
function addPhotos(files,list,cb){const fs=[...files].slice(0,Math.max(0,4-list.length));let n=fs.length;if(!n){cb();return}fs.forEach(f=>shrink(f,src=>{list.push({src});if(--n===0)cb()}))}
const sample=()=>({scene:['campagne','boulangerie','pause','foret'][Math.floor(Math.random()*4)],seed:1+Math.floor(Math.random()*6)});
const thumbsHTML=l=>l.length?`<div class="cmth">${l.map((m,i)=>`<div class="th">${m.src?`<img src="${m.src}" alt="Photo ${i+1}">`:scene(m.scene,m.seed)}<button type="button" data-rm="${i}" aria-label="Retirer la photo ${i+1}">×</button></div>`).join('')}</div>`:'';
function makePost(ride,imgs,text,vis){const p={id:'m'+Date.now(),u:'me',ts:Date.now(),text:(text||'').trim(),vis:vis||'pub',lk:0,cm:[]};if(ride)p.loop=rideLoop(ride);if(imgs&&imgs.length)p.imgs=imgs.slice();CS.mine.unshift(p);CS.mine=CS.mine.slice(0,8);saveC();if(!saveOk()){CS.mine.forEach(x=>{(x.imgs||[]).forEach((m,i)=>{if(m.src)x.imgs[i]={scene:'campagne',seed:1}})});saveC()}return p}
function comCompose(o){CP={type:o.type||null,ride:o.ride||null,img:null,imgs:[],vis:'pub',text:'',fixed:o.ride?1:0};if(o.ride&&!o.type)CP.type='boucle';comComposeDraw()}
function rideLoop(r){return{name:r[1],km:r[2],h:r[3],gain:r[4],stops:r[5].map(x=>x[0]),seed:Math.abs(hash(r[1]+r[0]))%20}}
function comComposeDraw(){const O=$('#comP');O.hidden=false;const keep=()=>{const t=$('#cpt');if(t)CP.text=t.value;const v=$('#cpv');if(v)CP.vis=v.value};
 if(!CP.type){O.innerHTML=`<div class="sumh"><button class="ovx" type="button" id="cpx" aria-label="Fermer">×</button><h2>Publier</h2></div><p class="sub" style="margin:0 0 10px">Que veux-tu partager ?</p><div class="cmtype"><button type="button" data-ty="boucle">Une boucle<small>Un de tes parcours, avec ses boulangeries</small></button><button type="button" data-ty="photo">Une photo<small>Paysage, pause, sortie</small></button><button type="button" data-ty="velo">Mon vélo<small>Montre ton vélo du garage</small></button><button type="button" data-ty="texte">Un message<small>Une question, un conseil</small></button></div>`;
  $('#cpx').onclick=()=>{O.hidden=true};O.querySelectorAll('[data-ty]').forEach(b=>b.onclick=()=>{CP.type=b.dataset.ty;if(CP.type==='boucle'&&!CP.ride)CP.ride=RIDES[0];if(CP.type==='velo')CP.img={bike:Math.min(BIKES.length-1,lvOf(XPOF()))};comComposeDraw()});return}
 const rides=RIDES.slice(0,6);
 O.innerHTML=`<div class="sumh"><button class="ovx" type="button" id="cpx" aria-label="Retour">←</button><h2>${{boucle:'Partager une boucle',photo:'Partager une photo',velo:'Mon vélo',texte:'Un message'}[CP.type]}</h2></div>
 ${CP.type==='boucle'?(CP.fixed&&CP.ride?`<div class="cmnote" style="margin:0"><b>Ta sortie</b> · ${esc(CP.ride[1])} · ${String(CP.ride[2]).replace('.',',')} km<br>${esc(fD(CP.ride[0]))}</div><p class="cmnote">Le départ et l’arrivée sont floutés : les 200 premiers et derniers mètres ne sont jamais partagés, pour protéger ton domicile.</p>`:`<span class="cmlab">Quelle sortie ?</span><div class="cmpick">${rides.map((r,i)=>`<button type="button" data-ri="${i}" aria-pressed="${CP.ride===r||(CP.ride&&rkey(CP.ride)===rkey(r))}">${esc(r[1])} · ${String(r[2]).replace('.',',')} km<small>${esc(fD(r[0]))}</small></button>`).join('')}${CP.ride&&!rides.some(r=>rkey(r)===rkey(CP.ride))?`<button type="button" aria-pressed="true">${esc(CP.ride[1])} · ${String(CP.ride[2]).replace('.',',')} km<small>Ta sortie du jour</small></button>`:''}</div><p class="cmnote">Le départ et l’arrivée sont floutés : les 200 premiers et derniers mètres ne sont jamais partagés, pour protéger ton domicile.</p>`):''}
 ${CP.type==='velo'?`<div class="cmpv">${bikeArt(CP.img.bike)}</div>`:''}
 <label class="cmlab" for="cpt">${CP.type==='texte'?'Ton message':'Une légende (facultatif)'}</label><textarea class="cminp" id="cpt" maxlength="280" placeholder="${CP.type==='velo'?'Mon nouveau vélo, mes premières impressions…':'Écris quelque chose…'}">${esc(CP.text)}</textarea>
 ${CP.type==='photo'||CP.type==='boucle'?`<span class="cmlab">${CP.type==='photo'?'Tes photos':'Ajouter des photos (facultatif)'} · jusqu’à 4</span><div style="display:flex;gap:8px;flex-wrap:wrap"><label class="cmbt" style="cursor:pointer">Choisir des photos<input type="file" id="cpf" accept="image/*" multiple style="position:absolute;opacity:0;width:1px;height:1px"></label><button type="button" class="cmbt" id="cpd">Photo d’exemple</button></div>${thumbsHTML(CP.imgs)}<p class="cmnote">Avant de publier : ne montre pas ton domicile, ni de visages sans l’accord des personnes.</p>`:''}
 <label class="cmlab" for="cpv">Qui peut voir ?</label><select class="cminp" id="cpv">${isMinor()?'':`<option value="pub"${CP.vis==='pub'?' selected':''}>Tout le monde</option>`}<option value="ami"${CP.vis==='ami'?' selected':''}>Mes amis seulement</option></select>
 <button type="button" class="cmbt y big" id="cpp"${(CP.type==='photo'&&!CP.imgs.length)?' disabled':''}>Publier</button>`;
 $('#cpx').onclick=()=>{keep();if(CP.type&&!CP.fixed){CP.type=null;CP.img=null;CP.imgs=[];comComposeDraw()}else O.hidden=true};
 O.querySelectorAll('[data-ri]').forEach(b=>b.onclick=()=>{keep();CP.ride=rides[+b.dataset.ri];comComposeDraw()});
 const f=$('#cpf');if(f)f.onchange=()=>{if(!f.files.length)return;keep();addPhotos(f.files,CP.imgs,comComposeDraw)};
 const d=$('#cpd');if(d)d.onclick=()=>{keep();if(CP.imgs.length<4)CP.imgs.push(sample());comComposeDraw()};
 O.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{keep();CP.imgs.splice(+b.dataset.rm,1);comComposeDraw()});
 $('#cpp').onclick=()=>{keep();const p=makePost(CP.type==='boucle'?CP.ride:null,CP.imgs,CP.text,CP.vis);if(CP.img){p.img=CP.img;saveC()}
  O.hidden=true;CS.sub='fil';CS.tab='pour';showPg('c');comToast('Publié dans la communauté');simReact(p.id)}}
function saveOk(){try{return localStorage.getItem(CK)!=null}catch(e){return false}}
/* réactions simulées (démo) : quelques secondes après ta publication */
function simReact(id){const who=['lea','thomas','marion'].filter(k=>!CS.blk[k]);if(!who.length)return;
 setTimeout(()=>{const u=who[0];CS.xl[id]=(CS.xl[id]||0)+1;CS.nt.unshift({k:'like',u,p:id,ts:Date.now()});saveC();comToast(uOf(u).n+' a aimé ta publication');if(!$('#pgCom').hidden&&CS.sub==='fil')comRender()},3500);
 setTimeout(()=>{const u=who[1]||who[0],t=['Super !','Belle sortie !','Merci du partage.'][Math.floor(Math.random()*3)];(CS.cm[id]=CS.cm[id]||[]).push({u,t,ts:Date.now()});CS.nt.unshift({k:'cm',u,t,p:id,ts:Date.now()});saveC();comToast(uOf(u).n+' a commenté ta publication');if(!$('#pgCom').hidden&&CS.sub==='fil')comRender()},8000)}
/* ---------- bienvenue / charte ---------- */
/* ---------- groupes ---------- */
function groupsRender(){const B=$('#cmBody');
 B.innerHTML=`<p class="sub" style="margin:0 0 10px">Rejoins un groupe pour discuter et rouler ensemble.</p>${([mainCity()].concat(nearCities()).forEach(ensureCityGroup),Object.keys(GROUPS).sort((a,b)=>(b===cgKey(mainCity()))-(a===cgKey(mainCity()))).filter(grpVis)).map(k=>{const g=GROUPS[k],j=!!CS.gj[k];return `<div class="cmgr"><b>${esc(g.n)}</b><small>${esc(g.c)} · ${g.m+(j?1:0)} membres</small><small>${esc(g.about)}</small><div style="display:flex;gap:8px"><button type="button" class="cmbt k" data-go="${k}">Ouvrir</button><button type="button" class="cmbt ${j?'':'y'}" data-gj="${k}">${j?'✓ Membre':CS.gp[k]?'Demande envoyée':'Rejoindre'}</button></div></div>`}).join('')}<p class="cmnote">La création de ton propre groupe arrivera plus tard.</p>`;
 B.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>comGroup(b.dataset.go));
 B.querySelectorAll('[data-gj]').forEach(b=>b.onclick=()=>joinGate(b.dataset.gj,groupsRender))}
const evGo=e=>e.going.concat(CS.rsvp[e.id]?['me']:[]);
function comGroup(k){const g=GROUPS[k],O=$('#comG');O.hidden=false;
 const draw=()=>{const j=!!CS.gj[k],evs=g.ev.concat(CS.ev.filter(e=>e.g===k)).sort((a,b)=>a.when-b.when),msgs=g.msg.map(m=>({u:m[0],t:m[1],ts:T0-m[2]*MIN})).concat(CS.gmsg[k]||[]);
  O.innerHTML=`<div class="sumh"><button class="ovx" type="button" id="cgx" aria-label="Retour">←</button><h2>${esc(g.n)}</h2></div><p class="sub" style="margin:0 0 6px">${esc(g.c)} · ${g.m+(j?1:0)} membres</p><p style="margin:0 0 6px;font:500 13.5px/1.45 Poppins,sans-serif">${esc(g.about)}</p><p class="cmnote" style="margin:0 0 10px"><b>Règles du groupe.</b> ${esc(g.rules)}</p>
  <button type="button" class="cmbt ${j?'':'y'} big" id="cgj" style="margin:0 0 6px">${j?'✓ Tu es membre (quitter)':CS.gp[k]?'Demande envoyée (annuler)':'Rejoindre le groupe'}</button>
  <h2 class="st" style="font-size:16px;margin:14px 0 8px">Prochaines sorties</h2>${evs.map(e=>{const gl=evGo(e),full=gl.length>=e.max,me=!!CS.rsvp[e.id];return `<div class="cmev"><b>${esc(e.t)}</b><span class="m">${esc(fWhen(e.when))}<br>Rendez-vous : ${esc(e.place)} (lieu public)<br>${e.km} km · allure ${esc(e.pace)}${e.stop?'<br>Pause : '+esc(e.stop):''}</span><div class="mm">${gl.slice(0,4).map(u=>avHTML(u,'sm')).join('')}<small>${gl.length} inscrit${gl.length>1?'s':''} sur ${e.max}</small></div><button type="button" class="cmbt ${me?'':'y'}" data-rv="${e.id}"${(!j||(full&&!me))?' disabled':''}>${me?'✓ Je participe (annuler)':full?'Complet':j?'Je participe':'Rejoins le groupe pour participer'}</button></div>`}).join('')||'<p class="cme">Aucune sortie prévue.</p>'}
  ${j?`<button type="button" class="cmbt big" id="cge">Proposer une sortie</button>`:''}
  <h2 class="st" style="font-size:16px;margin:16px 0 8px">Discussion</h2><div class="cmcm" style="margin-bottom:12px">${msgs.map(m=>`<div class="c">${avHTML(m.u,'sm')}<div class="b"><b>${esc(uOf(m.u).n)}</b>${esc(m.t)}<br><small>${ago(m.ts)}</small></div></div>`).join('')}</div>${j?`<form class="cmsend" id="cgf"><input type="text" id="cgi" maxlength="240" placeholder="Écrire au groupe…" aria-label="Ton message"><button type="submit" class="cmbt y">Envoyer</button></form>`:'<p class="cme" style="padding:6px">Rejoins le groupe pour écrire.</p>'}`;
  $('#cgx').onclick=()=>{O.hidden=true;if(!$('#pgCom').hidden)comRender()};
  $('#cgj').onclick=()=>joinGate(k,draw);
  O.querySelectorAll('[data-rv]').forEach(b=>b.onclick=()=>{const id=b.dataset.rv;CS.rsvp[id]=CS.rsvp[id]?0:1;saveC();draw()});
  const ge=$('#cge');if(ge)ge.onclick=()=>comEvent(k,draw);
  const gf=$('#cgf');if(gf)gf.onsubmit=e=>{e.preventDefault();const v=$('#cgi').value.trim();if(!v)return;(CS.gmsg[k]=CS.gmsg[k]||[]).push({u:'me',t:v,ts:Date.now()});saveC();draw();const s=O.scrollHeight;O.scrollTop=s};
  O.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>comProfile(b.dataset.u))};draw();O.scrollTop=0}
function comEvent(k,done){const S=sheet(`<h3>Proposer une sortie</h3><label class="cmlab" for="ev_t">Titre</label><input class="cminp" id="ev_t" maxlength="60" placeholder="Boucle du dimanche"><label class="cmlab" for="ev_d">Date et heure</label><input class="cminp" id="ev_d" type="datetime-local"><label class="cmlab" for="ev_p">Rendez-vous (lieu public)</label><input class="cminp" id="ev_p" maxlength="80" placeholder="Parvis de la gare"><label class="cmlab" for="ev_k">Distance (km)</label><input class="cminp" id="ev_k" type="number" min="10" max="200" value="50"><label class="cmlab" for="ev_a">Allure</label><select class="cminp" id="ev_a"><option>Tranquille, 18 à 20 km/h</option><option selected>Modérée, 22 à 24 km/h</option><option>Soutenue, 26 km/h et plus</option></select><label class="cmlab" for="ev_n">Places</label><input class="cminp" id="ev_n" type="number" min="2" max="30" value="10"><p>Choisis toujours un lieu public, jamais ton domicile.</p><button type="button" class="cmbt y big" id="ev_ok">Publier la sortie</button><button type="button" class="cmbt big" id="ev_no">Annuler</button>`);
 $('#ev_no').onclick=closeSheet;
 $('#ev_ok').onclick=()=>{const t=$('#ev_t').value.trim()||'Sortie',d=$('#ev_d').value,pl=$('#ev_p').value.trim();if(!d||!pl){$('#ev_p').style.borderColor='#E5432D';return}
  const ts=new Date(d).getTime();CS.ev.push({id:'u'+Date.now(),g:k,t,when:ts,place:pl,km:+$('#ev_k').value||50,pace:$('#ev_a').value.split(', ')[1]||'22 à 24 km/h',max:+$('#ev_n').value||10,going:['me'],stop:''});CS.rsvp[CS.ev[CS.ev.length-1].id]=0;saveC();closeSheet();done()}}
/* ===== vers 60 : sécurité (âge, compte Jeune, zone de confidentialité, contact de confiance, groupes non mixtes, signalements graves) ===== */
CS.gp=CS.gp||{};CS.safe=CS.safe||{};CS.pe=CS.pe||'';CS.par=CS.par||'';CS.zone=CS.zone||500;CS.gen=CS.gen||'';CS.disc=!!CS.disc;CS.bd=CS.bd||'';
CU.lola={n:'Lola Garnier',c:'Versailles',d:3,v:0,bk:4,km:620,r:15,y:1,bio:'Je roule avec ma bande de copains, le mercredi.'};
CU.noah={n:'Noah Lambert',c:'Le Chesnay',d:4,v:0,bk:6,km:410,r:11,y:1,bio:'Première année de vélo de route.'};
SEED.push({id:'p11',u:'lola',ts:T0-90*MIN,vis:'ami',text:'Ma première sortie de 40 km, je suis fière !',img:{scene:'campagne',seed:5},lk:9,cm:[['noah','Bravo !',60]]},
 {id:'p12',u:'noah',ts:T0-250*MIN,vis:'ami',text:'Un petit tour avant les cours. Il fait frais mais ça valait le coup.',loop:{name:'Petite boucle du Chesnay',km:28,h:1.2,gain:180,stops:[],seed:8},lk:6,cm:[]});
ICO.shield='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function ageOf(bd){if(!bd)return null;const d=new Date(bd+'T12:00:00'),n=new Date();let a=n.getFullYear()-d.getFullYear();if(n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate()))a--;return a}
function myAge(){return ageOf(CS.bd)}
function isMinor(){const a=myAge();return a!=null&&a<18}
function isY(u){return !!(CU[u]&&CU[u].y)}
function visUser(u){return u==='me'||(isMinor()?isY(u):!isY(u))}
function grpVis(k){const g=GROUPS[k];return isMinor()?!!g.y:!g.y}
function helpHTML(){return '<ul class="cmhelp"><li><b>3018</b> harcèlement et violences numériques</li><li><b>119</b> enfance en danger</li><li><b>3919</b> violences faites aux femmes</li><li><b>17 ou 112</b> urgence</li><li><b>Pharos</b> signaler un contenu illicite (internet-signalement.gouv.fr)</li></ul>'}
GROUPS.elles.w=1;GROUPS.elles.about+=' Groupe non mixte : adhésion validée par les animatrices.';
const YEV={id:'yev_'+new Date(nextDow(6,14)).toISOString().slice(0,10),t:'Sortie jeunes : tour du parc de Versailles',when:nextDow(6,14),place:'Parvis de la gare de Versailles Chantiers',km:32,gain:150,seed:5,pace:'18 à 20 km/h',max:12,going:['lola','noah'],stop:''};
GROUPS.jeunes={n:'Jeunes rouleurs Versailles',m:34,c:'Versailles',y:1,about:'Pour les 15 à 17 ans. Sorties encadrées par un adulte référent vérifié.',rules:'Casque obligatoire. On roule en groupe, jamais seul. Un parent donne son accord avant la première sortie.',ev:[YEV],msg:[['lola','Qui vient samedi ?',300],['noah','Moi !',200]]};
/* ---------- bienvenue : date de naissance, compte Jeune, charte ---------- */
function comWelcome(){const O=$('#comW');O.hidden=false;const a=myAge();
 if(a==null)return stepDate(O);if(a<15)return stepBlocked(O);if(a<18&&!CS.pe)return stepYoung(O);return stepCharte(O)}
function stepDate(O){const today=new Date().toISOString().slice(0,10);
 O.innerHTML=`<div class="cmwel"><div class="sumh"><h2>Ta date de naissance</h2></div><p class="sub" style="margin:0">On en a besoin pour adapter la communauté à ton âge et te protéger. Elle n’est jamais affichée aux autres.</p><label class="cmlab" for="cwd">Date de naissance</label><input class="cminp" id="cwd" type="date" max="${today}" min="1920-01-01"><p class="cmnote" id="cwe" role="alert"></p><button type="button" class="cmbt y big" id="cwn">Continuer</button><button type="button" class="cmbt big" id="cwc">Plus tard</button></div>`;
 $('#cwn').onclick=()=>{const v=$('#cwd').value,a=ageOf(v);if(!v||a==null||a<0||a>110){$('#cwe').textContent='Indique ta vraie date de naissance.';return}CS.bd=v;saveC();comWelcome()};
 $('#cwc').onclick=()=>{O.hidden=true;showPg('h')}}
function stepBlocked(O){O.innerHTML=`<div class="cmwel"><div class="sumh"><h2>Communauté réservée aux 15 ans et plus</h2></div><p class="sub" style="margin:0">En France, il faut avoir 15 ans pour partager en ligne sans l’accord d’un parent. Tu pourras nous rejoindre à tes 15 ans.</p><button type="button" class="cmbt y big" id="cwb">Retour à l’accueil</button><button type="button" class="cmbt dm-only big" id="cwr">Démo : changer la date de naissance</button></div>`;
 $('#cwb').onclick=()=>{O.hidden=true;showPg('h')};$('#cwr').onclick=()=>{CS.bd='';saveC();comWelcome()}}
function stepYoung(O){O.innerHTML=`<div class="cmwel"><div class="sumh"><h2>Ton compte Jeune</h2></div><p class="sub" style="margin:0">À ton âge (15 à 17 ans), des protections sont activées automatiquement. Tu ne peux pas les désactiver.</p><ul><li>Ton profil est privé : seuls tes amis le voient.</li><li>Tes publications ne sont visibles que par tes amis.</li><li>Pas de messages privés. Tu écris dans les commentaires et les groupes.</li><li>Tu échanges avec d’autres jeunes, pas avec des adultes.</li><li>Seule ta ville est affichée, jamais ta position exacte.</li><li>Pour rejoindre une sortie, un parent doit donner son accord.</li></ul><label class="cmlab" for="cwp">E-mail d’un parent (pour l’informer de ton inscription)</label><input class="cminp" id="cwp" type="email" inputmode="email" autocomplete="off" placeholder="parent@exemple.fr"><p class="cmnote" id="cwe" role="alert"></p><button type="button" class="cmbt y big" id="cwn">Continuer</button></div>`;
 $('#cwn').onclick=()=>{const v=$('#cwp').value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){$('#cwe').textContent='Indique une adresse e-mail valide.';return}CS.pe=v;CS.disc=true;CS.zone=1000;if(!CS.fr.lola)CS.fr.lola='friend';saveC();comWelcome()}}
function stepCharte(O){const y=isMinor();
 O.innerHTML=`<div class="cmwel"><div class="sumh"><h2>Bienvenue dans la communauté</h2></div><p class="sub" style="margin:0">Un espace pour partager tes boucles, tes pauses et ton vélo avec d’autres cyclistes.</p><ul><li>Reste bienveillant : pas de moquerie ni de harcèlement.</li><li>Ton domicile reste secret : le début et la fin de tes boucles sont coupés.</li><li>Personne ne voit ta position en direct.</li><li>Pas de photo d’une personne sans son accord.</li><li>Tu choisis qui te voit. Tu peux signaler ou bloquer à tout moment.</li><li>Rendez-vous toujours dans un lieu public.</li></ul><p class="cmnote">Retrouve tous tes réglages dans « Sécurité et confidentialité » (le bouclier en haut). ${y?'Compte Jeune activé.':''} Version de démonstration : les profils et publications sont fictifs, rien n’est envoyé.</p><button type="button" class="cmbt y big" id="cwo">J’accepte la charte</button></div>`;
 $('#cwo').onclick=()=>{CS.ok=1;saveC();O.hidden=true;comRender()}}
/* ---------- sécurité et confidentialité ---------- */
function comSecurity(){let O=$('#comSec');if(!O){document.querySelector('.app').insertAdjacentHTML('beforeend','<div class="ov cmov" id="comSec" hidden role="dialog" aria-label="Sécurité et confidentialité"></div>');O=$('#comSec')}
 O.hidden=false;
 const draw=()=>{const y=isMinor(),z=y?1000:CS.zone,tc=CS.tc||{n:'',c:''};
  O.innerHTML=`<div class="sumh"><button class="ovx" type="button" id="csx" aria-label="Retour">←</button><h2>Sécurité et confidentialité</h2></div><div class="cmsec">
  <div class="cmbadge${y?' y':''}">${y?'Compte Jeune · 15 à 17 ans':'Compte adulte'}</div>
  <h3>Mon profil</h3>
  <label class="cmtg"><input type="checkbox" id="sd"${(y||CS.disc)?' checked':''}${y?' disabled':''}><span><b>Mode discret</b><small>${y?'Imposé à ton âge : seuls tes amis voient ton profil.':'Seuls tes amis voient ton profil. Tu n’apparais pas dans la recherche.'}</small></span></label>
  <label class="cmlab" for="sz">Zone de confidentialité</label><select class="cminp" id="sz"${y?' disabled':''}>${[200,500,1000,2000].map(m=>`<option value="${m}"${z===m?' selected':''}>${m>=1000?m/1000+' km':m+' m'}</option>`).join('')}</select>
  <p class="cmnote">Le début et la fin de tes boucles partagées sont coupés sur cette distance autour de chez toi. ${y?'Fixée à 1 km à ton âge.':''}</p>
  <h3>Messages et contacts</h3><p class="cmnote">Personne ne peut t’écrire sans être ton ami. ${y?'Les messages privés sont désactivés à ton âge : tu écris dans les commentaires et les groupes.':'Les messages privés arriveront plus tard, entre amis seulement et sans images.'}</p>
  <h3>Genre (facultatif)</h3><select class="cminp" id="sg" aria-label="Genre"><option value=""${CS.gen===''?' selected':''}>Je ne précise pas</option><option value="f"${CS.gen==='f'?' selected':''}>Femme</option><option value="m"${CS.gen==='m'?' selected':''}>Homme</option><option value="x"${CS.gen==='x'?' selected':''}>Autre</option></select><p class="cmnote">Sert uniquement à rejoindre les groupes non mixtes. Jamais affiché, jamais utilisé pour de la publicité.</p>
  <h3>Contact de confiance</h3><p class="cmnote">Il est prévenu quand tu le demandes pendant une sortie (« Bien rentré(e) » ou « Je ne me sens pas à l’aise »).</p>
  <input class="cminp" id="tn" maxlength="40" placeholder="Prénom" aria-label="Prénom du contact" value="${esc(tc.n)}"><input class="cminp" id="tc" maxlength="60" placeholder="Téléphone ou e-mail" aria-label="Téléphone ou e-mail du contact" value="${esc(tc.c)}"><button type="button" class="cmbt big" id="tsave">Enregistrer le contact</button>
  <h3>Numéros utiles</h3>${helpHTML()}
  <h3>Mes données</h3><button type="button" class="cmbt big" id="sx">Télécharger mes données</button><button type="button" class="cmbt d big" id="sdel">Supprimer mon compte</button>
  <button type="button" class="cmbt dm-only big" id="sok">Démo : valider mes demandes de groupe</button><button type="button" class="cmbt dm-only big" id="sre">Démo : changer ma date de naissance</button></div>`;
  $('#csx').onclick=()=>{O.hidden=true;if(!$('#pgCom').hidden)comRender()};
  const sd=$('#sd');if(sd)sd.onchange=()=>{CS.disc=sd.checked;saveC()};
  const sz=$('#sz');if(sz)sz.onchange=()=>{CS.zone=+sz.value;saveC()};
  $('#sg').onchange=()=>{CS.gen=$('#sg').value;saveC()};
  $('#tsave').onclick=()=>{const n=$('#tn').value.trim(),c=$('#tc').value.trim();if(!n||!c){comToast('Indique un prénom et un téléphone ou une adresse e-mail.');return}CS.tc={n,c};saveC();comToast('Contact de confiance enregistré : '+n+'.');draw()};
  $('#sx').onclick=()=>comToast('Tes données seront envoyées par e-mail (maquette).');
  $('#sdel').onclick=()=>sheet(`<h3>Supprimer ton compte ?</h3><p>Tes publications, commentaires, amis et inscriptions sont supprimés. Cette action est définitive.</p><button type="button" class="o d" data-a="y">Supprimer mon compte</button><button type="button" class="o" data-a="n">Annuler</button>`,S=>S.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(b.dataset.a==='y'){try{localStorage.removeItem(CK)}catch(e){}location.reload()}else closeSheet()}));
  $('#sok').onclick=()=>{Object.keys(CS.gp).forEach(k=>{if(CS.gp[k]){CS.gj[k]=1;CS.gp[k]=0}});saveC();comToast('Demandes de groupe validées.')};
  $('#sre').onclick=()=>{CS.bd='';CS.pe='';CS.ok=0;CS.disc=false;saveC();O.hidden=true;comRender();comWelcome()}};draw();O.scrollTop=0}
/* ---------- sortie : prévenir un proche, pas à l'aise ---------- */
function safeBlock(e,j){if(!j)return'';const tc=CS.tc;return `<div class="cmsafe"><label class="cmtg"><input type="checkbox" data-sb="1"${CS.safe[e.id]?' checked':''}><span><b>Prévenir ${tc?esc(tc.n):'mon contact de confiance'} quand je suis bien rentré(e)</b><small>${tc?'Message automatique à la fin de la sortie.':'Ajoute d’abord un contact de confiance.'}</small></span></label><button type="button" class="cmbt d" data-sos="1">Je ne me sens pas à l’aise</button></div>`}
function safeBind(B,e){const sb=B.querySelector('[data-sb]');if(sb)sb.onchange=()=>{if(!CS.tc){sb.checked=false;comSecurity();return}CS.safe[e.id]=sb.checked;saveC();comToast(sb.checked?CS.tc.n+' sera prévenu(e) quand tu rentres.':'Message annulé.')};
 const so=B.querySelector('[data-sos]');if(so)so.onclick=()=>sheet(`<h3>Tu ne te sens pas à l’aise ?</h3><p>${CS.tc?'On prévient '+esc(CS.tc.n)+' et le capitaine de la sortie. ':'Ajoute un contact de confiance pour le prévenir. '}Tu n’as aucune explication à donner. Aucune position n’est partagée sans ton accord.</p>${helpHTML()}<button type="button" class="o" data-a="r">Signaler un comportement</button>${CS.tc?'':'<button type="button" class="o" data-a="c">Ajouter un contact de confiance</button>'}<button type="button" class="o" data-a="x">Fermer</button>`,S=>S.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='r')reportSheet('Que s’est-il passé ?');else if(a==='c'){closeSheet();comSecurity()}else closeSheet()}))}
/* ---------- sortie ouverte aux jeunes ---------- */
function youthCard(){const e=YEV,j=!!CS.rsvp[e.id],st=CS.par;
 const btn=j?'<button type="button" class="cmbt big" data-yj="1">✓ Tu viens (annuler)</button>':st==='sent'?'<button type="button" class="cmbt big" disabled>En attente de l’accord de ton parent</button><button type="button" class="cmbt dm-only big" data-yok="1">Démo : le parent a donné son accord</button>':'<button type="button" class="cmbt y big" data-yj="1">Je voudrais venir</button>';
 return `<section class="cmsun cmyo" aria-label="Sortie ouverte aux jeunes"><div class="sh"><span class="sb">Sortie ouverte aux jeunes · Versailles</span><span class="sw">${esc(fWhen(e.when))}</span></div><div class="sbd"><h2>${esc(e.t)}</h2><p class="sm">Encadrée par un adulte référent vérifié. Un parent doit donner son accord avant ta première sortie.</p><div class="sl2">${loopSvg(e.seed,null,340,150,[.5])}</div><div class="lps"><div><b>${e.km} km</b>distance</div><div><b>${fmtH(e.km/19)}</b>durée</div><div><b>${e.gain} m</b>dénivelé</div></div><p class="sw2"><b>Rendez-vous :</b> ${esc(e.place)} (lieu public)<br><b>Adulte référent :</b> Camille R., identité vérifiée<br><b>Allure :</b> ${e.pace}</p><div class="mm">${e.going.map(u=>avHTML(u,'sm')).join('')}<small>${e.going.length+(j?1:0)} jeunes inscrits</small></div><div class="sa">${btn}<div class="sa2"><button type="button" class="cmbt k" data-yg="1">Groupe des jeunes</button></div></div></div></section>`}
function youthBind(B){const q=s=>B.querySelector(s),yj=q('[data-yj]');
 if(yj)yj.onclick=()=>{if(CS.rsvp[YEV.id]){CS.rsvp[YEV.id]=0;saveC();return feedRender()}
  if(CS.par==='ok'){CS.rsvp[YEV.id]=1;CS.gj.jeunes=1;saveC();comToast('C’est noté ! Rendez-vous '+fWhen(YEV.when)+', '+YEV.place+'.');return feedRender()}
  sheet(`<h3>Accord d’un parent</h3><p>On envoie un e-mail à <b>${esc(CS.pe)}</b>. Ton parent doit cliquer sur le lien pour donner son accord. Tant qu’il ne l’a pas fait, tu ne peux pas t’inscrire.</p><button type="button" class="o" data-a="y">Envoyer l’e-mail à mon parent</button><button type="button" class="o" data-a="n">Annuler</button>`,S=>S.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(b.dataset.a==='y'){CS.par='sent';saveC();closeSheet();feedRender()}else closeSheet()}))};
 const yo=q('[data-yok]');if(yo)yo.onclick=()=>{CS.par='ok';saveC();comToast('Ton parent a donné son accord. Tu peux t’inscrire.');feedRender()};
 const yg=q('[data-yg]');if(yg)yg.onclick=()=>comGroup('jeunes')}
/* ---------- groupes : jeunes, groupes non mixtes ---------- */
function joinGate(k,redraw){const g=GROUPS[k];
 if(CS.gj[k]){CS.gj[k]=0;saveC();return redraw()}
 if(CS.gp[k]){CS.gp[k]=0;saveC();return redraw()}
 if(g.w&&CS.gen!=='f'){sheet(`<h3>Groupe réservé aux femmes</h3><p>Ce groupe est non mixte. Indique ton genre dans « Sécurité et confidentialité » (facultatif, jamais affiché) pour demander à le rejoindre.</p><button type="button" class="o" data-a="s">Ouvrir Sécurité et confidentialité</button><button type="button" class="o" data-a="x">Fermer</button>`,S=>S.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{closeSheet();if(b.dataset.a==='s')comSecurity()}));return}
 if(g.w){CS.gp[k]=1;saveC();comToast('Demande envoyée : une animatrice valide ton adhésion.');return redraw()}
 CS.gj[k]=1;saveC();redraw()}
/* ---------- signalements ---------- */
const REPORT_R=[['Contenu inapproprié ou choquant',0],['Harcèlement ou moquerie',1],['Spam ou publicité',0],['Adresse ou informations personnelles',1],['Photo d’une personne sans son accord',1],['Un mineur est concerné ou en danger',2],['Contenu sexuel ou menaces',2],['Autre',0]];
function reportSheet(title,done){sheet(`<h3>${title}</h3>${REPORT_R.map((r,i)=>`<button type="button" class="o${r[1]===2?' d':''}" data-r="${i}">${r[0]}</button>`).join('')}<p>Un modérateur examine chaque signalement. La personne ne saura pas que c’est toi.</p>`,S=>S.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const g=REPORT_R[+b.dataset.r][1];
  CS.nt.unshift({k:'mod',u:'app',ts:Date.now(),t:g===2?'Masqué immédiatement, examen sous 24 h.':'Examen sous 72 h. Tu seras prévenu(e) de la décision.'});saveC();
  sheet(`<h3>Merci pour ton signalement</h3><p>${g===2?'Le contenu est masqué pour tout le monde en attendant l’examen, sous 24 h. Si quelqu’un est en danger, appelle le 17 ou le 112.':'On l’examine sous 72 h. Tu recevras la décision dans tes notifications.'}</p>${g===2?helpHTML():''}<button type="button" class="o" data-a="ok">Fermer</button>`,S2=>S2.querySelector('[data-a]').onclick=()=>{closeSheet();if(done)done(g)})}))}
{const mp=makePost;makePost=function(r,i,t,v){return mp(r,i,t,isMinor()?'ami':v)}}
{const f0=feedList;feedList=function(){return f0().filter(p=>visUser(p.u))}}
{const s0=sunCard;sunCard=function(){if(isMinor())return youthCard();const e=sunEv(mainCity());return s0().replace('<div class="sa">',safeBlock(e,!!CS.rsvp[e.id])+'<div class="sa">')}}
{const b0=sunBind;sunBind=function(B){if(isMinor())return youthBind(B);b0(B);const e=sunEv(mainCity());safeBind(B,e)}}

/* ---------- points d'entrée depuis le reste de l'appli ---------- */
{const o=recView;recView=function(v){o.apply(this,arguments);
 if(v==='done'){const inp=$('#rnm');if(!inp||$('#cmShare'))return;const SH={imgs:[]};
  const top=$('.rsv p.sub')||inp;top.insertAdjacentHTML(top===inp?'beforebegin':'afterend',`<div class="cmshare quick" id="cmShare"><div class="qh"><b>Partage ta sortie</b><button type="button" class="lnk" id="csL">Plus tard</button></div><div id="csTh"></div><div class="qr"><label class="cmbt y" style="cursor:pointer">Ajouter des photos<input type="file" id="csF" accept="image/*" multiple style="position:absolute;opacity:0;width:1px;height:1px"></label><button type="button" class="cmbt dm-only" id="csD">Photo d’exemple</button></div><input class="cminp" id="csT" maxlength="280" placeholder="Un mot sur ta sortie…" aria-label="Ton commentaire"><div class="qv"><span id="csVt">${isMinor()?'Visible par tes amis (compte Jeune)':'Visible par tout le monde'}</span><button type="button" class="lnk" id="csVb">Modifier</button><select class="cminp" id="csV" hidden aria-label="Qui peut voir ?">${isMinor()?'':'<option value="pub">Tout le monde</option>'}<option value="ami">Mes amis seulement</option></select></div><button type="button" class="cmbt y big" id="csP">Publier</button></div>`);
  const draw=()=>{$('#csTh').innerHTML=thumbsHTML(SH.imgs);document.querySelectorAll('#csTh [data-rm]').forEach(b=>b.onclick=()=>{SH.imgs.splice(+b.dataset.rm,1);draw()})};
  $('#csF').onchange=e=>{if(e.target.files.length)addPhotos(e.target.files,SH.imgs,draw)};
  $('#csD').onclick=()=>{if(SH.imgs.length<4){SH.imgs.push(sample());draw()}};
  $('#csL').onclick=()=>{$('#cmShare').remove()};
  $('#csVb').onclick=()=>{$('#csV').hidden=false;$('#csVb').hidden=true};$('#csV').onchange=()=>{$('#csVt').textContent=$('#csV').value==='ami'?'Visible par tes amis':'Visible par tout le monde'};
  $('#csP').onclick=()=>{const p=makePost(recRide($('#rnm').value),SH.imgs,$('#csT').value,$('#csV').value);
   $('#cmShare').innerHTML='<b>Publié dans la communauté ✓</b><p>Ta boucle est visible dans le fil.</p><button type="button" class="cmbt big" id="csS">Voir ma publication</button>';$('#csS').onclick=()=>comProfile('me');simReact(p.id)}}}}
{const o=openRide;openRide=function(i){o.apply(this,arguments);const r=RIDES[i];if(!r||$('#cmShareH'))return;const a=$('#hdb [data-s="share"]');
 if(a){a.textContent='Publier dans la communauté';a.id='cmShareH';a.onclick=()=>{closeRide();comCompose({type:'boucle',ride:r})}}}}
comBuild();
