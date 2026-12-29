'use strict';
// ===== MINI DESAFIOS: um em cada casinha, antes da chefona =====
// cada etapa certa quebra um pedaço do escudo e solta uma parte da guarda
const DES_T={dj:['REPETE A BATIDA','Olha a ordem das luzes e pisa igual.'],nick:['ESTÁTUA','Desliga as 4 tomadas. Na luz vermelha, não se mexe.'],caixa:['ACHE O PAR','Abre os presentes de dois em dois.'],rainha:['FAVO QUE CAI','O chão cai atrás de você. Passa nas 4 colmeias.']};
const MEIO=AW/2,PADS={gota:[MEIO,1150],nota:[MEIO-330,1330],cor:[MEIO+330,1330],sol:[MEIO,1510]},TOM={sol:440,nota:587,cor:740,gota:880},ITENS=['coroa','fone','disco','salto'];
const TOMADAS=[[330,900],[AW-330,900],[330,1560],[AW-330,1560]];
const HEX=33/PONTO,HX_=HEX*1.732,HY_=HEX*.93;
// caminho do palácio: começa embaixo, passa nas 4 colmeias e termina no trono
const ROTA=[[MEIO,2170],[430,1880],[1590,1590],[430,1240],[1590,960],[MEIO,620]];
function comecaDes(){const A=ARENA,k=A.k;const d=A.des={k,on:1,n:0,t:0,q:[],e:'',msg:DES_T[k]};
 if(k==='dj'){d.e='mostra';d.t=-1.2;d.seq=novaSeq(2)}
 if(k==='nick'){d.e='apagada';d.t=2.6;d.feitas=[0,0,0,0];d.seg=0}
 if(k==='caixa'){const l=[...ITENS,...ITENS];for(let i=7;i>0;i--){const j=R()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}d.cx=l.map((it,i)=>({it,x:AW*(.16+.227*(i%4)),y:i<4?1010:1500,cor:i*3%4,ab:0,ok:0,s:0}));d.ab=[];A.blocos=d.cx.map(c=>({x:c.x,y:c.y-14,r:98,c}))}
 if(k==='rainha'){d.fav=new Map();d.colm=ROTA.slice(1,5).map(([x,y])=>({x,y,ok:0}));const poeF=(i,j,fixo)=>{const x=i*HX_+(j&1)*HX_/2,y=j*HY_,id=i+','+j;if(x<60||x>AW-60||y<480||y>AH-40)return;const o=d.fav.get(id);if(o){o.fixo=o.fixo||fixo;return}d.fav.set(id,{x,y,v:0,fixo})};
  for(let a=0;a<ROTA.length;a++){const [x,y]=ROTA[a],r=a===0?250:a===5?230:150;for(let j=(y-r)/HY_|0;j<=(y+r)/HY_+1;j++)for(let i=(x-r)/HX_-1|0;i<=(x+r)/HX_+1;i++){const X=i*HX_+(j&1)*HX_/2,Y=j*HY_;if(Math.hypot(X-x,(Y-y)*1.3)<r)poeF(i,j,1)}
   if(a<5){const [u,v]=ROTA[a+1],n=40;for(let q=0;q<=n;q++){const X=x+(u-x)*q/n,Y=y+(v-y)*q/n;for(let j=(Y-90)/HY_|0;j<=(Y+90)/HY_+1;j++)for(let i=(X-150)/HX_-1|0;i<=(X+150)/HX_+1;i++){const p=i*HX_+(j&1)*HX_/2,w=j*HY_;if(Math.hypot(p-X,(w-Y)*1.5)<118)poeF(i,j,0)}}}}
  d.volta=0;const l=L0();l.x=MEIO;l.y=2170}
 faixa(d.msg[0],d.msg[1])}
