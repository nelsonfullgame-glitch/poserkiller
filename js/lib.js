/* Base comum: matemática, ruído, texturas geradas no aparelho e modelador (herdado do Carcará) */
const $=i=>document.getElementById(i);
const {PI,sin,cos,abs,min,max,floor,random,hypot,atan2,sqrt}=Math;
const TAU=PI*2,rnd=(a,b)=>a+random()*(b-a),lerp=(a,b,k)=>a+(b-a)*k,clamp=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},pick=a=>a[floor(random()*a.length)];
const C=h=>new THREE.Color(h);
function tex(w,h,fn,mip){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(!mip){t.generateMipmaps=false;t.minFilter=THREE.LinearFilter}return t}
const hs=(x,y)=>{const s=sin(x*127.1+y*311.7)*43758.5453;return s-floor(s)};
const noi=(x,y)=>{const i=floor(x),j=floor(y),u=ss(0,1,x-i),v=ss(0,1,y-j);return lerp(lerp(hs(i,j),hs(i+1,j),u),lerp(hs(i,j+1),hs(i+1,j+1),u),v)};
function fbm(S,per,oct,seed){const o=new Float32Array(S*S);let amp=.5,sum=0;for(let k=0;k<oct;k++){const p=per<<k,L=new Float32Array(p*p);for(let i=0;i<p*p;i++)L[i]=hs(i%p+seed*17+k*31,floor(i/p)+seed*7);
 for(let y=0;y<S;y++){const fy=y/S*p,j=floor(fy),v=ss(0,1,fy-j),a=j*p,b=(j+1)%p*p;for(let x=0;x<S;x++){const fx=x/S*p,i=floor(fx),u=ss(0,1,fx-i),i2=(i+1)%p;o[y*S+x]+=amp*lerp(lerp(L[a+i],L[a+i2],u),lerp(L[b+i],L[b+i2],u),v)}}sum+=amp;amp*=.55}
 let lo=9,hi=-9;for(const v of o){lo=min(lo,v);hi=max(hi,v)}for(let i=0;i<o.length;i++)o[i]=(o[i]-lo)/(hi-lo);return o}
function dtex(S,f){const d=new Uint8Array(S*S*4);for(let i=0;i<S*S;i++)f(d,i*4,i%S,floor(i/S));const t=new THREE.DataTexture(d,S,S);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}
const NS=256,nA=fbm(NS,4,5,1),nB=fbm(NS,8,4,2),nC=fbm(NS,5,5,3),nD=fbm(NS,16,3,4);
const TN=dtex(NS,(d,i,x,y)=>{const k=y*NS+x;d[i]=nA[k]*255;d[i+1]=nB[k]*255;d[i+2]=nC[k]*255;d[i+3]=nD[k]*255});
const TM=dtex(NS,(d,i,x,y)=>{const H=(a,b)=>{const k=(b&255)*NS+(a&255);return nB[k]*.6+nD[k]*.4},s=7;let nx=(H(x-1,y)-H(x+1,y))*s,ny=(H(x,y-1)-H(x,y+1))*s,l=hypot(nx,ny,1);d[i]=(nx/l*.5+.5)*255;d[i+1]=(ny/l*.5+.5)*255;d[i+2]=255/l;d[i+3]=H(x,y)*255});
const _a=new THREE.Vector3(),_b=new THREE.Vector3(),_n=new THREE.Vector3(),_t=new THREE.Vector3();
class Geo{constructor(){this.P=[];this.N=[]}
 tri(a,b,c,na,nb,nc){_a.subVectors(b,a);_b.subVectors(c,a);_n.crossVectors(_a,_b);if(_n.lengthSq()<1e-12)return;_t.copy(na).add(nb).add(nc);if(_n.dot(_t)<0){[b,c]=[c,b];[nb,nc]=[nc,nb]}for(const v of[a,b,c])this.P.push(v.x,v.y,v.z);for(const v of[na,nb,nc])this.N.push(v.x,v.y,v.z)}
 quad(a,b,c,d,na,nb,nc,nd){this.tri(a,b,c,na,nb,nc);this.tri(b,d,c,nb,nd,nc)}
 done(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.N,3));g.smooth=true;return g}}
