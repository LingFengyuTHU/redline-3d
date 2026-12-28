import {playlist} from './playlist'

// Decode only the selected recording. Invalidate pending requests on restart or exit.
export class Radio {
 constructor(ctx,output,announce){
   this.ctx=ctx
   this.announce=announce
   this.bass=ctx.createBiquadFilter()
   this.bass.type='lowshelf'
   this.bass.frequency.value=150
   this.filter=ctx.createBiquadFilter()
   this.filter.frequency.value=20000
   this.filter.Q.value=.5
   this.level=ctx.createGain()
   this.bass.connect(this.filter).connect(this.level).connect(output)
   this.stop()
 }
 stop(){
   this.active=false
   this.running=false
   this.paused=false
   this.final=false
   this.boost=false
   this.bass.gain.setTargetAtTime(0,this.ctx.currentTime,.06)
   this.filter.frequency.setTargetAtTime(20000,this.ctx.currentTime,.06)
   this.clear()
 }
 clear(){
   this.request?.abort()
   if(this.source){
     const t=this.ctx.currentTime
     this.source.onended=null
     this.fade.gain.setTargetAtTime(0,t,.035)
     this.source.stop(t+.18)
     this.source=null
   }
   this.buffer=null
 }
 prepare(map){
   this.stop()
   this.active=true
   this.select(Math.max(0,playlist.findIndex(song=>song.map===map)))
 }
 next(){
   if(this.active)this.select((this.index+1)%playlist.length)
 }
 async select(index){
   this.clear()
   this.index=index
   const song=playlist[index]
   const {signal}=this.request=new AbortController()
   if(!this.volume)return
   try{
     const response=await fetch(song.src,{signal})
     if(!response.ok)throw Error('Audio unavailable')
     const bytes=await response.arrayBuffer()
     if(signal.aborted)return
     const buffer=await this.ctx.decodeAudioData(bytes)
     if(signal.aborted)return
     this.buffer=buffer
     this.play()
   }catch{
     if(!signal.aborted)this.announce('电台加载失败 · 按 N 切歌')
   }
 }
 play(){
   if(!this.running||!this.buffer||this.source||this.paused)return
   const c=this.ctx,s=this.source=c.createBufferSource()
   s.buffer=this.buffer
   this.fade=c.createGain()
   this.fade.gain.value=0
   this.fade.gain.setTargetAtTime(1,c.currentTime,.08)
   s.connect(this.fade).connect(this.bass)
   s.playbackRate.value=this.final?1.035:1
   s.onended=()=>{this.source=null;this.next()}
   s.start()
   const song=playlist[this.index]
   this.announce('♫  '+song.title+'  ·  '+song.genre)
 }
 mix(volume){
   const old=this.volume
   this.volume=volume
   this.level.gain.setTargetAtTime(volume*(this.paused?.32:1),this.ctx.currentTime,.05)
   if(this.active&&!!old!==!!volume)this.select(this.index)
 }
 pause(value){
   this.paused=value
   this.filter.frequency.setTargetAtTime(value?880:20000,this.ctx.currentTime,.09)
   this.mix(this.volume)
   this.play()
 }
 update(final,boost){
   if(!this.running){this.running=true;this.play()}
   if(this.final!==final){
     this.final=final
     this.source?.playbackRate.setTargetAtTime(final?1.035:1,this.ctx.currentTime,.7)
   }
   if(this.boost!==boost){
     this.boost=boost
     this.bass.gain.setTargetAtTime(boost?3:0,this.ctx.currentTime,.12)
   }
 }
}
