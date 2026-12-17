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
