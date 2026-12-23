/* ================= prison28: the prison break at Red Rock Prison =================
   Bev waits by the car park. Her brother Snags is in Cell Block B. After dark, on foot, no guns:
   1. through the gate and past Administration to its back door, for the keys
   2. across the yard to Block B, and work the lock
   3. back out with Snags behind you, into a car, lose the cops, and drop him at Spinifex Roadhouse.
   Four searchlights sweep from the guard towers and guards walk beats with torches. Seen three times and the alarm goes:
   before you have Snags that ends the job, after that it is a run for it. Driving in, or firing a shot, sets it off at once. */
(function(){
'use strict';
if(typeof SJOBS==='undefined')return;const S=SJOBS,PR=BIG24.places.find(p=>p.id==='prison'),DROP=BIG24.places.find(p=>p.id==='rh1');if(!PR||!DROP)return;
/* the walls: same numbers big24 builds them from */
const X0=PR.x0+250,Y0=PR.y0+200,WD=2000,HT=1600,at=(u,v)=>({x:X0+u,y:Y0+v});
const inside=(x,y,m)=>x>X0-(m||0)&&x<X0+WD+(m||0)&&y>Y0-(m||0)&&y<Y0+HT+(m||0);
const KEYS=at(1400,1176),CELL=at(695,684),GATE=at(1400,1660),BEV=at(800,1960),UTE=at(800,2040),OFF={x:(DROP.x0+DROP.x1)/2-190,y:(DROP.y0+DROP.y1)/2+118};
const LIGHTS=[{t:[2000,1600],p:[[980,1500],[1880,1500]],v:100},{t:[0,1600],p:[[260,1400],[1000,1210],[1040,860],[300,900]],v:106},
 {t:[1000,0],p:[[230,735],[1260,735]],v:96},{t:[2000,800],p:[[1850,1070],[1160,1090]],v:88}];
const BEATS=[[[1080,1160],[1080,1520]],[[1760,1160],[1760,1520]],[[540,790],[1230,790]],[[190,760],[190,1400]],[[1210,980],[1660,1000]]];
const PAY1=4000,PAY=2200,GHOST=800,LR=88,GRACE=5;/* seconds to get out of sight again before it counts as another sighting */
if(typeof CAST!=='undefined'){CAST.Bev={...CAST.Nan,tag:'#c9b8ff',hair:'#b5502a',col:'#6d597a',glasses:0};CAST.Snags={...CAST.Kel,tag:'#ff9f5a',col:'#ff7a1f'}}
const hard=()=>clamp(DIFF.eN||1,.75,1.35);

const J={id:'pbreak',name:'Prison break',hideContact:0,
 begin(){J.ph='keys';J.p=0;J.spots=0;J.spotT=-99;J.loud=false;J.count=false;J.trail=[];nightFall(.9);
  /* the yard is locked down for the night */
  for(const q of peds)if(q.life12==='prison')q.rm=true;
  J.lights=LIGHTS.map(L=>{const pts=L.p.map(q=>at(...q)),T=at(...L.t);return{T,pts,i:1,d:1,x:pts[0].x,y:pts[0].y,v:L.v*hard(),hold:0,hot:0}});
  J.guards=BEATS.slice(0,hard()>1.1?5:hard()<.9?3:4).map(([a,b])=>{const A=at(...a),B=at(...b);return mkPed(A.x,A.y,{npc:true,keep:true,st:'walk',shirt:'#24324d',hair:'#111',torch:1,wp:[A,B],wi:1,pause:R(0,2),alert:0,xu:patrolUpd,pbg:1,a:Math.atan2(B.y-A.y,B.x-A.x)})});
  if(!cars.some(c=>c.pbUte&&!c.dead&&!c.wreck&&hyp(c.x-UTE.x,c.y-UTE.y)<200)){const c=mkCar('ute',UTE.x,UTE.y,0,null,'#8a5a3a');c.keep=true;c.pbUte=1;c.mine=true;c.hp=c.max=c.hp*1.8}
  bigMsg('PRISON BREAK','Keys first, then Cell Block B. Stay out of the light','#c9b8ff',3.2);
  callSay([['Bev',"Keys are at the back door of Administration. Snags is in Block B. Quiet as you can, love.",'worried']],1)},
 clean(){for(const g of J.guards||[])g.rm=true;J.guards=[];J.lights=[];if(J.snags){J.snags.rm=true;J.snags=null}for(const c of cars)if(c.pbUte)c.keep=c===P.car},
 text(){const sp=J.loud?'':J.spots?' · seen '+J.spots+'/3':'';
  if(J.ph==='keys')return(P.car?'Leave the car out here. Sneak in on foot':J.p>0?'Lifting the keys. Hold still':'Sneak round to the back door of Administration for the keys')+sp;
  if(J.ph==='cell')return(J.p>0?"Working the lock on Snags's cell":'Cross the yard to Cell Block B')+sp;
  if(J.ph==='out')return(J.loud?'The alarm is going! Get Snags out of the gate':'Walk Snags back out of the gate')+sp;
  if(!P.car)return'Get a car. Bev left her ute by the car park';
  return stars()>0?'Lose the cops before you drop Snags off':'Drop Snags at Spinifex Roadhouse'},
 target(){if(J.ph==='keys')return{...KEYS,r:30};if(J.ph==='cell')return{...CELL,r:30};if(J.ph==='out')return{x:GATE.x,y:GATE.y,r:50};
  if(!P.car){const c=cars.find(q=>q.pbUte&&!q.dead&&!q.wreck);if(c)return{x:c.x,y:c.y}}return{...OFF,r:70}},
 alarm(why){if(J.loud)return;J.loud=true;sfx('fail');heat=Math.max(heat,J.ph==='keys'||J.ph==='cell'?2.05:2.6);lastSeen=GT;
  if(J.ph==='keys'||J.ph==='cell'){S.fail(why+'. The alarm went off and the block is locked down');return}
  bigMsg('ALARM!',why,'#ff5a36',2.4);
  J.guards.forEach((g,i)=>{g.xu=null;g.torch=0;g.npc=false;g.guard=true;g.mis=true;g.armed=i%2===0;g.hp=g.max=30*DIFF.eHp;g.st='gchase'})},
 seen(who,line){if(GT-J.spotT<GRACE)return;J.spotT=GT;J.spots++;sfx('star');if(who)say(who,line,'#ffe08a');
  if(J.spots>=3){J.alarm('They saw you three times');return}toast(J.spots===2?'Seen again! Once more and the alarm goes':'Seen! Get out of the light. Three times and the alarm goes','#ff8a7a')},
 upd(dt){const tg=P.car||P,ins=inside(P.x,P.y);
  /* it stays night until you are out */
  if(J.ph!=='drive'){const tod=((GT-DAYOFF)/360+.32)%1;if(tod>.02&&tod<.6)DAYOFF+=dt;
   if(hyp(P.x-(X0+WD/2),P.y-(Y0+HT/2))>3600){S.fail('You left Red Rock without Snags');return}}
  /* the lights sweep back and forth along their paths; a light that finds you stops on you for a moment */
  for(const L of J.lights){L.hot=Math.max(0,L.hot-dt);if(L.hold>0){L.hold-=dt;continue}const q=L.pts[L.i],d=hyp(q.x-L.x,q.y-L.y);
   if(d<6){L.hold=.5;if(L.i+L.d<0||L.i+L.d>=L.pts.length)L.d*=-1;L.i+=L.d}else{const m=Math.min(d,L.v*dt);L.x+=(q.x-L.x)/d*m;L.y+=(q.y-L.y)/d*m}}
  if(!J.loud&&J.ph!=='drive'){
   if(P.car&&ins){J.alarm('They heard the engine');return}
   if(ins&&P.w>0&&P.flash>0){J.alarm('They heard the shot');return}
   /* nobody spots you in an instant: a light has to rest on you, and a guard has to look your way, for a moment */
   for(const L of J.lights){const on=GT-J.spotT>=GRACE&&hyp(tg.x-L.x,tg.y-L.y)<LR*.92;L.see=on?(L.see||0)+dt:Math.max(0,(L.see||0)-dt);
    if(L.see>.3/hard()){L.see=0;L.hold=1.2;L.hot=1.6;J.seen(null);if(S.cur!==J)return;break}}
   for(const g of J.guards){const d=hyp(tg.x-g.x,tg.y-g.y),on=GT-J.spotT>=GRACE&&d<=165&&(d<=32||Math.abs(ad(g.a,Math.atan2(tg.y-g.y,tg.x-g.x)))<=.42)&&los(g.x,g.y,tg.x,tg.y);
    g.see=on?(g.see||0)+dt*(d<70?2:1):Math.max(0,(g.see||0)-dt);if(g.see>.6/hard()){g.see=0;g.alert=2.4;J.seen(g,"Oi! Who's there?");if(S.cur!==J)return;break}}}
  /* the steps */
  const near=q=>!P.car&&hyp(P.x-q.x,P.y-q.y)<34;
  if(J.ph==='keys'){J.p=near(KEYS)?J.p+dt/1.6:0;if(J.p>=1){J.p=0;J.ph='cell';P.gpsT=0;sfx('pick');toast('Got the keys. Block B is across the yard','#7cfc9a')}}
  else if(J.ph==='cell'){if(near(CELL))J.p+=dt/4;/* the lock stays as far as you got it, so you can duck away from a light */
   if(J.p>=1){J.p=0;J.ph='out';P.gpsT=0;sfx('door');J.trail=[{x:P.x,y:P.y}];J.snags=mkPed(CELL.x,CELL.y-2,{npc:true,keep:true,st:'walk',name:'Snags',shirt:'#ff7a1f',hair:'#5a5048',hs:'buzz',skin:'#e3ad7c',xu:follow});
    callSay([['Snags',"Took you long enough. Did Bev bring snacks?",'smile'],['Dez',"Shush. Stay on my heels.",'smirk']],.2)}}
  else if(J.ph==='out'){if(P.y>Y0+HT+30&&!ins){J.ph='drive';P.gpsT=0;if(!J.loud){bigMsg('OUT CLEAN','Get to a car before they count heads','#7cfc9a',2.4);sfx('pass',.6)}else toast('Out of the gate. Get to a car','#7cfc9a')}}
  else{if(!J.count&&P.car&&hyp(P.x-GATE.x,P.y-GATE.y)>900){J.count=true;if(!J.loud){heat=Math.max(heat,2.05);lastSeen=GT;sfx('star');toast('Head count! Red Rock knows Snags is gone','#ff8a7a')}}
   if(P.car&&J.count&&stars()===0&&hyp(P.x-OFF.x,P.y-OFF.y)<85&&Math.abs(P.car.spd||0)<60)win();
   else if(P.car&&stars()>0&&hyp(P.x-OFF.x,P.y-OFF.y)<85&&GT-(J.naT||-9)>5){J.naT=GT;toast('Not with the cops on you. Lose them first','#ff8a7a')}}},
 ground(){for(const L of J.lights){if(!vis(L.x,L.y,LR+20))continue;S.onG(L.x,L.y,()=>{const h=L.hot>0;ctx.fillStyle=h?'rgba(255,110,80,.26)':'rgba(255,248,205,.24)';ctx.beginPath();ctx.arc(L.x,L.y,LR,0,TAU);ctx.fill();ctx.strokeStyle=h?'rgba(255,90,60,.9)':'rgba(255,248,205,.55)';ctx.lineWidth=2;ctx.stroke()})}},
 hud(){if(!J.loud)for(const g of J.guards)if(g.see>.08&&vis(g.x,g.y,40)){const q={x:W/2+(g.x-cam.x)*cam.z,y:H/2+(g.y-26-cam.y)*cam.z};ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 22px Barlow, sans-serif';otext('?',q.x,q.y,'#ffe08a',4)}
  if(J.p>0&&(J.ph==='keys'||J.ph==='cell'))S.bar(J.ph==='keys'?'Lifting the keys':'Picking the lock',J.p,'#ffc93c')}};
/* Snags walks exactly where you walked, so he never gets caught on a corner */
function follow(p,dt){if(P.car){p.inCar=true;p.x=P.x;p.y=P.y;J.trail=[];return}
 if(p.inCar){p.inCar=false;const q=nearestLand(P.x+Math.sin(P.a)*26,P.y-Math.cos(P.a)*26,80);p.x=q.x;p.y=q.y;J.trail=[]}
 const T=J.trail,l=T[T.length-1];if(!l||hyp(l.x-P.x,l.y-P.y)>14)T.push({x:P.x,y:P.y});if(T.length>400)T.shift();
 if(hyp(P.x-p.x,P.y-p.y)<34){p.vx=p.vy=0;T.length=0;return}
 const v=T.length>14?215:T.length>5?165:110;let m=v*dt;while(m>0&&T.length){const q=T[0],d=hyp(q.x-p.x,q.y-p.y);if(d<1){T.shift();continue}const s=Math.min(d,m);p.a+=ad(p.a,Math.atan2(q.y-p.y,q.x-p.x))*Math.min(1,dt*10);p.x+=(q.x-p.x)/d*s;p.y+=(q.y-p.y)/d*s;p.ph=(p.ph||0)+s*.16;m-=s;if(s>=d)T.shift()}}
function win(){const first=!S.sv.pb,g=!J.loud&&J.spots===0,pay=(first?PAY1:PAY)+(g?GHOST:0);S.sv.pb=(S.sv.pb||0)+1;if(g)S.sv.pbGhost=1;P.cash+=pay;P.st.earned=(P.st.earned||0)+pay;S.end();S.save();
 bigMsg('SNAGS IS OUT','+$'+pay.toLocaleString()+(g?', with $'+GHOST+' for never being seen':''),'#7cfc9a',3.6);sfx('pass');callSay([['Bev',"You little ripper! Tell him he's still doing the dishes.",'smile']],1.2)}
S.contact({id:'pbreak',name:'Bev',x:BEV.x,y:BEV.y,icon:'B',title:'Red Rock Prison: Bev',look:{shirt:'#6d597a',hair:'#b5502a',hs:'bun',skin:'#efc4a0'},
 menu(box,sub){const b=S.busy();sub.textContent=b?b+', then come back.':"My brother Snags is in Cell Block B for something he only half did. Wait for dark, pinch the keys, and walk him out. Watch the searchlights: seen three times and the alarm goes.";
  S.item(box,(S.sv.pb?'Break him out again ($'+PAY.toLocaleString()+')':'Break Snags out ($'+PAY1.toLocaleString()+')')+' · on foot, after dark, no shooting',null,!b,()=>{closeMenu();S.start(J)})}});

/* the lights themselves go into the night light layer, so buildings block them the way they block headlights */
function beams(k){for(const L of J.lights){const x=L.x,y=L.y,T=L.T;if(!vis((x+T.x)/2,(y+T.y)/2,hyp(x-T.x,y-T.y)/2+200))continue;const h=L.hot>0,c=h?'255,120,90':'255,246,205',a=Math.atan2(y-T.y,x-T.x),nx=-Math.sin(a),ny=Math.cos(a);
  const g=ctx.createLinearGradient(T.x,T.y,x,y);g.addColorStop(0,`rgba(${c},${.34*k})`);g.addColorStop(1,`rgba(${c},${.07*k})`);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(T.x+nx*8,T.y+ny*8);ctx.lineTo(x+nx*LR*.97,y+ny*LR*.97);ctx.lineTo(x-nx*LR*.97,y-ny*LR*.97);ctx.lineTo(T.x-nx*8,T.y-ny*8);ctx.closePath();ctx.fill();
  const r=ctx.createRadialGradient(x,y,4,x,y,LR*1.1);r.addColorStop(0,`rgba(${c},${.75*k})`);r.addColorStop(.75,`rgba(${c},${.45*k})`);r.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=r;ctx.beginPath();ctx.arc(x,y,LR*1.1,0,TAU);ctx.fill()}}
if(typeof lbEnd==='function'){const _e=window.lbEnd;window.lbEnd=function(){if(S.cur===J&&!P.room)try{const a=ctx.globalAlpha;ctx.globalAlpha=1;beams(1);ctx.globalAlpha=a}catch(e){S.oops('beams',e)}return _e.apply(this,arguments)}}
S.PB=J;J.pts={KEYS,CELL,GATE,BEV,UTE,OFF};
console.log('prison28: ready');
})();
