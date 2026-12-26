
/* ================= film32: the cutscenes, drawn again =================
   Hand-drawn 2D from top to bottom: inked people with painted light (art32), painted places (sets32), and this file, which is
   the camera. People stand on a stage. Every shot is a camera somewhere on that stage, so a close-up is the same person in the
   same light seen from nearer, and the place behind slides as the camera moves. The people are drawn in the background by
   workers while the game runs, so a scene is ready before it starts. If anything goes wrong the older cutscene is shown.
   Nobody speaks out loud: the words are written, and the lips follow them. */
(function(){
'use strict';
const A=window.ART32A,C=window.CINE32;
if(!A||!A.SETS||!C||typeof drawCine!=='function'||typeof SCENES==='undefined'||typeof TALK==='undefined'){console.warn('film32: hooks missing');return}
const F=window.FILM32={on:true,err:{},A,made:0,ms:{}},oops=(k,e)=>{if(!F.err[k])console.warn('film32 '+k,e);F.err[k]=String(e&&e.stack||e).slice(0,500)};
const K=A.KIT,cl=A.cl,lp=A.lp,ease=u=>{u=cl(u);return u*u*(3-2*u)},out3=u=>{u=1-cl(u);return 1-u*u*u},rnd=(a,b,c)=>h2(a*7+b*3,b*5+c,3217+c),CPS=TYPE_CPS,SAY=21;
/* ---------- how fine to draw, for this screen ---------- */
let slow=1,slow1=1,parts=0,pT=0;/* a slow machine gets slightly coarser pictures from the next scene on */
/* In Auto the game draws fewer dots than a Retina screen has, to keep the driving smooth. A cutscene is a few finished pictures, so it
   gets all of them. If a machine can't keep up it steps down, for the cutscenes only */
let cr=1,crOn=false;const CT={t:0,n:0,w:0},_gd=gfxDPR,crispD=()=>{const b=_gd();if(GFX.mode==='fast'||!F.on)return b;return Math.max(b,Math.min(window.devicePixelRatio||1,TOUCH?2:2.5,GFX.lite?b*1.3:9,Math.sqrt(5.4e6/(innerWidth*innerHeight)))*cr)};
try{const v=+localStorage.getItem('gangheat_film');if(v>.3&&v<1)cr=Math.min(1,v*1.12)}catch(e){}
gfxDPR=function(){return crOn?crispD():_gd()};
const crispSet=on=>{if(on===crOn)return;crOn=on;CT.t=0;CT.w=1;if(!on)PERF.t0=0;if(Math.abs(gfxDPR()-DPR)>.01)resize()};
{const _p=perfTick;perfTick=function(n){if(!crOn){/* people being drawn in the background: not the moment to judge the machine */if(ws.some(w=>w.load>0))PERF.cool=Math.max(PERF.cool,1);return _p.apply(this,arguments)}if(!CT.t||paused||document.hidden){CT.t=n;CT.n=0;return}CT.n++;const el=n-CT.t;if(el<1200)return;const fps=CT.n*1000/el;CT.t=n;CT.n=0;GFX.fps=fps;if(CT.w>0){CT.w--;return}if(fps<38&&GFX.mode==='auto'){const was=crispD(),b=_gd();if(was-b>.01){cr*=Math.max(b/was,fps<18?.5:fps<28?.68:.82);resize();CT.w=1;try{localStorage.setItem('gangheat_film',cr.toFixed(3))}catch(e){}}}}}
const fine=()=>{const p=H*crispD()/1080,s=v=>Math.round(v*10)/10,k=(GFX.lite?.8:1)*slow;return{h:s(cl(p*1.32*k,.8,1.7)),b:s(cl(p*.98*k,.6,1.2)),s:Math.round(cl(p*.70*k,.42,.82)*20)/20}};
/* ---------- drawing people in the background ---------- */
const WORK=function(A){const P=new Map(),pack=(o,tr)=>{const seen=new Map(),go=v=>{if(v===null||typeof v!=='object')return typeof v==='function'?undefined:v;if(v instanceof OffscreenCanvas){if(!seen.has(v)){const b=v.transferToImageBitmap();seen.set(v,b);tr.push(b)}return seen.get(v)}if(typeof Path2D!=='undefined'&&v instanceof Path2D)return undefined;if(Array.isArray(v))return v.map(go);const r={};for(const k in v)r[k]=go(v[k]);return r};return go(o)};
 const send=(id,part,d)=>{const tr=[],m={id,part,d:pack(d,tr)};self.postMessage(m,tr)};
 const arms=(id,p,list)=>{for(const s of list){const k=A.armName(s);if(p.arms[k])continue;p.arms[k]=1;send(id,'arm',{[k]:A.armOne(p,s)})}};
 self.onmessage=e=>{const m=e.data,t0=performance.now();try{
  if(m.k==='p'){const f=m.f||A.PEOPLE[m.n],p={f,key:m.key,q:m.q,qb:m.qb,li:m.li,side:m.side,arms:{}};P.set(m.id,p);A.FLIP=p.side==='m';const h=A.build(f,p.key,p.q,p.li,p.side);h.f=h.tail=null;send(m.id,'head',h);const b=A.buildBody(f,p.key,p.qb,p.li,true);p.body={F:b.F,r:{arm:b.r.arm}};send(m.id,'body',{c:b.c,B:b.B,arm:b.r.arm});for(const[ps,hd]of m.poses)arms(m.id,p,A.poseParts(p,ps,hd));send(m.id,'ok',performance.now()-t0)}
  else if(m.k==='arms'){const p=P.get(m.id);if(p){for(const[ps,hd]of m.poses||[])arms(m.id,p,A.poseParts(p,ps,hd));if(m.list)arms(m.id,p,m.list);send(m.id,'ok',performance.now()-t0)}}
  else if(m.k==='dog')send(m.id,'dog',A.buildDog(m.key,m.q,m.li));
  else if(m.k==='back')send(m.id,'back',{c:A.buildBack(m.f||A.PEOPLE[m.n],m.key,m.q,m.li)});
  else if(m.k==='drop')P.delete(m.id)}catch(x){self.postMessage({id:m.id,part:'err',d:String(x&&x.stack||x)})}}};
const REC=new Map(),BYID=new Map();let ws=[],dead=false,uid=0,tick=0;
/* one worker to begin with, up to three when there is more to draw at the same time */
let url=null;const hire=()=>{const w=new Worker(url);w.load=0;w.onmessage=e=>got(w,e.data);w.onerror=e=>{oops('worker',e.message||'worker failed');off()};ws.push(w);return w};
const boot=()=>{if(ws.length||dead)return;try{if(typeof Worker==='undefined'||typeof OffscreenCanvas==='undefined'||typeof OffscreenCanvas.prototype.transferToImageBitmap!=='function')throw Error('no workers');
  if(!url)url=URL.createObjectURL(new Blob(['self.window=self;var ART32=('+window.ART32.toString()+');var A=ART32();('+WORK.toString()+')(A);'],{type:'text/javascript'}));hire()}catch(e){oops('boot',e);off()}};
/* nothing to draw for a while: the workers go home and give their memory back (about 100 MB on a phone). The pictures stay */
const home=()=>{for(const w of ws)try{w.terminate()}catch(e){}ws=[];for(const p of [...BYID.values()]){p.w=null;if(p.wait>0)drop(p)}};
let idle=0;setInterval(()=>{if(!ws.length||dead)return;const n=performance.now();if(!idle||TALK.on||ws.some(w=>w.load>0)){idle=n;return}if(n-idle>14000){idle=0;home()}},2500);
/* no workers here: the same pictures are drawn on the page itself, one piece a frame, while the opening shot is held */
const off=()=>{dead=true;for(const w of ws)try{w.terminate()}catch(e){}ws=[];for(const p of BYID.values())if(!full(p)){p.w=null;p.todo=p.poses.slice()}};
const post=(p,m)=>{if(!p.w){let b=ws[0];for(const w of ws)if(w.load<b.load)b=w;if(b.load>0&&ws.length<cl((navigator.hardwareConcurrency||2)-1,1,3))try{b=hire()}catch(e){}p.w=b}p.w.load++;m.id=p.uid;p.w.postMessage(m)};
const got=(w,m)=>{parts++;pT=performance.now();const p=BYID.get(m.id);if(m.part==='ok'&&p&&p.kind==='p'&&!p.timed){p.timed=1;if(m.d>3200)slow1=.8}if(m.part==='ok'||m.part==='dog'||m.part==='back'||m.part==='err')w.load--;if(!p){return}
 if(m.part==='head'){m.d.f=p.f;if(p.head)shut(p.head);p.head=m.d;if(p.f.hs==='pony')p.head.tail=A.ponytail(p.f,p.key,p.q,p.li)}else if(m.part==='body'){if(p.body)shut(p.body);p.body={c:m.d.c,B:m.d.B,F:A.frame(p.f),r:{arm:m.d.arm}}}else if(m.part==='arm'){for(const k in m.d)if(p.arms[k])shut(p.arms[k]);Object.assign(p.arms,m.d)}else if(m.part==='ok'){p.wait--;F.ms[p.id]=Math.round(m.d)}else if(m.part==='dog'){p.dog=m.d;p.wait--}else if(m.part==='back'){p.back=m.d.c;p.wait--}else if(m.part==='err'){oops('draw '+p.id,m.d);p.wait--;p.bad=1}};
const full=p=>p.bad||p.wait===0&&(p.kind==='dog'?!!p.dog:p.kind==='back'?!!p.back:!!(p.head&&p.body));
/* somebody from the start: also when their worker has gone home and one more arm is needed */
const whole=p=>({k:'p',n:p.id,f:p.f0,key:p.key,q:p.q,qb:p.qb,li:p.li,side:p.side,poses:p.poses});
const get=(kind,n,key,li,side,q,f0)=>{const f=f0||A.PEOPLE[n],look=f&&f.look||'',id=[kind,n,key,li.id+(li.v||''),side,q.h,q.b,look].join('|');let p=REC.get(id);if(!p){p={uid:++uid,id:n,kind,f,f0:look?f:f0,key,li,side,q:q.h,qb:q.b,arms:{},poses:[],wait:0,used:++tick};REC.set(id,p);BYID.set(p.uid,p);p.rid=id;
   if(kind==='p')p.miss=(s,k)=>{if(dead)return;p.asked=p.asked||{};if(p.asked[k])return;p.asked[k]=1;if(!p.w){boot();if(dead)return;p.wait++;post(p,whole(p))}p.wait2=1;p.wait++;post(p,{k:'arms',list:[s]})}}p.used=++tick;return p};
const want=(kind,n,key,li,side,q,poses,f0)=>{const p=get(kind,n,key,li,side,q,f0);if(p.bad)return p;const fresh=(poses||[]).filter(z=>!p.poses.some(y=>y[0]===z[0]&&(y[1]||0)===(z[1]||0)));p.poses.push(...fresh);if(!dead&&(!p.sent||fresh.length))boot();
 if(dead){if(kind==='p'){p.miss=null;p.todo=(p.todo||[]).concat(fresh)}return p}
 if(!p.sent){p.sent=1;p.wait++;post(p,kind==='p'?whole(p):kind==='dog'?{k:'dog',key,q:Math.min(1.2,p.q),li}:{k:'back',n,key,q:Math.min(1,p.qb),li,f:p.f0})}
 else if(fresh.length){p.wait++;post(p,p.w?{k:'arms',poses:fresh}:whole(p))}return p};
/* the small portraits and the title picture (faces32) use the same workers */
F.parts={want,full,REC,drop:p=>drop(p),isDead:()=>dead};
/* the graphics chip lost its pictures (lost33): everybody and every place is drawn again. A scene that is on waits a moment in the dark */
if(window.LOST33)LOST33.add(()=>{home();for(const p of [...REC.values()])drop(p);for(const r of [...SETC.values()])shutSet(r);A.cache.clear();A.propClear();LV=null;F.pre=null;wl=null;if(cur){cur.ok=0;cur.need=null;cur=null}});
/* one piece on this page (only when there are no workers) */
const step=p=>{A.FLIP=p.side==='m';if(p.kind==='dog'){if(!p.dog){p.dog=A.buildDog(p.key,Math.min(1.2,p.q),p.li);p.wait=0;return 1}return 0}if(p.kind==='back'){if(!p.back){p.back=A.buildBack(p.f,p.key,Math.min(1,p.qb),p.li);p.wait=0;return 1}return 0}if(A.prep(p))return 1;p.wait=0;while(p.todo&&p.todo.length){const[ps,hd]=p.todo[0];for(const s of A.poseParts(p,ps,hd))if(!p.arms[A.armName(s)]){A.armGet(p,s);return 1}p.todo.shift()}return 0};
const shut=o=>{if(!o||typeof o!=='object')return;if(typeof ImageBitmap!=='undefined'&&o instanceof ImageBitmap){try{o.close()}catch(e){}return}if(o instanceof HTMLElement||typeof o==='function')return;for(const k in o)if(k!=='f'&&k!=='li')shut(o[k])};
const drop=p=>{REC.delete(p.rid);BYID.delete(p.uid);if(p.w)try{p.w.postMessage({k:'drop',id:p.uid})}catch(e){}shut(p.head);shut(p.body);shut(p.arms);shut(p.dog);if(p.back)shut(p.back)};
const tidy=keep=>{const cap=TOUCH?7:12,l=[...REC.values()].filter(p=>!p.small&&!keep.has(p)).sort((a,b)=>b.used-a.used);for(const p of l.slice(Math.max(0,cap-keep.size))){if(p.wait>0)continue;drop(p)}
 const on=new Set(cur?[sid(cur.set,cur.v,cur.q.s),...Object.values(cur.far||{}).map(p=>sid(p.set,p.v,cur.q.s,1))]:[]),s=[...SETC.values()].filter(r=>!on.has(r.id)).sort((a,b)=>b.used-a.used);for(const r of s.slice(cur?1:2))shutSet(r)};
const shutSet=r=>{SETC.delete(r.id);r.c.width=r.b.width=r.b2.width=1;if(r.f)r.f.c.width=1};
/* ---------- places ---------- */
const SETC=new Map();
const sid=(name,v,q,slim)=>name+'|'+(v||'')+'|'+q+(slim?'|far':'');
const place=(name,v,q,slim)=>{const s=A.SETS[name],id=sid(name,v,q,slim),sc={set:name,v:v||''};let r=SETC.get(id)||slim&&SETC.get(sid(name,v,q));if(r){r.used=++tick;return r}if(slim)q=Math.round(q*16)/20;const t0=performance.now(),X=-2350,Y=-1000,w=4700,h=2320,mk=(X,Y,w,h,fn)=>{const c=A.cv(w*q,h*q),g=c.getContext('2d');g.setTransform(q,0,0,q,-X*q,-Y*q);g.lineCap=g.lineJoin='round';fn(g);return c};
 r={id,s,X,Y,w,h,c:mk(X,Y,w,h,g=>s.back(g,sc)),used:++tick};r.sc=sc;r.c.solid=1;r.b=A.soft(r.c,6.5*q);r.b2=A.soft(r.c,12.5*q);if(slim){r.c.width=1;r.c=r.b}else if(s.front)r.f={X:-1850,Y:420,w:3700,h:1150,c:mk(-1850,420,3700,1150,g=>s.front(g,sc))};SETC.set(id,r);F.ms['set '+name]=Math.round(performance.now()-t0);return r};
const haveSet=(name,v,q,slim)=>SETC.has(sid(name,v,q,slim))||!!slim&&SETC.has(sid(name,v,q));
/* ---------- who stands how ---------- */
const TALL={Nan:74,Ashby:84,Tilly:62,Fred:34,Mia:34,Dolly:44,Vale:34,Wren:44,Bev:56,Calloway:26,Croc:14,Monty:12,Kel:22,Jarrah:-10,Turbo:-50,Cutter:-34,Kessler:-34,Tony:6,Silas:-20,Mack:-6,Hollis:44,Rook:26,Guard:-60,Charles:-14,Snags:16,Merv:44};
const IDLE={Nan:'hips',Turbo:'cross',Cutter:'cross',Fred:'hips',Kessler:'cross',Croc:'hips',Pratt:'hips',Guard:'cross',Dolly:'hips',Jarrah:'cross',Mia:'hips',Calloway:'cross',Mack:'down'};
const HOME={Tony:'penthouse',Dolly:'casino',Tilly:'flat',Fred:'cockpit',Vale:'observatory',Ashby:'mansion',Rook:'velvet',Monty:'garage',Mack:'capewren',Dez:'silverroad',Jarrah:'workshop',Hollis:'opal',Calloway:'railyard',Kessler:'pit',Croc:'mangrove',Cutter:'clubhouse',Nan:'shop',Turbo:'gym',Silas:'penthouse',Wren:'flat',Kel:'wharf',Bev:'clubhouse',Mia:'hospital',Pratt:'cellblock'};
/* what a scene does not say by itself. v: which picture of the place (night, rain, fire...). at: where a caller is, as place:version.
   off: in the cast, but at the other end of the line the whole time. me: who holds the phone. all: the whole talk is one call.
   loud: a voice out of loudspeakers.
   ring: calls coming in one after another, each seen in their own place (with: who the first lines are for). dog: the dog is with this person, not on the stage */
const MORE={c11_0:{v:'dust'},c11_4:{v:'dust'},c12_0:{v:'dusk'},c12_4:{v:'night',at:{Jarrah:'workshop:night'}},c13_0:{v:'dusk',off:['Tony']},c13_3:{v:'dusk',off:['Tony']},c14_0:{v:'dusk',at:{Fred:'cockpit:dusk'}},c17_0:{v:'rain'},c17_3:{v:'rain',off:['Dolly']},c20_3:{off:['Tony']},c15_0:{at:{Fred:'cockpit:night'}},tonycall:{all:1,at:{Dez:'riverstorm'},dog:'Dez'},c21_0:{at:{Fred:'riverstorm:rain'}},ledger:{v:'rain',at:{Fred:'cockpit:night'}},
 c28_0:{v:'fire',at:{Ashby:'mansion:night'}},c28_5:{v:'smoke'},c29_0:{v:'night'},c29_6:{v:'night'},c30_4:{at:{Fred:'cockpit:night'}},c31_0:{v:'fog'},c32_6:{at:{Fred:'cockpit:night'}},c33_8:{loud:['Silas'],at:{Silas:'deck'}},c34_0:{at:{Tony:'storm:boat'}},c34_4:{at:{Tony:'storm:boat'}},lightdawn:{v:'dawn',at:{Tony:'storm:dawnboat'}},
 c37_0:{at:{Tony:'beach:day'}},c37_3:{v:'snow'},c38_0:{v:'night'},c38_4:{v:'night',at:{Kessler:'railyard',Jarrah:'workshop:night'}},c41_0:{v:'night'},c41_3:{v:'night',at:{Fred:'cockpit:night'}},c42_0:{v:'kestrel',rain:.8},c42_3:{v:'monsoon',rain:.6},seismo:{v:'smoke',on:['Vale'],ring:1,with:'Dez',at:{Dez:'silverroad:night',Kessler:'pit:night',Croc:'mangrove:night'}},c44_0:{v:'ash'},c44_3:{at:{Vale:'observatory:ash'}},c45_0:{me:'Monty',at:{Fred:'cockpit:ash'}},c45_3:{me:'Monty',at:{Fred:'cockpit:ash',Vale:'cockpit:ash'}},
 calloway:{v:'ash'},c46_3:{v:'ash',at:{Calloway:'railyard:ash'}},c47_3:{at:{Tony:'lobby'}},c48_2:{at:{Tony:'lobby'}},offer:{v:'burn',at:{Monty:'lobby'}},arrest:{v:'burn',at:{Monty:'lobby'}},c49_3:{idle:{Turbo:'down'}},turbo:{idle:{Turbo:'down'},at:{Monty:'lobby'}},
 /* Charles is a giant, and never puts the fork down */chamber:{big:{Charles:[-215,1.2]},idle:{Charles:'fork'},hand:{Charles:'fork'},k:{0:[['wide'],['mcu',null,1.5]],1:[['mcu']],2:[['ots']],3:[['mcu']],4:[['cu']],5:[['cu']],7:[['two']],8:[['wide']]}},
 /* the endings. pup: the dog is there although the scene does not name him. k: the pictures for a line, chosen by hand. mood: how whoever listens to a line feels about it. idle: how somebody stands while not talking, hand: while talking. big: somebody drawn higher and larger, [up, size] */
 endA:{v:'am',pup:1,mood:{0:'smile',2:'smile',3:'smile',4:'smile'},k:{1:[['mcu']],2:[['cu']],4:[['cu'],['wide',null,1.7]]}},endB:{v:'burn',k:{1:[['mcu']],2:[['wide']],3:[['cu']]}}};
const liOf=(s,v)=>s.lis&&s.lis[v]||s.li;
const REACT={angry:'worried',shock:'worried',sad:'sad',worried:'worried',smile:'smile',smirk:'',"":''},COOL=/^(Tony|Silas|Turbo|Cutter|Kessler|Rook|Dolly|Mack|Guard)$/;
const DOG='Rusty',known=n=>!!A.PEOPLE[n]&&!!CAST[n];
const offs=(sc,L)=>L.via||(!sc.cast.includes(L[0])&&L[0]!==DOG?'phone':null);
/* ---------- the whole scene worked out before it starts ---------- */
const PLANS=new WeakMap();let cur=null;
/* what Dez and Monty have on: the clothes, the hat and the haircut from the shops, and the mountain gear where it is cold, the same as on the
   map (b3_look). Whoever you aren't playing as wears what the one beside you wears. Nobody changes while a scene is on */
const PLAIN=F.PLAIN={Dez:A.PEOPLE.Dez,Monty:A.PEOPLE.Monty},garb=n=>{const me=(A5ME.n==='Monty')===(n==='Monty'),p=me?P:MONTY&&!MONTY.rm?MONTY:null;if(!p)return{};const g=me&&P.gear&&COLD.v>.18;return{shirt:g?'#d8452b':p.shirt,hat:g?'#ece7da':p.hat,hair:p.hair,hs:p.hs}};
const dress=F.dress=()=>{if(cur||state==='ending')return;try{for(const n in PLAIN)A.PEOPLE[n]=A.dress(garb(n),n);A.PEOPLE.Driver=A.driver(A.PEOPLE.Dez)}catch(e){oops('dress',e)}};
/* the older portraits, for machines that can't draw in the background */
for(const n in PLAIN){const c=CAST[n],b={...c},is={jersey:'tee',polo:'tee',hoodie:'tee',puffer:'tee'},own=(k,fn)=>Object.defineProperty(c,k,{enumerable:true,configurable:true,get(){try{const v=fn(garb(n));if(v!==undefined)return v}catch(e){}return b[k]}});
 own('col',l=>l.shirt||undefined);own('hair',l=>l.hair||undefined);own('hs',l=>l.hs===null?undefined:l.hs);own('hat',l=>l.hat||null);own('top',l=>{const w=l.shirt&&A.WEAR[l.shirt];return w?is[w.top]||w.top:l.shirt?'tee':undefined})}
const WH=()=>{dress();return[W+'x'+H+GFX.mode,A.PEOPLE.Dez.look||'',A.PEOPLE.Monty.look||''].join('|')};
const usable=key=>{const sc=SCENES[key];return!!(sc&&A.SETS[sc.set]&&sc.cast)};
/* how many times Rusty has spoken before this scene */
let DT=null;const dogTurn=key=>{if(!DT){DT={};let n=0;try{for(const m of MIS)for(const s of m.steps())if(s&&s.k==='talk'&&s.cine){if(DT[s.cine]===undefined)DT[s.cine]=n;for(const l of s.lines)if(l[0]===DOG)n++}}catch(e){oops('dogs',e)}}return DT[key]||0};
const plan=(key,lines)=>{let S=PLANS.get(lines);const q=fine();if(S&&S.key===key&&(S===cur||S.wh===WH()))return S;const sc=SCENES[key];if(!usable(key))return null;if(typeof a7prep==='function')try{a7prep(lines)}catch(e){}
 for(const L of lines)if(L[0]!==DOG&&!known(L[0])&&!offs(sc,L))return null;
 const art=A.SETS[sc.set],kk=art.key||-1,more=MORE[key]||{},v=more.v||'',awy=n=>!!(more.off&&more.off.includes(n));S={key,sc,lines,wh:WH(),set:sc.set,v,more,q,li:liOf(art,v),kk,P:{},ord:[],L:[],need:null};
 let ppl=sc.cast.filter(n=>n!==DOG&&known(n)&&!awy(n)&&(!lines.some(l=>l[0]===n)||more.on&&more.on.includes(n)||lines.some(l=>l[0]===n&&!offs(sc,l))));const dog=!more.dog&&(sc.cast.includes(DOG)||!!more.pup||lines.some(l=>l[0]===DOG));if(!ppl.length)ppl=['Dez'];
 const n=ppl.length,XS=n===1?[dog?-430:-60]:n===2?[-575,610]:n===3?[-960,-120,790]:[-1190,-430,330,1100];
 ppl.forEach((p,i)=>{let dir=n===1?1:i===0?1:i===n-1?-1:0;if(!dir){let a=0,b=0;lines.forEach((l,j)=>{if(l[0]!==p)return;for(const m of[lines[j-1],lines[j+1]])if(m){const o=ppl.indexOf(m[0]);if(o>=0&&o<i)a++;if(o>i)b++}});dir=a>b?-1:1}S.P[p]={n:p,x:XS[i],y:TALL[p]||0,s:n===4?.95:1,dir,ph:(A.PEOPLE[p].ph||i),poses:[],st:{}};if(more.big&&more.big[p])[S.P[p].y,S.P[p].s]=more.big[p];S.ord.push(p)});
 if(dog){S.dog={n:DOG,x:n===1?520:n===2?40:n===3?330:-50,y:n===1?500:n===2?600:640,s:n===1?.95:.8,dir:n===1?-1:1,ph:1.3,st:{}}}
 const pos=n=>n===DOG?S.dog:S.P[n],two=n>1,bun=n=>/bun/.test(A.PEOPLE[n].hs);
 /* who is on the line. The person on the stage who holds the phone stays on it for the lines between, and for an answer straight after */
 const me=more.me&&S.P[more.me]?more.me:S.P.Dez?'Dez':S.ord[0],away=L=>L[0]!==DOG&&(!S.P[L[0]]||!!L.via&&L[0]!==me),call=lines.map(L=>away(L)?{who:L[0],via:L.via||(awy(L[0])?(lines.find(l=>l[0]===L[0]&&l.via)||{}).via:0)||'phone',loud:!!(more.loud&&more.loud.includes(L[0]))}:null),n0=lines.length;
 for(let i=0;i<n0;i++){if(call[i]||lines[i][0]!==me)continue;const a=call[i-1],b=call[i+1];let c=more.with?{who:more.with,via:'phone'}:null;if(c);else if(lines[i].via||more.all)for(let d=1;d<n0&&!c;d++)c=call[i+d]||call[i-d]||null;else if(a&&!a.loud&&!S.P[a.who]&&!/^Rusty\b|\bheard h(er|im)\b/i.test(lines[i][1]))c=a;else if(!a&&b&&i>0&&call.slice(0,i).some(z=>z&&z.who===b.who))c=b;if(c)call[i]={...c,via:lines[i].via||c.via}}
 const side=n=>{const w=(more.at&&more.at[n]||HOME[n]||(sc.set==='penthouse'?'wharf':'penthouse')).split(':');return w[0]===sc.set&&(w[1]||'')===v||!A.SETS[w[0]]?[sc.set==='penthouse'?'wharf':'penthouse','']:[w[0],w[1]||'']};
 const farOf=(n,dir)=>{S.far=S.far||{};if(S.far[n])return S.far[n];const[hs,hv]=side(n),ar=A.SETS[hs];return S.far[n]={n,set:hs,v:hv,sc:{set:hs,cast:[],fx:null,v:hv},li:liOf(ar,hv),kk:ar.key||-1,dir,x:0,y:TALL[n]||0,s:1,ph:A.PEOPLE[n]&&A.PEOPLE[n].ph||0,poses:[],st:{},at:Object.keys(S.far).length}};
 let dogs=dogTurn(key);const dogShot=()=>S.dog?['dog','dogm','dogl'][dogs++%3]:'dog';
 let prev={k:'',who:'',p:''},lastWide=-9;const lastPose={};
 lines.forEach((L,i)=>{const who=L[0],e=L[2]||'',tx=L[1],len=tx.length,say=Math.max(len/SAY,.7),h=rnd(i,lines.length,key.length),h3=rnd(i*3+1,len,7),bang=/!/.test(tx),ask=/\?/.test(tx),o={who,e,say,long:len>60,segs:[],call:call[i]||null};
  let to=null;for(let j=i-1;j>=0&&!to;j--)if(lines[j][0]!==who&&pos(lines[j][0])&&lines[j][0]!==DOG&&!offs(sc,lines[j]))to=lines[j][0];for(let j=i+1;j<lines.length&&!to;j++)if(lines[j][0]!==who&&pos(lines[j][0])&&lines[j][0]!==DOG)to=lines[j][0];if(!to)to=S.ord.find(n=>n!==who)||(S.dog&&who!==DOG?DOG:null);o.to=to;
  if(S.dog&&/\b(Rusty|the dog|good (boy|dog))\b/i.test(tx)&&who!==DOG&&len<44)o.to=DOG;
  /* hands */if(who!==DOG){const pick=e==='angry'?(bang?['point','fist','point']:['point','cross','fist']):e==='shock'?['open','shrug']:e==='sad'?['heart','down']:e==='worried'?(ask?['shrug','open']:['open','heart','down']):ask?['open','shrug','offer']:e==='smirk'?['open','hips','offer','cross']:e==='smile'?['offer','open','heart']:['down','open','offer','down'];let p=pick[(h3*pick.length)|0];if(p===lastPose[who])p=pick[(pick.indexOf(p)+1)%pick.length];lastPose[who]=p;o.pose=more.hand&&more.hand[who]||p}
  const push=(k,f,at,x)=>{o.segs.push({k,f,at:at||0,...x});prev={k,who:f}};
  if(o.call){const cw=o.call.who,hd=o.call.via==='radio'?'radio':'phone',mine=who!==cw,strong=e==='angry'||e==='shock'||e==='sad',p=S.P[me],f=farOf(cw,-p.dir);o.me=o.call.loud?null:me;
   if(o.call.loud){/* his voice comes out of the loudspeakers: he is seen where he is, nobody holds a phone */f.poses.push([o.pose]);push('low',cw,0,{far:true})}
   else{o.hold=hd;p.poses.push(['phone',hd]);f.poses.push(['phone',hd]);const same=prev.k==='split'&&prev.c===cw,run=same?prev.n:prev.c===cw?0:9;o.fresh=!same;o.pose='phone';
    if(more.ring&&i>1){f.dir=i%2?1:-1;push(strong?'cu':'mcu',who,0,{far:true})}
    else if(same&&(strong||h<.34)&&run>0){push(strong?'cu':'mcu',who,0,{far:!mine});prev.c=cw;prev.n=0}else{push('split',who);prev.c=cw;prev.n=(run===9?0:run)+1}}}
  else if(more.k&&more.k[i])for(const z of more.k[i])push(z[0],z[1]||who,z[2]);
  else if(who===DOG)push(dogShot(),DOG,0,S.dog?null:{farDog:1});
  else if(i===0)push(two||S.dog?'wide':'solo',who);
  else{let c;const last=i===lines.length-1;if(e==='angry'||e==='shock')c=bang?['ecu','low','cu','mcu']:['cu','low','ecu','mcu'];else if(e==='sad'||e==='worried')c=['cu','mcu','ecu','ots'];else if(e==='smirk'||e==='smile')c=['mcu','ots','cu','low','two'];else c=['ots','mcu','two','cu','mcu'];
   if(last&&lines.length>5&&two&&e!=='angry'&&e!=='shock')c=['wide','two'];const r=(h*c.length)|0;c=[...c.slice(r),...c.slice(0,r)];const size={wide:0,solo:0,two:1,ots:2,low:2,mcu:2,cu:3,ecu:4,dog:3,dogm:1,dogl:4,split:1};
   const ok=k=>{if(k==='ots'&&(!two||!to||to===DOG||bun(to)||n>2&&Math.abs(S.P[to].x-S.P[who].x)>1300))return false;if((k==='two'||k==='wide')&&(!two||i-lastWide<3))return false;if(prev.who===who&&Math.abs(size[k]-size[prev.k])<1)return false;if(k===prev.k&&(k==='ecu'||k==='low'||k==='two'))return false;return true};
   push(c.find(ok)||(prev.k==='mcu'?'cu':'mcu'),who)}
  if(/two|wide/.test(prev.k))lastWide=i;
  /* a long line: a look at whoever is listening, then back a little closer */
  const k0=o.segs[0].k,other=!(more.k&&more.k[i])&&o.to&&o.to!==DOG&&S.P[o.to]&&o.to!==who?o.to:null;if(!o.call&&other&&say>2.9&&k0!=='wide'){const a=say*.46;push('react',other,a);push(k0==='cu'||k0==='ecu'?'mcu':'cu',who,a+1.25)}else if(!o.call&&i===0&&who!==DOG&&say>2.4&&two)push('mcu',who,Math.min(say*.62,2.7));
  o.via=L.via||(o.call&&who===o.call.who?o.call.via:null);if(S.P[who]&&o.pose&&!o.call)S.P[who].poses.push([o.pose]);S.L.push(o)});
 for(const p of Object.values(S.P)){p.idle=more.idle&&more.idle[p.n]||IDLE[p.n]||'down';p.poses.push([p.idle],['down'])}
 if(more.dog&&lines.some(l=>l[0]===DOG)){const f=farOf(more.dog,-1);S.fdog={n:DOG,x:60,y:500,s:.95,dir:1,ph:1.3,st:{},f}}
 return PLANS.set(lines,S),S};
/* everything a scene needs, asked for */
const gather=S=>{const q=S.q,o=[],l=[],ask=(p,li,kk)=>p.r=want('p',p.n,kk*p.dir,li,p.dir<0?'m':'',q,uniq(p.poses));for(const p of Object.values(S.P))o.push(ask(p,S.li,S.kk));if(S.dog)o.push(S.dog.r=want('dog',DOG,S.kk*S.dog.dir,S.li,'',q));
 for(const p of Object.values(S.far||{}))if(A.PEOPLE[p.n]&&p.poses.length)(p.at>1?l:o).push(ask(p,p.li,p.kk));if(S.fdog)l.push(S.fdog.r=want('dog',DOG,S.fdog.f.kk,S.fdog.f.li,'',q));
 for(const L of S.L)for(const s of L.segs)if(s.k==='ots'&&L.to&&S.P[L.to]){const p=S.P[L.to];p.b=want('back',L.to,S.kk*p.dir,S.li,'',q);o.push(p.b)}S.need=o;S.later=l;return o.concat(l)};
const uniq=l=>{const o=[];for(const z of l)if(!o.some(y=>y[0]===z[0]&&(y[1]||0)===(z[1]||0)))o.push(z);return o};
const ready=S=>{if(S.ok&&S===cur)return true;if(!S.need||S.need.some(p=>REC.get(p.rid)!==p))gather(S);else for(const p of S.need.concat(S.later))p.used=++tick;let ok=true;for(const p of S.need){if(p.bad)S.bad=1;if(dead&&ok&&step(p))return false;if(!full(p))ok=false}
 if(!haveSet(S.set,S.v,S.q.s)){place(S.set,S.v,S.q.s);return false}for(const p of Object.values(S.far||{}))if(p.at<2&&!haveSet(p.set,p.v,S.q.s,1)){place(p.set,p.v,S.q.s,1);return false}if(ok)S.ok=1;return ok};
/* a place at the other end of the line; the ones seen and done with are let go */
const farSet=(S,p)=>{if(!haveSet(p.set,p.v,S.q.s,1)){const l=[...SETC.values()].filter(r=>/far$/.test(r.id)).sort((a,b)=>b.used-a.used);for(const r of l.slice(2))shutSet(r)}return place(p.set,p.v,S.q.s,1)};
Object.assign(F.parts,{place,haveSet,liOf,fine,TALL,tidy,step,ease,cl,lp,out3});F.plan=plan;F.gather=gather;F.ready=ready;F.usable=usable;F.MORE=MORE;F.TALL=TALL;F.IDLE=IDLE;F.HOME=HOME;
/* is this scene still being drawn? The opening shot waits for it. After too long the older cutscene is used */
let giveUp=null,w0=0,wl=null;
let bt=-1,bl=null,bv=false;F.busy=(key,lines)=>{if(bt===GT&&bl===lines)return bv;bt=GT;bl=lines;return bv=busy(key,lines)};
const busy=(key,lines)=>{if(!F.on||giveUp===lines)return false;try{const S=plan(key,lines);if(!S){giveUp=lines;return false}if(S===cur&&S.ok)return false;if(wl!==lines){wl=lines;w0=performance.now()}if(ready(S)){if(S.bad)giveUp=lines;return false}const wt=performance.now()-w0;if(wt>(dead?16000:performance.now()-pT<4000?20000:9000)){giveUp=lines;wl=null;oops('slow '+key,'not ready in time');return false}return true}catch(e){oops('busy',e);giveUp=lines;return false}};
/* draw the people of the next talk early, while the game goes on */
let pw=1;const soon=()=>{if(dead||!F.on||typeof MIS==='undefined')return;dress();if(!TALK.on)slow=slow1;const o=[],now=l=>TALK.on&&l===TALK.lines;/* pre: a step that starts scenes by itself says which one comes next */if(typeof VEGG!=='undefined'&&(VEGG.ph==='jump'||VEGG.in)&&!EGG.found.has('charles')&&usable('chamber')&&!now(VCH_FIRST))o.push({cine:'chamber',lines:VCH_FIRST});else if(M.act&&M.steps){for(let i=M.si;i<M.steps.length&&o.length<1;i++){const s=M.steps[i];if(s&&s.k==='talk'&&s.cine&&!now(s.lines))o.push(s);else if(s&&s.pre){const z=s.pre();if(z&&!now(z[1]))o.push({cine:z[0],lines:z[1]})}}}else if(window.EPIC33&&EPIC33.next){/* the big side missions say which scene comes next */if(!now(EPIC33.next.lines))o.push(EPIC33.next)}else{const m=MIS[M.idx];if(m){const a=m.steps();const s=a&&a.find(s=>s&&s.k==='talk'&&s.cine);if(s)o.push(s)}}
 if(!o.length&&M.act&&window.REEL32&&!TALK.on)REEL32.ahead();
 for(const s of o){const k=s.cine+'|'+WH();if(F.pre===k)return;F.pre=k;const S=plan(s.cine,s.lines);if(S){const keep=new Set(gather(S));if(cur&&cur.need)for(const p of cur.need.concat(cur.later||[]))keep.add(p);tidy(keep)}}};
/* ---------- mouths ---------- */
const lipsOf=tx=>{const o=[];for(let i=0;i<tx.length;i+=2){let b=[0,0,0];for(let k=i;k<Math.min(i+2,tx.length);k++){const v=A.viseme(tx,k);if(v[0]>=b[0])b=v}if(/[mbp]/i.test(tx.substr(i,2)))b=[b[0]*.2,b[1],b[2]];o.push(b)}return o};
/* ---------- the camera ---------- */
const fit=(vw,span,m)=>vw/(span+m);
const camera=(S,o,g,t,asp)=>{const vw=1800*asp,k=g.k,p=g.f===DOG?S.dog:S.P[g.f],q=ease(t/7),d=p?p.dir:1,c={x:0,y:150,z:1,r:0,bx:0,by:190,show:null,soft:0,dim:0};const xs=S.ord.map(n=>S.P[n].x).concat(S.dog&&S.ord.length<2?[S.dog.x]:[]),lo=Math.min(...xs),hi=Math.max(...xs);
 if(k==='wide'||k==='solo'){const z0=Math.min(1,fit(vw,hi-lo,1150)),f=g.first?1:0;c.x=(lo+hi)/2+(S.ord.length===1&&!S.dog?170:0);c.z=z0*lp(f?.86:.94,f?1.0:.88,q);c.y=lp(f?170:140,150,q)}
 else if(k==='two'){const r=S.P[o.to]||p;c.x=(p.x+r.x)/2+(p.x-r.x)*.05;c.z=Math.min(1.42,fit(vw,Math.abs(p.x-r.x),1020))*(1+.05*q);c.y=112;c.soft=.55;c.by=170;const hw=vw/2/c.z-190;if(S.ord.length>2)c.show=[DOG,...S.ord.filter(n=>n===p.n||n===o.to||Math.abs(S.P[n].x-c.x)<hw)];else if(o.to===DOG)c.show=[p.n,DOG];if(S.dog&&(!c.show||c.show.includes(DOG))&&Math.abs(S.dog.x-c.x)<vw/2/c.z+60){const l=o.long;c.y=l?268:226;c.z=Math.min(l?1.13:1.2,c.z)*(1+.03*q)}}
 else if(k==='ots'){const r=S.P[o.to];c.x=p.x+d*330;c.z=Math.min(1.36,vw/2260)*(1+.05*q);c.y=p.y+122;c.soft=1;c.show=[p.n];c.back=r;c.bx=-d*120;c.dim=.05}
 else if(k==='low'){c.x=p.x+d*190+d*18*t*.3;c.z=1.62*(1+.05*q);c.y=p.y+128;c.r=-.030*d;c.by=-70;c.soft=1;c.show=[p.n];c.bx=-d*260;c.dim=.06}
 else if(k==='mcu'){c.x=p.x+d*225-d*30*q;c.z=1.52*(1+.05*q);c.y=p.y+140;c.soft=1;c.show=[p.n];c.bx=-d*230;c.by=150;c.dim=.06}
 else if(k==='react'){c.x=p.x+d*150;c.z=1.95*(1+.02*t);c.y=p.y+64;c.soft=2;c.show=[p.n];c.bx=-d*330;c.by=130;c.dim=.10}
 else if(k==='cu'){c.x=p.x+d*140-d*20*q;c.z=1.98*(1+.07*q);c.y=p.y+92;c.soft=2;c.show=[p.n];c.bx=-d*300;c.by=120;c.dim=.10}
 else if(k==='ecu'){c.x=p.x+d*46;c.z=2.5*(1+.07*q);c.y=p.y+62;c.soft=2;c.show=[p.n];c.bx=-d*260;c.by=90;c.dim=.14}
 else if(k==='dog'){c.x=S.dog.x-6;c.y=S.dog.y-16;c.z=1.55/S.dog.s*(1+.05*q);c.soft=2;c.show=[DOG];c.by=430;c.bx=80;c.dim=.10}
 else if(k==='dogl'){const h=S.dog.dir;c.x=S.dog.x+h*120-h*24*q;c.y=S.dog.y-52;c.z=2.05/S.dog.s*(1+.05*q);c.r=.03*h;c.soft=2;c.show=[DOG];c.by=390;c.bx=-h*160;c.dim=.12}
 else if(k==='dogm'){let r=null;for(const n of S.ord)if(!r||Math.abs(S.P[n].x-S.dog.x)<Math.abs(r.x-S.dog.x))r=S.P[n];c.x=(S.dog.x*1.5+(r?r.x:S.dog.x)*.5)/2;c.y=S.dog.y-210;c.z=1.22*(1+.05*q);c.soft=1;c.show=r?[DOG,r.n]:[DOG];c.by=330;c.dim=.04}
 if(asp<1.5&&/mcu|low|cu|react|ecu/.test(k)){c.x=p.x+(c.x-p.x)*Math.max(.1,(asp-.7)/.9);if(asp<1.15){if(k==='mcu'){c.z*=.75;c.y=p.y+122;c.by+=20}else if(k==='low'){c.z*=.98;c.y=p.y+88}else c.z*=.86}}
 /* a phone held upright: closer together, and everybody who is meant to be seen is in the picture */
 if(asp<1.15){const at=n=>(n===DOG?S.dog:S.P[n]).x,among=l=>{const v=l.map(at),a=Math.min(...v),b=Math.max(...v);c.x=(a+b)/2;c.z=Math.min(c.z,fit(vw,b-a,790))};
  if(k==='wide'||k==='solo')c.z=Math.min(1,fit(vw,hi-lo,800))*lp(.95,1,q);else if(k==='two')among(c.show||[...S.ord,...(S.dog?[DOG]:[])]);else if(k==='dogm')among(c.show);
  else if(k==='ots'){c.x=p.x+d*250;c.z=.92*(1+.04*q);c.y=p.y+96}else if(k==='dogl'){c.x=S.dog.x+S.dog.dir*(30-14*q);c.z*=.80}}
 /* nobody ends in mid-air: the picture stops above the hems */
 {let low=1e9;for(const n of c.show?c.show.filter(n=>n!==DOG):S.ord){const m=S.P[n];if(m)low=Math.min(low,m.y+1390*m.s)}const y=low-900/c.z;if(y<c.y){c.by+=(y-c.y)*.45;c.y=y}}
 return c};
/* ---------- drawing a view ---------- */
let LV=null;const liveSoft=(g,set,t,R,k)=>{const D=DPR,w=Math.max(8,Math.ceil(R.w*D/k)),h=Math.max(8,Math.ceil(R.h*D/k)),m=g.getTransform();if(!LV)LV=A.cv(w,h);LV.width=w;LV.height=h;const q=LV.getContext('2d');q.setTransform(m.a/k,m.b/k,m.c/k,m.d/k,(m.e-R.x*D)/k,(m.f-R.y*D)/k);q.lineCap=q.lineJoin='round';set.s.live(q,t,set.sc);g.save();g.setTransform(D,0,0,D,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(LV,R.x,R.y,w*k/D,h*k/D);g.restore()};
const paint=(g,R,set,S,cam,ppl,o)=>{const z=R.h/720,t=o.t;g.save();g.beginPath();g.rect(R.x,R.y,R.w,R.h);g.clip();g.translate(R.x+R.w/2+(o.sx||0),R.y+R.h/2+(o.sy||0));g.rotate(cam.r||0);const over=cam.r||o.roll?1.05:1;if(o.roll)g.rotate(o.roll);
 /* the place */g.save();const bz=Math.max(z*.40*(1+(cam.z-1)*.55)*over,R.w/4560,R.h/2240);g.scale(bz,bz);const hw=R.w/2/bz,hh=R.h/2/bz,bx=cl(cam.x*.62+cam.bx+(o.far||0),-2330+hw,2330-hw),by=cl(cam.by,-985+hh,1305-hh);g.translate(-bx,-by);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';const im=(c,a)=>{g.globalAlpha=a;g.drawImage(c,set.X,set.Y,set.w,set.h);g.globalAlpha=1},sf=cam.soft*ease((o.ct===undefined?9:o.ct)/.45+.35);if(sf<=0)im(set.c,1);else if(sf<1){im(set.c,1);im(set.b,sf)}else if(sf<2){im(set.b,1);if(sf>1)im(set.b2,sf-1)}else im(set.b2,1);
 if(set.s.live){g.lineCap=g.lineJoin='round';if(!GFX.lite||o.main)try{if(sf>.5)liveSoft(g,set,t,R,cl((sf<=1?6.5*sf:lp(6.5,12.5,sf-1))*bz*DPR,2,14));else set.s.live(g,t,set.sc)}catch(e){oops('live '+set.id,e)}}g.restore();if(cam.dim){g.fillStyle=A.css(A.mx(S.li.amb||'#40304a','#0c0612',.7),cam.dim*1.3);g.fillRect(-R.w,-R.h,R.w*2,R.h*2)}
 /* the people */const pz=z*.40*cam.z*over;g.save();g.scale(pz,pz);g.translate(-cam.x,-cam.y);let fr=set.f&&o.front!==false;const front=()=>{if(fr){fr=false;g.drawImage(set.f.c,set.f.X,set.f.Y,set.f.w,set.f.h)}};if(o.behind)o.behind(g,t);for(const p of ppl){if(fr&&(p.x>-300||p.dog))front();who(g,p,S,t,o)}front();if(o.prop)o.prop(g,t);g.restore();if(cam.back&&cam.back.b&&cam.back.b.back){const b=cam.back.b.back,B=A.BKB,d=-cam.back.dir,p0=ppl[0];g.save();g.scale(pz,pz);g.translate(-cam.x,-cam.y);g.translate(p0.x+p0.dir*(1010+(o.nudge||0)),cam.y-26+(cam.back.y-p0.y)*.35+Math.sin(t*.9)*5);g.scale(1.42*-d,1.42);g.drawImage(b,-B.x,-B.y,B.w,B.h);g.restore()}
 g.restore()};
const who=(g,p,S,t,o)=>{const u=p.u,r=p.r;if(p.dog){if(r&&r.dog)A.drawDog(g,r,{x:p.x,y:p.y,s:p.s,dir:p.dir,t:t+p.ph,dt:o.dt,mood:u.mood,st:p.st,talk:u.talk,barking:u.bark,look:u.look});return}if(!r||!r.head||!r.body)return;A.drawPerson(g,r,{x:p.x+(u.dx||0),y:p.y+(u.dy||0),s:p.s,dir:p.dir,t:t+p.ph,dt:o.dt,mood:u.mood,pose:u.pose,hold:u.hold,st:p.st,talk:u.talk,emph:u.emph,look:u.look,yaw:u.yaw,lean:u.lean||0,snap:u.snap})};
/* what one person is doing just now */
const act=(S,p,o,i,t,sp)=>{const u=p.u||(p.u={}),L=S.lines[i],me=o.who===p.n,e=L[2]||'';let tgt=null;if(o.call&&o.me===p.n)tgt=null;else if(me)tgt=o.to?(o.to===DOG?S.dog:S.P[o.to]):null;else tgt=o.who===DOG?S.dog:S.P[o.who]||null;
 /* faces */if(me)u.mood=e;else{let own=moodOf(p.n,S.lines,i-1);const rx=t>.45+p.ph*.05?REACT[e]:own;u.mood=o.call&&p.n!==o.me?own||'':COOL.test(p.n)?(e==='angry'&&own==='angry'?'angry':e==='smirk'||own==='smirk'?'smirk':own==='worried'?'worried':''):e===''?(own==='angry'||own==='shock'?'':own):rx===''&&own==='smirk'?'smirk':rx;if(S.more.mood&&S.more.mood[i]!==undefined&&t>.3)u.mood=S.more.mood[i]}
 /* eyes and head */const a=t*.61+p.ph*2.1,away=me&&Math.sin(a)>.86?1:0;if(tgt&&tgt!==p){const dx=(tgt.x-p.x)*p.dir,dy=tgt.y-p.y;u.look=[cl(dx/760,-.9,.86)*(away?.25:1),cl(dy/640,-.5,.8)+(away?-.18:0)];u.yaw=cl(dx/5200,-.12,.13)*(away?.3:1)}else{u.look=[o.call&&o.me===p.n?.12:.3,o.call&&o.me===p.n?.05:0];u.yaw=.04}
 /* hands */const talkT=o.say,g0=.10+p.ph*.02%.1;u.hold=o.call&&o.me===p.n?o.hold:undefined;if(o.call&&o.me===p.n)u.pose='phone';else if(me&&t>g0&&t<Math.max(1.5,talkT+.35))u.pose=o.pose;else u.pose=me&&t<=g0?(u.pose||p.idle):p.idle;if((u.mood==='sad'||u.mood==='worried')&&u.pose===p.idle&&p.idle!=='cross')u.pose='down';
 u.talk=me?sp.v:[0,0,0];u.emph=me&&sp.emph;u.lean=me?Math.sin(t*1.1+p.ph)*.004:0;/* somebody listening nods now and then */u.dy=me?0:Math.max(0,Math.sin(t*2.6+p.ph))*Math.max(0,Math.sin(t*.7+p.ph*2))*7;u.dx=0;return p};
/* ---------- the words ---------- */
let SUB=null;const FS=()=>Math.round(cl(Math.min(H*.0325,W*.036),W<520?15:16,30));
const words=(L,R,via)=>{const fs=FS(),V=via&&typeof VIA!=='undefined'&&VIA[via],font=V?V.f(Math.round(fs*(via==='phone'?.96:1.06))):`600 ${fs}px Barlow, sans-serif`,mw=Math.min(W-36,fs*36);if(SUB&&SUB.L===L&&SUB.fs===fs&&SUB.mw===mw)return SUB;ctx.font=font;const ws=L[1].split(' '),sp=ctx.measureText(' ').width,rows=[[]];let w=0;for(const s of ws){const m=ctx.measureText(s).width;if(w+m>mw&&rows[rows.length-1].length){rows.push([]);w=0}rows[rows.length-1].push([s,m]);w+=m+sp}
 /* two even rows read better than a long one and a scrap */if(rows.length===2){const tot=ws.reduce((a,s)=>a+ctx.measureText(s).width+sp,0);let best=null,run=0,k=0;const all=rows.flat();for(let i=0;i<all.length-1;i++){run+=all[i][1]+sp;const d=Math.max(run,tot-run);if(d<=mw&&(best===null||d<best)){best=d;k=i+1}}if(k){rows[0]=all.slice(0,k);rows[1]=all.slice(k)}}
 const out=[];let at=0;rows.forEach((r,j)=>{const tw=r.reduce((a,z)=>a+z[1]+sp,-sp);let x=-tw/2;for(const[s,m]of r){out.push([s,x,j,at]);x+=m+sp;at+=s.length+1}});return SUB={L,fs,mw,font,V,rows:rows.length,out}};
const subs=(S,L,t,R,bar,name,via)=>{const c=CAST[L[0]],Z=words(L,R,via),{fs,V}=Z,lh=Math.round(fs*1.30),tag=V?V.col:c?c.tag:'#ffc93c',nh=Math.round(fs*1.12),port=R.h<H*.8,y1=port?R.y+R.h+nh+fs*1.0:H-bar-Math.round(fs*.55)-(Z.rows-1)*lh-Math.round(fs*.5),nm=name.toUpperCase()+(V?'  ·  '+V.tag:'');
 if(!port){const y0=y1-nh-fs*3.4,q=ctx.createLinearGradient(0,y0,0,H);q.addColorStop(0,'rgba(8,5,12,0)');q.addColorStop(.45,'rgba(8,5,12,.52)');q.addColorStop(1,'rgba(8,5,12,.86)');ctx.fillStyle=q;ctx.fillRect(0,y0,W,H-y0)}
 /* the name on a slanted slip of colour */ctx.font=`${Math.round(fs*.70)}px Anton, Impact, sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';const nw=ctx.measureText(nm).width+fs*1.2,ny=y1-lh*.62-nh*.5,u=out3(t/.18),sk=nh*.22;ctx.save();ctx.translate(W/2,ny);ctx.scale(lp(.86,1,u),1);ctx.beginPath();ctx.moveTo(-nw/2+sk,-nh/2);ctx.lineTo(nw/2+sk,-nh/2);ctx.lineTo(nw/2-sk,nh/2);ctx.lineTo(-nw/2-sk,nh/2);ctx.closePath();ctx.lineJoin='round';ctx.lineWidth=Math.max(2.5,fs*.16);ctx.strokeStyle='#120a0e';ctx.stroke();ctx.fillStyle=tag;ctx.fill();ctx.fillStyle='#140c10';ctx.fillText(nm,0,fs*.05);ctx.restore();
 ctx.font=Z.font;ctx.textAlign='left';ctx.textBaseline='middle';const n=t*CPS;for(const[s,x,j,at]of Z.out){const a=cl((n-at+1)/3.2);if(a<=0)break;ctx.globalAlpha=a;otext(s,W/2+x,y1+j*lh,V?V.col:'#fff',Math.max(3,fs*.20))}ctx.globalAlpha=1;
 if(n>=L[1].length&&Math.floor(GT*2.5)%2){ctx.textAlign='right';ctx.font=`600 ${Math.round(cl(fs*.62,12,17))}px Barlow, sans-serif`;otext(TOUCH?'Tap ▸':'E / Space ▸',W-Math.max(14,W*.018),port?H-20:H-bar-fs*.55,'#ffc93c',3)}};
/* the name of the place, written over the start */
const title=(sc,t,top,py)=>{if(!sc.title)return;const a=cl(Math.min((t-.35)/.45,(4.3-t)/.6));if(a<=0)return;const u=out3((t-.35)/.7),z=Math.round(cl(Math.min(H*.062,W*.062),24,58)),x=Math.max(20,W*.045),y=py?Math.max(6,py-Math.round(z*2.35)):top+Math.max(18,H*.055);ctx.save();ctx.globalAlpha=a;ctx.textAlign='left';ctx.textBaseline='top';const col=sc.rim&&sc.rim[0]==='#'?sc.rim:'#ffd08a';ctx.font=`${z}px Anton, Impact, sans-serif`;ctx.save();ctx.beginPath();ctx.rect(x-6,y-8,W,z*1.34);ctx.clip();otext(sc.title[0],x,y+(1-u)*z*.9,'#fff',Math.max(4,z*.13));ctx.restore();const w=Math.min(ctx.measureText(sc.title[0]).width,W-x*2);ctx.fillStyle='#120a0e';ctx.fillRect(x-2,y+z*1.30-2,w*u+4,Math.max(3,z*.09)+4);ctx.fillStyle=col;ctx.fillRect(x,y+z*1.30,w*u,Math.max(3,z*.09));ctx.globalAlpha=a*cl((t-.6)/.4);ctx.font=`600 ${Math.round(cl(z*.40,13,24))}px Barlow, sans-serif`;otext(sc.title[1]||'',x+1,y+z*1.30+z*.30,'#f0e8da',3);ctx.restore()};
const barH=()=>H<460?Math.round(H*.035):Math.round(H*.052);
/* over the real place, while the camera moves in (cine32 asks) */
F.open=(key,u,n)=>{const sc=SCENES[key];ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);const v=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.38,W/2,H/2,Math.max(W,H)*.78);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(8,4,14,.62)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);const b=barH()*out3(u/.4);ctx.fillStyle='#000';ctx.fillRect(0,0,W,b);ctx.fillRect(0,H-b,W,b+1);if(n>2)title(sc,u+.2,b);if(!TOUCH){ctx.textAlign='right';ctx.textBaseline='top';ctx.font='600 12px Barlow, sans-serif';otext('E: next · Esc: skip scene',W-18,b+10,'rgba(255,255,255,.6)',3)}if(n-u<.3){ctx.fillStyle=`rgba(0,0,0,${1-(n-u)/.3})`;ctx.fillRect(0,0,W,H)}ctx.restore()};
/* ---------- one frame of film ---------- */
const gloss=(S,R,port)=>{ctx.save();if(port){ctx.beginPath();ctx.rect(R.x,R.y,R.w,R.h);ctx.clip()}
 const kx=S.kk<0?R.x:R.x+R.w,kl=ctx.createRadialGradient(kx,R.y+R.h*.1,0,kx,R.y+R.h*.1,R.w*.75);kl.addColorStop(0,A.css(S.li.keyc||'#fff',.16));kl.addColorStop(1,A.css(S.li.keyc||'#fff',0));ctx.globalCompositeOperation='screen';ctx.fillStyle=kl;ctx.fillRect(R.x,R.y,R.w,R.h);ctx.globalCompositeOperation='source-over';
 const vg=ctx.createRadialGradient(R.x+R.w/2,R.y+R.h*.46,R.h*.42,R.x+R.w/2,R.y+R.h*.5,Math.max(R.w*.62,R.h*.9));vg.addColorStop(0,'rgba(14,6,20,0)');vg.addColorStop(1,'rgba(14,6,20,.50)');ctx.fillStyle=vg;ctx.fillRect(R.x,R.y,R.w,R.h);ctx.restore();};
const lacks=(S,i)=>{const o=S.L[i],no=n=>{const f=S.far&&S.far[n];return!!(f&&A.PEOPLE[n]&&f.poses.length&&f.r&&!f.r.bad&&!(f.r.head&&f.r.body))};return o.segs.some(s=>s.far?no(s.f):s.k==='split'&&no(o.call.who))};
const film=()=>{const key=TALK.cine,lines=TALK.lines,S=plan(key,lines),sc=S.sc;if(cur!==S){cur=S;S.t0=GT;/* the same name twice in a row is not written again */const nm=sc.title&&sc.title.join();S.mute=!!nm&&F.nm===nm&&GT>=F.nt&&GT-F.nt<45;S.i=-1;S.lt=GT;S.sh=0;S.live0=(h2(lines.length,key.length,5)*40)|0;for(const p of Object.values(S.P)){p.st={};p.u=null}for(const p of Object.values(S.far||{})){p.st={};p.u=null}if(S.dog)S.dog.st={};F.made++;wl=null;tidy(new Set([...S.need||[],...S.later||[]]))}
 let i=Math.min(TALK.i,lines.length-1);const held=!dead&&S.i>=0&&S.i!==i&&lacks(S,i)&&(S.wi===i||(S.wi=i,S.wt=performance.now()))&&performance.now()-S.wt<3500;F.hold=!!held;if(held)i=S.i;const L=lines[i],o=S.L[i],t=TALK.t,life=GT-S.t0,dt=cl(GT-S.lt,0,.1);S.lt=GT;const been=C.key===lines&&(sc.est||0)>0&&C.len!==undefined;
 if(S.i!==i){S.i=i;S.sg=-1;S.lips=lipsOf(L[1]);S.bl=0;S.t1=GT}
 const lt=GT-S.t1;/* seconds since this line began, whether or not the words were hurried */
 let si=0;for(let k=0;k<o.segs.length;k++)if(lt>=o.segs[k].at&&(k===0||t*CPS>=0))si=k;const sg=o.segs[si];if(S.sg!==si){S.sg=si;S.cut=GT;sg.first=i===0&&si===0}const ct=GT-S.cut;
 /* the mouth follows the words */
 const sp=S.sp||(S.sp={v:[0,0,0]}),u=lt<o.say?lt/o.say:-1;
 if(u>=0&&u<=1&&lt>.03){const x=u*S.lips.length,a=S.lips[Math.min(S.lips.length-1,x|0)],b=S.lips[Math.min(S.lips.length-1,(x|0)+1)],f=x%1,k=.80+.20*Math.sin(life*23);sp.v=[cl(lp(a[0],b[0],f)*k*(L[2]==='angry'?1.12:1)),lp(a[1],b[1],f),lp(a[2],b[2],f)];const c=(u*L[1].length)|0;sp.emph=/[!?]/.test(L[1].slice(c,c+9))||/\b[A-Z]{3,}\b/.test(L[1].slice(Math.max(0,c-3),c+5));if(L[0]!==DOG&&c>S.bl+3){S.bl=c;if(/[a-z]/i.test(L[1][c]||''))sfx('voice',.34)}}else{sp.v=[0,0,0];sp.emph=false}
 const asp=W/H,port=asp<1.05,R=port?{x:0,y:Math.round(H*.11),w:W,h:Math.round(Math.min(H*.60,W*1.22))}:{x:0,y:0,w:W,h:H},bar=port?0:barH(),rage=L[2]==='angry'&&/!/.test(L[1])&&u>=0?1:0;S.sh=S.sh*.86+rage*.10*(sp.v[0]);
 if(port){ctx.fillStyle='#000';ctx.fillRect(0,0,W,H)}
 const T=life+S.live0,z=R.h/720,hand=sg.k==='wide'||sg.k==='solo'?.4:1,O={t:T,dt,ct,main:sg.k==='wide'||sg.k==='two',sx:(Math.sin(life*.83)*3.2+Math.sin(life*1.9)*1.1)*hand*z+(Math.random()-.5)*S.sh*13*z,sy:(Math.cos(life*.71)*2.6+Math.sin(life*2.3)*.8)*hand*z+(Math.random()-.5)*S.sh*13*z+(sc.sway||0)*Math.sin(life*1.1)*4*z,roll:(sc.sway||0)*Math.sin(life*.8)*.012};
 const back=place(S.set,S.v,S.q.s);for(const n of S.ord)act(S,S.P[n],o,i,lt,sp);if(S.dog)dogAct(S,S.dog,o,i,L,lt);
 const rain=S.more.rain||sc.rain,wet=()=>{if(rain&&!/riverstorm|storm|deck/.test(S.set))cineFX({rain,set:''},life);if(C.air)C.air({fx:S.more.rain?null:sc.fx,sparks:sc.sparks,bolt:sc.bolt},life)},view=(p)=>({...S,sc:p.sc,li:p.li,P:{[p.n]:p},ord:[p.n],dog:null});ctx.save();if(port){ctx.beginPath();ctx.rect(R.x,R.y,R.w,R.h);ctx.clip()}
 if(sg.k==='split')split(S,o,i,lt,sp,O,R,back,wet);
 else if(sg.farDog&&S.fdog){const d=S.fdog,V={...view(d.f),dog:d};dogAct(V,d,o,i,L,lt);paint(ctx,R,farSet(S,d.f),V,camera(V,o,sg,ct,R.w/R.h),[d],{...O,front:false})}
 else if(sg.far&&S.far[sg.f].r&&S.far[sg.f].r.head&&S.far[sg.f].r.body){const p=S.far[sg.f],V=view(p);far(S,p,o,i,lt,sp);paint(ctx,R,farSet(S,p),V,camera(V,o,sg,ct,R.w/R.h),[p],{...O,front:false})}
 else{const c=camera(S,o,sg.far||sg.farDog?{k:'mcu',f:S.ord[0]}:sg,ct,R.w/R.h);let l=S.ord.filter(n=>!c.show||c.show.includes(n)).map(n=>S.P[n]);if(S.dog&&(!c.show||c.show.includes(DOG)))l=l.concat(S.dog);paint(ctx,R,back,S,c,l,O);wet()}
 ctx.restore();
 /* air, light and film */gloss(S,R,port);
 const up=life/.4;if(up<1){ctx.fillStyle=`rgba(0,0,0,${1-ease(up)})`;ctx.fillRect(0,0,W,H)}
 if(bar){ctx.fillStyle='#000';ctx.fillRect(0,0,W,bar);ctx.fillRect(0,H-bar,W,bar+1)}if((!been||C.len0<=2)&&!S.mute)title(sc,life,port?8:bar,port?R.y:0);F.nm=sc.title&&sc.title.join();F.nt=GT;
 if(!held)subs(S,L,t,R,bar,L[0]==='The Duke'&&key==='duke1'&&i===0?'???':L[0],o.via);
 if(!TOUCH&&life>1){ctx.textAlign='right';ctx.textBaseline='top';ctx.font='600 12px Barlow, sans-serif';otext('Esc: skip scene',W-18,bar+10,'rgba(255,255,255,.5)',3)}return true};
/* what the dog is doing */
const dogAct=(S,d,o,i,L,lt)=>{const w=o.who===DOG,bk=w?Math.max(0,Math.sin(cl((lt-.10)/.24)*Math.PI),/woof.+woof/i.test(L[1])||L[1].length>8?Math.sin(cl((lt-.48)/.24)*Math.PI):0):0,tg=o.who===DOG?S.P[o.to]:S.P[o.who];d.dog=1;d.u={mood:w?L[2]||'smile':L[2]==='angry'?'worried':L[2]==='sad'?'sad':'',talk:[bk*.95,0,0],bark:w&&lt<1,look:tg?[cl((tg.x-d.x)*d.dir/900,-.8,.8),-.2]:[0,0]};if(w&&bk>.6&&cur.bk!==i){cur.bk=i;try{sfx('voice',.5)}catch(e){}}};
/* the one at the other end of the line */
const far=(S,p,o,i,t,sp)=>{const u=p.u||(p.u={}),me=o.who===p.n,L=S.lines[i];u.mood=me?L[2]||'':moodOf(p.n,S.lines,i)||REACT[L[2]||'']||'';u.look=[.16,.03];u.yaw=.04;u.pose=o.call&&o.call.loud?o.pose:'phone';u.hold=o.call&&o.call.loud?undefined:o.hold;u.talk=me?sp.v:[0,0,0];u.emph=me&&sp.emph;u.dy=0;return p};
/* a phone call: two places at once */
const split=(S,o,i,t,sp,O,R,back,wet)=>{const me=S.P[o.me],p=S.far[o.call.who];far(S,p,o,i,t,sp);const fresh=o.fresh?out3(t/.42):1,left=me.dir>0,m=R.w*.5,sl=R.h*.085,off=(1-fresh)*R.w*.56*(left?1:-1),col=(typeof VIA!=='undefined'&&VIA[o.call.via]||{col:'#8fe8ff'}).col;
 const half=(isMe,x0)=>{const L0=isMe===left;ctx.save();ctx.beginPath();const c0=R.x+m+off;if(L0){ctx.moveTo(R.x-4,R.y-4);ctx.lineTo(c0+sl,R.y-4);ctx.lineTo(c0-sl,R.y+R.h+4);ctx.lineTo(R.x-4,R.y+R.h+4)}else{ctx.moveTo(R.x+R.w+4,R.y-4);ctx.lineTo(c0+sl,R.y-4);ctx.lineTo(c0-sl,R.y+R.h+4);ctx.lineTo(R.x+R.w+4,R.y+R.h+4)}ctx.closePath();ctx.clip();
  const q=isMe?me:p,talk=o.who===q.n,zz=(R.w/R.h<1.2?1.02:1.34)*(1+(talk?.05:.015)*ease(t/6)),half0=R.w/2/(R.h/720*.40*zz),cx=q.x+(L0?1:-1)*half0*.50+(L0?-20:20),V=isMe?S:{...S,sc:p.sc,li:p.li};
  paint(ctx,{...R,x:R.x+(isMe?0:off)},isMe?back:farSet(S,p),V,{x:cx,y:q.y+118,z:zz,r:0,bx:-cx*.62+(L0?300:-300)+(isMe?0:0),by:140,soft:1,dim:talk?.03:.14,show:null},[q],{...O,ct:9,front:false});if(isMe)wet();if(!talk){ctx.fillStyle='rgba(10,6,18,.20)';ctx.fillRect(R.x,R.y,R.w,R.h)}ctx.restore()};
 half(true);half(false);const c0=R.x+m+off;ctx.save();ctx.beginPath();ctx.rect(R.x,R.y,R.w,R.h);ctx.clip();ctx.lineCap='butt';ctx.strokeStyle='#0c070c';ctx.lineWidth=Math.max(9,R.h*.020);ctx.beginPath();ctx.moveTo(c0+sl*1.05,R.y-R.h*.025);ctx.lineTo(c0-sl*1.05,R.y+R.h*1.025);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=Math.max(3,R.h*.0065);ctx.stroke();ctx.restore()};
/* ---------- into the game ---------- */
const _dc=drawCine;F.old=_dc;
drawCine=function(){if(!F.on||!TALK.lines||giveUp===TALK.lines||!usable(TALK.cine)){if(F.was){F.was=false;CINE.key=null}return _dc.apply(this,arguments)}F.was=true;const lines=TALK.lines;
 try{if(cur===null||cur.lines!==lines||cur.key!==TALK.cine){if(F.busy(TALK.cine,lines)){ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);F.hold=true;return true}F.hold=false;if(giveUp===lines){CINE.key=null;return _dc.apply(this,arguments)}}ctx.save();try{return film()}finally{ctx.restore();ctx.globalAlpha=1}}catch(e){oops('film',e);giveUp=lines;CINE.key=null;return _dc.apply(this,arguments)}};
/* Escape works while the pictures are still being drawn too */
{const _s=skipTalk;skipTalk=function(){if(TALK.on&&TALK.cine&&F.hold&&TALK.i===0&&wl===TALK.lines&&performance.now()-w0>450)TALK.t=Math.max(TALK.t,.5);return _s.apply(this,arguments)}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{if(TALK.on&&TALK.cine){if(F.hold)TALK.t=0}else{F.hold=false;if(cur&&!TALK.on)cur=null}if((pw-=dt)<0){pw=1.1;if(state==='play')soon()}}catch(e){oops('up',e)}return r}}
/* the city is not drawn underneath a cutscene that covers it: that is half the work of a frame, or more */
const covers=()=>F.on&&state==='play'&&TALK.on&&!!TALK.cine&&!!cur&&cur.lines===TALK.lines&&cur.key===TALK.cine&&giveUp!==TALK.lines&&!CUT.on&&!mapOpen&&!(typeof PB!=='undefined'&&PB.on)&&!C.intro();
{const _r=render;render=function(){const rl=!!window.REEL32&&REEL32.covers(),f=rl||covers();crispSet(f);if(!f)return _r.apply(this,arguments);fpsTick();if(rl){ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';REEL32.draw();return}try{lazyRun(cam.x,cam.y,viewR()+900,3)}catch(e){oops('ahead',e)}ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';drawTalk()}}
Object.assign(F.parts,{paint,gloss,title,words,barH,CPS});
/* the first people are drawn while the title is up */
setTimeout(()=>{try{if(state!=='play'&&!TALK.on)soon()}catch(e){oops('early',e)}},1800);
addEventListener('pagehide',home);
F.bytes=()=>{let n=0;const seen=new Set(),go=o=>{if(!o||typeof o!=='object'||seen.has(o))return;seen.add(o);if(typeof o.width==='number'&&typeof o.height==='number'&&(o.getContext||o.close)){n+=o.width*o.height*4;return}if(o instanceof HTMLElement)return;for(const k in o)if(k!=='f'&&k!=='li'&&k!=='w')go(o[k])};for(const p of REC.values()){go(p.head);go(p.body);go(p.arms);go(p.dog);go(p.back)}const a=n;for(const r of SETC.values()){go(r.c);go(r.b);go(r.b2);go(r.f)}return{people:Math.round(a/1e6),places:Math.round((n-a)/1e6)}};
F.info=()=>({workers:ws.length,slow,dpr:DPR,cr,dead,people:REC.size,sets:SETC.size,made:F.made,ms:F.ms,err:F.err});
console.log('film32: '+Object.keys(A.SETS).length+' places, '+Object.keys(A.PEOPLE).length+' people');
})();
