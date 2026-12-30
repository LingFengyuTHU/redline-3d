import * as T from 'three'
import {Batch,v} from './mesh'
export function roadMesh(track,noise,fogCol){
 const b=new Batch(),day=+!track.night,N=Math.ceil(track.len/2)
 for(let i=0;i<N;i++){
   let s=i*track.len/N,t=(i+1)*track.len/N
   b.quad(track.at(s,-9),track.at(s,9),track.at(t,9),track.at(t,-9),[0,0,0],track.tunnel(s)?1:0,9,t,-9,s)
 }
 for(let cut of track.cuts){
  const w=cut.wide,n=Math.ceil(cut.length/1.8)
  for(let j=0;j<n;j++){
   let s=cut.span*j/n,t=cut.span*(j+1)/n
   const p=(d,x)=>cut.at(d,x+cut.lane,.019)
   b.quad(p(s,-w),p(s,w),p(t,w),p(t,-w),[0,0,0],2,w,t,-w,s)
  }
 }
 // The canal is part of the road pass so it never feeds back into the mirror.
 if(track.id<2||track.night)b.quad(v(-1200,-2.85,-1300),v(2200,-2.85,-1300),v(2200,-2.85,1700),v(-1200,-2.85,1700),[0,0,0],3)
 const uniforms={alpine:{value:track.id===2},noiseMap:{value:noise},day:{value:day},fogCol:{value:fogCol},len:{value:track.len},
  refl:{value:null},matrix:{value:new T.Matrix4()},clock:{value:0},rear:{value:false},
  shadeMap:{value:null},sunMatrix:{value:new T.Matrix4()},
  traffic:{value:Array.from({length:5},()=>new T.Vector4(9999,0,0,1))},
  bikes:{value:[new T.Vector4(),new T.Vector4()]},brakes:{value:new T.Vector2()}}
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms,
 vertexShader:`
 attribute vec3 param;
 varying vec3 uvw,p;
 varying vec4 proj;
 uniform mat4 matrix;
 void main(){
  uvw=param;p=position;proj=matrix*vec4(position.x,abs(position.y),position.z,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,
 fragmentShader:`
 varying vec3 uvw,p;
 varying vec4 proj;
 uniform sampler2D noiseMap,refl,shadeMap;
 uniform mat4 sunMatrix;
 uniform vec4 traffic[5];
 uniform float day,len,clock;
 uniform bool rear,alpine;
 uniform vec3 fogCol;
 uniform vec4 bikes[2];
 uniform vec2 brakes;
 float line(float x,float w){
   float a=min(.25,.0007+fwidth(x)*.52);return 1.-smoothstep(w-a,w+a,abs(x));
 }
 float pulse(float x,float span,float w){return line(mod(x+span*.5,span)-span*.5,w);}
 float shadow(vec3 coord){
   vec2 pix=1./vec2(textureSize(shadeMap,0));
   vec2 cell=coord.xy/pix-.5;
   vec2 base=(floor(cell)+.5)*pix;
   vec2 f=fract(cell);
   float depth=coord.z-.00015;
   vec4 value=step(vec4(depth),vec4(texture2D(shadeMap,base).r,texture2D(shadeMap,base+vec2(pix.x,0.)).r,texture2D(shadeMap,base+vec2(0.,pix.y)).r,texture2D(shadeMap,base+pix).r));
   return mix(mix(value.x,value.y,f.x),mix(value.z,value.w,f.x),f.y);
 }
 void main(){
  vec3 v=cameraPosition-p;
  float dist=length(v);
  if(uvw.z>2.5){
    vec2 flow=vec2(.054,.027)*clock;
    vec2 waves=texture2D(noiseMap,p.xz*vec2(.05,.087)+flow).gb-.5;
    waves+=.51*(texture2D(noiseMap,p.zx*vec2(.19,.071)-flow).rg-.5);
    vec2 sampleAt=proj.xy/proj.w*.5+.5+waves*vec2(.042,.156);
    vec3 reflected=texture2D(refl,sampleAt).rgb;
    vec3 water=mix(vec3(.005,.023,.047),vec3(.064,.091,.151),day);
    if(!rear)water+=min(reflected,vec3(1.86))*(.32+.18*waves.y);
    float spec=pow(max(0.,dot(normalize(v+dist*vec3(.09*waves.x,.0,.02*waves.y)),normalize(vec3(-.33,.12,1.)))),94.);
    water+=vec3(1.,.44,.12)*day*spec*max(.0,.58+waves.y*3.);
    gl_FragColor=vec4(mix(water,fogCol,smoothstep(49.,325.,dist)),1.);
    return;
  }
  float x=uvw.x,s=uvw.y,tun=uvw.z>.5&&uvw.z<1.5?1.:0.;
  float wet=1.-day;
  float fr=pow(max(0.,1.-abs(v.y)/dist),3.);
  vec2 world=p.xz;
  vec4 n=texture2D(noiseMap,world*.16);
  vec4 m=texture2D(noiseMap,world*.047);
  vec4 f=texture2D(noiseMap,uvw.xy*vec2(.48,.092));
  float grain=n.r-.5;
  float rough=n.g-.5;
  float patches=m.a*.7+n.a*.3+.12*rough;
  float puddle=smoothstep(.5,.61,patches);
  float tracks=smoothstep(.22,.48,abs(abs(mod(x,4.)-2.)-.83)+rough*.22);
  float edge=abs(x);
  float seam=pulse(x,4.,.02)*.45+pulse(s,15.,.018)*.36;
  float asphalt=.71+grain*1.17+rough*.77+.72*(f.b-.5)+.5*(m.b-.5)+.15*tracks-seam;
  asphalt*=1.-.58*smoothstep(7.4,8.85,edge);
  float lamp=pow(max(0.,.5+.5*cos((s-4.)*.2244)),2.);
  vec3 lamplight=mix(vec3(.55,.75,1.),vec3(1.,.46,.14),tun);
  vec3 base=mix(vec3(.022,.029,.041),vec3(.127,.103,.109),day);
  vec3 paint=mix(vec3(.32,.43,.55),vec3(.66,.51,.38),day);
  float divs=pulse(x,4.,.082)*pulse(s,11.,1.92);
  float stripe=max(divs,line(edge-7.92,.102));
  float yellow=line(edge-8.27,.056);
  float crosswalk=pulse(s-103.,267.,2.2)*pulse(x,.98,.29)*(1.-tun);
  if(!alpine)stripe=max(stripe,crosswalk*.75);
  float grid=step(.5,mod(floor((x+9.)*2.)+floor((s-11.)*2.),2.));
  stripe=max(stripe,line(s-11.,1.)*grid);
  stripe=max(stripe,line(s-9.9,.11));
  stripe=max(stripe,line(edge-2.,1.12)*line(s-1.55,.085));
  stripe=max(stripe,line(abs(edge-2.)-1.1,.056)*line(s-1.25,.35));
  float skip=1.-smoothstep(65.,156.,dist);
  float chip=smoothstep(-.36,-.06,grain+.53*rough+.32*(m.a-.5));
  vec3 pigment=(stripe*paint+yellow*vec3(.9,.42,.01))*chip*skip;
  if(uvw.z>1.5){
   float arrow=pulse(s+edge*1.43,17.,.54)*(1.-smoothstep(1.35,1.54,edge));
   pigment=vec3(.035,.68,.52)*(line(edge-1.88,.119)+.73*arrow)*chip;
   base+=vec3(.0,.064,.046);
  }
  base=(base+pigment)*max(.1,asphalt);
  base+=wet*lamplight*(.12*lamp+.02)*(.2+edge*.06)*asphalt;
  float fleck=pow(max(0.,(n.r+.33*n.g-.68)*2.7),5.);
  base+=fleck*lamplight*(lamp*.7+.07);
  vec2 q=proj.xy/proj.w*.5+.5;
  float smoothness=clamp(puddle*.74+.18*(1.-tracks)+.1,0.,1.);
  float rain=texture2D(noiseMap,world*.091+vec2(clock*.009,clock*.006)).g-.5;
  float size=(.29+min(1.,dist*.08))*(1.-smoothness*.83);
  vec2 distortion=vec2(grain+.36*rough+.27*(m.b-.5),grain*1.53+rough+n.b-.5);
  q+=distortion*vec2(.025,.099)*size+vec2(rain*.005,rain*.013)*wet;
  vec2 blur=vec2(.002,.014)*size;
  vec3 reflected=texture2D(refl,q).rgb*.32;
  reflected+=.17*(texture2D(refl,q+blur).rgb+texture2D(refl,q-blur).rgb);
  blur*=vec2(-1.5,2.);
  reflected+=.17*(texture2D(refl,q+blur).rgb+texture2D(refl,q-blur).rgb);
  float strength=(.09+.48*fr+.165*smoothness)*(1.+grain*.72+rough*.61)*mix(1.,.033,day);
  if(alpine)strength=0.;
  vec3 col=base*(1.-.53*puddle*wet)+strength*(rear?fogCol:reflected);
  if(day>.5){
    vec3 sunRay=normalize(vec3(.33,.29,-1.));
    vec3 uv=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
    float lit=shadow(uv);
    vec3 light=mix(vec3(.61,.66,.86),vec3(1.76,1.39,1.05),lit);
    vec3 eye=normalize(v);
    float sunGlint=pow(max(dot(normalize(reflect(-eye,vec3(0.,1.,0.)).xz),normalize(sunRay.xz)),0.),26.);
    if(alpine){light=mix(vec3(.51,.67,.98),vec3(1.92,1.94,2.15),lit);sunGlint*=.18;}
    col=col*light+vec3(.72,.253,.063)*lit*sunGlint*fr*(.49+.69*grain+rough);
  }
  for(int i=0;i<5;i++){
    vec2 dv=p.xz-traffic[i].xy;
    if(abs(dv.x)+abs(dv.y)>13.)continue;
    float z=dot(dv,traffic[i].zw),a=dot(dv,vec2(-traffic[i].w,traffic[i].z));
    col*=1.-.92*exp(-pow(abs(a*.91),4.)-pow(abs(z*.417),4.));
    float brake=exp(-abs(abs(a)-.71+rough*.6)*3.-abs(z+2.31)*.77);
    col+=vec3(.91,.003,.005)*brake*(1.+rough+grain)*(.11+wet);
  }
  for(int i=0;i<2;i++){
    vec2 dv=p.xz-bikes[i].xy;
    float z=dot(dv,bikes[i].zw),a=dot(dv,vec2(-bikes[i].w,bikes[i].z));
    float cone=(1.-smoothstep(.38,1.,abs(a)/(.55+max(0.,z)*.36)))*smoothstep(.85,2.,z)*(1.-smoothstep(4.,27.,z));
    col+=(base*.72+vec3(.12,.17,.2))*(1.+rough+grain)*cone*mix(1.,.38,day);
    float fade=max(0.,-z-.85);
    float tail=exp(-abs(a+.24*rough)*4.2-fade*.82)*smoothstep(.65,1.29,-z)*(1.+grain*1.5+rough);
    col+=vec3(1.6,.004,.011)*tail*(.19+brakes[i]*.75)*(.27+wet);
    col*=1.-.92*exp(-a*a*5.8-z*z*.78);
    if(day>.5){
      vec2 offset=vec2(-.33,1.)*clamp(dot(dv,vec2(-.33,1.))*.90,0.,4.6);
      vec2 shape=dv-offset;
      col*=1.-.53*exp(-dot(shape,shape)*3.21);
    }
  }
  float fog=1.-exp(-pow(dist*mix(.007,.0046,day),1.6));
  gl_FragColor=vec4(mix(col,fogCol,fog),1.);
 }`})
 const mesh=b.mesh(mat)
 mesh.frustumCulled=false
 return mesh
}
export function skyMesh(day,noise,fogCol){
 const mat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 uniforms:{day:{value:day},tex:{value:noise},fogCol:{value:fogCol}},
 vertexShader:`
 varying vec3 dir;
 void main(){
  dir=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 }`,fragmentShader:`
 varying vec3 dir;
 uniform float day;
 uniform sampler2D tex;
 uniform vec3 fogCol;
 void main(){
  vec3 d=normalize(dir);
  float h=max(.0,d.y);
  vec2 p=d.xz/(.15+h)*.107;
  vec4 n=texture2D(tex,p);vec4 f=texture2D(tex,p*2.7);
  float clouds=smoothstep(.31,.67,n.a*.66+n.b*.19+f.a*.13+.05*f.g);
  vec3 color;
  if(day>3.5){
   vec3 moon=normalize(vec3(-.39,.29,-1.));
   float r=length(d-moon);
   color=mix(vec3(.26,.046,.126),vec3(.029,.034,.149),smoothstep(.0,.24,h));
   color=mix(color,vec3(.003,.006,.041),smoothstep(.21,.73,h));
   color+=vec3(.085,.021,.055)*clouds*(1.-smoothstep(.16,.6,h));
   color+=vec3(.39,.55,.99)*(.32*exp(-r*9.)+.65*exp(-r*48.)+1.7*(1.-smoothstep(.023,.024,r)));
  }else if(day>2.5){
   float s=max(dot(d,normalize(vec3(.53,.19,-1.))),0.);
   color=mix(vec3(1.28,.72,.39),vec3(.06,.31,.63),smoothstep(.01,.48,h));
   color=mix(color,vec3(1.25,1.11,.93),clouds*.52);
   color+=vec3(1.,.66,.29)*(.41*pow(s,12.)+1.9*pow(s,232.)+16.*pow(s,2100.));
  }else if(day>1.5){
   float s=max(dot(d,normalize(vec3(.34,.32,-1.))),0.);
   color=mix(vec3(.57,.78,1.04),vec3(.038,.183,.49),smoothstep(.035,.63,h));
   color=mix(color,vec3(1.,1.08,1.17),clouds*.77);
   color+=vec3(1.,.85,.62)*(.48*pow(s,11.)+1.2*pow(s,128.)+14.*pow(s,2400.));
  }else if(day>.5){
   vec3 sun=normalize(vec3(.33,.123,-1.));
   float s=clamp(dot(d,sun),0.,1.);
   color=mix(vec3(1.3,.42,.19),vec3(.16,.17,.345),smoothstep(.01,.42,h));
   color=mix(color,vec3(.085,.19,.42),smoothstep(.38,1.,h));
   color=mix(color,mix(vec3(1.4,.48,.19),vec3(.25,.12,.18),clouds),clouds*.73);
   color+=vec3(1.,.46,.12)*(.66*pow(s,7.)+2.*pow(s,180.)+6.*pow(s,1400.)+24.*smoothstep(.99955,.99968,s));
  }else{
   color=mix(fogCol*.66,vec3(.004,.009,.028),smoothstep(.02,.55,h));
   color*=.62+.85*clouds;
  }
  gl_FragColor=vec4(mix(fogCol,color,smoothstep(-.025,.07,d.y)),1.);
 }`})
 let sky=new T.Mesh(new T.SphereGeometry(850,32,18),mat);sky.frustumCulled=false;sky.renderOrder=-10
 return sky
}
