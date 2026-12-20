/* hunt22: hunting (version 1.4).
   A hunting shop in every major city sells two rifles, rifle rounds and game calls (a roo call, an emu call,
   a dingo howler and a camel horn), and buys back the hides you bring in.
   Q switches to your rifle once you own one; fire as usual. C blows your game call, V picks which call.
   A call brings that kind of animal over from out of sight and makes them less jumpy for a while.
   Gunshots send everything nearby running. Walk over an animal you shot to take its hide.
   Only the Outback has wildlife, so that is where the hunting is. Save data lives under its own key. */
(function(){
if(typeof special!=='function'||typeof CITIES==='undefined'||typeof ZONES==='undefined'||typeof openMenu!=='function'){console.warn('hunt22: hooks missing');return}
const KEY='gangheat_ashlands_hunt';
const RIFLES=[{id:'bush',n:'Bush Rifle',price:600,dmg:45,life:.95,rate:.9,sp:.012,info:'light .22, 5 rounds a clip'},
 {id:'scope',n:'Scoped .308',price:1800,dmg:90,life:1.5,rate:1.4,sp:.004,scope:1,info:'long range, drops a camel in one shot'}];
const CALLS=[{id:'roo',n:'Roo call',price:120,info:'a soft cluck that brings kangaroos over'},{id:'emu',n:'Emu drummer',price:120,info:'the low drumming that curious emus walk towards'},
 {id:'dingo',n:'Dingo howler',price:180,info:'howl, and the dingoes come to see who it is'},{id:'camel',n:'Camel horn',price:250,info:'a big brass groan for wild camels'}];
const HIDE={roo:60,emu:80,dingo:90,camel:260},NAME={roo:'roo',emu:'emu',dingo:'dingo',camel:'camel'};
const HT={own:[],eq:null,ammo:0,calls:[],call:null,bag:{},lure:[],down:[],shops:[]};window.HUNT22=HT;
try{const sv=JSON.parse(localStorage.getItem(KEY)||'{}');for(const k of['own','eq','ammo','calls','call','bag'])if(sv[k]!==undefined)HT[k]=sv[k]}catch(e){}
const saveH=()=>{try{localStorage.setItem(KEY,JSON.stringify({own:HT.own,eq:HT.eq,ammo:HT.ammo,calls:HT.calls,call:HT.call,bag:HT.bag}))}catch(e){}};
const rifle=()=>RIFLES.find(r=>r.id===HT.eq)||null;
const dryAt=(x,y)=>typeof bioA==='function'?bioA(x,y):.5;
const OBo=()=>window.OB12||null;

/* ---------------- the shops: one regular block near the edge of each major city ---------------- */
const SHOPN={pic:'TOP END OUTFITTERS',chc:'BRIGHTWATER HUNT & FISH',gmn:'DUSTY RANGE OUTFITTERS',zqn:'MARRIN BAY HUNTING',dud:'YARROWGATE GUN & GAME',ivc:'HALDEN HUNTING SUPPLY',pso:'SOLANO HUNT & FISH'};
function frontOf(L){for(const f of['n','s','w','e'])if(lotHasRoad(L,f))return f;return null}
function lotBare(L){for(const b of buildings)if(b.x<L.x+LOT&&b.x+b.w>L.x&&b.y<L.y+LOT&&b.y+b.h>L.y)return false;return true}
for(const C of CITIES){if(C.minor||C.inset||!C.lots||!C.lots.length)continue;
 let best=null,bd=1e9;for(const L of C.lots){if(L.sp||L.park||L.clip||L.sb||(typeof dt21d==='function'&&dt21d(L)>=0))continue;const f=frontOf(L);if(!f)continue;const d=Math.abs(L.dn-.72)+(L.turf?5:0);if(d<bd&&lotBare(L)){bd=d;best=L;best._f=f}}
 /* most of the other cities are gang turf: a turf block is used where no plain one is left */
 if(!best)continue;const L=best;L.sp='hunt';L.front=L._f;const door=lp(L,LOT/2,9),d=FDIR[L.front];L.door=door;
 const z={t:'hunt',C,x:door.x-26+Math.min(0,d.x*30),y:door.y-26+Math.min(0,d.y*30),w:52+Math.abs(d.x)*30,h:52+Math.abs(d.y)*30,door,name:'Hunting shop',sn:SHOPN[C.id]||'HUNT & FISH'};
 ZONES.push(z);HT.shops.push({C,L,z})}
if(typeof ZNAME!=='undefined')ZNAME.hunt='Hunting shop';if(typeof ZI!=='undefined')ZI.hunt=['#d9a441','X'];if(typeof ACT_MENU!=='undefined')ACT_MENU.hunt=1;
const _sp=special;special=function(L){if(L.sp!=='hunt')return _sp.apply(this,arguments);
 const BB=(u,v,w,h,hf,roof,deco,label)=>{const[x,y,ww,hh]=lr(L,u,v,w,h);return addB(x,y,ww,hh,hf,roof,deco,label)};
 L.g='#9c977f';BB(40,70,220,150,.07,'#5e4a2c','ac','HUNTING');BB(40,228,96,56,.045,'#6f6a55','ac','');
 const[x,y,w,h]=lr(L,150,232,110,52);addD({t:'lines',x,y,w,h,vert:L.front==='n'||L.front==='s'});
 const p=lp(L,LOT/2+70,40);addD({t:'barrels',x:p.x,y:p.y})};

/* ---------------- the shop menu ---------------- */
const _zu=zonesUpd;zonesUpd=function(dt){const was=P.inZone;_zu.apply(this,arguments);const z=P.inZone;if(z&&z!==was&&z.t==='hunt'&&!P.car&&!menu)openMenu('hunt',z)};
const _om=openMenu;openMenu=function(kind,z){if(kind!=='hunt')return _om.apply(this,arguments);if(menu)return;menu=kind;paused=true;const box=$('#mList');box.innerHTML='';
 $('#mTitle').textContent=(z&&z.sn)||'Hunting shop';const r=rifle(),nh=Object.values(HT.bag).reduce((a,b)=>a+b,0);
 $('#mSub').textContent='Cash: $'+P.cash.toLocaleString()+(r?' · '+r.n+', '+HT.ammo+' rounds':'')+(nh?' · '+nh+' hides to sell':'');
 const again=()=>{menu=null;openMenu('hunt',z)};
 for(const R0 of RIFLES){const own=HT.own.includes(R0.id);addItem(box,R0.n+': '+R0.info+(own?(HT.eq===R0.id?' (carrying)':' (owned, take this one)'):''),own?null:R0.price,own?HT.eq!==R0.id:true,()=>{
  if(!own){buy(R0.price,'Bought the '+R0.n+'. Press Q to switch to it');HT.own.push(R0.id);if(HT.ammo<10)HT.ammo+=10}HT.eq=R0.id;saveH();save();again()})}
 addItem(box,'Rifle rounds x20',40,HT.own.length>0,()=>{buy(40,'20 rounds');HT.ammo+=20;saveH();save();again()});
 for(const c of CALLS){const own=HT.calls.includes(c.id);addItem(box,c.n+': '+c.info+(own?(HT.call===c.id?' (on you)':' (owned, carry this one)'):''),own?null:c.price,own?HT.call!==c.id:true,()=>{
  if(!own){buy(c.price,'Bought the '+c.n+'. Press Z in the Outback to use it, Shift+Z to change calls');HT.calls.push(c.id)}HT.call=c.id;saveH();save();again()})}
 const val=Object.entries(HT.bag).reduce((s,[k,n])=>s+(HIDE[k]||50)*n,0);
 addItem(box,nh?'Sell your hides: '+Object.entries(HT.bag).filter(([,n])=>n).map(([k,n])=>n+' '+NAME[k]+(n>1?'s':'')).join(', ')+' for $'+val:'Sell hides (you have none yet)',null,nh>0,()=>{P.cash+=val;HT.bag={};saveH();save();sfx('buy');toast('Sold your hides for $'+val,'#7cfc9a');again()});
 showOv('#menu',true);const b=box.querySelector('button:not([disabled])')||$('#mClose');b.focus({preventScroll:true})};

/* ---------------- the rifle ---------------- */
const _cw=cycleWeapon;cycleWeapon=function(){if(!HT.own.length||!HT.eq)return _cw.apply(this,arguments);
 if(P.hunt){P.hunt=false;P.w=0;_cw.apply(this,arguments);return}const before=P.w,nT=toasts.length;_cw.apply(this,arguments);
 if(P.w<=before||P.w===0){toasts.length=Math.min(toasts.length,nT);P.hunt=true;P.w=0;const r=rifle();toast(r.n+(HT.ammo?'':' (no rounds: buy some at a hunting shop)'))}};
const _at=attack;attack=function(){if(!P.hunt||P.car)return _at.apply(this,arguments);if(P.fireCd>0)return;const r=rifle();if(!r){P.hunt=false;return}
 if(HT.ammo<=0){P.fireCd=.6;toast('Out of rifle rounds. Buy more at a hunting shop','#ffb0a0');return}
 HT.ammo--;P.fireCd=r.rate;P.flash=.07;const ca=Math.cos(P.a),sa=Math.sin(P.a);fire(P.x+ca*20-sa*3,P.y+sa*20+ca*3,P.a,r.sp,r.dmg,'p',r.life);
 sfx('boom',r.scope?.55:.4);shake=Math.max(shake,r.scope?5:3);spook(P.x,P.y,r.scope?1300:1000);if(HT.ammo%5===0)saveH();
 if(typeof crime==='function'&&!(dryAt(P.x,P.y)>.45)&&Math.random()<.5)crime(.3)};
/* bullets from you can drop wildlife */
const _bu=bulletUpd;bulletUpd=function(b,dt){_bu.apply(this,arguments);if(b.owner!=='p'||b.life<=0)return;const O=OBo();if(!O||!O.an.length)return;
 for(let i=O.an.length-1;i>=0;i--){const a=O.an[i],r=a.sp.r+5;if(Math.abs(a.x-b.x)>120||Math.abs(a.y-b.y)>120)continue;if(typeof distSeg==='function'?distSeg(a.x,a.y,b.px,b.py,b.x,b.y)>r:hyp(a.x-b.x,a.y-b.y)>r)continue;
  a.hp=(a.hp??({roo:40,emu:40,dingo:35,camel:120}[a.k]||40))-b.dmg;b.life=0;for(let k=0;k<6;k++)part(a.x,a.y,R(-70,70),R(-70,70),R(.2,.5),R(1.5,3),'#8a1f1f','dust');
  if(a.hp<=0){O.an.splice(i,1);HT.down.push({x:a.x,y:a.y,a:a.a,k:a.k,t:0});if(HT.down.length>12)HT.down.shift();toast('You got a '+NAME[a.k]+'. Walk over it to take the hide','#ffd9a0')}
  else{a.st='run';a.t=3;a.a=Math.atan2(a.y-P.y,a.x-P.x)}break}};
function spook(x,y,r){const O=OBo();if(!O)return;for(const a of O.an){const d=hyp(a.x-x,a.y-y);if(d<r){a.st='run';a.t=R(2,3.5);a.a=Math.atan2(a.y-y,a.x-x)+R(-.4,.4);a.tgt=null;if(a._sp){a.sp=a._sp;a._sp=null}a.lure=0}}}

/* ---------------- game calls ---------------- */
function callSound(k){try{if(typeof AC==='undefined'||!AC||(typeof MG!=='undefined'&&MG&&MG.gain.value===0))return;const t=AC.currentTime,g=AC.createGain();g.connect((typeof BUS!=='undefined'&&BUS&&BUS.sfx)||(typeof MG!=='undefined'&&MG)||AC.destination);
 const o=AC.createOscillator();o.connect(g);
 if(k==='roo'){o.type='triangle';g.gain.setValueAtTime(0,t);for(let i=0;i<4;i++){const s=t+i*.22;o.frequency.setValueAtTime(260,s);o.frequency.exponentialRampToValueAtTime(150,s+.12);g.gain.setValueAtTime(.35,s);g.gain.exponentialRampToValueAtTime(.001,s+.14)}o.start(t);o.stop(t+1)}
 else if(k==='emu'){o.type='sine';g.gain.setValueAtTime(0,t);for(let i=0;i<6;i++){const s=t+i*.28;o.frequency.setValueAtTime(70,s);g.gain.setValueAtTime(.5,s);g.gain.exponentialRampToValueAtTime(.001,s+.24)}o.start(t);o.stop(t+1.8)}
 else if(k==='dingo'){o.type='sawtooth';const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=900;o.disconnect();o.connect(f);f.connect(g);o.frequency.setValueAtTime(380,t);o.frequency.linearRampToValueAtTime(620,t+.5);o.frequency.linearRampToValueAtTime(560,t+1.4);o.frequency.linearRampToValueAtTime(330,t+2);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.18,t+.3);g.gain.linearRampToValueAtTime(.12,t+1.6);g.gain.linearRampToValueAtTime(0,t+2.1);o.start(t);o.stop(t+2.2)}
 else{o.type='sawtooth';const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=420;o.disconnect();o.connect(f);f.connect(g);o.frequency.setValueAtTime(95,t);o.frequency.linearRampToValueAtTime(140,t+.6);o.frequency.linearRampToValueAtTime(80,t+1.5);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.3,t+.2);g.gain.linearRampToValueAtTime(0,t+1.6);o.start(t);o.stop(t+1.7)}}catch(e){}}
