src=open('/mnt/user-data/outputs/Miam ride osm - vers 67.html',encoding='utf-8').read()
js=open('com/v68.js',encoding='utf-8').read();css=open('com/v68.css',encoding='utf-8').read()
a=src.index('<script id="v67">');b=src.index('</script>',a)+9
src=src[:a]+'<script id="v68">(function(){'+js+'})();</script>'+src[b:]
a=src.index('<style id="v67css">');b=src.index('</style>',a)+8
src=src[:a]+'<style id="v68css">'+css+'</style>'+src[b:]
src=src.replace('vers 67','vers 68')
open('/mnt/user-data/outputs/Miam ride osm - vers 68.html','w',encoding='utf-8').write(src)
