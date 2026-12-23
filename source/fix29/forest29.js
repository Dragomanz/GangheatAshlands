/* ================= forest29: a real forest canopy =================
   canopy16 drew every crown exactly on top of the same tree on the ground, so the forest looked flat. Now (with the small
   changes fix29.py makes inside canopy16):
   - the crowns stand above the ground and slide over it as you move, like the buildings do, with the bush left below
   - tall trees rise out of the forest: big crowns on long trunks, with their shadow on the forest floor
   Close to you the trees fade, so you can always see yourself. Crowns never stand on roads, rivers or buildings. */
(function(){
'use strict';
if(typeof canopyDraw!=='function'||typeof CANOPY==='undefined'||typeof CANOPY.lift==='undefined'){console.warn('forest29: hooks missing');return}
const S=CANOPY,COL=['#1f5a2c','#2a6a30','#1c4f28','#35742f','#437a33'];S.lift=.055;S.talls=0;
/* the tall trees of one square: [x, y, crown radius, height, kind, colour, variant] */
S.tall=function(x0,y0,CZ,ok){const out=[],G=128;for(let i=Math.floor(x0/G);i*G<x0+CZ;i++)for(let j=Math.floor(y0/G);j*G<y0+CZ;j++){const q=h2(i,j,971);if(q>.62)continue;const x=(i+.15+h2(i,j,972)*.7)*G,y=(j+.15+h2(i,j,973)*.7)*G;if(x<x0||x>=x0+CZ||y<y0||y>=y0+CZ)continue;
  const f=typeof bioF==='function'?bioF(x,y):tAt(x,y)&16?1:0;if(f<.4)continue;const r=30+h2(i,j,974)*20;let c=true;for(let a=0;a<8&&c;a++)if(tAt(x+Math.cos(a*.785)*r,y+Math.sin(a*.785)*r)&(2|8|64|128|16384|32768)||!(tAt(x,y)&1))c=false;if(!c||!ok(x,y,r))continue;
  const pine=h2(i,j,975)<.16;out.push([x,y,pine?r*.85:r,.1+h2(i,j,976)*.12,pine?'pine':'',pine?'#1f5a36':COL[Math.floor(h2(i,j,977)*5)],(i+j)&3])}return out};
const at=(x,y,k)=>[cam.x+(x-cam.x)*k,cam.y+(y-cam.y)*k];
let V=null;
/* shadows on the forest floor, under the crowns */
S.under=function(L,x0,y0,x1,y1){V=[];for(const A of L)for(const t of A){if(t[0]<x0-120||t[0]>x1+120||t[1]<y0-120||t[1]>y1+120)continue;const g=1+gz(t[0],t[1]);V.push([t,g,at(t[0],t[1],g),at(t[0],t[1],g+t[3])])}
 if(GFX.lite||!V.length)return;ctx.fillStyle='rgba(6,18,8,.3)';ctx.beginPath();for(const[t,,b]of V){const o=t[3]*190;ctx.moveTo(b[0]+o+t[2],b[1]+o*1.15);ctx.ellipse(b[0]+o,b[1]+o*1.15,t[2],t[2]*.86,.5,0,TAU)}ctx.fill()};
const _c=canopyDraw;window.canopyDraw=canopyDraw=function(){V=null;_c.apply(this,arguments);if(!V||!V.length)return;try{
 V.sort((a,b)=>a[0][3]-b[0][3]);S.talls=V.length;const t=P.car||P,m=at(t.x,t.y,1+gz(t.x,t.y)),R1=P.car?95:70,trunk=(cam.z||1)>.45;
 for(const[q,,b,c]of V){const r=q[2]*(1+q[3]),d=Math.hypot(c[0]-m[0],c[1]-m[1])-r*.6,a=clamp((d-R1*.35)/(R1*.9),.12,1);
  if(trunk){const dx=c[0]-b[0],dy=c[1]-b[1],l=Math.hypot(dx,dy);if(l>r*.35){const nx=-dy/l,ny=dx/l,w0=3.6+q[2]*.06,w1=w0*.6;ctx.globalAlpha=Math.max(a,.35);ctx.fillStyle='#5b4634';ctx.beginPath();ctx.moveTo(b[0]+nx*w0,b[1]+ny*w0);ctx.lineTo(c[0]+nx*w1,c[1]+ny*w1);ctx.lineTo(c[0]-nx*w1,c[1]-ny*w1);ctx.lineTo(b[0]-nx*w0,b[1]-ny*w0);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(214,190,158,.45)';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(b[0]+nx*w0*.4,b[1]+ny*w0*.4);ctx.lineTo(c[0]+nx*w1*.4,c[1]+ny*w1*.4);ctx.stroke()}}
  ctx.globalAlpha=a;ggStampTree(ctx,ggTreeSprite(q[4],q[5],36,q[6],2),c[0],c[1],r,0)}}catch(e){if(!S.e29){S.e29=1;console.warn('forest29',e)}}finally{ctx.globalAlpha=1}};
try{for(const c of COL)for(let v=0;v<4;v++)ggTreeSprite('',c,36,v,2);for(let v=0;v<4;v++)ggTreeSprite('pine','#1f5a36',36,v,2)}catch(e){}
S.reset();console.log('forest29: ready');
})();
