/* ===== v15: version 1.5 fixes =====
   - headlights: car and train beams are painted on their own half-size layer, the buildings on screen are cut out
     of it, and only then is it laid over the night. So a beam lights the road up to a wall and stops there.
   - the map and the minimap show every building: each one is painted onto the overview map once it exists, and the
     city blocks you haven't been near yet are built quietly in the background, a few a frame.
   - the Crown Casino: its roof only lifts when you walk in on foot (a helicopter overhead made it flash between
     the roof and the floor), and no forest grows inside it.
   - boats in the Iron Range spring are drawn over the pool, and the spring has its own name.
   - no gangs: every turf is Silas's territory. Nobody hangs about in it looking for a fight, there are no turf wars,
     and you're told whose ground it is when you walk in.
   Hooks: geo12_patch.py calls lbStart()/lbEnd() around the beams in render(). */
(function(){
if(typeof render!=='function'||typeof buildings==='undefined'){console.warn('v15: hooks missing');return}
const V={err:{}};window.V15=V;
const oops=(k,e)=>{if(!V.err[k]){V.err[k]=1;console.warn('v15 '+k,e)}};

/* ---------- headlights stop at buildings ---------- */
const LB={cv:null,g:null,real:null};
window.lbStart=function(){try{const cv=ctx.canvas,w=Math.max(1,cv.width>>1),h=Math.max(1,cv.height>>1);
  if(!LB.cv)LB.cv=document.createElement('canvas');if(LB.cv.width!==w||LB.cv.height!==h){LB.cv.width=w;LB.cv.height=h}
  const g=LB.cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,w,h);
  const m=ctx.getTransform();g.setTransform(m.a/2,m.b/2,m.c/2,m.d/2,m.e/2,m.f/2);g.globalCompositeOperation='lighter';g.globalAlpha=ctx.globalAlpha;
  LB.real=ctx;LB.g=g;ctx=g}catch(e){LB.real=null;oops('lbStart',e)}};
/* one path with every building's outline as seen from the camera (foot, roof and the walls between), all wound the same way */
function quad(g,A){let a=0;for(let i=0;i<A.length;i+=2){const j=(i+2)%A.length;a+=A[i]*A[j+1]-A[j]*A[i+1]}
 if(a<0){g.moveTo(A[A.length-2],A[A.length-1]);for(let i=A.length-4;i>=0;i-=2)g.lineTo(A[i],A[i+1])}else{g.moveTo(A[0],A[1]);for(let i=2;i<A.length;i+=2)g.lineTo(A[i],A[i+1])}g.closePath()}
function cutBuildings(g){const cx=cam.x,cy=cam.y;g.beginPath();let n=0;
 for(const b of RVB){if(!b||b.indoor||!(b.hf>.015))continue;if(b.cas&&typeof CAS!=='undefined'&&CAS.a<.5)continue;const s=1+b.hf;
  if(b.k==='b'){if(!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)*s+200))continue;const rx=cx+(b.x-cx)*s,ry=cy+(b.y-cy)*s,rw=b.w*s,rh=b.h*s;
   const A=[b.x,b.y,b.x+b.w,b.y,b.x+b.w,b.y+b.h,b.x,b.y+b.h],Q=[rx,ry,rx+rw,ry,rx+rw,ry+rh,rx,ry+rh];
   quad(g,A);quad(g,Q);for(let k=0;k<4;k++){const i=k*2,c=((k+1)%4)*2;quad(g,[A[i],A[i+1],A[c],A[c+1],Q[c],Q[c+1],Q[i],Q[i+1]])}n++}
  else if(b.k==='pb'&&b.poly){if(!vis(b.cx,b.cy,b.rad*s+200))continue;const P=b.poly,A=[],Q=[];for(const[x,y]of P){A.push(x,y);Q.push(cx+(x-cx)*s,cy+(y-cy)*s)}
   quad(g,A);quad(g,Q);for(let i=0;i<A.length;i+=2){const c=(i+2)%A.length;quad(g,[A[i],A[i+1],A[c],A[c+1],Q[c],Q[c+1],Q[i],Q[i+1]])}n++}
  else if(b.k==='r'&&b.r>0){if(!vis(b.x,b.y,b.r*s+200))continue;for(let f=0;f<=1.001;f+=.25){const k=1+b.hf*f,x=cx+(b.x-cx)*k,y=cy+(b.y-cy)*k;g.moveTo(x+b.r*k,y);g.arc(x,y,b.r*k,0,TAU)}n++}}
 if(n)g.fill('nonzero');return n}
