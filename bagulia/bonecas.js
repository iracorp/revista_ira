'use strict';
// ===== BONECAS, ZUMBIS, CHEFÕES E MUNDO: as figuras em pixel que o Hugo aprovou =====
// cada ponto da figura vale 1 ponto da tela do jogo, então a escala do mundo é sempre a mesma
const PONTO=.36, IMG={}, PEDE={};
mede=()=>{const w=LW(),h=LH(),d=devicePixelRatio||1;
 // quanto cada ponto estica: a boneca fica sempre com uns 18% da tela, em qualquer aparelho, e nunca se vê menos que 700 do mundo
 const z=Math.sqrt(w*h)*.18*d/97;let n=Math.max(1,Math.floor(z));if(z>Math.sqrt(n*(n+1)))n++;while(n>1&&Math.min(w,h)*d/n/PONTO<700)n--;const a=Math.ceil(w*d/n),b=Math.ceil(h*d/n);if(tela.width!==a||tela.height!==b){tela.width=a;tela.height=b}tela.style.width=a*n/d+'px';tela.style.height=b*n/d+'px';tela.style.right=tela.style.bottom='auto';DPR=a/w;ESC=PONTO;VW=a/ESC;VH=b/ESC;return false};
const pega=n=>IMG[n]?Promise.resolve(IMG[n]):PEDE[n]||(PEDE[n]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>{IMG[n]=i;ok(i)};i.onerror=()=>{delete PEDE[n];no(new Error('faltou a figura '+n))};i.src='fig/'+n+'.webp'}));
// uma tira só, tirada da folha, pra folha grande não ficar na memória do celular
const TIRA={},ORDEM_T=[];
function tira(nome){if(TIRA[nome])return TIRA[nome];const s=SPR[nome];if(!s||!IMG[s[8]])return null;const [w,h,n,c,,,x,y,f]=s,l=Math.ceil(n/c),k=document.createElement('canvas');k.width=c*(w+1);k.height=l*(h+1);k.getContext('2d').drawImage(IMG[f],x,y,k.width,k.height,0,0,k.width,k.height);TIRA[nome]=k;return k}
// o=1 vira pro outro lado; k estica em número inteiro
function fig(nome,x,y,q=0,o=0,k=1){const s=SPR[nome],t=tira(nome);if(!t)return;const w=s[0],h=s[1],n=s[2],c=s[3];q=((q|0)%n+n)%n;const X=Math.round(px(x)),Y=Math.round(py(y));if(X+w*k<0||X-w*k>tela.width||Y+h*k<0||Y-h*k>tela.height)return;if(o){cx.setTransform(-1,0,0,1,X,Y);cx.drawImage(t,q%c*(w+1),(q/c|0)*(h+1),w,h,-s[4]*k,-s[5]*k,w*k,h*k);cx.setTransform(1,0,0,1,0,0)}else cx.drawImage(t,q%c*(w+1),(q/c|0)*(h+1),w,h,X-s[4]*k,Y-s[5]*k,w*k,h*k)}
// só um pedaço de cima até de baixo (de a até b, em pontos da figura)
function figP(nome,x,y,q,o,a,b,dy=0){const s=SPR[nome],t=tira(nome);if(!t)return;const w=s[0],h=s[1],n=s[2],c=s[3];a=Math.max(0,a|0);b=Math.min(h,b|0);if(b<=a)return;q=((q|0)%n+n)%n;const X=Math.round(px(x)),Y=Math.round(py(y))+dy;cx.setTransform(o?-1:1,0,0,1,X,Y);cx.drawImage(t,q%c*(w+1),(q/c|0)*(h+1)+a,w,b-a,-s[4],a-s[5],w,b-a);cx.setTransform(1,0,0,1,0,0)}
function figR(nome,x,y,q,a,k=1,ky=k){const s=SPR[nome],t=tira(nome);if(!t)return;const w=s[0],h=s[1],n=s[2],c=s[3];q=((q|0)%n+n)%n;const C=Math.cos(a),S=Math.sin(a);cx.setTransform(C*k,S*k,-S*ky,C*ky,Math.round(px(x)),Math.round(py(y)));cx.drawImage(t,q%c*(w+1),(q/c|0)*(h+1),w,h,-s[4],-s[5],w,h);cx.setTransform(1,0,0,1,0,0)}
const SOMB={};function sombra(x,y,a,b=a*.27){const A=a*ESC|0,B0=Math.max(2,b*ESC|0),k=A+'_'+B0;let c=SOMB[k];if(!c){c=SOMB[k]=document.createElement('canvas');c.width=A*2+1;c.height=B0*2+1;const g=c.getContext('2d');g.fillStyle='rgba(14,10,34,.42)';for(let j=-B0;j<=B0;j++){const w=Math.round(A*Math.sqrt(Math.max(0,1-(j/(B0+.3))**2)));g.fillRect(A-w,j+B0,w*2+1,1)}}cx.drawImage(c,Math.round(px(x))-A,Math.round(py(y))-B0)}
// anel de 1 ponto no chão
const anelP=(x,y,a,b,cor,l=1)=>{const X=Math.round(px(x)),Y=Math.round(py(y)),A=a*ESC,B0=b*ESC,n=Math.max(16,A*5|0);cx.fillStyle=cor;let u=-1,v=-1;for(let i=0;i<n;i++){const t=i/n*6.2832,p=Math.round(X+Math.cos(t)*A),q=Math.round(Y+Math.sin(t)*B0);if(p===u&&q===v)continue;u=p;v=q;cx.fillRect(p,q,l,l)}};
// ----- irmãs -----
const LOOK_F={folha:'',couro:'_cai',pink:'_pink',natal:'_natal',cristal:'_cristal',mel:'_mel'};
const nomeIrma=(k,f,r)=>f?k+f:k+(LOOK_F[r]||'0');
criaIrma=async(k,f,r)=>{const n=nomeIrma(k,f,r);await pega(k);tira(n);if(f){const a=nomeIrma(k,f-1,r);tira(a)}return n};
const PASSO=2.1; // quadros por passo: é o que dá o andar de pinguim
function desIrma(s){const nome=s.sp,o=s.esq,S=SPR[nome];if(!S)return;
 if(s.caida){sombra(s.x,s.y,70);cx.globalAlpha=.85;figR(nome,s.x+(o?-30:30),s.y-34,0,o?-1.5708:1.5708);cx.globalAlpha=1;return}
 if(s===L0()){anelP(s.x,s.y+2,92,34,'#ffffff',2);if(MIRA.on||(MIRA.mouse&&(Z.length||B))){const a=mira(),r=s.k==='cady'?330:s.k==='dany'?400:560;for(let i=0;i<9;i++){const d=(110+i*(r-110)/9)*ESC,X=Math.round(px(s.x)+Math.cos(a)*d),Y=Math.round(py(s.y-30)+Math.sin(a)*d);cx.fillStyle='#1b0b16';cx.fillRect(X-2,Y-2,5,5);cx.fillStyle=i===8?'#ffffff':'#ff9bd2';cx.fillRect(X-1,Y-1,3,3)}}}
 sombra(s.x,s.y,72);if(s.tr){desTransforma(s);return}
 if(s.flash>0&&(tempoT*18|0)%2)cx.globalAlpha=.5;desCorpo(s,nome,o);cx.globalAlpha=1;
 if(s.preso>0){anelP(s.x,s.y,96,36,'#ffd23c',2);anelP(s.x,s.y,80,30,'#ffffff')}
 if(s.hp<vidaMax()*.4)vidaP(s.x,s.y-S[5]/ESC-26,30,s.hp/vidaMax(),COR_V(s.hp/vidaMax()))}
