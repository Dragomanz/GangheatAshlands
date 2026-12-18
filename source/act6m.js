/* ================= GANGHEAT: ASHLANDS · ACT 6 (Iron and Mangroves) =================
   Prof. Vale and the buried reports, the ledgers through Pratt's checkpoints, the Iron Crown safe, the ore train, the Goldstone pit, Croc's airboats, the monsoon seaplane, and the bosses' table at Opal Hollow. */
const ACT_BREAK5=36;
const MRB=CBY.zqn,KSP=CBY.pic,KGM=CBY.nsn,OPH=CBY.ash,GDS=CBY.gor,RDW=CBY.gmn,SFS=CBY.ble;
const A6={};
function a6memo(k,f){return A6[k]||(A6[k]=f())}
const a6node=(x,y,r)=>{const i=nearestNode(x,y,r||1500);return i>=0?{x:NODES[i].x,y:NODES[i].y}:nearestLand(x,y,600)};
const cityMid=C=>({x:C.x0+C.w/2,y:C.y0+C.h/2});
const a6floor=(key,at,w,h,kind)=>a5floor('a6'+key,at,w,h,kind);
const IRON={shirt:'#4a3a2a',hair:'#111',band:'#f2c12e'};
Object.assign(LOOKS,{
 Vale:{name:'Vale',shirt:'#7a6a3a',hair:'#5a2e22',skin:'#d9a27a',hs:'bob'},
 Kessler:{name:'Kessler',shirt:'#c46a1a',hair:'#5a4a3a',skin:'#d9a07a',hs:'buzz',hat:'#f2c12e'},
 Croc:{name:'Croc',shirt:'#3a5a40',hair:'#1a1410',skin:'#b07a50',hs:'topknot'}});

/* ---------- Mount Caldor: the town, the road up, the observatory ---------- */
function caldorPt(){return a6memo('cald',()=>{a3ready({x:28615,y:22320},1200);return a6node(28615,22320,900)})}
function obsF(){return a6memo('obsF',()=>{const V=VOLC,a=2.52,r=790;return a6floor('obs',{x:V.x+Math.cos(a)*r,y:V.y+Math.sin(a)*r},300,220,'obs')})}
function obsDoor(){const F=obsF();return{x:F.x,y:F.y+F.h/2+46}}
/* the volcano road: Caldor Springs up the old road, then switchbacks to the observatory door */
function volcRoad(){return a6memo('vroad',()=>{const c=caldorPt(),V=VOLC,top=obsDoor();const ids=roadRoute([c,{x:29639,y:22065}]);const out=ids.map(i=>({x:NODES[i].x,y:NODES[i].y}));
 const b=out[out.length-1],ab=Math.atan2(b.y-V.y,b.x-V.x),rb=hyp(b.x-V.x,b.y-V.y),at=Math.atan2(top.y-V.y,top.x-V.x),rt=hyp(top.x-V.x,top.y-V.y);
 if(hyp(top.x-b.x,top.y-b.y)>700)for(let k=1;k<=4;k++){const f=k/5,r=lerp(rb,rt,f),a=lerp(ab,at,f)+(k%2?.16:-.16);let x=V.x+Math.cos(a)*r,y=V.y+Math.sin(a)*r;for(let t=0;t<8&&onLava(x,y);t++){x+=Math.cos(a)*30;y+=Math.sin(a)*30}out.push({x,y})}
 out.push({x:top.x,y:top.y});return out})}
function a6next(L,tp,r){let i=0,bd=1e9;for(let k=0;k<L.length;k++){const d=hyp(L[k].x-tp.x,L[k].y-tp.y);if(d<bd){bd=d;i=k}}if(bd<(r||140)&&i<L.length-1)i++;return L[i]}

/* ---------- the ledgers: Kingsmere to Tony's hideout at Surfside ---------- */
function kgmPt(){return a6memo('kgm',()=>{const m=cityMid(KGM);a3ready(m,1400);return a6node(m.x,m.y,900)})}
function hidePt(){return a6memo('hide',()=>{const m=cityMid(SFS);a3ready(m,1400);return a6node(m.x,m.y,900)})}
function bookRoute(){return a6memo('broute',()=>roadRoute([kgmPt(),hidePt()]))}
function a6clear(L){let ok=0,n=0;for(let i=1;i<L.length;i++){const A=L[i-1],B=L[i],l=hyp(B.x-A.x,B.y-A.y);for(let t=0;t<l;t+=40){const x=lerp(A.x,B.x,t/l),y=lerp(A.y,B.y,t/l);n++;if(onGround(x,y)&&!inWaterAt(x,y)&&!hitWorld(x,y,22))ok++}}return n?ok/n:0}
function checkPts(){return a6memo('cps',()=>{const path=bookRoute(),out=[];for(const f of[.17,.33,.5,.66,.82]){const i=Math.floor(path.length*f),N=NODES[path[i]],A=NODES[path[Math.max(0,i-2)]],B=NODES[path[Math.min(path.length-1,i+2)]];
  const a=Math.atan2(B.y-A.y,B.x-A.x),dx=Math.cos(a),dy=Math.sin(a),px=-dy,py=dx;a3ready(N,900);
  const ok=(x,y)=>onGround(x,y)&&!inWaterAt(x,y)&&!hitWorld(x,y,30),nudge=q=>{if(ok(q.x,q.y))return q;for(let r=30;r<=180;r+=30)for(let k=0;k<12;k++){const aa=k/12*TAU,x=q.x+Math.cos(aa)*r,y=q.y+Math.sin(aa)*r;if(ok(x,y)&&hyp(x-N.x,y-N.y)>230)return{x,y}}return q};
  let best=null;for(const sd of[1,-1])for(const off of[280,340,400,470,540])for(const lo of[380,460]){const by=[{x:N.x-dx*lo,y:N.y-dy*lo},{x:N.x-dx*280+px*sd*off,y:N.y-dy*280+py*sd*off},{x:N.x+px*sd*(off+40),y:N.y+py*sd*(off+40)},{x:N.x+dx*280+px*sd*off,y:N.y+dy*280+py*sd*off},{x:N.x+dx*lo,y:N.y+dy*lo}].map(nudge);
   const sc=a6clear(by)-off/6000;if(!best||sc>best.sc)best={sc,by}}
  out.push({x:N.x,y:N.y,a,by:best.by})}return out})}

/* ---------- Marrin Bay: Mining Row, the Iron Crown offices, the riverfront ---------- */
function mrbPt(){return a6memo('mrb',()=>{const m={x:MRB.x0+1500,y:MRB.y0+900};a3ready(m,1400);return a6node(m.x,m.y,900)})}
function officeF(){return a6floor('office2',{x:MRB.x0+600,y:MRB.y0+650},460,320,'office')}
function officeDoor(){const F=officeF();return{x:F.x,y:F.y+F.h/2+34}}
function riverPt(){return a6memo('river',()=>{a3ready({x:5200,y:30560},900);return nearestLand(5200,30560,400)})}
/* a spot of dry land right at the water's edge */
function a6shore(x,y,R){a3ready({x,y},R+300);const dry=(px,py)=>onGround(px,py)&&!inWaterAt(px,py)&&boatBlocked(px,py)&&!hitWorld(px,py,10);
 for(let r=0;r<R;r+=20)for(let k=0;k<Math.max(1,Math.round(r/10));k++){const a=k/Math.max(1,Math.round(r/10))*TAU,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(!dry(px,py))continue;for(let b=0;b<TAU;b+=.4)if(!boatBlocked(px+Math.cos(b)*70,py+Math.sin(b)*70))return{x:px,y:py}}return nearestLand(x,y,R)}

/* ---------- the Westlander and the ore train ---------- */
function westR(){return RAILS.find(r=>r.n==='Westlander')}
function goldD(){return a6memo('goldD',()=>railNear(westR(),GDS.x0+400,GDS.y0+400))}
const GANTRY_D=14600;
function gantryPt(){return a6memo('gantry',()=>{const W=westR(),p=railAt(W,GANTRY_D),px=-Math.sin(p.a),py=Math.cos(p.a);a3ready(p,900);
 for(const s of[1,-1]){const q={x:p.x+px*s*52,y:p.y+py*s*52};if(onGround(q.x,q.y)&&!inWaterAt(q.x,q.y)&&!hitWorld(q.x,q.y,10))return{x:q.x,y:q.y,s}}return{x:p.x+px*52,y:p.y+py*52,s:1}})}
function jarrahPt(){const g=gantryPt(),W=westR(),p=railAt(W,GANTRY_D+260),px=-Math.sin(p.a),py=Math.cos(p.a);return nearestLand(p.x+px*g.s*110,p.y+py*g.s*110,200)}
/* where something on the train is: rail distance d, sideways v */
function a6trainPt(d,v){const p=railAt(westR(),d),px=-Math.sin(p.a),py=Math.cos(p.a);return{x:p.x+px*v,y:p.y+py*v,a:p.a,px,py}}

/* ---------- Goldstone open pit ---------- */
function pitC(){return a6memo('pit',()=>{const at={x:GDS.x0+400+300,y:GDS.y0-900};a3ready(at,2000);const f=clearPt(at.x,at.y,560,560);return{x:f.x,y:f.y,r:330,rr:500,ro:620}})}
function pitLoop(){const C=pitC(),out=[];for(let k=0;k<16;k++){const a=-k/16*TAU;out.push({x:C.x+Math.cos(a)*C.rr,y:C.y+Math.sin(a)*C.rr})}return out}

