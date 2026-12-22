/* ================= free28: real free roam between missions =================
   The clock runs at its normal speed between missions (a day is six minutes). Nothing hurries it to dark any more.
   After a mission the objective bar, the arrow and the GPS line to the next giver go away until that giver rings:
   - a job that has to be done after dark: they ring once night has fallen by itself
   - any other job: they ring after a minute's roaming, or you can walk up to them sooner
   The playtest bot isn't roaming, so it keeps the old quick wait and goes straight from mission to mission. */
(function(){
'use strict';
if(typeof a2nightGate!=='function'||typeof objText!=='function'||typeof MIS==='undefined'){console.warn('free28: hooks missing');return}
const ROAM=60,F={i:-1,called:true,t:0,due:false,tt:0,wt:false};window.FREE28=F;
const bot=()=>typeof PB!=='undefined'&&PB.on,busy=()=>!!(JOB||(window.SJOBS&&SJOBS.cur));
/* dark enough: from nightfall to just before dawn. The one job set at first light keeps its own time */
const isNight=f=>{if(f<.5)return a2nightReady(f);const t=a2tod();return t>=.88||t<.2};
const waiting=()=>!bot()&&!M.act&&M.idx<MIS.length&&!MIS[M.idx].auto&&F.i===M.idx&&!F.called;
F.waiting=waiting;
const _gate=a2nightGate;
a2nightGate=function(dt){if(bot())return _gate.apply(this,arguments);
 if(M.act||M.idx>=MIS.length||!P.alive)return false;const m=MIS[M.idx];if(m.auto)return false;const f=a2nightOf(m);
 if(F.i!==M.idx){F.i=M.idx;F.called=false;F.t=0;F.due=false;F.tt=f==null?0:5;F.wt=false}
 if(F.called)return false;
 if(TALK.on||CUT.on)return true;
 F.t+=dt;if(F.tt>0&&(F.tt-=dt)<=0&&!isNight(f))toast(m.who+' wants the next one done after dark. Roam till you get the call','#9fd0ff');
 const g=giverPt(m),d=hyp(P.x-g.x,P.y-g.y),near=d<(P.car?60:45),ready=f==null||isNight(f);
 if(near&&ready&&!busy()){F.called=true;return false}
 if(near&&!F.wt){F.wt=true;if(!ready)toast(m.who+' has nothing for you till after dark','#9fd0ff')}else if(d>110)F.wt=false;
 /* if they would have rung while you were on another job, they ring when it is done */
 if(ready&&F.t>=ROAM)F.due=true;
 if(F.due&&!busy()&&!P.room&&stars()===0){F.called=true;P.gpsT=0;callSay([[m.who,f==null?"Got a job for you. Come and see me when you're ready.":"It's dark now. Come and see me, I've got work for you."]])}
 return !ready};
{const _t=objText;objText=function(){return waiting()&&!busy()?'':_t.apply(this,arguments)}}
{const _t=objTarget;objTarget=function(){return waiting()&&!busy()?P.way:_t.apply(this,arguments)}}
/* a loaded game tells you who is next, so a daytime giver counts as having rung already */
{const _g=startGame;startGame=function(){const r=_g.apply(this,arguments);const m=MIS[M.idx];F.i=M.idx;F.called=!m||a2nightOf(m)==null;F.t=ROAM;F.due=false;F.tt=5;F.wt=false;return r}}
console.log('free28: ready');
})();