window.lbEnd=function(){if(!LB.real)return;const g=LB.g;ctx=LB.real;LB.real=null;try{
  g.globalCompositeOperation='destination-out';g.globalAlpha=1;g.fillStyle='#000';V.cut=cutBuildings(g);
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';ctx.drawImage(LB.cv,0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore()}catch(e){oops('lbEnd',e)}};

/* ---------- buildings on the overview map and the minimap ---------- */
const MB={bi:0,ri:0,t:0,near:false,warm:0,gx:0,gy:0};
function mapPaint(){if(typeof mapCv==='undefined')return;const g=mapCv.getContext('2d');g.setTransform(MAPS,0,0,MAPS,0,0);let n=0;
 if(buildings.length<MB.bi)MB.bi=0;
 for(;MB.bi<buildings.length;MB.bi++){const b=buildings[MB.bi];if(!b||b._mp||b.indoor)continue;b._mp=1;n++;const col=typeof b.roof==='string'?b.roof:'#7d7568';
  if(b.k==='pb'&&b.poly){g.beginPath();b.poly.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle='rgba(40,34,30,.55)';g.lineWidth=14;g.strokeStyle='rgba(40,34,30,.55)';g.stroke();g.fillStyle=col;g.fill()}
  else{g.fillStyle='rgba(40,34,30,.55)';g.fillRect(b.x-7,b.y-7,b.w+14,b.h+14);g.fillStyle=col;g.fillRect(b.x,b.y,b.w,b.h)}
  if(!MB.near&&typeof P!=='undefined'&&Math.abs(b.x-P.x)<2400&&Math.abs(b.y-P.y)<2400)MB.near=true}
 if(typeof rounds!=='undefined'){if(rounds.length<MB.ri)MB.ri=0;for(;MB.ri<rounds.length;MB.ri++){const o=rounds[MB.ri];if(!o||o._mp||!(o.r>20))continue;o._mp=1;n++;g.fillStyle='rgba(40,34,30,.55)';g.beginPath();g.arc(o.x,o.y,o.r+7,0,TAU);g.fill();g.fillStyle=typeof o.col==='string'?o.col:'#8a8378';g.beginPath();g.arc(o.x,o.y,o.r,0,TAU);g.fill()}}
 /* the Crown Casino is drawn by itself, never in the list */
 if(typeof CAS!=='undefined'&&CAS.b&&!CAS.b._mp){const b=CAS.b;b._mp=1;n++;g.fillStyle='#3a0d18';g.fillRect(b.x,b.y,b.w,b.h);g.strokeStyle='#c9a227';g.lineWidth=24;g.strokeRect(b.x,b.y,b.w,b.h)}
 g.setTransform(1,0,0,1,0,0);
 if(MB.near&&typeof MINI!=='undefined'){MINI.x=-1e9;MB.near=false}return n}
/* build the city blocks nobody has been near yet, a few a frame, so the map has every building */
function warmLots(){if(typeof lazyRun!=='function'||!lazyLeft||window.GG_HOLD)return;const t0=performance.now(),S=2048;
 const nx=Math.ceil(WW/S),ny=Math.ceil(WH/S);let calls=0;
 while(lazyLeft&&performance.now()-t0<1.6&&calls<60){const x=MB.gx*S+S/2,y=MB.gy*S+S/2;calls++;if(!(typeof isVoid==='function'&&isVoid(x,y)&&isVoid(x+S/2,y+S/2)&&isVoid(x-S/2,y-S/2)))
  {if(lazyRun(x,y,S*.75,2))continue}if(++MB.gx>=nx){MB.gx=0;if(++MB.gy>=ny)MB.gy=0}}}

/* ---------- the Crown Casino ---------- */
if(typeof casTick==='function'){
 casTick=function(){const now=performance.now(),dt=Math.min(.1,Math.max(0,(now-(CAS.lastT||now))/1000));CAS.lastT=now;
  if(!CAS.b){if(state==='play'&&(CAS.t-=dt)<=0){CAS.t=.5;try{const c=casinoPt();if(hyp(cam.x-c.x,cam.y-c.y)<3200){casBuild();if(window.CANOPY&&CANOPY.reset)CANOPY.reset()}}catch(e){}}return}
  /* the roof lifts only when Dez walks in. In any car or helicopter it stays on */
  const inn=state==='play'&&P.alive&&!P.room&&!P.car&&casIn(P.x,P.y,4);const want=inn?0:1;
  CAS.a=want<CAS.a?Math.max(0,CAS.a-dt*3.2):Math.min(1,CAS.a+dt*3.2)};
 {const _in=inside;inside=function(){if(P.car&&CAS.R&&casIn(P.x,P.y,-2)){const R=CAS.R;CAS.R=null;try{return _in()}finally{CAS.R=R}}return _in()}}
 /* no tree crowns inside the casino walls */
 if(window.CANOPY){const _b=CANOPY.block;CANOPY.block=function(x,y,r){if(CAS.R&&casIn(x,y,(r||0)+30))return true;if(!CAS.R){try{const c=casinoPt();if(Math.abs(x-c.x)<420&&y>c.y-900&&y<c.y+300)return true}catch(e){}}return _b?_b(x,y,r):false}}}

/* ---------- boats in the Iron Range spring ---------- */
/* v1.6b: boats are drawn before the roads, so the raised hill ground and the unpainted-ground grain drawn with the roads
   could cover a boat on any water next to a hill (not only the spring). Every boat is drawn again after the roads, except
   one under a bridge, which the bridge should still cover. */
{const _dr=drawRoads;drawRoads=function(){_dr.apply(this,arguments);try{
 for(const c of cars)if(TY[c.t]&&TY[c.t].boat&&vis(c.x,c.y,60)&&!(tAt(c.x,c.y)&(64|16384|32768)))drawCar(c)}catch(e){oops('boats',e)}}}
if(typeof regionName==='function'){const _rn=regionName;regionName=function(x,y){const S=window.GEO_SPRING;if(S&&hyp(x-S.x,y-S.y)<S.r+140)return'Iron Range Spring';const r=_rn(x,y);
 /* a long thin island's circle reached over the top of Brightwater: inside a town, the town's name wins */
 try{if(typeof ISLANDS!=='undefined'&&ISLANDS.some(I=>I.n===r)&&typeof cityAt==='function'){const C=cityAt(x,y,700);if(C)return C.n}}catch(e){}return r}}

/* ---------- no gangs: every turf is Silas's territory ---------- */
function silasAll(){if(typeof TURFS==='undefined')return;for(const z of TURFS)if(z.owner!=='silas'){z.owner='silas';z.war=0;z.kos=0}}
try{silasAll()}catch(e){}
if(typeof turfUpd==='function'){const _tu=turfUpd;turfUpd=function(dt){silasAll();const r=_tu.apply(this,arguments);
 if(state==='play'&&P.alive&&P.zone!==V.zone){V.zone=P.zone;if(P.zone&&GT-(V.zt||-99)>4){V.zt=GT;toast("Silas's territory: "+P.zone.name,'#ff6b7a')}}return r}}
/* anyone still marked as a gang member out in the street (not in a mission) just walks on */
{const _pu=typeof pedUpd==='function'?pedUpd:null;if(_pu)pedUpd=function(p,dt){if(p&&p.gang&&!p.mis&&p.zone){p.gang=false;p.zone=null;p.armed=false;if(p.st==='gchase'){p.st='walk';try{pedRoute(p)}catch(e){}}}return _pu.apply(this,arguments)}}

/* ---------- once a second: paint new buildings on the map, build a few more blocks ---------- */
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{
 if(state==='play'&&!window.GG_HOLD){MB.warm+=dt;if(MB.warm>3&&(typeof WARM==='undefined'||!WARM.on))warmLots()}
 MB.t-=dt;if(MB.t<=0){MB.t=.5;mapPaint()}}catch(e){oops('map',e)}return r}}
V.mapPaint=mapPaint;V.MB=MB;
console.log('v15: ready');
})();
