/* ================= plane31: airliners you can hijack =================
   The plane on each airport's runway is a real one now. Get in with E, hot-wire it, and fly it: it needs speed to leave the ground, can't stop
   in the air, and needs a clear straight to land on. Press E twice in the air to bail out: you get a parachute, the plane gets nobody.
   A plane that comes down with no pilot, or runs into something fast, blows up. */
(function(){
'use strict';
if(typeof heliPhys!=='function'||typeof AIRPORTS==='undefined'||!window.WIRE31){console.warn('plane31: hooks missing');return}
const L=window.PLANE31={err:{},list:[],ch:null};const oops=(k,e)=>{if(!L.err[k]){L.err[k]=1;console.warn('plane31 '+k,e)}};
TY.airliner={n:'Airliner',w:26,l:150,max:780,acc:175,grip:3,m:14,hp:700,fly:1,plane:1,c:['#f4f4f4']};
const isP=c=>!!(c&&TY[c.t].plane),UP=330;
/* the painted ones face down the runway with room to take off */
for(const o of decor.filter(d=>d.t==='plane')){const A=AIRPORTS.slice().sort((a,b)=>hyp(a.x-o.x,a.y-o.y)-hyp(b.x-o.x,b.y-o.y))[0];if(!A)continue;for(const l of DGRID.values()){const i=l.indexOf(o);if(i>=0)l.splice(i,1)}decor.splice(decor.indexOf(o),1);const d={t:'plane',x:A.x+450,y:A.y,a:PI};addD(d);L.list.push({d,A,c:null,off:0})}
/* no forest growing over the runways */
if(window.CANOPY){const _b=CANOPY.block;CANOPY.block=function(x,y,r){for(const A of AIRPORTS)if(Math.abs(x-A.x)<590&&Math.abs(y-A.y)<92)return true;return _b?_b(x,y,r):false};CANOPY.reset()}
/* near you the painted plane is swapped for a real one */
let nt=0;function spots(){for(const s of L.list){const d=hyp(s.d.x-P.x,s.d.y-P.y);if(s.c&&(!cars.includes(s.c)||s.c.rm))s.c=null;const c=s.c,home=c&&hyp(c.x-s.d.x,c.y-s.d.y)<12;
  if(c&&c!==P.car&&d>2600&&hyp(c.x-P.x,c.y-P.y)>2600){c.rm=true;c.keep=false;if(!home)s.off=GT;s.c=null}
  if(c&&!home)s.away=1;
  if(!s.c&&d<1500&&(!s.off||GT-s.off>120)&&!M.act){const q=mkCar('airliner',s.d.x,s.d.y,s.d.a,null);q.alt=0;q.keep=true;s.c=q;s.off=0;s.away=0}
  s.d.hid=!!s.c||!!s.off&&GT-s.off<120}
 /* one left lying about somewhere */
 for(const c of cars)if(isP(c)&&c!==P.car&&!L.list.some(s=>s.c===c)&&hyp(c.x-P.x,c.y-P.y)>2600&&!(c.alt>0)){c.rm=true;c.keep=false}}
{const _g=ggPlane;ggPlane=function(x,y,a,sc){if(sc===undefined)for(const s of L.list)if(s.d.hid&&s.d.x===x&&s.d.y===y)return;return _g.apply(this,arguments)}}
{const _s=startGame;startGame=function(){L.ch=null;for(const s of L.list){s.c=null;s.off=0;s.d.hid=false}return _s.apply(this,arguments)}}
/* ---------- getting in and out ---------- */
const nearest=()=>{let b=null,bd=1e9;for(const c of cars){if(c.wreck||c.sink!==undefined||c.air>0||(c.alt||0)>.05||c.landing)continue;const d=hyp(c.x-P.x,c.y-P.y);if(d<c.l/2+(TY[c.t].boat?34:24)&&d<bd){bd=d;b=c}}return b};
const out=c=>{for(const s of[1,-1])for(const r of[34,48,70]){const x=c.x-Math.sin(c.a)*s*r,y=c.y+Math.cos(c.a)*s*r;if(onGround(x,y)&&!hitWorld(x,y,8)){P.x=x;P.y=y;c.driver=null;c.thr=c.steer=0;P.car=null;return}}const q=nearestLand(c.x,c.y+40,400)||c;P.x=q.x;P.y=q.y;c.driver=null;c.thr=c.steer=0;P.car=null};
function board(c){if(M.act){toast('Not during a mission','#ffd166');return}if(c.dead){toast("It's on fire!",'#ff5a36');return}if(GT-(c.lock31||-9)<4){toast('The door is jammed for a moment','#ffd166');return}
 c.driver='player';c.mine=true;P.car=c;c.thr=c.steer=0;P.vx=P.vy=0;sfx('door');if(c.hot31)return;
 WIRE31.open({name:'plane',hits:2,ok:()=>P.car===c&&!c.dead,win(){c.hot31=1;P.st.planes=(P.st.planes|0)+1;P.st.stolen=(P.st.stolen|0)+1;bigMsg('PLANE HIJACKED',(TOUCH?'Hold GAS to speed up, arrows to steer':'W to speed up, A and D to steer')+' · it takes off by itself once it is fast enough','#ffc93c',5);crime(3.06/(DIFF.crime||1),{cop:true})},
  lose(){out(c);c.lock31=GT;bigMsg('ALARM!','Airport security heard that','#ff5a36',2.5);crime(1.56/(DIFF.crime||1),{cop:true})},cancel(){out(c)}})}
/* is the ground clear where it would come down and roll */
/* the wings need room too once it is low */
const rwy=(x,y)=>AIRPORTS.some(A=>Math.abs(x-A.x)<575&&Math.abs(y-A.y)<62),wild=(x,y,t)=>!(t&(2|64|128))&&!rwy(x,y)&&(typeof bioF==='function'&&bioF(x,y)>.5||hitWorld(x,y,4));
function strip(c,from,to){const ca=Math.cos(c.a),sa=Math.sin(c.a);for(let d=from;d<=to;d+=36)for(const s of[-60,-22,0,22,60]){const x=c.x+ca*d-sa*s,y=c.y+sa*d+ca*s,t=tAt(x,y);if(solidB(x,y)||Math.abs(s)<30&&(!(t&1)||t&8||isVoid(x,y))||!s&&wild(x,y,t))return false}return true}
L.strip=strip;
/* how far ahead the wheels touch: it slows to 330, then comes down while slowing to 250 */
function reach(c){let v=Math.max(250,hyp(c.vx,c.vy)),a=c.alt||0,d=0;while(a>0&&d<4000){v=Math.max(250,v-220*.05);if(v<330)a-=.36*.05;d+=v*.05}return d}L.reach=reach;
const clearAhead=c=>{const f=reach(c);return strip(c,Math.max(80,f-190),f+320)};L.clearAhead=clearAhead;
function bail(c){const a=c.a+PI;let q=nearestLand(c.x+Math.cos(a)*60,c.y+Math.sin(a)*60,1400)||{x:c.x,y:c.y};c.driver=null;c.thr=1;c.steer=c.dead?0:R(-.12,.12);c.landing=false;c.lastHitByPlayer=GT;c.mine=true;c.free31=1;P.car=null;P.swim=0;L.ch={t:0,d:3.4,x0:c.x,y0:c.y,x1:q.x,y1:q.y};P.x=c.x;P.y=c.y;P.vx=P.vy=0;sfx('door');toast('You jumped. Hold on','#7cfc9a')}
L.bail=bail;
{const _e=enterExit;enterExit=function(){if(state==='play'&&P.alive){if(L.ch)return;const c=P.car;
  if(isP(c)){if(WIRE31.on){WIRE31.cancel();return}if((c.alt||0)>.02){
    if(c.dead){bail(c);return}if(c.landing&&c.alt>.3){c.landing=false;c.lift=1;toast('Climbing again','#ffd166');return}if(c.landing)return;
    if(GT-(c.ask31||-9)<2.2){bail(c);return}if(clearAhead(c)){c.landing=true;c.lift=0;c.bank=0;toast('Coming in to land','#7cfc9a')}else{c.ask31=GT;toast('Trees, water or buildings ahead. '+(TOUCH?'CAR':'E')+' again to bail out','#ffd166')}return}
   if(Math.abs(c.spd)>40){toast('Stop first: '+(TOUCH?'hold BRAKE':'hold S'),'#ffd166');return}out(c);sfx('door');return}
  if(!c&&!P.room){const b=nearest();if(isP(b)){board(b);return}}}return _e.apply(this,arguments)}}
/* ---------- flying ---------- */
const hitsAt=(c,x,y)=>{const ca=Math.cos(c.a),sa=Math.sin(c.a);for(const[f,s]of[[72,0],[20,14],[20,-14],[-60,0],[-14,56],[-14,-56]])if(solidB(x+ca*f-sa*s,y+sa*f+ca*s))return true;return false};
function crash(c,why){if(c.wreck)return;L.last=why;c.lastHitByPlayer=c.mine?GT:c.lastHitByPlayer;c.alt=0;c.dead=true;explode(c);c.vx=c.vy=0;c.spd=0}
{const _h=heliPhys;heliPhys=function(c,dt){if(!isP(c))return _h.apply(this,arguments);try{fly(c,dt)}catch(e){oops('fly',e)}}}
function fly(c,dt){if(c.alt===undefined)c.alt=0;if(c.wreck){c.vx=c.vy=c.spd=0;return}const T=TY[c.t],me=c.driver==='player'&&!c.dead,run=me&&c.hot31&&!WIRE31.on,ca=Math.cos(c.a),sa=Math.sin(c.a);let v=c.vx*ca+c.vy*sa;const air=c.alt>0||c.lift,thr=run?c.thr||0:0;let st=run?c.steer||0:c.free31?c.steer:0;c.ph=(c.ph||0)+dt*6;
 if(air){if(c.dead||!me){/* nobody flying it: engines howl, nose down */v+=(430-v)*Math.min(1,dt*.6);c.lift=0;if(!c.dead)c.alt=Math.max(0,c.alt-dt*.17);else if(c.alt>.02)c.alt+=dt*.43;/* on fire: it takes about six seconds to come down */if(Math.random()<dt*12)part(c.x-ca*60,c.y-sa*60,R(-12,12),R(-12,12),R(1,2),R(9,16),'#3b3b3b','smoke');if(c.alt<=0&&!c.dead){crash(c,'pilotless');return}}
  else if(c.landing){v+=clamp(250-v,-220*dt,60*dt);if(v<330)c.alt=Math.max(0,c.alt-dt*.36);if(c.alt<=0){c.landing=false;c.lift=0;const t=tAt(c.x,c.y);if(!(t&1)||t&8){crash(c,'water');return}shake=Math.max(shake,6);sfx('skid',.7);for(let i=0;i<12;i++)part(c.x+R(-30,30),c.y+R(-14,14),R(-30,30),R(-30,30),R(.5,1),R(6,12),'#d8d4cc','dust');toast('Down in one piece. '+(TOUCH?'Hold BRAKE':'Hold S')+' to stop','#7cfc9a')}}
  else{const want=thr>.1?T.max:thr<-.1?270:Math.max(400,v-60*dt);v+=clamp(want-v,-150*dt,T.acc*dt);c.alt=Math.min(1,c.alt+dt*.42);if(c.alt>=1)c.lift=0}
  c.bank=(c.bank||0)+(st-(c.bank||0))*Math.min(1,dt*3);
  /* turn back at the edge of the map */if(me){const ax=c.x+ca*650,ay=c.y+sa*650;if(ax<300||ay<300||ax>WW-300||ay>WH-300||isVoid(ax,ay)){const w=ad(c.a,Math.atan2(WH/2-c.y,WW/2-c.x));c.bank=w>0?1.6:-1.6}}
  c.a+=c.bank*1.05*dt*(c.landing?.22:1)}
 else{c.bank=0;if(thr>.05){if(v<0)v+=300*dt;v+=T.acc*thr*dt}else if(thr<-.05||c.hand&&run){v=v>0?Math.max(0,v-300*dt):Math.max(thr<-.05?-46:0,v-60*dt)}else v-=Math.sign(v)*Math.min(Math.abs(v),(run?46:120)*dt);
  c.a+=st*1.15*clamp(v/110,-1,1)*(1-.45*Math.min(1,Math.abs(v)/T.max))*dt;if(run&&v>UP&&thr>-.05){c.lift=1;c.alt=.001;if(!c.told){c.told=1;toast('Up you go. '+(TOUCH?'CAR':'E')+' to land on a clear straight','#7cfc9a')}}}
 v=clamp(v,-46,T.max);const nx=c.x+Math.cos(c.a)*v*dt,ny=c.y+Math.sin(c.a)*v*dt;
 if(isVoid(nx,ny)||nx<80||ny<80||nx>WW-80||ny>WH-80){if(!me&&air){crash(c);return}if(c.alt<.05)v=0;else c.a+=dt*2.4;c.vx=c.vy=0}
 else if(c.alt<.22&&Math.abs(v)>1&&hitsAt(c,nx,ny)){if(Math.abs(v)>170){if(P.car===c)c.hp=0;crash(c,'building');return}v=0}
 else if(c.alt<=0&&(!(tAt(nx,ny)&1)||tAt(nx,ny)&8)&&Math.abs(v)>1){if(Math.abs(v)>170){crash(c,'edge');return}v=0}
 else{c.x=nx;c.y=ny}
 c.vx=Math.cos(c.a)*v;c.vy=Math.sin(c.a)*v;c.spd=v;c.slip=0;c.air=0;
 if(c.alt<.12&&Math.abs(v)>90)for(const o of cars){if(o===c||o.wreck||TY[o.t].boat||(o.alt||0)>.2||o.air>0||GT-(o.pl31||-9)<.7||!inCar(c,o.x,o.y,o.w*.6))continue;o.pl31=GT;if(me)o.lastHitByPlayer=GT;o.hp-=Math.abs(v)*.5;o.vx+=c.vx*.7+R(-90,90);o.vy+=c.vy*.7+R(-90,90);c.hp-=22;sfx('crash',vol(o.x,o.y));if(o.hp<=0&&!o.dead)ignite(o);if(c.hp<=0&&!c.dead)ignite(c)}
 if(c===P.car){P.x=c.x;P.y=c.y}}
/* ordinary car bumps don't shove an airliner about */
{const _c=carCar;carCar=function(a,b){if(isP(a)||isP(b)){const p=isP(a)?a:b,o=p===a?b:a;if((p.alt||0)>.12||isP(o)||Math.abs(p.spd||0)>90)return;const m=p.m31||(p.m31=1),x=p.x,y=p.y,an=p.a,vx=p.vx,vy=p.vy,r=_c.apply(this,arguments);p.x=x;p.y=y;p.a=an;p.vx=vx;p.vy=vy;return r}return _c.apply(this,arguments)}}
/* ---------- the parachute ---------- */
{const _p=playerUpd;playerUpd=function(dt){const h=L.ch;if(!h)return _p.apply(this,arguments);if(P.car){L.ch=null;return _p.apply(this,arguments)}h.t+=dt;const f=clamp(h.t/h.d,0,1),e=f*f*(3-2*f);P.x=h.x0+(h.x1-h.x0)*e;P.y=h.y0+(h.y1-h.y0)*e;P.vx=(h.x1-h.x0)/h.d;P.vy=(h.y1-h.y0)/h.d;P.swim=0;P.hurt=Math.max(0,P.hurt-dt);if(f>=1){L.ch=null;P.vx=P.vy=0;sfx('punch',.4);for(let i=0;i<6;i++)part(P.x+R(-8,8),P.y+R(-8,8),R(-30,30),R(-30,30),.6,7,'#d8cfb8','dust')}}}
{const _h=hurt;hurt=function(){if(L.ch)return;return _h.apply(this,arguments)}}
{const _d=drawPlayer;drawPlayer=function(p){if(L.ch&&p&&p.x===P.x&&p.y===P.y)return;return _d.apply(this,arguments)}}
function chute(){const h=L.ch,f=clamp(h.t/h.d,0,1),k=2.1-1.1*f,z=(1-f)*70;ctx.fillStyle=`rgba(0,0,0,${.12+.16*f})`;circ(P.x+z*.5,P.y+z*.8+4,24-8*(1-f));ctx.save();ctx.translate(P.x,P.y-z*.2);ctx.scale(k,k);ctx.rotate(Math.sin(GT*1.6)*.12);const q=Math.min(1,h.t*2.4)*24;for(let i=0;i<10;i++){ctx.fillStyle=i%2?'#f4f1e6':'#e4572e';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,q*(1+.05*Math.sin(GT*5+i)),i*TAU/10,(i+1)*TAU/10);ctx.closePath();ctx.fill()}ctx.fillStyle='#2b2b30';circ(0,0,2.6);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,q,0,TAU);ctx.stroke();ctx.restore()}
{const _a=eggsDrawAir;eggsDrawAir=function(){const r=_a.apply(this,arguments);if(L.ch&&!P.room)try{chute()}catch(e){oops('chute',e)}return r}}
/* ---------- how it looks ---------- */
let WR=null;function wreckPic(){if(WR)return WR;const s=ggPlaneSprite(),c=document.createElement('canvas');c.width=s.cv.width;c.height=s.cv.height;const g=c.getContext('2d');g.drawImage(s.cv,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(20,16,14,.86)';g.fillRect(0,0,c.width,c.height);let q=7;const r=()=>(q=q*16807%2147483647)/2147483647;g.globalCompositeOperation='destination-out';for(let i=0;i<34;i++){const x=r()*c.width,y=r()*c.height,z=6+r()*24;g.beginPath();for(let k=0;k<7;k++){const a=k/7*TAU,p=z*(.5+r()*.7);g.lineTo(x+Math.cos(a)*p,y+Math.sin(a)*p)}g.closePath();g.fill()}return WR={cv:c,l:s.l,w:s.w,pad:s.pad}}
{const _f=drawFlyer;drawFlyer=function(c){if(!isP(c))return _f.apply(this,arguments);const z=zIn(c.x,c.y);try{pic(c)}finally{zOut(z)}}}
function pic(c){const alt=c.alt||0,sc=1+alt*.42;
 if(c.wreck){const s=wreckPic(),H=s.cv.height,W1=s.cv.width,F=(s.l+s.pad*2)/W1,cut=W1*.46;for(const[x0,w,dx,dy,da]of[[0,cut,-12,7,.16],[cut,W1-cut,9,-5,-.1]]){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a+da);ctx.translate(dx,dy);ctx.drawImage(s.cv,x0,0,w,H,(x0-W1/2)*F,-H/2*F,w*F,H*F);ctx.restore()}return}
 const s=ggPlaneSprite(),so=alt*120+6;ggStampShadow(s,c.x+sunX*.4*alt+so*.35+6,c.y+so,c.a,1+alt*.1,.36-alt*.16);const b=Math.abs(c.bank||0)*.1*Math.min(1,alt*3);ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.scale(1,1-Math.min(.2,b));ctx.rotate(-c.a);ctx.translate(-c.x,-c.y);ggPlane(c.x,c.y,c.a,sc);ctx.restore()}
{const _g=ggCam;ggCam=function(dt,base){const q=_g.apply(this,arguments);if(isP(P.car))q[2]*=.86-.2*(P.car.alt||0);return q}}
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{const c=P.car;if(state==='play'&&!mapOpen&&!menu&&P.alive&&!TALK.on&&!CUT.on){
  if(isP(c)&&c.hot31&&!WIRE31.on){const w=Math.min(300,W*.62),x=W/2-w/2,y0=TOUCH?(W<600?236:78):H-74,v=Math.abs(c.spd),up=c.alt>.02;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='rgba(16,14,24,.82)';rrect(ctx,x-12,y0-22,w+24,66,12);ctx.fill();ctx.strokeStyle='#c8a24a';ctx.lineWidth=2;ctx.stroke();ctx.font='20px Anton, sans-serif';otext(Math.round(v*.9)+' km/h'+(up?' · '+Math.round(c.alt*9)*100+' m':''),W/2,y0-4,'#fff',4);
   ctx.font='600 13px Barlow, sans-serif';otext(c.dead?(TOUCH?'CAR':'E')+': bail out!':c.landing?'Landing':up?(TOUCH?'CAR':'E')+': land · twice: bail out':v<UP?'Take-off at '+Math.round(UP*.9)+' km/h':'',W/2,y0+15,c.dead?'#ff8a7a':'#ffe2a0',3);const f=clamp(up?c.hp/c.max:v/UP,0,1);ctx.fillStyle='rgba(0,0,0,.6)';rrect(ctx,x-2,y0+26,w+4,12,6);ctx.fill();if(f>.02){ctx.fillStyle=up?(f>.5?'#7cfc9a':f>.25?'#ffc93c':'#ff5a36'):'#5ad1ff';rrect(ctx,x,y0+28,w*f,8,4);ctx.fill()}}
  else if(!c&&!L.ch&&!P.room&&!M.act&&TOUCH){const b=nearest();if(isP(b)&&!b.dead){ctx.textAlign='center';ctx.font='600 16px Barlow, sans-serif';otext('CAR: hijack the plane',W/2,H-(H<500?84:150),'#ffc93c',4)}}}}catch(e){oops('hud',e)}return r}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);if(state==='play'&&!paused&&(nt-=dt)<=0){nt=.25;try{spots()}catch(e){oops('spots',e)}}return r}}
/* where you would come down, green if it is clear */
let gd=null,gt=0;if(window.LAMPS29){const _g=LAMPS29.ground;LAMPS29.ground=function(){_g.apply(this,arguments);try{const c=P.car;if(!isP(c)||!(c.alt>.3)||c.dead||c.landing||P.room)return;if(GT-gt>.12||GT<gt){gt=GT;gd={f:reach(c),ok:clearAhead(c)}}if(gd.f>1500)return;const x=c.x+Math.cos(c.a)*gd.f,y=c.y+Math.sin(c.a)*gd.f,z=zIn(x,y);ctx.save();ctx.translate(x,y);ctx.rotate(c.a);ctx.strokeStyle=gd.ok?'#7cfc9a':'#ff5a36';ctx.globalAlpha=.85;ctx.lineWidth=5;ctx.setLineDash([22,14]);ctx.strokeRect(-20,-34,320,68);ctx.setLineDash([]);if(gd.ok){ctx.beginPath();for(const q of[60,130,200]){ctx.moveTo(q,-14);ctx.lineTo(q+18,0);ctx.lineTo(q,14)}ctx.stroke()}ctx.restore();zOut(z)}catch(e){oops('guide',e)}}}
console.log('plane31: '+L.list.length+' airliners');
})();
