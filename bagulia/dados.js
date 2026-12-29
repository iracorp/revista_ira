'use strict';
// ===== NÚMEROS DO JOGO (saíram do PDF). Pra mudar a dificuldade, mexe só aqui. =====
var NOI=n=>1;
const DIA_S=90, NOITE_S=40, VERMELHA_S=60, MAX_ZUMBI=40, VEL=430, GOLPE_S=.8;
let VIDA_TIME=.03; // quanto as zumbis ganham de vida por irmã a mais no time
let CRESCE=.15, DOI=.04; // quanto a vida e o dano da horda sobem por dia (acertado com o robô de teste)
const vermelha=n=>n%15===0;
const totalZumbi=n=>Math.floor(5+1.2*n+.012*n*n+.5);
// até o dia 10 sobe devagar; depois as irmãs já estão no time e a horda acompanha
let SOBE=.95,SOBED=.07;
const vidaMult=n=>1+CRESCE*(n-1)+SOBE*Math.max(0,n-10), danoMult=n=>(1+DOI*(n-1)+SOBED*Math.max(0,n-10))*NOI(n);
function horda(n){ // quantas de cada na noite n
  const t=totalZumbi(n)*(vermelha(n)?2:1);
  if(n===10)return{sky:7,aubs:2,tw:0};
  const a=n<=5?0:n<=10?25:n<=20?30:n<=40?35:40, b=n<=10?0:n<=20?10:n<=30?20:n<=40?30:35;
  const x=Math.floor((t*a+50)/100), y=Math.floor((t*b+50)/100);
  return{sky:t-x-y,aubs:x,tw:y};
}
const ZUMBI={sky:{vida:34,dano:8.5,vel:165,moeda:1},aubs:{vida:48,dano:12,vel:255,moeda:2},tw:{vida:102,dano:17,vel:135,moeda:4}};
const NOMES={luany:'Luany',dany:'Dany',cady:'Cady',gaby:'Gaby',pedry:'Pedry'};
const IRMAS={
 luany:{preco:0,arma:'Arco',magia:'Bolhas',cd:.8,dano:[10,14,14,18,22],n:[1,1,2,2,3],fura:[1,1,1,3,4],alc:560,niveis:['1 flecha','Mais dano','2 flechas','2 que atravessam','3 que atravessam']},
 dany:{preco:1200,missao:1,arma:'Microfone',magia:'Som',cd:1.2,dano:[27,30,34,39,46],larg:[62,66,94,100,110],bis:[3,3,3,2,1],alc:360,alcN:[360,430,460,500,560],niveis:['Bis a cada 3','Onda longa','Onda larga','Bis a cada 2','Bis sempre']},
 cady:{preco:400,missao:5,arma:'Espelho',magia:'Perdição',cd:.9,dano:[17,18,19,21,25],n:[3,4,5,6,8],alc:600,niveis:['Pula em 3','Pula em 4','Pula em 5','Pula em 6','Pula em 8']},
 gaby:{preco:2200,missao:3,arma:'Agulha',magia:'Costura',cd:1.1,dano:[34,38,43,50,60],n:[1,1,1,1,1],fura:[3,4,5,7,99],alc:600,niveis:['Atravessa 3','Atravessa 4','Atravessa 5','Atravessa 7','Atravessa todas']},
 pedry:{preco:0,missao:7,arma:'Cobras',magia:'Amanhecer',cd:1,dano:[20,20,20,20,24],n:[1,2,3,4,5],alc:620,niveis:['1 cobra','2 cobras','3 cobras','4 cobras','5 cobras']}};