/* ---------- Kestrel Point: the Mangrove Docks, the course, the old airfield ---------- */
function docksPt(){return a6memo('docks',()=>a6shore(20900,5450,900))}
function crocCourse(){return a6memo('course',()=>{const raw=[[20200,4700],[21300,4560],[22600,4320],[23900,4130],[25200,4060],[26500,3980],[27500,4080],[28300,4300],[27400,3700],[26000,3640],[24600,3700],[23200,3820],[21900,4080],[20700,4380],[20100,4620]];
 return raw.map(([x,y])=>{a3ready({x,y},400);const q=nearestWater(x,y,600);return{x:q.x,y:q.y}})})}
function airF(){return a6floor('air',{x:24300,y:5900},620,240,'air')}
function airGate(){const F=airF();return{x:F.x-F.w/2-50,y:F.y+40}}
function planePt(){const F=airF();return{x:F.x+F.w/2-70,y:F.y}}

/* ---------- Opal Hollow: the bosses' room down the old shaft ---------- */
function ophPt(){return a6memo('oph',()=>{const m=cityMid(OPH);a3ready(m,1200);return a6node(m.x,m.y,900)})}
function vaultF(){return a6floor('vault',{x:OPH.x0+400,y:OPH.y0+1150},560,400,'vault')}
function vaultDoor(){const F=vaultF();return{x:F.x,y:F.y+F.h/2+34}}

/* ---------- playing as Monty ---------- */
const A6ME={on:0};
function a6asMonty(){if(A6ME.on||typeof MONTY==='undefined'||!MONTY||MONTY.rm)return;if(A5ME.n==='Monty'){A6ME.on=2;return}
 a7fixLook();for(const k of['shirt','hair','hs','skin']){const v=P[k];P[k]=MONTY[k];MONTY[k]=v}A5ME.n='Monty';MONTY.kname='DEZ';A6ME.on=1;toast('You are Monty for this one','#ffc93c')}
function a6asDez(){if(A6ME.on===1&&typeof MONTY!=='undefined'&&MONTY&&!MONTY.rm&&A5ME.n==='Monty'){a7fixLook();for(const k of['shirt','hair','hs','skin']){const v=P[k];P[k]=MONTY[k];MONTY[k]=v}A5ME.n='Dez';MONTY.kname='MONTY'}A6ME.on=0}

/* a friend who keeps up with you on foot */
function a6follow(p,dt){if(p.st==='down')return;const d=hyp(P.x-p.x,P.y-p.y);if(d>30){a3walk(p,P,d>140?180:d>70?140:90,dt,26)}else{p.vx=p.vy=0}}
/* a body stuck to the train */
function a6carry(p){const q=a6trainPt(p.rd,p.rv);p.x=q.x;p.y=q.y}
/* sum of the player's bullets, to notice shots fired */
const a6ammo=()=>(P.ammo[1]||0)+(P.ammo[2]||0)+(P.ammo[3]||0);

