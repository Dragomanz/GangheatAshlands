/* ================= Map detail pass (detail11): coasts, rivers, roads, town edges, homesteads, the volcano =================
   Painted into the terrain tiles only (nothing per frame, nothing you can bump into), after biome10.js. */
const D11_ROOFS=['#9aa1a6','#a5453a','#4f6b52','#d4c9b0','#8a8f94','#7c3b30'];
/* points along one of the engine's smooth paths (the same curve smoothPath draws), with the direction at each */
function d11Smooth(pts,step){const out=[],n=pts.length;if(n<2)return out;const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const seg=(a,c,b)=>{const L=hyp(c[0]-a[0],c[1]-a[1])+hyp(b[0]-c[0],b[1]-c[1]),m=Math.max(2,Math.ceil(L/step));for(let k=0;k<m;k++){const t=k/m,u=1-t,x=u*u*a[0]+2*u*t*c[0]+t*t*b[0],y=u*u*a[1]+2*u*t*c[1]+t*t*b[1],dx=2*u*(c[0]-a[0])+2*t*(b[0]-c[0]),dy=2*u*(c[1]-a[1])+2*t*(b[1]-c[1]),l=hyp(dx,dy)||1;out.push([x,y,dx/l,dy/l])}};
 let s=pts[0];for(let i=1;i<n-1;i++){const e=mid(pts[i],pts[i+1]);seg(s,pts[i],e);s=e}seg(s,mid(s,pts[n-1]),pts[n-1]);return out}
const d11Free=(x,y,bad)=>{const t=tAt(x,y);return(t&1)&&!(t&bad)};
const D11_BAD=2|8|64|128|256|512|8192|16384;
/* the roads out in the country: worn dusty shoulders either side of the seal */
const D11_RE=[];
for(const e of EDGES){if(!(e.hw||e.rural))continue;const A=NODES[e.a],B=NODES[e.b];if(!A||!B||A.C||B.C)continue;const w=edgeW(e);D11_RE.push({ax:A.x,ay:A.y,bx:B.x,by:B.y,w,x0:Math.min(A.x,B.x)-w-80,y0:Math.min(A.y,B.y)-w-80,x1:Math.max(A.x,B.x)+w+80,y1:Math.max(A.y,B.y)+w+80})}
/* homesteads and roadhouses along the country roads, and sheds, houses and junk on the edges of towns */
const D11_HS=[];
(function(){const ok=(x,y,r)=>{for(let k=0;k<9;k++){const a=k/8*TAU,q=k?r:0;if(!d11Free(x+Math.cos(a)*q,y+Math.sin(a)*q,D11_BAD))return false}return true};
 let id=0;for(const Hw of HWYS){if(!Hw.nodes||Hw.nodes.length<2)continue;const pts=Hw.nodes.map(k=>NODES[k]).filter(Boolean);let acc=0,next=900+h2(id,9,501)*1500;
  for(let i=1;i<pts.length;i++){const A=pts[i-1],B=pts[i],L=hyp(B.x-A.x,B.y-A.y);if(L<1)continue;const ux=(B.x-A.x)/L,uy=(B.y-A.y)/L;
   while(acc+L>=next){const s=next-acc;next+=2200;id++;if(A.C||B.C)continue;const ch=h2(id,1,501),x0=A.x+ux*s,y0=A.y+uy*s,a=bioA(x0,y0);if(ch>.45-.22*bioSS(.7,.95,a))continue;
    const rw=Hw.hw===false?RUR:(typeof HWW!=='undefined'?HWW:RUR),sd=h2(id,2,501)<.5?-1:1,off=rw/2+230+h2(id,3,501)*150,x=x0-uy*off*sd,y=y0+ux*off*sd;
    if(!ok(x,y,190)||D11_HS.some(h=>hyp(h.x-x,h.y-y)<1400))continue;D11_HS.push({k:'home',x,y,ang:Math.atan2(uy,ux),rx:x0-uy*(rw/2)*sd,ry:y0+ux*(rw/2)*sd,s:id,a})}
   acc+=L}}
 for(const C of CITIES){if(C.inset||!C.w)continue;const cx=C.x0+C.w/2,cy=C.y0+C.h/2,per=2*(C.w+C.h);
  for(let s=0;s<per;s+=260){id++;if(h2(id,4,502)>.45)continue;let x,y,nx,ny;const q=s%per;
   if(q<C.w){x=C.x0+q;y=C.y0;nx=0;ny=-1}else if(q<C.w+C.h){x=C.x0+C.w;y=C.y0+q-C.w;nx=1;ny=0}else if(q<2*C.w+C.h){x=C.x0+C.w-(q-C.w-C.h);y=C.y0+C.h;nx=0;ny=1}else{x=C.x0;y=C.y0+C.h-(q-2*C.w-C.h);nx=-1;ny=0}
   const o=170+h2(id,5,502)*420;x+=nx*o;y+=ny*o;if(!ok(x,y,85)||D11_HS.some(h=>hyp(h.x-x,h.y-y)<150))continue;
   const r=h2(id,6,502);D11_HS.push({k:r<.35?'house':r<.6?'shed':r<.8?'tanks':'wreck',x,y,ang:Math.atan2(ny,nx)+Math.PI/2+(h2(id,7,502)-.5)*.3,s:id,a:bioA(x,y)})}}})();
function d11Roof(g,x,y,w,h,ang,col,pitch){g.save();g.translate(x,y);g.rotate(ang);g.fillStyle='rgba(20,12,8,.32)';g.fillRect(-w/2+9,-h/2+11,w,h);
 g.fillStyle=col;g.fillRect(-w/2,-h/2,w,h);if(pitch){g.fillStyle='rgba(255,255,255,.16)';g.fillRect(-w/2,-h/2,w,h/2);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(-w/2,0,w,h/2);g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=2;g.beginPath();g.moveTo(-w/2,0);g.lineTo(w/2,0);g.stroke()}
 g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=1.5;g.beginPath();for(let k=-w/2+6;k<w/2;k+=7){g.moveTo(k,-h/2);g.lineTo(k,h/2)}g.stroke();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.strokeRect(-w/2,-h/2,w,h);g.restore()}
