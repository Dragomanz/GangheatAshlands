/* ================= ACT 4 SYSTEMS: Rook, Margaret Ashby, Wren, the club and park floors, the cellars, the Snowy Gap, the burning vines, and the Act 4 ending ================= */
Object.assign(CAST,{
 Rook:{ink:1,tag:'#e0c070',skin:'#e3b28a',eye:'#3a4a5a',brow:'#9a9a9a',hair:'#bdbdbd',grey:'#e6e6e6',hs:'slick',top:'suit',col:'#3a1530',shirtc:'#f0e6d8',pocket:'#e0c070',pin:1,glasses:1,age:1,beard:'stubble',jaw:1,lip:'#9a5a50',ph:2.6},
 Ashby:{ink:1,tag:'#9cc97a',skin:'#f0c8a8',eye:'#5a7a9a',brow:'#cfcfcf',hair:'#eeeeee',hs:'bun',top:'apron',col:'#6a8a5a',glasses:1,age:1,fem:1,earring:'#e8e0d0',lip:'#b46a6a',jaw:.86,ph:5.4},
 Wren:{ink:1,tag:'#e9c46a',skin:'#efc4a0',eye:'#3a5a3a',brow:'#6b4226',hair:'#6b4226',hs:'bob',top:'bomber',col:'#e9c46a',fem:1,lip:'#a8506a',jaw:.85,ph:2.1}});
Object.assign(CALL_MIN,{Rook:23,Ashby:28});
ALL_FREE.push([['Rook',"Every laneway in Yarrowgate has ears, Dez. Most of them are mine.",'smirk']],[['Ashby',"Come by for a scone any time, dear. Wipe your feet.",'smile']]);callIdx=-1;
Object.assign(GENERIC_PASS,{Rook:["Tidy. I like tidy.","Nobody saw a thing. Lovely."],Ashby:["You're a treasure, dear.","Well done, dear."]});
Object.assign(GENERIC_FAIL,{Rook:"Untidy. Try again.",Ashby:"Oh dear. Let's try that again."});
Object.assign(MCHAT,{
 'Laneway Rules':{start:[['Rook',"Close enough to see. Never close enough to be seen.",'smirk']],fail:[['Rook',"He saw you. Now he's careful. Do it again.",'angry']]},
 'Tram Lines':{start:[['Rook',"Two minutes, Dez. Run.",'']]},
 'Club Night':{start:[['Rook',"Smile at the dancers. Hit the red jackets.",'smirk']],fail:[['Rook',"My dance floor is empty. Do it again, and do it quietly.",'angry']]},
 'Seabreak':{start:[['Rook',"My car is coming. Keep her breathing.",'worried']]},
 'Snowy Gap':{start:[['Tilly',"Ice on every corner. Go easy on the wheel.",'worried']],fail:[['Tilly',"Okay. Rewind. Slower this time.",'worried']]},
 'A Very Good Year':{start:[['Ashby',"Gently with my truck, dear.",'smile']]},
 'Harvest':{start:[['Ashby',"Bring them home, Dez.",'worried']]},
 'The Cellar':{start:[['Tilly',"Forty-five seconds a book. Breathe.",'']]}});

