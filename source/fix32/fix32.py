#!/usr/bin/env python3
"""v2.4: run after ../fix31/fix31.py and before side28/fast28.py:
     python3 fix32.py ../../index.html [out.html]
   Small changes inside the engine (each must match exactly once, or was made already), then the *32.js scripts are put in
   just before </body>. Running it again replaces them."""
import re,sys,os
here=os.path.dirname(os.path.abspath(__file__));src=sys.argv[1];out=sys.argv[2] if len(sys.argv)>2 else src
h=open(src,encoding='utf-8',newline='').read()
def rep(a,b,n=1):
    global h
    if a in b and h.count(b)==n:return
    if h.count(a)==n:h=h.replace(a,b)
    else:assert h.count(a)==0 and h.count(b)>=n,(h.count(a),h.count(b),a[:100])
# the deck of the supply ferry (Last Ferry) is not water, wherever she is
# a crop field (and the sheep on it) only where the whole square is free: they used to lie across railways, lanes and creeks
rep("function d11Paddocks(g,x0,y0,w,h){","const FLD32=new Map();function field32(i,j){const k=i*4096+j;let v=FLD32.get(k);if(v===undefined){v=true;for(let y=j*260-6;y<=j*260+266&&v;y+=16)for(let x=i*260-6;x<=i*260+266;x+=16)if(!(tAt(x,y)&1)||tAt(x,y)&(2|8|64|128|8192|16384)){v=false;break}if(v)for(let q=0;q<=12&&v;q++){const u=q/12*440;for(const[x,y]of[[u,0],[u,440],[0,u],[440,u]])if(!(tAt(i*260-90+x,j*260-90+y)&1)&&!(tAt(i*260-90+x,j*260-90+y)&8)){v=false;break}}FLD32.set(k,v)}return v}\nfunction d11Paddocks(g,x0,y0,w,h){")
rep("if(!(q&1)||(q&2))ok=false}if(!ok)continue;","if(!(q&1)||(q&2))ok=false}if(!ok||!field32(i,j))continue;")
rep("if(!(T0(cx+a,cy+b)&1)||(T0(cx+a,cy+b)&2))ok=false;if(!ok)continue;","if(!(T0(cx+a,cy+b)&1)||(T0(cx+a,cy+b)&2))ok=false;if(!ok||!field32(i,j))continue;")
# Rusty and Monty ran at you in a straight line and stayed behind any corner in between: now they follow your footsteps when they are held up
rep("if(typeof eggsDrawGround==='function'){const _g=eggsDrawGround;eggsDrawGround=function(){_g.apply(this,arguments);try{if(!M||!M.a4dogs)return;",
"""/* heel32: the player's last footsteps, and the way back to them for a friend who got stuck */
const STEP32=[];
function heel32(f,v){return function(p,dt){const inC=p.inCar;
  const L=STEP32[STEP32.length-1];if(P.car){STEP32.length=0}else if(!L||hyp(P.x-L[0],P.y-L[1])>26){if(L&&hyp(P.x-L[0],P.y-L[1])>160)STEP32.length=0;STEP32.push([P.x,P.y]);if(STEP32.length>90)STEP32.shift()}
  if((P.car&&!p.task)||inC||(p.dog&&(SIC.t||(sneaking()&&!p.task)))){p.hw=0;p.hi=-1;p.hx=undefined;return f(p,dt)}
  /* set down inside a wall by a jump or a fast trip */if(!p.task&&solidB(p.x,p.y)&&!solidB(P.x,P.y)){p.iw=(p.iw||0)+dt;if(p.iw>.4){p.iw=0;const a=P.a+PI+(p.dog?.5:-.5),x=P.x+Math.cos(a)*24,y=P.y+Math.sin(a)*24,ok=!solidB(x,y)&&!inWaterAt(x,y);p.x=ok?x:P.x;p.y=ok?y:P.y;p.hi=-1;p.hw=0;p.hx=p.x;p.hy=p.y;return}}else p.iw=0;
  if(p.hi>=0){const c=STEP32[p.hi];if(!c||hyp(P.x-p.x,P.y-p.y)<34){p.hi=-1;p.hw=0;p.hx=p.x;p.hy=p.y}
   else{const d=hyp(c[0]-p.x,c[1]-p.y),s=v*dt;p.a+=ad(p.a,Math.atan2(c[1]-p.y,c[0]-p.x))*Math.min(1,dt*10);if(d<=s){p.x=c[0];p.y=c[1];p.hi++}else{p.x+=(c[0]-p.x)/d*s;p.y+=(c[1]-p.y)/d*s}p.ph=(p.ph||0)+s*(p.dog?.22:.16);p.bark=Math.max(0,(p.bark||0)-dt);return}}
  f(p,dt);if(p.hx===undefined){p.hx=p.x;p.hy=p.y;p.hw=0}
  p.hw=(p.hw||0)+dt;if(p.hw<.8)return;const mv=hyp(p.x-p.hx,p.y-p.hy),T=p.task||P,d=hyp(T.x-p.x,T.y-p.y);p.hw=0;p.hx=p.x;p.hy=p.y;
  if(d<(p.task?12:64)||mv>34)return;
  if(p.task&&(d<150||d>1400)){p.x=T.x;p.y=T.y;return}
  let b=-1,bd=700;for(let k=0;k<STEP32.length;k++){const q=hyp(STEP32[k][0]-p.x,STEP32[k][1]-p.y);if(q<bd){bd=q;b=k}}
  if(b>=0)p.hi=b;else{const q=nearestLand(P.x-Math.cos(P.a)*28,P.y-Math.sin(P.a)*28,120);p.x=q.x;p.y=q.y}}}
rustyUpd=heel32(rustyUpd,235);montyUpd=heel32(montyUpd,210);
if(typeof eggsDrawGround==='function'){const _g=eggsDrawGround;eggsDrawGround=function(){_g.apply(this,arguments);try{if(!M||!M.a4dogs)return;""")
# an airport lies on level ground: the raised hills were drawn over the runways, and two airports had none to see
rep("EL[k]=e*ss(1,5,D[k])*(.42+.58*ss(.4,4.5,DR[k]))}","EL[k]=e*ss(1,5,D[k])*(.42+.58*ss(.4,4.5,DR[k]));for(const A of AIRPORTS){const q=hyp(Math.max(Math.abs(x-A.x)-850,0),Math.max(Math.abs(y-A.y)-340,0));if(q<900)EL[k]*=ss(0,900,q)}}\n for(const d of decor)if(d.t==='helipad'||d.t==='bay'||d.t==='lines'){const f=d.t==='helipad'?420:330,r=f+520;for(let j=Math.max(0,Math.floor((d.y-r)/ELS));j<=Math.min(ELH-1,(d.y+r)/ELS);j++)for(let i=Math.max(0,Math.floor((d.x-r)/ELS));i<=Math.min(ELW-1,(d.x+r)/ELS);i++)EL[j*ELW+i]*=ss(0,520,Math.max(Math.abs(i*ELS-d.x),Math.abs(j*ELS-d.y))-f)}")
# a town's helipad looks for a free spot: houses stood on the edge of it
rep("for(const s of[1,-1]){const cx=N.x+ux*2*140+px*s*(HWW/2+170),cy=N.y+uy*2*140+py*s*(HWW/2+170);let ok=true;","for(const[k7,s,o7]of[2,-2,3,-3,5,-5].flatMap(k=>[170,240].flatMap(o=>[[k,1,o],[k,-1,o]]))){const cx=N.x+ux*k7*140+px*s*(HWW/2+o7),cy=N.y+uy*k7*140+py*s*(HWW/2+o7);let ok=true;query(cx,cy,200,o=>{if(o.k==='b'?cx+112>o.x&&cx-112<o.x+o.w&&cy+112>o.y&&cy-112<o.y+o.h:o.k==='t'&&hyp(o.x-cx,o.y-cy)<115+(o.r||0))ok=false});if(!ok)continue;")
# the hut beside a city helipad stands clear of the painted ring
rep("BB(200,200,90,80,.05,'#c9ccd2','','HELI')","BB(218,214,74,66,.05,'#c9ccd2','','HELI')")
# no lone tree grows out of a helipad or a runway
rep("function bioTreeSkip(x,y,r){","function bioTreeSkip(x,y,r){const F=bioTreeSkip.pads||(bioTreeSkip.pads=decor.filter(d=>d.t==='helipad'));for(const d of F)if(hyp(x-d.x,y-d.y)<118)return true;for(const A of AIRPORTS)if(Math.abs(x-A.x)<620&&Math.abs(y-A.y)<112)return true;")
rep("(typeof trailAt==='function'&&trailAt(x,y)))continue;if((t&32)&&r>.06)continue;","(typeof trailAt==='function'&&trailAt(x,y))||bioTreeSkip(x,y,0))continue;if((t&32)&&r>.06)continue;")
# which building stands in front: only the height counted, so a tall one behind was painted over the roof of the one before it
rep("tall.sort(byHf);","tall.sort(byHf);frontOrder(tall);")
rep("const RVB=[],RTALL=[],byHf=","""/* frontOrder: the camera looks straight down from above cam. Of two buildings, the one on the camera's side of a line between them is in front.
   Boxes stacked on each other keep their order by height. */
const FO=[];
function frontOrder(L){const n=L.length;if(n<2||n>700)return;const cx=cam.x,cy=cam.y;
 for(let i=0;i<n;i++){const b=L[i];let o=FO[i];if(!o)o=FO[i]={b:null,x0:0,y0:0,x1:0,y1:0,X0:0,Y0:0,X1:0,Y1:0,P:null,m:0,k:[]};o.b=b;o.m=0;o.k.length=0;
  if(b.k==='r'){o.x0=b.x-b.r;o.y0=b.y-b.r;o.x1=b.x+b.r;o.y1=b.y+b.r}else{o.x0=b.x;o.y0=b.y;o.x1=b.x+b.w;o.y1=b.y+b.h}o.P=b.k==='pb'&&!b.S31&&b.poly&&b.poly.length>2?b.poly:null;
  const s=1+(b.hf||0),a=cx+(o.x0-cx)*s,c=cy+(o.y0-cy)*s,d=cx+(o.x1-cx)*s,e=cy+(o.y1-cy)*s;o.X0=Math.min(o.x0,a);o.Y0=Math.min(o.y0,c);o.X1=Math.max(o.x1,d);o.Y1=Math.max(o.y1,e)}
 /* 1: A lies in front of B, -1: behind it, 0: neither can hide the other, 2: they stand on each other */
 const poly=o=>o.P||[[o.x0,o.y0],[o.x1,o.y0],[o.x1,o.y1],[o.x0,o.y1]];
 const cut=(A,B)=>{/* bit 1: a side of A with B beyond it and the camera on A's side; bit 2: the same with the camera on B's side */const Q=poly(A),R=poly(B),m=Q.length;let ar=0,v=0;for(let i=0;i<m;i++){const p=Q[i],q=Q[(i+1)%m];ar+=p[0]*q[1]-q[0]*p[1]}const sg=ar>0?1:-1;
  for(let i=0;i<m;i++){const p=Q[i],q=Q[(i+1)%m],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l<.5)continue;const nx=(q[1]-p[1])/l*sg,ny=-(q[0]-p[0])/l*sg;let ok=true;for(const r of R)if((r[0]-p[0])*nx+(r[1]-p[1])*ny<-1.5){ok=false;break}if(ok)v|=(cx-p[0])*nx+(cy-p[1])*ny>0?2:1}return v};
 const rel=(A,B)=>{if(!A.P&&!B.P){let v=0;if(B.x0>=A.x1-1.5)v|=cx>A.x1?2:1;if(B.x1<=A.x0+1.5)v|=cx<A.x0?2:1;if(B.y0>=A.y1-1.5)v|=cy>A.y1?2:1;if(B.y1<=A.y0+1.5)v|=cy<A.y0?2:1;
   if(!v)return 2;/* between two boxes with a gap, a camera in the gap sees both */if(v===2){let w=0;if(A.x0>=B.x1-1.5)w|=cx>B.x1?1:0;if(A.x1<=B.x0+1.5)w|=cx<B.x0?1:0;if(A.y0>=B.y1-1.5)w|=cy>B.y1?1:0;if(A.y1<=B.y0+1.5)w|=cy<B.y0?1:0;if(w)return 0}return v===3?0:v===1?1:-1}
  const a=cut(A,B),b=cut(B,A),f=(a&1)|(b&2?1:0),g=(a&2?1:0)|(b&1);if(!a&&!b)return 2;return f&&g?0:f?1:-1};
 for(let i=0;i<n;i++){const A=FO[i];for(let j=i+1;j<n;j++){const B=FO[j];if(A.X0>B.X1||A.X1<B.X0||A.Y0>B.Y1||A.Y1<B.Y0)continue;const r=rel(A,B);if(r===1)A.k.push(j);else if(r===-1||r===2)B.k.push(i)}}
 let w=0;const go=i=>{const o=FO[i];if(o.m)return;o.m=1;for(const j of o.k)go(j);L[w++]=o.b};for(let i=0;i<n;i++)go(i)}
const RVB=[],RTALL=[],byHf=""")
# while a street tile is still being painted: pavement and blocks in plain colours on the ground that is already there
rep("drawRoadsQuick=function(x0,y0,S){const q=rqBuild(x0,y0,S);ctx.save();ctx.beginPath();ctx.rect(x0,y0,S,S);ctx.clip();ctx.lineCap='round';ctx.lineJoin='round';",
"""drawRoadsQuick=function(x0,y0,S){const q=rqBuild(x0,y0,S);ctx.save();ctx.beginPath();ctx.rect(x0,y0,S,S);ctx.clip();ctx.lineCap='round';ctx.lineJoin='round';
 for(const C of CITIES){const m=C.id==='pso'?1500:700;if(C.x0+C.w+m<x0||C.x0-m>x0+S||C.y0+C.h+m<y0||C.y0-m>y0+S)continue;
  for(const L of C.lots){if(L.x>x0+S||L.y>y0+S||L.x+LOT<x0||L.y+LOT<y0)continue;ctx.fillStyle='#d6ccb8';ctx.fillRect(L.x,L.y,LOT,LOT);ctx.fillStyle=L.g||'#b9b2a4';ctx.fillRect(L.x+SIDE,L.y+SIDE,LOT-2*SIDE,LOT-2*SIDE)}
  for(const L of SUPERS)if(L.C===C&&!(L.x>x0+S||L.y>y0+S||L.x+L.w<x0||L.y+L.h<y0)){ctx.fillStyle='#d6ccb8';ctx.fillRect(L.x,L.y,L.w,L.h);ctx.fillStyle=L.g||'#b9b2a4';ctx.fillRect(L.x+SIDE,L.y+SIDE,L.w-2*SIDE,L.h-2*SIDE)}break}""")
