/* runs after the world is built, so towns, shops and missions keep their places */
{
/* sources: a river now starts as a trickle in the hills and widens on its way down. The top stretch of each
   river is split into short pieces of growing width (the main river keeps its name and everything below). */
/* river mouths that stopped short of the sea: carry the river on across the beach into the water */
function geoMouths(){const pts=[];for(const[a,b]of COAST)pts.push([a,b]);for(const I of ISLANDS)for(const q of I.p)pts.push(q);
 const near=(x,y)=>{let m=1e18,best=null;for(const q of pts){const d=(q[0]-x)*(q[0]-x)+(q[1]-y)*(q[1]-y);if(d<m){m=d;best=q}}return[Math.sqrt(m),best]};
 const isOpen=(x,y)=>!(tAt(x,y)&(1|8|16384));const done=[];
 RIVERS.forEach((Rv,ri)=>{if(Rv.bed||Rv.p.length<2)return;for(const end of[0,Rv.p.length-1]){const e=Rv.p[end];const[d,q]=near(e[0],e[1]);if(d>1100||!q)continue;
   /* already in the water? */
   let wet=false;for(let k=0;k<12&&!wet;k++){const a=k/12*TAU;if(isOpen(e[0]+Math.cos(a)*(Rv.w*.5+30),e[1]+Math.sin(a)*(Rv.w*.5+30)))wet=true}if(wet)continue;
   /* head for the nearest shore and a little past it */
   const dx=q[0]-e[0],dy=q[1]-e[1],l=hyp(dx,dy)||1,ux=dx/l,uy=dy/l,add=[];for(let s=120;s<l+Rv.w+160;s+=120)add.push([e[0]+ux*s,e[1]+uy*s]);
   const prev=Rv.p[end===0?1:Rv.p.length-2],pl=hyp(e[0]-prev[0],e[1]-prev[1])||1;
   /* bend in smoothly from the river's own direction */
   for(let k=0;k<add.length;k++){const t=Math.min(1,(k+1)/3),bx=e[0]+(e[0]-prev[0])/pl*120*(k+1);add[k]=[lerp(bx,add[k][0],t),lerp(e[1]+(e[1]-prev[1])/pl*120*(k+1),add[k][1],t)]}
   if(end===0)Rv.p.unshift(...add.reverse());else Rv.p.push(...add);done.push([ri,Rv.w])}});
 if(!done.length)return;
 for(const[ri]of done)RIVER_P[ri]=smoothPath(RIVERS[ri].p,false);
 const M=raster(g=>{g.lineCap='round';g.lineJoin='round';for(const[ri,w]of done){g.lineWidth=w;g.stroke(RIVER_P[ri])}});
 let n=0;for(let i=0;i<TERR.length;i++)if(M[i]&&(TERR[i]&1)&&!(TERR[i]&(2|64|32768|16384))){TERR[i]=8;n++}
 console.log('geo13 river mouths carried to the sea:',done.length,'cells',n)}
geoMouths();
function geoTaper(){const sea=(x,y)=>{let m=1e18;for(const[a,b]of COAST)m=Math.min(m,(a-x)*(a-x)+(b-y)*(b-y));for(const I of ISLANDS)for(const[a,b]of I.p)m=Math.min(m,(a-x)*(a-x)+(b-y)*(b-y));return Math.sqrt(m)};
 const lake=(x,y)=>LAKES.some(l=>l.p.some(([a,b])=>hyp(a-x,b-y)<l.w+250))||LAKE_EL.some(e=>hyp(e.x-x,e.y-y)<Math.max(e.rx,e.ry)+250);
 const dseg=(x,y,a,b,c,d)=>{const dx=c-a,dy=d-b,l=dx*dx+dy*dy;let t=l?((x-a)*dx+(y-b)*dy)/l:0;t=t<0?0:t>1?1:t;return hyp(a+dx*t-x,b+dy*t-y)};
 const base=RIVERS.slice(),joins=(ri,x,y)=>base.some((R,j)=>j!==ri&&!R.bed&&R.p.some((q,k)=>k<R.p.length-1&&dseg(x,y,q[0],q[1],R.p[k+1][0],R.p[k+1][1])<R.w+180));
 const CHP=(()=>{const o=[];try{for(const c of CHAN_LL)o.push({w:c.w,p:c.p.map(PJP)})}catch(e){}return o})();
 const chan=(x,y)=>CHP.some(c=>c.p.some(([a,b])=>hyp(a-x,b-y)<c.w+600));
 const Z=CITY_DEF.concat(MINOR_DEF).map(d=>{const[x,y]=PJ(d.la,d.lo);return{x:x+d.off[0],y:y+d.off[1],r:Math.max(d.nx,d.ny)*200+1500}});
 const nearCity=(x,y)=>Z.some(z=>hyp(z.x-x,z.y-y)<z.r);
 let n=0;const CH=[],first=RIVERS.length;
 for(let ri=0;ri<base.length;ri++){const Rv=base[ri];if(Rv.bed||Rv.p.length<2)continue;const V=Rv.p,e0=V[0],e1=V[V.length-1];
  const s0=sea(e0[0],e0[1]),s1=sea(e1[0],e1[1]),src0=!(s0<900||lake(e0[0],e0[1])||chan(e0[0],e0[1])||joins(ri,e0[0],e0[1])),src1=!(s1<900||lake(e1[0],e1[1])||chan(e1[0],e1[1])||joins(ri,e1[0],e1[1]));
  let se=src1&&src0?(s0>s1?0:1):src1?1:src0?0:-1;if(se<0)continue;
  const P=se===0?V.slice():V.slice().reverse();let tot=0;for(let k=1;k<P.length;k++)tot+=hyp(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]);
  let Lt=Math.min(tot*.45,1800+Rv.w*12);if(Lt<500)continue;
  /* never thin a river where it runs past a city */
  if(nearCity(P[0][0],P[0][1]))Lt=0;else{let acc=0;for(let k=1;k<P.length&&acc<Lt;k++){const l=hyp(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]);for(let t=.1;t<=1;t+=.1)if(nearCity(lerp(P[k-1][0],P[k][0],t),lerp(P[k-1][1],P[k][1],t))){Lt=Math.min(Lt,acc+l*t-400);k=1e9;break}acc+=l}}
  if(Lt<500)continue;
  /* walk the first Lt of the river from the source, every 40 units */
  const at=s=>{let acc=0;for(let k=1;k<P.length;k++){const l=hyp(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]);if(acc+l>=s){const t=(s-acc)/(l||1);return[lerp(P[k-1][0],P[k][0],t),lerp(P[k-1][1],P[k][1],t),k]}acc+=l}return[...P[P.length-1],P.length-1]};
  const K=10,wmin=Math.max(9,Rv.w*.1);
  for(let q=0;q<K;q++){const a=Lt*q/K,b=Math.min(Lt,Lt*(q+1)/K+30),pts=[];for(let s=a;s<b;s+=40)pts.push(at(s).slice(0,2));pts.push(at(b).slice(0,2));
   const f=(q+.5)/K,w=Math.round(wmin+(Rv.w-wmin)*Math.pow(f,1.25));RIVERS.push({n:Rv.n,w,bed:0,p:pts,taper:1})}
  /* the main river now begins where the last piece ends */
  {let tp=[];for(let s2=0;s2<=Lt+60;s2+=30)tp.push(at(Math.min(s2,tot)).slice(0,2));for(let it=0;it<3;it++)tp=tp.map((q,i)=>i===0||i===tp.length-1?q:[(tp[i-1][0]+2*q[0]+tp[i+1][0])/4,(tp[i-1][1]+2*q[1]+tp[i+1][1])/4]);(window.GEO_TAPER=window.GEO_TAPER||[]).push({P:tp,w0:wmin,w1:Rv.w,Lt})}
  const[cx,cy,k]=at(Lt),rest=[[cx,cy],...P.slice(k)];CH.push({ri,old:Rv.p,w:Rv.w});Rv.p=se===0?rest:rest.reverse();n++}
 /* the drawing paths, and the water map: where the old full-width river was and the trickle isn't, it is dry land now */
 if(!CH.length){console.log('geo13 river sources tapered: 0');return}
 for(const c of CH)RIVER_P[c.ri]=smoothPath(RIVERS[c.ri].p,false);for(let i=first;i<RIVERS.length;i++)RIVER_P[i]=smoothPath(RIVERS[i].p,false);
 const oldM=raster(g=>{g.lineCap='round';g.lineJoin='round';for(const c of CH){g.lineWidth=c.w;g.stroke(smoothPath(c.old,false))}}),
  newM=raster(g=>{g.lineCap='round';g.lineJoin='round';for(const c of CH){g.lineWidth=c.w;g.stroke(RIVER_P[c.ri])}for(let i=first;i<RIVERS.length;i++){g.lineWidth=RIVERS[i].w;g.stroke(RIVER_P[i])}});
 let dry=0;for(let i=0;i<TERR.length;i++)if(oldM[i]&&!newM[i]&&(TERR[i]&8)){TERR[i]=(TERR[i]&~(8|256))|1;dry++}
 console.log('geo13 river sources tapered:',n,'cells dried',dry)}


