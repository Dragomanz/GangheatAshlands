/* ===== buggy15: the dune buggy (round 4 / v1.1) =====
   A light open buggy with a roll cage and big knobbly tyres. It keeps nearly full speed on sand, grass, bush,
   gravel, trails and shallow creeks, and its long soft suspension bounces it over every bump: the rougher
   the ground and the faster you go, the more it bounces, and the bouncier it is, the less the steering bites.
   Parked buggies wait at the surf beaches, on Long Sand Island and at a few outback towns.
   Car physics change only for the buggy (engine patch in geo12_patch.py: the buggy ignores most of the
   off-road slow-down). */
(function(){
if(typeof TY==='undefined'||typeof mkCar!=='function'||typeof drawCar!=='function'||typeof carPhys!=='function'){console.warn('buggy15: hooks missing');return}
TY.buggy={n:'Dune Buggy',w:20,l:34,max:390,acc:400,grip:7.6,m:.75,hp:95,buggy:1,c:['#ff7b39','#ffc93c','#2f9e44','#1fb5a8','#e63946']};
const B={spots:[],t:0};window.BUGGY15=B;
/* where they wait */
function spots(){const out=[],add=(x,y,n)=>{const q=typeof nearestLand==='function'?nearestLand(x,y,500):{x,y};if(q&&(tAt(q.x,q.y)&1))out.push({x:q.x,y:q.y,n})};
 if(typeof I13!=='undefined')for(const S of I13.spots)add(S.x-S.nx*260,S.y-S.ny*260,S.n);
 const C=id=>CITIES.find(c=>c.id===id);for(const id of['ash','crm','gor','lsi']){const c=C(id);if(c)add(c.x0+c.w+220,c.y0+c.h+220,c.n)}
 return out}
B.spots=spots();
function spawnUpd(dt){B.t-=dt;if(B.t>0)return;B.t=1.5;
 for(const s of B.spots){const d=hyp(s.x-P.x,s.y-P.y);if(d>2400||d<500)continue;if(cars.some(c=>c.t==='buggy'&&!c.dead&&hyp(c.x-s.x,c.y-s.y)<700))continue;
  const c=mkCar('buggy',s.x,s.y,R(0,TAU),null);c.keep=true;c.parked=true}}
/* bounce: a soft spring that the ground keeps kicking */
function bounce(c,dt){if(c.bz===undefined){c.bz=0;c.bv=0;c.bph=0}const sp=Math.abs(c.spd||0),rough=c.surf===0?.15:c.surf===5?.7:c.surf===3?.9:c.surf===2?1:c.surf===4?.8:.55;
 const hill=typeof ggSlopeVec==='function'?(()=>{const v=ggSlopeVec(c.x,c.y);return hyp(v[0],v[1])})():0;
 if(sp>40&&Math.random()<dt*(1.5+sp/90)*rough)c.bv+=R(45,110)*(sp/390)*(.6+rough)+Math.min(60,hill*300);
 c.bv+=(-70*c.bz-5*c.bv)*dt;c.bz=clamp(c.bz+c.bv*dt,0,26);if(c.bz>=26&&c.bv>0)c.bv=0;if(c.bz===0&&c.bv<0){if(c.bv<-90&&c===P.car){shake=Math.max(shake,2+Math.min(4,-c.bv/80));for(let i=0;i<4;i++)part(c.x+R(-10,10),c.y+R(-10,10),R(-40,40),R(-40,40),R(.3,.6),R(4,8),'#b8ab90','dust')}c.bv=-c.bv*.35}
 c.bph+=dt*sp*.05}
const _cp=carPhys;carPhys=function(c,dt){const T=TY[c.t];if(!T||!T.buggy)return _cp.apply(this,arguments);
 bounce(c,dt);const st=c.steer;if(c.bz>6)c.steer*=Math.max(.35,1-c.bz/40);try{return _cp.apply(this,arguments)}finally{c.steer=st}};
/* drawing: tube frame, roll cage, four fat tyres, and the body riding up and down on its springs */
const _dc=drawCar;drawCar=function(c){const T=TY[c.t];if(!T||!T.buggy||c.sink!==undefined)return _dc.apply(this,arguments);
 const z=(c.bz||0)+(c.air>0?Math.sin(PI*(1-c.air/c.airMax))*26:0),sc=1+z*.008,l=c.l,w=c.w;
 ctx.save();ctx.translate(c.x+sunX*.02+z*.55+2,c.y+sunY*.02+z*.55+2);ctx.rotate(c.a);ctx.fillStyle=`rgba(0,0,0,${Math.max(.12,.3-z*.006)})`;rrect(ctx,-l/2,-w/2-2,l,w+4,6);ctx.fill();ctx.restore();
 ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);
 /* tyres stay on the ground, the body rises off them */
 const wob=Math.sin((c.bph||0)*6)*1.2;ctx.fillStyle='#1b1b1f';for(const[x,y]of[[-l*.33,-w/2-3],[-l*.33,w/2+3],[l*.32,-w/2-3],[l*.32,w/2+3]]){ctx.save();ctx.translate(x,y);ctx.rotate(x>0?(c.steer||0)*.4:0);rrect(ctx,-6.5,-3.8,13,7.6,2.5);ctx.fill();ctx.fillStyle='#3a3a40';for(let k=-5;k<=5;k+=2.5)ctx.fillRect(k-.6,-3.8,1.2,7.6);ctx.fillStyle='#1b1b1f';ctx.restore()}
 ctx.scale(sc,sc);ctx.translate(0,wob*.3);
 ctx.fillStyle=c.col;rrect(ctx,-l*.45,-w*.36,l*.9,w*.72,5);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.18)';rrect(ctx,-l*.45,-w*.36,l*.9,w*.22,5);ctx.fill();
 ctx.fillStyle='#2b2b30';rrect(ctx,-l*.08,-w*.28,l*.2,w*.56,3);ctx.fill();
 if(P.car===c||c.driver){ctx.fillStyle='#e0b48a';ctx.beginPath();ctx.arc(l*.02,0,4.2,0,TAU);ctx.fill();ctx.fillStyle='#d7263d';ctx.beginPath();ctx.arc(l*.02,0,4.2,PI*.6,PI*1.4);ctx.fill()}
 ctx.strokeStyle='#d9dde2';ctx.lineWidth=2.4;ctx.lineJoin='round';ctx.beginPath();ctx.rect(-l*.22,-w*.42,l*.42,w*.84);ctx.moveTo(-l*.22,-w*.42);ctx.lineTo(l*.2,w*.42);ctx.moveTo(-l*.22,w*.42);ctx.lineTo(l*.2,-w*.42);ctx.stroke();
 ctx.fillStyle='#ffe9a8';ctx.fillRect(l*.42,-w*.3,2.5,4);ctx.fillRect(l*.42,w*.3-4,2.5,4);ctx.fillStyle='#ff4040';ctx.fillRect(-l*.47,-w*.3,2,3.5);ctx.fillRect(-l*.47,w*.3-3.5,2,3.5);
 ctx.restore();if(c===P.car&&Math.abs(c.spd||0)>120&&c.surf!==0&&Math.random()<.5)part(c.x-Math.cos(c.a)*l*.5+R(-6,6),c.y-Math.sin(c.a)*l*.5+R(-6,6),-Math.cos(c.a)*R(20,60),-Math.sin(c.a)*R(20,60),R(.4,.8),R(5,10),c.surf===4?'#e8f8ff':'#c9b48a','dust')};
if(typeof eggsUpd==='function'){const _u=eggsUpd;eggsUpd=function(dt){_u.apply(this,arguments);try{if(state==='play'&&P.alive)spawnUpd(dt)}catch(e){if(!B.err++)console.warn('buggy15',e)}};B.err=0}
console.log('buggy15: spots',B.spots.length);
})();
