(()=>{const K=CITIES.find(c=>c.n==='Kingsmere'),Y=CBY.dud,H=CBY.ivc;console.log('K',K.x0,K.y0,K.w,K.h,'Y',Y.x0,Y.y0,Y.w,Y.h,'H',H.x0,H.y0,H.w,H.h);
// snow nodes
const sn=NODES.filter(n=>n&&(tAt(n.x,n.y)&512));console.log('snow nodes',sn.length);
let xs=sn.map(n=>n.x),ys=sn.map(n=>n.y);console.log('snow box',Math.min(...xs)|0,Math.max(...xs)|0,Math.min(...ys)|0,Math.max(...ys)|0);
const kc={x:K.x0+K.w/2,y:K.y0+K.h/2},yc={x:Y.x0+Y.w/2,y:Y.y0+Y.h/2};
const r=roadRoute([kc,yc]);let sno=0,len=0,pts=[];for(let i=0;i<r.length;i++){const n=NODES[r[i]];if(tAt(n.x,n.y)&512)sno++;if(i%6==0)pts.push([n.x|0,n.y|0,(tAt(n.x,n.y)&512)?'S':'']);if(i)len+=hyp(n.x-NODES[r[i-1]].x,n.y-NODES[r[i-1]].y)}
console.log('K->Y route nodes',r.length,'snow',sno,'len',len|0);console.log(JSON.stringify(pts));
const hc={x:H.x0+H.w/2,y:H.y0+H.h/2};console.log('Y-H dist',hyp(yc.x-hc.x,yc.y-hc.y)|0,'K-Y',hyp(kc.x-yc.x,kc.y-yc.y)|0);
})();