# the name boards of the big three float upright over their doors: they lay tilted on the ground and cut through the building
rep("x=cam.x+(x0-cam.x)*1.075,y=cam.y+(y0-cam.y)*1.075,t=q.z.n.toUpperCase();ctx.save();ctx.translate(x,y);ctx.rotate(f.x?-PI/2:0);","x=cam.x+(d.x-cam.x)*1.075,y=cam.y+(d.y-cam.y)*1.075,t=q.z.n.toUpperCase();ctx.save();ctx.translate(x,y);ctx.rotate(-(TURN33.a||0));ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(0,2,11,4,0,0,TAU);ctx.fill();ctx.translate(0,-44+Math.sin(GT*2.2+d.x)*3);ctx.fillStyle='#d9b25a';ctx.beginPath();ctx.moveTo(-8,8);ctx.lineTo(8,8);ctx.lineTo(0,22);ctx.closePath();ctx.fill();")
# short names on small roofs are written bigger: HELI read as NELI
rep("else if(b.label)label(b.label,mx2,my2,Math.min(20,rw/6),","else if(b.label)label(b.label,mx2,my2,lblSz32(b,rw),")
rep("function drawB(b){","function lblSz32(b,w){return Math.min(20,w/Math.max(3.5,Math.min(6,(b.label||'').length*.9)))}\nfunction drawB(b){")
# prison blocks and the Tin Creek Hotel had an empty board on the roof: their names are written on it
rep("if(dc==='stone'){if(T2)return;","if(dc==='stone'){if(T2){if(b.label)label(b.label,mx2,my2,lblSz32(b,rw),'#fff');return}")
# trees never stand inside a house, whichever of the two came first
rep("trees.push(t);gAdd(t,x-t.cr,y-t.cr,t.cr*2,t.cr*2);rAdd(t,x-t.cr,y-t.cr,t.cr*2,t.cr*2);return t}","if(TIN32(x,y))return t;trees.push(t);gAdd(t,x-t.cr,y-t.cr,t.cr*2,t.cr*2);rAdd(t,x-t.cr,y-t.cr,t.cr*2,t.cr*2);return t}")
rep("function addT(x,y,kind){","""function TIN32(x,y){const l=GRID.get(Math.floor(y/CELL)*GWC+Math.floor(x/CELL));if(l)for(const o of l)if(o.k==='b'&&x>o.x&&x<o.x+o.w&&y>o.y&&y<o.y+o.h)return true;return false}
function tFree32(b){let D=null;query(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)/2,o=>{if(o.k==='t'&&!o.mount&&!o.fount&&o.x>b.x&&o.x<b.x+b.w&&o.y>b.y&&o.y<b.y+b.h)(D||(D=[])).push(o)});if(!D)return;
 for(const t of D){const i=trees.indexOf(t);if(i>=0)trees.splice(i,1);for(const[G,S,N]of[[GRID,CELL,GWC],[RGRID,RC,RWC]])for(let j=Math.floor((t.y-t.cr)/S);j<=Math.floor((t.y+t.cr)/S);j++)for(let k=Math.floor((t.x-t.cr)/S);k<=Math.floor((t.x+t.cr)/S);k++){const l=G.get(j*N+k),q=l?l.indexOf(t):-1;if(q>=0)l.splice(q,1)}}}
function addT(x,y,kind){""")
rep("buildings.push(b);gAdd(b,x,y,w,h);rAdd(b,x,y,w,h);return b}","tFree32(b);buildings.push(b);gAdd(b,x,y,w,h);rAdd(b,x,y,w,h);return b}")
# no suburban house squeezed against an airport terminal
rep("if(ok)query(cx,cy,60,o=>{if(o.k==='b'&&cx>o.x-w/2-14","if(ok)for(const A of AIRPORTS)if(Math.abs(cx-A.x)<240&&cy>A.y-60&&cy<A.y+290)ok=false;\n  if(ok)query(cx,cy,60,o=>{if(o.k==='b'&&cx>o.x-w/2-14")
# the seas by their place on the coast
rep("if(vv<30)return'Coral Sea';if(vv>118&&uu>130&&uu<170)return'Wren Strait';if(vv>110)return'Southern Ocean';","if(vv<30||vv<72&&uu>120)return'Coral Sea';if(vv>118&&uu>130&&uu<170)return'Wren Strait';if(vv>110||vv>92&&uu>=40&&uu<150)return'Southern Ocean';")
# Tin Creek lies on the salt lake, and the salt was painted over its street, ruins and cemetery
rep("if(!BIG.err){BIG.err=1;console.warn('big24 paint',e)}}};","""if(!BIG.err){BIG.err=1;console.warn('big24 paint',e)}}};
{const _pf=paintFeat,S=SALTF,R=Math.max(S.rx,S.ry)*1.1,on=(a,b,c,d)=>a<S.x+R&&c>S.x-R&&b<S.y+R&&d>S.y-R;paintFeat=function(g,x0,y0,w,h,det){_pf.apply(this,arguments);if(!det||!on(x0,y0,x0+w,y0+h))return;try{const T={x:x0,y:y0,w,h};
 for(const Tk of BIG.tracks)if(on(Tk.x0,Tk.y0,Tk.x1,Tk.y1)&&Tk.x1>x0&&Tk.x0<x0+w&&Tk.y1>y0&&Tk.y0<y0+h){g.save();dirt(g,Tk.pts,Tk.w);g.restore()}
 for(const P of BIG.places)if(P.paint&&P.id==='ghost'&&P.x1+700>x0&&P.x0-700<x0+w&&P.y1+700>y0&&P.y0-700<y0+h){g.save();g.fillStyle='rgba(176,140,102,.62)';g.fill(blobPath((P.x0+P.x1)/2,(P.y0+P.y1)/2,(P.x1-P.x0)*.56,(P.y1-P.y0)*.56,201,.08));P.paint(g,T);g.restore()}}catch(e){if(!BIG.err){BIG.err=1;console.warn('big24 salt',e)}}}}""")
