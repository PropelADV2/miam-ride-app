import json
from playwright.sync_api import sync_playwright
DB={'aux':{'id':'aux','name':'Aux Plaisirs Gourmands','addr':'7 rue','perk':'Un croissant offert','loy_n':10,'loy_reward':'un croissant offert','cats':['Flan'],'active':True,'test':True,'code':'abcd1234','lat':1,'lng':1,'hours':'Mo,Tu,Fr 06:30-13:30,15:30-20:00; Th 07:00-13:30,15:30-20:00; Sa,Su 07:00-13:30,16:00-19:00'}}
LOG=[]
def rpc(route):
    h={'access-control-allow-origin':'*','access-control-allow-headers':'*','content-type':'application/json'}
    if route.request.method=='OPTIONS': return route.fulfill(status=204,headers={**h,'access-control-allow-methods':'*'})
    n=route.request.url.split('/rpc/')[1];b=json.loads(route.request.post_data);LOG.append((n,b))
    def err(m): route.fulfill(status=400,headers=h,body=json.dumps({'message':m}))
    if n=='partner_get':
        p=DB.get(b['p_id'])
        if not p or p['code']!=b['p_code']: return err('code_refuse')
        return route.fulfill(headers=h,body=json.dumps([p]))
    if n=='partner_set':
        p=DB.get(b['p_id'])
        if not p or p['code']!=b['p_code']: return err('code_refuse')
        p.update(perk=b['p_perk'],loy_n=b['p_loy_n'],loy_reward=b['p_loy_reward'],cats=b['p_cats']);return route.fulfill(headers=h,body='null')
    if b.get('p_key')!='K': return err('cle_refusee')
    if n=='partner_admin_list': return route.fulfill(headers=h,body=json.dumps(list(DB.values())))
    if n=='partner_add':
        if b['p_id'] in DB: return err('existe_deja')
        DB[b['p_id']]=dict(contact_email=b.get('p_email'),contact_phone=b.get('p_phone'),hours=b['p_hours'],id=b['p_id'],name=b['p_name'],addr=b['p_addr'],perk=b['p_perk'],loy_n=b['p_loy_n'],loy_reward=b['p_loy_reward'],cats=[],active=True,test=b['p_test'],code='11223344',lat=b['p_lat'],lng=b['p_lng']);return route.fulfill(headers=h,body='"11223344"')
    if n=='partner_admin_update': DB[b['p_id']].update(b['p_patch']);return route.fulfill(headers=h,body='null')
    if n=='partner_reset_code': return route.fulfill(headers=h,body='"zzzz9999"')
