/* ================= ACT 6 SYSTEMS: Vale, Kessler and Croc, the volcano road, the ore-train ride, the seaplane flight, the floors and overlays, and the Act 6 ending ================= */
Object.assign(CAST,{
 Vale:{ink:1,tag:'#9fd0ff',skin:'#d9a27a',eye:'#3a5a3a',brow:'#4a2a1e',hair:'#5a2e22',grey:'#9a8f88',hs:'bob',top:'coat',col:'#7a6a3a',shirtc:'#e07a2a',fem:1,earring:'#ffd23f',jaw:.95,lip:'#a8504a',ph:2.2},
 Kessler:{ink:1,tag:'#f2c12e',skin:'#d9a07a',eye:'#3a2a1a',brow:'#4a3a2a',hair:'#5a4a3a',hs:'buzz',top:'army',col:'#c46a1a',beard:'short',age:1,jaw:1.12,lip:'#8a4a3a',ph:3.6},
 Croc:{ink:1,tag:'#7cfc9a',skin:'#b07a50',eye:'#2a1a10',brow:'#1a1410',hair:'#1a1410',hs:'pony',top:'singlet',col:'#3a5a40',fem:1,earring:1,jaw:.95,lip:'#8a4a3a',ph:1.4}});
Object.assign(CALL_MIN,{Vale:36,Kessler:38,Croc:41});
Object.assign(GENERIC_PASS,{Vale:["That's the data safe. Thank you.","The mountain doesn't wait. Neither do we."],Kessler:["Not bad for a city boy.","My lads will hear about this."],Croc:["Ha! Mad as a cut snake.","Now that's how you drive a boat."]});
Object.assign(GENERIC_FAIL,{Vale:"The mountain gives no second chances. I hope you do.",Kessler:"Dig it out and go again, son.",Croc:"The crocs say thanks. Try again."});
Object.assign(MCHAT,{
 'Buried Reports':{start:[['Vale',"Mind the rocks. Some of them are the size of my car.",'worried']]},
 'The Books':{start:[['Tony',"(on the phone) Five checkpoints, Halloran. Go round all five.",'']]},
 'Iron Crown':{start:[['Kessler',"(on the phone) Night shift guards. Keep out of their torches.",'']]},
 'Ore Train':{start:[['Jarrah',"(on the radio) She's coming. Twenty wagons. Don't look down.",'smirk']]},
 'The Pit':{start:[['Monty',"This thing brakes like a cargo ship. Wish me luck.",'worried']]},
 'Croc Country':{start:[['Croc',"Three, two, one. Go!",'smirk']]},
 'Monsoon':{start:[['Fred',"Stay close, Monty. Close!",'worried']]},
 'Show the Books':{start:[['Hollis',"Easy now. Everyone's armed.",'worried']]}});

/* the Act 6 ending, and what Act 5's ending now points at */
{const _E=ENDTX;ENDTX=function(SGK){const g=SGK||(n=>n.toUpperCase());
 if(END.act===6)return{place:'MOUNT CALDOR',sub:'Opal Hollow · the night every needle went off the scale',
  L:[[1.2,6.2,'Prof. Vale saved eleven months of readings from the Iron Crown.'],[6.2,11.4,'The ledgers went round five checkpoints and reached Tony.'],[11.4,16.6,"The ore train stopped short of Goldstone, and Kessler saw the guns."],[16.6,21.8,"Croc lost a race on her own water, and Silas lost his seaplane."],[21.8,27.2,'Every boss on the Fire Coast sat at one table and read the books.'],[27.2,34.6,'Act 6 is done. Mount Caldor is about to blow.']],
  arms:[[g('Mount Caldor'),'#ff5a36',-.6],[g('Marrin Bay'),'#f2c12e',.4],[g('Kestrel'),'#7cfc9a',-1.4],[g('Opal Hollow'),'#c9a0ff',1.7],['SILAS ???','#d7263d',-.9]],
  who:'Gangheat: Ashlands · Act 6 done',h1:'Act 6',h1s:'Iron and Mangroves',blurb:"You got Vale's data off the mountain, took the ledgers round Pratt's checkpoints, cracked the Iron Crown safe, stopped the ore train, won Kessler and Croc over and stole Silas's seaplane. The crews are yours.",
  roam:['FREE ROAM','The crews are with you. Mount Caldor is rumbling']};
 const T=_E(SGK);if(END.act===5)T.roam=['ACT 6: IRON AND MANGROVES','Meet Prof. Vale at Caldor Springs'];return T}}

