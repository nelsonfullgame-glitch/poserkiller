/* ============================================================
   VAN POSER KILLER, modelada em cima do desenho lateral.
   Coordenadas de projeto = pixels do desenho (2000x1125):
   F(px) = avanço em metros (frente +), Y(py) = altura.
   Na cena a frente aponta para -z.
   ============================================================ */
const ES=.0025,F=px=>(px-1000)*ES,Y=py=>(1025-py)*ES;
/* tintas */
const VM={preto:{c:'#121015',m:.25,r:.3},verm:{c:'#a01512',m:.2,r:.26},vermE:{c:'#5e0d0c',m:.25,r:.38},cromo:{c:'#c9ccd6',m:1,r:.12},aco:{c:'#8b8d99',m:.9,r:.32},plast:{c:'#1a191d',m:0,r:.62},fosco:{c:'#0b0b0d',m:0,r:.95},borr:{c:'#141416',m:0,r:.9},bandA:{c:'#1d1d20',m:0,r:.82},vinil:{c:'#2c2d33',m:0,r:.5},vinilC:{c:'#4a4b55',m:0,r:.5},forro:{c:'#6e1a1c',m:0,r:.85},ambar:{c:'#ff7a10',m:0,r:.25,g:.35},placa:{c:'#d8d2c2',m:.1,r:.5},friso:{c:'#6d6b86',m:.7,r:.3}};
/* meia largura da lateral em cada altura, com os dois vincos do desenho */
const _lar=curva([[.25,.945],[.55,.975],[.95,.992],[1.24,1],[1.42,.992],[1.7,.945],[2.05,.868],[2.2,.84]]);
const lado=(f,y)=>_lar(y)-.05*ss(-1.75,-2.42,f)**2-.075*ss(1.35,2.35,f)**1.6;
/* perfil do bico (centro) e da traseira por altura */
const _bico=curva([[Y(905),F(1950)],[Y(790),F(1966)],[Y(680),F(1977)],[Y(600),F(1980)],[Y(565),F(1968)],[Y(515),F(1915)],[Y(470),F(1842)],[Y(452),F(1815)],[Y(443),F(1788)],[Y(330),F(1711)],[Y(210),F(1628)]]);
const _tras=curva([[Y(905),F(68)],[Y(770),F(62)],[Y(560),F(68)],[Y(450),F(86)],[Y(330),F(113)],[Y(205),F(150)]]);
const NB=4,NT=7,dB=y=>lerp(.17,.15,ss(1.2,1.5,y)),dT=.085;
const bordaB=y=>_bico(y)-dB(y),bordaT=y=>_tras(y)+dT;
const bico=(x,y)=>{const X=lado(bordaB(y),y);return bordaB(y)+dB(y)*max(0,1-min(1,abs(x)/X)**NB)**(1/NB)};
const tras=(x,y)=>{const X=lado(bordaT(y),y);return bordaT(y)-dT*max(0,1-min(1,abs(x)/X)**NT)**(1/NT)};
/* teto */
const _cume=curva([[F(146),Y(206)],[F(165),Y(186)],[F(200),Y(174)],[F(330),Y(163)],[F(620),Y(156)],[F(1200),Y(156)],[F(1420),Y(161)],[F(1540),Y(176)],[F(1605),Y(194)],[F(1634),Y(210)]]);
const YG=Y(206);
/* superfície paramétrica com UV de projeção lateral */
function pele(p,nu,nv,dir,uv=1){const P=[],N=[],T=[],Q=[];const e=1e-3;
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,a=p(u,v),u0=max(0,u-e),u1=min(1,u+e),v0=max(0,v-e),v1=min(1,v+e),d1=p(u1,v).sub(p(u0,v)),d2=p(u,v1).sub(p(u,v0)),n=d1.cross(d2).normalize();if(n.dot(dir(a))<0)n.negate();Q.push([a,n])}
 const w=nu+1,put=(...k)=>{const[a,b,c]=k,s=new THREE.Vector3().subVectors(Q[b][0],Q[a][0]).cross(new THREE.Vector3().subVectors(Q[c][0],Q[a][0]));if(s.lengthSq()<1e-16)return;const o=s.dot(Q[a][1])<0?[a,c,b]:[a,b,c];for(const i of o){const[q,n]=Q[i];P.push(q.x,q.y,q.z);N.push(n.x,n.y,n.z);T.push((-q.z/ES+1000)/2000,1-(1025-q.y/ES)/1125)}};
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*w+i;put(a,a+1,a+w);put(a+1,a+w+1,a+w)}
 return geoDe(P,N,T)}
function geoDe(P,N,T){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));if(T)g.setAttribute('uv',new THREE.Float32BufferAttribute(T,2));return g}
function somaG(gs){const P=[],N=[],T=[];const põe=(a,b)=>{for(const v of b)a.push(v)};for(const g of gs){põe(P,g.attributes.position.array);põe(N,g.attributes.normal.array);põe(T,g.attributes.uv.array)}const G=geoDe(P,N,T),n=P.length/3;G.setAttribute('aR',new THREE.Float32BufferAttribute(new Float32Array(n*3),3));return G}
/* chapa lateral: contorno em px, furos, malha subdividida e assentada na curva da lataria */
function lateral(cont,furos,s,des=0,aba=0,L=.11){
 const V=a=>a.map(q=>new THREE.Vector2(F(q[0]),Y(q[1]))),c=V(cont),h=furos.map(V);if(THREE.ShapeUtils.isClockWise(c))c.reverse();for(const f of h)if(!THREE.ShapeUtils.isClockWise(f))f.reverse();
 const pts=[...c,...h.flat()];let T=THREE.ShapeUtils.triangulateShape(c,h).map(t=>t.map(i=>pts[i]));
 const lg=(a,b)=>hypot((a.x-b.x),(a.y-b.y))>L,md=(a,b)=>new THREE.Vector2((a.x+b.x)/2,(a.y+b.y)/2);
 for(let k=0;k<9;k++){let mu=0;const O=[];for(const[a,b,d]of T){const x=lg(a,b),y=lg(b,d),z=lg(d,a),q=x+y+z;if(!q){O.push([a,b,d]);continue}mu=1;const m=x&&md(a,b),n=y&&md(b,d),o=z&&md(d,a);
   if(q==3)O.push([a,m,o],[m,b,n],[o,n,d],[m,n,o]);else if(q==2){if(!z)O.push([a,m,n],[m,b,n],[a,n,d]);else if(!x)O.push([b,n,o],[n,d,o],[a,b,o]);else O.push([a,m,o],[m,b,d],[m,d,o])}
   else if(x)O.push([a,m,d],[m,b,d]);else if(y)O.push([a,b,n],[a,n,d]);else O.push([a,b,o],[b,d,o])}T=O;if(!mu)break}
 const P=[],N=[],U_=[],e=.004,nor=(f,y)=>{const dx=(lado(f+e,y)-lado(f-e,y))/(2*e),dy=(lado(f,y+e)-lado(f,y-e))/(2*e),l=hypot(1,dx,dy);return[s/l,-dy/l,dx/l]};
 const put=(f,y,n,x)=>{P.push(s*x,y,-f);N.push(...n);U_.push((f/ES+1000)/2000,1-(1025-y/ES)/1125)};
 for(const t of T)for(const q of s>0?t:[t[0],t[2],t[1]])put(q.x,q.y,nor(q.x,q.y),lado(q.x,q.y)+des);
 if(aba)for(const r of[c,...h])for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],l=hypot(b.x-a.x,b.y-a.y)||1,n=[0,-(b.x-a.x)/l,-(b.y-a.y)/l],xa=lado(a.x,a.y)+des,xb=lado(b.x,b.y)+des,q=[[a,xa],[b,xb],[a,xa-aba],[b,xb],[b,xb-aba],[a,xa-aba]];for(const[k,x]of s>0?q:[q[0],q[2],q[1],q[3],q[5],q[4]])put(k.x,k.y,n,x)}
 return geoDe(P,N,U_)}
