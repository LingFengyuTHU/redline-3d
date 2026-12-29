import * as T from 'three'
import {Batch,off,rot,v,rgb} from './mesh'
import {rng,TAU,mix} from './track'
import {canvasTex} from './textures'
import {curveBarrier,buildFeatures,fork} from './features'

const ivory=0xe3e0d4,cornice=0xf9f3e2,base=0x988d7c,red=0xa62219,blue=0x1e5378,gold=0xe9a840
function plaque(scene,p,w,h,title,fg,bg){
 const map=canvasTex(1024,256,c=>{
   c.fillStyle=bg;c.fillRect(0,0,1024,256)
   c.strokeStyle=fg;c.lineWidth=6;c.strokeRect(12,12,1000,232)
   c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle'
   c.font='bold 178px STKaiti,KaiTi,serif';c.fillText(title,512,136,931)
 })
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
 m.position.set(p.x,p.y,p.z);m.rotation.y=p.yaw??Math.atan2(p.sn,p.c);scene.add(m)
}
function gate(scene,b,p){
 const arch=(cx,r,rise,top,deep)=>{
   const at=(a,extra,z)=>off(p,cx+Math.cos(a)*(r+extra),rise+Math.sin(a)*(r+extra)*.66,z)
   for(let i=0;i<44;i++){
     let a=Math.PI*i/44,h=Math.PI*(i+1)/44
     b.quad(at(a,0,deep),at(h,0,deep),at(h,0,-deep),at(a,0,-deep),base)
     for(let side of [-1,1]){
       const z=side*deep
       b.quad(at(a,0,z),at(h,0,z),off(p,cx+r*Math.cos(h),top,z),off(p,cx+r*Math.cos(a),top,z),ivory)
       b.quad(at(a,0,z*1.04),at(h,0,z*1.04),at(h,.59,z*1.04),at(a,.59,z*1.04),i%2?cornice:ivory)
       b.beam(at(a,.66,z*1.09),at(h,.66,z*1.09),.13,cornice)
     }
   }
   b.box(off(p,cx,top+.51),2*r+2.2,1.04,deep*2,ivory)
   for(let [y,w,col] of [[0,1.7,base],[.18,2.2,cornice],[1,2.6,base],[1.24,3,cornice]]){
     b.box(off(p,cx,top+y),2*r+w,.22,deep*2+.48,col)
   }
 }
 arch(0,9.66,5.6,13.1,1.16)
 for(let side of [-1,1]){
   arch(side*16.2,3.6,4.76,8.1,.91)
   for(let [x,w,h] of [[11.13,2.94,14.5],[20.83,2.08,9.53]]){
     let q=off(p,x*side)
     b.box(off(q,0,h/2),w,h,2.52,ivory)
     for(let z of [-1,1]){
       const t=off(q,0,0,z*1.48)
       b.beam(off(t,0,1),off(t,0,h-1.67),w*.31,cornice,20,w*.267)
       for(const dy of [.24,1.05,1.31,h-1.77,h-1.56,h-1.21,h-.11])
         b.box(off(t,0,dy),w*.86,.24,1.74,dy===1.31?base:cornice)
       b.box(off(t,0,.68),w*.77,.86,1.59,ivory)
       b.box(off(t,0,h-1.04),w*.78,.62,1.48,ivory)
     }
     b.box(off(q,0,h+.18),w+.68,.36,4.89,cornice)
   }
   b.box(off(p,side*29,1.83),14.5,3.65,1.2,ivory)
   b.box(off(p,side*29,3.72),14.7,.21,1.42,base)
 }
 b.box(off(p,0,14.47),24.92,.45,3.32,cornice)
 b.box(off(p,0,14.82),25.33,.21,3.68,base)
 b.box(off(p,0,15.06),25.64,.26,3.88,cornice)
 for(let j=-13;j<=13;j++)b.box(off(p,j*.88,14.07,1.43),.37,.37,.42,ivory)
 b.box(off(p,0,13.49,1.65),7.32,2.4,.49,cornice)
 plaque(scene,off(p,0,13.49,1.98),6.96,2.13,'園 華 清','#161819','#efe8d7')
}
function hall(b,p){
 b.box(off(p,0,7),55,14,21,0x89462e)
 for(let x=-24;x<=24;x+=3)for(let y of [4,10])b.box(off(p,x,y,10.55),1.5,3.8,.24,0x264253)
 for(let x=-10;x<=10;x+=4){
   b.beam(off(p,x,1,15),off(p,x,14,15),.78,ivory,14,.61)
   for(let y of [1.5,13.7])b.box(off(p,x,y,15),1.8,.6,1.8,cornice)
 }
 for(let i=0;i<9;i++)b.box(off(p,0,i*.19,16-i*.5),25,.2,7,base)
 b.box(off(p,0,14.6,13),25,1.3,6,ivory)
 b.quad(off(p,-12.5,15,16),off(p,12.5,15,16),off(p,0,19,16),off(p,-.01,19,16),cornice)
 for(let x of [-12.5,12.5])b.beam(off(p,x,15,16),off(p,0,19,16),.41,base)
 b.beam(off(p,0,14),off(p,0,19),12,ivory,40)
 for(let i=0;i<16;i++){
   const r=a=>12*Math.cos(a*Math.PI/32)
   b.beam(off(p,0,19+11*Math.sin(i*Math.PI/32)),off(p,0,19+11*Math.sin((i+1)*Math.PI/32)),r(i),0x476763,52,r(i+1))
 }
 b.beam(off(p,0,29),off(p,0,33),1.32,0x35524c,12,.96)
}
function temple(b,p){
 for(let i=0;i<3;i++){
   const r=34-i*4,y=i*2.2
   b.beam(off(p,0,y),off(p,0,y+2.2),r,ivory,64)
   for(let j=0;j<76;j++){
     const a=rot(p,j*TAU/76),q=off(a,0,y+2.2,r-.22)
     b.box(off(q,0,.87),.33,1.74,.33,ivory)
     b.beam(off(q,0,1.29),off(rot(p,(j+1)*TAU/76),0,y+3.49,r-.22),.16,ivory)
   }
 }
 for(let [r,y,h] of [[22,15,6.1],[17,23,5.7],[12,30,10]]){
   b.beam(off(p,0,y-8.6),off(p,0,y),r*.71,red,48)
   for(let j=0;j<32;j++){
     let a=rot(p,j*TAU/32)
     b.beam(off(a,0,y-8.6,r*.73),off(a,0,y,r*.73),.42,0xb22e19)
     b.box(off(a,0,y-.69,r*.81),r*.18,1.2,1.6,0x13646e)
     b.box(off(a,0,y-.75,r*.88),r*.09,.48,.52,gold)
   }
   for(let i=0;i<10;i++){
     const rad=k=>r*(1-k*.096)
     b.beam(off(p,0,y+h*(i/10)**1.6),off(p,0,y+h*((i+1)/10)**1.6),rad(i),i===0?gold:0x164886,88,rad(i+1))
   }
   for(let j=0;j<92;j++){
     let a=rot(p,j*TAU/92)
     b.beam(off(a,0,y+.12,r),off(a,0,y+h*.34,r*.52),.087,blue)
   }
 }
 b.beam(off(p,0,39),off(p,0,43),1.34,gold,16,.25)
}
function olympic(scene,b,p,rand){
 const pt=(a,t,d=0)=>off(p,Math.cos(a)*(84+6*t+d),t*(29+5*Math.cos(2*a)),Math.sin(a)*(66+8*t+d))
 for(let i=0;i<112;i++){
   const a=i*TAU/112,e=(i+1)*TAU/112
   b.quad(pt(a,0,-3),pt(e,0,-3),pt(e,1,-3),pt(a,1,-3),i%3===1?0x8d1e1c:0x461d1f)
   b.quad(pt(a,1),pt(e,1),pt(e,1,-21),pt(a,1,-21),0x9d9891)
   for(let y of [.22,.47,.74,.95])b.beam(pt(a,y,-2),pt(e,y,-2),.68,0xd14227)
   for(let j=0;j<3;j++){
     const slope=(rand()-.5)*1.11,rad=j?.26:.62
     for(let k=0;k<5;k++){
       const q=l=>pt(a+slope*l/5,l/5,j*.54)
       b.beam(q(k),q(k+1),rad,j===1?0xf3ecd8:0xb7bec4,5)
     }
   }
 }
 const cube=new T.Mesh(new T.BoxGeometry(117,23,62),new T.ShaderMaterial({
 vertexShader:`varying vec2 u;void main(){u=uv*vec2(29.,6.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 u;
 void main(){
  float a=12.,b=12.;
  vec2 g=floor(u);
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec2 o=vec2(float(i),float(j));
    vec2 s=g+o;
    vec2 seed=fract(sin(vec2(dot(s,vec2(39.,84.)),dot(s,vec2(82.,6.))))*6783.);
    float d=length(fract(u)-o-.15-.7*seed);
    b=min(b,max(a,d));a=min(a,d);
  }
  vec3 c=mix(vec3(.015,.24,.58),vec3(.15,.76,1.2),a*.66+.07*u.y);
  gl_FragColor=vec4(c+vec3(.68,.89,1.)*(1.-smoothstep(.01,.057,b-a)),1.);
 }`}))
 const q=off(p,172,11,-52)
 cube.position.set(q.x,q.y,q.z);cube.rotation.y=p.yaw+Math.PI/2
 scene.add(cube)
}
function cbd(b,p){
 // Concave glass shaft with a flared crown and vertical stainless mullions.
 const level=t=>14+9*(2*t-1)**2
 for(let i=0;i<54;i++){
   const t=i/54,w=level(t)
   b.box(off(p,0,1.5+i*3),w*2,3.05,2*w,0x87aec0,41)
   b.box(off(p,0,3+i*3),2*w+.38,.17,2*w+.38,0xc9d1d1)
   for(let j=-5;j<=5;j++)for(let side of [-1,1]){
     b.box(off(p,j*w/5,1.5+i*3,w*side),.21,3.1,.6,ivory)
     b.box(off(p,w*side,1.5+i*3,j*w/5),.6,3.1,.21,ivory)
   }
 }
 b.box(off(p,0,162),46,.71,46,[1.74,1.14,.58])
}
function loopTower(b,p){
 for(let i=0;i<2;i++){
   const sign=i?1:-1
   for(let j=0;j<34;j++){
     const q=off(p,sign*(28-j*.35),j*2.6+1.3,sign*(14-j*.18))
     b.box(q,21,2.68,24,0x9cb7cc,40)
     for(let k=-2;k<=2;k++)for(let dir of [-1,1]){
       const a=off(q,k*4,-1.3,dir*12.16)
       b.beam(a,off(a,(j%4<2?2:-2)-sign*.35,2.6,-sign*.18),.15,0xc5d4db)
     }
   }
 }
 for(let j=0;j<19;j++)b.box(off(p,j*1.8-16.2,83,j*.89-8),22,14,24,0xadbbca,41)
 b.box(off(p,0,5),77,10,49,0x8c9297,41)
}
function tv(b,p){
 b.beam(p,off(p,0,112),7.3,ivory,24,2.6)
 for(let [y,r,r2,h,c] of [[98,3,11,7,base],[105,11,11,5,0x335374],[110,12,8,4,red],[114,8,5,4,ivory],[118,3,1,32,0x97342b],[150,1,.18,17,ivory]])
   b.beam(off(p,0,y),off(p,0,y+h),r,c,28,r2)
}
function wall(b,p){
 b.box(off(p,0,2.64),24,5.3,2.5,0x99211e)
 b.box(off(p,0,5.31),24.2,.39,2.86,0x584637)
 for(let k=0;k<4;k++){
   const y=5.55+k*.24
   b.box(off(p,0,y),24,.25,4-k*.87,0xd99021)
 }
 for(let i=-24;i<=24;i++)b.beam(off(p,i*.49,5.67,2),off(p,i*.49,6.42,.34),.102,0xf1b441)
}
function lantern(b,g,p){
 b.beam(p,off(p,0,7.4),.095,0x30313d)
 b.box(off(p,0,7.21),3,.115,.16,gold)
 for(let x of [-1.14,1.14]){
   const q=off(p,x,6.52)
   b.beam(off(q,0,.31),off(q,0,.71),.044,base)
   for(let y of [-1,1]){
     b.beam(q,off(q,0,y*.43),.44,[2.2,.036,.011],10,.25)
     b.box(off(q,0,y*.46),.46,.14,.43,gold)
   }
   b.beam(off(q,0,-.51),off(q,0,-1),.061,gold)
   g.flare(q,[.9,.051,.013],2.68)
 }
}

