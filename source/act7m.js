/* ================= GANGHEAT: ASHLANDS · ACT 7 (Ashfall) =================
   Mount Caldor erupts, the crews turn on Silas, and it ends at the top of Viper Tower with a choice. */
const ACT_BREAK6=44;
Object.assign(LOOKS,{
 Calloway:{name:'Calloway',shirt:'#3a3f4a',hair:'#4a3a32',skin:'#e0b48c',hs:'bob'},
 Pratt:{name:'Pratt',shirt:'#22407a',hair:'#2a2a2a',skin:'#d9a07a',hs:'buzz',hat:'#14233f'}});
const RIOT={shirt:'#1f2a44',hair:'#0f0f12',band:'#5ab0ff'};

/* ---------- the rooms of Viper Tower, carved out of the dark below the map ---------- */
const R7={f:[{x:1050,y:51850,w:900,h:560},{x:2100,y:51850,w:900,h:560},{x:3150,y:51850,w:900,h:560},{x:4200,y:51850,w:900,h:560}],
 roof:{x:3950,y:49350,w:1200,h:700},pent:{x:3950,y:50300,w:1200,h:760}};
for(const r of[...R7.f,R7.roof,R7.pent]){r.cx=r.x+r.w/2;r.cy=r.y+r.h/2}
R7.pent.exit={x:R7.pent.x+R7.pent.w-40,y:R7.pent.y+70};
const a7in=(r,x,y,pad)=>{pad=pad||0;return x>r.x-pad&&x<r.x+r.w+pad&&y>r.y-pad&&y<r.y+r.h+pad};
function t7room(x,y){for(const r of[...R7.f,R7.roof,R7.pent])if(a7in(r,x,y,30))return r;return null}
/* where the stairs are in each floor, and where you come in */
const a7stairs=r=>({x:r.x+r.w-70,y:r.y+60});
const a7entry=r=>({x:r.x+90,y:r.y+r.h-70});

/* ---------- places ---------- */
function redwellPt(){return a6memo('a7rw',()=>{const m=cityMid(RDW);a3ready(m,1400);return a6node(m.x,m.y,900)})}
function a7route(a,b){return roadRoute([a,b]).map(i=>({x:NODES[i].x,y:NODES[i].y}))}
function tremRoute(){return a6memo('a7tr',()=>a7route(caldorPt(),redwellPt()))}
function saltPt(){return a6memo('a7salt',()=>{a3ready(SALTF,1600);return clearPt(SALTF.x,SALTF.y,120,160)})}
function yardPt(){return a6memo('a7yard',()=>{const S=STATIONS.find(s=>s.n==='Redwell');if(S){a3ready(S,900);return nearestLand(S.x+70,S.y+70,300)}return redwellPt()})}
function convoyRoute(){return a6memo('a7cv',()=>a7route(redwellPt(),mrbPt()))}
/* a point some distance along a list of points, with the direction it faces */
function a7along(L,d){let k=0;while(k<L.length-2){const l=hyp(L[k+1].x-L[k].x,L[k+1].y-L[k].y);if(d<=l)break;d-=l;k++}
 const A=L[k],B=L[Math.min(k+1,L.length-1)],l=hyp(B.x-A.x,B.y-A.y)||1,f=clamp(d/l,0,1);return{x:lerp(A.x,B.x,f),y:lerp(A.y,B.y,f),a:Math.atan2(B.y-A.y,B.x-A.x)}}
function a7len(L){let s=0;for(let k=1;k<L.length;k++)s+=hyp(L[k].x-L[k-1].x,L[k].y-L[k-1].y);return s}
function a7live(list){return(list||[]).filter(p=>p&&p.st!=='down'&&!p.rm)}

/* ---------- moving between rooms: a short fade to black and back ---------- */
function a7put(x,y,a){if(P.car){P.car.driver=null;P.car.thr=0;P.car=null}P.x=x;P.y=y;P.vx=P.vy=0;if(a!=null)P.a=a;cam.x=x;cam.y=y;
 if(typeof MONTY!=='undefined'&&MONTY&&!MONTY.rm&&!MONTY.inCar){MONTY.x=x+26;MONTY.y=y+20}}
/* a gunman in a room: Silas's men and Pratt's riot squad */
function a7man(r,o){let x=0,y=0;for(let t=0;t<20;t++){x=r.x+R(r.w*.35,r.w-60);y=r.y+R(80,r.h-80);if(!hitWorld(x,y,14))break}return xTrack(mkPed(x,y,{gang:true,st:'gchase',armed:true,keep:true,mis:true,hp:28*DIFF.eHp,...SILAS5,...(o||{})}))}
/* Monty takes over when Dez goes down, once per part of the tower */
function a7takeover(s,where){if(s.swap){P.hp=Math.max(P.hp,25);failMission('Dez and Monty both went down '+where);return true}
 s.swap=1;if(typeof MONTY!=='undefined'&&MONTY&&!MONTY.rm){const m=MONTY,px=P.x,py=P.y;P.x=m.x;P.y=m.y;m.x=px;m.y=py;a7fixLook();for(const k of['shirt','hair','hs','skin']){const v=P[k];P[k]=m[k];m[k]=v}A5ME.n=A5ME.n==='Dez'?'Monty':'Dez';m.kname=A5ME.n==='Dez'?'MONTY':'DEZ'}
 P.hp=P.maxHp||100;P.ar=Math.max(P.ar||0,40);P.hurt=0;for(const q of M.xp||[])if(q.st!=='down'&&!q.rm&&q.gang){const a=Math.atan2(q.y-P.y,q.x-P.x);q.x+=Math.cos(a)*60;q.y+=Math.sin(a)*60}
 bigMsg('DOWN!',(A5ME.n==='Monty'?'Monty':'Dez')+' takes over. Go down again and it\'s over','#ff8a7a',2);sfx('punch');return true}

