/* ================= ACT 7 SYSTEMS: Viper Tower's rooms, fades between scenes, the eruption, the ash cloud, the convoy, the harbour, the two endings ================= */
/* carve the tower's rooms out of the dark (the same kind of floor as the shop rooms) */
for(const r of[...R7.f,R7.roof,R7.pent]){const i0=Math.floor(r.x/MS),i1=Math.floor((r.x+r.w-1)/MS),j0=Math.floor(r.y/MS),j1=Math.floor((r.y+r.h-1)/MS);
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(i>=0&&j>=0&&i<MW&&j<MH)TERR[j*MW+i]=1|32768}
Object.assign(CAST,{
 Calloway:{ink:1,tag:'#9fb7d6',skin:'#e0b48c',eye:'#3a4a5a',brow:'#4a3a32',hair:'#4a3a32',grey:'#b8b0a8',hs:'bob',top:'coat',col:'#3a3f4a',shirtc:'#d8d3df',fem:1,jaw:.92,lip:'#a05a50',ph:2.6},
 Pratt:{ink:1,tag:'#5ab0ff',skin:'#d9a07a',eye:'#2a2a2a',brow:'#2a2a2a',hair:'#2a2a2a',hs:'buzz',top:'army',col:'#22407a',beard:'stubble',age:1,jaw:1.1,lip:'#8a4a3a',ph:4.1}});
Object.assign(CALL_MIN,{Calloway:47});
Object.assign(GENERIC_PASS,{Calloway:["That'll stick. Good work.","Clean. I like clean."]});
Object.assign(GENERIC_FAIL,{Calloway:"Sloppy, Halloran. Do it again, properly."});
Object.assign(MCHAT,{
 'Tremors':{start:[['Vale',"(on the radio) Keep the coach on the road. The ash makes it slippery.",'worried']]},
 'Ashfall':{start:[['Fred',"(on the radio) I can hear you down there. I can't see a thing.",'worried']]},
 'The Convoy':{start:[['Calloway',"(on the radio) Six trucks. Not one of them reaches the coast.",'']]},
 'Harbour Lights':{start:[['Dolly',"(on the radio) Lights off, love. Let them come to us.",'smirk']]},
 'Floor by Floor':{start:[['Monty',"Eighty-eight floors. My legs hate you already.",'smirk']]}});

/* ---------- fades between scenes ---------- */
const A7F={ph:'',t:0,fn:null};
function a7fade(fn){A7F.ph='out';A7F.t=0;A7F.fn=fn}
function s7busy(){return!!A7F.ph}
function a7fadeTick(dt){if(!A7F.ph)return;A7F.t+=Math.min(.1,dt);
 if(A7F.ph==='out'&&A7F.t>=.35){const f=A7F.fn;A7F.fn=null;A7F.ph='in';A7F.t=0;try{if(f)f()}catch(e){}}
 else if(A7F.ph==='in'&&A7F.t>=.5){A7F.ph='';A7F.t=0}}
{const _u=update;update=function(dt){const r=_u(dt);try{if(state==='play'){a7fadeTick(dt);
 /* out of a mission but still up in the tower: back down to the street */
 if(!M.act&&!A7F.ph&&P.alive&&t7room(P.x,P.y)&&!(M.idx===49&&MIS[49]&&MIS[49].auto))a7fade(()=>{const v=VTD();let q=null;for(let r=90;r<=260&&!q;r+=30)for(let k=0;k<16&&!q;k++){const a=k/16*TAU,x=v.x+Math.cos(a)*r,y=v.y+Math.sin(a)*r;if(onGround(x,y)&&!inWaterAt(x,y)&&!hitWorld(x,y,16))q={x,y}}q=q||nearestLand(v.x,v.y+130,200);a7put(q.x,q.y)})}}catch(e){}return r}}
{const _es=eggsScreen;eggsScreen=function(){const r=_es.apply(this,arguments);if(A7F.ph&&(paused||menu)){if(A7F.ph==='out'){const f=A7F.fn;A7F.fn=null;try{if(f)f()}catch(e){}}A7F.ph='';A7F.t=0}if(A7F.ph&&state==='play'){const a=A7F.ph==='out'?clamp(A7F.t/.35,0,1):1-clamp(A7F.t/.5,0,1);if(a>0){ctx.fillStyle='rgba(0,0,0,'+a.toFixed(3)+')';ctx.fillRect(0,0,W,H)}}return r}}

