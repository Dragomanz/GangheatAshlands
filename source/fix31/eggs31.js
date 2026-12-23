/* ================= eggs31: nine more secrets =================
   The midnight ghost train, a station clock that strikes thirteen, a village of garden gnomes, the Big Galah, and rewards for
   fifty flattened street lights, ten smashed boom gates and a proper go of the train whistle. */
(function(){
'use strict';
if(typeof EGG_LIST==='undefined'||typeof eggsUpd!=='function'){console.warn('eggs31: hooks missing');return}
for(const e of[{id:'ghost31',n:'The 3:15 from Kestrel',hint:'Stand by the railway in the dead of night and wait',cash:1500},
 {id:'chime31',n:'The thirteenth chime',hint:'Count the chimes of a station clock at midnight'},
 {id:'gnomes31',n:'Gnomesville',hint:'Something small lives in the bush west of Brightwater'},
 {id:'galah31',n:'The Big Galah',hint:'Halfway along the Coast Highway stands a very large pink bird'},
 {id:'lights31',n:'Lights out',hint:'The council is sick of replacing street lights'},
 {id:'booms31',n:'Boom gate boomer',hint:'Boom gates are only a suggestion. Ten times'},
 {id:'whistle31',n:'All aboard!',hint:'Bring a train in to a platform and really let them hear the whistle',cash:1000},
 {id:'kea',n:'Cheeky cocky',hint:'Leave your car alone up in the hills and see who turns up'},
 {id:'moa',n:'The cassowary',hint:'Something with a helmet walks the deep forest at night',cash:1000}])if(!EGG_LIST.some(q=>q.id===e.id))EGG_LIST.push(e);
const E=window.EGG31={err:{},ghost:null,gt:8,wh:[]};const oops=(k,e)=>{if(!E.err[k]){E.err[k]=1;console.warn('eggs31 '+k,e)}};
const tod=()=>(((GT-DAYOFF)/360+.32)%1+1)%1,note=(...a)=>{if(window.TRAIN31&&TRAIN31.note)TRAIN31.note(...a)};
/* ---------- where the two sights stand ---------- */
const clear=(x,y,r)=>{for(let k=0;k<=12;k++){const a=k/12*TAU,q=k===12?0:r;const X=x+Math.cos(a)*q,Y=y+Math.sin(a)*q,t=tAt(X,Y);if(!(t&1)||t&(2|8|32|64|128|256|512|1024|8192|16384)||(typeof trailAt==='function'&&trailAt(X,Y)))return false}
 if(window.RAIL31&&RAIL31.on(x,y,Math.min(88,r+40)))return false;if(window.STAT31&&STAT31.site(x,y,r+20))return false;if(typeof D11_HS!=='undefined'&&D11_HS.some(h=>hyp(h.x-x,h.y-y)<r+180))return false;if(ZONES.some(z=>x>z.x-r&&x<z.x+z.w+r&&y>z.y-r&&y<z.y+z.h+r))return false;return freeAt(x,y,r)};
function spots(){if(E.sp)return E.sp;const S=E.sp={};try{const C=CITIES.find(c=>c.n==='Brightwater');
  for(let k=0;k<6000&&C;k++){const a=k*2.399,d=900+Math.sqrt(k)*70,x=C.cx+Math.cos(a)*d+400,y=C.cy+Math.sin(a)*d+C.h*.5;if((typeof bioF==='function'?bioF(x,y)>.3:tAt(x,y)&16)&&!nearCity(x,y,350)&&!(tAt(x,y)&4096)&&x<C.cx-1500&&hAt(x,y)<.03&&clear(x,y,95)){S.gn={x,y};break}}
  const O=CITIES.find(c=>c.n==='Crossway');let best=null;for(const H of HWYS)if(/^SH1/.test(H.n)&&H.nodes)for(let i=2;i<H.nodes.length-2;i++){const n=NODES[H.nodes[i]],m=NODES[H.nodes[i+1]];if(!O||n.x>O.x0-2500||n.x<O.x0-14000||Math.abs(n.y-O.cy)>5000)continue;const l=hyp(m.x-n.x,m.y-n.y)||1;for(const s of[1,-1]){const x=n.x-(m.y-n.y)/l*s*190,y=n.y+(m.x-n.x)/l*s*190,q=Math.abs(n.x-(O.x0-7500));if((!best||q<best.q)&&clear(x,y,92))best={x,y,q}}}S.ga=best}catch(e){oops('spots',e)}
 return S}
if(window.CANOPY){const _b=CANOPY.block;CANOPY.block=function(x,y,r){const S=E.sp;return!!(S&&(S.gn&&hyp(x-S.gn.x,y-S.gn.y)<78+(r||0)||S.ga&&hyp(x-S.ga.x,y-S.ga.y)<92+(r||0)))||(_b?_b(x,y,r):false)}}
E.spots=spots;try{spots();if(window.CANOPY&&CANOPY.reset)CANOPY.reset();for(const t of trees.filter(t=>CANOPY.block(t.x,t.y,t.cr||10))){for(const G of[GRID,RGRID])for(const l of G.values()){const i=l.indexOf(t);if(i>=0)l.splice(i,1)}const i=trees.indexOf(t);if(i>=0)trees.splice(i,1)}}catch(e){oops('clear',e)}
/* the gnomes: one ring, a road of pebbles, and one who is always facing you */
const HAT=['#d8232f','#2f6fd0','#3f9a4a','#e0a21b','#8a3fb0','#e0662b'],GN=[];for(let i=0;i<34;i++){const a=i*2.399,r=16+Math.sqrt(i)*9.6;GN.push([Math.cos(a)*r,Math.sin(a)*r*.9,HAT[i*7%6],i%9===4?1:i%9===7?2:0,(i*37%10)/10])}
const near=(s,r)=>s&&hyp(s.x-P.x,s.y-P.y)<r;
/* ---------- update ---------- */
let pt=null;function upd(dt){if(state!=='play'||!P.alive||P.room)return;const S=spots(),t=tod();
 if(near(S.gn,95)&&!EGG.found.has('gnomes31')){setTimeout(()=>{if(state==='play')toast('The sign says: "Population: you tell us. They keep moving."','#ffd9a0')},3600);eggFound('gnomes31')}
 if(near(S.ga,230)&&!EGG.found.has('galah31')){setTimeout(()=>{if(state==='play')toast('Built in 1979 by a bloke who was told to get a hobby','#ffc0d0')},3600);eggFound('galah31')}
 const h=window.LAMPS29?LAMPS29.hits:0;if(h>(E.lh||0)){P.st.lamps=(P.st.lamps|0)+h-(E.lh||0);if(P.st.lamps>=50)eggFound('lights31');else if(P.st.lamps===25)toast('25 street lights down. The council has noticed','#ffd166')}E.lh=h;
 if((P.st.booms|0)>=10)eggFound('booms31');
 /* midnight at a station */
 if(pt!==null&&pt>.9&&t<.1&&window.STAT31){const s=STAT31.list.find(s=>hyp(s.x-P.x,s.y-P.y)<700);if(s)E.ch={n:0,t:.4,s}}pt=t;
 if(E.ch){E.ch.t-=dt;if(E.ch.t<=0){E.ch.n++;E.ch.t=1.15;const v=Math.max(.15,1-hyp(E.ch.s.x-P.x,E.ch.s.y-P.y)/1100);note(E.ch.n===13?196:262,2,.09*v,'sine');note(E.ch.n===13?294:393,1.4,.04*v,'triangle');if(E.ch.n===12)E.ch.t=2.4;if(E.ch.n===13){toast('...thirteen?','#c9b8ff');eggFound('chime31');E.ch=null}}}
 /* the ghost train: only in the small hours, only on a line above ground, only when you are close */
 const G=E.ghost;if(!G){if(t<.17&&window.RAIL31&&(!P.car||Math.abs(P.car.spd)<60)&&!(window.TRAIN31&&TRAIN31.T)&&!M.act&&RAIL31.on(P.x,P.y,88)){E.gt-=dt;if(E.gt<=0){let b=null,bd=200;for(const R of RAILS){const d=railNear(R,P.x,P.y),q=railAt(R,d),e=hyp(q.x-P.x,q.y-P.y);if(e<bd&&!railUnder(R,d)){bd=e;b={R,d}}}if(b){const dir=Math.random()<.5?1:-1;E.ghost={R:b.R,d:clamp(b.d-dir*1500,0,b.R.len),dir,t:0,a:0};note(233,2.6,.05,'triangle',0,220);note(277,2.4,.04,'triangle',.1,262);toast('The rails are humming, but the signals are all clear...','#bfe6ff')}E.gt=40}}else E.gt=Math.max(4,Math.min(E.gt,8))}
 else{G.t+=dt;G.d+=G.dir*330*dt;G.a=Math.min(1,G.a+dt);const q=railAt(G.R,G.d),d=hyp(q.x-P.x,q.y-P.y);if(d<240){eggFound('ghost31');if(!G.w){G.w=1;note(196,2.8,.07,'triangle',0,180);note(247,2.6,.05,'triangle',.1,226)}}
  if(Math.random()<dt*14&&!railUnder(G.R,G.d))part(q.x+R(-6,6),q.y+R(-6,6),R(-10,10),R(-30,-8),R(1,2),R(5,11),'rgba(190,225,255,.5)','smoke');if(G.t>11||G.d<=0||G.d>=G.R.len)E.ghost=null}}
if(window.TRAIN31)TRAIN31.onHorn=T=>{const mid=T.d-T.dir*(T.n*80+12)/2;if(Math.abs(T.sp)>12||!STATIONS.some(S=>S.R===T.R&&Math.abs(S.d-mid)<340))return;E.wh=E.wh.filter(q=>GT-q<14);E.wh.push(GT);if(E.wh.length>=3){E.wh=[];for(const p of peds)if(!p.gang&&!p.cop&&hyp(p.x-P.x,p.y-P.y)<420&&typeof say==='function'&&Math.random()<.6)say(p,'happy','#ffe08a');toast('The whole platform cheers','#ffc93c');eggFound('whistle31')}};
/* ---------- drawing ---------- */
const at=(x,y,z)=>[cam.x+(x-cam.x)*(1+z),cam.y+(y-cam.y)*(1+z)];
function ground(){const S=E.sp;if(!S)return;const g=S.gn;if(g&&vis(g.x,g.y,130)){ctx.save();ctx.translate(g.x,g.y);ctx.fillStyle='rgba(120,92,58,.35)';ctx.beginPath();ctx.ellipse(0,0,82,72,0,0,TAU);ctx.fill();ctx.fillStyle='#cfc4a8';for(let i=0;i<46;i++){const a=i*.42,r=70-i*1.2;ctx.beginPath();ctx.ellipse(Math.cos(a)*r,Math.sin(a)*r*.88,2.4+(i%3)*.6,1.9,a,0,TAU);ctx.fill()}
  /* two mushroom houses */for(const[x,y,c]of[[-46,-26,'#c8342c'],[50,12,'#d8782a']]){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x+4,y+5,15,12,0,0,TAU);ctx.fill();ctx.fillStyle='#efe4cc';circ(x,y+4,8);ctx.fillStyle=c;circ(x,y,14);ctx.fillStyle='rgba(255,255,255,.14)';circ(x-4,y-4,7);ctx.fillStyle='#fff6e6';for(const[u,v,r]of[[-6,-4,2.6],[4,-7,2],[7,3,2.6],[-2,6,2.2],[0,-1,1.6]])circ(x+u,y+v,r)}
  ctx.restore()}
 const a=S.ga;if(a&&vis(a.x,a.y,220)){ctx.fillStyle='#b5a98f';ctx.beginPath();ctx.ellipse(a.x,a.y,82,72,0,0,TAU);ctx.fill();ctx.strokeStyle='#8d8069';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='rgba(10,12,30,.25)';ctx.beginPath();ctx.ellipse(a.x+(typeof sunX==='number'?sunX*.25:20),a.y+(typeof sunY==='number'?sunY*.25:24),58,42,.5,0,TAU);ctx.fill()}
 if(E.ghost)try{ghost(E.ghost)}catch(e){oops('ghost',e)}}
function gnomes(){const g=E.sp&&E.sp.gn;if(!g||!vis(g.x,g.y,130))return;const L=GN.map(q=>({x:g.x+q[0]*1.05,y:g.y+q[1]*1.05,q})).sort((a,b)=>a.y-b.y);for(const{x,y,q}of L){const b=at(x,y,.012),t=at(x,y,.03),tt=at(x,y,.05),lo=Math.atan2(P.y-y,P.x-x),fx=Math.cos(lo),fy=Math.sin(lo);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x+2,y+2.5,5,4,0,0,TAU);ctx.fill();ctx.fillStyle=q[2]==='#2f6fd0'?'#b8362e':'#2f5f9a';circ(b[0],b[1],4.4);ctx.fillStyle='#e8b48c';circ(t[0]+fx*1.4,t[1]+fy*1.4,3);ctx.fillStyle='#f5f2ea';ctx.beginPath();ctx.ellipse(t[0]+fx*3,t[1]+fy*3,3,2.4,lo,0,TAU);ctx.fill();
   ctx.fillStyle=I(q[2],-.15);circ(t[0]-fx*.6,t[1]-fy*.6,3.7);ctx.fillStyle=q[2];ctx.beginPath();const n=Math.atan2(tt[1]-t[1]-6,tt[0]-t[0]);ctx.moveTo(t[0]-fx*.6+Math.cos(n+PI/2)*3.6,t[1]-fy*.6+Math.sin(n+PI/2)*3.6);ctx.lineTo(tt[0]-fx,tt[1]-6);ctx.lineTo(t[0]-fx*.6-Math.cos(n+PI/2)*3.6,t[1]-fy*.6-Math.sin(n+PI/2)*3.6);ctx.fill();
   if(q[3]===1){ctx.strokeStyle='#7a5230';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(t[0]+5,t[1]+2);ctx.lineTo(t[0]+12,t[1]-7);ctx.stroke();ctx.strokeStyle='#dfe6ea';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(t[0]+12,t[1]-7);ctx.lineTo(t[0]+13,t[1]+4);ctx.stroke()}else if(q[3]===2){ctx.fillStyle='#8a8f96';ctx.fillRect(t[0]+4,t[1]-1,6,4);ctx.fillStyle='#6b4a2a';circ(t[0]+7,t[1]-1,2.4)}}
 const s=at(g.x,g.y+76,.03);ctx.fillStyle='#6b4a2c';ctx.fillRect(s[0]-1.5,s[1],3,12);ctx.fillStyle='#8a6238';rrect(ctx,s[0]-34,s[1]-8,68,15,3);ctx.fill();ctx.strokeStyle='#4c331d';ctx.lineWidth=1.2;ctx.stroke();label('GNOMESVILLE',s[0],s[1],9,'#ffe9b8')}