function d11Tank(g,x,y,r){g.fillStyle='rgba(20,12,8,.3)';g.beginPath();g.arc(x+6,y+7,r,0,TAU);g.fill();g.fillStyle='#b9bfc3';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.strokeStyle='rgba(60,65,70,.6)';g.lineWidth=2;g.beginPath();g.arc(x,y,r*.66,0,TAU);g.stroke();g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(x-r*.3,y-r*.3,r*.35,0,TAU);g.fill()}
function d11Mill(g,x,y,s){g.strokeStyle='rgba(20,12,8,.35)';g.lineWidth=3;g.beginPath();g.moveTo(x+4,y+4);g.lineTo(x+30,y+24);g.stroke();g.strokeStyle='#6f6a62';g.lineWidth=2.5;g.beginPath();for(let k=0;k<12;k++){const a=k/12*TAU+s;g.moveTo(x,y);g.lineTo(x+Math.cos(a)*13,y+Math.sin(a)*13)}g.stroke();g.fillStyle='#d9d4c8';g.beginPath();g.arc(x,y,3.5,0,TAU);g.fill()}
function d11Wreck(g,x,y,ang,s){g.save();g.translate(x,y);g.rotate(ang);g.fillStyle='rgba(20,12,8,.3)';g.fillRect(-18,-9,40,22);g.fillStyle=['#7a4a2a','#8a3a2a','#5d6a72','#9a7a3a'][s%4];g.fillRect(-21,-11,42,22);g.fillStyle='rgba(30,25,20,.6)';g.fillRect(-8,-9,14,18);g.fillStyle='rgba(120,60,30,.5)';g.fillRect(8,-11,9,6);g.restore()}
function d11Tree(g,x,y,r,col,s){ggStampTree(g,ggTreeSprite('',col,20,s&3,1),x,y,r,0)}
function d11Place(g,H){const s=H.s,dry=H.a>.6,yard=dry?'rgba(176,112,70,.55)':H.a>.4?'rgba(190,165,110,.5)':'rgba(150,140,95,.4)';
 if(H.k==='home'){/* driveway, yard, fence, house, shed, tanks, windmill, a few shade trees */
  g.lineCap='round';g.lineWidth=26;g.strokeStyle=dry?'rgba(150,85,50,.7)':'rgba(160,140,100,.7)';g.beginPath();g.moveTo(H.rx,H.ry);g.lineTo(H.x,H.y);g.stroke();g.lineWidth=3;g.strokeStyle='rgba(80,50,30,.35)';g.setLineDash([6,5]);g.beginPath();g.moveTo(H.rx,H.ry);g.lineTo(H.x,H.y);g.stroke();g.setLineDash([]);
  g.save();g.translate(H.x,H.y);g.rotate(H.ang);g.fillStyle=yard;g.fillRect(-150,-115,300,230);g.strokeStyle='rgba(70,55,40,.55)';g.lineWidth=2.5;g.setLineDash([3,9]);g.strokeRect(-165,-130,330,260);g.setLineDash([]);g.restore();
  const P=(dx,dy)=>[H.x+Math.cos(H.ang)*dx-Math.sin(H.ang)*dy,H.y+Math.sin(H.ang)*dx+Math.cos(H.ang)*dy];
  let q=P(-40,-30);d11Roof(g,q[0],q[1],86,56,H.ang,D11_ROOFS[s%D11_ROOFS.length],true);
  q=P(70,30);d11Roof(g,q[0],q[1],110,70,H.ang,'#8d9396',false);
  q=P(-105,45);d11Tank(g,q[0],q[1],15);q=P(-75,62);d11Tank(g,q[0],q[1],11);
  q=P(120,-80);d11Mill(g,q[0],q[1],s);
  for(let k=0;k<4;k++){const t=P(-150+h2(s,k,503)*300,-115+h2(s,k+9,503)*230);if(h2(s,k,504)<.6)d11Tree(g,t[0],t[1],10+h2(s,k,505)*6,dry?'#7f8656':'#4d7a3c',s+k)}
  if(h2(s,1,506)<.5){q=P(10,-75);d11Wreck(g,q[0],q[1],H.ang+.4,s)}return}
 if(H.k==='house'){g.fillStyle=yard;g.save();g.translate(H.x,H.y);g.rotate(H.ang);g.fillRect(-70,-55,140,110);g.restore();d11Roof(g,H.x,H.y,70,48,H.ang,D11_ROOFS[s%D11_ROOFS.length],true);if(h2(s,2,507)<.6)d11Tank(g,H.x+50,H.y+30,10);if(h2(s,3,507)<.7)d11Tree(g,H.x-55,H.y+40,11,H.a>.6?'#7f8656':'#4d7a3c',s);return}
 if(H.k==='shed'){d11Roof(g,H.x,H.y,120,80,H.ang,h2(s,2,508)<.5?'#8d9396':'#a6553f',false);if(h2(s,3,508)<.5)d11Wreck(g,H.x+80,H.y+40,H.ang,s);return}
 if(H.k==='tanks'){for(let k=0;k<3;k++)d11Tank(g,H.x+k*30-30,H.y+(k&1)*14,12+h2(s,k,509)*5);return}
 if(H.k==='wreck'){g.fillStyle=yard;g.beginPath();g.ellipse(H.x,H.y,70,50,H.ang,0,TAU);g.fill();for(let k=0;k<3;k++)d11Wreck(g,H.x+(h2(s,k,510)-.5)*90,H.y+(h2(s,k,511)-.5)*60,h2(s,k,512)*3,s+k)}}
function* d11LandG(g,x0,y0,w,h){
 /* shoulders and tyre tracks along country roads: one path per colour so the joins never double up */
 /* v1.4: each road gets shoulders for its own width (the widest road in a tile used to set them for all, which drew
    broad orange frames round every block of the farm roads), and they are narrower and softer */
 const bins=new Map();
 for(const R of D11_RE){if(R.x1<x0||R.x0>x0+w||R.y1<y0||R.y0>y0+h)continue;const L=hyp(R.bx-R.ax,R.by-R.ay),n=Math.max(1,Math.ceil(L/70)),a=bioA((R.ax+R.bx)/2,(R.ay+R.by)/2),b=a>.6?0:a>.38?1:2,wk=Math.round(R.w/10)*10,key=b*1000+wk;let e=bins.get(key);if(!e)bins.set(key,e={b,w:wk,p:new Path2D()});const p=e.p;
  for(let k=0;k<n;k++){const xa=R.ax+(R.bx-R.ax)*k/n,ya=R.ay+(R.by-R.ay)*k/n,xb=R.ax+(R.bx-R.ax)*(k+1)/n,yb=R.ay+(R.by-R.ay)*(k+1)/n;if(!d11Free((xa+xb)/2,(ya+yb)/2,8|256|512|16384))continue;p.moveTo(xa,ya);p.lineTo(xb,yb)}}
 g.lineCap='round';g.lineJoin='round';
 const C=[['rgba(200,132,90,.34)','rgba(110,50,28,.16)','rgba(232,175,128,.26)'],['rgba(196,172,120,.36)','rgba(100,88,58,.16)','rgba(225,210,165,.24)'],['rgba(150,140,100,.26)','rgba(90,85,55,.12)','rgba(205,195,150,.18)']];
 const SW=[[64,40,30],[56,38,28],[44,32,24]];
 for(const e of[...bins.values()].sort((p,q)=>p.w-q.w)){const b=e.b,W0=e.w;g.lineWidth=W0+SW[b][0];g.strokeStyle=C[b][0];g.stroke(e.p);g.lineWidth=W0+SW[b][1];g.strokeStyle=C[b][1];g.stroke(e.p);g.lineWidth=W0+SW[b][2];g.strokeStyle=C[b][2];g.stroke(e.p)}
 yield;d11Paddocks(g,x0,y0,w,h);d11Fences(g,x0,y0,w,h);d11Tracks(g,x0,y0,w,h);
 yield;d11Tors(g,x0,y0,w,h);d11Logs(g,x0,y0,w,h);d11Billabongs(g,x0,y0,w,h);
 yield;d11Waters(g,x0,y0,w,h);d11Rests(g,x0,y0,w,h);for(const H of D11_HS){if(H.x<x0-400||H.x>x0+w+400||H.y<y0-400||H.y>y0+h+400)continue;d11Place(g,H)}}
/* the coast: wet sand, a line of foam, surf lines out to sea, rocky headlands, and limestone cliffs along the Bight */
function d11SeaClip(g,x0,y0,w,h){const P=new Path2D();P.rect(x0-50,y0-50,w+100,h+100);P.addPath(LAND_P);g.clip(P,'evenodd')}
function d11Coast(g,x0,y0,w,h){
 g.save();g.clip(LAND_P);g.lineJoin='round';g.lineCap='round';g.lineWidth=80;g.strokeStyle='rgba(120,95,60,.22)';ggCoastStroke(g);g.lineWidth=30;g.strokeStyle='rgba(95,75,50,.22)';ggCoastStroke(g);g.restore();
 g.save();d11SeaClip(g,x0,y0,w,h);g.lineJoin='round';g.lineCap='round';
 g.lineWidth=200;g.strokeStyle='rgba(140,225,230,.16)';ggCoastStroke(g);
 const s=bioScratch(g);s.lineJoin='round';s.lineCap='round';
 for(const[d,al]of[[70,.5],[130,.3],[200,.18]]){s.globalCompositeOperation='source-over';s.lineWidth=2*d+13;s.strokeStyle='#fff';ggCoastStroke(s);s.globalCompositeOperation='destination-out';s.lineWidth=2*d;ggCoastStroke(s);
  s.globalCompositeOperation='source-over';}
 s.globalCompositeOperation='destination-in';s.lineWidth=9999;s.setLineDash([]);s.fillStyle='rgba(255,255,255,.6)';s.fillRect(x0-50,y0-50,w+100,h+100);s.globalCompositeOperation='source-over';
 g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(BIO_SCR,0,0);g.restore();
 g.lineWidth=30;g.strokeStyle='rgba(255,255,255,.55)';ggCoastStroke(g);g.lineWidth=10;g.strokeStyle='rgba(255,255,255,.8)';g.setLineDash([46,22]);ggCoastStroke(g);g.setLineDash([]);
 g.restore();d11Beach(g,x0,y0,w,h);
 /* rocky headlands and the Bight cliffs, from the detailed coastline */
 const C=COAST,n=C.length,bight=[];let rocks=[];
 for(let i=0;i<n;i++){const[x,y]=C[i];if(x<x0-300||x>x0+w+300||y<y0-300||y>y0+h+300)continue;const u=x/300,v=y/300;
  if(u>46&&u<96&&v>100)bight.push(i);
  else if(vnoise(i/22,1,513)>.7&&h2(i,1,514)<.8){const p=C[(i+1)%n],dx=p[0]-x,dy=p[1]-y,l=hyp(dx,dy)||1;for(let k=0;k<3;k++){const o=(h2(i,k,515)-.35)*70;rocks.push([x+dy/l*o+(h2(i,k,516)-.5)*40,y-dx/l*o+(h2(i,k,517)-.5)*40,7+h2(i,k,518)*13,h2(i,k,519)*3])}}}
 if(bight.length){const runs=[];let cur=[];for(const i of bight){if(cur.length&&i!==cur[cur.length-1]+1){runs.push(cur);cur=[]}cur.push(i)}if(cur.length)runs.push(cur);
  for(const r of runs){if(r.length<2)continue;const p=new Path2D();r.forEach((i,k)=>k?p.lineTo(C[i][0],C[i][1]):p.moveTo(C[i][0],C[i][1]));
   g.save();g.clip(LAND_P);g.lineJoin='round';g.lineCap='round';g.lineWidth=180;g.strokeStyle='rgba(214,200,160,.92)';g.stroke(p);g.lineWidth=90;g.strokeStyle='rgba(240,232,210,.5)';g.stroke(p);g.lineWidth=16;g.strokeStyle='rgba(120,100,72,.85)';g.stroke(p);g.restore();
   g.save();d11SeaClip(g,x0,y0,w,h);g.lineCap='round';g.lineWidth=22;g.strokeStyle='rgba(255,255,255,.5)';g.stroke(p);g.restore()}}
 g.fillStyle='rgba(10,20,30,.35)';g.beginPath();for(const[x,y,r,a]of rocks){g.moveTo(x+4+r,y+5);g.ellipse(x+4,y+5,r,r*.75,a,0,TAU)}g.fill();
 for(const[x,y,r,a]of rocks){const red=bioA(x,y)>.55;g.fillStyle=red?'#8a4a32':'#7d7770';g.beginPath();g.ellipse(x,y,r,r*.75,a,0,TAU);g.fill();g.fillStyle='rgba(255,245,230,.3)';g.beginPath();g.ellipse(x-r*.3,y-r*.3,r*.45,r*.3,a,0,TAU);g.fill()}}
