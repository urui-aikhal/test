'use strict';
const $=id=>document.getElementById(id), field=$('field');
let c=field.getContext('2d');
const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),w,h)};
function disc(x,y,r,color){
 for(let i=-r;i<=r;i++){
  const w=Math.round(Math.sqrt(r*r-i*i));
  rect(x-w,y+i,2*w+1,1,color);
 }
}
function sprite(x,y,rows,palette){
 rows.split('/').forEach((row,j)=>[...row].forEach((p,i)=>{
  if(palette[p])rect(x+i,y+j,1,1,palette[p]);
 }));
}
const ink='#201b39',ice='#9afaff',yellow='#ffcd51';
function icon(selector,rows,palette){
 const el=document.querySelector(selector),old=c;
 el.width=el.height=16;c=el.getContext('2d');
 sprite(0,0,rows,palette);c=old;
}
icon('#heart','//..rrr....rrr/.rwwrrr.rrrrr/rwwrrrrrrrrrrr/rwrrrrrrrrrrrr/rrrrrrrrrrrrrd/rrrrrrrrrrrrdd/.rrrrrrrrrrdd/..rrrrrrrrdd/...rrrrrrdd/....rrrrdd/.....rrdd/......dd',{r:'#ff526f',d:'#b52a58',w:'#ffcfbe'});
icon('#coin','//.....yyyyyy/...yywwwwwyy/..ywwyyyyyyyo/..ywyyoooyyyo/..ywyooyoyyyo/..ywyyoyoyyyo/..yyyyoyoyyyo/..yyyyoooyyyo/..yyyyyyyyyyo/...oyyyyyyoo/....ooooooo',{y:yellow,w:'#fff5af',o:'#e58a31'});
icon('#bolt','/........bbbb/.......bwwb/......bwwb/.....bwwb/....bwwb/...bwwwwwwwww/..bbbbbbwwwb/.......bwwb/......bwwb/.....bwwb/....bwb/...bb/..b',{b:'#37c8ff',w:ice});
icon('#power canvas','/...........www/..........wwwb/.........wwwbb/........wwwbb/.......wwwbb/..y...wwwbb/..yy.wwwbb/...yywwbb/....yybb/...oo yy/..oo...yy/.oo.....y/yy/y',{w:'#fcfcff',b:'#89c8fc',o:'#bf7047',y:yellow});
icon('#speed canvas','//......bb...bb/......wwb..wwb/.......wwb..wwb/..bbbbbbwwb..wwb/.wwwwwwwwwwb..wwb/..bbbbbbwwb..wwb/.......wwb..wwb/......wwb..wwb/......bb...bb',{b:'#418cec',w:ice});
icon('#fix canvas','////...gggggggggg/..gwwgggggggdd/..gwgggwwgggdd/..gggggwwgggdd/..gggwwwwwwgdd/..gggwwwwwwgdd/..gggggwwgggdd/..gggggwwgggdd/..ggggggggggdd/...dddddddddd',{g:'#51d998',w:'#e9fff0',d:'#229477'});
icon('#logo','/.......y/.......yyyyyy/.......yrrr/.......y/..ww..ww..ww/..wb..wb..wb/..wwwwwwwwwb/...wwwwwwwb/...ww..wwwb/...ww..wwwb/...wwwwwwwb/...ww...wwb/..www...wwbb/.bbbb...bbbbb',{y:yellow,r:'#f76272',w:'#dbd8ff',b:'#9986dc'});

