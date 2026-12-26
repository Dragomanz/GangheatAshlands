/* ================= farms33: the country houses are real =================
   The homesteads, lone houses, sheds, water tanks, wind pumps and wrecks along the country roads were only painted on the ground: cars drove
   straight through them. Here each one becomes a building you can bump into, square to the map like every other house.
   The ground keeps the yard, the fence and the drive (d11Place leaves the rest out once a homestead has a footprint list, H.fp). */
(function(){
'use strict';
if(typeof D11_HS==='undefined'||typeof addB!=='function'||typeof addRound!=='function'||typeof hitWorld!=='function'){console.warn('farms33: hooks missing');return}
const V=window.FARMS33={n:0,skip:0},QT=Math.PI/2,BAD=2|4|8|64|128|8192|16384|32768,RUST=['#7a4a2a','#8a3a2a','#5d6a72','#9a7a3a'];
/* some of them had ended up on a runway */
if(typeof AIRPORTS!=='undefined')for(const L of[D11_HS,typeof D11_WATER!=='undefined'?D11_WATER:[]])for(let i=L.length-1;i>=0;i--)if(AIRPORTS.some(A=>Math.abs(L[i].x-A.x)<760&&L[i].y>A.y-190&&L[i].y<A.y+300)){L.splice(i,1);V.air=(V.air||0)+1}
/* and a few on the site of the Crown Casino, which only goes up when you come near */
if(typeof floorPt==='function'&&typeof CAS!=='undefined')try{const F=floorPt();for(let i=D11_HS.length-1;i>=0;i--){const q=D11_HS[i];if(Math.abs(q.x-F.x)<470&&q.y>F.y-680&&q.y<F.y+360)D11_HS.splice(i,1)}}catch(e){}
/* nothing may stand on a road, in water, on something else or in the way of a ramp, a sign, a street light or a door */
const things=[...(typeof RAMPS!=='undefined'?RAMPS.map(r=>[r.x,r.y,70]):[]),...(window.I13&&I13.signs||[]).map(s=>[s.x,s.y,30]),...(window.LAMPS29&&LAMPS29.all||[]).map(o=>[o.x,o.y,20]),...ZONES.map(z=>[z.x+(z.w||0)/2,z.y+(z.h||0)/2,90]),
 ...(typeof STATIONS!=='undefined'?STATIONS.filter(S=>S.door).map(S=>[S.x,S.y,330]):[]),...(window.PLACES32?PLACES32.list.filter(p=>!p.ug).map(p=>[p.x,p.y,(p.r||p.R&&p.R.length===undefined&&p.R||260)+40]):[])].filter(q=>isFinite(q[0])&&isFinite(q[2]));
function free(x0,y0,x1,y1,m){for(let y=y0-m;y<=y1+m+.1;y+=Math.min(12,(y1-y0+2*m)/2))for(let x=x0-m;x<=x1+m+.1;x+=Math.min(12,(x1-x0+2*m)/2)){const t=tAt(x,y);if(!(t&1)||t&BAD||hitWorld(x,y,5))return false}
 for(const[x,y,r]of things)if(hyp(Math.max(x0-x,0,x-x1),Math.max(y0-y,0,y-y1))<r)return false;return true}
function box(H,x,y,w,h,hf,roof,deco,m=9){const x0=x-w/2,y0=y-h/2;if(!free(x0,y0,x0+w,y0+h,m)){V.skip++;return null}const s=sd;let b;try{b=addB(x0,y0,w,h,hf,roof,deco,'')}finally{sd=s}H.fp.push([x0,y0,x0+w,y0+h]);V.n++;return b}
function tank(H,x,y,r){if(!free(x-r,y-r,x+r,y+r,4)){V.skip++;return}addRound({x,y,r,hf:.05,tiers:4,col:'#aeb6ba',n:'Water tank'});H.fp.push([x-r,y-r,x+r,y+r]);V.n++}
function mill(H,x,y,s){if(!window.BIG24||!BIG24.mills||!free(x-6,y-6,x+6,y+6,4))return;BIG24.mills.push({x,y,r:15,hf:.17,ph:s%7});V.n++}
/* a car that will not go anywhere any more */
function wreck(H,x,y,s){const up=h2(s,7,513)<.5,b=box(H,x,y,up?22:44,up?44:22,.028,RUST[s%4],'',3);if(b)b.d33=junk}
function junk(b){const x=b.x+b.w/2,y=b.y+b.h/2,on=typeof zIn==='function'&&zIn(x,y);try{const up=b.h>b.w,k=1+b.hf,body=b._r0||b.roof,face=(X,Y,f)=>{ctx.save();ctx.translate(X,Y);if(up)ctx.rotate(QT);f();ctx.restore()},v=(b.x*7+b.y*3|0)%5,X=cam.x+(x-cam.x)*k,Y=cam.y+(y-cam.y)*k;
 face(x+3,y+4,()=>{ctx.fillStyle='rgba(20,12,8,.32)';rrect(ctx,-23,-11,46,23,4);ctx.fill()});
 face(x,y,()=>{ctx.fillStyle='#231d1a';for(const u of[-14,12])for(const w of[-11.5,8.5])if((u+w+v|0)%3)ctx.fillRect(u-3,w,8,3.4);ctx.fillStyle=shade(body,-.32);rrect(ctx,-22,-10.5,44,21,4);ctx.fill();ctx.fillStyle=body;rrect(ctx,-21,-9.5,42,19,3.5);ctx.fill();
  ctx.fillStyle='rgba(96,48,22,.55)';ctx.fillRect(11,-9,8,7);ctx.fillRect(-20,2,6,6);ctx.strokeStyle='rgba(20,12,8,.45)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(9,-9);ctx.lineTo(9,9);ctx.moveTo(-13,-9);ctx.lineTo(-13,9);ctx.stroke()});
 face((x+X)/2,(y+Y)/2,()=>{ctx.fillStyle='#1d2226';rrect(ctx,-10,-8.4,18,16.8,3);ctx.fill()});
 face(X,Y,()=>{ctx.fillStyle=shade(body,.1);rrect(ctx,-6.5,-7.4,11,14.8,2.5);ctx.fill();ctx.fillStyle='rgba(96,48,22,.5)';ctx.fillRect(-4,-5+v,5,4)})}finally{if(typeof zOut==='function')zOut(on)}}
for(const H of D11_HS){const s=H.s,q=Math.round(H.ang/QT),an=q*QT,odd=!!(q&1),c=Math.round(Math.cos(an)),n=Math.round(Math.sin(an)),at=(dx,dy)=>[H.x+c*dx-n*dy,H.y+n*dx+c*dy],B=(dx,dy,w,h,...r)=>{const[x,y]=at(dx,dy);return box(H,x,y,odd?h:w,odd?w:h,...r)};
 H.an=an;H.fp=[];const roof=D11_ROOFS[s%D11_ROOFS.length];
 if(H.k==='home'){B(-46,-34,92,62,.05,roof,'house');B(74,36,112,70,.062,'#8d9396','shed');let p=at(-112,44);tank(H,p[0],p[1],15);p=at(-76,62);tank(H,p[0],p[1],11);p=at(122,-82);mill(H,p[0],p[1],s);if(h2(s,1,506)<.5){p=at(26,-84);wreck(H,p[0],p[1],s)}}
 else if(H.k==='house'){B(0,0,74,52,.05,roof,'house');if(h2(s,2,507)<.6){const p=at(56,34);tank(H,p[0],p[1],10)}}
 else if(H.k==='shed'){B(0,0,118,78,.062,h2(s,2,508)<.5?'#8d9396':'#a6553f','shed');if(h2(s,3,508)<.5){const p=at(96,46);wreck(H,p[0],p[1],s)}}
 else if(H.k==='tanks')for(let k=0;k<3;k++)tank(H,H.x+k*38-38,H.y+(k&1)*16,12+h2(s,k,509)*5);
 else if(H.k==='wreck')for(let k=0;k<3;k++)wreck(H,H.x+(k-1)*46+(h2(s,k,510)-.5)*12,H.y+(h2(s,k,511)-.5)*60,s+k)}
/* the water points at the end of the station tracks */
if(typeof D11_WATER!=='undefined')for(const W of D11_WATER){W.fp=[];tank(W,W.x+34,W.y-16,13);mill(W,W.x-26,W.y-22,W.s)}
/* the parked cars and road trains at the mine, the prison, the station and the roadhouses: ask the painters where they are, then park real ones */
if(window.BIG24&&BIG24.pcar&&BIG24.roadTrain){const rec=[],no=()=>({addColorStop(){},width:0}),fake=new Proxy({},{get:(t,k)=>k==='rec33'?rec:typeof k==='string'?no:undefined,set:()=>true}),SP=new Map();if(window.LOST33)LOST33.add(()=>{SP.clear()});
 for(const p of BIG24.places)if(p.paint)try{p.paint(fake,{x:p.x0-50,y:p.y0-50,w:p.x1-p.x0+100,h:p.y1-p.y0+100})}catch(e){}
 const spr=o=>{const k=[o.t,o.col,o.L,o.W,o.n].join();let c=SP.get(k);if(c)return c;const l=o.t==='car'?o.L+12:o.n*134+82,w=o.t==='car'?o.W+12:46,mk=d=>{const q=document.createElement('canvas');q.width=l*2;q.height=w*2;const g=q.getContext('2d');g.own33=1;g.scale(2,2);if(o.t==='car')BIG24.pcar(g,l/2,w/2,0,o.col,o.L,o.W);else BIG24.roadTrain(g,l-6,w/2,0,o.col,o.n);if(d){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(16,14,20,.5)';g.fillRect(0,0,l,w)}return q};c={l,w,top:mk(0),side:mk(1)};SP.set(k,c);return c};
 function parked(b){const o=b.o,s=spr(o),on=typeof zIn==='function'&&zIn(o.x,o.y);try{const cx=o.t==='car'?o.x:o.x-Math.cos(o.a)*(s.l/2-6),cy=o.t==='car'?o.y:o.y-Math.sin(o.a)*(s.l/2-6);for(const[f,q]of[[0,s.side],[.5,s.side],[1,s.top]]){const k=1+b.hf*f;ctx.save();ctx.translate(cam.x+(cx-cam.x)*k,cam.y+(cy-cam.y)*k);ctx.rotate(o.a);ctx.drawImage(q,-s.l/2,-s.w/2,s.l,s.w);ctx.restore()}}finally{if(typeof zOut==='function')zOut(on)}}
 BIG24.solid=new Set();V.parked=0;for(const o of rec){const l=o.t==='car'?o.L:o.n*134+68,w=o.t==='car'?o.W:30,c=Math.abs(Math.cos(o.a))>.5,cx=o.t==='car'?o.x:o.x-Math.cos(o.a)*l/2,cy=o.t==='car'?o.y:o.y-Math.sin(o.a)*l/2,W=c?l:w,H=c?w:l;if(Math.min(Math.abs(Math.cos(o.a)),Math.abs(Math.sin(o.a)))>.05||hitWorld(cx,cy,Math.min(W,H)/2))continue;const s=sd;let b;try{b=addB(cx-W/2,cy-H/2,W,H,o.t==='car'?.022:.05,o.col,'','')}finally{sd=s}if(!b)continue;b.o=o;b.d33=parked;b.own33=1;BIG24.solid.add(Math.round(o.x)+','+Math.round(o.y));V.parked++}}
console.log('farms33: '+(V.parked||0)+' parked, '+(V.air||0)+' off the runways');
console.log('farms33: '+V.n+' real country buildings, '+V.skip+' left out');
})();