/* rivers: sandbars and stones in the water, reeds and gum trees along the banks */
const D11_RIV=RIVERS.map((r,i)=>{if(r.bed)return null;const pts=d11Smooth(r.p,40);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of pts){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}return{i,w:r.w,pts,x0:x0-200,y0:y0-200,x1:x1+200,y1:y1+200}}).filter(Boolean);
function d11Rivers(g,x0,y0,w,h){for(const R of D11_RIV){if(R.x1<x0||R.x0>x0+w||R.y1<y0||R.y0>y0+h)continue;const P=R.pts,i0=D11_RIV.indexOf(R);
  /* sandbars and stones, cut to the river */
  if(R.w>=90){const s=bioScratch(g);s.fillStyle='rgba(225,205,160,.85)';let any=false;
   for(let k=0;k<P.length;k+=6){if(h2(i0,k,521)>.28)continue;const[x,y,dx,dy]=P[k];if(x<x0-200||x>x0+w+200||y<y0-200||y>y0+h+200)continue;const sd=h2(i0,k,522)<.5?-1:1,o=R.w*.32*sd,L=60+h2(i0,k,523)*90;
    s.beginPath();s.ellipse(x-dy*o,y+dx*o,L,R.w*.18,Math.atan2(dy,dx),0,TAU);s.fill();any=true}
   s.fillStyle='rgba(95,90,85,.8)';for(let k=3;k<P.length;k+=9){if(h2(i0,k,524)>.35)continue;const[x,y,dx,dy]=P[k];if(x<x0-100||x>x0+w+100||y<y0-100||y>y0+h+100)continue;const o=(h2(i0,k,525)-.5)*R.w*.7;s.beginPath();s.arc(x-dy*o,y+dx*o,4+h2(i0,k,526)*5,0,TAU);s.fill();any=true}
   if(any){s.globalCompositeOperation='destination-in';s.lineCap='round';s.lineJoin='round';s.lineWidth=R.w*.9;s.strokeStyle='#fff';s.stroke(RIVER_P[R.i]);s.globalCompositeOperation='source-over';g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(BIO_SCR,0,0);g.restore()}}
  /* reeds right at the water, gums a little back from it */
  const reeds=[],gums=[];for(let k=0;k<P.length;k++){const[x,y,dx,dy]=P[k];if(x<x0-60||x>x0+w+60||y<y0-60||y>y0+h+60)continue;
   for(const sd of[-1,1]){const o=sd*(R.w/2+3+h2(i0,k*2+(sd>0),527)*8),rx=x-dy*o,ry=y+dx*o;if(h2(i0,k*2+(sd>0),528)<.55&&d11Free(rx,ry,2|64|8192))reeds.push([rx,ry]);
    const og=sd*(R.w/2+26+h2(i0,k*2+(sd>0),529)*26),gx=x-dy*og,gy=y+dx*og;if(k%2===0&&h2(i0,k*2+(sd>0),530)<.3&&d11Free(gx,gy,2|8|64|8192|512))gums.push([gx,gy,9+h2(i0,k,531)*6,k])}}
  g.strokeStyle='rgba(55,85,35,.75)';g.lineWidth=2.2;g.lineCap='round';g.beginPath();for(const[x,y]of reeds){for(let q=-1;q<=1;q++){g.moveTo(x,y);g.lineTo(x+q*4,y-9)}}g.stroke();
  g.fillStyle='rgba(30,20,10,.28)';g.beginPath();for(const[x,y,r]of gums){g.moveTo(x+6+r,y+7);g.arc(x+6,y+7,r,0,TAU)}g.fill();
  for(const[x,y,r,k]of gums)d11Tree(g,x,y,r,bioA(x,y)>.5?'#6a8550':'#3f7236',k)}}
/* river mouths: the river widens into an estuary, the stony banks give way to sand flats, and the river water
   blends into the sea with a pale plume of silt, instead of a straight channel stopping dead at the beach */
const D11_EST=(()=>{const out=[];const cd=(x,y)=>{let m=1e18;for(const[a,b]of COAST)m=Math.min(m,(a-x)*(a-x)+(b-y)*(b-y));for(const I of ISLANDS)for(const[a,b]of I.p)m=Math.min(m,(a-x)*(a-x)+(b-y)*(b-y));return Math.sqrt(m)};
 RIVERS.forEach((r,i)=>{if(r.bed||r.taper||r.p.length<2)return;const P=d11Smooth(r.p,30);if(P.length<8)return;
  /* open water (sea, bay, channel or harbour) within reach of a point, not counting the river itself */
  const ow=(x,y,rr)=>{for(let k=0;k<12;k++){const a=k/12*TAU;for(const f of[.5,1]){const t=tAt(x+Math.cos(a)*rr*f,y+Math.sin(a)*rr*f);if(!(t&(1|8|16384)))return true}}return false};
  for(const end of[0,1]){const Q=end?P.slice().reverse():P;const d0=cd(Q[0][0],Q[0][1]),w0=ow(Q[0][0],Q[0][1],r.w*.9+30);if(d0>900&&!w0)continue;
   /* the point where the river meets the open water */
   const banks=k=>{const q=Q[k],o=r.w*.5+40;return(tAt(q[0]-q[3]*o,q[1]+q[2]*o)&1)&&(tAt(q[0]+q[3]*o,q[1]-q[2]*o)&1)};
   let mi=0;while(mi<Math.min(Q.length-8,120)&&!(banks(mi)&&banks(mi+1)&&banks(mi+2)))mi++;if(mi>=Math.min(Q.length-8,120))continue;
   /* only a river end that pokes into a bay or channel inside the land needs painting out (at sea the river isn't drawn) */
   const inLand=(x,y)=>inPoly(x,y,COAST)||ISLANDS.some(I=>inPoly(x,y,I.p));const tail=Q.slice(0,mi+1).filter(q=>inLand(q[0],q[1])).map(q=>[q[0],q[1]]);
   const a=Q[mi],b=Q[Math.min(Q.length-1,mi+6)],l=hyp(a[0]-b[0],a[1]-b[1])||1,ox=(a[0]-b[0])/l,oy=(a[1]-b[1])/l;
   const L=Math.min(900,r.w*5+300),pts=[];let acc=0;for(let k=mi;k<Q.length-1&&acc<L;k++){pts.push([Q[k][0],Q[k][1],acc]);acc+=hyp(Q[k+1][0]-Q[k][0],Q[k+1][1]-Q[k][1])}
   if(pts.length<4)continue;const D=r.w*2.6+260;out.push({w:r.w,mx:a[0],my:a[1],ox,oy,L:Math.min(L,acc),pts,D,tail,x0:a[0]-L-D-300,y0:a[1]-L-D-300,x1:a[0]+L+D+300,y1:a[1]+L+D+300})}});
 return out})();
