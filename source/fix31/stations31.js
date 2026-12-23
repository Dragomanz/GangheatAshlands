/* ================= stations31: Victorian railway stations =================
   Red brick and cream stone, slate gables, a clock tower that shows the game's time, and an iron and glass roof over the
   platform. The seven old stations move to the nearest clear straight stretch of their line, and more towns get one. */
(function(){
'use strict';
if(typeof STATIONS==='undefined'||typeof FIT14==='undefined'||typeof drawPolyB!=='function'){console.warn('stations31: hooks missing');return}
const PU=196;/* half the length of the platform */
/* line, distance along it, side of the building, name, year. The building itself always lies on the city grid */
const PLAN=[[1,31920,-1,'Crossway',1874],[0,5590,1,'Opal Hollow',1884],[0,13610,-1,'Redwell Central',1881],[0,20350,-1,'Copperhead',1879],[0,28300,-1,'Garrow Gorge',1886],[0,31100,-1,'Kestrel',1876],
 [1,1210,-1,'Marrin Bay',1878],[1,15890,-1,'Longplain',1891],
 [2,1780,-1,'Halden',1872],[2,6730,-1,'Yarrowgate',1877],[2,15360,-1,'Kingsmere',1890],[2,23860,1,'Port Solano',1868],[2,28220,-1,'Surfside',1894],[2,30140,-1,'Brightwater',1875]];
/* the ground plan, seen from the front door: u along the front, v from the platform wall towards the town */
const TUR=13,TW=[56,84,46,74],HALL=[[-34,0],[34,0],[34,64],[19,84],[-19,84],[-34,64]];
const arc=(cx,cy,r,a0,a1,n)=>{const o=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*PI/180;o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}return o};
const PLANO=[[-146,0],[-104,0],[-104,8],[-34,8],[-34,0],[34,0],[34,8],[104,8],[104,0],[146,0],[146,58],...arc(146,70,TUR,-75,165,9),[104,70],[104,58],[84,58],[84,74],[56,74],[56,58],[34,58],[34,64],[19,84],[-19,84],[-34,64],[-34,58],[-104,58],[-104,70],[-133.5,70],...arc(-146,70,TUR,15,255,9),[-146,58]];
const L=window.STAT31={list:[],err:{}};const oops=(k,e)=>{if(!L.err[k]){L.err[k]=1;console.warn('stations31 '+k,e)}};
const drop=(G,o)=>{for(const l of G.values()){const i=l.indexOf(o);if(i>=0)l.splice(i,1)}},rm=(A,o)=>{const i=A.indexOf(o);if(i>=0)A.splice(i,1)};
/* the old little buildings and platforms go */
for(const b of buildings.filter(b=>b.deco==='station')){drop(GRID,b);drop(RGRID,b);rm(buildings,b)}
for(const d of decor)if(d.t==='platform')d.t='none31';
for(let i=ZONES.length-1;i>=0;i--)if(ZONES[i].t==='station')ZONES.splice(i,1);
const old=new Map(STATIONS.map(S=>[S.n,S]));
const at=(S,u,v)=>[S.x+S.c*u-S.s*v*S.sd,S.y+S.s*u+S.c*v*S.sd];
/* a point beside the track: e along it from the middle of the station, o out from it on the building's side */
const by=(S,e,o)=>{const q=railAt(S.R,S.d+e*S.dir);return[q.x+S.nx*0-Math.sin(q.a)*o*S.rs,q.y+Math.cos(q.a)*o*S.rs]};
for(const[ri,d,s,n,yr]of PLAN){const R=RAILS[ri];if(!R||d>R.len)continue;const p=railAt(R,d),A=railAt(R,d-170),B=railAt(R,d+170),hz=Math.abs(B.x-A.x)>Math.abs(B.y-A.y),S=old.get(n)||{n};old.delete(n);
 Object.assign(S,{x:p.x,y:p.y,n,R,d,yr,hz,a:hz?0:PI/2,c:hz?1:0,s:hz?0:1,sd:hz?s:-s,nx:hz?0:s,ny:hz?s:0,dir:(hz?B.x-A.x:B.y-A.y)>0?1:-1,new31:1});S.rs=Math.sign(-Math.sin(p.a)*S.nx+Math.cos(p.a)*S.ny)||1;
 let g=0;for(let u=-150;u<=150;u+=25){const q=railAt(R,d+u);g=Math.max(g,(q.x-p.x)*S.nx+(q.y-p.y)*S.ny)}S.g=g+52;S.w=S.g+84;if(!STATIONS.includes(S))STATIONS.push(S);L.list.push(S);
 const P0=PLANO.map(([u,v])=>at(S,u,v+S.g));let a=0;for(let i=0;i<P0.length;i++){const q=P0[i],w=P0[(i+1)%P0.length];a+=q[0]*w[1]-w[0]*q[1]}S.uv=PLANO.map(q=>q.slice());if(a<0){P0.reverse();S.uv.reverse()}
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of P0){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
 const b={k:'pb',r:-1e9,poly:P0,x:x0,y:y0,w:x1-x0,h:y1-y0,cx:(x0+x1)/2,cy:(y0+y1)/2,rad:270,hf:.1,roof:'#4b5566',wall:'#8a3b2c',side:'#a04a36',rim:'#6a7486',deco:'stat31',acs:[],S31:S};
 buildings.push(b);gAdd(b,x0,y0,x1-x0,y1-y0);const[gx,gy]=at(S,0,40);rAdd(b,gx-260,gy-260,520,520);FIT14.list.push(b);S.b=b;
 for(let j=Math.floor((y0-80)/256);j<=Math.floor((y1+80)/256);j++)for(let i=Math.floor((x0-80)/256);i<=Math.floor((x1+80)/256);i++)FIT14.cells.add(j*65536+i);
 const[dx,dy]=by(S,0,36);S.door={x:dx,y:dy};const[fx,fy]=at(S,0,S.w+24);S.front={x:fx,y:fy};
 ZONES.push({t:'station',C:null,x:dx-32,y:dy-32,w:64,h:64,S,door:S.door});ZONES.push({t:'station',C:null,x:fx-30,y:fy-28,w:60,h:56,S,door:S.front,front:1})}
/* a station the plan does not know keeps a zone where it was */
for(const S of old.values()){if(window.RAIL31){rm(STATIONS,S);continue}S.door={x:S.x-Math.sin(S.a)*60,y:S.y+Math.cos(S.a)*60};ZONES.push({t:'station',C:null,x:S.door.x-50,y:S.door.y-50,w:100,h:100,S,door:S.door})}
for(const T of TRAINS)T.R._st31=null;
/* a street from the front door to the nearest road, square to the grid too */
const free=(x,y)=>{const f=tAt(x,y);if(!(f&1)||f&(8|32|128|1024|8192|16384)||trailAt(x,y))return false;let ok=true;query(x,y,26,o=>{if(!ok||o.k==='t')return;if(o.w!==undefined?(x>o.x-26&&x<o.x+o.w+26&&y>o.y-26&&y<o.y+o.h+26):hyp(x-o.x,y-o.y)<o.r+26)ok=false});return ok};
const ray=(x,y,dx,dy,n)=>{for(let t=0;t<n;t+=16){const a=x+dx*t,b=y+dy*t;if(tAt(a,b)&2){let e=t;while(e>t-16&&tAt(x+dx*(e-1),y+dy*(e-1))&2)e--;return e}if(!free(a,b))return 0}return 0};
for(const S of L.list){const[x,y]=at(S,0,S.w+30),t=ray(x,y,S.nx,S.ny,1700);if(t){S.path=[[x,y],[x+S.nx*t,y+S.ny*t]];continue}
 let best=null;for(const f of[60,140,260,420,640]){const a=x+S.nx*f,b=y+S.ny*f;let ok=true;for(let q=0;q<=f;q+=16)if(!free(x+S.nx*q,y+S.ny*q)){ok=false;break}if(!ok)break;for(const s of[1,-1]){const r=ray(a,b,S.c*s,S.s*s,1500);if(r&&(!best||f+r<best[0]))best=[f+r,[[x,y],[a,b],[a+S.c*s*r,b+S.s*s*r]]]}}if(best)S.path=best[1]}
const onPath=(x,y,r)=>{for(const S of L.list){const p=S.path;if(!p)continue;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];if(x>Math.min(a[0],b[0])-26-r&&x<Math.max(a[0],b[0])+26+r&&y>Math.min(a[1],b[1])-26-r&&y<Math.max(a[1],b[1])+26+r)return S}}return null};
/* nothing else on the site: no trees, now or when the country around it is made */
const siteOnly=(S,x,y,r)=>{const dx=x-S.x,dy=y-S.y,u=dx*S.c+dy*S.s,v=(-dx*S.s+dy*S.c)*S.sd;return Math.abs(u)<PU+20+r&&v>-70-r&&v<S.w+62+r};
const site=(x,y,r)=>{for(const S of L.list){const dx=x-S.x,dy=y-S.y;if(Math.abs(dx)>440+r||Math.abs(dy)>440+r)continue;const u=dx*S.c+dy*S.s,v=(-dx*S.s+dy*S.c)*S.sd;if(Math.abs(u)<PU+20+r&&v>-70-r&&v<S.w+62+r)return S}return onPath(x,y,r)||(window.RAIL31&&RAIL31.on(x,y,26+r))};L.site=site;
/* painted things (farm sheds, wrecks, fences, station tracks, dry creeks, rest stops) keep clear of the site, the streets and the rails too */
try{const cutList=(A,r)=>{for(let i=A.length-1;i>=0;i--)if(site(A[i].x,A[i].y,typeof r==='function'?r(A[i]):r))A.splice(i,1)};
 if(typeof D11_HS!=='undefined')cutList(D11_HS,q=>q.k==='home'?170:75);if(typeof D11_WATER!=='undefined')cutList(D11_WATER,60);if(typeof D11_REST!=='undefined')cutList(D11_REST,90);
 if(typeof D11_FENCE!=='undefined')for(const f of D11_FENCE)for(const q of f.p)if(q[2]&&site(q[0],q[1],36))q[2]=false;
 for(const[A,r]of[[typeof BIO_CREEKS!=='undefined'?BIO_CREEKS:[],60],[typeof D11_TRACK!=='undefined'?D11_TRACK:[],40]])for(let i=A.length-1;i>=0;i--){const c=A[i];const S=(x,y)=>L.list.some(s=>hyp(x-s.x,y-s.y)<470&&siteOnly(s,x,y,r));let best=[],run=[];/* look between the points as well */
  c.p.forEach((q,k)=>{let hit=S(q[0],q[1]);const o=c.p[k-1];if(o&&!hit)for(let t=.2;t<1;t+=.2)if(S(o[0]+(q[0]-o[0])*t,o[1]+(q[1]-o[1])*t)){hit=true;break}if(hit)run=S(q[0],q[1])?[]:[q];else run.push(q);if(run.length>best.length)best=run.slice()});if(best.length<c.p.length){if(best.length<5)A.splice(i,1);else{c.p=best;c.path=null}}}}catch(e){oops('tidy',e)}
