/* dealer15: a car dealership in Port Solano (version 1.5).
   Solano Motors sits on a corner block with a glass showroom and a forecourt of cars for sale under bunting.
   Walk to the showroom door and the sales menu opens: pick a car and a paint colour, pay, and it's parked at the
   kerb with the keys in it. Every car you buy is kept in your garage list, so if it gets wrecked or left behind
   you can collect it again here for free. The cars on the forecourt are for looking at: they can't be driven off.
   Save data lives under its own key. */
(function(){
if(typeof special!=='function'||typeof CBY==='undefined'||!CBY.pso||typeof ZONES==='undefined'||typeof openMenu!=='function'){console.warn('dealer15: hooks missing');return}
const KEY='gangheat_ashlands_cars';
const STOCK=[{t:'compact',price:1800,info:'small and cheap, slips through traffic'},{t:'sedan',price:2600,info:'comfy all-rounder'},
 {t:'ute',price:3200,info:'tough, and happy on dirt roads'},{t:'buggy',price:4200,info:'bouncy, goes almost anywhere'},
 {t:'camper',price:5000,info:'slow, but it has a bed in the back'},{t:'sports',price:9500,info:'the fastest car on the lot'},
 {t:'armored',price:24000,info:'heavy, slow and very hard to stop'}].filter(s=>TY[s.t]);
const PAINT=[['Red','#d7263d'],['White','#f4f4f2'],['Black','#1b1b1f'],['Yellow','#ffc93c'],['Blue','#2f6fe0'],['Teal','#1fb5a8'],['Orange','#ff7b39'],['Silver','#adb5bd']];
const D={own:[],paint:0,shown:[],L:null,z:null};window.DEALER15=D;
try{const sv=JSON.parse(localStorage.getItem(KEY)||'{}');if(Array.isArray(sv.own))D.own=sv.own.filter(o=>o&&TY[o.t]);if(sv.paint>=0)D.paint=sv.paint%PAINT.length}catch(e){}
const saveD=()=>{try{localStorage.setItem(KEY,JSON.stringify({own:D.own,paint:D.paint}))}catch(e){}};
const nameOf=t=>TY[t]?TY[t].n:t;

/* ---------------- the block: a plain corner block about halfway out from the middle of Port Solano ---------------- */
const C=CBY.pso;
function roads(L){let n=0;for(const f of['n','s','w','e'])if(lotHasRoad(L,f))n++;return n}
function bare(L){for(const b of buildings)if(b.x<L.x+LOT&&b.x+b.w>L.x&&b.y<L.y+LOT&&b.y+b.h>L.y)return false;return true}
{let best=null,bd=1e9;for(const L of C.lots||[]){if(L.sp||L.park||L.clip||L.sb||L.turf||(typeof dt21d==='function'&&dt21d(L)>=0))continue;const f=['s','e','n','w'].find(f=>lotHasRoad(L,f));if(!f)continue;
  const d=Math.abs((L.dn||.5)-.55)-(roads(L)>=2?.15:0);if(d<bd&&bare(L)){bd=d;best=L;best._f=f}}
 if(best){const L=best;L.sp='dealer';L.front=L._f;D.L=L;const door=lp(L,LOT/2,150),d=FDIR[L.front];
  const z={t:'dealer',C,x:door.x-30+Math.min(0,d.x*20),y:door.y-30+Math.min(0,d.y*20),w:60+Math.abs(d.x)*20,h:60+Math.abs(d.y)*20,door,name:'Car dealer',sn:'SOLANO MOTORS'};
  ZONES.push(z);D.z=z}}
if(!D.L){console.warn('dealer15: no block');return}
if(typeof ZNAME!=='undefined')ZNAME.dealer='Car dealer';if(typeof ZI!=='undefined')ZI.dealer=['#5ab0ff','V'];if(typeof ACT_MENU!=='undefined')ACT_MENU.dealer=1;

/* the showroom at the back, the forecourt in front */
const _sp=special;special=function(L){if(L.sp!=='dealer')return _sp.apply(this,arguments);
 const BB=(u,v,w,h,hf,roof,deco,label)=>{const[x,y,ww,hh]=lr(L,u,v,w,h);return addB(x,y,ww,hh,hf,roof,deco,label)};
 L.g='#b9b6ae';BB(24,176,252,104,.075,'#9fc7e0','glass','SOLANO MOTORS');BB(228,244,40,30,.09,'#4a4f58','ac','')};
/* forecourt paint, flags and bunting: drawn on the ground under the cars */
const SPOTS=[];for(const v of[56,116])for(const u of[62,150,238])SPOTS.push([u,v]);
function fcDraw(){const L=D.L;if(!L||!vis(L.x+LOT/2,L.y+LOT/2,LOT))return;const d=FDIR[L.front],ang=Math.atan2(d.y,d.x);
 ctx.save();const[x,y,w,h]=lr(L,14,14,272,148);ctx.fillStyle='#55565c';ctx.fillRect(x,y,w,h);ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=2;
 for(const[u,v]of SPOTS){const[a,b,c2,e]=lr(L,u-38,v-24,76,48);ctx.strokeRect(a,b,c2,e)}
 /* the walkway to the showroom door */
 {const[a,b,c2,e]=lr(L,LOT/2-24,146,48,30);ctx.fillStyle='#d8d4c8';ctx.fillRect(a,b,c2,e)}
 /* bunting along the road edge */
 const p0=lp(L,14,14),p1=lp(L,286,14),n=18,cols=['#d7263d','#ffc93c','#2f6fe0','#f4f4f2'];
 for(let k=0;k<n;k++){const f=(k+.5)/n,px=p0.x+(p1.x-p0.x)*f,py=p0.y+(p1.y-p0.y)*f+Math.sin(GT*3+k)*1.2;ctx.fillStyle=cols[k%4];ctx.beginPath();ctx.moveTo(px-4,py-3);ctx.lineTo(px+4,py-3);ctx.lineTo(px,py+5);ctx.closePath();ctx.fill()}
 ctx.strokeStyle='rgba(30,30,30,.6)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p0.x,p0.y-3);ctx.lineTo(p1.x,p1.y-3);ctx.stroke();
 /* two flag poles at the corners */
 for(const u of[14,286]){const q=lp(L,u,14);ctx.fillStyle='#cfd2d8';ctx.beginPath();ctx.arc(q.x,q.y,3.5,0,TAU);ctx.fill();ctx.save();ctx.translate(q.x,q.y);ctx.rotate(ang+PI+Math.sin(GT*2+u)*.15);ctx.fillStyle='#2f6fe0';ctx.fillRect(2,-6,22,12);ctx.fillStyle='#ffc93c';ctx.fillRect(2,-1.5,22,3);ctx.restore()}
 /* price cards on the windscreens of the cars for sale */
 ctx.restore()}
{const _dr=drawRoads;drawRoads=function(){_dr.apply(this,arguments);if(state==='play'||state==='paused')try{fcDraw()}catch(e){}}}

/* ---------------- the cars on show: parked, locked, put out when you come near ---------------- */
function showCars(){const L=D.L,cx=L.x+LOT/2,cy=L.y+LOT/2,far=hyp(P.x-cx,P.y-cy);
 if(far>2300){if(D.shown.length){for(const c of D.shown)c.rm=true;D.shown=[]}return}
 if(far>1700||D.shown.length)return;const d=FDIR[L.front],a=Math.atan2(d.y,d.x);
 SPOTS.forEach(([u,v],i)=>{const s=STOCK[i%STOCK.length];if(!s)return;const q=lp(L,u,v);const c=mkCar(s.t,q.x,q.y,a,null,PAINT[(i*3+1)%PAINT.length][1]);if(!c)return;
  c.keep=true;c.dealer=1;c.npcHold='This one is for sale. Walk into the Solano Motors showroom to buy one';c.vx=c.vy=0;c.immortal=true;D.shown.push(c)})}
/* nothing pushes the show cars about */
{const _cp=carPhys;carPhys=function(c,dt){if(c.dealer){c.vx=c.vy=0;c.spd=0;c.thr=0;return}return _cp.apply(this,arguments)}}

/* ---------------- the sales menu ---------------- */
function kerb(){const L=D.L,d=FDIR[L.front],q=lp(L,LOT/2,-16);return{x:q.x,y:q.y,a:Math.atan2(d.y,d.x)+PI/2}}
function deliver(t,col,msg){const k=kerb();const c=mkCar(t,k.x,k.y,k.a,null,col);if(!c)return null;c.mine=true;c.keep=true;c.bought=1;closeMenu();toast(msg,'#7cfc9a');sfx('door');return c}
const _zu=zonesUpd;zonesUpd=function(dt){const was=P.inZone;_zu.apply(this,arguments);const z=P.inZone;if(z&&z!==was&&z.t==='dealer'&&!P.car&&!menu)openMenu('dealer',z)};
const _om=openMenu;openMenu=function(kind,z){if(kind!=='dealer')return _om.apply(this,arguments);if(menu)return;menu=kind;paused=true;const box=$('#mList');box.innerHTML='';
 const pn=PAINT[D.paint];$('#mTitle').textContent='Solano Motors';$('#mSub').textContent='Cash: $'+P.cash.toLocaleString()+' · Paint: '+pn[0]+' · Cars you buy are kept in your garage here';
 const again=()=>{menu=null;openMenu('dealer',z)};
 addItem(box,'Paint colour: '+pn[0]+' (change)',null,true,()=>{D.paint=(D.paint+1)%PAINT.length;saveD();again()});
 for(const s of STOCK)addItem(box,nameOf(s.t)+': '+s.info,s.price,P.cash>=s.price,()=>{buy(s.price,'');D.own.push({t:s.t,col:pn[1]});saveD();save();deliver(s.t,pn[1],'Your '+pn[0].toLowerCase()+' '+nameOf(s.t)+' is at the kerb. Keys are in it')});
 /* the garage: collect any car you've bought before, for free */
 const live=new Set(cars.filter(c=>c.bought&&!c.wreck&&!c.dead&&!c.rm).map(c=>c.t+'|'+c.col));
 D.own.forEach((o,i)=>{const out=live.has(o.t+'|'+o.col),pname=(PAINT.find(p=>p[1]===o.col)||['Custom'])[0];
  addItem(box,'Your garage: '+pname+' '+nameOf(o.t)+(out?' (already out on the road)':' (collect it)'),null,!out,()=>deliver(o.t,o.col,'Your '+nameOf(o.t)+' is at the kerb'))});
 showOv('#menu',true);const b=box.querySelector('button:not([disabled])')||$('#mClose');b.focus({preventScroll:true})};

{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{if(state==='play')showCars()}catch(e){}return r}}
console.log('dealer15: Solano Motors at',Math.round(D.L.x),Math.round(D.L.y),'stock',STOCK.length);
})();
