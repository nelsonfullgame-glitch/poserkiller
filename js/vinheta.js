/* Assinatura do estúdio: a tampa de metal cai no fundo preto, bate, racha tudo e assenta.
   Cena própria, montada só na abertura e descartada no fim. Tempos iguais aos de som/vinheta.mp3 */
const VIN=(()=>{
 const HIT=.62,QUICA=[.30,.50,.66,.79,.90,.99,1.06,1.12],FIM=3.5,SOME=.4,RD=1.13,ESP=.2;
 let s,c,rt,mF,disco,giro,mp,peds,cacos,cv,poeira,fagulha,fv,luz,brilho,t=-1,bateu=0,ok=0,som=null,buf=null,treme=0,on=0,nq=0,lix=[],dec=null;
 const img=(n,srgb)=>new Promise(r=>{const x=new THREE.TextureLoader().load('img/'+n+'.jpg',()=>r(x),undefined,()=>r(x));if(srgb)x.encoding=THREE.sRGBEncoding;x.anisotropy=8;lix.push(x)});
 const G_=g=>(lix.push(g),g);
 /* estúdio escuro com painéis de luz: é o que o metal reflete */
 function ambiente(){const e=new THREE.Scene(),p=(w,h,x,y,z,cor,k)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:C(cor).multiplyScalar(k),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
  e.add(new THREE.Mesh(new THREE.SphereGeometry(30,16,8),new THREE.MeshBasicMaterial({color:C('#1b1f26'),side:1})));p(7,3,-5,8,-6,'#fff1dc',7);p(2,9,9,6,1,'#bfe6ff',4);p(10,1.4,0,7,8,'#ffd9b0',3);p(3,3,-9,4,5,'#7fa8c8',2);
  const r=PMR.fromScene(e,.02,.1,60);lix.push(r);return r.texture}
 function monta(I){const[cor,nor,orm]=I;s=new THREE.Scene();c=new THREE.PerspectiveCamera(36,1,.1,60);s.environment=ambiente();s.background=C('#000');
  luz=new THREE.DirectionalLight(0xfff0dc,1.75);luz.position.set(-3.6,7.5,-3.2);luz.castShadow=true;luz.shadow.mapSize.set(1024,1024);{const q=luz.shadow.camera;q.left=q.bottom=-4;q.right=q.top=4;q.near=1;q.far=18}luz.shadow.bias=-.0006;luz.shadow.normalBias=.012;luz.shadow.radius=4;
  brilho=new THREE.PointLight(0xe6fbff,0,7,1.4);s.add(luz,luz.target,brilho,new THREE.HemisphereLight(0xb8cce0,0x2a221c,.12));
  /* ---- a tampa: face com o relevo da logo, aro de aço com chanfro, serrilha na lateral e rebites */
  giro=new THREE.Group();disco=new THREE.Group();giro.add(disco);s.add(giro);
  const face=new THREE.Mesh(G_(new THREE.PlaneGeometry(2,2,32,32)),new THREE.MeshStandardMaterial({map:cor,normalMap:nor,aoMap:orm,roughnessMap:orm,metalnessMap:orm,roughness:1,metalness:1,envMapIntensity:.62}));face.geometry.setAttribute('uv2',face.geometry.attributes.uv);
  /* grade quadrada arredondada em disco: triângulos bem formados, sem riscos na textura */{const p=face.geometry.attributes.position,u=face.geometry.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),a=x*sqrt(1-y*y/2)*1.004,b=y*sqrt(1-x*x/2)*1.004;p.setXY(i,a,b);u.setXY(i,.5+a*.497,.5+b*.497)}}
  face.rotation.x=-PI/2;face.position.y=ESP-.018;disco.add(face);
  const ac=new THREE.MeshStandardMaterial({color:'#70757c',metalness:1,roughness:.42,roughnessMap:TN,normalMap:TM,envMapIntensity:.6});ac.normalScale.set(.12,.12);
  const aro=new THREE.Mesh(G_(new THREE.LatheGeometry([[.0005,0],[1.08,0],[1.125,.03],[RD,.045],[RD,ESP-.055],[1.115,ESP-.012],[1.095,ESP],[1.03,ESP],[1.008,ESP-.012],[1.002,ESP-.03]].map(p=>new THREE.Vector2(...p)),128)),ac);disco.add(aro);aro.geometry.computeVertexNormals();
  const reb=new THREE.InstancedMesh(G_(new THREE.SphereGeometry(.024,12,6,0,TAU,0,PI/2)),ac,24),dent=new THREE.InstancedMesh(G_(new THREE.BoxGeometry(.02,ESP*.5,.045)),ac,72),m=new THREE.Matrix4(),o=new THREE.Object3D();
  for(let i=0;i<24;i++){const a=(i+.5)/24*TAU;m.makeScale(1,.6,1);m.setPosition(cos(a)*1.063,ESP-.002,sin(a)*1.063);reb.setMatrixAt(i,m)}
  for(let i=0;i<72;i++){const a=i/72*TAU;o.position.set(cos(a)*RD,ESP*.45,sin(a)*RD);o.rotation.y=-a;o.updateMatrix();dent.setMatrixAt(i,o.matrix)}disco.add(reb,dent);disco.traverse(q=>{q.castShadow=q.receiveShadow=true;q.frustumCulled=false});
  /* ---- fundo preto: na batida, pedaços pretos de verdade se soltam e só a quina quebrada pega luz */
  mp=new THREE.MeshLambertMaterial({vertexColors:true,color:C('#aeb6c0')});
  peds=[];let sd=7;const q=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},A=[],P=[];{let a=0;for(let i=0;i<15;i++){A.push(a);a+=.7+q()*.7}for(let i=0;i<15;i++)A[i]=A[i]/a*TAU}
  P.push([0,0]);[[.75,1],[1.38,0],[1.72,.5],[2.25,0],[3.05,.5],[4.2,0],[5.9,.5],[8.4,0],[12,0]].forEach(([r,d],k)=>A.forEach((a,i)=>{if(k&&k<6&&q()<.2)return;const n=A[(i+1)%15]+(i==14?TAU:0),b=lerp(a,n,d)+(q()-.5)*.13;const R_=r*(1+(q()-.5)*.17);P.push([cos(b)*R_,sin(b)*R_])}));
  const onda=(x,z)=>[x+(noi(x*3.1+40,z*3.1)-.5)*.17+(noi(x*11,z*11+70)-.5)*.055,z+(noi(x*3.1,z*3.1+90)-.5)*.17+(noi(x*11+30,z*11)-.5)*.055];
  for(const p of P){let f=[[-13,-13],[13,-13],[13,13],[-13,13]];for(const w of P){if(w==p)continue;const mx=(p[0]+w[0])/2,mz=(p[1]+w[1])/2,nx=w[0]-p[0],nz=w[1]-p[1],D=v=>(v[0]-mx)*nx+(v[1]-mz)*nz,g=[];for(let i=0;i<f.length;i++){const a=f[i],b=f[(i+1)%f.length],da=D(a),db=D(b);if(da<=0)g.push(a);if(da*db<0){const k=da/(da-db);g.push([lerp(a[0],b[0],k),lerp(a[1],b[1],k)])}}f=g;if(f.length<3)break}
   if(f.length<3)continue;const r=hypot(...p),B=[];for(let i=0;i<f.length;i++){const a=f[i],b=f[(i+1)%f.length],n=r>5?2:clamp(Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/.07),1,40);for(let k=0;k<n;k++)B.push(onda(lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n)))}
   let cx=0,cz=0;for(const v of B){cx+=v[0]/B.length;cz+=v[1]/B.length}const V=[],N=[],K=[],h=.32,ch=.02;
   const put=(x,y,z,n,k)=>{V.push(x-cx,y,z-cz);N.push(...n);const q=k*Math.exp(-max(0,hypot(x,z)-1.2)*2);K.push(q,q,q)};
   for(let i=0;i<B.length;i++){const a=B[i],b=B[(i+1)%B.length],l=hypot(b[0]-a[0],b[1]-a[1])||1,n=[(b[1]-a[1])/l,0,-(b[0]-a[0])/l],ia=[lerp(a[0],cx,ch),lerp(a[1],cz,ch)],ib=[lerp(b[0],cx,ch),lerp(b[1],cz,ch)],up=[0,1,0],bv=[n[0]*.7,.7,n[2]*.7];
    put(cx,0,cz,up,.0015);put(ib[0],0,ib[1],up,.0015);put(ia[0],0,ia[1],up,.0015);
    put(ia[0],0,ia[1],bv,.55);put(ib[0],0,ib[1],bv,.55);put(b[0],-.014,b[1],bv,.8);put(ia[0],0,ia[1],bv,.55);put(b[0],-.014,b[1],bv,.8);put(a[0],-.014,a[1],bv,.8);
    put(a[0],-.014,a[1],n,.5);put(b[0],-.014,b[1],n,.5);put(b[0],-h,b[1],n,0);put(a[0],-.014,a[1],n,.5);put(b[0],-h,b[1],n,0);put(a[0],-h,a[1],n,0)}
   const g=G_(new THREE.BufferGeometry());[['position',V,3],['normal',N,3],['color',K,3]].forEach(([n,a,k])=>g.setAttribute(n,new THREE.Float32BufferAttribute(a,k)));
   const e=new THREE.Mesh(g,mp);e.position.set(cx,0,cz);e.castShadow=r<4;e.receiveShadow=true;e.visible=false;s.add(e);
   const d=hypot(cx,cz)||1,k=Math.exp(-max(0,d-1.25)*.95),bd=d<1.12?1:0;peds.push({e,d,x:cx,z:cz,y:bd?-.045:k*(.04+q()*.2),tx:(cz/d)*(bd?0:k*(-.08-q()*.24))+(q()-.5)*k*.12,tz:(cx/d)*(bd?0:k*(.08+q()*.24))+(q()-.5)*k*.12,ex:bd?0:k*(.05+q()*.07)*(cz<0?2:1)+(d<7?cz<0?.035:.02:0),ry:(q()-.5)*k*.12,at:max(0,d-1)/17})}
  /* ---- lascas, poeira e fagulhas */
  const lg=G_(new THREE.IcosahedronGeometry(1,1));{const p=lg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.7+noi(x*2+5,y*2+z*3+9)*.6;p.setXYZ(i,x*k,y*k*.7,z*k)}lg.computeVertexNormals()}
  cacos=new THREE.InstancedMesh(lg,new THREE.MeshStandardMaterial({color:'#23262b',roughness:.75,envMapIntensity:.35}),110);cacos.castShadow=cacos.receiveShadow=true;cacos.frustumCulled=false;cacos.visible=false;s.add(cacos);
  cv=[...Array(110)].map((_,i)=>{const a=rnd(0,TAU),v=rnd(.6,3.6)*(i<20?.7:1);return{x:cos(a)*1.15,y:.03,z:sin(a)*1.15,vx:cos(a)*v,vy:rnd(1.2,4.6),vz:sin(a)*v,r:i<20?rnd(.035,.075):rnd(.009,.032),a:rnd(0,6),b:rnd(0,6),w:rnd(-12,12)}});
  const pt=tex(128,128,(g,w)=>{const d=g.createImageData(w,w);for(let i=0;i<w*w;i++){const x=i%w/w,y=floor(i/w)/w,k=nA[(floor(y*w)*2)*NS+floor(x*w)*2],r=hypot(x-.5,y-.5)*2,a=max(0,1-r)**1.3*ss(.2,.75,k+.25-r*.2);d.data.set([255,255,255,a*255],i*4)}g.putImageData(d,0,0)});lix.push(pt);
  poeira=[...Array(46)].map((_,i)=>{const e=new THREE.Sprite(new THREE.SpriteMaterial({map:pt,color:pick(['#6d737b','#858b92','#5a5f68']),transparent:true,opacity:0,depthWrite:false,rotation:rnd(0,6)})),a=i/46*TAU+rnd(-.1,.1);e.visible=false;s.add(e);return{e,a,v:rnd(1.1,3.4),s:rnd(.55,1.25),h:rnd(.05,.5),o:rnd(.14,.34),g:rnd(-.6,.6),d:rnd(.8,1.7)}});
  fagulha=new THREE.InstancedMesh(G_(new THREE.BoxGeometry(1,.007,.007)),new THREE.MeshBasicMaterial({color:C('#ffb45a').multiplyScalar(4),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}),110);fagulha.frustumCulled=false;fagulha.visible=false;s.add(fagulha);
  fv=[...Array(110)].map(()=>{const a=rnd(0,TAU),v=rnd(2.4,6);return{a,v,u:rnd(.6,2.6),l:rnd(.25,.85)}});
  mF=new THREE.ShaderMaterial({uniforms:{c:{value:null},p:{value:new THREE.Vector2()},k:{value:0},f:{value:1},a:{value:1}},depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`uniform sampler2D c;uniform vec2 p;uniform float k,f,a;varying vec2 v;void main(){vec2 q=v-.5;float j=fract(sin(dot(gl_FragCoord.xy,vec2(41.3,17.9)))*9341.7);vec3 o=vec3(0.);if(k>.002){for(int i=0;i<14;i++){o+=texture2D(c,.5+q*(1.-k*(float(i)+j)/14.)).rgb;}o/=14.;}else o=texture2D(c,v).rgb;
   vec3 b=vec3(0.);for(int i=0;i<12;i++){float n=float(i)*2.4,r=sqrt(float(i)+.5)*4.;b+=max(texture2D(c,v+vec2(cos(n),sin(n))*r*p,3.2).rgb-.8,0.);}o+=min(b/12.,1.)*.14;
   vec2 w=q*vec2(min(a,1.),min(1.,1./a)*.82);o*=1.-smoothstep(.2,.62,length(w))*.85;o*=1.12;o=(o*(2.51*o+.03))/(o*(2.43*o+.59)+.14);o=pow(clamp(o,0.,1.),vec3(1./2.2));o+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)/200.;gl_FragColor=vec4(o*f,1.);}`})}
 const lados=()=>{const w=R.domElement.width,h=R.domElement.height;if(!rt||rt.width!=w||rt.height!=h){rt?.dispose();rt=new THREE.WebGLRenderTarget(w,h,{samples:4,type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter})}const a=w/h;c.aspect=a;c.updateProjectionMatrix();return a};
 function cena(dt){const a=lados(),h=t-HIT;
  /* câmera: de cima, um pouco inclinada; chega mais perto devagar depois da batida */
  const f=PI/360*c.fov,z=RD/(a<1?.86*a:.7)/Math.tan(f)*(t<0?1.1:h<0?1.1:1.03-.06*ss(0,2.8,h)),in_=.36;treme*=Math.exp(-dt*5.2);const k=calm?treme*.12:treme,T_=t*47;
  c.position.set((noi(T_,1)-.5)*k,cos(in_)*z+(noi(T_,20)-.5)*k,sin(in_)*z+(noi(T_,40)-.5)*k);c.up.set((noi(T_*.8,60)-.5)*k*.22,0,-1).normalize();c.lookAt((noi(T_,80)-.5)*k*.5,.05,(noi(T_,99)-.5)*k*.5);
  /* queda, quique e assentamento de tampa: a borda nunca entra na pedra */
  if(t<0)giro.visible=false;else{giro.visible=true;if(h<0){const q=t/HIT,y=(1-q*q)*(z*cos(in_)+.6);giro.position.set(0,y,(1-q*q)*z*.34);disco.rotation.set(0,(1-q)*-1.5,0);giro.rotation.set((1-q)*.95,0,(1-q)*-.4)}
   else{let an=0,sa=0;const L=QUICA.length;if(h<QUICA[0]){const q=h/QUICA[0];sa=.17*4*q*(1-q);an=.1*sin(q*PI*.5)}else if(h<QUICA[L-1]+.08)an=.1*(1-(h-QUICA[0])/(QUICA[L-1]+.08-QUICA[0]))**1.25;
    let fi=.7;for(let i=0;i<L;i++){const p=i?QUICA[i-1]:0;fi+=PI*clamp((h-p)/(QUICA[i]-p),0,1)*(i?1:.4)}const ax=cos(fi),az=sin(fi);giro.position.set(0,sin(an)*RD+sa-.045,0);giro.quaternion.setFromAxisAngle(_a.set(ax,0,az),an);disco.rotation.y=an*.35}}
  /* chão */
  if(h>=0&&!bateu){bateu=1;treme=1.15;for(const p of peds)p.e.visible=true;cacos.visible=fagulha.visible=true;try{navigator.vibrate?.([70,190,25,90,15])}catch{}}
  if(h>=0&&h<1.6){for(const p of peds){const q=clamp((h-p.at)/.16,0,1),e=q<=0?0:1+Math.exp(-(h-p.at)*14)*sin((h-p.at)*34)*.55*q-(1-q)**3,j=max(0,e);p.e.position.set(p.x+p.x/(p.d||1)*p.ex*j,p.y*j,p.z+p.z/(p.d||1)*p.ex*j);p.e.rotation.set(p.tx*j,p.ry*j,p.tz*j)}}
  if(h>=0){mp.color.set('#aeb6c0').multiplyScalar(1.1*Math.exp(-h*2)+.75);while(nq<QUICA.length&&h>=QUICA[nq])treme=max(treme,[.3,.17,.1,.07,.05,.03,.02,.01][nq++]);
   cv.forEach((p,i)=>{if(p.y>p.r*.4||p.vy>0){p.vy-=11*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.a+=p.w*dt;p.b+=p.w*.7*dt;const r=hypot(p.x,p.z),ch=(r<RD?ESP:r<2?.05:0)+p.r*.4;if(p.y<ch&&p.vy<0){p.y=ch;if(p.vy<-1.1){p.vy*=-.32;p.vx*=.5;p.vz*=.5;p.w*=.5}else{p.vy=0;p.vx=p.vz=p.w=0;if(r<RD&&r>.95){p.x*=1.25/r;p.z*=1.25/r;p.y=p.r*.4}}}}_E.set(p.a,p.b,0);_M.makeRotationFromEuler(_E);_M.scale(_a.setScalar(p.r));_M.setPosition(p.x,p.y,p.z);cacos.setMatrixAt(i,_M)});cacos.instanceMatrix.needsUpdate=true;
   for(const p of poeira){const q=h/p.d,r=1.05+p.v*(1-Math.exp(-h*2.6))*.62;p.e.visible=q<1;if(q>=1)continue;p.e.position.set(cos(p.a)*r,p.h*(.4+q)+.34,sin(p.a)*r);p.e.scale.setScalar(p.s*(.45+1.5*sqrt(q)));p.e.material.opacity=p.o*min(1,h*16)*(1-q)**1.6;p.e.material.rotation+=p.g*dt}
   fv.forEach((p,i)=>{const q=h/p.l,d=RD+p.v*h*(1-q*.3);if(q>=1)_M.makeScale(0,0,0);else{_M.makeRotationY(-p.a);_M.scale(_a.set(.22*(1-q)+.02,1-q*.6,1-q*.6));_M.setPosition(cos(p.a)*d,max(.02,.04+p.u*h-5*h*h),sin(p.a)*d)}fagulha.setMatrixAt(i,_M)});fagulha.instanceMatrix.needsUpdate=true;fagulha.visible=h<.9}
  /* um reflexo atravessa a logo quando ela assenta */
  const g=clamp((h-1.25)/1.1,0,1);brilho.position.set(lerp(-2.4,2.4,g),1.15,lerp(1.1,-.9,g));brilho.intensity=sin(g*PI)*2.6;
  mF.uniforms.k.value=calm?0:min(.09,k*.07);mF.uniforms.f.value=(1-ss(FIM,FIM+SOME,t));mF.uniforms.a.value=a;mF.uniforms.p.value.set(1/rt.width,1/rt.height).multiplyScalar(rt.height/800);
  R.shadowMap.autoUpdate=true;R.setRenderTarget(rt);R.render(s,c);mF.uniforms.c.value=rt.texture;pass(mF,null)}
 function fecha(){on=0;$('vin').className='lay sai';setTimeout(()=>{$('vin').hidden=true},500);rt?.dispose();for(const x of lix)x.dispose?.();for(const e of s?[mF,mp]:[])e.dispose?.();s=rt=buf=dec=null;peds=cv=poeira=fv=null}
 function sai(){if(!on)return;try{if(som){som.g.gain.setTargetAtTime(0,AC.currentTime,.08);som.s.stop(AC.currentTime+.5)}}catch{}fecha();titulo()}
 /* a queda não espera ninguém. O som entra no ponto certo assim que o navegador deixar: na hora, ou no primeiro toque */
 function toca(){if(som||!on||t<0||t>FIM-.4||!AC||AC.state!='running'||!dec)return;try{const q=AC.createBufferSource(),g=AC.createGain();q.buffer=dec;q.connect(g);g.connect(sBus);q.start(0,t);som={s:q,g}}catch{}}
 async function cai(){audio();const b=await buf;try{if(b&&AC)dec=await Promise.race([new Promise((r,n)=>AC.decodeAudioData(b,r,n)),new Promise(r=>setTimeout(r,900))])}catch{}carrega('abertura');carrega('garagem');if(!on)return;$('vin').className='lay vai';t=0}
 return{get on(){return on},get t(){return t},set t(v){t=v},HIT,fecha,
  /* carrega tudo antes de liberar o toque: sons, imagens, fontes e as cenas já compiladas */
  async abre(){on=1;modo='vinheta';audio();$('titulo').hidden=true;$('vin').hidden=false;const pausa_=()=>new Promise(r=>setTimeout(r,30)),figura=x=>new Promise(r=>{const v=()=>x.image?.complete&&x.image.width?r():setTimeout(v,60);v()});
   buf=baixa('vinheta.mp3').catch(()=>null);const I=[],L=[...['fgs_cor','fgs_nor','fgs_orm'].map((n,i)=>img(n,!i).then(x=>I[i]=x)),...[GYT,PEDT,LOGO,Z1T,Z2T].map(figura),new Promise(r=>{const m=new Image();m.onload=m.onerror=r;m.src='img/fases.jpg'}),buf,...['fx.mp3','motor.wav','abertura.mp3','garagem.mp3','estrada.mp3','milharal.mp3','cidade.mp3'].map(baixa),document.fonts?.ready];
   let n=0;for(const p of L)Promise.resolve(p).catch(()=>{}).then(()=>CARGA.vai(.4+.5*++n/L.length));
   await Promise.race([Promise.allSettled(L),new Promise(r=>setTimeout(r,30000))]);if(!on)return;await pausa_();
   try{for(const x of[GYT,PEDT,LOGO,Z1T,Z2T])if(x.image?.width)R.initTexture(x);PE.prepara();await pausa_();R.compile(S,cam);CARGA.vai(.95);await pausa_();monta(I);
    /* um quadro escondido da batida, para nada engasgar na hora */const o=[...peds.map(p=>p.e),cacos,fagulha];for(const e of o)e.visible=true;for(const p of poeira)p.e.visible=true;cena(0);for(const e of o)e.visible=false;for(const p of poeira)p.e.visible=false;cena(0);ok=1;CARGA.vai(1);await pausa_();if(on)cai()}catch(e){console.warn(e);sai()}},
  toque(){if(!on||!ok)return;const mudo_=!som;audio();if(!mudo_&&t>HIT+.5)t=max(t,FIM)},
  quadro(dt){if(!ok||!on)return;if(t>=0)t+=dt;toca();cena(dt);if(t>FIM+SOME)sai()}}})();
$('vin').addEventListener('pointerup',()=>VIN.toque());
/* qualquer toque libera o som do jogo: no carregamento, na queda ou na tela inicial */
for(const n of['pointerdown','pointerup','touchend','keydown'])addEventListener(n,()=>{if(!AC||AC.state!='running')audio()},{capture:true,passive:true});
