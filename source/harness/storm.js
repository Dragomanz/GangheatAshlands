const log=(...a)=>console.log(...a);
(function(){let T=1000,E=0;function frames(n,ms=16){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=ms;for(const f of q){try{f(T)}catch(e){E++;if(E<4)log('ERR',e.message,(e.stack||'').split('\n')[1])}}}}
__NULL=true;startGame(false);frames(5);
const mi=MIS.findIndex(m=>m.n==='Dust Storm');
function begin(){if(M.act)cleanup();M.idx=mi;P.alive=true;P.hp=100;heat=0;if(P.car){P.car.driver=null;P.car=null}const g=giverPt(MIS[mi]);P.x=g.x;P.y=g.y+10;frames(3);startMission();frames(3);
 let n=0;while(M.steps[M.si].k==="talk"&&n++<5){stepDone(M.steps[M.si]);frames(3)}TALK.on=false;}
function pathPts(a,b){const ids=roadRoute([a,b]);return [a,...ids.map(i=>NODES[i]),b]}
function drive(car,pts,v,stopFn){let t=0,i=1,x=pts[0].x,y=pts[0].y;while(i<pts.length){const q=pts[i],d=hyp(q.x-x,q.y-y),st=v*.016;if(d<=st){x=q.x;y=q.y;i++;continue}x+=(q.x-x)/d*st;y+=(q.y-y)/d*st;const a=Math.atan2(q.y-y,q.x-x);
  if(car){car.x=x;car.y=y;car.a=a;car.vx=Math.cos(a)*v;car.vy=Math.sin(a)*v;car.spd=v}P.x=x;P.y=y;frames(1);t+=.016;if(stopFn&&stopFn(t))return t}return t}
for(const V of [100]){begin();const s=M.steps[M.si];log('V',V,'step',M.si,s.k,'lim',s.lim,'road',Math.round(a2roadLen({x:P.x,y:P.y},s.tgt())));
 const car=mkCar('sedan',P.x,P.y,0,'player');P.car=car;
 const pts=pathPts({x:P.x,y:P.y},s.tgt());const t=drive(car,pts,V,()=>M.si!==M.steps.indexOf(s)||!P.alive);
 log('  arrived t',t.toFixed(1),'hit',!!(M.a2storm&&M.a2storm.hit),'hp',Math.round(P.hp),'si',M.si,M.steps[M.si].k,'dustK',(M.dustK||0).toFixed(2));
 if(M.a2storm&&M.a2storm.hit){P.car=null;car.driver=null;const h0=P.hp;frames(Math.round(10/.016));log('  10s on foot in the storm: hp',Math.round(h0),'->',Math.round(P.hp),JSON.stringify(M.a2storm),JSON.stringify(TALK.lines).slice(0,200),TALK.i,TALK.t)}
}
// home leg at a fair pace
begin();let s=M.steps[M.si];P.car=mkCar('sedan',P.x,P.y,0,'player');P.car.driver='player';drive(P.car,pathPts({x:P.x,y:P.y},s.tgt()),220,()=>M.steps[M.si]!==s);
s=M.steps[M.si];log('now step',M.si,s.k);if(s.k==='car'&&M.ref){P.car.driver=null;P.x=M.ref.x;P.y=M.ref.y;M.ref.driver='player';P.car=M.ref;frames(10)}
s=M.steps[M.si];log('home step',M.si,s.k,s.home,'rate/s',s.rate&&s.rate.toFixed(2),'max',M.ref.max,'road',Math.round(a2roadLen(P,s.tgt())));
const hs=s;const th=drive(M.ref,pathPts({x:P.x,y:P.y},s.tgt()),135,()=>M.steps[M.si]!==hs||M.ref.dead);
log('  home t',th.toFixed(1),'truck',Math.round(M.ref.hp/M.ref.max*100)+'%','si',M.si,M.act&&M.steps[M.si].k,'errors',E);
})();
