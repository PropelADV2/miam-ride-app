from playwright.sync_api import sync_playwright
F='/mnt/user-data/outputs/Miam ride osm - vers 60 Verre.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+F);pg.wait_for_timeout(800)
    pg.evaluate("document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    pg.click('[data-p="c"]',force=True);pg.fill('#cwd','1992-02-02');pg.click('#cwn');pg.click('#cwo')
    pg.evaluate("document.querySelector('#cmBody').scrollTop=0")
    btns=pg.query_selector_all('[data-sub]');print([x.inner_text() for x in btns])
    pg.click('[data-sub="gr"]');pg.wait_for_timeout(300)
    print(pg.inner_text('#cmBody')[:300].replace('\n',' | '))
    pg.click('[data-gj="elles"]');print('gate',pg.inner_text('#comS')[:90].replace('\n',' | '))
    pg.click('#comS [data-a="s"]');pg.select_option('#sg','f');pg.click('#csx')
    pg.click('[data-gj="elles"]');print('after',pg.inner_text('#cmBody').count('Demande envoyée'))
    pg.screenshot(path='/tmp/v60_grp.png');print(errs);b.close()
