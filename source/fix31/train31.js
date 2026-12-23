/* ================= train31: trains you can hit, wreck and hijack =================
   - a train is solid from end to end, moving or stopped. Hitting one hurts the car far more than the train
   - every train has health and it is very tough: bullets, rams and explosions add up until it leaves the rails
   - the No collisions cheat now goes for trains too
   - trains slow down and stop at the stations on their line
   - walk up to a train (or drive alongside) and press E to take it over
   The story's own trains (T.mis) keep their old timing and can't be damaged, so no mission changes. */
(function(){
'use strict';
if(typeof trainUpd!=='function'||typeof trainCars!=='function'||typeof drawTrain!=='function'){console.warn('train31: hooks missing');return}
const HP={freight:16000,tranz:13000,coastal:13000,gorge:11000},GAP=80,TOP=560;
const L=window.TRAIN31={err:{},T:null,near:[],HP};const oops=(k,e)=>{if(!L.err[k]){L.err[k]=1;console.warn('train31 '+k,e)}};L.oops=oops;
const botOn=()=>typeof PB!=='undefined'&&PB.on,ghost=()=>typeof CHT!=='undefined'&&CHT.ghost;
const len=T=>T.n*GAP+12,busy=()=>M.act?'Finish your mission first':JOB||(window.SJOBS&&SJOBS.cur)?'Finish the job you are on first':null;
/* a short synth note, used by the horn, the bell and the wheels */
const note=L.note=(f,d,g,type='triangle',at=0,f2=0)=>{if(!AC||muted||AC.state!=='running')return;try{const t=AC.currentTime+at,o=AC.createOscillator(),q=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);q.gain.setValueAtTime(.0001,t);q.gain.linearRampToValueAtTime(g,t+.03);q.gain.setValueAtTime(g,t+d*.7);q.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(q);q.connect(busOf('horn'));o.start(t);o.stop(t+d+.03)}catch(e){}};
L.whistle=(v=1)=>{for(const[f,g]of[[311,.07],[370,.06],[466,.05],[622,.025]]){note(f*.97,.34,g*v,'sawtooth',0,f);note(f,.9,g*v,'sawtooth',.4,f*.985)}};

function prep(T){if(T.hp!==undefined)return;T.hp=T.max=HP[T.kind]||13000;T.sp=T.wait>0?0:T.v;T.hitT=-99;T.fa=0}
const stops=T=>typeof STATIONS==='undefined'?[]:T.R._st31||(T.R._st31=STATIONS.filter(s=>s.R===T.R&&s.d>400&&s.d<T.R.len-400).map(s=>s.d));L.stops=stops;
/* ---------- moving ---------- */
function drive(T,dt){prep(T);
 if(T.wreck){T.wt+=dt;T.sp*=Math.max(0,1-dt*1.7);T.d=clamp(T.d+T.dir*T.sp*dt,0,T.R.len);const h=railAt(T.R,T.d);if(T.wt>75&&hyp(h.x-P.x,h.y-P.y)>3200){T.wreck=0;T.hp=T.max;T.d=T.R.len*R(.15,.85);T.dir=Math.random()<.5?1:-1;T.sp=T.v;T.wait=0}return}
 if(T.mis){if(T.wait>0){T.wait-=dt;T.sp=0;return}const sp=T.v*(T.boost||1);T.sp=sp;T.d+=T.dir*sp*dt;
  if(T.stopAt!==undefined&&(T.dir>0?T.d>=T.stopAt:T.d<=T.stopAt)){T.d=T.stopAt;T.stopAt=undefined;T.wait=8;T.arrived=GT}
  if(T.d<=0||T.d>=T.R.len){T.d=clamp(T.d,0,T.R.len);T.dir*=-1;T.wait=14}return}
 if(L.T===T)return;
 if(T.coast){T.sp-=Math.sign(T.sp)*Math.min(Math.abs(T.sp),95*dt);T.d=clamp(T.d+T.dir*T.sp*dt,0,T.R.len);if(Math.abs(T.sp)<1){T.sp=0;T.coast=0;T.wait=22}return}
 if(T.wait>0){T.wait-=dt;T.sp=0;return}
 /* the middle of the train stops at the platform */
 let top=T.v*(T.boost||1);const half=len(T)/2;for(const sd of stops(T)){if(T.last===sd)continue;const to=(sd-T.d)*T.dir+half;if(to<-40||to>1400)continue;top=Math.min(top,Math.sqrt(Math.max(0,to)*2*62)+6);if(to<5){T.sp=0;T.wait=18;T.last=sd;return}}
 T.sp+=clamp(top-T.sp,-160*dt,46*dt);T.d+=T.dir*T.sp*dt;
 /* end of the line: the engine runs round to the other end and the train goes back */
 if(T.d<=0||T.d>=T.R.len){const o=T.dir;T.d=clamp(T.d,0,T.R.len)-o*len(T);T.dir=-o;T.wait=16;T.sp=0;T.last=null}}
/* ---------- damage ---------- */
function harm(T,n,mine){if(T.mis||T.wreck||n<=0)return;T.hp-=n;T.hitT=GT;if(mine)T.mineT=GT;if(T.hp<=0)wreck(T,T.mineT&&GT-T.mineT<12)}L.harm=harm;
function wreck(T,mine){T.wreck=1;T.wt=0;T.hp=0;T.jig=[];for(let i=0;i<=T.n;i++)T.jig.push([R(-.38,.38)*(i?1:.4),R(-13,13)]);const cs=trainCars(T);shake=Math.max(shake,16);
 cs.forEach((w,i)=>{if(!w)return;if(i===0||i===3||i===7){boom(w.x,w.y);sfx('boom',vol(w.x,w.y))}else for(let k=0;k<10;k++)part(w.x+R(-20,20),w.y+R(-14,14),R(-120,120),R(-120,120),R(.4,1.1),R(4,9),pick(['#ffd23f','#ff8a2b','#5a5048']),k<5?'fire':'spark')});
 const was=L.T===T;if(was){L.wire=L.ej=0;leave(true);hurt(38,true)}if(mine||was){bigMsg('TRAIN WRECKED','That took some doing','#ff9f1c',3);crime(3.06/(DIFF.crime||1),{cop:true})}}
/* ---------- the train against cars and people ---------- */
function hits(T,dt){const cs=trainCars(T),f0=T.sp*1;for(const w of cs){if(!w)continue;const ca=Math.cos(w.a),sa=Math.sin(w.a),L2=(w.loco?92:80)/2,vx=ca*f0,vy=sa*f0;
  for(const c of cars){if((c.alt||0)>.02||c.air>0||c.sink!==undefined||TY[c.t].boat||Math.abs(c.x-w.x)>92||Math.abs(c.y-w.y)>92||c===P.car&&ghost())continue;
   const dx=c.x-w.x,dy=c.y-w.y,lx=dx*ca+dy*sa,ly=-dx*sa+dy*ca,r=c.a-w.a,cr=Math.abs(Math.cos(r)),sr=Math.abs(Math.sin(r)),ex=L2+cr*c.l/2+sr*c.w/2-Math.abs(lx),ey=12+sr*c.l/2+cr*c.w/2-Math.abs(ly);if(ex<=0||ey<=0)continue;
   const ty=TY[c.t],m=ty.m||1,fast=GT-(c.trT||-9)>.45,front=w.loco&&lx>0&&f0>30&&ex<ey+14;let hit;
   if(front){const rel=f0-(c.vx*ca+c.vy*sa),s=Math.sign(ly)||1;hit=Math.max(0,rel);c.x+=ca*Math.min(ex,14)-sa*s*3;c.y+=sa*Math.min(ex,14)+ca*s*3;if(hit>40){c.vx=vx*1.04-sa*s*(60+hit*.35);c.vy=vy*1.04+ca*s*(60+hit*.35);c.a+=s*R(.1,.35)}}
   else if(ex<ey&&(w.loco&&lx>0||w.i===T.n&&lx<0)){const s=Math.sign(lx),vn=((c.vx-vx)*ca+(c.vy-vy)*sa)*s;hit=Math.max(0,-vn);c.x+=ca*s*ex;c.y+=sa*s*ex;if(vn<0){c.vx-=ca*s*vn*1.25;c.vy-=sa*s*vn*1.25}}
   else{const s=Math.sign(ly)||1,nx=-sa*s,ny=ca*s,vn=c.vx*nx+c.vy*ny;hit=Math.max(0,-vn);c.x+=nx*ey;c.y+=ny*ey;if(vn<0){c.vx-=nx*vn*1.3;c.vy-=ny*vn*1.3}/* the wheels and steps drag it along a little */const al=(c.vx-vx)*ca+(c.vy-vy)*sa,k=Math.min(1,dt*1.6);c.vx-=ca*al*k;c.vy-=sa*al*k}
   if(c.spd!==undefined)c.spd=c.vx*Math.cos(c.a)+c.vy*Math.sin(c.a);
   if(hit>70&&fast){c.trT=GT;const dmg=(hit-50)*.34/Math.sqrt(m)*(c.armor||1);if(!c.immortal)c.hp-=dmg;sfx('crash',vol(c.x,c.y)*Math.min(1,.4+hit/500));for(let i=0;i<8;i++)part((c.x+w.x)/2,(c.y+w.y)/2,R(-160,160),R(-160,160),R(.2,.45),2,'#ffd27a','spark');
    if(c===P.car)shake=Math.max(shake,Math.min(12,3+hit*.02));if(L.T===T){c.lastHitByPlayer=GT;crime(c.driver==='cop'?1:.3,{cop:c.driver==='cop'})}harm(T,hit*m*.16,c===P.car||L.T===T);if(!T.mis&&L.T===T)T.sp*=1-Math.min(.06,m*.012);
    if(c.hp<=0&&!c.dead)ignite(c)}}
  const quick=Math.abs(f0)>45;
  for(const p of peds){if(p.st==='down'||p.npc||p.train||Math.abs(p.x-w.x)>54||Math.abs(p.y-w.y)>54)continue;const dx=p.x-w.x,dy=p.y-w.y,ly=-dx*sa+dy*ca;if(Math.abs(dx*ca+dy*sa)<L2+2&&Math.abs(ly)<18){const s=Math.sign(ly)||1;if(quick)knock(p,-sa*200*s,ca*200*s,L.T===T);else{p.x+=-sa*s*(18-Math.abs(ly));p.y+=ca*s*(18-Math.abs(ly))}}}
  if(L.T!==T&&!(T.ride&&M.a6ride)&&!P.car&&P.alive&&!P.room&&!ghost()&&Math.abs(P.x-w.x)<60&&Math.abs(P.y-w.y)<60){const dx=P.x-w.x,dy=P.y-w.y,ly=-dx*sa+dy*ca,s=Math.sign(ly)||1;if(Math.abs(dx*ca+dy*sa)<L2&&Math.abs(ly)<19){if(quick){hurt(35,true);P.x+=-sa*s*30;P.y+=ca*s*30;sfx('punch')}else{P.x+=-sa*s*(19-Math.abs(ly));P.y+=ca*s*(19-Math.abs(ly))}}}}}
function smoke(T,cs){if(T.wreck?Math.random()<.5:T.hp<T.max*.35&&Math.random()<.25){const w=pick(cs.filter(Boolean));if(w)part(w.x+R(-20,20),w.y+R(-8,8),R(-14,14),R(-14,14),R(1.2,2.4),R(9,17),T.wreck?'#2d2d2d':'#777','smoke');if(T.wreck&&T.wt<25&&w&&Math.random()<.5)part(w.x+R(-16,16),w.y+R(-8,8),R(-14,14),R(-24,6),R(.3,.7),R(4,8),pick(['#ffd23f','#ff8a2b']),'fire')}}
const _old=trainUpd;trainUpd=function(dt){L.near.length=0;for(const T of TRAINS){try{drive(T,dt)}catch(e){oops('drive',e)}const h=railAt(T.R,T.d);if(hyp(h.x-cam.x,h.y-cam.y)>2600+T.n*90)continue;try{hits(T,dt);const cs=trainCars(T);L.near.push([T,cs]);smoke(T,cs)}catch(e){oops('hits',e)}}};
/* ---------- bullets and explosions ---------- */
{const _b=bulletUpd;bulletUpd=function(b,dt){const r=_b.apply(this,arguments);if(b.life<=0||!L.near.length)return r;for(const[T,cs]of L.near){if(T.mis||b.owner==='p'&&L.T===T)continue;for(const w of cs){if(!w)continue;for(let s=0;s<2;s++){const x=s?b.x:(b.x+b.px)/2,y=s?b.y:(b.y+b.py)/2,dx=x-w.x,dy=y-w.y;if(dx>56||dx<-56||dy>56||dy<-56)continue;const ca=Math.cos(w.a),sa=Math.sin(w.a);
   if(Math.abs(dx*ca+dy*sa)<(w.loco?46:40)&&Math.abs(-dx*sa+dy*ca)<12){b.life=0;for(let i=0;i<3;i++)part(x,y,R(-90,90),R(-90,90),.2,2,'#ffe08a','spark');harm(T,b.dmg,b.owner==='p');if(b.owner==='p'&&GT-(T.crT||-9)>2.5){T.crT=GT;crime(.5)}return r}}}}return r}}
{const _x=explode;explode=function(c){const x=c.x,y=c.y,mine=c.lastHitByPlayer&&GT-c.lastHitByPlayer<8||c===P.car||c.mine,r=_x.apply(this,arguments);try{for(const[T,cs]of L.near)if(!T.mis&&cs.some(w=>w&&hyp(w.x-x,w.y-y)<125))harm(T,650,mine)}catch(e){oops('explode',e)}return r}}

/* ---------- hijacking ---------- */
/* the train you could take right now, and why not if you can't */
function target(){if(!P.alive||P.room||state!=='play'||L.T||TALK.on||CUT.on)return null;const c=P.car;if(c&&(TY[c.t].fly||TY[c.t].boat))return null;let best=null,bd=1e9;
 for(const[T,cs]of L.near){if(T.mis||T.wreck)continue;for(const w of cs){if(!w)continue;const dx=P.x-w.x,dy=P.y-w.y,ca=Math.cos(w.a),sa=Math.sin(w.a),ax=Math.max(0,Math.abs(dx*ca+dy*sa)-40),ay=Math.max(0,Math.abs(-dx*sa+dy*ca)-12),d=hyp(ax,ay);if(d<(c?46:32)&&d<bd){const rel=hyp((c?c.vx:P.vx||0)-ca*T.sp,(c?c.vy:P.vy||0)-sa*T.sp);bd=d;best={T,w,d,rel,ok:rel<(c?190:150)}}}}return best}
L.target=target;
function take(T){const c=P.car;if(c){c.driver=null;c.thr=0;c.steer=0;P.car=null}L.T=T;T.coast=0;T.wait=0;T.drv=1;T.stop31=null;P.w=0;sfx('door');L.whistle(.8);
 const h=railAt(T.R,T.d);const q=nearestLand(h.x-Math.sin(h.a)*38,h.y+Math.cos(h.a)*38,160),d=mkPed(q.x,q.y,{st:'flee',t:6,fx:h.x,fy:h.y});if(d&&typeof say==='function')try{say(d,'Oi! My train!','#ffe08a')}catch(e){}
 bigMsg('TRAIN HIJACKED',(TOUCH?'Stick':'W and S')+' to drive · '+(TOUCH?'CAR':'E')+' to jump off · '+(TOUCH?'FIRE':'Space')+' for the whistle','#ffc93c',4);crime(2.06/(DIFF.crime||1),{cop:true});P.st.trains=(P.st.trains|0)+1;seat(T)}
function seat(T){const h=railAt(T.R,T.d);P.x=h.x;P.y=h.y;P.a=h.a+(T.dir<0?PI:0);P.vx=Math.cos(P.a)*T.sp;P.vy=Math.sin(P.a)*T.sp}
function leave(force){const T=L.T;if(!T)return true;const h=railAt(T.R,T.d);if(!force){if(railUnder(T.R,T.d)){toast("You can't jump off in the tunnel",'#ffd166');return false}if(Math.abs(T.sp)>190){toast('Slow down to jump off','#ffd166');return false}}
 let q=null;for(const s of[1,-1])for(const r of[34,46,60,80]){const x=h.x-Math.sin(h.a)*s*r,y=h.y+Math.cos(h.a)*s*r;if(!q&&onGround(x,y)&&!hitWorld(x,y,8))q={x,y}}if(!q)q=nearestLand(h.x-Math.sin(h.a)*40,h.y+Math.cos(h.a)*40,1500);
 L.T=null;T.drv=0;T.coast=1;P.x=q.x;P.y=q.y;P.vx=P.vy=0;P.inZone=typeof ZONES!=='undefined'?ZONES.find(z=>q.x>z.x&&q.x<z.x+z.w&&q.y>z.y&&q.y<z.y+z.h)||null:null;sfx('door');return true}
L.leave=leave;L.take=take;
/* you climb into the cab first, then hot-wire it; it rolls on slowly by itself meanwhile. Once you have wired a train it stays wired */
const under=()=>!!(L.T&&railUnder(L.T.R,L.T.d));L.under=under;
function board(T){if(T.hot31||!window.WIRE31||botOn()){take(T);return}if(GT-(T.lock31||-9)<4){toast('The cab door is jammed for a moment','#ffd166');return}const c=P.car;if(c){c.driver=null;c.thr=0;c.steer=0;P.car=null}
 L.T=T;L.wire=1;L.ej=0;T.coast=0;T.drv=1;T.sp=Math.abs(T.sp);sfx('door');seat(T);const off=()=>{if(L.T!==T)return;if(under())L.ej=1;else{L.wire=0;leave(true)}};
 WIRE31.open({name:'train',hits:1,ok:()=>L.T===T&&!T.wreck,win(){L.wire=0;T.hot31=1;take(T)},lose(){T.lock31=GT;bigMsg('ALARM!','The driver threw you out','#ff5a36',2.5);crime(1.06/(DIFF.crime||1),{cop:true});off()},cancel:off})}
L.board=board;
/* in a tunnel you are under the ground: nobody up there can see you or hit you */
{const _h=hurt;hurt=function(){if(under()&&!L.self)return;return _h.apply(this,arguments)}}
{const _b=bulletUpd;bulletUpd=function(b,dt){if(b.owner==='p'||!under())return _b.apply(this,arguments);const x=P.x;P.x=-1e6;try{return _b.apply(this,arguments)}finally{P.x=x}}}
{const _l=los;los=function(a,b,x,y){if(L.T&&Math.abs(x-P.x)<3&&Math.abs(y-P.y)<3&&under())return false;return _l.apply(this,arguments)}}
{const _w=wanted;wanted=function(dt){if(under()){seenNow=false;for(const c of cars)c.see=false}const r=_w.apply(this,arguments);if(under())seenNow=false;return r}}
{const _e=enterExit;enterExit=function(){if(L.T&&state==='play'){if(L.wire){if(!L.ej&&window.WIRE31)WIRE31.cancel()}else leave();return}
 if(state==='play'&&P.alive&&!P.room&&!menu){const t=target();if(t){let car=1e9;if(!P.car)for(const c of cars)if(!c.dead&&!c.wreck&&!TY[c.t].boat)car=Math.min(car,hyp(c.x-P.x,c.y-P.y)-c.w/2);if(car>t.d){const no=busy();if(no){if(!P.car){toast(no,'#ffd166');return}}else if(t.ok){board(t.T);return}else if(!P.car){toast("It's going too fast to climb on. Catch it at a station, or drive alongside",'#ffd166');return}}}}
 return _e.apply(this,arguments)}}
let clk=0;function trDrive(dt){const T=L.T;P.hurt=Math.max(0,P.hurt-dt);P.fireCd-=dt;P.flash=Math.max(0,(P.flash||0)-dt);P.swim=0;P.nos=Math.min(1,P.nos+dt*.07);P.warm=Math.min(1,(P.warm||1)+dt*.05);
 const a=railAt(T.R,T.d).a+(T.dir<0?PI:0);let thr=0;if(joy.on)thr=clamp((joy.x*Math.cos(a)+joy.y*Math.sin(a))*1.4,-1,1);else thr=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);if(Math.abs(thr)<.15)thr=0;
 if(L.wire){if(!window.WIRE31||!WIRE31.on&&!under()){L.wire=0;L.ej=0;leave(true);return}const left=T.dir>0?T.R.len-T.d:T.d,go=under()?200:60;T.sp+=clamp(Math.min(go,Math.max(0,left-90)*.6)-T.sp,-120*dt,60*dt);T.d+=T.dir*T.sp*dt;seat(T);return}
 const hand=keys.KeyX||keys.ControlLeft;if(hand)T.sp-=Math.sign(T.sp)*Math.min(Math.abs(T.sp),210*dt);else if(thr>0)T.sp+=(T.sp<0?150:66*(1-Math.max(0,T.sp)/(TOP*1.12)))*thr*dt;else if(thr<0)T.sp+=(T.sp>0?150:40)*thr*dt;else T.sp-=Math.sign(T.sp)*Math.min(Math.abs(T.sp),9*dt);
 T.sp=clamp(T.sp,-150,TOP);const pd=T.d;T.d+=T.dir*T.sp*dt;const tail=T.d-T.dir*len(T);
 if(T.d<=0||T.d>=T.R.len){const v=Math.abs(T.sp);T.d=clamp(T.d,0,T.R.len);T.sp=0;if(v>150){shake=Math.max(shake,14);sfx('crash');L.self=1;hurt(v*.05,true);L.self=0;harm(T,v*2.2,true);toast('End of the line! You hit the buffers','#ff8a7a')}else if(v>4)toast('End of the line. Reverse, or jump off','#ffd166')}
 else if(T.sp<0&&(tail<0||tail>T.R.len)){T.d=pd;T.sp=0}
 if(L.T!==T)return;seat(T);
 /* wheels over the rail joints */
 clk+=Math.abs(T.sp)*dt;if(clk>92){clk=0;if(!railUnder(T.R,T.d))note(92,.05,.05,'square');note(70,.06,.05,'square',.09)}
 if((keys.Space||mDown||touchFire)&&GT-(T.hornT||-9)>1.5){T.hornT=GT;L.whistle();if(typeof horned==='function')horned();if(L.onHorn)L.onHorn(T);for(const c of cars)if(c.driver==='ai'&&hyp(c.x-P.x,c.y-P.y)<520)c.stopT=Math.max(c.stopT||0,1.6)}
 /* stop at a platform and the passengers pay */
 if(Math.abs(T.sp)<8){const mid=T.d-T.dir*len(T)/2;for(const S of STATIONS)if(S.R===T.R&&(Math.abs(S.d-mid)<330||Math.abs(S.d-T.d)<200)&&T.stop31!==S.n){T.stop31=S.n;const pay=120;P.cash+=pay;P.st.earned=(P.st.earned||0)+pay;sfx('pick');note(880,.35,.05,'sine');note(660,.5,.05,'sine',.3);toast(S.n+': passengers on. Fares +$'+pay,'#7cfc9a')}}}
{const _p=playerUpd;playerUpd=function(dt){const T=L.T;if(T){if(P.car||P.room||!TRAINS.includes(T)){L.T=null;T.drv=0;T.coast=1}else if(M.act){L.wire=L.ej=0;leave(true)}else{try{trDrive(dt)}catch(e){oops('trDrive',e);leave(true)}return}}return _p.apply(this,arguments)}}
{const _d=die;die=function(){const r=_d.apply(this,arguments);if(!P.alive&&L.T){const T=L.T;L.T=null;L.wire=L.ej=0;T.drv=0;T.coast=1}return r}}
{const _z=zonesUpd;zonesUpd=function(){if(L.T){P.inZone=null;return}return _z.apply(this,arguments)}}
{const _s=startGame;startGame=function(){L.T=null;L.wire=L.ej=0;for(const T of TRAINS)T.hot31=0;L.near.length=0;const r=_s.apply(this,arguments);return r}}
{const _g=ggCam;ggCam=function(dt,base){const T=L.T;if(!T)return _g.apply(this,arguments);const f=clamp(Math.abs(T.sp)/TOP,0,1);return[P.x+P.vx*.55,P.y+P.vy*.4,base*(.92-f*.3)]}}
{const _d=drawPlayer;drawPlayer=function(p){if(L.T&&p&&p.x===P.x&&p.y===P.y)return;return _d.apply(this,arguments)}}
{const _a=attack;attack=function(){if(L.T)return;return _a.apply(this,arguments)}}
{const _c=cycleWeapon;cycleWeapon=function(){if(L.T)return;return _c.apply(this,arguments)}}

