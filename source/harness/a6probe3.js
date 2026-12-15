(()=>{const L=(...a)=>console.log(...a);const V=VOLC,cs={x:28615,y:22320};
const ang=Math.atan2(cs.y-V.y,cs.x-V.x);L('ang',ang.toFixed(3));
for(const da of [-.5,-.25,0,.25,.5])for(const r of [700,900,1100,1300,1500,1800]){const a=ang+da,x=V.x+Math.cos(a)*r,y=V.y+Math.sin(a)*r;a3ready({x,y},300);
 L('da',da,'r',r,Math.round(x),Math.round(y),'g',onGround(x,y)?1:0,'void',isVoid(x,y)?1:0,'wat',inWaterAt(x,y)?1:0,'hit',hitWorld(x,y,20)?1:0,'lava',onLava(x,y)?1:0,'t',tAt(x,y),'node',Math.round((()=>{const i=nearestNode(x,y,3000);return i>=0?hyp(NODES[i].x-x,NODES[i].y-y):-1})()))}
const ci=nearestNode(cs.x,cs.y,2000);L('caldor node',ci,ci>=0?JSON.stringify([Math.round(NODES[ci].x),Math.round(NODES[ci].y)]):'');
L('towns',JSON.stringify(TOWNS.filter(t=>hyp(t.x-V.x,t.y-V.y)<5000).map(t=>[t.n,Math.round(t.x),Math.round(t.y)])));
const K=RIVERS.find(r=>/Kestrel/.test(r.n));const pts=(K.p||K.pts);L('kestrel n',pts.length,'w',K.w);
for(let i=0;i<pts.length;i++){const q=Array.isArray(pts[i])?{x:pts[i][0],y:pts[i][1]}:pts[i];L(' k',i,Math.round(q.x),Math.round(q.y),'boatB',boatBlocked(q.x,q.y)?1:0)}
const ah=CBY.ash;L('ash',ah.n,ah.x0,ah.y0,ah.w,ah.h);
L('heat->stars',[0.5,1,1.5,2].map(h=>Math.floor(h)).join(','));
L('kestrel city',CBY.pic.n);L('lights',JSON.stringify(LIGHTS.map(l=>[l.n,Math.round(l.x),Math.round(l.y)])));
})();
