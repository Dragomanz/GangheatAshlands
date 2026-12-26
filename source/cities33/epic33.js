/* ================= THE BIG SIDE MISSIONS (V.1B): what the five of them share =================
   A cutscene at the start and one at the end, a camera that can be taken over, a card that counts up what you earned, another go
   from the last checkpoint when it went wrong, a whole-screen stage for a machine you work by hand, and light for the night.
   The jobs themselves: portjob33.js, saltrace33.js, cyclone33.js, fire33.js, contest33.js. */
(function(){
'use strict';
if(typeof SJOBS==='undefined'||!window.FILM32||!window.ART32A||typeof ggCam!=='function'){console.warn('epic33: hooks missing');return}
const S=SJOBS,F=FILM32,TAU=Math.PI*2,E=window.EPIC33={next:null,cam:null,err:{},list:[],stage:null},
 oops=E.oops=(k,e)=>{if(!E.err[k]){E.err[k]=String(e&&e.stack||e).slice(0,400);console.warn('epic33 '+k,e)}};
E.rnd=(a,b)=>a+Math.random()*(b-a);
E.note=(...a)=>{if(window.TRAIN31&&TRAIN31.note)TRAIN31.note(...a)};
E.calm=()=>{for(const k in keys)keys[k]=false;mDown=false;touchFire=false;touchNos=false;joy.x=joy.y=0;if(joy.sx!==undefined)joy.sx=joy.sy=0};
E.money=n=>'$'+Math.round(n).toLocaleString('en-US');
E.time=t=>{t=Math.max(0,t);const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(1)};
E.hard=()=>clamp(DIFF.eN||1,.75,1.35);

/* ---------- people the five jobs bring along: the older small portraits need them too ---------- */
E.person=(n,o)=>{if(typeof CAST!=='undefined'&&!CAST[n])CAST[n]={...CAST[o.like||'Kel'],...o}};

/* ---------- a cutscene anywhere, then the game goes on with then() ---------- */
let wait=null;
E.scene=(key,lines,then)=>{E.next=null;if(state!=='play'){if(then)then();return}
 let ok=false;try{ok=F.on!==false&&F.usable(key)}catch(e){}E.calm();if(P.car)P.car.vx=P.car.vy=0;
 TALK.lines=lines;TALK.i=0;TALK.t=0;TALK.ct=0;TALK.cine=ok?key:null;TALK.on=true;wait={lines,then}};
/* the pictures of a scene that is about to come are drawn while you play */
E.soon=(key,lines)=>{E.next=F.usable(key)?{cine:key,lines}:null};
E.def=(key,sc,more)=>{SCENES[key]={key:-1,rim:'#ffd08a',tint:'rgba(0,0,0,0)',keyc:'#fff1d6',...sc};if(more&&F.MORE)F.MORE[key]=more};

/* ---------- the camera ---------- */
{const _g=ggCam;ggCam=function(dt,base){const q=_g.apply(this,arguments);if(E.cam&&state==='play')try{const r=E.cam(dt,base,q);if(r)return r}catch(e){oops('cam',e);E.cam=null}return q}}

/* ---------- a card in the middle of the screen: what you earned, or another go ---------- */
const st=document.createElement('style');st.textContent=`
#epic33{position:fixed;inset:0;z-index:24;display:grid;place-items:center;padding:12px;background:radial-gradient(ellipse at 50% 42%,rgba(20,10,30,.28),rgba(6,4,10,.84));opacity:0;transition:opacity .3s}
#epic33[hidden]{display:none}#epic33.on{opacity:1}
#epic33 .c{width:min(520px,100%);max-height:calc(100vh - 24px);overflow:auto;background:linear-gradient(180deg,#241c22,#141015);border:2px solid #000;border-radius:14px;box-shadow:0 0 0 2px rgba(255,201,60,.55),0 26px 70px rgba(0,0,0,.7);padding:22px 24px 20px;transform:translateY(16px) scale(.97);transition:transform .35s cubic-bezier(.2,1.4,.4,1)}
#epic33.on .c{transform:none}#epic33.bad .c{box-shadow:0 0 0 2px rgba(255,90,54,.6),0 26px 70px rgba(0,0,0,.7)}
#epic33 h3{margin:0;font:400 38px/1.05 Anton,Impact,sans-serif;letter-spacing:.02em;color:#ffc93c;text-shadow:0 3px 0 #000}
#epic33.bad h3{color:#ff6a4a}#epic33 p{margin:7px 0 0;font:500 16px/1.35 Barlow,sans-serif;color:#e9e2d8}
#epic33 .r{display:flex;justify-content:space-between;gap:14px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.09);font:600 16px Barlow,sans-serif;color:#d9d2c8;opacity:0;transform:translateX(-10px);transition:opacity .25s,transform .25s}
#epic33 .r.i{opacity:1;transform:none}#epic33 .r b{color:#fff;white-space:nowrap}#epic33 .r.m b{color:#ff8a7a}#epic33 .rs{margin:14px 0 0}
#epic33 .t{display:flex;justify-content:space-between;align-items:baseline;margin:12px 0 0;font:400 22px Anton,Impact,sans-serif;color:#fff}#epic33 .t b{font-weight:400;font-size:36px;color:#7cfc9a}
#epic33 .bs{display:flex;gap:10px;margin:18px 0 0;flex-wrap:wrap}#epic33 button{flex:1 1 150px;min-height:46px;font:400 18px Anton,Impact,sans-serif;letter-spacing:.03em;border-radius:10px;border:2px solid #000;background:#ffc93c;color:#1a1210;cursor:pointer;padding:8px 14px}
#epic33 button+button{background:#3a3138;color:#fff}#epic33 button:focus-visible{outline:3px solid #fff;outline-offset:2px}
@media (max-height:430px){#epic33 .c{padding:13px 18px 14px}#epic33 h3{font-size:28px}#epic33 .r{padding:3px 0;font-size:14.5px}#epic33 .rs{margin-top:8px}#epic33 .t{margin-top:6px}#epic33 .t b{font-size:28px}#epic33 .bs{margin-top:10px}#epic33 button{min-height:40px;padding:5px 12px}}`;document.head.append(st);
const el=document.createElement('div');el.id='epic33';el.hidden=true;el.setAttribute('role','dialog');document.body.append(el);
for(const ev of['pointerdown','pointerup','pointermove','mousedown','mouseup','touchstart','touchmove','touchend','click'])el.addEventListener(ev,e=>e.stopPropagation(),{passive:true});
let card=null;
/* o: {bad,title,sub,rows:[[label,value,minus]],total,buttons:[[text,fn]]} */
E.card=o=>{E.shut();E.calm();card=o;menu='epic33';paused=true;el.className=o.bad?'bad':'';el.innerHTML='';const c=document.createElement('div');c.className='c';const add=(t,k,s)=>{const q=document.createElement(t);if(k)q.className=k;if(s!==undefined)q.textContent=s;c.append(q);return q};
 el.setAttribute('aria-label',o.title);add('h3','',o.title);if(o.sub)add('p','',o.sub);const T=[];
 if(o.rows&&o.rows.length){const w=add('div','rs');for(const[a,b,m]of o.rows){const r=document.createElement('div');r.className='r'+(m?' m':'');const s=document.createElement('span');s.textContent=a;const v=document.createElement('b');v.textContent=b;r.append(s,v);w.append(r);T.push(r)}}
 let tb=null;if(o.total!==undefined){const t=add('div','t');const s=document.createElement('span');s.textContent=o.tl||'Paid';tb=document.createElement('b');tb.textContent=E.money(0);t.append(s,tb)}
 const bs=add('div','bs');for(const[t,f]of o.buttons||[['Continue',null]]){const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{if(card!==o)return;E.shut();if(f)try{f()}catch(e){oops('card',e)}};bs.append(b)}
 el.append(c);el.hidden=false;o.t0=performance.now();setTimeout(()=>{if(card===o)el.classList.add('on')},24);T.forEach((r,i)=>setTimeout(()=>{if(card===o){r.classList.add('i');sfx('blip',.35)}},260+i*190));
 if(tb){const t0=performance.now()+300+T.length*190,go=()=>{if(card!==o)return;const k=clamp((performance.now()-t0)/900,0,1);tb.textContent=E.money(o.total*(1-(1-k)*(1-k)*(1-k)));if(k<1)setTimeout(go,33);else sfx('buy',.8)};go()}
 setTimeout(()=>{if(card===o)bs.firstChild.focus({preventScroll:true})},60)};
E.shut=()=>{if(!card)return;card=null;el.hidden=true;el.classList.remove('on');if(menu==='epic33'){menu=null;paused=false}E.calm()};
E.up=()=>!!card;
addEventListener('keydown',e=>{if(!card)return;const k=e.code,bs=[...el.querySelectorAll('button')];if(/^(F\d+|Meta|Control|Alt)/.test(k))return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat||performance.now()-card.t0<350)return;const i=Math.max(0,bs.indexOf(document.activeElement));
 if(k==='Enter'||k==='Space'||k==='KeyE'||k==='NumpadEnter')bs[i].click();else if(k==='Escape')bs[bs.length-1].click();else if(/^(Tab|Arrow|KeyA|KeyD)/.test(k))bs[(i+1)%bs.length].focus()},true);
/* it went wrong: go again from the last checkpoint, or leave it. again() starts it, leave() is optional */
E.fail=(name,why,again,leave)=>{const j=S.cur;if(j){S.end()}sfx('fail');E.next=null;E.card({bad:1,title:name,sub:why,buttons:[['Try again',again],['Leave it',leave||(()=>{})]]})};

/* ---------- the whole screen for something else: a crane, a rack of boards. o: {draw(dt),upd(dt),key(code),end} ---------- */
let gt=0;
E.open=o=>{E.calm();E.stage=o;gt=performance.now();document.body.classList.add('stage33')};
E.close=()=>{E.stage=null;document.body.classList.remove('stage33');E.calm()};
{const c=document.createElement('style');c.textContent='.stage33 #tbW,.stage33 #tbD,.stage33 #tbM,.stage33 #tbN,.stage33 #tbE{visibility:hidden}';document.head.append(c)}
const block=e=>{const o=E.stage;if(!o||paused||menu||mapOpen)return;const k=e.code;if(/^(Escape|KeyP|F\d+|Meta.*|Control.*|Alt.*)$/.test(k))return;e.preventDefault();e.stopImmediatePropagation();const d=e.type==='keydown';keys[k]=d;if(d&&!e.repeat&&o.key)try{o.key(k)}catch(q){oops('key',q)}};
addEventListener('keydown',block,true);addEventListener('keyup',block,true);
/* left/right and up/down from keys or from the thumb */
E.axes=()=>{let x=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),y=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);if(TOUCH&&joy.on){x=clamp(joy.sx!==undefined?joy.sx:joy.x,-1,1);y=clamp(joy.sy!==undefined?joy.sy:joy.y,-1,1)}return[x,y]};
{let tf=false;const _u=update;update=function(dt){const o=E.stage;let r;
  if(o&&state==='play'&&!TALK.on&&!CUT.on){if(!paused&&!menu&&!mapOpen){const d=Math.min(dt,.05);GT+=d;if(TOUCH){if(touchFire&&!tf&&o.key)try{o.key('Space')}catch(e){oops('tap',e)}tf=touchFire}try{o.upd(d)}catch(e){oops('stage',e);E.close();S.end()}}}
  else r=_u.apply(this,arguments);
  if(o&&state!=='play')E.close();
  if(wait&&!(TALK.on&&TALK.lines===wait.lines)){const w=wait;wait=null;E.calm();if(w.then&&state==='play')try{w.then()}catch(e){oops('then',e);S.end()}}
  return r}}
{const _r=render;render=function(){const o=E.stage;if(o&&state==='play'&&!TALK.on&&!CUT.on&&!mapOpen){try{ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.lineCap=ctx.lineJoin='round';const n=performance.now(),d=Math.min(.05,(n-gt)/1000);gt=n;o.draw(paused||menu?0:d)}catch(e){oops('draw',e)}return}return _r.apply(this,arguments)}}
{const _s=startGame;startGame=function(){wait=null;E.next=null;E.cam=null;if(E.stage)E.close();E.shut();return _s.apply(this,arguments)}}

