/* ================= places32: the framework for real places =================
   Eleven missions used to be played on a flat floor painted on open land. sites32.js turns each one into a place that is always
   there: walls, doors, a roof that lifts away when you step in, fences, furniture, lamps, a way in from the road. This file has
   what they share: putting walls and solid things down, the roof, light and weather inside, underground rooms, and a way finder
   so that people walk through doorways instead of into walls. Coordinates in a place are relative to its middle (x, y). */
(function(){
'use strict';
if(typeof addB!=='function'||typeof xGround!=='function'||typeof xScreen!=='function'||typeof MIS==='undefined'){console.warn('places32: hooks missing');return}
const L=window.PLACES32={list:[],by:{},err:{},fade:0},oops=(k,e)=>{if(!L.err[k])console.warn('places32 '+k,e);L.err[k]=String(e&&e.stack||e).slice(0,400)};L.oops=oops;
const T=14;/* wall thickness */
/* ---------- a place ----------
   id, n name, x, y middle · R [x0,y0,x1,y1] outer walls (a room you can walk into) · area what to clear of trees and houses
   doors [[side, at, width]] · walls [[x,y,w,h]] inside walls · solid [[x,y,w,h]] things you walk around (painted on the floor)
   boxes [{x,y,w,h,hf,wall,roof(g,w,h),win}] buildings you can't enter · fence [[x0,y0,x1,y1]] · lamps [[x,y,r,col]]
   floor(g) painted once · fr its rectangle · yard(g), yr the same for outside · live() every frame · dim how dark inside */
L.add=o=>{o.img={};o.a=1;o.lamps=o.lamps||[];L.list.push(o);L.by[o.id]=o;if(o.path)try{lay0(o)}catch(e){oops('path '+o.id,e)}return o};
const has=(p,x,y,m=0)=>{const R=p.R;return!!R&&x>p.x+R[0]-m&&x<p.x+R[2]+m&&y>p.y+R[1]-m&&y<p.y+R[3]+m};L.has=has;
const near=(p,x,y,m)=>{const A=p.area;return x>p.x+A[0]-m&&x<p.x+A[2]+m&&y>p.y+A[1]-m&&y<p.y+A[3]+m};
/* underground: a corner of the dark space south of the map, where the shop rooms are */
const UG=L.UG={x0:7000,y0:56900,x1:13600,y1:60900},under=(x,y)=>x>UG.x0&&x<UG.x1&&y>UG.y0&&y<UG.y1;L.under=under;
{const i1=Math.min(MW-1,Math.floor(UG.x1/MS)),j1=Math.min(MH-1,Math.floor(UG.y1/MS));for(let j=Math.floor(UG.y0/MS);j<=j1;j++)for(let i=Math.floor(UG.x0/MS);i<=i1;i++)TERR[j*MW+i]=16384}
/* carve a floor out of it: rooms [x,y,w,h], tunnels [[x,y]...] with a width, chambers [x,y,r] */
L.carve=(rooms,tunnels,chambers)=>{const put=(x0,y0,x1,y1,f)=>{for(let j=Math.floor(y0/MS);j<=Math.floor(y1/MS);j++)for(let i=Math.floor(x0/MS);i<=Math.floor(x1/MS);i++)if(f((i+.5)*MS,(j+.5)*MS))TERR[j*MW+i]=1|32768};
 for(const[x,y,w,h]of rooms||[])put(x,y,x+w-1,y+h-1,()=>true);
 for(const t of tunnels||[])for(let k=1;k<t.p.length;k++){const[a,b]=[t.p[k-1],t.p[k]],w=t.w/2;put(Math.min(a[0],b[0])-w,Math.min(a[1],b[1])-w,Math.max(a[0],b[0])+w,Math.max(a[1],b[1])+w,(x,y)=>distSeg(x,y,a[0],a[1],b[0],b[1])<w)}
 for(const[x,y,r]of chambers||[])put(x-r,y-r,x+r,y+r,(X,Y)=>hyp(X-x,Y-y)<r)};
/* rock stops bullets and hides you, the same as a wall does */
{const _s=solidB;solidB=function(x,y){return under(x,y)?!(tAt(x,y)&1)||_s(x,y):_s(x,y)}}
/* ---------- building it ---------- */
const drop=(G,C,WC,o,x,y,w,h)=>{for(let j=Math.max(0,Math.floor((y-140)/C));j<=Math.floor((y+h+140)/C);j++)for(let i=Math.max(0,Math.floor((x-140)/C));i<=Math.floor((x+w+140)/C);i++){const l=G.get(j*WC+i);if(!l)continue;const n=l.indexOf(o);if(n>=0)l.splice(n,1)}};
const off=(o,x,y,w,h)=>{drop(GRID,CELL,GWC,o,x,y,w,h);drop(RGRID,RC,RWC,o,x,y,w,h)};
function clearArea(p){const hit=(x,y,w,h)=>{for(const A of p.clear||[p.area])if(x<p.x+A[2]&&x+w>p.x+A[0]&&y<p.y+A[3]&&y+h>p.y+A[1])return true;return false};
 for(let i=buildings.length-1;i>=0;i--){const b=buildings[i];if(!b.indoor&&!b.p32&&hit(b.x,b.y,b.w,b.h)){off(b,b.x,b.y,b.w,b.h);buildings.splice(i,1)}}
 for(let i=trees.length-1;i>=0;i--){const q=trees[i],r=q.cr||12;if(hit(q.x-r,q.y-r,r*2,r*2)||p.path&&onPath(p,q.x,q.y,r*.7)){off(q,q.x-r,q.y-r,r*2,r*2);trees.splice(i,1)}}
 for(let i=rounds.length-1;i>=0;i--){const q=rounds[i];if(!q.light&&!q.p32&&(hit(q.x-q.r,q.y-q.r,q.r*2,q.r*2)||p.path&&onPath(p,q.x,q.y,q.r))){off(q,q.x-q.r,q.y-q.r,q.r*2,q.r*2);rounds.splice(i,1)}}}
/* trees and painted scenery keep off, now and when the land round here is made later */
const taken=(x,y,r=0)=>{for(const p of L.list){if(p.ug)continue;for(const A of p.clear||[p.area])if(x+r>p.x+A[0]&&x-r<p.x+A[2]&&y+r>p.y+A[1]&&y-r<p.y+A[3])return p}return null};L.taken=taken;
/* p.path: the tracks to a place [points, width]. Nothing grows on them, and they join the road at its edge */
const onPath=(p,x,y,r)=>{for(const[l,w]of p.path||[])for(let i=1;i<l.length;i++)if(distSeg(x,y,p.x+l[i-1][0],p.y+l[i-1][1],p.x+l[i][0],p.y+l[i][1])<w/2+4+r)return true;return false};
/* The tracks are painted into the land itself (p.land), like the farm tracks: so they follow the hills, run in under the road, and show on the map.
   meet: the last stretch runs on to the road and a little way under it, or to the nearest road if there is none straight ahead */
L.meet=(p,l,w,first)=>{const a=first?l.slice().reverse():l.slice(),n=a.length-1,u=a[n-1],v=a[n],d=Math.max(1,hyp(v[0]-u[0],v[1]-u[1])),on=(x,y)=>tAt(p.x+x,p.y+y)&2,o=w/2+16;let ux=(v[0]-u[0])/d,uy=(v[1]-u[1])/d,h=null;
 for(let s=0;s<d+140&&!h;s+=3)if(on(u[0]+ux*s,u[1]+uy*s))h=[u[0]+ux*s,u[1]+uy*s];
 if(!h){for(let r=6;r<340&&!h;r+=6)for(let k=0;k<40;k++){const x=v[0]+Math.cos(k*TAU/40)*r,y=v[1]+Math.sin(k*TAU/40)*r;if(on(x,y)){h=[x,y];ux=(x-v[0])/r;uy=(y-v[1])/r;a.push(0);break}}}
 if(!h)return l;a[a.length-1]=[h[0]+ux*o,h[1]+uy*o];return first?a.reverse():a};
function lay0(p){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of p.path){if(q[2])q[0]=L.meet(p,q[0],q[1],1);if(q[3])q[0]=L.meet(p,q[0],q[1]);const m=q[1]/2+60,X=q[0].map(v=>v[0]),Y=q[0].map(v=>v[1]),R=[Math.min(...X)-m,Math.min(...Y)-m,Math.max(...X)+m,Math.max(...Y)+m];
  x0=Math.min(x0,R[0]);y0=Math.min(y0,R[1]);x1=Math.max(x1,R[2]);y1=Math.max(y1,R[3]);if(window.BIG24)BIG24.tracks.push({pts:q[0].map(v=>[p.x+v[0],p.y+v[1]]),w:q[1],x0:p.x+R[0],y0:p.y+R[1],x1:p.x+R[2],y1:p.y+R[3]})}p.lr=[x0,y0,x1,y1]}
{const _r=window.d12Rivers;if(typeof _r==='function')window.d12Rivers=function(g,x0,y0,w,h){_r.apply(this,arguments);for(const p of L.list){const R=p.land&&p.lr;if(!R||p.x+R[0]>x0+w||p.x+R[2]<x0||p.y+R[1]>y0+h||p.y+R[3]<y0)continue;g.save();g.translate(p.x,p.y);g.lineJoin='round';try{p.land(g)}catch(e){oops('land '+p.id,e)}g.restore()}}}
if(window.CANOPY){const _b=CANOPY.block;CANOPY.block=function(x,y,r){if(taken(x,y,r||0))return true;for(const p of L.list)if(p.path&&onPath(p,x,y,r||0))return true;return _b?_b(x,y,r):false}}
function segs(p){const R=p.R,out=[],x0=p.x+R[0],y0=p.y+R[1],x1=p.x+R[2],y1=p.y+R[3];
 for(const s of['n','s','w','e']){const hz=s==='n'||s==='s',a=hz?x0:y0+T,b=hz?x1:y1-T,ds=(p.doors||[]).filter(d=>d[0]===s).map(d=>{const c=(hz?p.x:p.y)+d[1];return[c-d[2]/2,c+d[2]/2]}).sort((u,v)=>u[0]-v[0]);let k=a;
  for(const d of ds.concat([[b,b]])){if(d[0]-k>1)out.push(hz?[k,s==='n'?y0:y1-T,d[0]-k,T]:[s==='w'?x0:x1-T,k,T,d[0]-k]);k=d[1]}}return out}
function build(p){if(p.built)return;p.built=true;try{const seed=sd;if(!p.ug){a3ready({x:p.x,y:p.y},Math.max(p.area[2]-p.area[0],p.area[3]-p.area[1])/2+200);clearArea(p)}
  const mk=(x,y,w,h,kind,hf)=>{const b=addB(x,y,w,h,hf||.03,'#2a2624','p32','');b.indoor=1;b.p32=p;b.kind=kind;return b};
  if(p.R&&!p.ug)for(const q of segs(p))mk(...q,'wall');
  for(const q of p.walls||[])mk(p.x+q[0],p.y+q[1],q[2],q[3],'wall');
  for(const q of p.solid||[]){const b=mk(p.x+q[0],p.y+q[1],q[2],q[3],'thing');b.tag=q[4]}
  for(const q of p.fence||[]){const x=Math.min(q[0],q[2]),y=Math.min(q[1],q[3]),w=Math.abs(q[2]-q[0]),h=Math.abs(q[3]-q[1]);mk(p.x+x-(w?0:3),p.y+y-(h?0:3),w||6,h||6,'fence')}
  for(const q of p.boxes||[]){const b=addB(p.x+q.x,p.y+q.y,q.w,q.h,q.hf||.14,'#555','p32','');b.p32=p;b.kind='box';b.o=q;q.b=b}
  if(p.R&&!p.ug&&p.roof){const s=p.shell={k:'b',p32:p,kind:'shell',x:p.x+p.R[0],y:p.y+p.R[1],w:p.R[2]-p.R[0],h:p.R[3]-p.R[1],hf:p.hf||.16,roof:'#555',wall:'#444',side:'#444',rim:'#666',deco:'p32',label:'',acs:[],o:{wall:p.wall,win:p.win,roof:p.roof,k:'roof'}};rAdd(s,s.x,s.y,s.w,s.h)}
  if(p.made)p.made(mk);sd=seed;p.grid=null;if(!p.ug&&window.CANOPY&&CANOPY.reset)CANOPY.reset()}catch(e){oops('build '+p.id,e)}}
L.build=id=>build(L.by[id]);
/* a solid thing that comes and goes (a rockfall, a shut gate) */
L.block=(p,q,on)=>{if(on&&!q.b){const b=q.b=addB(p.x+q.x,p.y+q.y,q.w,q.h,.03,'#2a2624','p32','');b.indoor=1;b.p32=p;b.kind='thing';p.grid=null}else if(!on&&q.b){const b=q.b,i=buildings.indexOf(b);if(i>=0)buildings.splice(i,1);off(b,b.x,b.y,b.w,b.h);q.b=null;p.grid=null}};
/* ---------- finding the way: a grid over the place, filled outwards from where they want to go ---------- */
const GS=15;
function gridOf(p){if(p.grid)return p.grid;const m=p.ug?0:110,x0=p.x+p.area[0]-m,y0=p.y+p.area[1]-m,nx=Math.ceil((p.area[2]-p.area[0]+2*m)/GS),ny=Math.ceil((p.area[3]-p.area[1]+2*m)/GS),bad=new Uint8Array(nx*ny);
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=x0+(i+.5)*GS,y=y0+(j+.5)*GS;if(!(tAt(x,y)&1)||hitWorld(x,y,7.5)||inWaterAt(x,y))bad[j*nx+i]=1}
 return p.grid={x0,y0,nx,ny,bad,f:new Map()}}
