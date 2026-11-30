from playwright.sync_api import sync_playwright
F='/mnt/user-data/outputs/Miam ride osm - vers 64 Verre.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+F);pg.wait_for_timeout(800)
    pg.evaluate("document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    pg.click('[data-p="c"]',force=True);pg.fill('#cwd','1990-03-03');pg.click('#cwo');pg.wait_for_timeout(300)
    pg.click('[data-sj]');pg.wait_for_timeout(700);pg.click('#crx')
    print(pg.inner_text('[data-help]'))
    pg.click('[data-help]');pg.wait_for_timeout(300);t=pg.inner_text('#comS');print(t[:60].replace('\n',' '),'| 17' in t or '3919' in t)
    pg.screenshot(path='/tmp/shots/h.png');print([e for e in errs if 'TUNNEL' not in e]);b.close()
