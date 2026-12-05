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
 camille:{n:'Camille Roy',c:'Versailles',d:3,v:1,bk:12,km:2650,r:52,bio:'Adulte référent des sorties jeunes de Versailles.'},
 lola:{n:'Lola Garnier',c:'Versailles',d:3,v:0,bk:4,km:620,r:15,y:1,bio:'Je roule avec ma bande de copains.'},
 noah:{n:'Noah Lambert',c:'Le Chesnay',d:4,v:0,bk:6,km:410,r:11,y:1,bio:'Première année de vélo de route.'},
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
const YEV={id:'yev1',t:'Sortie jeunes : tour du parc de Versailles',when:nextDow(6,14),place:'Parvis de la gare de Versailles Chantiers',km:32,gain:150,seed:5,pace:'18 à 20 km/h',max:12,going:['camille','lola','noah'],stop:'',y:1,ver:1,ref:'camille'};
const GROUPS={
 roues:{n:'Les Roues Libres Versailles',m:124,c:'Versailles',about:'Club informel autour de Versailles. Sorties du dimanche, allure tranquille, boulangerie à mi-parcours.',rules:'Rendez-vous toujours en lieu public. Casque obligatoire. Personne n’est laissé derrière.',ev:[{id:'e1',t:'Boucle du dimanche',when:nextDow(0,9),place:'Parvis de la gare de Versailles Chantiers',km:62,pace:'22 à 24 km/h',max:12,going:['lea','thomas','marion'],stop:''},{id:'e2',t:'Sortie découverte, débutants bienvenus',when:nextDow(6,10),place:'Place d’Armes, Versailles',km:35,pace:'18 à 20 km/h',max:10,going:['ines','paul'],stop:''}],msg:[['lea','Qui est partant dimanche ? Il fera beau.',620],['thomas','Moi ! Je prends le départ à la gare.',560],['marion','Je viens aussi, avec une amie.',420]]},
 gravel:{n:'Gravel et croissants Yvelines',m:58,c:'Yvelines',about:'Chemins, forêts et boulangeries. Vélo gravel ou route large.',rules:'Respect des promeneurs et des cavaliers. On remporte ses déchets.',ev:[{id:'e3',t:'Forêt de Rambouillet, 70 km',when:nextDow(0,8),place:'Parking de la gare de Rambouillet',km:70,pace:'20 à 22 km/h',max:8,going:['karim'],stop:''}],msg:[['karim','Les chemins sont secs en ce moment.',900]]},
 jeunes:{n:'Jeunes rouleurs Versailles',m:34,c:'Versailles',about:'Sorties entre jeunes de 15 à 17 ans. Un adulte référent vérifié est inscrit à chaque sortie, joignable, mais ce sont les jeunes qui roulent entre eux.',rules:'Casque obligatoire. On ne laisse personne derrière. Tu roules sous ta responsabilité, avec l’accord de tes parents.',ev:[YEV],msg:[['lola','Qui vient samedi ?',300],['noah','Moi !',200]]},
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
 const near=Object.keys(CU).map(k=>[k,kmBetween(c0,CITIES[CU[k].c]||c0)]).filter(x=>x[1]<=30).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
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
const joinSun=(e)=>{e.sun=1;const was=!!CS.rsvp[e.id];CS.rsvp[e.id]=was?0:1;if(!was){CS.gj[cgKey(e.city)]=1;ensureCityGroup(e.city);comToast('C’est noté ! Rendez-vous '+fWhen(e.when)+', '+e.place+'.')}saveC()};
function sunCard(){const c=mainCity(),e=sunEv(c),d=distCity(c),own=c===CS.home,j=!!CS.rsvp[e.id],gl=e.going,how=CS.how[e.id]||'';
 const far=own?'':`<div class="sfar"><p><b>Pas encore de sortie à ${esc(CS.home)}.</b> On te propose celle de ${esc(c)}, à ${d} km de chez toi.</p><div class="sbar"><i style="width:${Math.min(100,wishN(CS.home)/SMALL_MIN*100)}%"></i></div><p class="ssm">${wishN(CS.home)} cyclistes sur ${SMALL_MIN} veulent une sortie à ${esc(CS.home)}. À ${SMALL_MIN}, elle s’ouvre.</p><button type="button" class="cmbt" data-sw="1">${CS.wish[CS.home]?'✓ Tu es dans la liste (annuler)':'Je veux une sortie ici'}</button><button type="button" class="cmbt" data-sinv="1">Inviter des cyclistes de ${esc(CS.home)}</button><button type="button" class="cmbt dm-only" data-ssim="1">Simuler : les inscrits arrivent</button></div>`;
 const trav=(!own&&j)?`<div class="strv"><b>Comment tu y vas ?</b><div class="cmch"><button type="button" data-sh="bike" aria-pressed="${how==='bike'}">À vélo (+${d} km)</button><button type="button" data-sh="train" aria-pressed="${how==='train'}">Train avec mon vélo</button></div>${how==='bike'?`<p class="ssm">Pars ${Math.max(20,Math.round(d/20*60)+15)} min avant : ${d} km pour rejoindre le départ à ${esc(c)}. Retour libre ensuite.</p>`:how==='train'?`<p class="ssm">Prends un train avec emplacement vélo vers ${esc(c)}, puis rejoins le départ. Les horaires exacts seront dans la vraie version.</p>`:''}</div>`:'';
 return `<section class="cmsun" aria-label="Sortie du dimanche à ${esc(c)}"><div class="sh"><span class="sb">${own?'Sortie du dimanche · '+esc(c):'Sortie la plus proche · '+esc(c)+' · à '+d+' km'}</span><span class="sw">${esc(fWhen(e.when))}</span></div>
 <div class="sbd">${far}${CS.opened[c]&&own?'<p class="snew">Nouveau : cette sortie est ouverte grâce aux cyclistes de '+esc(c)+'. Merci !</p>':''}<h2>${esc(e.t)}</h2>${VB}<p class="sm">La boucle de la semaine, proposée par Miam Ride. On roule ensemble, on s’arrête à la boulangerie.</p>
 <div class="sl2">${loopSvg(e.seed,null,340,150,[.5])}</div>
 <div class="lps"><div><b>${e.km} km</b>distance</div><div><b>${fmtH(e.h)}</b>durée</div><div><b>${e.gain} m</b>dénivelé</div></div>
 <p class="sw2"><b>Rendez-vous :</b> ${esc(e.place)} (lieu public)<br><b>Allure :</b> ${e.pace}<br><span class="sbk">${GIFT}${pauseHTML(e.city)}</span></p><p class="ssm">Lieu de rendez-vous proposé, confirmé avant la sortie.</p>${j?pinLine(e):''}
 <div class="mm">${gl.map(u=>avHTML(u,'sm')).join('')}<small>${sunN(e)} cyclistes partants</small></div>
 ${j&&isLive(e)?'<button type="button" class="cmbt d" data-help="1">Je ne me sens pas à l’aise</button>':''}${j?'<button type="button" class="cmbt dm-only" data-live="1">Démo : '+(isLive(e)?'revenir avant le départ':'simuler le départ de la sortie')+'</button>':''}<div class="sa"><button type="button" class="cmbt ${j?'':'y'} big" data-sj="1">${j?'✓ Tu viens (annuler)':'Je viens dimanche'}</button>${trav}${j?`<div class="sa2"><button type="button" class="cmbt" data-st="1">Ouvrir le tracé</button><button type="button" class="cmbt" data-si="1">Inviter un ami</button></div><button type="button" class="cmbt k" data-rch="1" style="margin-top:6px">Discussion de la sortie</button>`:''}<div class="sa2"><button type="button" class="cmbt k" data-sg="1">Groupe et discussion</button><button type="button" class="cmbt dm-only" data-sn="1">Revoir la notif</button></div></div></div></section>${nearHTML()}`}
function nearHTML(){const L=nearCities(),r=CS.sr||50;
 return `<div class="snear"><div class="cmsl"><b>Autres sorties près de toi</b></div><div class="cmch" role="group" aria-label="Distance">${[25,50,100].map(k=>`<button type="button" data-sr="${k}" aria-pressed="${r===k}">${k} km</button>`).join('')}</div>${L.length?L.map(c=>{const e=sunEv(c),j=!!CS.rsvp[e.id];return `<div class="snr"><div class="tx"><b>${esc(c)}</b><small>à ${distCity(c)} km · ${e.km} km · ${sunN(e)} partants</small><small>${esc(fWhen(e.when))}</small></div><div class="snb"><button type="button" class="cmbt ${j?'':'y'}" data-sy="${esc(c)}">${j?'✓ Inscrit':'Je viens'}</button><button type="button" class="cmbt" data-sv2="${esc(c)}">Voir</button></div></div>`}).join(''):`<p class="cme" style="padding:8px 0">Aucune autre sortie dans ce rayon. Élargis la distance.</p>`}</div>`}
function sunBind(B){const c=mainCity(),e=sunEv(c),q=s=>B.querySelector(s);
 const lv=q('[data-live]');if(lv)lv.onclick=()=>{CS.live=CS.live||{};CS.live[e.id]=!CS.live[e.id];saveC();feedRender()};const rh=q('[data-rch]');if(rh)rh.onclick=()=>rideChat(e);const hp=q('[data-help]');if(hp)hp.onclick=()=>helpSheet(e);const sj=q('[data-sj]');if(sj)sj.onclick=()=>{const was=!!CS.rsvp[e.id];joinSun(e);feedRender();if(!was)setTimeout(()=>rideChat(e),350)};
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
  comRender();if(!CS.ok||!CS.bd)comWelcome();pc.scrollTo&&pc.scrollTo(0,0);return}
 pc.hidden=true;return o.apply(this,arguments)}}
