'use strict';
// ===== DESENHA A TELA =====
const LISTA=[];let nNoite=0;const NEVOA=document.createElement('canvas');NEVOA.width=90;NEVOA.height=160;let nevTipo='';
function fazNevoa(t){if(nevTipo===t)return;nevTipo=t;const g=NEVOA.getContext('2d');g.clearRect(0,0,90,160);const q=g.createRadialGradient(45,80,14,45,80,92);const c=t==='v'?['90,0,24','42,0,14']:['20,12,60','10,6,34'];q.addColorStop(0,`rgba(${c[0]},${t==='v'?.22:.28})`);q.addColorStop(.45,`rgba(${c[0]},.5)`);q.addColorStop(1,`rgba(${c[1]},.9)`);g.fillStyle=q;g.fillRect(0,0,90,160)}
function elipse(x,y,a,b,cor){cx.fillStyle=cor;cx.beginPath();cx.ellipse(px(x),py(y),a*ESC,b*ESC,0,0,6.2832);cx.fill()}
function caixaR(x,y,w,h,r,cor){cx.fillStyle=cor;cx.beginPath();const X=px(x),Y=py(y);w*=ESC;h*=ESC;r*=ESC;cx.moveTo(X+r,Y);cx.arcTo(X+w,Y,X+w,Y+h,r);cx.arcTo(X+w,Y+h,X,Y+h,r);cx.arcTo(X,Y+h,X,Y,r);cx.arcTo(X,Y,X+w,Y,r);cx.fill()}
function chao(){const x0=cam.x-VW/2,x1=cam.x+VW/2,y0=cam.y-VH/2,y1=cam.y+VH/2;cx.fillStyle='#8fe0b0';cx.fillRect(0,0,tela.width,tela.height);
 for(let k=0;k<9;k++){const q=QUADS[k];if(Math.max(q[1][0],q[2][0])<x0||Math.min(q[0][0],q[3][0])>x1||Math.max(q[2][1],q[3][1])<y0||Math.min(q[0][1],q[1][1])>y1)continue;cx.fillStyle=REG[k][1];cx.beginPath();q.forEach((p,i)=>i?cx.lineTo(px(p[0]),py(p[1])):cx.moveTo(px(p[0]),py(p[1])));cx.closePath();cx.fill();cx.strokeStyle=REG[k][1];cx.lineWidth=2;cx.stroke()}
 if(Math.abs(LAGO.x-cam.x)<LAGO.a+VW/2&&Math.abs(LAGO.y-cam.y)<LAGO.b+VH/2){elipse(LAGO.x,LAGO.y,LAGO.a+40,LAGO.b+40,'#3fa597');elipse(LAGO.x,LAGO.y,LAGO.a,LAGO.b,'#bff0ff');elipse(LAGO.x-300,LAGO.y-500,LAGO.a*.5,LAGO.b*.25,'#dcf8ff')}
 if(Math.abs(BASE.x-cam.x)<900+VW/2&&Math.abs(BASE.y-cam.y)<900+VH/2){elipse(BASE.x,BASE.y,860,800,'#a4ebc1');elipse(BASE.x+20,BASE.y-10,640,590,'#bdf3d2')}}
function placas(){for(const k in PLACA){const p=PLACA[k],pr=precoPl(k);if(!pr)continue;const x=BASE.x+p.x-p.w/2,y=BASE.y+p.y-p.h/2,g=k==='up',oro=g&&(G.ups+1)%3===0,v=G.pl[k]/pr;caixaR(x-6,y-6,p.w+12,p.h+12,28,'rgba(27,11,22,.5)');caixaR(x,y,p.w,p.h,22,oro?'#b97d14':g?'#8a2a68':'#0b6b50');if(v>0){cx.save();cx.beginPath();cx.rect(px(x),py(y),p.w*v*ESC,p.h*ESC);cx.clip();caixaR(x,y,p.w,p.h,22,oro?'#ffc93c':g?'#f45fb6':'#12a377');cx.restore()}
  const X=BASE.x+p.x,Y=BASE.y+p.y;poeTxt(oro?'BRILHAR':p.n,X,Y-(g?22:18),'#fff',g?58:36);poe('toco2',X-(g?48:44),Y+(g?42:28));poeTxt(G.pl[k]+'/'+pr,X+(g?36:28),Y+(g?42:28),'#fff',g?38:30)}
 const lx=BASE.x+330,ly=BASE.y+150;elipse(lx,ly+8,138,82,'rgba(27,11,22,.5)');elipse(lx,ly,128,72,'#ffc93c');elipse(lx,ly,106,56,'#ffe38a');poeTxt('LOJA',lx,ly+2,'#fff',56);
 const fx=BASE.x-255,fy=BASE.y+180;elipse(fx,fy-10,330,240,'rgba(255,150,60,.13)');elipse(fx,fy-10,170,120,'rgba(255,217,79,.2)')}
