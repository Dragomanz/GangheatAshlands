'use strict';
/* ================= FIX PASS 7 (Eddy's list, Dec 16) =================
   1. The GPS line follows the ground on hills (it used to cut straight between far-apart route points).
   2. Pins and beacons sit on raised ground like everything else.
   3. Hills push a car along its heading, not sideways, so it holds its line on a slope.
   4. No GPS, no map and no teleporting indoors, mission interiors included.
   5. Lines said on a phone or a radio get their own font, colour and tag. */

/* ---------- 1. the GPS line hugs the terrain ---------- */
{const _rs=routeSlice;routeSlice=function(R,maxL){const o=_rs(R,maxL);if(typeof GGH==='undefined'||!GGH.on||o.length<2)return o;
 const out=[o[0]];for(let i=1;i<o.length;i++){const a=o[i-1],b=o[i],d=hyp(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.min(80,Math.ceil(d/44)));
  for(let k=1;k<=n;k++)out.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}return out}}

/* ---------- 2. pins and beacons on raised ground ---------- */
for(const name of['drawBeacon','drawPin']){const f=window[name];if(typeof f!=='function'||typeof zIn!=='function')continue;
 window[name]=function(x,y){const on=zIn(x,y);try{return f.apply(this,arguments)}finally{zOut(on)}}}

/* ---------- 3. slopes push along the car, not across it ---------- */
{const _cp=carPhys;carPhys=function(c,dt){_cp(c,dt);if(typeof GGH==='undefined'||!GGH.on||c!==P.car)return;const T=TY[c.t];if(!T||T.boat||c.air>0||(T.fly&&(c.alt||0)>.02))return;
 const[gx,gy]=ggSlopeVec(c.x,c.y);if(gx*gx+gy*gy<1e-5)return;
 const heavy=T.big||c.t==='truck'||c.t==='bus'||c.t==='camper'||c.t==='armored'||c.t==='tractor'?1.15:1;
 const px=-220*heavy*gx*dt,py=-220*heavy*gy*dt,hx=Math.cos(c.a),hy=Math.sin(c.a),al=px*hx+py*hy;
 c.vx-=(px-al*hx)*.8;c.vy-=(py-al*hy)*.8}}

/* ---------- 4. indoors means indoors ---------- */
const A7OUT={deck:1,cliff:1,air:1};
function a7room(){if(typeof M==='undefined'||!M)return null;for(const F of[M.a3F,M.a4F,M.a5F,M.a6F,...(typeof A6LING!=="undefined"?A6LING.map(g=>g.F):[])]){if(!F||!isFinite(F.x)||(F.kind&&A7OUT[F.kind]))continue;
  if(Math.abs(P.x-F.x)<F.w/2&&Math.abs(P.y-F.y)<F.h/2)return F}return null}
{const _in=inside;inside=function(){return _in()||!!a7room()}}
{const _gu=gpsUpd;gpsUpd=function(dt){if(inside()){GPS.main=null;GPS.way=null;GPS.tm=0;GPS.tw=0;return}return _gu(dt)}}
{const _dr=drawRouteWorld;drawRouteWorld=function(R){if(inside())return;return _dr(R)}}
{const _tp=turnPanel;turnPanel=function(){if(inside())return;return _tp.apply(this,arguments)}}
{const _ct=cheatTeleport;cheatTeleport=function(wx,wy){if(inside()){toast('No teleporting indoors. Step outside first.','#e8e2d6');return}
 const boat=P.car&&TY[P.car.t].boat;if(!boat){
  /* never drop into a building or a mission interior: look outward for open ground */
  const bad=(x,y)=>{if(hitWorld(x,y,P.car?26:14))return true;for(const F of[M.a3F,M.a4F,M.a5F,M.a6F])if(F&&!(F.kind&&A7OUT[F.kind])&&Math.abs(x-F.x)<F.w/2+30&&Math.abs(y-F.y)<F.h/2+30)return true;return false};
  if(bad(wx,wy)){let hit=null;for(let r=40;r<1600&&!hit;r+=40)for(let k=0;k<16;k++){const a=k/16*TAU,x=wx+Math.cos(a)*r,y=wy+Math.sin(a)*r;if(x<0||y<0||x>WW||y>WH)continue;if((tAt(x,y)&1)&&!bad(x,y)){hit={x,y};break}}if(hit){wx=hit.x;wy=hit.y}}}
 return _ct(wx,wy)}}

/* ---------- 5. phone and radio lines ---------- */
const VIA={
 phone:{tag:'ON THE PHONE',col:'#8fe8ff',f:s=>`bold ${s}px "Courier New", Courier, monospace`},
 radio:{tag:'RADIO',col:'#b6f27a',f:s=>`${s}px "Saira Stencil One", Anton, Impact, sans-serif`}};
let A7V=null,A7DT=false;
function a7prep(lines){if(!lines||lines._a7)return;
 for(const L of lines){if(!Array.isArray(L)||typeof L[1]!=='string')continue;const m=L[1].match(/^\((on the phone|on the burner|on the radio|over the [a-z ]*speakers?)\)\s*/i);
  if(m){try{L.via=/phone|burner/i.test(m[1])?'phone':'radio';L[1]=L[1].slice(m[0].length)}catch(e){}}}
 try{lines._a7=1}catch(e){}}
{const _wr=wrap;wrap=function(t,mw){if(A7V&&A7DT){const fs=parseInt((ctx.font.match(/(\d+)px/)||[0,17])[1],10);ctx.font=VIA[A7V].f(fs)}return _wr(t,mw)}}
{const _ot=otext;otext=function(t,x,y,fill,lw){if(A7V&&A7DT&&fill==='#f6efe4')fill=VIA[A7V].col;return _ot(t,x,y,fill,lw===undefined?4:lw)}}
{const _cs=cineSub;cineSub=function(name,text,t,bh,col){const V=A7V&&VIA[A7V];if(!V)return _cs(name,text,t,bh,col);
 const n=Math.floor(t*TYPE_CPS),shown=text.slice(0,n),fs=W<520?15:19,bf=V.f(fs);ctx.font=bf;const ls=wrap(text,Math.min(W-60,760)),y0=H-bh+Math.max(10,bh*.14);
 ctx.textAlign='center';ctx.textBaseline='top';ctx.font=`${W<520?12:14}px Anton, sans-serif`;const nm=name.toUpperCase()+'   '+V.tag,nw2=ctx.measureText(nm).width;
 ctx.fillStyle=V.col;ctx.fillRect(W/2-nw2/2-16,y0+4,8,8);ctx.fillRect(W/2+nw2/2+8,y0+4,8,8);otext(nm,W/2,y0,col,4);ctx.font=bf;let left=shown.length;
 ls.forEach((l,i)=>{const part=l.slice(0,Math.max(0,left));left-=l.length+1;const lw=ctx.measureText(l).width;ctx.textAlign='left';otext(part,W/2-lw/2,y0+20+i*(fs+5),V.col,4)});
 if(n>=text.length&&Math.floor(GT*2.5)%2){ctx.textAlign='right';ctx.font='600 12px Barlow, sans-serif';otext(TOUCH?'Tap ▸':'E / Space ▸',W-18,H-18-10,'#ffc93c',3)}}}
{const _dt=drawTalk;drawTalk=function(){a7prep(TALK.lines);const L=TALK.lines&&TALK.lines[Math.min(TALK.i,TALK.lines.length-1)];
 A7V=L&&L.via||null;A7DT=!(TALK.cine&&typeof SCENES!=='undefined'&&SCENES[TALK.cine]);
 try{_dt.apply(this,arguments)}finally{const v=A7V,dt=A7DT;A7V=null;A7DT=false;
  if(v&&dt){/* a tag on the box's top right: who's not in the room */
   const V=VIA[v],bw=Math.min(W-20,760),bh=TOUCH?124:138,bx=W/2-bw/2,by=H-bh-(TOUCH?150:26);ctx.save();ctx.font='14px Anton, Impact, sans-serif';const tw=ctx.measureText(V.tag).width+30,x1=bx+bw-14,x0=x1-tw;
   ctx.fillStyle=V.col;ctx.beginPath();ctx.moveTo(x0+8,by-11);ctx.lineTo(x1,by-11);ctx.lineTo(x1-8,by+12);ctx.lineTo(x0,by+12);ctx.closePath();ctx.fill();ctx.strokeStyle='#000';ctx.lineWidth=2;ctx.stroke();
   /* a little signal mark: three bars for a phone, waves for a radio */
   ctx.fillStyle='#0d1418';ctx.strokeStyle='#0d1418';const ix=x0+12,iy=by+1;
   if(v==='phone'){for(let k=0;k<3;k++)ctx.fillRect(ix+k*4,iy+3-k*3,3,3+k*3)}else{ctx.lineWidth=1.8;for(let k=1;k<=2;k++){ctx.beginPath();ctx.arc(ix+2,iy+1,k*3.6,-.9,.9);ctx.stroke()}ctx.beginPath();ctx.arc(ix+2,iy+1,1.6,0,TAU);ctx.fill()}
   ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(V.tag,x0+24,by+1);ctx.restore()}}}}