function desCorpo(s,nome,o){const q=s.andando?s.anda*PASSO/1.6:G&&(G.forma[s.k]||0)?tempoT*9+s.giro:0;
 if(s.andando){fig(nome,s.x,s.y,q,o)}else if(s.ferr&&s.corte>0){const p=s.corte/GOLPE_S;fig(nome,s.x,s.y,q,o);ferramenta(s,p)}
 else if(G&&(G.forma[s.k]||0))fig(nome,s.x,s.y,q,o);
 else{const h=SPR[nome][1],r=(tempoT*1.7+s.giro)%2<1?0:1;if(!r)fig(nome,s.x,s.y,0,o);else{const c=h*.62|0;figP(nome,s.x,s.y,0,o,c,h);figP(nome,s.x,s.y,0,o,0,c,1)}}}
// machado e picareta descem no mesmo tempo do golpe
function ferramenta(s,p){const n=s.ferr===1?'px_mach':'px_pic',S=SP[n];if(!S)return;const a=p<.62?.42-p*.55:.08+(p-.62)/.38*1.5,d=s.esq?-1:1,X=Math.round(px(s.x+d*88)),Y=Math.round(py(s.y-48)),C=Math.cos(a),q=Math.sin(a);cx.setTransform(d*C,q,-d*q,C,X,Y);cx.drawImage(S.c,S.ox,S.oy);cx.setTransform(1,0,0,1,0,0)}
let FACIL=0;const COR_V=v=>FACIL?(v>.5?'#6fd0ff':v>.25?'#ffc93c':'#ff7a2c'):(v>.5?'#5fe08a':v>.25?'#ffc93c':'#ff4a5c');
function vidaP(x,y,w,v,cor){const X=Math.round(px(x)-w/2),Y=Math.round(py(y));cx.fillStyle='#1b0b16';cx.fillRect(X-1,Y,w+2,5);cx.fillRect(X,Y-1,w,7);cx.fillStyle='#4a2a4a';cx.fillRect(X,Y,w,5);const l=Math.max(v>0?1:0,Math.round(w*Math.min(1,v)));cx.fillStyle=cor;cx.fillRect(X,Y,l,5);cx.fillStyle='rgba(255,255,255,.45)';cx.fillRect(X,Y,l,1)}
// ----- transformação na própria boneca -----
const TR_C={luany:'#4dffc0',gaby:'#8fd4ff',dany:'#ff4fd0',cady:'#ff8fc4',pedry:'#ffc93c'};let CALMO=0;
const CORPO=document.createElement('canvas');CORPO.width=CORPO.height=240;
function tintaP(nome,q,o,cor,a,x,y,sx=1,sy=1){const s=SPR[nome],t=tira(nome);if(!t)return;const w=s[0],h=s[1],n=s[2],c=s[3],g=CORPO.getContext('2d');q=((q|0)%n+n)%n;g.globalCompositeOperation='source-over';g.clearRect(0,0,240,240);g.drawImage(t,q%c*(w+1),(q/c|0)*(h+1),w,h,0,0,w,h);if(a>0){g.globalCompositeOperation='source-atop';g.globalAlpha=a;g.fillStyle=cor;g.fillRect(0,0,w,h);g.globalAlpha=1}cx.setTransform(o?-sx:sx,0,0,sy,Math.round(px(x)),Math.round(py(y)));cx.drawImage(CORPO,0,0,w,h,-s[4],-s[5],w,h);cx.setTransform(1,0,0,1,0,0)}
function desTransforma(s){const t=s.tr,k=s.k,f=G.forma[k]||1,cor=TR_C[k],y0=s.y-94,q=tempoT*13;
 if(t.v<.9){const u=t.v/.9,ab=Math.min(1,u/.18),r=(62-34*u**2.2+f*3)/ESC,g=6.2832*(1.1*u+1.5*u*u),co=k==='pedry',N=co?16+f*3:[0,6,8,10][f],l=[];
  for(let i=0;i<N;i++){const an=g+(co?i*.235:i*6.2832/N),du=!co&&f>1?i%2:0;l.push([Math.sin(an),s.x+Math.cos(an)*r,y0+Math.sin(an)*r*.36-(20*du-10*(f>1?1:0))/ESC-u*22+(co?Math.sin(an*2)*11:0),i])}
  const lado=fr=>{cx.globalAlpha=ab;if(k==='gaby'){cx.fillStyle='#8fd4ff';for(let i=0;i<N;i++)if((l[i][0]>0)===fr){const b=l[(i+1)%N];linhaP(l[i][1],l[i][2]+16,b[1],b[2]+16,1)}}for(const [sn,x,y,i] of l)if((sn>0)===fr){if(co&&i===N-1)fig(f>1?'tr_cab2':'tr_cab',x,y-5,0,-Math.sin(g+i*.235)>0?0:1);else fig('tr_'+k+((co?f>1:i%2)?'2':''),x,y,0)}cx.globalAlpha=1};
  if(f===3&&u>.4&&!CALMO){const w=26*Math.min(1,(u-.4)/.4)|0,X=Math.round(px(s.x)),Y=Math.round(py(s.y))+3;for(const [e,a] of[[1,.22],[.62,.32],[.3,.5]]){cx.globalAlpha=a;cx.fillStyle=cor;cx.fillRect(X-w*e|0,0,w*e*2|0,Y)}cx.globalAlpha=1}
  lado(false);tintaP(s.sp,q,s.esq,u<.9||CALMO?cor:'#ffffff',u<.72?0:Math.min(CALMO?.4:.85,(u-.72)/.2),s.x,s.y);lado(true)}
 else{const v=(t.v-.9)/.6,pu=1+.13*Math.max(0,1-v/.32)*Math.cos(v*30);for(let j=0;j<f;j++){const r=(20+v*(140+30*f)-j*24)/ESC;if(r>0&&v<.9){cx.globalAlpha=1-v/.9;anelP(s.x,s.y,r,r/2.3,j%2?'#ffffff':cor,CALMO?1:3);cx.globalAlpha=1}}
  tintaP(s.sp,q,s.esq,v<.1&&!CALMO?'#ffffff':cor,Math.max(0,1-v/.25)*(CALMO?.4:1),s.x,s.y,2-pu,pu);const n=[0,10,12,14][f];cx.globalAlpha=Math.max(0,1-v*v);for(let i=0;i<n;i++){const a=i*6.2832/n+.3,d=(26+90*(1-(1-Math.min(1,v))**2))/ESC;fig('tr_'+k+(k==='pedry'||i%2?'2':''),s.x+Math.cos(a)*d,y0+Math.sin(a)*d*.72+80*v*v,0)}cx.globalAlpha=1}}
