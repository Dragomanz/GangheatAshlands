const log=(...a)=>console.log(...a);
(function(){let T=1000;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){log('ERR',e.message)}}}}
__NULL=true;startGame(false);frames(5);lazyRun(P.x,P.y,2600,1e9);
const bs=[];query(P.x,P.y,1500,o=>{if(o.k==='b'&&o.w>80&&o.h>80&&bs.length<4)bs.push(o)});log('blds',bs.length);
for(const o of bs){const x=o.x+o.w/2,y=o.y+o.h/2;cheatTeleport(x,y);log('bld',Math.round(x),Math.round(y),'->',Math.round(P.x),Math.round(P.y),'hit',!!hitWorld(P.x,P.y,14))}
})();
