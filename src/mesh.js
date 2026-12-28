import * as T from 'three'
export const v=(x,y,z)=>({x,y,z})
export function off(p,x,y=0,z=0){
 const {c=1,sn=0}=p
 return {x:p.x+x*c+z*sn,y:p.y+y,z:p.z-x*sn+z*c,c,sn}
}
export function rot(p,theta=0){
 let c=p.c??1,s=p.sn??0,a=Math.cos(theta),b=Math.sin(theta)
 return {...p,c:c*a-s*b,sn:c*b+s*a}
}
const tmp=new T.Color()
export const rgb=(col,l=1)=>{if(Array.isArray(col))return col.map(n=>n*l);tmp.set(col);return [tmp.r*l,tmp.g*l,tmp.b*l]}
export class Batch{
 pos=[];color=[];uv=[];indices=[]
 quad(a,b,c,d,col,id=-1,u=1,h=1,u0=0,v0=0){
  const p=this.pos,i=p.length/3,co=this.color
  p.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z,d.x,d.y,d.z)
  const [x,y,z]=Array.isArray(col)?col:rgb(col)
  for(let j=0;j<4;j++)co.push(x,y,z)
  this.uv.push(u0,v0,id,u,v0,id,u,h,id,u0,h,id)
  this.indices.push(i,i+1,i+2,i+2,i+3,i)
 }
 box(p,w,h,d,col,id=-1,lit=true){
   let a=off(p,-w/2,-h/2,d/2),b=off(a,w),c=off(b,0,h),e=off(a,0,h)
   let f=off(a,0,0,-d),g=off(b,0,0,-d),k=off(c,0,0,-d),l=off(e,0,0,-d)
   let face=rgb(col),side=lit?rgb(face,.62):face,top=lit?rgb(face,1.35):face
   let r=id>=40?w/42:1,t=id>=40?h/46:1
   this.quad(a,b,c,e,face,id,r,t);this.quad(g,f,l,k,face,id,r,t)
   this.quad(f,a,e,l,side,id,id>=40?d/42:1,t);this.quad(b,g,k,c,side,id,id>=40?d/42:1,t)
   this.quad(e,c,k,l,id<0?top:[.05,.07,.09]);this.quad(f,g,b,a,id<0?side:[.01,.02,.04])
 }
 beam(a,b,r,col,n=5,r2=r){
   let d=new T.Vector3(b.x-a.x,b.y-a.y,b.z-a.z).normalize()
   let e=new T.Vector3(0,1,0); if(Math.abs(d.y)>.98)e.set(1,0,0)
   let f=d.clone().cross(e).normalize();e.crossVectors(d,f)
   let prev,prev2
   for(let i=0;i<=n;i++){
    let t=Math.PI*2*i/n,s=Math.sin(t),c=Math.cos(t)
    let x=f.x*c+e.x*s,y=f.y*c+e.y*s,z=f.z*c+e.z*s
    let p=v(a.x+x*r,a.y+y*r,a.z+z*r),q=v(b.x+x*r2,b.y+y*r2,b.z+z*r2)
    if(i)this.quad(prev,p,q,prev2,rgb(col,.83+y*.27+x*.13))
    prev=p;prev2=q
   }
 }
 face(p,w,h,col,id=-1){
   this.quad(off(p,-w/2,-h/2),off(p,w/2,-h/2),off(p,w/2,h/2),off(p,-w/2,h/2),col,id)
 }
 flare(p,col,w,h=w){
  const i=this.pos.length/3
  for(let j=0;j<4;j++){
    this.pos.push(p.x,p.y,p.z); this.color.push(...col);this.uv.push(j==1||j==2?w:-w,j<2?-h:h,0)
  }
  this.indices.push(i,i+1,i+2,i+2,i+3,i)
 }
 mesh(mat){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3))
  g.setAttribute('tint',new T.Float32BufferAttribute(this.color,3))
  g.setAttribute('param',new T.Float32BufferAttribute(this.uv,3))
  g.setIndex(this.indices)
  g.computeBoundingSphere()
  const mesh=new T.Mesh(g,mat);mesh.matrixAutoUpdate=false
  return mesh
 }
}
export function townMaterials(day,signs,banners,glass,fogCol,noise,[shop,offices],cargo){
 const shared={fogCol:{value:fogCol},bill:{value:signs},banner:{value:banners},glass:{value:glass},day:{value:+day},
  grime:{value:noise},shop:{value:shop},offices:{value:offices},cargo:{value:cargo}}
 const sceneMat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:shared,
 vertexShader:`
  attribute vec3 tint,param;
  varying vec3 vTint,vUV,vPos;
  void main(){
   vPos=position;vTint=tint;vUV=param;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  }`,
 fragmentShader:`
  varying vec3 vTint,vUV,vPos;
  uniform sampler2D bill,banner,glass,grime,shop,offices,cargo;
  uniform float day;
  uniform vec3 fogCol;
  void main(){
   if(cameraPosition.y<0.&&vPos.y<-.02)discard;
   vec3 c=vTint;
   float id=floor(vUV.z+.5); vec2 uv=vUV.xy;
   vec3 norm=normalize(cross(dFdx(vPos),dFdy(vPos)));
   if(id>49.5){
     c*=texture2D(cargo,vec2(uv.x,(uv.y*.976+.012+id-50.)*.5)).rgb;
   }else if(id>44.5){
     vec2 coordinate=vec2(uv.x*.734+.13,.243*uv.y+.003+(id-45.)*.25);
     c*=texture2D(shop,coordinate).rgb;
     c+=vec3(.006,.013,.028)+day*vec3(.032,.018,.015);
   }else if(id>39.5){
     id-=40.;
     vec2 u=vec2(mod(id,2.),1.-floor(id*.5))*.5;
     vec2 f=fract(uv)*.496+.002;
     vec2 grad=uv*.5;
     vec3 windows=textureGrad(glass,u+f,dFdx(grad),dFdy(grad)).rgb;
     vec3 dir=normalize(vPos-cameraPosition);
     vec3 ray=reflect(dir,norm);
     if(id<2.5){
       windows=texture2D(offices,uv*(1.+id*.136)+id*vec2(.31,.41)).rgb*1.72;
     }
     float band=1.-smoothstep(.08,.55,abs(ray.y-.08));
     float sun=pow(max(dot(ray,normalize(vec3(.4,.11,-1.))),0.),9.);
     vec3 reflectSky=mix(vec3(.045,.135,.23),vec3(.69,.36,.24),day)*(.07+.19*band);
     reflectSky+=vec3(1.,.45,.12)*sun*day*.75;
     c=c*windows+reflectSky*(.26+.7*windows.b)*smoothstep(3.,24.,vPos.y);
   }else if(id>31.5){
     id-=32.;
     c*=texture2D(banner,(vec2(mod(id,2.),3.-floor(id*.5))+.012+.976*uv)/vec2(2.,4.)).rgb;
   }else if(id>-.5){
     c*=texture2D(bill,(vec2(mod(id,8.),3.-floor(id*.125))+.009+.982*uv)/vec2(8.,4.)).rgb;
   }
   float dist=length(vPos-cameraPosition);
   if(dist>520.)discard;
   float fog=1.-exp(-pow(dist*mix(.0058,.0038,day),1.58));
   vec3 haze=fogCol*(1.-.54*smoothstep(3.,115.,vPos.y));
   if(id<-.5){
    vec2 sampleAt=(vPos.xz+vec2(.62,1.)*vPos.y);
    vec4 n=texture2D(grime,sampleAt*.2);
    float grain=.06+.54*n.g+.43*n.r+.52*n.b+.36*n.a;
    float lamp=.55+.32*sin(vPos.x*.274)*cos(vPos.z*.244);
    vec3 shade=mix(vec3(.4,.48,.64)+lamp*.83,vec3(.6,.55,.61)+max(0.,dot(norm,normalize(vec3(.42,.43,-1.))))*vec3(1.5,.9,.33),day);
    c*=mix(shade*grain*(.53+.47*smoothstep(.0,2.4,vPos.y)),vec3(1.),smoothstep(.58,1.7,max(c.r,max(c.g,c.b))));
   }
   c=mix(c,haze,fog);
   gl_FragColor=vec4(c,1.);
  }`})
 const glowMat=new T.ShaderMaterial({uniforms:shared,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
 vertexShader:`
 attribute vec3 tint,param;
 varying vec3 vTint; varying vec2 vUV;
 void main(){
  vec4 p=viewMatrix*vec4(position,1.);
  float d=length(p.xyz);vTint=tint*exp(-.011*d)*smoothstep(.05,1.8,-p.z);
  vUV=sign(param.xy);
  p.xy+=param.xy*.5*(1.+d*.007);
  p.z+=min(.28,d*.05);
  gl_Position=projectionMatrix*p;
 }`,fragmentShader:`
 varying vec3 vTint; varying vec2 vUV;
 void main(){
  float r=length(vUV);
  gl_FragColor=vec4(vTint*(.70*exp(-5.2*r)+.3*exp(-19.*r))*max(0.,1.-r*r),1.);
 }`})
 return {sceneMat,glowMat}
}
