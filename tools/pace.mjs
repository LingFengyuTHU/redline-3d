import {buildTrack,clamp} from '../src/track.js'
import {Race} from '../src/race.js'
import assert from 'node:assert/strict'
for(let day of [0,1,2,3,4]){
 const track=buildTrack(day)
 let report=[]
 for(let diff=0;diff<3;diff++){
   let hits=[],counts={}
   let race=new Race(track,1,1,(k,p)=>{
     if(!p.id)return
     counts[k]=(counts[k]||0)+1
     if(k==='hit')hits.push([Math.round(p.s),Math.round(p.x),Math.round(p.v*3.6)])
   },diff)
   const [p,b]=race.players
   let drift=0
   while(!b.finish&&race.time<230){
     race.tick(1/120,[{acc:true,turn:clamp((-p.x-p.dx*.22)*.21+track.bend(p.s,14)*p.v*p.v*.0075,-1,1)}])
     drift+=b.drift/120
   }
   console.log(day,diff,'time',b.finish.toFixed(2),'drift',drift.toFixed(1),counts,'hits',hits)
   assert.ok(b.finish)
   report.push(b.finish)
 }
 if(!process.argv.includes('--inspect')){
   assert.ok(report[1]<report[0]*.94)
   assert.ok(report[2]<report[1]*.95)
 }
}