const novaSeq=n=>{const l=[];while(l.length<n){const k=Object.keys(PADS)[R()*4|0];if(l[l.length-1]!==k)l.push(k)}return l};
function erraDes(k,n){SOM.toca('v_caiu',{v:.6});tremor=Math.max(tremor,.15);const l=L0();for(let i=0;i<n;i++){const a=R()*6.283;nasce(k,lim(l.x+Math.cos(a)*620,200,AW-200),lim(l.y+Math.sin(a)*420,620,AH-160))}}
function etapaDes(x,y){const A=ARENA,d=A.des,o=A.objs[d.n];d.n++;SOM.toca('ds_'+(A.k==='rainha'?'caixa':A.k==='nick'?'caixa':A.k),{v:.9});if(o){o.pego=1;A.falta=4-d.n;poof(o.x,o.y,'#ffe38a',14);SOM.toca('g_bomba')}tremor=.2;
 const g=CHEFE[A.k].guardas,r=Math.round((g-(g/5|0))/4);if(A.k==='rainha')d.guarda=(d.guarda||0)+r;else guardas(r,lim(x,500,AW-500),lim(y-300,700,AH-500))}
function fimDes(){const d=ARENA.des;d.on=0;ARENA.blocos=[];if(ARENA.k==='rainha'){for(const s of T){if(s!==L0()){s.x=L0().x+(R()-.5)*300;s.y=L0().y+140+R()*80;poof(s.x,s.y,'#ffd968',8)}}guardas(Math.min(26,d.guarda||0),MEIO,1500)}}
const parada=()=>!L0().andando;
function passoDes(dt){const A=ARENA,d=A.des,l=L0();if(!d||!d.on||!l)return;if(Z.length&&A.k!=='rainha'){d.luta=1;return}if(d.luta){d.luta=0;d.t=d.e==='mostra'?-.8:Math.max(d.t,1.4);if(A.k==='nick')d.e='apagada'}if(d.n>=4&&A.k!=='rainha'){fimDes();return}
 d.v=(d.v||0)+dt;
 if(A.k==='dj'){d.t+=dt;if(d.e==='mostra'){const i=Math.floor(d.t/.62);if(d.t>=0&&i<d.seq.length&&d.tocou!==i){d.tocou=i;SOM.nota(TOM[d.seq[i]],.3,'square',.16)}if(i>=d.seq.length){d.e='vez';d.i=0;d.t=0;d.pe=null;d.tocou=-1}}
  else{let p=null;for(const k in PADS){const q=PADS[k];if(Math.abs(l.x-q[0])/172+Math.abs(l.y-q[1])/94<.95)p=k}if(p!==d.pe){d.pe=p;d.fica=0;d.usou=0}else if(p&&!d.usou){d.fica+=dt;if(d.fica>.14){d.usou=1;SOM.nota(TOM[p],.32,'square',.18);d.brilha=p;d.bt=.3;if(d.seq[d.i]===p){d.i++;if(d.i>=d.seq.length){const q=PADS[p];etapaDes(q[0],q[1]);d.e='mostra';d.t=-1;d.seq=novaSeq([2,3,3,4][d.n]||4)}}else{aviso('Errou! Olha de novo.');erraDes('sky',2);d.e='mostra';d.t=-1.4}}}}if(d.bt>0)d.bt-=dt}
 if(A.k==='nick'){d.t-=dt;if(d.t<=0){if(d.e==='apagada'){d.e='avisa';d.t=.75;SOM.nota(660,.12,'square',.14);SOM.nota(660,.12,'square',.14,0,.25)}else if(d.e==='avisa'){d.e='vivo';d.t=1.5+R()*.7;d.g=.22;d.pego=0;SOM.toca('ds_nick')}else{d.e='apagada';d.t=2.4+R()*1.3}}
  if(d.e==='vivo'){d.g-=dt;if(d.g<0&&!d.pego&&!parada()){d.pego=1;aviso('Te pegaram se mexendo ao vivo!');machuca(l,vidaMax()*.12);erraDes('aubs',2)}}
  let i=TOMADAS.findIndex(([x,y],i)=>!d.feitas[i]&&Math.hypot(l.x-x,l.y-y-20)<135);if(i>=0&&d.e!=='vivo'){d.seg+=dt;d.qual=i;if(d.seg>.55){d.feitas[i]=1;d.seg=0;etapaDes(TOMADAS[i][0],TOMADAS[i][1])}}else{d.seg=0;d.qual=-1}}
 if(A.k==='caixa'){if(d.fecha>0){d.fecha-=dt;if(d.fecha<=0){const [a,b]=d.ab;if(a.it===b.it){a.ok=b.ok=1;A.blocos=A.blocos.filter(q=>!q.c.ok);etapaDes((a.x+b.x)/2,(a.y+b.y)/2)}else{a.ab=b.ab=0;erraDes('aubs',1);aviso('Não era o par.')}d.ab=[]}}else for(const c of d.cx){if(c.ab||c.ok)continue;if(l.andando&&Math.hypot(l.x-c.x,(l.y-c.y+14)*1.5)<112){c.s+=dt;if(c.s>.13){c.s=0;c.ab=1;SOM.toca('g_bau');d.ab.push(c);if(d.ab.length===2)d.fecha=d.ab[0].it===c.it?.7:1;break}}else c.s=0}}
 if(A.k==='rainha'){if(d.cai>0){d.cai-=dt;l.preso=.1;if(d.cai<=0){const p=ROTA[d.volta];l.x=p[0];l.y=p[1]+10;l.inv=1.2;for(const f of d.fav.values())f.v=0;machuca2(l,vidaMax()*.08)}return}
  let b=null,m=1e9;for(const f of d.fav.values()){if(f.v>0){f.v+=dt;if(f.v>4.2&&!f.fixo)f.v=0}const q=(f.x-l.x)**2+((f.y-l.y)*1.6)**2;if(q<m){m=q;b=f}}
  if(!b||m>(HEX*1.12)**2||(b.v>1.05)){d.cai=.75;SOM.toca('v_caiu');poof(l.x,l.y,'#ffc93c',12);return}if(!b.fixo&&!b.v){b.v=.001;if((d.som||0)<tempoT){d.som=tempoT+.35;SOM.toca('ds_rainha',{v:.45})}}
  const c=d.colm[d.n];if(c&&Math.hypot(l.x-c.x,l.y-c.y)<150){c.ok=1;d.volta=d.n+1;etapaDes(c.x,c.y)}if(d.n>=4&&Math.hypot(l.x-MEIO,l.y-620)<190)fimDes()}}