rep("if(!EIM.roofs||!(dc===''||dc==='ac'||dc==='house'||dc==='shed'))return null;","if(!EIM.roofs||!(dc===''||dc==='ac'||dc==='house'||dc==='shed')||window.LOOK32&&LOOK32.ghost&&LOOK32.ghost(b))return null;")
# the corner of the big map where the indoor rooms are hidden showed as a dark patch: it takes the colour of the sea around it, and ends with the map
rep("const[c,d]=mp(vx,vy);ctx.fillStyle=SEA_MAP;","const[c,d]=mp(vx,vy);ctx.fillStyle=window.sea32?sea32():SEA_MAP;")
rep("const[a,b]=mp(PSR.x-1400,PSR.y-1400);ctx.fillStyle=SEA_MAP;ctx.fillRect(a,b,(PSR.w+2800)*sc,(PSR.h+2800)*sc)","const[a,b]=mp(PSR.x-1400,PSR.y-1400),a2=Math.max(a,ox),y2=Math.min(b+(PSR.h+2800)*sc,oy+WH*sc);ctx.fillStyle=window.sea32?sea32():SEA_MAP;ctx.fillRect(a2,b,a+(PSR.w+2800)*sc-a2,y2-b)")
# New Game and Delete save kept the surf records you had beaten, so their prizes could never be won again
rep("const KEYS=['gangheat_ashlands_hunt','gangheat_ashlands_surf','gangheat_ashlands_surfbest',","const KEYS=['gangheat_ashlands_hunt','gangheat_ashlands_surf','gangheat_ashlands_surfbest','gangheat_ashlands_surf32',")
rep("if(S){S.own=[];S.eq=null}if(window.STAM","if(S){S.own=[];S.eq=null}if(window.SURF32)SURF32.rec={};if(window.STAM")
# the coach let you out in the middle of the traffic: it sets you down on the pavement
rep("P.x=d.x+o.x*30;P.y=d.y+o.y*30;P.car=null;","{let k=30;while(k>-20&&tAt(d.x+o.x*k,d.y+o.y*k)&2)k-=5;const ok=!solidB(d.x+o.x*(k-8),d.y+o.y*(k-8));P.x=d.x+o.x*(ok?k-8:k);P.y=d.y+o.y*(ok?k-8:k)}P.car=null;")
# a trip or a jump that ends on a doorstep does not open that door's menu again by itself (the airport menu came straight back after a flight)
rep("P.sprayCd=Math.max(0,P.sprayCd-dt);const entry=z!==P.inZone;","P.sprayCd=Math.max(0,P.sprayCd-dt);const far32=P.zx32!==undefined&&!P.room&&hyp(P.x-P.zx32,P.y-P.zy32)>1500;P.zx32=P.x;P.zy32=P.y;const entry=z!==P.inZone&&!(far32&&z&&/^(coach|station|airport|heli|rhbus)$/.test(z.t));")
# ---- hills ----
# The raised ground is painted after the flat roads, so what was painted flat on a hill vanished under it: stunt ramps, skid marks, knocked-over street lights, lay-bys.
# And what is drawn with no lift slides about on the hillside: costumed people, bullets, sparks, smoke, headlights, police lights, the GPS beacon.
rep("function render(){fpsTick();","""const lift32=(x,y)=>typeof GGH!=='undefined'&&!P.room?1+gz(x,y):1,lx32=(x,y)=>cam.x+(x-cam.x)*lift32(x,y),ly32=(x,y)=>cam.y+(y-cam.y)*lift32(x,y),mv32=(x,y)=>ctx.translate(lx32(x,y),ly32(x,y)),UP32={};
function up32(q){const k=lift32(q.x,q.y);if(k<1.0015)return q;const u=UP32;u.type=q.type;u.col=q.col;u.vx=q.vx;u.vy=q.vy;u.size=q.size;u.life=q.life;u.max=q.max;u.x=cam.x+(q.x-cam.x)*k;u.y=cam.y+(q.y-cam.y)*k;return u}
let HID32=null;/* painted things on raised ground */
function onHill32(){for(const r of RAMPS)if(vis(r.x,r.y,80)){const on=typeof GGH!=='undefined'&&zIn(r.x,r.y);RAMP32(r);if(typeof GGH!=='undefined')zOut(on)}
 if(skids.length){ctx.strokeStyle='rgba(20,20,24,.32)';ctx.lineWidth=3;ctx.beginPath();for(const s of skids)if(vis(s[0],s[1],20)){const k=lift32(s[0],s[1]),x=cam.x*(1-k),y=cam.y*(1-k);ctx.moveTo(x+s[0]*k,y+s[1]*k);ctx.lineTo(x+s[2]*k,y+s[3]*k)}ctx.stroke()}if(typeof LAMPS29!=='undefined')LAMPS29.ground();
 if(typeof GGH!=='undefined'&&GGH.on&&!P.room){const nw=performance.now();if(!HID32||nw-HID32.t>2500||HID32.n!==decor.length){HID32=decor.filter(d=>elev(d.x,d.y)>1.5);HID32.t=nw;HID32.n=decor.length}for(const d of HID32)if(vis(d.x,d.y,d.w&&d.w>LOT?d.w+200:LOT)){const on=zIn(d.x,d.y);try{drawDecor(d)}finally{zOut(on)}}}}
function render(){fpsTick();""")
rep("for(const r of RAMPS)if(vis(r.x,r.y,80)){ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.a);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(-20,-28,52,62);","if(typeof GGH==='undefined'||!GGH.on)onHill32()}\nfunction RAMP32(r){{ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.a);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(-20,-28,52,62);")
i=h.index("\n if(skids.length){ctx.strokeStyle='rgba(20,20,24,.32)';ctx.lineWidth=3;ctx.beginPath();for(const s of skids)if(vis(s[0],s[1],20)){ctx.moveTo(s[0],s[1]);");j=h.index("if(typeof LAMPS29!=='undefined')LAMPS29.ground()}",i);assert j-i<300;h=h[:i]+"}"+h[j+len("if(typeof LAMPS29!=='undefined')LAMPS29.ground()}"):]
rep("{const _dr=drawRoads;drawRoads=function(){_dr();ggRelief();","{const _dr=drawRoads;drawRoads=function(){_dr();ggRelief();if(GGH.on)onHill32();")
rep("for(const b of bullets){ctx.moveTo(b.px,b.py);ctx.lineTo(b.x,b.y)}ctx.stroke();","for(const b of bullets){const k=lift32(b.x,b.y),x=cam.x*(1-k),y=cam.y*(1-k);ctx.moveTo(x+b.px*k,y+b.py*k);ctx.lineTo(x+b.x*k,y+b.y*k)}ctx.stroke();")
rep("for(const q of parts){if(q.type==='smoke'||!vis(q.x,q.y,40))continue;const f=q.life/q.max;","for(const q0 of parts){if(q0.type==='smoke'||!vis(q0.x,q0.y,40))continue;const q=up32(q0),f=q.life/q.max;")
rep("for(const q of parts){if(q.type!=='smoke'||!vis(q.x,q.y,40))continue;const f=q.life/q.max;","for(const q0 of parts){if(q0.type!=='smoke'||!vis(q0.x,q0.y,40))continue;const q=up32(q0),f=q.life/q.max;")
rep("ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.drawImage(BEAM,c.l/2-2,-60,180,120);","ctx.save();mv32(c.x,c.y);ctx.rotate(c.a);ctx.drawImage(BEAM,c.l/2-2,-60,180,120);")
rep("ctx.drawImage(Math.floor(GT*8)%2?GW_RED:GW_BLUE,c.x-45,c.y-45,90,90);","ctx.drawImage(Math.floor(GT*8)%2?GW_RED:GW_BLUE,lx32(c.x,c.y)-45,ly32(c.x,c.y)-45,90,90);")
rep("ctx.drawImage(GW_FIRE,q.x-40,q.y-40,80,80);","ctx.drawImage(GW_FIRE,lx32(q.x,q.y)-40,ly32(q.x,q.y)-40,80,80);")
rep("ctx.drawImage(GW_LAMP,S.x-110,S.y-110,220,220);","ctx.drawImage(GW_LAMP,lx32(S.x,S.y)-110,ly32(S.x,S.y)-110,220,220);")
rep("for(const s of I13.signs){if(!vis(s.x,s.y,60))continue;","for(const s of I13.signs){if(!vis(s.x,s.y,140))continue;const z32=zIn(s.x,s.y);")
rep("otext(s.name.toUpperCase(),s.x,s.y+22,'#e9f3ec',3)}}}","otext(s.name.toUpperCase(),s.x,s.y+22,'#e9f3ec',3)}zOut(z32)}}")
rep("ctx.moveTo(L[0].x,L[0].y);for(const q of L)ctx.lineTo(q.x,q.y);ctx.stroke()}","ctx.moveTo(lx32(L[0].x,L[0].y),ly32(L[0].x,L[0].y));for(const q of L)ctx.lineTo(lx32(q.x,q.y),ly32(q.x,q.y));ctx.stroke()}")
rep("let PKG=null;function inPkFoot(x,y){","let PKG=null;window.inPkFoot=inPkFoot;function inPkFoot(x,y){")
# the lighthouse lamp turns at the top of the tower, not at its foot
rep("{ctx.drawImage(GW_WHITE,o.x-60,o.y-60,120,120);ctx.save();ctx.translate(o.x,o.y);ctx.rotate(GT*1.4);ctx.drawImage(BEAM,0,-120,700,240);ctx.restore()}","{const k=(1+(o.hf||0))*lift32(o.x,o.y),X=cam.x+(o.x-cam.x)*k,Y=cam.y+(o.y-cam.y)*k;ctx.drawImage(GW_WHITE,X-60,Y-60,120,120);ctx.save();ctx.translate(X,Y);ctx.rotate(GT*1.4);ctx.drawImage(BEAM,0,-120,700,240);ctx.restore()}")
rep("drawBeacon(R.T.x,R.T.y,","drawBeacon(lx32(R.T.x,R.T.y),ly32(R.T.x,R.T.y),")
# farm roads: every road was drawn whole, one after the other, so each round end lay across the road it met. First all the verges, then all the seal; the dashes stop before a crossing
i=h.index(" for(const r of RURP){if(r.x1<vx0-80||r.x0>vx1+80||r.y1<vy0-80||r.y0>vy1+80)continue;ctx.beginPath();ctx.moveTo(r.A.x,r.A.y);ctx.lineTo(r.B.x,r.B.y);ctx.lineWidth=RUR+14;")
j=h.index("ctx.setLineDash([26,30]);ctx.lineWidth=2;ctx.strokeStyle='rgba(240,240,230,.55)';ctx.stroke();ctx.setLineDash([])}\n",i);assert j-i<900,(j-i)
j=h.index("\n",j);h=h[:i]+""" {const RV=RURP.filter(r=>!(r.x1<vx0-80||r.x0>vx1+80||r.y1<vy0-80||r.y0>vy1+80));if(RV.length){ctx.beginPath();for(const r of RV){ctx.moveTo(r.A.x,r.A.y);ctx.lineTo(r.B.x,r.B.y)}ctx.lineWidth=RUR+14;ctx.strokeStyle='#a39579';ctx.stroke();ctx.lineWidth=RUR;ctx.strokeStyle=pats().chip;ctx.stroke();
  for(const r of RV)ggWear(ctx,r._trk||(r._trk=ggTrackPath([[r.A.x,r.A.y],[r.B.x,r.B.y]],[-RLANE-6,-RLANE+6,RLANE-6,RLANE+6])),6);
  ctx.setLineDash([26,30]);ctx.lineWidth=2;ctx.strokeStyle='rgba(240,240,230,.55)';ctx.beginPath();for(const r of RV){const L=hyp(r.B.x-r.A.x,r.B.y-r.A.y)||1,ux=(r.B.x-r.A.x)/L,uy=(r.B.y-r.A.y)/L,cut=n=>n.e&&n.e.length>2?RUR/2+16:0,a=cut(r.A),b=cut(r.B);if(a+b>L-20)continue;ctx.moveTo(r.A.x+ux*a,r.A.y+uy*a);ctx.lineTo(r.B.x-ux*b,r.B.y-uy*b)}ctx.stroke();ctx.setLineDash([])}}"""+h[j:]
# country houses are real buildings now (cities33/farms33.js): the ground keeps only the yard, the fence, the drive and the trees
i=h.index("function d11Place(g,H){");j=h.index("function* d11LandG(",i);assert 2000<j-i<4500,(j-i);d=h[i:j]
def dr(a,b,n=1):
    global d
    assert d.count(a)==n,(d.count(a),a);d=d.replace(a,b)
