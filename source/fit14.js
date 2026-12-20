/* ===== fit14: buildings shaped to fit the blocks that curved roads cut through (round 4; v1.3 fills smaller and thinner gaps too) =====
   Where a curved road crosses the city grid, the engine leaves the block it cuts as grass (C.verge).
   This module fills the space on each side of the curve with buildings whose outline follows the road.
   - Runs inside genVerge, which the engine already calls lazily with its own seed per block, so nothing
     else in the world (missions, shops, traffic, other buildings) moves.
   - The free area is found on a 6-unit grid (lot minus the road corridor), split into pieces, traced
     with marching squares and simplified, so each building is a polygon that follows the curve.
   - Polygon buildings use kind 'pb'. The engine patch in geo12_patch.py draws them in the building pass
     (drawPolyB), gives them shadows (polyShadows) and a ground apron (aprons); hitWorld and solidB are
     wrapped here so cars, people and bullets hit the real outline, not the bounding box. */
(function(){
if(typeof genVerge!=='function'||typeof hitWorld!=='function'||typeof addB!=='function'){console.warn('fit14: hooks missing');return}
const F={list:[],cells:new Set(),err:0,lots:0,shq:[]};window.FIT14=F;
const CK=256,ck=(i,j)=>j*65536+i;
function segD2(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=t<0?0:t>1?1:t;const qx=ax+dx*t-px,qy=ay+dy*t-py;return qx*qx+qy*qy}
function area(P){let a=0;for(let i=0,j=P.length-1;i<P.length;j=i++)a+=(P[j][0]*P[i][1]-P[i][0]*P[j][1]);return a/2}
function inPolyP(x,y,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
function rdp(P,eps){if(P.length<3)return P;const keep=new Uint8Array(P.length);keep[0]=keep[P.length-1]=1;const st=[[0,P.length-1]];
 while(st.length){const[a,b]=st.pop();let md=0,mi=-1;for(let i=a+1;i<b;i++){const d=segD2(P[i][0],P[i][1],P[a][0],P[a][1],P[b][0],P[b][1]);if(d>md){md=d;mi=i}}if(md>eps*eps){keep[mi]=1;st.push([a,mi],[mi,b])}}
 return P.filter((_,i)=>keep[i])}
/* trace the outer ring of a cell mask: collect the cell sides that face outside, all going clockwise on
   screen, chain them into rings and keep the biggest one */
function trace(mask,n,ox,oy,G){const at=(i,j)=>i>=0&&j>=0&&i<n&&j<n&&mask[j*n+i]===1,K=(x,y)=>y*(n+2)+x,next=new Map();
 const add=(x1,y1,x2,y2)=>{const k=K(x1,y1);let l=next.get(k);if(!l)next.set(k,l=[]);l.push([x2,y2])};
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){if(!at(i,j))continue;if(!at(i,j-1))add(i,j,i+1,j);if(!at(i+1,j))add(i+1,j,i+1,j+1);if(!at(i,j+1))add(i+1,j+1,i,j+1);if(!at(i-1,j))add(i,j+1,i,j)}
 let best=null,ba=0;
 while(next.size){const[k0,l0]=next.entries().next().value;let x=k0%(n+2),y=(k0/(n+2))|0;const ring=[];let px=null,py=null,guard=0;
  while(guard++<40000){const k=K(x,y),l=next.get(k);if(!l||!l.length)break;let pick=0;
   if(l.length>1&&px!==null){/* at a pinch, turn right first so pieces stay separate */const dx=x-px,dy=y-py;let bs=-9;l.forEach((c,ii)=>{const ex=c[0]-x,ey=c[1]-y,cr=dx*ey-dy*ex,dt=dx*ex+dy*ey,sc=cr>0?2:dt>0?1:0;if(sc>bs){bs=sc;pick=ii}})}
   const c=l.splice(pick,1)[0];if(!l.length)next.delete(k);ring.push([ox+x*G,oy+y*G]);px=x;py=y;x=c[0];y=c[1];if(x===(k0%(n+2))&&y===((k0/(n+2))|0)&&!(next.get(K(x,y))||[]).length)break}
  const a=Math.abs(area(ring));if(a>ba){ba=a;best=ring}}
 if(!best)return null;const out=[];for(let i=0;i<best.length;i++){const a=best[(i+best.length-1)%best.length],b=best[i],c=best[(i+1)%best.length];if((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])!==0)out.push(b)}return out}

const ZONE=C=>C.ps?'ps':'';
function fitLot(L,obs){const C=L.C,m=SIDE+8,ix=L.x+m,iy=L.y+m,iw=LOT-2*m,G=6,n=Math.ceil(iw/G),clr=ROAD/2+18;
 const segs=[];for(const seg of C.curvePts||[])for(let k=1;k<seg.length;k++){const[a,b]=seg[k-1],[c,d]=seg[k];if(Math.max(a,c)<ix-clr-40||Math.min(a,c)>ix+iw+clr+40||Math.max(b,d)<iy-clr-40||Math.min(b,d)>iy+iw+clr+40)continue;segs.push([a,b,c,d])}
 for(const S of SUBS)if(S.C===C&&S.pts)for(let k=1;k<S.pts.length;k++){const[a,b]=S.pts[k-1],[c,d]=S.pts[k];if(Math.max(a,c)<ix-clr-40||Math.min(a,c)>ix+iw+clr+40||Math.max(b,d)<iy-clr-40||Math.min(b,d)>iy+iw+clr+40)continue;segs.push([a,b,c,d])}
 if(!segs.length)return[];
 const free=new Uint8Array(n*n),c2=clr*clr;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=ix+(i+.5)*G,y=iy+(j+.5)*G;let ok=true;for(const s of segs)if(segD2(x,y,s[0],s[1],s[2],s[3])<c2){ok=false;break}if(ok&&badLot(tAt(x,y)))ok=false;if(ok&&obs)for(const o of obs){if(o.length===4?(x>o[0]&&x<o[0]+o[2]&&y>o[1]&&y<o[1]+o[3]):((x-o[0])**2+(y-o[1])**2<o[2]*o[2])){ok=false;break}}free[j*n+i]=ok?1:0}
 /* pieces */
 const lab=new Int32Array(n*n).fill(-1),comps=[];
 for(let s=0;s<n*n;s++){if(!free[s]||lab[s]>=0)continue;const q=[s],cells=[];lab[s]=comps.length;while(q.length){const v=q.pop();cells.push(v);const i=v%n,j=(v/n)|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=n||jj>=n)continue;const w=jj*n+ii;if(free[w]&&lab[w]<0){lab[w]=comps.length;q.push(w)}}}comps.push(cells)}
 const out=[];
 for(const cells of comps){let A=cells.length*G*G;if(F.debug)F.dbg.push(['comp',A]);if(A<520)continue;
  /* split big pieces in two along their long axis, with a lane between */
  let groups=[cells];
  if(A>26000){let mx=0,my=0;for(const v of cells){mx+=v%n;my+=(v/n)|0}mx/=cells.length;my/=cells.length;let sxx=0,syy=0,sxy=0;for(const v of cells){const dx=v%n-mx,dy=((v/n)|0)-my;sxx+=dx*dx;syy+=dy*dy;sxy+=dx*dy}
   const th=.5*Math.atan2(2*sxy,sxx-syy),ax=Math.cos(th),ay=Math.sin(th),g1=[],g2=[];for(const v of cells){const t=(v%n-mx)*ax+(((v/n)|0)-my)*ay;if(Math.abs(t)<1.6)continue;(t<0?g1:g2).push(v)}
   if(g1.length*G*G>3600&&g2.length*G*G>3600)groups=[g1,g2]}
  for(const g of groups){const mask=new Uint8Array(n*n);for(const v of g)mask[v]=1;
   /* one cell of breathing room on every side */
   const er=new Uint8Array(n*n);for(const v of g){const i=v%n,j=(v/n)|0;let ok=true;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=n||jj>=n||!mask[jj*n+ii]){ok=false;break}}if(ok)er[v]=1}
   let ring=trace(er,n,ix,iy,G);if(!ring||ring.length<3)continue;ring.push(ring[0]);ring=rdp(ring,F.eps||8);ring.pop();if(ring.length<3)continue;
   let a=area(ring);if(F.debug)F.dbg.push(['ring',ring.length,Math.round(a)]);if(Math.abs(a)<320)continue;if(a<0)ring.reverse();a=Math.abs(a);
   let per=0;for(let i=0;i<ring.length;i++){const p=ring[i],q=ring[(i+1)%ring.length];per+=hyp(q[0]-p[0],q[1]-p[1])}if(F.debug)F.dbg.push(['thick',Math.round(a/per)]);if(a/per<4.6)continue;
   out.push(ring)}}
 return out}