/* Dec 16 tracker notes: no wanted level left over once a mission is passed */
{const _pm=passMission;passMission=function(){const r=_pm.apply(this,arguments);try{heat=0;lastSeen=-99;for(const c of cars)if(c.driver==='cop'&&!c.dead){c.chase=false;c.home=null;c.path=null;c.back=GT+60}
 for(const p of (typeof peds!=='undefined'?peds:[]))if(p.cop&&p.st==='chase'){p.st='idle'}}catch(e){}return r}}
/* minigames own Space and the mouse: no gunfire or drive-bys while one is up */
function a7mini(){return typeof M!=='undefined'&&M&&!!(M.a6dial||M.minigame)}
{const _a=attack;attack=function(){if(a7mini())return;return _a.apply(this,arguments)}}
{const _d=driveBy;driveBy=function(){if(a7mini())return;return _d.apply(this,arguments)}}
/* safety net: a missing colour should never stop the whole frame from drawing */
{const _sh=shade;shade=function(h,p){return _sh(typeof h==='string'?h:'#888888',p)}}

/* ================= Dec 18: the Crown Casino is a real building =================
   A big landmark on the Casino Strip, built around the mission floor that House Rules, Bridge Job and Cash Cage use.
   Solid walls, a wide front door (the "kitchen door" in Cash Cage is the same door) and a staff door on the east side.
   From outside it is one tall block with a gold crown on the roof; step in and the roof and walls fade so you see the floor.
   Cars can't drive in. It is built once the camera gets near, after the city blocks around it exist. */
const CAS={b:null,R:null,a:1,t:0,lastT:0};
function casIn(x,y,pad){const R=CAS.R;if(!R)return false;pad=pad||0;return x>R.x0-pad&&x<R.x1+pad&&y>R.y0-pad&&y<R.y1+pad}
function casGridDel(o,x,y,w,h){
 for(const[G,C,WC]of[[GRID,CELL,GWC],[RGRID,RC,RWC]]){const a=Math.max(0,Math.floor((x-120)/C)),b=Math.floor((x+w+120)/C),c=Math.max(0,Math.floor((y-120)/C)),d=Math.floor((y+h+120)/C);
  for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){const l=G.get(j*WC+i);if(!l)continue;const n=l.indexOf(o);if(n>=0)l.splice(n,1)}}}
function casBuild(){if(CAS.b)return;const F=floorPt(),t=22;
 const R={x0:F.x-325,x1:F.x+325,y0:F.y-560,y1:F.y+F.h/2+t+6,F,door:50,staff:[F.y-480,F.y-410]};
 /* clear what stood on the plot: houses, trees, rocks */
 const over=(x,y,w,h)=>x<R.x1+30&&x+w>R.x0-30&&y<R.y1+30&&y+h>R.y0-30;
 for(let i=buildings.length-1;i>=0;i--){const b=buildings[i];if(!b.indoor&&over(b.x,b.y,b.w,b.h)){casGridDel(b,b.x,b.y,b.w,b.h);buildings.splice(i,1)}}
 for(let i=trees.length-1;i>=0;i--){const q=trees[i];if(over(q.x-q.cr,q.y-q.cr,q.cr*2,q.cr*2)){casGridDel(q,q.x-q.cr,q.y-q.cr,q.cr*2,q.cr*2);trees.splice(i,1)}}
 for(let i=rounds.length-1;i>=0;i--){const q=rounds[i];if(over(q.x-q.r,q.y-q.r,q.r*2,q.r*2)){casGridDel(q,q.x-q.r,q.y-q.r,q.r*2,q.r*2);rounds.splice(i,1)}}
 const wall=(x,y,w,h,deco,lab)=>{const b=addB(x,y,w,h,.03,'#2a1418',deco||'cwall',lab||'');b.indoor=1;b.cas=1;return b};
 /* walls: north, west, east (with the staff door), and the front either side of the doorway */
 wall(R.x0,R.y0,R.x1-R.x0,t);wall(R.x0,R.y0+t,t,R.y1-R.y0-t);
 wall(R.x1-t,R.y0+t,t,R.staff[0]-R.y0-t);wall(R.x1-t,R.staff[1],t,R.y1-R.staff[1]);
 wall(R.x0+t,R.y1-t,F.x-R.door-R.x0-t,t);wall(F.x+R.door,R.y1-t,R.x1-t-F.x-R.door,t);
 /* fittings that you walk around: slot banks in both wings, the bar, the stage, the cashier */
 for(const sx of[-285,-215,189,259])for(const[a,b]of[[-440,-320],[-260,-110],[-50,96]]){if(sx>0&&a===-50)continue;wall(F.x+sx,F.y+a,26,b-a,'cslot')}
 wall(F.x+190,F.y+40,100,26,'ccash','CASHIER');
 wall(F.x-290,F.y-532,120,26,'cbar','BAR');
 wall(F.x-130,F.y-538,260,52,'cstage','');
 /* the tall shell you see from the street; drawn only, never solid (the walls above are) */
 const s={k:'b',cas:1,shell:1,x:R.x0,y:R.y0,w:R.x1-R.x0,h:R.y1-R.y0,hf:.36,roof:'#1d1216',wall:'#5e0f1c',side:'#7a1424',rim:'#c9a227',deco:'cas',label:'',acs:[]};
 rAdd(s,s.x,s.y,s.w,s.h);CAS.b=s;CAS.R=R}
/* walk in and the roof lifts away */
function casTick(){const now=performance.now(),dt=Math.min(.1,Math.max(0,(now-(CAS.lastT||now))/1000));CAS.lastT=now;
 if(!CAS.b){if(state==='play'&&(CAS.t-=dt)<=0){CAS.t=.5;try{const c=casinoPt();if(hyp(cam.x-c.x,cam.y-c.y)<3200)casBuild()}catch(e){}}return}
 const inn=state==='play'&&P.alive&&!P.room&&casIn(P.x,P.y,4)&&!(P.car&&!casIn(P.car.x,P.car.y));const want=inn?0:1;
 CAS.a=want<CAS.a?Math.max(0,CAS.a-dt*3.2):Math.min(1,CAS.a+dt*3.2)}
{const _u=update;update=function(dt){const r=_u(dt);try{casTick()}catch(e){}return r}}
{const _in=inside;inside=function(){return _in()||(state==='play'&&!!CAS.R&&casIn(P.x,P.y,-2))}}
/* cars stop at the front door, and anything that ends up inside is put back out at the kerb */
{const _cp=carPhys;carPhys=function(c,dt){_cp(c,dt);const R=CAS.R;if(!R)return;const T=TY[c.t];if(!T||T.fly||T.boat)return;
 if(!casIn(c.x,c.y,26))return;const F=R.F,half=(T.l||40)/2+4;
 if(Math.abs(c.x-F.x)<R.door+30&&c.y>R.y1-40){if(c.y<R.y1+half){c.y=R.y1+half;if(c.vy<0)c.vy*=-.2}return}
 if(casIn(c.x,c.y,-4)){c.x=F.x+70;c.y=R.y1+half+30;c.vx=c.vy=0;c.spd=0}}}
