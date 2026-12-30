import {garage,preview,releasePreview} from './garage'
import {fleet,colors} from './fleet'
let closeGarage,resumeUntil=0,goUntil=0
import {playlist} from './playlist'
import {buildTrack,clamp,levels,routes} from './track'
import {mobile,layout,landscape,releaseScreen,point,configureControls,showControls} from './mobile'
import {Engine} from './render'
import {Race} from './race'
import {Sound} from './audio'
import {hud,fmt,$} from './hud'
const tracks=routes.map((_,i)=>buildTrack(i)),sound=new Sound()
const tiles=['harbor','coast','alpine','beijing','shanghai']
const order=Array.from(document.querySelectorAll('.route button'),b=>tiles.indexOf(b.id))
const views=['标准跟车','近景跟车','第一人称']
const prefs={garage:[{model:0,color:0},{model:0,color:1}],map:0,mode:1,laps:2,sound:true,music:70,effects:80,quality:mobile?1:2,view:0,difficulty:1,bests:{}}
try{
 const old=JSON.parse(localStorage.getItem('redline.v1')||'{}')
 Object.assign(prefs,old,{bests:{}},JSON.parse(localStorage.getItem('redline.v2')||'{}'))
}catch{}
function save(){try{localStorage.setItem('redline.v2',JSON.stringify(prefs))}catch{}}
let phase='home',modal='',engine,race,drawHUD,grid=0,lastTick=0,accumulator=0,lastFrame=0,gameClock=0,stamp=0,tickSound=0,timeout,scale=1,slow=0
const el=id=>document.getElementById(id)
const show=(id,visible=true)=>el(id).hidden=!visible
const keys=new Set()
const taps=new Set()
function resetInput(){keys.clear();taps.clear()}
function press(key){
 if(phase==='race'&&!resumeUntil&&!keys.has(key))taps.add(key)
 keys.add(key)
}
let photo=null
const icon=n=>'<svg><use href="#'+n+'"/></svg>'
function toast(str){
 clearTimeout(timeout);$('#toast').textContent=str;show('toast')
 timeout=setTimeout(()=>show('toast',false),1650)
}
for(const t of tracks){
 const tile=el(tiles[t.id])
 tile.innerHTML=`<span class="level l${t.level}">${levels[t.level]}</span><i class="chosen">✓</i>
   ${t.edition?'<em class="edition">'+t.edition+'</em>':''}<strong>${t.name}</strong><small>${(t.len/1000).toFixed(2)} KM <i></i>${t.clock}</small>`
}
function menu(){
 const current=order.indexOf(prefs.map),n=order.length
 $('#trackIndex').innerHTML='<b>'+String(current+1).padStart(2,'0')+'</b> / '+String(n).padStart(2,'0')
 const route=$('.route')
 order.forEach((id,i)=>{
    const tile=el(tiles[id])
    let slot=(i-current+n)%n
    if(slot>n/2)slot-=n
    // The card wrapping around the back must not animate across the stage.
    const wrap=!tile.hasAttribute('data-slot')||Math.abs(slot-Number(tile.dataset.slot))>1
    tile.dataset.slot=slot
    tile.inert=Math.abs(slot)>1
    tile.setAttribute('aria-pressed',slot===0)
    tile.style.transitionDuration=wrap?'0s':''
    tile.style.setProperty('--slot',slot)
 })
 route.setAttribute('aria-label',tracks[prefs.map].name)
 show('rival',prefs.mode===1)
 $('#rival b').textContent=['新手','标准','专家'][prefs.difficulty]
 ;['solo','duo'].forEach((k,i)=>{
   el(k).classList.toggle('selected',prefs.mode===i+1)
   el(k).setAttribute('aria-pressed',prefs.mode===i+1)
 })
 const picks=prefs.garage.slice(0,prefs.mode),duo=prefs.mode===2
 $('#garage').classList.toggle('pair',duo)
 $('#rides').innerHTML='<strong>'+picks.map(({model})=>(duo?'':fleet[model].name+' ')+'<b>'+fleet[model].code+'</b>').join(' / ')+'</strong>'+
   '<small>'+picks.map(({color},i)=>'<i style="background:#'+colors[color][1].toString(16).padStart(6,'0')+'"></i>'+(duo?'P'+(i+1):colors[color][0])).join(' ')+'</small>'
 $('#laps span').textContent=prefs.laps+' 圈'
 $('#sound').innerHTML=icon(prefs.sound?'volume':'mute')
 $('#sound').setAttribute('aria-pressed',!!prefs.sound)
 sound.set(prefs.sound);sound.mix(prefs);updateTheme()
 save()
}
const showers=$('#showers'),ctx=showers.getContext('2d')
let drops=Array.from({length:175},()=>({x:Math.random(),y:Math.random(),z:.25+Math.random()*.75}))
function cover(time){
 let w=showers.width,h=showers.height
 ctx.clearRect(0,0,w,h);ctx.lineWidth=.9
 for(let d of drops){
    let y=(d.y+time*.00113*d.z)%1.08-.04,x=(d.x+time*.000084*d.z)%1.07-.05
    ctx.strokeStyle='rgba(179,214,255,'+(d.z*(.03+.19*x))+')'
    ctx.beginPath();ctx.moveTo(x*w,y*h);ctx.lineTo(x*w+5*d.z,y*h+34*d.z);ctx.stroke()
 }
}
function resize(){
 const {width,height}=layout()
 showers.width=innerWidth;showers.height=innerHeight
 if(engine?.race===race&&race&&phase!=='home'){
   engine.resize(width,height,photo?1:race.mode,prefs.quality,photo?1:scale)
   if(photo)drawPhoto()
   else if(phase==='paused'||phase==='results')engine.draw(gameClock,0,clamp((grid-.8)/3.2,0,1))
 }
}
function cycleView(){
 prefs.view=(prefs.view+1)%views.length
 engine.view=prefs.view
 if(resumeUntil){engine.draw(gameClock,0);drawHUD(engine,String(tickSound))}
 save();toast(views[prefs.view])
}
function toggleFull(){
 let op=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
 op?.catch(()=>toast('当前浏览器不支持全屏'))
}
function audio(){
 try{sound.init(toast);sound.mix(prefs)}catch{}
}
function toggleSound(){
 prefs.sound=!prefs.sound;audio();menu()
 if(phase!=='home')toast(prefs.sound?'声音已开启':'声音已关闭')
}
function cycleMap(dir){prefs.map=order[(order.indexOf(prefs.map)+dir+order.length)%order.length];menu()}
function bind(id,handler){
 el(id).onclick=e=>{el(id).blur();handler(e)}
}
bind('sound',toggleSound);bind('fullscreen',toggleFull)
bind('prevMap',()=>cycleMap(-1))
bind('nextMap',()=>cycleMap(1))
const strip=$('.route')
let swipe,dragged=false
strip.addEventListener('pointerdown',e=>{
 if(e.isPrimary&&e.button===0){
   dragged=false
   swipe={x:e.clientX,y:e.clientY,id:e.pointerId}
 }
})
strip.addEventListener('pointercancel',()=>swipe=null)
// Prevent a native fling from consuming the next tap on a carousel arrow.
strip.addEventListener('touchmove',e=>{
 if(swipe&&e.cancelable&&Math.abs(e.touches[0].clientX-swipe.x)>8)e.preventDefault()
},{passive:false})
// Some touch browsers synthesize a delayed tap even after a horizontal swipe.
strip.addEventListener('click',e=>{
 if(dragged&&e.detail>0)e.stopPropagation()
},true)
window.addEventListener('pointerup',e=>{
 if(swipe?.id!==e.pointerId)return
 const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y
 swipe=null
 if(phase!=='home'||modal||Math.abs(dx)<28||Math.abs(dx)<Math.abs(dy))return
 dragged=true
 cycleMap(dx<0?1:-1)
})
bind('solo',()=>{prefs.mode=1;menu()})
bind('duo',()=>{prefs.mode=2;menu()})
bind('laps',()=>{prefs.laps=prefs.laps%3+1;menu()})
tiles.forEach((id,map)=>bind(id,()=>{prefs.map=map;menu()}))
bind('garage',()=>{
 modal='garage';show('shade')
 closeGarage=garage($('#dialog'),prefs,back)
})
bind('rival',()=>{prefs.difficulty=(prefs.difficulty+1)%3;menu()})
bind('guide',()=>dialog('guide'));bind('config',()=>dialog('settings'));bind('stop',pause)
let themeEnabled=true
const theme=playlist.find(song=>song.scene==='home')
$('#theme span').innerHTML=theme.title+'<small>'+theme.genre+'</small>'
function updateTheme(){
 if(phase!=='home')return
 const enabled=themeEnabled&&prefs.sound&&prefs.music>0
 if(enabled)sound.radio?.background('home')
 else sound.radio?.stop()
 const active=enabled&&!!sound.radio
 $('#theme i').textContent=active?'❚❚':'▶'
 $('#theme').setAttribute('aria-pressed',String(active))
 $('#theme').setAttribute('aria-label',(active?'停止':'播放')+'主界面音乐 '+theme.title)
}
bind('theme',()=>{
 themeEnabled=$('#theme').getAttribute('aria-pressed')!=='true'
 if(themeEnabled){
   prefs.sound=true
   if(!prefs.music)prefs.music=70
   audio();menu()
 }
 updateTheme()
})
function nextSong(){
 if(!prefs.music||!prefs.sound)return toast('电台静音中 · 请在设置中开启声音和音乐')
 sound.radio?.next()
}
bind('nextSong',nextSong)
bind('start',start);bind('switchView',cycleView)
document.addEventListener('click',ev=>{
 if(!ev.target.closest('button'))return
 audio();updateTheme()
 sound.pip(873,.064,.064,510)
})
function btn(id,text,primary=false){return '<button id="'+id+'" class="'+(primary?'primary':'action')+'">'+text+'</button>'}
function hideDialog(){if(closeGarage){closeGarage();closeGarage=null;menu()}modal='';show('shade',false);$('#dialog').innerHTML=''}
function back(){
 if(modal==='pause')resume()
 else if(modal==='results'||modal==='error')home()
 else if(phase==='paused')dialog('pause')
 else hideDialog()
}
function dialog(type){
 modal=type
 show('shade')
 let html='',title,en,actions={xbtn:back}
 const setting=(label,prop,options,delta=0)=>{
   const key='opt-'+prop
   actions[key]=e=>{
     let dir=e.detail&&point(e)[0]-point({clientX:el(key).getBoundingClientRect().left,clientY:el(key).getBoundingClientRect().top})[0]<el(key).offsetWidth*.33?-1:1
     let i=prop==='soundOption'?Number(prefs.sound):prefs[prop]-delta
     let newVal=(i+dir+options.length)%options.length
     if(prop==='soundOption')toggleSound()
     else prefs[prop]=newVal+delta
     if(engine){engine.view=prefs.view;if(prop==='quality')scale=1;if(prop==='quality'||prop==='view')resize()}
     menu();dialog(type)
   }
   let val=options[prop==='soundOption'?Number(prefs.sound):prefs[prop]-delta]
   return '<div class="setting"><span>'+label+'</span><button id="'+key+'">'+icon('left')+val+icon('right')+'</button></div>'
 }
 if(type==='settings'){
   title='比赛设置';en='SETTINGS'
   html=setting('画质','quality',['流畅','高清','极致'])+setting('比赛视角','view',views)+setting('声音总开关','soundOption',['关闭','开启'])
   for(const [id,label] of [['music','电台音乐'],['effects','引擎与音效']]){
     html+='<label class="setting mixer"><span>'+label+'</span><input id="'+id+'" type="range" min="0" max="100" step="5" value="'+prefs[id]+'"><output>'+prefs[id]+'%</output></label>'
   }
   if(phase==='home'){
     html+=setting('比赛圈数','laps',['1 圈','2 圈','3 圈'],1)
     if(prefs.mode===1)html+=setting('对手难度','difficulty',['新手','标准','专家'])
   }
   let t=tracks[prefs.map],record=prefs.bests[t.id]
   html+='<div class="info"><span>'+t.name+' · 最快单圈</span><b>'+(record?fmt(record):'--:--.---')+'</b></div>'+btn('ok','完成',true);actions.ok=back
 }else if(type==='guide'){
   title='操作指南';en='CONTROLS'
   html='<div class="keys">'+[['W','S','A D','左 Shift'],['↑','↓','← →','空格']].map((keys,i)=>'<section><b>P'+(i+1)+'</b>'+keys.map((k,j)=>'<div>'+['油门','刹车','转向','氮气'][j]+'<kbd>'+k+'</kbd></div>').join('')+'</section>').join('')+'</div>'
   html+='<p>手机开赛自动横屏，点相机切换视角。单人可用任一组按键。双人共用键盘，P1 在左，P2 在右。提前减速，入弯时向弯内转向并点刹，保持转向即可漂移回能。</p><p>不同车型可存 1 至 3 格氮气。每满一格，点按一次可加速约 2 秒。尾流、刹车、贴车超越和漂移都能充能。蓝色氮气瓶补半格。</p><p>沿橙色跳台飞跃，穿过青色门走近道。红色发卡弯提示闪烁时，注意建议入弯速度。</p><p>Esc 暂停　 H 拍照　 C 跟车 / 第一人称　 F 全屏　 M 声音　 N 电台下一首</p>'+btn('ok','知道了',true)
   actions.ok=back
 }else if(type==='radio'){
   title='车载电台';en='REDLINE FM'
   html='<p>随机播放 · 每轮 '+playlist.length+' 首　点击曲目立即播放</p>'+playlist.map((song,i)=>{
     const id='station'+i
     actions[id]=()=>{
       if(!prefs.sound)toggleSound()
       if(!prefs.music){prefs.music=70;sound.mix(prefs);save()}
       sound.radio?.select(i);resume()
     }
     return '<button class="station" id="'+id+'" aria-pressed="'+(sound.radio?.index===i)+'"><i>'+String(i+1).padStart(2,'0')+'</i><b>'+song.title+'<small>'+song.genre+'</small></b>▶</button>'
   }).join('')
 }else if(type==='pause'){
   title='比赛暂停';en='PAUSED'
   html=btn('go','继续比赛',true)+btn('radio','♫  车载电台　'+(prefs.music&&prefs.sound?playlist[sound.radio?.index??0].title:'电台已静音')+'　›')+btn('again','重新开始')+btn('photoMode','拍照模式　H')+btn('help','操作指南')+btn('settings','比赛设置')+btn('leave','返回主菜单')
   Object.assign(actions,{go:resume,radio:()=>dialog('radio'),again:start,photoMode:openPhoto,leave:home,help:()=>dialog('guide'),settings:()=>dialog('settings')})
 }else if(type==='results'){
   const winner=race.winner
   title=race.mode===1?(winner.id?'惜败对手':'比赛胜利'):'P'+(winner.id+1)+' 获胜';en='FINISH'
   html='<p>'+race.track.name+'　'+race.laps+' 圈　'+(race.track.len*race.laps/1000).toFixed(2)+' KM</p>'
   let list=[winner,race.players[1-winner.id]]
   html+=list.map((p,i)=>'<div class="info '+(i?'':'winner')+'"><span>'+(i?'02':'01')+'　'+(p.id&&race.mode===1?'电脑对手':'玩家 '+(p.id+1))+'</span><b>'+(p.finish?fmt(p.finish):'未冲线')+'</b></div>').join('')
   const players=race.players.slice(0,race.mode)
   let fastest=Math.min(...players.flatMap(p=>p.times)),peak=Math.round(Math.max(...players.map(p=>p.peak))*3.6)
   let personal=prefs.bests[race.track.id],record=fastest<(personal||Infinity)
   if(record){prefs.bests[race.track.id]=fastest;save()}
   html+='<div class="info"><span>玩家最快单圈'+(record?' · 新纪录':'')+'</span><b>'+fmt(fastest)+'</b></div><div class="info"><span>玩家最高时速</span><b>'+peak+' KM/H</b></div>'+btn('again','再来一场',true)+btn('leave','返回主菜单')
   Object.assign(actions,{again:start,leave:home})
 }else{
   title='画面加载失败';en='WEBGL'
   html='<p>需要启用 WebGL 2 和浏览器硬件加速。请使用最新版 Chrome 或 Edge 重新打开。</p>'+btn('ok','返回',true);actions.ok=home
 }
 $('#dialog').innerHTML='<div class="top"><h2>'+title+'<small>'+en+'</small></h2><button class="xbtn" id="xbtn" aria-label="关闭">'+icon('close')+'</button></div>'+html
 for(const slider of $('#dialog').querySelectorAll('input[type=range]')){
   slider.oninput=()=>{
     prefs[slider.id]=slider.valueAsNumber
     slider.nextElementSibling.textContent=slider.value+'%'
     sound.mix(prefs);save();updateTheme()
   }
 }
 for(let id in actions)bind(id,actions[id])
}
function home(){
 clearTimeout(timeout);show('toast',false)
 releaseScreen();layout()
 photo=null;show('photo',false)
 sound.quiet();sound.radio?.stop();hideDialog();phase='home';resetInput()
 show('home');show('world',false);show('hud',false);showControls(0);show('loading',false)
 menu()
}
function drawPhoto(){engine.draw(gameClock,0,0,photo)}
function openPhoto(){
 hideDialog();show('hud',false);show('photo')
 photo={yaw:.88,pitch:.067,fov:36,focus:0}
 resize()
}
bind('closePhoto',()=>{
 photo=null;show('photo',false);show('hud');resize();dialog('pause')
})
bind('focus',()=>{photo.focus=1-photo.focus;drawPhoto()})
bind('snap',()=>{
 drawPhoto()
 $('#world').toBlob(file=>{
   if(!file)return
   let link=document.createElement('a')
   link.href=URL.createObjectURL(file);link.download='REDLINE-'+Date.now()+'.png'
   link.click()
   setTimeout(()=>URL.revokeObjectURL(link.href),5000)
 },'image/png')
})
const lens=$('#photo')
lens.onpointerdown=e=>{
 if(e.target.closest('button'))return
 lens.setPointerCapture(e.pointerId)
 const [x,y]=point(e);photo.x=x;photo.y=y
}
lens.onpointermove=e=>{
 if(!photo||!lens.hasPointerCapture(e.pointerId))return
 const [x,y]=point(e)
 photo.yaw-=(x-photo.x)*.008
 photo.pitch=clamp(photo.pitch+(y-photo.y)*.006,-.155,1.21)
 photo.x=x;photo.y=y
 drawPhoto()
}
lens.onwheel=e=>{photo.fov=clamp(photo.fov+e.deltaY*.024,21,72);drawPhoto()}
function pause(){
 if(!['race','grid'].includes(phase))return
 // The HUD may be one simulation tick behind on high-refresh displays.
 drawHUD(engine,$('#count').textContent)
 resetInput();phase='paused';sound.quiet();sound.radio?.pause(true);dialog('pause');showControls(0)
}
function resume(){
 if(phase!=='paused')return
 audio();hideDialog();resetInput()
 phase='race';grid=0;tickSound=4
 engine.draw(gameClock,0,0);drawHUD(engine,'3')
 resumeUntil=performance.now()+3000
 showControls(race.mode)
 lastFrame=performance.now()
}
function raceEvent(type,p){
 if(type==='finish'&&p.id<race.mode)sound.pip(460,.21,.57,1460)
 if(p.id>=race.mode)return
 if(type==='lap')sound.pip(622,.15,.26,934)
 if(type==='hit')sound.impact()
 if(type==='touch')sound.impact(.54)
 if(type==='pass')sound.pip(321,.09,.17,883)
 if(type==='pickup')sound.pip(711,.12,.19,1512)
 if(type==='boost')sound.pip(95,.135,.28,309)
 if(type==='land')sound.impact(.29)
 if(type==='cut')sound.pip(541,.087,.18,847)
}
async function start(){
 if(phase==='loading')return
 clearTimeout(timeout);show('toast',false)
 landscape();audio();sound.quiet();hideDialog();phase='loading';releasePreview()
 let track=tracks[prefs.map]
 sound.radio?.prepare()
 $('#loading strong').textContent=track.en
 show('loading');show('hud',false);showControls(0);resetInput()
 await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)))
 try{
   race=new Race(track,prefs.mode,prefs.laps,raceEvent,prefs.difficulty,prefs.garage)
   if(!engine)engine=new Engine($('#world'))
   await engine.ready
   engine.view=prefs.view;engine.build(race)
   scale=1;slow=0;resize()
   resumeUntil=goUntil=0;grid=4;gameClock=0;accumulator=0;tickSound=5;lastTick=0
   drawHUD=hud(race)
   engine.draw(0,1,1);drawHUD(engine,'')
   show('home',false);show('world');show('hud')
   showControls(race.mode)
   show('loading',false)
   phase='grid';lastFrame=performance.now()
   if(document.hidden)pause()
 }catch(err){console.error(err);show('loading',false);dialog('error')}
}