const cellOf=(G,x,y)=>{const i=clamp(Math.floor((x-G.x0)/GS),0,G.nx-1),j=clamp(Math.floor((y-G.y0)/GS),0,G.ny-1);let k=j*G.nx+i;if(!G.bad[k])return k;let b=-1,bd=1e9;for(let r=1;r<6&&b<0;r++)for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){const a=i+u,c=j+v;if(a<0||c<0||a>=G.nx||c>=G.ny||G.bad[c*G.nx+a])continue;const d=u*u+v*v;if(d<bd){bd=d;b=c*G.nx+a}}return b};
const clearLine=(G,x,y,X,Y)=>{const d=hyp(X-x,Y-y),n=Math.ceil(d/8);for(let k=1;k<=n;k++){const u=lerp(x,X,k/n),v=lerp(y,Y,k/n),i=Math.floor((u-G.x0)/GS),j=Math.floor((v-G.y0)/GS);if(i<0||j<0||i>=G.nx||j>=G.ny)continue;if(G.bad[j*G.nx+i])return false}return true};
function field(G,t){let f=G.f.get(t);if(f)return f;if(G.f.size>10)G.f.delete(G.f.keys().next().value);f=new Float32Array(G.nx*G.ny).fill(1e9);const q=[t];f[t]=0;for(let h=0;h<q.length;h++){const k=q[h],i=k%G.nx,j=(k-i)/G.nx,d=f[k]+1;if(i>0&&!G.bad[k-1]&&f[k-1]>d){f[k-1]=d;q.push(k-1)}if(i<G.nx-1&&!G.bad[k+1]&&f[k+1]>d){f[k+1]=d;q.push(k+1)}if(j>0&&!G.bad[k-G.nx]&&f[k-G.nx]>d){f[k-G.nx]=d;q.push(k-G.nx)}if(j<G.ny-1&&!G.bad[k+G.nx]&&f[k+G.nx]>d){f[k+G.nx]=d;q.push(k+G.nx)}}
 G.f.set(t,f);return f}
