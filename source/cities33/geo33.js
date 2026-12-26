/* ================= NEW STREET PLANS (v2.4) =================
   One plan per city, on its own grid (one step = one block, 400). mask: the blocks that are built on. K: how far the
   whole city is turned, about c or its middle. shore: the side the sea is on (s), how far out (d) and which blocks it runs past (a..b).
   river: from the sea inland. bridge: the streets that cross it. dc: the middle of downtown, dr: how big it is.
   gate: the corner where the road to another town leaves. port: where the port is built (along the shore, in blocks). */
const LAY33={
 pso:{x0:56383,y0:36281,nx:14,ny:11,c:[60200,39000],K:[[4050,28],[5800,10],[7250,10],[9000,0]],bends:[[2.5,.5,300,2300,-7],[12,-.6,200,1700,4],[7.5,11.5,300,1900,5]],
  mask:['......###.####','...###########','..############','.#############','.#############','....##########','....##########','....##########','..............','.....#########','.......#######'],
  shore:{s:'E',d:112,a:-1,b:11.4,t:1500},river:{n:'Solano River',w:170,p:[[15.6,8.5],[13.2,8.5],[11,8.55],[8.6,8.46],[6.2,8.52],[4.6,8.42],[3.45,7.6],[3.1,6.6],[2.5,5.75],[1.2,5.45],[-.4,5.7],[-2.2,6.1]],up:[[54600,37500],[53000,36900],[51500,35900]]},
  bridge:['v14,8','v11,8','v8,8','v6,8'],gate:{dud:[5,10,[5,11],[4.8,12.3]],nsn:[5,10,[4.4,10.5],[3.4,11.3]],ble:[14,0,[13.95,-1.7]]},dc:[11.7,4.7],dr:3.1,sb:9,port:{a:2.35,b:7.98,q:640,mar:[2760,300],piers:[[2.95,4.0,1780],[5.1,6.05,1780],[7.2,7.52,1220]]},
  curves:[[[.14,.12],[.32,.3],[.55,.38],[.82,.4]],[[.42,.68],[.5,.5],[.52,.28],[.5,.05]]]},
 chc:{x0:58400,y0:26597,nx:9,ny:8,c:[60800,28200],K:[[2650,-32],[4000,-13],[5750,-13],[7600,0]],bends:[[1.2,.6,200,1500,5],[4.5,8.4,200,1400,-5]],
  mask:['..#####..','.########','#########','.########','..#######','.........','..######.','...####..'],
  shore:{s:'E',d:160,a:-.8,b:8.4,t:1300},river:{re:'Brightwater River',p:[[10.6,5.5],[8.4,5.5],[6,5.54],[3.6,5.5],[2.1,5.5],[.95,5.12],[-.2,4.3],[-1.8,3.5]],keep:1},
  bridge:['v9,5','v6,5','v3,5'],gate:{},dc:[6.7,2.5],dr:2.3,sb:4,port:{a:2.75,b:4.85,q:520,mar:[1790,112],piers:[[3.05,3.85,1330]]},turf:[['Riverbend',.25,.5],['The Valley',.5,.82],['Casino Strip',.45,.1],['Wharf End',.86,.5],['Westgate',.1,.3]],gangF:[.44,.95],
  curves:[[[.2,.02],[.34,.18],[.56,.3],[.8,.36]]]},
 zqn:{x0:3530,y0:34552,nx:7,ny:7,K:[[3000,-14],[6000,0]],bends:[[6,.4,200,1400,-5]],
  mask:['..####.','#######','#######','#######','######.','.......','#####..'],
  shore:{s:'W',d:160,a:-.8,b:7.4,t:1300},river:{re:'Marrin River',p:[[-1.6,5.5],[1,5.5],[3.4,5.46],[5.3,5.5],[6.5,5.45],[7.6,4.75]],keep:2},
  bridge:['v0,5','v3,5'],gate:{},dc:[1.7,2.3],dr:1.9,sb:1,port:{a:2.6,b:4.8,q:520,mar:[1760,130],piers:[[2.95,3.75,1330]]},turf:[['Mining Row',.86,.3],['Old Port',.12,.52]],gangF:[.5,.94],
  curves:[[[.98,.18],[.72,.32],[.46,.36],[.2,.3]]]},
 dud:{x0:47580,y0:43542,nx:10,ny:5,c:[49600,44900],K:[[2450,17],[4850,0]],bends:[[1.4,.4,200,1500,-5],[9,1,200,1200,4]],
  mask:['..####....','.######.#.','#######.##','#######.##','#######.##'],
  shore:{s:'S',d:160,a:-.8,b:10.6,t:1400},river:{re:'Gap River',p:[[7.5,6.6],[7.5,4.4],[7.54,2.4],[7.46,.6],[7.7,-1]],keep:1},
  bridge:['h7,5','h7,2'],gate:{},dc:[4,3.2],dr:2.1,sb:3,port:{a:3.25,b:6.95,q:600,mar:[1560,150],piers:[[5,5.85,1400]]},turf:[['Laneways',.35,.12],['Docklands',.58,.86],['Brickworks',.08,.62]],gangF:[.86,.6],
  curves:[[[.06,.5],[.2,.56],[.36,.42],[.5,.16]]]},
 ivc:{x0:38616,y0:40626,nx:7,ny:6,c:[39500,41900],K:[[2350,-35],[3450,-17],[4700,-17],[7000,0]],bends:[[5.6,1,200,1400,5]],
  mask:['..###..','######.','#######','#######','######.','.###...'],
  shore:{s:'W',d:160,a:-.8,b:6.6,t:1300,last:1716,bay:2000},gate:{tiu:[3,0]},dc:[1.7,2.2],dr:1.8,sb:3,port:{a:2.75,b:4.85,q:520,mar:[1790,112],piers:[[3.05,3.85,1330]]},turf:[['Square Mile',.5,.22],['Port Halden',.12,.62],['Vine Hills',.72,.6]],gangF:[.36,.94],
  curves:[[[.98,.42],[.72,.4],[.44,.52],[.2,.42]]]},
 gmn:{x0:30487,y0:26787,nx:5,ny:4,K:[[1700,20],[4200,0]],mask:['.###.','#####','#####','.###.'],gate:{},dc:[2.5,2],dr:1.5,sb:1,turf:[['Rail Yards',.2,.4],['Roadhouse Row',.75,.6]],gangF:[.5,.05],curves:[[[.04,.5],[.3,.42],[.62,.5],[.96,.36]]]},
 pic:{x0:25946,y0:7561,nx:6,ny:5,K:[[1900,-28],[4550,0]],bends:[[4.6,.6,200,1300,5]],mask:['.####.','######','######','#####.','.###..'],
  river:{re:'Kestrel River',p:[[-.9,-2.2],[-.5,-.6],[-.44,1.2],[-.46,3],[-.4,4.8],[.1,6.4]],keep:2,head:1},gate:{},dc:[2,2.2],dr:1.6,sb:1,turf:[['Mangrove Docks',.12,.42],['Night Market',.72,.6]],gangF:[.5,.9],curves:[[[.04,.62],[.35,.5],[.7,.56],[.96,.34]]]}};
