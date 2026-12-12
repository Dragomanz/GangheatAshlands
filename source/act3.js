/* ================= ACT 3 SYSTEMS: Tilly, Dolly, the casino floor, the cameras, the cash cage, Tilly's phone trick, and the Act 3 ending ================= */
Object.assign(CAST,{
 Tilly:{ink:1,tag:'#c9a0ff',skin:'#e0b48c',eye:'#2a1a10',brow:'#14110f',hair:'#14110f',hs:'bun',glasses:1,top:'bomber',col:'#3a2a5c',fem:1,lip:'#a8506a',earring:'#c9a0ff',jaw:.84,ph:3.3},
 Dolly:{ink:1,tag:'#ff5a7a',skin:'#efc4a0',eye:'#4a6a8a',brow:'#8a7a5a',hair:'#e8d6a8',grey:'#f0e6cc',hs:'bun',top:'suit',col:'#1f1d26',shirtc:'#7a1530',fem:1,earring:'#ffd23f',chain:1,age:1,lip:'#b0123f',jaw:.9,ph:4.7}});
Object.assign(CALL_MIN,{Tilly:16,Dolly:17});
ALL_FREE.push([['Tilly',"Cameras say you're speeding. Want me to lose that footage?",'smirk']],[['Dolly',"My tables are open, soldier. Bring money. Leave the guns.",'smirk']]);callIdx=-1;
Object.assign(GENERIC_PASS,{Tilly:["Clean. I like clean.","Nice. Nobody even noticed."],Dolly:["That's how we do it on the river.","Not bad at all."]});
Object.assign(GENERIC_FAIL,{Tilly:"Okay, rewind. Try that again.",Dolly:"Mistakes cost money, soldier. Go again."});
Object.assign(MCHAT,{
 'Static':{start:[['Tilly',"Stairs on the left, roof on the right. Don't let them past you.",'worried']]},
 'House Rules':{start:[['Dolly',"Smile at my guests. Fists only.",'smirk']],fail:[['Dolly',"Messy. Very messy. Do it again.",'angry']]},
 'Upriver':{start:[['Dolly',"Lights off, engine low. Let them come to you.",'smirk']]},
 'Bridge Job':{start:[['Tilly',"He's quick. Stay on him.",'worried']],fail:[['Dolly',"I said alive, soldier.",'angry']]},
 'Wiretap':{start:[['Tilly',"Eight seconds a sweep. Count it out.",'']]},
 'Family Business':{start:[['Tony',"Please hurry, Dez.",'worried']]},
 'Cash Cage':{start:[['Tilly',"Ninety seconds from the kitchen door. Ready when you are.",'smirk']]}});

/* the Act 3 ending, and what Act 2's ending now points at */
{const _E=ENDTX;ENDTX=function(SGK){const g=SGK||(n=>n.toUpperCase());
 if(END.act===3)return{place:'BRIGHTWATER RIVER',sub:'Brightwater · out to sea in the rain',
  L:[[1.2,6.2,'The speedboat ran dark past the last bridge. The River Kings stopped shooting at the sea.'],[6.2,11.4,'Dolly found her cage empty and her bodyguard gone. She laughed, then she broke a glass.'],[11.4,16.6,'Tilly wiped the cameras and moved to a new flat before morning.'],[16.6,21.8,"Tony's family woke up somewhere Silas couldn't find them."],[21.8,27.2,'Fred flew south with four wet bags of money. Rusty slept on the ledger.'],[27.2,34.6,'Act 3 is done. Next stop: a winery in Halden.']],
  arms:[[g('Brightwater'),'#c9a0ff',-.4],[g('Port Solano'),'#ffc93c',.3],[g('Riverbend'),'#1fb5a8',-1.2],[g('Halden'),'#ff5a7a',1.9],['BLACKWATER ???','#9fd0ff',-.9]],
  who:'Gangheat: Ashlands · Act 3 done',h1:'Act 3',h1s:'River Rackets',blurb:"You robbed Dolly's cash cage, got Tony's family out, and found Silas's ledger. It names Blackwater Prison and a winery in Halden. The Fire Coast is still yours to roam.",
  roam:['FREE ROAM','The Fire Coast is open. Hunt down the hidden opals']};
 const T=_E(SGK);if(END.act===2)T.roam=['ACT 3: RIVER RACKETS',"Find Tilly in Riverbend, Brightwater"];return T}}

/* Act 3 clean-up: lights, the casino floor, the bags, the storm and the extra boats all go when a mission ends */
{const _cl=cleanup;cleanup=function(){M.dark=0;M.dust=0;M.noMap=0;M.a3F=null;M.a3bugs=null;M.a3cams=null;M.a3guards=null;M.a3mark=null;M.a3bags=0;M.a3bagList=null;M.a3cage=null;M.a3route=null;M.a3sign=null;
 if(M.a3cars){for(const c of M.a3cars)if(c!==P.car&&c!==M.ref){const k=cars.indexOf(c);if(k>=0)cars.splice(k,1)}else c.keep=false;M.a3cars=null}
 if(M.a3storm){M.a3storm=0;WX.target=0;WX.state='clear';WX.t=60}return _cl.apply(this,arguments)}}
{const _st=MIS.find(m=>m.n==='Cash Cage');if(_st){const f=_st.start;_st.start=function(){M.a3storm=1;if(f)f.apply(this,arguments)}}}

