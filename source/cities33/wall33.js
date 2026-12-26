/* ================= wall33: a stone wall along the river in every city, and rails on the bridges =================
   The streets of the new cities end at the river, so a car that misses the corner used to go for a swim. Between the bridges
   both banks have a low wall with a railing now. It stops cars; people step over it. */
(function(){
'use strict';
if(typeof LAY33==='undefined'||typeof D11_RIV==='undefined'||typeof carWorld!=='function'||typeof paintFeat!=='function'){console.warn('wall33: hooks missing');return}
const G=96,W=window.WALL33={runs:[],grid:new Map(),err:0},put=(x,y,s)=>{const k=Math.floor(x/G)*4096+Math.floor(y/G);let l=W.grid.get(k);if(!l)W.grid.set(k,l=[]);if(!l.includes(s))l.push(s)};
/* the bank, a point every 12 pixels, wherever there is a street or a block right behind it and no bridge on it */
for(const id in LAY33){const q=LAY33[id];if(!q.river)continue;const x0=q.x0-60,y0=q.y0-60,x1=q.x0+q.w+60,y1=q.y0+q.h+60;
 for(const R of D11_RIV){if(!R||R.x1<x0||R.x0>x1||R.y1<y0||R.y0>y1)continue;for(const sd of[1,-1]){let run=[];const end=()=>{if(run.length>7)W.runs.push({c:id,p:run});run=[]};
  for(let i=1;i<R.pts.length;i++){const a=R.pts[i-1],b=R.pts[i],l=hyp(b[0]-a[0],b[1]-a[1]);if(l<1)continue;const nx=-(b[1]-a[1])/l*sd,ny=(b[0]-a[0])/l*sd,o=R.w/2+11,n=Math.max(1,Math.round(l/12));
   for(let k=0;k<n;k++){const x=lerp(a[0],b[0],k/n)+nx*o,y=lerp(a[1],b[1],k/n)+ny*o,t=tAt(x,y),in_=x>x0&&x<x1&&y>y0&&y<y1;
    if(in_&&!(t&(2|4))&&!(tAt(x+nx*9,y+ny*9)&2)&&t&1&&(tAt(x+nx*44,y+ny*44)&66||tAt(x+nx*84,y+ny*84)&66))run.push([x,y,nx,ny]);else end()}}end()}}}
for(const r of W.runs){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of r.p){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])}r.x0=x0;r.y0=y0;r.x1=x1;r.y1=y1;
 for(let i=1;i<r.p.length;i++){const a=r.p[i-1],b=r.p[i],s=[a[0],a[1],b[0],b[1],a[2],a[3]];put(a[0],a[1],s);put(b[0],b[1],s)}}
/* Bridges: the shoulder of the highways was painted over the parapet, so most bridges had no edge to see, and a shove from
   another car could push you over the side. Every bridge has a rail along both sides now, wherever there is water right
   beside the deck. */
