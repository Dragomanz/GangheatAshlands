/* ================= GANGHEAT: ASHLANDS · extra systems =================
   Rusty the red kelpie, torch beams, Act 1's city limits, and the Fire Coast cast. */
function giverPt(m){if(!m)return{x:P.x,y:P.y};if(m.g){try{return m.g()}catch(e){}}return door(m.C,'ally')}
/* ---------- Rusty ---------- */
let RUSTY=null;
function rustySpawn(){const q=nearestLand(P.x-24,P.y+18,200);RUSTY=mkPed(q.x,q.y,{npc:true,keep:true,dog:1,seated:1,st:'walk',name:'Rusty',xu:rustyUpd,bark:0,wag:0,dug:false,task:null});return RUSTY}
function rustyDig(at,t){if(!RUSTY||RUSTY.rm)rustySpawn();RUSTY.task={x:at.x,y:at.y,t:t||2.5};RUSTY.dug=false}
function rustyBark(){if(RUSTY&&!RUSTY.rm){RUSTY.bark=1.1}}
function rustyUpd(p,dt){p.bark=Math.max(0,p.bark-dt);p.wag+=dt*(p.task?14:8);
 if(P.car&&!p.task){p.inCar=true;p.x=P.x;p.y=P.y;return}
 if(p.inCar){p.inCar=false;const q=nearestLand(P.x-Math.sin(P.a)*26,P.y+Math.cos(P.a)*26,80);p.x=q.x;p.y=q.y}
 let tx,ty,sp=0;
 if(p.task){tx=p.task.x;ty=p.task.y;const d=hyp(tx-p.x,ty-p.y);if(d<10){p.task.t-=dt;p.a+=ad(p.a,Math.atan2(ty-p.y,tx-p.x)+Math.sin(GT*20)*.3)*Math.min(1,dt*8);if(Math.random()<dt*24)part(p.x+Math.cos(p.a)*10,p.y+Math.sin(p.a)*10,R(-70,70),R(-70,70),.5,R(2.5,4.5),'#8a6b4a','dust');
   if(p.task.t<=0){p.task=null;p.dug=true;p.bark=1.4;sfx('pick');toast("Rusty dug something up!",'#7cfc9a')}return}sp=d>200?210:150}
 else{tx=P.x-Math.cos(P.a)*28+Math.sin(P.a)*14;ty=P.y-Math.sin(P.a)*28-Math.cos(P.a)*14;const d=hyp(tx-p.x,ty-p.y);if(d>16)sp=d>220?220:d>70?170:95;if(d>1400){p.x=tx;p.y=ty;return}}
 if(sp){const a=Math.atan2(ty-p.y,tx-p.x),ox=p.x,oy=p.y;p.a+=ad(p.a,a)*Math.min(1,dt*10);p.x+=Math.cos(a)*sp*dt;p.y+=Math.sin(a)*sp*dt;p.ph+=sp*dt*.22;const h=hitWorld(p.x,p.y,5);if(h){p.x+=h.nx*h.p;p.y+=h.ny*h.p}if(inWaterAt(p.x,p.y)){p.x=ox;p.y=oy}}
 else{const pa=Math.atan2(P.y-p.y,P.x-p.x);p.a+=ad(p.a,pa)*Math.min(1,dt*3)}}
