import * as T from 'three'
import {rng} from './track'
export function target(w=1,h=1,depthBuffer=true){
 return new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,depthBuffer})
}
const vert=`
 varying vec2 v;
 void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`
const down=`
 varying vec2 v;
 uniform sampler2D img;uniform vec2 stepUV;
 uniform float first;
 void main(){
  vec3 c=texture2D(img,v).rgb*4.;
  c+=texture2D(img,v+stepUV).rgb+texture2D(img,v-stepUV).rgb;
  vec2 p=stepUV*vec2(1.,-1.);
  c+=texture2D(img,v+p).rgb+texture2D(img,v-p).rgb;
  c*=.125;
  if(first>.5){float b=max(c.r,max(c.g,c.b));c*=max(.0,b-.61)/(b+.01);}
  gl_FragColor=vec4(min(c,vec3(5.)),1.);
 }
`
const composite=`
 varying vec2 v;
 uniform sampler2D img,low,mid,hi,wide;
 uniform float clock,speed,hit,wet,kick;
 uniform vec2 inv;
 float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
 }
 vec3 tent(sampler2D t,vec2 uv,vec2 d){
   return .25*(texture2D(t,uv+d).rgb+texture2D(t,uv-d).rgb+texture2D(t,uv+d*vec2(-1.,1.)).rgb+texture2D(t,uv+d*vec2(1.,-1.)).rgb);
 }
 vec3 tone(vec3 x){
   return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
 }
 void main(){
  vec2 center=v-.5;float edge=dot(center,center);
  vec2 uv=v;
  // Refracting droplets towards the edges of the visor
  if(wet>.5&&edge>.085){
    vec2 a=v*vec2(48.,29.);
    a.y+=clock*.285;
    vec2 cell=floor(a);
    float seed=hash(cell);
    vec2 q=fract(a)-vec2(.21+.58*hash(cell+1.),.21+.58*hash(cell+3.));
    q.y*=.8;
    float r=.052+.1*seed;
    float alive=smoothstep(.08,.31,edge)*smoothstep(.42,.9,sin(seed*636.+clock*.9))*step(.76,seed);
    uv+=q*.094*(1.-smoothstep(r-.045,r,length(q)))*alive;
  }
  vec3 col=texture2D(img,uv).rgb;
  float blur=speed*edge*.046+kick*.021+hit*.04;
  vec2 shift=center*blur;
  if(blur>.001){
   vec3 trail=texture2D(img,uv-shift*.25).rgb+texture2D(img,uv-shift*.5).rgb+texture2D(img,uv-shift*.75).rgb+texture2D(img,uv-shift).rgb;
   col=mix(col,trail*.25,smoothstep(.016,.24,edge)*.72);
  }
  vec2 ca=center*(.0032*edge+.008*hit+.0025*kick);
  col.r=mix(col.r,texture2D(img,uv+ca).r,.33);
  col.b=mix(col.b,texture2D(img,uv-ca).b,.33);
  vec3 bloom=texture2D(low,v).rgb*.14+tent(mid,v,inv*3.).rgb*.17+tent(hi,v,inv*7.).rgb*.185+tent(wide,v,inv*14.).rgb*.24;
  col+=bloom*(.74+.31*wet);
  col*=1.-edge*.95;
  col*=mix(vec3(1.1,.99,.93),vec3(.95,1.,1.058),wet);
  col+=vec3(.41,.001,.001)*hit*edge+vec3(.0,.24,.5)*kick*edge*.27;
  col=tone(max(vec3(0.),col)*mix(.966,1.12,wet));
  col=pow(col,vec3(.464));
  col+=(hash(gl_FragCoord.xy+fract(clock))-.5)*.021;
  gl_FragColor=vec4(col,1.);
 }
`
export class Effects{
 main=target();mirror=target();blur=[target(1,1,false),target(1,1,false),target(1,1,false),target(1,1,false)]
 cam=new T.OrthographicCamera(-1,1,1,-1,0,1)
 constructor(){
  let uniform=names=>Object.fromEntries(names.split(' ').map(k=>[k,{value:0}]))
  this.d=new T.ShaderMaterial({uniforms:uniform('img stepUV first'),vertexShader:vert,fragmentShader:down,depthTest:false,depthWrite:false})
  this.f=new T.ShaderMaterial({uniforms:uniform('img low mid hi wide clock speed hit kick wet inv'),vertexShader:vert,fragmentShader:composite,depthTest:false,depthWrite:false})
  this.panel=new T.Mesh(new T.PlaneGeometry(2,2),this.d);this.panel.frustumCulled=false
 }
 size(w,h,quality){
   const msaa=quality===2?4:0
   if(msaa!==this.main.samples){this.main.dispose();this.main.samples=msaa}
   this.main.setSize(w,h)
   let sc=[.245,.42,.58][quality]
   this.mirror.setSize(Math.floor(w*sc),Math.floor(h*sc))
   this.blur.forEach((t,i)=>t.setSize(Math.max(1,w>>(i+1)),Math.max(1,h>>(i+1))))
 }
 show(renderer,x,y,w,h,p,time,day){
   let from=this.main,u=this.d.uniforms
   this.panel.material=this.d
   for(let to of this.blur){
     u.first.value=from===this.main?1:0;u.img.value=from.texture
     u.stepUV.value=new T.Vector2(1/from.width,1/from.height)
     renderer.setRenderTarget(to);renderer.render(this.panel,this.cam)
     from=to
   }
   this.panel.material=this.f
   let f=this.f.uniforms
   f.img.value=this.main.texture
   ;['low','mid','hi','wide'].forEach((key,i)=>f[key].value=this.blur[i].texture)
   f.inv.value=new T.Vector2(1/this.main.width,1/this.main.height)
   f.clock.value=time;f.speed.value=Math.min(1,p.v/92)**2;f.kick.value=p.boosting?1:0
   f.hit.value=p.hit*2.38;f.wet.value=1-day
   renderer.setRenderTarget(null);renderer.setViewport(x,y,w,h)
   renderer.render(this.panel,this.cam)
 }
}
export function rainField(snow=false){
 let geo=new T.BufferGeometry(),verts=[],r=rng(452)
 for(let j=0;j<4800;j++){
   let x=r(),y=r(),z=r()
   verts.push(x,y,z,0,x,y,z,1)
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,4))
 const mat=new T.RawShaderMaterial({uniforms:{clock:{value:0},speed:{value:0},wind:{value:new T.Vector3()}},
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`
   precision highp float;
   attribute vec4 position;
   uniform mat4 projectionMatrix,viewMatrix;
   uniform vec3 cameraPosition,wind;
   uniform float clock,speed;
   varying float b;
   void main(){
    vec3 d=${snow?'vec3(.9,-2.35,.47)':'vec3(2.3,-16.,.57)'};
    vec3 bounds=vec3(21.,13.,21.);
    vec3 v=(fract(position.xyz+(d*clock-cameraPosition)/bounds)-.5)*bounds;
    v+=(d+wind)*position.w*${snow?'.002':'.012'};
     ${snow?'v.x+=sin(clock+position.y*111.)*.28;v.y+=position.w*.028;':''}
    vec3 p=v+cameraPosition;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    b=${snow?'.61':'.155'}*(.28+position.w)*smoothstep(.01,1.,p.y)*smoothstep(.6,1.6,length(v))*(1.-smoothstep(4.,10.,length(v)));
   }`,fragmentShader:`
    precision highp float; varying float b;void main(){gl_FragColor=vec4(.57,.78,1.,b);}
   `
 })
 const o=new T.LineSegments(geo,mat);o.frustumCulled=false;o.renderOrder=8;return o
}
export function spray(){
 let geo=new T.BufferGeometry(),verts=[],r=rng(232)
 for(let i=0;i<950;i++)verts.push(r(),r(),r())
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 let m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{clock:{value:0},power:{value:0},sparks:{value:0}},
  vertexShader:`
   uniform float clock,power,sparks;
   varying vec4 tint;
   void main(){
     float t=fract(position.x+clock*(1.3+position.z*1.7)),x=(position.y-.5);
     vec3 p=vec3(x*(.2+t*1.7),.033+position.z*(t-t*t)*1.93,.78+t*(2.+power*3.));
     vec4 q=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*q;
     gl_PointSize=clamp((position.z*9.+1.)/max(.1,-q.z),1.,13.);
     tint=vec4(mix(vec3(.8,.12,.12),vec3(.53,.74,1.),t),power*.39*(1.-t)*smoothstep(.1,.72,-q.z));
     if(sparks>.1&&position.y>.56)tint=vec4(3.,.64,.06,sparks*(1.-t));
    }`,fragmentShader:`
     varying vec4 tint;void main(){float a=max(0.,1.-length(gl_PointCoord-.5)*2.);gl_FragColor=vec4(tint.rgb,tint.a*a);}
   `})
 let o=new T.Points(geo,m);o.frustumCulled=false;return o
}