const v3n=(x,y,z)=>new THREE.Vector3(x,y,z);

function surf(p,c,nu,nv){
 const nor=(u,v)=>{const e=.006,v0=max(.0005,v-e),v1=min(.9995,v+e),a=p(u+e,v).sub(p(u-e,v)),b=p(u,v1).sub(p(u,v0)),n=a.cross(b),o=p(u,v).sub(c(v));if(n.lengthSq()<1e-14)return o.lengthSq()>1e-9?o.normalize():v3n(0,1,0);n.normalize();if(n.dot(o)<0)n.negate();return n};
 const grid=(G,u0,u1,w0,w1,n,m,d)=>{const Q=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=lerp(u0,u1,i/n),v=lerp(w0,w1,j/m),k=nor(u,v);Q.push([p(u,v).addScaledVector(k,d),k])}
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=Q[j*(n+1)+i],b=Q[j*(n+1)+i+1],e=Q[(j+1)*(n+1)+i],f=Q[(j+1)*(n+1)+i+1];G.quad(a[0],b[0],e[0],f[0],a[1],b[1],e[1],f[1])}return Q};
 return{p,nor,
  body(){const G=new Geo(),Q=grid(G,0,1,0,1,nu,nv,0);for(const[j,v]of[[0,0],[nv,1]]){const o=c(v),q=v3n(0,0,0);q.subVectors(o,c(v?.96:.04)).normalize();for(let i=0;i<nu;i++)G.tri(o,Q[j*(nu+1)+i][0],Q[j*(nu+1)+i+1][0],q,q,q)}return G.done()},
  /* placa em relevo, com borda chanfrada */
  patch(u0,u1,w0,w1,d=.03,n=4,m=4){const G=new Geo(),du=(u1-u0)*.06,dv=(w1-w0)*.06,Q=grid(G,u0+du,u1-du,w0+dv,w1-dv,n,m,d),O=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){if(i&&i<n&&j&&j<m){O.push(null);continue}const u=lerp(u0,u1,i/n),v=lerp(w0,w1,j/m);O.push(p(u,v).addScaledVector(nor(u,v),-.008))}
   const E=[];for(let i=0;i<n;i++)E.push([i,i+1],[m*(n+1)+i,m*(n+1)+i+1]);for(let j=0;j<m;j++)E.push([j*(n+1),(j+1)*(n+1)],[j*(n+1)+n,(j+1)*(n+1)+n]);
   const mid=p((u0+u1)/2,(w0+w1)/2);for(const[a,b]of E){const o=O[a].clone().add(O[b]).multiplyScalar(.5).sub(mid).normalize().add(Q[a][1]).normalize();G.quad(Q[a][0],Q[b][0],O[a],O[b],o,o,o,o)}return G.done()}}}
const cat=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
/* seções: [z, meia largura, altura em cima, altura embaixo, y, quadratura, x] */
function loft(S,nu=24,k=4){const n=S.length-1,at=v=>{const f=clamp(v,0,1)*n,i=min(n-1,floor(f)),t=f-i,r=[];for(let q=0;q<7;q++){const D=q==5?2:0,g=j=>S[clamp(j,0,n)][q]??D;r.push(q?cat(g(i-1),g(i),g(i+1),g(i+2),t):lerp(g(i),g(i+1),t))}return r};
 const c=v=>{const s=at(v);return v3n(s[6],s[4],s[0])};
 return surf((u,v)=>{const s=at(v),a=u*TAU,x=sin(a),y=cos(a),e=2/max(1.2,s[5]);return v3n(s[6]+max(.001,s[1])*Math.sign(x)*abs(x)**e,s[4]+max(.001,y>0?s[2]:s[3])*Math.sign(y)*abs(y)**e,s[0])},c,nu,n*k)}
