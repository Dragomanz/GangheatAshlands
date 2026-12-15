const log=(...a)=>console.log(...a);
(function(){let T=1000;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){log('ERR',e.message)}}}}
__NULL=true;startGame(false);frames(5);
a3ready({x:20300,y:5000},1500);
for(let y=4300;y<5600;y+=50){let s='';for(let x=19500;x<21300;x+=40)s+=boatBlocked(x,y)?(inWaterAt(x,y)?'w':onGround(x,y)?'.':'?'):'~';log(y,s)}
const d=docksPt(),q=nearestWater(d.x,d.y-60,600);log('docks',JSON.stringify(d),'boat',JSON.stringify(q));
a3ready({x:5000,y:30500},1500);for(let y=29800;y<31300;y+=50){let s='';for(let x=4000;x<6400;x+=60)s+=inWaterAt(x,y)?'~':onGround(x,y)?(hitWorld(x,y,8)?'#':'.'):'?';log(y,s)}
})();
