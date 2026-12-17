/* ================= GANGHEAT: ASHLANDS · ACT 2 (The Red Spine) =================
   The outback. Jarrah's road train, Cutter's Dust Riders, Hollis's mine, and the black truck full of Silas's money. */
const ACT_BREAK=7;
const CTY=id=>CBY[id];
const ASHC=CBY.ash||GMN,TIUC=CBY.tiu||GMN,WKAC=CBY.wka||GMN;
const cMid=C=>({x:C.x0+C.w/2,y:C.y0+C.h/2});
const A2={};
function a2memo(k,f){return A2[k]||(A2[k]=f())}
function jarrahStop(){return a2memo('stop',()=>{const s=silverRoadPt();return roadNear({x:s.x-260,y:s.y-80},500)})}
function jWorkshop(){return door(GMN,'ally')}
function riderClub(){return a2memo('club',()=>roadPt(GMN,.22,.72))}
function roadhousePt(){return a2memo('rh',()=>roadPt(GMN,.82,.28))}
function railYard(){return a2memo('yard',()=>roadPt(GMN,.12,.2))}
function hollisPt(){return a2memo('hol',()=>roadPt(ASHC,.5,.5))}
/* a clear patch of open ground: no buildings, trees, rocks, water or roads */
function clearPt(cx,cy,rad,need){for(let r=0;r<2400;r+=90)for(let k=0;k<12;k++){const a=k/12*TAU+r*.01,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;let ok=true;
  for(let i=-need;i<=need&&ok;i+=40)for(let j=-rad;j<=rad&&ok;j+=40){const px=x+i,py=y+j;if(!(tAt(px,py)&1)||inWaterAt(px,py)||hitWorld(px,py,12)||nearRoad(px,py,20))ok=false}
  if(ok)return{x,y}}return nearestLand(cx,cy,400)}
function minePt(){return a2memo('mine',()=>{const c=cMid(ASHC);return clearPt(c.x+700,c.y-500,260,260)})}
function stripPt(){return a2memo('strip',()=>{const p=clearPt(GMN.x0+GMN.w+1100,GMN.y0+GMN.h*.55,70,340);return{x:p.x,y:p.y,a:0,len:640}})}
function sentinelPt(){return a2memo('sent',()=>{const n=NAMED['Sentinel Rock'];if(!n)return roadPt(GMN,0,.5);const[x,y]=PJ(...n);return roadNear({x,y},1400)})}
function spinePts(toC,fr){const path=roadRoute([cMid(GMN),cMid(toC)]);return fr.map(f=>{const i=Math.min(path.length-2,Math.max(0,Math.floor(path.length*f))),N=NODES[path[i]],N2=NODES[path[i+1]];return{x:N.x,y:N.y,a:Math.atan2(N2.y-N.y,N2.x-N.x)}})}
const LOOKS={
 Jarrah:{name:'Jarrah',shirt:'#ff9f1c',hair:'#2a1d14',skin:'#8a5a3c',hat:'#d35400'},
 Cutter:{name:'Cutter',shirt:'#2a2420',hair:'#9a9a9a',skin:'#d9a26e',hs:'buzz'},
 Hollis:{name:'Hollis',shirt:'#8a6a4a',hair:'#cfcfcf',skin:'#c98b5e',hat:'#7a6a4a'},
 Turbo:{name:'Turbo',shirt:'#18181c',hair:'#111111',hs:'buzz',skin:'#8d5524'},
 Fred:{name:'Fred',shirt:'#6e3f22',hair:'#3b2416',hs:'',skin:'#a8693d'}};
