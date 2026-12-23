/* ================= blast31: bigger explosions, and things that break =================
   Every blast now has a fireball that boils up and turns to smoke, a shock wave, flying wreckage and a scorched patch, sized to what blew up.
   It knocks over street lights, burns trees down, sets off fuel drums and petrol stations, and in free roam it sets off nearby cars as well.
   Fuel drums stand beside petrol stations and workshops, sheds and shops: shoot one, or hit it with a car. During a mission a car only pushes them over
   and petrol stations can't blow up, so missions are as hard as before. Everything is put right again once you are well away. */
(function(){
'use strict';
if(typeof boom!=='function'||typeof explode!=='function'||typeof eggsDrawAir!=='function'){console.warn('blast31: hooks missing');return}
const L=window.BLAST31={err:{},n:0,drums:[],fuel:[],trees:new Set(),lit:new Set()};const oops=(k,e)=>{if(!L.err[k]){L.err[k]=1;console.warn('blast31 '+k,e)}};
/* things on a hill are drawn a little further out, like the ground they stand on */
const Z=(x,y,f)=>{const z=zIn(x,y);try{f()}finally{zOut(z)}};
const lite=()=>typeof GFX!=='undefined'&&GFX.lite;
/* ---------- pictures, made once ---------- */
const puff=(stops,lump)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');for(let i=0;i<(lump?9:1);i++){const a=i*2.4,r=lump&&i?26:0,x=64+Math.cos(a)*r,y=64+Math.sin(a)*r,R0=lump?(i?30:44):62,q=g.createRadialGradient(x,y,1,x,y,R0);stops.forEach((s,k)=>q.addColorStop(k/(stops.length-1),s));g.fillStyle=q;g.fillRect(0,0,128,128)}return c};
const HOT=puff(['rgba(255,255,235,1)','rgba(255,226,110,.95)','rgba(255,150,40,.75)','rgba(255,90,20,0)'],1),FLM=puff(['rgba(255,190,70,.95)','rgba(245,110,30,.85)','rgba(170,45,15,.5)','rgba(90,25,10,0)'],1),SMK=puff(['rgba(38,34,32,.85)','rgba(48,44,42,.6)','rgba(60,56,54,.3)','rgba(70,66,64,0)'],1),SCO=puff(['rgba(12,10,9,.85)','rgba(18,15,13,.7)','rgba(24,20,17,.3)','rgba(30,26,22,0)'],1);
/* ---------- the blast you see ---------- */
let balls=[],bits=[],marks=[],waves=[],due=[];L.clear=()=>{balls=[];bits=[];marks=[];waves=[];due=[]};
const ball=(x,y,r,life,wait,img,up)=>{if(balls.length>260)balls.shift();balls.push({x,y,r,life,t:-wait,img,up,a:R(0,TAU),w:R(-1.4,1.4),vx:R(-14,14),vy:R(-14,14)})};
function show(x,y,s,col){L.n++;const k=lite()?.5:1,r=34*s;waves.push({x,y,r:95*s,t:0});if(waves.length>14)waves.shift();
 ball(x,y,r*1.5,.28,0,HOT,0);const n=Math.round((5+4*s)*k);for(let i=0;i<n;i++){const a=R(0,TAU),d=R(.1,.95)*r;ball(x+Math.cos(a)*d,y+Math.sin(a)*d,r*R(.55,1),R(.45,.95)*(.8+s*.22),R(0,.16),i%3?FLM:HOT,R(4,16)*s)}
 for(let i=0;i<Math.round((4+3*s)*k);i++){const a=R(0,TAU),d=R(0,.8)*r;ball(x+Math.cos(a)*d,y+Math.sin(a)*d,r*R(.8,1.35),R(1.8,3.6)*(.8+s*.2),R(.15,.5),SMK,R(16,34)*s)}
 for(let i=0;i<Math.round((7+6*s)*k);i++){if(bits.length>150)bits.shift();const a=R(0,TAU),v=R(70,300)*(.7+s*.3);bits.push({x,y,z:4,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:R(120,330),a:R(0,TAU),w:R(-14,14),t:0,l:R(3,9)*(.8+s*.25),h:R(2,5),tyre:i%6===0,hot:i%3===0,c:i%2?'#26262a':col||pick(['#5b5f66','#3b3d42','#7a4a34'])})}
 for(let i=0;i<14*k;i++){const a=R(0,TAU),v=R(140,420);part(x,y,Math.cos(a)*v,Math.sin(a)*v,R(.25,.7),2,pick(['#fff3c4','#ffd27a','#ff9a3c']),'spark')}
 if(marks.length>70)marks.shift();if(!inWaterAt(x,y))marks.push({x,y,r:r*1.35,a:R(0,TAU),t:GT});shake=Math.max(shake,Math.min(24,(9+6*s)*vol(x,y)));if(s>1.4&&vol(x,y)>.05)setTimeout(()=>{if(state==='play'&&!paused)sfx('boom',vol(x,y)*.6)},170)}
let size=1,col=null;const _b=boom;boom=function(x,y){try{show(x,y,size,col)}catch(e){oops('show',e);return _b.apply(this,arguments)}};
/* ---------- what it does to the things around it ---------- */
/* r: how far it reaches. mine: did you cause it */
function wreck(x,y,r,mine){
 try{if(window.LAMPS29&&LAMPS29.knock)for(const o of LAMPS29.near(x-r,y-r,x+r,y+r)){const d=hyp(o.x-x,o.y-y);if(d>r)continue;let q=LAMPS29.live.get(o);if(!q)LAMPS29.live.set(o,q={o,st:0,t:0,fa:0,sl:0,rate:0,at:0});if(!q.st){const v=520*(1-d/r)+140,h=LAMPS29.hits;LAMPS29.knock(q,{x,y,l:1,a:0,vx:(o.x-x)/(d||1)*v,vy:(o.y-y)/(d||1)*v});if(!mine)LAMPS29.hits=h}}}catch(e){oops('lamps',e)}
 try{query(x,y,r*.8,o=>{if(o.k==='t'&&!o.mount&&!o.fount&&!o.gone&&!o.b31&&o.cr>0&&hyp(o.x-x,o.y-y)<r*.8){o.b31={t:GT,cr:o.cr,r:o.r,a:Math.atan2(o.y-y,o.x-x)};o.cr=0;o.r=0;L.trees.add(o)}});burn(x,y,r*.7)}catch(e){oops('trees',e)}
 for(const d of L.near)if(!d.gone&&hyp(d.x-x,d.y-y)<r+8)d.fuse=Math.min(d.fuse||9,.08+hyp(d.x-x,d.y-y)/r*.35),d.mine=d.mine||mine;
 if(!M.act)for(const f of L.fuel)if(!f.t&&x>f.x-r*.45&&x<f.x+f.w+r*.45&&y>f.y-r*.45&&y<f.y+f.h+r*.45)blowFuel(f,mine,.35)}
/* a blast that isn't a car: drums, petrol stations, bits of a plane */
L.at=function(x,y,s,o={}){size=s;col=o.col||null;try{boom(x,y)}finally{size=1;col=null}sfx('boom',vol(x,y)*Math.min(1,.55+s*.3));const r=o.r||90*s,dmg=o.dmg===undefined?80*s:o.dmg,mine=!!o.mine;
 for(const c of cars){if(c.wreck||c.immortal||c.sink!==undefined||(c.alt||0)>.2||c===o.not)continue;const d=Math.max(0,hyp(c.x-x,c.y-y)-c.w*.5);if(d>r)continue;const f=1-d/r;if(mine)c.lastHitByPlayer=GT;c.hp-=dmg*f*(c.armor||1)*(c===P.car?.55:1);const m=Math.max(1,(TY[c.t].m||1)),q=hyp(c.x-x,c.y-y)||1;c.vx+=(c.x-x)/q*330*f/m;c.vy+=(c.y-y)/q*330*f/m;if(c.hp<=0&&!c.dead){ignite(c);if(!M.act&&c!==P.car)c.burn=R(.3,1.3)}}
 for(const p of peds){const d=hyp(p.x-x,p.y-y);if(d<r&&p.st!=='down'&&!p.npc)hitPed(p,dmg*1.4*(1-d/r)+10,(p.x-x)*3,(p.y-y)*3,mine)}
 if(state==='play'&&P.alive&&!P.car&&!P.room&&!(window.TRAIN31&&TRAIN31.T)){const d=hyp(P.x-x,P.y-y);if(d<r)hurt(dmg*.62*(1-d/r),true)}
 if(window.TRAIN31&&TRAIN31.near)for(const[T,cs]of TRAIN31.near)if(!T.mis&&cs.some(w=>w&&hyp(w.x-x,w.y-y)<r+20))TRAIN31.harm(T,300*s,mine);
 try{gawk(x,y,560)}catch(e){}wreck(x,y,r*1.15,mine)};
/* cars and everything else with an engine */
const SZ=c=>{const T=TY[c.t];return T.plane?2.9:T.fly?1.5:T.bike?.7:clamp(.62+T.l/110,.85,1.7)};
{const _x=explode;explode=function(c){if(!c||c.immortal)return _x.apply(this,arguments);const s=SZ(c),mine=!!(c===P.car||c.mine||c.lastHitByPlayer&&GT-c.lastHitByPlayer<8),x=c.x,y=c.y;size=s;col=c.col;let r;try{r=_x.apply(this,arguments)}finally{size=1;col=null}
 try{wreck(x,y,115*s,mine);
  if(TY[c.t].plane){for(let i=0;i<6;i++){const k=(i/5-.5)*c.l,a=c.a;due.push({t:.18+i*.17,x:x+Math.cos(a)*k+R(-22,22),y:y+Math.sin(a)*k+R(-22,22),s:R(1.2,1.9),mine})}}
  else if(!M.act){/* free roam: it can set off the cars next to it */for(const o of cars){if(o===c||o.wreck||o.dead||o===P.car||o.keep&&!o.driver||o.immortal||o.mis||TY[o.t].boat)continue;const d=hyp(o.x-x,o.y-y),q=125*s;if(d<q){if(mine)o.lastHitByPlayer=GT;o.hp-=65*(1-d/q)*(o.armor||1);if(o.hp<=0){ignite(o);o.burn=R(.35,1.4)}}}}
 }catch(e){oops('explode',e)}return r}}
/* ---------- petrol stations ---------- */
for(const b of buildings)if(b.k==='b'&&b.deco==='fuel'){b.hp31=5;L.fuel.push(b)}
function blowFuel(f,mine,wait=0){if(f.t)return;f.t=GT+wait;f.b31=f.t;if(mine)crime(2.06/(DIFF.crime||1),{cop:true});const cx=f.x+f.w/2,cy=f.y+f.h/2;due.push({t:wait,x:cx,y:cy,s:3,mine,fuel:f});for(let i=0;i<5;i++)due.push({t:wait+.25+i*.23,x:f.x+R(0,1)*f.w,y:f.y+R(0,1)*f.h,s:R(1.3,2.1),mine})}
L.blowFuel=blowFuel;
/* ---------- fuel drums ---------- */
{const clear=(x,y)=>{const t=tAt(x,y);return(t&1)&&!(t&(2|8|128|4096|16384|32768))&&!hitWorld(x,y,9)&&!(window.RAIL31&&RAIL31.on&&RAIL31.on(x,y,40))},KEEP=ZONES.map(z=>[z.x-26,z.y-26,z.x+z.w+26,z.y+z.h+26]),giv=[];try{for(const m of MIS){const g=giverPt(m);if(g&&isFinite(g.x))giv.push(g)}}catch(e){oops('givers',e)}
 let sd=31;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};let list=null;
 const spot=(b,n)=>{let got=0;for(let k=0;k<14&&got<n;k++){const e=Math.floor(rn()*4),f=.15+rn()*.7,x=e<2?b.x+b.w*f:e===2?b.x-19:b.x+b.w+19,y=e===0?b.y-19:e===1?b.y+b.h+19:b.y+b.h*f;if(!clear(x,y)||KEEP.some(q=>x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])||giv.some(g=>hyp(g.x-x,g.y-y)<120)||list.some(o=>hyp(o.x-x,o.y-y)<17))continue;
   list.push({x,y,c:rn()<.72?'#c8321f':'#2f6f8f',gone:0});got++;if(rn()<.55&&n>1){const q=e<2?[x+18,y]:[x,y+18];if(clear(q[0],q[1])&&!KEEP.some(z=>q[0]>z[0]&&q[0]<z[2]&&q[1]>z[1]&&q[1]<z[3]))list.push({x:q[0],y:q[1],c:'#c8321f',gone:0})}}};
 /* a few buildings at a time during play, so starting is as quick as before; city blocks that are only built when you get near join in then */
 let at=0;list=L.drums;
 L.grow=ms=>{const t=performance.now();while(at<buildings.length&&performance.now()-t<ms){const b=buildings[at++];if(!b||b.k!=='b'||b.indoor||b.shell||b.std)continue;sd=(Math.abs(Math.round(b.x*7+b.y*13))%2147483000)+1;rn();rn();if(b.deco==='fuel'){if(!L.fuel.includes(b)){b.hp31=5;L.fuel.push(b)}spot(b,3)}else if(b.deco==='shed'){if(rn()<.6)spot(b,2)}else if(b.deco==='ac'&&!b.label&&b.w>60&&rn()<.2)spot(b,2)}return at>=buildings.length}}
