/* ================= GANGHEAT: ASHLANDS · ACT 1 (Port Solano) =================
   Dez Halloran is home. Monty is gone. Seven jobs to find out where he went and get out of town. */
const NAN=()=>door(PSO,'ally');
const VTD=()=>PSO.vtower&&PSO.vtower.door?{x:PSO.vtower.door.x,y:PSO.vtower.door.y}:roadPt(PSO,.45,.42);
function vtBay(){const V=PSO.vtower;if(!V)return roadPt(PSO,.5,.4);return nearestLand(2*V.x-V.door.x,2*V.y-V.door.y,300)}
function gymDoor(){const L=(PSO.acts||[]).find(l=>l.sp==='gym');return L&&L.door?{x:L.door.x,y:L.door.y}:roadPt(PSO,.2,.55)}
function heliPt(){const z=ZONES.find(z=>z.t==='heli'&&z.C===PSO);return z?{x:z.pad.x,y:z.pad.y}:roadPt(PSO,.88,.22)}
function copDesk(){const L=PSO.sp.police;return L?lp(L,LOT/2,98):roadPt(PSO,.72,.68)}
function roadNear(p,r){const id=nearestNode(p.x,p.y,r||700);return id>=0?{x:NODES[id].x,y:NODES[id].y}:nearestLand(p.x,p.y)}
function shorePt(x,y,dx,dy){for(let d=0;d<3200;d+=20){if(!(tAt(x+dx*d,y+dy*d)&1)){const b=Math.max(0,d-80);return nearestLand(x+dx*b,y+dy*b,240)}}return nearestLand(x,y)}
function wharfPt(){if(!M.wharf){const s=roadPt(PSO,.92,.84);M.wharf=shorePt(s.x,s.y,1,0)}return M.wharf}
function kelPt(){return roadPt(PSO,.3,.86)}
function silverRoadPt(){const[la,lo]=FC(147,104.5);return llRoad(la,lo)}
function nightFall(f){DAYOFF=GT-(((f||.97)-.32+1)%1)*360}
function xTrack(p){(M.xp=M.xp||[]).push(p);return p}
function xKill(list){if(list)for(const p of list){p.rm=true}}
function fredJoin(){const f=fredSpawn(P.x+24,P.y+14);f.name='Fred';return f}
/* the Old Wharf coppers walk their beats with torches; step into the light and they see you */
function patrolUpd(p,dt){
 if(p.alert>0){p.alert-=dt;p.a+=ad(p.a,Math.atan2(P.y-p.y,P.x-p.x))*Math.min(1,dt*6);return}
 if(p.pause>0){p.pause-=dt;p.a+=Math.sin(GT*1.4+p.wi*2)*dt*1.3;return}
 const t=p.wp[p.wi],d=hyp(t.x-p.x,t.y-p.y);if(d<10){p.wi^=1;p.pause=R(1.2,2.6);return}
 const a=Math.atan2(t.y-p.y,t.x-p.x);p.a+=ad(p.a,a)*Math.min(1,dt*5);p.x+=Math.cos(a)*44*dt;p.y+=Math.sin(a)*44*dt;p.ph+=44*dt*.16;const h=hitWorld(p.x,p.y,6);if(h){p.x+=h.nx*h.p;p.y+=h.ny*h.p}}
function copPatrol(at,n){const list=[];for(let k=0;k<n;k++){const a=k/n*TAU+.4,r=k%2?310:190,c={x:at.x+Math.cos(a)*r,y:at.y+Math.sin(a)*r},px=-Math.sin(a),py=Math.cos(a),A=nearestLand(c.x+px*140,c.y+py*140,300),B2=nearestLand(c.x-px*140,c.y-py*140,300);
  list.push(mkPed(A.x,A.y,{npc:true,keep:true,st:'walk',shirt:'#22407a',hair:'#0f1d3a',torch:1,wp:[A,B2],wi:1,pause:R(0,2),alert:0,xu:patrolUpd,a:Math.atan2(B2.y-A.y,B2.x-A.x)}))}return list}