// linha de ponto, sem suavizar
function linhaP(x0,y0,x1,y1,l=1){let a=Math.round(px(x0)),b=Math.round(py(y0));const c=Math.round(px(x1)),d=Math.round(py(y1)),n=Math.max(1,Math.abs(c-a),Math.abs(d-b));if(n>1500)return;for(let i=0;i<=n;i++)cx.fillRect(a+(c-a)*i/n-(l>>1)|0,b+(d-b)*i/n-(l>>1)|0,l,l)}
// ----- zumbis -----
function desZumbi(z){const g=z.g>1?2:1,q=z.para>0?0:z.anda*PASSO*.9,e=z.hp/z.max;sombra(z.x,z.y,(z.k==='tw'?66:58)*g);
 if(z.cela>0){fig('celaF',z.x,z.y);cx.globalAlpha=.85}
 if(z.flash>0)tintaP2(z.k,q,z.esq,z.x,z.y,g);else fig(z.k,z.x,z.y-(z.danca>0?Math.abs(Math.sin(tempoT*9+z.x))*14:0),z.danca>0?tempoT*14:q,z.esq,g);cx.globalAlpha=1;
 if(z.danca>0){z.danca-=.016;z.esq=(tempoT*3|0)%2;fig('notinha',z.x+Math.sin(tempoT*5)*14,z.y-232,0)}
 if(z.cela>0){z.cela-=.016;fig('celaB',z.x,z.y)}if(z.bol>0){z.bol-=.016;const y=z.y-92+Math.sin(tempoT*4+z.x)*10;cx.globalAlpha=.32;fig('bolhaF',z.x,y);cx.globalAlpha=1;fig('bolhaB',z.x,y)}
 if(z.lento>0&&!z.danca)anelP(z.x,z.y,70,26,'#ff4fae',2);if(z.alvo)fig('alvo',z.x,z.y-95-(g-1)*90);if(z.fogo>0){z.fogo-=.016;fig('fogo',z.x,z.y-8,tempoT*11+z.x)}if(z.amor>0)fig('amor',z.x,z.y-218-(tempoT*3%1<.5?0:6));
 if(e<1)vidaP(z.x,z.y-(z.k==='tw'?228:216)*g,g>1?46:24,e,'#ff5f6d')}