function polyB(P,hf,roof,deco){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,cx=0,cy=0;for(const[x,y]of P){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);cx+=x;cy+=y}cx/=P.length;cy/=P.length;
 const b={k:'pb',r:-1e9,poly:P,x:x0,y:y0,w:x1-x0,h:y1-y0,cx:(x0+x1)/2,cy:(y0+y1)/2,rad:hyp(x1-x0,y1-y0)/2,hf,roof,wall:shade(roof,-.45),side:shade(roof,-.3),rim:shade(roof,.2),deco,acs:[]};
 /* rooftop units, inside the outline */
 const na=deco==='house'?0:1+Math.floor(rnd()*3);for(let i=0;i<na*6&&b.acs.length<na;i++){const w=rr(10,20),h=rr(8,14),x=rr(x0+6,x1-w-6),y=rr(y0+6,y1-h-6);if([[x,y],[x+w,y],[x,y+h],[x+w,y+h]].every(([u,v])=>inPolyP(u,v,P))&&ringDist(P,x+w/2,y+h/2)>Math.max(w,h))b.acs.push([x,y,w,h])}
 buildings.push(b);gAdd(b,x0,y0,x1-x0,y1-y0);rAdd(b,x0,y0,x1-x0,y1-y0);F.list.push(b);
 for(let j=Math.floor((y0-80)/CK);j<=Math.floor((y1+80)/CK);j++)for(let i=Math.floor((x0-80)/CK);i<=Math.floor((x1+80)/CK);i++)F.cells.add(ck(i,j));return b}
