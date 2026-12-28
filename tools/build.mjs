import {playlist} from '../src/playlist.js'
import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
await build({entryPoints:['src/main.js'],bundle:true,minify:true,loader:{'.png':'dataurl'},outfile:'game.js',charset:'utf8'})
const read=file=>readFileSync(file,'utf8')
const licenses=['Three','Barlow','Rajdhani'].map(n=>read('assets/'+n+'-LICENSE.txt')).join('\n')
const style=read('style.css').replace(/url\((assets\/[^)]+)\)/g,(_,name)=>{
 let mime=name.endsWith('woff2')?'font/woff2':name.endsWith('.jpg')?'image/jpeg':'image/png'
 return 'url(data:'+mime+';base64,'+readFileSync(name).toString('base64')+')'
})
let script=read('game.js').replace(/<\/script/gi,'<\\/script')
for(const {src} of playlist){
 if(!script.includes(src))throw Error('Missing radio track '+src)
 script=script.replaceAll(src,'data:audio/mpeg;base64,'+readFileSync(src).toString('base64'))
}
const result=read('index.html')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+style+'</style>')
 .replace('<script src="game.js"></script>',()=>'<script>'+script+'</script>\n<!--\n'+licenses.replaceAll('--','—')+'\n-->')
writeFileSync('红线竞速.html',result)
console.log('Offline HTML • '+(Buffer.byteLength(result)/1048576).toFixed(2)+' MiB')