/* ---------- how they look ---------- */
/* each wagon is drawn once into a picture at three times the size, then only copied */
const SPR=new Map();function sprite(kind,part_,k){const key=kind+part_+k;let s=SPR.get(key);if(s)return s;const loco=part_==='loco',LN=loco?92:80,c=document.createElement('canvas');c.width=(LN+8)*3;c.height=34*3;const g=c.getContext('2d');g.scale(3,3);g.translate(LN/2+4,17);const h=12;
 const rr=(x,y,w,hh,r,col)=>{g.fillStyle=col;g.beginPath();g.roundRect(x,y,w,hh,r);g.fill()},grad=(a,b,m)=>{const q=g.createLinearGradient(0,-h,0,h);q.addColorStop(0,a);q.addColorStop(.35,b);q.addColorStop(1,m||a);return q};
 rr(-LN/2-3,-2,LN+6,4,1,'#1b1b1f');rr(-LN/2+4,-h-.6,14,24+1.2,2,'#17171a');rr(LN/2-18,-h-.6,14,24+1.2,2,'#17171a');
 if(loco){const C={freight:['#7d2418','#d14a2f','#f0c04a'],gorge:['#1d1d22','#3a3a42','#c9a23a'],tranz:['#8e1422','#e0283c','#f4f4f2'],coastal:['#0f5a52','#1f9c8c','#f4f4f2']}[kind];
  rr(-LN/2,-h,LN,24,6,grad(C[0],C[1],C[0]));g.fillStyle=C[2];g.fillRect(-LN/2+4,-h+3.2,LN-14,1.4);g.fillRect(-LN/2+4,h-4.6,LN-14,1.4);
  rr(-LN/2+8,-6.5,44,13,2.5,'rgba(0,0,0,.3)');for(let i=0;i<3;i++){const x=-LN/2+16+i*14;g.fillStyle='#22252b';g.beginPath();g.arc(x,0,5,0,TAU);g.fill();g.strokeStyle='#5b616b';g.lineWidth=.9;for(let a=0;a<4;a++){g.beginPath();g.moveTo(x+Math.cos(a*.785)*4.6,Math.sin(a*.785)*4.6);g.lineTo(x-Math.cos(a*.785)*4.6,-Math.sin(a*.785)*4.6);g.stroke()}}
  rr(10,-8.5,18,17,2,'rgba(255,255,255,.14)');g.fillStyle='#17202b';g.beginPath();g.moveTo(31,-9.5);g.lineTo(39,-7.5);g.quadraticCurveTo(42,0,39,7.5);g.lineTo(31,9.5);g.closePath();g.fill();g.fillStyle='rgba(170,215,250,.5)';g.beginPath();g.moveTo(32.5,-8);g.lineTo(37,-6.8);g.lineTo(38,-1);g.lineTo(33,-1);g.fill();
  g.fillStyle='#fff3c0';g.fillRect(LN/2-3.4,-8,2.6,4);g.fillRect(LN/2-3.4,4,2.6,4);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(-LN/2+5,-h+1,LN-14,1.2)}
 else if(kind==='freight'){const t=k%4;if(t===1){rr(-39,-h,78,24,2,grad('#33343a','#54565e','#2c2d32'));rr(-35,-9,70,18,1,'#17171b');for(let i=0;i<26;i++){const x=-32+(i*37%64),y=-7+(i*23%14);g.fillStyle=i%3?'#8a4a2c':'#a65f38';g.beginPath();g.arc(x,y,2.6+(i%3)*.8,0,TAU);g.fill()}}
  else if(t===2){rr(-39,-h,78,24,2,'#2b2c31');const cc=k%8<4?['#1f5f8f','#2f7fb8']:['#8a5a1c','#c2862f'];for(const x of[-37,1]){rr(x,-10.5,36,21,1,grad(cc[0],cc[1],cc[0]));g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=.8;for(let i=3;i<36;i+=3){g.beginPath();g.moveTo(x+i,-10);g.lineTo(x+i,10);g.stroke()}}}
  else if(t===3){rr(-39,-3,78,6,1,'#2b2c31');rr(-38,-11,76,22,10,grad('#6c727b','#dfe4e9','#59606a'));g.fillStyle='#4a5059';for(const x of[-14,14]){g.beginPath();g.arc(x,0,3.4,0,TAU);g.fill()}g.fillStyle='rgba(194,69,45,.85)';g.fillRect(-3,-11,6,22)}
  else{rr(-39,-h,78,24,2,grad('#5a2a20','#87402f','#4c221a'));g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1;for(let i=-34;i<38;i+=6){g.beginPath();g.moveTo(i,-11);g.lineTo(i,11);g.stroke()}g.strokeStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(-38,0);g.lineTo(38,0);g.stroke()}}
 else{const C={tranz:['#1d3f73','#2f62a8','#f1ead8'],coastal:['#0f5a52','#1f9c8c','#f1ead8'],gorge:['#6a1f1f','#9a3434','#e9c46a']}[kind];rr(-39,-h,78,24,4,grad(C[0],C[1],C[0]));rr(-36,-7.6,72,15.2,3,grad('#b9b3a4',C[2],'#a49e90'));g.fillStyle='rgba(0,0,0,.16)';for(let i=-30;i<34;i+=9)g.fillRect(i,-7.4,1.1,14.8);
  g.fillStyle=C[0];for(const x of[-24,0,24]){g.beginPath();g.roundRect(x-5,-2.4,10,4.8,2);g.fill()}g.fillStyle='rgba(255,255,255,.3)';g.fillRect(-35,-6.6,70,1.2);g.fillStyle='#e8c25a';g.fillRect(-38,-h+1.4,76,.9);g.fillRect(-38,h-2.3,76,.9)}
 SPR.set(key,c);return c}L.sprite=sprite;
