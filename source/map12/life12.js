/* ================= life12: people at the big new places, stops at the new roadhouses, the right version on the pause card =================
   Eddy's playtest fixes for the 1.2x map (Dec 22). Self-contained: loads after big24 and touches nothing else. */
(function(){
'use strict';
if(typeof BIG24==='undefined'||!BIG24.places)return;
const L12={groups:[],stops:0,err:{}};window.LIFE12=L12;
const oops=(k,e)=>{if(!L12.err[k]){L12.err[k]=1;console.warn('life12 '+k,e)}};

/* ---------- 1. the pause card shows the same version as the title screen ---------- */
try{const t=document.querySelector('#title .foot span'),v=document.querySelector('#pause .ver');
 if(t&&v&&t.textContent)v.textContent='Gangheat: Ashlands '+t.textContent.trim()}catch(e){oops('ver',e)}

/* ---------- helpers ---------- */
const PL={};for(const p of BIG24.places)PL[p.id]=p;
const inB=(b,x,y)=>x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1;
function inBld(x,y,pad){for(const b of buildings)if(b.w<3000&&x>b.x-pad&&x<b.x+b.w+pad&&y>b.y-pad&&y<b.y+b.h+pad)return true;return false}
function clear(x,y,r){return onGround(x,y)&&!inWaterAt(x,y)&&!isVoid(x,y)&&!hitWorld(x,y,r||8)&&!inBld(x,y,10)}
/* a random clear spot inside an area {x0,y0,x1,y1} */
function spotIn(a){for(let t=0;t<40;t++){const x=R(a.x0,a.x1),y=R(a.y0,a.y1);if(clear(x,y))return{x,y}}return null}
const box=(x,y,w,h)=>({x0:x,y0:y,x1:x+w,y1:y+h}),around=(c,r)=>({x0:c.x-r,y0:c.y-r,x1:c.x+r,y1:c.y+r});

/* ---------- 2. people: who stands where at each place ---------- */
const HIVIS='#f2c418',ORANGE='#ff7a1f',GUARD='#24324d',WHITE='#e9edf0',KHAKI='#8a7a52',CHECK='#a33b2b';
function plan(){const out=[];const add=(id,n,area,look,o)=>{if(area)out.push({id,n,area,look,o:o||{}})};
 const m=PL.mine;if(m){add('mine',3,around(m.plant,260),{shirt:HIVIS,hs:'buzz'});add('mine',2,box(m.tail.x-60,m.tail.y-60,m.tail.w+120,m.tail.h+120),{shirt:HIVIS});
  add('mine',2,around({x:m.pit.x+m.pit.rx*.95,y:m.pit.y},220),{shirt:HIVIS,hs:'bald'})}
 const s=PL.station;if(s){add('station',2,around(s.home,240),{shirt:CHECK});add('station',3,box(s.yards.x-80,s.yards.y-80,s.yards.w+160,s.yards.h+160),{shirt:KHAKI,hs:'buzz'})}
 const so=PL.solar;if(so)add('solar',3,so,{shirt:WHITE,hs:'buzz'});
 const w=PL.wind;if(w){const tb=(BIG24.turb||[]).filter(t=>inB(w,t.x,t.y)).slice(0,3);for(const t of tb)add('wind',1,around(t,150),{shirt:HIVIS});if(!tb.length)add('wind',2,w,{shirt:HIVIS})}
 const pr=PL.prison;if(pr&&pr.yard){const y=pr.yard;add('prison',10,box(y.x+40,y.y+40,y.w-80,y.h-80),{shirt:ORANGE,hs:'buzz'},{inmate:1});
  add('prison',2,box(y.x-70,y.y-70,y.w+140,50),{shirt:GUARD,hair:'#111',hs:'buzz'},{warden:1});add('prison',2,box(y.x-70,y.y+y.h+20,y.w+140,50),{shirt:GUARD,hair:'#111',hs:'buzz'},{warden:1})}
 for(const id of['rh0','rh1','rh2']){const r=PL[id];if(!r)continue;const c=r.canopy;add(id,1,box(c.x-30,c.y+c.h+6,c.w+60,40),{shirt:'#c0392b'},{idle:1,kname:'ATTENDANT'});add(id,2,r,{})}
 const g=PL.plains;if(g){const pv=(g.piv||[]).slice(0,2).map(q=>Array.isArray(q)?{x:q[0],y:q[1]}:q).filter(q=>q&&isFinite(q.x)&&isFinite(q.y));for(const q of pv)add('plains',1,around(q,220),{shirt:KHAKI});if(!pv.length)add('plains',2,g,{shirt:KHAKI})}
 const gh=PL.ghost;if(gh)add('ghost',1,gh,{shirt:'#6b5a44',hair:'#d8d4cc',hs:'long'},{slow:1,kname:'OLD PROSPECTOR'});
 return out}
let PLAN=null;
function wander(p,dt){
 if(p.st!=='walk'&&p.st!=='idle'){ /* knocked down, scared, angry: the game's own rules, then back to their spot */
  const x=p.xu;p.xu=null;try{pedUpd(p,dt)}catch(e){oops('ped',e)}p.xu=x;
  if(p.st==='flee'&&p.t>50){p.st='walk';p.tx=p.x;p.ty=p.y}return}
 if(!p.inmate&&!p.warden&&typeof THREATS!=='undefined'&&THREATS.length&&pedReact(p,dt))return;
 if(p.st==='idle'){if(hyp(P.x-p.x,P.y-p.y)<260)p.a+=ad(p.a,Math.atan2(P.y-p.y,P.x-p.x))*Math.min(1,dt*6);p.wait-=dt;if(p.wait<=0&&!p.stay){p.st='walk';p.tg=null}return}
 if(!p.tg){p.tg=spotIn(p.area)||{x:p.hx,y:p.hy}}
 const ox=p.x,oy=p.y;if(a3walk(p,p.tg,p.v,dt,8)){p.tg=null;p.st='idle';p.wait=R(1.5,5);return}
 if(!inB(p.area2,p.x,p.y)||inWaterAt(p.x,p.y)){p.x=ox;p.y=oy;p.tg=null}}
function spawnGroup(G){const list=[];for(let k=0;k<G.n;k++){const q=spotIn(G.area);if(!q)continue;
  const p=mkPed(q.x,q.y,{npc:!!G.o.idle,keep:true,st:G.o.idle?'idle':'walk',...G.look,xu:wander,v:G.o.slow?R(20,26):R(30,42)});
  p.area=G.area;p.area2={x0:G.area.x0-120,y0:G.area.y0-120,x1:G.area.x1+120,y1:G.area.y1+120};p.hx=q.x;p.hy=q.y;p.wait=R(0,3);
  if(G.o.idle){p.stay=1;p.shopkeep=1}if(G.o.inmate)p.inmate=1;if(G.o.warden)p.warden=1;if(G.o.kname)p.kname=G.o.kname;p.life12=G.id;list.push(p)}
 return list}
const LIVE={};
function lifeTick(){if(state!=='play')return;if(!PLAN)PLAN=plan();
 for(const p of BIG24.places){const cx=(p.x0+p.x1)/2,cy=(p.y0+p.y1)/2,r=Math.max(p.x1-p.x0,p.y1-p.y0)/2,d=hyp(cam.x-cx,cam.y-cy);
  if(!LIVE[p.id]&&d<r+2200){LIVE[p.id]=[];for(const G of PLAN)if(G.id===p.id)LIVE[p.id].push(...spawnGroup(G))}
  else if(LIVE[p.id]&&d>r+4200){for(const q of LIVE[p.id])q.rm=true;delete LIVE[p.id]}}}
/* runs once a second from the game loop */
let acc=0;
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);acc+=dt||0;if(acc>1){acc=0;try{lifeTick()}catch(e){oops('tick',e)}}return r}}
/* a quick label over the attendants and the prospector when you're close */
{const _xg=xGround;xGround=function(){_xg.apply(this,arguments);try{if(state!=='play')return;for(const id in LIVE)for(const p of LIVE[id])if(p.kname&&!p.rm&&p.st!=='down'&&hyp(p.x-P.x,p.y-P.y)<220)label(p.kname,p.x,p.y-26,9,'rgba(255,224,138,.85)')}catch(e){oops('lab',e)}}}
/* a new game or a quit clears them; the next tick puts them back when you're near */
{const _sg=startGame;startGame=function(){for(const id in LIVE){for(const q of LIVE[id])q.rm=true;delete LIVE[id]}return _sg.apply(this,arguments)}}

