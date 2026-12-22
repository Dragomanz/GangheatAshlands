/* ================= big24: big places in the empty country (map version 1.7 preview) =================
   Ten large places in the long empty stretches of the Ashlands:
   - Black Range Mine: an open-cut pit with stepped benches and a spiral haul road, waste dumps, a tailings dam,
     a crushing plant with conveyor and stockpiles, offices and dongas, and haul trucks working the loop
   - Mulga Downs Station: a cattle station by water, with a homestead, sheds, steel yards, windmills on dams, an
     airstrip with a plane, fenced paddocks and a herd
   - Sunfield Solar Farm: a fenced block of tracking panels with inverters and a substation, close to a town
   - Westwind Wind Farm: a cluster of big turbines on the low coastal plain, blades turning, red lights at night
   - Red Rock Prison: walls, towers, cell blocks, an oval and courts, a double razor-wire fence and a car park
   - Three roadhouses on the long highways, with a fuel canopy, a store, road trains, tanks and shade trees
   - Golden Plains: centre-pivot crop circles in the farm belt, with a silo complex by the railway where it can be
   - Tin Creek: the mine's old company town, now empty: roofless ruins, rusty sheds, a pub, a cemetery
   Siting: every spot on the map is scored and the best one taken. A place only goes on low, gentle ground (never on
   hills or mountains, never on a rise above its surroundings), clear of forest, water, roads, rail, towns and buildings,
   and each kind has its own needs: the mine near Copperhead or the railway, the station near a river or creek, the
   solar farm a few km from a town, the wind farm near the coast, the prison remote but near a highway, the crop
   circles in farmland near water and rail, the ghost town near the mine. The ground under each place is then
   levelled, so it sits flat. Ground is painted into the normal ground squares (no cost per frame); only blades,
   trucks, cattle and the pivot arms are drawn live, and only when on screen. Places are drawn on the map with
   their names. */
(function(){
if(typeof tAt!=='function'||typeof addB!=='function'||typeof addRound!=='function'||typeof d12Rivers!=='function'){console.warn('big24: hooks missing');return}
const BIG={places:[],tracks:[],taken:[],turb:[],mills:[],trucks:[],herd:[],pivots:[],plane:null,sock:null,canopies:[],mapDone:false};window.BIG24=BIG;
const H=(a,b,s)=>h2(a|0,b|0,s|0);
const BAD=2|8|128|8192|16384;
const HASEL=typeof elev==='function'&&typeof EL!=='undefined';
const E=(x,y)=>HASEL?elev(x,y):0;
/* what is already built, on a 400-unit grid */
const OC=400,OCC=new Set();const occ=(x0,y0,x1,y1)=>{for(let i=Math.floor(x0/OC);i<=Math.floor(x1/OC);i++)for(let j=Math.floor(y0/OC);j<=Math.floor(y1/OC);j++)OCC.add(i*4096+j)};
for(const b of buildings)if(!b.indoor)occ(b.x,b.y,b.x+b.w,b.y+b.h);for(const o of rounds)occ(o.x-o.r,o.y-o.r,o.x+o.r,o.y+o.r);
for(const C of CITIES)occ(C.x0-1200,C.y0-1200,C.x0+C.w+1200,C.y0+C.h+1200);
/* Mount Caldor and its lava fields are kept well clear */
try{if(typeof caldorPt==='function'){const c=caldorPt();if(c)occ(c.x-7000,c.y-7000,c.x+7000,c.y+7000)}}catch(e){}
/* the 1.2x map's landmarks, peaks, villages and the furthest-from-sea marker */
try{if(typeof LMK!=='undefined')for(const m of LMK)occ(m.x-(m.R||600)-900,m.y-(m.R||600)-900,m.x+(m.R||600)+900,m.y+(m.R||600)+900)}catch(e){}
try{if(typeof PEAKS!=='undefined')for(const p of PEAKS)occ(p.x-p.r-300,p.y-p.r-300,p.x+p.r+300,p.y+p.r+300)}catch(e){}
try{if(window.ISO24)occ(ISO24.x-900,ISO24.y-900,ISO24.x+900,ISO24.y+900)}catch(e){}
try{if(typeof I13!=='undefined'&&I13.vill)for(const V of I13.vill)occ(V.x-1400,V.y-1400,V.x+1400,V.y+1400)}catch(e){}
try{if(window.OB12&&OB12.spots)for(const k in OB12.spots){const s=OB12.spots[k];if(s)occ(s.x-300,s.y-300,s.x+300,s.y+300)}}catch(e){}
try{if(typeof EGG!=='undefined'&&EGG.spots)for(const k in EGG.spots){const s=EGG.spots[k];if(s&&s.x!==undefined)occ(s.x-300,s.y-300,s.x+300,s.y+300)}}catch(e){}
const free=(x0,y0,x1,y1)=>{for(let i=Math.floor(x0/OC);i<=Math.floor(x1/OC);i++)for(let j=Math.floor(y0/OC);j<=Math.floor(y1/OC);j++)if(OCC.has(i*4096+j))return false;return true};
/* ground survey of a block: is it all usable, and how high and how even is it */
function survey(cx,cy,w,h,o){const x0=cx-w/2,y0=cy-h/2,m=o.m||250,st=Math.max(150,Math.min(260,Math.max(w,h)/14));let s=0,n=0,mx=-1e9,mn=1e9,farm=0;
 for(let y=y0-m;y<=y0+h+m;y+=st)for(let x=x0-m;x<=x0+w+m;x+=st){const t=tAt(x,y);if(!(t&1)||(t&BAD))return null;if(t&(4096|512))return null;if(!o.forest&&(t&16))return null;if(t&32)farm++;const e=E(x,y);s+=e;n++;if(e>mx)mx=e;if(e<mn)mn=e}
 /* no hills close by either */
 const R=Math.max(w,h)*.5+600;for(let k=0;k<16;k++){const a=k/16*TAU,t=tAt(cx+Math.cos(a)*R,cy+Math.sin(a)*R);if(t&(4096|512))return null}
 const mean=s/n;let ring=0;for(let k=0;k<16;k++){const a=k/16*TAU;ring+=E(cx+Math.cos(a)*(R+1200),cy+Math.sin(a)*(R+1200))}ring/=16;
 return{mean,range:mx-mn,rise:mean-ring,farm:farm/n}}
function distTo(x,y,test,max,step){step=step||350;if(test(x,y))return 0;for(let r=step;r<=max;r+=step){const n=Math.max(10,Math.round(r/180));for(let k=0;k<n;k++){const a=k/n*TAU;if(test(x+Math.cos(a)*r,y+Math.sin(a)*r))return r}}return 1e9}
const isSea=(x,y)=>{const t=tAt(x,y);return!(t&1)&&!(t&(8|128|16384))};
const isRiver=(x,y)=>(tAt(x,y)&(8|128))!==0;
const isWater=(x,y)=>{const t=tAt(x,y);return(t&(8|128))!==0||(!(t&1)&&!(t&16384))};
const isRail=(x,y)=>(tAt(x,y)&8192)!==0;
const isRoad=(x,y)=>(tAt(x,y)&2)!==0;
const cityD=(x,y)=>{let d=1e9;for(const C of CITIES){const dx=Math.max(C.x0-x,0,x-(C.x0+C.w)),dy=Math.max(C.y0-y,0,y-(C.y0+C.h));d=Math.min(d,hyp(dx,dy))}return d};
/* score every spot on a grid; lower is better. extra(cx,cy,S) adds the kind's own needs, or returns Infinity to rule a spot out */
function bestSite(w,h,extra,o){o=o||{};let r=null;for(const k of[1,1.35,1.8,2.5]){r=bestSite0(w,h,extra,Object.assign({},o,{maxRange:(o.maxRange||170)*k,maxRise:(o.maxRise||35)*k,maxMean:(o.maxMean||150)*Math.min(k,1.6)}));if(r){r.relax=k;break}}
 BIG.stats=BIG.stats||[];BIG.dbgs=BIG.dbgs||[];BIG.dbgs.push(Object.assign({},BIG.dbg));BIG.stats.push(r?{x:r.x,y:r.y,relax:r.relax,S:r.S}:null);return r}
function bestSite0(w,h,extra,o){let best=null,bs=1e9;const step=o.step||620;const DBG=BIG.dbg={land:0,free:0,near:0,survey:0,thr:0,extra:0,ok:0};
 for(let cy=h/2+800;cy<WH-h/2-800;cy+=step)for(let cx=w/2+800;cx<WW-w/2-800;cx+=step){const x0=cx-w/2-(o.m||250),y0=cy-h/2-(o.m||250),x1=cx+w/2+(o.m||250),y1=cy+h/2+(o.m||250);
  const t=tAt(cx,cy);if(!(t&1)||(t&(BAD|4096|512))){DBG.land++;continue}if(!free(x0,y0,x1,y1)){DBG.free++;continue}
  let near=0;for(const[a,b,c,d]of BIG.taken){const dx=Math.max(a-x1,0,x0-c),dy=Math.max(b-y1,0,y0-d),dd=hyp(dx,dy);if(dd<(o.gap||1800)){near=-1;break}if(dd<7000)near+=(7000-dd)/7000}if(near<0){DBG.near++;continue}
  const S=survey(cx,cy,w,h,o);if(!S){DBG.survey++;continue}
  if(S.range>(o.maxRange||170)||S.rise>(o.maxRise||35)||S.mean>(o.maxMean||150)){DBG.thr++;continue}
  const ex=extra?extra(cx,cy,S):0;if(!(ex<1e8)){DBG.extra++;continue}DBG.ok++;
  const sc=S.range/90+Math.max(0,S.rise)/18+S.mean/110+near*.8+ex;if(sc<bs){bs=sc;best={x:cx,y:cy,S,sc}}}
 return best}
function take(P){BIG.taken.push([P.x0,P.y0,P.x1,P.y1]);BIG.places.push(P);occ(P.x0,P.y0,P.x1,P.y1);return P}
/* level the ground under a place, blending out over m units */
function flatten(x0,y0,x1,y1,m){if(!HASEL)return;const v=[];for(let y=y0;y<=y1;y+=ELS)for(let x=x0;x<=x1;x+=ELS)v.push(E(x,y));v.sort((a,b)=>a-b);const T=v[Math.floor(v.length*.45)]||0;
 const i0=Math.max(0,Math.floor((x0-m)/ELS)),i1=Math.min(ELW-1,Math.ceil((x1+m)/ELS)),j0=Math.max(0,Math.floor((y0-m)/ELS)),j1=Math.min(ELH-1,Math.ceil((y1+m)/ELS));
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=i*ELS,y=j*ELS,dx=Math.max(x0-x,0,x-x1),dy=Math.max(y0-y,0,y-y1),d=hyp(dx,dy);let w=d<=0?1:Math.max(0,1-d/m);w=w*w*(3-2*w);const k=j*ELW+i;EL[k]=EL[k]*(1-w)+T*w}}
/* the nearest road, for a dirt track in */
function nearestRoad(x,y){for(let r=60;r<12000;r+=60){const n=Math.max(8,Math.round(r/40));for(let k=0;k<n;k++){const a=k/n*TAU,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(tAt(px,py)&2)return{x:px,y:py}}}return null}
function track(ax,ay,id,w){const R=nearestRoad(ax,ay);if(!R)return null;const L=hyp(R.x-ax,R.y-ay);if(L<20)return null;const pts=[[ax,ay]],n=Math.max(2,Math.round(L/260)),nx=-(R.y-ay)/L,ny=(R.x-ax)/L;
 for(let k=1;k<n;k++){const f=k/n,o=Math.sin(f*Math.PI)*(Math.sin(f*7+id)*.6+Math.sin(f*13+id*2)*.4)*Math.min(220,L*.07);pts.push([ax+(R.x-ax)*f+nx*o,ay+(R.y-ay)*f+ny*o])}pts.push([R.x,R.y]);
 const T={pts,w:w||46,x0:Math.min(ax,R.x)-140,y0:Math.min(ay,R.y)-140,x1:Math.max(ax,R.x)+140,y1:Math.max(ay,R.y)+140};BIG.tracks.push(T);return T}

/* ---------------- painting helpers (world units; T is the square being painted) ---------------- */
const inT=(T,x0,y0,x1,y1)=>x1>T.x&&x0<T.x+T.w&&y1>T.y&&y0<T.y+T.h;
/* fine grain: small dabs on a grid, only the cells inside this square, so the cost follows the square not the place */
function grain(g,T,x0,y0,w,h,cell,p,cols,r0,r1,seed,keep){const a=Math.max(x0,T.x-r1),b=Math.max(y0,T.y-r1),c=Math.min(x0+w,T.x+T.w+r1),d=Math.min(y0+h,T.y+T.h+r1);if(a>=c||b>=d)return;
 for(let j=Math.floor(b/cell);j<=Math.floor(d/cell);j++)for(let i=Math.floor(a/cell);i<=Math.floor(c/cell);i++){if(H(i,j,seed)>p)continue;const x=(i+H(i,j,seed+1))*cell,y=(j+H(i,j,seed+2))*cell;if(x<x0||x>x0+w||y<y0||y>y0+h)continue;if(keep&&!keep(x,y))continue;
  g.fillStyle=cols[Math.floor(H(i,j,seed+3)*cols.length)];const r=r0+H(i,j,seed+4)*(r1-r0);g.beginPath();g.ellipse(x,y,r,r*(.6+H(i,j,seed+5)*.5),H(i,j,seed+6)*3,0,TAU);g.fill()}}
/* an uneven round shape */
function blobPath(cx,cy,rx,ry,seed,amp){const p=new Path2D(),N=72;const ph=[H(seed,1,7)*TAU,H(seed,2,7)*TAU,H(seed,3,7)*TAU];
 for(let k=0;k<=N;k++){const a=k/N*TAU,f=1+amp*(Math.sin(a*2+ph[0])*.5+Math.sin(a*3+ph[1])*.3+Math.sin(a*5+ph[2])*.2);const x=cx+Math.cos(a)*rx*f,y=cy+Math.sin(a)*ry*f;k?p.lineTo(x,y):p.moveTo(x,y)}p.closePath();return p}
function polyPath(pts){const p=new Path2D();pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));return p}
function fence(g,pts,closed,col,gap){g.strokeStyle=col||'rgba(70,55,40,.7)';g.lineWidth=2;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(closed)g.closePath();g.stroke();
 g.fillStyle='rgba(55,42,30,.9)';const all=closed?[...pts,pts[0]]:pts;for(let i=1;i<all.length;i++){const[a,b]=all[i-1],[c,d]=all[i],L=hyp(c-a,d-b),n=Math.max(1,Math.floor(L/(gap||40)));for(let k=0;k<=n;k++)g.fillRect(a+(c-a)*k/n-1.6,b+(d-b)*k/n-1.6,3.2,3.2)}}