/* the floor inside, and the red carpet out front: drawn with the roads, under people and cars */
const CAS_SLOT=['#ff4fa3','#4fd1ff','#ffd23f','#7cfc9a','#c9a0ff'];
function casFloor(){const R=CAS.R;if(!R)return;const F=R.F,x0=R.x0,y0=R.y0,x1=R.x1,y1=R.y1,mx=(x0+x1)/2,my=(y0+y1)/2;if(!vis(mx,my+80,560))return;
 /* red carpet to the road, with gold posts */
 ctx.fillStyle='#7a0f1f';ctx.fillRect(F.x-40,y1,80,140);ctx.fillStyle='#c9a227';ctx.fillRect(F.x-40,y1,3,140);ctx.fillRect(F.x+37,y1,3,140);
 for(let k=0;k<4;k++)for(const sx of[-52,52]){ctx.fillStyle='#c9a227';circ(F.x+sx,y1+22+k*36,4.5)}
 if(CAS.a>.995)return;
 const ix0=x0+22,iy0=y0+22,iw=x1-x0-44,ih=y1-y0-44;
 ctx.fillStyle='#4a0c19';ctx.fillRect(ix0,iy0,iw,ih);
 ctx.strokeStyle='rgba(255,210,63,.14)';ctx.lineWidth=1;ctx.beginPath();for(let x=ix0+20;x<ix0+iw;x+=40)for(let y=iy0+20;y<iy0+ih;y+=40){ctx.moveTo(x,y-8);ctx.lineTo(x+8,y);ctx.lineTo(x,y+8);ctx.lineTo(x-8,y);ctx.closePath()}ctx.stroke();
 /* a gold aisle from the door up to the stage, and the high-roller rug */
 ctx.fillStyle='rgba(201,162,39,.22)';ctx.fillRect(F.x-30,y0+86,60,F.y-F.h/2-y0-86);
 ctx.fillStyle='#3a0a14';ctx.fillRect(F.x-170,F.y-440,340,230);ctx.strokeStyle='#c9a227';ctx.lineWidth=3;ctx.strokeRect(F.x-170,F.y-440,340,230);
 /* the mission floor's tables are always there now */
 if(!M.a3F){const tb=[[-70,-20],[70,-20],[-70,60],[70,60],[0,20]];for(const[dx,dy]of tb){const tx=F.x+dx,ty=F.y+dy;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(tx+3,ty+4,30,17,0,0,TAU);ctx.fill();
   ctx.fillStyle='#6b3e1e';ctx.beginPath();ctx.ellipse(tx,ty,30,17,0,0,TAU);ctx.fill();ctx.fillStyle='#0b6e4f';ctx.beginPath();ctx.ellipse(tx,ty,25,13,0,0,TAU);ctx.fill()}
  ctx.strokeStyle='#c9a227';ctx.lineWidth=4;ctx.strokeRect(F.x-F.w/2,F.y-F.h/2,F.w,F.h);
  const cg={x:F.x-96,y:F.y-108};ctx.strokeStyle='#9a9ca3';ctx.lineWidth=2;ctx.strokeRect(cg.x-22,cg.y-18,44,36);ctx.beginPath();for(let k=-18;k<=18;k+=6){ctx.moveTo(cg.x+k,cg.y-18);ctx.lineTo(cg.x+k,cg.y+18)}ctx.stroke()}
 /* roulette wheels on the high-roller rug */
 for(const[dx,dy]of[[-85,-330],[85,-330]]){const tx=F.x+dx,ty=F.y+dy;ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(tx-40,ty-22,86,50);ctx.fillStyle='#0b6e4f';ctx.fillRect(tx-44,ty-26,88,50);ctx.strokeStyle='#6b3e1e';ctx.lineWidth=4;ctx.strokeRect(tx-44,ty-26,88,50);
  ctx.fillStyle='#3a2416';ctx.beginPath();ctx.arc(tx-20,ty-1,17,0,TAU);ctx.fill();ctx.fillStyle='#b8262f';ctx.beginPath();ctx.arc(tx-20,ty-1,13,0,TAU);ctx.fill();ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(tx-20,ty-1,3,0,TAU);ctx.fill();
  ctx.save();ctx.translate(tx-20,ty-1);ctx.rotate(GT*1.6+dx);ctx.fillStyle='#f4f1ea';ctx.beginPath();ctx.arc(9,0,2,0,TAU);ctx.fill();ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1;ctx.strokeRect(tx+2,ty-18,36,34)}
 /* stools at the bar, the VIP rope */
 ctx.fillStyle='#c9a227';for(let k=0;k<5;k++)circ(F.x-280+k*24,F.y-494,6);
 ctx.strokeStyle='#c9a227';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(F.x+170,F.y-440);ctx.lineTo(F.x+300,F.y-440);ctx.stroke();label('HIGH ROLLERS',F.x,F.y-452,13,'#ffd23f');
 label('STAFF',x1-40,(R.staff[0]+R.staff[1])/2,10,'#cfd2d8')}
{const _dr=drawRoads;drawRoads=function(){_dr.apply(this,arguments);if(state==='play'||state==='paused')try{casFloor()}catch(e){}}}
/* walls and fittings, seen from above */
{const _di=drawIndoor;drawIndoor=function(b){const d=b.deco;
 if(d==='cwall'){ctx.fillStyle='#1a0f13';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.fillStyle='#c9a227';if(b.w>b.h)ctx.fillRect(b.x,b.y+b.h/2-1.5,b.w,3);else ctx.fillRect(b.x+b.w/2-1.5,b.y,3,b.h);return}
 if(d==='cslot'){ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(b.x+4,b.y+5,b.w,b.h);ctx.fillStyle='#2a2230';ctx.fillRect(b.x,b.y,b.w,b.h);const n=Math.floor(b.h/22);
  for(let k=0;k<n;k++){const y=b.y+4+k*22,c=CAS_SLOT[(k+((b.x/7)|0))%5],on=Math.sin(GT*3+k*1.7+b.x)>-.3;ctx.fillStyle=on?c:'#3a3344';ctx.fillRect(b.x+4,y,b.w-8,14);ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(b.x+6,y+2,4,10)}return}
 if(d==='cbar'){ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(b.x+4,b.y+5,b.w,b.h);ctx.fillStyle='#5a3420';rrect(ctx,b.x,b.y,b.w,b.h,6);ctx.fill();ctx.fillStyle='#8a5a34';ctx.fillRect(b.x+4,b.y+b.h-8,b.w-8,4);
  for(let k=0;k<8;k++){ctx.fillStyle=['#7cfc9a','#ffd23f','#b8262f','#4fd1ff'][k%4];ctx.fillRect(b.x+8+k*14,b.y+5,5,9)}label('BAR',b.x+b.w/2,b.y+b.h+12,11,'#ffd23f');return}
 if(d==='cstage'){ctx.fillStyle='#2b1016';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.fillStyle='#7a0f1f';for(let x=b.x;x<b.x+b.w;x+=16)ctx.fillRect(x,b.y,10,14);ctx.fillStyle='#c9a227';ctx.fillRect(b.x,b.y+b.h-4,b.w,4);casCrown(b.x+b.w/2,b.y+30,.28);return}
 if(d==='ccash'){ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(b.x+4,b.y+5,b.w,b.h);ctx.fillStyle='#3a3f45';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.strokeStyle='#9a9ca3';ctx.lineWidth=1.5;ctx.beginPath();for(let x=b.x+6;x<b.x+b.w;x+=8){ctx.moveTo(x,b.y);ctx.lineTo(x,b.y+b.h)}ctx.stroke();label('CASHIER',b.x+b.w/2,b.y-12,11,'#cfd2d8');return}
 return _di(b)}}
