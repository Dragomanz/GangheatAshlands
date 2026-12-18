const log=(...a)=>console.log(...a);let T=1000,ERR=0;
function frames(n,ms=16){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=ms;for(const f of q){try{f(T)}catch(e){ERR++;if(ERR<8)log('FRAME ERR',e.stack.split('\n').slice(0,4).join(' | '))}}}}
startGame(false);frames(5);
function begin(mi){if(M.act)cleanup();M.idx=mi;P.alive=true;P.hp=100;heat=0;const g=giverPt(MIS[mi]);if(P.car){P.car.driver=null;P.car=null}P.x=g.x;P.y=g.y+10;frames(3);if(!M.act)startMission();log('== MISSION',mi+1,M.act&&M.act.n,'steps',M.steps.length)}
function talkSkip(){let g=0;while(M.act&&M.steps[M.si].k==='talk'&&g++<5){stepDone(M.steps[M.si]);TALK.on=false}TALK.on=false}
function st(){return M.act?M.si+':'+M.steps[M.si].k+' '+JSON.stringify(objText()).slice(0,110):'no act (idx '+M.idx+', state '+state+')'}
function enterRef(){if(M.ref){P.x=M.ref.x;P.y=M.ref.y;M.ref.driver='player';P.car=M.ref}frames(5)}
function park(c,p){c.x=p.x;c.y=p.y;c.vx=c.vy=0;c.spd=0;P.x=c.x;P.y=c.y}
/* 45 */
begin(44);talkSkip();enterRef();log(st());
{const s=M.steps[M.si];for(let trip=0;trip<3&&M.act;trip++){park(M.ref,s.stop);frames(110);log(' loaded?',s.load,st());park(M.ref,s.drop);frames(110);log(' trip',s.trip,'pools',s.pools.length,'lava f',M.a7lava&&M.a7lava.f.toFixed(2),st())}}
talkSkip();frames(5);log('after 45',st(),'cash',P.cash);
/* 46 */
begin(45);talkSkip();log(st(),'A5ME',A5ME.n);{const s=M.steps[M.si];frames(200);log(' enemies',a7live(s.list).length,'vale',s.vale.hp,'hol',s.hol.hp,'timer',M.timer&&M.timer.toFixed(1));M.timer=.05;frames(10);log(st())}
{const s=M.steps[M.si];if(s&&s.heli){frames(60);log(' heli',Math.round(s.heli.x),Math.round(s.heli.y),'hits',s.hits);for(const p of[s.vale,s.hol]){p.x=s.heli.x+20;p.y=s.heli.y+20}P.x=s.heli.x+30;P.y=s.heli.y+30;frames(10);log(st())}}
talkSkip();frames(5);log('after 46',st(),'A5ME',A5ME.n);
/* 47 */
begin(46);talkSkip();log(st());const fc=M.a7fast;if(fc){P.x=fc.x;P.y=fc.y;fc.driver='player';P.car=fc}frames(10);log(st());
{const s=M.steps[M.si];if(s.trucks){const d0=s.trucks[0].cv.d;frames(60);log(' truck moved',Math.round(s.trucks[0].cv.d-d0),'pos',Math.round(s.trucks[0].x),Math.round(s.trucks[0].y));
 for(const c of s.trucks){c.hp=c.max*.4}frames(5);log(' stopped',s.trucks.filter(c=>c.cv.stop).length,'guards',s.trucks.reduce((a,c)=>a+c.cv.guards.length,0),st());
 for(const c of s.trucks)for(const g of c.cv.guards)g.st='down';frames(10);log(st())}}
talkSkip();frames(5);log('after 47',st());
/* 48 */
begin(47);talkSkip();enterRef();log(st());{const s=M.steps[M.si];let g=0;while(M.act&&M.steps[M.si]===s&&g++<80){frames(60);for(const c of s.pb)if(!c.gone)c.hp=0;}log(' sunk',s.sunk,'made',s.made,'dolly',Math.round(s.dolly.hp),'loops',g,st())}
talkSkip();frames(5);log('after 48',st());
/* 49 */
begin(48);talkSkip();frames(60);log(st(),'room?',!!a7room(P.x,P.y));
{const s=M.steps[M.si];P.hp=5;hurt(50,true);frames(2);log(' takeover: alive',P.alive,'hp',Math.round(P.hp),'swap',s.swap,'me',A5ME.n,'room',!!a7room(P.x,P.y));
 for(let k=0;k<4&&M.act&&M.steps[M.si]===s;k++){for(const p of s.list)p.st='down';frames(5);const st2=a7stairs(R7.f[s.sec]);P.x=st2.x;P.y=st2.y;frames(70);log(' sec',s.sec,'open',s.open,st())}}
talkSkip();frames(10);log('after 49',st(),'me',A5ME.n);
/* 50 */
frames(5);log('auto start',M.act&&M.act.n,st());frames(90);log(st(),'room',a7room(P.x,P.y)===R7.roof);talkSkip();frames(5);
{const s=M.steps[M.si];if(s.T){s.T.st='down';frames(5)}log(st())}talkSkip();frames(90);
{const s=M.steps[M.si];log(st(),'pent',a7room(P.x,P.y)===R7.pent,'guards',a7live(s.list).length,'silas',!!s.silas);s.t=41;frames(20);log(' run',s.run,'silas at',Math.round(s.silas.x),Math.round(s.silas.y));s.silas.st='down';frames(5);log(st())}
talkSkip();frames(5);log(st(),'menu',menu);choicePick('a7hand');frames(5);log(st(),'end',P.a7end);frames(5);TALK.on=false;frames(10);log('final',st(),'state',state,'END.act',END.act,'txt',ENDTX().place);
frames(200);log('errors',ERR);