const I=(c,a)=>typeof shade==='function'?shade(c,a):c;
/* a six metre galah on a concrete stump, seen from above and a little in front */
const GS=1.75;function galah(){const s=E.sp&&E.sp.ga;if(!s||!vis(s.x,s.y,220))return;ctx.save();try{ctx.translate(s.x,s.y);ctx.scale(GS,GS);galah2(s)}finally{ctx.restore()}}
function galah2(s){const p=(x,y,z)=>[x+(s.x-cam.x)*z*1.2/GS,y+(s.y-cam.y)*z*1.2/GS],el=(q,a,b,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(q[0],q[1],a,b,r||0,0,TAU);ctx.fill()};
 el(p(0,0,.02),22,18,0,'#8f8674');el(p(0,0,.035),19,15,0,'#b9b09c');
 const b=p(0,0,.07),h=p(0,8,.125),t=p(0,-20,.05),d=[h[0]-b[0],h[1]-b[1]];el(t,9,17,0,'#7d8590');el([t[0],t[1]-5],6,12,0,'#5f6771');el(b,23,26,0,'#8d959f');for(const q of[-1,1]){ctx.fillStyle='#a2aab3';ctx.beginPath();ctx.ellipse(b[0]+q*15,b[1]-3,9,23,q*.16,0,TAU);ctx.fill();ctx.strokeStyle='rgba(60,66,76,.5)';ctx.lineWidth=1;for(let k=0;k<4;k++){ctx.beginPath();ctx.arc(b[0]+q*15,b[1]-14+k*8,7,.2,PI-.2);ctx.stroke()}}
 el([b[0]+d[0]*.35,b[1]+d[1]*.35+5],17,18,0,'#d9577e');el([b[0]+d[0]*.35-4,b[1]+d[1]*.35+2],10,11,0,'#e77596');el([h[0],h[1]],13,12.5,0,'#e0688a');el([h[0],h[1]-4],12.4,9,0,'#f6c6d2');for(let k=-3;k<=3;k++){ctx.strokeStyle='#fbe1e7';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(h[0]+k*2.4,h[1]-6);ctx.lineTo(h[0]+k*3.6,h[1]-16-(3-Math.abs(k))*1.4);ctx.stroke()}
 el([h[0],h[1]+9.5],4.6,5.6,0,'#d8d2c2');el([h[0],h[1]+12],2.6,3.6,0,'#a9a290');for(const q of[-1,1]){el([h[0]+q*7,h[1]+3],3.4,3.4,0,'#c79aa8');el([h[0]+q*7,h[1]+3.4],2,2,0,'#1c1418');el([h[0]+q*7-.6,h[1]+2.6],.7,.7,0,'#fff')}
 const g=p(0,44,.02);ctx.fillStyle='#24463a';rrect(ctx,g[0]-40,g[1]-8,80,16,3);ctx.fill();ctx.strokeStyle='#e9d9a6';ctx.lineWidth=1.2;ctx.stroke();label('THE BIG GALAH',g[0],g[1]+.5,10,'#ffe9b8')}