MIS.push(
 /* ---------------- 37 · VALE ---------------- */
 {n:'Buried Reports',who:'Vale',C:RDW,pay:5000,g:caldorPt,gn:'Caldor Springs',outro:"Vale's road up Mount Caldor stays open",
  brief:"Prof. Ines Vale says Mount Caldor is waking up, and somebody buried her report. Drive her up the volcano road to the observatory through falling ash and rocks, then hold the lab against the Iron Crown's men for three minutes while she saves her data. Keep Vale and the data safe.",
  start(){WX.state='clear'},
  steps:()=>{const c=caldorPt();return[
   a2talk(c,'Vale',[['Vale',"You're Dez? Tilly said you don't scare easily. Good, because I do.",'worried'],['Vale',"Eleven months ago my seismographs started climbing. I sent a report to the government. It vanished.",''],
    ['Dez',"Vanished how?"],['Vale',"The Iron Crown runs the ore trains across the desert. An eruption shuts the line. Somebody didn't want the line shut.",'angry'],
    ['Vale',"All my readings are on the observatory drives. If they wipe them, there's no proof at all. Drive. I'll watch the sky.",'worried']]),
   {k:'car',ref:1,txt:"Get in Vale's ute",enter(){const q=nearestLand(c.x+50,c.y+60,220);M.ref=spawnCarRef('ute',q,0,'#e9c46a');M.ref.hp=M.ref.max=200;M.act.refName="Vale's ute"}},
   {k:'fn',ref:1,time:150,timeFail:'The ash closed the road',enter(s){s.L=volcRoad();M.a6road=s.L;s.rocks=[];s.sp=1.5;M.a6rocks=s.rocks;M.a6ash=1;s.lava=[];M.a6lava=s.lava;s.tq=R(16,20);s.chased=0;s.ramT=-9;s.rams=0;bigMsg('THE VOLCANO ROAD','Watch for falling rocks','#ff8a5a',2.4)},
    tgt(){if(P.car!==M.ref&&M.ref)return{x:M.ref.x,y:M.ref.y,car:1};return a6next(this.L,P.car||P,150)},
    upd(s,dt){const c2=M.ref;if(c2&&c2.hp<c2.max*.22&&!c2.dead)return'Prof. Vale was hurt';const tp=P.car||P;
     s.sp-=dt;if(s.sp<=0&&hyp(tp.x-VOLC.x,tp.y-VOLC.y)<2100){s.sp=R(1.2,1.9)/Math.max(.7,DIFF.eN);const vx=P.car?P.car.vx:P.vx||0,vy=P.car?P.car.vy:P.vy||0,aim=Math.random()<.4,lead=aim?1.25:R(.4,1.6);
      s.rocks.push({x:tp.x+vx*lead+R(-80,80),y:tp.y+vy*lead+R(-80,80),t:1.3,T:1.3,r:36,lava:Math.random()<.25})}
     a6volcExtra(s,dt,tp);
     for(const r of s.rocks){r.t-=dt;if(r.t<=0&&!r.hit){r.hit=1;boom(r.x,r.y);shake=Math.max(shake,8);sfx('crash',vol(r.x,r.y));if(r.lava)s.lava.push({x:r.x,y:r.y,r:40,t:5});
       for(const q of cars){if(q.dead||hyp(q.x-r.x,q.y-r.y)>r.r+q.l*.35)continue;q.hp-=q===M.ref?14*DIFF.dmg:40;if(q.hp<=0&&!q.dead)ignite(q)}
       if(!P.car&&hyp(P.x-r.x,P.y-r.y)<r.r)hurt(25,true)}}
     for(let i=s.rocks.length-1;i>=0;i--)if(s.rocks[i].t<-1.2)s.rocks.splice(i,1);
     if(Math.random()<.5)part(cam.x+R(-500,500),cam.y+R(-400,400),R(-20,20),R(30,60),R(1.5,2.5),R(2,4),'#8a8580','dust');
     const d=obsDoor();return P.car===M.ref&&hyp(tp.x-d.x,tp.y-d.y)<90},
    txtf(){return(P.car!==M.ref?"Get back in Vale's ute":'Drive Vale up to the observatory')+' · ute '+Math.max(0,Math.round(M.ref?M.ref.hp/M.ref.max*100:0))+'% · dodge the falling rocks'},
    done(){M.a6rocks=null;M.a6ash=0;M.a6lava=null;if(this.ch){this.ch.keep=false;this.ch.mis=false;this.ch.driver=null}}},
   {k:'talk',lines:[['Vale',"Inside. The drives are in the back room. Copying takes about three minutes.",''],['Dez',"Headlights on the road below. Lots of them."],
    ['Vale',"Iron Crown trucks. They know I'm here.",'worried'],['Dez',"Then copy fast. Nobody gets past me."]]},
   {k:'fn',fight:1,hold:1,time:180,enter(s){const F=obsF();M.a6F=F;s.F=F;const t={x:F.x+60,y:F.y-30};s.term={x:t.x,y:t.y,hp:160,max:160,flash:0};M.a6term=s.term;
     if(M.ref){M.ref.keep=false;M.ref=null}
     s.vale=xTrack(mkPed(t.x-26,t.y+6,{npc:true,keep:true,shopkeep:1,kname:'VALE',st:'idle',...LOOKS.Vale,a:0}));s.vale.hp=100;M.a4inf=s.vale;
     s.list=[];s.sp=4;s.el=0;s.ev=0;bigMsg('HOLD THE LAB','Three minutes. Keep Vale and the drives safe','#ffc93c',2.6)},
    tgt(){let b=null,bd=1e9;for(const p of this.list||[]){if(p.st==='down'||p.rm)continue;const d=hyp(p.x-this.F.x,p.y-this.F.y);if(d<bd){bd=d;b={x:p.x,y:p.y}}}return b||{x:this.F.x,y:this.F.y+60}},
    upd(s,dt){a3calm(900);if(heat>.9)heat=.9;M.timer-=dt;const T=s.term;if(T.flash>0)T.flash-=dt;
     if(s.vale.hp<=0){s.vale.st='down';return'Prof. Vale was hurt'}if(T.hp<=0)return'The data was lost';
     const live=s.list.filter(p=>p.st!=='down'&&!p.rm);s.sp-=dt;
     if(M.timer>0&&s.sp<=0&&live.length<Math.round(3*DIFF.eN)){s.sp=R(3.5,5.5);const F=s.F,a=R(-.6,.6)+Math.atan2(F.y-VOLC.y,F.x-VOLC.x),q=nearestLand(F.x+Math.cos(a)*420,F.y+Math.sin(a)*420,200);
      const tg=Math.random()<.5?s.vale:T;s.list.push(xTrack(mkPed(q.x,q.y,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,...IRON,tg,stand:R(120,170),v:R(56,70),xu:a4gunman})))}
     a6labEvents(s,dt);
     if(M.timer<=0){M.timer=0;if(!s.saved){s.saved=1;a6erupt()}if(!live.some(p=>hyp(p.x-s.F.x,p.y-s.F.y)<500))return true}return false},
    txtf(){const full=180*DIFF.time*TIMER_K,f=clamp(1-(M.timer||0)/full,0,1),n=(this.list||[]).filter(p=>p.st!=='down'&&!p.rm).length;
     return(M.timer>0?'Hold the lab · data '+Math.round(f*100)+'%':'Data saved! Clear the last of them')+' · Vale '+Math.max(0,Math.round(this.vale?this.vale.hp:0))+'% · drives '+Math.max(0,Math.round(this.term?this.term.hp/this.term.max*100:0))+'%'+(n?' · '+n+' Iron Crown men':'')},
    done(){if(this.vale){/* Vale and her lab stay put until you've driven off and they're out of sight */const v=this.vale;if(M.xp){const i=M.xp.indexOf(v);if(i>=0)M.xp.splice(i,1)}v.keep=false;A6LING.push({F:this.F,v,T:this.term})}M.a4inf=null;M.a6term=null;M.a6F=null}},
   {k:'talk',lines:[['Vale',"It's all here. Eleven months of readings. Weeks, Dez. Not years. Weeks.",'worried'],['Vale',"The Iron Crown buried it so the ore trains keep running. Whatever they carry for Silas matters more to them than a town.",'angry'],
    ['Dez',"I've got something too. The Halden ledgers. Every boss Silas has been robbing, in his own handwriting."],['Vale',"Then show them. All of them. Before the mountain does it for you.",'']]}]}},

 /* ---------------- 38 · TONY ---------------- */
 {n:'The Books',who:'Tony',C:KGM,pay:4000,g:kgmPt,gn:'Kingsmere',outro:"Tony has the ledgers. Kessler in Marrin Bay is first",
  brief:"Silas has taken Viper Tower and Tony is hiding out at Surfside. Pratt has five checkpoints on the road, and every one of them searches cars. Get the Halden ledgers to Tony without going through a checkpoint, and don't lead the cops to his door.",
  steps:()=>{const k=kgmPt();return[
   {k:'talk',lines:[['Tony',"(on the phone) Halloran. Silas walked into Viper Tower with forty men. I walked out the back with six.",'angry'],['Tony',"(on the phone) I'm at Surfside. Bring me the ledgers and nobody else.",''],
    ['Fred',"(on the radio) Pratt's put checkpoints on the whole coast road. Five of them. They're searching every boot.",'worried'],['Dez',"Then I don't go through them. I go round."]]},
   {k:'car',txt:'Get a car'},
   {k:'fn',enter(s){s.cps=checkPts();M.a6cps=s.cps;s.i=0;s.bi=0;s.seen=0;s.hide=hidePt();bigMsg('THE BOOKS','Go round every checkpoint','#ffc93c',2.4);
     s.trash=a6trashFor(s.cps);M.a6trash=s.trash;for(const cp of s.cps){cp.cars=[];const px=-Math.sin(cp.a),py=Math.cos(cp.a);for(const sd of[-1,1]){const c=mkCar('police',cp.x+px*sd*16,cp.y+py*sd*16,cp.a+PI/2,null);c.keep=true;c.mis=true;c.block=1;cp.cars.push(c)}
      for(const sd of[-1,1]){const q=nearestLand(cp.x-Math.cos(cp.a)*50+px*sd*44,cp.y-Math.sin(cp.a)*50+py*sd*44,120);cp.cop=xTrack(mkPed(q.x,q.y,{npc:true,keep:true,st:'idle',cop:true,a:cp.a+PI}))}}},
    tgt(){const tp=P.car||P;const cp=this.cps&&this.cps[this.i];if(!cp)return this.hide;if(hyp(tp.x-cp.x,tp.y-cp.y)>1100&&this.bi===0)return cp.by[0];return cp.by[Math.min(this.bi,cp.by.length-1)]},
    upd(s,dt){const tp=P.car||P;a6trashUpd(s.trash,dt);for(const cp of s.cps){const d=hyp(tp.x-cp.x,tp.y-cp.y);if(d<85){const v=P.car?Math.abs(P.car.spd||0):0;if(v<70){cp.st=(cp.st||0)+dt;if(cp.st>1.4)return'Pratt\'s men searched the car and found the ledgers';if(!cp.warn){cp.warn=1;toast('Pratt\'s men are walking up to the car. Go!','#ff8a7a')}}if(!cp.smash){cp.smash=1;cp.seen=1;heat=Math.max(heat,2.2);sfx('star');toast('You smashed through a checkpoint! Lose the cops before you go near Tony','#ff8a7a')}}if(d<175&&!cp.seen){cp.seen=1;heat=Math.max(heat,1.1);sfx('star');toast('A checkpoint saw you. Lose the cops before you go near Tony','#ff8a7a')}}
     const cp=s.cps[s.i];if(cp){const b=cp.by[s.bi];if(b&&hyp(tp.x-b.x,tp.y-b.y)<170){s.bi++;if(s.bi>=cp.by.length){s.i++;s.bi=0;if(!cp.seen)toast('Round checkpoint '+s.i+' of 5','#7cfc9a')}}
      else{const e=cp.by[cp.by.length-1],pre=cp.by[0];if(hyp(tp.x-e.x,tp.y-e.y)<200&&hyp(tp.x-cp.x,tp.y-cp.y)>300){s.i++;s.bi=0}else if(s.bi===0&&hyp(tp.x-pre.x,tp.y-pre.y)>hyp(cp.x-pre.x,cp.y-pre.y)+500&&hyp(tp.x-s.hide.x,tp.y-s.hide.y)<hyp(cp.x-s.hide.x,cp.y-s.hide.y)){s.i++;s.bi=0}}}
     const dh=hyp(tp.x-s.hide.x,tp.y-s.hide.y);if(stars()>0&&dh<380)return"Pratt's cops followed you to Tony's hideout";return dh<90&&stars()===0},
    txtf(){const n=Math.min(5,(this.i||0)+1);return(stars()>0?'Lose the cops before you go near Tony':(this.i||0)<5?'Go round checkpoint '+n+' of 5 on the dirt track':'Get the ledgers to Tony at Surfside')+' · stay well clear of the police'},
    done(){M.a6cps=null;M.a6trash=null;for(const cp of this.cps||[])for(const c of cp.cars||[]){c.keep=false;c.mis=false;c.chase=false}}},
   {k:'talk',npc:1,get nx(){return hidePt().x+30},get ny(){return hidePt().y+18},look:LOOKS.Tony,lines:[['Tony',"You came alone. Good.",''],['Tony',"So it's true. Dolly's cut, Rook's club, the miners' wages. He skimmed all of them.",'angry'],
    ['Dez',"Every boss on the Fire Coast is in these books."],['Tony',"Then they need to read them. Start with Bram Kessler in Marrin Bay. Silas's ore runs on Kessler's miners.",''],
    ['Tony',"Kessler won't like you. He doesn't like anybody.",'smirk']]}]}},

 /* ---------------- 39 · KESSLER ---------------- */
 {n:'Iron Crown',who:'Kessler',C:MRB,pay:8000,g:mrbPt,gn:'Mining Row, Marrin Bay',outro:'Kessler wants proof he can touch. Jarrah has an idea',
  brief:"Bram Kessler won't take Silas's ledgers on trust. Break into the Iron Crown offices on Mining Row at night, crack the safe in three tries, and get out along the riverfront with every guard in the building after you. Get seen three times inside and you're caught.",
  start(){nightFall(.95)},
  steps:()=>{const m=mrbPt();return[
   a2talk(m,'Kessler',[['Kessler',"Ledgers. Handwriting. Anyone can write a number in a book, son.",'angry'],['Dez',"Silas skims your miners' wages through the Iron Crown."],
    ['Kessler',"The Iron Crown pays my men every Friday. If it's robbing them, the proof's in the safe on Mining Row.",''],['Kessler',"Bring me that and I'll listen. Get caught and I never met you.",'smirk']]),
   {k:'go',get x(){return officeDoor().x},get y(){return officeDoor().y},r:60,txt:'Get to the back door of the Iron Crown offices',enter(){M.a6F=officeF()}},
   {k:'fn',enter(s){const F=officeF();M.a6F=F;s.F=F;s.safe={x:F.x+F.w/2-40,y:F.y-F.h/2+40};M.a6safe=s.safe;s.spots=0;s.miss=0;s.dial=0;s.ndl=0;s.dir=1;s.win=R(.6,2.4);s.prev=1;
     s.guards=a5guards(F,Math.max(2,Math.round(3*Math.min(1.2,DIFF.eN))),[{...s.safe,r:80},{x:F.x,y:F.y+F.h/2-20,r:70}]);M.a5guards=s.guards;if(P.car){P.car.driver=null;P.car.thr=0;P.car=null}P.x=F.x;P.y=F.y+F.h/2-20;P.vx=P.vy=0;
     bigMsg('THE IRON CROWN','Reach the safe. Three tries at the lock','#c9a0ff',2.4)},
    tgt(){return this.safe},
    upd(s,dt){a3calm(700);heat=0;const tp=P.car||P;if(!inRect(s.F,tp.x,tp.y,60))return'You left the building without the papers';
     if(a5spotted(s.guards,tp,s)){s.spots++;if(s.spots>=3)return'You were caught inside';toast(s.spots===1?'A torch caught you. Two more and the alarm goes':'Seen again. Once more and the alarm goes','#ff8a7a')}
     const at=hyp(P.x-s.safe.x,P.y-s.safe.y)<26;M.a6dial=at?s:null;if(!at){s.prev=1;return false}
     const sp=(1.4+s.dial*.55)*(DIFF.eAcc||1);s.ndl+=s.dir*sp*dt;if(s.ndl>TAU-.2){s.ndl=TAU-.2;s.dir=-1}if(s.ndl<.2){s.ndl=.2;s.dir=1}
     const press=!!(keys.Space||keys.KeyF||mDown);if(press&&!s.prev){const w=.32-s.dial*.05;if(Math.abs(ad(s.ndl,s.win))<w){s.dial++;sfx('pick');toast('Click. Dial '+s.dial+' of 3','#7cfc9a');s.win=R(.6,TAU-.6);if(s.dial>=3)return true}
      else{s.miss++;sfx('fail');if(s.miss>=3)return'The safe locked itself for good';toast('Wrong! '+(3-s.miss)+(3-s.miss===1?' try':' tries')+' left','#ff8a7a')}}
     s.prev=press;return false},
    txtf(){if(M.a6dial)return'Press Space when the needle is in the green · dial '+(this.dial+1)+' of 3 · '+(3-this.miss)+' tries left';return'Get to the safe without being seen'+(this.spots?' · seen '+this.spots+' of 3':'')},
    done(){for(const g of this.guards||[])g.rm=true;M.a5guards=null;M.a6dial=null;M.a6safe=null}},
   {k:'fn',fight:1,time:80,timeFail:'They caught you on Mining Row',enter(s){const F=officeF();sfx('star');bigMsg('ALARM!','Out along the riverfront','#ff5a5a',2.4);s.list=[];
     for(let k=0;k<Math.max(3,Math.round(5*DIFF.eN));k++){const q=nearestLand(F.x+R(-F.w/2+30,F.w/2-30),F.y+R(-F.h/2+30,F.h/2-30),120);s.list.push(xTrack(mkPed(q.x,q.y,{guard:true,armed:true,st:'gchase',keep:true,mis:true,hp:28*DIFF.eHp,...IRON})))}
     M.hostiles=Math.max(1,Math.round(2*DIFF.eN));M.hostT=6;heat=Math.max(heat,1.2)},
    tgt(){return riverPt()},
    upd(s,dt){M.a6F=hyp(P.x-officeF().x,P.y-officeF().y)<900?officeF():null;const r=riverPt(),tp=P.car||P;return hyp(tp.x-r.x,tp.y-r.y)<90},
    txtf(){return'Escape to the riverfront with the papers'},done(){M.hostiles=0;M.a6F=null}},
   {k:'talk',lines:[['Monty',"(on the phone) What's in the safe, mate?"],['Dez',"Wage sheets, and two sets of them. And shipping papers. Every ore train to Goldstone carries 'machine parts' under the ore."],
    ['Kessler',"(on the phone) Paper. Paper lies, Halloran. Show me the cargo.",'angry'],['Jarrah',"(on the radio) Then we stop the train and look. I know a gantry on the Westlander where the line runs straight.",'smirk']]}]}},

 /* ---------------- 40 · JARRAH ---------------- */
 {n:'Ore Train',who:'Jarrah',C:GDS,pay:15000,g:jarrahPt,gn:'the Westlander rail',outro:'Marrin Bay is yours. Kessler is waiting at the Goldstone pit',
  brief:"Silas's cargo rides under the ore on the Westlander. Drop onto the moving train from Jarrah's gantry, or catch it in a car and jump across. Fight along all twenty wagons and reach the engine before the train gets to Goldstone. If you fall off, it's over.",
  steps:()=>{const g=gantryPt();return[
   a2talk(jarrahPt(),'Jarrah',[['Jarrah',"There's the gantry. The ore train comes through flat out, twenty wagons long. Drop onto it as it passes.",''],
    ['Jarrah',"Miss it and there's a car behind the shed. Catch it and jump across. Mind the edges.",'smirk'],['Jarrah',"Silas's men ride the wagons. Get to the engine and pull the brake before Goldstone.",'worried']],
    {done(){const q=nearestLand(jarrahPt().x+40,jarrahPt().y+40,200);const c=mkCar('sports',q.x,q.y,0,null,'#ff7b39');c.keep=true;c.mis=true;(M.refs=M.refs||[]).push(c)}}),
   {k:'fn',fight:1,enter(s){const W=westR();for(const T of TRAINS)if(T.R===W&&!T.mis){T.d=200;T.wait=90}
     const T={R:W,d:GANTRY_D+1700,dir:-1,v:250,kind:'freight',n:20,wait:3,mis:1,ride:1};TRAINS.push(T);M.mtrain=T;s.T=T;s.gold=goldD();bigMsg('THE ORE TRAIN','Get on board','#ffc93c',2.4)},
    tgt(){return M.a6ride?null:P.car?{x:this.T?railAt(westR(),this.T.d+800).x:gantryPt().x,y:this.T?railAt(westR(),this.T.d+800).y:gantryPt().y}:gantryPt()},
    upd(s,dt){const T=s.T;if(T.d<=s.gold)return'The train reached Goldstone';const W=westR();
     if(!P.car&&hyp(P.x-g.x,P.y-g.y)<34){for(const w of trainCars(T)){if(!w||w.loco||w.i<T.n-5)continue;const dx=P.x-w.x,dy=P.y-w.y,ca=Math.cos(w.a),sa=Math.sin(w.a);if(Math.abs(dx*ca+dy*sa)<40){M.a6ride={d:railNear(W,w.x,w.y),v:0};break}}}
     if(P.car&&!M.a6ride){const c=P.car;if(Math.abs(c.spd)>140)for(const w of trainCars(T)){if(!w||w.loco||w.i<T.n-5)continue;if(hyp(c.x-w.x,c.y-w.y)<64){const d=railNear(W,w.x,w.y),q=a6trainPt(d,0),v=clamp((c.x-q.x)*q.px+(c.y-q.y)*q.py,-14,14);c.driver=null;c.thr=0;P.car=null;M.a6ride={d,v};break}}}
     if(M.a6ride){M.a6ride.last=null;sfx('door');bigMsg('ON THE TRAIN','Fight your way to the engine','#ffc93c',2);return true}return false},
    txtf(){return P.car?'Catch the train and pull alongside one of the back wagons to jump across':'Stand on the gantry and drop onto one of the back wagons as they pass'}},
   {k:'fn',fight:1,enter(s){s.T=M.mtrain;s.gold=goldD();s.list=[];const T=s.T,n=Math.max(4,Math.round(6*DIFF.eN));for(let k=0;k<n;k++){const i=3+Math.round(k*(16/Math.max(1,n-1))),d=T.d+i*80+12;
      const p=xTrack(mkPed(0,0,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,...SILAS5,rng:280,xu:a3gunU}));p.rd=d;p.rv=R(-6,6);p.train=1;a6carry(p);s.list.push(p)}},
    tgt(){return this.T?a6trainPt(this.T.d,0):null},
    upd(s,dt){const T=s.T,r=M.a6ride;if(!r)return'You fell off the train';if(T.d<=s.gold)return'The train reached Goldstone';
     const tail=T.d+T.n*80+12+44;if(r.d>tail)return'You fell off the back of the train';
     return r.d-T.d<70},
    txtf(){const T=this.T;if(!T)return'';const km=Math.max(0,(T.d-(this.gold||0))/1000),left=(this.list||[]).filter(p=>p.st!=='down').length;
     return'Run along the wagons to the engine · Goldstone in '+km.toFixed(1)+' km'+(left?' · '+left+" of Silas's men":'')+' · keep to the middle'},
    done(){}},
   /* Eddy's note: the brake's been cut and the line ahead is torn up, so get off before she derails */
   {k:'fn',jump:1,enter(s){const T=M.mtrain;s.T=T;s.gold=goldD();T.v=Math.max(T.v,290);const room=(T.d-s.gold-150)/T.v;s.lim=Math.round(clamp(10*DIFF.time,4,Math.max(4,room)));s.dd=Math.max(s.gold+50,T.d-T.v*s.lim);s.el=0;s.edge=0;
     if(M.a6ride)M.a6ride.v=0;bigMsg('THE BRAKE IS CUT','Run to the edge of the wagon and jump','#ff5a36',2.6);sfx('fail');shake=Math.max(shake||0,6);
     callSay([['Jarrah',"(on the radio) Dez, the line's torn up past the bend! She's coming off the rails. Jump!",'worried']])},
    tgt(){const r=M.a6ride;return r?a6trainPt(r.d,(r.v<0?-1:1)*90):(this.dd!=null?a6trainPt(this.dd,0):null)},
    upd(s,dt){const T=s.T,r=M.a6ride;s.el+=dt;
     if(r){if(Math.abs(r.v)>=12.5)s.edge+=dt;else s.edge=0;
      if(s.edge>.25){const side=r.v<0?-1:1,q=a6trainPt(r.d,side*70),l=nearestLand(q.x,q.y,200);M.a6ride=null;P.x=l.x;P.y=l.y;P.vx=P.vy=0;s.off=1;if(typeof hurt==='function')hurt(4);sfx('crash',.5);shake=Math.max(shake||0,5);
       for(let k=0;k<10;k++)part(P.x,P.y,R(-80,80),R(-80,80),R(.3,.7),R(3,6),'#8a7a60','spark');toast('You jumped clear','#7cfc9a')}}
     else if(!s.off)return'You fell off the train';
     if(T.d<=s.dd||s.el>=s.lim+3){if(M.a6ride)return'You went down with the train';a6derail(T);return true}
     if(T.d<=s.gold)return'The train reached Goldstone';return false},
    txtf(){const left=Math.max(0,Math.ceil((this.lim||0)-(this.el||0)));return M.a6ride?'Jump off! Run to the edge of the wagon · derails in '+left+'s':'Get clear of the tracks'},
    done(){}},
   {k:'talk',lines:[['Dez',"She's off the rails. That was too close."],['Jarrah',"(on the radio) Get in the wreck, wagon twelve. Tell me I'm wrong.",''],
    ['Dez',"Crates spilled everywhere. Rifles, and enough cash to buy a town. Silas's cargo, going out through Goldstone.",'angry'],['Jarrah',"(on the radio) Kessler's men load those wagons. Let's see him call this paper.",'smirk']],
    done(){const r=M.a6ride;M.a6ride=null;if(r){const q=a6trainPt(r.d,r.v>=0?60:-60),l=nearestLand(q.x,q.y,200);P.x=l.x;P.y=l.y;P.vx=P.vy=0}}}]}},

 /* ---------------- 41 · KESSLER ---------------- */
 {n:'The Pit',who:'Kessler',C:GDS,pay:10000,g:()=>a6node(GDS.x0+400,GDS.y0+200,800),gn:'Goldstone',outro:'Kessler and the miners turn on Silas',
  brief:"Kessler saw the crates, and he's running. Play as Monty. Chase him round the rim of the Goldstone open pit in a giant mine truck that brakes slowly. The edges crumble, so watch for the cracks. Batter his ute until it stops. If the truck goes over, or Kessler gets away, it's over.",
  start(){a6asMonty()},
  steps:()=>{const C=pitC(),gp=a6node(GDS.x0+400,GDS.y0+200,800);return[
   {k:'talk',npc:1,nx:gp.x+30,ny:gp.y+18,look:LOOKS.Kessler,lines:[['Kessler',"Rifles. In my wagons. Loaded by my men.",'angry'],['Monty',"So you didn't know. Or you didn't want to know.",''],
    ['Kessler',"Silas IS the Iron Crown. If I turn on him, he buries Goldstone. I'm sorry, lads.",'worried'],['Dez',"He's legging it for the pit road!"],['Monty',"Then I'll take the big one.",'smirk']]},
   {k:'car',ref:1,txt:'Get in the mine truck',enter(){const a=Math.atan2(gp.y-C.y,gp.x-C.x),q=nearestLand(C.x+Math.cos(a)*(C.ro+60),C.y+Math.sin(a)*(C.ro+60),300);M.ref=spawnCarRef('truck',q,a+PI/2,'#f2c12e');M.ref.hp=M.ref.max=420;M.act.refName='the mine truck';M.a6pit=C}},
   {k:'fn',ref:1,hold:1,time:180,enter(s){const C2=pitC();M.a6pit=C2;s.C=C2;s.L=pitLoop();s.segs=[];for(let k=0;k<12;k++)s.segs.push({a0:k/12*TAU,st:0,t:0});M.a6segs=s.segs;s.cr=4;s.pv=0;
     const st=s.L[0];const k=mkCar('ute',st.x,st.y,Math.atan2(s.L[1].y-st.y,s.L[1].x-st.x),'kess','#5a4a3a');k.keep=true;k.mis=true;k.hp=k.max=150;k.ai=null;k.pi=1;s.hitT=-9;s.kc=k;(M.refs=M.refs||[]).push(k);M.a6kess=k;
     bigMsg('THE PIT','Batter Kessler\'s ute. Stay off the cracks','#ffc93c',2.6)},
    tgt(){return this.kc?{x:this.kc.x,y:this.kc.y}:null},
    upd(s,dt){M.timer-=dt;if(M.timer<=0)return'Kessler escaped the pit';const c=M.ref,C2=s.C,k=s.kc;if(!c||c.dead)return'The mine truck was wrecked';
     if(!k.stopped){const L=s.L,w=L[k.pi%L.length];if(hyp(w.x-k.x,w.y-k.y)<120)k.pi=(k.pi+1)%L.length;
      const aw=Math.atan2(w.y-k.y,w.x-k.x),sp=TY.ute.max*.48*DIFF.race,bl=Math.min(1,dt*2.2);k.a+=ad(k.a,aw)*Math.min(1,dt*4);k.vx+=(Math.cos(k.a)*sp-k.vx)*bl;k.vy+=(Math.sin(k.a)*sp-k.vy)*bl;k.thr=0;k.steer=0;k.hand=false;
      if(P.car===c&&hyp(c.x-k.x,c.y-k.y)<62&&GT-s.hitT>.45){const rel=hyp(c.vx-k.vx,c.vy-k.vy);if(rel>35){s.hitT=GT;k.hp-=16+rel*.12;sfx('crash',1);shake=Math.max(shake||0,6);for(let q=0;q<8;q++)part((c.x+k.x)/2,(c.y+k.y)/2,R(-120,120),R(-120,120),R(.2,.5),R(3,6),'#ffd166','spark')}}
      if(k.hp<=k.max*.5||k.dead){k.stopped=1;k.ai=null;k.thr=0;k.driver=null;bigMsg('HE\'S STOPPED','Kessler is done running','#7cfc9a',2)}}
     else{k.thr=0;k.steer=0;k.hand=true}
     if(P.car===c){const fx=Math.cos(c.a),fy=Math.sin(c.a),fv=c.vx*fx+c.vy*fy;if((keys.KeyS||keys.ArrowDown)&&s.pv>30&&fv<s.pv-110*dt){const nv=s.pv-110*dt,rx=-fy,ry=fx,vr=c.vx*rx+c.vy*ry;c.vx=fx*nv+rx*vr;c.vy=fy*nv+ry*vr}s.pv=c.vx*fx+c.vy*fy}
     const tp=P.car||P,d=hyp(tp.x-C2.x,tp.y-C2.y),a=(Math.atan2(tp.y-C2.y,tp.x-C2.x)+TAU)%TAU;
     if(d<C2.r)return P.car?'The truck went over the edge':'You fell into the pit';
     for(const g of s.segs){const da=Math.abs(ad(a,g.a0+TAU/24));if(g.st===2&&da<TAU/24&&d<C2.rr-60)return P.car?'The edge gave way under the truck':'The edge gave way'}
     s.cr-=dt;if(s.cr<=0){s.cr=R(4,6.5);const ahead=(a-.9+TAU)%TAU;let b=null,bd=9;for(const g of s.segs){if(g.st)continue;const x=Math.abs(ad(ahead,g.a0+TAU/24));if(x<bd){bd=x;b=g}}if(b){b.st=1;b.t=2.6}}
     for(const g of s.segs)if(g.st===1){g.t-=dt;if(g.t<=0){g.st=2;sfx('crash',vol(C2.x+Math.cos(g.a0)*C2.rr,C2.y+Math.sin(g.a0)*C2.rr));for(let q=0;q<10;q++){const aa=g.a0+R(0,TAU/12),rr=R(C2.r,C2.rr);part(C2.x+Math.cos(aa)*rr,C2.y+Math.sin(aa)*rr,R(-40,40),R(-40,40),R(.6,1.2),R(8,14),'#a0703a','dust')}}}
     if(d>C2.ro+700)return'Kessler escaped the pit';
     return!!k.stopped&&hyp(tp.x-k.x,tp.y-k.y)<260},
    txtf(){const k=this.kc;return k&&k.stopped?'Pull up next to Kessler':'Ram Kessler\'s ute until it stops · ute '+Math.max(0,Math.round(k?k.hp/k.max*100:0))+'% · stay off the cracked edges · the truck brakes slowly'},
    done(){M.a6segs=null;M.a6kess=null}},
   {k:'talk',lines:[['Kessler',"Alright! Alright. Enough. You'll have the whole pit down on us.",'worried'],['Monty',"Silas skims your wages and ships his guns in your wagons. And you're scared of him?",''],
    ['Kessler',"Not any more. Ten years he's been robbing my lads. The miners are yours. All of Marrin Bay.",'angry'],['Kessler',"Croc Duarte up at Kestrel Point builds Silas's boats. Go and see her. Bring a life jacket.",'smirk']],done(){M.a6pit=null}}]}},

 /* ---------------- 42 · CROC ---------------- */
 {n:'Croc Country',who:'Croc',C:KSP,pay:6000,g:docksPt,gn:'the Mangrove Docks, Kestrel',outro:'Airboats are yours at the Mangrove Docks',
  brief:"Lena 'Croc' Duarte builds fast boats for Silas. Win her crew's night airboat race to get her attention. No lights and no checkpoint markers: follow Croc's orange buoys out to the Kestrel Head Light and back. Crocs will knock you off course. Fall in, or finish outside the top two, and you lose.",
  start(){nightFall(.97)},
  steps:()=>{const d=docksPt();return[
   a2talk(d,'Croc',[['Croc',"So you're the one who rolled Kessler. He rang me, crying.",'smirk'],['Dez',"Silas has you building him boats."],
    ['Croc',"A seaplane and three fast boats, so he can run when the mountain goes. He's paid me in promises for ten years.",'angry'],
    ['Croc',"You want to talk? Beat my crew. Out to the Kestrel Head Light and back, in the dark. Follow my orange buoys. Top two and I'll listen.",''],['Croc',"And don't fall in. The crocs here are bigger than the boats.",'smirk']]),
   {k:'car',ref:1,txt:'Get in the airboat',enter(){const q=nearestWater(d.x,d.y-60,600);M.ref=spawnCarRef('jetboat',q,-PI/2,'#3a5a40');M.act.refName='the airboat'}},
   {k:'fn',ref:1,enter(s){const L=crocCourse();s.L=L;M.a6buoys=L;s.bi=1;M.a6bi=1;M.a6night=1;s.fin=[];s.crocs=[];M.a6crocs=s.crocs;s.cs=4;s.out=0;
     const st=L[0],a=Math.atan2(L[1].y-st.y,L[1].x-st.x),px=-Math.sin(a),py=Math.cos(a);s.racers=[];const sp=[.8,.74,.68];
     if(P.car){P.car.x=st.x;P.car.y=st.y;P.car.a=a;P.car.vx=P.car.vy=0}
     for(let k=0;k<3;k++){const q=nearestWater(st.x+px*(k+1)*36*(k%2?-1:1)-Math.cos(a)*30,st.y+py*(k+1)*36*(k%2?-1:1)-Math.sin(a)*30,200);const c=a3boat('jetboat',q,a,k?'#6a6a40':'#2f6b3a',{});c.slowMul=sp[k]*DIFF.race;c.racer=1;c.nm=k?'Croc\'s crew':'Croc';c.pi=1;c.wait=2.5;s.racers.push(c)}
     M.a6racers=s.racers;bigMsg('CROC COUNTRY','Follow the orange buoys. Top two','#ff9f1c',2.6)},
    tgt(){return null},
    upd(s,dt){const c=P.car;if(!c||c!==M.ref){s.out+=dt;if(!P.car&&inWaterAt(P.x,P.y))return'You fell in';if(s.out>5)return'You left the airboat';}else s.out=0;
     for(const r of s.racers){if(r.dead||r.fin)continue;if(r.wait>0){r.wait-=dt;r.thr=0;if(r.ai)r.ai.wt=0;continue}if(a3follow(r,s.L)&&!r.fin){r.fin=1;s.fin.push(r)}}
     const tp=P.car||P,b=s.L[s.bi];if(b&&hyp(tp.x-b.x,tp.y-b.y)<130){s.bi++;M.a6bi=s.bi;sfx('blip')}
     if(s.bi>=s.L.length){const pos=s.fin.length+1;if(pos>2)return'You finished '+['1st','2nd','3rd','4th'][pos-1]+'. Outside the top two';return true}
     if(s.fin.length>=2)return'Two boats beat you home. Outside the top two';
     s.cs-=dt;if(s.cs<=0&&c){s.cs=R(2.2,3.6)/Math.max(.7,DIFF.eN);const nb=s.L[Math.min(s.L.length-1,s.bi)],a=Math.atan2(nb.y-tp.y,nb.x-tp.x),dd=R(260,420);const off=R(45,110)*(Math.random()<.5?-1:1),q={x:tp.x+Math.cos(a)*dd-Math.sin(a)*off,y:tp.y+Math.sin(a)*dd+Math.cos(a)*off};if(inWaterAt(q.x,q.y))s.crocs.push({x:q.x,y:q.y,t:0,life:5,a:R(0,TAU)})}
     for(const k of s.crocs){k.t+=dt;if(k.hit||k.t<.6)continue;for(const q of[c,...s.racers]){if(!q||q.dead||hyp(q.x-k.x,q.y-k.y)>34)continue;k.hit=1;const a=Math.atan2(q.y-k.y,q.x-k.x);q.vx+=Math.cos(a)*240;q.vy+=Math.sin(a)*240;q.a+=R(-.7,.7);
       if(q===c){q.hp-=10*DIFF.dmg;shake=Math.max(shake,10);sfx('crash');toast('Croc!','#ff8a7a')}break}}
     for(let i=s.crocs.length-1;i>=0;i--)if(s.crocs[i].t>s.crocs[i].life||s.crocs[i].hit&&s.crocs[i].t>s.crocs[i].life*.5)s.crocs.splice(i,1);
     return false},
    txtf(){const n=Math.min((this.bi||1),(this.L||[]).length-1),pos=(()=>{if(!this.racers)return'';const me=this.bi;let ahead=this.fin?this.fin.length:0;for(const r of this.racers)if(!r.fin&&!r.dead&&(r.pi||0)>me)ahead++;return['1st','2nd','3rd','4th'][Math.min(3,ahead)]})();
     return(P.car!==M.ref?'Get back in the airboat!':'Follow Croc\'s orange buoys · buoy '+n+' of '+((this.L||[]).length-1))+' · '+pos},
    done(){M.a6buoys=null;M.a6night=0;M.a6crocs=null;M.a6racers=null}},
   {k:'talk',lines:[['Croc',"Nobody beats my crew in the dark. Nobody.",'angry'],['Croc',"...Fine. Ten years of promises from Silas, and you show up and beat me on my own water.",'smirk'],
    ['Croc',"His seaplane's parked at the old airfield. Fuelled and waiting for the day the mountain goes.",''],['Fred',"(on the radio) A seaplane? Dez. I can fly a seaplane.",'smirk'],['Croc',"Then come and take it. There's a monsoon coming tomorrow night. Perfect weather for thieves.",'smirk']]}]}},

 /* ---------------- 43 · CROC ---------------- */
 {n:'Monsoon',who:'Croc',C:KSP,pay:12000,g:airGate,gn:'Kestrel Old Airfield',outro:'Kestrel Point is yours. Seaplanes wait at the old airfield',
  brief:"Play as Monty. Get Fred across the old airfield to Silas's seaplane through a monsoon, with Silas's pilots shooting. Then Fred flies and you shoot down three of Silas's planes from the open door. If the seaplane goes down, or Fred is hit, it's over.",
  start(){a6asMonty();nightFall(.93);WX.state='storm';WX.target=1;WX.t=420},
  steps:()=>{const gt=airGate();return[
   a2talk(gt,'Croc',[['Croc',"Seaplane's at the far end of the strip. Silas's pilots sleep in the hangar. They don't sleep much.",''],['Fred',"Get me to the cockpit and I'll get us up. You keep them off us.",'smirk'],
    ['Monty',"In this weather?"],['Fred',"Especially in this weather. They won't see us coming.",'']]),
   {k:'fn',fight:1,enter(s){const F=airF();M.a6F=F;s.F=F;s.pl=planePt();M.a6plane=s.pl;s.fred=xTrack(mkPed(gt.x+20,gt.y+10,{npc:true,keep:true,shopkeep:1,kname:'FRED',st:'idle',...LOOKS.Fred,xu:a6follow}));s.fred.hp=100;M.a4inf=s.fred;
     s.list=[];const n=Math.max(3,Math.round(5*DIFF.eN));for(let k=0;k<n;k++){const x=F.x-F.w/2+120+k*(F.w-200)/Math.max(1,n-1),q=nearestLand(x,F.y+(k%2?-90:90),120);s.list.push(xTrack(mkPed(q.x,q.y,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,...SILAS5,tg:s.fred,stand:R(150,200),v:R(50,64),xu:a4gunman})))}
     M.a6flashT=2;bigMsg('MONSOON','Get Fred to the seaplane','#9fd0ff',2.4)},
    tgt(){let b=null,bd=1e9;for(const p of this.list||[]){if(p.st==='down'||p.rm)continue;const d=hyp(p.x-P.x,p.y-P.y);if(d<bd&&d<420){bd=d;b={x:p.x,y:p.y}}}return b||this.pl},
    upd(s,dt){a3calm(800);if(heat>.9)heat=.9;if(s.fred.hp<=0){s.fred.st='down';return'Fred was hit'}const live=s.list.filter(p=>p.st!=='down'&&!p.rm);
     return hyp(P.x-s.pl.x,P.y-s.pl.y)<60&&hyp(s.fred.x-s.pl.x,s.fred.y-s.pl.y)<90&&!live.some(p=>hyp(p.x-s.pl.x,p.y-s.pl.y)<350)},
    txtf(){const n=(this.list||[]).filter(p=>p.st!=='down'&&!p.rm).length;return'Get Fred to the seaplane · Fred '+Math.max(0,Math.round(this.fred?this.fred.hp:0))+'%'+(n?' · '+n+" of Silas's pilots":'')},
    done(){if(this.fred)this.fred.rm=true;M.a4inf=null}},
   {k:'fn',fight:1,enter(s){const pl=planePt();M.a6F=null;if(P.car){P.car.driver=null;P.car=null}const c=mkCar('heli',pl.x,pl.y,0,'player','#f4f4f4');c.keep=true;c.mis=true;c.hp=c.max=Math.round(260/DIFF.dmg);c.alt=0;P.car=c;s.c=c;M.a6sea=c;
     const ctr=nearestWater(pl.x,pl.y-1500,1200);s.cx=ctr.x;s.cy=ctr.y-300;s.ang=Math.atan2(pl.y-s.cy,pl.x-s.cx);s.rad=hyp(pl.x-s.cx,pl.y-s.cy);s.rise=0;
     P.own[2]=1;P.ammo[2]=Math.max(P.ammo[2]||0,240);P.w=2;s.foes=[];s.made=0;s.sp=4;s.down=0;M.a6foes=s.foes;bigMsg('UP AND AWAY','Shoot down three of Silas\'s planes. Aim with the mouse','#9fd0ff',2.6)},
    tgt(){let b=null;for(const q of this.foes||[])if(!q.dead){b={x:q.x,y:q.y};break}return b},
    upd(s,dt){const c=s.c;if(!c||c.dead||c.hp<=0){return'The seaplane went down'}if(P.car!==c){P.car=c;c.driver='player'}
     s.rise=Math.min(1,s.rise+dt*.4);s.rad=lerp(s.rad,900,Math.min(1,dt*.3));s.ang+=dt*(260/s.rad);const x=s.cx+Math.cos(s.ang)*s.rad,y=s.cy+Math.sin(s.ang)*s.rad;
     c.vx=(x-c.x)/Math.max(dt,.001);c.vy=(y-c.y)/Math.max(dt,.001);c.x=x;c.y=y;c.a=s.ang+PI/2;c.alt=Math.max(c.alt,s.rise);c.landing=false;c.exitAfter=false;c.steer=0;c.thr=0;
     s.sp-=dt;const live=s.foes.filter(q=>!q.dead);if(s.made<3&&s.sp<=0&&live.length<2){s.made++;s.sp=R(5,8);const a=s.ang+R(2,4),q=mkCar('heli',c.x+Math.cos(a)*900,c.y+Math.sin(a)*900,0,null,'#2b2d42');q.keep=true;q.mis=true;q.alt=1;q.hp=q.max=110*DIFF.eHp;q.oa=R(0,TAU);q.or=R(240,340);q.gcd=R(1.5,2.5);s.foes.push(q);toast("One of Silas's planes is on your tail",'#ff8a7a')}
     for(const q of s.foes){if((q.dead||q.hp<=0)&&!q.cnt){q.cnt=1;if(!q.dead)ignite(q);s.down++;boom(q.x,q.y);shake=Math.max(shake,12);sfx('boom');toast('Plane down! '+s.down+' of 3','#7cfc9a')}if(q.dead)continue;q.oa+=dt*.55;const tx=c.x+Math.cos(q.oa)*q.or,ty=c.y+Math.sin(q.oa)*q.or,dx=tx-q.x,dy=ty-q.y,dd=hyp(dx,dy),v=Math.min(dd*2,420);
      if(q.fx===undefined){q.fx=q.x;q.fy=q.y}q.vx=dd?dx/dd*v:0;q.vy=dd?dy/dd*v:0;q.fx+=q.vx*dt;q.fy+=q.vy*dt;q.x=q.fx;q.y=q.fy;q.alt=1;q.a=Math.atan2(c.y-q.y,c.x-q.x);q.thr=0;q.steer=0;
      q.gcd-=dt;if(q.gcd<=0&&hyp(c.x-q.x,c.y-q.y)<520){q.gcd=R(1.4,2.2)/DIFF.eAcc;const a=q.a;fire(q.x+Math.cos(a)*34,q.y+Math.sin(a)*34,a,.1,7,'g');sfx('shot',.5)}
}
     M.a6flashT=(M.a6flashT||0)-dt;if(M.a6flashT<=0){M.a6flashT=R(3,7);M.a6flash=.3;sfx('crash',.4)}
     return s.down>=3},
    txtf(){return'Shoot down Silas\'s planes from the door · '+(this.down||0)+' of 3 · seaplane '+Math.max(0,Math.round(this.c?this.c.hp/this.c.max*100:0))+'%'},
    done(){const c=this.c;for(const q of this.foes||[]){const k=cars.indexOf(q);if(k>=0)cars.splice(k,1)}M.a6foes=null;M.a6sea=null;if(c){if(P.car===c)P.car=null;const k=cars.indexOf(c);if(k>=0)cars.splice(k,1)}const q=nearestLand(docksPt().x,docksPt().y,300);P.x=q.x;P.y=q.y;P.vx=P.vy=0}},
   {k:'talk',lines:[['Fred',"Down on the water, sweet as. That's Silas's escape plan parked at Croc's dock.",'smirk'],['Croc',"You two are the maddest people I've ever met. I love it.",'smirk'],
    ['Croc',"My boats, my docks, my crew. Kestrel Point is with you. Silas can swim.",''],['Monty',"Hollis wants every boss in one room. Opal Hollow, tomorrow night.",''],['Croc',"I'll be there. I'll bring my own chair.",'smirk']]}]}},

 /* ---------------- 44 · HOLLIS ---------------- */
 {n:'Show the Books',who:'Hollis',C:OPH,pay:8000,g:ophPt,gn:'Opal Hollow',outro:'The crews are with you',
  brief:"Every boss on the Fire Coast is coming to Hollis's table down the old shaft to read the ledgers. Their crews are edgy, and Silas has men hiding among them. Stand close to a crew member for a moment to check them, and find Silas's men before they shoot. Check the wrong people, or start shooting at nothing, and a fight breaks out.",
  start(){nightFall(.92)},
  steps:()=>{const o=ophPt();return[
   a2talk(o,'Hollis',[['Hollis',"Dolly, Rook, Ashby, Cutter, Kessler, and now Croc. All in one room. I never thought I'd see it.",''],
    ['Hollis',"Silas will have ears down there. His men dress like anyone's crew. Watch who keeps looking at the table.",'worried'],
    ['Hollis',"Check a man by standing close. Pick on the wrong ones and their bosses take it badly.",''],['Dez',"And if I find one?"],['Hollis',"Then you'd better be quicker than him.",'smirk']]),
   {k:'go',get x(){return vaultDoor().x},get y(){return vaultDoor().y},r:60,txt:'Go down the old shaft to the bosses\' table',enter(){M.a6F=vaultF()}},
   {k:'fn',fight:1,enter(s){const F=vaultF();M.a6F=F;s.F=F;const tb={x:F.x,y:F.y-30};s.tb=tb;M.a6table=tb;if(P.car){P.car.driver=null;P.car=null}P.x=F.x;P.y=F.y+F.h/2-24;P.vx=P.vy=0;
     const bosses=['Dolly','Rook','Ashby','Cutter','Kessler','Croc'];s.boss=bosses.map((n,i)=>{const a=i/6*TAU,q={x:tb.x+Math.cos(a)*78,y:tb.y+Math.sin(a)*44};return xTrack(mkPed(q.x,q.y,{npc:true,keep:true,shopkeep:1,kname:n.toUpperCase(),st:'idle',seated:1,...LOOKS[n],a:Math.atan2(tb.y-q.y,tb.x-q.x)}))});
     const N=Math.max(8,Math.round(10*Math.min(1.1,DIFF.eN)));s.crew=[];const shirts=['#7a1530','#3a1530','#6a8a5a','#2a2420','#c46a1a','#3a5a40','#4a4a52','#5a3a2a'];
     for(let k=0;k<N;k++){let q;for(let t=0;t<30;t++){q={x:F.x+R(-F.w/2+30,F.w/2-30),y:F.y+R(-F.h/2+30,F.h/2-40)};if(hyp(q.x-tb.x,(q.y-tb.y)*1.6)>150)break}
      const p=xTrack(mkPed(q.x,q.y,{npc:true,keep:true,st:'walk',shirt:shirts[k%shirts.length],hair:pick(['#111','#3b2416','#5a4a3a','#bbb']),F,tx:q.x,ty:q.y,pause:R(0,3),v:R(24,34),xu:a6crewU}));p.tb=tb;s.crew.push(p)}
     const idx=s.crew.map((p,i)=>i).sort(()=>Math.random()-.5).slice(0,3);s.moles=idx.map((i,j)=>{const p=s.crew[i];p.mole=1;p.draw=(52+j*20+R(0,8))*DIFF.time;return p});
     s.tension=0;s.chk=null;s.p=0;s.am=a6ammo();M.a6tension=0;bigMsg('THE BOSSES\' TABLE','Find Silas\'s men before they shoot','#c9a0ff',2.6)},
    tgt(){for(const m of this.moles||[])if(m.out&&m.st!=='down')return{x:m.x,y:m.y};return null},
    upd(s,dt){a3calm(500);heat=0;const am=a6ammo(),fired=am<s.am;s.am=am;const outLive=s.moles.filter(m=>m.out&&m.st!=='down');
     if(fired&&!outLive.length){s.tension+=25;toast('Shots at nothing! The bosses are on their feet','#ff8a7a')}
     s.tension=Math.max(0,s.tension-dt*1.2);M.a6tension=s.tension;if(s.tension>=100)return'A fight broke out at the table';
     for(const m of s.moles){if(m.out)continue;m.draw-=dt;if(m.draw<=0){const b=s.boss[(Math.random()*s.boss.length)|0];for(let k=0;k<4;k++)part(lerp(m.x,b.x,k/4),lerp(m.y,b.y,k/4),0,0,.1,1.5,'#ffe08a','spark');sfx('shot');b.st='down';return"Silas's man shot "+b.name+'. The table blew apart'}}
     const still=!P.car&&hyp(P.vx||0,P.vy||0)<40;let near=null,nd=26;for(const p of s.crew){if(p.checked||p.st==='down')continue;const d=hyp(p.x-P.x,p.y-P.y);if(d<nd){nd=d;near=p}}
     if(near&&still){if(s.chk!==near){s.chk=near;s.p=0}s.p+=dt;near.pause=Math.max(near.pause||0,.3);if(s.p>=1.4){near.checked=1;s.p=0;s.chk=null;
       if(near.mole){near.out=1;near.npc=false;near.gang=true;near.armed=true;near.mis=true;near.st='gchase';near.hp=30*DIFF.eHp;near.xu=null;near.band='#d7263d';say(near,'For Silas!','#ff5a5a');sfx('star');toast("One of Silas's men! Take him down",'#ff5a5a')}
       else{s.tension+=16;say(near,pick(['Oi! Back off.','Do I know you?','Hands off, mate.']),'#ffe08a');toast('Wrong one. The room is getting tense','#ffc93c')}}}
     else if(!near){s.chk=null;s.p=0}
     return s.moles.every(m=>m.out&&(m.st==='down'||m.rm))},
    txtf(){const n=(this.moles||[]).filter(m=>!(m.out&&m.st==='down')).length;return(this.p>0?'Checking...':'Stand close to a crew member to check them')+" · Silas's men left "+n+' · tension '+Math.round(this.tension||0)+'%'},
    done(){for(const p of(this.crew||[]))p.rm=true;M.a6tension=null;a6meetScene(this.tb,this.boss)}},
   {k:'talk',done(){a6meetEnd()},lines:[['Vale',"(on the phone) Dez, it's Vale. Every seismograph in the observatory just went off the scale.",'worried'],['Vale',"(on the phone) Not weeks. Days. Maybe less. Mount Caldor is going to blow.",'worried'],
    ['Dolly',"Silas robbed every one of us, and now he means to run while the mountain burns.",'angry'],['Kessler',"My miners are with you.",''],['Croc',"My boats too.",'smirk'],['Rook',"I warned you he'd come for Port Solano. Now we come for him.",''],
    ['Hollis',"The crews are yours, Dez. Every one of them.",''],['Dez',"Then we finish this before the mountain does."]]}]}}
);
/* crew at the bosses' table: they mill about; Silas's men keep glancing at the table */
function a6crewU(p,dt){if(p.st==='down')return;if(p.out)return;a3wander(p,dt);if(p.mole&&(p.pause>0||Math.sin(GT*1.7+p.x)>.2)){p.a+=ad(p.a,Math.atan2(p.tb.y-p.y,p.tb.x-p.x))*Math.min(1,dt*3)}}

