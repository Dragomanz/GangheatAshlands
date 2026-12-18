const log=(...a)=>console.log(...a);
(function(){let T=1000,E=0,last='';function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){E++;if(e.message!==last){last=e.message;log('ERR',e.message,(e.stack||'').split('\n').slice(1,3).join(' | '))}}}}}
__NULL=true;startGame(false);frames(5);if(M.act)cleanup();M.idx=20;menu=null;paused=false;TALK.on=false;frames(5);
const c=casinoPt();P.x=c.x;P.y=c.y;P.car=null;heat=0;frames(40);const R=CAS.R,F=R.F;
/* can Dez walk from every open spot inside to the street? flood fill on a 10 px grid */
const S=10,gx0=R.x0-60,gy0=R.y0-60,GW=Math.ceil((R.x1-R.x0+120)/S),GH=Math.ceil((R.y1-R.y0+200)/S);const free=new Uint8Array(GW*GH);
for(let j=0;j<GH;j++)for(let i=0;i<GW;i++)free[j*GW+i]=hitWorld(gx0+i*S,gy0+j*S,7)?0:1;
const seen=new Uint8Array(GW*GH),q=[];for(let i=0;i<GW;i++){const j=GH-1;if(free[j*GW+i]){seen[j*GW+i]=1;q.push(j*GW+i)}}
while(q.length){const k=q.pop(),i=k%GW,j=(k/GW)|0;for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=i+di,b=j+dj;if(a<0||b<0||a>=GW||b>=GH)continue;const n=b*GW+a;if(free[n]&&!seen[n]){seen[n]=1;q.push(n)}}}
let open=0,cut=0,ex=[];for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=gx0+i*S,y=gy0+j*S;if(!casIn(x,y,-24))continue;const k=j*GW+i;if(!free[k])continue;open++;if(!seen[k]){cut++;if(ex.length<6)ex.push([x-F.x,y-F.y])}}
log('inside open cells',open,'cut off from the street',cut,JSON.stringify(ex));
/* the mission floor is clear of anything solid */
let solid=0;for(let x=F.x-F.w/2+8;x<F.x+F.w/2;x+=10)for(let y=F.y-F.h/2+8;y<F.y+F.h/2;y+=10)if(hitWorld(x,y,6))solid++;log('solid spots on the mission floor',solid);
log('house rules door step solid?',!!hitWorld(F.x,F.y+165,7),'cash cage door step solid?',!!hitWorld(F.x,F.y+170,7));
/* cars at the door */
const car=mkCar('sedan',F.x,R.y1+60,-PI/2,null,'#222');for(let i=0;i<60;i++){car.x=F.x+(i%3-1)*20;if(i%20===0){car.y=R.y1+10;}car.vy=-260;car.vx=0;frames(1)}log('car rammed at door ends at',Math.round(car.y-R.y1),'(needs > 0)');
car.x=F.x;car.y=F.y;frames(2);log('car in the middle moved to',Math.round(car.x-F.x),Math.round(car.y-R.y1));
log('errors',E);
})();
