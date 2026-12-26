/* ================= level33: level floors =================
   The land has a height (terrain script), and it is felt: uphill is slow. Towns were always level, but the places that came later
   were not: the casino, the train stations, the weather stations, the ports, the airstrips and the shop rooms stood on the bare
   hillside. Dez slowed to a crawl on a flat floor, and walls leaned away from the carpet. Here every such plot is dug level into
   the hill. Digging only ever takes ground away, so the sea, the rails and the streets beside a plot stay where they are. */
(function(){
'use strict';
if(typeof EL==='undefined'||typeof elev!=='function'||typeof ELS==='undefined'||typeof GGHSH==='undefined'){console.warn('level33: hooks missing');return}
const V=window.LEVEL33={n:0,log:[]};
/* the light and shade painted on the land, again for the cells that changed (the same sum as in the terrain script) */
function shade(i0,j0,i1,j1){i0=Math.max(1,i0);j0=Math.max(1,j0);i1=Math.min(ELW-2,i1);j1=Math.min(ELH-2,j1);const w=i1-i0+1,h=j1-j0+1;if(w<1||h<1)return;const g=GGHSH.getContext('2d'),im=g.createImageData(w,h),D=im.data;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j0+j)*ELW+i0+i,gx=(EL[k+1]-EL[k-1])/(2*ELS),gy=(EL[k+ELW]-EL[k-ELW])/(2*ELS),l=clamp((-gx-gy)*.75,-.42,.3),o=(j*w+i)*4;if(l>0){D[o]=255;D[o+1]=244;D[o+2]=214;D[o+3]=l*255}else{D[o]=14;D[o+1]=18;D[o+2]=40;D[o+3]=-l*255}}
 g.putImageData(im,i0,j0)}
/* one plot: level inside, easing back into the hill over m or more. q: which height of the plot it is dug down to (0 the lowest) */
function dig(n,x0,y0,x1,y1,m=320,q=.1){const v=[],sx=Math.max(16,(x1-x0)/8),sy=Math.max(16,(y1-y0)/8);for(let y=y0;y<=y1+1;y+=sy)for(let x=x0;x<=x1+1;x+=sx)v.push(elev(x,y));v.sort((a,b)=>a-b);const hi=v[v.length-1];if(hi-v[0]<4)return;
 const T=v[Math.floor((v.length-1)*q)],M=Math.max(m,Math.min(820,(hi-T)*2.8)),i0=Math.max(0,Math.floor((x0-M)/ELS)),i1=Math.min(ELW-1,Math.ceil((x1+M)/ELS)),j0=Math.max(0,Math.floor((y0-M)/ELS)),j1=Math.min(ELH-1,Math.ceil((y1+M)/ELS));
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=i*ELS,y=j*ELS,d=hyp(Math.max(x0-x,0,x-x1),Math.max(y0-y,0,y-y1));if(d>=M)continue;let w=1-d/M;w=w*w*(3-2*w);const k=j*ELW+i,e=EL[k]*(1-w)+T*w;if(e<EL[k])EL[k]=e}
 shade(i0-1,j0-1,i1+1,j1+1);V.n++;V.log.push(n)}
