'use strict';
// ===== ABERTURA (3 cenas) E PRIMEIRO DIA GUIADO =====
const ABRE=(()=>{
 const CENAS=[{t:'A DANY LEVOU',s:'Awards de 2024: o prêmio é das Bagulhetes. Na plateia, três não bateram palma.',b:'#1c0020',som:'v_missao'},
  {t:'A AUBS PEGOU',s:'Levou o prêmio escondido e não leu a praga: quem rouba de fada vira zumbi.',b:'#140422',som:'z_aubs'},
  {t:'E ELAS VOLTAM',s:'A Corte levanta toda noite. Acenda a fogueira, chame suas irmãs e segure 50 dias.',b:'#0a021a',som:'z_tw'}];
 let n=0,fim=null,toque=0;const e=document.getElementById('abre');
 function mostra(i){n=i;const d=CENAS[i];e.style.background=d.b;e.style.setProperty('--b',d.b);
  e.innerHTML=`<div class="cn" style="background-image:url(ui/cena${i+1}.webp)"></div><div class="som"></div><div class="bars">${CENAS.map((_,k)=>`<i class="${k<i?'pas':k===i?'vai':''}"><u></u></i>`).join('')}</div><div class="cab"><span><img src="${U('l_oculos')}" alt="">@irada</span><button data-x="pula">Pular</button></div><div class="tx"><b class="t4 ct">${d.t}</b><p>${d.s}</p>${i===2?'<button class="bot jogar" data-x="pula">COMEÇAR</button>':''}</div>`;
  if(i<2)new Image().src=`ui/cena${i+2}.webp`;SOM.liga();SOM.toca(d.som,{v:i===1?1.6:1});const u=e.querySelector('.vai u');if(i<2)u.onanimationend=()=>{if(e.className&&n===i)mostra(i+1)}}
 function acaba(){if(!fim)return;const f=fim;fim=null;e.className='';e.innerHTML='';M.viu=1;guarda();f()}
 e.addEventListener('pointerdown',()=>{toque=performance.now();e.classList.add('seg')});for(const t of['pointerup','pointercancel','pointerleave'])e.addEventListener(t,()=>e.classList.remove('seg'));
 e.addEventListener('click',ev=>{ev.stopPropagation();SOM.liga();if(ev.target.closest('[data-x]')){SOM.toca('g_clique');acaba();return}if(performance.now()-toque>450)return;if(VT(ev).x<LW()*.3){if(n)mostra(n-1)}else if(n<2)mostra(n+1)});
 addEventListener('keydown',ev=>{if(!e.className)return;ev.stopImmediatePropagation();if(ev.key==='Escape')acaba();else if(ev.key==='ArrowLeft'){if(n)mostra(n-1)}else if([' ','Enter','ArrowRight'].includes(ev.key)){ev.preventDefault();if(n<2)mostra(n+1);else acaba()}},true);
 return{passa:()=>new Promise(r=>{fim=r;e.className='on';mostra(0)}),get on(){return !!fim}}})();

// ----- primeiro dia guiado: um cartão por vez -----
let GUIA=null;
const PASSO_G={
 anda:()=>{const pc=pcAgora(),st=CTRL.modo==='setas';const te=(x,y,t)=>L.p(`M${x-22},${y-22} h44 v44 h-44z`,'#fff',{w:7})+`<text x="${x}" y="${y+13}" font-family="Anton" font-size="34" text-anchor="middle" fill="#1b0b16">${t}</text>`;
  if(pc)return[te(0,-26,'W')+te(-48,24,'A')+te(0,24,'S')+te(48,24,'D'),'#ff5f9f','ANDE COM W A S D','O mouse mira.'];
  if(st)return[L.p('M-14,18 H-46 V38 L-74,0 L-46,-38 V-18 H-14Z','#fff',{w:7})+L.p('M14,18 H46 V38 L74,0 L46,-38 V-18 H14Z','#fff',{w:7}),'#ff5f9f','ANDE NA SETINHA','O outro lado é a mira.'];
  return['<g transform="translate(-4 4)">'+L.c(0,-18,52,'#1b0b16')+L.c(0,-18,43,'#ff9bd2')+L.c(18,-30,24,'#1b0b16')+L.c(18,-30,17,'#fff')+L.p('M6,70 V-14 C6,-32 30,-32 30,-14 V22 L56,28 C66,32 66,42 64,50 L58,70Z','#e39457',{w:7})+'</g>','#ff5f9f','ARRASTE PRA ANDAR','Em qualquer lugar da tela.']},
 arvore:()=>[P.at(0,60,L.TREES.comum,.84),'#ffe38a','ENCOSTE NA ÁRVORE','Corta sozinha. Junte '+(precoPl('up')-G.pl.up)+'.',1],
 placa:()=>[P.at(0,0,L.log(),2.2),'#38c98a','LEVE PRA PLACA','Pise no UPGRADE com a madeira.'],
 fogo:()=>[P.at(0,40,L.fire(1),1.25),'#5b3f97','JÁ VAI ESCURECER','Fique perto do fogo. Ele cura.'],
 noite:()=>[`<g transform="rotate(20)">${P.at(-20,0,L.BOWS[0][1],1.05)}</g>`+P.at(24,6,L.arrow(),1,-20),'#c4122b','ELA ATIRA SOZINHA','Você foge. Derrube '+G.totN+'.',1],
 fim:()=>[P.at(0,16,L.trofeu(),1.15),'#ffc93c','PRIMEIRA NOITE!','Ganhou 20 moedas. Agora ache o prêmio da Dany.']};