function blowCall(){const id=HT.call;if(!id){toast(HT.calls.length?'Press Shift+Z to pick a call':'Buy a game call at a hunting shop','#ffd9a0');return}if(P.car){toast('Get out of the car to use the '+CALLS.find(c=>c.id===id).n);return}
 if(GT-(HT.callT||-99)<6){toast('Give it a moment before calling again');return}HT.callT=GT;callSound(id);
 const O=OBo();if(!O||dryAt(P.x,P.y)<.5){toast('Nothing answers out here. Try the Outback','#ffd9a0');return}
 let n=0;for(const a of O.an){if(a.k!==id||a.st==='run'&&hyp(a.x-P.x,a.y-P.y)<400)continue;if(hyp(a.x-P.x,a.y-P.y)>1600)continue;lure(a);n++}
 /* more of them come in from out of sight */
 const want=id==='camel'?2:id==='dingo'?2:3;let made=0;for(let k=0;k<30&&made<want&&n+made<6;k++){const ang=Math.random()*TAU,r=R(950,1300),x=P.x+Math.cos(ang)*r,y=P.y+Math.sin(ang)*r;if(!O.fn.obOK(x,y)||dryAt(x,y)<.5)continue;
  if(id==='camel'&&dryAt(x,y)<.6)continue;const a={k:id,x,y,a:Math.atan2(P.y-y,P.x-x),st:'walk',t:4,ph:R(0,9),thirst:0,tgt:null,sp:{...SPD[id]},hop:0,eat:0};O.an.push(a);lure(a);made++}
 toast(n+made?CALLS.find(c=>c.id===id).n+': something answered. Stay still':'No answer. Try somewhere else in the Outback','#ffd9a0')}
