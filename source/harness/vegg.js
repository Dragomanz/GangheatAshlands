const log=(...a)=>console.log(...a);
(function(){let T=1000,E=0,last='';function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){E++;if(e.message!==last){last=e.message;log('ERR',e.message,(e.stack||'').split('\n').slice(1,3).join(' | '))}}}}}
__NULL=true;startGame(false);frames(5);if(M.act)cleanup();M.idx=40;menu=null;paused=false;TALK.on=false;frames(5);
const r=vRim();log('rim hit',!!hitWorld(r.x,r.y,7),'dist',Math.round(hyp(r.x-VOLC.x,r.y-VOLC.y)));
P.x=r.x+Math.cos(r.a)*30;P.y=r.y+Math.sin(r.a)*30;P.car=null;heat=2;P.hp=40;frames(10);
log('canJump',vCanJump(),'cash',P.cash);
enterExit();frames(20);log('phase',VEGG.ph,'pos dist to V',Math.round(hyp(P.x-VOLC.x,P.y-VOLC.y)));
frames(110);log('in',VEGG.in,'phase',VEGG.ph,'at land',Math.round(P.x-VCH.land.x),Math.round(P.y-VCH.land.y),'inside()',inside(),'heat',heat,'alive',P.alive,'charles',!!VEGG.charles,'built',VCH_BUILT);
// walls: walk left/right/up
function walk(key,until,max){keys[key]=true;let t=0;while(!until()&&t<(max||8)){frames(1);t+=.016}keys[key]=false;return until()?t.toFixed(1)+'s':'stopped at '+Math.round(P.x-VCH.x)+','+Math.round(P.y-VCH.y)}
log('walk west',walk('KeyA',()=>P.x<VCH.x,3));
P.x=VCH.land.x;P.y=VCH.land.y;frames(2);log('walk east',walk('KeyD',()=>P.x>VCH.x+VCH.w,3));
P.x=VCH.cx+150;P.y=VCH.land.y;frames(2);log('walk north',walk('KeyW',()=>P.y<VCH.y+100,3));
// talk to Charles
P.x=VCH.land.x;P.y=VCH.land.y;frames(30);
const C=VEGG.charles;let t=0;while(!TALK.on&&t<8){const a=Math.atan2(C.y-P.y,C.x-P.x);keys.KeyW=Math.sin(a)<-.38;keys.KeyS=Math.sin(a)>.38;keys.KeyA=Math.cos(a)<-.38;keys.KeyD=Math.cos(a)>.38;frames(1);t+=.016}
keys.KeyW=keys.KeyS=keys.KeyA=keys.KeyD=false;log('talk started',TALK.on,'after',t.toFixed(1),'lines',TALK.lines.length,TALK.lines[0]&&TALK.lines[0][0]);
for(let i=0;i<40&&TALK.on;i++){frames(20);talkNext();talkNext()}frames(10);
log('talk over',!TALK.on,'egg',EGG.found.has('charles'),'hp',P.hp,'ar',P.ar,'cash',P.cash);
// walk away and back: second talk
P.x=VCH.land.x;P.y=VCH.land.y;frames(10);P.x=C.x+40;P.y=C.y+40;frames(10);log('second talk',TALK.on,TALK.lines[0]&&TALK.lines[0][1].slice(0,30));for(let i=0;i<10&&TALK.on;i++){frames(20);talkNext();talkNext()}frames(5);
// peds spawning in chamber
P.x=VCH.land.x;P.y=VCH.land.y;frames(600);log('peds in chamber',peds.filter(p=>chIn(p.x,p.y)&&!p.rm).map(p=>(p.kname||'')+(p===FRED?'FRED':'')+(p.npc?'n':'')+(p.keep?'k':'')+p.st).join(' '),'cars',cars.filter(c=>chIn(c.x,c.y)).length);
// exit by stairs
log('walk to steps',walk('KeyS',()=>VEGG.ph!=='' ,6));frames(80);log('out: in',VEGG.in,'phase',VEGG.ph,'dist to rim',Math.round(hyp(P.x-r.x,P.y-r.y)),'inside()',inside(),'charles gone',!VEGG.charles);
// can't jump during a mission
M.act={n:'x'};log('canJump in mission',vCanJump());M.act=null;
// E at the steps
enterExit();frames(200);log('jump again in',VEGG.in);P.x=VCH.cx;P.y=VCH.exitY-60;frames(2);enterExit();frames(80);log('E at steps out',!VEGG.in,'phase',VEGG.ph);
log('errors',E);
})();
