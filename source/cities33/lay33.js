/* ================= THE LAY OF THE CITIES (v2.4) =================
   Every city keeps a straight street grid of its own to drive, park and hide on. What you see is that grid turned to
   follow its coast, and bent a little: the camera turns with the streets round you, and both maps are drawn the way
   the land really lies. toMap() takes a place on the grid to its place on the map, toFlat() goes back.
   Each turn is a round patch of ground swung about its middle. K says how far, by distance from the middle: [r, degrees] ...
   and nothing has moved at the last r. Where the angle stays level (a city, a small town nearby) nothing is pulled out of
   shape. Swinging never folds or tears the ground, so every place has exactly one spot on the map. */
const TURNS33=[];
function addTurn(x,y,K){K=K.map(q=>[q[0],q[1]*Math.PI/180]);const r1=K[K.length-1][0];TURNS33.push({x,y,K,r0:K[0][0],r1,q:r1*r1,a:K[0][1]})}
const ang33=(t,r)=>{if(r<=t.r0)return t.a;const K=t.K;let i=0;while(r>K[i+1][0])i++;const a=K[i],b=K[i+1],f=(r-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*f*f*(3-2*f)};
function toMap(x,y){for(const t of TURNS33){const dx=x-t.x,dy=y-t.y,q=dx*dx+dy*dy;if(q>=t.q)continue;const a=ang33(t,Math.sqrt(q)),c=Math.cos(a),s=Math.sin(a);x=t.x+dx*c-dy*s;y=t.y+dx*s+dy*c}return[x,y]}
function toFlat(x,y){for(let i=TURNS33.length-1;i>=0;i--){const t=TURNS33[i],dx=x-t.x,dy=y-t.y,q=dx*dx+dy*dy;if(q>=t.q)continue;const a=ang33(t,Math.sqrt(q)),c=Math.cos(a),s=Math.sin(a);x=t.x+dx*c+dy*s;y=t.y-dx*s+dy*c}return[x,y]}
/* the camera's turn: a is the angle of the streets here, on: the world is being drawn, sc: things pinned to the world are being drawn over it */
const TURN33={on:false,sc:false,off:false,a:0,c:1,s:0,e:0,f:0,hw:0,hh:0,mx:0,my:0,k:1,t:0,
 at(x,y){let n=0;for(const t of TURNS33)if(hyp(x-t.x,y-t.y)<t.r1+2500){n=1;break}if(!n)return 0;const h=8,a=toMap(x-h,y),b=toMap(x+h,y),c=toMap(x,y-h),d=toMap(x,y+h);return Math.atan2(b[1]-a[1]-d[0]+c[0],b[0]-a[0]+d[1]-c[1])},
 /* indoors the picture stands straight */
 inn(){return inside()||!!(window.PLACES32&&PLACES32.near33&&PLACES32.near33())},
 view(z){const now=performance.now(),dt=Math.min(.1,(now-this.t)/1000);this.t=now;const w=this.off||typeof inside!=='function'||this.inn()?0:1;this.k+=clamp(w-this.k,-dt*2.2,dt*2.2);const e=this.k*this.k*(3-2*this.k);let a=e?this.at(cam.x,cam.y)*e:0;if(Math.abs(a)<2e-4)a=0;
  const c=this.c=Math.cos(a),s=this.s=Math.sin(a),C=Math.abs(c),S=Math.abs(s),X=DPR*W/2,Y=DPR*H/2;this.a=a;this.hw=W/2/z;this.hh=H/2/z;this.e=X-c*X+s*Y;this.f=Y-s*X-c*Y;const w2=W/2*C+H/2*S,h2=W/2*S+H/2*C;this.mx=a?Math.ceil(w2-W/2)+2:0;this.my=a?Math.ceil(h2-H/2)+2:0;
  vx0=cam.x-w2/z;vx1=cam.x+w2/z;vy0=cam.y-h2/z;vy1=cam.y+h2/z},
 /* where a place in the world is on the screen, and the direction in the world of a direction on the screen */
 S(x,y){const u=(x-cam.x)*cam.z,v=(y-cam.y)*cam.z;return[W/2+u*this.c-v*this.s,H/2+u*this.s+v*this.c]},
 V(x,y){return[x*this.c+y*this.s,y*this.c-x*this.s]},
 /* the angle in the world from a place to the mouse */
 aim(x,y){const q=this.V((mx-W/2)/cam.z,(my-H/2)/cam.z);return Math.atan2(q[1]+cam.y-y,q[0]+cam.x-x)},
 /* a point on the glass, before and after the turn */
 R(x,y){const u=x-W/2,v=y-H/2;return[W/2+u*this.c-v*this.s,H/2+u*this.s+v*this.c]},
 joy(){if(joy.on&&joy.sx!==undefined){const q=this.V(joy.sx,joy.sy);joy.x=q[0];joy.y=q[1]}},
 /* what is drawn next stands upright round this point (use between save and restore) */
 up(x,y){if(this.a&&(this.on||this.sc)){ctx.translate(x,y);ctx.rotate(-this.a);ctx.translate(-x,-y)}},
 miss(x,y,s){return this.a!==0&&!vis(x+s/2,y+s/2,s*.708)},
 /* things pinned to the world but drawn on the glass: the glass is turned with the world, and full-screen washes reach its corners */
 screen(f){if(!this.a){f();return}ctx.save();this.sc=true;ctx.setTransform(DPR,0,0,DPR,0,0);try{f()}finally{this.sc=false;ctx.restore();ctx.setTransform(DPR,0,0,DPR,0,0)}},
 glass(f){const q=this.sc;if(!q){f();return}ctx.save();this.sc=false;ctx.setTransform(DPR,0,0,DPR,0,0);try{f()}finally{this.sc=true;ctx.restore()}},
 hook(){const raw=ctx.setTransform.bind(ctx),fr=ctx.fillRect.bind(ctx),rc=ctx.rect.bind(ctx),T=this;
  ctx.setTransform=function(a,b,c,d,e,f){if(!T.on&&!T.sc||typeof a!=='number')return arguments.length<6?raw(a):raw(a,b,c,d,e,f);if(b===0&&c===0&&e===0&&f===0&&a===d&&(a===1&&!(T.sc&&DPR===1)||a===DPR&&!T.sc))return raw(a,b,c,d,e,f);const C=T.c,S=T.s;raw(C*a-S*b,S*a+C*b,C*c-S*d,S*c+C*d,C*e-S*f+T.e,S*e+C*f+T.f)};
  ctx.fillRect=function(x,y,w,h){if(T.sc&&x===0&&y===0&&w===W&&h===H)fr(-T.mx,-T.my,W+2*T.mx,H+2*T.my);else fr(x,y,w,h)};
  ctx.rect=function(x,y,w,h){if(T.sc&&x===0&&y===0&&w===W&&h===H)rc(-T.mx,-T.my,W+2*T.mx,H+2*T.my);else rc(x,y,w,h)}}};
window.TURN33=TURN33;
/* a floating word stays level whatever the camera does; words painted on a turned thing turn with it */
const level33=(x,y,f)=>{const T=TURN33;if(!T.a||!T.on&&!T.sc){f();return}const m=ctx.getTransform(),d=Math.atan2(m.b,m.a)-T.a;if(Math.abs(d)>.01){f();return}ctx.save();T.up(x,y);f();ctx.restore()};
/* ---------- only the cities are turned ----------
   Mountains, hills, dunes, signs and labels keep their own shape on the maps: they are painted on the flat picture bent the
   other way, so that they come out straight when it is swung round. */
const moved33=(x,y)=>{for(const t of TURNS33){const dx=x-t.x,dy=y-t.y;if(dx*dx+dy*dy<t.q)return true}return false};
/* how a small step on the grid lies on the map: the steps right and down */
const jac33=(x,y,h=24)=>{const a=toMap(x+h,y),b=toMap(x-h,y),c=toMap(x,y+h),d=toMap(x,y-h),k=.5/h;return[(a[0]-b[0])*k,(a[1]-b[1])*k,(c[0]-d[0])*k,(c[1]-d[1])*k]};
let PW33=null;
/* f paints something round (x,y): on the map it stands straight, or turned by a. bend: each corner of a wide shape is worked out by itself */
function real33(g,x,y,f,a=0,bend=false){if(!moved33(x,y)){f();return}
 const J=jac33(x,y),D=J[0]*J[3]-J[1]*J[2],[X,Y]=toMap(x,y);g.save();g.translate(x,y);g.transform(J[3]/D,-J[1]/D,-J[2]/D,J[0]/D,0,0);if(a)g.rotate(a);g.translate(-x,-y);
 if(bend)PW33=(u,v)=>{const q=toFlat(X+u-x,Y+v-y),p=q[0]-x,s=q[1]-y;return[x+J[0]*p+J[2]*s,y+J[1]*p+J[3]*s]};
 try{f()}finally{PW33=null;g.restore()}}
/* the turned ground that is not inside a bigger turn */
const zones33=()=>TURNS33.filter(t=>!TURNS33.some(u=>u!==t&&u.r1>t.r1&&hyp(u.x-t.x,u.y-t.y)+t.r1<u.r1));
/* the heights as they lie on the map: round mountains stay round */
let H33=null,EL33=null;
function heights33(){const H=HGT.slice();for(const t of zones33())for(let j=Math.max(0,Math.floor((t.y-t.r1)/HGS));j<=Math.min(HGH-1,(t.y+t.r1)/HGS);j++)for(let i=Math.max(0,Math.floor((t.x-t.r1)/HGS));i<=Math.min(HGW-1,(t.x+t.r1)/HGS);i++)if(hyp(i*HGS+32-t.x,j*HGS+32-t.y)<t.r1)H[j*HGW+i]=0;
 for(const p of PEAKS){const R=p.r*1.6;if(!TURNS33.some(t=>hyp(p.x-t.x,p.y-t.y)<t.r1+R))continue;const[X,Y]=toMap(p.x,p.y);let x0=p.x,y0=p.y,x1=x0,y1=y0;
  for(let k=0;k<24;k++){const q=toFlat(X+Math.cos(k/24*TAU)*R,Y+Math.sin(k/24*TAU)*R);x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])}
  const i0=Math.max(0,Math.floor(x0/HGS)-1),i1=Math.min(HGW-1,Math.floor(x1/HGS)+1),j0=Math.max(0,Math.floor(y0/HGS)-1),j1=Math.min(HGH-1,Math.floor(y1/HGS)+1);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const q=toMap(i*HGS+HGS/2,j*HGS+HGS/2),d=hyp(q[0]-X,q[1]-Y);if(d>=R)continue;const v=p.h*Math.pow(1-d/R,1.15),k=j*HGW+i;if(v>H[k])H[k]=v}}
 return H}
