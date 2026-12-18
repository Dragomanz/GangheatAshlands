const log=(...a)=>console.log(...a);let T=1000,ERR=0;
function frames(n,ms=16){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=ms;for(const f of q){try{f(T)}catch(e){ERR++;if(ERR<8)log('FRAME ERR',e.stack.split('\n').slice(0,4).join(' | '))}}}}
startGame(false);frames(5);
let lastBig='';{const _b=bigMsg;bigMsg=function(a,b){lastBig=a+' / '+b;return _b.apply(this,arguments)}}
function begin(mi){if(M.act)cleanup();M.idx=mi;P.alive=true;P.hp=100;heat=0;const g=giverPt(MIS[mi]);if(P.car){P.car.driver=null;P.car=null}P.x=g.x;P.y=g.y+10;frames(3);if(!M.act)startMission();while(M.act&&M.steps[M.si].k==='talk'){stepDone(M.steps[M.si])}TALK.on=false}
function st(){return M.act?M.si+':'+M.steps[M.si].k:'no act'}
/* tremors: lava reaches the stop */
begin(44);if(M.ref){P.x=M.ref.x;P.y=M.ref.y;M.ref.driver='player';P.car=M.ref}frames(5);{const s=M.steps[M.si];s.el=s.tot+1;frames(3);log('tremors lava:',st(),lastBig)}
/* ashfall: Vale down */
begin(45);{const s=M.steps[M.si];s.vale.hp=0;frames(3);log('ashfall vale:',st(),lastBig,'me',A5ME.n)}
/* convoy: truck reaches Marrin Bay */
begin(46);{const fc=M.a7fast;P.x=fc.x;P.y=fc.y;fc.driver='player';P.car=fc;frames(5);const s=M.steps[M.si];s.trucks[0].cv.d=s.len-1;frames(5);log('convoy end:',st(),lastBig)}
/* harbour: Dolly sinks, and the chain */
begin(47);if(M.ref){P.x=M.ref.x;P.y=M.ref.y;M.ref.driver='player';P.car=M.ref}frames(5);{const s=M.steps[M.si];s.dolly.hp=0;frames(3);log('harbour dolly:',st(),lastBig)}
begin(47);if(M.ref){P.x=M.ref.x;P.y=M.ref.y;M.ref.driver='player';P.car=M.ref}frames(5);{M.timer=.02;frames(5);log('harbour chain:',st(),lastBig)}
/* tower: two downs in one section */
begin(48);frames(70);{const s=M.steps[M.si];log('tower in room',!!t7room(P.x,P.y),'sec',s.sec);P.hp=3;hurt(60,true);frames(2);log(' first down: alive',P.alive,'me',A5ME.n,'swap',s.swap);P.hp=3;hurt(60,true);frames(3);log(' second down:',st(),lastBig,'alive',P.alive,'me',A5ME.n);frames(80);log(' after fail in tower: room',!!t7room(P.x,P.y),'P',Math.round(P.x),Math.round(P.y))}
frames(250);P.alive=true;P.hp=100;
/* big boss: Silas escapes */
M.idx=49;if(M.act)cleanup();frames(5);log('auto',M.act&&M.act.n);frames(80);while(M.act&&M.steps[M.si].k==='talk'){stepDone(M.steps[M.si])}TALK.on=false;
{const s=M.steps[M.si];if(s.T){log('turbo hp',Math.round(s.T.hp),'fists',M.fists,'w',P.w);s.T.st='down';frames(3)}}while(M.act&&M.steps[M.si].k==='talk'){stepDone(M.steps[M.si])}TALK.on=false;frames(80);
{const s=M.steps[M.si];log('pent ready',s.ready,'w',P.w,'fists',M.fists);s.t=45;frames(3);s.silas.x=R7.pent.exit.x;s.silas.y=R7.pent.exit.y;frames(3);log('silas escape:',st(),lastBig)}
/* ending B */
frames(10);P.alive=true;P.hp=100;M.idx=49;if(M.act)cleanup();frames(90);let g=0;while(M.act&&g++<20){const s=M.steps[M.si];if(s.k==='talk'){stepDone(s);TALK.on=false}else if(s.T&&s.T.st!=='down'){s.T.st='down';frames(3)}else if(s.silas&&s.ready){s.silas.st='down';frames(3)}else if(s.k==='choice'){choicePick('a7take');frames(3)}else if(s.k==='fn'&&s.on){TALK.on=false;frames(3)}else frames(60)}
log('ending B: state',state,'END.act',END.act,'place',ENDTX().place,'P in pent',!!t7room(P.x,P.y),'monty on after',a5montyOn());
frames(5);log('errors',ERR);