function casCrown(x,y,k){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.fillStyle='#ffd23f';ctx.strokeStyle='#5a3a08';ctx.lineWidth=6;ctx.beginPath();
 ctx.moveTo(-90,40);ctx.lineTo(-100,-40);ctx.lineTo(-50,0);ctx.lineTo(0,-60);ctx.lineTo(50,0);ctx.lineTo(100,-40);ctx.lineTo(90,40);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillRect(-92,40,184,24);ctx.strokeRect(-92,40,184,24);ctx.fillStyle='#d7263d';for(const px of[-50,0,50]){ctx.beginPath();ctx.arc(px,52,8,0,TAU);ctx.fill()}
 ctx.fillStyle='#fff';for(const[px,py]of[[-100,-40],[0,-60],[100,-40]]){ctx.beginPath();ctx.arc(px,py,9,0,TAU);ctx.fill()}ctx.restore()}
/* the outside: tall red walls with gold pillars, a black roof with the crown, marquee bulbs, and a helipad for Fred */
function casShell(b){const a=CAS.a;if(a<.02)return;ctx.save();ctx.globalAlpha=a;
 const s=1+b.hf,cx=cam.x,cy=cam.y,rx=cx+(b.x-cx)*s,ry=cy+(b.y-cy)*s,rw=b.w*s,rh=b.h*s,night=dark>.18;
 const A=[b.x,b.y,b.x+b.w,b.y,b.x+b.w,b.y+b.h,b.x,b.y+b.h],Q=[rx,ry,rx+rw,ry,rx+rw,ry+rh,rx,ry+rh],wc=['#4e0c17','#6c1220','#7a1424','#5e0f1c'];
 for(let k=0;k<4;k++){const i=k*2,c=((k+1)%4)*2;if(k===0&&ry<=b.y)continue;if(k===2&&ry+rh>=b.y+b.h)continue;if(k===3&&rx<=b.x)continue;if(k===1&&rx+rw>=b.x+b.w)continue;
  ctx.fillStyle=wc[k];ctx.beginPath();ctx.moveTo(A[i],A[i+1]);ctx.lineTo(A[c],A[c+1]);ctx.lineTo(Q[c],Q[c+1]);ctx.lineTo(Q[i],Q[i+1]);ctx.closePath();ctx.fill();
  const len=hyp(A[c]-A[i],A[c+1]-A[i+1]),n=Math.max(2,Math.floor(len/54));ctx.strokeStyle='rgba(201,162,39,.75)';ctx.lineWidth=3;ctx.beginPath();
  for(let u=0;u<=n;u++){const q=u/n;ctx.moveTo(lerp(A[i],A[c],q),lerp(A[i+1],A[c+1],q));ctx.lineTo(lerp(Q[i],Q[c],q),lerp(Q[i+1],Q[c+1],q))}ctx.stroke();
  ctx.strokeStyle=night?`rgba(255,214,130,${Math.min(.95,dark*1.4)})`:'rgba(255,255,255,.12)';ctx.lineWidth=night?3:2;ctx.beginPath();
  for(let f=1;f<=8;f++){const q=f/9;ctx.moveTo(lerp(A[i],Q[i],q),lerp(A[i+1],Q[i+1],q));ctx.lineTo(lerp(A[c],Q[c],q),lerp(A[c+1],Q[c+1],q))}ctx.stroke()}
 ctx.fillStyle='#3a0d18';ctx.fillRect(rx,ry,rw,rh);const ix=rx+16*s,iy=ry+16*s,iw=rw-32*s,ih=rh-32*s;ctx.fillStyle='#521222';ctx.fillRect(ix,iy,iw,ih);
 /* a gold lattice over the roof panel */
 ctx.strokeStyle='rgba(201,162,39,.28)';ctx.lineWidth=1.5;ctx.beginPath();const g=46*s;for(let d=-ih;d<iw;d+=g){ctx.moveTo(ix+Math.max(0,d),iy+Math.max(0,-d));ctx.lineTo(ix+Math.min(iw,d+ih),iy+Math.min(ih,ih-(d+ih-Math.min(iw,d+ih))));
  ctx.moveTo(ix+Math.min(iw,d+ih),iy+Math.max(0,d+ih-iw));ctx.lineTo(ix+Math.max(0,d),iy+Math.min(ih,d+ih))}ctx.stroke();
 ctx.strokeStyle='#c9a227';ctx.lineWidth=5;ctx.strokeRect(rx+3,ry+3,rw-6,rh-6);ctx.lineWidth=2.5;ctx.strokeRect(ix,iy,iw,ih);
 /* a glass dome over the gaming floor */
 const dx=rx+rw/2,dy=ry+rh*.79,dr=Math.min(rw,rh)*.13;ctx.fillStyle='#1d1216';ctx.beginPath();ctx.arc(dx,dy,dr+6,0,TAU);ctx.fill();
 ctx.fillStyle=night?'rgba(255,214,130,.8)':'#8fb4d6';ctx.beginPath();ctx.arc(dx,dy,dr,0,TAU);ctx.fill();ctx.strokeStyle='#c9a227';ctx.lineWidth=2;ctx.beginPath();
 for(let k=0;k<8;k++){const a2=k/8*TAU;ctx.moveTo(dx,dy);ctx.lineTo(dx+Math.cos(a2)*dr,dy+Math.sin(a2)*dr)}ctx.arc(dx,dy,dr*.5,0,TAU);ctx.moveTo(dx+dr,dy);ctx.arc(dx,dy,dr,0,TAU);ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.ellipse(dx-dr*.35,dy-dr*.35,dr*.28,dr*.14,-.7,0,TAU);ctx.fill();
 casCrown(rx+rw/2,ry+rh*.36,Math.min(1.3,rw/420));
 label('THE CROWN CASINO',rx+rw/2,ry+rh*.6,Math.min(46,rw/11),'#ffd23f');
 /* helipad */
 const hx=rx+rw-62*s,hy=ry+62*s,hr=40*s;ctx.fillStyle='#3a3a40';ctx.beginPath();ctx.arc(hx,hy,hr,0,TAU);ctx.fill();ctx.strokeStyle='#ffd23f';ctx.lineWidth=3;ctx.beginPath();ctx.arc(hx,hy,hr-5,0,TAU);ctx.stroke();
 ctx.fillStyle='#f4f1ea';ctx.fillRect(hx-14*s,hy-16*s,6*s,32*s);ctx.fillRect(hx+8*s,hy-16*s,6*s,32*s);ctx.fillRect(hx-8*s,hy-3*s,16*s,6*s);
 /* marquee bulbs round the roof edge, chasing */
 const step=24,per=2*(rw+rh),nb=Math.floor(per/step),ph=Math.floor(GT*6)%3;
 for(const on of[0,1]){ctx.fillStyle=on?(night?'#fff3b0':'#ffe58a'):'rgba(120,90,20,.8)';ctx.beginPath();
  for(let k=0;k<nb;k++){if(((k%3)===ph)!==!!on)continue;let d=k*step,x,y;if(d<rw){x=rx+d;y=ry+6}else if((d-=rw)<rh){x=rx+rw-6;y=ry+d}else if((d-=rh)<rw){x=rx+rw-d;y=ry+rh-6}else{d-=rw;x=rx+6;y=ry+rh-d}ctx.moveTo(x+3,y);ctx.arc(x,y,3,0,TAU)}ctx.fill()}
 ctx.restore()}
{const _db=drawB;drawB=function(b){if(b.shell&&b.cas){casShell(b);return}return _db(b)}}

/* ================= Dec 18: the volcano easter egg =================
   Walk up to the crater rim on foot (outside a mission) and press E: Dez jumps in, and instead of the lava
   he lands in a hidden chamber under the volcano where Charles lives. He talks, patches him up and,
   the first time, gives him a reward. The stone steps at the back go back up to the rim.
   The chamber sits in the dark space beside the shop rooms, so nothing in the open world changes. */