/* a dirt road: soft verge, the running surface, wheel ruts and a windrow each side */
function dirt(g,pts,w,col,rut){g.lineCap='round';g.lineJoin='round';const P=polyPath(pts);
 g.strokeStyle='rgba(80,55,35,.22)';g.lineWidth=w+18;g.stroke(P);g.strokeStyle='rgba(120,85,55,.55)';g.lineWidth=w+6;g.stroke(P);g.strokeStyle=col||'#b98d63';g.lineWidth=w;g.stroke(P);
 if(rut!==false){g.strokeStyle='rgba(95,65,42,.35)';g.lineWidth=Math.max(2,w*.08);for(const s of[-1,1]){g.beginPath();pts.forEach(([x,y],i)=>{const q=pts[Math.min(pts.length-1,i+1)],p=pts[Math.max(0,i-1)],dx=q[0]-p[0],dy=q[1]-p[1],l=hyp(dx,dy)||1,o=w*.22*s;i?g.lineTo(x-dy/l*o,y+dx/l*o):g.moveTo(x-dy/l*o,y+dx/l*o)});g.stroke()}}}
function pad(g,x,y,w,h,col,r){g.fillStyle='rgba(60,45,32,.28)';rrect(g,x-8,y-8,w+16,h+16,(r||12)+6);g.fill();g.fillStyle=col;rrect(g,x,y,w,h,r||12);g.fill()}
/* a parked vehicle seen from above, painted into the ground */
function pcar(g,x,y,a,col,L,Wd){L=L||34;Wd=Wd||16;g.save();g.translate(x,y);g.rotate(a);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(-L/2+3,-Wd/2+3,L,Wd);g.fillStyle=col;rrect(g,-L/2,-Wd/2,L,Wd,4);g.fill();g.fillStyle='rgba(20,30,45,.75)';g.fillRect(L*.08,-Wd/2+2,L*.2,Wd-4);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(-L*.3,-Wd/2+2,L*.3,Wd-4);g.restore()}
function roadTrain(g,x,y,a,col,n){g.save();g.translate(x,y);g.rotate(a);for(let k=0;k<n;k++){const ox=-70-k*134;g.fillStyle='rgba(0,0,0,.28)';g.fillRect(ox-122,-12,128,30);g.fillStyle=k%2?'#aeb4ba':'#c5cbd0';g.fillRect(ox-126,-15,126,30);g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;for(let r=1;r<8;r++){g.beginPath();g.moveTo(ox-126+r*15.7,-15);g.lineTo(ox-126+r*15.7,15);g.stroke()}}
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-64,-12,66,30);g.fillStyle=col;rrect(g,-66,-15,64,30,4);g.fill();g.fillStyle='#d9dde0';g.fillRect(-20,-13,16,26);g.fillStyle='rgba(20,30,45,.8)';g.fillRect(-6,-12,4,24);g.fillStyle='#888';g.fillRect(-28,-17,4,4);g.fillRect(-28,13,4,4);g.restore()}
/* a shade tree painted on the ground (canopy only, no trunk to hit) */
function gtree(g,x,y,r,col){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.arc(x+r*.35,y+r*.45,r,0,TAU);g.fill();g.fillStyle=col||'#4a6b34';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.fillStyle='rgba(255,255,230,.18)';g.beginPath();g.arc(x-r*.3,y-r*.3,r*.55,0,TAU);g.fill()}
/* a mound with stepped sides lit from the north-west */
function mound(g,path,cx,cy,R,cols){const gr=g.createLinearGradient(cx-R,cy-R,cx+R,cy+R);gr.addColorStop(0,cols[0]);gr.addColorStop(1,cols[1]);g.fillStyle=gr;g.fill(path)}
/* map helpers: shapes on the map canvas, in world units */
function mapLabel(g,P,x,y,txt,big){const S=MAPS;g.save();g.setTransform(1,0,0,1,0,0);g.font=(big?'700 12px':'600 11px')+' Barlow, sans-serif';g.textAlign='center';g.textBaseline='top';g.lineWidth=3;g.strokeStyle='rgba(20,14,10,.85)';g.strokeText(txt,x*S,y*S+4);g.fillStyle='#fff1d6';g.fillText(txt,x*S,y*S+4);g.restore()}
function mapIcon(g,x,y,col,draw){const S=MAPS;g.save();g.setTransform(1,0,0,1,0,0);const X=x*S,Y=y*S;g.fillStyle='rgba(20,14,10,.55)';g.beginPath();g.arc(X+1,Y+1.5,7,0,TAU);g.fill();g.fillStyle=col;g.strokeStyle='#fff1d6';g.lineWidth=1.6;g.beginPath();g.arc(X,Y,6.5,0,TAU);g.fill();g.stroke();g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=1.3;draw(g,X,Y);g.restore()}