/* river heads: one smooth shape that narrows from the river's full width to a trickle, instead of the stepped
   pieces that left bumps where they met. The pieces still make the water map; only the drawing is replaced. */
function d11TaperPath(g,T,extra,scale){const P=T.P,n=P.length;if(n<2)return;const wid=s=>(T.w0+(T.w1-T.w0)*Math.pow(clamp(s/T.Lt,0,1),1.25))*(scale||1)/2+extra;
 const L=[],R=[];let s=0;for(let k=0;k<n;k++){if(k)s+=hyp(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]);const a=P[Math.max(0,k-1)],b=P[Math.min(n-1,k+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=hyp(dx,dy)||1,hw=wid(s);L.push([P[k][0]-dy/l*hw,P[k][1]+dx/l*hw]);R.push([P[k][0]+dy/l*hw,P[k][1]-dx/l*hw])}
 g.beginPath();g.moveTo(L[0][0],L[0][1]);for(let k=1;k<n;k++)g.lineTo(L[k][0],L[k][1]);for(let k=n-1;k>=0;k--)g.lineTo(R[k][0],R[k][1]);g.closePath();
 const r0=wid(0);g.moveTo(P[0][0]+r0,P[0][1]);g.arc(P[0][0],P[0][1],r0,0,TAU)}
const D11_TP=()=>(window.GEO_TAPER||[]).map(T=>{if(T.bb)return T;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of T.P){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}T.bb=[x0-200,y0-200,x1+200,y1+200];return T});
const d11TpIn=(T,x0,y0,w,h)=>!(T.bb[2]<x0||T.bb[0]>x0+w||T.bb[3]<y0||T.bb[1]>y0+h);
function d11TaperShore(g,x0,y0,w,h){for(const T of D11_TP()){if(!d11TpIn(T,x0,y0,w,h))continue;g.fillStyle='#8e9a64';d11TaperPath(g,T,20);g.fill('nonzero')}}
function d11TaperWater(g,x0,y0,w,h,det){for(const T of D11_TP()){if(!d11TpIn(T,x0,y0,w,h))continue;
 if(det){g.fillStyle=gpats(g).gravel;d11TaperPath(g,T,9);g.fill();g.fillStyle='rgba(40,60,45,.55)';d11TaperPath(g,T,3);g.fill()}
 g.fillStyle='#2a8db6';d11TaperPath(g,T,0);g.fill();g.fillStyle='#22799f';d11TaperPath(g,T,0,.45);g.fill();if(det){g.fillStyle=gpats(g).water;d11TaperPath(g,T,0);g.fill()}}}
/* the spring in the Iron Range: red cliffs round a deep blue pool, with a gap where Spring Creek runs out */
function d11Spring(g,x0,y0,w,h){const S=window.GEO_SPRING;if(!S||S.x+S.r+400<x0||S.x-S.r-400>x0+w||S.y+S.r+400<y0||S.y-S.r-400>y0+h)return;const{x,y,r}=S;g.save();
 /* ledges of pale sandstone stepping down to the water */
 g.fillStyle='rgba(60,20,10,.35)';g.beginPath();g.arc(x+14,y+16,r+150,0,TAU);g.fill();
 for(let k=0;k<34;k++){const a=k/34*TAU,gap=Math.abs(Math.atan2(Math.sin(a+PI/2),Math.cos(a+PI/2)))<.3;if(gap)continue;const rr=r+70+h2(k,1,701)*40,bx=x+Math.cos(a)*rr,by=y+Math.sin(a)*rr,s=44+h2(k,2,701)*26;
  g.fillStyle=h2(k,3,701)<.5?'#9c4a2c':'#b4582f';g.beginPath();for(let q=0;q<6;q++){const b=a+q/6*TAU,ss=s*(.75+h2(k*7+q,4,701)*.4);q?g.lineTo(bx+Math.cos(b)*ss,by+Math.sin(b)*ss*.85):g.moveTo(bx+Math.cos(b)*ss,by+Math.sin(b)*ss*.85)}g.closePath();g.fill();
  g.fillStyle='rgba(255,210,170,.22)';g.beginPath();g.ellipse(bx-s*.25,by-s*.25,s*.45,s*.3,a,0,TAU);g.fill()}
 g.fillStyle='#d9c39a';g.beginPath();g.arc(x,y,r+26,0,TAU);g.fill();
 g.strokeStyle='rgba(90,40,20,.55)';g.lineWidth=5;g.beginPath();g.arc(x,y,r+26,-PI/2+.32,-PI/2-.32+TAU);g.stroke();
 const gr=g.createRadialGradient(x-r*.2,y-r*.2,r*.1,x,y,r);gr.addColorStop(0,'#0f4f7a');gr.addColorStop(.7,'#1a7fa6');gr.addColorStop(1,'#46b6c9');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
 g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=2.5;g.beginPath();g.arc(x,y,r-6,.4,2.2);g.stroke();
 /* bubbles where the spring rises */
 g.fillStyle='rgba(220,245,255,.55)';for(let k=0;k<7;k++){const a=h2(k,5,701)*TAU,d=h2(k,6,701)*r*.35;g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,3+h2(k,7,701)*4,0,TAU);g.fill()}
 g.restore()}
function d11Estuary(g,x0,y0,w,h){const mix=(a,b,t)=>'rgb('+[0,1,2].map(i=>Math.round(a[i]+(b[i]-a[i])*t)).join(',')+')',RIV=[42,141,182],SH=[52,156,192];
 for(const E of D11_EST){if(E.x1<x0||E.x0>x0+w||E.y1<y0||E.y0>y0+h)continue;const{pts,w:rw,L}=E;
  const n=pts.length,ed=[];for(let k=0;k<n;k++){const a=pts[Math.max(0,k-1)],b=pts[Math.min(n-1,k+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=hyp(dx,dy)||1;ed.push([pts[k][0],pts[k][1],-dy/l,dx/l,clamp(pts[k][2]/L,0,1)])}
  const W=t=>rw*(1+.75*Math.pow(1-t,2));
  const band=(extra,tmax)=>{const A=[],B=[];for(const[x,y,nx,ny,t]of ed){if(t>tmax)break;const hw=W(t)/2+extra(t);A.push([x+nx*hw,y+ny*hw]);B.push([x-nx*hw,y-ny*hw])}g.beginPath();A.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));for(let k=B.length-1;k>=0;k--)g.lineTo(B[k][0],B[k][1]);g.closePath()};
  g.save();g.lineCap='round';g.lineJoin='round';
  /* the end of the river that poked out into the bay: gone, it's open water now */
  if(E.tail.length>3){g.strokeStyle='rgb(58,160,196)';g.lineWidth=rw+30;g.beginPath();E.tail.forEach(([x,y],k)=>k?g.lineTo(x,y):g.moveTo(x,y));g.lineTo(pts[0][0],pts[0][1]);g.stroke()}
  /* sandy banks instead of stones near the sea, fading back to the normal banks upstream */
  g.fillStyle='rgb(222,204,158)';band(t=>16+30*(1-t),.97);g.fill();
  /* the water widens a little and turns from river blue to the colour of the shallows */
  const T=[];for(const[x,y,nx,ny,t]of ed){const hw=W(t)/2;T.push([x+nx*hw,y+ny*hw,x-nx*hw,y-ny*hw,t])}
  for(let k=0;k<T.length-1;k++){const a=T[k],b=T[k+1];if(a[4]>.97)break;g.fillStyle=mix(SH,RIV,Math.pow(a[4],.8));g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(b[2],b[3]);g.lineTo(a[2],a[3]);g.closePath();g.fill();g.strokeStyle=g.fillStyle;g.lineWidth=1.5;g.stroke()}
  g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=2.5;for(const sd of[0,2]){g.beginPath();T.forEach((q,k)=>{if(q[4]>.9)return;k?g.lineTo(q[sd],q[sd+1]):g.moveTo(q[sd],q[sd+1])});g.stroke()}
  g.restore()}}