/* Eddy's note: a simple closing shot of everyone at the bosses' table, all in frame */
function a6meetScene(tb,boss){if(!tb)return;const keep=(boss||[]).filter(p=>p&&!p.rm);for(const p of keep){p.st='idle';p.seated=1;p.vx=p.vy=0;p.a=Math.atan2(tb.y-p.y,tb.x-p.x)}
 const h=xTrack(mkPed(tb.x,tb.y-70,{npc:true,keep:true,shopkeep:1,kname:'HOLLIS',st:'idle',seated:1,...LOOKS.Hollis,a:PI/2}));
 if(P.car){P.car.driver=null;P.car=null}P.x=tb.x;P.y=tb.y+70;P.vx=P.vy=0;P.a=-PI/2;
 M.a6meet={x:tb.x,y:tb.y,w:260,h:230,peds:keep.concat([h]),t:GT}}
function a6meetEnd(){const m=M.a6meet;if(m)for(const p of m.peds)p.rm=true;M.a6meet=null;M.a6table=null;M.a6F=null}

/* the ore train leaves the rails: it stops dead, wagons burn and smoke */
function a6derail(T){if(!T||T.derailed)return;T.derailed=1;T.v=0;M.a6stop=1;shake=Math.max(shake||0,16);sfx('boom');
 try{const cs=trainCars(T);for(let i=0;i<cs.length;i++){const w=cs[i];if(!w)continue;if(i===0||i===3)try{boom(w.x,w.y)}catch(e){}if(i<6||i%4===0){for(let k=0;k<14;k++)part(w.x+R(-20,20),w.y+R(-20,20),R(-120,120),R(-120,120),R(.5,1.3),R(5,10),pick(['#ffd23f','#ff8a2b','#5a5048']),k<8?'fire':'spark')}}}catch(e){}
 bigMsg('DERAILED','The ore train is off the rails','#ff9f1c',2.2)}

