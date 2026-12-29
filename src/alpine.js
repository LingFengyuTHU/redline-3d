import * as T from 'three'
import {clamp,rng,TAU,mix} from './track'
import {Batch,off,rot,rgb,v} from './mesh'
import {canvasTex} from './textures'
import {fork,curveBarrier,buildFeatures} from './features'

// Multi-scale ridge displacement for the valley and the distant cirque.
const smooth=x=>x*x*(3-2*x)
const seed=rng(511),table=Float32Array.from({length:65536},()=>seed()*2-1)
function noise(x,z){
 const a=Math.floor(x),b=Math.floor(z),f=smooth(x-a),g=smooth(z-b)
 const n=(i,j)=>table[(i&255)+((j&255)<<8)]
 return mix(mix(n(a,b),n(a+1,b),f),mix(n(a,b+1),n(a+1,b+1),f),g)
}
function crag(x,z){
 let sum=0
 for(let i=0;i<7;i++){
   sum+=Math.abs(noise(x,z))*.54**i
   ;[x,z]=[1.73*x+1.23*z,1.73*z-1.23*x]
 }
 return sum
}
function stone(tex,fogCol,far){
 return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{tex:{value:tex},haze:{value:fogCol}},
 vertexShader:`varying vec3 pos;
 void main(){
  pos=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(position${far?'+cameraPosition':''},1.);
  ${far?'gl_Position.z=mix(gl_Position.w,gl_Position.z,.005);':''}
 }`,fragmentShader:`
 uniform sampler2D tex;
 uniform vec3 haze;
 varying vec3 pos;
 void main(){
  vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
  if(n.y<0.)n=-n;
  vec2 st=pos.xz+pos.y*vec2(.41,.82);
  vec4 grain=texture2D(tex,st*.035);
  vec4 detail=texture2D(tex,st*.21);
  float ridge=texture2D(tex,st*.0045).a;
  float a=grain.a*.35+.24*detail.r+.41*ridge;
  float snow=smoothstep(.48,.74,${far?'pos.y*.00255+n.y*.61':'(pos.y-70.)*.008+n.y*.63'}+(a-.5)*1.68);
  float light=max(0.,dot(n,normalize(vec3(.54,.53,-.88))));
  vec3 rock=mix(vec3(.051,.065,.091),vec3(.22,.204,.19),grain.g);
  rock*=.18+grain.b*.68+detail.r*.47;
  if(pos.y<79.&&n.y>.65)rock=mix(rock,vec3(.087,.117,.052)*(.29+detail.g),1.-smoothstep(39.,79.,pos.y));
  snow*=.84+.23*detail.g;
  vec3 c=mix(rock,vec3(.74,.86,1.)*(.73+grain.g*.51),snow);
  c*=vec3(.36,.53,.81)+vec3(1.68,1.41,1.11)*light;
  float fog=${far?'.12+.88*(1.-smoothstep(5.,225.,pos.y))':'smoothstep(17.,467.,length(cameraPosition-pos))'};
  gl_FragColor=vec4(mix(c,haze,fog),1.);
 }`})
}
function peaks(scene,tex,fog){
 const n=768,layers=82
 const geo=new T.PlaneGeometry(1,1,n,layers),points=geo.attributes.position
 for(let j=0;j<=layers;j++)for(let i=0;i<=n;i++){
   const a=i*TAU/n,t=j/layers,r=369+367*t,x=Math.sin(a)*r,z=-Math.cos(a)*r
   const crest=.65+noise(x/193,z/193)*.12
   const h=238+87*noise(x/156,z/187)-Math.abs(crest-t)*415-86*crag(x/119,z/102)
   points.setXYZ(j*(n+1)+i,x,h,z)
 }
 const mesh=new T.Mesh(geo,stone(tex,fog,true))
 mesh.material.depthWrite=true;mesh.renderOrder=-8;mesh.frustumCulled=false
 scene.add(mesh)
 return mesh
}

