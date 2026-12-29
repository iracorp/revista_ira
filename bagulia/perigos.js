'use strict';
// ===== PERIGOS DAS REGIÕES (só de dia, sempre com aviso antes) =====
// 0 Bosque: festa de zumbi | 1 Serra: pedra rolando | 2 Estúdios: holofote | 5 Vila: corrida no tapete | 7 Cemitério: sai da terra
let PERIGOS=[],ROLA=[],COVA=[],rolaT=5,covaT=0;
const DANCA=[['sky',-250,-110],['sky',240,-120],['sky',-200,110],['sky',200,105],['aubs',0,150]];
// lugares fixos da partida, longe de castelo, base e baú
function espalhaPerigos(){PERIGOS=[];ROLA=[];COVA=[];const r=sorte(G.seed^777);
 for(const [t,k,q] of [['festa',0,5],['luz',2,5],['tapete',5,4]]){const c=centro(k%3,k/3|0);let n=0;for(let i=0;i<600&&n<q;i++){const x=c.x+(r()-.5)*9000,y=c.y+(r()-.5)*12000;
  if(x<1100||x>MW-1100||y<900||y>MH-900||regiao(x-900,y)!==k||regiao(x+900,y)!==k||naBase(x,y,2300)||pertoCast(x,y,1700)||noLago(x,y)||ACH.some(o=>Math.abs(o.x-x)<1050&&Math.abs(o.y-y)<750)||PERIGOS.some(p=>Math.hypot(p.x-x,p.y-y)<2000))continue;
  PERIGOS.push({t,x,y,e:'',v:r()*4,lx:x,ly:y+350,d:1});n++}}}