/* ======================================================= the places ======================================================= */
const MAKE=[];const COP=CITIES.find(c=>c.n==='Copperhead');
/* ---------------- 1. Black Range Mine ---------------- */
MAKE.push(()=>{const W=5000,Hh=3500;
 const s=bestSite(W,Hh,(x,y,S)=>{const dc=COP?hyp(COP.cx-x,COP.cy-y):1e9,dr=distTo(x,y,isRail,6000,500),cd=cityD(x,y);if(cd<3500)return 1e9;return Math.min(dc/9000,dr/5000+.3)},{maxRange:190});if(!s)return;
 const P=take({id:'mine',n:'Black Range Mine',x0:s.x-W/2,y0:s.y-Hh/2,x1:s.x+W/2,y1:s.y+Hh/2,icon:'#8a4a2a',ik:'pick'});flatten(P.x0,P.y0,P.x1,P.y1,700);
 const pit={x:s.x-850,y:s.y+250,rx:1250,ry:950},plant={x:s.x+1350,y:s.y-1050},dump={x:s.x+1300,y:s.y+900,rx:820,ry:560},dump2={x:s.x-1650,y:s.y-1200,rx:560,ry:360},tail={x:s.x-20,y:s.y-1150,w:900,h:600};
 Object.assign(P,{pit,plant,dump,dump2,tail});
 /* the benches of the pit, from the rim down */
 const NB=10,bench=[];for(let k=0;k<NB;k++){const f=1-k*.088;bench.push({f,face:blobPath(pit.x,pit.y,pit.rx*f,pit.ry*f,11+k,.055),berm:blobPath(pit.x+6,pit.y+5,pit.rx*(f-.032),pit.ry*(f-.032),11+k,.055)})}
 /* the haul road: spiral ramp down the benches, then out to the crusher, the dump and back */
 const ramp=[];for(let k=0;k<=56;k++){const f=k/56,a=-2.1+f*TAU*1.45,sc=.965-f*.78;ramp.push([pit.x+Math.cos(a)*pit.rx*sc,pit.y+Math.sin(a)*pit.ry*sc])}
 const top=ramp[0],loop=[...ramp.slice().reverse(),[top[0]+300,top[1]-380],[plant.x-480,plant.y+420],[plant.x-300,plant.y+260],[plant.x-120,plant.y+330],[dump.x-500,dump.y-460],[dump.x-80,dump.y-300],[dump.x+120,dump.y-40],[dump.x-380,dump.y+120],[top[0]+380,top[1]+160],top];
 P.haul=loop;let L=0;P.hl=[0];for(let i=1;i<loop.length;i++){L+=hyp(loop[i][0]-loop[i-1][0],loop[i][1]-loop[i-1][1]);P.hl.push(L)}P.hL=L;
 for(let k=0;k<6;k++)BIG.trucks.push({P,o:k/6,sp:90+k*5});
 const B=(dx,dy,w,h,hf,roof,deco,lab)=>addB(plant.x+dx,plant.y+dy,w,h,hf,roof,deco||'',lab||'');
 B(-150,-170,150,140,.17,'#8c8f93','shed','Crusher');B(60,-260,380,160,.12,'#b7bcc1','shed','Processing mill');B(60,-60,250,120,.08,'#6d7a86','shed','Workshop');
 B(-520,-300,180,80,.05,'#e4e0d4','','Mine office');for(let k=0;k<4;k++)B(-520+k*48,-190,40,90,.035,'#d8d4c8','','');
 for(let k=0;k<3;k++)addRound({x:plant.x+520,y:plant.y-210+k*112,r:46,hf:.2,tiers:6,col:'#c2c6ca',tank:1,n:'Thickener tank'});
 P.stock=[[plant.x+260,plant.y+250,170],[plant.x+500,plant.y+200,130],[plant.x+380,plant.y+430,115]];
 P.conv=[[pit.x+pit.rx*.62,pit.y-pit.ry*.78],[plant.x-150,plant.y-100]];
 const facePath=blobPath(dump.x,dump.y,dump.rx,dump.ry,31,.08),dumpTiers=[0,1,2,3].map(k=>blobPath(dump.x-k*14,dump.y-k*16,dump.rx*(1-k*.2),dump.ry*(1-k*.22),31,.08));
 const d2Tiers=[0,1,2].map(k=>blobPath(dump2.x-k*12,dump2.y-k*12,dump2.rx*(1-k*.24),dump2.ry*(1-k*.26),37,.09));
 const lease=blobPath(s.x,s.y,W*.52,Hh*.53,41,.05);
 P.paint=(g,T)=>{
  /* the cleared lease: red dust, scraped tracks */
  g.fillStyle='rgba(150,88,52,.26)';g.fill(lease);grain(g,T,P.x0,P.y0,W,Hh,46,.55,['rgba(110,62,38,.35)','rgba(196,140,98,.32)','rgba(90,55,40,.3)'],4,13,501);
  /* tailings dam: an embankment round a pale, cracked beach and a pond */
  if(inT(T,tail.x-tail.w/2-60,tail.y-tail.h/2-60,tail.x+tail.w/2+60,tail.y+tail.h/2+60)){g.fillStyle='#9a6a48';rrect(g,tail.x-tail.w/2-50,tail.y-tail.h/2-50,tail.w+100,tail.h+100,60);g.fill();g.fillStyle='#d8cfbf';rrect(g,tail.x-tail.w/2,tail.y-tail.h/2,tail.w,tail.h,40);g.fill();
   grain(g,T,tail.x-tail.w/2,tail.y-tail.h/2,tail.w,tail.h,22,.7,['rgba(170,160,140,.5)','rgba(235,228,214,.6)'],2,6,511);
   g.fillStyle='#7f9c95';g.fill(blobPath(tail.x+tail.w*.18,tail.y+tail.h*.12,tail.w*.25,tail.h*.25,51,.15));g.fillStyle='rgba(255,255,255,.2)';g.fill(blobPath(tail.x+tail.w*.15,tail.y+tail.h*.08,tail.w*.12,tail.h*.08,52,.2));
   g.strokeStyle='#77513a';g.lineWidth=4;g.strokeRect(tail.x-tail.w/2-30,tail.y-tail.h/2-30,tail.w+60,tail.h+60)}
  /* waste dumps: terraced, lit from the north-west, with erosion gullies */
  if(inT(T,dump.x-dump.rx*1.3,dump.y-dump.ry*1.3,dump.x+dump.rx*1.3,dump.y+dump.ry*1.3)){g.fillStyle='rgba(60,35,22,.35)';g.save();g.translate(40,46);g.fill(facePath);g.restore();
   dumpTiers.forEach((p,k)=>{mound(g,p,dump.x,dump.y,dump.rx,[['#b4744e','#7a4630'],['#bd7c55','#844c34'],['#c4845c','#8c5238'],['#c98c64','#9a5c40']][k]);g.strokeStyle='rgba(235,190,150,.35)';g.lineWidth=5;g.stroke(p)});
   grain(g,T,dump.x-dump.rx,dump.y-dump.ry,dump.rx*2,dump.ry*2,34,.5,['rgba(90,50,30,.4)','rgba(220,170,130,.35)'],3,9,521);
   g.strokeStyle='rgba(80,45,30,.4)';g.lineWidth=3;for(let k=0;k<16;k++){const a=H(k,1,522)*TAU,c=Math.cos(a),si=Math.sin(a);g.beginPath();g.moveTo(dump.x+c*dump.rx*.62,dump.y+si*dump.ry*.62);g.lineTo(dump.x+c*dump.rx*1.04,dump.y+si*dump.ry*1.04);g.stroke()}}
  if(inT(T,dump2.x-dump2.rx*1.3,dump2.y-dump2.ry*1.3,dump2.x+dump2.rx*1.3,dump2.y+dump2.ry*1.3)){g.fillStyle='rgba(60,35,22,.35)';g.save();g.translate(30,34);g.fill(d2Tiers[0]);g.restore();d2Tiers.forEach((p,k)=>mound(g,p,dump2.x,dump2.y,dump2.rx,[['#a86a48','#73432d'],['#b4744e','#7c4a33'],['#bf7f58','#8a5238']][k]))}
  /* the pit: each bench a dark face and a light berm; shade falls on the north-west walls */
  if(inT(T,pit.x-pit.rx*1.15,pit.y-pit.ry*1.15,pit.x+pit.rx*1.15,pit.y+pit.ry*1.15)){
   g.fillStyle='rgba(70,40,25,.35)';g.fill(blobPath(pit.x,pit.y,pit.rx*1.04,pit.ry*1.05,11,.055));
   bench.forEach((b,k)=>{const c=Math.round(150-k*8.5),gr=g.createLinearGradient(pit.x-pit.rx,pit.y-pit.ry,pit.x+pit.rx,pit.y+pit.ry);gr.addColorStop(0,`rgb(${c-58},${Math.round((c-58)*.6)},${Math.round((c-58)*.45)})`);gr.addColorStop(1,`rgb(${c+18},${Math.round((c+18)*.66)},${Math.round((c+18)*.5)})`);g.fillStyle=gr;g.fill(b.face);
    g.fillStyle=`rgb(${c+22},${Math.round((c+22)*.7)},${Math.round((c+22)*.53)})`;g.fill(b.berm)});
   grain(g,T,pit.x-pit.rx,pit.y-pit.ry,pit.rx*2,pit.ry*2,28,.55,['rgba(60,40,30,.35)','rgba(210,170,135,.3)','rgba(120,80,60,.3)'],2,7,531);
   /* strata lines in the walls */
   g.strokeStyle='rgba(40,25,18,.22)';g.lineWidth=2;bench.forEach((b,k)=>{if(k%2)return;g.save();g.translate(-3,-3);g.stroke(b.berm);g.restore()});
   const sump=blobPath(pit.x+60,pit.y+40,pit.rx*.11,pit.ry*.1,61,.2);g.fillStyle='#5b6d55';g.fill(sump);g.fillStyle='rgba(200,230,210,.25)';g.fill(blobPath(pit.x+40,pit.y+28,pit.rx*.05,pit.ry*.035,62,.2));
   dirt(g,ramp,72,'#c9a47e',true)}
  /* haul road, conveyor, stockpiles, plant */
  dirt(g,loop.slice(ramp.length-1),80,'#c49a6e');
  const[c0,c1]=P.conv;if(inT(T,Math.min(c0[0],c1[0])-40,Math.min(c0[1],c1[1])-40,Math.max(c0[0],c1[0])+40,Math.max(c0[1],c1[1])+40)){
   g.lineCap='butt';g.strokeStyle='rgba(20,20,20,.3)';g.lineWidth=24;g.beginPath();g.moveTo(c0[0]+14,c0[1]+18);g.lineTo(c1[0]+14,c1[1]+18);g.stroke();g.strokeStyle='#64686d';g.lineWidth=18;g.beginPath();g.moveTo(c0[0],c0[1]);g.lineTo(c1[0],c1[1]);g.stroke();
   g.strokeStyle='#26282b';g.lineWidth=9;g.stroke();g.strokeStyle='rgba(120,90,70,.8)';g.lineWidth=5;g.stroke();const cl=hyp(c1[0]-c0[0],c1[1]-c0[1]);g.strokeStyle='#a3a8ae';g.lineWidth=2;for(let k=0;k<cl;k+=55){const f=k/cl,x=c0[0]+(c1[0]-c0[0])*f,y=c0[1]+(c1[1]-c0[1])*f,nx=-(c1[1]-c0[1])/cl*11,ny=(c1[0]-c0[0])/cl*11;g.beginPath();g.moveTo(x-nx,y-ny);g.lineTo(x+nx,y+ny);g.stroke()}}
  if(inT(T,plant.x-620,plant.y-380,plant.x+700,plant.y+600)){pad(g,plant.x-600,plant.y-360,1240,620,'#aa9c8a',18);grain(g,T,plant.x-600,plant.y-360,1240,620,30,.5,['rgba(120,110,95,.4)','rgba(200,190,175,.4)'],2,6,541);
   pad(g,plant.x-420,plant.y+40,340,200,'#8f8478',10);
   for(const[x,y,r]of P.stock){g.fillStyle='rgba(30,20,15,.35)';g.beginPath();g.arc(x+r*.2,y+r*.25,r,0,TAU);g.fill();const gr=g.createRadialGradient(x-r*.3,y-r*.35,r*.05,x,y,r);gr.addColorStop(0,'#7a6458');gr.addColorStop(.6,'#4a3b35');gr.addColorStop(1,'#3a2d28');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
   for(let k=0;k<9;k++)pcar(g,plant.x-560+k*40,plant.y-120,Math.PI/2,['#f4f4f2','#d7263d','#f4f4f2','#2f6fe0','#f4f4f2','#e0e0e0','#1b1b1f','#f4f4f2','#c8a032'][k],30,15);
   g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;for(let k=0;k<10;k++){g.beginPath();g.moveTo(plant.x-580+k*40,plant.y-145);g.lineTo(plant.x-580+k*40,plant.y-95);g.stroke()}}};
 P.map=g=>{g.fillStyle='rgba(150,88,52,.55)';g.fill(lease);g.fillStyle='#d8cfbf';g.fillRect(tail.x-tail.w/2,tail.y-tail.h/2,tail.w,tail.h);g.fillStyle='#9a5c40';g.fill(dumpTiers[0]);g.fill(d2Tiers[0]);
  for(let k=0;k<NB;k+=2){g.fillStyle=k%4?'#7a4a32':'#b07650';g.fill(bench[k].face)}g.fillStyle='#5b6d55';g.fill(blobPath(pit.x+60,pit.y+40,pit.rx*.14,pit.ry*.13,61,.2));
  g.strokeStyle='#d9b892';g.lineWidth=60;g.lineCap='round';g.lineJoin='round';g.stroke(polyPath(loop.slice(ramp.length-1)));g.fillStyle='#b7bcc1';g.fillRect(plant.x-600,plant.y-360,1240,620)};
 P.lab={x:s.x,y:P.y1};track(plant.x-300,plant.y+260,11,58)});

/* ---------------- 2. Mulga Downs Station ---------------- */
MAKE.push(()=>{const W=5200,Hh=4000;
 const s=bestSite(W,Hh,(x,y,S)=>{const dw=distTo(x,y,isWater,5200,400);if(dw>5200)return 1e9;const cd=cityD(x,y);if(cd<4000)return 1e9;return dw/3500},{maxRange:200});if(!s)return;
 const P=take({id:'station',n:'Mulga Downs Station',x0:s.x-W/2,y0:s.y-Hh/2,x1:s.x+W/2,y1:s.y+Hh/2,icon:'#7a5a2a',ik:'cow'});flatten(P.x0,P.y0,P.x1,P.y1,600);
 /* the homestead block, kept tight: about 640 by 420 */
 const hx=s.x+250,hy=s.y-250;P.home={x:hx,y:hy};
 addB(hx-70,hy-55,140,96,.055,'#7f3a2c','house','Homestead');
 addB(hx+110,hy-130,150,92,.08,'#9da1a2','shed','Machinery shed');addB(hx+110,hy+20,132,82,.07,'#a2793e','shed','Hay shed');
 addB(hx-300,hy+40,180,76,.06,'#a99b86','shed','Shearing shed');addB(hx-260,hy-150,78,50,.04,'#c2b495','house','Quarters');
 for(let k=0;k<2;k++)addRound({x:hx-130+k*52,y:hy-150,r:22,hf:.12,tiers:4,col:'#9aa3a8',tank:1,n:'Water tank'});
 const yd={x:hx-560,y:hy+200,w:360,h:250};P.yards=yd;
 const strip={x:s.x-2200,y:s.y-1700,w:2000,h:80};P.strip=strip;BIG.plane={x:strip.x+strip.w+90,y:strip.y-40,a:-.35};BIG.sock={x:strip.x+40,y:strip.y-60};
 addB(strip.x+strip.w+30,strip.y-170,160,110,.07,'#a7abaf','shed','Hangar');
 P.dams=[[s.x-1700,s.y+1300,150],[s.x+2000,s.y+1350,170],[s.x+1850,s.y-1450,130],[s.x-2100,s.y+50,120]];
 for(const[x,y,r]of P.dams)BIG.mills.push({x:x+r*1.6,y:y-r*1.1,r:32,hf:.3,ph:H(x,y,3)*6});
 const px=[s.x-W/2+80,s.x+(H(1,2,3)-.5)*300,s.x+W/2-80],py=[s.y-Hh/2+80,s.y+520,s.y+Hh/2-80];P.pads={px,py};
 for(let k=0;k<38;k++){const d=P.dams[k%2?0:1];BIG.herd.push({hx:d[0]+(H(k,1,41)-.5)*900,hy:d[1]+(H(k,2,41)-.5)*600,ph:H(k,3,41)*TAU,c:H(k,4,41)<.5?'#6a3f28':H(k,4,41)<.78?'#2a2420':'#cbb490'})}
 const stocks=[];for(const[x,y,r]of P.dams)for(let k=0;k<8;k++){const a=H(x,k,5)*TAU,L=380+H(x,k,6)*700;stocks.push([x,y,r,a,L])}
 P.paint=(g,T)=>{
  /* paddocks: each grazed a little differently */
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){const x0=px[i],x1=px[i+1],y0=py[j],y1=py[j+1];if(!inT(T,x0,y0,x1,y1))continue;g.fillStyle=['rgba(176,140,80,.16)','rgba(120,128,70,.14)','rgba(190,150,92,.14)','rgba(150,118,70,.18)'][i*2+j];g.fillRect(x0,y0,x1-x0,y1-y0);
   grain(g,T,x0,y0,x1-x0,y1-y0,58,.5,['rgba(110,92,52,.26)','rgba(208,184,134,.22)','rgba(96,112,60,.22)'],5,16,600+i*2+j)}
  /* cattle pads worn in to each dam, the dams and their troughs */
  g.lineCap='round';for(const[x,y,r,a,L]of stocks){if(!inT(T,x-L-20,y-L-20,x+L+20,y+L+20))continue;g.strokeStyle='rgba(150,110,72,.42)';g.lineWidth=6;g.beginPath();g.moveTo(x+Math.cos(a)*r*1.4,y+Math.sin(a)*r*1.1);g.bezierCurveTo(x+Math.cos(a+.4)*L*.35,y+Math.sin(a+.4)*L*.35,x+Math.cos(a-.3)*L*.7,y+Math.sin(a-.3)*L*.7,x+Math.cos(a)*L,y+Math.sin(a)*L);g.stroke()}
  for(const[x,y,r]of P.dams){if(!inT(T,x-r*2.2,y-r*2,x+r*2.2,y+r*2))continue;g.fillStyle='rgba(120,84,55,.5)';g.fill(blobPath(x,y,r*1.9,r*1.55,x|0,.1));g.fillStyle='#a37a52';g.fill(blobPath(x,y,r*1.55,r*1.25,x|0,.1));
   g.fillStyle='#5f8580';g.fill(blobPath(x,y,r,r*.8,(x|0)+1,.12));g.fillStyle='rgba(255,255,255,.18)';g.fill(blobPath(x-r*.2,y-r*.18,r*.45,r*.16,(x|0)+2,.2));
   g.fillStyle='#7f878c';g.fillRect(x+r*1.3,y+r*.2,46,12);g.fillStyle='#6f9fa4';g.fillRect(x+r*1.3+3,y+r*.2+3,40,6)}
  /* fences with gates */
  fence(g,[[px[0],py[0]],[px[2],py[0]],[px[2],py[2]],[px[0],py[2]]],true);fence(g,[[px[1],py[0]],[px[1],py[2]]]);fence(g,[[px[0],py[1]],[px[2],py[1]]]);
  /* the homestead block */
  if(inT(T,hx-620,hy-260,hx+320,hy+480)){pad(g,hx-330,hy-190,620,380,'#c7ab84',22);grain(g,T,hx-330,hy-190,620,380,20,.6,['rgba(150,120,85,.45)','rgba(220,200,170,.45)'],2,5,611);
   g.fillStyle='#6f9a4a';rrect(g,hx-110,hy-80,220,170,24);g.fill();grain(g,T,hx-110,hy-80,220,170,14,.6,['rgba(80,120,50,.5)','rgba(140,180,90,.4)'],2,5,612);
   g.fillStyle='#4f3a28';g.fillRect(hx-250,hy-90,110,80);g.fillStyle='#5f8a3a';for(let k=0;k<5;k++)g.fillRect(hx-244,hy-84+k*15,98,7);
   g.fillStyle='#b9c0c5';g.fillRect(hx-100,hy+60,70,14);g.fillStyle='#8aa';for(let k=0;k<6;k++)g.fillRect(hx-96+k*11,hy+62,6,10);
   for(const[ox,oy,r]of[[-140,-40,34],[140,-10,30],[-60,140,28],[80,150,32],[-310,-150,26],[260,-170,30],[-320,150,24],[300,160,28]])gtree(g,hx+ox,hy+oy,r,['#3f6a32','#4c7a38','#557c3c'][(ox+oy)&1?1:0]);
   pcar(g,hx+40,hy+120,0,'#f4f4f2',40,18);pcar(g,hx+40,hy+148,0,'#c8a032',44,20);
   /* steel yards: pens, a race, a crush, a loading ramp and a round yard */
   g.fillStyle='#a88660';g.fillRect(yd.x,yd.y,yd.w,yd.h);grain(g,T,yd.x,yd.y,yd.w,yd.h,12,.7,['rgba(110,80,52,.5)','rgba(200,170,130,.35)'],1.5,4,613);
   const yc='rgba(205,210,214,.9)';g.strokeStyle=yc;g.lineWidth=2.5;g.strokeRect(yd.x,yd.y,yd.w,yd.h);for(let k=1;k<4;k++){g.beginPath();g.moveTo(yd.x+yd.w*k/4,yd.y);g.lineTo(yd.x+yd.w*k/4,yd.y+yd.h*.58);g.stroke()}
   g.beginPath();g.moveTo(yd.x,yd.y+yd.h*.58);g.lineTo(yd.x+yd.w,yd.y+yd.h*.58);g.stroke();g.beginPath();g.moveTo(yd.x+yd.w,yd.y+yd.h*.7);g.lineTo(yd.x+yd.w+110,yd.y+yd.h*.7);g.moveTo(yd.x+yd.w,yd.y+yd.h*.82);g.lineTo(yd.x+yd.w+110,yd.y+yd.h*.82);g.stroke();
   g.fillStyle='#6d7478';g.fillRect(yd.x+yd.w+110,yd.y+yd.h*.66,40,44);g.beginPath();g.arc(yd.x-70,yd.y+yd.h*.5,62,0,TAU);g.fillStyle='#b08c64';g.fill();g.stroke()}
  /* the airstrip */
  if(inT(T,strip.x-40,strip.y-220,strip.x+strip.w+260,strip.y+strip.h+40)){pad(g,strip.x,strip.y,strip.w,strip.h,'#d1b48c',8);grain(g,T,strip.x,strip.y,strip.w,strip.h,16,.5,['rgba(170,130,95,.5)','rgba(235,215,185,.4)'],2,5,621);
   g.fillStyle='#fff';for(let k=0;k<=16;k++){g.fillRect(strip.x+k*strip.w/16-5,strip.y-9,10,8);g.fillRect(strip.x+k*strip.w/16-5,strip.y+strip.h+1,10,8)}
   g.fillStyle='rgba(255,255,255,.8)';for(let k=0;k<4;k++){g.fillRect(strip.x+28+k*13,strip.y+12,7,strip.h-24);g.fillRect(strip.x+strip.w-80+k*13,strip.y+12,7,strip.h-24)}
   pad(g,strip.x+strip.w+10,strip.y-200,220,230,'#c7ac86',10)}
  dirt(g,[[strip.x+strip.w+120,strip.y+30],[hx-60,hy-190]],40);dirt(g,[[hx+290,hy+120],[P.dams[1][0]-200,P.dams[1][1]-80]],34);dirt(g,[[hx-330,hy+100],[P.dams[0][0]+220,P.dams[0][1]-120]],34);dirt(g,[[hx+200,hy-190],[P.dams[2][0]-160,P.dams[2][1]+120]],34);
 };
 P.map=g=>{g.strokeStyle='rgba(110,80,50,.8)';g.lineWidth=36;g.strokeRect(px[0],py[0],px[2]-px[0],py[2]-py[0]);g.beginPath();g.moveTo(px[1],py[0]);g.lineTo(px[1],py[2]);g.moveTo(px[0],py[1]);g.lineTo(px[2],py[1]);g.stroke();
  g.fillStyle='#c7ab84';g.fillRect(hx-330,hy-190,620,380);g.fillStyle='#d1b48c';g.fillRect(strip.x,strip.y-20,strip.w,strip.h+40);g.fillStyle='#5f8580';for(const[x,y,r]of P.dams){g.beginPath();g.arc(x,y,r*1.8,0,TAU);g.fill()}};
 P.lab={x:hx,y:hy+260};track(hx+290,hy,21,48)});