/* ---------- the act break before Act 7, and the two endings ---------- */
{const _pm=passMission;passMission=function(){const wasFinal=M.act&&M.idx===MIS.length-1;const r=_pm.apply(this,arguments);if(!wasFinal&&state!=='ending'&&M.idx===ACT_BREAK6)startEnding();return r}}
{const _se=startEnding;startEnding=function(){if(M.idx>=MIS.length){if(P.car){P.car.driver=null;P.car=null}
  if(P.a7end==='take'){const r=R7.pent;P.x=r.cx-120;P.y=r.cy+120}else{const n=NAN();P.x=n.x;P.y=n.y+40}cam.x=P.x;cam.y=P.y;if(typeof a6asDez==='function')a6asDez()}
 const r=_se.apply(this,arguments);if(M.idx>ACT_BREAK6)END.act=7;return r}}
{const _E=ENDTX;ENDTX=function(SGK){const g=SGK||(n=>n.toUpperCase());
 if(END.act===7){const take=P.a7end==='take';
  return take?{place:'VIPER TOWER',sub:'The top floor · the night Mount Caldor burned',
   L:[[1.2,6.2,'Vale got three busloads off the mountain, and Fred flew her and Hollis out of the ash.'],[6.2,11.4,"Six armoured trucks never reached Marrin Bay. Calloway has Silas's money."],[11.4,16.6,'Dolly took the harbour back, and Dez and Monty fought up eighty-eight floors.'],
    [16.6,21.8,'Silas offered everything. Dez took it, then took his chair, and Silas went out of the window.'],[21.8,27.2,'Every crew in the Ashlands pays Dez now. Monty flew home to New Zealand and won\'t take his calls.'],[27.2,34.6,'Dez stands alone on the top floor, looking west at the glow. Rusty sleeps at his feet. The phone keeps ringing.']],
   arms:[[g('Viper Tower'),'#d7263d',-.6],[g('Mount Caldor'),'#ff5a36',.5],[g('Port Solano'),'#ffc93c',-1.4],['THE ASHLANDS','#c9a0ff',1.6],['DEZ HALLORAN','#ffffff',-.9]],
   who:'Gangheat: Ashlands · the end',h1:'Act 7',h1s:'Ashfall',blurb:"You got Caldor Springs out, held the salt flats, stopped Silas's money, took the harbour and fought to the top of Viper Tower. Then you took his place. The Ashlands are yours, and you're on your own.",
   roam:['FREE ROAM','The whole map is open. The phone keeps ringing']}
  :{place:"NAN'S SHOP",sub:'The Old Wharf, Port Solano · the morning after',
   L:[[1.2,6.2,'Vale got three busloads off the mountain, and Fred flew her and Hollis out of the ash.'],[6.2,11.4,"Six armoured trucks never reached Marrin Bay. Calloway has Silas's money."],[11.4,16.6,'Dolly took the harbour back, and Dez and Monty fought up eighty-eight floors.'],
    [16.6,21.8,'Dez handed Silas Varga to Calloway. With the ledgers and the convoy money, the charges stuck.'],[21.8,27.2,'Tony got his tower and his city back, and the crews run themselves now. '+(P.a7turbo==='leave'?'Turbo went to court beside Silas.':'Turbo gave evidence and walked free.')],[27.2,34.6,"Dez, Monty, Fred, Mia, Tony and Nan share a table. The TV shows the volcano cooling. Monty raises his beer: \"Told you. Beers tomorrow.\""]],
   arms:[[g('Port Solano'),'#ffc93c',-.6],[g('Mount Caldor'),'#ff5a36',.5],[g('Viper Tower'),'#d7263d',-1.4],['THE CREWS','#7cfc9a',1.6],['SILAS: GUILTY','#9fb7d6',-.9]],
   who:'Gangheat: Ashlands · the end',h1:'Act 7',h1s:'Ashfall',blurb:"You got Caldor Springs out, held the salt flats, stopped Silas's money, took the harbour and fought to the top of Viper Tower. Then you handed Silas over. Beers tomorrow.",
   roam:['FREE ROAM','The whole map is open. Thanks for playing']}}
 const T=_E(SGK);if(END.act===6)T.roam=['ACT 7: ASHFALL','Meet Prof. Vale at Caldor Springs'];return T}}
