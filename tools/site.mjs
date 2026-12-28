// GitHub Pages serves the repository root. Build both entry points in place.
import './build.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const offline=readFileSync('红线竞速.html','utf8')
const runtime=readFileSync('game.js','utf8')
const css=readFileSync('style.css','utf8')
assert.ok(css.includes('url(assets/cover.png)'))
for(const name of ['cover','shops','offices']){
  const png=readFileSync('assets/'+name+'.png')
  const encoded='data:image/png;base64,'+png.toString('base64')
  assert.ok(offline.includes(encoded),name+' offline PNG mismatch')
  if(name!=='cover')assert.ok(runtime.includes(encoded),name+' browser PNG mismatch')
}
console.log('All original PNGs verified. Publish the main branch root.')
