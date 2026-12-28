/* ============================================================
   Gary Holt: herói das fases a pé, medido nas artes de frente e de costas, com a guitarra usada como machado.
   Medidas em pixels da arte (1376 x 1808, costas alinhadas em x = 670); recortes em img/gary.jpg.
   ============================================================ */
const GYT=new THREE.TextureLoader().load('img/gary.jpg');GYT.anisotropy=8;
const GYU={value:0};
const GYM=curvar(new THREE.MeshStandardMaterial({map:GYT,envMapIntensity:.6}),{fp:'uniform float uGolpe;\n',un:{uGolpe:GYU},
 col:'vec3 arte=diffuseColor.rgb;vec4 n1=texture2D(uN,vO.zy*3.3+vO.x*2.);diffuseColor.rgb*=arte*(.34+.1*n1.g);',rough:'roughnessFactor=clamp(vR.y*(.8+.4*n1.b),.1,1.);',
 emi:'float nvR=clamp(dot(normal,normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=arte*mix(vec3(1.),arte,.35)*(.5+vR.z*.5)+vec3(.35,.45,1.)*pow(1.-nvR,2.4)*.4+vec3(1.,.1,.05)*uGolpe*.7;'},'gary');
const GARY=(()=>{
 const K=.00114,CX=670,BASE=1745,AT={FT:[0,0,480,480,1.2,380,540],BT:[460,0,480,480,1.2,380,540],HF:[920,0,570,90,1.5,230,470],PF:[1270,0,460,70,1,405,545],PB:[1680,0,470,70,.9,395,680],ALF:[0,710,-25,475,1.25,535,155],ARF:[672,710,830,475,1.25,535,155],LLF:[0,1125,410,1000,1,262,750],LRF:[264,1125,668,1000,1,262,750],ALB:[0,908,-25,475,1.25,535,155],ARB:[672,908,830,475,1.25,535,155],LLB:[528,1125,410,1000,1,262,750],LRB:[792,1125,668,1000,1,262,750],GF:[1060,1125,400,110,.56,590,1595],GB:[1396,1125,385,110,.56,590,1595],COR:[1740,1130,0,0,1,240,60]};
 const{X,Y,grade,pot,suave,tubo,rel,cova,pronto}=molde({K,CX,BASE,AA:2048,AT});
 const TR=f=>f?['FT']:['BT',1],FA=()=>['HF'],CB=f=>f?['PF']:['PB',1],CC=()=>['PB'],JAQ=[0,.55,0];

 /* camiseta por dentro da jaqueta */
 tubo([[540,624,722,.06,.06,0],[556,600,745,.08,.08,0],[590,560,780,.1,.1,0],[680,545,790,.112,.1,0],[800,545,790,.112,.1,0],[920,545,792,.112,.1,0],[985,548,790,.11,.1,0]],{nu:24,nv:14,e:2.4},TR,0);
 /* jaqueta aberta, com lapela em relevo e barra solta */
 const lap=[[628,500],[590,520],[560,600],[640,790],[652,660]],bol=[[532,690],[636,680],[640,765],[545,778]],esq=(p,x,y)=>rel(p,x,y)+rel(p,1340-x,y);
 tubo([[492,600,740,.075,.085,0],[506,556,784,.1,.108,0],[530,512,828,.12,.126,0],[575,494,844,.128,.134,0],[640,496,842,.13,.132,0],[740,503,834,.13,.126,0],[830,510,820,.128,.122,0],[910,503,825,.134,.128,0],[975,493,837,.142,.136,0],[1012,492,838,.145,.14,0]],{nu:44,nv:28,e:2.4,ab:y=>lerp(20,46,ss(500,640,y))-10*ss(700,980,y),des:(x,y,s)=>s>.2?.011*esq(lap,x,y)+.004*rel(bol,x,y)-.006*cova(x,y,560,900,40)-.006*cova(x,y,780,880,40):-.006*cova(x,y,670,760,70),muda:(v,i,j,m)=>{if(i==0||i==44)v.p[2]-=.014;if(j==m)v.p[1]+=.006*sin(i*.9)}},TR,0,JAQ);
 /* quadril */
 tubo([[985,540,800,.1,.1,0],[1030,534,804,.104,.112,0],[1065,533,804,.1,.112,0],[1086,556,782,.07,.08,0]],{nu:22,nv:6,tampa:2},(f,x)=>f?[x<670?'LLF':'LRF']:[x<670?'LRB':'LLB',1],0,[0,.85,0]);
 /* pescoço */
 tubo([[470,628,718,.05,.055,.01],[520,626,722,.055,.06,.005],[552,612,732,.065,.065,0]],{nu:16,nv:4,muda:v=>{v.a=[675,536]}},FA,0,[0,.6,0]);

 /* rosto: testa alta, sobrancelha brava, olhos e nariz saltados, barba */
 tubo([[92,640,720,.03,.05,0],[112,618,742,.07,.08,0],[150,602,760,.1,.095,0],[200,592,770,.112,.1,0],[250,588,774,.114,.1,0],[300,586,774,.114,.098,0],[350,584,776,.116,.092,0],[395,578,782,.118,.084,0],[430,586,776,.116,.07,0],[465,604,756,.106,.055,0],[495,628,734,.09,.035,.01],[515,652,712,.06,.02,.02]],{nu:34,nv:30,e:2.5,tampa:2,des:(x,y,s)=>s>.2?-.017*(cova(x,y,638,270,24)+cova(x,y,712,268,24))+.017*(cova(x,y,632,232,16)+cova(x,y,655,243,12)+cova(x,y,722,232,18)+cova(x,y,698,243,12))+.012*(cova(x,y,612,330,24)+cova(x,y,752,330,24))+.012*cova(x,y,676,362,26)-.006*cova(x,y,676,385,12)+.014*cova(x,y,672,460,46)+.006*(cova(x,y,600,420,24)+cova(x,y,752,420,24)):0},FA,1,[0,.6,0]);
 const bola=(cx,cy,rx,ry,z,fz,mat,lim=1)=>{const q=[];for(let j=0;j<=7;j++){const a=j/7*1.7;q.push([...Array(17)].map((_,i)=>{const t=i/16*TAU,r=sin(a);return{p:[X(cx+cos(t)*r*rx),Y(cy+sin(t)*r*ry),z+cos(a)*fz],a:[cx+cos(t)*r*rx*lim,cy+sin(t)*r*ry*lim],f:1}}))}grade(q,FA,1,mat,-1)};
 bola(638,268,25,27,.092,.032,[0,.22,.6]);bola(712,267,25,27,.092,.032,[0,.22,.6]);bola(680,322,36,21,.108,.046,[0,.55,.1],.98);
 /* barba em mechas */
 for(let i=0;i<9;i++){const t=i/8*2-1,q=[];for(let j=0;j<=4;j++){const k=j/4,r=lerp(17,2,k**1.3);q.push([...Array(9)].map((_,n)=>{const a=n/8*TAU;return{p:[X(675+t*66+cos(a)*r),Y(468-abs(t)*26+k*(62-abs(t)*22)),.092*(1-t*t*.55)+.012+k*.006+sin(a)*r*K*.8],a:[675+t*66+cos(a)*r*.8,lerp(462,505,k)-abs(t)*22],f:sin(a)}}))}grade(q,FA,1,[0,.8,0])}

 /* cabelo: calota repartida no meio, cortinas do lado do rosto e pontas soltas */
 const CAB=[0,.5,.05];
 tubo([[70,632,708,.015,.03,-.005],[76,606,734,.055,.075,-.005],[92,576,764,.092,.108,-.005],[120,554,784,.116,.13,-.008],[160,538,802,.124,.142,-.01],[210,530,811,.124,.148,-.012],[270,523,818,.12,.15,-.014],[340,516,824,.114,.15,-.016],[400,508,832,.108,.15,-.018],[450,494,846,.1,.152,-.02]],{nu:40,nv:26,tampa:1,e:2.3,ab:y=>y<96?2:lerp(20,74,ss(96,215,y))+ss(300,440,y)*14,muda:(v,i,j)=>{const k=abs(sin(i*1.75))*.007;v.p[2]-=v.f>0?-k*.5:k;/* risca no meio */if(j<9)v.p[1]-=.02*Math.exp(-((v.p[0]/.014)**2))}},CB,1,CAB);
 const mecha=(a,b,w,osso,parte=CB,n=6,cur=.015)=>{const q=[];for(let j=0;j<=n;j++){const t=j/n,x=lerp(a[0],b[0],t**1.3),y=lerp(a[1],b[1],t),z=lerp(a[2],b[2],t)+sin(t*PI)*cur,r=w*(j?1.05:.5)*(1-t**2.4)+.5;q.push([...Array(9)].map((_,i)=>{const u=i/8*TAU;return{p:[X(x+cos(u)*r),Y(y),z+sin(u)*r*K*.55],a:[clamp(x+cos(u)*r,500,840),y],f:sin(u)}}))}grade(q,parte,osso,CAB)};
 for(const s of[-1,1]){const x=d=>670+s*d;/* cortinas até o peito */mecha([x(118),380,.06],[x(196),540,.115],30,1,CB,7,.02);mecha([x(105),360,.08],[x(150),612,.15],27,1,CB,8,.03);mecha([x(128),360,.02],[x(214),500,.05],28,1,CB,6,.02);mecha([x(96),330,.09],[x(112),590,.155],20,1,CB,8,.028)}
 mecha([612,200,.108],[606,362,.112],8,1,CB,5,.012);
 /* cabelo de trás: osso próprio, balança */
 tubo([[380,512,828,.1,.148,-.018],[450,496,844,.1,.15,-.022],[520,506,836,.09,.158,-.03],[600,540,800,.08,.162,-.032]],{nu:26,nv:8,ab:()=>1e9,muda:(v,i)=>{v.p[2]-=abs(sin(i*1.75))*.008}},()=>['PB',1],10,CAB);
 [[506,560],[540,640],[588,690],[640,735],[708,748],[748,705],[786,650],[832,560]].forEach(([x,y],i)=>mecha([lerp(520,822,i/7),i%7?440:430,-.15-.03*sin(i/7*PI)],[x,y,-.175-hs(i,2)*.02],i%7?26:22,10,()=>['PB',1],6,-.012));

 /* braços: na arte abertos, aqui apontam para baixo a partir do ombro */
 const PX=.186,YO=Y(552),KA=K*1.16;
 for(const s of[1,-1]){const L=x=>s>0?x:1340-x,pt=f=>[(s>0?'AR':'AL')+(f?'F':'B')],b=s>0?2:3,f=s>0?4:5,membro=(S,o,nv,mat)=>{const q=suave(S,nv).map(([ax,t,u,z])=>[...Array(17)].map((_,i)=>{const a=i/16*TAU,c=(t+u)/2,h=(u-t)/2,co=pot(cos(a),2.2),si=pot(sin(a),2.2);return{p:[s*(PX+(552-c-h*co)*K),YO-(ax-850)*KA,z*si],a:[L(ax),c+h*.95*lerp(co,1-2*(a>PI?TAU-a:a)/PI,.3)],f:si}}));for(const[j,n]of[[0,'unshift'],[q.length-1,'push']]){const l=q[j],c=l.slice(1).reduce((t,v)=>t.map((w,k)=>w+v.p[k]/16),[0,0,0]);q[n](l.map(v=>({...v,p:c})))}grade(q,pt,o,mat)};
  membro([[800,520,585,.05],[826,492,612,.078],[860,487,618,.082],[910,490,617,.076],[960,496,612,.07],[1010,500,608,.066],[1040,506,602,.06]],b,14,JAQ);
  membro([[990,508,600,.056],[1012,500,608,.065],[1060,502,614,.066],[1110,503,617,.066],[1160,506,615,.066],[1186,508,612,.067],[1192,514,606,.058]],f,14,JAQ);
  membro([[1180,530,592,.036],[1215,530,590,.036],[1240,528,588,.038]],f,4,[0,.6,0]);
  /* pernas */
  const M=S=>S.map(r=>s<0?r:[r[0],1340-r[2],1340-r[1],...r.slice(3)]),pp=f=>f?[s<0?'LLF':'LRF']:[s<0?'LRB':'LLB',1],h=s>0?6:7,k=s>0?8:9,j=[0,.9,0];
  tubo(M([[1010,540,664,.088,.095,0],[1040,532,668,.094,.104,0],[1090,528,663,.09,.098,0],[1150,527,656,.084,.088,0],[1210,527,646,.076,.076,0],[1270,530,634,.066,.066,0],[1312,532,629,.06,.06,0],[1335,538,624,.05,.05,0]]),{nu:18,nv:14,tampa:3},pp,h,j);
  tubo(M([[1285,540,622,.05,.05,0],[1312,531,630,.06,.06,0],[1350,527,633,.062,.068,0],[1400,524,634,.06,.074,-.004],[1460,528,623,.054,.066,-.004],[1520,531,616,.05,.056,-.002],[1575,525,614,.055,.058,0],[1590,526,613,.054,.056,0]]),{nu:18,nv:16,tampa:1},pp,k,j);
  tubo(M([[1578,528,612,.046,.046,0],[1584,516,622,.058,.06,.004],[1600,514,622,.06,.062,.006],[1612,522,616,.05,.052,.006]]),{nu:16,nv:5},pp,k,[0,.7,.1]);
  /* tênis: a lateral na arte vira o comprimento; sola reta no chão */
  const ang=.26,ox=s*.1,pe=(S,mt,sola)=>{const q=S.map(([ax,top,bot,w,gt,gb])=>[...Array(17)].map((_,i)=>{const a=i/16*TAU,la=pot(cos(a),2.7)*w,ve=pot(sin(a),2.5),gy=(gt+gb)/2-ve*(gb-gt)/2,d=(566-ax)*K*1.05;return{p:[ox+s*sin(ang)*d+la*cos(ang),Y(gy),cos(ang)*d-s*la*sin(ang)],a:[s<0?max(ax,452):1340-max(ax,452),sola?bot-9:lerp(top+9,bot-22,(1-ve)/2)],f:1}}));for(const[i,u]of[[0,'unshift'],[q.length-1,'push']]){const l=q[i],c=l.slice(1).reduce((t,o)=>t.map((v,n)=>v+o.p[n]/16),[0,0,0]);q[u](l.map(o=>({...o,p:c})))}grade(q,()=>[s<0?'LLF':'LRF'],k,mt)};
  pe([[632,1628,1690,.028,1640,1728],[622,1604,1698,.046,1610,1730],[596,1598,1710,.052,1600,1730],[566,1604,1722,.054,1604,1730],[534,1612,1732,.058,1614,1730],[506,1622,1738,.066,1624,1730],[476,1626,1740,.072,1622,1730],[450,1636,1740,.068,1632,1730],[434,1655,1738,.05,1655,1730]],[0,.35,.08]);
  pe([[638,1700,1712,.044,1720,1745],[626,1700,1716,.056,1719,1745],[580,1700,1728,.061,1719,1745],[520,1700,1744,.071,1719,1745],[470,1700,1744,.081,1719,1745],[440,1700,1744,.074,1719,1745],[425,1700,1742,.05,1721,1745]],[0,.7,.05],1)}
 const G=pronto();

 /* separa por osso, cada peça com origem na própria junta */
 const J={0:[0,Y(1030),0],1:[0,Y(500),0],10:[0,Y(430),-.12],2:[PX,YO,0],3:[-PX,YO,0],4:[PX,YO-.165*1160*K,0],5:[-PX,YO-.165*1160*K,0],6:[.075,Y(1050),0],7:[-.075,Y(1050),0],8:[.09,Y(1312),0],9:[-.09,Y(1312),0]},parte={};
 {const A=G.attributes,b=A.aX.array;for(const o in J){const ix=[];for(let i=0;i<A.position.count;i+=3)if(b[i*4]==o)ix.push(i,i+1,i+2);const g=new THREE.BufferGeometry();for(const[n,k]of[['position',3],['normal',3],['uv',2],['aR',3]]){const s=A[n].array,d=new Float32Array(ix.length*k);ix.forEach((v,i)=>{for(let q=0;q<k;q++)d[i*k+q]=s[v*k+q]});if(n=='position')for(let i=0;i<d.length;i++)d[i]-=J[o][i%3];g.setAttribute(n,new THREE.BufferAttribute(d,k))}parte[o]=g}}

 /* ---------- Guitarra ---------- y para a mão da guitarra, z para a frente; origem entre as duas mãos no braço */
 const KG=.00098,GO=545,gx=x=>(x-689)*KG,gy=y=>(GO-y)*KG,GP=[],GN=[],GU=[],GR=[];
 const uvG=(k,x,y)=>{const a=AT[k];return[(a[0]+(x-a[2])*a[4])/2048,1-(a[1]+(y-a[3])*a[4])/2048]},cor=i=>uvG('COR',i*40+20,30),poeV=(p,n,u,m)=>{GP.push(...p);GN.push(...n);GU.push(...u);GR.push(...m)};
 const peca=(g,u,pos=[0,0,0],rot=[0,0,0],m=[0,.35,0],esc_=[1,1,1])=>{g=g.index?g.toNonIndexed():g;g=g.clone();g.applyMatrix4(new THREE.Matrix4().compose(v3n(...pos),new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)),v3n(...esc_)));const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){const v=[p.getX(i),p.getY(i),p.getZ(i)],w=[n.getX(i),n.getY(i),n.getZ(i)];poeV(v,w,typeof u=='function'?u(v,w):u,m)}};
 const arteG=(v,n)=>n[2]>.5?uvG('GF',v[0]/KG+689,GO-v[1]/KG):cor(3);
 const placa=(pl,t,bz)=>{let ar=0;pl.forEach(([x,y],i)=>{const[a,b]=pl[(i+1)%pl.length];ar+=x*b-a*y});if(ar>0)pl=pl.slice().reverse();const n=pl.length,nor=pl.map((p,i)=>{const a=pl[(i+n-1)%n],b=pl[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=hypot(dx,dy)||1;return[dy/l,-dx/l]}),ins=pl.map((p,i)=>[p[0]-(-nor[i][0])*0+nor[i][0]*-bz/KG*-1,p[1]+nor[i][1]*bz/KG]);
  /* confere o lado de dentro */const inset=(k)=>pl.map((p,i)=>[p[0]+nor[i][0]*k/KG,p[1]+nor[i][1]*k/KG]),area=q=>abs(q.reduce((s,[x,y],i)=>{const[a,b]=q[(i+1)%n];return s+x*b-a*y},0)),k=area(inset(bz))<area(pl)?1:-1,I=inset(bz*k),fo=nor.map(v=>[-v[0]*k,v[1]*k]);
  const tri=THREE.ShapeUtils.triangulateShape(I.map(p=>new THREE.Vector2(gx(p[0]),gy(p[1]))),[]);for(const[z,K_]of[[t/2,'GF'],[-t/2,'GB']])for(const f of tri){let q=f.map(i=>I[i]);const a=q[0],b=q[1],c=q[2],cr=(gx(b[0])-gx(a[0]))*(gy(c[1])-gy(a[1]))-(gy(b[1])-gy(a[1]))*(gx(c[0])-gx(a[0]));if(cr>0!=z>0)q=[a,c,b];for(const p of q)poeV([gx(p[0]),gy(p[1]),z],[0,0,z>0?1:-1],K_=='GF'?uvG('GF',p[0],p[1]):uvG('GB',p[0]>0?1364-p[0]:0,p[1]),[0,.3,.05])}
  const an=[[I,t/2,.8],[pl,t/2-bz,.25],[pl,-t/2+bz,-.25],[I,-t/2,-.8]];for(let r=0;r<3;r++)for(let i=0;i<n;i++){const j=(i+1)%n,v=(l,q)=>{const[P,z,nz]=an[l],w=[-nor[q][0]*k,nor[q][1]*k],h=Math.sqrt(1-nz*nz);return[[gx(P[q][0]),gy(P[q][1]),z],[w[0]*h,w[1]*h,nz]]};const A=v(r,i),B=v(r,j),C_=v(r+1,i),D=v(r+1,j);for(const f of[[A,B,C_],[B,D,C_]]){let q=f;const e=v3n(...q[1][0]).sub(v3n(...q[0][0])).cross(v3n(...q[2][0]).sub(v3n(...q[0][0])));if(e.dot(v3n(...q[0][1]))<0)q=[q[0],q[2],q[1]];for(const o of q)poeV(o[0],o[1],cor(0),[0,.35,.15])}}};
 placa([[518,970],[499,988],[480,1019],[472,1048],[470,1084],[474,1106],[482,1130],[500,1163],[520,1198],[523,1227],[518,1243],[506,1265],[456,1319],[438,1343],[425,1367],[412,1410],[407,1439],[406,1474],[410,1503],[424,1549],[448,1589],[486,1630],[536,1665],[584,1685],[646,1697],[718,1699],[757,1695],[810,1681],[850,1662],[902,1610],[925,1575],[942,1535],[956,1481],[956,1443],[950,1405],[938,1365],[914,1315],[860,1240],[845,1208],[847,1176],[875,1121],[887,1075],[885,1035],[873,1001],[852,974],[830,966],[814,970],[819,1000],[817,1032],[804,1051],[776,1058],[752,1049],[734,1028],[732,1000],[732,975],[640,969],[588,963],[545,968]],.09,.014);
 placa([[628,125],[622,140],[626,192],[628,240],[622,284],[620,300],[638,320],[647,346],[720,346],[731,317],[750,300],[749,270],[744,232],[745,190],[751,136],[744,128],[726,127],[709,118],[697,115],[684,117],[674,114],[643,126]],.034,.006);
 {const nk=rbox(1,1,1,.001,1);peca(new THREE.BoxGeometry(88*KG,750*KG,.03),(v,n)=>n[2]>.5?uvG('GF',v[0]/KG+686,GO-v[1]/KG):cor(1),[gx(686),gy(718),.03],[0,0,0],[0,.3,.05]);peca(new THREE.CylinderGeometry(.036,.041,620*KG,12,1,false,PI/2,PI),cor(1),[gx(686),gy(655),.016],[0,0,0],[0,.35,0],[1,1,.8]);
 for(const[x0,y0,x1,y1,h]of[[606,1092,773,1179,.018],[600,1262,767,1351,.018],[606,1374,755,1408,.024],[596,1438,770,1477,.024]])peca(rbox((x1-x0)*KG,(y1-y0)*KG,h,.005,1),arteG,[gx((x0+x1)/2),gy((y0+y1)/2),.045+h/2],[0,0,0],[.1,.25,.1]);
 for(const[x,y]of[[874,1494],[857,1571]])peca(new THREE.CylinderGeometry(.02,.024,.026,16),cor(2),[gx(x),gy(y),.056],[PI/2,0,0]);peca(new THREE.CylinderGeometry(.007,.009,.04,8),cor(2),[gx(550),gy(1045),.06],[1.2,0,-.5]);
 for(const s of[-1,1])for(let i=0;i<3;i++){peca(new THREE.SphereGeometry(.019,10,8),cor(2),[gx(686+s*86),gy(178+i*48),0],[0,0,0],[.2,.25,.1],[.8,1.1,.6]);peca(new THREE.CylinderGeometry(.006,.006,.03,6),cor(3),[gx(686+s*68),gy(178+i*48),0],[0,0,PI/2]);peca(new THREE.CylinderGeometry(.009,.009,.012,10),cor(2),[gx(686+s*30),gy(178+i*48),.02],[PI/2,0,0])}
 for(let i=0;i<6;i++)peca(new THREE.BoxGeometry(.0022,1108*KG,.0022),cor(3),[gx(654+i*13),gy(900),.055+(i%2)*.0005],[0,0,0],[.3,.3,.2])}
 const fecha=()=>{const g=new THREE.BufferGeometry();for(const[n,a,k]of[['position',GP,3],['normal',GN,3],['uv',GU,2],['aR',GR,3]])g.setAttribute(n,new THREE.Float32BufferAttribute(a,k));GP.length=GN.length=GU.length=GR.length=0;return g},gGeo=fecha();
 /* mão fechada em volta do braço da guitarra */
 for(let i=0;i<4;i++){const y=-.038+i*.025;peca(new THREE.TorusGeometry(.047,.0165,8,16,4.3),cor(5),[0,y,.012],[PI/2,0,-2.2],[0,.6,0]);peca(new THREE.TorusGeometry(.047,.0174,6,3,.1),cor(1),[0,y+.0125,.012],[PI/2,0,-.6],[0,.8,0],[1,1,.12])}
 peca(new THREE.SphereGeometry(.05,14,10),cor(5),[0,0,-.03],[0,0,0],[0,.6,0],[.95,1.15,.7]);peca(new THREE.CapsuleGeometry(.017,.05,4,8),cor(5),[.03,.045,.035],[.3,0,1.1],[0,.6,0]);
 const mGeo=fecha();

 /* ---------- Esqueleto ---------- */
 const M=(g,p)=>{const m=new THREE.Mesh(g,GYM);m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;if(p)m.position.set(...p);return m},g=new THREE.Group(),qd=new THREE.Group(),tr=new THREE.Group(),dif=(a,b)=>J[a].map((v,i)=>v-J[b][i]);
 g.add(qd);qd.position.set(...J[0]);qd.add(tr);tr.add(M(parte[0]));const cab=M(parte[1],dif(1,0)),cbl=M(parte[10],dif(10,1));cab.add(cbl);tr.add(cab);
 const br=[M(parte[2],dif(2,0)),M(parte[3],dif(3,0))],an=[M(parte[4],dif(4,0)),M(parte[5],dif(5,0))],cx=[M(parte[6],dif(6,0)),M(parte[7],dif(7,0))],cn=[M(parte[8],dif(8,6)),M(parte[9],dif(9,7))];tr.add(...br,...an);qd.add(...cx);cx.forEach((c,i)=>c.add(cn[i]));
 const gui=new THREE.Group();gui.add(M(gGeo));tr.add(gui);const maos=[-1,1].map(s=>{const m=M(mGeo,[gx(686),s*.105,0]);gui.add(m);return m});maos[1].rotation.y=.25;
 g.scale.setScalar(1.08);
 const A1=.165*1160*K,A2=.285,q0=new THREE.Vector3(0,-1,0),v1=v3n(0,0,0),v2=v3n(0,0,0),v3=v3n(0,0,0),v4=v3n(0,0,0),mt=new THREE.Matrix4();
 /* pose da guitarra no espaço do tronco: p = meio das mãos, d = para onde aponta o corpo dela, n = para onde olha a frente */
 const at={p:v3n(-.05,.28,.28),d:v3n(.7,.55,-.45).normalize(),n:v3n(0,.6,.8)},al={p:v3n(0,0,0),d:v3n(0,0,0),n:v3n(0,0,0)};
 const REP={p:[-.06,.27,.3],d:[.72,.5,-.42],n:[-.2,.7,.55]},VIT={p:[0,.86,.12],d:[.35,.9,0],n:[0,0,1]},CAI={p:[0,.3,.3],d:[.9,-.3,.3],n:[0,1,0]};
 const bracos=()=>{const y=v1.copy(at.d).negate(),z=v2.copy(at.n).addScaledVector(y,-at.n.dot(y)).normalize(),x=v3.crossVectors(y,z);mt.makeBasis(x,y,z);gui.quaternion.setFromRotationMatrix(mt);gui.position.copy(at.p);
  for(let i=0;i<2;i++){/* a mão de fora fica com o braço do lado dela */const s=i?-1:1,lado=x.x*0+at.d.x>=0?1:-1,m=(s==lado?-1:1),T_=v4.set(gx(686),m*.105,0).applyQuaternion(gui.quaternion).add(gui.position),O=br[i].position,D=T_.clone().sub(O),L=clamp(D.length(),.05,A1+A2-.002),e=D.clone().normalize(),c=(A1*A1+L*L-A2*A2)/(2*A1*L),h=Math.sqrt(max(0,1-c*c))*A1,po=v3n(s*.7,-1,-.35);po.addScaledVector(e,-po.dot(e)).normalize();const E=O.clone().addScaledVector(e,c*A1).addScaledVector(po,h);br[i].quaternion.setFromUnitVectors(q0,E.clone().sub(O).normalize());an[i].position.copy(E);an[i].quaternion.setFromUnitVectors(q0,T_.clone().sub(E).normalize())}};
 /* e: {anda 0..1, fase da passada, golpe {tipo, t 0..1} ou null, dor, morto 0..1, vence} */
 const pose=(e,dt)=>{const w=e.fase,a=e.anda,go=e.golpe;let ty=0,tx=.1+a*.12,al_=REP,k=min(1,dt*13);
  if(e.vence){al_=VIT;tx=-.08}else if(e.morto)al_=CAI;
  al.p.set(...al_.p);al.d.set(...al_.d).normalize();al.n.set(...al_.n);
  if(go){const t=go.t,s=go.tipo==1?-1:1,/* recua, corta rápido, acompanha */u=t<.24?-.12*sin(t/.24*PI/2):lerp(-.12,1,1-(1-clamp((t-.24)/.42,0,1))**2.2),th=s*lerp(1.75,-1.9,go.tipo==2?.45:u),alto=go.tipo==2?.3:lerp(.5,.24,clamp(u,0,1));al.p.set(sin(th)*.27,alto,max(.1,cos(th)*.36+.03));al.d.set(sin(th),lerp(.25,-.22,clamp(u,0,1)),cos(th)).normalize();al.n.set(0,1,0);ty=th*.42;tx=.16;k=min(1,dt*34)}
  for(const q of['p','d','n'])at[q].lerp(al[q],k);at.d.normalize();if(go&&at.d.z<.1&&al.d.z>.3)at.d.z+=.2;
  if(at.p.z<.2&&!e.vence)at.p.z=lerp(at.p.z,.2,.5);
  tr.rotation.y=lerp(tr.rotation.y,ty+a*sin(w)*.12,min(1,dt*20));tr.rotation.x=lerp(tr.rotation.x,tx-e.dor*.45,min(1,dt*14));tr.rotation.z=a*cos(w)*.04;tr.position.y=0;
  const res=sin(T*2.4)*.006;tr.scale.y=1+res;cab.rotation.set(-tr.rotation.x*.5+.05*sin(w*2)*a+(go?.1:0),-tr.rotation.y*.75,0);e.cv=lerp(e.cv||0,(go?-tr.rotation.y*.4:0)+a*sin(w)*.12,min(1,dt*7));cbl.rotation.set(-(a*.28+abs(sin(w))*a*.12)-(go?.25:0)-tr.rotation.x*.2,e.cv,e.cv*.8);
  qd.position.y=J[0][1]+abs(sin(w))*.035*a-(go?.05:.02)-(e.morto?e.morto*.12:0);
  for(let i=0;i<2;i++){const f=w+i*PI,s=i?-1:1;cx[i].rotation.set(-sin(f)*.72*a-(1-a)*(i?.16:-.1)-(go?(i?.35:-.25)*(1-a):0),0,s*(.05+(1-a)*.07));cn[i].rotation.x=(.12+max(0,cos(f))*1.05)*a+(1-a)*(go?.32:.16)}
  g.rotation.x=-(e.morto||0)*1.45;bracos()};
 return{g,pose,gui,at,cab,pisca:v=>{GYU.value=v},ponta:(o,k=.78)=>gui.localToWorld(o.set(0,-k,0))}})();
S.add(GARY.g);GARY.g.visible=false;
