const log=(...a)=>console.log(...a);
(function(){let T=1000;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){log('ERR',e.message,(e.stack||'').split('\n')[1])}}}}
__NULL=true;startGame(false);frames(5);
const q=nearestLand(P.x+24,P.y+20,200);MONTY=mkPed(q.x,q.y,{npc:true,keep:true,shopkeep:1,kname:'MONTY',st:'walk',...LOOKS.Monty,cd:1});
delete P.skin;log('P.skin before',P.skin);a6asMonty();log('as monty: P.skin',P.skin,'MONTY.skin',MONTY.skin,'hs',MONTY.hs);
MONTY.x=P.x+10;MONTY.y=P.y;cam.x=P.x;cam.y=P.y;cam.z=1;if(typeof GFX!=="undefined")GFX.lite=false;let err=0;try{drawPed(MONTY)}catch(e){err=1;log('draw err',e.message)}log('draw ok',!err);
frames(10);cleanup();log('after cleanup: P.skin',P.skin,'MONTY.skin',MONTY.skin,A5ME.n);
log('done');})();