/* ---------------- 3. Sunfield Solar Farm (smaller) ---------------- */
MAKE.push(()=>{const W=1900,Hh=1250;
 const s=bestSite(W,Hh,(x,y,S)=>{const cd=cityD(x,y);if(cd<2500||cd>9000)return 1e9;return Math.abs(cd-4500)/4000},{maxRange:150});if(!s)return;
 const P=take({id:'solar',n:'Sunfield Solar Farm',x0:s.x-W/2,y0:s.y-Hh/2,x1:s.x+W/2,y1:s.y+Hh/2,icon:'#2c4f7c',ik:'sun'});flatten(P.x0,P.y0,P.x1,P.y1,500);
 const sub={x:P.x1-300,y:P.y0+70,w:240,h:200};addB(sub.x+10,sub.y+130,120,60,.05,'#d4d6d8','','Substation');for(let k=0;k<3;k++)addRound({x:sub.x+170,y:sub.y+40+k*58,r:18,hf:.08,tiers:3,col:'#7d858c',tank:1,n:'Transformer'});
 const blocks=[];const bx0=P.x0+90,bx1=P.x1-90;for(let by=P.y0+90;by<P.y1-120;by+=380){for(let bx=bx0;bx<bx1;bx+=560){const w=Math.min(520,bx1-bx),h=Math.min(340,P.y1-110-by);if(w<200||h<150)continue;if(bx+w>sub.x-30&&by<sub.y+sub.h+30)continue;blocks.push([bx,by,w,h])}}
 P.paint=(g,T)=>{g.fillStyle='#c4ae88';g.fillRect(P.x0+20,P.y0+20,W-40,Hh-40);grain(g,T,P.x0,P.y0,W,Hh,24,.55,['rgba(140,120,80,.35)','rgba(222,204,165,.35)','rgba(120,130,80,.25)'],2,7,701);
  /* perimeter road and fence */
  g.strokeStyle='#b39a74';g.lineWidth=36;g.strokeRect(P.x0+50,P.y0+50,W-100,Hh-100);fence(g,[[P.x0+20,P.y0+20],[P.x1-20,P.y0+20],[P.x1-20,P.y1-20],[P.x0+20,P.y1-20]],true,'rgba(110,115,120,.85)',30);
  /* blocks of single-axis trackers, each row a line of tilted panels with a shadow to the south-east */
  for(const[bx,by,bw,bh]of blocks){if(!inT(T,bx-20,by-20,bx+bw+30,by+bh+30))continue;
   for(let x=bx;x<bx+bw-30;x+=38){g.fillStyle='rgba(25,30,40,.32)';g.fillRect(x+12,by+6,24,bh);g.fillStyle='#1c3253';g.fillRect(x,by,22,bh);g.fillStyle='#29507f';g.fillRect(x+2,by,8,bh);
    g.strokeStyle='rgba(190,215,245,.35)';g.lineWidth=1;g.beginPath();for(let y=by+12;y<by+bh;y+=12){g.moveTo(x,y);g.lineTo(x+22,y)}g.stroke();g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x+3,by,2,bh)}
   g.fillStyle='#e8ebee';g.fillRect(bx+bw-22,by+bh/2-14,18,28);g.fillStyle='#9aa';g.fillRect(bx+bw-20,by+bh/2-12,14,6)}
  /* the substation: gravel, gantries, bays */
  if(inT(T,sub.x,sub.y,sub.x+sub.w,sub.y+sub.h)){g.fillStyle='#a9a39a';g.fillRect(sub.x,sub.y,sub.w,sub.h);grain(g,T,sub.x,sub.y,sub.w,sub.h,8,.6,['rgba(130,125,118,.6)','rgba(200,195,188,.6)'],1,3,711);
   g.strokeStyle='#5a5f64';g.lineWidth=3;for(let k=0;k<4;k++){g.beginPath();g.moveTo(sub.x+20,sub.y+24+k*28);g.lineTo(sub.x+140,sub.y+24+k*28);g.stroke()}g.strokeStyle='#d0d4d8';g.lineWidth=1.5;for(let k=0;k<5;k++){g.strokeRect(sub.x+22+k*24,sub.y+16,14,96)}
   fence(g,[[sub.x,sub.y],[sub.x+sub.w,sub.y],[sub.x+sub.w,sub.y+sub.h],[sub.x,sub.y+sub.h]],true,'rgba(90,95,100,.9)',20)}};
 P.map=g=>{g.fillStyle='#c4ae88';g.fillRect(P.x0,P.y0,W,Hh);g.fillStyle='#29507f';for(const[bx,by,bw,bh]of blocks)g.fillRect(bx,by,bw,bh);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=18;for(const[bx,by,bw,bh]of blocks){g.beginPath();for(let x=bx+40;x<bx+bw;x+=80){g.moveTo(x,by);g.lineTo(x,by+bh)}g.stroke()}};
 P.lab={x:s.x,y:P.y1};track(P.x1-160,P.y0+300,31,44)});

