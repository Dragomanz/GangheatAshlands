/* bank29: a plain block near the middle of each big city becomes a bank. fix29.py puts this inside the hunting shop script,
   straight after its own shops are placed: blocks near the title screen are built soon after, and then it is too late. */
window.BANKLOTS29=[];for(const C of CITIES){if(C.minor||C.inset||!C.lots)continue;let best=null,bd=1e9;for(const L of C.lots){if(L.sp||L.park||L.clip||L.sb||(typeof dt21d==='function'&&dt21d(L)>=0))continue;const f=frontOf(L);if(!f)continue;const d=hyp(L.x+LOT/2-C.cx,L.y+LOT/2-C.cy)+(L.turf?1e5:0);if(d<bd&&lotBare(L)){bd=d;best=L;best._f=f}}
 if(!best)continue;const L=best;L.sp='bank29';L.front=L._f;const door=lp(L,LOT/2,9),d=FDIR[L.front];L.door=door;
 const z={t:'bank',C,x:door.x-26+Math.min(0,d.x*30),y:door.y-26+Math.min(0,d.y*30),w:52+Math.abs(d.x)*30,h:52+Math.abs(d.y)*30,door,name:'Bank',n:'Ashlands Bank'};ZONES.push(z);window.BANKLOTS29.push({C,L,z})}
{const _s0=special;special=function(L){if(L.sp!=='bank29')return _s0.apply(this,arguments);const BB=(u,v,w,h,hf,roof,deco,label)=>{const[x,y,ww,hh]=lr(L,u,v,w,h);return addB(x,y,ww,hh,hf,roof,deco,label)};
 L.g='#c9c3b2';BB(45,64,210,186,.1,'#e4dcc6','deco','BANK');BB(105,44,90,20,.075,'#c8a24a','','')}}
