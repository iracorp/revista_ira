'use strict';
// ===== PODERES: as peças aprovadas, montadas na hora =====
const dir16=a=>((Math.round(a/.3927)%16)+16)%16;
// raio comprido, preso pela ponta esquerda e repetido até cobrir
function figB(nome,x,y,q,a,l,k=1){const s=SPR[nome],t=tira(nome);if(!t)return;const w=s[0],h=s[1],n=s[2],c=s[3];q=((q|0)%n+n)%n;const C=Math.cos(a),S=Math.sin(a);cx.setTransform(C,S,-S*k,C*k,Math.round(px(x)),Math.round(py(y)));for(let u=0;u<l*ESC;u+=w-6)cx.drawImage(t,q%c*(w+1),(q/c|0)*(h+1),w,h,u,-(h>>1),w,h);cx.setTransform(1,0,0,1,0,0)}
// linha grossa de ponto: pula de meio em meio, pra não pesar
function traco(x0,y0,x1,y1,l,cor){const a=px(x0),b=py(y0),c=px(x1),d=py(y1),p=Math.max(1,l*.45),n=Math.max(1,Math.ceil(Math.max(Math.abs(c-a),Math.abs(d-b))/p));cx.fillStyle=cor;const m=l/2;for(let i=0;i<=n;i++){const X=a+(c-a)*i/n,Y=b+(d-b)*i/n;if(X<-l||Y<-l||X>tela.width+l||Y>tela.height+l)continue;cx.fillRect(Math.round(X-m),Math.round(Y-m),l,l)}}
const tracos=(pts,l)=>{for(const [w,c] of l)for(let i=1;i<pts.length;i++)traco(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],w,c)};
const brilhoP=(x,y,r,cor,a)=>{const c=GLOW[cor]||(GLOW[cor]=bola_(cor,.4)),R0=r*ESC;cx.globalCompositeOperation='lighter';cx.globalAlpha=a*(CALMO?.4:1);cx.drawImage(c,px(x)-R0,py(y)-R0,R0*2,R0*2);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'},GLOW={};
// ----- no chão, embaixo de todo mundo -----
magiasChao=()=>{for(const m of MG){if(m.v<0)continue;const k=surge(m),q=k<1?Math.max(.1,k):1;
 if(m.t==='palco'){brilhoP(m.x,m.y,560,'255,92,196',.35*k);if(k<1)figR('palco',m.x,m.y,tempoT*3,0,q);else fig('palco',m.x,m.y,tempoT*3)}
 else if(m.t==='show'){if(k<1)figR('pista',m.x,m.y+40,tempoT*4,0,q);else fig('pista',m.x,m.y+40,tempoT*4)}
 else if(m.t==='renda'){brilhoP(m.x,m.y,560,'92,170,255',.3*k);if(k<1)figR('renda',m.x,m.y,0,0,q);else fig('renda',m.x,m.y)}
 else if(m.t==='redem'){brilhoP(m.x,m.y,560,'60,255,200',.28*k);if(k<1)figR('redem',m.x,m.y,m.a*2,0,q);else fig('redem',m.x,m.y,m.a*2)}
 else if(m.t==='nota'){const v=m.v/m.T;cx.globalAlpha=.3;elipse(m.x,m.y,155*v,82*v,m.c?'#ffc93c':'#ff4fae');cx.globalAlpha=1;anelP(m.x,m.y,155,82,m.c?'#ffe28a':'#ff9ad0',2)}
 else if(m.t==='cerca'){cx.globalAlpha=.16*k;elipse(m.x,m.y,m.r,m.r*.6,'#8fd4ff');cx.globalAlpha=1;cercaP(m,-1,k)}
 else if(m.t==='cobrona')cobronaP(m,-1,k)
 else if(m.t==='marca')anelP(m.x,m.y,m.r,m.r*.6,m.cor,2)}};
const PINO=(m,i)=>{const a=i/14*6.2832+.22;return[m.x+Math.cos(a)*m.r,m.y+Math.sin(a)*m.r*.6]};
function cercaP(m,lado,k){const y0=(1-k)*300;for(let i=0;i<14;i++){const a=PINO(m,i),b=PINO(m,(i+1)%14);if(((a[1]+b[1])/2<m.y?-1:1)!==lado||k<1)continue;const mx_=(a[0]+b[0])/2,my=(a[1]+b[1])/2-78;tracos([[a[0],a[1]-112],[mx_,my],[b[0],b[1]-112]],[[2,'#3f8fe0'],[1,'#dff3ff']])}
 for(let i=0;i<14;i++){const a=PINO(m,i);if((a[1]<m.y?-1:1)===lado){if(k>=1)sombra(a[0],a[1],16);fig('alf',a[0],a[1]-y0,i&1)}}}
// a cobra é uma volta inteira já desenhada: metade passa atrás do time, metade na frente
const COB_K=1.09;function cobronaP(m,lado,k){const u=((m.a/6.2832%1)+1)%1,q=Math.floor(u*20),s=SPR.cobrona,y=m.y-20,corta=s[5];cx.globalAlpha=k;if(lado<0){cx.globalAlpha=.3*k;elipse(m.x,m.y+26,300,150,'#0b1030');cx.globalAlpha=k;figP('cobrona',m.x,y,q,0,0,corta)}else figP('cobrona',m.x,y,q,0,corta,s[1]);
 const t=(q/20)*6.2832+5.6632,X=m.x+Math.cos(t)*108*(1+.035*Math.sin(t*5))/ESC,Y=y+Math.sin(t)*68*(1+.035*Math.sin(t*5))/ESC;if((Y<y?-1:1)===lado)fig('cabG',X,Y-10,0,Math.sin(t)>0?1:0);cx.globalAlpha=1}
// ----- por cima -----
magiasBrilho=()=>{};
magiasVeu=()=>{const sh=MG.find(m=>m.t==='show'&&m.v>0),so=MG.find(m=>m.t==='sol'&&m.v>0);if(sh){const k=surge(sh);cx.globalAlpha=.30*k;cx.fillStyle='#1a0530';cx.fillRect(0,0,tela.width,tela.height);cx.globalAlpha=1}if(so&&!CALMO){const k=surge(so);cx.globalAlpha=.24*k;cx.fillStyle='#ffb02c';cx.fillRect(0,0,tela.width,tela.height);cx.globalAlpha=1}};
magiasCima=()=>{magiasVeu();for(const m of MG){if(m.v<0)continue;const k=surge(m);
 if(m.t==='nota'){const v=m.v/m.T,y=m.y-(1-v*v)*900;cx.globalAlpha=.28;cx.fillStyle=m.c?'#ffe28a':'#ff8cd0';const X=Math.round(px(m.x));cx.fillRect(X-4,Math.max(0,py(y)-60)|0,9,60);cx.globalAlpha=1;fig('nota',m.x,y,m.c)}
 else if(m.t==='cerca')cercaP(m,1,k);else if(m.t==='cobrona')cobronaP(m,1,k);
 else if(m.t==='maré'){const p=Math.sin(m.v*9)*12;{const S=SPR.onda,h=S[1],Y=(h>tela.height*.9?tela.height*.1+S[5]:tela.height+14-(h-S[5]))+Math.sin(m.v*7)*8;cx.globalAlpha=.93;fig('onda',m.x+(p-60)*m.l,cam.y+(Y-tela.height/2)/ESC,0,m.l<0);cx.globalAlpha=1}for(let i=0;i<7;i++){const y=cam.y+VH/2-i*190;fig('espirro',m.x+m.l*(560+Math.sin(m.v*12+i*2)*40),y,0)}}
 else if(m.t==='show'){const y0=cam.y-VH/2;for(let i=0;i<4;i++){const x0=m.x+(i-1.5)*120,a=Math.sin(tempoT*2.1+i*1.7)*.42,x1=x0+Math.sin(a)*1100;cx.globalAlpha=.2*k*(CALMO?.4:1);cx.fillStyle=['#5ce8ff','#ff70cc','#ffe28a','#ff70cc'][i];cx.beginPath();cx.moveTo(px(x0)-3,0);cx.lineTo(px(x0)+3,0);cx.lineTo(px(x1)+34,py(m.y+120));cx.lineTo(px(x1)-34,py(m.y+120));cx.fill()}cx.globalAlpha=1;const y1=y0+40+k*250;traco(m.x,y0,m.x,y1,2,'#cfcaf0');fig('globo',m.x,y1);brilhoP(m.x,y1,190,'232,220,255',.5*k);for(const d of[-1,1])fig('caixasom',m.x+d*(Math.min(560,VW*.45)),m.y+70+Math.abs(Math.sin(tempoT*9))*6);
  for(let i=0;i<8;i++){const q=(m.v*.55+i*.37)%1,a=i*2.4;cx.globalAlpha=k*Math.min(1,(1-q)*3);fig(i&1?'notinha':'notinha1',m.x+Math.cos(a)*(120+q*330),m.y-90-q*430,0)}cx.globalAlpha=1}
 else if(m.t==='agulhao'){const p=m.c&&m.puxou?m.pts.map(([x,y])=>{const q=Math.min(1,(m.v-(m.T-.35))/.3);return[x+(m.c[0]-x)*q,y+(m.c[1]-y)*q]}):m.pts;cx.globalAlpha=m.puxou?k:1;tracos(p,[[3,'#2f6fc4'],[1,'#e6f6ff']]);for(let i=1;i<p.length;i++)fig('plim_a',p[i][0],p[i][1]);if(!m.puxou)fig('agulhao',m.x,m.y,dir16(m.a));cx.globalAlpha=1}
 else if(m.t==='sol'){const v=Math.min(1,m.v/.7),x=cam.x,y=cam.y-VH/2-330+v*(VH>1700?800:560)-(1-k)*200;brilhoP(x,y,900,'255,190,70',.5*k);fig('sol',x,y,tempoT*6);fig('anelsol',x,y,tempoT*8)}}};
// ----- tiros -----
function desPJ(p){if(p.onda){const h=p.r*ESC,nm=p.t==='bis'?'bis':'som',i=Math.max(0,[20,30,42,56,72,92].findIndex(q=>q>=h*.96));for(let j=2;j>0;j--){cx.globalAlpha=.7-j*.17;figR(nm,p.x-Math.cos(p.a)*p.r*.42*j,p.y-Math.sin(p.a)*p.r*.42*j,Math.max(0,i-j),p.a)}cx.globalAlpha=1;figR(nm,p.x,p.y,i,p.a);return}
 if(p.t==='flecha'){const a=p.a||0;cx.globalAlpha=.7;traco(p.x-Math.cos(a)*110,p.y-Math.sin(a)*110,p.x-Math.cos(a)*36,p.y-Math.sin(a)*36,2,'#4fe8c4');cx.globalAlpha=1;return fig('flecha',p.x,p.y,dir16(a))}
 if(p.t==='agulha'){const a=p.a||0;traco(p.x-Math.cos(a)*200,p.y-Math.sin(a)*200,p.x-Math.cos(a)*34,p.y-Math.sin(a)*34,2,'#5b9fe0');traco(p.x-Math.cos(a)*200,p.y-Math.sin(a)*200,p.x-Math.cos(a)*34,p.y-Math.sin(a)*34,1,'#dff3ff');return fig('agulha',p.x,p.y,dir16(a))}
 if(p.t==='bolha')return fig('bolhinha',p.x,p.y);
 if(p.t==='cobrinha'){const o=p.vx<0?1:0,a=Math.atan2(p.vy,Math.abs(p.vx));if(p.mal)return figR2('mola'+((p.vx*7|0)&3),p.x,p.y,tempoT*14,a,o);figR2('cobrinha',p.x,p.y,tempoT*14+p.x*.01,a,o);return figR2('cabP',p.x+(o?-1:1)*Math.cos(a)*72,p.y+Math.sin(a)*72-6,0,a,o)}
 if(p.t==='coroa')return figR(p.g2?'coroaG':'coroa',p.x,p.y,0,Math.round(p.a/.3927)*.3927);if(p.t==='fone')return figR('fone',p.x,p.y,0,Math.round(p.a/.3927)*.3927);poe(p.t,p.x,p.y)}
// gira pouco e vira de lado, pra cobra nunca ficar de cabeça pra baixo
function figR2(nome,x,y,q,a,o){const s=SPR[nome],t=tira(nome);if(!t)return;const w=s[0],h=s[1],n=s[2],c=s[3];q=((q|0)%n+n)%n;const C=Math.cos(a),S=Math.sin(a),d=o?-1:1;cx.setTransform(C*d,S,-S*d,C,Math.round(px(x)),Math.round(py(y)));cx.drawImage(t,q%c*(w+1),(q/c|0)*(h+1),w,h,-s[4],-s[5],w,h);cx.setTransform(1,0,0,1,0,0)}
// ----- efeitos soltos -----
function desFX(f){const v=f.v/f.T;
 if(f.t==='espelho'){cx.globalAlpha=Math.min(1,(1-v)*2.2);tracos(f.pts,[[6,'#8a1a50'],[4,'#ff5fa8'],[2,'#ffffff']]);for(let i=1;i<f.pts.length;i++)fig('caco',f.pts[i][0],f.pts[i][1],i&1);cx.globalAlpha=1}
 else if(f.t==='raiog'){cx.globalAlpha=v<.12?v/.12:Math.min(1,(1-v)*3);const l=640;figB('feixe',f.x,f.y,tempoT*20,f.a,1500,1.15);const X=f.x+Math.cos(f.a)*l,Y=f.y+Math.sin(f.a)*l;brilhoP(X,Y,330,'255,120,90',.6*(1-v));fig('amorG',X,Y);cx.globalAlpha=1}
 else if(f.t==='onda'){for(let i=0;i<3;i++){const r=f.r*Math.min(1,v*1.3)-i*42;if(r<30)continue;cx.globalAlpha=(1-v)*(1-i*.25);figR('som',f.x+Math.cos(f.a)*r,f.y+Math.sin(f.a)*r,Math.min(5,r*ESC/22|0),f.a)}cx.globalAlpha=1}
 else if(f.t==='circ'){cx.globalAlpha=(1-v)*(f.ch?.9:.8);if(f.ch){const r=f.r*(.55+.45*Math.min(1,v*2));cx.globalAlpha=(1-v)*.4;elipse(f.x,f.y,r,r*.62,f.cor);cx.globalAlpha=1-v;anelP(f.x,f.y,r,r*.62,'#ffffff',2);if(f.r<260)fig('plim_'+(f.cor==='#ffb52e'||f.cor==='#ffd968'?'o':'r'),f.x,f.y-20*v)}else{const r=f.r*Math.sqrt(v);anelP(f.x,f.y,r,r*.72,f.cor,CALMO?1:3);if(!CALMO)anelP(f.x,f.y,r*.86,r*.62,'#ffffff')}cx.globalAlpha=1}
 else if(f.t==='raio'){if(!f.mal){const w=f.v<.15?f.v/.15:1;figB('solr',f.x,f.y,tempoT*18,f.a,1500,Math.max(.15,w));fig('solzinho',f.x+Math.cos(f.a)*30,f.y+Math.sin(f.a)*30);return}
  const pre=f.tk>.4&&f.v<.6,l=1500,x1=f.x+Math.cos(f.a)*l,y1=f.y+Math.sin(f.a)*l;if(pre){cx.globalAlpha=(tempoT*16|0)%2?.8:.35;traco(f.x,f.y,x1,y1,2,f.cor);cx.globalAlpha=1}else{cx.globalAlpha=.4;traco(f.x,f.y,x1,y1,20,f.cor);cx.globalAlpha=1;traco(f.x,f.y,x1,y1,12,f.cor);traco(f.x,f.y,x1,y1,5,'#ffffff')}}}
// ----- avisos no chão -----
function desAV(a){const v=1-a.t/a.T;if(a.linha){const l=a.r,c=Math.cos(a.a),s=Math.sin(a.a);cx.globalAlpha=.3;traco(a.x,a.y,a.x+c*l,a.y+s*l,50,'#ff4a5c');cx.globalAlpha=1;for(let i=0;i<Math.max(1,v*8|0);i++){const d=(i+1)*l/9;figR('chev',a.x+c*d,a.y+s*d,0,a.a,2)}return}
 const cor=a.cor||'#ff4a5c',r=a.r,k=B?B.k:'';if(cor==='#ffd968'){const X=px(a.x),y0=0;cx.globalAlpha=.24;cx.fillStyle='#ffe6a0';cx.beginPath();cx.moveTo(X-6,y0);cx.lineTo(X+6,y0);cx.lineTo(X+r*ESC,py(a.y));cx.lineTo(X-r*ESC,py(a.y));cx.fill();cx.globalAlpha=1}
 cx.globalAlpha=.28;elipse(a.x,a.y,r,r*.6,cor);cx.globalAlpha=.42;elipse(a.x,a.y,r*v,r*.6*v,cor);cx.globalAlpha=1;anelP(a.x,a.y,r,r*.6,cor,3);anelP(a.x,a.y,r*.55,r*.33,'#fff0f0');
 for(const [p,q] of[[1,0],[0,1],[-1,0],[0,-1]])traco(a.x+p*r*1.02,a.y+q*r*.61,a.x+p*r*1.2,a.y+q*r*.74,3,'#ffffff');
 if(r<260&&!a.segue&&cor!=='#ffd968'){const y=a.y-(a.t/a.T)*1000;if(a.t<.55||a.T<.7){const h=a.y-Math.min(1,a.t/.55)*900;if(k==='dj')figR((a.x|0)&1?'vinil':'vinilv',a.x,h,0,tempoT*8);else if(k==='caixa')fig('prs'+((a.x|0)%3+3)%3,a.x,h-20);else if(k==='rainha')fig('poca',a.x,h)}}}
// o reflexo da Cady é ela de vidro, na forma em que ela está
function desRef(r){if(!(r.t>1||(r.t*8|0)%2))return;const f=G&&G.forma.cady||0;sombra(r.x,r.y,70);fig('vidro'+f,r.x,r.y,tempoT*10,r.esq)}
criaMagias=async()=>{};
// no máximo 3 poderes grandes ao mesmo tempo: os outros entram logo depois
usaMagia=()=>{if(!rodando||pausado)return;let n=0;for(const s of T){const f=G.forma[s.k]||0;if(!f||s.caida||s.mcd>0)continue;s.mcd=RECARGA[f]-(G.casa>=3?3:0)-(tem('pedry')?3:0);const i=n++,vai=()=>{if(!s.caida&&rodando){SOM.toca(s.k!=='dany'||ESCOLHA.p_dany?'p_'+s.k:'brilho',{v:i?.5:1});magia(s,f)}};const t=i<3?i*.13:1.5+(i-3)*.9;t?REPETE.push({t,f:vai}):vai()}};window.usaMagia=usaMagia;
