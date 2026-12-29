import * as T from 'three'
import {Batch,off,rgb} from './mesh'
import {delta,TAU} from './track'
import {rampHeight} from './race'
import {canvasTex} from './textures'

const mint=rgb(0x16ffd3,2.28),orange=rgb(0xff6b12,2.5),white=rgb(0xe7ffff,2.5)
export const fork=(t,s,side,extra=0)=>t.cuts.some(c=>c.side===side&&s>=c.s-extra&&s<c.end+extra)
export function curveBarrier(b,g,track,s,t,side){
 const {at}=track
 const k=track.bend(s+7,19)
 if(k*side>-.008)return
 const sharp=Math.abs(k)>.017,h=sharp?1.81:1.32
 const rail=(x,y)=>[at(s,side*x,y),at(t,side*x,y)]
 for(let [low,high,col] of [[.17,.32,orange],[.45,h+.46,0x111825],[h+.46,h+.53,sharp?orange:white]]){
   b.quad(...rail(8.73,low),...rail(8.73,high).reverse(),col)
 }
 let [a,z]=rail(8.67,.52),[u,w]=rail(8.67,h+.38)
 if(side===1)b.quad(z,a,u,w,[2.1,1.6,.9],39)
 else b.quad(a,z,w,u,[2.1,1.6,.9],38)
 b.box(at(s,side*8.74,h*.5+.22),.13,h+.52,.11,0x303745)
 if(sharp){
   const q=at(s,side*8.68,h+.54)
   b.box(q,.17,.14,.4,orange)
   g.flare(q,rgb(orange,.28),1.8,.71)
 }
}
function sign(scene,p,text,col,width=5.3){
 const map=canvasTex(768,156,(ctx,w,h)=>{
   ctx.fillStyle='#08101d';ctx.fillRect(0,0,w,h)
   ctx.fillStyle=col;ctx.fillRect(0,0,w,10);ctx.fillRect(0,h-10,w,10)
   ctx.font='italic 900 93px Microsoft YaHei, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.fillText(text,w/2,h/2+4,w-45)
 })
 const m=new T.Mesh(new T.PlaneGeometry(width,width*.204),new T.MeshBasicMaterial({map,color:new T.Color(1.68,1.68,1.68)}))
 m.rotation.y=p.yaw;m.position.set(p.x,p.y,p.z)
 scene.add(m)
}
export function buildFeatures(scene,b,g,track){
 const {at}=track
 for(let cut of track.cuts){
   const {s,side,lane,wide,span}=cut
   let gate=at(s,lane,4.25)
   b.box(off(gate,0,0,-.18),wide*2+.4,1.12,.34,0x151d27)
   sign(scene,offYaw(gate),'近道  /  CUT  '+(side>0?'↗':'↖'),'#44ffce',wide*2+.32)
   for(let z of [s-27,s-18,s-9,s]){
     let p=at(z,lane,.033)
     for(let side of [-1,1])b.beam(off(p,side*1.33,0,1.2),off(p,0,0,-1),.117,mint,5)
   }
   for(let j=0;j<2;j++){
     let x=lane+(j?1:-1)*wide
     let post=at(s,x,3.25)
     b.box(post,.16,3.06,.2,0x0a2227)
     b.box(off(post,0,0,.12),.108,3.02,.045,mint)
     g.flare(off(post,0,0,.3),rgb(mint,.33),1.6,4.3)
   }
   for(let i=0,n=Math.ceil(span/2.2);i<n;i++){
     let a=i*span/n,z=(i+1)*span/n
     for(let edge of [-1,1]){
       if(edge!==side&&(a<40||z>span-40))continue
       const x=lane+wide*edge
       function rail(y){return [cut.at(a,x,y),cut.at(z,x,y)]}
       for(let [low,high,col] of [[-.83,.41,0x192735],[.41,.57,0x8aa8ad],[.57,.92,0x192735],[.92,1.02,mint]]){
         b.quad(...rail(low),...rail(high).reverse(),col)
       }
       if(i%3===0)b.box(cut.at(a,x,.59),.13,1.29,.23,0x738b9d)
       if(i%6===0){
         const q=cut.at(a,x,1.28)
         b.box(q,.16,.41,.18,mint);g.flare(q,rgb(mint,.39),2.4)
       }
     }
     if(a>32&&z<span-32){
       const wall=(d,y)=>at(s+d,side*8.8,y)
       b.quad(wall(a,0),wall(z,0),wall(z,.83),wall(a,.83),0x303b47)
       b.quad(wall(a,.83),wall(z,.83),wall(z,.95),wall(a,.95),mint)
     }
     if(a>45&&z<span-45&&i%11===0){
       b.box(cut.at(a,lane,-1.91),1.87,3.62,1.9,0x344857)
       b.box(cut.at(a,lane,-.75),wide*2+.26,.43,2.11,0x49616a)
       for(let edge of [-1,1]){
         let p=cut.at(a,lane+edge*(wide+.15),2.41)
         b.box(p,.33,5.32,.46,0x293c48)
         b.box(off(p,-edge*.18,1,.21),.08,2.6,.06,mint)
       }
       b.box(cut.at(a,lane,5),wide*2+.64,.37,.48,0x303444)
       b.box(cut.at(a,lane,4.8),wide*2,.07,.33,white)
     }
   }
 }
 for(let r of track.ramps){
   const {w,s,length}=r
   const p=(d,x,y=0)=>at(s+d,x,rampHeight(r,d)+.028+y)
   for(let j=0;j<28;j++){
     const d=j*.5,t=d+.5
     b.quad(p(d,-w),p(d,w),p(t,w),p(t,-w),j%2?0x344154:0x273247)
     for(let k of [-1,1]){
       let x=w*k
       b.quad(p(d,x),p(t,x),at(s+t,x),at(s+d,x),j%4<2?0x101722:0xfa6c14)
       b.quad(p(d,x,.025),p(t,x,.025),p(t,x-k*.24,.025),p(d,x-k*.24,.025),orange)
       if(j%7===0)g.flare(p(d,x,.08),rgb(orange,.39),1.13)
     }
   }
   b.quad(p(length,-w),p(length,w),at(s+length,w),at(s+length,-w),0x19222c)
   for(let i=0;i<4;i++)for(let side of [-1,1]){
     const a=1.1+i*3.2,x=side*(w-.41)
     b.quad(p(a,x,.045),p(a+1.52,0,.045),p(a+2.5,0,.045),p(a+.98,x,.045),i===3?white:orange)
   }
   for(let side of [-1,1]){
     let p=at(s+length,w*side,1.79);b.box(p,.15,.89,.15,orange)
     g.flare(p,orange,2.53)
   }
 }
}
function offYaw(p){return {...off(p,0,0,.026),yaw:p.yaw}}

