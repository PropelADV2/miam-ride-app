src=open('/mnt/user-data/outputs/Miam ride osm - vers 66.html',encoding='utf-8').read()
js=open('com/v67.js',encoding='utf-8').read();css=open('com/v67.css',encoding='utf-8').read()
a=src.index('<script id="v66">');b=src.index('</script>',a)+9
src=src[:a]+'<script id="v67">(function(){'+js+'})();</script>'+src[b:]
a=src.index('<style id="v66css">');b=src.index('</style>',a)+8
src=src[:a]+'<style id="v67css">'+css+'</style>'+src[b:]
src=src.replace('vers 66','vers 67')
open('/mnt/user-data/outputs/Miam ride osm - vers 67.html','w',encoding='utf-8').write(src)
