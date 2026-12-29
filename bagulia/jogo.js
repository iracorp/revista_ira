'use strict';
// ===== ESTADO =====
// M = o que fica pra sempre. G = a partida. T = time na tela. Z = zumbis. B = chefão.
let M=null,G=null,T=[],Z=[],PJ=[],FX=[],AV=[],IT=[],NUM=[],PT=[],B=null,ARENA=null;
let lider=0,rodando=false,cena='mundo',tempo=0,fila=[],spawnAc=0,lados=[0],ultDir={x:1,y:0},tremor=0,invert=0,ACH=[],ACHP=new Map(),PED=new Map(),AJ=[],REPETE=[];
const R=Math.random, dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y), lim=(v,a,b)=>v<a?a:v>b?b:v;
const novaConta=()=>({moedas:0,ganhas:0,recorde:0,irmas:['luany'],armas:{luany:0},roupas:['folha'],roupa:{},lider:'luany',missoes:[],trofeus:[],amuletos:[],chefes:[],partidas:0,zerou:0});
const novaPartida=()=>({dia:1,seed:R()*1e9|0,madeira:0,pedra:0,ferro:0,casa:0,fogo:0,muro:0,muroHp:[],pl:{casa:0,fogo:0,muro:0,up:0},ups:0,c:{},ouro:{},forma:{},fora:{},relogio:0,mapa:0,machado:0,picareta:0,visto:{},pegos:{},venceu:{},marcado:null,vermelhas:0,estrela:null,hpT:{},etiqueta:0,x:0,y:0});
const tem=k=>M.irmas.includes(k), feita=n=>M.missoes.includes(n), venceu=k=>!!G.venceu[k];
const carta=k=>G.c[k]||0, ouro=k=>G.ouro[k]||0;
const vidaMax=()=>100+20*carta('vida')+(G.casa>=3?20:0);
const danoBase=()=>(1+.15*carta('dano'));
const vel=()=>VEL*(1+.1*carta('vel'))*(M.amuletos.includes('salto')?1.1:1)*(T.pressa>0?1.3:1);
const desconto=p=>tem('gaby')?Math.ceil(p*.85):p;
const precoPl=n=>desconto(n==='up'?precoUp(G.ups):n==='casa'?(CASA[G.casa+1]||{}).preco||0:n==='fogo'?(FOGO[G.fogo+1]||{}).preco||0:(MURO[G.muro+1]||{}).preco||0);
const naBase=(x,y,r=760)=>(x-BASE.x)**2+(y-BASE.y)**2<r*r;
const muroMax=()=>MURO[G.muro].hp/8*1.3*(1+.5*carta('muro'))*(tem('gaby')?1.4:1);

// ===== MUNDO: cada pedaço é sorteado só quando alguém chega perto =====
const LAGO=(()=>{const c=centro(0,1);return{x:c.x,y:c.y,a:2500,b:1700}})();
const noLago=(x,y)=>((x-LAGO.x)/LAGO.a)**2+((y-LAGO.y)/LAGO.b)**2<1;
const CASTP={};CASTELOS.forEach(k=>{const c=centro(...CHEFE[k].cel);CASTP[k]={x:c.x,y:c.y}});
const pertoCast=(x,y,r)=>CASTELOS.some(k=>Math.hypot(CASTP[k].x-x,CASTP[k].y-y)<r);
function pedaco(i,j){const id=i+','+j;let l=PED.get(id);if(l)return l;l=[];const r=sorte(G.seed+i*7919+j*104729);
 for(let a=0;a<4;a++)for(let b=0;b<4;b++){const x=(i+(a+.15+r()*.7)/4)*CH,y=(j+(b+.15+r()*.7)/4)*CH,u=r(),v=r(),w=r();if(x<80||y<200||x>MW-80||y>MH-40||naBase(x,y,820)||pertoCast(x,y-100,760)||noLago(x,y)||lugarPerigo(x,y))continue;const k=regiao(x,y);
  if(u<(k===1?.12:.54))l.push({t:'arv',tp:v<.8?0:v<.95?1:2,k,x,y,z:w<.5?0:1,hp:0,dia:-1,bal:0});
  else if(u<(k===1?.55:.63))l.push({t:'pedra',tp:k===1&&v<.4?1:0,x,y,hp:0,dia:-1,bal:0});
  else if(u>.9)l.push({t:'tufo',k,x,y});else if(k===7&&u<.8)l.push({t:'tumba',x,y});else if(k===8&&u<.76)l.push({t:v<.6?'flor':'mel',x,y,dia:-1})}
 for(const o of ACHP.get(id)||[])l.push(o);
 if(PED.size>220)PED.clear();PED.set(id,l);return l}
function espalha(){PERIGOS=[];ACH=[];ACHP.clear();PED.clear();const r=sorte(G.seed^99);let n=0;
 const poeA=(t,x,y,ex={})=>{const o={t,id:t+(n++),x,y,ach:1,...ex};ACH.push(o);const k=(x/CH|0)+','+(y/CH|0);if(!ACHP.has(k))ACHP.set(k,[]);ACHP.get(k).push(o);return o};
 const livre=(min=2000)=>{for(;;){const x=600+r()*(MW-1200),y=800+r()*(MH-1400);if(!naBase(x,y,min)&&!pertoCast(x,y,1100)&&!noLago(x,y))return[x,y]}};
 const perto=(a,b)=>{const g=r()*6.283,d=a+r()*(b-a);return[BASE.x+Math.cos(g)*d*.8,BASE.y+Math.sin(g)*d]};
 for(let i=0;i<9;i++)if(i!==4){const c=centro(i%3,i/3|0);const o=i%2?[c.x+700,c.y+(i===3?2300:900)]:[c.x+(i%3?-1500:1500),c.y+(i<3?1700:-1700)];poeA('espelho',o[0],o[1])}
 for(let i=0;i<6;i++)poeA('bau',...perto(1300,4200));for(let i=0;i<29;i++)poeA('bau',...livre());for(let i=0;i<2;i++)poeA('mala',...perto(1600,4500));for(let i=0;i<8;i++)poeA('mala',...livre());for(let i=0;i<10;i++)poeA('roupa',...livre(3500));
 const s=centro(1,0);for(let i=0;i<3;i++)poeA('veio',s.x+(r()-.5)*6000,s.y+(r()-.5)*7000);
 const fa=['oculos','salto','batom'].filter(a=>!M.amuletos.includes(a));if(fa.length)poeA('amuleto',...livre(5000),{am:fa[0]});
 if(!feita(1))poeA('premio',...perto(2300,3000),{m:1});if(!feita(3))for(let i=0;i<3;i++){const a=r()*2+i*2.1;poeA('jaula',BASE.x+Math.cos(a)*3600,BASE.y+Math.sin(a)*4200,{m:3})}
 if(!feita(5))for(let i=0;i<5;i++)poeA('presente',...perto(3000,7500),{m:5});if(!feita(7))poeA('cobra',...perto(4200,5200),{m:7});espalhaPerigos()}
