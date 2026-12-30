/* PFLEGIORA: walking through the house. Our own pictures of the rooms, laid over their real distances, and a hall photographed side by side.
   Units: 1 = 10 cm. x right, y up, -z = the way we walk. three.js (MIT) draws it. */
import * as T from './three.module.min.js';
const HX=.5294,HY=.3309,DOOR=-61,GAP=95.6,D='data/look/h/',V='?m=1';
let R=null,ACC=null,Q=null,meta=null;const cv=document.createElement('canvas');
const img=s=>new Promise((r,j)=>{const i=new Image();i.decoding='async';i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>r(i));i.onerror=j;i.src=s});
const TX=new Map(),keep=(k,f)=>{let p=TX.get(k);if(!p){p=f();p.catch(()=>TX.delete(k));TX.set(k,p)}else{TX.delete(k);TX.set(k,p)}return p};
const drop=n=>{while(TX.size>n){const [k,p]=TX.entries().next().value;TX.delete(k);p.then(t=>{if(t&&t.dispose)t.dispose()}).catch(()=>{})}};
const tex=s=>keep(s,()=>img(s).then(i=>{const t=new T.Texture(i);t.colorSpace=T.NoColorSpace;t.minFilter=T.LinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;R&&R.initTexture(t);return t}));
/* distances: 8 bit of 1/z between 1/far and 1/near */
const dep=(s,near,far)=>keep(s,()=>img(s).then(i=>{const c=document.createElement('canvas'),w=c.width=200,h=c.height=125,g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0,w,h);const d=g.getImageData(0,0,w,h).data,o=new Float32Array(w*h);for(let k=0;k<w*h;k++)o[k]=1/(1/far+(1/near-1/far)*d[k*4]/255);return {o,w,h}}));
const VS='varying vec2 u;varying vec3 b;attribute vec3 o;void main(){u=uv;b=o;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
FS='precision highp float;varying vec2 u;varying vec3 b;uniform sampler2D m;uniform vec3 t;uniform float a,e,f;uniform vec4 c;uniform vec2 y;uniform vec4 d;uniform float g;void main(){if(b.y>g&&b.x>d.x&&b.x<d.y&&b.z>d.z&&b.z<d.w)discard;if(b.y>y.x&&b.y<y.y&&b.x>c.x&&b.x<c.y&&b.z>c.z&&b.z<c.w)discard;vec3 k=f>0.?t:texture2D(m,u).rgb*t;float q=a;if(e>0.){vec2 h=min(u,1.-u);q*=smoothstep(0.,e,h.x)*smoothstep(0.,e,h.y);}gl_FragColor=vec4(k,q);}';
const mat=(m,o={})=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,side:T.DoubleSide,depthTest:o.dt!==false,uniforms:{m:{value:m||null},t:{value:new T.Vector3(...(o.t||[1,1,1]))},a:{value:1},e:{value:o.e||0},f:{value:m?0:1},c:{value:new T.Vector4(1,0,1,0)},y:{value:new T.Vector2(-1e6,1e6)},d:{value:new T.Vector4(-30.5,-14,-1,40)},g:{value:1e6}}});
/* four corners a b c d (left bottom, right bottom, right top, left top) in room units [x,y,z] */
const quad=(p,m,uv=[0,0,1,1],n=0)=>{const g=new T.BufferGeometry(),P=[],O=[];for(const a of p){P.push(a[0],a[2],-a[1]);O.push(...a)}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('o',new T.Float32BufferAttribute(O,3));const [u0,v0,u1,v1]=uv;g.setAttribute('uv',new T.Float32BufferAttribute([u0,v0,u1,v0,u1,v1,u0,v1],2));g.setIndex([0,1,2,0,2,3]);const q=new T.Mesh(g,m);q.renderOrder=n;q.frustumCulled=false;return q};
const basis=(p,t)=>{const f=new T.Vector3(t[0]-p[0],t[2]-p[2],-(t[1]-p[1])).normalize(),r=new T.Vector3().crossVectors(f,new T.Vector3(0,1,0)).normalize(),u=new T.Vector3().crossVectors(r,f);return {f,r,u,p:new T.Vector3(p[0],p[2],-p[1])}};
/* a picture with its distances becomes a relief in the room */
const relief=(tx,z,C,n,e)=>{const {o,w,h}=z,B=basis(C[0],C[1]),hx=18/C[2],hy=hx/1.6,P=new Float32Array(w*h*3),O=new Float32Array(w*h*3),U=new Float32Array(w*h*2),v=new T.Vector3();for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++,k++){const u=(i+.5)/w,y=(j+.5)/h,uu=i===0?0:i===w-1?1:u,yy=j===0?0:j===h-1?1:y,d=o[k];v.copy(B.p).addScaledVector(B.f,d).addScaledVector(B.r,(uu*2-1)*hx*d).addScaledVector(B.u,(1-yy*2)*hy*d);P[k*3]=v.x;P[k*3+1]=v.y;P[k*3+2]=v.z;O[k*3]=v.x;O[k*3+1]=-v.z;O[k*3+2]=v.y;U[k*2]=uu;U[k*2+1]=1-yy}
const I=new Uint32Array((w-1)*(h-1)*6);let q=0;for(let j=0;j<h-1;j++)for(let i=0;i<w-1;i++){const a=j*w+i;I[q++]=a;I[q++]=a+w;I[q++]=a+1;I[q++]=a+1;I[q++]=a+w;I[q++]=a+w+1}
const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('o',new T.BufferAttribute(O,3));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(new T.BufferAttribute(I,1));const m=new T.Mesh(g,mat(tx,{e}));m.renderOrder=n;m.frustumCulled=false;return m};
/* place of a point in a picture, for the leaf that is cut out of it */
const proj=(C,q)=>{const B=basis(C[0],C[1]),v=new T.Vector3(q[0],q[2],-q[1]).sub(B.p),d=v.dot(B.f),hx=18/C[2];return [.5+v.dot(B.r)/d/hx/2,.5+v.dot(B.u)/d/(hx/1.6)/2]};
const KEY=['home','planner','kitchen','living','study','studio','care','garden'],nm=k=>k||'main';
/* the brass plate with the name of the room */
const plate=s=>{const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d'),l=g.createLinearGradient(0,0,512,128);l.addColorStop(0,'#E9D19B');l.addColorStop(.5,'#C9A765');l.addColorStop(1,'#E2C88E');g.fillStyle=l;g.fillRect(0,0,512,128);g.strokeStyle='#8A6A34';g.lineWidth=8;g.strokeRect(0,0,512,128);g.lineWidth=2;g.strokeRect(14,14,484,100);g.fillStyle='#3B2C14';g.textAlign='center';g.textBaseline='middle';let f=58;do{g.font=`600 ${f}px ${getComputedStyle(document.body).fontFamily}`;f-=3}while(g.measureText(s).width>440&&f>18);g.fillText(s,256,67);const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.minFilter=T.LinearFilter;t.generateMipmaps=false;return t};
const start=()=>{if(R)return true;try{R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'})}catch(e){return false}R.outputColorSpace=T.LinearSRGBColorSpace;R.autoClear=false;R.setClearColor(0,0);
ACC=new T.WebGLRenderTarget(4,4,{samples:0});Q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'precision mediump float;varying vec2 u;uniform sampler2D m;uniform float a;void main(){gl_FragColor=vec4(texture2D(m,u).rgb,a);}',uniforms:{m:{value:ACC.texture},a:{value:1}}}));Q.frustumCulled=false;return true};
const J=()=>keep('meta',()=>fetch(D+'meta.json'+V).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>meta=j));
const parts=(k,m,far)=>{const N=meta.near;if(k==='house')return Promise.all([tex(far.pic(m,k)),dep(far.z(k),...N.h),tex(D+`front-${m}.webp`+V),dep(D+'front-z.png'+V,...N.c),tex(far.pic(m,'garden'))]);return Promise.all([tex(far.pic(m,k)),dep(far.z(k),...(k?N.r:N.main)),tex(D+`${nm(k)}-${m}.webp`+V),dep(D+`${nm(k)}-z.png`+V,...N.w)])};
/* fetch what a walk needs; far = {pic,z} addresses of the overview pictures */
export const prep=(a,b,m,far)=>start()?J().then(()=>Promise.all([parts(a,m,far),parts(b,m,far),tex(D+`hall-${m}.webp`+V)])):Promise.reject();
const ez=t=>t<0?0:t>1?1:t*t*(3-2*t);
/* smooth curve through the points: value at time t, standing still at both ends */
const track=K=>t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const [t0,a]=K[i],[t1,b]=K[i+1],h=t1-t0,s=Math.max(0,Math.min(1,(t-t0)/h)),n=a.length,m=j=>{if(j<=0||j>=K.length-1)return null;const A=K[j-1],B=K[j],C=K[j+1],r=[];for(let q=0;q<n;q++){const d0=(B[1][q]-A[1][q])/(B[0]-A[0]),d1=(C[1][q]-B[1][q])/(C[0]-B[0]);r.push(d0*d1<=0?0:2*d0*d1/(d0+d1))}return r},M0=m(i),M1=m(i+1),o=[];for(let q=0;q<n;q++){const s2=s*s,s3=s2*s;o.push((2*s3-3*s2+1)*a[q]+(s3-2*s2+s)*h*(M0?M0[q]:0)+(-2*s3+3*s2)*b[q]+(s3-s2)*h*(M1?M1[q]:0))}return o};
const ang=C=>[Math.atan2(C[1][0]-C[0][0],C[1][1]-C[0][1]),Math.atan2(C[1][2]-C[0][2],Math.hypot(C[1][0]-C[0][0],C[1][1]-C[0][1]))];

