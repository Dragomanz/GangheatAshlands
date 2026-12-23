/* ================= dev31: everything you're not meant to see =================
   More in the dev menu: go straight to free roam, a live panel with every number the game knows (position, ground, car, trains,
   traffic, frame times), x-ray drawings (hitboxes, road graph, zones, railway, height), optimisation tools (graphics, render
   scale, traffic, one switch for every layer) and world tools (time, weather, stars, teleport, spawn). Nothing here runs, or costs
   anything, until it is switched on. */
(function(){
'use strict';
if(typeof devMissions!=='function'||typeof render!=='function'){console.warn('dev31: hooks missing');return}
const D=window.DEV31={on:false,panel:true,x:{hit:0,road:0,zone:0,rail:0,ped:0,grid:0},off:{},traf:1,roam:null,err:{},cost:{}};
const oops=(k,e)=>{if(!D.err[k]){D.err[k]=1;console.warn('dev31 '+k,e)}};
const css=(el,s)=>{el.style.cssText=s;return el},el=(t,x,s)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(s)e.style.cssText=s;return e};
const btn=(t,fn,o={})=>{const b=el('button',t);b.type='button';if(o.alt!==false&&!o.on)b.className='alt';if(o.on!==undefined){b.setAttribute('aria-pressed',o.on?'true':'false');b.style.background=o.on?'#1f8f84':'#34313c';b.style.color='#fff'}b.style.padding='9px 8px';b.style.fontSize='15px';b.onclick=fn;return b};
const row=(n,...k)=>{const r=css(document.createElement('div'),'display:grid;grid-template-columns:repeat('+n+',1fr);gap:8px');r.append(...k);return r};
const head=t=>el('b',t,'font:16px Anton,sans-serif;color:#c9b8ff'),small=t=>el('small',t,'color:#a7adbb;font:600 12px Barlow,sans-serif');
const box=()=>css(document.createElement('div'),'display:grid;gap:8px;margin-top:10px;padding-top:12px;border-top:1px solid #3d3a47');
const inp=(id,ph,w)=>{const i=document.createElement('input');i.id=id;i.placeholder=ph;i.setAttribute('aria-label',ph);i.autocomplete='off';i.style.cssText='font:15px Barlow,sans-serif;padding:8px 10px;border-radius:10px;border:2px solid #4a4658;background:#1d1b24;color:#fff;min-width:0;width:100%;box-sizing:border-box';if(w)i.inputMode=w;i.addEventListener('keydown',e=>e.stopPropagation());return i};
const sel=(id,list,v)=>{const s=document.createElement('select');s.id=id;s.setAttribute('aria-label',id);s.style.cssText='font:15px Barlow,sans-serif;padding:8px 10px;border-radius:10px;border:2px solid #4a4658;background:#1d1b24;color:#fff;min-width:0;width:100%';for(const[a,b]of list){const o=el('option',b);o.value=a;if(a===v)o.selected=true;s.append(o)}return s};
const again=()=>{const m=document.getElementById('devm'),c=m&&m.querySelector('.card'),y=c?c.scrollTop:0,y2=m?m.scrollTop:0;devRefresh();if(c)c.scrollTop=y;if(m)m.scrollTop=y2};
const playing=()=>state==='play'||menu==='pause';
/* ---------- free roam ---------- */
D.enterRoam=()=>{if(!playing()){toast('Start or load a game first','#ff8a7a');return false}devClose();if(typeof PB!=='undefined'&&PB.on)return false;if(M.act){cleanup();M.act=null;if(M.devPrev!==undefined){M.idx=M.devPrev;M.devPrev=undefined}}
 CUT.on=false;TALK.on=false;if(menu==='choice'){const c=document.getElementById('choice');if(c)c.hidden=true;menu=null;paused=false}if(JOB)endJob('Shift cancelled');if(D.roam===null&&M.idx<MIS.length)D.roam=M.idx;M.idx=MIS.length;heat=0;P.way=null;P.gpsT=0;
 bigMsg('FREE ROAM','No missions, no calls. The whole Fire Coast is yours','#7cfc9a',3);return true};
D.leaveRoam=()=>{if(D.roam===null)return;M.idx=D.roam;D.roam=null;devClose();toast('Back to the story: '+(MIS[M.idx]?MIS[M.idx].n:''),'#c9b8ff');save()};
/* the saved game keeps your real place in the story */
{const _s=save;save=function(){if(D.roam===null||M.idx<MIS.length)return _s.apply(this,arguments);const i=M.idx;M.idx=D.roam;try{return _s.apply(this,arguments)}finally{M.idx=i}}}
{const _g=startGame;startGame=function(){D.roam=null;return _g.apply(this,arguments)}}
{const _p=devPlay;devPlay=function(){const r=D.roam;D.roam=null;if(r!==null)M.idx=r;return _p.apply(this,arguments)}}
/* ---------- layers that can be left out ---------- */
const LAY=[['Trees','canopyDraw'],['Traffic','drawCar'],['People','drawPed'],['Trains','drawTrain'],['Animals','drawSheep'],['Secrets and stations','eggsDrawAir'],['Ground details','eggsDrawGround'],['Roads','drawRoadsLive'],['Screen info','hud']];
const wrapLayer=(name)=>{const f=eval(name);if(typeof f!=='function')return false;const w=function(){if(D.off[name])return;return f.apply(this,arguments)};eval(name+'=w');if(window[name]===f)window[name]=w;return true};
const LAYS=LAY.filter(([,n])=>{try{return typeof eval(n)==='function'}catch(e){return false}});let wrapped=false;
D.layer=(n,off)=>{if(!wrapped){wrapped=true;for(const[,k]of LAYS)try{wrapLayer(k)}catch(e){oops(k,e)}}D.off[n]=off};
D.setTraffic=v=>{for(const k in DIFFS){const q=DIFFS[k];if(q.traf0===undefined)q.traf0=q.traffic;q.traffic=q.traf0*v}D.traf=v;if(!v)for(let i=cars.length-1;i>=0;i--){const c=cars[i];if(c.driver==='ai'&&!c.mis&&!c.keep&&c!==P.car)cars.splice(i,1)}};
D.setScale=v=>{GFX.mode='high';GFX.ceil=v;GFX.rs=v;GFX.lite=false;resize()};
/* ---------- world tools ---------- */
D.setTod=t=>{DAYOFF=GT-((t-.32+1)%1)*360};
D.weather=k=>{WX.state=k==='storm'?'storm':k==='rain'?'rain':k==='light'?'light':'clear';WX.target=k==='storm'?1:k==='rain'?.7:k==='light'?.35:0;WX.rain=WX.target;WX.t=240};
D.stars=n=>{heat=n?n+.06:0;if(n)lastSeen=GT};
D.reveal=()=>{fogReveal(WW/2,WH/2,1e6);for(const C of CITIES){P.found[C.n]=1;P.visited[C.id]=1}for(const T of TOWNS)P.found[T.n]=1};
D.spawn=t=>{if(!TY[t])return null;const a=P.a||0;let q={x:P.x+Math.cos(a)*70,y:P.y+Math.sin(a)*70};if(TY[t].boat){q=nearestWater(P.x,P.y,3000);if(!q){toast('No water near enough','#ff8a7a');return null}}else q=nearestLand(q.x,q.y,300)||q;const c=mkCar(t,q.x,q.y,a,null);c.keep=true;toast(TY[t].n+' delivered','#7cfc9a');return c};
D.places=()=>[...CITIES.map(C=>[C.n,C.cx,C.cy]),...(window.STAT31?STAT31.list.map(S=>[S.n+' station',S.front.x,S.front.y]):[]),...(window.XING31&&XING31.list.length?[['Level crossing on the highway',...(X=>[X.x+90,X.y+90])(XING31.list.find(x=>x.hw)||XING31.list[0])]]:[]),...(window.SKYLOTS31||[]).map(q=>[q.z.n,q.z.door.x,q.z.door.y]),...((window.BIG24&&BIG24.places)||[]).map(q=>[q.n,(q.x0+q.x1)/2,q.y1+60]),...(window.EGG31&&EGG31.sp?[['Secret: gnomes',EGG31.sp.gn],['Secret: galah',EGG31.sp.ga]].filter(q=>q[1]).map(q=>[q[0],q[1].x+60,q[1].y+90]):[])].sort((a,b)=>a[0]<b[0]?-1:1);
/* ---------- the menu ---------- */
function roamBox(tg){const b=box();b.append(head('Free roam'));if(D.roam===null||M.idx<MIS.length)b.append(btn('Enter free roam',()=>D.enterRoam(),{alt:false}),small('Drops the current mission and stops the calls. Your place in the story is kept.'));else b.append(btn('Back to the story (mission '+(D.roam+1)+')',()=>D.leaveRoam(),{alt:false}),small('Free roam is on. Your saved game still remembers mission '+(D.roam+1)+'.'));return b}
function viewBox(){const b=box();b.append(head('See everything'),btn((D.on?'Hide':'Show')+' everything (F8)',()=>{D.on=!D.on;again()},{on:D.on}),small('Coordinates, ground, car specs, trains, traffic, frame times and memory, live on the screen.'));
 const N={hit:'Hitboxes',road:'Road graph',zone:'Zones',rail:'Railway',ped:'Who is who',grid:'Ground flags'};const ks=Object.keys(N);for(let i=0;i<ks.length;i+=3)b.append(row(3,...ks.slice(i,i+3).map(k=>btn(N[k],()=>{D.x[k]=D.x[k]?0:1;again()},{on:!!D.x[k]}))));return b}
function optBox(){const b=box();b.append(head('Optimisation tools'),row(3,...[['auto','Auto'],['high','Sharp'],['fast','Fast']].map(([k,t])=>btn(t,()=>{setGfx(k);again()},{on:GFX.mode===k}))));
 b.append(small('Render scale: '+Math.round(GFX.rs*100)+'% · canvas '+cv.width+' × '+cv.height),row(4,...[.5,.7,.85,1].map(v=>btn(Math.round(v*100)+'%',()=>{D.setScale(v);again()},{on:Math.abs(GFX.rs-v)<.02}))));
 b.append(small('Traffic'),row(4,...[[0,'None'],[.5,'Half'],[1,'Normal'],[2,'Double']].map(([v,t])=>btn(t,()=>{D.setTraffic(v);again()},{on:D.traf===v}))));
 b.append(small('Layers (switch one off to see what it costs)'));for(let i=0;i<LAYS.length;i+=3)b.append(row(3,...LAYS.slice(i,i+3).map(([t,k])=>btn(t,()=>{D.layer(k,!D.off[k]);again()},{on:!D.off[k]}))));
 b.append(row(2,btn('Clear ground cache',()=>{for(const n of['CHUNKS','RCH','BJ'])try{eval(n).clear()}catch(e){}toast('Ground cache cleared','#c9b8ff');devClose()}),btn('Build all lots now',()=>{const t=performance.now(),n=lazyRun(WW/2,WH/2,1e6,1e9);toast(n+' jobs in '+Math.round(performance.now()-t)+' ms','#c9b8ff');again()})),small(lazyLeft+' building jobs still waiting'));return b}
function worldBox(){const b=box();b.append(head('World'),row(4,...[[.26,'Sunrise'],[.5,'Noon'],[.74,'Sunset'],[.98,'Midnight']].map(([v,t])=>btn(t,()=>{D.setTod(v);again()}))),row(4,...[['clear','Clear'],['light','Drizzle'],['rain','Rain'],['storm','Storm']].map(([k,t])=>btn(t,()=>{D.weather(k);again()},{on:WX.state===k}))));
 b.append(row(6,...[0,1,2,3,4,5].map(n=>btn(n?n+'★':'No ★',()=>{D.stars(n);again()},{on:stars()===n}))));
 b.append(row(2,btn('Heal and repair',()=>{P.hp=P.maxHp||100;P.ar=100;const c=P.car;if(c){c.hp=c.max;c.dmgLook=0;c.burn=0}toast('Good as new','#7cfc9a')}),btn('Reveal the whole map',()=>{D.reveal();toast('The whole map is yours','#c9b8ff')})),row(2,btn('+$10,000',()=>{P.cash+=10000;toast('+$10,000','#7cfc9a')}),btn('All ammo',()=>{for(const k in P.ammo)P.ammo[k]=Math.max(P.ammo[k]||0,999);toast('Loaded up','#7cfc9a')})));
 const ts=sel('Vehicle',Object.keys(TY).map(k=>[k,TY[k].n||k]).sort((a,b)=>a[1]<b[1]?-1:1),D.lastV||'sports');b.append(small('Vehicle'),row(2,ts,btn('Spawn',()=>{D.lastV=ts.value;if(!playing())return;devClose();D.spawn(ts.value)})));
 const pl=D.places(),ps=sel('Place',pl.map((q,i)=>[i,q[0]]));b.append(small('Teleport'),row(2,ps,btn('Go there',()=>{const q=pl[+ps.value];if(!q||!playing())return;devClose();cheatTeleport(q[1],q[2])})));
 const x=inp('devX31','X','numeric'),y=inp('devY31','Y','numeric');b.append(row(3,x,y,btn('Go to X, Y',()=>{const a=+x.value,c=+y.value;if(!x.value||!y.value||!isFinite(a)||!isFinite(c)){toast('Type an X and a Y first','#ff8a7a');return}devClose();cheatTeleport(clamp(a,50,WW-50),clamp(c,50,WH-50))})),small('You are at '+Math.round(P.x)+', '+Math.round(P.y)));return b}
{const _d=devMissions;devMissions=function(tg){for(const f of[roamBox,viewBox])try{tg.append(f(tg))}catch(e){oops('menu',e)}_d.apply(this,arguments);for(const f of[worldBox,optBox])try{tg.append(f(tg))}catch(e){oops('menu',e)}}}
addEventListener('keydown',e=>{if(e.code==='F8'&&CHT.devOK){e.preventDefault();D.on=!D.on;toast(D.on?'Showing everything':'Hidden again','#c9b8ff')}});
/* ---------- x-ray drawings, in the world ---------- */
const FL=[[1,'land'],[2,'road'],[4,'pier'],[8,'river'],[16,'forest'],[32,'farm'],[64,'town'],[128,'gravel'],[256,'shallow'],[512,'snow'],[1024,'vines'],[2048,'tussock'],[4096,'hills'],[8192,'rail'],[16384,'edge'],[32768,'indoors']];
const poly=(P)=>{ctx.beginPath();P.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.stroke()};
function tag(t,x,y,c='#fff',s=11){ctx.font='600 '+s/cam.z+'px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext(t,x,y,c,3/cam.z)}
function xray(){const X=D.x,lw=1.6/cam.z;ctx.save();ctx.lineWidth=lw;ctx.setLineDash([]);
 if(X.grid){const s=MS*2,x0=Math.floor(vx0/s)*s,y0=Math.floor(vy0/s)*s,C={2:'rgba(255,255,255,.28)',8:'rgba(40,120,255,.45)',8192:'rgba(255,60,60,.45)',16:'rgba(0,140,40,.35)',32:'rgba(230,200,60,.3)',64:'rgba(200,120,255,.28)',4096:'rgba(160,90,40,.3)',512:'rgba(255,255,255,.5)'};if((vx1-vx0)/s*(vy1-vy0)/s<14000)for(let y=y0;y<vy1;y+=s)for(let x=x0;x<vx1;x+=s){const t=tAt(x+s/2,y+s/2);let c=t&1?null:'rgba(0,70,200,.35)';for(const k in C)if(t&k){c=C[k];if(+k===8192||+k===2)break}if(c){ctx.fillStyle=c;ctx.fillRect(x,y,s,s)}}}
 if(X.road){ctx.strokeStyle='#5ad1ff';ctx.beginPath();for(const n of NODES){if(!n||!n.e||!vis(n.x,n.y,1400))continue;for(const id of n.e){const e=EDGES[id],o=NODES[e.a===n.id?e.b:e.a];if(o){ctx.moveTo(n.x,n.y);ctx.lineTo(o.x,o.y)}}}ctx.stroke();for(const n of NODES)if(n&&n.e&&n.e.length&&vis(n.x,n.y,20)){ctx.fillStyle=n.e.length>2?'#ffd23f':'#5ad1ff';circ(n.x,n.y,4/cam.z);tag(String(n.id),n.x,n.y-10/cam.z,'#cfefff',10)}}
 if(X.rail)for(const R of RAILS){ctx.strokeStyle='#ff5a8a';ctx.beginPath();let on=false;for(let i=0;i<R.p.length;i++){const q=R.p[i];if(vis(q[0],q[1],120)){on?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);on=true;if(i%8===0)tag(R.n+' '+Math.round(R.s[i])+(railUnder(R,R.s[i])?' (tunnel)':''),q[0],q[1]-14/cam.z,'#ffc0d4',10)}else on=false}ctx.stroke()}
 if(X.rail&&window.XING31)for(const x of XING31.act)if(vis(x.x,x.y,250))for(const q of x.sd){ctx.strokeStyle=x.on?'#ff3b3b':'#7cfc9a';ctx.beginPath();ctx.moveTo(x.x-q.ux*q.k+q.lx*q.m,x.y-q.uy*q.k+q.ly*q.m);ctx.lineTo(x.x-q.ux*q.k,x.y-q.uy*q.k);ctx.stroke()}
 if(X.zone)for(const z of ZONES){if(!vis(z.x+(z.w||0)/2,z.y+(z.h||0)/2,300))continue;ctx.strokeStyle=z.hidden?'#8888aa':'#7cfc9a';ctx.strokeRect(z.x,z.y,z.w,z.h);tag((z.t+(z.shop?':'+z.shop:'')+(z.n?' · '+z.n:'')),z.x+z.w/2,z.y-9/cam.z,'#c8ffd8',10)}
 if(X.hit){query((vx0+vx1)/2,(vy0+vy1)/2,Math.max(vx1-vx0,vy1-vy0)/2,o=>{ctx.strokeStyle=o.k==='t'?'#55dd55':'#ff5a5a';if(o.k==='pb'&&o.poly)poly(o.poly);else if(o.w!==undefined&&o.r===undefined||o.k==='b')ctx.strokeRect(o.x,o.y,o.w,o.h);else if(o.r>0){ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,TAU);ctx.stroke()}});
  for(const c of cars){if(!vis(c.x,c.y,90))continue;ctx.strokeStyle=c===P.car?'#ffc93c':c.driver?'#5ad1ff':'#bbb';ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.strokeRect(-c.l/2,-c.w/2,c.l,c.w);ctx.restore();ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.lineTo(c.x+c.vx*.5,c.y+c.vy*.5);ctx.stroke()}
  ctx.strokeStyle='#ff8fd0';for(const p of peds)if(vis(p.x,p.y,20)){ctx.beginPath();ctx.arc(p.x,p.y,7,0,TAU);ctx.stroke()}ctx.strokeStyle='#ffc93c';ctx.beginPath();ctx.arc(P.x,P.y,8,0,TAU);ctx.stroke();for(const T of TRAINS)for(const w of trainCars(T))if(w&&vis(w.x,w.y,90)){ctx.strokeStyle='#ff5a8a';ctx.save();ctx.translate(w.x,w.y);ctx.rotate(w.a);ctx.strokeRect(w.loco?-46:-40,-12,w.loco?92:80,24);ctx.restore()}}
 if(X.ped){for(const c of cars)if(vis(c.x,c.y,60))tag('#'+c.id+' '+c.t+' '+(c.driver||'empty')+(c.ai?' '+(c.ai.mode||''):'')+' '+Math.round(c.hp)+'/'+Math.round(c.max),c.x,c.y-20/cam.z,'#bfe6ff',10);for(const p of peds)if(vis(p.x,p.y,40))tag((p.name||(p.cop?'cop':p.gang?'gang':p.npc?'npc':'person'))+' '+p.st+(p.hp?' '+Math.round(p.hp):''),p.x,p.y-15/cam.z,'#ffd9f0',10)}
 ctx.restore()}
{const _a=eggsDrawAir;eggsDrawAir=function(){_a.apply(this,arguments);if(CHT.devOK)for(const k in D.x)if(D.x[k]){try{xray()}catch(e){oops('xray',e)}break}}}
/* ---------- the panel ---------- */
const n1=v=>(Math.round(v*10)/10).toFixed(1),hist=new Float32Array(120);let hi=0,lastF=0;
function lines(){const S=fpsStats(),c=P.car,t=P.car||P,f=tAt(t.x,t.y),L=[],td=(((GT-DAYOFF)/360+.32)%1+1)%1*24,hh=Math.floor(td),mm=Math.floor(td%1*60);
 L.push(['FRAME',n1(S.fps)+' fps · 1% low '+S.low.toFixed(0)+' · '+n1(S.ms)+' ms · worst '+S.worst.toFixed(0)+' ms']);L.push(['GAME',n1(FPSM.js||0)+' ms · update '+n1(D.pu||0)+' · draw '+n1(D.pr||0)]);
 const top=Object.entries(D.cost).sort((a,b)=>b[1]-a[1]).slice(0,4).filter(q=>q[1]>.05);if(top.length)L.push(['COST',top.map(q=>q[0]+' '+n1(q[1])).join(' · ')]);
 L.push(['CANVAS',cv.width+'×'+cv.height+' · scale '+Math.round(GFX.rs*100)+'% · '+GFX.mode+(GFX.lite?' (lite)':'')+' · dpr '+n1(DPR)]);if(performance.memory)L.push(['MEMORY',Math.round(performance.memory.usedJSHeapSize/1048576)+' of '+Math.round(performance.memory.jsHeapSizeLimit/1048576)+' MB']);
 L.push(['X, Y',Math.round(t.x)+', '+Math.round(t.y)+' · heading '+Math.round(((t.a||0)*57.2958%360+360)%360)+'°']);L.push(['GROUND',FL.filter(q=>f&q[0]).map(q=>q[1]).join(' ')||'sea']);L.push(['HEIGHT',hAt(t.x,t.y).toFixed(3)+' · dry '+(typeof bioA==='function'?bioA(t.x,t.y).toFixed(2):'?')+' · lift '+gz(t.x,t.y).toFixed(3)]);
 L.push(['CAMERA','zoom '+cam.z.toFixed(2)+' · sees '+Math.round(vx1-vx0)+'×'+Math.round(vy1-vy0)]);L.push(['CLOCK',String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')+' · dark '+dark.toFixed(2)+' · '+WX.state+' '+WX.rain.toFixed(2)+(WX.cold?' · cold':'')]);
 if(c){const T=TY[c.t];L.push(['CAR','#'+c.id+' '+T.n+' ('+c.t+')']);L.push(['SPEED',Math.round(Math.abs(c.spd))+' of '+T.max+' u/s · acc '+T.acc+' · slip '+n1(Math.abs(c.slip||0))]);L.push(['BODY',Math.round(c.hp)+'/'+Math.round(c.max)+' hp · '+c.l+'×'+c.w+(c.plate?' · plated ×'+(c.armor||1).toFixed(2):'')+(c.tune?' · tune '+c.tune:'')])}
 else L.push(['YOU',Math.round(P.hp)+'/'+(P.maxHp||100)+' hp · armour '+Math.round(P.ar||0)+' · '+Math.round(hyp(P.vx||0,P.vy||0))+' u/s']);
 const dr={};for(const q of cars){const k=q.driver||'parked';dr[k]=(dr[k]||0)+1}L.push(['CARS',cars.length+' · '+Object.entries(dr).map(q=>q[1]+' '+q[0]).join(' · ')]);L.push(['PEOPLE',peds.length+' · animals '+sheep.length+' · bits '+(typeof parts!=='undefined'?parts.length:0)]);
 L.push(['WORLD',buildings.length+' buildings · '+trees.length+' trees · '+lazyLeft+' jobs left']);L.push(['WANTED',stars()+'★ · heat '+heat.toFixed(2)]);
 L.push(['MISSION',M.act?(M.idx+1)+'. '+M.act.n+' · step '+(M.si+1)+'/'+M.steps.length+' ('+(M.steps[M.si]||{}).k+')':M.idx>=MIS.length?'free roam':'next '+(M.idx+1)+'. '+MIS[M.idx].n]);
 let T=null,bd=1e9;for(const q of TRAINS){const h=railAt(q.R,q.d),d=hyp(h.x-t.x,h.y-t.y);if(d<bd){bd=d;T=q}}if(T)L.push(['TRAIN',T.R.n+' '+Math.round(bd)+' away · '+Math.round(Math.abs(T.sp||0))+' u/s'+(T.hp?' · '+Math.round(T.hp)+' hp':'')+(railUnder(T.R,T.d)?' · tunnel':'')]);
 if(window.XING31){const a=XING31.act;L.push(['CROSSINGS',a.length+' near · '+a.filter(x=>x.on).length+' closed'])}return L}
function panel(){const L=D.L&&GT-D.Lt<.12&&GT>=D.Lt?D.L:(D.Lt=GT,D.L=lines()),small=W<900,fs=small?10:12,lh=fs+4,wd=small?(W<600?W*.62:Math.max(210,Math.min(270,W/2-165))):390,x=TOUCH?(W<600?8:138):W-wd-10,y=TOUCH?(W<600?170:62):138;ctx.save();ctx.textBaseline='top';ctx.textAlign='left';const n=Math.min(L.length,Math.floor((H-y-(TOUCH?20:60))/lh)),h=n*lh+46;ctx.fillStyle='rgba(12,11,18,.8)';rrect(ctx,x,y,wd,h,10);ctx.fill();ctx.strokeStyle='#c9b8ff';ctx.lineWidth=1;ctx.stroke();
 for(let i=0;i<n;i++){ctx.font='700 '+fs+'px Barlow, sans-serif';ctx.fillStyle='#c9b8ff';ctx.fillText(L[i][0],x+9,y+7+i*lh);ctx.font='500 '+fs+'px Barlow, sans-serif';ctx.fillStyle='#fff';ctx.fillText(L[i][1],x+(small?68:82),y+7+i*lh,wd-(small?76:92))}
 const gy=y+h-8,gw=wd-18;ctx.strokeStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.moveTo(x+9,gy-16.7*.9);ctx.lineTo(x+9+gw,gy-16.7*.9);ctx.stroke();for(let i=0;i<120;i++){const v=hist[(hi+i)%120];ctx.fillStyle=v>34?'#ff5a5a':v>18?'#ffd23f':'#7cfc9a';const bh=Math.min(30,v*.9);ctx.fillRect(x+9+i*gw/120,gy-bh,gw/120-.6,bh)}ctx.restore()}
if(typeof phTake==='function'){const _t=phTake;window.phTake=phTake=function(jm){if(D.on){D.pu=(D.pu||0)*.9+PHX.u*.1;D.pr=(D.pr||0)*.9+PHX.r*.1;for(const k in PHT)D.cost[k]=(D.cost[k]||0)*.9+PHT[k]*.1}return _t.apply(this,arguments)}}
{const _s=eggsScreen;eggsScreen=function(){_s.apply(this,arguments);const now=performance.now();if(D.on){hist[hi]=lastF?now-lastF:0;hi=(hi+1)%120}lastF=now;if(D.on&&CHT.devOK&&state==='play'&&!mapOpen)try{panel()}catch(e){oops('panel',e)}}}
console.log('dev31: ready');
})();