const missaoAberta=n=>{if(feita(n))return false;if(n===1)return true;if(n===2)return feita(1);if(n===3)return feita(2);if(n===4)return G.dia<=10;if(n===5)return feita(1)&&G.dia>=2;if(n===7)return G.vermelhas>0;const k=CASTELOS.find(k=>CHEFE[k].missao===n);return !!k&&G.dia>=CHEFE[k].dia&&(n!==10||true)};
const missaoAtual=()=>[1,5,2,3,7,4,6,8,9,10].find(missaoAberta);
const visivel=o=>!G.pegos[o.id]&&(!o.m||missaoAberta(o.m));

// ===== COMEÇO =====
function montaTime(){const antes=T;T=M.irmas.map(k=>{const a=antes.find(s=>s.k===k);return a||{k,x:G.x+R()*80-40,y:G.y+60+R()*40,hp:G.hpT[k]??vidaMax(),cd:R(),mcd:0,corte:0,anda:0,esq:0,ferr:0,inv:0,caida:0,giro:R()*6}});
 T.sort((a,b)=>(b.k===M.lider)-(a.k===M.lider));lider=0;while(T[lider]&&T[lider].caida&&lider<T.length-1)lider++;return preparaSprites()}
const PRONTAS={};async function preparaSprites(){for(const s of T){const f=G.forma[s.k]||0,r=M.roupa[s.k]||'folha',id=s.k+f+r;if(!PRONTAS[id])PRONTAS[id]=criaIrma(s.k,f,r);s.sp=await PRONTAS[id]}}
async function comeca(novo){if(novo||!G){G=novaPartida();G.x=BASE.x+60;G.y=BASE.y+40;M.partidas++;T=[]}else T=[];Z=[];PJ=[];FX=[];AV=[];IT=[];NUM=[];PT=[];REPETE=[];MG=[];B=null;ARENA=null;cena='mundo';fila=[];espalha();AJ=[];tempo=0;G.noite=false;invert=0;await montaTime();cam.x=G.x;cam.y=G.y;amanhece(true);rodando=true}
const L0=()=>T[lider];
// a forma nova é desenhada enquanto a pessoa escolhe a carta; na hora é só trocar
const fazForma=(k,f)=>{const r=M.roupa[k]||'folha',id=k+f+r;if(!PRONTAS[id])PRONTAS[id]=criaIrma(k,f,r);return PRONTAS[id]};
function transforma(k){const f=G.forma[k]=(G.forma[k]||0)+1,s=T.find(q=>q.k===k);if(!s)return;s.tr={v:0,id:null,cor:L.LUZ[k]};s.inv=2.5;fazForma(k,f).then(id=>{if(s.tr)s.tr.id=id;else s.sp=id});SOM.toca('tr_'+k)}
function brilho(s,dt){const t=s.tr;t.v+=dt;if(!t.foi&&t.v>.9){if(!t.id){t.v=.9;return}t.foi=1;s.sp=t.id;tremor=.25;FX.push({t:'circ',x:s.x,y:s.y-60,r:460,v:0,T:.5,cor:t.cor},{t:'circ',x:s.x,y:s.y-60,r:280,v:0,T:.4,cor:'#fff'});poof(s.x,s.y,t.cor,16);todosEm(s.x,s.y,420,z=>{if(!z.obj)fere(z,20+G.dia,{emp:1300,de:s})});NUM.push({x:s.x,y:s.y-300,t:1.6,s:NOMES[s.k].toUpperCase()+' '+FORMA[G.forma[s.k]].toUpperCase(),cor:t.cor})}if(t.v>1.5)s.tr=null}
function amanhece(inicio){tempo=0;G.noite=false;fila=[];if(!inicio){G.dia++;SOM.toca('v_dia')}
 for(const z of Z)poof(z.x,z.y,'#cfb6f2',4);Z=[];PJ=[];
 for(const s of T)if(s.caida){s.caida=0;s.hp=vidaMax()*(G.casa>=1?1:.5);const l=L0();s.x=l.x+60;s.y=l.y+40}
 {const i=T.findIndex(s=>s.k===M.lider);if(i>=0&&i!==lider&&!inicio){lider=i;H.t=0}}
 if(G.dia-1>M.recorde)M.recorde=Math.min(50,G.dia-1);if(inicio)M.recorde=Math.max(M.recorde,1);
 if(!inicio&&G.dia>50&&venceu('rainha')){G.dia=50;fimDeJogo=2;return}
 if(G.dia>50)G.dia=50;
 for(let i=0;i<8;i++)G.muroHp[i]=G.muro?muroMax():0;
 AJ=feita(3)?['lenhadora','foguista','construtora','catadora'].slice(0,G.casa<2?0:G.casa<3?2:G.casa<4?3:4).map((k,i)=>({k,x:BASE.x+i*60,y:BASE.y+120,tx:BASE.x,ty:BASE.y,t:0})):[];
 G.estrela=R()<.25&&!inicio?{x:BASE.x+(R()<.5?-1:1)*(2200+R()*2500),y:BASE.y+(R()<.5?-1:1)*(2000+R()*3000)}:null;
 if(!inicio||G.dia===1){let t='DIA '+G.dia,d='';if(vermelha(G.dia)){d='Hoje a noite é vermelha. Se prepara.'}else if(G.dia===10)d='A TW Gigante vem hoje à noite.';else{const k=CASTELOS.find(k=>CHEFE[k].dia===G.dia);if(k&&!venceu(k))d='Castelo liberado: '+CHEFE[k].lugar;else if(G.estrela)d='Caiu uma estrela. Corre antes de anoitecer.'}
  const p=CASTELOS.find(k=>CHEFE[k].prazo===G.dia&&!venceu(k));if(p)d='Último dia pro castelo! Hoje '+CHEFE[p].nome+' invade.';if(G.dia===1&&inicio)d='Encosta nas árvores pra cortar.';faixa(t,d)}
 if(!inicio&&M.trofeus.includes('caixa')){const u=R();if(u<.5){G.madeira+=10;aviso('Presente do dia: 10 madeiras')}else if(u<.8){G.pedra+=5;aviso('Presente do dia: 5 pedras')}else if(u<.95){ganha(30);aviso('Presente do dia: 30 moedas')}else{aviso('Presente do dia: carta dourada!');setTimeout(()=>G&&abreCartas(true),900)}}
 guarda()}
let adianta=0,vazio=0; // adianta: quanto a noite pulou porque o campo ficou vazio
const ONDAS=[[0,.3],[.3,.32],[.58,.38]]; // quando começa e que parte da horda vem
function anoitece(){G.noite=true;tempo=0;G.ondaN=-1;const q=horda(G.dia);fila=[];for(const k in q)for(let i=0;i<q[k];i++)fila.push(k);G.totN=fila.length;for(let i=fila.length-1;i>0;i--){const j=R()*(i+1)|0;[fila[i],fila[j]]=[fila[j],fila[i]]}
 spawnAc=.95;adianta=0;vazio=0;const a=R()*6.283;lados=G.dia<21?[a]:[a,a+Math.PI];if(vermelha(G.dia))lados=[a,a+2.1,a+4.2];chefeVem=quemInvade();SOM.toca(vermelha(G.dia)?'v_vermelha':'v_noite');
 faixa(vermelha(G.dia)?'NOITE VERMELHA':'NOITE '+G.dia,vermelha(G.dia)?'O dobro de zumbis, moeda em dobro':chefeVem?'Alguma coisa grande vem aí':'',vermelha(G.dia))}