for(const t of trees.filter(t=>site(t.x,t.y,t.cr||12))){drop(GRID,t);drop(RGRID,t);rm(trees,t)}
{const _t=addT;addT=function(x,y){const t=_t.apply(this,arguments);if(t&&trees[trees.length-1]===t&&site(x,y,t.cr||12)){trees.pop();for(const G of[GRID,RGRID])for(const[cs,o]of[[G===GRID?CELL:RC,t.cr||12]])for(let j=Math.floor((y-o)/cs);j<=Math.floor((y+o)/cs);j++)for(let i=Math.floor((x-o)/cs);i<=Math.floor((x+o)/cs);i++){const l=G.get(j*(G===GRID?GWC:RWC)+i);if(l)rm(l,t)}}return t}}
if(window.CANOPY){const _b=CANOPY.block;CANOPY.block=function(x,y,r){return!!site(x,y,r||0)||(_b?_b(x,y,r):false)};if(CANOPY.reset)CANOPY.reset()}

/* ---------- the picture ----------
   The roofs are painted once, slate by slate, into a picture (one for each way a station can face, so the light always
   falls from the same side) and only copied after that. The walls, turrets, tower and glass are drawn live so they stand up. */
const CR='#e8dcc0',GR='#24463a',GOLD='#d9b25a',LX=-.55,LY=-.83,hash=(i,k)=>{const s=Math.sin(i*127.1+k*311.7)*43758.5453;return s-Math.floor(s)};
const lit=(r,g,b,m)=>`rgb(${clamp(r*m,0,255)|0},${clamp(g*m,0,255)|0},${clamp(b*m,0,255)|0})`;
/* how much light a face gets, from the way it points on the site */
const face=(S,u,v)=>{const x=S.c*u-S.s*v*S.sd,y=S.s*u+S.c*v*S.sd,l=hyp(x,y)||1;return(x*LX+y*LY)/l};
const Q=3,U0=170,V00=22,ART=new Map();
function art(S){const key=S.a+'|'+S.sd;let c=ART.get(key);if(c)return c;c=document.createElement('canvas');c.width=U0*2*Q;c.height=132*Q;const g=c.getContext('2d');g.scale(Q,Q);g.translate(U0,V00);
 const path=P=>{g.beginPath();P.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath()};
 /* one slope of a roof: rows of slates lying along the eaves, no two quite the same colour */
 const slope=(P,du,dv,tone=1)=>{const m=(.98+face(S,du,dv)*.34)*tone;g.save();path(P);g.clip();g.fillStyle=lit(66,76,92,m);path(P);g.fill();const l=hyp(du,dv),a=Math.atan2(dv/l,du/l)-PI/2,ca=Math.cos(-a),sa=Math.sin(-a);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[x,y]of P){const X=x*ca-y*sa,Y=x*sa+y*ca;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}g.rotate(a);const rh=2.7,rw=4.2;let r=0;for(let y=Math.floor(y0/rh)*rh;y<y1;y+=rh,r++){for(let x=Math.floor(x0/rw)*rw-(r%2)*rw/2;x<x1;x+=rw){const n=hash(x*3.1+r,y+du*7);g.fillStyle=n>.93?lit(104,92,96,m):n>.86?lit(78,92,84,m):lit(62+n*18,72+n*19,90+n*18,m);g.fillRect(x+.18,y,rw-.36,rh-.3)}g.fillStyle='rgba(10,14,24,.34)';g.fillRect(x0,y+rh-.42,x1-x0,.42)}g.restore()};
 const line=(P,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.lineJoin='round';g.beginPath();P.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()};
 const ridge=P=>{line(P,2.6,'rgba(20,20,30,.45)');line(P,1.7,'#c9bfa8');line(P,.6,'#f3ead4')};
 /* stone parapet and lead gutter first, roofs inside it */
 path(PLANO);g.fillStyle='#d8cbae';g.fill();g.save();path(PLANO);g.clip();path(PLANO);g.strokeStyle='#f1e7cf';g.lineWidth=4.6;g.stroke();g.strokeStyle='rgba(90,70,50,.5)';g.lineWidth=5.6;g.setLineDash([1.1,2.7]);g.stroke();g.setLineDash([]);g.strokeStyle='#efe5cc';g.lineWidth=2.6;g.stroke();g.restore();
 for(const s of[-1,1]){const X=(a,b)=>s>0?[a,b]:[-a,b];
  /* wings: two long slopes with dormers, and skylights on the platform side */
  slope([X(31,11),X(107,11),X(107,33),X(31,33)],0,-1);slope([X(31,33),X(107,33),X(107,55),X(31,55)],0,1);ridge([X(31,33),X(107,33)]);
  for(const u of[44,58,72,86])if(1){const[x]=X(u,0);g.fillStyle='#2b3c33';g.fillRect(x-5,15,10,10);const q=g.createLinearGradient(x-5,15,x+5,25);q.addColorStop(0,'#cfe6ee');q.addColorStop(.5,'#8fb6c8');q.addColorStop(1,'#5f8aa0');g.fillStyle=q;g.fillRect(x-4.2,15.8,8.4,8.4);g.strokeStyle='#2b3c33';g.lineWidth=.7;g.beginPath();g.moveTo(x,15);g.lineTo(x,25);g.moveTo(x-5,20);g.lineTo(x+5,20);g.stroke()}
  for(const u of s>0?[45,94]:[45,62,79,94]){const[x]=X(u,0);g.fillStyle='rgba(8,10,20,.3)';g.fillRect(x-4.5-LX*3,41-LY*2,11,13);slope([[x-6,40],[x,38],[x,54],[x-6,54]],-1,0);slope([[x+6,40],[x,38],[x,54],[x+6,54]],1,0);g.fillStyle='#8d3d2b';g.fillRect(x-5,53,10,3.4);g.fillStyle='#f3ead4';g.fillRect(x-3,53.4,6,2.8);g.fillStyle='#33475a';g.fillRect(x-2.2,53.8,4.4,2);ridge([[x,38],[x,53]])}
  /* end pavilions: steep hipped roofs with a flat iron-railed top */
  const a=X(106.5,2.5),b=X(143.5,2.5),c1=X(143.5,67.5),d=X(106.5,67.5),i=X(119,21),j=X(131,21),k=X(131,49),m=X(119,49);slope([a,b,j,i],0,-1);slope([d,c1,k,m],0,1);slope([a,i,m,d],-s,0);slope([b,j,k,c1],s,0);for(const[p,q]of[[a,i],[b,j],[c1,k],[d,m]])ridge([p,q]);path([i,j,k,m]);g.fillStyle='#5a6470';g.fill();line([i,j,k,m,i],1.8,'#c9bfa8');g.strokeStyle='#1d2a26';g.lineWidth=.8;g.setLineDash([.8,1.2]);path([i,j,k,m]);g.stroke();g.setLineDash([]);
  {const[x]=X(125,0);g.fillStyle='#24463a';g.beginPath();g.arc(x,35,3.4,0,TAU);g.fill();g.fillStyle=GOLD;g.beginPath();g.arc(x,35,1.4,0,TAU);g.fill()}
  /* oval windows in the pavilion roofs */for(const v of[59]){const[x]=X(125,0);g.fillStyle='#f3ead4';g.beginPath();g.ellipse(x,v,4.6,3.2,0,0,TAU);g.fill();g.fillStyle='#2d3f52';g.beginPath();g.ellipse(x,v,3.2,2,0,0,TAU);g.fill()}}
 ART.set(key,c);return c}