W.rails=[];
{const wet=(x,y)=>{const t=tAt(x,y);return!(t&7)||!!(t&128)||!!(t&8)&&!(t&6)},HW_=typeof HWW==='number'?HWW:0,RU_=typeof RUR==='number'?RUR:0,L=[];
 /* the drawn line of every highway and farm road, and the city bridges */
 if(typeof HPATHS!=='undefined')for(const h of HPATHS)if(h.pts&&h.pts.length>1)L.push({w:HW_,p:h.pts});
 if(typeof RURP!=='undefined')for(const r of RURP)L.push({w:RU_,p:[[r.A.x,r.A.y],[r.B.x,r.B.y]]});
 if(typeof BRIDGES!=='undefined')for(const b of BRIDGES)if(b.w!==HW_&&b.w!==RU_)L.push({w:b.w,p:[[b.x1,b.y1],[b.x2,b.y2]]});
 for(const c of L){const P=c.p.filter((q,i)=>!i||hyp(q[0]-c.p[i-1][0],q[1]-c.p[i-1][1])>.5),N=[];if(P.length<2)continue;for(let i=1;i<P.length;i++){const dx=P[i][0]-P[i-1][0],dy=P[i][1]-P[i-1][1],l=hyp(dx,dy);N.push([-dy/l,dx/l])}
  for(const sd of[1,-1]){const o=c.w/2+6,V=P.map((p,i)=>{const a=N[Math.max(0,i-1)],b=N[Math.min(N.length-1,i)],mx=a[0]+b[0],my=a[1]+b[1],l=hyp(mx,my)||1,k=o/Math.max(.5,(mx*a[0]+my*a[1])/l);return[p[0]+mx/l*k*sd,p[1]+my/l*k*sd]}),S=[];
   for(let i=1;i<V.length;i++){const a=V[i-1],b=V[i],nx=-N[i-1][0]*sd,ny=-N[i-1][1]*sd,n=Math.max(1,Math.round(hyp(b[0]-a[0],b[1]-a[1])/12));if((b[0]-a[0])*(P[i][0]-P[i-1][0])+(b[1]-a[1])*(P[i][1]-P[i-1][1])<=0)continue;for(let k=S.length?1:0;k<=n;k++)S.push([lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n),nx,ny])}
   const over=S.map(p=>!(tAt(p[0]-p[2]*5,p[1]-p[3]*5)&6)&&(wet(p[0]-p[2]*5,p[1]-p[3]*5)||wet(p[0]-p[2]*14,p[1]-p[3]*14)));let run=[];const end=()=>{if(run.length>3){const r={p:run,w:c.w};W.rails.push(r);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of run){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])}r.x0=x0;r.y0=y0;r.x1=x1;r.y1=y1;
     for(let i=1;i<run.length;i++){const a=run[i-1],b=run[i],s=[a[0],a[1],b[0],b[1],b[2],b[3],13];put(a[0],a[1],s);put(b[0],b[1],s)}}run=[]};
   const on=S.map((p,i)=>{let k=false;for(let j=-2;j<=2;j++)if(over[i+j])k=true;return k&&!(tAt(p[0]-p[2]*3,p[1]-p[3]*3)&2&&tAt(p[0]-p[2]*30,p[1]-p[3]*30)&2)}),ex=on.slice();
   /* out of town the rail begins before the water (400 pixels on a highway, 100 on a farm road), or a car that misses the bend in front of a bridge rolls down the bank; not across a side road, a track or a yard */
   const free=i=>{const p=S[i];if(!p||!(tAt(p[0]+p[2]*14,p[1]+p[3]*14)&2))return false;for(const d of[4,12,20,30,44])if(tAt(p[0]-p[2]*d,p[1]-p[3]*d)&(2|4|64|16384))return false;for(let d=-20;d<=c.w+30;d+=10)if(tAt(p[0]+p[2]*d,p[1]+p[3]*d)&8192)return false;return!(typeof hitWorld==='function'&&hitWorld(p[0],p[1],9))};
   if(c.w===HW_||c.w===RU_)for(let i=0;i<S.length;i++)if(on[i])for(const d of[-1,1])if(!on[i+d]){let n=0;while(n<(c.w===HW_?34:9)&&free(i+d*(n+1)))n++;if(n>2)for(let k=1;k<=n;k++)ex[i+d*k]=true}
   for(let i=0;i<S.length;i++)if(ex[i])run.push(S[i]);else end();end()}}}
/* the map only knows squares of 16 pixels, and some at the edge of a deck counted as water: a car on the bridge could sink. The whole deck is road now */
if(typeof TERR!=='undefined'&&typeof MS==='number')for(const r of W.rails)for(const p of r.p)for(let d=4;d<=34;d+=5){const x=p[0]+p[2]*d,y=p[1]+p[3]*d,t=tAt(x,y);if(!(t&(7|16384))||t&8&&!(t&6))TERR[(y/MS|0)*MW+(x/MS|0)]|=2}
/* a shove can put a car past the rail or the river wall in one step: before it goes under, it is set back on the road */
W.hold=c=>{const x=c.x,y=c.y;let best=null,bd=1e9;const i0=Math.floor((x-40)/G),i1=Math.floor((x+40)/G),j0=Math.floor((y-40)/G),j1=Math.floor((y+40)/G);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const l=W.grid.get(i*4096+j);if(l)for(const s of l){const d=(x-s[0])*s[4]+(y-s[1])*s[5];if(d<-26||d>30)continue;const ux=s[2]-s[0],uy=s[3]-s[1],t=((x-s[0])*ux+(y-s[1])*uy)/(ux*ux+uy*uy);if(t<-.7||t>1.7)continue;if(Math.abs(d)<bd){bd=Math.abs(d);best=[s,d]}}}
 if(!best)return false;const[s,d]=best,p=c.w/2+6-d;if(p>0){c.x+=s[4]*p;c.y+=s[5]*p;const v=c.vx*s[4]+c.vy*s[5];if(v<0){c.vx-=s[4]*v*1.2;c.vy-=s[5]*v*1.2}}return!inWaterAt(c.x,c.y)};
/* the nearest piece of wall that a circle touches */
const hit=W.hit=(x,y,r)=>{let best=null,bp=0;const i0=Math.floor((x-r-8)/G),i1=Math.floor((x+r+8)/G),j0=Math.floor((y-r-8)/G),j1=Math.floor((y+r+8)/G);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const l=W.grid.get(i*4096+j);if(l)for(const s of l){const dx=x-s[0],dy=y-s[1],d=dx*s[4]+dy*s[5];if(d>r+5||d<-(s[6]||34))continue;const ux=s[2]-s[0],uy=s[3]-s[1],L=ux*ux+uy*uy,t=(dx*ux+dy*uy)/L;if(t<-.7||t>1.7)continue;const p=r+5-d;if(p>bp){bp=p;best=s}}}return best?{nx:best[4],ny:best[5],p:Math.min(bp,12)}:null};
{const _c=carWorld;carWorld=function(c){const v=_c.apply(this,arguments);if(c.air>0||c===P.car&&CHT.ghost||TY[c.t].boat)return v;const r=c.w/2+1,fx=Math.cos(c.a),fy=Math.sin(c.a),o=c.l/2-c.w/2;
 for(let s=-1;s<=1;s+=2){const px=c.x+fx*o*s,py=c.y+fy*o*s,h=hit(px,py,r);if(!h)continue;c.x+=h.nx*h.p;c.y+=h.ny*h.p;const vn=c.vx*h.nx+c.vy*h.ny;if(vn<0)ggCrashW(c,h,px,py,r,vn)}return v}}