/* where to head next on the way from o to t, or null when the straight line will do */
const lineHits=(p,o,t)=>{if(p.ug)return true;const A=p.area,x0=p.x+A[0],y0=p.y+A[1],x1=p.x+A[2],y1=p.y+A[3];let a=0,b=1;for(const[s,d,l,h]of[[o.x,t.x-o.x,x0,x1],[o.y,t.y-o.y,y0,y1]]){if(Math.abs(d)<1e-6){if(s<l||s>h)return false;continue}let u=(l-s)/d,v=(h-s)/d;if(u>v)[u,v]=[v,u];a=Math.max(a,u);b=Math.min(b,v)}return a<=b};
/* the floors of Viper Tower are not on the map, but their guards need the doors too */
let TW=null;const tower=()=>{const s=typeof M!=='undefined'&&M.a7tower;if(!s||s.sec<0||typeof R7==='undefined'||!R7.f[s.sec])return TW=null;if(!TW||TW.s!==s||TW.sec!==s.sec){const r=R7.f[s.sec];TW={s,sec:s.sec,id:'tower'+s.sec,x:r.x,y:r.y,area:[0,0,r.w,r.h],ug:1,built:1,walk:1}}return TW};
const inTower=(x,y)=>{const t=tower();return!!t&&x>t.x-20&&y>t.y-20&&x<t.x+t.area[2]+20&&y<t.y+t.area[3]+20};
L.way=(o,t)=>{const tw=inTower(o.x,o.y)&&TW;for(const p of tw?[tw]:L.list){if(!p.built||!p.walk)continue;if(!tw&&!near(p,o.x,o.y,100))continue;if(!lineHits(p,o,t))continue;const G=gridOf(p);if(clearLine(G,o.x,o.y,t.x,t.y))return null;
  const m=20,tx=clamp(t.x,G.x0+m,G.x0+G.nx*GS-m),ty=clamp(t.y,G.y0+m,G.y0+G.ny*GS-m),tc=cellOf(G,tx,ty);let k=cellOf(G,o.x,o.y);if(tc<0||k<0)return null;const f=field(G,tc);if(f[k]>1e8)return null;
  let out=null;for(let n=0;n<16;n++){let b=k,bd=f[k];const i=k%G.nx,j=(k-i)/G.nx;for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){const a=i+u,c=j+v;if(!u&&!v||a<0||c<0||a>=G.nx||c>=G.ny)continue;const q=c*G.nx+a;if(G.bad[q]||u&&v&&(G.bad[j*G.nx+a]||G.bad[c*G.nx+i]))continue;if(f[q]<bd){bd=f[q];b=q}}if(b===k)break;k=b;const x=G.x0+(k%G.nx+.5)*GS,y=G.y0+(Math.floor(k/G.nx)+.5)*GS;if(out&&!clearLine(G,o.x,o.y,x,y))break;out={x,y}}
  return out}return null};