/* varre uma seção [afastamento,altura] ao longo de um caminho em planta [x,f] */
function friso_(sec,cam,fecha=1,sm=.6){const n=cam.length,m=sec.length,P=[];const nn=cam.map((_,i)=>{const a=cam[max(0,i-1)],b=cam[min(n-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[1]-a[1])/l,-(b[0]-a[0])/l]});
 const pt=(i,j)=>{const[d,y]=sec[(j+m)%m];return[cam[i][0]+nn[i][0]*d,y+(cam[i][2]||0),-(cam[i][1]+nn[i][1]*d)]};
 const tri=(a,b,c)=>P.push(...a,...b,...c);for(let i=0;i<n-1;i++)for(let j=0;j<(fecha?m:m-1);j++){const a=pt(i,j),b=pt(i+1,j),c=pt(i,j+1),d=pt(i+1,j+1);tri(a,b,c);tri(b,d,c)}
 if(fecha)for(const i of[0,n-1]){const o=[0,1,2].map(k=>sec.reduce((v,_,j)=>v+pt(i,j)[k],0)/m);for(let j=0;j<m;j++)i?tri(o,pt(i,j+1),pt(i,j)):tri(o,pt(i,j),pt(i,j+1))}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
 /* orientação: garante que as faces olhem para fora */
 g.computeBoundingBox();let vol=0;for(let i=0;i<P.length;i+=9)vol+=P[i]*(P[i+4]*P[i+8]-P[i+5]*P[i+7])-P[i+1]*(P[i+3]*P[i+8]-P[i+5]*P[i+6])+P[i+2]*(P[i+3]*P[i+7]-P[i+4]*P[i+6]);
 if(fecha?vol<0:0)for(let i=0;i<P.length;i+=9)for(let k=0;k<3;k++){const t=P[i+3+k];P[i+3+k]=P[i+6+k];P[i+6+k]=t}g.attributes.position.array.set(P);return vinco(g,sm)}
/* caminhos em planta contornando a frente e a traseira */
const contB=(y,X0,n=36)=>[...Array(n+1)].map((_,i)=>{const a=(i/n-.5)*PI,X=lado(bordaB(y),y),x=X*Math.sign(sin(a))*abs(sin(a))**(2/NB),f=bordaB(y)+dB(y)*abs(cos(a))**(2/NB);return[x,f]}).reduce((o,q,i,A)=>{if(i==0&&X0<bordaB(y))o.push([-lado(X0,y),X0]);o.push(q);if(i==A.length-1&&X0<bordaB(y))o.push([lado(X0,y),X0]);return o},[]).reverse();
const contT=(y,X0,n=36)=>[...Array(n+1)].map((_,i)=>{const a=(.5-i/n)*PI,X=lado(bordaT(y),y),x=X*Math.sign(sin(a))*abs(sin(a))**(2/NT),f=bordaT(y)-dT*abs(cos(a))**(2/NT);return[x,f]}).reduce((o,q,i,A)=>{if(i==0&&X0>bordaT(y))o.push([lado(X0,y),X0]);o.push(q);if(i==A.length-1&&X0>bordaT(y))o.push([-lado(X0,y),X0]);return o},[]).reverse();

/* ---------- Pintura: grafismo de garras do desenho ---------- */
const PLOT=[[158,332],[232,442],[182,325],[295,452],[217,314],[366,463],[265,306],[434,470],[328,300],[505,477],[394,306],[570,487],[468,325],[630,490],[545,338],[662,474],[664,440],[682,491],[686,402],[729,495],[707,360],[787,493],[761,343],[865,505],[827,341],[937,507],[900,345],[1012,512],[974,361],[1095,533],[1077,410],[1222,543],[1255,552],[1309,590],[1336,575],[1400,598],[1470,584],[1600,570],[1615,582],[1623,581],[1628,560],[1665,602],[1650,532],[1715,605],[1700,524],[1746,609],[1742,520],[1801,617],[1782,540],[1840,631],[1833,556],[1874,664],[1868,585],[1900,680],[1906,725],[1896,733],[1870,728]];
const PLOT2=[[62,628],[79,641],[95,632],[103,644],[118,633],[131,646],[142,626],[165,640],[150,600],[176,700]];
function pintura(){const W=2048,H=1152,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.scale(W/2000,H/1125);
 g.fillStyle='#100e12';g.fillRect(0,0,2000,1125);
 /* zona ameixa com garras */
 const base=(f)=>{const q=g.createLinearGradient(0,300,0,770);q.addColorStop(0,'#3d2f40');q.addColorStop(.45,'#33282f');q.addColorStop(1,'#241d20');g.fillStyle=q;g.beginPath();f();g.closePath();g.fill()};
 base(()=>{g.moveTo(158,332);for(let i=1;i<PLOT.length;i++){const[a,b]=PLOT[i-1],[x,y]=PLOT[i];if(i<52)g.quadraticCurveTo((a+x)/2+(y>b?-9:9),(b+y)/2+(y>b?9:-7),x,y);else g.lineTo(x,y)}g.lineTo(1840,770);g.lineTo(230,770);g.quadraticCurveTo(215,730,196,700);g.quadraticCurveTo(135,520,158,332)});
 g.fillStyle='#241d20';g.beginPath();g.moveTo(40,770);g.lineTo(56,690);for(const[x,y]of[[82,716],[74,690],[101,714],[107,684],[127,716],[122,680],[150,714],[144,676],[170,712],[150,652],[199,706]])g.lineTo(x,y);g.lineTo(240,770);g.fill();
 g.fillStyle='#8d100e';g.fillRect(0,768,2000,400);
 /* gotas e marcas finas de uso */
 for(let i=0;i<260;i++){const x=random()*2000,y=300+random()*470;g.strokeStyle=`rgba(${random()<.5?'255,240,250':'0,0,0'},${.02+random()*.05})`;g.lineWidth=.5+random();g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd(-26,40),y+rnd(-5,5));g.stroke()}
 const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t}
const PINT=curvar(new THREE.MeshPhysicalMaterial({map:pintura(),metalness:.35,roughness:.34,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.1,side:2}),{
 col:`vec4 n0=texture2D(uN,vO.zy*.55+vO.x*.2),n1=texture2D(uN,vO.zy*3.1+vO.x);float suj=smoothstep(1.15,.35,vO.y)*(.3+.7*n0.g);
 float flk=pow(texture2D(uN,vO.zy*21.+vO.x*17.).a,9.);diffuseColor.rgb*=1.+flk*.9;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.075,.07),suj*.5);
 float sg=smoothstep(.66-.42*uGo,.76-.42*uGo,n0.r*.5+n0.b*.28+n1.r*.1+(vO.z<-1.6?.3:0.)-vO.y*.12)*step(.01,uGo);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.004,.006),sg*.9);`,
 rough:'roughnessFactor=mix(roughnessFactor*(.85+.35*n1.g)+suj*.35,.16,sg);',met:'metalnessFactor*=(1.-suj)*(1.-sg);',
 nor:`{float y=vO.y,k=exp(-pow((y-1.3925)/.012,2.))-exp(-pow((y-1.3725)/.012,2.))*.7-exp(-pow((y-1.2525)/.012,2.))+exp(-pow((y-1.2725)/.012,2.))*.5;k*=smoothstep(.75,.85,abs(vO.x));vec2 a=(texture2D(uM,vO.zy*1.7).xy-.5)*.018;normal=normalize(normal+(viewMatrix*vec4(0.,k*.42+a.y,a.x,0.)).xyz);}`,
 emi:'float nvR=clamp(dot(normal,normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=uRim*pow(1.-nvR,3.)*.3;'},'pint');
