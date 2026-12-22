/* ================= fix27: Blackwater blackout is on foot; The Big Boss gives a fair chance to stop Silas ================= */
(function(){
const F27=window.FIX27={on:1};
function outOfCar(){const c=P.car;if(!c)return;c.driver=null;c.thr=0;c.steer=0;c.hand=true;c.nos=false;c.vx=0;c.vy=0;c.spd=0;P.car=null;try{sfx('door')}catch(e){}}
const bw=MIS.find(m=>m.n==='Blackwater'),bb=MIS.find(m=>m.n==='The Big Boss');
/* Blackwater: the blackout sneak starts on foot at Mack's tunnel, even if you drove there, and there is no driving in the cell block */
if(bw){const o=bw.steps;bw.steps=function(){const L=o.apply(this,arguments);
 for(const s of L){if(s.k!=='fn'||!s.hold||s.fight||!s.enter||!s.upd)continue;
  const oe=s.enter,ou=s.upd;
  s.enter=function(st){if(P.car){outOfCar();F27.bwOut=(F27.bwOut||0)+1;try{toast('You leave the car outside and go in on foot','#c9a0ff')}catch(e){}}return oe.apply(this,arguments)};
  s.upd=function(st,dt){if(P.car){outOfCar();try{toast('No driving in the cell block','#c9a0ff')}catch(e){}}return ou.apply(this,arguments)}}
 return L}}
/* The Big Boss: when Silas runs, the marker points at him, he gets a warning shout first, and he runs slower so you can catch him */
if(bb){const o=bb.steps;bb.steps=function(){const L=o.apply(this,arguments);
 const s=L.find(q=>q.k==='fn'&&q.hold&&q.fight);if(!s)return L;
 const ot=s.tgt,ou=s.upd;
 s.tgt=function(){const S=this.silas;if(this.run&&S&&S.st!=='down')return{x:S.x,y:S.y};return ot.apply(this,arguments)};
 s.upd=function(st,dt){const was=st.run,r=ou.apply(this,arguments);
  const S=st.silas;if(st.run&&!was&&S){S.xu=bbRun;F27.bbRun=(F27.bbRun||0)+1;try{bigMsg('SILAS IS RUNNING','Stop him before the roof stairs','#ff8a7a',2.2)}catch(e){}}
  return r};
 return L}}
function bbRun(p,dt){if(p.st==='down')return;const ex=R7.pent.exit;a3walk(p,ex,40,dt,0)}
console.log('fix27: ready',!!bw,!!bb);
})();
