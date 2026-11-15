import json,math,re
import xml.etree.ElementTree as ET
from playwright.sync_api import sync_playwright
src=open('t_dest2.py').read().split("with sync_playwright() as p:")[0]
src=src.replace('vers 22.html','vers 41 Verre.html')
exec(src);F='Miam ride osm - vers 41 Verre.html'
STAT=[('Rambouillet',48.6430,1.8315),('Dourdan',48.5310,2.0100),('Saint-Quentin-en-Yvelines',48.7890,2.0460),('Épernon',48.6080,1.6770),('Plaisir-Grignon',48.8100,1.9500),('Chartres',48.4476,1.4813),('Châtelet',48.8584,2.3470),('Maintenon',48.5878,1.5791),('Épernon-Sud',48.5700,1.6600)]
QUERIES=[]
def ovp3(route):
    body=route.request.post_data or ''
    if 'railway' in body:
        els=[{'type':'node','id':i,'lat':la,'lon':lo,'tags':{'name':n,'railway':'station','network':'Transilien'}} for i,(n,la,lo) in enumerate(STAT)]
        els.append({'type':'node','id':99,'lat':48.80,'lon':2.13,'tags':{'name':'Métro X','railway':'station','station':'subway'}})
    else:
        els=[{'type':'node','id':i,'lat':48.70+0.02*(i%12),'lon':1.80+0.03*(i//12),'tags':{'name':'B%d'%i,'opening_hours':'Mo-Su 06:30-19:30'}} for i in range(120)]
        QUERIES.append(body)
        if 'amenity' in body: els+= [{'type':'node','id':500+i,'lat':48.70+0.02*(i%12)+0.001,'lon':1.80+0.03*(i//12)+0.001,'tags':{'name':'Café C%d'%i,'amenity':'cafe','opening_hours':'Mo-Su 07:00-20:00'}} for i in (36,48,60,61,72,73,74,85,86,87)]
    route.fulfill(headers={'access-control-allow-origin':'*','content-type':'application/json'},body=json.dumps({'elements':els}))
def photon3(route):
    q=route.request.url.lower()
    f=[{'geometry':{'coordinates':[1.8300,48.6420]},'properties':{'name':'Rambouillet','city':'Rambouillet'}}] if 'rambouillet' in q else ([{'geometry':{'coordinates':[1.7000,48.5500]},'properties':{'name':'Hanches','city':'Hanches'}}] if 'hanches' in q else [])
    route.fulfill(headers={'access-control-allow-origin':'*','content-type':'application/json'},body=json.dumps({'features':f}))
CALLS=[]
def srv(route):
    h={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*','content-type':'application/json'}
    if route.request.method=='OPTIONS': route.fulfill(status=204,headers=h);return
    b=json.loads(route.request.post_data);CALLS.append(b)
    if abs(b['from']['lat']-48.53)<0.01: route.fulfill(headers=h,body=json.dumps({'ok':True,'trajets':[]}));return
    base=17*60+10+(0 if b['from']['lat']>48.7 else 25)
    T=[]
    for k,(dm,li) in enumerate([(0,'N'),(30,'N'),(60,'U'),(90,'N')]):
        T.append({'depart_gare':{'date':b['datetime'][:10],'min':base+dm},'arrivee':{'date':b['datetime'][:10],'min':base+dm+55},'duree_min':55,'correspondances':1 if li=='U' else 0,'lignes':[{'mode':'Train','ligne':li,'reseau':'Transilien'}]+([{'mode':'RER','ligne':'C','reseau':'RER'}] if li=='U' else [])})
    route.fulfill(headers=h,body=json.dumps({'ok':True,'trajets':T}))

import time,urllib.parse
from mock_ovp_real import handler,STATS,BK,_near
import json as _j
DB={'calls':[],'fail':False}
def rest(route):
    req=route.request;h={'access-control-allow-origin':'*','content-type':'application/json'}
    if req.method=='OPTIONS': return route.fulfill(status=204,headers={**h,'access-control-allow-headers':'*','access-control-allow-methods':'*'})
    if DB['fail']: return route.fulfill(status=500,headers=h,body='{"message":"panne"}')
    q=urllib.parse.parse_qs(urllib.parse.urlparse(req.url).query);off=int(q['offset'][0]);d=_j.loads(req.post_data);name=req.url.split('/rpc/')[1].split('?')[0];DB['calls'].append((name,off))
    if name=='places_near': pts=[(d['p_lat'],d['p_lng'])]
    else: pts=[(p['lat'],p['lng']) for p in d['p_pts']]
    R=d['p_radius_m'];rows=[{'id':'node/%d'%i,'kind':'bakery','name':'Maison %d'%i,'addr':None,'lat':a,'lng':b,'hours':'Mo-Su 07:00-19:00','status':'non_verifiee'} for (a,b,i) in BK if _near((a,b),pts,R)]
    rows.sort(key=lambda r:r['id']);route.fulfill(headers=h,body=_j.dumps(rows[off:off+1000]))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-sandbox']);ctx=b.new_context(viewport={'width':400,'height':860});pg=ctx.new_page();errs=[];pg.on('console',lambda m:print('CON',m.text[:200]) if 'TUNNEL' not in m.text else 0);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.route('**/api.openrouteservice.org/**',ors);pg.route('**/functions/v1/train-retour',srv);pg.route('**/fnhattfiiragkpgdiqdu.supabase.co/rest/v1/rpc/**',rest);pg.route('**/overpass*/**',handler);pg.route('**/maps.mail.ru/**',handler);pg.route('**/photon.komoot.io/**',photon3);pg.route('**/api-adresse.data.gouv.fr/**',lambda r:r.fulfill(headers={'access-control-allow-origin':'*'},body='{"features":[]}'))
    pg.route('**/api-adresse.data.gouv.fr/search/**',lambda r:r.fulfill(headers={'access-control-allow-origin':'*','content-type':'application/json'},body=json.dumps({'features':[{'geometry':{'coordinates':[2.1285,48.808]},'properties':{'label':'x'}}]})) if 'Berrurier' in r.request.url else r.fallback());
    PD={'mode':'ok','rows':[{'id':'aux-plaisirs-gourmands','name':'Aux Plaisirs Gourmands','addr':'7 Rue Raymond Berrurier','lat':48.808,'lng':2.1285,'hours':'Mo-Su 07:00-19:00','perk':'Un café offert','loy_n':8,'loy_reward':'une viennoiserie offerte','cats':['Flan'],'test':False}],'calls':0}
    def pub(route):
        PD['calls']+=1;h={'access-control-allow-origin':'*','content-type':'application/json'}
        if PD['mode']=='404': return route.fulfill(status=404,headers=h,body='{"message":"relation does not exist"}')
        route.fulfill(headers=h,body=json.dumps(PD['rows']))
    pg.route('**/rest/v1/partners_public*',pub)
    pg.goto('file:///mnt/user-data/outputs/'+F);pg.wait_for_timeout(500)
    pg.evaluate("localStorage.setItem('mr_orskey','K');localStorage.setItem('mr_kind','boulangerie')");pg.reload();pg.wait_for_timeout(500)
    pg.get_by_text('Passer',exact=True).first.click();pg.wait_for_timeout(300);pg.get_by_text('Plus tard',exact=True).first.click();pg.wait_for_timeout(1500)
    # unit : backtrack
    print('backtrack aller-retour',pg.evaluate("""()=>{const o={lat:48.8,lng:2.1},P=[];for(let i=0;i<=40;i++)P.push({lat:o.lat+i*0.0002,lng:o.lng});for(let i=40;i>=0;i--)P.push({lat:o.lat+i*0.0002+0.000005,lng:o.lng});for(let i=0;i<30;i++)P.push({lat:o.lat,lng:o.lng+i*0.0003});return backtrack(P).m}"""),'m (attendu ~ 300)')
    print('backtrack boucle propre',pg.evaluate("""()=>{const P=[];for(let a=0;a<360;a+=3)P.push({lat:48.8+0.02*Math.sin(a*Math.PI/180),lng:2.1+0.03*Math.cos(a*Math.PI/180)});return backtrack(P).m}"""),'m (attendu 0)')
    print('backtrack croisement',pg.evaluate("""()=>{const P=[];for(let i=-30;i<=30;i++)P.push({lat:48.8+i*0.0002,lng:2.1});for(let i=-30;i<=30;i++)P.push({lat:48.8,lng:2.1+i*0.0003});return backtrack(P).m}"""),'m (attendu 0)')
    print('ERRS0',errs)
    def st(tag):
        print(tag,pg.evaluate("[OSMC.list.length,(S.loopG&&S.loopG.path&&S.loopG.path.length)||0,Math.round((S.loopG&&S.loopG.km)||0),S.kind,(function(){try{return cands(0).list.length}catch(e){return 'err '+e.message}})(),document.querySelector('#osm_cnt')&&document.querySelector('#osm_cnt').textContent]"))
    pg.evaluate("document.querySelector('#go').click()");pg.wait_for_function("S.loopG&&!document.querySelector('#go').disabled",timeout=25000);pg.wait_for_timeout(1500);st('gen1')
    pg.wait_for_timeout(1500)
    print('DIRECT',pg.evaluate("(async()=>{try{const L=await overpass0([{lat:48.79,lng:2.08}],6000);return [L.length,PARTNER_LIST[0].lat,Object.keys(PARTNERS).length]}catch(e){return 'ERR '+e.message}})()"))
    print('PC',pg.evaluate("(async()=>{try{const r=await fetchT('https://api-adresse.data.gouv.fr/search/?limit=1&q=Berrurier',{},6000);return [r.status,JSON.stringify(await r.json()).slice(0,80)]}catch(e){return 'ERR '+e.message}})()"))
    print('SRC',pg.evaluate("[PDATA.src,PDATA.list.length,PDATA.list[0].perk]"),'calls',PD['calls'])
    print('PART',pg.evaluate("(()=>{const b=ALL.find(b=>b[0]==='Aux Plaisirs Gourmands');return [!!b,b&&b[2],b&&b[6],b&&b[7],JSON.stringify(LOY['Aux Plaisirs Gourmands'])]})()"))
    PD['rows'][0]['perk']='Un pain au chocolat offert';PD['rows'][0]['test']=True
    print('FORCE',pg.evaluate("(async()=>{await partnersRefresh(true);const L=await overpass([{lat:48.8048,lng:2.1285}],3000);const q=L.find(x=>x.name==='Aux Plaisirs Gourmands');return [PDATA.src,q&&PARTNERS[q.id].perk]})()"))
    PD['mode']='404'
    print('FALLBACK404',pg.evaluate("(async()=>{localStorage.removeItem('mr_partners');await partnersRefresh(true);return [PDATA.src,PDATA.list.length,PDATA.list[0].perk]})()"))
    PD['mode']='ok';PD['rows']=[]
    print('EMPTY',pg.evaluate("(async()=>{await partnersRefresh(true);const L=await overpass([{lat:48.8048,lng:2.1285}],3000);return [PDATA.src,L.some(x=>x.name==='Aux Plaisirs Gourmands'),Object.keys(PARTNERS).length,!!(LOY['Aux Plaisirs Gourmands'])]})()"))
    PD['rows']=[{'id':'aux-plaisirs-gourmands','name':'Aux Plaisirs Gourmands','addr':'x','lat':48.808,'lng':2.1285,'hours':'','perk':'Un café offert','loy_n':8,'loy_reward':'une viennoiserie offerte','cats':[],'test':False}]
    pg.evaluate("partnersRefresh(true)");pg.wait_for_timeout(500)
    pg.evaluate("(()=>{const b=ALL.find(b=>b[0]==='Aux Plaisirs Gourmands');S.accept.add(b);S.picks[0]=b;S.active=1;partnersApply();showRes()})()");pg.wait_for_timeout(1200)
    print('TUPLE',pg.evaluate("(()=>{const b=ALL.find(b=>b[0]==='Aux Plaisirs Gourmands');return [b[2],b[6],document.querySelector('#vars').innerText.slice(0,300)]})()"))
    pg.evaluate("document.querySelector('#vars').scrollIntoView()");pg.wait_for_timeout(300);pg.screenshot(path='/tmp/p1.png')
    pg.evaluate("document.querySelector('#stop').scrollIntoView({block:'center'})");pg.wait_for_timeout(300);pg.screenshot(path='/tmp/p2.png')
    print('ERR',errs)