dr("function d11Place(g,H){const s=H.s,","function d11Place(g,H){const R=H.fp,ang=R?H.an:H.ang,clear=(x,y)=>!R||!R.some(b=>x>b[0]-20&&x<b[2]+20&&y>b[1]-20&&y<b[3]+20),s=H.s,")
dr("g.save();g.translate(H.x,H.y);g.rotate(H.ang);g.fillStyle=yard;g.fillRect(-150,-115,300,230);","g.save();g.translate(H.x,H.y);g.rotate(ang);g.fillStyle=yard;g.fillRect(-150,-115,300,230);")
dr("const P=(dx,dy)=>[H.x+Math.cos(H.ang)*dx-Math.sin(H.ang)*dy,H.y+Math.sin(H.ang)*dx+Math.cos(H.ang)*dy];","const P=(dx,dy)=>[H.x+Math.cos(ang)*dx-Math.sin(ang)*dy,H.y+Math.sin(ang)*dx+Math.cos(ang)*dy];let q;if(!R){")
dr("  let q=P(-40,-30);","  q=P(-40,-30);")
dr("d11Mill(g,q[0],q[1],s);\n","d11Mill(g,q[0],q[1],s)}\n")
dr("if(h2(s,k,504)<.6)d11Tree(","if(h2(s,k,504)<.6&&clear(t[0],t[1]))d11Tree(")
dr("if(h2(s,1,506)<.5){q=P(10,-75);","if(!R&&h2(s,1,506)<.5){q=P(10,-75);")
dr("g.rotate(H.ang);g.fillRect(-70,-55,140,110);g.restore();d11Roof(","g.rotate(ang);g.fillRect(-70,-55,140,110);g.restore();if(!R)d11Roof(")
dr("if(h2(s,2,507)<.6)d11Tank(","if(!R&&h2(s,2,507)<.6)d11Tank(")
dr("if(h2(s,3,507)<.7)d11Tree(g,H.x-55,H.y+40,","if(h2(s,3,507)<.7&&clear(H.x-55,H.y+40))d11Tree(g,H.x-55,H.y+40,")
dr("if(H.k==='shed'){d11Roof(","if(H.k==='shed'){if(R){g.save();g.translate(H.x,H.y);g.rotate(ang);g.fillStyle=yard;g.fillRect(-84,-62,190,136);g.restore();return}d11Roof(")
dr("if(H.k==='tanks'){for(","if(H.k==='tanks'){if(R){g.fillStyle=yard;g.beginPath();g.ellipse(H.x,H.y+8,88,46,0,0,TAU);g.fill();return}for(")
dr("g.fill();for(let k=0;k<3;k++)d11Wreck(","g.fill();if(!R)for(let k=0;k<3;k++)d11Wreck(")
h=h[:i]+d+h[j:]
rep("d11Tank(g,W.x+30,W.y-14,13);d11Mill(g,W.x-26,W.y-18,W.s)}}","if(!W.fp){d11Tank(g,W.x+30,W.y-14,13);d11Mill(g,W.x-26,W.y-18,W.s)}}}")
# the night (lookb32.js) is laid over the world here, below the prompts, the HUD, the map and the cutscenes
rep(" if(state==='title'&&TCAM.fade>0){ctx.fillStyle="," if(window.LOOK32&&LOOK32.veil)LOOK32.veil();\n if(state==='title'&&TCAM.fade>0){ctx.fillStyle=")
# tall forest trees: the shadow lies the way every other shadow lies, has the outline of a crown and hangs on its trunk
rep("ctx.beginPath();for(const[t,,b]of V){const o=t[3]*190;ctx.moveTo(b[0]+o+t[2],b[1]+o*1.15);ctx.ellipse(b[0]+o,b[1]+o*1.15,t[2],t[2]*.86,.5,0,TAU)}ctx.fill()}","ctx.beginPath();for(const[t,,b]of V){const x=b[0]+sunX*t[3]*1.15,y=b[1]+(sunY+30)*t[3]*1.15,p=t[4]==='pine',n=p?11:9,R=t[2]*(p?1:.94),l=Math.hypot(x-b[0],y-b[1])||1,nx=-(y-b[1])/l*4,ny=(x-b[0])/l*4;ctx.moveTo(b[0]-nx,b[1]-ny);ctx.lineTo(b[0]+nx,b[1]+ny);ctx.lineTo(x+nx,y+ny);ctx.lineTo(x-nx,y-ny);ctx.closePath();for(let j=0;j<=n;j++){const a=t[6]+j*TAU/n,q=a-Math.PI/n,m=p?.62:1.12;if(!j)ctx.moveTo(x+Math.cos(a)*R,y+Math.sin(a)*R);else ctx.quadraticCurveTo(x+Math.cos(q)*R*m,y+Math.sin(q)*R*m,x+Math.cos(a)*R,y+Math.sin(a)*R)}}ctx.fill()}")
# a bridge touches the ground at both ends, and so does its shadow: it bellied out over both banks like two big discs
rep("ctx.beginPath();ctx.moveTo(b.x1+sunX*.6,b.y1+sunY*.6+4);ctx.lineTo(b.x2+sunX*.6,b.y2+sunY*.6+4);ctx.lineWidth=b.w+16;ctx.strokeStyle='rgba(0,0,0,.3)';ctx.stroke();","{const q=Math.min(70,L*.3)/L,ox=sunX*.3,oy=sunY*.3+4,X=f=>lerp(b.x1,b.x2,f),Y=f=>lerp(b.y1,b.y2,f),nx=-(b.y2-b.y1)/L*(b.w/2+8),ny=(b.x2-b.x1)/L*(b.w/2+8);ctx.beginPath();[[0,0],[q,1],[1-q,1],[1,0]].forEach(([f,o],i)=>ctx[i?'lineTo':'moveTo'](X(f)+ox*o+nx,Y(f)+oy*o+ny));[[1,0],[1-q,1],[q,1],[0,0]].forEach(([f,o])=>ctx.lineTo(X(f)+ox*o-nx,Y(f)+oy*o-ny));ctx.closePath();ctx.fillStyle='rgba(0,0,0,.3)';ctx.fill()}ctx.lineCap=b.sq32===undefined?(b.sq32=BRIDGES.some(o=>o!==b&&[[o.x1,o.y1],[o.x2,o.y2]].some(e=>hyp(e[0]-b.x1,e[1]-b.y1)<70||hyp(e[0]-b.x2,e[1]-b.y2)<70))?'round':'butt'):b.sq32;")
rep(" yield;/* farm roads: narrow chip seal */"," ctx.lineCap='round';yield;/* farm roads: narrow chip seal */")
# billabongs: one list of them all. They stay off roads, rivers and houses along their whole length, and no crowns grow over the water
rep("function d11Billabongs(g,x0,y0,w,h){for(const R of D11_RIV){","""let BILLA=null;const billa32=()=>{if(BILLA)return BILLA;BILLA=[];D11_RIV.forEach((R,i0)=>{const P=R.pts;for(let k=10;k<P.length-10;k+=12){if(h2(i0,k,641)>.22)continue;const[x,y,dx,dy]=P[k],sd=h2(i0,k,642)<.5?-1:1,o=sd*(R.w/2+170+h2(i0,k,643)*160),bx=x-dy*o,by=y+dx*o;if(!d11Free(bx,by,2|8|64|512|8192|16384))continue;
 const L=120+h2(i0,k,644)*110,an=Math.atan2(dy,dx),c=Math.cos(an),s=Math.sin(an);let ok=true;for(let a=1.12;a<=1.88&&ok;a+=.04)for(const e of[-44,0,44]){const u=Math.cos(Math.PI*a)*(L+e),v=sd*L*.4+Math.sin(Math.PI*a)*(L+e),X=bx+u*c-v*s,Y=by+u*s+v*c,t=tAt(X,Y);if(!(t&1)||t&(2|8|64|128|512|1024|8192|16384)){ok=false;break}}
 if(ok)BILLA.push({k:i0+'/'+k,x:bx,y:by,L,sd,c,s,r:L*1.4+60})}});return BILLA};
window.BILLA32={list:billa32,at(x,y,m){for(const b of billa32()){const X=x-b.x,Y=y-b.y;if(X>b.r+m||X<-b.r-m||Y>b.r+m||Y<-b.r-m)continue;const u=X*b.c+Y*b.s,v=-X*b.s+Y*b.c-b.sd*b.L*.4,d=Math.hypot(u,v);if(Math.abs(d-b.L)>26+m)continue;let a=Math.atan2(v,u);if(a<0)a+=TAU;if(a>Math.PI*1.13-m/b.L&&a<Math.PI*1.87+m/b.L)return true}return false}};
function d11Billabongs(g,x0,y0,w,h){for(const R of D11_RIV){""")
rep("if(!d11Free(bx,by,2|8|64|512|8192|16384))continue;const L=120+h2(i0,k,644)*110,an=Math.atan2(dy,dx);","if(!billa32().some(b=>b.k===i0+'/'+k))continue;const L=120+h2(i0,k,644)*110,an=Math.atan2(dy,dx);")
rep("function inRiver(x,y,r){","function inRiver(x,y,r){if(window.BILLA32&&BILLA32.at(x,y,r*.8))return true;")
rep("g.lineWidth=40;g.strokeStyle='#3f7d7a';g.stroke();g.lineWidth=14;g.strokeStyle='rgba(30,70,72,.5)';g.stroke();","g.lineWidth=46;g.strokeStyle='#6f7d45';g.stroke();g.lineWidth=40;g.strokeStyle='#2f7f97';g.stroke();g.lineWidth=16;g.strokeStyle='rgba(20,78,104,.55)';g.stroke();g.lineWidth=3;g.strokeStyle='rgba(225,245,250,.28)';g.beginPath();g.arc(0,sd*L*.4,L+9,Math.PI*1.3,Math.PI*1.42);g.stroke();g.beginPath();g.arc(0,sd*L*.4,L-8,Math.PI*1.55,Math.PI*1.68);g.stroke();")
# highway signs: houses out in the country are only built when you come near, so a sign checks its place once it comes into view
rep("function drawSigns(){if(cam.z<.45)return;for(const s of I13.signs){if(!vis(s.x,s.y,140))continue;","function drawSigns(){if(cam.z<.45)return;for(const s of I13.signs){if(!vis(s.x,s.y,140))continue;if(!s.k33&&window.LEVEL33&&LEVEL33.sign)LEVEL33.sign(s);")
# cloud shadows: soft at the edge, and they drift on instead of all jumping back every minute and a half
rep("const cs=1800,a0=Math.floor((vx0-900)/cs),a1=Math.floor((vx1+900)/cs),b0=Math.floor((vy0-900)/cs),b1=Math.floor((vy1+900)/cs),wx=GT*22,wy=GT*9;ctx.fillStyle=`rgba(20,30,40,${(.09+WX.rain*.05)*(1-dark/.35)})`;ctx.beginPath();","const cs=1800,wx=GT*22,wy=GT*9,a0=Math.floor((vx0-2600-wx)/cs),a1=Math.floor((vx1+800-wx)/cs),b0=Math.floor((vy0-2300-wy)/cs),b1=Math.floor((vy1+500-wy)/cs),ga=ctx.globalAlpha;ctx.globalAlpha=(.15+WX.rain*.07)*(1-dark/.35);")
rep("if(h2(i,j,91)>.45+WX.rain*.3)continue;const x=i*cs+h2(i,j,92)*cs+(wx%cs),y=j*cs+h2(i,j,93)*cs+(wy%cs);for(let k=0;k<4;k++){const ox=(h2(i,j,94+k)-.5)*360,oy=(h2(i,j,98+k)-.5)*200,r=140+h2(i,j,102+k)*180;ctx.moveTo(x+ox+r,y+oy);ctx.ellipse(x+ox,y+oy,r,r*.7,0,0,TAU)}}ctx.fill()}","if(h2(i,j,91)>.45+WX.rain*.3)continue;const x=i*cs+h2(i,j,92)*cs+wx,y=j*cs+h2(i,j,93)*cs+wy,w=780+h2(i,j,94)*520,h=w*(.56+h2(i,j,95)*.16);if(x+w/2<vx0||x-w/2>vx1||y+h/2<vy0||y-h/2>vy1)continue;ctx.drawImage(cloud32(Math.floor(h2(i,j,96)*4)),x-w/2,y-h/2,w,h)}ctx.globalAlpha=ga}")
rep("function* drawRoadsStaticG(){","""const CLOUD32=[];function cloud32(v){let c=CLOUD32[v];if(c)return c;c=CLOUD32[v]=document.createElement('canvas');c.width=320;c.height=200;const g=c.getContext('2d');for(let k=0;k<9;k++){const u=(k+.5)/9*2-1,x=160+u*98+(h2(v,k,411)-.5)*20,r=(44+h2(v,k,412)*20)*(1-u*u*.38),y=100+(h2(v,k,413)-.5)*54*(1-u*u*.5),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(14,22,34,.62)');q.addColorStop(.55,'rgba(14,22,34,.38)');q.addColorStop(1,'rgba(14,22,34,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}return c}
function* drawRoadsStaticG(){""")
# claypans fade into the red ground instead of ending in a hard ring, and none lie in the farmland
rep("if(bioA(x,y)<.7||tAt(x,y)&(2|64|8192)||!(tAt(x,y)&1))continue;\n  const rx=170","if(bioA(x,y)<.7||tAt(x,y)&(2|32|64|8192)||!(tAt(x,y)&1))continue;\n  const rx=170")
rep("g.fillStyle='rgba(120,50,25,.25)';g.beginPath();g.ellipse(0,0,rx*1.12,ry*1.18,0,0,TAU);g.fill();","{g.save();g.scale(1,ry/rx);const q=g.createRadialGradient(0,0,rx*.7,0,0,rx*1.22);q.addColorStop(0,'rgba(120,50,25,.26)');q.addColorStop(.5,'rgba(120,50,25,.2)');q.addColorStop(1,'rgba(120,50,25,0)');g.fillStyle=q;g.beginPath();g.arc(0,0,rx*1.22,0,TAU);g.fill();g.restore()}")
# the gypsum dunes round the salt lake were a dashed line; now they are dunes
rep("g.strokeStyle='rgba(235,225,205,.7)';g.lineWidth=40;g.setLineDash([60,40]);g.beginPath();g.ellipse(0,0,S.rx*1.06,S.ry*1.08,0,0,TAU);g.stroke();g.setLineDash([]);","for(let k=0,a=0;a<TAU;k++){const q=1.045+h2(k,7,671)*.05,X=Math.cos(a)*S.rx*q,Y=Math.sin(a)*S.ry*(q+.02),t=Math.atan2(Math.cos(a)*S.ry,-Math.sin(a)*S.rx),l=34+h2(k,8,671)*62,b=9+h2(k,9,671)*13;if(h2(k,10,671)<.86){g.fillStyle='rgba(120,60,35,.28)';g.beginPath();g.ellipse(X+5,Y+7,l,b,t,0,TAU);g.fill();g.fillStyle='rgba(226,206,180,.8)';g.beginPath();g.ellipse(X,Y,l,b,t,0,TAU);g.fill();g.fillStyle='rgba(248,240,226,.55)';g.beginPath();g.ellipse(X-b*.25,Y-b*.3,l*.74,b*.45,t,0,TAU);g.fill()}a+=(l*1.55+h2(k,11,671)*46)/Math.hypot(Math.sin(a)*S.rx,Math.cos(a)*S.ry)}")
# the shade trees at the station and the roadhouses were still flat green circles
rep("function gtree(g,x,y,r,col){","function gtree(g,x,y,r,col){if(typeof ggStampTree==='function'&&typeof ggTreeSprite==='function'){const v=(Math.round(x)+Math.round(y))&3;g.fillStyle='rgba(0,0,0,.24)';g.beginPath();for(let k=0;k<9;k++){const a=k*TAU/9+v;g.moveTo(x-r*.3+Math.cos(a)*r*.62+r*.42,y+r*.22+Math.sin(a)*r*.62);g.arc(x-r*.3+Math.cos(a)*r*.62,y+r*.22+Math.sin(a)*r*.62,r*.42,0,TAU)}g.fill('nonzero');ggStampTree(g,ggTreeSprite('',col||'#4a6b34',36,v,2),x,y,r*1.12,0);return}")
# roadhouses: you fill up under the fuel roof and the respray bay ends before the parked road trains; both used to lie on top of them
rep("const sv=freeRect(r,150,124,avoid);if(sv){","const sv=r.canopy?{x:r.canopy.x+16,y:r.canopy.y+4,w:r.canopy.w-32,h:r.canopy.h-6}:freeRect(r,150,124,avoid);if(sv){")
rep("addD({t:'bay',x:sv.x,y:sv.y,w:sv.w,h:sv.h,f:'s',label:'FUEL & SERVICE'});","addD(r.canopy?{t:'sign',x:sv.x+sv.w/2,y:sv.y+sv.h+34,label:'FUEL'}:{t:'bay',x:sv.x,y:sv.y,w:sv.w,h:sv.h,f:'s',label:'FUEL & SERVICE'});")
rep("const rs=freeRect(r,150,124,avoid);if(rs){","const rs=r.canopy?{x:(r.x0+r.x1)/2+100,y:(r.y0+r.y1)/2+31,w:150,h:96}:freeRect(r,150,124,avoid);if(rs){")
# parked cars and road trains at the big places were flat paint; farms33.js turns them into things you bump into
rep("function pcar(g,x,y,a,col,L,Wd){L=L||34;Wd=Wd||16;","function pcar(g,x,y,a,col,L,Wd){L=L||34;Wd=Wd||16;if(Array.isArray(g.rec33)){g.rec33.push({t:'car',x,y,a,col,L,W:Wd});return}if(!g.own33&&BIG.solid&&BIG.solid.has(Math.round(x)+','+Math.round(y)))return;")
rep("function roadTrain(g,x,y,a,col,n){","BIG.pcar=pcar;BIG.roadTrain=roadTrain;\nfunction roadTrain(g,x,y,a,col,n){if(Array.isArray(g.rec33)){g.rec33.push({t:'train',x,y,a,col,n});return}if(!g.own33&&BIG.solid&&BIG.solid.has(Math.round(x)+','+Math.round(y)))return;")
# the second fuel drum of a pair could stand inside another drum
rep("if(clear(q[0],q[1])&&!KEEP.some(z=>q[0]>z[0]","if(clear(q[0],q[1])&&!list.some(o=>hyp(o.x-q[0],o.y-q[1])<17)&&!KEEP.some(z=>q[0]>z[0]")
# the fog on the way to the lighthouse is dark at night, like the fog of the weather
rep("const g=ctx.createRadialGradient(sx,sy,r*.3,sx,sy,r*1.6);g.addColorStop(0,'rgba(200,208,214,0)');g.addColorStop(1,'rgba(196,204,210,'+(.94*fk).toFixed(3)+')');","const nt=clamp(dark*1.5,0,1),fc=[198,206,212].map((q,i)=>Math.round(lerp(q,[66,76,102][i],nt))).join(','),g=ctx.createRadialGradient(sx,sy,r*.3,sx,sy,r*1.6);g.addColorStop(0,'rgba('+fc+',0)');g.addColorStop(1,'rgba('+fc+','+(.94*fk).toFixed(3)+')');")
# and the light behind it is a soft glow, not a disc with an edge
rep("ctx.fillStyle='rgba(255,248,200,'+((.12+.25*on)*fk).toFixed(3)+')';ctx.beginPath();ctx.arc(lx,ly,60*z+40,0,TAU);ctx.fill();ctx.restore()}}","const gr=(60*z+40)*1.7,ga=(.12+.25*on)*fk,gg=ctx.createRadialGradient(lx,ly,0,lx,ly,gr);gg.addColorStop(0,'rgba(255,248,200,'+(ga*1.7).toFixed(3)+')');gg.addColorStop(.35,'rgba(255,248,200,'+ga.toFixed(3)+')');gg.addColorStop(1,'rgba(255,248,200,0)');ctx.fillStyle=gg;ctx.beginPath();ctx.arc(lx,ly,gr,0,TAU);ctx.fill();ctx.restore()}}")
# a lot a curved road grazes was fitted with buildings at the start and again when you came near: seven towers stood there twice
rep("buildings.push(b);gAdd(b,x0,y0,x1-x0,y1-y0);rAdd(b,x0,y0,x1-x0,y1-y0);F.list.push(b);\n","const tw=buildings.find(q=>q.k==='pb'&&Math.abs(q.x-x0)<3&&Math.abs(q.y-y0)<3&&Math.abs(q.w-b.w)<4&&Math.abs(q.h-b.h)<4);if(tw)return tw;\n buildings.push(b);gAdd(b,x0,y0,x1-x0,y1-y0);rAdd(b,x0,y0,x1-x0,y1-y0);F.list.push(b);\n")
# two halves of a block joined into one tower: one building from then on, not two of the same in one place (drawn twice, with a double shadow)
rep("acs:big.acs,m26:1});merged++}};","acs:big.acs,m26:1});const o2=big===a?b:a,i2=buildings.indexOf(o2);if(i2>=0&&typeof casGridDel==='function'){for(const o of[a,b])casGridDel(o,x0,y0,x1-x0,y1-y0);buildings.splice(i2,1);o2.gone=1;const F=window.FIT14&&FIT14.list,q=F?F.indexOf(o2):-1;if(q>=0)F.splice(q,1);gAdd(big,x0,y0,x1-x0,y1-y0);rAdd(big,x0,y0,x1-x0,y1-y0)}merged++}};")
# "Continue" woke you up inside the doorstep of the Viper Tower at four missions; now beside it
rep("const q=nearestLand(g.x,g.y+40,200);P.x=q.x;P.y=q.y}","const q=nearestLand(g.x,g.y+40,200);P.x=q.x;P.y=q.y;for(let k=1;k<8&&hitWorld(P.x,P.y,9);k++)P.y=q.y-6*k}")
# the playtest bot gave up on any step after 150 s, but Jarrah's road train is now on the road for up to 200: its patience grows with the trip
rep("const lim=Math.max(STEP_STUCK,(A.timer0||0)*1.6);","const lim=Math.max(STEP_STUCK,(A.timer0||0)*1.6,s.k==='escort'&&s.from&&s.to?hyp(s.from.x-s.to.x,s.from.y-s.to.y)/(s.v||200)*2.4:0,s.leg?340:0);")
# the playtest bot sat in a burning car until it blew up; it gets out and runs, like anybody would, and takes another
rep("function act(s,I){const A=PB.A;","function act(s,I){const A=PB.A;\n if(I.wantCar&&(I.wantCar.dead||I.wantCar.wreck)){I.wantCar=null;I.veh='car'}\n {const c=P.car&&P.car.dead?P.car:A.burnt;if(c&&c.dead&&!c.wreck&&!TY[c.t].fly&&!TY[c.t].boat){A.burnt=c;if(P.car){wantFoot();return}const d=D(c,P);if(d<200){const a=Math.atan2(P.y-c.y,P.x-c.x);navFoot({x:P.x+Math.cos(a)*130,y:P.y+Math.sin(a)*130},4,{sprint:true});return}}else if(c)A.burnt=null}")
# the playtest bot on the long road between two of Pratt's checkpoints: straight on, never back past the last one
rep("function booksBot(s,I){const c=P.car,cp=s.cps[s.i];if(!cp)return;const b0=cp.by[0];","function booksBot(s,I){const c=P.car,cp=s.cps[s.i];if(!cp)return;const b0=cp.by[0];\n if(s.i>0&&s.bi===0&&D(b0,c)>300){const R=bookRoute().map(i=>NODES[i]);let bd=700,at=-1;for(let d=s.cps[s.i-1].d+380;d<cp.d-380;d+=60){const e=D(a7along(R,d),c);if(e<bd){bd=e;at=d}}if(at>=0){const q=a7along(R,Math.min(cp.d-390,at+230));steerCar(c,q,{},D(q,c)+400,0);return}}")
# and after the courier: it stays in its car until it is close to him, and takes a car again when he is far away
rep("if(s.leg==='foot'||s.leg==='run'){I.veh='foot';I.fight='fists';I.foes=[s.cur];I.engage=9e3}","if(s.leg==='run'&&s.cur&&s.cur.st!=='down'&&(P.car?!P.car.dead&&isLand(P.car)&&D(s.cur,P)>45:D(s.cur,P)>520)){I.veh='car';I.fight='none';I.to={x:s.cur.x,y:s.cur.y};if(P.car)I.custom=()=>{const q=s.cur;steerCar(P.car,{x:q.x+(q.vx||0)*.35,y:q.y+(q.vy||0)*.35},{},D(q,P)+110,0)}}\n  else if(s.leg==='foot'||s.leg==='run'){I.veh='foot';I.fight='fists';I.foes=[s.cur];I.engage=9e3}")
# the roadhouse bar, the powder crates and the airstrip of missions 10, 11 and 14 stayed on the map when a mission was quit or lost half way
rep("cleanup=function(){M.a2storm=null;M.dustK=0;","cleanup=function(){M.a2storm=null;M.dustK=0;M.crates=null;M.bar=null;M.strip=null;")
# the playtest bot danced round somebody standing in a corner of a building
rep("if(blockedAt(P.x+Math.cos(a)*34,P.y+Math.sin(a)*34,o))cost+=25;","if(d>42&&blockedAt(P.x+Math.cos(a)*34,P.y+Math.sin(a)*34,o))cost+=25;")
# moving water: the wash runs up a beach but no longer over a quay, a river wall or the grass behind it, and a wave line stays on the water with both its ends
rep("const GGWET=new Map();function ggWet(x,y){","const GGRCH=new Map();function ggReach(x,y,a){const k=x*131071+y;let v=GGRCH.get(k);if(v===undefined){const c=Math.cos(a),s=Math.sin(a);let d=0;while(d<52&&inWaterAt(x+c*d,y+s*d))d+=3;const t=tAt(x+c*(d+8),y+s*(d+8)),W=window.WALL33;v=W&&W.hit(x+c*d,y+s*d,14)||t&66?d-5:tAt(x,y)&8||!(t&1)?d+1:d+12;if(GGRCH.size>40000)GGRCH.clear();GGRCH.set(k,v)}return v}\nconst GGWET=new Map();function ggWet(x,y){")
rep("cy=y+h2(x,y,6)*st+uy*ph*40;if(!ggWet(cx,cy))continue;","cy=y+h2(x,y,6)*st+uy*ph*40;if(!ggWet(cx,cy))continue;{const l2=13+r*15,x0=cx-ux*ph*40,y0=cy-uy*ph*40,x1=x0+ux*40,y1=y0+uy*40;if(!(ggWet(x0+px*l2,y0+py*l2)&&ggWet(x0-px*l2,y0-py*l2)&&ggWet(x1+px*l2,y1+py*l2)&&ggWet(x1-px*l2,y1-py*l2)))continue}")
rep("const a=ggShoreAt(x,y);if(a===null)continue;const base=h2(x,y,33);","const a=ggShoreAt(x,y);if(a===null)continue;const base=h2(x,y,33),rc=ggReach(x,y,a);if(rc<4)continue;")
rep("d=8+ph*30,al=(.55-w2*.15)*wash","d=Math.min(8,rc*.5)+ph*clamp(rc-8,3,30),al=(.55-w2*.15)*wash")
# place names: halfway along a river the game said "Southern Ocean" (it only looked near the few bends the river is drawn from)
rep("if(t&8){for(const r of RIVERS)for(const p of r.p)if(hyp(p[0]-x,p[1]-y)<Math.max(r.w,r.bed)*1.5)return r.n}\n  const u=unPJ(x,y),uu=u[0]/FCS,vv=u[1]/FCS;if(vv<30||vv<72&&uu>120)return'Coral Sea';if(vv>118&&uu>130&&uu<170)return'Wren Strait';if(vv>110||vv>92&&uu>=40&&uu<150)return'Southern Ocean';if(uu<40)return'Indian Ocean';return'Tasman Sea'}","{let bn=null,bd=t&8?700:150;for(const r of RIVERS)for(let k=1;k<r.p.length;k++){const a=r.p[k-1],b=r.p[k],dx=b[0]-a[0],dy=b[1]-a[1],q=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1),d=hyp(a[0]+dx*q-x,a[1]+dy*q-y)-Math.max(r.w,r.bed)/2;if(d<bd){bd=d;bn=r.n}}if(bn)return bn}\n  if(!(t&8)){const u=unPJ(x,y),uu=u[0]/FCS,vv=u[1]/FCS;if(vv<30||vv<72&&uu>120)return'Coral Sea';if(vv>118&&uu>130&&uu<170)return'Wren Strait';if(vv>110||vv>92&&uu>=40&&uu<150)return'Southern Ocean';if(uu<40)return'Indian Ocean';return'Tasman Sea'}}")
# inside a shop: the right town under the small map, a hint that fits the box and knows about fingers
rep("otext('Counter: buy · Door or E: leave',mxp+S/2,myp+S*.7,'#cfc8d8',3)}","{const L=TOUCH?['Counter: buy','Exit: walk out']:['Counter: buy','Door or E: leave'];ctx.font=(S<130?'600 11px':'600 12px')+' Barlow, sans-serif';otext(L[0],mxp+S/2,myp+S*.69,'#cfc8d8',3);otext(L[1],mxp+S/2,myp+S*.69+15,'#cfc8d8',3)}}")
# the lava track up Mount Caldor was painted over the highway it starts from: only the part past the end of the highway shows
rep("ctx.lineCap='round';ctx.lineJoin='round';a6pathLine(L,60,'rgba(20,16,14,.5)');a6pathLine(L,44,'#5a524c');ctx.setLineDash([12,16]);a6pathLine(L,2,'rgba(255,255,255,.35)')","const L2=L.d32||(L.d32=(()=>{let k=0;L.forEach((q,i)=>{if(tAt(q.x,q.y)&2)k=i});return L.slice(Math.min(k,L.length-2))})());ctx.lineCap='round';ctx.lineJoin='round';a6pathLine(L2,60,'rgba(20,16,14,.5)');a6pathLine(L2,44,'#5a524c');ctx.setLineDash([12,16]);a6pathLine(L2,2,'rgba(255,255,255,.35)')")
# the shadow of a palm has fronds and a trunk, it isn't a black disc
rep("else if(b.k==='t'&&!b.fount){const f=b.kind==='pine'?.16:.1;","else if(b.k==='t'&&(b.palm||b.kind==='cab'||b.kind==='pine')&&!b.fount){const cx=X(b.x+sunX*.1),cy=Y(b.y+sunY*.1),bx=X(b.x),by=Y(b.y),R=b.cr*(b.palm?1.05:b.kind==='pine'?1.02:.74)*k,N9=b.kind==='pine'?13:9,L=Math.hypot(cx-bx,cy-by)||1,nx=-(cy-by)/L*2*k,ny=(cx-bx)/L*2*k;ctx.moveTo(bx-nx,by-ny);ctx.lineTo(bx+nx,by+ny);ctx.lineTo(cx+nx*.7,cy+ny*.7);ctx.lineTo(cx-nx*.7,cy-ny*.7);ctx.closePath();for(let j=0;j<N9;j++){const a=(b.rot||0)+j*TAU/N9;ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a-.24)*R*.6,cy+Math.sin(a-.24)*R*.6);ctx.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);ctx.lineTo(cx+Math.cos(a+.24)*R*.6,cy+Math.sin(a+.24)*R*.6);ctx.closePath()}}else if(b.k==='t'&&!b.fount){const f=b.kind==='pine'?.16:.1;")
rep("TALK.i=0;TALK.t=0;TALK.cine=null;TALK.ct=0;return false}return!TALK.on},txtf(){return''},","TALK.i=0;TALK.t=0;TALK.cine=SCENES.turbo?'turbo':null;TALK.ct=0;return false}return!TALK.on},txtf(){return''},")
rep("TALK.lines=first?VCH_FIRST:pick(VCH_AGAIN);TALK.i=0;TALK.t=0;TALK.cine=null;","TALK.lines=first?VCH_FIRST:pick(VCH_AGAIN);TALK.i=0;TALK.t=0;TALK.cine=first&&window.FILM32&&FILM32.usable&&FILM32.usable('chamber')?'chamber':null;")
rep("{k:'fn',enter(s){s.on=0},upd(s,dt){if(!s.on){s.on=1;const L=P.a7turbo==='leave'","{k:'fn',pre(){return this.on?null:['turbo',P.a7turbo==='leave'?A7TURBO_LEAVE:A7TURBO_SPARE]},enter(s){s.on=0},upd(s,dt){if(!s.on){s.on=1;const L=P.a7turbo==='leave'")
rep("{k:'fn',enter(s){s.ph=0},upd(s,dt){const take=P.a7end==='take';","{k:'fn',pre(){const q=P.a7end==='take';return!this.ph?(q?['offer',A7END_B]:['arrest',A7END_A]):this.ph<4?(q?['endB',A7EPI_B]:['endA',P.a7turbo==='leave'?A7EPI_A2:A7EPI_A]):null},enter(s){s.ph=0},upd(s,dt){const take=P.a7end==='take';")
# Jarrah has a beard in every picture there has ever been, and this was the one line that said "she"
rep("Jarrah paid the Dust Riders every cent she owed, with the Riders\\' own money.","Jarrah paid the Dust Riders back every cent, with the Riders\\' own money.")
rep("inWaterAt=(x,y)=>{const t=tAt(x,y);return(t&7)===0&&!(t&16640)}","inWaterAt=(x,y)=>{if(FERRY32W!==null&&FERRY32W(x,y))return false;const t=tAt(x,y);return(t&7)===0&&!(t&16640)}")
rep("const onGround=(x,y)=>(tAt(x,y)&7)!==0,","let FERRY32W=null,ROCK32=null;\nconst onGround=(x,y)=>(tAt(x,y)&7)!==0,")
rep("boatBlocked=(x,y)=>(tAt(x,y)&16389)!==0,","boatBlocked=(x,y)=>(tAt(x,y)&16389)!==0||(ROCK32!==null&&ROCK32(x,y)),")
# the test bot finds doors and tunnels the same way the gunmen do
rep("let ta=Math.atan2(w.y-P.y,w.x-P.x);","if(window.PLACES32){const q=PLACES32.way(P,w);if(q)w=q}let ta=Math.atan2(w.y-P.y,w.x-P.x);")
# surf: waves drawn by surf32, bigger in a storm, and a record to beat at each beach
rep("p.x,p.y+30,'#fff',3)}}","p.x,p.y+(sh.pads.indexOf(p)===1?42:30),'#fff',3)}}")
rep("if(q.cop||q.gang||q.npc||q.st==='down')continue;if(hyp(q.x-x,q.y-y)<r){q.st='flee';","if(q.cop||q.gang||q.npc||q.crew32||q.st==='down')continue;if(hyp(q.x-x,q.y-y)<r){q.st='flee';")
rep("const C=cityAt(p.x,p.y,1500);if(!C&&p.mis&&(p.gang||p.guard)&&!p.rm){","const C=cityAt(p.x,p.y,1500);if((!C||p.guard)&&p.mis&&(p.gang||p.guard)&&!p.rm){")
rep("if(od>58){s.off+=dt;if(s.off>.7)return'You slipped off the cliff path'","if(od>62){s.off+=dt;if(s.off>1.4)return'You slipped off the cliff path'")
rep("function drawWaves(){for(const S of I13.spots){if(!vis(S.x,S.y,S.W))continue;","function drawWaves(){for(const S of I13.spots){if(!vis(S.x,S.y,S.W))continue;if(window.SURF32){SURF32.draw(S);continue}")
rep("const h=S.big*(0.6+Math.random()*.55);","const h=S.big*(window.SURF32?SURF32.k(S):1)*(0.6+Math.random()*.55);")
rep("const pts=Math.round(s.score);if(pts>5){","const pts=Math.round(s.score);if(window.SURF32)SURF32.ended(s.S,pts);if(pts>5){")
rep("toast('Surf breaks: Surfside Point, Sandport Back Beach, Bluewater Bay, Marrin Reef','#bdf3ff')","toast('There are 16 surf beaches round the coast. Look for the wave on the map','#bdf3ff')")
# fog and heavy rain: police, guards and cameras see less far
rep("const d=hyp(c.x-P.x,c.y-P.y);if(d<680&&los(","const d=hyp(c.x-P.x,c.y-P.y);if(d<680*(window.WXSEE?WXSEE():1)&&los(")
rep("if(hyp(p.x-P.x,p.y-P.y)<460&&los(p.x,p.y,P.x,P.y))return true}","if(hyp(p.x-P.x,p.y-P.y)<460*(window.WXSEE?WXSEE():1)&&los(p.x,p.y,P.x,P.y))return true}")
rep("if(heli&&hyp(heli.x-P.x,heli.y-P.y)<520)return true;return false}","if(heli&&hyp(heli.x-P.x,heli.y-P.y)<520*(window.WXSEE?WXSEE():1))return true;return false}")
rep("a:g.a,r,half,pad:pad??30}))}","a:g.a,r:r*(window.WXSEE?WXSEE():1),half,pad:pad??30}))}")
rep("const list=()=>ZONES.concat(extra());","const list=()=>ZONES.concat(extra(),I.more||[]);")
# the big map has a frame of its own, below the title and above the key, on every size of screen: the key used to lie over the south coast
rep("if(W>760){const rows=[[]];let rw=0;for(const it of leg){const w=ctx.measureText(it[1]).width+34;if(rw+w>W-pad*2-90&&rows[rows.length-1].length){rows.push([]);rw=0}rows[rows.length-1].push(it);rw+=w}","{const rows=mapRows();")
rep("const leg=[['#ffc93c','Mission route'],['#5ab0ff','Your waypoint'],['#ff7a45','Next contact'],['#d7263d',\"Silas's territory\"],['#5a5f58','Not explored yet'],['#ffd23f','Stunt jump'],...(window.ICON31?ICON31.leg:[])];","")
rep("rows.forEach((r,ri)=>{let lx=pad;const ly=H-26-(rows.length-1-ri)*22;","if(rows.length){const y0=H-30-(rows.length-1)*22,q=ctx.createLinearGradient(0,y0-22,0,y0);q.addColorStop(0,'rgba(12,17,28,0)');q.addColorStop(1,'rgba(12,17,28,.86)');ctx.fillStyle=q;ctx.fillRect(0,y0-22,W,H-y0+22)}rows.forEach((r,ri)=>{let lx=pad;const ly=H-26-(rows.length-1-ri)*22;")
rep("function mapBase(){const pad=TOUCH?60:40;return Math.min((W-pad*2)/WW,(H-pad*2-30)/WH)}",r"""const MLEG={k:'',rows:[]},mapTall=()=>W<760&&H>W,mapPad=()=>!TOUCH?60:mapTall()?12:80;
function mapRows(){const k=W+'|'+(window.ICON31?ICON31.leg.length:0)+(document.fonts?document.fonts.status:'');if(MLEG.k===k)return MLEG.rows;MLEG.k=k;const rows=MLEG.rows=[];if(W<=760)return rows;ctx.save();ctx.font='600 13px Barlow, sans-serif';let rw=1e9;
 for(const it of[['#ffc93c','Mission route'],['#5ab0ff','Your waypoint'],['#ff7a45','Next contact'],['#d7263d',"Silas's territory"],['#5a5f58','Not explored yet'],['#ffd23f','Stunt jump'],...(window.ICON31?ICON31.leg:[])]){const w=ctx.measureText(it[1]).width+34;if(rw+w>W-(TOUCH?120:80)-90){rows.push([]);rw=0}rows[rows.length-1].push(it);rw+=w}ctx.restore();return rows}
const mapUp=()=>W<760?72:42,mapDn=()=>mapRows().length?40+(mapRows().length-1)*22:TOUCH&&H>W?256:14,mapOff=()=>(mapUp()-mapDn())/2;
function mapBase(){return Math.min((W-mapPad()*2)/WW,Math.max(60,H-mapUp()-mapDn())/WH)}""")
rep("hw=W/2/sc,hh=(H/2-40)/sc;MZ.cx=WW*sc<=W-40?WW/2:clamp(MZ.cx,hw-80/sc,WW-hw+80/sc);MZ.cy=WH*sc<=H-90?WH/2:clamp(MZ.cy,hh-60/sc,WH-hh+60/sc)}","hw=W/2/sc,fh=Math.max(60,H-mapUp()-mapDn()),hh=fh/2/sc;MZ.cx=WW*sc<=W-20?WW/2:clamp(MZ.cx,hw-80/sc,WW-hw+80/sc);MZ.cy=WH*sc<=fh+1?WH/2:clamp(MZ.cy,hh-20/sc,WH-hh+20/sc)}")
rep("function mapBtns(){const r=TOUCH?26:20,x=TOUCH?44:W-36,y=TOUCH?H*.42:H-110;","function mapBtns(){const r=TOUCH?26:20,x=TOUCH?44:W-36,y=TOUCH?H*.42:H-110;if(TOUCH&&mapTall()){const y2=H/2+mapOff()+WH*mapBase()/2+r+14;return[{t:'+',x:x+r*2+12,y:y2,r,f:1.6},{t:'−',x,y:y2,r,f:1/1.6}]}")
rep("wy=MZ.cy+(y-H/2-10)/sc;","wy=MZ.cy+(y-H/2-mapOff())/sc;")
rep("MZ.cy=wy-(y-H/2-10)/s2;","MZ.cy=wy-(y-H/2-mapOff())/s2;")
rep("oy=H/2+10-MZ.cy*sc;","oy=H/2+mapOff()-MZ.cy*sc;")
rep("oy=H/2+6-(PSR.y+PSR.h/2)*sc}","oy=H/2+mapOff()-4-(PSR.y+PSR.h/2)*sc}")
rep("mapZoomAt(W/2,H/2+10,","mapZoomAt(W/2,H/2+mapOff(),",3)
rep("mapClampC();const pad=TOUCH?60:40;let sc=","mapClampC();const pad=mapTall()?16:TOUCH?60:40;let sc=")
rep("ctx.font='22px Anton, sans-serif';ctx.textAlign='left';ctx.textBaseline='top';otext('The Fire Coast',pad,14,'#ffc93c',5);","if(MZ.z>1){const h=mapUp()+16,q=ctx.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(12,17,28,.86)');q.addColorStop(.7,'rgba(12,17,28,.7)');q.addColorStop(1,'rgba(12,17,28,0)');ctx.fillStyle=q;ctx.fillRect(0,0,W,h)}ctx.font='22px Anton, sans-serif';ctx.textAlign='left';ctx.textBaseline='top';otext('The Fire Coast',pad,14,'#ffc93c',5);")
# the soft fog over places nobody has seen yet is kept at half size on phones: about 70 MB less
rep("const LANDMASK=(()=>{const c=document.createElement('canvas');c.width=mapCv.width;c.height=mapCv.height;const g=c.getContext('2d');g.scale(MAPS,MAPS);","const FQ=window.matchMedia&&matchMedia('(pointer:coarse)').matches?2:1;\nconst LANDMASK=(()=>{const c=document.createElement('canvas');c.width=Math.ceil(mapCv.width/FQ);c.height=Math.ceil(mapCv.height/FQ);const g=c.getContext('2d');g.scale(MAPS/FQ,MAPS/FQ);")
rep("fogMapC.width=mapCv.width;fogMapC.height=mapCv.height;","fogMapC.width=LANDMASK.width;fogMapC.height=LANDMASK.height;")
rep("fc=fogCanvas(),S=FGS*MAPS,i0=Math.max(0,D.i0-1)","fc=fogCanvas(),S=FGS*MAPS/FQ,i0=Math.max(0,D.i0-1)")
rep("g.drawImage(fogCanvas(),0,0,FGX*FGS*MAPS,FGY*FGS*MAPS);","g.drawImage(fogCanvas(),0,0,FGX*FGS*MAPS/FQ,FGY*FGS*MAPS/FQ);")
rep("ctx.drawImage(fogMap(),mx-sw/2,my-sw/2,sw,sw,dx,dy,S,S)","ctx.drawImage(fogMap(),(mx-sw/2)/FQ,(my-sw/2)/FQ,sw/FQ,sw/FQ,dx,dy,S,S)",2)
rep("g.drawImage(fogMap(),mx-N/2,my-N/2,N,N,0,0,N,N)","g.drawImage(fogMap(),(mx-N/2)/FQ,(my-N/2)/FQ,N/FQ,N/FQ,0,0,N,N)")
rep("f.drawImage(LANDMASK,ox,oy,N,N,0,0,N,N)","f.drawImage(LANDMASK,ox/FQ,oy/FQ,N/FQ,N/FQ,0,0,N,N)")
# calls on a phone held sideways: the box ends before the round buttons and stands below the small map; a long line gets a taller box
rep("function callDraw(){","let CEDGE=[0,0,0];const callEdge=()=>{if(CEDGE[0]!==W||CEDGE[1]!==H){const b=document.getElementById('tbP'),r=b&&b.getBoundingClientRect();CEDGE=[W,H,r&&r.width?r.left:W-244]}return CEDGE[2]};\nfunction callDraw(){")
rep("const bw=Math.min(W-24,520),bh=74,bx=W/2-bw/2,by=TOUCH?Math.min(H*.3,230):H-bh-(H<620?14:28);ctx.save();ctx.globalAlpha=a;","const low=TOUCH&&H<480,bw=Math.min(W-24,520,low?callEdge()-24:1e4);ctx.save();ctx.font='600 14px Barlow, sans-serif';const bh=Math.max(74,37+17*wrap(L.txt,bw-(c?92:30)).length),bx=low?Math.max(12,Math.min(W/2-bw/2,callEdge()-12-bw)):W/2-bw/2,by=low?146:TOUCH?Math.min(H*.3,230):H-bh-(H<620?14:28);ctx.globalAlpha=a;")
rep("const ps=bh-14;if(c){ctx.save();rrect(ctx,bx+7,by+7,ps,ps,10);","const ps=60;if(c){ctx.save();rrect(ctx,bx+7,by+7,ps,ps,10);")
rep("wrap(shown,tw).slice(0,3).forEach((l,i)=>otext(l,tx,by+27+i*17,'#fff',3));ctx.restore()}","wrap(shown,tw).forEach((l,i)=>otext(l,tx,by+27+i*17,'#fff',3));ctx.restore()}")
# writing on the cutscene sets: a weight before the font name was not valid, so it kept the last size used
rep("{g.font=`${Math.round(px)}px ${font||'Anton, Impact, sans-serif'}`;g.textAlign=al||'center'","{const wt=/^(\\d00) (.*)$/.exec(font||'');g.font=wt?`${wt[1]} ${Math.round(px)}px ${wt[2]}`:`${Math.round(px)}px ${font||'Anton, Impact, sans-serif'}`;g.textAlign=al||'center'")
rep("small(list.length+' of 15 cutscenes are in so far. Esc skips one","small(list.length+' cutscenes. Esc skips one")
rep("txt(g,'VELVET LANE',w*.5,h*.1,h*.05,","txt(g,'VELVET LANE',w*.5,h*.215,h*.05,")
rep("Math.round(this.monty?this.monty.hp:0))+'% · stay close","Math.round(this.monty?this.monty.hp/1.4:0))+'% · stay close")
# a suburb won back from Silas (raid32) stays won back
rep("for(const z of TURFS)if(z.owner!=='silas'){z.owner='silas'","for(const z of TURFS)if(z.owner!=='silas'&&!(window.RAID32&&RAID32.free(z))){z.owner='silas'")
rep("toast(\"Silas's territory: \"+P.zone.name,'#ff6b7a')","P.zone.owner==='you'?toast(P.zone.name+': free of Silas','#7cfc9a'):toast(\"Silas's territory: \"+P.zone.name,'#ff6b7a')")
rep("(n&&pi?' turf and rent income':n?' turf income':","(n&&pi?' from thankful shops, and rent':n?' from thankful shops':")
# the new graphics (look32): walls, shadows and tile sharpness ask the look first
rep("  if(fl){const len=hyp(A[c]-A[a],A[c+1]-A[a+1]);\n   if(night){ctx.strokeStyle=dc==='viper'","  if(window.LOOK32&&LOOK32.on&&LOOK32.wall(b,A,Q,a,c,k,wc)){}else if(fl){const len=hyp(A[c]-A[a],A[c+1]-A[a+1]);\n   if(night){ctx.strokeStyle=dc==='viper'")
rep("if(dc==='deco'){ctx.strokeStyle='rgba(255,255,255,.7)'","if(dc==='deco'&&!(window.LOOK32&&LOOK32.on)){ctx.strokeStyle='rgba(255,255,255,.7)'")
rep("ctx.fillStyle=`rgba(10,12,30,${sunA})`;ctx.beginPath();\n for(const b of vb){if(b.k==='t'","ctx.fillStyle=window.LOOK32?LOOK32.shade(sunA):`rgba(10,12,30,${sunA})`;ctx.beginPath();\n for(const b of vb){if(b.k==='t'")
rep("function drawRoads(){const want=GFX.mode==='high'?1:GFX.lite?.5:GFX.mode==='fast'?.6:.75;if(want!==RCS)","function drawRoads(){const want0=GFX.mode==='high'?1:GFX.lite?.5:GFX.mode==='fast'?.6:GFX.rs>=1.25&&!TOUCH?1:.75,want=window.LOOK32?LOOK32.res(want0):want0;if(want!==RCS)")
rep(" RCS=GFX.mode==='high'?1:GFX.lite?.5:GFX.mode==='fast'?.6:.75;\n"," RCS=GFX.mode==='high'?1:GFX.lite?.5:GFX.mode==='fast'?.6:GFX.rs>=1.25&&!TOUCH?1:.75;if(window.LOOK32)RCS=LOOK32.res(RCS);\n")
rep("function tilePut(M,cap,i,j,cv){M.set(i+','+j,{cv,used:GT});","function tilePut(M,cap,i,j,cv){M.set(i+','+j,{cv,used:GT});if(cv&&cv.width>1100)cap=20;")
rep("function tileCap(M,n){return Math.max(M===RCH?32:40,","function tileCap(M,n){return Math.max(M===RCH?(n>1100?20:32):40,")
rep("ctx.fillStyle=C.ps?'#6fb257':'#62a352';ctx.fillRect(L.x+SIDE","ctx.fillStyle=window.LOOK32?LOOK32.tint(C.ps?'#6fb257':'#62a352'):C.ps?'#6fb257':'#62a352';ctx.fillRect(L.x+SIDE")
rep("ctx.fillStyle='#6aa557';for(const{S}of sv)","ctx.fillStyle=window.LOOK32?LOOK32.tint('#6aa557'):'#6aa557';for(const{S}of sv)")
# Auto graphics: a machine that runs smoothly gets sharper in steps, up to every dot its screen has. What it can hold is remembered
rep("GFX.rs=Math.max(.6,Math.min(1,+a.rs||1));GFX.ceil=Math.min(1,GFX.rs+.1)}}catch(e){}","GFX.rs=Math.max(.6,Math.min(2,+a.rs||1));const nd=(Date.now()/864e5|0)>(+a.d||0);GFX.lf=Math.min(+a.lf||0,nd?1:9);GFX.ceil=+a.c?Math.max(GFX.rs,+a.c)+(nd?.25:0):9}else GFX.ceil=9}catch(e){GFX.ceil=9}")
rep("function gfxDPR(){const b=baseDPR();if(GFX.mode==='high')return b;if(GFX.mode==='fast')return .75;const px=innerWidth*innerHeight,cap=b>1.1?(px>1.1e6?1:px>6e5?1.2:Math.min(b,1.5)):b;return Math.max(b>=1.5?.7:.6,cap*GFX.rs)}",
    "function gfxCap(){const b=baseDPR(),px=innerWidth*innerHeight;return b>1.1?(px>1.1e6?1:px>6e5?1.2:Math.min(b,1.5)):b}\nfunction gfxTop(){return Math.max(1,Math.min(baseDPR(),Math.sqrt(6e6/(innerWidth*innerHeight||1)))/gfxCap())}\nfunction gfxDPR(){const b=baseDPR();if(GFX.mode==='high')return b;if(GFX.mode==='fast')return .75;return Math.min(b,Math.max(b>=1.5?.7:.6,gfxCap()*Math.min(GFX.rs,gfxTop())))}")