// ali não nasce árvore nem pedra
function lugarPerigo(x,y){for(const p of PERIGOS){const dx=Math.abs(x-p.x),dy=y-p.y;if(p.t==='tapete'?dx<1000&&dy>-300&&dy<330:p.t==='festa'?dx<540&&dy>-420&&dy<430:dx<640&&dy>-220&&dy<760)return true}return false}
const dentroLuz=(p,l)=>((l.x-p.lx)/170)**2+((l.y-p.ly)/90)**2<1;
function passoPerigos(dt,l){
 if(G.noite){if(ROLA.length||COVA.length){ROLA=[];COVA=[]}for(const p of PERIGOS)if(p.e){p.e='';p.v=0;p.zs=null;p.cor=null}return}
 const k=regiao(l.x,l.y),cabe=tempo<DIA_S-7,vida=G.dia<10?.6:1;
 for(const p of PERIGOS){const dx=l.x-p.x,dy=l.y-p.y;if(dx>2600||dx<-2600||dy>2600||dy<-2600)continue;p.v+=dt;
  if(p.t==='festa'){if(p.feito===G.dia)continue;
   if(!p.e&&cabe&&(dx/440)**2+((dy+10)/300)**2<1){p.e='grita';p.v=0;SOM.toca('d_festa');aviso('Você entrou na festa!')}
   else if(p.e==='grita'&&p.v>.7){p.e='briga';p.zs=DANCA.map(a=>nasce(a[0],p.x+a[1],p.y+a[2],{vida})).filter(Boolean)}
   else if(p.e==='briga'){if(p.zs.length&&p.zs.every(z=>z.hp<=0)){p.feito=G.dia;p.e='';ganha(15);SOM.toca('v_missao');NUM.push({x:p.x,y:p.y-220,t:1.6,s:'+15',cor:'#ffd968',ic:'moeda'});aviso('Acabou com a festa: 15 moedas')}else if(p.zs.every(z=>z.morta||z.hp<=0)){p.e='some';p.v=0}}
   else if(p.e==='some'&&p.v>12)p.e=''}
  if(p.t==='luz'){
   if(!p.e){const a=p.v*.75;p.lx=p.x+Math.cos(a)*470+60;p.ly=p.y+300+Math.sin(a*1.7)*230;if(cabe&&dentroLuz(p,l)){p.e='pegou';p.v=0;SOM.toca('d_luz');aviso('O holofote te achou!');for(let i=0;i<3;i++){const g=i*2.1+R(),z=nasce('aubs',l.x+Math.cos(g)*620,l.y+Math.sin(g)*560,{vida});if(z)z.exc=.9}}}
   else if(p.e==='pegou'){p.lx+=(l.x-p.lx)*Math.min(1,dt*6);p.ly+=(l.y-p.ly)*Math.min(1,dt*6);if(p.v>1.6){p.e='apagou';p.v=0}}
   else if(p.v>20){p.e='';p.v=0}}
  if(p.t==='tapete'){
   if(!p.e&&p.v>4.5&&cabe&&dx<1400&&dx>-1400&&dy<1100&&dy>-1100){p.e='avisa';p.v=0;p.d=-p.d;SOM.toca('g_clique')}
   else if(p.e==='avisa'&&p.v>1.7){p.e='corre';p.v=0;p.bateu=0;SOM.toca('d_tapete')}
   else if(p.e==='corre'){const y=[30,-20,40];for(let i=0;i<3;i++){const x=correX(p,i);if(!p.bateu&&Math.abs(l.x-x)<85&&Math.abs(l.y-p.y-y[i])<75){p.bateu=1;machuca(l,vidaMax()*.25);l.y=p.y+(l.y>p.y?200:-200)}}if(p.v>2){p.e='';p.v=0}}}}
 // serra: a faixa aparece onde a pessoa está, e a pedra vem depois
 if(k===1&&cabe&&!pertoCast(l.x,l.y,900)){rolaT-=dt;if(rolaT<=0){rolaT=7+R()*5;ROLA.push({x:l.x+(R()-.5)*120,y:l.y-VH/2-1500,y0:l.y,v:0,bateu:0});SOM.toca('d_pedra',{t:.5})}}
 for(const o of ROLA){o.v+=dt;if(o.v>.9)o.y+=950*dt;if(R()<dt*7&&o.v>.9)poof(o.x+(R()-.5)*160,o.y-40,'#cfe0f6',2);
  for(const s of T){if(s.caida||Math.abs(s.x-o.x)>150)continue;if(s!==l){if(o.y>s.y-900&&o.y<s.y+100)s.x+=(s.x<o.x?-1:1)*620*dt;continue}if(!o.bateu&&Math.abs(s.x-o.x)<125&&Math.abs(s.y-o.y)<95){o.bateu=1;machuca(s,vidaMax()*.3);s.x=o.x+(s.x<o.x?-185:185);tremor=.3}}
  for(const z of Z)if(!z.morta&&Math.abs(z.x-o.x)<130&&Math.abs(z.y-o.y)<95)fere(z,99999);if(o.y>o.y0+VH/2+400)o.fim=1}
 if(ROLA.length)ROLA=ROLA.filter(o=>!o.fim);
 // cemitério: a mão aparece; quem se afasta não encontra ninguém
 covaT-=dt;if(k===7&&cabe&&covaT<=0&&Z.length<12){let o=null;vizinhos(l.x,l.y,260,(q)=>{if(q.t==='tumba'&&q.saiu!==G.dia)o=q});if(o){o.saiu=G.dia;covaT=8;COVA.push({x:o.x+(l.x>o.x?120:-120),y:o.y+80,v:0,k:'sky'});if(G.dia>=6)COVA.push({x:o.x+(l.x>o.x?-150:150),y:o.y+150,v:-.35,k:'aubs'});SOM.toca('d_mao')}}
 for(const o of COVA){o.v+=dt;if(!o.sai&&o.v>1.5){if(Math.hypot(l.x-o.x,l.y-o.y)>430)o.fim=1;else{o.sai=1;SOM.toca('g_corte');poof(o.x,o.y,'#8a6450',8)}}if(o.v>2.3&&!o.fim){o.fim=1;nasce(o.k,o.x,o.y+4,{vida});poof(o.x,o.y,'#8a6450',8)}}
 if(COVA.length)COVA=COVA.filter(o=>!o.fim)}
