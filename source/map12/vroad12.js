/* 1.2x preview: the volcano road's waypoints are further apart on the bigger map, so add points in between
   (every 120 units) for the drive up to follow, as it does on the v1.6 map. */
(function(){if(typeof volcRoad!=='function')return;const _vr=volcRoad;volcRoad=function(){const L=_vr();if(L&&!L._dense){const out=[L[0]];for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.max(1,Math.round(d/120));for(let k=1;k<=n;k++)out.push({x:a.x+(b.x-a.x)*k/n,y:a.y+(b.y-a.y)*k/n})}L.length=0;L.push(...out);L._dense=1}return L}})();
