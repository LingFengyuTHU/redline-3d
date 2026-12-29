import * as T from 'three'
import {fleet,colors} from './fleet'
import {makeBike} from './bike'
import {studio} from './render'

let renderer
export function garage(host,prefs,done){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.05,20)
 renderer??=new T.WebGLRenderer({alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 scene.environment=studio(true)
 scene.environmentIntensity=1.9
 scene.add(new T.HemisphereLight(0xf1faff,0x8593aa,2))
 for(const [x,y,z,col] of [[4,5,-1,0xffeee6],[-4,2,1,0x92daff],[1,3,4,0xffffff]]){
   let lamp=new T.DirectionalLight(col,3)
   lamp.position.set(x,y,z);scene.add(lamp)
 }
 let player=0,bike,angle=1.02,drag,raf
 const $=sel=>host.querySelector(sel)
 host.classList.add('workshop')
 host.innerHTML=`<div class="top"><h2>赛车车库 <small>GARAGE</small></h2><button class="xbtn" id="xbtn" aria-label="关闭">×</button></div>
 <div class="bay"><div class="stand"><div id="model"></div><div class="drivers"></div><em>拖动旋转</em></div>
 <div class="specs"><div class="models"></div><div class="stats"></div><div class="finish"></div><div class="swatches"></div><button class="primary" id="ok">完成</button></div></div>`
 $('#ok').onclick=$('#xbtn').onclick=done
 const view=$('#model')
 view.append(renderer.domElement)
 view.onpointerdown=e=>{drag=e.clientX;view.setPointerCapture(e.pointerId)}
 view.onpointermove=e=>{if(drag!=null){angle+=(e.clientX-drag)*.014;drag=e.clientX}}
 view.onlostpointercapture=()=>drag=null
 function dispose(){
   if(!bike)return
   scene.remove(bike)
   const objects=new Set()
   bike.traverse(o=>{if(o.material){objects.add(o.geometry);objects.add(o.material);objects.add(o.material.bumpMap);objects.add(o.material.map)}})
   objects.forEach(o=>o?.dispose())
 }
 function choices(selector,items,chosen,label,click){
   const node=$(selector)
   node.replaceChildren()
   items.forEach((item,i)=>{
     const b=document.createElement('button')
     b.setAttribute('aria-pressed',chosen===i)
     b.innerHTML=label(item,i)
     b.onclick=()=>{click(i);refresh()}
     node.append(b)
   })
 }
 function refresh(){
   const pick=prefs.garage[player],spec=fleet[pick.model],paint=colors[pick.color]
   choices('.drivers',['P1','P2'].slice(0,prefs.mode),player,x=>x,i=>player=i)
   choices('.models',fleet,pick.model,m=>'<b>'+m.code+'</b>'+m.name,i=>pick.model=i)
   choices('.swatches',colors,pick.color,([name,col])=>'<span title="'+name+'" style="background:#'+col.toString(16).padStart(6,'0')+'">'+name+'</span>',i=>pick.color=i)
   $('.finish').textContent='车身喷漆　'+paint[0]
   $('.stats').innerHTML='<strong>'+spec.name+'　'+spec.type+'</strong>'+[
    ['极速',spec.top/89,Math.round(spec.top*3.6)+' km/h'],
    ['起步加速',spec.force/19,spec.force+' m/s²'],
    ['操控',spec.handling/1.18,Math.round(spec.handling*100)+'%'],
    ['氮气容量',spec.slots/3,spec.slots+' 格']
   ].map(([label,v,val])=>'<div>'+label+'<i style="--pct:'+v*100+'%"></i><b>'+val+'</b></div>').join('')
   dispose()
   bike=makeBike(player,null,true,{spec,paint},true).root
   scene.add(bike)
 }
 function draw(){
   const w=view.clientWidth,h=view.clientHeight
   if(w&&h){
     if(renderer.domElement.clientWidth!==w||renderer.domElement.clientHeight!==h)renderer.setSize(w,h)
     cam.aspect=w/h;cam.updateProjectionMatrix()
     const r=Math.max(3.08,4.45/cam.aspect)
     cam.position.set(r*Math.sin(angle),.61+.25*r,-r*Math.cos(angle))
     cam.lookAt(0,.56,0)
     renderer.render(scene,cam)
   }
   raf=requestAnimationFrame(draw)
 }
 refresh();draw()
 return ()=>{cancelAnimationFrame(raf);dispose();scene.environment.dispose();host.classList.remove('workshop')}
}
