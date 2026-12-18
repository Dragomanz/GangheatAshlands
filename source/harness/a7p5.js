const log=(...a)=>console.log(...a);let T=1000,ERR=0;
function frames(n,ms=16){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=ms;for(const f of q){try{f(T)}catch(e){ERR++;if(ERR<8)log('FRAME ERR',e.stack.split('\n').slice(0,4).join(' | '))}}}}
startGame(false);frames(5);
if(M.act)cleanup();M.idx=48;const g=giverPt(MIS[48]);P.x=g.x;P.y=g.y+10;frames(3);if(!M.act)startMission();stepDone(M.steps[M.si]);TALK.on=false;frames(70);
P.hp=3;hurt(60,true);frames(2);P.hp=3;hurt(60,true);frames(3);log('failed',!!M.act,'cool',M.cool,'idx',M.idx);
for(let k=0;k<6;k++){frames(50);log('k',k,'act',M.act&&M.act.n,'state',state,'menu',menu,'paused',paused,'alive',P.alive,'deadT',typeof deadT!=='undefined'?deadT:'','fade',A7F.ph,'P',Math.round(P.x),Math.round(P.y))}
M.idx=49;frames(10);log('set idx 49 ->',M.act&&M.act.n,'state',state,'menu',menu,'TALK',TALK.on,'CUT',CUT.on);