/* the final choice: hand Silas over, or take his place */
{const _cp=choicePick;choicePick=function(id){if(!['a7hand','a7take','a7spare','a7leave'].includes(id))return _cp.apply(this,arguments);const el=document.getElementById('choice');if(el)el.hidden=true;menu=null;paused=false;
 if(id==='a7spare'||id==='a7leave'){P.a7turbo=id==='a7leave'?'leave':'spare';M.choiceDone=true;sfx('blip');return}
 P.a7end=id==='a7take'?'take':'hand';try{localStorage.setItem('gh_ash_a7end',P.a7end)}catch(e){}M.choiceDone=true;sfx(id==='a7take'?'star':'pass');save()}}
function a7endKind(){if(P.a7end)return P.a7end;try{return localStorage.getItem('gh_ash_a7end')||''}catch(e){return''}}
/* after taking Silas's chair, Monty has gone home */
{const _mo=a5montyOn;a5montyOn=function(){if(M.idx>=MIS.length&&!M.act&&a7endKind()==='take')return false;return _mo.apply(this,arguments)}}
/* going down in Viper Tower: the other one takes over, once per part of the tower */
{const _d=die;die=function(kind){if(P.alive&&kind==='wasted'&&M.act&&M.a7save){if(M.a7save())return}return _d.apply(this,arguments)}}
{const _cl=cleanup;cleanup=function(){if(M.act&&(M.act.n==='Floor by Floor'||M.act.n==='The Big Boss')&&!(typeof A6ME!=='undefined'&&A6ME.on))try{t7asDez()}catch(e){}for(const k of['a7lava','a7pools','a7conv','a7dolly','a7tower','a7save','a7roof','a7pent','a7ashK','a7fast','a7ally'])M[k]=null;return _cl.apply(this,arguments)}}

/* ---------- the tower's rooms count as indoors, with no weather ---------- */
{const _in=inside;inside=function(){return _in()||(state==='play'&&!!t7room(P.x,P.y))}}
{const _ca=coldAt;coldAt=function(x,y){if(t7room(x,y))return 0;return _ca(x,y)}}
{const _rn=regionName;regionName=function(x,y){if(t7room(x,y))return'Viper Tower';return _rn(x,y)}}
{const _r=render;render=function(){if(!t7room(P.x,P.y))return _r.apply(this,arguments);const wr=WX.rain,wf=WX.flash,ws=WX.snow;WX.rain=0;WX.flash=0;WX.snow=0;try{return _r.apply(this,arguments)}finally{WX.rain=wr;WX.flash=wf;WX.snow=ws}}}

