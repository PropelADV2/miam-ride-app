src=open('/mnt/user-data/outputs/Miam ride osm - vers 62.html',encoding='utf-8').read()
js=open('com/v63.js',encoding='utf-8').read();css=open('com/v63.css',encoding='utf-8').read()
a=src.index('<script id="v62">');b=src.index('</script>',a)+9
src=src[:a]+'<script id="v63">(function(){'+js+'})();</script>'+src[b:]
a=src.index('<style id="v62css">');b=src.index('</style>',a)+8
src=src[:a]+'<style id="v63css">'+css+'</style>'+src[b:]
src=src.replace('vers 62','vers 63')
open('/mnt/user-data/outputs/Miam ride osm - vers 63.html','w',encoding='utf-8').write(src)