function drawDog(p){if(p.inCar)return;const mv=Math.abs((p.ph||0)-(p._lph??p.ph))>1e-4;p._lph=p.ph;const leg=mv?Math.sin(p.ph*1.6)*4:0;
 ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.scale(.58,.58);
 ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(2,3,14,7,0,0,TAU);ctx.fill();
 ctx.fillStyle='#6e2d14';for(const[x,y,s]of[[7,-5,1],[7,5,-1],[-7,-5,-1],[-7,5,1]]){ctx.beginPath();ctx.ellipse(x+leg*s,y,3.2,2,0,0,TAU);ctx.fill()}
 const wag=Math.sin(p.wag)*(mv?.5:.9);ctx.strokeStyle='#a3461f';ctx.lineWidth=3.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-10,0);ctx.quadraticCurveTo(-16,wag*8,-20,wag*10);ctx.stroke();
 ctx.fillStyle='#b5502a';ctx.beginPath();ctx.ellipse(0,0,11,5.6,0,0,TAU);ctx.fill();ctx.fillStyle='#e8c39e';ctx.beginPath();ctx.ellipse(4,0,4,2.6,0,0,TAU);ctx.fill();
 ctx.fillStyle='#b5502a';ctx.beginPath();ctx.arc(11,0,4.6,0,TAU);ctx.fill();ctx.fillStyle='#d08a5c';ctx.beginPath();ctx.ellipse(15.5,0,3,2.1,0,0,TAU);ctx.fill();ctx.fillStyle='#1d1b22';ctx.beginPath();ctx.arc(18,0,1.3,0,TAU);ctx.fill();
 ctx.fillStyle='#7a2f12';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(9,s*2.4);ctx.lineTo(7,s*7.5);ctx.lineTo(12,s*4);ctx.closePath();ctx.fill()}
 ctx.fillStyle='#5b6838';ctx.fillRect(6.2,-3.6,1.8,7.2);ctx.restore();
 if(p.bark>0){ctx.globalAlpha=clamp(p.bark*2,0,1);label('WOOF!',p.x,p.y-16-(1.1-p.bark)*10,10,'#ffe08a');ctx.globalAlpha=1}}
/* torch beams on the Old Wharf coppers */
function drawTorch(p){if(p.st==='down')return;const L=185,h=.46;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);const g=ctx.createRadialGradient?ctx.createRadialGradient(0,0,8,0,0,L):null;
 ctx.fillStyle=g?(g.addColorStop(0,p.alert>0?'rgba(255,120,90,.5)':'rgba(255,244,190,.5)'),g.addColorStop(1,'rgba(255,244,190,0)'),g):'rgba(255,244,190,.25)';
 ctx.beginPath();ctx.moveTo(6,0);ctx.arc(0,0,L,-h,h);ctx.closePath();ctx.fill();ctx.restore()}
/* ---------- per-frame: Rusty, his nose, and the Act 1 city limits ---------- */
const XS={lockT:0,sniff:4};
function xUpd(dt){if(state!=='play'||!P.alive)return;
 if(!RUSTY||RUSTY.rm||peds.indexOf(RUSTY)<0)rustySpawn();
 /* Rusty smells hidden opals */
 XS.sniff-=dt;if(XS.sniff<=0){XS.sniff=6;if(!P.car&&typeof KIWIS!=='undefined'){for(const k of KIWIS){if(kiwiFound.has(k.id))continue;if(hyp(k.x-P.x,k.y-P.y)<420){rustyBark();break}}}}
 /* until Act 1 is done, Pratt's patrol cars block every road out of Port Solano; smash through and his coppers come after you */
 prbUpd(dt);volcHazard(dt)}