let chefeVem=null;const quemInvade=()=>G.dia===10?'tw':CASTELOS.find(k=>CHEFE[k].prazo===G.dia&&!venceu(k))||null;
const noiteDura=()=>vermelha(G.dia)?VERMELHA_S:NOITE_S;
function ganha(n){M.moedas+=n;M.ganhas+=n}
function cumpre(n){if(feita(n))return;M.missoes.push(n);const m=MISSAO[n];if(m.p)ganha(m.p);if(n===3)aviso('Os ajudantes foram liberados. Eles aparecem no Ateliê.');if(n===4&&(M.armas.luany||0)<1)M.armas.luany=1;if(n===5&&!M.roupas.includes('natal'))M.roupas.push('natal');
 if(n===7){M.irmas.push('pedry');M.armas.pedry=M.armas.pedry||0;montaTime();setTimeout(()=>chamaLider('pedry'),3200)}if(n===9){const k=T.map(s=>s.k).reverse().find(k=>(M.armas[k]||0)<3);if(k){M.armas[k]=3;aviso('Arma de diamante pra '+NOMES[k])}}
 SOM.toca('v_missao');cartaz('MISSÃO '+numM(n)+' COMPLETA',m.n,m.t);guarda()}

// ===== ZUMBIS =====
function nasce(k,x,y,op={}){const max=cena==='teste'?80:MAX_ZUMBI;if(Z.length>=max)return null;const b=ZUMBI[k],n=T.filter(Boolean).length,hp=b.vida*vidaMult(G.dia)*(1+VIDA_TIME*(n-1))*(op.vida||1);const z={k,x,y,hp,max:hp,dano:b.dano*danoMult(G.dia)*(op.dano||1),vel:b.vel*(.9+R()*.2)*(M.trofeus.includes('nick')&&naBase(x,y,1400)?.72:1),bate:R(),anda:R()*6,para:0,amor:0,g:op.g||1,esq:0,tiro:1+R()*2,flash:0,jx:0,jy:0};Z.push(z);return z}
function pontoFora(ang){const c=Math.cos(ang),s=Math.sin(ang),w=VW/2+90,h=VH/2+110,k=Math.min(w/Math.max(.001,Math.abs(c)),h/Math.max(.001,Math.abs(s)));return{x:lim(cam.x+c*k,40,MW-40),y:lim(cam.y+s*k,40,MH-40)}}
function poof(x,y,cor,n=6){if(!QUAL.part)return;for(let i=0;i<n&&PT.length<70;i++)PT.push({x,y:y-60,vx:(R()-.5)*420,vy:-R()*320-60,t:.5,cor})}
function numero(x,y,t,cor){if(NUM.length<24)NUM.push({x:x+R()*40-20,y:y-190,t:.7,s:String(t),cor})}
function fere(z,d,opt={}){if(z.morta||z.hp<=0)return;let cor='#fff';if(R()<.1){d*=2;cor='#ffe38a'}if(z.chefe){z.folga=(z.folga||0)-d;if(z.folga<0){const m=Math.min(d,-z.folga);d-=m*.8;z.folga+=m*.8;cor='#9fb0c9'}}d=Math.max(1,Math.round(d));z.hp-=d;if(z.renda>0)elo(z,d);z.flash=.08;numero(z.x,z.y,d,cor);SOM.toca('z_bate',{x:z.x});if(ouro('congela')&&!z.chefe&&R()<.15*ouro('congela'))z.para=Math.max(z.para,1.2);
 if(opt.emp&&!z.chefe){const l=opt.de,a=Math.atan2(z.y-l.y,z.x-l.x);z.jx+=Math.cos(a)*opt.emp;z.jy+=Math.sin(a)*opt.emp}
 if(z.hp<=0){if(z.obj)return;z.morta=1;if(!z.chefe){let m=ZUMBI[z.k].moeda*((vermelha(G.dia)||G.sur)&&G.noite&&cena==='mundo'?2:1)*(z.g>1?6:1);if(z.alvo){m*=3;numero(z.x,z.y-50,'x3','#ffc93c')}if(cena!=='teste')solta1('moeda',z.x,z.y,m);if(R()<.05)solta1('coracao',z.x+30,z.y,20);poof(z.x,z.y,'#a9c08a',5);SOM.toca('z_morre',{x:z.x})}}}
function solta1(t,x,y,v){if(IT.length>70){if(t==='moeda')ganha(v);return}IT.push({t,x,y,v,vy:-200,z:0,vida:25})}
function machuca(s,d){if(s.ref||s.caida||s.inv>0||T.domo>0)return;if(tem('gaby'))d*=.8;if(T.escudo>0){T.escudo-=d;return}s.hp-=d;s.dor=3;s.inv=.12;s.flash=.12;if(s===L0()){tremor=.18;SOM.toca('g_dor');vibra()}if(s.hp<=0){s.hp=0;s.caida=1;poof(s.x,s.y,'#ff9bd2',10);SOM.toca('v_caiu');if(T.every(q=>q.caida)){fimDeJogo=1;return}if(s===L0()){lider=T.findIndex(q=>!q.caida);aviso(NOMES[s.k]+' caiu. Agora você é a '+NOMES[L0().k])}else aviso(NOMES[s.k]+' caiu')}}
const vibra=()=>{try{navigator.vibrate&&navigator.vibrate(18)}catch(e){}};
function perto(x,y,r,f){let m=null,d=r*r;for(const z of Z){if(z.morta||z.amor>0||(f&&f(z)))continue;const q=(z.x-x)**2+(z.y-y)**2;if(q<d){d=q;m=z}}if(B&&!B.morta&&!B.escudo&&!B.some){const q=(B.x-x)**2+(B.y-y)**2;if(q<d*1.0){d=q;m=B}}
 for(const o of OBJ())if(o.hp>0){const q=(o.x-x)**2+(o.y-y)**2;if(q<d&&(!m||q<d*.4)){d=q;m=o}}return m}
const OBJ=()=>ARENA?(ARENA.des&&!ARENA.objs[0]?.extra?VAZIO:ARENA.objs):B&&B.objs?B.objs:VAZIO;const VAZIO=[];
function todosEm(x,y,r,f){for(const z of Z)if(!z.morta&&(z.x-x)**2+(z.y-y)**2<r*r)f(z);if(B&&!B.morta&&!B.escudo&&!B.some&&(B.x-x)**2+(B.y-y)**2<(r+B.r)**2)f(B);for(const o of OBJ())if(o.hp>0&&(o.x-x)**2+(o.y-y)**2<(r+50)**2)f(o)}

