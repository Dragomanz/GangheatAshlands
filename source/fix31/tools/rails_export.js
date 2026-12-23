const {open}=require('./lib');const fs=require('fs');(async()=>{const{b,p}=await open(process.cwd()+'/b23.html');const r=await p.evaluate(()=>{
{const t=performance.now();lazyRun(WW/2,WH/2,1e6,9e9);console.log('lazy left',lazyLeft,'ms',performance.now()-t|0)}const G=32,w=Math.ceil(WW/G),h=Math.ceil(WH/G);const f=new Uint8Array(w*h);/*1 bad ground(water,void) 2 river/gravel 4 road 8 obstacle 16 city box 32 farm/other soft 64 hills*/
for(let j=0;j<h;j++)for(let i=0;i<w;i++){let v=0;for(const[a,c]of[[8,8],[24,8],[8,24],[24,24]]){const t=tAt(i*G+a,j*G+c);if(!(t&1)&&!(t&(8|128)))v|=1;if(t&16384||t&32768)v|=1;if(t&(8|128|256))v|=2;if(t&2)v|=4;if(t&4)v|=1;if(t&(32|1024))v|=32;if(t&(4096|512))v|=64;if(trailAt(i*G+a,j*G+c))v|=32}f[j*w+i]=v}
const box=(x0,y0,x1,y1,m,bit)=>{for(let j=Math.max(0,(y0-m)/G|0);j<=Math.min(h-1,(y1+m)/G|0);j++)for(let i=Math.max(0,(x0-m)/G|0);i<=Math.min(w-1,(x1+m)/G|0);i++)f[j*w+i]|=bit};
const seen=new Set();let nb=0;for(const l of (typeof GRID!=='undefined'?GRID:new Map()).values())for(const o of l){if(seen.has(o)||o.k==='t')continue;seen.add(o);nb++;if(o.w!==undefined)box(o.x,o.y,o.x+o.w,o.y+o.h,26,8);else box(o.x-o.r,o.y-o.r,o.x+o.r,o.y+o.r,20,8)}
for(const z of ZONES)if(!z.S&&!z.hidden&&z.t!=='station')box(z.x,z.y,z.x+z.w,z.y+z.h,20,8);
const BB=window.BIG24&&BIG24.places||[];for(const q of BB)box(q.x0,q.y0,q.x1,q.y1,20,8);
const lm=typeof LMK!=='undefined'?LMK.map(L=>[L.x,L.y,L.R,L.n]):[];for(const L of lm)box(L[0]-L[2],L[1]-L[2],L[0]+L[2],L[1]+L[2],0,8);
const dt={};for(const d of decor){dt[d.t]=(dt[d.t]||0)+1}
for(const a of AIRPORTS)box(a.x-600,a.y-200,a.x+600,a.y+240,40,8);
const er=[];for(const e of EDGES)if(e.sub||e.rural||e.hw)er.push([e.sub?1:e.rural?2:3,NODES[e.a].x|0,NODES[e.a].y|0,NODES[e.b].x|0,NODES[e.b].y|0]);const hw=HWYS.filter(H=>H.nodes&&H.nodes.length>1).map(H=>({n:H.n,p:H.nodes.map(i=>[NODES[i].x,NODES[i].y])}));
const pk=typeof PEAKS!=='undefined'?PEAKS.map(q=>[q.x,q.y,q.r]):0;
return{lz:lazyLeft,bn:buildings.length,er,w,h,G,WW,WH,f:Array.from(f),hw,pk,lm,nb,dt,HWW,HR,lamp:LAMPS29.all.length,opal:KIWIS.map(k=>[k.x,k.y]),cities:CITIES.map(C=>({n:C.n,id:C.id,x0:C.x0,y0:C.y0,w:C.w,h:C.h,cx:C.cx,cy:C.cy})),towns:TOWNS.map(T=>[T.n,T.x,T.y]),rails:RAILS.map(R=>({n:R.n,p:R.p,len:R.len,tuns:R.tuns,f:R.f,t:R.t})),decor:decor.filter(d=>d.x!==undefined).map(d=>[d.t,Math.round(d.x),Math.round(d.y),d.w||0,d.h||0,d.r||0]),gk:typeof GRID}});
fs.writeFileSync('ex.json',JSON.stringify(r));console.log(r.w,r.h,r.WW,r.WH,'nb',r.nb,'lazy',r.lz,'bld',r.bn,r.gk,'hwy',r.hw.map(h=>h.n+':'+h.p.length).join(' '),'HWW',r.HWW,'pk',r.pk&&r.pk.length,'lm',r.lm.length,JSON.stringify(r.dt).slice(0,900));
await p.evaluate(()=>{const c=document.createElement('canvas');c.width=mapCv.width;c.height=mapCv.height;c.getContext('2d').drawImage(mapCv,0,0);window.__u=c.toDataURL()});fs.writeFileSync('map.png',Buffer.from((await p.evaluate(()=>__u)).split(',')[1],'base64'));await b.close()})()