/* ---------- the person who hands the job out. o: {id,name,x,y,look,title,colour,pic(24x24 drawing),say,first:[scene,lines],rows()} ---------- */
E.contact=o=>{const I=window.ICON31;if(I&&I.G){I.G[o.id]=[o.colour||'#e0662b',9,1,o.pic];I.leg.push(['@'+o.id,o.map||o.title])}E.list.push(o);
 return S.contact({id:o.id,name:o.name,x:o.x,y:o.y,icon:'!',title:o.title,look:o.look,menu(box,sub){const b=S.busy();if(!b&&o.first)E.soon(...o.first);sub.textContent=b?b+', then come back.':typeof o.say==='function'?o.say():o.say;
  for(const[t,fn,ok]of o.rows())S.item(box,t,null,!b&&ok!==false,()=>{closeMenu();fn()})}})};

/* ---------- things to draw with ---------- */
/* light added on top of the picture, in the world or on a stage */
E.glow=(img,x,y,w,h,a)=>{if(a<=.004)return;const q=ctx.globalAlpha,o=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,a);ctx.drawImage(img,x-w/2,y-(h||w)/2,w,h||w);ctx.globalAlpha=q;ctx.globalCompositeOperation=o};
/* big digits: 3, 2, 1, GO. Returns true while they run */
E.count=null;E.go=(n,fn)=>{E.count={t:n+.6,n,fn,k:n+1}};
{const _h=hud;hud=function(){const r=_h.apply(this,arguments),c=E.count;if(c&&state==='play'&&!mapOpen){try{const k=Math.ceil(c.t-.6),f=c.t-.6-Math.floor(c.t-.6),go=k<=0,s=go?'GO!':String(k),z=(go?1.15+(.6-c.t)*.9:.85+.5*f*f)*Math.min(W,H)*.2,y=H*.4;ctx.save();ctx.globalAlpha=go?clamp(c.t/.35,0,1):1;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=z.toFixed(0)+'px Anton, Impact, sans-serif';ctx.lineJoin='round';ctx.lineWidth=z*.16;ctx.strokeStyle='#120c12';ctx.strokeText(s,W/2,y);const q=ctx.createLinearGradient(0,y-z/2,0,y+z/2);q.addColorStop(0,go?'#d9ffd9':'#fff2c0');q.addColorStop(1,go?'#38d06a':'#ff9a2a');ctx.fillStyle=q;ctx.fillText(s,W/2,y);ctx.restore()}catch(e){oops('count',e)}}return r}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments),c=E.count;if(c&&state==='play'&&!paused&&!TALK.on){c.t-=dt;const k=Math.ceil(c.t-.6);if(k<c.k&&k>0){c.k=k;sfx('blip',.9);E.note(440,.16,.12,'square')}if(k<=0&&c.k>0){c.k=0;E.note(880,.5,.14,'square');sfx('horn',.4);if(c.fn)try{c.fn()}catch(e){oops('go',e)}}if(c.t<=0)E.count=null}return r}}
{const _e=S.end;S.end=function(){E.count=null;E.cam=null;if(E.stage)E.close();return _e.apply(this,arguments)}}
/* a line of the world's ground, for tyre marks, ropes and shadows */
E.pay=(j,n)=>{P.cash+=n;P.st.earned=(P.st.earned||0)+n;S.save()};
/* ---------- the camera flies over the place first, with the name of the job. list: [[x,y,zoom,seconds to the next],...]. A key or a tap ends it ---------- */
let fl=null;E.fly=(list,title,sub,then)=>{fl={list,i:0,t:0,T:0,title,sub,then};E.calm();[cam.x,cam.y,cam.z]=[list[0][0],list[0][1],list[0][2]*clamp(Math.min(W,H)/760,.55,1.25)]};
E.flying=()=>!!fl;E.unfly=()=>{const f=fl;if(!f)return;fl=null;E.calm();if(f.then)try{f.then()}catch(e){oops('fly',e)}};
{const _u=update;update=function(dt){if(fl)E.calm();const r=_u.apply(this,arguments);const f=fl;if(!f)return r;if(state!=='play'||!P.alive||!S.cur){fl=null;return r}if(paused||TALK.on)return r;f.t+=dt;f.T+=dt;let a=f.list[f.i],b=f.list[f.i+1];if(f.t>=a[3]&&f.i<f.list.length-2){f.t-=a[3];f.i++;a=f.list[f.i];b=f.list[f.i+1]}
  /* through the points without stopping */const n=f.list.length,k=clamp(f.t/a[3],0,1),g=f.i===0&&n===2?k*k*(3-2*k):f.i===0?k*k*(2-k)+0*k:f.i===n-2?k*(1+k-k*k):k,B=clamp(Math.min(W,H)/760,.55,1.25);cam.x=lerp(a[0],b[0],g);cam.y=lerp(a[1],b[1],g);cam.z=lerp(a[2],b[2],g)*B;if(f.i===n-2&&f.t>=a[3])E.unfly();return r}}