const unseen=()=>Math.max(0,CS.nt.length-CS.ntSeen);
const reqN=()=>Object.values(CS.fr).filter(v=>v==='in').length;
function comRender(){const pc=$('#pgCom');if(!pc)return;sunAuto();
 const first=meFirst();
 pc.innerHTML=`<div class="cmh"><h1>Communauté</h1><div class="cmb"><button type="button" class="cmi" id="cmN" aria-label="Notifications">${ICO.bell}${unseen()?`<span class="bd">${unseen()}</span>`:''}</button><button type="button" class="cmi" id="cmF" aria-label="Mes amis">${ICO.ppl}${reqN()?`<span class="bd">${reqN()}</span>`:''}</button></div></div>
 <div class="cmseg" role="group" aria-label="Section"><button type="button" data-sub="fil" aria-pressed="${CS.sub==='fil'}">Fil</button><button type="button" data-sub="gr" aria-pressed="${CS.sub==='gr'}">Groupes</button></div>
 <div id="cmBody"></div>`;
 pc.querySelectorAll('[data-sub]').forEach(b=>b.onclick=()=>{CS.sub=b.dataset.sub;saveC();comRender()});
 $('#cmN').onclick=comNotifs;$('#cmF').onclick=()=>comFriends('amis');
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
function comReport(id){const R=['Contenu inapproprié ou choquant','Harcèlement ou moquerie','Spam ou publicité','Adresse ou informations personnelles','Photo d’une personne sans son accord','Autre'];
 sheet(`<h3>Pourquoi signales-tu cette publication ?</h3>${R.map((r,i)=>`<button type="button" class="o" data-r="${i}">${r}</button>`).join('')}<p>Un modérateur examine chaque signalement. La personne ne saura pas que c’est toi.</p>`,S=>S.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{CS.hid[id]=1;saveC();sheet(`<h3>Merci pour ton signalement</h3><p>On l’examine rapidement. En attendant, cette publication est masquée pour toi.</p><button type="button" class="o" data-a="ok">Fermer</button>`,S2=>S2.querySelector('[data-a]').onclick=()=>{closeSheet();feedRender()})}))}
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
 const draw=()=>{const fr=Object.keys(CS.fr).filter(k=>CS.fr[k]==='friend'),inn=Object.keys(CS.fr).filter(k=>CS.fr[k]==='in'),sg=Object.keys(CU).filter(k=>!CU[k].y&&!CS.fr[k]&&!CS.blk[k]),bl=Object.keys(CS.blk).filter(k=>CS.blk[k]);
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
 const txt=n=>n.k==='like'?`<b>${esc(uOf(n.u).n)}</b> a aimé ta publication`:n.k==='cm'?`<b>${esc(uOf(n.u).n)}</b> a commenté : « ${esc(n.t)} »`:n.k==='fr'?`<b>${esc(uOf(n.u).n)}</b> a accepté ta demande d’ami`:n.k==='sun'?`<b>Sortie du dimanche</b> : ${esc(n.t)}. Tu viens ?`:n.k==='open'?`<b>Ta sortie est ouverte à ${esc(n.c)} !</b> Première boucle dimanche à 9 h.`:'';
 O.innerHTML=`<div class="sumh"><button class="ovx" type="button" id="cnx" aria-label="Retour">←</button><h2>Notifications</h2></div>${rq.map(k=>`<div class="cmrow">${avHTML(k,'')}<button type="button" class="tx" data-fr="1"><b>${esc(uOf(k).n)}</b><small>veut devenir ton ami</small></button></div>`).join('')}${CS.nt.length?CS.nt.map(n=>`<div class="cmrow">${(n.k==='sun'||n.k==='open')?'<span class="cmav sun">M</span>':avHTML(n.u,'')}<button type="button" class="tx" ${(n.k==='sun'||n.k==='open')?'data-sun="1"':''} ${n.p?`data-p="${n.p}"`:''}><b style="font-weight:500">${txt(n)}</b><small>${ago(n.ts)}</small></button></div>`).join(''):(rq.length?'':'<p class="cme">Rien de nouveau pour l’instant.</p>')}`;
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
 <label class="cmlab" for="cpv">Qui peut voir ?</label><select class="cminp" id="cpv"><option value="pub"${CP.vis==='pub'?' selected':''}>Tout le monde</option><option value="ami"${CP.vis==='ami'?' selected':''}>Mes amis seulement</option></select>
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
function comWelcome(){const O=$('#comW');O.hidden=false;
 O.innerHTML=`<div class="cmwel"><div class="sumh"><h2>Bienvenue dans la communauté</h2></div><p class="sub" style="margin:0">Un espace pour partager tes boucles, tes pauses et ton vélo avec d’autres cyclistes.</p><ul><li>Reste bienveillant : pas de moquerie ni de harcèlement.</li><li>Ne partage jamais ton adresse. Le début et la fin de tes boucles sont floutés.</li><li>Pas de photo d’une personne sans son accord.</li><li>Tu peux signaler ou bloquer quelqu’un à tout moment.</li></ul><label class="cmlab" for="cwd">Ta date de naissance (jamais affichée)</label><input class="cminp" id="cwd" type="date" max="${new Date().toISOString().slice(0,10)}" min="1920-01-01" value="${CS.bd||''}"><p class="cmnote" id="cwe" role="alert">Elle sert à protéger les plus jeunes : un mineur ne peut rejoindre que des sorties avec un adulte vérifié.</p><p class="cmnote">Version de démonstration : les profils et publications sont fictifs, rien n’est envoyé.</p><button type="button" class="cmbt y big" id="cwo">J’accepte la charte</button></div>`;
 $('#cwo').onclick=()=>{const v=$('#cwd').value,ag=ageOf(v);if(!v||ag==null||ag<5||ag>110){$('#cwe').textContent='Indique ta vraie date de naissance pour continuer.';return}CS.bd=v;CS.ok=1;saveC();O.hidden=true}}
/* ---------- groupes ---------- */
const VER={e1:1,e3:1};
function ageOf(bd){if(!bd)return null;const d=new Date(bd+'T12:00:00'),n=new Date();let a=n.getFullYear()-d.getFullYear();if(n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate()))a--;return a}
const isMinor=()=>{const a=ageOf(CS.bd);return a!=null&&a<18};
const isVer=e=>!!(e&&(e.sun||VER[e.id]||e.ver));
const VB='<span class="cmver" title="Adulte vérifié">✓ Adulte vérifié</span>';
const ageN=()=>ageOf(CS.bd);
const isYoung=()=>{const a=ageN();return a!=null&&a>=15&&a<18};
const YB='<span class="cmver cmyb">Sortie jeunes · 15 à 17 ans</span>';
function youthGate(e,go){const a=ageN();
 if(a!=null&&a<15)return sheet(`<h3>À partir de 15 ans</h3><p>Les sorties jeunes sont ouvertes aux 15 à 17 ans. Tu pourras nous rejoindre à tes 15 ans.</p><button type="button" class="o" data-a="x">Compris</button>`,S=>S.querySelector('[data-a]').onclick=closeSheet);
 sheet(`<h3>Sortie réservée aux 15 à 17 ans</h3><p>Cette sortie est faite pour les jeunes, qui roulent entre eux. Un adulte référent vérifié est inscrit et joignable. Si tu es parent, tu peux accompagner ton enfant.</p><button type="button" class="o" data-a="p">J’accompagne mon enfant</button><button type="button" class="o" data-a="x">Fermer</button>`,S=>S.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{closeSheet();if(b.dataset.a==='p'){CS.pa=CS.pa||{};CS.pa[e.id]=1;go()}}))}
