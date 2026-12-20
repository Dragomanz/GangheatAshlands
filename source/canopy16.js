/* ===== canopy16: the forest as its own layer above you (round 4 / v1.1) =====
   The ground keeps its forest floor; tree crowns are now drawn on a second layer, above the player, people,
   animals and cars, so you walk and drive under the trees. Buildings, highways and roads are never covered:
   crowns stop at the roadside, and buildings are drawn after this layer. Around you (and your car) the canopy
   turns see-through, so you never lose sight of yourself.
   Crowns are painted per 512-unit square into a small cached canvas. Version 1.3 makes it lighter: a square is painted a few
   dozen crowns per frame, squares ahead of the car are started early, crown pictures are made at load, canvases are reused,
   and only the squares round the see-through circle are clipped.
   Hook: geo12_patch.py calls canopyDraw() just before the building pass. */
(function(){
if(typeof tAt!=='function'||typeof ggTreeSprite!=='function'||typeof ggStampTree!=='function'){console.warn('canopy16: hooks missing');return}
const CZ=512,RES=.5,MAXC=170,cache=new Map(),pool=[],S={on:true,made:0};window.CANOPY=S;
const greens=['#2f6f35','#3a7d3a','#2b6230','#467f3c','#355f2c'],dry=['#6a8550','#7a8a55','#5f7a4a'];
/* v1.6b: no crowns over a river. The river ribbon is painted over the ground's trees, so a crown left above one would stand
   in the water. Every river piece (and each river head, with its growing width) goes in a 512 grid once. */
let RG=null;function riverGrid(){if(RG)return RG;RG=new Map();const add=(ax,ay,bx,by,w)=>{const x0=Math.floor((Math.min(ax,bx)-w)/CZ),x1=Math.floor((Math.max(ax,bx)+w)/CZ),y0=Math.floor((Math.min(ay,by)-w)/CZ),y1=Math.floor((Math.max(ay,by)+w)/CZ);
  for(let i=x0;i<=x1;i++)for(let j=y0;j<=y1;j++){const k=i*100003+j;let l=RG.get(k);if(!l)RG.set(k,l=[]);l.push([ax,ay,bx,by,w])}};
 try{if(typeof D11_RIV!=='undefined')for(const R of D11_RIV){const Rv=typeof RIVERS!=='undefined'?RIVERS[R.i]:null;if(Rv&&Rv.taper)continue;for(let k=1;k<R.pts.length;k++)add(R.pts[k-1][0],R.pts[k-1][1],R.pts[k][0],R.pts[k][1],R.w/2)}
  for(const T of(window.GEO_TAPER||[])){const P=T.P;let s=0;for(let k=1;k<P.length;k++){s+=hyp(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]);const w=T.w0+(T.w1-T.w0)*Math.pow(Math.min(1,s/T.Lt),1.25);add(P[k-1][0],P[k-1][1],P[k][0],P[k][1],w/2)}}}catch(e){}
 return RG}
function inRiver(x,y,r){const l=riverGrid().get(Math.floor(x/CZ)*100003+Math.floor(y/CZ));if(!l)return false;
 for(const[ax,ay,bx,by,w]of l){const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/L)),ex=ax+dx*t-x,ey=ay+dy*t-y,d=w+r*.6+6;if(ex*ex+ey*ey<d*d)return true}return false}
