/* 1.2x preview: landmarks across the country. Each one is a group of peaks, so it has real height, roads go round it,
   you can climb it, and it is painted with its own look (lmDraw). Positions are fixed points on the blueprint,
   picked clear of roads, towns and rivers. No random numbers are drawn here, so nothing else on the map moves. */
var LMK=[];
{const at=(u,v)=>PJ(...FC(u,v)),Hh=(a,b,c)=>{const h=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return h-Math.floor(h)};
 const put=(L,parts)=>{L.parts=parts;let R=0;for(const q of parts)R=Math.max(R,hyp(q.x-L.x,q.y-L.y)+q.r*1.25);L.R=L.R||R;LMK.push(L);
  for(const q of parts)for(let i=PEAKS.length-1;i>=0;i--){const p=PEAKS[i];if(p.lm||p.rg==='named')continue;if(hyp(p.x-q.x,p.y-q.y)<(p.r+q.r)*.8+150)PEAKS.splice(i,1)}
  parts.forEach((q,k)=>PEAKS.push(Object.assign(q,{s:Math.floor(Hh(q.x,q.y,1)*1e6),rg:'landmark',lm:L.k,L,lk:k})))};
 const scatter=(cx,cy,n,R,r0,r1,seed,gap)=>{const out=[];for(let t=0;out.length<n&&t<600;t++){const a=Hh(seed,t,2)*Math.PI*2,d=Math.sqrt(Hh(seed,t,3))*R,r=r0+Hh(seed,t,4)*(r1-r0),x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d;
  if(out.some(o=>hyp(o.x-x,o.y-y)<(o.r+r)*gap))continue;out.push({x,y,r})}return out};
 const slab=(k,n,cx,cy,ang,len,r,h)=>{const ux=Math.cos(ang),uy=Math.sin(ang),seg=len/n,parts=[];for(let i=0;i<n;i++){const t=-len/2+seg*(i+.5);parts.push({x:cx+ux*t,y:cy+uy*t,r,h,sl:[i?t-seg/2:-1e9,i<n-1?t+seg/2:1e9]})}return parts};
 /* Red Heart Rock: one huge red monolith (like Uluru) */
 {const[x,y]=at(90.61,83.77),ang=-.3,len=1850,wid=780;put({k:'mono',n:'Red Heart Rock',x,y,ang,len,wid,msg:'Red Heart Rock. The biggest single rock in the Ashlands, and it glows red at sunset'},slab('mono',5,x,y,ang,len-500,430,.27))}
 /* Many Heads: a cluster of rounded red domes (like Kata Tjuta) */
 {const[x,y]=at(82.16,89.07);put({k:'dome',n:'Many Heads',x,y,msg:'Many Heads. Thirty-odd red domes, and the wind howls between them'},scatter(x,y,9,820,190,340,11,.95).map(o=>({...o,h:.12+Hh(o.x,o.y,5)*.12})))}
 /* the Devil's Eggs: big round boulders balanced in the spinifex (like the Devil's Marbles) */
 {const[x,y]=at(101,56);put({k:'egg',n:"The Devil's Eggs",x,y,msg:"The Devil's Eggs. Locals say the devil laid them and never came back"},scatter(x,y,17,560,48,110,23,1.15).map(o=>({...o,h:.05})))}
 /* Starfall Crater: a meteorite crater with a white salt floor (like Wolfe Creek) */
 {const[x,y]=at(62,50),Rr=720,n=12,parts=[];for(let i=0;i<n;i++){const a=(i+.5)/n*Math.PI*2;parts.push({x:x+Math.cos(a)*Rr,y:y+Math.sin(a)*Rr,r:400,h:.1})}
  put({k:'crater',n:'Starfall Crater',x,y,Rr,R:Rr+520,msg:'Starfall Crater. A meteorite hit here long before anyone was around to see it'},parts)}
 /* the Beehives: striped orange and black domes (like the Bungle Bungles) */
 {const[x,y]=at(47,47);put({k:'hive',n:'The Beehives',x,y,msg:'The Beehives. Striped domes of orange and black, older than the dinosaurs'},scatter(x,y,11,880,170,280,37,.92).map(o=>({...o,h:.16+Hh(o.x,o.y,6)*.07})))}
 /* the Breaker: a granite cliff shaped like a wave about to crash (like Wave Rock) */
 {const[x,y]=at(29.61,88.31),ang=.35,len=1150,wid=300;put({k:'wave',n:'The Breaker',x,y,ang,len,wid,msg:'The Breaker. A wave of stone, frozen just before it crashes'},slab('wave',3,x,y,ang,len-300,300,.13))}
 /* the Needles: steep volcanic spires in green country (like the Glass House Mountains) */
 {const[x,y]=at(159.49,66.79);put({k:'spire',n:'The Needles',x,y,msg:'The Needles. Old volcano plugs, standing up out of the farmland'},scatter(x,y,5,900,170,270,41,1.4).map(o=>({...o,h:.22+Hh(o.x,o.y,7)*.05})))}
 /* the Table Hills: flat-topped red mesas near the salt flats (like the Breakaways) */
 {const[x,y]=at(111.61,88.71);put({k:'mesa',n:'The Table Hills',x,y,msg:'The Table Hills. Flat tops, sheer sides, and a long way down'},scatter(x,y,4,950,260,400,53,1.25).map(o=>({...o,h:.19})))}
 /* the Ten Sisters: limestone stacks standing in the surf (like the Twelve Apostles) */
 {const[x,y]=at(80,107);put({k:'stack',n:'The Ten Sisters',x,y,msg:'The Ten Sisters. Limestone stacks the sea has cut off from the cliffs'},scatter(x,y,10,620,50,105,67,1.6).map(o=>({...o,h:.08})))}
}