function ringDist(P,x,y){let m=1e18;for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length];m=Math.min(m,segD2(x,y,a[0],a[1],c[0],c[1]))}return Math.sqrt(m)}

/* the engine calls genVerge lazily with this block's own seed */
/* how a fitted piece looks: small pieces are low shops, then towers in the centre, mid-rise, and low brick further out */
function fitStyle(L,P){const C=L.C,cbd=L.dn<C.cbd,mid=L.dn<C.cbd*1.9;let hf,roof,deco;
 const ar=Math.abs(area(P));if(ar<4000){hf=rr(.03,.05);roof=rp(ROOFS.mid);deco='ac'}
 else if(L.dt&&ar>=9000){hf=rr(L.dt[0],L.dt[1])*(ar>30000?1:.8);roof=rp(rnd()<.55?ROOFS.glass:ROOFS.tower);deco=rnd()<.5?'glass':'ac'}
 else if(cbd){hf=rr(.15,.32);roof=rp(rnd()<.5?ROOFS.tower:ROOFS.glass||ROOFS.tower);deco=rnd()<.45?'glass':'ac'}
 else if(mid){hf=rr(.08,.14);roof=rp(ROOFS.mid);deco='ac'}
 else{hf=rr(.05,.08);roof=rp(rnd()<.5?ROOFS.brick:ROOFS.mid);deco='ac'}
 return polyB(P,hf,roof,deco)}