const SPD={roo:{r:7,walk:70,run:330,scare:300,scareCar:460,body:'#b5653a'},emu:{r:7,walk:55,run:270,scare:260,scareCar:380,body:'#5a4c40'},camel:{r:13,walk:34,run:110,scare:120,scareCar:200,body:'#c49a5c'},dingo:{r:6,walk:75,run:300,scare:220,scareCar:320,body:'#c98a3e'}};
function lure(a){if(!a._sp){a._sp=a.sp;a.sp={...a.sp,scare:a.sp.scare*.4,walk:a.sp.walk*1.6}}a.lure=GT+25;a.st='walk';a.t=3;const ang=Math.random()*TAU,r=R(170,260);a.tgt={x:P.x+Math.cos(ang)*r,y:P.y+Math.sin(ang)*r};HT.lure.push(a)}
addEventListener('keydown',e=>{if(e.repeat||state!=='play'||paused||menu||mapOpen||(typeof TALK!=='undefined'&&TALK.on))return;
 if(e.code==='KeyZ'&&!e.shiftKey){if(!HT.calls.length)return;blowCall()}
 else if(e.code==='KeyZ'&&e.shiftKey&&HT.calls.length){const i=HT.calls.indexOf(HT.call);HT.call=HT.calls[(i+1)%HT.calls.length];saveH();toast('Carrying the '+CALLS.find(c=>c.id===HT.call).n,'#ffd9a0')}});

