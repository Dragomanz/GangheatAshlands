/* the furthest point from the sea: the spot on the mainland that is furthest, as the crow flies, from the open sea
   (lakes and rivers inland do not count). Worked out once at load from the terrain map, so it always matches the map
   it is in. It gets a cairn and a sign in the world and a marker on the big map and the minimap. */
(function(){
if(typeof TERR==='undefined'||typeof eggsUpd!=='function'||typeof eggsDrawGround!=='function'){console.warn('iso24: hooks missing');return}
const B=8,BW=Math.ceil(MW/B),BH=Math.ceil(MH/B),ok=new Uint8Array(BW*BH).fill(1),wet=new Uint8Array(BW*BH);
const yMax=Math.floor((WH-5000)/MS);/* the indoor area below the map is not part of the land */
for(let j=0;j<MH;j++){const bj=(j/B|0)*BW,row=j*MW,low=j>=yMax;for(let i=0;i<MW;i++){const t=TERR[row+i],k=bj+(i/B|0);
 if(low||!(t&1)||(t&(8|256|16384|32768)))ok[k]=0;if(!(t&1)&&!low)wet[k]=1}}
/* the open sea: water joined to the edge of the map */
const sea=new Uint8Array(BW*BH),q=[];const seed=k=>{if(wet[k]&&!sea[k]){sea[k]=1;q.push(k)}};
for(let i=0;i<BW;i++){seed(i);seed((BH-1)*BW+i)}for(let j=0;j<BH;j++){seed(j*BW);seed(j*BW+BW-1)}
while(q.length){const k=q.pop(),i=k%BW,j=k/BW|0;for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]]){const i2=i+di,j2=j+dj;if(i2<0||j2<0||i2>=BW||j2>=BH)continue;seed(j2*BW+i2)}}
/* rough distance first (chamfer), then the exact distance for the best few hundred spots */
const E=new Float32Array(BW*BH);for(let k=0;k<E.length;k++)E[k]=sea[k]?0:1e9;
for(let j=0;j<BH;j++)for(let i=0;i<BW;i++){const k=j*BW+i;let d=E[k];if(i>0)d=Math.min(d,E[k-1]+3);if(j>0){d=Math.min(d,E[k-BW]+3);if(i>0)d=Math.min(d,E[k-BW-1]+4);if(i<BW-1)d=Math.min(d,E[k-BW+1]+4)}E[k]=d}
for(let j=BH-1;j>=0;j--)for(let i=BW-1;i>=0;i--){const k=j*BW+i;let d=E[k];if(i<BW-1)d=Math.min(d,E[k+1]+3);if(j<BH-1){d=Math.min(d,E[k+BW]+3);if(i<BW-1)d=Math.min(d,E[k+BW+1]+4);if(i>0)d=Math.min(d,E[k+BW-1]+4)}E[k]=d}
const coast=[];for(let j=1;j<BH-1;j++)for(let i=1;i<BW-1;i++){const k=j*BW+i;if(sea[k]&&(!sea[k-1]||!sea[k+1]||!sea[k-BW]||!sea[k+BW]))coast.push(i,j)}
const cand=[];for(let k=0;k<E.length;k++)if(ok[k]&&E[k]<1e8)cand.push(k);cand.sort((a,b)=>E[b]-E[a]);
const pk=typeof PEAKS!=='undefined'?PEAKS:[],bs=B*MS;let best=-1,bk=-1;
for(const k of cand.slice(0,400)){const i=k%BW,j=k/BW|0;let d=1e18;for(let c=0;c<coast.length;c+=2){const dx=coast[c]-i,dy=coast[c+1]-j,v=dx*dx+dy*dy;if(v<d)d=v}d=Math.sqrt(d);
 if(d<=best)continue;const x=(i+.5)*bs,y=(j+.5)*bs;if(pk.some(p=>Math.abs(p.x-x)<p.r+400&&hyp(p.x-x,p.y-y)<p.r*.62+70))continue;best=d;bk=k}
if(bk<0){console.warn('iso24: no spot');return}
const mpu=typeof MPU!=='undefined'?MPU:1/9,S={x:((bk%BW)+.5)*bs,y:((bk/BW|0)+.5)*bs,sea:Math.round(best*bs*mpu),seen:false};window.ISO24=S;
const fm=m=>m>=1000?(m/1000).toFixed(1)+' km':Math.round(m/10)*10+' m',seaTxt=fm(S.sea);
/* in the world: a stone cairn and a sign, standing on the raised ground */
const _g=eggsDrawGround;eggsDrawGround=function(){_g.apply(this,arguments);if(P.room||!vis(S.x,S.y,200))return;const on=zIn(S.x,S.y);try{const x=S.x,y=S.y;
 ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(x+5,y+6,30,15,0,0,TAU);ctx.fill();
 for(const[dx,dy,r,c]of[[-14,4,13,'#8a7d6e'],[12,5,12,'#7b6f61'],[0,-2,14,'#9a8c7b'],[-6,-14,10,'#a89a88'],[6,-15,9,'#8f8272'],[0,-25,8,'#b3a592']]){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x+dx,y+dy,r,r*.8,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(40,30,20,.35)';ctx.lineWidth=1.5;ctx.stroke()}
 if(cam.z<.5)return;const sx=x+56,sy=y+8;ctx.fillStyle='#5b4330';ctx.fillRect(sx-2,sy-26,4,28);ctx.fillStyle='#e9e1c9';ctx.fillRect(sx-58,sy-46,116,22);
 ctx.font='600 9px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#3a2a1c';ctx.fillText('FURTHEST POINT FROM THE SEA',sx,sy-40);ctx.fillText(seaTxt+' to the nearest coast',sx,sy-30)}catch(e){}finally{zOut(on)}};
const _u=eggsUpd;eggsUpd=function(dt){_u.apply(this,arguments);try{if(!S.seen&&state==='play'&&P.alive&&Math.hypot(P.x-S.x,P.y-S.y)<180){S.seen=true;toast('The furthest point from the sea in the Ashlands: '+seaTxt+' to the nearest coast','#e9e1c9')}}catch(e){}};
/* on the maps: a diamond marker */
const mark=(mp,big)=>{const[a,b]=mp(S.x,S.y);ctx.save();ctx.translate(a,b);ctx.rotate(PI/4);const r=big?6:3.5;ctx.fillStyle='#2b2118';ctx.strokeStyle='#f3ead2';ctx.lineWidth=big?2.5:1.5;ctx.fillRect(-r,-r,r*2,r*2);ctx.strokeRect(-r,-r,r*2,r*2);ctx.restore();
 if(big){ctx.font='600 12px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext('Furthest point from the sea',a,b-16,'#f3ead2',3)}};
if(typeof pmapDraw==='function'){const _p=pmapDraw;pmapDraw=function(mp){_p(mp);try{mark(mp,true)}catch(e){}}}
if(typeof pmapMini==='function'){const _m=pmapMini;pmapMini=function(mp){_m(mp);try{mark(mp,false)}catch(e){}}}
console.log('iso24: furthest point from the sea',Math.round(S.x),Math.round(S.y),seaTxt,'to the nearest coast');
})();
