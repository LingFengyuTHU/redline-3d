import {build} from 'esbuild'
import {mkdirSync,readFileSync,writeFileSync,copyFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {chromium} from 'playwright-core'
import {resolve,basename} from 'node:path'
import {pathToFileURL} from 'node:url'

// Publish only the browser runtime, with the large facade textures cached separately.
const root='qa/site/'
mkdirSync(root+'assets',{recursive:true})
// Re-encode the large PNGs only for web delivery. No changes to originals or offline builds.
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
  const tab=await browser.newPage()
  for(const name of ['cover','shops','offices']){
    await tab.goto(pathToFileURL(resolve('assets/'+name+'.png')).href)
    const encoded=await tab.evaluate(async()=>{
      const image=document.images[0]
      await image.decode()
      const canvas=document.createElement('canvas')
      canvas.width=image.naturalWidth;canvas.height=image.naturalHeight
      canvas.getContext('2d').drawImage(image,0,0)
      return canvas.toDataURL('image/webp',.96)
    })
    if(!encoded.startsWith('data:image/webp;base64,'))throw Error('WebP encoding failed')
    writeFileSync(root+'assets/'+name+'.webp',Buffer.from(encoded.split(',')[1],'base64'))
  }
}finally{await browser.close()}
await build({entryPoints:['src/main.js'],bundle:true,minify:true,charset:'utf8',
 plugins:[{name:'web-textures',setup(b){
   b.onLoad({filter:/\.png$/},({path})=>({contents:JSON.stringify('assets/'+basename(path,'.png')+'.webp'),loader:'json'}))
 }}],outfile:root+'game.js'})
for(const name of ['clock.woff2','drive.woff2','coast.jpg','harbor.jpg',
 'Barlow-LICENSE.txt','Rajdhani-LICENSE.txt','Three-LICENSE.txt'])copyFileSync('assets/'+name,root+'assets/'+name)
writeFileSync(root+'style.css',readFileSync('style.css','utf8').replace('cover.png','cover.webp'))
const version=name=>name+'?v='+createHash('sha256').update(readFileSync(root+name)).digest('hex').slice(0,10)
const html=readFileSync('index.html','utf8').replace('style.css',version('style.css')).replace('game.js',version('game.js'))
 .replace('</head>','<link rel="preload" as="image" href="assets/cover.webp">\n<link rel="preload" as="image" href="assets/shops.webp" crossorigin="anonymous">\n<link rel="preload" as="image" href="assets/offices.webp" crossorigin="anonymous">\n</head>')
writeFileSync(root+'index.html',html)
writeFileSync(root+'.nojekyll','')
