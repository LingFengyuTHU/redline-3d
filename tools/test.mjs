import {buildTrack,clamp} from '../src/track.js'
import {Race} from '../src/race.js'
import assert from 'node:assert/strict'
for(let map of [0,1,2,3,4]){
 const track=buildTrack(map)
 assert.ok(track.len>3000)
 assert.deepEqual(track.at(0),track.at(track.len))
 for(let mode of [1,2])for(let laps of [1,2,3]){
   let hits=[0,0],passes=[0,0],finishes=[0,0]
   let race=new Race(track,mode,laps,(name,p)=>{
     if(name==='hit')hits[p.id]++
     if(name==='pass')passes[p.id]++
     if(name==='finish')finishes[p.id]++
   })
   for(let i=0;i<120*360&&(!race.players[0].finish||!race.players[1].finish);i++){
    let cmds=race.players.map((p,j)=>({
        acc:true,brake:false,boost:!!j&&p.tank>.25,turn:laps===1?0:clamp((-p.x-p.dx*.22)*.21+track.bend(p.s,14)*p.v*p.v*.0075,-1,1)
    }))
    race.tick(1/120,cmds)
    for(let p of race.players){
      assert.ok(Number.isFinite(p.s)&&Math.abs(p.x)<8.4)
      assert.ok(p.tank>=0&&p.tank<=1)
      assert.ok(p.v>=0&&p.v<=97)
    }
   }
   let times=race.players.map(p=>p.finish)
   assert.deepEqual(finishes,[1,1])
   assert.equal(race.winner.finish,Math.min(...times))
   for(let p of race.players){
     assert.equal(p.times.length,laps)
     assert.ok(Math.abs(p.times.reduce((a,b)=>a+b)-p.finish)<.00001)
   }
   console.log({map,mode,laps,hits,passes,times:times.map(t=>+t.toFixed(2))})
 }
}
