/* ================= rails31: the railways run beside the highways =================
   The new lines (rails31_data.js) take over from the old ones once the country is made, so every town, opal and road stays
   exactly where it was. Each line follows the highway on one side and goes underground at every town. */
(function(){
'use strict';
const D=window.RAILS31;if(!D||typeof RAILS==='undefined'||typeof RAILP==='undefined'){console.warn('rails31: hooks missing');return}
const L=window.RAIL31={err:{}};
const inTown=(x,y)=>CITIES.some(C=>x>C.x0-60&&x<C.x0+C.w+60&&y>C.y0-60&&y<C.y0+C.h+60);
/* wipe the old track off the ground map (under the towns it stays, so no block there changes) */
for(let j=0;j<MH;j++)for(let i=0;i<MW;i++){const k=j*MW+i;if(TERR[k]&8192&&!inTown((i+.5)*MS,(j+.5)*MS))TERR[k]&=~8192}
RPORT.length=0;RBRIDGES.length=0;RAILP.length=0;
for(const Q of D){const R=RAILS.find(r=>r.n===Q.n);if(!R)continue;const p=Q.p,s=[0];for(let i=1;i<p.length;i++)s.push(s[i-1]+hyp(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));R.p=p;R.s=s;R.len=s[s.length-1];R.tun=null;R.tuns=Q.t.map(t=>t.slice());R._cd=R._ck=R._cv=null;
 for(const[a,b]of R.tuns){if(a>0){const q=railAt(R,a);RPORT.push({x:q.x,y:q.y,a:q.a})}if(b<R.len){const q=railAt(R,b);RPORT.push({x:q.x,y:q.y,a:q.a+PI})}}
 /* the parts above ground */const cuts=[0];for(const t of R.tuns)cuts.push(clamp(t[0],0,R.len),clamp(t[1],0,R.len));cuts.push(R.len);R.top31=[];
 for(let c=0;c<cuts.length;c+=2){const a=cuts[c],b=cuts[c+1];if(b-a<20)continue;R.top31.push([a,b]);const A=railAt(R,a),B=railAt(R,b),pts=[[A.x,A.y]];for(let i=0;i<p.length;i++)if(s[i]>a&&s[i]<b)pts.push(p[i]);pts.push([B.x,B.y]);
  const P2=new Path2D();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;pts.forEach(([x,y],i)=>{i?P2.lineTo(x,y):P2.moveTo(x,y);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)});RAILP.push({R:{p:pts,n:R.n},p:P2,x0,y0,x1,y1});
  for(let i=1;i<pts.length;i++){const[u0,v0]=pts[i-1],[u1,v1]=pts[i],i0=Math.floor((Math.min(u0,u1)-24)/MS),i1=Math.floor((Math.max(u0,u1)+24)/MS),j0=Math.floor((Math.min(v0,v1)-24)/MS),j1=Math.floor((Math.max(v0,v1)+24)/MS);for(let j=j0;j<=j1;j++)for(let k=i0;k<=i1;k++)if(distSeg((k+.5)*MS,(j+.5)*MS,u0,v0,u1,v1)<23)TERR[j*MW+k]|=8192}
  let run=null;for(let d=a;d<=b;d+=20){const q=railAt(R,d),t=tAt(q.x,q.y),wet=!(t&1)||!!(t&128);if(wet&&!run)run={d0:d};if((!wet||d+20>b)&&run){RBRIDGES.push({R,d0:Math.max(a,run.d0-30),d1:Math.min(b,d+30)});run=null}}}}
/* is a spot on or right beside the track? */
const G=256,grid=new Map();for(const r of RAILP)for(let i=1;i<r.R.p.length;i++){const a=r.R.p[i-1],b=r.R.p[i];for(let u=Math.floor((Math.min(a[0],b[0])-90)/G);u<=Math.floor((Math.max(a[0],b[0])+90)/G);u++)for(let v=Math.floor((Math.min(a[1],b[1])-90)/G);v<=Math.floor((Math.max(a[1],b[1])+90)/G);v++){const k=v*65536+u;let l=grid.get(k);if(!l)grid.set(k,l=[]);l.push([a[0],a[1],b[0],b[1]])}}
L.on=(x,y,r)=>{const l=grid.get(Math.floor(y/G)*65536+Math.floor(x/G));if(l)for(const q of l)if(distSeg(x,y,q[0],q[1],q[2],q[3])<r)return true;return false};
/* street lights and road furniture that would stand on the track */
if(window.LAMPS29)for(const o of LAMPS29.all)if(L.on(o.x,o.y,38))o.ok=false;
if(typeof D11_REST!=='undefined')for(let i=D11_REST.length-1;i>=0;i--)if(L.on(D11_REST[i].x,D11_REST[i].y,85))D11_REST.splice(i,1);
for(const c of['CHUNKS','RCH','BJ','GGMC'])try{const m=c==='CHUNKS'?CHUNKS:c==='RCH'?RCH:c==='BJ'?BJ:GGMC;m.clear()}catch(e){}
if(typeof initTrains==='function')initTrains();
console.log('rails31: '+RAILP.length+' stretches above ground, '+RPORT.length+' tunnel mouths, '+RBRIDGES.length+' bridges');
})();
