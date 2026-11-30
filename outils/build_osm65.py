src=open('/mnt/user-data/outputs/Miam ride osm - vers 64.html',encoding='utf-8').read()
js=open('com/v65.js',encoding='utf-8').read();css=open('com/v65.css',encoding='utf-8').read()
a=src.index('<script id="v64">');b=src.index('</script>',a)+9
src=src[:a]+'<script id="v65">(function(){'+js+'})();</script>'+src[b:]
a=src.index('<style id="v64css">');b=src.index('</style>',a)+8
src=src[:a]+'<style id="v65css">'+css+'</style>'+src[b:]
src=src.replace('vers 64','vers 65')
open('/mnt/user-data/outputs/Miam ride osm - vers 65.html','w',encoding='utf-8').write(src)