geoTaper()}

/* the spring in the Iron Range: a rock pool walled in by red cliffs, and Spring Creek running out of it north to
   Ironvale, where it turns hard right and runs east into the Fitzroy River. Shallow enough to wade. */
function geoSpring(){const C=CITIES.find(c=>c.id==='alx'),IR=PEAKS.filter(p=>p.rg==='Iron Range');if(!C||IR.length<5)return;
 let best=null;for(let x=9700;x<=11200;x+=40)for(let y=18700;y<=19600;y+=40){let m=1e9,n=0;for(const p of IR){const d=hyp(p.x-x,p.y-y)-p.r*.5;m=Math.min(m,d);if(d<650)n++}if(n>=4&&(!best||m>best.m))best={x,y,m}}
 if(!best||best.m<230)return;const S={x:best.x,y:best.y,r:Math.min(170,best.m-90)},R0=S.r+95;
 /* out through the north wall, up past the east side of Ironvale, then a hard right to the Fitzroy */
 const ex=C.x0+C.w+260,turnY=C.cy+120;
 const fz=RIVERS.find(r=>r.n==='Fitzroy River'&&!r.taper);let J=null;if(fz){let md=1e18;for(let k=0;k<fz.p.length-1;k++){const[a,b]=fz.p[k],[c,d]=fz.p[k+1];for(let t=0;t<=1;t+=.05){const x=lerp(a,c,t),y=lerp(b,d,t);if(x<ex+500)continue;const dd=hyp(x-ex,y-turnY);if(dd<md){md=dd;J=[x,y]}}}}
 if(!J)return;
 const P=[[S.x,S.y],[S.x,S.y-R0],[S.x-20,S.y-R0-300],[lerp(S.x,ex,.5),lerp(S.y-R0-300,C.y0+C.h+500,.5)],[ex,C.y0+C.h+380],[ex,turnY+180],[ex+40,turnY+40],[ex+220,turnY],[lerp(ex+220,J[0],.5),lerp(turnY,J[1],.5)+60],[J[0],J[1]]];
 const Rv={n:'Spring Creek',w:42,bed:0,p:P,creek:1};RIVERS.push(Rv);RIVER_P.push(smoothPath(P,false));
 const M=raster(g=>{g.lineCap='round';g.lineJoin='round';g.lineWidth=Rv.w;g.stroke(RIVER_P[RIVER_P.length-1])}),pool=raster(g=>{g.beginPath();g.arc(S.x,S.y,S.r,0,TAU);g.fill()});
 let n=0;for(let i=0;i<TERR.length;i++){if(pool[i]){TERR[i]=8;n++}else if(M[i]&&(TERR[i]&1)&&!(TERR[i]&(2|64|32768|16384))){TERR[i]=(TERR[i]&~(1|16|32|2048|1024))|8|256;n++}}
 /* the cliffs: solid rock all round, with a gap where the creek leaves */
 for(let k=0;k<26;k++){const a=k/26*TAU-PI/2;if(Math.abs(Math.atan2(Math.sin(a+PI/2),Math.cos(a+PI/2)))<.33)continue;const x=S.x+Math.cos(a)*(S.r+70),y=S.y+Math.sin(a)*(S.r+70);const o={k:'t',x,y,r:46,cr:0,mount:1,cliff:1};gAdd(o,x-46,y-46,92,92)}
 window.GEO_SPRING=S;console.log('geo13 spring and Spring Creek:',Math.round(S.x),Math.round(S.y),'cells',n)}
