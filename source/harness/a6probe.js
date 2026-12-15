(()=>{const L=(...a)=>console.log(...a);
for(const k of ['zqn','pic','nsn','ash','gor','psn','bal','yrg']){const C=CBY[k];if(C)L(k,C.n,Math.round(C.x0),Math.round(C.y0),C.w,C.h)}
L('cities',CITIES.map(c=>c.k||c.id||c.n).join(','));
for(const R of RAILS)L('rail',R.n,Math.round(R.len),JSON.stringify(R.p[0].map(Math.round)),JSON.stringify(R.p[R.p.length-1].map(Math.round)),R.tun||'');
L('trains',TRAINS.length,TRAINS.map(t=>t.kind+':'+t.R.n).join(','));
const v=(typeof VOLCANO!=='undefined'&&VOLCANO)||null;L('volcano',JSON.stringify(v));
for(const n of Object.keys(window).filter(k=>/volc|crater|caldor/i.test(k)))L('g',n);
L('towns',TOWNS.filter(t=>/Caldor|Longplain|Sentinel|Pinnacles|Bluewater/.test(t.n)).map(t=>t.n+'@'+Math.round(t.x)+','+Math.round(t.y)).join(' '));
L('lights',LIGHTS.map(l=>l.n+'@'+Math.round(l.x)+','+Math.round(l.y)).join(' | '));
L('islands',ISLANDS.map(i=>i.n+'@'+Math.round(i.x)+','+Math.round(i.y)+' r'+Math.round(i.r)).join(' | '));
L('rivers',(typeof RIVERS!=='undefined'?RIVERS:[]).map(r=>r.n).join(','));
L('MW',MW,MH,typeof CELL!=='undefined'?CELL:'');
})();
