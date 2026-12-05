src=open('/mnt/user-data/outputs/Miam ride osm - vers 69.html',encoding='utf-8').read()
js=open('com/v70.js',encoding='utf-8').read();css=open('com/v70.css',encoding='utf-8').read()
a=src.index('<script id="v69">');b=src.index('</script>',a)+9
src=src[:a]+'<script id="v70">(function(){'+js+'})();</script>'+src[b:]
a=src.index('<style id="v69css">');b=src.index('</style>',a)+8
src=src[:a]+'<style id="v70css">'+css+'</style>'+src[b:]
src=src.replace('vers 69','vers 70')
open('/mnt/user-data/outputs/Miam ride osm - vers 70.html','w',encoding='utf-8').write(src)