geoSpring();

/* 4WD trails, tidied: each trail now stops where it would loop back over itself or run into an older trail
   (so they meet instead of criss-crossing), wobbles are smoothed into easy bends, and short scraps are dropped.
   Done after the world is built, so nothing placed beside the trails moves. */
function geoTrails(){if(typeof TRAILS==='undefined'||!TRAILS.length)return;const before=TRAILS.length;
 const rdp=(P,eps)=>{if(P.length<3)return P;const keep=new Uint8Array(P.length);keep[0]=keep[P.length-1]=1;const st=[[0,P.length-1]];
  const sd2=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=t<0?0:t>1?1:t;const qx=ax+dx*t-px,qy=ay+dy*t-py;return qx*qx+qy*qy};
  while(st.length){const[a,b]=st.pop();let md=0,mi=-1;for(let i=a+1;i<b;i++){const d=sd2(P[i][0],P[i][1],P[a][0],P[a][1],P[b][0],P[b][1]);if(d>md){md=d;mi=i}}if(md>eps*eps){keep[mi]=1;st.push([a,mi],[mi,b])}}return P.filter((_,i)=>keep[i])};
 const G=new Map(),CK=200,key=(x,y)=>Math.floor(y/CK)*65536+Math.floor(x/CK);
 const addPts=(P,id)=>{for(let k=0;k<P.length;k+=2){const q=P[k],kk=key(q[0],q[1]);let l=G.get(kk);if(!l)G.set(kk,l=[]);l.push([q[0],q[1],id])}};
 const hitOther=(x,y,id,r)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const l=G.get(key(x+i*CK,y+j*CK));if(l)for(const q of l)if(q[2]!==id&&hyp(q[0]-x,q[1]-y)<r)return true}return false};
 const out=[];TRAILS.sort((a,b)=>(b.branch?0:1)-(a.branch?0:1)||b.pts.length-a.pts.length);
 TRAILS.forEach((T,id)=>{const P=T.pts;let end=P.length;
  for(let k=8;k<P.length&&end===P.length;k++){const[x,y]=P[k];
   /* loops back on itself */
   for(let j=0;j<k-25;j+=2)if(hyp(P[j][0]-x,P[j][1]-y)<150){end=k-6;break}
   /* runs into a trail that's already there: stop at it, so the two meet */
   if(end===P.length&&k>20&&hitOther(x,y,id,70))end=k+1}
  let Q=P.slice(0,Math.max(2,end));let L=0;for(let k=1;k<Q.length;k++)L+=hyp(Q[k][0]-Q[k-1][0],Q[k][1]-Q[k-1][1]);
  if(L<700)return;
  Q=rdp(Q,55);if(Q.length>2)Q=crSample(Q,14);T.pts=Q;addPts(Q,id);out.push(T)});
 TRAILS.length=0;for(const T of out){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of T.pts){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}T.x0=x0;T.y0=y0;T.x1=x1;T.y1=y1;T.path=new Path2D();T.pts.forEach(([x,y],i)=>i?T.path.lineTo(x,y):T.path.moveTo(x,y));TRAILS.push(T)}
 TRAILM.fill(0);const m=raster(g=>{g.lineCap='round';g.lineJoin='round';for(const T of TRAILS){g.lineWidth=T.w;g.stroke(T.path)}});for(let i=0;i<m.length;i++)if(m[i]&&(TERR[i]&1)&&!(TERR[i]&2))TRAILM[i]=1;
 console.log('geo13 trails tidied:',before,'->',TRAILS.length)}
geoTrails();
