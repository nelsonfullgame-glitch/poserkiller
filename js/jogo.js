/* ============================================================
   Jogo: van, zumbis, fases, garagem e telas
   ============================================================ */
let T=0,scroll=0,vel=0,farolK=1,modo='titulo',clar=0,trem=0,lento=0;
/* ---------- Van na cena ---------- */
const V=fazVan();S.add(V.g);V.sus=new THREE.Group();while(V.g.children.length)V.sus.add(V.g.children[0]);for(const r of V.rodas)V.g.add(r.e);V.g.add(V.sus);
V.sus.add(farol,farol.target);farol.position.set(0,1.05,-2.2);farol.target.position.set(0,-.6,-20);
for(const x of[-.75,.75]){const f=new THREE.Mesh(feixeG,FEIXE);f.position.set(x,.9,-2.5);f.renderOrder=5;f.frustumCulled=false;V.sus.add(f);SEMREF.push(f);f.name='feixe'}
const feixes=SEMREF.slice();
/* kit do para-choque: barras com espinhos e depois lâmina */
const kit1=malha(junta([...esp([[pipe([[.0,.5,-2.62],[.6,.5,-2.60],[.86,.52,-2.42],[.9,.55,-2.1]],.034,8),VM.aco],[pipe([[.0,.82,-2.62],[.55,.82,-2.6],[.6,.5,-2.6]],.03,8),VM.aco],[rbox(.07,.36,.05,.01),VM.fosco,[.32,.66,-2.6]]]),...[...Array(9)].map((_,i)=>{const x=-.8+i*.2;return[lathe([[.034,0],[.026,.04],[.018,.16],[0,.27]],8),VM.cromo,[x,.5,abs(x)>.7?-2.52:-2.63],[-PI/2,0,abs(x)>.7?-Math.sign(x)*.5:0]]})]));
/* tudo que vai na lâmina usa a posição e o ângulo da própria chapa, então nada fica solto */
const kit2=(()=>{const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(-.22,-.42,0)),o=new THREE.Vector3(0,.2,-3.12),FE=-.0175,na=(g,m,x,y,z=FE,r=[0,0,0])=>{const p=v3n(x,y,z).applyQuaternion(q).add(o),e=new THREE.Euler().setFromQuaternion(q.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...r))));return[g,m,[p.x,p.y,p.z],[e.x,e.y,e.z]]},fora=[-PI/2,0,0],
 /* espinho torneado: flange aparafusada, colar e ponta, com a base enterrada na chapa */
 esp1=lathe([[0,-.012],[.052,-.012],[.052,.008],[.046,.014],[.036,.014],[.034,.03],[.027,.05],[.013,.15],[0,.215]],14),reb=lathe([[.012,-.006],[.012,.003],[.007,.008],[0,.009]],8),P=[];
 P.push([chapa(redondo([[0,-.02],[1.16,.1],[1.18,.5],[0,.62]],.03,2),[],.035,.008,2),VM.aco,[o.x,o.y,o.z],[-.22,-.42,0]]);
 for(let i=0;i<4;i++){const x=.16+i*.28;P.push(na(esp1,VM.cromo,x,.135+x*.06,FE,fora))}for(let i=0;i<3;i++){const x=.3+i*.28;P.push(na(esp1,VM.cromo,x,.44-x*.045,FE,fora))}
 for(let i=0;i<7;i++){const x=.08+i*.17;P.push(na(reb,VM.cromo,x,.565-x*.1,FE,fora),na(reb,VM.cromo,x,.035+x*.1,FE,fora))}
 /* suportes que ligam a lâmina ao para-choque */P.push([rbox(.08,.1,.62,.015),VM.fosco,[.45,.42,-2.6]],[rbox(.07,.07,.6,.012),VM.fosco,[.45,.6,-2.58],[.18,0,0]],[rbox(.2,.32,.03,.008),VM.fosco,[.45,.5,-2.83],[-.22,-.42,0]]);
 return malha(junta([...esp(P),[rbox(.05,.64,.05,.012),VM.verm,[0,.5,-3.165],[-.22,0,0]]]))})();V.sus.add(kit1,kit2);