L.near=[];let nt=0;
function setOff(d,mine){if(d.gone)return;d.gone=GT||.01;d.fuse=0;L.at(d.x,d.y,1.05,{mine,r:105,dmg:85,col:d.c});if(mine)crime(.5)}
{const _w=bulletUpd;bulletUpd=function(b,dt){const r=_w.apply(this,arguments);try{for(const d of L.near)if(!d.gone&&!d.fuse&&Math.abs(d.x-b.x)<60&&Math.abs(d.y-b.y)<60&&distSeg(d.x,d.y,b.px,b.py,b.x,b.y)<11){b.life=0;d.fuse=.02;d.mine=b.owner==='p';break}
 if(b.owner==='p'&&b.life<=0&&!M.act)for(const f of L.fuel)if(!f.t&&b.x>f.x-14&&b.x<f.x+f.w+14&&b.y>f.y-14&&b.y<f.y+f.h+14){f.hp31-=Math.max(.5,(b.dmg||10)/14);if(f.hp31<=0)blowFuel(f,true);else if(f.hp31<3)part(b.x,b.y,0,0,.7,8,'#ff8a2b','fire');break}}catch(e){oops('bullet',e)}return r}}
/* ---------- every frame ---------- */
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);if(state!=='play'||paused||CUT.on||TALK.on)return r;try{tick(dt)}catch(e){oops('tick',e)}return r}}
function tick(dt){L.grow(1.2);
 for(const b of balls){b.t+=dt;if(b.t>0){b.x+=b.vx*dt;b.y+=b.vy*dt-b.up*dt;b.a+=b.w*dt}}balls=balls.filter(b=>b.t<b.life);for(const w of waves)w.t+=dt*2.6;waves=waves.filter(w=>w.t<1);
 for(const b of bits){b.t+=dt;if(b.z>0||b.vz>0){b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.vz-=620*dt;b.a+=b.w*dt;if(b.hot&&b.t<1.1&&Math.random()<dt*20)part(b.x,b.y-b.z*.5,0,0,.4,4,'#ff8a2b','fire');if(b.z<=0){b.z=0;b.vx*=.4;b.vy*=.4;b.w*=.4;b.vz=b.vz<-120?-b.vz*.32:0}}}
 bits=bits.filter(b=>b.t<16);marks=marks.filter(m=>GT-m.t<150);
 for(const d of due)d.t-=dt;const go=due.filter(d=>d.t<=0);if(go.length){due=due.filter(d=>d.t>0);for(const d of go){L.at(d.x,d.y,d.s,{mine:d.mine,not:d.not});if(d.fuel&&d.mine)bigMsg('PETROL STATION','Gone','#ff8a2b',2)}}
 if((nt-=dt)<=0){nt=.3;L.near=L.drums.filter(d=>{const q=hyp(d.x-P.x,d.y-P.y);if(d.gone&&q>1700&&GT-d.gone>45){d.gone=0;d.fuse=0;d.mine=0;d.dx=0}return q<1000});
  for(const t of L.trees)if(GT-t.b31.t>60&&hyp(t.x-P.x,t.y-P.y)>1700){heal(t);L.trees.delete(t)}{const o=burns.length;burns=burns.filter(q=>{const keep=GT-q.t<90||hyp(q.x-P.x,q.y-P.y)<2000;if(!keep)CANOPY.drop(q.x,q.y,q.r+40);return keep})}for(const f of L.fuel)if(f.t&&GT-f.t>90&&hyp(f.x-P.x,f.y-P.y)>1800){f.t=0;f.b31=0;f.hp31=5}}
 for(const d of L.near){if(d.gone)continue;if(d.fuse){d.fuse-=dt;if(d.fuse<=0)setOff(d,d.mine);continue}
  for(const c of cars){if(c.air>0||(c.alt||0)>.1||c.sink!==undefined||Math.abs(c.x-d.x)>90||Math.abs(c.y-d.y)>90||!inCar(c,d.x,d.y,8))continue;const v=hyp(c.vx,c.vy);if(v<8)break;
   if(v>150&&!M.act){d.fuse=.05;d.mine=c===P.car;break}/* a nudge just shoves it along */const q=v||1,nx=d.x+c.vx/q*14,ny=d.y+c.vy/q*14;d.home=d.home||[d.x,d.y];if(!hitWorld(nx,ny,8)&&onGround(nx,ny)){d.x=nx;d.y=ny}else if(!M.act&&v>70)d.fuse=.05,d.mine=c===P.car;else{d.gone=GT}break}}
 for(const t of L.trees){const a=GT-t.b31.t;if(a<11&&vis(t.x,t.y,80)&&Math.random()<dt*(a<7?16:6))part(t.x+R(-9,9),t.y+R(-9,9),R(-10,10),R(-34,-10),R(.35,.7),R(5,9),pick(['#ffd23f','#ff8a2b','#ff4d2b']),Math.random()<.25?'smoke':'fire')}
 for(const q of burns){const a=GT-q.t;if(a<10&&vis(q.x,q.y,q.r))for(const t of q.st)if(Math.random()<dt*(a<6?9:3))part(t.x+R(-9,9),t.y+R(-9,9),R(-10,10),R(-34,-10),R(.35,.7),R(5,9),pick(['#ffd23f','#ff8a2b','#ff4d2b']),Math.random()<.3?'smoke':'fire')}
 for(const f of L.fuel)if(f.t&&GT-f.t<70&&vis(f.x+f.w/2,f.y+f.h/2,f.w)){const a=GT-f.t;if(a>0&&Math.random()<dt*(a<45?26:9))part(f.x+R(0,1)*f.w,f.y+R(0,1)*f.h,R(-14,14),R(-46,-14),R(.4,.9),R(8,17),pick(['#ffd23f','#ff8a2b','#ff4d2b']),'fire');if(Math.random()<dt*7)ball(f.x+R(.2,.8)*f.w,f.y+R(.2,.8)*f.h,R(26,46),R(2,3.4),0,SMK,R(26,46))}}
