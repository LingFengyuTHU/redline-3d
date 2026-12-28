import {Radio} from './radio'
import {gear} from './race'
import {clamp,delta} from './track'
// Motor pitch is driven by wheel speed and the current transmission ratio.
export class Sound{
 on=true
 init(announce){
   if(this.ctx){this.ctx.resume();return}
   const c=this.ctx=new AudioContext()
   const compressor=c.createDynamicsCompressor()
   compressor.threshold.value=-12;compressor.ratio.value=5
   compressor.connect(c.destination)
   this.master=c.createGain();this.master.gain.value=this.on?.66:0;this.master.connect(compressor)
   this.radio=new Radio(c,this.master,announce)
   this.effects=c.createGain()
   this.effects.connect(this.master)
   this.road=c.createGain();this.road.gain.value=0;this.road.connect(this.effects)
   let n=c.createBuffer(1,c.sampleRate*3,c.sampleRate)
   const data=n.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   this.noise=n
   this.wind=this.air('lowpass',1200)
   this.rain=this.air('bandpass',4500)
   this.nitro=this.air('bandpass',800)
   this.tires=this.air('bandpass',1700)
   this.motors=[0,1].map(i=>{
     const pan=c.createStereoPanner(),vol=c.createGain(),filter=c.createBiquadFilter()
     filter.type='lowpass';filter.Q.value=.71
     filter.connect(vol);vol.connect(pan);pan.connect(this.road)
     vol.gain.value=.03
     let pipes=[1,.5,2.008].map((f,j)=>{
       let osc=c.createOscillator(),g=c.createGain()
       if(!j){
         let real=new Float32Array(20),imag=Float32Array.from([0,.87,.6,.19,.32,.1,.13,.081,.15,.07,.057,.046,.041,.039,.033,.032,.028,.024,.018,.015])
         osc.setPeriodicWave(c.createPeriodicWave(real,imag))
       }else osc.type=j===1?'triangle':'sawtooth'
       g.gain.value=[.77,.49,.14][j]
       osc.connect(g);g.connect(filter);osc.start()
       return {osc,f}
     })
     return {pan,vol,filter,pipes,gear:1}
   })
 }
 air(type,frequency){
  const c=this.ctx,n=c.createBufferSource(),filter=c.createBiquadFilter(),g=c.createGain()
  n.buffer=this.noise;n.loop=true;filter.type=type;filter.frequency.value=frequency;filter.Q.value=.6
  g.gain.value=0;n.connect(filter);filter.connect(g);g.connect(this.road);n.start()
  return {g,filter}
 }
 mix({music,effects}){
  if(!this.ctx)return
  this.effects.gain.setTargetAtTime(effects/100,this.ctx.currentTime,.03)
  this.radio.mix(music/100)
 }
 set(on){
  this.on=on
  if(this.ctx)this.master.gain.setTargetAtTime(on?.66:0,this.ctx.currentTime,.025)
 }
 pip(f=750,size=.09,duration=.071,to=f){
   if(!this.ctx||!this.on)return
   const c=this.ctx,t=c.currentTime,o=c.createOscillator(),g=c.createGain()
   o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(to,t+duration)
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(size,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+duration)
   o.connect(g);g.connect(this.effects);o.start(t);o.stop(t+duration+.02)
 }
 impact(amount=1){
   if(!this.ctx||!this.on)return
   const c=this.ctx,t=c.currentTime,g=c.createGain(),f=c.createBiquadFilter(),n=c.createBufferSource()
   n.buffer=this.noise;n.connect(f);f.type='lowpass';f.frequency.value=2600;f.frequency.exponentialRampToValueAtTime(160,t+.31)
   f.connect(g);g.connect(this.effects);g.gain.value=.64*amount;g.gain.exponentialRampToValueAtTime(.001,t+.35)
   n.start(t);n.stop(t+.36);this.pip(126,.33*amount,.233,39)
 }
 quiet(){if(this.road)this.road.gain.setTargetAtTime(0,this.ctx.currentTime,.046)}
 play(race,grid){
   if(!this.ctx)return
   const c=this.ctx,t=c.currentTime,{mode,track,players}=race
   const set=(param,value,r=.04)=>param.setTargetAtTime(value,t,r)
   set(this.road.gain,1,.09)
   let speed=0,nitro=0,skid=0,rain=0
   players.forEach((p,i)=>{
      const motor=this.motors[i],state=gear(p)
      const strength=i&&mode===1?.65*Math.max(0,1-Math.abs(delta(p.s-players[0].s,track.len))/50):mode===1?1:.68
      const rpm=state.rpm+(grid?.052+.05*Math.sin(t*7+i*3):0)
      let base=31+rpm*(i?342:329)+Math.sin(t*42)*2.5
      motor.pipes.forEach(({osc,f})=>set(osc.frequency,base*f,.037))
      set(motor.filter.frequency,395+rpm*1262+(p.acc>0?586:0),.056)
      set(motor.vol.gain,(p.acc>0?.257:.138)*strength)
      set(motor.pan.pan,mode===2?(i?.61:-.61):i?clamp((p.x-players[0].x)*.12,-.89,.89):0)
      if(state.gear!==motor.gear&&p.acc>1){this.pip(87,.115*strength,.12,42);motor.vol.gain.setValueAtTime(.056*strength,t)}
      motor.gear=state.gear
      if(i<mode){
        speed=Math.max(speed,p.v/91)
        if(p.boosting)nitro=1
        skid=Math.max(skid,p.air?0:p.drift?.6+p.v/130:p.brake?p.v/98:Math.abs(p.lean)*.25)
        if(!track.id&&track.area(p.s)!==4)rain=.026
      }
   })
   if(!grid)this.radio.update(race.laps>1&&players.slice(0,mode).some(p=>p.lap===race.laps-1),!!nitro)
   set(this.rain.g.gain,rain,.23)
   set(this.wind.g.gain,.016+.238*speed**2)
   set(this.wind.filter.frequency,235+1126*speed)
   set(this.nitro.g.gain,nitro*.148,.119)
   set(this.nitro.filter.frequency,300+nitro*1800,.26)
   set(this.tires.g.gain,.104*skid)
 }
}
