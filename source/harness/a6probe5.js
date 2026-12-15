const log=(...a)=>console.log(...a);
(function(){let T=1000;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){log('ERR',e.message)}}}}
__NULL=true;startGame(false);frames(5);
const F=officeF();log("office",JSON.stringify(F),"door",JSON.stringify(officeDoor()),"river",JSON.stringify(riverPt()));
for(const q of[officeDoor(),{x:F.x,y:F.y+F.h/2-20}])log('pt',Math.round(q.x),Math.round(q.y),'ground',onGround(q.x,q.y),'water',inWaterAt(q.x,q.y));
let w=0,n=0;for(let x=F.x-F.w/2-100;x<F.x+F.w/2+100;x+=20)for(let y=F.y-F.h/2-100;y<F.y+F.h/2+100;y+=20){n++;if(inWaterAt(x,y))w++}log('water cells',w,'of',n);
const pc=pitC();log('pit',JSON.stringify(pc));let bad=0;for(let a=0;a<TAU;a+=.2)for(const r of[pc.rr-40,pc.rr,pc.rr+60]){const x=pc.x+Math.cos(a)*r,y=pc.y+Math.sin(a)*r;if(!onGround(x,y)||inWaterAt(x,y)||hitWorld(x,y,10))bad++}log('pit bad',bad);
log('docks',JSON.stringify(docksPt()),'air',JSON.stringify(airF()),'gate',JSON.stringify(airGate()));
const V=vaultF();log('vault',JSON.stringify(V),'oph',JSON.stringify(ophPt()));
log('hide',JSON.stringify(hidePt()),'kgm',JSON.stringify(kgmPt()),'route',bookRoute().length);
const cps=checkPts();for(const c of cps)log('cp',Math.round(c.x),Math.round(c.y),'by',a6clear(c.by).toFixed(2));
const L=crocCourse();let blk=0;for(let i=1;i<L.length;i++){const A=L[i-1],B=L[i],l=hyp(B.x-A.x,B.y-A.y);for(let t=0;t<l;t+=30){if(boatBlocked(lerp(A.x,B.x,t/l),lerp(A.y,B.y,t/l)))blk++}}log('course blocked samples',blk,JSON.stringify(L.map(q=>[Math.round(q.x),Math.round(q.y)])));
})();