const heal=t=>{t.cr=t.b31.cr;t.r=t.b31.r;t.b31=null};
{const _s=startGame;startGame=function(){L.clear();if(burns.length){burns=[];CANOPY.reset()}for(const t of L.trees)heal(t);L.trees.clear();for(const d of L.drums){d.gone=0;d.fuse=0;if(d.home){[d.x,d.y]=d.home;d.home=null}}for(const f of L.fuel){f.t=0;f.b31=0;f.hp31=5}L.near=[];return _s.apply(this,arguments)}}
/* ---------- how it looks ---------- */
/* on the ground, under the cars */
if(window.LAMPS29){const _g=LAMPS29.ground;LAMPS29.ground=function(){try{if(!P.room)ground()}catch(e){oops('ground',e)}return _g.apply(this,arguments)}}
function ground(){for(const m of marks){if(!vis(m.x,m.y,m.r))continue;const a=clamp((150-(GT-m.t))/25,0,1),z=zIn(m.x,m.y);ctx.save();ctx.globalAlpha=.8*a;ctx.translate(m.x,m.y);ctx.rotate(m.a);ctx.drawImage(SCO,-m.r,-m.r,m.r*2,m.r*2);ctx.restore();zOut(z)}
 for(const q of burns)if(vis(q.x,q.y,q.r+30))for(const t of q.st)stump(t,q.t)
 for(const b of bits)if(b.z<=0&&vis(b.x,b.y,12))Z(b.x,b.y,()=>bit(b));
 for(const d of L.near)if(!d.gone&&vis(d.x,d.y,14))Z(d.x,d.y,()=>drum(d))}
