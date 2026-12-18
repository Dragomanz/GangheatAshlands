const fs=require('fs');const{makeRec}=require('./rec.js');const R=require('./run.js');const out='/tmp/a7shot';fs.mkdirSync(out,{recursive:true});R.sb.__makeRec=makeRec;
R.run(`__NULL=true;startGame(false);(function(){let T=1000;globalThis.__fr=n=>{for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q)try{f(T)}catch(e){}}};__fr(5)})()`);
function begin(mi){R.run(`(function(){if(M.act)cleanup();M.idx=${mi};P.alive=true;P.hp=100;const g=giverPt(MIS[${mi}]);if(P.car){P.car.driver=null;P.car=null}P.x=g.x;P.y=g.y+10;__fr(3);if(!M.act)startMission();while(M.act&&M.steps[M.si].k==='talk'){stepDone(M.steps[M.si]);TALK.on=false}TALK.on=false})()`)}
function shot(name,setup,day){R.run(setup);R.sb.__g=makeRec({width:1100,height:760});R.run(`(function(){const o=ctx;ctx=__g;W=1100;H=760;${day?'DAYOFF=GT-64.8;':''}try{render()}catch(e){console.log('render err',e.message)}ctx=o})()`);fs.writeFileSync(out+'/'+name+'.json',JSON.stringify({w:1100,h:760,bg:'#000',ops:R.sb.__g.ops,clips:R.sb.__g.clips}))}
begin(44);shot('tremors',`(function(){if(M.ref){P.x=M.ref.x;P.y=M.ref.y;M.ref.driver='player';P.car=M.ref}__fr(5);const s=M.steps[M.si];s.el=s.tot*.7;__fr(60);cam.x=(P.x+VOLC.x)/2;cam.y=(P.y+VOLC.y)/2;cam.z=.45})()`,1);
begin(45);shot('ashfall',`(function(){__fr(150);cam.x=P.x;cam.y=P.y;cam.z=1.1})()`,1);
begin(46);shot('convoy',`(function(){const fc=M.a7fast;if(fc){P.x=fc.x;P.y=fc.y;fc.driver='player';P.car=fc}__fr(10);const s=M.steps[M.si];const c=s.trucks[1];P.car.x=c.x-80;P.car.y=c.y-60;__fr(3);cam.x=c.x;cam.y=c.y;cam.z=1})()`,1);
begin(48);shot('floor1',`(function(){__fr(80);cam.x=R7.f[0].cx;cam.y=R7.f[0].cy;cam.z=1.15})()`,0);
shot('floor4',`(function(){const s=M.steps[M.si];for(let k=0;k<3;k++){for(const p of s.list)p.st='down';__fr(5);const st=a7stairs(R7.f[s.sec]);P.x=st.x;P.y=st.y;__fr(70)}__fr(20);cam.x=R7.f[3].cx;cam.y=R7.f[3].cy;cam.z=1.15})()`,0);
begin(49);shot('roof',`(function(){__fr(90);while(M.act&&M.steps[M.si].k==='talk'){stepDone(M.steps[M.si]);TALK.on=false}__fr(20);cam.x=R7.roof.cx;cam.y=R7.roof.cy;cam.z=.85})()`,0);
shot('pent',`(function(){const s=M.steps[M.si];if(s.T){s.T.st='down'}__fr(5);while(M.act&&M.steps[M.si].k==='talk'){stepDone(M.steps[M.si]);TALK.on=false}__fr(90);cam.x=R7.pent.cx;cam.y=R7.pent.cy;cam.z=.85})()`,0);
console.log('done');