function andaZumbis(dt){const n=Z.length;for(let i=0;i<n;i++){const z=Z[i];if(z.morta)continue;z.flash-=dt;z.x+=z.jx*dt;z.y+=z.jy*dt;z.jx*=.88;z.jy*=.88;if(z.para>0){z.para-=dt;continue}
  let a=null,d=1e18;if(z.amor>0){z.amor-=dt;for(const q of Z)if(q!==z&&!q.morta&&!(q.amor>0)){const e=(q.x-z.x)**2+(q.y-z.y)**2;if(e<d){d=e;a=q}}if(z.amor<=0&&z.explode){todosEm(z.x,z.y,170,q=>fere(q,z.explode));FX.push({t:'circ',x:z.x,y:z.y,r:170,v:0,T:.35,cor:'#ff4d6d'});z.explode=0}if(!a)continue}
  else{for(const s of T)if(!s.caida){const e=(s.x-z.x)**2+(s.y-z.y)**2;if(e<d){d=e;a=s}}
   if(T.ref){const e=(T.ref.x-z.x)**2+(T.ref.y-z.y)**2;if(e<81e4&&e*.25<d){d=e;a=T.ref}}}
  if(!a)continue;d=Math.sqrt(d)||1;const dx=(a.x-z.x)/d,dy=(a.y-z.y)/d;z.esq=dx<0?1:0;
  if(d>2400&&cena==='mundo'&&!G.noite&&!z.chefe){z.morta=1;continue} // de dia, quem ficou pra trás desiste
  if(d>2600&&cena==='mundo'&&G.noite){const p=pontoFora(R()*6.283);z.x=p.x;z.y=p.y;continue}
  let seg=null;if(G.muro&&cena==='mundo'&&!z.amor)seg=batMuro(z,dx,dy);
  z.bate-=dt;if(seg!==null){if(z.bate<=0){z.bate=1;G.muroHp[seg]-=z.dano*(G.dia>=31?1.6:1);if(G.muro===3)fere(z,6);}continue}
  if(z.k==='tw'&&!z.amor){z.tiro-=dt;if(d<520&&d>150&&z.tiro<=0){z.tiro=3;PJ.push({t:'coroa',mal:1,x:z.x,y:z.y-70,vx:dx*380,vy:dy*380,dano:z.dano,vida:2,r:46,a:0})}}
  const alc=70*z.g;if(d>alc){let v=z.vel*(z.k==='tw'&&d<330&&!z.amor?.35:1);if(z.lento>0){z.lento-=dt;v*=.4}if(cena==='mundo'&&d>430&&!z.amor)v*=Math.min(2.1,1+(d-430)/260);if(noLago(z.x,z.y)&&cena==='mundo')v*=.6;z.x+=dx*v*dt;z.y+=dy*v*dt;z.anda+=dt*9}else if(z.bate<=0){z.bate=1;if(a.k&&!('max'in a))machuca(a,z.dano);else fere(a,z.dano*4)}
  // não empilhar: empurra a vizinha (só compara com as próximas da lista)
  for(let j=i+1;j<n;j++){const q=Z[j],ex=q.x-z.x,ey=q.y-z.y;if(ex>96||ex<-96||ey>66||ey<-66)continue;const e=Math.abs(ex)+Math.abs(ey)*1.4+.1;if(e<96){const f=(96-e)*.42/e;z.x-=ex*f;z.y-=ey*f;q.x+=ex*f;q.y+=ey*f}}}
 if(Z.some(z=>z.morta))Z=Z.filter(z=>!z.morta)}
const MUROP=[...Array(8)].map((_,i)=>{const a=(i+.5)/8*6.283;return{x:BASE.x+Math.cos(a)*600,y:BASE.y+20+Math.sin(a)*560}});
function batMuro(z,dx,dy){for(let i=0;i<8;i++)if(G.muroHp[i]>0){const m=MUROP[i],ex=m.x-z.x,ey=m.y-z.y;if(ex*ex+ey*ey<105*105&&ex*dx+ey*dy>0)return i}return null}

// ===== IRMÃS =====
const nivel=k=>M.armas[k]||0;
// a mira ajuda um pouco: se tem alguém perto da direção apontada, vai nele
function alvoMira(s,m,r){let a=null,d=r*r;const ve=z=>{if(z.hp<=0||z.morta||z.amor>0||z.some)return;const x=z.x-s.x,y=z.y-s.y,q=x*x+y*y;if(q>=d)return;let e=Math.atan2(y,x)-m;e=Math.atan2(Math.sin(e),Math.cos(e));if(e<.32&&e>-.32){d=q;a=z}};for(const z of Z)ve(z);if(B)ve(B);for(const o of OBJ())ve(o);return a}
// a Dany no time: todas atacam 15% mais rápido
const ritmo=()=>tem('dany')?1.15:1;
function ataca(s,dt){s.cd-=dt*ritmo();const mi=s===L0()?mira():null;const D=IRMAS[s.k],n=nivel(s.k),f=G.forma[s.k]||0,dn=D.dano[n]*danoBase()*FORMA_DANO[f],alc=D.alc*(1+.2*carta('alc'));
 if(s.cd>0)return;const al=s.k==='dany'?D.alcN[n]*(1+.2*carta('alc')):alc;let a=mi===null?null:alvoMira(s,mi,al*1.1);if(!a&&MIRA.on&&s===L0())a={x:s.x+Math.cos(mi)*600,y:s.y-10+Math.sin(mi)*600};if(!a)a=perto(s.x,s.y,al);if(!a)return;s.cd=D.cd*(1-Math.min(.3,R()*.05));s.ferr=0;s.esq=a.x<s.x?1:0;const vezes=ouro('eco')&&R()<.2*ouro('eco')?2:1;
 for(let v=0;v<vezes;v++){const g=()=>golpe(s,a,dn,n,alc);v?REPETE.push({t:.16,f:g}):g()}}
function golpe(s,a,dn,n,alc){const D=IRMAS[s.k],x=s.x,y=s.y-70,ang=Math.atan2(a.y-60-y,a.x-x),mais=ouro('fura')*2;
 if(s.k==='luany'){const q=D.n[n];for(let i=0;i<q;i++){const b=ang+(i-(q-1)/2)*.17;PJ.push({t:s.bolha>0?'bolha':'flecha',x,y,vx:Math.cos(b)*1150,vy:Math.sin(b)*1150,dano:dn*(s.bolha>0?1.5:1),fura:D.fura[n]+mais,vida:alc/1150*1.25,r:58,a:b,h:[]})}SOM.toca('a_luany',{x:s.x})}
 else if(s.k==='cady')espelhada(s.x+(s.esq?-46:46),s.y-66,a,dn,D.n[n]+ouro('fura'))
 else if(s.k==='gaby'){PJ.push({t:'agulha',x,y,vx:Math.cos(ang)*980,vy:Math.sin(ang)*980,dano:dn,fura:D.fura[n]+mais,vida:alc/980*1.4,r:62,a:ang,h:[]});SOM.toca('a_gaby',{x:s.x})}
 else if(s.k==='pedry'){for(let i=0;i<D.n[n];i++){const b=ang+(i-(D.n[n]-1)/2)*.6;PJ.push({t:'cobrinha',x,y,vx:Math.cos(b)*520,vy:Math.sin(b)*520,dano:dn,fura:1,vida:1.9,r:56,a:0,h:[],guia:1})}SOM.toca('a_pedry',{x:s.x})}
 else if(s.k==='dany'){s.canto=(s.canto||0)+1;const al=D.alcN[n]*(1+.2*carta('alc'));ondaSom(s,'som',ang,al,D.larg[n],dn,{emp:450});SOM.toca('a_dany',{x:s.x});
  if(s.canto>=D.bis[n]){s.canto=0;REPETE.push({t:.2,f:()=>ondaSom(s,'bis',ang,al*1.15,D.larg[n]*1.3,dn,{emp:450})})}}}