function crowns(i,j){const out=[],lone=[],x0=i*CZ,y0=j*CZ,m=60;
 /* v1.6: the crowns up here are exact copies of the bush canopy painted on the ground (same grid, same spots, same
    pictures, the same forest rule, including the extra woodland the biomes add), so every tree on the ground has its
    crown above you and nothing is left behind on the ground layer. The grid is the world's, so squares match up. */
 const GS=30,useF=typeof bioF==='function',TC=['#2f5f2c','#3a7135','#2a5427','#45803c','#255024'];
 for(let gi=Math.floor((x0-m)/GS);gi<Math.ceil((x0+CZ+m)/GS);gi++)for(let gj=Math.floor((y0-m)/GS);gj<Math.ceil((y0+CZ+m)/GS);gj++){
  if(h2(gi,gj,11)<.2)continue;const x=gi*GS+h2(gi,gj,12)*GS,y=gj*GS+h2(gi,gj,13)*GS;if(x<x0-m||x>x0+CZ+m||y<y0-m||y>y0+CZ+m)continue;const t=tAt(x,y);
  if((useF?h2(gi,gj,16)>bioF(x,y):!(t&16))||(t&(2|64|128))||!(t&1)||(typeof trailAt==='function'&&trailAt(x,y)))continue;
  const r=(9+h2(gi,gj,14)*9)*1.08;if(S.block&&S.block(x,y,r))continue;if(inRiver(x,y,r))continue;
  /* a crown may lean a little over a road, but a tree standing right at the road's edge stays on the ground */
  let ok=true;for(let q=0;q<6&&ok;q++){const an=q/6*TAU;if(tAt(x+Math.cos(an)*r*.5,y+Math.sin(an)*r*.5)&(64|16384|32768))ok=false}if(!ok)continue;
  const ci=Math.floor(h2(gi,gj,15)*5),hv=h2(Math.round(x),Math.round(y),9),kd=hv<.12?'pine':hv<.18?'cab':'',cl=hv<.12?'#1f5a33':hv<.18?'#6f9a3a':TC[ci];
  out.push([x,y,r,0,kd,cl,ci%4])}
 /* v1.3b: the lone trees and clumps across open country, and the gums along outback creeks, are painted on the ground
    too. They get an exact copy up here (same spot, same picture), so you drive under them as well, not over them. */
 try{const TS=170,c0=Math.floor((x0-m)/TS),c1=Math.ceil((x0+CZ+m)/TS),d0=Math.floor((y0-m)/TS),d1=Math.ceil((y0+CZ+m)/TS);
  for(let i=c0;i<c1;i++)for(let j=d0;j<d1;j++){const r=h2(i,j,51);if(r>.2)continue;const n=r<.05?3+Math.floor(h2(i,j,52)*3):1;for(let k=0;k<n;k++){const x=i*TS+h2(i,j,53+k)*TS,y=j*TS+h2(i,j,63+k)*TS;if(x<x0-m||x>x0+CZ+m||y<y0-m||y>y0+CZ+m)continue;const t=tAt(x,y);if(!(t&1)||(t&(2|8|16|64|128|512|1024|8192|16384|32768))||(typeof trailAt==='function'&&trailAt(x,y)))continue;if((t&32)&&r>.06)continue;
   if(S.block&&S.block(x,y,16))continue;if(inRiver(x,y,12))continue;const rr2=8+h2(i,j,73+k)*8,ci=(t&2048)?2:Math.floor(h2(i,j,83+k)*2);lone.push([x,y,rr2*1.1,0,ci===2&&h2(Math.round(x),Math.round(y),8)<.5?'cab':'',['#3c7a35','#4d8c3c','#5e7a35'][ci],(Math.round(x)+Math.round(y))&3])}}}catch(e){}
 try{if(typeof BIO_CREEKS!=='undefined')for(const c of BIO_CREEKS){if(c.x1<x0-m||c.x0>x0+CZ+m||c.y1<y0-m||c.y0>y0+CZ+m)continue;
  for(let i=1;i<c.p.length;i++){const[ax,ay]=c.p[i-1],[bx,by]=c.p[i],L=Math.hypot(bx-ax,by-ay),nx=-(by-ay)/L,ny=(bx-ax)/L;for(let f=0;f<1;f+=.34){const q=i*3+Math.round(f*3);if(h2(c.s,q,483)>.72)continue;const sd=h2(c.s,q,484)<.5?-1:1,off=c.w/2+8+h2(c.s,q,485)*16,x=ax+(bx-ax)*f+nx*off*sd,y=ay+(by-ay)*f+ny*off*sd;if(x<x0-m||x>x0+CZ+m||y<y0-m||y>y0+CZ+m)continue;if(tAt(x,y)&(2|64))continue;
   if(S.block&&S.block(x,y,12))continue;lone.push([x,y,(7+h2(c.s,q,486)*6)*1.1,0,'',['#5d7c47','#6a8550','#56733f'][q%3],q&3])}}}}catch(e){}
 out.lone=lone;return out}
/* Squares are painted a few dozen crowns at a time, spread over frames, so no single frame pays for a whole square.
   Squares the camera is heading into are started early, so they are usually finished before they come into view. */
let budget=0;
/* v1.6: working out a square's crowns is the slow part, so only a few new squares are started per frame */
let newLeft=3;
function chunk(i,j,make){const key=j*65536+i;let c=cache.get(key);if(c){cache.delete(key);cache.set(key,c);return c}if(!make||newLeft<=0)return null;newLeft--;
 const L=crowns(i,j),lone=L.lone;c=L.length?{i,j,L,k:0,cv:null,n:L.length,done:false,lone}:{n:0,done:true,lone};cache.set(key,c);trim();return c}
function work(c){if(c.done||budget<=0)return;if(!c.cv){const cv=pool.pop()||document.createElement('canvas'),N=Math.round(CZ*RES);if(cv.width!==N){cv.width=cv.height=N}const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,N,N);c.cv=cv}
 const g=c.cv.getContext('2d');g.setTransform(RES,0,0,RES,-c.i*CZ*RES,-c.j*CZ*RES);const L=c.L,end=Math.min(L.length,c.k+budget);
 g.fillStyle='rgba(10,20,10,.22)';g.beginPath();for(let q=c.k;q<end;q++){const[x,y,r,,kd,cl]=L[q];if(cl)continue;g.moveTo(x+r*.35+r*.95,y+r*.4);g.arc(x+r*.35,y+r*.4,r*.95,0,TAU)}g.fill();
 for(let q=c.k;q<end;q++){const[x,y,r,k,kd,cl,vv]=L[q];if(cl){ggStampTree(g,ggTreeSprite(kd,cl,20,vv,1),x,y,r,0);continue}const red=typeof bioA==='function'&&bioA(x,y)>.5,col=(red?dry:greens)[Math.abs(k)%(red?3:5)];ggStampTree(g,ggTreeSprite('',col,20,Math.abs(k)&3,1),x,y,r,0)}
 budget-=end-c.k;c.k=end;if(c.k>=L.length){c.done=true;c.L=null;S.made++;try{g.getImageData(0,0,1,1)}catch(e){}}}
