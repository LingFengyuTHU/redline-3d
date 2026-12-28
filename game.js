(()=>{var at=(l,e,t)=>Math.max(e,Math.min(t,l)),Zr=(l,e,t)=>l+(e-l)*t,Hi=(l,e,t,i)=>Zr(l,e,1-Math.exp(-t*i)),ll=(l,e)=>(l%e+e)%e,_i=Math.PI*2,$t=(l,e)=>ll(l+e*.5,e)-e*.5,Ct=l=>()=>(l=Math.imul(1664525,l)+1013904223>>>0)/4294967296,Lo=["简单","进阶","困难"],Ed=[{name:"霓港环线",en:"NEON HARBOR",level:2,weather:"大雨",temp:13,clock:"23:46",areas:["中央通","金融街","海峡大桥","东岸码头","湾岸隧道","星野町","中央通"],points:[[0,0],[0,355,46,100],[375,355,32],[375,421,32],[60,421,36],[60,495,36],[427,495,43],[492,560,46],[572,560,38],[637,625,47],[1080,625,43,100],[1080,325,36],[768,325,27],[768,381,27],[940,381,30],[940,443,30],[678,443,45],[678,235,49,77],[1070,235,38],[1070,125,35],[964,58,35],[964,-55,42],[1060,-123,37],[1060,-221,37],[737,-221,31],[737,-157,31],[907,-157,33],[907,-89,33],[604,-89,36],[535,-178,47],[457,-178,32],[390,-70,46],[245,-70,38],[245,-315,40],[0,-315,42,108]],zones:[3,9,10,18,23,33],ramps:[[0,66],[5,80],[9,85],[17,157],[32,34]]},{name:"落日海岸",en:"COSTA SOL",level:0,weather:"晴朗",temp:26,clock:"18:27",areas:["棕榈大道","落日湾","日曜跨海桥","远洋港","西岬路","滨海大道","棕榈大道"],points:[[0,0],[0,170,92],[-155,336,112],[-155,553,81,75],[185,553,129],[331,497,147],[527,118,117],[753,-52,108],[753,-324,92,88],[473,-324,55],[473,-212,55],[626,-212,50],[626,-107,50],[295,-107,84],[193,-351,82],[0,-351,97]],zones:[2,5,6,8,13,15],ramps:[[3,126],[5,125],[15,108]]}],Hr=(l,e,t=0,i=0)=>({x:l.x-e*l.sn+t*l.c,y:i,z:l.z-e*l.c-t*l.sn,yaw:l.yaw,sn:l.sn,c:l.c});function Ko(l,e,t,i=0,n=0){let a=l.yaw-t*e,r=Math.cos(a),s=Math.sin(a);return{x:l.x+(l.c-r)/t+i*r,y:n,z:l.z+(s-l.sn)/t-i*s,c:r,sn:s,yaw:a}}function Qc(l){let e=Ed[l],t=e.points.map(([I,v,S,F])=>({x:I,z:-v,r:S,extra:F})),i=(I,v)=>Math.atan2(I.x-v.x,I.z-v.z),n=(I,v)=>({...I,y:0,yaw:v,c:Math.cos(v),sn:Math.sin(v)}),a=[],r=[],s=[],m=[],c=0,o=n(t[0],0);for(let I=1;I<=t.length;I++){let v=t[I%t.length],S=t[(I+1)%t.length],F=i(v,S),_=$t(o.yaw-F,_i),A=Math.sign(_),z=(v.r||0)*Math.tan(Math.abs(_)/2),X=Hr(n(v,o.yaw),-z),O=Math.hypot(X.x-o.x,X.z-o.z);if((X.x-o.x)*o.sn+(X.z-o.z)*o.c>.001)throw Error("Overlapping bends at "+I);if(a.push({s:c,origin:o,k:0}),c+=O,I===t.length)break;let x=v.r*Math.abs(_),ae=A/v.r,ee={s:c,end:c+x,angle:_,side:A,r:v.r,k:ae,origin:X};if(a.push(ee),r[I]=ee,v.extra){let q=v.extra*2+x,y=c-v.extra,Y=v.r+v.extra;if(Math.abs(Math.abs(_)-Math.PI/2)>.001||O<v.extra)throw Error("Invalid bypass "+I);let W=Hr(X,-v.extra),k=A*6.45,Q={s:y,end:y+q,side:A,span:q,lane:k,r:Y,wide:l?2.39:2.18,length:(Y-6.45)*Math.abs(_),k:A/(Y-6.45)};Q.at=(G,te=k,ie=0)=>Ko(W,G/q*Y*Math.abs(_),A/Y,te,ie),m.push(Q)}let p=s.at(-1);p&&p.side===A&&c-p.end<13?(p.end=ee.end,p.angle+=_,p.r=Math.min(p.r,v.r)):s.push({...ee}),c+=x,o=Hr(n(v,F),z)}r[0]={s:0,end:0};let $=e.ramps.map(([I,v])=>({s:r[I].end+v,length:14,w:2.22,h:1.42})),d=e.zones.map((I,v)=>v===2?r[I].s-(l?20:112):r[I].end),f=I=>{let v=ll(I,c);return d.filter(S=>v>=S).length},H=[.2,.77].map(I=>Zr(d[1],d[2],I)),Z=new Uint16Array(Math.ceil(c)+1);for(let I=0,v=0;I<Z.length;I++){for(;a[v+1]?.s<=I;)v++;Z[I]=v}function B(I,v=0,S=0){let F=ll(I,c),_=Z[Math.floor(F)];a[_+1]?.s<=F&&_++;let A=a[_];return A.k?Ko(A.origin,F-A.s,A.k,v,S):Hr(A.origin,F-A.s,v,S)}let u=(I,v=9)=>$t(B(I-v).yaw-B(I+v).yaw,_i)/(2*v);function D(I,v,S,F){if(!F)return B(I,v,S);let _=$t(I-F.s,c);return _>=0&&_<=F.span?F.at(_,v,S):B(I,v,S)}let h=Array.from({length:Math.ceil(c)},(I,v)=>B(v)),R=[];function N(I,v,S=null,F=!1){R.push({s:ll(I,c),x:v,cut:S,id:R.length,high:F})}for(let I of $)N(I.s+31,0,null,!0),N(I.s-26,0);for(let I of m)N(I.s+I.span*.54,I.lane,I);for(let I of s){if(I.r>60||Math.abs(I.angle)<1.3)continue;let v=I.end+17;!m.some(S=>v>S.s-32&&v<S.end+25)&&!$.some(S=>Math.abs($t(S.s-v,c))<80)&&N(v,4*I.side)}for(let I=240;I<c;I+=325)!R.some(v=>Math.abs($t(v.s-I,c))<101)&&!m.some(v=>I>v.s-32&&I<v.end+25)&&N(I,Math.cos(I)>0?2:-2);let E=I=>$.find(v=>{let S=$t(I-v.s,c);return S>=0&&S<=v.length}),g=(I,v)=>{let S=ll(I,c);for(let F of s)if(!(F.s+30<S||v&&F.s<v.end||Math.abs(F.angle)<.63)&&F.r<=100)return F;return null};function L(I,v,S=7){let F=h.map(q=>q.x),_=h.map(q=>q.z),A=Math.min(...F),z=Math.min(..._),X=Math.max(...F)-A,O=Math.max(..._)-z,x=Math.min((I-S*2)/X,(v-S*2)/O),ae=(q,y=null)=>{let Y=D(q,y?.lane||0,0,y);return[(I-X*x)/2+(Y.x-A)*x,(v-O*x)/2+(Y.z-z)*x]},ee="M";for(let q=0;q<510;q++)ee+=ae(c*q/510).map(y=>y.toFixed(2)).join(",")+" ";let p=m.map(q=>"M"+Array.from({length:18},(y,Y)=>ae(q.s+q.span*Y/17,q).join(",")).join(" ")).join(" ");return{point:ae,line:ee+"Z",branches:p}}return{...e,id:l,len:c,at:B,bend:u,area:f,minimap:L,pts:h,turns:s,ramps:$,cuts:m,pickups:R,onLine:D,zones:d,towers:H,rampAt:E,nextTurn:g}}var Wn=document.getElementById("app"),Rr=document.getElementById("touch"),gl=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&matchMedia("(hover:none)").matches;document.body.classList.toggle("mobile",gl);var jl=!1,hr=!1,Ir=!1,Fc=0;function On(){let l=gl&&jl&&innerHeight>innerWidth;Wn.classList.toggle("rotate",l);let e=l?innerHeight:innerWidth,t=l?innerWidth:innerHeight;return Wn.style.width=e+"px",Wn.style.height=t+"px",Wn.classList.toggle("compact",gl&&jl&&t<580),{width:e,height:t,rotate:l}}async function qo(){if(!gl)return;jl=!0,On();let l=++Fc;if(!document.fullscreenElement&&document.documentElement.requestFullscreen)try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),Ir=!0}catch{}if(!(!jl||Fc!==l))try{await screen.orientation.lock("landscape"),hr=!0,jl||yc()}catch{}}function yc(){if(!(!jl&&!hr&&!Ir)){if(jl=!1,Fc++,hr)try{screen.orientation.unlock()}catch{}Ir&&document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),hr=Ir=!1,On()}}function Cn(l){return Wn.classList.contains("rotate")?[l.clientY,innerWidth-l.clientX]:[l.clientX,l.clientY]}var Sd=[["KeyA","KeyD","ShiftLeft","KeyS","KeyW"],["ArrowLeft","ArrowRight","Space","ArrowDown","ArrowUp"]];function Qo(l,e){let t=["向左","向右","氮气","刹车","油门"],i=["◀","▶","N₂O","刹车","油门"];for(let[n,a]of Sd.entries()){let r=document.createElement("section");for(let[s,m]of a.entries()){let c=document.createElement("button");c.dataset.key=m,c.setAttribute("aria-label","P"+(n+1)+" "+t[s]),c.textContent=i[s],c.addEventListener("pointerdown",o=>{o.preventDefault(),c.setPointerCapture(o.pointerId),l(m),c.classList.add("pressed")}),c.addEventListener("lostpointercapture",()=>{e(m),c.classList.remove("pressed")}),r.append(c)}Rr.append(r)}}function Dl(l){if(Rr.classList.toggle("duo",l===2),Rr.hidden=!gl||!l,!l)for(let e of Rr.querySelectorAll(".pressed"))e.classList.remove("pressed")}var B$=0,Nm=1,H$=2;var Em=1,Z$=2,ki=3,Yi=0,Ft=1,dt=2,Ui=0,Ml=1,ui=2,Sm=3,wm=4,R$=5,$l=100,h$=101,I$=102,p$=103,v$=104,j$=200,g$=201,D$=202,J$=203,Or=204,Cr=205,N$=206,E$=207,S$=208,w$=209,M$=210,k$=211,K$=212,L$=213,q$=214,Ss=0,ws=1,Ms=2,kl=3,ks=4,Ks=5,Ls=6,qs=7,Mm=0,Q$=1,F$=2,el=0,y$=1,_$=2,b$=3,A$=4,P$=5,V$=6,X$=7;var km=300,_l=301,bl=302,qn=303,Qs=304,Ta=306,Gi=1e3,ol=1001,Ur=1002,Ut=1003,x$=1004;var za=1005;var Gt=1006,Fs=1007;var Rl=1008,Km=1008,gi=1009,Lm=1010,qm=1011,Qn=1012,ys=1013,hl=1014,Ki=1015,Li=1016,_s=1017,bs=1018,Fn=1020,Qm=35902,Fm=35899,ym=1021,_m=1022,ei=1023,Rn=1026,yn=1027,bm=1028,As=1029,Am=1030,Ps=1031;var Vs=1033,Ya=33776,Ga=33777,Wa=33778,Oa=33779,Xs=35840,xs=35841,Ts=35842,zs=35843,Ys=36196,Gs=37492,Ws=37496,Os=37808,Cs=37809,Us=37810,ec=37811,tc=37812,ic=37813,lc=37814,nc=37815,ac=37816,rc=37817,sc=37818,cc=37819,mc=37820,oc=37821,$c=36492,dc=36494,fc=36495,uc=36283,Bc=36284,Hc=36285,Zc=36286;var $a=2300,es=2301,Gr=2302,Bm=2400,Hm=2401,Zm=2402;var T$=3200,z$=3201;var Pm=0,Y$=1,Di="",Qt="srgb",Kl="srgb-linear",da="linear",it="srgb";var wl=7680;var Rm=519,G$=512,W$=513,O$=514,Vm=515,C$=516,U$=517,e6=518,t6=519,ts=35044;var Xm="300 es",Ii=2e3,fa=2001;var Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _c=Math.PI/180,is=180/Math.PI;function Ti(){let l=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bt[l&255]+bt[l>>8&255]+bt[l>>16&255]+bt[l>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]).toLowerCase()}function We(l,e,t){return Math.max(e,Math.min(t,l))}function wd(l,e){return(l%e+e)%e}function bc(l,e,t){return(1-t)*l+t*e}function Mi(l,e){switch(e.constructor){case Float32Array:return l;case Uint32Array:return l/4294967295;case Uint16Array:return l/65535;case Uint8Array:return l/255;case Int32Array:return Math.max(l/2147483647,-1);case Int16Array:return Math.max(l/32767,-1);case Int8Array:return Math.max(l/127,-1);default:throw new Error("Invalid component type.")}}function rt(l,e){switch(e.constructor){case Float32Array:return l;case Uint32Array:return Math.round(l*4294967295);case Uint16Array:return Math.round(l*65535);case Uint8Array:return Math.round(l*255);case Int32Array:return Math.round(l*2147483647);case Int16Array:return Math.round(l*32767);case Int8Array:return Math.round(l*127);default:throw new Error("Invalid component type.")}}var Be=class l{constructor(e=0,t=0){l.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*n+e.x,this.y=a*n+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,r,s){let m=i[n+0],c=i[n+1],o=i[n+2],$=i[n+3],d=a[r+0],f=a[r+1],H=a[r+2],Z=a[r+3];if(s===0){e[t+0]=m,e[t+1]=c,e[t+2]=o,e[t+3]=$;return}if(s===1){e[t+0]=d,e[t+1]=f,e[t+2]=H,e[t+3]=Z;return}if($!==Z||m!==d||c!==f||o!==H){let B=1-s,u=m*d+c*f+o*H+$*Z,D=u>=0?1:-1,h=1-u*u;if(h>Number.EPSILON){let N=Math.sqrt(h),E=Math.atan2(N,u*D);B=Math.sin(B*E)/N,s=Math.sin(s*E)/N}let R=s*D;if(m=m*B+d*R,c=c*B+f*R,o=o*B+H*R,$=$*B+Z*R,B===1-s){let N=1/Math.sqrt(m*m+c*c+o*o+$*$);m*=N,c*=N,o*=N,$*=N}}e[t]=m,e[t+1]=c,e[t+2]=o,e[t+3]=$}static multiplyQuaternionsFlat(e,t,i,n,a,r){let s=i[n],m=i[n+1],c=i[n+2],o=i[n+3],$=a[r],d=a[r+1],f=a[r+2],H=a[r+3];return e[t]=s*H+o*$+m*f-c*d,e[t+1]=m*H+o*d+c*$-s*f,e[t+2]=c*H+o*f+s*d-m*$,e[t+3]=o*H-s*$-m*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,a=e._z,r=e._order,s=Math.cos,m=Math.sin,c=s(i/2),o=s(n/2),$=s(a/2),d=m(i/2),f=m(n/2),H=m(a/2);switch(r){case"XYZ":this._x=d*o*$+c*f*H,this._y=c*f*$-d*o*H,this._z=c*o*H+d*f*$,this._w=c*o*$-d*f*H;break;case"YXZ":this._x=d*o*$+c*f*H,this._y=c*f*$-d*o*H,this._z=c*o*H-d*f*$,this._w=c*o*$+d*f*H;break;case"ZXY":this._x=d*o*$-c*f*H,this._y=c*f*$+d*o*H,this._z=c*o*H+d*f*$,this._w=c*o*$-d*f*H;break;case"ZYX":this._x=d*o*$-c*f*H,this._y=c*f*$+d*o*H,this._z=c*o*H-d*f*$,this._w=c*o*$+d*f*H;break;case"YZX":this._x=d*o*$+c*f*H,this._y=c*f*$+d*o*H,this._z=c*o*H-d*f*$,this._w=c*o*$-d*f*H;break;case"XZY":this._x=d*o*$-c*f*H,this._y=c*f*$-d*o*H,this._z=c*o*H+d*f*$,this._w=c*o*$+d*f*H;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],a=t[8],r=t[1],s=t[5],m=t[9],c=t[2],o=t[6],$=t[10],d=i+s+$;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(o-m)*f,this._y=(a-c)*f,this._z=(r-n)*f}else if(i>s&&i>$){let f=2*Math.sqrt(1+i-s-$);this._w=(o-m)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(a+c)/f}else if(s>$){let f=2*Math.sqrt(1+s-i-$);this._w=(a-c)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(m+o)/f}else{let f=2*Math.sqrt(1+$-i-s);this._w=(r-n)/f,this._x=(a+c)/f,this._y=(m+o)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,a=e._z,r=e._w,s=t._x,m=t._y,c=t._z,o=t._w;return this._x=i*o+r*s+n*c-a*m,this._y=n*o+r*m+a*s-i*c,this._z=a*o+r*c+i*m-n*s,this._w=r*o-i*s-n*m-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,a=this._z,r=this._w,s=r*e._w+i*e._x+n*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=r,this._x=i,this._y=n,this._z=a,this;let m=1-s*s;if(m<=Number.EPSILON){let f=1-t;return this._w=f*r+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let c=Math.sqrt(m),o=Math.atan2(c,s),$=Math.sin((1-t)*o)/c,d=Math.sin(t*o)/c;return this._w=r*$+this._w*d,this._x=i*$+this._x*d,this._y=n*$+this._y*d,this._z=a*$+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class l{constructor(e=0,t=0,i=0){l.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,a=e.x,r=e.y,s=e.z,m=e.w,c=2*(r*n-s*i),o=2*(s*t-a*n),$=2*(a*i-r*t);return this.x=t+m*c+r*$-s*o,this.y=i+m*o+s*c-a*$,this.z=n+m*$+a*o-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,a=e.z,r=t.x,s=t.y,m=t.z;return this.x=n*m-a*s,this.y=a*r-i*m,this.z=i*s-n*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new K,Fo=new pi,Xe=class l{constructor(e,t,i,n,a,r,s,m,c){l.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,r,s,m,c)}set(e,t,i,n,a,r,s,m,c){let o=this.elements;return o[0]=e,o[1]=n,o[2]=s,o[3]=t,o[4]=a,o[5]=m,o[6]=i,o[7]=r,o[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,r=i[0],s=i[3],m=i[6],c=i[1],o=i[4],$=i[7],d=i[2],f=i[5],H=i[8],Z=n[0],B=n[3],u=n[6],D=n[1],h=n[4],R=n[7],N=n[2],E=n[5],g=n[8];return a[0]=r*Z+s*D+m*N,a[3]=r*B+s*h+m*E,a[6]=r*u+s*R+m*g,a[1]=c*Z+o*D+$*N,a[4]=c*B+o*h+$*E,a[7]=c*u+o*R+$*g,a[2]=d*Z+f*D+H*N,a[5]=d*B+f*h+H*E,a[8]=d*u+f*R+H*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],r=e[4],s=e[5],m=e[6],c=e[7],o=e[8];return t*r*o-t*s*c-i*a*o+i*s*m+n*a*c-n*r*m}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],r=e[4],s=e[5],m=e[6],c=e[7],o=e[8],$=o*r-s*c,d=s*m-o*a,f=c*a-r*m,H=t*$+i*d+n*f;if(H===0)return this.set(0,0,0,0,0,0,0,0,0);let Z=1/H;return e[0]=$*Z,e[1]=(n*c-o*i)*Z,e[2]=(s*i-n*r)*Z,e[3]=d*Z,e[4]=(o*t-n*m)*Z,e[5]=(n*a-s*t)*Z,e[6]=f*Z,e[7]=(i*m-c*t)*Z,e[8]=(r*t-i*a)*Z,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,r,s){let m=Math.cos(a),c=Math.sin(a);return this.set(i*m,i*c,-i*(m*r+c*s)+r+e,-n*c,n*m,-n*(-c*r+m*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(Pc.makeScale(e,t)),this}rotate(e){return this.premultiply(Pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new Xe;function xm(l){for(let e=l.length-1;e>=0;--e)if(l[e]>=65535)return!0;return!1}function hn(l){return document.createElementNS("http://www.w3.org/1999/xhtml",l)}function i6(){let l=hn("canvas");return l.style.display="block",l}var yo={};function In(l){l in yo||(yo[l]=!0,console.warn(l))}function l6(l,e,t){return new Promise(function(i,n){function a(){switch(l.clientWaitSync(e,l.SYNC_FLUSH_COMMANDS_BIT,0)){case l.WAIT_FAILED:n();break;case l.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var _o=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bo=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){let l={enabled:!0,workingColorSpace:Kl,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===it&&(n.r=zi(n.r),n.g=zi(n.g),n.b=zi(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===it&&(n.r=Hn(n.r),n.g=Hn(n.g),n.b=Hn(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Di?da:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return In("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),l.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return In("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),l.colorSpaceToWorking(n,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return l.define({[Kl]:{primaries:e,whitePoint:i,transfer:da,toXYZ:_o,fromXYZ:bo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:_o,fromXYZ:bo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),l}var Ce=Md();function zi(l){return l<.04045?l*.0773993808:Math.pow(l*.9478672986+.0521327014,2.4)}function Hn(l){return l<.0031308?l*12.92:1.055*Math.pow(l,.41666)-.055}var Cl,ls=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cl===void 0&&(Cl=hn("canvas")),Cl.width=e.width,Cl.height=e.height;let n=Cl.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Cl}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=zi(a[r]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kd=0,pn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,s=n.length;r<s;r++)n[r].isDataTexture?a.push(Vc(n[r].image)):a.push(Vc(n[r]))}else a=Vc(n);i.url=a}return t||(e.images[this.uuid]=i),i}};function Vc(l){return typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap?ls.getDataURL(l):l.data?{data:Array.from(l.data),width:l.width,height:l.height,type:l.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kd=0,Xc=new K,Vt=class l extends Wi{constructor(e=l.DEFAULT_IMAGE,t=l.DEFAULT_MAPPING,i=ol,n=ol,a=Gt,r=Rl,s=ei,m=gi,c=l.DEFAULT_ANISOTROPY,o=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Ti(),this.name="",this.source=new pn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=m,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==km)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case ol:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case ol:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=km;Vt.DEFAULT_ANISOTROPY=1;var Ue=class l{constructor(e=0,t=0,i=0,n=1){l.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*n+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a,m=e.elements,c=m[0],o=m[4],$=m[8],d=m[1],f=m[5],H=m[9],Z=m[2],B=m[6],u=m[10];if(Math.abs(o-d)<.01&&Math.abs($-Z)<.01&&Math.abs(H-B)<.01){if(Math.abs(o+d)<.1&&Math.abs($+Z)<.1&&Math.abs(H+B)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let h=(c+1)/2,R=(f+1)/2,N=(u+1)/2,E=(o+d)/4,g=($+Z)/4,L=(H+B)/4;return h>R&&h>N?h<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(h),n=E/i,a=g/i):R>N?R<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(R),i=E/n,a=L/n):N<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(N),i=g/a,n=L/a),this.set(i,n,a,t),this}let D=Math.sqrt((B-H)*(B-H)+($-Z)*($-Z)+(d-o)*(d-o));return Math.abs(D)<.001&&(D=1),this.x=(B-H)/D,this.y=($-Z)/D,this.z=(d-o)/D,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ns=class extends Wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ue(0,0,e,t),this.scissorTest=!1,this.viewport=new Ue(0,0,e,t);let n={width:e,height:t,depth:i.depth},a=new Vt(n);this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new pn(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends ns{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ua=class extends Vt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=ol,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var as=class extends Vt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=ol,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dl=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,s=a.count;r<s;r++)e.isMesh===!0?e.getVertexPosition(r,Zi):Zi.fromBufferAttribute(a,r),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pr.copy(i.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}let n=e.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Un),vr.subVectors(this.max,Un),Ul.subVectors(e.a,Un),en.subVectors(e.b,Un),tn.subVectors(e.c,Un),nl.subVectors(en,Ul),al.subVectors(tn,en),Jl.subVectors(Ul,tn);let t=[0,-nl.z,nl.y,0,-al.z,al.y,0,-Jl.z,Jl.y,nl.z,0,-nl.x,al.z,0,-al.x,Jl.z,0,-Jl.x,-nl.y,nl.x,0,-al.y,al.x,0,-Jl.y,Jl.x,0];return!xc(t,Ul,en,tn,vr)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,Ul,en,tn,vr))?!1:(jr.crossVectors(nl,al),t=[jr.x,jr.y,jr.z],xc(t,Ul,en,tn,vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new K,new K,new K,new K,new K,new K,new K,new K],Zi=new K,pr=new dl,Ul=new K,en=new K,tn=new K,nl=new K,al=new K,Jl=new K,Un=new K,vr=new K,jr=new K,Nl=new K;function xc(l,e,t,i,n){for(let a=0,r=l.length-3;a<=r;a+=3){Nl.fromArray(l,a);let s=n.x*Math.abs(Nl.x)+n.y*Math.abs(Nl.y)+n.z*Math.abs(Nl.z),m=e.dot(Nl),c=t.dot(Nl),o=i.dot(Nl);if(Math.max(-Math.max(m,c,o),Math.min(m,c,o))>s)return!1}return!0}var Ld=new dl,ea=new K,Tc=new K,fl=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ld.setFromPoints(e).getCenter(i);let n=0;for(let a=0,r=e.length;a<r;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ea,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(Tc)),this.expandByPoint(ea.copy(e.center).sub(Tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ai=new K,zc=new K,gr=new K,rl=new K,Yc=new K,Dr=new K,Gc=new K,vn=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){zc.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),rl.copy(this.origin).sub(zc);let a=e.distanceTo(t)*.5,r=-this.direction.dot(gr),s=rl.dot(this.direction),m=-rl.dot(gr),c=rl.lengthSq(),o=Math.abs(1-r*r),$,d,f,H;if(o>0)if($=r*m-s,d=r*s-m,H=a*o,$>=0)if(d>=-H)if(d<=H){let Z=1/o;$*=Z,d*=Z,f=$*($+r*d+2*s)+d*(r*$+d+2*m)+c}else d=a,$=Math.max(0,-(r*d+s)),f=-$*$+d*(d+2*m)+c;else d=-a,$=Math.max(0,-(r*d+s)),f=-$*$+d*(d+2*m)+c;else d<=-H?($=Math.max(0,-(-r*a+s)),d=$>0?-a:Math.min(Math.max(-a,-m),a),f=-$*$+d*(d+2*m)+c):d<=H?($=0,d=Math.min(Math.max(-a,-m),a),f=d*(d+2*m)+c):($=Math.max(0,-(r*a+s)),d=$>0?a:Math.min(Math.max(-a,-m),a),f=-$*$+d*(d+2*m)+c);else d=r>0?-a:a,$=Math.max(0,-(r*d+s)),f=-$*$+d*(d+2*m)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,$),n&&n.copy(zc).addScaledVector(gr,d),f}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let i=Ai.dot(this.direction),n=Ai.dot(Ai)-i*i,a=e.radius*e.radius;if(n>a)return null;let r=Math.sqrt(a-n),s=i-r,m=i+r;return m<0?null:s<0?this.at(m,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,r,s,m,c=1/this.direction.x,o=1/this.direction.y,$=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),o>=0?(a=(e.min.y-d.y)*o,r=(e.max.y-d.y)*o):(a=(e.max.y-d.y)*o,r=(e.min.y-d.y)*o),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),$>=0?(s=(e.min.z-d.z)*$,m=(e.max.z-d.z)*$):(s=(e.max.z-d.z)*$,m=(e.min.z-d.z)*$),i>m||s>n)||((s>i||i!==i)&&(i=s),(m<n||n!==n)&&(n=m),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,n,a){Yc.subVectors(t,e),Dr.subVectors(i,e),Gc.crossVectors(Yc,Dr);let r=this.direction.dot(Gc),s;if(r>0){if(n)return null;s=1}else if(r<0)s=-1,r=-r;else return null;rl.subVectors(this.origin,e);let m=s*this.direction.dot(Dr.crossVectors(rl,Dr));if(m<0)return null;let c=s*this.direction.dot(Yc.cross(rl));if(c<0||m+c>r)return null;let o=-s*rl.dot(Gc);return o<0?null:this.at(o/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class l{constructor(e,t,i,n,a,r,s,m,c,o,$,d,f,H,Z,B){l.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,r,s,m,c,o,$,d,f,H,Z,B)}set(e,t,i,n,a,r,s,m,c,o,$,d,f,H,Z,B){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=n,u[1]=a,u[5]=r,u[9]=s,u[13]=m,u[2]=c,u[6]=o,u[10]=$,u[14]=d,u[3]=f,u[7]=H,u[11]=Z,u[15]=B,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new l().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/ln.setFromMatrixColumn(e,0).length(),a=1/ln.setFromMatrixColumn(e,1).length(),r=1/ln.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,a=e.z,r=Math.cos(i),s=Math.sin(i),m=Math.cos(n),c=Math.sin(n),o=Math.cos(a),$=Math.sin(a);if(e.order==="XYZ"){let d=r*o,f=r*$,H=s*o,Z=s*$;t[0]=m*o,t[4]=-m*$,t[8]=c,t[1]=f+H*c,t[5]=d-Z*c,t[9]=-s*m,t[2]=Z-d*c,t[6]=H+f*c,t[10]=r*m}else if(e.order==="YXZ"){let d=m*o,f=m*$,H=c*o,Z=c*$;t[0]=d+Z*s,t[4]=H*s-f,t[8]=r*c,t[1]=r*$,t[5]=r*o,t[9]=-s,t[2]=f*s-H,t[6]=Z+d*s,t[10]=r*m}else if(e.order==="ZXY"){let d=m*o,f=m*$,H=c*o,Z=c*$;t[0]=d-Z*s,t[4]=-r*$,t[8]=H+f*s,t[1]=f+H*s,t[5]=r*o,t[9]=Z-d*s,t[2]=-r*c,t[6]=s,t[10]=r*m}else if(e.order==="ZYX"){let d=r*o,f=r*$,H=s*o,Z=s*$;t[0]=m*o,t[4]=H*c-f,t[8]=d*c+Z,t[1]=m*$,t[5]=Z*c+d,t[9]=f*c-H,t[2]=-c,t[6]=s*m,t[10]=r*m}else if(e.order==="YZX"){let d=r*m,f=r*c,H=s*m,Z=s*c;t[0]=m*o,t[4]=Z-d*$,t[8]=H*$+f,t[1]=$,t[5]=r*o,t[9]=-s*o,t[2]=-c*o,t[6]=f*$+H,t[10]=d-Z*$}else if(e.order==="XZY"){let d=r*m,f=r*c,H=s*m,Z=s*c;t[0]=m*o,t[4]=-$,t[8]=c*o,t[1]=d*$+Z,t[5]=r*o,t[9]=f*$-H,t[2]=H*$-f,t[6]=s*o,t[10]=Z*$+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qd,e,Qd)}lookAt(e,t,i){let n=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),sl.crossVectors(i,ni),sl.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),sl.crossVectors(i,ni)),sl.normalize(),Jr.crossVectors(ni,sl),n[0]=sl.x,n[4]=Jr.x,n[8]=ni.x,n[1]=sl.y,n[5]=Jr.y,n[9]=ni.y,n[2]=sl.z,n[6]=Jr.z,n[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,r=i[0],s=i[4],m=i[8],c=i[12],o=i[1],$=i[5],d=i[9],f=i[13],H=i[2],Z=i[6],B=i[10],u=i[14],D=i[3],h=i[7],R=i[11],N=i[15],E=n[0],g=n[4],L=n[8],I=n[12],v=n[1],S=n[5],F=n[9],_=n[13],A=n[2],z=n[6],X=n[10],O=n[14],x=n[3],ae=n[7],ee=n[11],p=n[15];return a[0]=r*E+s*v+m*A+c*x,a[4]=r*g+s*S+m*z+c*ae,a[8]=r*L+s*F+m*X+c*ee,a[12]=r*I+s*_+m*O+c*p,a[1]=o*E+$*v+d*A+f*x,a[5]=o*g+$*S+d*z+f*ae,a[9]=o*L+$*F+d*X+f*ee,a[13]=o*I+$*_+d*O+f*p,a[2]=H*E+Z*v+B*A+u*x,a[6]=H*g+Z*S+B*z+u*ae,a[10]=H*L+Z*F+B*X+u*ee,a[14]=H*I+Z*_+B*O+u*p,a[3]=D*E+h*v+R*A+N*x,a[7]=D*g+h*S+R*z+N*ae,a[11]=D*L+h*F+R*X+N*ee,a[15]=D*I+h*_+R*O+N*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],r=e[1],s=e[5],m=e[9],c=e[13],o=e[2],$=e[6],d=e[10],f=e[14],H=e[3],Z=e[7],B=e[11],u=e[15];return H*(+a*m*$-n*c*$-a*s*d+i*c*d+n*s*f-i*m*f)+Z*(+t*m*f-t*c*d+a*r*d-n*r*f+n*c*o-a*m*o)+B*(+t*c*$-t*s*f-a*r*$+i*r*f+a*s*o-i*c*o)+u*(-n*s*o-t*m*$+t*s*d+n*r*$-i*r*d+i*m*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],r=e[4],s=e[5],m=e[6],c=e[7],o=e[8],$=e[9],d=e[10],f=e[11],H=e[12],Z=e[13],B=e[14],u=e[15],D=$*B*c-Z*d*c+Z*m*f-s*B*f-$*m*u+s*d*u,h=H*d*c-o*B*c-H*m*f+r*B*f+o*m*u-r*d*u,R=o*Z*c-H*$*c+H*s*f-r*Z*f-o*s*u+r*$*u,N=H*$*m-o*Z*m-H*s*d+r*Z*d+o*s*B-r*$*B,E=t*D+i*h+n*R+a*N;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let g=1/E;return e[0]=D*g,e[1]=(Z*d*a-$*B*a-Z*n*f+i*B*f+$*n*u-i*d*u)*g,e[2]=(s*B*a-Z*m*a+Z*n*c-i*B*c-s*n*u+i*m*u)*g,e[3]=($*m*a-s*d*a-$*n*c+i*d*c+s*n*f-i*m*f)*g,e[4]=h*g,e[5]=(o*B*a-H*d*a+H*n*f-t*B*f-o*n*u+t*d*u)*g,e[6]=(H*m*a-r*B*a-H*n*c+t*B*c+r*n*u-t*m*u)*g,e[7]=(r*d*a-o*m*a+o*n*c-t*d*c-r*n*f+t*m*f)*g,e[8]=R*g,e[9]=(H*$*a-o*Z*a-H*i*f+t*Z*f+o*i*u-t*$*u)*g,e[10]=(r*Z*a-H*s*a+H*i*c-t*Z*c-r*i*u+t*s*u)*g,e[11]=(o*s*a-r*$*a-o*i*c+t*$*c+r*i*f-t*s*f)*g,e[12]=N*g,e[13]=(o*Z*n-H*$*n+H*i*d-t*Z*d-o*i*B+t*$*B)*g,e[14]=(H*s*n-r*Z*n-H*i*m+t*Z*m+r*i*B-t*s*B)*g,e[15]=(r*$*n-o*s*n+o*i*m-t*$*m-r*i*d+t*s*d)*g,this}scale(e){let t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),a=1-i,r=e.x,s=e.y,m=e.z,c=a*r,o=a*s;return this.set(c*r+i,c*s-n*m,c*m+n*s,0,c*s+n*m,o*s+i,o*m-n*r,0,c*m-n*s,o*m+n*r,a*m*m+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,r){return this.set(1,i,a,0,e,1,r,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,a=t._x,r=t._y,s=t._z,m=t._w,c=a+a,o=r+r,$=s+s,d=a*c,f=a*o,H=a*$,Z=r*o,B=r*$,u=s*$,D=m*c,h=m*o,R=m*$,N=i.x,E=i.y,g=i.z;return n[0]=(1-(Z+u))*N,n[1]=(f+R)*N,n[2]=(H-h)*N,n[3]=0,n[4]=(f-R)*E,n[5]=(1-(d+u))*E,n[6]=(B+D)*E,n[7]=0,n[8]=(H+h)*g,n[9]=(B-D)*g,n[10]=(1-(d+Z))*g,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,a=ln.set(n[0],n[1],n[2]).length(),r=ln.set(n[4],n[5],n[6]).length(),s=ln.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),e.x=n[12],e.y=n[13],e.z=n[14],Ri.copy(this);let c=1/a,o=1/r,$=1/s;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=o,Ri.elements[5]*=o,Ri.elements[6]*=o,Ri.elements[8]*=$,Ri.elements[9]*=$,Ri.elements[10]*=$,t.setFromRotationMatrix(Ri),i.x=a,i.y=r,i.z=s,this}makePerspective(e,t,i,n,a,r,s=Ii,m=!1){let c=this.elements,o=2*a/(t-e),$=2*a/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n),H,Z;if(m)H=a/(r-a),Z=r*a/(r-a);else if(s===Ii)H=-(r+a)/(r-a),Z=-2*r*a/(r-a);else if(s===fa)H=-r/(r-a),Z=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=o,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=$,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=H,c[14]=Z,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,a,r,s=Ii,m=!1){let c=this.elements,o=2/(t-e),$=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n),H,Z;if(m)H=1/(r-a),Z=r/(r-a);else if(s===Ii)H=-2/(r-a),Z=-(r+a)/(r-a);else if(s===fa)H=-1/(r-a),Z=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=o,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=$,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=H,c[14]=Z,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ln=new K,Ri=new lt,qd=new K(0,0,0),Qd=new K(1,1,1),sl=new K,Jr=new K,ni=new K,Ao=new lt,Po=new pi,vi=class l{constructor(e=0,t=0,i=0,n=l.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,a=n[0],r=n[4],s=n[8],m=n[1],c=n[5],o=n[9],$=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(We(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-o,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(s,f),this._z=Math.atan2(m,c)):(this._y=Math.atan2(-$,a),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-$,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(m,a));break;case"ZYX":this._y=Math.asin(-We($,-1,1)),Math.abs($)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(m,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(We(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-o,c),this._y=Math.atan2(-$,a)):(this._x=0,this._y=Math.atan2(s,f));break;case"XZY":this._z=Math.asin(-We(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-o,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ao.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ao,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Po.setFromEuler(this),this.setFromQuaternion(Po,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fd=0,Vo=new K,nn=new pi,Pi=new lt,Nr=new K,ta=new K,yd=new K,_d=new pi,Xo=new K(1,0,0),xo=new K(0,1,0),To=new K(0,0,1),zo={type:"added"},bd={type:"removed"},an={type:"childadded",child:null},Wc={type:"childremoved",child:null},St=class l extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=l.DEFAULT_UP.clone();let e=new K,t=new vi,i=new pi,n=new K(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new lt},normalMatrix:{value:new Xe}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=l.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=l.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.multiply(nn),this}rotateOnWorldAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.premultiply(nn),this}rotateX(e){return this.rotateOnAxis(Xo,e)}rotateY(e){return this.rotateOnAxis(xo,e)}rotateZ(e){return this.rotateOnAxis(To,e)}translateOnAxis(e,t){return Vo.copy(e).applyQuaternion(this.quaternion),this.position.add(Vo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xo,e)}translateY(e){return this.translateOnAxis(xo,e)}translateZ(e){return this.translateOnAxis(To,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nr.copy(e):Nr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(ta,Nr,this.up):Pi.lookAt(Nr,ta,this.up),this.quaternion.setFromRotationMatrix(Pi),n&&(Pi.extractRotation(n.matrixWorld),nn.setFromRotationMatrix(Pi),this.quaternion.premultiply(nn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zo),an.child=e,this.dispatchEvent(an),an.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bd),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zo),an.child=e,this.dispatchEvent(an),an.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,_d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(s=>({...s})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(s,m){return s[m.uuid]===void 0&&(s[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let m=s.shapes;if(Array.isArray(m))for(let c=0,o=m.length;c<o;c++){let $=m[c];a(e.shapes,$)}else a(e.shapes,m)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let m=0,c=this.material.length;m<c;m++)s.push(a(e.materials,this.material[m]));n.material=s}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let s=0;s<this.children.length;s++)n.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let s=0;s<this.animations.length;s++){let m=this.animations[s];n.animations.push(a(e.animations,m))}}if(t){let s=r(e.geometries),m=r(e.materials),c=r(e.textures),o=r(e.images),$=r(e.shapes),d=r(e.skeletons),f=r(e.animations),H=r(e.nodes);s.length>0&&(i.geometries=s),m.length>0&&(i.materials=m),c.length>0&&(i.textures=c),o.length>0&&(i.images=o),$.length>0&&(i.shapes=$),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),H.length>0&&(i.nodes=H)}return i.object=n,i;function r(s){let m=[];for(let c in s){let o=s[c];delete o.metadata,m.push(o)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};St.DEFAULT_UP=new K(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new K,Vi=new K,Oc=new K,Xi=new K,rn=new K,sn=new K,Yo=new K,Cc=new K,Uc=new K,em=new K,tm=new Ue,im=new Ue,lm=new Ue,xi=class l{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),hi.subVectors(e,t),n.cross(hi);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){hi.subVectors(n,t),Vi.subVectors(i,t),Oc.subVectors(e,t);let r=hi.dot(hi),s=hi.dot(Vi),m=hi.dot(Oc),c=Vi.dot(Vi),o=Vi.dot(Oc),$=r*c-s*s;if($===0)return a.set(0,0,0),null;let d=1/$,f=(c*m-s*o)*d,H=(r*o-s*m)*d;return a.set(1-f-H,H,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,i,n,a,r,s,m){return this.getBarycoord(e,t,i,n,Xi)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(a,Xi.x),m.addScaledVector(r,Xi.y),m.addScaledVector(s,Xi.z),m)}static getInterpolatedAttribute(e,t,i,n,a,r){return tm.setScalar(0),im.setScalar(0),lm.setScalar(0),tm.fromBufferAttribute(e,t),im.fromBufferAttribute(e,i),lm.fromBufferAttribute(e,n),r.setScalar(0),r.addScaledVector(tm,a.x),r.addScaledVector(im,a.y),r.addScaledVector(lm,a.z),r}static isFrontFacing(e,t,i,n){return hi.subVectors(i,t),Vi.subVectors(e,t),hi.cross(Vi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),hi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return l.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return l.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return l.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return l.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return l.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,a=this.c,r,s;rn.subVectors(n,i),sn.subVectors(a,i),Cc.subVectors(e,i);let m=rn.dot(Cc),c=sn.dot(Cc);if(m<=0&&c<=0)return t.copy(i);Uc.subVectors(e,n);let o=rn.dot(Uc),$=sn.dot(Uc);if(o>=0&&$<=o)return t.copy(n);let d=m*$-o*c;if(d<=0&&m>=0&&o<=0)return r=m/(m-o),t.copy(i).addScaledVector(rn,r);em.subVectors(e,a);let f=rn.dot(em),H=sn.dot(em);if(H>=0&&f<=H)return t.copy(a);let Z=f*c-m*H;if(Z<=0&&c>=0&&H<=0)return s=c/(c-H),t.copy(i).addScaledVector(sn,s);let B=o*H-f*$;if(B<=0&&$-o>=0&&f-H>=0)return Yo.subVectors(a,n),s=($-o)/($-o+(f-H)),t.copy(n).addScaledVector(Yo,s);let u=1/(B+Z+d);return r=Z*u,s=d*u,t.copy(i).addScaledVector(rn,r).addScaledVector(sn,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},n6={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cl={h:0,s:0,l:0},Er={h:0,s:0,l:0};function nm(l,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?l+(e-l)*6*t:t<1/2?e:t<2/3?l+(e-l)*6*(2/3-t):l}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ce.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ce.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ce.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ce.workingColorSpace){if(e=wd(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=nm(r,a,e+1/3),this.g=nm(r,a,e),this.b=nm(r,a,e-1/3)}return Ce.colorSpaceToWorking(this,n),this}setStyle(e,t=Qt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=n[1],s=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=n6[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return Ce.workingToColorSpace(At.copy(this),e),Math.round(We(At.r*255,0,255))*65536+Math.round(We(At.g*255,0,255))*256+Math.round(We(At.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ce.workingColorSpace){Ce.workingToColorSpace(At.copy(this),t);let i=At.r,n=At.g,a=At.b,r=Math.max(i,n,a),s=Math.min(i,n,a),m,c,o=(s+r)/2;if(s===r)m=0,c=0;else{let $=r-s;switch(c=o<=.5?$/(r+s):$/(2-r-s),r){case i:m=(n-a)/$+(n<a?6:0);break;case n:m=(a-i)/$+2;break;case a:m=(i-n)/$+4;break}m/=6}return e.h=m,e.s=c,e.l=o,e}getRGB(e,t=Ce.workingColorSpace){return Ce.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Qt){Ce.workingToColorSpace(At.copy(this),e);let t=At.r,i=At.g,n=At.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(cl),this.setHSL(cl.h+e,cl.s+t,cl.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cl),e.getHSL(Er);let i=bc(cl.h,Er.h,t),n=bc(cl.s,Er.s,t),a=bc(cl.l,Er.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},At=new Ke;Ke.NAMES=n6;var Ad=0,ji=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=Ml,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Or,this.blendDst=Cr,this.blendEquation=$l,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=kl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wl,this.stencilZFail=wl,this.stencilZPass=wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ml&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Or&&(i.blendSrc=this.blendSrc),this.blendDst!==Cr&&(i.blendDst=this.blendDst),this.blendEquation!==$l&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==kl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wl&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wl&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wl&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){let r=[];for(let s in a){let m=a[s];delete m.metadata,r.push(m)}return r}if(t){let a=n(e.textures),r=n(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lt=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Mm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new K,Sr=new Be,Pd=0,Pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ts,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array),a=rt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ts&&(e.usage=this.usage),e}};var Ha=class extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Za=class extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pe=class extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vd=0,$i=new lt,am=new St,cn=new K,ai=new dl,ia=new dl,Kt=new K,st=class l extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xm(e)?Za:Ha)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Xe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,i){return $i.makeTranslation(e,t,i),this.applyMatrix4($i),this}scale(e,t,i){return $i.makeScale(e,t,i),this.applyMatrix4($i),this}lookAt(e){return am.lookAt(e),am.updateMatrix(),this.applyMatrix4(am.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cn).negate(),this.translate(cn.x,cn.y,cn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,a=e.length;n<a;n++){let r=e[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let a=t[i];ai.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let s=t[a];ia.setFromBufferAttribute(s),this.morphTargetsRelative?(Kt.addVectors(ai.min,ia.min),ai.expandByPoint(Kt),Kt.addVectors(ai.max,ia.max),ai.expandByPoint(Kt)):(ai.expandByPoint(ia.min),ai.expandByPoint(ia.max))}ai.getCenter(i);let n=0;for(let a=0,r=e.count;a<r;a++)Kt.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(Kt));if(t)for(let a=0,r=t.length;a<r;a++){let s=t[a],m=this.morphTargetsRelative;for(let c=0,o=s.count;c<o;c++)Kt.fromBufferAttribute(s,c),m&&(cn.fromBufferAttribute(e,c),Kt.add(cn)),n=Math.max(n,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),s=[],m=[];for(let L=0;L<i.count;L++)s[L]=new K,m[L]=new K;let c=new K,o=new K,$=new K,d=new Be,f=new Be,H=new Be,Z=new K,B=new K;function u(L,I,v){c.fromBufferAttribute(i,L),o.fromBufferAttribute(i,I),$.fromBufferAttribute(i,v),d.fromBufferAttribute(a,L),f.fromBufferAttribute(a,I),H.fromBufferAttribute(a,v),o.sub(c),$.sub(c),f.sub(d),H.sub(d);let S=1/(f.x*H.y-H.x*f.y);isFinite(S)&&(Z.copy(o).multiplyScalar(H.y).addScaledVector($,-f.y).multiplyScalar(S),B.copy($).multiplyScalar(f.x).addScaledVector(o,-H.x).multiplyScalar(S),s[L].add(Z),s[I].add(Z),s[v].add(Z),m[L].add(B),m[I].add(B),m[v].add(B))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let L=0,I=D.length;L<I;++L){let v=D[L],S=v.start,F=v.count;for(let _=S,A=S+F;_<A;_+=3)u(e.getX(_+0),e.getX(_+1),e.getX(_+2))}let h=new K,R=new K,N=new K,E=new K;function g(L){N.fromBufferAttribute(n,L),E.copy(N);let I=s[L];h.copy(I),h.sub(N.multiplyScalar(N.dot(I))).normalize(),R.crossVectors(E,I);let S=R.dot(m[L])<0?-1:1;r.setXYZW(L,h.x,h.y,h.z,S)}for(let L=0,I=D.length;L<I;++L){let v=D[L],S=v.start,F=v.count;for(let _=S,A=S+F;_<A;_+=3)g(e.getX(_+0)),g(e.getX(_+1)),g(e.getX(_+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new K,a=new K,r=new K,s=new K,m=new K,c=new K,o=new K,$=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let H=e.getX(d+0),Z=e.getX(d+1),B=e.getX(d+2);n.fromBufferAttribute(t,H),a.fromBufferAttribute(t,Z),r.fromBufferAttribute(t,B),o.subVectors(r,a),$.subVectors(n,a),o.cross($),s.fromBufferAttribute(i,H),m.fromBufferAttribute(i,Z),c.fromBufferAttribute(i,B),s.add(o),m.add(o),c.add(o),i.setXYZ(H,s.x,s.y,s.z),i.setXYZ(Z,m.x,m.y,m.z),i.setXYZ(B,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),o.subVectors(r,a),$.subVectors(n,a),o.cross($),i.setXYZ(d+0,o.x,o.y,o.z),i.setXYZ(d+1,o.x,o.y,o.z),i.setXYZ(d+2,o.x,o.y,o.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(s,m){let c=s.array,o=s.itemSize,$=s.normalized,d=new c.constructor(m.length*o),f=0,H=0;for(let Z=0,B=m.length;Z<B;Z++){s.isInterleavedBufferAttribute?f=m[Z]*s.data.stride+s.offset:f=m[Z]*o;for(let u=0;u<o;u++)d[H++]=c[f++]}return new Pt(d,o,$)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new l,i=this.index.array,n=this.attributes;for(let s in n){let m=n[s],c=e(m,i);t.setAttribute(s,c)}let a=this.morphAttributes;for(let s in a){let m=[],c=a[s];for(let o=0,$=c.length;o<$;o++){let d=c[o],f=e(d,i);m.push(f)}t.morphAttributes[s]=m}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let s=0,m=r.length;s<m;s++){let c=r[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let m=this.parameters;for(let c in m)m[c]!==void 0&&(e[c]=m[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let m in i){let c=i[m];e.data.attributes[m]=c.toJSON(e.data)}let n={},a=!1;for(let m in this.morphAttributes){let c=this.morphAttributes[m],o=[];for(let $=0,d=c.length;$<d;$++){let f=c[$];o.push(f.toJSON(e.data))}o.length>0&&(n[m]=o,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let o=n[c];this.setAttribute(c,o.clone(t))}let a=e.morphAttributes;for(let c in a){let o=[],$=a[c];for(let d=0,f=$.length;d<f;d++)o.push($[d].clone(t));this.morphAttributes[c]=o}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,o=r.length;c<o;c++){let $=r[c];this.addGroup($.start,$.count,$.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Go=new lt,El=new vn,wr=new fl,Wo=new K,Mr=new K,kr=new K,Kr=new K,rm=new K,Lr=new K,Oo=new K,qr=new K,mt=class extends St{constructor(e=new st,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){let s=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let s=this.morphTargetInfluences;if(a&&s){Lr.set(0,0,0);for(let m=0,c=a.length;m<c;m++){let o=s[m],$=a[m];o!==0&&(rm.fromBufferAttribute($,e),r?Lr.addScaledVector(rm,o):Lr.addScaledVector(rm.sub(t),o))}t.add(Lr)}return t}raycast(e,t){let i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(a),El.copy(e.ray).recast(e.near),!(wr.containsPoint(El.origin)===!1&&(El.intersectSphere(wr,Wo)===null||El.origin.distanceToSquared(Wo)>(e.far-e.near)**2))&&(Go.copy(a).invert(),El.copy(e.ray).applyMatrix4(Go),!(i.boundingBox!==null&&El.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,El)))}_computeIntersections(e,t,i){let n,a=this.geometry,r=this.material,s=a.index,m=a.attributes.position,c=a.attributes.uv,o=a.attributes.uv1,$=a.attributes.normal,d=a.groups,f=a.drawRange;if(s!==null)if(Array.isArray(r))for(let H=0,Z=d.length;H<Z;H++){let B=d[H],u=r[B.materialIndex],D=Math.max(B.start,f.start),h=Math.min(s.count,Math.min(B.start+B.count,f.start+f.count));for(let R=D,N=h;R<N;R+=3){let E=s.getX(R),g=s.getX(R+1),L=s.getX(R+2);n=Qr(this,u,e,i,c,o,$,E,g,L),n&&(n.faceIndex=Math.floor(R/3),n.face.materialIndex=B.materialIndex,t.push(n))}}else{let H=Math.max(0,f.start),Z=Math.min(s.count,f.start+f.count);for(let B=H,u=Z;B<u;B+=3){let D=s.getX(B),h=s.getX(B+1),R=s.getX(B+2);n=Qr(this,r,e,i,c,o,$,D,h,R),n&&(n.faceIndex=Math.floor(B/3),t.push(n))}}else if(m!==void 0)if(Array.isArray(r))for(let H=0,Z=d.length;H<Z;H++){let B=d[H],u=r[B.materialIndex],D=Math.max(B.start,f.start),h=Math.min(m.count,Math.min(B.start+B.count,f.start+f.count));for(let R=D,N=h;R<N;R+=3){let E=R,g=R+1,L=R+2;n=Qr(this,u,e,i,c,o,$,E,g,L),n&&(n.faceIndex=Math.floor(R/3),n.face.materialIndex=B.materialIndex,t.push(n))}}else{let H=Math.max(0,f.start),Z=Math.min(m.count,f.start+f.count);for(let B=H,u=Z;B<u;B+=3){let D=B,h=B+1,R=B+2;n=Qr(this,r,e,i,c,o,$,D,h,R),n&&(n.faceIndex=Math.floor(B/3),t.push(n))}}}};function Xd(l,e,t,i,n,a,r,s){let m;if(e.side===Ft?m=i.intersectTriangle(r,a,n,!0,s):m=i.intersectTriangle(n,a,r,e.side===Yi,s),m===null)return null;qr.copy(s),qr.applyMatrix4(l.matrixWorld);let c=t.ray.origin.distanceTo(qr);return c<t.near||c>t.far?null:{distance:c,point:qr.clone(),object:l}}function Qr(l,e,t,i,n,a,r,s,m,c){l.getVertexPosition(s,Mr),l.getVertexPosition(m,kr),l.getVertexPosition(c,Kr);let o=Xd(l,e,t,i,Mr,kr,Kr,Oo);if(o){let $=new K;xi.getBarycoord(Oo,Mr,kr,Kr,$),n&&(o.uv=xi.getInterpolatedAttribute(n,s,m,c,$,new Be)),a&&(o.uv1=xi.getInterpolatedAttribute(a,s,m,c,$,new Be)),r&&(o.normal=xi.getInterpolatedAttribute(r,s,m,c,$,new K),o.normal.dot(i.direction)>0&&o.normal.multiplyScalar(-1));let d={a:s,b:m,c,normal:new K,materialIndex:0};xi.getNormal(Mr,kr,Kr,d.normal),o.face=d,o.barycoord=$}return o}var ul=class l extends st{constructor(e=1,t=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};let s=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);let m=[],c=[],o=[],$=[],d=0,f=0;H("z","y","x",-1,-1,i,t,e,r,a,0),H("z","y","x",1,-1,i,t,-e,r,a,1),H("x","z","y",1,1,e,i,t,n,r,2),H("x","z","y",1,-1,e,i,-t,n,r,3),H("x","y","z",1,-1,e,t,i,n,a,4),H("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(m),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe($,2));function H(Z,B,u,D,h,R,N,E,g,L,I){let v=R/g,S=N/L,F=R/2,_=N/2,A=E/2,z=g+1,X=L+1,O=0,x=0,ae=new K;for(let ee=0;ee<X;ee++){let p=ee*S-_;for(let q=0;q<z;q++){let y=q*v-F;ae[Z]=y*D,ae[B]=p*h,ae[u]=A,c.push(ae.x,ae.y,ae.z),ae[Z]=0,ae[B]=0,ae[u]=E>0?1:-1,o.push(ae.x,ae.y,ae.z),$.push(q/g),$.push(1-ee/L),O+=1}}for(let ee=0;ee<L;ee++)for(let p=0;p<g;p++){let q=d+p+z*ee,y=d+p+z*(ee+1),Y=d+(p+1)+z*(ee+1),W=d+(p+1)+z*ee;m.push(q,y,W),m.push(y,Y,W),x+=6}s.addGroup(f,x,I),f+=x,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Al(l){let e={};for(let t in l){e[t]={};for(let i in l[t]){let n=l[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function xt(l){let e={};for(let t=0;t<l.length;t++){let i=Al(l[t]);for(let n in i)e[n]=i[n]}return e}function xd(l){let e=[];for(let t=0;t<l.length;t++)e.push(l[t].clone());return e}function Tm(l){let e=l.getRenderTarget();return e===null?l.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ce.workingColorSpace}var a6={clone:Al,merge:xt},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Al(e.uniforms),this.uniformsGroups=xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ra=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ml=new K,Co=new Be,Uo=new Be,vt=class extends Ra{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ml.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ml.x,ml.y).multiplyScalar(-e/ml.z),ml.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ml.x,ml.y).multiplyScalar(-e/ml.z)}getViewSize(e,t){return this.getViewBounds(e,Co,Uo),t.subVectors(Uo,Co)}setViewOffset(e,t,i,n,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_c*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let m=r.fullWidth,c=r.fullHeight;a+=r.offsetX*n/m,t-=r.offsetY*i/c,n*=r.width/m,i*=r.height/c}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mn=-90,on=1,rs=class extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new vt(mn,on,e,t);n.layers=this.layers,this.add(n);let a=new vt(mn,on,e,t);a.layers=this.layers,this.add(a);let r=new vt(mn,on,e,t);r.layers=this.layers,this.add(r);let s=new vt(mn,on,e,t);s.layers=this.layers,this.add(s);let m=new vt(mn,on,e,t);m.layers=this.layers,this.add(m);let c=new vt(mn,on,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,a,r,s,m]=t;for(let c of t)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,s,m,c,o]=this.children,$=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),H=e.xr.enabled;e.xr.enabled=!1;let Z=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,a),e.setRenderTarget(i,1,n),e.render(t,r),e.setRenderTarget(i,2,n),e.render(t,s),e.setRenderTarget(i,3,n),e.render(t,m),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=Z,e.setRenderTarget(i,5,n),e.render(t,o),e.setRenderTarget($,d,f),e.xr.enabled=H,i.texture.needsPMREMUpdate=!0}},ha=class extends Vt{constructor(e=[],t=_l,i,n,a,r,s,m,c,o){super(e,t,i,n,a,r,s,m,c,o),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ss=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ha(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new ul(5,5,5),a=new Zt({name:"CubemapFromEquirect",uniforms:Al(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ft,blending:Ui});a.uniforms.tEquirect.value=t;let r=new mt(n,a),s=t.minFilter;return t.minFilter===Rl&&(t.minFilter=Gt),new rs(1,10,this).update(e,r),t.minFilter=s,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,n);e.setRenderTarget(a)}},Et=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yd={type:"move"},jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,r=null,s=this._targetRay,m=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let Z of e.hand.values()){let B=t.getJointPose(Z,i),u=this._getHandJoint(c,Z);B!==null&&(u.matrix.fromArray(B.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=B.radius),u.visible=B!==null}let o=c.joints["index-finger-tip"],$=c.joints["thumb-tip"],d=o.position.distanceTo($.position),f=.02,H=.005;c.inputState.pinching&&d>f+H?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-H&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(m.matrix.fromArray(a.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,a.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(a.linearVelocity)):m.hasLinearVelocity=!1,a.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(a.angularVelocity)):m.hasAngularVelocity=!1));s!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Yd)))}return s!==null&&(s.visible=n!==null),m!==null&&(m.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ia=class l{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new l(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var pa=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},va=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ts,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,a=this.stride;n<a;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yt=new K,gn=class l{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array),a=rt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new l(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Dn=class extends ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$n,la=new K,dn=new K,fn=new K,un=new Be,na=new Be,r6=new lt,Fr=new K,aa=new K,yr=new K,e$=new Be,sm=new Be,t$=new Be,ja=class extends St{constructor(e=new Dn){if(super(),this.isSprite=!0,this.type="Sprite",$n===void 0){$n=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new va(t,5);$n.setIndex([0,1,2,0,2,3]),$n.setAttribute("position",new gn(i,3,0,!1)),$n.setAttribute("uv",new gn(i,2,3,!1))}this.geometry=$n,this.material=e,this.center=new Be(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dn.setFromMatrixScale(this.matrixWorld),r6.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dn.multiplyScalar(-fn.z);let i=this.material.rotation,n,a;i!==0&&(a=Math.cos(i),n=Math.sin(i));let r=this.center;_r(Fr.set(-.5,-.5,0),fn,r,dn,n,a),_r(aa.set(.5,-.5,0),fn,r,dn,n,a),_r(yr.set(.5,.5,0),fn,r,dn,n,a),e$.set(0,0),sm.set(1,0),t$.set(1,1);let s=e.ray.intersectTriangle(Fr,aa,yr,!1,la);if(s===null&&(_r(aa.set(-.5,.5,0),fn,r,dn,n,a),sm.set(0,1),s=e.ray.intersectTriangle(Fr,yr,aa,!1,la),s===null))return;let m=e.ray.origin.distanceTo(la);m<e.near||m>e.far||t.push({distance:m,point:la.clone(),uv:xi.getInterpolation(la,Fr,aa,yr,e$,sm,t$,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function _r(l,e,t,i,n,a){un.subVectors(l,t).addScalar(.5).multiply(i),n!==void 0?(na.x=a*un.x-n*un.y,na.y=n*un.x+a*un.y):na.copy(un),l.copy(e),l.x+=na.x,l.y+=na.y,l.applyMatrix4(r6)}var ga=class extends Vt{constructor(e=null,t=1,i=1,n,a,r,s,m,c=Ut,o=Ut,$,d){super(null,r,s,m,c,o,n,a,$,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cm=new K,Gd=new K,Wd=new Xe,wi=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=cm.subVectors(i,t).cross(Gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(cm),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wd.getNormalMatrix(e),n=this.coplanarPoint(cm).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sl=new fl,Od=new Be(.5,.5),br=new K,Jn=class{constructor(e=new wi,t=new wi,i=new wi,n=new wi,a=new wi,r=new wi){this.planes=[e,t,i,n,a,r]}set(e,t,i,n,a,r){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(n),s[4].copy(a),s[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){let n=this.planes,a=e.elements,r=a[0],s=a[1],m=a[2],c=a[3],o=a[4],$=a[5],d=a[6],f=a[7],H=a[8],Z=a[9],B=a[10],u=a[11],D=a[12],h=a[13],R=a[14],N=a[15];if(n[0].setComponents(c-r,f-o,u-H,N-D).normalize(),n[1].setComponents(c+r,f+o,u+H,N+D).normalize(),n[2].setComponents(c+s,f+$,u+Z,N+h).normalize(),n[3].setComponents(c-s,f-$,u-Z,N-h).normalize(),i)n[4].setComponents(m,d,B,R).normalize(),n[5].setComponents(c-m,f-d,u-B,N-R).normalize();else if(n[4].setComponents(c-m,f-d,u-B,N-R).normalize(),t===Ii)n[5].setComponents(c+m,f+d,u+B,N+R).normalize();else if(t===fa)n[5].setComponents(m,d,B,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sl)}intersectsSprite(e){Sl.center.set(0,0,0);let t=Od.distanceTo(e.center);return Sl.radius=.7071067811865476+t,Sl.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sl)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(br.x=n.normal.x>0?e.max.x:e.min.x,br.y=n.normal.y>0?e.max.y:e.min.y,br.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cs=class extends ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ms=new K,os=new K,i$=new lt,ra=new vn,Ar=new fl,mm=new K,l$=new K,$s=class extends St{constructor(e=new st,t=new cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)ms.fromBufferAttribute(t,n-1),os.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=ms.distanceTo(os);e.setAttribute("lineDistance",new Pe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ar.copy(i.boundingSphere),Ar.applyMatrix4(n),Ar.radius+=a,e.ray.intersectsSphere(Ar)===!1)return;i$.copy(n).invert(),ra.copy(e.ray).applyMatrix4(i$);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),m=s*s,c=this.isLineSegments?2:1,o=i.index,d=i.attributes.position;if(o!==null){let f=Math.max(0,r.start),H=Math.min(o.count,r.start+r.count);for(let Z=f,B=H-1;Z<B;Z+=c){let u=o.getX(Z),D=o.getX(Z+1),h=Pr(this,e,ra,m,u,D,Z);h&&t.push(h)}if(this.isLineLoop){let Z=o.getX(H-1),B=o.getX(f),u=Pr(this,e,ra,m,Z,B,H-1);u&&t.push(u)}}else{let f=Math.max(0,r.start),H=Math.min(d.count,r.start+r.count);for(let Z=f,B=H-1;Z<B;Z+=c){let u=Pr(this,e,ra,m,Z,Z+1,Z);u&&t.push(u)}if(this.isLineLoop){let Z=Pr(this,e,ra,m,H-1,f,H-1);Z&&t.push(Z)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){let s=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};function Pr(l,e,t,i,n,a,r){let s=l.geometry.attributes.position;if(ms.fromBufferAttribute(s,n),os.fromBufferAttribute(s,a),t.distanceSqToSegment(ms,os,mm,l$)>i)return;mm.applyMatrix4(l.matrixWorld);let c=e.ray.origin.distanceTo(mm);if(!(c<e.near||c>e.far))return{distance:c,point:l$.clone().applyMatrix4(l.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:l}}var n$=new K,a$=new K,Da=class extends $s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)n$.fromBufferAttribute(t,n),a$.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+n$.distanceTo(a$);e.setAttribute("lineDistance",new Pe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ds=class extends ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},r$=new lt,hm=new vn,Vr=new fl,Xr=new K,Ja=class extends St{constructor(e=new st,t=new ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(n),Vr.radius+=a,e.ray.intersectsSphere(Vr)===!1)return;r$.copy(n).invert(),hm.copy(e.ray).applyMatrix4(r$);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),m=s*s,c=i.index,$=i.attributes.position;if(c!==null){let d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let H=d,Z=f;H<Z;H++){let B=c.getX(H);Xr.fromBufferAttribute($,B),s$(Xr,B,m,n,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min($.count,r.start+r.count);for(let H=d,Z=f;H<Z;H++)Xr.fromBufferAttribute($,H),s$(Xr,H,m,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){let s=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};function s$(l,e,t,i,n,a,r){let s=hm.distanceSqToPoint(l);if(s<t){let m=new K;hm.closestPointToPoint(l,m),m.applyMatrix4(i);let c=n.ray.origin.distanceTo(m);if(c<n.near||c>n.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Na=class extends Vt{constructor(e,t,i,n,a,r,s,m,c){super(e,t,i,n,a,r,s,m,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ll=class extends Vt{constructor(e,t,i=hl,n,a,r,s=Ut,m=Ut,c,o=Rn,$=1){if(o!==Rn&&o!==yn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:$};super(d,n,a,r,s,m,o,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ea=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Sa=class l extends st{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let a=[],r=[],s=[],m=[],c=new K,o=new Be;r.push(0,0,0),s.push(0,0,1),m.push(.5,.5);for(let $=0,d=3;$<=t;$++,d+=3){let f=i+$/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),s.push(0,0,1),o.x=(r[d]/e+1)/2,o.y=(r[d+1]/e+1)/2,m.push(o.x,o.y)}for(let $=1;$<=t;$++)a.push($,$+1,0);this.setIndex(a),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Oi=class l extends st{constructor(e=1,t=1,i=1,n=32,a=1,r=!1,s=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:s,thetaLength:m};let c=this;n=Math.floor(n),a=Math.floor(a);let o=[],$=[],d=[],f=[],H=0,Z=[],B=i/2,u=0;D(),r===!1&&(e>0&&h(!0),t>0&&h(!1)),this.setIndex(o),this.setAttribute("position",new Pe($,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function D(){let R=new K,N=new K,E=0,g=(t-e)/i;for(let L=0;L<=a;L++){let I=[],v=L/a,S=v*(t-e)+e;for(let F=0;F<=n;F++){let _=F/n,A=_*m+s,z=Math.sin(A),X=Math.cos(A);N.x=S*z,N.y=-v*i+B,N.z=S*X,$.push(N.x,N.y,N.z),R.set(z,g,X).normalize(),d.push(R.x,R.y,R.z),f.push(_,1-v),I.push(H++)}Z.push(I)}for(let L=0;L<n;L++)for(let I=0;I<a;I++){let v=Z[I][L],S=Z[I+1][L],F=Z[I+1][L+1],_=Z[I][L+1];(e>0||I!==0)&&(o.push(v,S,_),E+=3),(t>0||I!==a-1)&&(o.push(S,F,_),E+=3)}c.addGroup(u,E,0),u+=E}function h(R){let N=H,E=new Be,g=new K,L=0,I=R===!0?e:t,v=R===!0?1:-1;for(let F=1;F<=n;F++)$.push(0,B*v,0),d.push(0,v,0),f.push(.5,.5),H++;let S=H;for(let F=0;F<=n;F++){let A=F/n*m+s,z=Math.cos(A),X=Math.sin(A);g.x=I*X,g.y=B*v,g.z=I*z,$.push(g.x,g.y,g.z),d.push(0,v,0),E.x=z*.5+.5,E.y=X*.5*v+.5,f.push(E.x,E.y),H++}for(let F=0;F<n;F++){let _=N+F,A=S+F;R===!0?o.push(A,A+1,_):o.push(A+1,A,_),L+=3}c.addGroup(u,L,R===!0?1:2),u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(n),t.push(a),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,a=i.length,r;t?r=t:r=e*i[a-1];let s=0,m=a-1,c;for(;s<=m;)if(n=Math.floor(s+(m-s)/2),c=i[n]-r,c<0)s=n+1;else if(c>0)m=n-1;else{m=n;break}if(n=m,i[n]===r)return n/(a-1);let o=i[n],d=i[n+1]-o,f=(r-o)/d;return(n+f)/(a-1)}getTangent(e,t){let n=e-1e-4,a=e+1e-4;n<0&&(n=0),a>1&&(a=1);let r=this.getPoint(n),s=this.getPoint(a),m=t||(r.isVector2?new Be:new K);return m.copy(s).sub(r).normalize(),m}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new K,n=[],a=[],r=[],s=new K,m=new lt;for(let f=0;f<=e;f++){let H=f/e;n[f]=this.getTangentAt(H,new K)}a[0]=new K,r[0]=new K;let c=Number.MAX_VALUE,o=Math.abs(n[0].x),$=Math.abs(n[0].y),d=Math.abs(n[0].z);o<=c&&(c=o,i.set(1,0,0)),$<=c&&(c=$,i.set(0,1,0)),d<=c&&i.set(0,0,1),s.crossVectors(n[0],i).normalize(),a[0].crossVectors(n[0],s),r[0].crossVectors(n[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),s.crossVectors(n[f-1],n[f]),s.length()>Number.EPSILON){s.normalize();let H=Math.acos(We(n[f-1].dot(n[f]),-1,1));a[f].applyMatrix4(m.makeRotationAxis(s,H))}r[f].crossVectors(n[f],a[f])}if(t===!0){let f=Math.acos(We(a[0].dot(a[e]),-1,1));f/=e,n[0].dot(s.crossVectors(a[0],a[e]))>0&&(f=-f);for(let H=1;H<=e;H++)a[H].applyMatrix4(m.makeRotationAxis(n[H],f*H)),r[H].crossVectors(n[H],a[H])}return{tangents:n,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Nn=class extends ri{constructor(e=0,t=0,i=1,n=1,a=0,r=Math.PI*2,s=!1,m=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=s,this.aRotation=m}getPoint(e,t=new Be){let i=t,n=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=n;for(;a>n;)a-=n;a<Number.EPSILON&&(r?a=0:a=n),this.aClockwise===!0&&!r&&(a===n?a=-n:a=a-n);let s=this.aStartAngle+e*a,m=this.aX+this.xRadius*Math.cos(s),c=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let o=Math.cos(this.aRotation),$=Math.sin(this.aRotation),d=m-this.aX,f=c-this.aY;m=d*o-f*$+this.aX,c=d*$+f*o+this.aY}return i.set(m,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fs=class extends Nn{constructor(e,t,i,n,a,r){super(e,t,i,i,n,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function zm(){let l=0,e=0,t=0,i=0;function n(a,r,s,m){l=a,e=s,t=-3*a+3*r-2*s-m,i=2*a-2*r+s+m}return{initCatmullRom:function(a,r,s,m,c){n(r,s,c*(s-a),c*(m-r))},initNonuniformCatmullRom:function(a,r,s,m,c,o,$){let d=(r-a)/c-(s-a)/(c+o)+(s-r)/o,f=(s-r)/o-(m-r)/(o+$)+(m-s)/$;d*=o,f*=o,n(r,s,d,f)},calc:function(a){let r=a*a,s=r*a;return l+e*a+t*r+i*s}}}var xr=new K,om=new zm,$m=new zm,dm=new zm,En=class extends ri{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new K){let i=t,n=this.points,a=n.length,r=(a-(this.closed?0:1))*e,s=Math.floor(r),m=r-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:m===0&&s===a-1&&(s=a-2,m=1);let c,o;this.closed||s>0?c=n[(s-1)%a]:(xr.subVectors(n[0],n[1]).add(n[0]),c=xr);let $=n[s%a],d=n[(s+1)%a];if(this.closed||s+2<a?o=n[(s+2)%a]:(xr.subVectors(n[a-1],n[a-2]).add(n[a-1]),o=xr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,H=Math.pow(c.distanceToSquared($),f),Z=Math.pow($.distanceToSquared(d),f),B=Math.pow(d.distanceToSquared(o),f);Z<1e-4&&(Z=1),H<1e-4&&(H=Z),B<1e-4&&(B=Z),om.initNonuniformCatmullRom(c.x,$.x,d.x,o.x,H,Z,B),$m.initNonuniformCatmullRom(c.y,$.y,d.y,o.y,H,Z,B),dm.initNonuniformCatmullRom(c.z,$.z,d.z,o.z,H,Z,B)}else this.curveType==="catmullrom"&&(om.initCatmullRom(c.x,$.x,d.x,o.x,this.tension),$m.initCatmullRom(c.y,$.y,d.y,o.y,this.tension),dm.initCatmullRom(c.z,$.z,d.z,o.z,this.tension));return i.set(om.calc(m),$m.calc(m),dm.calc(m)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function c$(l,e,t,i,n){let a=(i-e)*.5,r=(n-t)*.5,s=l*l,m=l*s;return(2*t-2*i+a+r)*m+(-3*t+3*i-2*a-r)*s+a*l+t}function Cd(l,e){let t=1-l;return t*t*e}function Ud(l,e){return 2*(1-l)*l*e}function ef(l,e){return l*l*e}function ma(l,e,t,i){return Cd(l,e)+Ud(l,t)+ef(l,i)}function tf(l,e){let t=1-l;return t*t*t*e}function lf(l,e){let t=1-l;return 3*t*t*l*e}function nf(l,e){return 3*(1-l)*l*l*e}function af(l,e){return l*l*l*e}function oa(l,e,t,i,n){return tf(l,e)+lf(l,t)+nf(l,i)+af(l,n)}var wa=class extends ri{constructor(e=new Be,t=new Be,i=new Be,n=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new Be){let i=t,n=this.v0,a=this.v1,r=this.v2,s=this.v3;return i.set(oa(e,n.x,a.x,r.x,s.x),oa(e,n.y,a.y,r.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},us=class extends ri{constructor(e=new K,t=new K,i=new K,n=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new K){let i=t,n=this.v0,a=this.v1,r=this.v2,s=this.v3;return i.set(oa(e,n.x,a.x,r.x,s.x),oa(e,n.y,a.y,r.y,s.y),oa(e,n.z,a.z,r.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends ri{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends ri{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new K){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends ri{constructor(e=new Be,t=new Be,i=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Be){let i=t,n=this.v0,a=this.v1,r=this.v2;return i.set(ma(e,n.x,a.x,r.x),ma(e,n.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends ri{constructor(e=new K,t=new K,i=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new K){let i=t,n=this.v0,a=this.v1,r=this.v2;return i.set(ma(e,n.x,a.x,r.x),ma(e,n.y,a.y,r.y),ma(e,n.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let i=t,n=this.points,a=(n.length-1)*e,r=Math.floor(a),s=a-r,m=n[r===0?r:r-1],c=n[r],o=n[r>n.length-2?n.length-1:r+1],$=n[r>n.length-3?n.length-1:r+2];return i.set(c$(s,m.x,c.x,o.x,$.x),c$(s,m.y,c.y,o.y,$.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new Be().fromArray(n))}return this}},Im=Object.freeze({__proto__:null,ArcCurve:fs,CatmullRomCurve3:En,CubicBezierCurve:wa,CubicBezierCurve3:us,EllipseCurve:Nn,LineCurve:Ma,LineCurve3:Bs,QuadraticBezierCurve:ka,QuadraticBezierCurve3:Ka,SplineCurve:La}),Hs=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Im[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),a=0;for(;a<n.length;){if(n[a]>=i){let r=n[a]-i,s=this.curves[a],m=s.getLength(),c=m===0?0:1-r/m;return s.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,a=this.curves;n<a.length;n++){let r=a[n],s=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,m=r.getPoints(s);for(let c=0;c<m.length;c++){let o=m[c];i&&i.equals(o)||(t.push(o),i=o)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Im[n.type]().fromJSON(n))}return this}},qa=class extends Hs{constructor(e){super(),this.type="Path",this.currentPoint=new Be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ma(this.currentPoint.clone(),new Be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let a=new ka(this.currentPoint.clone(),new Be(e,t),new Be(i,n));return this.curves.push(a),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,a,r){let s=new wa(this.currentPoint.clone(),new Be(e,t),new Be(i,n),new Be(a,r));return this.curves.push(s),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new La(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,a,r){let s=this.currentPoint.x,m=this.currentPoint.y;return this.absarc(e+s,t+m,i,n,a,r),this}absarc(e,t,i,n,a,r){return this.absellipse(e,t,i,i,n,a,r),this}ellipse(e,t,i,n,a,r,s,m){let c=this.currentPoint.x,o=this.currentPoint.y;return this.absellipse(e+c,t+o,i,n,a,r,s,m),this}absellipse(e,t,i,n,a,r,s,m){let c=new Nn(e,t,i,n,a,r,s,m);if(this.curves.length>0){let $=c.getPoint(0);$.equals(this.currentPoint)||this.lineTo($.x,$.y)}this.curves.push(c);let o=c.getPoint(1);return this.currentPoint.copy(o),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sn=class extends qa{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new qa().fromJSON(n))}return this}};function rf(l,e,t=2){let i=e&&e.length,n=i?e[0]*t:l.length,a=s6(l,0,n,t,!0),r=[];if(!a||a.next===a.prev)return r;let s,m,c;if(i&&(a=$f(l,e,a,t)),l.length>80*t){s=1/0,m=1/0;let o=-1/0,$=-1/0;for(let d=t;d<n;d+=t){let f=l[d],H=l[d+1];f<s&&(s=f),H<m&&(m=H),f>o&&(o=f),H>$&&($=H)}c=Math.max(o-s,$-m),c=c!==0?32767/c:0}return Qa(a,r,t,s,m,c,0),r}function s6(l,e,t,i,n){let a;if(n===vf(l,e,t,i)>0)for(let r=e;r<t;r+=i)a=m$(r/i|0,l[r],l[r+1],a);else for(let r=t-i;r>=e;r-=i)a=m$(r/i|0,l[r],l[r+1],a);return a&&wn(a,a.next)&&(ya(a),a=a.next),a}function ql(l,e){if(!l)return l;e||(e=l);let t=l,i;do if(i=!1,!t.steiner&&(wn(t,t.next)||It(t.prev,t,t.next)===0)){if(ya(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Qa(l,e,t,i,n,a,r){if(!l)return;!r&&a&&Hf(l,i,n,a);let s=l;for(;l.prev!==l.next;){let m=l.prev,c=l.next;if(a?cf(l,i,n,a):sf(l)){e.push(m.i,l.i,c.i),ya(l),l=c.next,s=c.next;continue}if(l=c,l===s){r?r===1?(l=mf(ql(l),e),Qa(l,e,t,i,n,a,2)):r===2&&of(l,e,t,i,n,a):Qa(ql(l),e,t,i,n,a,1);break}}}function sf(l){let e=l.prev,t=l,i=l.next;if(It(e,t,i)>=0)return!1;let n=e.x,a=t.x,r=i.x,s=e.y,m=t.y,c=i.y,o=Math.min(n,a,r),$=Math.min(s,m,c),d=Math.max(n,a,r),f=Math.max(s,m,c),H=i.next;for(;H!==e;){if(H.x>=o&&H.x<=d&&H.y>=$&&H.y<=f&&ca(n,s,a,m,r,c,H.x,H.y)&&It(H.prev,H,H.next)>=0)return!1;H=H.next}return!0}function cf(l,e,t,i){let n=l.prev,a=l,r=l.next;if(It(n,a,r)>=0)return!1;let s=n.x,m=a.x,c=r.x,o=n.y,$=a.y,d=r.y,f=Math.min(s,m,c),H=Math.min(o,$,d),Z=Math.max(s,m,c),B=Math.max(o,$,d),u=pm(f,H,e,t,i),D=pm(Z,B,e,t,i),h=l.prevZ,R=l.nextZ;for(;h&&h.z>=u&&R&&R.z<=D;){if(h.x>=f&&h.x<=Z&&h.y>=H&&h.y<=B&&h!==n&&h!==r&&ca(s,o,m,$,c,d,h.x,h.y)&&It(h.prev,h,h.next)>=0||(h=h.prevZ,R.x>=f&&R.x<=Z&&R.y>=H&&R.y<=B&&R!==n&&R!==r&&ca(s,o,m,$,c,d,R.x,R.y)&&It(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;h&&h.z>=u;){if(h.x>=f&&h.x<=Z&&h.y>=H&&h.y<=B&&h!==n&&h!==r&&ca(s,o,m,$,c,d,h.x,h.y)&&It(h.prev,h,h.next)>=0)return!1;h=h.prevZ}for(;R&&R.z<=D;){if(R.x>=f&&R.x<=Z&&R.y>=H&&R.y<=B&&R!==n&&R!==r&&ca(s,o,m,$,c,d,R.x,R.y)&&It(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function mf(l,e){let t=l;do{let i=t.prev,n=t.next.next;!wn(i,n)&&m6(i,t,t.next,n)&&Fa(i,n)&&Fa(n,i)&&(e.push(i.i,t.i,n.i),ya(t),ya(t.next),t=l=n),t=t.next}while(t!==l);return ql(t)}function of(l,e,t,i,n,a){let r=l;do{let s=r.next.next;for(;s!==r.prev;){if(r.i!==s.i&&hf(r,s)){let m=o6(r,s);r=ql(r,r.next),m=ql(m,m.next),Qa(r,e,t,i,n,a,0),Qa(m,e,t,i,n,a,0);return}s=s.next}r=r.next}while(r!==l)}function $f(l,e,t,i){let n=[];for(let a=0,r=e.length;a<r;a++){let s=e[a]*i,m=a<r-1?e[a+1]*i:l.length,c=s6(l,s,m,i,!1);c===c.next&&(c.steiner=!0),n.push(Rf(c))}n.sort(df);for(let a=0;a<n.length;a++)t=ff(n[a],t);return t}function df(l,e){let t=l.x-e.x;if(t===0&&(t=l.y-e.y,t===0)){let i=(l.next.y-l.y)/(l.next.x-l.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function ff(l,e){let t=uf(l,e);if(!t)return e;let i=o6(t,l);return ql(i,i.next),ql(t,t.next)}function uf(l,e){let t=e,i=l.x,n=l.y,a=-1/0,r;if(wn(l,t))return t;do{if(wn(l,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let $=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if($<=i&&$>a&&(a=$,r=t.x<t.next.x?t:t.next,$===i))return r}t=t.next}while(t!==e);if(!r)return null;let s=r,m=r.x,c=r.y,o=1/0;t=r;do{if(i>=t.x&&t.x>=m&&i!==t.x&&c6(n<c?i:a,n,m,c,n<c?a:i,n,t.x,t.y)){let $=Math.abs(n-t.y)/(i-t.x);Fa(t,l)&&($<o||$===o&&(t.x>r.x||t.x===r.x&&Bf(r,t)))&&(r=t,o=$)}t=t.next}while(t!==s);return r}function Bf(l,e){return It(l.prev,l,e.prev)<0&&It(e.next,l,l.next)<0}function Hf(l,e,t,i){let n=l;do n.z===0&&(n.z=pm(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==l);n.prevZ.nextZ=null,n.prevZ=null,Zf(n)}function Zf(l){let e,t=1;do{let i=l,n;l=null;let a=null;for(e=0;i;){e++;let r=i,s=0;for(let c=0;c<t&&(s++,r=r.nextZ,!!r);c++);let m=t;for(;s>0||m>0&&r;)s!==0&&(m===0||!r||i.z<=r.z)?(n=i,i=i.nextZ,s--):(n=r,r=r.nextZ,m--),a?a.nextZ=n:l=n,n.prevZ=a,a=n;i=r}a.nextZ=null,t*=2}while(e>1);return l}function pm(l,e,t,i,n){return l=(l-t)*n|0,e=(e-i)*n|0,l=(l|l<<8)&16711935,l=(l|l<<4)&252645135,l=(l|l<<2)&858993459,l=(l|l<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,l|e<<1}function Rf(l){let e=l,t=l;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==l);return t}function c6(l,e,t,i,n,a,r,s){return(n-r)*(e-s)>=(l-r)*(a-s)&&(l-r)*(i-s)>=(t-r)*(e-s)&&(t-r)*(a-s)>=(n-r)*(i-s)}function ca(l,e,t,i,n,a,r,s){return!(l===r&&e===s)&&c6(l,e,t,i,n,a,r,s)}function hf(l,e){return l.next.i!==e.i&&l.prev.i!==e.i&&!If(l,e)&&(Fa(l,e)&&Fa(e,l)&&pf(l,e)&&(It(l.prev,l,e.prev)||It(l,e.prev,e))||wn(l,e)&&It(l.prev,l,l.next)>0&&It(e.prev,e,e.next)>0)}function It(l,e,t){return(e.y-l.y)*(t.x-e.x)-(e.x-l.x)*(t.y-e.y)}function wn(l,e){return l.x===e.x&&l.y===e.y}function m6(l,e,t,i){let n=zr(It(l,e,t)),a=zr(It(l,e,i)),r=zr(It(t,i,l)),s=zr(It(t,i,e));return!!(n!==a&&r!==s||n===0&&Tr(l,t,e)||a===0&&Tr(l,i,e)||r===0&&Tr(t,l,i)||s===0&&Tr(t,e,i))}function Tr(l,e,t){return e.x<=Math.max(l.x,t.x)&&e.x>=Math.min(l.x,t.x)&&e.y<=Math.max(l.y,t.y)&&e.y>=Math.min(l.y,t.y)}function zr(l){return l>0?1:l<0?-1:0}function If(l,e){let t=l;do{if(t.i!==l.i&&t.next.i!==l.i&&t.i!==e.i&&t.next.i!==e.i&&m6(t,t.next,l,e))return!0;t=t.next}while(t!==l);return!1}function Fa(l,e){return It(l.prev,l,l.next)<0?It(l,e,l.next)>=0&&It(l,l.prev,e)>=0:It(l,e,l.prev)<0||It(l,l.next,e)<0}function pf(l,e){let t=l,i=!1,n=(l.x+e.x)/2,a=(l.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&n<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==l);return i}function o6(l,e){let t=vm(l.i,l.x,l.y),i=vm(e.i,e.x,e.y),n=l.next,a=e.prev;return l.next=e,e.prev=l,t.next=n,n.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function m$(l,e,t,i){let n=vm(l,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ya(l){l.next.prev=l.prev,l.prev.next=l.next,l.prevZ&&(l.prevZ.nextZ=l.nextZ),l.nextZ&&(l.nextZ.prevZ=l.prevZ)}function vm(l,e,t){return{i:l,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vf(l,e,t,i){let n=0;for(let a=e,r=t-i;a<t;a+=i)n+=(l[r]-l[a])*(l[a+1]+l[r+1]),r=a;return n}var jm=class{static triangulate(e,t,i=2){return rf(e,t,i)}},Zn=class l{static area(e){let t=e.length,i=0;for(let n=t-1,a=0;a<t;n=a++)i+=e[n].x*e[a].y-e[a].x*e[n].y;return i*.5}static isClockWise(e){return l.area(e)<0}static triangulateShape(e,t){let i=[],n=[],a=[];o$(e),$$(i,e);let r=e.length;t.forEach(o$);for(let m=0;m<t.length;m++)n.push(r),r+=t[m].length,$$(i,t[m]);let s=jm.triangulate(i,n);for(let m=0;m<s.length;m+=3)a.push(s.slice(m,m+3));return a}};function o$(l){let e=l.length;e>2&&l[e-1].equals(l[0])&&l.pop()}function $$(l,e){for(let t=0;t<e.length;t++)l.push(e[t].x),l.push(e[t].y)}var di=class l extends st{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let a=e/2,r=t/2,s=Math.floor(i),m=Math.floor(n),c=s+1,o=m+1,$=e/s,d=t/m,f=[],H=[],Z=[],B=[];for(let u=0;u<o;u++){let D=u*d-r;for(let h=0;h<c;h++){let R=h*$-a;H.push(R,-D,0),Z.push(0,0,1),B.push(h/s),B.push(1-u/m)}}for(let u=0;u<m;u++)for(let D=0;D<s;D++){let h=D+c*u,R=D+c*(u+1),N=D+1+c*(u+1),E=D+1+c*u;f.push(h,R,E),f.push(R,N,E)}this.setIndex(f),this.setAttribute("position",new Pe(H,3)),this.setAttribute("normal",new Pe(Z,3)),this.setAttribute("uv",new Pe(B,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.width,e.height,e.widthSegments,e.heightSegments)}},_a=class l extends st{constructor(e=.5,t=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);let s=[],m=[],c=[],o=[],$=e,d=(t-e)/n,f=new K,H=new Be;for(let Z=0;Z<=n;Z++){for(let B=0;B<=i;B++){let u=a+B/i*r;f.x=$*Math.cos(u),f.y=$*Math.sin(u),m.push(f.x,f.y,f.z),c.push(0,0,1),H.x=(f.x/t+1)/2,H.y=(f.y/t+1)/2,o.push(H.x,H.y)}$+=d}for(let Z=0;Z<n;Z++){let B=Z*(i+1);for(let u=0;u<i;u++){let D=u+B,h=D,R=D+i+1,N=D+i+2,E=D+1;s.push(h,R,E),s.push(R,N,E)}}this.setIndex(s),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ba=class l extends st{constructor(e=new Sn([new Be(0,.5),new Be(-.5,-.5),new Be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],a=[],r=[],s=0,m=0;if(Array.isArray(e)===!1)c(e);else for(let o=0;o<e.length;o++)c(e[o]),this.addGroup(s,m,o),s+=m,m=0;this.setIndex(i),this.setAttribute("position",new Pe(n,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(r,2));function c(o){let $=n.length/3,d=o.extractPoints(t),f=d.shape,H=d.holes;Zn.isClockWise(f)===!1&&(f=f.reverse());for(let B=0,u=H.length;B<u;B++){let D=H[B];Zn.isClockWise(D)===!0&&(H[B]=D.reverse())}let Z=Zn.triangulateShape(f,H);for(let B=0,u=H.length;B<u;B++){let D=H[B];f=f.concat(D)}for(let B=0,u=f.length;B<u;B++){let D=f[B];n.push(D.x,D.y,0),a.push(0,0,1),r.push(D.x,D.y)}for(let B=0,u=Z.length;B<u;B++){let D=Z[B],h=D[0]+$,R=D[1]+$,N=D[2]+$;i.push(h,R,N),m+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return jf(t,e)}static fromJSON(e,t){let i=[];for(let n=0,a=e.shapes.length;n<a;n++){let r=t[e.shapes[n]];i.push(r)}return new l(i,e.curveSegments)}};function jf(l,e){if(e.shapes=[],Array.isArray(l))for(let t=0,i=l.length;t<i;t++){let n=l[t];e.shapes.push(n.uuid)}else e.shapes.push(l.uuid);return e}var Ql=class l extends st{constructor(e=1,t=32,i=16,n=0,a=Math.PI*2,r=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:s},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let m=Math.min(r+s,Math.PI),c=0,o=[],$=new K,d=new K,f=[],H=[],Z=[],B=[];for(let u=0;u<=i;u++){let D=[],h=u/i,R=0;u===0&&r===0?R=.5/t:u===i&&m===Math.PI&&(R=-.5/t);for(let N=0;N<=t;N++){let E=N/t;$.x=-e*Math.cos(n+E*a)*Math.sin(r+h*s),$.y=e*Math.cos(r+h*s),$.z=e*Math.sin(n+E*a)*Math.sin(r+h*s),H.push($.x,$.y,$.z),d.copy($).normalize(),Z.push(d.x,d.y,d.z),B.push(E+R,1-h),D.push(c++)}o.push(D)}for(let u=0;u<i;u++)for(let D=0;D<t;D++){let h=o[u][D+1],R=o[u][D],N=o[u+1][D],E=o[u+1][D+1];(u!==0||r>0)&&f.push(h,R,E),(u!==i-1||m<Math.PI)&&f.push(R,N,E)}this.setIndex(f),this.setAttribute("position",new Pe(H,3)),this.setAttribute("normal",new Pe(Z,3)),this.setAttribute("uv",new Pe(B,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bl=class l extends st{constructor(e=1,t=.4,i=12,n=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:a},i=Math.floor(i),n=Math.floor(n);let r=[],s=[],m=[],c=[],o=new K,$=new K,d=new K;for(let f=0;f<=i;f++)for(let H=0;H<=n;H++){let Z=H/n*a,B=f/i*Math.PI*2;$.x=(e+t*Math.cos(B))*Math.cos(Z),$.y=(e+t*Math.cos(B))*Math.sin(Z),$.z=t*Math.sin(B),s.push($.x,$.y,$.z),o.x=e*Math.cos(Z),o.y=e*Math.sin(Z),d.subVectors($,o).normalize(),m.push(d.x,d.y,d.z),c.push(H/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let H=1;H<=n;H++){let Z=(n+1)*f+H-1,B=(n+1)*(f-1)+H-1,u=(n+1)*(f-1)+H,D=(n+1)*f+H;r.push(Z,B,D),r.push(B,u,D)}this.setIndex(r),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(m,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Aa=class l extends st{constructor(e=new Ka(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,i=1,n=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:a};let r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let s=new K,m=new K,c=new Be,o=new K,$=[],d=[],f=[],H=[];Z(),this.setIndex(H),this.setAttribute("position",new Pe($,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function Z(){for(let h=0;h<t;h++)B(h);B(a===!1?t:0),D(),u()}function B(h){o=e.getPointAt(h/t,o);let R=r.normals[h],N=r.binormals[h];for(let E=0;E<=n;E++){let g=E/n*Math.PI*2,L=Math.sin(g),I=-Math.cos(g);m.x=I*R.x+L*N.x,m.y=I*R.y+L*N.y,m.z=I*R.z+L*N.z,m.normalize(),d.push(m.x,m.y,m.z),s.x=o.x+i*m.x,s.y=o.y+i*m.y,s.z=o.z+i*m.z,$.push(s.x,s.y,s.z)}}function u(){for(let h=1;h<=t;h++)for(let R=1;R<=n;R++){let N=(n+1)*(h-1)+(R-1),E=(n+1)*h+(R-1),g=(n+1)*h+R,L=(n+1)*(h-1)+R;H.push(N,E,L),H.push(E,g,L)}}function D(){for(let h=0;h<=t;h++)for(let R=0;R<=n;R++)c.x=h/t,c.y=R/n,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new l(new Im[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Pa=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fi=class extends ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pm,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Mn=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T$,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zs=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yr(l,e){return!l||l.constructor===e?l:typeof e.BYTES_PER_ELEMENT=="number"?new e(l):Array.prototype.slice.call(l)}function gf(l){return ArrayBuffer.isView(l)&&!(l instanceof DataView)}var Fl=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],a=t[i-1];i:{e:{let r;t:{l:if(!(e<n)){for(let s=i+2;;){if(n===void 0){if(e<a)break l;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=n,n=t[++i],e<n)break e}r=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let m=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===m)break;if(n=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break i}for(;i<r;){let s=i+r>>>1;e<t[s]?r=s:i=s+1}if(n=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,n)}return this.interpolate_(i,a,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,a=e*n;for(let r=0;r!==n;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rs=class extends Fl{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bm,endingEnd:Bm}}intervalChanged_(e,t,i){let n=this.parameterPositions,a=e-2,r=e+1,s=n[a],m=n[r];if(s===void 0)switch(this.getSettings_().endingStart){case Hm:a=e,s=2*t-i;break;case Zm:a=n.length-2,s=t+n[a]-n[a+1];break;default:a=e,s=i}if(m===void 0)switch(this.getSettings_().endingEnd){case Hm:r=e,m=2*i-t;break;case Zm:r=1,m=i+n[1]-n[0];break;default:r=e-1,m=t}let c=(i-t)*.5,o=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(m-i),this._offsetPrev=a*o,this._offsetNext=r*o}interpolate_(e,t,i,n){let a=this.resultBuffer,r=this.sampleValues,s=this.valueSize,m=e*s,c=m-s,o=this._offsetPrev,$=this._offsetNext,d=this._weightPrev,f=this._weightNext,H=(i-t)/(n-t),Z=H*H,B=Z*H,u=-d*B+2*d*Z-d*H,D=(1+d)*B+(-1.5-2*d)*Z+(-.5+d)*H+1,h=(-1-f)*B+(1.5+f)*Z+.5*H,R=f*B-f*Z;for(let N=0;N!==s;++N)a[N]=u*r[o+N]+D*r[c+N]+h*r[m+N]+R*r[$+N];return a}},hs=class extends Fl{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,r=this.sampleValues,s=this.valueSize,m=e*s,c=m-s,o=(i-t)/(n-t),$=1-o;for(let d=0;d!==s;++d)a[d]=r[c+d]*$+r[m+d]*o;return a}},Is=class extends Fl{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},si=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yr(t,this.TimeBufferType),this.values=Yr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yr(e.times,Array),values:Yr(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Is(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rs(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $a:t=this.InterpolantFactoryMethodDiscrete;break;case es:t=this.InterpolantFactoryMethodLinear;break;case Gr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return es;case this.InterpolantFactoryMethodSmooth:return Gr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,a=0,r=n-1;for(;a!==n&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==n){a>=r&&(r=Math.max(r,1),a=r-1);let s=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*s,r*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let s=0;s!==a;s++){let m=i[s];if(typeof m=="number"&&isNaN(m)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,m),e=!1;break}if(r!==null&&r>m){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,m,r),e=!1;break}r=m}if(n!==void 0&&gf(n))for(let s=0,m=n.length;s!==m;++s){let c=n[s];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Gr,a=e.length-1,r=1;for(let s=1;s<a;++s){let m=!1,c=e[s],o=e[s+1];if(c!==o&&(s!==1||c!==e[0]))if(n)m=!0;else{let $=s*i,d=$-i,f=$+i;for(let H=0;H!==i;++H){let Z=t[$+H];if(Z!==t[d+H]||Z!==t[f+H]){m=!0;break}}}if(m){if(s!==r){e[r]=e[s];let $=s*i,d=r*i;for(let f=0;f!==i;++f)t[d+f]=t[$+f]}++r}}if(a>0){e[r]=e[a];for(let s=a*i,m=r*i,c=0;c!==i;++c)t[m+c]=t[s+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=es;var Hl=class extends si{constructor(e,t,i){super(e,t,i)}};Hl.prototype.ValueTypeName="bool";Hl.prototype.ValueBufferType=Array;Hl.prototype.DefaultInterpolation=$a;Hl.prototype.InterpolantFactoryMethodLinear=void 0;Hl.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends si{constructor(e,t,i,n){super(e,t,i,n)}};ps.prototype.ValueTypeName="color";var vs=class extends si{constructor(e,t,i,n){super(e,t,i,n)}};vs.prototype.ValueTypeName="number";var js=class extends Fl{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,r=this.sampleValues,s=this.valueSize,m=(i-t)/(n-t),c=e*s;for(let o=c+s;c!==o;c+=4)pi.slerpFlat(a,0,r,c-s,r,c,m);return a}},Va=class extends si{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new js(this.times,this.values,this.getValueSize(),e)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends si{constructor(e,t,i){super(e,t,i)}};Zl.prototype.ValueTypeName="string";Zl.prototype.ValueBufferType=Array;Zl.prototype.DefaultInterpolation=$a;Zl.prototype.InterpolantFactoryMethodLinear=void 0;Zl.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends si{constructor(e,t,i,n){super(e,t,i,n)}};gs.prototype.ValueTypeName="vector";var Wr={enabled:!1,files:{},add:function(l,e){this.enabled!==!1&&(this.files[l]=e)},get:function(l){if(this.enabled!==!1)return this.files[l]},remove:function(l){delete this.files[l]},clear:function(){this.files={}}},Ds=class{constructor(e,t,i){let n=this,a=!1,r=0,s=0,m,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(o){s++,a===!1&&n.onStart!==void 0&&n.onStart(o,r,s),a=!0},this.itemEnd=function(o){r++,n.onProgress!==void 0&&n.onProgress(o,r,s),r===s&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(o){n.onError!==void 0&&n.onError(o)},this.resolveURL=function(o){return m?m(o):o},this.setURLModifier=function(o){return m=o,this},this.addHandler=function(o,$){return c.push(o,$),this},this.removeHandler=function(o){let $=c.indexOf(o);return $!==-1&&c.splice($,2),this},this.getHandler=function(o){for(let $=0,d=c.length;$<d;$+=2){let f=c[$],H=c[$+1];if(f.global&&(f.lastIndex=0),f.test(o))return H}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$6=new Ds,kn=class{constructor(e){this.manager=e!==void 0?e:$6,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,a){i.load(e,n,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};kn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bn=new WeakMap,Js=class extends kn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,r=Wr.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let $=Bn.get(r);$===void 0&&($=[],Bn.set(r,$)),$.push({onLoad:t,onError:n})}return r}let s=hn("img");function m(){o(),t&&t(this);let $=Bn.get(this)||[];for(let d=0;d<$.length;d++){let f=$[d];f.onLoad&&f.onLoad(this)}Bn.delete(this),a.manager.itemEnd(e)}function c($){o(),n&&n($),Wr.remove(`image:${e}`);let d=Bn.get(this)||[];for(let f=0;f<d.length;f++){let H=d[f];H.onError&&H.onError($)}Bn.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function o(){s.removeEventListener("load",m,!1),s.removeEventListener("error",c,!1)}return s.addEventListener("load",m,!1),s.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Wr.add(`image:${e}`,s),a.manager.itemStart(e),s.src=e,s}};var Xa=class extends kn{constructor(e){super(e)}load(e,t,i,n){let a=new Vt,r=new Js(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,n),a}},Kn=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xa=class extends Kn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fm=new lt,d$=new K,f$=new K,Ns=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jn,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;d$.setFromMatrixPosition(e.matrixWorld),t.position.copy(d$),f$.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(f$),t.updateMatrixWorld(),fm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fm,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var u$=new lt,sa=new K,um=new K,gm=class extends Ns{constructor(){super(new vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),sa.setFromMatrixPosition(e.matrixWorld),i.position.copy(sa),um.copy(i.position),um.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(um),i.updateMatrixWorld(),n.makeTranslation(-sa.x,-sa.y,-sa.z),u$.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(u$,i.coordinateSystem,i.reversedDepth)}},Ln=class extends Kn{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new gm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ci=class extends Ra{constructor(e=-1,t=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,a=i-e,r=i+e,s=n+t,m=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,o=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,s-=o*this.view.offsetY,m=s-o*this.view.height}this.projectionMatrix.makeOrthographic(a,r,s,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dm=class extends Ns{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yl=class extends Kn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Dm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Es=class extends vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ym="\\[\\]\\.:\\/",Df=new RegExp("["+Ym+"]","g"),Gm="[^"+Ym+"]",Jf="[^"+Ym.replace("\\.","")+"]",Nf=/((?:WC+[\/:])*)/.source.replace("WC",Gm),Ef=/(WCOD+)?/.source.replace("WCOD",Jf),Sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gm),wf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gm),Mf=new RegExp("^"+Nf+Ef+Sf+wf+"$"),kf=["material","materials","bones","map"],Jm=class{constructor(e,t,i){let n=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=i.length;n!==a;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bt=class l{constructor(e,t,i){this.path=t,this.parsedPath=i||l.parseTrackName(t),this.node=l.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new l.Composite(e,t,i):new l(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Df,"")}static parseTrackName(e){let t=Mf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=i.nodeName.substring(n+1);kf.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let s=a[r];if(s.name===t||s.uuid===t)return s;let m=i(s.children);if(m)return m}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,a=t.propertyIndex;if(e||(e=l.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let o=0;o<e.length;o++)if(e[o].name===c){c=o;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[n];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?s=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let m=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}m=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(m=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(m=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[m],this.setValue=this.SetterByBindingTypeAndVersioning[m][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Jm;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qZ=new Float32Array(1);function Wm(l,e,t,i){let n=Kf(i);switch(t){case ym:return l*e;case bm:return l*e/n.components*n.byteLength;case As:return l*e/n.components*n.byteLength;case Am:return l*e*2/n.components*n.byteLength;case Ps:return l*e*2/n.components*n.byteLength;case _m:return l*e*3/n.components*n.byteLength;case ei:return l*e*4/n.components*n.byteLength;case Vs:return l*e*4/n.components*n.byteLength;case Ya:case Ga:return Math.floor((l+3)/4)*Math.floor((e+3)/4)*8;case Wa:case Oa:return Math.floor((l+3)/4)*Math.floor((e+3)/4)*16;case xs:case zs:return Math.max(l,16)*Math.max(e,8)/4;case Xs:case Ts:return Math.max(l,8)*Math.max(e,8)/2;case Ys:case Gs:return Math.floor((l+3)/4)*Math.floor((e+3)/4)*8;case Ws:return Math.floor((l+3)/4)*Math.floor((e+3)/4)*16;case Os:return Math.floor((l+3)/4)*Math.floor((e+3)/4)*16;case Cs:return Math.floor((l+4)/5)*Math.floor((e+3)/4)*16;case Us:return Math.floor((l+4)/5)*Math.floor((e+4)/5)*16;case ec:return Math.floor((l+5)/6)*Math.floor((e+4)/5)*16;case tc:return Math.floor((l+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((l+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((l+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((l+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((l+9)/10)*Math.floor((e+4)/5)*16;case rc:return Math.floor((l+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((l+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((l+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((l+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((l+11)/12)*Math.floor((e+11)/12)*16;case $c:case dc:case fc:return Math.ceil(l/4)*Math.ceil(e/4)*16;case uc:case Bc:return Math.ceil(l/4)*Math.ceil(e/4)*8;case Hc:case Zc:return Math.ceil(l/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kf(l){switch(l){case gi:case Lm:return{byteLength:1,components:1};case Qn:case qm:case Li:return{byteLength:2,components:1};case _s:case bs:return{byteLength:2,components:4};case hl:case ys:case Ki:return{byteLength:4,components:1};case Qm:case Fm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${l}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function q6(){let l=null,e=!1,t=null,i=null;function n(a,r){t(a,r),i=l.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=l.requestAnimationFrame(n),e=!0)},stop:function(){l.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){l=a}}}function _f(l){let e=new WeakMap;function t(s,m){let c=s.array,o=s.usage,$=c.byteLength,d=l.createBuffer();l.bindBuffer(m,d),l.bufferData(m,c,o),s.onUploadCallback();let f;if(c instanceof Float32Array)f=l.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=l.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?f=l.HALF_FLOAT:f=l.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=l.SHORT;else if(c instanceof Uint32Array)f=l.UNSIGNED_INT;else if(c instanceof Int32Array)f=l.INT;else if(c instanceof Int8Array)f=l.BYTE;else if(c instanceof Uint8Array)f=l.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=l.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:$}}function i(s,m,c){let o=m.array,$=m.updateRanges;if(l.bindBuffer(c,s),$.length===0)l.bufferSubData(c,0,o);else{$.sort((f,H)=>f.start-H.start);let d=0;for(let f=1;f<$.length;f++){let H=$[d],Z=$[f];Z.start<=H.start+H.count+1?H.count=Math.max(H.count,Z.start+Z.count-H.start):(++d,$[d]=Z)}$.length=d+1;for(let f=0,H=$.length;f<H;f++){let Z=$[f];l.bufferSubData(c,Z.start*o.BYTES_PER_ELEMENT,o,Z.start,Z.count)}m.clearUpdateRanges()}m.onUploadCallback()}function n(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);let m=e.get(s);m&&(l.deleteBuffer(m.buffer),e.delete(s))}function r(s,m){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let o=e.get(s);(!o||o.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=e.get(s);if(c===void 0)e.set(s,t(s,m));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,m),c.version=s.version}}return{get:n,remove:a,update:r}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Af=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Uf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,eu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,au=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ru=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ou=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$u=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,du=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ru=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Iu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ju=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Du=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ju=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Eu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Su=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ku=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ku=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lu=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_u=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Au=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Gu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ou=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eB=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tB=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,iB=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lB=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nB=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,aB=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rB=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sB=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cB=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mB=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oB=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$B=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dB=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fB=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uB=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,BB=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,HB=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ZB=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RB=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hB=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IB=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pB=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vB=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jB=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gB=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,DB=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,JB=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,NB=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,EB=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,SB=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wB=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,MB=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kB=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,KB=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,LB=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qB=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,QB=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,FB=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yB=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_B=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bB=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AB=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PB=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VB=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XB=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xB=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,TB=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zB=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,YB=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,GB=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WB=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OB=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,CB=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,UB=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,e0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,n0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,r0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,s0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,o0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,u0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,B0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Z0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ze={alphahash_fragment:bf,alphahash_pars_fragment:Af,alphamap_fragment:Pf,alphamap_pars_fragment:Vf,alphatest_fragment:Xf,alphatest_pars_fragment:xf,aomap_fragment:Tf,aomap_pars_fragment:zf,batching_pars_vertex:Yf,batching_vertex:Gf,begin_vertex:Wf,beginnormal_vertex:Of,bsdfs:Cf,iridescence_fragment:Uf,bumpmap_pars_fragment:eu,clipping_planes_fragment:tu,clipping_planes_pars_fragment:iu,clipping_planes_pars_vertex:lu,clipping_planes_vertex:nu,color_fragment:au,color_pars_fragment:ru,color_pars_vertex:su,color_vertex:cu,common:mu,cube_uv_reflection_fragment:ou,defaultnormal_vertex:$u,displacementmap_pars_vertex:du,displacementmap_vertex:fu,emissivemap_fragment:uu,emissivemap_pars_fragment:Bu,colorspace_fragment:Hu,colorspace_pars_fragment:Zu,envmap_fragment:Ru,envmap_common_pars_fragment:hu,envmap_pars_fragment:Iu,envmap_pars_vertex:pu,envmap_physical_pars_fragment:ku,envmap_vertex:vu,fog_vertex:ju,fog_pars_vertex:gu,fog_fragment:Du,fog_pars_fragment:Ju,gradientmap_pars_fragment:Nu,lightmap_pars_fragment:Eu,lights_lambert_fragment:Su,lights_lambert_pars_fragment:wu,lights_pars_begin:Mu,lights_toon_fragment:Ku,lights_toon_pars_fragment:Lu,lights_phong_fragment:qu,lights_phong_pars_fragment:Qu,lights_physical_fragment:Fu,lights_physical_pars_fragment:yu,lights_fragment_begin:_u,lights_fragment_maps:bu,lights_fragment_end:Au,logdepthbuf_fragment:Pu,logdepthbuf_pars_fragment:Vu,logdepthbuf_pars_vertex:Xu,logdepthbuf_vertex:xu,map_fragment:Tu,map_pars_fragment:zu,map_particle_fragment:Yu,map_particle_pars_fragment:Gu,metalnessmap_fragment:Wu,metalnessmap_pars_fragment:Ou,morphinstance_vertex:Cu,morphcolor_vertex:Uu,morphnormal_vertex:eB,morphtarget_pars_vertex:tB,morphtarget_vertex:iB,normal_fragment_begin:lB,normal_fragment_maps:nB,normal_pars_fragment:aB,normal_pars_vertex:rB,normal_vertex:sB,normalmap_pars_fragment:cB,clearcoat_normal_fragment_begin:mB,clearcoat_normal_fragment_maps:oB,clearcoat_pars_fragment:$B,iridescence_pars_fragment:dB,opaque_fragment:fB,packing:uB,premultiplied_alpha_fragment:BB,project_vertex:HB,dithering_fragment:ZB,dithering_pars_fragment:RB,roughnessmap_fragment:hB,roughnessmap_pars_fragment:IB,shadowmap_pars_fragment:pB,shadowmap_pars_vertex:vB,shadowmap_vertex:jB,shadowmask_pars_fragment:gB,skinbase_vertex:DB,skinning_pars_vertex:JB,skinning_vertex:NB,skinnormal_vertex:EB,specularmap_fragment:SB,specularmap_pars_fragment:wB,tonemapping_fragment:MB,tonemapping_pars_fragment:kB,transmission_fragment:KB,transmission_pars_fragment:LB,uv_pars_fragment:qB,uv_pars_vertex:QB,uv_vertex:FB,worldpos_vertex:yB,background_vert:_B,background_frag:bB,backgroundCube_vert:AB,backgroundCube_frag:PB,cube_vert:VB,cube_frag:XB,depth_vert:xB,depth_frag:TB,distanceRGBA_vert:zB,distanceRGBA_frag:YB,equirect_vert:GB,equirect_frag:WB,linedashed_vert:OB,linedashed_frag:CB,meshbasic_vert:UB,meshbasic_frag:e0,meshlambert_vert:t0,meshlambert_frag:i0,meshmatcap_vert:l0,meshmatcap_frag:n0,meshnormal_vert:a0,meshnormal_frag:r0,meshphong_vert:s0,meshphong_frag:c0,meshphysical_vert:m0,meshphysical_frag:o0,meshtoon_vert:$0,meshtoon_frag:d0,points_vert:f0,points_frag:u0,shadow_vert:B0,shadow_frag:H0,sprite_vert:Z0,sprite_frag:R0},He={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},qi={basic:{uniforms:xt([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:xt([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:xt([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:xt([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:xt([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:xt([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:xt([He.points,He.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:xt([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:xt([He.common,He.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:xt([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:xt([He.sprite,He.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:xt([He.common,He.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:xt([He.lights,He.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};qi.physical={uniforms:xt([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var Rc={r:0,b:0,g:0},Pl=new vi,h0=new lt;function I0(l,e,t,i,n,a,r){let s=new Ke(0),m=a===!0?0:1,c,o,$=null,d=0,f=null;function H(h){let R=h.isScene===!0?h.background:null;return R&&R.isTexture&&(R=(h.backgroundBlurriness>0?t:e).get(R)),R}function Z(h){let R=!1,N=H(h);N===null?u(s,m):N&&N.isColor&&(u(N,1),R=!0);let E=l.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(l.autoClear||R)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),l.clear(l.autoClearColor,l.autoClearDepth,l.autoClearStencil))}function B(h,R){let N=H(R);N&&(N.isCubeTexture||N.mapping===Ta)?(o===void 0&&(o=new mt(new ul(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Al(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(E,g,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),Pl.copy(R.backgroundRotation),Pl.x*=-1,Pl.y*=-1,Pl.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Pl.y*=-1,Pl.z*=-1),o.material.uniforms.envMap.value=N,o.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,o.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(Pl)),o.material.toneMapped=Ce.getTransfer(N.colorSpace)!==it,($!==N||d!==N.version||f!==l.toneMapping)&&(o.material.needsUpdate=!0,$=N,d=N.version,f=l.toneMapping),o.layers.enableAll(),h.unshift(o,o.geometry,o.material,0,0,null)):N&&N.isTexture&&(c===void 0&&(c=new mt(new di(2,2),new Zt({name:"BackgroundMaterial",uniforms:Al(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=N,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(N.colorSpace)!==it,N.matrixAutoUpdate===!0&&N.updateMatrix(),c.material.uniforms.uvTransform.value.copy(N.matrix),($!==N||d!==N.version||f!==l.toneMapping)&&(c.material.needsUpdate=!0,$=N,d=N.version,f=l.toneMapping),c.layers.enableAll(),h.unshift(c,c.geometry,c.material,0,0,null))}function u(h,R){h.getRGB(Rc,Tm(l)),i.buffers.color.setClear(Rc.r,Rc.g,Rc.b,R,r)}function D(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(h,R=1){s.set(h),m=R,u(s,m)},getClearAlpha:function(){return m},setClearAlpha:function(h){m=h,u(s,m)},render:Z,addToRenderList:B,dispose:D}}function p0(l,e){let t=l.getParameter(l.MAX_VERTEX_ATTRIBS),i={},n=d(null),a=n,r=!1;function s(v,S,F,_,A){let z=!1,X=$(_,F,S);a!==X&&(a=X,c(a.object)),z=f(v,_,F,A),z&&H(v,_,F,A),A!==null&&e.update(A,l.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,R(v,S,F,_),A!==null&&l.bindBuffer(l.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function m(){return l.createVertexArray()}function c(v){return l.bindVertexArray(v)}function o(v){return l.deleteVertexArray(v)}function $(v,S,F){let _=F.wireframe===!0,A=i[v.id];A===void 0&&(A={},i[v.id]=A);let z=A[S.id];z===void 0&&(z={},A[S.id]=z);let X=z[_];return X===void 0&&(X=d(m()),z[_]=X),X}function d(v){let S=[],F=[],_=[];for(let A=0;A<t;A++)S[A]=0,F[A]=0,_[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:F,attributeDivisors:_,object:v,attributes:{},index:null}}function f(v,S,F,_){let A=a.attributes,z=S.attributes,X=0,O=F.getAttributes();for(let x in O)if(O[x].location>=0){let ee=A[x],p=z[x];if(p===void 0&&(x==="instanceMatrix"&&v.instanceMatrix&&(p=v.instanceMatrix),x==="instanceColor"&&v.instanceColor&&(p=v.instanceColor)),ee===void 0||ee.attribute!==p||p&&ee.data!==p.data)return!0;X++}return a.attributesNum!==X||a.index!==_}function H(v,S,F,_){let A={},z=S.attributes,X=0,O=F.getAttributes();for(let x in O)if(O[x].location>=0){let ee=z[x];ee===void 0&&(x==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),x==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor));let p={};p.attribute=ee,ee&&ee.data&&(p.data=ee.data),A[x]=p,X++}a.attributes=A,a.attributesNum=X,a.index=_}function Z(){let v=a.newAttributes;for(let S=0,F=v.length;S<F;S++)v[S]=0}function B(v){u(v,0)}function u(v,S){let F=a.newAttributes,_=a.enabledAttributes,A=a.attributeDivisors;F[v]=1,_[v]===0&&(l.enableVertexAttribArray(v),_[v]=1),A[v]!==S&&(l.vertexAttribDivisor(v,S),A[v]=S)}function D(){let v=a.newAttributes,S=a.enabledAttributes;for(let F=0,_=S.length;F<_;F++)S[F]!==v[F]&&(l.disableVertexAttribArray(F),S[F]=0)}function h(v,S,F,_,A,z,X){X===!0?l.vertexAttribIPointer(v,S,F,A,z):l.vertexAttribPointer(v,S,F,_,A,z)}function R(v,S,F,_){Z();let A=_.attributes,z=F.getAttributes(),X=S.defaultAttributeValues;for(let O in z){let x=z[O];if(x.location>=0){let ae=A[O];if(ae===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor)),ae!==void 0){let ee=ae.normalized,p=ae.itemSize,q=e.get(ae);if(q===void 0)continue;let y=q.buffer,Y=q.type,W=q.bytesPerElement,k=Y===l.INT||Y===l.UNSIGNED_INT||ae.gpuType===ys;if(ae.isInterleavedBufferAttribute){let Q=ae.data,G=Q.stride,te=ae.offset;if(Q.isInstancedInterleavedBuffer){for(let ie=0;ie<x.locationSize;ie++)u(x.location+ie,Q.meshPerAttribute);v.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ie=0;ie<x.locationSize;ie++)B(x.location+ie);l.bindBuffer(l.ARRAY_BUFFER,y);for(let ie=0;ie<x.locationSize;ie++)h(x.location+ie,p/x.locationSize,Y,ee,G*W,(te+p/x.locationSize*ie)*W,k)}else{if(ae.isInstancedBufferAttribute){for(let Q=0;Q<x.locationSize;Q++)u(x.location+Q,ae.meshPerAttribute);v.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Q=0;Q<x.locationSize;Q++)B(x.location+Q);l.bindBuffer(l.ARRAY_BUFFER,y);for(let Q=0;Q<x.locationSize;Q++)h(x.location+Q,p/x.locationSize,Y,ee,p*W,p/x.locationSize*Q*W,k)}}else if(X!==void 0){let ee=X[O];if(ee!==void 0)switch(ee.length){case 2:l.vertexAttrib2fv(x.location,ee);break;case 3:l.vertexAttrib3fv(x.location,ee);break;case 4:l.vertexAttrib4fv(x.location,ee);break;default:l.vertexAttrib1fv(x.location,ee)}}}}D()}function N(){L();for(let v in i){let S=i[v];for(let F in S){let _=S[F];for(let A in _)o(_[A].object),delete _[A];delete S[F]}delete i[v]}}function E(v){if(i[v.id]===void 0)return;let S=i[v.id];for(let F in S){let _=S[F];for(let A in _)o(_[A].object),delete _[A];delete S[F]}delete i[v.id]}function g(v){for(let S in i){let F=i[S];if(F[v.id]===void 0)continue;let _=F[v.id];for(let A in _)o(_[A].object),delete _[A];delete F[v.id]}}function L(){I(),r=!0,a!==n&&(a=n,c(a.object))}function I(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:s,reset:L,resetDefaultState:I,dispose:N,releaseStatesOfGeometry:E,releaseStatesOfProgram:g,initAttributes:Z,enableAttribute:B,disableUnusedAttributes:D}}function v0(l,e,t){let i;function n(c){i=c}function a(c,o){l.drawArrays(i,c,o),t.update(o,i,1)}function r(c,o,$){$!==0&&(l.drawArraysInstanced(i,c,o,$),t.update(o,i,$))}function s(c,o,$){if($===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,o,0,$);let f=0;for(let H=0;H<$;H++)f+=o[H];t.update(f,i,1)}function m(c,o,$,d){if($===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let H=0;H<c.length;H++)r(c[H],o[H],d[H]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,o,0,d,0,$);let H=0;for(let Z=0;Z<$;Z++)H+=o[Z]*d[Z];t.update(H,i,1)}}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=s,this.renderMultiDrawInstances=m}function j0(l,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");n=l.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(g){return!(g!==ei&&i.convert(g)!==l.getParameter(l.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(g){let L=g===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==gi&&i.convert(g)!==l.getParameter(l.IMPLEMENTATION_COLOR_READ_TYPE)&&g!==Ki&&!L)}function m(g){if(g==="highp"){if(l.getShaderPrecisionFormat(l.VERTEX_SHADER,l.HIGH_FLOAT).precision>0&&l.getShaderPrecisionFormat(l.FRAGMENT_SHADER,l.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&l.getShaderPrecisionFormat(l.VERTEX_SHADER,l.MEDIUM_FLOAT).precision>0&&l.getShaderPrecisionFormat(l.FRAGMENT_SHADER,l.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",o=m(c);o!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",o,"instead."),c=o);let $=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=l.getParameter(l.MAX_TEXTURE_IMAGE_UNITS),H=l.getParameter(l.MAX_VERTEX_TEXTURE_IMAGE_UNITS),Z=l.getParameter(l.MAX_TEXTURE_SIZE),B=l.getParameter(l.MAX_CUBE_MAP_TEXTURE_SIZE),u=l.getParameter(l.MAX_VERTEX_ATTRIBS),D=l.getParameter(l.MAX_VERTEX_UNIFORM_VECTORS),h=l.getParameter(l.MAX_VARYING_VECTORS),R=l.getParameter(l.MAX_FRAGMENT_UNIFORM_VECTORS),N=H>0,E=l.getParameter(l.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:m,textureFormatReadable:r,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:$,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:H,maxTextureSize:Z,maxCubemapSize:B,maxAttributes:u,maxVertexUniforms:D,maxVaryings:h,maxFragmentUniforms:R,vertexTextures:N,maxSamples:E}}function g0(l){let e=this,t=null,i=0,n=!1,a=!1,r=new wi,s=new Xe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function($,d){let f=$.length!==0||d||i!==0||n;return n=d,i=$.length,f},this.beginShadows=function(){a=!0,o(null)},this.endShadows=function(){a=!1},this.setGlobalState=function($,d){t=o($,d,0)},this.setState=function($,d,f){let H=$.clippingPlanes,Z=$.clipIntersection,B=$.clipShadows,u=l.get($);if(!n||H===null||H.length===0||a&&!B)a?o(null):c();else{let D=a?0:i,h=D*4,R=u.clippingState||null;m.value=R,R=o(H,d,h,f);for(let N=0;N!==h;++N)R[N]=t[N];u.clippingState=R,this.numIntersection=Z?this.numPlanes:0,this.numPlanes+=D}};function c(){m.value!==t&&(m.value=t,m.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function o($,d,f,H){let Z=$!==null?$.length:0,B=null;if(Z!==0){if(B=m.value,H!==!0||B===null){let u=f+Z*4,D=d.matrixWorldInverse;s.getNormalMatrix(D),(B===null||B.length<u)&&(B=new Float32Array(u));for(let h=0,R=f;h!==Z;++h,R+=4)r.copy($[h]).applyMatrix4(D,s),r.normal.toArray(B,R),B[R+3]=r.constant}m.value=B,m.needsUpdate=!0}return e.numPlanes=Z,e.numIntersection=0,B}}function D0(l){let e=new WeakMap;function t(r,s){return s===qn?r.mapping=_l:s===Qs&&(r.mapping=bl),r}function i(r){if(r&&r.isTexture){let s=r.mapping;if(s===qn||s===Qs)if(e.has(r)){let m=e.get(r).texture;return t(m,r.mapping)}else{let m=r.image;if(m&&m.height>0){let c=new ss(m.height);return c.fromEquirectangularTexture(l,r),e.set(r,c),r.addEventListener("dispose",n),t(c.texture,r.mapping)}else return null}}return r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let m=e.get(s);m!==void 0&&(e.delete(s),m.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var bn=4,d6=[.125,.215,.35,.446,.526,.582],xl=20,Om=new Ci,f6=new Ke,Cm=null,Um=0,eo=0,to=!1,Xl=(1+Math.sqrt(5))/2,_n=1/Xl,u6=[new K(-Xl,_n,0),new K(Xl,_n,0),new K(-_n,0,Xl),new K(_n,0,Xl),new K(0,Xl,-_n),new K(0,Xl,_n),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],J0=new K,pc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100,a={}){let{size:r=256,position:s=J0}=a;Cm=this._renderer.getRenderTarget(),Um=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,i,n,m,s),t>0&&this._blur(m,0,0,t),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Z6(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H6(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cm,Um,eo),this._renderer.xr.enabled=to,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_l||e.mapping===bl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cm=this._renderer.getRenderTarget(),Um=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:Li,format:ei,colorSpace:Kl,depthBuffer:!1},n=B6(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=B6(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N0(a)),this._blurMaterial=E0(a,e,t)}return n}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Om)}_sceneToCubeUV(e,t,i,n,a){let m=new vt(90,1,t,i),c=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],$=this._renderer,d=$.autoClear,f=$.toneMapping;$.getClearColor(f6),$.toneMapping=el,$.autoClear=!1,$.state.buffers.depth.getReversed()&&($.setRenderTarget(n),$.clearDepth(),$.setRenderTarget(null));let Z=new Lt({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),B=new mt(new ul,Z),u=!1,D=e.background;D?D.isColor&&(Z.color.copy(D),e.background=null,u=!0):(Z.color.copy(f6),u=!0);for(let h=0;h<6;h++){let R=h%3;R===0?(m.up.set(0,c[h],0),m.position.set(a.x,a.y,a.z),m.lookAt(a.x+o[h],a.y,a.z)):R===1?(m.up.set(0,0,c[h]),m.position.set(a.x,a.y,a.z),m.lookAt(a.x,a.y+o[h],a.z)):(m.up.set(0,c[h],0),m.position.set(a.x,a.y,a.z),m.lookAt(a.x,a.y,a.z+o[h]));let N=this._cubeSize;hc(n,R*N,h>2?N:0,N,N),$.setRenderTarget(n),u&&$.render(B,m),$.render(e,m)}B.geometry.dispose(),B.material.dispose(),$.toneMapping=f,$.autoClear=d,e.background=D}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===_l||e.mapping===bl;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Z6()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=H6());let a=n?this._cubemapMaterial:this._equirectMaterial,r=new mt(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let m=this._cubeSize;hc(t,0,0,3*m,2*m),i.setRenderTarget(t),i.render(r,Om)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let a=1;a<n;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=u6[(n-a-1)%u6.length];this._blur(e,a-1,a,r,s)}t.autoClear=i}_blur(e,t,i,n,a){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,n,"latitudinal",a),this._halfBlur(r,e,i,i,n,"longitudinal",a)}_halfBlur(e,t,i,n,a,r,s){let m=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let o=3,$=new mt(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,H=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*xl-1),Z=a/H,B=isFinite(a)?1+Math.floor(o*Z):xl;B>xl&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${B} samples when the maximum is set to ${xl}`);let u=[],D=0;for(let g=0;g<xl;++g){let L=g/Z,I=Math.exp(-L*L/2);u.push(I),g===0?D+=I:g<B&&(D+=2*I)}for(let g=0;g<u.length;g++)u[g]=u[g]/D;d.envMap.value=e.texture,d.samples.value=B,d.weights.value=u,d.latitudinal.value=r==="latitudinal",s&&(d.poleAxis.value=s);let{_lodMax:h}=this;d.dTheta.value=H,d.mipInt.value=h-i;let R=this._sizeLods[n],N=3*R*(n>h-bn?n-h+bn:0),E=4*(this._cubeSize-R);hc(t,N,E,3*R,2*R),m.setRenderTarget(t),m.render($,Om)}};function N0(l){let e=[],t=[],i=[],n=l,a=l-bn+1+d6.length;for(let r=0;r<a;r++){let s=Math.pow(2,n);t.push(s);let m=1/s;r>l-bn?m=d6[r-l+bn-1]:r===0&&(m=0),i.push(m);let c=1/(s-2),o=-c,$=1+c,d=[o,o,$,o,$,$,o,o,$,$,o,$],f=6,H=6,Z=3,B=2,u=1,D=new Float32Array(Z*H*f),h=new Float32Array(B*H*f),R=new Float32Array(u*H*f);for(let E=0;E<f;E++){let g=E%3*2/3-1,L=E>2?0:-1,I=[g,L,0,g+2/3,L,0,g+2/3,L+1,0,g,L,0,g+2/3,L+1,0,g,L+1,0];D.set(I,Z*H*E),h.set(d,B*H*E);let v=[E,E,E,E,E,E];R.set(v,u*H*E)}let N=new st;N.setAttribute("position",new Pt(D,Z)),N.setAttribute("uv",new Pt(h,B)),N.setAttribute("faceIndex",new Pt(R,u)),e.push(N),n>bn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function B6(l,e,t){let i=new Xt(l,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hc(l,e,t,i,n){l.viewport.set(e,t,i,n),l.scissor.set(e,t,i,n)}function E0(l,e,t){let i=new Float32Array(xl),n=new K(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:xl,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${l}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:$o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function H6(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Z6(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function $o(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function S0(l){let e=new WeakMap,t=null;function i(s){if(s&&s.isTexture){let m=s.mapping,c=m===qn||m===Qs,o=m===_l||m===bl;if(c||o){let $=e.get(s),d=$!==void 0?$.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==d)return t===null&&(t=new pc(l)),$=c?t.fromEquirectangular(s,$):t.fromCubemap(s,$),$.texture.pmremVersion=s.pmremVersion,e.set(s,$),$.texture;if($!==void 0)return $.texture;{let f=s.image;return c&&f&&f.height>0||o&&f&&n(f)?(t===null&&(t=new pc(l)),$=c?t.fromEquirectangular(s):t.fromCubemap(s),$.texture.pmremVersion=s.pmremVersion,e.set(s,$),s.addEventListener("dispose",a),$.texture):null}}}return s}function n(s){let m=0,c=6;for(let o=0;o<c;o++)s[o]!==void 0&&m++;return m===c}function a(s){let m=s.target;m.removeEventListener("dispose",a);let c=e.get(m);c!==void 0&&(e.delete(m),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function w0(l){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=l.getExtension("WEBGL_depth_texture")||l.getExtension("MOZ_WEBGL_depth_texture")||l.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=l.getExtension("EXT_texture_filter_anisotropic")||l.getExtension("MOZ_EXT_texture_filter_anisotropic")||l.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=l.getExtension("WEBGL_compressed_texture_s3tc")||l.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||l.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=l.getExtension("WEBGL_compressed_texture_pvrtc")||l.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=l.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&In("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function M0(l,e,t,i){let n={},a=new WeakMap;function r($){let d=$.target;d.index!==null&&e.remove(d.index);for(let H in d.attributes)e.remove(d.attributes[H]);d.removeEventListener("dispose",r),delete n[d.id];let f=a.get(d);f&&(e.remove(f),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function s($,d){return n[d.id]===!0||(d.addEventListener("dispose",r),n[d.id]=!0,t.memory.geometries++),d}function m($){let d=$.attributes;for(let f in d)e.update(d[f],l.ARRAY_BUFFER)}function c($){let d=[],f=$.index,H=$.attributes.position,Z=0;if(f!==null){let D=f.array;Z=f.version;for(let h=0,R=D.length;h<R;h+=3){let N=D[h+0],E=D[h+1],g=D[h+2];d.push(N,E,E,g,g,N)}}else if(H!==void 0){let D=H.array;Z=H.version;for(let h=0,R=D.length/3-1;h<R;h+=3){let N=h+0,E=h+1,g=h+2;d.push(N,E,E,g,g,N)}}else return;let B=new(xm(d)?Za:Ha)(d,1);B.version=Z;let u=a.get($);u&&e.remove(u),a.set($,B)}function o($){let d=a.get($);if(d){let f=$.index;f!==null&&d.version<f.version&&c($)}else c($);return a.get($)}return{get:s,update:m,getWireframeAttribute:o}}function k0(l,e,t){let i;function n(d){i=d}let a,r;function s(d){a=d.type,r=d.bytesPerElement}function m(d,f){l.drawElements(i,f,a,d*r),t.update(f,i,1)}function c(d,f,H){H!==0&&(l.drawElementsInstanced(i,f,a,d*r,H),t.update(f,i,H))}function o(d,f,H){if(H===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,d,0,H);let B=0;for(let u=0;u<H;u++)B+=f[u];t.update(B,i,1)}function $(d,f,H,Z){if(H===0)return;let B=e.get("WEBGL_multi_draw");if(B===null)for(let u=0;u<d.length;u++)c(d[u]/r,f[u],Z[u]);else{B.multiDrawElementsInstancedWEBGL(i,f,0,a,d,0,Z,0,H);let u=0;for(let D=0;D<H;D++)u+=f[D]*Z[D];t.update(u,i,1)}}this.setMode=n,this.setIndex=s,this.render=m,this.renderInstances=c,this.renderMultiDraw=o,this.renderMultiDrawInstances=$}function K0(l){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,s){switch(t.calls++,r){case l.TRIANGLES:t.triangles+=s*(a/3);break;case l.LINES:t.lines+=s*(a/2);break;case l.LINE_STRIP:t.lines+=s*(a-1);break;case l.LINE_LOOP:t.lines+=s*a;break;case l.POINTS:t.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function L0(l,e,t){let i=new WeakMap,n=new Ue;function a(r,s,m){let c=r.morphTargetInfluences,o=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,$=o!==void 0?o.length:0,d=i.get(s);if(d===void 0||d.count!==$){let I=function(){g.dispose(),i.delete(s),s.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=s.morphAttributes.position!==void 0,H=s.morphAttributes.normal!==void 0,Z=s.morphAttributes.color!==void 0,B=s.morphAttributes.position||[],u=s.morphAttributes.normal||[],D=s.morphAttributes.color||[],h=0;f===!0&&(h=1),H===!0&&(h=2),Z===!0&&(h=3);let R=s.attributes.position.count*h,N=1;R>e.maxTextureSize&&(N=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let E=new Float32Array(R*N*4*$),g=new ua(E,R,N,$);g.type=Ki,g.needsUpdate=!0;let L=h*4;for(let v=0;v<$;v++){let S=B[v],F=u[v],_=D[v],A=R*N*4*v;for(let z=0;z<S.count;z++){let X=z*L;f===!0&&(n.fromBufferAttribute(S,z),E[A+X+0]=n.x,E[A+X+1]=n.y,E[A+X+2]=n.z,E[A+X+3]=0),H===!0&&(n.fromBufferAttribute(F,z),E[A+X+4]=n.x,E[A+X+5]=n.y,E[A+X+6]=n.z,E[A+X+7]=0),Z===!0&&(n.fromBufferAttribute(_,z),E[A+X+8]=n.x,E[A+X+9]=n.y,E[A+X+10]=n.z,E[A+X+11]=_.itemSize===4?n.w:1)}}d={count:$,texture:g,size:new Be(R,N)},i.set(s,d),s.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)m.getUniforms().setValue(l,"morphTexture",r.morphTexture,t);else{let f=0;for(let Z=0;Z<c.length;Z++)f+=c[Z];let H=s.morphTargetsRelative?1:1-f;m.getUniforms().setValue(l,"morphTargetBaseInfluence",H),m.getUniforms().setValue(l,"morphTargetInfluences",c)}m.getUniforms().setValue(l,"morphTargetsTexture",d.texture,t),m.getUniforms().setValue(l,"morphTargetsTextureSize",d.size)}return{update:a}}function q0(l,e,t,i){let n=new WeakMap;function a(m){let c=i.render.frame,o=m.geometry,$=e.get(m,o);if(n.get($)!==c&&(e.update($),n.set($,c)),m.isInstancedMesh&&(m.hasEventListener("dispose",s)===!1&&m.addEventListener("dispose",s),n.get(m)!==c&&(t.update(m.instanceMatrix,l.ARRAY_BUFFER),m.instanceColor!==null&&t.update(m.instanceColor,l.ARRAY_BUFFER),n.set(m,c))),m.isSkinnedMesh){let d=m.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return $}function r(){n=new WeakMap}function s(m){let c=m.target;c.removeEventListener("dispose",s),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}var Q6=new Vt,R6=new Ll(1,1),F6=new ua,y6=new as,_6=new ha,h6=[],I6=[],p6=new Float32Array(16),v6=new Float32Array(9),j6=new Float32Array(4);function Pn(l,e,t){let i=l[0];if(i<=0||i>0)return l;let n=e*t,a=h6[n];if(a===void 0&&(a=new Float32Array(n),h6[n]=a),e!==0){i.toArray(a,0);for(let r=1,s=0;r!==e;++r)s+=t,l[r].toArray(a,s)}return a}function wt(l,e){if(l.length!==e.length)return!1;for(let t=0,i=l.length;t<i;t++)if(l[t]!==e[t])return!1;return!0}function Mt(l,e){for(let t=0,i=e.length;t<i;t++)l[t]=e[t]}function jc(l,e){let t=I6[e];t===void 0&&(t=new Int32Array(e),I6[e]=t);for(let i=0;i!==e;++i)t[i]=l.allocateTextureUnit();return t}function Q0(l,e){let t=this.cache;t[0]!==e&&(l.uniform1f(this.addr,e),t[0]=e)}function F0(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(l.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;l.uniform2fv(this.addr,e),Mt(t,e)}}function y0(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(l.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(l.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;l.uniform3fv(this.addr,e),Mt(t,e)}}function _0(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(l.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;l.uniform4fv(this.addr,e),Mt(t,e)}}function b0(l,e){let t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;l.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(wt(t,i))return;j6.set(i),l.uniformMatrix2fv(this.addr,!1,j6),Mt(t,i)}}function A0(l,e){let t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;l.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(wt(t,i))return;v6.set(i),l.uniformMatrix3fv(this.addr,!1,v6),Mt(t,i)}}function P0(l,e){let t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;l.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(wt(t,i))return;p6.set(i),l.uniformMatrix4fv(this.addr,!1,p6),Mt(t,i)}}function V0(l,e){let t=this.cache;t[0]!==e&&(l.uniform1i(this.addr,e),t[0]=e)}function X0(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(l.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;l.uniform2iv(this.addr,e),Mt(t,e)}}function x0(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(l.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;l.uniform3iv(this.addr,e),Mt(t,e)}}function T0(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(l.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;l.uniform4iv(this.addr,e),Mt(t,e)}}function z0(l,e){let t=this.cache;t[0]!==e&&(l.uniform1ui(this.addr,e),t[0]=e)}function Y0(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(l.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;l.uniform2uiv(this.addr,e),Mt(t,e)}}function G0(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(l.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;l.uniform3uiv(this.addr,e),Mt(t,e)}}function W0(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(l.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;l.uniform4uiv(this.addr,e),Mt(t,e)}}function O0(l,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(l.uniform1i(this.addr,n),i[0]=n);let a;this.type===l.SAMPLER_2D_SHADOW?(R6.compareFunction=Vm,a=R6):a=Q6,t.setTexture2D(e||a,n)}function C0(l,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(l.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||y6,n)}function U0(l,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(l.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||_6,n)}function eH(l,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(l.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||F6,n)}function tH(l){switch(l){case 5126:return Q0;case 35664:return F0;case 35665:return y0;case 35666:return _0;case 35674:return b0;case 35675:return A0;case 35676:return P0;case 5124:case 35670:return V0;case 35667:case 35671:return X0;case 35668:case 35672:return x0;case 35669:case 35673:return T0;case 5125:return z0;case 36294:return Y0;case 36295:return G0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return eH}}function iH(l,e){l.uniform1fv(this.addr,e)}function lH(l,e){let t=Pn(e,this.size,2);l.uniform2fv(this.addr,t)}function nH(l,e){let t=Pn(e,this.size,3);l.uniform3fv(this.addr,t)}function aH(l,e){let t=Pn(e,this.size,4);l.uniform4fv(this.addr,t)}function rH(l,e){let t=Pn(e,this.size,4);l.uniformMatrix2fv(this.addr,!1,t)}function sH(l,e){let t=Pn(e,this.size,9);l.uniformMatrix3fv(this.addr,!1,t)}function cH(l,e){let t=Pn(e,this.size,16);l.uniformMatrix4fv(this.addr,!1,t)}function mH(l,e){l.uniform1iv(this.addr,e)}function oH(l,e){l.uniform2iv(this.addr,e)}function $H(l,e){l.uniform3iv(this.addr,e)}function dH(l,e){l.uniform4iv(this.addr,e)}function fH(l,e){l.uniform1uiv(this.addr,e)}function uH(l,e){l.uniform2uiv(this.addr,e)}function BH(l,e){l.uniform3uiv(this.addr,e)}function HH(l,e){l.uniform4uiv(this.addr,e)}function ZH(l,e,t){let i=this.cache,n=e.length,a=jc(t,n);wt(i,a)||(l.uniform1iv(this.addr,a),Mt(i,a));for(let r=0;r!==n;++r)t.setTexture2D(e[r]||Q6,a[r])}function RH(l,e,t){let i=this.cache,n=e.length,a=jc(t,n);wt(i,a)||(l.uniform1iv(this.addr,a),Mt(i,a));for(let r=0;r!==n;++r)t.setTexture3D(e[r]||y6,a[r])}function hH(l,e,t){let i=this.cache,n=e.length,a=jc(t,n);wt(i,a)||(l.uniform1iv(this.addr,a),Mt(i,a));for(let r=0;r!==n;++r)t.setTextureCube(e[r]||_6,a[r])}function IH(l,e,t){let i=this.cache,n=e.length,a=jc(t,n);wt(i,a)||(l.uniform1iv(this.addr,a),Mt(i,a));for(let r=0;r!==n;++r)t.setTexture2DArray(e[r]||F6,a[r])}function pH(l){switch(l){case 5126:return iH;case 35664:return lH;case 35665:return nH;case 35666:return aH;case 35674:return rH;case 35675:return sH;case 35676:return cH;case 5124:case 35670:return mH;case 35667:case 35671:return oH;case 35668:case 35672:return $H;case 35669:case 35673:return dH;case 5125:return fH;case 36294:return uH;case 36295:return BH;case 36296:return HH;case 35678:case 36198:case 36298:case 36306:case 35682:return ZH;case 35679:case 36299:case 36307:return RH;case 35680:case 36300:case 36308:case 36293:return hH;case 36289:case 36303:case 36311:case 36292:return IH}}var lo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tH(t.type)}},no=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pH(t.type)}},ao=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let a=0,r=n.length;a!==r;++a){let s=n[a];s.setValue(e,t[s.id],i)}}},io=/(\w+)(\])?(\[|\.)?/g;function g6(l,e){l.seq.push(e),l.map[e.id]=e}function vH(l,e,t){let i=l.name,n=i.length;for(io.lastIndex=0;;){let a=io.exec(i),r=io.lastIndex,s=a[1],m=a[2]==="]",c=a[3];if(m&&(s=s|0),c===void 0||c==="["&&r+2===n){g6(t,c===void 0?new lo(s,l,e):new no(s,l,e));break}else{let $=t.map[s];$===void 0&&($=new ao(s),g6(t,$)),t=$}}}var An=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let a=e.getActiveUniform(t,n),r=e.getUniformLocation(t,a.name);vH(a,r,this)}}setValue(e,t,i,n){let a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,r=t.length;a!==r;++a){let s=t[a],m=i[s.id];m.needsUpdate!==!1&&s.setValue(e,m.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,a=e.length;n!==a;++n){let r=e[n];r.id in t&&i.push(r)}return i}};function D6(l,e,t){let i=l.createShader(e);return l.shaderSource(i,t),l.compileShader(i),i}var jH=37297,gH=0;function DH(l,e){let t=l.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=n;r<a;r++){let s=r+1;i.push(`${s===e?">":" "} ${s}: ${t[r]}`)}return i.join(`
`)}var J6=new Xe;function JH(l){Ce._getMatrix(J6,Ce.workingColorSpace,l);let e=`mat3( ${J6.elements.map(t=>t.toFixed(4))} )`;switch(Ce.getTransfer(l)){case da:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",l),[e,"LinearTransferOETF"]}}function N6(l,e,t){let i=l.getShaderParameter(e,l.COMPILE_STATUS),a=(l.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let s=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+DH(l.getShaderSource(e),s)}else return a}function NH(l,e){let t=JH(e);return[`vec4 ${l}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function EH(l,e){let t;switch(e){case y$:t="Linear";break;case _$:t="Reinhard";break;case b$:t="Cineon";break;case A$:t="ACESFilmic";break;case V$:t="AgX";break;case X$:t="Neutral";break;case P$:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+l+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new K;function SH(){Ce.getLuminanceCoefficients(Ic);let l=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${l}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wH(l){return[l.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",l.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function MH(l){let e=[];for(let t in l){let i=l[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function kH(l,e){let t={},i=l.getProgramParameter(e,l.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let a=l.getActiveAttrib(e,n),r=a.name,s=1;a.type===l.FLOAT_MAT2&&(s=2),a.type===l.FLOAT_MAT3&&(s=3),a.type===l.FLOAT_MAT4&&(s=4),t[r]={type:a.type,location:l.getAttribLocation(e,r),locationSize:s}}return t}function Ca(l){return l!==""}function E6(l,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return l.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function S6(l,e){return l.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var KH=/^[ \t]*#include +<([\w\d./]+)>/gm;function ro(l){return l.replace(KH,qH)}var LH=new Map;function qH(l,e){let t=ze[e];if(t===void 0){let i=LH.get(e);if(i!==void 0)t=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ro(t)}var QH=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w6(l){return l.replace(QH,FH)}function FH(l,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function M6(l){let e=`precision ${l.precision} float;
	precision ${l.precision} int;
	precision ${l.precision} sampler2D;
	precision ${l.precision} samplerCube;
	precision ${l.precision} sampler3D;
	precision ${l.precision} sampler2DArray;
	precision ${l.precision} sampler2DShadow;
	precision ${l.precision} samplerCubeShadow;
	precision ${l.precision} sampler2DArrayShadow;
	precision ${l.precision} isampler2D;
	precision ${l.precision} isampler3D;
	precision ${l.precision} isamplerCube;
	precision ${l.precision} isampler2DArray;
	precision ${l.precision} usampler2D;
	precision ${l.precision} usampler3D;
	precision ${l.precision} usamplerCube;
	precision ${l.precision} usampler2DArray;
	`;return l.precision==="highp"?e+=`
#define HIGH_PRECISION`:l.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:l.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yH(l){let e="SHADOWMAP_TYPE_BASIC";return l.shadowMapType===Em?e="SHADOWMAP_TYPE_PCF":l.shadowMapType===Z$?e="SHADOWMAP_TYPE_PCF_SOFT":l.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function _H(l){let e="ENVMAP_TYPE_CUBE";if(l.envMap)switch(l.envMapMode){case _l:case bl:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function bH(l){let e="ENVMAP_MODE_REFLECTION";if(l.envMap)switch(l.envMapMode){case bl:e="ENVMAP_MODE_REFRACTION";break}return e}function AH(l){let e="ENVMAP_BLENDING_NONE";if(l.envMap)switch(l.combine){case Mm:e="ENVMAP_BLENDING_MULTIPLY";break;case Q$:e="ENVMAP_BLENDING_MIX";break;case F$:e="ENVMAP_BLENDING_ADD";break}return e}function PH(l){let e=l.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function VH(l,e,t,i){let n=l.getContext(),a=t.defines,r=t.vertexShader,s=t.fragmentShader,m=yH(t),c=_H(t),o=bH(t),$=AH(t),d=PH(t),f=wH(t),H=MH(a),Z=n.createProgram(),B,u,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(B=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,H].filter(Ca).join(`
`),B.length>0&&(B+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,H].filter(Ca).join(`
`),u.length>0&&(u+=`
`)):(B=[M6(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,H,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),u=[M6(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,H,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+o:"",t.envMap?"#define "+$:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==el?"#define TONE_MAPPING":"",t.toneMapping!==el?ze.tonemapping_pars_fragment:"",t.toneMapping!==el?EH("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,NH("linearToOutputTexel",t.outputColorSpace),SH(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),r=ro(r),r=E6(r,t),r=S6(r,t),s=ro(s),s=E6(s,t),s=S6(s,t),r=w6(r),s=w6(s),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,B=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+B,u=["#define varying in",t.glslVersion===Xm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let h=D+B+r,R=D+u+s,N=D6(n,n.VERTEX_SHADER,h),E=D6(n,n.FRAGMENT_SHADER,R);n.attachShader(Z,N),n.attachShader(Z,E),t.index0AttributeName!==void 0?n.bindAttribLocation(Z,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(Z,0,"position"),n.linkProgram(Z);function g(S){if(l.debug.checkShaderErrors){let F=n.getProgramInfoLog(Z)||"",_=n.getShaderInfoLog(N)||"",A=n.getShaderInfoLog(E)||"",z=F.trim(),X=_.trim(),O=A.trim(),x=!0,ae=!0;if(n.getProgramParameter(Z,n.LINK_STATUS)===!1)if(x=!1,typeof l.debug.onShaderError=="function")l.debug.onShaderError(n,Z,N,E);else{let ee=N6(n,N,"vertex"),p=N6(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(Z,n.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+z+`
`+ee+`
`+p)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(X===""||O==="")&&(ae=!1);ae&&(S.diagnostics={runnable:x,programLog:z,vertexShader:{log:X,prefix:B},fragmentShader:{log:O,prefix:u}})}n.deleteShader(N),n.deleteShader(E),L=new An(n,Z),I=kH(n,Z)}let L;this.getUniforms=function(){return L===void 0&&g(this),L};let I;this.getAttributes=function(){return I===void 0&&g(this),I};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=n.getProgramParameter(Z,jH)),v},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(Z),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gH++,this.cacheKey=e,this.usedTimes=1,this.program=Z,this.vertexShader=N,this.fragmentShader=E,this}var XH=0,so=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new co(e),t.set(e,i)),i}},co=class{constructor(e){this.id=XH++,this.code=e,this.usedTimes=0}};function xH(l,e,t,i,n,a,r){let s=new Ba,m=new so,c=new Set,o=[],$=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,H={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function Z(I){return c.add(I),I===0?"uv":`uv${I}`}function B(I,v,S,F,_){let A=F.fog,z=_.geometry,X=I.isMeshStandardMaterial?F.environment:null,O=(I.isMeshStandardMaterial?t:e).get(I.envMap||X),x=O&&O.mapping===Ta?O.image.height:null,ae=H[I.type];I.precision!==null&&(f=n.getMaxPrecision(I.precision),f!==I.precision&&console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",f,"instead."));let ee=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,p=ee!==void 0?ee.length:0,q=0;z.morphAttributes.position!==void 0&&(q=1),z.morphAttributes.normal!==void 0&&(q=2),z.morphAttributes.color!==void 0&&(q=3);let y,Y,W,k;if(ae){let tt=qi[ae];y=tt.vertexShader,Y=tt.fragmentShader}else y=I.vertexShader,Y=I.fragmentShader,m.update(I),W=m.getVertexShaderID(I),k=m.getFragmentShaderID(I);let Q=l.getRenderTarget(),G=l.state.buffers.depth.getReversed(),te=_.isInstancedMesh===!0,ie=_.isBatchedMesh===!0,Ie=!!I.map,Me=!!I.matcap,M=!!O,Ye=!!I.aoMap,Fe=!!I.lightMap,be=!!I.bumpMap,De=!!I.normalMap,Ht=!!I.displacementMap,Je=!!I.emissiveMap,Te=!!I.metalnessMap,kt=!!I.roughnessMap,Dt=I.anisotropy>0,w=I.clearcoat>0,j=I.dispersion>0,T=I.iridescence>0,ne=I.sheen>0,ce=I.transmission>0,le=Dt&&!!I.anisotropyMap,we=w&&!!I.clearcoatMap,fe=w&&!!I.clearcoatNormalMap,Ne=w&&!!I.clearcoatRoughnessMap,Ee=T&&!!I.iridescenceMap,$e=T&&!!I.iridescenceThicknessMap,he=ne&&!!I.sheenColorMap,ye=ne&&!!I.sheenRoughnessMap,Se=!!I.specularMap,Ze=!!I.specularColorMap,xe=!!I.specularIntensityMap,b=ce&&!!I.transmissionMap,de=ce&&!!I.thicknessMap,ue=!!I.gradientMap,ve=!!I.alphaMap,me=I.alphaTest>0,se=!!I.alphaHash,ge=!!I.extensions,Ve=el;I.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ve=l.toneMapping);let ot={shaderID:ae,shaderType:I.type,shaderName:I.name,vertexShader:y,fragmentShader:Y,defines:I.defines,customVertexShaderID:W,customFragmentShaderID:k,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:f,batching:ie,batchingColor:ie&&_._colorsTexture!==null,instancing:te,instancingColor:te&&_.instanceColor!==null,instancingMorph:te&&_.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?l.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Kl,alphaToCoverage:!!I.alphaToCoverage,map:Ie,matcap:Me,envMap:M,envMapMode:M&&O.mapping,envMapCubeUVHeight:x,aoMap:Ye,lightMap:Fe,bumpMap:be,normalMap:De,displacementMap:d&&Ht,emissiveMap:Je,normalMapObjectSpace:De&&I.normalMapType===Y$,normalMapTangentSpace:De&&I.normalMapType===Pm,metalnessMap:Te,roughnessMap:kt,anisotropy:Dt,anisotropyMap:le,clearcoat:w,clearcoatMap:we,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ne,dispersion:j,iridescence:T,iridescenceMap:Ee,iridescenceThicknessMap:$e,sheen:ne,sheenColorMap:he,sheenRoughnessMap:ye,specularMap:Se,specularColorMap:Ze,specularIntensityMap:xe,transmission:ce,transmissionMap:b,thicknessMap:de,gradientMap:ue,opaque:I.transparent===!1&&I.blending===Ml&&I.alphaToCoverage===!1,alphaMap:ve,alphaTest:me,alphaHash:se,combine:I.combine,mapUv:Ie&&Z(I.map.channel),aoMapUv:Ye&&Z(I.aoMap.channel),lightMapUv:Fe&&Z(I.lightMap.channel),bumpMapUv:be&&Z(I.bumpMap.channel),normalMapUv:De&&Z(I.normalMap.channel),displacementMapUv:Ht&&Z(I.displacementMap.channel),emissiveMapUv:Je&&Z(I.emissiveMap.channel),metalnessMapUv:Te&&Z(I.metalnessMap.channel),roughnessMapUv:kt&&Z(I.roughnessMap.channel),anisotropyMapUv:le&&Z(I.anisotropyMap.channel),clearcoatMapUv:we&&Z(I.clearcoatMap.channel),clearcoatNormalMapUv:fe&&Z(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&Z(I.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&Z(I.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&Z(I.iridescenceThicknessMap.channel),sheenColorMapUv:he&&Z(I.sheenColorMap.channel),sheenRoughnessMapUv:ye&&Z(I.sheenRoughnessMap.channel),specularMapUv:Se&&Z(I.specularMap.channel),specularColorMapUv:Ze&&Z(I.specularColorMap.channel),specularIntensityMapUv:xe&&Z(I.specularIntensityMap.channel),transmissionMapUv:b&&Z(I.transmissionMap.channel),thicknessMapUv:de&&Z(I.thicknessMap.channel),alphaMapUv:ve&&Z(I.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(De||Dt),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!z.attributes.uv&&(Ie||ve),fog:!!A,useFog:I.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:I.flatShading===!0&&I.wireframe===!1,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:$,reversedDepthBuffer:G,skinning:_.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:p,morphTextureStride:q,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:I.dithering,shadowMapEnabled:l.shadowMap.enabled&&S.length>0,shadowMapType:l.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Ie&&I.map.isVideoTexture===!0&&Ce.getTransfer(I.map.colorSpace)===it,decodeVideoTextureEmissive:Je&&I.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(I.emissiveMap.colorSpace)===it,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===dt,flipSided:I.side===Ft,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:ge&&I.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&I.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function u(I){let v=[];if(I.shaderID?v.push(I.shaderID):(v.push(I.customVertexShaderID),v.push(I.customFragmentShaderID)),I.defines!==void 0)for(let S in I.defines)v.push(S),v.push(I.defines[S]);return I.isRawShaderMaterial===!1&&(D(v,I),h(v,I),v.push(l.outputColorSpace)),v.push(I.customProgramCacheKey),v.join()}function D(I,v){I.push(v.precision),I.push(v.outputColorSpace),I.push(v.envMapMode),I.push(v.envMapCubeUVHeight),I.push(v.mapUv),I.push(v.alphaMapUv),I.push(v.lightMapUv),I.push(v.aoMapUv),I.push(v.bumpMapUv),I.push(v.normalMapUv),I.push(v.displacementMapUv),I.push(v.emissiveMapUv),I.push(v.metalnessMapUv),I.push(v.roughnessMapUv),I.push(v.anisotropyMapUv),I.push(v.clearcoatMapUv),I.push(v.clearcoatNormalMapUv),I.push(v.clearcoatRoughnessMapUv),I.push(v.iridescenceMapUv),I.push(v.iridescenceThicknessMapUv),I.push(v.sheenColorMapUv),I.push(v.sheenRoughnessMapUv),I.push(v.specularMapUv),I.push(v.specularColorMapUv),I.push(v.specularIntensityMapUv),I.push(v.transmissionMapUv),I.push(v.thicknessMapUv),I.push(v.combine),I.push(v.fogExp2),I.push(v.sizeAttenuation),I.push(v.morphTargetsCount),I.push(v.morphAttributeCount),I.push(v.numDirLights),I.push(v.numPointLights),I.push(v.numSpotLights),I.push(v.numSpotLightMaps),I.push(v.numHemiLights),I.push(v.numRectAreaLights),I.push(v.numDirLightShadows),I.push(v.numPointLightShadows),I.push(v.numSpotLightShadows),I.push(v.numSpotLightShadowsWithMaps),I.push(v.numLightProbes),I.push(v.shadowMapType),I.push(v.toneMapping),I.push(v.numClippingPlanes),I.push(v.numClipIntersection),I.push(v.depthPacking)}function h(I,v){s.disableAll(),v.supportsVertexTextures&&s.enable(0),v.instancing&&s.enable(1),v.instancingColor&&s.enable(2),v.instancingMorph&&s.enable(3),v.matcap&&s.enable(4),v.envMap&&s.enable(5),v.normalMapObjectSpace&&s.enable(6),v.normalMapTangentSpace&&s.enable(7),v.clearcoat&&s.enable(8),v.iridescence&&s.enable(9),v.alphaTest&&s.enable(10),v.vertexColors&&s.enable(11),v.vertexAlphas&&s.enable(12),v.vertexUv1s&&s.enable(13),v.vertexUv2s&&s.enable(14),v.vertexUv3s&&s.enable(15),v.vertexTangents&&s.enable(16),v.anisotropy&&s.enable(17),v.alphaHash&&s.enable(18),v.batching&&s.enable(19),v.dispersion&&s.enable(20),v.batchingColor&&s.enable(21),v.gradientMap&&s.enable(22),I.push(s.mask),s.disableAll(),v.fog&&s.enable(0),v.useFog&&s.enable(1),v.flatShading&&s.enable(2),v.logarithmicDepthBuffer&&s.enable(3),v.reversedDepthBuffer&&s.enable(4),v.skinning&&s.enable(5),v.morphTargets&&s.enable(6),v.morphNormals&&s.enable(7),v.morphColors&&s.enable(8),v.premultipliedAlpha&&s.enable(9),v.shadowMapEnabled&&s.enable(10),v.doubleSided&&s.enable(11),v.flipSided&&s.enable(12),v.useDepthPacking&&s.enable(13),v.dithering&&s.enable(14),v.transmission&&s.enable(15),v.sheen&&s.enable(16),v.opaque&&s.enable(17),v.pointsUvs&&s.enable(18),v.decodeVideoTexture&&s.enable(19),v.decodeVideoTextureEmissive&&s.enable(20),v.alphaToCoverage&&s.enable(21),I.push(s.mask)}function R(I){let v=H[I.type],S;if(v){let F=qi[v];S=a6.clone(F.uniforms)}else S=I.uniforms;return S}function N(I,v){let S;for(let F=0,_=o.length;F<_;F++){let A=o[F];if(A.cacheKey===v){S=A,++S.usedTimes;break}}return S===void 0&&(S=new VH(l,v,I,a),o.push(S)),S}function E(I){if(--I.usedTimes===0){let v=o.indexOf(I);o[v]=o[o.length-1],o.pop(),I.destroy()}}function g(I){m.remove(I)}function L(){m.dispose()}return{getParameters:B,getProgramCacheKey:u,getUniforms:R,acquireProgram:N,releaseProgram:E,releaseShaderCache:g,programs:o,dispose:L}}function TH(){let l=new WeakMap;function e(r){return l.has(r)}function t(r){let s=l.get(r);return s===void 0&&(s={},l.set(r,s)),s}function i(r){l.delete(r)}function n(r,s,m){l.get(r)[s]=m}function a(){l=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function zH(l,e){return l.groupOrder!==e.groupOrder?l.groupOrder-e.groupOrder:l.renderOrder!==e.renderOrder?l.renderOrder-e.renderOrder:l.material.id!==e.material.id?l.material.id-e.material.id:l.z!==e.z?l.z-e.z:l.id-e.id}function k6(l,e){return l.groupOrder!==e.groupOrder?l.groupOrder-e.groupOrder:l.renderOrder!==e.renderOrder?l.renderOrder-e.renderOrder:l.z!==e.z?e.z-l.z:l.id-e.id}function K6(){let l=[],e=0,t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function r($,d,f,H,Z,B){let u=l[e];return u===void 0?(u={id:$.id,object:$,geometry:d,material:f,groupOrder:H,renderOrder:$.renderOrder,z:Z,group:B},l[e]=u):(u.id=$.id,u.object=$,u.geometry=d,u.material=f,u.groupOrder=H,u.renderOrder=$.renderOrder,u.z=Z,u.group=B),e++,u}function s($,d,f,H,Z,B){let u=r($,d,f,H,Z,B);f.transmission>0?i.push(u):f.transparent===!0?n.push(u):t.push(u)}function m($,d,f,H,Z,B){let u=r($,d,f,H,Z,B);f.transmission>0?i.unshift(u):f.transparent===!0?n.unshift(u):t.unshift(u)}function c($,d){t.length>1&&t.sort($||zH),i.length>1&&i.sort(d||k6),n.length>1&&n.sort(d||k6)}function o(){for(let $=e,d=l.length;$<d;$++){let f=l[$];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:s,unshift:m,finish:o,sort:c}}function YH(){let l=new WeakMap;function e(i,n){let a=l.get(i),r;return a===void 0?(r=new K6,l.set(i,[r])):n>=a.length?(r=new K6,a.push(r)):r=a[n],r}function t(){l=new WeakMap}return{get:e,dispose:t}}function GH(){let l={};return{get:function(e){if(l[e.id]!==void 0)return l[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new Ke};break;case"SpotLight":t={position:new K,direction:new K,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new K,halfWidth:new K,halfHeight:new K};break}return l[e.id]=t,t}}}function WH(){let l={};return{get:function(e){if(l[e.id]!==void 0)return l[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return l[e.id]=t,t}}}var OH=0;function CH(l,e){return(e.castShadow?2:0)-(l.castShadow?2:0)+(e.map?1:0)-(l.map?1:0)}function UH(l){let e=new GH,t=WH(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new K);let n=new K,a=new lt,r=new lt;function s(c){let o=0,$=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,H=0,Z=0,B=0,u=0,D=0,h=0,R=0,N=0,E=0,g=0;c.sort(CH);for(let I=0,v=c.length;I<v;I++){let S=c[I],F=S.color,_=S.intensity,A=S.distance,z=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)o+=F.r*_,$+=F.g*_,d+=F.b*_;else if(S.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(S.sh.coefficients[X],_);g++}else if(S.isDirectionalLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let O=S.shadow,x=t.get(S);x.shadowIntensity=O.intensity,x.shadowBias=O.bias,x.shadowNormalBias=O.normalBias,x.shadowRadius=O.radius,x.shadowMapSize=O.mapSize,i.directionalShadow[f]=x,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=S.shadow.matrix,D++}i.directional[f]=X,f++}else if(S.isSpotLight){let X=e.get(S);X.position.setFromMatrixPosition(S.matrixWorld),X.color.copy(F).multiplyScalar(_),X.distance=A,X.coneCos=Math.cos(S.angle),X.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),X.decay=S.decay,i.spot[Z]=X;let O=S.shadow;if(S.map&&(i.spotLightMap[N]=S.map,N++,O.updateMatrices(S),S.castShadow&&E++),i.spotLightMatrix[Z]=O.matrix,S.castShadow){let x=t.get(S);x.shadowIntensity=O.intensity,x.shadowBias=O.bias,x.shadowNormalBias=O.normalBias,x.shadowRadius=O.radius,x.shadowMapSize=O.mapSize,i.spotShadow[Z]=x,i.spotShadowMap[Z]=z,R++}Z++}else if(S.isRectAreaLight){let X=e.get(S);X.color.copy(F).multiplyScalar(_),X.halfWidth.set(S.width*.5,0,0),X.halfHeight.set(0,S.height*.5,0),i.rectArea[B]=X,B++}else if(S.isPointLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),X.distance=S.distance,X.decay=S.decay,S.castShadow){let O=S.shadow,x=t.get(S);x.shadowIntensity=O.intensity,x.shadowBias=O.bias,x.shadowNormalBias=O.normalBias,x.shadowRadius=O.radius,x.shadowMapSize=O.mapSize,x.shadowCameraNear=O.camera.near,x.shadowCameraFar=O.camera.far,i.pointShadow[H]=x,i.pointShadowMap[H]=z,i.pointShadowMatrix[H]=S.shadow.matrix,h++}i.point[H]=X,H++}else if(S.isHemisphereLight){let X=e.get(S);X.skyColor.copy(S.color).multiplyScalar(_),X.groundColor.copy(S.groundColor).multiplyScalar(_),i.hemi[u]=X,u++}}B>0&&(l.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=o,i.ambient[1]=$,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==f||L.pointLength!==H||L.spotLength!==Z||L.rectAreaLength!==B||L.hemiLength!==u||L.numDirectionalShadows!==D||L.numPointShadows!==h||L.numSpotShadows!==R||L.numSpotMaps!==N||L.numLightProbes!==g)&&(i.directional.length=f,i.spot.length=Z,i.rectArea.length=B,i.point.length=H,i.hemi.length=u,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.pointShadow.length=h,i.pointShadowMap.length=h,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=D,i.pointShadowMatrix.length=h,i.spotLightMatrix.length=R+N-E,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=g,L.directionalLength=f,L.pointLength=H,L.spotLength=Z,L.rectAreaLength=B,L.hemiLength=u,L.numDirectionalShadows=D,L.numPointShadows=h,L.numSpotShadows=R,L.numSpotMaps=N,L.numLightProbes=g,i.version=OH++)}function m(c,o){let $=0,d=0,f=0,H=0,Z=0,B=o.matrixWorldInverse;for(let u=0,D=c.length;u<D;u++){let h=c[u];if(h.isDirectionalLight){let R=i.directional[$];R.direction.setFromMatrixPosition(h.matrixWorld),n.setFromMatrixPosition(h.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(B),$++}else if(h.isSpotLight){let R=i.spot[f];R.position.setFromMatrixPosition(h.matrixWorld),R.position.applyMatrix4(B),R.direction.setFromMatrixPosition(h.matrixWorld),n.setFromMatrixPosition(h.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(B),f++}else if(h.isRectAreaLight){let R=i.rectArea[H];R.position.setFromMatrixPosition(h.matrixWorld),R.position.applyMatrix4(B),r.identity(),a.copy(h.matrixWorld),a.premultiply(B),r.extractRotation(a),R.halfWidth.set(h.width*.5,0,0),R.halfHeight.set(0,h.height*.5,0),R.halfWidth.applyMatrix4(r),R.halfHeight.applyMatrix4(r),H++}else if(h.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(h.matrixWorld),R.position.applyMatrix4(B),d++}else if(h.isHemisphereLight){let R=i.hemi[Z];R.direction.setFromMatrixPosition(h.matrixWorld),R.direction.transformDirection(B),Z++}}}return{setup:s,setupView:m,state:i}}function L6(l){let e=new UH(l),t=[],i=[];function n(o){c.camera=o,t.length=0,i.length=0}function a(o){t.push(o)}function r(o){i.push(o)}function s(){e.setup(t)}function m(o){e.setupView(t,o)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:s,setupLightsView:m,pushLight:a,pushShadow:r}}function eZ(l){let e=new WeakMap;function t(n,a=0){let r=e.get(n),s;return r===void 0?(s=new L6(l),e.set(n,[s])):a>=r.length?(s=new L6(l),r.push(s)):s=r[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}var tZ=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iZ=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function lZ(l,e,t){let i=new Jn,n=new Be,a=new Be,r=new Ue,s=new Mn({depthPacking:z$}),m=new Zs,c={},o=t.maxTextureSize,$={[Yi]:Ft,[Ft]:Yi,[dt]:dt},d=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:tZ,fragmentShader:iZ}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let H=new st;H.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let Z=new mt(H,d),B=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Em;let u=this.type;this.render=function(E,g,L){if(B.enabled===!1||B.autoUpdate===!1&&B.needsUpdate===!1||E.length===0)return;let I=l.getRenderTarget(),v=l.getActiveCubeFace(),S=l.getActiveMipmapLevel(),F=l.state;F.setBlending(Ui),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let _=u!==ki&&this.type===ki,A=u===ki&&this.type!==ki;for(let z=0,X=E.length;z<X;z++){let O=E[z],x=O.shadow;if(x===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;n.copy(x.mapSize);let ae=x.getFrameExtents();if(n.multiply(ae),a.copy(x.mapSize),(n.x>o||n.y>o)&&(n.x>o&&(a.x=Math.floor(o/ae.x),n.x=a.x*ae.x,x.mapSize.x=a.x),n.y>o&&(a.y=Math.floor(o/ae.y),n.y=a.y*ae.y,x.mapSize.y=a.y)),x.map===null||_===!0||A===!0){let p=this.type!==ki?{minFilter:Ut,magFilter:Ut}:{};x.map!==null&&x.map.dispose(),x.map=new Xt(n.x,n.y,p),x.map.texture.name=O.name+".shadowMap",x.camera.updateProjectionMatrix()}l.setRenderTarget(x.map),l.clear();let ee=x.getViewportCount();for(let p=0;p<ee;p++){let q=x.getViewport(p);r.set(a.x*q.x,a.y*q.y,a.x*q.z,a.y*q.w),F.viewport(r),x.updateMatrices(O,p),i=x.getFrustum(),R(g,L,x.camera,O,this.type)}x.isPointLightShadow!==!0&&this.type===ki&&D(x,L),x.needsUpdate=!1}u=this.type,B.needsUpdate=!1,l.setRenderTarget(I,v,S)};function D(E,g){let L=e.update(Z);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Xt(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,l.setRenderTarget(E.mapPass),l.clear(),l.renderBufferDirect(g,null,L,d,Z,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,l.setRenderTarget(E.map),l.clear(),l.renderBufferDirect(g,null,L,f,Z,null)}function h(E,g,L,I){let v=null,S=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)v=S;else if(v=L.isPointLight===!0?m:s,l.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=v.uuid,_=g.uuid,A=c[F];A===void 0&&(A={},c[F]=A);let z=A[_];z===void 0&&(z=v.clone(),A[_]=z,g.addEventListener("dispose",N)),v=z}if(v.visible=g.visible,v.wireframe=g.wireframe,I===ki?v.side=g.shadowSide!==null?g.shadowSide:g.side:v.side=g.shadowSide!==null?g.shadowSide:$[g.side],v.alphaMap=g.alphaMap,v.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,v.map=g.map,v.clipShadows=g.clipShadows,v.clippingPlanes=g.clippingPlanes,v.clipIntersection=g.clipIntersection,v.displacementMap=g.displacementMap,v.displacementScale=g.displacementScale,v.displacementBias=g.displacementBias,v.wireframeLinewidth=g.wireframeLinewidth,v.linewidth=g.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=l.properties.get(v);F.light=L}return v}function R(E,g,L,I,v){if(E.visible===!1)return;if(E.layers.test(g.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===ki)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let _=e.update(E),A=E.material;if(Array.isArray(A)){let z=_.groups;for(let X=0,O=z.length;X<O;X++){let x=z[X],ae=A[x.materialIndex];if(ae&&ae.visible){let ee=h(E,ae,I,v);E.onBeforeShadow(l,E,g,L,_,ee,x),l.renderBufferDirect(L,null,_,ee,E,x),E.onAfterShadow(l,E,g,L,_,ee,x)}}}else if(A.visible){let z=h(E,A,I,v);E.onBeforeShadow(l,E,g,L,_,z,null),l.renderBufferDirect(L,null,_,z,E,null),E.onAfterShadow(l,E,g,L,_,z,null)}}let F=E.children;for(let _=0,A=F.length;_<A;_++)R(F[_],g,L,I,v)}function N(E){E.target.removeEventListener("dispose",N);for(let L in c){let I=c[L],v=E.target.uuid;v in I&&(I[v].dispose(),delete I[v])}}}var nZ={[Ss]:ws,[Ms]:Ls,[ks]:qs,[kl]:Ks,[ws]:Ss,[Ls]:Ms,[qs]:ks,[Ks]:kl};function aZ(l,e){function t(){let b=!1,de=new Ue,ue=null,ve=new Ue(0,0,0,0);return{setMask:function(me){ue!==me&&!b&&(l.colorMask(me,me,me,me),ue=me)},setLocked:function(me){b=me},setClear:function(me,se,ge,Ve,ot){ot===!0&&(me*=Ve,se*=Ve,ge*=Ve),de.set(me,se,ge,Ve),ve.equals(de)===!1&&(l.clearColor(me,se,ge,Ve),ve.copy(de))},reset:function(){b=!1,ue=null,ve.set(-1,0,0,0)}}}function i(){let b=!1,de=!1,ue=null,ve=null,me=null;return{setReversed:function(se){if(de!==se){let ge=e.get("EXT_clip_control");se?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),de=se;let Ve=me;me=null,this.setClear(Ve)}},getReversed:function(){return de},setTest:function(se){se?Q(l.DEPTH_TEST):G(l.DEPTH_TEST)},setMask:function(se){ue!==se&&!b&&(l.depthMask(se),ue=se)},setFunc:function(se){if(de&&(se=nZ[se]),ve!==se){switch(se){case Ss:l.depthFunc(l.NEVER);break;case ws:l.depthFunc(l.ALWAYS);break;case Ms:l.depthFunc(l.LESS);break;case kl:l.depthFunc(l.LEQUAL);break;case ks:l.depthFunc(l.EQUAL);break;case Ks:l.depthFunc(l.GEQUAL);break;case Ls:l.depthFunc(l.GREATER);break;case qs:l.depthFunc(l.NOTEQUAL);break;default:l.depthFunc(l.LEQUAL)}ve=se}},setLocked:function(se){b=se},setClear:function(se){me!==se&&(de&&(se=1-se),l.clearDepth(se),me=se)},reset:function(){b=!1,ue=null,ve=null,me=null,de=!1}}}function n(){let b=!1,de=null,ue=null,ve=null,me=null,se=null,ge=null,Ve=null,ot=null;return{setTest:function(tt){b||(tt?Q(l.STENCIL_TEST):G(l.STENCIL_TEST))},setMask:function(tt){de!==tt&&!b&&(l.stencilMask(tt),de=tt)},setFunc:function(tt,yi,Si){(ue!==tt||ve!==yi||me!==Si)&&(l.stencilFunc(tt,yi,Si),ue=tt,ve=yi,me=Si)},setOp:function(tt,yi,Si){(se!==tt||ge!==yi||Ve!==Si)&&(l.stencilOp(tt,yi,Si),se=tt,ge=yi,Ve=Si)},setLocked:function(tt){b=tt},setClear:function(tt){ot!==tt&&(l.clearStencil(tt),ot=tt)},reset:function(){b=!1,de=null,ue=null,ve=null,me=null,se=null,ge=null,Ve=null,ot=null}}}let a=new t,r=new i,s=new n,m=new WeakMap,c=new WeakMap,o={},$={},d=new WeakMap,f=[],H=null,Z=!1,B=null,u=null,D=null,h=null,R=null,N=null,E=null,g=new Ke(0,0,0),L=0,I=!1,v=null,S=null,F=null,_=null,A=null,z=l.getParameter(l.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,O=0,x=l.getParameter(l.VERSION);x.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(x)[1]),X=O>=1):x.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(x)[1]),X=O>=2);let ae=null,ee={},p=l.getParameter(l.SCISSOR_BOX),q=l.getParameter(l.VIEWPORT),y=new Ue().fromArray(p),Y=new Ue().fromArray(q);function W(b,de,ue,ve){let me=new Uint8Array(4),se=l.createTexture();l.bindTexture(b,se),l.texParameteri(b,l.TEXTURE_MIN_FILTER,l.NEAREST),l.texParameteri(b,l.TEXTURE_MAG_FILTER,l.NEAREST);for(let ge=0;ge<ue;ge++)b===l.TEXTURE_3D||b===l.TEXTURE_2D_ARRAY?l.texImage3D(de,0,l.RGBA,1,1,ve,0,l.RGBA,l.UNSIGNED_BYTE,me):l.texImage2D(de+ge,0,l.RGBA,1,1,0,l.RGBA,l.UNSIGNED_BYTE,me);return se}let k={};k[l.TEXTURE_2D]=W(l.TEXTURE_2D,l.TEXTURE_2D,1),k[l.TEXTURE_CUBE_MAP]=W(l.TEXTURE_CUBE_MAP,l.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[l.TEXTURE_2D_ARRAY]=W(l.TEXTURE_2D_ARRAY,l.TEXTURE_2D_ARRAY,1,1),k[l.TEXTURE_3D]=W(l.TEXTURE_3D,l.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),s.setClear(0),Q(l.DEPTH_TEST),r.setFunc(kl),be(!1),De(Nm),Q(l.CULL_FACE),Ye(Ui);function Q(b){o[b]!==!0&&(l.enable(b),o[b]=!0)}function G(b){o[b]!==!1&&(l.disable(b),o[b]=!1)}function te(b,de){return $[b]!==de?(l.bindFramebuffer(b,de),$[b]=de,b===l.DRAW_FRAMEBUFFER&&($[l.FRAMEBUFFER]=de),b===l.FRAMEBUFFER&&($[l.DRAW_FRAMEBUFFER]=de),!0):!1}function ie(b,de){let ue=f,ve=!1;if(b){ue=d.get(de),ue===void 0&&(ue=[],d.set(de,ue));let me=b.textures;if(ue.length!==me.length||ue[0]!==l.COLOR_ATTACHMENT0){for(let se=0,ge=me.length;se<ge;se++)ue[se]=l.COLOR_ATTACHMENT0+se;ue.length=me.length,ve=!0}}else ue[0]!==l.BACK&&(ue[0]=l.BACK,ve=!0);ve&&l.drawBuffers(ue)}function Ie(b){return H!==b?(l.useProgram(b),H=b,!0):!1}let Me={[$l]:l.FUNC_ADD,[h$]:l.FUNC_SUBTRACT,[I$]:l.FUNC_REVERSE_SUBTRACT};Me[p$]=l.MIN,Me[v$]=l.MAX;let M={[j$]:l.ZERO,[g$]:l.ONE,[D$]:l.SRC_COLOR,[Or]:l.SRC_ALPHA,[M$]:l.SRC_ALPHA_SATURATE,[S$]:l.DST_COLOR,[N$]:l.DST_ALPHA,[J$]:l.ONE_MINUS_SRC_COLOR,[Cr]:l.ONE_MINUS_SRC_ALPHA,[w$]:l.ONE_MINUS_DST_COLOR,[E$]:l.ONE_MINUS_DST_ALPHA,[k$]:l.CONSTANT_COLOR,[K$]:l.ONE_MINUS_CONSTANT_COLOR,[L$]:l.CONSTANT_ALPHA,[q$]:l.ONE_MINUS_CONSTANT_ALPHA};function Ye(b,de,ue,ve,me,se,ge,Ve,ot,tt){if(b===Ui){Z===!0&&(G(l.BLEND),Z=!1);return}if(Z===!1&&(Q(l.BLEND),Z=!0),b!==R$){if(b!==B||tt!==I){if((u!==$l||R!==$l)&&(l.blendEquation(l.FUNC_ADD),u=$l,R=$l),tt)switch(b){case Ml:l.blendFuncSeparate(l.ONE,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE_MINUS_SRC_ALPHA);break;case ui:l.blendFunc(l.ONE,l.ONE);break;case Sm:l.blendFuncSeparate(l.ZERO,l.ONE_MINUS_SRC_COLOR,l.ZERO,l.ONE);break;case wm:l.blendFuncSeparate(l.DST_COLOR,l.ONE_MINUS_SRC_ALPHA,l.ZERO,l.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case Ml:l.blendFuncSeparate(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE_MINUS_SRC_ALPHA);break;case ui:l.blendFuncSeparate(l.SRC_ALPHA,l.ONE,l.ONE,l.ONE);break;case Sm:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wm:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}D=null,h=null,N=null,E=null,g.set(0,0,0),L=0,B=b,I=tt}return}me=me||de,se=se||ue,ge=ge||ve,(de!==u||me!==R)&&(l.blendEquationSeparate(Me[de],Me[me]),u=de,R=me),(ue!==D||ve!==h||se!==N||ge!==E)&&(l.blendFuncSeparate(M[ue],M[ve],M[se],M[ge]),D=ue,h=ve,N=se,E=ge),(Ve.equals(g)===!1||ot!==L)&&(l.blendColor(Ve.r,Ve.g,Ve.b,ot),g.copy(Ve),L=ot),B=b,I=!1}function Fe(b,de){b.side===dt?G(l.CULL_FACE):Q(l.CULL_FACE);let ue=b.side===Ft;de&&(ue=!ue),be(ue),b.blending===Ml&&b.transparent===!1?Ye(Ui):Ye(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),r.setFunc(b.depthFunc),r.setTest(b.depthTest),r.setMask(b.depthWrite),a.setMask(b.colorWrite);let ve=b.stencilWrite;s.setTest(ve),ve&&(s.setMask(b.stencilWriteMask),s.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),s.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),Je(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?Q(l.SAMPLE_ALPHA_TO_COVERAGE):G(l.SAMPLE_ALPHA_TO_COVERAGE)}function be(b){v!==b&&(b?l.frontFace(l.CW):l.frontFace(l.CCW),v=b)}function De(b){b!==B$?(Q(l.CULL_FACE),b!==S&&(b===Nm?l.cullFace(l.BACK):b===H$?l.cullFace(l.FRONT):l.cullFace(l.FRONT_AND_BACK))):G(l.CULL_FACE),S=b}function Ht(b){b!==F&&(X&&l.lineWidth(b),F=b)}function Je(b,de,ue){b?(Q(l.POLYGON_OFFSET_FILL),(_!==de||A!==ue)&&(l.polygonOffset(de,ue),_=de,A=ue)):G(l.POLYGON_OFFSET_FILL)}function Te(b){b?Q(l.SCISSOR_TEST):G(l.SCISSOR_TEST)}function kt(b){b===void 0&&(b=l.TEXTURE0+z-1),ae!==b&&(l.activeTexture(b),ae=b)}function Dt(b,de,ue){ue===void 0&&(ae===null?ue=l.TEXTURE0+z-1:ue=ae);let ve=ee[ue];ve===void 0&&(ve={type:void 0,texture:void 0},ee[ue]=ve),(ve.type!==b||ve.texture!==de)&&(ae!==ue&&(l.activeTexture(ue),ae=ue),l.bindTexture(b,de||k[b]),ve.type=b,ve.texture=de)}function w(){let b=ee[ae];b!==void 0&&b.type!==void 0&&(l.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function j(){try{l.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function T(){try{l.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ne(){try{l.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ce(){try{l.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function le(){try{l.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function we(){try{l.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function fe(){try{l.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Ne(){try{l.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Ee(){try{l.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function $e(){try{l.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function he(b){y.equals(b)===!1&&(l.scissor(b.x,b.y,b.z,b.w),y.copy(b))}function ye(b){Y.equals(b)===!1&&(l.viewport(b.x,b.y,b.z,b.w),Y.copy(b))}function Se(b,de){let ue=c.get(de);ue===void 0&&(ue=new WeakMap,c.set(de,ue));let ve=ue.get(b);ve===void 0&&(ve=l.getUniformBlockIndex(de,b.name),ue.set(b,ve))}function Ze(b,de){let ve=c.get(de).get(b);m.get(de)!==ve&&(l.uniformBlockBinding(de,ve,b.__bindingPointIndex),m.set(de,ve))}function xe(){l.disable(l.BLEND),l.disable(l.CULL_FACE),l.disable(l.DEPTH_TEST),l.disable(l.POLYGON_OFFSET_FILL),l.disable(l.SCISSOR_TEST),l.disable(l.STENCIL_TEST),l.disable(l.SAMPLE_ALPHA_TO_COVERAGE),l.blendEquation(l.FUNC_ADD),l.blendFunc(l.ONE,l.ZERO),l.blendFuncSeparate(l.ONE,l.ZERO,l.ONE,l.ZERO),l.blendColor(0,0,0,0),l.colorMask(!0,!0,!0,!0),l.clearColor(0,0,0,0),l.depthMask(!0),l.depthFunc(l.LESS),r.setReversed(!1),l.clearDepth(1),l.stencilMask(4294967295),l.stencilFunc(l.ALWAYS,0,4294967295),l.stencilOp(l.KEEP,l.KEEP,l.KEEP),l.clearStencil(0),l.cullFace(l.BACK),l.frontFace(l.CCW),l.polygonOffset(0,0),l.activeTexture(l.TEXTURE0),l.bindFramebuffer(l.FRAMEBUFFER,null),l.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),l.bindFramebuffer(l.READ_FRAMEBUFFER,null),l.useProgram(null),l.lineWidth(1),l.scissor(0,0,l.canvas.width,l.canvas.height),l.viewport(0,0,l.canvas.width,l.canvas.height),o={},ae=null,ee={},$={},d=new WeakMap,f=[],H=null,Z=!1,B=null,u=null,D=null,h=null,R=null,N=null,E=null,g=new Ke(0,0,0),L=0,I=!1,v=null,S=null,F=null,_=null,A=null,y.set(0,0,l.canvas.width,l.canvas.height),Y.set(0,0,l.canvas.width,l.canvas.height),a.reset(),r.reset(),s.reset()}return{buffers:{color:a,depth:r,stencil:s},enable:Q,disable:G,bindFramebuffer:te,drawBuffers:ie,useProgram:Ie,setBlending:Ye,setMaterial:Fe,setFlipSided:be,setCullFace:De,setLineWidth:Ht,setPolygonOffset:Je,setScissorTest:Te,activeTexture:kt,bindTexture:Dt,unbindTexture:w,compressedTexImage2D:j,compressedTexImage3D:T,texImage2D:Ee,texImage3D:$e,updateUBOMapping:Se,uniformBlockBinding:Ze,texStorage2D:fe,texStorage3D:Ne,texSubImage2D:ne,texSubImage3D:ce,compressedTexSubImage2D:le,compressedTexSubImage3D:we,scissor:he,viewport:ye,reset:xe}}function rZ(l,e,t,i,n,a,r){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,o=new WeakMap,$,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function H(w,j){return f?new OffscreenCanvas(w,j):hn("canvas")}function Z(w,j,T){let ne=1,ce=Dt(w);if((ce.width>T||ce.height>T)&&(ne=T/Math.max(ce.width,ce.height)),ne<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let le=Math.floor(ne*ce.width),we=Math.floor(ne*ce.height);$===void 0&&($=H(le,we));let fe=j?H(le,we):$;return fe.width=le,fe.height=we,fe.getContext("2d").drawImage(w,0,0,le,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+le+"x"+we+")."),fe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),w;return w}function B(w){return w.generateMipmaps}function u(w){l.generateMipmap(w)}function D(w){return w.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?l.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function h(w,j,T,ne,ce=!1){if(w!==null){if(l[w]!==void 0)return l[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let le=j;if(j===l.RED&&(T===l.FLOAT&&(le=l.R32F),T===l.HALF_FLOAT&&(le=l.R16F),T===l.UNSIGNED_BYTE&&(le=l.R8)),j===l.RED_INTEGER&&(T===l.UNSIGNED_BYTE&&(le=l.R8UI),T===l.UNSIGNED_SHORT&&(le=l.R16UI),T===l.UNSIGNED_INT&&(le=l.R32UI),T===l.BYTE&&(le=l.R8I),T===l.SHORT&&(le=l.R16I),T===l.INT&&(le=l.R32I)),j===l.RG&&(T===l.FLOAT&&(le=l.RG32F),T===l.HALF_FLOAT&&(le=l.RG16F),T===l.UNSIGNED_BYTE&&(le=l.RG8)),j===l.RG_INTEGER&&(T===l.UNSIGNED_BYTE&&(le=l.RG8UI),T===l.UNSIGNED_SHORT&&(le=l.RG16UI),T===l.UNSIGNED_INT&&(le=l.RG32UI),T===l.BYTE&&(le=l.RG8I),T===l.SHORT&&(le=l.RG16I),T===l.INT&&(le=l.RG32I)),j===l.RGB_INTEGER&&(T===l.UNSIGNED_BYTE&&(le=l.RGB8UI),T===l.UNSIGNED_SHORT&&(le=l.RGB16UI),T===l.UNSIGNED_INT&&(le=l.RGB32UI),T===l.BYTE&&(le=l.RGB8I),T===l.SHORT&&(le=l.RGB16I),T===l.INT&&(le=l.RGB32I)),j===l.RGBA_INTEGER&&(T===l.UNSIGNED_BYTE&&(le=l.RGBA8UI),T===l.UNSIGNED_SHORT&&(le=l.RGBA16UI),T===l.UNSIGNED_INT&&(le=l.RGBA32UI),T===l.BYTE&&(le=l.RGBA8I),T===l.SHORT&&(le=l.RGBA16I),T===l.INT&&(le=l.RGBA32I)),j===l.RGB&&(T===l.UNSIGNED_INT_5_9_9_9_REV&&(le=l.RGB9_E5),T===l.UNSIGNED_INT_10F_11F_11F_REV&&(le=l.R11F_G11F_B10F)),j===l.RGBA){let we=ce?da:Ce.getTransfer(ne);T===l.FLOAT&&(le=l.RGBA32F),T===l.HALF_FLOAT&&(le=l.RGBA16F),T===l.UNSIGNED_BYTE&&(le=we===it?l.SRGB8_ALPHA8:l.RGBA8),T===l.UNSIGNED_SHORT_4_4_4_4&&(le=l.RGBA4),T===l.UNSIGNED_SHORT_5_5_5_1&&(le=l.RGB5_A1)}return(le===l.R16F||le===l.R32F||le===l.RG16F||le===l.RG32F||le===l.RGBA16F||le===l.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function R(w,j){let T;return w?j===null||j===hl||j===Fn?T=l.DEPTH24_STENCIL8:j===Ki?T=l.DEPTH32F_STENCIL8:j===Qn&&(T=l.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):j===null||j===hl||j===Fn?T=l.DEPTH_COMPONENT24:j===Ki?T=l.DEPTH_COMPONENT32F:j===Qn&&(T=l.DEPTH_COMPONENT16),T}function N(w,j){return B(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ut&&w.minFilter!==Gt?Math.log2(Math.max(j.width,j.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?j.mipmaps.length:1}function E(w){let j=w.target;j.removeEventListener("dispose",E),L(j),j.isVideoTexture&&o.delete(j)}function g(w){let j=w.target;j.removeEventListener("dispose",g),v(j)}function L(w){let j=i.get(w);if(j.__webglInit===void 0)return;let T=w.source,ne=d.get(T);if(ne){let ce=ne[j.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&I(w),Object.keys(ne).length===0&&d.delete(T)}i.remove(w)}function I(w){let j=i.get(w);l.deleteTexture(j.__webglTexture);let T=w.source,ne=d.get(T);delete ne[j.__cacheKey],r.memory.textures--}function v(w){let j=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(j.__webglFramebuffer[ne]))for(let ce=0;ce<j.__webglFramebuffer[ne].length;ce++)l.deleteFramebuffer(j.__webglFramebuffer[ne][ce]);else l.deleteFramebuffer(j.__webglFramebuffer[ne]);j.__webglDepthbuffer&&l.deleteRenderbuffer(j.__webglDepthbuffer[ne])}else{if(Array.isArray(j.__webglFramebuffer))for(let ne=0;ne<j.__webglFramebuffer.length;ne++)l.deleteFramebuffer(j.__webglFramebuffer[ne]);else l.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&l.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&l.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let ne=0;ne<j.__webglColorRenderbuffer.length;ne++)j.__webglColorRenderbuffer[ne]&&l.deleteRenderbuffer(j.__webglColorRenderbuffer[ne]);j.__webglDepthRenderbuffer&&l.deleteRenderbuffer(j.__webglDepthRenderbuffer)}let T=w.textures;for(let ne=0,ce=T.length;ne<ce;ne++){let le=i.get(T[ne]);le.__webglTexture&&(l.deleteTexture(le.__webglTexture),r.memory.textures--),i.remove(T[ne])}i.remove(w)}let S=0;function F(){S=0}function _(){let w=S;return w>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+n.maxTextures),S+=1,w}function A(w){let j=[];return j.push(w.wrapS),j.push(w.wrapT),j.push(w.wrapR||0),j.push(w.magFilter),j.push(w.minFilter),j.push(w.anisotropy),j.push(w.internalFormat),j.push(w.format),j.push(w.type),j.push(w.generateMipmaps),j.push(w.premultiplyAlpha),j.push(w.flipY),j.push(w.unpackAlignment),j.push(w.colorSpace),j.join()}function z(w,j){let T=i.get(w);if(w.isVideoTexture&&Te(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&T.__version!==w.version){let ne=w.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(T,w,j);return}}else w.isExternalTexture&&(T.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(l.TEXTURE_2D,T.__webglTexture,l.TEXTURE0+j)}function X(w,j){let T=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&T.__version!==w.version){k(T,w,j);return}t.bindTexture(l.TEXTURE_2D_ARRAY,T.__webglTexture,l.TEXTURE0+j)}function O(w,j){let T=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&T.__version!==w.version){k(T,w,j);return}t.bindTexture(l.TEXTURE_3D,T.__webglTexture,l.TEXTURE0+j)}function x(w,j){let T=i.get(w);if(w.version>0&&T.__version!==w.version){Q(T,w,j);return}t.bindTexture(l.TEXTURE_CUBE_MAP,T.__webglTexture,l.TEXTURE0+j)}let ae={[Gi]:l.REPEAT,[ol]:l.CLAMP_TO_EDGE,[Ur]:l.MIRRORED_REPEAT},ee={[Ut]:l.NEAREST,[x$]:l.NEAREST_MIPMAP_NEAREST,[za]:l.NEAREST_MIPMAP_LINEAR,[Gt]:l.LINEAR,[Fs]:l.LINEAR_MIPMAP_NEAREST,[Rl]:l.LINEAR_MIPMAP_LINEAR},p={[G$]:l.NEVER,[t6]:l.ALWAYS,[W$]:l.LESS,[Vm]:l.LEQUAL,[O$]:l.EQUAL,[e6]:l.GEQUAL,[C$]:l.GREATER,[U$]:l.NOTEQUAL};function q(w,j){if(j.type===Ki&&e.has("OES_texture_float_linear")===!1&&(j.magFilter===Gt||j.magFilter===Fs||j.magFilter===za||j.magFilter===Rl||j.minFilter===Gt||j.minFilter===Fs||j.minFilter===za||j.minFilter===Rl)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),l.texParameteri(w,l.TEXTURE_WRAP_S,ae[j.wrapS]),l.texParameteri(w,l.TEXTURE_WRAP_T,ae[j.wrapT]),(w===l.TEXTURE_3D||w===l.TEXTURE_2D_ARRAY)&&l.texParameteri(w,l.TEXTURE_WRAP_R,ae[j.wrapR]),l.texParameteri(w,l.TEXTURE_MAG_FILTER,ee[j.magFilter]),l.texParameteri(w,l.TEXTURE_MIN_FILTER,ee[j.minFilter]),j.compareFunction&&(l.texParameteri(w,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(w,l.TEXTURE_COMPARE_FUNC,p[j.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(j.magFilter===Ut||j.minFilter!==za&&j.minFilter!==Rl||j.type===Ki&&e.has("OES_texture_float_linear")===!1)return;if(j.anisotropy>1||i.get(j).__currentAnisotropy){let T=e.get("EXT_texture_filter_anisotropic");l.texParameterf(w,T.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(j.anisotropy,n.getMaxAnisotropy())),i.get(j).__currentAnisotropy=j.anisotropy}}}function y(w,j){let T=!1;w.__webglInit===void 0&&(w.__webglInit=!0,j.addEventListener("dispose",E));let ne=j.source,ce=d.get(ne);ce===void 0&&(ce={},d.set(ne,ce));let le=A(j);if(le!==w.__cacheKey){ce[le]===void 0&&(ce[le]={texture:l.createTexture(),usedTimes:0},r.memory.textures++,T=!0),ce[le].usedTimes++;let we=ce[w.__cacheKey];we!==void 0&&(ce[w.__cacheKey].usedTimes--,we.usedTimes===0&&I(j)),w.__cacheKey=le,w.__webglTexture=ce[le].texture}return T}function Y(w,j,T){return Math.floor(Math.floor(w/T)/j)}function W(w,j,T,ne){let le=w.updateRanges;if(le.length===0)t.texSubImage2D(l.TEXTURE_2D,0,0,0,j.width,j.height,T,ne,j.data);else{le.sort(($e,he)=>$e.start-he.start);let we=0;for(let $e=1;$e<le.length;$e++){let he=le[we],ye=le[$e],Se=he.start+he.count,Ze=Y(ye.start,j.width,4),xe=Y(he.start,j.width,4);ye.start<=Se+1&&Ze===xe&&Y(ye.start+ye.count-1,j.width,4)===Ze?he.count=Math.max(he.count,ye.start+ye.count-he.start):(++we,le[we]=ye)}le.length=we+1;let fe=l.getParameter(l.UNPACK_ROW_LENGTH),Ne=l.getParameter(l.UNPACK_SKIP_PIXELS),Ee=l.getParameter(l.UNPACK_SKIP_ROWS);l.pixelStorei(l.UNPACK_ROW_LENGTH,j.width);for(let $e=0,he=le.length;$e<he;$e++){let ye=le[$e],Se=Math.floor(ye.start/4),Ze=Math.ceil(ye.count/4),xe=Se%j.width,b=Math.floor(Se/j.width),de=Ze,ue=1;l.pixelStorei(l.UNPACK_SKIP_PIXELS,xe),l.pixelStorei(l.UNPACK_SKIP_ROWS,b),t.texSubImage2D(l.TEXTURE_2D,0,xe,b,de,ue,T,ne,j.data)}w.clearUpdateRanges(),l.pixelStorei(l.UNPACK_ROW_LENGTH,fe),l.pixelStorei(l.UNPACK_SKIP_PIXELS,Ne),l.pixelStorei(l.UNPACK_SKIP_ROWS,Ee)}}function k(w,j,T){let ne=l.TEXTURE_2D;(j.isDataArrayTexture||j.isCompressedArrayTexture)&&(ne=l.TEXTURE_2D_ARRAY),j.isData3DTexture&&(ne=l.TEXTURE_3D);let ce=y(w,j),le=j.source;t.bindTexture(ne,w.__webglTexture,l.TEXTURE0+T);let we=i.get(le);if(le.version!==we.__version||ce===!0){t.activeTexture(l.TEXTURE0+T);let fe=Ce.getPrimaries(Ce.workingColorSpace),Ne=j.colorSpace===Di?null:Ce.getPrimaries(j.colorSpace),Ee=j.colorSpace===Di||fe===Ne?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,j.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,j.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let $e=Z(j.image,!1,n.maxTextureSize);$e=kt(j,$e);let he=a.convert(j.format,j.colorSpace),ye=a.convert(j.type),Se=h(j.internalFormat,he,ye,j.colorSpace,j.isVideoTexture);q(ne,j);let Ze,xe=j.mipmaps,b=j.isVideoTexture!==!0,de=we.__version===void 0||ce===!0,ue=le.dataReady,ve=N(j,$e);if(j.isDepthTexture)Se=R(j.format===yn,j.type),de&&(b?t.texStorage2D(l.TEXTURE_2D,1,Se,$e.width,$e.height):t.texImage2D(l.TEXTURE_2D,0,Se,$e.width,$e.height,0,he,ye,null));else if(j.isDataTexture)if(xe.length>0){b&&de&&t.texStorage2D(l.TEXTURE_2D,ve,Se,xe[0].width,xe[0].height);for(let me=0,se=xe.length;me<se;me++)Ze=xe[me],b?ue&&t.texSubImage2D(l.TEXTURE_2D,me,0,0,Ze.width,Ze.height,he,ye,Ze.data):t.texImage2D(l.TEXTURE_2D,me,Se,Ze.width,Ze.height,0,he,ye,Ze.data);j.generateMipmaps=!1}else b?(de&&t.texStorage2D(l.TEXTURE_2D,ve,Se,$e.width,$e.height),ue&&W(j,$e,he,ye)):t.texImage2D(l.TEXTURE_2D,0,Se,$e.width,$e.height,0,he,ye,$e.data);else if(j.isCompressedTexture)if(j.isCompressedArrayTexture){b&&de&&t.texStorage3D(l.TEXTURE_2D_ARRAY,ve,Se,xe[0].width,xe[0].height,$e.depth);for(let me=0,se=xe.length;me<se;me++)if(Ze=xe[me],j.format!==ei)if(he!==null)if(b){if(ue)if(j.layerUpdates.size>0){let ge=Wm(Ze.width,Ze.height,j.format,j.type);for(let Ve of j.layerUpdates){let ot=Ze.data.subarray(Ve*ge/Ze.data.BYTES_PER_ELEMENT,(Ve+1)*ge/Ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,me,0,0,Ve,Ze.width,Ze.height,1,he,ot)}j.clearLayerUpdates()}else t.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,me,0,0,0,Ze.width,Ze.height,$e.depth,he,Ze.data)}else t.compressedTexImage3D(l.TEXTURE_2D_ARRAY,me,Se,Ze.width,Ze.height,$e.depth,0,Ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else b?ue&&t.texSubImage3D(l.TEXTURE_2D_ARRAY,me,0,0,0,Ze.width,Ze.height,$e.depth,he,ye,Ze.data):t.texImage3D(l.TEXTURE_2D_ARRAY,me,Se,Ze.width,Ze.height,$e.depth,0,he,ye,Ze.data)}else{b&&de&&t.texStorage2D(l.TEXTURE_2D,ve,Se,xe[0].width,xe[0].height);for(let me=0,se=xe.length;me<se;me++)Ze=xe[me],j.format!==ei?he!==null?b?ue&&t.compressedTexSubImage2D(l.TEXTURE_2D,me,0,0,Ze.width,Ze.height,he,Ze.data):t.compressedTexImage2D(l.TEXTURE_2D,me,Se,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):b?ue&&t.texSubImage2D(l.TEXTURE_2D,me,0,0,Ze.width,Ze.height,he,ye,Ze.data):t.texImage2D(l.TEXTURE_2D,me,Se,Ze.width,Ze.height,0,he,ye,Ze.data)}else if(j.isDataArrayTexture)if(b){if(de&&t.texStorage3D(l.TEXTURE_2D_ARRAY,ve,Se,$e.width,$e.height,$e.depth),ue)if(j.layerUpdates.size>0){let me=Wm($e.width,$e.height,j.format,j.type);for(let se of j.layerUpdates){let ge=$e.data.subarray(se*me/$e.data.BYTES_PER_ELEMENT,(se+1)*me/$e.data.BYTES_PER_ELEMENT);t.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,se,$e.width,$e.height,1,he,ye,ge)}j.clearLayerUpdates()}else t.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,$e.width,$e.height,$e.depth,he,ye,$e.data)}else t.texImage3D(l.TEXTURE_2D_ARRAY,0,Se,$e.width,$e.height,$e.depth,0,he,ye,$e.data);else if(j.isData3DTexture)b?(de&&t.texStorage3D(l.TEXTURE_3D,ve,Se,$e.width,$e.height,$e.depth),ue&&t.texSubImage3D(l.TEXTURE_3D,0,0,0,0,$e.width,$e.height,$e.depth,he,ye,$e.data)):t.texImage3D(l.TEXTURE_3D,0,Se,$e.width,$e.height,$e.depth,0,he,ye,$e.data);else if(j.isFramebufferTexture){if(de)if(b)t.texStorage2D(l.TEXTURE_2D,ve,Se,$e.width,$e.height);else{let me=$e.width,se=$e.height;for(let ge=0;ge<ve;ge++)t.texImage2D(l.TEXTURE_2D,ge,Se,me,se,0,he,ye,null),me>>=1,se>>=1}}else if(xe.length>0){if(b&&de){let me=Dt(xe[0]);t.texStorage2D(l.TEXTURE_2D,ve,Se,me.width,me.height)}for(let me=0,se=xe.length;me<se;me++)Ze=xe[me],b?ue&&t.texSubImage2D(l.TEXTURE_2D,me,0,0,he,ye,Ze):t.texImage2D(l.TEXTURE_2D,me,Se,he,ye,Ze);j.generateMipmaps=!1}else if(b){if(de){let me=Dt($e);t.texStorage2D(l.TEXTURE_2D,ve,Se,me.width,me.height)}ue&&t.texSubImage2D(l.TEXTURE_2D,0,0,0,he,ye,$e)}else t.texImage2D(l.TEXTURE_2D,0,Se,he,ye,$e);B(j)&&u(ne),we.__version=le.version,j.onUpdate&&j.onUpdate(j)}w.__version=j.version}function Q(w,j,T){if(j.image.length!==6)return;let ne=y(w,j),ce=j.source;t.bindTexture(l.TEXTURE_CUBE_MAP,w.__webglTexture,l.TEXTURE0+T);let le=i.get(ce);if(ce.version!==le.__version||ne===!0){t.activeTexture(l.TEXTURE0+T);let we=Ce.getPrimaries(Ce.workingColorSpace),fe=j.colorSpace===Di?null:Ce.getPrimaries(j.colorSpace),Ne=j.colorSpace===Di||we===fe?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,j.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,j.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Ee=j.isCompressedTexture||j.image[0].isCompressedTexture,$e=j.image[0]&&j.image[0].isDataTexture,he=[];for(let se=0;se<6;se++)!Ee&&!$e?he[se]=Z(j.image[se],!0,n.maxCubemapSize):he[se]=$e?j.image[se].image:j.image[se],he[se]=kt(j,he[se]);let ye=he[0],Se=a.convert(j.format,j.colorSpace),Ze=a.convert(j.type),xe=h(j.internalFormat,Se,Ze,j.colorSpace),b=j.isVideoTexture!==!0,de=le.__version===void 0||ne===!0,ue=ce.dataReady,ve=N(j,ye);q(l.TEXTURE_CUBE_MAP,j);let me;if(Ee){b&&de&&t.texStorage2D(l.TEXTURE_CUBE_MAP,ve,xe,ye.width,ye.height);for(let se=0;se<6;se++){me=he[se].mipmaps;for(let ge=0;ge<me.length;ge++){let Ve=me[ge];j.format!==ei?Se!==null?b?ue&&t.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge,0,0,Ve.width,Ve.height,Se,Ve.data):t.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge,xe,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):b?ue&&t.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge,0,0,Ve.width,Ve.height,Se,Ze,Ve.data):t.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge,xe,Ve.width,Ve.height,0,Se,Ze,Ve.data)}}}else{if(me=j.mipmaps,b&&de){me.length>0&&ve++;let se=Dt(he[0]);t.texStorage2D(l.TEXTURE_CUBE_MAP,ve,xe,se.width,se.height)}for(let se=0;se<6;se++)if($e){b?ue&&t.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,he[se].width,he[se].height,Se,Ze,he[se].data):t.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,xe,he[se].width,he[se].height,0,Se,Ze,he[se].data);for(let ge=0;ge<me.length;ge++){let ot=me[ge].image[se].image;b?ue&&t.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge+1,0,0,ot.width,ot.height,Se,Ze,ot.data):t.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge+1,xe,ot.width,ot.height,0,Se,Ze,ot.data)}}else{b?ue&&t.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Se,Ze,he[se]):t.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,xe,Se,Ze,he[se]);for(let ge=0;ge<me.length;ge++){let Ve=me[ge];b?ue&&t.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge+1,0,0,Se,Ze,Ve.image[se]):t.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge+1,xe,Se,Ze,Ve.image[se])}}}B(j)&&u(l.TEXTURE_CUBE_MAP),le.__version=ce.version,j.onUpdate&&j.onUpdate(j)}w.__version=j.version}function G(w,j,T,ne,ce,le){let we=a.convert(T.format,T.colorSpace),fe=a.convert(T.type),Ne=h(T.internalFormat,we,fe,T.colorSpace),Ee=i.get(j),$e=i.get(T);if($e.__renderTarget=j,!Ee.__hasExternalTextures){let he=Math.max(1,j.width>>le),ye=Math.max(1,j.height>>le);ce===l.TEXTURE_3D||ce===l.TEXTURE_2D_ARRAY?t.texImage3D(ce,le,Ne,he,ye,j.depth,0,we,fe,null):t.texImage2D(ce,le,Ne,he,ye,0,we,fe,null)}t.bindFramebuffer(l.FRAMEBUFFER,w),Je(j)?s.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,ne,ce,$e.__webglTexture,0,Ht(j)):(ce===l.TEXTURE_2D||ce>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,ne,ce,$e.__webglTexture,le),t.bindFramebuffer(l.FRAMEBUFFER,null)}function te(w,j,T){if(l.bindRenderbuffer(l.RENDERBUFFER,w),j.depthBuffer){let ne=j.depthTexture,ce=ne&&ne.isDepthTexture?ne.type:null,le=R(j.stencilBuffer,ce),we=j.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,fe=Ht(j);Je(j)?s.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,fe,le,j.width,j.height):T?l.renderbufferStorageMultisample(l.RENDERBUFFER,fe,le,j.width,j.height):l.renderbufferStorage(l.RENDERBUFFER,le,j.width,j.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,we,l.RENDERBUFFER,w)}else{let ne=j.textures;for(let ce=0;ce<ne.length;ce++){let le=ne[ce],we=a.convert(le.format,le.colorSpace),fe=a.convert(le.type),Ne=h(le.internalFormat,we,fe,le.colorSpace),Ee=Ht(j);T&&Je(j)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee,Ne,j.width,j.height):Je(j)?s.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee,Ne,j.width,j.height):l.renderbufferStorage(l.RENDERBUFFER,Ne,j.width,j.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function ie(w,j){if(j&&j.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(l.FRAMEBUFFER,w),!(j.depthTexture&&j.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=i.get(j.depthTexture);ne.__renderTarget=j,(!ne.__webglTexture||j.depthTexture.image.width!==j.width||j.depthTexture.image.height!==j.height)&&(j.depthTexture.image.width=j.width,j.depthTexture.image.height=j.height,j.depthTexture.needsUpdate=!0),z(j.depthTexture,0);let ce=ne.__webglTexture,le=Ht(j);if(j.depthTexture.format===Rn)Je(j)?s.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,ce,0,le):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,ce,0);else if(j.depthTexture.format===yn)Je(j)?s.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,ce,0,le):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ie(w){let j=i.get(w),T=w.isWebGLCubeRenderTarget===!0;if(j.__boundDepthTexture!==w.depthTexture){let ne=w.depthTexture;if(j.__depthDisposeCallback&&j.__depthDisposeCallback(),ne){let ce=()=>{delete j.__boundDepthTexture,delete j.__depthDisposeCallback,ne.removeEventListener("dispose",ce)};ne.addEventListener("dispose",ce),j.__depthDisposeCallback=ce}j.__boundDepthTexture=ne}if(w.depthTexture&&!j.__autoAllocateDepthBuffer){if(T)throw new Error("target.depthTexture not supported in Cube render targets");let ne=w.texture.mipmaps;ne&&ne.length>0?ie(j.__webglFramebuffer[0],w):ie(j.__webglFramebuffer,w)}else if(T){j.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(l.FRAMEBUFFER,j.__webglFramebuffer[ne]),j.__webglDepthbuffer[ne]===void 0)j.__webglDepthbuffer[ne]=l.createRenderbuffer(),te(j.__webglDepthbuffer[ne],w,!1);else{let ce=w.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,le=j.__webglDepthbuffer[ne];l.bindRenderbuffer(l.RENDERBUFFER,le),l.framebufferRenderbuffer(l.FRAMEBUFFER,ce,l.RENDERBUFFER,le)}}else{let ne=w.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(l.FRAMEBUFFER,j.__webglFramebuffer[0]):t.bindFramebuffer(l.FRAMEBUFFER,j.__webglFramebuffer),j.__webglDepthbuffer===void 0)j.__webglDepthbuffer=l.createRenderbuffer(),te(j.__webglDepthbuffer,w,!1);else{let ce=w.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,le=j.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,le),l.framebufferRenderbuffer(l.FRAMEBUFFER,ce,l.RENDERBUFFER,le)}}t.bindFramebuffer(l.FRAMEBUFFER,null)}function Me(w,j,T){let ne=i.get(w);j!==void 0&&G(ne.__webglFramebuffer,w,w.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),T!==void 0&&Ie(w)}function M(w){let j=w.texture,T=i.get(w),ne=i.get(j);w.addEventListener("dispose",g);let ce=w.textures,le=w.isWebGLCubeRenderTarget===!0,we=ce.length>1;if(we||(ne.__webglTexture===void 0&&(ne.__webglTexture=l.createTexture()),ne.__version=j.version,r.memory.textures++),le){T.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(j.mipmaps&&j.mipmaps.length>0){T.__webglFramebuffer[fe]=[];for(let Ne=0;Ne<j.mipmaps.length;Ne++)T.__webglFramebuffer[fe][Ne]=l.createFramebuffer()}else T.__webglFramebuffer[fe]=l.createFramebuffer()}else{if(j.mipmaps&&j.mipmaps.length>0){T.__webglFramebuffer=[];for(let fe=0;fe<j.mipmaps.length;fe++)T.__webglFramebuffer[fe]=l.createFramebuffer()}else T.__webglFramebuffer=l.createFramebuffer();if(we)for(let fe=0,Ne=ce.length;fe<Ne;fe++){let Ee=i.get(ce[fe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=l.createTexture(),r.memory.textures++)}if(w.samples>0&&Je(w)===!1){T.__webglMultisampledFramebuffer=l.createFramebuffer(),T.__webglColorRenderbuffer=[],t.bindFramebuffer(l.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let fe=0;fe<ce.length;fe++){let Ne=ce[fe];T.__webglColorRenderbuffer[fe]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,T.__webglColorRenderbuffer[fe]);let Ee=a.convert(Ne.format,Ne.colorSpace),$e=a.convert(Ne.type),he=h(Ne.internalFormat,Ee,$e,Ne.colorSpace,w.isXRRenderTarget===!0),ye=Ht(w);l.renderbufferStorageMultisample(l.RENDERBUFFER,ye,he,w.width,w.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+fe,l.RENDERBUFFER,T.__webglColorRenderbuffer[fe])}l.bindRenderbuffer(l.RENDERBUFFER,null),w.depthBuffer&&(T.__webglDepthRenderbuffer=l.createRenderbuffer(),te(T.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(l.FRAMEBUFFER,null)}}if(le){t.bindTexture(l.TEXTURE_CUBE_MAP,ne.__webglTexture),q(l.TEXTURE_CUBE_MAP,j);for(let fe=0;fe<6;fe++)if(j.mipmaps&&j.mipmaps.length>0)for(let Ne=0;Ne<j.mipmaps.length;Ne++)G(T.__webglFramebuffer[fe][Ne],w,j,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne);else G(T.__webglFramebuffer[fe],w,j,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);B(j)&&u(l.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let fe=0,Ne=ce.length;fe<Ne;fe++){let Ee=ce[fe],$e=i.get(Ee),he=l.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(he=w.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),t.bindTexture(he,$e.__webglTexture),q(he,Ee),G(T.__webglFramebuffer,w,Ee,l.COLOR_ATTACHMENT0+fe,he,0),B(Ee)&&u(he)}t.unbindTexture()}else{let fe=l.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(fe=w.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),t.bindTexture(fe,ne.__webglTexture),q(fe,j),j.mipmaps&&j.mipmaps.length>0)for(let Ne=0;Ne<j.mipmaps.length;Ne++)G(T.__webglFramebuffer[Ne],w,j,l.COLOR_ATTACHMENT0,fe,Ne);else G(T.__webglFramebuffer,w,j,l.COLOR_ATTACHMENT0,fe,0);B(j)&&u(fe),t.unbindTexture()}w.depthBuffer&&Ie(w)}function Ye(w){let j=w.textures;for(let T=0,ne=j.length;T<ne;T++){let ce=j[T];if(B(ce)){let le=D(w),we=i.get(ce).__webglTexture;t.bindTexture(le,we),u(le),t.unbindTexture()}}}let Fe=[],be=[];function De(w){if(w.samples>0){if(Je(w)===!1){let j=w.textures,T=w.width,ne=w.height,ce=l.COLOR_BUFFER_BIT,le=w.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,we=i.get(w),fe=j.length>1;if(fe)for(let Ee=0;Ee<j.length;Ee++)t.bindFramebuffer(l.FRAMEBUFFER,we.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ee,l.RENDERBUFFER,null),t.bindFramebuffer(l.FRAMEBUFFER,we.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ee,l.TEXTURE_2D,null,0);t.bindFramebuffer(l.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Ne=w.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(l.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(l.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ee=0;Ee<j.length;Ee++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ce|=l.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ce|=l.STENCIL_BUFFER_BIT)),fe){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,we.__webglColorRenderbuffer[Ee]);let $e=i.get(j[Ee]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,$e,0)}l.blitFramebuffer(0,0,T,ne,0,0,T,ne,ce,l.NEAREST),m===!0&&(Fe.length=0,be.length=0,Fe.push(l.COLOR_ATTACHMENT0+Ee),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Fe.push(le),be.push(le),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,be)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(l.READ_FRAMEBUFFER,null),t.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),fe)for(let Ee=0;Ee<j.length;Ee++){t.bindFramebuffer(l.FRAMEBUFFER,we.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ee,l.RENDERBUFFER,we.__webglColorRenderbuffer[Ee]);let $e=i.get(j[Ee]).__webglTexture;t.bindFramebuffer(l.FRAMEBUFFER,we.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ee,l.TEXTURE_2D,$e,0)}t.bindFramebuffer(l.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&m){let j=w.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[j])}}}function Ht(w){return Math.min(n.maxSamples,w.samples)}function Je(w){let j=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&j.__useRenderToTexture!==!1}function Te(w){let j=r.render.frame;o.get(w)!==j&&(o.set(w,j),w.update())}function kt(w,j){let T=w.colorSpace,ne=w.format,ce=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||T!==Kl&&T!==Di&&(Ce.getTransfer(T)===it?(ne!==ei||ce!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",T)),j}function Dt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=_,this.resetTextureUnits=F,this.setTexture2D=z,this.setTexture2DArray=X,this.setTexture3D=O,this.setTextureCube=x,this.rebindTextures=Me,this.setupRenderTarget=M,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=G,this.useMultisampledRTT=Je}function sZ(l,e){function t(i,n=Di){let a,r=Ce.getTransfer(n);if(i===gi)return l.UNSIGNED_BYTE;if(i===_s)return l.UNSIGNED_SHORT_4_4_4_4;if(i===bs)return l.UNSIGNED_SHORT_5_5_5_1;if(i===Qm)return l.UNSIGNED_INT_5_9_9_9_REV;if(i===Fm)return l.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lm)return l.BYTE;if(i===qm)return l.SHORT;if(i===Qn)return l.UNSIGNED_SHORT;if(i===ys)return l.INT;if(i===hl)return l.UNSIGNED_INT;if(i===Ki)return l.FLOAT;if(i===Li)return l.HALF_FLOAT;if(i===ym)return l.ALPHA;if(i===_m)return l.RGB;if(i===ei)return l.RGBA;if(i===Rn)return l.DEPTH_COMPONENT;if(i===yn)return l.DEPTH_STENCIL;if(i===bm)return l.RED;if(i===As)return l.RED_INTEGER;if(i===Am)return l.RG;if(i===Ps)return l.RG_INTEGER;if(i===Vs)return l.RGBA_INTEGER;if(i===Ya||i===Ga||i===Wa||i===Oa)if(r===it)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ya)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ya)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xs||i===xs||i===Ts||i===zs)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Xs)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xs)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ts)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zs)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ys||i===Gs||i===Ws)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ys||i===Gs)return r===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ws)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Os||i===Cs||i===Us||i===ec||i===tc||i===ic||i===lc||i===nc||i===ac||i===rc||i===sc||i===cc||i===mc||i===oc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Os)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cs)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Us)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ec)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tc)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ic)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nc)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ac)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cc)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mc)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$c||i===dc||i===fc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===$c)return r===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===Bc||i===Hc||i===Zc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===uc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Bc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fn?l.UNSIGNED_INT_24_8:l[i]!==void 0?l[i]:null}return{convert:t}}var cZ=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mZ=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zt({vertexShader:cZ,fragmentShader:mZ,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oo=class extends Wi{constructor(e,t){super();let i=this,n=null,a=1,r=null,s="local-floor",m=1,c=null,o=null,$=null,d=null,f=null,H=null,Z=typeof XRWebGLBinding<"u",B=new mo,u={},D=t.getContextAttributes(),h=null,R=null,N=[],E=[],g=new Be,L=null,I=new vt;I.viewport=new Ue;let v=new vt;v.viewport=new Ue;let S=[I,v],F=new Es,_=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Q=N[k];return Q===void 0&&(Q=new jn,N[k]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(k){let Q=N[k];return Q===void 0&&(Q=new jn,N[k]=Q),Q.getGripSpace()},this.getHand=function(k){let Q=N[k];return Q===void 0&&(Q=new jn,N[k]=Q),Q.getHandSpace()};function z(k){let Q=E.indexOf(k.inputSource);if(Q===-1)return;let G=N[Q];G!==void 0&&(G.update(k.inputSource,k.frame,c||r),G.dispatchEvent({type:k.type,data:k.inputSource}))}function X(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",O);for(let k=0;k<N.length;k++){let Q=E[k];Q!==null&&(E[k]=null,N[k].disconnect(Q))}_=null,A=null,B.reset();for(let k in u)delete u[k];e.setRenderTarget(h),f=null,d=null,$=null,n=null,R=null,W.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(g.width,g.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){s=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return $===null&&Z&&($=new XRWebGLBinding(n,t)),$},this.getFrame=function(){return H},this.getSession=function(){return n},this.setSession=async function(k){if(n=k,n!==null){if(h=e.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",X),n.addEventListener("inputsourceschange",O),D.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(g),Z&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,te=null,ie=null;D.depth&&(ie=D.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=D.stencil?yn:Rn,te=D.stencil?Fn:hl);let Ie={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:a};$=this.getBinding(),d=$.createProjectionLayer(Ie),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),R=new Xt(d.textureWidth,d.textureHeight,{format:ei,type:gi,depthTexture:new Ll(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let G={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,t,G),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),R=new Xt(f.framebufferWidth,f.framebufferHeight,{format:ei,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(m),c=null,r=await n.requestReferenceSpace(s),W.setContext(n),W.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return B.getDepthTexture()};function O(k){for(let Q=0;Q<k.removed.length;Q++){let G=k.removed[Q],te=E.indexOf(G);te>=0&&(E[te]=null,N[te].disconnect(G))}for(let Q=0;Q<k.added.length;Q++){let G=k.added[Q],te=E.indexOf(G);if(te===-1){for(let Ie=0;Ie<N.length;Ie++)if(Ie>=E.length){E.push(G),te=Ie;break}else if(E[Ie]===null){E[Ie]=G,te=Ie;break}if(te===-1)break}let ie=N[te];ie&&ie.connect(G)}}let x=new K,ae=new K;function ee(k,Q,G){x.setFromMatrixPosition(Q.matrixWorld),ae.setFromMatrixPosition(G.matrixWorld);let te=x.distanceTo(ae),ie=Q.projectionMatrix.elements,Ie=G.projectionMatrix.elements,Me=ie[14]/(ie[10]-1),M=ie[14]/(ie[10]+1),Ye=(ie[9]+1)/ie[5],Fe=(ie[9]-1)/ie[5],be=(ie[8]-1)/ie[0],De=(Ie[8]+1)/Ie[0],Ht=Me*be,Je=Me*De,Te=te/(-be+De),kt=Te*-be;if(Q.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(kt),k.translateZ(Te),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),ie[10]===-1)k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Dt=Me+Te,w=M+Te,j=Ht-kt,T=Je+(te-kt),ne=Ye*M/w*Dt,ce=Fe*M/w*Dt;k.projectionMatrix.makePerspective(j,T,ne,ce,Dt,w),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function p(k,Q){Q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(n===null)return;let Q=k.near,G=k.far;B.texture!==null&&(B.depthNear>0&&(Q=B.depthNear),B.depthFar>0&&(G=B.depthFar)),F.near=v.near=I.near=Q,F.far=v.far=I.far=G,(_!==F.near||A!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),_=F.near,A=F.far),F.layers.mask=k.layers.mask|6,I.layers.mask=F.layers.mask&3,v.layers.mask=F.layers.mask&5;let te=k.parent,ie=F.cameras;p(F,te);for(let Ie=0;Ie<ie.length;Ie++)p(ie[Ie],te);ie.length===2?ee(F,I,v):F.projectionMatrix.copy(I.projectionMatrix),q(k,F,te)};function q(k,Q,G){G===null?k.matrix.copy(Q.matrixWorld):(k.matrix.copy(G.matrixWorld),k.matrix.invert(),k.matrix.multiply(Q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=is*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return m},this.setFoveation=function(k){m=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return B.texture!==null},this.getDepthSensingMesh=function(){return B.getMesh(F)},this.getCameraTexture=function(k){return u[k]};let y=null;function Y(k,Q){if(o=Q.getViewerPose(c||r),H=Q,o!==null){let G=o.views;f!==null&&(e.setRenderTargetFramebuffer(R,f.framebuffer),e.setRenderTarget(R));let te=!1;G.length!==F.cameras.length&&(F.cameras.length=0,te=!0);for(let M=0;M<G.length;M++){let Ye=G[M],Fe=null;if(f!==null)Fe=f.getViewport(Ye);else{let De=$.getViewSubImage(d,Ye);Fe=De.viewport,M===0&&(e.setRenderTargetTextures(R,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(R))}let be=S[M];be===void 0&&(be=new vt,be.layers.enable(M),be.viewport=new Ue,S[M]=be),be.matrix.fromArray(Ye.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ye.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),M===0&&(F.matrix.copy(be.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),te===!0&&F.cameras.push(be)}let ie=n.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&Z){$=i.getBinding();let M=$.getDepthInformation(G[0]);M&&M.isValid&&M.texture&&B.init(M,n.renderState)}if(ie&&ie.includes("camera-access")&&Z){e.state.unbindTexture(),$=i.getBinding();for(let M=0;M<G.length;M++){let Ye=G[M].camera;if(Ye){let Fe=u[Ye];Fe||(Fe=new Ea,u[Ye]=Fe);let be=$.getCameraImage(Ye);Fe.sourceTexture=be}}}}for(let G=0;G<N.length;G++){let te=E[G],ie=N[G];te!==null&&ie!==void 0&&ie.update(te,Q,c||r)}y&&y(k,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),H=null}let W=new q6;W.setAnimationLoop(Y),this.setAnimationLoop=function(k){y=k},this.dispose=function(){}}},Vl=new vi,oZ=new lt;function $Z(l,e){function t(B,u){B.matrixAutoUpdate===!0&&B.updateMatrix(),u.value.copy(B.matrix)}function i(B,u){u.color.getRGB(B.fogColor.value,Tm(l)),u.isFog?(B.fogNear.value=u.near,B.fogFar.value=u.far):u.isFogExp2&&(B.fogDensity.value=u.density)}function n(B,u,D,h,R){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(B,u):u.isMeshToonMaterial?(a(B,u),$(B,u)):u.isMeshPhongMaterial?(a(B,u),o(B,u)):u.isMeshStandardMaterial?(a(B,u),d(B,u),u.isMeshPhysicalMaterial&&f(B,u,R)):u.isMeshMatcapMaterial?(a(B,u),H(B,u)):u.isMeshDepthMaterial?a(B,u):u.isMeshDistanceMaterial?(a(B,u),Z(B,u)):u.isMeshNormalMaterial?a(B,u):u.isLineBasicMaterial?(r(B,u),u.isLineDashedMaterial&&s(B,u)):u.isPointsMaterial?m(B,u,D,h):u.isSpriteMaterial?c(B,u):u.isShadowMaterial?(B.color.value.copy(u.color),B.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(B,u){B.opacity.value=u.opacity,u.color&&B.diffuse.value.copy(u.color),u.emissive&&B.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(B.map.value=u.map,t(u.map,B.mapTransform)),u.alphaMap&&(B.alphaMap.value=u.alphaMap,t(u.alphaMap,B.alphaMapTransform)),u.bumpMap&&(B.bumpMap.value=u.bumpMap,t(u.bumpMap,B.bumpMapTransform),B.bumpScale.value=u.bumpScale,u.side===Ft&&(B.bumpScale.value*=-1)),u.normalMap&&(B.normalMap.value=u.normalMap,t(u.normalMap,B.normalMapTransform),B.normalScale.value.copy(u.normalScale),u.side===Ft&&B.normalScale.value.negate()),u.displacementMap&&(B.displacementMap.value=u.displacementMap,t(u.displacementMap,B.displacementMapTransform),B.displacementScale.value=u.displacementScale,B.displacementBias.value=u.displacementBias),u.emissiveMap&&(B.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,B.emissiveMapTransform)),u.specularMap&&(B.specularMap.value=u.specularMap,t(u.specularMap,B.specularMapTransform)),u.alphaTest>0&&(B.alphaTest.value=u.alphaTest);let D=e.get(u),h=D.envMap,R=D.envMapRotation;h&&(B.envMap.value=h,Vl.copy(R),Vl.x*=-1,Vl.y*=-1,Vl.z*=-1,h.isCubeTexture&&h.isRenderTargetTexture===!1&&(Vl.y*=-1,Vl.z*=-1),B.envMapRotation.value.setFromMatrix4(oZ.makeRotationFromEuler(Vl)),B.flipEnvMap.value=h.isCubeTexture&&h.isRenderTargetTexture===!1?-1:1,B.reflectivity.value=u.reflectivity,B.ior.value=u.ior,B.refractionRatio.value=u.refractionRatio),u.lightMap&&(B.lightMap.value=u.lightMap,B.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,B.lightMapTransform)),u.aoMap&&(B.aoMap.value=u.aoMap,B.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,B.aoMapTransform))}function r(B,u){B.diffuse.value.copy(u.color),B.opacity.value=u.opacity,u.map&&(B.map.value=u.map,t(u.map,B.mapTransform))}function s(B,u){B.dashSize.value=u.dashSize,B.totalSize.value=u.dashSize+u.gapSize,B.scale.value=u.scale}function m(B,u,D,h){B.diffuse.value.copy(u.color),B.opacity.value=u.opacity,B.size.value=u.size*D,B.scale.value=h*.5,u.map&&(B.map.value=u.map,t(u.map,B.uvTransform)),u.alphaMap&&(B.alphaMap.value=u.alphaMap,t(u.alphaMap,B.alphaMapTransform)),u.alphaTest>0&&(B.alphaTest.value=u.alphaTest)}function c(B,u){B.diffuse.value.copy(u.color),B.opacity.value=u.opacity,B.rotation.value=u.rotation,u.map&&(B.map.value=u.map,t(u.map,B.mapTransform)),u.alphaMap&&(B.alphaMap.value=u.alphaMap,t(u.alphaMap,B.alphaMapTransform)),u.alphaTest>0&&(B.alphaTest.value=u.alphaTest)}function o(B,u){B.specular.value.copy(u.specular),B.shininess.value=Math.max(u.shininess,1e-4)}function $(B,u){u.gradientMap&&(B.gradientMap.value=u.gradientMap)}function d(B,u){B.metalness.value=u.metalness,u.metalnessMap&&(B.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,B.metalnessMapTransform)),B.roughness.value=u.roughness,u.roughnessMap&&(B.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,B.roughnessMapTransform)),u.envMap&&(B.envMapIntensity.value=u.envMapIntensity)}function f(B,u,D){B.ior.value=u.ior,u.sheen>0&&(B.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),B.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(B.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,B.sheenColorMapTransform)),u.sheenRoughnessMap&&(B.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,B.sheenRoughnessMapTransform))),u.clearcoat>0&&(B.clearcoat.value=u.clearcoat,B.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(B.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,B.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(B.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,B.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(B.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,B.clearcoatNormalMapTransform),B.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ft&&B.clearcoatNormalScale.value.negate())),u.dispersion>0&&(B.dispersion.value=u.dispersion),u.iridescence>0&&(B.iridescence.value=u.iridescence,B.iridescenceIOR.value=u.iridescenceIOR,B.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],B.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(B.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,B.iridescenceMapTransform)),u.iridescenceThicknessMap&&(B.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,B.iridescenceThicknessMapTransform))),u.transmission>0&&(B.transmission.value=u.transmission,B.transmissionSamplerMap.value=D.texture,B.transmissionSamplerSize.value.set(D.width,D.height),u.transmissionMap&&(B.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,B.transmissionMapTransform)),B.thickness.value=u.thickness,u.thicknessMap&&(B.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,B.thicknessMapTransform)),B.attenuationDistance.value=u.attenuationDistance,B.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(B.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(B.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,B.anisotropyMapTransform))),B.specularIntensity.value=u.specularIntensity,B.specularColor.value.copy(u.specularColor),u.specularColorMap&&(B.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,B.specularColorMapTransform)),u.specularIntensityMap&&(B.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,B.specularIntensityMapTransform))}function H(B,u){u.matcap&&(B.matcap.value=u.matcap)}function Z(B,u){let D=e.get(u).light;B.referencePosition.value.setFromMatrixPosition(D.matrixWorld),B.nearDistance.value=D.shadow.camera.near,B.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function dZ(l,e,t,i){let n={},a={},r=[],s=l.getParameter(l.MAX_UNIFORM_BUFFER_BINDINGS);function m(D,h){let R=h.program;i.uniformBlockBinding(D,R)}function c(D,h){let R=n[D.id];R===void 0&&(H(D),R=o(D),n[D.id]=R,D.addEventListener("dispose",B));let N=h.program;i.updateUBOMapping(D,N);let E=e.render.frame;a[D.id]!==E&&(d(D),a[D.id]=E)}function o(D){let h=$();D.__bindingPointIndex=h;let R=l.createBuffer(),N=D.__size,E=D.usage;return l.bindBuffer(l.UNIFORM_BUFFER,R),l.bufferData(l.UNIFORM_BUFFER,N,E),l.bindBuffer(l.UNIFORM_BUFFER,null),l.bindBufferBase(l.UNIFORM_BUFFER,h,R),R}function $(){for(let D=0;D<s;D++)if(r.indexOf(D)===-1)return r.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(D){let h=n[D.id],R=D.uniforms,N=D.__cache;l.bindBuffer(l.UNIFORM_BUFFER,h);for(let E=0,g=R.length;E<g;E++){let L=Array.isArray(R[E])?R[E]:[R[E]];for(let I=0,v=L.length;I<v;I++){let S=L[I];if(f(S,E,I,N)===!0){let F=S.__offset,_=Array.isArray(S.value)?S.value:[S.value],A=0;for(let z=0;z<_.length;z++){let X=_[z],O=Z(X);typeof X=="number"||typeof X=="boolean"?(S.__data[0]=X,l.bufferSubData(l.UNIFORM_BUFFER,F+A,S.__data)):X.isMatrix3?(S.__data[0]=X.elements[0],S.__data[1]=X.elements[1],S.__data[2]=X.elements[2],S.__data[3]=0,S.__data[4]=X.elements[3],S.__data[5]=X.elements[4],S.__data[6]=X.elements[5],S.__data[7]=0,S.__data[8]=X.elements[6],S.__data[9]=X.elements[7],S.__data[10]=X.elements[8],S.__data[11]=0):(X.toArray(S.__data,A),A+=O.storage/Float32Array.BYTES_PER_ELEMENT)}l.bufferSubData(l.UNIFORM_BUFFER,F,S.__data)}}}l.bindBuffer(l.UNIFORM_BUFFER,null)}function f(D,h,R,N){let E=D.value,g=h+"_"+R;if(N[g]===void 0)return typeof E=="number"||typeof E=="boolean"?N[g]=E:N[g]=E.clone(),!0;{let L=N[g];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return N[g]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function H(D){let h=D.uniforms,R=0,N=16;for(let g=0,L=h.length;g<L;g++){let I=Array.isArray(h[g])?h[g]:[h[g]];for(let v=0,S=I.length;v<S;v++){let F=I[v],_=Array.isArray(F.value)?F.value:[F.value];for(let A=0,z=_.length;A<z;A++){let X=_[A],O=Z(X),x=R%N,ae=x%O.boundary,ee=x+ae;R+=ae,ee!==0&&N-ee<O.storage&&(R+=N-ee),F.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=R,R+=O.storage}}}let E=R%N;return E>0&&(R+=N-E),D.__size=R,D.__cache={},this}function Z(D){let h={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(h.boundary=4,h.storage=4):D.isVector2?(h.boundary=8,h.storage=8):D.isVector3||D.isColor?(h.boundary=16,h.storage=12):D.isVector4?(h.boundary=16,h.storage=16):D.isMatrix3?(h.boundary=48,h.storage=48):D.isMatrix4?(h.boundary=64,h.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),h}function B(D){let h=D.target;h.removeEventListener("dispose",B);let R=r.indexOf(h.__bindingPointIndex);r.splice(R,1),l.deleteBuffer(n[h.id]),delete n[h.id],delete a[h.id]}function u(){for(let D in n)l.deleteBuffer(n[D]);r=[],n={},a={}}return{bind:m,update:c,dispose:u}}var vc=class{constructor(e={}){let{canvas:t=i6(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:s=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:c=!1,powerPreference:o="default",failIfMajorPerformanceCaveat:$=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;let H=new Uint32Array(4),Z=new Int32Array(4),B=null,u=null,D=[],h=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=el,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1;this._outputColorSpace=Qt;let E=0,g=0,L=null,I=-1,v=null,S=new Ue,F=new Ue,_=null,A=new Ke(0),z=0,X=t.width,O=t.height,x=1,ae=null,ee=null,p=new Ue(0,0,X,O),q=new Ue(0,0,X,O),y=!1,Y=new Jn,W=!1,k=!1,Q=new lt,G=new K,te=new Ue,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Me(){return L===null?x:1}let M=i;function Ye(J,P){return t.getContext(J,P)}try{let J={alpha:!0,depth:n,stencil:a,antialias:s,premultipliedAlpha:m,preserveDrawingBuffer:c,powerPreference:o,failIfMajorPerformanceCaveat:$};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",me,!1),M===null){let P="webgl2";if(M=Ye(P,J),M===null)throw Ye(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(J){throw console.error("THREE.WebGLRenderer: "+J.message),J}let Fe,be,De,Ht,Je,Te,kt,Dt,w,j,T,ne,ce,le,we,fe,Ne,Ee,$e,he,ye,Se,Ze,xe;function b(){Fe=new w0(M),Fe.init(),Se=new sZ(M,Fe),be=new j0(M,Fe,e,Se),De=new aZ(M,Fe),be.reversedDepthBuffer&&d&&De.buffers.depth.setReversed(!0),Ht=new K0(M),Je=new TH,Te=new rZ(M,Fe,De,Je,be,Se,Ht),kt=new D0(R),Dt=new S0(R),w=new _f(M),Ze=new p0(M,w),j=new M0(M,w,Ht,Ze),T=new q0(M,j,w,Ht),$e=new L0(M,be,Te),fe=new g0(Je),ne=new xH(R,kt,Dt,Fe,be,Ze,fe),ce=new $Z(R,Je),le=new YH,we=new eZ(Fe),Ee=new I0(R,kt,Dt,De,T,f,m),Ne=new lZ(R,T,be),xe=new dZ(M,Ht,be,De),he=new v0(M,Fe,Ht),ye=new k0(M,Fe,Ht),Ht.programs=ne.programs,R.capabilities=be,R.extensions=Fe,R.properties=Je,R.renderLists=le,R.shadowMap=Ne,R.state=De,R.info=Ht}b();let de=new oo(R,M);this.xr=de,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let J=Fe.get("WEBGL_lose_context");J&&J.loseContext()},this.forceContextRestore=function(){let J=Fe.get("WEBGL_lose_context");J&&J.restoreContext()},this.getPixelRatio=function(){return x},this.setPixelRatio=function(J){J!==void 0&&(x=J,this.setSize(X,O,!1))},this.getSize=function(J){return J.set(X,O)},this.setSize=function(J,P,C=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=J,O=P,t.width=Math.floor(J*x),t.height=Math.floor(P*x),C===!0&&(t.style.width=J+"px",t.style.height=P+"px"),this.setViewport(0,0,J,P)},this.getDrawingBufferSize=function(J){return J.set(X*x,O*x).floor()},this.setDrawingBufferSize=function(J,P,C){X=J,O=P,x=C,t.width=Math.floor(J*C),t.height=Math.floor(P*C),this.setViewport(0,0,J,P)},this.getCurrentViewport=function(J){return J.copy(S)},this.getViewport=function(J){return J.copy(p)},this.setViewport=function(J,P,C,U){J.isVector4?p.set(J.x,J.y,J.z,J.w):p.set(J,P,C,U),De.viewport(S.copy(p).multiplyScalar(x).round())},this.getScissor=function(J){return J.copy(q)},this.setScissor=function(J,P,C,U){J.isVector4?q.set(J.x,J.y,J.z,J.w):q.set(J,P,C,U),De.scissor(F.copy(q).multiplyScalar(x).round())},this.getScissorTest=function(){return y},this.setScissorTest=function(J){De.setScissorTest(y=J)},this.setOpaqueSort=function(J){ae=J},this.setTransparentSort=function(J){ee=J},this.getClearColor=function(J){return J.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(J=!0,P=!0,C=!0){let U=0;if(J){let V=!1;if(L!==null){let oe=L.texture.format;V=oe===Vs||oe===Ps||oe===As}if(V){let oe=L.texture.type,Re=oe===gi||oe===hl||oe===Qn||oe===Fn||oe===_s||oe===bs,je=Ee.getClearColor(),pe=Ee.getClearAlpha(),Qe=je.r,Ae=je.g,ke=je.b;Re?(H[0]=Qe,H[1]=Ae,H[2]=ke,H[3]=pe,M.clearBufferuiv(M.COLOR,0,H)):(Z[0]=Qe,Z[1]=Ae,Z[2]=ke,Z[3]=pe,M.clearBufferiv(M.COLOR,0,Z))}else U|=M.COLOR_BUFFER_BIT}P&&(U|=M.DEPTH_BUFFER_BIT),C&&(U|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ee.dispose(),le.dispose(),we.dispose(),Je.dispose(),kt.dispose(),Dt.dispose(),T.dispose(),Ze.dispose(),xe.dispose(),ne.dispose(),de.dispose(),de.removeEventListener("sessionstart",Si),de.removeEventListener("sessionend",No),pl.stop()};function ue(J){J.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let J=Ht.autoReset,P=Ne.enabled,C=Ne.autoUpdate,U=Ne.needsUpdate,V=Ne.type;b(),Ht.autoReset=J,Ne.enabled=P,Ne.autoUpdate=C,Ne.needsUpdate=U,Ne.type=V}function me(J){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",J.statusMessage)}function se(J){let P=J.target;P.removeEventListener("dispose",se),ge(P)}function ge(J){Ve(J),Je.remove(J)}function Ve(J){let P=Je.get(J).programs;P!==void 0&&(P.forEach(function(C){ne.releaseProgram(C)}),J.isShaderMaterial&&ne.releaseShaderCache(J))}this.renderBufferDirect=function(J,P,C,U,V,oe){P===null&&(P=ie);let Re=V.isMesh&&V.matrixWorld.determinant()<0,je=vd(J,P,C,U,V);De.setMaterial(U,Re);let pe=C.index,Qe=1;if(U.wireframe===!0){if(pe=j.getWireframeAttribute(C),pe===void 0)return;Qe=2}let Ae=C.drawRange,ke=C.attributes.position,Oe=Ae.start*Qe,nt=(Ae.start+Ae.count)*Qe;oe!==null&&(Oe=Math.max(Oe,oe.start*Qe),nt=Math.min(nt,(oe.start+oe.count)*Qe)),pe!==null?(Oe=Math.max(Oe,0),nt=Math.min(nt,pe.count)):ke!=null&&(Oe=Math.max(Oe,0),nt=Math.min(nt,ke.count));let pt=nt-Oe;if(pt<0||pt===1/0)return;Ze.setup(V,U,je,C,pe);let ut,ct=he;if(pe!==null&&(ut=w.get(pe),ct=ye,ct.setIndex(ut)),V.isMesh)U.wireframe===!0?(De.setLineWidth(U.wireframeLinewidth*Me()),ct.setMode(M.LINES)):ct.setMode(M.TRIANGLES);else if(V.isLine){let Le=U.linewidth;Le===void 0&&(Le=1),De.setLineWidth(Le*Me()),V.isLineSegments?ct.setMode(M.LINES):V.isLineLoop?ct.setMode(M.LINE_LOOP):ct.setMode(M.LINE_STRIP)}else V.isPoints?ct.setMode(M.POINTS):V.isSprite&&ct.setMode(M.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)In("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))ct.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Le=V._multiDrawStarts,Rt=V._multiDrawCounts,et=V._multiDrawCount,ii=pe?w.get(pe).bytesPerElement:1,Ol=Je.get(U).currentProgram.getUniforms();for(let li=0;li<et;li++)Ol.setValue(M,"_gl_DrawID",li),ct.render(Le[li]/ii,Rt[li])}else if(V.isInstancedMesh)ct.renderInstances(Oe,pt,V.count);else if(C.isInstancedBufferGeometry){let Le=C._maxInstanceCount!==void 0?C._maxInstanceCount:1/0,Rt=Math.min(C.instanceCount,Le);ct.renderInstances(Oe,pt,Rt)}else ct.render(Oe,pt)};function ot(J,P,C){J.transparent===!0&&J.side===dt&&J.forceSinglePass===!1?(J.side=Ft,J.needsUpdate=!0,Br(J,P,C),J.side=Yi,J.needsUpdate=!0,Br(J,P,C),J.side=dt):Br(J,P,C)}this.compile=function(J,P,C=null){C===null&&(C=J),u=we.get(C),u.init(P),h.push(u),C.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),J!==C&&J.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();let U=new Set;return J.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let oe=V.material;if(oe)if(Array.isArray(oe))for(let Re=0;Re<oe.length;Re++){let je=oe[Re];ot(je,C,V),U.add(je)}else ot(oe,C,V),U.add(oe)}),u=h.pop(),U},this.compileAsync=function(J,P,C=null){let U=this.compile(J,P,C);return new Promise(V=>{function oe(){if(U.forEach(function(Re){Je.get(Re).currentProgram.isReady()&&U.delete(Re)}),U.size===0){V(J);return}setTimeout(oe,10)}Fe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let tt=null;function yi(J){tt&&tt(J)}function Si(){pl.stop()}function No(){pl.start()}let pl=new q6;pl.setAnimationLoop(yi),typeof self<"u"&&pl.setContext(self),this.setAnimationLoop=function(J){tt=J,de.setAnimationLoop(J),J===null?pl.stop():pl.start()},de.addEventListener("sessionstart",Si),de.addEventListener("sessionend",No),this.render=function(J,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(P),P=de.getCamera()),J.isScene===!0&&J.onBeforeRender(R,J,P,L),u=we.get(J,h.length),u.init(P),h.push(u),Q.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Y.setFromProjectionMatrix(Q,Ii,P.reversedDepth),k=this.localClippingEnabled,W=fe.init(this.clippingPlanes,k),B=le.get(J,D.length),B.init(),D.push(B),de.enabled===!0&&de.isPresenting===!0){let oe=R.xr.getDepthSensingMesh();oe!==null&&Lc(oe,P,-1/0,R.sortObjects)}Lc(J,P,0,R.sortObjects),B.finish(),R.sortObjects===!0&&B.sort(ae,ee),Ie=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Ie&&Ee.addToRenderList(B,J),this.info.render.frame++,W===!0&&fe.beginShadows();let C=u.state.shadowsArray;Ne.render(C,J,P),W===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let U=B.opaque,V=B.transmissive;if(u.setupLights(),P.isArrayCamera){let oe=P.cameras;if(V.length>0)for(let Re=0,je=oe.length;Re<je;Re++){let pe=oe[Re];So(U,V,J,pe)}Ie&&Ee.render(J);for(let Re=0,je=oe.length;Re<je;Re++){let pe=oe[Re];Eo(B,J,pe,pe.viewport)}}else V.length>0&&So(U,V,J,P),Ie&&Ee.render(J),Eo(B,J,P);L!==null&&g===0&&(Te.updateMultisampleRenderTarget(L),Te.updateRenderTargetMipmap(L)),J.isScene===!0&&J.onAfterRender(R,J,P),Ze.resetDefaultState(),I=-1,v=null,h.pop(),h.length>0?(u=h[h.length-1],W===!0&&fe.setGlobalState(R.clippingPlanes,u.state.camera)):u=null,D.pop(),D.length>0?B=D[D.length-1]:B=null};function Lc(J,P,C,U){if(J.visible===!1)return;if(J.layers.test(P.layers)){if(J.isGroup)C=J.renderOrder;else if(J.isLOD)J.autoUpdate===!0&&J.update(P);else if(J.isLight)u.pushLight(J),J.castShadow&&u.pushShadow(J);else if(J.isSprite){if(!J.frustumCulled||Y.intersectsSprite(J)){U&&te.setFromMatrixPosition(J.matrixWorld).applyMatrix4(Q);let Re=T.update(J),je=J.material;je.visible&&B.push(J,Re,je,C,te.z,null)}}else if((J.isMesh||J.isLine||J.isPoints)&&(!J.frustumCulled||Y.intersectsObject(J))){let Re=T.update(J),je=J.material;if(U&&(J.boundingSphere!==void 0?(J.boundingSphere===null&&J.computeBoundingSphere(),te.copy(J.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),te.copy(Re.boundingSphere.center)),te.applyMatrix4(J.matrixWorld).applyMatrix4(Q)),Array.isArray(je)){let pe=Re.groups;for(let Qe=0,Ae=pe.length;Qe<Ae;Qe++){let ke=pe[Qe],Oe=je[ke.materialIndex];Oe&&Oe.visible&&B.push(J,Re,Oe,C,te.z,ke)}}else je.visible&&B.push(J,Re,je,C,te.z,null)}}let oe=J.children;for(let Re=0,je=oe.length;Re<je;Re++)Lc(oe[Re],P,C,U)}function Eo(J,P,C,U){let V=J.opaque,oe=J.transmissive,Re=J.transparent;u.setupLightsView(C),W===!0&&fe.setGlobalState(R.clippingPlanes,C),U&&De.viewport(S.copy(U)),V.length>0&&ur(V,P,C),oe.length>0&&ur(oe,P,C),Re.length>0&&ur(Re,P,C),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function So(J,P,C,U){if((C.isScene===!0?C.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[U.id]===void 0&&(u.state.transmissionRenderTarget[U.id]=new Xt(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Li:gi,minFilter:Rl,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));let oe=u.state.transmissionRenderTarget[U.id],Re=U.viewport||S;oe.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let je=R.getRenderTarget(),pe=R.getActiveCubeFace(),Qe=R.getActiveMipmapLevel();R.setRenderTarget(oe),R.getClearColor(A),z=R.getClearAlpha(),z<1&&R.setClearColor(16777215,.5),R.clear(),Ie&&Ee.render(C);let Ae=R.toneMapping;R.toneMapping=el;let ke=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),u.setupLightsView(U),W===!0&&fe.setGlobalState(R.clippingPlanes,U),ur(J,C,U),Te.updateMultisampleRenderTarget(oe),Te.updateRenderTargetMipmap(oe),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let nt=0,pt=P.length;nt<pt;nt++){let ut=P[nt],ct=ut.object,Le=ut.geometry,Rt=ut.material,et=ut.group;if(Rt.side===dt&&ct.layers.test(U.layers)){let ii=Rt.side;Rt.side=Ft,Rt.needsUpdate=!0,wo(ct,C,U,Le,Rt,et),Rt.side=ii,Rt.needsUpdate=!0,Oe=!0}}Oe===!0&&(Te.updateMultisampleRenderTarget(oe),Te.updateRenderTargetMipmap(oe))}R.setRenderTarget(je,pe,Qe),R.setClearColor(A,z),ke!==void 0&&(U.viewport=ke),R.toneMapping=Ae}function ur(J,P,C){let U=P.isScene===!0?P.overrideMaterial:null;for(let V=0,oe=J.length;V<oe;V++){let Re=J[V],je=Re.object,pe=Re.geometry,Qe=Re.group,Ae=Re.material;Ae.allowOverride===!0&&U!==null&&(Ae=U),je.layers.test(C.layers)&&wo(je,P,C,pe,Ae,Qe)}}function wo(J,P,C,U,V,oe){J.onBeforeRender(R,P,C,U,V,oe),J.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,J.matrixWorld),J.normalMatrix.getNormalMatrix(J.modelViewMatrix),V.onBeforeRender(R,P,C,U,J,oe),V.transparent===!0&&V.side===dt&&V.forceSinglePass===!1?(V.side=Ft,V.needsUpdate=!0,R.renderBufferDirect(C,P,U,V,J,oe),V.side=Yi,V.needsUpdate=!0,R.renderBufferDirect(C,P,U,V,J,oe),V.side=dt):R.renderBufferDirect(C,P,U,V,J,oe),J.onAfterRender(R,P,C,U,V,oe)}function Br(J,P,C){P.isScene!==!0&&(P=ie);let U=Je.get(J),V=u.state.lights,oe=u.state.shadowsArray,Re=V.state.version,je=ne.getParameters(J,V.state,oe,P,C),pe=ne.getProgramCacheKey(je),Qe=U.programs;U.environment=J.isMeshStandardMaterial?P.environment:null,U.fog=P.fog,U.envMap=(J.isMeshStandardMaterial?Dt:kt).get(J.envMap||U.environment),U.envMapRotation=U.environment!==null&&J.envMap===null?P.environmentRotation:J.envMapRotation,Qe===void 0&&(J.addEventListener("dispose",se),Qe=new Map,U.programs=Qe);let Ae=Qe.get(pe);if(Ae!==void 0){if(U.currentProgram===Ae&&U.lightsStateVersion===Re)return ko(J,je),Ae}else je.uniforms=ne.getUniforms(J),J.onBeforeCompile(je,R),Ae=ne.acquireProgram(je,pe),Qe.set(pe,Ae),U.uniforms=je.uniforms;let ke=U.uniforms;return(!J.isShaderMaterial&&!J.isRawShaderMaterial||J.clipping===!0)&&(ke.clippingPlanes=fe.uniform),ko(J,je),U.needsLights=gd(J),U.lightsStateVersion=Re,U.needsLights&&(ke.ambientLightColor.value=V.state.ambient,ke.lightProbe.value=V.state.probe,ke.directionalLights.value=V.state.directional,ke.directionalLightShadows.value=V.state.directionalShadow,ke.spotLights.value=V.state.spot,ke.spotLightShadows.value=V.state.spotShadow,ke.rectAreaLights.value=V.state.rectArea,ke.ltc_1.value=V.state.rectAreaLTC1,ke.ltc_2.value=V.state.rectAreaLTC2,ke.pointLights.value=V.state.point,ke.pointLightShadows.value=V.state.pointShadow,ke.hemisphereLights.value=V.state.hemi,ke.directionalShadowMap.value=V.state.directionalShadowMap,ke.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ke.spotShadowMap.value=V.state.spotShadowMap,ke.spotLightMatrix.value=V.state.spotLightMatrix,ke.spotLightMap.value=V.state.spotLightMap,ke.pointShadowMap.value=V.state.pointShadowMap,ke.pointShadowMatrix.value=V.state.pointShadowMatrix),U.currentProgram=Ae,U.uniformsList=null,Ae}function Mo(J){if(J.uniformsList===null){let P=J.currentProgram.getUniforms();J.uniformsList=An.seqWithValue(P.seq,J.uniforms)}return J.uniformsList}function ko(J,P){let C=Je.get(J);C.outputColorSpace=P.outputColorSpace,C.batching=P.batching,C.batchingColor=P.batchingColor,C.instancing=P.instancing,C.instancingColor=P.instancingColor,C.instancingMorph=P.instancingMorph,C.skinning=P.skinning,C.morphTargets=P.morphTargets,C.morphNormals=P.morphNormals,C.morphColors=P.morphColors,C.morphTargetsCount=P.morphTargetsCount,C.numClippingPlanes=P.numClippingPlanes,C.numIntersection=P.numClipIntersection,C.vertexAlphas=P.vertexAlphas,C.vertexTangents=P.vertexTangents,C.toneMapping=P.toneMapping}function vd(J,P,C,U,V){P.isScene!==!0&&(P=ie),Te.resetTextureUnits();let oe=P.fog,Re=U.isMeshStandardMaterial?P.environment:null,je=L===null?R.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Kl,pe=(U.isMeshStandardMaterial?Dt:kt).get(U.envMap||Re),Qe=U.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,Ae=!!C.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),ke=!!C.morphAttributes.position,Oe=!!C.morphAttributes.normal,nt=!!C.morphAttributes.color,pt=el;U.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(pt=R.toneMapping);let ut=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ct=ut!==void 0?ut.length:0,Le=Je.get(U),Rt=u.state.lights;if(W===!0&&(k===!0||J!==v)){let zt=J===v&&U.id===I;fe.setState(U,J,zt)}let et=!1;U.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Rt.state.version||Le.outputColorSpace!==je||V.isBatchedMesh&&Le.batching===!1||!V.isBatchedMesh&&Le.batching===!0||V.isBatchedMesh&&Le.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Le.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Le.instancing===!1||!V.isInstancedMesh&&Le.instancing===!0||V.isSkinnedMesh&&Le.skinning===!1||!V.isSkinnedMesh&&Le.skinning===!0||V.isInstancedMesh&&Le.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Le.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Le.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Le.instancingMorph===!1&&V.morphTexture!==null||Le.envMap!==pe||U.fog===!0&&Le.fog!==oe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==fe.numPlanes||Le.numIntersection!==fe.numIntersection)||Le.vertexAlphas!==Qe||Le.vertexTangents!==Ae||Le.morphTargets!==ke||Le.morphNormals!==Oe||Le.morphColors!==nt||Le.toneMapping!==pt||Le.morphTargetsCount!==ct)&&(et=!0):(et=!0,Le.__version=U.version);let ii=Le.currentProgram;et===!0&&(ii=Br(U,P,V));let Ol=!1,li=!1,Gn=!1,ht=ii.getUniforms(),mi=Le.uniforms;if(De.useProgram(ii.program)&&(Ol=!0,li=!0,Gn=!0),U.id!==I&&(I=U.id,li=!0),Ol||v!==J){De.buffers.depth.getReversed()&&J.reversedDepth!==!0&&(J._reversedDepth=!0,J.updateProjectionMatrix()),ht.setValue(M,"projectionMatrix",J.projectionMatrix),ht.setValue(M,"viewMatrix",J.matrixWorldInverse);let Ot=ht.map.cameraPosition;Ot!==void 0&&Ot.setValue(M,G.setFromMatrixPosition(J.matrixWorld)),be.logarithmicDepthBuffer&&ht.setValue(M,"logDepthBufFC",2/(Math.log(J.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&ht.setValue(M,"isOrthographic",J.isOrthographicCamera===!0),v!==J&&(v=J,li=!0,Gn=!0)}if(V.isSkinnedMesh){ht.setOptional(M,V,"bindMatrix"),ht.setOptional(M,V,"bindMatrixInverse");let zt=V.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),ht.setValue(M,"boneTexture",zt.boneTexture,Te))}V.isBatchedMesh&&(ht.setOptional(M,V,"batchingTexture"),ht.setValue(M,"batchingTexture",V._matricesTexture,Te),ht.setOptional(M,V,"batchingIdTexture"),ht.setValue(M,"batchingIdTexture",V._indirectTexture,Te),ht.setOptional(M,V,"batchingColorTexture"),V._colorsTexture!==null&&ht.setValue(M,"batchingColorTexture",V._colorsTexture,Te));let oi=C.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&$e.update(V,C,ii),(li||Le.receiveShadow!==V.receiveShadow)&&(Le.receiveShadow=V.receiveShadow,ht.setValue(M,"receiveShadow",V.receiveShadow)),U.isMeshGouraudMaterial&&U.envMap!==null&&(mi.envMap.value=pe,mi.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),U.isMeshStandardMaterial&&U.envMap===null&&P.environment!==null&&(mi.envMapIntensity.value=P.environmentIntensity),li&&(ht.setValue(M,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&jd(mi,Gn),oe&&U.fog===!0&&ce.refreshFogUniforms(mi,oe),ce.refreshMaterialUniforms(mi,U,x,O,u.state.transmissionRenderTarget[J.id]),An.upload(M,Mo(Le),mi,Te)),U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(An.upload(M,Mo(Le),mi,Te),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&ht.setValue(M,"center",V.center),ht.setValue(M,"modelViewMatrix",V.modelViewMatrix),ht.setValue(M,"normalMatrix",V.normalMatrix),ht.setValue(M,"modelMatrix",V.matrixWorld),U.isShaderMaterial||U.isRawShaderMaterial){let zt=U.uniformsGroups;for(let Ot=0,qc=zt.length;Ot<qc;Ot++){let vl=zt[Ot];xe.update(vl,ii),xe.bind(vl,ii)}}return ii}function jd(J,P){J.ambientLightColor.needsUpdate=P,J.lightProbe.needsUpdate=P,J.directionalLights.needsUpdate=P,J.directionalLightShadows.needsUpdate=P,J.pointLights.needsUpdate=P,J.pointLightShadows.needsUpdate=P,J.spotLights.needsUpdate=P,J.spotLightShadows.needsUpdate=P,J.rectAreaLights.needsUpdate=P,J.hemisphereLights.needsUpdate=P}function gd(J){return J.isMeshLambertMaterial||J.isMeshToonMaterial||J.isMeshPhongMaterial||J.isMeshStandardMaterial||J.isShadowMaterial||J.isShaderMaterial&&J.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return g},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(J,P,C){let U=Je.get(J);U.__autoAllocateDepthBuffer=J.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Je.get(J.texture).__webglTexture=P,Je.get(J.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:C,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(J,P){let C=Je.get(J);C.__webglFramebuffer=P,C.__useDefaultFramebuffer=P===void 0};let Dd=M.createFramebuffer();this.setRenderTarget=function(J,P=0,C=0){L=J,E=P,g=C;let U=!0,V=null,oe=!1,Re=!1;if(J){let pe=Je.get(J);if(pe.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(M.FRAMEBUFFER,null),U=!1;else if(pe.__webglFramebuffer===void 0)Te.setupRenderTarget(J);else if(pe.__hasExternalTextures)Te.rebindTextures(J,Je.get(J.texture).__webglTexture,Je.get(J.depthTexture).__webglTexture);else if(J.depthBuffer){let ke=J.depthTexture;if(pe.__boundDepthTexture!==ke){if(ke!==null&&Je.has(ke)&&(J.width!==ke.image.width||J.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(J)}}let Qe=J.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Re=!0);let Ae=Je.get(J).__webglFramebuffer;J.isWebGLCubeRenderTarget?(Array.isArray(Ae[P])?V=Ae[P][C]:V=Ae[P],oe=!0):J.samples>0&&Te.useMultisampledRTT(J)===!1?V=Je.get(J).__webglMultisampledFramebuffer:Array.isArray(Ae)?V=Ae[C]:V=Ae,S.copy(J.viewport),F.copy(J.scissor),_=J.scissorTest}else S.copy(p).multiplyScalar(x).floor(),F.copy(q).multiplyScalar(x).floor(),_=y;if(C!==0&&(V=Dd),De.bindFramebuffer(M.FRAMEBUFFER,V)&&U&&De.drawBuffers(J,V),De.viewport(S),De.scissor(F),De.setScissorTest(_),oe){let pe=Je.get(J.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+P,pe.__webglTexture,C)}else if(Re){let pe=P;for(let Qe=0;Qe<J.textures.length;Qe++){let Ae=Je.get(J.textures[Qe]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Qe,Ae.__webglTexture,C,pe)}}else if(J!==null&&C!==0){let pe=Je.get(J.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,pe.__webglTexture,C)}I=-1},this.readRenderTargetPixels=function(J,P,C,U,V,oe,Re,je=0){if(!(J&&J.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Je.get(J).__webglFramebuffer;if(J.isWebGLCubeRenderTarget&&Re!==void 0&&(pe=pe[Re]),pe){De.bindFramebuffer(M.FRAMEBUFFER,pe);try{let Qe=J.textures[je],Ae=Qe.format,ke=Qe.type;if(!be.textureFormatReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=J.width-U&&C>=0&&C<=J.height-V&&(J.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+je),M.readPixels(P,C,U,V,Se.convert(Ae),Se.convert(ke),oe))}finally{let Qe=L!==null?Je.get(L).__webglFramebuffer:null;De.bindFramebuffer(M.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(J,P,C,U,V,oe,Re,je=0){if(!(J&&J.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Je.get(J).__webglFramebuffer;if(J.isWebGLCubeRenderTarget&&Re!==void 0&&(pe=pe[Re]),pe)if(P>=0&&P<=J.width-U&&C>=0&&C<=J.height-V){De.bindFramebuffer(M.FRAMEBUFFER,pe);let Qe=J.textures[je],Ae=Qe.format,ke=Qe.type;if(!be.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,Oe),M.bufferData(M.PIXEL_PACK_BUFFER,oe.byteLength,M.STREAM_READ),J.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+je),M.readPixels(P,C,U,V,Se.convert(Ae),Se.convert(ke),0);let nt=L!==null?Je.get(L).__webglFramebuffer:null;De.bindFramebuffer(M.FRAMEBUFFER,nt);let pt=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await l6(M,pt,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Oe),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,oe),M.deleteBuffer(Oe),M.deleteSync(pt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(J,P=null,C=0){let U=Math.pow(2,-C),V=Math.floor(J.image.width*U),oe=Math.floor(J.image.height*U),Re=P!==null?P.x:0,je=P!==null?P.y:0;Te.setTexture2D(J,0),M.copyTexSubImage2D(M.TEXTURE_2D,C,0,0,Re,je,V,oe),De.unbindTexture()};let Jd=M.createFramebuffer(),Nd=M.createFramebuffer();this.copyTextureToTexture=function(J,P,C=null,U=null,V=0,oe=null){oe===null&&(V!==0?(In("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=V,V=0):oe=0);let Re,je,pe,Qe,Ae,ke,Oe,nt,pt,ut=J.isCompressedTexture?J.mipmaps[oe]:J.image;if(C!==null)Re=C.max.x-C.min.x,je=C.max.y-C.min.y,pe=C.isBox3?C.max.z-C.min.z:1,Qe=C.min.x,Ae=C.min.y,ke=C.isBox3?C.min.z:0;else{let oi=Math.pow(2,-V);Re=Math.floor(ut.width*oi),je=Math.floor(ut.height*oi),J.isDataArrayTexture?pe=ut.depth:J.isData3DTexture?pe=Math.floor(ut.depth*oi):pe=1,Qe=0,Ae=0,ke=0}U!==null?(Oe=U.x,nt=U.y,pt=U.z):(Oe=0,nt=0,pt=0);let ct=Se.convert(P.format),Le=Se.convert(P.type),Rt;P.isData3DTexture?(Te.setTexture3D(P,0),Rt=M.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Te.setTexture2DArray(P,0),Rt=M.TEXTURE_2D_ARRAY):(Te.setTexture2D(P,0),Rt=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,P.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,P.unpackAlignment);let et=M.getParameter(M.UNPACK_ROW_LENGTH),ii=M.getParameter(M.UNPACK_IMAGE_HEIGHT),Ol=M.getParameter(M.UNPACK_SKIP_PIXELS),li=M.getParameter(M.UNPACK_SKIP_ROWS),Gn=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,ut.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,ut.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Qe),M.pixelStorei(M.UNPACK_SKIP_ROWS,Ae),M.pixelStorei(M.UNPACK_SKIP_IMAGES,ke);let ht=J.isDataArrayTexture||J.isData3DTexture,mi=P.isDataArrayTexture||P.isData3DTexture;if(J.isDepthTexture){let oi=Je.get(J),zt=Je.get(P),Ot=Je.get(oi.__renderTarget),qc=Je.get(zt.__renderTarget);De.bindFramebuffer(M.READ_FRAMEBUFFER,Ot.__webglFramebuffer),De.bindFramebuffer(M.DRAW_FRAMEBUFFER,qc.__webglFramebuffer);for(let vl=0;vl<pe;vl++)ht&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Je.get(J).__webglTexture,V,ke+vl),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Je.get(P).__webglTexture,oe,pt+vl)),M.blitFramebuffer(Qe,Ae,Re,je,Oe,nt,Re,je,M.DEPTH_BUFFER_BIT,M.NEAREST);De.bindFramebuffer(M.READ_FRAMEBUFFER,null),De.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(V!==0||J.isRenderTargetTexture||Je.has(J)){let oi=Je.get(J),zt=Je.get(P);De.bindFramebuffer(M.READ_FRAMEBUFFER,Jd),De.bindFramebuffer(M.DRAW_FRAMEBUFFER,Nd);for(let Ot=0;Ot<pe;Ot++)ht?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,oi.__webglTexture,V,ke+Ot):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,oi.__webglTexture,V),mi?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,zt.__webglTexture,oe,pt+Ot):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,zt.__webglTexture,oe),V!==0?M.blitFramebuffer(Qe,Ae,Re,je,Oe,nt,Re,je,M.COLOR_BUFFER_BIT,M.NEAREST):mi?M.copyTexSubImage3D(Rt,oe,Oe,nt,pt+Ot,Qe,Ae,Re,je):M.copyTexSubImage2D(Rt,oe,Oe,nt,Qe,Ae,Re,je);De.bindFramebuffer(M.READ_FRAMEBUFFER,null),De.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else mi?J.isDataTexture||J.isData3DTexture?M.texSubImage3D(Rt,oe,Oe,nt,pt,Re,je,pe,ct,Le,ut.data):P.isCompressedArrayTexture?M.compressedTexSubImage3D(Rt,oe,Oe,nt,pt,Re,je,pe,ct,ut.data):M.texSubImage3D(Rt,oe,Oe,nt,pt,Re,je,pe,ct,Le,ut):J.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,oe,Oe,nt,Re,je,ct,Le,ut.data):J.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,oe,Oe,nt,ut.width,ut.height,ct,ut.data):M.texSubImage2D(M.TEXTURE_2D,oe,Oe,nt,Re,je,ct,Le,ut);M.pixelStorei(M.UNPACK_ROW_LENGTH,et),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,ii),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Ol),M.pixelStorei(M.UNPACK_SKIP_ROWS,li),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Gn),oe===0&&P.generateMipmaps&&M.generateMipmap(Rt),De.unbindTexture()},this.initRenderTarget=function(J){Je.get(J).__webglFramebuffer===void 0&&Te.setupRenderTarget(J)},this.initTexture=function(J){J.isCubeTexture?Te.setTextureCube(J,0):J.isData3DTexture?Te.setTexture3D(J,0):J.isDataArrayTexture||J.isCompressedArrayTexture?Te.setTexture2DArray(J,0):Te.setTexture2D(J,0),De.unbindTexture()},this.resetState=function(){E=0,g=0,L=null,De.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ce._getUnpackColorSpace()}};function yt(l,e,t,i=!1){let n=document.createElement("canvas");n.width=l,n.height=e,t(n.getContext("2d"),l,e);let a=new Na(n);return a.colorSpace=Qt,i&&(a.wrapS=a.wrapT=Gi),a.anisotropy=4,a}var gc=["#ff143e","#00beff","#ff5822","#ff194b","#7e57ff","#07b8e8","#f53282","#ff2831","#ff781b","#00bcac","#2173ff","#ffb84c"];function b6(l){let e=Ct(45),t=l?["COSTA","MOTEL","OASIS","MARINA","ZONA","SOL","PLAZA","HOTEL","MERCADO","CINEMA","24H","TURBO","VISTA","AZUL","CARS","PALMA"]:["電脳街","深夜食堂","楽園","音楽館","星河","カラオケ","極速","居酒屋","珈琲","東光銀行","大都会","天際線","中華料理","空中庭園","花火","湾岸通"],i=l?["SUNSET GARAGE","COSTA SOL","EL MAR","MARINA","CASA DEL SOL","CORSA","MIRAGE","BAR PLAZA","CAFE 86","AZUL","SUPER OCTANE","VILLA PALMA","TORO","OCEAN CLUB","PIZZA","DOS CARAS"]:["光速電機","NIGHT / SHIFT","一番拉麺","SHINSEI","東京レコード","K  MOTORS","星野百貨","麺屋 玄","RUSH 24","居酒屋　夜風","SPEED LAB","北辰証券","太陽光学","AKARI","焼肉　銀座","NEON CLUB"];return yt(4096,2048,n=>{let a=(r,s,m,c,o)=>{n.fillStyle=r,n.fillRect(s,m,c,o)};for(let r=0;r<32;r++){n.save(),n.translate(r%8*512,Math.floor(r/8)*512),n.beginPath(),n.rect(0,0,512,512),n.clip();let s=gc[r%12],m=r%5===2?s:"#fff8eb",c=r%5===2?"#eef9ff":s,o=r%4===1||r%4===0;if(a(o?"#070d19":c,0,0,512,512),n.lineWidth=r%2?5:12,n.strokeStyle=o?s:m,r%3!==2&&n.strokeRect(17,13,478,486),n.textAlign="center",n.textBaseline="middle",n.fillStyle=o?s:m,r<16){let $=t[r],d=430/$.length;for(let f=0;f<$.length;f++)n.save(),n.translate(256,51+d*(f+.5)),n.scale(345/d,1),n.font="900 "+d*.84+"px Microsoft YaHei, sans-serif",n.shadowColor=s,n.shadowBlur=13,n.fillText($[f],0,0),n.restore();a(m,170,32,172,5),a(m,170,483,172,4)}else{let $=i[r-16];n.save(),n.translate(256,236),n.font="900 110px Microsoft YaHei, sans-serif",n.scale(423/n.measureText($).width,2.2),n.fillText($,0,0),n.restore(),a(o?s:m,43,365,426,6),n.save(),n.scale(1,2.3),n.font="bold 23px Arial",n.fillText(["OPEN    24  /  7","EST.   1 9 8 8","◆    ◆    ◆","R A C I N G"][r%4],256,189),n.restore()}for(let $=0;$<512;$+=4)a("#03132517",0,$,512,1);n.restore()}})}function A6(l){return yt(2048,1024,e=>{e.textAlign="center",e.textBaseline="middle";for(let t=0;t<8;t++){if(e.save(),e.translate(1024*(t%2),Math.floor(t/2)*256),e.fillStyle=["#0a101d","#0a101d","#07101a","#0d3743","#f3402d","#11223d","#07101a","#07101a"][t],e.fillRect(0,0,1024,256),e.fillStyle=t===1?"#ff2639":t===5?"#73dfff":"white",e.font="italic 900 178px Arial",t<2){e.fillText("REDLINE",572,132,780);for(let i=0;i<3;i++){e.fillStyle="#ff1531",e.beginPath();let n=28+i*41;e.moveTo(n,194),e.lineTo(n+30,194),e.lineTo(n+88,66),e.lineTo(n+58,66),e.fill()}}else if(t>5){e.fillStyle="#ffdb47";for(let i=0;i<5;i++){let n=8+201*i;e.save(),e.translate(n+100,128),e.scale(t===6?1:-1,1),e.beginPath(),e.moveTo(-80,-104),e.lineTo(8,-104),e.lineTo(86,0),e.lineTo(8,104),e.lineTo(-80,104),e.lineTo(-2,0),e.fill(),e.restore()}}else e.font="bold 104px Microsoft YaHei, Arial",e.fillText((l?["COSTA SOL","PUERTO","OCTANE","MARINA"]:["湾岸線   WANGAN","中央環状線   C1","TOKYO  07","星野   HOSHINO"])[t-2],512,86,898),e.font="bold 87px Arial",e.fillText("↓                 ↓                 ↓",512,192),e.lineWidth=6,e.strokeStyle="white",e.strokeRect(11,10,1002,235);e.restore()}})}function P6(l){let e=Ct(762);return yt(2048,2048,t=>{let i=(n,a,r,s,m)=>{t.fillStyle=n,t.fillRect(a,r,s,m)};for(let n=0;n<4;n++){t.save(),t.translate(n%2*1024,(n>>1)*1024),i((l?["#4e555e","#656173","#363c51","#926e68"]:["#0b1725","#112532","#0e1722","#241d29"])[n],0,0,1024,1024);for(let a=0;a<16;a++){let r=a*64,s=.1+e()*.51,m=["#cbf1ff","#f6c493","#93d9ff","#e6f3ff","#ffdda8"][Math.floor(e()*5)],c=e(),o=n===2?64:32;i(l?"#ffffff24":"#87b9d217",0,r,1024,2);for(let $=0;$<1024;$+=o){e()<.38&&(c=e());let d=c<s,f=n===3?36:51,H=d?.23+e()*.77:.018+e()*.053;t.globalAlpha=1,i("#01091e64",$,r+5,o-1,f),t.globalAlpha=H,i(m,$+2,r+6,o-4,f-2),i("#ffffff",$+3,r+8,o-6,3),i("#08162f77",$+2,r+f-9,o-4,13),d&&(e()<.56&&i("#0510249c",$+3+e()*10,r+21,o*e()*.7,32),e()<.27&&i("#031127a8",$+1,r+7,o-3,e()*42),i("#030c1f5d",$+o*.5,r+6,2,f-2)),t.globalAlpha=1,(n===1||n===3)&&i("#030b1b85",$,r,4,64)}i("#0306119f",0,r+60,1024,4)}t.restore()}},!0)}function V6(l=1024){let e=Ct(779),t=new Uint8Array(l*l*4),i=[4,8,16,32,64,128,256,512].map(r=>({n:r,g:Float32Array.from({length:r*r},e)})),n=new Float32Array(8);for(let r=0,s=0;r<l;r++)for(let m=0;m<l;m++,s+=4){for(let c=0;c<8;c++){let{g:o,n:$}=i[c],d=m*$/l,f=r*$/l,H=d|0,Z=f|0,B=(H+1)%$,u=(Z+1)%$,D=d-H,h=f-Z;D*=D*(3-2*D),h*=h*(3-2*h),n[c]=(o[Z*$+H]*(1-D)+o[Z*$+B]*D)*(1-h)+(o[u*$+H]*(1-D)+o[u*$+B]*D)*h}t[s]=(e()*.58+n[7]*.25+n[6]*.17)*255,t[s+1]=(n[7]*.19+n[6]*.3+n[5]*.24+n[4]*.13+n[3]*.14)*255,t[s+2]=(n[2]*.32+n[3]*.31+n[4]*.24+n[5]*.13)*255,t[s+3]=(n[0]*.35+n[1]*.23+n[2]*.2+n[3]*.125+n[4]*.06+n[5]*.035)*255}let a=new ga(t,l,l,ei);return a.generateMipmaps=!0,a.minFilter=Km,a.magFilter=Gt,a.wrapS=a.wrapT=Gi,a.needsUpdate=!0,a.anisotropy=4,a}function Vn(l=1,e=1,t=!0){return new Xt(l,e,{type:Li,depthBuffer:t})}var X6=`
 varying vec2 v;
 void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`,fZ=`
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
`,uZ=`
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
`,Dc=class{main=Vn();mirror=Vn();blur=[Vn(1,1,!1),Vn(1,1,!1),Vn(1,1,!1),Vn(1,1,!1)];cam=new Ci(-1,1,1,-1,0,1);constructor(){let e=t=>Object.fromEntries(t.split(" ").map(i=>[i,{value:0}]));this.d=new Zt({uniforms:e("img stepUV first"),vertexShader:X6,fragmentShader:fZ,depthTest:!1,depthWrite:!1}),this.f=new Zt({uniforms:e("img low mid hi wide clock speed hit kick wet inv"),vertexShader:X6,fragmentShader:uZ,depthTest:!1,depthWrite:!1}),this.panel=new mt(new di(2,2),this.d),this.panel.frustumCulled=!1}size(e,t,i){let n=i===2?4:0;n!==this.main.samples&&(this.main.dispose(),this.main.samples=n),this.main.setSize(e,t);let a=[.245,.42,.58][i];this.mirror.setSize(Math.floor(e*a),Math.floor(t*a)),this.blur.forEach((r,s)=>r.setSize(Math.max(1,e>>s+1),Math.max(1,t>>s+1)))}show(e,t,i,n,a,r,s,m){let c=this.main,o=this.d.uniforms;this.panel.material=this.d;for(let d of this.blur)o.first.value=c===this.main?1:0,o.img.value=c.texture,o.stepUV.value=new Be(1/c.width,1/c.height),e.setRenderTarget(d),e.render(this.panel,this.cam),c=d;this.panel.material=this.f;let $=this.f.uniforms;$.img.value=this.main.texture,["low","mid","hi","wide"].forEach((d,f)=>$[d].value=this.blur[f].texture),$.inv.value=new Be(1/this.main.width,1/this.main.height),$.clock.value=s,$.speed.value=Math.min(1,r.v/92)**2,$.kick.value=r.boosting?1:0,$.hit.value=r.hit*2.38,$.wet.value=1-m,e.setRenderTarget(null),e.setViewport(t,i,n,a),e.render(this.panel,this.cam)}};function x6(){let l=new st,e=[],t=Ct(452);for(let a=0;a<4800;a++){let r=t(),s=t(),m=t();e.push(r,s,m,0,r,s,m,1)}l.setAttribute("position",new Pe(e,4));let i=new Pa({uniforms:{clock:{value:0},speed:{value:0},wind:{value:new K}},transparent:!0,depthWrite:!1,blending:ui,vertexShader:`
   precision highp float;
   attribute vec4 position;
   uniform mat4 projectionMatrix,viewMatrix;
   uniform vec3 cameraPosition,wind;
   uniform float clock,speed;
   varying float b;
   void main(){
    vec3 d=vec3(2.3,-16.,.57);
    vec3 bounds=vec3(21.,13.,21.);
    vec3 v=(fract(position.xyz+(d*clock-cameraPosition)/bounds)-.5)*bounds;
    v+=(d+wind)*position.w*.012;
    vec3 p=v+cameraPosition;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    b=.155*(.28+position.w)*smoothstep(.01,1.,p.y)*smoothstep(.6,1.6,length(v))*(1.-smoothstep(4.,10.,length(v)));
   }`,fragmentShader:`
    precision highp float; varying float b;void main(){gl_FragColor=vec4(.57,.78,1.,b);}
   `}),n=new Da(l,i);return n.frustumCulled=!1,n.renderOrder=8,n}function T6(){let l=new st,e=[],t=Ct(232);for(let a=0;a<950;a++)e.push(t(),t(),t());l.setAttribute("position",new Pe(e,3));let i=new Zt({transparent:!0,depthWrite:!1,blending:ui,uniforms:{clock:{value:0},power:{value:0},sparks:{value:0}},vertexShader:`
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
   `}),n=new Ja(l,i);return n.frustumCulled=!1,n}function Y6(l,e=!1){let t=l[0].index!==null,i=new Set(Object.keys(l[0].attributes)),n=new Set(Object.keys(l[0].morphAttributes)),a={},r={},s=l[0].morphTargetsRelative,m=new st,c=0;for(let o=0;o<l.length;++o){let $=l[o],d=0;if(t!==($.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+o+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in $.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+o+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push($.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+o+". Make sure all geometries have the same number of attributes."),null;if(s!==$.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+o+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in $.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+o+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push($.morphAttributes[f])}if(e){let f;if(t)f=$.index.count;else if($.attributes.position!==void 0)f=$.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+o+". The geometry must have either an index or a position attribute"),null;m.addGroup(c,f,o),c+=f}}if(t){let o=0,$=[];for(let d=0;d<l.length;++d){let f=l[d].index;for(let H=0;H<f.count;++H)$.push(f.getX(H)+o);o+=l[d].attributes.position.count}m.setIndex($)}for(let o in a){let $=z6(a[o]);if(!$)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+o+" attribute."),null;m.setAttribute(o,$)}for(let o in r){let $=r[o][0].length;if($===0)break;m.morphAttributes=m.morphAttributes||{},m.morphAttributes[o]=[];for(let d=0;d<$;++d){let f=[];for(let Z=0;Z<r[o].length;++Z)f.push(r[o][Z][d]);let H=z6(f);if(!H)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+o+" morphAttribute."),null;m.morphAttributes[o].push(H)}}return m}function z6(l){let e,t,i,n=-1,a=0;for(let c=0;c<l.length;++c){let o=l[c];if(e===void 0&&(e=o.array.constructor),e!==o.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=o.itemSize),t!==o.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=o.normalized),i!==o.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=o.gpuType),n!==o.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=o.count*t}let r=new e(a),s=new Pt(r,t,i),m=0;for(let c=0;c<l.length;++c){let o=l[c];if(o.isInterleavedBufferAttribute){let $=m/t;for(let d=0,f=o.count;d<f;d++)for(let H=0;H<t;H++){let Z=o.getComponent(d,H);s.setComponent(d+$,H,Z)}}else r.set(o.array,m);m+=o.count*t}return n!==void 0&&(s.gpuType=n),s}var ti=(l,e,t)=>({x:l,y:e,z:t});function re(l,e,t=0,i=0){let{c:n=1,sn:a=0}=l;return{x:l.x+e*n+i*a,y:l.y+t,z:l.z-e*a+i*n,c:n,sn:a}}function Tl(l,e=0){let t=l.c??1,i=l.sn??0,n=Math.cos(e),a=Math.sin(e);return{...l,c:t*n-i*a,sn:t*a+i*n}}var Jc=new Ke,qe=(l,e=1)=>Array.isArray(l)?l.map(t=>t*e):(Jc.set(l),[Jc.r*e,Jc.g*e,Jc.b*e]),ci=class{pos=[];color=[];uv=[];indices=[];quad(e,t,i,n,a,r=-1,s=1,m=1,c=0,o=0){let $=this.pos,d=$.length/3,f=this.color;$.push(e.x,e.y,e.z,t.x,t.y,t.z,i.x,i.y,i.z,n.x,n.y,n.z);let[H,Z,B]=Array.isArray(a)?a:qe(a);for(let u=0;u<4;u++)f.push(H,Z,B);this.uv.push(c,o,r,s,o,r,s,m,r,c,m,r),this.indices.push(d,d+1,d+2,d+2,d+3,d)}box(e,t,i,n,a,r=-1,s=!0){let m=re(e,-t/2,-i/2,n/2),c=re(m,t),o=re(c,0,i),$=re(m,0,i),d=re(m,0,0,-n),f=re(c,0,0,-n),H=re(o,0,0,-n),Z=re($,0,0,-n),B=qe(a),u=s?qe(B,.62):B,D=s?qe(B,1.35):B,h=r>=40?t/42:1,R=r>=40?i/46:1;this.quad(m,c,o,$,B,r,h,R),this.quad(f,d,Z,H,B,r,h,R),this.quad(d,m,$,Z,u,r,r>=40?n/42:1,R),this.quad(c,f,H,o,u,r,r>=40?n/42:1,R),this.quad($,o,H,Z,r<0?D:[.05,.07,.09]),this.quad(d,f,c,m,r<0?u:[.01,.02,.04])}beam(e,t,i,n,a=5,r=i){let s=new K(t.x-e.x,t.y-e.y,t.z-e.z).normalize(),m=new K(0,1,0);Math.abs(s.y)>.98&&m.set(1,0,0);let c=s.clone().cross(m).normalize();m.crossVectors(s,c);let o,$;for(let d=0;d<=a;d++){let f=Math.PI*2*d/a,H=Math.sin(f),Z=Math.cos(f),B=c.x*Z+m.x*H,u=c.y*Z+m.y*H,D=c.z*Z+m.z*H,h=ti(e.x+B*i,e.y+u*i,e.z+D*i),R=ti(t.x+B*r,t.y+u*r,t.z+D*r);d&&this.quad(o,h,R,$,qe(n,.83+u*.27+B*.13)),o=h,$=R}}face(e,t,i,n,a=-1){this.quad(re(e,-t/2,-i/2),re(e,t/2,-i/2),re(e,t/2,i/2),re(e,-t/2,i/2),n,a)}flare(e,t,i,n=i){let a=this.pos.length/3;for(let r=0;r<4;r++)this.pos.push(e.x,e.y,e.z),this.color.push(...t),this.uv.push(r==1||r==2?i:-i,r<2?-n:n,0);this.indices.push(a,a+1,a+2,a+2,a+3,a)}mesh(e){let t=new st;t.setAttribute("position",new Pe(this.pos,3)),t.setAttribute("tint",new Pe(this.color,3)),t.setAttribute("param",new Pe(this.uv,3)),t.setIndex(this.indices),t.computeBoundingSphere();let i=new mt(t,e);return i.matrixAutoUpdate=!1,i}};function G6(l,e,t,i,n,a,[r,s],m){let c={fogCol:{value:n},bill:{value:e},banner:{value:t},glass:{value:i},day:{value:+l},grime:{value:a},shop:{value:r},offices:{value:s},cargo:{value:m}},o=new Zt({side:dt,uniforms:c,vertexShader:`
  attribute vec3 tint,param;
  varying vec3 vTint,vUV,vPos;
  void main(){
   vPos=position;vTint=tint;vUV=param;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  }`,fragmentShader:`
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
  }`}),$=new Zt({uniforms:c,transparent:!0,depthWrite:!1,blending:ui,side:dt,vertexShader:`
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
 }`});return{sceneMat:o,glowMat:$}}var Ua=(...l)=>new K(...l),O6=Ua(0,1,0),W6=(l,e)=>Math.sign(l)*Math.abs(l)**e;function BZ(l,e=28,t=.72){let i=[],n=[],a=[];l.forEach(([s,m,c,o,$=0],d)=>{for(let f=0;f<=e;f++){let H=_i*f/e;i.push($+c*W6(Math.sin(H),t),m+o*W6(Math.cos(H),t),s),n.push(f/e,d/(l.length-1));let Z=d*(e+1)+f;d&&f&&a.push(Z-e-2,Z-e-1,Z,Z,Z-1,Z-e-2)}});let r=new st;return r.setAttribute("position",new Pe(i,3)),r.setAttribute("uv",new Pe(n,2)),r.setIndex(a),r.computeVertexNormals(),r}function Nc(){let l=new Map;function e(m,c,o=0,$=0,d=0){c.index&&(c=c.toNonIndexed()),c.translate(o,$,d),l.has(m)||l.set(m,[]),l.get(m).push(c)}function t(m,c,o,$,d,f,H,Z=0,B=0){e(m,new Ql(1,24,16).scale(d,f,H).rotateX(Z).rotateZ(B),c,o,$)}function i(m,c,o,$,d,f,H,Z=0,B=0){e(m,new ul(d,f,H).rotateX(Z).rotateZ(B),c,o,$)}function n(m,c,o,$,d=$,f=12){let H=Ua(...c),Z=Ua(...o),B=Z.clone().sub(H),u=new Oi(d,$,B.length(),f);u.applyQuaternion(new pi().setFromUnitVectors(O6,B.normalize())),H.lerp(Z,.5),e(m,u,H.x,H.y,H.z)}function a(m,c,o,$=14){e(m,new Aa(new En(c.map(d=>Ua(...d))),$,o,7,!1))}function r(m,c,o,$,d,f,H="x",Z=_i){let B=new Bl(d,f,9,52,Z);H==="x"&&B.rotateY(Math.PI/2),e(m,B,c,o,$)}function s(){let m=new Et;for(let[c,o]of l){let $=Y6(o);m.add(new mt($,c));for(let d of o)d.dispose()}return m}return{ball:t,box:i,rod:n,tube:a,ring:r,add:e,finish:s}}function Wt(l,e=.42,t=.31,i={}){return new fi({color:l,roughness:t,metalness:e,side:dt,...i})}function fo(l,e=1){return new Lt({color:new Ke(l).multiplyScalar(e),side:dt})}function HZ(){let l=yt(256,512,(e,t,i)=>{e.fillStyle="#b2b2b2",e.fillRect(0,0,t,i);for(let n=0;n<43e3;n++)e.fillStyle="rgba(0,0,0,"+Math.random()*.52+")",e.fillRect(Math.random()*t,Math.random()*i,1,2);for(let n of[-1,1])for(let a=-2;a<9;a++)e.beginPath(),e.moveTo(128+n*12,86*a),e.bezierCurveTo(128+n*36,86*a+28,128+n*53,86*a+32,128+n*103,86*a+66),e.lineWidth=7,e.strokeStyle="#121212",e.stroke(),e.lineWidth=1.5,e.strokeStyle="#e5e5e5",e.stroke()},!0);return l.repeat.y=2,Wt(3421762,.08,.52,{map:l,bumpMap:l,bumpScale:.009})}function ZZ(l,e){let t=[],i=[],n=[];for(let r=0;r<=64;r++){let s=_i*r/64;for(let m=0;m<=24;m++){let c=(m/24-.5)*Math.PI*1.44,o=l-.085+.085*Math.cos(c);t.push(Math.sin(c)*e,o*Math.cos(s),o*Math.sin(s)),i.push(m/24,r/64);let $=r*25+m;r&&m&&n.push($-26,$-1,$,$,$-25,$-26)}}let a=new st;return a.setAttribute("position",new Pe(t,3)),a.setAttribute("uv",new Pe(i,2)),a.setIndex(n),a.computeVertexNormals(),a}function RZ(l){let e=Ct(962),t=yt(512,512,i=>{i.fillStyle="#7a7a7a",i.fillRect(0,0,512,512);for(let n=0;n<112e3;n++)i.fillStyle="rgba(245,245,245,"+e()*.33+")",i.fillRect(512*e(),512*e(),1,1.4);if(!l)for(let n=0;n<2600;n++){let a=e()*512,r=e()*512,s=.47+e()**4*2.24;i.fillStyle="#545454",i.beginPath(),i.arc(a,r,s+.5,0,_i),i.fill(),i.fillStyle="#f6f6f6",i.beginPath(),i.arc(a,r-.39,s,0,_i),i.fill()}},!0);return t.colorSpace=Di,t}function hZ(){let l=new Zt({uniforms:{clock:{value:0}},blending:ui,transparent:!0,depthWrite:!1,side:dt,vertexShader:`
   varying vec2 v;
   uniform float clock;
   void main(){
    v=uv;
    vec3 p=position;
    float t=p.y;
    p.xz*=1.+.13*sin(25.*t+clock*48.)+.08*sin(55.*t+clock*28.);
    p.x+=.014*t*sin(16.*t-clock*32.);
    p.z+=.017*t*cos(11.*t-clock*7.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:`
   uniform float clock;
   varying vec2 v;
   void main(){
    float wave=sin(v.y*38.-clock*65.+sin(v.x*18.84))*.24+.78;
    float power=pow(clamp(1.-v.y,0.,1.),1.52);
    vec3 color=mix(vec3(.02,.18,1.),vec3(.26,1.26,2.3),power);
    gl_FragColor=vec4(color*wave,power);
   }`}),e=new mt(new Oi(.021,.058,1,24,24,!0).translate(0,.5,0),l);return e.quaternion.setFromUnitVectors(O6,Ua(.04,.42,1).normalize()),e}function C6(l,e,t){let i=l?1153279:15732262,n=Wt(l?554454:14476785,.54,.19),a=Wt(i,.38,.21),r=Wt(l?15529983:12651289,.35,.22),s=Wt(1909040,.68,.24),m=Wt(1053208,.36,.31),c=Wt(9014425,.84,.222),o=Wt(14408938,.93,.16),$=Wt(14261306,.83,.24),d=Wt(395020,.08,.48),f=Wt(1184799,.14,.46),H=Wt(1645090,.22,.31),Z=Wt(14015713,.13,.298),B=HZ(),u=fo(16711956,4.8),D=fo(16720922,10),h=Wt(1317672,.77,.108),R=fo(13432575,6),N=RZ(t);for(let p of[H,Z,m,f,h,n])p.bumpMap=N,p.bumpScale=p===h?54e-5:.0011,p.roughnessMap=N,p.roughness*=1.77;let{add:E,rod:g,box:L,ball:I,ring:v,tube:S,finish:F}=Nc(),_=new Et,A=new Et,z=[];_.add(A);for(let p of[!1,!0]){let q=Nc(),y=p?-.712:.706,Y=p?.318:.336,W=p?.068:.112;q.add(B,ZZ(Y,W));let k=new Oi(.215,.215,W*1.58,52,1,!0).rotateZ(Math.PI/2);q.add(s,k),q.rod(c,[-W-.019,0,0],[W+.019,0,0],.043);for(let G of[-1,1]){q.ring(s,G*W*.77,0,0,.224,.017),q.ring(a,G*W*.87,0,0,.226,.0043),q.ring(c,G*W*.83,0,0,.21,.004);let te=G*(W+.009);q.ring(c,te,0,0,p?.128:.113,.017),q.ring(s,te,0,0,.084,.014);for(let ie=0;ie<7;ie++){let Ie=ie*_i/7,Me=(M,Ye,Fe=0)=>[te+Fe,Math.cos(M)*Ye,Math.sin(M)*Ye];q.rod(s,Me(Ie,.031,-G*.014),Me(Ie+.26,.212,-G*.028),.016,.009,6),q.rod(s,Me(Ie+.02,.069,-G*.02),Me(Ie-.24,.215,-G*.029),.01,.006,6),q.rod(c,Me(Ie,.059),Me(Ie+.08,.113),.008,.013,6);for(let M=0;M<3;M++){let Ye=Ie+M*.3;q.ball(d,...Me(Ye,p?.128:.113,G*.016),.003,.005,.005)}}g(o,[G*(W+.016),Y,y],[G*(W+.055),Y,y],.023,.023,6),L(a,G*(W+.02),Y+.062,y+.085,.041,.119,.054,.33),p?(g($,[G*.091,Y+.11,y+.02],[G*.091,.932,-.442],.031,.027),g(c,[G*.091,Y,y],[G*.091,.54,-.622],.035,.031),g(m,[G*.091,.38,y+.021],[G*.091,.708,-.55],.039,.044)):(g(s,[G*.147,Y,y],[G*.14,.41,.075],.034,.078,7),g(c,[G*.147,Y+.01,y],[G*.14,.33,.15],.011,.023),g(s,[G*.14,.34,y],[G*.138,.567,.29],.025,.047))}let Q=q.finish();Q.position.set(0,Y,y),z.push(Q),A.add(Q);for(let G=-5;G<=5;G++){let te=Y+.033+(.012-Math.abs(G)*.002),ie=p?-1.03:-1.17,Ie=p?.75:.23,Me=[];for(let M=0;M<=10;M++){let Ye=ie+(Ie-ie)*M/10;Me.push([G*W*.18,Y+te*Math.cos(Ye),y+te*Math.sin(Ye)])}S(p?n:m,Me,W*.12)}}L(m,0,.427,-.058,.398,.47,.592,.21);for(let p of[-1,1]){for(let q=0;q<9;q++)L(s,p*.193,.338+q*.023,-.028,.052,.009,.288);g(s,[p*.201,.379,.019],[p*.233,.379,.019],.122,.116,32),v(c,p*.235,.38,.018,.079,.004);for(let q of[-.062,.098])for(let y of[.329,.421])g(o,[p*.23,y,q],[p*.24,y,q],.009,.009,6);g(s,[p*.214,.465,.17],[p*.18,.815,-.409],.059,.033,7),g(o,[p*.205,.328,.212],[p*.315,.328,.212],.013),g(c,[p*.194,.568,.155],[p*.222,.321,.214],.021,.014),g(s,[p*.19,.629,.131],[p*.114,.9,.838],.038,.021),g(s,[p*.17,.487,.141],[p*.128,.832,.622],.035,.023)}g($,[0,.4,.32],[0,.81,.19],.025);for(let p=0;p<10;p++)E(a,new Bl(.051,.008,6,21).rotateX(1.25),0,.487+.024*p,.288-.007*p);for(let p=0;p<4;p++)S(c,[[p*.065-.09,.53,-.27],[p*.066-.087,.282,-.332],[.073+p*.033,.172,-.106],[.184,.184,.23]],.028);for(let p of[.29,.4])g(c,[-.129,p,.164],[-.128,p+.002,.703],.008);let X=p=>[.253+.046*(p-.21),.19+(p-.21)*.422,p];for(let[p,q,y,Y,W]of[[.2,.36,c,.052,.051],[.36,.436,o,.052,.094],[.436,.894,c,.094,.096],[.894,.983,m,.096,.077],[.983,1.002,o,.071,.069],[1.002,1.006,d,.056,.056]])g(y,X(p),X(q),Y,W,27);for(let p of[.425,.491,.786,.895])g(o,X(p),X(p+.016),.097,.097,28);for(let p of[.454,.823])g(s,X(p),X(p+.008),.098,.098,28);let O=(p,q,y)=>E(p,BZ(q,32,y));O(n,[[-.59,.81,.002,.003],[-.514,.819,.16,.11],[-.38,.842,.23,.145],[-.24,.849,.255,.158],[-.11,.848,.233,.141],[.042,.787,.151,.072],[.107,.77,.02,.012]]),O(m,[[-1.003,.768,.016,.024],[-.89,.808,.182,.06],[-.667,.854,.252,.133],[-.548,.829,.223,.094],[-.4,.806,.087,.067]]),O(h,[[-.899,.86,.108,.018],[-.707,.962,.191,.042],[-.56,1.06,.188,.048],[-.461,1.104,.144,.012]]);for(let p of[-1,1]){let q=(y,Y)=>O(y,Y.map(([W,k,Q,G,te])=>[W,k,Q,G,te*p]),.62);q(n,[[-.99,.801,.01,.02,.04],[-.808,.839,.103,.076,.155],[-.711,.803,.077,.13,.208],[-.532,.741,.076,.161,.233],[-.359,.647,.05,.209,.24],[-.159,.53,.008,.177,.24]]),q(n,[[-.563,.474,.02,.036,.152],[-.389,.396,.073,.182,.195],[-.218,.253,.053,.119,.202],[.165,.199,.026,.072,.177],[.342,.177,.01,.011,.15]]),q(r,[[-.864,.845,.009,.003,.217],[-.808,.84,.012,.011,.258],[-.712,.812,.012,.021,.284],[-.537,.773,.012,.031,.309],[-.36,.71,.01,.028,.288],[-.21,.635,.007,.002,.258]]),q(m,[[-.672,.76,.006,.003,.302],[-.53,.659,.012,.065,.31],[-.385,.58,.01,.106,.293],[-.256,.475,.009,.045,.263],[-.238,.459,.008,.002,.257]]);for(let y=0;y<4;y++)S(s,[[p*.314,.674-y*.013,-.528],[p*.305,.651-y*.028,-.436],[p*.292,.637-y*.039,-.37]],.0072);for(let y=0;y<3;y++)g(r,[p*.259,.202,-.267+y*.049],[p*.259,.306,-.309+y*.049],.014,.014,6);for(let y of[[.279,.712,-.666],[.316,.797,-.536],[.24,.25,-.105]])I(c,p*y[0],y[1],y[2],.007,.007,.007);S(s,[[p*.094,.334,-.68],[p*.107,.606,-.505],[p*.138,.749,-.471]],.009),S(R,[[p*.078,.801,-.976],[p*.17,.833,-.9],[p*.22,.856,-.806]],.015),g(m,[p*.186,.952,-.671],[p*.376,1.04,-.58],.014,.02),I(s,p*.393,1.043,-.572,.088,.041,.045,0,p*.23),I(o,p*.393,1.046,-.55,.074,.032,.028),g(c,[p*.046,.93,-.44],[p*.362,.89,-.359],.023),g(d,[p*.234,.908,-.39],[p*.365,.883,-.355],.033)}O(d,[[.023,.757,.11,.042],[.164,.766,.163,.062],[.325,.782,.202,.054],[.52,.863,.178,.061],[.65,.902,.023,.02]]),O(s,[[.21,.69,.077,.044],[.487,.762,.155,.071],[.71,.835,.174,.092],[.955,.959,.166,.065],[1.014,1.008,.077,.023]]),O(n,[[.351,.795,.17,.03],[.552,.874,.229,.058],[.771,.951,.235,.074],[.958,1.013,.21,.057],[1.045,1.054,.182,.021],[1.055,1.053,.024,.004]]),O(m,[[.406,.843,.078,.012],[.589,.935,.148,.027],[.801,1.009,.126,.033],[.935,1.052,.085,.008]]);for(let p of[-1,1]){S(r,[[p*.19,.817,.415],[p*.232,.865,.556],[p*.236,.94,.766],[p*.206,1,.986]],.012),S(m,[[p*.197,1.017,1.002],[p*.13,.978,1.018],[p*.033,.954,1.006],[p*.013,.913,.955]],.035);let q=[[p*.193,1.017,1.039],[p*.127,.975,1.052],[p*.04,.956,1.045],[p*.018,.914,.992]];S(u,q,.022),S(D,q.map(([y,Y,W])=>[y,Y+.004,W+.017]),.008),S(u,[[p*.216,1.011,.929],[p*.198,1.005,1.014],[p*.179,.937,.97]],.011)}I(f,0,.894,.275,.219,.135,.194,-.24);for(let p of[-1,1]){let q=[p*.135,.909,.272],y=[p*.275,.589,-.077],Y=[p*.257,.441,.314];g(f,q,y,.137,.097,22),I(f,...q,.115,.13,.13),g(H,y,Y,.1,.062,21),I(m,...y,.105,.117,.106),I(c,p*.36,.583,-.103,.034,.068,.052),S(Z,[[p*.217,.931,.351],[p*.282,.82,.204],[p*.332,.734,.067],[p*.366,.607,-.041]],.009),S(a,[[p*.251,.904,.326],[p*.317,.799,.152],[p*.362,.662,-.023]],.016),g(d,[p*.269,.503,.155],Y,.095,.081),g(a,[p*.269,.499,.149],[p*.268,.486,.19],.099,.095),I(H,p*.263,.388,.247,.082,.091,.173,.36),I(d,p*.266,.335,.252,.086,.036,.171,.36),I(s,p*.268,.401,.362,.069,.058,.058),S(a,[[p*.335,.421,.301],[p*.306,.426,.395],[p*.26,.419,.419],[p*.209,.428,.391]],.009);for(let W=0;W<4;W++)L(m,p*.265,.452+W*.018,.386-W*.022,.095,.014,.024,.15)}O(H,[[-.288,1.25,.048,.052],[-.204,1.257,.224,.143],[-.104,1.24,.262,.188],[.009,1.194,.252,.187],[.147,1.114,.194,.151],[.272,.999,.19,.139],[.361,.936,.186,.091],[.422,.907,.094,.05]]),O(f,[[-.152,1.372,.089,.032],[-.056,1.381,.119,.067],[.079,1.337,.127,.064],[.216,1.227,.096,.044],[.266,1.159,.017,.014]]);for(let p=0;p<6;p++)S(s,[[-.127,1.098-p*.021,.304+p*.016],[0,1.134-p*.021,.309+p*.016],[.127,1.098-p*.021,.304+p*.016]],.009);for(let p of[-1,1]){let q=[p*.239,1.244,-.114],y=[p*.38,1.002,.004],Y=[p*.31,.918,-.372];g(f,q,y,.105,.081,21),I(H,...y,.091,.088,.092),g(H,y,Y,.086,.061,22),I(Z,p*.246,1.257,-.106,.119,.118,.139,-.32),I(s,p*.287,1.31,-.114,.084,.076,.112,-.31,p*.25),g(a,[p*.313,1.16,-.065],[p*.332,1.122,-.048],.1,.097,20),g(Z,[p*.336,1.115,-.044],[p*.348,1.089,-.028],.095,.091,20),I(m,p*.42,1.018,.021,.063,.069,.065),g(Z,[p*.357,.967,-.133],[p*.35,.956,-.167],.084,.082),I(s,...Y,.075,.076,.086);for(let W=0;W<4;W++){let k=p*(.267+W*.029);I(H,k,.912,-.435,.02,.046,.046,-.53),I(m,k,.946,-.422,.017,.022,.031,.5),g(Z,[k,.928,-.475],[k,.942,-.467],.009)}S(c,[[p*.367,.883,-.36],[p*.406,.91,-.447],[p*.301,.919,-.513],[p*.229,.921,-.496]],.008);for(let W=0;W<4;W++)S(s,[[p*.318,1.063-W*.021,.054],[p*.365,1.064-W*.021,.081],[p*.411,1.062-W*.021,.068]],.006);S(Z,[[p*.266,1.312,-.037],[p*.212,1.313,.048],[p*.145,1.268,.138],[p*.095,1.209,.238]],.017),S(a,[[p*.268,1.273,-.005],[p*.197,1.263,.104],[p*.154,1.216,.165]],.014),S(Z,[[p*.228,1.17,.083],[p*.181,1.089,.223],[p*.173,1.017,.307]],.009)}for(let p=0;p<3;p++)g(p?Z:a,[-.068+p*.042,1.251,.225],[-.036+p*.042,1.329,.146],.013,.013,7);I(d,0,1.31,-.228,.137,.124,.172),I(h,0,1.448,-.309,.177,.193,.212,-.15),O(m,[[-.563,1.369,.042,.031],[-.541,1.364,.106,.051],[-.458,1.361,.155,.073],[-.362,1.361,.174,.083],[-.276,1.38,.15,.066],[-.23,1.402,.111,.02]]),I(Wt(4810881,.83,.068,{bumpMap:N,bumpScale:42e-5}),0,1.466,-.397,.185,.107,.161,.26);for(let p=0;p<3;p++)L(s,0,1.361+p*.011,-.565,.078-p*.007,.005,.005);for(let p of[-1,1])S(a,[[p*.04,1.35,-.564],[p*.11,1.365,-.535],[p*.167,1.388,-.428],[p*.171,1.391,-.363]],.005),S(Z,[[p*.047,1.379,-.56],[p*.111,1.383,-.533],[p*.167,1.403,-.424]],.003),S(s,[[p*.147,1.389,-.459],[p*.18,1.413,-.386],[p*.189,1.43,-.344]],.011),g(s,[p*.16,1.43,-.342],[p*.19,1.43,-.342],.046),g(c,[p*.19,1.43,-.342],[p*.193,1.43,-.342],.019),S(Z,[[p*.042,1.557,-.484],[p*.06,1.636,-.321],[p*.071,1.605,-.204],[p*.118,1.51,-.159],[p*.163,1.425,-.235]],.007),S(a,[[p*.167,1.401,-.291],[p*.14,1.392,-.194],[p*.093,1.371,-.151],[p*.022,1.362,-.118]],.009);I(s,0,1.498,-.135,.147,.022,.076,.15),L(Z,0,1.462,-.095,.071,.018,.009),A.add(F());let x=new ci;x.flare({x:0,y:.99,z:1.12},qe(16711704,1.06),1.17,.52),x.flare({x:0,y:.99,z:1.12},qe(16711696,1.6),1.98,.101);let ae=x.mesh(e);A.add(ae);let ee=hZ();return ee.position.set(...X(1.006)),A.add(ee),{root:_,lean:A,wheels:z,animate(p,q){z.forEach(y=>y.rotation.x=-p.s*3.08),A.rotation.z=-p.lean,A.position.y=.21*(1-Math.cos(p.lean)),A.rotation.x=p.brake?-.025:p.boosting?.027:0,D.color.set(16718614).multiplyScalar(p.brake?22:9),u.color.set(16711698).multiplyScalar(p.brake?14:4),ee.visible=p.boosting,ee.scale.y=.473*(1+.22*Math.sin(q*117)),ee.material.uniforms.clock.value=q}}}var IZ=2.05,U6=l=>({id:l,s:0,x:l?2:-2,v:0,dx:0,steer:0,lean:0,brake:!1,boosting:!1,tank:.5,safe:0,hit:0,lap:0,lapAt:0,times:[],finish:0,draft:!1,bonus:0,peak:0,k:0,acc:0,recent:0,held:!1,burst:0,drift:!1,slide:0,brakeTime:0,cut:null,cutCount:0,y:0,vy:0,pitch:0,air:!1,landing:0,jumps:0,picked:new Set,pickup:0,filled:!1,used:0}),uo=(l,e)=>l.h*(.36*e/l.length+.64*(e/l.length)**2),er=(l,e)=>l.tank=at(l.tank+e,0,1),ed=(l,e=l.cut)=>e?e.wide-.32:8.23;function zl(l,e,t){return $t(e.s-l.s,t)}var Ec=class{constructor(e,t,i,n=()=>{},a=1){this.track=e,this.mode=t,this.laps=i,this.events=n,this.difficulty=a,this.players=[U6(0),U6(1)],this.cars=[],this.time=0,this.final=0,this.winner=null,this.contact=0;let r=Ct(404),s=Math.round(e.len/(e.id?190:142));for(let m=0;m<s;m++){let c=(Math.floor(r()*4)-1.5)*4;this.cars.push({id:m,s:192+m*(e.len-310)/s+r()*40,x:c,lane:c,v:15+r()*13,passed:[0,0]})}}rookie(e){let{len:t,bend:i}=this.track,n=0;for(let $=0;$<=6;$++)n=Math.max(n,Math.abs(i(e.s+7+$*15,16)));let a=at((this.players[0].s-e.s)*.047,-8,7),r=83-Math.min(28,n*970)+a,s=1.72*Math.cos(e.s*.007)-i(e.s+27,20)*144,m=1e6,c=0;for(let $=-6;$<=6;$+=2){let d=Math.abs(s-$)+Math.abs(e.x-$)*.78;for(let f of[...this.cars,this.players[0]]){let H=zl(e,f,t);H>-4&&H<87&&Math.abs(f.x-$)<2.1&&(d+=40-H*.24)}d<m&&(c=$,m=d)}return{turn:at((c-e.x)*.46-e.dx*.092+i(e.s)*e.v*e.v*.007,-1,1),acc:e.v<r+.45,brake:e.v>r+5,boost:e.v>49&&n<.0064&&e.tank>=.5&&!e.boosting&&e.s>100&&a>-4}}bot(e){if(!this.difficulty)return this.rookie(e);let{len:t,bend:i,turns:n,cuts:a,pickups:r,ramps:s}=this.track,m=this.difficulty===2,c=this.track.id?.093:.125,o=ll(e.s,t),$=e.v,d=m?170:146,f=a.find(I=>I.s>=o&&I.s-o<d),H=e.cut,Z=H||f,B=m?88:80,u=0,D=!1,h=500,R=i(o+$*.085,10);if(H)u=H.lane,R=H.k;else{for(let _ of n){let A=_.s-o;if(A>190)break;if(_.end<o||Z&&_.s>=Z.s&&_.s<Z.end)continue;let z=Math.min(88,Math.sqrt((m?16.1:12.7)*_.r/c));if(z<78&&(h=Math.min(h,A)),B=Math.min(B,Math.sqrt(z*z+2*(m?28:24)*Math.max(0,A-(m?4:14)))),A<Math.max(29,$*.59)&&_.end-o>5){u=_.side*(m?5.2:3.2),A<9&&$>z*.83&&_.r<70&&(D=!0);break}}let I=r.find(_=>!_.cut&&!_.high&&_.s-o>0&&_.s-o<64);I&&e.tank<.93&&h>54&&(u=I.x),s.some(_=>_.s-o>-14&&_.s-o<64)&&(u=0),f&&f.s-o<95&&(u=f.lane);let v=1/0,S=u,F=this.cars.filter(_=>{let A=zl(e,_,t);return A>-4&&A<95});this.players[0].cut||F.push(this.players[0]);for(let _ of[u,0,-4,4,-7,7,-2,2]){let A=Math.abs(_-u)+Math.abs(_-e.x)*(m?.17:.28);for(let z of F){let X=zl(e,z,t),O=Math.max(9,$-z.v);if(!(X<-3.8||X>Math.max(24,O*1.31))&&(Math.abs(z.x-_)<(z.lane?1.78:1.1)&&(A+=31-X*.19),z.lane&&X<O*(m?.62:.51)+5)){let x=e.x+e.dx*.155-z.x,ae=Math.sign(x)||Math.sign(-z.x);(_-z.x)*ae<1.65&&(A+=55-X*.37)}}A<v&&(S=_,v=A)}u=S}let N=(u-e.x)*(H?.68:m?.54:.43)-e.dx*.085,E=R*$*$*(H?.048:c)*(D?.72:1),g=at(N+E/(H?8.6:13.9),-1,1),L=!e.held&&e.tank>=.5&&e.burst<.01&&$>(m?1:27)&&(H?H.end-o>105:h>(m?110:150))&&B>77;return{turn:g,acc:$<B+1,brake:$>B+2.1,boost:L,drift:D}}hit(e,t,i){e.safe>0||(e.safe=t==="wall"?.44:.85,e.hit=.42,e.v=Math.max(2,e.v*i),e.tank=Math.max(Math.floor(e.tank*2)*.5,e.tank-.081),e.burst=0,e.boosting=!1,e.drift=!1,this.events("hit",e))}traffic(e){let{len:t,ramps:i}=this.track;for(let n of this.cars){let a=t;for(let s of this.cars)s!==n&&s.lane===n.lane&&(a=Math.min(a,ll(s.s-n.s,t)));n.s+=e*Math.min(n.v,Math.max(0,(a-5.7)*2.9));let r=0;for(let s of i)r=Math.max(r,at((41-Math.abs($t(n.s-s.s-7,t)))/25,0,1));n.x=n.lane+Math.sign(n.lane)*r*(Math.abs(n.lane)===2?1.59:.43)}}jump(e,t,i){let{len:n,ramps:a}=this.track;if(e.air)e.vy-=24*t,e.y+=e.vy*t,e.pitch=Hi(e.pitch,at(e.vy*.024,-.22,.24),10,t),e.y<=0&&(e.y=0,e.vy=0,e.air=!1,e.landing=.28,this.events("land",e));else{if(e.pitch=Hi(e.pitch,0,14,t),e.cut)return;for(let r of a){let s=$t(e.s-r.s,n),m=s-(e.s-i);if(s<0||m>r.length)continue;let c=Math.abs(e.x)<r.w;c&&s<r.length?(e.y=uo(r,s),e.pitch=.037+.126*s/r.length):e.y>0&&(e.air=!0,e.vy=at(e.v*.136,1.4,10)*(c?1:.45),e.jumps++,this.events("jump",e))}}}collect(e){let{pickups:t,len:i}=this.track;for(let n of t){if(e.picked.has(n.id)||n.cut!==e.cut)continue;let a=zl(e,n,i);a>1.05||a<-1.05||Math.abs(n.x-e.x)>1.38||n.high&&(!e.air||e.y<1.28)||(e.picked.add(n.id),er(e,.25),e.filled=e.tank===1,e.pickup=.88,this.events("pickup",e))}}tick(e,t){let{len:i,bend:n,cuts:a,id:r}=this.track;this.time+=e,this.contact-=e,this.traffic(e);for(let c of this.players){let o=this.players[1-c.id],$=this.mode===1&&c.id===1,d=$&&this.difficulty===2,f=$?this.bot(c):t[c.id],{turn:H,acc:Z,brake:B,boost:u}=f;for(let O of["safe","hit","bonus","landing","pickup","brakeTime"])c[O]=Math.max(0,c[O]-e);if(c.finish){c.v=Hi(c.v,23,1.55,e),c.s+=c.v*e,c.lean=Hi(c.lean,0,5,e),c.boosting=!1,c.drift=!1;continue}let D=zl(c,o,i);c.draft=!o.finish&&o.cut===c.cut&&D>2.5&&D<28&&Math.abs(c.x-o.x)<1.54&&c.v>24,c.brake=B&&c.v>1&&!c.air,c.burst=Math.max(0,c.burst-e),(f.boostTap||u&&!c.held)&&c.tank>=.5&&!c.brake&&(er(c,-.5),c.burst+=IZ,c.used++,this.events("boost",c)),c.held=!!u,c.boosting=c.burst>0,c.k=c.cut?c.cut.k:n(c.s,10);let h=c.drift;c.brake&&(c.brakeTime=.23);let R=H*Math.sign(c.k)>.24;if(c.drift=!c.air&&!c.cut&&c.v>14&&c.safe<=0&&Math.abs(c.k)>.008&&R&&($?!!f.drift:c.brakeTime>0||h),c.drift){let O=e*(.116+Math.min(.115,Math.abs(c.k)*c.v*.082));er(c,O)}c.slide=Hi(c.slide,c.drift?Math.sign(c.k):0,9,e),er(c,e*((c.boosting?0:.031)+(c.draft?.123:0)+(c.brake?.022:0)));let N=.00237*c.v*c.v,E=d?19.1:$&&this.difficulty===1?16.65:15.7,g=(Z||c.boosting?E:-2)-N+(c.boosting?13.6:0)+(c.draft?1.24:0);c.brake&&(g=-25-N*.62),c.v>(d?88:81)&&!c.boosting&&(g-=10),c.air&&(g=Math.max(-1.2,g*.4)),c.acc=g,c.v=at(c.v+g*e,0,97),c.peak=Math.max(c.peak,c.v),c.steer=Hi(c.steer,H,H?8.7:12,e);let L=c.steer*Math.min(c.cut?8.6:13.9,1+c.v*.59),I=c.cut?.048:r?.093:.125,v=at(c.k*c.v*c.v*I*(c.drift?.72:1),-32,32);c.dx=Hi(c.dx,(L-v)*Math.min(1,c.v*.16),c.air?1.5:6.32,e),c.x+=c.dx*e;let S=at(c.steer*.64*Math.min(1,c.v*.043)+c.k*c.v*.38+c.slide*.18,-1.011,1.011);c.lean=Hi(c.lean,S,7.35,e);let F=c.cut?.lane||0,_=ed(c);if(Math.abs(c.x-F)>_){let O=Math.sign(c.x-F);c.x=F+O*(_-.055),c.v>6&&this.hit(c,"wall",c.cut?.59:r?.72:.61),c.dx=-O*(3+.18*Math.abs(c.dx))}let A=c.s,z=c.cut?c.cut.span/c.cut.length:1;if(c.s+=c.v*e*z/at(1-c.k*(c.x-F),.804,1.21),c.cut)$t(c.s-c.cut.end,i)>=0&&(c.cut=null,c.x=at(c.x,-8.1,8.1));else for(let O of a){let x=$t(O.s-A,i);if(x>=0&&x<c.s-A&&Math.abs(c.x-O.lane)<=O.wide-.27){c.cut=O,c.cutCount++,this.events("cut",c);break}}if(this.jump(c,e,A),this.collect(c),!c.cut&&c.y<1.53)for(let O of this.cars){let x=zl(c,O,i),ae=c.x-O.x;if(Math.abs(x)<2.89&&Math.abs(ae)<1.31){c.safe<=0&&x>=-1&&this.hit(c,"car",.56);let ee=Math.sign(ae)||Math.sign(-O.x)||1;c.x=O.x+ee*1.34,c.dx=ee*3.5}else x<0&&x>-1.8&&c.v>O.v+3&&Math.abs(ae)<2.26&&c.safe<=0&&this.time-O.passed[c.id]>3&&(O.passed[c.id]=this.time,c.bonus=1.25,er(c,.18),this.events("pass",c))}let X=i*(c.lap+1)+11;if(c.s>=X){let O=this.time-e*(c.s-X)/Math.max(1e-4,c.s-A);c.times.push(O-c.lapAt),c.lapAt=O,c.lap++,c.picked.clear(),c.lap===this.laps?(c.finish=O,c.boosting=!1,this.events("finish",c)):(c.recent=this.time+2.3,this.events("lap",c))}}let[s,m]=this.players;if(!s.finish&&!m.finish&&s.cut===m.cut&&Math.abs(s.y-m.y)<1.36&&Math.abs(zl(s,m,i))<1.85&&Math.abs(s.x-m.x)<.91){let c=s.x>m.x?1:-1,o=s.cut?.lane||0,$=ed(s)-.5,d=at((s.x+m.x)/2,o-$,o+$);s.x=d+c*.466,m.x=d-c*.466,this.contact<0&&(s.dx=c*4,m.dx=-c*4,this.contact=.42,this.events("touch",s))}(s.finish||m.finish)&&(this.winner=s.finish&&(!m.finish||s.finish<=m.finish)?s:m,(this.mode===1?s.finish:s.finish&&m.finish)&&(this.final+=e))}rank(e){return this.winner?this.winner===e?1:2:e.s>=this.players[1-e.id].s?1:2}};function Xn(l){let e=l.v*3.6,t=[0,78,132,178,221,263,355],i=t.findIndex(n=>n>e);return{gear:i,rpm:i===1?.16+.84*e/78:.624+.376*(e-t[i-1])/(t[i]-t[i-1])}}function td(l,e){let t=new Et,i=new Et;t.add(i),t.visible=!1;let n=new Xt(448,164,{type:Li}),a=new vt(38,448/164,.12,980),r=new Lt({map:n.texture,color:new Ke(.7,.83,.95)}),{ball:s,box:m,rod:c,tube:o,add:$,finish:d}=Nc(),f=(ee,p=.35,q=.46)=>new fi({color:ee,metalness:p,roughness:q}),H=f(9739171,.87,.26),Z=f(725016,.58,.34),B=f(658448,.05,.73),u=f(13140521,.83,.25),D=f(e?555986:15274287,.62,.24),h=f(1448738,.12,.52),R=f(12305611,.29,.34),N=ee=>new Lt({color:new Ke(ee).multiplyScalar(2.8)}),E=N(16716595),g=N(2351103),L=f(2303796,.51,.34),I=yt(128,128,ee=>{ee.fillStyle="#414246",ee.fillRect(0,0,128,128);for(let p=0;p<32;p++)for(let q=0;q<32;q++)ee.fillStyle=(p+q)%4<2?"#aaaaaa":"#595959",ee.fillRect(p*4,q*4,4,3)},!0);I.repeat.set(4,4),L.bumpMap=I,L.bumpScale=6e-4;let v=-.39,S=new Sn;S.moveTo(-.342,-.347),S.bezierCurveTo(-.314,-.208,-.273,-.117,-.183,-.1),S.bezierCurveTo(-.096,-.084,.096,-.084,.183,-.1),S.bezierCurveTo(.273,-.117,.314,-.208,.342,-.347);let F=S.getPoints(17),_=ee=>[ee.x,ee.y,-.686-.29*ee.y+.42*ee.x*ee.x],A=new ba(S,17),z=A.attributes.position;for(let ee=0;ee<z.count;ee++)z.setZ(ee,_({x:z.getX(ee),y:z.getY(ee)})[2]);A.computeVertexNormals(),$(new Lt({color:l?5326428:2573153,transparent:!0,opacity:.16,side:dt,depthWrite:!1}),A),o(Z,F.map(_),.0027,60),o(H,F.map(ee=>_({x:ee.x,y:ee.y+.002})),95e-5,60);let X=yt(512,224,()=>{});X.generateMipmaps=!1,X.minFilter=Gt;let O=new Lt({map:X,color:new Ke(1.7,1.7,1.7)});m(Z,0,-.259,-.584,.275,.145,.058,v),m(L,0,-.252,-.559,.263,.134,.018,v),$(O,new di(.239,.107).rotateX(v),0,-.247,-.547),m(Z,0,-.18,-.557,.222,.009,.073,-.14);for(let ee of[-1,1]){let p=(Q,G,te)=>[ee*Q,G,te],q=(Q,G,te,ie,Ie=ie,Me=12)=>c(Q,p(...G),p(...te),ie,Ie,Me),y=(Q,G,te)=>o(Q,G.map(ie=>p(...ie)),te,20),Y=(Q,G,te,ie)=>{q(H,[Q,G,te],[Q,G+.014,te+.006],ie,ie,8),q(Z,[Q,G+.013,te+.006],[Q,G+.016,te+.007],ie*.54,ie*.54,6)};y(L,[[.119,-.323,-.53],[.23,-.294,-.587],[.295,-.236,-.58],[.413,-.273,-.536]],.047),y(D,[[.196,-.255,-.59],[.281,-.198,-.589],[.39,-.211,-.532],[.461,-.282,-.504]],.017),y(Z,[[.236,-.267,-.559],[.31,-.215,-.549],[.432,-.16,-.531]],.013),y(H,[[.242,-.258,-.548],[.313,-.205,-.541],[.429,-.152,-.522]],.0022),s(Z,...p(.466,-.144,-.546),.106,.057,.038,0,ee*.19),s(H,...p(.466,-.144,-.533),.098,.051,.032,0,ee*.19);let W=new Sa(1,48),k=W.attributes.uv;for(let Q=0;Q<k.count;Q++)k.setXY(Q,.5-ee*.185-(k.getX(Q)-.5)*.55,.1+.8*k.getY(Q));$(r,W.scale(.094,.046,1).rotateZ(ee*.19),...p(.454,-.141,-.499)),y(D,[[.37,-.156,-.538],[.445,-.096,-.55],[.533,-.094,-.56]],.0045),q(Z,[0,-.349,-.431],[.156,-.306,-.417],.043,.044),q(H,[.103,-.346,-.43],[.161,-.304,-.424],.046,.042),q(u,[.154,-.378,-.455],[.154,-.289,-.403],.034),q(Z,[.154,-.292,-.405],[.154,-.28,-.4],.029,.029,12),q(H,[.154,-.281,-.4],[.154,-.275,-.397],.021,.021,8),Y(.154,-.275,-.397,.011);for(let Q=0;Q<3;Q++)Y(.051+Q*.032,-.307+Q*.009,-.407,.007);q(H,[.149,-.303,-.426],[.369,-.286,-.355],.017),q(B,[.236,-.296,-.407],[.374,-.283,-.353],.024);for(let Q=0;Q<2;Q++)y(Q?Z:B,[[.015,-.358,-.389],[.112,-.26+Q*.016,-.456],[.184,-.275,-.482],[.248,-.272,-.424]],.0045);y(H,[[.21,-.276,-.425],[.255,-.255,-.468],[.376,-.253,-.438],[.395,-.253,-.412]],.006),m(Z,...p(.228,-.278,-.4),.058,.065,.078,-.38,ee*.19),m(ee>0?E:g,...p(.228,-.252,-.374),.031,.014,.013,-.44),Y(.217,-.267,-.369,.005),q(h,[.485,-.427,-.135],[.317,-.285,-.356],.094,.068,22),q(D,[.371,-.326,-.275],[.35,-.312,-.304],.078,.076,22),q(R,[.356,-.316,-.295],[.35,-.312,-.302],.079,.078,22),s(h,...p(.318,-.284,-.368),.077,.062,.078,-.42,ee*.13),s(L,...p(.318,-.24,-.343),.064,.029,.055,-.35,ee*.13),y(R,[[.268,-.247,-.337],[.299,-.217,-.329],[.356,-.224,-.307]],.003);for(let Q=0;Q<4;Q++){let G=.27+Q*.027,te=.229+Math.abs(Q-1)*.005,ie=.39-Q*.01;s(h,...p(G,-te,-ie),.017,.029,.043,-.48),s(Z,...p(G,-te+.017,-ie+.009),.014,.016,.025,-.33),s(Q===0?D:H,...p(G,-te+.029,-ie+.008),.008,.004,.012)}}s(Z,0,-.344,-.397,.055,.038,.043),m(H,0,-.313,-.378,.026,.015,.016,-.42),i.add(d());let x="";function ae(ee,p,q){t.visible=!0,t.position.copy(ee.position),t.quaternion.copy(ee.quaternion);let y=Math.tan(ee.fov*Math.PI/360)/.7;i.position.set(-.035*p.steer,-.26*(y-1)+.012*p.acc/28+.002*Math.sin(q*57)*p.v/80,0),i.scale.x=Math.min(1,ee.aspect*.72),i.rotation.set(p.pitch*.28-.013*Number(p.brake),-.043*p.steer,-p.lean*.32);let{gear:Y,rpm:W}=Xn(p),k=Math.round(p.v*3.6),Q=Math.floor(W*31),G=[k,Y,Q,p.boosting,p.brake].join("/");if(G===x)return;x=G;let te=X.image.getContext("2d");te.fillStyle="#08131d",te.fillRect(0,0,512,224),te.fillStyle="#1e384b",te.fillRect(22,59,468,2),te.fillRect(344,80,2,128);for(let ie=0;ie<31;ie++)te.fillStyle=ie<Q?ie>24?"#ff2937":"#7ae1ff":"#24394f",te.fillRect(24+ie*15,36-ie*.67,11,15+ie*.67);te.textAlign="center",te.font="bold 21px Arial",te.fillStyle="#8facc1",te.fillText("KM/H",165,205),te.fillText("GEAR",416,205),te.fillStyle="#f0f8ff",te.font="italic 900 125px Arial",te.fillText(k,167,171),te.fillStyle=p.brake?"#ff3f50":p.boosting?"#5de5ff":"#ffc04e",te.font="italic 900 112px Arial",te.fillText(Y,417,170),X.needsUpdate=!0}return{rig:t,update:ae,rear:n,rearCam:a,nextFrame:-1}}var tr=395535,ir=1580328,Bo=8356234;function Ho(l,e,t){let i;for(let[n,a,r,s]of e){let m=[];for(let[c,o]of[[-1,.18],[-1,.64],[-.93,.9],[-.81,.984],[-.61,1],[.61,1],[.81,.984],[.93,.9],[1,.64],[1,.18],[.85,0],[-.85,0]])m.push(ti(r*c,a+o*s,n));i&&m.forEach((c,o)=>{let $=(o+1)%m.length;l.quad(i[o],c,m[$],i[$],t)}),i=m}}function id(l,e){let t=new ci,i=new ci,n=new ci,a=e%4===1,r=e%3===0&&!a,s=[4544891,10725039,6754340,11168290,2566451,4803164,11384771][e%7],m=qe(16712211,5.4),c=qe(13759743,3.6),o=a?1.64:r?1.25:1.4,$=a?1.59:r?.39:.79,d=a?.96:r?.78:.88,f=727597,H=(h,R,N,E,g,L,I)=>t.box({x:h,y:R,z:N},E,g,L,I);Ho(t,[[-2.26,.31,.65,.091],[-2.21,.22,.826,d-.39],[-2.03,.17,.899,d-.32],[-1.52,.17,.936,d-.21],[-1.1,.17,.928,d-.17],[.87,.17,.918,d-.15],[1.44,.17,.956,d-.112],[2.03,.17,.925,d-.146],[2.158,.21,.882,d-.214],[2.191,.29,.768,d-.357],[2.192,.47,.002,.002]],s),Ho(t,[[-1.387,d-.073,.811,.068],[-.543,d-.038,.769,o-d+.009],[-.21,d-.02,.762,o-d],[$,d-.02,.761,o-d],[1.95,d-.022,.856,.061]],f),Ho(t,[[-.57,o-.061,.74,.031],[-.29,o-.046,.781,.057],[$,o-.05,.779,.057],[$+.125,o-.082,.743,.051]],s),H(0,.485,2.17,1.573,.171,.044,tr),H(0,.296,2.165,1.38,.176,.068,ir),H(0,.497,2.204,.436,.151,.024,16052710);for(let h=0;h<7;h++)H(-.143+.044*h,.494,2.22,.023,.063,.007,tr);for(let h of[-1,1]){let R=(N,E,g)=>ti(N*h,E,g);t.beam(R(.84,d-.013,-1.405),R(.731,o-.044,-.527),.041,s),t.beam(R(.84,d-.013,1.91),R(.72,o-.026,$),.077,s),t.beam(R(.84,d-.013,.205),R(.759,o-.026,.172),.037,tr),H(h*.912,d-.174,-.09,.054,.035,2.23,s),H(h*.914,.223,0,.075,.133,2.29,ir),H(h*.971,d+.074,-.929,.236,.093,.143,s),n.box(R(.996,d+.084,-.854),.153,.014,.009,c);for(let N of[-1.42,1.384]){t.beam(R(.721,.331,N),R(.962,.331,N),.331,tr,26),t.beam(R(.963,.331,N),R(.967,.331,N),.225,Bo,22),t.beam(R(.966,.331,N),R(.971,.331,N),.204,ir,22);for(let E=0;E<7;E++){let g=2*Math.PI*E/7;t.beam(R(.973,.331,N),R(.973,.331+.211*Math.sin(g),N+.211*Math.cos(g)),.021,Bo,5)}}for(let N=0;N<2;N++){let E=d-.203+.057*N;n.beam(R(.346,E,2.202),R(.77,E+.015,2.19),.017,m,6),n.beam(R(.77,E+.015,2.19),R(.904,E+.064,2.071),.02,m,6),n.beam(R(.91,E+.064,2.071),R(.935,E+.1,1.797),.013,m,6)}r&&H(h*.53,d+.105,1.861,.061,.182,.111,ir),t.beam(R(.638,.301,2.175),R(.638,.301,2.265),.069,Bo,15),t.beam(R(.638,.301,2.266),R(.638,.301,2.267),.055,tr,14),n.box(R(.625,.576,-2.198),.438,.074,.071,c),i.flare(R(.708,d-.161,2.243),qe(m,.35),2.2,1.08)}r&&H(0,d+.199,1.921,1.878,.031,.219,ir),a&&H(0,o-.029,$+.133,1.6,.059,.161,s),n.box(ti(0,d-.136,2.214),.821,.022,.014,e%2?m:qe(9642026)),n.box(ti(0,o-.057,$+.1),.421,.021,.071,m);let Z=new Et,B=new fi({side:dt,vertexColors:!0,metalness:.59,roughness:.266,envMapIntensity:1.1}),u=t.mesh(B);u.geometry.setAttribute("color",u.geometry.getAttribute("tint")),u.geometry.computeVertexNormals();let D=n.mesh(new Lt({vertexColors:!0,side:dt}));return D.geometry.setAttribute("color",D.geometry.getAttribute("tint")),Z.add(u,D,i.mesh(l)),Z}var Il=qe(1507283,2.28),tl=qe(16739090,2.5),Zo=qe(15204351,2.5),Ro=(l,e,t,i=0)=>l.cuts.some(n=>n.side===t&&e>=n.s-i&&e<n.end+i);function ld(l,e,t,i,n,a){let{at:r}=t,s=t.bend(i+7,19);if(s*a>-.008)return;let m=Math.abs(s)>.017,c=m?1.81:1.32,o=(Z,B)=>[r(i,a*Z,B),r(n,a*Z,B)];for(let[Z,B,u]of[[.17,.32,tl],[.45,c+.46,1120293],[c+.46,c+.53,m?tl:Zo]])l.quad(...o(8.73,Z),...o(8.73,B).reverse(),u);let[$,d]=o(8.67,.52),[f,H]=o(8.67,c+.38);if(a===1?l.quad(d,$,f,H,[2.1,1.6,.9],39):l.quad($,d,H,f,[2.1,1.6,.9],38),l.box(r(i,a*8.74,c*.5+.22),.13,c+.52,.11,3159877),m){let Z=r(i,a*8.68,c+.54);l.box(Z,.17,.14,.4,tl),e.flare(Z,qe(tl,.28),1.8,.71)}}function pZ(l,e,t,i,n=5.3){let a=yt(768,156,(s,m,c)=>{s.fillStyle="#08101d",s.fillRect(0,0,m,c),s.fillStyle=i,s.fillRect(0,0,m,10),s.fillRect(0,c-10,m,10),s.font="italic 900 93px Microsoft YaHei, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(t,m/2,c/2+4,m-45)}),r=new mt(new di(n,n*.204),new Lt({map:a,color:new Ke(1.68,1.68,1.68)}));r.rotation.y=e.yaw,r.position.set(e.x,e.y,e.z),l.add(r)}function nd(l,e,t,i){let{at:n}=i;for(let a of i.cuts){let{s:r,side:s,lane:m,wide:c,span:o}=a,$=n(r,m,4.25);e.box(re($,0,0,-.18),c*2+.4,1.12,.34,1383719),pZ(l,vZ($),"近道  /  CUT  "+(s>0?"↗":"↖"),"#44ffce",c*2+.32);for(let d of[r-27,r-18,r-9,r]){let f=n(d,m,.033);for(let H of[-1,1])e.beam(re(f,H*1.33,0,1.2),re(f,0,0,-1),.117,Il,5)}for(let d=0;d<2;d++){let f=m+(d?1:-1)*c,H=n(r,f,3.25);e.box(H,.16,3.06,.2,664103),e.box(re(H,0,0,.12),.108,3.02,.045,Il),t.flare(re(H,0,0,.3),qe(Il,.33),1.6,4.3)}for(let d=0,f=Math.ceil(o/2.2);d<f;d++){let H=d*o/f,Z=(d+1)*o/f;for(let B of[-1,1]){let D=function(h){return[a.at(H,u,h),a.at(Z,u,h)]};if(B!==s&&(H<40||Z>o-40))continue;let u=m+c*B;for(let[h,R,N]of[[-.83,.41,1648437],[.41,.57,9087149],[.57,.92,1648437],[.92,1.02,Il]])e.quad(...D(h),...D(R).reverse(),N);if(d%3===0&&e.box(a.at(H,u,.59),.13,1.29,.23,7572381),d%6===0){let h=a.at(H,u,1.28);e.box(h,.16,.41,.18,Il),t.flare(h,qe(Il,.39),2.4)}}if(H>32&&Z<o-32){let B=(u,D)=>n(r+u,s*8.8,D);e.quad(B(H,0),B(Z,0),B(Z,.83),B(H,.83),3160903),e.quad(B(H,.83),B(Z,.83),B(Z,.95),B(H,.95),Il)}if(H>45&&Z<o-45&&d%11===0){e.box(a.at(H,m,-1.91),1.87,3.62,1.9,3426391),e.box(a.at(H,m,-.75),c*2+.26,.43,2.11,4809066);for(let B of[-1,1]){let u=a.at(H,m+B*(c+.15),2.41);e.box(u,.33,5.32,.46,2702408),e.box(re(u,-B*.18,1,.21),.08,2.6,.06,Il)}e.box(a.at(H,m,5),c*2+.64,.37,.48,3159108),e.box(a.at(H,m,4.8),c*2,.07,.33,Zo)}}}for(let a of i.ramps){let{w:r,s,length:m}=a,c=(o,$,d=0)=>n(s+o,$,uo(a,o)+.028+d);for(let o=0;o<28;o++){let $=o*.5,d=$+.5;e.quad(c($,-r),c($,r),c(d,r),c(d,-r),o%2?3424596:2568775);for(let f of[-1,1]){let H=r*f;e.quad(c($,H),c(d,H),n(s+d,H),n(s+$,H),o%4<2?1054498:16411668),e.quad(c($,H,.025),c(d,H,.025),c(d,H-f*.24,.025),c($,H-f*.24,.025),tl),o%7===0&&t.flare(c($,H,.08),qe(tl,.39),1.13)}}e.quad(c(m,-r),c(m,r),n(s+m,r),n(s+m,-r),1647148);for(let o=0;o<4;o++)for(let $ of[-1,1]){let d=1.1+o*3.2,f=$*(r-.41);e.quad(c(d,f,.045),c(d+1.52,0,.045),c(d+2.5,0,.045),c(d+.98,f,.045),o===3?Zo:tl)}for(let o of[-1,1]){let $=n(s+m,r*o,1.79);e.box($,.15,.89,.15,tl),t.flare($,tl,2.53)}}}function vZ(l){return{...re(l,0,0,.026),yaw:l.yaw}}function ad(l,e){let t=(B,u=1)=>new Lt({color:new Ke(B).multiplyScalar(u)}),i=new fi({color:38360,metalness:.78,roughness:.16}),n=new fi({color:10067902,metalness:.91,roughness:.24}),a=t(1560063,3.35),r=yt(256,256,B=>{B.fillStyle="#05243c",B.fillRect(0,0,256,256),B.lineWidth=16,B.strokeStyle="#3cecff",B.strokeRect(0,0,256,256),B.fillStyle="#fff",B.font="italic 900 86px Arial",B.textAlign="center",B.fillText("N₂O",128,152),B.fillStyle="#00e6ff",B.fillRect(36,182,184,14)}),s=new Lt({map:r,color:new Ke(2.1,2.1,2.1)}),m=yt(256,256,B=>{let u=B.createRadialGradient(128,128,2,128,128,126);u.addColorStop(0,"#72f6fffa"),u.addColorStop(.23,"#09bdff89"),u.addColorStop(1,"#058cff00"),B.fillStyle=u,B.fillRect(0,0,256,256)}),c=new Dn({map:m,transparent:!0,depthWrite:!1,blending:ui}),o=new Et,$=new mt(new Bl(.807,.024,8,48),a);o.add($);let d=new ja(c);d.scale.set(3.9,3.9,1),o.add(d);let f=new Et;for(let[B,u,D,h,R]of[[0,.78,.286,.286,i],[.46,.14,.138,.28,n],[.56,.115,.125,.125,a],[.65,.099,.16,.16,n],[-.433,.089,.283,.28,n],[.363,.064,.298,.298,a],[-.316,.068,.297,.297,a]]){let N=new mt(new Oi(D,h,u,24),R);N.position.y=B,f.add(N)}let H=new mt(new di(.49,.47),s);H.position.z=.296,f.add(H),o.add(f);let Z=e.pickups.map(B=>{let u=o.clone(),D=e.onLine(B.s,B.x,B.high?2.92:1.19,B.cut);u.position.set(D.x,D.y,D.z),u.rotation.y=D.yaw,l.add(u);let h=new mt(new _a(.73,.84,40),a);return h.rotation.x=-Math.PI/2,h.position.set(D.x,.051,D.z),l.add(h),{obj:u,item:B,base:h,point:D}});return(B,u)=>{for(let{obj:D,item:h,point:R,base:N}of Z){let E=$t(h.s-B.s,e.len);D.visible=N.visible=E>=-6&&E<164&&!B.picked.has(h.id),D.visible&&(D.position.y=R.y+Math.sin(u*3.7+h.id)*.105,D.children.at(-1).rotation.z=Math.sin(u*2.6+h.id)*.216,D.children[0].scale.setScalar(1+.07*Math.sin(u*5)))}}}function rd(l,e,t){let i=new ci,n=l.id,a=Math.ceil(l.len/2);for(let c=0;c<a;c++){let o=c*l.len/a,$=(c+1)*l.len/a;i.quad(l.at(o,-9),l.at(o,9),l.at($,9),l.at($,-9),[0,0,0],l.area(o)===4&&!n?1:0,9,$,-9,o)}for(let c of l.cuts){let o=c.wide,$=Math.ceil(c.length/1.8);for(let d=0;d<$;d++){let f=c.span*d/$,H=c.span*(d+1)/$,Z=(B,u)=>c.at(B,u+c.lane,.019);i.quad(Z(f,-o),Z(f,o),Z(H,o),Z(H,-o),[0,0,0],2,o,H,-o,f)}}i.quad(ti(-1200,-2.85,-1300),ti(2200,-2.85,-1300),ti(2200,-2.85,1700),ti(-1200,-2.85,1700),[0,0,0],3);let r={noiseMap:{value:e},day:{value:n},fogCol:{value:t},len:{value:l.len},refl:{value:null},matrix:{value:new lt},clock:{value:0},rear:{value:!1},shadeMap:{value:null},sunMatrix:{value:new lt},traffic:{value:Array.from({length:5},()=>new Ue(9999,0,0,1))},bikes:{value:[new Ue,new Ue]},brakes:{value:new Be}},s=new Zt({side:dt,uniforms:r,vertexShader:`
 attribute vec3 param;
 varying vec3 uvw,p;
 varying vec4 proj;
 uniform mat4 matrix;
 void main(){
  uvw=param;p=position;proj=matrix*vec4(position.x,abs(position.y),position.z,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,fragmentShader:`
 varying vec3 uvw,p;
 varying vec4 proj;
 uniform sampler2D noiseMap,refl,shadeMap;
 uniform mat4 sunMatrix;
 uniform vec4 traffic[5];
 uniform float day,len,clock;
 uniform bool rear;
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
  stripe=max(stripe,crosswalk*.75);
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
  vec3 col=base*(1.-.53*puddle*wet)+strength*(rear?fogCol:reflected);
  if(day>.5){
    vec3 sunRay=normalize(vec3(.33,.29,-1.));
    vec3 uv=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
    float lit=shadow(uv);
    vec3 light=mix(vec3(.61,.66,.86),vec3(1.76,1.39,1.05),lit);
    vec3 eye=normalize(v);
    float sunGlint=pow(max(dot(normalize(reflect(-eye,vec3(0.,1.,0.)).xz),normalize(sunRay.xz)),0.),26.);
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
 }`}),m=i.mesh(s);return m.frustumCulled=!1,m}function sd(l,e,t){let i=new Zt({side:Ft,depthWrite:!1,uniforms:{day:{value:l},tex:{value:e},fogCol:{value:t}},vertexShader:`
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
  if(day>.5){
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
 }`}),n=new mt(new Ql(850,32,18),i);return n.frustumCulled=!1,n.renderOrder=-10,n}function jZ(){return yt(1024,512,l=>{let e=Ct(611);for(let t=0;t<2;t++){l.save(),l.translate(0,t*256),l.fillStyle="#989898",l.fillRect(0,0,1024,256),l.fillStyle="#e7e7e7",l.fillRect(6,6,1012,244);for(let i=21;i<1007;i+=26)l.fillStyle="#aaaaaa",l.fillRect(i,13,14,230),l.fillStyle="#696969",l.fillRect(i,13,4,230),l.fillStyle="#fff",l.fillRect(i+16,14,4,230);l.globalAlpha=.84,l.fillStyle="#ffffff",l.font="italic 900 92px Arial",l.fillText(t?"PACIFIC":"NORTHLINE",69,130),l.font="bold 20px monospace",l.fillText(t?"G L O B A L   L O G I S T I C S":"C A R G O   2 4 / 7",78,166),l.fillText("CODU  72 138 0",782,56),l.fillText("  45G1",842,83);for(let i=0;i<7500;i++)l.fillStyle="rgba(25,20,19,"+e()*.22+")",l.fillRect(1024*e(),256*e(),e()*3,e()*17);l.restore()}})}function cd(l,e,t,i){let{id:n,len:a,at:r,area:s}=e,m=Ct(142+n),c=p=>p[Math.floor(m()*p.length)],o=new Ke(n?16755323:3232106);l.fog=new Ia(o,n?.004:.006);let $=[b6(n),A6(n),P6(n),jZ()],{sceneMat:d,glowMat:f}=G6(n,$[0],$[1],$[2],o,t,i,$[3]),H=rd(e,t,o),Z=sd(n,t,o);l.add(H,Z);let B=n?6707547:2503232,u=n?11243122:5596537,D=n?2761781:593946,h=qe(12775167,n?1.1:4.2),R=qe(16714020,5.8),N=qe(16749357,4),E=[],g,L;function I(p,q){g=new ci,L=new ci,q();let y=g.mesh(d),Y=L.pos.length?L.mesh(f):null;Y&&(Y.frustumCulled=!1,l.add(Y)),l.add(y),p!=null&&E.push({blocks:y,lights:Y,s:p})}function v(p,q,y,Y,W=!1){let k=40+Math.floor(m()*4),Q=c(n?[16767674,12174079,16565938,16773096]:[10215935,16765862,9093114,12118778,14808063]),G=qe(Q,n?.62+m()*.65:.57+m()*1.12);g.box(re(p,0,y/2),q,y,Y,G,k);let te=re(p,0,y);if(g.box(te,q+.2,.54,Y+.22,D),m()<.55&&g.box(re(te,0,2),q*.61,4,Y*.65,B),m()<.69){let ie=c([R,h,qe(2733823,4),N]);g.box(re(te,0,-.55),q+.15,.27,Y+.16,ie,-1,!1),m()<.41&&g.box(re(p,q*.47,y*.5,Y*.504),.2,y,.21,ie)}if(y>37&&m()<.7){let ie=9+m()*22;g.beam(te,re(te,0,ie),.54,B,5,.11),g.box(re(te,0,ie),.47,.41,.46,R),L.flare(re(te,0,ie),qe(R,.6),7)}if(!W){for(let ie of[-.47,.47])g.box(re(p,q*ie,y*.5,Y*.5),.4,y,.6,B);for(let ie=8+m()*6;ie<y;ie+=9+m()*8)g.box(re(p,0,ie),q+.4,.37,Y+.39,B)}}function S(p,q){let y=s(p);if(y===2||!n&&y===4||n&&(y===1&&q<0||y===3&&q<0))return;let Y=y===3||n&&y===4,W=Tl(r(p,q*(Y?23:14+m()*3)),q<0?Math.PI/2:-Math.PI/2),k=15+m()*6,Q=10+m()*12,G=Y?7+m()*12:n?10+m()*34:15+m()*(y===1?104:60);if(v(re(W,0,0,-Q/2),k,G,Q),Y){for(let Me=0;Me<4;Me++)g.box(re(W,-6+Me*4,1.9,.22),3.7,3.8,.16,c([D,u,B]));return}g.box(re(W,0,2.45,.12),k+.1,4.9,.3,D);let te=c([16767916,11984127,16770013,16769967,14809343]),ie=c(n?[45,46,47]:[45,46,47,48]);g.face(re(W,0,1.759,.32),k-.08,3.14,qe(te,n?1.1:1.58+m()),ie);for(let Me of[-.49,-.223,.21,.49])g.box(re(W,Me*k,1.71,.48),.17,3.14,.38,D);g.box(re(W,0,3.42,.76),k,.27,1.82,B);let Ie=16+Math.floor(m()*16);if(g.face(re(W,0,4.65,.62),k-.5,2.32,qe(16777215,n?.88:1.34),Ie),g.box(re(W,0,3.25,1.37),k*.9,.047,.07,qe(te,2.43)),m()<.69){let Me=Math.floor(m()*16),M=5+m()*9,Ye=re(W,k*.39,M*.5+5.45,1.4);g.box(Ye,.58,M,2.84,B);let Fe=Tl(Ye,q<0?-Math.PI/2:Math.PI/2);g.face(re(Fe,0,0,.31),2.79,M-.07,qe(16777215,n?1.25:2.62),Me),g.face(Tl(re(Fe,0,0,-.31),Math.PI),2.79,M-.07,qe(16777215,2.2),Me),L.flare(re(Fe,0,0,.6),qe(gc[Me%12],n?.22:1.34),9,M*1.6),g.box(re(W,k*.39,M*.5+5.45,2.91),.39,M,.09,qe(gc[Me%12],3.4))}if(m()<.32){let Me=16+Math.floor(m()*16);g.box(re(W,0,10,.22),k*.94,5.53,.56,D),g.face(re(W,0,10,.55),k*.92,5.23,qe(16777215,2.3),Me)}}function F(p,q){let y=r(p),Y=q===32;for(let W of[-1,1])g.box(re(y,W*9.45,3.6),.46,7.2,.68,B),g.box(re(y,W*9.45,4,.35),.14,5.83,.08,Y?R:h);if(g.box(re(y,0,7.5),19.5,Y?2.92:2.51,1.05,D),g.box(re(y,0,6),19.5,.09,1.05,Y?R:h),Y){g.face(re(y,0,7.5,.57),11.2,2.71,[2.9,2.9,2.9],q);for(let W of[-1,1]){for(let k=0;k<5;k++)g.face(re(y,W*(6.1+k*.69),7.55,.56),.39,2.25,R);L.flare(re(y,W*7.5,7.55,.9),qe(R,.3),10)}}else for(let W of[-1,1])g.face(re(y,W*4.43,7.49,.57),8.64,2.25,[1.31,1.47,1.49],q)}function _(p,q){let y=r(p,9.66*q),Y=re(y,0,8.36),W=re(Y,-3.9*q,.8);g.beam(y,Y,.121,B,7,.074),g.beam(Y,W,.083,u,5,.064),g.beam(re(Y,0,-.92),re(Y,-2*q,.41),.05,u),g.box(W,1.15,.17,.46,B);let k=q<0&&s(p)!==2?n?N:qe(16764569,5.6):h,Q=re(W,0,-.114);g.box(Q,.97,.082,.36,k),L.flare(Q,qe(k,.57),5.4),L.flare(Q,qe(k,.51),7,.38),L.flare(re(Q,0,-2.2),qe(k,.042),6,9),m()<.46&&(g.box(re(y,0,3,.1),1.1,1.4,.12,B),g.face(re(y,0,3,.177),.95,1.27,qe(9555946),c([7,10,13])))}function A(p,q,y){let Y=s(p),W=!n&&Y===4,k=(G,te,ie,Ie,Me,M=-1)=>g.quad(r(p,G*y,te),r(q,G*y,te),r(q,ie*y,Ie),r(p,ie*y,Ie),Me,M);k(8.72,-.65,8.72,.19,u),k(8.72,.19,17,.19,B),W?(k(9,0,9,5.3,qe(5525317)),k(9,5.3,6,7.6,3750980),k(6,7.6,0,7.6,1513761),k(8.95,.07,8.95,1,D),k(8.946,.94,8.946,1.18,N),k(8.95,2.86,8.95,3.21,11758388),k(8.95,3.22,8.95,3.29,h),k(6.02,7.56,6.25,7.43,N),k(2,7.56,2.25,7.56,B),g.box(r(p,y*8.94,3),.085,5.39,.085,D),g.box(r(p,y*4,7.45),7.74,.26,.22,B),Math.floor(p/4)%2===0&&(g.box(r(p,y*3.7,7.13),.33,.18,3.54,h),L.flare(r(p,y*3.7,7),qe(h,.32),5))):(k(8.84,0,8.84,.49,Y===2?u:B),k(8.84,.49,9.14,.49,u),k(8.82,.37,8.82,.41,Y===2?h:u),(Y===2||Y===3||n&&Y===1)&&(g.box(r(p,y*8.98,.86),.122,.86,.15,B),k(8.93,.82,8.93,.9,u),k(8.93,1.18,8.93,1.25,B)));let Q=y<0?qe(9033983,2.41):R;g.box(r(p,8.78*y,.27),.053,.134,.62,Q),ld(g,L,e,p,q,y)}function z(p){let q=n?14246198:7903150,y=n?N:h;for(let Y of[-1,1]){let W=r(p,Y*10),k=re(W,-Y*1.46,37);g.beam(re(W,0,-3),k,1.52,q,8,.8),g.beam(re(W,0,0,1.51),re(k,0,0,.85),.083,y),g.box(k,1.39,1.36,1.42,q),g.box(re(k,0,.85),.38,.55,.41,R),L.flare(re(k,0,1),R,6);for(let Q=1;Q<=8;Q++)for(let G of[-1,1]){let te=r(p+G*(Q*8+5),10*Y,.45),ie=re(k,0,(Q-8)*2.92);g.beam(te,ie,.109,u,4),g.beam(re(te,-Y*.12),re(ie,-Y*.1),.033,n?N:qe(6533119,2.5),3)}}for(let Y of[12,33])g.box(r(p,0,Y),18.25,1.46,1.6,q),g.box(r(p,0,Y-.66,.83),17,.13,.14,y)}function X(p){let q=Tl(r(p),.26);g.box(re(q,0,8.3),53,1.51,8.4,B),g.box(re(q,0,9.3),53,.59,8.5,u),g.box(re(q,0,7.53),51,.18,8.2,D);for(let y of[-1,1])g.box(re(q,11.7*y,4),2,8,5.65,B),g.box(re(q,5*y,7.28),4,.25,.64,h),L.flare(re(q,5*y,7.1),qe(h,.4),5);g.face(re(q,0,8.61,4.28),8,1.99,[1.4,1.4,1.4],33);for(let y=0;y<2;y++)for(let Y=-3;Y<=3;Y++)g.box(re(q,Y*5,10.1,(y-.5)*8.3),.09,1.62,.09,u);g.box(re(q,0,10.88,4.16),48,.11,.15,B)}function O(p){let q=re(p,m()*2-1,6+m()*6,m()-.5);g.beam(p,q,.28,5650475,7,.155);for(let y=0;y<12;y++){let Y=Tl(q,y*2.4),W=2.4+m()*2,k=m()*2+.33,Q=1.2+m()*2,G=c([2046262,2177072,3554341,1516840]);for(let te=0;te<5;te++){let Me=function(M,Ye){return re(Y,M*W,k*M*2.6-(Q+k)*M*M-Ye*Ye*.14,Ye*.59*Math.sin(M*3.14))},ie=te/5,Ie=(te+1)/5;for(let M of[-1,1])g.quad(Me(ie,0),Me(Ie,0),Me(Ie,M),Me(ie,M*.73),qe(G,.7+te*.1))}}}function x(p){let q=n?11485475:9124137;g.box(re(p,0,12),2.33,24,2.33,q),g.box(re(p,0,26.5),.83,8,.83,q),g.box(re(p,3,23),31,.88,1.54,q),g.box(re(p,-9,22),4.05,2,2.08,u);for(let y of[18,-12])g.beam(re(p,y,23.5),re(p,0,30.5),.12,B);g.beam(re(p,13,23),re(p,13,15),.074,D),g.box(re(p,13,14.5),1.4,.81,.91,q),L.flare(re(p,0,30.7),R,5)}I(null,()=>{let p=e.pts.filter((Y,W)=>W%12===0);for(let Y of e.cuts)for(let W=0;W<Y.span;W+=12)p.push(Y.at(W));for(let Y=-410;Y<1400;Y+=43)for(let W=-853;W<=735;W+=44){if(m()<.39)continue;let k=Y+m()*12,Q=W+m()*10,G=1/0;for(let ie of p)G=Math.min(G,(k-ie.x)**2+(Q-ie.z)**2);if(G>325*325||G<3844||n&&(k<0||Q<-400||m()<.41)||!n&&Q<-300&&k>510&&k<930)continue;let te=15+Math.pow(m(),2)*(n?72:169);v(ti(k,-4,Q),19+m()*23,te,17+m()*23,!0)}let q=r(n?345:207,n?88:-63),y=n?u:qe(16728359,1.8);for(let Y of[-1,1])for(let W of[-1,1]){g.beam(re(q,Y*13,0,W*13),re(q,Y*3.3,68,W*3.3),1.1,y,6,.51);for(let k=0;k<7;k++){let Q=13-k*1.36,G=Q-1.36,te=k*9.7;g.beam(re(q,Q*Y,te,W*Q),re(q,-G*Y,te+9.7,W*G),.27,y,4),g.beam(re(q,Q*Y,te,W*Q),re(q,Y*G,te+9.7,-W*G),.27,y,4)}}g.box(re(q,0,68),12,5,12,B),g.box(re(q,0,69),12.2,1.1,12.2,h),g.beam(re(q,0,70),re(q,0,108),3.1,y,8,.38);for(let Y=76;Y<105;Y+=8)g.box(re(q,0,Y),2.2,1.88,2.2,h);L.flare(re(q,0,108),R,9)});let ae=a/Math.ceil(a/80),ee=ae/20;for(let p=0;p<Math.ceil(a/80);p++)I((p+.5)*ae,()=>{for(let q=0;q<20;q++){let y=p*ae+q*ee,Y=y+ee,W=s(y);for(let k of[-1,1])if(!Ro(e,y,k,4)&&(A(y,Y,k),!Ro(e,y,k,22))){if(q%5===0&&S(y,k),(p*20+q)%7===1&&(n||W!==4)&&_(y,k),(n||W!==4)&&W!==2&&q%5===3){if(n&&W!==3)O(r(y,k*12));else if(W!==3){let Q=r(y,k*10.45);g.box(re(Q,0,.62),.64,1.26,.69,u),g.box(re(Q,0,1.22),.69,.22,.71,D),g.box(re(Q,0,.88,.362),.47,.29,.04,h)}}if(W===3&&q%3===0){let Q=r(y,k*(13+m()*3));for(let G=0;G<1+m()*2;G++){let te=Tl(re(Q,0,1.26+2.52*G),-k*Math.PI/2),ie=c([9783086,3494769,3234646,10380358]);g.box(te,10.9,2.46,2.51,qe(ie,.42)),g.face(re(te,0,0,1.264),10.85,2.43,qe(ie,n?1.52:.89),50+G%2);for(let Ie of[-5.42,5.42])for(let Me of[-1,-.38,.38,1])g.box(re(te,Ie,0,Me),.18,2.45,.058,u)}}}}e.cuts.some(q=>p*ae>q.s-28&&p*ae<q.end+28)||(s(p*ae)===3&&x(r(p*ae,(p%2?1:-1)*22)),(s(p*ae)===0&&p===2||s(p*ae)===5&&p%3===0)&&X(p*ae))});return I(null,()=>{F(11,32);for(let p of[.094,.233,.415,.701,.916])e.cuts.some(q=>p*a>q.s-16&&p*a<q.end+16)||F(p*a,34+Math.floor(m()*4));for(let p of e.towers)z(p);nd(l,g,L,e)}),{road:H,sky:Z,chunks:E,glowMat:f,update(p,q){for(let y of E){let Y=$t(y.s-q,a),W=y.blocks.geometry.boundingSphere;y.blocks.visible=Y>-143&&Y<426||W.center.distanceToSquared(p.position)<(W.radius+127)**2,y.lights&&(y.lights.visible=y.blocks.visible)}},dispose(){for(let p of $)p.dispose()}}}var md="./assets/shops.png";var od="./assets/offices.png";function $d(l,e){l.position.set(e.x,e.y,e.z),l.rotation.y=e.yaw}function JZ(l){let e=yt(1024,512,(t,i,n)=>{let a=t.createLinearGradient(0,0,0,512);for(let[r,s]of[[0,"#b7d4f1"],[.25,"#627696"],[.49,l?"#ffab66":"#233449"],[.54,"#35475a"],[1,"#080711"]])a.addColorStop(r,s);t.fillStyle=a,t.fillRect(0,0,i,n);for(let r=0;r<37;r++){t.fillStyle=["#071222","#16233a","#202f48","#0d1a2b"][r%4];let s=r*i/37,m=55+Math.sin(r*63.9)*53+Math.cos(r*4)*40;t.fillRect(s,246-m,26,m+18),t.fillStyle=["#fa234a","#fffdec","#5cd9ff","#e7f9ff"][r%4],r%3&&t.fillRect(s,243-m,4,m+11);for(let c=0;c<m/8;c++)c%3&&t.fillRect(s+4,251-8*c,20,3)}t.fillStyle="white";for(let r=0;r<6;r++)t.fillRect(40+r*172,90,21,115);t.fillRect(621,95,236,42),t.fillRect(52,131,213,19)});return e.mapping=qn,e}var Sc=class{constructor(e){let t=this.renderer=new vc({canvas:e,alpha:!1,antialias:!1,powerPreference:"high-performance"});t.autoClear=!1,t.info.autoReset=!1,this.fx=new Dc,this.noise=V6(),this.ready=Promise.all([md,od].map(async i=>{let n=await new Xa().loadAsync(i);return n.colorSpace=Qt,n.wrapS=n.wrapT=Gi,n.anisotropy=8,n})).then(i=>{this.facades=i}),this.cameras=[new vt(57,1,.06,1200),new vt(57,1,.06,1200)],this.mirror=new vt,this.photoCam=new vt(40,1,.05,1200),this.view=0}build(e){this.race=e;let t=e.track,i=t.id;if(this.scene&&this.day===i)return;this.scene&&this.dispose(),this.day=i,this.rigs=[];let n=this.scene=new pa,a=this.city=cd(n,t,this.noise,this.facades);i&&this.bakeSun(),this.items=ad(n,t),n.environment=JZ(i),n.environmentIntensity=i?1.12:1.37,n.add(new xa(i?16772570:13034239,3024699,i?1.48:.87));let r=new yl(i?16757876:11853823,i?3.4:2.73);r.position.set(5,8,-3),n.add(r);let s=new yl(i?16750424:16747366,1.72);s.position.set(-6,3,2),n.add(s);let m=new yl(15134207,1.06);m.position.set(1,1,5),n.add(m),this.bikes=e.players.map(c=>{let o=C6(c.id,a.glowMat,i);o.spray=T6(),o.root.add(o.spray);let $=o.lamp=new Ln(13495039,6,5,1.63);return o.root.add($),o.tail=new Ln(16711698,.38,1.37),o.lean.add(o.tail),o.tail.position.set(0,.84,1.14),n.add(o.root),o}),this.cars=e.cars.map((c,o)=>{let $=id(a.glowMat,o);return n.add($),$}),this.rain=x6(),n.add(this.rain),this.markers=[]}bakeSun(){let{scene:e,renderer:t,city:i}=this,n=new Ci(-770,770,330,-330,1,2800);n.position.set(746,392,-1430),n.lookAt(284,-14,-30),n.updateMatrixWorld();let a=Math.min(4096,t.capabilities.maxTextureSize),r=this.shadows=new Xt(a,a/2);r.depthTexture=new Ll(a,a/2);let s=[];e.traverse(c=>{(c===i.sky||c===i.road||c.material===i.glowMat)&&(c.visible=!1,s.push(c))}),e.overrideMaterial=new Mn({side:dt}),t.setRenderTarget(r),t.clear(),t.render(e,n),t.setRenderTarget(null),e.overrideMaterial.dispose(),e.overrideMaterial=null,s.forEach(c=>c.visible=!0);let m=i.road.material.uniforms;m.shadeMap.value=r.depthTexture,m.sunMatrix.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)}dispose(){for(let t of this.rigs)t?.rear.dispose();this.shadows?.dispose(),this.shadows=null,this.city.dispose(),this.scene.environment.dispose();let e=new Set;this.scene.traverse(t=>{t.geometry&&e.add(t.geometry),t.material&&(e.add(t.material),t.material.map&&e.add(t.material.map),t.material.bumpMap&&e.add(t.material.bumpMap))}),e.forEach(t=>t.dispose())}resize(e,t,i,n,a=1){let r=Math.min(window.devicePixelRatio||1,2),s=Math.min(r,[1280,1920,2560][n]/e,[810,1200,1600][n]/t)*a,m=this.w=Math.max(2,Math.floor(e*s/i)),c=this.h=Math.floor(t*s);this.renderer.setSize(m*i,c,!1),this.fx.size(m,c,n),this.quality=n}update(e){let{players:t,cars:i,track:n}=this.race,a=this.city.road.material.uniforms;a.clock.value=e,t.forEach((r,s)=>{let m=this.bikes[s],c=n.onLine(r.s,r.x,r.y,r.cut);$d(m.root,c),m.root.rotation.y-=at(r.dx/(r.v+8),-.34,.34)+r.slide*.27,m.root.rotation.order="YXZ",m.root.rotation.x=r.pitch,m.animate(r,e);let o=Math.sin(r.s*.2244);m.lamp.position.set(1.6*o,2.86,1+o),m.lamp.intensity=this.day?4:7.1+4.1*o,m.tail.intensity=r.brake?1.01:.23,a.bikes.value[s].set(c.x,c.z,-c.sn,-c.c),a.brakes.value.setComponent(s,r.brake?1:.08);let $=!this.day&&n.area(r.s)===4,d=m.spray.material.uniforms;d.clock.value=e,d.power.value=r.y>.08?0:Math.min(1,r.v/38)*(r.drift?1.9:$||this.day?0:1),d.sparks.value=2.3*r.hit,m.spray.visible=d.power.value+d.sparks.value>.01}),i.forEach((r,s)=>$d(this.cars[s],n.at(r.s,r.x)))}draw(e,t,i=0,n=null){let{scene:a,renderer:r,fx:s,city:m,mirror:c,race:o,w:$,h:d}=this,{track:f,players:H,cars:Z,mode:B}=o;this.update(e),r.info.reset(),r.setRenderTarget(null),r.clear();for(let u=0;u<(n?1:B);u++){let D=n?n.focus:u,h=H[D],R=n?this.photoCam:this.cameras[D],N=H[1-D],E=B===2,g=h.v/88,L=h.lean,I=!n&&this.view===2&&i===0,v=m.road.material.uniforms;this.items(h,e);let S=this.view===1,F=(.004*g*g+h.hit*.13+h.landing*.16)*(Math.sin(e*126)+Math.cos(e*43)),_=(S?3.27:4.67)+(E?.24:0)+.13*g,A=1-Math.pow(1-at(i,0,1),3),z=h.cut?h.cut.span/h.cut.length:1,X=f.onLine(h.s-(_-A*2.98)*z,h.x*(1-.022*A)-h.dx*.031+(D?-1:1)*A*2.55,(S?1.38:1.93)+F+.19*g-A*.87+h.y*.92,h.cut),O=f.onLine(h.s+Zr(10.6,.31,A)*z,h.x*.958+h.dx*.061,.67+A*.26+h.y*.72,h.cut);if(I){let k=h.x+.69*Math.sin(L),Q=1.45-.24*L*L+h.y+F*.36;X=f.onLine(h.s+.33*z,k,Q,h.cut),O=f.onLine(h.s+11.3*z,h.x+h.dx*.09,Q-.87+h.pitch*3.1,h.cut)}R.position.set(X.x,X.y,X.z),R.aspect=$/d;let x=(E?65:NZ($/d))+(S?2.5:0)+g*7+(h.boosting?6.9:0)-A*10;if(I&&(x=67+5*g+(h.boosting?5:0)+(E?6:0)),R.fov=R.userData.first!==I?x:Hi(R.fov,x,7,t),R.userData.first=I,R.updateProjectionMatrix(),R.up.set(0,1,0),R.lookAt(O.x,O.y,O.z),R.rotateZ(-L*(I?.235:.098)+F*(I?.068:.15)),n){let k=f.onLine(h.s,h.x+Math.sin(L)*.57,.805+h.y,h.cut),Q=n.yaw+k.yaw,G=3.54*Math.cos(n.pitch),te=G*Math.sin(Q),ie=G*Math.cos(Q),Ie=k.c*te-k.sn*ie,Me=Math.max(.21,(h.cut?h.cut.wide-.19:8.41)-Math.sign(Ie)*(h.x-(h.cut?.lane||0))),M=Math.max(0,Math.abs(Ie)-Me)*Math.sign(Ie);R.position.set(k.x+te-M*k.c,k.y+3.54*Math.sin(n.pitch),k.z+ie+M*k.sn),R.lookAt(k.x,k.y,k.z),R.fov=n.fov,R.updateProjectionMatrix()}R.updateMatrixWorld(),m.update(R,h.s);let ae=new K(0,1,0).applyQuaternion(R.quaternion);c.copy(R),c.position.y*=-1;let ee=R.getWorldDirection(new K);ee.y*=-1,ee.add(c.position),c.up.set(ae.x,-ae.y,ae.z),c.lookAt(ee),c.updateMatrixWorld(),v.matrix.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);let p=k=>{let Q=$t(k.s-h.s,f.len);return Q>-20&&Q<238},q=0;for(let k=0;k<Z.length&&q<5;k++){let Q=Z[k],G=$t(Q.s-h.s,f.len);if(G<-13||G>112)continue;let te=f.at(Q.s,Q.x);v.traffic.value[q++].set(te.x,te.z,-te.sn,-te.c)}for(;q<5;q++)v.traffic.value[q].set(9999,9999,0,1);Z.forEach((k,Q)=>this.cars[Q].visible=p(k)),this.bikes[1-D].root.visible=p(N),this.bikes[D].root.visible=!0,m.road.visible=!1,this.rain.visible=!1,this.bikes.forEach(k=>{k.spray.visible=!1}),r.setRenderTarget(s.mirror),r.clear(),r.render(a,c),m.road.visible=!0,v.refl.value=s.mirror.texture,this.bikes.forEach((k,Q)=>k.spray.visible=k.spray.material.uniforms.power.value+H[Q].hit>.01),this.rain.visible=!this.day&&f.area(h.s)!==4;let y=this.rain.material.uniforms;if(y.clock.value=e,y.wind.value.set(X.sn*h.v,0,X.c*h.v),I){this.rigs[D]||(this.rigs[D]=td(this.day,D),a.add(this.rigs[D].rig));let k=this.rigs[D];if(e>=k.nextFrame||e<k.nextFrame-.3||t===0){let Q=f.onLine(h.s-16*z,h.x,1.09+h.y,h.cut),G=k.rearCam;G.position.copy(R.position),G.lookAt(Q.x,Q.y,Q.z),this.bikes[D].root.visible=!1;let te=ie=>{let Ie=$t(ie.s-h.s,f.len);return Ie<3&&Ie>-125};this.bikes[1-D].root.visible=te(N),Z.forEach((ie,Ie)=>this.cars[Ie].visible=te(ie)),this.rain.visible=!1,v.rear.value=!0,r.setRenderTarget(k.rear),r.clear(),r.render(a,G),v.rear.value=!1,this.rain.visible=!this.day&&f.area(h.s)!==4,this.bikes[D].root.visible=!0,this.bikes[1-D].root.visible=p(N),Z.forEach((ie,Ie)=>this.cars[Ie].visible=p(ie)),k.nextFrame=e+1/([7,12,20][this.quality]/(E?1.5:1))}this.bikes[D].lean.visible=!1,this.bikes[D].spray.visible=!1,this.rigs[D].update(R,h,e)}r.setRenderTarget(s.main),r.clear(),r.render(a,R),I&&(this.bikes[D].lean.visible=!0,this.rigs[D].rig.visible=!1),s.show(r,$*u,0,$,d,n?{v:0,boosting:!1,hit:0}:h,e,this.day||f.area(h.s)===4?1:0);let Y=f.onLine(N.s,N.x,2.05+N.y,N.cut),W=new K(Y.x,Y.y,Y.z).project(R);this.markers[D]=p(N)&&W.z<1&&W.z>0&&Math.abs(W.x)<.96&&N.s>h.s+.5?W:null}}};function NZ(l){return at(58-(l-1.55)*10,46,62)}var wc=class{on=!0;init(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-12,t.ratio.value=5,t.connect(e.destination),this.master=e.createGain(),this.master.gain.value=this.on?.66:0,this.master.connect(t),this.road=e.createGain(),this.road.gain.value=0,this.road.connect(this.master);let i=e.createBuffer(1,e.sampleRate*3,e.sampleRate),n=i.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=Math.random()*2-1;this.noise=i,this.wind=this.air("lowpass",1200),this.rain=this.air("bandpass",4500),this.nitro=this.air("bandpass",800),this.tires=this.air("bandpass",1700),this.motors=[0,1].map(a=>{let r=e.createStereoPanner(),s=e.createGain(),m=e.createBiquadFilter();m.type="lowpass",m.Q.value=.71,m.connect(s),s.connect(r),r.connect(this.road),s.gain.value=.03;let c=[1,.5,2.008].map((o,$)=>{let d=e.createOscillator(),f=e.createGain();if($)d.type=$===1?"triangle":"sawtooth";else{let H=new Float32Array(20),Z=Float32Array.from([0,.87,.6,.19,.32,.1,.13,.081,.15,.07,.057,.046,.041,.039,.033,.032,.028,.024,.018,.015]);d.setPeriodicWave(e.createPeriodicWave(H,Z))}return f.gain.value=[.77,.49,.14][$],d.connect(f),f.connect(m),d.start(),{osc:d,f:o}});return{pan:r,vol:s,filter:m,pipes:c,gear:1}})}air(e,t){let i=this.ctx,n=i.createBufferSource(),a=i.createBiquadFilter(),r=i.createGain();return n.buffer=this.noise,n.loop=!0,a.type=e,a.frequency.value=t,a.Q.value=.6,r.gain.value=0,n.connect(a),a.connect(r),r.connect(this.road),n.start(),{g:r,filter:a}}set(e){this.on=e,this.ctx&&this.master.gain.setTargetAtTime(e?.66:0,this.ctx.currentTime,.025)}pip(e=750,t=.09,i=.071,n=e){if(!this.ctx||!this.on)return;let a=this.ctx,r=a.currentTime,s=a.createOscillator(),m=a.createGain();s.frequency.value=e,s.frequency.exponentialRampToValueAtTime(n,r+i),m.gain.setValueAtTime(1e-4,r),m.gain.linearRampToValueAtTime(t,r+.009),m.gain.exponentialRampToValueAtTime(1e-4,r+i),s.connect(m),m.connect(this.master),s.start(r),s.stop(r+i+.02)}impact(e=1){if(!this.ctx||!this.on)return;let t=this.ctx,i=t.currentTime,n=t.createGain(),a=t.createBiquadFilter(),r=t.createBufferSource();r.buffer=this.noise,r.connect(a),a.type="lowpass",a.frequency.value=2600,a.frequency.exponentialRampToValueAtTime(160,i+.31),a.connect(n),n.connect(this.master),n.gain.value=.64*e,n.gain.exponentialRampToValueAtTime(.001,i+.35),r.start(i),r.stop(i+.36),this.pip(126,.33*e,.233,39)}quiet(){this.road&&this.road.gain.setTargetAtTime(0,this.ctx.currentTime,.046)}play(e,t){if(!this.ctx)return;let i=this.ctx,n=i.currentTime,{mode:a,track:r,players:s}=e,m=(f,H,Z=.04)=>f.setTargetAtTime(H,n,Z);m(this.road.gain,1,.09);let c=0,o=0,$=0,d=0;s.forEach((f,H)=>{let Z=this.motors[H],B=Xn(f),u=H&&a===1?.65*Math.max(0,1-Math.abs($t(f.s-s[0].s,r.len))/50):a===1?1:.68,D=B.rpm+(t?.052+.05*Math.sin(n*7+H*3):0),h=31+D*(H?342:329)+Math.sin(n*42)*2.5;Z.pipes.forEach(({osc:R,f:N})=>m(R.frequency,h*N,.037)),m(Z.filter.frequency,395+D*1262+(f.acc>0?586:0),.056),m(Z.vol.gain,(f.acc>0?.257:.138)*u),m(Z.pan.pan,a===2?H?.61:-.61:H?at((f.x-s[0].x)*.12,-.89,.89):0),B.gear!==Z.gear&&f.acc>1&&(this.pip(87,.115*u,.12,42),Z.vol.gain.setValueAtTime(.056*u,n)),Z.gear=B.gear,H<a&&(c=Math.max(c,f.v/91),f.boosting&&(o=1),$=Math.max($,f.air?0:f.drift?.6+f.v/130:f.brake?f.v/98:Math.abs(f.lean)*.25),!r.id&&r.area(f.s)!==4&&(d=.026))}),m(this.rain.g.gain,d,.23),m(this.wind.g.gain,.016+.238*c**2),m(this.wind.filter.frequency,235+1126*c),m(this.nitro.g.gain,o*.148,.119),m(this.nitro.filter.frequency,300+o*1800,.26),m(this.tires.g.gain,.104*$)}};var Nt=l=>document.querySelector(l),xn=l=>{if(!l)return"00:00.000";let e=t=>String(Math.floor(t)).padStart(2,"0");return e(l/60)+":"+e(l%60)+"."+String(Math.floor(l*1e3)%1e3).padStart(3,"0")};function dd(l){let{mode:e,track:t,players:i}=l,n=t.minimap(170,118),a=Nt("#meters");Nt("#hud").classList.toggle("split",e===2),a.innerHTML="",Nt("#count").innerHTML="";let r=i.slice(0,e).map((m,c)=>{let o=document.createElement("div");o.className="rider",o.innerHTML=`
    <div class="rank">
      <label>P${c+1}</label><div><strong class="place">1</strong><b>/ 2</b></div>
      <aside><span>圈数</span><div><strong class="lap">1</strong><b>/ ${l.laps}</b></div></aside>
    </div>
    <div class="time"><em>比赛用时</em><strong>00:00<i>.000</i></strong></div>
    <div class="radar">
      <svg viewBox="0 0 170 118"><path d="${n.line}"/><path d="${n.line}"/><path d="${n.branches}" stroke="#43ffcf" stroke-width="2.4"/>
       <circle r="5.8" fill="${c?"#ff2341":"#3cbaff"}"/><circle r="6.4" fill="${c?"#3cbaff":"#ff2341"}"/>
      </svg><label></label>
    </div>
    <div class="spd">
      <div class="speed"><strong>000</strong><aside><b>1</b><label>KM/H</label></aside></div>
      <div class="tach"><i></i></div>
      <div class="nitro"><span>N₂O</span><div class="tank"><i></i></div><div class="tank"><i></i></div><b>1</b></div>
    </div>
    <div class="marker" hidden style="--team:${c?"#ff2341":"#3cbaff"}"><b>${e===1?"CPU":c?"P1":"P2"}</b></div>
    <div class="status" hidden></div>
    <div class="corner" hidden><b></b><strong></strong><span></span><small></small></div>
   `,a.append(o);let $=A=>o.querySelector(A),d=$(".place"),f=$(".lap"),H=$(".time strong"),Z=o.querySelectorAll("circle"),B=$(".radar label"),u=$(".speed strong"),D=$(".speed b"),h=$(".tach i"),R=$(".marker"),N=$(".status"),E=$(".corner"),g="",L=o.querySelectorAll(".tank i"),I=$(".nitro b"),[v,S,F,_]=E.children;return A=>{let z=i[1-c];d.textContent=l.rank(m),f.textContent=Math.min(m.lap+1,l.laps);let X=xn(m.finish||l.time);H.innerHTML=X.slice(0,5)+"<i>"+X.slice(5)+"</i>",[z,m].forEach((y,Y)=>{let[W,k]=n.point(y.finish?0:y.s,y.cut);Z[Y].setAttribute("cx",W),Z[Y].setAttribute("cy",k)}),B.textContent=t.areas[t.area(m.s)];let O=Xn(m);u.textContent=Math.round(3.6*m.v).toString().padStart(3,"0"),D.textContent=O.gear,h.style.transform="scaleX("+O.rpm+")",h.style.background=O.rpm>.92?"var(--red)":"white",L.forEach((y,Y)=>{let W=at(2*m.tank-Y,0,1);y.style.transform="scaleX("+W+")",y.parentNode.classList.toggle("full",W===1)}),I.textContent=Math.floor(m.tank*2),R.hidden=!A||z.finish>0,A&&(R.style.left=(A.x+1)*50+"%",R.style.top=(1-A.y)*50+"%");let x=m.finish?l.rank(m)===1?"率先冲线":"完成比赛":m.recent>l.time?"单圈  "+xn(m.times.at(-1)):m.pickup>0&&m.tank===1?"氮气已满":m.pickup>0&&!m.filled?"氮气瓶  +½ 格":m.air?"腾空飞跃":m.drift?m.tank===1?"漂移过弯":"漂移充能":m.bonus>0?"极限超车  +18%":m.boosting?"氮气加速":m.cut?"近道行驶":m.draft?"尾流充能":"";x!==g&&(N.hidden=!x,N.textContent=x,g=x);let ae=t.nextTurn(m.s,m.cut),ee=t.cuts.find(y=>!m.cut&&$t(y.s-m.s,t.len)>0&&$t(y.s-m.s,t.len)<Math.min(139,m.v*1.95)),p=ee||ae,q=p?$t(p.s-m.s,t.len):1/0;if(E.hidden=m.v<8||!!m.finish||q>at(m.v*2.32,52,193)||q<-30,!E.hidden){let y=!ee&&Math.abs(ae.angle)>2.45,Y=ee?0:Math.round(Math.sqrt(ae.r*(t.id?9.8:12.4)/(t.id?.093:.125))*3.6/5)*5;E.className="corner "+(ee?"cut":y?"hair":"turn")+(q>0&&!ee?" flash":""),v.textContent=p.side>0?"›››":"‹‹‹",S.textContent=(p.side>0?"右":"左")+(ee?"侧近道":y?"发卡弯":ae.r<=50?"急弯":"弯"),F.textContent=q>0?Math.ceil(q/5)*5+" M":"入弯",_.textContent=ee||Y>290?"":Y+" KM/H"}}}),s=null;return(m,c)=>{Nt("#hud").classList.toggle("helmet",m.view===2),c!==s&&(Nt("#count").innerHTML=c?"<span>"+c+"</span>":"",s=c),r.forEach((o,$)=>o(m.markers[$]))}}var jo=[Qc(0),Qc(1)],qt=new wc,ho=["标准跟车","近景跟车","第一人称"],_e={map:0,mode:1,laps:2,sound:!0,quality:gl?1:2,view:0,difficulty:1,bests:{}};try{let l=JSON.parse(localStorage.getItem("redline.v1")||"{}");Object.assign(_e,l,{bests:{}},JSON.parse(localStorage.getItem("redline.v2")||"{}"))}catch{}function go(){try{localStorage.setItem("redline.v2",JSON.stringify(_e))}catch{}}var ft="home",il="",Tt,Ge,Io,Bi=0,po=0,Mc=0,lr=0,rr=0,fd=0,vo=0,ud,sr=1,Tn=0,Fi=l=>document.getElementById(l),gt=(l,e=!0)=>Fi(l).hidden=!e,Gl=new Set,cr=new Set;function kc(){Gl.clear(),cr.clear()}function Zd(l){ft==="race"&&!Gl.has(l)&&cr.add(l),Gl.add(l)}var jt=null,zn=l=>'<svg><use href="#'+l+'"/></svg>';function Do(l){clearTimeout(ud),Nt("#toast").textContent=l,gt("toast"),ud=setTimeout(()=>gt("toast",!1),1650)}function Ei(){jo.forEach(l=>{let e=Fi(l.id?"coast":"harbor"),t=_e.map===l.id;e.setAttribute("aria-pressed",t),e.innerHTML=`<span class="level l${l.level}">${Lo[l.level]}</span><i class="chosen">✓</i>
     <strong>${l.name}</strong><small>${(l.len/1e3).toFixed(2)} KM <i></i>${zn(l.id?"sun":"rain")}${l.clock}</small>`}),gt("rival",_e.mode===1),gt("local",_e.mode===2),Nt("#rival").innerHTML="电脑对手 <b>"+["新手","标准","专家"][_e.difficulty]+"</b>"+zn("right"),["solo","duo"].forEach((l,e)=>{Fi(l).classList.toggle("selected",_e.mode===e+1),Fi(l).setAttribute("aria-pressed",_e.mode===e+1)}),Nt("#laps span").textContent=_e.laps+" 圈",Nt("#sound").innerHTML=zn(_e.sound?"volume":"mute"),Nt("#sound").setAttribute("aria-pressed",!!_e.sound),qt.set(_e.sound),go()}var mr=Nt("#showers"),Yl=mr.getContext("2d"),EZ=Array.from({length:175},()=>({x:Math.random(),y:Math.random(),z:.25+Math.random()*.75}));function SZ(l){let e=mr.width,t=mr.height;Yl.clearRect(0,0,e,t),Yl.lineWidth=.9;for(let i of EZ){let n=(i.y+l*.00113*i.z)%1.08-.04,a=(i.x+l*84e-6*i.z)%1.07-.05;Yl.strokeStyle="rgba(179,214,255,"+i.z*(.03+.19*a)+")",Yl.beginPath(),Yl.moveTo(a*e,n*t),Yl.lineTo(a*e+5*i.z,n*t+34*i.z),Yl.stroke()}}function Wl(){let{width:l,height:e}=On();mr.width=innerWidth,mr.height=innerHeight,Tt?.race===Ge&&Ge&&ft!=="home"&&(Tt.resize(l,e,jt?1:Ge.mode,_e.quality,jt?1:sr),jt?fr():(ft==="paused"||ft==="results")&&Tt.draw(rr,0,at((Bi-.8)/3.2,0,1)))}function Rd(){_e.view=(_e.view+1)%ho.length,Tt.view=_e.view,go(),Do(ho[_e.view])}function hd(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>Do("当前浏览器不支持全屏"))}function Kc(){if(_e.sound)try{qt.init()}catch{}}function Jo(){_e.sound=!_e.sound,Kc(),Ei(),ft!=="home"&&Do(_e.sound?"声音已开启":"声音已关闭")}function wZ(){_e.map=1-_e.map,Ei()}function _t(l,e){Fi(l).onclick=t=>{Fi(l).blur(),e(t)}}_t("sound",Jo);_t("fullscreen",hd);_t("solo",()=>{_e.mode=1,Ei()});_t("duo",()=>{_e.mode=2,Ei()});_t("laps",()=>{_e.laps=_e.laps%3+1,Ei()});_t("harbor",()=>{_e.map=0,Ei()});_t("coast",()=>{_e.map=1,Ei()});_t("rival",()=>{_e.difficulty=(_e.difficulty+1)%3,Ei()});_t("guide",()=>Ni("guide"));_t("config",()=>Ni("settings"));_t("stop",Yn);_t("start",$r);_t("switchView",Rd);document.addEventListener("click",l=>{l.target.closest("button")&&(Kc(),qt.pip(873,.064,.064,510))});function Ji(l,e,t=!1){return'<button id="'+l+'" class="'+(t?"primary":"action")+'">'+e+"</button>"}function dr(){il="",gt("shade",!1),Nt("#dialog").innerHTML=""}function nr(){il==="pause"?Id():il==="results"||il==="error"?ar():ft==="paused"?Ni("pause"):dr()}function Ni(l){il=l,gt("shade");let e="",t,i,n={xbtn:nr},a=(r,s,m,c=0)=>{let o="opt-"+s;n[o]=d=>{let f=d.detail&&Cn(d)[0]-Cn({clientX:Fi(o).getBoundingClientRect().left,clientY:Fi(o).getBoundingClientRect().top})[0]<Fi(o).offsetWidth*.33?-1:1,Z=((s==="soundOption"?Number(_e.sound):_e[s]-c)+f+m.length)%m.length;s==="soundOption"?Jo():_e[s]=Z+c,Tt&&(Tt.view=_e.view,s==="quality"&&(sr=1),(s==="quality"||s==="view")&&Wl()),Ei(),Ni(l)};let $=m[s==="soundOption"?Number(_e.sound):_e[s]-c];return'<div class="setting"><span>'+r+'</span><button id="'+o+'">'+zn("left")+$+zn("right")+"</button></div>"};if(l==="settings"){t="比赛设置",i="SETTINGS",e=a("画质","quality",["流畅","高清","极致"])+a("比赛视角","view",ho)+a("游戏音效","soundOption",["关闭","开启"]),ft==="home"&&(e+=a("比赛圈数","laps",["1 圈","2 圈","3 圈"],1),_e.mode===1&&(e+=a("对手难度","difficulty",["新手","标准","专家"])));let r=jo[_e.map],s=_e.bests[r.id];e+='<div class="info"><span>'+r.name+" · 最快单圈</span><b>"+(s?xn(s):"--:--.---")+"</b></div>"+Ji("ok","完成",!0),n.ok=nr}else if(l==="guide")t="操作指南",i="CONTROLS",e='<div class="keys">'+[["W","S","A D","左 Shift"],["↑","↓","← →","空格"]].map((r,s)=>"<section><b>P"+(s+1)+"</b>"+r.map((m,c)=>"<div>"+["油门","刹车","转向","氮气"][c]+"<kbd>"+m+"</kbd></div>").join("")+"</section>").join("")+"</div>",e+="<p>手机开赛自动横屏，点相机切换视角。单人可用任一组按键。双人共用键盘，P1 在左，P2 在右。提前减速，入弯时向弯内转向并点刹，保持转向即可漂移回能。</p><p>氮气存两格。每满一格，点按一次可加速约 2 秒。尾流、刹车、贴车超越和漂移都能充能。蓝色氮气瓶补半格。</p><p>沿橙色跳台飞跃，穿过青色门走近道。红色发卡弯提示闪烁时，注意建议入弯速度。</p><p>Esc 暂停　 C 跟车 / 第一人称　 F 全屏　 M 声音</p>"+Ji("ok","知道了",!0),n.ok=nr;else if(l==="pause")t="比赛暂停",i="PAUSED",e=Ji("go","继续比赛",!0)+Ji("again","重新开始")+Ji("photoMode","拍照模式")+Ji("help","操作指南")+Ji("settings","比赛设置")+Ji("leave","返回主菜单"),Object.assign(n,{go:Id,again:$r,photoMode:MZ,leave:ar,help:()=>Ni("guide"),settings:()=>Ni("settings")});else if(l==="results"){let r=Ge.winner;t=Ge.mode===1?r.id?"惜败对手":"比赛胜利":"P"+(r.id+1)+" 获胜",i="FINISH",e="<p>"+Ge.track.name+"　"+Ge.laps+" 圈　"+(Ge.track.len*Ge.laps/1e3).toFixed(2)+" KM</p>";let s=[r,Ge.players[1-r.id]];e+=s.map((f,H)=>'<div class="info '+(H?"":"winner")+'"><span>'+(H?"02":"01")+"　"+(f.id&&Ge.mode===1?"电脑对手":"玩家 "+(f.id+1))+"</span><b>"+(f.finish?xn(f.finish):"未冲线")+"</b></div>").join("");let m=Ge.players.slice(0,Ge.mode),c=Math.min(...m.flatMap(f=>f.times)),o=Math.round(Math.max(...m.map(f=>f.peak))*3.6),$=_e.bests[Ge.track.id],d=c<($||1/0);d&&(_e.bests[Ge.track.id]=c,go()),e+='<div class="info"><span>玩家最快单圈'+(d?" · 新纪录":"")+"</span><b>"+xn(c)+'</b></div><div class="info"><span>玩家最高时速</span><b>'+o+" KM/H</b></div>"+Ji("again","再来一场",!0)+Ji("leave","返回主菜单"),Object.assign(n,{again:$r,leave:ar})}else t="画面加载失败",i="WEBGL",e="<p>需要启用 WebGL 2 和浏览器硬件加速。请使用最新版 Chrome 或 Edge 重新打开。</p>"+Ji("ok","返回",!0),n.ok=ar;Nt("#dialog").innerHTML='<div class="top"><h2>'+t+"<small>"+i+'</small></h2><button class="xbtn" id="xbtn" aria-label="关闭">'+zn("close")+"</button></div>"+e;for(let r in n)_t(r,n[r])}function ar(){yc(),On(),jt=null,gt("photo",!1),qt.quiet(),dr(),ft="home",kc(),gt("home"),gt("world",!1),gt("hud",!1),Dl(0),gt("loading",!1),Ei()}function fr(){Tt.draw(rr,0,0,jt)}function MZ(){dr(),gt("hud",!1),gt("photo"),jt={yaw:.88,pitch:.067,fov:36,focus:0},Wl()}_t("closePhoto",()=>{jt=null,gt("photo",!1),gt("hud"),Wl(),Ni("pause")});_t("focus",()=>{jt.focus=1-jt.focus,fr()});_t("snap",()=>{fr(),Nt("#world").toBlob(l=>{if(!l)return;let e=document.createElement("a");e.href=URL.createObjectURL(l),e.download="REDLINE-"+Date.now()+".png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)},"image/png")});var or=Nt("#photo");or.onpointerdown=l=>{if(l.target.closest("button"))return;or.setPointerCapture(l.pointerId);let[e,t]=Cn(l);jt.x=e,jt.y=t};or.onpointermove=l=>{if(!jt||!or.hasPointerCapture(l.pointerId))return;let[e,t]=Cn(l);jt.yaw-=(e-jt.x)*.008,jt.pitch=at(jt.pitch+(t-jt.y)*.006,-.155,1.21),jt.x=e,jt.y=t,fr()};or.onwheel=l=>{jt.fov=at(jt.fov+l.deltaY*.024,21,72),fr()};function Yn(){["race","grid"].includes(ft)&&(kc(),ft="paused",qt.quiet(),Ni("pause"),Dl(0))}function Id(){ft==="paused"&&(Kc(),dr(),kc(),ft=Bi>0?"grid":"race",Dl(Ge.mode),lr=performance.now())}function kZ(l,e){l==="finish"&&e.id<Ge.mode&&qt.pip(460,.21,.57,1460),!(e.id>=Ge.mode)&&(l==="lap"&&qt.pip(622,.15,.26,934),l==="hit"&&qt.impact(),l==="touch"&&qt.impact(.54),l==="pass"&&qt.pip(321,.09,.17,883),l==="pickup"&&qt.pip(711,.12,.19,1512),l==="boost"&&qt.pip(95,.135,.28,309),l==="land"&&qt.impact(.29),l==="cut"&&qt.pip(541,.087,.18,847))}async function $r(){if(ft==="loading")return;qo(),Kc(),qt.quiet(),dr(),ft="loading";let l=jo[_e.map];Nt("#loading strong").textContent=l.en,gt("loading"),gt("hud",!1),Dl(0),kc(),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)));try{Ge=new Ec(l,_e.mode,_e.laps,kZ,_e.difficulty),Tt||(Tt=new Sc(Nt("#world"))),await Tt.ready,Tt.view=_e.view,Tt.build(Ge),sr=1,Tn=0,Wl(),Bi=4,rr=0,Mc=0,vo=5,po=0,Io=dd(Ge),Tt.draw(0,1,1),Io(Tt,""),gt("home",!1),gt("world"),gt("hud"),Dl(Ge.mode),gt("loading",!1),ft="grid",lr=performance.now(),document.hidden&&Yn()}catch(e){console.error(e),gt("loading",!1),Ni("error")}}var Bd=[["KeyA","KeyD","KeyW","KeyS","ShiftLeft"],["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space"]];function Hd(l){let e=navigator.getGamepads?.()[l],t=(r,s=Gl)=>s.has(Bd[l][r])||Ge.mode===1&&s.has(Bd[1][r]),i=r=>t(4,r)||(l===1||Ge.mode===1)&&r.has("ShiftRight"),n=e?.axes[0]||0,a=r=>!!e?.buttons[r]?.pressed;return{turn:Math.abs(n)>.13?n:Number(t(1)||a(15))-Number(t(0)||a(14)),acc:t(2)||a(7)||a(0),brake:t(3)||t(3,cr)||a(6)||a(1),boost:i(Gl)||a(2),boostTap:i(cr)}}window.addEventListener("keydown",l=>{if(l.ctrlKey||l.metaKey||l.altKey)return;let e=l.code;if((e.startsWith("Arrow")||e==="Space"&&ft!=="home")&&l.preventDefault(),e==="Tab"&&ft!=="home"&&!il&&l.preventDefault(),!l.repeat){if(e==="KeyM"){Jo();return}if(e==="KeyF"){hd();return}if(jt){(e==="Escape"||e==="KeyP")&&Fi("closePhoto").click();return}if(e==="Escape"||e==="KeyP"){il?nr():Yn();return}if(!(e==="Enter"&&l.target.tagName==="BUTTON")){if(il){e==="Enter"&&(il==="results"?$r():nr());return}ft==="home"?(e==="Enter"&&$r(),(e==="ArrowLeft"||e==="ArrowRight")&&wZ(),(e==="Digit1"||e==="Digit2")&&(_e.mode=Number(e.slice(-1)),Ei())):(ft==="grid"||ft==="race")&&(e==="KeyC"&&Rd(),Zd(e))}}});window.addEventListener("keyup",l=>Gl.delete(l.code));window.addEventListener("blur",Yn);document.addEventListener("visibilitychange",()=>{document.hidden&&Yn()});window.addEventListener("resize",Wl);Qo(Zd,l=>Gl.delete(l));function pd(l){if(requestAnimationFrame(pd),ft==="home"){l-fd>32&&(SZ(l),fd=l);return}if(ft!=="race"&&ft!=="grid"||l-lr<7.25)return;let e=Math.max(0,(l-lr)/1e3),t=Math.min(.12,e);if(lr=l,e>.025&&e<.4?Tn+=t:Tn=Math.max(0,Tn-t*.53),Tn>1.55&&sr>.66&&(sr*=.82,Tn=0,Wl()),rr+=t,ft==="grid"){Bi=Math.max(0,Bi-t);let i=Math.ceil(Bi);i!==vo&&(i<4&&qt.pip(i?664:1328,.196,i?.16:.44),vo=i),Bi||(ft="race")}else{for(Mc+=t;Mc>=1/120;)Ge.tick(1/120,[Hd(0),Hd(1)]),cr.clear(),Mc-=1/120;if(Ge.final>1.15||Ge.mode===2&&Ge.winner&&Ge.time-Ge.winner.finish>=25){ft="results",Dl(0),qt.quiet(),Ni("results");return}}if(Tt.draw(rr,t,at((Bi-.8)/3.2,0,1)),l-po>15){qt.play(Ge,Bi),po=l;let i=Bi>3?"":Bi>0?String(Math.ceil(Bi)):Ge.time<.93?"GO!":"";if(Io(Tt,i),Ge.mode===2&&Ge.winner&&!Ge.final){let n=Math.ceil(25-(Ge.time-Ge.winner.finish));Nt("#meters .rider:nth-child("+(Ge.winner.id+1)+") .status").textContent="等待对手　"+n+" s"}}}Nt("#world").addEventListener("webglcontextlost",l=>{l.preventDefault(),Yn(),Ni("error")});Wl();ar();requestAnimationFrame(pd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