// a boneca nova é desenhada em bonecas.js
const sprIrmaVelha=s=>s.sp+(s.ferr&&s.corte>0?(s.ferr===1?(s.corte>GOLPE_S*.6?' n':' m'):(s.corte>GOLPE_S*.6?' q':' p')):s.andando?ANIM[1+((s.anda|0)&1)]:'')+(s.esq?'<':'');
const pulo=a=>-Math.abs(Math.sin(a))*13;
function desenhaObj(o){const t=o.t;if(t==='arv'){if(o.dia===G.dia)return poe('toco',o.x,o.y);const b=o.bal>0?Math.sin(o.bal*60)*8:0;if(o.bal>0)o.bal-=.016;poe(o.tp===1?'roxa':o.tp===2?'ouro':'arv'+o.k+o.z,o.x+b,o.y)}
 else if(t==='pedra'){if(o.dia===G.dia)return;const b=o.bal>0?Math.sin(o.bal*60)*6:0;if(o.bal>0)o.bal-=.016;poe(o.tp?'cristal':'pedra',o.x+b,o.y)}
 else if(t==='tumba')poe('tumba',o.x,o.y);else if(t==='flor'){if(o.dia!==G.dia)poe('flor',o.x,o.y)}
 else if(o.ach){if(t==='bau'&&G.pegos[o.id])return poe('bau2',o.x,o.y);if(!visivel(o))return;poe(t==='amuleto'?'oculos':t,o.x,o.y+(t==='amuleto'?Math.sin(tempoT*3)*8:0));if(t!=='espelho'&&t!=='veio')halo(o.x,o.y-(t==='roupa'?200:150))}}