const VEGG={ph:'',t:0,in:false,from:null,charles:null,ready:true,talking:false,first:false,lastT:0,cd:0};
const VCH={x:PSR.x+240,y:PSR.y+1180,w:880,h:700};VCH.cx=VCH.x+VCH.w/2;
VCH.fl={x0:VCH.x+40,x1:VCH.x+VCH.w-40,y0:VCH.y+150,y1:VCH.y+VCH.h-10};
VCH.land={x:VCH.cx,y:VCH.y+470};VCH.ch={x:VCH.cx-60,y:VCH.y+262};VCH.exitY=VCH.y+VCH.h-55;
/* carve the chamber floor out of the dark (same kind of floor as the shop rooms) */
{const i0=Math.floor(VCH.fl.x0/MS),i1=Math.floor((VCH.fl.x1-1)/MS),j0=Math.floor(VCH.fl.y0/MS),j1=Math.floor((VCH.fl.y1-1)/MS);
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(i>=0&&j>=0&&i<MW&&j<MH)TERR[j*MW+i]=1|32768}
const chIn=(x,y,pad)=>{pad=pad||0;return x>VCH.x-pad&&x<VCH.x+VCH.w+pad&&y>VCH.y-pad&&y<VCH.y+VCH.h+pad};
EGG_LIST.push({id:'charles',n:'Charles under the volcano',hint:"Some say the volcano isn't as empty as it looks",cash:2000});
Object.assign(CAST,{Charles:{ink:1,tag:'#ff7a2a',skin:'#e3b48c',eye:'#b8741a',brow:'#7a2a14',hair:'#c0461e',hs:'pony',top:'jacket',col:'#ff7a2a',jacket:'#2b2b30',lash:1,earring:'#ffb238',lip:'#b0503a',jaw:.86,fem:1,ph:3.3}});
const VCH_LOOK={shirt:'#2b2b30',hair:'#c0461e',skin:'#e3b48c',hs:'long'};
/* the viewing ledge on the rim, on the side the observatory road comes up */
function vRim(){const V=VOLC,D=obsDoor(),a=Math.atan2(D.y-V.y,D.x-V.x);return{x:V.x+Math.cos(a)*640,y:V.y+Math.sin(a)*640,a}}
function vCanJump(){return state==='play'&&P.alive&&!P.car&&!P.room&&!VEGG.ph&&!VEGG.in&&!CUT.on&&!TALK.on&&!(M&&M.act)&&!mapOpen&&!menu&&hyp(P.x-VOLC.x,P.y-VOLC.y)<680}
function vFollowers(to){if(typeof FRED!=='undefined'&&FRED&&!FRED.rm&&!FRED.inCar&&FRED.st==='follow'){FRED.x=to.x+26;FRED.y=to.y+20}}
function vJump(){const V=VOLC;VEGG.ph='jump';VEGG.t=0;VEGG.from={x:P.x,y:P.y};const a=Math.atan2(V.y-P.y,V.x-P.x);VEGG.to={x:V.x-Math.cos(a)*120,y:V.y-Math.sin(a)*120};P.vx=P.vy=0;sfx('whoosh')}
function vLand(){P.x=VCH.land.x;P.y=VCH.land.y;P.vx=P.vy=0;P.a=-PI/2;cam.x=P.x;cam.y=P.y;VEGG.in=true;heat=0;vFollowers(P);
 if(!VEGG.charles||VEGG.charles.rm){VEGG.charles=mkPed(VCH.ch.x,VCH.ch.y,{npc:true,keep:true,shopkeep:1,kname:'CHARLES',st:'idle',...VCH_LOOK,a:PI/2})}
 VEGG.ready=true;sfx('punch',.6);shake=Math.max(shake,6);for(let i=0;i<14;i++)part(P.x+R(-14,14),P.y+R(-8,10),R(-70,70),R(-50,40),R(.4,.8),R(2,4),'#5a4a44','dust');
 banner={t:'The chamber under the volcano',life:2.6,d:1}}
function vLeave(){VEGG.ph='out';VEGG.t=0;sfx('door')}
function vOut(){const r=vRim();P.x=r.x+Math.cos(r.a)*20;P.y=r.y+Math.sin(r.a)*20;P.a=r.a;P.vx=P.vy=0;cam.x=P.x;cam.y=P.y;vFollowers(P);vClear()}
function vClear(){VEGG.in=false;VEGG.talking=false;if(VEGG.charles){VEGG.charles.rm=true;VEGG.charles=null}}
const VCH_FIRST=[['Charles',"Took you long enough. Most people just stare at the lava and go home.",'smirk'],
 ['Dez',"I jumped into a volcano. Why am I not dead?",'shock'],
 ['Charles',"Because you jumped into MY volcano. The lava's only on top. Welcome to the chamber.",'smile'],
 ['Charles',"I'm Charles. Yes, Charles. And you're Dez Halloran. Everyone on the Fire Coast knows that face.",'smirk'],
 ['Dez',"You live down here?",''],
 ['Charles',"No rent, no neighbours, and the floor's always warm. The cops won't follow you here either.",'smile'],
 ['Charles',"Every fool brave enough to jump gets a gift. Here. You look like you need it.",'smile'],
 ['Charles',"The steps at the back go up to the rim. Drop in any time.",'smile']];
const VCH_AGAIN=[[['Charles',"Back again? Sit down before you fall down. There, patched up.",'smile']],
 [['Charles',"Still alive, Dez? Good. The kettle's always on.",'smile']],
 [['Charles',"You keep jumping in here and people will start talking. Here, have a rest.",'smirk']],
 [['Charles',"The lava's been grumpy all week. You're welcome to hide out while it settles.",'']]];
function vTalk(){const first=!EGG.found.has('charles');VEGG.first=first;VEGG.talking=true;VEGG.ready=false;
 TALK.on=true;TALK.lines=first?VCH_FIRST:pick(VCH_AGAIN);TALK.i=0;TALK.t=0;TALK.cine=null;TALK.ct=0;if(VEGG.charles)VEGG.charles.a=Math.atan2(P.y-VEGG.charles.y,P.x-VEGG.charles.x)}