const MATERIAL=['Madeira','Ferro','Ouro','Diamante','Obsidiana'], PRECO_ARMA=[0,250,700,1800,4000];
const FORMA=['','Joias','Luz','Suprema'], FORMA_DANO=[1,1.1,1.25,1.6], RECARGA=[0,20,15,12];
const ROUPAS={folha:{nome:'Da folha',preco:0},couro:{nome:'Se uma cai',preco:800},pink:{nome:'Pink carpet',preco:1500},natal:{nome:'Natal',preco:-5},cristal:{nome:'Cristal',preco:-1},mel:{nome:'Mel',preco:-1}};
const UPS=[10,15,25,30,40,55,65,80,100], precoUp=i=>i<9?UPS[i]:100+20*(i-8);
const CASA=[{nome:'Tenda'},{nome:'Chalé',preco:20,diz:'As irmãs voltam com a vida cheia'},{nome:'Ateliê',preco:45,diz:'Cabem 2 ajudantes'},{nome:'Camarim',preco:80,diz:'+20 de vida e magia mais rápida'},{nome:'Palácio',preco:130,diz:'As torres atiram sozinhas'}];
const FOGO=[{cura:1},{preco:15,cura:2},{preco:35,cura:4}], MURO=[{hp:0},{preco:10,hp:100},{preco:25,hp:300},{preco:50,hp:800}];
const CARTAS={ // verdes
 vel:{n:'VELOCIDADE',d:['Todas andam','10% mais rápido']},dano:{n:'DANO',d:['Todas as armas','com 15% a mais']},alc:{n:'ALCANCE',d:['As armas chegam','20% mais longe']},
 vida:{n:'VIDA',d:['Todas ganham','20 de vida']},machado:{n:'FERRAMENTA',d:['Corta e minera','25% mais rápido']},ima:{n:'ÍMÃ',d:['As moedas vêm','de mais longe']},
 fogo:{n:'FOGUEIRA',d:['Cura 30%','a mais']},muro:{n:'MURO',d:['Aguenta 50%','a mais']}};
// o que cada irmã dá pro time inteiro: título, explicação, nome da barra e quanto ela sobe
const VANTAGEM={dany:['TIME 15% MAIS RÁPIDO','Todas atacam no ritmo dela.','Ritmo',115],cady:['CAÇADA','Uma zumbi marcada vale 3 vezes mais moedas.','Moedas',130],gaby:['20% MENOS DANO','A costura dela protege o time.','Defesa',125],pedry:['MAGIA MAIS CEDO','As magias do time voltam 3 s antes.','Magia',120]};
// o que cada irmã faz: ataque, Joias, Luz e Suprema
const HAB={luany:['Flecha que vai longe e acerta de fora do perigo.','Bolhas: prende 6 zumbis, e elas estouram.','Redemoinho: puxa a horda pro meio e estoura no fim.','Maré: uma onda gigante leva tudo de um lado pro outro.'],
 dany:['A onda vai reto, atravessa a fila e empurra. A cada 3, vem o bis.','Chuva de notas: caem do céu em cima das zumbis.','Palco: por 6 s o time cura em cima dele, e as zumbis são jogadas pra fora.','O Show: 5 s de luz e som. As zumbis só dançam e apanham.'],
 cady:['O raio sai do espelho e pula de zumbi em zumbi.','Sai uma segunda Cady do espelho. As zumbis vão atrás dela.','O reflexo volta, e a luz prende 6 zumbis.','As duas atiram juntas. Quem sobra se apaixona e briga com as outras.'],
 gaby:['Vai reto e atravessa mais zumbis a cada nível.','Cerca de alfinetes: 6 s em volta do time. Ninguém passa.','Renda: prende a horda. Bateu em uma, dói em todas.','Agulha gigante: costura as zumbis, puxa a linha e protege o time por 4 s.'],
 pedry:['Vão sozinhas atrás da zumbi mais perto.','Raio de sol: queima tudo em linha reta.','Cobra gigante: roda em volta do time e morde quem chega.','Sol nascente: ele sobe na tela e põe fogo em todas as zumbis.']};
const OURO={eco:{n:'GOLPE DUPLO',d:['20% de chance de','atacar duas vezes']},fura:{n:'ATRAVESSA',d:['Flecha e agulha','furam mais 2']},congela:{n:'CONGELA',d:['15% de chance de','parar a zumbi']},reviver:{n:'REVIVER',d:['Levanta todas','com a vida cheia']},magia:{n:'MAGIA FORTE',d:['A magia dá','40% mais dano']}};
const MISSAO=[null,
 {n:'O prêmio de 2024',d:'A Aubs roubou o prêmio da Dany. Ache onde está.',p:200,t:'200 moedas'},
 {n:'Casa de estrela',d:'Suba a casa até o Ateliê, nível 3.',p:100,t:'100 moedas'},
 {n:'Salve o fã-clube',d:'Abra as 3 jaulas na floresta.',p:0,t:'Libera os ajudantes'},
 {n:'Cala a Corte',d:'Derrote a TW Gigante no dia 10.',p:150,t:'150 moedas e o arco de ferro'},
 {n:'Festa cancelada',d:'Ache os 5 presentes da Cady.',p:0,t:'Roupa Natal da Perdição'},
 {n:'Abaixa o som',d:'Derrote o DJ no castelo dele.',p:300,t:'300 moedas'},
 {n:'Siga as cobras',d:'Sobreviva à noite vermelha e siga a cobra.',p:0,t:'Libera a Pedry'},
 {n:'Fora do ar',d:'Derrote o Nick Fallon.',p:500,t:'500 moedas'},
 {n:'Quem mandou?',d:'Junte a etiqueta e abra a Caixa.',p:0,t:'Uma arma de diamante'},
 {n:'Bagulhete do Ano',d:'Derrote a Rainha e passe do dia 50.',p:0,t:'A faixa e o final'}];