V.dig=dig;
/* the shop rooms and the tower floors, in their own corner of the map */
if(typeof PSR!=='undefined'){for(let j=Math.max(0,Math.floor(PSR.y/ELS)-6);j<=Math.min(ELH-1,Math.ceil((PSR.y+PSR.h)/ELS)+6);j++)for(let i=0;i<=Math.min(ELW-1,Math.ceil((PSR.x+PSR.w)/ELS)+6);i++)EL[j*ELW+i]=0}
const all=()=>{
/* the real places (places32), the ports among them. The climb up the Blackwater cliffs stays a climb */
if(window.PLACES32)for(const p of PLACES32.list){if(p.ug||p.id==='cliff')continue;const A=p.id==='obs'?p.R:p.area||p.zone||p.R;if(!A)continue;dig(p.n,p.x+A[0]-60,p.y+A[1]-60,p.x+A[2]+(p.id==='obs'?290:60),p.y+A[3]+60,/^surf/.test(p.id)?240:360,p.id==='prison'||p.id==='obs'?0:.06)}
/* the stations, platform and forecourt */
if(typeof STATIONS!=='undefined')for(const S of STATIONS)if(S.door)dig(S.n+' station',Math.min(S.x,S.door.x)-170,Math.min(S.y,S.door.y)-170,Math.max(S.x,S.door.x)+170,Math.max(S.y,S.door.y)+170,300,.06);
/* any other door you can walk through */
if(typeof ZONES!=='undefined')for(const z of ZONES){if(z.t==='exit'||z.t==='shopc'||z.t==='lift')continue;const d=z.door||{x:z.x+z.w/2,y:z.y+z.h/2};dig('door '+z.t,d.x-130,d.y-130,d.x+130,d.y+130,280,.06)}};
/* the casino is laid out when you come near: until then nothing knew it was there, and ferns grew through the carpet */
let cas=null;const plot=()=>{if(cas)return cas;const F=floorPt();cas={x0:F.x-325,x1:F.x+325,y0:F.y-560,y1:F.y+F.h/2+28};dig('casino',cas.x0-90,cas.y0-90,cas.x1+90,cas.y1+150,420,.05);return cas};V.casino=plot;
V.bare=(x,y,m)=>{const c=casinoPt();if(Math.abs(x-c.x)>1100||Math.abs(y-c.y)>1100)return false;const R=plot();return x>R.x0-m&&x<R.x1+m&&y>R.y0-m&&y<R.y1+m||Math.abs(x-(R.x0+R.x1)/2)<62&&y>=R.y1&&y<R.y1+110};
/* highway signs keep clear of the stunt ramps and the street lights */
if(window.I13&&I13.signs&&typeof RAMPS!=='undefined'){const L=window.LAMPS29&&LAMPS29.all||[],bad=(x,y)=>RAMPS.some(r=>hyp(r.x-x,r.y-y)<150)||L.some(o=>Math.abs(o.x-x)<46&&Math.abs(o.y-y)<46),wall=(x,y)=>{for(let a=-30;a<=30;a+=10)for(let b=-24;b<=30;b+=9)if(hitWorld(x+a,y+b,2))return true;return trees.some(t=>t.cr&&!t.gone&&Math.abs(t.x-x)<30&&Math.abs(t.y-y)<26)},ok=(x,y)=>{const t=tAt(x,y);return(t&1)&&!(t&(2|4|8|8192|128))&&!hitWorld(x,y,14)&&!bad(x,y)&&!wall(x,y)};
 const put=s=>{let b=null;for(let d=20;d<640&&!b;d+=20)for(const m of[1,-1]){const x=s.x+Math.cos(s.a)*d*m,y=s.y+Math.sin(s.a)*d*m;for(const o of[0,14,-14,28,-28,44,-44]){const X=x-Math.sin(s.a)*o,Y=y+Math.cos(s.a)*o;if(!ok(X,Y))continue;let road=false;for(let k=0;k<12&&!road;k++)road=!!(tAt(X+Math.cos(k*TAU/12)*60,Y+Math.sin(k*TAU/12)*60)&2);if(road){b=[X,Y];break}}if(b)break}if(b){s.x=b[0];s.y=b[1];V.signs=(V.signs||0)+1}};
 V.sign=s=>{s.k33=1;if(wall(s.x,s.y))put(s)};for(const s of I13.signs)if(bad(s.x,s.y)||tAt(s.x,s.y)&2)put(s)}
/* people in costume (police, guards, gangs, story people) have their own drawing, which forgot the hill they stand on */
if(typeof zIn==='function'){const _d=drawPed;drawPed=function(p){const on=!!p&&isFinite(p.x)&&zIn(p.x,p.y);try{return _d.apply(this,arguments)}finally{if(p&&isFinite(p.x))zOut(on)}}}
/* twice: a deep plot can cut into its neighbour */
plot();all();cas=null;plot();all();
console.log('level33: '+V.n+' plots');
})();
