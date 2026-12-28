import * as T from 'three'
import {builder} from './bike'
import {canvasTex} from './textures'
import {gear} from './race'

// Rider-space model. The head follows the road and the bike can roll independently underneath.
export function cockpit(day,player){
 const rig=new T.Group(),chassis=new T.Group()
 rig.add(chassis);rig.visible=false
 const rear=new T.WebGLRenderTarget(448,164,{type:T.HalfFloatType})
 const rearCam=new T.PerspectiveCamera(38,448/164,.12,980)
 const mirror=new T.MeshBasicMaterial({map:rear.texture,color:new T.Color(.7,.83,.95)})
 const {ball,box,rod,tube,add,finish}=builder()
 const paint=(color,metalness=.35,roughness=.46)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const steel=paint(0x949ba3,.87,.26),black=paint(0x0b1018,.58,.34),rubber=paint(0x0a0c10,.05,.73)
 const gold=paint(0xc88229,.83,.25),shell=paint(player?0x087bd2:0xe9112f,.62,.24)
 const leather=paint(0x161b22,.12,.52),white=paint(0xbbc4cb,.29,.34)
 const live=color=>new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(2.8)})
 const red=live(0xff1333),aqua=live(0x23dfff)
 const carbon=paint(0x232734,.51,.34)
 const weave=canvasTex(128,128,c=>{
   c.fillStyle='#414246';c.fillRect(0,0,128,128)
   for(let i=0;i<32;i++)for(let j=0;j<32;j++){
     c.fillStyle=(i+j)%4<2?'#aaaaaa':'#595959';c.fillRect(i*4,j*4,4,3)
   }
 },true)
 weave.repeat.set(4,4);carbon.bumpMap=weave;carbon.bumpScale=.0006
 const tilt=-.39
 // Wraparound windscreen with fine moulded rim and inset mounts.
 const screen=new T.Shape()
 screen.moveTo(-.342,-.347);screen.bezierCurveTo(-.314,-.208,-.273,-.117,-.183,-.10)
 screen.bezierCurveTo(-.096,-.084,.096,-.084,.183,-.10)
 screen.bezierCurveTo(.273,-.117,.314,-.208,.342,-.347)
 const lip=screen.getPoints(17)
 const point=p=>[p.x,p.y,-.686-.29*p.y+.42*p.x*p.x]
 const glass=new T.ShapeGeometry(screen,17),pos=glass.attributes.position
 for(let i=0;i<pos.count;i++)pos.setZ(i,point({x:pos.getX(i),y:pos.getY(i)})[2])
 glass.computeVertexNormals()
 add(new T.MeshBasicMaterial({color:day?0x51465c:0x274361,transparent:true,opacity:.16,side:T.DoubleSide,depthWrite:false}),glass)
 tube(black,lip.map(point),.0027,60)
 tube(steel,lip.map(p=>point({x:p.x,y:p.y+.002})),.00095,60)
 const dash=canvasTex(512,224,()=>{})
 dash.generateMipmaps=false;dash.minFilter=T.LinearFilter
 const display=new T.MeshBasicMaterial({map:dash,color:new T.Color(1.7,1.7,1.7)})
 box(black,0,-.259,-.584,.275,.145,.058,tilt)
 box(carbon,0,-.252,-.559,.263,.134,.018,tilt)
 add(display,new T.PlaneGeometry(.239,.107).rotateX(tilt),0,-.247,-.547)
 box(black,0,-.180,-.557,.222,.009,.073,-.14)
 for(let s of [-1,1]){
   const pt=(x,y,z)=>[s*x,y,z]
   const pipe=(m,a,b,r,t=r,n=12)=>rod(m,pt(...a),pt(...b),r,t,n)
   const arc=(m,pts,w)=>tube(m,pts.map(a=>pt(...a)),w,20)
   const bolt=(x,y,z,r)=>{
    pipe(steel,[x,y,z],[x,y+.014,z+.006],r,r,8)
    pipe(black,[x,y+.013,z+.006],[x,y+.016,z+.007],r*.54,r*.54,6)
   }
   // Front fairings and mirror stalks.
   arc(carbon,[[.119,-.323,-.53],[.23,-.294,-.587],[.295,-.236,-.58],[.413,-.273,-.536]],.047)
   arc(shell,[[.196,-.255,-.59],[.281,-.198,-.589],[.39,-.211,-.532],[.461,-.282,-.504]],.017)
   arc(black,[[.236,-.267,-.559],[.31,-.215,-.549],[.432,-.16,-.531]],.013)
   arc(steel,[[.242,-.258,-.548],[.313,-.205,-.541],[.429,-.152,-.522]],.0022)
   ball(black,...pt(.466,-.144,-.546),.106,.057,.038,0,s*.19)
   ball(steel,...pt(.466,-.144,-.533),.098,.051,.032,0,s*.19)
   const glassFace=new T.CircleGeometry(1,48)
   const uv=glassFace.attributes.uv
   for(let k=0;k<uv.count;k++)uv.setXY(k,.5-s*.185-(uv.getX(k)-.5)*.55,.10+.80*uv.getY(k))
   add(mirror,glassFace.scale(.094,.046,1).rotateZ(s*.19),...pt(.454,-.141,-.499))
   arc(shell,[[.37,-.156,-.538],[.445,-.096,-.55],[.533,-.094,-.56]],.0045)
   // Triple clamp, adjusters, hydraulic hoses and switchgear.
   pipe(black,[0,-.349,-.431],[.156,-.306,-.417],.043,.044)
   pipe(steel,[.103,-.346,-.43],[.161,-.304,-.424],.046,.042)
   pipe(gold,[.154,-.378,-.455],[.154,-.289,-.403],.034)
   pipe(black,[.154,-.292,-.405],[.154,-.28,-.4],.029,.029,12)
   pipe(steel,[.154,-.281,-.4],[.154,-.275,-.397],.021,.021,8)
   bolt(.154,-.275,-.397,.011)
   for(let j=0;j<3;j++)bolt(.051+j*.032,-.307+j*.009,-.407,.007)
   pipe(steel,[.149,-.303,-.426],[.369,-.286,-.355],.017)
   pipe(rubber,[.236,-.296,-.407],[.374,-.283,-.353],.024)
   for(let j=0;j<2;j++)arc(j?black:rubber,[[.015,-.358,-.389],[.112,-.26+j*.016,-.456],[.184,-.275,-.482],[.248,-.272,-.424]],.0045)
   arc(steel,[[.21,-.276,-.425],[.255,-.255,-.468],[.376,-.253,-.438],[.395,-.253,-.412]],.006)
   box(black,...pt(.228,-.278,-.4),.058,.065,.078,-.38,s*.19)
   box(s>0?red:aqua,...pt(.228,-.252,-.374),.031,.014,.013,-.44)
   bolt(.217,-.267,-.369,.005)
   // Padded gauntlet, individual knuckle shells, leather seams and sleeve.
   pipe(leather,[.485,-.427,-.135],[.317,-.285,-.356],.094,.068,22)
   pipe(shell,[.371,-.326,-.275],[.35,-.312,-.304],.078,.076,22)
   pipe(white,[.356,-.316,-.295],[.35,-.312,-.302],.079,.078,22)
   ball(leather,...pt(.318,-.284,-.368),.077,.062,.078,-.42,s*.13)
   ball(carbon,...pt(.318,-.24,-.343),.064,.029,.055,-.35,s*.13)
   arc(white,[[.268,-.247,-.337],[.299,-.217,-.329],[.356,-.224,-.307]],.003)
   for(let j=0;j<4;j++){
     const x=.27+j*.027,h=.229+Math.abs(j-1)*.005,z=.39-j*.01
     ball(leather,...pt(x,-h,-z),.017,.029,.043,-.48)
     ball(black,...pt(x,-h+.017,-z+.009),.014,.016,.025,-.33)
     ball(j===0?shell:steel,...pt(x,-h+.029,-z+.008),.008,.004,.012)
   }
 }
 ball(black,0,-.344,-.397,.055,.038,.043)
 box(steel,0,-.313,-.378,.026,.015,.016,-.42)
 chassis.add(finish())
 let last=''
 function update(cam,p,time){
   rig.visible=true;rig.position.copy(cam.position);rig.quaternion.copy(cam.quaternion)
   const zoom=Math.tan(cam.fov*Math.PI/360)/.70
   chassis.position.set(-.035*p.steer,-.26*(zoom-1)+.012*p.acc/28+.002*Math.sin(time*57)*p.v/80,0)
   chassis.scale.x=Math.min(1,cam.aspect*.72)
   chassis.rotation.set(p.pitch*.28-.013*Number(p.brake),-.043*p.steer,-p.lean*.32)
   const {gear:g,rpm}=gear(p),speed=Math.round(p.v*3.6),bars=Math.floor(rpm*31)
   const key=[speed,g,bars,p.boosting,p.brake].join('/')
   if(key===last)return
   last=key
   const c=dash.image.getContext('2d')
   c.fillStyle='#08131d';c.fillRect(0,0,512,224)
   c.fillStyle='#1e384b';c.fillRect(22,59,468,2);c.fillRect(344,80,2,128)
   for(let j=0;j<31;j++){
     c.fillStyle=j<bars?(j>24?'#ff2937':'#7ae1ff'):'#24394f'
     c.fillRect(24+j*15,36-j*.67,11,15+j*.67)
   }
   c.textAlign='center';c.font='bold 21px Arial';c.fillStyle='#8facc1'
   c.fillText('KM/H',165,205);c.fillText('GEAR',416,205)
   c.fillStyle='#f0f8ff';c.font='italic 900 125px Arial';c.fillText(speed,167,171)
   c.fillStyle=p.brake?'#ff3f50':p.boosting?'#5de5ff':'#ffc04e'
   c.font='italic 900 112px Arial';c.fillText(g,417,170)
   dash.needsUpdate=true
 }
 return {rig,update,rear,rearCam,nextFrame:-1}
}