const canY=e=>!e.y||isYoung()||(CS.pa&&CS.pa[e.id]);
function youthCard(){const e=YEV,j=!!CS.rsvp[e.id],gl=e.going.concat(j?['me']:[]);
 return `<section class="cmsun cmyo" aria-label="Sortie jeunes"><div class="sh"><span class="sb">Sortie jeunes · Versailles</span><span class="sw">${esc(fWhen(e.when))}</span></div><div class="sbd"><h2>${esc(e.t)}</h2>${VB}<p class="sm">Entre jeunes de 15 à 17 ans. L’adulte référent est inscrit et joignable ; ce sont vous qui roulez.</p><div class="sl2">${loopSvg(e.seed,null,340,150,[.5])}</div><div class="lps"><div><b>${e.km} km</b>distance</div><div><b>${fmtH(e.km/19)}</b>durée</div><div><b>${e.gain} m</b>dénivelé</div></div><p class="sw2"><b>Rendez-vous :</b> ${esc(e.place)} (lieu public)<br><b>Allure :</b> ${e.pace}<br><b>Adulte référent :</b> ${esc(CU.camille.n)}, identité vérifiée</p><div class="mm">${gl.map(u=>avHTML(u,'sm')).join('')}<small>${gl.length} inscrits</small></div>${j&&isLive(e)?'<button type="button" class="cmbt d" data-yhp="1">Je ne me sens pas à l’aise</button>':''}${j?'<button type="button" class="cmbt dm-only" data-ylv="1">Démo : '+(isLive(e)?'revenir avant le départ':'simuler le départ')+'</button>':''}<div class="sa"><button type="button" class="cmbt ${j?'':'y'} big" data-yj="1">${j?'✓ Tu viens (annuler)':'Je viens'}</button>${j?'<button type="button" class="cmbt k" data-yc="1">Discussion de la sortie</button>':''}</div></div></section>`}
