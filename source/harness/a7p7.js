const log=(...a)=>console.log(...a);let T=1000,ERR=0;
function frames(n,ms=16){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=ms;for(const f of q){try{f(T)}catch(e){ERR++;if(ERR<8)log('FRAME ERR',e.stack.split('\n').slice(0,4).join(' | '))}}}}
startGame(false);frames(5);
function begin(mi){if(M.act)cleanup();M.idx=mi;P.alive=true;P.hp=100;heat=0;const g=giverPt(MIS[mi]);if(P.car){P.car.driver=null;P.car=null}P.x=g.x;P.y=g.y+10;frames(3);if(!M.act)startMission();while(M.act&&M.steps[M.si].k==='talk'){stepDone(M.steps[M.si]);TALK.on=false}TALK.on=false}
function st(){return M.act?M.si+':'+M.steps[M.si].k:'no act idx '+M.idx+' '+state}
/* convoy allies */
begin(46);{const fc=M.a7fast;P.x=fc.x;P.y=fc.y;fc.driver='player';P.car=fc;frames(5);const s=M.steps[M.si];s.trucks[5].hp=1;frames(5);log('first stop',s.trucks[5].cv.stop,'allies',!!s.allies);
 const hp0=s.trucks.map(c=>Math.round(c.hp));for(let k=0;k<30;k++){frames(60);for(const c of s.trucks)for(const g of c.cv.guards)g.st='down'}
 log('allies',s.allies&&s.allies.map(a=>a.c.ally+' d'+Math.round(a.d)+' tg'+(a.tg?1:0)).join(','),'stopped',s.trucks.filter(c=>c.cv.stop).length,'cleared',s.trucks.filter(c=>c.cv.clear).length,st())}
log('desk solid',!!hitWorld(R7.f[0].x+235,R7.f[0].y+173,2),'T7DESK',T7DESK);
function runBoss(tc,ec){M.idx=49;if(M.act)cleanup();P.alive=true;P.hp=100;frames(5);let g=0,cines=[];while(M.act&&g++<60){const s=M.steps[M.si];if(TALK.on&&TALK.cine&&!cines.includes(TALK.cine))cines.push(TALK.cine);
  if(s.k==='talk'){stepDone(s);TALK.on=false}else if(s.T&&s.T.st!=='down'){s.T.st='down';frames(3)}else if(s.silas&&s.ready&&s.silas.st!=='down'){s.silas.st='down';frames(3)}
  else if(s.k==='choice'){if(menu==='choice'){choicePick(M.choiceOpts[0].id==='a7spare'?tc:ec);}frames(3)}else if(s.k==='fn'&&TALK.on){TALK.on=false;frames(3)}else frames(40)}
 log('boss',tc,ec,'state',state,'turbo',P.a7turbo,'end',P.a7end,'cines',cines.join(','),'place',END.act===7&&ENDTX().place,'line',END.act===7&&ENDTX().L[4][2].slice(0,90))}
runBoss('a7spare','a7hand');frames(10);state='play';P.alive=true;
runBoss('a7leave','a7take');
log('errors',ERR);
