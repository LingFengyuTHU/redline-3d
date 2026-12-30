import * as T from 'three'
import {Batch,off,rot,v,rgb} from './mesh'
import {rng,TAU,delta,mix} from './track'
import {buildFeatures,curveBarrier,fork} from './features'
import {canvasTex} from './textures'

const cyan=[.09,1.48,3.7],pink=[3.4,.046,.71],amber=[3.6,1.49,.33],white=[1.93,2.32,2.89]
const vermilion=[3.9,.078,.032],indigo=[.41,.18,3.58],steel=0x303953,ink=0x101321
const point=(p,a,r,y)=>off(p,r*Math.cos(a),y,r*Math.sin(a))

// The skyline needs a much longer sight line than the street blocks. Facade
// coordinates are in metres so adjacent floors share a continuous light grid.
function skylineMaterial(noise){
 return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{noiseMap:{value:noise},time:{value:0}},
 vertexShader:`
  attribute vec3 tint,param;
  varying vec3 co,uvm,pos;
  void main(){
   co=tint;uvm=param;pos=position;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  }`,fragmentShader:`
  uniform sampler2D noiseMap;
  uniform float time;
  varying vec3 co,uvm,pos;
  float hash(vec2 cell){
   vec3 p=fract(cell.xyx*vec3(.1031,.103,.0973));
   p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
  }
  void main(){
   if(cameraPosition.y<0.&&pos.y<-.02)discard;
   vec3 view=cameraPosition-pos;
   float d=length(view);
   vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
   vec3 c=co;
   if(uvm.z>1.5){
     vec2 grid=uvm.xy;
     vec2 f=fract(grid);
     float seam=smoothstep(.022,.073,min(abs(f.x-f.y),abs(1.-f.y-f.x)));
     float arc=pow(max(0.,1.-abs(dot(n,normalize(view)))),2.);
     c*=.13+.58*seam+.45*hash(floor(grid))+.42*arc;
     c+=vec3(.77,.15,.64)*pow(.5+.5*sin(grid.y*1.3-time*1.4),6.);
     c+=vec3(.66,.51,.63)*step(.937,f.y);
   }else if(uvm.z>.5){
     vec2 grid=uvm.xy*vec2(.75,.497);
     vec2 f=fract(grid);
     float office=hash(floor(grid/vec2(3.,1.)));
     float lamp=hash(floor(grid));
     float lit=step(.59,.68*office+.32*lamp);
     float glass=step(.098,f.x)*step(.17,f.y)*step(f.y,.9);
     float fade=clamp(fwidth(grid.x)*.45,0.,1.);
     vec3 warm=mix(vec3(1.,.51,.17),vec3(.63,.87,1.),step(.52,office));
     c=co*(.14+.19*lamp+.38*glass*lit+.32*pow(abs(n.x),3.));
     c+=warm*mix(lit*glass*(.11+.66*lamp),.065,fade);
     c+=co*.42*smoothstep(.93,.98,f.y);
   }else{
     float grain=texture2D(noiseMap,(pos.xz+pos.y*.76)*.043).g;
     c*=mix(.74+.44*grain,1.,smoothstep(.5,1.4,max(c.x,max(c.y,c.z))));
   }
   float haze=smoothstep(120.,890.,d);
   c=mix(c,vec3(.032,.027,.089)*(1.-.5*smoothstep(0.,177.,pos.y)),haze);
   gl_FragColor=vec4(c,1.);
  }`})
}
function ring(b,p,h,r,w,col,n=48){
 for(let i=0;i<n;i++){
   const a=i*TAU/n,z=(i+1)*TAU/n
   b.quad(point(p,a,r,h),point(p,z,r,h),point(p,z,r,h+w),point(p,a,r,h+w),col)
 }
}
function orb(b,p,y,r,col,lit=false){
 const n=40,m=22
 const shell=(i,j)=>point(p,TAU*i/n,r*Math.sin(Math.PI*j/m),y-r*Math.cos(Math.PI*j/m))
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   b.quad(shell(i,j),shell(i+1,j),shell(i+1,j+1),shell(i,j+1),col,lit?2:-1,i+1,j+1,i,j)
 }
}
function pearl(b,g,p){
 const shaft=[.39,.36,.64]
 for(let i=0;i<3;i++){
   const a=TAU*i/3+.32
   const foot=point(p,a,34,0),hub=point(p,a,4.7,53)
   b.beam(foot,hub,3.3,shaft,12,2.32)
   b.beam(point(p,a,37,0),point(p,a,7.1,53),.55,pink)
   b.beam(point(p,a,4,0),point(p,a,4,129),2.45,shaft,12,1.7)
   b.beam(point(p,a,6.23,12),point(p,a,5.74,119),.44,[1.23,.59,2.3])
   for(let j=0;j<2;j++)orb(b,point(p,a,4.3,0),77+i*4.7+j*15,3.44,pink)
 }
 for(let [y,r] of [[51,19.6],[121,14.3],[155,5.95]]){
   orb(b,p,y,r,[1.78,.029,.38],true)
   ring(b,p,y-.074*r,r*1.035,.155*r,[.078,.021,.14])
   for(let h of [-.082,.072])ring(b,p,y+h*r,r*1.045,.035*r,[3.4,1.3,2.2])
   for(let j=0;j<60;j++){
     const a=j*TAU/60
     b.beam(point(p,a,r*1.05,y-.052*r),point(p,a,r*1.05,y+.04*r),.134,white,4)
   }
   g.flare(off(p,0,y),[1.2,.024,.14],5*r)
 }
 for(let [h,k,r,t,c] of [[131,151,4.8,2.2,shaft],[159,176,2,.92,white],[176,189,.96,.46,pink],[189,201,.45,.08,white]]){
   b.beam(off(p,0,h),off(p,0,k),r,c,12,t)
 }
 for(let i=0;i<10;i++)ring(b,p,160+i*2,2.2-i*.104,.63,pink,18)
 g.flare(off(p,0,201),vermilion,7)
}
function spiral(b,g,p){
 // Tapered, twisting triangular plan with rounded corners.
 const section=(i,j,rim=0)=>{
   const f=j/78,t=i*TAU/42,a=t+2.09*f
   const radius=(29-13*f)*(1+.105*Math.cos(t*3))+rim
   return point(p,a,radius,3*j+Math.max(0,j-73)*1.86*Math.sin(t))
 }
 for(let i=0;i<42;i++)for(let j=0;j<78;j++){
   const a=section(i,j),u=section(i+1,j),v=section(i+1,j+1),w=section(i,j+1)
   b.quad(a,u,v,w,j>71?[.11,.95,1.62]:[.033,.18,.44],1,4*i+4,3*j+3,4*i,3*j)
   if(i%7===0)b.beam(section(i,j,.26),section(i,j+1,.26),.244,cyan,4)
   if(j%9===0||j===77){
     const h=j===77?j+1:j
     b.beam(section(i,h,.19),section(i+1,h,.19),j===77?.54:.21,j===77?white:cyan,4)
   }
 }
 g.flare(off(p,0,231),cyan,22)
}
function financial(b,p){
 // Recessed glass between two sloping corner columns and an open trapezoidal crown.
 for(let i=0;i<2;i++){
   const dir=i?1:-1
   const q=(h,x,z=1)=>off(p,x,h,z*dir*(23-h*.076))
   for(let j=0;j<2;j++){
     const s=j?1:-1
     b.quad(q(0,0),q(0,26*s),q(155,18*s),q(155,0),[.048,.127,.44],1,22,155)
     b.quad(q(0,26*s),q(0,26*s,0),q(155,18*s,0),q(155,18*s),[.029,.124,.34],1,19,155)
     b.beam(q(0,26*s),q(155,18*s),.5,cyan)
     b.beam(q(155,18*s),q(183,16*s),.5,white)
     b.quad(q(155,9*s),q(155,18*s),q(183,16*s),q(183,14*s),[.051,.22,.61],1,7,28)
     b.quad(q(155,9*s),q(183,14*s),q(183,14*s,0),q(155,9*s,0),[.27,.53,1.3])
     b.beam(q(155,9*s),q(183,14*s),.48,white)
   }
   b.beam(q(155,-11),q(155,11),.44,cyan)
 }
 b.box(off(p,0,185.6),33,6,19,[.09,.34,.95])
 b.box(off(p,0,188.6),33.2,.7,19.2,white)
}
function jinmao(b,p){
 for(let i=0,y=0;i<12;i++){
   const r=20-1.22*i,h=23-i*1.6
   for(let j=0;j<8;j++){
     const a=TAU*j/8,u=point(p,a,r,y),w=point(p,a+TAU/8,r,y)
     b.quad(u,w,off(w,0,h),off(u,0,h),[.39,.25,.121],1,r*.77,h)
     b.beam(u,off(u,0,h),.42,[1.53,.91,.41])
   }
   ring(b,p,y+h-.8,r+.5,.93,amber,8)
   y+=h
 }
 b.beam(off(p,0,155),off(p,0,166),6,[.86,.46,.18],8,.82)
 b.beam(off(p,0,165),off(p,0,179),.65,white,8,.17)
}