function youthBind(B){const e=YEV,q=s=>B.querySelector(s),yj=q('[data-yj]');
 const go=()=>{CS.rsvp[e.id]=1;CS.gj.jeunes=1;saveC();comToast('Tu as rejoint la discussion de la sortie.');feedRender();setTimeout(()=>rideChat(e),350)};
 if(yj)yj.onclick=()=>{if(CS.rsvp[e.id]){CS.rsvp[e.id]=0;saveC();return feedRender()}if(!canY(e))return youthGate(e,go);go()};
 const yc=q('[data-yc]');if(yc)yc.onclick=()=>rideChat(e);const yh=q('[data-yhp]');if(yh)yh.onclick=()=>helpSheet(e);
 const yl=q('[data-ylv]');if(yl)yl.onclick=()=>{CS.live=CS.live||{};CS.live[e.id]=!CS.live[e.id];saveC();feedRender()}}
{const s0=sunCard;sunCard=function(){return (isYoung()?youthCard():'')+s0()}}
{const b0=sunBind;sunBind=function(B){b0(B);if(isYoung())youthBind(B)}}
function verGate(e){sheet(`<h3>Sortie avec un adulte vérifié</h3><p>Avant 18 ans, tu peux rejoindre toutes les sorties qui ont un adulte vérifié. Cette sortie n’en a pas encore. Choisis une sortie avec le badge « Adulte vérifié », ou demande à l’organisateur de se faire vérifier.</p><button type="button" class="o" data-a="x">Compris</button>`,S=>S.querySelector('[data-a]').onclick=closeSheet)}
function helpSheet(e){const tc=CS.tc||{n:'',c:''};
 sheet(`<h3>Tu ne te sens pas à l’aise ?</h3><p>Tu n’as aucune explication à donner.</p><button type="button" class="o" data-a="org">Prévenir discrètement l’organisateur</button><button type="button" class="o" data-a="tc">Prévenir mon contact avec ma position</button><button type="button" class="o" data-a="leave">Quitter la sortie</button><button type="button" class="o" data-a="x">Fermer</button>`,S=>S.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
  if(a==='x')return closeSheet();
  if(a==='tc'&&!(CS.tc&&CS.tc.n&&CS.tc.c)){closeSheet();comToast('Ajoute ton contact de confiance dans Profil, section Compte.');return}
  const msg=a==='org'?'L’organisateur de la sortie a été prévenu, sans bruit.':a==='tc'?CS.tc.n+' a reçu ton message et ta position actuelle, une seule fois.':'Tu as quitté la sortie. L’organisateur est prévenu.';
  if(a==='leave'){CS.rsvp[e.id]=0;saveC()}
  closeSheet();comToast(msg);feedRender()}))}