/* asa: [x, y, bordo de ataque, bordo de fuga, espessura] */
function wingS(S,nu=16,k=2){const n=S.length-1,at=v=>{const f=clamp(v,0,1)*n,i=min(n-1,floor(f)),t=f-i;return S[i].map((a,q)=>lerp(a,S[i+1][q],t))};
 return surf((u,v)=>{const s=at(v),a=u*TAU,t=(1-cos(a))/2;return v3n(s[0],s[1]+s[4]*Math.sign(sin(a))*(sqrt(max(0,t))*(1-t)*2.5+.12*sqrt(max(0,t*(1-t)))),lerp(s[2],s[3],t))},v=>{const s=at(v);return v3n(s[0],s[1],lerp(s[2],s[3],.4))},nu,n*k)}
const lathe=(p,s=20)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),s);
const pipe=(p,r=.03,s=6,k=4)=>{const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q=>v3n(...q))),(p.length-1)*k,r,s,false);return g};
/* interpola tabela [[x,y],...] com curva suave */
const curva=T=>x=>{let i=0;while(i<T.length-2&&x>T[i+1][0])i++;const a=T[i],b=T[i+1],t=clamp((x-a[0])/(b[0]-a[0]),0,1),s=(p,q)=>(q[1]-p[1])/(q[0]-p[0]),d=s(a,b),m=(l,r)=>l*r<=0?0:2*l*r/(l+r),m0=i?m(s(T[i-1],a),d):d,m1=i<T.length-2?m(d,s(b,T[i+2])):d,h=b[0]-a[0],t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a[1]+(t3-2*t2+t)*h*m0+(3*t2-2*t3)*b[1]+(t3-t2)*h*m1};
/* caixa com cantos arredondados de verdade (nenhuma aresta viva) */
function rbox(w,h,d,r=.02,s=2){r=min(r,w/2,h/2,d/2);const n=2*s+1,g=new THREE.BoxGeometry(1,1,1,n,n,n).toNonIndexed(),p=g.attributes.position,q=g.attributes.normal,H=.5/n,b=[w/2-r,h/2-r,d/2-r];
 for(let i=0;i<p.count;i++){const v=[p.getX(i),p.getY(i),p.getZ(i)],m=v.map(a=>a-Math.sign(a)*H),l=hypot(...m)||1;p.setXYZ(i,...v.map((a,k)=>b[k]*Math.sign(a)+m[k]/l*r));q.setXYZ(i,m[0]/l,m[1]/l,m[2]/l)}return g}
/* chapa recortada com furos e chanfro: pts em [x,y] */
function chapa(pts,furos=[],t=.05,bev=.008,seg=2){const V=a=>a.map(q=>new THREE.Vector2(q[0],q[1])),s=new THREE.Shape(V(pts));for(const f of furos)s.holes.push(new THREE.Path(V(f)));const g=new THREE.ExtrudeGeometry(s,{depth:t-2*bev,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev,bevelOffset:-bev,bevelSegments:seg,curveSegments:8});g.translate(0,0,-t/2+bev);return vinco(g)}
/* contorno com cantos redondos */
function redondo(P,r=.05,n=5){const o=[],L=P.length;for(let i=0;i<L;i++){const a=P[(i+L-1)%L],b=P[i],c=P[(i+1)%L],q=b[2]??r,la=hypot(a[0]-b[0],a[1]-b[1]),lc=hypot(c[0]-b[0],c[1]-b[1]),ra=min(q,la*.48)/la,rc=min(q,lc*.48)/lc,p0=[lerp(b[0],a[0],ra),lerp(b[1],a[1],ra)],p1=[lerp(b[0],c[0],rc),lerp(b[1],c[1],rc)];for(let k=0;k<=n;k++){const t=k/n,u=1-t;o.push([u*u*p0[0]+2*u*t*b[0]+t*t*p1[0],u*u*p0[1]+2*u*t*b[1]+t*t*p1[1]])}}return o}
/* normais suaves só onde o ângulo é pequeno */
function vinco(g,lim=.72){g=g.index?g.toNonIndexed():g;g.computeVertexNormals();const P=g.attributes.position.array,N=g.attributes.normal.array,H=new Map(),q=v=>Math.round(v*2000);
 for(let i=0;i<P.length;i+=3){const k=q(P[i])+','+q(P[i+1])+','+q(P[i+2]);let a=H.get(k);if(!a)H.set(k,a=[]);a.push(i)}const M=N.slice();
 for(const a of H.values())for(const i of a){let x=0,y=0,z=0;for(const j of a)if(M[i]*M[j]+M[i+1]*M[j+1]+M[i+2]*M[j+2]>lim){x+=M[j];y+=M[j+1];z+=M[j+2]}const l=hypot(x,y,z)||1;N[i]=x/l;N[i+1]=y/l;N[i+2]=z/l}return g}
