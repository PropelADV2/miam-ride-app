src=open('/mnt/user-data/outputs/Miam ride osm - vers 61.html',encoding='utf-8').read()
js=open('com/v62.js',encoding='utf-8').read();css=open('com/v62.css',encoding='utf-8').read()
a=src.index('<script id="v61">');b=src.index('</script>',a)+9
src=src[:a]+'<script id="v62">(function(){'+js+'})();</script>'+src[b:]
a=src.index('<style id="v61css">');b=src.index('</style>',a)+8
src=src[:a]+'<style id="v62css">'+css+'</style>'+src[b:]
src=src.replace('vers 61','vers 62')
open('/mnt/user-data/outputs/Miam ride osm - vers 62.html','w',encoding='utf-8').write(src)