/* the light and shade of the hills for the map, with the sun in the north-west of the map */
function relief33(){if(!H33||!EL33)return GGHSH;const{D:D0,DR,ss}=EL33,c=document.createElement('canvas');c.width=ELW;c.height=ELH;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(GGHSH,0,0);
 for(const t of zones33()){const i0=Math.max(1,Math.floor((t.x-t.r1)/ELS)),i1=Math.min(ELW-2,Math.ceil((t.x+t.r1)/ELS)),j0=Math.max(1,Math.floor((t.y-t.r1)/ELS)),j1=Math.min(ELH-2,Math.ceil((t.y+t.r1)/ELS)),w=i1-i0+1,h=j1-j0+1,A=new Float32Array(w*h),T=new Float32Array(w*h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j0+j)*ELW+i0+i;if(D0[k]===0)continue;const x=(i0+i)*ELS,y=(j0+j)*ELS,q=(y/HGS|0)*HGW+(x/HGS|0),d=(H33[q]||0)-(HGT[q]||0);if(d)A[j*w+i]=d*480*ss(1,5,D0[k])*(.42+.58*ss(.4,4.5,DR[k]))}
  for(let n=0;n<3;n++){for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){const k=j*w+i;T[k]=D0[(j0+j)*ELW+i0+i]===0?0:(A[k]*4+A[k-1]+A[k+1]+A[k-w]+A[k+w])/8}A.set(T)}
  const im=g.getImageData(i0,j0,w,h),P8=im.data,E=(i,j)=>EL[(j0+j)*ELW+i0+i]+(i<0||j<0||i>=w||j>=h?0:A[j*w+i]);
  for(let b=0;b<h;b+=4)for(let a=0;a<w;a+=4){const J=jac33((i0+a+2)*ELS,(j0+b+2)*ELS),D=J[0]*J[3]-J[1]*J[2];
   for(let j=b;j<b+4&&j<h;j++)for(let i=a;i<a+4&&i<w;i++){const gx=(E(i+1,j)-E(i-1,j))/(2*ELS),gy=(E(i,j+1)-E(i,j-1))/(2*ELS),l=clamp(-((J[3]*gx-J[1]*gy)+(J[0]*gy-J[2]*gx))/D*.75,-.42,.3),o=(j*w+i)*4;
    if(l>0){P8[o]=255;P8[o+1]=244;P8[o+2]=214;P8[o+3]=l*255}else{P8[o]=14;P8[o+1]=18;P8[o+2]=40;P8[o+3]=-l*255}}}
  g.putImageData(im,i0,j0)}
 return c}
