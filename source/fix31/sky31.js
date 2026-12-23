/* ================= sky31: towers with a purpose =================
   Ashlands Bank Tower: points for cash like any bank, plus a savings account the police and the hospital can't touch, with interest.
   The Emporium: seven shops on seven floors. The Meridian: a bed for any hour, and a lookout that opens up the map. */
(function(){
'use strict';
if(!window.SKYLOTS31||typeof openMenu!=='function'){console.warn('sky31: hooks missing');return}
const RATE=.1,CAP=1000,DAY=360,fmt=n=>Math.round(n).toLocaleString(),KIND={tower:'bank',store:'store',hotel:'hotel'},NAMES={tower:'Bank tower',store:'Department store',hotel:'Hotel and lookout'};
if(typeof ZNAME!=='undefined')Object.assign(ZNAME,NAMES);if(typeof ZI!=='undefined')Object.assign(ZI,{tower:['#9fe8c0','$'],store:['#ff8fab','E'],hotel:['#9fd0ff','H']});if(typeof ACT_MENU!=='undefined')Object.assign(ACT_MENU,{tower:1,store:1,hotel:1});
const sav=()=>P.st.sav|0;
/* savings grow all the time you play: 10% a game day (six minutes), up to $1,000 a day, paid in every ten seconds.
   Cents are kept, so even $20 grows. Four times a day a message says what came in. */
const STEP=DAY/36;{const _e=eggsUpd;eggsUpd=function(dt){_e.apply(this,arguments);if(state!=='play'||!(sav()>0))return;const S=P.st;S.savT=(S.savT||0)+dt;if(S.savT<STEP)return;let got=0;
 while(S.savT>=STEP){S.savT-=STEP;S.savC=(S.savC||0)+Math.min(CAP,sav()*RATE)/36;const i=Math.floor(S.savC);if(i>0){S.savC-=i;S.sav=sav()+i;S.savI=(S.savI|0)+i;got+=i}S.savN=(S.savN|0)+1}
 S.savQ=(S.savQ|0)+got;if(S.savN>=9){S.savN=0;if(S.savQ>0)toast('Your savings grew by $'+fmt(S.savQ)+' · now $'+fmt(sav()),'#9fe8c0');S.savQ=0}}}
{const _z=zonesUpd;zonesUpd=function(){const was=P.inZone;_z.apply(this,arguments);const z=P.inZone;if(z&&z!==was&&KIND[z.t]&&!menu&&state==='play'){if(P.car)toast('Hop out to go in to '+z.n,'#9fe8c0');else openMenu(KIND[z.t],z)}}}
const item=(box,t,pr,ok,fn)=>{const b=addItem(box,t,pr,ok,fn);if(b&&b.style)b.style.color='var(--bone)';return b};
const head=(t,s)=>{$('#mTitle').textContent=t;$('#mSub').textContent=s};
const done=box=>{showOv('#menu',true);const f=box.querySelector('button:not([disabled])')||$('#mClose');f.focus({preventScroll:true})};
const FLOORS=[['food','Ground floor: Food Hall','Food Hall'],['clothes','1st floor: Threads Clothing','Threads'],['barber','2nd floor: Barber','Barber'],['gym','3rd floor: Iron Gym','Gym'],['guns','4th floor: Sporting guns','Sporting guns'],['bikes','5th floor: Bikes','Bikes'],['surplus','6th floor: Army surplus','Surplus']];
{const _o=openMenu;openMenu=function(kind,z){
 if(kind==='bank'&&z&&z.t==='tower'){if(menu)return;_o.apply(this,arguments);if(menu!=='bank')return;const box=$('#mList'),s=sav(),again=()=>{save();menu=null;openMenu('bank',z)};$('#mTitle').textContent=z.n;$('#mSub').textContent+=' · Savings: $'+fmt(s)+(P.st.savI>0?' ($'+fmt(P.st.savI)+' of it interest)':'')+' · grows 10% a day, safe from arrest';
  const put=n=>{if(n<1||n>P.cash)return;P.cash-=n;P.st.sav=sav()+n;sfx('buy');toast('Saved $'+fmt(n),'#9fe8c0');again()},take=n=>{if(n<1||n>sav())return;P.st.sav=sav()-n;P.cash+=n;sfx('buy');toast('Took out $'+fmt(n),'#7cfc9a');again()};
  item(box,'Savings: put in $100',null,P.cash>=100,()=>put(100));item(box,'Savings: put in $1,000',null,P.cash>=1000,()=>put(1000));item(box,'Savings: put in all your cash'+(P.cash>0?' ($'+fmt(P.cash)+')':''),null,P.cash>0,()=>put(P.cash));item(box,'Savings: take out $1,000',null,s>=1000,()=>take(1000));item(box,'Savings: take out everything'+(s?' ($'+fmt(s)+')':''),null,s>0,()=>take(sav()));
  const f=box.querySelector('button:not([disabled])')||$('#mClose');f.focus({preventScroll:true});return}
 if(kind==='store'){if(menu)return;menu=kind;paused=true;const box=$('#mList');box.innerHTML='';head(z.n,'Seven floors, one lift. Cash: $'+P.cash.toLocaleString());
  for(const[k,t,n]of FLOORS)item(box,t,null,true,()=>{closeMenu();sfx('door');openMenu(k,{t:'shopc',shop:k,C:z.C,n,door:z.door,x:z.x,y:z.y,w:z.w,h:z.h,floor31:z})});done(box);return}
 if(kind==='hotel'){if(menu)return;menu=kind;paused=true;const box=$('#mList');box.innerHTML='';const hot=stars()>0,mis=!!M.act;head(z.n,mis?'No check-in during a mission.':hot?'Reception can hear the sirens. Lose the cops first.':'Cash: $'+P.cash.toLocaleString()+' · Health '+Math.ceil(P.hp)+'/'+P.maxHp);const ok=!mis&&!hot,bed=(t,l)=>item(box,'Sleep until '+l+': full health, and the game is saved',80,ok&&P.cash>=80,()=>{P.cash-=80;closeMenu();const f=$('#fade');f.hidden=false;f.style.opacity=1;paused=true;setTimeout(()=>{const now=((GT-DAYOFF)/360+.32)%1,g=((t-now)%1+1)%1;DAYOFF-=g*360;if(sav()>0)P.st.savT=(P.st.savT||0)+g*360;P.hp=P.maxHp;P.warm=1;paused=false;f.style.opacity=0;setTimeout(()=>f.hidden=true,400);save();toast('Slept like a log. It is '+l+' now','#9fd0ff')},900)});
  bed(.3,'morning');bed(.5,'noon');bed(.74,'sunset');bed(.92,'night');item(box,'Lookout on the 60th floor: shows the country around the city on your map',30,!mis&&P.cash>=30,()=>{P.cash-=30;closeMenu();const C=z.C;startCut({kind:'deck31',dur:7,from:{x:P.x,y:P.y},to:{x:P.x,y:P.y},dest:{x:P.x,y:P.y},C});fogReveal(C.cx,C.cy,9500);P.st.deck31=1;save()});done(box);return}
 return _o.apply(this,arguments)}}
/* leaving a floor of the Emporium takes you back to the lift, not out to the street. The Leave button stays in sight under a long
   list, and Esc or E closes every one of these menus (the station, airport, helicopter, bungy and house menus ignored them) */
{let lift=null,at=-1;const lb=$('#mClose'),name=()=>{lb.textContent=lift?'Back to the lift':'Leave'};
 const _o=openMenu;openMenu=function(kind,z){const r=_o.apply(this,arguments);if(menu===kind){lift=z&&z.floor31||null;if(lift)at=FLOORS.findIndex(f=>f[0]===kind);name();const c=lb.closest('.card');if(c)c.scrollTop=0}return r};
 const _c=closeMenu;closeMenu=function(){lift=null;name();return _c.apply(this,arguments)};
 const leave=()=>{const z=lift;closeMenu();if(!z||state!=='play'||!P.alive||menu)return;sfx('door');openMenu('store',z);const b=$('#mList').children[at];if(b)b.focus({preventScroll:true})};
 lb.onclick=()=>{lb.blur();leave()};
 addEventListener('keydown',e=>{if(!lift||!menu||$('#menu').hidden||!(e.code==='Escape'||e.code==='KeyE'&&menu!=='counter'))return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)leave()},true);
 if(typeof ACT_MENU!=='undefined')Object.assign(ACT_MENU,{station:1,airport:1,heli:1,bungy:1,prop:1});
 const s=document.createElement('style');s.textContent='#menu .btns{position:sticky;bottom:calc(clamp(20px,4vw,32px)*-1);z-index:2;margin:14px -8px 0;padding:12px 8px 14px;background:#17110e}';document.head.append(s);}
/* the view from the lookout */
const hs=(i,k)=>{const s=Math.sin(i*91.7+k*47.3)*24634.63;return s-Math.floor(s)};
{const _d=drawCut;drawCut=function(){if(CUT.kind!=='deck31')return _d.apply(this,arguments);const T=CUT.t,nt=clamp(dark/.6,0,1),tod=((GT-DAYOFF)/360+.32)%1,dusk=clamp(1-Math.abs(tod-.76)/.09,0,1),mx=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),c=(a,o=1)=>`rgba(${a[0]|0},${a[1]|0},${a[2]|0},${o})`,hz=H*.44,pan=(T/CUT.dur-.5)*W*.35;
 const top=mx(mx([70,140,214],[13,17,46],nt),[104,66,130],dusk*.7),low=mx(mx([206,230,242],[46,46,104],nt),[255,154,86],dusk*.85),g=ctx.createLinearGradient(0,0,0,hz);g.addColorStop(0,c(top));g.addColorStop(1,c(low));ctx.fillStyle=g;ctx.fillRect(0,0,W,hz+2);
 if(nt>.4){ctx.fillStyle='#fff';for(let i=0;i<90;i++){ctx.globalAlpha=nt*hs(i,1);ctx.fillRect(hs(i,2)*W,hs(i,3)*hz*.9,1.7,1.7)}ctx.globalAlpha=1}
 const sea=ctx.createLinearGradient(0,hz,0,H);sea.addColorStop(0,c(mx([120,190,214],[34,42,88],nt)));sea.addColorStop(1,c(mx([44,116,160],[14,20,48],nt)));ctx.fillStyle=sea;ctx.fillRect(0,hz,W,H-hz);ctx.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<60;i++){const y=hz+hs(i,4)**2*H*.3+3;ctx.fillRect((hs(i,5)*W*1.4+T*9-pan*.1)%(W*1.2)-W*.1,y,16+hs(i,6)*40,1.6)}
 for(const[par,y0,hh,wd,m]of[[.25,hz+H*.09,H*.16,34,.72],[.5,hz+H*.24,H*.28,58,.86],[1,H*1.04,H*.42,104,1]]){const n=Math.ceil(W*1.6/wd);for(let i=-2;i<n;i++){const x=i*wd-W*.3-pan*par,h=hh*(.35+hs(i,wd)*.85),w=wd*(.72+hs(i,wd+1)*.22),base=[[96,112,136],[150,132,116],[70,100,128],[172,164,152],[112,86,92]][(hs(i,wd+2)*5)|0],col=mx(mx(base,low,(1-m)*.9),[18,20,40],nt*.78);ctx.fillStyle=c(col);ctx.fillRect(x,y0-h,w,H);ctx.fillStyle=c(mx(col,[255,255,255],.14));ctx.fillRect(x,y0-h,w,3);ctx.fillStyle=c(mx(col,[0,0,0],.2));ctx.fillRect(x+w*.72,y0-h+3,w*.28,H);if(hs(i,wd+3)>.7){ctx.fillStyle=c(mx(col,[0,0,0],.3));ctx.fillRect(x+w*.46,y0-h-hh*.13,2.5,hh*.13);if(nt>.3){ctx.fillStyle=Math.sin(T*4+i)>0?'#ff4040':'#701818';circ(x+w*.46+1,y0-h-hh*.13,2.4)}}
   const s=wd/11;for(let a=0;a<Math.floor(w/s)-1;a++)for(let b=0;b<Math.min(26,Math.floor(h/(s*1.5)));b++){const on=hs(i*31+a*7+b,wd)>.45;ctx.fillStyle=nt>.3?(on?`rgba(255,216,140,${.85*m})`:'rgba(10,12,26,.5)'):(on?'rgba(210,234,248,.5)':'rgba(30,44,62,.35)');ctx.fillRect(x+s*(.7+a),y0-h+s*(1+b*1.5),s*.58,s*.85)}}}
 /* the window you are looking through */ctx.fillStyle='#14161e';for(const k of[0,.333,.667,1])ctx.fillRect(W*k-7,0,14,H);ctx.fillRect(0,0,W,Math.max(46,H*.08));ctx.fillRect(0,H*.87,W,H);ctx.fillStyle='#c9d4e6';ctx.fillRect(0,H*.87,W,5);ctx.save();ctx.globalAlpha=.07;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(W*.1,0);ctx.lineTo(W*.22,0);ctx.lineTo(W*.02,H);ctx.lineTo(-W*.1,H);ctx.fill();ctx.restore();
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=(W<560?22:32)+'px Anton, sans-serif';otext('THE MERIDIAN LOOKOUT',W/2,H*.915,'#ffc93c',5);ctx.font='600 '+(W<560?12:15)+'px Barlow, sans-serif';otext('60 floors up. The country around '+CUT.C.n+' is on your map now',W/2,H*.96,'#fff',3);
 const f=Math.max(1-T/.4,1-(CUT.dur-T)/.4);if(f>0){ctx.fillStyle=`rgba(0,0,0,${clamp(f,0,1)})`;ctx.fillRect(0,0,W,H)}}}
/* savings are on the pause screen */
{const _p=togglePause;togglePause=function(){const r=_p.apply(this,arguments);if(menu==='pause'&&sav()>0){const g=$('#prog');if(g){const d=document.createElement('div'),e=document.createElement('b');e.textContent='$'+fmt(sav());d.append(e,'Savings');g.append(d)}}return r}}
window.SKY31={lots:SKYLOTS31};console.log('sky31: '+SKYLOTS31.map(q=>q.z.n+' in '+q.C.n).join(', '));
})();