/* the Act 4 ending, and what Act 3's ending now points at */
{const _E=ENDTX;ENDTX=function(SGK){const g=SGK||(n=>n.toUpperCase());
 if(END.act===4)return{place:'THE ASHBY ESTATE',sub:'Halden · the cellars, before dawn',
  L:[[1.2,6.2,"Margaret Ashby slept through it. Her cellars didn't."],[6.2,11.4,'Tilly copied every book: every crew, every payment, every cut Silas took on the way.'],[11.4,16.6,'Rook got his minister. Wren got a new name.'],[16.6,21.8,"Hugh and Ollie still think Dez is their nan's driver."],[21.8,27.2,"One line in the Blackwater visitor log said it all: 'Hold the Kiwi until the cousin comes.'"],[27.2,34.6,'Act 4 is done. Next stop: Blackwater Prison.']],
  arms:[[g('Halden'),'#9cc97a',-.4],[g('Yarrowgate'),'#e0c070',.3],[g('Kingsmere'),'#bfe6ff',-1.2],[g('Wrenhold'),'#9fd0ff',1.9],['BLACKWATER ???','#ff5a5a',-.9]],
  who:'Gangheat: Ashlands · Act 4 done',h1:'Act 4',h1s:'Old Money',blurb:"You earned Rook's papers and his secret, crossed the Snowy Gap, and copied Silas's ledgers from Margaret Ashby's cellars. Monty is the bait for Tony. The Fire Coast is still yours to roam.",
  roam:['FREE ROAM','The Fire Coast is open. Hunt down the hidden opals']};
 const T=_E(SGK);if(END.act===3)T.roam=['ACT 4: OLD MONEY','Find Augustin Rook in Velvet Lane, Yarrowgate'];return T}}

/* Act 4 clean-up: floors, fires, cones, the snow and the broken heater all go when a mission ends */
{const _cl=cleanup;cleanup=function(){M.a4F=null;M.a4cone=null;M.a4min=null;M.a4trail=null;M.a4rivals=null;M.a4inf=null;M.a4fires=null;M.a4kids=null;M.a4car=null;M.a4guards=null;M.a4dogs=null;M.a4ledger=null;M.a4stairs=null;M.a4copy=0;M.a4flash=0;M.a4off=0;
 if(M.a4snow){M.a4snow=0;COLD.force=null;WX.target=0;WX.state='clear';WX.t=60}M.a4noHeat=0;return _cl.apply(this,arguments)}}

/* knocking out a mission crew in someone's turf doesn't start a turf war during Act 4 */
if(typeof turfKO==='function'){const _t=turfKO;turfKO=function(p){if(p&&p.mis&&M.act&&M.idx>=ACT_BREAK3)return;return _t.apply(this,arguments)}}
/* Tilly's car has no heater, and on the pass the road is ice and cold hands steer badly */
{const _cs=coldShelter;coldShelter=function(){const v=_cs();return M.a4noHeat&&P.car&&P.car===M.ref&&v===0?.8:v}}
{const _gc=ggCar;ggCar=function(c,dt,T,mx,acc,grip,roll){if(M.a4snow&&c===P.car&&inSnowy(c.x,c.y)){grip*=c.chains?.8:.6;grip*=1-.5*(COLD.s||0)}return _gc.call(this,c,dt,T,mx,acc,grip,roll)}}

