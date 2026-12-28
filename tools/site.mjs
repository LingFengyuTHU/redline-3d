import {build} from 'esbuild'
import {mkdirSync,readFileSync,writeFileSync,copyFileSync} from 'node:fs'
import {createHash} from 'node:crypto'

// Publish only the browser runtime, with the large facade textures cached separately.
const root='qa/site/'
mkdirSync(root+'assets',{recursive:true})
await build({entryPoints:['src/main.js'],bundle:true,minify:true,charset:'utf8',
 loader:{'.png':'file'},assetNames:'assets/[name]',outfile:root+'game.js'})
for(const name of ['clock.woff2','drive.woff2','cover.png','coast.jpg','harbor.jpg',
 'Barlow-LICENSE.txt','Rajdhani-LICENSE.txt','Three-LICENSE.txt'])copyFileSync('assets/'+name,root+'assets/'+name)
copyFileSync('style.css',root+'style.css')
const version=name=>name+'?v='+createHash('sha256').update(readFileSync(root+name)).digest('hex').slice(0,10)
const html=readFileSync('index.html','utf8').replace('style.css',version('style.css')).replace('game.js',version('game.js'))
 .replace('</head>','<link rel="preload" as="image" href="assets/cover.png">\n<link rel="preload" as="image" href="assets/shops.png" crossorigin="anonymous">\n<link rel="preload" as="image" href="assets/offices.png" crossorigin="anonymous">\n</head>')
writeFileSync(root+'index.html',html)
writeFileSync(root+'.nojekyll','')