const machuca2=(s,d)=>{const i=s.inv;s.inv=0;s.hp=Math.max(s.hp,d+5);machuca(s,d);s.inv=i};
// onde as outras esperam enquanto uma joga
const filaDes=i=>[MEIO+[-420,-210,210,420][i%4],ARENA.k==='rainha'?2230+(i%2)*30:AH-150];
// ----- desenho: chão -----
function desChao(){const d=ARENA&&ARENA.des;if(!d||!d.on)return;const l=L0();
 if(d.k==='dj'){const i=d.e==='mostra'&&d.t>=0?Math.floor(d.t/.62):-1,ac=i>=0&&d.t%.62<.48?d.seq[i]:d.bt>0?d.brilha:null;for(const k of['gota','nota','cor','sol']){const q=PADS[k];if(ac===k)brilhoP(q[0],q[1],300,{gota:'60,255,190',nota:'255,92,208',cor:'255,80,100',sol:'255,210,80'}[k],.6);fig('pad_'+k+(ac===k?1:0),q[0],q[1])}}
 if(d.k==='nick'){const v=d.e==='vivo',a=d.e==='avisa';for(let i=0;i<4;i++){const x=MEIO+Math.sin(tempoT*.5+i*1.6)*620,y=1150+Math.cos(tempoT*.37+i*2.1)*380;if(v||a&&(tempoT*8|0)%2){cx.globalAlpha=.16;cx.fillStyle='#ffe6a0';cx.beginPath();const X0=px(MEIO+(i-1.5)*380),X=px(x),Y=py(y);cx.moveTo(X0-6,0);cx.lineTo(X0+6,0);cx.lineTo(X+60,Y);cx.lineTo(X-60,Y);cx.fill();cx.globalAlpha=.22;elipse(x,y,170,92,'#fff6d0');cx.globalAlpha=1;anelP(x,y,170,92,v?'#ff7a90':'#ffd23c',2)}}}
 if(d.k==='rainha')for(const f of d.fav.values()){if(Math.abs(f.x-cam.x)>VW/2+120||Math.abs(f.y-cam.y)>VH/2+120||f.v>1.6)continue;const s=f.fixo?4:f.v>1.05?3:f.v>.55?2:f.v>0?1:0;if(f.v>1.05){cx.globalAlpha=Math.max(0,1-(f.v-1.05)*1.8);fig('favo3',f.x+3,f.y+(f.v-1.05)*160);cx.globalAlpha=1}else fig('favo'+s,f.x+(f.v>.55?Math.sin(tempoT*70)*5:0),f.y)}}
