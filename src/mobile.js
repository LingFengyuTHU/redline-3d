const app=document.getElementById('app')
const touch=document.getElementById('touch')
export const mobile=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0&&matchMedia('(hover:none)').matches
document.body.classList.toggle('mobile',mobile)
let playing=false,locked=false,autoFull=false,session=0
export function layout(){
 const rotate=mobile&&playing&&innerHeight>innerWidth
 app.classList.toggle('rotate',rotate)
 const width=rotate?innerHeight:innerWidth,height=rotate?innerWidth:innerHeight
 app.style.width=width+'px';app.style.height=height+'px'
 app.classList.toggle('compact',mobile&&playing&&height<580)
 return {width,height,rotate}
}
export async function landscape(){
 if(!mobile)return
 playing=true;layout()
 const id=++session
 if(!document.fullscreenElement&&document.documentElement.requestFullscreen){
   try{
     await document.documentElement.requestFullscreen({navigationUI:'hide'})
     autoFull=true
   }catch{} // Keep the rotated game usable in browsers without fullscreen.
 }
 if(!playing||session!==id)return
 try{
   await screen.orientation.lock('landscape')
   locked=true
   if(!playing)releaseScreen()
 }catch{}
}
export function releaseScreen(){
 if(!playing&&!locked&&!autoFull)return
 playing=false;session++
 if(locked)try{screen.orientation.unlock()}catch{}
 if(autoFull&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 locked=autoFull=false
 layout()
}
export function point(event){
 return app.classList.contains('rotate')?[event.clientY,innerWidth-event.clientX]:[event.clientX,event.clientY]
}
const controls=[['KeyA','KeyD','ShiftLeft','KeyS','KeyW'],['ArrowLeft','ArrowRight','Space','ArrowDown','ArrowUp']]
export function configureControls(press,release){
 const labels=['向左','向右','氮气','刹车','油门']
 const names=['◀','▶','N₂O','刹车','油门']
 for(const [i,keys] of controls.entries()){
    let pad=document.createElement('section')
    for(const [j,key] of keys.entries()){
      const button=document.createElement('button')
      button.dataset.key=key
      button.setAttribute('aria-label','P'+(i+1)+' '+labels[j])
      button.textContent=names[j]
      button.addEventListener('pointerdown',e=>{
        e.preventDefault()
        button.setPointerCapture(e.pointerId);press(key);button.classList.add('pressed')
      })
      button.addEventListener('lostpointercapture',()=>{release(key);button.classList.remove('pressed')})
      pad.append(button)
    }
    touch.append(pad)
 }
}
export function showControls(mode){
 touch.classList.toggle('duo',mode===2)
 touch.hidden=!mobile||!mode
 if(!mode)for(let b of touch.querySelectorAll('.pressed'))b.classList.remove('pressed')
}