/* the small towns follow their main road or their beach */
const MIN33={nsn:-22,ble:14,kai:-24,wsz:-30,hkk:16,tiu:12,oam:18,wka:-14,tea:24,gor:-16,alx:22,crm:-26};
for(const k in LAY33){const q=LAY33[k];q.w=q.nx*400;q.h=q.ny*400;q.cx=q.x0+q.w/2;q.cy=q.y0+q.h/2;q.at=(i,j)=>[q.x0+i*400,q.y0+j*400];for(const b of q.bends||[])addTurn(...q.at(b[0],b[1]),[[b[2],b[4]],[b[3],0]])}
for(const k in LAY33){const q=LAY33[k],c=q.c||[q.cx,q.cy];addTurn(c[0],c[1],q.K)}
for(const d of MINOR_DEF)if(MIN33[d.id]){const[x,y]=PROJ0(d.la,d.lo);d.real33=[x+SHX+d.off[0],y+SHY+d.off[1]];addTurn(d.real33[0],d.real33[1],[[850,MIN33[d.id]],[2700,0]])}
/* the coast beside a city is straightened along its shore road and joins the old coast on both sides; a port's quay and piers are part of the land */
const PORTS33=[];
function shore33(){const cuts=[];for(const k in LAY33){const q=LAY33[k],s=q.shore;if(!s)continue;const X=s.s==='E'||s.s==='W',o1=s.s==='E'||s.s==='S'?1:-1,road=s.s==='E'?q.x0+q.w:s.s==='W'?q.x0:s.s==='S'?q.y0+q.h:q.y0,c=road+o1*s.d,o=X?q.y0:q.x0,a=o+s.a*400,b=o+s.b*400,on=[];s.c=c;
  COAST.forEach((p,i)=>{const u=X?p[0]:p[1],v=X?p[1]:p[0];if(Math.abs(u-c)>4200||v<a-s.t||v>b+s.t)return;const f=v<a?(a-v)/s.t:v>b?(v-b)/s.t:0,e=f*f*(3-2*f);let t;if(s.last&&i>s.last)t=(u-c)*o1<s.bay?lerp(c+o1*s.bay,u,e):u;else{t=lerp(c+(vnoise(v/140,q.x0%97,7)-.5)*(s.d<120?0:20),u,e);if(!f)on.push(i)}if(X)p[0]=t;else p[1]=t});
  if(!q.port)continue;const p=q.port,A=o+p.a*400,B=o+p.b*400,V=i=>X?COAST[i][1]:COAST[i][0],in_=on.filter(i=>V(i)>A&&V(i)<B);if(!in_.length){console.warn('port33: no shore',k);continue}
  const L=[[A,s.d],[A,p.q]];for(const[u0,u1,l]of p.piers)L.push([o+u0*400,p.q],[o+u0*400,l],[o+u1*400,l],[o+u1*400,p.q]);L.push([B,p.q],[B,s.d]);
  /* sharp corners, and a point every now and then along the walls */
  const out=[];for(let i=0;i<L.length;i++){const a=L[i],b=L[i+1];out.push(a);if(!b)break;const l=hyp(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/70));out.push([lerp(a[0],b[0],7/l),lerp(a[1],b[1],7/l)]);for(let m=1;m<n;m++)out.push([lerp(a[0],b[0],m/n),lerp(a[1],b[1],m/n)]);out.push([lerp(b[0],a[0],7/l),lerp(b[1],a[1],7/l)])}
  const W=out.map(([u,v])=>X?[road+o1*v,u]:[u,road+o1*v]);if(V(in_[0])>V(in_[in_.length-1]))W.reverse();cuts.push([in_[0],in_[in_.length-1]-in_[0]+1,W]);
  PORTS33.push({id:k,q,p,X,o1,road,o,A,B,d:s.d,at:(u,v)=>X?[road+o1*v,o+u]:[o+u,road+o1*v]})}
 cuts.sort((a,b)=>b[0]-a[0]);for(const[i,n,W]of cuts)COAST.splice(i,n,...W);
 /* north of Halden the shore folded back over itself */const i=COAST.findIndex(p=>hyp(p[0]-37199,p[1]-39871)<90);if(i>0)COAST.splice(i,1)}
