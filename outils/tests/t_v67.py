from playwright.sync_api import sync_playwright
F='/mnt/user-data/outputs/Miam ride osm - vers 67 Verre.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+F);pg.wait_for_timeout(800)
    pg.evaluate("document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    pg.click('[data-p="c"]',force=True);pg.fill('#cwd','1990-03-03');pg.click('#cwo');pg.wait_for_timeout(300)
    pg.click('[data-sub="gr"]');pg.evaluate("document.querySelector('[data-go=\"roues\"]').click()");pg.wait_for_timeout(300)
    pg.click('[data-rv="e1"]');pg.wait_for_timeout(300);pg.click('#crx');pg.wait_for_timeout(200)
    print('groupe avant',len(pg.query_selector_all('#comG [data-hp]')))
    pg.click('#comG [data-lv="e1"]');pg.wait_for_timeout(200);print('groupe live',len(pg.query_selector_all('#comG [data-hp]')))
    pg.click('#comG [data-hp="e1"]');pg.wait_for_timeout(200);print(pg.inner_text('#comS')[:35]);pg.click('#comS [data-a="x"]')
    pg.click('#comG [data-rc="e1"]');pg.wait_for_timeout(200);print('chat',len(pg.query_selector_all('#comR [data-hp]')))
    pg.click('#comR [data-hp]');pg.wait_for_timeout(200);print(pg.inner_text('#comS')[:35])
    print([e for e in errs if 'TUNNEL' not in e]);b.close()
