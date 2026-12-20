/* ===== perf16: version 1.6, smoother at speed =====
   - the ground and road squares ahead of you are painted before you reach them. The old "spare time" step only ran
     when the frame was still under 2.5 ms, which in play it almost never was, so at speed you drove onto squares that
     weren't painted yet. Now each frame gives the squares ahead their own small slice (more when you're going fast),
     and at high speed it looks two squares ahead, in the direction you're heading.
   - a square that still isn't ready shows the overview map with a fine ground grain over it, so it reads as ground
     rather than a blurry smear for the moment it takes to paint.
   Hooks: geo12_patch.py calls aheadBake() from drawRoads() and standinGrain() after the raised ground. */
(function(){
if(typeof bjRun!=='function'||typeof CHUNKS==='undefined'||typeof RCH==='undefined'){console.warn('perf16: hooks missing');return}
const PF={n:0,ms:0,grain:null};window.PERF16=PF;
window.aheadBake=function(i0,i1,j0,j1){try{if(state==='title'||(typeof WARM!=='undefined'&&WARM.on))return;
 const t0=performance.now();if(t0-BAKE0>11)return;
 const sp=Math.hypot(BJV.x,BJV.y),fast=sp>5,until=t0+(fast?5.5:2),rings=sp>8?2:1;
 const dx=sp>.5?BJV.x/sp:0,dy=sp>.5?BJV.y/sp:0,cx=(i0+i1)/2,cy=(j0+j1)/2,cand=[];
 for(let j=j0-rings;j<=j1+rings;j++)for(let i=i0-rings;i<=i1+rings;i++){if(i>=i0&&i<=i1&&j>=j0&&j<=j1)continue;if(i<0||j<0||i*CH>=WW||j*CH>=WH)continue;
  const ox=i-cx,oy=j-cy,fw=ox*dx+oy*dy;if(sp>.5&&fw<0)continue;const far=Math.max(Math.abs(i<i0?i0-i:i-i1),Math.abs(j<j0?j0-j:j-j1));if(far>1&&fw<=0)continue;
  cand.push([fw*2-Math.hypot(ox,oy)*.5,i,j])}
 cand.sort((a,b)=>b[0]-a[0]);let n=0;
 for(let q=0;q<cand.length&&q<8;q++){const[,i,j]=cand[q],k=i+','+j;if(performance.now()>until-.6)break;
  if(!CHUNKS.has(k)){bjRun([bjNew('t',i,j)],until,8);n++}
  if(performance.now()>until-.6)break;
  if(!RCH.has(k)){const J=rjNew(i,j,until);if(J){bjRun([J],until,8);n++}}}
 PF.n+=n;PF.ms+=performance.now()-t0}catch(e){if(!PF.err){PF.err=1;console.warn('perf16 ahead',e)}}};
/* a fine, colourless ground grain laid over a square that is still being painted */
function grain(){if(PF.grain!==null)return PF.grain;try{const n=256,cv=document.createElement('canvas');cv.width=cv.height=n;const g=cv.getContext('2d');
 g.fillStyle='rgb(128,128,128)';g.fillRect(0,0,n,n);for(let i=0;i<5200;i++){const x=h2(i,1,991)*n,y=h2(i,2,991)*n,v=Math.round(128+(h2(i,3,991)-.5)*80),r=.5+h2(i,4,991)*1.1;g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
 for(let i=0;i<900;i++){const x=h2(i,5,991)*n,y=h2(i,6,991)*n,a=h2(i,7,991)*TAU,l=3+h2(i,8,991)*7,v=h2(i,9,991)<.5?96:160;g.strokeStyle=`rgb(${v},${v},${v})`;g.lineWidth=.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
 PF.grain=ctx.createPattern(cv,'repeat')}catch(e){PF.grain=false}return PF.grain}
/* after the ground, the raised ground and the roads are down: grain over every square on screen that isn't painted yet */
window.standinGrain=function(){if(P.room)return;const i0=Math.floor(vx0/CH),i1=Math.floor(vx1/CH),j0=Math.floor(vy0/CH),j1=Math.floor(vy1/CH);let p=null;
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){if(i<0||j<0||i*CH>=WW||j*CH>=WH||CHUNKS.has(i+','+j))continue;if(!p){p=grain();if(!p)return;ctx.save();ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.45;ctx.fillStyle=p}
  const x=Math.max(i*CH,vx0-20),y=Math.max(j*CH,vy0-20),x1=Math.min(i*CH+CH,vx1+20),y1=Math.min(j*CH+CH,vy1+20);ctx.save();ctx.beginPath();ctx.rect(x,y,x1-x,y1-y);ctx.translate(i*CH,j*CH);ctx.fill();ctx.restore()}
 if(p)ctx.restore()};
/* which of a raised cell's four sides touch another raised cell: only those sides get the overlap that hides seams */
const CM={L:null,n:-1,set:new Set(),out:[0,0,0,0]};
window.ggCellMargins=function(q,m){const L=typeof GGHC!=='undefined'?GGHC:null;if(!L)return[m,m,m,m];
 if(CM.L!==L||CM.n!==L.length||CM.f!==GT){CM.L=L;CM.n=L.length;CM.f=GT;CM.set.clear();for(const c of L)CM.set.add(c.i*100003+c.j)}
 const S=CM.set,k=(i,j)=>S.has(i*100003+j),o=CM.out;o[0]=k(q.i-1,q.j)?m:.3;o[1]=k(q.i,q.j-1)?m:.3;o[2]=k(q.i+1,q.j)?m:.3;o[3]=k(q.i,q.j+1)?m:.3;return o};
console.log('perf16: ready');
})();