/* ---------- discussion de la sortie ---------- */
function allEv(id){const f=x=>x&&x.id===id?x:null;for(const k in GROUPS){const r=(GROUPS[k].ev||[]).concat(CS.ev).find(f);if(r)return r}
 const c=[mainCity()].concat(nearCities?nearCities():[]);for(const k of c){try{const e=sunEv(k);if(e.id===id)return e}catch(x){}}return null}
function rideMsgs(e){CS.rc=CS.rc||{};if(!CS.rc[e.id]){const g=(e.going||[]).filter(u=>u!=='me'),o=e.ref||g[0]||'lea',a=g.find(u=>u!==o)||'thomas',n=Date.now();
  CS.rc[e.id]=[{u:o,t:'Bonjour à tous ! Rendez-vous '+e.place+', départ pile à l’heure. Prévoyez de l’eau et un coupe-vent.',ts:n-300*MIN,org:1},{u:a,t:'Super, on roule à quelle allure environ ?',ts:n-200*MIN},{u:o,t:'Autour de '+e.pace+', on s’adapte au groupe. Personne n’est laissé derrière.',ts:n-150*MIN,org:1}];saveC()}return CS.rc[e.id]}
const isLive=e=>!!(e&&((CS.live&&CS.live[e.id])||(Date.now()>=e.when-15*MIN&&Date.now()<=e.when+8*3600000)));
const isOrg=e=>!!(e&&(String(e.id).startsWith('u')||(CS.od&&CS.od[e.id])));
const pinLine=e=>{const p=CS.pin&&CS.pin[e.id];return p?`<p class="cmpin"><b>📌 Info de l’organisateur</b><br>${esc(p.t)}</p>`:''};
function rideChat(e){let O=$('#comR');if(!O){document.querySelector('.app').insertAdjacentHTML('beforeend','<div class="ov cmov" id="comR" hidden role="dialog" aria-label="Discussion de la sortie"></div>');O=$('#comR')}
 O.hidden=false;const draw=()=>{const ms=rideMsgs(e),gl=(e.going||[]).concat('me');
  O.innerHTML=`<div class="sumh"><button class="ovx" type="button" id="crx" aria-label="Retour">←</button><h2>Discussion de la sortie</h2></div><div class="cmrc"><b>${esc(e.t)}</b><span>${esc(fWhen(e.when))} · ${esc(e.place)}<br>${e.km} km · allure ${esc(e.pace)}${isVer(e)?' '+VB:''}</span><div class="mm">${gl.slice(0,6).map(u=>avHTML(u,'sm')).join('')}<small>${gl.length} participants</small></div></div>
  ${isLive(e)?'<button type="button" class="cmbt d big" data-hp="1" style="margin-bottom:8px">Je ne me sens pas à l’aise</button>':''}
  ${(CS.pin&&CS.pin[e.id])?`<div class="cmpin"><b>📌 Message épinglé</b> · ${esc(uOf(CS.pin[e.id].u).n)}<br>${esc(CS.pin[e.id].t)}${isOrg(e)?'<br><button type="button" class="cmbt" data-unpin="1" style="margin-top:6px">Retirer l’épingle</button>':''}</div>`:''}
  <p class="cmnote">Ici, seuls les inscrits à la sortie peuvent lire et écrire. Précisez le point de rendez-vous, l’allure, ce qu’il faut prévoir.</p>
  <div class="cmcm" style="margin-bottom:12px">${ms.map(m=>`<div class="c">${avHTML(m.u,'sm')}<div class="b"><b>${esc(uOf(m.u).n)}</b>${m.org?'<span class="cmver">Organisateur</span>':''}${esc(m.t)}<br><small>${ago(m.ts)}</small>${isOrg(e)?`<br><button type="button" class="cmpb" data-pin="${ms.indexOf(m)}">📌 Épingler</button>`:''}</div></div>`).join('')}</div>
  <button type="button" class="cmbt dm-only big" id="crod" style="margin-bottom:8px">Démo : ${isOrg(e)?'redevenir simple participant':'devenir l’organisateur de cette sortie'}</button>${isOrg(e)?'<label class="cmtg" style="margin-bottom:8px"><input type="checkbox" id="crpn"><span><b>Épingler ce message</b><small>Visible en haut de la discussion et sur la sortie.</small></span></label>':''}<form class="cmsend" id="crf"><input type="text" id="cri" maxlength="240" placeholder="Écrire aux participants…" aria-label="Ton message"><button type="submit" class="cmbt y">Envoyer</button></form>`;
  $('#crx').onclick=()=>{O.hidden=true;try{if($('#cmFeed')&&!$('#pgCom').hidden&&CS.sub==='fil')feedRender()}catch(x){}};
  O.querySelectorAll('[data-pin]').forEach(b=>b.onclick=()=>{const m=ms[+b.dataset.pin];CS.pin=CS.pin||{};CS.pin[e.id]={u:m.u,t:m.t,ts:Date.now()};saveC();comToast('Message épinglé. Les participants le voient en haut de la discussion et sur la sortie.');draw();O.scrollTop=0});
  const up=O.querySelector('[data-unpin]');if(up)up.onclick=()=>{delete CS.pin[e.id];saveC();draw()};
  const hb=O.querySelector('[data-hp]');if(hb)hb.onclick=()=>helpSheet(e);
  const od=O.querySelector('#crod');if(od)od.onclick=()=>{CS.od=CS.od||{};CS.od[e.id]=!CS.od[e.id];saveC();draw()};
  $('#crf').onsubmit=ev=>{ev.preventDefault();const v=$('#cri').value.trim();if(!v)return;ms.push({u:'me',t:v,ts:Date.now(),org:isOrg(e)?1:0});if(isOrg(e)&&$('#crpn')&&$('#crpn').checked){CS.pin=CS.pin||{};CS.pin[e.id]={u:'me',t:v,ts:Date.now()}}saveC();draw();O.scrollTop=O.scrollHeight};
  O.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>comProfile(b.dataset.u))};draw();O.scrollTop=0}