/* ---------------- 4. Westwind Wind Farm: a cluster on the low coastal plain ---------------- */
MAKE.push(()=>{const W=2700,Hh=2100;
 const s=bestSite(W,Hh,(x,y,S)=>{const ds=distTo(x,y,isSea,4200,350);if(ds>4200||ds<1500)return 1e9;return ds/4000+S.mean/80},{maxRange:150,maxMean:110});if(!s)return;
 const P=take({id:'wind',n:'Westwind Wind Farm',x0:s.x-W/2,y0:s.y-Hh/2,x1:s.x+W/2,y1:s.y+Hh/2,icon:'#4a7a9a',ik:'wind'});flatten(P.x0,P.y0,P.x1,P.y1,500);
 const pts=[];for(let j=0;j<3;j++)for(let i=0;i<4;i++){const x=P.x0+300+i*700+(j%2)*180+(H(i,j,81)-.5)*120,y=P.y0+330+j*700+(H(i,j,82)-.5)*120;if(x>P.x1-200)continue;const t=tAt(x,y);if(!(t&1)||(t&BAD))continue;pts.push({x,y})}
 const wind=-.7;pts.forEach((p,i)=>{BIG.turb.push({x:p.x,y:p.y,ph:H(i,5,81)*TAU,sp:1.05+H(i,6,81)*.25,yaw:wind});addRound({x:p.x,y:p.y,r:15,hf:.04,tiers:2,col:'#dfe3e6',n:'Wind turbine'})});
 const subx=P.x1-260,suby=P.y1-200;P.paint=(g,T)=>{const rows=[0,1,2].map(j=>pts.filter((p,i)=>Math.floor(i/4)===j||Math.abs(p.y-(P.y0+330+j*700))<200));
  for(const r of rows)if(r.length>1)dirt(g,r.map(p=>[p.x+70,p.y+40]),34,'#c2a77f');dirt(g,[[P.x0+370,P.y0+370],[P.x0+370,P.y1-330]],34,'#c2a77f');dirt(g,[[P.x0+370,P.y1-330],[subx,suby]],34,'#c2a77f');
  for(const p of pts){if(!inT(T,p.x-140,p.y-140,p.x+180,p.y+140))continue;g.fillStyle='rgba(80,70,60,.25)';g.beginPath();g.arc(p.x,p.y,66,0,TAU);g.fill();g.fillStyle='#bdb3a2';g.beginPath();g.arc(p.x,p.y,54,0,TAU);g.fill();g.fillStyle='#d7d2c8';g.beginPath();g.arc(p.x,p.y,22,0,TAU);g.fill();
   g.fillStyle='#a89e8c';g.fillRect(p.x+36,p.y-30,110,60);grain(g,T,p.x+36,p.y-30,110,60,8,.6,['rgba(120,110,95,.5)','rgba(200,190,175,.5)'],1,3,801)}
  if(inT(T,subx-100,suby-90,subx+100,suby+90)){g.fillStyle='#a9a39a';g.fillRect(subx-90,suby-80,180,160);g.strokeStyle='#5a5f64';g.lineWidth=3;for(let k=0;k<3;k++){g.beginPath();g.moveTo(subx-70,suby-50+k*40);g.lineTo(subx+70,suby-50+k*40);g.stroke()}fence(g,[[subx-90,suby-80],[subx+90,suby-80],[subx+90,suby+80],[subx-90,suby+80]],true,'rgba(90,95,100,.9)',20)}};
 P.map=g=>{for(const p of pts){g.fillStyle='rgba(30,40,50,.6)';g.beginPath();g.arc(p.x+30,p.y+30,95,0,TAU);g.fill();g.fillStyle='#f4f6f7';g.beginPath();g.arc(p.x,p.y,90,0,TAU);g.fill();g.strokeStyle='#7d8a94';g.lineWidth=22;g.beginPath();for(let b=0;b<3;b++){const a=-1.57+b*TAU/3;g.moveTo(p.x,p.y);g.lineTo(p.x+Math.cos(a)*80,p.y+Math.sin(a)*80)}g.stroke()}};
 P.lab={x:s.x,y:P.y1};track(subx,suby+80,41,40)});

/* ---------------- 5. Red Rock Prison: remote, but near a highway ---------------- */
MAKE.push(()=>{const W=2000,Hh=1600,Wo=W+500,Ho=Hh+700;
 const s=bestSite(Wo,Ho,(x,y,S)=>{const cd=cityD(x,y);if(cd<6000)return 1e9;const dr=distTo(x,y+Ho/2,isRoad,3500,300);if(dr>3500)return 1e9;return dr/3000+Math.max(0,12000-cd)/12000},{maxRange:160});if(!s)return;
 const P=take({id:'prison',n:'Red Rock Prison',x0:s.x-Wo/2,y0:s.y-Ho/2,x1:s.x+Wo/2,y1:s.y+Ho/2,icon:'#5a4a4a',ik:'bars'});flatten(P.x0,P.y0,P.x1,P.y1,500);
 const x0=s.x-W/2,y0=s.y-Hh/2-150,x1=x0+W,y1=y0+Hh,T=26,gate=s.x+W*.2;
 const WC='#c2b6a3';addB(x0,y0,W,T,.08,WC,'stone','');addB(x0,y0,T,Hh,.08,WC,'stone','');addB(x1-T,y0,T,Hh,.08,WC,'stone','');addB(x0,y1-T,gate-110-x0,T,.08,WC,'stone','');addB(gate+110,y1-T,x1-gate-110,T,.08,WC,'stone','');
 for(const[x,y]of[[x0,y0],[x1,y0],[x0,y1],[x1,y1],[s.x,y0],[x0,(y0+y1)/2],[x1,(y0+y1)/2]])addB(x-32,y-32,64,64,.17,'#6b5c4c','','Guard tower');
 for(let k=0;k<3;k++)addB(x0+150+k*400,y0+140,290,520,.1,'#a69c8f','stone','Cell block '+'ABC'[k]);
 addB(x1-560,y0+140,390,230,.08,'#7f8a92','shed','Workshop');addB(x1-470,y0+460,290,170,.06,'#a2998b','','Kitchen');addB(gate-250,y1-400,500,200,.07,'#c9c0ae','','Administration');addB(gate-70,y1+180,140,90,.05,'#c9c0ae','','Gatehouse');
 const yard={x:x0+150,y:y0+780,w:1150,h:600};P.yard=yard;const park={x:gate-520,y:y1+300,w:1040,h:240};
 P.paint=(g,Tq)=>{g.fillStyle='rgba(150,95,60,.22)';g.fillRect(P.x0,P.y0,Wo,Ho);
  g.fillStyle='#b4875f';g.fillRect(x0-170,y0-170,W+340,Hh+340);grain(g,Tq,x0-170,y0-170,W+340,Hh+340,22,.5,['rgba(130,90,60,.45)','rgba(210,170,130,.35)'],2,6,901);
  g.fillStyle='#a8a196';g.fillRect(x0,y0,W,Hh);grain(g,Tq,x0,y0,W,Hh,24,.45,['rgba(140,135,125,.4)','rgba(200,196,188,.4)'],2,6,902);
  /* patrol road and the double razor-wire fence */
  g.strokeStyle='#8f8a84';g.lineWidth=40;g.strokeRect(x0-95,y0-95,W+190,Hh+190);
  for(const m of[170,140]){g.strokeStyle='rgba(60,62,66,.85)';g.lineWidth=2.5;g.strokeRect(x0-m,y0-m,W+2*m,Hh+2*m);g.strokeStyle='rgba(215,218,224,.75)';g.lineWidth=1.5;const L=2*(W+Hh+4*m);g.beginPath();
   for(let k=0;k<L;k+=9){let x,y;const a=W+2*m,b=Hh+2*m;if(k<a){x=x0-m+k;y=y0-m}else if(k<a+b){x=x0+W+m;y=y0-m+k-a}else if(k<2*a+b){x=x0+W+m-(k-a-b);y=y0+Hh+m}else{x=x0-m;y=y0+Hh+m-(k-2*a-b)}if(!inT(Tq,x-8,y-8,x+8,y+8))continue;g.moveTo(x+4,y);g.arc(x,y,4,0,TAU)}g.stroke()}
  /* the oval with a running track, courts, garden beds */
  if(inT(Tq,yard.x,yard.y,yard.x+yard.w,yard.y+yard.h)){g.fillStyle='#c79a6a';rrect(g,yard.x,yard.y,yard.w*.6,yard.h,120);g.fill();g.fillStyle='#7a9a48';rrect(g,yard.x+50,yard.y+50,yard.w*.6-100,yard.h-100,80);g.fill();grain(g,Tq,yard.x+50,yard.y+50,yard.w*.6-100,yard.h-100,12,.5,['rgba(90,120,55,.5)','rgba(150,180,100,.4)'],2,4,903);
   g.strokeStyle='rgba(255,255,255,.65)';g.lineWidth=2.5;for(let k=0;k<3;k++){rrect(g,yard.x+12+k*12,yard.y+12+k*12,yard.w*.6-24-k*24,yard.h-24-k*24,110-k*10);g.stroke()}
   const cx=yard.x+yard.w*.66;for(let k=0;k<2;k++){const cy=yard.y+k*280;g.fillStyle='#6f757c';g.fillRect(cx,cy,yard.w*.32,240);g.strokeStyle='#f2f2f2';g.lineWidth=2.5;g.strokeRect(cx+14,cy+14,yard.w*.32-28,212);g.beginPath();g.moveTo(cx+yard.w*.16,cy+14);g.lineTo(cx+yard.w*.16,cy+226);g.stroke();g.beginPath();g.arc(cx+yard.w*.16,cy+120,30,0,TAU);g.stroke()}}
  if(inT(Tq,x1-560,y0+680,x1-160,y0+1000)){g.fillStyle='#5a4130';g.fillRect(x1-560,y0+690,380,260);g.fillStyle='#6d9a42';for(let k=0;k<8;k++)g.fillRect(x1-548,y0+702+k*31,356,14)}
  /* car park and the road in */
  if(inT(Tq,park.x-20,park.y-20,park.x+park.w+20,park.y+park.h+20)){g.fillStyle='#55595e';g.fillRect(park.x,park.y,park.w,park.h);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;for(let k=0;k<=26;k++){g.beginPath();g.moveTo(park.x+k*40,park.y);g.lineTo(park.x+k*40,park.y+70);g.moveTo(park.x+k*40,park.y+park.h-70);g.lineTo(park.x+k*40,park.y+park.h);g.stroke()}
   for(let k=0;k<26;k++){if(H(k,1,904)<.35)continue;pcar(g,park.x+20+k*40,park.y+36,Math.PI/2,['#f4f4f2','#1b1b1f','#adb5bd','#d7263d','#2f6fe0','#f4f4f2'][k%6],32,16)}for(let k=0;k<26;k++){if(H(k,2,904)<.5)continue;pcar(g,park.x+20+k*40,park.y+park.h-36,Math.PI/2,['#adb5bd','#f4f4f2','#c8a032','#1b1b1f'][k%4],32,16)}}
  pad(g,gate-110,y1-20,220,240,'#8f8a84',8);dirt(g,[[gate,y1+220],[gate,park.y]],70,'#8a8580',false)};
 P.map=g=>{g.fillStyle='#b4875f';g.fillRect(x0-170,y0-170,W+340,Hh+340);g.fillStyle='#a8a196';g.fillRect(x0,y0,W,Hh);g.fillStyle='#7a9a48';g.fillRect(yard.x+50,yard.y+50,yard.w*.6-100,yard.h-100);g.fillStyle='#8a8078';for(let k=0;k<3;k++)g.fillRect(x0+150+k*400,y0+140,290,520);g.strokeStyle='#4a3a30';g.lineWidth=40;g.strokeRect(x0,y0,W,Hh)};
 P.lab={x:s.x,y:P.y1};track(gate,park.y+park.h,51,62)});

