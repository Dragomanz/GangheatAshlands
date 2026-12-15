(()=>{const L=(...a)=>console.log(...a);
for(const k of ['pso','kai','ble','oam','gmn','tiu','wka','tea','alx','crm','hkk','wsz','ivc','chc','dud'])if(CBY[k]){const C=CBY[k];L(k,C.n,Math.round(C.x0),Math.round(C.y0),C.w,C.h)}
L('VOLC',JSON.stringify(VOLC));
const W=RAILS.find(r=>r.n==='Westlander');L('west pts',W.p.length,JSON.stringify(W.p.filter((q,i)=>i%Math.ceil(W.p.length/14)===0).map(q=>q.map(Math.round))));
const g=CBY.gor;L('gor rail d',Math.round(railNear(W,g.x0+400,g.y0+400)),'len',Math.round(W.len));const mb=CBY.zqn;L('zqn rail d',Math.round(railNear(W,mb.x0+1200,mb.y0+1000)));
for(const rv of RIVERS.filter(r=>/Kestrel|Marrin/.test(r.n)))L('river',rv.n,JSON.stringify((rv.p||rv.pts||[]).slice(0,8).map(q=>Array.isArray(q)?q.map(Math.round):[Math.round(q.x),Math.round(q.y)])));
L('nodes',NODES.length);
const ks=CBY.nsn;for(const t of ['pso','ble','kai','oam']){const C=CBY[t];if(!C)continue;const p=roadRoute([{x:ks.x0+600,y:ks.y0+400},{x:C.x0+C.w/2,y:C.y0+C.h/2}]);let d=0;for(let i=1;i<p.length;i++)d+=hyp(NODES[p[i]].x-NODES[p[i-1]].x,NODES[p[i]].y-NODES[p[i-1]].y);L('route nsn->',t,p.length,Math.round(d))}
})();