/* ---------- drawn on the ground ---------- */
function a7drawFloor(r,k){const t=M.a7tower;ctx.fillStyle='#2e333b';ctx.fillRect(r.x,r.y,r.w,r.h);ctx.fillStyle='rgba(255,255,255,.035)';for(let x=r.x;x<r.x+r.w;x+=40)ctx.fillRect(x,r.y,1,r.h);for(let y=r.y;y<r.y+r.h;y+=40)ctx.fillRect(r.x,y,r.w,1);
 ctx.fillStyle='#22262c';for(let q=0;q<6;q++){const x=r.x+180+(q%3)*220,y=r.y+150+Math.floor(q/3)*220;ctx.fillRect(x+40,y+52,30,22)}
 ctx.strokeStyle='#14171c';ctx.lineWidth=10;ctx.strokeRect(r.x+5,r.y+5,r.w-10,r.h-10);
 const st=a7stairs(r),open=t&&t.sec===k&&t.open;ctx.fillStyle='#1a1c20';ctx.fillRect(st.x-50,st.y-44,100,88);for(let i=0;i<6;i++){ctx.fillStyle=i%2?'#3a3e46':'#4a4e56';ctx.fillRect(st.x-44,st.y-40+i*14,88,12)}
 ctx.strokeStyle=open?'rgba(124,252,154,'+(.5+.4*Math.sin(GT*5))+')':'rgba(255,90,90,.6)';ctx.lineWidth=3;ctx.strokeRect(st.x-50,st.y-44,100,88);label(open?'STAIRS':'STAIRS · CLEAR THE FLOOR',st.x-75,st.y+62,11,open?'#7cfc9a':'#ff8a7a');
 label('VIPER TOWER · '+['FLOORS 1 TO 22','FLOORS 23 TO 44','FLOORS 45 TO 66','FLOORS 67 TO 88'][k],r.cx,r.y+r.h-24,13,'#ffc93c')}
function a7drawRoof(r){ctx.fillStyle='#4e525a';ctx.fillRect(r.x,r.y,r.w,r.h);ctx.fillStyle='rgba(0,0,0,.12)';for(let q=0;q<30;q++)ctx.fillRect(r.x+h2(q,1,5)*r.w,r.y+h2(q,2,5)*r.h,30,3);
 ctx.strokeStyle='#2a2c30';ctx.lineWidth=14;ctx.strokeRect(r.x+7,r.y+7,r.w-14,r.h-14);
 const hx=r.x+r.w*.72,hy=r.y+r.h*.42;ctx.fillStyle='#3a3e44';ctx.beginPath();ctx.arc(hx,hy,120,0,TAU);ctx.fill();ctx.strokeStyle='#ffc93c';ctx.lineWidth=5;ctx.beginPath();ctx.arc(hx,hy,108,0,TAU);ctx.stroke();
 ctx.fillStyle='#ffc93c';ctx.fillRect(hx-34,hy-40,14,80);ctx.fillRect(hx+20,hy-40,14,80);ctx.fillRect(hx-20,hy-7,40,14);
 a7drawHeli(hx,hy-6,-.3,'#2b2d42');
 ctx.fillStyle='rgba(255,90,40,'+(.08+.04*Math.sin(GT*1.3))+')';ctx.fillRect(r.x,r.y,r.w,r.h);label('VIPER TOWER · THE ROOF',r.cx,r.y+r.h-26,13,'#ffc93c')}
function a7drawHeli(x,y,a,col){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(6,8,40,16,0,0,TAU);ctx.fill();
 ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,0,34,15,0,0,TAU);ctx.fill();ctx.fillRect(-70,-4,44,8);ctx.fillRect(-74,-12,8,24);ctx.fillStyle='#9fd0ff';ctx.beginPath();ctx.ellipse(18,0,12,10,0,0,TAU);ctx.fill();
 ctx.strokeStyle='rgba(30,30,34,.55)';ctx.lineWidth=4;const sp=GT*(M.a7roof?2:0);for(let i=0;i<4;i++){const q=sp+i*PI/2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(q)*62,Math.sin(q)*62);ctx.stroke()}ctx.restore()}
