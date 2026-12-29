'use strict';
// ===== REGRAS NOVAS. Pra desligar uma delas, troca o 1 por 0 aqui em cima. =====
const REGRA={tarefa:1,surpresas:1,aviso:1,furia:1,falas:1};
// noite comum mais forte depois da 10
window.NOI=n=>n<=5?1:n<=10?1+.1*(n-5)/5:1.25+Math.min(.25,.025*(n-10));
const TAREFA={junta:50,paga:25};
const SURPRESA={tapete:['TAPETE VERMELHO','Elas vêm correndo.'],cerco:['CERCO','Vêm de três lados.'],apagao:['APAGÃO','A fogueira não cura.'],fas:['FÃ-CLUBE DA CORTE','Skys em dobro, mais fracas.']},SUR_L=Object.keys(SURPRESA);
const temSurpresa=d=>REGRA.surpresas&&d>=6&&d%3===0&&d%10&&d%15?SUR_L[(d/3-2|0)%4]:'';
const FALA={tw:[['Eu sentei na primeira fila','e ninguém me filmou.'],['Tá. Mas a coroa','fica comigo.']],dj:[['Pedido de música só','depois que você cair.'],['Quem desligou','o meu som?']],nick:[['Estamos ao vivo!','Sorria pra perder.'],['Corta! Corta','pro comercial!']],caixa:[['Adivinha','quem me mandou?'],['Tinha o nome de vocês','na etiqueta.']],rainha:[['O prêmio sempre foi meu.','Vocês só seguraram.'],['Tá bom.','Eu bato palma.']]};
const FURIA_S=240;
// ----- tarefa do dia: junta 50 madeiras antes de anoitecer -----
function tarefaPasso(){if(!REGRA.tarefa||cena!=='mundo'||G.noite||GUIA)return;const t=G.tar&&G.tar.d===G.dia?G.tar:(G.tar={d:G.dia,n:0,u:G.madeira,ok:0});if(G.madeira>t.u)t.n+=G.madeira-t.u;t.u=G.madeira;if(!t.ok&&t.n>=TAREFA.junta){t.ok=1;ganha(TAREFA.paga);SOM.toca('v_missao');const l=L0();NUM.push({x:l.x,y:l.y-250,t:1.8,s:'+'+TAREFA.paga,cor:'#ffd968',ic:'moeda'});aviso('Tarefa do dia feita: '+TAREFA.paga+' moedas')}}
// ----- noites com surpresa -----
{const a0=anoitece;anoitece=function(){a0();G.sur='';const s=chefeVem?'':temSurpresa(G.dia);if(!s)return;G.sur=s;const q=horda(G.dia),mais=(k,n)=>{for(let i=0;i<n;i++)fila.splice(R()*fila.length|0,0,k)};
 if(s==='cerco'){const a=R()*6.283;lados=[a,a+2.1,a+4.2];for(const k in q)mais(k,Math.round(q[k]*.4))}if(s==='fas')mais('sky',q.sky);G.totN=fila.length;cartaoSurpresa(s)};
 const n0=nasce;nasce=function(k,x,y,op={}){const s=G&&G.noite&&cena==='mundo'?G.sur:'';if(!s)return n0(k,x,y,op);const o={...op},e=Math.min(1,G.dia/15);if(s==='fas'&&k==='sky')o.vida=(o.vida||1)*.5;o.dano=(o.dano||1)*(1+{tapete:.35,cerco:.4,apagao:.55,fas:.3}[s]*e);const z=n0(k,x,y,o);if(z&&s==='tapete')z.vel*=1.3;return z};
 const am=amanhece;amanhece=function(i){if(G)G.sur='';am(i);if(i)return;avisoTW()}}
const curaFogo=()=>G.sur==='apagao'&&G.noite?0:FOGO[G.fogo].cura;
// ----- dois dias antes da TW, ela é anunciada -----
function avisoTW(){if(!REGRA.aviso||!G||G.dia!==8||venceu('tw'))return;setTimeout(()=>{if(G&&rodando&&G.dia===8&&!G.noite){SOM.toca('v_aviso');cartaoAviso()}},2300)}
// ----- fúria: luta que passa de 4 minutos acaba -----
function furiaPasso(dt){if(!REGRA.furia||!ARENA||!B)return;const A=ARENA;const no=A.des&&A.des.on;if(no&&!Z.length)return;A.tc=(A.tc||0)+dt;if(A.tc<FURIA_S)return;if(no)fimDes();if(!B.furia){B.furia=1;B.ira=1;if(B.escudo){B.escudo=0;for(const o of A.objs){o.hp=0;o.pego=1}}SOM.toca('v_furia');faixa('FÚRIA','Passou de 4 minutos. '+(B.k==='dj'||B.k==='nick'?'Ele perdeu':'Ela perdeu')+' a paciência.',true);tremor=.4}B.dano*=1+.012*dt;for(const z of Z)z.vel=Math.min(420,z.vel*(1+.01*dt))}
const p0_=passo;passo=function(dt){p0_(dt);if(!rodando||!G)return;tarefaPasso();furiaPasso(dt)};
