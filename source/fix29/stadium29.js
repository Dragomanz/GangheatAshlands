/* ================= stadium29: proper stadiums =================
   Four sloping stands with rows of coloured seats and a crowd, a steel roof over the back rows, glazed outer walls,
   floodlight towers in the corners, a scoreboard, and a marked pitch with goals and advertising boards.
   The walls you bump into are exactly where they were. */
(function(){
'use strict';
if(typeof drawB!=='function'||typeof SUPERS==='undefined'||typeof drawDecor!=='function'){console.warn('stadium29: hooks missing');return}
const TEAM={chc:['#c8102e','#8f0a20','#f4f1ea'],dud:['#1d4e89','#143a68','#ffc93c'],pso:['#0e8f86','#0a6a64','#ff7b39']},H=.15;
const list=SUPERS.filter(S=>S.kind==='stadium');
function tag(){for(const S of list){if(S.s29)continue;const bs=buildings.filter(b=>b.k==='b'&&!b.indoor&&b.x>=S.x-1&&b.y>=S.y-1&&b.x+b.w<=S.x+S.w+1&&b.y+b.h<=S.y+S.h+1);if(bs.length<4)continue;
  const cx=S.x+S.w/2,cy=S.y+S.h/2,col=TEAM[S.C.id]||TEAM.chc;S.s29=1;
  for(const b of bs){const hz=b.w>b.h;b.std=hz?(b.y+b.h/2<cy?'n':'s'):(b.x+b.w/2<cx?'w':'e');b.stc=col;b.hf=H;b.acs=[];b.roof='#dfe3e8';const L=hz?b.w:b.h,n=Math.round(L*.75),cr=[];
   for(let k=0;k<n;k++)cr.push([h2(k,b.x|0,961),(Math.floor(h2(k,b.y|0,962)*7)+.5)/7,['#f4f1ea','#ffd23f','#2a2a33',col[0],col[2],'#e3ad7c','#7fb2ff'][Math.floor(h2(k,b.x|0,963)*7)]]);b.crowd=cr;b.nm=b.label;b.label=''}
  /* the name goes on the first long stand */
  const long=bs.filter(b=>Math.max(b.w,b.h)===Math.max(...bs.map(q=>Math.max(q.w,q.h)))),nm=(bs.find(b=>b.nm)||{}).nm||'STADIUM';for(const b of bs)b.nm='';long[0].nm=nm;if(long[1])long[1].board=1;
  for(const d of decor)if(d.t==='field'&&d.x>=S.x&&d.y>=S.y&&d.x<S.x+S.w&&d.y<S.y+S.h)d.std=col}
 try{if(typeof RCH!=='undefined')for(const S of list)if(S.s29===1){S.s29=2;for(const k of[...RCH.keys()]){const[i,j]=k.split(',').map(Number);if(S.x<(i+1)*CH&&S.x+S.w>i*CH&&S.y<(j+1)*CH&&S.y+S.h>j*CH)RCH.delete(k)}}}catch(e){}}
{const _g=genSuper;genSuper=function(S){const r=_g.apply(this,arguments);if(S.kind==='stadium')try{tag()}catch(e){console.warn('stadium29',e)}return r}}
try{tag()}catch(e){console.warn('stadium29',e)}
/* a point in a stand: u along it, v from the outer wall (0) to the pitch (1), z its height */
function mk(b){const s=b.std,cx=cam.x,cy=cam.y;return(u,v,z)=>{let x,y;if(s==='n'){x=b.x+b.w*u;y=b.y+b.h*v}else if(s==='s'){x=b.x+b.w*u;y=b.y+b.h*(1-v)}else if(s==='w'){x=b.x+b.w*v;y=b.y+b.h*u}else{x=b.x+b.w*(1-v);y=b.y+b.h*u}const k=1+z;return[cx+(x-cx)*k,cy+(y-cy)*k]}}
const poly=(...p)=>{ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath()};
function stand(b){const p=mk(b),s=b.std,[c0,c1,c2]=b.stc,night=dark>.18,hz=s==='n'||s==='s',L=hz?b.w:b.h,N=7,lite=GFX.lite,zi=v=>.014+(H*.82-.014)*(1-v);
 ctx.save();ctx.lineJoin='round';
 /* end walls */
 const mid=hz?cam.x:cam.y,e0=hz?b.x:b.y,e1=e0+L;for(const u of[0,1])if(u?mid>e1:mid<e0){ctx.fillStyle='#8b919a';poly(p(u,0,0),p(u,0,H),p(u,1,.014),p(u,1,0));ctx.fill()}
 /* the low wall by the pitch */
 const inF=s==='n'?cam.y>b.y+b.h:s==='s'?cam.y<b.y:s==='w'?cam.x>b.x+b.w:cam.x<b.x;if(inF){ctx.fillStyle=c1;poly(p(0,1,0),p(1,1,0),p(1,1,.014),p(0,1,.014));ctx.fill()}
 /* rows of seats, climbing away from the pitch */
 for(let k=N-1;k>=0;k--){const v1=(k+1)/N,v0=k/N;ctx.fillStyle=k%2?c0:c1;poly(p(0,v1,zi(v1)),p(1,v1,zi(v1)),p(1,v0,zi(v0)),p(0,v0,zi(v0)));ctx.fill()}
 ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=1;ctx.beginPath();for(let k=1;k<N;k++){const a=p(0,k/N,zi(k/N)),q=p(1,k/N,zi(k/N));ctx.moveTo(a[0],a[1]);ctx.lineTo(q[0],q[1])}ctx.stroke();
 /* aisles */
 const na=Math.max(3,Math.round(L/62));ctx.strokeStyle='rgba(225,228,232,.75)';ctx.lineWidth=3;ctx.beginPath();for(let k=1;k<na;k++){const a=p(k/na,1,zi(1)),q=p(k/na,0,zi(0));ctx.moveTo(a[0],a[1]);ctx.lineTo(q[0],q[1])}ctx.stroke();
 if(!lite){const by={};for(const[u,v,c]of b.crowd)(by[c]=by[c]||[]).push(p(.006+u*.988,v,zi(v)));for(const c in by){ctx.fillStyle=c;ctx.beginPath();for(const q of by[c])ctx.rect(q[0]-1.5,q[1]-1.5,3,3);ctx.fill()}}
 /* outer wall: concrete, a team stripe and a band of glass, seen only from outside */
 const outF=s==='n'?cam.y<b.y:s==='s'?cam.y>b.y+b.h:s==='w'?cam.x<b.x:cam.x>b.x+b.w;
 if(outF){for(const[z0,z1,c]of[[0,.3,'#a7adb5'],[.3,.62,night?'#f0cf8a':'#5f7f98'],[.62,.8,c0],[.8,1.12,'#c5cad1']]){ctx.fillStyle=c;poly(p(0,0,H*z0),p(1,0,H*z0),p(1,0,H*z1),p(0,0,H*z1));ctx.fill()}
  ctx.strokeStyle='rgba(30,34,42,.4)';ctx.lineWidth=2;ctx.beginPath();const n=Math.round(L/26);for(let k=0;k<=n;k++){const a=p(k/n,0,0),q=p(k/n,0,H*1.12);ctx.moveTo(a[0],a[1]);ctx.lineTo(q[0],q[1])}ctx.stroke()}
 /* the roof: its shade on the seats, then the sheet and its steel ribs */
 const rv=.5,rz=H*1.12;ctx.fillStyle='rgba(0,0,0,.25)';poly(p(0,0,zi(0)),p(1,0,zi(0)),p(1,rv+.14,zi(rv)),p(0,rv+.14,zi(rv)));ctx.fill();
 ctx.fillStyle='#d3d8de';poly(p(0,0,rz),p(1,0,rz),p(1,rv,rz*1.04),p(0,rv,rz*1.04));ctx.fill();ctx.fillStyle='rgba(255,255,255,.45)';poly(p(0,.06,rz),p(1,.06,rz),p(1,.2,rz),p(0,.2,rz));ctx.fill();
 ctx.strokeStyle='rgba(90,98,110,.55)';ctx.lineWidth=2;ctx.beginPath();const nr=Math.round(L/40);for(let k=0;k<=nr;k++){const a=p(k/nr,0,rz),q=p(k/nr,rv+.05,rz*1.05);ctx.moveTo(a[0],a[1]);ctx.lineTo(q[0],q[1])}ctx.stroke();
 {const a=p(0,rv,rz*1.04),q=p(1,rv,rz*1.04);ctx.strokeStyle=c0;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();if(night){ctx.strokeStyle=`rgba(255,244,205,${Math.min(.9,dark*1.3)})`;ctx.lineWidth=2;ctx.stroke()}}
 if(b.nm){const m=p(.5,.26,rz);ctx.translate(m[0],m[1]);if(!hz)ctx.rotate(s==='w'?-PI/2:PI/2);label(b.nm,0,0,Math.min(20,L/14),'#ffffff');}
 ctx.restore();
 if(b.board){/* scoreboard on the far stand */const a=p(.4,.55,H*1.5),q=p(.6,.55,H*1.5),d=p(.6,.3,H*1.9),e=p(.4,.3,H*1.9);ctx.fillStyle='#12161d';poly(a,q,d,e);ctx.fill();ctx.strokeStyle='#5a6270';ctx.lineWidth=2;ctx.stroke();const x=(a[0]+d[0])/2,y=(a[1]+d[1])/2;ctx.save();ctx.translate(x,y);if(!hz)ctx.rotate(PI/2);label('HOME 2 : 1 AWAY',0,0,9,'#ffd23f');ctx.restore()}
 /* a floodlight tower at each end of the top and bottom stands */
 if(hz)for(const u of[-34/L,1+34/L]){const f=p(u,.3,0),t=p(u,.3,.36);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(f[0]+5,f[1]+5,10,8,0,0,TAU);ctx.fill();ctx.strokeStyle='#767d88';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(f[0],f[1]);ctx.lineTo(t[0],t[1]);ctx.stroke();ctx.strokeStyle='#aab1bb';ctx.lineWidth=2;ctx.stroke();ctx.lineCap='butt';
  ctx.fillStyle='#454b55';ctx.fillRect(t[0]-17,t[1]-10,34,20);ctx.fillStyle=night?'#fffbe6':'#dfe8f0';for(let i=0;i<4;i++)for(let j=0;j<2;j++)ctx.fillRect(t[0]-14.5+i*7.6,t[1]-7+j*8,5.6,5.6);
  if(night){const g=ctx.createRadialGradient(t[0],t[1],4,t[0],t[1],80);g.addColorStop(0,`rgba(255,248,215,${Math.min(.5,dark*.8)})`);g.addColorStop(1,'rgba(255,248,215,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(t[0],t[1],80,0,TAU);ctx.fill()}}}
{const _d=drawB;drawB=function(b){if(b.std){stand(b);return}return _d.apply(this,arguments)}}
/* the pitch */
function pitch(d){const x=d.x,y=d.y,w=d.w,h=d.h,[c0,,c2]=d.std,L=Math.max(w,h),B=Math.min(w,h);ctx.save();ctx.translate(x+w/2,y+h/2);if(d.vt)ctx.rotate(PI/2);const X=-L/2,Y=-B/2;
 ctx.fillStyle='#3f8438';ctx.fillRect(X-10,Y-10,L+20,B+20);for(let k=0;k<14;k++){ctx.fillStyle=k%2?'#4c9a42':'#57a84c';ctx.fillRect(X+k*L/14,Y,L/14+.5,B)}
 ctx.fillStyle='rgba(255,255,255,.045)';for(let k=0;k<5;k+=2)ctx.fillRect(X,Y+k*B/5,L,B/5);
 const m=9,l=X+m,t=Y+m,W2=L-2*m,H2=B-2*m;ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2.4;ctx.strokeRect(l,t,W2,H2);ctx.beginPath();ctx.moveTo(0,t);ctx.lineTo(0,t+H2);ctx.moveTo(B*.17,0);ctx.arc(0,0,B*.17,0,TAU);ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,3,0,TAU);ctx.fill();
 for(const s of[-1,1]){const e=s*(W2/2),bx=W2*.15,sx=W2*.055;ctx.strokeRect(Math.min(e,e-s*bx),-H2*.3,bx,H2*.6);ctx.strokeRect(Math.min(e,e-s*sx),-H2*.14,sx,H2*.28);ctx.beginPath();ctx.arc(e-s*W2*.105,0,2.4,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(e-s*W2*.105,0,B*.17,s>0?PI-.95:-.95,s>0?PI+.95:.95);ctx.save();ctx.beginPath();ctx.rect(s>0?-L/2:e+bx,Y,s>0?L/2+e-bx:L,B);ctx.clip();ctx.beginPath();ctx.arc(e-s*W2*.105,0,B*.17,0,TAU);ctx.stroke();ctx.restore();
  for(const q of[-1,1]){ctx.beginPath();ctx.arc(e,q*H2/2,7,0,TAU);ctx.save();ctx.beginPath();ctx.rect(l,t,W2,H2);ctx.clip();ctx.beginPath();ctx.arc(e,q*H2/2,7,0,TAU);ctx.stroke();ctx.restore()}
  /* goal with its net */
  const gw=H2*.075,gd=8;ctx.fillStyle='rgba(255,255,255,.28)';ctx.fillRect(Math.min(e,e+s*gd),-gw,gd,gw*2);ctx.lineWidth=3;ctx.strokeStyle='#fff';ctx.beginPath();ctx.moveTo(e+s*gd,-gw);ctx.lineTo(e,-gw);ctx.moveTo(e+s*gd,gw);ctx.lineTo(e,gw);ctx.moveTo(e,-gw);ctx.lineTo(e,gw);ctx.stroke();ctx.lineWidth=2.4;ctx.strokeStyle='rgba(255,255,255,.9)'}
 /* advertising boards round the edge */
 const ad=[c0,'#f4f1ea','#1b2430',c2,'#2a8db6'];let k=0;for(const yy of[Y-9,Y+B+4])for(let u=X;u<X+L-4;u+=L/9){ctx.fillStyle=ad[k++%5];ctx.fillRect(u+2,yy,L/9-4,5)}
 ctx.restore()}
{const _d=drawDecor;drawDecor=function(d){if(d.std&&d.t==='field'){pitch(d);return}return _d.apply(this,arguments)}}
/* at night the floodlights light the pitch: the darkness is thinned out over it, more and more towards the middle */
window.stadHole29=function(g,x,y,w,h){let any=false;for(const S of list){if(!S.s29||S.x>x+w||S.x+S.w<x||S.y>y+h||S.y+S.h<y)continue;any=true;if(!g)break;g.fillStyle='rgba(0,0,0,.2)';for(let k=0,m=Math.min(S.w,S.h)*.3;k<=9;k++){const o=m*k/9-14;g.fillRect(S.x+o,S.y+o,S.w-2*o,S.h-2*o)}}return any};
console.log('stadium29: '+list.length+' stadiums');
})();
