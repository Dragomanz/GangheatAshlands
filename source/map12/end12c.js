/* ================= 1.2x preview, stage c =================
   - fitted city buildings (drawPolyB) stand on the raised ground like the boxy ones
   - landmarks: a note the first time you reach each one, their names on the big map, and no frostbite on desert rock
   - the eleven missions the bot could not beat on the bigger map are a little easier */
(function(){
if(typeof drawPolyB==='function'){const _f=drawPolyB;window.drawPolyB=function(b){const on=zIn(b.cx,b.cy);try{return _f.apply(this,arguments)}finally{zOut(on)}}}
const L=typeof LMK!=='undefined'?LMK:[];
if(L.length){
 const _u=eggsUpd;eggsUpd=function(dt){_u.apply(this,arguments);try{if(state!=='play'||!P.alive||P.room)return;for(const m of L){if(m.seen)continue;if(Math.abs(P.x-m.x)<m.R+260&&hyp(P.x-m.x,P.y-m.y)<m.R+260){m.seen=true;toast(m.msg,'#f3d9b0')}}}catch(e){}};
 if(typeof pmapDraw==='function'){const _p=pmapDraw;pmapDraw=function(mp){_p(mp);try{ctx.font='600 11px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';for(const m of L){const[a,b]=mp(m.x,m.y);otext(m.n,a,b+(m.k==='stack'?14:0),'#f6e2c0',3)}}catch(e){}}}
 /* the sea stacks stand in the water, which is drawn over the ground tiles, so they are drawn live on top of it */
 const ST=[];for(const m of L)if(m.k==='stack')for(const q of m.parts)ST.push(q);
 if(ST.length&&typeof window.lmStack==='function'){const _g=eggsDrawGround;eggsDrawGround=function(){_g.apply(this,arguments);try{if(P.room)return;for(const q of ST)if(vis(q.x,q.y,q.r*1.5))window.lmStack(ctx,q,true)}catch(e){}}}
 if(ST.length&&typeof pmapDraw==='function'){const _p2=pmapDraw;pmapDraw=function(mp){try{ctx.fillStyle='#e8d3a0';for(const q of ST){const[a,b]=mp(q.x,q.y);ctx.beginPath();ctx.arc(a,b,1.6,0,TAU);ctx.fill()}}catch(e){}_p2(mp)}}
 const _ca=coldAt;coldAt=function(x,y){for(const m of L)if(m.k!=='spire'&&Math.abs(x-m.x)<m.R+400&&hyp(x-m.x,y-m.y)<m.R+400)return 0;return _ca(x,y)};
}
const EASE=new Set(['Static','Tram Lines','Blackwater','Iron Crown','The Pit','The Convoy','Harbour Lights','The Big Boss','Road Train','Wiretap','The Books']);
const K={time:1.3,eN:.75,eHp:.8,eAcc:.8,crime:.8,lose:.85,cops:.8,dmg:.7,race:.92};
const miss=[...EASE].filter(n=>!MIS.some(m=>m.n===n));if(miss.length)console.warn('ease12c: no mission named',miss.join(', '));
const base=()=>DIFFS[DIFFK]||DIFFS.normal;
const _s=startMission;startMission=function(){const m=MIS[M.idx];if(m&&EASE.has(m.n)){const b=base(),e={...b};for(const k in K)e[k]=b[k]*K[k];DIFF=e;M.eased=1}else if(M.eased){DIFF=base();M.eased=0}return _s.apply(this,arguments)};
const _c=cleanup;cleanup=function(){const r=_c.apply(this,arguments);if(M.eased){DIFF=base();M.eased=0}return r};
const _sd=setDiff;setDiff=function(k){_sd.apply(this,arguments);if(M.eased&&M.act){const b=base(),e={...b};for(const q in K)e[q]=b[q]*K[q];DIFF=e}};
/* while one of them runs: its clock ticks a quarter slower, the vehicle you look after (the escort, your boat, the
   mine truck) and the car you drive take less damage */
const _up=update;update=function(rdt){const on=!!(M.eased&&M.act&&state==='play');let t0,r0,h0,c0,ch0;
 if(on){t0=M.timer;r0=M.ref;h0=r0?r0.hp:0;c0=P.car;ch0=c0?c0.hp:0}
 const res=_up.apply(this,arguments);
 if(on&&M.eased){try{if(typeof t0==='number'&&typeof M.timer==='number'&&M.timer<t0&&t0-M.timer<.5)M.timer+=(t0-M.timer)*.25;
  if(r0&&M.ref===r0&&!r0.dead&&r0.hp<h0)r0.hp+=(h0-r0.hp)*.35;
  if(c0&&c0!==r0&&P.car===c0&&!c0.dead&&c0.hp<ch0)c0.hp+=(ch0-c0.hp)*.25}catch(e){}}
 return res};
console.log('stage12c: landmarks',L.length,'eased missions',EASE.size-miss.length);
})();
