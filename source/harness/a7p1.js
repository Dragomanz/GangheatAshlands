const log=(...a)=>console.log(...a);let T=1000;
function frames(n,ms=16){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=ms;for(const f of q){try{f(T)}catch(e){log('FRAME ERR',e.stack.split('\n').slice(0,4).join(' | '))}}}}
startGame(false);frames(5);
log('MIS',MIS.length,MIS.slice(44).map(m=>m.n).join(','));
for(let mi=44;mi<50;mi++){const m=MIS[mi];let g;try{g=giverPt(m)}catch(e){log('giver ERR',m.n,e.message);continue}log(m.n,'giver',Math.round(g.x),Math.round(g.y),'land',onGround(g.x,g.y),'water',inWaterAt(g.x,g.y))}
try{const L=tremRoute();log('trem route pts',L.length,'len',Math.round(a7len(L)),'redwell',JSON.stringify(redwellPt()))}catch(e){log('trem ERR',e.message)}
try{const L=convoyRoute();log('convoy pts',L.length,'len',Math.round(a7len(L)))}catch(e){log('convoy ERR',e.message)}
log('salt',JSON.stringify(saltPt()),'yard',JSON.stringify(yardPt()),'wharf',JSON.stringify(wharfPt()),'vtd',JSON.stringify(VTD()));
const w=wharfPt();log('water near wharf',JSON.stringify(nearestWater(w.x+60,w.y+60,600)),'blocked',boatBlocked(nearestWater(w.x+60,w.y+60,600).x,nearestWater(w.x+60,w.y+60,600).y));
for(const r of R7.f)log('room',r.x,r.y,'tAt',tAt(r.cx,r.cy),'hit',!!hitWorld(r.cx,r.cy,10),'void',isVoid(r.cx,r.cy));
log('roof',tAt(R7.roof.cx,R7.roof.cy),!!hitWorld(R7.roof.cx,R7.roof.cy,10),'pent',tAt(R7.pent.cx,R7.pent.cy));
