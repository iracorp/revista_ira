'use strict';
// ===== SOM: músicas e efeitos em mp3 na pasta som/ =====
// Estes sons têm 3 versões. O número é a que o Hugo escolheu
const ESCOLHA={a_cady:2,a_dany:1,p_dany:2,z_sky:1,z_aubs:2,z_tw:1,g_arvore:1,v_derrota:2,g_dor:2,g_bomba:1,v_chefe:1};
const DURA={"menu": 18.46154, "dia": 29.53846, "noite": 29.53846, "vermelha": 27.04225, "tw": 27.42857, "dj": 30.0, "nick": 33.68421, "caixa": 28.8, "rainha": 37.64706};
const EFEITOS=['a_luany','a_gaby','a_pedry','p_luany','p_cady','p_gaby','p_pedry','p_transforma','z_bate','z_morre','g_corte','g_pedra','g_moeda','g_bau','g_compra','g_carta','g_clique','d_pedra','d_luz','d_mao','d_festa','d_tapete','v_dia','v_noite','v_vermelha','v_caiu','v_missao','v_vitoria','tr_luany','tr_gaby','tr_dany','tr_cady','tr_pedry','ds_dj','ds_nick','ds_caixa','ds_rainha','g_roupa','g_foto','v_aviso','v_surpresa','v_furia'];
// volume e intervalo mínimo de cada um: o que repete muito toca baixo e não embola
const AJUSTE={g_dor:[.5,.35],g_bomba:[.7,.12],v_chefe:[.95,3],z_bate:[.32,.07],a_luany:[.42,.09],a_cady:[.34,.14],a_gaby:[.42,.09],a_pedry:[.38,.1],a_dany:[.42,.1],g_moeda:[.42,.06],g_corte:[.6,.07],g_pedra:[.6,.07],z_morre:[.45,.08],g_arvore:[.6,.1],z_sky:[.4,.25],z_aubs:[.42,.25],z_tw:[.8,1],d_tapete:[.7,.5],g_clique:[.5,.04]};
// vm e ve vão de 0 a 100. Música em 70 é o volume que o Hugo aprovou; sobra um pouco pra cima
const SOM={ctx:null,on:true,mus:true,efe:true,vm:70,ve:100,
 forcaM(){return .4*(this.vm/70)**1.6},forcaE(){return(this.ve/100)**1.6},
 volume(){this.mus=this.vm>0;this.efe=this.ve>0;this.on=this.mus||this.efe;this.liga();if(!this.ctx)return;const t=this.ctx.currentTime;this.vol.gain.setTargetAtTime(this.forcaE(),t,.03);this.mvol.gain.setTargetAtTime(this.forcaM()*(this.mg??1),t,.03)},
 ult:{},BUF:{},MUS:{},atual:null,vozes:0,
 // o iPhone põe o som pra dormir quando bloqueia a tela: todo toque acorda ele de novo
 liga(){if(!this.on)return;if(this.ctx){if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{});return}
  try{const c=this.ctx=new(window.AudioContext||window.webkitAudioContext)(),l=c.createDynamicsCompressor();l.threshold.value=-9;l.ratio.value=10;l.attack.value=.003;l.release.value=.14;l.connect(c.destination);
   this.vol=c.createGain();this.vol.gain.value=this.forcaE();this.vol.connect(l);this.mvol=c.createGain();this.mvol.gain.value=this.forcaM();this.mvol.connect(l);
   const n=c.sampleRate*.3|0,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;this.ruido=b;
   for(const e of EFEITOS)this.pega(e);for(const k in ESCOLHA)if(ESCOLHA[k])this.pega(this.nome(k))}catch(e){this.ctx=null}},
 nome:n=>n in ESCOLHA?(ESCOLHA[n]?'r_'+n+'_'+ESCOLHA[n]:null):n,
 baixa(n){return fetch('som/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((o,e)=>this.ctx.decodeAudioData(b,o,e)))},
 pega(n){if(this.BUF[n]!==undefined)return;this.BUF[n]=null;this.baixa(n).then(b=>this.BUF[n]=b).catch(()=>{delete this.BUF[n]})},
 // toca('g_moeda',{x:posição no mundo}): quem tá na esquerda sai na esquerda, quem tá longe não toca
 toca(n0,o={}){if(!this.ctx||!this.on||!this.efe||this.ctx.state!=='running')return;const n=this.nome(n0);if(!n)return;
  const [v,min]=AJUSTE[n0]||[.8,.05],t=this.ctx.currentTime;if(t-(this.ult[n]??-9)<min||this.vozes>=18)return;let pan=0,g=v*(o.v??1);if(o.x!==undefined&&VW){const d=(o.x-cam.x)/(VW/2);if(d>1.5||d<-1.5)return;pan=lim(d*.6,-.7,.7);if(Math.abs(d)>1)g*=.5}
  const b=this.BUF[n];if(!b){this.pega(n);return}this.ult[n]=t;const c=this.ctx,s=c.createBufferSource(),q=c.createGain();s.buffer=b;if(v<.7)s.playbackRate.value=.95+Math.random()*.1;q.gain.value=g;let f=s.connect(q);if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;f=f.connect(p)}f.connect(this.vol);this.vozes++;s.onended=()=>this.vozes--;s.start(t+(o.t||0))},
 nota(f,dur,tipo='square',v=.12,f2,quando=0){const c=this.ctx;if(!c||!this.on)return;const t=c.currentTime+quando,o=c.createOscillator(),g=c.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(this.vol);o.start(t);o.stop(t+dur)},
 chiado(dur,freq,v=.2,quando=0){const c=this.ctx;if(!c||!this.on)return;const t=c.currentTime+quando,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.ruido;f.type='bandpass';f.frequency.value=freq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f).connect(g).connect(this.vol);s.start(t);s.stop(t+dur)},
 // ---- música: emenda nela mesma, porque a próxima volta começa por cima do rabinho da anterior
 async traz(n){if(this.MUS[n]!==undefined)return;this.MUS[n]=null;try{const b=await this.baixa('m_'+n);this.MUS[n]=b;const v=Object.keys(this.MUS).filter(k=>this.MUS[k]&&k!==n&&k!==this.quer);while(v.length>1)delete this.MUS[v.shift()]}catch(e){delete this.MUS[n]}},
 quer:null,musica(n,g=1){if(!this.ctx||this.ctx.state!=='running')return;const c=this.ctx,t=c.currentTime;if(!this.on||!this.mus)n=null;this.quer=n;
  if(this.atual&&this.atual.n!==n){const a=this.atual;a.g.gain.setTargetAtTime(0,t,.18);for(const s of a.f)try{s.stop(t+1)}catch(e){}this.atual=null}
  if(!n)return;const b=this.MUS[n];if(!b){this.traz(n);return}
  if(!this.atual){const q=c.createGain();q.gain.value=1;q.connect(this.mvol);this.atual={n,g:q,f:[],p:t+.08}}
  const a=this.atual;if(a.p<t-2)a.p=t+.05;while(a.p<t+1.2){const s=c.createBufferSource();s.buffer=b;s.connect(a.g);s.start(a.p);a.f.push(s);if(a.f.length>2)a.f.shift();a.p+=DURA[n]}
  if(this.mg!==g){this.mg=g;this.mvol.gain.setTargetAtTime(this.forcaM()*g,t,.15)}}};