const _gv=genVerge;genVerge=function(L){let polys=[];try{polys=fitLot(L)}catch(e){if(!F.err++)console.warn('fit14 fit',e)}
 if(!polys.length)return _gv.apply(this,arguments);F.lots++;
 const C=L.C,cbd=L.dn<C.cbd,mid=L.dn<C.cbd*1.9;
 for(const P of polys)fitStyle(L,P);

 /* trees go only where no building now stands */
 const _t=addT;addT=function(x,y,k){for(const P of polys)if(inPolyP(x,y,P)||ringDist(P,x,y)<26)return null;return _t.apply(this,arguments)};
 try{_gv.apply(this,arguments)
  /* v1.3: the thin strips left between the fitted buildings and the curve get street trees, so no bare wedge is left */
  const segs=[];for(const seg of C.curvePts||[])for(let k=1;k<seg.length;k++)segs.push([seg[k-1][0],seg[k-1][1],seg[k][0],seg[k][1]]);for(const S of SUBS)if(S.C===C&&S.pts)for(let k=1;k<S.pts.length;k++)segs.push([S.pts[k-1][0],S.pts[k-1][1],S.pts[k][0],S.pts[k][1]]);
  const lo=(ROAD/2+12)**2,hi=(ROAD/2+70)**2;let put=0;
  for(let k=0;k<160&&put<8;k++){const x=L.x+rr(SIDE+12,LOT-SIDE-12),y=L.y+rr(SIDE+12,LOT-SIDE-12);let m=1e18;for(const g of segs){if(Math.abs(g[0]-x)>200&&Math.abs(g[2]-x)>200)continue;m=Math.min(m,segD2(x,y,g[0],g[1],g[2],g[3]))}
   if(m<lo||m>hi)continue;if(trees.some(t=>Math.abs(t.x-x)<24&&Math.abs(t.y-y)<24))continue;if(addT(x,y,C.ps?'palm':'')!==null)put++}
 }finally{addT=_t}};

/* v1.3: lots that a curved road only grazes. The engine drops every building within reach of the curve, which left
   whole lots empty or half empty (most of all in Port Solano). After the engine builds such a lot, the space still
   free (away from the curve, its buildings and its trees) gets fitted buildings too. Parks, sports grounds and
   special lots (shops, the heliport) are left as they are. */
if(typeof genLot==='function'){const _gl=genLot;genLot=function(L){const n0=buildings.length,t0=trees.length,d0=decor.length;const r=_gl.apply(this,arguments);
 try{const C=L.C,town=L.dn<C.cbd*1.9;let cov=0;for(let k=n0;k<buildings.length;k++){const b=buildings[k];if(b.w)cov+=b.w*b.h}
  /* in the suburbs a lot with houses keeps its gardens; only a lot left nearly bare gets fitted buildings */
  if(L.clip&&!L.sp&&!L.park&&!L.turf&&(town||cov<LOT*LOT*.1)){const obs=[];for(let k=n0;k<buildings.length;k++){const b=buildings[k];if(b.w)obs.push([b.x-12,b.y-12,b.w+24,b.h+24])}
   for(let k=d0;k<decor.length;k++){const d=decor[k];if(d.gone||d.t==='path')continue;if(d.w)obs.push([d.x-8,d.y-8,d.w+16,(d.h||d.w)+16]);else obs.push([d.x,d.y,26])}
   for(let k=t0;k<trees.length;k++){const t=trees[k];obs.push([t.x,t.y,(t.cr||12)*.6+8])}
   const polys=fitLot(L,obs);if(polys.length){F.clipLots=(F.clipLots||0)+1;for(const P of polys)fitStyle(L,P)}}}catch(e){if(!F.err++)console.warn('fit14 clip',e)}
 return r}}

/* ---------- collision ---------- */
function polyHit(o,x,y,r){const P=o.poly;if(x<o.x-r||x>o.x+o.w+r||y<o.y-r||y>o.y+o.h+r)return null;let best=1e18,bi=-1,qx=0,qy=0;
 for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length],dx=c[0]-a[0],dy=c[1]-a[1],l=dx*dx+dy*dy;let t=l?((x-a[0])*dx+(y-a[1])*dy)/l:0;t=t<0?0:t>1?1:t;const px=a[0]+dx*t,py=a[1]+dy*t,d=(px-x)*(px-x)+(py-y)*(py-y);if(d<best){best=d;bi=i;qx=px;qy=py}}
 const inside=inPolyP(x,y,P),d=Math.sqrt(best);
 if(inside){const a=P[bi],c=P[(bi+1)%P.length],l=hyp(c[0]-a[0],c[1]-a[1])||1;/* ring is clockwise on screen (positive area), so the outward normal is (dy,-dx) */return{nx:(c[1]-a[1])/l,ny:-(c[0]-a[0])/l,p:d+r}}
 if(d<r){return d>1e-4?{nx:(x-qx)/d,ny:(y-qy)/d,p:r-d}:null}return null}
