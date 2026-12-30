import {chromium} from 'playwright-core'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
let browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']})
let page=await browser.newPage({viewport:{width:1600,height:900}})
let errors=[]
page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
page.on('pageerror',e=>{errors.push(e);console.error(e)})
const shot=async name=>{await page.screenshot({path:'qa/'+name+'.jpg',quality:95})}
try{
 await page.goto(pathToFileURL(resolve('红线竞速.html')).href)
 await page.click('#laps');await page.click('#laps')
 if(process.argv.includes('duo'))await page.click('#duo')
 if(process.argv.includes('day')){
   await page.click('#nextMap');await page.click('#coast')
 }
 await page.keyboard.press('f')
 await page.waitForTimeout(250)
 console.log('fullscreen',await page.evaluate(()=>!!document.fullscreenElement))
 await page.keyboard.press('Enter')
 await page.waitForSelector('#hud',{timeout:10000})
 await page.keyboard.down('w');await page.keyboard.down('ArrowUp')
 await page.waitForTimeout(8100)
 await shot('drive')
 let start=Date.now()
 for(let n=1;n<=32;n++){
   let result=await page.waitForSelector('#again',{timeout:6500}).catch(()=>null)
   if(result)break
   let rpm=await page.locator('.rider').first().innerText()
   console.log(Date.now()-start,rpm.replaceAll('\n',' '))
   if(n%2)await shot('stage'+n)
 }
 assert.ok(await page.locator('#again').isVisible())
 await shot('finish')
 console.log(await page.locator('#dialog').innerText())
 await page.click('#leave')
 await page.reload()
 await page.click('#config')
 console.log(await page.locator('#dialog').innerText())
 assert.ok(!(await page.locator('#dialog').innerText()).includes('--:--.---'))
 assert.deepEqual(errors,[])
}finally{await browser.close()}