L.clear=(p,x,y,X,Y)=>clearLine(gridOf(p),x,y,X,Y);
L.free=(p,x,y)=>{const G=gridOf(p),i=Math.floor((x-G.x0)/GS),j=Math.floor((y-G.y0)/GS);return i>=0&&j>=0&&i<G.nx&&j<G.ny&&!G.bad[j*G.nx+i]};
const placeAt=(x,y,m=0)=>{for(const p of L.list)if(p.built&&near(p,x,y,m))return p;return null};L.at=placeAt;
{const _w=a3walk;a3walk=function(p,t,v,dt,stop){if(!p.lantern&&hyp(t.x-p.x,t.y-p.y)>(stop||6)){const q=L.way(p,t);if(q){_w(p,q,v,dt,1);return false}}return _w.apply(this,arguments)}}
/* walls here are thin: look along the line in small steps, or people see and shoot straight through them */
{const _l=los;los=function(a,b,x,y){if(!under(a,b)&&!placeAt(a,b,20)&&!placeAt(x,y,20))return _l.apply(this,arguments);const n=Math.ceil(hyp(x-a,y-b)/6);for(let k=1;k<n;k++)if(solidW(lerp(a,x,k/n),lerp(b,y,k/n)))return false;return true}}
/* a table or a bunk does not block the view, a wall does */
const solidW=(x,y)=>{if(under(x,y)&&!(tAt(x,y)&1))return true;let s=false;query(x,y,1,o=>{if(!s&&o.k==='b'&&o.kind!=='thing'&&o.kind!=='fence'&&x>o.x&&x<o.x+o.w&&y>o.y&&y<o.y+o.h)s=true});return s};
/* gunmen: no standing about behind a wall, they come round it */
{const _g=a4gunman;a4gunman=function(p,dt){const T0=p.tg;if(T0&&!T0.rm&&p.st!=='down'&&placeAt(p.x,p.y,90)&&!los(p.x,p.y,T0.x,T0.y)&&hyp(T0.x-p.x,T0.y-p.y)<=p.stand+6){a3walk(p,T0,p.v,dt,20);return}
 /* you are close but a wall is in the way: after a moment they leave their post and come to find you */
 if(T0&&p.st!=='down'&&P.alive&&placeAt(p.x,p.y,90)){const tp=P.car||P,d=hyp(tp.x-p.x,tp.y-p.y),see=d<330&&los(p.x,p.y,tp.x,tp.y);p.blind32=d<260&&!see&&hyp(T0.x-p.x,T0.y-p.y)<=p.stand+6?(p.blind32||0)+dt:0;if(p.blind32>1.2)p.seek32=3;if(p.seek32>0&&d<330){p.seek32-=see?dt:dt*.2;if(!see){a3walk(p,tp,p.v,dt,20);return}const st=p.stand;p.stand=1e9;try{return _g.apply(this,arguments)}finally{p.stand=st}}}
 return _g.apply(this,arguments)}}
const hunt=(p,dt)=>{if(p.st==='down')return;const tp=P.car||P;if(p.st!=='gchase'||!P.alive||!L.way(p,tp)){p.xu=null;return}a3walk(p,tp,hyp(tp.x-p.x,tp.y-p.y)>140?118:86,dt,8);if(p.shoot>0)p.shoot-=dt};
/* people milling about go round things */
{const _w=a3wander;a3wander=function(p,dt){const tx=p.tx,ty=p.ty;_w.apply(this,arguments);if((p.tx!==tx||p.ty!==ty||!p.w32)&&p.F){const q=placeAt(p.F.x,p.F.y);if(q&&q.walk){p.w32=1;if(!L.free(q,p.x,p.y))spot(q,p.F,p);for(let k=0;k<14;k++){if(L.clear(q,p.x,p.y,p.tx,p.ty))return;p.tx=p.F.x+R(-p.F.w/2+16,p.F.w/2-16);p.ty=p.F.y+R(-p.F.h/2+24,p.F.h/2-16)}p.tx=p.x;p.ty=p.y}}}}
function spot(p,F,o,keep){for(let k=0;k<80;k++){const x=F.x+R(-F.w/2+18,F.w/2-18),y=F.y+R(-F.h/2+18,F.h/2-18);if(L.free(p,x,y)&&!(keep||[]).some(q=>hyp(q.x-x,q.y-y)<q.r)){o.x=x;o.y=y;return true}}return false}L.spot=spot;
/* torch patrols walk a line with nothing in the way, clear of the spots that must stay safe */
L.patrol=(p,F,list,keep)=>{const segD=(A,B,q)=>distSeg(q.x,q.y,A.x,A.y,B.x,B.y);for(const g of list||[]){if(!g.wp)continue;const ok=(A,B)=>L.free(p,A.x,A.y)&&L.free(p,B.x,B.y)&&L.clear(p,A.x,A.y,B.x,B.y);if(ok(g.wp[0],g.wp[1]))continue;let best=null;for(let k=0;k<300;k++){const A={},B={};if(!spot(p,F,A)||!spot(p,F,B))break;const d=hyp(A.x-B.x,A.y-B.y);if(d<80||!ok(A,B))continue;if((keep||[]).some(q=>segD(A,B,q)<(k<200?q.r:q.r*.6)))continue;if(!best||d>best.d)best={A,B,d};if(best.d>130)break}
  if(best){g.wp=[best.A,best.B];g.x=best.A.x;g.y=best.A.y;g.wi=1}}};
