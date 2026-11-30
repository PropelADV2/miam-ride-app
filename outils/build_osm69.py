src=open('/mnt/user-data/outputs/Miam ride osm - vers 68.html',encoding='utf-8').read()
js=open('com/v69.js',encoding='utf-8').read();css=open('com/v69.css',encoding='utf-8').read()
a=src.index('<script id="v68">');b=src.index('</script>',a)+9
src=src[:a]+'<script id="v69">(function(){'+js+'})();</script>'+src[b:]
a=src.index('<style id="v68css">');b=src.index('</style>',a)+8
src=src[:a]+'<style id="v69css">'+css+'</style>'+src[b:]
src=src.replace('vers 68','vers 69')
open('/mnt/user-data/outputs/Miam ride osm - vers 69.html','w',encoding='utf-8').write(src)