// raio do espelho: acerta uma e pula pra mais perto dela, sem repetir
function espelhada(x,y,a,dn,q){const h=[],pts=[[x,y]];let z=a;while(z&&h.length<q){h.push(z);pts.push([z.x,z.y-60]);if(!z.hp)break;const w=z,t=h.length*.045-.045;t?REPETE.push({t,f:()=>fere(w,dn)}):fere(w,dn);z=perto(w.x,w.y,360,c=>h.includes(c));if(h.includes(z))z=null}
 FX.push({t:'espelho',pts,x,y,v:0,T:.2+pts.length*.03});SOM.toca('a_cady',{x})}
const naLinha=(x,y,a,al,l,f)=>{const c=Math.cos(a),q=Math.sin(a),na=z=>{const dx=z.x-x,dy=z.y-60-y,p=dx*c+dy*q;return p>-40&&p<al&&Math.abs(-dx*q+dy*c)<l+(z.r||0)*.6};for(const z of Z)if(!z.morta&&na(z))f(z);if(B&&!B.escudo&&!B.some&&na(B))f(B);for(const o of OBJ())if(o.hp>0&&na(o))f(o)};
// o reflexo atira sozinho e puxa as zumbis; a caçada marca uma de cada vez
let caca=4;
function cadyPasso(dt){const r=T.ref;if(r){r.t-=dt;r.cd-=dt;if(r.t<=0){poof(r.x,r.y,'#ff9fcb',8);T.ref=null}else if(r.cd<=0){const a=perto(r.x,r.y,560);if(a){r.cd=.9;r.esq=a.x<r.x?1:0;espelhada(r.x+(r.esq?-46:46),r.y-66,a,r.dano,3)}}}
 if(!tem('cady')||!Z.length)return;caca-=dt;if(caca<=0&&!Z.some(z=>z.alvo)){const l=Z.filter(z=>!z.morta&&!(z.g>1));if(l.length){l[R()*l.length|0].alvo=1;caca=8}}}
// onda da Dany: anda reto, cresce e atravessa todo mundo
function ondaSom(s,t,ang,al,r,dano,o={}){const v=o.v||820;PJ.push({t,x:s.x,y:s.y-65,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v,dano,fura:999,vida:al/v,r:r*.7,r0:r,cresce:r*.6/(al/v),a:ang,h:[],op:o.emp?{emp:o.emp,de:s}:undefined,toca:o.toca,onda:1})}
let tempoT=0;
// ===== MAGIAS =====
function usaMagia(){if(!rodando||pausado)return;let usou=0;for(const s of T){const f=G.forma[s.k]||0;if(!f||s.caida||s.mcd>0)continue;s.mcd=RECARGA[f]-(G.casa>=3?3:0)-(tem('pedry')?3:0);SOM.toca(s.k!=='dany'||ESCOLHA.p_dany?'p_'+s.k:'brilho',{v:usou?.5:1,t:usou*.13});usou++;magia(s,f)}}
window.usaMagia=usaMagia;
// chefona trava, mas depois fica 9 s sem travar de novo
const travaB=t=>{if(B&&!(B.imune>0)){B.para=t;B.imune=t+9}};

// ===== COLETA =====
const golpes=o=>o.t==='arv'?[1,3,5][o.tp]-(G.machado&&o.tp?o.tp:0):o.t==='pedra'?(G.picareta?2:3):o.t==='veio'?4:1;
const colhivel=o=>(o.t==='arv'||o.t==='pedra')?o.dia!==G.dia:o.t==='veio'?!G.pegos[o.id]:false;
function vizinhos(x,y,r,f){const i0=(x-r)/CH|0,i1=(x+r)/CH|0,j0=(y-r)/CH|0,j1=(y+r)/CH|0;for(let i=Math.max(0,i0);i<=i1;i++)for(let j=Math.max(0,j0);j<=j1;j++)for(const o of pedaco(i,j)){const dx=o.x-x,dy=o.y-y;if(dx<r&&dx>-r&&dy<r&&dy>-r)f(o,dx*dx+dy*dy)}}
function colhe(s,dt){if(cena!=='mundo')return;s.busca=(s.busca||0)-dt;if(s.busca<=0||(s.al&&!colhivel(s.al))){s.busca=.2;s.al=null;let d=150*150;vizinhos(s.x,s.y,150,(o,q)=>{if(q<d&&colhivel(o)){d=q;s.al=o}})}
 const o=s.al;if(!o||dist(o,s)>165){s.corte=0;s.ferr=0;return}s.ferr=o.t==='arv'?1:2;s.esq=o.x<s.x?1:0;s.corte+=dt*(1+.25*carta('machado'));if(s.corte<GOLPE_S)return;s.corte=0;o.bal=.25;if(o.hp<=0)o.hp=golpes(o);o.hp--;
 if(o.t==='arv'){SOM.toca('g_corte',{x:o.x});if(o.hp<=0)SOM.toca('g_arvore',{x:o.x});poof(o.x,o.y,'#eab67e',4)}else{SOM.toca('g_pedra',{x:o.x});poof(o.x,o.y,'#d9d4e6',4)}if(o.hp>0)return;o.dia=G.dia;s.busca=0;
 if(o.t==='arv'){const q=[1,4,8][o.tp];G.madeira+=q;G.meia=(G.meia||0)+[.5,1,2][o.tp];const m=Math.floor(G.meia);if(m){G.meia-=m;ganha(m);NUM.push({x:o.x+60,y:o.y-150,t:.9,s:'+'+m,cor:'#ffd968',ic:'moeda'})}NUM.push({x:o.x,y:o.y-190,t:.9,s:'+'+q,cor:'#fff',ic:'toco2'})}
 else if(o.t==='pedra'){const q=o.tp?5:1;G.pedra+=q;ganha(1);NUM.push({x:o.x,y:o.y-120,t:.9,s:'+'+q,cor:'#fff',ic:'brita'})}else{G.pegos[o.id]=1;G.ferro++;NUM.push({x:o.x,y:o.y-120,t:1,s:'+1',cor:'#cfe6ff',ic:'ferro'})}}