/* ---------- Dec 16 notes from Eddy's tracker ---------- */
/* Buried Reports: tremors, lava pools, an Iron Crown ute up the road, trucks of men at the lab, an eruption at the end */
const A6LING=[];
function a6volcExtra(s,dt,tp){const L=s.L;let i=0,bd=1e9;for(let k=0;k<L.length;k++){const d=hyp(L[k].x-tp.x,L[k].y-tp.y);if(d<bd){bd=d;i=k}}
 s.tq-=dt;if(s.tq<=0){s.tq=R(13,18);shake=Math.max(shake||0,16);sfx('crash',.8);toast('TREMOR! Rocks coming down ahead','#ff8a5a');
  for(let n=0;n<3;n++){const q=L[Math.min(L.length-1,i+2+n)];s.rocks.push({x:q.x+R(-90,90),y:q.y+R(-90,90),t:1.1+n*.35,T:1.1+n*.35,r:38,lava:n%2===0})}}
 for(let j=s.lava.length-1;j>=0;j--){const l=s.lava[j];l.t-=dt;if(l.t<=0){s.lava.splice(j,1);continue}
  for(const q of cars){if(q.dead||hyp(q.x-l.x,q.y-l.y)>l.r)continue;q.hp-=(q===M.ref?4*DIFF.dmg:30)*dt;if(q.hp<=0&&!q.dead)ignite(q)}
  if(!P.car&&hyp(P.x-l.x,P.y-l.y)<l.r)hurt(20*dt,false);if(Math.random()<dt*5)part(l.x+R(-.6,.6)*l.r,l.y+R(-.6,.6)*l.r,R(-10,10),R(-40,-15),R(.4,.9),R(2,4),'#ff8a3a','spark')}
 if(!s.chased&&P.car===M.ref&&i>L.length*.4){s.chased=1;const b=L[Math.max(0,i-5)],q=nearestLand(b.x,b.y,200),a=Math.atan2(tp.y-q.y,tp.x-q.x);
  const c=mkCar('ute',q.x,q.y,a,'iron','#2a2a30');c.keep=true;c.mis=true;c.hp=c.max=Math.round(130*(DIFF.eHp||1));c.ai=null;s.ch=c;(M.refs=M.refs||[]).push(c);
  toast('An Iron Crown ute is coming up behind you! Shake it or shoot it','#ff8a7a');sfx('star')}
 const c=s.ch,r=M.ref;if(c&&r&&!c.dead&&!c.gaveUp){const d=hyp(r.x-c.x,r.y-c.y);
  if(c.hp<c.max*.35||s.rams>=4){c.gaveUp=1;c.driver=null;c.thr=0;c.hand=true;toast('The Iron Crown ute has given up','#7cfc9a')}
  else{const lead=Math.min(.6,d/400),tx=r.x+r.vx*lead,ty=r.y+r.vy*lead,aw=Math.atan2(ty-c.y,tx-c.x),sp=TY.ute.max*(d>500?.85:.62)*(DIFF.race||1),bl=Math.min(1,dt*2);
   c.a+=ad(c.a,aw)*Math.min(1,dt*3.5);c.vx+=(Math.cos(c.a)*sp-c.vx)*bl;c.vy+=(Math.sin(c.a)*sp-c.vy)*bl;c.thr=0;c.steer=0;c.hand=false;
   if(d<56&&GT-s.ramT>1.6){s.ramT=GT;s.rams++;r.hp-=5*DIFF.dmg;const nx=(r.x-c.x)/(d||1),ny=(r.y-c.y)/(d||1);r.vx+=nx*90;r.vy+=ny*90;c.vx*=.4;c.vy*=.4;sfx('crash',1);shake=Math.max(shake||0,9);
    for(let k=0;k<8;k++)part((c.x+r.x)/2,(c.y+r.y)/2,R(-120,120),R(-120,120),R(.2,.5),R(3,6),'#ffd166','spark')}}}}
