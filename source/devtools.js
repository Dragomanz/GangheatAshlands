/* ---------- dev menu extras: a cutscene player and an FPS / ms recorder ---------- */
(function(){
if(typeof devMissions!=='function')return;
const css=(el,s)=>{el.style.cssText=s;return el};
const mk=(t,fn,alt)=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(alt)b.className='alt';b.onclick=fn;return b};
const head=t=>css(Object.assign(document.createElement('b'),{textContent:t}),'font:16px Bungee,sans-serif;color:#c9b8ff');
const small=t=>css(Object.assign(document.createElement('small'),{textContent:t}),'color:#8f97a8;font:600 12px Rubik,sans-serif');
const box=()=>css(document.createElement('div'),'display:grid;gap:8px;margin-top:10px;padding-top:12px;border-top:1px solid #3d3a47');
const sel=id=>{const s=document.createElement('select');s.id=id;s.style.cssText='font:15px Rubik,sans-serif;padding:9px 10px;border-radius:10px;border:2px solid #4a4658;background:#1d1b24;color:#fff';return s};

/* ===== cutscene player ===== */
const ACTOF=n=>{const i=MIS.findIndex(m=>m.n===n);return i<0?0:i<7?1:i<15?2:3};
function cineList(){const out=[];for(const[mn,start,key]of(window.ASH_CINES||[])){const sc=SCENES[key];if(!sc)continue;out.push({mn,start,key,label:'Act '+ACTOF(mn)+' · '+(sc.title?sc.title[0]:key)+'  ('+mn+')'})}return out}
function cineLines(c){const m=MIS.find(q=>q.n===c.mn);if(!m)return null;let arr=null;try{arr=m.steps()}catch(e){return null}const s=arr&&arr.find(s=>s&&s.k==='talk'&&s.cine===c.key);return s?s.lines:null}
const CQ={list:[],on:false};
function cineStart(c){const lines=cineLines(c);if(!lines){toast('Could not load that cutscene','#ff8a7a');return false}
 if(P.car){P.car.thr=0;P.car.steer=0}TALK.on=true;TALK.lines=lines;TALK.i=0;TALK.t=0;TALK.ct=0;TALK.cine=c.key;CQ.cur=c;return true}
function cinePlay(list){if(M.act&&M.steps&&M.steps[M.si]&&M.steps[M.si].k==='talk'&&TALK.on){toast('Finish this conversation first','#ff8a7a');return}
 if(CUT.on||state!=='play'){toast('Start or load a game first','#ff8a7a');return}
 devClose();CQ.list=list.slice();CQ.on=true;CQ.wait=.25}
/* runs every frame: starts the next cutscene in the queue once the last one has ended */
function cineQueue(dt){if(!CQ.on)return;if(TALK.on||CUT.on||paused)return;if((CQ.wait-=dt)>0)return;const c=CQ.list.shift();if(!c){CQ.on=false;CQ.cur=null;return}
 if(!cineStart(c)){CQ.on=false;return}CQ.wait=.6}
function cineBox(tg){const list=cineList();if(!list.length)return;const b=box(),lab=css(Object.assign(document.createElement('label'),{textContent:'Cutscene',htmlFor:'devCine'}),'font:600 13px Rubik,sans-serif;color:#d8d3df'),s=sel('devCine');
 list.forEach((c,i)=>{const o=document.createElement('option');o.value=i;o.textContent=(i+1)+'. '+c.label;s.append(o)});
 const row=css(document.createElement('div'),'display:grid;grid-template-columns:1fr 1fr;gap:8px');row.append(mk('Play',()=>cinePlay([list[+s.value]])),mk('Play all in order',()=>cinePlay(list),1));
 b.append(head('Cutscenes'),lab,s,row,small(list.length+' of 15 cutscenes are in so far. Esc skips one, E or Space moves on a line.'));tg.append(b)}

/* ===== FPS and ms recorder ===== */
let DLP=null;const getDL=()=>DLP||(DLP=Promise.resolve().then(()=>window.claude.use('downloads')).catch(()=>null));
const MAXF=40000;
const REC={on:false,arm:0,len:0,t0:0,last:0,n:0,lim:0,fr:new Float32Array(MAXF),gm:new Float32Array(MAXF),up:new Float32Array(MAXF),dr:new Float32Array(MAXF),at:new Float32Array(MAXF),slow:[],parts:{},cine:0,talk:0};
window.GG_REC=REC;
function recStart(sec){devClose();Object.assign(REC,{on:false,arm:.6,lim:sec||0,n:0,t0:0,last:0,slow:[],parts:{},cine:0,talk:0,paused:0});recBadge();toast(sec?'Recording '+sec+' s':'Recording. Press F9 to stop','#c9b8ff')}
function recStop(){if(!REC.on&&!REC.arm)return;REC.on=false;REC.arm=0;recBadge();if(REC.n<10){toast('Too short to measure','#ff8a7a');return}recShow()}
/* phTake is called once per drawn frame with the game's own time for that frame; read the parts before they are cleared */
if(typeof phTake==='function'){const _t=phTake;window.phTake=phTake=function(jm){if(REC.on||REC.arm)recFrame(jm);return _t.apply(this,arguments)}}
function recFrame(jm){const now=performance.now(),live=state==='play'&&!paused&&!menu&&!mapOpen;
 if(REC.arm){if(!live){REC.last=0;return}if(!REC.last){REC.last=now;return}REC.arm-=(now-REC.last)/1000;REC.last=now;if(REC.arm<=0){REC.arm=0;REC.on=true;REC.t0=now;REC.last=now}return}
 if(!live){REC.last=0;REC.paused++;return}
 if(!REC.last){REC.last=now;return}
 const i=REC.n;if(i>=MAXF){recStop();return}const f=now-REC.last;REC.last=now;
 REC.fr[i]=f;REC.gm[i]=jm;REC.up[i]=PHX.u;REC.dr[i]=PHX.r;REC.at[i]=now-REC.t0;REC.n++;if(TALK.on){REC.talk++;if(TALK.cine)REC.cine++}
 for(const k in PHT){const v=PHT[k];if(!v)continue;const p=REC.parts[k]||(REC.parts[k]={sum:0,max:0});p.sum+=v;if(v>p.max)p.max=v}
 if(f>33){const e=Object.entries(PHT).filter(q=>q[1]>=2).sort((a,b)=>b[1]-a[1]).slice(0,2).map(q=>q[0]+' '+q[1].toFixed(0));REC.slow.push({i,f,jm,u:PHX.u,r:PHX.r,why:e.join(', '),t:now-REC.t0,where:TALK.cine?'cutscene':TALK.on?'talk':P.car?'driving':'on foot'})}
 if(REC.lim&&now-REC.t0>=REC.lim*1000)setTimeout(recStop,0)}
/* the REC badge at the top of the screen */
let badge=null;
function recBadge(){if(!badge){badge=css(document.createElement('div'),'position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:40;background:rgba(20,16,30,.88);border:2px solid #ff4d5e;border-radius:12px;padding:6px 12px;font:600 13px Rubik,sans-serif;color:#fff;display:flex;gap:10px;align-items:center;cursor:pointer;user-select:none');
  badge.onclick=recStop;badge.title='Stop recording';document.body.append(badge)}
 badge.hidden=!(REC.on||REC.arm);if(!badge.hidden)recBadgeTick()}
function recBadgeTick(){if(!badge||badge.hidden)return;const n=REC.n,el=REC.on?(performance.now()-REC.t0)/1000:0;let fps=0;if(n>5){let s=0,k=Math.min(n,60);for(let i=n-k;i<n;i++)s+=REC.fr[i];fps=1000/(s/k)}
 if(!badge.dot){badge.dot=css(Object.assign(document.createElement('span'),{textContent:'●'}),'color:#ff4d5e');badge.tx=document.createElement('span');badge.append(badge.dot,badge.tx)}badge.tx.textContent=REC.arm?'Starting…':'REC '+el.toFixed(1)+(REC.lim?' / '+REC.lim:'')+' s · '+fps.toFixed(0)+' fps · '+(TOUCH?'tap to stop':'F9 or click to stop');
 setTimeout(recBadgeTick,250)}
addEventListener('keydown',e=>{if(e.code==='F9'&&(REC.on||REC.arm)){e.preventDefault();recStop();return}const rm=document.getElementById('recm');if(rm&&e.code==='Escape'){e.preventDefault();e.stopPropagation();const b=[...rm.querySelectorAll('button')].pop();b&&b.click()}},true);
/* the numbers */
function pct(arr,n,p){const a=Array.from(arr.subarray(0,n)).sort((x,y)=>x-y);return a[Math.min(n-1,Math.floor(n*p))]}
function lowFps(n,frac){const a=Array.from(REC.fr.subarray(0,n)).sort((x,y)=>y-x),k=Math.max(1,Math.floor(n*frac));let s=0;for(let i=0;i<k;i++)s+=a[i];return 1000/(s/k)}
function recStats(){const n=REC.n;let ft=0,gt=0,ut=0,dt=0,gw=0,fw=0;const over={25:0,33:0,50:0,100:0};
 for(let i=0;i<n;i++){const f=REC.fr[i];ft+=f;gt+=REC.gm[i];ut+=REC.up[i];dt+=REC.dr[i];if(REC.gm[i]>gw)gw=REC.gm[i];if(f>fw)fw=f;for(const k in over)if(f>+k)over[k]++}
 const parts=Object.entries(REC.parts).map(([k,p])=>({k,avg:p.sum/n,max:p.max})).sort((a,b)=>b.avg-a.avg).slice(0,6);
 const worst=REC.slow.slice().sort((a,b)=>b.f-a.f).slice(0,5);
 return{n,sec:ft/1000,fps:n/(ft/1000),low1:lowFps(n,.01),low01:lowFps(n,.001),med:pct(REC.fr,n,.5),p99:pct(REC.fr,n,.99),worst:fw,over,game:gt/n,gameW:gw,up:ut/n,dr:dt/n,parts,worst5:worst,cine:REC.cine,talk:REC.talk,
  gfx:typeof GFX!=='undefined'&&GFX.lite?'lite':'full',size:W+'×'+H+(window.devicePixelRatio?' @'+devicePixelRatio+'x':''),ua:navigator.userAgent}}
function recText(s){const L=[];const d=new Date();
 L.push('Gangheat: Ashlands · FPS and ms recording · '+d.toLocaleString());L.push('Screen '+s.size+' · graphics '+s.gfx+(s.cine?' · '+s.cine+' frames in cutscenes':''));
 L.push('Time '+s.sec.toFixed(1)+' s · '+s.n+' frames');
 L.push('FPS average '+s.fps.toFixed(1)+' · 1% low '+s.low1.toFixed(1)+' · 0.1% low '+s.low01.toFixed(1));
 L.push('Frame ms: middle '+s.med.toFixed(1)+' · 99th '+s.p99.toFixed(1)+' · worst '+s.worst.toFixed(1));
 L.push('Frames over 25 ms '+s.over[25]+' · over 33 ms '+s.over[33]+' · over 50 ms '+s.over[50]+' · over 100 ms '+s.over[100]);
 L.push('Game ms per frame: average '+s.game.toFixed(1)+' (update '+s.up.toFixed(1)+', draw '+s.dr.toFixed(1)+') · worst '+s.gameW.toFixed(1));
 if(s.parts.length)L.push('Biggest parts (average ms per frame / worst): '+s.parts.map(p=>p.k+' '+p.avg.toFixed(2)+'/'+p.max.toFixed(0)).join(', '));
 if(s.worst5.length){L.push('Worst frames:');for(const w of s.worst5)L.push('  at '+(w.t/1000).toFixed(1)+' s, '+w.f.toFixed(0)+' ms ('+w.where+'), game '+w.jm.toFixed(0)+' (update '+w.u.toFixed(0)+', draw '+w.r.toFixed(0)+')'+(w.why?', '+w.why:''))}
 return L.join('\n')}
function recCsv(){const L=['frame,time_ms,frame_ms,fps,game_ms,update_ms,draw_ms'];for(let i=0;i<REC.n;i++)L.push([i+1,REC.at[i].toFixed(1),REC.fr[i].toFixed(2),(1000/REC.fr[i]).toFixed(1),REC.gm[i].toFixed(2),REC.up[i].toFixed(2),REC.dr[i].toFixed(2)].join(','));return L.join('\n')}
function recGraph(cv,s){const w=cv.width,h=cv.height,g=cv.getContext('2d');g.fillStyle='#15131b';g.fillRect(0,0,w,h);const top=Math.max(50,Math.min(150,s.worst*1.1)),y=v=>h-4-(Math.min(v,top)/top)*(h-10);
 for(const[v,c,t]of[[16.7,'#3fbf7f','60 fps'],[33.3,'#ffb35c','30 fps']]){if(v>top)continue;g.strokeStyle=c;g.globalAlpha=.6;g.setLineDash([4,4]);g.beginPath();g.moveTo(0,y(v));g.lineTo(w,y(v));g.stroke();g.setLineDash([]);g.globalAlpha=1;g.fillStyle=c;g.font='600 10px Rubik,sans-serif';g.fillText(t,4,y(v)-3)}
 const n=REC.n,step=Math.max(1,n/w);for(let x=0;x<w;x++){const a=Math.floor(x*step),b=Math.min(n,Math.floor((x+1)*step));let mx=0,gm=0;for(let i=a;i<b;i++){if(REC.fr[i]>mx)mx=REC.fr[i];if(REC.gm[i]>gm)gm=REC.gm[i]}if(b<=a)continue;
  g.fillStyle=mx>50?'#ff4d5e':mx>33?'#ffb35c':'#7fb8ff';g.fillRect(x,y(mx),1,h-4-y(mx));g.fillStyle='rgba(201,184,255,.9)';g.fillRect(x,y(gm),1,1.5)}
 g.fillStyle='#d8d3df';g.font='600 10px Rubik,sans-serif';g.textAlign='right';g.fillText('frame ms (bars) · game ms (line) · top '+top.toFixed(0)+' ms',w-4,12);g.textAlign='left'}
function recShow(){const s=recStats(),text=recText(s);let el=document.getElementById('recm');if(el)el.remove();el=document.createElement('div');el.id='recm';el.className='ov';el.style.zIndex=31;
 const card=css(document.createElement('div'),'max-width:600px;width:calc(100% - 24px);max-height:calc(100% - 24px);overflow:auto');card.className='card';el.append(card);
 card.append(css(Object.assign(document.createElement('h2'),{textContent:'RECORDING'}),'margin:0 0 6px;font:24px Bungee,sans-serif;color:#c9b8ff'));
 const big=css(document.createElement('div'),'display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0 10px');
 for(const[k,v,c]of[['Average FPS',s.fps.toFixed(1),s.fps>=55?'#7cfc9a':s.fps>=45?'#ffc93c':'#ff8a7a'],['1% low',s.low1.toFixed(1),s.low1>=40?'#7cfc9a':s.low1>=25?'#ffc93c':'#ff8a7a'],['Worst frame',s.worst.toFixed(0)+' ms',s.worst<=50?'#7cfc9a':s.worst<=100?'#ffc93c':'#ff8a7a'],['Game ms',s.game.toFixed(1),s.game<=10?'#7cfc9a':s.game<=16?'#ffc93c':'#ff8a7a']]){
  const d=css(document.createElement('div'),'background:#1d1b24;border-radius:10px;padding:8px;text-align:center');const v1=css(Object.assign(document.createElement('div'),{textContent:v}),'font:22px Bungee,sans-serif;color:'+c),k1=css(Object.assign(document.createElement('small'),{textContent:k}),'font:600 11px Rubik,sans-serif;color:#a9a3b8');d.append(v1,k1);big.append(d)}
 card.append(big);
 const cv=document.createElement('canvas');cv.width=560;cv.height=150;css(cv,'width:100%;height:auto;border-radius:10px;display:block');recGraph(cv,s);card.append(cv);
 const pre=css(document.createElement('pre'),'white-space:pre-wrap;font:12px/1.45 ui-monospace,Menlo,monospace;color:#e8e2d6;background:#1d1b24;border-radius:10px;padding:10px;margin:10px 0;user-select:text');pre.textContent=text;card.append(pre);
 const row=css(document.createElement('div'),'display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px');
 const copy=t=>{const done=()=>toast('Copied','#7cfc9a');try{navigator.clipboard.writeText(t).then(done,()=>fallback(t))}catch(e){fallback(t)}};
 const fallback=t=>{const ta=document.createElement('textarea');ta.value=t;ta.style.cssText='width:100%;height:120px;margin-top:8px';card.append(ta);ta.focus();ta.select();try{document.execCommand('copy');toast('Copied','#7cfc9a')}catch(e){toast('Select the text and copy it','#ffc93c')}};
 const save=()=>{const d=new Date(),fname='gangheat-fps-'+d.toISOString().slice(0,19).replace(/[:T]/g,'-')+'.csv';
  if(window.claude&&typeof window.claude.use==='function'){getDL().then(dl=>{if(!dl){toast('Saving files is not available here. Use Copy instead','#ffc93c');return}
   dl.save({filename:fname,data:recCsv()}).then(()=>toast('Saved the CSV','#7cfc9a'),e=>{const c=e&&e.code;toast(c==='declined'?'Save cancelled':c==='rate_limited'?'Wait a moment, then try again':'Saving files is not available here. Use Copy instead','#ffc93c')})});return}
  try{const b=new Blob([recCsv()],{type:'text/csv'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fname;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Saved the CSV','#7cfc9a')}catch(e){toast('This page can\'t save files here. Use Copy instead','#ffc93c')}};
 row.append(mk('Copy results',()=>copy(text)),mk('Save CSV',save,1),mk('Close',()=>{el.remove();if(REC.held){REC.held=false;if(menu==='rec'){menu=null;paused=false}}},1));card.append(row);
 document.body.append(el);REC.last_=s;if(state==='play'&&!paused&&!menu){paused=true;menu='rec';REC.held=true}}
function recBox(tg){const b=box(),row=css(document.createElement('div'),'display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px');
 row.append(mk('Record 30 s',()=>recStart(30)),mk('Record 60 s',()=>recStart(60),1),mk('Until I stop',()=>recStart(0),1));
 b.append(head('FPS and ms recorder'),row,small('Closes this menu and records as you play, cutscenes included. Stop early with F9 or by clicking the REC badge. Pausing does not count.'));
 if(REC.last_)b.append(mk('Show last recording',()=>{devClose();recShow()},1));tg.append(b)}

/* add both to the dev menu, under the mission select */
const _dm=devMissions;devMissions=function(tg){_dm.apply(this,arguments);try{cineBox(tg);recBox(tg)}catch(e){console.error(e)}};
/* the cutscene queue ticks with the game */
if(typeof update==='function'){const _u=update;window.update=update=function(dt){const r=_u.apply(this,arguments);try{cineQueue(dt)}catch(e){}return r}}
window.GG_DEV={cinePlay,cineList,recStart,recStop,recStats,recText};
})();