function halo(x,y){const b=Math.sin(tempoT*5)*9;cx.fillStyle='#1b0b16';cx.beginPath();const X=px(x),Y=py(y+b),u=ESC;cx.moveTo(X,Y+30*u);cx.lineTo(X-30*u,Y-10*u);cx.lineTo(X+30*u,Y-10*u);cx.fill();cx.fillStyle='#ffc93c';cx.beginPath();cx.moveTo(X,Y+20*u);cx.lineTo(X-20*u,Y-5*u);cx.lineTo(X+20*u,Y-5*u);cx.fill()}
function desenha(){const treme=tremor>0?tremor*34:0,cxx=cam.x,cyy=cam.y;if(treme){cam.x+=(R()-.5)*treme;cam.y+=(R()-.5)*treme}
 LISTA.length=0;const add=(y,f,o)=>LISTA.push({y,f,o});
 if(cena==='castelo'){cx.fillStyle='#120818';cx.fillRect(0,0,tela.width,tela.height);const f=IMG[ARENA.k==='rainha'&&ARENA.des&&ARENA.des.on?'sala_lago':'sala_'+ARENA.k];if(f)cx.drawImage(f,Math.round(px(0)),Math.round(py(0)));desChao();desLista(add)}
 else{chao();if(cena==='mundo')perigosChao();const i0=Math.max(0,(cam.x-VW/2-160)/CH|0),i1=Math.min(27,(cam.x+VW/2+160)/CH|0),j0=Math.max(0,(cam.y-VH/2-60)/CH|0),j1=Math.min(37,(cam.y+VH/2+300)/CH|0),x0=cam.x-VW/2-170,x1=cam.x+VW/2+170,y0=cam.y-VH/2-20,y1=cam.y+VH/2+320;
  if(cena==='mundo'&&Math.abs(BASE.x-cam.x)<900+VW/2&&Math.abs(BASE.y-cam.y)<900+VH/2){placas();add(BASE.y-150,1,['tenda'+G.casa,BASE.x-255,BASE.y-150]);add(BASE.y+30,1,['loja',BASE.x+330,BASE.y+30]);add(BASE.y+180,1,['fogo'+G.fogo+((tempoT*7|0)&1),BASE.x-255,BASE.y+180]);if(G.muro)for(let i=0;i<8;i++)if(G.muroHp[i]>0)add(MUROP[i].y,3,i);for(const a of AJ)add(a.y,1,['aj_'+a.k,a.x,a.y+pulo(a.an||0)])}
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)for(const o of pedaco(i,j)){if(o.x<x0||o.x>x1||o.y<y0||o.y>y1)continue;if(o.t==='tufo')poe('tufo'+o.k,o.x,o.y);else if(o.t==='mel')poe('mel',o.x,o.y);else add(o.y,2,o)}
  if(cena==='mundo'){perigosLista(add);for(const k of CASTELOS){const c=CASTP[k];if(Math.abs(c.x-cam.x)<VW/2+600&&Math.abs(c.y-cam.y)<VH/2+800)add(c.y,1,['cast_'+k,c.x,c.y])}if(G.vermelhas&&!feita(7)){const o=ACH.find(a=>a.t==='cobra'&&!G.pegos[a.id]);if(o){const n=Math.hypot(o.x-BASE.x,o.y-BASE.y)/330|0;for(let i=2;i<n;i++){const v=i/n,x=BASE.x+(o.x-BASE.x)*v+Math.sin(i*1.7)*90,y=BASE.y+(o.y-BASE.y)*v;if(Math.abs(x-cam.x)<VW/2+60&&Math.abs(y-cam.y)<VH/2+60)add(y,1,['cobrinha',x,y+Math.sin(tempoT*4+i)*6])}}}if(G.estrela)add(G.estrela.y,1,['estrela',G.estrela.x,G.estrela.y])}
  if(B&&B.objs)for(const o of B.objs)if(o.hp>0)add(o.y,8,()=>{sombra(o.x,o.y,80);fig('colmeia1',o.x,o.y);if(o.hp<o.max)vidaP(o.x,o.y-240,34,o.hp/o.max,'#ffc93c')})}
 for(const q of POCAS)fig('poca',q.x,q.y);magiasChao();if(GUIA)guiaChao();
 for(const a of AV)desAV(a);
 for(const z of Z)add(z.y,4,z);for(const s of T)if(!s.engolida)add(s.y,5,s);if(B){add(B.y,6,B);if(B.falsas)for(const f of B.falsas)add(f.y,7,f)}
 LISTA.sort((a,b)=>a.y-b.y);
 for(const e of LISTA){const o=e.o;if(e.f===2)desenhaObj(o);else if(e.f===8)o();else if(e.f===7)fig('caixa',o.x,o.y,tempoT*12);else if(e.f===1)poe(o[0],o[1],o[2]);else if(e.f===3){poe('muro'+G.muro,MUROP[o].x,MUROP[o].y);if(G.muroHp[o]<muroMax()*.98)barra(MUROP[o].x,MUROP[o].y-110,100,G.muroHp[o]/muroMax(),'#38e08a',14)}
  else if(e.f===4)desZumbi(o);
  else if(e.f===5)desIrma(o);
  else if(e.f===6)desChefe(o)}
 if(TS&&TS.bs&&cena==='teste')for(const b of TS.bs)fig(b.k==='tw'?'twg':b.k,b.x,b.y,tempoT*12+b.a*3);
 if(cena==='mundo')perigosCima();
 for(const i of IT)poe(i.t,i.x,i.y-26-i.z);
 for(const p of PJ)desPJ(p);
 if(T.ref)desRef(T.ref);
 for(const f of FX)desFX(f);
 if(QUAL.part)for(const p of PT){cx.fillStyle=p.cor;const q=14*ESC|0;cx.fillRect(px(p.x)|0,py(p.y)|0,q,q)}
 if(T.domo>0||T.escudo>0){const l=L0(),r=T.domo>0?330:300;cx.globalAlpha=.10;elipse(l.x,l.y-20,r,r*.72,'#8fd4ff');cx.globalAlpha=T.domo>0?.95:.55;anelP(l.x,l.y-20,r,r*.72,'#8fd4ff',2);anelP(l.x,l.y-20,r-8,r*.72-6,'#ffffff');cx.globalAlpha=1}
 // escurece devagar no fim do dia e clareia no amanhecer
 if(cena==='mundo'){const alvo=G.noite?1:tempo>DIA_S-12?(tempo-DIA_S+12)/12*.85:0;nNoite+=(alvo-nNoite)*.06;if(nNoite>.02)noiteG(nNoite)}
 if(MG.length){magiasBrilho();magiasCima()}
 for(const n of NUM){const s=txt(n.s,n.cor,n.ic?48:42);cx.globalAlpha=Math.min(1,n.t*4);const X=px(n.x)-s.width/2|0,Y=py(n.y)|0;if(n.ic&&SP[n.ic]){const i=SP[n.ic];cx.drawImage(i.c,X-i.w|0,Y+(s.height-i.h)/2|0);cx.drawImage(s,X,Y)}else cx.drawImage(s,X,Y)}cx.globalAlpha=1;

 desCima();if(GUIA)guiaCima();cam.x=cxx;cam.y=cyy;setas();
 if(DEDO.on&&rodando){const k=DPR,r=58*k;cx.globalAlpha=.22;cx.fillStyle='#fff';cx.beginPath();cx.arc(DEDO.x0*k,DEDO.y0*k,r,0,6.283);cx.fill();cx.globalAlpha=.6;cx.beginPath();cx.arc((DEDO.x0+DEDO.dx*52)*k,(DEDO.y0+DEDO.dy*52)*k,r*.45,0,6.283);cx.fill();cx.globalAlpha=1}}