// pisca claro quando apanha
const tintaP2=(k,q,o,x,y,g)=>{tintaP(k,q,o,'#ffffff',.62,x,y,g,g)};
// ----- chefões, uma vez e meia maiores -----
const CH_F={tw:'Gtwg',dj:'Gdj',nick:'Gnick',caixa:'Gcaixa',rainha:'Grainha'};
function desChefe(b){const n=CH_F[b.k],corre=b.dash&&b.dash.pre<=0,q=corre?tempoT*26:b.para>0?0:b.anda*PASSO*.8+tempoT*3,voa=(b.k==='rainha'?26+Math.sin(tempoT*4)*12:0)+(b.pula>0?Math.sin(b.pula/1.1*3.14)*170:0);if(b.pula>0)b.pula-=.016;sombra(b.x,b.y,130-voa*.25);
 if(corre){cx.globalAlpha=.3;for(let i=2;i>0;i--)fig(n,b.x-b.dash.vx*i*.055,b.y-b.dash.vy*i*.055,q,b.esq);cx.globalAlpha=1}
 const tr=b.dash&&b.dash.pre>0?Math.sin(tempoT*60)*7:0;if(b.flash>0&&(tempoT*20|0)%2)tintaP(n,q,b.esq,'#ffffff',.5,b.x+tr,b.y-voa);else fig(n,b.x+tr,b.y-voa,q,b.esq);
 if(b.ira){const X=b.x,Y=b.y-170-voa,co=b.furia?'#ff3a4c':'#ff7a9c';cx.fillStyle=co;for(let i=0;i<14;i++){const a=i*.449+tempoT*1.4,r=(265+Math.sin(tempoT*9+i*2)*18);linhaP(X+Math.cos(a)*r,Y+Math.sin(a)*r*.85,X+Math.cos(a+.05)*(r+(b.furia?58:32)),Y+Math.sin(a+.05)*(r+(b.furia?58:32))*.85,3)}}
 if(b.escudo){cx.globalAlpha=.16;elipse(b.x,b.y-165,262,242,COR_C[b.k].topo);cx.globalAlpha=1;fig('esc_'+b.k,b.x,b.y-165)}}