function vTalkDone(){VEGG.talking=false;P.hp=P.maxHp||100;if(VEGG.first){P.ar=Math.max(P.ar||0,100);eggFound('charles')}else toast('Charles patched you up','#ff9a5a')}
function vTick(dt){dt=Math.min(.1,Math.max(0,+dt||0));if(state!=='play')return;
 if(VEGG.ph==='jump'){VEGG.t+=dt;const f=clamp(VEGG.t/1.1,0,1),e=f*f;P.x=lerp(VEGG.from.x,VEGG.to.x,e);P.y=lerp(VEGG.from.y,VEGG.to.y,e);P.vx=P.vy=0;
  if(Math.random()<dt*30)part(P.x+R(-10,10),P.y+R(-10,10),R(-40,40),R(-40,40),.5,R(3,5),Math.random()<.5?'#ffb02e':'#ff6a1a','ember');
  if(VEGG.t>=1.6){VEGG.ph='in';VEGG.t=0;vLand()}return}
 if(VEGG.ph==='in'){VEGG.t+=dt;if(VEGG.t>=.9)VEGG.ph='';return}
 if(VEGG.ph==='out'){VEGG.t+=dt;if(VEGG.t>=.5){vOut();VEGG.ph='back';VEGG.t=0}return}
 if(VEGG.ph==='back'){VEGG.t+=dt;if(VEGG.t>=.6)VEGG.ph='';return}
 /* safety: standing in the chamber without knowing it, or carried out of it some other way */
 if(!VEGG.in&&P.alive&&!P.car&&chIn(P.x,P.y)){VEGG.in=true;if(!VEGG.charles)VEGG.charles=mkPed(VCH.ch.x,VCH.ch.y,{npc:true,keep:true,shopkeep:1,kname:'CHARLES',st:'idle',...VCH_LOOK,a:PI/2})}
 if(VEGG.in&&(!chIn(P.x,P.y,200)||P.car)){vClear();return}
 if(!VEGG.in)return;if(EGG.gull&&EGG.gull.length)EGG.gull.length=0;const C=VEGG.charles;
 if(C){C.x=VCH.ch.x;C.y=VCH.ch.y;C.st='idle';C.vx=C.vy=0;C.hp=100}
 if(VEGG.talking&&!TALK.on)vTalkDone();
 if(C&&!TALK.on&&P.alive){const d=hyp(P.x-C.x,P.y-C.y);if(d>170)VEGG.ready=true;else if(VEGG.ready&&d<72)vTalk()}
 if(P.alive&&!TALK.on&&P.y>VCH.exitY&&Math.abs(P.x-VCH.cx)<75)vLeave()}
{const _u=update;update=function(dt){const r=_u(dt);try{vTick(dt)}catch(e){}return r}}
{const _pu=playerUpd;playerUpd=function(dt){if(VEGG.ph)return;return _pu.apply(this,arguments)}}
{const _hu=hurt;hurt=function(){if(VEGG.ph)return;return _hu.apply(this,arguments)}}
{const _ee=enterExit;enterExit=function(){if(vCanJump()){vJump();return}if(VEGG.in&&!VEGG.ph&&P.alive&&!TALK.on&&!P.car&&P.y>VCH.exitY-90&&Math.abs(P.x-VCH.cx)<110){vLeave();return}return _ee.apply(this,arguments)}}
{const _in=inside;inside=function(){return _in()||(state==='play'&&(VEGG.in||VEGG.ph==='jump'))}}
{const _ca=coldAt;coldAt=function(x,y){if(chIn(x,y,40))return 0;return _ca(x,y)}}
{const _rn=regionName;regionName=function(x,y){if(chIn(x,y,300))return'Under the volcano';return _rn(x,y)}}
/* the chamber is lit by its own lava: no night tint, rain or lightning down here */
{const _r=render;render=function(){if(!VEGG.in)return _r.apply(this,arguments);const d=dark,wr=WX.rain,wf=WX.flash,ws=WX.snow;dark=0;WX.rain=0;WX.flash=0;WX.snow=0;try{return _r.apply(this,arguments)}finally{dark=d;WX.rain=wr;WX.flash=wf;WX.snow=ws}}}
/* solid furniture: a bookshelf, an armchair, a little table and a bed */
let VCH_BUILT=false;
function chBuild(){if(VCH_BUILT)return;VCH_BUILT=true;const f=(x,y,w,h,deco)=>{const b=addB(x,y,w,h,.02,'#3a2a24',deco,'');b.indoor=1;b.chm=1;return b};
 f(VCH.x+60,VCH.y+150,160,34,'chshelf');f(VCH.cx-250,VCH.y+200,56,56,'chchair');f(VCH.cx-170,VCH.y+215,70,50,'chtable');f(VCH.x+VCH.w-210,VCH.y+160,130,70,'chbed')}
{const _u=update;update=function(dt){const r=_u(dt);if(!VCH_BUILT&&state==='play')try{chBuild()}catch(e){}return r}}
{const _di=drawIndoor;drawIndoor=function(b){const d=b.deco;
 if(d==='chshelf'){ctx.fillStyle='#4a2e1e';ctx.fillRect(b.x,b.y,b.w,b.h);const cols=['#c0461e','#3d5a80','#ffb238','#6a8a5a','#8a3a5a','#e9e2d0'];for(let i=0;i<14;i++){ctx.fillStyle=cols[i%cols.length];ctx.fillRect(b.x+6+i*10.8,b.y+5,8,b.h-10)}ctx.strokeStyle='#2a180e';ctx.lineWidth=2;ctx.strokeRect(b.x,b.y,b.w,b.h);return}
 if(d==='chchair'){ctx.fillStyle='#7a2a1e';rrect(ctx,b.x,b.y,b.w,b.h,10);ctx.fill();ctx.fillStyle='#a23a28';rrect(ctx,b.x+9,b.y+12,b.w-18,b.h-18,7);ctx.fill();ctx.fillStyle='#e8c26a';ctx.fillRect(b.x+14,b.y+20,12,10);return}
 if(d==='chtable'){ctx.fillStyle='#5a3a24';rrect(ctx,b.x,b.y,b.w,b.h,6);ctx.fill();ctx.fillStyle='#2a2a30';circ(b.x+22,b.y+24,9);ctx.fillStyle='#d8d2c4';circ(b.x+48,b.y+18,5);circ(b.x+50,b.y+34,5);
  ctx.fillStyle=`rgba(255,255,255,${.25+.15*Math.sin(GT*3)})`;circ(b.x+22,b.y+12-((GT*12)%10),3);return}
 if(d==='chbed'){ctx.fillStyle='#3a2a24';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.fillStyle='#e9e2d0';ctx.fillRect(b.x+8,b.y+8,30,b.h-16);ctx.fillStyle='#c0461e';ctx.fillRect(b.x+42,b.y+6,b.w-48,b.h-12);ctx.fillStyle='#ffb238';for(let i=0;i<4;i++)ctx.fillRect(b.x+50+i*20,b.y+6,6,b.h-12);return}
 return _di(b)}}
/* the cave itself, drawn under people: basalt floor with glowing cracks, the lava river, crystals and the steps up */
function chDraw(){if(!vis(VCH.cx,VCH.y+VCH.h/2,VCH.w))return;const F=VCH.fl,t=GT;ctx.save();
 /* rock all round */
 ctx.fillStyle='#120c0b';ctx.fillRect(VCH.x-60,VCH.y-60,VCH.w+120,VCH.h+120);
 /* lava river along the back */
 let gr=ctx.createLinearGradient(0,VCH.y+40,0,VCH.y+125);gr.addColorStop(0,'#7a1f0c');gr.addColorStop(.5,'#ffb02e');gr.addColorStop(1,'#7a1f0c');ctx.fillStyle=gr;ctx.fillRect(VCH.x+20,VCH.y+44,VCH.w-40,78);
 ctx.fillStyle='rgba(50,16,8,.6)';for(let i=0;i<16;i++){const L=VCH.w-80,x=VCH.x+40+((h2(i,7,31)*L+t*(22+h2(i,8,31)*14))%L),y=VCH.y+56+h2(i,9,31)*52,rx=10+h2(i,10,31)*22,ry=4+h2(i,11,31)*6;ctx.beginPath();ctx.ellipse(x,y,rx,ry,h2(i,12,31)-.5,0,TAU);ctx.fill()}
 ctx.fillStyle=`rgba(255,240,170,${.35+.15*Math.sin(t*2.3)})`;for(let i=0;i<6;i++){const L=VCH.w-80,x=VCH.x+40+((h2(i,13,31)*L+t*30)%L);circ(x,VCH.y+66+h2(i,14,31)*40,3)}
 /* floor */
 ctx.fillStyle='#2a201d';ctx.fillRect(F.x0,F.y0,F.x1-F.x0,F.y1-F.y0);
 gr=ctx.createLinearGradient(0,F.y0,0,F.y0+260);gr.addColorStop(0,`rgba(255,120,40,${.32+.06*Math.sin(t*1.7)})`);gr.addColorStop(1,'rgba(255,120,40,0)');ctx.fillStyle=gr;ctx.fillRect(F.x0,F.y0,F.x1-F.x0,260);
 ctx.lineCap='round';for(let i=0;i<18;i++){const x=F.x0+40+h2(i,1,77)*(F.x1-F.x0-80),y=F.y0+120+h2(i,2,77)*(F.y1-F.y0-220),a=h2(i,3,77)*TAU,l=24+h2(i,4,77)*40;
  ctx.strokeStyle=`rgba(255,${120+Math.round(60*h2(i,5,77))},40,${.35+.25*Math.sin(t*2+i)})`;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.5+6);ctx.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);ctx.stroke()}
 /* rug under the living corner */
 ctx.fillStyle='#5a1e2a';rrect(ctx,VCH.cx-290,VCH.y+180,280,130,14);ctx.fill();ctx.strokeStyle='#ffb238';ctx.lineWidth=3;rrect(ctx,VCH.cx-280,VCH.y+190,260,110,10);ctx.stroke();
 /* jagged rock rim around the floor */
 ctx.fillStyle='#3a2c28';for(let i=0;i<40;i++){const u=i/40;for(const[x,y,nx,ny]of[[F.x0+u*(F.x1-F.x0),F.y1,0,1],[F.x0,F.y0+u*(F.y1-F.y0),-1,0],[F.x1,F.y0+u*(F.y1-F.y0),1,0]]){const s=8+h2(i,nx+2,ny+5)*12;ctx.beginPath();ctx.moveTo(x-s*.7*(ny?1:0)-s*.3*(nx?0:0),y-s*.7*(nx?1:0));ctx.lineTo(x+nx*s*.2-(ny?s*.7:0),y+ny*s*.2-(nx?s*.7:0));ctx.lineTo(x+nx*s*.2+(ny?s*.7:0),y+ny*s*.2+(nx?s*.7:0));ctx.closePath();ctx.fill()}}
 /* glowing crystals in the corners */
 for(const[x,y,c]of[[F.x0+30,F.y1-40,'#ff7a2a'],[F.x1-36,F.y1-50,'#ffb238'],[F.x1-30,F.y0+120,'#ff5a3a'],[F.x0+24,F.y0+220,'#ffb238']]){ctx.fillStyle=c;ctx.globalAlpha=.25+.1*Math.sin(t*2+x);circ(x,y,26);ctx.globalAlpha=1;
  for(let k=0;k<4;k++){const a=-PI/2+(k-1.5)*.45;ctx.beginPath();ctx.moveTo(x+Math.cos(a+1.4)*5,y+Math.sin(a+1.4)*5);ctx.lineTo(x+Math.cos(a)*22,y+Math.sin(a)*22);ctx.lineTo(x+Math.cos(a-1.4)*5,y+Math.sin(a-1.4)*5);ctx.closePath();ctx.fill()}}
 /* lanterns hanging from the roof */
 for(const x of[VCH.cx-120,VCH.cx+180]){const y=VCH.y+330,g2=ctx.createRadialGradient(x,y,0,x,y,90);g2.addColorStop(0,`rgba(255,200,110,${.22+.04*Math.sin(t*3+x)})`);g2.addColorStop(1,'rgba(255,200,110,0)');ctx.fillStyle=g2;circ(x,y,90);ctx.fillStyle='#ffd27a';circ(x,y,5);ctx.strokeStyle='#3a2c28';ctx.lineWidth=2;ctx.strokeRect(x-6,y-6,12,12)}
 /* the steps up to the rim */
 const sx=VCH.cx-70,sy=VCH.exitY-35;for(let k=0;k<5;k++){ctx.fillStyle=k%2?'#5a4a44':'#6a5a52';ctx.fillRect(sx+k*4,sy+k*9,140-k*8,9)}
 ctx.fillStyle='#ffd27a';ctx.font='700 13px Barlow,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('UP TO THE RIM',VCH.cx,sy-14);
 ctx.restore()}
