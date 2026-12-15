const log=(...a)=>console.log(...a);
(function(){let T=1000;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){log('ERR',e.message)}}}}
__NULL=true;startGame(false);frames(5);
for(const x of[4500,5000,5505,6000,6500,7208]){a3ready({x,y:30600},1400);let s='';for(let y=29400;y<31800;y+=60)s+=inWaterAt(x,y)?'~':onGround(x,y)?(hitWorld(x,y,8)?'#':'.'):'?';log(x,s)}
})();