L.art=art;
/* p(u,v,z): a point of the building at height z, moved the way the engine moves roofs */
const proj=S=>{const cx=cam.x,cy=cam.y;return(u,v,z)=>{v+=S.g;const x=S.x+S.c*u-S.s*v*S.sd,y=S.y+S.s*u+S.c*v*S.sd,k=1+z;return[cx+(x-cx)*k,cy+(y-cy)*k]}};
const lift=(q,z)=>[cam.x+(q[0]-cam.x)*(1+z),cam.y+(q[1]-cam.y)*(1+z)],mixp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const fillP=(P,col)=>{ctx.fillStyle=col;ctx.beginPath();P.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.fill()},quad=(a,b,c,d,col)=>fillP([a,b,c,d],col);
/* a brick wall: stone bands at the foot and the top, arched windows with stone round them, lit at night */
function wall(a,b,A,B,len,m,o={}){const lite=GFX.lite,night=dark>.18,P=(t,h)=>mixp(mixp(a,b,t),mixp(A,B,t),h);quad(a,b,B,A,o.stone?lit(222,208,178,m):lit(158,72,50,m));
 if(!lite&&!o.stone){ctx.strokeStyle='rgba(60,20,12,.28)';ctx.lineWidth=.8;ctx.beginPath();for(let h=.12;h<.86;h+=.09){const x=P(0,h),y=P(1,h);ctx.moveTo(x[0],x[1]);ctx.lineTo(y[0],y[1])}ctx.stroke()}
 const st=lit(236,224,196,m);quad(P(0,.88),P(1,.88),P(1,1),P(0,1),st);if(lite)return;quad(P(0,0),P(1,0),P(1,.09),P(0,.09),lit(120,110,98,m));if(len<11||o.blank)return;quad(P(0,.2),P(1,.2),P(1,.235),P(0,.235),st);
 const n=Math.max(1,Math.floor(len/(o.step||17))),w=(o.ww||6.4)/len/2;for(let i=0;i<n;i++){const t=(i+.5)/n,arch=(k,y0,y1,yt,col)=>{const l=P(t-w*k,y0),r=P(t+w*k,y0),R1=P(t+w*k,y1),T1=P(t+w*k,yt),T2=P(t-w*k,yt),L1=P(t-w*k,y1);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(l[0],l[1]);ctx.lineTo(r[0],r[1]);ctx.lineTo(R1[0],R1[1]);ctx.bezierCurveTo(T1[0],T1[1],T2[0],T2[1],L1[0],L1[1]);ctx.closePath();ctx.fill()};
  arch(1.5,.22,.6,.86,st);arch(1,.26,.58,.8,night?((i*7+len|0)%5?'#ffd98a':'#7b6248'):'#2c4056');if(!night){const l=P(t-w*.9,.3),r=P(t-w*.2,.3),R1=P(t+w*.5,.62),L1=P(t-w*.2,.62);quad(l,r,R1,L1,'rgba(190,220,240,.28)')}const a1=P(t,.26),b1=P(t,.74);ctx.strokeStyle=st;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a1[0],a1[1]);ctx.lineTo(b1[0],b1[1]);ctx.stroke()}}
