import {chromium} from 'playwright-core'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'

mkdirSync('qa',{recursive:true})
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']})
try{
 const portrait={width:390,height:844},horizontal={width:844,height:390}
 const page=await browser.newPage({viewport:portrait,isMobile:true,hasTouch:true,deviceScaleFactor:1})
 const errors=[]
 page.on('pageerror',e=>errors.push(e))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 const cdp=await page.context().newCDPSession(page)
 const tap=s=>page.locator(s).tap({timeout:8000})
 const snap=name=>page.screenshot({path:'qa/mobile-'+name+'.jpg',quality:95})
 const pos=async key=>{
   let box=await page.locator('button[data-key="'+key+'"]').boundingBox()
   return {x:box.x+box.width*.5,y:box.y+box.height*.5}
 }
 const touches=async(...keys)=>cdp.send('Input.dispatchTouchEvent',{type:keys.length?'touchStart':'touchEnd',touchPoints:await Promise.all(keys.map(pos))})
 // Exercise the fallback used when native orientation APIs are unavailable.
 await page.addInitScript(()=>{
   Object.defineProperty(document.documentElement||Element.prototype,'requestFullscreen',{value:()=>Promise.reject(new Error('Not supported'))})
   Object.defineProperty(screen.orientation,'lock',{value:()=>Promise.reject(new Error('Not supported'))})
 })
 const url=process.argv[2]||pathToFileURL(resolve('红线竞速.html')).href
 await page.goto(url,{timeout:90000})
 await page.waitForSelector('#harbor strong')
 await page.waitForSelector('#showbike canvas')
 const tile=await page.locator('#harbor').boundingBox()
 const swipe=async dx=>{
   const x=tile.x+tile.width/2,y=tile.y+tile.height/2
   const send=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:[{x,y}]})
   await send('touchStart',x);await send('touchMove',x+dx)
   await touches()
   await page.waitForTimeout(375)
 }
 await swipe(-35)
 assert.equal(await page.getAttribute('#alpine','aria-pressed'),'true')
 await swipe(35)
 assert.equal(await page.getAttribute('#harbor','aria-pressed'),'true')
 await tap('#prevMap')
 assert.equal(await page.getAttribute('#shanghai','aria-pressed'),'true')
 await tap('#nextMap')
 assert.equal(await page.getAttribute('#harbor','aria-pressed'),'true')
 await tap('#garage');await page.waitForSelector('#model canvas');await tap('#ok')
 await page.waitForSelector('#showbike canvas')
 await tap('#config');await tap('#opt-view');await tap('#opt-view')
 assert.match(await page.innerText('#opt-view'),/第一人称/)
 await tap('#ok');await tap('#start');await page.waitForSelector('#touch')
 const landscape=async()=>{
   const info=await page.evaluate(()=>{
     const app=document.querySelector('#app'),w=document.querySelector('#world')
     return [app.clientWidth,app.clientHeight,w.width,w.height,app.classList.contains('rotate')]
   })
   console.log(info)
   assert.ok(info[0]>info[1]&&info[2]>info[3])
   return info[4]
 }
 assert.ok(await landscape())
 await touches('KeyW')
 await page.waitForFunction(()=>Number(document.querySelector('.speed strong').textContent)>52)
 await touches()
 await snap('rotated')
 await page.setViewportSize(horizontal)
 await page.waitForTimeout(600)
 assert.ok(!(await landscape()))
 await touches('KeyW','KeyD','ShiftLeft')
 await page.waitForTimeout(165)
 assert.equal(await page.locator('button.pressed').count(),3)
 await touches()
 await snap('landscape')
 await tap('#switchView')
 assert.equal(await page.innerText('#toast'),'标准跟车')
 await tap('#switchView')
 assert.equal(await page.innerText('#toast'),'近景跟车')
 await tap('#switchView')
 await tap('#stop')
 await snap('pause')
 await tap('#settings')
 await snap('settings')
 await tap('#ok');await tap('#leave')
 await snap('home')
 await tap('#duo');await tap('#shanghai')
 assert.equal(await page.getAttribute('#shanghai','aria-pressed'),'true')
 assert.equal(await page.innerText('#shanghai .edition'),'上海限定')
 await tap('#start')
 await page.waitForSelector('#touch.duo')
 await touches('ArrowUp','KeyW')
 await page.waitForFunction(()=>[...document.querySelectorAll('.speed strong')].every(o=>Number(o.textContent)>15))
 await snap('duo')
 assert.equal(await page.locator('.gap:visible').count(),2)
 assert.ok(await page.locator('.gap').evaluateAll(nodes=>nodes.every(g=>{
   const radar=g.closest('.rider').querySelector('.radar')
   return g.getBoundingClientRect().bottom<radar.getBoundingClientRect().top
 })))
 await touches()
 await page.setViewportSize(portrait)
 await page.waitForTimeout(400)
 assert.ok(await landscape())
 await tap('#stop');await tap('#leave')
 assert.ok(!await page.locator('#app.rotate').count())
 assert.deepEqual(errors,[])
 console.log('Portrait, landscape, multi-touch, cockpit and split OK')
}finally{await browser.close()}
