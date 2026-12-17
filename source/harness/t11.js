const log=(...a)=>console.log(...a);
(function(){let T=1000,E=0;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){E++;if(E<4)log('ERR',e.message,(e.stack||'').split('\n').slice(1,4).join(' | '))}}}}
__NULL=true;startGame(false);frames(5);
const q=nearestLand(P.x+24,P.y+20,200);MONTY=mkPed(q.x,q.y,{npc:true,keep:true,shopkeep:1,kname:'MONTY',st:'walk',...LOOKS.Monty,cd:1});
delete P.skin;a6asMonty();log('MONTY.skin',MONTY.skin);MONTY.x=P.x+20;MONTY.y=P.y;frames(60);log('frame errors',E);
log('done');})();