rep("state==='title'&&GT<2)return;if(PERF.cool>0)","state==='title')return;if(PERF.cool>0)")
i=h.index(" if(fps<54){PERF.good=0;") if " if(fps<54){PERF.good=0;" in h else -1
if i>=0 and 'const up=now-PERF.lastUp' not in h:
    j=h.index("{const _pt=perfTick;perfTick=function(n)",i);assert 400<j-i<1400,(j-i)
    h=h[:i]+""" /* slow: two seconds in a row before a step down from above 1 or into the lite picture. Smooth: back up, out of lite, then sharper than 1.
    A step that did not last is remembered, so it is tried twice at most */
 if(fps<54){PERF.good=0;const up=now-PERF.lastUp<15000,big=GFX.rs>1||fps<42&&!GFX.lite;if(++PERF.slow<(big?2:1))return;PERF.slow=0;
  if(GFX.rs>1){const dn=fps<42?1:Math.max(1,+(GFX.rs-.25).toFixed(2));if(up){GFX.ceil=dn;PERF.flips=(PERF.flips||0)+1}GFX.rs=dn;resize();PERF.cool=2;return}
  if(fps<42&&!GFX.lite){GFX.lite=true;if(up)GFX.lf=(GFX.lf||0)+1;PERF.cool=1}const floor=baseDPR()>=1.5?.6:.75;if(GFX.rs<=floor+.001&&!GFX.lite){GFX.lite=true;if(up)GFX.lf=(GFX.lf||0)+1;PERF.cool=2}
  if(GFX.rs>floor){if(up){GFX.ceil=Math.max(floor,GFX.rs-.1);PERF.flips=(PERF.flips||0)+1}GFX.rs=Math.max(floor,+(GFX.rs-.1).toFixed(2));resize();PERF.cool=2}}
 else if(fps>=58&&(PERF.flips||0)<2){PERF.slow=0;PERF.good++;const top=Math.min(GFX.ceil,gfxTop()),go=()=>{PERF.good=0;PERF.lastUp=now;PERF.cool=2};
  if(GFX.rs<Math.min(1,GFX.ceil)-.01){if(PERF.good>=10){GFX.rs=Math.min(1,GFX.ceil,+(GFX.rs+.1).toFixed(2));go();resize()}}
  else if(GFX.lite){if(PERF.good>=15&&(GFX.lf||0)<2){GFX.lite=false;go()}}
  else if(GFX.rs<top-.01&&PERF.good>=7){GFX.rs=+Math.min(top,GFX.rs+.25).toFixed(2);go();resize()}}else PERF.slow=0}
"""+h[j:]
rep("JSON.stringify({lite:GFX.lite,rs:GFX.rs})","JSON.stringify({lite:GFX.lite,rs:GFX.rs,c:GFX.ceil,lf:GFX.lf||0,d:Date.now()/864e5|0})")
rep("GFX.mode=m;GFX.rs=1;GFX.ceil=1;GFX.lite=m==='fast';","GFX.mode=m;GFX.rs=1;GFX.ceil=9;GFX.lf=0;PERF.flips=0;GFX.lite=m==='fast';")
# the new people (cast32) replace the innermost drawing of the player
rep("{const _dpl=drawPlayer;drawPlayer=function(p,pl){if(cam.z<.42)return _dpl(p,pl);","{const _dpl=drawPlayer;drawPlayer=function(p,pl){if(window.CAST32&&CAST32.on&&CAST32.player(p,pl))return;if(cam.z<.42)return _dpl(p,pl);")
# nobody speaks out loud, so the slider is called what it is
rep("voice:'Voices & radio'","voice:'Radio & text ticks'")
# version label: Beta before the bot has played all the missions, Alpha after
rep('v2.3 Alpha · Act 7','v2.4 Alpha · Act 7',2)
A,B='<!-- fix32 -->\n','<!-- /fix32 -->\n'
h=re.sub(re.escape(A)+'.*?'+re.escape(B),'',h,flags=re.S)
s=A
for f in ['ferry32.js','places32.js','sites32.js','more32.js','tidy32.js','weather32.js','surf32.js','cine32.js','talk32.js','raid32.js','look32.js','lookg32.js','lookb32.js','cast32.js']:
    s+='<script>\n'+open(os.path.join(here,f),encoding='utf-8').read()+'</script>\n'