/* Act 6 clean-up */
{const _cl=cleanup;cleanup=function(){for(const k of['a6F','a6road','a6rocks','a6ash','a6term','a6cps','a6safe','a6dial','a6ride','a6stop','a6pit','a6segs','a6kess','a6buoys','a6bi','a6night','a6crocs','a6racers','a6plane','a6sea','a6foes','a6table','a6tension','a6flash','a6flashT','a6lava','a6trash'])M[k]=null;
 a6asDez();return _cl.apply(this,arguments)}}

/* ---------- each frame ---------- */
{const _u=xUpd;xUpd=function(dt){_u(dt);if(state!=='play')return;a6rideTick(dt);a6parkTick(dt);
 if(M.a6flash>0)M.a6flash-=dt}}
/* riding the ore train: you walk along it while it carries you */
function a6rideTick(dt){const T=M.mtrain;
 if(M.xp)for(const p of M.xp)if(p.train&&!p.rm&&T){if(p.rd0===undefined)p.rd0=p.rd-T.d;p.rd=T.d+p.rd0;a6carry(p)}
 if(T&&M.a6stop)T.v=Math.max(0,T.v-120*dt);
 const r=M.a6ride;if(!r||!T)return;if(P.car){M.a6ride=null;return}
 if(r.lx!==undefined){const q=a6trainPt(r.d,r.v),tx=Math.cos(q.a),ty=Math.sin(q.a),mx=P.x-r.lx,my=P.y-r.ly;r.d+=mx*tx+my*ty;r.v=clamp(r.v+mx*q.px+my*q.py,-13,13)}
 if(r.td!==undefined)r.d+=T.d-r.td;r.td=T.d;
 const head=T.d+30;if(r.d<head)r.d=head;
 const q=a6trainPt(r.d,r.v);P.x=q.x;P.y=q.y;r.lx=P.x;r.ly=P.y}
/* rewards you can use: an airboat at the Mangrove Docks, a seaplane at the old airfield */
function a6parkTick(dt){if(M.act||M.idx<42)return;A6.pkT=(A6.pkT||0)-dt;if(A6.pkT>0)return;A6.pkT=2;
 const d=docksPt();if(hyp(P.x-d.x,P.y-d.y)<1400&&!(A6.boat&&cars.includes(A6.boat)&&!A6.boat.dead)){const q=nearestWater(d.x,d.y-60,600);A6.boat=mkCar('jetboat',q.x,q.y,-PI/2,null,'#3a5a40');A6.boat.keep=true}
 if(M.idx>=43){const p=planePt();if(hyp(P.x-p.x,P.y-p.y)<1400&&!(A6.sea&&cars.includes(A6.sea)&&!A6.sea.dead)){A6.sea=mkCar('heli',p.x,p.y,0,null,'#f4f4f4');A6.sea.keep=true}}}

