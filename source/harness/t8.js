const log=(...a)=>console.log(...a);
(function(){let T=1000;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){log('ERR',e.message,e.stack.split('\n')[1])}}}}
__NULL=true;startGame(false);frames(5);
P.own[1]=true;P.ammo[1]=50;P.w=1;P.fireCd=0;let n0=bullets.length;attack();log('fire normal',bullets.length-n0);
P.fireCd=0;M.a6dial={};n0=bullets.length;attack();log('fire in minigame',bullets.length-n0);M.a6dial=null;
heat=3.5;for(const c of cars.slice(0,2)){}log('stars before',stars());const idx=M.idx;try{passMission()}catch(e){log('pm err',e.message)}log('stars after',stars(),'idx',idx,'->',M.idx);frames(5);
const cps=[{x:P.x,y:P.y,by:[{x:P.x-1500,y:P.y},{x:P.x,y:P.y}]}];const tr=a6trashFor(cps);log('trash',tr.length,tr.slice(0,3).map(q=>q.k).join(','));
frames(20);log('done');
})();
