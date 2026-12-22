/* ================= road28: ride a road train between the roadhouses =================
   Drive or walk onto the ROAD TRAIN bay at any roadhouse and pick another one you have been to. Your car goes on the
   trailer. The stops are the three highway roadhouses, Longplain Roadhouse, Dusty's Roadhouse in Redwell, Jarrah's
   truck stop on Silver Road, and a truck stop outside Kestrel. The last two are there because without them the
   roadhouses alone don't shorten the longest drives in Acts 6 and 7.
   Same rules as the coach and the train: not during a mission or a job, and not with the cops after you. */
(function(){
'use strict';
if(typeof BIG24==='undefined'||typeof ZONES==='undefined')return;
const FARE=60,RS=[];window.ROADSTOPS=RS;
function stop(id,n,x,y,w,h){const z={t:'rhbus',C:null,x,y,w,h,n,rs:id};ZONES.push(z);addD({t:'bay',x,y,w,h,f:'s',label:w<90?'LIFT':'ROAD TRAIN'});RS.push({id,n,x:x+w/2,y:y+h/2,z})}
for(const p of BIG24.places)if(/^rh\d$/.test(p.id)){const cx=(p.x0+p.x1)/2,cy=(p.y0+p.y1)/2;stop(p.id,p.n,cx+108,cy-62,118,80)}
/* Longplain: the fuel stop by the highway */
{const T=TOWNS.find(t=>t.n==='Longplain Roadhouse');if(T){let b=null,bd=1500;for(const q of buildings)if(q.label==='FUEL'){const d=hyp(q.x-T.x,q.y-T.y);if(d<bd){bd=d;b=q}}if(b)stop('longplain',T.n,b.x+b.w/2-59,b.y-62,118,56)}}
/* Dusty's: the end of the forecourt, clear of Jarrah's door */
{const C=CITIES.find(c=>c.id==='gmn'),L=C&&C.sp.ally;if(L)stop('dusty',"Dusty's Roadhouse, Redwell",L.x+218,L.y+18,66,52)}
/* the two truck stops: a clear bit of ground beside the highway, as near as possible to a point */
function clearBy(pt,min){const w=118,h=80;let best=null,bd=1e9;for(let y=pt.y-420;y<=pt.y+420;y+=20)for(let x=pt.x-420;x<=pt.x+420;x+=20){const d=hyp(x+w/2-pt.x,y+h/2-pt.y);if(d<min||d>=bd)continue;
  let ok=true;for(let j=-1;j<=5&&ok;j++)for(let i=-1;i<=5&&ok;i++){const px=x+w*i/4,py=y+h*j/4,t=tAt(px,py);if(!(t&1)||(t&(2|8|16384))||hitWorld(px,py,14))ok=false}
  if(ok)for(const z of ZONES)if(z.x<x+w+30&&z.x+z.w>x-30&&z.y<y+h+30&&z.y+z.h>y-30){ok=false;break}
  if(ok){best={x,y};bd=d}}return best}
function truckStop(id,n,pt,min){const q=pt&&clearBy(pt,min);if(!q)return console.warn('road28: no room for '+id);stop(id,n,q.x,q.y,118,80);addD({t:'sign',x:q.x+59,y:q.y-6,label:'TRUCK STOP'})}
if(typeof jarrahStop==='function')truckStop('silver','Silver Road Truck Stop',jarrahStop(),130);
{const C=CITIES.find(c=>c.id==='pic');let b=null,bd=1e9;if(C)for(const N of NODES){if(!N.e||!N.e.length||N.x>C.x0-250&&N.x<C.x0+C.w+250&&N.y>C.y0-250&&N.y<C.y0+C.h+250)continue;const d=hyp(N.x-C.cx,N.y-C.cy);if(d<bd){bd=d;b=N}}
 if(b)truckStop('kestrel','Kestrel Truck Stop',{x:b.x,y:b.y},70)}
if(typeof ZI!=='undefined')ZI.rhbus=['#ffb347','R'];if(typeof ZNAME!=='undefined')ZNAME.rhbus='Road train';ACT_MENU.rhbus=1;
const been=s=>fogSeen(s.x,s.y),km=(a,b)=>typeof geoM==='function'?fmtDist(geoM(a.x,a.y,b.x,b.y)):'';
function ride(s){closeMenu();const f=$('#fade');f.hidden=false;f.style.opacity=1;paused=true;
 setTimeout(()=>{const c=P.car;P.x=s.x;P.y=s.y;P.vx=P.vy=0;cars=cars.filter(q=>q.keep||q===c);peds=peds.filter(p=>p.keep);sheep=[];
  for(const q of cars)if(q!==c&&!q.wreck&&hyp(q.x-s.x,q.y-s.y)<60){q.x+=90}
  if(c){c.x=s.x;c.y=s.y;c.vx=c.vy=0;c.spd=0;c.a=0;c.pa=0;c.thr=0;P.a=0}
  cam.x=P.x;cam.y=P.y;P.inZone=s.z;P.gpsT=0;lazyRun(P.x,P.y,1600,1e9);populate();paused=false;f.style.opacity=0;setTimeout(()=>f.hidden=true,400);toast('Dropped off at '+s.n,'#ffc93c');save()},700)}
window.roadRide=ride;
{const _o=openMenu;openMenu=function(kind,z){if(kind!=='rhbus')return _o.apply(this,arguments);if(menu)return;menu=kind;paused=true;const box=$('#mList');box.innerHTML='';
  const here=RS.find(s=>s.z===z),c=P.car,T=c&&TY[c.t],no=M.act?'No lifts during a mission.':(window.SJOBS&&SJOBS.cur)||JOB?'Finish the job you are on first.':stars()>0?"The driver won't take you while the cops are after you.":T&&(T.boat||T.fly)?"That won't fit on the trailer.":null;
  $('#mTitle').textContent='Road train: '+z.n;$('#mSub').textContent=no||'Cash: $'+P.cash.toLocaleString()+' · $'+FARE+' to any roadhouse you have been to'+(c?', and your '+T.n+' rides on the trailer.':'.');
  if(!no)RS.filter(s=>s!==here).map(s=>[s,hyp(s.x-z.x,s.y-z.y)]).sort((a,b)=>been(b[0])-been(a[0])||a[1]-b[1]).forEach(([s])=>{const ok=been(s);SJOBS.item(box,s.n+' ('+km(here,s)+')'+(ok?'':' · not visited yet'),ok?FARE:null,ok,()=>{buy(FARE,null);ride(s)})});
  showOv('#menu',true);const b=box.querySelector('button:not([disabled])')||$('#mClose');b.focus({preventScroll:true})}}
/* you have to slow down and stop on the bay, so driving across the forecourt doesn't open the menu */
let armed=null;
{const _z=zonesUpd;zonesUpd=function(){const was=P.inZone,r=_z.apply(this,arguments);try{const z=P.inZone;if(!z||z.t!=='rhbus'){armed=null}else if(z!==was)armed=z;
  if(armed&&state==='play'&&!menu&&!M.act&&!(typeof PB!=='undefined'&&PB.on)&&(!P.car||Math.abs(P.car.spd||0)<40)){armed=null;openMenu('rhbus',z)}}catch(e){console.warn('road28',e)}return r}}
console.log('road28: '+RS.length+' stops: '+RS.map(s=>s.id).join(','));
})();