/* on the rim: a little viewing ledge with a broken rail and a sign */
function vRimDraw(){const r=vRim();if(!vis(r.x,r.y,200))return;ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.a+PI/2);
 ctx.fillStyle='#5a4a44';rrect(ctx,-60,-30,120,60,8);ctx.fill();ctx.strokeStyle='#c9a227';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-58,-28);ctx.lineTo(-14,-28);ctx.moveTo(14,-28);ctx.lineTo(58,-28);ctx.stroke();
 ctx.fillStyle='#e9e2d0';ctx.fillRect(28,-6,40,22);ctx.fillStyle='#b3261e';ctx.font='800 7px Barlow,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText("DON'T",48,0);ctx.fillText('JUMP',48,9);ctx.restore()}
{const _dr=drawRoads;drawRoads=function(){_dr.apply(this,arguments);if(state==='play'||state==='paused')try{chDraw();vRimDraw()}catch(e){}}}
/* the prompt over Dez's head on the rim */
{const _da=eggsDrawAir;eggsDrawAir=function(){_da.apply(this,arguments);try{
 let txt='';if(vCanJump())txt=TOUCH?'Tap E: jump in':'E: jump into the crater';else if(state==='play'&&P.car&&!(M&&M.act)&&hyp(P.car.x-VOLC.x,P.car.y-VOLC.y)<700)txt='Get out to jump in';
 else if(state==='play'&&VEGG.in&&!VEGG.ph&&!TALK.on&&P.y>VCH.exitY-90&&Math.abs(P.x-VCH.cx)<110)txt='Walk up the steps';
 if(!txt)return;const x=P.car?P.car.x:P.x,y=(P.car?P.car.y:P.y)-34;ctx.save();ctx.font='700 13px Barlow,sans-serif';const w=ctx.measureText(txt).width+18;
 ctx.fillStyle='rgba(16,14,24,.82)';rrect(ctx,x-w/2,y-12,w,22,8);ctx.fill();ctx.fillStyle='#ffb238';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x,y);ctx.restore()}catch(e){}}}
/* the fall and the climb: an orange flash into black, then the chamber fades in */
{const _es=eggsScreen;eggsScreen=function(){_es.apply(this,arguments);if(!VEGG.ph||state!=='play')return;let a=0,c='0,0,0';
 if(VEGG.ph==='jump'){a=clamp((VEGG.t-.6)/.8,0,1);const o=clamp(1-Math.abs(VEGG.t-.9)/.5,0,1);if(o>0){ctx.fillStyle=`rgba(255,120,30,${o*.45})`;ctx.fillRect(0,0,W,H)}}
 else if(VEGG.ph==='in')a=1-clamp(VEGG.t/.9,0,1);else if(VEGG.ph==='out')a=clamp(VEGG.t/.5,0,1);else if(VEGG.ph==='back')a=1-clamp(VEGG.t/.6,0,1);
 if(a>0){ctx.fillStyle=`rgba(${c},${a})`;ctx.fillRect(0,0,W,H)}}}

/* ===== Dec 18 (later): Charles as in Eddy's other games: a very, very tall man who lurks in the dark
   and eats off a fork. The cave goes dark, lit only by the lava, the lanterns and Dez's own patch of light. ===== */
CAST.Charles={ink:1,tag:'#ff7a2a',skin:'#d8c3ab',eye:'#ffb238',brow:'#1a1412',hair:'#1a1412',hs:'slick',top:'jacket',col:'#ff7a2a',jacket:'#1b1b22',jaw:1.08,ph:3.3};
Object.assign(VCH_LOOK,{shirt:'#1b1b22',hair:'#1a1412',skin:'#d8c3ab',hs:'buzz'});
VCH_FIRST.splice(0,VCH_FIRST.length,
 ['Charles',"Took you long enough. Most people just stare at the lava and go home.",'smirk'],
 ['Dez',"I jumped into a volcano. Why am I not dead? And why are you so TALL?",'shock'],
 ['Charles',"The lava's only on top. And I've always been this tall. Mind your neck looking up.",'smile'],
 ['Charles',"I'm Charles. I live down here in the dark, mostly eating.",'smirk'],
 ['Dez',"Eating what?",''],
 ['Charles',"Meatballs. Always on a fork. Fingers are for people with no manners.",'smile'],
 ['Charles',"No rent, no neighbours, and the cops won't follow you down here.",'smile'],
 ['Charles',"Every fool brave enough to jump gets a gift. Here. You look like you need it.",'smile'],
 ['Charles',"The steps at the back go up to the rim. Drop in any time.",'smile']);
VCH_AGAIN.splice(0,VCH_AGAIN.length,
 [['Charles',"Back again? Have a meatball. There, patched up.",'smile']],
 [['Charles',"Still alive, Dez? Good. Mind my fork.",'smirk']],
 [['Charles',"I can see the whole cave from up here. You looked hurt. Better now?",'smile']],
 [['Charles',"The dark keeps me company. So do the meatballs. Rest a bit.",'']]);
