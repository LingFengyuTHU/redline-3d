import {playlist} from '../src/playlist.js'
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
for(const {src,gain} of playlist){
  assert.ok(Number.isFinite(gain)&&gain>0,src+' invalid gain')
  assert.ok(runtime.includes(src),src+' missing web path')
  assert.ok(offline.includes('data:audio/mpeg;base64,'+readFileSync(src).toString('base64')),src+' changed in offline build')
}
assert.equal(playlist.filter(song=>song.scene==='home').length,1)
console.log(playlist.length+' audio tracks verified.')
console.log('All original PNGs verified. Publish the main branch root.')