/* walls round any outline (points in u,v), between two heights; only those that face away from the middle of the screen show */
function walls(S,UV,z0,z1,o){const P=UV.map(q=>at(S,q[0],q[1]+S.g)),n=P.length,cx=cam.x,cy=cam.y,ws=[];let a=0;for(let i=0;i<n;i++){const q=P[i],w=P[(i+1)%n];a+=q[0]*w[1]-w[0]*q[1]}const s=a>0?1:-1;
 for(let i=0;i<n;i++){const q=P[i],w=P[(i+1)%n],ex=w[0]-q[0],ey=w[1]-q[1],l=hyp(ex,ey)||1,nx=ey/l*s,ny=-ex/l*s,mx=(q[0]+w[0])/2,my=(q[1]+w[1])/2;if(nx*(cx-mx)+ny*(cy-my)>0)ws.push([hyp(mx-cx,my-cy),q,w,l,1+(nx*LX+ny*LY)*.24])}
 ws.sort((p,q)=>q[0]-p[0]);for(const[,q,w,l,m]of ws)wall(lift(q,z0),lift(w,z0),lift(q,z1),lift(w,z1),l,m,o)}
/* a pointed roof over any outline, each face with its own light */
function cone(S,p,UV,cu,cv,z0,z1,r=66,g=76,b=92){const t=p(cu,cv,z1),n=UV.length;const F=[];for(let i=0;i<n;i++){const a=UV[i],c=UV[(i+1)%n],mu=(a[0]+c[0])/2-cu,mv=(a[1]+c[1])/2-cv,q=p(a[0],a[1],z0),w=p(c[0],c[1],z0);F.push([hyp((q[0]+w[0])/2-cam.x,(q[1]+w[1])/2-cam.y),q,w,1+face(S,mu,mv)*.36])}F.sort((x,y)=>y[0]-x[0]);for(const[,q,w,m]of F){fillP([q,w,t],lit(r,g,b,m));if(!GFX.lite){ctx.strokeStyle='rgba(12,16,28,.3)';ctx.lineWidth=.8;ctx.beginPath();for(const k of[.2,.4,.6,.8]){const x=mixp(q,t,k),y=mixp(w,t,k);ctx.moveTo(x[0],x[1]);ctx.lineTo(y[0],y[1])}ctx.stroke()}}return t}
const poly=(cu,cv,r,n,a0=0)=>{const o=[];for(let i=0;i<n;i++){const a=a0+i/n*TAU;o.push([cu+Math.cos(a)*r,cv+Math.sin(a)*r])}return o},rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
/* writing that lies along the front and is never upside down */
function sign(S,q,t,sz,bg,fg,wd){ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(S.hz?0:-PI/2);ctx.font=sz+'px Anton, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';const w=wd||ctx.measureText(t).width+sz;if(bg){ctx.fillStyle=GOLD;rrect(ctx,-w/2-1.6,-sz*.75-1.6,w+3.2,sz*1.5+3.2,3);ctx.fill();ctx.fillStyle=bg;rrect(ctx,-w/2,-sz*.75,w,sz*1.5,2);ctx.fill()}ctx.fillStyle=fg;ctx.fillText(t,0,.6);ctx.restore()}
/* the platform follows the rails; the forecourt and the street follow the grid */
function ground(S){const p=proj(S),night=dark>.18,lite=GFX.lite;
 if(S.path){const line=(w,c,d,k=-14)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineJoin='miter';if(d)ctx.setLineDash(d);ctx.beginPath();const n=S.path.length-1;S.path.forEach((q,i)=>{if(!i)ctx.moveTo(q[0],q[1]);else if(i<n)ctx.lineTo(q[0],q[1]);else{const o=S.path[i-1],l=hyp(q[0]-o[0],q[1]-o[1])||1;ctx.lineTo(q[0]+(q[0]-o[0])/l*k,q[1]+(q[1]-o[1])/l*k)}});ctx.stroke();ctx.setLineDash([])};ctx.lineCap='butt';line(50,'#a59c8d',0,-9);line(42,'#3f4049',0,3);line(1.8,'rgba(240,236,220,.75)',[16,14])}
 const E=[];for(let e=-PU;e<=PU;e+=28)E.push(e);const edge=(o,rev)=>(rev?E.slice().reverse():E).map(e=>by(S,e,o));
 fillP([...edge(16),...edge(48,1)],'#a99e8b');fillP([p(-152,3,0),p(152,3,0),p(152,-S.g+20,0),p(-152,-S.g+20,0)].map((q,i)=>i<2?q:by(S,i===2?152:-152,17)),'#b8ad9a');fillP([...edge(16),...edge(19,1)],'#efe6d2');fillP([...edge(22),...edge(24.4,1)],'#e8c23f');
 /* forecourt with rounded corners */fillP([p(-112,66,0),p(112,66,0),p(112,104,0),p(96,122,0),p(-96,122,0),p(-112,104,0)],'#a79c8a');
 if(!lite){ctx.strokeStyle='rgba(60,48,36,.2)';ctx.lineWidth=1;ctx.beginPath();for(let e=-PU+16;e<PU;e+=18){const a=by(S,e,26),b=by(S,e,48);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1])}for(let r=12;r<78;r+=11){for(let i=0;i<=16;i++){const a=PI*i/16,q=p(Math.cos(a)*r*1.4,84+Math.sin(a)*Math.min(38,r*.52),0);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}}ctx.stroke()}
 for(const e of[-172,-112,-60,60,112,172]){const q=railAt(S.R,S.d+e*S.dir),c=by(S,e,42);ctx.save();ctx.translate(c[0],c[1]);ctx.rotate(q.a);ctx.fillStyle='rgba(0,0,0,.2)';ctx.fillRect(-11,-2,24,8);ctx.fillStyle='#5a3820';ctx.fillRect(-12,-3.5,24,7);ctx.fillStyle='#7d5230';ctx.fillRect(-12,-3.5,24,2);ctx.fillRect(-12,0,24,1.6);ctx.fillStyle=GR;ctx.fillRect(-12,-3.5,1.8,7);ctx.fillRect(10.2,-3.5,1.8,7);ctx.restore()}
 for(const u of[-98,-52,52,98]){const q=p(u,108,0);ctx.fillStyle='rgba(0,0,0,.2)';circ(q[0]+2,q[1]+2,8);ctx.fillStyle='#d8cbae';circ(q[0],q[1],8);ctx.fillStyle='#4f8a45';circ(q[0],q[1],6.4);for(let i=0;i<6;i++){ctx.fillStyle=i%2?'#e06a7a':'#ffd35c';circ(q[0]+Math.cos(i)*3.8,q[1]+Math.sin(i)*3.8,1.5)}}
 if(night&&typeof GW_LAMP!=='undefined'){ctx.globalAlpha=Math.min(.75,dark*1.4);const G=[...[-150,-50,50,150].map(e=>by(S,e,34)),p(-56,100,0),p(56,100,0),p(0,100,0)];for(const q of G)ctx.drawImage(GW_LAMP,q[0]-70,q[1]-70,140,140);ctx.globalAlpha=1}
 for(const e of[-120,120]){const q=railAt(S.R,S.d+e*S.dir),c=by(S,e,33);ctx.save();ctx.translate(c[0],c[1]);let a=q.a;if(Math.cos(a)<-.02)a+=PI;ctx.rotate(a);ctx.font='9px Anton, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';const t=S.n.toUpperCase(),w=ctx.measureText(t).width+10;ctx.fillStyle=GR;ctx.fillRect(-w/2-1.5,-7.5,w+3,15);ctx.fillStyle='#f4ecd6';ctx.fillRect(-w/2,-6,w,12);ctx.fillStyle='#20332b';ctx.fillText(t,0,.6);ctx.restore()}
 if(cam.z>.5)sign(S,p(0,115,0),'EST. '+S.yr,6.5,null,'#6a5640')}
