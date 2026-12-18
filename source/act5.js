/* ================= ACT 5 SYSTEMS: Mack, Monty, the ferry deck, the cliffs, the prison, the lighthouse, Monty at your side, the Wrenhold ferry, and the Act 5 ending ================= */
Object.assign(CAST,{
 Mack:{ink:1,tag:'#9fd0ff',skin:'#e8b894',eye:'#3a5a7a',brow:'#cfcfcf',hair:'#d8d8d8',grey:'#ececec',hs:'buzz',top:'bomber',col:'#2f4a5a',beard:'short',age:1,jaw:1.08,lip:'#9a5a50',ph:4.1},
 Monty:{ink:1,tag:'#ffc93c',skin:'#e0ac69',eye:'#4a2e19',brow:'#2b1b12',hair:'#2b1b12',hs:'side',top:'tee',col:'#2a6f97',beard:'stubble',jaw:.95,lip:'#a8644f',ph:.3},
 Silas:{ink:1,tag:'#d7263d',skin:'#c98b5e',eye:'#1a1a1a',brow:'#141414',hair:'#141414',hs:'slick',top:'suit',col:'#2b2d42',shirtc:'#d7263d',jaw:1.02,lip:'#7a3a30',ph:5.9}});
Object.assign(CALL_MIN,{Mack:32});
Object.assign(GENERIC_PASS,{Mack:["Not bad, son.","That'll do. That'll do nicely."]});
Object.assign(GENERIC_FAIL,{Mack:"Rocks don't give second chances. I do. Again."});
Object.assign(MCHAT,{
 'Last Ferry':{start:[['Fred',"(on the radio) Keep moving, love. They always check the last hiding spot.",'worried']]},
 'The Keeper':{start:[['Mack',"Keep to the path, son.",'']]},
 'Pump House':{start:[['Mack',"Watch the lights. Move when they've passed.",'worried']],fail:[['Mack',"Back down the rocks. We'll try again.",'']]},
 'Blackwater':{start:[['Mack',"Lights out in three, two, one.",'']]},
 'Turn Back':{start:[['Monty',"Floor it, mate.",'smirk']]},
 'Hold the Light':{start:[['Mack',"Nobody touches my lamp.",'angry']]}});

/* the Act 5 ending, and what Act 4's ending now points at */
{const _E=ENDTX;ENDTX=function(SGK){const g=SGK||(n=>n.toUpperCase());
 if(END.act===5)return{place:'THE CAPE WREN LIGHT',sub:'Wrenhold · dawn, after the longest night',
  L:[[1.2,6.2,'Four boats came round the cape. None of them went home.'],[6.2,11.4,'Turbo opened a door, and Monty walked out of Blackwater.'],[11.4,16.6,"Tony saw a red flare over Wrenport and turned his boat around."],[16.6,21.8,"Silas watched it all from his helicopter. He ran when Tony's boats came."],[21.8,27.2,'Mack kept his lamp lit. Rusty kept everybody warm.'],[27.2,34.6,'Act 5 is done. Dez and Monty are together again, and the Vipers owe them.']],
  arms:[[g('Wrenhold'),'#9fd0ff',-.4],[g('Blackwater'),'#ff5a5a',.3],[g('Wrenport'),'#ffc93c',-1.2],[g('Cape Wren'),'#e8e2d6',1.9],['SILAS ???','#d7263d',-.9]],
  who:'Gangheat: Ashlands · Act 5 done',h1:'Act 5',h1s:'Blackwater',blurb:"You stowed away to Wrenhold, broke Monty out of Blackwater with a little help from Turbo, turned Tony's boat back, and held the Cape Wren Light until dawn. Press Y to swap between Dez and Monty.",
  roam:['FREE ROAM','Dez and Monty, together. The Fire Coast is yours to roam']};
 const T=_E(SGK);if(END.act===4)T.roam=['ACT 5: BLACKWATER','Meet Fred at the Yarrowgate docks'];return T}}