/* Junta peças numa malha só. peça = [geometria, material{c,m,r,g}, pos, rot, escala, extra{mir,ry,par}] */
const _M=new THREE.Matrix4(),_M2=new THREE.Matrix4(),_E=new THREE.Euler(),_Q=new THREE.Quaternion();
function junta(parts,extra){
 const P=[],N=[],K=[],R=[],X=[];
 for(const[g0,mt,p=[0,0,0],r=[0,0,0],s=[1,1,1],o={}]of parts){
  const g=g0.index?g0.toNonIndexed():g0,A=g.attributes.position.array,B=g.attributes.normal.array;_E.set(...r);
  _M.compose(new THREE.Vector3(...p),_Q.setFromEuler(_E),new THREE.Vector3(...(s.length?s:[s,s,s])));
  if(o.ry)_M.premultiply(_M2.makeRotationY(o.ry));if(o.rx)_M.premultiply(_M2.makeRotationX(o.rx));if(o.t)_M.premultiply(_M2.makeTranslation(...o.t));if(o.mir)_M.premultiply(_M2.makeScale(-1,1,1));
  const e=_M.elements,nm=new THREE.Matrix3().getNormalMatrix(_M).elements,fl=_M.determinant()<0,n=A.length/3,c=C(mt.c||'#888'),gl=mt.g||0,cc=g.attributes.color?.array;
  for(let t=0;t<n;t++){const i=(fl?floor(t/3)*3+[0,2,1][t%3]:t)*3,x=A[i],y=A[i+1],z=A[i+2],a=B[i],b=B[i+1],d=B[i+2];
   P.push(e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]);
   const u=nm[0]*a+nm[3]*b+nm[6]*d,v=nm[1]*a+nm[4]*b+nm[7]*d,w=nm[2]*a+nm[5]*b+nm[8]*d,l=hypot(u,v,w);if(l>1e-4)N.push(u/l,v/l,w/l);else{/* normal nula: usa a da face */const k=floor(t/3)*9,X=j=>[e[0]*A[k+j]+e[4]*A[k+j+1]+e[8]*A[k+j+2],e[1]*A[k+j]+e[5]*A[k+j+1]+e[9]*A[k+j+2],e[2]*A[k+j]+e[6]*A[k+j+1]+e[10]*A[k+j+2]],[p,q,r]=[X(0),X(3),X(6)],a=q.map((z,i)=>z-p[i]),b=r.map((z,i)=>z-p[i]),f=fl?-1:1,m=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],h=hypot(...m);h>1e-12?N.push(m[0]/h*f,m[1]/h*f,m[2]/h*f):N.push(0,1,0)}
   const q=cc?[cc[i],cc[i+1],cc[i+2]]:[1,1,1];K.push(c.r*q[0],c.g*q[1],c.b*q[2]);R.push(mt.m??0,mt.r??.6,gl);if(extra)X.push(...(o.x||[0,0,0,0]))}}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setAttribute('color',new THREE.Float32BufferAttribute(K,3));G.setAttribute('aR',new THREE.Float32BufferAttribute(R,3));if(extra)G.setAttribute('aX',new THREE.Float32BufferAttribute(X,4));return G}
