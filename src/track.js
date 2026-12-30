export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), mix=(a,b,f)=>a+(b-a)*f
export const damp=(a,b,k,dt)=>mix(a,b,1-Math.exp(-k*dt))
export const mod=(x,m)=>((x%m)+m)%m, TAU=Math.PI*2
export const delta=(x,l)=>mod(x+l*.5,l)-l*.5
export const rng=seed=>()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)

export const levels=['简单','进阶','困难']
// Control points in metres [east, north, fillet radius, extra setback for a bypass].
// Each rounded corner has exact entry/exit tangents, even in a 180-degree switchback.
export const routes=[
 {name:'霓港环线',night:true,en:'NEON HARBOR',level:2,weather:'大雨',temp:13,clock:'23:46',
  areas:['中央通','金融街','海峡大桥','东岸码头','湾岸隧道','星野町','中央通'],
  points:[[0,0],[0,355,46,100],[375,355,32],[375,421,32],[60,421,36],[60,495,36],
    [427,495,43],[492,560,46],[572,560,38],[637,625,47],[1080,625,43,100],
    [1080,325,36],[768,325,27],[768,381,27],[940,381,30],[940,443,30],
    [678,443,45],[678,235,49,77],[1070,235,38],[1070,125,35],[964,58,35],[964,-55,42],
    [1060,-123,37],[1060,-221,37],[737,-221,31],[737,-157,31],[907,-157,33],
    [907,-89,33],[604,-89,36],[535,-178,47],[457,-178,32],[390,-70,46],[245,-70,38],
    [245,-315,40],[0,-315,42,108]],
  zones:[3,9,10,18,23,33],ramps:[[0,66],[5,80],[9,85],[17,157],[32,34]]},
 {name:'落日海岸',en:'COSTA SOL',level:0,weather:'晴朗',temp:26,clock:'18:27',
  areas:['棕榈大道','落日湾','日曜跨海桥','远洋港','西岬路','滨海大道','棕榈大道'],
  points:[[0,0],[0,170,92],[-155,336,112],[-155,553,81,75],[185,553,129],
    [331,497,147],[527,118,117],[753,-52,108],[753,-324,92,88],
    [473,-324,55],[473,-212,55],[626,-212,50],[626,-107,50],[295,-107,84],
    [193,-351,82],[0,-351,97]],
  zones:[2,5,6,8,13,15],ramps:[[3,126],[5,125],[15,108]]},
 {name:'雪岭天路',en:'ALPINE PASS',level:1,weather:'初雪',temp:-3,clock:'09:18',
  areas:['松溪营地','云杉林道','白石飞桥','冰川垭口','北坡回头弯','鹿谷驿站','松溪营地'],
  points:[[0,0],[0,304,68,79],[345,304,49],[345,404,49],[63,404,50],[63,506,50],
    [339,506,72],[477,648,88],[710,648,69],[824,534,62],[824,168,46],[918,168,46],
    [918,440,44],[1008,440,44],[1008,90,81],[866,-52,64],[866,-312,74,82],
    [545,-312,65],[431,-198,66],[275,-198,59],[174,-299,54],[0,-299,65]],
  zones:[1,5,7,9,14,20],ramps:[[0,98],[5,78],[9,131],[16,108]]},
 {name:'京华回梦',en:'BEIJING REVERIE',level:1,weather:'金秋',temp:16,clock:'16:35',edition:'北京限定',
  areas:['清华园 · 二校门','学院路','奥林匹克公园','国贸桥','天坛南路','什刹海','清华园 · 二校门'],
  points:[[0,0],[0,362,85],[224,362,52],[224,561,74,72],[787,561,105],
    [981,367,68],[981,140,61],[857,140,61],[857,296,50],[745,296,50],
    [745,-141,72,91],[1056,-141,57],[1056,-361,74],[669,-361,89],[533,-497,92],
    [252,-497,52],[252,-391,52],[434,-391,47],[434,-292,47],[0,-292,87]],
  zones:[1,3,4,10,14,19],ramps:[[1,28],[3,313],[9,144],[12,110],[18,142]]},
 {name:'魔都夜航',en:'SHANGHAI NOCTURNE',level:2,weather:'雨后',temp:19,clock:'20:18',edition:'上海限定',night:true,
  areas:['浦江飞渡','陆家嘴','世纪大道','杨浦大桥','外滩钟楼','豫园灯市','南京东路','浦江飞渡'],
  points:[[0,0],[0,442,48,96],[398,442,31],[398,506,31],[116,506,30],[116,568,30],
    [420,568,45],[509,657,38],[660,657,36],[660,732,36],[365,732,32],[365,798,32],
    [879,798,48,94],[879,575,34],[781,477,53],[781,387,42],[707,313,48],
    [707,-4,47,83],[224,-4,32],[224,-71,32],[512,-71,37],[512,-148,37],[332,-148,36],
    [252,-228,52],[252,-440,42,82],[-131,-440,31],[-131,-375,31],[69,-375,28],
    [69,-317,28],[-213,-317,44],[-276,-254,39],[-276,-135,35],[-209,-68,36],[0,-68,36]],
  zones:[1,6,16,17,21,24,33],ramps:[[0,149],[5,71],[11,113],[17,161],[24,155],[28,70]]}
]
const straight=(p,s,x=0,y=0)=>({x:p.x-s*p.sn+x*p.c,y,z:p.z-s*p.c-x*p.sn,yaw:p.yaw,sn:p.sn,c:p.c})
function arc(start,s,k,x=0,y=0){
 const yaw=start.yaw-k*s,c=Math.cos(yaw),sn=Math.sin(yaw)
 return {x:start.x+(start.c-c)/k+x*c,y,z:start.z+(sn-start.sn)/k-x*sn,c,sn,yaw}
}
export function buildTrack(id){
 const route=routes[id],points=route.points.map(([x,n,r,extra])=>({x,z:-n,r,extra}))
 const heading=(a,b)=>Math.atan2(a.x-b.x,a.z-b.z)
 const frame=(p,yaw)=>({...p,y:0,yaw,c:Math.cos(yaw),sn:Math.sin(yaw)})
 const segments=[],marks=[],turns=[],cuts=[]
 let len=0,last=frame(points[0],0)
 for(let i=1;i<=points.length;i++){
   const p=points[i%points.length],next=points[(i+1)%points.length],theta=heading(p,next)
   const angle=delta(last.yaw-theta,TAU),side=Math.sign(angle),set=(p.r||0)*Math.tan(Math.abs(angle)/2)
   const entry=straight(frame(p,last.yaw),-set),gap=Math.hypot(entry.x-last.x,entry.z-last.z)
   if((entry.x-last.x)*last.sn+(entry.z-last.z)*last.c>.001)throw Error('Overlapping bends at '+i)
   segments.push({s:len,origin:last,k:0})
   len+=gap
   if(i===points.length)break
   const length=p.r*Math.abs(angle),k=side/p.r
   const bend={s:len,end:len+length,angle,side,r:p.r,k,origin:entry}
   segments.push(bend);marks[i]=bend
   if(p.extra){
     const span=p.extra*2+length,start=len-p.extra,radius=p.r+p.extra
     if(Math.abs(Math.abs(angle)-Math.PI/2)>.001||gap<p.extra)throw Error('Invalid bypass '+i)
     const origin=straight(entry,-p.extra),lane=side*6.45
     const cut={s:start,end:start+span,side,span,lane,r:radius,wide:route.level===2?2.18:2.39,
       length:(radius-6.45)*Math.abs(angle),k:side/(radius-6.45)}
     cut.at=(offset,x=lane,y=0)=>arc(origin,offset/span*radius*Math.abs(angle),side/radius,x,y)
     cuts.push(cut)
   }
   let prev=turns.at(-1)
   if(prev&&prev.side===side&&len-prev.end<13){
     prev.end=bend.end;prev.angle+=angle;prev.r=Math.min(prev.r,p.r)
   }else turns.push({...bend})
   len+=length
   last=straight(frame(p,theta),set)
 }
 marks[0]={s:0,end:0}
 const ramps=route.ramps.map(([i,offset])=>({s:marks[i].end+offset,length:14,w:2.22,h:1.42}))
 const zones=route.zones.map((i,j)=>j===2?marks[i].s-(id?20:112):marks[i].end)
 const area=s=>{let d=mod(s,len);return zones.filter(z=>d>=z).length}
 const hard=route.level===2
 const grip=hard?.125:.093
 const tunnel=s=>id===0&&area(s)===4
 const towers=[.2,.77].map(t=>mix(zones[1],zones[2],t))
 const elevation=s=>id===2?75-69*Math.cos(TAU*s/len)+6*Math.sin(TAU*4*s/len)**2:0
 if(id===2)for(const cut of cuts){
   const flat=cut.at
   cut.at=(d,x=cut.lane,y=0)=>flat(d,x,y+elevation(cut.s+d))
 }
 const lookup=new Uint16Array(Math.ceil(len)+1)
 for(let i=0,j=0;i<lookup.length;i++){
   while(segments[j+1]?.s<=i)j++
   lookup[i]=j
 }
 function at(s,x=0,y=0){
   let d=mod(s,len),j=lookup[Math.floor(d)]
   if(segments[j+1]?.s<=d)j++
   if(id===2)y+=elevation(d)
   let seg=segments[j]
   return seg.k?arc(seg.origin,d-seg.s,seg.k,x,y):straight(seg.origin,d-seg.s,x,y)
 }
 const bend=(s,r=9)=>delta(at(s-r).yaw-at(s+r).yaw,TAU)/(2*r)
 function onLine(s,x,y,cut){
   if(!cut)return at(s,x,y)
   const d=delta(s-cut.s,len)
   return d>=0&&d<=cut.span?cut.at(d,x,y):at(s,x,y)
 }
 const pts=Array.from({length:Math.ceil(len)},(_,i)=>at(i))
 const pickups=[]
 function bottle(s,x,cut=null,high=false){
   pickups.push({s:mod(s,len),x,cut,id:pickups.length,high})
 }
 for(let r of ramps){
   bottle(r.s+31,0,null,true)
   bottle(r.s-26,0)
 }
 for(let c of cuts)bottle(c.s+c.span*.54,c.lane,c)
 for(let t of turns){
   if(t.r>60||Math.abs(t.angle)<1.3)continue
   const s=t.end+17
   if(!cuts.some(c=>s>c.s-32&&s<c.end+25)&&!ramps.some(r=>Math.abs(delta(r.s-s,len))<80))bottle(s,4*t.side)
 }
 for(let s=240;s<len;s+=325){
   if(!pickups.some(p=>Math.abs(delta(p.s-s,len))<101)&&!cuts.some(c=>s>c.s-32&&s<c.end+25))bottle(s,Math.cos(s)>0?2:-2)
 }
 const rampAt=s=>ramps.find(r=>{let d=delta(s-r.s,len);return d>=0&&d<=r.length})
 const nextTurn=(s,cut)=>{
   const pos=mod(s,len)
   for(let turn of turns){
     if(turn.s+30<pos||cut&&turn.s<cut.end||Math.abs(turn.angle)<.63)continue
     if(turn.r<=100)return turn
   }
   return null
 }
 function minimap(w,h,pad=7){
  let xs=pts.map(p=>p.x),zs=pts.map(p=>p.z), x0=Math.min(...xs),z0=Math.min(...zs),mx=Math.max(...xs)-x0,mz=Math.max(...zs)-z0
  let sc=Math.min((w-pad*2)/mx,(h-pad*2)/mz)
  const point=(s,cut=null)=>{let p=onLine(s,cut?.lane||0,0,cut);return [(w-mx*sc)/2+(p.x-x0)*sc,(h-mz*sc)/2+(p.z-z0)*sc]}
  let line='M'
  for(let i=0;i<510;i++)line+=point(len*i/510).map(z=>z.toFixed(2)).join(',')+' '
  let branches=cuts.map(c=>'M'+Array.from({length:18},(_,i)=>point(c.s+c.span*i/17,c).join(',')).join(' ')).join(' ')
  return {point,line:line+'Z',branches}
 }

 return {...route,id,len,hard,grip,tunnel,elevation,slope:s=>id===2?Math.atan((elevation(s+1)-elevation(s-1))/2):0,at,bend,area,minimap,pts,turns,ramps,cuts,pickups,onLine,zones,towers,rampAt,nextTurn}
}
