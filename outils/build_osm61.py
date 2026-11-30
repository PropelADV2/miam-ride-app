src=open('/mnt/user-data/outputs/Miam ride osm - vers 59.html',encoding='utf-8').read()
js=open('com/v61.js',encoding='utf-8').read();css=open('com/v61.css',encoding='utf-8').read()
a=src.index('<script id="v59">');b=src.index('</script>',a)+9
src=src[:a]+'<script id="v61">(function(){'+js+'})();</script>'+src[b:]
a=src.index('<style id="v59css">');b=src.index('</style>',a)+8
src=src[:a]+'<style id="v61css">'+css+'</style>'+src[b:]
src=src.replace('vers 59','vers 61')
open('/mnt/user-data/outputs/Miam ride osm - vers 61.html','w',encoding='utf-8').write(src)
