/* PFLEGIORA: the house as a live 3D place. Model, trees, sky and weather are our own; three.js (MIT) draws them.
   Units of the model: 1 = about 38 cm, x right, y to the back, z up. Light follows the real position of the sun. */
import * as T from './three.module.min.js';
const PI=Math.PI,{sin,cos,sqrt,abs,min,max,floor,pow}=Math,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const C=h=>new T.Color(h),cm=(a,b,k)=>a.clone().lerp(b,k);
/* ---- sun: height and direction for a place and a moment (degrees) */
export const sunAt=(t,lat,lon)=>{const r=PI/180,d=t/864e5-10957.5,g=(357.529+.98560028*d)*r,L=(280.459+.98564736*d+1.915*sin(g)+.02*sin(2*g))*r,e=23.439*r,ra=Math.atan2(cos(e)*sin(L),cos(L)),de=Math.asin(sin(e)*sin(L)),H=((18.697374558+24.06570982441908*d)%24*15+lon)*r-ra,la=lat*r;return {alt:Math.asin(sin(la)*sin(de)+cos(la)*cos(de)*cos(H))/r,az:Math.atan2(-sin(H),Math.tan(de)*cos(la)-sin(la)*cos(H))/r}};
/* ---- reading the model */
const load=async u=>{const r=await fetch(u);if(!r.ok)throw new Error('house '+r.status);let b=await r.arrayBuffer();const h=new Uint8Array(b,0,2);if(h[0]===31&&h[1]===139){if(typeof DecompressionStream==='undefined')throw new Error('gzip');b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
const n=new DataView(b).getUint32(0,true),M=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));let o=4+n;o+=(4-o%4)%4;const N=M.v,S=M.s,P=new Float32Array(N*3),d=new Int16Array(b.slice(o,o+N*6));for(let a=0;a<3;a++)for(let i=0,s=0;i<N;i++){s=(s+d[a*N+i])<<16>>16;P[i*3+a]=s*S}o+=N*6;
const nr=new Int8Array(N*4),dn=new Int8Array(b,o,N*3);for(let a=0;a<3;a++)for(let i=0;i<N;i++)nr[i*4+a]=dn[a*N+i];o+=N*3;const x=new Uint8Array(b,o,N*7),co=new Uint8Array(N*4),ex=new Uint8Array(N*4);for(let i=0;i<N;i++){for(let a=0;a<3;a++)co[i*4+a]=x[a*N+i];co[i*4+3]=255;for(let a=0;a<4;a++)ex[i*4+a]=x[(a+3)*N+i]}o+=N*7;
const I=M.i,q=new Uint8Array(b,o,I*4),ix=new Uint32Array(I);for(let i=0,s=0;i<I;i++){s=(s+(q[i]|q[I+i]<<8|q[2*I+i]<<16|q[3*I+i]<<24))|0;ix[i]=s}o+=I*4;const g={};for(const k in M.g){const m=M.g[k],p=new Int16Array(b.slice(o,o+m*6));o+=m*6;const r_=new Int8Array(b,o,m*4);o+=m*4;const y=new Uint8Array(b,o,m*6);o+=m*6;const A=[];for(let i=0;i<m;i++)A.push([p[i]*S,p[m+i]*S,p[2*m+i]*S,r_[i]/127,r_[m+i]/127,r_[2*m+i]/127,r_[3*m+i]/127,y[i]/120,y[m+i]/400,y[2*m+i]/255,y[3*m+i]/255,y[4*m+i]/255,y[5*m+i]]);g[k]=A}
return {M,P,nr,co,ex,ix,g}};
/* ---- shared values of all shaders */
const U={time:{value:0},snow:{value:0},wet:{value:0},lamp:{value:0},wind:{value:.4},sky:{value:C('#cfe0ea')},gnd:{value:C('#8a8a60')},leaf:{value:1},blos:{value:0},hue:{value:C('#fff')},hueg:{value:C('#fff')},aut:{value:0},shake:{value:new T.Vector4(0,0,0,0)}};
const NOISE=`float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
const uni=s=>{s.uniforms.uT=U.time;s.uniforms.uSnow=U.snow;s.uniforms.uWet=U.wet;s.uniforms.uLamp=U.lamp;s.uniforms.uWind=U.wind;s.uniforms.uLeaf=U.leaf;s.uniforms.uBlos=U.blos;s.uniforms.uHue=U.hue;s.uniforms.uHueg=U.hueg;s.uniforms.uAut=U.aut;s.uniforms.uShake=U.shake};
const HF='uniform float uT,uSnow,uWet,uLamp,uWind,uLeaf,uBlos;uniform vec3 uHue,uHueg;uniform float uAut;uniform vec4 uShake;varying vec3 vL,vNl;varying vec4 vE;varying vec4 vC;\n';
/* the house: colour, sky light and lamp light were calculated for every corner */
const houseMat=()=>{const m=new T.MeshStandardMaterial({roughness:1,metalness:0,side:T.DoubleSide,shadowSide:T.DoubleSide});m.onBeforeCompile=s=>{uni(s);s.vertexShader=HF+'attribute vec4 ex;attribute vec4 co;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;vNl=normal;vE=ex;vC=co;');
s.fragmentShader=HF+NOISE+s.fragmentShader.replace('#include <color_fragment>',`float kd=mod(floor(vE.w*255.+.5),16.);float n1=ns(vL*3.1),n2=ns(vL*11.),n3=ns(vL*34.);vec3 c0=pow(vC.rgb,vec3(2.2));c0*=.9+.13*n1+.09*n2+.05*n3;float up=vNl.z;float sk=vE.x*1.6;
float wt=uWet*smoothstep(.12,.5,sk)*smoothstep(-.2,.5,up+.25);c0*=1.-.38*wt;float sn=uSnow*smoothstep(.30,.72,up+(n1-.5)*.5)*smoothstep(.10,.34,sk);sn=clamp(sn*1.25,0.,1.);if(kd==1.)sn*=.3;if(kd==2.)sn=0.;c0=mix(c0,vec3(.86,.89,.94),sn);diffuseColor.rgb=c0;`)
.replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(mix(vE.z,.22,wt*(.55+.45*n1)),.7,sn);').replace('#include <metalnessmap_fragment>','float metalnessFactor=kd==4.?.85:0.;')
.replace('#include <normal_fragment_maps>','normal=normalize(normal+(kd==4.?0.:1.)*.10*(vec3(ns(vL*21.),ns(vL*21.+9.),ns(vL*21.+19.))-.5));')
.replace('#include <aomap_fragment>',`float ao=.13+.87*pow(sk,.82);reflectedLight.indirectDiffuse*=ao*1.35;reflectedLight.indirectSpecular*=clamp(ao*1.5,0.,1.);float lp=vE.y*vE.y;reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.60,.27)*lp*uLamp*3.4;
if(kd==2.)totalEmissiveRadiance+=vec3(1.,.66,.30)*(.25+uLamp*3.2);if(kd==3.)totalEmissiveRadiance+=vec3(1.,.63,.28)*(.12+uLamp*1.35)*(.7+.5*n1);`)};return m};
/* leaves, petals, blades: one small shape, many places. a1 = place + turn, a2 = size, colour, a3 = middle of the crown + own number */
const leafGeo=()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.62,.12,.38,.62,.12,.38,0,-.02,.48,0,-.22,1],3));g.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,-.3,1,0,.3,1,0,0,1,.1,0,1,.4],3));g.setIndex([0,3,1,0,2,3,1,3,4,3,2,4]);return g};
const leafMat=kind=>{const m=new T.MeshStandardMaterial({roughness:.75,side:T.DoubleSide});m.defines={['K_'+kind]:1};const V=`attribute vec4 iq;attribute vec4 is;attribute vec4 ic;attribute vec4 ir;\nvec3 rt(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}\n`,
W=`float rn=ir.w;float sz=1.;
#ifdef K_tree
float wl=step(rn,uLeaf);sz=wl*(.86+.3*fract(rn*7.));
#endif
#ifdef K_petal
sz=step(rn,uBlos);
#endif
#ifdef K_soft
sz=ic.w>.5?step(rn,uLeaf*1.4):1.;
#endif
#ifdef K_blade
sz=mix(.42,1.,clamp(uLeaf*1.2,0.,1.))*(1.-.75*uSnow);
#endif
vec3 lp=rt(iq,vec3(position.x*is.y,position.y*is.x,position.z*is.x)*sz);vec3 w0=vec3(is.z,is.w,ir.x)+lp;float sw=sin(uT*1.3+w0.x*.35+w0.y*.22)*.6+sin(uT*2.9+w0.x*.9+rn*20.)*.4;float hh=clamp(w0.z*.05,0.,1.);
#ifdef K_tree
w0.xy+=vec2(.30,.12)*sw*uWind*hh;w0+=.10*uWind*sin(uT*(4.+3.*rn)+rn*40.)*position.z;float ds=length(w0.xy-uShake.xy);w0.xy+=.35*uShake.z*smoothstep(uShake.w,0.,ds)*vec2(sin(uT*26.+rn*9.),cos(uT*23.+rn*5.));
#endif
#ifdef K_blade
w0.xy+=vec2(.16,.05)*(sw+.4)*uWind*position.z*is.x;
#endif
#ifdef K_petal
w0.xy+=vec2(.05,.02)*sw*uWind;
#endif
`;m.onBeforeCompile=s=>{uni(s);s.vertexShader=HF+V+s.vertexShader.replace('#include <beginnormal_vertex>',`vec3 objectNormal=rt(iq,normal);
#ifdef K_tree
vec3 ow=normalize(vec3(is.z,is.w,ir.x)-vec3(ir.y,ir.z,ir.x*.62+3.));objectNormal=normalize(mix(dot(objectNormal,ow)<0.?-objectNormal:objectNormal,ow,.72));
#endif
#ifdef K_blade
objectNormal=normalize(vec3(0.,0.,1.)+.35*objectNormal);
#endif
`).replace('#include <begin_vertex>',W+'vec3 transformed=w0;vL=w0;vNl=objectNormal;vC=ic;vE=vec4(rn,position.z,fract(rn*13.7),0.);');s.vertexShader=s.vertexShader.replace('#include <project_vertex>','vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;');
s.fragmentShader=HF+NOISE+s.fragmentShader.replace('#include <color_fragment>',`vec3 c0=pow(vC.rgb,vec3(2.2))*(.78+.4*vE.y)*(.86+.28*vE.z);
#ifdef K_tree
c0*=uHue;{float q=clamp(vC.a*3.98*.25+(vE.z-.5)*.5,0.,1.);vec3 a1=mix(vec3(.62,.12,.035),vec3(.78,.27,.045),smoothstep(0.,.45,q));a1=mix(a1,vec3(.80,.50,.09),smoothstep(.4,.95,q));c0=mix(c0,a1*(.6+.6*vE.y),clamp(uAut*1.7-fract(vE.z*3.1)*.7,0.,1.));}
#endif
#ifdef K_blade
c0*=uHueg;
#endif
float sn=uSnow*smoothstep(.1,.75,vNl.z+(vE.z-.5)*.5);
#ifdef K_petal
sn=0.;
#endif
c0=mix(c0,vec3(.86,.89,.94),clamp(sn*1.2,0.,1.));c0*=1.-.2*uWet;diffuseColor.rgb=c0;`).replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.72,.4,uWet);').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
.replace('#include <aomap_fragment>',`reflectedLight.indirectDiffuse*=1.05;float lh=smoothstep(26.,4.,length(vL.xy-vec2(0.,2.)))*smoothstep(12.,2.,vL.z);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.6,.27)*lh*uLamp*.26;`)};
m.customProgramCacheKey=()=>'lf'+kind;return m};
const place=(kind,A)=>{const g=new T.InstancedBufferGeometry(),l=leafGeo(),n=A.length;g.index=l.index;g.attributes={...l.attributes};const q=new Float32Array(n*4),s=new Float32Array(n*4),c=new Uint8Array(n*4),r=new Float32Array(n*4);A.forEach((a,i)=>{q.set([a[3],a[4],a[5],a[6]],i*4);s.set([a[7],a[8],a[0],a[1]],i*4);c.set([a[9]*255,a[10]*255,a[11]*255,kind==='tree'?((a[13]*.37+a[14]*.73)%1+1)%1*255:a[12]?255:0],i*4);r.set([a[2],a[13]||0,a[14]||0,a[15]===undefined?((i*.61803)%1):a[15]],i*4)});
g.setAttribute('iq',new T.InstancedBufferAttribute(q,4));g.setAttribute('is',new T.InstancedBufferAttribute(s,4));g.setAttribute('ic',new T.InstancedBufferAttribute(c,4,true));g.setAttribute('ir',new T.InstancedBufferAttribute(r,4));g.instanceCount=n;const m=new T.Mesh(g,leafMat(kind));m.frustumCulled=false;m.receiveShadow=true;return m};
/* ---- turning helper */
const v3=(x,y,z)=>new T.Vector3(x,y,z),qF=new T.Quaternion(),mF=new T.Matrix4(),X=v3(1,0,0),aim=(d,roll)=>{const z=d.clone().normalize(),up=abs(z.z)>.95?X:v3(0,0,1),x=up.clone().cross(z).normalize(),y=z.clone().cross(x);mF.makeBasis(x,y,z);qF.setFromRotationMatrix(mF);if(roll)qF.multiply(new T.Quaternion().setFromAxisAngle(v3(0,0,1),roll));return [qF.x,qF.y,qF.z,qF.w]};
/* wood: rings along a line */
class Wood{constructor(){this.p=[];this.n=[];this.c=[];this.i=[]}
limb(pts,r0,r1,sg,col){const b=this.p.length/3;let u=v3(1,0,0);pts.forEach((q,k)=>{const d=(pts[k+1]||q).clone().sub(pts[k-1]||q).normalize();const x=u.clone().sub(d.clone().multiplyScalar(u.dot(d)));if(x.length()<.05)x.set(0,1,0).cross(d);x.normalize();const y=d.clone().cross(x),r=mix(r0,r1,k/(pts.length-1));for(let j=0;j<sg;j++){const a=j*2*PI/sg,n=x.clone().multiplyScalar(cos(a)).addScaledVector(y,sin(a));this.p.push(q.x+n.x*r,q.y+n.y*r,q.z+n.z*r);this.n.push(n.x,n.y,n.z);this.c.push(...col)}if(k)for(let j=0;j<sg;j++){const a=b+(k-1)*sg+j,e=b+(k-1)*sg+(j+1)%sg;this.i.push(a,e,a+sg,e,e+sg,a+sg)}})}
mesh(){const g=new T.BufferGeometry(),n=this.p.length/3;g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));const co=new Uint8Array(n*4),ex=new Uint8Array(n*4);for(let i=0;i<n;i++){co.set([...this.c.slice(i*3,i*3+3),255],i*4);ex.set([150,0,235,0],i*4)}g.setAttribute('co',new T.BufferAttribute(co,4,true));g.setAttribute('ex',new T.BufferAttribute(ex,4,true));g.setIndex(this.i);return g}}
const bark=[118,94,72],barkF=[98,74,58],hex=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
/* a tree with real branches, so that it is also beautiful without leaves. fine 0..1 = amount of twigs and leaves */
const tree=(W,L,B,x,y,o)=>{const R=o.R,H=o.h,big=o.fine,tips=[],cols=o.col.map(hex);const grow=(p,d,len,r,k)=>{const n=k?4:6,pts=[p.clone()];let q=p.clone(),e=d.clone();for(let i=1;i<=n;i++){e.add(v3(R()-.5,R()-.5,(R()-.35)*.6).multiplyScalar(k?.34:.10)).normalize();q=q.clone().addScaledVector(e,len/n);pts.push(q)}W.limb(pts,r,r*(k===o.lv?.35:.6),k===0?8:k===1?5:3,o.bark||bark);if(k>=o.lv){tips.push([q,e]);if(k)tips.push([pts[n-1],e]);if(big>.7&&k)tips.push([pts[n-2],e]);return}const m=k===0?o.arms:3;for(let i=0;i<m;i++){const at=k===0?mix(.48,1,(i+.5)/m):mix(.45,1,(i+1)/m),j=min(n-1,floor(at*n)),b=pts[j].clone().lerp(pts[j+1]||pts[j],at*n-j),a=i*2.4+R()*1.1,sp=k===0?mix(1.05,.35,(i+.5)/m):.75;const u=Math.abs(e.z)>.9?v3(1,0,0):v3(0,0,1),s1=u.clone().cross(e).normalize(),s2=e.clone().cross(s1),nd=e.clone().multiplyScalar(cos(sp)).addScaledVector(s1,sin(sp)*cos(a)).addScaledVector(s2,sin(sp)*sin(a));nd.z+=.12;grow(b,nd.normalize(),len*(k===0?.62:.6)*mix(.85,1.15,R()),r*(k===0?.46:.5),k+1)}if(k)grow(pts[n],e,len*.55,r*.6,k+1)};
grow(v3(x,y,-.2),v3(0,0,1),H*.62,o.r,0);const per=max(2,Math.round(o.leaves/tips.length));for(const [q,e] of tips)for(let i=0;i<per;i++){const d=v3(R()-.5,R()-.5,R()-.5).normalize(),s=o.sp*pow(R(),.5),p=q.clone().addScaledVector(d,s),f=d.clone().multiplyScalar(.8).add(v3((R()-.5),(R()-.5),(R()-.8)*.8)),c=cols[floor(R()*cols.length)],z=o.ls*mix(.75,1.3,R());const t=R();L.push([p.x,p.y,p.z,...aim(f,R()*6.3),z,z*.36,...c,0,x,y,t]);if(o.blos&&i<per*.8){const bc=hex(o.blos[floor(R()*o.blos.length)]);B.push([p.x+R()*.2,p.y,p.z,...aim(f,R()*6),z*.62,z*.34,...bc,0,x,y,1+t])}}return {x,y,h:H,r:H*.45}};
/* fir: rows of hanging twigs */
const fir=(W,L,x,y,h,R,n)=>{W.limb([v3(x,y,-.2),v3(x,y,h*.5),v3(x,y,h)],h*.03,.03,6,barkF);const c=['#3F5F45','#4A6B4B','#34523E'].map(hex);for(let i=0;i<n;i++){const t=pow(R(),.8),z=h*(.10+.9*t),r=h*.27*pow(1-t,.85)+.12,a=R()*2*PI,k=mix(.35,1,sqrt(R()));L.push([x+cos(a)*r*k,y+sin(a)*r*k,z-r*k*.28,...aim(v3(cos(a),sin(a),-.42+.2*R()),(R()-.5)*.8),mix(1.1,1.9,R())*h/24,h/24*.42,...c[i%3],0,x,y,R()])}return {x,y,h,r:h*.25,fir:1}};
/* palm for warm countries */
const palm=(W,L,x,y,h,R)=>{const b=(R()-.5)*h*.3,p=[0,.25,.5,.75,1].map(t=>v3(x+b*t*t,y+b*.4*t,h*t-.2));W.limb(p,h*.028,h*.017,7,[139,118,92]);const q=p[4],c=['#6E9A4A','#5C8A44','#86A955'].map(hex);for(let f=0;f<15;f++){const a=f*2.4,l=h*mix(.36,.46,R()),e=mix(.75,-.1,f/15);for(let i=1;i<22;i++){const t=i/22,o=v3(cos(a)*l*t,sin(a)*l*t,l*(e*t-.95*t*t)),d=v3(cos(a),sin(a),e-1.9*t).normalize(),s=v3(-sin(a),cos(a),0);for(const k of[-1,1]){const w=d.clone().multiplyScalar(.75).addScaledVector(s,k).add(v3(0,0,-.45));L.push([q.x+o.x,q.y+o.y,q.z+o.z,...aim(w,0),l*.34*sin(PI*min(.96,t*.85+.14)),h*.012,...c[f%3],0,x,y,0])}}}return {x,y,h,r:h*.3,palm:1}};
/* ---- sky */
const skyMat=()=>new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:C('#6fa3cf')},hor:{value:C('#dfe8ea')},glow:{value:C('#ffd9a0')},gk:{value:.3},sun:{value:v3(0,1,0)},sc:{value:C('#fff')},moon:{value:v3(0,1,0)},mk:{value:0},cl:{value:.3},cc:{value:C('#fff')},cd:{value:C('#b8c2cc')},st:{value:0},t:U.time,w:{value:v3(.01,.004,0)}},
vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
fragmentShader:'precision highp float;'+NOISE+`varying vec3 d;uniform vec3 top,hor,glow,sun,sc,moon,cc,cd,w;uniform float gk,mk,cl,st,t;
float fb(vec3 p){return .5*ns(p)+.25*ns(p*2.03+3.)+.125*ns(p*4.1+7.)+.0625*ns(p*8.2+1.);}
void main(){vec3 n=normalize(d);float h=max(n.z,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,h),.72));float s=max(dot(n,sun),0.);c+=glow*gk*(pow(s,5.)*.35+pow(s,40.)*.45)*(1.-.75*cl);c=mix(c,glow,gk*.55*pow(1.-h,9.)*(.35+.65*pow(s*.5+.5,2.))*(1.-.7*cl));
float dn=dot(n,moon);if(mk>0.){vec3 mx=normalize(cross(moon,vec3(0.,0.,1.))),my=cross(mx,moon);vec2 q=vec2(dot(n,mx),dot(n,my))/.034;float r=length(q);float ms=dn>0.?smoothstep(1.02,.94,r):0.;float ph=smoothstep(-.25,.35,q.x*.8+q.y*.25+.35);c=mix(c,vec3(1.,.95,.84)*(.86+.2*ns(vec3(q*2.2,1.))),ms*ph*mk*(1.-.85*cl));c+=vec3(.55,.62,.8)*mk*pow(max(dn,0.),180.)*.22*(1.-.7*cl);}
if(st>0.&&n.z>.02){vec3 g=n*150.;vec3 i=floor(g);float r=h1(i);vec3 f=fract(g)-.5;c+=vec3(1.,.96,.88)*st*step(.985,r)*smoothstep(.34,.0,length(f))*(.55+.45*sin(t*(.6+r*2.)+r*90.))*(1.-cl);}
c+=sc*smoothstep(.9992,.99965,dot(n,sun))*3.*(1.-cl);
if(n.z>.005){vec2 u=n.xy/(n.z+.13);vec3 p=vec3(u*1.15+w.xy*t,t*.006);float f=fb(p*1.2),a=smoothstep(.62-.52*cl,.86-.42*cl,f+.10*cl);float b=fb(p*1.2+vec3(sun.xy*.25,.0));float li=clamp(.62+(f-b)*3.4,0.,1.);vec3 k=mix(cd,cc,li)+glow*gk*.30*pow(s*.5+.5,4.);c=mix(c,k,a*smoothstep(.005,.16,n.z)*(.72+.28*cl));}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
/* ---- windows: the picture of the room lies deeper than the glass */
const winMat=(tx,o)=>new T.ShaderMaterial({uniforms:{m:{value:tx},b:{value:.6},tint:{value:C('#fff')},sky:U.sky,q:{value:o},fd:U.fd,fc:U.fc},vertexShader:'varying vec2 u;varying vec3 e;attribute vec3 vx,vy,vz;void main(){u=uv;vec3 c=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-position;e=vec3(dot(c,vx),dot(c,vy),dot(c,vz));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec2 u;varying vec3 e;uniform sampler2D m;uniform float b;uniform vec3 tint,sky,fc;uniform float fd;uniform vec2 q;void main(){vec3 d=normalize(e);vec2 p=u-d.xy/max(d.z,.25)*q*2.6;p=clamp(p,vec2(.02),vec2(.98));vec3 c=pow(texture2D(m,p).rgb,vec3(2.2))*tint*b;float f=pow(1.-max(d.z,0.),3.);c=mix(c,sky*.8,.06+.55*f);float fz=length(e)*fd;c=mix(c,fc,(1.-exp(-fz*fz))*.8);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
export {T,PI,cl,mix,ss,rng,C,cm,load,U,uni,HF,NOISE,houseMat,place,Wood,tree,fir,palm,skyMat,winMat,v3,hex,aim};