/* ---------- where you are, the roof, coming and going ---------- */
let cur=null;
function tick(dt){if(state!=='play')return;L.t=(L.t||0)-dt;if(L.t<=0){L.t=.4;L.signs&&L.signs();for(const p of L.list)if(!p.built&&(p.ug?under(P.x,P.y):hyp(cam.x-p.x,cam.y-p.y)<2600))build(p);
   for(const p of L.list)if(p.built&&!p.ug&&hyp(cam.x-p.x,cam.y-p.y)>5200)for(const k in p.img)delete p.img[k];
   for(const q of peds)if(q.mis&&q.st==='gchase'&&!q.xu&&(placeAt(q.x,q.y,60)||under(q.x,q.y)||inTower(q.x,q.y))&&L.way(q,P.car||P))q.xu=hunt}
 cur=null;for(const p of L.list){if(!p.built)continue;const inn=P.alive&&!P.room&&has(p,P.x,P.y,p.ug?40:2)&&!(P.car&&!P.car.p32);p.in=inn;if(inn)cur=p;const w=inn?0:1;p.a=w<p.a?Math.max(w,p.a-dt*3.4):Math.min(w,p.a+dt*3.4);if(!cur&&!p.ug&&p.R&&p.a<.995)cur=p}
 if(L.fade>0)L.fade=Math.max(0,L.fade-dt*1.5);
 for(const p of L.list)if(p.tick&&(p.built)&&hyp(cam.x-p.x,cam.y-p.y)<2600)p.tick(dt);
 crowd(dt);
 /* never left behind underground */
 if(under(P.x,P.y)&&!M.act&&!L.visit&&P.alive&&!TALK.on)L.up()}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{tick(dt)}catch(e){oops('tick',e)}return r}}
L.cur=()=>cur;
/* a few people about when no mission is using the place */
function crowd(dt){L.ct=(L.ct||0)-dt;if(L.ct>0)return;L.ct=.7;for(const p of L.list){if(!p.crowd)continue;const F=p.crowd.F,on=p.built&&!M.act&&hyp(P.x-p.x,P.y-p.y)<900&&p.crowd.when();p.folk=(p.folk||[]).filter(q=>!q.rm&&peds.includes(q));if(!on){if(p.folk.length&&(M.act||hyp(P.x-p.x,P.y-p.y)>1100||!p.crowd.when()))for(const q of p.folk)if(M.act||!vis(q.x,q.y,40))q.rm=true;continue}
  if(p.folk.length<p.crowd.n){const o={};if(spot(p,F,o)&&(!vis(o.x,o.y,20)||p.folk.length<p.crowd.n&&!p.seen)){const q=mkPed(o.x,o.y,{npc:true,keep:true,st:'walk',F,tx:o.x,ty:o.y,pause:R(0,4),v:R(22,34),xu:a3wander,shirt:pick(GUEST_SH),hair:pick(['#1a1410','#3b2416','#6b4226','#c9a26b','#111'])});peds.push(q);p.folk.push(q);L.ct=.05}}else p.seen=1}}