function spotCheck(){if(!M.cops)return null;const tg=P.car||P,R0=P.car?210:160;
 for(const c of M.cops){if(c.rm)continue;const d=hyp(tg.x-c.x,tg.y-c.y);if(d>R0)continue;if(d>36&&Math.abs(ad(c.a,Math.atan2(tg.y-c.y,tg.x-c.x)))>.38)continue;if(!los(c.x,c.y,tg.x,tg.y))continue;
  if(GT-(M.spotT||-99)<3)return null;M.spotT=GT;M.spots=(M.spots||0)+1;c.alert=2.6;for(const q of M.cops)if(hyp(q.x-c.x,q.y-c.y)<320)q.alert=Math.max(q.alert||0,1.6);say(c,"Oi! Who's there?",'#ffe08a');sfx('star');
  if(M.spots>=3)return 'The coppers spotted you three times';toast(M.spots>=2?"Spotted again! Once more and it's over":"Spotted! Get out of the torchlight. You can be seen twice more",'#ff8a7a');return null}return null}
/* fists only: no guns in Turbo's gym, and three knockdowns ends it */
function fistRules(){M.fists=1;if(P.w!==0)P.w=0;heat=0;
 if(P.alive&&P.hp<22){M.downs=(M.downs||0)+1;P.hp=Math.max(P.hp,65);for(const q of M.xp||[])if(q.st!=='down'&&!q.rm){const a=Math.atan2(q.y-P.y,q.x-P.x);q.x+=Math.cos(a)*80;q.y+=Math.sin(a)*80}
  if(M.downs>=3)return 'You went down three times';bigMsg('DOWN!',M.downs+' of 3. Get up, Dez','#ff8a7a',1.6);sfx('punch')}return null}
function downsTxt(){return M.downs?' · down '+M.downs+'/3':''}
function spawnBoxer(name,at,hp,o){const q=nearestLand(at.x+R(-50,50),at.y+R(-50,50),200);return xTrack(mkPed(q.x,q.y,{gang:true,st:'gchase',mis:true,armed:false,keep:true,hp:hp*DIFF.eHp,max:hp*DIFF.eHp,name,...(o||{})}))}
/* Pratt's roadblocks: two patrol cars across the road and a couple of coppers */
function roadblocks(from,to,fs){const path=roadRoute([from,to]);const out=[];for(const f of fs||[.3,.55,.8]){const i=Math.floor(path.length*f),N=NODES[path[i]],N2=NODES[path[Math.min(path.length-1,i+1)]];if(!N||!N2)continue;const a=Math.atan2(N2.y-N.y,N2.x-N.x),px=-Math.sin(a),py=Math.cos(a);
  for(const s of[-1,1]){const c=mkCar('police',N.x+Math.cos(a)*s*26+px*s*10,N.y+Math.sin(a)*s*26+py*s*10,a+PI/2,null);c.keep=true;c.mis=true;c.block=1;out.push(c)}
  for(const s of[-1,1]){const q=nearestLand(N.x-Math.cos(a)*60+px*s*40,N.y-Math.sin(a)*60+py*s*40,200);xTrack(mkPed(q.x,q.y,{cop:true,st:'chase',keep:true,mis:true}))}}return out}