const correX=(p,i)=>p.x+p.d*(-1050+p.v*1500-i*330);
// ----- desenho -----
const vendo1=(x,y,a,b)=>Math.abs(x-cam.x)<VW/2+a&&Math.abs(y-cam.y)<VH/2+b;
function perigosChao(){for(const p of PERIGOS){
  if(p.t==='tapete'&&vendo1(p.x,p.y,920,320)){poe('tapete',p.x,p.y);if(p.e==='avisa'&&(p.v*5|0)%2===0)for(const i of[-1,0,1])poe('setaT'+(p.d>0?'<':''),p.x+i*560,p.y)}
  if(p.t==='festa'&&p.feito!==G.dia&&!G.noite&&p.e!=='some'&&vendo1(p.x,p.y,480,340))poe('roda',p.x,p.y);
  if(p.t==='luz'&&!G.noite&&p.e!=='apagou'&&vendo1(p.x,p.y+200,800,800)){const c=p.e?'#ff5f9f':'#ffe38a',X=px(p.x+44),Y=py(p.y-226),A=px(p.lx),C=py(p.ly),r=166*ESC,q=Math.atan2(C-Y,A-X)+1.571,s=82*ESC;cx.globalAlpha=.36;cx.fillStyle=c;cx.beginPath();cx.moveTo(X,Y);cx.lineTo(A+Math.cos(q)*r,C+Math.sin(q)*s);cx.lineTo(A-Math.cos(q)*r,C-Math.sin(q)*s);cx.fill();cx.globalAlpha=.72;elipse(p.lx,p.ly,166,82,c);cx.globalAlpha=.9;elipse(p.lx,p.ly,108,52,p.e?'#ffd0e4':'#fff6cf');cx.globalAlpha=1}}
 for(const o of ROLA){const w=240*ESC|0;cx.globalAlpha=.24;cx.fillStyle='#ff3355';cx.fillRect(px(o.x)-w/2|0,0,w,tela.height);cx.globalAlpha=.55;const d=(tempoT*420)%300;for(let y=Math.floor((cam.y-VH/2)/300)*300+d;y<cam.y+VH/2+100;y+=300)poe('setaP',o.x,y);cx.globalAlpha=1}
 for(const o of COVA)poe('racha',o.x+(o.k==='sky'?-110:90),o.y+70)}
function perigosLista(add){for(const p of PERIGOS){
  if(p.t==='tapete'&&vendo1(p.x,p.y,920,320)){for(let i=-3;i<4;i++){add(p.y-165,1,['poste',p.x+i*270,p.y-165]);if(i<3)add(p.y-164,1,['corda',p.x+i*270,p.y-255])}
   if(p.e==='avisa')add(p.y+30,1,['aubs'+(p.d<0?'<':''),p.x-p.d*Math.min(820,VW*.36),p.y+30]);if(p.e==='corre')for(let i=0;i<3;i++){const x=correX(p,i),y=p.y+[30,-20,40][i];if(Math.abs(x-p.x)<930){add(y,1,['aubs'+ANIM[1+((tempoT*12+i|0)&1)]+(p.d<0?'<':''),x,y+pulo(tempoT*15+i)]);add(y-1,1,['vento',x-p.d*(p.d<0?120:350),y-40])}}}
  if(p.t==='festa'&&vendo1(p.x,p.y,480,400)){add(p.y,1,['caixaSom',p.x,p.y]);if(!G.noite&&p.feito!==G.dia&&(!p.e||p.e==='grita'))DANCA.forEach((a,i)=>{const b=tempoT*(p.e?0:7)+i*1.3;add(p.y+a[2],1,[a[0]+(p.e?'':ANIM[1+((b*.5|0)&1)])+(((tempoT*.8+i|0)&1)?'<':''),p.x+a[1]+(p.e?0:Math.sin(b*.5)*22),p.y+a[2]+(p.e?0:pulo(b)*1.6)])})}
  if(p.t==='luz'&&vendo1(p.x,p.y,130,360))add(p.y,1,['torre',p.x,p.y])}
 for(const o of ROLA)if(vendo1(o.x,o.y,200,320))add(o.y,1,['rocha'+((o.y/150|0)&3),o.x,o.y]);
 for(const o of COVA)add(o.y,1,[o.sai?'sai_'+o.k:'mao',o.x,o.y])}