/* down a shaft or a cellar stair, and back up. d: {ug:{x,y}, top:{x,y}, n, n2, open()} */
L.doors=[];
const put=(q,o)=>{P.x=q.x;P.y=q.y;P.vx=P.vy=0;P.swim=0;cam.x=P.x;cam.y=P.y;if(typeof RUSTY!=='undefined'&&RUSTY&&!RUSTY.inCar&&!RUSTY.rm){RUSTY.x=P.x+14;RUSTY.y=P.y+10}for(const p of o||[]){p.x=q.x+R(-18,18);p.y=q.y+R(6,20)}L.fade=1.25};L.put=put;
L.down=(d,free)=>{if(P.car){P.car.driver=null;P.car.thr=0;P.car=null}for(const p of L.list)if(p.ug)build(p);L.visit=free?d:null;L.last=d;put(d.ug);sfx('door')};
L.up=(d,o)=>{d=d||L.visit||L.last||L.doors[0];L.visit=null;put(d.top,o);sfx('door')};
{const _c=cleanup;cleanup=function(){const u=typeof P!=='undefined'&&P&&under(P.x,P.y)&&!L.visit;const r=_c.apply(this,arguments);if(u&&P.alive&&state==='play')try{L.up()}catch(e){oops('cleanup',e)}return r}}
const reach=()=>{if(state!=='play'||!P.alive||P.car||CUT.on||TALK.on||P.room||menu)return null;for(const d of L.doors){if(hyp(P.x-d.top.x,P.y-d.top.y)<34&&!M.act)return[d,0];if(L.visit&&hyp(P.x-d.ug.x,P.y-d.ug.y)<34)return[d,1]}return null};
{const _e=enterExit;enterExit=function(){const q=reach();if(q){if(q[1])L.up(q[0]);else if(q[0].open&&!q[0].open())toast(q[0].shut,'#ffc93c');else L.down(q[0],true);return}return _e.apply(this,arguments)}}
{const _t=toggleMap;toggleMap=function(){if(under(P.x,P.y)&&!mapOpen){toast('No map underground','#ffc93c');return}return _t.apply(this,arguments)}}
/* indoors */
{const _i=inside;inside=function(){return _i()||state==='play'&&!!cur&&(cur.ug||cur.in)}}
if(typeof regionName==='function'){const _n=regionName;regionName=function(x,y){for(const p of L.list)if(p.ug?has(p,x,y,60):p.zone?x>p.x+p.zone[0]&&x<p.x+p.zone[2]&&y>p.y+p.zone[1]&&y<p.y+p.zone[3]:has(p,x,y,14))return p.n;return _n.apply(this,arguments)}}
if(typeof coldAt==='function'){const _c=coldAt;coldAt=function(x,y){return under(x,y)||cur&&cur.in&&has(cur,x,y)?0:_c.apply(this,arguments)}}
/* GPS to something inside goes to the door */
{const _g=gpsTargets;gpsTargets=function(){const r=_g.apply(this,arguments);if(r)for(const k of['main','way']){const t=r[k];if(!t)continue;for(const p of L.list)if(p.gate&&!p.ug&&has(p,t.x,t.y,8)&&!has(p,P.x,P.y,0)){r[k]={...t,x:p.x+p.gate[0],y:p.y+p.gate[1]};break}}return r}}
/* cars stay outside, except where there is a way in for them */
{const _c=carPhys;carPhys=function(c,dt){_c.apply(this,arguments);const t=TY[c.t];if(!t||t.fly&&(c.alt||0)>.1||t.boat||t.train)return;for(const p of L.list){if(p.ug||!p.built||!p.R||p.drive||!has(p,c.x,c.y,16))continue;const R=p.R,l=c.x-p.x-R[0]+18,r=p.x+R[2]-c.x+18,u=c.y-p.y-R[1]+18,d=p.y+R[3]-c.y+18,m=Math.min(l,r,u,d);if(m===l){c.x-=l;if(c.vx>0)c.vx*=-.2}else if(m===r){c.x+=r;if(c.vx<0)c.vx*=-.2}else if(m===u){c.y-=u;if(c.vy>0)c.vy*=-.2}else{c.y+=d;if(c.vy<0)c.vy*=-.2}}}}
/* ---------- drawing ---------- */
if(window.LOST33)LOST33.add(()=>{for(const p of L.list)for(const k in p.img)delete p.img[k];for(const k in TINT)delete TINT[k]});
const image=(p,key,r,k,f)=>{let c=p.img[key];if(!c){c=document.createElement('canvas');c.width=Math.ceil((r[2]-r[0])*k);c.height=Math.ceil((r[3]-r[1])*k);const g=c.getContext('2d');g.scale(k,k);g.translate(-r[0],-r[1]);g.lineJoin='round';try{f(g)}catch(e){oops('paint '+p.id+' '+key,e)}p.img[key]=c}return c};
const lay=(p,key,r,k,f)=>{ctx.drawImage(image(p,key,r,k,f),p.x+r[0],p.y+r[1],r[2]-r[0],r[3]-r[1])};L.lay=lay;
const mid=r=>[(r[0]+r[2])/2,(r[1]+r[3])/2,Math.max(r[2]-r[0],r[3]-r[1])/2+60];
function ground(late){if(!late&&under(cam.x,cam.y)){ctx.fillStyle='#000';ctx.fillRect(cam.x-3000,cam.y-3000,6000,6000)}
 for(const p of L.list){if(!p.built||!p.late===!!late)continue;const A=p.yr||p.area,q=mid(A);if(!vis(p.x+q[0],p.y+q[1],q[2]))continue;const on=typeof zIn==='function'&&!p.ug?zIn(p.x,p.y):false;try{if(p.yard)lay(p,'yard',p.yr,p.yk||1.25,p.yard);if(p.out)p.out();
   if(p.ug||p.a<.995&&p.R){lay(p,'floor',p.fr||p.R,p.fk||2,p.floor);if(p.live)p.live()}}catch(e){oops('draw '+p.id,e)}finally{if(typeof zOut==='function'&&!p.ug)zOut(on)}}}
{const _x=xGround;xGround=function(){if(state==='play'||state==='paused'||state==='ending')try{ground()}catch(e){oops('ground',e)}const r=_x.apply(this,arguments);if(state==='play'||state==='paused'||state==='ending')try{ground(1)}catch(e){oops('ground',e)}return r}}
/* the mission's own floors are ours now */
for(const[n,K]of[['a4drawFloor',['club','park','cellar','vine']],['a5drawFloor',['prison','pump','cliff']],['a6drawFloor',['obs','office','air','vault']]]){const o=window[n]||eval(n),w=function(F){if(K.includes(F.kind)&&F.p32)return;return o(F)};if(n[1]==='4')a4drawFloor=w;else if(n[1]==='5')a5drawFloor=w;else a6drawFloor=w}
/* a building: four walls leaning away from you, windows lit at night, and a painted roof */
function box(b,al){const p=b.p32,o=b.o,W0=o.wall||['#5a4a40','#6a5648','#7a6452','#625044'],night=dark>.18,s=1+b.hf,cx=cam.x,cy=cam.y,rx=cx+(b.x-cx)*s,ry=cy+(b.y-cy)*s,rw=b.w*s,rh=b.h*s;ctx.save();ctx.globalAlpha=al;
 const A=[b.x,b.y,b.x+b.w,b.y,b.x+b.w,b.y+b.h,b.x,b.y+b.h],Q=[rx,ry,rx+rw,ry,rx+rw,ry+rh,rx,ry+rh];
 for(let k=0;k<4;k++){const i=k*2,c=((k+1)%4)*2;if(k===0&&ry<=b.y||k===2&&ry+rh>=b.y+b.h||k===3&&rx<=b.x||k===1&&rx+rw>=b.x+b.w)continue;ctx.fillStyle=W0[k];ctx.beginPath();ctx.moveTo(A[i],A[i+1]);ctx.lineTo(A[c],A[c+1]);ctx.lineTo(Q[c],Q[c+1]);ctx.lineTo(Q[i],Q[i+1]);ctx.closePath();ctx.fill();
  const pt=(u,v)=>{const x0=lerp(A[i],A[c],u),y0=lerp(A[i+1],A[c+1],u),x1=lerp(Q[i],Q[c],u),y1=lerp(Q[i+1],Q[c+1],u);return[lerp(x0,x1,v),lerp(y0,y1,v)]};
  ctx.strokeStyle='rgba(0,0,0,.16)';ctx.lineWidth=1;ctx.beginPath();for(let v=1;v<6;v++){const a=pt(0,v/6),e=pt(1,v/6);ctx.moveTo(a[0],a[1]);ctx.lineTo(e[0],e[1])}ctx.stroke();
  const w=o.win;if(w){const n=Math.max(1,Math.floor((k%2?b.h:b.w)/(w.gap||46)));for(let f=0;f<(w.rows||1);f++)for(let u=0;u<n;u++){const v0=(f+.3)/(w.rows||1),v1=(f+.72)/(w.rows||1),u0=(u+.28)/n,u1=(u+.72)/n,a=pt(u0,v0),e=pt(u1,v0),g=pt(u1,v1),h=pt(u0,v1),on=night&&h2(u+k*17+(b.x|0),f,32)<(w.lit??.5);ctx.fillStyle=on?w.col||'#ffd98a':w.off||'#26303a';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(e[0],e[1]);ctx.lineTo(g[0],g[1]);ctx.lineTo(h[0],h[1]);ctx.closePath();ctx.fill()}}}
 const key='roof'+(b.kind==='shell'?'':(p.boxes.indexOf(o)+'')),c=image(p,key,[0,0,b.w,b.h],o.rk||1.6,g=>o.roof(g,b.w,b.h));ctx.drawImage(c,rx,ry,rw,rh);if(o.top)o.top(rx,ry,s,b);ctx.restore()}
{const _d=drawB;drawB=function(b){const p=b.p32;if(!p)return _d.apply(this,arguments);const on=typeof zIn==='function'&&!p.ug?zIn(p.x,p.y):false;try{
  if(b.kind==='shell'){if(p.a>.02)box(b,p.a)}else if(b.kind==='box')box(b,1);
  else if(b.kind==='wall'){if(p.a>.98&&p.shell&&has(p,b.x+b.w/2,b.y+b.h/2,-1))return;const c=p.wallTop||['#1b1815','#6a5a4a'];ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(b.x+3,b.y+4,b.w,b.h);ctx.fillStyle=c[0];ctx.fillRect(b.x,b.y,b.w,b.h);ctx.fillStyle=c[1];if(b.w>b.h)ctx.fillRect(b.x+2,b.y+2,b.w-4,b.h-6);else ctx.fillRect(b.x+2,b.y+2,b.w-5,b.h-4);ctx.fillStyle='rgba(255,255,255,.12)';if(b.w>b.h)ctx.fillRect(b.x+2,b.y+2,b.w-4,2);else ctx.fillRect(b.x+2,b.y+2,2,b.h-4)}
  else if(b.kind==='fence')fence(b,p)}catch(e){oops('b',e)}finally{if(typeof zOut==='function'&&!p.ug)zOut(on)}}}