drawTrain=function(T){prep(T);const ws=trainCars(T),lit=dark>.18;for(let i=ws.length-1;i>=0;i--){const w=ws[i];if(!w||!vis(w.x,w.y,100))continue;const z=typeof zIn==='function'?zIn(w.x,w.y):false;try{const LN=w.loco?92:80,s=sprite(T.kind,w.loco?'loco':'car',w.loco?0:(T.mis?1:i));ctx.save();ctx.translate(w.x,w.y);let a=w.a;if(T.wreck&&T.jig&&T.jig[i]){const k=Math.min(1,T.wt*1.8);a+=T.jig[i][0]*k;ctx.translate(-Math.sin(w.a)*T.jig[i][1]*k,Math.cos(w.a)*T.jig[i][1]*k)}
  ctx.save();ctx.translate(sunX*.05,sunY*.05);ctx.rotate(a);ctx.fillStyle='rgba(0,0,0,.3)';rrect(ctx,-LN/2,-12,LN,24,5);ctx.fill();ctx.restore();ctx.rotate(a);ctx.drawImage(s,-LN/2-4,-17,LN+8,34);
  if(T.wreck){ctx.fillStyle='rgba(20,16,14,.55)';rrect(ctx,-LN/2,-12,LN,24,5);ctx.fill()}
  else if(lit&&!w.loco&&T.kind!=='freight'){ctx.fillStyle='rgba(255,214,130,.85)';for(let x=-32;x<33;x+=9){ctx.fillRect(x,-11.6,5.5,1.8);ctx.fillRect(x,9.8,5.5,1.8)}}
  if(i===1&&T.kind==='tranz'&&!T.wreck)label('RED LINE',0,0,7,'#1d3f73');ctx.restore()}finally{if(typeof zOut==='function')zOut(z)}}};