/* ---------------- 6. Roadhouses on the long highways ---------------- */
MAKE.push(()=>{const names=['Dingo Flat Roadhouse','Spinifex Roadhouse','Last Chance Roadhouse'],got=[];
 const cand=[];for(const Hw of[...(window.XROADS||[]),...(typeof HWYS!=='undefined'?HWYS:[])]){if(!Hw||!Hw.nodes)continue;for(let k=2;k<Hw.nodes.length-2;k++){const A=NODES[Hw.nodes[k]],Bn=NODES[Hw.nodes[k+1]];if(!A||!Bn)continue;
   const cd=cityD(A.x,A.y);if(cd<4200)continue;const e=E(A.x,A.y);let r=0;for(let q=0;q<8;q++){const a=q/8*TAU;r=Math.max(r,Math.abs(E(A.x+Math.cos(a)*600,A.y+Math.sin(a)*600)-e))}
   if(tAt(A.x,A.y)&(4096|512))continue;cand.push({A,Bn,sc:r/40+e/150-cd/20000})}}
 cand.sort((a,b)=>a.sc-b.sc);
 for(const c of cand){if(got.length>=3)break;if(got.some(q=>hyp(q.x-c.A.x,q.y-c.A.y)<8000))continue;if(BIG.taken.some(([a,b,cc,d])=>c.A.x>a-2000&&c.A.x<cc+2000&&c.A.y>b-2000&&c.A.y<d+2000))continue;
  const dx=c.Bn.x-c.A.x,dy=c.Bn.y-c.A.y,l=hyp(dx,dy)||1,nx=-dy/l,ny=dx/l;let done=false;
  for(const sd of[1,-1]){if(done)break;for(let off=300;off<=560&&!done;off+=40){const cx=c.A.x+nx*off*sd,cy=c.A.y+ny*off*sd,w=640,h=460;if(!free(cx-w/2,cy-h/2,cx+w/2,cy+h/2))continue;
    let ok=true;for(let y=cy-h/2-400;y<=cy+h/2+400&&ok;y+=60)for(let x=cx-w/2-400;x<=cx+w/2+400;x+=60){const t=tAt(x,y),inside=x>=cx-w/2&&x<=cx+w/2&&y>=cy-h/2&&y<=cy+h/2;if(inside&&(!(t&1)||(t&(BAD|4096|512))))ok=false;if(!inside&&isSea(x,y))ok=false}if(!ok)continue;
    done=true;const i=got.length,P=take({id:'rh'+i,n:names[i],x0:cx-w/2,y0:cy-h/2,x1:cx+w/2,y1:cy+h/2,icon:'#c0392b',ik:'fuel'});got.push({x:cx,y:cy});flatten(P.x0,P.y0,P.x1,P.y1,300);
    addB(cx-250,cy-190,210,100,.055,'#e6dccb','fuel','ROADHOUSE');addB(cx+10,cy-190,150,92,.065,'#8e9aa4','shed','Workshop');addB(cx+190,cy-190,80,60,.04,'#c9c2b0','','');
    for(let k=0;k<2;k++)addRound({x:cx+260,y:cy-60+k*56,r:22,hf:.1,tiers:3,col:'#9aa3a8',tank:1,n:'Water tank'});
    P.canopy={x:cx-170,y:cy-50,w:240,h:110};BIG.canopies.push(P.canopy);
    const road=nearestRoad(cx,cy)||{x:c.A.x,y:c.A.y};P.label={x:cx,y:cy+h/2};
    P.paint=(g,T)=>{dirt(g,[[cx,cy],[road.x,road.y]],200,'#ad9472',false);g.fillStyle='rgba(70,52,36,.3)';rrect(g,cx-w/2-10,cy-h/2-10,w+20,h+20,34);g.fill();g.fillStyle='#bba37e';rrect(g,cx-w/2,cy-h/2,w,h,30);g.fill();
     grain(g,T,cx-w/2,cy-h/2,w,h,14,.55,['rgba(150,120,85,.45)','rgba(215,195,165,.45)','rgba(110,95,80,.35)'],2,5,1001+i);
     g.fillStyle='#6f7276';rrect(g,cx-200,cy-70,300,160,14);g.fill();g.fillStyle='rgba(30,30,30,.35)';for(let k=0;k<3;k++){g.fillRect(cx-130+k*80,cy-10,26,40)}g.fillStyle='#e8e8e8';for(let k=0;k<3;k++)g.fillRect(cx-128+k*80,cy-8,22,36);g.fillStyle='#c0392b';for(let k=0;k<3;k++)g.fillRect(cx-128+k*80,cy-8,22,8);
     g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=2;for(let k=0;k<6;k++){g.beginPath();g.moveTo(cx-300+k*40,cy+110);g.lineTo(cx-300+k*40,cy+170);g.stroke()}pcar(g,cx-280,cy+140,Math.PI/2,'#f4f4f2',32,16);pcar(g,cx-200,cy+140,Math.PI/2,'#c8a032',34,17);
     roadTrain(g,cx+300,cy+150,0,['#c8a032','#2f6fb0','#d7263d'][i],3);roadTrain(g,cx+300,cy+200,0,['#1b1b1f','#f4f4f2','#2b7a3a'][i],2);
     for(const[ox,oy,r]of[[-300,-210,30],[290,-220,26],[-320,60,28],[300,40,24]])gtree(g,cx+ox,cy+oy,r,'#556b36');
     g.fillStyle='#555';g.fillRect(cx-w/2+30,cy+h/2-60,6,56);g.fillStyle='#e6b422';rrect(g,cx-w/2+4,cy+h/2-96,60,38,6);g.fill();g.fillStyle='#c0392b';g.fillRect(cx-w/2+8,cy+h/2-92,52,10);
     g.fillStyle='#3a3a3a';for(let k=0;k<6;k++){g.beginPath();g.arc(cx+200+(k%3)*22,cy-100+Math.floor(k/3)*22,10,0,TAU);g.fill()}};
    P.map=g=>{g.fillStyle='#bba37e';g.fillRect(cx-w/2,cy-h/2,w,h);g.fillStyle='#c0392b';g.fillRect(cx-250,cy-190,210,100)}}}}});

/* ---------------- 7. Golden Plains: pivots in the farm belt, silos on the railway ---------------- */
MAKE.push(()=>{const W=4100,Hh=2700;
 const s=bestSite(W,Hh,(x,y,S)=>{const dw=distTo(x,y,isWater,6000,400),dr=distTo(x,y,isRail,5000,400),cd=cityD(x,y);if(cd<2500)return 1e9;return (1-S.farm)*.6+Math.min(dw,6000)/2500+Math.min(dr,5000)/6000+cd/30000},{maxRange:180,forest:true});if(!s)return;
 const P=take({id:'plains',n:'Golden Plains',x0:s.x-W/2,y0:s.y-Hh/2,x1:s.x+W/2,y1:s.y+Hh/2,icon:'#b8962f',ik:'wheat'});flatten(P.x0,P.y0,P.x1,P.y1,500);
 const piv=[[s.x-1300,s.y-380,800,0],[s.x+330,s.y-380,800,1],[s.x-500,s.y+830,520,2],[s.x+1220,s.y+760,560,3]];P.piv=piv;
 for(const[x,y,r,i]of piv)BIG.pivots.push({x,y,r,ph:H(i,1,91)*TAU,sp:.012+H(i,2,91)*.008});
 /* silos as close to the railway as the block allows */
 let sx=s.x+1600,sy=s.y-850;{const R=distTo(sx,sy,isRail,2500,100);if(R<2500){for(let k=0;k<40;k++){const a=k/40*TAU,px=sx+Math.cos(a)*R,py=sy+Math.sin(a)*R;if(isRail(px,py)){const f=(R-180)/R;if(f>0){const qx=sx+(px-sx)*f,qy=sy+(py-sy)*f;if(qx>P.x0+300&&qx<P.x1-300&&qy>P.y0+300&&qy<P.y1-300){sx=qx;sy=qy}}break}}}}
 for(let k=0;k<6;k++)addRound({x:sx-120+(k%3)*120,y:sy-60+Math.floor(k/3)*120,r:54,hf:.45,tiers:10,col:'#d7dbde',tank:1,n:'Grain silo'});
 addB(sx+150,sy-110,60,60,.55,'#b9bec2','','Elevator');addB(sx-200,sy+150,320,130,.08,'#a9b1b7','shed','Grain shed');addB(sx-430,sy-80,150,100,.05,'#7a5a40','house','Farmhouse');
 const corners=blobPath(s.x,s.y,W*.5,Hh*.5,93,.03);
 P.paint=(g,T)=>{/* stubble between the circles: straight rows */
  g.fillStyle='rgba(200,174,108,.92)';g.fill(corners);g.save();g.clip(corners);g.strokeStyle='rgba(150,120,70,.25)';g.lineWidth=3;g.beginPath();for(let x=Math.floor(T.x/22)*22-T.h;x<T.x+T.w;x+=22){g.moveTo(x,T.y);g.lineTo(x+T.h*.18,T.y+T.h)}g.stroke();g.restore();
  const cols=[['#c9a83a','#b8962f'],['#6f9a3a','#5f8a32'],['#8aa847','#7a9a3d'],['#d4b25a','#c3a04c']];
  for(const[x,y,r,i]of piv){if(!inT(T,x-r-20,y-r-20,x+r+20,y+r+20))continue;g.fillStyle='rgba(90,70,40,.3)';g.beginPath();g.arc(x,y,r+16,0,TAU);g.fill();const[c1,c2]=cols[i%4];
   const gr=g.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);gr.addColorStop(0,shade(c1,.08));gr.addColorStop(1,c2);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
   /* crop rows follow the arm round, wheel tracks every 120 */
   g.strokeStyle='rgba(60,50,25,.16)';g.lineWidth=2;for(let rr2=10;rr2<r;rr2+=9){g.beginPath();g.arc(x,y,rr2,0,TAU);g.stroke()}g.strokeStyle='rgba(110,85,50,.45)';g.lineWidth=5;for(let rr2=120;rr2<r;rr2+=120){g.beginPath();g.arc(x,y,rr2,0,TAU);g.stroke()}
   /* a freshly cut slice */
   g.fillStyle='rgba(176,140,90,.55)';g.beginPath();g.moveTo(x,y);g.arc(x,y,r,i*1.3,i*1.3+.6);g.closePath();g.fill();grain(g,T,x-r,y-r,2*r,2*r,26,.35,['rgba(80,70,30,.25)','rgba(250,240,190,.2)'],2,6,1101+i,(px,py)=>hyp(px-x,py-y)<r);
   g.fillStyle='#777';g.beginPath();g.arc(x,y,16,0,TAU);g.fill();g.fillStyle='#aaa';g.beginPath();g.arc(x,y,8,0,TAU);g.fill()}
  if(inT(T,sx-560,sy-240,sx+340,sy+340)){pad(g,sx-540,sy-220,860,540,'#bca37f',20);grain(g,T,sx-540,sy-220,860,540,16,.55,['rgba(150,125,90,.45)','rgba(215,195,160,.45)'],2,5,1111);
   for(let k=0;k<3;k++)pcar(g,sx+250,sy+60+k*44,0,['#c8a032','#2f6fb0','#d7263d'][k],70,24)}
  dirt(g,[[sx-100,sy+330],[s.x-1300,s.y+440],[s.x-1300,P.y1-60]],40);dirt(g,[[s.x+330,s.y+440],[s.x+330,P.y1-60]],34)};
 P.map=g=>{g.fillStyle='rgba(206,180,112,.7)';g.fill(corners);for(const[x,y,r,i]of piv){g.fillStyle=['#c9a83a','#6f9a3a','#8aa847','#d4b25a'][i];g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.strokeStyle='rgba(60,50,25,.35)';g.lineWidth=20;g.beginPath();g.arc(x,y,r*.6,0,TAU);g.stroke()}g.fillStyle='#e4e7ea';for(let k=0;k<6;k++){g.beginPath();g.arc(sx-120+(k%3)*120,sy-60+Math.floor(k/3)*120,54,0,TAU);g.fill()}};
 P.lab={x:s.x,y:P.y1};track(sx-100,sy+330,61,44)});