function fence(b,p){const hz=b.w>b.h,x0=hz?b.x:b.x+b.w/2,y0=hz?b.y+b.h/2:b.y,len=hz?b.w:b.h,k=.035,lift=(x,y)=>[x+(x-cam.x)*k,y+(y-cam.y)*k],a=[x0,y0],e=hz?[x0+len,y0]:[x0,y0+len],A=lift(...a),E=lift(...e),st=p.fcol||['rgba(150,160,168,.28)','#8a939a','#c9d0d4'];
 ctx.fillStyle='rgba(0,0,0,.2)';ctx.fillRect(b.x+4,b.y+5,b.w,b.h);ctx.fillStyle=st[0];ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...e);ctx.lineTo(...E);ctx.lineTo(...A);ctx.closePath();ctx.fill();
 ctx.strokeStyle=st[1];ctx.lineWidth=2.4;ctx.beginPath();const n=Math.max(1,Math.round(len/46));for(let i=0;i<=n;i++){const x=lerp(a[0],e[0],i/n),y=lerp(a[1],e[1],i/n),q=lift(x,y);ctx.moveTo(x,y);ctx.lineTo(q[0],q[1])}ctx.moveTo(...a);ctx.lineTo(...e);ctx.stroke();ctx.strokeStyle=st[2];ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(...A);ctx.lineTo(...E);ctx.stroke()}
/* ---------- light and weather ---------- */
let TT=0;
{const _r=render;render=function(){const p=cur;if(state==='title'||!p||P.room||TALK.on&&TALK.cine||!(p.ug||p.a<.995))return _r.apply(this,arguments);const d=dark,wr=WX.rain,wf=WX.flash,ws=WX.snow,a=p.ug?0:p.a;WX.rain=wr*a;WX.flash=wf*a;WX.snow=ws*a;
  if(!M.dark||p.power){const k=Math.min(.75,d+wr*.16),inn=p.always?p.dim:Math.min(k,p.dim??.12),i=lerp(inn,k,a);dark=Math.max(0,i-wr*a*.16);TT=p.ug?0:clamp(1-(1-k)/(1-i),0,1)}
  try{return _r.apply(this,arguments)}finally{dark=d;WX.rain=wr;WX.flash=wf;WX.snow=ws;TT=0}}}
