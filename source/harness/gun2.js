const log=(...a)=>console.log(...a);
(function(){let T=1000,E=0,last='';function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){E++;if(e.message!==last){last=e.message;log('ERR',e.message,(e.stack||'').split('\n').slice(1,4).join(' | '))}}}}}
__NULL=true;startGame(false);frames(5);
log('MIS',MIS.length);
for(const idx of [40,43,44]){if(M.act)cleanup();M.idx=idx;menu=null;paused=false;TALK.on=false;CUT.on=false;E=0;last='';frames(60);
 const z=ZONES.find(z=>z.t==='enter'&&z.shop==='guns'&&z.C&&z.C.n==='Port Solano');P.alive=true;P.hp=100;heat=0;P.x=z.door.x;P.y=z.door.y;P.inZone=null;frames(5);
 let t=0;keys.KeyS=true;while(P.room&&t<6){frames(1);t+=.016}keys.KeyS=false;
 log('idx',idx,'act',!!M.act,'entered/now room',!!P.room,'t',t.toFixed(1),'errors',E)}
})();