const MAO='<svg id="mao" width="200" height="190" viewBox="-90 -80 200 190" aria-hidden="true"><circle r="58" fill="#ffffff55" stroke="#1b0b16" stroke-width="6"/><g class="dd"><circle r="29" fill="#1b0b16"/><circle r="22" fill="#fff"/><path d="M-11,92 V6 C-11,-14 15,-14 15,6 V46 L44,53 C55,57 56,68 54,78 L50,92Z" fill="#e39457" stroke="#1b0b16" stroke-width="7" stroke-linejoin="round"/></g></svg>';
function guiaPasso(p){const e=$('#guia');GUIA.p=p;GUIA.al=null;GUIA.t=0;const [ic,cor,b,s,bar]=PASSO_G[p]();e.className='on';e.innerHTML=`<i style="background:${cor}"><svg viewBox="-80 -80 160 160" aria-hidden="true">${ic}</svg></i><div><b>${b}</b><span>${s}</span>${bar?'<em><u></u></em>':''}</div>`;$('#pulaG').style.display=p==='fim'?'none':'';if(p!=='anda'&&GUIA.antes)SOM.toca('g_carta',{v:.7});GUIA.antes=p;const m=$('#mao');if(m)m.remove();if(p==='anda'&&CTRL.modo==='dedo'&&!pcAgora())$('#hud').insertAdjacentHTML('beforeend',MAO)}
const guiaBarra=v=>{const u=$('#guia u');if(u)u.style.width=Math.max(0,Math.min(1,v))*100+'%'};
function guiaComeca(){guiaSome();if(!G||G.dia!==1||M.guia||cena!=='mundo')return;GUIA={andou:0,x:L0().x,y:L0().y,antes:null};clearTimeout(fxT);$('#faixa').className='';guiaPasso(G.ups?'fogo':'anda')}
function guiaSome(){GUIA=null;$('#guia').className='';$('#guia').innerHTML='';$('#pulaG').style.display='none';const m=$('#mao');if(m)m.remove()}
function guiaFim(){M.guia=1;guiaSome();guarda();H.t=0;hud(true)}
function guiaAnda(dt){const g=GUIA,l=L0();g.t+=dt;const d=Math.hypot(l.x-g.x,l.y-g.y);g.x=l.x;g.y=l.y;if(d<200)g.andou+=d;
 if(G.noite&&g.p!=='noite'&&g.p!=='fim'){guiaPasso('noite');return}
 // o dia espera a pessoa aprender: só escurece depois do primeiro upgrade
 if(!G.noite&&G.dia===1&&g.p!=='fogo')tempo=Math.min(tempo,DIA_S-40);
 const falta=()=>precoPl('up')-G.pl.up;
 if(g.p==='anda'){if(g.andou>60){const m=$('#mao');if(m)m.remove()}if(g.andou>420)guiaPasso('arvore')}
 else if(g.p==='arvore'){if(G.ups)return guiaPasso('fogo');guiaBarra((G.madeira+G.pl.up)/precoPl('up'));if(G.madeira>=falta())return guiaPasso('placa');if(!g.al||!colhivel(g.al)||g.t>1.5){g.t=0;let m=1e12,a=null;vizinhos(l.x,l.y,1700,(o,q)=>{if(o.t==='arv'&&colhivel(o)){const w=q*(o.tp?4:1);if(w<m){m=w;a=o}}});if(a)g.al=a}}
 else if(g.p==='placa'){g.al={x:BASE.x+PLACA.up.x,y:BASE.y+PLACA.up.y+20,placa:1};if(G.ups)return guiaPasso('fogo');if(G.madeira<falta()&&!G.pl.up)guiaPasso('arvore');else if(G.madeira<1)guiaPasso('arvore')}
 else if(g.p==='fogo'){g.al={x:BASE.x-255,y:BASE.y+190,fogo:1};if(!g.ja){g.ja=1;tempo=Math.max(tempo,DIA_S-20)}}
 else if(g.p==='noite'){if(!G.noite&&G.dia>1){ganha(20);guiaPasso('fim');return}guiaBarra((G.totN-fila.length-Z.length)/G.totN)}
 else if(g.p==='fim'&&g.t>6)guiaFim()}
// anel no chão e seta amarela em cima do que o cartão pede
function guiaChao(){const a=GUIA&&GUIA.al;if(a&&!a.placa)poe('g_anel',a.x,a.y+4)}
function guiaCima(){const a=GUIA&&GUIA.al;if(!a)return;const b=Math.sin(tempoT*6)*12,X=lim(a.x,cam.x-VW/2+120,cam.x+VW/2-120),Y=a.y-(a.placa?130:a.fogo?130:190)+b,yy=lim(Y,cam.y-VH/2+(VH>VW?620:260),cam.y+VH/2-200);
 if(Math.abs(X-a.x)>1||Math.abs(yy-Y)>1){const an=Math.atan2(a.y-60-yy,a.x-X);gira('g_seta',X,yy,an-1.5708)}else poe('g_seta',X,Y)}