const VIDRO=curvar(new THREE.MeshPhysicalMaterial({color:'#0a0a12',metalness:0,roughness:.04,transparent:true,opacity:.34,envMapIntensity:1.6,clearcoat:1,clearcoatRoughness:.02,depthWrite:false,side:2}),{emi:'float nvR=clamp(dot(normal,normalize(vViewPosition)),0.,1.);diffuseColor.a=mix(diffuseColor.a,.92,pow(1.-nvR,3.));totalEmissiveRadiance+=uRim*pow(1.-nvR,3.)*.35;'},'vid');
const LANT=curvar(new THREE.MeshStandardMaterial({color:'#7a0c08',roughness:.2,emissive:'#ff1c0a',emissiveIntensity:1.2,envMapIntensity:.8}),{emi:'totalEmissiveRadiance*=.75+.5*smoothstep(.3,.0,abs(fract(vO.y*22.)-.5));'},'lant');
const FAROL=curvar(new THREE.MeshStandardMaterial({color:'#fff2d8',roughness:.1,emissive:'#ffe6b8',emissiveIntensity:2.4}),{},'far');
const LOGO=new THREE.TextureLoader().load('img/logo.png');LOGO.anisotropy=8;
const ADES=curvar(new THREE.MeshPhysicalMaterial({map:LOGO,transparent:true,roughness:.32,clearcoat:.8,envMapIntensity:.8,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{col:'float sg=smoothstep(.7-.42*uGo,.8-.42*uGo,texture2D(uN,vO.zy*.55+vO.xy*.3).r)*step(.2,uGo);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.004,.006),sg*.7);'},'ades');

/* ---------- Roda ---------- */
function roda(){const R=.365,W=.27,P=[],r=ES;
 P.push([lathe([[.2,-W*.40],[.245,-W*.47],[.31,-W*.5],[.342,-W*.44],[R*.985,-W*.32],[R*.985,W*.32],[.342,W*.44],[.31,W*.5],[.245,W*.47],[.2,W*.40]],56),VM.borr,[0,0,0],[0,0,-PI/2]]);
 for(const q of[.262,.3,.328])P.push([new THREE.TorusGeometry(q,.0035,5,56),VM.bandA,[W*(q<.27?.475:q<.31?.498:.468),0,0],[0,PI/2,0]]);
 for(let i=0;i<44;i++){const a=i*TAU/44;for(const[x,d,l]of[[-.098,.0,.062],[-.035,.5,.05],[.035,0,.05],[.098,.5,.062]]){P.push([rbox(l,.022,.036,.004,0),VM.bandA,[x,R-.004,0],[0,(x>0?1:-1)*.35,0],[1,1,1],{rx:a+d*TAU/44}])}if(i%2)P.push([rbox(.02,.05,.026,.004,0),VM.bandA,[W*.445,R-.03,0],[0,0,.35],[1,1,1],{rx:a}])}
 /* letras em relevo no flanco: riscos claros */
 for(let i=0;i<9;i++)P.push([rbox(.004,.018,.016,.001,1),VM.vinilC,[W*.497,.284,0],[0,0,0],[1,1,1],{rx:-.55+i*.085}]);
 const x0=.075;P.push([lathe([[.196,-.11],[.213,-.1],[.205,-.07],[.19,-.05],[.186,.05],[.204,.07],[.214,.098],[.206,.108],[.196,.1],[.183,.06],[.178,x0],[.17,x0-.012],[.168,-.1]],56),VM.verm,[0,0,0],[0,0,-PI/2]]);
 /* disco com 8 janelas triangulares do desenho */
 const circ=(R,n)=>[...Array(n)].map((_,i)=>[cos(i*TAU/n)*R,sin(i*TAU/n)*R]),jan=[...Array(8)].map((_,i)=>{const a=i*TAU/8+PI/8,p=(r,b)=>[cos(a+b)*r,sin(a+b)*r];return redondo([p(.156,-.27),p(.156,.27),p(.100,.13),p(.100,-.13)],.014,3)});
 P.push([chapa(circ(.18,64),jan,.024,.006,2),VM.verm,[.055,0,0],[0,PI/2,0]]);
 for(let i=0;i<8;i++){const a=i*TAU/8;P.push([rbox(.012,.075,.016,.006,1),VM.verm,[.07,.13,0],[0,0,0],[1,1,1],{rx:a}])}
 P.push([lathe([[.096,0],[.092,.016],[.084,.02],[.05,.022],[.046,.03],[0,.03]],40),VM.vermE,[.062,0,0],[0,0,-PI/2]]);
 P.push([lathe([[.038,0],[.038,.03],[.034,.042],[.02,.049],[0,.05]],28),VM.verm,[.085,0,0],[0,0,-PI/2]]);
 for(let i=0;i<5;i++)P.push([new THREE.CylinderGeometry(.0085,.0095,.022,6),VM.cromo,[.09,.066,0],[0,0,-PI/2],[1,1,1],{rx:i*TAU/5+.3}]);
 P.push([new THREE.CylinderGeometry(.004,.004,.03,8),VM.aco,[.085,.19,0],[0,0,-1],[1,1,1],{rx:2.2}]);
 /* freio */
 P.push([new THREE.CylinderGeometry(.15,.15,.02,40),VM.aco,[-.03,0,0],[0,0,PI/2]],[rbox(.07,.07,.12,.012),VM.vermE,[-.03,.12,.03]],[new THREE.CylinderGeometry(.17,.17,.04,24),VM.fosco,[-.08,0,0],[0,0,PI/2]]);
 return junta(P)}

/* separa os triângulos que ficam na porta do motorista (lado esquerdo, dentro do contorno em px) */
function corta(g,poli){if(g.index)g=g.toNonIndexed();const p=g.attributes.position.array,A=[],B=[];for(let i=0;i<p.length/3;i+=3){const k=i*3,x=(p[k]+p[k+3]+p[k+6])/3,y=1025-(p[k+1]+p[k+4]+p[k+7])/3/ES,f=1000-(p[k+2]+p[k+5]+p[k+8])/3/ES;let d=false;if(x<-.74&&f>1246)for(let a=0,b=poli.length-1;a<poli.length;b=a++){const[q,r]=poli[a],[s,t]=poli[b];if(r>y!=t>y&&f<(s-q)*(y-r)/(t-r)+q)d=!d}(d?B:A).push(i,i+1,i+2)}
 return[A,B].map(V=>{const G=new THREE.BufferGeometry();for(const n in g.attributes){const a=g.attributes[n],z=a.itemSize,o=new Float32Array(V.length*z);V.forEach((v,i)=>{for(let q=0;q<z;q++)o[i*z+q]=a.array[v*z+q]});G.setAttribute(n,new THREE.BufferAttribute(o,z,a.normalized))}return G})}
/* ---------- Carroceria ---------- */
/* ab: versão estacionada, com a porta do motorista recortada e aberta (grupo porta, com o eixo na dobradiça) */
function fazVan(ab){
 const G=new THREE.Group(),arco=(cx,R,y0,y1,rev)=>{const a0=Math.asin((880-y0)/R),n=22,o=[];for(let i=0;i<=n;i++){const a=PI-a0-(PI-2*a0)*i/n;o.push([cx+cos(a)*R,880-sin(a)*R])}return rev?o.reverse():o},RA=196;
 const px=f=>f/ES+1000,seq=(y0,y1,n,f)=>[...Array(n+1)].map((_,i)=>{const y=lerp(y0,y1,i/n);return[px(f(Y(y))),y]});
 const janela=redondo([[1259,226,26],[1500,226,30],[1641,425,14],[1636,444,12],[1266,444,24]],20,5);
 const preto=[...arco(448,RA,772),...arco(1687,RA,772),...seq(772,206,46,bordaB),...seq(206,772,30,bordaT)];
 const W=[];
 const PORTA=ab&&[[1524,214],[1608,334],[1690,470],[1696,500],[1698,664],...[...Array(9)].map((_,i)=>{const a=1.53+i*.0725;return[1687+cos(a)*214,880-sin(a)*214]}),[1540,762],[1232,762],[1231,600],[1234,400],[1237,214]];
 for(const s of[1,-1])W.push(lateral(preto,[ab&&s<0?PORTA:janela],s,0,.0));
 /* bico: faixa inferior até o para-brisa; vidro à parte */
 const X_=(u,y)=>{const a=(u-.5)*PI;return lado(bordaB(y),y)*Math.sign(sin(a))*abs(sin(a))**(2/NB)},pB=(u,y)=>{const a=(u-.5)*PI;return v3n(X_(u,y),y,-(bordaB(y)+dB(y)*abs(cos(a))**(2/NB)))},pT=(u,y)=>{const a=(u-.5)*PI;return v3n(lado(bordaT(y),y)*Math.sign(sin(a))*abs(sin(a))**(2/NT),y,-(bordaT(y)-dT*abs(cos(a))**(2/NT)))};
 W.push(pele((u,v)=>pB(u,lerp(Y(772),Y(441),v)),56,60,a=>v3n(a.x*.2,.3,-1)));
 const uP=.075;/* colunas do para-brisa */
 for(const s of[0,1])W.push(pele((u,v)=>pB(s?1-u*uP:u*uP,lerp(Y(441),YG,v)),6,24,a=>v3n(a.x,.2,-.4)));
 W.push(pele((u,v)=>pB(lerp(uP,1-uP,u),lerp(Y(222),YG,v)),40,3,a=>v3n(0,.3,-1)));
 W.push(pele((u,v)=>pT(u,lerp(Y(772),YG,v)),56,40,a=>v3n(a.x*.2,.1,1)));
 /* teto */
 const fR=v=>lerp(F(151),F(1628),v),teto=(u,v)=>{const f=fR(v),a=(u-.5)*PI,yy=_cume(f),X=min(lado(f,YG),f>bordaB(YG)?0:9)||lado(bordaB(YG),YG)*max(0,1-((f-bordaB(YG))/dB(YG))**NB)**(1/NB),X2=f<bordaT(YG)?lado(bordaT(YG),YG)*max(0,1-((bordaT(YG)-f)/dT)**NT)**(1/NT):X;return v3n(X2*Math.sign(sin(a))*abs(sin(a))**.8,YG+(yy-YG)*abs(cos(a))**.62,-f)};
 W.push(pele((u,v)=>teto(u,v<.12?v*v/.12*.5+v*.5:v>.88?1-((1-v)**2/.12*.5+(1-v)*.5):v),32,70,a=>v3n(a.x*.1,1,0)));
 const corpo=malha(somaG(W),PINT);G.add(corpo);
 const yTeto=(x,f)=>{const X=lado(clamp(f,-2,1.4),YG),s=min(1,abs(x)/X)**(1/.8);return YG+(_cume(f)-YG)*sqrt(max(0,1-s*s))**.62};

 /* ---------- Peças ---------- */
 const P=[],D=[],lat=(f,y,d=0)=>[lado(f,y)+d,y,-f],lp=(a,d,n=1)=>a.map(([x,y])=>lat(F(x),Y(y),d));
 const linha=(a,d=.0005,r=.0042,m=VM.fosco)=>P.push(...esp([[pipe(lp(a,d),r,5,3),m]]));
 /* saias vermelhas com aba */
 const VS=(c,d=.012)=>{for(const s of[1,-1]){const g=lateral(c,[],s,d,.03,.14);P.push([g,VM.verm])}};
 VS([...arco(448,200,768).slice(0,1),...arco(448,200,884).slice(0,10).filter(q=>q[1]>768).reverse(),[px(bordaT(Y(884)))-2,884],[px(bordaT(Y(768)))-2,768]].map(q=>q));
 {const aT=arco(448,200,900),aF=arco(1687,200,900),r=aT.filter(q=>q[0]>448&&q[1]>768),l=aF.filter(q=>q[0]<1687&&q[1]>768),c=[[448+Math.sqrt(200*200-112*112),768],...r,[640,908],[1500,908],...l,[1687-Math.sqrt(200*200-112*112),768]];VS(c);
  linha([[652,880],[900,880],[1200,880],[1490,880]],.013,.004,VM.vermE);linha([[660,776],[900,776],[1100,776],[1214,776]],.0125,.0035,VM.vermE);linha([[1230,776],[1350,776],[1500,776]],.0125,.0035,VM.vermE);
  P.push(...esp([[pipe(lp([[660,790],[900,792],[1210,790]],.012),.004,5),VM.verm]]))}
 /* alargadores dos para-lamas */
 for(const cx of[448,1687]){const sec=[[213,.004],[209,.028],[201,.052],[191,.066],[181,.07],[174,.066],[170,.052],[169,-.02],[169,-.16]],n=40;
  const g=pele((u,v)=>{const a=lerp(-.09,PI+.09,u),k=v*(sec.length-1),i=min(sec.length-2,floor(k)),t=k-i,r=lerp(sec[i][0],sec[i+1][0],t),d=lerp(sec[i][1],sec[i+1][1],t),f=F(cx+cos(a)*r*(1.02)),y=Y(880-sin(a)*r);return v3n(lado(F(cx),1)*.35+lado(f,y)*.65+d*(.8+.2*sin(a)),y,-f)},n,24,a=>{const f=-a.z-F(cx),y=a.y-Y(880);return a.x>lado(F(cx),1)+.045?v3n(1,.0,0):hypot(f,y)>.45?v3n(1,y*2,-f*2):v3n(.1,-y,f)});
  P.push(...esp([[g,VM.verm]]));/* caixa de roda */
  const cyl_=new THREE.CylinderGeometry(.485,.485,.42,30,1,true,PI,PI);cyl_.scale(-1,1,1);cyl_.rotateZ(PI/2);P.push(...esp([[cyl_.toNonIndexed(),VM.fosco,[.75,Y(880),-F(cx)]],[new THREE.CircleGeometry(.49,30,0,PI),VM.fosco,[.55,Y(880),-F(cx)],[0,PI/2,0]]]))}
 /* frisos das portas (os vãos do desenho) */
 linha([[671,232],[668,400],[663,560],[662,700],[664,768]]);linha([[1228,210],[1225,400],[1221,600],[1222,768]]);linha([[1516,208],[1600,330],[1690,470],[1697,500],[1699,600],[1699,668]]);
 linha([[190,234],[400,234],[590,234]],.0005,.003);linha([[1708,470],[1760,473],[1800,468]],.0005,.0035);
 for(const y of[468,524])linha([[130,y],[500,y],[1000,y],[1215,y]],.001,.0028,VM.friso),linha([[1240,y],[1400,y],[1680,y]],.001,.0024,VM.friso);
 /* borracha e moldura da janela da porta */
 const jl=[...janela,janela[0],janela[1]];P.push(...esp([[pipe(lp(jl.filter((_,i)=>i%2==0||i>28),.004),.011,6,3),VM.fosco],[pipe(lp(jl.filter((_,i)=>i%2==0||i>28),.012),.004,5,3),VM.aco],[rbox(.022,.53,.03,.006),VM.aco,[lado(F(1508),Y(335))-.0,Y(338),-F(1507)],[-.045,0,.17]]]));
 /* calha do teto */
 {const c=[];for(let i=0;i<=40;i++){const f=lerp(F(196),F(1560),i/40);c.push([lado(f,YG),f])}P.push(...esp([[friso_([[-.01,YG+.012],[.012,YG+.012],[.018,YG+.002],[.012,YG-.008],[-.01,YG-.008]],c),VM.preto]]))}
 /* trilho prateado com suporte */
 {const c=[];for(let i=0;i<=24;i++){const f=lerp(F(142),F(740),i/24);c.push([lado(max(f,bordaT(YG)),Y(214))-(f<bordaT(YG)?.02:0),f])}P.push(...esp([[friso_([[.0,Y(203)],[.04,Y(204)],[.05,Y(208)],[.05,Y(218)],[.04,Y(222)],[.0,Y(223)]],c),VM.aco],[friso_([[.05,Y(206)],[.054,Y(207)],[.054,Y(209)],[.05,Y(210)]],c),VM.cromo],
   [chapa(redondo([[F(588),Y(222)],[F(692),Y(222)],[F(680),Y(243)],[F(602),Y(243)]],.03),[],.05,.008),VM.aco,[lado(F(640),Y(232))+.008,0,0],[0,PI/2,0]]]))}
 /* maçanetas */
 {const m=(f,y,d)=>lat(F(f),Y(y),d);P.push(...esp([[lathe([[.052,0],[.05,.004],[.03,-.006],[0,-.01]],28),VM.fosco,m(1297,510,.003),[0,0,-PI/2],[1,1,1.05]],[rbox(.024,.03,.235,.009),VM.cromo,m(1293,505,.022)],[rbox(.034,.036,.05,.01),VM.cromo,m(1254,507,.014)],[new THREE.CylinderGeometry(.009,.009,.006,14),VM.aco,m(1254,507,.033),[0,0,PI/2]]]));
  for(const[f,q]of[[1166,1],[1264,-1]])P.push(...esp([[rbox(.014,.18,.105,.012),VM.fosco,m(f,585,.002)],[rbox(.012,.155,.04,.008),VM.friso,m(f-q*10,585,.008)],[rbox(.026,.155,.034,.01),VM.cromo,m(f+q*9,585,.014)]]));
  P.push(...esp([[rbox(.02,.092,.05,.006),VM.preto,m(1692,498,.006)],[rbox(.026,.03,.02,.005),VM.aco,m(1697,498,.01)],[rbox(.02,.06,.05,.006),VM.preto,m(1700,640,.006)],
   /* luz lateral traseira */[rbox(.02,.078,.155,.012),VM.cromo,m(135,627,.004)],[rbox(.024,.05,.125,.01),{c:'#c81e10',r:.18,g:.7},m(135,627,.008)],
   /* pisca âmbar dianteiro */[rbox(.02,.062,.09,.008),VM.fosco,m(1896,770,.016)],[rbox(.026,.046,.072,.008),{...VM.ambar,g:.6},m(1896,770,.02)]]));
  P.push([lathe([[0,.012],[.07,.012],[.078,.004],[.078,-.01]],32),VM.preto,[-lado(F(330),Y(600))-.004,Y(600),-F(330)],[0,0,PI/2]],[rbox(.016,.02,.07,.006),VM.aco,[-lado(F(330),Y(600))-.02,Y(600),-F(330)]])}
 /* retrovisores */
 {const x=lado(F(1500),Y(420))+.13,g=loft([[-.075,.085,.1,.09,0,4],[-.06,.108,.125,.112,0,4],[0,.105,.12,.108,0,4],[.05,.075,.09,.08,0,3.4],[.07,.02,.03,.03,0,2.5]],28,4).body();
  P.push(...esp([[g,VM.friso,[x,Y(422),-F(1500)],[0,PI,0],[1,1,1]],[rbox(.185,.2,.008,.012),VM.cromo,[x,Y(421),-F(1500)+.078]],[pipe([[x-.03,Y(440),-F(1530)],[x-.05,Y(452),-F(1550)],[lado(F(1564),Y(462))+.02,Y(462),-F(1564)]],.014,10,6),VM.friso],[lathe([[0,.02],[.03,.018],[.046,.004],[.046,-.01]],24),VM.friso,lat(F(1565),Y(464),.004),[0,0,-PI/2],[1,1,1.3]],[pipe([[x-.05,Y(400),-F(1505)],[lado(F(1530),Y(380))-.0,Y(384),-F(1540)]],.009,8,6),VM.aco]]))}
 /* ---------- Para-brisa e limpadores ---------- */
 {const b=[];for(let i=0;i<=30;i++)b.push(pB(lerp(uP,1-uP,i/30),Y(441)));for(let i=1;i<12;i++)b.push(pB(1-uP,lerp(Y(441),Y(222),i/12)));for(let i=0;i<=30;i++)b.push(pB(lerp(1-uP,uP,i/30),Y(222)));for(let i=1;i<=12;i++)b.push(pB(uP,lerp(Y(222),Y(441),i/12)));
  P.push([pipe(b.map(q=>[q.x,q.y,q.z-.004]),.011,6,2),VM.fosco]);
  for(const s of[-1,1]){const a=pB(.5+s*.05,Y(446)),b=pB(.5+s*.27,Y(425)),c=pB(.5+s*.07,Y(385)),d=pB(.5+s*.30,Y(428));P.push([new THREE.CylinderGeometry(.014,.018,.03,12),VM.fosco,[a.x,a.y+.01,a.z-.01]],[pipe([[a.x,a.y+.02,a.z-.02],[(a.x+b.x)/2,(a.y+b.y)/2+.03,(a.z+b.z)/2-.03],[b.x,b.y+.02,b.z-.03]],.006,6),VM.fosco],[pipe([0,.33,.66,1].map(k=>{const q=pB(.5+s*lerp(.05,.31,k),Y(lerp(437,417,k)));return[q.x,q.y,q.z-.014]}),.007,5),VM.fosco])}
  /* grade de ventilação e vão do capô */
  for(let i=0;i<14;i++){const x=-.45+i*.07;P.push([rbox(.045,.006,.02,.003,1),VM.fosco,[x,Y(449)+.004,-bico(x,Y(449))+.02],[-.3,0,0]])}
  const h=(x,y)=>{const f=bico(x,Y(y));return[x,Y(y)+.002,-f-.002]};P.push([pipe([h(-.78,466),h(-.4,462),h(0,461),h(.4,462),h(.78,466)],.0045,5),VM.fosco],[pipe([h(-.8,578),h(-.4,584),h(0,585),h(.4,584),h(.8,578)],.0045,5),VM.fosco]);
  P.push(...esp([[pipe([h(.78,466),h(.79,500),h(.81,540),h(.8,578)],.0045,5),VM.fosco],[pipe([h(.33,470),h(.36,520),h(.38,570)],.012,8),VM.preto]]))}
 /* ---------- Frente: grade, faróis, para-choque ---------- */
 {const yT=606,yB=742,yc=(yT+yB)/2,H=(yB-yT)*ES,f0=bico(0,Y(yc)),zf=x=>-bico(x,Y(yc));
  P.push([rbox(1.2,H-.02,.05,.01),VM.fosco,[0,Y(yc),-f0+.012]]);
  for(let i=0;i<7;i++)P.push([friso_([[0,-.007],[.022,-.004],[.026,0],[.022,.004],[0,.007]].map(q=>[q[0]+.012,q[1]+Y(yT+14+i*18)]),contB(Y(yc),9).filter(q=>abs(q[0])<.6)),i%3==0?VM.cromo:VM.aco]);
  for(let i=0;i<17;i++){const x=-.56+i*.07;P.push([rbox(.007,H-.03,.02,.003,1),VM.plast,[x,Y(yc),zf(x)-.012]])}
  P.push([rbox(1.24,.026,.05,.01),VM.cromo,[0,Y(yT)+.006,-f0-.01]],[rbox(1.24,.026,.05,.01),VM.cromo,[0,Y(yB)-.006,-f0-.01]]);
  const fr=(w,h,t,g)=>chapa(redondo([[-w,-h],[w,-h],[w,h],[-w,h]],.035,5),[redondo([[-w+g,-h+g],[w-g,-h+g],[w-g,h-g],[-w+g,h-g]],.022,5)],t,.009,3);
  P.push(...esp([[fr(.135,H/2+.012,.12,.02),VM.cromo,[.755,Y(yc),zf(.755)+.018],[0,-.10,0]],[rbox(.235,H-.03,.03,.01),VM.aco,[.755,Y(yc),zf(.755)+.034],[0,-.1,0]],
   [lathe([[.088,-.03],[.104,.0],[.108,.02],[.1,.034],[.092,.03],[.086,.01],[.05,-.02],[0,-.03]],40),VM.cromo,[.752,Y(yc-6),zf(.755)+.004],[-PI/2,0,.1]],
   ...[0,1,2,3,4,5,6,7,8,9].map(i=>[rbox(.02,.012,.022,.003,1),VM.plast,[.872,Y(yT+12+i*12.4),zf(.872)-.002],[0,-.5,0]]),
   [rbox(.2,.034,.03,.008),VM.fosco,[.75,Y(yB-13),zf(.755)-.012],[0,-.1,0]],[rbox(.185,.024,.03,.008),{...VM.ambar,g:.5},[.75,Y(yB-13),zf(.755)-.018],[0,-.1,0]]]));
  /* faixa vermelha, para-choque preto e lábio vermelho */
  P.push([friso_([[-.02,Y(744)],[.014,Y(744)],[.018,Y(752)],[.018,Y(790)],[-.02,Y(794)]],contB(Y(772),F(1850))),VM.verm]);
  P.push([friso_([[-.05,Y(778)],[.03,Y(778)],[.066,Y(790)],[.068,Y(800)],[.055,Y(812)],[.046,Y(815)],[.02,Y(870)],[.006,Y(896)],[-.05,Y(898)]],contB(Y(790),F(1864))),VM.plast]);
  P.push([friso_([[.05,Y(786)],[.07,Y(792)],[.0715,Y(796)],[.05,Y(800)]],contB(Y(790),F(1870))),VM.friso]);
  P.push([friso_([[-.09,Y(888)],[.0,Y(889)],[.012,Y(895)],[.03,Y(918)],[.0,Y(938)],[-.07,Y(934)]],contB(Y(800),F(1885))),VM.verm]);
  for(let i=0;i<5;i++){const x=-.36+i*.18;P.push([rbox(.13,.05,.03,.012),VM.fosco,[x,Y(850),-bico(x,Y(790))-.022],[.35,0,0]])}
  P.push(...esp([[lathe([[.052,-.03],[.06,0],[.058,.02],[.05,.024],[.046,.01],[0,.0]],28),VM.cromo,[.62,Y(848),-bico(.62,Y(790))-.02],[-PI/2,0,0]],[pipe([[.5,Y(900),-F(1940)],[.5,Y(918),-F(1995)],[.42,Y(915),-F(1998)]],.014,8),VM.aco]]));
  P.push([rbox(.46,.12,.012,.008),VM.fosco,[0,Y(838),-bico(0,Y(790))-.052],[.1,0,0]])}
 /* ---------- Traseira ---------- */
 {const t=(x,y,d=0)=>[x,Y(y),-tras(x,Y(y))+d];
  P.push([friso_([[-.02,Y(766)],[.012,Y(766)],[.014,Y(772)],[.014,Y(884)],[-.02,Y(886)]],contT(Y(790),F(180))),VM.verm]);
  /* para-choque vermelho de canto a canto, com degrau antiderrapante */
  P.push([friso_([[-.03,Y(797)],[.085,Y(797)],[.108,Y(804)],[.114,Y(816)],[.108,Y(872)],[.09,Y(888)],[-.03,Y(890)]],contT(Y(800),F(100))),VM.verm]);
  P.push([friso_([[.112,Y(818)],[.122,Y(821)],[.122,Y(829)],[.110,Y(832)]],contT(Y(800),F(104))),VM.cromo]);
  P.push([rbox(1.05,.012,.085,.004),VM.fosco,[0,Y(796),-tras(0,Y(797))+.055]]);for(let i=0;i<20;i++)P.push([rbox(.03,.01,.06,.003,1),VM.aco,[-.475+i*.05,Y(794),-tras(0,Y(797))+.055],[0,.6*(i%2?1:-1),0]]);
  P.push(...esp([[rbox(.05,.2,.05,.014),VM.plast,[.42,Y(842),-tras(0,Y(797))+.115]]]));
  /* portas traseiras */
  P.push([pipe([t(0,216,.002),t(0,330,.002),t(0,560,.002),t(0,764,.002)],.006,5),VM.fosco]);P.push(...esp([[pipe([t(.03,214,.002),t(.4,214,.002),t(.71,220,.002),t(.735,300,.002),t(.77,450,.002),t(.785,600,.002),t(.785,764,.002)],.0055,5),VM.fosco]]));
  const jz=redondo([[.075,246],[.655,246],[.70,432],[.075,432]].map(q=>[q[0],q[1]*ES]),.05,5).map(q=>t(q[0],q[1]/ES,.004));
  P.push(...esp([[pipe([...jz,jz[0],jz[1]].filter((_,i)=>i%2==0||i>20),.014,7,3),VM.fosco],[pipe([...jz,jz[0],jz[1]].filter((_,i)=>i%2==0||i>20).map(q=>[q[0],q[1],q[2]+.011]),.0045,5,3),VM.aco]]));
  P.push(...esp([245,500,730].flatMap(y=>[[rbox(.075,.05,.026,.008),VM.preto,t(.765+(y-245)*.00005,y,.004),[0,.25,0]],[new THREE.CylinderGeometry(.011,.011,.062,10),VM.aco,t(.80+(y-245)*.00004,y,.012)]])));
  /* maçaneta, placa, luz de freio alta, luzes da placa */
  P.push([rbox(.17,.075,.016,.014),VM.fosco,t(.125,664,.004)],[rbox(.14,.026,.026,.01),VM.cromo,t(.125,664,.02)],[new THREE.CylinderGeometry(.01,.01,.01,12),VM.aco,t(.19,680,.014),[PI/2,0,0]]);
  P.push([rbox(.46,.185,.014,.012),VM.fosco,t(-.36,722,.006)],[rbox(.43,.155,.014,.012),VM.placa,t(-.36,722,.014)],[rbox(.46,.02,.05,.008),VM.cromo,t(-.36,680,.02)],[rbox(.1,.01,.02,.004),{c:'#fff2d0',g:1.6},t(-.36,684,.03)]);
  P.push([rbox(.36,.05,.04,.012),VM.plast,t(0,222,.012)]);
  D.push([rbox(.32,.03,.03,.008),0,t(0,222,.03)]);
  /* lanternas verticais: moldura cromada, gomos vermelhos, ré e pisca */
  for(const s of[1,-1]){const x=s*.862,b=t(.80,612);P.push([rbox(.15,.262,.05,.016),VM.cromo,[x,Y(612),b[2]+.012],[0,s*.16,0]],[rbox(.13,.242,.05,.012),VM.fosco,[x,Y(612),b[2]+.018],[0,s*.16,0]]);
   D.push([rbox(.118,.128,.06,.012),0,[x,Y(589),b[2]+.024],[0,s*.16,0]]);P.push([rbox(.118,.046,.056,.01),{...VM.ambar,g:.45},[x,Y(627.500),b[2]+.024],[0,s*.16,0]],[rbox(.118,.04,.056,.01),{c:'#e8e6f0',r:.12,g:.12},[x,Y(646.500),b[2]+.024],[0,s*.16,0]]);
   for(let i=0;i<9;i++)P.push([rbox(.12,.004,.012,.002,1),{c:'#3a0806',r:.4},[x,Y(565.500+i*5.9),b[2]+.053],[0,s*.16,0]]);
   for(const q of[-1,1])P.push([new THREE.CylinderGeometry(.007,.007,.01,8),VM.aco,[x+q*.05,Y(612)+q*.124,b[2]+.04],[PI/2,0,0]])}
  /* escapes duplos */
  for(const x of[-.52,-.40]){P.push([lathe([[.036,0],[.044,.02],[.044,.2],[.05,.21],[.046,.22],[.036,.21],[.034,.05],[0,.05]],24),VM.cromo,[x,Y(912),-F(120)],[PI/2,0,0]])}
  P.push([pipe([[-.46,Y(912),-F(130)],[-.46,Y(905),-F(260)],[-.4,Y(890),-F(700)],[-.2,Y(890),-F(1100)]],.034,10),VM.aco],[loft([[-.3,.05,.03,.03],[-.24,.13,.07,.07],[.24,.13,.07,.07],[.3,.05,.03,.03]],20,3).body(),VM.aco,[-.42,Y(895),-F(760)]]);
  P.push([rbox(.09,.08,.16,.012),VM.aco,[.0,Y(905),-F(48)]],[new THREE.SphereGeometry(.027,16,12),VM.cromo,[0,Y(876),-F(14)]],[new THREE.CylinderGeometry(.012,.016,.05,10),VM.cromo,[0,Y(890),-F(14)]])}
 /* ---------- Teto: aerofólios, claraboia, antena ---------- */
 {const ala=(ct,fu,lam,xs,t)=>{const V=a=>a.map(q=>[F(q[0]),Y(q[1]),q[2]&&q[2]*ES]),g=chapa(redondo(V(ct),.02,5),[],t,.016,3);P.push(...esp([[g,VM.verm,[xs,0,0],[0,PI/2,0]]]));
   const l=redondo(V(lam),.02,4);P.push([chapa(l,[],xs*2-t*.4,.004,1),VM.verm,[0,0,0],[0,PI/2,0]])};
  ala([[318,176],[304,96,14],[318,84,14],[384,78,10],[505,96],[575,120,16],[618,162,10],[552,166],[540,146,10],[416,110,12],[436,172]],[[418,112],[535,142],[546,152],[438,152]].map(q=>[q[0]+2,q[1]+1]).slice(0,4),[[306,96],[318,85],[392,79],[408,90],[404,106],[318,116]],.70,.1);
  ala([[1168,172],[1188,100,12],[1210,76,14],[1250,75,10],[1330,92],[1384,116,12],[1408,162,8],[1364,164],[1352,140,10],[1246,104,10],[1234,172]],[[1249,107],[1346,136],[1356,150],[1240,150]],[[1194,98],[1212,78],[1262,76],[1290,86],[1270,100],[1200,112]],.66,.085);
  /* friso claro do aerofólio */
  P.push(...esp([[pipe([[.752,Y(92),-F(378)],[.753,Y(110),-F(392)],[.753,Y(140),-F(410)],[.752,Y(166),-F(428)]],.004,5),VM.vermE]]));
  P.push([rbox(1.36,.012,.02,.004),VM.vermE,[0,Y(100),-F(303)+.004]]);
  /* claraboia */
  P.push([rbox(.72,.03,.80,.014),VM.aco,[0,Y(150)-.002,-F(1005)]],[rbox(.62,.03,.70,.014),VM.plast,[0,Y(146)+.002,-F(1005)]]);for(let i=0;i<5;i++)P.push([rbox(.56,.012,.05,.005,1),VM.friso,[0,Y(141),-F(900+i*52)],[.35,0,0]]);
  /* nervuras do teto */
  for(const x of[-.55,-.28,.28,.55])P.push([pipe([460,620,900,1130].map(f=>[x,yTeto(x,F(f))+.001,-F(f)]),.011,6),VM.preto]);
  P.push([pipe([[-.74,yTeto(-.74,F(1520))-.01,-F(1520)],[-.75,2.5,-F(1470)],[-.76,3.0,-F(1400)]],.0045,6),VM.aco],[lathe([[.024,0],[.02,.02],[.008,.05],[0,.05]],14),VM.fosco,[-.74,yTeto(-.74,F(1520))-.012,-F(1520)]]);
  /* luzes de teto */
  for(const x of[-.32,-.16,0,.16,.32]){P.push([rbox(.085,.028,.05,.012),{...VM.ambar,g:.8},[x,yTeto(x,F(1578))+.01,-F(1578)]])}}
 /* ---------- Chassi e interior ---------- */
 P.push([rbox(1.5,.1,4.2,.03),VM.fosco,[0,Y(890),-F(1010)]],[new THREE.CylinderGeometry(.045,.045,1.5,14),VM.plast,[0,Y(880),-F(448)],[0,0,PI/2]],[new THREE.SphereGeometry(.13,18,12),VM.plast,[0,Y(880),-F(448)]],[new THREE.CylinderGeometry(.04,.04,1.5,14),VM.plast,[0,Y(885),-F(1687)],[0,0,PI/2]],[new THREE.CylinderGeometry(.03,.03,2.6,12),VM.aco,[0,Y(885),-F(1000)],[PI/2,0,0]]);
 {const zc=-F(1238);{const q=[.55,.9,1.25,1.6,1.9,2.05].map(y=>[lado(F(1238),y)-.02,y]);P.push([chapa([...q,...q.map(a=>[-a[0],a[1]]).reverse()],[],.03,.004,1),VM.forro,[0,0,zc]])}P.push([rbox(1.5,.03,.78,.01),VM.forro,[0,YG-.01,-F(1395)]],[rbox(1.7,.04,1.3,.01),VM.fosco,[0,.62,-F(1520)]]);
  for(let i=0;i<9;i++)P.push([rbox(.03,1.2,.012,.005,1),VM.vermE,[-.8+i*.2,1.4,zc-.018]]);
  P.push(...esp([[rbox(.03,.5,1.0,.01),VM.forro,[.90,Y(570),-F(1470)],[0,.03,.04]],[pipe([pB(uP*.4,Y(441)),pB(uP*.5,Y(330)),pB(uP*.5,Y(214))].map(q=>[-q.x-.05,q.y,q.z+.05]),.03,8),VM.forro]]));
  for(const s of[-1,1]){const x=s*.43,z=-F(1330),seat=[[loft([[-.24,.2,.05,.07,0,4],[-.2,.25,.08,.09,0,4],[.2,.25,.09,.09,0,4],[.27,.21,.05,.07,0,3]],22,3).body(),VM.vinil,[x,.98,z-.06]],[loft([[-.07,.2,.3,.3,0,4],[-.03,.25,.36,.34,0,4],[.05,.24,.35,.34,0,4],[.09,.18,.28,.28,0,4]],22,3).body(),VM.vinil,[x,1.34,z+.2],[-.2,0,0]],[loft([[-.05,.1,.07,.07,0,3],[-.02,.14,.1,.1,0,3.4],[.04,.14,.1,.1,0,3.4],[.07,.1,.07,.07,0,3]],20,3).body(),VM.vinil,[x,1.8,z+.27],[-.12,0,0]],[rbox(.3,.62,.05,.02),VM.vinilC,[x,1.34,z+.125],[-.2,0,0]],[rbox(.15,.16,.04,.02),VM.vinilC,[x,1.8,z+.2],[-.12,0,0]],[rbox(.4,.2,.4,.02),VM.fosco,[x,.78,z]],...[-.06,.06].map(q=>[new THREE.CylinderGeometry(.008,.008,.14,8),VM.cromo,[x+q,1.68,z+.26]]),...[-.27,.27].map(q=>[rbox(.05,.05,.34,.02),VM.vinilC,[x+q,1.2,z]])];P.push(...seat)}
  /* painel, volante, retrovisor interno, dados pendurados */
  P.push([loft([[-.86,.12,.09,.16,1.24,3],[-.8,.17,.12,.2,1.24,3],[.8,.17,.12,.2,1.24,3],[.86,.12,.09,.16,1.24,3]],20,3).body(),VM.vinil,[-F(0)*0,0,-F(1735)],[0,PI/2,0]]);
  P.push([rbox(.36,.12,.05,.03),VM.fosco,[-.43,1.36,-F(1665)],[-.3,0,0]],[rbox(.3,.012,.012,.004),{c:'#ff3a1a',g:1.8},[-.43,1.37,-F(1652)]],[rbox(.2,.012,.012,.004),{c:'#ff3a1a',g:1.2},[.1,1.3,-F(1655)]]);
  P.push([new THREE.TorusGeometry(.19,.016,10,36),VM.fosco,[-.43,1.32,-F(1610)],[-.5,0,0]],[new THREE.CylinderGeometry(.05,.05,.03,20),VM.cromo,[-.43,1.32,-F(1610)],[PI/2-.5,0,0]],...[0,2.1,4.2].map(a=>[rbox(.018,.18,.012,.005),VM.aco,[-.43+sin(a)*.09,1.32+cos(a)*.079,-F(1610)-cos(a)*.043],[-.5,0,-a]]),[new THREE.CylinderGeometry(.02,.025,.3,12),VM.fosco,[-.43,1.24,-F(1660)],[1,0,0]]);
  const rv=pB(.5,Y(250));P.push([rbox(.24,.075,.03,.02),VM.fosco,[0,1.9,rv.z+.10],[.15,0,0]],[rbox(.03,.08,.02,.006),VM.fosco,[0,1.955,rv.z+.07]],...[-.03,.03].map((x,i)=>[rbox(.045,.045,.045,.008),{c:'#e8e2d8',r:.5},[x+.36,1.74-i*.04,rv.z+.12],[.4,.5+i,.2]]),...[-.03,.03].map((x,i)=>[new THREE.CylinderGeometry(.0015,.0015,.21+i*.04,4),VM.placa,[x+.36,1.86-i*.02,rv.z+.12]]))}
 let gP=junta(P),gP2=null;if(ab)[gP,gP2]=corta(gP,PORTA);const pecas=malha(gP);G.add(pecas);
 /* lanternas (brilho muda ao frear) e lentes dos faróis */
 const lant=malha(junta(D.map(d=>[d[0],{c:'#fff'},d[2],d[3]||[0,0,0]])),LANT,false);G.add(lant);
 const zF=-bico(.755,Y(674)),lens=new THREE.SphereGeometry(.088,28,12,0,TAU,0,PI*.42);lens.scale(1,.5,1);const far=malha(junta(esp([[lens,{c:'#fff'},[.752,Y(668),zF+.0],[-PI/2,0,.1]]])),FAROL,false);G.add(far);
 /* vidros */
 const vidP=lateral(janela.map(([x,y])=>[x,y]),[],1,-.006),vidP2=lateral(janela,[],-1,-.006),vPB=pele((u,v)=>pB(lerp(uP,1-uP,u),lerp(Y(441),Y(222),v)),40,16,a=>v3n(0,.4,-1));
 const jt=s=>pele((u,v)=>{const y=lerp(432,246,v),x=s*lerp(.075,lerp(.70,.655,v),u);return v3n(x,Y(y),-tras(x,Y(y))+.003)},14,10,()=>v3n(0,0,1));
 const vg=somaG(ab?[vidP,vPB]:[vidP,vidP2,vPB]);const vid=malha(vg,VIDRO,false);vid.renderOrder=2;G.add(vid);
 const VT=VIDRO.clone();VT.opacity=.97;VT.color.set('#0c080c');VT.transparent=false;VT.depthWrite=true;curvar(VT,{emi:'float nvR=clamp(dot(normal,normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=uRim*pow(1.-nvR,3.)*.35+vec3(.16,.012,.01)*smoothstep(1.35,1.75,vO.y)*(.6+.5*texture2D(uN,vO.xy*.9).r);'},'vt');G.add(malha(somaG([jt(1),jt(-1)]),VT,false));
 /* adesivos: portas dianteiras (lugar do desenho) e portas traseiras */
 let dPorta=null;const LW=274*ES,LH=LW*582/1024,dec=(fn,n)=>{const g=new THREE.PlaneGeometry(1,1,16,10).toNonIndexed(),p=g.attributes.position,q=g.attributes.normal;for(let i=0;i<p.count;i++){const v=fn(p.getX(i),p.getY(i));p.setXYZ(i,...v);q.setXYZ(i,...n)}g.setAttribute('aR',new THREE.Float32BufferAttribute(new Float32Array(p.count*3),3));return g};
 for(const s of[1,-1]){const g=dec((u,v)=>{const f=F(1471)+u*LW*s,y=Y(566)+v*LH;return[s*(lado(f,y)+.0025),y,-f]},[s,0,0]);if(ab&&s<0)dPorta=new THREE.Mesh(g,ADES);else G.add(new THREE.Mesh(g,ADES))}
 G.add(new THREE.Mesh(dec((u,v)=>{const x=u*.86,y=Y(548)+v*.86*582/1024;return[x,y,-tras(x,Y(548)+v*.4)+.004]},[0,0,1]),ADES));
 /* placa */
 const pl=tex(512,184,(g,w,h)=>{g.fillStyle='#e2dccb';g.fillRect(0,0,w,h);g.strokeStyle='#7a1510';g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#7a1510';g.textAlign='center';g.font='700 30px "Barlow Condensed",Arial,sans-serif';g.fillText('NEBLINA MORTA',w/2,44);g.font='700 118px "Barlow Condensed",Impact,sans-serif';g.fillText('PSR-666',w/2,150)},1);
 const pg=new THREE.PlaneGeometry(.41,.147).toNonIndexed();pg.setAttribute('aR',new THREE.Float32BufferAttribute(new Float32Array(18),3));const pm_=new THREE.Mesh(pg,curvar(new THREE.MeshStandardMaterial({map:pl,roughness:.5,emissive:'#fff',emissiveMap:pl,emissiveIntensity:.12}),{},'pl'));pm_.position.set(-.36,Y(722),-tras(-.36,Y(722))+.0225);G.add(pm_);
 /* rodas */
 const rg=roda(),rodas=[];for(const[cx,k]of[[1687,0],[448,1]])for(const s of[1,-1]){const e=new THREE.Group(),r=malha(rg);e.position.set(s*.885,.365,-F(cx));e.rotation.y=s>0?0:PI;e.add(r);G.add(e);rodas.push({e,r,s,d:!k})}
 let porta=null;if(ab){/* folha da porta: chapa pintada, forro por dentro, vidro, adesivo e as peças que estavam nela */porta=new THREE.Group();const e=new THREE.Vector3(-lado(F(1697),Y(560)),0,-F(1697)),fo=lateral(PORTA,[janela],-1,-.05,-.045);fo.setAttribute('aR',new THREE.Float32BufferAttribute(new Float32Array(fo.attributes.position.count*3).map((_,i)=>i%3==1?.85:0),3));fo.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(fo.attributes.position.count*3).map((_,i)=>[.055,.05,.06][i%3]),3));
  const v2=malha(somaG([vidP2]),VIDRO,false);v2.renderOrder=2;const pc=malha(gP2);for(const m of[malha(somaG([lateral(PORTA,[janela],-1)]),PINT),malha(fo),pc,v2,dPorta]){m.position.copy(e).negate();porta.add(m)}porta.position.copy(e);G.add(porta)}
 return{porta,g:G,corpo,pecas,lant,far,rodas,lado,bico,tras,tris:()=>{let n=0;G.traverse(o=>{if(o.geometry)n+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3});return n}}}