/* the painted roof is copied at height z */
function put(S,z){const c=art(S),k=1+z,o=at(S,0,S.g);ctx.save();ctx.translate(cam.x+(o[0]-cam.x)*k,cam.y+(o[1]-cam.y)*k);ctx.transform(S.c*k,S.s*k,-S.s*S.sd*k,S.c*S.sd*k,0,0);ctx.drawImage(c,-U0,-V00,U0*2,132);ctx.restore()}
function chimney(S,p,u,v){walls(S,rect(u-4,u+4,v-3,v+3),.1,.15,{blank:1});fillP(rect(u-4.8,u+4.8,v-3.8,v+3.8).map(q=>p(q[0],q[1],.15)),'#e2d5b8');for(const d of[-2.2,2.2]){const q=p(u+d,v,.158);ctx.fillStyle='#a5532f';circ(q[0],q[1],1.9);ctx.fillStyle='#241512';circ(q[0],q[1],1)}}
const OCT=poly(0,36,31,8,PI/8),OCT2=poly(0,36,10,8,PI/8);
function draw(S){const p=proj(S),Z=.1;walls(S,S.uv,0,Z,{});put(S,Z);
 for(const[u,v]of[[-52,33],[-88,33],[88,33],[-111,12],[111,12]])chimney(S,p,u,v);
 const J=[];/* tall pieces, the furthest from the middle of the screen first */
 const add=(u,v,f)=>{const q=at(S,u,v+S.g);J.push([hyp(q[0]-cam.x,q[1]-cam.y),f])};
 for(const s of[-1,1])add(146*s,70,()=>{const T=poly(146*s,70,TUR,14);walls(S,T,Z,.135,{blank:1});const R2=poly(146*s,70,TUR+2.4,14),t=cone(S,p,R2,146*s,70,.135,.215,58,92,84);ctx.fillStyle=GOLD;circ(t[0],t[1],2)});
 /* the booking hall: a great eight-sided roof with a glass lantern on top */
 add(0,36,()=>{walls(S,OCT,Z,.13,{stone:1,blank:1});cone(S,p,poly(0,36,33.5,8,PI/8),0,36,.13,.225);fillP(OCT2.map(q=>p(q[0],q[1],.185)),'#24463a');walls(S,poly(0,36,8,8,PI/8),.185,.215,{stone:1,blank:1});const n=dark>.18;fillP(poly(0,36,7,8,PI/8).map(q=>p(q[0],q[1],.205)),n?'#ffdf9a':'#a9cfdc');const t=cone(S,p,poly(0,36,9.4,8,PI/8),0,36,.215,.26,74,120,104);ctx.fillStyle=GOLD;circ(t[0],t[1],2.2)});
 /* the clock tower */
 add(70,60,()=>{const T=TW,G=(e)=>rect(T[0]-e,T[1]+e,T[2]-e,T[3]+e);walls(S,G(0),0,.24,{step:14,ww:5.4});fillP(G(2).map(q=>p(q[0],q[1],.24)),'#e2d5b8');walls(S,G(2),.24,.3,{stone:1,blank:1});fillP(G(4).map(q=>p(q[0],q[1],.3)),'#cdbf9f');
  /* a clock on each side you can see */const mu=(T[0]+T[1])/2,mv=(T[2]+T[3])/2,cc=at(S,mu,mv+S.g),dx=cam.x-cc[0],dy=cam.y-cc[1];
  for(const[du,dv]of[[0,1],[0,-1],[1,0],[-1,0]]){const wx=S.c*du-S.s*dv*S.sd,wy=S.s*du+S.c*dv*S.sd,q=p(mu+du*16.3,mv+dv*16.3,.27);if(wx*(cam.x-q[0])+wy*(cam.y-q[1])>0)clock(q[0],q[1],8,wx,wy)}
  for(const[a,b]of[[T[0]-1,T[2]-1],[T[1]+1,T[2]-1],[T[0]-1,T[3]+1],[T[1]+1,T[3]+1]]){const K=poly(a,b,3.4,6),t=cone(S,p,K,a,b,.3,.345,200,186,152);ctx.fillStyle=GOLD;circ(t[0],t[1],1.2)}
  const t=cone(S,p,G(0),mu,mv,.3,.42,58,92,84);ctx.strokeStyle=GOLD;ctx.lineWidth=1.6;const t2=p(mu,mv,.45);ctx.beginPath();ctx.moveTo(t[0],t[1]);ctx.lineTo(t2[0],t2[1]);ctx.stroke();ctx.fillStyle=GOLD;circ(t2[0],t2[1],2.4);void dx;void dy});
 J.sort((a,b)=>b[0]-a[0]);for(const q of J)q[1]();
 /* a fan of glass over the front steps, and the name in gold */
 {const n=9,o=p(0,82,.052),a=[],b=[];for(let i=0;i<=n;i++){const t=PI*i/n;a.push(p(Math.cos(t)*34,82+Math.sin(t)*25,.05));b.push(p(Math.cos(t)*34,82+Math.sin(t)*25,0))}ctx.strokeStyle='rgba(28,54,44,.55)';ctx.lineWidth=1.6;ctx.beginPath();for(const i of[1,3,6,8]){ctx.moveTo(a[i][0],a[i][1]);ctx.lineTo(b[i][0],b[i][1])}ctx.stroke();fillP(a,dark>.18?'rgba(255,220,150,.42)':'rgba(206,234,238,.5)');ctx.strokeStyle=GR;ctx.lineWidth=1.3;ctx.beginPath();for(const q of a){ctx.moveTo(o[0],o[1]);ctx.lineTo(q[0],q[1])}ctx.stroke();ctx.lineWidth=2.6;ctx.beginPath();a.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.stroke()}
 sign(S,p(0,86,.085),S.n.toUpperCase(),9.5,GR,'#ffdf8a');shed(S)}
