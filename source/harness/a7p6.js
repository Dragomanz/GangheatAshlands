const log=(...a)=>console.log(...a);let T=1000;
function frames(n,ms=16){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=ms;for(const f of q){try{f(T)}catch(e){log('ERR',e.message)}}}}
startGame(false);frames(5);
if(M.act)cleanup();M.idx=48;const g=giverPt(MIS[48]);P.x=g.x;P.y=g.y+10;frames(3);if(!M.act)startMission();stepDone(M.steps[M.si]);TALK.on=false;frames(70);
P.hp=3;hurt(60,true);frames(2);P.hp=3;hurt(60,true);log('after fail P',Math.round(P.x),Math.round(P.y),'act',!!M.act,'fade',A7F.ph);
for(let k=0;k<40;k++){frames(1);log(k,Math.round(P.x),Math.round(P.y),'fade',A7F.ph,A7F.t.toFixed(2),'menu',menu,'room',!!t7room(P.x,P.y))}
