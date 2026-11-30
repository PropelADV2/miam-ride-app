src=open('/mnt/user-data/outputs/Miam ride osm - vers 63.html',encoding='utf-8').read()
js=open('com/v64.js',encoding='utf-8').read();css=open('com/v64.css',encoding='utf-8').read()
a=src.index('<script id="v63">');b=src.index('</script>',a)+9
src=src[:a]+'<script id="v64">(function(){'+js+'})();</script>'+src[b:]
a=src.index('<style id="v63css">');b=src.index('</style>',a)+8
src=src[:a]+'<style id="v64css">'+css+'</style>'+src[b:]
src=src.replace('vers 63','vers 64')
open('/mnt/user-data/outputs/Miam ride osm - vers 64.html','w',encoding='utf-8').write(src)
