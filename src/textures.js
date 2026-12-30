import * as T from 'three'
import {rng,TAU} from './track'
export function canvasTex(w,h,draw,repeat=false){
 let can=document.createElement('canvas');can.width=w;can.height=h
 draw(can.getContext('2d'),w,h)
 let t=new T.CanvasTexture(can)
 t.colorSpace=T.SRGBColorSpace
 if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping
 t.anisotropy=4
 return t
}
export const tones=['#ff143e','#00beff','#ff5822','#ff194b','#7e57ff','#07b8e8','#f53282','#ff2831','#ff781b','#00bcac','#2173ff','#ffb84c']
export function signs(day,shanghai=false){
 let r=rng(45)
 const names=shanghai?['夜上海','南京东路','海上花','金陵','豫园','魔都','浦江','百乐门','老饭店','上海','外滩','海派','申城','弄堂','弄潮','里弄']:day?['COSTA','MOTEL','OASIS','MARINA','ZONA','SOL','PLAZA','HOTEL','MERCADO','CINEMA','24H','TURBO','VISTA','AZUL','CARS','PALMA']:['電脳街','深夜食堂','楽園','音楽館','星河','カラオケ','極速','居酒屋','珈琲','東光銀行','大都会','天際線','中華料理','空中庭園','花火','湾岸通']
 const shops=shanghai?['上海  ·  1928','夜航','浦江饭店','SHANGHAI','东方影院','城隍庙','点心铺','申江','极速车行','海上花','石库门','沪上','赛道之夜','外滩  18','霞光','陆家嘴']:day?['SUNSET GARAGE','COSTA SOL','EL MAR','MARINA','CASA DEL SOL','CORSA','MIRAGE','BAR PLAZA','CAFE 86','AZUL','SUPER OCTANE','VILLA PALMA','TORO','OCEAN CLUB','PIZZA','DOS CARAS']:['光速電機','NIGHT / SHIFT','一番拉麺','SHINSEI','東京レコード','K  MOTORS','星野百貨','麺屋 玄','RUSH 24','居酒屋　夜風','SPEED LAB','北辰証券','太陽光学','AKARI','焼肉　銀座','NEON CLUB']
 return canvasTex(4096,2048,c=>{
 const rect=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 for(let i=0;i<32;i++){
   c.save(); c.translate(i%8*512,Math.floor(i/8)*512);c.beginPath();c.rect(0,0,512,512);c.clip()
   let col=tones[i%12],fg=i%5===2?col:'#fff8eb',bg=i%5===2?'#eef9ff':col
   let light=i%4===1||i%4===0
   rect(light?'#070d19':bg,0,0,512,512)
   c.lineWidth=i%2?5:12;c.strokeStyle=light?col:fg
   if(i%3!==2)c.strokeRect(17,13,478,486)
   c.textAlign='center';c.textBaseline='middle';c.fillStyle=light?col:fg
   if(i<16){
     let str=names[i],h=430/str.length
     for(let j=0;j<str.length;j++){
       c.save();c.translate(256,51+h*(j+.5));c.scale(345/h,1);c.font='900 '+h*.84+'px Microsoft YaHei, sans-serif'
       c.shadowColor=col;c.shadowBlur=13;c.fillText(str[j],0,0);c.restore()
     }
     rect(fg,170,32,172,5);rect(fg,170,483,172,4)
   }else{
     let str=shops[i-16]
     c.save();c.translate(256,236);c.font='900 110px Microsoft YaHei, sans-serif'
     c.scale(423/c.measureText(str).width,2.2)
     c.fillText(str,0,0);c.restore()
     rect(light?col:fg,43,365,426,6)
     c.save();c.scale(1,2.3);c.font='bold 23px Arial'
     c.fillText(['OPEN    24  /  7','EST.   1 9 8 8','◆    ◆    ◆','R A C I N G'][i%4],256,189);c.restore()
   }
   for(let j=0;j<512;j+=4)rect('#03132517',0,j,512,1)
   c.restore()
 }
 })
}
export function banners(day){
 return canvasTex(2048,1024,c=>{
   c.textAlign='center';c.textBaseline='middle'
   for(let i=0;i<8;i++){
     c.save();c.translate(1024*(i%2),Math.floor(i/2)*256)
     c.fillStyle=['#0a101d','#0a101d','#07101a','#0d3743','#f3402d','#11223d','#07101a','#07101a'][i];c.fillRect(0,0,1024,256)
     c.fillStyle=i===1?'#ff2639':i===5?'#73dfff':'white'
     c.font='italic 900 178px Arial'
     if(i<2){
       c.fillText('REDLINE',572,132,780)
       for(let j=0;j<3;j++){c.fillStyle='#ff1531';c.beginPath();let x=28+j*41;c.moveTo(x,194);c.lineTo(x+30,194);c.lineTo(x+88,66);c.lineTo(x+58,66);c.fill()}
     }else if(i>5){
       c.fillStyle='#ffdb47'
       for(let j=0;j<5;j++){
        let x=8+201*j;c.save();c.translate(x+100,128);c.scale(i===6?1:-1,1)
        c.beginPath();c.moveTo(-80,-104);c.lineTo(8,-104);c.lineTo(86,0);c.lineTo(8,104);c.lineTo(-80,104);c.lineTo(-2,0);c.fill();c.restore()
       }
     }else{
       c.font='bold 104px Microsoft YaHei, Arial';c.fillText((day?['COSTA SOL','PUERTO','OCTANE','MARINA']:['湾岸線   WANGAN','中央環状線   C1','TOKYO  07','星野   HOSHINO'])[i-2],512,86,898)
       c.font='bold 87px Arial';c.fillText('↓                 ↓                 ↓',512,192)
       c.lineWidth=6;c.strokeStyle='white';c.strokeRect(11,10,1002,235)
     }
     c.restore()
   }
 })
}
export function glass(day){
 let r=rng(762)
 return canvasTex(2048,2048,c=>{
 const rect=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 for(let i=0;i<4;i++){
  c.save(); c.translate((i%2)*1024,(i>>1)*1024)
  rect((day?['#4e555e','#656173','#363c51','#926e68']:['#0b1725','#112532','#0e1722','#241d29'])[i],0,0,1024,1024)
  for(let j=0;j<16;j++){
   let y=j*64,lit=.1+r()*.51,col=['#cbf1ff','#f6c493','#93d9ff','#e6f3ff','#ffdda8'][Math.floor(r()*5)]
   let t=r(),width=i===2?64:32
   rect(day?'#ffffff24':'#87b9d217',0,y,1024,2)
   for(let x=0;x<1024;x+=width){
    if(r()<.38)t=r()
    let on=t<lit, h=i===3?36:51
    let b=on?.23+r()*.77:.018+r()*.053
    c.globalAlpha=1
    rect('#01091e64',x,y+5,width-1,h)
    c.globalAlpha=b
    rect(col,x+2,y+6,width-4,h-2)
    rect('#ffffff',x+3,y+8,width-6,3)
    rect('#08162f77',x+2,y+h-9,width-4,13)
    if(on){
     if(r()<.56)rect('#0510249c',x+3+r()*10,y+21,width*r()*.7,32)
     if(r()<.27)rect('#031127a8',x+1,y+7,width-3,r()*42)
     rect('#030c1f5d',x+width*.5,y+6,2,h-2)
    }
    c.globalAlpha=1
    if(i===1||i===3)rect('#030b1b85',x,y,4,64)
   }
   rect('#0306119f',0,y+60,1024,4)
  }
  c.restore()
 }
 },true)
}
// Four independent channels: aggregate, roughness, long deformation, and puddle mask.
export function noiseMap(size=1024){
 const rand=rng(779),data=new Uint8Array(size*size*4)
 let grids=[4,8,16,32,64,128,256,512].map(n=>({n,g:Float32Array.from({length:n*n},rand)}))
 const bands=new Float32Array(8)
 for(let j=0,k=0;j<size;j++)for(let i=0;i<size;i++,k+=4){
   for(let l=0;l<8;l++){
     const {g,n}=grids[l],x=i*n/size,y=j*n/size,ix=x|0,iy=y|0,nx=(ix+1)%n,ny=(iy+1)%n
     let a=x-ix,b=y-iy;a*=a*(3-2*a);b*=b*(3-2*b)
     bands[l]=(g[iy*n+ix]*(1-a)+g[iy*n+nx]*a)*(1-b)+(g[ny*n+ix]*(1-a)+g[ny*n+nx]*a)*b
   }
   data[k]=(rand()*.58+bands[7]*.25+bands[6]*.17)*255
   data[k+1]=(bands[7]*.19+bands[6]*.3+bands[5]*.24+bands[4]*.13+bands[3]*.14)*255
   data[k+2]=(bands[2]*.32+bands[3]*.31+bands[4]*.24+bands[5]*.13)*255
   data[k+3]=(bands[0]*.35+bands[1]*.23+bands[2]*.2+bands[3]*.125+bands[4]*.06+bands[5]*.035)*255
 }
 let t=new T.DataTexture(data,size,size,T.RGBAFormat)
 t.generateMipmaps=true;t.minFilter=T.LinearMipMapLinearFilter;t.magFilter=T.LinearFilter;t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;t.anisotropy=4
 return t
}