/* missions that leave things lying around tidy them up */
{const _cl=cleanup;cleanup=function(){if(M.xp){for(const p of M.xp)p.rm=true;M.xp=null}if(M.cops){for(const p of M.cops)p.rm=true;M.cops=null}M.fists=0;if(RUSTY)RUSTY.task=null;_cl.apply(this,arguments)}}
/* ---------- the cast ---------- */
CAST.Dez={...CAST.Monty,tag:'#ffc93c'};
CAST.Nan={tag:'#2ec4b6',skin:'#e8b98f',eye:'#3b5b8a',brow:'#bdbdbd',hair:'#d9d9d9',hs:'side',top:'cardigan',col:'#2a9d8f',glasses:1,age:1,fem:1,lip:'#a8644f',jaw:.86,ph:1.1};
CAST.Fred={...CAST.Frediricka,tag:'#ff8fab',jacket:'#556b2f'};
CAST.Turbo={tag:'#ff6b6b',skin:'#8d5524',eye:'#2a1a10',brow:'#111',hair:'#111111',hs:'buzz',beard:'short',top:'tee',col:'#d62828',big:1,jaw:1.1,browW:5,lip:'#5e3420',ph:2.2};
CAST.Mia={tag:'#9fe6ff',skin:'#c68642',eye:'#2a1a10',brow:'#1c1c1c',hair:'#1c1c1c',hs:'long',top:'coat',col:'#e9eef3',fem:1,lash:1,earring:'#9fe6ff',jaw:.84,lip:'#9b3b4a',ph:3.4};
CAST.Kel={tag:'#f4a261',skin:'#e0ac69',eye:'#4a4a4a',brow:'#5a5048',hair:'#5a5048',hs:'cap',cap:'#f4a261',top:'overall',col:'#f4a261',hiviz:1,beard:'stubble',age:1,jaw:1.02,ph:4.6};
/* ---------- phone calls and street talk ---------- */
FREE_CALLS.length=0;FREE_CALLS.push(
 [['Nan',"There's a pie in the warmer with your name on it. And one for the dog.",'smile'],['Dez',"You spoil him, Nan.",'smile']],
 [['Nan',"Pratt's coppers came in for chips. I gave them the burnt ones.",'smirk']],
 [['Fred',"Fuel's not free, Halloran. Just saying.",'smirk'],['Dez',"Put it on Monty's tab.",'smirk']],
 [['Turbo',"Gym's open late if you want another hiding.",'smirk'],['Dez',"Who got the hiding, Turbo?",'smirk']],
 [['Mia',"Kel's doing fine. He keeps asking if the dog's single.",'smile']],
 [['Tony',"The Vipers are watching the harbour. Silas is moving boats at night.",'']]);
WANTED_CALLS.length=0;WANTED_CALLS.push(
 [['Nan',"Desmond! You're on the telly! Slow down!",'shock']],
 [['Turbo',"Mate, every siren in Westfield is going. Is that you?",'shock'],['Dez',"Might be.",'smirk']],
 [['Fred',"I can see you from up here! Turn left! No, your other left!",'shock']]);
for(const k in MCHAT)delete MCHAT[k];
Object.assign(MCHAT,{
 "Fred's Landing":{start:[['Fred',"I'm on final approach. Don't be late, Halloran.",'smirk']],pass:[['Fred',"Ute's safe. So am I. You're buying dinner.",'smile']]},
 'Back Door':{pass:[['Tony',"Clean work. The Vipers remember favours.",'smirk']]},
 'Old Mates':{fail:[['Turbo',"Get up, soldier. Come back when you can stand.",'smirk']]},
 'Night Shift':{pass:[['Mia',"Kel's in a bed and eating jelly. Thank you, Dez.",'smile']]},
 "Pratt's Patch":{start:[['Tony',"Front desk. Twenty-five seconds. Breathe.",'']]},
 'Get Out of Town':{start:[['Nan',"Go on, love. Bring him home.",'sad']]}});
for(const k in GENERIC_PASS)delete GENERIC_PASS[k];for(const k in GENERIC_FAIL)delete GENERIC_FAIL[k];
Object.assign(GENERIC_PASS,{Nan:["That's my boy.","Good lad."],Fred:["Not bad, soldier.","Nice flying. I mean driving."],Tony:["Smooth.","The Vipers approve."],Turbo:["Still got it, mate!"],Mia:["You did good."]});
Object.assign(GENERIC_FAIL,{Nan:"Never mind, love. Have a cuppa and try again.",Fred:"Rough landing. Go again.",Tony:"Sloppy. Try again.",Turbo:"Shake it off and go again.",Mia:"Deep breath. Try again."});
SHOUTS.chat=SHOUTS.aussie.concat(['Hot one today.','Seen the volcano smoking?','Fish and chips at Nan\'s?','Watch out for Pratt\'s lot.','Surf\'s up at the Point.']);
SHOUTS.gang.length=0;SHOUTS.gang.push('Wrong suburb, mate.','Silas owns this street.','Pratt hears about this.','Keep walking, soldier.');
if(TY.gangcar)TY.gangcar.n='Varga Cruiser';if(TY.mobboat)TY.mobboat.n='Varga Runner';
/* ---------- bug fixes: calls only from people you've met, secrets that exist here, Nan's first job ---------- */
const CALL_MIN={Fred:2,Tony:3,Turbo:4,Mia:5,Kel:5};
const callOk=c=>c.every(l=>(CALL_MIN[l[0]]||0)<=M.idx);
const ALL_FREE=FREE_CALLS.slice(),ALL_WANTED=WANTED_CALLS.slice();let callIdx=-1;
function callsRefresh(){if(callIdx===M.idx)return;callIdx=M.idx;
 FREE_CALLS.length=0;FREE_CALLS.push(...ALL_FREE.filter(callOk));WANTED_CALLS.length=0;WANTED_CALLS.push(...ALL_WANTED.filter(callOk))}