function groupsRender(){const B=$('#cmBody');
 B.innerHTML=`<p class="sub" style="margin:0 0 10px">Rejoins un groupe pour discuter et rouler ensemble.</p>${([mainCity()].concat(nearCities()).forEach(ensureCityGroup),Object.keys(GROUPS).sort((a,b)=>(b===cgKey(mainCity()))-(a===cgKey(mainCity())))).map(k=>{const g=GROUPS[k],j=!!CS.gj[k];return `<div class="cmgr"><b>${esc(g.n)}</b><small>${esc(g.c)} · ${g.m+(j?1:0)} membres</small><small>${esc(g.about)}</small><div style="display:flex;gap:8px"><button type="button" class="cmbt k" data-go="${k}">Ouvrir</button><button type="button" class="cmbt ${j?'':'y'}" data-gj="${k}">${j?'✓ Membre':'Rejoindre'}</button></div></div>`}).join('')}<p class="cmnote">La création de ton propre groupe arrivera plus tard.</p>`;
 B.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>comGroup(b.dataset.go));
 B.querySelectorAll('[data-gj]').forEach(b=>b.onclick=()=>{const k=b.dataset.gj;CS.gj[k]=CS.gj[k]?0:1;saveC();groupsRender()})}
const evGo=e=>e.going.concat(CS.rsvp[e.id]?['me']:[]);
function comGroup(k){const g=GROUPS[k],O=$('#comG');O.hidden=false;
 const draw=()=>{const j=!!CS.gj[k],evs=g.ev.concat(CS.ev.filter(e=>e.g===k)).sort((a,b)=>a.when-b.when),msgs=g.msg.map(m=>({u:m[0],t:m[1],ts:T0-m[2]*MIN})).concat(CS.gmsg[k]||[]);
  O.innerHTML=`<div class="sumh"><button class="ovx" type="button" id="cgx" aria-label="Retour">←</button><h2>${esc(g.n)}</h2></div><p class="sub" style="margin:0 0 6px">${esc(g.c)} · ${g.m+(j?1:0)} membres</p><p style="margin:0 0 6px;font:500 13.5px/1.45 Poppins,sans-serif">${esc(g.about)}</p><p class="cmnote" style="margin:0 0 10px"><b>Règles du groupe.</b> ${esc(g.rules)}</p>
  <button type="button" class="cmbt ${j?'':'y'} big" id="cgj" style="margin:0 0 6px">${j?'✓ Tu es membre (quitter)':'Rejoindre le groupe'}</button>
  <h2 class="st" style="font-size:16px;margin:14px 0 8px">Prochaines sorties</h2>${evs.map(e=>{const gl=evGo(e),full=gl.length>=e.max,me=!!CS.rsvp[e.id];return `<div class="cmev"><b>${esc(e.t)}</b>${isVer(e)?VB:""}${e.y?YB:''}<span class="m">${esc(fWhen(e.when))}<br>Rendez-vous : ${esc(e.place)} (lieu public)<br>${e.km} km · allure ${esc(e.pace)}${e.stop?'<br>Pause : '+esc(e.stop):''}</span>${me?pinLine(e):''}<div class="mm">${gl.slice(0,4).map(u=>avHTML(u,'sm')).join('')}<small>${gl.length} inscrit${gl.length>1?'s':''} sur ${e.max}</small></div><button type="button" class="cmbt ${me?'':'y'}" data-rv="${e.id}"${(!j||(full&&!me))?' disabled':''}>${me?'✓ Je participe (annuler)':full?'Complet':j?'Je participe':'Rejoins le groupe pour participer'}</button>${me?`<button type="button" class="cmbt k" data-rc="${e.id}" style="margin-top:6px">Discussion de la sortie</button>${isLive(e)?`<button type="button" class="cmbt d" data-hp="${e.id}" style="margin-top:6px">Je ne me sens pas à l’aise</button>`:''}<button type="button" class="cmbt dm-only" data-lv="${e.id}" style="margin-top:6px">Démo : ${isLive(e)?'revenir avant le départ':'simuler le départ'}</button>`:''}</div>`}).join('')||'<p class="cme">Aucune sortie prévue.</p>'}
  ${j?`<button type="button" class="cmbt big" id="cge">Proposer une sortie</button>`:''}
  <h2 class="st" style="font-size:16px;margin:16px 0 8px">Discussion</h2><div class="cmcm" style="margin-bottom:12px">${msgs.map(m=>`<div class="c">${avHTML(m.u,'sm')}<div class="b"><b>${esc(uOf(m.u).n)}</b>${esc(m.t)}<br><small>${ago(m.ts)}</small></div></div>`).join('')}</div>${j?`<form class="cmsend" id="cgf"><input type="text" id="cgi" maxlength="240" placeholder="Écrire au groupe…" aria-label="Ton message"><button type="submit" class="cmbt y">Envoyer</button></form>`:'<p class="cme" style="padding:6px">Rejoins le groupe pour écrire.</p>'}`;
  $('#cgx').onclick=()=>{O.hidden=true;if(!$('#pgCom').hidden)comRender()};
  $('#cgj').onclick=()=>{if(k==='jeunes'&&!CS.gj[k]&&!canY(YEV))return youthGate(YEV,()=>{CS.gj[k]=1;saveC();draw()});CS.gj[k]=CS.gj[k]?0:1;saveC();draw()};
  O.querySelectorAll('[data-rv]').forEach(b=>b.onclick=()=>{const id=b.dataset.rv,ev=evs.find(x=>x.id===id);if(!CS.rsvp[id]&&!canY(ev))return youthGate(ev,()=>{CS.rsvp[id]=1;saveC();draw();rideChat(ev)});if(!CS.rsvp[id]&&isMinor()&&!isVer(ev))return verGate(ev);CS.rsvp[id]=CS.rsvp[id]?0:1;saveC();draw();if(CS.rsvp[id]){comToast('Tu as rejoint la discussion de la sortie.');rideChat(ev)}});O.querySelectorAll('[data-hp]').forEach(b=>b.onclick=()=>helpSheet(evs.find(x=>x.id===b.dataset.hp)));O.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{CS.live=CS.live||{};CS.live[b.dataset.lv]=!CS.live[b.dataset.lv];saveC();draw()});O.querySelectorAll('[data-rc]').forEach(b=>b.onclick=()=>rideChat(evs.find(x=>x.id===b.dataset.rc)));
  const ge=$('#cge');if(ge)ge.onclick=()=>comEvent(k,draw);
  const gf=$('#cgf');if(gf)gf.onsubmit=e=>{e.preventDefault();const v=$('#cgi').value.trim();if(!v)return;(CS.gmsg[k]=CS.gmsg[k]||[]).push({u:'me',t:v,ts:Date.now()});saveC();draw();const s=O.scrollHeight;O.scrollTop=s};
  O.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>comProfile(b.dataset.u))};draw();O.scrollTop=0}