/* ---------- drawn on the ground ---------- */
function a4drawFloor(F){const x0=F.x-F.w/2,y0=F.y-F.h/2;
 if(F.kind==='club'){ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(x0-10,y0-10,F.w+20,F.h+20);ctx.fillStyle='#14101c';ctx.fillRect(x0,y0,F.w,F.h);
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){const on=Math.sin(GT*3+i*1.7+j*2.3)>.3;ctx.fillStyle=on?['#ff3b8d','#3bc9ff','#ffd23f','#7cfc9a'][(i+j)%4]:'#221a30';ctx.globalAlpha=on?.45:.8;ctx.fillRect(F.x-90+i*30,F.y-70+j*30,28,28)}ctx.globalAlpha=1;
  ctx.fillStyle='#2a2a32';ctx.fillRect(x0+10,y0+8,F.w-20,22);ctx.fillStyle='#ff3b8d';ctx.fillRect(x0+10,y0+28,F.w-20,2);
  ctx.strokeStyle='#5a4a6a';ctx.lineWidth=4;ctx.strokeRect(x0,y0,F.w,F.h);label('THE BRICKWORKS',F.x,y0+F.h+18,12,'#ff8fd0')}
 else if(F.kind==='park'){ctx.fillStyle='#d8c79a';ctx.fillRect(x0,y0,F.w,F.h);ctx.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<40;i++)ctx.fillRect(x0+h2(i,1,4)*F.w,y0+h2(i,2,4)*F.h,6,3);
  const wx=F.x-F.w*.28,wy=F.y-F.h*.22;ctx.strokeStyle='#e0e0e8';ctx.lineWidth=3;ctx.beginPath();ctx.arc(wx,wy,52,0,TAU);ctx.stroke();for(let k=0;k<8;k++){const a=k/8*TAU+GT*.3;ctx.beginPath();ctx.moveTo(wx,wy);ctx.lineTo(wx+Math.cos(a)*52,wy+Math.sin(a)*52);ctx.stroke();ctx.fillStyle=['#ff4f6d','#ffc93c','#1fb5a8','#5c7aea'][k%4];ctx.fillRect(wx+Math.cos(a)*52-6,wy+Math.sin(a)*52-6,12,12)}
  const cx=F.x+F.w*.27,cy=F.y-F.h*.2;ctx.fillStyle='#b23a48';ctx.beginPath();ctx.arc(cx,cy,42,0,TAU);ctx.fill();ctx.fillStyle='#f4f1ea';for(let k=0;k<12;k++){const a=k/12*TAU+GT*.8;ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,42,a,a+.26);ctx.fill()}
  for(const[dx,dy,c]of[[-.3,.3,'#ff4f6d'],[.05,.35,'#ffc93c'],[.32,.28,'#5c7aea']]){ctx.fillStyle=c;ctx.fillRect(F.x+dx*F.w-16,F.y+dy*F.h-12,32,24);ctx.fillStyle='#f4f1ea';ctx.fillRect(F.x+dx*F.w-16,F.y+dy*F.h-12,32,5)}
  label('SEABREAK',F.x,y0+F.h+18,13,'#ffc93c')}
 else if(F.kind==='cellar'){ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(x0-12,y0-12,F.w+24,F.h+24);ctx.fillStyle=['#3a3228','#2e2a26','#28242a'][M.a4lvl||0];ctx.fillRect(x0,y0,F.w,F.h);
  ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=1;for(let y=y0;y<y0+F.h;y+=20){ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x0+F.w,y);ctx.stroke()}
  for(const[dx,dy]of[[-.3,0],[.3,.05],[0,.22],[-.15,-.2],[.2,-.25]]){const bx=F.x+dx*F.w,by=F.y+dy*F.h;ctx.fillStyle='#1d1812';ctx.fillRect(bx-26,by-10,52,20);ctx.fillStyle='#5a4a3a';ctx.fillRect(bx-24,by-8,48,6);ctx.fillStyle='#7cfc9a';ctx.globalAlpha=.25+.2*Math.sin(GT*7+dx*9);ctx.fillRect(bx-6,by+1,12,4);ctx.globalAlpha=1}
  ctx.strokeStyle='#6a5a4a';ctx.lineWidth=5;ctx.strokeRect(x0,y0,F.w,F.h);label('CELLAR LEVEL '+((M.a4lvl||0)+1),F.x,y0+F.h+18,12,'#c9a0ff')}
 else if(F.kind==='vine'){ctx.fillStyle='#6b5a3a';ctx.fillRect(x0,y0,F.w,F.h);ctx.strokeStyle='#2f5a22';ctx.lineWidth=7;for(let y=y0+14;y<y0+F.h;y+=26){ctx.beginPath();ctx.moveTo(x0+10,y);ctx.lineTo(x0+F.w-10,y);ctx.stroke()}
  ctx.fillStyle='#5a1f3a';for(let y=y0+14;y<y0+F.h;y+=26)for(let x=x0+18;x<x0+F.w-10;x+=34)ctx.fillRect(x,y+2,3,3);label('VINE HILLS',F.x,y0-12,12,'#9cc97a')}}
{const _xg=xGround;xGround=function(){_xg();if(state!=='play')return;const F=M.a4F;if(F&&vis(F.x,F.y,Math.max(F.w,F.h)))a4drawFloor(F);
 if(M.a4fires)for(const f of M.a4fires){if(!vis(f.x,f.y,80))continue;ctx.fillStyle='rgba(20,10,5,.45)';ctx.beginPath();ctx.arc(f.x,f.y,f.r+6,0,TAU);ctx.fill();
  for(let k=0;k<7;k++){const a=k/7*TAU+GT*2,r=f.r*(.4+.3*Math.sin(GT*9+k));ctx.fillStyle=k%2?'rgba(255,120,20,.75)':'rgba(255,210,60,.7)';ctx.beginPath();ctx.arc(f.x+Math.cos(a)*r*.6,f.y+Math.sin(a)*r*.6,f.r*.45,0,TAU);ctx.fill()}
  if(Math.random()<.2)part(f.x+R(-f.r,f.r),f.y+R(-f.r,f.r),R(-10,10),R(-40,-15),.8,R(2,4),'#3a3a3a','dust')}
 if(M.a4cone){const c=M.a4cone;ctx.fillStyle='rgba(255,90,90,.16)';ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.arc(c.x,c.y,c.r,c.a-c.half,c.a+c.half);ctx.closePath();ctx.fill()}
 if(M.a4min&&!M.a4min.rm){const m=M.a4min;ctx.strokeStyle='rgba(255,201,60,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(m.x,m.y,15,0,TAU);ctx.stroke()}
 if(M.a4rivals)for(const p of M.a4rivals)if(!p.rm&&p.st!=='down'){ctx.strokeStyle='rgba(255,59,59,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(p.x,p.y,14,0,TAU);ctx.stroke()}
 if(M.a4inf&&!M.a4inf.rm){const p=M.a4inf;ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(p.x-16,p.y-24,32,5);ctx.fillStyle=p.hp>50?'#7cfc9a':p.hp>25?'#ffc93c':'#ff5a5a';ctx.fillRect(p.x-16,p.y-24,32*clamp(p.hp/100,0,1),5)}
 if(M.a4ledger){const L=M.a4ledger;ctx.fillStyle='#3a2a1a';ctx.fillRect(L.x-14,L.y-10,28,20);ctx.fillStyle='#e8dcc0';ctx.fillRect(L.x-11,L.y-7,22,14);ctx.strokeStyle='#c9a0ff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(L.x,L.y,28,-PI/2,-PI/2+TAU*(M.a4copy||0));ctx.stroke();
  ctx.strokeStyle='rgba(201,160,255,'+(.35+.3*Math.sin(GT*5))+')';ctx.beginPath();ctx.arc(L.x,L.y,28,0,TAU);ctx.stroke()}
 if(M.a4stairs){const S=M.a4stairs;ctx.fillStyle='#14110f';ctx.fillRect(S.x-16,S.y-16,32,32);ctx.fillStyle='#4a4038';for(let k=0;k<4;k++)ctx.fillRect(S.x-16,S.y-16+k*8,32-k*6,5);ctx.strokeStyle='#7cfc9a';ctx.lineWidth=2;ctx.strokeRect(S.x-18,S.y-18,36,36)}
 if(M.act&&M.act.n==='Snowy Gap'&&!P.gear){const c=campPt();if(vis(c.x,c.y,60)){ctx.strokeStyle='rgba(159,216,255,'+(.5+.4*Math.sin(GT*4))+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(c.x,c.y,30,0,TAU);ctx.stroke();label('WARM GEAR',c.x,c.y-40,11,'#9fd8ff')}}
 if(M.a4kids)for(const k of M.a4kids)if(!k.rm&&!k.fol){ctx.strokeStyle='rgba(124,252,154,'+(.5+.4*Math.sin(GT*6))+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(k.x,k.y,20,0,TAU);ctx.stroke()}}}
/* the camera flash when a photo is taken */
{const _xg2=xGround;xGround=function(){_xg2();if(M.a4flash>0){M.a4flash-=1/60;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(255,255,255,'+clamp(M.a4flash*2,0,.6)+')';ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore()}}}