const cut=e=>{if(!fl||fl.T<.6||paused||menu)return;if(e.type==='keydown'){if(/^(F\d+|Escape|KeyP|Meta|Control|Alt)/.test(e.code))return;e.preventDefault();e.stopImmediatePropagation();if(!/^(Space|Enter|KeyE|KeyF)$/.test(e.code))return}E.unfly()};addEventListener('keydown',cut,true);addEventListener('pointerdown',cut,true);
{const _h=hud;hud=function(){const f=fl;if(!f||mapOpen||state!=='play')return _h.apply(this,arguments);const k=clamp(f.T/.5,0,1),b=Math.round(H*.105*k),e=1-Math.pow(1-clamp((f.T-.25)/.6,0,1),3);ctx.fillStyle='#07060a';ctx.fillRect(0,0,W,b);ctx.fillRect(0,H-b,W,b+1);const z=clamp(W*.062,26,66),y=H-b-z*1.15,x=Math.max(18,W*.05)-60*(1-e);ctx.save();ctx.globalAlpha=e;ctx.textAlign='left';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.font=z.toFixed(0)+'px Anton, Impact, sans-serif';ctx.lineWidth=z*.17;ctx.strokeStyle='#0c080e';ctx.strokeText(f.title,x,y);const q=ctx.createLinearGradient(0,y-z/2,0,y+z/2);q.addColorStop(0,'#fff3c4');q.addColorStop(1,'#ffb02e');ctx.fillStyle=q;ctx.fillText(f.title,x,y);ctx.font='600 '+clamp(z*.36,14,22).toFixed(0)+'px Barlow, sans-serif';otext(f.sub||'',x+2,y+z*.82,'#fff',4);ctx.restore()}}
{const _s=startGame;startGame=function(){fl=null;return _s.apply(this,arguments)}}
{const _e=S.end;S.end=function(){fl=null;return _e.apply(this,arguments)}}

