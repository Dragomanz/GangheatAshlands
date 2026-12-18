const log=(...a)=>console.log(...a);
(function(){let T=1000,E=0,last='';function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){E++;if(e.message!==last){last=e.message;log('ERR',e.message,(e.stack||'').split('\n').slice(1,3).join(' | '))}}}}}
__NULL=true;startGame(false);frames(5);if(M.act)cleanup();M.idx=20;menu=null;paused=false;TALK.on=false;frames(5);
const c=casinoPt();P.x=c.x;P.y=c.y;P.car=null;heat=0;
const _b=casBuild;let bt=0;casBuild=function(){const t0=performance.now();_b();bt=performance.now()-t0};
frames(60);const R=CAS.R,F=R&&R.F;log('built',!!CAS.b,'ms',bt.toFixed(1),'walls',buildings.filter(b=>b.cas).length);
if(!R){log('errors',E);return}
log('rect',R.x1-R.x0,R.y1-R.y0,'houses left in plot',buildings.filter(b=>!b.indoor&&b.x<R.x1&&b.x+b.w>R.x0&&b.y<R.y1&&b.y+b.h>R.y0).length);
function walk(key,until,max){keys[key]=true;let t=0;while(!until()&&t<(max||8)){frames(1);t+=.016}keys[key]=false;return until()?t.toFixed(1)+'s':'BLOCKED at '+Math.round(P.x-F.x)+','+Math.round(P.y-F.y)}
P.x=F.x;P.y=R.y1+80;frames(30);log('outside alpha',CAS.a.toFixed(2),'inside()',inside());
log('walk in front door',walk('KeyW',()=>P.y<F.y));frames(30);log('inside alpha',CAS.a.toFixed(2),'inside()',inside());
log('walk to stage',walk('KeyW',()=>P.y<F.y-440));
log('walk back out',walk('KeyS',()=>P.y>R.y1+40,14));frames(30);log('outside again alpha',CAS.a.toFixed(2),'inside()',inside());
P.x=R.x1-60;P.y=(R.staff[0]+R.staff[1])/2;frames(5);log('staff door out',walk('KeyD',()=>P.x>R.x1+30));
P.x=R.x1+60;frames(3);log('staff door in',walk('KeyA',()=>P.x<R.x1-80));
P.x=F.x-200;P.y=F.y-150;frames(3);log('west wall blocks',walk('KeyA',()=>P.x<R.x0-10,2));
for(const[dx,dy]of[[0,-280],[-240,-470],[240,-470],[230,-180],[-230,-180],[-240,20],[240,100],[0,-380]]){P.x=F.x+dx;P.y=F.y+dy;frames(2);const sx=P.x,sy=P.y;log('spot',dx,dy,'pushed',Math.round(hyp(P.x-F.x-dx,P.y-F.y-dy)),'exit',walk('KeyS',()=>P.y>R.y1+40,14)!=null?(P.y>R.y1+40?'ok':'stuck'):'')}
const car=mkCar('sedan',F.x,R.y1+140,-PI/2,null,'#222');P.x=car.x+40;P.y=car.y;frames(2);P.car=car;car.driver='p';
keys.KeyW=true;for(let i=0;i<200;i++)frames(1);keys.KeyW=false;log('drive at door: car y vs door',Math.round(car.y-R.y1),'x',Math.round(car.x-F.x));
P.car=null;car.x=F.x+100;car.y=F.y-200;frames(3);log('car inside put out', Math.round(car.x-F.x),Math.round(car.y-R.y1));
log('errors',E);
globalThis.__cas={R,F};
})();
