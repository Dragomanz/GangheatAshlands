const log=(...a)=>console.log(...a);
(function(){let T=1000;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){log('ERR',e.message)}}}}
__NULL=true;startGame(false);frames(5);
const C=checkPts();C.forEach((cp,i)=>{a3ready(cp,900);log(i,Math.round(cp.x),Math.round(cp.y),'clear',a6clear(cp.by).toFixed(2),cp.by.map(b=>Math.round(b.x)+','+Math.round(b.y)).join(' '))});
const cp=C[0];let s='';for(let y=cp.y-700;y<=cp.y+700;y+=40){let r='|';for(let x=cp.x-700;x<=cp.x+700;x+=40){let ch=hitWorld(x,y,14)?'#':inWaterAt(x,y)?'~':!onGround(x,y)?'?':'.';for(const b of cp.by)if(hyp(b.x-x,b.y-y)<25)ch='B';if(hyp(cp.x-x,cp.y-y)<25)ch='X';r+=ch}s+=r+'\n'}log(s);
})();