/* ---------------- each frame: lured animals, taking hides ---------------- */
function huntUpd(dt){if(state!=='play'||!P.alive)return;const O=OBo();
 for(let i=HT.lure.length-1;i>=0;i--){const a=HT.lure[i];if(!O||!O.an.includes(a)||GT>a.lure||a.st==='run'){if(a._sp){a.sp=a._sp;a._sp=null}HT.lure.splice(i,1);continue}
  /* keep walking in towards where you are, then stop to graze a little way off */
  const d=hyp(a.x-P.x,a.y-P.y);if(d>300&&(!a.tgt||a.st!=='walk')){const ang=Math.atan2(a.y-P.y,a.x-P.x)+R(-.6,.6),r=R(170,260);a.tgt={x:P.x+Math.cos(ang)*r,y:P.y+Math.sin(ang)*r};a.st='walk';a.t=3}}
 for(let i=HT.down.length-1;i>=0;i--){const c=HT.down[i];c.t+=dt;if(c.t>240){HT.down.splice(i,1);continue}
  if(!P.car&&hyp(P.x-c.x,P.y-c.y)<26){HT.down.splice(i,1);HT.bag[c.k]=(HT.bag[c.k]||0)+1;saveH();sfx('pick',.7);const n=Object.values(HT.bag).reduce((a,b)=>a+b,0);
   toast('Took the '+NAME[c.k]+' hide ('+n+' to sell at a hunting shop, $'+HIDE[c.k]+' each for '+NAME[c.k]+'s)','#ffd9a0');
   if(O)O.carc.push({x:c.x,y:c.y,a:c.a,k:c.k,t:0,max:90})}}
 if(P.hunt&&(!HT.eq||P.w!==0))P.hunt=false}