function clock(x,y,r,wx,wy){const t=(((GT-DAYOFF)/360+.32)%1+1)%1*24,m=(t%1)*TAU-PI/2,hh=(t%12)/12*TAU-PI/2;ctx.save();ctx.translate(x,y);if(wx!==undefined){/* a little flatter the way the wall leans */const f=.86;if(Math.abs(wx)>Math.abs(wy))ctx.scale(f,1);else ctx.scale(1,f)}ctx.fillStyle=GOLD;circ(0,0,r+1.5);ctx.fillStyle=dark>.18?'#fff1c4':'#fbf7ea';circ(0,0,r);ctx.strokeStyle='#1d1b22';ctx.lineWidth=r*.11;ctx.beginPath();for(let i=0;i<12;i++){const a=i/12*TAU;ctx.moveTo(Math.cos(a)*r*.78,Math.sin(a)*r*.78);ctx.lineTo(Math.cos(a)*r*.93,Math.sin(a)*r*.93)}ctx.stroke();ctx.lineWidth=r*.18;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(hh)*r*.48,Math.sin(hh)*r*.48);ctx.stroke();ctx.lineWidth=r*.12;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(m)*r*.74,Math.sin(m)*r*.74);ctx.stroke();ctx.restore()}L.clock=clock;
/* the train shed: iron arches and glass that bend with the rails */
function shed(S){const o0=-24,o1=44,N=10,EU=PU-16,Zt=t=>.055+.05*Math.sin(t*PI),st=[0,.16,.33,.5,.67,.84,1],lite=GFX.lite,rib=[];for(let i=0;i<=N;i++){const e=-EU+2*EU*i/N,q=railAt(S.R,S.d+e*S.dir);rib.push([q.x,q.y,-Math.sin(q.a)*S.rs,Math.cos(q.a)*S.rs])}
 const pt=(i,t)=>{const r=rib[i],o=lerp(o0,o1,t);return lift([r[0]+r[2]*o,r[1]+r[3]*o],Zt(t))},ft=(i,t)=>{const r=rib[i],o=lerp(o0,o1,t);return[r[0]+r[2]*o,r[1]+r[3]*o]};
 let under=false;if(!P.car){const u=(P.x-S.x)*S.c+(P.y-S.y)*S.s;if(Math.abs(u)<EU+10){const q=railAt(S.R,S.d+u*S.dir),o=((P.x-q.x)*-Math.sin(q.a)+(P.y-q.y)*Math.cos(q.a))*S.rs;under=o>o0&&o<o1+4}}
 ctx.save();ctx.globalAlpha=under?.5:1;const cols=['rgba(172,210,220,.3)','rgba(206,234,238,.34)','rgba(238,250,250,.42)','rgba(232,248,250,.4)','rgba(188,222,230,.34)','rgba(150,190,204,.32)'];
 for(let j=0;j<6;j++){const A=[],B=[];for(let i=0;i<=N;i++){A.push(pt(i,st[j]));B.push(pt(N-i,st[j+1]))}fillP([...A,...B],dark>.18?'rgba(255,214,140,.15)':cols[j])}
 ctx.strokeStyle='rgba(24,50,42,.5)';ctx.lineWidth=2.6;ctx.beginPath();for(let i=0;i<=N;i++)for(const t of[0,1]){const a=ft(i,t),b=pt(i,t);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1])}ctx.stroke();
 ctx.strokeStyle=GR;ctx.lineJoin='round';for(let i=0;i<=N;i++){ctx.lineWidth=i===0||i===N?4:2;ctx.beginPath();for(let k=0;k<=8;k++){const q=pt(i,k/8);k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}ctx.stroke()}
 if(!lite){ctx.lineWidth=.9;ctx.beginPath();for(const t of st.slice(1,-1))for(let i=0;i<=N;i++){const q=pt(i,t);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}for(let i=0;i<N;i++)for(let k=0;k<=8;k++){const a=pt(i,k/8),b=pt(i+1,k/8),q=mixp(a,b,.5);k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}ctx.stroke()}
 ctx.lineWidth=2.8;ctx.beginPath();for(const t of[0,1])for(let i=0;i<=N;i++){const q=pt(i,t);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}ctx.stroke();ctx.strokeStyle='#e2d5b8';ctx.lineWidth=2.2;ctx.beginPath();for(let i=0;i<=N;i++){const q=pt(i,.5);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}ctx.stroke();
 /* sunburst ironwork in the two ends */for(const i of[0,N]){const c=lift([rib[i][0]+rib[i][2]*10,rib[i][1]+rib[i][3]*10],.05);ctx.strokeStyle=GR;ctx.lineWidth=1.1;ctx.beginPath();for(let k=1;k<8;k++){const q=pt(i,k/8);ctx.moveTo(c[0],c[1]);ctx.lineTo(q[0],q[1])}ctx.stroke()}ctx.restore()}