/* Mount Caldor: cooled black lava fields, steam vents and sulphur, thrown boulders, burnt trees, ash blown downwind */
function d11Volc(g,det){if(!det)return;const V=VOLC,R=V.R,rc=V.rc;
 /* ash blown north east by the wind */
 g.save();g.translate(V.x,V.y);g.rotate(-.5);const gr=g.createRadialGradient(R*1.1,0,0,R*1.1,0,R*1.1);gr.addColorStop(0,'rgba(70,66,64,.3)');gr.addColorStop(1,'rgba(70,66,64,0)');g.fillStyle=gr;g.scale(1.6,.6);g.beginPath();g.arc(R*.7,0,R*1.1,0,TAU);g.fill();g.restore();
 /* black crust beside the old flows, cracked, with the odd glowing seam */
 g.lineCap='round';for(let fi=0;fi<VFLOWS.length;fi++){const f=VFLOWS[fi];for(let i=2;i<f.length;i++){const[x,y]=f[i],[px,py]=f[i-1],dx=x-px,dy=y-py,l=hyp(dx,dy)||1;for(let q=0;q<6;q++){const sd=q&1?1:-1,o=sd*(45+h2(fi,i*7+q,541)*90),t=h2(fi,i*7+q,555),cx=px+(x-px)*t-dy/l*o,cy=py+(y-py)*t+dx/l*o,r=16+h2(fi,i*7+q,542)*26;
   g.fillStyle='rgba(30,22,20,.42)';g.beginPath();for(let k=0;k<7;k++){const a=k/7*TAU,rr=r*(.7+h2(fi*13+i,q*7+k,556)*.5);k?g.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.75):g.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.75)}g.closePath();g.fill();
   g.strokeStyle='rgba(10,6,5,.45)';g.lineWidth=1.6;g.beginPath();for(let k=0;k<3;k++){const a=h2(fi*31+i,q*3+k,543)*TAU;g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*r*.8,cy+Math.sin(a)*r*.6)}g.stroke();
   if(h2(fi,i*7+q,544)<.15){g.strokeStyle='rgba(255,120,40,.55)';g.lineWidth=2;g.beginPath();const a=h2(fi,i,545)*TAU;g.moveTo(cx-Math.cos(a)*r*.4,cy-Math.sin(a)*r*.3);g.lineTo(cx+Math.cos(a)*r*.4,cy+Math.sin(a)*r*.3);g.stroke()}}}}
 /* thrown boulders on the apron */
 for(let k=0;k<70;k++){const a=h2(k,1,546)*TAU,d=R*(.55+h2(k,2,546)*.6),x=V.x+Math.cos(a)*d,y=V.y+Math.sin(a)*d,r=6+h2(k,3,546)*14;g.fillStyle='rgba(15,10,8,.4)';g.beginPath();g.ellipse(x+5,y+6,r,r*.75,a,0,TAU);g.fill();g.fillStyle=h2(k,4,546)<.5?'#3d3532':'#544a45';g.beginPath();g.ellipse(x,y,r,r*.75,a,0,TAU);g.fill();g.fillStyle='rgba(255,240,225,.2)';g.beginPath();g.ellipse(x-r*.3,y-r*.3,r*.4,r*.28,a,0,TAU);g.fill()}
 /* burnt trees in a ring where the ash meets the bush */
 g.strokeStyle='#3a3330';g.lineWidth=2.4;g.beginPath();const bt=[];for(let k=0;k<90;k++){const a=h2(k,1,547)*TAU,d=R*(1.02+h2(k,2,547)*.3),x=V.x+Math.cos(a)*d,y=V.y+Math.sin(a)*d;if(!d11Free(x,y,2|64))continue;bt.push([x,y]);for(let q=0;q<5;q++){const b=q/5*TAU+h2(k,q,548);g.moveTo(x,y);g.lineTo(x+Math.cos(b)*(8+h2(k,q,549)*7),y+Math.sin(b)*(8+h2(k,q,549)*7))}}g.stroke();
 g.fillStyle='#2b2422';for(const[x,y]of bt){g.beginPath();g.arc(x,y,3,0,TAU);g.fill()}
 /* steam vents with yellow sulphur round them, high on the cone */
 for(let k=0;k<12;k++){const a=k/12*TAU+h2(k,1,550)*.4,d=rc*1.4+h2(k,2,550)*(R*.45-rc*1.4),x=V.x+Math.cos(a)*d,y=V.y+Math.sin(a)*d;
  g.fillStyle='rgba(215,190,60,.55)';g.beginPath();for(let q=0;q<7;q++){const b=h2(k,q,552)*TAU,dd=6+h2(k,q,553)*14;g.moveTo(x+Math.cos(b)*dd+4,y+Math.sin(b)*dd);g.arc(x+Math.cos(b)*dd,y+Math.sin(b)*dd,3+h2(k,q,554)*4,0,TAU)}g.fill();
  const gg=g.createRadialGradient(x+8,y-10,0,x+8,y-10,30);gg.addColorStop(0,'rgba(245,245,240,.55)');gg.addColorStop(1,'rgba(245,245,240,0)');g.fillStyle=gg;g.beginPath();g.ellipse(x+8,y-10,30,20,-.5,0,TAU);g.fill();g.fillStyle='#231a17';g.beginPath();g.arc(x,y,4,0,TAU);g.fill()}
 /* broken rim stones round the crater */
 for(let k=0;k<40;k++){const a=k/40*TAU+h2(k,1,551)*.1,d=rc*(1.08+h2(k,2,551)*.18),x=V.x+Math.cos(a)*d,y=V.y+Math.sin(a)*d,r=8+h2(k,3,551)*10;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x+4,y+5,r,r*.7,a,0,TAU);g.fill();g.fillStyle=h2(k,4,551)<.5?'#7d6b60':'#5e504a';g.beginPath();g.ellipse(x,y,r,r*.7,a,0,TAU);g.fill()}}


/* ================= more detail: farms, outback, waterholes, beaches, the salt lake, rest stops ================= */
/* fence lines running straight across the country, with posts */
const D11_FENCE=[];
(function(){let made=0;for(let k=0;k<500&&made<46;k++){const x=h2(k,1,601)*WW,y=h2(k,2,601)*WH0;if(!d11Free(x,y,D11_BAD)||bioA(x,y)>.93)continue;
  const ang=(h2(k,3,601)<.5?0:Math.PI/2)+(h2(k,4,601)-.5)*.25,L=2500+h2(k,5,601)*6000,p=[];for(let s=0;s<=L;s+=60){const px=x+Math.cos(ang)*s,py=y+Math.sin(ang)*s;p.push([px,py,d11Free(px,py,D11_BAD)])}
  D11_FENCE.push({p,x0:Math.min(x,p[p.length-1][0])-20,x1:Math.max(x,p[p.length-1][0])+20,y0:Math.min(y,p[p.length-1][1])-20,y1:Math.max(y,p[p.length-1][1])+20});made++}})();
/* dirt station tracks wandering out from each homestead, and a stock water point at the end of one */
const D11_TRACK=[],D11_WATER=[];
(function(){for(const H of D11_HS){if(H.k!=='home')continue;for(let t=0;t<2;t++){let x=H.x,y=H.y,a=H.ang+(t?Math.PI/2:-Math.PI/2)+(h2(H.s,t,602)-.5);const p=[[x,y]],n=18+Math.floor(h2(H.s,t+4,602)*22);
  for(let i=0;i<n;i++){a+=(vnoise(i*.2,H.s+t*7,603)-.5)*.7;x+=Math.cos(a)*110;y+=Math.sin(a)*110;if(!d11Free(x,y,2|8|64|512|8192|16384))break;p.push([x,y])}
  if(p.length<6)continue;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[a2,b]of p){x0=Math.min(x0,a2);y0=Math.min(y0,b);x1=Math.max(x1,a2);y1=Math.max(y1,b)}D11_TRACK.push({p,x0:x0-60,y0:y0-60,x1:x1+60,y1:y1+60});
  if(t===0)D11_WATER.push({x:p[p.length-1][0],y:p[p.length-1][1],s:H.s,a:H.a})}}})();