MIS.push(
 /* ---------------- 45 · VALE ---------------- */
 {n:'Tremors',who:'Vale',C:RDW,pay:8000,g:caldorPt,gn:'Caldor Springs',outro:'Caldor Springs is empty, and Mount Caldor is pouring lava',
  brief:"Mount Caldor is erupting and Caldor Springs is full of people. Drive three busloads down the mountain road to Redwell, one trip at a time. The lava creeps a little closer every trip. Lose the bus, or let the lava reach the bus stop before the last trip, and it's over.",
  start(){WX.state='clear'},
  steps:()=>{const c=caldorPt();return[
   a2talk(c,'Vale',[['Vale',"Three days of shaking, and now this. Look at the crater, Dez. It's glowing.",'worried'],['Dez',"How long have we got?"],
    ['Vale',"Minutes, maybe less. The lava's coming down the east side, straight at the town.",'worried'],['Vale',"There's a coach at the stop and three loads of people. Get them down to Redwell. I'll keep them in line.",''],
    ['Dez',"Three trips. Got it."]],{done(){M.a6ash=1}}),
   {k:'car',ref:1,txt:'Get in the coach',enter(){const q=nearestLand(c.x+60,c.y+50,240);M.ref=spawnCarRef('bus',q,0,'#2f5d8a');M.ref.hp=M.ref.max=320;M.act.refName='the coach';M.a6ash=1}},
   {k:'fn',ref:1,hold:1,enter(s){s.L=tremRoute();s.stop=c;s.drop=redwellPt();s.trip=0;s.load=0;s.wt=0;s.el=0;s.tot=Math.round(150*DIFF.time);s.pools=[];M.a7pools=s.pools;
     M.a7lava={f:0,to:{x:c.x,y:c.y}};M.a6ash=1;s.crowd=[];a7crowd(s);bigMsg('TREMORS','Three busloads to Redwell','#ff8a5a',2.4)},
    tgt(){if(P.car!==M.ref&&M.ref)return{x:M.ref.x,y:M.ref.y,car:1};return this.load?this.drop:this.stop},
    upd(s,dt){const b=M.ref;if(!b||b.dead)return'The coach got wrecked';s.el+=dt;M.a7lava.f=clamp(s.el/s.tot,0,1);
     if(M.a7lava.f>=1&&!(s.trip===2&&s.load))return'The lava cut the road before the last trip';
     for(const p of s.pools){if(hyp(b.x-p.x,b.y-p.y)<p.r+b.l*.3){b.hp-=7*DIFF.dmg*dt;if(Math.random()<dt*6)part(b.x+R(-14,14),b.y+R(-14,14),R(-30,30),R(-60,-20),.6,R(3,6),'#ffb02e','ember')}}
     if(Math.random()<.4)part(cam.x+R(-500,500),cam.y+R(-400,400),R(-20,20),R(30,60),R(1.5,2.5),R(2,4),'#8a8580','dust');
     const at=s.load?s.drop:s.stop,near=P.car===b&&hyp(b.x-at.x,b.y-at.y)<(s.load?110:80)&&Math.abs(b.spd||0)<45;
     s.wt=near?s.wt+dt:0;
     if(s.wt>1.4){s.wt=0;sfx('door');
      if(!s.load){s.load=1;for(const p of s.crowd)p.rm=true;s.crowd=[];toast('Everyone\'s on board. Get them to Redwell','#7cfc9a')}
      else{s.load=0;s.trip++;a7spill(s);if(s.trip>=3)return true;
       toast('Trip '+s.trip+' of 3 done. Back up for the next lot','#7cfc9a');a7crowd(s);
       /* the lava creeps further down the road every trip */
       const len=a7len(s.L);for(let d=len*(.06+.1*(s.trip-1));d<len*(.06+.1*s.trip);d+=70){if(Math.random()<.35)continue;const q=a7along(s.L,d),sd=Math.random()<.5?-1:1,o=R(0,34);s.pools.push({x:q.x-Math.sin(q.a)*sd*o,y:q.y+Math.cos(q.a)*sd*o,r:R(24,36),t:5})}
       callSay([['Vale',s.trip===1?"(on the radio) The lava's on the road behind you. Keep to the edges.":"(on the radio) Last lot, Dez! It's nearly at the stop!",'worried']])}}
     return false},
    txtf(){const left=Math.max(0,Math.ceil(this.tot*(1-(M.a7lava?M.a7lava.f:0))));
     return(P.car!==M.ref?'Get back in the coach':this.load?'Drive the people down to Redwell':'Pick up the next load at the Caldor Springs bus stop')+' · trip '+Math.min(3,(this.trip||0)+1)+' of 3'+(this.trip===2&&this.load?'':' · lava at the stop in '+left+'s')+' · coach '+Math.max(0,Math.round(M.ref?M.ref.hp/M.ref.max*100:0))+'%'},
    done(){for(const p of this.crowd||[])p.rm=true;M.a7lava=null;M.a7pools=null;M.a6ash=0}},
   {k:'talk',lines:[['Vale',"(on the radio) That's everyone. Every single one. Thank you.",''],['Dez',"Where are you?"],
    ['Vale',"(on the radio) Heading for the salt flats with Hollis. Fred says she can fly us out from the old strip, if the ash lets her.",'worried'],['Dez',"Then I'll meet you there."]]}]}},

 /* ---------------- 46 · FRED ---------------- */
 {n:'Ashfall',who:'Fred',C:RDW,pay:10000,g:saltPt,gn:'the salt flats airstrip',outro:'Vale and Hollis are out. Calloway wants a word in Redwell',
  brief:"Play as Monty. The ash cloud is so thick you can barely see your hand. Hold the salt flats airstrip until Fred can land, then get Prof. Vale and Hollis aboard her helicopter under fire. If Vale or Hollis go down, or Fred's helicopter is hit three times, it's over.",
  start(){a6asMonty();M.a7ashK=1},
  steps:()=>{const sp=saltPt();return[
   a2talk(sp,'Hollis',[['Hollis',"Monty! Silas's men followed us out here. They want Vale's data and they want me quiet.",'worried'],['Monty',"Where's Fred?"],
    ['Fred',"(on the radio) Up here in the soup! I can't see the ground. Keep them busy till it thins a bit, then I'm coming in.",'worried'],['Monty',"You heard her. Heads down, both of you.",'']]),
   {k:'fn',fight:1,hold:1,time:100,enter(s){s.F={x:sp.x,y:sp.y};M.a7ashK=1;s.vale=xTrack(mkPed(sp.x-30,sp.y+10,{npc:true,keep:true,shopkeep:1,kname:'VALE',st:'idle',...LOOKS.Vale}));s.vale.hp=100;
     s.hol=xTrack(mkPed(sp.x+30,sp.y+10,{npc:true,keep:true,shopkeep:1,kname:'HOLLIS',st:'idle',...LOOKS.Hollis}));s.hol.hp=100;M.a4inf=s.vale;s.list=[];s.sp=3;bigMsg('ASHFALL','Hold the strip until Fred can land','#c9c3bc',2.4)},
    tgt(){let b=null,bd=1e9;for(const p of this.list||[]){if(p.st==='down'||p.rm)continue;const d=hyp(p.x-this.F.x,p.y-this.F.y);if(d<bd){bd=d;b={x:p.x,y:p.y}}}return b||this.F},
    upd(s,dt){a3calm(900);heat=0;M.timer-=dt;if(s.vale.hp<=0){s.vale.st='down';return'Prof. Vale went down'}if(s.hol.hp<=0){s.hol.st='down';return'Hollis went down'}
     a7wave(s,dt,[s.vale,s.hol],Math.round(3*DIFF.eN),[3.5,5.5]);
     if(M.timer<=0){M.timer=0;return true}return false},
    txtf(){return'Hold the airstrip · Fred lands in '+Math.max(0,Math.ceil(M.timer||0))+'s · Vale '+Math.max(0,Math.round(this.vale?this.vale.hp:0))+'% · Hollis '+Math.max(0,Math.round(this.hol?this.hol.hp:0))+'%'},
    done(){M.a4inf=null}},
   {k:'fn',fight:1,enter(s){const prev=M.steps[M.si-1];s.vale=prev.vale;s.hol=prev.hol;s.list=prev.list||[];s.F=prev.F;
     const q=nearestLand(s.F.x+R(-200,200),s.F.y-240,300);s.heli=mkCar('heli',q.x,q.y,0,null,'#ff5a36');s.heli.keep=true;s.heli.mis=true;s.heli.noEnter=1;s.heli.hp=s.heli.max=900;s.hp0=s.heli.hp;s.hits=0;s.hitT=-9;s.sp=4;
     for(const p of[s.vale,s.hol]){p.xu=a6follow;p.st='walk'}bigMsg('FRED IS DOWN!','Get Vale and Hollis to the helicopter','#ffc93c',2.4);sfx('whoosh')},
    tgt(){return this.heli?{x:this.heli.x,y:this.heli.y}:null},
    upd(s,dt){a3calm(900);heat=0;if(s.vale.hp<=0)return'Prof. Vale went down';if(s.hol.hp<=0)return'Hollis went down';const h=s.heli;
     if(h.hp<s.hp0-1){if(GT-s.hitT>.6){s.hits++;s.hitT=GT;sfx('crash',.6);toast(s.hits>=3?'':'The helicopter took a hit ('+s.hits+' of 3)','#ff8a7a')}h.hp=s.hp0}
     if(s.hits>=3)return"Fred's helicopter took too many hits";
     a7wave(s,dt,[s.vale,s.hol,h],Math.round(2*DIFF.eN),[4,6]);
     for(const p of a7live(s.list))if(hyp(p.x-h.x,p.y-h.y)<300&&Math.random()<dt*.18*DIFF.eAcc){s.hits++;toast(s.hits>=3?'':'The helicopter took a hit ('+s.hits+' of 3)','#ff8a7a');for(let k=0;k<6;k++)part(h.x,h.y,R(-90,90),R(-90,90),.4,R(3,5),'#ffd166','spark')}
     const ok=[s.vale,s.hol].every(p=>hyp(p.x-h.x,p.y-h.y)<90)&&hyp(P.x-h.x,P.y-h.y)<110;return ok},
    txtf(){return'Get Vale and Hollis to Fred\'s helicopter · hits '+(this.hits||0)+' of 3 · Vale '+Math.max(0,Math.round(this.vale?this.vale.hp:0))+'% · Hollis '+Math.max(0,Math.round(this.hol?this.hol.hp:0))+'%'},
    done(){for(const p of[this.vale,this.hol])if(p)p.rm=true;if(this.heli){this.heli.rm=true;const i=cars.indexOf(this.heli);if(i>=0)cars.splice(i,1)}M.a7ashK=0}},
   {k:'talk',lines:[['Fred',"(on the radio) Got them both! Strapped in and grumpy. We're climbing out of the ash now.",'smile'],['Vale',"(on the radio) My readings are safe. Hollis is shaking, but he's alive.",''],
    ['Fred',"(on the radio) Monty, there's a detective in Redwell asking for Dez by name. Calloway. She sounds serious.",'worried'],['Monty',"They always do.",'smirk']]}]}},

 /* ---------------- 47 · CALLOWAY ---------------- */
 {n:'The Convoy',who:'Calloway',C:RDW,pay:50000,g:yardPt,gn:'the Redwell rail yards',outro:"Silas's money is in Calloway's hands. Dolly is waiting at the Old Wharf",
  brief:"DI Ruth Calloway can't touch Silas while he owns the courts, but his money can hang him. Six armoured trucks are carrying it across the desert to a ship at Marrin Bay. Shoot out their tyres, clear the guards and stop every truck before it gets there. If one truck reaches Marrin Bay, it's over.",
  start(){M.a6ash=1},
  steps:()=>{const y=yardPt();return[
   a2talk(y,'Calloway',[['Calloway',"Dez Halloran. I've been one step behind you since Port Solano.",''],['Dez',"You've got ash in your hair, Detective."],
    ['Calloway',"The whole country has ash in its hair. Listen. I have Pratt's file and Silas's ledgers, and I can't touch him while he owns the courts.",'angry'],
    ['Calloway',"But he's running. Six armoured trucks with every dollar he owns, heading for a ship at Marrin Bay.",''],
    ['Calloway',"Stop that convoy with his money in it, and I can make it stick.",'smirk'],['Dez',"I'll need a fast car."],['Calloway',"Behind the signal box. Don't crash it. It's evidence.",'smirk']],
    {done(){const q=nearestLand(y.x+60,y.y-40,220);const c=mkCar('sports',q.x,q.y,0,null,'#1d3557');c.keep=true;c.mis=true;c.hp*=2.4;c.max=c.hp;c.armor=.22;(M.refs=M.refs||[]).push(c);M.a7fast=c}}),
   {k:'car',txt:'Get in the fast car behind the signal box',get at(){return M.a7fast?{x:M.a7fast.x,y:M.a7fast.y}:y}},
   {k:'fn',fight:1,enter(s){s.L=convoyRoute();s.len=a7len(s.L);s.v=TY.armored.max*.5*DIFF.race;s.trucks=[];const lead=s.len*.15;
     for(let k=0;k<6;k++){const d=lead-k*150,q=a7along(s.L,d);const c=mkCar('armored',q.x,q.y,q.a,null,'#4a4e58');c.keep=true;c.mis=true;c.noEnter=1;c.hp=c.max=300*DIFF.eHp;c.cv={d,stop:0,guards:[],clear:0};s.trucks.push(c)}
     M.refs=s.trucks.slice();M.a7conv=s.trucks;bigMsg('THE CONVOY','Stop all six trucks before Marrin Bay','#ffc93c',2.6);callSay([['Calloway',"(on the radio) They're on the Red Spine, heading west. Tyres first, then the guards.",'']],1)},
    tgt(){let b=null,bd=1e9;const tp=P.car||P;for(const c of this.trucks||[]){if(c.cv.clear)continue;const g=a7live(c.cv.guards);const t=g.length?g[0]:c;const d=hyp(t.x-tp.x,t.y-tp.y);if(d<bd){bd=d;b={x:t.x,y:t.y}}}return b},
    upd(s,dt){let cleared=0;
     for(const c of s.trucks){const cv=c.cv;
      if(!cv.stop){cv.d+=s.v*dt;if(cv.d>=s.len)return'A truck reached Marrin Bay with the money';const q=a7along(s.L,cv.d);c.x=q.x;c.y=q.y;c.a=q.a;c.vx=Math.cos(q.a)*s.v;c.vy=Math.sin(q.a)*s.v;c.spd=s.v;c.thr=0;c.steer=0;
       if(c.dead||c.hp<=c.max*.55){cv.stop=1;c.vx=c.vy=0;c.spd=0;sfx('crash',vol(c.x,c.y));for(let k=0;k<10;k++)part(c.x,c.y,R(-90,90),R(-90,90),R(.3,.7),R(3,6),'#2a2a2a','smoke');
        for(const sd of[-1,1]){const px=-Math.sin(c.a),py=Math.cos(c.a),g=nearestLand(c.x+px*sd*34,c.y+py*sd*34,120);cv.guards.push(xTrack(mkPed(g.x,g.y,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,...SILAS5,rng:300,xu:a3gunU})))}
        toast('A truck is stopped. Clear its guards','#ffc93c')}}
      else{c.vx=c.vy=0;c.spd=0;if(!cv.clear&&!a7live(cv.guards).length){cv.clear=1;toast('Truck clear! '+(s.trucks.filter(t=>t.cv.clear).length)+' of 6','#7cfc9a')}}
      if(cv.clear)cleared++}
     a7allies(s,dt);return cleared>=6},
    txtf(){const t=this.trucks||[],n=t.filter(c=>c.cv.clear).length,run=t.filter(c=>!c.cv.stop);let lead=0;for(const c of run)lead=Math.max(lead,c.cv.d);
     return'Stop the convoy · '+n+' of 6 trucks cleared'+(run.length?' · lead truck '+fmtDist(Math.max(0,this.len-lead)*MPU,1)+' from Marrin Bay · shoot the tyres':' · clear the guards')},
    done(){M.a7conv=null;M.a7ally=null;for(const c of this.trucks||[]){c.keep=false;c.mis=false}for(const a of this.allies||[]){a.c.rm=true;const i=cars.indexOf(a.c);if(i>=0)cars.splice(i,1)}}},
   {k:'talk',lines:[['Calloway',"(on the radio) Six trucks. Forty million dollars, give or take. Ledgers, money, and a ship's captain who's talking already.",'smile'],
    ['Calloway',"(on the radio) It sticks now, Halloran. All of it. But Silas has gone back to Port Solano. To Viper Tower.",''],
    ['Dez',"Then that's where it ends."],['Calloway',"(on the radio) My officers can hold the lobby. Getting to the top is your problem. Talk to Dolly. She has boats.",'']]}]}},

 /* ---------------- 48 · DOLLY ---------------- */
 {n:'Harbour Lights',who:'Dolly',C:PSO,pay:15000,g:()=>wharfPt(),gn:'the Old Wharf, Port Solano',outro:'The harbour is open. Tony is waiting at Viper Tower',
  brief:"Silas's patrol boats hold Port Solano harbour, and the chain across the mouth closes in five minutes. Lead Dolly's boats in at night and sink eight patrol boats before it shuts. If Dolly's boat sinks, it's over.",
  start(){nightFall(.95)},
  steps:()=>{const w=wharfPt();return[
   a2talk(w,'Dolly',[['Dolly',"Well, well. The soldier who ruined my best night at the tables. Silas's boats are in my harbour, love.",'smirk'],
    ['Dez',"Calloway says you have boats."],['Dolly',"I have boats, I have grudges and I have five minutes before Silas closes the harbour chain.",''],
    ['Dolly',"Take the jet boat. Sink his patrols, and I'll follow you in. Don't let them sink me. I'm too old to swim.",'smirk']]),
   {k:'car',ref:1,boat:1,txt:'Get in the jet boat',enter(){M.ref=spawnCarRef('jetboat',w,0,'#ff5a7a');M.ref.hp=M.ref.max=260;M.act.refName='the jet boat'}},
   {k:'fn',fight:1,time:450,timeFail:'The harbour chain closed',enter(s){const q=nearestWater(w.x+60,w.y+60,600)||w;s.dolly=mkCar('mobboat',q.x,q.y,0,null,'#7a1530');s.dolly.keep=true;s.dolly.mis=true;s.dolly.noEnter=1;s.dolly.hp=s.dolly.max=420;
     s.pb=[];s.sunk=0;s.made=0;s.sp=2;s.dcd=2;M.a7dolly=s.dolly;bigMsg('HARBOUR LIGHTS','Sink eight patrol boats before the chain closes','#ff5a7a',2.6)},
    tgt(){let b=null,bd=1e9;for(const c of this.pb||[]){if(c.dead||c.sunk||c.gone)continue;const d=hyp(c.x-P.x,c.y-P.y);if(d<bd){bd=d;b={x:c.x,y:c.y}}}return b||(this.dolly?{x:this.dolly.x,y:this.dolly.y}:null)},
    upd(s,dt){const D=s.dolly;if(D.dead||D.sunk||D.hp<=0)return"Dolly's boat sank";a7dollyFollow(D,dt);
     const live=s.pb.filter(c=>!c.dead&&!c.sunk&&c.hp>0&&!c.gone);
     for(const c of s.pb){if(c.gone)continue;if(c.dead||c.sunk||c.hp<=0){c.gone=1;s.sunk++;sfx('splash');toast('Patrol boat down! '+s.sunk+' of 8','#7cfc9a');continue}
      a3boatGun(c,dt,280);if(hyp(c.x-D.x,c.y-D.y)<260){c.dc=(c.dc===undefined?R(1,2):c.dc)-dt;if(c.dc<=0){c.dc=R(1.8,2.8)/DIFF.eAcc;D.hp-=9*DIFF.dmg;const a=Math.atan2(D.y-c.y,D.x-c.x);for(let k=0;k<4;k++)part(lerp(c.x,D.x,k/4),lerp(c.y,D.y,k/4),0,0,.12,3,'#fff2a8','flash');sfx('shot',vol(c.x,c.y)*.6)}}}
     s.sp-=dt;if(s.made<8&&live.length<Math.round(3*Math.min(1.3,DIFF.eN))&&s.sp<=0){s.sp=live.length?R(5,8):R(1.5,2.5);const a=R(0,TAU),tp=P.car||P,q=nearestWater(tp.x+Math.cos(a)*R(650,900),tp.y+Math.sin(a)*R(650,900),500);
      if(q&&!boatBlocked(q.x,q.y)){s.pb.push(a3boat('boat',q,a+PI,'#22407a',{hp:70*DIFF.eHp,max:70*DIFF.eHp,leash:240,noEnter:1}));s.made++}}
     return s.sunk>=8},
    txtf(){const t=Math.max(0,Math.ceil(M.timer||0));return(P.car!==M.ref?'Get back in the jet boat':'Sink Silas\'s patrol boats')+' · '+(this.sunk||0)+' of 8 · chain closes in '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+' · Dolly\'s boat '+Math.max(0,Math.round(this.dolly?this.dolly.hp/this.dolly.max*100:0))+'%'},
    done(){M.a7dolly=null;for(const c of this.pb||[])a3drop(c);if(this.dolly){this.dolly.keep=false;this.dolly.mis=false}}},
   {k:'talk',lines:[['Dolly',"(on the radio) Ha! Look at them sink. The harbour's mine again, and the chain's staying open.",'smile'],
    ['Tony',"(on the phone) Halloran. Calloway's officers have the lobby. Fred's in the air. Dolly's boats are in.",''],['Tony',"(on the phone) Meet me at the tower door. We take it back floor by floor.",'angry']]}]}},

 /* ---------------- 49 · TONY ---------------- */
 {n:'Floor by Floor',who:'Tony',C:PSO,pay:20000,g:VTD,gn:'Viper Tower',outro:'Pratt is finished. Silas is on the roof',
  brief:"Fight up all 88 floors of Viper Tower in four sections. Monty is with you, and if one of you goes down the other takes over, but there are no checkpoints inside a section. Pratt and his riot squad are waiting on the stairs near the top. If Dez and Monty both go down in the same section, it's over.",
  steps:()=>{const v=VTD();return[
   a2talk(v,'Tony',[['Tony',"Calloway's people hold the lobby. Everything above it is Silas's.",'angry'],['Tony',"Eighty-eight floors. The lifts are dead, so it's the stairs.",''],
    ['Monty',"Eighty-eight. Course it is.",'smirk'],['Tony',"Pratt's up there somewhere with his riot squad. He has nowhere left to run, so he'll fight.",'worried'],['Dez',"Let's go, Monty."]]),
   {k:'fn',fight:1,hold:1,enter(s){s.sec=-1;s.swap=0;s.list=[];M.a7tower=s;M.a7save=()=>a7takeover(s,'in the same section');a7next(s)},
    tgt(){if(s7busy())return null;const r=R7.f[Math.max(0,this.sec)];const l=a7live(this.list);if(l.length){let b=l[0],bd=1e9;for(const p of l){const d=hyp(p.x-P.x,p.y-P.y);if(d<bd){bd=d;b=p}}return{x:b.x,y:b.y}}return a7stairs(r)},
    upd(s,dt){heat=0;if(s7busy()||s.sec<0)return false;const r=R7.f[s.sec];
     if(!a7in(r,P.x,P.y,40)){a7put(a7entry(r).x,a7entry(r).y)}
     const l=a7live(s.list);if(!l.length&&!s.open){s.open=1;sfx('blip');toast(s.sec<3?'Floor clear. Up the stairs':'Pratt is down. Up the stairs','#7cfc9a')}
     if(s.boss&&s.boss.st==='down'&&!s.bossDone){s.bossDone=1;say&&say(s.boss,'Alright! Alright...','#ffe08a')}
     if(s.open){const st=a7stairs(r);if(hyp(P.x-st.x,P.y-st.y)<55){if(s.sec>=3)return true;a7next(s)}}return false},
    txtf(){const n=['floors 1 to 22','floors 23 to 44','floors 45 to 66','floors 67 to 88'][Math.max(0,this.sec)];const l=a7live(this.list).length;
     return'Viper Tower, '+n+' · '+(l?l+' left':'take the stairs')+(this.swap?' · '+A5ME.n+' is the last one standing':'')},
    done(){M.a7tower=null;M.a7save=null;M.a7lit=null}},
   {k:'talk',lines:[['Pratt',"You've got nothing on me, Halloran. I'm the law in this town.",'angry'],['Dez',"Calloway has your file. You're not anything any more."],
    ['Monty',"Roof's up there. I can hear the helicopter.",'worried'],['Tony',"(on the phone) Silas is up top. Turbo's with him. Finish it.",'angry']]}]}},

 /* ---------------- 50 · TONY ---------------- */
 {n:'The Big Boss',who:'Tony',C:PSO,pay:0,auto:1,g:VTD,gn:'the roof of Viper Tower',
  brief:"Beat Turbo by the helicopter with your fists, then take on Silas and his last six bodyguards in the penthouse as the windows blow in. Don't let Silas reach his helicopter. Then make the final choice.",
  start(){M.downs=0},
  steps:()=>{return[
   {k:'fn',enter(s){s.t=0;a7fade(()=>{const r=R7.roof;a7put(r.x+120,r.y+r.h-90,-PI/2);a7roofSet()})},upd(s,dt){s.t+=dt;return s.t>1&&!s7busy()},txtf(){return'Up to the roof'}},
   {k:'talk',lines:[['Turbo',"Dez. Took you long enough.",'sad'],['Dez',"Get out of the way, Turbo. This is between me and Silas."],
    ['Turbo',"He's got my mum's house, Dez. He's got everything on me. If I let you past, I've got nothing.",'angry'],['Turbo',"So come on, then. Fists. Like the old gym.",'angry']]},
   {k:'fn',fight:1,enter(s){const r=R7.roof;s.T=spawnBoxer('Turbo',{x:r.x+r.w*.55,y:r.cy},160,{boss:true,...LOOKS.Turbo});s.T.x=r.x+r.w*.55;s.T.y=r.cy;bigMsg('TURBO','Fists only. Three knockdowns and you lose','#ff6b6b',2.4)},
    tgt(){return this.T?{x:this.T.x,y:this.T.y}:null},
    upd(s,dt){const f=fistRules();if(f)return f;if(!a7in(R7.roof,P.x,P.y,40))a7put(R7.roof.cx,R7.roof.cy);return s.T.st==='down'},
    txtf(){return'Knock Turbo down. Fists only'+downsTxt()},done(){M.fists=0}},
   {k:'talk',lines:[['Turbo',"Alright. Alright. You win. You always did.",'sad'],['Turbo',"Go on, then. Finish it. Or hand me to the copper on the stairs. I'd deserve it.",'sad']]},
   {k:'choice',prompt:"Turbo is on the floor of the roof, done. Your best mate, before all this.",opts:[{id:'a7spare',label:'Let him go',sub:'He tells Calloway everything, and walks free'},{id:'a7leave',label:'Leave him for Calloway',sub:'He goes down with Silas'}]},
   {k:'fn',enter(s){s.on=0},upd(s,dt){if(!s.on){s.on=1;const L=P.a7turbo==='leave'?A7TURBO_LEAVE:A7TURBO_SPARE;TALK.on=true;TALK.lines=L;TALK.i=0;TALK.t=0;TALK.cine=null;TALK.ct=0;return false}return!TALK.on},txtf(){return''},
    done(){for(const q of M.xp||[])if(q.name==='Turbo')q.rm=true}},
   {k:'fn',fight:1,hold:1,enter(s){s.t=0;s.ready=0;M.fists=0;const gw=[2,3,1].find(n=>P.own&&P.own[n]&&P.ammo[n]>0);if(gw)P.w=gw;a7fade(()=>{const r=R7.pent;a7put(r.x+90,r.y+r.h-80,-PI/2);a7pentSet(s);s.ready=1})},
    tgt(){if(!this.ready)return null;const l=a7live(this.list);if(l.length){let b=l[0],bd=1e9;for(const p of l){const d=hyp(p.x-P.x,p.y-P.y);if(d<bd){bd=d;b=p}}return{x:b.x,y:b.y}}return this.silas?{x:this.silas.x,y:this.silas.y}:null},
    upd(s,dt){heat=0;if(!s.ready||s7busy())return false;s.t+=dt;const r=R7.pent,S=s.silas;if(!a7in(r,P.x,P.y,40))a7put(r.cx,r.cy);
     if(S.st==='down')return true;const ex=R7.pent.exit;if(hyp(S.x-ex.x,S.y-ex.y)<34)return'Silas reached his helicopter';
     if(!s.run&&(a7live(s.list).length<=2||s.t>40)){s.run=1;S.xu=a7silasRun;say&&say(S,'The helicopter! Now!','#ffe08a');toast('Silas is running for the roof stairs. Stop him!','#ff8a7a')}
     if(Math.random()<dt*1.5)part(r.x+R(0,r.w),r.y+20,R(-30,30),R(60,160),R(.6,1.2),R(2,4),'#c9d6e3','spark');
     return false},
    txtf(){if(!this.ready)return'Down to the penthouse';const l=a7live(this.list).length;return this.run?'Stop Silas before he reaches the roof stairs':'Take down Silas\'s bodyguards'+(l?' · '+l+' left':'')+' · Silas is behind the desk'},
    done(){M.a7pent=null}},
   {k:'talk',lines:[['Silas',"Enough. Enough! Look out of the window, Dez. Look at it.",'angry'],['Silas',"The mountain is burning the whole west of this country, and the money will rebuild it. My money.",''],
    ['Silas',"So here's my offer. Everything. The tower, the crews, the whole country. You've beaten me. Take my chair.",'smirk'],
    ['Monty',"Dez. Calloway's on the stairs. Don't you dare.",'worried']]},
   {k:'choice',prompt:"Silas Varga is on his knees, with Mount Caldor glowing behind him. He offers you everything.",opts:[{id:'a7hand',label:'Hand him over',sub:'Give Silas to DI Calloway'},{id:'a7take',label:'Take his place',sub:'The tower, the crews, the whole country'}]},
   {k:'fn',enter(s){s.ph=0},upd(s,dt){const take=P.a7end==='take';
     if(s.ph===0){s.ph=1;a7talk(take?A7END_B:A7END_A,take?'offer':'arrest');return false}
     if(s.ph===1&&!TALK.on){s.ph=2;s.t=0;a7fade(()=>{s.ph=3})}
     if(s.ph===3){s.ph=4;a7talk(take?A7EPI_B:(P.a7turbo==='leave'?A7EPI_A2:A7EPI_A),take?'endB':'endA');return false}
     return s.ph===4&&!TALK.on},txtf(){return''}}]}});