/* the small-boat jetty of a city with a port is in the port */
function mar33(C){const p=PORTS33.find(q=>q.id===C.id),m=p&&p.p.mar;if(!m)return null;const[x,y]=p.at(m[0],p.p.q-6);return{d:p.X?{x:p.o1,y:0}:{x:0,y:p.o1},shore:{x,y,s:0},open:14,len:m[1]}}
function rivers33(){for(const k in LAY33){const q=LAY33[k],r=q.river;if(!r)continue;const p=r.p.map(z=>q.at(z[0],z[1]));if(r.re){const R=RIVERS.find(z=>z.n===r.re);if(!R){console.warn('rivers33',r.re);continue}const old=R.p,tail=old.slice(old.length-r.keep);R.p=(r.head?[old[0]]:[]).concat(p,tail)}else RIVERS.push({n:r.n,w:r.w,bed:0,p:p.concat((r.up||[]).map(z=>toFlat(z[0],z[1])))})}}
function cities33(){for(const C of CITIES){const q=LAY33[C.id];if(!q){const d=MINOR_DEF.find(z=>z.id===C.id);if(d&&d.real33){const p=toFlat(d.real33[0],d.real33[1]);C.cx=Math.round(p[0]);C.cy=Math.round(p[1])}continue}
  C.lay=q;C.nx=q.nx;C.ny=q.ny;C.cx=q.cx;C.cy=q.cy;C.curves=q.curves||[];if(q.turf)C.turf=q.turf;if(q.gangF)C.gangF=q.gangF;C.dc=q.at(q.dc[0],q.dc[1]);}}
