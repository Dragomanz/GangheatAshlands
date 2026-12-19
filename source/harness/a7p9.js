const log=(...a)=>console.log(...a);let T=1000,ERR=0;
function frames(n,ms=16){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=ms;for(const f of q){try{f(T)}catch(e){ERR++;if(ERR<5)log('ERR',e.message)}}}}
startGame(false);frames(5);{const _b=bigMsg;bigMsg=function(a,b){log('BIG',a,b);return _b.apply(this,arguments)}}
if(M.act)cleanup();M.idx=45;const g=giverPt(MIS[45]);P.x=g.x;P.y=g.y+10;frames(3);if(!M.act)startMission();while(M.act&&M.steps[M.si].k==='talk'){stepDone(M.steps[M.si]);TALK.on=false}TALK.on=false;M.timer=.02;frames(10);
log('si',M.si,M.steps[M.si].k,!!M.act,state,menu,TALK.on);frames(30);log('si2',M.si);const s=M.steps[M.si];P.x=s.heli.x+10;P.y=s.heli.y+10;enterExit();log('entered heli?',P.car===s.heli);
if(M.act)cleanup();M.idx=49;frames(5);log('auto started',M.act&&M.act.n);failMission('test');frames(5);log('auto after fail',MIS[49].auto,'act',!!M.act);frames(80);log('in tower',!!t7room(P.x,P.y),'errors',ERR);