function bit(b){const f=b.t>13?1-(b.t-13)/3:1;ctx.save();ctx.globalAlpha=Math.max(0,f);if(b.z>0){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(b.x+b.z*.2,b.y+b.z*.25,b.l*.6,b.h*.6,0,0,TAU);ctx.fill()}ctx.translate(b.x,b.y-b.z*.35);ctx.rotate(b.a);const k=1+b.z*.004;ctx.scale(k,k);if(b.tyre){ctx.fillStyle='#141416';ctx.beginPath();ctx.arc(0,0,4.6,0,TAU);ctx.fill();ctx.fillStyle='#777b82';ctx.beginPath();ctx.arc(0,0,2,0,TAU);ctx.fill()}else{ctx.fillStyle=b.c;ctx.beginPath();ctx.moveTo(-b.l,-b.h*.6);ctx.lineTo(b.l*.7,-b.h);ctx.lineTo(b.l,b.h*.4);ctx.lineTo(-b.l*.5,b.h);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=.7;ctx.stroke()}ctx.restore()}
function drum(d){ctx.fillStyle='rgba(0,0,0,.3)';circ(d.x+3,d.y+4,8.4);ctx.fillStyle='#16161a';circ(d.x,d.y,8.4);ctx.fillStyle=d.c;circ(d.x,d.y,7.4);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(d.x,d.y,5.4,0,TAU);ctx.stroke();ctx.fillStyle='#f3c63a';ctx.beginPath();ctx.moveTo(d.x,d.y-4.2);ctx.lineTo(d.x+3.9,d.y+2.7);ctx.lineTo(d.x-3.9,d.y+2.7);ctx.closePath();ctx.fill();ctx.fillStyle='#16161a';ctx.fillRect(d.x-.6,d.y-2,1.2,2.6);ctx.fillRect(d.x-.6,d.y+1.2,1.2,1);ctx.fillStyle='rgba(255,255,255,.4)';circ(d.x-3.6,d.y-4.4,1.2)}
/* a burnt tree: a black trunk lying away from the blast, and its stump */
function stump(t,t0){const a=GT-t0,k=clamp(a/.7,0,1),l=t.cr*1.5*k,c=Math.cos(t.a),q0=Math.sin(t.a);Z(t.x,t.y,()=>{ctx.save();ctx.lineCap='round';ctx.strokeStyle='#1d1714';ctx.lineWidth=4.6;ctx.beginPath();ctx.moveTo(t.x,t.y);ctx.lineTo(t.x+c*l,t.y+q0*l);ctx.stroke();ctx.lineWidth=2;ctx.beginPath();for(const q of[.45,.65,.85]){const x=t.x+c*l*q,y=t.y+q0*l*q,u=t.x+c*l*(q+.2),v=t.y+q0*l*(q+.2);ctx.moveTo(x,y);ctx.lineTo(u-q0*6,v+c*6);ctx.moveTo(x,y);ctx.lineTo(u+q0*6,v-c*6)}ctx.stroke();ctx.fillStyle='#0f0c0b';circ(t.x,t.y,4.6);ctx.fillStyle=a<11?'#ff8a2b':'#3a302a';circ(t.x,t.y,2);ctx.restore()})}
{const _t=drawTree;drawTree=function(t){if(!t.b31)return _t.apply(this,arguments);stump({x:t.x,y:t.y,cr:t.b31.cr,a:t.b31.a},t.b31.t)}}
/* thick forest is one painted carpet of crowns: a blast burns a hole in it */
let burns=[];L.burns=()=>burns;
function burn(x,y,r){if(!window.CANOPY||!CANOPY.drop)return;const wood=(a,b)=>typeof bioF==='function'?bioF(a,b)>.35:!!(tAt(a,b)&16);let n=0;for(let k=0;k<12;k++)if(wood(x+Math.cos(k*.52)*r*.6,y+Math.sin(k*.52)*r*.6))n++;if(n<4||burns.some(q=>hyp(q.x-x,q.y-y)<r*.35&&q.r>=r))return;
 const st=[];for(let k=0;k<Math.min(26,r*r/420);k++){const a=k*2.4,d=Math.sqrt((k+.5)/Math.min(26,r*r/420))*r*.95,X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d;if(onGround(X,Y)&&!(tAt(X,Y)&(2|64|128))&&!solidB(X,Y)&&wood(X,Y)&&!CANOPY.block(X,Y,6))st.push({x:X,y:Y,cr:R(11,17),a:a+R(-.5,.5)})}
 if(burns.length>24){const o=burns.shift();CANOPY.drop(o.x,o.y,o.r+40)}burns.push({x,y,r,t:GT,st});marks.push({x,y,r:r*1.2,a:R(0,TAU),t:GT});CANOPY.drop(x,y,r+40)}