// setinhas na borda: missão, castelo marcado, estrela e base
function setas(){if(cena!=='mundo'||!rodando||!temOculos())return;const l=L0(),lista=[];const m=missaoAtual();if(m){let a=null,d=1e18;for(const o of ACH)if(o.m===m&&!G.pegos[o.id]){const q=(o.x-l.x)**2+(o.y-l.y)**2;if(q<d){d=q;a=o}}if(a&&true)lista.push([a,'#ffc93c',a.t])}
 if(G.marcado&&!venceu(G.marcado))lista.push([CASTP[G.marcado],'#38e08a','c'+G.marcado]);if(G.estrela)lista.push([G.estrela,'#ffe38a','estrela']);if(!naBase(l.x,l.y,1300))lista.push([BASE,'#ff9bd2','base']);
 for(const [p,cor,ic] of lista){const dx=p.x-cam.x,dy=p.y-cam.y;if(Math.abs(dx)<VW/2-60&&Math.abs(dy)<VH/2-200)continue;const mx=VW/2-74,my=VH/2-(VH>1700?430:200),k=Math.min(mx/Math.max(1,Math.abs(dx)),my/Math.max(1,Math.abs(dy)),1),x=cam.x+dx*k,y=cam.y+dy*k,a=Math.atan2(dy,dx);
  elipse(x,y,54,54,'#1b0b16');elipse(x,y,46,46,cor);cx.fillStyle='#1b0b16';cx.save();cx.translate(px(x),py(y));cx.rotate(a);const u=ESC;cx.beginPath();cx.moveTo(72*u,0);cx.lineTo(44*u,-24*u);cx.lineTo(44*u,24*u);cx.fill();cx.restore();const s=ICO[ic];if(s)cx.drawImage(s,px(x)-s.width/2|0,py(y)-s.height/2|0);const km=Math.round(Math.hypot(p.x-l.x,p.y-l.y)/VEL);poeTxt(km+' s',x,y+74,'#fff',30)}}
const ICO={};async function criaIcones(){const l={premio:[L.trofeu(),[-62,-72,124,96]],jaula:[L.jaula(),[-66,-94,132,160]],presente:[L.caixa({mini:1}),[-112,-134,224,226]],cobra:[L.snake(),[-54,-60,112,112]],estrela:[P.A.estrela,[-86,-120,150,150]],base:[L.HUT[1],[-110,-150,220,165]]};CASTELOS.forEach(k=>l['c'+k]=[P.MINI[k],[-150,-225,300,235]]);for(const n in l){const [g,v]=l[n],z=66/Math.max(v[2],v[3]);const s=await rasteriza(g,v,z);if(s)ICO[n]=s.c}}