// Each rider sees the bottles they can still collect this lap.
export function nitroModels(scene,track){
 const material=(hex,intensity=1)=>new T.MeshBasicMaterial({color:new T.Color(hex).multiplyScalar(intensity)})
 const shell=new T.MeshStandardMaterial({color:0x0095d8,metalness:.78,roughness:.16})
 const cap=new T.MeshStandardMaterial({color:0x999fbe,metalness:.91,roughness:.24})
 const led=material(0x17cdff,3.35)
 const logo=canvasTex(256,256,c=>{
   c.fillStyle='#05243c';c.fillRect(0,0,256,256)
   c.lineWidth=16;c.strokeStyle='#3cecff';c.strokeRect(0,0,256,256)
   c.fillStyle='#fff';c.font='italic 900 86px Arial';c.textAlign='center';c.fillText('N₂O',128,152)
   c.fillStyle='#00e6ff';c.fillRect(36,182,184,14)
 })
 const badge=new T.MeshBasicMaterial({map:logo,color:new T.Color(2.1,2.1,2.1)})
 const glow=canvasTex(256,256,c=>{
   const f=c.createRadialGradient(128,128,2,128,128,126)
   f.addColorStop(0,'#72f6fffa');f.addColorStop(.23,'#09bdff89');f.addColorStop(1,'#058cff00')
   c.fillStyle=f;c.fillRect(0,0,256,256)
 })
 const halo=new T.SpriteMaterial({map:glow,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const template=new T.Group()
 const ring=new T.Mesh(new T.TorusGeometry(.807,.024,8,48),led)
 template.add(ring)
 const flare=new T.Sprite(halo);flare.scale.set(3.9,3.9,1);template.add(flare)
 const body=new T.Group()
 for(let [y,h,r,r2,m] of [[0,.78,.286,.286,shell],[.46,.14,.138,.28,cap],[.56,.115,.125,.125,led],[.65,.099,.16,.16,cap],[-.433,.089,.283,.28,cap],[.363,.064,.298,.298,led],[-.316,.068,.297,.297,led]]){
    const o=new T.Mesh(new T.CylinderGeometry(r,r2,h,24),m);o.position.y=y;body.add(o)
 }
 const label=new T.Mesh(new T.PlaneGeometry(.49,.47),badge)
 label.position.z=.296;body.add(label)
 template.add(body)
 const all=track.pickups.map(item=>{
   const obj=template.clone()
   let point=track.onLine(item.s,item.x,item.high?2.92:1.19,item.cut)
   obj.position.set(point.x,point.y,point.z);obj.rotation.y=point.yaw;scene.add(obj)
   const base=new T.Mesh(new T.RingGeometry(.73,.84,40),led)
   base.rotation.order="YXZ";base.rotation.y=point.yaw;base.rotation.x=-Math.PI/2+track.slope(item.s);base.position.set(point.x,track.elevation(item.s)+.051,point.z);scene.add(base)
   return {obj,item,base,point}
 })
 return (p,time)=>{
   for(let {obj,item,point,base} of all){
     let d=delta(item.s-p.s,track.len)
     obj.visible=base.visible=d>=-6&&d<164&&!p.picked.has(item.id)
     if(obj.visible){
       obj.position.y=point.y+Math.sin(time*3.7+item.id)*.105
       obj.children.at(-1).rotation.z=Math.sin(time*2.6+item.id)*.216
       obj.children[0].scale.setScalar(1+.07*Math.sin(time*5))
     }
   }
 }
}