function comEvent(k,done){const S=sheet(`<h3>Proposer une sortie</h3><label class="cmlab" for="ev_t">Titre</label><input class="cminp" id="ev_t" maxlength="60" placeholder="Boucle du dimanche"><label class="cmlab" for="ev_d">Date et heure</label><input class="cminp" id="ev_d" type="datetime-local"><label class="cmlab" for="ev_p">Rendez-vous (lieu public)</label><input class="cminp" id="ev_p" maxlength="80" placeholder="Parvis de la gare"><label class="cmlab" for="ev_k">Distance (km)</label><input class="cminp" id="ev_k" type="number" min="10" max="200" value="50"><label class="cmlab" for="ev_a">Allure</label><select class="cminp" id="ev_a"><option>Tranquille, 18 à 20 km/h</option><option selected>Modérée, 22 à 24 km/h</option><option>Soutenue, 26 km/h et plus</option></select><label class="cmlab" for="ev_n">Places</label><input class="cminp" id="ev_n" type="number" min="2" max="30" value="10"><p>Choisis toujours un lieu public, jamais ton domicile.</p><button type="button" class="cmbt y big" id="ev_ok">Publier la sortie</button><button type="button" class="cmbt big" id="ev_no">Annuler</button>`);
 $('#ev_no').onclick=closeSheet;
 $('#ev_ok').onclick=()=>{const t=$('#ev_t').value.trim()||'Sortie',d=$('#ev_d').value,pl=$('#ev_p').value.trim();if(!d||!pl){$('#ev_p').style.borderColor='#E5432D';return}
  const ts=new Date(d).getTime();CS.ev.push({id:'u'+Date.now(),g:k,t,when:ts,place:pl,km:+$('#ev_k').value||50,pace:$('#ev_a').value.split(', ')[1]||'22 à 24 km/h',max:+$('#ev_n').value||10,going:['me'],stop:''});CS.rsvp[CS.ev[CS.ev.length-1].id]=0;saveC();closeSheet();done()}}