function avenue(scene,b,track,rand){
 const foliage=canvasTex(384,384,c=>{
   for(let i=0;i<5800;i++){
     const a=TAU*rand(),r=Math.sqrt(rand())*(153+22*Math.sin(a*7))
     const x=192+Math.cos(a)*r,y=192+Math.sin(a)*r
     c.fillStyle=['#f6a01d','#d77414','#ffdd54','#b74514','#ffbd12','#fff091'][Math.floor(rand()*4+2*(1-y/384))]
     c.fillRect(x,y,2+rand()*6,2+rand()*5)
   }
 })
 const positions=[]
 for(let s=0;s<track.len;s+=13)for(const side of [-1,1]){
   if(fork(track,s,side,24)||Math.abs(s-145)<14||s>827&&s<1250||s>1340&&s<2740||s>2970&&s<3240&&side>0)continue
   const p=track.at(s,side*(13+rand()*2))
   const high=6+rand()*3
   b.beam(p,off(p,0,high),.34,0x4d3429,7,.13)
   for(let j=0;j<7;j++){
     let a=j*2.4,r=1+rand()*2.1
     const q=off(p,r*Math.sin(a),high+rand()*4,r*Math.cos(a))
     b.beam(off(p,0,high*.57),q,.115,0x543320,5,.046)
     positions.push(q)
   }
 }
 for(let x=-180;x<=1250;x+=17)for(let z=-712;z<=633;z+=24){
   if(x>255&&x<810&&z<-400||x>665&&x<985&&z>201&&z<373)continue
   if(!track.pts.every((p,i)=>i%12||Math.hypot(p.x-x,p.z-z)>38))continue
   if(track.cuts.some(c=>Math.hypot(c.at(c.span*.5).x-x,c.at(c.span*.5).z-z)<85))continue
   if(rand()<.57)continue
   const h=rand()*7+5
   b.beam(v(x,0,z),v(x,h,z),.35,0x3a2419,5,.14)
   for(let i=0;i<6;i++)positions.push(v(x+rand()*5-2.5,h+rand()*4-2,z+rand()*6-3))
 }
 const mat=new T.MeshBasicMaterial({map:foliage,side:T.DoubleSide,alphaTest:.48})
 const leaves=new T.InstancedMesh(new T.PlaneGeometry(1,1),mat,positions.length*3)
 const o=new T.Object3D()
 positions.forEach((p,i)=>{
   const size=3.8+rand()*3
   o.scale.set(size,size,1);o.position.set(p.x,p.y,p.z)
   for(let j=0;j<3;j++){
     o.rotation.set(rand()*.64,j*Math.PI/3,rand()*2)
     leaves.setMatrixAt(i*3+j,(o.updateMatrix(),o.matrix))
     leaves.setColorAt(i*3+j,new T.Color(i>3400?0x6e9c64:0xfffae8).multiplyScalar(.26+rand()*.75))
   }
 })
 scene.add(leaves)
}
export function beijing(scene,track,sceneMat,glowMat,gantry){
 const {at,len}=track,rand=rng(1911)
 const b=new Batch(),g=new Batch()
 b.quad(v(-620,-.25,-1160),v(1660,-.25,-1160),v(1660,-.25,1090),v(-620,-.25,1090),0x676846)
 gate(scene,b,at(145));hall(b,v(0,0,-411))
 olympic(scene,b,at(965,-100),rand)
 cbd(b,at(1560,-109));loopTower(b,rot(at(1420,-78),-.5))
 temple(b,at(3150,88))
 tv(b,at(4330,93))
 avenue(scene,b,track,rand)
 for(let i=0;i<36;i++){
   const p=v(1110+rand()*160,0,rand()*792-630)
   b.box(off(p,0,36),24+rand()*25,72,24+rand()*11,0x89a9c2,40+i%4)
 }
 for(let i=0;i<51;i++){
   const x=-230+rand()*1510,z=i%2?-715-rand()*95:575+rand()*87,h=19+rand()*57
   b.box(v(x,h*.5,z),26+rand()*27,h,33,0xa0acbd,40+i%3)
 }
 for(let i=0;i<18;i++){
   const h=25+rand()*76
   b.box(v(565+rand()*92,h*.5,-395+i*28),39,h,24,0xb4bdcd,40+i%3)
 }
 for(let x of [-1,1]){
   for(let j=0;j<9;j++){
     const q=at(145,37*x,0)
     const t=off(q,j*7*x)
     b.box(off(t,0,1.56),7,3.12,.88,0xdbd6c2)
     b.box(off(t,0,3.21),7.15,.22,1.11,0x525965)
     b.box(off(t,0,1.65),1.21,3.46,1.25,ivory)
   }
 }
 for(let s of [42,84,227,4650,4700]){
   const p=rot(at(s,-39),Math.PI/2)
   b.box(off(p,0,6),31,12,17,0x933e2e)
   b.box(off(p,0,12.3),32,.62,18,ivory)
   for(let x=-13;x<=13;x+=3.2)for(let y of [2.5,6.5,10]){
     b.box(off(p,x,y,8.6),1.94,2.9,.22,ivory)
     b.box(off(p,x,y,8.78),1.68,2.63,.13,0x273443)
   }
 }
 for(let s=3004;s<3260;s+=24)wall(b,rot(at(s,-16),Math.PI/2))
 for(let s=4144;s<4420;s+=24)wall(b,rot(at(s,-16),Math.PI/2))
 for(let s of [380,490,1990,2110,2210,2320,2770,2870]){
   let p=at(s,-51)
   const free=track.pts.every((q,i)=>i%5||Math.hypot(q.x-p.x,q.z-p.z)>39)
   if(!free)continue
   const h=22+rand()*58
   b.box(off(p,0,h/2),31,h,28,0x9fabc0,40+Math.floor(rand()*4))
   for(let j=0;j<h;j+=5)b.box(off(p,0,j),31.6,.41,28.6,ivory)
 }
 for(let s=0;s<len;s+=4){
   const t=Math.min(len,s+4)
   for(let side of [-1,1]){
     if(fork(track,s,side,3))continue
     const a=(u,x,y)=>at(u,side*x,y)
     b.quad(a(s,8.9,-.02),a(t,8.9,-.02),a(t,16,-.02),a(s,16,-.02),0x87817a)
     for(let h of [.26,.71])b.quad(a(s,8.91,h),a(t,8.91,h),a(t,8.91,h+.15),a(s,8.91,h+.15),ivory)
     b.box(a(s,8.97,.51),.17,1.06,.16,base)
     if(s%32===0&&Math.abs(s-145)>16)lantern(b,g,a(s,10.9,0))
     curveBarrier(b,g,track,s,t,side)
   }
 }
 for(let [s,title] of [[508,'海 淀'],[850,'奥 体'],[1340,'国 贸'],[2900,'天 坛'],[4140,'什 刹 海']]){
   const p=at(s,7.1,5.8)
   b.box(off(p,2.6,-2.8),.16,6.2,.17,base)
   b.box(p,6.44,1.94,.18,ivory)
   plaque(scene,off(p,0,0,.18),6.24,1.78,title,'#fff','#005591')
 }
 gantry(b,g);buildFeatures(scene,b,g,track)
 scene.add(b.mesh(sceneMat),g.mesh(glowMat))
}