/* rest stops beside the highways */
const D11_REST=[];
(function(){let id=0;for(const Hw of HWYS){if(!Hw.nodes||Hw.nodes.length<2)continue;const pts=Hw.nodes.map(k=>NODES[k]).filter(Boolean);let acc=0,next=4000;
  for(let i=1;i<pts.length;i++){const A=pts[i-1],B=pts[i],L=hyp(B.x-A.x,B.y-A.y);if(L<1)continue;const ux=(B.x-A.x)/L,uy=(B.y-A.y)/L;
   while(acc+L>=next){const s=next-acc;next+=7000;id++;if(A.C||B.C||h2(id,1,604)>.5)continue;const rw=Hw.hw===false?RUR:HWW,sd=h2(id,2,604)<.5?-1:1,x0=A.x+ux*s,y0=A.y+uy*s,off=rw/2+95,x=x0-uy*off*sd,y=y0+ux*off*sd;
    if(!d11Free(x,y,8|64|512|8192|16384)||!d11Free(x+ux*120,y+uy*120,8|64|512|16384)||!d11Free(x-ux*120,y-uy*120,8|64|512|16384))continue;if(D11_HS.some(h=>hyp(h.x-x,h.y-y)<500))continue;D11_REST.push({x,y,ang:Math.atan2(uy,ux),s:id,a:bioA(x,y)})}
   acc+=L}}})();
function d11Fences(g,x0,y0,w,h){g.lineCap='butt';g.strokeStyle='rgba(70,52,35,.5)';g.lineWidth=2.2;g.beginPath();const posts=[];
 for(const F of D11_FENCE){if(F.x1<x0||F.x0>x0+w||F.y1<y0||F.y0>y0+h)continue;for(let i=1;i<F.p.length;i++){const a=F.p[i-1],b=F.p[i];if(!a[2]||!b[2])continue;if(b[0]<x0-10&&a[0]<x0-10||a[0]>x0+w+10&&b[0]>x0+w+10||a[1]<y0-10&&b[1]<y0-10||a[1]>y0+h+10&&b[1]>y0+h+10)continue;g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);posts.push(a)}}
 g.stroke();g.fillStyle='rgba(60,40,25,.8)';g.beginPath();for(const[x,y]of posts){g.rect(x-2,y-2,4,4)}g.fill()}
function d11Tracks(g,x0,y0,w,h){g.lineCap='round';g.lineJoin='round';for(const T of D11_TRACK){if(T.x1<x0||T.x0>x0+w||T.y1<y0||T.y0>y0+h)continue;const path=T.path||(T.path=smoothPath(T.p,false)),a=bioA(T.p[0][0],T.p[0][1]);
  g.lineWidth=30;g.strokeStyle=a>.6?'rgba(170,92,55,.45)':'rgba(165,145,100,.4)';g.stroke(path);g.lineWidth=20;g.strokeStyle=a>.6?'rgba(120,58,32,.35)':'rgba(110,95,65,.3)';g.setLineDash([]);g.stroke(path);g.lineWidth=10;g.strokeStyle=a>.6?'rgba(190,110,70,.5)':'rgba(180,165,120,.45)';g.stroke(path)}}
function d11Waters(g,x0,y0,w,h){for(const W of D11_WATER){if(W.x<x0-200||W.x>x0+w+200||W.y<y0-200||W.y>y0+h+200)continue;const dry=W.a>.6;
  const gr=g.createRadialGradient(W.x,W.y,0,W.x,W.y,150);gr.addColorStop(0,dry?'rgba(150,80,48,.7)':'rgba(150,130,90,.6)');gr.addColorStop(1,'rgba(150,100,60,0)');g.fillStyle=gr;g.beginPath();g.arc(W.x,W.y,150,0,TAU);g.fill();
  g.fillStyle='rgba(20,10,5,.3)';g.fillRect(W.x-28+5,W.y+16,56,10);g.fillStyle='#8f969a';g.fillRect(W.x-30,W.y+12,60,10);g.fillStyle='#4f88a0';g.fillRect(W.x-27,W.y+14,54,6);d11Tank(g,W.x+30,W.y-14,13);d11Mill(g,W.x-26,W.y-18,W.s)}}
function d11Rests(g,x0,y0,w,h){for(const R of D11_REST){if(R.x<x0-200||R.x>x0+w+200||R.y<y0-200||R.y>y0+h+200)continue;const dry=R.a>.6;
  g.save();g.translate(R.x,R.y);g.rotate(R.ang);g.fillStyle=dry?'rgba(185,110,70,.8)':'rgba(180,165,125,.8)';g.beginPath();g.ellipse(0,0,150,46,0,0,TAU);g.fill();g.strokeStyle='rgba(90,60,40,.35)';g.lineWidth=3;g.stroke();
  g.fillStyle='rgba(20,12,8,.3)';g.fillRect(-14,-60,40,30);g.fillStyle='#6f7a6c';g.fillRect(-20,-66,40,30);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.strokeRect(-20,-66,40,30);g.fillStyle='#7a5a3a';g.fillRect(-12,-56,24,10);
  g.fillStyle='#3d5a3a';g.beginPath();g.arc(42,-52,6,0,TAU);g.fill();g.restore();d11Tree(g,R.x+Math.cos(R.ang)*90-Math.sin(R.ang)*-70,R.y+Math.sin(R.ang)*90+Math.cos(R.ang)*-70,14,dry?'#7f8656':'#4d7a3c',R.s)}}
/* in the paddocks: farm dams, round hay bales, and sheep or cattle */
function d11Paddocks(g,x0,y0,w,h){const FS=260,s0=Math.floor(x0/FS),s1=Math.ceil((x0+w)/FS),t0=Math.floor(y0/FS),t1=Math.ceil((y0+h)/FS);const sheep=[],cows=[],bales=[];
 for(let i=s0;i<s1;i++)for(let j=t0;j<t1;j++){const cx=i*FS+FS/2,cy=j*FS+FS/2,t=tAt(cx,cy);if((t&33)!==33||(t&(16|64|128|2|512)))continue;let ok=true;for(const[a,b]of[[-120,-120],[120,-120],[-120,120],[120,120]]){const q=tAt(cx+a,cy+b);if(!(q&1)||(q&2))ok=false}if(!ok)continue;
  const r=h2(i,j,611),dry=h2(Math.floor(cx/260),Math.floor(cy/260),447)<bioSS(.15,.55,bioA(cx,cy));
  if(r<.07){/* a farm dam */const dx=cx+(h2(i,j,612)-.5)*80,dy=cy+(h2(i,j,613)-.5)*80,rr=34+h2(i,j,614)*20;g.fillStyle='rgba(120,95,60,.6)';g.beginPath();g.ellipse(dx,dy,rr+12,rr*.8+10,h2(i,j,615)*3,0,TAU);g.fill();g.fillStyle='#4f7f86';g.beginPath();g.ellipse(dx,dy,rr,rr*.8,h2(i,j,615)*3,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(dx-rr*.25,dy-rr*.2,rr*.4,rr*.2,.3,0,TAU);g.fill();continue}
  if(dry&&r<.4){for(let k=0;k<10;k++)if(h2(i,j,620+k)<.7)bales.push([i*FS+30+(k%5)*45,j*FS+70+Math.floor(k/5)*90+(h2(i,j,630+k)-.5)*12])}
  else if(!dry&&r<.45){const n=6+Math.floor(h2(i,j,616)*14),cw=h2(i,j,617)<.4,hx=cx+(h2(i,j,618)-.5)*120,hy=cy+(h2(i,j,619)-.5)*120;for(let k=0;k<n;k++){const a=h2(i*7+k,j,621)*TAU,d=Math.sqrt(h2(i,j*7+k,622))*60;(cw?cows:sheep).push([hx+Math.cos(a)*d,hy+Math.sin(a)*d,h2(k,i+j,623)*3])}}}
 g.fillStyle='rgba(30,25,15,.3)';g.beginPath();for(const[x,y]of bales){g.moveTo(x+12,y+4);g.arc(x+4,y+4,8,0,TAU)}for(const[x,y]of sheep){g.moveTo(x+6,y+2);g.ellipse(x+2,y+2,4.5,3,0,0,TAU)}for(const[x,y,a]of cows){g.moveTo(x+9,y+3);g.ellipse(x+3,y+3,7,4,a,0,TAU)}g.fill();
 g.fillStyle='#e0c77a';g.beginPath();for(const[x,y]of bales){g.moveTo(x+8,y);g.arc(x,y,8,0,TAU)}g.fill();g.strokeStyle='rgba(150,115,50,.7)';g.lineWidth=1.5;g.beginPath();for(const[x,y]of bales){g.moveTo(x+5,y);g.arc(x,y,5,0,TAU)}g.stroke();
 g.fillStyle='#f2efe6';g.beginPath();for(const[x,y]of sheep){g.moveTo(x+4.5,y);g.ellipse(x,y,4.5,3,0,0,TAU)}g.fill();
 for(const[x,y,a]of cows){g.fillStyle=a<1?'#5a3a28':a<2?'#7a4a2a':'#2c2420';g.beginPath();g.ellipse(x,y,7,4,a,0,TAU);g.fill()}}
/* granite and ironstone tors: piles of rounded boulders out in the open country */
function d11Tors(g,x0,y0,w,h){const C=1700,i0=Math.floor((x0-200)/C),i1=Math.floor((x0+w+200)/C),j0=Math.floor((y0-200)/C),j1=Math.floor((y0+h+200)/C);
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){if(h2(i,j,631)>.3)continue;const x=(i+.2+h2(i,j,632)*.6)*C,y=(j+.2+h2(i,j,633)*.6)*C,a=bioA(x,y);if(a<.38||!d11Free(x,y,D11_BAD)||!d11Free(x+120,y,2|64)||!d11Free(x-120,y,2|64)||!d11Free(x,y+120,2|64)||!d11Free(x,y-120,2|64))continue;
  if(bioF(x,y)>.3)continue;const red=a>.6,n=5+Math.floor(h2(i,j,634)*9),rk=[];for(let k=0;k<n;k++){const b=h2(i*13+k,j,635)*TAU,d=Math.sqrt(h2(i,j*13+k,636))*70,r=12+h2(k,i*3+j,637)*26;rk.push([x+Math.cos(b)*d,y+Math.sin(b)*d,r,b])}
  rk.sort((p,q)=>q[2]-p[2]);g.fillStyle='rgba(30,12,6,.32)';g.beginPath();for(const[px,py,r]of rk){g.moveTo(px+8+r,py+10);g.ellipse(px+8,py+10,r,r*.8,0,0,TAU)}g.fill();
  for(const[px,py,r,b]of rk){const gr=g.createRadialGradient(px-r*.35,py-r*.4,r*.1,px,py,r);gr.addColorStop(0,red?'#c47a52':'#b3aca2');gr.addColorStop(1,red?'#7e3a22':'#6e6862');g.fillStyle=gr;g.beginPath();g.ellipse(px,py,r,r*.85,b,0,TAU);g.fill();g.strokeStyle='rgba(30,15,10,.35)';g.lineWidth=1.5;g.stroke()}
  for(let k=0;k<4;k++){const b=h2(i,j*5+k,638)*TAU,tx=x+Math.cos(b)*95,ty=y+Math.sin(b)*95;if(h2(i,j,639+k)<.5)d11Tree(g,tx,ty,8+h2(i,j,640+k)*5,red?'#868a5c':'#55793f',i+j+k)}}}
