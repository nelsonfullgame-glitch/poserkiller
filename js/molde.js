/* ============================================================
   Molde dos zumbis com arte: peças em volume, medidas em pixels da arte, com a textura recortada da frente e das costas.
   K: metros por pixel; CX: centro do corpo na arte; BASE: linha do chão.
   AT: recortes da textura [x, y no atlas, x, y na arte, escala, largura, altura na arte]
   ============================================================ */
function molde({K,CX,BASE,AT,LA=2048,AA=1024}){
 const X=x=>(x-CX)*K,Y=y=>(BASE-y)*K,P=[],N=[],UV=[],R=[],B=[];
 const uv=(k,x,y)=>{const a=AT[k];return[(a[0]+clamp(x-a[2],2,a[5]-2)*a[4])/LA,1-(a[1]+clamp(y-a[3],2,a[6]-2)*a[4])/AA]};
 /* malha em grade: q[j][i]={p:[x,y,z], a:[x,y na arte]}; normais suaves; parte(frente, x) escolhe o recorte */
 function grade(q,parte,osso,mat=[0,.75,0],dir=0){const m=q.length,n=q[0].length,Q=q.map(l=>l.map(o=>({...o,v:v3n(...o.p),n:v3n(0,0,0)})));let vol=0;const cen=l=>l.reduce((s,o)=>s.add(o.v),v3n(0,0,0)).multiplyScalar(1/n),T=[];
  for(let j=0;j<m-1;j++){const c=cen(Q[j]).add(cen(Q[j+1])).multiplyScalar(.5);for(let i=0;i<n-1;i++)for(const t of[[Q[j][i],Q[j][i+1],Q[j+1][i]],[Q[j][i+1],Q[j+1][i+1],Q[j+1][i]]]){const f=t[1].v.clone().sub(t[0].v).cross(t[2].v.clone().sub(t[0].v));if(f.lengthSq()<1e-16)continue;vol+=f.dot(t[0].v.clone().sub(c));T.push([t,f])}}
  const s=dir||(vol<0?-1:1);for(const[t,f]of T)for(const o of t)o.n.addScaledVector(f,s);
  for(const l of Q)if(l[0].v.distanceTo(l[n-1].v)<1e-5){l[0].n.add(l[n-1].n);l[n-1].n.copy(l[0].n)}
  for(const[t,f]of T){const w=s<0?[t[0],t[2],t[1]]:t,z=(t[0].f+t[1].f+t[2].f)/3,mx=(t[0].a[0]+t[1].a[0]+t[2].a[0])/3;for(const o of w){const u=o.n.lengthSq()>1e-14?o.n.clone().normalize():f.clone().multiplyScalar(s).normalize(),[k,mir]=parte(z>=0,mx);P.push(...o.v.toArray());N.push(u.x,u.y,u.z);UV.push(...uv(k,mir?2*CX-o.a[0]:o.a[0],o.a[1]));R.push(...mat);B.push(osso,0,0,0)}}}
 const pot=(v,e)=>Math.sign(v)*abs(v)**(2/e);
 /* tubo vertical. seção: [y, x esquerdo, x direito, fundo na frente, fundo atrás, desvio z] */
 const suave=(S,n)=>{const o=[];for(let j=0;j<=n;j++){const f=j/n*(S.length-1),i=min(S.length-2,floor(f)),t=f-i,g=(k,q)=>S[clamp(k,0,S.length-1)][q]??0;o.push([0,1,2,3,4,5].map(q=>cat(g(i-1,q),g(i,q),g(i+1,q),g(i+2,q),t)))}return o};
 const anel=(s,nu,e,des,ab,mist=.25)=>{const[y,x0,x1,zf,zb,zc]=s,c=(x0+x1)/2,h=(x1-x0)/2,l=[];const t0=ab?Math.acos(clamp(ab(y)/h,-1,1)):0;
  for(let i=0;i<=nu;i++){const t=ab?-t0-(TAU-(PI-2*t0)-0)*i/nu+0:i/nu*TAU;const tt=ab?t0-(PI+2*t0)*i/nu:t,co=pot(cos(tt),e),si=pot(sin(tt),e),px=c+h*co,d=si>0?zf:zb,D=des?des(px,y,si):0;l.push({p:[X(px),Y(y),zc+d*si+D],a:[c+h*lerp(co,1-2*abs(((tt%TAU)+TAU)%TAU>PI?TAU-((tt%TAU)+TAU)%TAU:((tt%TAU)+TAU)%TAU)/PI,mist)*.95,y],f:si})}return l};
 const tubo=(S,o,parte,osso,mat)=>{const s=suave(S,o.nv||(S.length-1)*2),q=s.map(a=>anel(a,o.nu||16,o.e||2.2,o.des,o.ab,o.mist));if(o.tampa)for(const[j,f]of[[0,'unshift'],[q.length-1,'push']]){const a=s[j];if(o.tampa&(f=='push'?2:1))q[f](q[j].map(v=>({p:[X((a[1]+a[2])/2),v.p[1],a[5]],a:v.a,f:v.f})))}if(o.muda)q.forEach((l,j)=>l.forEach((v,i)=>o.muda(v,i,j,q.length-1)));grade(q,parte,osso,mat)};
 const dentro=(pl,x,y)=>{let r=false;for(let i=0,j=pl.length-1;i<pl.length;j=i++){const[a,b]=pl[i],[c,d]=pl[j];if(b>y!=d>y&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r},rel=(pl,x,y,r=5)=>{let k=0;for(const[a,b]of[[0,0],[r,0],[-r,0],[0,r],[0,-r]])k+=dentro(pl,x+a,y+b)?.2:0;return k},cova=(x,y,cx,cy,r)=>Math.exp(-((x-cx)**2+(y-cy)**2)/(r*r));
 const pronto=()=>{const G=new THREE.BufferGeometry(),F=(a,n)=>new THREE.Float32BufferAttribute(a,n);G.setAttribute('position',F(P,3));G.setAttribute('normal',F(N,3));G.setAttribute('uv',F(UV,2));G.setAttribute('aR',F(R,3));G.setAttribute('aX',F(B,4));return G};
 return{X,Y,grade,pot,suave,anel,tubo,dentro,rel,cova,pronto}}
/* mesmas animações dos outros zumbis, com as juntas nas alturas de cada molde */
const juntas=({joelho,quadril,cotovelo,ombro,pescoco,cintura})=>OSSO.replace('vec3(.1*L,.48,0.)',`vec3(.1*L,${joelho},0.)`).replace('vec3(.1*L,.93,0.)',`vec3(.1*L,${quadril},0.)`).replace('vec3(.245*L,1.17,0.)',`vec3(${ombro[0]}*L,${cotovelo},0.)`).replace('vec3(.225*L,1.43,0.)',`vec3(${ombro[0]}*L,${ombro[1]},0.)`).replaceAll('vec3(0.,1.5,0.)',`vec3(0.,${pescoco},0.)`).replaceAll('vec3(0.,.92,0.)',`vec3(0.,${cintura},0.)`);
const artZ=(mapa,osso,chave)=>curvar(new THREE.MeshStandardMaterial({map:mapa,envMapIntensity:.6}),{...ZF,vp:ZF.vp.replace(OSSO,osso),
 col:`vec3 arte=diffuseColor.rgb;vec4 n0=texture2D(uN,vO.xy*1.1+vA.y),n1=texture2D(uN,vO.zy*3.3+vO.x*2.+vA.y*.3);/* pouca luz difusa e cor própria: assim o farol não apaga o desenho */diffuseColor.rgb*=arte*(.2+.08*n1.g);
 float sg=smoothstep(.74,.79,n0.b*.7+n1.a*.3+(vO.y>.75&&vO.y<1.1?.05:-.05))*(1.-vR.z);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.08,.003,.005),sg*.8);`,
 met:'',rough:'roughnessFactor=mix(clamp(vR.y*(.8+.4*n1.b),.1,1.),.22,sg*.8);',nor:'{vec2 a=texture2D(uM,vO.xy*3.+vO.z).xy-.5;normal=normalize(normal+(viewMatrix*vec4(a.x,a.y,0.,0.)).xyz*.22);}',
 emi:'float nvR=clamp(dot(normal,normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=arte*mix(vec3(1.),arte,.4)*(.42+vR.z*.5)*(1.-sg)+uRim*pow(1.-nvR,2.6)*.42;'},chave);
/* entra na lista em dupla: de perto e versão leve para longe */
const poeZ=(geo,mapa,osso,chave)=>{const m=artZ(mapa,osso,'art'+chave);ZT.push(instZ(leve(geo,.009),m,osso,chave),instZ(leve(geo,.03),m,osso,chave))};