const near=(x,y)=>F.cells.has(ck(Math.floor(x/CK),Math.floor(y/CK)));
const _hw=hitWorld;hitWorld=function(x,y,r){let best=_hw(x,y,r);if(!F.list.length||!near(x,y))return best;
 query(x,y,r,o=>{if(o.k!=='pb')return;const h=polyHit(o,x,y,r);if(h&&(!best||h.p>best.p))best=h});return best};
const _sb=solidB;solidB=function(x,y){if(_sb(x,y))return true;if(!F.list.length||!near(x,y))return false;let s=false;query(x,y,1,o=>{if(!s&&o.k==='pb'&&x>o.x&&x<o.x+o.w&&y>o.y&&y<o.y+o.h&&inPolyP(x,y,o.poly))s=true});return s};

/* ---------- drawing (called from the engine's building pass) ---------- */
const DIRK=(nx,ny)=>Math.abs(nx)>Math.abs(ny)?(nx>0?1:3):(ny>0?2:0);
window.drawPolyB=function(b){const s=1+b.hf,cx=cam.x,cy=cam.y,A=b.poly,n=A.length,Q=A.map(([x,y])=>[cx+(x-cx)*s,cy+(y-cy)*s]),wc=wallCols(b),night=dark>.18,fl=b.hf>.11?Math.min(12,Math.floor(b.hf*30)):0;
 const ws=[];for(let i=0;i<n;i++){const a=A[i],c=A[(i+1)%n],ex=c[0]-a[0],ey=c[1]-a[1],l=hyp(ex,ey)||1,nx=ey/l,ny=-ex/l,mx=(a[0]+c[0])/2,my=(a[1]+c[1])/2;if(nx*(cx-mx)+ny*(cy-my)>0)ws.push([i,(mx-cx)**2+(my-cy)**2,nx,ny,l])}
 ws.sort((p,q)=>q[1]-p[1]);
 for(const[i,,nx,ny,len]of ws){const j=(i+1)%n,a=A[i],c=A[j],qa=Q[i],qc=Q[j],col=wc[DIRK(nx,ny)];
  ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(qc[0],qc[1]);ctx.lineTo(qa[0],qa[1]);ctx.closePath();
  if(GFX.lite){ctx.fillStyle=col;ctx.fill()}else ggWallFill(col,a[0],a[1],c[0],c[1],qc[0],qc[1],qa[0],qa[1]);
  if(fl){if(night){ctx.strokeStyle=`rgba(255,214,130,${Math.min(.95,dark*1.4)})`;ctx.lineWidth=3;ctx.setLineDash([5,4+((a[0]*7+i*13)|0)%5]);ctx.lineDashOffset=(a[1]|0)%9}else{ctx.strokeStyle=b.deco==='glass'?'rgba(190,225,255,.28)':'rgba(255,255,255,.14)';ctx.lineWidth=2}
   ctx.beginPath();for(let f=1;f<=fl;f++){const t=f/(fl+1);ctx.moveTo(lerp(a[0],qa[0],t),lerp(a[1],qa[1],t));ctx.lineTo(lerp(c[0],qc[0],t),lerp(c[1],qc[1],t))}ctx.stroke();ctx.setLineDash([]);
   if(!night&&len>40){const nc=Math.min(9,Math.floor(len/26));ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=1.5;ctx.beginPath();for(let u=1;u<nc;u++){const t=u/nc;ctx.moveTo(lerp(a[0],c[0],t),lerp(a[1],c[1],t));ctx.lineTo(lerp(qa[0],qc[0],t),lerp(qa[1],qc[1],t))}ctx.stroke()}}}
 ctx.beginPath();ctx.moveTo(Q[0][0],Q[0][1]);for(let i=1;i<n;i++)ctx.lineTo(Q[i][0],Q[i][1]);ctx.closePath();
 if(b.deco==='glass'){const x0=cx+(b.x-cx)*s,y0=cy+(b.y-cy)*s,gr=ctx.createLinearGradient(x0,y0,x0+b.w*s,y0+b.h*s);gr.addColorStop(0,shade(b.roof,.28));gr.addColorStop(.5,b.roof);gr.addColorStop(1,shade(b.roof,-.18));ctx.fillStyle=gr}else ctx.fillStyle=b.roof;ctx.fill();
 ctx.save();ctx.clip();ctx.strokeStyle=b.rim;ctx.lineWidth=6;ctx.stroke();
 if(b.deco==='glass'){ctx.fillStyle='rgba(255,255,255,.12)';const x0=cx+(b.x-cx)*s,y0=cy+(b.y-cy)*s,w=b.w*s,h=b.h*s;ctx.beginPath();ctx.moveTo(x0+w*.15,y0);ctx.lineTo(x0+w*.38,y0);ctx.lineTo(x0+w*.12,y0+h);ctx.lineTo(x0-w*.1,y0+h);ctx.closePath();ctx.fill()}
 else{/* a parapet line that follows the outline */ctx.strokeStyle='rgba(0,0,0,.14)';ctx.lineWidth=1.5;ctx.beginPath();const inset=Q.map(([x,y])=>{const mx=cx+(b.cx-cx)*s,my=cy+(b.cy-cy)*s;return[lerp(x,mx,.12),lerp(y,my,.12)]});ctx.moveTo(inset[0][0],inset[0][1]);for(let i=1;i<n;i++)ctx.lineTo(inset[i][0],inset[i][1]);ctx.closePath();ctx.stroke()}
 ctx.restore();
 for(const q of b.acs){const x=cx+(q[0]-cx)*s,y=cy+(q[1]-cy)*s;ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x+3,y+3,q[2],q[3]);ctx.fillStyle=shade(b.roof,.35);ctx.fillRect(x,y,q[2],q[3]);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.arc(x+q[2]/2,y+q[3]/2,Math.min(q[2],q[3])*.3,0,TAU);ctx.fill()}
 if(night&&b.hf<.11){ctx.fillStyle=`rgba(255,200,120,${dark*.45})`;const x=cx+(b.cx-cx)*s,y=cy+(b.cy-cy)*s;ctx.fillRect(x-6,y-4,12,8)}};
