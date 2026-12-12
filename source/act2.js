/* ================= ACT 2 SYSTEMS: the new cast, the dust storm, the dark mine, the airstrip, and the two endings ================= */
Object.assign(CAST,{
 Jarrah:{ink:1,tag:'#ff9f1c',skin:'#8a5a3c',eye:'#2a1a10',brow:'#1d140e',hair:'#2a1d14',hs:'cap',cap:'#d35400',top:'hiviz',col:'#ff9f1c',beard:'short',jaw:1.08,lip:'#6a3a28',ph:5.1},
 Cutter:{ink:1,tag:'#c9a227',skin:'#d9a26e',eye:'#5a6a7a',brow:'#8a8a8a',hair:'#9a9a9a',grey:'#cfcfcf',hs:'slick',beard:'short',top:'bomber',col:'#2a2420',tattoo:'#2a3a2a',chain:1,big:1,age:1,neck:1.25,jaw:1.14,browW:5.2,lip:'#8a4a3a',ph:2.9},
 Hollis:{ink:1,tag:'#e0b872',skin:'#c98b5e',eye:'#4a6a8a',brow:'#bdbdbd',hair:'#cfcfcf',hs:'cap',cap:'#7a6a4a',top:'singlet',col:'#8a6a4a',beard:'short',age:1,jaw:1,lip:'#8a5040',ph:4.2}});
Object.assign(CALL_MIN,{Jarrah:8,Cutter:9,Hollis:11});
ALL_FREE.push([['Jarrah',"Workshop's open if you need somewhere to lie low.",'smile']],[['Cutter',"The Riders are talking about you, soldier. Good things, mostly.",'smirk']],[['Hollis',"Found any opals out there? Bring them by and we'll have a yarn.",'smirk']]);callIdx=-1;
Object.assign(GENERIC_PASS,{Jarrah:["Good on ya.","Too easy."],Cutter:["Not bad, soldier.","That'll do."],Hollis:["Ha! Lovely work."]});
Object.assign(GENERIC_FAIL,{Jarrah:"No worries. Have another go.",Cutter:"Again. And do it right this time.",Hollis:"Dust yourself off and try again."});
Object.assign(MCHAT,{
 'Road Train':{fail:[['Jarrah',"They got the rig. We go again, and this time we're ready.",'angry']]},
 'Toll Road':{start:[['Cutter',"Remember. The tyres, not the driver.",'smirk']]},
 'Roadhouse Brawl':{pass:[['Cutter',"Drinks are on the house. Not for you. You're working.",'smirk']]},
 'Dust Storm':{start:[['Jarrah',"Slow and steady. She's older than you are.",'worried']]},
 "Riders' Reckoning":{start:[['Fred',"Hold on, soldier. I'm coming.",'smirk']]}});

/* what the ending says, for the act you just finished */
function ENDTX(SGK){const two=END.act===2,g=SGK||(n=>n.toUpperCase());
 return two?{place:'REDWELL RAIL YARDS',sub:'Redwell · the Red Spine',
  L:[[1.2,6.2,'The black truck burned in the rail yards. Silas would hear about it by morning.'],[6.2,11.4,'Jarrah paid the Dust Riders every cent she owed, with the Riders\' own money.'],[11.4,16.6,'Cutter took his lads home and told nobody where the soldier had gone.'],[16.6,21.8,'In Opal Hollow, Hollis sat on his porch and turned an opal over in his fingers.'],[21.8,27.2,'Fred fuelled the chopper. Rusty would not leave the supply list alone.'],[27.2,34.6,'Act 2 is done. Monty is in Blackwater.']],
  arms:[[g('Port Solano'),'#ffc93c',-.4],[g('Opal Hollow'),'#e0b872',.3],[g('Crossway'),'#ff5a36',-1.2],[g('Sentinel Rock'),'#f4f4f4',1.9],['BLACKWATER ???','#9fd0ff',-.9]],
  who:'Gangheat: Ashlands · Act 2 done',h1:'Act 2',h1s:'The Red Spine',blurb:'You took the black truck, beat Turbo and found the supply list. Monty is locked up in Blackwater on Wrenhold. The Fire Coast is still yours to roam.',
  roam:['FREE ROAM','The Fire Coast is open. Hunt down the hidden opals']}
 :{place:'SILVER ROAD',sub:'Kingsmere · leaving Port Solano',
  L:[[1.2,6.2,'Port Solano shrank in the mirror. Pratt\'s sirens faded somewhere behind Kingsmere.'],[6.2,11.4,'Nan put a closed sign on the shop door and sat by the phone.'],[11.4,16.6,'Tony read Pratt\'s file twice, then sent a copy to someone he trusted.'],[16.6,21.8,'Out past the Outback, the island of Wrenhold waited in the haze.'],[21.8,27.2,'Fred drove. Rusty slept. Dez read Monty\'s last text one more time.'],[27.2,34.6,'Act 1 is done. Monty is still out there.']],
  arms:[[g('Port Solano'),'#ffc93c',-.4],[g('Silverback'),'#1fb5a8',.3],[g('Redwell'),'#ff5a36',-1.2],[g('Mount Caldor'),'#f4f4f4',1.9],['WRENHOLD ???','#9fd0ff',-.9]],
  who:'Gangheat: Ashlands · Act 1 done',h1:'Act 1',h1s:'Get out of town',blurb:"You broke out of Port Solano with Fred, Rusty and Pratt's file. The Outback and Kingsmere are open. Monty is out there somewhere, and so is Wrenhold.",
  roam:['ACT 2: THE RED SPINE','Meet Jarrah at the truck stop on Silver Road']}}
