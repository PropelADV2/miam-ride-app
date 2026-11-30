from playwright.sync_api import sync_playwright
F='/mnt/user-data/outputs/Miam ride osm - vers 65 Verre.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+F);pg.wait_for_timeout(800)
    pg.evaluate("document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    pg.click('[data-p="c"]',force=True);pg.fill('#cwd','1990-03-03');pg.click('#cwo');pg.wait_for_timeout(300)
    pg.click('[data-sj]');pg.wait_for_timeout(700);pg.click('#crx')
    pg.click('[data-help]');pg.wait_for_timeout(300);print('inputs',len(pg.query_selector_all('#comS input')));pg.screenshot(path='/tmp/shots/h2.png')
    pg.click('#comS [data-a="tc"]');pg.wait_for_timeout(200);print(pg.inner_text('body').count('Ajoute ton contact'))
    pg.click('[data-p="p"]',force=True);pg.wait_for_timeout(300)
    pg.evaluate("document.querySelector('.psub[data-t=\"Compte\"]').classList.add('open');document.querySelectorAll('.psub').forEach(x=>x.hidden=false)")
    print('field',pg.query_selector('#tc_n') is not None)
    pg.evaluate("document.querySelector('#tc_n').value='Marie';document.querySelector('#tc_n').dispatchEvent(new Event('change'));document.querySelector('#tc_c').value='0612345678';document.querySelector('#tc_c').dispatchEvent(new Event('change'))")
    pg.click('[data-p="c"]',force=True);pg.wait_for_timeout(300);pg.click('[data-help]');pg.click('#comS [data-a="tc"]');pg.wait_for_timeout(200)
    print('ok',pg.inner_text('body').count('Marie a reçu'));print([e for e in errs if 'TUNNEL' not in e]);b.close()