function orient(pts){if(area(pts)<0)pts.reverse();return pts}
/* shadows: queued from the engine's shadow loop, filled in one go after it */
window.polyShadows=function(){if(!F.shq.length)return;const zx=cam.x,zy=cam.y;ctx.beginPath();
 for(const[b,k]of F.shq){const X=x=>zx+(x-zx)*k,Y=y=>zy+(y-zy)*k,ox=sunX*b.hf,oy=sunY*b.hf,A=b.poly,n=A.length;
  const top=orient(A.map(([x,y])=>[X(x+ox),Y(y+oy)]));ctx.moveTo(top[0][0],top[0][1]);for(let i=1;i<n;i++)ctx.lineTo(top[i][0],top[i][1]);ctx.closePath();
  for(let i=0;i<n;i++){const a=A[i],c=A[(i+1)%n];const q=orient([[X(a[0]),Y(a[1])],[X(c[0]),Y(c[1])],[X(c[0]+ox),Y(c[1]+oy)],[X(a[0]+ox),Y(a[1]+oy)]]);if(Math.abs(area(q))<.5)continue;ctx.moveTo(q[0][0],q[0][1]);for(let t=1;t<4;t++)ctx.lineTo(q[t][0],q[t][1]);ctx.closePath()}}
 ctx.fill();F.shq.length=0};