freeCall=function(){callsRefresh();const m=MIS[M.idx];
 if(m&&!m.auto&&Math.random()<.35){const at=m.gn||m.C.n;callSay([[m.who,pick(["Whenever you're ready, I've got work for you. Come to "+at+".","Come and see me at "+at+". Got a job with your name on it.","You still coming to "+at+"? I've got something."]),'']],.2);return}
 callSay(pick(FREE_CALLS),.2)};
{const _x=xUpd;xUpd=function(dt){callsRefresh();return _x.apply(this,arguments)}}
for(let i=EGG_LIST.length-1;i>=0;i--)if(!['konami','cheat','edge'].includes(EGG_LIST[i].id))EGG_LIST.splice(i,1);
{const e=EGG_LIST.find(q=>q.id==='edge');if(e){e.n='Edge of the world';e.hint='Keep going until the map runs out'}}
/* once Nan's first job has failed, she waits at the shop for you instead of restarting it wherever you are */
{const _f=failMission;failMission=function(){if(M.act&&M.idx===0&&MIS[0])MIS[0].auto=0;return _f.apply(this,arguments)}}

/* ---------- Pratt's roadblocks: real patrol cars across every road out of Port Solano ---------- */
const PRB={spots:null,out:false,t:0};
function prbBox(){const C=PSO,m=520;return{x0:C.x0-m,y0:C.y0-m,x1:C.x0+C.w+m,y1:C.y0+C.h+m}}
const prbIn=(b,x,y)=>x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1;
function prbFind(){const b=prbBox(),out=[];for(const e of EDGES){const A=NODES[e.a],B=NODES[e.b];if(!A||!B)continue;const ia=prbIn(b,A.x,A.y);if(ia===prbIn(b,B.x,B.y))continue;
  let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(prbIn(b,A.x+(B.x-A.x)*m,A.y+(B.y-A.y)*m)===ia)lo=m;else hi=m}
  const L=hyp(B.x-A.x,B.y-A.y)||1,ux=(B.x-A.x)/L,uy=(B.y-A.y)/L,t=(lo+hi)/2,s=ia?-1:1,x=A.x+(B.x-A.x)*t+ux*s*60,y=A.y+(B.y-A.y)*t+uy*s*60;
  if(out.some(q=>hyp(q.x-x,q.y-y)<400))continue;out.push({x,y,a:Math.atan2(uy,ux),cars:[]})}return out}
function prbSpawn(q){const a=q.a,px=-Math.sin(a),py=Math.cos(a);for(const c of q.cars)c.keep=false;q.cars=[];
 for(const s of[-1,1]){const c=mkCar('police',q.x+px*s*22,q.y+py*s*22,a+PI/2+s*.12,null);c.keep=true;c.block=1;c.prb=1;q.cars.push(c)}}
