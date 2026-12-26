/* where the stations go: node stations.js game.html : the nearest clear, straight stretch to each tunnel mouth.
   Writes ../stations33.json: the PLAN line and the tunnels that have to be made longer. */
const {open}=require('./lib');(async()=>{const{b,p}=await open(process.cwd()+'/'+process.argv[2]);await p.waitForTimeout(4000);const r=await p.evaluate(()=>{
const W=[[1,'Crossway',1874],[0,'Opal Hollow',1884],[0,'Redwell Central',1881,'Redwell'],[0,'Copperhead',1879],[0,'Garrow Gorge',1886],[0,'Kestrel',1876],[1,'Marrin Bay',1878],[1,'Longplain',1891,'Longplain'],[2,'Halden',1872],[2,'Yarrowgate',1877],[2,'Kingsmere',1890],[2,'Port Solano',1868],[2,'Surfside',1894],[2,'Brightwater',1875]];
const plan=[],tun=[],note=[];
const fit=(R,d,ur,rv)=>{if(d<200||d>R.len-200)return null;const p=railAt(R,d),A=railAt(R,d-170),B=railAt(R,d+170),hz=Math.abs(B.x-A.x)>Math.abs(B.y-A.y);let best=null;for(const s of[1,-1]){const nx=hz?0:s,ny=hz?s:0;let g=0;for(let u=-150;u<=150;u+=25){const q=railAt(R,d+u);g=Math.max(g,(q.x-p.x)*nx+(q.y-p.y)*ny)}g+=52;let bad=0;
  for(let u=-ur;u<=ur&&!bad;u+=14)for(let v=-10;v<=g+125;v+=14){const x=p.x+(hz?u:nx*v),y=p.y+(hz?ny*v:u),t=tAt(x,y);if(!(t&1)||t&(8|128|256|16384)||t&2&&v>rv||nearCity(x,y,20)||v>g&&buildings.some(b=>x>b.x-14&&x<b.x+b.w+14&&y>b.y-14&&y<b.y+b.h+14&&b.deco!=='station'&&!b.S31)){bad=1;break}}
  if(!bad&&(!best||g<best[1]))best=[s,g]}return best};
for(const[l,n,yr,town]of W){const R=RAILS[l],C=CITIES.find(c=>c.n===(town||n)),T=C?{x:C.cx,y:C.cy}:TOWNS.find(t=>t.n.startsWith(n));let mouths=[];
 if(C){let k=0,bd=1e9;R.tuns.forEach((t,i)=>{for(let d=Math.max(0,t[0]);d<=Math.min(R.len,t[1]);d+=60){const q=railAt(R,d),e=hyp(q.x-T.x,q.y-T.y);if(e<bd){bd=e;k=i}}});const t=R.tuns[k];if(t[1]<R.len-300)mouths.push([t[1],1,k]);if(t[0]>300)mouths.push([t[0],-1,k])}
 else{let bd=1e9,d0=0;for(let d=0;d<R.len;d+=20){const q=railAt(R,d),e=hyp(q.x-T.x,q.y-T.y);if(e<bd){bd=e;d0=d}}mouths=[[d0,1,-1],[d0,-1,-1]]}
 /* the nearer of the two mouths to the streets of the town, unless the line has to run on a long way there */
 const far=(x,y)=>{let b=1e9;if(C)for(const L of C.lots)b=Math.min(b,Math.hypot(Math.max(L.x-x,x-L.x-300,0),Math.max(L.y-y,y-L.y-300,0)));return C?b:0};
 let got=null,cost=1e9;for(const[ur,rv]of[[215,34],[176,46]]){for(const[m,s,i]of mouths)for(let k=0;k<=130;k++){const d=m+s*(220+k*10),q=railAt(R,d);if(R.tuns.some((t,j)=>d+190>t[0]&&d-190<t[1]&&j!==i))continue;
  /* the tunnel comes out on dry land: no river, road or street within a mouth's width of it */
  {const md=d-s*220,A=railAt(R,md-20),B=railAt(R,md+20),a=Math.atan2(B.y-A.y,B.x-A.x),o=railAt(R,md);let wet=0;for(let u=-130;u<=130&&!wet;u+=13)for(let v=-78;v<=78;v+=13){const t=tAt(o.x+Math.cos(a)*u-Math.sin(a)*v,o.y+Math.sin(a)*u+Math.cos(a)*v);if(t&8||t&2&&Math.abs(u)<60&&Math.abs(v)<40||!(t&1)){wet=1;break}}if(wet)continue}a3ready({x:q.x,y:q.y},420);const f=fit(R,d,ur,rv);if(f){const c=k*10+far(q.x,q.y);if(c<cost){cost=c;got=[d,f,k,s,i]}break}}if(got)break}
 if(!got){note.push('NO PLACE '+n);continue}const d=Math.round(got[0]);plan.push([l,d,got[1][0],"'"+n+"'",yr]);if(got[2]>3&&got[4]>=0)tun.push([l,got[4],got[3]>0?1:0,d-got[3]*220]);note.push(n+' '+got[2]*10+' px from the mouth, '+Math.round(cost-got[2]*10)+' from town, g '+Math.round(got[1][1]))}
return{plan:'const PLAN=['+plan.map(q=>'['+q.join(',')+']').join(',')+'];',tun,note}});require('fs').writeFileSync('../stations33.json',JSON.stringify({plan:r.plan,tun:r.tun}));console.log(r.note.join(' | '),JSON.stringify(r.tun));await b.close()})();