const RIDER={shirt:'#2a2420',hair:'#3a2a1a',skin:'#d9a26e'};
function a2talk(at,who,lines,o){return{k:'talk',npc:1,nx:at.x+30,ny:at.y+18,look:LOOKS[who],lines,...(o||{})}}
/* the Dust Riders who stand around and watch, and Jarrah or Cutter beside you */
function a2watch(at,n,r,look){const out=[];for(let k=0;k<n;k++){const a=k/n*TAU+.3,q=nearestLand(at.x+Math.cos(a)*r,at.y+Math.sin(a)*r,160);out.push(xTrack(mkPed(q.x,q.y,{npc:true,keep:true,st:'idle',a:a+PI,...(look||RIDER)})))}return out}
function a2ally(at,who){const q=nearestLand(at.x+40,at.y+30,160);return xTrack(mkPed(q.x,q.y,{npc:true,keep:true,st:'idle',...LOOKS[who],name:who}))}
function rival(at){const q=nearestLand(at.x,at.y,200);return xTrack(mkPed(q.x,q.y,{gang:true,rival:true,st:'gchase',mis:true,keep:true,armed:false,hp:30*DIFF.eHp,shirt:pick(['#7a5c3a','#2f6b8a','#8a2f2f'])}))}
const kmh=c=>Math.round(Math.abs(c.spd||0)*.4);