function acha(l){ // o que a líder encosta
 vizinhos(l.x,l.y,170,(o,q)=>{if(o.t==='flor'&&o.dia!==G.dia&&q<100*100&&T.some(s=>!s.caida&&s.hp<vidaMax()-5)){o.dia=G.dia;for(const s of T)if(!s.caida)s.hp=Math.min(vidaMax(),s.hp+15);aviso('A flor curou 15 do time');return}
  if(!o.ach||G.pegos[o.id]||!visivel(o)||q>125*125)return;
  if(o.t==='espelho'){if(!G.pegos['v'+o.id]){G.pegos['v'+o.id]=1;aviso('Espelho achado. Agora ele é atalho pra base.');SOM.toca('g_carta')}pertoEsp=o;return}
  if(o.t==='veio')return;if(o.t==='jaula'&&Z.some(z=>dist(z,o)<700)){return}
  if(o.t==='jaula'&&!o.g){o.g=1;for(let i=0;i<3;i++)nasce('sky',o.x+(i-1)*180,o.y-260);aviso('As Skys estão guardando a jaula!');return}
  if(o.t==='premio'&&!o.g){o.g=1;nasce('aubs',o.x+240,o.y-160,{vida:.8});nasce('sky',o.x-240,o.y-200,{vida:.6});aviso('A Aubs não quer devolver!');return}if(o.t==='premio'&&Z.some(z=>dist(z,o)<700))return;
  if((o.t==='bau'||o.t==='mala')&&!o.g&&regiao(o.x,o.y)!==4&&R()<.3&&!G.noite){o.g=1;const k=G.dia>10&&R()<.4?'aubs':'sky';for(let i=0;i<2+(G.dia/15|0);i++){const a=R()*6;nasce(k,o.x+Math.cos(a)*420,o.y+Math.sin(a)*420)}aviso('Emboscada!');return}o.g=1;if(Z.some(z=>dist(z,o)<450)&&o.t!=='cobra')return;
  G.pegos[o.id]=1;SOM.toca('g_bau');poof(o.x,o.y,'#ffe38a',12);const u=R();
  if(o.t==='bau'){o.ab=1;G.pegos[o.id]=2;if(regiao(o.x,o.y)===6&&u<.4){aviso('Essa caixa morde!');machuca(l,15)}else if(u<.6){const m=5+(R()*6|0);ganha(m);aviso('Baú: '+m+' moedas')}else if(u<.85){G.pedra+=3;aviso('Baú: 3 pedras')}else{aviso(u<.95?'Baú: uma carta!':'Baú: carta dourada!');abreCartas(u>=.95)}}
  if(o.t==='mala'){if(u<.4){G.madeira+=10;aviso('Mala: 10 madeiras')}else if(u<.7){G.pedra+=5;aviso('Mala: 5 pedras')}else{G.ferro+=2;aviso('Mala: 2 ferros')}}
  if(o.t==='roupa'){const f=['cristal','mel','neon'].filter(r=>!M.roupas.includes(r));if(f.length&&R()<.5){M.roupas.push(f[0]);cartaz('LOOK NOVO',ROUPAS[f[0]].nome,'Tá no provador')}else{ganha(20);aviso('Roupa repetida: vendeu por 20 moedas')}}
  if(o.t==='amuleto'){M.amuletos.push(o.am);cartaz('AMULETO DA IRA',{oculos:'O óculos dela',salto:'O salto dela',batom:'O batom dela'}[o.am],{oculos:'Setas e baús, pra sempre',salto:'O time anda 10% mais rápido',batom:'A fogueira cura mais'}[o.am])}
  if(o.t==='premio')cumpre(1);if(o.t==='cobra')cumpre(7);if(o.t==='jaula'){const n=ACH.filter(a=>a.t==='jaula'&&!G.pegos[a.id]).length;n?aviso('Faltam '+n+(n>1?' jaulas':' jaula')):cumpre(3)}if(o.t==='presente'){const n=ACH.filter(a=>a.t==='presente'&&!G.pegos[a.id]).length;n?aviso('Faltam '+n+(n>1?' presentes':' presente')):cumpre(5)}})
 if(G.estrela&&dist(l,G.estrela)<140){G.estrela=null;SOM.toca('g_bau');aviso('Pegou a estrela: carta dourada!');abreCartas(true)}
 for(const k of CASTELOS)if(!venceu(k)&&Math.hypot(CASTP[k].x-l.x,CASTP[k].y+70-l.y)<230){if(G.dia<CHEFE[k].dia)dica('Abre no dia '+CHEFE[k].dia);else if(G.noite)dica('De noite o portão fecha');else portao=k}}
let pertoEsp=null,portao=null;

// ===== BASE =====
const PLACA={casa:{x:-255,y:-40,w:200,h:108,n:'CABANA',ic:'c'},fogo:{x:-255,y:310,w:200,h:108,n:'FOGO',ic:'f'},muro:{x:120,y:400,w:200,h:108,n:'MURO',ic:'m'},up:{x:110,y:-330,w:330,h:150,n:'UPGRADE'}};
let naLoja=0;
function base(dt,l){const ox=l.x-BASE.x,oy=l.y-BASE.y;
 for(const k in PLACA){const p=PLACA[k],pr=precoPl(k);if(!pr)continue;if(Math.abs(ox-p.x)<p.w/2+20&&Math.abs(oy-p.y)<p.h/2+20&&G.madeira>0){G.dep=(G.dep||0)+dt*Math.max(22,pr/1.6);while(G.dep>=1&&G.madeira>0&&G.pl[k]<pr){G.dep--;G.madeira--;G.pl[k]++}if(G.pl[k]>=pr){G.pl[k]=0;G.dep=0;SOM.toca('g_compra');
   if(k==='up'){G.ups++;abreCartas(G.ups%3===0)}else{G[k]++;if(k==='casa'){for(const s of T)if(!s.caida)s.hp=Math.min(vidaMax(),s.hp+20);cartaz(CASA[G.casa].nome.toUpperCase(),'Nível '+(G.casa+1),CASA[G.casa].diz);if(G.casa===2)cumpre(2)}if(k==='muro')for(let i=0;i<8;i++)G.muroHp[i]=muroMax();if(k==='fogo')aviso('Fogueira nova: cura '+FOGO[G.fogo].cura+' por segundo');poof(l.x,l.y,'#ffe38a',12)}}}}
 const naPl=Math.abs(ox-330)<130&&Math.abs(oy-150)<75;if(naPl){naLoja+=dt;if(naLoja>.45&&naLoja<90&&!(GUIA&&GUIA.p!=='noite'&&GUIA.p!=='fim')){naLoja=100;abreLoja('construir')}}else naLoja=0;
 const fx=BASE.x-255,fy=BASE.y+180,cura=(curaFogo()+(M.amuletos.includes('batom')&&G.sur!=='apagao'?1:0))*(1+.3*carta('fogo'))*(AJ.some(a=>a.k==='foguista')?1.5:1);for(const s of T)if(!s.caida&&s.dor<=0&&s.hp<vidaMax()&&Math.hypot(s.x-fx,s.y-fy)<330)s.hp=Math.min(vidaMax(),s.hp+cura*dt);
 if(G.casa>=4){G.torre=(G.torre||0)-dt;if(G.torre<=0){const z=perto(BASE.x,BASE.y,900);if(z){G.torre=.7;const x=BASE.x-255,y=BASE.y-330,a=Math.atan2(z.y-60-y,z.x-x);PJ.push({t:'flecha',x,y,vx:Math.cos(a)*1100,vy:Math.sin(a)*1100,dano:14+G.dia*.6,fura:1,vida:1.1,r:55,a,h:[]})}}}
 if(M.trofeus.includes('dj')&&G.noite){G.som=(G.som||0)-dt;if(G.som<=0&&Z.some(z=>naBase(z.x,z.y,700))){G.som=8;FX.push({t:'circ',x:BASE.x,y:BASE.y,r:720,v:0,T:.5,cor:'#38e08a'});for(const z of Z)if(naBase(z.x,z.y,720)){const a=Math.atan2(z.y-BASE.y,z.x-BASE.x);z.jx+=Math.cos(a)*1600;z.jy+=Math.sin(a)*1600}SOM.toca('g_bomba')}}}