function a7talk(L,cine){TALK.on=true;TALK.lines=L;TALK.i=0;TALK.t=0;TALK.cine=cine||null;TALK.ct=0;M.talkDone=false}
const A7TURBO_SPARE=[['Dez',"Go home, Turbo. Tell Calloway everything you know about Silas, and nobody touches your mum's house."],['Turbo',"...Yeah. Yeah, I will. Thanks, mate.",'sad'],
 ['Turbo',"He's downstairs in the penthouse. Six of his best with him.",''],['Monty',"Windows are rattling. The whole tower's shaking.",'worried']];
const A7TURBO_LEAVE=[['Dez',"You made your choice when you stood with him. Calloway can have you."],['Turbo',"...Fair enough. Fair enough.",'sad'],
 ['Turbo',"He's downstairs in the penthouse. Six of his best with him.",''],['Monty',"Windows are rattling. The whole tower's shaking.",'worried']];
const A7EPI_A=[['Nan',"Radio says the mountain's finally going quiet, love.",'smile'],['Dez',"So is everything else, Nan."],
 ['Monty',"Turbo gave Calloway the lot. Every name. He's down the gym already, teaching kids to box.",'smile'],['Monty',"Told you. Beers tomorrow.",'smile'],['Nan',"Not in my shop, you don't. Tea. Both of you.",'smirk']];