const onG=(S,f)=>{const z=typeof zIn==='function'?zIn(S.x,S.y):false;try{f()}catch(e){oops('draw',e)}finally{if(typeof zOut==='function')zOut(z)}};
{const _d=drawPolyB;window.drawPolyB=function(b){if(b.S31){onG(b.S31,()=>draw(b.S31));return}return _d.apply(this,arguments)}}
if(typeof xGround==='function'){const _x=xGround;xGround=function(){for(const S of L.list)if(vis(S.x,S.y,360)||S.path&&S.path.some((q,i)=>i&&vis((q[0]+S.path[i-1][0])/2,(q[1]+S.path[i-1][1])/2,hyp(q[0]-S.path[i-1][0],q[1]-S.path[i-1][1])/2+40)))onG(S,()=>ground(S));return _x.apply(this,arguments)}}
/* people waiting for a train */
let wt=0;{const _e=eggsUpd;eggsUpd=function(dt){_e.apply(this,arguments);if(state!=='play'||(wt-=dt)>0)return;wt=1.2;try{for(const S of L.list){const d=hyp(S.x-P.x,S.y-P.y);if(d>1100||d<260)continue;const n=peds.filter(q=>q.s31===S).length;if(n>=(GFX.lite?3:6)||M.act)continue;const[x,y]=by(S,R(-160,160),R(25,38));const q=mkPed(x,y,{st:'idle',stay:1,wait:99,s31:S});q.a=Math.atan2(-S.ny,-S.nx)}}catch(e){oops('people',e)}}}