function ajudantes(dt){for(const a of AJ){a.t-=dt;const d=Math.hypot(a.tx-a.x,a.ty-a.y);if(d>12){a.x+=(a.tx-a.x)/d*190*dt;a.y+=(a.ty-a.y)/d*190*dt;a.an=(a.an||0)+dt*9}else if(a.t<=0){a.t=2+R()*2;const lo={lenhadora:[[640,-300],[620,300],[-640,300],[-620,-350]],foguista:[[-330,190],[-180,200]],construtora:[[-120,-160],[400,-100],[300,420]],catadora:[[0,300],[250,0],[-200,0],[100,-200]]}[a.k];const p=lo[R()*lo.length|0];a.tx=BASE.x+p[0];a.ty=BASE.y+p[1];
   if(a.k==='lenhadora'){G.madeira+=1;NUM.push({x:a.x,y:a.y-150,t:.8,s:'+1',cor:'#fff',ic:'toco2'})}if(a.k==='construtora'&&G.muro)for(let i=0;i<8;i++)G.muroHp[i]=Math.min(muroMax(),Math.max(0,G.muroHp[i])+muroMax()*.12)}}}

// ===== CADA INSTANTE =====
let dicaT='';const dica=t=>dicaT=t;let vistoT=0;
function passo(dt){if(!rodando||!G)return;tempo+=dt;tempoT+=dt;if(T.pressa>0)T.pressa-=dt;cadyPasso(dt);dicaT='';pertoEsp=null;portao=null;
 const l=L0();if(!l)return;let d=direcao();if(BOT)d=BOT(dt)||d;if(invert>0){invert-=dt;d={x:-d.x,y:-d.y}}
 if(l.preso>0){l.preso-=dt;d={x:0,y:0}}
 let v=vel();if(cena==='mundo'&&noLago(l.x,l.y))v*=.62;if(l.mel>0){l.mel-=dt;v*=.45}
 l.andando=!!(d.x||d.y);if(l.andando){ultDir=d;l.x+=d.x*v*dt;l.y+=d.y*v*dt;l.anda+=dt*11;if(!l.ferr&&Math.abs(d.x)>.2&&!MIRA.on)l.esq=d.x<0?1:0}if(MIRA.on||(MIRA.mouse&&(Z.length||B)&&!l.ferr))l.esq=Math.cos(mira())<0?1:0;
 // as outras seguem em volta
 const calmo=!Z.length&&!B;let ord=0;for(let i=0;i<T.length;i++){const s=T[i];s.inv-=dt;s.dor=(s.dor||0)-dt;s.flash-=dt;s.mcd-=dt;s.bolha=(s.bolha||0)-dt;if(s.tr)brilho(s,dt);if(s.caida||s===l)continue;const a=[[-245,60],[245,60],[-138,235],[140,240]][ord++%4];let tx=l.x+a[0],ty=l.y+a[1];if(ARENA&&ARENA.des&&ARENA.des.on&&(!Z.length||ARENA.k==='rainha'))[tx,ty]=filaDes(ord-1);
  if(calmo&&cena==='mundo'&&!l.andando){s.bt=(s.bt||0)-dt;if(s.bt<=0||(s.bo&&!colhivel(s.bo))){s.bt=.5;s.bo=null;let m=1e9;vizinhos(l.x,l.y,430,(o,q)=>{if(colhivel(o)&&q<m&&!T.some(w=>w!==s&&(w.bo===o||w.al===o))){m=q;s.bo=o}})}if(s.bo){tx=s.bo.x+(s.x<s.bo.x?-95:95);ty=s.bo.y+12}}
  const dx=tx-s.x,dy=ty-s.y,q=Math.hypot(dx,dy);if(q>2200){s.x=tx;s.y=ty}else if(q>22){const w=Math.min(v*1.18,q*5);s.x+=dx/q*w*dt;s.y+=dy/q*w*dt;s.anda+=dt*11;s.andando=true;if(!s.ferr&&Math.abs(dx)>20)s.esq=dx<0?1:0}else s.andando=false}
 for(const s of T){if(s.caida)continue;limita(s);const amea=Z.length||B||OBJ().length?perto(s.x,s.y,640):null;if(amea||cena!=='mundo'){s.ferr=0;s.corte=0}else colhe(s,dt);ataca(s,dt)}
 T.escudo=Math.max(0,(T.escudo||0));T.domo=Math.max(0,(T.domo||0)-dt);if(T.domo>0)todosEm(l.x,l.y,230,z=>{if((z.dm||0)<tempoT){z.dm=tempoT+.5;fere(z,12+G.dia)}});
 for(const r of REPETE)if((r.t-=dt)<=0)r.f();REPETE=REPETE.filter(r=>r.t>0);
 magiasPasso(dt);andaZumbis(dt);projeteis(dt);efeitos(dt);if(B)chefao(dt);
 itens(dt,l);
 if(cena==='mundo'){acha(l);passoPerigos(dt,l);if(naBase(l.x,l.y,1000))base(dt,l);else naLoja=0;ajudantes(dt);relogioDoDia(dt);if(GUIA)guiaAnda(dt);
  if((vistoT-=dt)<0){vistoT=.4;const i=l.x/1080|0,j=l.y/1080|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)G.visto[(i+a)+','+(j+b)]=1}}
 else if(cena==='castelo')passoCastelo(dt);else if(cena==='teste')passoTeste(dt);
 cam.x+=(l.x+ultDir.x*(l.andando?70:0)-cam.x)*Math.min(1,dt*7);cam.y+=(l.y-60+ultDir.y*(l.andando?90:0)-cam.y)*Math.min(1,dt*7);if(cena==='mundo'){cam.x=lim(cam.x,VW/2,MW-VW/2);cam.y=lim(cam.y,VH/2,MH-VH/2)}else if(cena==='castelo'){cam.x=VW>=AW?AW/2:lim(cam.x,VW/2,AW-VW/2);cam.y=VH>=AH+120?AH/2:lim(cam.y,VH/2-120,AH-VH/2)}tremor-=dt;
 if(fimDeJogo){const f=fimDeJogo;fimDeJogo=0;if(f===2)final();else if(cena==='castelo')sai(false);else if(cena==='mundo')perdeu()}}
let fimDeJogo=0;
function limita(s){if(cena==='mundo'||cena==='teste'){s.x=lim(s.x,60,MW-60);s.y=lim(s.y,170,MH-40);if(cena==='mundo')vizinhos(s.x,s.y,90,(o,q)=>{const r=o.t==='arv'?(o.dia===G.dia?0:34):o.t==='pedra'?(o.dia===G.dia?0:72):o.t==='tumba'?38:0;if(r&&q<r*r&&q>0){const e=Math.sqrt(q);s.x=o.x-(o.x-s.x)/e*r;s.y=o.y-(o.y-s.y)/e*r}if(o.t==='mel'&&q<4900&&s===L0())s.mel=.15})}
 else{s.x=lim(s.x,150,AW-150);s.y=lim(s.y,440,AH-60);for(const c of ARENA.blocos){const dx=s.x-c.x,dy=(s.y-c.y)*1.5,e=Math.hypot(dx,dy);if(e<c.r&&e>0){s.x=c.x+dx/e*c.r;s.y=c.y+dy/e*c.r/1.5}}}}