/* knocking out a mission crew in Mob turf doesn't start a turf war during Act 3 */
if(typeof turfKO==='function'){const _t=turfKO;turfKO=function(p){if(p&&p.mis&&M.act&&M.idx>=ACT_BREAK2)return;return _t.apply(this,arguments)}}
/* heavy bags make you slow on foot */
if(typeof ggGround==='function'){const _g=ggGround;ggGround=function(x,y){const v=_g(x,y);return M.a3bags&&x===P.x&&y===P.y?v*Math.max(.6,1-.1*M.a3bags):v}}

/* Tilly's phone trick: press T to scramble the police radios (one wanted star, every two minutes) */
const TRICK={cd:0};
addEventListener('keydown',e=>{if(e.code!=='KeyT'||e.repeat||state!=='play'||M.idx<16)return;if(TRICK.cd>GT){toast("Tilly: Give me "+Math.ceil(TRICK.cd-GT)+" seconds, my laptop's hot",'#c9a0ff');return}
 if(heat<1){toast("Tilly: Nobody's looking for you right now",'#c9a0ff');return}heat=Math.max(0,heat-1);TRICK.cd=GT+120;sfx('pick');toast('Tilly scrambled the police radios. One star gone','#c9a0ff')});

/* ---------- drawn on the ground: the casino floor, its tables, the cage and bags, Tilly's bugs, the cameras, and the hitman's ring ---------- */
{const _xg=xGround;xGround=function(){_xg();if(state!=='play')return;const F=M.a3F;
 if(F&&vis(F.x,F.y,F.w)){const x0=F.x-F.w/2,y0=F.y-F.h/2;ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(x0-10,y0-10,F.w+20,F.h+20);ctx.fillStyle='#5a0f1e';ctx.fillRect(x0,y0,F.w,F.h);
  ctx.strokeStyle='rgba(255,210,63,.18)';ctx.lineWidth=1;for(let x=x0+20;x<x0+F.w;x+=40)for(let y=y0+20;y<y0+F.h;y+=40){ctx.beginPath();ctx.moveTo(x,y-8);ctx.lineTo(x+8,y);ctx.lineTo(x,y+8);ctx.lineTo(x-8,y);ctx.closePath();ctx.stroke()}
  ctx.strokeStyle='#c9a227';ctx.lineWidth=4;ctx.strokeRect(x0,y0,F.w,F.h);
  for(const[dx,dy]of[[-70,-20],[70,-20],[-70,60],[70,60],[0,20]]){const tx=F.x+dx,ty=F.y+dy;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(tx+3,ty+4,30,17,0,0,TAU);ctx.fill();
   ctx.fillStyle='#6b3e1e';ctx.beginPath();ctx.ellipse(tx,ty,30,17,0,0,TAU);ctx.fill();ctx.fillStyle='#0b6e4f';ctx.beginPath();ctx.ellipse(tx,ty,25,13,0,0,TAU);ctx.fill();
   ctx.fillStyle='#f4f1ea';for(let k=0;k<3;k++)ctx.fillRect(tx-10+k*8,ty-3,5,7)}
  ctx.fillStyle='#2a1a10';ctx.fillRect(F.x-40,y0+4,80,14);ctx.fillStyle='#ffd23f';ctx.fillRect(F.x-40,y0+4,80,3);
  ctx.fillStyle='#3a3a40';ctx.fillRect(F.x-14,y0+F.h-4,28,8);label(M.a3sign||'THE CROWN CASINO',F.x,y0+F.h+18,12,'#ffd23f');
  const cg=M.a3cage||{x:F.x-96,y:F.y-108};ctx.strokeStyle='#9a9ca3';ctx.lineWidth=2;ctx.strokeRect(cg.x-22,cg.y-18,44,36);for(let k=-18;k<=18;k+=6){ctx.beginPath();ctx.moveTo(cg.x+k,cg.y-18);ctx.lineTo(cg.x+k,cg.y+18);ctx.stroke()}
  if(M.a3cage)label('CASH CAGE',cg.x,cg.y-28,10,'#cfd2d8')}
 if(M.a3bagList)for(const b of M.a3bagList){if(b.got)continue;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(b.x+2,b.y+4,9,6,0,0,TAU);ctx.fill();ctx.fillStyle='#3a4a2a';ctx.beginPath();ctx.ellipse(b.x,b.y,9,7,0,0,TAU);ctx.fill();ctx.fillStyle='#7cfc9a';ctx.font='bold 8px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('$',b.x,b.y)}
 if(M.a3bugs)for(const b of M.a3bugs){ctx.fillStyle=b.on?'#7cfc9a':'rgba(201,160,255,'+(.5+.4*Math.sin(GT*5))+')';ctx.beginPath();ctx.arc(b.x,b.y,b.on?4:9,0,TAU);ctx.fill();if(!b.on){ctx.strokeStyle='#c9a0ff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(b.x,b.y,30,0,TAU);ctx.stroke()}}
 if(M.a3cams)for(const c of M.a3cams){ctx.fillStyle='rgba(255,90,90,.16)';ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.arc(c.x,c.y,c.r,c.a-c.half,c.a+c.half);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,90,90,.5)';ctx.lineWidth=1.5;ctx.stroke();
  ctx.fillStyle='#1d1b22';ctx.fillRect(c.x-6,c.y-6,12,12);ctx.fillStyle=Math.sin(GT*6)>0?'#ff3b3b':'#5a1010';ctx.beginPath();ctx.arc(c.x,c.y,2.5,0,TAU);ctx.fill()}
 if(M.a3mark&&!M.a3mark.rm&&M.a3mark.st!=='down'){const h=M.a3mark;ctx.strokeStyle='rgba(255,59,59,'+(.6+.4*Math.sin(GT*8))+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(h.x,h.y,18,0,TAU);ctx.stroke()}}}
