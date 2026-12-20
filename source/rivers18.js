/* ================= rivers, version 1.2: more life in and along the water =================
   - a spring at the head of every river: a small pool ringed with mossy stones, damp green ground round it, bubbles
   - the young river tumbles over stones with white water round them, most where it runs through the hills
   - current lines on the water, more of them on the outside of bends
   - pebble bars on the inside of bends in middle-sized rivers
   - lily pads in slow lowland reaches, and fallen gum snags lying out from the banks
   Drawing only: the water map, crossings and everything else stay as they were. */
(function(){if(typeof D11_RIV==='undefined'||typeof RIVERS==='undefined')return;
const bbox=(pts,m)=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of pts){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])}return{x0:x0-m,y0:y0-m,x1:x1+m,y1:y1+m}};
const hilly=(x,y)=>!!(tAt(x,y)&(4096|512));
const RL=[];
/* the river heads, with their width growing from the source */
(window.GEO_TAPER||[]).forEach((T,ti)=>{const P=T.P,pts=[];let s=0;for(let k=0;k<P.length;k++){if(k)s+=hyp(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]);const a=P[Math.max(0,k-1)],b=P[Math.min(P.length-1,k+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=hyp(dx,dy)||1;
  pts.push([P[k][0],P[k][1],dx/l,dy/l,T.w0+(T.w1-T.w0)*Math.pow(Math.min(1,s/T.Lt),1.25)])}
 RL.push({id:900+ti,pts,head:1,w0:T.w0,...bbox(pts,260)})});
/* every other river */
for(const R of D11_RIV){const Rv=RIVERS[R.i];if(!Rv||Rv.taper)continue;RL.push({id:R.i,ri:R.i,pts:R.pts.map(p=>[p[0],p[1],p[2],p[3],R.w]),...bbox(R.pts,260)})}
/* the hills test is slow to repeat per tile, so it is kept per point */
for(const L of RL)L.hill=L.pts.map(([x,y,dx,dy,w])=>hilly(x-dy*(w/2+70),y+dx*(w/2+70))||hilly(x+dy*(w/2+70),y-dx*(w/2+70)));

function inT(x,y,x0,y0,w,h,m){return x>x0-m&&x<x0+w+m&&y>y0-m&&y<y0+h+m}
window.d12Rivers=function(g,x0,y0,w,h){
 const cur=new Path2D(),foam=new Path2D(),stones=[],lilies=[],snags=[],bars=[];
 for(const L of RL){if(L.x1<x0||L.x0>x0+w||L.y1<y0||L.y0>y0+h)continue;const P=L.pts,n=P.length,id=L.id;
  for(let k=0;k<n;k++){const[x,y,dx,dy,rw]=P[k];if(!inT(x,y,x0,y0,w,h,rw+80))continue;const hill=L.hill[k];
   /* bend: how much the river turns here, and which way */
   const A=P[Math.max(0,k-4)],B=P[Math.min(n-1,k+4)],turn=A[2]*B[3]-A[3]*B[2];
   /* current lines */
   if(rw>=14&&h2(id,k,901)<(hill?.7:.5)){const side=turn>0?-1:1,bias=Math.min(1,Math.abs(turn)*3)*side*.25,o=((h2(id,k,902)-.5)*.6+bias)*rw,cx=x-dy*o,cy=y+dx*o,len=12+rw*.3+h2(id,k,903)*14,bend=(h2(id,k,904)-.5)*6;
    cur.moveTo(cx-dx*len/2,cy-dy*len/2);cur.quadraticCurveTo(cx-dy*bend,cy+dx*bend,cx+dx*len/2,cy+dy*len/2)}
   /* stones with white water, mostly in the hills and the narrow young river */
   const ps=hill?.32:rw<50?.14:.035;if(k%2===0&&h2(id,k,905)<ps){const o=(h2(id,k,906)-.5)*rw*.75,sx=x-dy*o,sy=y+dx*o,sr=2.5+Math.min(rw*.09,9)*(.4+h2(id,k,907)*.8);stones.push([sx,sy,sr,h2(id,k,908)*6]);
    const f=sr+2.5,dn=sr*2+rw*.1;foam.moveTo(sx-dy*f,sy+dx*f);foam.quadraticCurveTo(sx-dx*f*1.3,sy-dy*f*1.3,sx+dy*f,sy-dx*f);foam.moveTo(sx-dy*f*.9+dx*sr*.4,sy+dx*f*.9+dy*sr*.4);foam.quadraticCurveTo(sx+dx*dn*.6-dy*f*1.1,sy+dy*dn*.6+dx*f*1.1,sx+dx*dn-dy*sr*.2,sy+dy*dn+dx*sr*.2);foam.moveTo(sx+dy*f*.9+dx*sr*.4,sy-dx*f*.9+dy*sr*.4);foam.quadraticCurveTo(sx+dx*dn*.6+dy*f*1.1,sy+dy*dn*.6-dx*f*1.1,sx+dx*dn+dy*sr*.2,sy+dy*dn-dx*sr*.2)}
   if(L.head)continue;
   /* pebble bars on the inside of bends */
   if(rw>=30&&rw<95&&k%3===0&&Math.abs(turn)>.22&&h2(id,k,909)<.7){const sd=turn>0?1:-1,o=sd*rw*.3;bars.push([x-dy*o,y+dx*o,dx,dy,30+rw*.7+h2(id,k,910)*30,rw*.22,L.ri])}
   /* lily pads in slow lowland water */
   if(!hill&&rw>=40&&h2(id,k,911)<.07){const b=bioA(x,y);if(b<.38){const sd=h2(id,k,912)<.5?-1:1,o=sd*(rw/2-9-h2(id,k,913)*rw*.12);lilies.push([x-dy*o,y+dx*o,id*977+k])}}
   /* fallen gums lying out from the bank */
   if(h2(id,k,914)<.022){const sd=h2(id,k,915)<.5?-1:1,bx=x-dy*sd*(rw/2+26),by=y+dx*sd*(rw/2+26);if(d11Free(bx,by,2|64|8192|512)){const sk=(h2(id,k,916)-.5)*1.1,ix=-(-dy*sd),iy=-(dx*sd),c=Math.cos(sk),s=Math.sin(sk),ux=ix*c-iy*s,uy=ix*s+iy*c,len=26+Math.min(rw*.45,40)+h2(id,k,917)*14;snags.push([bx,by,ux,uy,len,id*31+k])}}}
  /* the spring at the head */
  if(L.head){const[x,y]=P[0];if(inT(x,y,x0,y0,w,h,120))d12Spring(g,x,y,L.w0,L.id)}}
 /* pebble bars, cut to the water */
 if(bars.length){const s=bioScratch(g);for(const[x,y,dx,dy,len,bw]of bars){s.fillStyle='rgba(190,178,152,.92)';s.beginPath();s.ellipse(x,y,len/2,bw,Math.atan2(dy,dx),0,TAU);s.fill();s.fillStyle='rgba(120,110,95,.55)';for(let q=0;q<8;q++){const t=(h2(x|0,q,918)-.5)*len*.8,o=(h2(y|0,q,919)-.5)*bw*1.2;s.beginPath();s.arc(x+dx*t-dy*o,y+dy*t+dx*o,1.6+h2(q,x|0,920)*1.8,0,TAU);s.fill()}}
  s.globalCompositeOperation='destination-in';s.lineCap='round';s.lineJoin='round';s.strokeStyle='#fff';const done={};for(const b of bars){if(done[b[6]])continue;done[b[6]]=1;s.lineWidth=RIVERS[b[6]].w*.94;s.stroke(RIVER_P[b[6]])}
  s.globalCompositeOperation='source-over';g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(BIO_SCR,0,0);g.restore()}
 g.lineCap='round';g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=1.7;g.stroke(cur);
 /* stones: shadow, rock, a wet highlight */
 if(stones.length){g.fillStyle='rgba(8,25,35,.35)';g.beginPath();for(const[x,y,r,a]of stones){g.moveTo(x+2+r,y+3);g.ellipse(x+2,y+3,r,r*.78,a,0,TAU)}g.fill();
  g.strokeStyle='rgba(240,250,255,.42)';g.lineWidth=2.2;g.stroke(foam);
  for(const[x,y,r,a]of stones){g.fillStyle=bioA(x,y)>.55?'#8a5a44':'#7b7a74';g.beginPath();g.ellipse(x,y,r,r*.78,a,0,TAU);g.fill()}
  g.fillStyle='rgba(255,255,255,.28)';g.beginPath();for(const[x,y,r,a]of stones){g.moveTo(x-r*.25+r*.4,y-r*.3);g.ellipse(x-r*.25,y-r*.3,r*.4,r*.26,a,0,TAU)}g.fill()}
 /* lily pads */
 for(const[x,y,s]of lilies){for(let q=0;q<4+(s%3);q++){const a=h2(s,q,921)*TAU,d=h2(s,q,922)*13,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d,r=3.5+h2(s,q,923)*3.5,o=h2(s,q,924)*TAU;
   g.fillStyle=q%2?'#5a8a3e':'#4c7a36';g.beginPath();g.moveTo(px,py);g.arc(px,py,r,o+.35,o+TAU-.35);g.closePath();g.fill()}
  if(s%3===0){g.fillStyle='#f2b8cc';g.beginPath();g.arc(x+3,y-2,2.2,0,TAU);g.fill()}}
 /* snags */
 if(snags.length){g.lineCap='round';g.strokeStyle='rgba(20,15,10,.3)';g.lineWidth=6;g.beginPath();for(const[x,y,ux,uy,len]of snags){g.moveTo(x+3,y+4);g.lineTo(x+ux*len+3,y+uy*len+4)}g.stroke();
  g.strokeStyle='#6b5640';g.lineWidth=5;g.beginPath();for(const[x,y,ux,uy,len]of snags){g.moveTo(x,y);g.lineTo(x+ux*len,y+uy*len)}g.stroke();
  g.strokeStyle='#5a4632';g.lineWidth=2;g.beginPath();for(const[x,y,ux,uy,len,s]of snags)for(let q=0;q<3;q++){const t=.3+q*.22,bx=x+ux*len*t,by=y+uy*len*t,sd=q%2?1:-1,bl=6+h2(s,q,925)*7;g.moveTo(bx,by);g.lineTo(bx+(ux*.6-uy*sd)*bl,by+(uy*.6+ux*sd)*bl)}g.stroke();
  g.fillStyle='#7a6550';for(const[x,y]of snags){g.beginPath();g.arc(x,y,4.5,0,TAU);g.fill()}}};

/* a spring: damp ground, a stone ring, a clear pool with bubbles */
function d12Spring(g,x,y,w0,s){const pr=w0*1.4+16;
 let gr=g.createRadialGradient(x,y,pr*.6,x,y,pr*2.6);gr.addColorStop(0,'rgba(70,112,52,.45)');gr.addColorStop(1,'rgba(70,112,52,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,pr*2.6,0,TAU);g.fill();
 g.fillStyle='rgba(20,30,25,.5)';g.beginPath();g.arc(x+2,y+3,pr+3,0,TAU);g.fill();
 gr=g.createRadialGradient(x-pr*.25,y-pr*.25,0,x,y,pr);gr.addColorStop(0,'#6fcbe2');gr.addColorStop(.6,'#2f9cc4');gr.addColorStop(1,'#1f6e8e');g.fillStyle=gr;g.beginPath();g.arc(x,y,pr,0,TAU);g.fill();
 g.fillStyle='rgba(255,255,255,.55)';for(let q=0;q<5;q++){const a=h2(s,q,926)*TAU,d=h2(s,q,927)*pr*.5;g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,1.2+h2(s,q,928)*1.4,0,TAU);g.fill()}
 for(let q=0;q<11;q++){const a=q/11*TAU+h2(s,q,929)*.3,d=pr+2+h2(s,q,930)*4,r=3.5+h2(s,q,931)*4.5,sx=x+Math.cos(a)*d,sy=y+Math.sin(a)*d;
  g.fillStyle='rgba(10,15,10,.3)';g.beginPath();g.ellipse(sx+2,sy+2,r,r*.8,a,0,TAU);g.fill();g.fillStyle=q%3?'#7d7a70':'#6f7a58';g.beginPath();g.ellipse(sx,sy,r,r*.8,a,0,TAU);g.fill();
  if(q%3===0){g.fillStyle='rgba(95,135,60,.8)';g.beginPath();g.ellipse(sx-r*.2,sy-r*.3,r*.6,r*.4,a,0,TAU);g.fill()}}}
console.log('rivers18: rivers',RL.length,'heads',RL.filter(L=>L.head).length);
})();
