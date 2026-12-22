/* notrails25: the old hidden 4WD trails (from Southern Legacy) are taken out.
   They wandered across the country with nothing stopping them, so they ran over landmarks, new places and paddocks.
   - the trail list and the trail mask are emptied, so the ground painter draws none, trees grow where they were and
     cars drive at the normal off-road speed there
   - ground squares painted before this ran are painted again; the map is repainted the same way if it showed them
   - the station tracks from each homestead stop where they meet a big place or a landmark
   - the tip on the start screen that mentions hidden dirt trails is reworded
   The opals placed at the old trail ends stay where they are. */
(function(){
if(typeof TRAILS==='undefined'||typeof TRAILM==='undefined'){console.warn('notrails25: no trails');return}
const n=TRAILS.length;TRAILS.length=0;TRAILM.fill(0);
/* homestead tracks: cut where they run into a big place or a landmark */
try{if(typeof D11_TRACK!=='undefined'){const P=(window.BIG24&&BIG24.places)||[],L=typeof LMK!=='undefined'?LMK:[];
 const bad=(x,y)=>P.some(q=>x>q.x0-120&&x<q.x1+120&&y>q.y0-120&&y<q.y1+120)||L.some(m=>hyp(x-m.x,y-m.y)<(m.R||600)+200);
 for(let i=D11_TRACK.length-1;i>=0;i--){const T=D11_TRACK[i],k=T.p.findIndex(([x,y])=>bad(x,y));if(k<0)continue;if(k<6){D11_TRACK.splice(i,1);continue}
  T.p=T.p.slice(0,k);T.path=null;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[a,b]of T.p){x0=Math.min(x0,a);y0=Math.min(y0,b);x1=Math.max(x1,a);y1=Math.max(y1,b)}T.x0=x0-60;T.y0=y0-60;T.x1=x1+60;T.y1=y1+60}}}catch(e){console.warn('notrails25 tracks',e)}
try{if(typeof CHUNKS!=='undefined')CHUNKS.clear()}catch(e){}
try{if(window.CANOPY&&typeof CANOPY.reset==='function')CANOPY.reset()}catch(e){}
try{for(const p of document.querySelectorAll('p.tip'))if(p.textContent.includes('Hidden dirt trails'))p.textContent=p.textContent.replace('Hidden dirt trails lead to opals.','Opals are hidden out in the bush.')}catch(e){}
console.log('notrails25: removed',n,'trails');
})();
