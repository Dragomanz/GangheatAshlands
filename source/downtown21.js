/* downtown21: a big downtown for Port Solano.
   The old centre had only a few towers: most of the middle is special lots and curved roads, and the
   central blocks were built as houses and shops. Every ordinary block (and every block a curved road cuts)
   inside an oval around the middle of the city, outside Westfield Flats, The Heights and Old Wharf, is now
   built as downtown: towers and glass high-rises, tallest in the core and stepping down to the edge.
   Special lots (shops, the hospital, the police station, the stadium), parks and the story streets are untouched.
   Blocks are built lazily with their own seed, so nothing outside these blocks moves. */
(function(){
if(typeof genLot!=='function'||typeof CBY==='undefined'||!CBY.pso||typeof psDistrict!=='function')return;
const C=CBY.pso,KEEP={'Westfield Flats':1,'The Heights':1,'Old Wharf':1};
const DT=window.DT21={cx:.58,cy:.4,rx:.34,ry:.33,lots:0};
function dtd(L){if(!L||L.C!==C||L.sp||L.park||L.turf)return-1;const x=L.x+LOT/2,y=L.y+LOT/2,fx=(x-C.x0)/C.w,fy=(y-C.y0)/C.h,d=Math.hypot((fx-DT.cx)/DT.rx,(fy-DT.cy)/DT.ry);
 if(d>1||KEEP[psDistrict(x,y)])return-1;return d}
function run(L,fn,self,args){const d=dtd(L);if(d<0)return fn.apply(self,args);
 const dn=L.dn,t=C.tall,k=1-d;L.dt=[.22+.3*k,.38+.36*k];C.tall=L.dt;L.dn=0;DT.lots++;
 try{return fn.apply(self,args)}finally{L.dn=dn;C.tall=t}}
const _gl=genLot;genLot=function(L){return run(L,_gl,this,arguments)};
if(typeof genVerge==='function'){const _gv=genVerge;genVerge=function(L){return run(L,_gv,this,arguments)}}
window.dt21d=dtd;
})();