const keyMap=[['KeyA','KeyD','KeyW','KeyS','ShiftLeft'],['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space']]
function inputs(i){
 const pad=navigator.getGamepads?.()[i]
 const down=(k,set=keys)=>set.has(keyMap[i][k])||(race.mode===1&&set.has(keyMap[1][k]))
 const nitro=set=>down(4,set)||(i===1||race.mode===1)&&set.has('ShiftRight')
 const axis=pad?.axes[0]||0,button=n=>!!pad?.buttons[n]?.pressed
 return {turn:Math.abs(axis)>.13?axis:Number(down(1)||button(15))-Number(down(0)||button(14)),
   acc:down(2)||button(7)||button(0),brake:down(3)||down(3,taps)||button(6)||button(1),
   boost:nitro(keys)||button(2),boostTap:nitro(taps)}
}
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 const key=e.code
 if(e.target.type==='range'&&key.startsWith('Arrow'))return
 if(key.startsWith('Arrow')||key==='Space'&&phase!=='home')e.preventDefault()
 if(key==='Tab'&&phase!=='home'&&!modal)e.preventDefault()
 if(e.repeat)return
 if(key==='KeyM'){toggleSound();return}
 if(key==='KeyF'){toggleFull();return}
 if(photo){
   if(key==='Escape'||key==='KeyP'||key==='KeyH')el('closePhoto').click()
   return
 }
 if(key==='KeyH'&&(phase==='race'||phase==='grid'||modal==='pause')){
   pause();openPhoto();return
 }
 if(key==='Escape'||key==='KeyP'){
   if(modal)back()
   else pause()
   return
 }
 if(key==='Enter'&&e.target.tagName==='BUTTON')return
 if(modal){
   if(key==='Enter'){if(modal==='results')start();else back()}
   return
 }
 if(phase==='home'){
   if(key==='Enter')start()
   if(key==='ArrowLeft'||key==='ArrowRight')cycleMap(key==='ArrowLeft'?-1:1)
   if(key==='Digit1'||key==='Digit2'){prefs.mode=Number(key.slice(-1));menu()}
 }else if(phase==='grid'||phase==='race'){
   if(key==='KeyN')nextSong()
   if(key==='KeyC')cycleView()
   press(key)
 }
})
window.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('blur',pause)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();if(sound.ctx)sound.ctx[document.hidden?'suspend':'resume']()})
window.addEventListener('resize',resize)
configureControls(press,key=>keys.delete(key))
function frame(now){
 requestAnimationFrame(frame)
 if(phase==='home'){
   if(!modal)preview($('#showbike'),prefs,now)
   if(now-stamp>32){cover(now);stamp=now}
   return
 }
 if(phase!=='race'&&phase!=='grid')return
 if(resumeUntil){
   const left=Math.ceil((resumeUntil-now)/1000)
   lastFrame=now
   if(left>0){
     if(tickSound!==left){tickSound=left;sound.pip(664,.19,.14);drawHUD(engine,String(left))}
     return
   }
   resumeUntil=0;goUntil=now+780
   sound.pip(1328,.19,.38);sound.radio?.pause(false)
   return
 }
 if(now-lastFrame<7.25)return
 let elapsed=Math.max(0,(now-lastFrame)/1000),dt=Math.min(.12,elapsed)
 lastFrame=now
 if(elapsed>.025&&elapsed<.4)slow+=dt;else slow=Math.max(0,slow-dt*.53)
 if(slow>1.55&&scale>.66){scale*=.82;slow=0;resize()}
 gameClock+=dt
 if(phase==='grid'){
    grid=Math.max(0,grid-dt)
    let c=Math.ceil(grid)
    if(c!==tickSound){if(c<4)sound.pip(c?664:1328,.196,c?.16:.44);tickSound=c}
    if(!grid)phase='race'
 }else{
   accumulator+=dt
   while(accumulator>=1/120){
    race.tick(1/120,[inputs(0),inputs(1)]);taps.clear();accumulator-=1/120
   }
   if(race.final>1.15||race.mode===2&&race.winner&&race.time-race.winner.finish>=25){
     phase='results';showControls(0);sound.quiet();sound.radio?.background('results');dialog('results');return
   }
 }
 engine.draw(gameClock,dt,clamp((grid-.8)/3.2,0,1))
 if(now-lastTick>15){
   sound.play(race,grid);lastTick=now
   let word=grid>3?'':grid>0?String(Math.ceil(grid)):now<goUntil||race.time<.93?'GO!':''
   drawHUD(engine,word)
   if(race.mode===2&&race.winner&&!race.final){
     let remaining=Math.ceil(25-(race.time-race.winner.finish))
     $('#meters .rider:nth-child('+(race.winner.id+1)+') .status').textContent='等待对手　'+remaining+' s'
   }
 }
}
$('#world').addEventListener('webglcontextlost',ev=>{ev.preventDefault();pause();dialog('error')})
resize();home();requestAnimationFrame(frame)
