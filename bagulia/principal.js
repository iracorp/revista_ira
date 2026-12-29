'use strict';
// ===== LIGA TUDO =====
let ant=0,acum=0,lento=0,hT=0,msQ=[];
function quadro(t){requestAnimationFrame(quadro);let ms=t-ant;ant=t;if(ms>400)ms=16;const dt=Math.min(.05,ms/1000);
 if(rodando&&!pausado&&!refazendo){passo(dt);if(TS&&cena==='teste')TS.q.push(ms);
  // se o aparelho apertar: primeiro somem as partículas, depois a tela perde um pouco de definição
  lento=lento*.98+(ms>24?1:0)*.02;if(lento>.45&&QUAL.nivel===2){QUAL.nivel=1;QUAL.part=0;lento=0}else if(lento>.45&&QUAL.nivel===1&&cena!=='teste'){QUAL.nivel=0;lento=0;}}
 if(rodando&&G&&T.length&&!refazendo){if(!pausado||t-hT>400)desenha();if(t-hT>150){hT=t;hud();if(G.mapa&&cena==='mundo'&&(miniT=!miniT))minimapa()}}}
let refazendo=false;async function refaz(){if(refazendo)return;refazendo=true;mede();TXT.clear();const l=Object.entries(FEITOS);for(let i=0;i<l.length;i+=10)await Promise.all(l.slice(i,i+10).map(([n,a])=>cria(n,...a)));await criaIcones();refazendo=false}
let rT=0;let lgA=innerWidth;const ajeita=()=>{aplicaU();mede();if(mostraFala.cabe&&$('#fala').className)mostraFala.cabe();H.ct=null;if(ED){ED.id=null;$('#edh').innerHTML='';aplicaCtrl();edPinta()}else if($('#hud').classList.contains('on'))aplicaCtrl();if(rodando&&G&&T.length)hud(true)};
// teclado do celular aberto encolhe a tela: enquanto a pessoa digita, a montagem não muda
const digitando=()=>/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName)&&document.activeElement.type!=='range'&&innerWidth===lgA;
addEventListener('resize',()=>{if(digitando())return;lgA=innerWidth;soltaTudo();aplicaCtrl();clearTimeout(rT);ajeita();rT=setTimeout(ajeita,200)});addEventListener('focusout',()=>setTimeout(()=>{if(!digitando()){lgA=innerWidth;ajeita()}},250));
document.addEventListener('visibilitychange',()=>{if(document.hidden){soltaTudo();if(rodando&&!pausado&&cena!=='teste')ACOES.pausa();if(SOM.ctx)SOM.ctx.suspend()}else if(SOM.ctx)SOM.ctx.resume()});
(async()=>{try{const v=JSON.parse(localStorage.getItem('seumacai_vol')||'null');if(v){SOM.vm=v.mus;SOM.ve=v.efe}else{if(localStorage.getItem('seumacai_mus')==='0')SOM.vm=0;if(localStorage.getItem('seumacai_som')==='0')SOM.ve=0}SOM.mus=SOM.vm>0;SOM.efe=SOM.ve>0;SOM.on=SOM.mus||SOM.efe}catch(e){}le();ESC=.001;mede();try{await Promise.race([Promise.all(['BagTexto','BagForte','BagTitulo10','BagTitulo14','BagTitulo20','BagTitulo30'].map(f=>document.fonts.load('10px '+f))),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 const br=$('#cargaB');await criaZumbis();await criaCenario(v=>br.style.width=v*100+'%');await criaPerigos();await criaMagias();await criaIcones();espera();
 if(DB.atual&&DB.contas[DB.atual]){carrega(DB.atual);menu()}else login();requestAnimationFrame(quadro);window.PRONTO=1;trazChao()})();
