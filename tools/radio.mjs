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
     if(this.buffer?.duration>10)window.played.push(this.buffer.duration)
     return start.apply(this,args)
   }
 })
 const entry=process.argv[2]||'红线竞速.html'
 await page.goto(entry.startsWith('http')?entry:pathToFileURL(resolve(entry)).href,{timeout:120000})
 assert.equal(await page.locator('input[type=file]').count(),0)
 const click=id=>page.locator('#'+id).click()
 const waitSong=async song=>{
   await page.waitForFunction(title=>document.querySelector('#toast').textContent.includes(title),song.title,{timeout:60000})
   console.log(song.title,await page.evaluate(()=>window.played.at(-1)))
 }
 await click('config')
 await page.locator('#effects').fill('35')
 await click('ok')
 await click('harbor')
 await click('start')
 await waitSong(playlist[0])
 await page.keyboard.press('n')
 await waitSong(playlist[1])
 await click('stop')
 await click('settings')
 assert.equal(await page.locator('#effects').inputValue(),'35')
 await page.locator('#music').fill('0')
 await page.locator('#music').fill('55')
 await click('ok')
 await click('go')
 await click('nextSong')
 await waitSong(playlist[2%playlist.length])
 await click('stop')
 await click('leave')
 await click('coast')
 await click('start')
 await waitSong(playlist.find(s=>s.map===1))
 await click('stop')
 await click('radio')
 await click('station0')
 await waitSong(playlist[0])
 assert.deepEqual(errors,[])
 console.log('Radio controls and both maps passed')
}finally{await browser.close()}
