src=open('/mnt/user-data/outputs/Miam ride osm - vers 65.html',encoding='utf-8').read()
js=open('com/v66.js',encoding='utf-8').read();css=open('com/v66.css',encoding='utf-8').read()
a=src.index('<script id="v65">');b=src.index('</script>',a)+9
src=src[:a]+'<script id="v66">(function(){'+js+'})();</script>'+src[b:]
a=src.index('<style id="v65css">');b=src.index('</style>',a)+8
src=src[:a]+'<style id="v66css">'+css+'</style>'+src[b:]
src=src.replace('vers 65','vers 66')
open('/mnt/user-data/outputs/Miam ride osm - vers 66.html','w',encoding='utf-8').write(src)