/* ---------- points d'entrée depuis le reste de l'appli ---------- */
{const o=recView;recView=function(v){o.apply(this,arguments);
 if(v==='done'){const inp=$('#rnm');if(!inp||$('#cmShare'))return;const SH={imgs:[]};
  const top=$('.rsv p.sub')||inp;top.insertAdjacentHTML(top===inp?'beforebegin':'afterend',`<div class="cmshare quick" id="cmShare"><div class="qh"><b>Partage ta sortie</b><button type="button" class="lnk" id="csL">Plus tard</button></div><div id="csTh"></div><div class="qr"><label class="cmbt y" style="cursor:pointer">Ajouter des photos<input type="file" id="csF" accept="image/*" multiple style="position:absolute;opacity:0;width:1px;height:1px"></label><button type="button" class="cmbt dm-only" id="csD">Photo d’exemple</button></div><input class="cminp" id="csT" maxlength="280" placeholder="Un mot sur ta sortie…" aria-label="Ton commentaire"><div class="qv"><span id="csVt">Visible par tout le monde</span><button type="button" class="lnk" id="csVb">Modifier</button><select class="cminp" id="csV" hidden aria-label="Qui peut voir ?"><option value="pub">Tout le monde</option><option value="ami">Mes amis seulement</option></select></div><button type="button" class="cmbt y big" id="csP">Publier</button></div>`);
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

/* ---------- réglages : Profil › Compte › Contact de confiance ---------- */
(()=>{const P=document.querySelector('.psub[data-t="Compte"]');if(!P)return;const box=document.createElement('div'),tc=CS.tc||{n:'',c:''};
 box.innerHTML=`<h2 class="st" style="font-size:16px;margin:14px 0 0">Contact de confiance</h2><div class="set"><div class="row"><label for="tc_n">Prénom</label><input id="tc_n" maxlength="40" autocomplete="off" placeholder="Marie" style="max-width:55%" value="${esc(tc.n)}"></div><div class="row"><label for="tc_c">Téléphone</label><input id="tc_c" type="tel" maxlength="20" autocomplete="off" placeholder="06 12 34 56 78" style="max-width:55%" value="${esc(tc.c)}"></div></div><p class="sub" style="font-size:12px;margin:6px 2px 0">Cette personne est prévenue, avec ta position, si tu appuies sur « Je ne me sens pas à l’aise » pendant une sortie.</p>`;
 P.appendChild(box);const sv=()=>{CS.tc={n:box.querySelector('#tc_n').value.trim(),c:box.querySelector('#tc_c').value.trim()};saveC()};
 box.querySelector('#tc_n').onchange=sv;box.querySelector('#tc_c').onchange=sv})();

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