/* ---------------- 8. Tin Creek: the mine's old company town ---------------- */
MAKE.push(()=>{const W=2000,Hh=1400;const M=BIG.places.find(p=>p.id==='mine');
 const s=bestSite(W,Hh,(x,y,S)=>{if(!M)return 0;const d=hyp((M.x0+M.x1)/2-x,(M.y0+M.y1)/2-y);if(d<4500)return 1e9;return Math.abs(d-6500)/2500},{maxRange:170,gap:2500});if(!s)return;
 const P=take({id:'ghost',n:'Tin Creek (abandoned)',x0:s.x-W/2,y0:s.y-Hh/2,x1:s.x+W/2,y1:s.y+Hh/2,icon:'#6a5a4a',ik:'ghost'});flatten(P.x0,P.y0,P.x1,P.y1,400);
 const lots=[];for(let i=0;i<7;i++)for(const sd of[-1,1]){if(H(i,sd+3,101)<.2)continue;const w=150+H(i,sd,102)*50,h=100+H(i,sd,103)*36,x=s.x-800+i*228,y=sd<0?s.y-80-h:s.y+80;lots.push([x,y,w,h,i*2+(sd>0)])}
 const ruins=[];lots.forEach(([x,y,w,h,k])=>{if(H(k,7,104)<.5){ruins.push([x,y,w,h,k]);return}addB(x,y,w,h,.025+H(k,1,104)*.025,['#7a4a30','#6e5d4d','#8a5a38','#5e5246','#7d6a52'][k%5],'shed','')});
 addB(s.x-140,s.y-420,260,150,.06,'#7b5c45','stone','Tin Creek Hotel');
 addRound({x:s.x+680,y:s.y-430,r:30,hf:.36,tiers:7,col:'#8a5a3c',tank:1,n:'Old water tower'});BIG.mills.push({x:s.x+720,y:s.y+420,r:30,hf:.28,ph:0,broke:1});
 P.paint=(g,T)=>{g.fillStyle='rgba(150,100,60,.2)';g.fill(blobPath(s.x,s.y,W*.55,Hh*.55,201,.08));grain(g,T,P.x0,P.y0,W,Hh,30,.5,['rgba(120,85,55,.35)','rgba(190,150,110,.3)','rgba(110,120,70,.25)'],3,10,1201);
  dirt(g,[[s.x-1000,s.y],[s.x+1000,s.y]],100,'#b38b62');dirt(g,[[s.x+170,s.y-640],[s.x+170,s.y+640]],60,'#b38b62');
  /* the old kerbs along the main street, mostly gone */
  g.fillStyle='rgba(200,190,170,.6)';for(let k=0;k<40;k++){if(H(k,1,1202)<.4)continue;g.fillRect(s.x-900+k*45,s.y-56,34,5);if(H(k,2,1202)<.5)g.fillRect(s.x-900+k*45,s.y+52,34,5)}
  /* roofless ruins: broken walls round rubble and weeds */
  for(const[x,y,w,h,k]of ruins){if(!inT(T,x-10,y-10,x+w+10,y+h+10))continue;g.fillStyle='#8a7462';g.fillRect(x,y,w,h);grain(g,T,x,y,w,h,10,.7,['#6d5a4a','#a08a74','#5d6b3a','#4a3a2e'],2,6,1210+k);
   g.strokeStyle='#5a4636';g.lineWidth=9;g.lineCap='butt';[[x,y,x+w,y],[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y]].forEach(([a,b,c,d],q)=>{const f0=H(k,q,201)*.3,f1=.55+H(k,q,202)*.45;g.beginPath();g.moveTo(a+(c-a)*f0,b+(d-b)*f0);g.lineTo(a+(c-a)*f1,b+(d-b)*f1);g.stroke()});
   g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+6,y+h,w,6);g.fillStyle='#7a6a5c';g.fillRect(x+w*.4,y+h*.3,w*.2,h*.25)}
  /* rusted car bodies, dead trees */
  for(let k=0;k<6;k++){const x=s.x-760+H(k,1,1206)*1500,y=s.y+(H(k,2,1206)-.5)*1000,a=H(k,3,1206)*TAU;if(!inT(T,x-40,y-40,x+40,y+40))continue;g.save();g.translate(x,y);g.rotate(a);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-22,-8,50,22);g.fillStyle='#7a4a2e';rrect(g,-26,-11,52,22,5);g.fill();g.fillStyle='#4a3a30';g.fillRect(-6,-9,18,18);g.fillStyle='#a0603a';g.fillRect(-24,-9,10,6);g.restore()}
  g.strokeStyle='#6d6258';g.lineCap='round';for(let k=0;k<7;k++){const x=s.x-900+H(k,1,1207)*1800,y=s.y+(H(k,2,1207)-.5)*1200;if(!inT(T,x-60,y-60,x+60,y+60)||Math.abs(y-s.y)<90)continue;g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.arc(x+14,y+16,26,0,TAU);g.fill();for(let b=0;b<6;b++){const a=H(k,b,1208)*TAU,L=18+H(k,b,1209)*24;g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);g.stroke();g.lineWidth=1.5;g.beginPath();g.moveTo(x+Math.cos(a)*L*.6,y+Math.sin(a)*L*.6);g.lineTo(x+Math.cos(a+.5)*L*.9,y+Math.sin(a+.5)*L*.9);g.stroke()}}
  /* the cemetery */
  if(inT(T,s.x+380,s.y+200,s.x+660,s.y+420)){g.fillStyle='rgba(110,100,60,.4)';g.fillRect(s.x+380,s.y+200,270,210);for(let k=0;k<18;k++){if(H(k,1,1210)<.15)continue;const gx=s.x+400+(k%6)*40,gy=s.y+225+Math.floor(k/6)*58;g.fillStyle='rgba(0,0,0,.25)';g.fillRect(gx+3,gy+3,12,22);g.fillStyle='#d8d2c4';g.fillRect(gx,gy,12,22);g.fillStyle='#8a8070';g.fillRect(gx+5,gy+3,2,10);g.fillRect(gx+2,gy+6,8,2)}
   fence(g,[[s.x+380,s.y+200],[s.x+650,s.y+200],[s.x+650,s.y+410],[s.x+380,s.y+410]],true,'rgba(70,55,40,.8)',22)}};
 P.map=g=>{g.fillStyle='rgba(150,100,60,.55)';g.fill(blobPath(s.x,s.y,W*.5,Hh*.5,201,.08));g.fillStyle='#7a6a5a';for(const[x,y,w,h]of lots)g.fillRect(x,y,w,h)};
 P.lab={x:s.x,y:P.y1};track(s.x-1000,s.y,71,50)});

/* ---------------- build them all ---------------- */
const T0=Date.now();for(const f of MAKE){try{f()}catch(e){console.warn('big24 place',e)}}
console.log('big24 places ('+(Date.now()-T0)+' ms)',BIG.places.map(p=>p.n+' '+Math.round((p.x0+p.x1)/2)+','+Math.round((p.y0+p.y1)/2)).join(' | '));

/* paint into the ground squares: wrap the river painter, which every detailed square calls last */
const _riv=window.d12Rivers;window.d12Rivers=function(g,x0,y0,w,h){_riv.apply(this,arguments);try{const T={x:x0,y:y0,w,h};
 for(const Tk of BIG.tracks)if(Tk.x1>x0&&Tk.x0<x0+w&&Tk.y1>y0&&Tk.y0<y0+h){g.save();dirt(g,Tk.pts,Tk.w);g.restore()}
 for(const P of BIG.places)if(P.paint&&P.x1+700>x0&&P.x0-700<x0+w&&P.y1+700>y0&&P.y0-700<y0+h){g.save();P.paint(g,T);g.restore()}}catch(e){if(!BIG.err){BIG.err=1;console.warn('big24 paint',e)}}};
try{if(typeof CHUNKS!=='undefined')for(const k of[...CHUNKS.keys()]){const[i,j]=k.split(',').map(Number),X=i*CH,Y=j*CH;if(BIG.places.some(P=>X<P.x1+700&&X+CH>P.x0-700&&Y<P.y1+700&&Y+CH>P.y0-700)||BIG.tracks.some(T=>X<T.x1&&X+CH>T.x0&&Y<T.y1&&Y+CH>T.y0))CHUNKS.delete(k)}}catch(e){}
if(window.CANOPY){const _b=CANOPY.block;CANOPY.block=function(x,y,r){for(const P of BIG.places)if(x>P.x0-40&&x<P.x1+40&&y>P.y0-40&&y<P.y1+40)return true;
 for(const T of BIG.tracks)if(x>T.x0&&x<T.x1&&y>T.y0&&y<T.y1){const p=T.pts;for(let i=1;i<p.length;i++)if(distSeg(x,y,p[i-1][0],p[i-1][1],p[i][0],p[i][1])<T.w/2+(r||0)*.6+8)return true}
 return _b?_b(x,y,r):false}}
if(typeof regionName==='function'){const _rn=regionName;regionName=function(x,y){for(const P of BIG.places)if(x>P.x0-150&&x<P.x1+150&&y>P.y0-150&&y<P.y1+150)return P.n;return _rn(x,y)}}
/* the map: each place drawn in the map's own style, with a small sign and its name */
const ICON={pick:(g,X,Y)=>{g.beginPath();g.moveTo(X-3.5,Y+3.5);g.lineTo(X+3,Y-3);g.moveTo(X,Y-4);g.quadraticCurveTo(X+4,Y-4,X+4,Y);g.stroke()},cow:(g,X,Y)=>{g.beginPath();g.ellipse(X,Y+.5,3.6,2.2,0,0,TAU);g.fill();g.fillRect(X+2.6,Y-2.4,2.4,2.4)},
 sun:(g,X,Y)=>{g.beginPath();g.arc(X,Y,2,0,TAU);g.fill();for(let k=0;k<8;k++){const a=k/8*TAU;g.beginPath();g.moveTo(X+Math.cos(a)*3,Y+Math.sin(a)*3);g.lineTo(X+Math.cos(a)*4.5,Y+Math.sin(a)*4.5);g.stroke()}},
 wind:(g,X,Y)=>{for(let b=0;b<3;b++){const a=-1.57+b*TAU/3;g.beginPath();g.moveTo(X,Y);g.lineTo(X+Math.cos(a)*4.6,Y+Math.sin(a)*4.6);g.stroke()}},bars:(g,X,Y)=>{for(let k=-1;k<=1;k++){g.beginPath();g.moveTo(X+k*2.4,Y-4);g.lineTo(X+k*2.4,Y+4);g.stroke()}},
 fuel:(g,X,Y)=>{g.fillRect(X-2.6,Y-3.5,4,7);g.beginPath();g.moveTo(X+1.4,Y-2);g.lineTo(X+3.4,Y);g.lineTo(X+3.4,Y+3);g.stroke()},wheat:(g,X,Y)=>{g.beginPath();g.moveTo(X,Y+4.5);g.lineTo(X,Y-4);g.stroke();for(let k=0;k<3;k++){g.beginPath();g.ellipse(X-1.6,Y-2.6+k*2.2,1.2,.8,-.6,0,TAU);g.ellipse(X+1.6,Y-2.6+k*2.2,1.2,.8,.6,0,TAU);g.fill()}},
 ghost:(g,X,Y)=>{g.beginPath();g.moveTo(X-3.5,Y+4);g.lineTo(X-3.5,Y-1);g.arc(X,Y-1,3.5,Math.PI,0);g.lineTo(X+3.5,Y+4);g.closePath();g.fill();g.fillStyle='#6a5a4a';g.fillRect(X-1.8,Y-2,1.2,1.4);g.fillRect(X+.6,Y-2,1.2,1.4)}};
function mapAll(){if(BIG.mapDone||typeof mapCv==='undefined'||typeof MAPS==='undefined')return;const g=mapCv.getContext('2d');g.save();g.setTransform(MAPS,0,0,MAPS,0,0);
 for(const T of BIG.tracks){g.strokeStyle='rgba(70,50,30,.45)';g.lineWidth=70;g.lineCap='round';g.lineJoin='round';g.stroke(polyPath(T.pts));g.strokeStyle='#d9bb8f';g.lineWidth=40;g.stroke(polyPath(T.pts))}
 for(const P of BIG.places){if(!P.map)continue;try{g.save();g.shadowColor='rgba(30,20,10,.45)';g.shadowBlur=3;g.shadowOffsetX=1;g.shadowOffsetY=1.5;P.map(g);g.restore()}catch(e){g.restore()}}
 g.restore();
 for(const P of BIG.places){const cx=(P.x0+P.x1)/2,cy=(P.y0+P.y1)/2,L=P.lab||P.label||{x:cx,y:P.y1};try{mapIcon(g,cx,cy,P.icon||'#7a5a3a',ICON[P.ik]||(()=>{}));mapLabel(g,P,L.x,L.y,P.n.replace(' (abandoned)',''),!P.id.startsWith('rh'))}catch(e){}}
 BIG.mapDone=true;if(typeof MINI!=='undefined')MINI.x=-1e9}
window.big24Map=mapAll;

