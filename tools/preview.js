import {Engine} from '../src/render'
import {Race} from '../src/race'
import {buildTrack} from '../src/track'
let e=new Engine(document.querySelector('canvas')),day=-1,race
window.show=async(s=0,mode=1,d=0,intro=0,lean=0,v=0,quality=1,cut=-1,y=0,hide=0,view=0)=>{
 await e.ready
 if(day!==d){race=new Race(buildTrack(d),mode,2);e.build(race);day=d}
 race.mode=mode
 e.view=view
 e.resize(innerWidth,innerHeight,mode,quality)
 for(let [i,p] of race.players.entries()){
   p.s=s+i*7;p.lean=lean;p.v=v;p.y=i?0:y
   p.cut=i?null:race.track.cuts[cut]
   p.x=p.cut?p.cut.lane:i?2:-2
   if(hide&&!p.cut)p.x=0
   e.bikes[i].lean.visible=!hide
   p.picked=hide?new Set(race.track.pickups.map(v=>v.id)):new Set()
   if(hide)p.s=s+135*i
 }
 e.draw(4.7,1,intro)
 console.log(JSON.stringify(e.renderer.info.render))
}
window.perf=async(mode,quality)=>{
 await show(0,mode,day,0,0,40,quality)
 let frames=0,start=performance.now()
 while(performance.now()-start<2500){
   await new Promise(requestAnimationFrame);frames++
   race.players.forEach(p=>p.s+=.63)
   e.draw(frames*.02,.016)
 }
 console.log(frames/2.5+' fps')
}
