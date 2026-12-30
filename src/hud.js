import {gear} from './race'
import {clamp,delta} from './track'
export const $=s=>document.querySelector(s)
export const fmt=t=>{
 if(!t)return '00:00.000'
 const pad=n=>String(Math.floor(n)).padStart(2,'0')
 return pad(t/60)+':'+pad(t%60)+'.'+String(Math.floor(t*1000)%1000).padStart(3,'0')
}
export function hud(race){
 const {mode,track,players}=race,map=track.minimap(170,118)
 const container=$('#meters')
 $('#hud').classList.toggle('split',mode===2);container.innerHTML=''
 $('#count').innerHTML=''
 const dashboards=players.slice(0,mode).map((p,i)=>{
   let div=document.createElement('div')
   div.className='rider'
   div.innerHTML=`
    <div class="rank">
      <label>P${i+1}</label><div><strong class="place">1</strong><b>/ 2</b></div>
      <aside><span>圈数</span><div><strong class="lap">1</strong><b>/ ${race.laps}</b></div></aside>
      <section class="gap"><em></em><output></output></section>
    </div>
    <div class="time"><em>比赛用时</em><strong>00:00<i>.000</i></strong></div>
    <div class="radar">
      <svg viewBox="0 0 170 118"><path d="${map.line}"/><path d="${map.line}"/><path d="${map.branches}" stroke="#43ffcf" stroke-width="2.4"/>
       <circle r="5.8" fill="${i?'#ff2341':'#3cbaff'}"/><circle r="6.4" fill="${i?'#3cbaff':'#ff2341'}"/>
      </svg><label></label>
    </div>
    <div class="spd">
      <div class="speed"><strong>000</strong><aside><b>1</b><label>KM/H</label></aside></div>
      <div class="tach"><i></i></div>
      <div class="nitro"><span>N₂O</span>${'<div class="tank"><i></i></div>'.repeat(p.spec.slots)}<b>1</b></div>
    </div>
    <div class="marker" hidden style="--team:${i?'#ff2341':'#3cbaff'}"><b>${mode===1?'CPU':i?'P1':'P2'}</b></div>
    <div class="status" hidden></div>
    <div class="corner" hidden><b></b><strong></strong><span></span><small></small></div>
   `
   container.append(div)
   const get=s=>div.querySelector(s)
   const gap=get('.gap'),opponent=mode===1?'电脑':'玩家'+(2-i)
   const [relation,separation]=gap.children
   let rank=get('.place'),lap=get('.lap'),time=get('.time strong'),pins=div.querySelectorAll('circle'),area=get('.radar label'),kph=get('.speed strong'),g=get('.speed b'),tach=get('.tach i'),marker=get('.marker'),msg=get('.status'),warning=get('.corner')
   let prev='',meters=div.querySelectorAll('.tank i'),charges=get('.nitro b')
   let [arrows,title,dist,limit]=warning.children
   return m=>{
     const other=players[1-i]
     const ahead=race.gap(p),metersApart=Math.round(Math.abs(ahead))
     const stateGap=metersApart===0?'even':ahead>0?'ahead':'behind'
     const label=other.finish?'距终点':p.finish?opponent+'剩余':
       stateGap==='even'?'与'+opponent+'并排':(ahead>0?'领先':'落后')+opponent
     gap.hidden=!!(other.finish&&p.finish)
     if(gap.dataset.state!==stateGap)gap.dataset.state=stateGap
     if(relation.textContent!==label)relation.textContent=label
     const distance=metersApart+' m'
     if(separation.textContent!==distance)separation.textContent=distance
     rank.textContent=race.rank(p)
     lap.textContent=Math.min(p.lap+1,race.laps)
     let t=fmt(p.finish||race.time)
     time.innerHTML=t.slice(0,5)+'<i>'+t.slice(5)+'</i>'
     ;[other,p].forEach((who,j)=>{
       const [x,y]=map.point(who.finish?0:who.s,who.cut)
       pins[j].setAttribute('cx',x);pins[j].setAttribute('cy',y)
     })
     area.textContent=track.areas[track.area(p.s)]
     let state=gear(p)
     kph.textContent=Math.round(3.6*p.v).toString().padStart(3,'0')
     g.textContent=state.gear
     tach.style.transform='scaleX('+state.rpm+')'
     tach.style.background=state.rpm>.92?'var(--red)':'white'
     meters.forEach((el,index)=>{
       let value=clamp(2*p.tank-index,0,1)
       el.style.transform='scaleX('+value+')'
       el.parentNode.classList.toggle('full',value===1)
     })
     charges.textContent=Math.floor(p.tank*2)
     marker.hidden=!m||other.finish>0
     if(m){marker.style.left=(m.x+1)*50+'%';marker.style.top=(1-m.y)*50+'%'}
     let text=p.finish?(race.rank(p)===1?'率先冲线':'完成比赛'):p.recent>race.time?'单圈  '+fmt(p.times.at(-1)):
       p.pickup>0&&p.tank===p.spec.slots/2?'氮气已满':p.pickup>0&&!p.filled?'氮气瓶  +½ 格':p.air?'腾空飞跃':
       p.drift?(p.tank===p.spec.slots/2?'漂移过弯':'漂移充能'):p.bonus>0?'极限超车  +18%':p.boosting?'氮气加速':
       p.cut?'近道行驶':p.draft?'尾流充能':''
     if(text!==prev){msg.hidden=!text;msg.textContent=text;prev=text}
     const turn=track.nextTurn(p.s,p.cut)
     const fork=track.cuts.find(c=>!p.cut&&delta(c.s-p.s,track.len)>0&&delta(c.s-p.s,track.len)<Math.min(139,p.v*1.95))
     const feature=fork||turn
     let d=feature?delta(feature.s-p.s,track.len):Infinity
     warning.hidden=p.v<8||!!p.finish||d>clamp(p.v*2.32,52,193)||d< -30
     if(!warning.hidden){
       const hairpin=!fork&&Math.abs(turn.angle)>2.45
       const recommended=fork?0:Math.round(Math.sqrt(p.spec.handling*turn.r*(track.hard?12.4:9.8)/track.grip)*3.6/5)*5
       warning.className='corner '+(fork?'cut':hairpin?'hair':'turn')+(d>0&&!fork?' flash':'')
       arrows.textContent=feature.side>0?'›››':'‹‹‹'
       title.textContent=(feature.side>0?'右':'左')+(fork?'侧近道':hairpin?'发卡弯':turn.r<=50?'急弯':'弯')
       dist.textContent=d>0?Math.ceil(d/5)*5+' M':'入弯'
       limit.textContent=fork||recommended>290?'':recommended+' KM/H'
     }
   }
 })
 let last=null
 return (engine,count)=>{
   $('#hud').classList.toggle('helmet',engine.view===2)
   if(count!==last){$('#count').innerHTML=count?'<span>'+count+'</span>':'';last=count}
   dashboards.forEach((update,i)=>update(engine.markers[i]))
 }
}