/* ---------------- moving parts ---------------- */
const lift=(x,y,hf)=>[cam.x+(x-cam.x)*(1+hf),cam.y+(y-cam.y)*(1+hf)];
/* stand things on the raised ground, the same way the engine lifts cars and buildings */
const ZI=typeof zIn==='function',ZO=typeof zOut==='function';function onGround(x,y,f){const on=ZI?zIn(x,y):false;try{f()}finally{if(ZO)zOut(on)}}
function haulPos(P,d){d=((d%P.hL)+P.hL)%P.hL;let i=1;while(i<P.hl.length-1&&P.hl[i]<d)i++;const a=P.haul[i-1],b=P.haul[i],f=(d-P.hl[i-1])/((P.hl[i]-P.hl[i-1])||1);return{x:a[0]+(b[0]-a[0])*f,y:a[1]+(b[1]-a[1])*f,a:Math.atan2(b[1]-a[1],b[0]-a[0])}}
function drawTruck(x,y,a,full){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(-34,-18,84,46);ctx.fillStyle='#d9a200';ctx.fillRect(-44,-24,84,48);ctx.fillStyle='#b38500';ctx.fillRect(-40,-20,56,40);ctx.fillStyle='#e8b818';ctx.fillRect(-40,-20,56,6);
 if(full){const gr=ctx.createRadialGradient(-16,-4,2,-12,0,22);gr.addColorStop(0,'#8a6450');gr.addColorStop(1,'#5a3e30');ctx.fillStyle=gr;ctx.beginPath();ctx.ellipse(-12,0,24,16,0,0,TAU);ctx.fill()}
 ctx.fillStyle='#2f2f2f';ctx.fillRect(20,-22,18,44);ctx.fillStyle='#e8b818';ctx.fillRect(22,-22,14,16);ctx.fillStyle='#9fd0ff';ctx.fillRect(31,-19,5,11);ctx.fillStyle='#1a1a1a';for(const[u,v]of[[-36,-27],[-36,22],[-16,-27],[-16,22],[24,-27],[24,22]])ctx.fillRect(u,v,15,6);ctx.restore()}
function drawCow(c){const t=GT*.06+c.ph,x=c.hx+Math.sin(t)*60+Math.sin(t*.37+c.ph)*90,y=c.hy+Math.cos(t*.8)*40,dx=Math.cos(t)*60+Math.cos(t*.37+c.ph)*33,dy=-Math.sin(t*.8)*32,a=Math.atan2(dy,dx);if(!vis(x,y,30))return;
 ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(3,4,14,8,0,0,TAU);ctx.fill();ctx.fillStyle=c.c;ctx.beginPath();ctx.ellipse(0,0,13,7.5,0,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(13,0,5,4,0,0,TAU);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.ellipse(-2,-2.5,8,3,0,0,TAU);ctx.fill();ctx.fillStyle='#ddd';ctx.fillRect(15,-5,2,2);ctx.fillRect(15,3,2,2);ctx.restore()}
const _eg=typeof eggsDrawGround==='function'?eggsDrawGround:null;
if(_eg)eggsDrawGround=function(){_eg.apply(this,arguments);try{if(!BIG.mapDone)mapAll();if(P.room)return;
 for(const T of BIG.trucks){const Pm=T.P;if(!vis((Pm.x0+Pm.x1)/2,(Pm.y0+Pm.y1)/2,3200))continue;const d=GT*T.sp+T.o*Pm.hL,q=haulPos(Pm,d);if(vis(q.x,q.y,60))onGround(q.x,q.y,()=>drawTruck(q.x,q.y,q.a,((d%Pm.hL)/Pm.hL)<.6))}
 for(const c of BIG.herd)onGround(c.hx,c.hy,()=>drawCow(c));
 for(const V of BIG.pivots){if(!vis(V.x,V.y,V.r+40))continue;onGround(V.x,V.y,()=>{const a=GT*V.sp+V.ph,ex=V.x+Math.cos(a)*V.r,ey=V.y+Math.sin(a)*V.r;ctx.lineCap='round';ctx.strokeStyle='rgba(0,0,0,.18)';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(V.x+8,V.y+10);ctx.lineTo(ex+8,ey+10);ctx.stroke();
  ctx.strokeStyle='#c4c9cd';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(V.x,V.y);ctx.lineTo(ex,ey);ctx.stroke();ctx.fillStyle='#8d9296';for(let k=1;k<=Math.floor(V.r/120);k++){const f=k*120/V.r;ctx.fillRect(V.x+(ex-V.x)*f-5,V.y+(ey-V.y)*f-5,10,10)}})}
 if(BIG.plane&&vis(BIG.plane.x,BIG.plane.y,80))onGround(BIG.plane.x,BIG.plane.y,()=>{const p=BIG.plane;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(-28,4,70,10);ctx.fillRect(-2,-36,16,88);ctx.fillStyle='#f2f2f2';ctx.fillRect(-36,-6,72,12);ctx.fillRect(-8,-44,16,88);ctx.fillRect(-36,-16,8,32);ctx.fillStyle='#c0392b';ctx.fillRect(-36,-2,72,4);ctx.fillRect(-8,-44,16,6);ctx.fillRect(-8,38,16,6);ctx.fillStyle='#9fd0ff';ctx.fillRect(14,-4,8,8);ctx.fillStyle='#333';ctx.fillRect(34,-10,4,20);ctx.restore()});
 if(BIG.sock&&vis(BIG.sock.x,BIG.sock.y,60))onGround(BIG.sock.x,BIG.sock.y,()=>{const s=BIG.sock,a=-.7+Math.sin(GT*.7)*.25;ctx.fillStyle='#555';ctx.fillRect(s.x-2,s.y-2,4,4);ctx.save();ctx.translate(s.x,s.y);ctx.rotate(a);for(let k=0;k<4;k++){ctx.fillStyle=k%2?'#fff':'#ff6a00';ctx.fillRect(4+k*7,-4+k*.6,7,8-k*1.2)}ctx.restore()});
 }catch(e){if(!BIG.err3){BIG.err3=1;console.warn('big24 ground',e)}}};
const _ea=typeof eggsDrawAir==='function'?eggsDrawAir:null;
if(_ea)eggsDrawAir=function(){_ea.apply(this,arguments);try{if(P.room)return;
 for(const T of BIG.turb){if(!vis(T.x,T.y,950))continue;onGround(T.x,T.y,()=>{const[tx,ty]=lift(T.x,T.y,1.1),[mx,my]=lift(T.x,T.y,.55);const night=typeof dark!=='undefined'?dark:0;
  /* shadow of the tower and the turning blades on the ground */
  ctx.lineCap='round';ctx.strokeStyle='rgba(0,0,0,.13)';ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(T.x+8,T.y+10);ctx.lineTo(T.x+200,T.y+270);ctx.stroke();
  const a0=GT*T.sp+T.ph,Ls=300;ctx.fillStyle='rgba(0,0,0,.09)';for(let b=0;b<3;b++){const a=a0+b*TAU/3,c=Math.cos(a),s=Math.sin(a);ctx.beginPath();ctx.moveTo(T.x+200,T.y+270);ctx.lineTo(T.x+200+c*Ls*.95+s*6,T.y+270+s*Ls*.95*.4-c*6);ctx.lineTo(T.x+200+c*Ls*.95-s*6,T.y+270+s*Ls*.95*.4+c*6);ctx.closePath();ctx.fill()}
  /* the tower, lit on one side */
  ctx.strokeStyle='#b9bfc4';ctx.lineWidth=20;ctx.beginPath();ctx.moveTo(T.x,T.y);ctx.lineTo(mx,my);ctx.stroke();ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(mx,my);ctx.lineTo(tx,ty);ctx.stroke();ctx.strokeStyle='#f1f3f5';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(T.x-3,T.y-3);ctx.lineTo(tx-2,ty-2);ctx.stroke();
  /* nacelle, hub and blades */
  ctx.save();ctx.translate(tx,ty);ctx.rotate(T.yaw);ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(-12,-13,62,30);ctx.fillStyle='#e3e7ea';rrect(ctx,-16,-15,62,30,8);ctx.fill();ctx.fillStyle='#c8cdd2';ctx.fillRect(-16,4,62,11);ctx.restore();
  const L=330;for(let b=0;b<3;b++){const a=a0+b*TAU/3,c=Math.cos(a),s=Math.sin(a),px=-s,py=c;const gr=ctx.createLinearGradient(tx+px*10,ty+py*10,tx-px*10,ty-py*10);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#c9d0d6');ctx.fillStyle=gr;ctx.strokeStyle='rgba(90,100,110,.55)';ctx.lineWidth=1.3;
   ctx.beginPath();ctx.moveTo(tx+px*8,ty+py*8);ctx.quadraticCurveTo(tx+c*L*.35+px*16,ty+s*L*.35+py*16,tx+c*L+px*2,ty+s*L+py*2);ctx.lineTo(tx+c*L-px*2,ty+s*L-py*2);ctx.lineTo(tx+c*30-px*9,ty+s*30-py*9);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.fillStyle='rgba(200,40,40,.85)';ctx.beginPath();ctx.moveTo(tx+c*(L-26)+px*3,ty+s*(L-26)+py*3);ctx.lineTo(tx+c*L+px*2,ty+s*L+py*2);ctx.lineTo(tx+c*L-px*2,ty+s*L-py*2);ctx.lineTo(tx+c*(L-26)-px*4,ty+s*(L-26)-py*4);ctx.closePath();ctx.fill()}
  ctx.fillStyle='#d4d9dd';ctx.beginPath();ctx.arc(tx,ty,12,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(tx-3,ty-3,5,0,TAU);ctx.fill();
  if(night>.3&&Math.sin(GT*3+T.ph)>0){ctx.fillStyle='rgba(255,40,40,.95)';ctx.beginPath();ctx.arc(tx,ty,7,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,40,40,.25)';ctx.beginPath();ctx.arc(tx,ty,22,0,TAU);ctx.fill()}})}
 for(const M of BIG.mills){if(!vis(M.x,M.y,200))continue;onGround(M.x,M.y,()=>{const[tx,ty]=lift(M.x,M.y,M.hf);ctx.strokeStyle='rgba(0,0,0,.15)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(M.x,M.y);ctx.lineTo(M.x+60,M.y+80);ctx.stroke();ctx.strokeStyle='#6b6e70';ctx.lineWidth=3.5;
  for(const[ox,oy]of[[-14,-14],[14,-14],[14,14],[-14,14]]){ctx.beginPath();ctx.moveTo(M.x+ox,M.y+oy);ctx.lineTo(tx,ty);ctx.stroke()}ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(M.x-14,M.y-14);ctx.lineTo(M.x+14,M.y+14);ctx.moveTo(M.x+14,M.y-14);ctx.lineTo(M.x-14,M.y+14);ctx.stroke();
  const a0=M.broke?.4:GT*2.2+M.ph;ctx.strokeStyle='#e0e4e6';ctx.lineWidth=3;for(let k=0;k<14;k++){if(M.broke&&k%3===1)continue;const a=a0+k*TAU/14;ctx.beginPath();ctx.moveTo(tx+Math.cos(a)*9,ty+Math.sin(a)*9);ctx.lineTo(tx+Math.cos(a)*M.r,ty+Math.sin(a)*M.r);ctx.stroke()}
  ctx.strokeStyle='#9aa0a4';ctx.lineWidth=3;ctx.beginPath();ctx.arc(tx,ty,M.r,0,TAU);ctx.stroke();ctx.beginPath();ctx.arc(tx,ty,M.r*.5,0,TAU);ctx.stroke();ctx.fillStyle=M.broke?'#7a4a30':'#c0392b';ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(tx-M.r*1.3,ty+M.r*.5);ctx.lineTo(tx-M.r*1.3,ty-M.r*.15);ctx.closePath();ctx.fill()})}
 for(const c of BIG.canopies){if(!vis(c.x+c.w/2,c.y+c.h/2,220))continue;onGround(c.x+c.w/2,c.y+c.h/2,()=>{const[ax,ay]=lift(c.x,c.y,.09),k=1.09;ctx.fillStyle='rgba(0,0,0,.16)';ctx.fillRect(c.x+20,c.y+24,c.w,c.h);ctx.fillStyle='#9a9fa4';for(const[u,v]of[[.15,.25],[.85,.25],[.15,.75],[.85,.75]]){const[qx,qy]=lift(c.x+c.w*u,c.y+c.h*v,.045);ctx.fillRect(qx-4,qy-4,8,8)}
  ctx.fillStyle='#eceeef';ctx.fillRect(ax,ay,c.w*k,c.h*k);ctx.fillStyle='rgba(0,0,0,.06)';for(let x=ax;x<ax+c.w*k;x+=14)ctx.fillRect(x,ay,2,c.h*k);ctx.fillStyle='#c0392b';ctx.fillRect(ax,ay,c.w*k,16);ctx.fillStyle='#e6b422';ctx.fillRect(ax,ay+16,c.w*k,4)})}
 }catch(e){if(!BIG.err4){BIG.err4=1;console.warn('big24 air',e)}}};
})();