/* soft dark rim around the base, same as the engine gives square buildings */
function grow(A,d){const n=A.length,o=[];for(let i=0;i<n;i++){const p=A[(i+n-1)%n],a=A[i],c=A[(i+1)%n];let l1=hyp(a[0]-p[0],a[1]-p[1])||1,l2=hyp(c[0]-a[0],c[1]-a[1])||1;const n1=[(a[1]-p[1])/l1,-(a[0]-p[0])/l1],n2=[(c[1]-a[1])/l2,-(c[0]-a[0])/l2];let nx=n1[0]+n2[0],ny=n1[1]+n2[1];const l=hyp(nx,ny)||1;nx/=l;ny/=l;const dt=Math.max(.5,nx*n1[0]+ny*n1[1]);o.push([a[0]+nx*d/dt,a[1]+ny*d/dt])}return o}
window.polyAO=function(b,X,Y){if(!b.g9){b.g9=grow(b.poly,9);b.g4=grow(b.poly,4)}for(const G of[b.g9,b.g4]){ctx.moveTo(X(G[0][0]),Y(G[0][1]));for(let i=1;i<G.length;i++)ctx.lineTo(X(G[i][0]),Y(G[i][1]));ctx.closePath()}};
/* a paved apron under each fitted building */
window.polyAprons=function(vb){let any=false;for(const b of vb)if(b.k==='pb'){if(!any){any=true;ctx.fillStyle='#a6a8a6';ctx.strokeStyle='#a6a8a6';ctx.lineJoin='round';ctx.lineWidth=22;ctx.beginPath()}if(!b.g12)b.g12=grow(b.poly,4);const G=b.g12;ctx.moveTo(G[0][0],G[0][1]);for(let i=1;i<G.length;i++)ctx.lineTo(G[i][0],G[i][1]);ctx.closePath()}
 if(any){ctx.fill();ctx.stroke();ctx.lineJoin='miter'}};
/* ---------- no trees on the beach ----------
   Forest ran right down to the water, so gum trees grew on the sand. Trees within the beach band
   (170 units of the shoreline) are no longer planted, and the few made at load are lifted out. Towns keep theirs. */
const BB=170,BC=400,BG=new Map();
{const addSeg=(a,b)=>{const x0=Math.min(a[0],b[0])-BB,x1=Math.max(a[0],b[0])+BB,y0=Math.min(a[1],b[1])-BB,y1=Math.max(a[1],b[1])+BB;for(let j=Math.floor(y0/BC);j<=Math.floor(y1/BC);j++)for(let i=Math.floor(x0/BC);i<=Math.floor(x1/BC);i++){const k=j*65536+i;let l=BG.get(k);if(!l)BG.set(k,l=[]);l.push([a[0],a[1],b[0],b[1]])}};
 const ring=P=>{for(let i=0;i<P.length;i++)addSeg(P[i],P[(i+1)%P.length])};ring(COAST);if(typeof ISLANDS!=='undefined')for(const I of ISLANDS)ring(I.p)}
const onBeach=(x,y)=>{const l=BG.get(Math.floor(y/BC)*65536+Math.floor(x/BC));if(!l)return false;for(const q of l)if(segD2(x,y,q[0],q[1],q[2],q[3])<BB*BB)return true;return false};
const inTown=(x,y)=>CITIES.some(C=>x>C.x0-200&&x<C.x0+C.w+200&&y>C.y0-200&&y<C.y0+C.h+200);
F.beach=0;
{const _at=addT;addT=function(x,y,kind){if(kind!=='palm'&&onBeach(x,y)&&!inTown(x,y)){F.beach++;return{k:'t',x,y,kind:kind||'',r:0,cr:0,gone:1}}return _at.apply(this,arguments)}}
{const rm=(o,G,C,W)=>{const a=Math.max(0,Math.floor((o.x-o.cr)/C)),b=Math.floor((o.x+o.cr)/C),c=Math.max(0,Math.floor((o.y-o.cr)/C)),d=Math.floor((o.y+o.cr)/C);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){const l=G.get(j*W+i);if(l){const q=l.indexOf(o);if(q>=0)l.splice(q,1)}}};
 for(let i=trees.length-1;i>=0;i--){const t=trees[i];if(t.kind!=='palm'&&!t.mount&&onBeach(t.x,t.y)&&!inTown(t.x,t.y)){rm(t,GRID,CELL,GWC);rm(t,RGRID,RC,RWC);trees.splice(i,1);F.beach++}}}
F.fn={fitLot,polyHit,trace,onBeach};
console.log('fit14: ready');
})();
