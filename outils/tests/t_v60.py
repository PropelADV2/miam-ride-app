from playwright.sync_api import sync_playwright
import sys
F='/mnt/user-data/outputs/Miam ride osm - vers 60 Verre.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto('file://'+F);pg.wait_for_timeout(800)
    pg.evaluate("document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    pg.click('[data-p="c"]',force=True);pg.wait_for_timeout(500)
    print('step1',pg.inner_text('#comW')[:60])
    # <15
    pg.fill('#cwd','2016-05-05');pg.click('#cwn');print('under15',pg.inner_text('#comW')[:70])
    pg.click('#cwr');pg.fill('#cwd','2010-03-03');pg.click('#cwn')
    print('young',pg.inner_text('#comW')[:50])
    pg.click('#cwn');print('err',pg.inner_text('#cwe'))
    pg.fill('#cwp','parent@ex.fr');pg.click('#cwn');pg.click('#cwo');pg.wait_for_timeout(400)
    pg.screenshot(path='/tmp/v60_young.png')
    body=pg.inner_text('#cmBody');print('YOUTH FEED',body[:400].replace('\n',' | '))
    print('has Sunday adult?', 'dimanche' in body.lower())
    pg.click('#cmSh');pg.wait_for_timeout(300);pg.screenshot(path='/tmp/v60_sec.png')
    print('sec',pg.inner_text('#comSec')[:150].replace('\n',' | '))
    pg.click('#csx')
    # youth card consent
    if pg.query_selector('[data-yj]'):
        pg.click('[data-yj]');pg.click('#comS [data-a="y"]');pg.wait_for_timeout(200)
        pg.click('[data-yok]');pg.click('[data-yj]');print('rsvp ok',pg.inner_text('.cmyo')[-120:].replace('\n',' '))
    # reset to adult woman
    pg.click('#cmSh');pg.click('#sre');pg.fill('#cwd','1990-01-01');pg.click('#cwn');pg.click('#cwo');pg.wait_for_timeout(300)
    print('ADULT FEED',pg.inner_text('#cmBody')[:200].replace('\n',' | '))
    print('lola visible?', 'Lola' in pg.inner_text('#cmBody'))
    pg.screenshot(path='/tmp/v60_adult.png')
    pg.click('#cmSh');pg.fill('#tn','Marie');pg.fill('#tc','0612345678');pg.click('#tsave');pg.click('#csx')
    pg.click('[data-sj]');pg.wait_for_timeout(200)
    print('safe block', 'bien rentré' in pg.inner_text('#cmBody'))
    pg.click('[data-sb]');print('toast',pg.inner_text('body').count('sera prévenu'))
    pg.click('[data-sos]');print('sos',pg.inner_text('#comS')[:120].replace('\n',' | '));pg.click('#comS [data-a="r"]');pg.click('#comS [data-r="5"]');print('grave',pg.inner_text('#comS')[:140].replace('\n',' | '));pg.click('#comS [data-a="ok"]')
    pg.screenshot(path='/tmp/v60_safe.png')
    # women group gate
    print('subtabs',[b.inner_text() for b in pg.query_selector_all('#cmBody button')][:8])

    print('ERRORS',errs)
    b.close()
