/* ================= river29: river mouths =================
   The last stretch of a river used to be painted over with a flat blue wedge with a square end that stopped short of the sea.
   Now it is the same water as the rest of the river (same colours, same ripples), it widens gently between sandy banks,
   and it melts into the shallows. */
(function(){
'use strict';
if(typeof d11Estuary!=='function'||typeof D11_EST==='undefined'){console.warn('river29: hooks missing');return}
/* where the land really ends: the map marks a river as river well out into the bay */
const pc=document.createElement('canvas').getContext('2d'),chan=(x,y)=>typeof CHAN_P!=='undefined'&&CHANNELS.some((c,i)=>{pc.lineWidth=c.w-10;return pc.isPointInStroke(CHAN_P[i],x,y)}),
 open=(x,y)=>chan(x,y)||!pc.isPointInPath(LAND_P,x,y);
/* the whole run of each mouth, from the open water up the river: the part that was cut off is put back on */
for(const E of D11_EST){const up=E.pts.map(p=>[p[0],p[1]]),R0=up[0];let sea=[];
 /* E.tail runs from the river's end to the join; a mouth at the sea carries on straight until it is in the water */
 let[x,y]=R0,hit=false;let run=open(x,y)?1:0,far=open(x,y)?0:-1;for(let k=1;k<=60;k++){x+=E.ox*10;y+=E.oy*10;sea.unshift([x,y]);if(open(x,y)){if(far<0)far=k*10;if(k*10>=far+E.w*.55){hit=true;break}}else far=-1}
 E.ch=hit&&chan(...sea[0]);if(!hit)sea=[];const P0=sea.concat(up),d=[0];for(let k=1;k<P0.length;k++)d.push(d[k-1]+hyp(P0[k][0]-P0[k-1][0],P0[k][1]-P0[k-1][1]));
 E.run=P0;E.rd=d;E.rl=d[d.length-1];E.cd=hit?E.w*.55:0;E.join=P0[0];E.jd=hyp(P0[0][0]-R0[0],P0[0][1]-R0[1]);const m=E.w*3+200;E.x0=Math.min(E.x0,P0[0][0]-m);E.y0=Math.min(E.y0,P0[0][1]-m);E.x1=Math.max(E.x1,P0[0][0]+m);E.y1=Math.max(E.y1,P0[0][1]+m)}
function ribbon(g,E,half){const P0=E.run,n=P0.length,A=[],B=[];for(let k=0;k<n;k++){const a=P0[Math.max(0,k-2)],b=P0[Math.min(n-1,k+2)],dx=b[0]-a[0],dy=b[1]-a[1],l=hyp(dx,dy)||1,h=half(E.rd[k]/E.rl);A.push([P0[k][0]-dy/l*h,P0[k][1]+dx/l*h]);B.push([P0[k][0]+dy/l*h,P0[k][1]-dx/l*h])}
 g.beginPath();A.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));for(let k=n-1;k>=0;k--)g.lineTo(B[k][0],B[k][1]);g.closePath()}
d11Estuary=function(g,x0,y0,w,h){for(const E of D11_EST){if(E.x1<x0||E.x0>x0+w||E.y1<y0||E.y0>y0+h)continue;const rw=E.w,P0=E.run,a=P0[0],z=P0[P0.length-1],det=Math.abs(g.getTransform().a)>.2;
  const G=(...st)=>{const q=g.createLinearGradient(a[0],a[1],z[0],z[1]);for(const[o,c]of st)q.addColorStop(o,c);return q},W=t=>rw/2*(1+.55*Math.pow(1-t,2.2));
  const edge=clamp(E.cd/E.rl,.03,.5);/* where the beach is, along the run */
  g.save();g.lineCap='round';g.lineJoin='round';
  /* a river that ends in a channel inside the land: the bit poking out into it becomes channel water */
  /* the old end of the river, poking out into the channel, was already covered by the caller */
  g.save();g.clip(LAND_P);
  /* sandy banks, thinning out into the river's own stony edge */
  g.fillStyle=G([0,E.ch?'rgba(224,206,160,0)':'rgba(224,206,160,1)'],[edge,E.ch?'rgba(224,206,160,0)':'rgba(224,206,160,1)'],[Math.min(.59,edge+.04),'rgba(222,205,160,1)'],[.6,'rgba(214,198,154,.85)'],[1,'rgba(190,180,150,0)']);ribbon(g,E,t=>W(t)+9+22*(1-t));g.fill();
  g.fillStyle=G([0,'rgba(120,108,76,0)'],[edge,'rgba(120,108,76,0)'],[edge+.05,'rgba(120,108,76,.35)'],[1,'rgba(40,60,45,.5)']);ribbon(g,E,t=>W(t)+3);g.fill();
  g.restore();
  /* the water: river blue all the way down, turning to the pale blue of the shallows at the beach */
  g.save();
  g.fillStyle=G([0,'rgba(84,196,214,0)'],[edge*.45,'rgba(78,188,210,.55)'],[edge,'rgba(66,172,204,1)'],[Math.min(.96,edge+.4),'rgba(42,141,182,1)'],[1,'rgba(42,141,182,0)']);ribbon(g,E,W);g.fill();
  g.fillStyle=G([0,'rgba(34,121,159,0)'],[Math.min(.9,edge+.12),'rgba(34,121,159,0)'],[Math.min(.95,edge+.45),'rgba(34,121,159,1)'],[1,'rgba(34,121,159,0)']);ribbon(g,E,t=>W(t)*.45);g.fill();
  if(det){g.globalAlpha=1;g.save();ribbon(g,E,W);g.clip();g.fillStyle=gpats(g).water;g.beginPath();ribbon(g,E,t=>W(t)*(t<edge*.6?.0:1));g.fill();
   /* ripples running out with the current */
   g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=1.7;g.beginPath();for(let k=2;k<P0.length-2;k++){const[x,y]=P0[k],q=P0[k+1],l=hyp(q[0]-x,q[1]-y)||1,dx=(q[0]-x)/l,dy=(q[1]-y)/l;for(let s=0;s<2;s++){if(h2(k,s,(rw|0)+951)>.55)continue;const o=(h2(k,s,(rw|0)+952)-.5)*rw*.8,L2=10+h2(k,s,953)*22;g.moveTo(x-dy*o,y+dx*o);g.lineTo(x-dy*o+dx*L2,y+dx*o+dy*L2)}}g.stroke();g.restore()}
  g.restore();
  /* a pale fan where the river runs out over the sand */
  if(E.ch||!E.cd){g.restore();continue}const c=[a[0]-E.ox*rw*.5,a[1]-E.oy*rw*.5],q=g.createRadialGradient(c[0],c[1],rw*.1,c[0],c[1],rw*.95);q.addColorStop(0,'rgba(92,196,214,.5)');q.addColorStop(1,'rgba(84,196,214,0)');g.fillStyle=q;g.beginPath();g.arc(c[0],c[1],rw*.95,0,TAU);g.fill();
  g.restore()}};
if(typeof CHUNKS!=='undefined'){CHUNKS.clear();if(typeof BJ!=='undefined')BJ.clear()}
console.log('river29: '+D11_EST.length+' mouths');
})();