const ORDEM_M=[1,5,2,3,4,7,6,8,9,10],numM=n=>ORDEM_M.indexOf(n)+1;
const CHEFE={
 tw:{nome:'TW GIGANTE',vida:1330,dano:11,premio:150,dia:10,missao:4},
 dj:{nome:'DJ',vida:4300,dano:16,premio:250,dia:11,prazo:20,guardas:24,missao:6,lugar:'BALADA DO DJ',cel:[0,0],obj:'Caixas de som',trofeu:'A caixa de som empurra a horda'},
 nick:{nome:'NICK FALLON',vida:9400,dano:22,premio:350,dia:21,prazo:30,guardas:34,missao:8,lugar:'ESTÚDIO DO NICK',cel:[2,0],obj:'Câmeras',trofeu:'O holofote deixa a horda lenta'},
 caixa:{nome:'CAIXA SEM REMETENTE',vida:17500,dano:27,premio:500,dia:31,prazo:40,guardas:40,missao:9,lugar:'DEPÓSITO DA CAIXA',cel:[0,2],obj:'Pedaços da etiqueta',trofeu:'Todo dia chega um presente'},
 rainha:{nome:'TW ABELHA RAINHA',vida:29600,dano:34,premio:800,dia:41,prazo:50,guardas:50,missao:10,lugar:'PALÁCIO DE MEL',cel:[2,2],obj:'Colmeias',trofeu:'A faixa de Bagulhete do Ano'}};
// chefona: ninguém tira mais que COURO por segundo da vida dela; o que passa vale 1/5. RITMO = pressa dos golpes (cheia, na metade)
const COURO={tw:.018,dj:.021,nick:.016,caixa:.0125,rainha:.0085},RITMO=[1.25,1.65],GARRA={tw:1.9,dj:.62,nick:.75,caixa:1.15,rainha:1.5};
const CASTELOS=['dj','nick','caixa','rainha'];
// ===== MUNDO: 28 telas de largura por 38 larguras de altura, 9 regiões =====
const MW=30240, MH=41040, CH=1080;
const REG=[['BOSQUE NEON','#4a3d80','#5b3fd0','#3f2a96'],['SERRA DE CRISTAL','#a9c8e8','#cfe6ff','#8fb4dc'],['BAIRRO DOS ESTÚDIOS','#3f78b8','#ffd968','#d9a63a'],
 ['LAGO ESPELHADO','#63cdbf','#1f9e86','#157564'],['FLORESTA DA BASE','#8fe0b0','#167a58','#0f5a45'],['VILA PINK CARPET','#ffa9d8','#d63f97','#a82276'],
 ['PÂNTANO DAS CAIXAS','#a34a66','#5f7a3a','#445a28'],['CEMITÉRIO DOS LOOKS','#a09abb','#5a5474','#413c58'],['CAMPO DE MEL','#e6a43c','#ffc93c','#d99a1a']];
const VERT=(()=>{const X=[0,.33,.67,1],v=[];for(let j=0;j<4;j++){v.push([]);for(let i=0;i<4;i++)v[j].push([X[i]*MW+(i%3?(i+j)%2?800:-680:0),X[j]*MH+(j%3?(i*j)%2?640:-580:0)])}return v})();
const quad=k=>{const i=k%3,j=k/3|0;return[VERT[j][i],VERT[j][i+1],VERT[j+1][i+1],VERT[j+1][i]]};
const centro=(i,j)=>{const q=quad(j*3+i);return{x:(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4,y:(q[0][1]+q[1][1]+q[2][1]+q[3][1])/4}};
function dentro(q,x,y){let s=0;for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4];const c=(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);if(c<0)return false}return true}
const QUADS=REG.map((_,k)=>quad(k));
const regiao=(x,y)=>{for(let k=0;k<9;k++)if(dentro(QUADS[k],x,y))return k;return 4};
const BASE=centro(1,1);
const sorte=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
