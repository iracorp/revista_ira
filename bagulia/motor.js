'use strict';
// ===== MOTOR: transforma os desenhos em imagem pronta, lê o dedo e desenha a tela =====
const tela=document.getElementById('jogo'), cx=tela.getContext('2d',{alpha:false});
let DPR=1,ESC=1,VW=0,VH=0; // ESC = quantos pixels da tela valem 1 unidade do mundo
const cam={x:BASE.x,y:BASE.y}, SP={}, ANIM=['',' a',' b'];
// GIRA: a pessoa escolheu jogar deitada e o celular está em pé (rotação travada). O jogo gira inteiro, e os toques giram junto.
let GIRA=0;const LW=()=>(GIRA?innerHeight:innerWidth)||390,LH=()=>(GIRA?innerWidth:innerHeight)||844,VT=e=>GIRA?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY},RV=el=>{const r=el.getBoundingClientRect();return GIRA?{left:r.top,top:innerWidth-r.right,width:r.height,height:r.width}:{left:r.left,top:r.top,width:r.width,height:r.height}};
function mede(){const w=LW(),h=LH();DPR=Math.min(devicePixelRatio||1,QUAL.dpr);tela.width=w*DPR|0;tela.height=h*DPR|0;const e=Math.max(.3,Math.min(.62,Math.min(w/1080,h/1500)))*DPR;const mudou=Math.abs(e/ESC-1)>.04;ESC=mudou?e:ESC;VW=tela.width/ESC;VH=tela.height/ESC;return mudou}
const QUAL={dpr:2,sombra:1,part:1,nivel:2};
// svg -> canvas, uma vez só. caixa = [x,y,largura,altura] em volta do pé (0,0)
function rasteriza(svg,caixa,z){return new Promise(ok=>{const e=ESC*z,w=Math.ceil(caixa[2]*e),h=Math.ceil(caixa[3]*e),im=new Image();
 im.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);ok({c,ox:caixa[0]*e,oy:caixa[1]*e,w,h})};im.onerror=()=>{console.warn('desenho falhou');ok(null)};
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${caixa.join(' ')}">${svg}</svg>`)})}
function espelha(s){const c=document.createElement('canvas');c.width=s.w;c.height=s.h;const g=c.getContext('2d');g.translate(s.w,0);g.scale(-1,1);g.drawImage(s.c,0,0);return{c,ox:-(s.ox+s.w),oy:s.oy,w:s.w,h:s.h}}
const FEITOS={};
async function cria(nome,svg,caixa,z=1,flip=0){FEITOS[nome]=[svg,caixa,z,flip];const s=await rasteriza(svg,caixa,z);if(s){SP[nome]=s;if(flip)SP[nome+'<']=espelha(s)}}
const SOMBRA=(w,y=0)=>`<ellipse cx="0" cy="${y}" rx="${w}" ry="${w*.26}" fill="#1b0b16" opacity=".3"/>`;
const boneca=(k,o,g=0)=>`${SOMBRA(66)}<g transform="rotate(${g}) translate(-120 -240)">${L.char(k,o)}</g>`;
const ROUPA=r=>({folha:{},couro:L.COURO,pink:{dress:L.RUFF('#ff7cc8','#ffb3e0'),boot:'#ff7cc8'},natal:{dress:L.RUFF('#e0183a','#fff'),boot:'#e0183a',ear:'#38e08a'},cristal:{tc:'#cfe6ff',sc:'#9fdcff',sd:'#5f9fe6',boot:'#cfe6ff',wg:['#e6f6ff','#9fdcff']},mel:{tc:'#ffc93c',sc:'#ffc93c',sd:'#d9861a',boot:'#5a2c12',wg:['#fff3c4','#ffc93c']},neon:{tc:'#1b0b16',sc:'#38e08a',sd:'#12a377',boot:'#38e08a',wg:['#b9ffd9','#38e08a']}}[r]||{});
const Z_IRMA=.86,Z_ZUMBI=.78;
async function criaIrma(k,forma,roupa){const o=forma?L.forma(k,forma):ROUPA(roupa),cxa=forma?[-200,-300,400,320]:[-135,-255,270,275],id=k+forma+roupa,arma=P.ARM[k];
 const mach={arma:L.machado(),pos:[178,150,.95,28]},mach2={arma:L.machado(),pos:[186,172,.95,78]},pic={arma:P.picareta,pos:[182,146,1.05,6]},pic2={arma:P.picareta,pos:[190,172,1.05,52]};
 const l=[['',arma,0],[' a',arma,-4],[' b',arma,4],[' m',mach,0],[' n',mach2,5],[' p',pic,0],[' q',pic2,5]];
 await Promise.all(l.map(([s,a,g])=>cria(id+s,boneca(k,{...o,...a},g),cxa,Z_IRMA,1)));return id}
async function criaZumbis(){const l=[];for(const k of['sky','aubs','tw'])[0,-5,5].forEach((g,i)=>l.push(cria(k+ANIM[i],boneca(k,{},g),[-135,-265,270,285],Z_ZUMBI,1)));await Promise.all(l)}
const c0=(g,k=1,y=0)=>`<g transform="translate(0 ${y}) scale(${k})">${g}</g>`;
async function criaCenario(diz){const t=[['g_seta',L.p('M-26,-70 H26 V-26 H54 L0,34 L-54,-26 H-26Z','#ffe38a',{w:10}),[-66,-84,132,132],1],['g_anel','<ellipse rx="150" ry="62" fill="#ffe38a" opacity=".3"/><ellipse rx="150" ry="62" fill="none" stroke="#1b0b16" stroke-width="20"/><ellipse rx="150" ry="62" fill="none" stroke="#ffe38a" stroke-width="10"/>',[-170,-80,340,160],1]];
 REG.forEach((r,k)=>[1.35,1.75].forEach((z,i)=>t.push(['arv'+k+i,SOMBRA(46)+P.arv(r[2],r[3]),[-66,-156,132,172],z])));
 REG.forEach((r,k)=>t.push(['tufo'+k,L.f('M-30,0 C-26,-16 -20,-24 -18,-30 C-14,-20 -10,-12 -8,0Z M-8,0 C-6,-22 2,-36 6,-42 C8,-28 10,-14 12,0Z M12,0 C16,-14 22,-22 28,-26 C28,-14 26,-6 24,0Z',r[2],'opacity=".55"'),[-34,-46,68,50],1.4]));
 t.push(['roxa',SOMBRA(46)+L.TREES.roxa,[-66,-156,132,172],1.7],['ouro',SOMBRA(46)+L.TREES.ouro,[-66,-156,132,172],1.7],['toco',SOMBRA(30)+L.p('M-16,0 L-13,-22 C-6,-28 6,-28 13,-22 L16,0 C6,5 -6,5 -16,0Z','#8a5230')+L.f('M-11,-22 C-5,-26 5,-26 11,-22 C5,-18 -5,-18 -11,-22Z','#eab67e'),[-34,-32,68,44],1.5],
 ['pedra',SOMBRA(64)+P.pedra(),[-72,-84,144,104],1.25],['cristal',SOMBRA(64)+P.pedra('#cfe6ff','#8fb4dc'),[-72,-84,144,104],1.25],['veio',SOMBRA(64)+P.pedra('#8fa3bd','#5f7390')+P.at(-16,-34,P.ferro,.9)+P.at(20,-22,P.ferro,.7),[-72,-84,144,104],1.3],['tumba',SOMBRA(34)+L.p('M-26,0 V-44 C-26,-70 26,-70 26,-44 V0Z','#d9d4e6')+L.l('M-10,-40 H10','#8c86a6',5),[-38,-70,76,82],1.5],
 ['espelho',P.A.espelho,[-76,-200,152,232],1.15],['bau',SOMBRA(80)+P.A.bau,[-86,-118,172,142],1.1],['bau2',SOMBRA(80)+P.A.bau.replace('M-72,-58 C-72,-112 72,-112 72,-58Z','M-72,-58 L-60,-122 L60,-122 L72,-58Z').replaceAll('#c98a4e','#8a5230'),[-86,-130,172,154],1.1],['mala',SOMBRA(90)+P.A.mala,[-98,-146,196,170],1],['roupa',SOMBRA(90)+P.A.roupa,[-112,-178,224,206],1.1],['estrela',SOMBRA(60,14)+P.A.estrela,[-86,-192,212,226],1],['oculos',SOMBRA(70)+P.A.ira,[-116,-130,232,150],.9],
 ['tenda0',SOMBRA(120,4)+L.CASAS[0],[-140,-222,280,248],1.2],['tenda1',SOMBRA(120,4)+L.CASAS[1],[-140,-222,280,248],1.3],['tenda2',SOMBRA(120,4)+L.CASAS[2],[-140,-222,280,248],1.35],['tenda3',SOMBRA(130,4)+L.CASAS[3],[-150,-232,300,258],1.4],['tenda4',SOMBRA(140,4)+L.CASAS[4],[-160,-242,320,268],1.5],
 ['muro1',L.WALL[0],[-68,-92,136,108],1],['muro2',L.WALL[1],[-68,-92,136,108],1],['muro3',L.WALL[2],[-68,-92,136,108],1],
 ['jaula',SOMBRA(56,48)+L.jaula(),[-66,-94,132,160],1.3],['premio',SOMBRA(40,10)+L.trofeu(),[-62,-72,124,96],1.2],['presente',SOMBRA(90,70)+L.caixa({mini:1}),[-112,-134,224,226],.55],['cobra',SOMBRA(40,40)+L.snake(),[-54,-60,112,112],1.4],
 ['flor',SOMBRA(20)+[0,72,144,216,288].map(a=>`<g transform="translate(0 -34) rotate(${a})">${L.c(0,-13,12,L.K)+L.c(0,-13,8.5,'#fff3c4')}</g>`).join('')+L.c(0,-34,9,'#e0702e')+L.l('M0,-22 V0','#12a377',6),[-34,-70,68,80],1.1],['mel',L.mel(1),[-86,-46,160,86],1.4]);
 const loja=L.p('M-104,0 V-120 h208 V0Z','#8a5230')+L.p('M-84,-22 V-96 h168 v74z','#3a1530')+P.at(-40,-58,P.relogio(26,.25))+P.at(38,-58,P.mapinha,.52)+L.p('M-118,-30 h236 v34 h-236z','#c98a4e')+L.p('M-120,-116 L-100,-176 L100,-176 L120,-116 C110,-92 86,-92 80,-116 C74,-92 46,-92 40,-116 C34,-92 6,-92 0,-116 C-6,-92 -34,-92 -40,-116 C-46,-92 -74,-92 -80,-116 C-86,-92 -110,-92 -120,-116Z','#ff5fb4')+L.f('M-38,-116 L-32,-174 L32,-174 L38,-116 C32,-98 8,-98 1,-116 C-6,-98 -32,-98 -38,-116Z','#fff');
 t.push(['loja',SOMBRA(125)+loja,[-130,-186,260,214],1]);
 [0,1,2].forEach(n=>[0,1].forEach(q=>t.push(['fogo'+n+q,c0(L.fire(n),1+q*.05),[-74,-100,148,140],1.15])));
 CASTELOS.forEach(k=>t.push(['cast_'+k,SOMBRA(150,4)+P.MINI[k],[-176,-250,352,290],3]));
 ['lenhadora','foguista','construtora','catadora'].forEach(k=>t.push(['aj_'+k,SOMBRA(50)+`<g transform="translate(-120 -240)">${L.ajud(k)}</g>`,[-130,-250,260,270],.62]));
 {const cr=(s,a,b)=>`<g transform="scale(${s})"><path d="M-6,-120 C64,-66 64,66 -6,120 C24,52 24,-52 -6,-120Z" fill="${a}" stroke="${L.K}" stroke-width="${11/s}" stroke-linejoin="round" paint-order="stroke"/><path d="M14,-78 C42,-34 42,34 14,78 C28,32 28,-32 14,-78Z" fill="${b}"/></g>`,no=c=>`<path d="M-12,20 V-26 L22,-34 V10" fill="none" stroke="${L.K}" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="-22" cy="20" rx="17" ry="14" fill="${L.K}"/><ellipse cx="12" cy="11" rx="17" ry="14" fill="${L.K}"/><path d="M-12,20 V-26 L22,-34 V10" fill="none" stroke="${c}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="-22" cy="20" rx="11" ry="8.5" fill="${c}"/><ellipse cx="12" cy="11" rx="11" ry="8.5" fill="${c}"/>`;
  for(const [n,a,b] of [['som','#ff4fae','#ffc1e3'],['bis','#ffc93c','#fff6d0'],['refrao','#ff7cc8','#ffe0f1'],['show','#ff2f9d','#ff9bd2']])t.push([n,cr(1,a,b),[-20,-132,90,264],n==='show'?2.4:n==='refrao'?1.6:1.1]);t.push(['nota',no('#ffc93c'),[-60,-60,120,110],.8])}
 {const K=L.K,es=(r,c,w)=>{let d='';for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r*.5:r;d+=(i?'L':'M')+(q*Math.cos(a)).toFixed(1)+','+(q*Math.sin(a)).toFixed(1)}return`<path d="${d}Z" fill="${c}" ${w?`stroke="${K}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"`:''}/>`};
  // o reflexo da Cady: ela mesma, em luz rosa
  const mist=h=>{const n=parseInt(h.slice(1),16),q=[n>>16,n>>8&255,n&255],r=[255,176,208];return'#'+q.map((v,i)=>Math.round(v*.5+r[i]*.5).toString(16).padStart(2,'0')).join('')},bo=L.char('cady',P.ARM.cady),so=bo.replace(/(fill|stroke)="#[0-9a-f]+"/gi,'$1="#ff8fc4"').replace(/opacity="[^"]*"/g,'');
  t.push(['reflexo',`<g transform="translate(-120 -240)">${[[-6,0],[6,0],[0,-6],[4,-4],[-4,-4]].map(([x,y])=>`<g transform="translate(${x} ${y})">${so}</g>`).join('')}${bo.replace(/#[0-9a-f]{6}/gi,mist)}</g>`,[-145,-260,290,285],.86,1],
   ['luzc',es(34,'#ff4d6d',1)+es(17,'#ffe3ec'),[-45,-45,90,90],1],
   ['alvo',`<circle r="50" fill="none" stroke="${K}" stroke-width="24"/><circle r="50" fill="none" stroke="#ffc93c" stroke-width="11"/><path d="M0,-74 V-44 M0,74 V44 M-74,0 H-44 M74,0 H44" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M0,-74 V-44 M0,74 V44 M-74,0 H-44 M74,0 H44" stroke="#ffc93c" stroke-width="10" stroke-linecap="round"/>`+L.cora(.62,'#ff4d6d',9),[-90,-90,180,180],.8],
   ['cela',`<ellipse rx="86" ry="34" fill="#ff4d6d" stroke="${K}" stroke-width="9" paint-order="stroke"/><ellipse rx="58" ry="20" fill="#ffb3c6"/>`,[-95,-45,190,90],1],
   ['grade',[-66,-24,24,66].map(x=>`<path d="M${x},${Math.abs(x)>40?-8:14} V-150" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M${x},${Math.abs(x)>40?-8:14} V-150" stroke="#ffe3ec" stroke-width="8" stroke-linecap="round"/>`).join('')+`<ellipse cy="-152" rx="78" ry="24" fill="none" stroke="${K}" stroke-width="20"/><ellipse cy="-152" rx="78" ry="24" fill="none" stroke="#ff4d6d" stroke-width="10"/>`,[-95,-190,190,220],1],
   ['raiog',`<path d="M-10,-24 C120,-96 220,-104 1500,-104 V104 C220,104 120,96 -10,24Z" fill="#ff4d6d" stroke="${K}" stroke-width="18" stroke-linejoin="round" paint-order="stroke"/><path d="M0,-14 C130,-62 220,-66 1500,-66 V66 C220,66 130,62 0,14Z" fill="#ff9fcb"/><path d="M10,-7 C140,-28 220,-30 1500,-30 V30 C220,30 140,28 10,7Z" fill="#fff"/>`,[-25,-118,1525,236],.5])}
 t.push(['flecha',L.arrow(),[-44,-16,88,32],1],['bolha',L.c(0,0,26,L.K)+L.c(0,0,22,'#b9ffd9')+L.c(-3,-3,16,'#e6fff2')+L.l('M-12,-3 a12,12 0 0 1 11,-10','#12a377',4),[-30,-30,60,60],1],['agulha',`<g transform="rotate(45)">${L.needle()}</g>`,[-60,-60,120,120],.8],['cobrinha',L.snake(),[-54,-60,112,112],.55],['coroa',L.crown(0,0,1),[-40,-34,80,60],1],['moeda',L.coin(),[-24,-24,48,48],1.05],['disco',L.disco(1,1),[-46,-62,104,108],1],['coracao',L.p('M0,50 C-66,6 -62,-50 -26,-50 C-10,-50 0,-38 0,-28 C0,-38 10,-50 26,-50 C62,-50 66,6 0,50Z','#f0285f'),[-60,-56,120,112],.55],['toco2',L.log(),[-36,-14,72,28],1],['brita',P.brita,[-28,-24,56,44],1],['ferro',P.ferro,[-32,-18,66,34],1]);
 let n=0;for(let i=0;i<t.length;i+=8){await Promise.all(t.slice(i,i+8).map(a=>cria(a[0],a[1],a[2],a[3],a[0]==='aj')));n+=8;diz&&diz(Math.min(1,n/t.length))}}
