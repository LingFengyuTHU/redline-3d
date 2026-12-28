import {chromium} from 'playwright-core'
import {build} from 'esbuild'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']})
try{
 const page=await b.newPage({viewport:process.env.THUMB?{width:640,height:400}:{width:1440,height:810}})
 page.on('console',m=>console.log(m.text().slice(0,2500)))
 page.on('pageerror',e=>console.log('error',e))
 const src=(await build({entryPoints:['tools/preview.js'],loader:{'.png':'dataurl'},bundle:true,write:false})).outputFiles[0].text
 await page.setContent('<style>*{margin:0}canvas{width:100%;height:100%;display:block}</style><canvas></canvas>')
 await page.addScriptTag({content:src})
 for(let args of process.argv.slice(2)){
   let vals=args.split(',').map(Number)
   if(args.startsWith('perf')){
    await page.evaluate(([_,m,q])=>perf(m,q),vals);continue
   }
   await page.evaluate(a=>show(...a),vals)
   await page.waitForTimeout(200)
   await page.screenshot({path:'qa/'+args+'.jpg',quality:92})
 }
}finally{await b.close()}
