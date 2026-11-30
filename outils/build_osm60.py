import re
src=open('/mnt/user-data/outputs/Miam ride osm - vers 59.html',encoding='utf-8').read()
js=open('com/v60.js',encoding='utf-8').read();css=open('com/v60.css',encoding='utf-8').read()
a=src.index('<script id="v59">');b=src.index('</script>',a)+9
src=src[:a]+'<script id="v60">(function(){'+js+'})();</script>'+src[b:]
a=src.index('<style id="v59css">');b=src.index('</style>',a)+8
src=src[:a]+'<style id="v60css">'+css+'</style>'+src[b:]
src=src.replace('vers 59','vers 60')
open('/mnt/user-data/outputs/Miam ride osm - vers 60.html','w',encoding='utf-8').write(src)