# the drawn cutscenes: the people (one function, because the workers run it too), the places, then the camera
art=os.path.join(here,'..','art32');F=sorted(os.listdir(art));rd=lambda c:''.join(open(os.path.join(art,f),encoding='utf-8').read() for f in F if f[0] in c and f.endswith('.js'))
s+="<script>\nwindow.ART32=function(){var ART={};\n"+rd('ab').replace('A=window.ART={}','A=ART')+"return ART};\ntry{window.ART32A=window.ART32()}catch(e){console.warn('art32',e)}\n</script>\n"
s+="<script>\nif(window.ART32A)(function(ART){\n"+rd('c')+"})(window.ART32A);\n</script>\n"
for f in ['film32.js','faces32.js','reel32.js','load32.js']:
    s+='<script>\n'+open(os.path.join(here,f),encoding='utf-8').read()+'</script>\n'
s+=B
# preview builds (made with TEST31=1 in fix31.py) get v2.4 buttons at the top of the test palette
if '<!-- test31 -->' in h:
    T=open(os.path.join(here,'test32.js'),encoding='utf-8').read()
    h=re.sub(r'/\*T32\*/.*?/\*ENDT32\*/\n','',h,flags=re.S);K="const LIST=[\n['New places'],\n";assert h.count(K)==1
    # the clothes you have on stay on from one button to the next, so they can be seen in any cutscene
    K2="paused=false;startGame(false);M.act=null;M.idx=idx;"
    if h.count(K2)==1: h=h.replace(K2,"paused=false;const wear=state==='play'&&A5ME.n!=='Monty'?[P.shirt,P.hat,P.hair,P.hs]:null;startGame(false);if(wear)[P.shirt,P.hat,P.hair,P.hs]=wear;M.act=null;M.idx=idx;")
    h=h.replace('function fresh(t=.5,idx=MIS.length){L.lock=true;','function fresh(t=.5,idx=MIS.length){L.lock=true;if(window.CINE32)CINE32.q=null;',1)
    h=h.replace(K,"const LIST=[\n/*T32*/"+T+"/*ENDT32*/\n['New places'],\n").replace('Gangheat: Ashlands v2.3 test results','Gangheat: Ashlands V.1B test results')
i=h.rindex('</body>');h=h[:i]+s+h[i:]
open(out,'w',encoding='utf-8',newline='').write(h);print('ok',len(h))