const esp=a=>a.flatMap(p=>{const q=p.slice();while(q.length<6)q.push([undefined,undefined,[0,0,0],[0,0,0],[1,1,1],{}][q.length]);const r=q.slice();r[5]={...q[5],mir:1};return[q,r]});

/* ---------- Materiais: tudo recebe a curva da estrada no vértice ---------- */
const U={uN:{value:TN},uM:{value:TM},uT:{value:0},uS:{value:0},uB:{value:new THREE.Vector2()},uFl:{value:1},uGo:{value:0},uRim:{value:C('#8a70c8')},uR:{value:null},uRM:{value:new THREE.Matrix4()},uRK:{value:0},uEm:{value:1},uMol:{value:.6},uAl:{value:1},uGC:{value:C('#4a3a58')},uAsf:{value:C('#2c2833')}};
/* a estrada curva e sobe com o quadrado da distância à frente da van */
const CURVA='uniform highp vec2 uB;uniform float uFl;\nvec4 dobra(vec4 w){float d=max(0.,-w.z-6.);d*=d;w.x+=uB.x*d;w.y+=uB.y*d*uFl;return w;}\n';
/* relevo do acostamento em diante e rolagem infinita dos objetos em lote */
const LEN=240;
const TERRA='uniform highp float uS;uniform sampler2D uN;uniform float uT,uAl;\nfloat terra(vec2 p){float a=smoothstep(6.6,24.,abs(p.x));return a*(texture2D(uN,p*vec2(.011,.0125)).r*4.6-1.1)*uAl+a*texture2D(uN,p*.06).g*.45;}\n';
const ROLA=`{float z0=instanceMatrix[3].z,zn=mod(z0+uS,${LEN}.)-${LEN-22}.;wB.z+=zn-z0;wB.y+=terra(vec2(instanceMatrix[3].x,zn-uS));}`;
function sombra(o,f){const m=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});m.customProgramCacheKey=()=>'s'+f.k;m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.vertexShader=(f.rola?TERRA:'uniform float uT;\n')+(f.vp||'')+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+(f.ver||'')).replace('#include <project_vertex>','vec4 wB=modelMatrix*instanceMatrix*vec4(transformed,1.);'+(f.rola?ROLA:'')+'vec4 mvPosition=viewMatrix*wB;gl_Position=projectionMatrix*mvPosition;')};o.customDepthMaterial=m}
function curvar(m,f={},key=''){
 m.customProgramCacheKey=()=>'k'+key;
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U,f.un||{});
  sh.vertexShader=(f.rola||f.terra?TERRA:'')+CURVA+(f.vp||'')+(f.puro?'':'varying highp vec3 vO,vW;varying vec3 vWN;attribute vec3 aR;varying vec3 vR;\n')+sh.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\n'+(f.ver||'')).replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n'+(f.vn||''))
   .replace('#include <project_vertex>',`vec4 wB=vec4(transformed,1.);
#ifdef USE_INSTANCING
wB=instanceMatrix*wB;
#endif
wB=modelMatrix*wB;${f.rola?ROLA:''}vec4 wP=wB;${f.puro?'':`vW=wB.xyz;vO=position;vR=aR;vec3 nB=objectNormal;
#ifdef USE_INSTANCING
nB=mat3(instanceMatrix)*nB;
#endif
vWN=normalize(mat3(modelMatrix)*nB);`}wB=dobra(wB);vec4 mvPosition=viewMatrix*wB;gl_Position=projectionMatrix*mvPosition;`)
   .replace('#include <worldpos_vertex>','vec4 worldPosition=wP;');
  let s=(f.puro?'':'uniform sampler2D uN,uM,uR;uniform highp float uS;uniform float uT,uGo,uRK,uEm,uMol;uniform vec3 uRim;varying highp vec3 vO,vW;varying vec3 vWN,vR;\n')+(f.fp||'')+sh.fragmentShader;
  const I=(k,c)=>{if(c)s=s.replace(`#include <${k}>`,`#include <${k}>\n${c}`)};
  I('color_fragment',f.col);I('roughnessmap_fragment',f.rough);I('metalnessmap_fragment',f.met);I('normal_fragment_maps',f.nor);I('emissivemap_fragment',f.emi);sh.fragmentShader=s};return m}
