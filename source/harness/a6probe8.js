const log=(...a)=>console.log(...a);
(function(){let T=1000;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){log('ERR',e.message)}}}}
__NULL=true;startGame(false);frames(5);
const d=docksPt();log('docks',JSON.stringify(d),'water',inWaterAt(d.x,d.y),'bb',boatBlocked(d.x,d.y),'boat',JSON.stringify(nearestWater(d.x,d.y-60,600)));
const g=airGate(),p=planePt(),F=airF();log('air',JSON.stringify(F),inWaterAt(g.x,g.y),boatBlocked(g.x,g.y),inWaterAt(p.x,p.y),boatBlocked(p.x,p.y));
let w=0;for(let x=F.x-F.w/2;x<F.x+F.w/2;x+=20)for(let y=F.y-F.h/2;y<F.y+F.h/2;y+=20)if(!boatBlocked(x,y))w++;log('air water cells',w);
for(const [n,f] of [['obs',obsF()],['vault',vaultF()],['office',officeF()]]){let ww=0;for(let x=f.x-f.w/2;x<f.x+f.w/2;x+=20)for(let y=f.y-f.h/2;y<f.y+f.h/2;y+=20)if(!boatBlocked(x,y)||inWaterAt(x,y))ww++;log(n,'water',ww)}
const h=hidePt(),k=kgmPt(),c=caldorPt(),r=riverPt(),j=jarrahPt(),gt=gantryPt();for(const q of[h,k,c,r,j,gt])log(Math.round(q.x),Math.round(q.y),'bb',boatBlocked(q.x,q.y),'w',inWaterAt(q.x,q.y));
})();