const A7EPI_A2=[['Nan',"Radio says the mountain's finally going quiet, love.",'smile'],['Dez',"So is everything else, Nan."],
 ['Monty',"Silas and Turbo, same court, same day. Calloway's grinning about it.",''],['Monty',"Told you. Beers tomorrow.",'smile'],['Nan',"Not in my shop, you don't. Tea. Both of you.",'smirk']];
const A7EPI_B=[['Dez',"Every crew in the Ashlands pays me now. Dolly. Kessler. Even Tony.",''],['Dez',"Monty flew home to New Zealand. He won't take my calls.",'sad'],
 ['Dez',"Look at it out there, Rusty. Still burning.",'sad'],['Dez',"...The phone again. Let it ring.",'']];
const A7END_A=[['Calloway',"Silas Varga, you're under arrest. Mind the glass on your way out.",'smile'],['Silas',"You'll be sorry, Halloran. Every one of you.",'angry'],
 ['Dez',"Not today."],['Monty',"Beers tomorrow, mate. Nan's shop. I'm buying.",'smile']];
const A7END_B=[['Dez',"Deal."],['Silas',"I knew you'd see sense. Now, about the...",'smirk'],['Dez',"I said I'd take your chair. I didn't say you could keep it."],
 ['Monty',"...I'm going home, Dez. Don't call me.",'sad']];
