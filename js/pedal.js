/* ============================================================
   Pedal Poser Killer, medido nas fotos (1 unidade = altura da caixa)
   ============================================================ */
const PEDT=new THREE.TextureLoader().load('img/pedal.jpg');PEDT.anisotropy=8;
const PEDM=curvar(new THREE.MeshPhysicalMaterial({vertexColors:true,metalness:0,roughness:1,clearcoat:.25,clearcoatRoughness:.3,envMapIntensity:1.4}),{col:'float gr=texture2D(uN,vO.xy*11.+vO.z*13.).g;diffuseColor.rgb*=mix(1.,.8+.4*gr,step(.5,vR.y));',met:'metalnessFactor=vR.x;',rough:'roughnessFactor=clamp(vR.y,.05,1.);',emi:'totalEmissiveRadiance+=vColor*vR.z;float nvR=clamp(dot(normal,normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=uRim*pow(1.-nvR,2.5)*.4+vColor*vR.x*.12;'},'pedal');
const PEDA=curvar(new THREE.MeshPhysicalMaterial({map:PEDT,roughness:.8,clearcoat:.12,clearcoatRoughness:.3,envMapIntensity:.5}),{col:'vec3 arte=diffuseColor.rgb;diffuseColor.rgb*=.07;',emi:'totalEmissiveRadiance+=arte*.62;'},'pedarte');
const PEDG=(()=>{const P=[],W=.551,D=.248,F=D/2,preto={c:'#232426',r:.6},knob={c:'#101012',r:.3},niq={c:'#b9b2a6',m:1,r:.26},niqE={c:'#8d877c',m:1,r:.36},furo={c:'#020202',r:1},A=(...a)=>P.push(a);
 const X=px=>(px-430.5)/966,Y=py=>(578-py)/966,cx=(w,h,r)=>redondo([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],r,7);
 /* caixa, friso e tampa de trás */
 A(chapa(cx(W,1,.06),[],.2145,.014,4),preto,[0,0,F-.1072]);A(chapa(cx(W-.012,.988,.05),[],.02,0,1),furo,[0,0,-F+.034]);A(chapa(cx(W,1,.06),[],.0315,.007,3),preto,[0,0,-F+.0157]);
 /* peças de revolução ao longo de +z: perfil [raio, altura] */
 const rv=(p,s,m,x,y,z)=>A(lathe(p,s),m,[x,y,z],[PI/2,0,0]),hex=(r,h,m,x,y,z,a=0)=>{A(chapa([...Array(6)].map((_,i)=>[cos(i*PI/3+a)*r,sin(i*PI/3+a)*r]),[],h,.003,2),m,[x,y,z+h/2])};
 /* botões com gomos, porca, ponteiro e ponto brancos */
 for(const[px,py,a]of[[270,211,-2.09],[593,211,-2.09],[432,315,-2.02]]){const x=X(px),y=Y(py);hex(.04,.014,niqE,x,y,F);rv([[.022,0],[.022,.022]],14,niqE,x,y,F);
  rv([[0,.018],[.061,.018],[.0635,.021],[.063,.031],[.058,.038],[.052,.042]],40,knob,x,y,F);
  const n=54,g=[...Array(n)].map((_,i)=>{const t=i/n*TAU,k=.5+.5*cos(t*9);return[cos(t)*(.0535-.0055*k*k),sin(t)*(.0535-.0055*k*k)]});A(chapa(g,[],.07,.006,3),knob,[x,y,F+.071]);
  rv([[.046,.105],[.036,.1085],[.018,.111],[0,.1115]],28,knob,x,y,F);
  const c=cos(a),s=sin(a);A(rbox(.034,.0055,.004,.0015,1),{c:'#f4f1ea',r:.4,g:.35},[x+c*.026,y+s*.026,F+.1095],[0,0,a]);A(new THREE.SphereGeometry(.0045,8,6),{c:'#f4f1ea',r:.4,g:.35},[x+c*.0585,y+s*.0585,F+.034])}
 /* led aceso */rv([[.0135,0],[.0135,.004],[.011,.006]],18,niq,X(432),Y(222),F);A(new THREE.SphereGeometry(.0105,14,10),{c:'#ff9a26',r:.2,g:2.4},[X(432),Y(222),F+.006]);
 /* chave de pisar: arruela, porca, rosca, haste e botão */
 {const x=X(432),y=Y(902),ro=[];for(let i=0;i<=16;i++)ro.push([i%2?.038:.042,.021+i*.0021]);rv([[.034,0],[.0585,0],[.0585,.0035],[.034,.0035]],36,niqE,x,y,F);hex(.054,.018,niq,x,y,F+.003,.3);rv(ro,28,niqE,x,y,F);rv([[.04,.055],[.029,.0555],[.029,.084],[.036,.0845],[.0385,.087],[.0385,.113],[.035,.118],[0,.1195]],36,niq,x,y,F)}
 /* entradas laterais */
 for(const s of[-1,1]){const j=(p,n,m)=>A(lathe(p,n),m,[s*W/2,Y(621),-.004],[0,0,-s*PI/2]);j([[.02,0],[.054,0],[.054,.004],[.02,.004]],34,niqE);A(new THREE.CylinderGeometry(.047,.047,.016,6),niq,[s*(W/2+.012),Y(621),-.004],[0,0,PI/2]);const ro=[];for(let i=0;i<=8;i++)ro.push([i%2?.0315:.034,.02+i*.0025]);ro.push([.032,.043],[.0245,.043],[.024,.02]);j(ro,30,niq);j([[.0245,.024],[0,.024]],20,furo)}
 /* fonte em cima */A(lathe([[.046,-.01],[.046,.01],[.043,.013],[.03,.013],[.028,.004],[0,.004]],30),{c:'#141416',r:.5},[0,.5,-.023]);
 /* parafusos philips */
 for(const x of[-.23,.23])for(const y of[-.46,.46]){A(lathe([[0,0],[.0235,0],[.0245,.001],[.022,.0035],[0,.0045]],22),knob,[x,y,-F],[-PI/2,0,0]);for(const r of[0,PI/2])A(rbox(.03,.007,.002,.0008,1),furo,[x,y,-F-.0042],[0,0,r])}
 return junta(P)})();
const PEDL=leve(PEDG,.0075);
/* arte da frente: a foto recortada, com cantos redondos */
const PEDF=(()=>{const w=519/966,h=954/966,g=new THREE.ShapeGeometry(new THREE.Shape(redondo([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],.05,7).map(q=>new THREE.Vector2(...q)))),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);g.translate(0,0,.248/2+.0012);return g})();
function novoPedal(det){const g=new THREE.Group();g.add(malha(det?PEDG:PEDL,PEDM),malha(PEDF,PEDA,false));return g}