function perigosCima(){for(const p of PERIGOS){if(p.t==='festa'&&!G.noite&&p.feito!==G.dia&&vendo1(p.x,p.y,480,500)){if(!p.e)for(let i=0;i<3;i++){const v=(tempoT*.45+i/3)%1;cx.globalAlpha=1-v;poe('nota'+(i&1?'<':''),p.x+(i-1)*95+Math.sin(tempoT*3+i)*16,p.y-190-v*170);cx.globalAlpha=1}if(p.e==='grita')for(const a of DANCA)poe('exc',p.x+a[1],p.y+a[2]-255)}
  if(p.t==='tapete'&&p.e==='avisa')poe('exc',p.x-p.d*Math.min(820,VW*.36),p.y-225)}
 for(const z of Z)if(z.exc>0){z.exc-=.016;poe('exc',z.x,z.y-255)}}
// ----- arte -----
async function criaPerigos(){const {p,f,c,l,K}=L,el=(x,y,a,b,cor,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${cor}" ${e}/>`,st=(d,cor,w,e='')=>`<path d="${d}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`,g=(t,s)=>`<g transform="${t}">${s}</g>`,N=[];
 for(let i=0;i<4;i++)N.push(['rocha'+i,el(0,8,128,30,K,'opacity=".3"')+g(`translate(0 -112) rotate(${i*90+18})`,p('M-108,-34 L-66,-96 L12,-116 L84,-84 L114,-14 L98,62 L38,108 L-42,104 L-100,56Z','#a9c8e8',{w:9})+f('M-66,-96 L12,-116 L84,-84 L30,-40 L-40,-50Z','#e6f2ff')+f('M-108,-34 L-66,-96 L-40,-50 L-62,24 L-100,56Z','#cfe0f6')+f('M98,62 L38,108 L-42,104 L-6,48 L62,30Z','#6d8fbd')+st('M-40,-50 L30,-40 L62,30 L-6,48 L-62,24Z',K,6)),[-150,-250,300,290]]);
 N.push(['setaP',st('M-54,-34 L0,20 L54,-34','#ff3355',26),[-72,-52,144,92]],
 ['torre',el(0,6,80,22,K,'opacity=".3"')+l('M-50,0 L0,-210 L50,0 M-32,-76 H32 M-18,-134 H18',K,26)+l('M-50,0 L0,-210 L50,0 M-32,-76 H32 M-18,-134 H18','#5f7390',12)+g('translate(0 -236) rotate(28)',p('M-46,-40 L40,-58 L40,58 L-46,40Z','#3a4a66',{w:8})+p('M40,-62 h20 v124 h-20z','#ffd968',{w:8})+f('M-36,-26 L30,-40 V-18 L-36,-8Z','#6d83ab')),[-110,-330,230,350]],
 ['racha',f('M-96,4 L-50,-16 L-14,-8 L20,-28 L58,-10 L100,-16 L62,8 L26,2 L-6,20 L-46,8Z',K)+f('M-60,-2 L-14,-2 L20,-16 L56,-4 L20,-4 L-8,10Z','#7bff9c'),[-110,-40,220,70]]);
 const fr=p('M-116,14 C-108,-14 -84,-20 -66,-4 C-52,-18 -30,-14 -20,2 C-6,-12 22,-12 32,4 C46,-14 72,-16 82,0 C100,-12 116,0 118,18 C80,44 -78,46 -116,14Z','#8a6450',{w:8})+f('M-96,16 C-60,34 60,34 100,18 C70,38 -66,40 -96,16Z','#6b4a3a'),te=el(0,-2,108,32,K)+el(0,-4,97,24,'#3b2430');
 N.push(['mao',te+g('translate(-6 -4)',p('M-20,6 L-22,-52 L-44,-84 L-32,-96 L-14,-72 L-16,-116 L0,-118 L4,-76 L18,-112 L32,-106 L22,-66 L42,-78 L48,-64 L22,-36 L20,6Z','#8fae7a',{w:8}))+fr,[-130,-130,260,180]]);
 for(const [k,h] of [['sky',176],['aubs',150]])N.push(['sai_'+k,`${te}<svg x="-140" y="${-h}" width="280" height="${h}" viewBox="-20 -10 280 ${h}">${L.char(k,{})}</svg>${fr}`,[-150,-190,300,240]]);
 N.push(['caixaSom',el(0,6,96,24,K,'opacity=".3"')+p('M-74,0 V-170 H74 V0Z','#3a2168',{w:9})+c(0,-54,44,K)+c(0,-54,35,'#ff4fd0')+c(0,-54,15,K)+c(0,-128,27,K)+c(0,-128,19,'#38e0ff')+c(0,-128,8,K),[-110,-185,220,220]],
 ['roda',el(0,0,440,300,'#ff4fd0','opacity=".16"')+'<ellipse rx="440" ry="300" fill="none" stroke="#ff7cdc" stroke-width="10" stroke-dasharray="44 30" stroke-linecap="round"/>'+el(0,0,250,165,'#38e0ff','opacity=".22"'),[-460,-320,920,640]],
 ['nota',l('M-14,20 V-30 L22,-40 V8',K,22)+c(-24,22,20,K)+c(12,10,20,K)+l('M-14,20 V-30 L22,-40 V8','#ffe38a',10)+c(-24,22,13,'#ffe38a')+c(12,10,13,'#ffe38a'),[-56,-60,110,110]],
 ['exc',c(0,0,38,K)+c(0,0,30,'#ff3b4e')+l('M0,-15 V3','#fff',11)+c(0,16,6.5,'#fff'),[-42,-42,84,84]],
 ['tapete',f('M-900,-150 H900 V150 H-900Z',K)+f('M-890,-138 H890 V138 H-890Z','#e0287d')+f('M-890,-112 H890 V-98 H-890Z M-890,98 H890 V112 H-890Z','#ffc93c')+f('M-890,-60 H890 V60 H-890Z','#f04a96'),[-900,-150,1800,300]],
 ['poste',el(0,4,30,9,K,'opacity=".3"')+l('M0,0 V-92',K,22)+l('M0,0 V-92','#ffc93c',11)+c(0,-102,20,K)+c(0,-102,13,'#ffe38a')+l('M-20,0 H20',K,18)+l('M-18,0 H18','#ffc93c',8),[-36,-130,72,146]],
 ['corda',st('M0,0 Q135,70 270,0',K,24)+st('M0,0 Q135,70 270,0','#c4122b',12),[-16,-16,302,76]],
 ['setaT',[0,120,240].map((x,i)=>st(`M${x-90},-44 L${x-140},0 L${x-90},44`,'#fff',22,`opacity="${.95-i*.25}"`)).join(''),[-160,-64,330,128]],
 ['vento',[[-50,0,210],[10,-54,170],[60,-108,190]].map(a=>st(`M${a[0]+50},${a[1]} H${a[0]+50+a[2]}`,'#fff',13,'opacity=".85"')).join(''),[-20,-125,340,140]]);
 await Promise.all(N.map(a=>cria(a[0],a[1],a[2],1,/nota|setaT/.test(a[0])?1:0)))}