function a6labEvents(s,dt){s.el+=dt;const F=s.F,ev=[[30,'quake'],[55,'truck'],[95,'quake'],[115,'truck'],[150,'quake']];
 while(s.ev<ev.length&&s.el>=ev[s.ev][0]&&M.timer>0){const e=ev[s.ev++][1];
  if(e==='quake'){shake=Math.max(shake||0,18);sfx('crash',.9);for(let k=0;k<30;k++)part(F.x+R(-.5,.5)*F.w,F.y+R(-.5,.5)*F.h,R(-20,20),R(10,40),R(1,2),R(2,4),'#8a8580','dust');
   callSay([['Vale',pick(["That's a big one! Keep them off me!","The whole lab is shaking. Hurry!","Another tremor. The drives are still copying!"]),'worried']],0)}
  else{const a=R(-.5,.5)+Math.atan2(F.y-VOLC.y,F.x-VOLC.x),q=nearestLand(F.x+Math.cos(a)*460,F.y+Math.sin(a)*460,220);const t=mkCar('truck',q.x,q.y,a+PI,null,'#3a3a40');t.keep=true;t.mis=true;(M.refs=M.refs||[]).push(t);
   for(let k=0;k<Math.max(2,Math.round(3*DIFF.eN));k++){const m=nearestLand(q.x+R(-40,40),q.y+R(-40,40),80),tg=Math.random()<.5?s.vale:s.term;
    s.list.push(xTrack(mkPed(m.x,m.y,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,...IRON,tg,stand:R(120,170),v:R(56,70),xu:a4gunman})))}
   toast('An Iron Crown truck just pulled up outside!','#ff8a7a');sfx('star')}}}
