import * as T from 'three'
import {rgb,Batch,v} from './mesh'
const black=0x06090f,soft=0x181d28,alloy=0x7f818a
function coachwork(batch,sections,col){
 let prev
 for(let [z,y,w,height] of sections){
  let pts=[]
  for(let [x,dy] of [[-1,.18],[-1,.64],[-.93,.9],[-.81,.984],[-.61,1],[.61,1],[.81,.984],[.93,.9],[1,.64],[1,.18],[.85,0],[-.85,0]])pts.push(v(w*x,y+dy*height,z))
  if(prev)pts.forEach((p,j)=>{let k=(j+1)%pts.length;batch.quad(prev[j],p,pts[k],prev[k],col)})
  prev=pts
 }
}
export function makeTraffic(glowMat,i){
 let b=new Batch(),g=new Batch(),l=new Batch(),tall=i%4===1,coupe=i%3===0&&!tall
 let paint=[0x45597b,0xa3a6af,0x671024,0xaa6a22,0x272933,0x494a5c,0xadb7c3][i%7]
 let red=rgb(0xff0213,5.4),white=rgb(0xd1f4ff,3.6)
 let h=tall?1.64:coupe?1.25:1.4,rz=tall?1.59:coupe?.39:.79,belt=tall?.96:coupe?.78:.88
 let glass=0x0b1a2d
 const box=(x,y,z,w,h,d,c)=>b.box({x,y,z},w,h,d,c)
 coachwork(b,[[-2.26,.31,.65,.091],[-2.21,.22,.826,belt-.39],[-2.03,.17,.899,belt-.32],[-1.52,.17,.936,belt-.21],[-1.1,.17,.928,belt-.17],[.87,.17,.918,belt-.15],[1.44,.17,.956,belt-.112],[2.03,.17,.925,belt-.146],[2.158,.21,.882,belt-.214],[2.191,.29,.768,belt-.357],[2.192,.47,.002,.002]],paint)
 coachwork(b,[[-1.387,belt-.073,.811,.068],[-.543,belt-.038,.769,h-belt+.009],[-.21,belt-.02,.762,h-belt],[rz,belt-.02,.761,h-belt],[1.95,belt-.022,.856,.061]],glass)
 coachwork(b,[[-.57,h-.061,.74,.031],[-.29,h-.046,.781,.057],[rz,h-.05,.779,.057],[rz+.125,h-.082,.743,.051]],paint)
 box(0,.485,2.17,1.573,.171,.044,black)
 box(0,.296,2.165,1.38,.176,.068,soft)
 box(0,.497,2.204,.436,.151,.024,0xf4f1e6)
 for(let j=0;j<7;j++)box(-.143+.044*j,.494,2.22,.023,.063,.007,black)
 for(let s of [-1,1]){
   const p=(x,y,z)=>v(x*s,y,z)
   b.beam(p(.84,belt-.013,-1.405),p(.731,h-.044,-.527),.041,paint)
   b.beam(p(.84,belt-.013,1.91),p(.72,h-.026,rz),.077,paint)
   b.beam(p(.84,belt-.013,.205),p(.759,h-.026,.172),.037,black)
   box(s*.912,belt-.174,-.09,.054,.035,2.23,paint)
   box(s*.914,.223,0,.075,.133,2.29,soft)
   box(s*.971,belt+.074,-.929,.236,.093,.143,paint)
   l.box(p(.996,belt+.084,-.854),.153,.014,.009,white)
   for(let z of [-1.42,1.384]){
     b.beam(p(.721,.331,z),p(.962,.331,z),.331,black,26)
     b.beam(p(.963,.331,z),p(.967,.331,z),.225,alloy,22)
     b.beam(p(.966,.331,z),p(.971,.331,z),.204,soft,22)
     for(let k=0;k<7;k++){
       let angle=2*Math.PI*k/7
       b.beam(p(.973,.331,z),p(.973,.331+.211*Math.sin(angle),z+.211*Math.cos(angle)),.021,alloy,5)
     }
   }
   for(let k=0;k<2;k++){
    let y=belt-.203+.057*k
    l.beam(p(.346,y,2.202),p(.77,y+.015,2.19),.017,red,6)
    l.beam(p(.77,y+.015,2.19),p(.904,y+.064,2.071),.02,red,6)
    l.beam(p(.91,y+.064,2.071),p(.935,y+.1,1.797),.013,red,6)
   }
   if(coupe)box(s*.53,belt+.105,1.861,.061,.182,.111,soft)
   b.beam(p(.638,.301,2.175),p(.638,.301,2.265),.069,alloy,15)
   b.beam(p(.638,.301,2.266),p(.638,.301,2.267),.055,black,14)
   l.box(p(.625,.576,-2.198),.438,.074,.071,white)
   g.flare(p(.708,belt-.161,2.243),rgb(red,.35),2.2,1.08)
 }
 if(coupe)box(0,belt+.199,1.921,1.878,.031,.219,soft)
 if(tall)box(0,h-.029,rz+.133,1.6,.059,.161,paint)
 l.box(v(0,belt-.136,2.214),.821,.022,.014,i%2?red:rgb(0x93202a))
 l.box(v(0,h-.057,rz+.1),.421,.021,.071,red)
 const root=new T.Group(),mat=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,metalness:.59,roughness:.266,envMapIntensity:1.1})
 let m=b.mesh(mat);m.geometry.setAttribute('color',m.geometry.getAttribute('tint'));m.geometry.computeVertexNormals()
 const lamps=l.mesh(new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
 lamps.geometry.setAttribute('color',lamps.geometry.getAttribute('tint'))
 root.add(m,lamps,g.mesh(glowMat));return root
}
