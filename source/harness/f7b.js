const log=(...a)=>console.log(...a);
(function(){let T=1000;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){log('ERR',e.message)}}}}
__NULL=true;startGame(false);frames(5);
log(cheatTeleport.toString().slice(0,80));log(inside.toString().slice(0,60));
const b={x:4479,y:28175};log('hw',!!hitWorld(b.x,b.y,14),'water',tAt(b.x,b.y)&1);
let n=0;for(let r=40;r<400;r+=40)for(let k=0;k<16;k++){const a=k/16*TAU,x=b.x+Math.cos(a)*r,y=b.y+Math.sin(a)*r;if(!hitWorld(x,y,14))n++}log('free',n);
const q=nearestLand(b.x,b.y,2500);log('nl',q&&Math.round(q.x),q&&Math.round(q.y));
})();