/* ---------- the same boxes, bars and hints as the rest of the game, for a stage ---------- */
E.box=(t,col='#ffc93c')=>{ctx.font='600 16px Barlow, sans-serif';const mw=Math.min(540,W-(TOUCH&&H<480?300:28)),ls=wrap(t,mw-28),h=ls.length*21+16,x=W/2-mw/2,y=14;ctx.fillStyle='rgba(20,18,26,.86)';rrect(ctx,x,y,mw,h,12);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();ctx.textAlign='center';ctx.textBaseline='top';ctx.fillStyle='#fff';ls.forEach((l,i)=>ctx.fillText(l,W/2,y+9+i*21));return y+h+6};
E.bar=(t,f,col,y,w=220)=>{ctx.font='600 14px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext(t,W/2,y+9,'#fff',3);ctx.fillStyle='rgba(15,13,20,.85)';rrect(ctx,W/2-w/2,y+20,w,11,5.5);ctx.fill();if(f>.01){ctx.fillStyle=col;rrect(ctx,W/2-w/2+1.5,y+21.5,Math.max(8,(w-3)*clamp(f,0,1)),8,4);ctx.fill()}return y+38};
E.hint=(t,col='#ffe6a3')=>{ctx.font='600 15px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext(t,W/2,H-(TOUCH?16:22),col,4)};

/* ---------- somebody who walks a round with a torch: any number of corners, a pause at each ---------- */
E.beat=(p,dt)=>{if(p.alert>0){p.alert-=dt;p.a+=ad(p.a,Math.atan2(P.y-p.y,P.x-p.x))*Math.min(1,dt*6);return}if(p.pause>0){p.pause-=dt;p.a+=Math.sin(GT*1.5+p.wi*2)*dt*1.5;return}
 const t=p.wp[p.wi%p.wp.length],d=hyp(t.x-p.x,t.y-p.y);p.stk=d>(p.ld===undefined?1e9:p.ld)-.2?(p.stk||0)+dt:0;p.ld=d;if(d<9||p.stk>1.2){p.wi=(p.wi+1)%p.wp.length;p.pause=E.rnd(.7,1.7);p.ld=1e9;p.stk=0;return}
 const a=Math.atan2(t.y-p.y,t.x-p.x),v=(p.gait||50)*dt;p.a+=ad(p.a,a)*Math.min(1,dt*5);p.x+=Math.cos(a)*v;p.y+=Math.sin(a)*v;p.ph+=v*.16;const h=hitWorld(p.x,p.y,6);if(h){p.x+=h.nx*h.p;p.y+=h.ny*h.p}};
E.guard=(wp,o={})=>mkPed(wp[0].x,wp[0].y,{npc:true,keep:true,st:'walk',shirt:'#24324d',hair:'#111',torch:1,wp,wi:1,pause:E.rnd(0,1.2),alert:0,xu:E.beat,a:Math.atan2(wp[1].y-wp[0].y,wp[1].x-wp[0].x),...o});
/* their beams go into the night light layer, so walls and containers stop them */
E.lights=()=>{};E.torches=()=>[];if(typeof lbEnd==='function'){const _e=window.lbEnd;window.lbEnd=function(){try{const l=S.cur&&!P.room?E.torches():[];if(l.length){const o=ctx.globalAlpha;ctx.globalAlpha=1;for(const p of l){if(p.rm||!p.torch||p.st==='down'||!vis(p.x,p.y,260))continue;const hot=clamp(p.see||0,0,1),c=p.alert>0||hot>.7?'255,120,84':hot>.1?'255,206,130':'255,242,196',R0=186,x=p.x+Math.cos(p.a)*7,y=p.y+Math.sin(p.a)*7;ctx.save();ctx.translate(x,y);ctx.rotate(p.a);for(const[h,k]of[[.60,.16],[.46,.62]]){const g=ctx.createRadialGradient(0,0,4,0,0,R0);g.addColorStop(0,`rgba(${c},${k})`);g.addColorStop(.45,`rgba(${c},${k*.62})`);g.addColorStop(.88,`rgba(${c},${k*.5})`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R0,-h,h);ctx.closePath();ctx.fill()}const q=ctx.createRadialGradient(0,0,0,0,0,26);q.addColorStop(0,`rgba(${c},.9)`);q.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=q;ctx.beginPath();ctx.arc(0,0,26,0,TAU);ctx.fill();ctx.restore()}ctx.globalAlpha=o}if(S.cur&&!P.room)E.lights()}catch(e){oops('torches',e)}return _e.apply(this,arguments)}}
/* does his torch rest on you? 0..1 */
E.look=(g,dt,R0=172)=>{const t=P.car||P,d=hyp(t.x-g.x,t.y-g.y),on=d<=R0&&(d<=30||Math.abs(ad(g.a,Math.atan2(t.y-g.y,t.x-g.x)))<=.44)&&los(g.x,g.y,t.x,t.y);return g.see=clamp((g.see||0)+(on?dt*(d<70?2.6:1.5):-dt),0,1)};
E.marks=l=>{for(const g of l)if(g.see>.08&&!g.rm&&vis(g.x,g.y,40)){const q=TURN33.S(g.x,g.y);ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 24px Barlow, sans-serif';otext(g.see>.7?'!':'?',q[0],q[1]-30*cam.z,g.see>.7?'#ff7a5a':'#ffe08a',5)}};
/* pictures painted once: let go of them when the graphics chip lost everything */
const PIC=E.pics={};E.pic=(k,w,h,f,q=1)=>{let c=PIC[k];if(c)return c;c=PIC[k]=document.createElement('canvas');c.width=Math.ceil(w*q);c.height=Math.ceil(h*q);const g=c.getContext('2d');g.scale(q,q);g.lineCap=g.lineJoin='round';f(g,w,h);return c};E.drop=k=>{const c=PIC[k];if(c){c.width=c.height=1;delete PIC[k]}};
if(window.LOST33)LOST33.add(()=>{for(const k in PIC)delete PIC[k]});
/* ---------- something that stands in the world: four walls that lean with the camera, and a roof painted by draw(g,w,h) in its own units ---------- */
E.lift=(x,y,h)=>[x+(x-cam.x)*h,y+(y-cam.y)*h];
E.block=(x,y,w,h,hf,wall,draw)=>{const b=addB(x-w/2,y-h/2,w,h,hf,wall,'p32','');b.epic=1;b.d33=()=>{const q=[[b.x,b.y],[b.x+w,b.y],[b.x+w,b.y+h],[b.x,b.y+h]],r=q.map(c=>E.lift(c[0],c[1],hf));for(let i=0;i<4;i++){const j=(i+1)%4,nx=[0,1,0,-1][i],ny=[-1,0,1,0][i];if((cam.x-x)*nx+(cam.y-y)*ny<(nx?w:h)/2)continue;ctx.fillStyle=shade(wall,[-.42,-.24,-.12,-.32][i]);ctx.beginPath();ctx.moveTo(...q[i]);ctx.lineTo(...q[j]);ctx.lineTo(...r[j]);ctx.lineTo(...r[i]);ctx.closePath();ctx.fill()}ctx.save();ctx.translate(r[0][0],r[0][1]);ctx.scale(1+hf,1+hf);draw(ctx,w,h);ctx.restore()};return b};
/* no getting out in the middle of it */
E.lock=null;{const _x=enterExit;enterExit=function(){if(E.lock&&S.cur&&P.car){if(GT-(E.lt||-9)>1.5){E.lt=GT;toast(E.lock,'#ffe6a3')}return}return _x.apply(this,arguments)}}
{const _e=S.end;S.end=function(){E.lock=null;return _e.apply(this,arguments)}}
/* 0:58.2 */
E.clock=t=>{const m=Math.floor(t/60),q=t-m*60;return m+':'+(q<10?'0':'')+q.toFixed(1)};
E.nth=n=>n+(n===1?'st':n===2?'nd':n===3?'rd':'th');
console.log('epic33: ready');
})();