if(window.CANOPY){const _b=CANOPY.block;CANOPY.block=function(x,y,r){for(const q of burns)if(Math.abs(x-q.x)<q.r&&Math.abs(y-q.y)<q.r&&hyp(x-q.x,y-q.y)<q.r)return true;return _b?_b(x,y,r):false}}
/* a burnt out petrol station */
{const _d=drawB;drawB=function(b){const r=_d.apply(this,arguments);if(b.b31&&GT>b.b31)try{const k=1+b.hf+(typeof gz==='function'?gz(b.x+b.w/2,b.y+b.h/2):0),x=cam.x+(b.x-cam.x)*k,y=cam.y+(b.y-cam.y)*k,w=b.w*k,h=b.h*k;ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.fillStyle='rgba(16,12,10,.72)';ctx.fillRect(x,y,w,h);ctx.fillStyle='#0a0807';for(const[u,v,q]of[[.3,.4,.24],[.68,.55,.3],[.5,.2,.16],[.85,.2,.12]]){ctx.beginPath();for(let i=0;i<9;i++){const a=i/9*TAU,z=Math.min(w,h)*q*(i%2?1:.68);ctx.lineTo(x+w*u+Math.cos(a)*z,y+h*v+Math.sin(a)*z)}ctx.closePath();ctx.fill()}ctx.restore()}catch(e){oops('roof',e)}return r}}
/* in the air, over the roofs */
{const _a=eggsDrawAir;eggsDrawAir=function(){const r=_a.apply(this,arguments);if(!P.room)try{air()}catch(e){oops('air',e)}return r}}
function air(){for(const w of waves){if(!vis(w.x,w.y,w.r*1.6))continue;const q=1-w.t,rr=w.r*(.25+1.35*Math.sqrt(w.t)),z=zIn(w.x,w.y);ctx.strokeStyle=`rgba(255,240,210,${.75*q})`;ctx.lineWidth=1+9*q;ctx.beginPath();ctx.arc(w.x,w.y,rr,0,TAU);ctx.stroke();zOut(z)}
 for(const b of bits)if(b.z>0&&vis(b.x,b.y,60))Z(b.x,b.y,()=>bit(b));
 const draw=(b,smoke)=>{if(b.t<=0||!vis(b.x,b.y,b.r*2.4))return;const f=b.t/b.life,rr=b.r*(smoke?.7+f*1.25:.45+.75*Math.sqrt(f)),a=smoke?Math.min(1,f*5)*(1-f)*.85:Math.min(1,(1-f)*2.2);if(a<=.01)return;const z=zIn(b.x,b.y);ctx.save();ctx.globalAlpha=a;ctx.translate(b.x,b.y);ctx.rotate(b.a);ctx.drawImage(b.img,-rr,-rr,rr*2,rr*2);ctx.restore();zOut(z)};
 for(const b of balls)if(b.img===SMK)draw(b,1);for(const b of balls)if(b.img===FLM)draw(b);for(const b of balls)if(b.img===HOT)draw(b)}
/* and it lights up the night */
if(typeof window.glow29==='function'){const _g=window.glow29;window.glow29=function(){_g.apply(this,arguments);try{const a=ctx.globalAlpha;for(const b of balls){if(b.img===SMK||b.t<=0||!vis(b.x,b.y,200))continue;ctx.globalAlpha=.34*(1-b.t/b.life);const q=b.r*3.4,k=1+gz(b.x,b.y);ctx.drawImage(GW_FIRE,cam.x+(b.x-cam.x)*k-q,cam.y+(b.y-cam.y)*k-q,q*2,q*2)}for(const f of L.fuel)if(f.t&&GT>f.t&&GT-f.t<60&&vis(f.x+f.w/2,f.y+f.h/2,300)){ctx.globalAlpha=.5+.12*Math.sin(GT*13);ctx.drawImage(GW_FIRE,f.x+f.w/2-230,f.y+f.h/2-230,460,460)}ctx.globalAlpha=a}catch(e){oops('glow',e)}}}
L.count=()=>({balls:balls.length,bits:bits.length,marks:marks.length,due:due.length,drums:L.drums.length,fuel:L.fuel.length});
console.log('blast31: '+L.fuel.length+' petrol stations');
})();