/* a block that may be built on, a street corner that is wanted, how far a block is from the middle of town */
const cell33=(C,i,j)=>!C.lay||C.lay.mask[j]!==undefined&&C.lay.mask[j][i]==='#';
const node33=(C,i,j)=>!C.lay||cell33(C,i,j)||cell33(C,i-1,j)||cell33(C,i,j-1)||cell33(C,i-1,j-1);
const dn33=(C,x,y)=>C.lay?hyp(x-C.dc[0],y-C.dc[1])/(C.lay.dr*400)*.62:hyp((x-C.cx)/(C.w/2),(y-C.cy)/(C.h/2));
/* roads between towns are straight on the map, so they are laid out there and carried over */
function road33(p){const L=p.map(q=>typeof q==='string'?NAMED[q]:q).map(q=>{const[x,y]=PROJ0(q[0],q[1]);return[x+SHX,y+SHY]}),out=[];for(let i=0;i<L.length;i++){out.push(toFlat(L[i][0],L[i][1]));const b=L[i+1];if(!b)break;const a=L[i],l=hyp(b[0]-a[0],b[1]-a[1]),near=TURNS33.some(t=>distSeg(t.x,t.y,a[0],a[1],b[0],b[1])<t.r1);if(!near)continue;const n=Math.round(l/800);for(let k=1;k<n;k++)out.push(toFlat(lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n)))}return out}
/* is a spot in a port? is it by a block that is built on? the last street corner in a row or column of streets */
const inPort33=(x,y,m)=>{for(const p of PORTS33){const u=p.X?y:x,v=((p.X?x:y)-p.road)*p.o1;if(u>p.A-m&&u<p.B+m&&v>-m&&v<2000+m)return p}return null};
/* ground kept for story places beside a city: club, fun park, manor, vineyard, mining office, airfield */
const KEEP33=[[48904,45613,49504,46090],[51540,45040,52482,45672],[40690,40495,41370,40947],[39946,39780,40846,40640],[3640,34500,4206,34906],[27900,6385,29382,7560]];
const near33=(x,y,m)=>{if(inPort33(x,y,40)||KEEP33.some(q=>x>q[0]-60&&x<q[2]+60&&y>q[1]-60&&y<q[3]+60))return true;const C=nearCity(x,y,m);if(!C||!C.lay)return C;for(let i=Math.floor((x-m-C.x0)/400);i<=Math.floor((x+m-C.x0)/400);i++)for(let j=Math.floor((y-m-C.y0)/400);j<=Math.floor((y+m-C.y0)/400);j++)if(cell33(C,i,j))return C;return null};
const edge33=(C,k,h,back)=>{const n=h?C.ny:C.nx;for(let q=0;q<=n;q++){const e=back?q:n-q,id=h?C.nd[k][e]:C.nd[e]&&C.nd[e][k];if(id>=0&&NODES[id].e.length)return id}return-1};
/* a road out of town first runs the way its street does */
function via33(HW){for(const H of HW)for(const[e,t,k]of[[H.from,H.to,1],[H.to,H.from,0]]){const g=e.c&&CBY[e.c].lay&&t.c&&CBY[e.c].lay.gate[t.c];if(!g)continue;const p=g.slice(2).map(q=>CBY[e.c].lay.at(...q));if(k)H.p.unshift(...p);else H.p.push(...p.reverse())}}
/* hidden opals keep their places: carried over with the ground, and in a city moved to the corner of the nearest block */
function opal33(x,y){const q=toFlat(x,y);x=q[0];y=q[1];const C=nearCity(x,y,60);if(C&&C.lay){let b=null,bd=1e9;for(const L of C.lots)for(let k=0;k<4;k++){const c=cornerPt(L,k),d=hyp(c[0]-x,c[1]-y);if(d<bd&&kiwiOK(c[0],c[1])&&!KIWIS.some(o=>hyp(o.x-c[0],o.y-c[1])<300)){bd=d;b=c}}if(b)return b}
 if(!kiwiOK(x,y))for(let k=1;k<300;k++){const a=k*2.4,d=k*6,u=x+Math.cos(a)*d,v=y+Math.sin(a)*d;if(kiwiOK(u,v))return[u,v]}return[x,y]}
