import {fleet,colors} from './fleet.js'

import {clamp,delta,damp,rng,mod} from './track.js'
export const BURST=2.05
const state=i=>({id:i,s:0,x:i?2:-2,v:0,dx:0,steer:0,lean:0,brake:false,boosting:false,tank:.5,
 safe:0,hit:0,lap:0,lapAt:0,times:[],finish:0,draft:false,bonus:0,peak:0,k:0,acc:0,recent:0,
 held:false,burst:0,drift:false,slide:0,brakeTime:0,cut:null,cutCount:0,
 y:0,vy:0,pitch:0,air:false,landing:0,jumps:0,picked:new Set(),pickup:0,filled:false,used:0})
export const rampHeight=(r,d)=>r.h*(.36*d/r.length+.64*(d/r.length)**2)
const charge=(p,n)=>p.tank=clamp(p.tank+n,0,p.spec.slots/2)
const limit=(p,cut=p.cut)=>cut?cut.wide-.32:8.23
function near(p,c,len){return delta(c.s-p.s,len)}
export class Race{
 constructor(track,mode,laps,events=()=>{},difficulty=1,garage=[]){
   this.track=track;this.mode=mode;this.laps=laps;this.events=events
   this.difficulty=difficulty
   this.players=[state(0),state(1)]
   this.players.forEach((p,i)=>{
     const pick=i>=mode?null:garage[i]
     p.spec=fleet[pick?.model]||fleet[0]
     p.paint=colors[pick?.color]||colors[i]
     if(p.spec.slots===3)p.tank=1
   })
   this.cars=[]
   this.time=0;this.final=0;this.winner=null;this.contact=0
   let random=rng(404),count=Math.round(track.len/(track.hard?142:190))
   for(let i=0;i<count;i++){
     let lane=(Math.floor(random()*4)-1.5)*4
     this.cars.push({id:i,s:192+i*(track.len-310)/count+random()*40,x:lane,lane,v:15+random()*13,passed:[0,0]})
   }
 }
 // The previous expert policy remains the entry level.
 rookie(p){
   const {len,bend}=this.track
   if(p.cut){
     const turn=clamp((p.cut.lane-p.x)*.59-p.dx*.09+p.cut.k*p.v*p.v*.048/8.6,-1,1)
     return {turn,acc:p.v<72,brake:p.v>78,boost:false}
   }
   let curvature=0
   for(let i=0;i<=6;i++)curvature=Math.max(curvature,Math.abs(bend(p.s+7+i*15,16)))
   let behind=clamp((this.players[0].s-p.s)*.047,-8,7)
   let goal=83-Math.min(28,curvature*970)+behind
   let ideal=1.72*Math.cos(p.s*.007)-bend(p.s+27,20)*144
   let best=1e6,lane=0
   for(let x=-6;x<=6;x+=2){
     let cost=Math.abs(ideal-x)+Math.abs(p.x-x)*.78
     for(let o of [...this.cars,this.players[0]]){
       let d=near(p,o,len)
       if(d>-4&&d<87&&Math.abs(o.x-x)<2.1)cost+=40-d*.24
     }
     if(cost<best){lane=x;best=cost}
   }
   let turn=clamp((lane-p.x)*.46-p.dx*.092+bend(p.s)*p.v*p.v*.007,-1,1)
   return {turn,acc:p.v<goal+.45,brake:p.v>goal+5,boost:p.v>49&&curvature<.0064&&p.tank>=.5&&!p.boosting&&p.s>100&&behind>-4}
 }
 bot(p){
   if(!this.difficulty)return this.rookie(p)
   const {len,bend,turns,cuts,pickups,ramps}=this.track,pro=this.difficulty===2
   const bendGrip=this.track.grip
   const s=mod(p.s,len),v=p.v,look=pro?170:146
   const entering=cuts.find(c=>c.s>=s&&c.s-s<look)
   const inside=p.cut
   const shortcut=inside||entering
   let throttle=pro?88:80,ideal=0,drift=false,clear=500
   let k=bend(s+v*.085,10)
   if(inside){
     ideal=inside.lane;k=inside.k
   }else{
     for(let turn of turns){
       let d=turn.s-s
       if(d>190)break
       if(turn.end<s)continue
       if(shortcut&&turn.s>=shortcut.s&&turn.s<shortcut.end)continue
       const target=Math.min(88,Math.sqrt((pro?16.1:12.7)*turn.r/bendGrip))
       if(target<78)clear=Math.min(clear,d)
       // Work back from the apex speed to a braking point using v² = v0² + 2ad.
       throttle=Math.min(throttle,Math.sqrt(target*target+2*(pro?28:24)*Math.max(0,d-(pro?4:14))))
       if(d<Math.max(29,v*.59)&&turn.end-s>5){
          ideal=turn.side*(pro?5.2:3.2)
          if(d<9&&v>target*.83&&turn.r<70)drift=true
          break
       }
     }
     let item=pickups.find(o=>!o.cut&&!o.high&&o.s-s>0&&o.s-s<64)
     if(item&&p.tank<.93&&clear>54)ideal=item.x
     if(ramps.some(r=>r.s-s> -14&&r.s-s<64))ideal=0
     if(entering&&entering.s-s<95)ideal=entering.lane
     let best=Infinity,target=ideal
     const rivals=this.cars.filter(o=>{let d=near(p,o,len);return d> -4&&d<95})
     if(!this.players[0].cut)rivals.push(this.players[0])
     for(let x of [ideal,0,-4,4,-7,7,-2,2]){
       let cost=Math.abs(x-ideal)+Math.abs(x-p.x)*(pro?.17:.28)
       for(let o of rivals){
         const d=near(p,o,len),relative=Math.max(9,v-o.v)
         if(d< -3.8||d>Math.max(24,relative*1.31))continue
         if(Math.abs(o.x-x)<(o.lane?1.78:1.1))cost+=31-d*.19
         // Lock onto the clear side before meeting a car. A free target lane
         // can still require crossing its path with too little time to spare.
         if(o.lane&&d<relative*(pro?.62:.51)+5){
           const line=p.x+p.dx*.155-o.x,dir=Math.sign(line)||Math.sign(-o.x)
           if((x-o.x)*dir<1.65)cost+=55-d*.37
         }
       }
       if(cost<best){target=x;best=cost}
     }
     ideal=target
   }
   const correction=(ideal-p.x)*(inside?.68:pro?.54:.43)-p.dx*.085
   const pull=k*v*v*(inside?.048:bendGrip)*(drift?.72:1)
   const turn=clamp(correction+pull/(inside?8.6:13.9),-1,1)
   const boost=!p.held&&p.tank>=.5&&p.burst<.01&&v>(pro?1:27)&&
     (inside?inside.end-s>105:clear>(pro?110:150))&&throttle>77
   return {turn,acc:v<throttle+1,brake:v>throttle+2.1,boost,drift}
 }
 hit(p,type,amount){
   if(p.safe>0)return
   p.safe=type==='wall'?.44:.85;p.hit=.42
   p.v=Math.max(2,p.v*amount)
   // Impact only takes progress from an incomplete segment.
   p.tank=Math.max(Math.floor(p.tank*2)*.5,p.tank-.081)
   p.burst=0;p.boosting=false;p.drift=false
   this.events('hit',p)
 }
 traffic(dt){
   const {len,ramps}=this.track
   for(let car of this.cars){
     let gap=len
     for(let other of this.cars)if(other!==car&&other.lane===car.lane)gap=Math.min(gap,mod(other.s-car.s,len))
     car.s+=dt*Math.min(car.v,Math.max(0,(gap-5.7)*2.9))
     let shift=0
     for(let r of ramps)shift=Math.max(shift,clamp((41-Math.abs(delta(car.s-r.s-7,len)))/25,0,1))
     car.x=car.lane+Math.sign(car.lane)*shift*(Math.abs(car.lane)===2?1.59:.43)
   }
 }
 jump(p,dt,before){
   let {len,ramps}=this.track
   if(p.air){
     p.vy-=24*dt;p.y+=p.vy*dt
     p.pitch=damp(p.pitch,clamp(p.vy*.024,-.22,.24),10,dt)
     if(p.y<=0){
       p.y=0;p.vy=0;p.air=false;p.landing=.28
       this.events('land',p)
     }
   }else{
     p.pitch=damp(p.pitch,0,14,dt)
     if(p.cut)return
     for(let r of ramps){
       let d=delta(p.s-r.s,len),was=d-(p.s-before)
       if(d<0||was>r.length)continue
       let aligned=Math.abs(p.x)<r.w
       if(aligned&&d<r.length){
         p.y=rampHeight(r,d);p.pitch=.037+.126*d/r.length
       }else if(p.y>0){
         p.air=true;p.vy=clamp(p.v*.136,1.4,10)*(aligned?1:.45)
         p.jumps++;this.events('jump',p)
       }
     }
   }
 }
 collect(p){
   const {pickups,len}=this.track
   for(let item of pickups){
     if(p.picked.has(item.id)||item.cut!==p.cut)continue
     const d=near(p,item,len)
     if(d>1.05||d< -1.05||Math.abs(item.x-p.x)>1.38)continue
     if(item.high&&(!p.air||p.y<1.28))continue
     p.picked.add(item.id)
     charge(p,.25);p.filled=p.tank===p.spec.slots/2;p.pickup=.88;this.events('pickup',p)
   }
 }
 tick(dt,input){
   const {len,bend,cuts,hard,grip}=this.track
   this.time+=dt;this.contact-=dt
   this.traffic(dt)
   for(let p of this.players){
     let other=this.players[1-p.id]
     let robot=this.mode===1&&p.id===1,pro=robot&&this.difficulty===2
     let command=robot?this.bot(p):input[p.id]
     let {turn,acc,brake,boost}=command
     for(let key of ['safe','hit','bonus','landing','pickup','brakeTime'])p[key]=Math.max(0,p[key]-dt)
     if(p.finish){p.v=damp(p.v,23,1.55,dt);p.s+=p.v*dt;p.lean=damp(p.lean,0,5,dt);p.boosting=false;p.drift=false;continue}
     let d=near(p,other,len)
     p.draft=!other.finish&&other.cut===p.cut&&d>2.5&&d<28&&Math.abs(p.x-other.x)<1.54&&p.v>24
     p.brake=brake&&p.v>1&&!p.air
     p.burst=Math.max(0,p.burst-dt)
     if((command.boostTap||boost&&!p.held)&&p.tank>=.5&&!p.brake){
       charge(p,-.5);p.burst+=BURST;p.used++;this.events('boost',p)
     }
     p.held=!!boost;p.boosting=p.burst>0
     p.k=p.cut?p.cut.k:bend(p.s,10)
     const wasDrifting=p.drift
     if(p.brake)p.brakeTime=.23
     let into=turn*Math.sign(p.k)>.24
     p.drift=!p.air&&!p.cut&&p.v>14&&p.safe<=0&&Math.abs(p.k)>.008&&into&&
       (robot?!!command.drift:p.brakeTime>0||wasDrifting)
     if(p.drift){
       let gained=dt*(.116+Math.min(.115,Math.abs(p.k)*p.v*.082))
       charge(p,gained)
     }
     p.slide=damp(p.slide,p.drift?Math.sign(p.k):0,9,dt)
     charge(p,dt*((p.boosting?0:.031)+(p.draft?.123:0)+(p.brake?.022:0)))
     const {top,handling,force:base}=p.spec
     let drag=(base/15.7)*.00237*(81/top)**2*p.v*p.v
     let force=pro?19.1:robot&&this.difficulty===1?16.65:base
     let a=(acc||p.boosting?force:-2)-drag+(p.boosting?(p.spec.slots===3?16:13.6):0)+(p.draft?1.24:0)
     if(p.brake)a=-25-drag*.62
     if(p.v>(pro?88:top)&&!p.boosting)a-=10
     if(p.air)a=Math.max(-1.2,a*.4)
     p.acc=a;p.v=clamp(p.v+a*dt,0,top+16);p.peak=Math.max(p.peak,p.v)
     p.steer=damp(p.steer,turn,(turn?8.7:12)*handling,dt)
     let steerForce=p.steer*handling*Math.min(p.cut?8.6:13.9,1+p.v*.59)
     const load=p.cut?.048:grip
     let pull=clamp(p.k*p.v*p.v*load*(p.drift?.72:1),-32,32)
     p.dx=damp(p.dx,(steerForce-pull)*Math.min(1,p.v*.16),p.air?1.5:6.32,dt)
     p.x+=p.dx*dt
     let lean=clamp(p.steer*.64*Math.min(1,p.v*.043)+p.k*p.v*.38+p.slide*.18,-1.011,1.011)
     p.lean=damp(p.lean,lean,7.35,dt)
     let middle=p.cut?.lane||0,width=limit(p)
     if(Math.abs(p.x-middle)>width){
       let sign=Math.sign(p.x-middle)
       p.x=middle+sign*(width-.055)
       if(p.v>6)this.hit(p,'wall',p.cut?.59:hard?.61:.72)
       p.dx=-sign*(3+.18*Math.abs(p.dx))
     }
     let before=p.s
     let ratio=p.cut?p.cut.span/p.cut.length:1
     p.s+=p.v*dt*ratio/clamp(1-p.k*(p.x-middle),.804,1.21)
     if(p.cut){
       if(delta(p.s-p.cut.end,len)>=0){p.cut=null;p.x=clamp(p.x,-8.1,8.1)}
     }else for(let cut of cuts){
       let approach=delta(cut.s-before,len)
       if(approach>=0&&approach<p.s-before&&Math.abs(p.x-cut.lane)<=cut.wide-.27){
         p.cut=cut;p.cutCount++;this.events('cut',p);break
       }
     }
     this.jump(p,dt,before);this.collect(p)
     if(!p.cut&&p.y<1.53)for(let c of this.cars){
       let dist=near(p,c,len),diff=p.x-c.x
       if(Math.abs(dist)<2.89&&Math.abs(diff)<1.31){
         if(p.safe<=0&&dist>=-1)this.hit(p,'car',.56)
         let dir=Math.sign(diff)||Math.sign(-c.x)||1
         p.x=c.x+dir*1.34;p.dx=dir*3.5
       }else if(dist<0&&dist>-1.8&&p.v>c.v+3&&Math.abs(diff)<2.26&&p.safe<=0&&this.time-c.passed[p.id]>3){
         c.passed[p.id]=this.time;p.bonus=1.25;charge(p,.18);this.events('pass',p)
       }
     }
     let finishLine=this.lineAt(p.lap+1)
     if(p.s>=finishLine){
       let crossing=this.time-dt*(p.s-finishLine)/Math.max(.0001,p.s-before)
       p.times.push(crossing-p.lapAt);p.lapAt=crossing;p.lap++;p.picked.clear()
       if(p.lap===this.laps){
         p.finish=crossing;p.boosting=false;this.events('finish',p)
       }else {p.recent=this.time+2.3;this.events('lap',p)}
     }
   }
   let [p,q]=this.players
   if(!p.finish&&!q.finish&&p.cut===q.cut&&Math.abs(p.y-q.y)<1.36&&Math.abs(near(p,q,len))<1.85&&Math.abs(p.x-q.x)<.91){
     let dir=p.x>q.x?1:-1,center=p.cut?.lane||0,w=limit(p)-.5,mid=clamp((p.x+q.x)/2,center-w,center+w)
     p.x=mid+dir*.466;q.x=mid-dir*.466
     if(this.contact<0){p.dx=dir*4;q.dx=-dir*4;this.contact=.42;this.events('touch',p)}
   }
   if(p.finish||q.finish){
     this.winner=p.finish&&(!q.finish||p.finish<=q.finish)?p:q
     if(this.mode===1?p.finish:p.finish&&q.finish)this.final+=dt
   }
 }
 lineAt(lap){return lap*this.track.len+11}
 // Race progress is continuous across laps and maps cuts to their main-road
 // span. Ignore the winner's run-out while the second rider is still racing.
 gap(p){
   const other=this.players[1-p.id],line=this.lineAt(this.laps)
   return (p.finish?line:p.s)-(other.finish?line:other.s)
 }
 rank(p){
   return this.winner?(this.winner===p?1:2):p.s>=this.players[1-p.id].s?1:2
 }
}
export function gear(p){
 const k=p.v*3.6,l=[0,78,132,178,221,263,355],g=l.findIndex(n=>n>k)
 return {gear:g,rpm:g===1?.16+.84*k/78:.624+.376*(k-l[g-1])/(l[g]-l[g-1])}
}