/* the people waiting at the Caldor Springs bus stop, and the ones getting off at Redwell */
function a7crowd(s){const c=s.stop;for(let k=0;k<6;k++){const q=nearestLand(c.x+R(-60,60),c.y+R(-60,60),160);s.crowd.push(xTrack(mkPed(q.x,q.y,{npc:true,keep:true,st:'cower',scare:1})))}}
function a7spill(s){const d=s.drop;for(let k=0;k<5;k++){const q=nearestLand(d.x+R(-50,50),d.y+R(-50,50),160);const p=mkPed(q.x,q.y,{});pedRoute&&pedRoute(p)}}
/* Silas's men keep coming out of the ash at whoever they're after */
function a7wave(s,dt,tgs,cap,gap){s.sp-=dt;const live=a7live(s.list);if(s.sp>0||live.length>=cap)return;s.sp=R(gap[0],gap[1]);
 const a=R(0,TAU),q=nearestLand(s.F.x+Math.cos(a)*R(380,480),s.F.y+Math.sin(a)*R(380,480),200),tg=pick(tgs.filter(t=>t&&!t.rm&&(t.hp==null||t.hp>0)));
 s.list.push(xTrack(mkPed(q.x,q.y,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,...SILAS5,tg,stand:R(110,160),v:R(56,70),xu:a4gunman})))}
