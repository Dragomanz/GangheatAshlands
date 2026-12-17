const log=(...a)=>console.log(...a);
(function(){let T=1000,E=0;function frames(n,ms=16){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=ms;for(const f of q){try{f(T)}catch(e){E++;if(E<4)log('ERR',e.message,(e.stack||'').split('\n')[1])}}}}
__NULL=true;startGame(false);frames(5);
const NI=MIS.map((m,i)=>a2nightOf(m)!=null?i:-1).filter(i=>i>=0);log('night missions',NI.length,NI.map(i=>MIS[i].n+'@'+MIS[i]._nf).join(', '));
const mi=NI[2],f=MIS[mi]._nf;
function setTod(t){A2NF=null;DAYOFF=GT-((t-.32+1)%1)*360}
// 1: away from giver, noon
if(M.act)cleanup();M.idx=mi;P.alive=true;P.hp=100;heat=0;if(P.car){P.car.driver=null;P.car=null}
const g=giverPt(MIS[mi]);P.x=g.x+900;P.y=g.y;setTod(.5);A2NW=null;let t=0,brief=0,called=0,dk=[];
while(t<120){frames(1);t+=.016;if(menu==='brief')brief=1;if(!called&&CALL.q.length){called=t;log('call at',t.toFixed(1),'s tod',a2tod().toFixed(3),'dark',dark.toFixed(2),JSON.stringify(CALL.q[0]).slice(0,120))}if(Math.abs(t%5)<.016)dk.push([t.toFixed(0),a2tod().toFixed(3),GT.toFixed(1),TALK.on?1:0,CUT.on?1:0,P.room?1:0,A2NW&&A2NW.rate.toFixed(2)].join('/'));if(called&&t>called+1)break}
log('away: brief',brief,'called',called?called.toFixed(1):'no','dark samples',dk.join(' '));
// 2: at the giver, morning
cleanup();M.idx=mi;A2NW=null;CALL.q.length=0;P.x=g.x;P.y=g.y+10;setTod(.3);M.cool=false;t=0;let bt=0;
while(t<40){frames(1);t+=.016;if(menu==='brief'){bt=t;break}}log('at giver from .30: brief after',bt?bt.toFixed(1):'never','tod',a2tod().toFixed(3));
if(menu==='brief'){startMission();frames(2)}log('started',M.act&&M.act.n,'tod',a2tod().toFixed(3));
// 3: start a night mission at noon directly (forced): sky should ease over ~4 s
cleanup();closeBrief&&closeBrief();M.idx=mi;setTod(.5);A2NW={i:mi,ok:1};startMission();const s=[];for(let k=0;k<6;k++){s.push(dark.toFixed(2)+'/'+a2tod().toFixed(2));frames(60)}log('forced start, per second dark/tod:',s.join(' '),'target',f);
log('errors',E)})();