// Needle sprays on crossed planes with independent layers of snow.
function fir(snow){
 return canvasTex(384,896,c=>{
   const rand=rng(1235+snow)
   const stroke=(x,y,u,w,col,r)=>{
     c.strokeStyle=col;c.lineWidth=r;c.beginPath();c.moveTo(x,y);c.lineTo(u,w);c.stroke()
   }
   stroke(192,90,192,895,'#372e2c',12)
   for(let j=0;j<178;j++){
     let t=1-j/182,y=16+t*724,side=j%2?1:-1,w=side*(5+160*t**.83)*(.34+.68*rand())
     let shine=rand()
     stroke(192,y,192+w,y+Math.abs(w)*.31,'#172c2d',4)
     for(let k=0;k<33;k++){
       const f=k/33,x=192+w*f,h=y+f*Math.abs(w)*.34
       const size=(11+rand()*42)*(.42+t*.67)
       const col=shine>.65?'#345844':shine>.35?'#1b342c':'#0b2022'
       for(let m=0;m<12;m++){
         const dx=side*(rand()-.24)*size*.82,dy=(rand()-.27)*size*1.24
         stroke(x,h,x+dx,h+dy,m%4?col:shine>.55?'#50714b':'#132522',.6+rand()*2.6)
       }
       if(snow&&shine>.18&&rand()<.87)stroke(x,h-6,x+side*size*.37,h-10+rand()*11,shine>.68?'#e5f4ff':'#94adca',4+rand()*8)
     }
   }
 })
}
function landscape(scene,track,tex,fog){
 const rand=rng(918),n=426,step=4,origin=-350,z0=-1020
 const geo=new T.PlaneGeometry(1,1,n-1,n-1),points=geo.attributes.position
 const gaps=new Float32Array(n*n).fill(300),levels=new Float32Array(n*n)
 function mark(p,w){
   const a=(p.x-origin)/step,b=(p.z-z0)/step
   for(let j=Math.floor(b)-26;j<=b+26;j++)for(let i=Math.floor(a)-26;i<=a+26;i++){
     let d=Math.sqrt((a-i)**2+(b-j)**2)*step-w,k=j*n+i
     if(d<gaps[k]){levels[k]=p.y;gaps[k]=d}
   }
 }
 for(let s=0;s<track.len;s+=2)mark(track.at(s),9)
 for(const cut of track.cuts)for(let s=0;s<=cut.span;s+=2)mark(cut.at(s),cut.wide)
 const trees=[[],[]]
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const k=j*n+i,x=origin+i*step,z=z0+j*step,d=gaps[k]
   let rock=crag(x/78,z/82)
   let high=54+noise(x/205,z/213)*81-55*rock+Math.max(0,-z-510)*.38
   const slope=noise(x/112,z/112)*1.22+.82-rock*.81
   const h=mix(levels[k]-1.22+Math.max(0,d-5)*slope,high,smooth(clamp((d-24)/72,0,1)))
   points.setXYZ(k,x,h,z)
   if(d>5&&d<137&&h<138&&rand()<(.26+.28*noise(x/41,z/43))*(h>104?.31:1)){
     const size=5+rand()*17
     trees[h+rand()*26>76?1:0].push([x+rand()*2,h-2,z+rand()*2,size])
   }
 }
 scene.add(new T.Mesh(geo,stone(tex,fog,false)))
 trees.forEach((list,i)=>{
   const material=new T.MeshBasicMaterial({map:fir(i),side:T.DoubleSide,alphaTest:.43})
   const mesh=new T.InstancedMesh(new T.PlaneGeometry(1,1),material,list.length*3)
   const o=new T.Object3D()
   list.forEach(([x,h,z,size],j)=>{
     const col=new T.Color().setScalar(.65+rand()*.76)
     o.position.set(x,h+size/2,z)
     o.scale.set(size*(.29+rand()*.25),size,1)
     const start=rand()*TAU
     for(let k=0;k<3;k++){
       o.rotation.y=start+k*Math.PI/3;o.updateMatrix()
       mesh.setMatrixAt(j*3+k,o.matrix);mesh.setColorAt(j*3+k,col)
     }
   })
   scene.add(mesh)
 })
 return peaks(scene,tex,fog)
}

