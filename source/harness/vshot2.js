const fs=require('fs');const{makeRec}=require('./rec.js');const R=require('./run.js');const out='/tmp/vshot';R.sb.__makeRec=makeRec;
R.run(`__NULL=true;startGame(false);(function(){let T=1000;globalThis.__fr=n=>{for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q)try{f(T)}catch(e){}}};__fr(5);if(M.act)cleanup();M.idx=40;menu=null;paused=false;TALK.on=false;CUT.on=false;if(typeof closeBrief==='function')closeBrief();const r=vRim();P.x=r.x+Math.cos(r.a)*30;P.y=r.y+Math.sin(r.a)*30;P.car=null;__fr(60)})()`);
function shot(name,setup){R.run(setup);R.sb.__g=makeRec({width:1100,height:760});R.sb.__L=makeRec({width:1100,height:760});
 R.run(`(function(){const o=ctx;ctx=__g;W=1100;H=760;VDK={width:1100,height:760,getContext:()=>__L};try{render()}catch(e){console.log('render err',e.message)}ctx=o})()`);
 fs.writeFileSync(out+'/'+name+'.json',JSON.stringify({w:1100,h:760,bg:'#000',ops:R.sb.__g.ops,clips:R.sb.__g.clips}));
 fs.writeFileSync(out+'/'+name+'_dk.json',JSON.stringify({w:1100,h:760,ops:R.sb.__L.ops,clips:R.sb.__L.clips}))}
shot('chamber2',`(function(){enterExit();__fr(220);cam.x=P.x;cam.y=P.y;cam.z=1.05})()`);
shot('talk2',`(function(){const C=VEGG.charles;P.x=C.x+30;P.y=C.y+50;__fr(30);TALK.t=5;cam.x=P.x;cam.y=P.y;cam.z=1.4})()`);
shot('eat',`(function(){TALK.on=false;VEGG.talking=false;P.x=VCH.cx+120;P.y=VCH.y+420;__fr(40);cam.x=P.x;cam.y=P.y;cam.z=1.2})()`);
console.log('done');