// ----- desenho: o que fica em pé -----
function desLista(add){const A=ARENA;if(!A)return;const d=A.des,k=A.k;if(k==='dj')A.objs.forEach(o=>add(o.y,8,()=>{sombra(o.x,o.y,70);fig(o.pego?'quebrada':'cxsom',o.x,o.y);if(o.pego)for(let i=0;i<3;i++){const v=(tempoT*.5+i/3)%1;cx.globalAlpha=.7*(1-v);fig('fumo',o.x+Math.sin(v*6+i)*14,o.y-190-v*150);cx.globalAlpha=1}}));
 if(k==='nick')TOMADAS.forEach(([x,y],i)=>{const on=!(d&&d.feitas&&d.feitas[i]);add(y-60,8,()=>{sombra(x,y-60,70);fig('camera',x,y-60,0,x>MEIO?1:0)});add(y,8,()=>{fig(on&&d.on?'tomada1':'tomada0',x+(x<MEIO?100:-100),y);if(d.on&&d.qual===i&&d.seg>0)vidaP(x,y-250,34,d.seg/.55,'#5fe08a')})});
 if(k==='caixa'&&d&&d.on)for(const c of d.cx)if(!c.ok)add(c.y,8,()=>{sombra(c.x,c.y+4,100);if(c.ab){fig('baua'+c.cor,c.x,c.y);const s=1+Math.sin(tempoT*8)*.0;brilhoP(c.x,c.y-150,150,'255,240,190',.5);fig('item_'+c.it,c.x,c.y-178-Math.sin(tempoT*5)*6)}else fig('bau'+c.cor,c.x,c.y)});
 if(k==='rainha'&&d&&d.on){d.colm.forEach((c,i)=>add(c.y-70,8,()=>{sombra(c.x,c.y-68,80);if(c.ok)brilhoP(c.x,c.y-130,200,'255,220,110',.6);fig('colmeia'+(c.ok?1:0),c.x,c.y-70);if(i===d.n)setaD(c.x,c.y-330)}));if(d.n>=4)add(620,8,()=>setaD(MEIO,470));for(let i=0;i<5;i++){const x=MEIO+Math.sin(tempoT*.6+i*1.9)*700,y=1300+Math.cos(tempoT*.45+i*2.3)*650;add(y,8,()=>fig('abelha',x,y-90+Math.sin(tempoT*9+i)*10,0,Math.cos(tempoT*.6+i*1.9)<0?0:1))}}
 if(k==='rainha'&&!(d&&d.on)||k==='caixa'&&0)for(const o of A.objs)if(o.extra&&o.hp>0)add(o.y,8,()=>{sombra(o.x,o.y,80);fig('colmeia1',o.x,o.y);if(o.hp<o.max)vidaP(o.x,o.y-240,34,o.hp/o.max,'#ffc93c')})}