/* Dolly's boat keeps behind you on the water */
function a7dollyFollow(D,dt){const tp=P.car||P,ha=P.car?P.car.a:P.a||0,tx=tp.x-Math.cos(ha)*110+Math.sin(ha)*50,ty=tp.y-Math.sin(ha)*110-Math.cos(ha)*50,d=hyp(tx-D.x,ty-D.y);
 let aw=Math.atan2(ty-D.y,tx-D.x);const sp=d<30?0:Math.min(380,d*1.6);for(const off of[0,.5,-.5,1,-1,1.6,-1.6]){const a=aw+off,nx=D.x+Math.cos(a)*40,ny=D.y+Math.sin(a)*40;if(!boatBlocked(nx,ny)){aw=a;break}}
 D.a+=ad(D.a,aw)*Math.min(1,dt*3);const bl=Math.min(1,dt*2);D.vx+=(Math.cos(D.a)*sp-D.vx)*bl;D.vy+=(Math.sin(D.a)*sp-D.vy)*bl;D.thr=0;D.steer=0;
 if(d>1500){const q=nearestWater(tx,ty,400);if(q&&!boatBlocked(q.x,q.y)){D.x=q.x;D.y=q.y}}}
/* one part of the tower: fade, move, fill it with Silas's men (and Pratt at the top) */
function a7next(s){a7fade(()=>{s.sec++;s.open=0;s.swap=0;s.list=[];const r=R7.f[s.sec],e=a7entry(r);a7put(e.x,e.y,0);P.hp=Math.max(P.hp,P.maxHp||100);
  const n=Math.round([5,6,7,4][s.sec]*DIFF.eN);for(let k=0;k<n;k++)s.list.push(s.sec===3?a7man(r,{...RIOT,hp:34*DIFF.eHp}):a7man(r));
  if(s.sec===3){s.boss=xTrack(mkPed(r.x+r.w-140,r.y+120,{gang:true,boss:true,st:'gchase',armed:true,keep:true,mis:true,hp:220*DIFF.eHp,max:220*DIFF.eHp,name:'PRATT',...LOOKS.Pratt}));s.list.push(s.boss)}
  bigMsg(['FLOORS 1 TO 22','FLOORS 23 TO 44','FLOORS 45 TO 66','FLOORS 67 TO 88'][s.sec],s.sec===3?"Pratt and his riot squad":"Clear the floor, then take the stairs",'#ffc93c',2.2)})}
