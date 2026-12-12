// Run the playtest bot in node: node run_null.js ../ashlands.html botrun.js
// env: PBM="0,1,2" missions (0-based), PBT tries, PBS skill, PBX turbo, PBOUT json path
const log=(...a)=>console.log(...a);
(function(){let T=1000;function frames(n,ms=16){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=ms;for(const f of q){try{f(T)}catch(e){log('FRAME ERR',e.stack.split('\n').slice(0,4).join(' | '))}}}}
var env=require('process').env;
__NULL=true;startGame(false);frames(5);if(env.PBPRE)eval(env.PBPRE);
const list=env.PBM?env.PBM.split(',').map(Number):undefined;
let done=null;PB.onDone=r=>{done=r};
const t0=Date.now();
pbStart({missions:list,tries:+(env.PBT||3),skill:env.PBS||'average',turbo:+(env.PBX||6),node:true,noDraw:true});
let last=-1,lastLog=Date.now(),trT=0;
while(PB.on){frames(30);
 const C=PB.cur,A=PB.A;
 if(Date.now()-lastLog>15000||(C&&C.mi!==last)){lastLog=Date.now();last=C&&C.mi;
  log('...',C?MIS[C.mi].n:'-','phase',C&&C.phase,'try',C&&C.tries.length+1,'t',A&&A.t.toFixed(0),'step',M.act?M.si+1+'/'+M.steps.length+' '+(A&&A.txt||'').slice(0,60):'-','P',Math.round(P.x),Math.round(P.y),P.car?P.car.t+' '+Math.round(P.car.spd||0):'foot','hp',Math.round(P.hp),'real',((Date.now()-t0)/1000).toFixed(0)+'s')}
 if(env.PBTRACE&&PB.A&&PB.A.t>=trT){trT=PB.A.t+(+(env.PBTI||1));try{log('T',PB.A.t.toFixed(1),eval(env.PBTRACE))}catch(e){log('TRACE ERR',e.message)}}
 if(Date.now()-t0>(+(env.PBMAX||1500))*1000){log('REAL TIME LIMIT');pbStop();break}}
log(pbText(done||PB.report));for(const r of PB.results)for(const t of r.tries)log(r.n,t.ok,JSON.stringify(t.steps));
if(env.PBOUT)require('fs').writeFileSync(env.PBOUT,JSON.stringify(done||PB.report,null,1));
})();
