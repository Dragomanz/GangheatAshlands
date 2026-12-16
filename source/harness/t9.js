const log=(...a)=>console.log(...a);
(function(){let T=1000;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){log('ERR',e.message,e.stack.split('\n')[1])}}}}
__NULL=true;startGame(false);frames(5);
const F=officeF();P.x=F.x;P.y=F.y+F.h/2+40;const v=mkPed(F.x,F.y,{npc:true,st:'idle'});A6LING.push({F,v,T:{x:F.x,y:F.y}});frames(20);log('lab kept on screen',A6LING.length,'vale rm',!!v.rm);
P.x=F.x;P.y=F.y;log('inside lingering lab',inside());
P.x=F.x+6000;P.y=F.y;cam.x=P.x;cam.y=P.y;frames(20);log('lab after leaving',A6LING.length,'vale rm',!!v.rm);
log('done');})();