/* ---------- the ticket office ---------- */
const lineOf=S=>S.R.n;
/* the lines meet at Crossway. The coast line starts at Halden, a short coach ride from there */
const HUB=[0,31920,1780];function route(A,B){if(A.R===B.R)return[[A.R,A.d,B.d]];const ia=RAILS.indexOf(A.R),ib=RAILS.indexOf(B.R),X=ia===2?'Halden':'Crossway',Y=ib===2&&ia!==2?'Crossway':X,l=[];
 if(Math.abs(A.d-HUB[ia])>30)l.push([A.R,A.d,HUB[ia]]);if(Math.abs(B.d-HUB[ib])>30)l.push([B.R,HUB[ib],B.d]);if(!l.length)l.push([B.R,Math.max(0,B.d-900),B.d]);l.x=l.length>1?Y:null;return l}L.route=route;
const railLen=r=>r.reduce((s,q)=>s+Math.abs(q[2]-q[1]),0);
{const _o=openMenu;openMenu=function(kind,z){if(kind!=='station')return _o.apply(this,arguments);if(menu||window.TRAIN31&&TRAIN31.T)return;menu=kind;paused=true;const here=z.S,box=$('#mList');box.innerHTML='';const dest=STATIONS.filter(S=>S!==here&&(fogSeen(S.x,S.y)||fogSeen(S.door.x,S.door.y))).map(S=>[S,Math.max(railLen(route(here,S)),hyp(S.x-here.x,S.y-here.y))]).sort((a,b)=>a[1]-b[1]),hot=stars()>0;
 $('#mTitle').textContent=here.n+' Station';$('#mSub').textContent=M.act?'No train trips during a mission.':hot?"The guard won't let you on while the cops are after you.":dest.length?'Cash: $'+P.cash.toLocaleString()+' · '+lineOf(here)+', est. '+(here.yr||1874)+' · Tickets $40':'Explore the rail lines first. Stations you have been near show up here.';
 if(!M.act&&!hot)for(const[S,l]of dest){const b=addItem(box,'Train to '+S.n+'  ·  '+(typeof fmtDist==='function'?fmtDist(l*.111,1):'')+(route(here,S).x?'  ·  change at '+route(here,S).x:''),40,P.cash>=40,()=>{buy(40,null);closeMenu();ride(here,S)});if(b&&b.style)b.style.color='var(--bone)'}
 showOv('#menu',true);const f=box.querySelector('button:not([disabled])')||$('#mClose');f.focus({preventScroll:true})}}
function ride(A,B){if(P.car){P.car.driver=null;P.car=null}const go=window.JOURNEY31;P.st.rides=(P.st.rides|0)+1;if(go)go(A,B,route(A,B));else rideTo(B.door,'All aboard for '+B.n)}L.ride=ride;
/* stepping off onto the platform must not open the ticket office again */
L.arrive=S=>{P.inZone=ZONES.find(z=>z.t==='station'&&z.S===S&&!z.front)||null};
console.log('stations31: '+L.list.length+' stations');
})();
