/* ============================================================
   O Palco: estrutura do show, luzes móveis e plateia em silhueta.
   O tablado fica em y=0 e a plateia 1,9 m abaixo, na frente (z positivo).
   ============================================================ */
let PALCO_=null;const PALCO=()=>PALCO_||(PALCO_=(()=>{ /* montado só na primeira vez que a fase abre */
 const FR=2.6,BX=-1.9,g=new THREE.Group();g.visible=false;
 const PMAT=curvar(new THREE.MeshStandardMaterial({vertexColors:true,envMapIntensity:.75}),{met:'metalnessFactor=vR.x;',rough:'roughnessFactor=clamp(vR.y+(texture2D(uN,vO.xy*.7+vO.z*.4).g-.5)*.25,.08,1.);',col:'diffuseColor.rgb*=.8+.4*texture2D(uN,vO.xy*.5+vO.zz*.37).g;',emi:'float nvP=clamp(dot(normal,normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=vColor*vR.z*1.5+uRim*pow(1.-nvP,3.)*.22+vColor*.05;'},'palco');
 const add=(q,s=true)=>{const m=malha(q,PMAT,s);g.add(m);return m};
 const M={pto:{c:'#201d25',r:.5},pt2:{c:'#25222a',r:.75},tela:{c:'#131116',r:.8},alu:{c:'#a9adb8',m:.9,r:.3},cro:{c:'#e2e4ea',m:1,r:.14},ver:{c:'#b01414',r:.35},our:{c:'#e0a838',m:.55,r:.3,g:.12},bra:{c:'#e8e2d4',r:.4},cone:{c:'#4a4752',r:.42},lv:{c:'#ff3a26',g:2},la:{c:'#ffd08a',g:2.2},mad:{c:'#6a4630',r:.7}};
 const cil=(r,h,s=18,r2=r)=>new THREE.CylinderGeometry(r,r2,h,s);

 /* ---------- Tablado ---------- */
 {const q=new THREE.PlaneGeometry(15,9.2,1,1);q.rotateX(-PI/2);q.translate(0,0,FR-4.6);q.setAttribute('aR',new THREE.Float32BufferAttribute(new Float32Array(q.attributes.position.count*3),3));
  const m=curvar(new THREE.MeshStandardMaterial({color:'#fff',envMapIntensity:.9}),{col:`vec2 P=vW.xz,q=P/vec2(1.6,1.15);vec4 a=texture2D(uN,P*.13),b=texture2D(uN,P*vec2(.5,2.6)),d=texture2D(uN,P*1.7);vec2 f=abs(fract(q)-.5);float ju=smoothstep(.492,.484,max(f.x,f.y));float h=fract(sin(dot(floor(q),vec2(12.98,78.23)))*43758.5);
   vec3 c=vec3(.085,.075,.088)*(.75+.5*h)*(.7+.6*b.g);float ris=smoothstep(.62,.7,b.r)*smoothstep(.5,.65,a.g);c+=vec3(.028,.025,.026)*ris;c*=mix(.3,1.,ju);
   vec2 z=abs(P-vec2(0.,-1.));float fi=step(max(z.x,z.y),.34)*step(min(z.x,z.y),.045);vec2 y1=abs(vec2(abs(P.x)-2.6,P.y-.6));fi=max(fi,step(max(y1.x,y1.y),.22)*step(min(y1.x,y1.y),.035));c=mix(c,vec3(.75,.7,.6)*(.5+.6*d.g),fi*smoothstep(.3,.45,d.r+.1));
   float bo=smoothstep(${(FR-.16).toFixed(2)},${(FR-.14).toFixed(2)},P.y);c=mix(c,mix(vec3(.55,.4,.05),vec3(.02),step(.5,fract((P.x+P.y)*2.2)))*(.6+.5*d.g),bo);diffuseColor.rgb=c;`,rough:'roughnessFactor=mix(.34,.62,d.g)+ris*.2;',nor:`{vec2 q2=(texture2D(uM,vW.xz*vec2(.8,1.9)).xy-.5)*.35;normal=${VN('normalize(vec3(q2.x,1.,q2.y))')};}`,emi:'totalEmissiveRadiance+=c*.05;'},'tablado');
  const o=new THREE.Mesh(q,m);o.receiveShadow=true;g.add(o)}
 {const P=[[rbox(15,.16,.16,.02,1),M.alu,[0,-.1,FR-.02]]];for(let i=0;i<11;i++){const x=-6.6+i*1.32;P.push([rbox(1.26,1.62,.08,.02,1),M.pto,[x,-1.05,FR-.1]],[rbox(.05,1.7,.05,.01,1),M.alu,[x+.66,-1.02,FR-.03]]);for(let j=0;j<4;j++)P.push([rbox(1.1,.05,.04,.01,1),M.pt2,[x,-.5-j*.35,FR-.04]])}P.push([rbox(14.6,.05,.05,.01,1),M.lv,[0,-.24,FR+.07]]);
  const ch=new THREE.PlaneGeometry(30,16);ch.rotateX(-PI/2);P.push([ch,{c:'#030204',r:1},[0,BX,FR+7.5]]);
  /* grade de segurança */for(let i=0;i<9;i++){const x=-6.4+i*1.6;P.push([rbox(1.54,.07,.07,.02,1),M.alu,[x,BX+1.02,FR+.75]],[rbox(1.54,.05,.05,.02,1),M.alu,[x,BX+.55,FR+.75]]);for(let j=0;j<7;j++)P.push([cil(.016,1,6),M.alu,[x-.66+j*.22,BX+.52,FR+.75]])}add(junta(P))}

 /* ---------- Cortina e faixa com o logo ---------- */
 {const q=new THREE.PlaneGeometry(26,12,220,1),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,sin(x*5.2)*.13+sin(x*2.1+1)*.09)}q.computeVertexNormals();add(junta([[q,{c:'#3a0c14',r:.9},[0,5,-6.7]]]),false)}
 const faixa=new THREE.Mesh(new THREE.PlaneGeometry(4.3,2.44),new THREE.MeshBasicMaterial({map:LOGO,transparent:true,fog:false}));faixa.position.set(0,3.95,-6.35);g.add(faixa);

 /* ---------- Treliças e refletores ---------- */
 const trel=(L,w=.34)=>{const P=[],n=Math.round(L/w/1.1);for(const y of[-1,1])for(const z of[-1,1])P.push([cil(.028,L,8),M.alu,[0,y*w/2,z*w/2],[0,0,PI/2]]);for(let i=0;i<n;i++){const x=-L/2+(i+.5)*L/n,a=Math.atan2(L/n,w),l=hypot(L/n,w);for(const s of[-1,1])P.push([cil(.013,l,5),M.alu,[x,0,s*w/2],[0,0,(i%2?1:-1)*a]],[cil(.013,l,5),M.alu,[x,s*w/2,0],[(i%2?1:-1)*0,0,PI/2],[1,.9,1]])}return junta(P)};
 const H1=7,Z1=-5.5,CAB=[];
 {const t=trel(13),t2=trel(8.4);const a=add(t);a.position.set(0,H1,Z1);const b=add(t);b.position.set(0,9.7,-.7);for(const s of[-1,1]){const c=add(t2);c.rotation.z=PI/2;c.position.set(s*4.95,4.1,Z1);const d=add(t2);d.rotation.z=PI/2;d.position.set(s*6.7,4.1,-.7)}
  /* lâmpadas PAR penduradas */const P=[];for(let i=0;i<10;i++){const x=-4.3+i*.955;P.push([lathe([[0,.2],[.1,.19],[.14,.04],[.17,-.2],[.15,-.2],[.12,0]],16),M.pto,[x,H1-.4,Z1+.25],[-.5,0,0]],[cil(.13,.02,16),i%2?M.la:M.lv,[x,H1-.56,Z1+.34],[-.5,0,0]],[rbox(.03,.25,.03,.01,1),M.alu,[x,H1-.22,Z1+.2]])}add(junta(P),false)}

 /* ---------- P.A.s gigantes ---------- */
 const caixaPA=(w,h,d)=>{const P=[[rbox(w,h,d,.03),M.pto,[0,0,0]],[rbox(w*.94,h*.86,.03,.01,1),M.tela,[0,0,d/2]],[rbox(w*.2,h*.7,.04,.01,1),M.cone,[0,0,d/2+.015]]];for(const s of[-1,1]){P.push([lathe([[0,.02],[.05,.03],[.06,.0],[.15,.05],[.175,.06],[.175,.03]].map(([x,y])=>[x*h/.42,y]),18),M.cone,[s*w*.3,0,d/2+.01],[PI/2,0,0]]);P.push([rbox(.04,h*1.02,d*.9,.01,1),M.alu,[s*w/2,0,0]])}for(let i=0;i<3;i++)P.push([rbox(w*.17,.018,.03,.005,1),M.alu,[0,(i-1)*h*.22,d/2+.045]]);return P};
 const linha=(()=>{const P=[];let y=0,z=0;for(let i=0;i<10;i++){const a=.02+i*i*.0042;for(const q of caixaPA(1.42,.42,.72)){const[o,m,p,r]=q;P.push([o,m,p,r||[0,0,0],[1,1,1],{rx:a,t:[0,y,z]}])}y-=.435*cos(a);z-=.435*sin(a)*.8}P.push([rbox(1.5,.1,.8,.02),M.alu,[0,.32,0]]);for(const s of[-1,1])P.push([cil(.02,1.2,6),M.alu,[s*.5,.9,0]]);return leve(junta(P),.012)})();
 for(const s of[-1,1]){const m=add(linha);m.position.set(s*3.42,8.05,-.55);m.rotation.y=-s*.16}
 const torre=(()=>{const P=[];for(let k=0;k<3;k++)for(const x of[-.52,.52]){const y=.62+k*1.24;P.push([rbox(1,1.2,1.05,.04),M.pto,[x,y,0]],[rbox(.92,1.1,.03,.01,1),M.tela,[x,y,.53]]);if(k<2)P.push([lathe([[0,.03],[.1,.05],[.13,.0],[.37,.1],[.43,.13],[.45,.1],[.43,.06]],30),M.cone,[x,y,.5],[PI/2,0,0]],[new THREE.TorusGeometry(.44,.02,6,30),M.alu,[x,y,.6]]);else P.push([rbox(.78,.4,.06,.02),M.cone,[x,y+.24,.54]],[rbox(.5,.18,.08,.02),M.tela,[x,y+.24,.56]],[lathe([[0,.03],[.07,.04],[.09,.0],[.2,.07],[.24,.08],[.24,.04]],22),M.cone,[x,y-.24,.52],[PI/2,0,0]]);for(const a of[-1,1])for(const b of[-1,1])P.push([rbox(.12,.12,.12,.02,1),M.alu,[x+a*.45,y+b*.55,.48]])}return leve(junta(P),.014)})();
 for(const s of[-1,1]){const m=add(torre);m.position.set(s*5.5,0,1);m.rotation.y=-s*.24}

 /* ---------- Praticável e bateria ao centro ---------- */
 {const P=[[rbox(4.1,.72,2.5,.03),M.pto,[0,.36,-4.95]],[rbox(4.16,.06,2.56,.02),M.alu,[0,.72,-4.95]],[rbox(4,.05,.05,.01,1),M.lv,[0,.12,-3.66]]];for(let i=0;i<8;i++)P.push([cil(.09,.05,14),i%2?M.la:M.lv,[-1.75+i*.5,.42,-3.68],[PI/2,0,0]],[new THREE.TorusGeometry(.11,.02,6,16),M.alu,[-1.75+i*.5,.42,-3.66]]);
  const Y=.75,Z=-4.75,tam=(r,h,p,rt=[0,0,0],aro=8)=>{const o={t:p};const E=new THREE.Euler(...rt),mk=(q,m,l=[0,0,0],r0=[0,0,0])=>{const a=q.index?q.toNonIndexed():q.clone();a.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...r0)));a.translate(...l);a.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(E));P.push([a,m,p])};mk(cil(r,h,28),M.ver);for(const s of[-1,1]){mk(new THREE.TorusGeometry(r*1.02,.022,6,28),M.cro,[0,s*h/2,0],[PI/2,0,0]);mk(cil(r*.98,.012,28),{c:'#8d877c',r:.6},[0,s*(h/2+.004),0])}for(let i=0;i<aro;i++){const a=i*TAU/aro;mk(rbox(.03,h*.75,.03,.01,1),M.cro,[sin(a)*r*1.03,0,cos(a)*r*1.03])}};
  for(const s of[-1,1])tam(.5,.62,[s*.56,Y+.52,Z+.35],[PI/2,0,0],10);
  tam(.24,.3,[-.42,Y+1.28,Z+.2],[.42,0,.08]);tam(.27,.32,[.14,Y+1.3,Z+.2],[.42,0,-.06]);tam(.3,.36,[.68,Y+1.27,Z+.12],[.42,0,-.16]);tam(.4,.52,[1.42,Y+.62,Z-.25]);tam(.4,.52,[1.5,Y+.62,Z-.95]);tam(.3,.2,[-1.02,Y+.86,Z-.4],[.12,0,0]);
  const prat=(x,y,z,r,rx=.3,rz=0)=>P.push([lathe([[0,.05],[.04,.045],[.07,.02],[r*.6,.0],[r,-.035],[r,-.042],[r*.6,-.01],[0,.0]],30),M.our,[x,y,z],[rx,0,rz]],[pipe([[x,Y,z-.1],[x,(y+Y)/2,z-.1],[x,y,z]],.02,6),M.cro],...[0,1,2].map(i=>[pipe([[x,Y+.35,z-.1],[x+sin(i*2.1)*.28,Y+.02,z-.1+cos(i*2.1)*.28]],.014,5),M.cro]));
  prat(-1.35,Y+1.95,Z,.48,.38,.14);prat(-.5,Y+2.12,Z-.15,.4,.42,.05);prat(.6,Y+2.12,Z-.15,.42,.42,-.05);prat(1.45,Y+1.9,Z,.52,.38,-.14);prat(-1.62,Y+1.2,Z-.3,.3,.1);prat(-1.62,Y+1.26,Z-.3,.3,.1);
  P.push([cil(.26,.12,20),M.pto,[0,Y+.72,Z-.95]],[cil(.03,.7,8),M.cro,[0,Y+.35,Z-.95]]);add(leve(junta(P),.008));
  for(const s of[-1,1]){const o=new THREE.Mesh(new THREE.PlaneGeometry(.82,.466),new THREE.MeshBasicMaterial({map:LOGO,transparent:true,fog:false,color:'#a09890'}));o.position.set(s*.56,Y+.52,Z+.68);g.add(o)}}

 /* ---------- Paredão de amplificadores ---------- */
 {const P=[];for(const s of[-1,1])for(let c=0;c<2;c++){const x=s*(2.72+c*1.16);for(let k=0;k<2;k++){const y=.55+k*1.08;P.push([rbox(1.12,1.05,.56,.04),M.pto,[x,y,-5.75]],[rbox(1,.92,.03,.01,1),{c:'#3a3238',r:.95},[x,y,-5.46]]);for(const a of[-.24,.24])for(const b of[-.23,.23])P.push([lathe([[0,.0],[.06,.02],[.17,.045],[.19,.05],[.19,.03]],20),M.cone,[x+a,y+b,-5.46],[PI/2,0,0]]);P.push([rbox(1.02,.03,.04,.01,1),M.our,[x,y+.47,-5.45]])}P.push([rbox(1.12,.42,.5,.04),M.pto,[x,2.33,-5.75]],[rbox(1,.16,.03,.01,1),M.our,[x,2.27,-5.48]],[rbox(.96,.1,.03,.01,1),M.bra,[x,2.42,-5.48]]);for(let i=0;i<7;i++)P.push([cil(.028,.05,10),M.pto,[x-.36+i*.11,2.27,-5.45],[PI/2,0,0]]);P.push([new THREE.SphereGeometry(.028,8,6),M.lv,[x+.44,2.27,-5.45]])}add(leve(junta(P),.01))}

 /* ---------- Racks de guitarras em pé ---------- */
 const FOR=[[[[0,.24],[.07,.2],[.34,-.42],[.22,-.46],[0,-.1],[-.22,-.46],[-.34,-.42],[-.07,.2]],.03],[[[.07,.2],[.33,.2],[.24,-.06],[.36,-.42],[-.12,-.32],[-.34,-.3],[-.22,-.02],[-.38,.24]],.03],[[[.06,.1],[.13,.3],[.2,.28],[.17,.06],[.2,-.08],[.26,-.26],[.12,-.42],[-.12,-.42],[-.26,-.26],[-.2,-.06],[-.2,.1],[-.24,.32],[-.15,.32],[-.06,.12]],.05],[[[.06,.16],[.15,.24],[.24,.14],[.17,-.02],[.27,-.2],[.2,-.38],[0,-.44],[-.2,-.38],[-.27,-.2],[-.17,-.02],[-.23,.16],[-.14,.26],[-.06,.2]],.06]];
 const guit=(f,cor,x,y,z,inc)=>{const[pt,r]=FOR[f],o={t:[x,y,z],rx:inc},P=[],p=(q,m,a=[0,0,0],b=[0,0,0])=>P.push([q,m,a,b,[1,1,1],o]);p(chapa(f>1?redondo(pt,r,3):pt,[],.085,.018,2),{c:cor,r:.22});p(rbox(.075,.98,.05,.012,1),{c:'#2a1a14',r:.5},[0,.62,.035]);for(let i=0;i<11;i++)p(rbox(.076,.008,.012,.002,1),M.cro,[0,.3+i*.072,.06]);
  p(chapa([[-.05,0],[.05,0],[.09,.2],[.02,.3],[-.07,.22]],[],.04,.008,1),{c:cor,r:.25},[0,1.1,.02]);for(let i=0;i<3;i++)for(const s of[-1,1])p(cil(.016,.05,6),M.cro,[s*.085,1.14+i*.055,.02],[0,0,PI/2]);for(const yy of[.08,-.1])p(rbox(.16,.055,.03,.008,1),M.tela,[0,yy,.055]);p(rbox(.15,.035,.04,.008,1),M.cro,[0,-.2,.055]);for(const q of[-.24,-.3])p(cil(.02,.03,8),M.our,[.12,q,.055],[PI/2,0,0]);return P};
 {const CO=['#d81e1e','#efe8da','#e0b020','#17a5a0','#17141a','#d83a9a','#6a30c0','#e86a18','#2f6adf','#8ad020'];
  for(const s of[-1,1]){const P=[],X=s*3.12,Z=-4.25;P.push([rbox(2.04,.32,.74,.03),M.pto,[X,.28,Z]],[rbox(2.04,.1,.12,.02),{c:'#5a1a20',r:.9},[X,.47,Z+.24]],[rbox(2.04,1.75,.07,.02),{c:'#2a0c12',r:.95},[X,1.28,Z-.36]],[rbox(2.0,.1,.12,.03),{c:'#5a1a20',r:.9},[X,1.42,Z-.16]]);
   for(const a of[-1,1]){P.push([rbox(.07,1.9,.74,.02),M.pto,[X+a*1.02,1.2,Z]],[rbox(.05,1.95,.05,.01,1),M.alu,[X+a*1.05,1.2,Z+.37]],[rbox(.05,1.95,.05,.01,1),M.alu,[X+a*1.05,1.2,Z-.38]]);for(const b of[-1,1])P.push([cil(.08,.07,14),M.pt2,[X+a*.85,.08,Z+b*.26],[0,0,PI/2]],[rbox(.14,.14,.14,.03,1),M.alu,[X+a*1.01,2.12*(b>0)+.16*(b<0),Z+.35]])}
   for(const y of[.13,.43])P.push([rbox(2.06,.04,.05,.01,1),M.alu,[X,y,Z+.37]]);P.push([rbox(2.1,.07,.76,.02),M.pto,[X,2.16,Z]],[rbox(2.1,.04,.05,.01,1),M.alu,[X,2.18,Z+.37]]);for(const a of[-.55,.55])P.push([rbox(.2,.12,.04,.01,1),M.alu,[X+a,.28,Z+.38]]);
   for(let i=0;i<5;i++){const n=i+(s>0?5:0);P.push(...guit([0,2,1,3,0,1,3,0,2,1][n],CO[n],X-.8+i*.4,.96,Z+.12,-.13))}add(leve(junta(P),.007))}}

 /* ---------- Retornos, pedestal e jatos de fogo na beira ---------- */
 const JATO=[-3.7,-1.25,1.25,3.7];
 {const P=[];for(const x of[-2.5,0,2.5]){P.push([chapa([[-.3,0],[.3,0],[.3,.12],[-.06,.42],[-.3,.42]],[],1,.02,1),M.pto,[x,0,FR-.45],[0,PI/2,0]],[rbox(.9,.42,.03,.01,1),M.tela,[x,.26,FR-.6],[.7,0,0]]);P.push([rbox(1.04,.04,.04,.01,1),M.alu,[x,.42,FR-.42]])}
  for(const x of JATO)P.push([rbox(.34,.16,.34,.03),M.pt2,[x,.08,FR-.32]],[cil(.07,.14,12,.1),M.alu,[x,.2,FR-.32]],[cil(.05,.02,10),M.lv,[x,.28,FR-.32]]);
  for(let i=0;i<5;i++){const x=-3+i*1.4;P.push([pipe([[x,.02,FR-.6],[x+.4,.02,FR-1.2-hs(i,1)*.6],[x+1,.02,-.6-hs(i,2)],[x+.6,.02,-2.6],[x*.8,.02,-3.6]],.018,5),M.tela])}add(leve(junta(P),.01))}

 /* ---------- Refletores móveis ---------- */
 const FX_=[],CORES=['#ff2a3a','#8a3aff','#2a8aff','#ff8a1a'].map(C);
 {const q=new THREE.CylinderGeometry(.06,1.25,1,22,1,true);q.translate(0,-.5,0);const vs='varying float h;varying float f;void main(){h=-position.y;vec3 n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(n,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}',fs='uniform vec3 c;uniform float a;varying float h,f;void main(){float k=pow(1.-h,1.5)*smoothstep(0.,.03,h)*pow(f,1.6);gl_FragColor=vec4(c*k*a,1.);}';
  const cb=junta([[rbox(.2,.12,.2,.03),M.pto,[0,.2,0]],[rbox(.24,.3,.22,.06),M.pt2,[0,0,0]],[cil(.1,.04,16),M.la,[0,-.17,0]]]);
  for(let i=0;i<8;i++){const m=new THREE.Mesh(q,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:2,blending:THREE.AdditiveBlending,uniforms:{c:{value:CORES[i%4].clone()},a:{value:.3}},vertexShader:vs,fragmentShader:fs}));m.renderOrder=5;m.frustumCulled=false;const x=(i%4-1.5)*(i<4?2.5:2.9),h=add(cb,false);m.position.set(x,i<4?H1-.3:9.3,i<4?Z1+.3:-.7);h.position.copy(m.position);g.add(m);FX_.push({m,h,x,i,p:new THREE.Vector3()})}}

 /* ---------- Plateia: gente de costas para nós, olhando o show ---------- */
 const uLuz={value:C('#ff3a40')},uPul={value:0},N_=[];
 const SIL=curvar(new THREE.MeshStandardMaterial({vertexColors:true,envMapIntensity:0,roughness:1}),{un:{uLuz,uPul},vp:'uniform float uT;uniform float uPul;\n',fp:'uniform vec3 uLuz;\n',
  ver:`{float ph=instanceMatrix[3].x*3.7+instanceMatrix[3].z*2.3,bt=uT*7.6+sin(ph)*1.1,al=smoothstep(1.25,1.9,position.y);transformed.y+=abs(sin(bt*.5))*(.05+.16*uPul);transformed.x+=sin(uT*1.9+ph)*.07*position.y*.6+sin(uT*3.1+ph)*.12*al;transformed.z-=al*.1*sin(bt*.5+ph);}`,
  emi:'vec3 wn=normalize(vWN);float nvS=clamp(dot(normal,normalize(vViewPosition)),0.,1.);float bz=smoothstep(12.,3.,vW.z);totalEmissiveRadiance+=vColor*vR.z*1.4+uLuz*(pow(1.-nvS,2.2)*smoothstep(-.15,.75,wn.y*.55-wn.z*.7)*(.75+1.5*bz)+.014);'},'plateia');
 {const S0={c:'#040306',r:1},osso=(a,b,r)=>[pipe([a,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],b],r,5,2),S0],mao=(x,y,z,tp)=>tp?[[new THREE.SphereGeometry(.05,6,5),S0,[x,y,z]],[cil(.013,.13,4),S0,[x-.034,y+.09,z],[0,0,.14]],[cil(.013,.13,4),S0,[x+.034,y+.09,z],[0,0,-.14]]]:[[new THREE.SphereGeometry(.052,6,5),S0,[x,y,z]]];
  const corpo=(cab,bra)=>{const P=[[new THREE.SphereGeometry(.125,10,8),S0,[0,1.62,0],[0,0,0],[.92,1.1,1]],[cil(.055,.14,7),S0,[0,1.47,0]],[lathe([[0,.5],[.17,.52],[.16,.8],[.2,1.12],[.235,1.32],[.15,1.42],[0,1.45]],12),S0,[0,0,0],[0,0,0],[1,1,.55]]];
   if(cab==1)P.push([new THREE.SphereGeometry(.165,10,8),S0,[0,1.6,.03],[0,0,0],[1,1.05,.95]],[lathe([[.0,.0],[.15,0],[.17,.2],[.15,.4],[0,.42]],10),S0,[0,1.2,.06],[0,0,0],[1,1,.55]]);if(cab==2)for(let i=0;i<7;i++)P.push([new THREE.ConeGeometry(.032,.2,5),S0,[0,1.7+.05*cos(i-3),-.13+i*.045],[(i-3)*.3,0,0]]);if(cab==3)P.push([new THREE.SphereGeometry(.21,10,8),S0,[0,1.66,0]]);if(cab==4)P.push([cil(.13,.07,12),S0,[0,1.72,0]],[rbox(.2,.02,.16,.01,1),S0,[0,1.69,.14]]);
   for(const s of[-1,1]){const t=bra[s<0?0:1],o=[s*.24,1.34,0];if(t==0)P.push(osso(o,[s*.31,1.02,.02],.045),osso([s*.31,1.02,.02],[s*.27,.75,-.1],.038));else{const h=t==3?.18:0,c=[s*.36,1.6-h,-.1],m=[s*(t==3?.16:.3),1.92-h,-.14];P.push(osso(o,c,.045),osso(c,m,.036),...mao(...m,t==2));if(t==3)P.push([rbox(.1,.17,.015,.005,1),S0,[m[0],m[1]+.1,m[2]]],[rbox(.085,.15,.01,.004,1),{c:'#9ac0ff',g:1},[m[0],m[1]+.1,m[2]+.012]])}}return leve(junta(P),.018)};
  const T_=[[1,[2,0]],[0,[1,1]],[2,[0,2]],[1,[0,0]],[3,[2,2]],[4,[0,3]],[0,[0,2]],[1,[1,2]]],L=T_.map(()=>[]);let sd=1;const h=()=>hs(sd++*.71,sd*1.37);
  for(let r=0;r<11;r++){const z=FR+1.3+r*.74,n=18+r%2;for(let i=0;i<n;i++){if(h()<.07)continue;const x=(i-(n-1)/2)*.66+(h()-.5)*.28;L[floor(h()*T_.length)].push([x,z+(h()-.5)*.3,(h()-.5)*.5,1.04+h()*.26])}}
  T_.forEach(([c,b],i)=>{const m=new THREE.InstancedMesh(corpo(c,b),SIL,L[i].length);L[i].forEach(([x,z,ry,s],k)=>{_d.position.set(x,BX,z);_d.rotation.set(0,ry,0);_d.scale.setScalar(s);_d.updateMatrix();m.setMatrixAt(k,_d.matrix)});m.frustumCulled=false;g.add(m);N_.push(m)})}
 _d.scale.setScalar(1);_d.rotation.set(0,0,0);

 let ex=0,ta=0;const up_=new THREE.Vector3(0,-1,0),v=new THREE.Vector3();
 return{g,FR,BX,JATO,anima(){ex=1},
  passo(dt,t,forte){ex=max(forte,ex-dt*.45);uPul.value=lerp(uPul.value,ex,min(1,dt*4));ta+=dt*(.7+ex*1.5);const q=(ta*.16)%4,a=floor(q),f=ss(.7,1,q-a);uLuz.value.copy(CORES[a]).lerp(CORES[(a+1)%4],f).lerp(K.wh,.15);
   for(const o of FX_){const fr=o.i<4,pz=fr?-.4+sin(ta*.9+o.i*1.7)*2.3:-1+cos(ta*.8+o.i)*2;o.p.set(o.x*.75+sin(ta*1.1+o.i*2.1)*2.4,0,pz);v.copy(o.p).sub(o.m.position);const l=v.length();o.m.quaternion.setFromUnitVectors(up_,v.normalize());o.h.quaternion.copy(o.m.quaternion);const w=fr?.62:.72;o.m.scale.set(w,l,w);const c=o.m.material.uniforms;c.c.value.copy(CORES[(o.i+a)%4]).lerp(CORES[(o.i+a+1)%4],f);c.a.value=(fr?.42:.3)*(.75+.25*sin(t*2+o.i)+ex*.5);BG.add(0,o.p.x,.035,o.p.z,1.3,1.1,0,c.c.value,.34+ex*.15,1)}}}
})());