/* the little ped is only there to stand in for him: draw the giant instead */
{const _dp=drawPed;drawPed=function(p){if(p&&VEGG.charles&&p===VEGG.charles)return;return _dp.apply(this,arguments)}}
function chGiant(){const C=VEGG.charles;if(!C||!VEGG.in||!vis(C.x,C.y-300,400))return;const z=WMX.a/DPR||1,top=vy0+26/z,Ht=clamp(C.y-top,240,560),u=Ht,t=GT;
 const talk=TALK.on&&VEGG.talking,ph=t*1.5,e=talk?0:(1-Math.cos(ph))/2,up=Math.sin(ph)>0,sw=Math.sin(t*.8)*u*.004;
 ctx.save();ctx.translate(C.x,C.y);ctx.lineCap='round';ctx.lineJoin='round';
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(u*.02,u*.01,u*.1,u*.03,0,0,TAU);ctx.fill();
 /* legs and shoes */
 ctx.strokeStyle='#24242c';ctx.lineWidth=u*.034;ctx.beginPath();ctx.moveTo(-u*.026,-u*.47);ctx.lineTo(-u*.03,-u*.012);ctx.moveTo(u*.026,-u*.47);ctx.lineTo(u*.03,-u*.012);ctx.stroke();
 ctx.fillStyle='#0d0d10';ctx.beginPath();ctx.ellipse(-u*.04,0,u*.03,u*.012,0,0,TAU);ctx.ellipse(u*.04,0,u*.03,u*.012,0,0,TAU);ctx.fill();
 ctx.translate(sw,0);
 /* long coat */
 ctx.fillStyle='#1b1b22';ctx.beginPath();ctx.moveTo(-u*.066,-u*.82);ctx.lineTo(u*.066,-u*.82);ctx.lineTo(u*.058,-u*.42);ctx.lineTo(-u*.058,-u*.42);ctx.closePath();ctx.fill();
 ctx.strokeStyle='#33333d';ctx.lineWidth=u*.006;ctx.beginPath();ctx.moveTo(0,-u*.81);ctx.lineTo(0,-u*.43);ctx.moveTo(-u*.03,-u*.82);ctx.lineTo(0,-u*.74);ctx.lineTo(u*.03,-u*.82);ctx.stroke();
 ctx.fillStyle='#ff7a2a';ctx.fillRect(-u*.004,-u*.8,u*.008,u*.05);
 /* neck and head */
 ctx.fillStyle='#d8c3ab';ctx.fillRect(-u*.012,-u*.85,u*.024,u*.04);ctx.beginPath();ctx.ellipse(0,-u*.885,u*.036,u*.046,0,0,TAU);ctx.fill();
 ctx.fillStyle='#1a1412';ctx.beginPath();ctx.ellipse(0,-u*.912,u*.04,u*.026,0,PI,TAU);ctx.fill();ctx.fillRect(-u*.04,-u*.915,u*.01,u*.025);ctx.fillRect(u*.03,-u*.915,u*.01,u*.025);
 const chew=talk?Math.abs(Math.sin(t*9))*u*.006:(!up&&e>.6?Math.abs(Math.sin(t*12))*u*.005:0);ctx.fillStyle='#5a2a20';ctx.fillRect(-u*.012,-u*.862,u*.024,u*.003+chew);
 /* left arm holds the plate */
 const pl={x:-u*.085,y:-u*.6};ctx.strokeStyle='#1b1b22';ctx.lineWidth=u*.022;ctx.beginPath();ctx.moveTo(-u*.062,-u*.8);ctx.lineTo(-u*.09,-u*.68);ctx.lineTo(pl.x+u*.02,pl.y);ctx.stroke();
 ctx.fillStyle='#e9e2d0';ctx.beginPath();ctx.ellipse(pl.x,pl.y,u*.05,u*.014,0,0,TAU);ctx.fill();ctx.fillStyle='#7a3a1e';for(const[dx,dy]of[[-.02,-.008],[.004,-.01],[.024,-.006]]){circ(pl.x+dx*u,pl.y+dy*u,u*.009)}
 /* right arm brings the fork from the plate up to his mouth */
 const hx=lerp(pl.x+u*.03,u*.02,e),hy=lerp(pl.y-u*.02,-u*.835,e),ex=lerp(u*.09,u*.1,e),ey=lerp(-u*.64,-u*.72,e);
 ctx.strokeStyle='#1b1b22';ctx.beginPath();ctx.moveTo(u*.062,-u*.8);ctx.lineTo(ex,ey);ctx.lineTo(hx,hy);ctx.stroke();ctx.fillStyle='#d8c3ab';circ(hx,hy,u*.012);
 const fa=lerp(-PI*.85,-PI*.62,e),fl=u*.07,fx=hx+Math.cos(fa)*fl,fy=hy+Math.sin(fa)*fl;ctx.strokeStyle='#c8ccd4';ctx.lineWidth=u*.006;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(fx,fy);
 const nx=-Math.sin(fa),ny=Math.cos(fa);for(let k=-1.5;k<=1.5;k++){const bx=fx+nx*k*u*.006,by=fy+ny*k*u*.006;ctx.moveTo(bx,by);ctx.lineTo(bx+Math.cos(fa)*u*.022,by+Math.sin(fa)*u*.022)}ctx.stroke();
 if(talk||up||e<.5){ctx.fillStyle='#7a3a1e';circ(fx+Math.cos(fa)*u*.018,fy+Math.sin(fa)*u*.018,u*.011)}
 ctx.restore();VEGG.eye={x:C.x+sw,y:C.y-u*.89,d:u*.015,r:u*.006}}
{const _da=eggsDrawAir;eggsDrawAir=function(){try{if(state==='play'||state==='paused')chGiant()}catch(e){}return _da.apply(this,arguments)}}
/* the dark: a layer with holes cut for each light */
let VDK=null;
function chDark(){if(!VEGG.in||!VEGG.eye&&!VEGG.charles)return;const a=WMX.a/DPR||1,S=(x,y)=>[(WMX.a*x+WMX.e)/DPR,(WMX.a*y+WMX.f)/DPR];
 if(!VDK){VDK=document.createElement('canvas')}if(VDK.width!==W||VDK.height!==H){VDK.width=W;VDK.height=H}const g=VDK.getContext('2d');if(!g)return;
 g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.fillStyle='rgba(4,2,6,.82)';g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';
 const hole=(x,y,r,s)=>{const[p,q]=S(x,y),R2=r*a;const gr=g.createRadialGradient(p,q,0,p,q,R2);gr.addColorStop(0,`rgba(0,0,0,${s})`);gr.addColorStop(.55,`rgba(0,0,0,${s*.6})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(p-R2,q-R2,R2*2,R2*2)};
 const fl=.92+.08*Math.sin(GT*7)*Math.sin(GT*3.1);
 hole(P.x,P.y,190,fl);
 for(let i=0;i<7;i++)hole(VCH.x+80+i*(VCH.w-160)/6,VCH.y+84,130,.75);
 for(const x of[VCH.cx-120,VCH.cx+180])hole(x,VCH.y+330,120,.6);
 hole(VCH.cx,VCH.exitY-20,90,.5);
 if(VEGG.charles)hole(VEGG.charles.x,VEGG.charles.y-150,230,.28);
 ctx.drawImage(VDK,0,0,W,H);
 /* his eyes catch the lava light */
 const E=VEGG.eye;if(E){const k=.7+.3*Math.sin(GT*2.3);for(const s of[-1,1]){const[p,q]=S(E.x+s*E.d,E.y);ctx.fillStyle=`rgba(255,178,56,${.25*k})`;ctx.beginPath();ctx.arc(p,q,Math.max(3,E.r*a*3),0,TAU);ctx.fill();ctx.fillStyle=`rgba(255,220,140,${k})`;ctx.beginPath();ctx.arc(p,q,Math.max(1.2,E.r*a),0,TAU);ctx.fill()}}}
{const _es=eggsScreen;eggsScreen=function(){if(state==='play'||state==='paused')try{chDark()}catch(e){}return _es.apply(this,arguments)}}
