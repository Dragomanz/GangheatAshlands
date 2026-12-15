const log=(...a)=>console.log(...a);
(function(){let T=1000;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){log('ERR',e.message)}}}}
__NULL=true;startGame(false);frames(5);
const L=volcRoad();a3ready(L[L.length-1],2500);log('n',L.length,'VOLC',VOLC.x,VOLC.y,VOLC.r||'');
for(let i=Math.max(1,L.length-7);i<L.length;i++){const a=L[i-1],b=L[i];let hw=0,lv=0,wt=0;const n=Math.ceil(hyp(b.x-a.x,b.y-a.y)/10);for(let k=0;k<=n;k++){const x=lerp(a.x,b.x,k/n),y=lerp(a.y,b.y,k/n);if(hitWorld(x,y,12))hw++;if(onLava(x,y))lv++;if(inWaterAt(x,y))wt++}log(i,Math.round(b.x),Math.round(b.y),'len',Math.round(hyp(b.x-a.x,b.y-a.y)),'hit',hw,'lava',lv,'water',wt)}
let s='';for(let y=21900;y<=22250;y+=25){let r='';for(let x=29450;x<=29900;x+=25)r+=hitWorld(x,y,12)?'#':onLava(x,y)?'L':'.';s+=r+'\n'}log(s);
})();