// desenha um sprite no mundo, sempre em pixel inteiro (é o jeito mais leve)
function poe(nome,x,y){const s=SP[nome];if(!s)return;cx.drawImage(s.c,(x-cam.x)*ESC+s.ox+tela.width/2|0,(y-cam.y)*ESC+s.oy+tela.height/2|0)}
function gira(nome,x,y,a,k=1){const s=SP[nome];if(!s)return;const c=Math.cos(a)*k,q=Math.sin(a)*k;cx.setTransform(c,q,-q,c,(x-cam.x)*ESC+tela.width/2,(y-cam.y)*ESC+tela.height/2);cx.drawImage(s.c,s.ox,s.oy);cx.setTransform(1,0,0,1,0,0)}
const px=x=>(x-cam.x)*ESC+tela.width/2, py=y=>(y-cam.y)*ESC+tela.height/2;
// texto vira imagem também, pra não desenhar letra a cada quadro
const TXT=new Map();function txt(t,cor,tam){const k=t+cor+tam;let s=TXT.get(k);if(!s){if(TXT.size>250)TXT.clear();const c=document.createElement('canvas'),g=c.getContext('2d'),f=tam*ESC;g.font=`${f}px Anton, Impact, sans-serif`;const w=g.measureText(t).width+f*.4;c.width=Math.ceil(w);c.height=Math.ceil(f*1.5);g.font=`${f}px Anton, Impact, sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=f*.2;g.strokeStyle='#1b0b16';g.strokeText(t,c.width/2,c.height/2);g.fillStyle=cor;g.fillText(t,c.width/2,c.height/2);s=c;TXT.set(k,s)}return s}
function poeTxt(t,x,y,cor='#fff',tam=46){const s=txt(t,cor,tam);cx.drawImage(s,px(x)-s.width/2|0,py(y)-s.height/2|0)}
function barra(x,y,w,v,cor,h=16){const X=px(x-w/2)|0,Y=py(y)|0,W=w*ESC|0,HH=h*ESC|0,m=Math.max(1,3*ESC|0);cx.fillStyle='#1b0b16';cx.fillRect(X,Y,W,HH);cx.fillStyle=cor;cx.fillRect(X+m,Y+m,(W-2*m)*Math.max(0,Math.min(1,v))|0,HH-2*m)}
// ===== CONTROLES =====
// CTRL é o que a pessoa escolheu: modo (dedo ou setas), lado do botão de poder e tamanho
const CTRL={modo:'dedo',lado:'dir',tam:'m',tela:'auto'};try{Object.assign(CTRL,JSON.parse(localStorage.getItem('seumacai_ctrl'))||{})}catch(e){}
const DEDO={on:false,id:null,x0:0,y0:0,dx:0,dy:0},PAD={id:null,dx:0,dy:0},MIRA={id:null,on:false,a:0,mouse:0,mx:0,my:0},TECLA={};
function soltaTudo(){DEDO.on=false;DEDO.id=null;DEDO.dx=DEDO.dy=0;for(const k in TECLA)TECLA[k]=0;soltaPad();soltaMira()}
// 1. um dedo: o controle nasce onde a pessoa encosta. Com o mouse, a tela serve pra mirar
tela.addEventListener('pointerdown',e=>{SOM.liga();if(e.pointerType==='mouse'){miraMouse(e);return}MIRA.mouse=0;if(CTRL.modo!=='dedo'||DEDO.on)return;DEDO.on=true;DEDO.id=e.pointerId;{const p=VT(e);DEDO.x0=p.x;DEDO.y0=p.y}DEDO.dx=DEDO.dy=0;try{tela.setPointerCapture(e.pointerId)}catch(_){}});
const miraMouse=e=>{MIRA.mouse=1;const p=VT(e);MIRA.mx=p.x*DPR;MIRA.my=p.y*DPR};
tela.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){miraMouse(e);return}if(!DEDO.on||e.pointerId!==DEDO.id)return;const p=VT(e);let x=p.x-DEDO.x0,y=p.y-DEDO.y0;const d=Math.hypot(x,y),m=52;if(d>m){DEDO.x0+=x-x/d*m;DEDO.y0+=y-y/d*m;x=x/d*m;y=y/d*m}DEDO.dx=x/m;DEDO.dy=y/m});
const solta=e=>{if(e.pointerId===DEDO.id){DEDO.on=false;DEDO.id=null;DEDO.dx=DEDO.dy=0}};tela.addEventListener('pointerup',solta);tela.addEventListener('pointercancel',solta);
// 2. setinhas: 8 direções, dá pra escorregar o dedo de uma pra outra
const elPad=document.getElementById('setas'),elMira=document.getElementById('mira');
function soltaPad(){PAD.id=null;PAD.dx=PAD.dy=0;elPad.className=''}
function movePad(e){const r=RV(elPad),p=VT(e),x=p.x-r.left-r.width/2,y=p.y-r.top-r.height/2;if(Math.hypot(x,y)<r.width*.09){PAD.dx=PAD.dy=0;elPad.className='';return}const a=Math.round(Math.atan2(y,x)/.7854)*.7854;PAD.dx=Math.cos(a);PAD.dy=Math.sin(a);elPad.className=(PAD.dy<-.3?'c ':PAD.dy>.3?'b ':'')+(PAD.dx<-.3?'e':PAD.dx>.3?'d':'')}
// 3. direção: vira a boneca e mira
function soltaMira(){MIRA.id=null;MIRA.on=false;elMira.className='';elMira.style.setProperty('--mx','0px');elMira.style.setProperty('--my','0px')}
function moveMira(e){const r=RV(elMira),p=VT(e),m=r.width*.3;let x=p.x-r.left-r.width/2,y=p.y-r.top-r.height/2;const d=Math.hypot(x,y)||1;if(d>m){x=x/d*m;y=y/d*m}MIRA.on=d>r.width*.1;if(MIRA.on)MIRA.a=Math.atan2(y,x);const k=elMira.offsetWidth/r.width;elMira.className=MIRA.on?'on':'';elMira.style.setProperty('--mx',x*k+'px');elMira.style.setProperty('--my',y*k+'px');elMira.style.setProperty('--ma',MIRA.a+'rad')}
for(const [el,o,mv,so] of [[elPad,PAD,movePad,soltaPad],[elMira,MIRA,moveMira,soltaMira]]){el.addEventListener('pointerdown',e=>{e.preventDefault();SOM.liga();if(e.pointerType!=='mouse')MIRA.mouse=0;if(o.id!==null)return;o.id=e.pointerId;try{el.setPointerCapture(e.pointerId)}catch(_){}mv(e)});el.addEventListener('pointermove',e=>{if(e.pointerId===o.id)mv(e)});for(const t of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(t,e=>{if(e.pointerId===o.id)so()});el.addEventListener('contextmenu',e=>e.preventDefault())}
document.addEventListener('touchmove',e=>{if(e.target===tela||elPad.contains(e.target)||elMira.contains(e.target))e.preventDefault()},{passive:false});tela.addEventListener('contextmenu',e=>e.preventDefault());
// pra onde a líder está mirando: null = ela escolhe sozinha
function mira(){if(MIRA.on)return MIRA.a;const l=T[lider];if(!MIRA.mouse||!l)return null;return Math.atan2(MIRA.my-py(l.y-70),MIRA.mx-px(l.x))}
// 4. teclado
let usouTecla=0;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase(),jogando=rodando&&!pausado;SOM.liga();if(!usouTecla&&rodando){usouTecla=1;aplicaCtrl()}
 if(jogando){TECLA[k]=1;if(k===' '||k.startsWith('arrow'))e.preventDefault()}if(e.repeat)return;
 if(jogando){if(k===' ')usaMagia();else if(k==='e')ACOES.acao();else if(k==='m')abreMapa();else if(k==='l')ACOES.lojaT();else if(k==='q'){for(let i=1;i<T.length;i++){const s=T[(lider+i)%T.length];if(!s.caida){trocaLider(s.k);break}}}else if(k==='escape'||k==='p')ACOES.pausa()}
 else if($('#janela').className.startsWith('on')){if(mao.length&&k>='1'&&k<='4')usaCarta(+k-1);else if($('#janela .xis')&&(k==='escape'||(rodando&&(k==='m'||k==='l'||k==='p'))))fecha()}});
addEventListener('keyup',e=>TECLA[e.key.toLowerCase()]=0);addEventListener('blur',soltaTudo);
function direcao(){let x=DEDO.dx+PAD.dx,y=DEDO.dy+PAD.dy;if(TECLA.a||TECLA.arrowleft)x-=1;if(TECLA.d||TECLA.arrowright)x+=1;if(TECLA.w||TECLA.arrowup)y-=1;if(TECLA.s||TECLA.arrowdown)y+=1;const d=Math.hypot(x,y);return d<.18?{x:0,y:0}:d>1?{x:x/d,y:y/d}:{x,y}}
