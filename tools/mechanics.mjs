import {buildTrack,clamp,delta} from '../src/track.js'
import {Race,BURST} from '../src/race.js'
import assert from 'node:assert/strict'

const dt=1/120
const close=(a,b,eps=1e-6)=>assert.ok(Math.abs(a-b)<eps,`${a} != ${b}`)
const drive=(race,control={},n=1)=>{
  for(let i=0;i<n;i++)race.tick(dt,[{turn:0,...control},{turn:0}])
}
function trial(track,props={}){
 const events=[]
 const race=new Race(track,2,2,(e,p)=>{if(!p.id)events.push(e)})
 const [p,q]=race.players
 Object.assign(p,props);q.s=track.len-570;race.cars=[]
 return {race,p,q,events}
}
for(const id of [0,1,2,3,4]){
 const track=buildTrack(id)
 for(const mode of [1,2]){
   const race=new Race(track,mode,2)
   const [p,q]=race.players
   close(race.gap(p),0)
   p.s=track.len+45;q.s=track.len-25
   close(race.gap(p),70);close(race.gap(q),-70)
   p.s+=track.len-100
   close(race.gap(p),track.len-30)
   q.s=2*track.len-10
   p.finish=98;p.s=2*track.len+250
   close(race.gap(q),-21);close(race.gap(p),21)
   q.finish=99;close(race.gap(p),0)
 }
 const hairpins=track.turns.filter(t=>Math.abs(t.angle)>3.12)
 for(const charge of [.53,1]){
   const {race,p}=trial(track,{v:55,tank:charge})
   race.hit(p,'wall',.61)
   close(p.tank,Math.floor(charge*2)/2)
 }
 assert.equal(hairpins.length,[6,2,4,4,8][id])
 assert.equal(track.level,[2,0,1,1,2][id])
 assert.equal(track.cuts.length,track.level===2?4:2)
 assert.equal(track.ramps.length,[5,3,4,5,6][id])
 for(const h of hairpins){
   assert.equal(track.nextTurn(h.s-45),h)
   assert.equal(Math.sign(track.bend(h.s+20)),h.side)
 }
 // A short tap and a sustained press both cost exactly one full segment.
 {
   const {race,p}=trial(track,{tank:1,x:4})
   drive(race,{boostTap:true})
   assert.equal(p.used,1);close(p.tank,.5);close(p.burst,BURST)
   drive(race,{boost:true},120)
   assert.equal(p.used,2);close(p.tank,0);close(p.burst,2*BURST-1)
   drive(race,{boost:true},120)
   assert.equal(p.used,2)
 }
 {
   const {race,p}=trial(track,{tank:1,x:4})
   drive(race,{boost:true},260)
   assert.equal(p.used,1);assert.ok(!p.boosting&&p.tank>.5)
   drive(race);drive(race,{boost:true})
   assert.equal(p.used,2)
   drive(race);drive(race,{boost:true})
   assert.equal(p.used,2)
 }
 {
   const {race,p}=trial(track,{s:hairpins[0].s-7,x:0,v:48,tank:0})
   const turn=hairpins[0].side
   drive(race,{brake:true,turn})
   drive(race,{turn},48)
   assert.ok(p.drift&&p.tank>.05)
   drive(race)
   assert.ok(!p.drift)
   const flat=trial(track,{s:0,x:0,v:48,tank:0})
   drive(flat.race,{brake:true,turn},48)
   assert.ok(!flat.p.drift&&flat.p.tank<p.tank/2)
 }
 for(const r of track.ramps){
   const {race,p,events}=trial(track,{s:r.s-34,x:0,v:64,tank:0})
   let peak=0
   while(p.s<r.s+108){
     drive(race,{acc:true});peak=Math.max(peak,p.y)
   }
   assert.deepEqual(events,['pickup','jump','pickup','land'])
   assert.ok(peak>2.55&&p.tank>.5&&p.y===0&&!p.air)
   const flat=trial(track,{s:r.s-1,x:4,v:64,tank:0})
   drive(flat.race,{acc:true},120)
   assert.equal(flat.p.jumps,0)
 }
 for(const c of track.cuts){
   assert.ok(c.span-c.length>40)
   for(const offset of [0,c.span]){
     const a=track.at(c.s+offset,c.lane),b=c.at(offset)
     close(a.x,b.x);close(a.z,b.z);close(delta(a.yaw-b.yaw,Math.PI*2),0)
   }
   const {race,p,events}=trial(track,{s:c.s-1,x:c.lane,v:63,tank:0})
   drive(race,{acc:true},4)
   assert.equal(p.cut,c)
   let distance=0
   while(p.cut&&race.time<7){
     drive(race,{acc:true,turn:clamp(c.k*p.v*p.v*.048/8.6+(c.lane-p.x)*.6-p.dx*.08,-1,1)})
     distance+=p.v*dt
   }
   assert.ok(!p.cut&&p.s>=c.end&&distance<c.span-38)
   assert.deepEqual(events,['cut','pickup'])
   assert.equal(p.cutCount,1)
   const main=trial(track,{s:c.s-1,x:0,v:63})
   drive(main.race,{acc:true},4);assert.equal(main.p.cut,null)
 }
 // A full lap renews only that rider's pickups.
 {
   const item=track.pickups.find(o=>!o.high&&!o.cut)
   const {race,p,q}=trial(track,{s:item.s,x:item.x,tank:0})
   drive(race,{},12);close(p.tank,.25+12*.031*dt)
   assert.equal(p.picked.size,1);assert.equal(q.picked.size,0)
   Object.assign(q,{x:item.x,s:item.s,tank:0});p.s+=12
   drive(race);close(q.tank,.25+.031*dt)
   Object.assign(p,{s:track.len+10.9,v:35});drive(race)
   assert.equal(p.lap,1);assert.equal(p.picked.size,0);assert.equal(q.picked.size,1)
 }
 console.log(track.name,track.cuts.length,'shortcuts,',track.ramps.length,'ramps,',track.pickups.length,'pickups,',hairpins.length,'hairpins. Nitro, drift and resets OK.')
}