const MIS=[
 /* ---------------- 1 · NAN ---------------- */
 {n:'Beers Tomorrow',who:'Nan',C:PSO,auto:1,pay:200,g:NAN,gn:"Nan's shop",outro:"Nan's shop is your safehouse now. Fred lands tomorrow",
  brief:"Monty texted at midnight. By morning he was gone. Nan says Pratt's coppers are crawling all over the Old Wharf.",
  start(){fredGone();nightFall(.97);M.wharf=null;M.spots=0;M.cops=null},
  steps:()=>{const n=NAN(),w=wharfPt();return[
   {k:'talk',npc:1,nx:n.x+30,ny:n.y+18,look:{name:'Nan',shirt:'#2a8f9a',hair:'#d9d5cf',hs:'bun',skin:'#efc4a0'},lines:[['Nan',"Desmond Halloran. Six years and not one postcard.",'smirk'],['Dez',"Hi, Nan. I sent emails."],['Nan',"Emails aren't postcards, love.",'smile'],
    ['Dez',"Monty texted me last night. Beers tomorrow. Then nothing. There's a voicemail at 3 am. Just wind, and one word: Wrenhold.",'worried'],['Nan',"Wrenhold. That's an island nobody goes to on purpose.",'worried'],
    ['Nan',"Old Shaz saw a van on the Old Wharf at three this morning. Now Pratt's coppers are down there with torches, pretending to look for something.",'angry'],['Dez',"Then Rusty and I go in quiet.",'smirk'],['Nan',"Take the dog. He's got more sense than you.",'smirk'],['Rusty',"Woof!"]]},
   {k:'fn',enter(){M.cops=copPatrol(w,4);M.spots=0},tgt(){return w},
    upd(s){const f=spotCheck();if(f)return f;if(!s.dig){if(!P.car&&hyp(P.x-w.x,P.y-w.y)<60){s.dig=1;rustyDig(w,1.6);toast('Rusty has the scent. Keep out of the light while he digs','#ffc93c')}return false}return !!(RUSTY&&RUSTY.dug)},
    txtf(){return(this.dig?"Rusty's digging. Stay out of the torchlight":P.car&&hyp(P.x-w.x,P.y-w.y)<900?'Get out and sneak in on foot. Headlights give you away':'Sneak onto the Old Wharf. Stay out of the torchlight')+(M.spots?' · spotted '+M.spots+'/3':'')}},
   {k:'talk',lines:[['Dez',"Monty's phone. Half buried under the boards.",'worried'],['Dez',"Last text, to someone called Silas: 'I know what's on Wrenhold. Meet me at the wharf. Alone.'",'shock'],['Dez',"You idiot, Monty.",'sad'],['Rusty',"Woof."]]},
   {k:'fn',tgt(){return n},upd(){const f=spotCheck();if(f)return f;return hyp(P.x-w.x,P.y-w.y)>520},txtf(){return'Slip away from the wharf without being seen'+(M.spots?' · spotted '+M.spots+'/3':'')},done(){xKill(M.cops);M.cops=null}},
   {k:'go',...n,r:40,txt:"Get back to Nan's shop"},
   {k:'talk',npc:1,nx:n.x+30,ny:n.y+18,look:{name:'Nan',shirt:'#2a8f9a',hair:'#d9d5cf',hs:'bun',skin:'#efc4a0'},lines:[['Nan',"You're filthy. And the dog's filthy. Well?",'smirk'],['Dez',"Monty's phone. He went to meet a bloke called Silas."],
    ['Nan',"Silas Varga. He owns the harbour now, and half of Pratt's coppers with it.",'angry'],['Nan',"You sleep upstairs. The shop's your safehouse. And Fred rang. She's flying in tomorrow, and she reckons somebody's waiting for her.",'worried']]}]}},
 /* ---------------- 2 · FRED ---------------- */
 {n:"Fred's Landing",who:'Fred',C:PSO,pay:500,fred:1,g:NAN,gn:"Nan's shop",refName:"Fred's ute",outro:'Tony of the Vipers wants a word at Viper Tower',
  brief:"Fred's chopper touches down on the Harbourside customs helipad in ninety seconds, and Silas's men are already on their way up. Get there first, then get her out in her ute.",
  start(){fredGone()},
  steps:()=>{const h=heliPt(),u=roadNear(h,900),gar=door(PSO,'respray');return[
   {k:'go',...h,r:70,time:90,timeFail:"Silas's men got to Fred first",txt:'Get to the Harbourside helipad before Silas\'s men'},
   {k:'talk',npc:1,nx:h.x+26,ny:h.y-10,look:{name:'Fred',shirt:'#6e3f22',hair:'#3b2416',hs:'',skin:'#a8693d'},lines:[['Fred',"Dez Halloran! You got old.",'smirk'],['Dez',"You got loud."],['Fred',"Monty owes me a full tank of fuel. So where is he?",'smirk'],['Dez',"That's what I'm trying to find out.",'worried'],
    ['Fred',"Three black cars just pulled up downstairs. Friends of yours?",'worried'],['Dez',"Friends of Silas. Where's your ute?"],['Fred',"Down on the street. Keys are in it. Rusty, up!",'smile']],done(){fredJoin()}},
   {k:'car',ref:1,enter(){M.ref=spawnCarRef('ute',u,0,'#c9b38a');M.ref.max=M.ref.hp},txt:"Get in Fred's ute"},
   {k:'fn',enter(s){s.cars=[];for(let k=0;k<3;k++){const c=spawnGangCar({mis:true,col:'#1b1b1f',minD:420});if(c){c.keep=true;s.cars.push(c)}}M.refs=s.cars.slice();s.far=0;toast("Silas's men are on you. Shake them off",'#ff8a7a')},
    upd(s,dt){const live=s.cars.filter(c=>!c.dead&&!c.wreck);if(!live.length)return true;if(live.every(c=>hyp(c.x-P.x,c.y-P.y)>1300))s.far+=dt;else s.far=0;if(s.far>3){toast("You lost them",'#7cfc9a');return true}return false},
    txtf(){const n=this.cars?this.cars.filter(c=>!c.dead&&!c.wreck).length:3;return"Wreck or lose Silas's men ("+n+' left)'},done(){M.refs=null}},
   {k:'go',...gar,r:70,ref:1,car:1,slow:1,txt:"Hide the ute in Nan's lock-up"},
   {k:'talk',lines:[['Fred',"Nice driving. For a soldier.",'smirk'],['Dez',"Why's Silas so keen on you?"],['Fred',"Because I fly the only charter that lands on Wrenhold. And Monty paid me to fly him out there last week.",'worried'],
    ['Dez',"Then you're taking me."],['Fred',"Not yet. Pratt's got every airstrip watched. You need friends with eyes on the inside. Try the Vipers.",'']]}]}},
 /* ---------------- 3 · TONY ---------------- */
 {n:'Back Door',who:'Tony',C:PSO,pay:800,g:VTD,gn:'Viper Tower',outro:'Your old mate Turbo is at the boxing gym in Westfield Flats',
  brief:"Tony runs the Vipers out of Viper Tower. He'll trade what he knows for a favour: clear Silas's men out of his loading bay round the back before one of them hits the alarm.",
  steps:()=>{const v=VTD(),b=vtBay();return[
   {k:'talk',npc:1,nx:v.x+28,ny:v.y+16,look:{name:'Tony',shirt:'#1f1d26',hair:'#1c1c1c',skin:'#d39a66',hs:'',suit:1},lines:[['Tony',"So you're Dez. The soldier with the dog.",'smirk'],['Dez',"My mate Monty. Where is he?"],['Tony',"Questions cost money. Favours cost less.",'smirk'],
    ['Tony',"Silas parked a dozen of his goons in my loading bay round the back. They're listening in on my phones.",'angry'],['Tony',"Clear them out before one of them hits the alarm. Do that, and we talk.",'']]},
   {k:'ko',at:b,n:12,time:110,timeFail:'Somebody hit the alarm',far:'Head round the back of Viper Tower',txt:'Clear the loading bay before the alarm goes'},
   {k:'talk',npc:1,nx:b.x+30,ny:b.y+20,look:{name:'Tony',shirt:'#1f1d26',hair:'#1c1c1c',skin:'#d39a66',hs:'',suit:1},lines:[['Tony',"Not one alarm. I like you already.",'smile'],['Tony',"Here. A burner phone. My number's the only one in it.",''],
    ['Tony',"Your mate came to see me last week. Asked about Wrenhold. I told him to forget it. He didn't.",'sad'],['Tony',"Go and see Turbo Brennan at the boxing gym in Westfield Flats. Turbo hears everything.",'']]}]}},
 /* ---------------- 4 · TURBO ---------------- */
 {n:'Old Mates',who:'Turbo',C:PSO,pay:800,g:gymDoor,gn:'the boxing gym in Westfield Flats',outro:'Mia is waiting at Port Solano Hospital',
  brief:"Turbo Brennan was your best mate before you joined up. Now he runs the boxing gym in Westfield Flats, and he won't say a word until you've gone three rounds with him. Fists only.",
  start(){M.downs=0},
  steps:()=>{const gy=gymDoor(),T={name:'Turbo',shirt:'#18181c',hair:'#111111',hs:'buzz',skin:'#8d5524'};return[
   {k:'talk',npc:1,nx:gy.x+28,ny:gy.y+16,look:T,lines:[['Turbo',"Dez Halloran. Look what the army dragged back.",'smirk'],['Dez',"Turbo. I need to know what happened to Monty."],['Turbo',"You left. Six years. Didn't even say goodbye.",'angry'],
    ['Turbo',"Three rounds. Fists. If you're still standing at the end, I talk.",'smirk'],['Rusty',"Woof!"]]},
   {k:'fn',enter(s){s.r=1;s.wait=0;s.cur=spawnBoxer('Turbo',gy,90,{boss:true,rival:true,...T})},tgt(){return this.cur&&!this.cur.rm?{x:this.cur.x,y:this.cur.y}:gy},
    upd(s,dt){const f=fistRules();if(f)return f;if(s.wait>0){s.wait-=dt;if(s.wait<=0){if(s.cur)s.cur.rm=true;s.cur=spawnBoxer('Turbo',gy,90+s.r*15,{boss:true,rival:true,...T})}return false}
     if(s.cur&&(s.cur.st==='down'||s.cur.rm)){if(s.r>=3)return true;s.r++;s.wait=1.8;bigMsg('ROUND '+s.r,'Fists only','#ffc93c',1.5);sfx('bell')}return false},
    txtf(){return'Box Turbo, fists only · round '+this.r+' of 3'+downsTxt()},done(){if(this.cur)this.cur.rm=true}},
   {k:'talk',npc:1,nx:gy.x+28,ny:gy.y+16,look:T,lines:[['Turbo',"Alright, alright! You still hit like a truck.",'smile'],['Turbo',"Monty was in here Tuesday. Scared. Said Silas Varga was running boats out to Wrenhold at night.",'worried'],
    ['Turbo',"Uh oh. Silas's crew heard you're back. They're outside.",'shock'],['Dez',"Gloves stay on, then.",'smirk']]},
   {k:'fn',enter(s){s.list=[];const n=Math.max(4,Math.round(8*DIFF.eN));for(let k=0;k<n;k++){const a=k/n*TAU;s.list.push(spawnBoxer("Silas's crew",{x:gy.x+Math.cos(a)*170,y:gy.y+Math.sin(a)*170},30))}},
    tgt(){let b=null,bd=1e9;for(const p of this.list||[])if(p.st!=='down'&&!p.rm){const d=hyp(p.x-P.x,p.y-P.y);if(d<bd){bd=d;b={x:p.x,y:p.y}}}return b},
    upd(s){const f=fistRules();if(f)return f;return s.list.every(p=>p.st==='down'||p.rm)},
    txtf(){return"Knock out Silas's crew, fists only ("+(this.list||[]).filter(p=>p.st!=='down'&&!p.rm).length+' left)'+downsTxt()},done(){M.fists=0}},
   {k:'talk',npc:1,nx:gy.x+28,ny:gy.y+16,look:T,lines:[['Turbo',"Westfield Flats looks after its own. Good to have you back, mate.",'smile'],['Turbo',"Mia at the hospital stitched Monty up last week. Somebody had given him a hiding. Ask her.",'worried']]}]}},
 /* ---------------- 5 · MIA ---------------- */
 {n:'Night Shift',who:'Mia',C:PSO,pay:1000,g:()=>door(PSO,'hospital'),gn:'Port Solano Hospital',refName:'the ambulance',minHp:.2,outro:'Tony has a plan for the police station. Meet him at Viper Tower',
  brief:"Mia's a nurse at Port Solano Hospital. A wharfie saw Monty taken, and Pratt's men are on their way to shut him up. Reach the witness first, then bring him back in the ambulance.",
  start(){nightFall(.93)},
  steps:()=>{const h=door(PSO,'hospital'),k=kelPt();return[
   {k:'talk',npc:1,nx:h.x+28,ny:h.y+16,look:{name:'Mia',shirt:'#2f5446',hair:'#24170f',hs:'pony',skin:'#d9a26e'},lines:[['Mia',"You're Dez? Monty talked about you nonstop. Mostly complaints.",'smirk'],
    ['Mia',"A wharfie called Kel saw Monty dragged into a van. Kel rang me, terrified. He's hiding up in The Heights.",'worried'],['Mia',"Pratt's men are already looking for him. Take the ambulance. It's quicker than it looks.",'']],done(){M.ref=spawnCarRef('van',roadNear(h,600),0,'#f2f2f2');M.ref.max=M.ref.hp}},
   {k:'car',ref:1,txt:'Get in the ambulance'},
   {k:'go',...k,r:90,ref:1,car:1,slow:1,time:80,timeFail:"Pratt's men got to Kel first",txt:'Get to Kel in The Heights before Pratt\'s men do'},
   {k:'talk',npc:1,nx:k.x+30,ny:k.y+20,look:{name:'Kel',shirt:'#ff8c1a',hair:'#5a5048',hat:'#2f4f6f',skin:'#e3ad7c'},lines:[['Kel',"You Mia's mate? Get me out of here!",'shock'],['Kel',"It was Pratt's lot. Real coppers, real badges. They threw your mate in a van and drove for the ferry.",'worried'],['Dez',"Hop in the back and hold on to something."]]},
   {k:'go',...h,r:90,ref:1,car:1,slow:1,wave:6,total:6,enter(){M.hostiles=Math.max(1,Math.round(2*DIFF.eN));M.hostT=3;M.hostLeft=6;toast("Pratt's men are after the ambulance!",'#ff8a7a')},done(){M.hostiles=0},txt:'Get Kel back to the hospital'},
   {k:'talk',npc:1,nx:h.x+28,ny:h.y+16,look:{name:'Mia',shirt:'#2f5446',hair:'#24170f',hs:'pony',skin:'#d9a26e'},lines:[['Mia',"Kel's safe. You did good.",'smile'],['Mia',"Pratt keeps a file on everything that leaves this harbour. If anyone wrote down where they took Monty, it's in that file.",'worried'],
    ['Dez',"Then I need to get inside a police station."],['Mia',"Tony rang. He says he can help with that. Of course he does.",'smirk']]}]}},
 /* ---------------- 6 · TONY ---------------- */
 {n:"Pratt's Patch",who:'Tony',C:PSO,pay:1200,g:VTD,gn:'Viper Tower',outro:'Fred is waiting at Nan\'s shop with the ute',
  brief:"Sergeant Dougie Pratt keeps his dirty file at the Port Solano police station. Tony's drive copies it in twenty-five seconds at the front desk. Stay close to it, then fight past two guards on the way out.",
  steps:()=>{const v=VTD(),cs=door(PSO,'police'),dk=copDesk();return[
   {k:'talk',npc:1,nx:v.x+28,ny:v.y+16,look:{name:'Tony',shirt:'#1f1d26',hair:'#1c1c1c',skin:'#d39a66',hs:'',suit:1},lines:[['Tony',"Pratt's on Silas's payroll. Everyone knows it. Nobody can prove it.",'smirk'],
    ['Tony',"Plug this drive into the front desk. Twenty-five seconds. Nobody looks up from their paperwork, so don't wander off.",''],['Dez',"And when they notice?"],['Tony',"Then you're a soldier. Act like one.",'smirk']]},
   {k:'go',...cs,r:60,txt:'Get to the Port Solano police station'},
   {k:'fn',enter(s){s.p=0;s.need=Math.round(25*TIMER_K);toast("Drive's in. Stay close while it copies",'#ffc93c')},tgt(){return dk},
    upd(s,dt){const inr=!P.car&&hyp(P.x-dk.x,P.y-dk.y)<140;if(inr)s.p+=dt;return s.p>=s.need},
    txtf(){const inr=!P.car&&hyp(P.x-dk.x,P.y-dk.y)<140;return(inr?"Copying Pratt's file: stay at the front desk ":"Get back to the front desk to keep copying ")+Math.floor(this.p/this.need*100)+'%'}},
   {k:'fn',enter(s){s.list=spawnGangAt(cs,2,null,{guards:true});heat=Math.max(heat,1.05);lastSeen=GT;for(const p of s.list){p.shirt='#22407a';p.hair='#0f1d3a';p.guard=true;if(p.hp)p.hp=Math.ceil(p.hp*.6);xTrack(p)}M.gangs=s.list;toast('File copied. Now get out','#7cfc9a')},
    tgt(){let b=null,bd=1e9;for(const p of this.list||[])if(p.st!=='down'&&!p.rm){const d=hyp(p.x-P.x,p.y-P.y);if(d<bd){bd=d;b={x:p.x,y:p.y}}}return b},
    tick(){if(heat>2.05)heat=2.05},upd(s){return s.list.every(p=>p.st==='down'||p.rm)},txtf(){return"Fight your way out of the station ("+(this.list||[]).filter(p=>p.st!=='down'&&!p.rm).length+' left)'}},
   {k:'lose',txt:'Lose the cops',tick(){if(heat>2.05)heat=2.05}},
   {k:'talk',lines:[['Tony',"I've read the file. Pratt's men put Monty on one of Silas's boats. Destination: Wrenhold.",'worried'],['Tony',"And now Pratt knows your face. Every road out of town is getting a roadblock.",''],['Dez',"Then I'll go through them.",'angry']]}]}},
 /* ---------------- 7 · FRED ---------------- */
 {n:'Get Out of Town',who:'Fred',C:PSO,pay:1500,fred:1,boxT:5,g:NAN,gn:"Nan's shop",refName:"Fred's ute",
  brief:"Pratt has sealed Port Solano. Fred's ute, Rusty in the back, and Pratt's whole force behind you. Smash through the roadblocks on Silver Road and get out past Kingsmere.",
  start(){fredGone()},
  steps:()=>{const n=NAN(),out=silverRoadPt(),tw=cMid(PSO),ux=out.x-tw.x,uy=out.y-tw.y,ul=Math.hypot(ux,uy)||1,clear=roadNear({x:out.x+ux/ul*2000,y:out.y+uy/ul*2000},900);return[
   {k:'talk',npc:1,nx:n.x+30,ny:n.y+18,look:{name:'Nan',shirt:'#2a8f9a',hair:'#d9d5cf',hs:'bun',skin:'#efc4a0'},lines:[['Nan',"Every copper in Port Solano is out. Pratt put your face on the telly.",'worried'],['Fred',"Ute's out front. I fly the plane, you drive the ute.",'smirk'],
    ['Dez',"Silver Road. Out past Kingsmere, then the Outback."],['Nan',"Bring Monty home, love. And bring the dog back clean.",'sad'],['Rusty',"Woof!"]],done(){fredJoin()}},
   {k:'car',ref:1,enter(){M.ref=spawnCarRef('ute',roadNear(n,600),0,'#c9b38a');M.ref.hp*=2.4;M.ref.armor=.22;M.ref.max=M.ref.hp},txt:"Get in Fred's ute",done(){heat=2.05;lastSeen=GT;bigMsg('PRATT WANTS YOU','Every copper in town is coming','#5ab0ff',2.4)}},
   {k:'go',...out,r:200,ref:1,car:1,enter(){M.refs=roadblocks({x:P.x,y:P.y},out,[.4,.75])},tick(){if(heat>2.05)heat=2.05},txt:"Smash through Pratt's roadblocks on Silver Road",done(){heat=Math.min(heat,1.05);lastSeen=GT;for(const c of cars)if(c.driver==='cop'&&!c.dead){c.chase=false;c.home=null;c.path=null;c.back=GT+40}toast('Past Kingsmere. Most of Pratt\'s cars turn back','#7cfc9a');if(M.refs)for(const c of M.refs){c.keep=false;c.mis=false}M.refs=null}},
   {k:'go',...clear,r:220,ref:1,car:1,txt:"Get clear of Pratt's patch",tick(){if(heat>1.05)heat=1.05},done(){heat=0;for(const c of cars)if(c.driver==='cop'&&!c.dead){c.chase=false;c.home=null;c.path=null;c.back=GT+60}toast('Pratt\'s last car gives up','#7cfc9a')}},
   {k:'talk',lines:[['Fred',"We're out! Port Solano's behind us!",'shock'],['Dez',"Next stop, the Outback. Then Wrenhold.",'smirk'],['Rusty',"Woof!"]]}]}}];