function ghost(G){const f=.7+.1*Math.sin(GT*7);for(let i=5;i>=0;i--){const d=G.d-G.dir*i*(i?78:90)-(i?G.dir*10:0);if(d<0||d>G.R.len||railUnder(G.R,d))continue;const q=railAt(G.R,d);if(!vis(q.x,q.y,90))continue;ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.a+(G.dir<0?PI:0));ctx.globalAlpha=f*G.a*(1-i*.09);
  if(!i){ctx.fillStyle='#bfe3ff';rrect(ctx,-44,-11,30,22,3);ctx.fill();rrect(ctx,-14,-8,52,16,7);ctx.fill();ctx.fillStyle='#e9f6ff';circ(26,0,5);circ(8,0,4);circ(-4,0,3.4);ctx.fillStyle='#7fb0d8';ctx.beginPath();ctx.moveTo(38,-10);ctx.lineTo(48,0);ctx.lineTo(38,10);ctx.fill()}
  else{ctx.fillStyle='#8fc0ea';rrect(ctx,-37,-11,74,22,3);ctx.fill();ctx.strokeStyle='#e4f3ff';ctx.lineWidth=1.4;ctx.stroke();ctx.fillStyle='#b9dcf7';ctx.fillRect(-35,-4,70,8);ctx.fillStyle='#e4f3ff';for(let k=0;k<6;k++)ctx.fillRect(-32+k*11.4,-9,7,3),ctx.fillRect(-32+k*11.4,6,7,3)}ctx.restore();
  if(!i){const x=q.x,y=q.y,g=ctx.createRadialGradient(x,y,6,x,y,150);g.addColorStop(0,'rgba(170,220,255,'+.34*G.a+')');g.addColorStop(1,'rgba(120,180,255,0)');ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(x-150,y-150,300,300);ctx.restore()}}}
{const _u=eggsUpd;eggsUpd=function(dt){_u.apply(this,arguments);try{upd(dt)}catch(e){oops('upd',e)}}}
{const _g=eggsDrawGround;eggsDrawGround=function(){_g.apply(this,arguments);try{ground()}catch(e){oops('ground',e)}}}
{const _a=eggsDrawAir;eggsDrawAir=function(){_a.apply(this,arguments);const S=E.sp;if(!S)return;for(const[k,f]of[['gn',gnomes],['ga',galah]]){const s=S[k];if(!s)continue;const on=typeof zIn==='function'?zIn(s.x,s.y):false;try{f()}catch(e){oops(k,e)}finally{if(typeof zOut==='function')zOut(on)}}}}
/* something solid to stand on */
if(E.sp&&E.sp.ga){const s=E.sp.ga;try{const b=addB(s.x-28,s.y-24,56,48,.012,'#b9b09c','','');void b}catch(e){oops('plinth',e)}}
console.log('eggs31: ready, gnomes '+(E.sp&&E.sp.gn?Math.round(E.sp.gn.x)+','+Math.round(E.sp.gn.y):'none')+', galah '+(E.sp&&E.sp.ga?Math.round(E.sp.ga.x)+','+Math.round(E.sp.ga.y):'none'));
})();
