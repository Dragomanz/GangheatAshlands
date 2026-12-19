const log=(...a)=>console.log(...a);let T=1000,ERR=0,errs={};
function frames(n,ms=16){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=ms;for(const f of q){try{f(T)}catch(e){ERR++;const k=e.message;errs[k]=(errs[k]||0)+1;if(errs[k]<2)log('FRAME ERR',cur,e.stack.split('\n').slice(0,4).join(' | '))}}}}
let cur='';startGame(false);frames(5);
for(let mi=0;mi<50;mi++){cur=MIS[mi].n;if(M.act)cleanup();if(state!=='play')state='play';menu=null;paused=false;M.idx=mi;P.alive=true;P.hp=100;heat=0;const g=giverPt(MIS[mi]);if(P.car){P.car.driver=null;P.car=null}P.x=g.x;P.y=g.y+10;frames(3);if(!M.act){closeBrief&&closeBrief();startMission()}
 for(let k=0;k<8&&M.act&&M.idx===mi;k++){const s=M.steps[M.si];if(s.k==='talk'){TALK.on=false;stepDone(s);continue}
  if(s.k==='car'){const c=M.ref||mkCar(s.boat?'jetboat':'sedan',P.x,P.y,0,null);P.x=c.x;P.y=c.y;c.driver='player';P.car=c}
  if(s.k==='choice'){if(menu==='choice')choicePick(M.choiceOpts[0].id)}
  let tg=null;try{tg=objTarget()}catch(e){log('tgt ERR',cur,e.message)}
  if(tg&&s.k!=='fn'){if(P.car){P.car.x=tg.x;P.car.y=tg.y;P.car.vx=P.car.vy=0}P.x=tg.x;P.y=tg.y}
  frames(90);if(!P.alive){P.alive=true;P.hp=100;state='play'}}
 log(String(mi+1).padStart(2),cur.padEnd(20),'idx',M.idx,'si',M.act?M.si:'-',M.act?'':'(ended/failed)','state',state)}
log('errors',ERR,JSON.stringify(errs).slice(0,600));