/* ---------- drawn on the ground ---------- */
function a6drawFloor(F){const x0=F.x-F.w/2,y0=F.y-F.h/2;
 if(F.kind==='obs'){ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(x0-10,y0-10,F.w+20,F.h+20);ctx.fillStyle='#d8d4cc';ctx.fillRect(x0,y0,F.w,F.h);ctx.fillStyle='#bcb7ad';ctx.fillRect(x0+10,y0+10,F.w-20,F.h-20);
  ctx.fillStyle='#e8e4dc';ctx.beginPath();ctx.arc(x0+70,y0+70,48,0,TAU);ctx.fill();ctx.strokeStyle='#8a8580';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#4a4a52';ctx.fillRect(x0+66,y0+22,8,46);
  for(let k=0;k<3;k++){const x=x0+150+k*44,y=y0+40;ctx.fillStyle='#2a2a30';ctx.fillRect(x,y,34,24);ctx.strokeStyle='#ff5a36';ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<30;i++){const yy=y+12+Math.sin(GT*6+i*.7+k)*(4+k*2)*Math.sin(i*.4);i?ctx.lineTo(x+2+i,yy):ctx.moveTo(x+2,yy)}ctx.stroke()}
  label('CALDOR OBSERVATORY',F.x,y0-16,12,'#9fd0ff')}
 else if(F.kind==='office'){ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(x0-12,y0-12,F.w+24,F.h+24);ctx.fillStyle='#3a3430';ctx.fillRect(x0,y0,F.w,F.h);
  ctx.fillStyle='#2a2420';for(let k=0;k<6;k++){const x=x0+30+(k%3)*140,y=y0+60+Math.floor(k/3)*130;ctx.fillRect(x,y,90,40)}
  ctx.strokeStyle='#5a4a3a';ctx.lineWidth=5;ctx.strokeRect(x0,y0,F.w,F.h);label('IRON CROWN MINING CO.',F.x,y0-18,12,'#f2c12e');
  const S=M.a6safe;if(S){ctx.fillStyle='#55585e';ctx.fillRect(S.x-16,S.y-16,32,32);ctx.fillStyle='#2a2c30';ctx.beginPath();ctx.arc(S.x,S.y,9,0,TAU);ctx.fill();ctx.strokeStyle='rgba(242,193,46,'+(.4+.3*Math.sin(GT*5))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(S.x,S.y,26,0,TAU);ctx.stroke();label('SAFE',S.x,S.y-30,10,'#f2c12e')}}
 else if(F.kind==='air'){ctx.fillStyle='#4a4e50';ctx.fillRect(x0,y0,F.w,F.h);ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=4;ctx.setLineDash([30,24]);ctx.beginPath();ctx.moveTo(x0+20,F.y);ctx.lineTo(x0+F.w-20,F.y);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#5a4a3a';ctx.fillRect(x0+20,y0-80,140,70);ctx.fillStyle='#3a2a1a';ctx.fillRect(x0+60,y0-14,60,6);label('KESTREL OLD AIRFIELD',F.x,y0-96,12,'#9fd0ff');
  const p=M.a6plane;if(p&&!M.a6sea)a6drawPlane(p.x,p.y,0,'#f4f4f4')}
 else if(F.kind==='vault'){ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(x0-16,y0-16,F.w+32,F.h+32);ctx.fillStyle='#3a3026';ctx.fillRect(x0,y0,F.w,F.h);
  ctx.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<40;k++)ctx.fillRect(x0+h2(k,1,6)*F.w,y0+h2(k,2,6)*F.h,8+h2(k,3,6)*20,5);
  for(const[dx,dy]of[[-.42,-.4],[.42,-.4],[-.42,.38],[.42,.38]]){const x=F.x+dx*F.w,y=F.y+dy*F.h;ctx.fillStyle='rgba(255,200,120,.12)';ctx.beginPath();ctx.arc(x,y,70,0,TAU);ctx.fill();ctx.fillStyle='#ffc070';ctx.beginPath();ctx.arc(x,y,4,0,TAU);ctx.fill()}
  const t=M.a6table;if(t){ctx.fillStyle='#5a3a22';ctx.beginPath();ctx.ellipse(t.x,t.y,64,34,0,0,TAU);ctx.fill();ctx.strokeStyle='#2a1a10';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#e8e2d6';ctx.fillRect(t.x-12,t.y-8,24,16)}
  ctx.strokeStyle='#5a4a3a';ctx.lineWidth=6;ctx.strokeRect(x0,y0,F.w,F.h);label('OPAL HOLLOW · THE OLD SHAFT',F.x,y0-18,12,'#c9a0ff')}}