/* motorista: só a silhueta, sem textura; a cabeça acompanha a batida da música */
const MOT=(()=>{const g=new THREE.Group(),cab=new THREE.Group(),so=new THREE.MeshBasicMaterial({color:'#040205',fog:false}),pt_={c:'#000'},R_=[-PI/2,0,0],lf=(q,n=16)=>[loft(q.map(a=>[a[0],a[1],a[2],a[3],0,2.3]),n,2).body(),pt_,[0,0,0],R_];
 g.add(malha(junta([lf([[-.05,.15,.12,.12],[.2,.17,.12,.12],[.4,.25,.12,.12],[.5,.265,.1,.1],[.545,.21,.08,.09],[.58,.1,.065,.075],[.63,.055,.06,.06],[.74,.05,.05,.05]]),[pipe([[-.23,.48,0],[-.33,.38,-.14],[-.33,.36,-.36],[-.16,.44,-.64]],.046,10),pt_],[new THREE.SphereGeometry(.056,12,8),pt_,[-.15,.45,-.655]],[pipe([[.23,.48,0],[.31,.42,-.16],[.24,.45,-.4],[.06,.55,-.6]],.046,10),pt_],[new THREE.SphereGeometry(.058,12,8),pt_,[.05,.56,-.6]],...esp([[pipe([[.09,0,-.05],[.13,.05,-.4],[.13,-.3,-.5]],.075,8),pt_]])]),so,false));
 g.scale.set(.88,.82,.82);g.position.set(-.43,1.185,-.86);
 /* cabeça e cabelo: recorte preto desenhado (1 px = 1 mm), sempre virado para a câmera */
 const tx=tex(460,520,c=>{const X=230;c.fillStyle=c.strokeStyle='#000';c.lineCap='round';c.fillRect(X-37,220,74,200);c.beginPath();c.ellipse(X,160,80,105,0,0,TAU);c.fill();c.beginPath();c.moveTo(X-62,205);c.quadraticCurveTo(X-45,275,X-6,300);c.quadraticCurveTo(X+48,272,X+62,205);c.fill();
  for(const s of[-1,1]){const p=(x,y)=>[X+s*x,y];c.beginPath();c.moveTo(...p(-20,36));c.bezierCurveTo(...p(70,18),...p(118,70),...p(116,150));c.bezierCurveTo(...p(114,220),...p(140,280),...p(150,360));c.lineTo(...p(84,372));c.bezierCurveTo(...p(62,320),...p(82,240),...p(72,150));c.lineTo(...p(-20,120));c.fill();
   for(let i=0;i<11;i++){const a=hs(i,s+3),b=hs(i,s+9),x0=74+i*6.5,x1=66+i*11+a*16,y1=392+b*70-abs(i-5)*5;c.beginPath();c.moveTo(...p(x0-9,250));c.quadraticCurveTo(...p(x0+2+a*14,330),...p(x1,y1));c.quadraticCurveTo(...p(x0+20+a*12,320),...p(x0+10,250));c.fill()}
   c.lineWidth=3;for(let i=0;i<5;i++){const a=hs(i,s+20);c.beginPath();c.moveTo(...p(100,90+i*40));c.quadraticCurveTo(...p(132+a*12,130+i*44),...p(128+a*34,190+i*46));c.stroke()}}}),
 rosto=new THREE.Mesh(new THREE.PlaneGeometry(.46,.52),new THREE.MeshBasicMaterial({map:tx,color:'#040205',alphaTest:.5,side:2,fog:false}));rosto.position.y=.09;cab.add(rosto);cab.rotation.order='YXZ';cab.position.set(-.43,1.6,-.93);V.sus.add(cab);
 /* luz vermelha da cabine atrás dele, para a sombra aparecer */const lz=new THREE.Mesh(new THREE.PlaneGeometry(2,1.2),new THREE.MeshBasicMaterial({map:tex(64,64,c=>{const q=c.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,92,48,1)');q.addColorStop(.5,'rgba(190,40,26,.55)');q.addColorStop(1,'rgba(120,10,10,0)');c.fillStyle=q;c.fillRect(0,0,64,64)}),transparent:true,opacity:.6,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));lz.rotation.y=PI;lz.position.set(-.32,1.68,-.645);lz.renderOrder=-1;V.sus.add(g,lz);return{g,cab,lz}})();
V.g.traverse(o=>{if(o.isMesh)o.frustumCulled=false});
/* três versões da van: completa na garagem, média na estrada, simples só para reflexo e sombra */
const VL=[];{const cg=new Map();V.g.traverse(o=>{if(!o.isMesh||(o.geometry.index?.count||o.geometry.attributes.position.count)<6000)return;const g=o.geometry;if(!cg.has(g))cg.set(g,[g,leve(g,.013),leve(g,.045)]);VL.push([o,cg.get(g)])})}
const vanG=i=>{for(const[o,g]of VL)o.geometry=g[i]};
function perto(on){vanG(on?2:modo=='garagem'?0:1);if(modo=='garagem')return;for(const L of LOTES)if(L.o.visible)L.o.count=on?L.u:L.t;for(const m of ZT)m.count=on?m.pt:m.tt}

/* ---------- Obstáculos ---------- */
const carro=(cor,pick_)=>{const c={c:cor,m:.35,r:.5},fe=CM.ferr,P=[[loft([[-2.25,.5,.1,.1,.62,5],[-2.18,.82,.2,.24,.62,5],[-1.4,.9,.28,.3,.62,6],[-.6,.92,.3,.32,.62,6],[1,.92,.3,.32,.62,6],[1.900,.88,.26,.28,.64,6],[2.2,.8,.2,.22,.64,5],[2.26,.5,.1,.1,.64,5]],30,3).body(),c]];
 if(pick_){P.push([loft([[-1.0,.72,.03,.1,.92,5],[-.55,.76,.62,.1,.92,5],[.35,.77,.66,.1,.92,5],[.5,.74,.05,.1,.92,5]],24,3).body(),c],[rbox(1.5,.05,1.65,.02),fe,[0,.93,1.35]]);for(const s of[-1,1])P.push([rbox(.08,.36,1.7,.02),c,[s*.84,1.05,1.36]]);P.push([rbox(1.72,.36,.08,.02),c,[0,1.05,2.18]],[rbox(1.3,.4,.03,.02),VM.fosco,[0,1.3,-.74],[.62,0,0]],[rbox(.7,.4,.5,.05),CM.mad,[.3,1.15,1.5],[0,.4,0]])}
 else P.push([loft([[-1.05,.7,.03,.1,.88,5],[-.45,.72,.5,.1,.88,5],[.75,.72,.52,.1,.88,5],[1.4,.7,.05,.1,.88,5]],24,3).body(),c],[rbox(1.24,.36,.03,.02),VM.fosco,[0,1.17,-.74],[.86,0,0]],[rbox(1.2,.36,.03,.02),VM.fosco,[0,1.18,1.1],[-.92,0,0]]);
 for(const s of[-1,1]){P.push([rbox(.02,.3,pick_?.7:1.05,.01),VM.fosco,[s*.735,1.18,pick_?-.1:.15],[0,0,s*.06]],[rbox(.03,.03,3.6,.01),VM.aco,[s*.925,.66,0]],[rbox(.3,.13,.04,.02),{c:'#d8d2c0',r:.3},[s*.6,.68,-2.24]],[rbox(.3,.12,.04,.02),{c:'#a01510',r:.3,g:.5},[s*.6,.7,2.25]],[rbox(.03,.03,.14,.01),VM.cromo,[s*.93,.8,.35]]);for(const z of[-1.42,1.4])P.push([lathe([[.12,-.09],[.24,-.1],[.31,-.08],[.31,.08],[.24,.1],[.12,.09]],22),VM.borr,[s*.83,.31,z],[0,0,PI/2]],[new THREE.CylinderGeometry(.15,.15,.14,14),fe,[s*.86,.31,z],[0,0,PI/2]],[new THREE.TorusGeometry(.36,.035,6,16,PI),VM.fosco,[s*.9,.33,z],[0,PI/2,0]])}
 P.push([rbox(1.7,.13,.1,.03),VM.aco,[0,.45,-2.27]],[rbox(1.7,.13,.1,.03),VM.aco,[.06,.45,2.28],[0,0,.05]],[rbox(1,.12,.03,.01),VM.fosco,[0,.66,-2.25]],[rbox(1.5,.03,1,.01),c,[0,1.12,-1.6],[.5,0,.05]]);return junta(P)};
const barreira=()=>{const P=[];for(const y of[.55,1.02])for(let i=0;i<6;i++)P.push([rbox(.44,.27,.06,.01),i%2?CM.bra:CM.verm,[-1.1+i*.44,y,0]]);for(const x of[-.85,.85])P.push([rbox(.1,1.35,.1,.015),CM.madE,[x,.64,.07],[.16,0,0]],[rbox(.1,1.35,.1,.015),CM.madE,[x,.64,.18],[-.2,0,0]],[lathe([[.09,0],[.1,.05],[.08,.14],[0,.17]],12),{c:'#ff8a1a',g:1.6},[x,1.2,0]]);for(let i=0;i<5;i++)P.push([loft([[-.3,.08,.05,.05],[-.2,.17,.09,.09],[.2,.17,.09,.09],[.3,.08,.05,.05]],10,2).body(),CM.palha,[-.8+i*.4,.1+(i%2)*.0,.5],[0,1.57+hs(i,3)*.3,0]]);return junta(P)};
const OG=[carro('#5a6a72'),carro('#7a5a34',1),barreira(),carro('#6a2c2a')],OBS=[...Array(9)].map((_,i)=>{const m=malha(OG[i%4]);m.visible=false;m.frustumCulled=false;S.add(m);return{m,k:i%4,on:0}});
const lapG=lapide(0),PJ=[...Array(4)].map(()=>{const m=malha(lapG);m.visible=false;m.frustumCulled=false;S.add(m);return{m,on:0}});
/* ---------- Itens ---------- */
const chaG=junta([[chapa(redondo([[-.07,-.42],[.07,-.42],[.07,.2],[.2,.3],[.2,.52],[.08,.42],[.08,.34],[-.08,.34],[-.08,.42],[-.2,.52],[-.2,.3],[-.07,.2]],.03,3),[],.1,.02,2),{c:'#d8dce6',m:1,r:.18,g:.12}],[new THREE.TorusGeometry(.1,.045,8,18),{c:'#d8dce6',m:1,r:.18,g:.12},[0,-.5,0]]]);
const ITEM=[...Array(16)].map((_,i)=>{const m=i<14?novoPedal():malha(chaG);m.visible=false;m.scale.setScalar(i<14?1.95:1.25);m.traverse(o=>o.frustumCulled=false);S.add(m);return{m,k:i<14?0:1,on:0}});

/* ---------- Partículas e pedaços ---------- */
const PT=[],MA=[];const pt=o=>{if(PT.length<620)PT.push(Object.assign({x:0,y:.5,z:0,vx:0,vy:0,vz:0,s:.4,g:0,r:0,vr:0,t:0,l:.5,f:0,c:K.wh,a:1,add:0,gr:0,dr:0,road:1},o))};
const mancha=(x,z,s,c=K.sg,f=57,a=.85)=>{MA.push({x,z,s,r:rnd(0,6),c,f,a});if(MA.length>70)MA.shift()};
const GBN=110,GB=[],gbm=new THREE.InstancedMesh(junta([[pedraB(.13,.9,2),{c:'#5a1512',r:.3}],[rbox(.05,.3,.05,.02,1),{c:'#c9b48c',r:.5},[.06,.05,0],[.4,0,.8]],[pedraB(.08,.8,5),{c:'#7a7a58',r:.7},[-.09,.06,.05]]]),MAT,GBN);gbm.castShadow=true;gbm.frustumCulled=false;gbm.count=0;S.add(gbm);
const dbm=new THREE.InstancedMesh(junta([[rbox(.34,.05,.2,.01,1),{c:'#6a6470',m:.6,r:.4}],[rbox(.1,.1,.3,.02,1),{c:'#7a3a26',r:.7},[.1,.08,0],[.3,.5,0]]]),MAT,GBN);dbm.castShadow=true;dbm.frustumCulled=false;dbm.count=0;S.add(dbm);const DB=[];
function pedacos(L,x,y,z,n,f){for(let i=0;i<n&&L.length<GBN;i++)L.push({x:x+rnd(-.3,.3),y:y+rnd(-.3,.4),z,vx:rnd(-6,6)*f,vy:rnd(3,9)*f,vz:-rnd(2,15)*f,r:rnd(0,6),w:rnd(-14,14),s:rnd(.6,1.5),b:0})}
function sangue(x,z,n=1,y=1.1,c=K.sg){for(let i=0;i<9*n;i++)pt({x:x+rnd(-.3,.3),y:y+rnd(-.4,.5),z,vx:rnd(-5,5),vy:rnd(1,7),vz:-rnd(2,13),s:rnd(.05,.13),g:-.05,l:rnd(.4,.8),f:28,c,gr:16,al:1});for(let i=0;i<4*n;i++)pt({x,y:y+rnd(-.2,.4),z,vx:rnd(-2,2),vy:rnd(.5,3),vz:-rnd(0,7),s:rnd(.35,.7),g:2.4,l:rnd(.3,.55),f:57,c,a:.75,r:rnd(0,6),vr:rnd(-2,2)});mancha(x,z,rnd(.7,1.3)*min(2,sqrt(n)),K.sge,random()<.5?57:58);if(n>1)mancha(x+rnd(-1,1),z-rnd(1,3),rnd(.5,1),K.sge,58)}
function explode(x,z,s=1,y=.9){pt({x,y,z,s:s*1.5,g:s*2.6,l:.7,f:40,anim:16,r:rnd(0,6),c:K.hx});for(let i=0;i<3+s*2;i++)pt({x:x+rnd(-s,s)*.7,y:y+rnd(0,s),z:z+rnd(-s,s)*.6,vy:rnd(.5,2),s:s*rnd(.7,1.2),g:s*1.6,l:rnd(.5,.95),f:40,anim:16,r:rnd(0,6),vr:rnd(-1,1),c:K.hx});pt({x,y:.1,z,s:s*.8,g:s*13,l:.35,f:4,c:K.or,add:1,a:.6,flat:1});pt({x,y,z,s:s*3.4,l:.14,f:0,c:K.or,add:1,a:.7});
 for(let i=0;i<14*s;i++){const a=rnd(0,TAU),v=rnd(4,14);pt({x,y,z,vx:sin(a)*v,vy:rnd(1,10),vz:cos(a)*v,s:.03,sy:.24,f:5,l:rnd(.3,.8),c:random()<.5?K.ye:K.or,add:1,gr:12,al:1})}for(let i=0;i<4;i++)pt({x:x+rnd(-s,s),y:y+rnd(0,1),z,vy:rnd(1,2.6),s:s*.8,g:s*1.6,l:rnd(1,1.7),f:6,c:K.sm,a:.45,r:rnd(0,6)});mancha(x,z,s*1.7,K.sh,57,.8);luz(x,1.6,z,3.2+s*2)}
function faiscas(x,y,z,n=14){for(let i=0;i<n;i++)pt({x,y,z,vx:rnd(-6,6),vy:rnd(0,6),vz:rnd(-6,8),s:.02,sy:.17,f:5,l:rnd(.2,.5),c:K.ye,add:1,gr:14,al:1})}
function numero(x,z,v,c=K.wh,s=.3,y=2.4){if(G.fim==1)return;const t=String(v);for(let i=0;i<t.length;i++)pt({x:x+(i-(t.length-1)/2)*s*1.1,y,z,vy:1.9,s,l:.9,f:16+'0123456789x+'.indexOf(t[i]),c,road:0,num:1})}

/* ---------- Estado e progresso ---------- */
const FASES=['Cemitério da Neblina','Milharal Podre','Cidade em Chamas'],META=[50,75,110],METAP=[4,6,8];
const UPS=[['mot','Motor','Mais velocidade'],['bli','Blindagem','Sofre menos dano'],['cho','Para-choque','Espinhos e lâmina'],['tur','Boost','Tanque maior'],['dir','Direção','Desvia mais rápido'],['ima','Ímã','Puxa os itens']],CUSTO=[8000,20000,42000,80000,130000];
const IC={mot:'M4 12h4l3-3h9v4h3v8h-3v3H11l-3-3H4zM12 9V5M9 5h7',bli:'M16 3l11 4c0 11-4 17-11 21C9 24 5 18 5 7zM16 9v13M10 14h12',cho:'M3 20h26M6 20l3-12 3 12M13 20l3-15 3 15M20 20l3-12 3 12M5 25h22',tur:'M16 2c1 6 9 8 9 17a9 9 0 0 1-18 0c0-4 3-6 4-9 2 2 2 4 2 6 3-3 4-8 3-14z',dir:'M16 4a12 12 0 1 0 .1 0zM16 13a3 3 0 1 0 .1 0zM4 15h9M19 15h9M16 19v9',ima:'M6 4v12a10 10 0 0 0 20 0V4h-6v12a4 4 0 0 1-8 0V4zM6 10h6M20 10h6'};
let up=Object.assign({mot:0,bli:0,cho:0,tur:0,dir:0,ima:0},store.get('up',{})),saldo=store.get('saldo',0),/* sete fases: van e a pé se alternam e a última é o palco; quem já tinha progresso continua de onde parou */livre=store.get('livre6',store.get('livre',0)*2),fase=min(livre,6),recs=store.get('recs6',store.get('recs',[0,0,0]).flatMap(v=>[v,0]));while(recs.length<7)recs.push(0);
const P={x:0,tx:0,yaw:0,roll:0,pit:0,inv:0,y:0,vy:0},G={},Z=[],TARDE=[];const tarde=(t,f)=>TARDE.push({t,f});
let curvA=0,curvB=0,curvT=0;
function limpa(){Z.length=PT.length=MA.length=GB.length=DB.length=TARDE.length=0;for(const o of[...OBS,...ITEM,...PJ]){o.on=0;o.m.visible=false}}
function mudaFase(f){clima=f;for(let i=0;i<3;i++){HOR[i].visible=i==f&&!GAR.on}FASE.flat().forEach(o=>o.visible=false);if(!GAR.on)FASE[f].forEach(o=>o.visible=true);for(const k in now)now[k].copy(CL[f][k]);U.uMol.value=[.55,.42,.72][f];U.uAl.value=[1,.55,.15][f];env()}
function reset(f){limpa();Object.assign(G,{f,pts:0,k:0,hp:100,tu:0,turbo:0,combo:0,ct:0,mc:0,pal:0,dist:0,zt:.6,ot:7,it:12,pt:1.2,chefe:null,fim:0,dica:0,perdas:0});P.x=P.tx=P.yaw=P.roll=P.pit=P.inv=P.y=P.vy=0;scroll=0;vel=10;U.uGo.value=0;curvA=curvB=0;for(let i=0;i<7;i++)nasce(-34-i*11);for(const k in ui)delete ui[k]}
const FAIXA=[-3.900,-1.95,0,1.95,3.9];
/* zumbis comuns: os quatro de antes, o Zombie01 (6) e o Zombie02 (8); 7 e 9 são as versões leves deles */const comum=()=>{const q=random();return q<.24?6:q<.48?8:floor(random()*4)};
function nasce(z,t,x){const f=G.f,q=random();if(t===undefined)t=q<.07+f*.03?4:q<.12+f*.06&&(G.k>8||f)?5:comum();x=x??pick(FAIXA)+rnd(-.5,.5);const corre=(t<4||t>5)&&random()<.12+f*.13;const e={t,x:clamp(x,-4.8,4.8),z,ph:rnd(0,6),ga:corre?rnd(9,12):rnd(3.4,5.4),run:corre?1:0,hp:t==5?2:1,h:0,s:t==5?1.42:t==4?1.08:rnd(.94,1.08),y:0,ry:rnd(-.3,.3),rx:0,rz:0,vx:0,vy:0,vz:0,vv:corre?rnd(3,5):t==5?1.4:rnd(.4,1.2),fl:0};if(Z.length<90)Z.push(e);return e}
function horda(){const n=4+G.f,c=pick(FAIXA)*.6;for(let i=0;i<n;i++)nasce(-112-(i%3)*2.4-rnd(0,1.5),comum(),c+((i%3)-1)*1.25+rnd(-.3,.3))}
function obst(z,k){const o=OBS.find(o=>!o.on&&(k===undefined||o.k==k))||OBS.find(o=>!o.on);if(!o)return;o.on=1;o.x=pick([-3.4,-1.3,1.3,3.4]);if(random()<.45)o.x=clamp(P.x+rnd(-.6,.6),-3.6,3.6);o.z=z;o.v=0;o.y=0;o.vy=0;o.rx=o.rz=0;o.w=0;o.ry=o.k==2?rnd(-.12,.12):rnd(-.55,.55)+(random()<.4?PI:0);o.fogo=o.k!=2&&(G.f==2?random()<.75:random()<.25);o.m.visible=true;for(const q of ITEM)if(q.on&&abs(q.z-z)<7&&abs(q.x-o.x)<2.3)q.x=o.x>0?o.x-2.7:o.x+2.7;for(const e of Z)if(!e.h&&abs(e.z-z)<4&&abs(e.x-o.x)<2)e.x+=e.x>o.x?2.2:-2.2;return o}
function item(k,z,x){const o=ITEM.find(o=>!o.on&&o.k==k);if(!o)return;o.on=1;o.x=x??pick(FAIXA);o.z=z;for(const b of OBS)if(b.on&&abs(b.z-z)<7&&abs(b.x-o.x)<2.3)o.x=b.x>0?b.x-2.7:b.x+2.7;o.m.visible=true}
/* fila de pedais pela estrada: reta, diagonal ou em curva */
function fila(){const n=random()<.2?2:1,a=pick([-3.4,-1.7,0,1.7,3.4]),t=floor(random()*3),d=a>0?-1:1;for(let i=0;i<n;i++)item(0,-116-i*8,clamp(a+(t==1?d*i*1.1:t==2?sin(i*1.4)*1.3*d:0),-4,4))}

/* ---------- Regras de batida ---------- */
const mult=()=>min(8,1+floor(G.combo/3));
let gT;function grito(t){const g=$('grito');$('cartao').classList.remove('on');g.textContent=TX(t);g.style.fontSize='';/* frase comprida encolhe para caber */{const r=document.createRange();r.selectNodeContents(g);const w=r.getBoundingClientRect().width,m=innerWidth*(innerWidth>innerHeight?.5:.92);if(w>m)g.style.fontSize=parseFloat(getComputedStyle(g).fontSize)*m/w+'px'}g.classList.remove('on');void g.offsetWidth;g.classList.add('on')}
function morre(e,forte=1,porEx){if(e.h)return;e.h=.001;const c=e.t==4?K.vd:K.sg;G.k++;G.combo++;G.mc=max(G.mc,G.combo);G.ct=1.9;const p=[100,100,120,100,200,400,120,0,120][e.t]*mult();G.pts+=p;U.uGo.value=min(.8,U.uGo.value+(porEx?0:.02));
 const la=e.x>=P.x?1:-1;e.vx=porEx?rnd(-7,7):la*rnd(1.5,5)+(e.x-P.x)*3;e.vy=rnd(3.5,7)*(porEx?1.3:1)*(forte>1?1.2:1);e.vz=porEx?rnd(-6,3):-rnd(3,9)-(forte>1?7:0);e.wx=rnd(-10,10);e.wz=rnd(-9,9);
 sangue(e.x,e.z,(e.t==5?3:1)*(forte>1?1.7:1),1.1*e.s,c);pedacos(GB,e.x,1.1,e.z,forte>1?6:3,forte>1?1.15:.8);numero(e.x,e.z,p,mult()>3?K.ye:K.wh,e.t==5?.42:.27,2.2*e.s);sfx(forte>1?'esmaga':'splat',e.x/6);sfx('osso',e.x/6);if(random()<.3)sfx('zmor',e.x/6,e.t==5?.75:1,.7);trem=max(trem,forte>1?.34:.2);
 if([5,10,15,20,30,45].includes(G.combo)){grito(['Combo!','Massacre!','Moedor!','Mosh pit!','Imparável!','Apocalipse!'][[5,10,15,20,30,45].indexOf(G.combo)]);sfx('combo',0,1+G.combo*.012)}
 if(e.t==4)tarde(.06,()=>{explode(e.x,e.z,1.5);sfx('boom',e.x/6);trem=.7;for(const q of Z)if(!q.h&&hypot(q.x-e.x,(q.z-e.z)*.7)<5)morre(q,1,1);for(const o of OBS)if(o.on&&!o.v&&hypot(o.x-e.x,o.z-e.z)<4.5)voa(o,.8);if(!porEx&&!G.turbo)dano(7,1)})}
function voa(o,f=1){o.v=1;o.vx=(o.x>=P.x?1:-1)*rnd(4,8)*f;o.vy=rnd(3,5.5)*f;o.vz=-rnd(4,9)*f;o.wx=rnd(-3,3);o.wy=rnd(-5,5);o.wz=-Math.sign(o.vx)*rnd(2,4)}
function dano(d,leve){if(P.inv>0&&!leve||G.fim)return;d*=1-.11*up.bli;G.hp=max(0,G.hp-d);G.perdas+=d;dorK=1;if(!leve){P.inv=1.1;G.combo=0;G.ct=0;trem=1;vel*=.55;P.vy=1.4}if(G.hp<=0)perde()}
const tanque=()=>100+up.tur*22;
function perde(){G.fim=1;for(let i=PT.length;i--;)if(PT[i].num)PT.splice(i,1);explode(P.x,-1.6,1.25,1.2);tarde(.35,()=>explode(P.x+.6,-.6,.9,1.6));sfx('boom');sfx('crash');lento=1.2;pedacos(DB,P.x,1.3,-1,24,1.1);P.vy=5;P.gira=rnd(1.5,2.5)*(random()<.5?-1:1);tarde(2.4,()=>final_(false))}
function ganha(){if(G.fim)return;G.fim=2;lento=1;P.inv=9;grito('Limpou a área!');sfx('buzina');for(const e of Z)if(!e.h&&e.z>-60)tarde(rnd(0,.9),()=>{morre(e,1,1)});tarde(3,()=>final_(true))}

/* ---------- Chefe: o Coveiro ---------- */
/* cada fase da van tem o seu chefe: nome, vida, o que ele joga e o aviso */
const CHV=[['O Coveiro',2,'das lápides'],['O Fazendeiro',2,'dos fardos'],['O Demolidor',4,'dos tambores']],PJG=[null,null,null];
const fardoV=()=>{const P=[[lathe([[0,-.5],[.52,-.5],[.57,-.45],[.57,.45],[.52,.5],[0,.5]],24),CM.palha,[0,.57,0],[0,0,PI/2]]];for(const x of[-.24,.24])P.push([new THREE.TorusGeometry(.578,.016,5,26),CM.madE,[x,.57,0],[0,PI/2,0]]);return junta(P)};
function chefe(){const[nm,vd,oq]=CHV[G.f];IDI.poe($('chefe').children[0],nm);PJG[0]??=PJ[0].m.geometry;const pg=PJG[G.f]??=G.f==1?fardoV():tambor();for(const j of PJ)j.m.geometry=pg;const e=nasce(-120,5,0);e.s=3.5;e.boss=1;e.hp=99;e.ga=2.6;e.vv=0;G.chefe={e,hp:vd,mx:vd,t:0,st:'vem',n:0};for(const q of Z)if(!q.boss&&!q.h&&q.z<-20)q.fora=1;for(const o of OBS)if(o.z<-50){o.on=0;o.m.visible=false}cartao(nm,`Desvie ${oq}. Quando ele cansar, boost nele!`);sfx('rugido');if(!G.f){clar=.4;sfx('raio')}trem=.8;item(1,-60)}
function lanca(){const c=G.chefe,j=PJ.find(p=>!p.on);if(!j)return;j.on=1;j.t=0;j.d=1.35;j.x0=c.e.x+1.4;j.y0=6;j.z0=c.e.z;j.x1=clamp(P.tx+rnd(-.4,.4),-4.4,4.4);j.m.visible=true;j.m.scale.setScalar(1.7);sfx('passa',0,.65)}
function passoChefe(dt){const c=G.chefe,e=c.e;c.t+=dt;e.x=lerp(e.x,c.st=='cansa'?e.x:clamp(sin(T*.6)*3+P.x*.3,-3.6,3.6),min(1,dt*1.5));
 if(c.st=='vem'){e.z=lerp(e.z,-31,min(1,dt*1.3));if(c.t>3){c.st='joga';c.t=0;c.n=0}}
 else if(c.st=='joga'){e.z=lerp(e.z,-31,min(1,dt*2));e.gol=max(0,(e.gol||0)-dt*2);const iv=c.fu?.8:c.mx>2&&c.hp<3?1:1.3;if(c.t>iv){c.t=0;c.n++;e.gol=1;lanca();if(c.fu||c.mx>2&&c.hp<=2)tarde(.4,()=>G.chefe&&lanca())}if(c.n>=(c.fu?7:5)&&c.t>iv*.9){c.st='cansa';c.t=0;G.tu=max(G.tu,75);grito('Boost nele!');sfx('rugido',0,.8)}}
 else if(c.st=='cansa'){const al=G.turbo?-2.5:-15;e.z+=clamp(al-e.z,-20,G.turbo?15:22)*dt*(G.turbo?1.6:1.4);if(e.z>-5.2&&abs(e.x-P.x)<2.7&&G.turbo){c.hp--;c.st='voa';c.t=0;e.fl=1;trem=1.1;lento=.45;explode(e.x,e.z,1.3,2.5);sangue(e.x,e.z,4,3);pedacos(GB,e.x,3,e.z,20,1.3);sfx('boom');sfx('rugido',0,1.15);G.pts+=3000*mult();numero(e.x,e.z,3000*mult(),K.ye,.6,5);if(c.hp<=0){G.chefe=null;e.boss=0;e.t=5;morre(e,2);e.vy=11;e.vz=-20;G.pts+=20000;tarde(.3,()=>explode(e.x,e.z,3,2));ganha()}}else if(c.t>5.5){c.st='joga';c.t=0;c.n=0}}
 else if(c.st=='voa'){e.z=lerp(e.z,-34,min(1,dt*4));e.fl=max(0,e.fl-dt);if(c.t>1.4){c.st='joga';c.t=0;c.n=0;horda();if(c.hp==1&&!c.fu){c.fu=1;grito('Fúria!');sfx('rugido',0,.72);trem=1}}}}

/* ---------- Simulação ---------- */
const TOQ={turbo:0},keys={};
function update(dt){
 if(PE.on)return PE.update(dt);
 T+=dt;const joga=modo=='jogo',an=modo!='garagem';
 for(let i=TARDE.length;i--;){const l=TARDE[i];if((l.t-=dt)<=0){TARDE.splice(i,1);l.f();if(modo!='jogo'&&joga)return}}
 const quer_=joga&&!G.fim?(TOQ.turbo||keys.ArrowUp||keys.KeyW||keys.Space):0,fr=joga&&!G.fim&&(keys.ArrowDown||keys.KeyS);
 if(joga){const era=G.turbo;G.turbo=quer_&&!fr&&(era?G.tu>0:G.tu>12)?1:0;if(G.turbo){G.tu=max(0,G.tu-dt*24);if(!era){sfx('turbo');trem=max(trem,.25)}}}else G.turbo=0;
 const alvo=G.fim==1?0:modo=='titulo'?13:!an?0:fr?9:(20+up.mot*1.3+G.f*1.2)+(G.turbo?15+up.mot*1.2:0);vel=lerp(vel,alvo,1-Math.exp(-dt*(fr?2.6:G.turbo?2:1.3)));const ds=vel*dt;if(an){scroll+=ds}
 turK=lerp(turK,G.turbo?1:0,min(1,dt*4));
 for(const k in now)now[k].lerp(CL[clima][k],min(1,dt));
 S.fog.color.copy(now.fog);lua.color.copy(now.sun);hemi.color.copy(now.hs);hemi.groundColor.copy(now.hg);U.uRim.value.copy(now.hor);
 /* curvas da estrada */
 if(an){curvT=scroll*.0052;curvA=lerp(curvA,(sin(curvT)*.7+sin(curvT*2.3+1)*.5)*.00125*(modo=='titulo'?.5:1),min(1,dt*.8));curvB=lerp(curvB,sin(curvT*1.31+2)*.00042,min(1,dt*.8));U.uB.value.set(curvA,curvB)}
 /* direção */
 if(joga&&!G.fim){const kx=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0);if(kx)P.tx+=kx*(8.5+up.dir)*dt;P.tx=clamp(P.tx-curvA*900*dt*vel/20,-4.55,4.55);const o=P.x,mx=(8+up.dir*1.6)*dt;P.x+=clamp((P.tx-P.x)*min(1,dt*(9+up.dir)),-mx,mx);const vx=(P.x-o)/dt;P.yaw=lerp(P.yaw,clamp(-vx*.035,-.32,.32),min(1,dt*9));P.roll=lerp(P.roll,clamp(vx*.011,-.09,.09)+curvA*22,min(1,dt*6));
  if(abs(P.x)>4.35&&random()<dt*30){pt({x:P.x+Math.sign(P.x)*.9,y:.1,z:2,vx:rnd(-1,1),vy:rnd(1,3),s:.3,g:1.6,l:.6,f:6,c:K.pó,a:.4,r:rnd(0,6)});trem=max(trem,.1)}}
 else if(modo=='titulo'){P.x=sin(T*.35)*1.2;P.yaw=-cos(T*.35)*.03;P.roll=0}
 P.pit=lerp(P.pit,(alvo-vel)*.0035,min(1,dt*5));P.vy-=20*dt;P.y+=P.vy*dt;if(P.y<0){P.y=0;P.vy=G.fim==1&&P.vy<-3?-P.vy*.35:0}P.inv=max(0,P.inv-dt);if(G.fim==1&&P.gira){P.yaw+=P.gira*dt*2.4;P.gira*=1-dt*.9}
 for(const p of LP){if(p.t>0){p.t-=dt;p.intensity=p.i*max(0,p.t/p.l)}else if(p!==LP[0])p.intensity=0}
 trem=max(0,trem-dt*1.9);clar=max(0,clar-dt*2);
 /* manchas, pedaços e partículas correm com a pista */
 for(let i=MA.length;i--;){MA[i].z+=ds;if(MA[i].z>14)MA.splice(i,1)}
 for(const L of[GB,DB])for(let i=L.length;i--;){const d=L[i];d.vy-=20*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt+ds;d.r+=d.w*dt;if(d.y<.08){d.y=.08;if(d.vy<-3){d.vy*=-.35;d.vz*=.6;d.vx*=.6;d.w*=.5;if(L==GB&&d.b++<1)mancha(d.x,d.z,rnd(.15,.35),K.sge,58)}else{d.vy=d.vz=d.vx=d.w=0}}if(d.z>13)L.splice(i,1)}
 for(let i=PT.length;i--;){const p=PT[i];p.t+=dt;if(p.t>p.l||p.z>13){PT[i]=PT[PT.length-1];PT.pop();continue}p.vy-=p.gr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt+(p.road?ds*.85:0);if(p.y<.04&&p.gr){p.y=.04;p.vy=p.vx=0}p.s=max(0,p.s+p.g*dt);p.r+=p.vr*dt}
 for(const r of V.rodas)r.r.rotation.x-=ds/.365*r.s;
 if(!joga)return zumbis(dt,ds,0);
 G.dist+=ds;G.ct-=dt;if(G.ct<0)G.combo=0;
 /* nascimentos */
 if(!G.fim){G.zt-=ds/20;if(!G.chefe){if(G.zt<0){nasce(-118);if(random()<.4+G.f*.12)nasce(-122);if(random()<.11+G.f*.03)horda();G.zt=rnd(.55,1.05)-G.f*.09}
   G.ot-=ds/20;if(G.ot<0){obst(-125);if(G.f&&random()<.3)obst(-150);G.ot=rnd(3.2,5.6)-G.f*.7}}
  else if(G.zt<0){nasce(-100,comum());G.zt=2.2}
  G.it-=dt;if(G.it<0){if(G.hp<65)item(1,-115);G.it=rnd(9,14)}G.pt-=ds/20;if(G.pt<0){fila();G.pt=rnd(3.5,7.5)}
  if(G.k>=META[G.f]){if(!G.chefe)chefe()}
  if(G.chefe)passoChefe(dt)}
 zumbis(dt,ds,1);
 /* obstáculos */
 for(const o of OBS)if(o.on){o.z+=ds;if(o.v){o.vy-=16*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;o.rx+=o.wx*dt;o.ry+=o.wy*dt;o.rz+=o.wz*dt;if(o.y<0){o.y=0;o.vy=abs(o.vy)>3?-o.vy*.3:0;o.wx*=.4;o.wz*=.4;o.vx*=.7;faiscas(o.x,.2,o.z,6)}}
  else{const dx=abs(o.x-P.x),w=o.k==2?2.05:1.83,lz=o.k==2?2.9:4.45;if(o.z>-lz&&o.z<lz-.3&&dx<w&&G.fim!=1){const q=o.k==2;if(q&&(G.turbo||up.cho>=2)){dano(4,1);G.pts+=150;sfx('osso');grito('Passou por cima!')}else{dano((q?17:27)*(G.f?1:.75));sfx('crash',o.x/6)}voa(o,G.turbo?1.3:.8);faiscas((o.x+P.x)/2,.9,-2.6,26);pedacos(DB,(o.x+P.x)/2,1,-2.6,q?8:14,1);if(o.fogo||G.turbo&&!q){explode(o.x,o.z,1.6);sfx('boom')}luz(P.x,1.4,-3.5,2.4,0xffc070,.2)}
   else if(!o.ras&&o.z>1&&dx<w+.75){o.ras=1;G.pts+=250*mult();numero(o.x*.5+P.x*.5,-1,250*mult(),K.cy,.27);sfx('passa',(o.x-P.x)/3)}}
  if(o.fogo&&random()<dt*22)pt({x:o.x+rnd(-.5,.5),y:1.1+rnd(0,.4),z:o.z+rnd(-1.4,.2),vy:rnd(1.4,3),s:rnd(.4,.7),g:.5,l:rnd(.5,.9),f:40,anim:16,c:K.hx,r:rnd(0,6),road:1.18});if(o.fogo&&random()<dt*5)pt({x:o.x,y:2,z:o.z-.7,vy:rnd(1.5,2.6),s:.7,g:1.3,l:1.8,f:6,c:K.sm,a:.35,r:rnd(0,6)});
  if(o.z>13){o.on=0;o.ras=0;o.m.visible=false}}
 /* itens */
 for(const o of ITEM)if(o.on){o.z+=ds;const dx=P.x-o.x,al=1.45+up.ima*.75;if(up.ima&&o.z>-16-up.ima*2&&o.z<2&&abs(dx)<2.2+up.ima)o.x+=clamp(dx,-1,1)*dt*(3+up.ima*1.4);if(o.z>-2.9&&o.z<2.4&&abs(o.x-P.x)<max(1.45,al*.8)){o.on=0;o.m.visible=false;pt({x:o.x,y:1,z:o.z,s:.5,g:9,l:.4,f:4,c:K.ye,add:1,road:0});if(o.k==0){G.pal++;G.pts+=300*mult();const pri=G.pal==1;/* a carga entra quando o pedal chega no botão */vooPedal(o.x,1,o.z,$('bTurbo'),42,'#ffb03a',()=>{const ch=G.tu>=tanque()-1;G.tu=min(tanque(),G.tu+16);$('bTurbo').classList.remove('cheg');$('bTurbo').offsetWidth;$('bTurbo').classList.add('cheg');if(!ch&&G.tu>=tanque()-1){grito('Boost cheio!');sfx('item',0,1.2)}else if(pri)grito('Pedal! +Boost')});numero(o.x,-2,300*mult(),K.ye,.32);sfx('palheta',o.x/6)}else{G.hp=min(100,G.hp+32);sfx('item');grito('Van consertada!')}}else if(o.z>12){o.on=0;o.m.visible=false}}
 /* lápides do chefe */
 for(const j of PJ)if(j.on){j.t+=dt;const k=j.t/j.d;if(k>=1){j.on=0;j.m.visible=false;pedacos(DB,j.x1,.4,-1,7,.8);for(let i=0;i<6;i++)pt({x:j.x1+rnd(-1,1),y:.3,z:-1,vy:rnd(.5,3),vx:rnd(-3,3),s:.5,g:2,l:.6,f:6,c:K.pó,a:.55,r:rnd(0,6)});trem=max(trem,.35);sfx('osso',j.x1/6,.6);if(abs(j.x1-P.x)<1.55){dano([9,13,18][G.f]);sfx('crash')}}else{j.x=lerp(j.x0,j.x1,k);j.y=lerp(j.y0,.6,k)+sin(k*PI)*4.5;j.z=lerp(j.z0,-1,k)}}
 /* fumaça de avaria e chama do escape */
 if(G.hp<45&&random()<dt*(26-G.hp*.4)){const fg=G.hp<22&&random()<.4;pt({x:P.x+rnd(-.5,.5),y:1.3,z:-2,vy:1.6,vz:4,s:.28,g:1.5,l:.9,f:fg?40:6,anim:fg?16:0,c:fg?K.hx:K.sm,a:.5,r:rnd(0,6),road:.4})}
 if(vel>12&&random()<dt*30)pt({x:P.x+pick([-.88,.88]),y:.1,z:rnd(1.6,2.4),vx:rnd(-.6,.6),vy:rnd(.6,1.8),s:.12,g:1.1,l:.45,f:6,c:now.fog,a:.35,r:rnd(0,6),road:.6});
}
/* abertura: a van passa por zumbis dos dois lados; de vez em quando um corre atrás, cansa e fica para trás. Nunca há zumbi na frente dela */
const AB={z:0,t:3,quem:null};
function passo(e,ga){e.ph+=(e.ga-ga)*T;e.ga=ga}
function beira(z){const t=random()<.12?5:random()<.12?4:comum(),d=random()<.68?-1:1,e=nasce(z,t,0);e.run=0;e.ga=t==5?2.6:rnd(3.2,5);e.lado=d;e.x=d*(d<0?2.9+random()*random()*3:rnd(6.4,8.2));e.vv=0;e.an=rnd(.3,1);e.cs=0;e.ry=rnd(-.4,.4);return e}
function passagem(dt,ds){
 if(!Z.length||Z[0].lado===undefined){Z.length=0;AB.quem=null;AB.t=2.5;AB.z=40}
 AB.z+=ds;while(AB.z>0){beira(-16-(AB.z>30?AB.z-56:0)+rnd(-.8,.8));if(random()<.3)beira(-17.5-(AB.z>30?AB.z-56:0));AB.z-=rnd(2.6,4.8)}
 /* escolhe quem vai correr atrás: um por vez, com intervalo */
 AB.t-=dt;if(!AB.quem&&AB.t<0){const e=Z.find(e=>e.lado<0&&e.t!=5&&e.z>-1.5&&e.z<1.5&&!e.cs);if(e){AB.quem=e;e.cs=1;e.tc=0;e.fo=rnd(2.4,3.6);e.al=random()<.7?rnd(.7,1.9):-3.3;passo(e,rnd(10.5,12))}}
 for(let i=Z.length;i--;){const e=Z[i];let v=0,dx=P.x-e.x,mira=atan2(dx,-e.z);
  if(e.cs==1){e.tc+=dt;v=vel*(e.tc<e.fo?min(1.02,.45+e.tc*.75):max(.3,1.02-(e.tc-e.fo)*.4));e.run=min(1,e.run+dt*3);if(e.z>4)e.x+=clamp(P.x+e.al-e.x,-1,1)*dt*3;mira=PI+clamp((e.x-P.x)*.12,-.4,.4);if(e.tc>e.fo+1.6){e.cs=2;AB.quem=null;AB.t=rnd(5,10);passo(e,rnd(3.4,4.6))}}
  else{if(e.cs)e.run=max(0,e.run-dt*1.5);const q=e.z>4?1.3:.45;e.x+=clamp(dx,-1,1)*dt*q*e.an}
  e.z+=ds-v*dt;let g=mira-e.ry;g=atan2(sin(g),cos(g));e.ry+=g*min(1,dt*(e.cs==1?6:2.4));
  /* faixa da van sempre livre: na frente, dos lados e logo atrás */
  const m=e.t==5?2:1.7;if(e.z<3.8)e.x=e.lado<0?min(e.x,-m-1.2,P.x-m):max(e.x,m+1.2,P.x+m);
  if(e.lado>0&&e.z<-1)e.x=max(e.x,cam.position.x+1.6);
  e.fl=0;if(e.z>38){if(AB.quem==e)AB.quem=null;Z.splice(i,1)}}}
function zumbis(dt,ds,joga){if(!joga&&modo=='titulo')return passagem(dt,ds);if(joga&&!G.fim)gemidos(dt,Z.filter(e=>!e.h&&e.z<2&&e.z>-34),P.x,0,34);
 for(let i=Z.length;i--;){const e=Z[i];
  if(e.h){e.h+=dt;e.vy-=15*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.z+=e.vz*dt+ds;e.rx+=e.wx*dt;e.rz+=e.wz*dt;if(e.y<-.6*0&&e.vy<0){e.y=0;e.vy=-e.vy*.25;e.vx*=.6;e.vz*=.4;e.wx*=.35;e.wz*=.35;if(e.h>.25&&!e.mo){e.mo=1;mancha(e.x,e.z,.9*e.s,K.sge,57)}}if(e.z>13||e.h>4)Z.splice(i,1);continue}
  if(!e.boss){e.z+=ds+e.vv*dt;const dx=P.x-e.x;if(e.run&&e.z>-45)e.x+=clamp(dx,-1,1)*dt*1.500;else e.x+=sin(T*.9+e.ph)*dt*.25;if(e.fora)e.x+=Math.sign(e.x||1)*dt*3;e.ry=lerp(e.ry,atan2(dx,max(2,-e.z)),dt*2);e.x=clamp(e.x,-7,7)}else e.ry=atan2(P.x-e.x,30);e.fl=max(0,e.fl-dt*1.500);
  if(joga&&!e.boss&&G.fim!=1){const w=1.24+(e.t==5?.42:0)+up.cho*.05;if(e.z>-3.05-(up.cho>2?.35:0)&&e.z<2.5&&abs(e.x-P.x)<w){if(e.t==5&&!G.turbo&&up.cho<4&&e.hp>1&&G.fim!=2){e.hp=1;e.fl=1;dano(16);sfx('crash');e.z-=5;e.x+=Math.sign(e.x-P.x||1)*1.4;sangue(e.x,-3,1);if(!G.db){G.db=1;grito('Bruto: use o boost!')}}else{vel*=e.t==5?.88:.975;P.vy=max(P.vy,e.z>-1?1.1:.5);morre(e,G.turbo?2:1)}}}
  if(e.z>12)Z.splice(i,1)}}

/* ---------- Garagem ---------- */
const HY=200,PRH=.15,GAR=(()=>{const g=new THREE.Group(),P=[],CG=curvar(new THREE.MeshStandardMaterial({vertexColors:true,envMapIntensity:.5}),{...CEN,rola:0,col:CEN.col.replace('diffuseColor.rgb*=mix(.55,1.,smoothstep(-.1,.9,vO.y));','').replace('mus*.6','mus*0.')},'gar'),tj={c:'#6a3a34',r:.95},te={c:'#3a2622',r:.95},cz={c:'#4c4854',r:.9},A=(...a)=>P.push(a);
 A(rbox(16,.3,26,.02),cz,[0,-.155,5]);for(let i=0;i<5;i++)A(rbox(.02,.004,26,.001,1),VM.fosco,[-6.4+i*3.2,-.002,5]);
 for(let j=0;j<16;j++)for(let i=0;i<17;i++)A(rbox(.88,.27,.2,.025,1),hs(i,j)>.72?te:tj,[-7.6+i*.94+(j%2)*.47,.16+j*.31,-6.6+hs(i,j+3)*.03]);A(rbox(16,5.2,.1,.01),te,[0,2.5,-6.72]);
 for(const s of[-1,1])for(let j=0;j<10;j++)A(rbox(.12,.47,14,.02,1),cz,[s*7.8,.25+j*.49,0]);
 /* portão de enrolar */for(let j=0;j<11;j++)A(rbox(4,.27,.1,.03),VM.friso,[4.7,.15+j*.28,-6.38]);A(rbox(.2,3.4,.3,.03),VM.fosco,[2.6,1.7,-6.4]);A(rbox(4.4,.4,.5,.05),VM.fosco,[4.7,3.4,-6.35]);
 /* pneus, tambores, carrinho de ferramentas */for(let k=0;k<4;k++)A(lathe([[.2,-.13],[.3,-.14],[.37,-.1],[.37,.1],[.3,.14],[.2,.13]],28),VM.borr,[-6.3+hs(k,1)*.1,.14+k*.27,-4.7]);for(let k=0;k<2;k++)A(lathe([[.2,-.13],[.3,-.14],[.37,-.1],[.37,.1],[.3,.14],[.2,.13]],28),VM.borr,[-5.4,.14+k*.27,-5.200]);
 for(const[x,z]of[[-7,-2.600],[-6.9,-1.8]])A(lathe([[0,0],[.29,0],[.3,.02],[.29,.3],[.305,.32],[.29,.34],[.29,.6],[.305,.62],[.29,.64],[.29,.88],[.3,.9],[0,.9]],24),VM.verm,[x,0,z]);
 A(rbox(1.2,1,.55,.04),VM.verm,[-3.600,.65,-6]);for(let j=0;j<4;j++)A(rbox(1.08,.18,.03,.01),VM.vermE,[-3.6,.3+j*.22,-5.71]),A(rbox(.5,.025,.03,.008),VM.cromo,[-3.6,.33+j*.22,-5.68]);
 /* amplificadores: a van é de banda */for(const[x,y]of[[-1.500,0],[-1.5,1.05],[-.35,0],[-.35,1.05]]){A(rbox(1.08,1,.5,.03),VM.fosco,[x,y+.52,-6.05]);A(rbox(.96,.74,.03,.01),{c:'#2a2730',r:.95},[x,y+.44,-5.79]);for(const q of[-.24,.24])for(const w of[.27,.62])A(lathe([[.0,-.03],[.05,-.03],[.15,.0],[.165,.012]],20),VM.plast,[x+q,y+w,-5.78],[PI/2,0,0]);A(rbox(.96,.1,.03,.01),VM.friso,[x,y+.9,-5.79]);for(let i=0;i<6;i++)A(new THREE.CylinderGeometry(.018,.018,.03,10),VM.placa,[x-.36+i*.11,y+.9,-5.76],[PI/2,0,0]);A(new THREE.SphereGeometry(.012,8,6),{c:'#ff2a1a',g:3},[x+.4,y+.9,-5.76])}
 /* painel de ferramentas */A(rbox(2.3,1.3,.05,.01),CM.mad,[-5.2,2.500,-6.45]);for(let i=0;i<9;i++)A(rbox(.04,.35+hs(i,1)*.4,.03,.01,1),VM.aco,[-6.15+i*.24,2.500,-6.4],[0,0,hs(i,5)*.2-.1]),A(new THREE.TorusGeometry(.05,.014,6,12),VM.aco,[-6.15+i*.24,2.74+hs(i,1)*.2,-6.4]);
 /* luminárias */for(const[x,z]of[[-2.4,0],[2.4,0],[0,-4.200]]){A(rbox(.28,.09,2.500,.02),VM.fosco,[x,4.75,z]);for(const q of[-.07,.07])A(new THREE.CylinderGeometry(.03,.03,2.3,10),{c:'#fff0d8',g:2.2},[x+q,4.68,z],[PI/2,0,0]);for(const q of[-1,1])A(new THREE.CylinderGeometry(.006,.006,.9,4),VM.aco,[x,5.2,z+q])}
 for(let i=0;i<4;i++)A(pipe([[-4.500+i*.05,5.2,-3.4],[-4.5,3.6,-3.4]],.012,5),VM.aco);A(new THREE.TorusGeometry(.12,.03,8,18,4.6),VM.aco,[-4.5,3.45,-3.4]);
 /* base giratória de aço: o anel fica parado no piso, o prato gira com a van */const am={c:'#c9971c',r:.7},ani={c:'#565b65',m:.7,r:.6},pra={c:'#4a4e57',m:.7,r:.62},gro={c:'#d5dae2',m:.75,r:.28},esc={c:'#1b1b20',m:.6,r:.6},GP=[],B=(...a)=>GP.push(a);
 for(let i=0;i<36;i++){const a=i/36*TAU;A(rbox(.34,.004,.11,.001,1),am,[sin(a)*3.42,.001,cos(a)*3.42],[0,a,0])}
 A(lathe([[2.80,.0],[2.80,.125],[2.83,.14],[3.02,.14],[3.06,.125],[3.16,.02],[3.16,0]].reverse(),96),ani);for(let i=0;i<24;i++){const a=(i+.5)/24*TAU;A(new THREE.CylinderGeometry(.03,.034,.022,6),VM.cromo,[sin(a)*2.93,.15,cos(a)*2.93])}
 B(lathe([[0,PRH],[2.6,PRH],[2.61,PRH+.012],[2.72,PRH+.012],[2.75,PRH-.01],[2.75,.02]].reverse(),96),pra);B(lathe([[2.6,PRH+.0125],[2.72,PRH+.0125]].reverse(),96),gro);B(lathe([[2.5,PRH+.001],[2.5,PRH+.006],[2.58,PRH+.006],[2.58,PRH+.001]].reverse(),96),{c:'#b3160f',m:.3,r:.45});
 for(let i=0;i<8;i++){const a=i/8*TAU;B(rbox(.018,.004,2.1,.001,1),esc,[sin(a)*1.44,PRH+.001,cos(a)*1.44],[0,a,0])}B(lathe([[0,PRH+.012],[.34,PRH+.012],[.36,PRH]].reverse(),40),gro);
 for(let i=0;i<32;i++){const a=(i+.5)/32*TAU;B(new THREE.CylinderGeometry(.02,.024,.014,6),VM.cromo,[sin(a)*2.665,PRH+.017,cos(a)*2.665])}
 /* chapa xadrez: losangos em relevo, alternando a direção */{const l=new THREE.OctahedronGeometry(1);for(let j=-14;j<=14;j++)for(let i=-14;i<=14;i++){const x=i*.17,z=j*.17,r=hypot(x,z),q=((atan2(x,z)+TAU)%(TAU/8))*r;if(r<.42||r>2.42||q<.07||TAU/8*r-q<.07)continue;B(l,gro,[x,PRH,z],[0,(i+j)%2?PI/4:-PI/4,0],[.062,.011,.02])}}

 const m=malha(junta(P),CG);m.castShadow=false;g.add(m);const neon=new THREE.Mesh(new THREE.PlaneGeometry(3.7,2.1),new THREE.MeshBasicMaterial({map:LOGO,transparent:true,fog:false}));neon.position.set(-.95,3.45,-6.38);g.add(neon);const halo=new THREE.Mesh(new THREE.PlaneGeometry(6.4,4.200),new THREE.MeshBasicMaterial({map:tex(128,128,c=>{const q=c.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,60,30,.8)');q.addColorStop(1,'rgba(255,40,20,0)');c.fillStyle=q;c.fillRect(0,0,128,128)}),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));halo.position.set(-.95,3.4,-6.42);g.add(halo);
 const CB_=curvar(new THREE.MeshStandardMaterial({vertexColors:true,envMapIntensity:1.1}),{...CEN,rola:0,col:CEN.col.replace('diffuseColor.rgb*=mix(.55,1.,smoothstep(-.1,.9,vO.y));','').replace('mus*.6','mus*0.')},'gar'),base=malha(junta(GP),CB_);base.castShadow=false;g.add(base);g.position.y=HY;g.visible=false;S.add(g);return{g,on:false,halo,base,neon,topo:78}})();
let hy=2.5,hSpin=0,hDrag=null;
function cenario(on){PE.sai();GAR.on=on;GAR.g.visible=on;chao.visible=!on;sky.visible=!on;FASE.flat().forEach(o=>o.visible=false);if(!on)FASE[clima].forEach(o=>o.visible=true);HOR.forEach((h,i)=>h.visible=!on&&i==clima);for(const f of feixes)f.visible=!on;S.fog.density=on?.004:[.0135,.0125,.012][clima];kits();
 const q=lua.shadow.camera;q.left=-(on?5:20);q.right=on?5:20;q.top=on?5:26;q.bottom=-(on?5:22);q.updateProjectionMatrix();if(on){lua.position.set(3,HY+13,5);lua.target.position.set(0,HY,0)}else{lua.position.set(-14,20,-16);lua.target.position.set(0,0,-10)}tela()}
const kits=()=>{kit1.visible=up.cho>=1&&up.cho<3;kit2.visible=up.cho>=3};
/* ---------- Câmera ---------- */
function tamanho(){const w=innerWidth||360,h=innerHeight||640;R.setPixelRatio(pr);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
let livreG=[1,1],gD=0;
function tela(){const w=innerWidth,h=innerHeight;if(modo=='garagem'){GAR.topo=$('gVolta').getBoundingClientRect().bottom+2;const b=$('pn').getBoundingClientRect(),L=w>h&&w>=700;livreG=L?[1-b.width/w,1-50/h]:[1,1-(b.height+56)/h];L?cam.setViewOffset(w,h,b.width/2,-14,w,h):cam.setViewOffset(w,h,0,b.height/2-28,w,h)}else cam.clearViewOffset()}
addEventListener('resize',()=>{tamanho();alvos();tela();if(modo=='garagem')vaiAba(aba,false)});
/* abertura: mede a van na tela e gira a câmera até ela ficar no meio */
let tK=1.35;
function centraVan(dt){const L=innerWidth>innerHeight&&innerHeight<=560,alvo=L?.48:0,cabe=L?.43:.74;for(let n=0;n<3;n++){cam.updateMatrixWorld();let a=9,b=-9;for(const x of[-.95,.95])for(const y of[.2,2.1])for(const z of[-2.5,2.4]){cv.set(P.x+x,y,z).project(cam);a=min(a,cv.x);b=max(b,cv.x)}const h=Math.tan(cam.fov*PI/360)*cam.aspect;cam.rotateY(Math.atan(alvo*h)-Math.atan((a+b)/2*h));if(!n)tK=clamp(lerp(tK,tK*(b-a)/2/cabe,min(1,dt*2)),1,2.6)}}
const camP=new THREE.Vector3(0,4,10),camL=new THREE.Vector3(0,1,-9),cv=new THREE.Vector3(),cl=new THREE.Vector3();let camK=1;
function camera(dt){const po=cam.aspect<1,m=calm?0:trem*trem;let fov;
 if(modo=='garagem'){hSpin=lerp(hSpin,hDrag?0:.32,min(1,dt*2));hy+=hSpin*dt;/* chega o mais perto que a van couber no espaço livre, conforme o ângulo */const w=4.7*abs(sin(hy))+2.1*abs(cos(hy))+.75,q=max(w/(.728*cam.aspect*livreG[0]),2.75/(.728*livreG[1]))+1.1;gD=gD?lerp(gD,q,min(1,dt*3)):q;const D=gD;cam.fov=40;cam.position.set(sin(.0)*D,HY+1.9+D*.13,D);cam.lookAt(0,HY+1.05,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();/* a logo da parede fica entre a placa Início e o teto da van */const pa=y=>{cv.set(0,y,.5).unproject(cam).sub(cam.position);return cam.position.y-HY+cv.y*(-6.38-cam.position.z)/cv.z},al=pa(1-2*GAR.topo/innerHeight),va=pa(cl.set(0,HY+2.3,0).project(cam).y),sp=(al-va)/2.05,s=clamp(sp,.6,1),y=min(3.45,al-1.04*s);/* sem espaço, ela some */GAR.luz=GAR.neon.material.opacity=clamp((sp-.42)/.2,0,1);GAR.neon.scale.setScalar(s);GAR.halo.scale.setScalar(s);GAR.neon.position.y=y;GAR.halo.position.y=y-.05;return}
 if(modo=='titulo'){const D=po?8.2:6.8;cv.set(P.x+(3.1+sin(T*.21)*.7)*tK,(1.25+sin(T*.17)*.25)*(.6+.4*tK),-D*.86*tK);cl.set(P.x-(po?.1:1.500),1.55,1);fov=po?52:44}
 else if(modo=='jogo'||modo=='pausa'||modo=='fim'){const t=turK;cv.set(P.x*.74,(po?5.0:3.9)+t*-.25,(po?10.4:9)+t*.5);cl.set(P.x*.55+curvA*260,1.25+curvB*300,-9);fov=(po?66:56)+t*11;if(G.fim==1){cv.y+=.8;cv.x+=sin(T*.5)*2}}
 camK=min(1,camK+dt*.8);const k=camK>=1?1:1-Math.exp(-dt*5);camP.lerp(cv,k);camL.lerp(cl,k);cam.position.copy(camP);cam.position.x+=rnd(-1,1)*m*.28+(G.turbo?rnd(-.012,.012):0);cam.position.y+=rnd(-1,1)*m*.24+(G.turbo?rnd(-.012,.012):0);cam.up.set(sin(-P.roll*.35),1,0);cam.lookAt(camL);cam.up.set(0,1,0);if(modo=='titulo')centraVan(dt);if(abs(cam.fov-fov)>.02){cam.fov=lerp(cam.fov,fov,min(1,dt*4));cam.updateProjectionMatrix()}}

/* ---------- Desenho ---------- */
const AR=[...Array(60)].map(()=>({x:rnd(-12,12),y:rnd(.3,7),z:rnd(-50,8),p:rnd(0,6),s:rnd(.02,.05)})),NV=[...Array(26)].map((_,i)=>({x:rnd(-16,16),z:rnd(-90,8),y:rnd(.4,1.3),s:rnd(3.5,7),f:29+i%2,r:rnd(0,6)}));
const ui={},put=(k,v,f)=>{if(ui[k]!==v){ui[k]=v;f(v)}};
function draw(dt){
 if(PE.on)return PE.draw(dt);
 const jg=modo=='garagem';MOT.g.visible=!jg;MOT.lz.visible=modo=='titulo';{const b=T*TAU/(60/92);MOT.cab.visible=!jg;const lado_=atan2(cam.position.x-P.x+.43,cam.position.z+.93);MOT.cab.rotation.set((modo=='titulo'?.13:.04)*max(0,sin(b)),lado_-P.yaw,.05*sin(b*.5))}vanG(jg?0:1);if(!jg)lotes(scroll,clima);U.uT.value=T%2000;U.uS.value=scroll%24000;
 V.g.position.set(jg?0:P.x,jg?HY+PRH:0,0);V.g.rotation.y=jg?hy:P.yaw;if(jg)GAR.base.rotation.y=hy;const vb=jg?0:(sin(T*31)+sin(T*47)*.6)*.0035*min(1,vel/20);V.sus.position.y=(jg?0:P.y)+vb;V.sus.rotation.set(jg?0:P.pit+vb,0,jg?0:-P.roll+sin(T*23)*.0012*min(1,vel/20));
 for(const r of V.rodas){r.e.position.y=.365+(jg?0:P.y);if(r.d)r.e.rotation.y=(r.s>0?0:PI)+(jg?.35:clamp(P.yaw*1.4,-.45,.45))}
 const fr=modo=='jogo'&&(keys.ArrowDown||keys.KeyS);LANT.emissiveIntensity=lerp(LANT.emissiveIntensity,fr||G.fim==1?4.2:1.5,min(1,dt*12));farolK=jg?0:G.fim==1?(sin(T*40)>0?.6:.1):1;farol.intensity=jg?3:12*farolK;FAROL.emissiveIntensity=jg?1.1:2.4*farolK;FEIXE.uniforms.k.value=farolK;
 farol.target.position.set(jg?0:P.yaw*-6,-.6,-20);V.g.updateMatrixWorld();
 if(jg){LP[0].position.set(-3,HY+3,-4.200);LP[0].color.set(0xff4a2a);LP[0].intensity=1.5;LP[0].distance=22;LP[1].position.set(3.5,HY+3.4,4);LP[1].color.set(0xfff0dc);LP[1].intensity=.55;LP[1].t=0;LP[2].position.set(-4,HY+2.4,3.5);LP[2].color.set(0x9a86ff);LP[2].intensity=1;LP[2].t=0;lua.intensity=.8;hemi.intensity=.36;expo=1.45;GAR.halo.material.opacity=(GAR.luz??1)*(.75+.25*sin(T*7)*sin(T*3.1))}
 else{LP[0].position.set(P.x,1.05,3.3);LP[0].color.set(G.turbo?0xff7a2a:0xff2a18);LP[0].distance=G.turbo?14:7;LP[0].intensity=G.turbo?2.2+rnd(0,.5):fr?1.9:.75;lua.intensity=[1.15,1.05,.95][clima];hemi.intensity=[.62,.6,.55][clima];expo=1.62;if(modo=='titulo'){LP[1].position.set(P.x+3.4,3.2,-6.5);LP[1].color.set(0xcdbcff);LP[1].distance=16;LP[1].intensity=1.5}else if(!LP[1].t)LP[1].distance=22;VIDRO.specularIntensity=modo=='titulo'?.12:1;VIDRO.clearcoat=modo=='titulo'?.0002:1;VIDRO.roughness=modo=='titulo'?.42:.04;
  /* preenche a traseira para a van nunca virar silhueta */}
 /* zumbis em lote */
 Z.sort((a,b)=>b.z-a.z);for(const m of ZT)m.count=m.pt=0;for(const e of Z){const m=ZT[e.t>5&&e.z<-24?e.t+1:e.t];if(m.count>=ZN)continue;const i=m.count++,h=.9*e.s;if(e.z>-45)m.pt=m.count;_d.rotation.order='YXZ';if(e.h){_d.rotation.set(e.rx,e.ry,e.rz);_d.position.set(0,-h,0).applyEuler(_d.rotation).add(cv.set(e.x,e.y+h*(e.y<.3&&e.h>.5?.25:1),e.z))}else{_d.position.set(e.x,0,e.z);_d.rotation.set(e.boss&&G.chefe?.st=='cansa'?.28:-(e.fl||0)*.5,e.ry,0)}_d.scale.setScalar(e.s);_d.updateMatrix();m.setMatrixAt(i,_d.matrix);const a=m.geometry.attributes.iA;a.setXYZW(i,e.ph,e.ga,e.h?1:e.boss?(e.gol||0)*.35:0,e.run)}
 for(const m of ZT){m.tt=m.count;m.instanceMatrix.needsUpdate=true;m.geometry.attributes.iA.needsUpdate=true;m.visible=m.count>0&&!jg}_d.rotation.order='XYZ';
 for(const[L,m]of[[GB,gbm],[DB,dbm]]){m.count=L.length;m.visible=L.length>0;L.forEach((d,i)=>{_d.position.set(d.x,d.y,d.z);_d.rotation.set(d.r,d.r*.7,d.r*1.3);_d.scale.setScalar(d.s);_d.updateMatrix();m.setMatrixAt(i,_d.matrix)});m.instanceMatrix.needsUpdate=true}
 for(const o of OBS)if(o.on){o.m.position.set(o.x,o.y,o.z);o.m.rotation.set(o.rx,o.ry,o.rz)}
 for(const o of ITEM)if(o.on){const f=T*2.6+o.z*.05,y=1.32+sin(T*3+o.z*.2)*.1;o.m.position.set(o.x,y,o.z);/* gira mais devagar quando a arte está de frente */o.m.rotation.set(-.12,o.k?T*3:f-.5*sin(f),.08);FX.add(0,o.x,y,o.z-.5,1.8,2,0,o.k?K.cy:K.or,.2,1);BG.add(4,o.x,.05,o.z,1.05,1.05,0,o.k?K.cy:K.rd,.55,1)}
 if(G.chefe&&modo!='garagem'){/* sinais na cabeça do chefe */const c=G.chefe,e=c.e,a=c.st=='cansa'?.28:0,s=e.s,S_=s*(1+.75*clamp((-e.z-6)/26,0,1));/* longe, o sinal cresce para dar para ler no celular */cv.set(e.x,1.86*s*cos(a),e.z+1.86*s*sin(a));if(c.st=='cansa')sinalTonto(cv.x,cv.y,cv.z,S_,c.t);else if(c.st=='joga'&&e.gol<.3)sinalAlerta(cv.x,cv.y,cv.z,S_,max(0,c.t-.35));if(c.fu&&c.st!='cansa'&&modo=='jogo')sinalFuria(cv.x,cv.y,cv.z,S_*.85,dt)}
 /* brutos: o mesmo alerta quando estão para bater na van */
 if(modo=='jogo'&&!G.turbo&&G.fim!=1)for(const e of Z)if(e.t==5&&!e.boss&&!e.h&&e.z>-34&&e.z<-3&&abs(e.x-P.x)<3.4){e.av=(e.av||0)+dt;sinalAlerta(e.x,1.86*e.s,e.z,e.s*(1+.6*clamp((-e.z-6)/26,0,1)),e.av)}else e.av=0;
 XR.o.visible=false;for(const j of PJ)if(j.on){j.m.position.set(j.x,j.y,j.z);j.m.rotation.set(j.t*7,j.t*3,0);const k=j.t/j.d;XR.o.visible=true;/* onde vai cair: círculo vermelho transparente, chapado, preso ao asfalto; chega à van junto com o objeto */const z_=max(-30,-1.6-(j.d-j.t)*vel),q=min(1,j.t*6);BG.add(63,j.x1,.055,z_,1.8*q,3.6*q,0,K.al,.6);BG.add(28,j.x1,.06,z_,.35+.75*k,.6+1.4*k,0,K.sh,.15+.35*k);/* por cima da van, bem de leve, para ela nunca esconder o alvo */XR.add(63,j.x1,.055,z_,1.8*q,3.6*q,0,K.al,.26)}
 if(!jg){
  BG.add(28,P.x,.03,0,1.25,2.75,-P.yaw,K.sh,.75);for(const e of Z)if(!e.h)BG.add(28,e.x,.035,e.z,.5*e.s,.4*e.s,0,K.sh,.5);for(const o of OBS)if(o.on&&o.y<.5)BG.add(28,o.x,.03,o.z,1.2,o.k==2?.7:2.5,-o.ry,K.sh,.65);
  for(const m of MA)BG.add(m.f,m.x,.04,m.z,m.s,m.s*1.35,m.r,m.c,m.a);
  for(const n of NV){let z=((n.z+scroll*1.0)%100+100)%100-90;const a=ss(-90,-60,z)*(1-ss(-2,6,z));FX.add(n.f,n.x+sin(T*.1+n.r)*2,n.y,z,n.s*1.6,n.s*.42,sin(n.r)*.1,now.fog,.32*a)}
  for(const a of AR){let z=((a.z+scroll*.9)%58+58)%58-50;const y=clima==2?(a.y+T*1.4)%7:a.y,x=a.x+sin(T*.8+a.p);if(clima==2)FX.add(0,x,y,z,a.s*2.4,a.s*2.4,0,K.or,.9*(.5+.5*sin(T*6+a.p)),1);else if(clima==1)FX.add(0,x,y*.4,z,a.s*2,a.s*2,0,K.vd,.7*max(0,sin(T*1.7+a.p*3)),1);else FX.add(0,x,y,z,a.s*1.3,a.s*1.3,0,K.wh,.22,1)}
  for(const[x,y,z0]of LUZES[clima]){const z=((z0+scroll)%LEN+LEN)%LEN-(LEN-22),fl=sin(T*13+z0)*sin(T*7.3+z0*2)>.72?.25:1,q=1-ss(8,20,z);FX.add(0,x,y,z,1.500,1.5,0,K.or,.75*fl*q,1);FX.add(0,x,y-2.6,z,1.7,3.6,0,K.or,.13*fl*q,1);BG.add(0,x*.86,.05,z,3.4,3.4,0,K.or,.24*fl*q,1)}
  const s=sin(P.yaw),co=cos(P.yaw);if(vel>4)for(const x of[-.86,.86]){const X=P.x+x*co+2.7*s,z=2.7*co-x*s;FX.add(0,X,1.08+P.y,z,fr?.75:.42,fr?.75:.42,0,K.rd,fr?.85:.42,1);if(!fr&&turK>.05)FX.add(5,X,1.08,z+turK*1.1,.05,.02,0,K.rd,.5*turK,1)}
  if(turK>.05)for(const x of[-.52,-.4]){const f=turK*(.8+rnd(0,.45)),X=P.x+x*co+2.45*s;for(let i=0;i<5;i++)FX.add(0,X+s*i*.2,.3+P.y,2.45+i*.24*f,.24*f*(1-i*.14),.2*f*(1-i*.14),0,i<2?K.bl:K.or,.95-i*.14,1)}
  }
 for(const p of PT){const u=p.t/p.l,f=p.anim?p.f+min(p.anim-1,floor(u*p.anim)):p.f,r=p.al?atan2(-p.vx,p.vy||.01):p.r;(p.flat?BG:FX).add(f,p.x,p.y,p.z,p.s,p.sy?p.sy*(1-u*.6):p.al?p.s*1.9:p.s,r,p.c,p.a*(p.anim?1:1-u*u),p.add)}
 BG.end();XR.end();FX.end();put('cl',Math.round(clar*50)/50,v=>$('clarao').style.opacity=v);
 if(modo=='jogo'||modo=='pausa')hud();camera(dt);render(dt)}
function hud(){put('p',G.pts,v=>$('pts').textContent=fmt(v));put('h',Math.round(G.hp),v=>{$('vb').style.transform=`scaleX(${v/100})`});put('d',G.hp<30&&modo=='jogo',v=>$('dor').classList.toggle('on',v));put('m',mult(),v=>$('mu').textContent='x'+v);put('c',Math.round(clamp(G.ct/1.9,0,1)*30),v=>$('ct').style.transform=`scaleX(${v/30})`);
 put('k',G.chefe?-1:G.k,v=>{$('kl').classList.toggle('fim',v<0);IDI.poe($('kl'),'# de # zumbis',min(max(v,0),META[G.f]),META[G.f])});put('pl',G.pal,v=>{$('pl').textContent=v;$('meta').setAttribute('aria-label',TX('# pedais',v))});put('v',Math.round(vel*3.6),v=>$('kmh').textContent=v);put('t',Math.round(G.tu/tanque()*110),v=>{const b=$('bTurbo'),l=b.children[2].children;for(let i=0;i<11;i++)l[i+11].style.opacity=clamp(v/10-i,0,1);b.classList.toggle('cheio',v>=108)});put('tv',!G.turbo&&G.tu<=12,v=>$('bTurbo').classList.toggle('vazio',v));put('to',!!G.turbo,v=>$('bTurbo').classList.toggle('on',v));put('bo',!!G.chefe,v=>$('chefe').hidden=!v);if(G.chefe)put('bh',G.chefe.hp,v=>$('cb').style.transform=`scaleX(${v/G.chefe.mx})`)}

/* ---------- Telas ---------- */
const fmt=v=>Math.round(v).toLocaleString(IDI.loc);let cT;
function cartao(h,p,leve){h=[].concat(h);p=[].concat(p);const c=$('cartao');c.className=leve?'on leve':'on';IDI.poe(c.children[0],...h);IDI.poe(c.children[1],...p);clearTimeout(cT);cT=setTimeout(()=>c.classList.remove('on'),3000)}
const mostra=(...a)=>{for(const i of['titulo','garagem','pausa','fim','hud'])$(i).hidden=!a.includes(i);tela()};
/* enquanto o navegador segura o som, um aviso discreto pede um toque */
function avisoSom(){const m=!mudo&&(modo=='vinheta'||modo=='titulo')&&(!AC||AC.state!='running'),k=m?(modo=='vinheta'&&VIN.t<0?'on meio':modo=='titulo'?'on tit':'on'):'';if(avisoSom.k!==k)$('avS').className=avisoSom.k=k}
function musica(){avisoSom();if(!AC)return;tocar(modo=='fim'||modo=='vinheta'&&VIN.t<VIN.HIT+.9?'':modo=='titulo'||modo=='vinheta'?'abertura':modo=='garagem'?'garagem':['estrada','milharal','cidade'][G.f]);const f=modo=='pausa'?420:18000;if(musica.f!=f){musica.f=f;mLP.frequency.setTargetAtTime(f,AC.currentTime,.2)}motor(vel,G.turbo,modo=='jogo'&&G.fim!=1&&!PE.on);ares(modo=='jogo'&&(PE.on?PE.f:G.f)==0?(PE.on?.6:.4):0)}
function titulo(){modo='titulo';mudaFase(0);cenario(false);reset(0);Z.length=0;camK=0;camP.set(3,1.2,-7);camL.set(0,1.5,1);mostra('titulo');titRec()}
function titRec(){const r=recs.reduce((a,b)=>a+b,0);r?IDI.poe($('rec'),'Recorde: #.',fmt(r)):IDI.poe($('rec'),'Pegue os pedais para encher o boost.')}
function garagem(){audio();sfx('ok');modo='garagem';limpa();U.uGo.value=0;U.uB.value.set(0,0);G.f=min(2,fase>>1);G.turbo=0;P.y=0;mostra('garagem');cenario(true);gD=0;loja();vaiAba(aba,false)}
const PALI='M3 1h34v3H3zM5 5h5v13H5zM30 5h5v13h-5zM12 14h16v4H12zM17 8a3 3 0 1 1 0 5 3 3 0 0 1 0-5zM24 8a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z',VANI='M2 15V7l3-4h22l7 6 4 1.500V15h-3a4 4 0 0 0-8 0H14a4 4 0 0 0-8 0zM10 13a2.500 2.500 0 1 0 .1 0zM31 13a2.500 2.500 0 1 0 .1 0z',GUI='M37 1l2 2-3 4-2 0-13 7c1 4-3 6-8 5-3-.5-4 0-6 0C3 19 1 16 2 13c1-3 4-3 6-4 2-2 5-4 8-2l1 1 14-6 1-2z';
function loja(){$('sal').textContent=fmt(saldo);kits();$('fs').innerHTML=`<span>${TX('Fase #',fase+1)}: ${TX(NOMES[fase])}</span>`+NOMES.map((n,i)=>`<button id="f-${i}" style="--i:${i}" aria-label="${TX('Fase #',i+1)}: ${TX(n)}" aria-pressed="${i==fase}" ${i>livre&&i!=6?'disabled':''}>${i>livre&&i!=6?'<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M6 10V7.500a6 6 0 0 1 12 0V10h1.500v11h-15V10zm3 0h6V7.500a3 3 0 0 0-6 0zm2 4v3.500h2V14z"/></svg>':''}</button>`).join('');IDI.poe($('bVai'),fase==6?'Subir ao palco':aPe(fase)?'Ir a pé':'Pegar a estrada');
 const ic=k=>`<svg viewBox="0 0 32 32"><path d="${IC[k]}"/></svg>`,x=$('sc').scrollLeft,y=$('sc').scrollTop;
 $('ab').innerHTML=UPS.map(([k,n],i)=>`<button id="a-${k}" role="tab" aria-label="${TX(n)}" aria-selected="${i==aba}" class="${up[k]<5&&saldo>=CUSTO[up[k]]?'da':''}">${ic(k)}</button>`).join('');
 $('sc').innerHTML=UPS.map(([k,n,d])=>{const l=up[k],mx=l>=5,no=mx||saldo<CUSTO[l];return`<div class="cd">${ic(k)}<div><strong>${TX(n)}</strong><span>${TX(d)}</span><div class="pp">${[0,1,2,3,4].map(i=>`<i class="${i<l?'f':''}"></i>`).join('')}</div></div><button id="u-${k}" class="${no?'no':''}">${mx?TX('Máximo'):`<small>${TX(no?'Faltam pontos':'Melhorar')}</small>${fmt(CUSTO[l])}`}</button></div>`}).join('');$('sc').scrollLeft=x;$('sc').scrollTop=y;tela()}
let aba=0;
const vaiAba=(i,sv=true)=>{const c=$('sc');c.scrollTo({left:i*c.clientWidth,behavior:sv&&!calm?'smooth':'instant'})};
$('ab').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sfx('ui');vaiAba([...$('ab').children].indexOf(b))});
$('sc').addEventListener('scroll',()=>{const c=$('sc'),i=clamp(Math.round(c.scrollLeft/(c.clientWidth||1)),0,5);if(i!=aba){aba=i;[...$('ab').children].forEach((b,q)=>b.setAttribute('aria-selected',q==i))}},{passive:true});
$('sc').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.id.slice(2),l=up[k];if(l>=5||saldo<CUSTO[l]){sfx('nao');return}saldo-=CUSTO[l];up[k]++;store.set('up',up);store.set('saldo',saldo);sfx('compra');hSpin=4;loja()});
$('fs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;fase=+b.id.slice(2);sfx('ui');loja()});
/* o pedal pego cresce no meio da tela, gira e é jogado para o lugar dele no canto; chegou() roda na chegada */
function vooPedal(x,y,z,alvo,tam,cor,chegou){const e=document.createElement('u'),W=innerWidth,A=innerHeight;if(calm||!e.animate){chegou?.();return}cv.set(x,y,z).project(cam);const r=alvo.getBoundingClientRect(),L=min(116,W*.32,A*.24),em=(x,y,s,g=0)=>`translate(${x-L/2}px,${y-L/2}px) scale(${s}) rotate(${g}deg)`,x0=(cv.x*.5+.5)*W,y0=(.5-cv.y*.5)*A;
 e.className='ped voa';e.style.cssText=`--t:${L}px;--c:${cor}`;$('hud').append(e);e.animate([{transform:em(x0,y0,.35),opacity:.6,easing:'cubic-bezier(.2,1.4,.4,1)'},{transform:em(W/2,A*.4,1),opacity:1,offset:.4,easing:'cubic-bezier(.6,0,.9,.6)'},{transform:em(r.left+r.width/2,r.top+r.height/2,(tam||r.width)/L,-20),opacity:1}],{duration:560}).onfinish=()=>e.remove();if(chegou)tarde(.55,chegou)}
/* botão de boost: pedaleira de aço com espinhos, onze luzes como o volume de um amplificador e a tampa esmaltada; fotografa o 3D uma vez */
function botaoBoost(){if(botaoBoost.ok)return;botaoBoost.ok=1;const b=$('bTurbo'),arc=(i,r,a0,a1)=>{const q=(r,a)=>`${(sin(a)*r).toFixed(1)} ${(-cos(a)*r).toFixed(1)}`;return`M${q(36.5,a0)}A36.5 36.5 0 0 1 ${q(36.5,a1)}L${q(44,a1)}A44 44 0 0 0 ${q(44,a0)}z`},P=[...Array(11)].map((_,i)=>{const p=PI*1.5/11,a=-PI*.75+i*p;return[arc(i,0,a+.035,a+p-.035),`hsl(${46-i*4.4} 100% ${58-i*.6}%)`]});
 b.children[2].innerHTML=P.map(p=>`<path d="${p[0]}" fill="#2a1512"/>`).join('')+P.map(p=>`<path d="${p[0]}" fill="${p[1]}" style="opacity:0"/>`).join('');
 const lin=(n,r0,r1,f)=>{let d='';for(let i=0;i<n;i++){const a=i/n*TAU+f,c=.62*TAU/n,r=r1*(.86+.14*sin(i*2.7+f*9)),q=(r,a)=>`${(sin(a)*r).toFixed(1)} ${(-cos(a)*r).toFixed(1)}`;d+=`M${q(r0,a-c)}Q${q((r0+r)/2,a-c*.9)} ${q(r,a+c*.5)}Q${q((r0+r)/2,a+c*.35)} ${q(r0,a+c)}z`}return d};
 b.children[0].innerHTML=`<svg viewBox="-80 -80 160 160"><path fill="#e0300c" d="${lin(13,46,80,0)}"/><path fill="#ff8a1a" d="${lin(15,44,75,.2)}"/><path fill="#ffe27a" d="${lin(17,42,69,.4)}"/></svg>`;
 const W=384,rt=new THREE.WebGLRenderTarget(W,W,{samples:4,encoding:THREE.sRGBEncoding}),s=new THREE.Scene(),c=new THREE.PerspectiveCamera(20,1,.1,20),bf=new Uint8Array(W*W*4),cv_=document.createElement('canvas'),x=cv_.getContext('2d'),col=R.getClearColor(new THREE.Color()),al=R.getClearAlpha(),bend=U.uB.value.clone(),go=U.uGo.value,ac={c:'#23252b',m:.8,r:.4},cr={c:'#a9aeb8',m:1,r:.2},pr={c:'#15131a',m:.4,r:.45},ve={c:'#6e0402',m:.1,r:.3},F=[PI/2,0,0],B=[],T=[];
 /* fora: aro de aço, canaleta preta das luzes, parafusos e espinhos de pulseira */B.push([lathe([[.9,-.12],[.9,.0],[.87,.06],[.76,.08],[.72,.06],[.71,.0],[.55,.0],[.54,.05],[.5,.05]],72),ac,[0,0,0],F],[lathe([[.712,.004],[.55,.004]],72),pr,[0,0,0],F],[lathe([[.565,.0],[.565,.07],[.545,.09],[.52,.09],[.505,.06],[.505,-.02]],72),cr,[0,0,0],F]);
 for(let i=0;i<18;i++){const a=(i+.5)/18*TAU,q=[sin(a),cos(a)];B.push([lathe([[.062,0],[.05,.03],[.028,.12],[0,.2]],12),cr,[q[0]*.835,q[1]*.835,.045],[PI/2-.0,0,0],[1,1,1],{t:[0,0,0]}]);B.push([lathe([[.05,-.02],[.035,.06],[0,.15]],10),cr,[q[0]*.86,q[1]*.86,-.02],[0,0,-a]])}
 /* tampa: cúpula esmaltada com chama de metal em relevo */T.push([lathe([[.5,-.05],[.5,.06],[.485,.1],[.44,.135],[.3,.165],[.0,.18]],72),ve,[0,0,0],F],[lathe([[.47,.112],[.458,.13],[.445,.137]],72),cr,[0,0,.004],F]);
 {const f=[[0,.0],[-.1,.03],[-.16,.12],[-.15,.23],[-.09,.33],[-.095,.24],[-.04,.27],[-.02,.38],[.0,.5],[.07,.42],[.12,.33],[.12,.25],[.155,.28],[.17,.18],[.14,.07],[.08,.02]];T.push([chapa(f,[[[.0,.05],[-.055,.09],[-.05,.16],[.0,.24],[.03,.19],[.06,.14],[.05,.08]]],.06,.014,3),cr,[0,-.07,.185],[-.06,0,0],[1,1,1]])}
 const l=new THREE.DirectionalLight(0xffffff,1.15),l2=new THREE.DirectionalLight(0xff7a4a,.8);l.position.set(-2,4,4);l2.position.set(3,-3,3);s.add(l,l2,new THREE.HemisphereLight(0xffffff,0x3a2a40,.25));s.environment=S.environment;c.position.set(0,-.35,5.75);c.lookAt(0,0,0);cv_.width=cv_.height=W;
 U.uB.value.set(0,0);U.uGo.value=0;const sh=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.setClearColor(0,0);R.setRenderTarget(rt);
 for(const[g,i]of[[B,1],[T,3]]){const m=malha(junta(g));m.frustumCulled=false;s.add(m);/* a leitura vem do quadro anterior: desenha duas vezes */for(let k=0;k<2;k++){R.setRenderTarget(rt);R.clear();R.render(s,c);R.setRenderTarget(null)}s.remove(m);m.geometry.dispose();R.readRenderTargetPixels(rt,0,0,W,W,bf);const d=x.createImageData(W,W);for(let y=0;y<W;y++)d.data.set(bf.subarray((W-1-y)*W*4,(W-y)*W*4),y*W*4);x.putImageData(d,0,0);b.children[i].style.backgroundImage=`url(${cv_.toDataURL()})`}
 R.setRenderTarget(null);R.setClearColor(col,al);R.shadowMap.autoUpdate=sh;U.uB.value.copy(bend);U.uGo.value=go;rt.dispose();b.classList.add('ok')}
/* contador de pedais: gira o modelo 3D uma vez, guarda 24 ângulos numa tira e o CSS passa os quadros */
function fitaPedal(){if(fitaPedal.ok||!PEDT.image?.complete||!PEDT.image.width)return;fitaPedal.ok=1;const N=24,W=160,rt=new THREE.WebGLRenderTarget(W,W,{samples:4,encoding:THREE.sRGBEncoding}),s=new THREE.Scene(),c=new THREE.PerspectiveCamera(24,1,.1,20),p=novoPedal(1),l=new THREE.DirectionalLight(0xffffff,2.2),b=new Uint8Array(W*W*4),cv_=document.createElement('canvas'),x=cv_.getContext('2d'),col=R.getClearColor(new THREE.Color()),al=R.getClearAlpha(),bend=U.uB.value.clone();
 cv_.width=W*N;cv_.height=W;p.traverse(o=>o.frustumCulled=false);l.position.set(2,3,5);s.add(p,l,new THREE.HemisphereLight(0xffffff,0x6a5a70,1.1));s.environment=S.environment;c.position.set(0,.42,2.75);c.lookAt(0,0,0);U.uB.value.set(0,0);const sh=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.setClearColor(0,0);R.setRenderTarget(rt);
 for(let i=0;i<N;i++){const a=i/N*TAU;p.rotation.y=a-.45*sin(a);R.clear();R.render(s,c);R.readRenderTargetPixels(rt,0,0,W,W,b);const d=x.createImageData(W,W);for(let y=0;y<W;y++)d.data.set(b.subarray((W-1-y)*W*4,(W-y)*W*4),y*W*4);x.putImageData(d,i*W,0)}
 R.setRenderTarget(null);R.setClearColor(col,al);R.shadowMap.autoUpdate=sh;U.uB.value.copy(bend);rt.dispose();$('hud').style.setProperty('--fita',`url(${cv_.toDataURL()})`)}
function corre(){if(VIN.on)VIN.fecha();audio();fitaPedal();botaoBoost();sfx('ok');setTimeout(()=>sfx('buzina'),300);modo='jogo';const f=min(2,fase>>1);clima=f;mudaFase(f);cenario(false);mudaFase(f);reset(f);G.i=fase;if(aPe(fase)){Z.length=0;ptr=null;mostra('hud');PE.entra(fase==6?3:f);cartao(NOMES[fase],fase==6?'O último show. Não deixe a plateia te derrubar':'5 ondas e um chefe. Arranque as cabeças');if(!store.get('viuPe',0)){store.set('viuPe',1);setTimeout(()=>modo=='jogo'&&PE.on&&!PE.luta&&cartao('Ande e bata','Arraste para andar e segure Golpe',1),3300)}return}camK=0;camP.set(4.500,1.6,6);camL.set(0,1,0);ptr=null;TOQ.turbo=0;mostra('hud');cartao(FASES[f],['Atropele # zumbis',META[f]]);if(!store.get('viu',0)){store.set('viu',1);setTimeout(()=>modo=='jogo'&&cartao('Dirija','Arraste o dedo de um lado para o outro',1),4200);setTimeout(()=>modo=='jogo'&&cartao('Pegue os pedais','Eles enchem o boost, que esmaga os brutos',1),8400)}}
function pausa(){if(modo!='jogo')return;sfx('ui');modo='pausa';$('cartao').classList.remove('on');PE.solta();TOQ.turbo=0;for(const k in keys)keys[k]=0;mostra('hud','pausa');musica()}
function volta(){audio();modo='jogo';ptr=null;mostra('hud')}
function final_(v){if(modo!='jogo')return;modo='fim';sfx(v?'vitoria':'derrota');PE.solta();const pe=PE.on;$('dor').classList.remove('on');const f=G.i,mp=pe?(f==6?5:4):METAP[G.f],mc=pe?20:30,m=[G.hp>=60,G.pal>=mp,G.mc>=mc],n=m.filter(Boolean).length,bon=v?5000+n*5000:0,novo=G.pts>recs[f];if(novo){recs[f]=G.pts;store.set('recs6',recs)}saldo+=G.pts+bon;store.set('saldo',saldo);if(v&&f<6){livre=max(livre,f+1);store.set('livre6',livre);fase=f+1}
 $('eT').textContent=TX(v?(f==6?'Noite vencida!':'Fase vencida!'):pe?'Fim do show':'A van já era');$('nota').hidden=!v;$('nota').textContent=['C','B','A','S'][n];const row=(a,b,c)=>`<li><span>${TX(...[].concat(a))}</span><b class="${c?'ok':''}">${b}</b></li>`;
 $('res').innerHTML=row(novo?'Pontos (novo recorde)':'Pontos',fmt(G.pts),novo)+row(pe?'Cabeças arrancadas':'Zumbis',G.k)+row(['Maior combo (meta #)',mc],G.mc,m[2])+row(['Pedais (meta #)',mp],G.pal,m[1])+(v?row(pe?'Vida (meta 60%)':'Van inteira (meta 60%)',Math.round(G.hp)+'%',m[0])+row('Bônus','+'+fmt(bon)):'')+row('Para gastar',fmt(saldo));
 $('bDe').textContent=TX(v&&f<6?(f==5?'Subir ao palco':f%2?'Voltar para a van':'Seguir a pé'):v?'Jogar de novo':'Tentar de novo');$('bDe').onclick=()=>{if(!v||f==6)fase=f;corre()};mostra('fim')}
$('bGo').onclick=garagem;$('gVolta').onclick=()=>{sfx('ui');titulo()};$('bVai').onclick=corre;$('bPausa').onclick=pausa;$('bCont').onclick=volta;$('bSai').onclick=$('bGar').onclick=garagem;
const somI=()=>{IDI.poe($('bSom'),'Som: '+(mudo?'desligado':'ligado'));if(AC)vol.gain.value=mudo?0:1};$('bSom').onclick=()=>{mudo=!mudo;store.set('mudo',mudo);audio();somI()};somI();

/* ---------- Controles ---------- */
let ptr=null;const cvs=$('c');
cvs.addEventListener('pointerdown',e=>{if(modo=='garagem'){hDrag={x:e.clientX};return}if(modo!='jogo'||PE.on)return;ptr={id:e.pointerId,x:e.clientX};try{cvs.setPointerCapture(e.pointerId)}catch{}});
addEventListener('pointermove',e=>{if(hDrag){hy+=(e.clientX-hDrag.x)*.011;hDrag.x=e.clientX;return}if(!ptr||ptr.id!=e.pointerId||modo!='jogo')return;const k=9.6/min(innerWidth*.72,430);P.tx=clamp(P.tx+(e.clientX-ptr.x)*k,-4.55,4.55);ptr.x=e.clientX});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{hDrag=null;if(ptr?.id==e.pointerId)ptr=null});
for(const[b,k]of[['bTurbo','turbo']]){const el=$(b);let px=null;el.addEventListener('pointerdown',e=>{e.preventDefault();TOQ[k]=1;px=e.clientX;try{el.setPointerCapture(e.pointerId)}catch{}});/* o mesmo dedo no botão também dirige */el.addEventListener('pointermove',e=>{if(px===null||modo!='jogo')return;if(!ptr)P.tx=clamp(P.tx+(e.clientX-px)*9.6/min(innerWidth*.72,430),-4.55,4.55);px=e.clientX});for(const n of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(n,()=>{TOQ[k]=0;px=null})}
for(const n of['touchmove','gesturestart','contextmenu'])document.addEventListener(n,e=>{if(modo=='jogo'||n!='touchmove')e.preventDefault()},{passive:false});
addEventListener('keydown',e=>{if(e.repeat)return;if(modo=='vinheta'){VIN.toque();return}keys[e.code]=1;if(modo=='jogo'&&/Arrow|Space/.test(e.code))e.preventDefault();if(e.code=='Escape'||e.code=='KeyP')modo=='jogo'?pausa():modo=='pausa'&&volta()});addEventListener('keyup',e=>keys[e.code]=0);
document.addEventListener('visibilitychange',()=>{if(document.hidden){pausa();AC?.suspend?.()}else AC?.resume?.()});cvs.addEventListener('webglcontextlost',e=>{e.preventDefault();pausa()});

/* ---------- Laço com ajuste automático de gráficos ---------- */
let lt=0,acc=0,fc=0,warm=0,trava=0,base_=0,blv=1,vivo=true;
function quadro(t){if(!vivo)return;requestAnimationFrame(quadro);const raw=(t-lt)/1000;lt=t;if(modo=='vinheta'){if(raw>0)VIN.quadro(min(raw,.05));musica();return}if(raw>.5||raw<=0)return;
 if(!gfx&&!trava){acc+=raw;if(++fc==80){const a=acc/80;acc=fc=0;if(++warm>1){warm=0;if(a>1/44&&lv<4){if(!base_){base_=a;blv=lv}else if(lv>=3&&a>base_*.93){trava=1;setLv(blv);store.set('lv',blv);gl_();return}setLv(lv+1);store.set('lv',lv);gl_()}}}}
 let dt=min(raw,.05);if(lento>0){lento-=dt;dt*=.35}if(modo!='pausa'&&modo!='fim'){const n=dt>.022?2:1;for(let i=0;i<n;i++)update(dt/n);draw(dt)}else if(modo=='fim'){update(dt*.3);draw(dt)}musica()}
const GN=['Automático','Ultra','Médio','Leve'],gl_=()=>document.querySelectorAll('.gf').forEach(b=>b.textContent=TX('Gráficos')+': '+TX(GN[gfx])+(gfx?'':` (${TX(LV[lv].n).toLowerCase()})`));
document.querySelectorAll('.gf').forEach(b=>b.onclick=()=>{gfx=(gfx+1)%4;store.set('gfx',gfx);if(!gfx)store.set('lv',1);warm=trava=base_=acc=fc=0;setLv(gfx?[0,0,2,3][gfx]:1);gl_();draw(0)});
IDI.avisa.push(gl_,()=>{if(modo=='titulo'||modo=='pausa')titRec()});setLv(lv);titulo();gl_();update(.016);draw(.016);IDI.poe($('bGo'),'Ligar a van');$('bGo').disabled=false;requestAnimationFrame(quadro);VIN.abre();
if(/^(localhost|127\.)/.test(location.hostname))window.pk={VIN,para(){vivo=false},upd:update,draw,corre(f){fase=f*2;corre()},pe(f){fase=f==3?6:f*2+1;corre()},garagem,setLv,chefe,horda,set(o){if('saldo'in o)saldo=o.saldo;if(o.up)Object.assign(up,o.up);if('livre'in o)livre=o.livre;if('fase'in o)fase=o.fase;if(modo=='garagem')loja()},obst,nasce,item,TOQ,get s(){return{modo,G,P,Z,OBS,ITEM,PT,vel,lv,info:R.info.render,quer,fx:!!FXB,ac:AC&&AC.state}}};