// The Bund. Repeated bays share a lit limestone cornice, but each building
// has its own frontage, roof profile and window spacing.
function bund(scene,b,g){
 const limestone=[.83,.51,.24],stone=[.52,.287,.13],rim=[2.19,1.12,.33],dark=0x181521
 const clock=canvasTex(512,512,c=>{
   c.fillStyle='#ffe7a3';c.fillRect(0,0,512,512)
   c.translate(256,256)
   c.fillStyle='#19122b';c.strokeStyle='#19122b'
   for(let i=0;i<60;i++){
     c.rotate(TAU/60);c.fillRect(i%5?-3:-8,-240,i%5?6:16,i%5?14:45)
   }
   for(const [a,len,w] of [[8.3/12,127,23],[.3,183,14]]){
     c.save();c.rotate(TAU*a);c.fillRect(-w/2,-len,w,len+35);c.restore()
   }
   c.beginPath();c.arc(0,0,20,0,TAU);c.fill()
 })
 const dial=new T.CircleGeometry(4.33,64),face=new T.MeshBasicMaterial({map:clock,color:new T.Color(2.1,2.1,2.1)})
 for(let i=0;i<8;i++){
   const x=275+49*i,h=[26,21,25,29,24,23,33,26][i],p=v(x,0,37)
   b.box(off(p,0,h/2),47,h,31,stone)
   for(let side of [-1,1]){
     const front=rot(p,side>0?Math.PI:0)
     for(let row=0;row<4;row++)for(let j=-5;j<=5;j++){
       const q=off(front,j*4.08,h*(.15+.214*row),15.62)
       b.box(q,2.24,h*.156,.33,dark)
       b.face(off(q,0,0,.19),1.87,h*.138,(j+row+i)%4?[.18,.096,.036]:[1.5,.82,.34])
       b.box(off(q,0,0,.231),.088,h*.132,.11,dark)
       b.box(off(q,0,.64,.228),1.88,.12,.11,dark)
       b.box(off(q,0,-h*.078,.29),2.53,.37,.69,limestone)
     }
     for(let j=-6;j<6;j++){
       const q=off(front,(j+.5)*4.08,0,16.23)
       b.beam(off(q,0,h*.28),off(q,0,h*.86),.73,limestone,10,.54)
       b.box(off(q,0,h*.845),1.52,.55,1.62,rim)
       b.box(off(q,0,h*.286),1.76,.77,1.68,limestone)
       b.box(off(q,0,h*.536,.591),.16,h*.46,.12,rim)
     }
   }
   for(let y of [1,h*.255,h*.89,h,h+.91]){
     b.box(off(p,0,y),48.3,.61,35,limestone)
     b.box(off(p,0,y+.3),48.4,.14,35.1,rim)
   }
   if(i===2){
     for(let [y,r,t,c] of [[27,14,5,limestone],[32,12,4,stone],[36,12.3,.47,amber]])b.beam(off(p,0,y),off(p,0,y+t),r,c,36)
     for(let j=0;j<20;j++){
       const a=j*TAU/20
       b.beam(point(p,a,12,30),point(p,a,12,36),.48,rim,7)
     }
     orb(b,p,36,11.7,[.084,.24,.22])
     ring(b,p,37,12,.61,amber)
     b.beam(off(p,0,47),off(p,0,52),1.83,limestone,12,1)
     b.beam(off(p,0,52),off(p,0,57),.18,amber)
   }else if(i===3){
     const q=off(p,0,0,-5)
     b.box(off(q,0,39),19,19,18,limestone)
     b.box(off(q,0,54),13,15,13,stone)
     for(let j=0;j<4;j++){
       const a=rot(q,j*TAU/4)
       for(let k=-2;k<=2;k++){
         b.box(off(a,k*2.81,39,9.08),1.64,12,.31,dark)
         b.box(off(a,k*2.81,39,9.31),.24,11,.12,rim)
       }
       b.beam(off(a,0,54,6.58),off(a,0,54,6.92),4.84,dark,48)
       const m=new T.Mesh(dial,face),o=off(a,0,54,6.99)
       m.position.set(o.x,o.y,o.z);m.rotation.y=j*TAU/4;scene.add(m)
     }
     for(let y of [47,48,60,61])b.box(off(q,0,y),y<50?21:15,.63,y<50?21:15,rim)
     b.beam(off(q,0,61),off(q,0,67),9,0x305251,4,4)
     b.beam(off(q,0,67),off(q,0,75),.23,rim)
     g.flare(off(q,0,75),amber,4)
   }else if(i===6){
     for(let j=0;j<13;j++)b.box(off(p,0,h+2+j*1.3),25-j*1.77,1.41,25-j*1.77,[.022,.51,.31])
     b.beam(off(p,0,h+18),off(p,0,h+24),.21,amber)
   }
 }
}
function cruise(b,g,p){
 b.box(p,8,1.3,45,0x151d32)
 for(let i=0;i<3;i++){
   const q=off(p,0,1.4+i*2.33,i*1.4),len=41-i*6
   b.box(q,7.8,2.35,len,[.017,.031,.11])
   for(let side of [-1,1]){
     for(let j=-len*.45;j<len*.45;j+=1.84)b.box(off(q,side*3.93,.18,j),.06,1.33,1.52,i===1?pink:amber)
     b.box(off(q,side*4,1.16),.18,.23,len,cyan)
   }
   b.box(off(q,0,1.21),8.41,.21,len+.7,white)
 }
 b.beam(off(p,0,7),off(p,0,12),.22,amber)
 g.flare(off(p,0,12),pink,4)
}
// Lower waterfront buildings break up the bases of the landmark towers.
// Towers beyond the road form a second, softer layer in the haze.
function waterfront(b){
 const random=rng(4118)
 function block(x,n,w,h,d,glow,distant=false){
   const p=v(x,0,-n),c=distant?[.054,.064,.14]:[.07,.14,.27]
   for(let side=0;side<4;side++){
     const a=rot(p,side*TAU/4),r=(side%2?d:w)/2,z=(side%2?w:d)/2
     const l=off(a,-r,0,z),m=off(a,r,0,z)
     b.quad(l,m,off(m,0,h),off(l,0,h),c,1,r*2,h)
     if(!distant){
       for(let i=0;i<r*2;i+=3)b.box(off(l,i,h*.5,.12),.27,h,.34,steel)
       for(let y=1;y<h-1;y+=4.2)b.box(off(a,0,y,z+.14),r*2,.19,.34,glow)
     }
   }
   b.box(off(p,0,h),w+.5,.39,d+.5,glow)
   b.box(off(p,0,h+1.12),w*.58,2,d*.72,steel)
   if(distant&&random()>.48)b.beam(off(p,0,h),off(p,0,h+9),.15,pink)
 }
 for(const [x,n,w,h,d,c] of [
    [-111,285,39,23,29,amber],[-62,284,51,13,30,pink],[-30,318,19,28,18,indigo],
    [45,282,45,19,27,cyan],[99,287,60,31,39,indigo],[166,286,66,22,34,amber],[220,281,37,19,25,cyan],
    [-64,418,68,21,34,cyan],[-131,359,33,71,31,indigo],
 ])block(x,n,w,h,d,rgb(c,.41))
 for(let j=0;j<39;j++){
   const x=j*34-590
   const h=25+random()*87,w=19+random()*13
   const trim=rgb([pink,cyan,amber,indigo][j%4],.59)
   if(x<-24)block(x,486+random()*128,w,h,26,trim,true)
   if(x>95)block(x,-539-random()*65,w,h,23,trim,true)
   if(x>368)block(x+217,-128-random()*100,w,h*.79,25,trim,true)
   if(x>0)block(x+786,-26-random()*19,w,h*.76,25,trim,true)
 }
}
function river(b,g,rand){
 waterfront(b)
 for(let [x,n] of [[-65,108],[78,187],[451,86],[306,198],[620,145],[763,95]]){
   cruise(b,g,rot(v(x,-1.68,-n),Math.PI/2))
 }
 for(let z of [-30,-257]){
   const dir=z===-30?1:-1
   for(let j=-20;j<48;j++){
     // Gaps for both bridge decks and the curved Bund shortcut.
     if(j===0||j===29||j===30||z===-30&&j===27)continue
     const p=v(j*24,0,z)
     b.box(off(p,0,-2),24.03,4,1.22,0x313042)
     b.box(off(p,0,-.63),24,.32,1.45,dir>0?amber:cyan)
     b.box(off(p,0,-.5,dir*5.5),24,.78,11,0x434960)
     b.box(off(p,0,.54),.13,1.1,.16,0x667788)
     b.box(off(p,0,1),24,.11,.13,dir>0?amber:white)
     b.beam(off(p,0,0,dir*2),off(p,0,6.7,dir*2),.13,steel)
     b.box(off(p,0,6.8,dir*2),.47,.82,.47,amber)
     g.flare(off(p,0,6.86,dir*2),rgb(amber,.64),5)
   }
 }
 for(let j=0;j<58;j++){
   const x=j*28-430,h=28+rand()*67
   if(x>-123&&x<248||x>657&&x<785)continue
   const q=v(x,0,-(281+rand()*9))
   const r=9+rand()*4
   for(let i=0;i<4;i++){
     let side=rot(q,i*TAU/4)
     b.quad(off(side,-r,0,r),off(side,r,0,r),off(side,r,h,r),off(side,-r,h,r),[.055,.075,.155],1,2*r,h)
     b.beam(off(side,-r,h,r),off(side,r,h,r),.318,[cyan,indigo,amber,pink][j%4],4)
   }
 }
}
// The return crossing uses twin red cable towers.
function crossing(b,g,track){
 for(let s of [3234,3307]){
   for(let side of [-1,1]){
     const p=track.at(s,side*11.85)
     b.beam(off(p,0,-3),off(p,-side*4.6,53),1.81,0xd42122,8,1.1)
     b.beam(off(p,0,0,1.82),off(p,-side*4.61,53,1.06),.28,vermilion)
     for(let i=0;i<10;i++)for(const dir of [-1,1]){
       const a=track.at(s+(8+3*i)*dir,side*9.51,.64),z=off(p,-side*(2.44+i*.21),27+2.62*i)
       b.beam(a,z,.103,i%3===0?amber:[.81,.61,.39],5)
     }
     g.flare(off(p,-side*4.56,53),vermilion,6)
   }
   for(const y of [14.5,44]){
     b.box(track.at(s,0,y),y<20?21:17,1.88,1.7,0xe12024)
     b.box(track.at(s,0,y-.94),y<20?21:17,.18,1.79,amber)
   }
 }
}
function laneSigns(scene,track,fixed){
 for(let [s,title,en] of [[268,'陆 家 嘴','LUJIAZUI'],[3117,'杨 浦 大 桥','YANGPU BRIDGE'],[3333,'外　滩','THE BUND'],[4512,'豫　园','YUYUAN'],[5516,'南 京 东 路','EAST NANJING RD']]){
   const map=canvasTex(1024,256,c=>{
     c.fillStyle='#092c69';c.fillRect(0,0,1024,256)
     c.lineWidth=7;c.strokeStyle='#e0f7ff';c.strokeRect(10,10,1004,236)
     c.fillStyle='#eefdff';c.textAlign='center';c.textBaseline='middle'
     c.font='900 126px Microsoft YaHei,sans-serif';c.fillText(title,512,91,648)
     c.font='600 52px Arial';c.fillText(en,512,198,730)
     for(let x of [86,938]){
       c.fillRect(x-7,61,14,96)
       c.beginPath();c.moveTo(x-33,126);c.lineTo(x,167);c.lineTo(x+33,126);c.stroke()
     }
   })
   const p=track.at(s,0,7.75)
   const sign=new T.Mesh(new T.PlaneGeometry(11.4,2.85),new T.MeshBasicMaterial({map,color:new T.Color(1.45,1.52,1.75)}))
   sign.position.set(p.x,p.y,p.z);sign.rotation.y=p.yaw;scene.add(sign)
   fixed.box(off(p,0,0,-.31),20,.53,.45,steel)
   for(let side of [-1,1]){
     fixed.box(track.at(s,side*9.96,3.9),.27,8.45,.35,steel)
     fixed.box(track.at(s,side*9.96,5.71),.38,3.05,.39,cyan)
   }
 }
}
function oldTown(b,g,p){
 b.box(off(p,0,5,-6),17.8,10,12,0x5a1e12)
 for(let y of [4.1,9.94]){
   b.box(off(p,0,y,-3.9),18.32,.36,12.8,0x16172c)
   for(let j=-9;j<9;j++){
     const roof=x=>off(p,x,y+.15+.98*(x/9)**4,2.68)
     const peak=x=>off(p,x,y+3.1+.25*(x/9)**4,-4)
     b.quad(roof(j),roof(j+1),peak(j+1),peak(j),0x27363d)
     b.beam(roof(j),roof(j+1),.093,amber)
     b.beam(roof(j),peak(j),.081,0x977453)
   }
   for(let j=-8;j<=8;j+=4){
     const q=off(p,j,y-1.76,.14)
     b.box(q,3.27,2.53,.22,[1.7,.459,.052])
     for(let k=-4;k<=4;k++)b.box(off(q,k*.36,0,.19),.061,2.54,.12,0x391811)
     for(let k=-1;k<=1;k++)b.box(off(q,0,k*.81,.17),3.3,.081,.19,0x391811)
     b.beam(off(q,0,y>5?-3.61:-2.5,1.87),off(q,0,1.78,1.87),.181,0x912013)
     const lamp=off(q,1.12,.85,2.29)
     b.beam(lamp,off(lamp,0,1),.029,amber)
     for(let d of [-1,1])b.beam(lamp,off(lamp,0,d*.54),.475,vermilion,12,.24)
     b.box(off(lamp,0,-.61),.12,.42,.12,amber)
     g.flare(lamp,[.77,.07,.012],3.4)
   }
 }
}
function commercial(b,g,p,rand,large){
 const width=18.5,h=large?28+rand()*63:15+rand()*24
 const accent=[cyan,pink,indigo,white,vermilion,amber][Math.floor(rand()*6)]
 b.box(off(p,0,h/2,-7.7),width,h,15,rgb(large?0x8295d2:0xffceab,.54+rand()*.46),40+Math.floor(rand()*4))
 b.box(off(p,0,h,-7.7),width+.22,.29,15.3,accent)
 for(let j=0;j<3;j++){
   let q=off(p,j*6.13-6.13,2.44,.14)
   b.face(q,6,4.8,[.76,.77,.89],45+Math.floor(rand()*4))
   b.box(off(q,-3,0,.05),.17,5,.28,steel)
 }
 b.box(off(p,0,5,.21),18.8,.28,.82,steel)
 b.box(off(p,0,5.11,.665),18.67,.088,.08,accent)
 if(large){
   for(let i of [-9,9])b.box(off(p,i,h*.5+3,0),.23,h-6,.32,accent)
   if(rand()<.47)b.face(off(p,0,11,.14),13,7,[1.7,1.7,1.7],16+Math.floor(rand()*16))
 }else{
   for(let y=9;y<h;y+=4.8)b.box(off(p,0,y,.04),width,.19,.39,0xd69961)
   const q=off(p,-6,10.3,1.87)
   b.box(q,.27,8.7,3.35,ink)
   const id=Math.floor(rand()*16)
   for(const side of [-1,1]){
     const t=rot(off(q,side*.16),side*Math.PI/2)
     b.face(t,3.18,8.45,[2.5,2.5,2.5],id)
   }
   b.box(off(q,0,0,1.7),.29,8.69,.09,accent)
   g.flare(off(q,0,0,2),rgb(accent,.15),4,12)
   b.face(off(p,2.75,6.89,.15),11.8,2.95,[2.2,2.2,2.2],16+Math.floor(rand()*16))
 }
}
function light(b,g,p,side,c){
 b.beam(p,off(p,0,6.71),.105,steel,7,.082)
 const q=off(p,-side*1.74,7.31)
 b.beam(off(p,0,6.31),q,.099,steel)
 b.box(q,1.81,.115,.37,c)
 g.flare(off(q,0,-.1),rgb(c,.47),4,2.92)
 b.box(off(p,0,4.3),.25,2.53,.25,c)
}
export function shanghai(scene,track,mat,glowMat,start,noise){
 const rand=rng(31010),{len,at}=track
 const skyline=skylineMaterial(noise),g=new Batch()
 // Keep the two banks separate so the GPU can skip the detailed facades
 // behind the camera, including in the reflection and rear-view passes.
 const pudong=new Batch(),puxi=new Batch(),water=new Batch()
 pearl(pudong,g,v(-83,0,-357))
 spiral(pudong,g,v(73,0,-348))
 financial(pudong,rot(v(148,0,-375),-.17))
 jinmao(pudong,v(215,0,-326))
 bund(scene,puxi,g);river(water,g,rand);crossing(water,g,track)
 scene.add(pudong.mesh(skyline),puxi.mesh(skyline),water.mesh(skyline),g.mesh(glowMat))
 const fixed=new Batch(),lights=new Batch()
 for(const [z,far] of [[-257,-1400],[-30,1300]]){
   fixed.quad(v(-980,-.18,z),v(1920,-.18,z),v(1920,-.18,far),v(-980,-.18,far),0x20263b)
 }
 start(fixed,lights)
 laneSigns(scene,track,fixed)
 buildFeatures(scene,fixed,lights,track)
 scene.add(fixed.mesh(mat),lights.mesh(glowMat))
 const chunks=[]
 const count=Math.ceil(len/96),stride=len/count,step=stride/24
 // Leave room for neighbouring hairpins, ramps and bypasses.
 const paths=track.pts.filter((_,i)=>i%5===0)
 for(const cut of track.cuts)for(let d=0;d<cut.span;d+=4)paths.push(cut.at(d))
 const plots=[]
 function free(p){
   if(paths.some(t=>(p.x-t.x)**2+(p.z-t.z)**2<22**2))return false
   if(plots.some(t=>(p.x-t.x)**2+(p.z-t.z)**2<18.7**2))return false
   if(p.z>-257&&p.z<21||p.x>221&&p.x<644&&p.z>13&&p.z<59)return false
   if(p.z>-410&&p.z<-257&&p.x>-132&&p.x<250)return false
   plots.push(p)
   return true
 }
 for(let i=0;i<count;i++){
   const parts=new Batch(),lightFX=new Batch()
   for(let j=0;j<24;j++){
     const s=i*stride+j*step,t=s+step,k=track.area(s)
     const riverfront=s<292||s>3185&&s<3465||k===4&&s<3920
     for(const side of [-1,1]){
       if(fork(track,s,side,step))continue
       const neon=k===5?vermilion:k===4?amber:k===6?pink:s<300?cyan:k===3?vermilion:side<0?indigo:cyan
       const q=(u,x,y)=>at(u,side*x,y)
       const strip=(x,y,a,h,c)=>parts.quad(q(s,x,y),q(t,x,y),q(t,a,h),q(s,a,h),c)
       strip(8.8,-.82,8.8,.32,steel)
       strip(8.8,.32,riverfront?10.4:15,.32,0x374260)
       strip(8.76,.23,8.76,.28,neon)
       strip(8.95,.87,8.95,.957,0x97aac0)
       parts.box(q(s,8.95,.62),.14,.73,.14,steel)
       if(riverfront)strip(9.04,-2.94,9.04,.15,ink)
       if((j+i*24)%7===1&&Math.abs(s-11)>8)light(parts,lightFX,q(s,9.54,0),side,s<300?white:k<3?cyan:amber)
       if(j%3===0){
         const p=q(s,8.79,.47)
         parts.box(p,.12,.31,.21,neon);lightFX.flare(p,rgb(neon,.23),1.48)
       }
       curveBarrier(parts,lightFX,track,s,t,side)
       if(!riverfront&&j%5===1&&!fork(track,s,side,23)){
         const p=rot(q(s,14,0),-side*Math.PI/2)
         if(free(off(p,0,0,-8))){
           if(k===5)oldTown(parts,lightFX,p)
           else commercial(parts,lightFX,p,rand,k<4)
         }
       }
     }
   }
   const blocks=parts.mesh(mat),flares=lightFX.mesh(glowMat)
   scene.add(blocks,flares)
   chunks.push({s:(i+.5)*stride,blocks,flares})
 }
 return {
   update(cam,s,time){
     skyline.uniforms.time.value=time
     for(const part of chunks){
       const d=delta(part.s-s,len),ball=part.blocks.geometry.boundingSphere
       part.blocks.visible=part.flares.visible=(d>-184&&d<452)||ball.center.distanceToSquared(cam.position)<(ball.radius+143)**2
     }
   },
   dispose(){skyline.dispose()}
 }
}
