import {chromium} from 'playwright-core'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',args:['--enable-webgl','--ignore-gpu-blocklist']})
try{
 const page=await browser.newPage({viewport:{width:1140,height:680}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,400))})
 await page.goto(pathToFileURL(resolve('红线竞速.html')).href,{timeout:90000})
 const click=sel=>page.click(sel,{timeout:45000}),key=k=>page.keyboard.press(k)
 await click('#duo');await click('#garage')
 await click('.models button:nth-child(4)');await click('.swatches button:nth-child(5)')
 await click('.drivers button:nth-child(2)');await click('.models button:nth-child(2)')
 await click('.swatches button:nth-child(6)');await click('#ok')
 assert.match(await page.innerText('#garage'),/E3.*V12/)
 await click('#alpine');await click('#start')
 await page.waitForSelector('#hud',{timeout:60000})
 assert.deepEqual(await page.locator('.rider').evaluateAll(rows=>rows.map(r=>r.querySelectorAll('.tank').length)),[3,1])
 await page.keyboard.down('w')
 await page.waitForFunction(()=>Number(document.querySelector('.speed strong').textContent)>10)
 await key('Escape')
 const timer=()=>page.locator('.time strong').first().textContent()
 const frozen=await timer()
 await key('Escape')
 for(const n of ['3','2','1']){
   await page.waitForFunction(v=>document.querySelector('#count').innerText===v,n,{timeout:6000})
   assert.equal(await timer(),frozen)
 }
 await page.waitForFunction(v=>document.querySelector('.time strong').textContent!==v,frozen)
 await key('h');await page.waitForSelector('#photo');await key('h')
 await click('#leave')
 await page.reload();assert.match(await page.innerText('#garage'),/E3.*V12/)
 assert.equal(await page.getAttribute('#alpine','aria-pressed'),'true')
 assert.deepEqual(errors,[])
 console.log('Split garage, paints, capacities, pause countdown, H and persistence passed.')
}finally{await browser.close()}
