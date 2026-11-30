from playwright.sync_api import sync_playwright
F='/mnt/user-data/outputs/Miam ride osm - vers 64 Verre.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+F);pg.wait_for_timeout(800)
    pg.evaluate("document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    pg.click('[data-p="c"]',force=True);pg.fill('#cwd','1990-03-03');pg.click('#cwo');pg.wait_for_timeout(300)
    pg.click('[data-sj]');pg.wait_for_timeout(800)
    print('pin btn avant',pg.inner_text('#comR').count('Épingler'))
    pg.click('#crod');pg.wait_for_timeout(200)
    print('pin btn org',pg.query_selector_all('[data-pin]').__len__())
    pg.click('[data-pin="0"]');pg.wait_for_timeout(300);pg.screenshot(path='/tmp/shots/p1.png')
    print('banner','Message épinglé' in pg.inner_text('#comR'))
    pg.fill('#cri','RDV finalement 8h45 devant la boulangerie du parvis.');pg.check('#crpn');pg.click('#crf button');pg.wait_for_timeout(200)
    pg.click('#crx');pg.evaluate("document.querySelector('.cmpin')?.scrollIntoView({block:'center'})");pg.wait_for_timeout(200)
    print('carte',pg.inner_text('#cmBody').count('Info de l’organisateur'));pg.screenshot(path='/tmp/shots/p2.png')
    print([e for e in errs if 'TUNNEL' not in e]);b.close()
