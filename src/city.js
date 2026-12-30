import {shanghai} from './shanghai'
import {beijing} from './beijing'
import {alpine} from './alpine'
import * as T from 'three'
import {rng,clamp,delta,TAU} from './track'
import {Batch,off,rot,rgb,v,townMaterials} from './mesh'
import {signs,banners,glass,tones,canvasTex} from './textures'
import {roadMesh,skyMesh} from './road'
import {buildFeatures,curveBarrier,fork} from './features'

function freight(){
 return canvasTex(1024,512,c=>{
   let r=rng(611)
   for(let j=0;j<2;j++){
     c.save();c.translate(0,j*256)
     c.fillStyle='#989898';c.fillRect(0,0,1024,256)
     c.fillStyle='#e7e7e7';c.fillRect(6,6,1012,244)
     for(let x=21;x<1007;x+=26){
       c.fillStyle='#aaaaaa';c.fillRect(x,13,14,230)
       c.fillStyle='#696969';c.fillRect(x,13,4,230)
       c.fillStyle='#fff';c.fillRect(x+16,14,4,230)
     }
     c.globalAlpha=.84;c.fillStyle='#ffffff'
     c.font='italic 900 92px Arial';c.fillText(j?'PACIFIC':'NORTHLINE',69,130)
     c.font='bold 20px monospace';c.fillText(j?'G L O B A L   L O G I S T I C S':'C A R G O   2 4 / 7',78,166)
     c.fillText('CODU  72 138 0',782,56)
     c.fillText('  45G1',842,83)
     for(let k=0;k<7500;k++){
       c.fillStyle='rgba(25,20,19,'+r()*.22+')'
       c.fillRect(1024*r(),256*r(),r()*3,r()*17)
     }
     c.restore()
   }
 })
}
export function createCity(scene,track,noise,facades){
 const {len,at,area}=track,day=+!track.night
 const rand=rng(142+day),pick=a=>a[Math.floor(rand()*a.length)]
 const fogCol=new T.Color(track.id===4?0x372b55:track.id===2?0xb1cada:track.id===3?0xe8c6a1:day?0xffaa7b:0x31516a)
 scene.fog=new T.FogExp2(fogCol,day?.004:.006)
 const tex=[signs(day,track.id===4),banners(day),glass(day),freight()]
 const {sceneMat,glowMat}=townMaterials(day,tex[0],tex[1],tex[2],fogCol,noise,facades,tex[3])
 const road=roadMesh(track,noise,fogCol),sky=skyMesh(track.id,noise,fogCol)
 scene.add(road,sky)
 const steel=day?0x66595b:0x263240,edge=day?0xab8e72:0x556579,ink=day?0x2a2435:0x09101a
 const paper=rgb(0xc2eeff,day?1.1:4.2),red=rgb(0xff0924,5.8),gold=rgb(0xff932d,4.)
 const chunks=[]
 let b,g
 if(track.id>=2){
   const start=(batch,lights)=>{
     b=batch;g=lights;gantry(11,32)
   }
   if(track.id===4){
     const set=shanghai(scene,track,sceneMat,glowMat,start,noise)
     return {sky,road,glowMat,update:set.update,dispose(){tex.forEach(t=>t.dispose());set.dispose()}}
   }
   const peak=track.id===2?alpine(scene,track,noise,fogCol,sceneMat,glowMat,start):beijing(scene,track,sceneMat,glowMat,start)
   return {sky,peak,road,glowMat,update(){},dispose(){tex.forEach(t=>t.dispose())}}
 }
 function chunk(s,fn){
   b=new Batch();g=new Batch();fn()
   let blocks=b.mesh(sceneMat),lights=g.pos.length?g.mesh(glowMat):null
   if(lights){lights.frustumCulled=false;scene.add(lights)}
   scene.add(blocks)
   if(s!=null)chunks.push({blocks,lights,s})
 }
 function tower(p,w,h,d,far=false){
    let m=40+Math.floor(rand()*4)
    let mix=day?pick([0xffdaba,0xb9c2ff,0xfcc6b2,0xffefe8]):pick([0x9be1ff,0xffd3a6,0x8abffa,0xb8eafa,0xe1f3ff])
    let c=rgb(mix,day?.62+rand()*.65:.57+rand()*1.12)
    b.box(off(p,0,h/2),w,h,d,c,m)
    let top=off(p,0,h)
    b.box(top,w+.2,.54,d+.22,ink)
    if(rand()<.55)b.box(off(top,0,2),w*.61,4,d*.65,steel)
    if(rand()<.69){
      let accent=pick([red,paper,rgb(0x29b6ff,4),gold])
      b.box(off(top,0,-.55),w+.15,.27,d+.16,accent,-1,false)
      if(rand()<.41)b.box(off(p,w*.47,h*.5,d*.504),.2,h,.21,accent)
    }
    if(h>37&&rand()<.7){
      let t=9+rand()*22
      b.beam(top,off(top,0,t),.54,steel,5,.11)
      b.box(off(top,0,t),.47,.41,.46,red)
      g.flare(off(top,0,t),rgb(red,.6),7)
    }
    if(!far){
     for(let x of [-.47,.47])b.box(off(p,w*x,h*.5,d*.5),.4,h,.6,steel)
     for(let j=8+rand()*6;j<h;j+=9+rand()*8)b.box(off(p,0,j),w+.4,.37,d+.39,steel)
    }
 }
 function block(s,side){
   let a=area(s)
   if(a===2||(!day&&a===4)||day&&(a===1&&side<0||a===3&&side<0))return
   const open=a===3||day&&a===4
   let p=rot(at(s,side*(open?23:14+rand()*3)),side<0?Math.PI/2:-Math.PI/2)
   const w=15+rand()*6,d=10+rand()*12,h=open?7+rand()*12:day?10+rand()*34:15+rand()*(a===1?104:60)
   tower(off(p,0,0,-d/2),w,h,d)
   if(open){
     for(let i=0;i<4;i++)b.box(off(p,-6+i*4,1.9,.22),3.7,3.8,.16,pick([ink,edge,steel]))
     return
   }
   b.box(off(p,0,2.45,.12),w+.1,4.9,.3,ink)
   const lit=pick([0xffdbac,0xb6dcff,0xffe3dd,0xffe3af,0xe1f8ff])
   const store=day?pick([45,46,47]):pick([45,46,47,48])
   b.face(off(p,0,1.759,.32),w-.08,3.14,rgb(lit,day?1.1:1.58+rand()),store)
   for(let x of [-.49,-.223,.21,.49])b.box(off(p,x*w,1.71,.48),.17,3.14,.38,ink)
   b.box(off(p,0,3.42,.76),w,.27,1.82,steel)
   let id=16+Math.floor(rand()*16)
   b.face(off(p,0,4.65,.62),w-.5,2.32,rgb(0xffffff,day?.88:1.34),id)
   b.box(off(p,0,3.25,1.37),w*.9,.047,.07,rgb(lit,2.43))
   if(rand()<.69){
     let id2=Math.floor(rand()*16),ht=5+rand()*9
     let sign=off(p,w*.39,ht*.5+5.45,1.4)
     b.box(sign,.58,ht,2.84,steel)
     let front=rot(sign,side<0?-Math.PI/2:Math.PI/2)
     b.face(off(front,0,0,.31),2.79,ht-.07,rgb(0xffffff,day?1.25:2.62),id2)
     b.face(rot(off(front,0,0,-.31),Math.PI),2.79,ht-.07,rgb(0xffffff,2.2),id2)
     g.flare(off(front,0,0,.6),rgb(tones[id2%12],day?.22:1.34),9,ht*1.6)
     b.box(off(p,w*.39,ht*.5+5.45,2.91),.39,ht,.09,rgb(tones[id2%12],3.4))
   }
   if(rand()<.32){
     let k=16+Math.floor(rand()*16)
     b.box(off(p,0,10,.22),w*.94,5.53,.56,ink)
     b.face(off(p,0,10,.55),w*.92,5.23,rgb(0xffffff,2.3),k)
   }
 }
 function gantry(s,id){
   let p=at(s),start=id===32
   for(let side of [-1,1]){
    b.box(off(p,side*9.45,3.6),.46,7.2,.68,steel)
    b.box(off(p,side*9.45,4,.35),.14,5.83,.08,start?red:paper)
   }
   b.box(off(p,0,7.5),19.5,start?2.92:2.51,1.05,ink)
   b.box(off(p,0,6),19.5,.09,1.05,start?red:paper)
   if(start){
    b.face(off(p,0,7.5,.57),11.2,2.71,[2.9,2.9,2.9],id)
    for(let side of [-1,1]){
     for(let j=0;j<5;j++)b.face(off(p,side*(6.1+j*.69),7.55,.56),.39,2.25,red)
     g.flare(off(p,side*7.5,7.55,.9),rgb(red,.3),10)
    }
   }else{
    for(let side of [-1,1])b.face(off(p,side*4.43,7.49,.57),8.64,2.25,[1.31,1.47,1.49],id)
   }
 }
 function lamp(s,side){
    let p=at(s,9.66*side),top=off(p,0,8.36),tip=off(top,-3.9*side,.8)
    b.beam(p,top,.121,steel,7,.074)
    b.beam(top,tip,.083,edge,5,.064)
    b.beam(off(top,0,-.92),off(top,-2*side,.41),.05,edge)
    b.box(tip,1.15,.17,.46,steel)
    let c=(side<0&&area(s)!==2)?(day?gold:rgb(0xffce99,5.6)):paper
    let light=off(tip,0,-.114)
    b.box(light,.97,.082,.36,c)
    g.flare(light,rgb(c,.57),5.4);g.flare(light,rgb(c,.51),7,.38)
    g.flare(off(light,0,-2.2),rgb(c,.042),6,9)
    if(rand()<.46){
     b.box(off(p,0,3,.1),1.1,1.4,.12,steel)
     b.face(off(p,0,3,.177),.95,1.27,rgb(0x91cfea),pick([7,10,13]))
    }
 }
 function divider(s,t,side){
   let a=area(s),tunnel=!day&&a===4
   const quad=(x,y,z,h,col,id=-1)=>b.quad(at(s,x*side,y),at(t,x*side,y),at(t,z*side,h),at(s,z*side,h),col,id)
   quad(8.72,-.65,8.72,.19,edge)
   quad(8.72,.19,17,.19,steel)
   if(tunnel){
     quad(9,0,9,5.3,rgb(0x544f45))
     quad(9,5.3,6,7.6,0x393c44);quad(6,7.6,0,7.6,0x171921)
     quad(8.95,.07,8.95,1.,ink)
     quad(8.946,.94,8.946,1.18,gold)
     quad(8.95,2.86,8.95,3.21,0xb36b34)
     quad(8.95,3.22,8.95,3.29,paper)
     quad(6.02,7.56,6.25,7.43,gold)
     quad(2,7.56,2.25,7.56,steel)
     b.box(at(s,side*8.94,3.),.085,5.39,.085,ink)
     b.box(at(s,side*4,7.45),7.74,.26,.22,steel)
     if(Math.floor(s/4)%2===0){
      b.box(at(s,side*3.7,7.13),.33,.18,3.54,paper)
      g.flare(at(s,side*3.7,7),rgb(paper,.32),5)
     }
   }else{
     quad(8.84,0,8.84,.49,a===2?edge:steel)
     quad(8.84,.49,9.14,.49,edge)
     quad(8.82,.37,8.82,.41,a===2?paper:edge)
     if(a===2||a===3||day&&a===1){
      b.box(at(s,side*8.98,.86),.122,.86,.15,steel)
      quad(8.93,.82,8.93,.9,edge);quad(8.93,1.18,8.93,1.25,steel)
     }
   }
   let col=side<0?rgb(0x89d8ff,2.41):red
   b.box(at(s,8.78*side,.27),.053,.134,.62,col)
   curveBarrier(b,g,track,s,t,side)
 }

 function bridgeTower(s){
   let col=day?0xd96136:0x7897ae,c=day?gold:paper
   for(let side of [-1,1]){
     let a=at(s,side*10),p=off(a,-side*1.46,37)
     b.beam(off(a,0,-3),p,1.52,col,8,.8)
     b.beam(off(a,0,0,1.51),off(p,0,0,.85),.083,c)
     b.box(p,1.39,1.36,1.42,col)
     b.box(off(p,0,.85),.38,.55,.41,red)
     g.flare(off(p,0,1),red,6)
     for(let i=1;i<=8;i++)for(let dir of [-1,1]){
       const base=at(s+dir*(i*8+5),10*side,.45),end=off(p,0,(i-8)*2.92)
       b.beam(base,end,.109,edge,4)
       b.beam(off(base,-side*.12),off(end,-side*.1),.033,day?gold:rgb(0x63afff,2.5),3)
     }
   }
   for(let y of [12,33]){
     b.box(at(s,0,y),18.25,1.46,1.6,col)
     b.box(at(s,0,y-.66,.83),17,.13,.14,c)
   }
 }
 function overpass(s){
   let p=rot(at(s),.26)
   b.box(off(p,0,8.3),53,1.51,8.4,steel)
   b.box(off(p,0,9.3),53,.59,8.5,edge)
   b.box(off(p,0,7.53),51,.18,8.2,ink)
   for(let side of [-1,1]){
     b.box(off(p,11.7*side,4),2,8,5.65,steel)
     b.box(off(p,5*side,7.28),4,.25,.64,paper)
     g.flare(off(p,5*side,7.1),rgb(paper,.4),5)
   }
   b.face(off(p,0,8.61,4.28),8,1.99,[1.4,1.4,1.4],33)
   for(let k=0;k<2;k++)for(let j=-3;j<=3;j++)
    b.box(off(p,j*5,10.1,(k-.5)*8.3),.09,1.62,.09,edge)
   b.box(off(p,0,10.88,4.16),48,.11,.15,steel)
 }
 function palm(p){
    const top=off(p,rand()*2-1,6+rand()*6,rand()-.5)
    b.beam(p,top,.28,0x56382b,7,.155)
    for(let k=0;k<12;k++){
      const u=rot(top,k*2.4),m=2.4+rand()*2,h=rand()*2+.33,drop=1.2+rand()*2
      const col=pick([0x1f3936,0x213830,0x363c25,0x172528])
      for(let j=0;j<5;j++){
        let a=j/5,t=(j+1)/5
        function pt(x,side){return off(u,x*m,h*x*2.6-(drop+h)*x*x-side*side*.14,side*.59*Math.sin(x*3.14))}
        for(let l of [-1,1])b.quad(pt(a,0),pt(t,0),pt(t,l),pt(a,l*.73),rgb(col,.7+j*.1))
      }
    }
 }
 function crane(p){
    let c=day?0xaf4123:0x8b3929
    b.box(off(p,0,12),2.33,24,2.33,c)
    b.box(off(p,0,26.5),.83,8,.83,c)
    b.box(off(p,3,23),31,.88,1.54,c)
    b.box(off(p,-9,22),4.05,2,2.08,edge)
    for(let x of [18,-12])b.beam(off(p,x,23.5),off(p,0,30.5),.12,steel)
    b.beam(off(p,13,23),off(p,13,15),.074,ink)
    b.box(off(p,13,14.5),1.4,.81,.91,c)
    g.flare(off(p,0,30.7),red,5)
 }
 // Place distant skyline only on unoccupied plots.
 chunk(null,()=>{
  const points=track.pts.filter((_,i)=>i%12===0)
  for(let c of track.cuts)for(let d=0;d<c.span;d+=12)points.push(c.at(d))
  for(let i=-410;i<1400;i+=43)for(let j=-853;j<=735;j+=44){
    if(rand()<.39)continue
    let x=i+rand()*12,z=j+rand()*10
    let dist=Infinity
    for(let p of points)dist=Math.min(dist,(x-p.x)**2+(z-p.z)**2)
    if(dist>325*325||dist<62*62)continue
    if(day&&(x<0||z<-400||rand()<.41)||!day&&z<-300&&x>510&&x<930)continue
    let h=15+Math.pow(rand(),2)*(day?72:169)
    tower(v(x,-4,z),19+rand()*23,h,17+rand()*23,true)
  }
  // Illuminated broadcast tower.
  let o=at(day?345:207,day?88:-63)
  const metal=day?edge:rgb(0xff4127,1.8)
  for(let side of [-1,1])for(let k of [-1,1]){
    b.beam(off(o,side*13,0,k*13),off(o,side*3.3,68,k*3.3),1.1,metal,6,.51)
    for(let j=0;j<7;j++){
      let a=13-j*1.36,t=a-1.36,y=j*9.7
      b.beam(off(o,a*side,y,k*a),off(o,-t*side,y+9.7,k*t),.27,metal,4)
      b.beam(off(o,a*side,y,k*a),off(o,side*t,y+9.7,-k*t),.27,metal,4)
    }
  }
  b.box(off(o,0,68),12,5,12,steel)
  b.box(off(o,0,69),12.2,1.1,12.2,paper)
  b.beam(off(o,0,70),off(o,0,108),3.1,metal,8,.38)
  for(let h=76;h<105;h+=8)b.box(off(o,0,h),2.2,1.88,2.2,paper)
  g.flare(off(o,0,108),red,9)
 })
 let stride=len/Math.ceil(len/80),ds=stride/20
 for(let i=0;i<Math.ceil(len/80);i++)chunk((i+.5)*stride,()=>{
    for(let j=0;j<20;j++){
      let s=i*stride+j*ds,t=s+ds,a=area(s)
      for(let side of [-1,1]){
       if(fork(track,s,side,4))continue
       divider(s,t,side)
       if(fork(track,s,side,22))continue
       if(j%5===0)block(s,side)
       if((i*20+j)%7===1&&(day||a!==4))lamp(s,side)
       if((day||a!==4)&&a!==2&&j%5===3){
         if(day&&a!==3)palm(at(s,side*12))
         else if(a!==3){
           let p=at(s,side*10.45)
           b.box(off(p,0,.62),.64,1.26,.69,edge)
           b.box(off(p,0,1.22),.69,.22,.71,ink)
           b.box(off(p,0,.88,.362),.47,.29,.04,paper)
         }
       }
       if(a===3&&j%3===0){
         let p=at(s,side*(13+rand()*3))
         for(let k=0;k<1+rand()*2;k++){
           let u=rot(off(p,0,1.26+2.52*k),-side*Math.PI/2)
           let col=pick([0x95472e,0x355371,0x315b56,0x9e6446])
           b.box(u,10.9,2.46,2.51,rgb(col,.42))
           b.face(off(u,0,0,1.264),10.85,2.43,rgb(col,day?1.52:.89),50+k%2)
           for(let x of [-5.42,5.42])for(let z of [-1,-.38,.38,1])b.box(off(u,x,0,z),.18,2.45,.058,edge)
         }
       }
      }
    }
    if(track.cuts.some(c=>i*stride>c.s-28&&i*stride<c.end+28))return
    if(area(i*stride)===3)crane(at(i*stride,(i%2?1:-1)*22))
    if(area(i*stride)===0&&i===2||area(i*stride)===5&&i%3===0) overpass(i*stride)
 })
 chunk(null,()=>{
  gantry(11,32)
  for(let s of [.094,.233,.415,.701,.916]){
    if(!track.cuts.some(c=>s*len>c.s-16&&s*len<c.end+16))gantry(s*len,34+Math.floor(rand()*4))
  }
  for(let s of track.towers)bridgeTower(s)
  buildFeatures(scene,b,g,track)
 })
 return {road,sky,chunks,glowMat,
  update(cam,s){
   for(let ch of chunks){
     let d=delta(ch.s-s,len)
     const sphere=ch.blocks.geometry.boundingSphere
     ch.blocks.visible=d>-143&&d<426||sphere.center.distanceToSquared(cam.position)<(sphere.radius+127)**2
     if(ch.lights)ch.lights.visible=ch.blocks.visible
   }
  },
  dispose(){ for(let t of tex)t.dispose() }
 }
}