function lodge(b,p){
 b.box(off(p,0,-1),12,10,8,0x684134)
 for(let j=0;j<19;j++)b.box(off(p,0,.2*j,4.03),12,.027,.12,0x352323)
 for(let side of [-1,1]){
   for(let z of [-4.1,4.1])b.quad(off(p,0,4,z),off(p,side*6,4,z),off(p,0,7,z),off(p,0,6,z),0x603629)
   for(let y of [0,.26]){
     const a=off(p,side*6.8,3.65+y,5),d=off(p,0,7+y,5)
     b.quad(a,d,off(d,0,0,-10),off(a,0,0,-10),y?0xe2f0ff:0x2e2c34)
     b.beam(a,d,.16,y?0xdbeaff:0x352622)
   }
 }
 for(let x=-4.5;x<=4.5;x+=2.25){
   b.box(off(p,x,2.2,4.11),1.58,2,.15,0x291f20)
   b.box(off(p,x,2.2,4.2),1.34,1.75,.06,[1.85,.84,.23])
   b.box(off(p,x,2.2,4.25),.08,1.75,.06,0x432d26)
 }
 b.box(off(p,3,5.6,-1),.8,4,.9,0x53423a)
}
function tram(b,p){
 for(let side of [-1,1]){
   let base=off(p,side*32)
   for(let j of [-1,1])b.beam(off(base,0,-24,j*3),off(base,0,22,j),.46,0x394255)
   b.box(off(base,0,22),1,1,7,0x445264)
 }
 for(let z of [-2,2]){
   b.beam(off(p,-68,22,z),off(p,68,22,z),.058,0x182334)
   let cab=off(p,z*4,17,z)
   b.box(cab,3.6,2.6,2.4,0xce1725)
   b.box(off(cab,0,.31),3.68,1.34,2.5,0x182945)
   b.box(off(cab,0,1.37),3.9,.18,2.6,0xe1f2ff)
   b.beam(off(cab,0,1.3),off(cab,0,5),.1,0x353440)
   for(let x of [-1.56,-.6,.6,1.56])b.box(off(cab,x,.33),.085,1.41,2.56,0x191c28)
 }
}
export function alpine(scene,track,noise,fog,sceneMat,glowMat,gantry){
 const peak=landscape(scene,track,noise,fog)
 const {at,len}=track
 const b=new Batch(),g=new Batch()
 const count=Math.ceil(len/4)
 for(let i=0;i<count;i++){
   const s=i*len/count,t=(i+1)*len/count
   for(let side of [-1,1]){
     if(fork(track,s,side,3))continue
     const p=(d,x,y)=>at(d,side*x,y)
     const bridge=track.area(s)===2
     const snow=at(s).y>60
     const bank=snow?0xb8cbe1:0x68694c
     b.quad(p(s,8.98,-.028),p(t,8.98,-.028),p(t,12,-.23),p(s,12,-.23),bridge?0x465261:bank)
     b.quad(p(s,12,-.23),p(t,12,-.23),p(t,12,-6),p(s,12,-6),0x484344)
     for(const h of [.39,.76])b.quad(p(s,8.93,h),p(t,8.93,h),p(t,8.93,h+.18),p(s,8.93,h+.18),bridge?0xb42a20:0xa4b7c8)
     b.box(p(s,9,.4),.17,1.32,.18,0x455261)
     if(i%3===0){
       b.box(p(s,9,1.23),.18,.92,.16,0xff4220)
       b.box(p(s,9,1.46),.192,.17,.18,[1.9,1.9,1.9])
     }
     if(bridge&&i%10===0){
       b.box(p(s,9.8,6),.84,21,.94,0xbb2c24)
       b.beam(p(s,9.8,16),p(s+16,9.2,1),.131,0xd7dfe9)
       b.beam(p(s,9.8,16),p(s-16,9.2,1),.131,0xd7dfe9)
       if(side>0)b.box(at(s,0,14),20,.94,.96,0xb22620)
     }
     curveBarrier(b,g,track,s,t,side)
   }
 }
 for(let s of [47,91,1730,3770,3870,4400])lodge(b,rot(at(s,-22),Math.PI/2))
 for(let s of [126,1630,2120,3210])tram(b,at(s))
 gantry(b,g)
 buildFeatures(scene,b,g,track)
 scene.add(b.mesh(sceneMat),g.mesh(glowMat))
 return peak
}
