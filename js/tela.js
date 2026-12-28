/* Tela cheia: o navegador só libera depois de um toque, então o jogo entra no primeiro.
   Quem sai (pelo menu, Esc ou gesto do celular) fica na janela até pedir de novo. */
const TELA=(()=>{
 const d=document,raiz=d.documentElement,el=i=>d.getElementById(i),cheia=()=>!!(d.fullscreenElement||d.webkitFullscreenElement),pode=!!(raiz.requestFullscreen?d.fullscreenEnabled:raiz.webkitRequestFullscreen&&d.webkitFullscreenEnabled);
 let quer=pode,indo=false,falhas=0;
 async function entra(){if(!pode||indo||cheia())return;indo=true;try{await(raiz.requestFullscreen?raiz.requestFullscreen({navigationUI:'hide'}):raiz.webkitRequestFullscreen());quer=false}catch{if(++falhas>4)quer=false}indo=false;pinta()}
 async function sai(){quer=false;try{await(d.exitFullscreen?d.exitFullscreen():d.webkitExitFullscreen())}catch{}pinta()}
 const troca=()=>{if(typeof sfx=='function')sfx('ui');cheia()?sai():entra()};
 function pinta(){const c=cheia(),k=c?'Sair da tela cheia':'Entrar em tela cheia',t=el('tcT');for(const i of['tcT','tcP'])el(i).hidden=!pode;IDI.poe(el('tcP'),k);t.setAttribute('aria-label',TX(k));t.title=TX(k);t.classList.toggle('sai',c)}
 for(const n of['pointerup','click','keydown'])addEventListener(n,e=>{if(quer&&!(n=='pointerup'&&e.pointerType=='mouse')&&e.key!='Escape'&&!e.target.closest?.('.tc'))entra()},true);
 for(const n of['fullscreenchange','webkitfullscreenchange'])d.addEventListener(n,()=>{/* saiu no meio da partida: pausa, para ninguém perder a van */if(!cheia()&&!indo&&typeof pausa=='function')pausa();pinta()});
 el('tcT').onclick=el('tcP').onclick=troca;IDI.avisa.push(pinta);pinta();
 return{entra,sai,cheia,pode}})();