/* o: from, to, mood, far, name (label on the door), r0() and r1() = place of the picture on the screen before and after, mid() = change the page now, end() */
/* half the width of what one sees in a window of this size, as a tangent, times the pixels: the scale of the walk */
export const focal=()=>Math.max(innerWidth*1.02,innerHeight*1.63)/2/HX;
export const walk=async o=>{const {from:a,to:b,mood:m,far}=o,[A,B,H]=await prep(a,b,m,far);const C=meta.cam,S=new T.Scene(),S2=new T.Scene(),col=meta.col[m],junk=[];
const add=(x,p=S)=>{p.add(x);junk.push(x);return x},cut=(M,x0,x1,z0,z1,y0,y1)=>{M.uniforms.c.value.set(x0,x1,z0,z1);M.uniforms.y.value.set(y0,y1)};
const at=meta.hall,U=(k,x0=0,y0=0,x1=1,y1=1)=>{const [u,v,w,h]=at[k];return [u+w*x0,1-v-h+h*y0,u+w*x1,1-v-h+h*y1]};
/* group with the coordinates of a room: moved along, or turned round for the room we come from */
const earth=(g,k,z=-.25)=>add(quad([[-160,-90,z],[160,-90,z],[160,90,z],[-160,90,z]],mat(null,{t:(col[k]||col.garden).floor}),undefined,2),g);
const grp=()=>{const g=new T.Group();S.add(g);return g};
const shell=(g,k,y1)=>{const c=col[nm(k)],W=34,Hh=60;const gd=k==='garden',bw=gd?170:3;add(quad([[-90*(gd?3:1),bw,-8],[90*(gd?3:1),bw,-8],[90*(gd?3:1),bw,Hh+30+bw],[-90*(gd?3:1),bw,Hh+30+bw]],mat(null,{t:c.top}),undefined,0),g);for(const s of[-1,1])if(!gd)add(quad([[s*W,y1,-1],[s*W,3,-1],[s*W,3,Hh],[s*W,y1,Hh]],mat(null,{t:c.side}),undefined,0),g);
if(gd)add(quad([[-270,y1,-.6],[270,y1,-.6],[270,170,-.6],[-270,170,-.6]],mat(null,{t:c.floor}),undefined,0),g);else for(let i=-1;i<=0;i++)for(let j=0;j<3;j++)add(quad([[i*44,y1+j*45,-.05],[i*44+44,y1+j*45,-.05],[i*44+44,y1+j*45+45,-.05],[i*44,y1+j*45+45,-.05]],mat(H,{t:c.fl}),U('boards',.02,.05,.98,.8),0),g)};
const leaf=(k,x0,y,hinge,g=S)=>{const p=new T.Group();p.position.set(hinge*5,0,-y);g.add(p);const i=KEY.indexOf(k==='house'||!k?'home':k),l=add(quad([[-5,0,0],[5,0,0],[5,0,22.5],[-5,0,22.5]],mat(H),U('leaf',(i+.047)/8,.002,(i+.953)/8,.995),2),p);l.position.x=-hinge*5;if(o.name&&k===(b||'home')){const s=add(quad([[-2.5,-.1,15.4],[2.5,-.1,15.4],[2.5,-.1,16.65],[-2.5,-.1,16.65]],mat(plate(o.name),{t:{evening:[.86,.78,.68],night:[.6,.58,.6],sunset:[1,.93,.85]}[m]}),undefined,3),p);s.position.x=-hinge*5}return p};
const hall=g=>{const w=11,l=34,h=27;add(quad([[-w,l,0],[-w,0,0],[-w,0,h],[-w,l,h]],mat(H),U('left',1,0,0,1),1),g);add(quad([[w,0,0],[w,l,0],[w,l,h],[w,0,h]],mat(H),U('right',1,0,0,1),1),g);add(quad([[-w,0,0],[w,0,0],[w,l,0],[-w,l,0]],mat(H),U('floor'),1),g);add(quad([[-w,0,h],[w,0,h],[w,l,h],[-w,l,h]],mat(H),U('ceil',0,1,1,0),1),g);
const e=add(quad([[-w,l,0],[w,l,0],[w,l,h],[-w,l,h]],mat(H),U('end'),1),g);cut(e.material,-5,5,-1,22.5,0,99);
for(const s of[-1,1])add(quad([[s*5,l,0],[s*5,l+1.2,0],[s*5,l+1.2,22.5],[s*5,l,22.5]],mat(null,{t:col.jamb}),undefined,1),g);add(quad([[-5,l,22.5],[5,l,22.5],[5,l+1.2,22.5],[-5,l+1.2,22.5]],mat(null,{t:col.jamb}),undefined,1),g);add(quad([[-5,l-.1,.02],[5,l-.1,.02],[5,l+3.4,.02],[-5,l+3.4,.02]],mat(null,{t:col.sill}),undefined,1),g)};

const Kp=[],Kv=[],Kr=[],doors=[];let len,hg=null,wd=null,late=null,first=null,F1=null,swap=0,f0,k1;
/* --- where we come from --- */
const air=(a==='house'&&b==='garden')||(a==='garden'&&b==='house'),direct=a==='planner'&&(b==='kitchen'||b==='garden'),out=a==='house'||a==='garden';let Y0,tb;
if(air){const c0=C[a],[yw,pi]=ang(c0),s=a==='house'?3.2:1,g=grp();g.scale.setScalar(s);earth(g,a);f0=add(relief(A[0],A[1],c0,3,0),g);if(a==='garden'){wd=add(relief(A[2],A[3],C.w.garden||C.w.all,2,.05),g);wd.material.depthWrite=false}const p=c0[0];len=1.5;Kp.push([0,p.map(q=>q*s)],a==='house'?[len,[12.5*s,-29*s,8.4*s]]:[len,[-3,-46,15]]);Kv.push([0,[yw,pi]],[len,a==='house'?[.2,-.03]:[-.2,0]])}
else if(out){const gh=a==='garden',s=gh?1.42:3.2,c0=C[gh?'garden':'house'],dx=gh?-22.4:0,dz=gh?.9:.55,g=grp();g.scale.setScalar(s);const pt=q=>[(q[0]-dx)*s,(q[1]-(gh?-.4:.1))*s,(q[2]-dz)*s];g.position.set(-dx*s,-dz*s,(gh?-.4:.1)*s);earth(g,a);
f0=add(relief(A[0],A[1],c0,3,0),g);const r=gh?[-25.45,-19.35,.9,16.9]:[-1.74,1.74,.55,7.52],L=(M,y0=-1.4,y1=1.4)=>cut(M.material,...r,y0,y1);let src=A[0],cc=c0;if(gh){wd=add(relief(A[2],A[3],C.w.garden||C.w.all,2,.05),g);wd.material.depthWrite=false;L(wd);L(add(quad([[-90,.6,-2],[-18.6,.6,-2],[-18.6,.6,70],[-90,.6,70]],mat(null,{t:col.garden.side.map(v=>v/.94)}),undefined,1),g))}
if(!gh){k1=add(relief(A[2],A[3],C.front,4,.05),g);k1.material.uniforms.a.value=0;L(k1);src=A[2];cc=C.front}L(f0);
const ly=gh?-.62:.08,p=new T.Group();p.position.set(r[0],0,-ly);g.add(p);const uv=[[r[0],ly,r[2]],[r[1],ly,r[2]],[r[1],ly,r[3]],[r[0],ly,r[3]]].map(q=>proj(cc,q)),q=quad([[0,0,r[2]],[r[1]-r[0],0,r[2]],[r[1]-r[0],0,r[3]],[0,0,r[3]]],mat(src),undefined,2);q.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv.flat(),2));add(q,p);
if(!gh){const uv0=uv.map((_,i)=>proj(c0,[[r[0],ly,r[2]],[r[1],ly,r[2]],[r[1],ly,r[3]],[r[0],ly,r[3]]][i]));late={q,uv0,uv,t0:A[0],t1:A[2]}}
hg=grp();hall(hg);Y0=0;const P=pt(c0[0]),[yw,pi]=ang(c0),E=pt(gh?[-21.6,-15,13]:[0,-15,6.4]);len=gh?.9:1.15;
Kp.push([0,P],[len*.62,[E[0]*(gh?1:.6)+(gh?0:P[0]*.25),E[1]*(gh?1:1.35),(E[2]+P[2])*.5]],[len,[0,-9,15]]);Kv.push([0,[yw,pi]],[len*.6,[gh?-.18:yw*.4,gh?-.02:-.03]],[len,[0,-.02]]);doors.push([p,len*.62,len*1.02,1.75]);swap=[len*.18,len*.52]}
else if(!direct){const g=grp();g.rotation.y=Math.PI;/* world y = -(y+61)-.6 */g.position.z=61.6;f0=add(relief(A[0],A[1],C[nm(a)],3,.03),g);const w=add(relief(A[2],A[3],C.w[nm(a)]||C.w.all,2,.05),g);w.material.depthWrite=false;shell(g,a,DOOR);
const e=add(quad([[-11,-.6,0],[11,-.6,0],[11,-.6,27],[-11,-.6,27]],mat(H),U('end'),1));cut(e.material,-5,5,-1,22.5,-9,99);const c=col[nm(a)];for(const s of[-1,1])add(quad([[s*11,-.62,-1],[s*60,-.62,-1],[s*60,-.62,60],[s*11,-.62,60]],mat(null,{t:c.side}),undefined,1));add(quad([[-11,-.62,27],[11,-.62,27],[11,-.62,60],[-11,-.62,60]],mat(null,{t:c.side}),undefined,1));for(const s of[-1,1])add(quad([[s*5,-.6,0],[s*5,.1,0],[s*5,.1,22.5],[s*5,-.6,22.5]],mat(null,{t:col.jamb}),undefined,1));
hall(grp());const c0=C[nm(a)],[yw,pi]=ang(c0),p=c0[0],P=[-p[0],-(p[1]+61)-.6,p[2]];len=1.0;Kp.push([0,P],[len*.55,[P[0]*.5,P[1]+.4,14.9]],[len,[0,-1,15]]);const d=o.turn<0?-1:1;Kv.push([0,[yw+Math.PI,pi]],[len*.62,[Math.PI+yw+d*(Math.PI*.93),-.02]],[len,[Math.PI+d*Math.PI,-.02]]);doors.push([leaf('home',0,-.3,-1),len*.18,len*.72,1.8]);tb=d>0?2*Math.PI:0}
/* --- where we go --- */
const base=tb||0,g=grp(),ho=b==='house';let oy=0,ox=0;
if(direct){f0=add(relief(A[0],A[1],C.planner,3,.03));const w=add(relief(A[2],A[3],C.w.planner||C.w.all,2,.05));w.material.depthWrite=false;const kc=b==='kitchen';ox=kc?-20.5:24.2;oy=62.2;const r=kc?[-25.5,-15.5]:[14.2,27];for(const x of[f0,w]){cut(x.material,r[0]-9,r[1]+9,-9,40,1.15,99)}{const n=junk.length;shell(grp(),'planner',DOOR);for(const x of junk.slice(n))cut(x.material,r[0]-9,r[1]+9,-.01,40,1.15,99)}
const c0=C.planner,[yw,pi]=ang(c0),P=c0[0];len=1.05;Kp.push([0,P],[len*.6,[ox*.72,-24,14.9]],[len,[ox,-2,15]]);Kv.push([0,[yw,pi]],[len*.5,[ox*.012,-.02]],[len,[0,-.02]]);first=[f0,w,len]}
else if(!air)oy=GAP;
g.position.set(ox,0,-oy);const t1=len+(direct||air?0:.62),tE=t1+(air?.35:.85),kb=ho?'garden':b,BB=ho?null:B;
if(air){F1=add(relief(B[0],B[1],C[b],5,0),S2);F1.material.uniforms.a.value=0;Kp[Kp.length-1][0]=tE;Kv[Kv.length-1][0]=tE}
else if(!ho){const w=add(relief(B[2],B[3],C.w[nm(b)]||C.w.all,2,.05),g);shell(g,b,DOOR);F1=add(relief(B[0],B[1],C[nm(b)],5,.04),S2);F1.position.set(ox,0,-oy);F1.material.uniforms.a.value=0;const c1=C[nm(b)],p=c1[0],[yw,pi]=ang(c1);if(!direct){Kp.push([t1,[0,27,15]]);doors.push([leaf(b||'home',0,34.55,-1),len+.12,t1+.05,1.9])}else Kp.push([t1+.22,[ox*.98,oy-59,15]]);
Kv.push([direct?t1+.3:t1,[base,-.02]]);Kp.push([tE,[p[0]+ox,p[1]+oy,p[2]]]);Kv.push([tE,[base+yw,pi]])}
else{const c=col.garden;add(quad([[-52,100,-22],[78,100,-22],[78,100,59],[-52,100,59]],mat(B[4]),undefined,0));doors.push([leaf('home',0,34.55,-1),len+.12,t1+.05,1.9]);F1=add(relief(B[0],B[1],C.house,5,0),S2);F1.material.uniforms.a.value=0;Kp.push([t1,[0,26,15]],[tE-.35,[0,37,15]],[tE,[0,39,15]]);Kv.push([t1,[base,-.02]],[tE,[base,-.02]])}
const bk=[];if(ho||air){const c=col[b]||col.garden;bk.push(add(quad([[-400,250,-200],[400,250,-200],[400,250,300],[-400,250,300]],mat(null,{t:c.top}),undefined,1),S2),earth(S2,b,-.4))}
const pos=track(Kp),vw=track(Kv),cam=new T.PerspectiveCamera(),c2=new T.PerspectiveCamera(),W=innerWidth,Hh=innerHeight;
/* place of the picture on the screen: from the frame of the room to the whole screen and back */
const mid={x:W/2,y:Hh/2,w:Math.max(W*1.02,Hh*1.63)},FULL={l:0,t:0,r:W,b:Hh},OP=.46,CL=.5;const win=t=>{const f0=r0.f||FULL,f1=r1&&r1.f||FULL,a=ez(t/.24),b=r1?ez((t-(tE-CL))/CL):0,m=(p,q,k)=>p+(q-p)*k,o={};for(const k of['l','t','r','b'])o[k]=b>0?m(FULL[k],f1[k],b):m(f0[k],FULL[k],a);R.setScissor(o.l,Hh-o.b,Math.max(1,o.r-o.l),Math.max(1,o.b-o.t))};/* skip: the live house has already walked up to its open door; live: the walk ends at the front door and the live house takes over */
const full={...mid,f:FULL},LIVE=!!o.live&&ho&&!air,ST=o.skip&&out?len:0,EN=LIVE?t1+.09:tE,CH=ST?ST+.24:OP;let r0=ST?full:o.r0(),r1=null;const mix=(p,q,k)=>({x:p.x+(q.x-p.x)*k,y:p.y+(q.y-p.y)*k,w:p.w*Math.pow(q.w/p.w,k)});
let sq=0;const set=(c,r)=>{const n=.6,f=900,a=sq?1/sq:r.w/W/HX,b_=sq?1/sq:r.w*.625/Hh/HY,e=c.projectionMatrix.elements;e.fill(0);e[0]=a;e[5]=b_;e[8]=sq?0:-(2*r.x/W-1);e[9]=sq?0:-(1-2*r.y/Hh);e[10]=-(f+n)/(f-n);e[11]=-1;e[14]=-2*f*n/(f-n);c.projectionMatrixInverse.copy(c.projectionMatrix).invert()};
const dpr=Math.min(1.5,devicePixelRatio||1);R.setPixelRatio(dpr);R.setSize(W,Hh,false);R.setScissorTest(true);{const k=out?(col[a]||col.garden).top:col.jamb;R.setClearColor(new T.Color(k[0],k[1],k[2]),1)}ACC.setSize(Math.round(W*dpr),Math.round(Hh*dpr));
const eu=new T.Euler(0,0,0,'YXZ'),step=t=>{const p=pos(t),v=vw(t),k=Math.sin(Math.PI*Math.min(1,Math.max(0,(t-.1)/(tE-.3)))),bob=.2*Math.abs(Math.sin(t*6.6))*Math.max(0,k);cam.position.set(p[0]+.09*Math.sin(t*6.6)*Math.max(0,k),p[2]-bob,-p[1]);eu.set(v[1],-v[0],0);cam.quaternion.setFromEuler(eu)};
const fin=.82,draw=t=>{const q=ez(t/OP),z=r1?ez((t-(tE-CL))/CL):0;let r=mix(r0,mid,q);if(z>0)r=mix(r,r1,z);step(t);set(cam,r);
for(const [d,s,e,g_] of doors)d.rotation.y=g_*ez((t-s)/(e-s));
if(k1){const k=ez((t-swap[0])/(swap[1]-swap[0]));k1.material.uniforms.a.value=k;f0.material.depthWrite=k<.98;const n=k>.5;if(late.on!==n){late.on=n;late.q.material.uniforms.m.value=n?late.t1:late.t0;late.q.geometry.setAttribute('uv',new T.Float32BufferAttribute((n?late.uv:late.uv0).flat(),2))}}
if(hg)hg.visible=g.visible=t>len*.6;if(wd&&!air)wd.visible=t<len*.5;
if(a==='garden'&&!air)f0.material.uniforms.g.value=t>len*.7?1.2:1e6;
if(first&&t>first[2]+.1){first[0].visible=first[1].visible=false}
let fa=0;if(F1){fa=ho||air?ez((t-(tE-.72))/.5):ez((t-(tE-fin))/.3);F1.material.uniforms.a.value=fa;for(const x of bk)x.material.uniforms.a.value=fa}
R.clear();R.render(S,cam);if(fa>0){R.clearDepth();if(ho||air){const c=C[b],k=1-ez((t-(tE-.72))/.72),[yw,pi]=ang(c);c2.position.set(c[0][0]*(1-k),c[0][2]-k*2.5,-(c[0][1]+k*17));eu.set(pi*(1-k*.6),-yw*(1-k),0);c2.quaternion.setFromEuler(eu);set(c2,r);R.render(S2,c2)}else R.render(S2,cam)}};
/* a quick turn is drawn as several pictures laid over each other, as the eye sees it */
const show=t=>{const v=Math.abs(vw(t+.016)[0]-vw(t)[0]),n=v>.09?6:v>.045?4:v>.02?2:1;win(t);if(n===1){R.setRenderTarget(null);draw(t);return}for(let i=0;i<n;i++){R.setRenderTarget(ACC);draw(t+(i/n)*.0145);R.setRenderTarget(null);Q.material.uniforms.a.value=1/(i+1);if(!i)R.clear();R.render(Q,c2)}};
const free=()=>{for(const x of junk){x.geometry.dispose();x.material.dispose()}drop(14)};
/* snap: a square, wide picture of the hall as it is seen from the front door; the live house hangs it behind its door */
if(o.snap){R.setPixelRatio(1);R.setSize(1024,1024,false);R.setScissorTest(false);R.setRenderTarget(null);sq=o.snap;draw(len);const c=document.createElement('canvas');c.width=c.height=1024;c.getContext('2d').drawImage(cv,0,0);free();return c}
const box=document.createElement('div');box.id='walk';box.setAttribute('aria-hidden','true');cv.style.cssText='width:100%;height:100%;display:block';box.appendChild(cv);
if(o.still){document.body.appendChild(box);return {show:t=>{r1=o.r1();show(t)},T:tE,free}}
R.setRenderTarget(null);show(ST);document.body.appendChild(box);if(ST)box.animate([{opacity:0},{opacity:1}],{duration:200,easing:'ease-out'});
return new Promise(done=>{let t0=0,last=0,t=ST,ch=false,slow=0,out_=false;const end=()=>{if(out_)return;out_=true;box.style.pointerEvents='none';const x=box.animate([{opacity:1},{opacity:0}],{duration:220,easing:'ease-in-out',fill:'both'});const f=()=>{box.remove();free();done()};x.onfinish=f;setTimeout(()=>box.isConnected&&f(),700)};
box.addEventListener('click',()=>{if(ch&&r1){t=EN;show(EN-.001);if(LIVE)o.out();end()}});
const f=n=>{if(out_)return;if(!t0){t0=last=n}/* a hiccup of the device slows the walk down instead of making it jump */const d=Math.min(.034,(n-last)/1000);if(n-last>70)slow++;last=n;t+=d*(slow>14?1.6:1);if(!ch&&t>=CH){ch=true;o.mid()}
if(ch&&!r1){const r=o.r1();if(r)r1=LIVE?full:r;else if(n-t0>4000)r1=r0}
if(t>=EN&&r1){show(EN-.001);if(LIVE)o.out();end();return}show(Math.min(t,EN-.001));requestAnimationFrame(f)};requestAnimationFrame(f)})};