let seed=79;
function rand(n){seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)}
const scenery=document.createElement('canvas');
scenery.width=480;scenery.height=240;
function pine(x,y,h,color){
 rect(x,y-h,2,h,color);
 for(let i=1;i<h-3;i++){
  let w=Math.floor(i*.21*(.65+(i%7)/14));
  rect(x-w,y-h+i,2*w+1,1,color);
 }
}
function landscape(){
 c=scenery.getContext('2d');
 const sky=c.createLinearGradient(0,0,0,154);
 ['#443479','#995099','#ed788d','#ffae79','#ffe49a'].forEach((v,i)=>sky.addColorStop(i/4,v));
 rect(0,0,480,200,sky);
 for(let i=0;i<80;i++)rect(rand(480),rand(76),1,1,'#fff0c994');
 for(let i=0;i<24;i++){
  let x=rand(500)-25,y=36+rand(75);
  for(let k=0;k<6;k++)rect(x+rand(34),y-rand(6),6+rand(42),1+rand(3),'#ffc09648');
 }
 for(let r=47;r>25;r-=5)disc(319,91,r,'#ffd88015');
 disc(319,91,25,'#fff4af');
 for(let i=0;i<5;i++)rect(286,92+i*5,65,1+i%2,'#ffb477');
 for(let i=0;i<9;i++){
  let x=198+rand(77),y=58+rand(34);
  rect(x,y,2,1,'#793e68');rect(x+2,y+1,1,1,'#793e68');rect(x+3,y,2,1,'#793e68');
 }
 for(let [j,col] of ['#b56386','#784979','#473563','#2b294f'].entries()){
  let noise=0;
  for(let x=0;x<480;x++){
   noise=noise*.91+rand(3)-1;
   let y=Math.round(119+j*17+13*Math.sin(x/34+j*4)+7*Math.sin(x/15+j)+noise);
   rect(x,y,1,201-y,col);
   if(j>0 && rand(5)==0)pine(x,y+5,7+rand(6*j),col);
  }
  if(j===0)for(let [x,h] of [[376,28],[388,45],[399,33],[410,22]]){
   rect(x,140-h,9,h,col);
   for(let i=0;i<13;i++)rect(x+4-(i>>1),128-h+i,1+2*(i>>1),1,col);
   rect(x+3,145-h,1,4,'#ffbf90');
  }
 }
 for(let i=0;i<48;i++)pine(rand(480),199,14+rand(35),'#1c203c');
 for(let x of [0,12,30,443,462,478])pine(x,200,52+rand(56),'#171b35');
 rect(0,196,480,44,'#14152c');
 for(let i=0;i<600;i++){
  let x=rand(480),y=198+rand(42);
  rect(x,y,2+rand(11),2+rand(6),y<213?'#342a46':'#211f39');
 }
 for(let x=0;x<480;x++){
  rect(x,194,1,6+rand(8),'#205062');
  rect(x,192-rand(5),1,8+rand(4),'#30817a');
  rect(x,193,1,3+rand(3),'#66bd89');
 }
 for(let i=0;i<125;i++)rect(rand(480),190+rand(6),rand(5)+1,1,'#bde08c');
 for(let i=0;i<50;i++)rect(rand(480),187+rand(6),2,2,i%2?'#ffbf58':'#ff8295');
 c=field.getContext('2d');
}
landscape();
function tower(t){
 rect(51,120,54,76,ink);
 for(let i=0;i<9;i++)for(let x=53;x<103;x++){
  let u=x-53;
  rect(x,123+i*8,1,7,(u+7*(i%2))%14===0?'#524970':u<8?'#766693':u<33?'#ada0bb':u<43?'#d3bdc4':'#ffcdab');
 }
 for(let y of [145,184]){
  rect(47,y,62,9,ink);rect(49,y+2,58,5,'#786991');rect(50,y+2,56,2,'#edc3ac');
 }
 for(let x of [62,85]){
  rect(x,130,7,12,ink);rect(x+2,132,3,8,yellow);
 }
 disc(78,172,11,ink);rect(67,172,23,23,ink);
 for(let i=0;i<5;i++)rect(70+i*4,166+Math.abs(i-2)*2,3,23-Math.abs(i-2)*2,'#864959');
 rect(70,180,18,3,'#382741');rect(82,177,2,3,yellow);
 rect(44,114,68,11,ink);rect(46,116,64,5,'#a695b6');rect(46,116,64,2,'#ffceab');
 for(let x of [51,96]){rect(x,94,10,21,ink);rect(x+2,95,6,18,'#9886ab')}
 rect(77,42,2,34,ink);
 for(let i=0;i<24;i++)rect(79+i,44+Math.sin(i*.27+t*4)*2,1,i<16?11:11-(i-16),'#e63465');
 disc(78,41,2,yellow);
 for(let i=0;i<40;i++){
  let w=Math.floor(i*.61+i*i*.008);
  rect(78-w,58+i,w*2+1,1,ink);
  if(w>2)rect(80-w,58+i,w*2-4,1,i%8<2?'#283669':'#4357a1');
  if(w>4)rect(78,58+i,w-2,1,i%8<2?'#465397':'#7283d0');
  if(w>5)rect(75+w,58+i,2,1,'#e5afbc');
 }
 rect(40,97,76,4,ink);rect(42,97,72,1,'#867dcc');
 disc(78,107,14,'#41edff33');disc(78,107,10,'#41edff44');
 for(let i=-8;i<=8;i++){
  let w=5-Math.floor(Math.abs(i)*.63);
  rect(78-w,107+i+Math.sin(t*3),2*w+1,1,'#39dfff');rect(78,107+i+Math.sin(t*3),w+1,1,'#ecffff');
 }
}
let hp,gold,wave,power,speed,state,mobs,remaining,spawnIn,shot,recharge,fx,time=0;
let sound=true,audio;
function tone(freq,duration=.09){
 if(!sound||!window.AudioContext)return;
 audio??=new AudioContext();
 const o=audio.createOscillator(),g=audio.createGain();
 o.type='triangle';o.frequency.value=freq;g.gain.value=.075;
 g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);
 o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+duration);
}
function reset(){
 hp=100;gold=30;wave=power=speed=shot=recharge=0;
 state='ready';mobs=[];fx=[];remaining=0;ui();
}
function ui(){
 const active=state==='fight',shop=active||state==='ready';
 $('hp').textContent=hp;
 $('health').value=hp;
 $('gold').textContent=gold;
 $('wave').textContent='Волна '+(wave||1)+' / 6';
 $('pause').disabled=!active&&state!=='pause';
 $('symbol').setAttribute('d',state==='pause'?'M7 5L18 12L7 19Z':'M8 5v14M16 5v14');
 $('pause').ariaLabel=state==='pause'?'Продолжить':'Пауза';
 $('overlay').hidden=shop;
 $('title').textContent={pause:'Пауза',won:'Башня спасена!',lost:'Башня пала'}[state]||'';
 $('again').textContent=state==='pause'?'Продолжить':'Играть снова';
 $('start').disabled=state!=='ready';
 $('start').textContent=state==='ready'?(wave?'Волна '+(wave+1)+'   ▶':'Начать бой   ▶'):state==='pause'?'Пауза':shop?'Идёт бой':'Бой окончен';
 $('left').textContent=active?'Врагов осталось: '+(remaining+mobs.length):state==='ready'?(wave?'Волна отбита!':'6 волн'):'';
 for(let [id,lvl,cost,label] of [['power',power,30+power*20,'+8 ед.'],['speed',speed,30+speed*20,'+20%'],['fix',0,25,'+30 HP']]){
  const el=$(id);
  el.disabled=!shop||gold<cost||lvl>=5||(id==='fix'&&hp===100);
  el.querySelector('small').textContent=lvl>=5?'Максимум':label+' · '+cost+' зол.';
 }
 $('power').title='Урон за выстрел — '+(16+power*8);
 $('speed').title='Скорость стрельбы — '+(100+speed*20)+'%';
 chargeUI();
}
function chargeUI(){
 $('charge').textContent=recharge>0?'Молния через '+Math.ceil(recharge)+' с':'Молния готова';
 field.style.cursor=state==='fight'&&!recharge?'crosshair':'default';
}
$('power').onclick=()=>{gold-=30+power*20;power++;tone(740);ui()};
$('speed').onclick=()=>{gold-=30+speed*20;speed++;tone(840);ui()};
$('fix').onclick=()=>{gold-=25;hp=Math.min(100,hp+30);tone(600);ui()};
$('start').onclick=()=>{
 state='fight';wave++;remaining=6+wave*2;spawnIn=shot=recharge=0;tone(490,.25);ui();
};
$('sound').onclick=()=>{sound=!sound;$('sound').setAttribute('aria-pressed',sound);tone(500)};
$('pause').onclick=()=>{state=state==='pause'?'fight':'pause';ui()};
$('again').onclick=()=>state==='pause'?$('pause').click():reset();
document.addEventListener('keydown',e=>{if(!e.repeat&&['KeyP','Escape'].includes(e.code))$('pause').click()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='fight')$('pause').click()});
function hit(m,dmg){
 m.life-=dmg;m.flash=.12;
 if(m.life<=0){
  const amount=m.type===2?10:6; gold+=amount;
  fx.push({kind:'reward',amount,x:m.x,y:158,t:.75});
 }
}
function resolve(){
 mobs=mobs.filter(m=>m.life>0);
 if(!hp)state='lost';
 else if(!remaining&&!mobs.length){state=wave===6?'won':'ready';gold+=15;recharge=0;tone(880,.4)}
 ui();
}
field.onpointerdown=e=>{
 if(state!=='fight'||recharge)return;
 const box=field.getBoundingClientRect(),x=(e.clientX-box.left)*480/box.width;
 if(!mobs.some(m=>Math.abs(m.x-x)<=47))return;
 recharge=6;tone(118,.45);
 fx.push({kind:'bolt',x,t:.34});
 for(const m of mobs)if(Math.abs(m.x-x)<=47)hit(m,42+wave*7);
 resolve();
};
function enemy(x,type){
 const life=type===3?960:Math.round((17+wave*13)*[1,.68,2][type]);
 return {x,type,life,max:life,v:[22,37,16,14][type]+wave*1.6,flash:0,attack:0};
}
function update(dt){
 if(state==='pause')return;
 time+=dt;
 fx=fx.filter(f=>(f.t-=dt)>0);
 if(state!=='fight')return;
 let prev=Math.ceil(recharge);
 recharge=Math.max(0,recharge-dt);
 if(prev!==Math.ceil(recharge))chargeUI();
 if(remaining&&(spawnIn-=dt)<=0){
  const type=wave===6&&remaining===1?3:wave>=3&&remaining%5===0?2:wave>=2&&remaining%3===0?1:0;
  mobs.push(enemy(471,type));remaining--;spawnIn=1.22-wave*.085;
 }
 let target=null;
 for(const m of mobs){
  m.flash-=dt;
  const stop=m.type===3?135:117;
  m.x=Math.max(stop,m.x-m.v*dt);
  if(m.x===stop&&(m.attack-=dt)<=0){
   hp=Math.max(0,hp-[6,4,10,20][m.type]);m.attack=1.1;tone(82);ui();
   if(!hp){resolve();return}
  }
  if(!target||m.x<target.x)target=m;
 }
 shot-=dt;
 if(target&&target.x<=350&&shot<=0){
  shot=.88/(1+speed*.2);tone(340);
  fx.push({kind:'ray',x:target.x,y:target.type===3?163:182,t:.16});
  hit(target,16+power*8);resolve();
 }
}
function drawEnemy(m){
 let {x,type}=m,s=[1,.8,1.35,2.4][type],bob=Math.round(Math.abs(Math.sin(time*5+x*.03))*3);
 rect(x-12*s,193,Math.round(24*s),3,'#15193188');
 c.save();c.translate(Math.round(x),194-bob);c.scale(s,s);
 let [body,light]=[['#903ac1','#db77ef'],['#dc4566','#ff9977'],['#456596','#8acce1'],['#9b254b','#ff684c']][type];
 if(m.flash>0)body=light='#fff';
 sprite(-13,-21,'..kk................kk/...kak..............kak/...kaak...kkkkkk...kaak/...kaakkkkllllllkkkkaak/....kkllllllllllllllkk/....kllbbbbbbbbbbbbbbk/...kllbbbbbbbbbbbbbbbbk/..kllbbbbbbbbbbbbbbbbbbk/..klbbkkbbbbbbbkkbbbbbbk/.klbbbkkkbbbbbkkkbbbbbbbk/.kbbbbkkkkbbbkkkkbbbbbbbk/.kbbbbkyykbbbkyykbbbbbbbk/kbbbbbkyykbbbkyykbbbbbbbbk/kbbbbbbbbbbbbbbbbbbbbbbbbk/kbbbbbbbbbbbbbbbbbbbbbbbbk/kbbbbbbbbbbbbbbbbbbbbbbbbk/kbbbbbbbbbbbbbbbbbbbbbbbbk/kbbbbbbbbbbbbbbbbbbbbbbbbk/.kddddddddddddddddddddddk/..kkkkkkkkkkkkkkkkkkkkkk',{k:ink,a:'#ffe9c2',l:light,b:body,d:'#4a285e',y:yellow});
 if(type===3){rect(-7,-23,14,5,yellow);for(let i=-7;i<8;i+=6)rect(i,-26,2,4,yellow)}
 c.restore();
 if(m.life<m.max){
  let y=194-Math.ceil(29*s);
  rect(x-13,y,26,4,ink);rect(x-12,y+1,Math.ceil(24*m.life/m.max),2,'#ff5771');
 }
}
function line(points,color,width){
 c.strokeStyle=color;c.lineWidth=width;c.beginPath();
 for(let [x,y] of points)c.lineTo(x,y);
 c.stroke();
}
function draw(){
 c.drawImage(scenery,0,0);
 for(let i=0;i<34;i++)rect((i*71+time*5)%480,143+i%9*6+Math.sin(i+time)*4,1,1,'#ffe68a');
 tower(time);
 if(!wave)[[346,0],[386,1],[434,2]].forEach(([x,type])=>drawEnemy(enemy(x,type)));
 mobs.forEach(drawEnemy);
 for(let f of fx){
  c.globalAlpha=Math.min(1,f.t*6);
  if(f.kind==='reward'){
   c.fillStyle=yellow;c.font='bold 10px monospace';c.fillText('+'+f.amount,f.x-7,f.y+f.t*20-15);
  }else if(f.kind==='ray'){
   const path=[[78,107],[f.x,f.y]];
   line(path,'#15baff88',5);line(path,ice,1);
  }else{
   const path=[[f.x+20,0],[f.x-8,78],[f.x+9,74],[f.x-5,135],[f.x+8,132],[f.x,193]];
   line(path,'#67bdff',7);line(path,'white',3);rect(f.x-47,191,94,4,ice);
  }
  c.globalAlpha=1;
 }
}
let last=performance.now();
function frame(now){
 update(Math.min(.05,(now-last)/1000));last=now;draw();requestAnimationFrame(frame);
}
reset();requestAnimationFrame(frame);