// ----- mundo -----
function guardaF(nome,f,z=0){const s=SPR[f],t=tira(f);if(!t)return;const w=s[0],h=s[1],k=document.createElement('canvas');k.width=w;k.height=h;k.getContext('2d').drawImage(t,0,0,w,h,0,0,w,h);SP[nome]={c:k,ox:-s[4],oy:-s[5],w,h}}
const feitoV=feitoP;feitoP=n=>{let m;if(m=n.match(/^arv(\d)(\d)$/)){if(m[2]==='0')miudos(+m[1],rampa(REG0[+m[1]][0],REG0[+m[1]][1]));guardaF(n,n);return 1}if(n==='roxa'||n==='ouro'||/^cast_/.test(n)||n==='loja'){guardaF(n,n);return 1}if(/^(luany|dany|cady|gaby|pedry|sky|aubs|tw|ch_|gig_|fundo_|falsa|aj_|reflexo|som$|bis$|refrao$|show$|raiog|alvo|cela|grade)/.test(n))return 1;return feitoV(n)};
criaZumbis=async()=>{await Promise.all(['inimigos','mundo','poderes','casinhas','ajud','chao4','clareira'].map(pega));await cria('px_mach',L.p('M-5,-6 V84 H5 V-6Z','#c98a4e')+L.p('M-8,-8 C8,-44 44,-40 58,-14 C44,-14 30,4 26,22 L-8,16Z','#e9edf3'),[-20,-50,90,146],.72);await cria('px_pic',L.p('M-5,-6 V84 H5 V-6Z','#c98a4e')+L.p('M-56,14 C-36,-34 36,-34 56,14 C28,-10 -28,-10 -56,14Z','#cfd8e6'),[-66,-40,132,136],.68);if(PINTA)for(const n of['px_mach','px_pic']){const s=SP[n];if(s)s.oy-=Math.round(84*ESC*.72)-3}};
// árvore balança o vento e treme no corte
desenhaObj=(ant=>o=>{if(o.t!=='arv')return ant(o);if(o.dia===G.dia){sombra(o.x,o.y,34);return poe('toco',o.x,o.y)}const b=o.bal>0?Math.sin(o.bal*60)*8:0;if(o.bal>0)o.bal-=.016;sombra(o.x,o.y+4,92);let tapa=0;for(const s of T)if(o.y>s.y-6&&o.y-s.y<420&&Math.abs(o.x-s.x)<190){tapa=1;break}if(!tapa)for(const z of Z)if(o.y>z.y-6&&o.y-z.y<400&&Math.abs(o.x-z.x)<150){tapa=1;break}o.tp_=(o.tp_??0)+(tapa-(o.tp_??0))*.18;if(o.tp_>.03)cx.globalAlpha=1-.76*o.tp_;const n=o.tp===1?'roxa':o.tp===2?'ouro':'arv'+o.k+o.z;fig(n,o.x+b,o.y,(tempoT*5+o.x*.01+o.y*.004)%8);cx.globalAlpha=1})(desenhaObj);
poe=(ant=>(nome,x,y)=>{const m=typeof nome==='string'&&nome.match(/^(sky|aubs|tw)( [ab])?(<)?$/);if(m){sombra(x,y,56);return fig(m[1],x,y,m[2]?tempoT*13:0,m[3]?1:0)}if(/^aj_/.test(nome)){sombra(x,y+8,58);return fig(nome,x,y)}if(/^cast_/.test(nome)){sombra(x,y+6,380,90);return fig(nome,x,y,tempoT*5)}if(nome==='loja'){sombra(x,y+4,160,34);return fig(nome,x,y,tempoT*5)}if(/^tenda/.test(nome)){sombra(x,y+4,190,40);return casaP(nome,x,y)}ant(nome,x,y)})(poe);
function casaP(nome,x,y){const n=+nome.slice(5);if(n<1)return fig('tenda',x,y,tempoT*5);const s=SP[nome];if(s)cx.drawImage(s.c,Math.round(px(x))+s.ox,Math.round(py(y))+s.oy)}
// ----- chão pronto em imagem: o celular não precisa pintar na hora -----
const chaoP0=chaoP;chaoP=r=>{const k=CHAOP[r];if(k&&k.p)return k.p;if(IMG['chao'+r]){const p=cx.createPattern(IMG['chao'+r],'repeat');CHAOP[r]={p};return p}pega('chao'+r).catch(()=>{});return CHAOP[4]?CHAOP[4].p:TINTA[r][1]};
clareiraP=()=>{CLAR=IMG.clareira||document.createElement('canvas');CLE=IMG.clareira?ESC:0};
// as outras regiões chegam enquanto a pessoa joga, uma por vez
const trazChao=async()=>{for(const r of[1,3,5,7,0,2,6,8])try{await pega('chao'+r)}catch(e){}};
// ----- tudo que é objeto vem pronto numa folha só -----
const PINTA=/[?&]pinta/.test(location.search);
if(!PINTA&&typeof OBJF!=='undefined'){criaCenario=async d=>{await pega('objetos');const I0=IMG.objetos;for(const n in OBJF){const [w,h,ox,oy,x,y]=OBJF[n],c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(I0,x,y,w,h,0,0,w,h);if(n.startsWith('ICO_'))ICO[n.slice(4)]=c;else SP[n]={c,ox:-ox,oy:-oy,w,h}}for(const n of['roxa','ouro'])guardaF(n,n);d&&d(1)};criaPerigos=async()=>{};criaIcones=async()=>{};
const z0=criaZumbis;criaZumbis=async()=>{const c=cria;cria=async()=>{};try{await z0()}finally{cria=c}}}
