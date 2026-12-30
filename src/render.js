import * as T from 'three'
import {noiseMap,canvasTex} from './textures'
import {Effects,rainField,spray} from './fx'
import {makeBike} from './bike'
import {cockpit} from './cockpit'
import {makeTraffic} from './traffic'
import {nitroModels} from './features'
import {createCity} from './city'
import {clamp,delta,damp,mix} from './track'
import shops from '../assets/shops.png'
import offices from '../assets/offices.png'
function pose(o,p){o.position.set(p.x,p.y,p.z);o.rotation.y=p.yaw}
export function studio(day){
 let t=canvasTex(1024,512,(c,w,h)=>{
    let gradient=c.createLinearGradient(0,0,0,512)
    for(let [x,col] of [[0,'#b7d4f1'],[.25,'#627696'],[.49,day?'#ffab66':'#233449'],[.54,'#35475a'],[1,'#080711']])gradient.addColorStop(x,col)
    c.fillStyle=gradient;c.fillRect(0,0,w,h)
    for(let i=0;i<37;i++){
      c.fillStyle=['#071222','#16233a','#202f48','#0d1a2b'][i%4]
      let x=i*w/37,y=55+Math.sin(i*63.9)*53+Math.cos(i*4)*40
      c.fillRect(x,246-y,26,y+18)
      c.fillStyle=['#fa234a','#fffdec','#5cd9ff','#e7f9ff'][i%4]
      if(i%3)c.fillRect(x,243-y,4,y+11)
      for(let j=0;j<y/8;j++)if(j%3)c.fillRect(x+4,251-8*j,20,3)
    }
    c.fillStyle='white'
    for(let i=0;i<6;i++)c.fillRect(40+i*172,90,21,115)
    c.fillRect(621,95,236,42);c.fillRect(52,131,213,19)
 })
 t.mapping=T.EquirectangularReflectionMapping
 return t
}
export class Engine{
 constructor(canvas){
   const renderer=this.renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:'high-performance'})
   renderer.autoClear=false;renderer.info.autoReset=false
   this.fx=new Effects()
   this.noise=noiseMap()
   this.ready=Promise.all([shops,offices].map(async path=>{
     let t=await new T.TextureLoader().loadAsync(path)
     t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
     return t
   })).then(arr=>{this.facades=arr})
   this.cameras=[new T.PerspectiveCamera(57,1,.06,1200),new T.PerspectiveCamera(57,1,.06,1200)]
   this.mirror=new T.PerspectiveCamera()
   this.photoCam=new T.PerspectiveCamera(40,1,.05,1200)
   this.view=0
 }
 build(race){
   this.race=race
   const track=race.track,day=!track.night
   const signature=race.players.map(p=>p.spec.code+p.paint[0]).join()
   if(this.scene&&this.mapId===track.id&&this.signature===signature)return
   this.signature=signature
   if(this.scene)this.dispose()
   this.mapId=track.id
   this.day=day
   this.rigs=[]
   const scene=this.scene=new T.Scene()
   const city=this.city=createCity(scene,track,this.noise,this.facades)
   if(day)this.bakeSun()
   this.items=nitroModels(scene,track)
   scene.environment=studio(day);scene.environmentIntensity=day?1.12:1.37
   scene.add(new T.HemisphereLight(day?0xffedda:0xc6e2ff,0x2e273b,day?1.48:.87))
   let sun=new T.DirectionalLight(track.id===2?0xfff2da:day?0xffb474:0xb4dfff,day?3.4:2.73)
   sun.position.set(5,8,-3);scene.add(sun)
   let rim=new T.DirectionalLight(track.id===2?0x9adaff:day?0xff9758:0xff8b66,1.72)
   rim.position.set(-6,3,2);scene.add(rim)
   let fill=new T.DirectionalLight(0xe6edff,1.06)
   fill.position.set(1,1,5);scene.add(fill)
   this.bikes=race.players.map(p=>{
    let model=makeBike(p.id,city.glowMat,day,p)
    model.spray=spray();model.root.add(model.spray)
    let lamp=model.lamp=new T.PointLight(0xcdeaff,6,5,1.63)
    model.root.add(lamp)
    model.tail=new T.PointLight(0xff0012,.38,1.37)
    model.lean.add(model.tail);model.tail.position.set(0,.84,1.14)
    scene.add(model.root)
    return model
   })
   this.cars=race.cars.map((c,i)=>{let obj=makeTraffic(city.glowMat,i);scene.add(obj);return obj})
   this.rain=rainField(track.id===2);scene.add(this.rain)
   this.markers=[]
 }
 bakeSun(){
   const {scene,renderer,city}=this
   const light=new T.OrthographicCamera(-770,770,330,-330,1,2800)
   light.position.set(746,392,-1430)
   light.lookAt(284,-14,-30);light.updateMatrixWorld()
   const size=Math.min(4096,renderer.capabilities.maxTextureSize)
   const map=this.shadows=new T.WebGLRenderTarget(size,size/2)
   map.depthTexture=new T.DepthTexture(size,size/2)
   const skip=[]
   scene.traverse(o=>{
    if(o===city.peak||o===city.sky||o===city.road||o.material===city.glowMat){o.visible=false;skip.push(o)}
   })
   const pines=[]
   scene.traverse(o=>{
     if(o.isInstancedMesh){
       pines.push([o,o.material])
       o.material=new T.MeshDepthMaterial({map:o.material.map,alphaTest:.43,side:T.DoubleSide})
     }
   })
   const override=new T.MeshDepthMaterial({side:T.DoubleSide})
   if(!pines.length)scene.overrideMaterial=override
   renderer.setRenderTarget(map);renderer.clear();renderer.render(scene,light)
   renderer.setRenderTarget(null)
   override.dispose();scene.overrideMaterial=null
   for(const [o,m] of pines){o.material.dispose();o.material=m}
   skip.forEach(o=>o.visible=true)
   let u=city.road.material.uniforms
   u.shadeMap.value=map.depthTexture;u.sunMatrix.value.multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)
 }
 dispose(){
   for(const rig of this.rigs)rig?.rear.dispose()
   this.shadows?.dispose();this.shadows=null
   this.city.dispose();this.scene.environment.dispose()
   let dispose=new Set()
   this.scene.traverse(o=>{
    if(o.isInstancedMesh)dispose.add(o)
    if(o.geometry)dispose.add(o.geometry)
    if(o.material){
      dispose.add(o.material)
      if(o.material.map)dispose.add(o.material.map)
      if(o.material.bumpMap)dispose.add(o.material.bumpMap)
    }
   })
   dispose.forEach(o=>o.dispose())
 }
 resize(width,height,mode,quality,scale=1){
   let dpr=Math.min(window.devicePixelRatio||1,2)
   let res=Math.min(dpr,[1280,1920,2560][quality]/width,[810,1200,1600][quality]/height)*scale
   let w=this.w=Math.max(2,Math.floor(width*res/mode)),h=this.h=Math.floor(height*res)
   this.renderer.setSize(w*mode,h,false)
   this.fx.size(w,h,quality)
   this.quality=quality
 }
 update(time){
   let {players,cars,track}=this.race
   let u=this.city.road.material.uniforms
   u.clock.value=time
   players.forEach((p,i)=>{
     const m=this.bikes[i],a=track.onLine(p.s,p.x,p.y,p.cut)
     pose(m.root,a)
     m.root.rotation.y-=clamp(p.dx/(p.v+8),-.34,.34)+p.slide*.27
     m.root.rotation.order='YXZ'
     m.root.rotation.x=p.pitch+track.slope(p.s)
     m.animate(p,time)
     const lamp=Math.sin(p.s*.2244)
     m.lamp.position.set(1.6*lamp,2.86,1+lamp)
     m.lamp.intensity=this.day?4:7.1+4.1*lamp
     m.tail.intensity=p.brake?1.01:.23
     u.bikes.value[i].set(a.x,a.z,-a.sn,-a.c)
     u.brakes.value.setComponent(i,p.brake?1:.08)
     const tunnel=track.tunnel(p.s)
     let f=m.spray.material.uniforms
     f.clock.value=time
     f.power.value=p.y>.08?0:Math.min(1,p.v/38)*(p.drift?1.9:tunnel||this.day?0:1)
     f.sparks.value=2.3*p.hit
     m.spray.visible=f.power.value+f.sparks.value>.01
   })
   cars.forEach((c,i)=>{
     const car=this.cars[i]
     pose(car,track.at(c.s,c.x))
     car.rotation.order='YXZ';car.rotation.x=track.slope(c.s)
   })
 }
 draw(time,dt,intro=0,photo=null){
  const {scene,renderer:r,fx,city,mirror:mirrorCam,race,w,h}=this,{track,players,cars,mode}=race
  this.update(time)
  r.info.reset()
  r.setRenderTarget(null);r.clear()
  for(let viewport=0;viewport<(photo?1:mode);viewport++){
   let i=photo?photo.focus:viewport
   let p=players[i],cam=photo?this.photoCam:this.cameras[i],other=players[1-i]
   let split=mode===2,power=p.v/88,roll=p.lean
   const first=!photo&&this.view===2&&intro===0
   const u=city.road.material.uniforms
   this.items(p,time)
   let near=this.view===1
   let shake=(.004*power*power+p.hit*.13+p.landing*.16)*(Math.sin(time*126)+Math.cos(time*43))
   let dist=(near?3.27:4.67)+(split?.24:0)+.13*power
   let f=1-Math.pow(1-clamp(intro,0,1),3)
   const ratio=p.cut?p.cut.span/p.cut.length:1
   let a=track.onLine(p.s-(dist-f*2.98)*ratio,p.x*(1-.022*f)-p.dx*.031+(i?-1:1)*f*2.55,(near?1.38:1.93)+shake+.19*power-f*.87+p.y*.92,p.cut)
   let t=track.onLine(p.s+mix(10.6,.31,f)*ratio,p.x*.958+p.dx*.061,.67+f*.26+p.y*.72,p.cut)
   if(first){
     const eye=p.x+.69*Math.sin(roll)
     const level=1.45-.24*roll*roll+p.y+shake*.36
     a=track.onLine(p.s+.33*ratio,eye,level,p.cut)
     t=track.onLine(p.s+11.3*ratio,p.x+p.dx*.09,level-.87+p.pitch*3.1,p.cut)
   }
   // Establish the river skyline before the grid countdown. Hold a wider
   // chase lens over the opening bridge, easing back before the jump.
   const panorama=track.id===4&&intro>.69&&!photo&&!split
   const bridge=track.id===4&&!near&&!first&&!photo&&!split?clamp((145-Math.abs(delta(p.s,track.len)))/68,0,1)*(1-f):0
   t.y+=bridge*.44
   if(panorama){
     a=track.at(28+(1-intro)*60,-4.8,2.2)
     t=track.at(98+(1-intro)*60,4,11.6)
   }
   cam.position.set(a.x,a.y,a.z)
   cam.aspect=w/h
   let goal=(split?65:heightFov(w/h))+(near?2.5:0)+power*7+(p.boosting?6.9:0)-f*10
   if(first)goal=67+5*power+(p.boosting?5:0)+(split?6:0)
   if(panorama)goal=72
   else if(bridge)goal+=bridge*Math.max(5,62-heightFov(w/h))
   cam.fov=cam.userData.first!==first||panorama!==cam.userData.panorama?goal:damp(cam.fov,goal,7,dt)
   cam.userData.first=first
   cam.userData.panorama=panorama
   cam.updateProjectionMatrix()
   cam.up.set(0,1,0);cam.lookAt(t.x,t.y,t.z)
   cam.rotateZ(-roll*(first?.235:.098)+shake*(first?.068:.15))
   if(photo){
     let focus=track.onLine(p.s,p.x+Math.sin(roll)*.57,.805+p.y,p.cut)
     let angle=photo.yaw+focus.yaw,dist=3.54*Math.cos(photo.pitch)
     let offsX=dist*Math.sin(angle),offsZ=dist*Math.cos(angle)
     let lat=focus.c*offsX-focus.sn*offsZ
     let gap=Math.max(.21,(p.cut?p.cut.wide-.19:8.41)-Math.sign(lat)*(p.x-(p.cut?.lane||0)))
     let correction=Math.max(0,Math.abs(lat)-gap)*Math.sign(lat)
     cam.position.set(focus.x+offsX-correction*focus.c,focus.y+3.54*Math.sin(photo.pitch),focus.z+offsZ+correction*focus.sn)
     cam.lookAt(focus.x,focus.y,focus.z)
     cam.fov=photo.fov
     cam.updateProjectionMatrix()
   }
   cam.updateMatrixWorld()
   city.update(cam,p.s,time)
   let up=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion)
   mirrorCam.copy(cam)
   mirrorCam.position.y*=-1
   let target=cam.getWorldDirection(new T.Vector3())
   target.y*=-1;target.add(mirrorCam.position)
   mirrorCam.up.set(up.x,-up.y,up.z)
   mirrorCam.lookAt(target)
   mirrorCam.updateMatrixWorld()
   u.matrix.value.multiplyMatrices(mirrorCam.projectionMatrix,mirrorCam.matrixWorldInverse)
   const active=car=>{let d=delta(car.s-p.s,track.len);return d>-20&&d<238}
   let count=0
   for(let j=0;j<cars.length&&count<5;j++){
     let car=cars[j],d=delta(car.s-p.s,track.len)
     if(d< -13||d>112)continue
     let point=track.at(car.s,car.x)
     u.traffic.value[count++].set(point.x,point.z,-point.sn,-point.c)
   }
   for(;count<5;count++)u.traffic.value[count].set(9999,9999,0,1)
   cars.forEach((c,j)=>this.cars[j].visible=active(c))
   this.bikes[1-i].root.visible=active(other)
   this.bikes[i].root.visible=true
   city.road.visible=false;this.rain.visible=false
   this.bikes.forEach(m=>{m.spray.visible=false})
   if(track.id<2||track.night){r.setRenderTarget(fx.mirror);r.clear();r.render(scene,mirrorCam)}
   city.road.visible=true;u.refl.value=fx.mirror.texture
   this.bikes.forEach((m,j)=>m.spray.visible=m.spray.material.uniforms.power.value+players[j].hit>.01)
   this.rain.visible=track.id===2?a.y>75:track.id===0&&!track.tunnel(p.s)
   const weather=this.rain.material.uniforms
   weather.clock.value=time;weather.wind.value.set(a.sn*p.v,0,a.c*p.v)
   if(first){
     if(!this.rigs[i]){
       this.rigs[i]=cockpit(this.day,i,p.paint[1])
       scene.add(this.rigs[i].rig)
     }
     const rig=this.rigs[i]
     // A single reverse-facing pass feeds both mirrors, with overlapping fields of view.
     if(time>=rig.nextFrame||time<rig.nextFrame-.3||dt===0){
       const behind=track.onLine(p.s-16*ratio,p.x,1.09+p.y,p.cut)
       const rear=rig.rearCam
       rear.position.copy(cam.position)
       rear.lookAt(behind.x,behind.y,behind.z)
       this.bikes[i].root.visible=false
       const inMirror=who=>{const d=delta(who.s-p.s,track.len);return d<3&&d> -125}
       this.bikes[1-i].root.visible=inMirror(other)
       cars.forEach((c,j)=>this.cars[j].visible=inMirror(c))
       this.rain.visible=false
       u.rear.value=true
       r.setRenderTarget(rig.rear);r.clear();r.render(scene,rear)
       u.rear.value=false
       this.rain.visible=track.id===2?a.y>75:track.id===0&&!track.tunnel(p.s)
       this.bikes[i].root.visible=true
       this.bikes[1-i].root.visible=active(other)
       cars.forEach((c,j)=>this.cars[j].visible=active(c))
       rig.nextFrame=time+1/([7,12,20][this.quality]/(split?1.5:1))
     }
     this.bikes[i].lean.visible=false
     this.bikes[i].spray.visible=false
     this.rigs[i].update(cam,p,time)
   }
   r.setRenderTarget(fx.main);r.clear();r.render(scene,cam)
   if(first){
     this.bikes[i].lean.visible=true
     this.rigs[i].rig.visible=false
   }
   fx.show(r,w*viewport,0,w,h,photo?{v:0,boosting:false,hit:0}:p,time,track.id===0&&!track.tunnel(p.s)?0:1)
   let marker=track.onLine(other.s,other.x,2.05+other.y,other.cut)
   let m=new T.Vector3(marker.x,marker.y,marker.z).project(cam)
   this.markers[i]=active(other)&&m.z<1&&m.z>0&&Math.abs(m.x)<.96&&other.s>p.s+.5?m:null
  }
 }
}
function heightFov(aspect){return clamp(58-(aspect-1.55)*10,46,62)}
