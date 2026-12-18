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
/* the dark torch view fades in and out over about a second instead of snapping (Down the Hole, the lights-out heist, the prison blackout) */
let A2DK=0,A2DKt=0,A2DKr=0,A2DU=0,A2DUk=1;
/* one shared easing helper: a level that moves toward want over sec seconds of real time */
const A7EZ={};function a7ease(key,want,sec){const now=performance.now(),o=A7EZ[key]||(A7EZ[key]={v:0,t:now});const dts=Math.min(.1,Math.max(0,(now-o.t)/1000));o.t=now;if(state!=='play'){o.v=0;return 0}const st=dts/(sec||1);o.v=want>o.v?Math.min(want,o.v+st):Math.max(want,o.v-st);return o.v}
function a7smooth(v){return v*v*(3-2*v)}
function xScreen(){const now=performance.now(),dts=Math.min(.1,Math.max(0,(now-(A2DKt||now))/1000));A2DKt=now;
 if(state!=='play'){A2DK=0;return}const want=M.dark?1:0;A2DK=want>A2DK?Math.min(1,A2DK+dts):want<A2DK?Math.max(0,A2DK-dts):A2DK;
 const dw=M.dust?1:0;A2DU=dw>A2DU?Math.min(1,A2DU+dts):dw<A2DU?Math.max(0,A2DU-dts*.5):A2DU;if(M.dust)A2DUk=M.dustK==null||M.dustK===0?1:M.dustK;
 if(P.room)return;if(A2DK<=0&&A2DU<=0)return;
 const sx=(P.x*WMX.a+WMX.e)/DPR,sy=(P.y*WMX.a+WMX.f)/DPR,z=WMX.a/DPR;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
 if(A2DK>0){let r=A2DKr||220*z;if(M.dark){const st=M.steps&&M.steps[M.si],full=st&&st.time?st.time*DIFF.time*TIMER_K:120,f=M.timer!=null?clamp(M.timer/full,0,1):1,fl=Math.random()<.04&&f<.3?.5:1;r=(70+150*f)*z*fl;A2DKr=r}
  const e=A2DK*A2DK*(3-2*A2DK),rr=r+(1-e)*Math.max(W,H);
  const g=ctx.createRadialGradient(sx,sy,rr*.25,sx,sy,rr);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(3,3,6,'+(.97*e).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(255,220,140,'+(.06*e).toFixed(3)+')';ctx.beginPath();ctx.arc(sx,sy,rr*.7,0,TAU);ctx.fill()}
 if(A2DU>0){const k=A2DUk*a7smooth(A2DU),r=(200+(1-k)*700)*z,g=ctx.createRadialGradient(sx,sy,r*.35,sx,sy,r*1.8);g.addColorStop(0,'rgba(170,110,60,'+(.25*k).toFixed(3)+')');g.addColorStop(1,'rgba(150,95,50,'+(.93*k).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='rgba(230,190,140,'+(.35*Math.min(1,k*1.3)).toFixed(3)+')';ctx.lineWidth=1.5;for(let k2=0,nk=Math.round(20+40*k);k2<nk;k2++){const x=((k2*137+GT*520)%(W+200))-100,y=(k2*71%H)+Math.sin(GT*2+k2)*12;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-36,y+5);ctx.stroke()}}
 ctx.restore()}

/* Dust Storm: road distance, a fair pace out (about 70 km/h with corners) and home (under Jarrah's 66 km/h limit) */
const A2STORM_V=170,A2HOME_V=135;
function a2roadLen(a,b){try{const ids=roadRoute([a,b]);let L=hyp(a.x-NODES[ids[0]].x,a.y-NODES[ids[0]].y);for(let i=1;i<ids.length;i++)L+=hyp(NODES[ids[i]].x-NODES[ids[i-1]].x,NODES[ids[i]].y-NODES[ids[i-1]].y);return L+hyp(b.x-NODES[ids[ids.length-1]].x,b.y-NODES[ids[ids.length-1]].y)}catch(e){return hyp(a.x-b.x,a.y-b.y)*1.3}}
{const _u=xUpd;xUpd=function(dt){_u(dt);const S=M.a2storm;if(!S||!S.hit||state!=='play'||!P.alive||TALK.on||CUT.on||(CHT&&CHT.god))return;if(M.ref&&P.car===M.ref)return;
 P.hp-=2.5*dt*(DIFF.dmg||1);S.t=(S.t||0)+dt;if(S.t>1.2){S.t=0;P.hurt=Math.max(P.hurt||0,.18)}if(P.hp<=0){P.hp=0;die('wasted')}}}
{const _cl=cleanup;cleanup=function(){M.a2storm=null;M.dustK=0;return _cl.apply(this,arguments)}}
/* Night missions: the sky never snaps. Between missions you roam while the clock runs on; once it's dark the giver phones.
   Waiting at the giver's spot speeds the clock right up, so the wait there is only a few seconds. */
function a2tod(){return(((GT-DAYOFF)/360+.32)%1+1)%1}
function a2nightOf(m){if(!m||m.auto||typeof m.start!=='function')return null;if(m._nf===undefined){const q=/nightFall\(\s*([\d.]+)/.exec(String(m.start));m._nf=q?+q[1]:null}return m._nf}
function a2nightReady(f){const d=((f-a2tod()+1.5)%1)-.5;return d<=.02&&d>=-.2}
let A2NF=null,A2NW=null;
nightFall=function(f,now){f=f||.97;const d=((f-a2tod()+1.5)%1)-.5;if(now){DAYOFF-=d*360;A2NF=null;return}
 if(Math.abs(d)<.03){A2NF=null;return}A2NF={rem:d*360,rate:Math.abs(d*360)/4}};
{const _up=update;update=function(rdt){_up(rdt);if(A2NF&&state==='play'){const st=Math.sign(A2NF.rem)*Math.min(Math.abs(A2NF.rem),A2NF.rate*rdt);DAYOFF-=st;A2NF.rem-=st;if(Math.abs(A2NF.rem)<1e-3)A2NF=null}}}
function a2nightGate(dt){if(M.act||M.idx>=MIS.length||!P.alive)return false;const m=MIS[M.idx],f=a2nightOf(m);if(f==null){A2NW=null;return false}
 if(!A2NW||A2NW.i!==M.idx){if(a2nightReady(f)){A2NW={i:M.idx,ok:1};return false}const gap=((f-a2tod())%1+1)%1;A2NW={i:M.idx,rate:Math.max(0,gap*360/60-1),tt:3.5}}
 if(A2NW.ok)return false;
 if(A2NW.tt>0){A2NW.tt-=dt;if(A2NW.tt<=0)toast(m.who+' wants this one done after dark. Roam till you get the call','#9fd0ff')}
 if(TALK.on||CUT.on)return true;
 const g=giverPt(m),d=hyp(P.x-g.x,P.y-g.y),near=d<(P.car?60:45);let x=A2NW.rate;
 if(near){const gap=((f-a2tod())%1+1)%1;x=Math.max(x,gap*360/5,25);if(!A2NW.wt){A2NW.wt=1;toast('Waiting here for dark','#9fd0ff')}}else if(d>110)A2NW.wt=0;
 DAYOFF-=x*dt;
 if(a2nightReady(f)){A2NW.ok=1;A2NF=null;if(!near)callSay([[m.who,"It's dark now. Come and see me, I've got work for you."]]);else M.cool=false;return false}
 return true}
{const _mu=missionUpd;missionUpd=function(dt){if(a2nightGate(dt))return;return _mu(dt)}}
