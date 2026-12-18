const log=(...a)=>console.log(...a);
(function(){let T=1000,E=0,last='';function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){E++;if(e.message!==last){last=e.message;log('ERR',e.message,(e.stack||'').split('\n').slice(1,3).join(' | '))}}}}}
__NULL=true;startGame(false);frames(5);if(M.act)cleanup();M.idx=40;menu=null;paused=false;TALK.on=false;frames(5);
const z=ZONES.find(z=>z.t==='enter'&&z.shop==='guns'&&z.C&&z.C.n==='Port Solano');
function enter(){P.alive=true;heat=0;menu=null;paused=false;if(P.room)exitShop();frames(80);P.x=z.door.x;P.y=z.door.y;P.inZone=null;frames(4);return !!P.room}
function walkOut(){let t=0;keys.KeyS=true;while(P.room&&t<6){frames(1);t+=.016}keys.KeyS=false;return P.room?'STUCK':'out '+t.toFixed(1)+'s'}
log('plain', enter(), walkOut());
enter();M.a6ride={d:0,v:0};log('stale ride', walkOut());M.a6ride=null;
const zu=zonesUpd;enter();zonesUpd=function(){throw new Error('zones broke')};log('zones throwing', walkOut());zonesUpd=zu;
enter();keys.KeyS=false;enterExit();frames(2);log('E key leaves', !P.room);
enter();roomClear();frames(3);log('lost room state -> outside', !a7inRoomRect(P.x,P.y), Math.round(P.x-z.door.x), Math.round(P.y-z.door.y));
enter();P.x=1000;P.y=1000;frames(3);log('teleported out -> room cleared', !P.room);
const dz=ZONES.filter(q=>q.t==='enter'&&q.shop==='dairy'&&!q.C);for(const q of dz){P.alive=true;if(P.room)exitShop();frames(80);P.x=q.door.x;P.y=q.door.y;P.inZone=null;frames(4);if(!P.room){log('dairy no enter');continue}let t=0;keys.KeyS=true;while(P.room&&t<6){frames(1);t+=.016}let re=0;for(let i=0;i<90;i++){frames(1);if(P.room)re++}keys.KeyS=false;log('roadside dairy re-entry frames',re)}
log('errors',E);
})();