function endCardText(){const T=ENDTX(),c=document.querySelector('#endc .card');if(!c)return;const w=c.querySelector('.who'),h=c.querySelector('h1'),sb=c.querySelector('.sub');
 if(w)w.textContent=T.who;if(h){h.textContent=T.h1;const sp=document.createElement('span');sp.textContent=T.h1s;h.append(sp)}if(sb)sb.textContent=T.blurb}

/* ---------- things drawn on the ground: dynamite, the roadhouse bar, the airstrip and its plane ---------- */
function xGround(){if(state!=='play')return;
 if(M.crates)for(const c of M.crates){if(!vis(c.x,c.y,40))continue;ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(c.x-12,c.y-8,26,20);ctx.fillStyle='#8a5a2b';ctx.fillRect(c.x-13,c.y-11,26,20);ctx.strokeStyle='#4a2e14';ctx.lineWidth=2;ctx.strokeRect(c.x-13,c.y-11,26,20);
  ctx.fillStyle='#d62828';ctx.fillRect(c.x-9,c.y-4,18,7);ctx.fillStyle='#fff';ctx.font='bold 6px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('TNT',c.x,c.y-.5)}
 if(M.bar&&vis(M.bar.x,M.bar.y,120)){const b=M.bar;ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(b.x-48,b.y-10,100,26);ctx.fillStyle='#6b3e1e';ctx.fillRect(b.x-50,b.y-14,100,26);ctx.fillStyle='#8a5530';ctx.fillRect(b.x-50,b.y-14,100,7);
  for(let k=0;k<5;k++){ctx.fillStyle=['#3a7d44','#c9a227','#7a2a2a','#3a5a8a','#c9a227'][k];ctx.fillRect(b.x-40+k*18,b.y-22,5,10)}
  const f=b.hp/100;ctx.fillStyle='#1d1b22';ctx.fillRect(b.x-30,b.y-38,60,7);ctx.fillStyle=f>.5?'#7cfc9a':f>.25?'#ffc93c':'#ff5a36';ctx.fillRect(b.x-29,b.y-37,58*f,5);label('BAR',b.x,b.y-48,11,'#ffd8a0')}
 if(M.strip){const s=M.strip,L=s.len;if(vis(s.x,s.y,L)){ctx.fillStyle='#3a3a3e';ctx.fillRect(s.x-L/2,s.y-34,L,68);ctx.fillStyle='#e8e2d6';for(let x=-L/2+20;x<L/2-30;x+=50)ctx.fillRect(s.x+x,s.y-2,26,4);ctx.fillRect(s.x-L/2+6,s.y-30,4,60);ctx.fillRect(s.x+L/2-10,s.y-30,4,60);
  const px=s.x-L/2+120,py=s.y;ctx.save();ctx.translate(px,py);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(6,8,58,12,0,0,TAU);ctx.fill();ctx.fillStyle='#e8e8ec';ctx.beginPath();ctx.ellipse(0,0,58,10,0,0,TAU);ctx.fill();
  ctx.fillStyle='#cfd2d8';ctx.beginPath();ctx.moveTo(-6,-10);ctx.lineTo(-18,-62);ctx.lineTo(-4,-62);ctx.lineTo(14,-10);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(-6,10);ctx.lineTo(-18,62);ctx.lineTo(-4,62);ctx.lineTo(14,10);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(-46,-3);ctx.lineTo(-58,-22);ctx.lineTo(-50,-22);ctx.lineTo(-38,-3);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(-46,3);ctx.lineTo(-58,22);ctx.lineTo(-50,22);ctx.lineTo(-38,3);ctx.closePath();ctx.fill();
  ctx.fillStyle='#d62828';ctx.fillRect(-40,-2,80,4);ctx.fillStyle='#1d3557';ctx.beginPath();ctx.ellipse(46,0,8,6,0,0,TAU);ctx.fill();ctx.restore();
  const tx=s.x+L/2+60,ty=s.y-90;ctx.fillStyle='#5a5048';ctx.fillRect(tx-18,ty-18,36,36);ctx.fillStyle='#9fd0ff';ctx.fillRect(tx-14,ty-14,28,12);label('REDWELL AIRSTRIP',s.x,s.y+52,12,'#ffd8a0')}}}

/* ---------- screen effects: the torch in the mine, and the dust storm ---------- */
function xScreen(){if(state!=='play'||P.room)return;if(!M.dark&&!M.dust)return;
 const sx=(P.x*WMX.a+WMX.e)/DPR,sy=(P.y*WMX.a+WMX.f)/DPR,z=WMX.a/DPR;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
 if(M.dark){const st=M.steps&&M.steps[M.si],full=st&&st.time?st.time*DIFF.time*TIMER_K:120,f=M.timer!=null?clamp(M.timer/full,0,1):1,fl=Math.random()<.04&&f<.3?.5:1,r=(70+150*f)*z*fl;
  const g=ctx.createRadialGradient(sx,sy,r*.25,sx,sy,r);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(3,3,6,.97)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(255,220,140,.06)';ctx.beginPath();ctx.arc(sx,sy,r*.7,0,TAU);ctx.fill()}
 if(M.dust){const r=200*z,g=ctx.createRadialGradient(sx,sy,r*.35,sx,sy,r*1.8);g.addColorStop(0,'rgba(170,110,60,.25)');g.addColorStop(1,'rgba(150,95,50,.93)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='rgba(230,190,140,.35)';ctx.lineWidth=1.5;for(let k=0;k<60;k++){const x=((k*137+GT*520)%(W+200))-100,y=(k*71%H)+Math.sin(GT*2+k)*12;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-36,y+5);ctx.stroke()}}
 ctx.restore()}
