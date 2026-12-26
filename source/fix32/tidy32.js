/* tidy32: small things found in the bug hunt for v2.4 */
(function(){'use strict';
/* the colour of the open sea on the big map, taken when the map is finished: it was taken too early and came out nearly black */
let SEA=null;window.sea32=()=>{if(SEA)return SEA;if(!(window.RMAP33?RMAP33.ok:typeof RMAP33!=='undefined'&&RMAP33.ok))return SEA_MAP;try{const d=mapCv.getContext('2d').getImageData(Math.round(200*MAPS),Math.round((WH-1300)*MAPS),1,1).data;SEA=d[3]?`rgb(${d[0]},${d[1]},${d[2]})`:SEA_MAP}catch(e){SEA=SEA_MAP}return SEA};
/* the shops you walk into: the name of the wrong town, and other rooms and the sea showing beside the room */
if(typeof regionName!=='function'||typeof SHOP_ROOMS==='undefined')return;
const _n=regionName;regionName=function(x,y){const R=P.room;if(R&&R.from&&Math.abs(x-P.x)<1&&Math.abs(y-P.y)<1){const C=R.from.C||R.from.T;if(C&&C.n)return C.n}return _n.apply(this,arguments)};
if(typeof eggsDrawAir==='function'){const _a=eggsDrawAir;eggsDrawAir=function(){_a.apply(this,arguments);const r=P.room&&SHOP_ROOMS[P.room.k];if(!r)return;
 const m=64,g=ctx,x0=vx0-400,y0=vy0-400,x1=vx1+400,y1=vy1+400;g.save();g.fillStyle='#0b0a10';g.beginPath();g.rect(x0,y0,x1-x0,y1-y0);g.rect(r.x-m,r.y-m,r.w+m*2,r.h+m*2);g.fill('evenodd');g.restore()}}
/* a menu that was closed by mistake opens again with the same key: you had to walk away and come back. Cars, people and everything else that key does come first */
if(typeof enterExit==='function'){const M1=/^(coach|station|airport|heli|bungy|prop|rhbus|bank|hunt|dealer|rhfood|store)$/,_e=enterExit;enterExit=function(){const z=P.inZone,on=()=>state==='play'&&P.alive&&!P.car&&!P.room&&!menu&&!mapOpen&&!paused&&!TALK.on&&!CUT.on&&!(window.WIRE31&&WIRE31.on);
 if(!z||!M1.test(z.t)||!on()||M.act&&z.t==='rhbus')return _e.apply(this,arguments);const x=P.x,y=P.y,r=_e.apply(this,arguments);if(on()&&P.x===x&&P.y===y&&P.inZone===z&&!(window.TRAIN31&&TRAIN31.T))openMenu(z.t,z);return r}}
/* a save names houses and stunt ramps by their number. Version 2.4 added a flat in Redwell in the middle of the list and moved the ramps, so an
   older save would have owned the wrong house and ticked off the wrong jumps. The new flat goes to the end, and the ramps of a 2.3 save are renumbered */
try{const i=PROPS.findIndex(p=>p.C&&p.C.id==='gmn');if(i>=0&&i<PROPS.length-1)PROPS.push(PROPS.splice(i,1)[0]);PROPS.forEach((p,k)=>p.id=k);
 const R=[0,1,2,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,21,23,24,3,25,26,22,11,27,28,29,31,32,4,33,34,35,36,37],_l=load;
 load=function(){const s=_l.apply(this,arguments);if(s&&Array.isArray(s.ramps)&&s.ramps.length===38&&RAMPS.length===R.length)s.ramps=R.map(k=>s.ramps[k]);return s}}catch(e){console.warn('tidy32 save',e)}
})();
