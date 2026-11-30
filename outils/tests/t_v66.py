from playwright.sync_api import sync_playwright
F='/mnt/user-data/outputs/Miam ride osm - vers 66 Verre.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+F);pg.wait_for_timeout(800)
    pg.evaluate("document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    pg.click('[data-p="c"]',force=True);pg.fill('#cwd','1990-03-03');pg.click('#cwo');pg.wait_for_timeout(300)
    pg.click('[data-sj]');pg.wait_for_timeout(700);pg.click('#crx')
    print('avant départ',len(pg.query_selector_all('[data-help]')))
    pg.click('[data-live]');pg.wait_for_timeout(300);print('en cours',len(pg.query_selector_all('[data-help]')))
    pg.click('[data-help]');pg.wait_for_timeout(200);print(pg.inner_text('#comS')[:40]);pg.click('#comS [data-a="x"]')
    print([e for e in errs if 'TUNNEL' not in e]);b.close()
