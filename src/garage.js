import * as T from 'three'
import {fleet,colors} from './fleet'
import {makeBike} from './bike'
import {studio} from './render'

// One renderer moves between the lobby and the full garage. The small
// viewport uses the same paint, lighting and geometry as the large view.
let stand
function showroom(){
 if(stand)return stand
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.05,20)
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 scene.environment=studio(true)
 scene.environmentIntensity=1.9
 scene.add(new T.HemisphereLight(0xf1faff,0x8593aa,2))
 for(const [x,y,z,col] of [[4,5,-1,0xffeee6],[-4,2,1,0x92daff],[1,3,4,0xffffff]]){
   let lamp=new T.DirectionalLight(col,3)
   lamp.position.set(x,y,z);scene.add(lamp)
 }
 const models=[]
 function clear(){
   for(const {root} of models){
     scene.remove(root)
     const objects=new Set()
     root.traverse(o=>{
       if(o.material)for(const resource of [o.geometry,o.material,o.material.bumpMap,o.material.map])objects.add(resource)
     })
     objects.forEach(o=>o?.dispose())
   }
   models.length=0
 }
 function draw(view,picks,angle,small){
   const w=view.clientWidth,h=view.clientHeight
   if(!w||!h)return
   const canvas=renderer.domElement
   if(canvas.parentElement!==view)view.append(canvas)
   if(canvas.clientWidth!==w||canvas.clientHeight!==h)renderer.setSize(w,h)
   if(picks.length!==models.length||picks.some(({model,color},i)=>model!==models[i].model||color!==models[i].color)){
     clear()
     for(const {model,color} of picks){
       const {root}=makeBike(models.length,null,true,{spec:fleet[model],paint:colors[color]},true)
       models.push({root,model,color})
       scene.add(root)
     }
   }
   const width=w/picks.length
   cam.aspect=width/h;cam.updateProjectionMatrix()
   const r=small?Math.max(2.68,(picks.length===2?4.74:4.26)/cam.aspect):Math.max(3.08,4.45/cam.aspect)
   cam.position.set(r*Math.sin(angle),.61+(small?.17:.25)*r,-r*Math.cos(angle))
   cam.lookAt(0,.56,0)
   renderer.setScissorTest(picks.length>1)
   for(let i=0;i<models.length;i++){
     models.forEach(({root},j)=>root.visible=i===j)
     renderer.setViewport(width*i,0,width,h)
     renderer.setScissor(width*i,0,width,h)
     renderer.render(scene,cam)
   }
 }
 return stand={draw,clear}
}
let lastPreview=-Infinity,failed=false
const still=matchMedia('(prefers-reduced-motion: reduce)')
export function preview(view,prefs,time){
 if(failed||time-lastPreview<50)return
 lastPreview=time
 try{
   const angle=still.matches?1.12:1.15+.47*Math.sin(time*.00089)
   showroom().draw(view,prefs.garage.slice(0,prefs.mode),angle,true)
 }catch(err){
   failed=true
   console.warn('Garage preview unavailable',err)
   view.hidden=true
 }
}
export function releasePreview(){stand?.clear()}
export function garage(host,prefs,done){
 const stage=showroom()
 let player=0,angle=1.02,drag,raf
 const $=sel=>host.querySelector(sel)
 host.classList.add('workshop')
 host.innerHTML=`<div class="top"><h2>赛车车库 <small>GARAGE</small></h2><button class="xbtn" id="xbtn" aria-label="关闭">×</button></div>
 <div class="bay"><div class="stand"><div id="model"></div><div class="drivers"></div><em>拖动旋转</em></div>
 <div class="specs"><div class="models"></div><div class="stats"></div><div class="finish"></div><div class="swatches"></div><button class="primary" id="ok">完成</button></div></div>`
 $('#ok').onclick=$('#xbtn').onclick=done
 const view=$('#model')
 view.onpointerdown=e=>{drag=e.clientX;view.setPointerCapture(e.pointerId)}
 view.onpointermove=e=>{if(drag!=null){angle+=(e.clientX-drag)*.014;drag=e.clientX}}
 view.onlostpointercapture=()=>drag=null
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
 }
 function draw(){
   stage.draw(view,[prefs.garage[player]],angle,false)
   raf=requestAnimationFrame(draw)
 }
 refresh();draw()
 return ()=>{cancelAnimationFrame(raf);host.classList.remove('workshop')}
}
