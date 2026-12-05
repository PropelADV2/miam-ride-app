from playwright.sync_api import sync_playwright
import json
F='/mnt/user-data/outputs/Miam ride osm - vers 70 Verre.html'
INJECT="""()=>{const W=[[48.8014,2.1301],[48.8014,2.1500],[48.8082,2.1522],[48.8150,2.1500],[48.8150,2.1301],[48.8014,2.1301]],pts=[];
 for(let i=1;i<W.length;i++){const a=W[i-1],b=W[i],n=Math.max(2,Math.round(Math.hypot((b[0]-a[0])*110540,(b[1]-a[1])*73000)/20));for(let k=(i===1?0:1);k<=n;k++)pts.push({lat:a[0]+(b[0]-a[0])*k/n,lng:a[1]+(b[1]-a[1])*k/n,ele:100})}
 S.routeG={path:pts,km:6.6};S.sumt='Boucle de test';S.cur={km:6.6,P:[['Boulangerie du Parc','1 rue du Test',0,0,0,0,1,0,0,{lat:48.8082,lng:2.1522}],['Fournil Saint-Louis','2 place',0,0,0,0,0,0,0,{lat:48.8150,lng:2.1400}]]};return pts.length}"""
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,permissions=[],geolocation={'latitude':48.8014,'longitude':2.1301});pg=ctx.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)))
    pg.on('console',lambda m:errs.append('CON '+m.text) if m.type=='error' and 'Failed to load' not in m.text and 'TUNNEL' not in m.text and 'net::' not in m.text else None)
    pg.goto('file://'+F);pg.wait_for_timeout(800)
    pg.evaluate("localStorage.clear();document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    pg.reload();pg.wait_for_timeout(800)
    pg.evaluate("document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    print('row avant route',pg.evaluate("document.getElementById('gdRow').hidden"))
    print('pts',pg.evaluate(INJECT));pg.wait_for_timeout(1800)
    print('row après route',pg.evaluate("document.getElementById('gdRow').hidden"))
    pg.evaluate("document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    pg.click('#gdOpen',force=True);pg.wait_for_timeout(300);pg.screenshot(path='/tmp/shots/g1_lanceur.png')
    pg.click('#comS [data-gc]');pg.wait_for_timeout(500)
    print('guidage visible',not pg.evaluate("document.getElementById('gd').hidden"),'| enregistrées',pg.evaluate("MRGuide.saved().length"))
    print('manoeuvres',pg.evaluate("MRGuide.state.plan.mans.map(m=>m.t+' @'+Math.round(m.s))"),'| L',round(pg.evaluate("MRGuide.state.plan.L")),'| pts simplifiés',pg.evaluate("MRGuide.state.plan.P.length"))
    pg.screenshot(path='/tmp/shots/g2_avant.png')
    pg.click('#gdsm');pg.wait_for_timeout(300)
    pg.evaluate("MRGuide.state.sim.k=60")
    seen=set();pause_seen=False;
    for i in range(80):
        pg.wait_for_timeout(500)
        st=pg.evaluate("({s:Math.round(MRGuide.state.s),t:document.querySelector('.gdtop small')?.innerText,po:MRGuide.state.pauseOpen,off:MRGuide.state.off,done:MRGuide.state.done})")
        seen.add(st['t'])
        if st['po'] is not None and not pause_seen:
            pause_seen=True;pg.screenshot(path='/tmp/shots/g4_pause.png');print('pause ouverte',st)
        if i==6:pg.screenshot(path='/tmp/shots/g3_route.png')
        if st['done']:break
    print('textes vus',[t for t in seen if t][:8]);print('fin',st)
    pg.screenshot(path='/tmp/shots/g6_fin.png')
    print('erreurs',errs)
    # hors tracé
    pg.evaluate("MRGuide.stop();MRGuide.start(MRGuide.saved()[0])");pg.wait_for_timeout(300);pg.evaluate("MRGuide.sim();MRGuide.state.sim.k=5");pg.wait_for_timeout(3000)
    pg.click('#gdoff');pg.wait_for_timeout(2500)
    print('hors tracé',pg.evaluate("Math.round(MRGuide.state.off)"),pg.inner_text('.gdtop')[:60].replace('\n',' '));pg.screenshot(path='/tmp/shots/g5_horstrace.png')
    pg.click('#gdoff');pg.wait_for_timeout(2500);print('retour',pg.evaluate("Math.round(MRGuide.state.off)"),pg.inner_text('.gdtop')[:40].replace('\n',' '))
    pg.evaluate("MRGuide.stop()")
    # hors ligne
    ctx.set_offline(True);pg.evaluate("window.dispatchEvent(new Event('offline'))");pg.wait_for_timeout(500)
    print('bandeau hors ligne',pg.evaluate("!!document.getElementById('gdOff')"))
    pg.reload();pg.wait_for_timeout(1200)
    pg.evaluate("document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    print('après rechargement hors ligne: sorties',pg.evaluate("MRGuide.saved().length"),'| bouton visible',not pg.evaluate("document.getElementById('gdRow').hidden"))
    pg.click('#gdOpen',force=True);pg.wait_for_timeout(300);pg.screenshot(path='/tmp/shots/g7_horsligne.png');print(pg.inner_text('#comS')[:160].replace('\n',' | '))
    pg.click('#comS [data-gs="0"]');pg.wait_for_timeout(400);print('guidage hors ligne visible',not pg.evaluate("document.getElementById('gd').hidden"),'chip',pg.evaluate("!!document.querySelector('.gdchip')"));pg.screenshot(path='/tmp/shots/g8_guid_hl.png')
    print('erreurs finales',errs);b.close()