const _eu=eggsUpd;eggsUpd=function(dt){_eu.apply(this,arguments);try{huntUpd(dt)}catch(e){if(!HT.err){HT.err=1;console.warn('hunt22',e)}}};

/* ---------------- drawing ---------------- */
const BODY={roo:'#9c5a3c',emu:'#4e4238',dingo:'#d49444',camel:'#b78c52'};
function drawDown(c){if(!vis(c.x,c.y,40))return;const s=c.k==='camel'?1.5:1.25;ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a+1.4);ctx.scale(s,s);
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(1.5,2,11,6,0,0,TAU);ctx.fill();ctx.fillStyle=BODY[c.k];ctx.beginPath();ctx.ellipse(0,0,c.k==='camel'?13:8,c.k==='camel'?6:4.4,0,0,TAU);ctx.fill();
 ctx.beginPath();ctx.ellipse(c.k==='camel'?17:9,2,3,2.2,.4,0,TAU);ctx.fill();ctx.strokeStyle=BODY[c.k];ctx.lineWidth=1.6;ctx.beginPath();for(const u of[-4,3]){ctx.moveTo(u,3);ctx.lineTo(u+2,8)}ctx.stroke();ctx.restore();
 const p=.5+.5*Math.sin(GT*4);ctx.strokeStyle=`rgba(255,201,60,${.35+p*.4})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(c.x,c.y,20+p*3,0,TAU);ctx.stroke()}
const _g=eggsDrawGround;eggsDrawGround=function(){_g.apply(this,arguments);try{if(P.room)return;for(const c of HT.down)drawDown(c)}catch(e){}};
const _dp=drawPlayer;drawPlayer=function(p,pl){_dp.apply(this,arguments);try{if(!P.hunt||P.car||!(p&&p.x===P.x&&p.y===P.y))return;const r=rifle();if(!r)return;
 ctx.save();ctx.translate(P.x,P.y);ctx.rotate(P.a);ctx.scale(1.3,1.3);ctx.fillStyle='#6b4423';rrect(ctx,-1,-1.6,8,3.2,1.2);ctx.fill();ctx.fillStyle='#1b1b1f';ctx.fillRect(6,-.8,r.scope?15:12,1.6);
 if(r.scope){ctx.fillStyle='#2b2b30';rrect(ctx,5,-2.2,7,1.4,.6);ctx.fill()}ctx.fillStyle='#e0ac69';circ(5,1.2,1.5);circ(9.5,-.6,1.4);ctx.restore();
 /* a faint aim line so long shots can be lined up */
 if(!mDown){const L=r.scope?720:420,ca=Math.cos(P.a),sa=Math.sin(P.a);ctx.strokeStyle='rgba(255,90,60,.28)';ctx.lineWidth=1.2;ctx.setLineDash([6,8]);ctx.beginPath();ctx.moveTo(P.x+ca*26,P.y+sa*26);ctx.lineTo(P.x+ca*L,P.y+sa*L);ctx.stroke();ctx.setLineDash([]);
  if(r.scope){ctx.strokeStyle='rgba(255,90,60,.5)';ctx.beginPath();ctx.arc(P.x+ca*L,P.y+sa*L,9,0,TAU);ctx.stroke()}}}catch(e){}};
/* the scoped rifle lets you see further */
const _gc=ggCam;ggCam=function(dt,base){const q=_gc.apply(this,arguments);if(P.hunt&&!P.car){const r=rifle();q[2]*=r&&r.scope?.72:.85}return q};
/* the weapon line on screen names the rifle and the rounds left */
const _hud=hud;hud=function(){if(!P.hunt||P.car)return _hud.apply(this,arguments);const r=rifle(),old=WP[0].n;WP[0].n=(r?r.n:'Rifle')+'  '+HT.ammo+(HT.call?' · Z: '+CALLS.find(c=>c.id===HT.call).n:'');try{return _hud.apply(this,arguments)}finally{WP[0].n=old}};
HT.blow=blowCall;
console.log('hunt22: shops '+HT.shops.map(s=>s.C.id).join(','));
})();
