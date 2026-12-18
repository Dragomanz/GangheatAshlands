const log=(...a)=>console.log(...a);
(function(){let T=1000,E=0,last='';function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){E++;if(e.message!==last){last=e.message;log('ERR',e.message,(e.stack||'').split('\n').slice(1,4).join(' | '))}}}}}
__NULL=true;startGame(false);frames(5);
function begin(mi){if(M.act)cleanup();M.idx=mi;P.alive=true;P.hp=100;heat=0;if(P.car){P.car.driver=null;P.car=null}const g=giverPt(MIS[mi]);P.x=g.x;P.y=g.y+10;menu=null;paused=false;frames(3);if(menu==='brief'||!M.act)startMission();frames(3);let k=0;while(M.act&&M.steps[M.si].k==='talk'&&k++<5){stepDone(M.steps[M.si]);frames(3)}TALK.on=false;CUT.on=false}
const gz=ZONES.filter(z=>z.t==='enter'&&(z.shop==='guns'||z.shop==='surplus'));
for(let mi=0;mi<MIS.length;mi++){begin(mi);frames(30);let bad=[];
 for(const z of gz){if(!M.act)break;P.alive=true;P.hp=100;heat=0;if(P.car){P.car.driver=null;P.car=null}menu=null;paused=false;TALK.on=false;P.x=z.door.x;P.y=z.door.y;P.inZone=null;frames(3);if(!P.room)continue;
  let t=0;keys.KeyS=true;while(P.room&&t<6){frames(1);t+=.016}keys.KeyS=false;if(P.room){bad.push(z.shop+' '+(z.C?z.C.n:'')+' menu='+menu+' paused='+paused+' talk='+TALK.on+' cut='+CUT.on+' a6ride='+!!M.a6ride+' pos '+Math.round(P.x-SHOP_ROOMS[P.room.k].x)+','+Math.round(P.y-SHOP_ROOMS[P.room.k].y));exitShop();frames(2)}}
 if(bad.length)log(mi,MIS[mi].n,'STUCK:',bad.slice(0,3).join(' | '))}
log('done errors',E);
})();
