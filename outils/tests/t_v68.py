from playwright.sync_api import sync_playwright
F='/mnt/user-data/outputs/Miam ride osm - vers 68 Verre.html'
def start(pg,bd):
    pg.goto('file://'+F);pg.wait_for_timeout(700)
    pg.evaluate("localStorage.clear();document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    pg.reload();pg.wait_for_timeout(700)
    pg.evaluate("document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    pg.click('[data-p="c"]',force=True);pg.fill('#cwd',bd);pg.click('#cwo');pg.wait_for_timeout(300)
with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);pg.on('pageerror',lambda e:errs.append(str(e)))
    start(pg,'2010-03-03')
    print('ado: carte jeunes',len(pg.query_selector_all('[data-yj]')))
    pg.screenshot(path='/tmp/shots/y1.png')
    pg.click('[data-yj]');pg.wait_for_timeout(800);print('chat',pg.inner_text('#comR')[:40].replace('\n',' '),'|',pg.inner_text('#comR').count('Organisateur'));pg.screenshot(path='/tmp/shots/y2.png');pg.click('#crx')
    pg.click('[data-ylv]');pg.wait_for_timeout(300);print('help',len(pg.query_selector_all('[data-yhp]')))
    pg.screenshot(path='/tmp/shots/y3.png')
    # ado -> sortie non vérifiée dans le groupe roues
    pg.click('[data-sub="gr"]');pg.evaluate("document.querySelector('[data-go=\"roues\"]').click()");pg.wait_for_timeout(300)
    pg.click('[data-rv="e2"]');print('non vérifiée',pg.inner_text('#comS')[:40].replace('\n',' '));pg.click('#comS [data-a="x"]')
    pg2=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);pg2.on('pageerror',lambda e:errs.append(str(e)))
    start(pg2,'1985-05-05')
    print('adulte: carte jeunes',len(pg2.query_selector_all('[data-yj]')))
    pg2.click('[data-sub="gr"]');pg2.evaluate("document.querySelector('[data-go=\"jeunes\"]').click()");pg2.wait_for_timeout(300)
    print('groupe jeunes',pg2.inner_text('#comG')[:30].replace('\n',' '))
    pg2.click('#cgj');pg2.wait_for_timeout(300);print('adulte groupe',pg2.inner_text('#comS')[:45].replace('\n',' '));pg2.click('#comS [data-a="p"]');pg2.wait_for_timeout(300)
    pg2.click('#comG [data-rv="yev1"]');pg2.wait_for_timeout(300);pg2.screenshot(path='/tmp/shots/y4.png');pg2.wait_for_timeout(400);print('parent chat',pg2.inner_text('#comR')[:30].replace('\n',' '))
    print([e for e in errs if 'TUNNEL' not in e]);b.close()
