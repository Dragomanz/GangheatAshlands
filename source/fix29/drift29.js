/* ================= drift29: the Stinger drifts =================
   Hold the handbrake (X, or the DRIFT button on a phone) and turn: the tail steps out from a much lower speed than in other cars,
   it keeps its speed through the slide, and when you let go it shoots out of the corner. The longer the slide, the bigger
   the boost. The playtest bot drives it as before. */
(function(){
'use strict';
if(typeof ggCar!=='function'||!TY.sports){console.warn('drift29: hooks missing');return}
const coarse=()=>typeof TOUCH!=='undefined'&&TOUCH;let tip=false;
const _g=ggCar;ggCar=function(c,dt){if(c.t!=='sports'||c!==P.car||typeof PB!=='undefined'&&PB.on||c.dead||c.flat)return _g.apply(this,arguments);
 const v0=hyp(c.vx,c.vy),st=c.steer||0,was=!!c.drift,want=c.hand;
 if(!was&&want&&v0>95&&c.spd>70&&Math.abs(st)>.25&&GT-(c.ggT??-9)<.4){c.dd=Math.sign(st);c.sw=c.dd*Math.max(.56,Math.abs(c.sw||0));c.drift=true;c.av=(c.av||0)+c.dd*1.5;c.dT=0;c.dScore=0;c.stg=0}
 /* let go of the brake and the wheel, and the car swings back in line */
 if(c.drift&&!c.hand&&Math.abs(st)<.2&&v0>40){let d=c.a-Math.atan2(c.vy,c.vx);d=Math.atan2(Math.sin(d),Math.cos(d));const m=clamp(d,-4.5*dt,4.5*dt),cs=Math.cos(m),sn=Math.sin(m),x=c.vx*cs-c.vy*sn;c.vy=c.vx*sn+c.vy*cs;c.vx=x;c.av=(c.av||0)*Math.max(0,1-dt*7);if(Math.abs(d)<.12){c.drift=false;ggDriftEnd(c)}}
 const r=_g.apply(this,arguments),v1=hyp(c.vx,c.vy);
 if(c.drift){c.stg=(c.stg||0)+dt;c.bst=0;
  /* most of the speed a slide would scrub off is kept */
  if(v1>40&&v1<v0&&v0-v1<v0*.2&&(c.thr||0)>=0){const k=(v0-(v0-v1)*.3)/v1;c.vx*=k;c.vy*=k}
  if(c.stg>.5&&(c.surf===0||c.snow)&&Math.random()<dt*50){const s=Math.random()<.5?1:-1,fx=Math.cos(c.a),fy=Math.sin(c.a);part(c.x-fx*c.l*.42-fy*s*c.w*.45,c.y-fy*c.l*.42+fx*s*c.w*.45,-c.vx*.12+R(-20,20),-c.vy*.12+R(-20,20),R(.7,1.5),R(9,16),c.stg>1.6?'#ffd9b0':'#f2f2f2','dust')}}
 else if(was){if((c.stg||0)>.6&&v1>90&&(c.thr||0)>=0&&v1>v0*.8){c.bst=Math.min(1.3,.35+c.stg*.35);sfx('whoosh',.55)}c.stg=0}
 if(c.bst>0){c.bst-=dt;if(c.hand||(c.thr||0)<0)c.bst=0;else{const fx=Math.cos(c.a),fy=Math.sin(c.a),lim=TY.sports.max*1.15;if(v1<lim){c.vx+=fx*460*dt;c.vy+=fy*460*dt}
  if(Math.random()<dt*60)part(c.x-fx*(c.l/2+4),c.y-fy*(c.l/2+4),-fx*110+R(-18,18),-fy*110+R(-18,18),.2,R(3,6),pick(['#ffb347','#ffffff','#ff6b3d']),'fire')}}
 return r};
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);if(!tip&&state==='play'&&P.car&&P.car.t==='sports'&&!TALK.on&&!CUT.on&&!(typeof PB!=='undefined'&&PB.on)){tip=true;toast(coarse()?'The Stinger drifts: hold DRIFT and turn, then let go for a boost':'The Stinger drifts: hold X and turn, then let go for a boost','#ffc93c')}return r}}
console.log('drift29: ready');
})();