/* the roof: a helipad and Silas's helicopter */
function a7roofSet(){M.a7roof=1}
function a7pentSet(s){const r=R7.pent;M.a7pent=s;R7.pent.exit={x:r.x+r.w-40,y:r.y+70};s.list=[];
 for(let k=0;k<Math.max(4,Math.round(6*DIFF.eN));k++){let x=0,y=0;for(let t=0;t<20;t++){x=r.x+r.w*.35+(k%3)*170+R(-30,30);y=r.y+240+Math.floor(k/3)*200+R(-30,30);if(!hitWorld(x,y,14))break}s.list.push(xTrack(mkPed(x,y,{guard:true,armed:true,st:'gchase',keep:true,mis:true,hp:30*DIFF.eHp,...SILAS5})))}
 s.silas=xTrack(mkPed(r.x+r.w*.7,r.y+120,{gang:true,boss:true,armed:true,st:'idle',keep:true,mis:true,hp:120*DIFF.eHp,max:120*DIFF.eHp,name:'SILAS',...SILAS5,rng:340,xu:a3gunU}));
 shake=Math.max(shake||0,12);sfx('crash',1);for(let k=0;k<40;k++)part(r.x+R(0,r.w),r.y+10,R(-80,80),R(40,220),R(.5,1.1),R(2,5),'#d8e6f0','spark');
 bigMsg('THE WINDOWS BLOW IN','Silas and his last six bodyguards','#d7263d',2.4)}