function a6drawPlane(x,y,a,col){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(-28,-6+8,56,12);ctx.fillStyle=col;ctx.fillRect(-30,-6,60,12);ctx.fillRect(-8,-40,16,80);ctx.fillRect(-30,-16,8,32);
 ctx.fillStyle='#2b6cb0';ctx.fillRect(14,-4,10,8);ctx.fillStyle='#d8d8d8';ctx.fillRect(-20,-30,34,6);ctx.fillRect(-20,24,34,6);ctx.restore()}
function a6pathLine(L,w,col){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(L[0].x,L[0].y);for(const q of L)ctx.lineTo(q.x,q.y);ctx.stroke()}
{const _xg=xGround;xGround=function(){_xg();if(state!=='play')return;
 if(M.a6road||M.idx>36){const L=M.a6road||A6.vroad||(M.idx>36?volcRoad():null);if(L&&vis(L[L.length-1].x,L[L.length-1].y,1600)){ctx.lineCap='round';ctx.lineJoin='round';a6pathLine(L,60,'rgba(20,16,14,.5)');a6pathLine(L,44,'#5a524c');ctx.setLineDash([12,16]);a6pathLine(L,2,'rgba(255,255,255,.35)');ctx.setLineDash([]);ctx.lineCap='butt'}}
 const F=M.a6F;if(F&&vis(F.x,F.y,Math.max(F.w,F.h)+160))a6drawFloor(F);
 /* a finished lab stays where it is until you've left it behind and it's off screen */
 for(let i=A6LING.length-1;i>=0;i--){const g=A6LING[i],G=g.F,on=vis(G.x,G.y,Math.max(G.w,G.h)+160);if(on){g.seen=1;a6drawFloor(G);const T=g.T;if(T){ctx.fillStyle='#2a2a30';ctx.fillRect(T.x-14,T.y-10,28,20);ctx.fillStyle='#7cfc9a';ctx.fillRect(T.x-10,T.y-6,20,4)}}
  else if(g.seen&&!vis(G.x,G.y,Math.max(G.w,G.h)+700)){if(g.v)g.v.rm=true;A6LING.splice(i,1)}}
 if(M.a6lava)for(const l of M.a6lava){if(!vis(l.x,l.y,l.r+20))continue;const f=Math.min(1,l.t/1.2),p=.75+.25*Math.sin(GT*5+l.x);ctx.globalAlpha=f;
  ctx.fillStyle='rgba(60,20,10,.7)';ctx.beginPath();ctx.arc(l.x,l.y,l.r*1.1,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,'+Math.round(90+50*p)+',30,.85)';ctx.beginPath();ctx.arc(l.x,l.y,l.r*.85,0,TAU);ctx.fill();
  ctx.fillStyle='rgba(255,230,120,'+(.5*p)+')';ctx.beginPath();ctx.arc(l.x+4,l.y-3,l.r*.4,0,TAU);ctx.fill();ctx.globalAlpha=1}
 if(M.a6trash)for(const q of M.a6trash){if(!vis(q.x,q.y,40))continue;ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.a);if(q.hit)ctx.globalAlpha=.75;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(-12,-9,26,20);
  if(q.k==='bin'){ctx.fillStyle='#3a6a3a';ctx.fillRect(-9,-9,18,18);ctx.fillStyle='#2a4a2a';ctx.fillRect(-9,-9,18,4)}
  else if(q.k==='tyres'){for(const o of[-6,6]){ctx.fillStyle='#1a1a1a';ctx.beginPath();ctx.arc(o,0,7,0,TAU);ctx.fill();ctx.fillStyle='#444';ctx.beginPath();ctx.arc(o,0,3,0,TAU);ctx.fill()}}
  else if(q.k==='boxes'){ctx.fillStyle='#b08a52';ctx.fillRect(-11,-8,12,12);ctx.fillRect(1,-4,10,10);ctx.strokeStyle='#7a5a32';ctx.lineWidth=1;ctx.strokeRect(-11,-8,12,12);ctx.strokeRect(1,-4,10,10)}
  else if(q.k==='couch'){ctx.fillStyle='#7a3a3a';ctx.fillRect(-14,-7,28,14);ctx.fillStyle='#5a2a2a';ctx.fillRect(-14,-7,28,4);ctx.fillRect(-14,-7,4,14);ctx.fillRect(10,-7,4,14)}
  else{ctx.fillStyle='#8a4a2a';ctx.beginPath();ctx.arc(0,0,9,0,TAU);ctx.fill();ctx.strokeStyle='#5a2a1a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,6,0,TAU);ctx.stroke()}
  ctx.restore();ctx.globalAlpha=1}
 if(M.a6rocks)for(const r of M.a6rocks){if(r.t>0){const f=1-r.t/r.T;ctx.fillStyle='rgba(0,0,0,'+(.15+.35*f)+')';ctx.beginPath();ctx.arc(r.x,r.y,r.r*(.4+.6*f),0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,90,54,'+(.5+.4*Math.sin(GT*12))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(r.x,r.y,r.r,0,TAU);ctx.stroke();
   const h=r.t*260;ctx.fillStyle='#4a3a30';ctx.beginPath();ctx.arc(r.x+h*.3,r.y-h,r.r*.55,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,120,40,.6)';ctx.beginPath();ctx.arc(r.x+h*.3,r.y-h,r.r*.3,0,TAU);ctx.fill()}
  else{ctx.fillStyle='#3a302a';ctx.beginPath();ctx.arc(r.x,r.y,r.r*.5,0,TAU);ctx.fill()}}
 if(M.a6term){const T=M.a6term;ctx.fillStyle='#2a2a30';ctx.fillRect(T.x-14,T.y-10,28,20);ctx.fillStyle='#7cfc9a';ctx.fillRect(T.x-10,T.y-6,20*(.3+.7*Math.abs(Math.sin(GT*3))),4);
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(T.x-26,T.y-26,52,6);ctx.fillStyle=T.hp>T.max*.5?'#7cfc9a':T.hp>T.max*.25?'#ffc93c':'#ff5a5a';ctx.fillRect(T.x-26,T.y-26,52*clamp(T.hp/T.max,0,1),6);label('DRIVES',T.x,T.y-32,9,'#9fd0ff')}
 if(M.a6cps)for(const cp of M.a6cps){if(!vis(cp.x,cp.y,700))continue;ctx.lineCap='round';ctx.setLineDash([6,10]);a6pathLine(cp.by,26,'rgba(140,110,70,.45)');ctx.setLineDash([]);ctx.lineCap='butt';
  ctx.strokeStyle='rgba(255,60,60,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cp.x,cp.y,240,0,TAU);ctx.stroke();ctx.fillStyle='rgba(255,60,60,.12)';ctx.beginPath();ctx.arc(cp.x,cp.y,130,0,TAU);ctx.fill();
  const px=-Math.sin(cp.a),py=Math.cos(cp.a);for(let k=-2;k<=2;k++){const x=cp.x+Math.cos(cp.a)*40+px*k*14,y=cp.y+Math.sin(cp.a)*40+py*k*14;ctx.fillStyle=k%2?'#fff':'#d7263d';ctx.fillRect(x-6,y-3,12,6)}label('CHECKPOINT',cp.x,cp.y-60,10,'#ff8a7a')}
 if(M.a6pit){const C=M.a6pit;if(vis(C.x,C.y,C.ro+80)){ctx.fillStyle='#7a5a3a';ctx.beginPath();ctx.arc(C.x,C.y,C.ro,0,TAU);ctx.fill();ctx.fillStyle='#a07a4a';ctx.beginPath();ctx.arc(C.x,C.y,C.rr+60,0,TAU);ctx.fill();
   for(let k=5;k>=0;k--){ctx.fillStyle=['#2a1a10','#3a2414','#4a3020','#5a3a26','#6a4a30','#7a5a3a'][k];ctx.beginPath();ctx.arc(C.x,C.y,C.r*(k+1)/6,0,TAU);ctx.fill()}
   const S=M.a6segs;if(S)for(const g of S){if(!g.st)continue;ctx.fillStyle=g.st===2?'#1a100a':'rgba(255,90,54,'+(.35+.3*Math.sin(GT*14))+')';ctx.beginPath();ctx.arc(C.x,C.y,C.rr-50,g.a0,g.a0+TAU/12);ctx.arc(C.x,C.y,C.r,g.a0+TAU/12,g.a0,true);ctx.closePath();ctx.fill()}
   label('GOLDSTONE OPEN PIT',C.x,C.y-C.ro-14,12,'#f2c12e')}}
 if(M.a6buoys){const L=M.a6buoys;for(let i=1;i<L.length;i++){const b=L[i];if(!vis(b.x,b.y,40))continue;const nx=i===M.a6bi;ctx.fillStyle=i<M.a6bi?'#7a4a20':'#ff9f1c';ctx.beginPath();ctx.arc(b.x,b.y,nx?10:7,0,TAU);ctx.fill();if(nx){ctx.strokeStyle='rgba(255,159,28,'+(.5+.4*Math.sin(GT*6))+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(b.x,b.y,130,0,TAU);ctx.stroke()}}}
 if(M.a6crocs)for(const k of M.a6crocs){if(!vis(k.x,k.y,40))continue;const up=clamp(k.t/.6,0,1)*clamp((k.life-k.t)/.6,0,1);ctx.save();ctx.translate(k.x,k.y);ctx.rotate(k.a);ctx.globalAlpha=.3+.7*up;ctx.fillStyle='#2f3a20';ctx.beginPath();ctx.ellipse(0,0,28,7,0,0,TAU);ctx.fill();ctx.fillStyle='#ffe08a';ctx.fillRect(18,-4,3,3);ctx.fillRect(18,2,3,3);ctx.restore();
  if(k.t<.6){ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(k.x,k.y,20+k.t*40,0,TAU);ctx.stroke()}}
 if(!M.act&&M.idx>=43&&A6.sea&&!A6.sea.dead&&P.car!==A6.sea&&vis(A6.sea.x,A6.sea.y,60))label('SEAPLANE',A6.sea.x,A6.sea.y-34,10,'#9fd0ff');
 if(!M.act&&M.idx>=42&&A6.boat&&!A6.boat.dead&&P.car!==A6.boat&&vis(A6.boat.x,A6.boat.y,60))label('AIRBOAT',A6.boat.x,A6.boat.y-26,10,'#7cfc9a')}}

/* ---------- on the screen: ash, the night race, the safe dial, the tension meter ---------- */
{const _xs=xScreen;xScreen=function(){_xs();if(state!=='play'||P.room)return;const toS=(x,y)=>[(x*WMX.a+WMX.e)/DPR,(y*WMX.a+WMX.f)/DPR],z=WMX.a/DPR;
 ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
 const ashK=a7smooth(a7ease('a6ash',M.a6ash?1:0,1.2)),nightK=a7smooth(a7ease('a6night',M.a6night?1:0,1.2));
 if(ashK>0){ctx.fillStyle='rgba(90,80,74,'+(.28*ashK).toFixed(3)+')';ctx.fillRect(0,0,W,H);ctx.fillStyle='rgba(200,196,190,'+(.55*ashK).toFixed(3)+')';for(let k=0;k<70;k++){const x=(h2(k,1,9)*W+GT*(20+k%7*6))%W,y=(h2(k,2,9)*H+GT*(40+k%5*12))%H;ctx.fillRect(x,y,2,2)}}
 if(nightK>0){const[sx,sy]=toS(P.x,P.y),r=260*z+(1-nightK)*Math.max(W,H);const g=ctx.createRadialGradient(sx,sy,r*.25,sx,sy,r*1.4);g.addColorStop(0,'rgba(4,8,16,0)');g.addColorStop(1,'rgba(4,8,16,'+(.9*nightK).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const L=M.a6buoys;if(L)for(let i=Math.max(1,M.a6bi||1);i<Math.min(L.length,(M.a6bi||1)+3);i++){const[bx,by]=toS(L[i].x,L[i].y),f=i===M.a6bi?1:.5;const gg=ctx.createRadialGradient(bx,by,0,bx,by,40*z+16);gg.addColorStop(0,'rgba(255,159,28,'+(.7*f)+')');gg.addColorStop(1,'rgba(255,159,28,0)');ctx.fillStyle=gg;ctx.beginPath();ctx.arc(bx,by,40*z+16,0,TAU);ctx.fill()}
  if(M.a6racers)for(const c of M.a6racers){if(c.dead)continue;const[cx,cy]=toS(c.x,c.y);ctx.fillStyle='rgba(255,240,200,.5)';ctx.beginPath();ctx.arc(cx,cy,4,0,TAU);ctx.fill()}}
 if(M.a6flash>0){ctx.fillStyle='rgba(230,240,255,'+(M.a6flash*1.6)+')';ctx.fillRect(0,0,W,H)}
 const D=M.a6dial;if(D){const cx=W/2,cy=H*.62,R0=70;ctx.fillStyle='rgba(10,10,14,.82)';ctx.beginPath();ctx.arc(cx,cy,R0+18,0,TAU);ctx.fill();ctx.strokeStyle='#55585e';ctx.lineWidth=12;ctx.beginPath();ctx.arc(cx,cy,R0,0,TAU);ctx.stroke();
  const w=.32-D.dial*.05;ctx.strokeStyle='#7cfc9a';ctx.beginPath();ctx.arc(cx,cy,R0,D.win-w-PI/2,D.win+w-PI/2);ctx.stroke();ctx.strokeStyle='#f2c12e';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(D.ndl-PI/2)*(R0+8),cy+Math.sin(D.ndl-PI/2)*(R0+8));ctx.stroke();
  ctx.textAlign='center';ctx.font='600 13px Barlow, sans-serif';otext('DIAL '+(D.dial+1)+' OF 3 · SPACE',cx,cy+R0+34,'#fff',3);for(let k=0;k<3;k++){ctx.fillStyle=k<D.miss?'#ff5a5a':'#3a3a40';ctx.beginPath();ctx.arc(cx-20+k*20,cy,6,0,TAU);ctx.fill()}}
 if(M.a6tension!=null){const w=220,x=W/2-w/2,y=74,t=clamp(M.a6tension/100,0,1);ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(x-4,y-4,w+8,18);ctx.fillStyle=t>.7?'#ff5a5a':t>.4?'#ffc93c':'#7cfc9a';ctx.fillRect(x,y,w*t,10);ctx.textAlign='center';ctx.font='600 12px Barlow, sans-serif';otext('TENSION AT THE TABLE',W/2,y+26,'#fff',3)}
 ctx.restore()}}
/* Mount Caldor is warm: no frostbite on the volcano's slopes */
{const _ca=coldAt;coldAt=function(x,y){if(typeof VOLC!=='undefined'&&hyp(x-VOLC.x,y-VOLC.y)<2800)return 0;return _ca(x,y)}}
/* the closing shot at the bosses' table (Show the Books): camera frames the table, names fade in, letterbox bars */
{const _gc=ggCam;ggCam=function(dt,base){const m=M.a6meet;if(!m||P.car)return _gc(dt,base);return[m.x,m.y+10,Math.min(base*2.3,W/(m.w+140),H/(m.h+200))]}}
{const _cl=cleanup;cleanup=function(){const m=M.a6meet;if(m)for(const p of m.peds)p.rm=true;M.a6meet=null;return _cl.apply(this,arguments)}}
{const _xg=xGround;xGround=function(){_xg();const m=M.a6meet;if(!m||state!=='play')return;const a=clamp((GT-m.t)/1.2,0,1);if(a<=0)return;
 for(const p of m.peds){if(p.rm)continue;label(p.kname||p.name||'',p.x,p.y-30,10,'rgba(255,224,138,'+a.toFixed(2)+')')}label('DEZ',P.x,P.y-30,10,'rgba(255,201,60,'+a.toFixed(2)+')')}}
{const _xs=xScreen;xScreen=function(){_xs();const k=a7smooth(a7ease('a6meet',M.a6meet?1:0,1));if(k<=0||state!=='play')return;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='#000';const bh=H*.09*k;ctx.fillRect(0,0,W,bh);ctx.fillRect(0,H-bh,W,bh);ctx.restore()}}
/* riding the ore train: don't open station or shop menus as the wagons roll past them */
{const _z=zonesUpd;zonesUpd=function(dt){if(M.a6ride&&M.act)return;return _z(dt)}}

/* ---------- shops: you can always get out ----------
   The door at the bottom works even if something else in the frame went wrong, E leaves from anywhere in the room,
   you can't bounce straight back in through the door you just used, and if you ever end up standing in a shop room
   without being "in" the shop, you're put back outside the last shop door you used. */
const A7SHOP={last:null,out:null,exitT:-9};
function a7inRoomRect(x,y){for(const k in SHOP_ROOMS){const r=SHOP_ROOMS[k];if(x>r.x-30&&x<r.x+r.w+30&&y>r.y-30&&y<r.y+r.h+60)return r}return null}
function a7putOutside(z){if(!z)return false;const d=z.door||{x:z.x+z.w/2,y:z.y+z.h/2};P.room={k:z.shop,from:z,ret:{x:d.x,y:d.y},a:P.a};exitShop();return true}
{const _es=enterShop;enterShop=function(z){if(GT-A7SHOP.exitT<1.2&&A7SHOP.last===z)return;_es(z);if(P.room)A7SHOP.last=z}}
{const _ex=exitShop;exitShop=function(){if(!P.room)return;A7SHOP.last=P.room.from;_ex();A7SHOP.exitT=GT}}
{const _ee=enterExit;enterExit=function(){if(P.room&&state==='play'&&!menu&&P.alive){exitShop();return}return _ee.apply(this,arguments)}}
function a7roomGuard(){if(state!=='play'||!P.alive||CUT.on)return;
 if(P.room){const r=SHOP_ROOMS[P.room.k];if(!r){roomClear();return}
  /* something moved you out of the room without telling the shop: let go of it */
  if(P.x<r.x-200||P.x>r.x+r.w+200||P.y<r.y-200||P.y>r.y+r.h+260){roomClear();return}
  /* the doorway always lets you out */
  const cx=r.x+r.w/2;if(!menu&&P.y>r.y+r.h-26&&Math.abs(P.x-cx)<60)exitShop();return}
 const rr=a7inRoomRect(P.x,P.y);
 if(rr){if(a7putOutside(A7SHOP.last&&A7SHOP.last.shop===rr.k?A7SHOP.last:null))return;
  let best=null,bd=1e18;const o=A7SHOP.out||{x:P.x,y:P.y};for(const z of ZONES){if(z.t!=='enter'||z.shop!==rr.k)continue;const d=(z.x-o.x)**2+(z.y-o.y)**2;if(d<bd){bd=d;best=z}}
  if(!a7putOutside(best)&&A7SHOP.out){P.x=A7SHOP.out.x;P.y=A7SHOP.out.y}return}
 if(!P.car)A7SHOP.out={x:P.x,y:P.y}}
{const _u=update;update=function(dt){try{return _u(dt)}finally{try{a7roomGuard()}catch(e){}}}}