function a6erupt(){shake=Math.max(shake||0,22);sfx('crash',1);bigMsg('DATA SAVED','Mount Caldor just roared. Clear the last of them','#7cfc9a',2.6);
 for(let k=0;k<60;k++)part(cam.x+R(-600,600),cam.y+R(-450,450),R(-30,30),R(20,70),R(1.5,3),R(2,5),k%3?'#8a8580':'#ff8a3a','dust');
 callSay([['Vale',"Got it! Every reading. Now finish them and get us out of here!",'smile']],0)}
/* The Books: junk dumped on the dirt tracks round each checkpoint. Hit it and you slow right down */
function a6trashFor(cps){const out=[],K=['bin','tyres','boxes','couch','drum'];let n=0;
 for(const cp of cps){const L=cp.by;for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],d=hyp(b.x-a.x,b.y-a.y);if(d<1)continue;const ux=(b.x-a.x)/d,uy=(b.y-a.y)/d;
  for(let t=90;t<d-60;t+=150){const x=a.x+ux*t,y=a.y+uy*t;if(hyp(x-cp.x,y-cp.y)<230)continue;n++;const side=(n%2?1:-1)*R(6,14),q={x:x-uy*side,y:y+ux*side,k:K[n%K.length],r:15,a:R(0,TAU),vx:0,vy:0};if(!hitWorld(q.x,q.y,8))out.push(q)}}}
 return out}
function a6trashUpd(T,dt){const c=P.car;if(!T)return;for(const q of T){if(q.hit){if(q.vx||q.vy){q.x+=q.vx*dt;q.y+=q.vy*dt;const f=Math.max(0,1-dt*3);q.vx*=f;q.vy*=f;q.a+=dt*3;if(Math.abs(q.vx)+Math.abs(q.vy)<4)q.vx=q.vy=0}continue}
  if(c&&hyp(c.x-q.x,c.y-q.y)<q.r+TY[c.t].w*.5){q.hit=1;q.vx=c.vx*.6;q.vy=c.vy*.6;c.vx*=.45;c.vy*=.45;if(typeof c.spd==='number')c.spd*=.45;c.hp-=3;sfx('crash',.6);shake=Math.max(shake||0,5);
   for(let k=0;k<8;k++)part(q.x,q.y,c.vx*.6+R(-90,90),c.vy*.6+R(-90,90),R(.4,.9),R(3,6),'#7a6a55','spark');if(!A6.trashTip){A6.trashTip=1;toast('Watch the junk on the track. It slows you right down','#ffc93c')}}}}
