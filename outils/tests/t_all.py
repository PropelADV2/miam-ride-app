from playwright.sync_api import sync_playwright
import sys
V=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch()
    for name in ['','  Verre']:
        pass
    for f in [f'/mnt/user-data/outputs/Miam ride osm - vers {V}.html',f'/mnt/user-data/outputs/Miam ride osm - vers {V} Verre.html']:
        errs=[]
        pg=b.new_page(viewport={'width':390,'height':844})
        pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)))
        pg.on('console',lambda m:errs.append('CON '+m.text) if m.type=='error' and 'TUNNEL' not in m.text and 'Failed to load' not in m.text else None)
        pg.goto('file://'+f);pg.wait_for_timeout(700)
        # ancien état (sans date de naissance, déjà accepté) 
        pg.evaluate("localStorage.setItem('mr_com',JSON.stringify({ok:1,fr:{lea:'friend'},rsvp:{},gj:{roues:1}}));document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
        pg.reload();pg.wait_for_timeout(700)
        pg.evaluate("document.documentElement.classList.add('demo-on');document.querySelectorAll('.intro,#intro').forEach(e=>e.hidden=true)")
        pg.click('[data-p="c"]',force=True);pg.wait_for_timeout(400)
        print(f.split(' - ')[1],'ancien état → date demandée:',not pg.query_selector('#comW').is_hidden())
        # tous les onglets sans erreur
        for pgk in ['h','m','j','r','f','p','c']:
            try:pg.click(f'[data-p="{pgk}"]',force=True,timeout=2000);pg.wait_for_timeout(150)
            except Exception as e:print('onglet',pgk,'inaccessible')
        print('erreurs:',errs)
        pg.close()
    b.close()