function prbUpd(dt){const AB=typeof ACT_BREAK==='number'?ACT_BREAK:MIS.length,lock=M.idx<AB&&!(M.act&&M.idx===AB-1);
 if(!lock){if(PRB.spots)for(const q of PRB.spots){for(const c of q.cars)c.keep=false;q.cars=[]}PRB.out=false;return}
 if(!PRB.spots)PRB.spots=prbFind();
 PRB.t-=dt;if(PRB.t<=0){PRB.t=1.2;const tg=P.car||P;for(const q of PRB.spots){const d=hyp(q.x-tg.x,q.y-tg.y);const ok=q.cars.length&&q.cars.every(c=>cars.indexOf(c)>=0&&!c.dead);if(!ok&&d<2600&&d>700)prbSpawn(q);else if(d>3600&&q.cars.length){for(const c of q.cars)c.keep=false;q.cars=[]}}}
 if(P.room)return;const tg=P.car||P,inside=prbIn(prbBox(),tg.x,tg.y);
 if(!inside&&!PRB.out){PRB.out=true;heat=Math.max(heat,3.05);lastSeen=GT;bigMsg("THROUGH THE ROADBLOCK","Pratt's coppers are after you",'#ff5a36',2.6);sfx('fail',.5)}
 else if(inside&&PRB.out&&stars()===0)PRB.out=false;
 if(!inside){XS.lockT-=dt;if(XS.lockT<=0){XS.lockT=30;toast("Port Solano's jobs wait for you back in town",'#9fd0ff')}}}

/* ---------- Rusty, sic 'em: V (or the DOG button) sends him at the nearest enemy ---------- */
const SIC={cd:0,t:null};
function sicFoe(p){return p&&!p.rm&&!p.npc&&!p.dog&&p.st!=='down'&&(p.gang||p.guard||p.st==='gchase'||(p.cop&&stars()>0))}
function rustySic(){if(state!=='play'||paused||menu||TALK.on||CUT.on||!P.alive||P.room)return;
 if(P.car){toast('Rusty can only go after people when you are on foot','#ffd166');return}
 if(SIC.t){toast("Rusty's already on it",'#ffd166');return}
 if(SIC.cd>0){toast('Rusty needs '+Math.ceil(SIC.cd)+' s to catch his breath','#ffd166');return}
 if(!RUSTY||RUSTY.rm)rustySpawn();let best=null,bd=420;for(const p of peds){if(!sicFoe(p))continue;const d=hyp(p.x-P.x,p.y-P.y);if(d<bd){bd=d;best=p}}
 rustyBark();if(!best){toast('Nobody for Rusty to chase','#ffd166');return}
 SIC.t={p:best,life:6};RUSTY.task=null;sfx('blip',.6);toast("Sic 'em, Rusty!",'#ffc93c')}
{const _ru=rustyUpd;rustyUpd=function(p,dt){if(!SIC.t||P.car)return _ru(p,dt);const T=SIC.t,q=T.p;T.life-=dt;p.wag+=dt*16;p.bark=Math.max(p.bark,.4);
 if(!sicFoe(q)||T.life<=0){SIC.t=null;SIC.cd=(P.harness?5:9)*(P.treatT>0?.5:1);return}
 const a=Math.atan2(q.y-p.y,q.x-p.x),d=hyp(q.x-p.x,q.y-p.y);p.a+=ad(p.a,a)*Math.min(1,dt*12);
 if(d<20){const vx=Math.cos(a)*240,vy=Math.sin(a)*240;hitPed(q,P.harness?60:40,vx,vy,true);if(q.st!=='down'&&!(q.hp>0))knock(q,vx,vy,true);sfx('punch');P.st.kos=(P.st.kos||0)+(q.st==='down'?1:0);SIC.t=null;SIC.cd=(P.harness?5:9)*(P.treatT>0?.5:1);toast('Rusty got one!','#7cfc9a');return}
 const sp=P.treatT>0?330:280,ox=p.x,oy=p.y;p.x+=Math.cos(a)*sp*dt;p.y+=Math.sin(a)*sp*dt;p.ph+=sp*dt*.22;const h=hitWorld(p.x,p.y,5);if(h){p.x+=h.nx*h.p;p.y+=h.ny*h.p}if(inWaterAt(p.x,p.y)){p.x=ox;p.y=oy}}}
addEventListener('keydown',e=>{if(e.code!=='KeyV'||e.repeat||(e.target&&e.target.tagName==='INPUT'))return;rustySic()});