/* Act 5 clean-up */
{const _cl=cleanup;cleanup=function(){M.a5F=null;M.a5spots=null;M.a5path=null;M.a5route=null;M.a5beams=null;M.a5guards=null;M.a5sw=null;M.a5swOn=null;M.a5lamp=null;M.a5crate=null;M.a5flare=null;M.a5bo=null;
 if(M.a5fog){M.a5fog=0;M.noMap=0}if(M.a5boat){M.a5boat.keep=false;M.a5boat.mis=false;M.a5boat=null}return _cl.apply(this,arguments)}}

/* Tony's boat steams in while the clock runs down */
{const _u=xUpd;xUpd=function(dt){_u(dt);if(state!=='play')return;const b=M.a5boat;if(b&&!b.dead&&M.act&&M.timer!=null&&M.a5tot){const f=clamp(1-M.timer/M.a5tot,0,1),e=f*f;b.x=lerp(M.a5bA.x,M.a5bB.x,e);b.y=lerp(M.a5bA.y,M.a5bB.y,e);b.vx=b.vy=0;b.spd=0;b.a=Math.atan2(M.a5bB.y-M.a5bA.y,M.a5bB.x-M.a5bA.x)}
 a5montyTick(dt);a5ferryTick(dt)}}

/* ---------- Monty at your side ---------- */
let MONTY=null;
function a5montyOn(){return M.idx>33&&!(M.act&&M.act.n==='Blackwater')}
function montyUpd(p,dt){if(P.car){p.inCar=true;p.x=P.x;p.y=P.y;return}if(p.inCar){p.inCar=false;const q=nearestLand(P.x-Math.sin(P.a)*26,P.y+Math.cos(P.a)*26,80);p.x=q.x;p.y=q.y}
 const tx=P.x-Math.cos(P.a)*28+Math.sin(P.a)*22,ty=P.y-Math.sin(P.a)*28-Math.cos(P.a)*22,d=hyp(tx-p.x,ty-p.y);if(d>1400){p.x=tx;p.y=ty}
 const sp=d>18?(d>200?190:d>60?150:90):0;p.cd=(p.cd||0)-dt;let foe=null,fd=300;
 for(const q of peds)if((q.gang||q.guard)&&q.mis&&q.st!=='down'&&!q.npc){const dd=hyp(q.x-p.x,q.y-p.y);if(dd<fd){fd=dd;foe=q}}
 if(foe){p.a+=ad(p.a,Math.atan2(foe.y-p.y,foe.x-p.x))*Math.min(1,dt*10);if(p.cd<=0&&los(p.x,p.y,foe.x,foe.y)&&!TALK.on){p.cd=R(.6,1);const a=Math.atan2(foe.y-p.y,foe.x-p.x);fire(p.x+Math.cos(a)*10,p.y+Math.sin(a)*10,a,.07,11,'p');p.shoot=.08;sfx('shot',vol(p.x,p.y)*.6)}}
 else if(sp)p.a+=ad(p.a,Math.atan2(ty-p.y,tx-p.x))*Math.min(1,dt*9);
 if(sp){const ox=p.x,oy=p.y,a=Math.atan2(ty-p.y,tx-p.x);p.x+=Math.cos(a)*sp*dt;p.y+=Math.sin(a)*sp*dt;p.ph=(p.ph||0)+sp*dt*.16;const h=hitWorld(p.x,p.y,6);if(h){p.x+=h.nx*h.p;p.y+=h.ny*h.p}if(inWaterAt(p.x,p.y)){p.x=ox;p.y=oy}}}
function a5montyTick(dt){const want=a5montyOn()&&P.alive;
 if(want&&(!MONTY||MONTY.rm||!peds.includes(MONTY))){const q=nearestLand(P.x+24,P.y+20,200);MONTY=mkPed(q.x,q.y,{npc:true,keep:true,shopkeep:1,kname:'MONTY',st:'walk',...LOOKS.Monty,xu:montyUpd,cd:1});MONTY.as=0}
 else if(!want&&MONTY){MONTY.rm=true;MONTY=null}
 if(MONTY&&P.room&&!MONTY.inCar){MONTY.x=P.x+26;MONTY.y=P.y+18}}