const VN=c=>`normalize((viewMatrix*vec4(${c},0.)).xyz)`;
/* peças: metal/rugosidade por vértice, riscos, sujeira e sangue */
const PECA={col:`vec4 n0=texture2D(uN,vO.zy*.9+vO.x*.37),n1=texture2D(uN,vO.xz*2.7+vO.y*1.3);float suj=smoothstep(.95,.15,vO.y)*(.35+.65*n0.g)*(1.-vR.z);
 diffuseColor.rgb=mix(diffuseColor.rgb*(.88+.22*n1.r),vec3(.085,.07,.065),suj*.42);float sg=smoothstep(.62-.4*uGo,.75-.4*uGo,n0.r*.55+n0.b*.3+(vO.z<0.?.22:0.)-vO.y*.09)*step(.01,uGo)*(1.-vR.z);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.004,.006),sg*.85);`,
 met:'metalnessFactor=vR.x*(1.-suj*.6)*(1.-sg);',rough:'roughnessFactor=mix(clamp(vR.y*(.8+.4*n1.g)+suj*.35,.04,1.),.18,sg*.8);',emi:'totalEmissiveRadiance+=vColor*vR.z*uEm;float nvR=clamp(dot(normal,normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=uRim*pow(1.-nvR,3.)*.22;'};
const MAT=curvar(new THREE.MeshPhysicalMaterial({vertexColors:true,metalness:0,roughness:1,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:1}),PECA,'peca');
const malha=(g,m=MAT,s=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=s;return o};

/* versão leve de uma malha: junta vértices vizinhos (mesma parte do corpo) e descarta triângulos que somem */
function leve(g,c){if(g.index)g=g.toNonIndexed();const A=g.attributes,p=A.position.array,X=A.aX?.array,n=p.length/3,id=new Map(),K=new Int32Array(n),S=[];
 for(let i=0;i<n;i++){let k=((Math.round(p[i*3]/c)+4000)*8192+Math.round(p[i*3+1]/c)+4000)*8192+Math.round(p[i*3+2]/c)+4000;if(X)k=k*16+Math.round(X[i*4])%16;let j=id.get(k);if(j===undefined){j=S.length;id.set(k,j);S.push([0,0,0,0])}K[i]=j;const s=S[j];s[0]+=p[i*3];s[1]+=p[i*3+1];s[2]+=p[i*3+2];s[3]++}
 const V=[];for(let i=0;i<n;i+=3)if(K[i]!=K[i+1]&&K[i+1]!=K[i+2]&&K[i]!=K[i+2])V.push(i,i+1,i+2);
 const G=new THREE.BufferGeometry();for(const k in A){const a=A[k],z=a.itemSize,o=new Float32Array(V.length*z);V.forEach((v,i)=>{if(k=='position'){const s=S[K[v]];for(let q=0;q<3;q++)o[i*3+q]=s[q]/s[3]}else for(let q=0;q<z;q++)o[i*z+q]=a.array[v*z+q]});G.setAttribute(k,new THREE.BufferAttribute(o,z,a.normalized))}return G}
