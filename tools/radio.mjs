import {chromium} from 'playwright-core'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {playlist} from '../src/playlist.js'
const browser=await chromium.launch({channel:'chrome',args:['--enable-webgl','--ignore-gpu-blocklist']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:720}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.addInitScript(()=>{
   window.played=[]
   const start=AudioBufferSourceNode.prototype.start
   AudioBufferSourceNode.prototype.start=function(...args){
     if(this.buffer?.duration>10){window.song=this;window.played.push(this.buffer.duration)}
     return start.apply(this,args)
   }
 })
 const entry=process.argv[2]||'红线竞速.html'
 await page.goto(entry.startsWith('http')?entry:pathToFileURL(resolve(entry)).href,{timeout:120000})
 assert.equal(await page.locator('input[type=file]').count(),0)
 const click=id=>page.locator('#'+id).click()
 const heard=new Set()
 const waitSong=async count=>{
   await page.waitForFunction(n=>window.played.length>=n,count,{timeout:60000})
   const title=await page.innerText('#toast')
   assert.ok(playlist.some(song=>title.includes(song.title)),title)
   console.log(title,await page.evaluate(()=>window.played.at(-1)))
   return title
 }
 await click('config')
 if(playlist.some(song=>song.scene==='home'))await page.waitForFunction(()=>window.played.length===1)
 await page.locator('#effects').fill('35')
 await click('ok')
 await click('harbor')
 await click('start')
 heard.add(await waitSong(2))
 await page.evaluate(()=>window.song.stop())
 heard.add(await waitSong(3))
 await click('stop')
 await click('settings')
 assert.equal(await page.locator('#effects').inputValue(),'35')
 await page.locator('#music').fill('0')
 await page.locator('#music').fill('55')
 await click('ok')
 await click('go')
 await page.waitForFunction(()=>window.played.length===4)
 for(let i=2;i<playlist.length;i++){
   if(i%2)await click('nextSong')
   else await page.keyboard.press('n')
   heard.add(await waitSong(i+3))
 }
 assert.equal(heard.size,playlist.length)
 await click('stop')
 await click('leave')
 await click('nextMap');await click('coast')
 await click('start')
 await page.waitForFunction(()=>document.querySelector('#toast').textContent.startsWith('♫')&&!document.querySelector('#toast').hidden)
 await click('stop')
 await click('radio')
 const n=await page.evaluate(()=>window.played.length)
 await click('station3')
 assert.ok((await waitSong(n+1)).includes('Drops'))
 assert.deepEqual(errors,[])
 console.log('Radio controls and both maps passed')
}finally{await browser.close()}
