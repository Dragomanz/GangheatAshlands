/* ================= casino28: glitches at the Crown Casino =================
   1. House Rules and Bridge Job: Dolly waits at the casino's front door (she stood in a street several blocks away).
   2. Cash Cage: "get out through the kitchen door" counts when you are out of the building, not off the carpet.
   3. Inside: lit at night, and no rain or lightning. Cash Cage's blackout stays as dark as it was.
   4. Both doorways have a floor (grass showed through), and the red carpet reaches the road with no trees on it.
   5. The gaming tables are solid, except while a mission is using the floor.
   6. A helicopter can't set you down through the roof.
   7. The place name says Crown Casino / Brightwater, not Long Sand Island.
   8. The GPS brings you to the front door, not to the highway behind the west wall. */
(function(){
'use strict';
if(typeof CAS==='undefined'||typeof casBuild!=='function'||typeof floorPt!=='function'){console.warn('casino28: hooks missing');return}
const oops=(k,e)=>{if(!oops[k]){oops[k]=1;console.warn('casino28 '+k,e)}};
/* ---------- 1. Dolly at the door ---------- */
const frontPt=()=>{const F=floorPt();return{x:F.x,y:F.y+F.h/2+28+90}};window.casFrontPt=frontPt;
const _cp=casinoPt;let atDoor=false;casinoPt=function(){return atDoor?frontPt():_cp.apply(this,arguments)};
for(const n of['House Rules','Bridge Job']){const m=MIS.find(q=>q.n===n);if(!m){console.warn('casino28: no mission '+n);continue}
 m.g=frontPt;const _s=m.steps;m.steps=function(){floorPt();atDoor=true;try{return _s.apply(this,arguments)}finally{atDoor=false}}}
/* ---------- 2. Cash Cage ---------- */
{const m=MIS.find(q=>q.n==='Cash Cage');if(m){const _s=m.steps;m.steps=function(){const L=_s.apply(this,arguments),s=L.find(q=>q.time===135);
 if(s){const _e=s.enter,_u=s.upd;s.enter=function(q){const r=_e.apply(this,arguments);if(q.door)q.door.y+=36;return r};
  s.upd=function(){const r=_u.apply(this,arguments);return r===true&&casIn(P.x,P.y,-20)?false:r}}return L}}}
/* ---------- 3. light and weather inside ---------- */
let T=0;/* how dark to paint the street while the roof is off */
{const _r=render;render=function(){if(state==='title'||!CAS.R||CAS.a>.995||P.room||TALK.cine)return _r.apply(this,arguments);
 const d=dark,wr=WX.rain,wf=WX.flash,a=CAS.a,lit=!M.dark;WX.rain=wr*a;WX.flash=wf*a;
 if(lit){const k=Math.min(.75,d+wr*.16),i=Math.min(.75,(d+wr*.16)*a);dark=d*a;T=clamp(1-(1-k)/(1-i),0,1)}
 try{return _r.apply(this,arguments)}finally{dark=d;WX.rain=wr;WX.flash=wf;T=0}}}
{const _x=xScreen;xScreen=function(){if(T>.01&&CAS.R)try{const R=CAS.R,X=x=>(x*WMX.a+WMX.e)/DPR,Y=y=>(y*WMX.a+WMX.f)/DPR;ctx.fillStyle=`rgba(16,14,52,${T})`;ctx.beginPath();ctx.rect(0,0,W,H);
  const a=X(R.x0),b=Y(R.y0),c=X(R.x1),e=Y(R.y1);ctx.moveTo(a,b);ctx.lineTo(a,e);ctx.lineTo(c,e);ctx.lineTo(c,b);ctx.closePath();ctx.fill('evenodd')}catch(e){oops('street',e)}return _x.apply(this,arguments)}}
/* ---------- 4. doorways and carpet ---------- */
let CE=0;
{const _b=casBuild;casBuild=function(){const had=CAS.b,r=_b.apply(this,arguments);if(!had&&CAS.R)try{const R=CAS.R,F=R.F;let y=R.y1+140;for(let q=R.y1+20;q<R.y1+300;q+=4)if(tAt(F.x,q)&2){y=q;break}CE=y;
  const X0=F.x-70,X1=F.x+70,Y0=R.y1,Y1=y+10,hit=(x,y2,q)=>x+q>X0&&x-q<X1&&y2+q>Y0&&y2-q<Y1;
  for(let i=trees.length-1;i>=0;i--){const q=trees[i];if(hit(q.x,q.y,q.cr)){casGridDel(q,q.x-q.cr,q.y-q.cr,q.cr*2,q.cr*2);trees.splice(i,1)}}
  for(let i=rounds.length-1;i>=0;i--){const q=rounds[i];if(!q.light&&hit(q.x,q.y,q.r)){casGridDel(q,q.x-q.r,q.y-q.r,q.r*2,q.r*2);rounds.splice(i,1)}}
  if(window.CANOPY){const _k=CANOPY.block;CANOPY.block=function(x,y2,q){return hit(x,y2,(q||0)+8)||(_k?_k(x,y2,q):false)};if(CANOPY.reset)CANOPY.reset()}}catch(e){oops('build',e)}return r}}
{const _d=drawRoads;drawRoads=function(){_d.apply(this,arguments);const R=CAS.R;if(!R||state!=='play'&&state!=='paused')return;try{const F=R.F;if(!vis(F.x,F.y,900))return;
  const y0=R.y1+140;if(CE>y0){ctx.fillStyle='#7a0f1f';ctx.fillRect(F.x-40,y0-1,80,CE-y0+1);ctx.fillStyle='#c9a227';ctx.fillRect(F.x-40,y0-1,3,CE-y0+1);ctx.fillRect(F.x+37,y0-1,3,CE-y0+1);
   for(let y=y0+26;y<CE-8;y+=36)for(const s of[-52,52]){ctx.beginPath();ctx.arc(F.x+s,y,4.5,0,TAU);ctx.fill()}}
  if(CAS.a>.995)return;ctx.fillStyle='#4a0c19';ctx.fillRect(F.x-R.door,R.y1-23,R.door*2,23);ctx.fillRect(R.x1-23,R.staff[0],23,R.staff[1]-R.staff[0]);
  ctx.fillStyle='#c9a227';ctx.fillRect(F.x-R.door,R.y1-3,R.door*2,3);ctx.fillRect(R.x1-3,R.staff[0],3,R.staff[1]-R.staff[0])}catch(e){oops('floor',e)}}}
/* ---------- 5. solid tables ---------- */
const OV=[[-70,-20],[70,-20],[-70,60],[70,60],[0,20]],RL=[[-85,-331],[85,-331]];
{const _h=hitWorld;hitWorld=function(x,y,r){const o=_h.apply(this,arguments);if(o||!CAS.R||M.a3F||!casIn(x,y,0))return o;const F=CAS.R.F,q=r||0;
  for(const[dx,dy]of OV){const u=x-F.x-dx,v=y-F.y-dy,A=30+q,B=17+q,k=Math.hypot(u/A,v/B);if(k<1){const nx=u/(A*A),ny=v/(B*B),l=Math.hypot(nx,ny);if(l<1e-9)return{nx:0,ny:1,p:B};return{nx:nx/l,ny:ny/l,p:(1-k)*Math.min(A,B)+.01}}}
  for(const[dx,dy]of RL){const u=x-F.x-dx,v=y-F.y-dy,px=46+q-Math.abs(u),py=27+q-Math.abs(v);if(px>0&&py>0)return px<py?{nx:u<0?-1:1,ny:0,p:px}:{nx:0,ny:v<0?-1:1,p:py}}
  return o}}
/* ---------- 6. the roof ---------- */
{const _e=enterExit;enterExit=function(){const c=P.car;if(c&&TY[c.t].fly&&CAS.R&&casIn(c.x,c.y,30)&&!c.landing){toast("The casino roof is Fred's pad. Land out front",'#ffc93c');return}return _e.apply(this,arguments)}}
/* ---------- 7. the name ---------- */
if(typeof regionName==='function'){const _n=regionName;regionName=function(x,y){const R=CAS.R;if(R){if(casIn(x,y,10))return'The Crown Casino';if(x>R.x0-160&&x<R.x1+160&&y>R.y0-160&&y<R.y1+220)return BW.n}return _n.apply(this,arguments)}}
/* ---------- 8. GPS to anything inside goes to the front door, not to the highway behind the west wall ---------- */
{const _g=gpsTargets;gpsTargets=function(){const r=_g.apply(this,arguments);if(r&&CAS.R&&!casIn(P.x,P.y,0))for(const k of['main','way']){const t=r[k];if(t&&casIn(t.x,t.y,10)){const q=frontPt();r[k]={...t,x:q.x,y:q.y}}}return r}}
console.log('casino28: ready');
})();
