/* ================= pond33: ponds, swimming pools and farm dams are water =================
   They were only painted on the ground, so people and cars crossed them as if they were glass. They are shallow: you wade, with rings
   spreading round you, and a car ploughs through slowly in its own spray. Rivers, lakes and the sea are deep, as before. */
(function(){
'use strict';
if(typeof ggGround!=='function'||typeof decor==='undefined'){console.warn('pond33: hooks missing');return}
const FIX=[];/* [x,y,rx,ry]: the station's dams, the mine's pond, the pond in the rose garden at Ashby */
try{for(const p of window.BIG24&&BIG24.places||[]){for(const[x,y,r]of p.dams||[])FIX.push([x,y,r*.96,r*.77]);const t=p.tail;if(t&&t.w)FIX.push([t.x+t.w*.18,t.y+t.h*.12,t.w*.24,t.h*.24])}const a=window.PLACES32&&PLACES32.by.ashby;if(a)FIX.push([a.x-234,a.y-2,27,27])}catch(e){console.warn('pond33',e)}
let L=[],next=-1e9;
const near=()=>{L=[];for(const d of decor)if((d.t==='pond'||d.t==='pool'&&d.w>=20&&d.h>=20)&&Math.abs(d.x-cam.x)<1700&&Math.abs(d.y-cam.y)<1700)L.push(d.t==='pond'?[d.x,d.y,d.r*.97,d.r*.97]:[d.x,d.y,d.w,d.h,1]);for(const f of FIX)if(Math.abs(f[0]-cam.x)<2200&&Math.abs(f[1]-cam.y)<2200)L.push(f)};
/* the small dams in the paddocks are painted from a grid (d11Paddocks): the same sums say where they are */
const dam=(x,y)=>{const S=260,i=Math.floor(x/S),j=Math.floor(y/S);if(h2(i,j,611)>=.07)return false;const cx=i*S+S/2,cy=j*S+S/2,t=tAt(cx,cy);if((t&33)!==33||t&(16|64|128|2|512))return false;
 const dx=x-cx-(h2(i,j,612)-.5)*80,dy=y-cy-(h2(i,j,613)-.5)*80,r=33+h2(i,j,614)*20,a=h2(i,j,615)*3,u=dx*Math.cos(a)+dy*Math.sin(a),v=-dx*Math.sin(a)+dy*Math.cos(a);if(u*u/(r*r)+v*v/(r*r*.64)>1)return false;
 for(const[p,q]of[[-120,-120],[120,-120],[-120,120],[120,120]]){const k=tAt(cx+p,cy+q);if(!(k&1)||k&2)return false}return typeof field32!=='function'||field32(i,j)};
const wade=window.WADE33=(x,y)=>{for(const d of L)if(d[4]?x>d[0]&&x<d[0]+d[2]&&y>d[1]&&y<d[1]+d[3]:(x-d[0])**2/(d[2]*d[2])+(y-d[1])**2/(d[3]*d[3])<1)return true;return(tAt(x,y)&33)===33&&dam(x,y)};
{const _g=ggGround;ggGround=function(x,y){const f=_g(x,y);return wade(x,y)?f*.55:f}}
const ring=(q,dt,every)=>{const s=q.w33=(q.w33||0)-dt;if(s<=0){q.w33=every;part(q.x,q.y,0,0,.75,9,'#fff','ripple')}};
function step(dt){if(GT>next||GT<next-5){next=GT+.6;near()}
 if(P.alive&&!P.car&&!P.room){const w=wade(P.x,P.y);if(w){if(!P.wet33){splash(P.x,P.y,5);sfx('splash',.35)}if(hyp(P.vx||0,P.vy||0)>14)ring(P,dt,.3)}P.wet33=w}
 for(const p of peds){if(p.rm||p.room||Math.abs(p.x-cam.x)>900||Math.abs(p.y-cam.y)>700||hyp(p.vx||0,p.vy||0)<8)continue;if(wade(p.x,p.y))ring(p,dt,.45)}
 for(const c of cars){const T=TY[c.t];if(c.rm||T.boat||T.train||c.air>0||(c.alt||0)>.02||c.sink!==undefined||Math.abs(c.x-cam.x)>1500||Math.abs(c.y-cam.y)>1500)continue;const w=wade(c.x,c.y);
  if(w){const sp=hyp(c.vx,c.vy),k=Math.exp(-dt*1.7);if(!c.wet33&&sp>90){splash(c.x,c.y,Math.min(16,sp/16));sfx('splash',vol(c.x,c.y)*Math.min(.8,sp/320))}c.vx*=k;c.vy*=k;
   if(sp>24&&Math.random()<Math.min(1,sp/130)){const s=Math.random()<.5?1:-1,ca=Math.cos(c.a),sa=Math.sin(c.a),f=c.l*.3;part(c.x+ca*f-sa*s*c.w*.5,c.y+sa*f+ca*s*c.w*.5,-sa*s*R(30,90)+c.vx*.25,ca*s*R(30,90)+c.vy*.25,R(.3,.6),R(2.5,5),'#e8f8ff','foam')}if(sp>12)ring(c,dt,.4)}
  c.wet33=w}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);if(state==='play'&&!paused&&!TALK.on&&!CUT.on)try{step(dt)}catch(e){if(!step.bad){step.bad=1;console.warn('pond33',e)}}return r}}
})();