with sync_playwright() as p:
    br=p.chromium.launch(args=['--no-sandbox']);pg=br.new_context(viewport={'width':400,'height':900}).new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    FN={'mode':'404','calls':[]}
    def fn(route):
        h={'access-control-allow-origin':'*','access-control-allow-headers':'*','content-type':'application/json'}
        if route.request.method=='OPTIONS': return route.fulfill(status=204,headers={**h,'access-control-allow-methods':'*'})
        FN['calls'].append(json.loads(route.request.post_data))
        if FN['mode']=='404': return route.fulfill(status=404,headers=h,body='{"message":"not found"}')
        if FN['mode']=='off': return route.fulfill(headers=h,body='{"ok":false,"disabled":true}')
        route.fulfill(headers=h,body=json.dumps({'ok':True,'email':{'sent':True},'sms':{'sent':False,'reason':'numéro invalide'}}))
    pg.route('**/functions/v1/envoyer-code',fn)
    pg.route('**/rest/v1/rpc/**',rpc)
    pg.route('**/api-adresse.data.gouv.fr/**',lambda r:r.fulfill(headers={'access-control-allow-origin':'*','content-type':'application/json'},body=json.dumps({'features':[{'geometry':{'coordinates':[1.95,48.74]},'properties':{'label':'7 Rue Raymond Berrurier 78320 Le Mesnil-Saint-Denis','name':'7 Rue Raymond Berrurier','postcode':'78320','city':'Le Mesnil-Saint-Denis'}},{'geometry':{'coordinates':[2.0,48.8]},'properties':{'label':'7 Rue Berrurier 78000 Versailles','name':'7 Rue Berrurier','postcode':'78000','city':'Versailles'}}]})))
    pg.goto('file:///home/claude/miam-ride/serveur/partenaires.html')
    pg.fill('#bId','aux');pg.fill('#bCode','mauvais');pg.click('#bGo');pg.wait_for_timeout(300);print('bad login:',pg.inner_text('#bMsg'))
    pg.fill('#bCode','abcd1234');pg.click('#bGo');pg.wait_for_timeout(300);print('form:',pg.inner_text('#bName'),'|',pg.input_value('#bPerkS'),'|',pg.input_value('#bN'),'|',pg.input_value('#bRwS'))
    pg.select_option('#bPerkS','Un café offert');pg.fill('#bN','8');pg.select_option('#bRwS','__o');pg.fill('#bRw','Une boisson chaude + viennoiserie');pg.check('#bCats input[value="Tarte"]');print('prev:',pg.inner_text('#bPrev').replace('\n',' / '))
    pg.click('#bSave');pg.wait_for_timeout(300);print('saved:',pg.inner_text('#bMsg2'),'| DB:',DB['aux']['perk'],DB['aux']['loy_n'],DB['aux']['loy_reward'],DB['aux']['cats'])
    pg.screenshot(path='/tmp/pp1.png',full_page=True)
    pg.click('#tA');pg.fill('#aKey','faux');pg.click('#aLoad');pg.wait_for_timeout(300);print('admin bad:',pg.inner_text('#aMsg'))
    pg.fill('#aKey','K');pg.click('#aLoad');pg.wait_for_timeout(400);print('list:',pg.inner_text('#aList').replace('\n',' / ')[:160])
    pg.fill('#nName','Boulangerie Test');pg.click('#nAdd');pg.wait_for_timeout(200);print('no geo:',pg.inner_text('#nMsg'))
    pg.type('#nAddr','7 rue Raymond Berr',delay=20);pg.wait_for_timeout(600);print('suggestions:',pg.inner_text('#nSug').replace('\n',' | '))
    pg.screenshot(path='/tmp/pp3.png',full_page=True)
    pg.click('#nSug li[data-i="0"]');pg.wait_for_timeout(200);print('addr:',pg.input_value('#nAddr'),'|',pg.inner_text('#nGeo'))
    # horaires : widget
    print('mercredi décoché par défaut:',pg.evaluate("document.querySelector('#nHW [data-d=We]').classList.contains('off')"))
    pg.click('#nHW [data-cp]')
    pg.evaluate("(()=>{const d=document.querySelector('#nHW [data-d=We] .hdn input');d.checked=false;d.dispatchEvent(new Event('change'))})()")
    pg.evaluate("(()=>{const t=document.querySelectorAll('#nHW [data-d=Mo] input[type=time]');const set=(e,v)=>{e.value=v};set(t[0],'06:30');set(t[1],'13:30');set(t[2],'15:30');set(t[3],'20:00')})()")
    pg.click('#nHW [data-cp]')
    pg.evaluate("(()=>{const d=document.querySelector('#nHW [data-d=We] .hdn input');d.checked=false;d.dispatchEvent(new Event('change'));const t=document.querySelectorAll('#nHW [data-d=Su] input[type=time]');t[2].value='16:00';t[3].value=''})()")
    pg.click('#nAdd');pg.wait_for_timeout(300);print('erreur heure manquante:',pg.inner_text('#nMsg'))
    pg.evaluate("(()=>{const t=document.querySelectorAll('#nHW [data-d=Su] input[type=time]');t[2].value='';t[3].value=''})()")
    pg.fill('#nTel','abc');pg.click('#nAdd');pg.wait_for_timeout(200);print('tel invalide:',pg.inner_text('#nMsg'))
    pg.fill('#nMail','pas-un-mail');pg.fill('#nTel','06 12 34 56 78');pg.click('#nAdd');pg.wait_for_timeout(200);print('mail invalide:',pg.inner_text('#nMsg'))
    pg.fill('#nMail','jean@boulangerie.fr')
    pg.click('#nAdd');pg.wait_for_timeout(500);print('added:',pg.inner_text('#nMsg').replace('\n',' ')[:60],'| contact:',DB['boulangerie-test']['contact_email'],DB['boulangerie-test']['contact_phone'],'| appels fonction:',len(FN['calls']))
    pg.wait_for_timeout(300);print('envoi (404):',pg.inner_text('#nSend'))
    pg.click('[data-id="aux"] summary >> nth=1');pg.click('[data-id="aux"] summary >> nth=0');
    print('aux hours widget:',pg.evaluate("[...document.querySelectorAll('[data-id=aux] .hd')].map(d=>d.dataset.d+':'+(d.classList.contains('off')?'fermé':[...d.querySelectorAll('input[type=time]')].map(t=>t.value).join('/'))).join(' ')"))
    pg.evaluate("(()=>{const d=document.querySelector('[data-id=aux] [data-d=Mo] .hdn input');d.checked=false;d.dispatchEvent(new Event('change'))})()")
    pg.click('[data-id="aux"] [data-a="hrs"]');pg.wait_for_timeout(300);print('hrs saved:',DB['aux']['hours'])
    pg.screenshot(path='/tmp/pp4.png',full_page=True)
    pg.fill('[data-id="aux"] [data-mail]','b@x.fr');pg.fill('[data-id="aux"] [data-tel]','0612345678');pg.click('[data-id="aux"] [data-a="ct"]');pg.wait_for_timeout(300)
    print('contact fiche:',pg.inner_text('[data-id="aux"] [data-cm]'),DB['aux']['contact_email'],DB['aux']['contact_phone'])
    pg.click('[data-id="boulangerie-test"] [data-a="code"]');pg.wait_for_timeout(300)
    print('nouveau code, fonction 404:',pg.inner_text('[data-id="boulangerie-test"] .code').replace('\n',' | '))
    FN['mode']='off';pg.click('[data-id="boulangerie-test"] [data-a="code"]');pg.wait_for_timeout(300);print('fonction off:',pg.inner_text('[data-id="boulangerie-test"] .code').replace('\n',' | '))
    FN['mode']='ok';pg.click('[data-id="boulangerie-test"] [data-a="code"]');pg.wait_for_timeout(300);print('fonction ok:',pg.inner_text('[data-id="boulangerie-test"] .code').replace('\n',' | '),'| payload',FN['calls'][-1])
    pg.screenshot(path='/tmp/pp5.png',full_page=True)
    pg.click('[data-id="aux"] [data-a="tog"]');pg.wait_for_timeout(400);print('désactivé:',DB['aux']['active'])
    pg.click('[data-id="aux"] [data-a="code"]');pg.wait_for_timeout(300);print('nouveau code:',pg.inner_text('[data-id="aux"] .code'))
    pg.screenshot(path='/tmp/pp2.png',full_page=True);print('ERRS',errs)