/* billabongs: horseshoe lagoons beside the rivers in the north, with lily pads */
function d11Billabongs(g,x0,y0,w,h){for(const R of D11_RIV){if(R.x1+600<x0||R.x0-600>x0+w||R.y1+600<y0||R.y0-600>y0+h)continue;const P=R.pts,i0=D11_RIV.indexOf(R);
  for(let k=10;k<P.length-10;k+=12){if(h2(i0,k,641)>.22)continue;const[x,y,dx,dy]=P[k],sd=h2(i0,k,642)<.5?-1:1,o=sd*(R.w/2+170+h2(i0,k,643)*160),bx=x-dy*o,by=y+dx*o;if(bx<x0-300||bx>x0+w+300||by<y0-300||by>y0+h+300)continue;
   if(!d11Free(bx,by,2|8|64|512|8192|16384))continue;const L=120+h2(i0,k,644)*110,an=Math.atan2(dy,dx);
   g.save();g.translate(bx,by);g.rotate(an);g.lineCap='round';g.lineWidth=58;g.strokeStyle='rgba(95,110,60,.6)';g.beginPath();g.arc(0,sd*L*.4,L,Math.PI*1.15,Math.PI*1.85);g.stroke();
   g.lineWidth=40;g.strokeStyle='#3f7d7a';g.stroke();g.lineWidth=14;g.strokeStyle='rgba(30,70,72,.5)';g.stroke();
   g.fillStyle='#5c8f45';for(let q=0;q<14;q++){const a=Math.PI*(1.2+h2(i0,k*3+q,645)*.6),r=L+(h2(i0,k,646+q)-.5)*26;g.beginPath();g.arc(Math.cos(a)*r,sd*L*.4+Math.sin(a)*r,4+h2(q,k,647)*3,0,TAU);g.fill()}
   g.fillStyle='rgba(240,150,190,.8)';for(let q=0;q<4;q++){const a=Math.PI*(1.25+h2(i0,k*5+q,648)*.5),r=L+(h2(i0,k,649+q)-.5)*20;g.beginPath();g.arc(Math.cos(a)*r,sd*L*.4+Math.sin(a)*r,2.2,0,TAU);g.fill()}
   g.restore()}}}
/* fallen logs on the forest floor */
function d11Logs(g,x0,y0,w,h){const S=170,i0=Math.floor(x0/S),i1=Math.ceil((x0+w)/S),j0=Math.floor(y0/S),j1=Math.ceil((y0+h)/S);g.lineCap='round';
 for(let i=i0;i<i1;i++)for(let j=j0;j<j1;j++){if(h2(i,j,651)>.18)continue;const x=i*S+h2(i,j,652)*S,y=j*S+h2(i,j,653)*S;if(bioF(x,y)<.45||!d11Free(x,y,D11_BAD))continue;const a=h2(i,j,654)*TAU,L=20+h2(i,j,655)*26;
  g.strokeStyle='rgba(20,15,8,.35)';g.lineWidth=9;g.beginPath();g.moveTo(x+4,y+5);g.lineTo(x+4+Math.cos(a)*L,y+5+Math.sin(a)*L);g.stroke();g.strokeStyle='#7a6248';g.lineWidth=7;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);g.stroke();g.fillStyle='#c9b08a';g.beginPath();g.arc(x,y,3,0,TAU);g.fill()}}
/* beaches: a tyre track along the sand, a tide line of driftwood and weed, tufts of dune grass at the back */
function d11Beach(g,x0,y0,w,h){const C=COAST,n=C.length;const drift=[],grass=[],trk=[];let run=[];
 for(let i=0;i<n;i++){const[x,y]=C[i];if(x<x0-120||x>x0+w+120||y<y0-120||y>y0+h+120){if(run.length>1)trk.push(run);run=[];continue}const p=C[(i+1)%n],dx=p[0]-x,dy=p[1]-y,l=hyp(dx,dy)||1;let nx=dy/l,ny=-dx/l;if(!(tAt(x+nx*60,y+ny*60)&1)){nx=-nx;ny=-ny}
  const sandy=!(tAt(x+nx*60,y+ny*60)&(2|64))&&!(x/300>46&&x/300<96&&y/300>100);
  if(sandy&&vnoise(i/30,3,661)>.45){run.push([x+nx*62,y+ny*62])}else{if(run.length>1)trk.push(run);run=[]}
  if(sandy&&h2(i,1,662)<.35)drift.push([x+nx*(18+h2(i,2,662)*14),y+ny*(18+h2(i,2,662)*14),h2(i,3,662)*3,h2(i,4,662)]);
  if(sandy)for(let q=0;q<2;q++)if(h2(i,q,663)<.6)grass.push([x+nx*(130+h2(i,q,664)*50)+(h2(i,q,665)-.5)*40,y+ny*(130+h2(i,q,664)*50)+(h2(i,q,666)-.5)*40])}
 if(run.length>1)trk.push(run);
 g.lineCap='round';g.lineJoin='round';g.strokeStyle='rgba(120,95,60,.3)';g.lineWidth=3;for(const r of trk)for(const off of[-6,6]){g.beginPath();r.forEach(([x,y],k)=>k?g.lineTo(x+off*.7,y+off*.7):g.moveTo(x+off*.7,y+off*.7));g.stroke()}
 g.strokeStyle='rgba(110,80,50,.8)';g.lineWidth=3;g.beginPath();for(const[x,y,a,v]of drift){if(v<.5){g.moveTo(x,y);g.lineTo(x+Math.cos(a)*14,y+Math.sin(a)*14)}}g.stroke();
 g.fillStyle='rgba(60,80,40,.7)';g.beginPath();for(const[x,y,a,v]of drift){if(v>=.5){g.moveTo(x+5,y);g.ellipse(x,y,5,2.5,a,0,TAU)}}g.fill();
 g.strokeStyle='rgba(110,140,70,.85)';g.lineWidth=2;g.beginPath();for(const[x,y]of grass){for(let q=-2;q<=2;q++){g.moveTo(x,y);g.lineTo(x+q*3.5,y-10+Math.abs(q)*2)}}g.stroke()}