/* ---------- 3. the new roadhouses: a service bay, a respray and a pie counter ---------- */
function freeRect(b,w,h,avoid){const cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;let best=null,bd=1e9;
 for(let y=b.y0-200;y<=b.y1+200-h;y+=20)for(let x=b.x0-200;x<=b.x1+200-w;x+=20){const d=hyp(x+w/2-cx,y+h/2-cy);if(d>=bd)continue;
  let ok=true;for(const a of avoid)if(x<a.x+a.w+24&&x+w>a.x-24&&y<a.y+a.h+24&&y+h>a.y-24){ok=false;break}if(!ok)continue;
  for(let j=0;j<=4&&ok;j++)for(let i=0;i<=4&&ok;i++){const px=x+w*i/4,py=y+h*j/4,t=tAt(px,py);if(!(t&1)||(t&(2|8|16384))||hitWorld(px,py,6)||inBld(px,py,12))ok=false}
  if(ok){best={x,y,w,h};bd=d}}return best}
for(const id of['rh0','rh1','rh2']){const r=PL[id];if(!r)continue;try{
 const nm=r.n.replace(/ Roadhouse$/,'').toUpperCase(),avoid=[r.canopy];
 const sv=freeRect(r,150,124,avoid);if(sv){avoid.push(sv);ZONES.push({t:'pitstop',C:null,x:sv.x,y:sv.y,w:sv.w,h:sv.h,n:'Fuel & service',life12:1});addD({t:'bay',x:sv.x,y:sv.y,w:sv.w,h:sv.h,f:'s',label:'FUEL & SERVICE'});L12.stops++}
 const rs=freeRect(r,150,124,avoid);if(rs){avoid.push(rs);ZONES.push({t:'respray',C:null,x:rs.x,y:rs.y,w:rs.w,h:rs.h,life12:1});addD({t:'bay',x:rs.x,y:rs.y,w:rs.w,h:rs.h,f:'s',label:'RESPRAY $100'});L12.stops++}
 /* the pie counter: in front of the biggest building, on the canopy side */
 let big=null;for(const b of buildings)if(b.w<3000&&b.x>r.x0-40&&b.x+b.w<r.x1+40&&b.y>r.y0-40&&b.y+b.h<r.y1+40&&(!big||b.w*b.h>big.w*big.h))big=b;
 if(big){const c=r.canopy,cx=c.x+c.w/2,cy=c.y+c.h/2,bx=big.x+big.w/2,by=big.y+big.h/2;let fx,fy;
  if(Math.abs(cx-bx)/big.w>Math.abs(cy-by)/big.h){fx=cx>bx?big.x+big.w+4:big.x-84;fy=by-30}else{fx=bx-40;fy=cy>by?big.y+big.h+4:big.y-64}
  ZONES.push({t:'rhfood',x:fx,y:fy,w:80,h:60,n:nm+' ROADHOUSE PIES',life12:1});addD({t:'sign',x:fx+40,y:fy+30,label:'PIES'});L12.stops++}
}catch(e){oops('rh '+id,e)}}
/* walking up to the counter opens a small menu: the town food list without the job shifts, which need a town */
ACT_MENU.rhfood=1;
{const _om=openMenu;openMenu=function(kind,z){if(kind!=='rhfood')return _om.apply(this,arguments);if(menu)return;
 menu=kind;paused=true;const bx=$('#mList');bx.innerHTML='';$('#mTitle').textContent=z.n||'Roadhouse';
 $('#mSub').textContent='Cash: $'+P.cash.toLocaleString()+' · Health '+Math.ceil(P.hp)+'/'+P.maxHp;
 for(const[n,p,h]of FOOD)addItem(bx,n+(h<999?' (+'+h+' health)':''),p,P.hp<P.maxHp,()=>{buy(p,'Yum. '+n);P.hp=Math.min(P.maxHp,P.hp+h);P.st.meals=(P.st.meals||0)+1;reMenu(kind,z)});
 addItem(bx,'Iced coffee for the road (+15 health)',4,P.hp<P.maxHp,()=>{buy(4,'Ice cold');P.hp=Math.min(P.maxHp,P.hp+15);reMenu(kind,z)});
 showOv('#menu',true);const f=bx.querySelector('button:not([disabled])')||$('#mClose');f.focus({preventScroll:true})}}
{const _zu=zonesUpd;zonesUpd=function(dt){const was=P.inZone;const r=_zu.apply(this,arguments);try{const z=P.inZone;if(z&&z!==was&&z.t==='rhfood'&&!P.car&&state==='play'&&!menu)openMenu('rhfood',z)}catch(e){oops('food',e)}return r}}
console.log('life12: people at '+BIG24.places.length+' places, roadhouse stops '+L12.stops);
})();