function relogioDoDia(dt){if(!G.noite){if(tempo>=DIA_S)anoitece();return}const D=noiteDura(),tt=G.totN,ag=tempo+adianta,o=ONDAS.findIndex(w=>ag<D*(w[0]+.13)&&ag>=D*w[0]);if(o<0&&fila.length&&!Z.length&&!B){vazio+=dt;const w=ONDAS.find(w=>D*w[0]>ag);if(vazio>1.2&&w){vazio=0;adianta=D*w[0]-tempo}}else if(!fila.length&&!Z.length&&!B){vazio+=dt;if(chefeVem&&vazio>1.2&&tempo>4){vazio=0;tempo=Math.max(tempo,D*.75+.01)}else if(!chefeVem&&vazio>2.2&&tempo>4&&tempo<D){tempo=D;if(!GUIA)aviso('Derrubou todas! Amanheceu mais cedo')}}else vazio=0;if(o>=0){if(G.ondaN!==o){G.ondaN=o;if(o&&fila.length)lados=lados.map(()=>R()*6.283);if(o===2&&fila.length)aviso('Última onda!')}spawnAc+=dt*tt*ONDAS[o][1]/(D*.13)}while(spawnAc>=1){spawnAc--;if(fila.length&&Z.length<MAX_ZUMBI){const p=pontoFora(lados[R()*lados.length|0]+(R()-.5)*1.1);nasce(fila.pop(),p.x,p.y)}else if(fila.length)spawnAc=0}
 if(chefeVem&&tempo>D*.75){const p=pontoFora(lados[0]);chamaChefe(chefeVem,p.x,p.y,true);chefeVem=null}
 if(tempo>=D&&!B&&!chefeVem){if(vermelha(G.dia)){G.vermelhas++;aviso('Sobreviveu à noite vermelha: carta dourada!');amanhece();if(G)setTimeout(()=>G&&abreCartas(true),1200)}else amanhece()}}
function projeteis(dt){let mor=0;for(const p of PJ){p.vida-=dt;if(p.vida<=0){p.fim=1;mor=1;if(p.volta&&!p.voltou){p.voltou=1;p.fim=0;p.vida=1.6;p.h=[]}else{if(p.cai)p.cai(p);continue}}
  if(p.voltou&&B){const a=Math.atan2(B.y-80-p.y,B.x-p.x);p.vx=Math.cos(a)*620;p.vy=Math.sin(a)*620;if(Math.hypot(B.x-p.x,B.y-80-p.y)<60){p.fim=1;mor=1}}
  if(p.guia){p.g=(p.g||0)-dt;if(p.g<=0||!p.al||p.al.hp<=0){p.g=.2;p.al=perto(p.x,p.y,700)}if(p.al){const a=Math.atan2(p.al.y-50-p.y,p.al.x-p.x),v=560;p.vx+=(Math.cos(a)*v-p.vx)*dt*7;p.vy+=(Math.sin(a)*v-p.vy)*dt*7}}
  p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.cresce)p.r+=p.cresce*dt;if(p.mal){p.a+=dt*9;for(const s of T)if(!s.caida&&(!p.h||!p.h.includes(s))&&Math.abs(s.x-p.x)<p.r&&Math.abs(s.y-70-p.y)<p.r+26){machuca(s,p.dano);if(p.acerta)p.acerta(s,p);if(p.volta){(p.h=p.h||[]).push(s)}else{p.fim=1;mor=1}break}continue}
  const bate=z=>{if(z.hp<=0||p.fim||p.h.includes(z))return;const r=p.r*(z.g||1)+(z.r||0)*.7;if(Math.abs(z.x-p.x)<r&&Math.abs(z.y-65*(z.g||1)-p.y)<r+22){p.h.push(z);fere(z,p.dano,p.op);if(p.toca)p.toca(z);if(p.h.length>=p.fura){p.fim=1;mor=1}}};
  for(const z of Z)if(!(z.amor>0))bate(z);if(B&&!B.escudo&&!B.some)bate(B);for(const o of OBJ())bate(o)}
 if(mor)PJ=PJ.filter(p=>!p.fim);if(PJ.length>140)PJ.splice(0,PJ.length-140)}
function efeitos(dt){for(const f of FX){f.v+=dt;if(f.t==='raio'){f.a+=f.w*dt;if(f.de){f.x=f.de.x;f.y=f.de.y-60}f.tk-=dt;if(f.tk<=0){f.tk=.22;const c=Math.cos(f.a),q=Math.sin(f.a);const na=(z,l)=>{const dx=z.x-f.x,dy=z.y-60-f.y,p=dx*c+dy*q;return p>0&&p<1500&&Math.abs(-dx*q+dy*c)<l};if(f.mal){for(const s of T)if(!s.caida&&na(s,44))machuca(s,f.d)}else{for(const z of Z)if(na(z,75))fere(z,f.d);if(B&&!B.escudo&&!B.some&&na(B,150))fere(B,f.d);for(const o of OBJ())if(o.hp>0&&na(o,80))fere(o,f.d)}}}}
 FX=FX.filter(f=>f.v<f.T);
 for(const a of AV){a.t-=dt;if(a.t<=0&&!a.fim){a.fim=1;if(a.dano)for(const s of T)if(!s.caida&&((s.x-a.x)**2+((s.y-a.y)*1.5)**2)<a.r*a.r){machuca(s,a.dano);if(a.acerta)a.acerta(s)}if(a.f)a.f(a);if(!a.mudo){FX.push({t:'circ',x:a.x,y:a.y,r:a.r,v:0,T:.3,cor:a.cor||'#ff3355',ch:1});SOM.toca('g_bomba')}}}AV=AV.filter(a=>!a.fim);
 for(const n of NUM){n.t-=dt;n.y-=dt*90}if(NUM.length&&NUM[0].t<=0)NUM=NUM.filter(n=>n.t>0);
 for(const p of PT){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=900*dt}if(PT.length&&PT[0].t<=0)PT=PT.filter(p=>p.t>0)}
function itens(dt,l){const ima=170*(1+.6*carta('ima'));const cat=AJ.some(a=>a.k==='catadora');let m=0;for(const i of IT){i.vida-=dt;if(i.z>0||i.vy<0){i.z-=i.vy*dt;i.vy+=900*dt;if(i.z<0)i.z=0}const dx=l.x-i.x,dy=l.y-30-i.y,d=Math.hypot(dx,dy);if(d<ima||i.vai||(cat&&naBase(i.x,i.y,900))){i.vai=1;const v=Math.max(500,1000-d);i.x+=dx/d*v*dt;i.y+=dy/d*v*dt}if(d<60){i.vida=0;if(i.t==='moeda'){ganha(i.v);SOM.toca('g_moeda')}else for(const s of T)if(!s.caida)s.hp=Math.min(vidaMax(),s.hp+i.v)}if(i.vida<=0)m=1}if(m)IT=IT.filter(i=>i.vida>0)}
function perdeu(){rodando=false;const d=G.dia;M.recorde=Math.max(M.recorde,d-1,1);G=null;guarda();setTimeout(()=>telaPerdeu(d),900)}
function final(){rodando=false;cumpre(10);M.zerou=1;M.recorde=50;const p=M.partidas;G=null;guarda();telaFinal(p)}
let pausado=false,BOT=null;