/* Y swaps who you are: Dez and Monty trade places and clothes */
const A5ME={n:'Dez'};
/* Dez's own look, for swaps: the player object never stored a skin colour, so a swap used to hand Monty an empty one and crash the drawing */
const A7DEZ={shirt:'#5b6838',hair:'#24170f',hs:'buzz',skin:'#e0ac69'};
function a7fixLook(){for(const k in A7DEZ)if(P[k]==null)P[k]=A7DEZ[k];if(typeof MONTY!=='undefined'&&MONTY&&LOOKS&&LOOKS.Monty)for(const k in A7DEZ)if(MONTY[k]==null)MONTY[k]=A5ME.n==='Dez'?LOOKS.Monty[k]:A7DEZ[k]}
addEventListener('keydown',e=>{if(e.code!=='KeyY'||e.repeat||state!=='play'||!MONTY||MONTY.rm||P.car||P.room||!P.alive||TALK.on||CUT.on)return;
 const m=MONTY,px=P.x,py=P.y,pa=P.a;P.x=m.x;P.y=m.y;P.a=m.a;m.x=px;m.y=py;m.a=pa;
 a7fixLook();for(const k of['shirt','hair','hs','skin']){const v=P[k];P[k]=m[k];m[k]=v}A5ME.n=A5ME.n==='Dez'?'Monty':'Dez';m.kname=A5ME.n==='Dez'?'MONTY':'DEZ';
 cam.x=P.x;cam.y=P.y;sfx('blip');toast('You are '+A5ME.n+' now. Press Y to swap back','#ffc93c')});

/* ---------- the Wrenhold ferry, any time after the crossing ---------- */
function a5ferryPts(){return[ygDockPt(),flarePt()]}
function a5ferryTick(dt){if(M.act||M.idx<31||CUT.on||!P.alive||P.room){M.a5fT=0;return}const[a,b]=a5ferryPts(),tp=P.car||P;
 let at=null;if(hyp(tp.x-a.x,tp.y-a.y)<40)at=0;else if(hyp(tp.x-b.x,tp.y-b.y)<40)at=1;
 if(at===null||(P.car&&Math.abs(P.car.spd)>40)){M.a5fT=0;return}M.a5fT=(M.a5fT||0)+dt;
 if(M.a5fT>1.5){M.a5fT=0;const from=at?b:a,to=at?a:b,dest=at?nearestLand(a.x,a.y-40,200):harbourPt();if(P.car){P.car.driver=null;P.car=null}
  startCut({kind:'ferry',dur:6,from:nearestWater(from.x,from.y+80,900),to:nearestWater(to.x,to.y+80,900),dest,title:at?'YARROWGATE':'WRENHOLD',sub:at?'The ferry back to the mainland':'The Wrenhold ferry'})}}
/* off the island with an island job next: point at the ferry */
{const _t=objText;objText=function(){if(!M.act&&!JOB&&M.idx>31&&M.idx<36&&!onWren(P.x,P.y))return'Take the Wrenhold ferry from the Yarrowgate docks (stand on the marker)';if(!M.act&&!JOB&&M.idx>=31&&M.idx<MIS.length&&M.a5fT>0)return'Boarding the ferry...';if(!M.act&&!JOB&&M.idx>=36&&M.idx<MIS.length&&onWren(P.x,P.y))return'Take the ferry back to the mainland (stand on the marker at Wrenport)';return _t()}}
{const _g=objTarget;objTarget=function(){if(!M.act&&!JOB&&M.idx>31&&M.idx<36&&!onWren(P.x,P.y)){const a=ygDockPt();return{x:a.x,y:a.y,giver:1}}if(!M.act&&!JOB&&M.idx>=36&&M.idx<MIS.length&&onWren(P.x,P.y)){const b=flarePt();return{x:b.x,y:b.y,giver:1}}return _g()}}

