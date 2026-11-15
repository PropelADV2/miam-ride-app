# vers 39 : récapitulatif de trajet épuré (infos essentielles, lisible d'un coup d'œil)
import re
src=open('/mnt/user-data/outputs/Miam ride osm - vers 38.html',encoding='utf-8').read()
a=src.index(" for(let x=0;x<S.np;x++){const b=S.picks[x];if(!b)continue;const sa=stopAt(x,S.np,km,b);")
bm=" $('#stop').innerHTML=s+wish();"
b=src.index(bm,a)
new=r""" for(let x=0;x<S.np;x++){const b=S.picks[x];if(!b)continue;const sa=stopAt(x,S.np,km,b),r=hText(b,x,km);
  s+=`<div class="zrc"><span class="zrn">${x+1}</span><div class="zrb"><b>${b[0]}</b><span class="zrs">Au km ${sa.km}</span>${r?`<span class="hr ${r.st}">${r.t}</span>`:''}${b[6]?`<span class="gift">${GIFT}<span>${adv(b)}</span></span>`:''}</div></div>`}
 {const e=depMin()+Math.round(km/HOURS_RULES.speed*60)+S.np*HOURS_RULES.pauseMin,du=e-depMin();s+=`<div class="zrt"><span><small>Départ</small><b>${fh(depMin())}</b>${S.dep.day?`<small>${S.dep.day===1?'demain':DJL[(dayDate(S.dep.day).getDay()+6)%7]}</small>`:''}</span><span class="zra">→</span><span><small>Retour</small><b>${fh(arr5(e))}</b></span><span class="zrd"><small>Durée</small><b>${Math.floor(du/60)} h ${String(du%60).padStart(2,'0')}</b></span></div>`}
 if(isDetour())s+=`<small class="zrx">Détour total : +${D} km sur ${B} km autorisés${D>B?' (au-delà du budget, validé par toi)':''}</small>`;
"""
src=src[:a]+new+src[b:]
css="""<style id="v39css">
#stop .zrc{display:flex;gap:10px;align-items:flex-start;padding:2px 0 10px}
#stop .zrn{flex:none;width:26px;height:26px;border-radius:50%;background:linear-gradient(120deg,#FFB03A,#FF6A4D 50%,#E8407A);color:#fff;font:800 13px/26px var(--font);text-align:center}
#stop .zrb{display:flex;flex-direction:column;gap:2px;min-width:0}
#stop .zrb>b{font-size:15px;font-weight:800;line-height:1.25}
#stop .zrs{font-size:13px;color:var(--muted)}
#stop .zrt{display:flex;align-items:flex-end;gap:12px;border-top:1px solid var(--bc);padding-top:10px}
#stop .zrt span{display:flex;flex-direction:column;line-height:1.15}
#stop .zrt small{font-size:11px;color:var(--muted);display:block;margin:0}
#stop .zrt b{font-size:17px;font-weight:800}
#stop .zrt .zra{font-size:18px;color:var(--muted);padding-bottom:1px}
#stop .zrt .zrd{margin-left:auto;text-align:right}
#stop .zrx{display:block;margin-top:6px}
</style>"""
src=src.replace('</head>',css+'</head>',1)
open('/mnt/user-data/outputs/Miam ride osm - vers 39.html','w',encoding='utf-8').write(src)
print('ok')