// que música é a de agora
function trilha(){if($('#carga').className)return[SOM.quer,1];if(!rodando)return[$('#janela').classList.contains('caiu')?null:'menu',1];if(cena==='teste')return['noite',.7];const b=pausado?.45:1;if(ARENA)return[ARENA.k,b];if(B)return[B.k,b];return[!G.noite?'dia':vermelha(G.dia)?'vermelha':'noite',b]}
let gemeT=0;function trilhaSom(){const[n,g]=trilha();SOM.musica(n,g);if(!SOM.ctx||!rodando||pausado)return;
 if(cena==='mundo'&&!G.noite&&tempo>DIA_S-25)SOM.traz(vermelha(G.dia)?'vermelha':'noite');if(cena==='mundo'&&G.noite&&tempo>noiteDura()-15)SOM.traz('dia');
 // de tempo em tempo uma zumbi da tela faz o barulho dela
 if(Z.length&&(gemeT-=.2)<0){gemeT=1.2+Math.random()*2.4/Math.min(3,1+Z.length/8);const z=Z[Math.random()*Z.length|0];if(z)SOM.toca('z_'+z.k,{x:z.x,v:z.k==='tw'?.5:1})}}
setInterval(()=>{try{if(window.PRONTO)trilhaSom()}catch(e){}},200);