function a7drawPent(r){ctx.fillStyle='#2a1e1a';ctx.fillRect(r.x,r.y,r.w,r.h);ctx.fillStyle='rgba(255,255,255,.03)';for(let y=r.y;y<r.y+r.h;y+=24)ctx.fillRect(r.x,y,r.w,2);
 ctx.fillStyle='#5a1420';ctx.fillRect(r.x+r.w*.3,r.y+200,r.w*.5,r.h-300);ctx.strokeStyle='#c9a227';ctx.lineWidth=3;ctx.strokeRect(r.x+r.w*.3+10,r.y+210,r.w*.5-20,r.h-320);
 const g=ctx.createLinearGradient(0,r.y,0,r.y+180);g.addColorStop(0,'rgba(255,80,30,.35)');g.addColorStop(1,'rgba(255,80,30,0)');ctx.fillStyle=g;ctx.fillRect(r.x,r.y,r.w,180);
 const blown=!!M.a7pent;for(let x=r.x+10;x<r.x+r.w-10;x+=60){ctx.fillStyle=blown?'rgba(160,190,210,.25)':'rgba(160,200,230,.55)';ctx.fillRect(x,r.y+4,54,14);if(blown){ctx.strokeStyle='rgba(230,240,255,.7)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+8,r.y+4);ctx.lineTo(x+30,r.y+18);ctx.moveTo(x+44,r.y+4);ctx.lineTo(x+20,r.y+18);ctx.stroke()}}
 ctx.fillStyle='#2a1a10';ctx.fillRect(r.x+r.w*.62+60,r.y+100,50,40);
 const ex=R7.pent.exit;ctx.fillStyle='#14171c';ctx.fillRect(ex.x-30,ex.y-50,60,100);ctx.strokeStyle='rgba(255,90,90,'+(.5+.4*Math.sin(GT*6))+')';ctx.lineWidth=3;ctx.strokeRect(ex.x-30,ex.y-50,60,100);label('ROOF STAIRS',ex.x-10,ex.y+66,11,'#ff8a7a');
 ctx.strokeStyle='#14171c';ctx.lineWidth=12;ctx.strokeRect(r.x+6,r.y+6,r.w-12,r.h-12);label("VIPER TOWER · SILAS'S PENTHOUSE",r.cx,r.y+r.h-24,13,'#d7263d')}
{const _xg=xGround;xGround=function(){_xg();if(state!=='play'&&state!=='paused'&&state!=='ending')return;
 R7.f.forEach((r,k)=>{if(vis(r.cx,r.cy,r.w))a7drawFloor(r,k)});if(vis(R7.roof.cx,R7.roof.cy,R7.roof.w))a7drawRoof(R7.roof);if(vis(R7.pent.cx,R7.pent.cy,R7.pent.w))a7drawPent(R7.pent);
 /* the lava coming down Mount Caldor towards Caldor Springs */
 const Lv=M.a7lava;if(Lv&&vis(VOLC.x,VOLC.y,4000)){const to=Lv.to,a=Math.atan2(to.y-VOLC.y,to.x-VOLC.x),d=hyp(to.x-VOLC.x,to.y-VOLC.y),r0=VOLC.R*.35,r1=lerp(VOLC.R*.55,d,Lv.f);
  const pts=[];for(let s=r0;s<=r1;s+=60){const w=Math.sin(s*.01+GT*.4)*40;pts.push({x:VOLC.x+Math.cos(a)*s-Math.sin(a)*w,y:VOLC.y+Math.sin(a)*s+Math.cos(a)*w})}pts.push({x:VOLC.x+Math.cos(a)*r1,y:VOLC.y+Math.sin(a)*r1});
  ctx.lineCap='round';ctx.lineJoin='round';a6pathLine(pts,260,'rgba(255,80,20,.22)');a6pathLine(pts,170,'#7a1f0c');a6pathLine(pts,120,'#d9401a');a6pathLine(pts,60,'rgba(255,190,60,'+(.7+.2*Math.sin(GT*3))+')');ctx.lineCap='butt';
  const e=pts[pts.length-1];ctx.fillStyle='rgba(255,220,120,.5)';ctx.beginPath();ctx.arc(e.x,e.y,70+8*Math.sin(GT*5),0,TAU);ctx.fill();label('LAVA',e.x,e.y-110,12,'#ffb02e')}
 if(M.a7pools)for(const l of M.a7pools){if(!vis(l.x,l.y,l.r+20))continue;const p=.75+.25*Math.sin(GT*5+l.x);ctx.fillStyle='rgba(60,20,10,.7)';ctx.beginPath();ctx.arc(l.x,l.y,l.r*1.1,0,TAU);ctx.fill();
  ctx.fillStyle='rgba(255,'+Math.round(90+50*p)+',30,.85)';ctx.beginPath();ctx.arc(l.x,l.y,l.r*.85,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,230,120,'+(.5*p)+')';ctx.beginPath();ctx.arc(l.x+4,l.y-3,l.r*.4,0,TAU);ctx.fill()}
 if(M.a7ally)for(const a of M.a7ally){const c=a.c;if(vis(c.x,c.y,60))label(c.ally,c.x,c.y-40,10,'#7cfc9a')}
 if(M.a7conv)for(const c of M.a7conv){if(c.cv&&!c.cv.stop&&vis(c.x,c.y,60))label('CONVOY',c.x,c.y-40,10,'#ffc93c')}
 const D=M.a7dolly;if(D&&!D.dead&&vis(D.x,D.y,60)){label('DOLLY',D.x,D.y-36,10,'#ff5a7a');ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(D.x-24,D.y-28,48,5);ctx.fillStyle='#ff5a7a';ctx.fillRect(D.x-24,D.y-28,48*clamp(D.hp/D.max,0,1),5)}}}

/* ---------- on the screen: the ash cloud on the salt flats ---------- */
{const _xs=xScreen;xScreen=function(){_xs();if(state!=='play'||P.room)return;const k=a7smooth(a7ease('a7ash',M.a7ashK?1:0,1.4));if(k<=0)return;
 const z=WMX.a/DPR,sx=(P.x*WMX.a+WMX.e)/DPR,sy=(P.y*WMX.a+WMX.f)/DPR;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
 const r0=(70+(1-k)*900)*z,r1=(240+(1-k)*1400)*z,g=ctx.createRadialGradient(sx,sy,r0,sx,sy,r1);g.addColorStop(0,'rgba(118,110,102,0)');g.addColorStop(1,'rgba(118,110,102,'+(.96*k).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='rgba(210,204,196,'+(.6*k).toFixed(3)+')';for(let q=0;q<110;q++){const x=(h2(q,1,4)*W+GT*(26+q%7*7))%W,y=(h2(q,2,4)*H+GT*(44+q%5*13))%H;ctx.fillRect(x,y,2,2)}ctx.restore()}}
/* two cutscenes: Calloway in the Redwell rail yards, and Silas's offer in the penthouse */
Object.assign(SCENES,{
 calloway:{set:'railyard',cast:['Calloway','Dez'],key:1,rim:'#ff7a3c',tint:'rgba(60,40,30,.22)',dust:1,keyc:'#ffd0b0',title:['REDWELL RAIL YARDS','The eruption · ash in her hair'],bokeh:['#ff7a3c','#c9c3bc']},
 offer:{set:'penthouse',cast:['Silas','Dez'],key:1,rim:'#ff5a36',tint:'rgba(120,20,10,.24)',keyc:'#ffc0a0',title:['VIPER TOWER','The penthouse · Mount Caldor burning in the window'],bokeh:['#ff5a36','#ffd27a']}});
for(const[mn,start,key]of[['The Convoy',"Dez Halloran. I've been one step",'calloway'],['The Big Boss','Enough. Enough!','offer']]){const m=MIS.find(q=>q.n===mn);if(!m)continue;const f=m.steps;
 m.steps=function(){const arr=f.apply(this,arguments);for(const s of arr)if(s&&s.k==='talk'&&s.lines&&s.lines[0]&&String(s.lines[0][1]).startsWith(start)){s.cine=key;break}return arr};
 if(window.ASH_CINES&&window.ASH_CINES.push)window.ASH_CINES.push([mn,start,key])}

/* the endings as cutscenes: the arrest, Nan's shop the morning after, and the top floor alone */
Object.assign(SCENES,{
 arrest:{set:'penthouse',cast:['Calloway','Silas','Dez'],key:1,rim:'#9fb7d6',tint:'rgba(20,30,60,.2)',keyc:'#cfe0ff',title:['VIPER TOWER','The penthouse · glass on the floor'],bokeh:['#5ab0ff','#ff5a36']},
 endA:{set:'shop',cast:['Nan','Dez','Monty'],key:-1,rim:'#ffd59a',tint:'rgba(255,190,120,.05)',keyc:'#fff0d6',title:["NAN'S SHOP",'The Old Wharf · the morning after'],bokeh:['#ff9a3c','#ffd27a']},
 endB:{set:'penthouse',cast:['Dez','Rusty'],key:1,rim:'#ff5a36',tint:'rgba(120,20,10,.26)',keyc:'#ffc0a0',title:['VIPER TOWER','The top floor · alone'],bokeh:['#ff5a36','#ffd27a']}});
/* desks on the tower floors: solid, so you can take cover behind them */
let T7DESK=false;
function t7desks(){if(T7DESK)return;T7DESK=true;for(const r of R7.f)for(let q=0;q<6;q++){const x=r.x+180+(q%3)*220,y=r.y+150+Math.floor(q/3)*220,b=addB(x,y,110,46,.02,'#4a4e58','t7desk','');b.indoor=1}
 const r=R7.pent,b=addB(r.x+r.w*.62,r.y+150,170,60,.02,'#4a2a1a','t7pdesk','');b.indoor=1}
{const _u=update;update=function(dt){const r=_u(dt);if(!T7DESK&&state==='play')try{t7desks()}catch(e){}return r}}
{const _di=drawIndoor;drawIndoor=function(b){const d=b.deco;
 if(d==='t7desk'){ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(b.x+4,b.y+5,b.w,b.h);ctx.fillStyle='#4a4e58';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.fillStyle='#5a606c';ctx.fillRect(b.x+3,b.y+3,b.w-6,b.h-6);
  ctx.fillStyle='#1a1c22';ctx.fillRect(b.x+12,b.y+8,30,20);ctx.fillStyle='#5ab0ff';ctx.fillRect(b.x+14,b.y+10,26,14);ctx.fillStyle='#e8e2d6';ctx.fillRect(b.x+60,b.y+12,24,16);return}
 if(d==='t7pdesk'){ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(b.x+5,b.y+6,b.w,b.h);ctx.fillStyle='#4a2a1a';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.fillStyle='#5a3422';ctx.fillRect(b.x+4,b.y+4,b.w-8,b.h-8);ctx.fillStyle='#c9a227';ctx.fillRect(b.x+20,b.y+20,14,10);return}
 return _di(b)}}
/* in the tower, only the room you're in is shown: everything around it is black, so the other floors can't be seen */
{const _da=eggsDrawAir;eggsDrawAir=function(){const out=_da.apply(this,arguments);try{if(state==='play'||state==='paused'||state==='ending'){const r=t7room(P.x,P.y);if(r){const m=12,B=4000;
 ctx.save();ctx.fillStyle='#000';ctx.beginPath();ctx.rect(r.x-B,r.y-B,r.w+2*B,r.h+2*B);ctx.rect(r.x-m,r.y-m,r.w+2*m,r.h+2*m);ctx.fill('evenodd');ctx.restore()}}}catch(e){}return out}}

/* mission vehicles that aren't yours to drive: Fred's helicopter, the convoy, the crews' trucks, Dolly's boat, the patrol boats */
{const _ee=enterExit;enterExit=function(){if(P.car)return _ee.apply(this,arguments);const bl=cars.filter(c=>c.noEnter&&!c.wreck);for(const c of bl)c.wreck=true;try{return _ee.apply(this,arguments)}finally{for(const c of bl)c.wreck=false}}}
/* after failing the last mission, it waits for you at the tower door instead of restarting wherever you are */
{const _f=failMission;failMission=function(){if(M.act&&M.act.n==='The Big Boss')M.act.auto=0;return _f.apply(this,arguments)}}
