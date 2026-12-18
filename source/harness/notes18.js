const log=(...a)=>console.log(...a);
(function(){let T=1000,E=0;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){E++;if(E<6)log('ERR',e.message,(e.stack||'').split('\n').slice(1,4).join(' | '))}}}}
__NULL=true;startGame(false);frames(5);
function begin(n){if(M.act)cleanup();const mi=MIS.findIndex(m=>m.n===n);M.idx=mi;P.alive=true;P.hp=100;heat=0;if(P.car){P.car.driver=null;P.car=null}const g=giverPt(MIS[mi]);P.x=g.x;P.y=g.y+10;frames(3);startMission();frames(3);
 let k=0;while(M.act&&M.steps[M.si].k==='talk'&&k++<5){stepDone(M.steps[M.si]);frames(3)}TALK.on=false;return mi}
for(const n of['The Pit','Croc Country','Monsoon']){begin(n);frames(240);log(n,'running', !!M.act,'step',M.si,'errors',E)}
// Croc Country fade
begin('Croc Country');stepDone(M.steps[M.si]);frames(2);TALK.on=false;log('croc step',M.si,M.steps[M.si].k,'night',M.a6night);
// Ore Train
begin('Ore Train');let s=M.steps[M.si];log('ore step',M.si,s.k);frames(30);const Tr=M.mtrain,WR=westR();const w=trainCars(Tr).filter(Boolean)[15];M.a6ride={d:railNear(WR,w.x,w.y),v:0};frames(5);log('boarded, step',M.si);
s=M.steps[M.si];frames(10);M.a6ride.d=Tr.d+40;frames(5);s=M.steps[M.si];log('now step',M.si,s.k,s.jump?'jump':'' ,'lim',s.lim,'txt',s.txtf&&s.txtf());
let t=0;while(t<1){M.a6ride&&(M.a6ride.v=13);frames(1);t+=.016}log('after edge push: on train',!!M.a6ride,'off',s.off,'hp',Math.round(P.hp));
t=0;while(M.act&&M.steps[M.si]===s&&t<30){frames(1);t+=.016}log('derail after',t.toFixed(1),'s; step',M.si,M.act&&M.steps[M.si].k,'derailed',!!Tr.derailed,'act',!!M.act,'lastFail',typeof lastFail!=='undefined'?lastFail:'');
// Ore Train: stay on -> fail
begin('Ore Train');frames(30);{const T2=M.mtrain,w2=trainCars(T2).filter(Boolean)[15];M.a6ride={d:railNear(WR,w2.x,w2.y),v:0};frames(5);frames(10);M.a6ride.d=T2.d+40;frames(5);t=0;const s2=M.steps[M.si];log('s2',M.si,s2.k,s2.jump,s2.lim,s2.dd,T2.d,T2.v);while(M.act&&M.steps[M.si]===s2&&t<90){slowmo=0;P.hp=100;P.alive=true;frames(1);t+=.016;if(Math.abs(t%10)<.016)log('dbg',t.toFixed(0),s2.el.toFixed(1),TALK.on,CUT.on,state,paused,menu,deadT)}log('stayed on: act',!!M.act,'t',t.toFixed(1),'el',s2.el,'Td',T2.d,'v',T2.v,'ride',!!M.a6ride)}
// Show the Books
begin('Show the Books');log('books step',M.si,M.steps[M.si].k);stepDone(M.steps[M.si]);frames(3);s=M.steps[M.si];log('hunt step',M.si,s.k,'bosses',(s.boss||[]).length);
for(const m of s.moles){m.out=1;m.st='down'}frames(3);log('step now',M.si,M.steps[M.si].k,'meet',!!M.a6meet,'peds',M.a6meet&&M.a6meet.peds.length,'TALK',TALK.on,'cam z',cam.z.toFixed(2));
frames(120);log('cam',Math.round(cam.x-M.a6meet.x),Math.round(cam.y-M.a6meet.y),'z',cam.z.toFixed(2));const ps=M.a6meet.peds;const vis2=ps.every(p=>Math.abs(p.x-cam.x)*cam.z<W/2&&Math.abs(p.y-cam.y)*cam.z<H/2);log('all in frame',vis2,'W,H',W,H);
skipTalk();frames(5);log('after talk: meet',M.a6meet,'act',!!M.act,'idx',M.idx,'peds gone',ps.every(p=>p.rm));
log('errors',E)})();
