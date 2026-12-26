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
/* PBTOUCH: play like on a phone: no mouse, the gun finds enemies by itself, a player turns to anything else with the stick */
if(env.PBTOUCH){TOUCH=true;const _a=attack;attack=function(){if(TOUCH&&aim33(P.x,P.y,P.a,PI,reach33())===null)P.a=TURN33.aim(P.x,P.y);return _a()}}
/* SPCHK: cars and people that a mission puts down inside a wall, in the water or on top of a car; WADE: people of a mission who spend a second in deep water */
{let seen=new WeakSet(),n=0;const _u=update;update=function(){const r=_u.apply(this,arguments);if((n=(n+1)%4)===0&&M.act&&!P.room){const nm=M.act.n+' step '+(M.si+1);
 for(const c of cars){if(seen.has(c))continue;seen.add(c);if(!(c.mis||c.keep||c===M.ref))continue;const T2=TY[c.t],w=hitWorld(c.x,c.y,c.w*.4),wet=!T2.boat&&!T2.fly&&!c.on32&&inWaterAt(c.x,c.y),dry=T2.boat&&!T2.fly&&boatBlocked(c.x,c.y),on=cars.find(q=>q!==c&&!q.rm&&hyp(q.x-c.x,q.y-c.y)<16);if(w&&w.p>4||wet||dry||on)log('SPAWN car',nm,c.t,Math.round(c.x),Math.round(c.y),w&&w.p>4?'WALL '+w.p.toFixed(0):'',wet?'WET':'',dry?'DRY':'',on?'ON '+on.t:'')}
 for(const p of peds){if(p.rm||!(p.mis||p.keep)||p.room||p.on32||p.st==='down')continue;const w=hitWorld(p.x,p.y,4);if(w&&w.p>8){if((p.__iw=(p.__iw||0)+1)===10)log('INWALL ped',nm,p.name||p.kname||(p.dog?'dog':p.gang?'gang':p.guard?'guard':p.cop?'cop':p.npc?'npc':'?'),p.xu&&p.xu.name||p.st,Math.round(p.x),Math.round(p.y),Math.round(w.p))}else p.__iw=0}
 for(const p of peds){if(p.rm||!(p.mis||p.keep)||p.room||p.on32||p.st==='down'||p.inCar||!inWaterAt(p.x,p.y))continue;if((p.__wd=(p.__wd||0)+1)===15){const l=nearestLand(p.x,p.y,400);log('WADE ped',nm,p.name||p.kname||(p.dog?'dog':p.gang?'gang':p.guard?'guard':p.cop?'cop':p.npc?'npc':'?'),p.xu&&p.xu.name||p.st,Math.round(p.x),Math.round(p.y),'land',Math.round(hyp(l.x-p.x,l.y-p.y)))}}
 for(const c of cars){if(!(c.mis||c===M.ref||c.chase||c.hostile)||c.dead||(c.alt||0)>.05||c.air>0)continue;const w=hitWorld(c.x,c.y,c.w*.3);if(w&&w.p>8){if((c.__iw=(c.__iw||0)+1)===10)log('INWALL car',nm,c.t,c.driver||'-',Math.round(c.x),Math.round(c.y),Math.round(w.p))}else c.__iw=0}
 for(const p of peds){if(p.rm||seen.has(p))continue;seen.add(p);if(!(p.mis||p.keep)||p.room||p.on32)continue;const w=hitWorld(p.x,p.y,5),wet=inWaterAt(p.x,p.y);if(w&&w.p>4||wet)log('SPAWN ped',nm,p.name||(p.gang?'gang':p.guard?'guard':p.cop?'cop':'?'),Math.round(p.x),Math.round(p.y),w&&w.p>4?'WALL '+w.p.toFixed(0):'',wet?'WET':'')}}return r}}
/* SANK: where a mission's car (or yours) goes under, and how far that is from the road; DROWNED: where a swimmer does */
{const rd=(x,y)=>{for(let r=0;r<600;r+=10)for(let k=0;k<(r?24:1);k++)if(onRoad(x+Math.cos(k*TAU/24)*r,y+Math.sin(k*TAU/24)*r))return r;return 999};
 const _s=sinkStart;sinkStart=function(c){if(!c.immortal&&(c===P.car||c.mis||c===M.ref))log('SANK',M.act?M.act.n+' step '+(M.si+1):'-',c.t,c===P.car?'YOURS':c===M.ref?'REF':'mis',Math.round(c.x),Math.round(c.y),'road',rd(c.x,c.y),'speed',Math.round(hyp(c.vx,c.vy)),'bits',tAt(c.x,c.y),'dents',(c.dents||[]).length);return _s.apply(this,arguments)};
 const _d=die;die=function(w){if(w==='drowned'&&P.alive)log('DROWNED',M.act?M.act.n+' step '+(M.si+1):'-',P.car?P.car.t:'swimming',Math.round(P.x),Math.round(P.y),'road',rd(P.x,P.y),'bits',tAt(P.x,P.y));return _d.apply(this,arguments)}}
let last=-1,lastLog=Date.now(),trT=0;
while(PB.on){frames(30);
 const C=PB.cur,A=PB.A;
 if(Date.now()-lastLog>15000||(C&&C.mi!==last)){lastLog=Date.now();last=C&&C.mi;
  log('...',C?MIS[C.mi].n:'-','phase',C&&C.phase,'try',C&&C.tries.length+1,'t',A&&A.t.toFixed(0),'step',M.act?M.si+1+'/'+M.steps.length+' '+(A&&A.txt||'').slice(0,60):'-','P',Math.round(P.x),Math.round(P.y),P.car?P.car.t+' '+Math.round(P.car.spd||0):'foot','hp',Math.round(P.hp),'real',((Date.now()-t0)/1000).toFixed(0)+'s')}
 if(env.PBTRACE&&PB.A&&PB.A.t>=trT){trT=PB.A.t+(+(env.PBTI||1));try{log('T',PB.A.t.toFixed(1),eval(env.PBTRACE))}catch(e){log('TRACE ERR',e.message)}}
 if(Date.now()-t0>(+(env.PBMAX||1500))*1000){log('REAL TIME LIMIT');pbStop();break}}
log(pbText(done||PB.report));for(const r of PB.results)for(const t of r.tries)log(r.n,t.ok,JSON.stringify(t.steps));
if(env.PBOUT)require('fs').writeFileSync(env.PBOUT,JSON.stringify(done||PB.report,null,1));
setTimeout(()=>require('process').exit(0),50);
})();