/* ---------- on screen ---------- */
function bar(x,y,w,f,col){ctx.fillStyle='rgba(0,0,0,.6)';rrect(ctx,x-2,y-2,w+4,12,6);ctx.fill();ctx.fillStyle=col;if(f>.02){rrect(ctx,x,y,w*clamp(f,0,1),8,4);ctx.fill()}}
{const _h=hud;hud=function(){const T=L.T;if(T&&railUnder(T.R,T.d)&&state==='play'&&!mapOpen){ctx.fillStyle='rgba(4,4,8,.86)';ctx.fillRect(0,0,W,H);const k=(GT*Math.abs(T.sp)/90)%1;for(let i=0;i<5;i++){const f=((i+k)/5),r=f*f;ctx.strokeStyle=`rgba(255,190,110,${.5*(1-Math.abs(f-.6))})`;ctx.lineWidth=2+r*9;ctx.beginPath();ctx.ellipse(W/2,H/2,20+r*W*.62,16+r*H*.62,0,PI,TAU);ctx.stroke()}}
 _h.apply(this,arguments);if(state!=='play'||mapOpen||!P.alive||P.room||TALK.on||CUT.on||paused&&menu)return;try{ctx.textAlign='center';ctx.textBaseline='middle';
 const y0=TOUCH?(W<600?236:78):H-74;
 if(T&&!L.wire&&!(TOUCH&&big)){const w=Math.min(300,W*.62),x=W/2-w/2;let nx=null,nd=1e9;for(const S of STATIONS)if(S.R===T.R){const d=(S.d-T.d)*T.dir;if(d>60&&d<nd){nd=d;nx=S}}
  ctx.fillStyle='rgba(16,14,24,.82)';rrect(ctx,x-12,y0-22,w+24,66,12);ctx.fill();ctx.strokeStyle='#c8a24a';ctx.lineWidth=2;ctx.stroke();ctx.font='20px Anton, sans-serif';otext(Math.round(Math.abs(T.sp)*.42)+' km/h'+(T.sp<-2?' reverse':''),W/2,y0-4,'#fff',4);ctx.font='600 13px Barlow, sans-serif';otext(railUnder(T.R,T.d)?'In the tunnel':nx?'Next: '+nx.n+' · '+(typeof fmtDist==='function'?fmtDist(nd*.111,1):Math.round(nd)):'End of the line ahead',W/2,y0+15,'#ffe2a0',3);bar(x,y0+28,w,T.hp/T.max,T.hp>T.max*.5?'#7cfc9a':T.hp>T.max*.25?'#ffc93c':'#ff5a36')}
 else{let sh=null;for(const[q]of L.near)if(!q.mis&&!q.wreck&&GT-q.hitT<4&&q.mineT&&GT-q.mineT<4)sh=q;if(sh){ctx.font='600 14px Barlow, sans-serif';otext('Train '+Math.ceil(100*sh.hp/sh.max)+'%',W/2,TOUCH?84:80,'#fff',4);bar(W/2-90,TOUCH?94:90,180,sh.hp/sh.max,'#ff8a2b')}
  const t=target();if(t&&!busy()&&!botOn()){ctx.font='600 16px Barlow, sans-serif';otext(t.ok?(TOUCH?'CAR':'E')+': hijack the train':P.car?'Match its speed to climb across':'Too fast to climb on',W/2,H-(TOUCH?(H<500?84:150):74),t.ok?'#ffc93c':'#e8e2d6',4)}}}catch(e){oops('hud',e)}}}
console.log('train31: ready');
})();
