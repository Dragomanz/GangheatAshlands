/* ================= PLAYTEST BOT =================
   A robot player for testing. It uses the same controls a person does (the touch joystick, the keys and
   the mouse), walks to each mission giver, plays every step, and writes a report: which missions it beat,
   how hard each one was for it, and anything that looked broken along the way.
   Start it from the dev menu, or from code with pbStart({missions:[0,1,2],tries:3,turbo:4}). */
(function(){
const G=typeof window!=='undefined'?window:globalThis;
const SKILL={
 casual:{n:'Casual',aim:.15,react:.55,range:230,lead:.4,care:.8},
 average:{n:'Average',aim:.075,react:.32,range:280,lead:.75,care:.9},
 expert:{n:'Expert',aim:.03,react:.15,range:330,lead:1,care:1}};
const PB={on:false,turbo:1,skillK:'average',S:SKILL.average,tries:3,assist:true,list:[],qi:0,cur:null,A:null,results:[],bugs:[],t:0,report:null,node:false,noDraw:false,snap:null,lastFail:null,ends:0,onDone:null};
G.PB=PB;G.PB_SKILL=SKILL;
const TRY_MAX=600,STEP_STUCK=150;

/* ---------- small helpers ---------- */
const D=(a,b)=>hyp(a.x-b.x,a.y-b.y);
const alive=p=>p&&!p.rm&&p.st!=='down';
const MN=mi=>(mi+1)+'. '+MIS[mi].n;
const now=()=>(typeof performance!=='undefined'?performance.now():Date.now());
function bug(kind,msg,extra){const C=PB.cur,key=kind+'|'+(C?C.mi:'')+'|'+msg;let b=PB.bugs.find(q=>q.key===key);if(b){b.n++;return b}
 b={key,kind,msg,mission:C?MN(C.mi):'-',step:M.act&&M.steps?M.si+1:null,n:1,...(extra||{})};PB.bugs.push(b);return b}
function note(msg){const A=PB.A;if(A&&!A.notes.includes(msg))A.notes.push(msg)}

/* ---------- inputs: the bot only ever presses these ---------- */
const KEYS=['KeyW','KeyA','KeyS','KeyD','ShiftLeft','KeyC','KeyX','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
function clearInput(){joy.on=false;joy.x=0;joy.y=0;joy.m=0;for(const k of KEYS)keys[k]=false;mDown=false;touchFire=false}
function stick(dx,dy,m){const l=hyp(dx,dy)||1;joy.on=true;joy.x=dx/l;joy.y=dy/l;joy.m=m==null?1:m}
function aimAt(t,err){const A=PB.A,S=PB.S;if(GT>A.aimT){A.aimT=GT+R(.35,.7);A.aimOff=R(-1,1)*(err==null?S.aim:err)}
 const vx=t.vx||0,vy=t.vy||0,d=D(P,t),lt=d/950*S.lead;let tx=t.x+vx*lt-(P.car?P.car.vx*lt:0),ty=t.y+vy*lt-(P.car?P.car.vy*lt:0);
 const a=Math.atan2(ty-P.y,tx-P.x)+A.aimOff,r=hyp(tx-P.x,ty-P.y);tx=P.x+Math.cos(a)*r;ty=P.y+Math.sin(a)*r;
 mx=W/2+(tx-cam.x)*cam.z;my=H/2+(ty-cam.y)*cam.z;mouseT=GT}
function bestGun(){if(P.own[2]&&P.ammo[2]>0)return 2;if(P.own[1]&&P.ammo[1]>0)return 1;return 0}

/* ---------- who is an enemy ---------- */
function hostiles(rad,at){const o=at||P,out=[];for(const p of peds){if(!alive(p)||p.npc||p.hidden||p.cop||p.courier||p.fam)continue;
  if(!(p.mis||p.st==='gchase'))continue;if(hyp(p.x-o.x,p.y-o.y)<rad)out.push(p)}return out}
function nearest(list,o){let b=null,bd=1e9;for(const q of list){const d=hyp(q.x-(o||P).x,q.y-(o||P).y);if(d<bd){bd=d;b=q}}return b}

/* ---------- vehicles ---------- */
function isLand(c){const T=TY[c.t];return!T.boat&&!T.fly&&!T.train}
function findVeh(ok,rad){const A=PB.A;let b=null,bs=1e9;for(const c of cars){if(c.dead||c.wreck||c.sink!==undefined||c.rm||c.air>0||(c.alt||0)>.05)continue;if(!ok(c))continue;
  if(c===M.tail||c.racer||c.hostile||(c.mis&&c!==M.ref&&!(M.a3cars||[]).includes(c))||c.toll!==undefined||c.courier||c.npcHold)continue;if(A.ban.has(c))continue;
  const d=D(c,P);if(d>rad)continue;const s=d+(c.driver?220:0)+(c.t==='police'||c.t==='swat'?700:0)+(Math.abs(c.spd||0)>40?300:0);if(s<bs){bs=s;b=c}}return b}
function wantFoot(c){if(!P.car)return true;const sp=Math.abs(P.car.spd||0);if(sp>60){keys.KeyS=P.car.spd>0;keys.KeyX=true;return false}
 enterExit();if(P.car){keys.KeyX=true;PB.A.exitFail=(PB.A.exitFail||0)+1}return!P.car}
function getIn(c){const A=PB.A;if(A.vehT==null||A.vehC!==c){A.vehT=GT;A.vehC=c}
 if(GT-A.vehT>30){A.ban.add(c);A.vehC=null;A.vehT=null;note('gave up on a car it could not reach');return}
 if(P.car&&P.car!==c){if(TY[P.car.t].boat&&!TY[c.t].boat){const sh=nearestWater(c.x,c.y,900),d=D(sh,P);if(d>40&&!PB.A.shore){navCar(sh,30,{stop:true});if(d<70&&Math.abs(P.car.spd||0)<40)PB.A.shore=1;return}PB.A.shore=0}
  wantFoot();if(P.car&&TY[P.car.t].boat)PB.A.vehT-=PB.A.dt*.8;return}
 const reach=c.l/2+(TY[c.t].boat?30:20),d=D(c,P);
 if(d<reach&&Math.abs(c.spd||0)<70){enterExit();if(P.car===c){A.vehT=null;A.vehC=null;A.nav={}}return}
 navFoot(c,reach*.6,{sprint:d>80,swim:TY[c.t].boat&&d<160})}

/* ---------- driving ---------- */
function brake(c){const sp=c.spd||0;if(sp>8)keys.KeyS=true;else if(sp<-8)keys.KeyW=true;keys.KeyX=true}
function navCar(goal,r,o){const A=PB.A,N=A.nav,c=P.car,boat=TY[c.t].boat,d=hyp(goal.x-c.x,goal.y-c.y);
 if(d<r){if(o.stop!==false)brake(c);return d}
 if(N.mode!==(boat?'boat':'car')||!N.path||hyp(N.gx-goal.x,N.gy-goal.y)>180||GT>N.replan){
  N.mode=boat?'boat':'car';N.gx=goal.x;N.gy=goal.y;N.replan=GT+7;N.path=[];
  if(boat){let g=goal;if(boatBlocked(g.x,g.y))g=nearestWater(g.x,g.y,600);const wp=d>200&&typeof waterPath==='function'?waterPath(c.x,c.y,g.x,g.y):null;if(wp)N.path=wp.map(q=>({x:q[0],y:q[1]}));N.path.push({x:g.x,y:g.y})}
  else{let dg=0;if(d>320){const gn=nearestNode(goal.x,goal.y,3000);dg=gn!=null&&gn>=0&&NODES[gn]?hyp(NODES[gn].x-goal.x,NODES[gn].y-goal.y):0}if(d>320&&d>dg+260){const ids=roadRoute([{x:c.x,y:c.y},goal]);N.path=ids.map(i=>({x:NODES[i].x,y:NODES[i].y}))}N.path.push({x:goal.x,y:goal.y})}
  let bi=0,bd=1e9;for(let i=0;i<Math.min(N.path.length,10);i++){const q=N.path[i],dd=hyp(q.x-c.x,q.y-c.y);if(dd<bd){bd=dd;bi=i}}N.pi=bi;if(N.pi<N.path.length-1&&bd<120)N.pi++}
 const sp=Math.abs(c.spd||0);while(N.pi<N.path.length-1&&hyp(N.path[N.pi].x-c.x,N.path[N.pi].y-c.y)<Math.max(55,sp*.3))N.pi++;
 let w=N.path[N.pi];if(hyp(w.x-c.x,w.y-c.y)>600&&N.pi<N.path.length-1)N.replan=Math.min(N.replan,GT+1.5);
 /* look ahead along the path for steering, and slow down only for the next real corner */
 let L=50+sp*.32,px=c.x,py=c.y,k=N.pi,look=w;while(k<N.path.length){const q=N.path[k],sd=hyp(q.x-px,q.y-py);if(sd>=L){look={x:px+(q.x-px)/sd*L,y:py+(q.y-py)/sd*L};break}L-=sd;px=q.x;py=q.y;look=q;k++}
 let vc=1e9;{let acc=hyp(N.path[N.pi].x-c.x,N.path[N.pi].y-c.y);for(let j=N.pi;j<N.path.length-1&&acc<700;j++){const a=N.path[j-1]||{x:c.x,y:c.y},b=N.path[j],e=N.path[j+1];
   const th=Math.abs(ad(Math.atan2(b.y-a.y,b.x-a.x),Math.atan2(e.y-b.y,e.x-b.x)));if(th>.35){const v0=Math.max(95,340*(1-th/2.4));vc=Math.min(vc,Math.sqrt(v0*v0+2*420*Math.max(0,acc-25)))}acc+=hyp(e.x-b.x,e.y-b.y)}}
 if(N.det){if(GT>N.det.until||hyp(N.det.x-c.x,N.det.y-c.y)<60)N.det=null;else{steerCar(c,N.det,o,400,r);return d}}
 const last=N.pi===N.path.length-1;steerCar(c,look,{...o,vcap:Math.min(o.vcap??1e9,vc)},last?d:d+400,r);return d}
function steerCar(c,w,o,remain,r){const A=PB.A,N=A.nav,sp=c.spd||0,asp=Math.abs(sp),ta=Math.atan2(w.y-c.y,w.x-c.x),df=ad(c.a,ta),T=TY[c.t];
 /* backing out of a wall */
 if(N.us>0){N.us-=A.dt;keys.KeyS=true;keys[N.usd>0?'KeyD':'KeyA']=true;return}
 const top=(T.max||330)*PB.S.care*(o.careful?.78:1);let v=top;
 if(Math.abs(df)>.5)v=Math.min(v,Math.max(100,top*(1-Math.abs(df)*.55)));
 v=Math.min(v,70+Math.max(0,remain-r)*1.15);if(o.cap)v=Math.min(v,o.cap/.4);if(o.vcap!=null)v=Math.min(v,o.vcap);
 if(sp>v+45||(sp>60&&Math.abs(df)>1.9)){keys.KeyS=true;if(Math.abs(df)>.08)keys[df>0?'KeyD':'KeyA']=true;if(Math.abs(df)>1.1&&sp>160)keys.KeyX=true}
 else if(sp>v+8){if(Math.abs(df)>.06)keys[df>0?'KeyD':'KeyA']=true}
 /* target behind: turn round driving forward. The stick reverses toward anything behind the car and keeps reversing all the way there */
 else if(Math.abs(df)>1.6){keys.KeyW=true;keys[df>0?'KeyD':'KeyA']=true}
 else stick(Math.cos(ta),Math.sin(ta),clamp((v-sp)/90+.3,.25,1));
 /* stuck: hardly moving while trying to go */
 if(asp<18&&v>40){N.slow=(N.slow||0)+A.dt;if(N.slow>1.3){N.slow=0;N.us=1;N.usd=(N.usd||1)*-1;N.stucks=(N.stucks||0)+1;if(N.stucks>=2&&!TY[c.t].boat){/* stuck again: pick a clear spot off to one side and drive round */const ga=Math.atan2(w.y-c.y,w.x-c.x);let best=null;for(const sd of [N.usd,-N.usd])for(const dist of [170,260]){const a2=ga+sd*1.35,q={x:c.x+Math.cos(a2)*dist,y:c.y+Math.sin(a2)*dist};let ok=!hitWorld(q.x,q.y,16)&&!(typeof inWaterAt==='function'&&inWaterAt(q.x,q.y));if(ok)for(let t=.25;t<1;t+=.25)if(hitWorld(c.x+(q.x-c.x)*t,c.y+(q.y-c.y)*t,12)){ok=false;break}if(ok&&!best)best=q}if(best)N.det={x:best.x,y:best.y,until:GT+4.5}}}}else N.slow=0}

/* ---------- on foot ---------- */
function blockedAt(x,y,o){if(hitWorld(x,y,7))return true;if(!o.swim&&!P.swim&&inWaterAt(x,y))return true;return false}
function coneCost(x,y,watch,dt){let c=0;for(const w of watch){const pad=w.pad??30,m=w.m??.18,d=hyp(x-w.x,y-w.y);if(d>w.r+pad)continue;const a=w.fa?w.fa(dt):w.a;if(d>(w.near??32)&&Math.abs(ad(a,Math.atan2(y-w.y,x-w.x)))>w.half+m)continue;if(!los(w.x,w.y,x,y))continue;c+=100+(w.r+pad-d)}return c}
function navFoot(goal,r,o){const A=PB.A,N=A.nav,d=hyp(goal.x-P.x,goal.y-P.y);o=o||{};
 if(d<r){if(o.watch&&coneCost(P.x,P.y,o.watch,.3)>0)hide(o.watch);return d}
 if(N.mode!=='foot'||hyp((N.gx||0)-goal.x,(N.gy||0)-goal.y)>200){N.mode='foot';N.gx=goal.x;N.gy=goal.y;N.fpath=null;N.fst=0;N.lp={x:P.x,y:P.y,t:GT}}
 let w=goal;
 if(N.fpath){while(N.fpi<N.fpath.length-1&&hyp(N.fpath[N.fpi].x-P.x,N.fpath[N.fpi].y-P.y)<40)N.fpi++;w=N.fpath[N.fpi];if(N.fpi>=N.fpath.length-1||hyp(goal.x-P.x,goal.y-P.y)<160)N.fpath=null}
 let ta=Math.atan2(w.y-P.y,w.x-P.x);
 if(N.side>0){N.side-=A.dt;ta+=N.sd*1.45}
 /* pick a way round walls, water and anybody watching */
 let best=null,bc=1e9;for(const off of[0,.35,-.35,.7,-.7,1.05,-1.05,1.45,-1.45,1.9,-1.9,2.5,-2.5,PI]){const a=ta+off,x1=P.x+Math.cos(a)*16,y1=P.y+Math.sin(a)*16;
  if(blockedAt(x1,y1,o))continue;let cost=Math.abs(off)*12;if(blockedAt(P.x+Math.cos(a)*34,P.y+Math.sin(a)*34,o))cost+=25;
  if(o.watch)cost+=coneCost(P.x+Math.cos(a)*40,P.y+Math.sin(a)*40,o.watch,.4)+coneCost(x1,y1,o.watch,.2);if(cost<bc){bc=cost;best=a}}
 if(best===null){N.side=.5;N.sd=(N.sd||1)*-1;return d}
 if(o.watch&&bc>=100&&coneCost(P.x,P.y,o.watch,.3)===0)return d;
 const walk=o.walk||(o.watch&&d<120);stick(Math.cos(best),Math.sin(best),walk?.45:1);
 if(o.sprint!==false&&!walk&&d>(o.sprintD||110)&&!o.watch)keys.ShiftLeft=true;
 /* not getting anywhere: sidestep, then follow the roads */
 if(GT-N.lp.t>.9){const mv=hyp(P.x-N.lp.x,P.y-N.lp.y);N.lp={x:P.x,y:P.y,t:GT};if(mv<9&&!P.stun){N.fst++;N.side=.6;N.sd=(N.sd||1)*-1;
   if(N.fst>=3&&!N.fpath&&d>200){const ids=roadRoute([P,goal]);if(ids.length>1){N.fpath=ids.map(i=>({x:NODES[i].x,y:NODES[i].y}));N.fpath.push({x:goal.x,y:goal.y});N.fpi=0}}}else if(mv>30)N.fst=Math.max(0,N.fst-1)}
 return d}
/* step out of sight: find the closest spot nobody is looking at */
function hide(watch){let best=null,bd=1e9;for(let r=20;r<=140;r+=30)for(let k=0;k<12;k++){const a=k/12*TAU,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(blockedAt(x,y,{}))continue;if(coneCost(x,y,watch,.6)>0)continue;if(r<bd){bd=r;best={x,y}}}
 if(best)navFoot(best,6,{watch,walk:true})}

/* ---------- one move toward a goal, in whatever the player is in ---------- */
function go(goal,r,o){o=o||{};if(!goal)return 1e9;if(P.car)return navCar(goal,r,o);return navFoot(goal,r,o)}

/* ---------- fighting ---------- */
function fight(f,I){const A=PB.A,S=PB.S,d=D(f,P);if(A.foe!==f){A.foe=f;A.react=S.react}
 if(P.car){if(I.fight==='guns'||I.fight==='car'){if(d<260&&los(P.x,P.y,f.x,f.y)){aimAt(f);if(A.react<=0)mDown=true}}return false}
 if(I.fight==='fists'){P.w=0;if(d>16)navFoot(f,13,{sprint:d>50,sprintD:50});aimAt(f,.02);if(d<23&&A.react<=0)mDown=true;return true}
 P.w=bestGun();if(!P.w){P.w=0;if(d>16)navFoot(f,13,{sprint:true});aimAt(f,.02);if(d<23)mDown=true;return true}
 const L=los(P.x,P.y,f.x,f.y);
 if(!L||d>S.range*.85)navFoot(f,S.range*.5,{sprint:d>S.range});
 else if(d<70){const a=Math.atan2(P.y-f.y,P.x-f.x);if(!blockedAt(P.x+Math.cos(a)*20,P.y+Math.sin(a)*20,{}))stick(Math.cos(a),Math.sin(a),.8)}
 else if(I.strafe!==false){const s=Math.floor(GT/1.6)%2?1:-1,a=Math.atan2(f.y-P.y,f.x-P.x)+s*PI/2;if(!blockedAt(P.x+Math.cos(a)*20,P.y+Math.sin(a)*20,{}))stick(Math.cos(a),Math.sin(a),.5)}
 aimAt(f);if(L&&d<S.range&&A.react<=0)mDown=true;return true}

/* ---------- the plan for the step on screen ---------- */
function basePlan(s){const I={to:null,r:24,veh:'any',fight:'guns',foes:null,engage:240,cfoes:null,stop:false};
 let tg=null;try{tg=objTarget()}catch(e){bug('error','objTarget() crashed: '+e.message)}
 let tx='';try{tx=String(objText()||'')}catch(e){bug('error','objText() crashed: '+e.message)}
 PB.A.txt=tx;const low=tx.toLowerCase();
 if(tg){if(!isFinite(tg.x)||!isFinite(tg.y)){bug('data','The objective marker has no position (NaN)');tg=null}else{I.to={x:tg.x,y:tg.y};if(tg.r)I.r=tg.r*.7}}
 if(/fists only|fists\b|no guns|don't shoot|knock (him|the courier) down/.test(low))I.fight='fists';
 if(/torchlight|without being seen|camera cones|lights off/.test(low))I.sneak=true;
 switch(s.k){
  case'go':I.r=Math.max(10,(s.r||40)*.55);I.veh=s.ref?'ref':s.boat?'boat':s.car?'car':'any';I.stop=!!s.slow;I.engage=110;if(s.slow)I.r=Math.min(I.r,s.r*.4);break;
  case'car':I.veh=s.ref?'ref':s.boat?'boat':'car';break;
  case'ko':I.foes=(M.gangs||[]).filter(alive);I.engage=600;break;
  case'wreck':I.veh='car';I.cfoes=(M.refs||[]).filter(c=>!c.dead);I.ram=true;break;
  case'lose':{I.veh='car';I.fight='none';const A=PB.A;if(!I.to||D(I.to,P)>1800){const cp=cars.filter(c=>c.chase&&!c.dead&&D(c,P)<1200);if(!A.flee||D(A.flee,P)<250||GT>A.fleeT){A.flee=fleePt(cp.length?cp:[P]);A.fleeT=GT+25}if(A.flee){I.to=A.flee;I.r=120}}break}
  case'survive':I.to=s.at;I.r=80;I.stop=true;I.engage=420;break;
  case'tail':I.veh='car';I.fight='none';if(M.tail)I.follow={o:M.tail,near:260,far:560};break;
  case'escort':I.veh='car';if(M.ref)I.follow={o:M.ref,near:150,far:480};I.cfoes=cars.filter(c=>c.hostile&&!c.dead);I.fight='car';break;
  case'fn':I.r=Math.min(I.r,22);I.stop=true;I.engage=260;break}
 if(I.fight==='fists'&&s.k==='fn')I.veh='foot';
 if(P.car&&P.car===M.ref&&I.veh==='any')I.veh='ref';
 return I}

/* missions that need a human's reading of the rules */
function fleePt(from){let b=null,bs=-1;for(let k=0;k<160;k++){const n=NODES[(Math.random()*NODES.length)|0];if(!n)continue;const dp=hyp(n.x-P.x,n.y-P.y);if(dp<1500||dp>3800)continue;
  const df=Math.min(...from.map(c=>hyp(n.x-c.x,n.y-c.y)));const s=df-dp*.25;if(s>bs){bs=s;b={x:n.x,y:n.y}}}return b}
function standOff(at,r){const a=Math.atan2(P.y-at.y,P.x-at.x);for(const off of[0,.4,-.4,.8,-.8,1.3,-1.3]){const x=at.x+Math.cos(a+off)*r,y=at.y+Math.sin(a+off)*r;if(!blockedAt(x,y,{})&&!solidB(x,y))return{x,y}}return{x:at.x+Math.cos(a)*r,y:at.y+Math.sin(a)*r}}
function camWatch(){return(M.a3cams||[]).map(c=>({x:c.x,y:c.y,r:c.r,half:c.half,pad:8,m:.07,near:24,fa:t=>c.a0+Math.sin((GT+t+c.ph)*TAU/8)*.95}))}
function guardWatch(list,r,half,pad){return(list||[]).filter(g=>!g.rm&&g.st!=='down').map(g=>({x:g.x+(g.vx||0)*.5,y:g.y+(g.vy||0)*.5,a:g.a,r,half,pad:pad??30}))}
const STRAT={
 'Beers Tomorrow'(s,I){if(s.k!=='fn')return;I.veh='foot';I.fight='none';I.watch=guardWatch(M.cops,175,.5);if(s.dig){I.to=null;I.hide=true}else if(s.upd&&!s.enter)I.r=30},
 "Fred's Landing"(s,I){if(s.k!=='fn'||!s.cars)return;const live=s.cars.filter(c=>!c.dead&&!c.wreck);I.veh='ref';I.fight='car';I.cfoes=live;
  const A=PB.A;if(!A.flee||D(A.flee,P)<250||GT>A.fleeT){A.flee=fleePt(live.length?live:[P]);A.fleeT=GT+25}I.to=A.flee;I.r=120},
 'Night Shift'(s,I){I.careful=true},
 "Pratt's Patch"(s,I){if(s.k==='fn'&&s.need){I.veh='foot';I.fight='none';I.r=40;I.stop=true}if(s.k==='fn'&&s.list){I.foes=s.list.filter(alive);I.engage=600}},
 'Road Train'(s,I){if(s.k==='escort')I.careful=true},
 'Toll Road'(s,I){if(s.k!=='fn'||!s.list)return;I.veh='car';const run=s.list.find(c=>c.ran&&!c.stopped&&!c.dead);
  if(run){I.follow={o:run,near:110,far:260};I.cfoes=[run];I.fight='car';I.shootCar=run}else{I.r=45;I.stop=true;I.approach=26;I.fight='none'}},
 'Roadhouse Brawl'(s,I){if(s.k!=='fn'||!s.torch)return;I.fight='fists';I.veh='foot';const bar=M.bar||I.to;
  const t=s.torch.filter(p=>alive(p)&&p.st==='idle');const r=(M.xp||[]).filter(p=>alive(p)&&p.rival&&p.mis&&hyp(p.x-bar.x,p.y-bar.y)<300);
  const tn=t.length?nearest(t,bar):null,cl=peds.filter(p=>alive(p)&&!p.npc&&(p.rival||p.gang)&&!p.torch0&&D(p,P)<45&&!t.includes(p));I.foes=tn&&(D(tn,bar)<170||!cl.length)?[tn]:cl.length?[nearest(cl,P)]:r;I.engage=900;I.to=bar;I.r=40},
 'Down the Hole'(s,I){if(s.k!=='fn'||!s.list)return;I.fight='fists';I.veh='foot';I.foes=s.list.filter(alive);I.engage=9e3},
 'Dust Storm'(s,I){if(s.k==='fn'&&s.home){I.veh='ref';I.cap=58;I.r=120;I.stop=true;I.fight='none'}},
 'Get Out of Town'(s,I){if(s.k!=='lose')return;const A=PB.A,town=cMid(PSO),cp=cars.filter(c=>c.chase&&!c.dead&&D(c,P)<1200);if(!A.flee||D(A.flee,P)<300||GT>A.fleeT){A.flee=fleePt([...cp,town,town,town]);A.fleeT=GT+30}if(A.flee){I.to=A.flee;I.r=150}},
 'Sentinel Run'(s,I){if(s.k==='fn'&&s.men){I.fight='none';I.veh=D(s.at,P)<700?'foot':'any';I.to=standOff(s.at,300);I.r=40;I.stop=true;I.still=true}},
 'Static'(s,I){if(s.k!=='fn'||!s.list)return;I.veh='foot';I.to={x:s.at.x,y:s.at.y+30};I.r=40;I.foes=s.list.filter(alive).filter(p=>hyp(p.x-s.at.x,p.y-s.at.y)<520&&(hyp(p.x-s.at.x,p.y-s.at.y)<120||los(P.x,P.y,p.x,p.y)));I.engage=9e3;I.strafe=false;I.pick=l=>nearest(l,s.at)},
 'House Rules'(s,I){if(s.k!=='fn'||!s.hit)return;I.veh='foot';I.fight='fists';
  if(M.a3mark||(s.hit.go&&hyp(s.hit.x-s.dolly.x,s.hit.y-s.dolly.y)<90)){I.foes=[s.hit];I.engage=9e3}else{I.foes=[];I.to={x:s.dolly.x,y:s.dolly.y+60};I.r=24}},
 'Upriver'(s,I){if(s.k!=='fn'||!s.boats)return;I.veh='ref';I.fight='car';const live=s.boats.filter(c=>!c.dead&&!c.gone);I.cfoes=live;const b=nearest(live);if(b)I.follow={o:b,near:120,far:240};else{I.to=s.start;I.r=150}},
 'Bridge Job'(s,I){if(s.k!=='fn'||!s.leg)return;
  if(s.leg==='foot'||s.leg==='run'){I.veh='foot';I.fight='fists';I.foes=[s.cur];I.engage=9e3}
  else if(s.leg==='ski'){I.wantCar=s.myski;I.fight='none';if(s.veh)I.follow={o:s.veh,near:70,far:200}}
  else if(s.leg==='car'){I.wantCar=s.mycar;I.fight='car';if(s.veh){I.follow={o:s.veh,near:50,far:180};I.cfoes=[s.veh];I.shootCar=s.veh}}},
 'Wiretap'(s,I){if(s.k!=='fn'||!M.a3bugs)return;I.veh='foot';I.fight='none';I.custom=wiretap},
 'Family Business'(s,I){if(s.k!=='fn'||!s.fam)return;I.veh='foot';I.foes=[...(s.grab||[]),...(s.guns||[])].filter(alive).filter(p=>D(p,P)<420);I.engage=420},
 'Cash Cage'(s,I){if(s.k==='fn'&&s.cage){I.veh='foot';I.foes=(s.guards||[]).filter(alive).filter(p=>D(p,P)<220);I.r=s.open?14:26}
  if(s.k==='fn'&&s.exit){I.veh='ref';I.fight='car';I.cfoes=(s.chase||[]).filter(c=>!c.dead);I.r=200;I.stop=false}},
 'Laneway Rules'(s,I){if(s.k!=='fn'||!s.min)return;I.veh='foot';I.fight='none';I.r=16;I.stop=true;I.still=true;const m=s.min,T=s.trail||[];let to=null;
  const lim=s.meet&&!los(P.x,P.y,m.x,m.y)?175:245;for(let i=T.length-1;i>=0;i--)if(hyp(T[i].x-m.x,T[i].y-m.y)>=lim&&(lim>200||los(T[i].x,T[i].y,m.x,m.y))){to=T[i];break}
  if(!to){I.to=hyp(P.x-m.x,P.y-m.y)<245?{x:P.x,y:P.y}:{x:m.x,y:m.y};I.r=260;return}I.to={x:to.x,y:to.y}},
 'Tram Lines'(s,I){if(s.k!=='fn'||!s.b)return;I.veh='foot';I.fight='none';I.to={x:s.b.x+(s.b.vx||0)*.25,y:s.b.y+(s.b.vy||0)*.25};I.r=4;I.stop=false},
 'Club Night'(s,I){if(s.k!=='fn'||!s.list)return;I.veh='foot';I.fight='fists';I.foes=s.list.filter(alive);I.engage=9e3},
 'Seabreak'(s,I){if(s.k!=='fn'||!s.list)return;I.veh='foot';I.to={x:s.at.x,y:s.at.y+30};I.r=40;I.foes=s.list.filter(alive).filter(p=>hyp(p.x-s.at.x,p.y-s.at.y)<620);I.engage=9e3;I.strafe=false;I.pick=l=>nearest(l,s.at)},
 'Snowy Gap'(s,I){if(s.k==='car'&&!P.gear){I.veh='foot';I.to=campPt();I.r=20;I.stop=false;I.fight='none';return}
  if(s.k==='go'&&M.a4snow){I.fight='none';if(inSnowy(P.x,P.y))I.vcap=165}},
 'A Very Good Year'(s,I){if(s.k==='escort')I.careful=true},
 'Harvest'(s,I){if(s.k!=='fn'||!s.kids)return;I.veh='foot';I.fight='guns';I.foes=(s.men||[]).filter(alive).filter(p=>D(p,P)<230);I.engage=230;I.r=12;I.stop=false;
  I.watch=(s.fires||[]).map(f=>({x:f.x,y:f.y,a:0,r:f.r+6,half:PI,pad:8,near:0,m:0}));const k=s.kids.find(q=>!q.fol);I.to=k?{x:k.x,y:k.y}:{x:s.car.x,y:s.car.y};if(!k)I.r=30},
 'The Cellar'(s,I){if(s.k!=='fn'||!s.ledger)return;I.veh='foot';I.fight='none';I.custom=cellarBot},
 'Last Ferry'(s,I){if(s.k!=='fn'||!s.spots)return;I.veh='foot';I.fight='none';I.custom=ferryBot},
 'The Keeper'(s,I){if(s.k!=='fn'||!s.L)return;I.veh='foot';I.custom=keeperBot},
 'Pump House'(s,I){if(s.k==='go'){I.veh='foot';return}if(s.k!=='fn')return;I.veh='foot';I.fight='none';if(s.R)I.custom=climbBot;else if(s.sw)I.custom=pumpBot},
 'Blackwater'(s,I){if(s.k==='go'){I.veh='foot';return}if(s.k!=='fn')return;I.veh='foot';if(s.goal){I.fight='none';I.custom=blackBot}else if(s.monty){I.foes=(s.list||[]).filter(alive).filter(p=>D(p,P)<320);I.engage=320;I.strafe=false;const m=s.monty;
   if(D(m,P)>90){I.to={x:m.x,y:m.y};I.r=30;I.foes=I.foes.filter(p=>D(p,P)<200)}else{I.to=s.exit;I.r=8}I.stop=false}},
 'Turn Back'(s,I){if(s.k==='go'){I.veh='ref';I.fight='none'}if(s.k==='fn'&&s.f){I.veh='foot';I.fight='none';I.to=s.f;I.r=0;I.stop=true;I.still=true}},
 'Hold the Light'(s,I){if(s.k!=='fn'||!s.lamp)return;I.veh='foot';const L=s.lamp;const near=(s.list||[]).filter(alive).filter(p=>hyp(p.x-L.x,p.y-L.y)<520);
  I.foes=near;I.engage=9e3;I.strafe=false;I.pick=l=>nearest(l,L);const low=!(P.ammo[1]>6||P.ammo[2]>10);
  if(low&&(M.a5ct||0)<=0){I.foes=[];I.to=s.crate;I.r=10;I.stop=false}else if(!near.length){I.to={x:L.x,y:L.y+50};I.r=30}},
 'Buried Reports'(s,I){if(s.k==='fn'&&s.L){I.veh='ref';I.fight='none';I.stop=false;I.r=60}
  if(s.k==='fn'&&s.vale){I.veh='foot';const F=s.F;I.foes=(s.list||[]).filter(alive).filter(p=>hyp(p.x-F.x,p.y-F.y)<560);I.engage=9e3;I.strafe=false;I.pick=l=>nearest(l,s.vale);if(!I.foes.length){I.to={x:F.x,y:F.y+40};I.r=30}}},
 'The Books'(s,I){if(s.k==='fn'&&s.cps){I.veh='car';I.fight='none';I.stop=false;I.r=60;if((s.i||0)>=5){I.r=40;I.stop=true}else if(P.car&&stars()===0)I.custom=booksBot}},
 'Iron Crown'(s,I){if(s.k==='fn'&&s.safe){I.veh='foot';I.fight='none';I.custom=safeBot}
  if(s.k==='fn'&&s.list){I.veh='any';I.r=60;I.stop=false;I.engage=160}},
 'Ore Train'(s,I){if(s.k==='fn'&&s.jump){I.veh='foot';I.fight='none';I.custom=jumpBot;return}if(s.k==='fn'&&s.T&&!s.list){I.veh='foot';I.fight='none';I.custom=boardBot}if(s.k==='fn'&&s.list){I.veh='foot';I.custom=rideBot}},
 'The Pit'(s,I){if(s.k==='fn'&&s.segs){I.veh='ref';I.custom=pitBot}},
 'Croc Country'(s,I){if(s.k==='fn'&&s.L){I.veh='ref';I.fight='none';I.custom=raceBot}},
 'Monsoon'(s,I){if(s.k==='fn'&&s.fred){I.veh='foot';const f=s.fred;I.foes=(s.list||[]).filter(alive).filter(p=>D(p,f)<460||D(p,P)<300);I.engage=9e3;I.strafe=false;I.pick=l=>nearest(l,f);if(!I.foes.length){I.to=s.pl;I.r=20;I.stop=true}}
  if(s.k==='fn'&&s.foes){I.custom=planeBot}},
 'Show the Books'(s,I){if(s.k==='fn'&&s.crew){I.veh='foot';I.custom=tableBot}},
 'Tremors'(s,I){if(s.k==='fn'&&s.L){PB.A.timer0=200;I.veh='ref';I.fight='none';I.r=40;I.stop=true}},
 'The Convoy'(s,I){if(s.k==='car'&&M.a7fast&&!M.a7fast.dead){I.wantCar=M.a7fast;return}if(s.k!=='fn'||!s.trucks)return;PB.A.timer0=200;
  const open=s.trucks.filter(c=>!c.cv.clear),g=open.flatMap(c=>a7live(c.cv.guards)),ng=nearest(g),nt=nearest(open.filter(c=>!c.cv.stop)),e=s.L[s.L.length-1];I.veh='car';I.fight='guns';I.foes=g;I.engage=260;
  if(ng&&(!nt||D(ng,P)<500)){I.to={x:ng.x,y:ng.y};I.r=110;I.stop=true}else if(nt&&D(nt,P)<450){I.follow={o:nt,near:70,far:220};I.shootCar=nt;I.cfoes=[nt]}else{I.to={x:e.x,y:e.y};I.r=60;I.stop=false}},
 'Harbour Lights'(s,I){if(s.k!=='fn'||!s.pb)return;const live=s.pb.filter(c=>!c.dead&&!c.sunk&&c.hp>0&&!c.gone),t=nearest(live);I.veh='ref';I.fight='car';I.cfoes=live;
  if(t){I.follow={o:t,near:90,far:220};I.shootCar=t}else{I.to={x:s.dolly.x,y:s.dolly.y};I.r=150}},
 'The Big Boss'(s,I){if(s.k!=='fn'||!s.silas||!s.ready)return;I.veh='foot';I.fight='guns';I.engage=9e3;I.foes=a7live(s.list);if(s.run)I.custom=silasBot}};
/* The Big Boss: once Silas makes for the stairs, forget the bodyguards and run at him, shooting */
function silasBot(s,I){const A=PB.A,f=s.silas,d=D(f,P);if(A.foe!==f){A.foe=f;A.react=PB.S.react}P.w=bestGun()||0;navFoot(f,50,{sprint:true});aimAt(f);if(A.react<=0&&d<PB.S.range&&los(P.x,P.y,f.x,f.y))mDown=true}
/* the Iron Crown safe: reach it out of the torches, then stop the needle in the green */
function safeBot(s,I){const watch=guardWatch(M.a5guards,115,.42,40),t=s.safe,d=D(t,P);
 if(d>18){if(coneCost(t.x,t.y,watch,d/110+.5)>0&&d<150&&coneCost(P.x,P.y,watch,.3)===0)return;navFoot(t,6,{watch,walk:d<40});return}
 if(!M.a6dial)return;const w=.32-s.dial*.05,sp=(1.4+s.dial*.55)*(DIFF.eAcc||1),lead=s.ndl+s.dir*sp*.05;if(Math.abs(ad(lead,s.win))<w*.55&&GT>(PB.A.dialT||0)){keys.Space=true;PB.A.dialT=GT+.4}}
/* the ore train: wait on the gantry for the back wagons */
function jumpBot(s,I){const r=M.a6ride;if(!r)return;const q=a6trainPt(r.d,90);navFoot(q,3,{})}
function boardBot(s,I){const g=gantryPt();if(D(g,P)>6)navFoot(g,3,{sprint:D(g,P)>60})}
/* on the train: shoot whoever is in reach, keep walking to the engine */
function rideBot(s,I){const A=PB.A,T=s.T,goal=a6trainPt(T.d+10,0);const foes=(s.list||[]).filter(alive).filter(p=>D(p,P)<320&&los(P.x,P.y,p.x,p.y));const f=nearest(foes);
 P.w=bestGun();if(f&&P.w){if(A.foe!==f){A.foe=f;A.react=PB.S.react}aimAt(f);if(A.react<=0)mDown=true;if(D(f,P)<200)return}
 stick(goal.x-P.x,goal.y-P.y,1);keys.ShiftLeft=true}
/* the pit: ram Kessler from the outside of the rim, never across the cracks */
function pitBot(s,I){const C=s.C,k=s.kc,c=P.car;if(!c||c!==M.ref){getIn(M.ref);return}
 const pk=(x,y,r)=>{const a=Math.atan2(y-C.y,x-C.x),rr=Math.max(r,hyp(x-C.x,y-C.y));return{x:C.x+Math.cos(a)*rr,y:C.y+Math.sin(a)*rr}};
 if(k.stopped){navCar({x:k.x,y:k.y},180,{stop:true});return}
 const t=pk(k.x+(k.vx||0)*.35,k.y+(k.vy||0)*.35,C.rr+20),here=hyp(c.x-C.x,c.y-C.y);let to=t;
 const a=Math.atan2(c.y-C.y,c.x-C.x);for(const g of s.segs){if(!g.st)continue;const da=Math.abs(ad(a+.35,g.a0+TAU/24));if(da<TAU/18){to=pk(t.x,t.y,C.rr);break}}
 if(here<C.rr-35)to=pk(c.x,c.y,C.rr+40);steerCar(c,to,{},1e9,0)}
/* the airboat race: full throttle buoy to buoy, cut the corner, swerve round crocs */
function raceBot(s,I){const c=P.car;if(!c||c!==M.ref){getIn(M.ref);return}
 const b=s.L[Math.min(s.bi,s.L.length-1)],b2=s.L[Math.min(s.bi+1,s.L.length-1)],near=D(b,c)<170&&b2!==b;let to=near?{x:b.x*.4+b2.x*.6,y:b.y*.4+b2.y*.6}:{x:b.x,y:b.y};
 const a=Math.atan2(to.y-c.y,to.x-c.x),fx=Math.cos(a),fy=Math.sin(a);for(const k of s.crocs||[]){if(k.hit)continue;const dx=k.x-c.x,dy=k.y-c.y,ah=dx*fx+dy*fy,sd=-dx*fy+dy*fx;if(ah>0&&ah<240&&Math.abs(sd)<55){const g=sd>0?-1:1;to={x:c.x+fx*ah-fy*g*80,y:c.y+fy*ah+fx*g*80};break}}
 steerCar(c,to,{},1e9,0)}
/* the checkpoints: road to the start of the dirt track, then straight round it */
function booksBot(s,I){const c=P.car,cp=s.cps[s.i];if(!cp)return;const b0=cp.by[0];
 if(s.bi===0&&D(b0,c)>260){navCar(b0,120,{});return}
 const b=cp.by[Math.min(s.bi,cp.by.length-1)];steerCar(c,b,{careful:true},D(b,c)+300,0)}
/* the seaplane door: pick the nearest of Silas's planes and keep firing */
function planeBot(s,I){const A=PB.A,f=nearest((s.foes||[]).filter(q=>!q.dead));if(!f)return;if(A.foe!==f){A.foe=f;A.react=PB.S.react}P.w=bestGun()||2;aimAt(f);if(A.react<=0&&D(f,P)<520)mDown=true}
/* the bosses' table: watch who keeps looking at the table, check them, deal with any of Silas's men */
function tableBot(s,I){const A=PB.A;if(A.tbS!==s){A.tbS=s;A.stare=new Map();A.tbT=0}A.tbT+=A.dt;
 const out=s.moles.filter(m=>m.out&&alive(m));if(out.length){fight(nearest(out),{...I,fight:'guns',strafe:false});return}
 const live=s.crew.filter(p=>!p.checked&&alive(p));for(const p of live){const ang=Math.abs(ad(p.a,Math.atan2(s.tb.y-p.y,s.tb.x-p.x)));if(ang<.45)A.stare.set(p,(A.stare.get(p)||0)+A.dt)}
 if(A.tbT<6&&!live.some(p=>(A.stare.get(p)||0)>2.5)){if(D(s.tb,P)>200)navFoot({x:s.tb.x,y:s.tb.y+120},20,{});return}
 let b=null,bs=-1;for(const p of live){const v=(A.stare.get(p)||0)-D(p,P)/400;if(v>bs){bs=v;b=p}}if(!b)return;const d=D(b,P);if(d>18)navFoot({x:b.x+(b.vx||0)*.3,y:b.y+(b.vy||0)*.3},10,{sprint:d>80,walk:d<40})}
/* the ferry deck: wait in a hiding spot, move on before they search it, never cross a torch */
function ferryBot(s,I){const hands=(s.hands||[]).concat(s.search?[s.search.p]:[]).filter(g=>!g.rm);
 const watch=hands.map(g=>({x:g.x+(g.vx||0)*.5,y:g.y+(g.vy||0)*.5,a:g.a,r:110,half:.36,pad:34}));
 const bad=i=>i===s.last||(s.search&&s.search.i===i);let t=null,bd=1e9;
 for(let i=0;i<s.spots.length;i++){if(bad(i))continue;const q=s.spots[i],d=D(q,P)+coneCost(q.x,q.y,watch,D(q,P)/120)*3;if(d<bd){bd=d;t=q}}
 if(!t)return;if(s.now>=0&&!bad(s.now)){const q=s.spots[s.now];if(D(q,P)>6)navFoot(q,3,{});return}
 const d=D(t,P);navFoot(t,4,{watch,walk:false,sprint:false})}
/* the cliff path: hold the path near Mack and shoot down it */
function keeperBot(s,I){const L=s.L,A=PB.A;let ci=0,cd=1e9;const cp=(x,y)=>{let b=null,bd=1e9;for(let i=1;i<L.length;i++){const ax=L[i-1].x,ay=L[i-1].y,vx=L[i].x-ax,vy=L[i].y-ay,l=vx*vx+vy*vy||1,u=clamp(((x-ax)*vx+(y-ay)*vy)/l,0,1),px=ax+vx*u,py=ay+vy*u,d=hyp(px-x,py-y);if(d<bd){bd=d;b={x:px,y:py}}}return b};
 const here=cp(P.x,P.y);if(D(here,P)>26){navFoot(here,4,{sprint:false});return}
 const foes=(s.list||[]).filter(alive);const f=nearest(foes);P.w=bestGun();
 if(f){const d=D(f,P);if(los(P.x,P.y,f.x,f.y)&&d<PB.S.range){if(A.foe!==f){A.foe=f;A.react=PB.S.react}aimAt(f);if(A.react<=0)mDown=true;return}
  const g=cp(f.x,f.y);navFoot(g,20,{sprint:false});return}
 const st=L[1];if(D(st,P)>30)navFoot(cp(st.x,st.y),20,{sprint:false})}
/* the cliff climb: from overhang to overhang when no light will pass */
function climbBot(s,I){const R=s.R,B=s.B,A=PB.A;if(A.clS!==s){A.clS=s;A.clT=0}
 const lit=(x,y,t)=>B.some(b=>{const d=hyp(x-b.x,y-b.y);return d<b.r&&Math.abs(ad(beamA(b,GT+t),Math.atan2(y-b.y,x-b.x)))<b.half+.05});
 let k=A.clT;const at=R[k];
 if(k<R.length-1&&hyp(at.x-P.x,at.y-P.y)<12){const nx=R[k+1],l=hyp(nx.x-at.x,nx.y-at.y);let go=true;
  for(let u=0;u<=1.001;u+=.05){const x=lerp(at.x,nx.x,u),y=lerp(at.y,nx.y,u);if(hyp(x-at.x,y-at.y)<22||(OVERHANGS.includes(k+1)&&hyp(x-nx.x,y-nx.y)<20))continue;let bad=false;const t0=l*u/140,t1=.4+l*u/55;for(let q=t0;q<=t1;q+=.08)if(lit(x,y,q)){bad=true;break}if(bad){go=false;break}}
  if(!go){P.vx*=.5;P.vy*=.5;return}A.clT=k=k+1}
 const t=R[k];if(hyp(t.x-P.x,t.y-P.y)<12&&!OVERHANGS.includes(k))A.clT=Math.min(R.length-1,k+1);const g=R[A.clT];
 keys.ShiftLeft=hyp(g.x-P.x,g.y-P.y)>30;stick(g.x-P.x,g.y-P.y,1)}
/* the pump house: switches, out of the torchlight */
function pumpBot(s,I){const watch=guardWatch(M.a5guards,115,.42,40);let t=null,bd=1e9;for(let i=0;i<3;i++){if(s.on[i])continue;const d=D(s.sw[i],P);if(d<bd){bd=d;t=s.sw[i]}}if(!t)return;
 const d=D(t,P);if(d<14){if(coneCost(P.x,P.y,watch,.2)>0&&s.p<1.4)hide(watch);return}if(coneCost(t.x,t.y,watch,d/110+.5)>0&&d<150&&coneCost(P.x,P.y,watch,.3)===0)return;navFoot(t,5,{watch,walk:d<40})}
/* the cell block in the dark */
function blackBot(s,I){if(P.car){wantFoot();return}const watch=guardWatch(M.a5guards,115,.42,40),t=s.goal,d=D(t,P);if(coneCost(t.x,t.y,watch,d/110+.5)>0&&d<150&&coneCost(P.x,P.y,watch,.3)===0)return;navFoot(t,8,{watch,walk:d<40})}
/* the cellars: keep out of the torches and well away from the dogs, copy, then take the stairs */
function cellarBot(s,I){const watch=guardWatch(M.a4guards,115,.42,40).concat((M.a4dogs||[]).filter(d=>!d.rm).map(d=>({x:d.x+(d.vx||0)*.6,y:d.y+(d.vy||0)*.6,a:0,r:82,half:PI,pad:14,near:0,m:0})));
 const t=s.copied?s.stairs:s.ledger,d=D(t,P);if(!s.copied&&d<14){if(coneCost(P.x,P.y,watch,.2)>0)hide(watch);return}
 if(coneCost(t.x,t.y,watch,d/110+.5)>0&&d<150&&coneCost(P.x,P.y,watch,.3)===0)return;navFoot(t,s.copied?6:5,{watch,walk:d<40})}

/* Wiretap: wait until no camera will sweep the bug for the next few seconds, then plant it */
function wiretap(s,I){const watch=camWatch().concat(guardWatch(M.a3guards,115,.42,40));const b=(M.a3bugs||[]).filter(q=>!q.on).sort((a,c)=>D(a,P)-D(c,P))[0];if(!b)return;
 const safeFor=(x,y,sec)=>{for(let t=0;t<=sec;t+=.25)if(coneCost(x,y,watch.map(w=>w.fa?w:{...w}),t)>0)return false;return true};
 const d=D(b,P),eta=d/120+.3;
 if(d<14){if(coneCost(P.x,P.y,watch,.2)>0&&s.p<1.6)hide(watch);return}
 if(safeFor(b.x,b.y,eta+2.4)||d<45&&safeFor(P.x,P.y,.3)&&safeFor(b.x,b.y,d/90+2.4)){navFoot(b,6,{watch,walk:d<40})}else if(coneCost(P.x,P.y,watch,.4)>0)hide(watch);
 else if(d>90)navFoot(b,80,{watch})}

/* ---------- each frame: read the screen, decide, press buttons ---------- */
function pbTick(dt){const C=PB.cur;if(!C)return;const A=PB.A;A.dt=dt;clearInput();
 if(PB.node&&GT>=(A.lz||0)){A.lz=GT+.5;lazyRun(P.x,P.y,1500,1e9)}else if(!PB.node&&GT>=(A.lz||0)){A.lz=GT+.25;lazyRun(P.x,P.y,1400,4)}
 if(C.phase==='approach'){approach(dt);return}
 if(C.phase!=='play')return;
 A.t+=dt;A.react=Math.max(0,(A.react||0)-dt);
 if(!M.act){finish();return}
 if(A.t>TRY_MAX){A.why='The bot ran out of time ('+Math.round(TRY_MAX/60)+' minutes)';A.botStuck=true;cleanup();finish(true);return}
 if(TALK.on){if(GT>(A.talkT||0)){A.talkT=GT+.3;talkNext()}return}
 if(CUT.on){skipCut();return}
 const s=M.steps[M.si];if(!s)return;
 if(M.si!==A.si){stepChange(s)}
 A.stepT+=dt;
 if(M.timer!=null&&A.timer0>0&&s.k!=='talk'&&!s.hold&&s.k!=='survive')A.tmin=Math.min(A.tmin,M.timer/A.timer0);
 /* stuck on one step for far too long */
 const lim=Math.max(STEP_STUCK,(A.timer0||0)*1.6);
 if(A.stepT>lim&&!A.helped){if(PB.assist&&C.tries.length===PB.tries-1){assist(s)}else{A.why='The bot got stuck on step '+(M.si+1)+': '+(A.txt||s.k);A.botStuck=true;cleanup();finish(true);return}}
 if(A.helped&&A.stepT>lim+60){A.assists++;A.helped=false;A.stepT=0;try{stepDone(s)}catch(e){bug('error','Skipping a stuck step crashed: '+e.message)}return}
 const I=basePlan(s);const st=STRAT[MIS[C.mi].n];if(st)try{st(s,I)}catch(e){bug('error','Bot strategy error: '+e.message)}
 act(s,I)}

function leaveRoom(){let b=null,bd=1e9;for(const z of ZONES){if(z.t!=='exit')continue;const d=hyp(z.x+z.w/2-P.x,z.y+z.h/2-P.y);if(d<bd){bd=d;b=z}}
 if(!b||bd>900){bug('design','The player is inside a room with no way out it could find');exitShop();return}navFoot({x:b.x+b.w/2,y:b.y+b.h/2},4,{sprint:false})}
function act(s,I){const A=PB.A;
 if(P.room&&!(I.to&&hyp(I.to.x-P.x,I.to.y-P.y)<600)){leaveRoom();return}
 if(s.k==='lose'&&M.idx>=16&&typeof TRICK!=='undefined'&&TRICK.cd<=GT&&stars()>0&&!A.trick){A.trick=1;heat=Math.max(0,heat-1);TRICK.cd=GT+120}
 if(I.custom){I.custom(M.steps[M.si],I);return}
 /* the right vehicle first */
 let need=null;
 if(I.wantCar){if(P.car!==I.wantCar)need=I.wantCar}
 else if(I.veh==='ref'){if(M.ref&&P.car!==M.ref)need=M.ref}
 else if(I.veh==='boat'){if(!(P.car&&TY[P.car.t].boat))need=findVeh(c=>TY[c.t].boat,1600)||'walk'}
 else if(I.veh==='car'){if(!(P.car&&isLand(P.car)))need=(GT>(A.noCar||0)&&findVeh(isLand,900))||'walk'}
 else if(I.veh==='foot'){if(P.car){const g=I.to||P;if(!P.car||D(g,P)<320||I.foes&&I.foes.length){wantFoot();return}}}
 else if(I.veh==='any'&&!P.car&&I.to&&D(I.to,P)>900&&GT>(A.noCar||0)){need=findVeh(isLand,300)}
 if(P.swim>0&&!P.car&&!(need&&need!=='walk'&&TY[need.t].boat&&D(need,P)<140)){const l=nearestLand(P.x,P.y,500);navFoot(l,2,{swim:true});return}
 if(need&&need!=='walk'){getIn(need);return}
 if(need==='walk'){if(I.to)go(I.to,I.r,I);else if(I.veh==='boat'&&objTarget())go(objTarget(),40,I);return}
 /* a car that keeps getting stuck near the goal: walk the last bit */
 if(P.car&&I.veh!=='ref'&&!I.wantCar&&I.veh!=='car'&&I.veh!=='boat'&&I.to&&D(I.to,P)<((A.nav.stucks||0)>=5?800:260)&&(A.nav.stucks||0)>=2){A.noCar=GT+20;wantFoot();return}
 /* fights */
 const foes=(I.foes||hostiles(I.engage)).filter(alive);const inR=foes.filter(p=>D(p,P)<I.engage);const f=I.pick?I.pick(inR):nearest(inR);
 if(f&&I.fight!=='none'&&!P.car){fight(f,I);return}
 if(P.car&&I.fight!=='none'&&I.fight!=='fists'){const cf=(I.cfoes||[]).filter(c=>!c.dead&&D(c,P)<280&&los(P.x,P.y,c.x,c.y));const t=I.shootCar&&!I.shootCar.dead&&D(I.shootCar,P)<280?I.shootCar:nearest(cf)||(f&&D(f,P)<220?f:null);
  if(t){if(A.foe!==t){A.foe=t;A.react=PB.S.react}aimAt(t);if(A.react<=0)mDown=true}}
 /* moving */
 if(I.ram&&P.car&&I.cfoes&&I.cfoes.length){const c=nearest(I.cfoes);steerCar(P.car,{x:c.x+(c.vx||0)*.3,y:c.y+(c.vy||0)*.3},{},1e9,0);return}
 if(I.follow&&I.follow.o){const o=I.follow.o,d=D(o,P),ov=hyp(o.vx||0,o.vy||0);
  if(P.car){if(d<I.follow.near)go(o,0,{...I,vcap:Math.max(0,ov*.7),stop:false});else if(d>I.follow.far)go(o,0,{...I,stop:false});else go(o,0,{...I,vcap:ov*1.12+20,stop:false})}
  else go(o,I.follow.near*.5,I);return}
 if(I.hide&&I.watch){if(coneCost(P.x,P.y,I.watch,.4)>0)hide(I.watch);return}
 if(!I.to){if(P.car)brake(P.car);return}
 const d=D(I.to,P);
 if(P.car&&I.approach&&d<250)I.vcap=Math.min(I.vcap||1e9,I.approach/.4*1.1+d*.5);
 if(I.still&&d<I.r+30){if(P.car)brake(P.car);return}
 go(I.to,I.r,{...I,watch:I.watch,stop:I.stop!==false})}

/* ---------- getting to the mission giver ---------- */
function approach(dt){const C=PB.cur,A=PB.A,m=MIS[C.mi];A.at+=dt;
 if(M.act){C.phase='play';A.t=0;return}
 if(menu==='brief'){startMission();C.phase='play';A.t=0;return}
 if(P.room){leaveRoom();return}const g=giverPt(m);navFoot(g,22,{});
 if(A.at>40){bug('flow','Walking to the mission giver did not open the briefing; the bot started it by hand');try{startMission()}catch(e){bug('error','startMission crashed: '+e.message)}C.phase='play';A.t=0}}

/* bring things back to normal at a new step */
function stepChange(s){const A=PB.A;if(A.si>=0)A.steps.push({si:A.si,k:A.k,t:+A.stepT.toFixed(1)});
 if(A.si>=0&&A.stepT<.05&&!A.helped&&!['talk','cut','car'].includes(A.k))note('Step '+(A.si+1)+' ('+A.k+') finished the moment it began');
 A.si=M.si;A.k=s.k;A.stepT=0;A.star0=stars();A.nav={};A.helped=false;A.timer0=M.timer||0;A.trick=0;
 /* checks on the new step */
 let tg=null;try{tg=objTarget()}catch(e){}
 if(tg&&isFinite(tg.x)){const foot=s.k==='go'&&!s.car&&!s.boat&&!s.ref&&!s.heli;if(foot&&solidB(tg.x,tg.y))bug('design','A "go" marker sits inside a solid building ('+(s.txt||'')+')');
  if(tg.x<0||tg.y<0||tg.x>WW||tg.y>WH)bug('data','A marker is off the map ('+(s.txt||s.k)+')')}
 else if(['go','ko','wreck','survive'].includes(s.k)&&!tg)bug('design','Step '+(M.si+1)+' ('+s.k+') has no marker to follow')}
function assist(s){const A=PB.A;A.helped=true;A.assists++;note('needed a nudge on step '+(M.si+1));let tg=null;try{tg=objTarget()}catch(e){}
 if(s.k==='car'&&s.ref&&M.ref){P.car=M.ref;M.ref.driver='player';P.x=M.ref.x;P.y=M.ref.y;return}
 if(tg){const q=P.car?tg:nearestLand(tg.x,tg.y,200);if(P.car){P.car.x=q.x;P.car.y=q.y;P.car.vx=P.car.vy=0;P.car.spd=0}P.x=q.x;P.y=q.y}}

/* ---------- after every game update: watch for anything broken ---------- */
function pbAfter(dt,ms){const C=PB.cur,A=PB.A;if(!C||!A)return;
 if(ms>40){A.slow++;if(ms>120){const b=bug('perf','A game update took over 120 ms');b.ms=Math.max(b.ms||0,Math.round(ms))}}A.ms+=ms;A.frames++;
 if(C.phase!=='play')return;
 if(P.hp<A.lastHp)A.dmg+=A.lastHp-P.hp;A.lastHp=P.hp;A.hpMin=Math.min(A.hpMin,P.hp);
 if(!P.alive&&!A.dead){A.dead=true;A.deaths++}if(P.alive)A.dead=false;
 if(!isFinite(P.x)||!isFinite(P.y)){bug('data','The player position became NaN');P.x=A.safe.x;P.y=A.safe.y}else if(P.alive&&!hitWorld(P.x,P.y,1))A.safe={x:P.x,y:P.y};
 if(P.x<-50||P.y<-50||P.x>WW+50||P.y>WH+50)bug('data','The player left the map');
 if(GT>A.scan){A.scan=GT+1;
  for(const c of cars)if(!isFinite(c.x)||!isFinite(c.y)){bug('data','A '+(TY[c.t]?TY[c.t].n:c.t)+' has a NaN position');break}
  for(const p of peds)if(!isFinite(p.x)||!isFinite(p.y)){bug('data','A person has a NaN position'+(p.name?' ('+p.name+')':''));break}
  if(peds.length>900)bug('perf','Over 900 people alive at once',{peak:peds.length});if(cars.length>400)bug('perf','Over 400 vehicles alive at once',{peak:cars.length});if(bullets.length>1500)bug('perf','Over 1500 bullets in the air');
  if(M.timer!=null&&!isFinite(M.timer))bug('data','The mission timer is NaN');
  if(!P.car&&P.alive&&hitWorld(P.x,P.y,3)){A.wall=(A.wall||0)+1;if(A.wall>4)bug('design','The player got stuck inside a wall or building')}else A.wall=0}}

/* ---------- results ---------- */
function finish(forced){const C=PB.cur,A=PB.A;if(C.phase==='result')return;
 if(A.si>=0)A.steps.push({si:A.si,k:A.k,t:+A.stepT.toFixed(1)});
 const ok=!forced&&M.idx===C.mi+1;
 if(!ok&&/arrested/.test(PB.lastFail||'')&&A.k&&A.k!=='lose'&&!A.star0)bug('design','The police arrested the player during step '+(A.si+1)+' ('+A.k+'), which is not a police chase');
 const r={ok,why:ok?'':(A.why||PB.lastFail||'Unknown'),time:+A.t.toFixed(1),hpLost:Math.round(A.dmg),hpMin:Math.round(A.hpMin),deaths:A.deaths,timerLeft:A.tmin<9?Math.round(A.tmin*100):null,assists:A.assists,botStuck:!!A.botStuck,steps:A.steps,notes:A.notes,stepReached:A.si+1,stepsTotal:(A.nsteps||0),slowFrames:A.slow,avgMs:A.frames?+(A.ms/A.frames).toFixed(2):0};
 C.tries.push(r);C.phase='result';
 if(ok||C.tries.length>=PB.tries)nextMission();else setup(C)}
function score(tries){const w=tries.findIndex(t=>t.ok);if(w<0)return{v:10,label:"Couldn't beat it"};const t=tries[w];
 let v=1.5+w*2.2+(t.hpLost/100)*1.6+t.deaths*1.5+(t.timerLeft!=null?(1-t.timerLeft/100)*2.6:0)+(t.assists?2.5:0);v=clamp(Math.round(v*10)/10,1,9.9);
 return{v,label:v<3?'Easy':v<5?'Medium':v<7?'Hard':'Very hard'}}
function nextMission(){const C=PB.cur;if(C){const sc=score(C.tries),w=C.tries.findIndex(t=>t.ok),win=C.tries[w];
  PB.results.push({mi:C.mi,n:MIS[C.mi].n,result:w<0?'fail':win.assists?'assist':'pass',tries:C.tries,score:sc.v,label:sc.label,winTry:w+1});
  const fails=C.tries.filter(t=>!t.ok&&!t.botStuck);if(w<0&&fails.length===C.tries.length){const why=[...new Set(fails.map(t=>t.why))].join('; ');note('')}}
 PB.qi++;if(PB.qi>=PB.list.length){pbEnd();return}
 PB.cur={mi:PB.list[PB.qi],tries:[],phase:'setup'};setup(PB.cur)}

function setup(C){const mi=C.mi,m=MIS[mi];clearInput();
 try{if(M.act)cleanup()}catch(e){bug('error','cleanup() crashed: '+e.message)}
 TALK.on=false;CUT.on=false;if(menu){try{if(menu==='brief')closeBrief();else closeMenu()}catch(e){}menu=null}paused=false;mapOpen=false;state='play';
 M.idx=mi;M.cool=false;P.alive=true;P.hp=P.maxHp||100;heat=0;P.arrT=0;P.boxT=0;P.stun=0;P.swim=0;deadT=0;
 if(P.car){P.car.driver=null;P.car.thr=0;P.car=null}
 P.own[1]=1;P.own[2]=1;P.ammo[1]=Math.max(P.ammo[1]||0,150);P.ammo[2]=Math.max(P.ammo[2]||0,300);P.w=0;
 PB.lastFail=null;
 let g=null;try{g=giverPt(m)}catch(e){bug('error','The giver position crashed: '+e.message)}
 if(!g||!isFinite(g.x)){bug('data','Mission giver has no position');g={x:P.x,y:P.y}}
 try{lazyRun(g.x,g.y,1600,1e9)}catch(e){}
 let sp=null;for(const r of[120,170,230,300]){for(let k=0;k<16&&!sp;k++){const a=k/16*TAU,x=g.x+Math.cos(a)*r,y=g.y+Math.sin(a)*r;if(onGround(x,y)&&!inWaterAt(x,y)&&!hitWorld(x,y,10)&&los(x,y,g.x,g.y))sp={x,y}}if(sp)break}
 if(!sp){sp=nearestLand(g.x,g.y+60,300);if(m.auto!==1)note('no clear spot near the giver to walk in from')}
 P.x=sp.x;P.y=sp.y;P.vx=P.vy=0;cam.x=P.x;cam.y=P.y;
 PB.A={t:0,at:0,dt:1/60,si:-1,k:'',stepT:0,steps:[],nav:{},ban:new Set(),dmg:0,lastHp:P.hp,hpMin:P.hp,deaths:0,tmin:9,timer0:0,assists:0,helped:false,notes:[],aimOff:0,aimT:0,react:0,safe:{x:P.x,y:P.y},scan:0,slow:0,ms:0,frames:0};
 C.phase='approach'}

/* ---------- start and stop ---------- */
function snapshot(){return{idx:M.idx,cash:P.cash,own:P.own.slice(),ammo:P.ammo.slice(),hp:P.hp,x:P.x,y:P.y,w:P.w,heat,touch:TOUCH,diff:DIFFK}}
G.pbStart=function(o){o=o||{};if(PB.on)return;if(state!=='play'){toast('Start or load a game first','#ff8a7a');return}
 PB.skillK=SKILL[o.skill]?o.skill:'average';PB.S=SKILL[PB.skillK];PB.tries=clamp(o.tries||3,1,5);PB.turbo=clamp(o.turbo||1,1,20);PB.assist=o.assist!==false;PB.node=!!o.node;PB.noDraw=!!o.noDraw;
 PB.list=(o.missions||MIS.map((_,i)=>i)).filter(i=>i>=0&&i<MIS.length);PB.qi=-1;PB.results=[];PB.bugs=[];PB.report=null;PB.t0=now();PB.ends=0;PB.cur=null;
 PB.snap=snapshot();TOUCH=false;PB.on=true;if(P.car){P.car.driver=null;P.car=null}
 nextMission()}
function pbEnd(stopped){if(!PB.on)return;PB.on=false;clearInput();mouseT=-99;
 try{if(M.act)cleanup()}catch(e){}TALK.on=false;CUT.on=false;
 const s=PB.snap;M.idx=s.idx;P.cash=s.cash;P.own=s.own;P.ammo=s.ammo;P.hp=s.hp;P.w=s.w;heat=0;TOUCH=s.touch;P.alive=true;if(P.car){P.car.driver=null;P.car=null}P.x=s.x;P.y=s.y;cam.x=P.x;cam.y=P.y;M.cool=true;
 PB.report=makeReport(!!stopped);PB.cur=null;PB.A=null;try{save()}catch(e){}
 if(PB.onDone)PB.onDone(PB.report);else if(typeof pbShow==='function')pbShow(PB.report)}
G.pbStop=function(){if(PB.on){const C=PB.cur;if(C&&C.phase==='play'&&PB.A){PB.A.why='Stopped by you';C.tries.push({ok:false,why:'Stopped by you',time:+PB.A.t.toFixed(1),hpLost:Math.round(PB.A.dmg),deaths:PB.A.deaths,assists:PB.A.assists,steps:PB.A.steps,notes:PB.A.notes,stopped:true})}
  if(C&&C.tries.length){const sc=score(C.tries),w=C.tries.findIndex(t=>t.ok);PB.results.push({mi:C.mi,n:MIS[C.mi].n,result:w<0?'fail':'pass',tries:C.tries,score:sc.v,label:sc.label,stopped:true})}
  pbEnd(true)}};

function makeReport(stopped){const R0=PB.results;const beat=R0.filter(r=>r.result==='pass').length,help=R0.filter(r=>r.result==='assist').length,lost=R0.filter(r=>r.result==='fail').length;
 const sc=R0.filter(r=>r.result!=='fail').map(r=>r.score);
 return{game:'Gangheat: Ashlands',when:new Date().toISOString(),difficulty:DIFF.n,skill:PB.S.n,tries:PB.tries,stopped,realSeconds:Math.round((now()-PB.t0)/1000),
  summary:{played:R0.length,beaten:beat,withHelp:help,notBeaten:lost,averageScore:sc.length?+(sc.reduce((a,b)=>a+b,0)/sc.length).toFixed(1):null,bugs:PB.bugs.length},
  missions:R0.map(r=>({mission:r.mi+1,name:r.n,result:r.result,score:r.score,label:r.label,triesUsed:r.tries.length,
   attempts:r.tries.map(t=>({won:t.ok,why:t.why||undefined,seconds:t.time,hpLost:t.hpLost,deaths:t.deaths,timerLeftPct:t.timerLeft,assists:t.assists,botStuck:t.botStuck||undefined,stepReached:t.stepReached,notes:(t.notes||[]).filter(Boolean)}))})),
  bugs:PB.bugs.map(b=>({kind:b.kind,mission:b.mission,step:b.step,what:b.msg,times:b.n,detail:b.stack||undefined}))}}
G.pbText=function(rep){rep=rep||PB.report;if(!rep)return'';const L=[];const s=rep.summary;
 L.push('PLAYTEST BOT REPORT · '+rep.game,'Difficulty '+rep.difficulty+' · bot skill '+rep.skill+' · up to '+rep.tries+' tries each'+(rep.stopped?' · stopped early':''),
  'Beaten '+s.beaten+' of '+s.played+(s.withHelp?' · with help '+s.withHelp:'')+' · not beaten '+s.notBeaten+' · average difficulty '+(s.averageScore??'-')+'/10 · bugs found '+s.bugs,'');
 for(const m of rep.missions){const w=m.attempts.find(a=>a.won)||m.attempts[m.attempts.length-1];
  L.push(String(m.mission).padStart(2)+'. '+m.name.padEnd(20)+' '+(m.result==='pass'?'BEAT IT   ':m.result==='assist'?'WITH HELP ':'NOT BEATEN')+' '+(m.result==='fail'?'          ':(m.score+'/10 '+m.label).padEnd(14))+' tries '+m.triesUsed+'  time '+Math.round(w.seconds)+'s  hp lost '+w.hpLost+(w.timerLeftPct!=null?'  timer left '+w.timerLeftPct+'%':''));
  for(const a of m.attempts)if(!a.won)L.push('      try failed: '+a.why+(a.stepReached?' (step '+a.stepReached+')':''));
  const nt=[...new Set(m.attempts.flatMap(a=>a.notes||[]))];for(const n of nt)L.push('      note: '+n)}
 L.push('');if(rep.bugs.length){L.push('BUGS AND WARNINGS');for(const b of rep.bugs)L.push('  ['+b.kind+'] '+b.mission+(b.step?' step '+b.step:'')+': '+b.what+(b.times>1?' (x'+b.times+')':'')+(b.detail?'\n      '+b.detail:''))}else L.push('No bugs found.');
 return L.join('\n')};

/* ---------- hooks into the game loop ---------- */
const _update=update;
update=function(dt){if(!PB.on)return _update(dt);const n=PB.turbo|0||1;
 for(let i=0;i<n&&PB.on;i++){const st=n>1?1/60:dt;pbTick(st);if(!PB.on)break;const t0=now();
  try{_update(st)}catch(e){bug('error','Game error: '+(e&&e.message||e),{stack:String(e&&e.stack||'').split('\n').slice(0,3).join(' | ')})}
  pbAfter(st,now()-t0)}};
const _fail=failMission;failMission=function(why,q){if(PB.on)PB.lastFail=why;return _fail.apply(this,arguments)};
const _save=save;save=function(){if(PB.on)return;return _save.apply(this,arguments)};
const _end=startEnding;startEnding=function(){if(PB.on){PB.ends++;return}return _end.apply(this,arguments)};
if(typeof psBail==='function'){const _pb=psBail;psBail=function(){if(PB.on)return;return _pb.apply(this,arguments)}}
const _render=render;render=function(){if(PB.on){if(menu==='brief'){try{startMission();if(PB.cur&&PB.cur.phase==='approach'){PB.cur.phase='play';PB.A.t=0}}catch(e){bug('error','startMission crashed: '+e.message)}}
  else if(menu==='choice'&&M.choiceOpts){choicePick(M.choiceOpts[0].id)}else if(menu&&menu!=='brief'){try{closeMenu()}catch(e){menu=null;paused=false}}else if(paused){paused=false}
  if(PB.noDraw)return}
 _render.apply(this,arguments);if(PB.on)try{pbHud()}catch(e){}};
PB._t={navCar,navFoot,clearInput,setA:a=>{PB.A=a}};
G.pbTickNode=function(){/* nothing: the node harness drives frames itself */};

/* ---------- on screen while it runs ---------- */
function pbHud(){const C=PB.cur,A=PB.A;if(!C||!A)return;const m=MIS[C.mi];ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.textAlign='left';ctx.textBaseline='top';
 const x=12,y=TOUCH?140:96;ctx.fillStyle='rgba(16,14,22,.78)';ctx.fillRect(x-6,y-6,340,76);ctx.font='14px Anton, sans-serif';
 otext('PLAYTEST BOT  ·  '+(PB.qi+1)+' of '+PB.list.length+'  ·  '+PB.turbo+'x',x,y,'#c9b8ff',3);
 ctx.font='13px Barlow, sans-serif';otext(MN(C.mi)+'  ·  try '+(C.tries.length+1)+' of '+PB.tries+(M.act?'  ·  step '+(M.si+1)+'/'+M.steps.length:''),x,y+20,'#ffffff',3);
 otext((A.txt||'').slice(0,52),x,y+38,'#ffe08a',3);otext('Esc or F8 stops the bot · bugs so far: '+PB.bugs.length,x,y+55,'#a9a3b8',3);ctx.restore()}
addEventListener('keydown',e=>{if(!PB.on)return;if(e.code==='Escape'||e.code==='F8'){e.preventDefault();e.stopImmediatePropagation();G.pbStop()}},true);

/* ---------- the report window ---------- */
const css=(el,s)=>{el.style.cssText=s;return el};
function pbShow(rep){if(typeof document==='undefined'||!rep)return;const old=document.getElementById('pbm');if(old)old.remove();
 const el=css(document.createElement('div'),'position:fixed;inset:0;z-index:40;background:rgba(8,6,12,.82);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:24px 12px');el.id='pbm';
 const card=css(document.createElement('div'),'background:#26232e;border-radius:16px;padding:18px;max-width:760px;width:100%;color:#f2ede4;font:14px Rubik,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.5)');
 const h=css(Object.assign(document.createElement('div'),{textContent:'PLAYTEST BOT REPORT'}),'font:22px Bungee,sans-serif;color:#c9b8ff');
 const sub=css(Object.assign(document.createElement('div'),{textContent:rep.difficulty+' difficulty · '+rep.skill+' bot · up to '+rep.tries+' tries each · took '+rep.realSeconds+' s'+(rep.stopped?' · stopped early':'')}),'color:#a9a3b8;margin:4px 0 12px');
 card.append(h,sub);const s=rep.summary,big=css(document.createElement('div'),'display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px');
 for(const[k,v,c]of[['Beaten',s.beaten+'/'+s.played,'#7cfc9a'],['With help',s.withHelp,'#ffc93c'],['Not beaten',s.notBeaten,s.notBeaten?'#ff8a7a':'#7cfc9a'],['Bugs',s.bugs,s.bugs?'#ff8a7a':'#7cfc9a']]){
  const d=css(document.createElement('div'),'background:#1d1b24;border-radius:10px;padding:8px;text-align:center');d.append(css(Object.assign(document.createElement('div'),{textContent:v}),'font:22px Bungee,sans-serif;color:'+c),css(Object.assign(document.createElement('small'),{textContent:k}),'font:600 11px Rubik,sans-serif;color:#a9a3b8'));big.append(d)}
 card.append(big);
 const tb=css(document.createElement('div'),'display:grid;gap:6px;margin-bottom:12px');
 for(const m of rep.missions){const w=m.attempts.find(a=>a.won)||m.attempts[m.attempts.length-1];const col=m.result==='pass'?'#7cfc9a':m.result==='assist'?'#ffc93c':'#ff8a7a';
  const row=css(document.createElement('div'),'background:#1d1b24;border-radius:10px;padding:8px 10px;border-left:4px solid '+col);
  const top=css(document.createElement('div'),'display:flex;justify-content:space-between;gap:8px;font-weight:600');top.append(Object.assign(document.createElement('span'),{textContent:m.mission+'. '+m.name}),css(Object.assign(document.createElement('span'),{textContent:m.result==='fail'?'Not beaten':(m.result==='assist'?'With help · ':'')+m.score+'/10 '+m.label}),'color:'+col));
  const info=css(Object.assign(document.createElement('div'),{textContent:'Tries '+m.triesUsed+' · '+Math.round(w.seconds)+' s · HP lost '+w.hpLost+(w.timerLeftPct!=null?' · timer left '+w.timerLeftPct+'%':'')}),'color:#a9a3b8;font-size:12px;margin-top:2px');
  row.append(top,info);for(const a of m.attempts)if(!a.won){row.append(css(Object.assign(document.createElement('div'),{textContent:'Failed: '+a.why}),'color:#ff8a7a;font-size:12px'))}
  for(const n of[...new Set(m.attempts.flatMap(a=>a.notes||[]))])row.append(css(Object.assign(document.createElement('div'),{textContent:'Note: '+n}),'color:#ffe08a;font-size:12px'));tb.append(row)}
 card.append(tb);
 const bh=css(Object.assign(document.createElement('div'),{textContent:rep.bugs.length?'Bugs and warnings':'No bugs found'}),'font:16px Bungee,sans-serif;color:'+(rep.bugs.length?'#ff8a7a':'#7cfc9a')+';margin:6px 0');card.append(bh);
 for(const b of rep.bugs)card.append(css(Object.assign(document.createElement('div'),{textContent:'['+b.kind+'] '+b.mission+(b.step?' step '+b.step:'')+': '+b.what+(b.times>1?' (x'+b.times+')':'')}),'font:12px ui-monospace,Menlo,monospace;color:#e8e2d6;background:#1d1b24;border-radius:8px;padding:6px 8px;margin-bottom:4px'));
 const row=css(document.createElement('div'),'display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:12px');
 const mk=(t,fn,alt)=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(alt)b.className='alt';b.onclick=fn;return b};
 const txt=G.pbText(rep),json=JSON.stringify(rep,null,1);
 const copy=()=>{try{navigator.clipboard.writeText(txt).then(()=>toast('Copied','#7cfc9a'),()=>toast('Select the text and copy it','#ffc93c'))}catch(e){toast('Select the text and copy it','#ffc93c')}};
 const saveF=()=>{const fname='gangheat-playtest-'+new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')+'.json';
  if(G.claude&&typeof G.claude.use==='function'){Promise.resolve().then(()=>G.claude.use('downloads')).then(dl=>{if(!dl){toast('Saving files is not available here. Use Copy instead','#ffc93c');return}return dl.save({filename:fname,data:json}).then(()=>toast('Saved the report','#7cfc9a'))}).catch(e=>toast(e&&e.code==='declined'?'Save cancelled':'Saving files is not available here. Use Copy instead','#ffc93c'));return}
  try{const b=new Blob([json],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fname;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Saved the report','#7cfc9a')}catch(e){toast("This page can't save files here. Use Copy instead",'#ffc93c')}};
 row.append(mk('Copy report',copy),mk('Save JSON',saveF,1),mk('Close',()=>{el.remove();if(menu==='pb'){menu=null;paused=false}},1));card.append(row);el.append(card);document.body.append(el);
 if(state==='play'&&!paused&&!menu){paused=true;menu='pb'}}
G.pbShow=pbShow;

/* ---------- the dev menu box ---------- */
if(typeof devMissions==='function'){const _dm=devMissions;devMissions=function(tg){_dm.apply(this,arguments);try{pbBox(tg)}catch(e){console.error(e)}}}
function pbBox(tg){const box=css(document.createElement('div'),'display:grid;gap:8px;margin-top:10px;padding-top:12px;border-top:1px solid #3d3a47');
 const head=css(Object.assign(document.createElement('b'),{textContent:'Playtest bot'}),'font:16px Bungee,sans-serif;color:#c9b8ff');
 const sel=(id,opts)=>{const s=css(document.createElement('select'),'font:15px Rubik,sans-serif;padding:9px 10px;border-radius:10px;border:2px solid #4a4658;background:#1d1b24;color:#fff');s.id=id;for(const[v,t]of opts){const o=document.createElement('option');o.value=v;o.textContent=t;s.append(o)}return s};
 const acts=[['all','All '+MIS.length+' missions'],['a1','Act 1 (missions 1 to 7)'],['a2','Act 2 (missions 8 to 15)'],['a3','Act 3 (missions 16 to '+MIS.length+')'],['cur','The mission you are on'],...MIS.map((m,i)=>['m'+i,(i+1)+'. '+m.n])];
 const sm=sel('pbMis',acts),ss=sel('pbSpd',[['4','Fast (4x)'],['1','Watch it play (1x)'],['10','Turbo (10x)']]),sk=sel('pbSk',[['average','Average player'],['casual','Casual player'],['expert','Expert player']]),st=sel('pbTr',[['3','Up to 3 tries each'],['1','1 try each'],['2','Up to 2 tries each']]);
 const grid=css(document.createElement('div'),'display:grid;grid-template-columns:1fr 1fr;gap:8px');grid.append(sm,ss,sk,st);
 const go=document.createElement('button');go.type='button';go.textContent='Start the bot';
 go.onclick=()=>{const v=sm.value;let list;if(v==='all')list=MIS.map((_,i)=>i);else if(v==='a1')list=[0,1,2,3,4,5,6];else if(v==='a2')list=[7,8,9,10,11,12,13,14];else if(v==='a3')list=MIS.map((_,i)=>i).filter(i=>i>=15);else if(v==='cur')list=[Math.min(M.idx,MIS.length-1)];else list=[+v.slice(1)];
  if(state!=='play'){toast('Start or load a game first','#ff8a7a');return}if(typeof devClose==='function')devClose();G.pbStart({missions:list,turbo:+ss.value,skill:sk.value,tries:+st.value})};
 const small=css(Object.assign(document.createElement('small'),{textContent:'The bot plays each mission with the real controls, then shows a report: which missions it beat, how hard each was, and any bugs. Your save is put back afterwards. Esc or F8 stops it.'}),'color:#8f97a8;font:600 12px Rubik,sans-serif');
 box.append(head,grid,go,small);if(PB.report){const b=document.createElement('button');b.type='button';b.className='alt';b.textContent='Show last bot report';b.onclick=()=>{if(typeof devClose==='function')devClose();pbShow(PB.report)};box.append(b)}tg.append(box)}
})();
