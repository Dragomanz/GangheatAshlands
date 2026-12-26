/* ================= THE STREET BY TURBO'S GYM IS SHUT FOR THE FIGHT =================
   While 'Old Mates' runs, the street in front of the gym and the junctions at both ends of it are closed: a red and white barrier across
   every way in, nothing driving inside, and the rest of the traffic turns off before it gets there. Before this, cars kept knocking Turbo out.
   Nobody gets into a car either while it lasts (you could run him over): whoever arrives in one is put on foot, and the car waits outside the barrier.
   The second fight with Turbo, out on the road by the black truck, has the same rule: on foot, and the traffic keeps away. */
(function(){
'use strict';
if(typeof nearestEdgePt!=='function'||typeof gymDoor!=='function'||!window.EPIC33){console.warn('shut33: hooks missing');return}
const E=EPIC33,PI=Math.PI,TAU=PI*2,oops=E.oops,R0=92,HALF=50;
const T=window.SHUT33={on:null,rows:[],shut:new Set(),mid:null,fans:[],k:0,moved:0};
const GYM='Old Mates',ROAD="Riders' Reckoning";

/* ---------- which of the two fights is on? ---------- */
function which(){const m=state==='play'&&M.act;if(!m)return null;if(m.n===GYM)return'gym';if(m.n===ROAD){const s=M.steps&&M.steps[M.si];if(s&&s.k==='fn'&&s.cur&&s.at&&s.spawned&&s.cur.st!=='down')return'road'}return null}

/* ---------- something solid across a street, for people and cars alike, and gone again afterwards ---------- */
const cells=(o,f)=>{for(let j=Math.max(0,Math.floor((o.y-o.r)/CELL));j<=Math.floor((o.y+o.r)/CELL);j++)for(let i=Math.max(0,Math.floor((o.x-o.r)/CELL));i<=Math.floor((o.x+o.r)/CELL);i++)f(j*GWC+i)};
const put=o=>{cells(o,k=>{let l=GRID.get(k);if(!l)GRID.set(k,l=[]);l.push(o)});T.solid.push(o)};T.solid=[];
const lift=()=>{for(const o of T.solid)cells(o,k=>{const l=GRID.get(k),i=l?l.indexOf(o):-1;if(i>=0)l.splice(i,1)});T.solid=[]};

/* ---------- the plan: the street the gym door is on, both its junctions, a barrier across every other street that runs into them ---------- */
function plan(g){const q=nearestEdgePt(g.x,g.y,260);if(!q||q.e===undefined)return null;const e0=typeof q.e==='object'?q.e:EDGES[q.e],rows=[],shut=new Set([e0.id]);
 for(const n of[e0.a,e0.b]){const N=NODES[n];for(const id of N.e){if(id===e0.id)continue;const e=EDGES[id],o=NODES[other(e,n)],d=hyp(o.x-N.x,o.y-N.y);if(d<150)continue;shut.add(id);const ux=(o.x-N.x)/d,uy=(o.y-N.y)/d;
  rows.push({x:N.x+ux*R0,y:N.y+uy*R0,ux,uy,a:Math.atan2(uy,ux)-PI/2,len:d,k:rows.length})}}
 const A=NODES[e0.a],B=NODES[e0.b];return{rows,shut,A,B,ux:(B.x-A.x)/e0.len,uy:(B.y-A.y)/e0.len,mid:{x:(A.x+B.x)/2,y:(A.y+B.y)/2}}}
const edgeOf=c=>c.ai&&c.ai.f>=0&&c.ai.t>=0&&NODES[c.ai.f]&&NODES[c.ai.t]?edgeBetween(c.ai.f,c.ai.t):null;
const inside=(x,y,m)=>T.A&&distSeg(x,y,T.A.x,T.A.y,T.B.x,T.B.y)<R0+m;

/* ---------- out of the car, and the car round to the kerb outside ---------- */
function out(){const c=P.car;if(!c||TY[c.t].fly&&(c.alt||0)>.05||P.rail)return null;c.driver=null;c.thr=0;c.steer=0;c.hand=true;c.nos=false;c.vx=c.vy=c.spd=0;P.car=null;
 const s=c.w/2+13,q=free33(c.x+Math.sin(c.a)*s,c.y-Math.cos(c.a)*s,7,140);P.x=q.x;P.y=q.y;P.vx=P.vy=0;return c}
function park(c){/* the kerb of the closed street that goes on straight past the barrier, then the others */
 const w=T.rows.slice().sort((a,b)=>Math.abs(b.ux*T.ux+b.uy*T.uy)-Math.abs(a.ux*T.ux+a.uy*T.uy));
 for(let k=0;k<4;k++)for(const r of w){const f=50+c.l/2+k*(c.l+16);if(f+R0>r.len-90)continue;const x=r.x+r.ux*f+r.uy*(HALF-c.w/2-3),y=r.y+r.uy*f-r.ux*(HALF-c.w/2-3);
  if(!onGround(x,y)||hitWorld(x,y,c.w/2-1)||cars.some(o=>o!==c&&!o.rm&&hyp(o.x-x,o.y-y)<(o.l+c.l)/2+6))continue;c.x=x;c.y=y;c.a=Math.atan2(r.uy,r.ux);c.vx=c.vy=c.spd=0;c.path=null;T.moved=1;return true}
 return false}

/* ---------- shut it, open it ---------- */
const CHEER=['Go Turbo!','Come on, Dez!','Guard up!','Ooh, that had to hurt!','My money\'s on Turbo!','Good clean fight!','Hit him back!','Best night all year!'],
 WARN=['Watch your back, Dez!','Those are Silas\'s lot!','That\'s not a fair fight!','Get \'em, Dez!','Behind you!'];
const SH=['#1fb5a8','#ffc93c','#d7263d','#3d5a80','#f2efe6','#7b4fa3','#e8743b'],HR=['#2b1b12','#8a5a2b','#111111','#c9a15a','#5a2d16'],HS=['','long','buzz','bun','','long'];
function shutGym(){const p=plan(gymDoor());if(!p)return false;Object.assign(T,p,{on:'gym',k:1,moved:0,said:0,ft:3});const mine=P.car;if(mine)out();
 for(const c of cars){if(c.mis||c.train||(c.alt||0)>.05||TY[c.t].boat)continue;const e=edgeOf(c),own=c===mine||c.mine||c.keep||c.bought;
  if(own){if(inside(c.x,c.y,60)&&!park(c)&&c!==mine&&!c.bought)c.rm=true}else if(inside(c.x,c.y,150)||e&&T.shut.has(e.id)||c.rage>0||c.chase||c.hostile)c.rm=true}
 cars=cars.filter(c=>!c.rm);
 for(const r of T.rows)for(let u=-45;u<=45;u+=15)put({k:'sh33',x:r.x-r.uy*u,y:r.y+r.ux*u,r:7});
 /* the neighbours have come out to watch: two behind every barrier */
 for(const r of T.rows)for(const s of[-1,1]){const u=s*(15+(r.k*7)%11),v=25+(r.k*5+s*3)%9,x=r.x-r.uy*u+r.ux*v,y=r.y+r.ux*u+r.uy*v;if(hitWorld(x,y,7)||cars.some(c=>hyp(c.x-x,c.y-y)<40))continue;
  const n=T.fans.length;T.fans.push(mkPed(x,y,{npc:true,keep:true,st:'idle',a:Math.atan2(T.mid.y-y,T.mid.x-x),fan33:1,shirt:SH[n%SH.length],hair:HR[n*3%HR.length],hs:HS[n%HS.length]}))}
 return true}
function openUp(){lift();for(const p of T.fans)if(!p.rm){if(state!=='play'||!vis(p.x,p.y,40))p.rm=true;else{p.npc=false;p.keep=false;p.st='walk';p.fan33=0;pedRoute(p)}}T.fans=[];T.shut=new Set();T.on=null;T.A=null}
/* out on the road there are no barriers, only the riders standing round: the streets that come close are shut to traffic */
function shutRoad(at){T.shut=new Set();T.mid=at;T.A=null;T.rows=[];T.k=0;for(const id of nodesNear(at.x,at.y,900))for(const k of NODES[id].e){const e=EDGES[k],A=NODES[e.a],B=NODES[e.b];if(distSeg(at.x,at.y,A.x,A.y,B.x,B.y)<290)T.shut.add(k)}
 T.on='road';T.said=0;for(const c of cars)if(c.driver==='ai'&&c.ai&&!c.mis&&hyp(c.x-at.x,c.y-at.y)<330){if(!vis(c.x,c.y,60))c.rm=true;else{c.fleeT=5;c.ai.mode0=c.ai.mode==='flee'?'traffic':c.ai.mode;c.ai.mode='flee';c.ai.n=null}}cars=cars.filter(c=>!c.rm)}

/* ---------- every frame ---------- */
let sw=0;
{const _u=update;update=function(dt){const w=which();
 if(w!==T.on)try{if(T.on)openUp();if(w==='gym')shutGym();else if(w==='road')shutRoad(M.steps[M.si].at)}catch(e){oops('shut',e)}
 const r=_u.apply(this,arguments);if(!T.on){if(T.k>0)T.k=Math.max(0,T.k-dt*1.6);return r}
 if(state!=='play'||paused||TALK.on||CUT.on)return r;
 try{
  const c=P.car;if(c&&!(TY[c.t].fly&&(c.alt||0)>.05)){const k=Math.exp(-dt*5);c.vx*=k;c.vy*=k;c.spd*=k;if(hyp(c.vx,c.vy)<70){out();toast('Fists only. Out of the car','#ffc93c')}}
  if(!T.said){T.said=1;if(T.on==='gym')toast(T.moved?'The street is shut for the fight. Your wheels are parked outside the barrier':'The street is shut for the fight. No cars till it\'s settled','#ffe6a3')}
  if((sw-=dt)<0){sw=.3;const far=viewR()+120;let n=0;for(const c of cars){if(!c.ai||c.mis||c.driver!=='ai'&&c.driver!=='cop'||c.ai.mode==='route')continue;const e=edgeOf(c);if(!e||!T.shut.has(e.id))continue;
    if(hyp(c.x-cam.x,c.y-cam.y)>far){c.rm=true;n++;continue}
    const t=NODES[c.ai.t],f=NODES[c.ai.f];if(hyp(t.x-T.mid.x,t.y-T.mid.y)<hyp(f.x-T.mid.x,f.y-T.mid.y)){const q=c.ai.f;c.ai.f=c.ai.t;c.ai.t=q;c.ai.n=null}}
   if(n)cars=cars.filter(c=>!c.rm)}
  if(T.on==='gym'&&M.fists&&(T.ft-=dt)<0){T.ft=E.rnd(1.6,3);const l=T.fans.filter(p=>!p.rm&&vis(p.x,p.y,-20));if(l.length)say(l[Math.random()*l.length|0],E.pickOf(M.si>2?WARN:CHEER),'#fff')}
 }catch(e){oops('shut2',e)}
 return r}}
E.pickOf=l=>l[Math.random()*l.length|0];
/* traffic: nobody turns into a closed street, nobody appears in one */
{const _n=nextFrom;nextFrom=function(c,t,f){const r=_n.apply(this,arguments);if(!T.on||r<0||!c.ai||c.ai.mode==='route')return r;const e=edgeBetween(t,r);if(!e||!T.shut.has(e.id))return r;
 const o=[];for(const id of NODES[t].e)if(!T.shut.has(id)){const k=other(EDGES[id],t);if(k!==f)o.push(k)}return o.length?o[Math.random()*o.length|0]:f}}
{const _s=spawnTraffic;spawnTraffic=function(){const c=_s.apply(this,arguments);if(T.on&&c&&c.ai){const e=edgeOf(c);if(e&&T.shut.has(e.id)){const i=cars.indexOf(c);if(i>=0)cars.splice(i,1);return}}return c}}
/* and you stay on your feet */
{const _e=enterExit;enterExit=function(){if(T.on&&state==='play'&&P.alive&&!P.car&&!P.room&&!paused&&!TALK.on&&!CUT.on&&cars.some(q=>!q.wreck&&q.sink===undefined&&!(q.air>0)&&!((q.alt||0)>.05)&&hyp(q.x-P.x,q.y-P.y)<q.l/2+(TY[q.t].boat?34:24))){
 if(!(T.no>GT)){T.no=GT+1.2;sfx('door',.5);toast(T.on==='gym'?'Fists only. No cars till Turbo is done with you':'Fists only. No cars in this fight','#ffc93c')}return}return _e.apply(this,arguments)}}

/* the fight is outside: the shop door you are standing at when the talking stops stays shut too */
{const _s=enterShop;enterShop=function(){if(T.on&&state==='play'&&!P.room&&P.alive){if(GT>(P.shutT||0)){P.shutT=GT+3;toast('Not now. The fight is out here','#ff8a7a')}return}return _s.apply(this,arguments)}}

/* ---------- what it looks like: five plastic barriers, a sign on the middle ones, two amber lamps, two witches' hats ---------- */
const BW=112,BH=52,OX=56,OY=20;
function art(flip){return(g,w,h)=>{const rr=(x,y,a,b,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,a,b,r);g.fill()},ink='#1a171f';g.translate(OX,OY);
 for(const s of[-1,1]){const x=s*31,y=20;rr(x-6.4,y-6.4,12.8,12.8,2.4,ink);rr(x-5.4,y-5.4,10.8,10.8,1.8,'#3a3640');for(const[r,c]of[[4.9,'#c2410c'],[4.3,'#f26a1b'],[3.1,'#fff4e6'],[2.1,'#f26a1b'],[1,'#ffb27a']]){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}}
 for(let i=0;i<4;i++)rr(-28.8+i*19.2-1.6,-2,3.2,4,.6,ink);
 for(let i=0;i<5;i++){const x=(i-2)*19.2,red=i%2===0;rr(x-9.5,-6,19,12,3.6,ink);rr(x-8.6,-5.1,17.2,10.2,2.8,red?'#d4362a':'#ece8de');rr(x-7.6,-4.3,15.2,3.2,1.5,red?'#ee6d57':'#ffffff');rr(x-7.6,2,15.2,2.3,1.1,red?'#a02418':'#c5bfb2');g.fillStyle='rgba(26,23,31,.6)';for(const s of[-1,1]){g.beginPath();g.arc(x+s*5.4,.7,.95,0,TAU);g.fill()}}
 g.save();if(flip)g.rotate(PI);rr(-26.5,-7.4,53,14.8,2.4,ink);rr(-25.5,-6.4,51,12.8,1.8,'#d4362a');rr(-24.1,-5,48.2,10,1,'#fbf7ec');g.fillStyle='#1a171f';g.font='9px Anton, Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';const t='ROAD CLOSED',m=g.measureText(t).width,k=Math.min(1,45/m);g.scale(k,1);g.fillText(t,0,.6);g.restore()}}
const norm=a=>{a%=TAU;return a>PI?a-TAU:a<-PI?a+TAU:a};
function draw(){const l=hyp(sunX,sunY)||1,sx=sunX/l*4,sy=sunY/l*4,al=ctx.globalAlpha;
 for(const r of T.rows){if(!vis(r.x,r.y,90))continue;const on=zIn(r.x,r.y),turn=norm(r.a+(TURN33.a||0)),flip=Math.abs(turn)>PI/2+.02;ctx.globalAlpha=al*T.k;
  ctx.save();ctx.translate(r.x+sx,r.y+sy);ctx.rotate(r.a);ctx.fillStyle='rgba(22,16,32,.3)';rrect(ctx,-48,-6,96,12,4);ctx.fill();for(const s of[-1,1]){ctx.beginPath();ctx.arc(s*31,20,5.6,0,TAU);ctx.fill()}ctx.restore();
  ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.a);ctx.drawImage(E.pic('shut33'+(flip?'b':'a'),BW,BH,art(flip),4),-OX,-OY,BW,BH);
  for(const s of[-1,1]){const b=Math.sin(GT*5.5+(s>0?PI:0)+r.k*.9)>.1,x=s*38.4;ctx.fillStyle='#1a171f';ctx.beginPath();ctx.arc(x,0,3.5,0,TAU);ctx.fill();ctx.fillStyle=b?'#ffd35a':'#b8650f';ctx.beginPath();ctx.arc(x,0,2.7,0,TAU);ctx.fill();if(b){ctx.fillStyle='#fff6d6';ctx.beginPath();ctx.arc(x-.7,-.7,1.1,0,TAU);ctx.fill();E.glow(GW_WARM,x,0,26,26,T.k*(.3+dark*.8))}}
  ctx.restore();zOut(on)}
 ctx.globalAlpha=al}
{const _x=xGround;xGround=function(){const r0=_x.apply(this,arguments);if(T.k>0&&T.rows.length&&!P.room&&(state==='play'||state==='paused'))try{draw()}catch(e){oops('shut3',e)}return r0}}
if(typeof window.glow29==='function'){const _g=window.glow29;window.glow29=function(){const r0=_g.apply(this,arguments);if(T.k>0&&!P.room)try{for(const r of T.rows){if(!vis(r.x,r.y,90))continue;for(const s of[-1,1])if(Math.sin(GT*5.5+(s>0?PI:0)+r.k*.9)>.1){const u=s*38.4;E.glow(GW_WARM,r.x+Math.cos(r.a)*u,r.y+Math.sin(r.a)*u,70,70,.5*T.k)}}}catch(e){oops('shut4',e)}return r0}}
})();