/* the salt lake: car tracks across the crust, a ring of gypsum dunes, little red islands with scrub */
function d11Salt(g,det){const S=SALTF;g.save();g.translate(S.x,S.y);g.rotate(S.rot);
 g.strokeStyle='rgba(235,225,205,.7)';g.lineWidth=40;g.setLineDash([60,40]);g.beginPath();g.ellipse(0,0,S.rx*1.06,S.ry*1.08,0,0,TAU);g.stroke();g.setLineDash([]);
 g.lineCap='round';for(let k=0;k<5;k++){const y=(h2(k,1,671)-.5)*S.ry*1.2,a=(h2(k,2,671)-.5)*.4;g.strokeStyle='rgba(150,140,125,.35)';g.lineWidth=3;for(const off of[-7,7]){g.beginPath();g.moveTo(-S.rx*.85,y+off);g.quadraticCurveTo(0,y+off+Math.sin(a)*S.ry*.4,S.rx*.85,y+off+Math.sin(a*2)*S.ry*.2);g.stroke()}}
 for(let k=0;k<4;k++){const x=(h2(k,3,671)-.5)*S.rx*1.1,y=(h2(k,4,671)-.5)*S.ry*.9,r=60+h2(k,5,671)*90;g.fillStyle='rgba(60,25,10,.3)';g.beginPath();g.ellipse(x+12,y+14,r,r*.65,0,0,TAU);g.fill();g.fillStyle='#a8562f';g.beginPath();g.ellipse(x,y,r,r*.65,0,0,TAU);g.fill();g.fillStyle='rgba(255,210,170,.25)';g.beginPath();g.ellipse(x-r*.25,y-r*.2,r*.5,r*.3,0,0,TAU);g.fill();
  for(let q=0;q<6;q++){const b=h2(k,q,672)*TAU,d=Math.sqrt(h2(k*7+q,1,673))*r*.6;d11Tree(g,x+Math.cos(b)*d,y+Math.sin(b)*d*.65,6+h2(k,q,674)*4,'#868a5c',k+q)}}
 g.restore()}

/* ---------- put the new layers into the terrain painter ---------- */
(function(){try{
 let src=paintTerrainG0.toString(),n=0;const ins=(at,add,after)=>{const i=src.indexOf(at);if(i<0){console.log('detail11: no match for',at.slice(0,60));return}const j=after?i+at.length:i;src=src.slice(0,j)+add+src.slice(j);n++};
 ins("yield;/* hidden 4WD trails (never on the maps) */","if(det)yield* d11LandG(g,x0,y0,w,h);\n ");
 ins("yield;if(det){const wp=gpats(g).water;g.strokeStyle=wp;LAKES","if(det)d11Rivers(g,x0,y0,w,h);\n ");
 ins("g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=7;if(coastNear){ggCoastStroke(g)}","if(det&&coastNear)d11Coast(g,x0,y0,w,h);",true);
 ins("yield;/* the edge of the world around Port Solano","if(det&&typeof d12Rivers==='function')d12Rivers(g,x0,y0,w,h);d11Estuary(g,x0,y0,w,h);d11Spring(g,x0,y0,w,h);\n ");
 /* river heads: skip the stepped pieces in the painter and draw one smooth shape instead */
 {const r1="RIVERS.forEach((r,i)=>{if(r.bed)return;g.lineWidth=r.w+40;g.strokeStyle='#8e9a64';g.stroke(RIVER_P[i])});";if(src.includes(r1)){src=src.replace(r1,r1.replace('if(r.bed)return;','if(r.bed||r.taper)return;')+'d11TaperShore(g,x0,y0,w,h);');n++}
  const r2="RIVERS.forEach((r,i)=>{if(r.bed)return;if(det){g.lineWidth=r.w+18;";const j2=src.indexOf(r2);if(j2>=0){src=src.replace(r2,r2.replace('if(r.bed)return;','if(r.bed||r.taper)return;'));const e2="g.strokeStyle=gpats(g).water;g.stroke(RIVER_P[i])}});",k2=src.indexOf(e2,j2);if(k2>=0){src=src.slice(0,k2+e2.length)+'d11TaperWater(g,x0,y0,w,h,det);'+src.slice(k2+e2.length);n++}}}
 paintTerrainG0=(0,eval)('('+src+')');
 if(!window.VOLC17){const _pv=paintVolc;paintVolc=function(g,det){_pv(g,det);d11Volc(g,det)}}
 const _ps=paintSalt;paintSalt=function(g,det){_ps(g,det);d11Salt(g,det)};
 console.log('detail11: painter swapped,',n,'of 6, mouths',D11_EST.length,'places',D11_HS.length,'roads',D11_RE.length,'rivers',D11_RIV.length,'fences',D11_FENCE.length,'tracks',D11_TRACK.length,'rests',D11_REST.length);
 if(typeof CHUNKS!=='undefined'){for(const c of CHUNKS.values())if(c.cv&&CVPOOL.length<8)CVPOOL.push(c.cv);CHUNKS.clear()}if(typeof BJ!=='undefined')BJ.clear();
}catch(e){console.log('detail11 failed',e)}})();

/* ================= speed-ups ================= */
/* talk-box portraits: the halftone shading was ~450 tiny circles every frame; now one cached dot pattern */
(function(){try{const _id=inkDots,INKPAT=new Map();
 inkDots=function(g,x0,y0,x1,y1,step,r,c){const k=step+'|'+r+'|'+c;let p=INKPAT.get(k);
  if(p===undefined){p=null;try{const R=4;if(Math.abs(step*R-Math.round(step*R))<1e-6){const cv=document.createElement('canvas');cv.width=Math.round(step*R);cv.height=Math.round(step*2*R);const q=cv.getContext('2d');q.fillStyle=c;q.beginPath();
    for(const[x,y]of[[0,0],[step,0],[0,2*step],[step,2*step],[step/2,step]]){q.moveTo((x+r)*R,y*R);q.arc(x*R,y*R,r*R,0,TAU)}q.fill();p=g.createPattern(cv,'repeat');if(p&&typeof p.setTransform==='function'&&typeof DOMMatrix!=='undefined')p.setTransform(new DOMMatrix([1/R,0,0,1/R,0,0]));else p=null}}catch(e){p=null}INKPAT.set(k,p)}
  if(!p)return _id(g,x0,y0,x1,y1,step,r,c);g.save();g.translate(x0,y0);g.fillStyle=p;g.fillRect(0,0,x1-x0,y1-y0);g.restore()};
 /* stubble: 140 dots worked out every frame, now built once per face shape */
 const STUB=new Map();window.inkStubble=function(hw,hh){const k=hw+'|'+hh;let p=STUB.get(k);if(p)return p;p=new Path2D();for(let k2=0;k2<140;k2++){const x=(h2(k2,3,7)-.5)*hw*1.9,y=hh*(.25+h2(k2,5,7)*.8);if(Math.abs(x)>hw*(1.05-(y/hh-.2)*.45))continue;p.moveTo(x+.7,y);p.arc(x,y,.7,0,TAU)}STUB.set(k,p);return p};
 const a="if(bd==='stubble'){g.fillStyle=shade(hair,-.1);g.beginPath();for(let k=0;k<140;k++){const x=(h2(k,3,7)-.5)*hw*1.9,y=hh*(.25+h2(k,5,7)*.8);if(Math.abs(x)>hw*(1.05-(y/hh-.2)*.45))continue;g.moveTo(x+.7,y);g.arc(x,y,.7,0,TAU)}g.globalAlpha=.28;g.fill();g.globalAlpha=1}";
 const src=inkBust.toString();if(src.includes(a)){inkBust=(0,eval)('('+src.replace(a,"if(bd==='stubble'){g.fillStyle=shade(hair,-.1);g.globalAlpha=.28;g.fill(inkStubble(hw,hh));g.globalAlpha=1}")+')')}
}catch(e){console.log('speed: portraits not changed',e)}})();