MIS.push(
 /* ---------------- 8 · JARRAH ---------------- */
 {n:'Road Train',who:'Jarrah',C:CTY('nsn')||PSO,pay:1200,g:jarrahStop,gn:'the truck stop on Silver Road',minHp:.35,refName:"Jarrah's road train",outro:'Redwell is open. Cutter McRae wants a word',
  brief:"Fred's out of fuel past Kingsmere. Jarrah Wilde drives a road train to Redwell and owes the Dust Riders money. They'll come for it on the highway. Keep the road train in one piece.",
  start(){fredGone()},
  steps:()=>{const j=jarrahStop(),end=roadNear(cMid(GMN),900);return[
   a2talk(j,'Jarrah',[['Fred',"Tank's dry. That's as far as I fly. I'll catch you up in Redwell.",'sad'],['Jarrah',"You the soldier? Fred says you need a lift north.",'smirk'],
    ['Dez',"Me and the dog. We'll ride behind you in the ute."],['Jarrah',"Good. I owe the Dust Riders money, and they know this road. If bikes come up beside the trailers, put them in the ditch.",'worried'],
    ['Jarrah',"Watch for the ute with the gun on the back. That one's Cutter's favourite.",'angry'],['Rusty',"Woof!"]]),
   {k:'car',enter(s){const q=roadNear(j,500);s.ute=spawnCarRef('ute',{x:q.x+40,y:q.y+40},0,'#c9b38a');s.ute.hp*=2.2;s.ute.max=s.ute.hp},tgt(){return this.ute&&!this.ute.dead?{x:this.ute.x,y:this.ute.y,car:1}:null},done(){if(this.ute)this.ute.keep=false},txt:'Get in the ute Jarrah lent you'},
   {k:'escort',from:roadNear(j,500),to:end,v:175,vt:'truck',vc:'#b5502a',tough:2.2,hostiles:2,total:Math.max(5,Math.round(7*DIFF.eN)),wave:7,farD:2600,farT:22,
    ht:()=>M.hostLeft<=1?'ute':'bike',hc:'#3a2a1a',
    enter(){toast('Stay close to the road train. Bikes coming','#ffc93c')},
    txtf(){const left=(M.hostLeft||0)+cars.filter(c=>c.hostile&&!c.dead).length;return"Keep Jarrah's road train safe to Redwell"+(left?' · '+left+' Dust Riders left':'')}},
   {k:'talk',lines:[['Jarrah',"Redwell. Never been so glad to see the place.",'smile'],['Jarrah',"The Riders will tell Cutter about you. He'll either shoot you or hire you.",'smirk'],['Dez',"Let's hope he's hiring."]]}]}},
 /* ---------------- 9 · CUTTER ---------------- */
 {n:'Toll Road',who:'Cutter',C:GMN,pay:1500,g:riderClub,gn:'the Dust Riders clubhouse in Redwell',outro:'Cutter wants you back at the clubhouse',
  brief:"Cutter McRae runs the Dust Riders and saw your army tattoos. He wants you collecting tolls on the Red Spine. It gets you inside the club.",
  steps:()=>{const cl=riderClub();return[
   a2talk(cl,'Cutter',[['Cutter',"Army. I can always tell. It's the way you stand.",'smirk'],['Dez',"Jarrah said you're hiring."],
    ['Cutter',"Three trucks on the Red Spine today. Every truck pays the Riders. You collect, you bring it back.",''],['Cutter',"One of them always runs. Shoot his tyres, not him. Dead drivers don't pay next month.",'angry']]),
   {k:'fn',fight:1,time:360,timeFail:'Time ran out',enter(s){s.list=[];s.paid=0;s.runI=1;
     const pts=spinePts(ASHC,[.3,.58]).concat(spinePts(WKAC,[.45]));pts.forEach((p,i)=>{const c=mkCar('truck',p.x,p.y,p.a,null,pick(TY.truck.c));c.keep=true;c.mis=true;c.toll=i;s.list.push(c)});M.refs=s.list.slice()},
    tgt(){let b=null,bd=1e9;for(const c of this.list||[]){if(c.paidOff)continue;const d=hyp(c.x-P.x,c.y-P.y);if(d<bd){bd=d;b={x:c.x,y:c.y}}}return b},
    upd(s,dt){for(let i=0;i<s.list.length;i++){let c=s.list[i];if(c.paidOff)continue;
      if(c.dead)return i===s.runI?'The runaway driver died':'You wrecked a toll truck';
      const d=hyp(c.x-P.x,c.y-P.y);
      if(i===s.runI&&!c.ran&&d<340){const far=cMid(TIUC),path=roadRoute([{x:c.x,y:c.y},far]);const n=routeCar('truck',path,235,c.col,'ai');n.keep=true;n.mis=true;n.ran=1;n.hp=c.hp;n.max=c.max;c.rm=true;s.list[i]=n;M.refs=s.list.slice();bigMsg('HE\'S RUNNING','Shoot his tyres. Keep the driver alive','#ff8a7a',2);sfx('star');continue}
      if(c.ran&&!c.stopped){if(c.hp<c.max*.55){c.stopped=1;c.ai=null;c.driver=null;c.thr=0;c.vx*=.3;c.vy*=.3;toast("Tyres gone. The driver gives up",'#7cfc9a')}else if(c.ai&&c.ai.arrived)return'The runaway truck got away';continue}
      const slow=!P.car||Math.abs(P.car.spd)<60;if(d<(P.car?95:70)&&slow){c.near=(c.near||0)+dt;if(c.near>.8){c.paidOff=1;s.paid++;c.keep=false;sfx('pick');toast('Toll collected ('+s.paid+'/3)','#7cfc9a')}}else c.near=0}
     return s.paid>=3},
    txtf(){return'Collect the tolls on the Red Spine ('+(this.paid||0)+'/3)'},done(){M.refs=null;for(const c of this.list||[])c.keep=false}},
   {k:'go',...cl,r:90,txt:"Take the money back to Cutter"},
   a2talk(cl,'Cutter',[['Cutter',"Every cent. And the runner's still breathing. You're hired, soldier.",'smile'],['Cutter',"Jarrah's got a spare room at the workshop. Sleep there. Riders look after their own.",'smirk'],
    ['Dez',"Where does all this money go, Cutter?"],['Cutter',"Up the chain. Don't ask about the chain.",'angry']])]}},
 /* ---------------- 10 · CUTTER ---------------- */
 {n:'Roadhouse Brawl',who:'Cutter',C:GMN,pay:1500,fistDmg:.6,g:riderClub,gn:'the Dust Riders clubhouse in Redwell',outro:'Hollis in Opal Hollow is asking about you',
  brief:"A rival bike gang wants the Riders' roadhouse. Cutter wants it kept. No guns at the roadhouse, only fists and whatever's on the bar.",
  steps:()=>{const cl=riderClub(),rh=roadhousePt();return[
   a2talk(cl,'Cutter',[['Cutter',"The Coffin Cheaters are riding in from the coast to take my roadhouse.",'angry'],['Cutter',"No shooting in my bar. Fists. And don't let them get near the bar with a lighter.",'angry'],['Dez',"Three minutes?"],['Cutter',"Three minutes, then my lads get there.",'smirk']]),
   {k:'go',...rh,r:110,txt:"Get to the Riders' roadhouse"},
   {k:'fn',hold:1,time:180,enter(s){s.sp=0;s.tsp=10;s.torch=[];M.downs=0;M.bar={x:rh.x,y:rh.y,hp:100};s.cut=a2ally(rh,'Cutter');bigMsg('HOLD THE ROADHOUSE','Fists only. Keep the torchers off the bar','#ffc93c',2.4)},
    tgt(){const t=(this.torch||[]).find(p=>p.st==='idle'&&!p.rm);return t?{x:t.x,y:t.y}:M.bar},
    upd(s,dt){const f=fistRules();if(f)return f;M.timer-=dt;if(M.timer<=0)return true;
     s.sp-=dt;const live=(M.xp||[]).filter(p=>p.rival&&p.mis&&p.st!=='down'&&!p.rm);if(s.sp<=0&&live.length<Math.max(1,Math.round(2*DIFF.eN))){s.sp=6;const a=R(0,TAU);rival({x:rh.x+Math.cos(a)*380,y:rh.y+Math.sin(a)*380})}
     s.tsp-=dt;if(s.tsp<=0){s.tsp=R(16,21);const a=R(0,TAU),q=nearestLand(rh.x+Math.cos(a)*520,rh.y+Math.sin(a)*520,200);s.torch.push(xTrack(mkPed(q.x,q.y,{gang:true,rival:true,st:'idle',keep:true,armed:false,hp:24*DIFF.eHp,shirt:'#8a2f2f',name:'TORCHER'})));toast('A torcher is heading for the bar','#ff8a7a')}
     for(const p of s.torch){if(p.rm||p.st!=='idle')continue;const dx=rh.x-p.x,dy=rh.y-p.y,d=hyp(dx,dy);p.a=Math.atan2(dy,dx);
      if(d>46){p.x+=dx/d*58*dt;p.y+=dy/d*58*dt;p.vx=dx/d*58;p.vy=dy/d*58}else{p.vx=p.vy=0;M.bar.hp=Math.max(0,M.bar.hp-10*dt);if(Math.random()<dt*10)part(rh.x+R(-30,30),rh.y+R(-14,14),R(-20,20),R(-60,-20),.7,R(5,9),pick(['#ffd23f','#ff8a2b']),'fire')}}
     if(M.bar.hp<=0)return'The rivals torched the bar';return false},
    txtf(){return'Hold the roadhouse, fists only · bar '+Math.ceil(M.bar?M.bar.hp:100)+'%'+downsTxt()},
    done(){M.fists=0;M.bar=null;for(const p of M.xp||[])if(p.rival&&p.st!=='down'){p.mis=false;p.st='flee';p.t=6;p.fx=P.x;p.fy=P.y}if(this.cut)this.cut.rm=true}},
   a2talk(rh,'Cutter',[['Cutter',"Ha! Look at them run. Bar's still standing, and so are you.",'smile'],['Cutter',"Old Hollis in Opal Hollow sells secrets for opals. Says he's got one about the money.",'smirk'],['Dez',"I'll pay him a visit."]])]}},
 /* ---------------- 11 · HOLLIS ---------------- */
 {n:'Down the Hole',who:'Hollis',C:ASHC,pay:1000,g:hollisPt,gn:'Opal Hollow',outro:"Jarrah needs a hand back at the workshop",
  brief:"Hollis will trade two secrets for one opal, but claim-jumpers have taken the old mine. It's pitch black down there and full of dynamite. One torch battery.",
  start(){nightFall(.97)},
  steps:()=>{const h=hollisPt(),mp=minePt();return[
   a2talk(h,'Hollis',[['Hollis',"A soldier and a kelpie. Now there's a pair.",'smirk'],['Dez',"Cutter says you sell secrets."],['Hollis',"For opals. And my mine's full of claim-jumpers.",'angry'],
    ['Hollis',"Take a torch. The battery's half dead, so be quick. And don't you fire a shot near my dynamite.",'worried'],['Rusty',"Woof!"]]),
   {k:'go',...mp,r:120,txt:'Get to the old mine'},
   {k:'fn',fight:1,time:180,timeFail:'The torch died',enter(s){M.dark=1;s.list=[];s.crates=[];const n=Math.max(4,Math.round(6*DIFF.eN));
     for(let k=0;k<n;k++){const a=k/n*TAU+R(-.3,.3),r=R(220,520),q=nearestLand(mp.x+Math.cos(a)*r,mp.y+Math.sin(a)*r,200);s.list.push(xTrack(mkPed(q.x,q.y,{gang:true,st:'idle',keep:true,armed:false,hp:30*DIFF.eHp,shirt:'#4a3b2a',jumper:1})))}
     for(let k=0;k<9;k++){const a=k/9*TAU+.2,r=k%2?300:160,q=nearestLand(mp.x+Math.cos(a)*r,mp.y+Math.sin(a)*r,160);s.crates.push({x:q.x,y:q.y})}M.crates=s.crates;s.bark=0},
    tgt(){let b=null,bd=1e9;for(const p of this.list||[]){if(p.st==='down'||p.rm)continue;const d=hyp(p.x-P.x,p.y-P.y);if(d<bd){bd=d;b={x:p.x,y:p.y}}}return b},
    upd(s,dt){for(const b of bullets){if(b.owner!=='p')continue;for(const c of s.crates)if(distSeg(c.x,c.y,b.px,b.py,b.x,b.y)<26){boom(c.x,c.y);shake=Math.max(shake,16);sfx('boom');hurt(60,true);return'A dynamite crate blew'}}
     for(const p of s.list){if(p.st==='down'||p.rm)continue;const d=hyp(p.x-P.x,p.y-P.y);if(d<200&&!p.mis){p.mis=true;p.st='gchase'}}
     s.bark-=dt;if(s.bark<=0){s.bark=3;rustyBark()}
     return s.list.every(p=>p.st==='down'||p.rm)},
    txtf(){const n=(this.list||[]).filter(p=>p.st!=='down'&&!p.rm).length;return'Clear out the claim-jumpers ('+n+' left). Rusty is tracking them. No shooting near the dynamite'},
    done(){M.dark=0;M.crates=null}},
   {k:'go',...h,r:110,txt:'Get back to Hollis'},
   a2talk(h,'Hollis',[['Hollis',"Mine's mine again. Here's your opal, and here's what it buys.",'smile'],['Hollis',"Every month a black truck takes the toll money south to the coast. Then a boat takes it out to Wrenhold.",'worried'],
    ['Hollis',"And every Thursday a chopper crosses the desert. Food, medicine. Last week, a lad in handcuffs with a Kiwi accent.",'worried'],['Dez',"Monty.",'angry'],['Hollis',"Go careful, soldier. Silas doesn't like people asking about Thursdays.",'worried']])]}},
 /* ---------------- 12 · JARRAH ---------------- */
 {n:'Dust Storm',who:'Jarrah',C:GMN,pay:2000,g:jWorkshop,gn:"Jarrah's workshop in Redwell",refName:"Jarrah's road train",outro:'Turbo Brennan has been seen in Redwell',
  brief:"One of Jarrah's road trains broke down north on the Red Spine, and a dust storm is coming in. Bring it home with no map. Go too fast and the engine cooks.",
  steps:()=>{const w=jWorkshop(),rt=spinePts(WKAC,[.8])[0],wr=roadNear(w,600);return[
   a2talk(w,'Jarrah',[['Jarrah',"My spare rig broke down up the Red Spine, and there's a dust storm on the way.",'worried'],['Jarrah',"She runs hot. Keep her under seventy or the engine cooks.",''],
    ['Jarrah',"You won't see a thing out there. Stay on the bitumen and follow the road home.",'worried'],['Dez',"Rusty, you're navigating."],['Rusty',"Woof!"]]),
   /* the storm rolls in while you drive out. Too slow and it catches you, and it hurts until you're in the cab */
   {k:'fn',enter(s){const L=a2roadLen(P,rt);s.lim=Math.round((L/A2STORM_V+15)*DIFF.time);s.el=0;M.dust=1;M.dustK=.12;M.a2storm={hit:0};WX.target=.2;
     bigMsg('A DUST STORM IS COMING','Get to the road train before it hits','#d9a066',2.4)},tgt(){return rt},
    upd(s,dt){s.el+=dt;const f=clamp(s.el/s.lim,0,1);M.dust=1;M.dustK=M.a2storm&&M.a2storm.hit?1:.12+.78*f*f;
     if(s.el>=s.lim&&!M.a2storm.hit){M.a2storm.hit=1;M.dustK=1;shake=Math.max(shake||0,8);sfx('crash',.5);bigMsg('THE STORM HITS','Get in the road train. The dust is choking you','#d9a066',2.6)}
     return hyp(P.x-rt.x,P.y-rt.y)<170},
    txtf(){const h=M.a2storm&&M.a2storm.hit;return'Drive north up the Red Spine to the broken road train · '+(h?'THE STORM IS HERE':'storm in '+Math.max(0,Math.ceil((this.lim||0)-(this.el||0)))+'s')}},
   {k:'car',ref:1,enter(){M.ref=spawnCarRef('truck',{x:rt.x,y:rt.y},rt.a+PI/2,'#2b6cb0');M.ref.hp*=1.2;M.ref.max=M.ref.hp;M.dust=1;WX.target=.2;if(!(M.a2storm&&M.a2storm.hit))bigMsg('DUST STORM','No map. Stay on the road','#d9a066',2.4)},txt:"Get in Jarrah's road train"},
   {k:'fn',home:1,enter(s){M.dust=1;M.dustK=1;M.noMap=1;M.a2storm=null;s.heat=0;s.off=0;s.el=0;const T=a2roadLen(rt,wr)/A2HOME_V;s.rate=M.ref.max*.2/Math.max(20,T-15)},tgt(){return wr},
    upd(s,dt){M.dust=1;M.dustK=1;M.noMap=1;if(P.car!==M.ref)return false;const k=kmh(P.car);
     s.el+=dt;if(s.el>15){if(!s.grit){s.grit=1;toast('The grit is getting into the engine. Keep moving','#d9a066')}M.ref.hp-=s.rate*dt;if(Math.random()<dt*2)part(P.car.x,P.car.y,R(-30,30),R(-30,30),.8,R(4,7),'#b98a5a','dust');if(M.ref.hp<=0){ignite(M.ref);return'The storm wrecked the road train'}}
     if(k>66)s.heat+=(k-66)*.9*dt;else s.heat=Math.max(0,s.heat-7*dt);if(s.heat>=100){explode(P.car);return'The engine blew'}if(s.heat>70&&Math.random()<dt*6)part(P.car.x,P.car.y,R(-20,20),R(-40,-10),1,R(6,10),'#dddddd','smoke');
     if(!nearRoad(P.x,P.y,30)&&k>3){s.off+=dt;if(s.off>10)return'You left the road for too long'}else s.off=Math.max(0,s.off-dt*2);
     return hyp(P.x-wr.x,P.y-wr.y)<200&&k<40},
    txtf(){if(P.car!==M.ref)return"Get back in Jarrah's road train";return"Bring the road train home to Jarrah's workshop · engine "+Math.round(this.heat||0)+'% · truck '+Math.max(0,Math.round(M.ref?M.ref.hp/M.ref.max*100:0))+'%'+((this.off||0)>1?' · OFF ROAD '+Math.ceil(10-this.off)+'s':'')},
    done(){M.dust=0;M.dustK=0;M.noMap=0}},
   a2talk(w,'Jarrah',[['Jarrah',"You brought her home in that? I couldn't see my own hand.",'shock'],['Jarrah',"I owe you one. Two, actually.",'smile']])]}},
 /* ---------------- 13 · JARRAH ---------------- */
 {n:'Sentinel Run',who:'Jarrah',C:GMN,pay:1800,g:jWorkshop,gn:"Jarrah's workshop in Redwell",outro:'Tony is calling',
  brief:"Turbo Brennan is in Redwell. Tonight his crew drives out to Sentinel Rock to meet someone. Follow them across the desert with your lights off and get a photo of the handover.",
  start(){nightFall(.97)},
  steps:()=>{const w=jWorkshop(),from=roadPt(GMN,.1,.55),to=sentinelPt();return[
   a2talk(w,'Jarrah',[['Jarrah',"Your mate Turbo is in town. Silas sent him.",'worried'],['Dez',"He's not my mate any more."],['Jarrah',"His crew's heading for Sentinel Rock tonight. Lights off, or they'll see you coming a mile off.",''],['Jarrah',"Take my camera. Get a picture of whoever they're meeting.",'smirk']]),
   {k:'car',txt:'Get a car or a bike',enter(){M.noLights=1}},
   {k:'tail',from,to,van:1,lose:20,far:'Get near Turbo\'s van on the west side of Redwell',txt:"Follow Turbo's van with your lights off. Don't get too close"},
   {k:'fn',enter(s){M.noLights=1;const at=M.tailEnd||to;s.at=at;s.p=0;s.grace=GT+8;s.need=4;s.men=[];const q=nearestLand(at.x+70,at.y+20,200);s.men.push(xTrack(mkPed(q.x,q.y,{npc:true,keep:true,st:'idle',...LOOKS.Turbo})));
     for(let k=0;k<3;k++){const a=k*2.1,r=60;const p2=nearestLand(at.x+Math.cos(a)*r,at.y+Math.sin(a)*r,160);s.men.push(xTrack(mkPed(p2.x,p2.y,{npc:true,keep:true,st:'idle',shirt:'#111',hair:'#111',suit:1})))}
     const c=spawnCarRef('armored',nearestLand(at.x-90,at.y+60,200),0,'#151515');c.keep=true;s.truck=c;toast('Find cover and stay still for the photo','#ffc93c')},
    tgt(){return this.at},
    upd(s,dt){M.noLights=1;const d=Math.min(...s.men.map(m=>hyp(m.x-P.x,m.y-P.y)));if(d<(P.car?200:150)){if(GT<s.grace){if(!s.warn){s.warn=1;toast('Too close. Back off before they see you','#ff8a7a')}}else return'Turbo spotted you'}
     const still=!P.car||Math.abs(P.car.spd)<8;if(d<430&&still)s.p+=dt;else s.p=Math.max(0,s.p-dt*.5);if(s.p>=s.need){bigMsg('CLICK!','Turbo and Silas\'s men, caught on camera','#ffffff',2);sfx('pick');return true}return false},
    txtf(){const d=this.men?Math.min(...this.men.map(m=>hyp(m.x-P.x,m.y-P.y))):1e9;return d>=430?'Get within camera range of the handover':'Stay still for the photo · '+Math.round((this.p||0)/this.need*100)+'%'},
    done(){if(this.truck)this.truck.keep=false}},
   {k:'talk',lines:[['Dez',"Turbo, handing over to men in suits. And a black truck.",'angry'],['Jarrah',"(on the phone) That truck. That's the one that takes the money south.",'worried'],['Dez',"Then we take the truck."]],done(){M.noLights=0}}]}},
 /* ---------------- 14 · TONY ---------------- */
 {n:'Old Wounds',who:'Tony',C:GMN,pay:3000,g:jWorkshop,gn:"Jarrah's workshop in Redwell",outro:'Jarrah has a plan for the black truck',
  brief:"Silas's men stole a Viper shipment and are loading it onto a plane at the Redwell airstrip. Tony wants it back before the plane takes off. There's a sniper on the tower.",
  steps:()=>{const w=jWorkshop(),sp=stripPt(),tw={x:sp.x+sp.len/2+60,y:sp.y-90};return[
   {k:'talk',lines:[['Tony',"(on the burner) Dez. Silas's men took a Viper shipment. It's on a plane at the Redwell airstrip.",'angry'],['Tony',"Three minutes and it's in the air. And they've got a man with a rifle on the tower.",''],['Dez',"I'm on my way."]]},
   {k:'go',x:sp.x,y:sp.y,r:320,time:270,timeFail:'The plane took off',txt:'Get to the Redwell airstrip before the plane takes off',enter(){M.strip=sp}},
   {k:'ko',at:tw,n:7,guards:1,boss:{name:'SNIPER',hp:70},add:1,timeFail:'The plane took off',txt:"Take out Silas's men at the plane"},
   {k:'talk',lines:[['Tony',"(on the burner) The shipment's safe? Good. Silas will know it was you.",'smirk'],['Tony',"That makes two of us he's angry at. Watch your back, soldier.",'']],done(){M.strip=null}}]}},
 /* ---------------- 15 · JARRAH ---------------- */
 {n:"Riders' Reckoning",who:'Jarrah',C:GMN,pay:5000,fistDmg:.75,g:jWorkshop,gn:"Jarrah's workshop in Redwell",
  brief:"Turbo is collecting the month's money tonight. The black truck leaves from the rail yards. Ambush it, deal with Turbo, and hold on until Fred lands.",
  start(){M.downs=0},
  steps:()=>{const w=jWorkshop(),yd=railYard(),far=cMid(TIUC);return[
   a2talk(w,'Jarrah',[['Jarrah',"The black truck leaves the rail yards tonight with the month's money. Turbo's riding with it.",'worried'],['Jarrah',"Cutter's lads will be there too. They want to see who wins.",'angry'],
    ['Fred',"(on the radio) I'm fuelled up and on my way. Hold them till I land.",'smirk'],['Dez',"Rusty. Let's go."],['Rusty',"Woof!"]]),
   {k:'go',...yd,r:150,txt:'Get to the rail yards'},
   {k:'wreck',at:yd,escape:3400,escFail:'Turbo got away with the cash',txt:'Stop the black truck',
    enter(s){const path=roadRoute([yd,far]);const c=routeCar('armored',path,150,'#151515','gang');c.keep=true;c.mis=true;c.hp*=.6;c.max=c.hp;M.refs=[c];bigMsg('THE BLACK TRUCK','Stop it before it gets away','#ff7a00',2.2)},
    done(){const c=M.refs&&M.refs[0];M.wreckPos=c?{x:c.x,y:c.y}:{x:P.x,y:P.y}}},
   {k:'fn',enter(s){const at=M.wreckPos||yd;s.at=at;M.downs=0;s.ring=a2watch(at,6,240);s.cur=spawnBoxer('TURBO',at,115,{boss:true,rival:true,...LOOKS.Turbo});M.gangs=[s.cur];bigMsg('TURBO','One on one. Fists only','#ff6b6b',2)},
    tgt(){return this.cur&&!this.cur.rm?{x:this.cur.x,y:this.cur.y}:this.at},
    upd(s){const f=fistRules();if(f)return f;return!!(s.cur&&(s.cur.st==='down'||s.cur.rm))},
    txtf(){return'Beat Turbo, fists only'+downsTxt()},done(){M.fists=0;M.gangs=null;if(this.cur)this.cur.keep=false}},
   {k:'talk',lines:[['Turbo',"You always were the better soldier.",'sad'],['Dez',"Where's Monty, Turbo?"],['Turbo',"Ask Silas's men. They're coming now. I'd run.",'smirk']]},
   {k:'survive',at:yd,time:70,cap:4,carP:.15,txt:'Hold out until Fred lands',tick(){heat=0},enter(){P.hp=Math.max(P.hp,100);P.ar=Math.max(P.ar||0,60);toast('Jarrah throws you a vest and a first aid kit','#7cfc9a')}},
   {k:'talk',lines:[['Fred',"Touchdown! Get in, get in!",'shock'],['Jarrah',"Look under the cash. There's paper.",'worried'],['Dez',"A supply list. Rice, bandages, padlocks. Addressed to Blackwater, Wrenhold.",'angry'],
    ['Fred',"Blackwater's the old prison on the island.",'worried'],['Dez',"Then that's where Monty is."],['Rusty',"Woof!"]]}]}}
);