const setaD=(x,y)=>{const b=Math.sin(tempoT*6)*12;figR('chev',x,y+b,0,1.5708,2)};
// ----- placas de cima -----
function desCima(){const A=ARENA,d=A&&A.des;if(!d||!d.on||$('#faixa').className)return;const X=tela.width/2|0,Y0=(LADO?30:86)*U_*DPR|0;
 if(d.k==='nick'){const v=d.e==='vivo',a=d.e==='avisa';placaP(X,Y0,'AO VIVO',v?'#ff3355':a&&(tempoT*8|0)%2?'#c0203c':'#3c4a6c')}
 if(d.k==='dj'&&!Z.length)placaP(X,Y0,d.e==='mostra'?'OLHA':'SUA VEZ','#c22a80',d)}
function placaP(X,Y,t,cor,d){const s=txt(t,'#fff',60),w=Math.max(s.width+18,d?d.seq.length*24+14:0),h=s.height+8+(d?26:0);cx.fillStyle='#1b0b16';cx.fillRect(X-w/2-2|0,Y-1,w+4,h+2);cx.fillRect(X-w/2-1|0,Y-2,w+2,h+4);cx.fillStyle=cor;cx.fillRect(X-w/2|0,Y,w,h);cx.fillStyle='rgba(255,255,255,.3)';cx.fillRect(X-w/2|0,Y,w,2);cx.drawImage(s,X-s.width/2|0,Y+4+(d?26:0));if(d){const x0=X-(d.seq.length*24)/2;d.seq.forEach((k,i)=>{const m=d.e==='mostra'?d.t>=0&&Math.floor(d.t/.62)>=i:i<d.i;cx.fillStyle='#1b0b16';cx.fillRect(x0+i*24+1|0,Y+4,22,22);cx.fillStyle=m?'#5a2f6e':'#3a1a4a';cx.fillRect(x0+i*24+2|0,Y+5,20,20);if(m){const S=SPR['sim_'+k];cx.drawImage(tira('sim_'+k),0,0,S[0],S[1],x0+i*24+12-S[0]/2|0,Y+15-S[1]/2|0,S[0],S[1])}})}}
// caminho certo, usado pelo robô de teste
function guiaDes(){const A=ARENA,d=A.des,l=L0();if(!d||!d.on)return null;if(Z.length&&d.k!=='rainha')return null;const vai=(x,y,r=20)=>{const a=x-l.x,b=y-l.y,q=Math.hypot(a,b);return q<r?{x:0,y:0}:{x:a/q,y:b/q}};
 if(d.k==='dj'){if(d.e!=='vez')return vai(MEIO,1330,30);const p=d.seq[d.i];if(d.usou&&d.pe)return vai(MEIO,1330,10);return vai(...PADS[p],20)}
 if(d.k==='nick'){if(d.e==='vivo'||d.e==='avisa'&&d.t<.2)return{x:0,y:0};const i=TOMADAS.findIndex((_,i)=>!d.feitas[i]);return i<0?{x:0,y:0}:vai(TOMADAS[i][0],TOMADAS[i][1]+20,90)}
 if(d.k==='caixa'){if(d.fecha>0)return{x:0,y:0};d.sabe=d.sabe||new Set();for(const c of d.cx)if(c.ab)d.sabe.add(c);let a=d.ab[0],alvo;if(a)alvo=d.cx.find(c=>c!==a&&!c.ok&&c.it===a.it&&d.sabe.has(c))||d.cx.find(c=>!c.ok&&!c.ab&&!d.sabe.has(c));else alvo=d.cx.find(c=>!c.ok&&d.sabe.has(c)&&d.cx.some(q=>q!==c&&!q.ok&&q.it===c.it&&d.sabe.has(q)))||d.cx.find(c=>!c.ok&&!d.sabe.has(c));if(!alvo)return{x:0,y:0};if(Math.abs(l.x-alvo.x)>70){const m=1250;if(Math.abs(l.y-m)>50)return vai(l.x,m);return vai(alvo.x,m)}return vai(alvo.x,alvo.y,5)}
 const p=ROTA[d.n+1];return vai(p[0],p[1]+(d.n<4?30:0),20)}