/* ---------- drawn on the ground ---------- */
function a5drawFloor(F){const x0=F.x-F.w/2,y0=F.y-F.h/2;
 if(F.kind==='deck'){ctx.fillStyle='#0d2a3f';ctx.fillRect(x0-90,y0-70,F.w+180,F.h+140);ctx.strokeStyle='rgba(170,210,255,.18)';ctx.lineWidth=2;for(let k=0;k<26;k++){const x=x0-80+h2(k,1,7)*(F.w+160),y=y0-60+h2(k,2,7)*(F.h+120)+Math.sin(GT*1.5+k)*4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+24,y);ctx.stroke()}
  ctx.fillStyle='#3a3f46';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+F.w-40,y0);ctx.lineTo(x0+F.w+30,F.y);ctx.lineTo(x0+F.w-40,y0+F.h);ctx.lineTo(x0,y0+F.h);ctx.closePath();ctx.fill();
  ctx.fillStyle='#8a6e4e';ctx.fillRect(x0+8,y0+8,F.w-56,F.h-16);ctx.strokeStyle='rgba(0,0,0,.22)';ctx.lineWidth=1;for(let y=y0+8;y<y0+F.h-8;y+=12){ctx.beginPath();ctx.moveTo(x0+8,y);ctx.lineTo(x0+F.w-48,y);ctx.stroke()}
  ctx.fillStyle='#e8e2d6';ctx.fillRect(x0+F.w-78,F.y-46,56,92);ctx.fillStyle='#2b4a6a';ctx.fillRect(x0+F.w-72,F.y-40,44,16);ctx.fillStyle='#d7263d';ctx.fillRect(x0+F.w-78,F.y+40,56,6);
  const S=M.a5spots;if(S)for(let i=0;i<S.length;i++){const s=S[i];if(i===0||i===3){ctx.fillStyle=i===3?'#7a2b2b':'#6b4f2a';for(const[dx,dy]of[[-12,-10],[12,-10],[-12,12],[12,12]]){ctx.fillRect(s.x+dx-11,s.y+dy-10,22,20);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.strokeRect(s.x+dx-11,s.y+dy-10,22,20)}}
   else if(i===1||i===4){ctx.fillStyle=i===1?'#e76f51':'#f4a261';ctx.beginPath();ctx.ellipse(s.x,s.y,30,14,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(s.x-22,s.y-2,44,4)}
   else{ctx.fillStyle='#4a4030';ctx.fillRect(s.x-18,s.y-16,36,32);ctx.strokeStyle='#c9b48a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(s.x,s.y,9,0,TAU);ctx.stroke()}
   ctx.strokeStyle='rgba(159,208,255,'+(.25+.2*Math.sin(GT*4+i))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(s.x,s.y,22,0,TAU);ctx.stroke()}
  label('BLACKWATER SUPPLY',F.x-20,y0-16,12,'#9fd0ff')}
 else if(F.kind==='cliff'){ctx.fillStyle='#1b2b36';ctx.fillRect(x0-60,y0+F.h-10,F.w+120,60);ctx.fillStyle='#3a3a40';ctx.fillRect(x0,y0,F.w,F.h);
  ctx.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<30;k++)ctx.fillRect(x0+h2(k,1,3)*F.w,y0+h2(k,2,3)*F.h,R2(k,18),6);
  const Rt=M.a5route;if(Rt){ctx.strokeStyle='#8c8478';ctx.lineWidth=40;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(Rt[0].x,Rt[0].y);for(const q of Rt)ctx.lineTo(q.x,q.y);ctx.stroke();ctx.lineCap='butt';
   for(const i of OVERHANGS){const q=Rt[i];ctx.fillStyle='#1a1a1e';ctx.beginPath();ctx.ellipse(q.x,q.y-6,26,16,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(124,252,154,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(q.x,q.y,22,0,TAU);ctx.stroke()}}
  ctx.fillStyle='#55555c';ctx.fillRect(x0-20,y0-50,F.w+40,26);label('BLACKWATER WALL',F.x,y0-60,12,'#ff8a7a');
  ctx.fillStyle='rgba(60,120,170,'+(.35+.1*Math.sin(GT))+')';ctx.fillRect(x0-60,y0+F.h+6,F.w+120,30)}
 else if(F.kind==='pump'){ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(x0-12,y0-12,F.w+24,F.h+24);ctx.fillStyle='#2e3236';ctx.fillRect(x0,y0,F.w,F.h);
  ctx.fillStyle='#4a5258';ctx.fillRect(F.x-70,F.y-50,140,70);ctx.fillStyle='#7a8a90';for(let k=0;k<4;k++)ctx.fillRect(F.x-60+k*32,F.y-42,22,54);
  const S=M.a5sw;if(S)for(let i=0;i<S.length;i++){const s=S[i],on=M.a5swOn&&M.a5swOn[i];ctx.fillStyle='#1a1a1a';ctx.fillRect(s.x-10,s.y-12,20,24);ctx.fillStyle=on?'#7cfc9a':'#ff5a5a';ctx.fillRect(s.x-4,s.y-6,8,8);
   if(!on){ctx.strokeStyle='rgba(201,160,255,'+(.35+.3*Math.sin(GT*5))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(s.x,s.y,24,0,TAU);ctx.stroke()}}
  ctx.strokeStyle='#5a6268';ctx.lineWidth=5;ctx.strokeRect(x0,y0,F.w,F.h);label('PUMP HOUSE',F.x,y0+F.h+18,12,'#c9a0ff')}
 else if(F.kind==='prison'){ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(x0-16,y0-16,F.w+32,F.h+32);ctx.fillStyle='#34363a';ctx.fillRect(x0,y0,F.w,F.h);
  ctx.fillStyle='#26282c';ctx.fillRect(x0,F.y-40,F.w,80);
  for(const top of[1,0])for(let k=0;k<9;k++){const cx=x0+20+k*(F.w-40)/9,cy=top?y0:y0+F.h-90;ctx.fillStyle='#202226';ctx.fillRect(cx+2,cy+4,(F.w-40)/9-4,86);ctx.strokeStyle='#8a8f96';ctx.lineWidth=1.5;
   for(let b=0;b<5;b++){const bx=cx+6+b*((F.w-40)/9-12)/4;ctx.beginPath();ctx.moveTo(bx,top?cy+86:cy+4);ctx.lineTo(bx,top?cy+70:cy+20);ctx.stroke()}
   if(top&&k===8){ctx.fillStyle='rgba(255,201,60,.18)';ctx.fillRect(cx+2,cy+4,(F.w-40)/9-4,86)}}
  ctx.strokeStyle='#5a5e66';ctx.lineWidth=6;ctx.strokeRect(x0,y0,F.w,F.h);const t=tunnelPt();ctx.fillStyle='#0b0b0d';ctx.beginPath();ctx.arc(t.x,t.y,16,0,TAU);ctx.fill();ctx.strokeStyle='#7cfc9a';ctx.lineWidth=2;ctx.stroke();
  label('BLACKWATER PRISON · CELL BLOCK',F.x,y0-18,12,'#ff8a7a');if(!M.dark&&M.act&&M.act.n==='Blackwater'&&Math.sin(GT*8)>0){ctx.fillStyle='rgba(255,40,40,.12)';ctx.fillRect(x0,y0,F.w,F.h)}}}
const R2=(k,m)=>6+h2(k,3,3)*m;
{const _xg=xGround;xGround=function(){_xg();if(state!=='play')return;const F=M.a5F;if(F&&vis(F.x,F.y,Math.max(F.w,F.h)+120))a5drawFloor(F);
 if(M.a5path){const L=M.a5path;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='rgba(20,30,40,.55)';ctx.lineWidth=170;ctx.beginPath();ctx.moveTo(L[0].x,L[0].y);for(const q of L)ctx.lineTo(q.x,q.y);ctx.stroke();
  ctx.strokeStyle='#8c7d66';ctx.lineWidth=96;ctx.beginPath();ctx.moveTo(L[0].x,L[0].y);for(const q of L)ctx.lineTo(q.x,q.y);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=2;ctx.setLineDash([10,12]);ctx.beginPath();ctx.moveTo(L[0].x,L[0].y);for(const q of L)ctx.lineTo(q.x,q.y);ctx.stroke();ctx.setLineDash([]);ctx.lineCap='butt'}
 if(M.a5beams)for(const b of M.a5beams){const a=beamA(b);ctx.fillStyle='rgba(255,250,215,.2)';ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.arc(b.x,b.y,b.r,a-b.half,a+b.half);ctx.closePath();ctx.fill();ctx.fillStyle='#fff6c8';ctx.beginPath();ctx.arc(b.x,b.y,8,0,TAU);ctx.fill()}
 if(M.a5lamp){const L=M.a5lamp;ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(L.x-30,L.y-46,60,7);ctx.fillStyle=L.hp>L.max*.5?'#7cfc9a':L.hp>L.max*.25?'#ffc93c':'#ff5a5a';ctx.fillRect(L.x-30,L.y-46,60*clamp(L.hp/L.max,0,1),7);
  const a=GT*.9;ctx.fillStyle='rgba(255,250,200,.07)';ctx.beginPath();ctx.moveTo(L.x,L.y);ctx.arc(L.x,L.y,900,a-.12,a+.12);ctx.closePath();ctx.fill();if(L.flash>0){ctx.fillStyle='rgba(255,90,90,.35)';ctx.beginPath();ctx.arc(L.x,L.y,20,0,TAU);ctx.fill()}label('LAMP ROOM',L.x,L.y-56,10,'#fff6c8')}
 if(M.a5crate){const c=M.a5crate,ok=(M.a5ct||0)<=0;ctx.fillStyle='#3d4a2a';ctx.fillRect(c.x-12,c.y-9,24,18);ctx.fillStyle='#c9b48a';ctx.fillRect(c.x-12,c.y-2,24,4);if(ok){ctx.strokeStyle='rgba(124,252,154,'+(.4+.4*Math.sin(GT*5))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(c.x,c.y,22,0,TAU);ctx.stroke()}label(ok?'AMMO':'AMMO '+Math.ceil(M.a5ct)+'s',c.x,c.y-20,9,ok?'#7cfc9a':'#bbb')}
 if(M.a5flare&&GT-M.a5flare.t<12){const f=M.a5flare,t=GT-f.t,y=f.y-Math.min(220,t*90);ctx.fillStyle='rgba(255,60,60,'+(.25*Math.max(0,1-t/12))+')';ctx.beginPath();ctx.arc(f.x,y,140,0,TAU);ctx.fill();ctx.fillStyle='#ff5a5a';ctx.beginPath();ctx.arc(f.x,y,6,0,TAU);ctx.fill();if(Math.random()<.5)part(f.x,y,R(-10,10),R(10,30),1,R(2,3),'#ff8a5a','spark')}
 if(!M.act&&M.idx>=31&&M.idx<=MIS.length){for(const q of a5ferryPts()){if(!vis(q.x,q.y,60))continue;ctx.strokeStyle='rgba(159,208,255,'+(.45+.35*Math.sin(GT*4))+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(q.x,q.y,32,0,TAU);ctx.stroke();label('FERRY',q.x,q.y-42,11,'#9fd0ff');
  if(M.a5fT>0){ctx.strokeStyle='#9fd0ff';ctx.lineWidth=4;ctx.beginPath();ctx.arc(q.x,q.y,32,-PI/2,-PI/2+TAU*clamp(M.a5fT/1.5,0,1));ctx.stroke()}}}}}

/* the fog on the way to the lighthouse */
{const _xs=xScreen;xScreen=function(){_xs();const fk=a7smooth(a7ease('a5fog',M.a5fog?1:0,1.5));if(state!=='play'||P.room||fk<=0)return;const sx=(P.x*WMX.a+WMX.e)/DPR,sy=(P.y*WMX.a+WMX.f)/DPR,z=WMX.a/DPR,r=230*z+(1-fk)*Math.max(W,H);ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
 const g=ctx.createRadialGradient(sx,sy,r*.3,sx,sy,r*1.6);g.addColorStop(0,'rgba(200,208,214,0)');g.addColorStop(1,'rgba(196,204,210,'+(.94*fk).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 const L=lampPt(),lx=(L.x*WMX.a+WMX.e)/DPR,ly=(L.y*WMX.a+WMX.f)/DPR,on=(Math.sin(GT*1.6)+1)/2;ctx.fillStyle='rgba(255,248,200,'+((.12+.25*on)*fk).toFixed(3)+')';ctx.beginPath();ctx.arc(lx,ly,60*z+40,0,TAU);ctx.fill();ctx.restore()}}
