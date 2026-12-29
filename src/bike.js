import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {TAU,rng} from './track'
import {Batch,rgb} from './mesh'
import {canvasTex} from './textures'
const V=(...a)=>new T.Vector3(...a),Y=V(0,1,0)
const norm=(x,p)=>Math.sign(x)*Math.abs(x)**p
// Cross sections run along the bike from nose (-Z) to tail.
function hull(rings,n=28,ex=.72){
 let pos=[],uv=[],index=[]
 rings.forEach(([z,y,w,h,x=0],i)=>{
  for(let j=0;j<=n;j++){
   let t=TAU*j/n
   pos.push(x+w*norm(Math.sin(t),ex),y+h*norm(Math.cos(t),ex),z)
   uv.push(j/n,i/(rings.length-1))
   let k=i*(n+1)+j
   if(i&&j)index.push(k-n-2,k-n-1,k,k,k-1,k-n-2)
  }
 })
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(index);g.computeVertexNormals()
 return g
}
export function builder(){
 let parts=new Map()
 function add(m,g,x=0,y=0,z=0){
   if(g.index)g=g.toNonIndexed()
   g.translate(x,y,z)
   if(!parts.has(m))parts.set(m,[])
   parts.get(m).push(g)
 }
 function ball(m,x,y,z,w,h,d,rx=0,rz=0){
   add(m,new T.SphereGeometry(1,24,16).scale(w,h,d).rotateX(rx).rotateZ(rz),x,y,z)
 }
 function box(m,x,y,z,w,h,d,rx=0,rz=0){
  add(m,new T.BoxGeometry(w,h,d).rotateX(rx).rotateZ(rz),x,y,z)
 }
 function rod(m,a,b,r,t=r,n=12){
   let u=V(...a),v=V(...b),diff=v.clone().sub(u)
   const geom=new T.CylinderGeometry(t,r,diff.length(),n)
   geom.applyQuaternion(new T.Quaternion().setFromUnitVectors(Y,diff.normalize()))
   u.lerp(v,.5);add(m,geom,u.x,u.y,u.z)
 }
 function tube(m,points,r,n=14){
   add(m,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a))),n,r,7,false))
 }
 function ring(m,x,y,z,r,t,axis='x',arc=TAU){
   let g=new T.TorusGeometry(r,t,9,52,arc)
   if(axis==='x')g.rotateY(Math.PI/2)
   add(m,g,x,y,z)
 }
 function finish(){
   const group=new T.Group()
   for(let [m,geos] of parts){
    let geom=mergeGeometries(geos)
    group.add(new T.Mesh(geom,m))
    for(let g of geos)g.dispose()
   }
   return group
 }
 return {ball,box,rod,tube,ring,add,finish}
}
function metal(c,m=.42,r=.31,extras={}){
 return new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,side:T.DoubleSide,...extras})
}
function luminous(c,x=1){return new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(x),side:T.DoubleSide})}
function makeRubber(){
 const map=canvasTex(256,512,(c,w,h)=>{
  c.fillStyle='#b2b2b2';c.fillRect(0,0,w,h)
  for(let i=0;i<43000;i++){
   c.fillStyle='rgba(0,0,0,'+Math.random()*.52+')';c.fillRect(Math.random()*w,Math.random()*h,1,2)
  }
  for(let s of [-1,1])for(let j=-2;j<9;j++){
    c.beginPath();c.moveTo(128+s*12,86*j);c.bezierCurveTo(128+s*36,86*j+28,128+s*53,86*j+32,128+s*103,86*j+66)
    c.lineWidth=7;c.strokeStyle='#121212';c.stroke()
    c.lineWidth=1.5;c.strokeStyle='#e5e5e5';c.stroke()
  }
 },true)
 map.repeat.y=2
 return metal(0x343642,.08,.52,{map,bumpMap:map,bumpScale:.009})
}
function tire(radius,width){
 let pos=[],uv=[],ind=[]
 for(let j=0;j<=64;j++){
   let t=TAU*j/64
   for(let i=0;i<=24;i++){
     let a=(i/24-.5)*Math.PI*1.44,r=radius-.085+.085*Math.cos(a)
     pos.push(Math.sin(a)*width,r*Math.cos(t),r*Math.sin(t));uv.push(i/24,j/64)
     let k=j*25+i
     if(j&&i)ind.push(k-26,k-1,k,k,k-25,k-26)
   }
 }
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(ind);g.computeVertexNormals();return g
}
function patina(day){
 const rand=rng(962)
 const map=canvasTex(512,512,c=>{
   c.fillStyle='#7a7a7a';c.fillRect(0,0,512,512)
   for(let j=0;j<112000;j++){
     c.fillStyle='rgba(245,245,245,'+rand()*.33+')';c.fillRect(512*rand(),512*rand(),1,1.4)
   }
   if(day)return
   for(let i=0;i<2600;i++){
     let x=rand()*512,y=rand()*512,r=.47+rand()**4*2.24
     c.fillStyle='#545454';c.beginPath();c.arc(x,y,r+.5,0,TAU);c.fill()
     c.fillStyle='#f6f6f6';c.beginPath();c.arc(x,y-.39,r,0,TAU);c.fill()
   }
 },true)
 map.colorSpace=T.NoColorSpace
 return map
}
function afterburn(){
 const m=new T.ShaderMaterial({
  uniforms:{clock:{value:0}},blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`
   varying vec2 v;
   uniform float clock;
   void main(){
    v=uv;
    vec3 p=position;
    float t=p.y;
    p.xz*=1.+.13*sin(25.*t+clock*48.)+.08*sin(55.*t+clock*28.);
    p.x+=.014*t*sin(16.*t-clock*32.);
    p.z+=.017*t*cos(11.*t-clock*7.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   uniform float clock;
   varying vec2 v;
   void main(){
    float wave=sin(v.y*38.-clock*65.+sin(v.x*18.84))*.24+.78;
    float power=pow(clamp(1.-v.y,0.,1.),1.52);
    vec3 color=mix(vec3(.02,.18,1.),vec3(.26,1.26,2.3),power);
    gl_FragColor=vec4(color*wave,power);
   }`
 })
 const obj=new T.Mesh(new T.CylinderGeometry(.021,.058,1,24,24,true).translate(0,.5,0),m)
 obj.quaternion.setFromUnitVectors(Y,V(.04,.42,1).normalize())
 return obj
}
export function makeBike(player,glowMat,day,{spec,paint},preview=false){
 const [,base,primary]=paint,fast=spec.code==='V12',nimble=spec.code==='S6',electric=spec.code==='E3'
 let body=metal(base,.54,.19),accent=metal(primary,.38,.21),trim=metal(primary,.35,.22)
 let frame=metal(0x1d2130,.68,.24),carbon=metal(0x101218,.36,.31),alloy=metal(0x898c99,.84,.222)
 let chrome=metal(0xdbdcea,.93,.16),brass=metal(0xd99c3a,.83,.24),black=metal(0x06070c,.08,.48)
 let fabric=metal(0x12141f,.14,.46),leather=metal(0x191a22,.22,.31),white=metal(0xd5dce1,.13,.298),rubber=makeRubber()
 let lens=luminous(0xff0114,4.8),led=luminous(0xff241a,10),glass=metal(0x141b28,.77,.108),head=luminous(0xccf6ff,6)
 const wet=patina(day)
 for(let m of [leather,white,carbon,fabric,glass,body]){
   m.bumpMap=wet;m.bumpScale=m===glass?.00054:.0011
   m.roughnessMap=wet;m.roughness*=1.77
 }
 const {add,rod,box,ball,ring,tube,finish}=builder()
 const root=new T.Group(),lean=new T.Group(),wheels=[]
 root.add(lean)
 for(let front of [false,true]){
   let wheel=builder(),z=front?-.712:.706,h=front?.318:.336,w=front?.068:fast?.143:nimble?.096:.112
   if(electric||fast&&!front){
     wheel.add(carbon,new T.CylinderGeometry(.206,.206,w*1.51,52).rotateZ(Math.PI/2))
     for(let s of [-1,1])wheel.ring(accent,s*w*.8,0,0,.178,.009)
   }
   wheel.add(rubber,tire(h,w))
   let rim=new T.CylinderGeometry(.215,.215,w*1.58,52,1,true).rotateZ(Math.PI/2)
   wheel.add(frame,rim)
   wheel.rod(alloy,[-w-.019,0,0],[w+.019,0,0],.043)
   for(let s of [-1,1]){
    wheel.ring(frame,s*w*.77,0,0,.224,.017)
    wheel.ring(accent,s*w*.87,0,0,.226,.0043)
    wheel.ring(alloy,s*w*.83,0,0,.21,.004)
    const x=s*(w+.009)
    wheel.ring(alloy,x,0,0,front?.128:.113,.017)
    wheel.ring(frame,x,0,0,.084,.014)
    for(let j=0;j<7;j++){
     let t=j*TAU/7,pt=(a,r,o=0)=>[x+o,Math.cos(a)*r,Math.sin(a)*r]
     wheel.rod(frame,pt(t,.031,-s*.014),pt(t+.26,.212,-s*.028),.016,.009,6)
     wheel.rod(frame,pt(t+.02,.069,-s*.02),pt(t-.24,.215,-s*.029),.01,.006,6)
     wheel.rod(alloy,pt(t,.059),pt(t+.08,.113),.008,.013,6)
     for(let l=0;l<3;l++){
      let a=t+l*.3
      wheel.ball(black,...pt(a,front?.128:.113,s*.016),.003,.005,.005)
     }
    }
    rod(chrome,[s*(w+.016),h,z],[s*(w+.055),h,z],.023,.023,6)
    box(accent,s*(w+.02),h+.062,z+.085,.041,.119,.054,.33)
    if(front){
      rod(brass,[s*.091,h+.11,z+.02],[s*.091,.932,-.442],.031,.027)
      rod(alloy,[s*.091,h,z],[s*.091,.54,-.622],.035,.031)
      rod(carbon,[s*.091,.38,z+.021],[s*.091,.708,-.55],.039,.044)
    }else{
      rod(frame,[s*.147,h,z],[s*.14,.41,.075],.034,.078,7)
      rod(alloy,[s*.147,h+.01,z],[s*.14,.33,.15],.011,.023)
      rod(frame,[s*.14,.34,z],[s*.138,.567,.29],.025,.047)
    }
   }
   let obj=wheel.finish();obj.position.set(0,h,z);wheels.push(obj);lean.add(obj)
   for(let i=-5;i<=5;i++){
     let r=h+.033+(.012-Math.abs(i)*.002),a=front?-1.03:-1.17,end=front?.75:.23
     let points=[]
     for(let j=0;j<=10;j++){let e=a+(end-a)*j/10;points.push([i*w*.18,h+r*Math.cos(e),z+r*Math.sin(e)])}
     tube(front?body:carbon,points,w*.12)
   }
 }
 // Engine, frame rails, shock, radiator and foot controls
 box(carbon,0,.427,-.058,.398,.47,.592,.21)
 for(let s of [-1,1]){
  for(let i=0;i<9;i++)box(frame,s*.193,.338+i*.023,-.028,.052,.009,.288)
  rod(frame,[s*.201,.379,.019],[s*.233,.379,.019],.122,.116,32)
  ring(alloy,s*.235,.38,.018,.079,.004)
  for(let z of [-.062,.098])for(let h of [.329,.421])rod(chrome,[s*.23,h,z],[s*.24,h,z],.009,.009,6)
  rod(frame,[s*.214,.465,.17],[s*.18,.815,-.409],.059,.033,7)
  rod(chrome,[s*.205,.328,.212],[s*.315,.328,.212],.013)
  rod(alloy,[s*.194,.568,.155],[s*.222,.321,.214],.021,.014)
  rod(frame,[s*.19,.629,.131],[s*.114,.9,.838],.038,.021)
  rod(frame,[s*.17,.487,.141],[s*.128,.832,.622],.035,.023)
 }
 rod(brass,[0,.4,.32],[0,.81,.19],.025)
 for(let i=0;i<10;i++)add(accent,new T.TorusGeometry(.051,.008,6,21).rotateX(1.25),0,.487+.024*i,.288-.007*i)
 for(let i=0;i<4;i++)tube(alloy,[[i*.065-.09,.53,-.27],[i*.066-.087,.282,-.332],[.073+i*.033,.172,-.106],[.184,.184,.23]],.028)
 for(let h of [.29,.4])rod(alloy,[-.129,h,.164],[-.128,h+.002,.703],.008)
 // Brushed titanium exhaust, tapered carbon cap and recessed outlet
 let end=(z)=>[.253+.046*(z-.21),.19+(z-.21)*.422,z]
 if(!electric){
 for(let [a,z,m,r,w] of [[.2,.36,alloy,.052,.051],[.36,.436,chrome,.052,.094],[.436,.894,alloy,.094,.096],[.894,.983,carbon,.096,.077],[.983,1.002,chrome,.071,.069],[1.002,1.006,black,.056,.056]]){
   rod(m,end(a),end(z),r,w,27)
 }
 for(let z of [.425,.491,.786,.895])rod(chrome,end(z),end(z+.016),.097,.097,28)
 for(let z of [.454,.823])rod(frame,end(z),end(z+.008),.098,.098,28)

 }
 // Sculpted tank, nose, windshield, twin side fairings, undertray
 const shell=(m,p,e)=>add(m,hull(p,32,e))
 shell(body,[[-.59,.81,.002,.003],[-.514,.819,.16,.11],[-.38,.842,.23,.145],[-.24,.849,.255,.158],[-.11,.848,.233,.141],[.042,.787,.151,.072],[.107,.77,.02,.012]])
 shell(carbon,[[-1.003,.768,.016,.024],[-.89,.808,.182,.06],[-.667,.854,.252,.133],[-.548,.829,.223,.094],[-.4,.806,.087,.067]])
 if(!nimble)shell(glass,[[-.899,.86,.108,.018],[-.707,.962,.191,.042],[-.56,1.06,.188,.048],[-.461,1.104,.144,.012]])
 for(let s of [-1,1]){
   const panel=(m,p)=>shell(m,p.map(([z,y,w,h,x])=>[z,y,w,h,x*s]),.62)
   panel(body,[[-.99,.801,.01,.02,.04],[-.808,.839,.103,.076,.155],[-.711,.803,.077,.13,.208],[-.532,.741,.076,.161,.233],[-.359,.647,.05,.209,.24],[-.159,.53,.008,.177,.24]])
   if(!nimble)panel(body,[[-.563,.474,.02,.036,.152],[-.389,.396,.073,.182,.195],[-.218,.253,.053,.119,.202],[.165,.199,.026,.072,.177],[.342,.177,.01,.011,.15]])
   panel(trim,[[-.864,.845,.009,.003,.217],[-.808,.84,.012,.011,.258],[-.712,.812,.012,.021,.284],[-.537,.773,.012,.031,.309],[-.36,.71,.01,.028,.288],[-.21,.635,.007,.002,.258]])
   panel(carbon,[[-.672,.76,.006,.003,.302],[-.53,.659,.012,.065,.31],[-.385,.58,.01,.106,.293],[-.256,.475,.009,.045,.263],[-.238,.459,.008,.002,.257]])
   for(let j=0;j<4;j++)tube(frame,[[s*.314,.674-j*.013,-.528],[s*.305,.651-j*.028,-.436],[s*.292,.637-j*.039,-.37]],.0072)
   for(let j=0;j<3;j++)rod(trim,[s*.259,.202,-.267+j*.049],[s*.259,.306,-.309+j*.049],.014,.014,6)
   for(let point of [[.279,.712,-.666],[.316,.797,-.536],[.24,.25,-.105]])ball(alloy,s*point[0],point[1],point[2],.007,.007,.007)
   tube(frame,[[s*.094,.334,-.68],[s*.107,.606,-.505],[s*.138,.749,-.471]],.009)
   tube(head,[[s*.078,.801,-.976],[s*.17,.833,-.9],[s*.22,.856,-.806]],.015)
   rod(carbon,[s*.186,.952,-.671],[s*.376,1.04,-.58],.014,.02)
   ball(frame,s*.393,1.043,-.572,.088,.041,.045,0,s*.23)
   ball(chrome,s*.393,1.046,-.55,.074,.032,.028)
   rod(alloy,[s*.046,.93,-.44],[s*.362,.89,-.359],.023)
   rod(black,[s*.234,.908,-.39],[s*.365,.883,-.355],.033)
 }
 shell(black,[[.023,.757,.11,.042],[.164,.766,.163,.062],[.325,.782,.202,.054],[.52,.863,.178,.061],[.65,.902,.023,.02]])
 shell(frame,[[.21,.69,.077,.044],[.487,.762,.155,.071],[.71,.835,.174,.092],[.955,.959,.166,.065],[1.014,1.008,.077,.023]])
 shell(body,[[.351,.795,.17,.03],[.552,.874,.229,.058],[.771,.951,.235,.074],[.958,1.013,.21,.057],[1.045,1.054,.182,.021],[1.055,1.053,.024,.004]])
 shell(carbon,[[.406,.843,.078,.012],[.589,.935,.148,.027],[.801,1.009,.126,.033],[.935,1.052,.085,.008]])
 for(let s of [-1,1]){
   tube(trim,[[s*.19,.817,.415],[s*.232,.865,.556],[s*.236,.94,.766],[s*.206,1,.986]],.012)
   tube(carbon,[[s*.197,1.017,1.002],[s*.13,.978,1.018],[s*.033,.954,1.006],[s*.013,.913,.955]],.035)
   let pts=[[s*.193,1.017,1.039],[s*.127,.975,1.052],[s*.04,.956,1.045],[s*.018,.914,.992]]
   tube(lens,pts,.022);tube(led,pts.map(([x,y,z])=>[x,y+.004,z+.017]),.008)
   tube(lens,[[s*.216,1.011,.929],[s*.198,1.005,1.014],[s*.179,.937,.97]],.011)
 }
 if(fast){
   shell(body,[[.77,.938,.19,.09],[1.03,1.01,.22,.087],[1.25,1.046,.073,.046],[1.33,1.05,.012,.012]])
   for(let s of [-1,1]){
     box(carbon,s*.351,.718,-.641,.32,.025,.21,.13,.12*s)
     box(body,s*.49,.756,-.641,.022,.092,.21,.13)
     rod(led,[s*.04,1.039,1.28],[s*.22,1.04,1.02],.013)
     rod(carbon,[s*.14,.87,.79],[s*.253,1.115,1.024],.021)
   }
   box(trim,0,1.126,1.032,.69,.023,.123,-.18)
 }else if(nimble){
   rod(carbon,[0,.795,-.787],[0,.795,-.941],.133,.121,32)
   rod(head,[0,.795,-.942],[0,.795,-.95],.094,.094,32)
   for(let s of [-1,1]){
     rod(trim,[s*.249,.633,-.32],[s*.231,.41,.118],.026)
     rod(trim,[s*.231,.41,.118],[s*.197,.757,.391],.026)
     rod(alloy,[s*.16,.723,.53],[s*.224,.852,1.04],.058,.079)
     rod(black,[s*.224,.852,1.04],[s*.227,.857,1.058],.061)
     rod(led,[s*.07,1.02,1.064],[s*.172,1.02,1.045],.016)
   }
 }else if(electric){
   const neon=luminous(primary,2.1)
   for(let s of [-1,1]){
     box(body,s*.213,.424,.014,.075,.322,.437,.16)
     for(let j=0;j<6;j++)box(carbon,s*.254,.41+j*.025,.021,.018,.012,.29,.15)
     shell(body,[[.43,.48,.024,.04,s*.195],[.66,.583,.085,.14,s*.233],[.89,.677,.071,.115,s*.237],[1.044,.738,.049,.059,s*.23]])
     rod(neon,[s*.26,.524,.523],[s*.278,.761,1.03],.016)
     rod(neon,[s*.214,.949,.953],[s*.227,.679,1.01],.012)
   }
   box(led,0,1.03,1.07,.417,.024,.018)
 }
 if(!preview){
 // Pilot's racing leathers, ankle sliders, boots and knee armor
 ball(fabric,0,.894,.275,.219,.135,.194,-.24)
 for(let s of [-1,1]){
   let hip=[s*.135,.909,.272],knee=[s*.275,.589,-.077],ankle=[s*.257,.441,.314]
   rod(fabric,hip,knee,.137,.097,22)
   ball(fabric,...hip,.115,.13,.13)
   rod(leather,knee,ankle,.1,.062,21)
   ball(carbon,...knee,.105,.117,.106)
   ball(alloy,s*.36,.583,-.103,.034,.068,.052)
   tube(white,[[s*.217,.931,.351],[s*.282,.82,.204],[s*.332,.734,.067],[s*.366,.607,-.041]],.009)
   tube(accent,[[s*.251,.904,.326],[s*.317,.799,.152],[s*.362,.662,-.023]],.016)
   rod(black,[s*.269,.503,.155],ankle,.095,.081)
   rod(accent,[s*.269,.499,.149],[s*.268,.486,.19],.099,.095)
   ball(leather,s*.263,.388,.247,.082,.091,.173,.36)
   ball(black,s*.266,.335,.252,.086,.036,.171,.36)
   ball(frame,s*.268,.401,.362,.069,.058,.058)
   tube(accent,[[s*.335,.421,.301],[s*.306,.426,.395],[s*.26,.419,.419],[s*.209,.428,.391]],.009)
   for(let j=0;j<4;j++)box(carbon,s*.265,.452+j*.018,.386-j*.022,.095,.014,.024,.15)
 }
 shell(leather,[[-.288,1.25,.048,.052],[-.204,1.257,.224,.143],[-.104,1.24,.262,.188],[.009,1.194,.252,.187],[.147,1.114,.194,.151],[.272,.999,.19,.139],[.361,.936,.186,.091],[.422,.907,.094,.05]])
 // Back hump and articulated waist panels
 shell(fabric,[[-.152,1.372,.089,.032],[-.056,1.381,.119,.067],[.079,1.337,.127,.064],[.216,1.227,.096,.044],[.266,1.159,.017,.014]])
 for(let j=0;j<6;j++)tube(frame,[[-.127,1.098-j*.021,.304+j*.016],[0,1.134-j*.021,.309+j*.016],[.127,1.098-j*.021,.304+j*.016]],.009)
 for(let s of [-1,1]){
  let sh=[s*.239,1.244,-.114],el=[s*.38,1.002,.004],hand=[s*.31,.918,-.372]
  rod(fabric,sh,el,.105,.081,21);ball(leather,...el,.091,.088,.092)
  rod(leather,el,hand,.086,.061,22)
  ball(white,s*.246,1.257,-.106,.119,.118,.139,-.32)
  ball(frame,s*.287,1.31,-.114,.084,.076,.112,-.31,s*.25)
  rod(accent,[s*.313,1.16,-.065],[s*.332,1.122,-.048],.1,.097,20)
  rod(white,[s*.336,1.115,-.044],[s*.348,1.089,-.028],.095,.091,20)
  ball(carbon,s*.42,1.018,.021,.063,.069,.065)
  rod(white,[s*.357,.967,-.133],[s*.35,.956,-.167],.084,.082)
  ball(frame,...hand,.075,.076,.086)
  for(let j=0;j<4;j++){
   let x=s*(.267+j*.029)
   ball(leather,x,.912,-.435,.02,.046,.046,-.53)
   ball(carbon,x,.946,-.422,.017,.022,.031,.5)
   rod(white,[x,.928,-.475],[x,.942,-.467],.009)
  }
  tube(alloy,[[s*.367,.883,-.36],[s*.406,.91,-.447],[s*.301,.919,-.513],[s*.229,.921,-.496]],.008)
  for(let j=0;j<4;j++)tube(frame,[[s*.318,1.063-j*.021,.054],[s*.365,1.064-j*.021,.081],[s*.411,1.062-j*.021,.068]],.006)
  tube(white,[[s*.266,1.312,-.037],[s*.212,1.313,.048],[s*.145,1.268,.138],[s*.095,1.209,.238]],.017)
  tube(accent,[[s*.268,1.273,-.005],[s*.197,1.263,.104],[s*.154,1.216,.165]],.014)
  tube(white,[[s*.228,1.17,.083],[s*.181,1.089,.223],[s*.173,1.017,.307]],.009)
 }
 for(let j=0;j<3;j++)rod(j?white:accent,[-.068+j*.042,1.251,.225],[-.036+j*.042,1.329,.146],.013,.013,7)
 // Full-face helmet, visor, rear spoiler, vents and twin pinstripes
 ball(black,0,1.31,-.228,.137,.124,.172)
 ball(glass,0,1.448,-.309,.177,.193,.212,-.15)
 shell(carbon,[[-.563,1.369,.042,.031],[-.541,1.364,.106,.051],[-.458,1.361,.155,.073],[-.362,1.361,.174,.083],[-.276,1.38,.15,.066],[-.23,1.402,.111,.02]])
 ball(metal(0x496881,.83,.068,{bumpMap:wet,bumpScale:.00042}),0,1.466,-.397,.185,.107,.161,.26)
 for(let i=0;i<3;i++)box(frame,0,1.361+i*.011,-.565,.078-i*.007,.005,.005)
 for(let s of [-1,1]){
   tube(accent,[[s*.04,1.35,-.564],[s*.11,1.365,-.535],[s*.167,1.388,-.428],[s*.171,1.391,-.363]],.005)
   tube(white,[[s*.047,1.379,-.56],[s*.111,1.383,-.533],[s*.167,1.403,-.424]],.003)
   tube(frame,[[s*.147,1.389,-.459],[s*.18,1.413,-.386],[s*.189,1.43,-.344]],.011)
   rod(frame,[s*.16,1.43,-.342],[s*.19,1.43,-.342],.046)
   rod(alloy,[s*.19,1.43,-.342],[s*.193,1.43,-.342],.019)
   tube(white,[[s*.042,1.557,-.484],[s*.06,1.636,-.321],[s*.071,1.605,-.204],[s*.118,1.51,-.159],[s*.163,1.425,-.235]],.007)
   tube(accent,[[s*.167,1.401,-.291],[s*.14,1.392,-.194],[s*.093,1.371,-.151],[s*.022,1.362,-.118]],.009)
 }
 ball(frame,0,1.498,-.135,.147,.022,.076,.15)
 box(white,0,1.462,-.095,.071,.018,.009)
 }
 lean.add(finish())
 if(preview)return {root}
 const g=new Batch()
 g.flare({x:0,y:.99,z:1.12},rgb(0xff0018,1.06),1.17,.52)
 g.flare({x:0,y:.99,z:1.12},rgb(0xff0010,1.6),1.98,.101)
 const glow=g.mesh(glowMat);lean.add(glow)
 let flame=afterburn();flame.position.set(...(electric?[0,.86,1.04]:end(1.006)));lean.add(flame)
 return {root,lean,wheels,animate(p,time){
   wheels.forEach(w=>w.rotation.x=-p.s*3.08)
   lean.rotation.z=-p.lean;lean.position.y=.21*(1-Math.cos(p.lean))
   lean.rotation.x=p.brake?-.025:p.boosting?.027:0
   led.color.set(0xff1b16).multiplyScalar(p.brake?22:9)
   lens.color.set(0xff0012).multiplyScalar(p.brake?14:4)
   flame.visible=p.boosting;flame.scale.y=.473*(1+.22*Math.sin(time*117));flame.material.uniforms.clock.value=time
 }}
}