/* ---------- the maps, drawn the way the land lies ----------
   Only the bare ground is swung round dot by dot. Rivers, roads, rails, blocks, roofs, ports and runways are drawn again on
   top of it: a line keeps one width all the way, and a square stays square. */
const RMAP33={P:[],L:[],O:[],ok:false,it:null,
 /* the flat picture leaves the turned ground free of lines: they are drawn later */
 clip(g){for(const t of zones33()){const c=new Path2D();c.rect(-2e4,-2e4,WW+4e4,WH+4e4);c.arc(t.x,t.y,t.r1,0,TAU);g.clip(c,'evenodd')}},
 /* something that keeps its shape: f(g) paints it at its place on the grid, and it is carried to the map in one piece. r: how far it reaches */
 rigid(x,y,r,f){const q=toMap(x,y),o={x,y,X:q[0],Y:q[1],r,a:TURN33.at(x,y),f};if(!moved33(x,y)){const g=mapCv.getContext('2d');g.save();g.setTransform(MAPS,0,0,MAPS,0,0);f(g);g.restore();return}this.O.push(o);for(const p of this.P)if(p.cv)this.one(p,o)},
 one(p,o){if((o.X+o.r)*MAPS<p.x||(o.X-o.r)*MAPS>p.x+p.w||(o.Y+o.r)*MAPS<p.y||(o.Y-o.r)*MAPS>p.y+p.h)return;const g=p.cv.getContext('2d');g.save();g.setTransform(MAPS,0,0,MAPS,-p.x,-p.y);if(!o.m){g.translate(o.X,o.Y);g.rotate(o.a);g.translate(-o.x,-o.y)}try{o.f(g)}catch(e){console.warn('map33',e)}g.restore()},
 /* a straight line on the map between two places, however far apart: f(g,a,b) */
 line(a,b,f){const A=toMap(a[0],a[1]),B=toMap(b[0],b[1]),o={x:0,y:0,X:(A[0]+B[0])/2,Y:(A[1]+B[1])/2,r:hyp(A[0]-B[0],A[1]-B[1])/2+200,a:0,m:1,f:g=>f(g,A,B)};this.O.push(o);const g=mapCv.getContext('2d');g.save();g.setTransform(MAPS,0,0,MAPS,0,0);this.clip(g);f(g,A,B);g.restore();for(const p of this.P)if(p.cv)this.one(p,o)},
 /* rivers, lanes, rails, highways and streets of one picture */
 lines(p){const g=p.cv.getContext('2d'),m=500,x0=p.x/MAPS-m,y0=p.y/MAPS-m,x1=(p.x+p.w)/MAPS+m,y1=(p.y+p.h)/MAPS+m;g.save();g.setTransform(MAPS,0,0,MAPS,-p.x,-p.y);g.lineCap=g.lineJoin='round';
  const way=(pts,k=220)=>{const o=[];let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<pts.length;i++){const q=pts[i],l=pts[i-1],n=l?Math.max(1,Math.ceil(hyp(q[0]-l[0],q[1]-l[1])/k)):1;for(let j=1;j<=n;j++){const e=l?toMap(lerp(l[0],q[0],j/n),lerp(l[1],q[1],j/n)):toMap(q[0],q[1]);o.push(e);a=Math.min(a,e[0]);b=Math.min(b,e[1]);c=Math.max(c,e[0]);d=Math.max(d,e[1])}}
    if(c<x0||a>x1||d<y0||b>y1)return null;const P=new Path2D();o.forEach((q,i)=>i?P.lineTo(q[0],q[1]):P.moveTo(q[0],q[1]));return P},
   at=id=>[NODES[id].x,NODES[id].y],ink=(P,w,c)=>{g.lineWidth=w;g.strokeStyle=c;g.stroke(P)},sq=(L,w,h,c)=>{const x=L.x+w/2,y=L.y+h/2,q=toMap(x,y);if(q[0]<x0||q[0]>x1||q[1]<y0||q[1]>y1)return;g.save();g.translate(q[0],q[1]);g.rotate(TURN33.at(x,y));g.fillStyle=c;g.fillRect(10-w/2,10-h/2,w-20,h-20);g.restore()};
  const rv=[];for(let i=0;i<RIVERS.length;i++){const r=RIVERS[i];if(r.bed||!r.p.some(q=>moved33(q[0],q[1])))continue;const P=way(run33(r.p));if(P)rv.push([r.w,P])}
  if(rv.length){g.save();g.clip(land33());for(const[w,P]of rv)ink(P,w+40,'#8e9a64');for(const[w,P]of rv)ink(P,w,'#2a8db6');for(const[w,P]of rv)ink(P,w*.45,'#22799f');g.restore()}
  for(const e of EDGES)if(e.rural){const P=way([at(e.a),at(e.b)],1e9);if(P)ink(P,110,'#8c7f6a')}
  for(const R of window.RAILS31||RAILS){const P=way(R.p);if(P){g.setLineDash([180,140]);ink(P,70,'#5b4636');g.setLineDash([])}}
  const hw=[];for(const H of HWYS)if(H.nodes&&H.nodes.length>1){const P=way(H.nodes.map(at));if(P)hw.push([H,P])}
  for(const[H,P]of hw){ink(P,170,'#3c3a36');ink(P,110,/^SH\d/.test(H.n)?'#f1dc8f':'#e6e0cf')}
  g.lineCap='square';for(const e of EDGES)if(!e.hw&&!e.sub&&!e.rural&&NODES[e.a].C){const P=way([at(e.a),at(e.b)],150);if(P)ink(P,ROAD+14,'#cbc4b6')}g.lineCap='round';
  for(const C of CITIES){for(const L of C.lots)sq(L,LOT,LOT,L.park?'#6aa557':L.turf?'#5fae95':L.sp?'#e7e0d2':C.ps?'#b7b1c4':'#a9a294');for(const L of C.verge)sq(L,LOT,LOT,'#6aa557')}
  for(const S of SUPERS)sq(S,S.w,S.h,S.kind==='park'?'#6aa557':S.kind==='houses'?'#9fb08a':'#a9a294');
  for(const S of SUBS){const P=way(S.pts,120);if(P)ink(P,ROAD*1.3,'#cbc4b6')}
  g.restore()},
 /* a sign or a name on the map: f(g,x,y) paints it at a dot of the map */
 put(x,y,f){if(!this.P.length)this.plan();const q=toMap(x,y),X=q[0]*MAPS,Y=q[1]*MAPS;if(!this.P.some(p=>X>p.x-90&&Y>p.y-30&&X<p.x+p.w+90&&Y<p.y+p.h+30)&&Math.abs(X-x*MAPS)+Math.abs(Y-y*MAPS)<.4){const g=mapCv.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);f(g,X,Y);g.restore();return}const l=[X,Y,f];this.L.push(l);for(const p of this.P)if(p.cv)this.lab(p,l)},
 lab(p,l){if(l[0]<p.x-90||l[1]<p.y-30||l[0]>p.x+p.w+90||l[1]>p.y+p.h+30)return;const g=p.cv.getContext('2d');g.save();g.setTransform(1,0,0,1,-p.x,-p.y);l[2](g,l[0],l[1]);g.restore()},
 plan(){this.P=[];for(const t of zones33()){const x=Math.max(0,Math.floor((t.x-t.r1)*MAPS)),y=Math.max(0,Math.floor((t.y-t.r1)*MAPS)),x1=Math.min(mapCv.width,Math.ceil((t.x+t.r1)*MAPS)),y1=Math.min(mapCv.height,Math.ceil((t.y+t.r1)*MAPS));if(x1>x&&y1>y)this.P.push({x,y,w:x1-x,h:y1-y,cv:null,q:[]})}},
 /* one picture: every dot of the map looks up the ground it stands for */
 *paint(p){let u0=1e9,v0=1e9,u1=-1e9,v1=-1e9;for(let j=0;j<=24;j++)for(let i=0;i<=24;i++){const q=toFlat((p.x+p.w*i/24)/MAPS,(p.y+p.h*j/24)/MAPS);u0=Math.min(u0,q[0]);v0=Math.min(v0,q[1]);u1=Math.max(u1,q[0]);v1=Math.max(v1,q[1])}
  const M=14,sx=Math.max(0,Math.floor(u0*MAPS)-M),sy=Math.max(0,Math.floor(v0*MAPS)-M),sw=Math.min(mapCv.width,Math.ceil(u1*MAPS)+M)-sx,sh=Math.min(mapCv.height,Math.ceil(v1*MAPS)+M)-sy,t=document.createElement('canvas');t.width=sw;t.height=sh;const tg=t.getContext('2d',{willReadFrequently:true});tg.drawImage(mapCv,sx,sy,sw,sh,0,0,sw,sh);const A=tg.getImageData(0,0,sw,sh).data;t.width=1;yield;
  const w=p.w,h=p.h,o=new ImageData(w,h),B=o.data,G=8,row=y=>{const l=[];for(let i=0;i<=Math.ceil(w/G);i++){const q=toFlat((p.x+i*G+.5)/MAPS,(p.y+y+.5)/MAPS);l.push(q[0]*MAPS-sx-.5,q[1]*MAPS-sy-.5)}return l};
  let r0=row(0);for(let y0=0;y0<h;y0+=G){const r1=row(y0+G);for(let j=0;j<G&&y0+j<h;j++){const v=j/G;let k=(y0+j)*w*4;for(let i=0;i*G<w;i++){const a=i*2,x0=r0[a]+(r1[a]-r0[a])*v,z0=r0[a+1]+(r1[a+1]-r0[a+1])*v,x1=r0[a+2]+(r1[a+2]-r0[a+2])*v,z1=r0[a+3]+(r1[a+3]-r0[a+3])*v,dx=(x1-x0)/G,dz=(z1-z0)/G;
     for(let n=0;n<G&&i*G+n<w;n++,k+=4){const fx=Math.min(sw-1.01,Math.max(0,x0+dx*n)),fy=Math.min(sh-1.01,Math.max(0,z0+dz*n)),ix=fx|0,iy=fy|0,ux=fx-ix,uy=fy-iy,q=(iy*sw+ix)*4,q2=q+sw*4,a0=(1-ux)*(1-uy),a1=ux*(1-uy),a2=(1-ux)*uy,a3=ux*uy;
      B[k]=A[q]*a0+A[q+4]*a1+A[q2]*a2+A[q2+4]*a3;B[k+1]=A[q+1]*a0+A[q+5]*a1+A[q2+1]*a2+A[q2+5]*a3;B[k+2]=A[q+2]*a0+A[q+6]*a1+A[q2+2]*a2+A[q2+6]*a3;B[k+3]=255}}}r0=r1;if(y0%64===0)yield}
  const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d',{willReadFrequently:true}).putImageData(o,0,0);p.cv=c;yield;this.lines(p);yield;for(const o of this.O)this.one(p,o);for(const q of p.q)this.poly(p,q[0],q[1]);p.q.length=0;for(const l of this.L)this.lab(p,l);yield},
 *job(){if(!this.P.length)this.plan();for(const p of this.P)if(!p.cv)yield*this.paint(p);this.ok=true;this.back();if(typeof MINI!=='undefined')MINI.x=-1e9},
 /* the flat picture also stands in for ground that is not painted yet: give it its rivers back */
 back(){const g=mapCv.getContext('2d');g.save();g.setTransform(MAPS,0,0,MAPS,0,0);g.lineCap=g.lineJoin='round';g.clip(LAND_P);RIVERS.forEach((r,i)=>{if(r.bed||!r.p.some(q=>moved33(q[0],q[1])))return;g.lineWidth=r.w;g.strokeStyle='#2a8db6';g.stroke(RIVER_P[i]);g.lineWidth=r.w*.45;g.strokeStyle='#22799f';g.stroke(RIVER_P[i])});g.restore()},
 /* asked for before it is ready: finish it now */
 now(){if(this.ok)return;for(const _ of this.job());},
 draw(g,x,y,w,h,X,Y,W1,H1){g.drawImage(mapCv,x,y,w,h,X,Y,W1,H1);this.now();const kx=W1/w,ky=H1/h;for(const p of this.P){const a=Math.max(x,p.x),b=Math.max(y,p.y),c=Math.min(x+w,p.x+p.w),d=Math.min(y+h,p.y+p.h);if(c<=a||d<=b)continue;g.drawImage(p.cv,a-p.x,b-p.y,c-a,d-b,X+(a-x)*kx,Y+(b-y)*ky,(c-a)*kx,(d-b)*ky)}},
 /* roofs that appear on the map later */
 poly(p,pts,col){const g=p.cv.getContext('2d');g.setTransform(MAPS,0,0,MAPS,-p.x,-p.y);g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=g.strokeStyle='rgba(40,34,30,.55)';g.lineWidth=14;g.stroke();g.fill();g.fillStyle=col;g.fill()},
 roof(b,col){if(!this.P.length)this.plan();const cx=b.k?b.x+b.w/2:b.x,cy=b.k?b.y+b.h/2:b.y;if(!moved33(cx,cy))return false;const pts=b.k==='pb'&&b.poly?b.poly:b.k?[[b.x,b.y],[b.x+b.w,b.y],[b.x+b.w,b.y+b.h],[b.x,b.y+b.h]]:Array.from({length:12},(_,i)=>[b.x+Math.cos(i/12*TAU)*b.r,b.y+Math.sin(i/12*TAU)*b.r]),o=toMap(cx,cy),a=TURN33.at(cx,cy),ca=Math.cos(a),sa=Math.sin(a),q=pts.map(v=>[o[0]+(v[0]-cx)*ca-(v[1]-cy)*sa,o[1]+(v[0]-cx)*sa+(v[1]-cy)*ca]),mx=q[0][0]*MAPS,my=q[0][1]*MAPS;for(const p of this.P)if(mx>p.x-9&&my>p.y-9&&mx<p.x+p.w+9&&my<p.y+p.h+9){if(p.cv)this.poly(p,q,col);else p.q.push([q,col])}return true}};