const GLOW=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.25,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128);return c})(),TINT={};
const glow=col=>{let c=TINT[col];if(!c){c=TINT[col]=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.drawImage(GLOW,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,128,128)}return c};L.glow=glow;
const SOFT={},soft=c=>SOFT[c]||(SOFT[c]=(c.length===7?'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(c.slice(i,i+2),16),200,.5)*.86).toString(16).padStart(2,'0')).join(''):c));
const X=x=>(x*WMX.a+WMX.e)/DPR,Y=y=>(y*WMX.a+WMX.f)/DPR;
{const _x=xScreen;xScreen=function(){try{const p=cur;
  if(TT>.01&&p&&p.R){const on=typeof zIn==='function'?zIn(p.x,p.y):false;if(on)ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle=`rgba(16,14,52,${TT})`;ctx.beginPath();ctx.rect(0,0,W,H);const a=X(p.x+p.R[0]),b=Y(p.y+p.R[1]),c=X(p.x+p.R[2]),e=Y(p.y+p.R[3]);ctx.moveTo(a,b);ctx.lineTo(a,e);ctx.lineTo(c,e);ctx.lineTo(c,b);ctx.closePath();ctx.fill('evenodd');if(typeof zOut==='function')zOut(on)}
  if(state==='play'&&!(TALK.on&&TALK.cine)&&!mapOpen){ctx.save();for(const q of L.list){if(!q.built||!vis(q.x,q.y,1400))continue;const on=typeof zIn==='function'&&!q.ug?zIn(q.x,q.y):false,z=WMX.a/DPR;if(on)ctx.setTransform(DPR,0,0,DPR,0,0);if(M.dark&&!q.power&&(q.ug||q.in))continue;for(const l of q.lamps){const[x,y,r,col,inn]=l,lit=inn?(q.ug?.8:(1-q.a)*(.35+q.dim)):Math.max(dark,TT)*(q.ug?0:1);if(lit<.06)continue;const sx=X(q.x+x),sy=Y(q.y+y),R0=r*z;if(sx<-R0||sy<-R0||sx>W+R0||sy>H+R0)continue;const al=Math.min(.6,lit*.85)*(l[5]?.75+.25*Math.sin(GT*l[5]+x):1),G=glow(col||'#ffcf87'),D=glow(soft(col||'#ffcf87'));/* light brightens what it falls on, and leaves the dark rock dark */ctx.globalCompositeOperation='color-dodge';ctx.globalAlpha=al;ctx.drawImage(D,sx-R0,sy-R0,R0*2,R0*2);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=al*.22;ctx.drawImage(G,sx-R0*.6,sy-R0*.6,R0*1.2,R0*1.2)}if(typeof zOut==='function'&&!q.ug)zOut(on)}ctx.restore()}
  const q=reach();if(q&&!q[0].hush){const d=q[0],t=(TOUCH?'Tap CAR · ':'E · ')+(q[1]?d.n2:d.n);ctx.font='700 15px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext(t,X(P.x),Y(P.y)-34,'#ffe6a3',4)}
 }catch(e){oops('screen',e)}const r=_x.apply(this,arguments);if(L.fade>0){ctx.fillStyle=`rgba(0,0,0,${Math.min(1,L.fade)})`;ctx.fillRect(0,0,W,H)}return r}}
/* the little map shows the tunnels, not the sea above them */
if(typeof miniBlit==='function'){const _m=miniBlit;miniBlit=function(cx,cy,span,dx,dy,S){if(!under(cx,cy))return _m.apply(this,arguments);ctx.fillStyle='#0b0706';ctx.fillRect(dx,dy,S,S);for(const p of L.list){if(!p.ug||!p.built)continue;const r=p.fr||p.R;if(Math.abs(p.x-cx)>span||Math.abs(p.y-cy)>span)continue;const c=image(p,'floor',r,p.fk||2,p.floor),k=S/span;ctx.drawImage(c,dx+S/2+(p.x+r[0]-cx)*k,dy+S/2+(p.y+r[1]-cy)*k,(r[2]-r[0])*k,(r[3]-r[1])*k)}}}
/* no birds, signs or balloons down there, and no road signs standing in a building */
if(typeof eggsDrawAir==='function'){const _a=eggsDrawAir;eggsDrawAir=function(){if(under(cam.x,cam.y)){if(typeof EGG!=='undefined'&&EGG.gull)EGG.gull.length=0;return}return _a.apply(this,arguments)}}
{let n=0;const _b=L.build;L.signs=()=>{if(typeof I13==='undefined'||!I13.signs||I13.signs.length===n)return;for(const s of I13.signs)for(const p of L.list)if(!p.ug&&near(p,s.x,s.y,14)){const l=s.x-p.x-p.area[0],r=p.x+p.area[2]-s.x;s.x+=l<r?-l-40:r+40}n=I13.signs.length}}
/* ---------- changing a mission's steps ---------- */
L.tweak=(name,f)=>{const m=MIS.find(q=>q.n===name);if(!m){oops('mission',name);return}const _s=m.steps;m.steps=function(){const S=_s.apply(this,arguments);try{f(S,m)}catch(e){oops('steps '+name,e)}return S}};
L.move=(s,x,y,r)=>{Object.defineProperty(s,'x',{value:x,writable:true,configurable:true,enumerable:true});Object.defineProperty(s,'y',{value:y,writable:true,configurable:true,enumerable:true});if(r)s.r=r};
L.after=(s,k,f)=>{const o=s[k];s[k]=function(){const r=o?o.apply(this,arguments):undefined;try{f.apply(this,arguments)}catch(e){oops(k,e)}return r}};
L.before=(s,k,f)=>{const o=s[k];s[k]=function(){try{f.apply(this,arguments)}catch(e){oops(k,e)}return o?o.apply(this,arguments):undefined}};
if(typeof A7OUT!=='undefined'){A7OUT.park=1;A7OUT.vine=1}
})();
