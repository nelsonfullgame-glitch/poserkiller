/* ============================================================
   Luz, céu, reflexo e pós-processamento (base do Carcará)
   ============================================================ */
let R;try{R=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'})}catch(e){$('vin').hidden=true;$('bGo').textContent=TX('Este aparelho não abre 3D');throw e}
let pr=1;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
S.fog=new THREE.FogExp2(0x3a2a55,.0135);
const hemi=new THREE.HemisphereLight(0xffffff,0x201020,.5),lua=new THREE.DirectionalLight(0xcdbcff,1.1);lua.position.set(-14,20,-16);lua.target.position.set(0,0,-10);S.add(hemi,lua,lua.target);
{const q=lua.shadow,c=q.camera;c.left=-20;c.right=20;c.top=26;c.bottom=-22;c.near=1;c.far=75;q.bias=-.0008;q.normalBias=.05;q.radius=2.5}
/* farol: um cone largo com desenho de facho duplo, projetando a sombra dos zumbis */
const cookie=tex(256,256,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter';for(const x of[92,164]){for(const[rx,ry,a]of[[92,56,.38],[56,34,.5],[24,16,.7]]){g.save();g.translate(x,132);g.scale(rx,ry);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,`rgba(255,238,205,${a})`);q.addColorStop(.6,`rgba(255,226,180,${a*.45})`);q.addColorStop(1,'rgba(255,210,150,0)');g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()}}});
const farol=new THREE.SpotLight(0xffe9c4,26,78,.62,.6,1.15);farol.map=cookie;farol.shadow.camera.near=1;farol.shadow.bias=-.002;farol.shadow.normalBias=.04;farol.shadow.radius=2;
const LP=[0,1,2].map(()=>{const l=new THREE.PointLight(0xffa050,0,22,1.6);S.add(l);return l});let lpi=0;
function luz(x,y,z,i,c=0xff9a4a,l=.35){const p=LP[1+(lpi=(lpi+1)%2)];p.position.set(x,y,z);p.color.set(c);p.i=i;p.l=p.t=l}
/* climas */
const CL=[
 {fog:'#3f3354',top:'#090716',hor:'#7d5c94',sun:'#d6caff',hs:'#8e84b0',hg:'#2a2030',lua:'#efe2ff',cap:'#6d6a7c',asf:'#4a4454'},
 {fog:'#2f4432',top:'#050c0b',hor:'#6e8c4e',sun:'#d2e6a8',hs:'#84986c',hg:'#1e2416',lua:'#f2f4c8',cap:'#6f7a3a',asf:'#474a46'},
 {fog:'#4a2a2e',top:'#120a1c',hor:'#bc4f22',sun:'#ffc09a',hs:'#86789a',hg:'#2e1c20',lua:'#ff8a58',cap:'#5a4a40',asf:'#474248'}
].map(o=>{for(const k in o)o[k]=C(o[k]);return o});
const now={};for(const k in CL[0])now[k]=CL[0][k].clone();U.uGC.value=now.cap;U.uAsf.value=now.asf;let clima=0;
const LUA=new THREE.Vector3(-.26,.24,-1).normalize();
const sky=new THREE.Mesh(new THREE.SphereGeometry(400,32,20),new THREE.ShaderMaterial({side:1,depthWrite:false,fog:false,uniforms:{a:{value:now.top},b:{value:now.hor},c:{value:now.fog},l:{value:now.lua},n:{value:TN},t:{value:0},m:{value:LUA},r:{value:0}},
 vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform vec3 a,b,c,l,m;uniform sampler2D n;uniform float t,r;varying vec3 d;void main(){vec3 q=normalize(d);float h=q.y;vec3 k=mix(b*.55,a,smoothstep(.0,.5,h));
 vec2 s=floor(q.xy/(1.2+abs(q.z))*230.);float e=fract(sin(dot(s,vec2(12.98,78.23)))*43758.5);vec2 sf=fract(q.xy/(1.2+abs(q.z))*230.)-.5;k+=step(.9965,e)*smoothstep(.3,.05,length(sf))*smoothstep(.12,.4,h)*(.5+.5*sin(t*2.+e*900.))*.8;
 float M=max(0.,dot(q,m));vec3 u=normalize(cross(m,vec3(0.,1.,0.))),v=cross(u,m);vec2 g=vec2(dot(q,u),dot(q,v))/.105;float R=length(g),D=smoothstep(1.,.96,R);
 float cr=texture2D(n,g*.16+.31).r*.6+texture2D(n,g*.42+.1).b*.4;vec3 lu=l*(1.15-.75*smoothstep(.38,.62,cr))*(1.-.35*R*R);k=mix(k,lu*1.35,D);
 k+=l*(pow(M,260.)*.55+pow(M,40.)*.22+pow(M,7.)*.12)*(1.-D);
 vec2 p=q.xz/(h+.14)*.10;float w=texture2D(n,p+t*.0025).r*.55+texture2D(n,p*2.6-t*.003).b*.45;float nu=smoothstep(.44,.72,w)*smoothstep(.015,.2,h);k=mix(k,b*.42+l*pow(M,10.)*.6+.015,nu*.78);
 k+=vec3(.8,.75,1.)*r*(.25+nu);k=mix(c*(h<0.?.6:1.),k,smoothstep(-.01,.13,h));gl_FragColor=vec4(k,1.);}`}));S.add(sky);
/* horizonte recortado de cada fase */
const HOR=[0,1,2].map(f=>{const t=tex(1024,256,(g,w,h)=>{let sd=f*50+3;const rn=()=>hs(sd++*.61,sd*2.3);for(let k=0;k<2;k++){g.fillStyle=k?'#fff':'rgba(255,255,255,.55)';g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=8)g.lineTo(x,h*(f==2?.86:.62-k*-.16)-noi(x*.012+k*9+f*5,3)*h*(f==1?.14:.34)*(x>40&&x<w-40?1:.7));g.lineTo(w,h);g.fill();
  if(f<2)for(let i=0;i<(f?60:190);i++){const x=rn()*w,b=h*.8-noi(x*.012+k*9+f*5,3)*h*.25+14,l=16+rn()*(f?16:36);g.beginPath();g.moveTo(x-l*.2,b+20);g.lineTo(x,b-l);g.lineTo(x+l*.2,b+20);g.fill()}
  else{for(let i=0;i<44;i++){const x=rn()*w,L=18+rn()*38,H=(k?50:90)+rn()*(k?80:120);g.fillRect(x,h-H,L,H);if(rn()<.4)g.fillRect(x+L*.4,h-H-24,3,26);g.globalCompositeOperation='destination-out';for(let y=h-H+8;y<h-14;y+=11)for(let q=x+4;q<x+L-5;q+=9)if(rn()<.22)g.fillRect(q,y,4,5);g.globalCompositeOperation='source-over'}}}},1);
 const m=new THREE.Mesh(new THREE.CylinderGeometry(300,300,84,48,1,true,PI*.62,PI*.76),new THREE.ShaderMaterial({side:1,transparent:true,depthWrite:false,fog:false,uniforms:{t:{value:t},c:{value:now.fog},b:{value:now.top}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;uniform vec3 c,b;varying vec2 u;void main(){float a=texture2D(t,vec2(u.x*2.,u.y)).a;gl_FragColor=vec4(mix(c,mix(b,c,.35),smoothstep(.1,.75,u.y)),a);}'}));t.wrapS=THREE.RepeatWrapping;m.position.y=32;m.visible=f==0;m.renderOrder=-1;S.add(m);return m});
/* feixes de farol na neblina */
const FEIXE=curvar(new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:2,blending:THREE.AdditiveBlending,uniforms:{uN:U.uN,uT:U.uT,uFl:U.uFl,uB:U.uB,uS:U.uS,k:{value:1}},vertexShader:CURVA+'varying vec3 p,w,n;void main(){p=position;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*dobra(q);}',fragmentShader:'uniform sampler2D uN;uniform float uT,k;uniform highp float uS;varying vec3 p,w,n;void main(){float l=clamp(-p.z/26.,0.,1.);vec3 v=normalize(cameraPosition-w);float f=pow(abs(dot(normalize(n),v)),1.6);float z=texture2D(uN,vec2(w.x*.05+uT*.02,(w.z-uS)*.045)).r*.6+texture2D(uN,vec2(w.y*.2+uT*.03,(w.z-uS)*.09)).b*.4;gl_FragColor=vec4(vec3(1.,.88,.66)*f*pow(1.-l,1.7)*smoothstep(0.,.03,l)*(.25+1.3*smoothstep(.3,.75,z))*k*.34,1.);}'}),{puro:1},'feixe');FEIXE.onBeforeCompile=()=>{};
const feixeG=(()=>{const g=new THREE.CylinderGeometry(.09,3.1,26,28,10,true);g.translate(0,-13,0);g.rotateX(PI/2);g.scale(1,.55,1);g.rotateX(-.035);return g})();

/* ---------- Pós ---------- */
const HF=R.capabilities.isWebGL2&&(R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float'))?THREE.HalfFloatType:THREE.UnsignedByteType;
const LV=[{n:'Ultra',pr:2,ms:4,sh:2048,fs:1024,rf:.5,ao:1,mb:1},{n:'Alto',pr:1.6,ms:4,sh:1024,fs:1024,rf:.4,ao:1,mb:1},{n:'Médio',pr:1.3,ms:4,sh:1024,fs:0,rf:.3,ao:0,mb:1},{n:'Leve',pr:1.1,ms:0,sh:1024,fs:0,rf:.22,ao:0,mb:0},{n:'Mínimo',pr:.9,ms:0,sh:0,fs:0,rf:0,ao:0,mb:0}];
const store={get(k,d){try{return JSON.parse(localStorage.getItem('poserkiller.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('poserkiller.'+k,JSON.stringify(v))}catch{}}};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let gfx=store.get('gfx',0),lv=gfx?[0,0,2,3][gfx]:store.get('lv',1),RT={};
const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),qm=new THREE.Mesh(new THREE.BufferGeometry());qm.geometry.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));qm.frustumCulled=false;qs.add(qm);
const pm=(un,f)=>new THREE.ShaderMaterial({uniforms:Object.fromEntries(Object.entries(un).map(([k,v])=>[k,{value:v}])),vertexShader:'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;\n'+f,depthTest:false,depthWrite:false});
const V2=()=>new THREE.Vector2(),IV=new THREE.Matrix4(),VP=new THREE.Matrix4(),WP='uniform mat4 iv;vec3 wp(vec2 q,float d){vec4 h=iv*vec4(vec3(q,d)*2.-1.,1.);return h.xyz/h.w;}\n';
/* a profundidade precisa de highp: sem isso o celular lê em meia precisão e a oclusão vira listras no chão */
const mAO=pm({d:null,iv:IV,vp:VP,cp:cam.position},WP+`uniform highp sampler2D d;uniform mat4 vp;uniform vec3 cp;
void main(){float z=texture2D(d,u).r;if(z>.9999){gl_FragColor=vec4(1.);return;}vec3 p=wp(u,z),n=normalize(cross(dFdx(p),dFdy(p)));if(dot(n,cp-p)<0.)n=-n;
 float r=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,o=0.;
 for(int i=0;i<10;i++){float f=float(i),a=r+f*2.4,h=(f+.5)/10.;vec3 t=normalize(abs(n.y)>.9?vec3(1.,0.,0.):cross(n,vec3(0.,1.,0.))),b=cross(n,t);
  vec3 q=p+(t*cos(a)*sqrt(1.-h*.7)+b*sin(a)*sqrt(1.-h*.7)+n*(.22+h*.7))*(.1+.75*h);vec4 c=vp*vec4(q,1.);vec2 s=c.xy/c.w*.5+.5;vec3 w=wp(s,texture2D(d,s).r);
  float dl=length(q-cp)-length(w-cp);o+=step(.025,dl)*smoothstep(1.6,.4,dl);}
 gl_FragColor=vec4(vec3(1.-o/10.),1.);}`);
/* junta oclusão, desfoque de velocidade e neblina baixa iluminada pelos faróis */
const mRE=pm({c:null,d:null,ao:null,n:TN,iv:IV,vp:VP,px:V2(),fc:now.fog,cp:cam.position,k:new THREE.Vector4(),v:new THREE.Vector4(),s:0,t:0,uB:U.uB.value},WP+`uniform sampler2D c,ao,n;uniform highp sampler2D d;uniform mat4 vp;uniform vec2 px,uB;uniform vec3 fc,cp;uniform vec4 k,v;uniform highp float s;uniform float t;
void main(){float z=texture2D(d,u).r;vec3 x=texture2D(c,u).rgb;vec3 p=wp(u,z);float D=max(0.,-p.z-6.);D*=D;vec3 q0=p-vec3(uB*D,0.);bool van=abs(q0.x-v.x)<1.35&&q0.z<2.75&&q0.z>-2.75&&q0.y>.08;
 if(k.z>0.&&z<.9999&&!van){vec4 h=vp*vec4(p-vec3(0.,0.,v.y),1.);vec2 m=(h.xy/h.w*.5+.5-u);float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5,w=1.;
  for(int i=0;i<7;i++){vec2 q=u+m*((float(i)+j+.5)/7.-.5);float g=step(z-.0025,texture2D(d,q).r);x+=min(texture2D(c,q).rgb,3.)*g;w+=g;}x/=w;}
 if(k.x>0.){float a=0.;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px*1.5;a+=texture2D(ao,u+o).r;}a*=.25;float l=dot(x,vec3(.3,.59,.11));x*=mix(vec3(1.),mix(vec3(.07,.04,.08),vec3(1.),a),.92*(1.-smoothstep(.7,1.4,l)));}
 if(k.y>0.){vec3 r=p-cp;float L=min(length(r),120.);r=normalize(r);float o=0.,lit=0.,j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));float a0=max(0.,(cp.y-2.6)/max(.02,-r.y));a0=min(a0,L);if(r.y>-.02)a0=L*step(2.6,cp.y);float st=(L-a0)/7.;
  for(int i=0;i<7;i++){vec3 q=cp+r*(a0+st*(float(i)+j));float e=max(0.,-q.z-6.);e*=e;q.xy-=uB*e;float m=texture2D(n,vec2(q.x*.03+t*.012,(q.z-s)*.021)).r*.65+texture2D(n,vec2(q.x*.09-t*.02,(q.z-s)*.06+q.y*.1)).b*.35;float g=exp(-max(q.y,0.)*1.15)*smoothstep(.34,.7,m)*st;if(abs(q.x-v.x)<1.1&&abs(q.z)<2.6)g*=.15;o+=g;
   float ah=-q.z-2.;lit+=g*step(0.,ah)*exp(-pow((q.x-v.x)/(1.+ah*.17),2.))*exp(-ah*.045);}
  float f=1.-exp(-o*k.y);x=mix(x,fc*1.12,f*.8);x+=vec3(1.,.84,.6)*(1.-exp(-lit*k.y*.55))*v.z;}
 gl_FragColor=vec4(x,1.);}`);
const TH=HF==THREE.HalfFloatType?'.98':'.8';
const mBR=pm({c:null,px:V2()},`uniform sampler2D c;uniform vec2 px;void main(){vec3 x=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px;vec3 q=min(texture2D(c,u+o).rgb,6.);float m=max(q.r,max(q.g,q.b));x+=q*smoothstep(${TH},${TH}+.45,m);}gl_FragColor=vec4(x*.25,1.);}`);
const mBL=pm({c:null,px:V2()},`uniform sampler2D c;uniform vec2 px;void main(){gl_FragColor=vec4(texture2D(c,u).rgb*.227+(texture2D(c,u+px*1.385).rgb+texture2D(c,u-px*1.385).rgb)*.316+(texture2D(c,u+px*3.23).rgb+texture2D(c,u-px*3.23).rgb)*.0703,1.);}`);
/* lente: brilho, turbo com aberração e linhas, ACES, cor, vinheta e grão */
const mFI=pm({c:null,b0:null,b1:null,b2:null,as:1,t:0,hu:0,tu:0,ex:1.5,sh:C('#fff'),hi:C('#fff')},`uniform sampler2D c,b0,b1,b2;uniform float as,t,hu,tu,ex;uniform vec3 sh,hi;
void main(){vec2 ce=u-vec2(.5,.56);float cv=dot(ce,ce);vec2 q=u-ce*tu*.05*(1.-cv);vec2 ca=ce*(.0026*cv*4.+hu*.012+tu*.012*cv*3.);vec3 x=vec3(texture2D(c,q+ca).r,texture2D(c,q).g,texture2D(c,q-ca).b);
 if(tu>.02){vec3 y=vec3(0.);for(int i=1;i<6;i++)y+=texture2D(c,q-ce*float(i)*.022*tu).rgb;x=mix(x,y/5.,smoothstep(.06,.4,cv)*tu*.8);}
 x+=texture2D(b0,q).rgb*.22+texture2D(b1,q).rgb*.19+texture2D(b2,q).rgb*.18;
 x=pow(max(x,0.),vec3(2.15))*ex;x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);x=pow(clamp(x*1.05,0.,1.),vec3(1./2.2));
 float l=dot(x,vec3(.3,.59,.11));x=mix(vec3(l),x,1.08);x*=mix(sh,hi,smoothstep(.05,.7,l));vec2 e2=u-.5;x*=1.-dot(e2,e2)*1.1;x.r+=hu*cv*.8;
 x+=(fract(sin(dot(gl_FragCoord.xy+t,vec2(12.98,78.23)))*43758.5)-.5)*.026;gl_FragColor=vec4(x,1.);}`);
function pass(m,rt){qm.material=m;R.setRenderTarget(rt);R.render(qs,qc)}
const mkRT=(w,h,o={})=>new THREE.WebGLRenderTarget(max(2,floor(w)),max(2,floor(h)),{type:HF,depthBuffer:false,...o});
function alvos(){
 for(const k in RT){RT[k].depthTexture?.dispose();RT[k].dispose()}RT={};const L=LV[lv],v=R.getDrawingBufferSize(new THREE.Vector2()),w=v.x,h=v.y;
 RT.a=mkRT(w,h,{depthBuffer:true,samples:L.ms});RT.a.depthTexture=new THREE.DepthTexture(RT.a.width,RT.a.height);RT.b=mkRT(w,h);for(let i=0;i<3;i++){const s=4<<i;RT['x'+i]=mkRT(w/s,h/s);RT['y'+i]=mkRT(w/s,h/s)}
 if(L.ao)RT.ao=mkRT(w/2,h/2,{type:THREE.UnsignedByteType});if(L.rf)RT.rf=mkRT(w*L.rf,h*L.rf,{depthBuffer:true});U.uR.value=L.rf?RT.rf.texture:TN;U.uRK.value=L.rf?1:0;
 for(const[l,s]of[[lua,L.sh],[farol,L.fs]]){const on=s>0;if(l.castShadow!=on||l.shadow.mapSize.x!=(s||512)){l.castShadow=on;l.shadow.mapSize.set(s||512,s||512);l.shadow.map?.dispose();l.shadow.map=null}}}
/* reflexo planar: a cena vista por baixo do asfalto */
const mc=new THREE.PerspectiveCamera(),mp=new THREE.Plane(),mv4=new THREE.Vector4(),mq=new THREE.Vector4(),m3=new THREE.Vector3(),mf=new THREE.Vector3();
function espelho(){
 mc.position.copy(cam.position);mc.position.y=-cam.position.y;mf.set(0,0,-1).applyQuaternion(cam.quaternion);m3.copy(cam.position).add(mf);m3.y=-m3.y;mc.up.set(0,1,0).applyQuaternion(cam.quaternion);mc.up.y*=-1;mc.lookAt(m3);mc.up.set(0,1,0).applyQuaternion(cam.quaternion);mc.up.x*=-1;mc.up.z*=-1;mc.lookAt(m3);
 mc.near=cam.near;mc.far=cam.far;mc.updateMatrixWorld();mc.projectionMatrix.copy(cam.projectionMatrix);U.uRM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mc.projectionMatrix).multiply(mc.matrixWorldInverse);
 const keep=U.uR.value;chao.visible=false;BG.o.visible=false;for(const o of SEMREF)o.visible=false;U.uFl.value=-1;U.uR.value=TN;perto(1);U.uRK.value=0;R.setRenderTarget(RT.rf);R.render(S,mc);perto(0);U.uR.value=keep;U.uRK.value=1;U.uFl.value=1;chao.visible=true;BG.o.visible=true;for(const o of SEMREF)o.visible=true}
const SEMREF=[];
const PMR=new THREE.PMREMGenerator(R),ESc=new THREE.Scene();let envRT=null;ESc.add(new THREE.Mesh(sky.geometry,sky.material));
function env(){const o=envRT;envRT=PMR.fromScene(ESc,0,.1,600);S.environment=envRT.texture;o?.dispose()}
const GR=[['#d8cbf0','#fff2e2'],['#d2e6c8','#fbf6dc'],['#e6d0d4','#fff0dc'],['#e2d6e8','#fff4e6']].map(a=>a.map(C));
let dorK=0,turK=0,expo=1.5;
function render(dt){
 const L=LV[lv];cam.updateMatrixWorld();VP.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);IV.copy(VP).invert();sky.position.copy(cam.position);sky.material.uniforms.t.value=T;
 R.shadowMap.autoUpdate=true;if(L.rf&&!GAR.on&&!PE.on){espelho();R.shadowMap.autoUpdate=false}
 R.setRenderTarget(RT.a);R.render(S,cam);const dtx=RT.a.depthTexture;if(L.ao){mAO.uniforms.d.value=dtx;pass(mAO,RT.ao)}
 const r=mRE.uniforms;r.c.value=RT.a.texture;r.d.value=dtx;r.ao.value=RT.ao?.texture;r.px.value.set(2/RT.a.width,2/RT.a.height);r.k.value.set(L.ao,GAR.on?0:PE.on?.028:[.085,.07,.055][clima],L.mb&&!calm&&!GAR.on&&!PE.on?1:0,0);r.v.value.set(PE.on?1e3:V.g.position.x,(modo=='titulo'?.07:min(.9,vel/55)),farolK*.3,0);r.s.value=scroll;r.t.value=T;pass(mRE,RT.b);
 let src=RT.b;for(let i=0;i<3;i++){const x=RT['x'+i],y=RT['y'+i];mBR.uniforms.c.value=mBL.uniforms.c.value=src.texture;if(i==0){mBR.uniforms.px.value.set(1/src.width,1/src.height);pass(mBR,x)}else{mBL.uniforms.px.value.set(1/src.width,0);pass(mBL,x)}
  mBL.uniforms.c.value=x.texture;mBL.uniforms.px.value.set(1.3/x.width,0);pass(mBL,y);mBL.uniforms.c.value=y.texture;mBL.uniforms.px.value.set(0,1.3/x.height);pass(mBL,x);src=x}
 const f=mFI.uniforms;f.c.value=RT.b.texture;f.b0.value=RT.x0.texture;f.b1.value=RT.x1.texture;f.b2.value=RT.x2.texture;f.as.value=cam.aspect;f.t.value=T%10*60;dorK=max(0,dorK-dt*1.8);f.hu.value=calm?0:dorK*(PE.on?.45:1);f.tu.value=calm?0:turK;f.ex.value=expo;const g=GR[GAR.on?3:clima];f.sh.value.lerp(g[0],min(1,dt*2));f.hi.value.lerp(g[1],min(1,dt*2));pass(mFI,null)}
function setLv(n){lv=clamp(n,0,4);pr=min(devicePixelRatio||1,LV[lv].pr);tamanho();alvos()}