window.RMAP33=RMAP33;
/* the bends of a river, a point every 90 pixels (the same curve the game paints) */
const run33=pts=>{const o=[],n=pts.length,mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],seg=(a,c,b)=>{const m=Math.max(2,Math.ceil((hyp(c[0]-a[0],c[1]-a[1])+hyp(b[0]-c[0],b[1]-c[1]))/90));for(let k=0;k<m;k++){const t=k/m,u=1-t;o.push([u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]])}};if(n<3)return pts;let s=pts[0];for(let i=1;i<n-1;i++){const e=mid(pts[i],pts[i+1]);seg(s,pts[i],e);s=e}seg(s,mid(s,pts[n-1]),pts[n-1]);o.push(pts[n-1]);return o};
/* a square of ground on the map */
function quad33(g,mp,x,y,w,h){const a=mp(x,y),b=mp(x+w,y),c=mp(x+w,y+h),d=mp(x,y+h);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.closePath();g.fill()}
/* the box a square of ground fills on a map */
function box33(mp,x,y,w,h){const q=[mp(x,y),mp(x+w,y),mp(x+w,y+h),mp(x,y+h)],X=q.map(p=>p[0]),Y=q.map(p=>p[1]);return[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]}
/* the fog of places not seen yet: which square of ground each square of the map shows */
let FIX33=null;
function fogIx33(){if(!FIX33){FIX33=new Int32Array(FGX*FGY);for(let j=0;j<FGY;j++)for(let i=0;i<FGX;i++){const q=toFlat((i+.5)*FGS,(j+.5)*FGS);FIX33[j*FGX+i]=clamp(Math.floor(q[1]/FGS),0,FGY-1)*FGX+clamp(Math.floor(q[0]/FGS),0,FGX-1)}}return FIX33}
function fogBox33(D){if(!D)return D;let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let u=0;u<=4;u++)for(let v=0;v<=4;v++){const q=toMap(lerp(D.i0,D.i1+1,u/4)*FGS,lerp(D.j0,D.j1+1,v/4)*FGS);a=Math.min(a,q[0]);b=Math.min(b,q[1]);c=Math.max(c,q[0]);d=Math.max(d,q[1])}D.i0=Math.max(0,Math.floor(a/FGS)-1);D.j0=Math.max(0,Math.floor(b/FGS)-1);D.i1=Math.min(FGX-1,Math.floor(c/FGS)+1);D.j1=Math.min(FGY-1,Math.floor(d/FGS)+1);return D}
/* the land as it lies on the map */
function land33(){const p=new Path2D(),f=l=>smoothPath(l.map(q=>toMap(q[0],q[1])),true);p.addPath(f(COAST));for(const i of ISLANDS)p.addPath(f(i.p));return p}