/* he shouts first and covers himself for four seconds, so there is time to get to him */
function a7silasRun(p,dt){if(p.st==='down')return;p.bolt=(p.bolt===undefined?4:p.bolt)-dt;if(p.bolt>0){a3gunU(p,dt);return}const ex=R7.pent.exit;a3walk(p,ex,70,dt,0)}
/* back to Dez once the tower is done */
function t7asDez(){if(A5ME.n==='Monty'&&typeof MONTY!=='undefined'&&MONTY&&!MONTY.rm){a7fixLook();for(const k of['shirt','hair','hs','skin']){const v=P[k];P[k]=MONTY[k];MONTY[k]=v}A5ME.n='Dez';MONTY.kname='MONTY'}}

/* the crews on Dez's side in the convoy chase: once you've stopped a truck, Jarrah's road train, Kessler's mine truck and Cutter's Dust Riders join in */
const A7ALLY=[['Jarrah','truck','#c2452d',"(on the radio) Road train coming through! Mind your paint, Dez.",'JARRAH'],['Kessler','truck','#f2c12e',"(on the radio) My lads have one boxed in. Go and get the guards.",'KESSLER'],['Cutter','bike','#2a2420',"(on the radio) Dust Riders on the left! We'll take the tyres off this one.",'CUTTER']];
function a7allies(s,dt){if(!s.allies){if(!s.trucks.some(c=>c.cv.stop))return;s.allies=[];s.at=6;M.a7ally=s.allies;callSay([['Calloway',"(on the radio) You've got friends out here, Halloran. Half the desert just turned up.",'smile']],.5)}
 for(const a of s.allies){if(a.tg&&(a.tg.cv.stop||a.tg.dead)){a.tg=null;a.t=0}
  if(!a.tg){a.cd-=dt;const run=s.trucks.filter(c=>!c.cv.stop);if(a.cd<=0&&run.length){a.tg=run[run.length-1];a.t=0;a.cd=R(14,20)}}
  const want=a.tg?a.tg.cv.d-(a.t>2.5?36:160):a.d+s.v*.9*dt;a.d+=clamp(want-a.d,-s.v*1.6*dt,s.v*1.6*dt);if(a.tg)a.t+=dt;
  const q=a7along(s.L,Math.max(0,a.d)),px=-Math.sin(q.a),py=Math.cos(q.a);a.c.x=q.x+px*a.sd*26;a.c.y=q.y+py*a.sd*26;a.c.a=q.a;a.c.vx=Math.cos(q.a)*s.v;a.c.vy=Math.sin(q.a)*s.v;
  if(a.tg&&a.t>4.5&&Math.abs(a.tg.cv.d-a.d)<80){a.tg.hp=Math.min(a.tg.hp,a.tg.max*.5);a.tg=null;a.t=0;sfx('crash',vol(a.c.x,a.c.y));for(let k=0;k<10;k++)part(a.c.x,a.c.y,R(-100,100),R(-100,100),R(.2,.5),R(3,6),'#ffd166','spark')}}
 s.at-=dt;if(s.at>0||s.allies.length>=A7ALLY.length)return;const run=s.trucks.filter(c=>!c.cv.stop);if(!run.length)return;s.at=R(16,22);
 const[who,t,col,line,tag]=A7ALLY[s.allies.length],tg=run[run.length-1],q=a7along(s.L,tg.cv.d-300);const c=mkCar(t,q.x,q.y,q.a,null,col);c.keep=true;c.mis=true;c.hp=c.max=9999;c.ally=tag;c.noEnter=1;
 s.allies.push({c,tg,t:0,d:tg.cv.d-300,cd:R(14,20),sd:s.allies.length%2?1:-1});callSay([[who,line,'smirk']])}
