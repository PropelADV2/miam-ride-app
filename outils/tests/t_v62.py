from playwright.sync_api import sync_playwright
F='/mnt/user-data/outputs/Miam ride osm - vers 62 Verre.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+F);pg.wait_for_timeout(800)
    pg.evaluate("document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
    pg.click('[data-p="c"]',force=True);pg.fill('#cwd','1990-03-03');pg.click('#cwo');pg.wait_for_timeout(300)
    pg.click('[data-sj]');pg.wait_for_timeout(800)
    print('chat open',not pg.query_selector('#comR').is_hidden());pg.screenshot(path='/tmp/shots/c1_chat.png')
    pg.fill('#cri','Je viens avec une amie, elle roule plus doucement.');pg.click('#crf button');pg.wait_for_timeout(200)
    print('msg',pg.inner_text('#comR').count('une amie'));pg.screenshot(path='/tmp/shots/c2_msg.png')
    pg.click('#crx');print('btn',pg.inner_text('#cmBody').count('Discussion de la sortie'))
    pg.click('[data-sub="gr"]');pg.evaluate("document.querySelector('[data-go=\"roues\"]').click()");pg.wait_for_timeout(300)
    pg.click('[data-rv="e1"]');pg.wait_for_timeout(300);print('group chat',pg.inner_text('#comR')[:60].replace('\n',' '))
    pg.click('#crx');print('btn grp',pg.inner_text('#comG').count('Discussion de la sortie'))
    print([e for e in errs if 'TUNNEL' not in e]);b.close()