/* v1.5: forget every painted square (used when a building is put down over a forest, like the Crown Casino) */
S.reset=function(){for(const o of cache.values())if(o&&o.cv&&pool.length<8)pool.push(o.cv);cache.clear()};
function trim(){while(cache.size>MAXC){const k=cache.keys().next().value,o=cache.get(k);cache.delete(k);if(o&&o.cv&&o.done&&pool.length<8)pool.push(o.cv)}}
/* make every crown picture up front, so the first forest you reach does not pause to draw them */
function warm(){for(const col of greens.concat(dry))for(let v=0;v<4;v++)ggTreeSprite('',col,20,v,1)}
try{warm()}catch(e){}
window.canopyDraw=function(){if(!S.on||(typeof P!=='undefined'&&P.room))return;try{
 const z=cam.z||1;if(z<.28)return;const hw=(typeof W!=='undefined'?W:1280)/2/z+80,hh=(typeof H!=='undefined'?H:720)/2/z+80,x0=cam.x-hw,y0=cam.y-hh,x1=cam.x+hw,y1=cam.y+hh;
 const i0=Math.floor(x0/CZ),i1=Math.floor(x1/CZ),j0=Math.floor(y0/CZ),j1=Math.floor(y1/CZ);if((i1-i0+1)*(j1-j0+1)>150)return;
 newLeft=3;const list=[],todo=[],lones=[];let missing=0;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const c=chunk(i,j,true);if(!c){missing++;continue}if(c.lone&&c.lone.length)lones.push(c.lone);if(!c.done){todo.push(c);missing++}else if(c.n)list.push([i,j,c])}
 /* about 60 crowns a frame; more while squares in view are still unfinished, so a fresh view fills in quickly */
 budget=missing?100:50;for(const c of todo)work(c);
 if(budget>0){const mv=P.car||P,vx=mv.vx||0,vy=mv.vy||0,ax=cam.x+vx*1.1,ay=cam.y+vy*1.1,ai0=Math.floor((ax-hw)/CZ),ai1=Math.floor((ax+hw)/CZ),aj0=Math.floor((ay-hh)/CZ),aj1=Math.floor((ay+hh)/CZ);
  for(let j=aj0;j<=aj1&&budget>0;j++)for(let i=ai0;i<=ai1&&budget>0;i++){const c=chunk(i,j,true);if(c)work(c)}}
 const t=P.car||P,px=t.x,py=t.y,R1=P.car?110:80,R2=R1+45;
 /* lone trees and creek gums: only a few per square, so they are stamped straight onto the screen each frame */
 if(lones.length){for(const A of lones)for(const e of A){const[x,y,r,,kd,cl,vv]=e;if(x<x0-40||x>x1+40||y<y0-40||y>y1+40)continue;const d=Math.hypot(x-px,y-py);if(d<R1)continue;if(d<R2)ctx.globalAlpha=.45;ggStampTree(ctx,ggTreeSprite(kd,cl,20,vv,1),x,y,r,0);if(d<R2)ctx.globalAlpha=1}}
 if(!list.length)return;
 /* only the squares that touch the see-through circle need a clip; the rest are plain copies, which is far cheaper */
 const near=[];for(const e of list){const[i,j,c]=e,ax=i*CZ,ay=j*CZ;if(ax<px+R2&&ax+CZ>px-R2&&ay<py+R2&&ay+CZ>py-R2)near.push(e);else ctx.drawImage(c.cv,ax,ay,CZ,CZ)}
 if(near.length){let bx0=1e9,by0=1e9,bx1=-1e9,by1=-1e9;for(const[i,j]of near){bx0=Math.min(bx0,i*CZ);by0=Math.min(by0,j*CZ);bx1=Math.max(bx1,i*CZ+CZ);by1=Math.max(by1,j*CZ+CZ)}
  ctx.save();ctx.beginPath();ctx.rect(bx0,by0,bx1-bx0,by1-by0);ctx.arc(px,py,R2,0,TAU,true);ctx.clip('evenodd');for(const[i,j,c]of near)ctx.drawImage(c.cv,i*CZ,j*CZ,CZ,CZ);ctx.restore();
  ctx.save();ctx.beginPath();ctx.arc(px,py,R2,0,TAU);ctx.arc(px,py,R1,0,TAU,true);ctx.clip('evenodd');ctx.globalAlpha=.45;for(const[i,j,c]of near)ctx.drawImage(c.cv,i*CZ,j*CZ,CZ,CZ);ctx.restore()}}catch(e){if(!S.err){S.err=1;console.warn('canopy16',e)}}};
console.log('canopy16: ready');
})();
