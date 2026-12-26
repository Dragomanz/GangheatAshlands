/* ===== ahead33: everything is painted before you see it, on slow computers too =====
   The ground, the roads, roofs, trees, cars and gardens are each painted once into a picture and copied from then on. How long that painting
   may take used to be counted in milliseconds after the start of the frame, so a slow computer, whose frame was already late, painted next to
   nothing: bare roads, missing lawns, flat roofs and round green blobs until it caught up, just as you got there. Now:
   - PT33 (in the page's own script) gives painting a share of each frame's length, so a slow computer paints as much a second as a fast one;
   - a square of road is finished in one copy instead of forty-five, which is most of the work gone and far less for the graphics chip to carry;
   - this part looks at where you are heading and paints what comes next, soonest first, and never more squares than fit in memory (on a big
     screen it used to throw away the ones it had just made). */
(()=>{'use strict';
if(typeof PT33==='undefined'||typeof bjRun!=='function')return;
const A=window.AHEAD33={err:0,n:0,on:true},oops=(w,e)=>{A.err++;if(A.err<4)console.warn('ahead33 '+w,e)};
/* how soon a rectangle comes into view, in seconds, at the present speed (0: it is in view) */
const v={x:0,y:0};
const soon=(x0,y0,x1,y1,R)=>{const nx=Math.max(x0,Math.min(cam.x,x1))-cam.x,ny=Math.max(y0,Math.min(cam.y,y1))-cam.y,d=Math.hypot(nx,ny),g=d-R;if(g<=0)return 0;return g/(170+Math.max(0,(nx*v.x+ny*v.y)/(d||1)))};
const seenR=()=>Math.hypot(vx1-vx0,vy1-vy0)*(TURN33.a?.36:.5);
window.aheadBake=function(i0,i1,j0,j1){try{
 if(state==='title'||WARM.on||P.room)return;const m=P.car||P;v.x=(m.vx||0)*.6+BJV.x*60*.4;v.y=(m.vy||0)*.6+BJV.y*60*.4;
 const R=seenR(),until=performance.now()+PT33.next(),all=[];let seen=0;
 const G=Math.ceil((R+900)/CH),ci=Math.floor(cam.x/CH),cj=Math.floor(cam.y/CH);
 for(let j=cj-G;j<=cj+G;j++)for(let i=ci-G;i<=ci+G;i++){if(i<0||j<0||i*CH>=WW||j*CH>=WH)continue;const t=soon(i*CH,j*CH,i*CH+CH,j*CH+CH,R);if(t<=0){seen++;continue}if(t<6)all.push([t,i,j])}
 all.sort((a,b)=>a[0]-b[0]);
 const caps=[tileCap(CHUNKS,Math.round(CH*CHS)),tileCap(RCH,Math.round(CH*RCS))].map(c=>Math.max(2,c-seen-2));let late=0;
 for(let q=0;q<all.length;q++){const[t,i,j]=all[q],k=i+','+j,a=q<caps[0]&&CHUNKS.get(k),b=q<caps[1]&&RCH.get(k);if(a)a.used=GT;if(b)b.used=GT;
  if(late)continue;if(performance.now()>until){late=1;continue}
  if(q<caps[0]&&!a){bjRun([bjNew('t',i,j)],until,400,1);A.n++}
  if(q<caps[1]&&!b&&performance.now()<until){const J=rjNew(i,j,until);if(J){bjRun([J],until,400,1);A.n++}}}
 if(!late)things(R,until)}catch(e){oops('ground',e)}};
/* roofs, trees, cars and gardens just outside the picture */
let turn=0;
function things(R,until){const now=()=>performance.now()<until;turn=(turn+1)%3;
 if(turn===0){PT33.free=1;try{for(const c of cars){if(!now())break;const T=TY[c.t];if(T&&!T.boat&&!T.fly&&!T.bike&&hyp(c.x-cam.x,c.y-cam.y)<R+900)ggCarSprite(c)}}finally{PT33.free=0}return}
 if(window.LOOK32&&LOOK32.on&&turn===1){gardens(R,until);if(!now())return}
 const X0=cam.x-R-420,X1=cam.x+R+420,Y0=cam.y-R-420,Y1=cam.y+R+420,lx=v.x*1.2,ly=v.y*1.2,i0=Math.max(0,Math.floor((X0+Math.min(0,lx))/RC)),i1=Math.floor((X1+Math.max(0,lx))/RC),j0=Math.max(0,Math.floor((Y0+Math.min(0,ly))/RC)),j1=Math.floor((Y1+Math.max(0,ly))/RC),L=[];
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const l=RGRID.get(j*RWC+i);if(l)for(const b of l)if((b.k==='b'||b.k==='pb'||b.k==='t')&&b._p33!==PT33.gen&&!b.indoor)L.push(b)}
 for(const b of L){if(!now())return;PT33.free=1;try{if(b.k==='t'){if(!b.fount&&!b.mount&&b.cr)tree(b)}else if(window.LOOK32&&LOOK32.on&&LOOK32.roof)LOOK32.roof(b);b._p33=PT33.gen}finally{PT33.free=0}}}
const tree=t=>{const kind=t.palm?'palm':t.kind,v=Math.floor(t.rot/TAU*4)&3,Rb=GGT_RB.find(b=>b>=t.cr)||22;ggTreeSprite(kind,t.c,Rb,v,3)};
function gardens(R,until){LOOK32.warm(cam.x+v.x*.8,cam.y+v.y*.8,R+500,()=>performance.now()<until)}
})();