/* painted into the ground: the wall, its shadow on the water side, and the railing on top */
const paint=(g,X0,Y0,w,h)=>{for(const r of W.runs){if(r.x1<X0-30||r.x0>X0+w+30||r.y1<Y0-30||r.y0>Y0+h+30)continue;const at=(o,c,lw,d)=>{g.strokeStyle=c;g.lineWidth=lw;g.setLineDash(d||[]);g.beginPath();r.p.forEach((p,i)=>{const x=p[0]+p[2]*o,y=p[1]+p[3]*o;i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()};
 g.save();g.lineCap='butt';g.lineJoin='round';at(9,'rgba(20,24,20,.20)',13);at(-7,'rgba(6,26,34,.34)',7);at(0,'#8f8a7e',13);at(.6,'#c9c3b4',10);at(2,'#ded8c9',4);at(0,'rgba(70,64,54,.32)',12,[1.6,22]);
 at(-3.4,'#4b5258',2.2);at(-3.4,'#2c3236',4.6,[3,33]);g.setLineDash([]);
 for(const e of[r.p[0],r.p[r.p.length-1]]){g.fillStyle='#8f8a7e';g.fillRect(e[0]-10,e[1]-10,20,20);g.fillStyle='#ded8c9';g.fillRect(e[0]-8,e[1]-8,16,16);g.fillStyle='#c9c3b4';g.fillRect(e[0]-4.5,e[1]-4.5,9,9)}g.restore()}};
/* the rails of the bridges: a low concrete edge with a steel rail on posts, and a block at each end */
const paintR=(g,X0,Y0,w,h)=>{for(const r of W.rails){if(r.x1<X0-30||r.x0>X0+w+30||r.y1<Y0-30||r.y0>Y0+h+30)continue;const at=(o,c,lw,d)=>{g.strokeStyle=c;g.lineWidth=lw;g.setLineDash(d||[]);g.beginPath();r.p.forEach((p,i)=>{const x=p[0]+p[2]*o,y=p[1]+p[3]*o;i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()};
 g.save();g.lineCap='butt';g.lineJoin='round';at(5.5,'rgba(16,18,20,.22)',6);at(-6,'rgba(6,26,34,.34)',6);at(0,'#8f8a7e',9);at(.5,'#c9c3b4',6.6);at(1.6,'#ded8c9',2.4);at(-.6,'#4b5258',2);at(-.6,'#2c3236',4.6,[3,21]);g.setLineDash([]);
 for(const k of[0,r.p.length-1]){const e=r.p[k];g.save();g.translate(e[0],e[1]);g.rotate(Math.atan2(e[3],e[2]));g.fillStyle='#8f8a7e';g.fillRect(-7,-8,14,16);g.fillStyle='#ded8c9';g.fillRect(-5.4,-6.4,10.8,12.8);g.fillStyle='#c9c3b4';g.fillRect(-2.8,-3.6,5.6,7.2);g.restore()}g.restore()}};
const isGen=paintFeat.constructor&&paintFeat.constructor.name==='GeneratorFunction',_p=paintFeat;
if(isGen)paintFeat=function*(g,X0,Y0,w,h,det){const r=yield*_p.apply(this,arguments);if(det)try{paint(g,X0,Y0,w,h)}catch(e){if(!W.err++)console.warn('wall33',e)}return r};
else paintFeat=function(g,X0,Y0,w,h,det){const r=_p.apply(this,arguments);if(det)try{paint(g,X0,Y0,w,h)}catch(e){if(!W.err++)console.warn('wall33',e)}return r};
/* the rails go on top of the road, so they are painted when a tile's roads are done */
if(typeof drawRoadsStaticG==='function'){const _r=drawRoadsStaticG;drawRoadsStaticG=function*(){const v=yield*_r.apply(this,arguments);yield;try{paintR(ctx,vx0,vy0,vx1-vx0,vy1-vy0)}catch(e){if(!W.err++)console.warn('wall33 rails',e)}return v}}
console.log('wall33: '+W.runs.length+' stretches, '+Math.round(W.runs.reduce((a,r)=>a+r.p.length*12,0))+' px; '+W.rails.length+' bridge rails');
})();