/* ---------- Sarge's Army Surplus, Port Solano ---------- */
const SURPLUS=[['Flak vest: full body armour',250,()=>P.ar<100,()=>{P.ar=100},'Strapped in'],
 ['Field dressing: +40 health',25,()=>P.hp<P.maxHp,()=>{P.hp=Math.min(P.maxHp,P.hp+40)},'Patched up'],
 ['Binoculars: every hidden opal shows on your map',300,()=>!P.pmap,()=>{P.pmap=true;if(typeof PMI!=='undefined')PMI.anim=0},'Press M to see the opals'],
 ['Camo jacket',90,()=>P.shirt!=='#4b5a32',()=>{P.shirt='#4b5a32';newLook()},'Blending right in'],
 ['Boonie hat',35,()=>P.hat!=='#6b6a3a',()=>{P.hat='#6b6a3a';newLook()},'Very bush'],
 ['Dog treats: Rusty runs faster and recovers twice as quick for 3 minutes',15,()=>true,()=>{P.treatT=180},'Rusty is all ears'],
 ["Rusty's harness: he hits harder and is ready again sooner",200,()=>!P.harness,()=>{P.harness=1},'Rusty looks the part']];
{const _om=openMenu;openMenu=function(kind,z){
 if(kind==='surplus'){if(menu)return;menu=kind;paused=true;const box=$('#mList');box.innerHTML='';$('#mTitle').textContent="Sarge's Army Surplus";$('#mSub').textContent='Cash: $'+P.cash.toLocaleString()+(P.ar>0?' · Armour '+Math.round(P.ar):'');
  for(const[n,p,ok,f,msg]of SURPLUS)addItem(box,n,p,ok(),()=>{buy(p,msg);f();save();reMenu(kind,z)});
  showOv('#menu',true);const b=box.querySelector('button:not([disabled])')||$('#mClose');b.focus({preventScroll:true});return}
 _om(kind,z);
 /* the pit stop also buys your car */
 if(kind==='pitstop'&&menu==='pitstop'&&P.car){const c=P.car,T=TY[c.t],why=M.act?'not during a mission':stars()>0?'not with the cops after you':c.mis||c.deliv||c.prb||c.t==='police'?'this one is not yours to sell':T.boat||T.fly?'boats and choppers go elsewhere':null;
  const val=Math.max(50,Math.round((T.max||200)*1.1*(c.tune?1+c.tune*.15:1)*(c.plate?1.2:1)*(.35+.65*c.hp/c.max)/10)*10);
  const b=addItem($('#mList'),'Sell this '+T.n+(why?' ('+why+')':'')+': +$'+val,null,!why,()=>{const d=z&&z.x!==undefined?{x:z.x+z.w/2,y:z.y+z.h+30}:{x:c.x,y:c.y+50};c.driver=null;P.car=null;const i=cars.indexOf(c);if(i>=0)cars.splice(i,1);
   const q=nearestLand(d.x,d.y,200);P.x=q.x;P.y=q.y;P.cash+=val;sfx('buy');P.st.sold=(P.st.sold||0)+1;closeMenu();toast('Sold the '+T.n+' for $'+val,'#7cfc9a');save()});void b}}}
{const _es=enterShop;enterShop=function(z){_es(z);if(P.room&&P.room.k==='surplus'&&P.room.keep){const k=P.room.keep;k.hat='#3d4530';k.hair='#9a948a';k.kname='SARGE';toast("Sarge: Kit's on the racks. Cash only, no questions.",'#cfe3a0')}}}
/* treats wear off; the harness is kept in the save */
{const _x=xUpd;xUpd=function(dt){_x(dt);if(P.treatT>0)P.treatT-=dt;if(SIC.cd>0)SIC.cd-=dt}}
{const _s=save;save=function(){_s.apply(this,arguments);try{localStorage.setItem(SAVE_KEY+'_x',JSON.stringify({hn:P.harness?1:0}))}catch(e){}}}
{const _sg=startGame;startGame=function(cont){P.harness=0;P.treatT=0;SIC.cd=0;SIC.t=null;let x=null;if(cont){try{x=JSON.parse(localStorage.getItem(SAVE_KEY+'_x')||'null')}catch(e){}}if(x&&x.hn)P.harness=1;return _sg.apply(this,arguments)}}
ZI.surplus=ZI.surplus||['#b5c97a','A'];
