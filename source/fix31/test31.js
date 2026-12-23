/* ================= test31: the test palette (preview builds only) =================
   Every new thing in v2.3 with buttons that put you right there. Each button starts from a clean free roam. While you test,
   nothing is written to your saved game; reloading the page ends the test. Built in only when TEST31=1 is set. */
(function(){
'use strict';
if(typeof startGame!=='function'||!window.DEV31){console.warn('test31: hooks missing');return}
const RK='gh_test31',L=window.TEST31={err:{},cur:null,lock:false};const oops=(k,e)=>{L.err[k]=String(e&&e.stack||e).slice(0,300);console.warn('test31 '+k,e)};
/* ---------- your save is left alone ---------- */
const rawSet=Storage.prototype.setItem,rawDel=Storage.prototype.removeItem;
Storage.prototype.setItem=function(k,v){if(L.lock&&k!==RK)return;return rawSet.call(this,k,v)};
Storage.prototype.removeItem=function(k){if(L.lock&&k!==RK)return;return rawDel.call(this,k)};
let RES={};try{RES=JSON.parse(localStorage.getItem(RK)||'{}')||{}}catch(e){}
const keep=()=>{try{localStorage.setItem(RK,JSON.stringify(RES))}catch(e){}};
/* ---------- getting there ---------- */
const later=(ms,f)=>{const id=L.run;setTimeout(()=>{if(L.run===id&&state==='play')try{f()}catch(e){oops('later',e)}},ms)};
const tod=t=>DEV31.setTod(t);
function fresh(t=.5,idx=MIS.length){L.lock=true;L.run=(L.run||0)+1;try{if(window.TRAIN31&&TRAIN31.T)TRAIN31.leave(true)}catch(e){}for(const k in CHT)if(k!=='devOK')CHT[k]=false;
 for(const id of['#pause','#menu','#intro','#brief','#endc'])try{showOv(id,false)}catch(e){}const dm=document.getElementById('devm');if(dm)dm.hidden=true;
 DEV31.roam=null;menu=null;paused=false;startGame(false);M.act=null;M.idx=idx;big=null;banner=null;toasts=[];TALK.on=false;CUT.on=false;P.cash=P.cashShown=20000;P.own=[1,1,1,1];P.ammo=[0,120,600,60];P.w=0;FOG.fill(1);fogGen++;
 for(const C of CITIES){P.found[C.n]=1;P.visited[C.id]=1}for(const q of TOWNS)P.found[q.n]=1;WX.state='clear';WX.target=0;WX.rain=0;WX.t=600;tod(t);const g=document.getElementById('ghs');if(g)g.remove();M.a4snow=0;COLD.force=null;WX.snow=0;WX.cold=false;mapOpen=false;$('#touch').classList.remove('mapmode');EGG.kea=EGG.moa=null;EGG.keaT=EGG.moaT=99;EGG31.ghost=null}
function put(x,y,a){if(P.car){P.car.driver=null;P.car=null}P.x=x;P.y=y;if(a!==undefined)P.a=a;P.vx=P.vy=0;cam.x=x;cam.y=y;P.inZone=ZONES.find(z=>x>z.x&&x<z.x+z.w&&y>z.y&&y<z.y+z.h)||null;lazyRun(x,y,2200,1e9);P.dist=regionName(x,y)}
const inZ=(x,y)=>ZONES.some(z=>x>z.x-6&&x<z.x+z.w+6&&y>z.y-6&&y<z.y+z.h+6);
/* a clear spot a few steps away, looking at it */
function by(x,y,r=80,n){lazyRun(x,y,1200,1e9);for(let R=r;R<r+400;R+=22)for(let k=0;k<16;k++){const a=PI/2+(k%2?1:-1)*Math.ceil(k/2)*PI/8,X=x+Math.cos(a)*R,Y=y+Math.sin(a)*R;if(!onGround(X,Y)||hitWorld(X,Y,14)||inZ(X,Y)||window.RAIL31&&RAIL31.on(X,Y,22))continue;put(X,Y,Math.atan2(y-Y,x-X));if(n)P.way={x,y,name:n};return}
 const q=nearestLand(x,y,600)||{x,y};put(q.x,q.y)}
function drive(t,x,y,a,v=0){put(x,y,a);const c=mkCar(t,x,y,a,'player');c.keep=true;c.mine=true;c.vx=Math.cos(a)*v;c.vy=Math.sin(a)*v;c.spd=v;P.car=c;for(const o of cars)if(o!==c&&!o.mis&&hyp(o.x-x,o.y-y)<130)o.rm=true;cars=cars.filter(o=>!o.rm);return c}
const zone=(t,n)=>ZONES.find(z=>z.t===t&&(!n||z.C&&z.C.n===n))||(n?ZONES.filter(z=>z.t===t).sort((a,b)=>{const C=CITIES.find(c=>c.n===n);return hyp(a.x-C.cx,a.y-C.cy)-hyp(b.x-C.cx,b.y-C.cy)})[0]:null);
const door=z=>{const d=z.door||{x:z.x+z.w/2,y:z.y+z.h/2};by(d.x,d.y,78,z.n||z.name||'')};
const street=n=>{const C=CITIES.find(c=>c.n===n);let b=null,bd=1e9;for(const e of EDGES){const A=NODES[e.a],B=NODES[e.b];if(!A||!B||A.x<C.x0||A.x>C.x0+C.w||A.y<C.y0||A.y>C.y0+C.h||hyp(A.x-B.x,A.y-B.y)<250)continue;const d=hyp(A.x-C.cx,A.y-C.cy);if(d<bd){bd=d;b=[A,B]}}return b};
function road(car,n,v){const[A,B]=street(n),l=hyp(B.x-A.x,B.y-A.y),ux=(B.x-A.x)/l,uy=(B.y-A.y)/l;return drive(car,A.x+ux*70+uy*26,A.y+uy*70-ux*26,Math.atan2(uy,ux),v)}
function hwy(){const H=HWYS.filter(h=>/Coast Highway/.test(h.n)&&h.nodes&&h.nodes.length>12).sort((a,b)=>b.nodes.length-a.nodes.length)[0],i=H.nodes.length>>1,A=NODES[H.nodes[i]],B=NODES[H.nodes[i+1]];return[A,B]}
/* ---------- trains ---------- */
const line=n=>RAILS.find(r=>r.n.includes(n)),train=R=>TRAINS.find(t=>t.R===R&&!t.wreck);
function open(R,from){for(let d=from;d<R.len-900;d+=40){let ok=1;for(let k=-10;k<=22&&ok;k++){const q=d+k*40;if(railUnder(R,q))ok=0}if(!ok)continue;if(XING31.list.some(x=>x.R===R&&Math.abs(x.d-d)<300))continue;const q=railAt(R,d),s=side(q,40);if(s)return{d,q,s}}return null}
function side(q,r){for(const k of[1,-1]){const x=q.x-Math.sin(q.a)*r*k,y=q.y+Math.cos(q.a)*r*k;if(onGround(x,y)&&!hitWorld(x,y,10)&&!(tAt(x,y)&10))return{x,y,k}}return null}
function setT(T,d,sp,wait){if(T.hp===undefined){T.max=TRAIN31.HP[T.kind]||13000;T.hitT=-99;T.fa=0}T.hp=T.max;T.wreck=0;T.last=null;T.d=d;T.dir=1;T.sp=sp;T.wait=wait;T.coast=0;T.mis=0}
function parkTrain(r=34){const R=line('Red Line'),T=train(R),o=open(R,7600);setT(T,o.d+20,0,1e4);const s=side(railAt(R,o.d-60),r)||o.s;put(s.x,s.y);return{R,T,o}}
function crossing(hw){const l=XING31.list;return hw?l.find(x=>x.hw)||l[0]:l.filter(x=>!x.hw)[4]}
function atX(X,back,car,far=1500){const T=train(X.R);setT(T,X.d-far,150,0);if(far<1000){X.arm=X.on=1;X.bk=[0,0]}const q=X.sd.find(s=>s.ok)||X.sd[0],a=Math.atan2(q.uy,q.ux),x=X.x-q.ux*(q.k+back)+q.lx*q.m*.45,y=X.y-q.uy*(q.k+back)+q.ly*q.m*.45;if(car)drive(car,x,y,a);else by(X.x-q.ux*(q.k+back),X.y-q.uy*(q.k+back),60);return q}
const S31=n=>STAT31.list.find(s=>s.n===n),stn=n=>{const s=S31(n);by(s.front.x,s.front.y,70,n+' station')};
const ride=(a,b,t)=>()=>{fresh(t);const A=S31(a);put(A.door.x,A.door.y);P.inZone={};STAT31.ride(A,S31(b))};
function snowRoad(i,on){const L=snowyPath(),A=L[i],B=L[i+1],a=Math.atan2(B.y-A.y,B.x-A.x);drive('ute',A.x+Math.sin(a)*24,A.y-Math.cos(a)*24,a);M.a4snow=1;WX.state='light';WX.rain=.7;WX.snow=1;WX.cold=true}
const lost=id=>EGG.found.delete(id);
const wild=(x,y)=>{for(let k=0;k<4000;k++){const a=k*2.399,d=Math.sqrt(k)*70,X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d;if(freeAt(X,Y,40))return{x:X,y:Y,t:tAt(X,Y)}}return{x,y}};
const E=TOUCH?'the CAR button':'E',GAS=TOUCH?'the stick':'W and S';
const plA=i=>{const s=PLANE31.list[i];put(s.d.x+40,s.d.y+60);return s};
const sky=i=>{const s=plA(i),c=mkCar('airliner',s.d.x-900,s.d.y-200,PI,'player');s.off=GT;c.mine=true;c.keep=true;c.hot31=1;c.told=1;c.alt=1;c.vx=-420;c.vy=0;c.spd=420;P.car=c;P.x=c.x;P.y=c.y;cam.x=c.x;cam.y=c.y};
const fuel=n=>{while(!BLAST31.grow(50));const c=f=>BLAST31.drums.filter(d=>hyp(d.x-f.x-f.w/2,d.y-f.y-f.h/2)<150).length;return n?BLAST31.fuel.slice().sort((a,b)=>c(b)-c(a))[0]:BLAST31.fuel[0]};
const wood=()=>{for(let k=0;k<9000;k++){const a=k*2.4,x=30000+Math.cos(a)*k*3,y=30000+Math.sin(a)*k*3;let ok=1;for(let i=0;i<7&&ok;i++){const u=x+Math.cos(i)*100*(i>0),v=y+Math.sin(i)*100*(i>0);if(!(bioF(u,v)>.7)||!onGround(u,v)||tAt(u,v)&130)ok=0}if(ok&&onGround(x+210,y+40)&&!hitWorld(x+210,y+40,10))return{x,y}}return P};
/* ---------- the list: [id, title, [[button, what to look for, do it]]] ---------- */
const MAJ=['Port Solano','Kestrel','Brightwater','Redwell','Marrin Bay','Yarrowgate','Halden'];
const big31=n=>(window.SKYLOTS31||[]).map(q=>q.z).find(z=>z.n.includes(n))||ZONES.find(z=>['tower','store','hotel'].includes(z.t)&&(z.n||'').includes(n));
const LIST=[
['New places'],
['bank','Banks in every major city',MAJ.map(n=>[n,'Walk in the bank door. You can swap points for cash.',()=>{fresh();door(zone('bank',n));P.pts=P.pts||0;if(P.st)P.st.pts=Math.max(P.st.pts||0,1000)}])],
['tower','Useful skyscrapers',[['Bank Tower','Walk in. Put money away and watch it grow.',()=>{fresh();door(big31('Bank Tower'))}],['Savings grow','You have $5,000 saved. Look at it inside, wait outside for half a minute, then look again. A message also comes every minute and a half.',()=>{fresh();door(big31('Bank Tower'));P.st.sav=5000;P.st.savT=P.st.savC=P.st.savI=P.st.savN=P.st.savQ=0}],['The Emporium','Walk in. Food, guns, clothes and more in one shop.',()=>{fresh();door(big31('Emporium'))}],['The Meridian','Walk in. Sleep until any time of day.',()=>{fresh();door(big31('Meridian'))}],['Lookout','Most of the map is hidden. Buy the lookout, then open the map: the country round the city should show.',()=>{fresh();door(big31('Meridian'));FOG.fill(0);fogGen++}]]],
['stat','Train stations',STAT31.list.map(s=>[s.n,'Look at the building and platform. Does anything overlap? Walk to the door to buy a ticket.',()=>{fresh();stn(s.n)}])],
['icons','Map icons',[['Open the map','Each kind of place has its own picture. Zoom in on a city.',()=>{fresh();const C=CITIES.find(c=>c.n==='Port Solano');by(C.cx,C.cy,60);later(300,()=>toggleMap())}],['Mini map','Look at the little map in the corner.',()=>{fresh();const C=CITIES.find(c=>c.n==='Brightwater');by(C.cx,C.cy,60)}]]],
['Trains'],
['journey','Watching the train journey',[['By day','You watch the whole trip, then get off at the other station.',ride('Halden','Port Solano',.5)],['At night','The same, with lights on.',ride('Marrin Bay','Yarrowgate',.93)],['With a change','You change trains at Crossway.',ride('Longplain','Garrow Gorge',.5)]]],
['xing','Tracks beside roads and level crossings',[['Highway crossing','Lights flash, booms come down and cars wait for the train.',()=>{fresh();atX(crossing(true),190)}],['At night','The same after dark.',()=>{fresh(.95);atX(crossing(true),190)}],['Farm road','A smaller crossing on a dirt road.',()=>{fresh();atX(crossing(false),170)}],['Smash the booms','Drive straight through the lowered boom.',()=>{fresh();atX(crossing(true),420,'ute',900)}]]],
['hijack','Hijack a train',[['Parked train','Press '+E+' next to it and hot-wire it: join the matching wires, then hit the green. '+GAS+' to drive, '+(TOUCH?'FIRE':'Space')+' for the whistle, '+E+' to jump off.',()=>{fresh();parkTrain()}],['Moving train','Stay level with the train and press '+E+' to climb across, then hot-wire it.',()=>{fresh();const R=line('Red Line'),T=train(R),o=open(R,5700);setT(T,o.d+200,170,0);const q=railAt(R,o.d),s=side(q,40)||o.s;drive('sports',s.x,s.y,q.a,170)}],['Police notice','Take it and watch your stars.',()=>{fresh();parkTrain();later(900,()=>{const t=TRAIN31.target();if(t)TRAIN31.take(t.T)})}]]],
['tun','Safe in the tunnel',[['Go','You have four stars and a tunnel ahead. '+(TOUCH?'Push the stick forward':'Hold W')+' to drive in. Nobody can hit you or see you inside, so the stars should start to drop.',()=>{fresh();const R=line('Red Line'),T=train(R);let d=4000;while(!(railUnder(R,d)&&railUnder(R,d+1100))&&d<R.len-2000)d+=20;setT(T,d-500,0,1e4);const q=railAt(R,T.d);put(q.x,q.y);TRAIN31.take(T);T.sp=170;heat=4.5;lastSeen=GT;big=null}]]],
['tough','Tough trains you can damage',[['Shoot it','It has a health bar and takes a lot of bullets.',()=>{fresh();parkTrain(110);P.w=2}],['Nearly wrecked','A few more shots and it wrecks.',()=>{fresh();const p=parkTrain(150);p.T.hp=160;P.w=2}],['Drive into it','The train stops you. It barely notices.',()=>{fresh();const p=parkTrain(),q=railAt(p.R,p.o.d-60),s=side(q,300)||side(q,220)||side(q,120);drive('ute',s.x,s.y,Math.atan2(q.y-s.y,q.x-s.x))}],['No collisions cheat','The cheat is on: go straight through the train.',()=>{fresh();parkTrain(70);CHT.ghost=true}]]],
['Changed things'],
['cops','Police a bit slower',[['Car chase','Three stars on the highway. Can you pull away?',()=>{fresh();const[A,B]=hwy(),a=Math.atan2(B.y-A.y,B.x-A.x);drive('sports',A.x+Math.sin(a)*26,A.y-Math.cos(a)*26,a);later(700,()=>DEV31.stars(3))}],['On foot','Two stars in town. Run.',()=>{fresh();const[A]=street('Kestrel');by(A.x+60,A.y+60,40);later(700,()=>DEV31.stars(2))}]]],
['snow','Snow only on the mountain',[['On the pass','It should be snowing here on the Snowy Gap Road.',()=>{fresh();snowRoad(4)}],['Drive off it','Keep going down the road into Yarrowgate. The snow should stop, with no rain after it.',()=>{fresh();snowRoad(8)}],['The mission','The real mission, from the start. Snow on the pass, none in the towns.',()=>{const i=MIS.findIndex(m=>/Snowy Gap/.test(m.t||m.n||m.name||''));fresh(.5,i);devPlay(i,false)}]]],
['plate','Tougher car armour',[['Buy it','Drive in the bay and buy armour plating: $300, 7 times as tough.',()=>{fresh();const z=zone('pitstop','Port Solano'),d=z.door||{x:z.x+z.w/2,y:z.y+z.h/2};by(d.x,d.y,120,'Pit stop');drive('sedan',P.x,P.y,P.a)}],['Plated, five stars','This car is plated already. How long does it last?',()=>{fresh();const c=road('sedan','Port Solano');c.plate=1;c.max*=3;c.armor=(c.armor||1)*.43;c.hp=c.max;later(700,()=>DEV31.stars(5))}]]],
['menus','Menus you can read, flights and leftovers',[['Airport','The writing should be light and easy to read.',()=>{fresh();const A=AIRPORTS.find(a=>/Bright/.test(a.n));put(A.door.x,A.door.y+20);const z=ZONES.find(z=>z.t==='airport'&&z.A===A);P.inZone=z;later(400,()=>openMenu('airport',z))}],['A flight','The title names the right airports, with no black box on the map.',()=>{fresh();const A=AIRPORTS.find(a=>/Bright/.test(a.n)),B=AIRPORTS.find(a=>/Marrin/.test(a.n));startCut({kind:'fly',dur:6.5,from:{x:A.x,y:A.y},to:{x:B.x,y:B.y},dest:{x:B.door.x+120,y:B.door.y+120}})}],['Baldwin St ramp','Now a plain stunt ramp with no sign.',()=>{fresh();const C=CITIES.find(c=>c.n==='Yarrowgate'),r=RAMPS.filter(r=>r.kind==='city').sort((a,b)=>hyp(a.x-C.cx,a.y-C.cy)-hyp(b.x-C.cx,b.y-C.cy))[0];drive('sports',r.x-300,r.y,0)}],['Ferry','It says Coast Ferries now.',()=>{fresh();const F=I13.ferries[0],q=nearestLand(F.wA.x,F.wA.y,1500);by(q.x,q.y,40)}]]],
['New secrets'],
['e1','Gnomesville',[['Go','Walk up to the gnomes. They always face you.',()=>{fresh();lost('gnomes31');const g=EGG31.sp.gn;by(g.x,g.y,150)}]]],
['e2','The Big Galah',[['Go','Walk up to the big pink bird.',()=>{fresh();lost('galah31');const g=EGG31.sp.ga;put(g.x+230,g.y+60,PI)}]]],
['e3','The 3:15 from Kestrel',[['Go','Wait by the rails. A ghost train comes past in a few seconds.',()=>{fresh(.03);const R=line('Red Line'),o=open(R,8000);for(const T of TRAINS)if(T.R===R)setT(T,20600,0,1e4);const s=side(o.q,56)||o.s;put(s.x,s.y);EGG31.ghost=null;EGG31.gt=2.5}]]],
['e4','The thirteenth chime',[['Go','It is almost midnight. Wait about 20 seconds and count the chimes.',()=>{fresh(.99);stn('Yarrowgate');P.way=null}]]],
['e5','Lights out',[['Go','47 street lights are down already. Knock over three more.',()=>{fresh();P.st.lamps=47;road('ute','Port Solano')}]]],
['e6','Boom gate boomer',[['Go','Nine booms are smashed already. Drive through this one.',()=>{fresh();P.st.booms=9;atX(crossing(true),420,'ute',900)}]]],
['e7','All aboard!',[['Go','You are driving, at a platform. Blow the whistle three times: '+(TOUCH?'FIRE.':'Space.'),()=>{fresh();const s=S31('Kingsmere'),T=train(s.R);setT(T,s.d+(T.n*80+12)/2,0,1e4);const q=railAt(s.R,T.d);put(q.x,q.y);TRAIN31.take(T);heat=0;big=null}]]],
['e8','Cheeky cocky',[['Go','Leave the car alone and walk off a little way. Something will come for it.',()=>{fresh();const h=NODES.find(n=>n&&tAt(n.x+200,n.y+200)&4096)||NODES.find(n=>n),q=wild(h.x+200,h.y+200);drive('sports',q.x,q.y,0);const c=P.car;put(q.x+90,q.y+20);c.driver=null;EGG.lastCar=c;EGG.kea=null;EGG.keaT=1.5}]]],
['e9','The cassowary',[['Go','Wait a moment in the dark forest and look around.',()=>{fresh(.95);const g=EGG31.sp.gn,q=wild(g.x+700,g.y+200);put(q.x,q.y);EGG.moa=null;EGG.moaT=99;later(2500,()=>{EGG.moa={x:P.x+150,y:P.y-90,a:0,st:'look',t:-2.5,ph:0};sfx('moa',.8)})}]]],
['Planes and explosions'],
['plane','Hijack a plane',[['On the runway','Press '+E+' next to it and hot-wire it. Then '+(TOUCH?'hold GAS':'hold W')+' until it takes off.',()=>{fresh();plA(0)}],['In the air','Turn, slow down, and press '+E+' to land when the box on the ground is green.',()=>{fresh();sky(1)}],['Bail out','Press '+E+' twice. You float down and the plane crashes.',()=>{fresh();sky(1)}],['Plane on fire','Press '+E+' to jump before it hits the ground.',()=>{fresh();sky(1);later(500,()=>{if(P.car)P.car.hp=0,ignite(P.car),big=null})}]]],
['blast','Bigger explosions and destruction',[['Fuel drums','Shoot one of the red drums. Stand well back.',()=>{fresh();const f=fuel(1);by(f.x+f.w/2,f.y+f.h/2,160);P.w=2}],['Petrol station','Shoot the building about five times. Stand well back.',()=>{fresh();const f=fuel(0);by(f.x+f.w/2,f.y+f.h/2,240);P.w=2}],['Row of cars','Shoot the first one. They set each other off.',()=>{fresh();const[A,B]=street('Port Solano'),l=hyp(B.x-A.x,B.y-A.y),ux=(B.x-A.x)/l,uy=(B.y-A.y)/l;put(A.x+ux*20,A.y+uy*20,Math.atan2(uy,ux));for(let i=0;i<6;i++){const c=mkCar(['sports','ute','sedan','van'].find((k,j)=>TY[k]&&j>=i%4)||'sports',A.x+ux*(210+i*62),A.y+uy*(210+i*62),Math.atan2(uy,ux)+.4,null);c.hp=30}P.w=2}],['Forest','A truck blows up in a few seconds and burns a hole in the trees.',()=>{fresh();const q=wood();put(q.x+210,q.y+40);later(300,()=>{const c=mkCar('truck',q.x,q.y,.4,null);c.mine=true;later(1500,()=>ignite(c));c.burn=1.5})}],['At night','The same row of drums after dark.',()=>{fresh(.95);const f=fuel(1);by(f.x+f.w/2,f.y+f.h/2,160);P.w=2}],['Plane crash','A plane blows up on the runway.',()=>{fresh();const s=PLANE31.list[0];put(s.d.x-190,s.d.y+190);later(700,()=>{const c=s.c;if(c){c.x-=190;c.hp=0;c.mine=true;c.alt=.02;c.dead=true;c.burn=1}})}]]],
['Dev menu'],
['dev','Dev menu extras',[['Open it','Password first, then try Enter free roam and Show everything.',()=>{fresh(.5,12);const[A]=street('Port Solano');by(A.x+70,A.y+70,30);later(300,()=>{togglePause();devOpen()})}]]],
['Bug fixes'],
['f1','Dealership garage',[['Go','Buy two of the same car. Both should be in your garage, side by side.',()=>{fresh();door(ZONES.find(z=>z.t==='dealer'))}]]],
['f2','Radio trick',[['Go',(TOUCH?'Tap RADIO':'Press T')+': Tilly takes one star off.',()=>{fresh();const[A,B]=hwy(),a=Math.atan2(B.y-A.y,B.x-A.x);drive('sports',A.x+Math.sin(a)*26,A.y-Math.cos(a)*26,a);later(600,()=>DEV31.stars(2))}]]],
['f3','Animal calls',[['Go',TOUCH?'Tap CALL to call, hold it to change call.':'Press Z to call, Shift+Z to change call.',()=>{fresh();const C=CITIES.find(c=>c.n==='Redwell'),q=wild(C.cx-2600,C.cy);put(q.x,q.y);HUNT22.calls=['roo','emu'];HUNT22.call='roo'}]]],
['f4','Walk and run',[['Go',TOUCH?'Push the stick a little to walk, all the way to jog, and hold RUN to sprint.':'Hold C to walk, Shift to sprint.',()=>{fresh();const[A]=street('Brightwater');by(A.x+60,A.y+60,30)}]]],
['f5','A shot in the prison',[['Go','Talk to Bev and start the break. One shot inside must set off the alarm.',()=>{fresh(.93);const c=SJOBS.contacts.find(c=>c.id==='pbreak');by(c.x,c.y,90);P.w=1}]]],
['f6','A shot near the cattle',[['Go','Talk to Merv and start the muster. A shot near the cattle must spook them.',()=>{fresh();const c=SJOBS.contacts.find(c=>c.id==='muster');by(c.x,c.y,90);P.w=1}]]],
['f7','Quitting in the middle of a mission',[['Go','You are in mission 4. Pause, quit to the title, then start a new game: nothing should be left behind.',()=>{fresh(.5,3);M.idx=3;devPlay(3,false);M.devPrev=undefined}]]]];
const TESTS=LIST.filter(t=>t.length>1),FLAT=[];for(const t of TESTS)t[2].forEach((c,i)=>FLAT.push({id:t[0],t:t[1],c,i}));L.flat=FLAT;
/* ---------- the panel ---------- */
const st=document.createElement('style');st.textContent=`#t31tab{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:24;writing-mode:vertical-rl;background:#ffc93c;color:#160e0a;font:15px Anton,Impact,sans-serif;letter-spacing:.06em;padding:12px 5px;border:2px solid #160e0a;border-left:0;border-radius:0 9px 9px 0;cursor:pointer;touch-action:manipulation;box-shadow:none;min-height:0;min-width:0}
#t31{position:fixed;inset:0;z-index:31;background:rgba(8,6,10,.78);display:flex;justify-content:center;touch-action:pan-y}#t31[hidden],#t31pill[hidden],#t31tab[hidden]{display:none}
#t31 .in{width:min(760px,100%);height:100%;display:flex;flex-direction:column;background:#1b1512;border-inline:2px solid #ffc93c}
#t31 header{padding:12px 16px 10px;border-bottom:1px solid #43362d;display:grid;grid-template-columns:1fr auto;gap:4px 12px;align-items:center}
#t31 h2{margin:0;font:24px/1.1 Anton,Impact,sans-serif;color:#ffc93c}#t31 header p{margin:0;grid-column:1/-1;font:600 14px/1.35 Barlow,sans-serif;color:#d9cfc6}
#t31 .ls{overflow:auto;flex:1;padding:4px 16px 20px;-webkit-overflow-scrolling:touch;touch-action:pan-y;overscroll-behavior:contain}
#t31 h3{margin:18px 0 2px;font:16px Anton,Impact,sans-serif;color:#ffb36b;letter-spacing:.02em}
#t31 .r{display:grid;grid-template-columns:1fr auto;gap:8px 12px;padding:10px 0;border-bottom:1px solid #332822;align-items:start}#t31 .r>b{font:700 16px/1.3 Barlow,sans-serif;color:#fff;align-self:center}
#t31 .g{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:7px}#t31 .v{display:flex;gap:6px}
#t31 button,#t31pill button{font:700 14px/1.15 Barlow,sans-serif;letter-spacing:0;text-transform:none;padding:9px 12px;min-height:38px;min-width:0;border:1px solid #5b4a3f;border-radius:8px;background:#33291f;color:#fff;box-shadow:none;cursor:pointer;transform:none;touch-action:manipulation}
#t31 button:focus-visible,#t31pill button:focus-visible,#t31tab:focus-visible{outline:3px solid #5ad1ff;outline-offset:1px}#t31 .g button.done{border-color:#ffc93c}
#t31 button.y,#t31pill button.y{background:#1c7f58;border-color:#35b583}#t31 button.n,#t31pill button.n{background:#a02c2c;border-color:#e06060}
#t31 input{grid-column:1/-1;font:15px Barlow,sans-serif;color:#fff;background:#120d0b;border:1px solid #e06060;border-radius:8px;padding:9px 11px;width:100%;box-sizing:border-box;user-select:text;-webkit-user-select:text}
#t31 footer{padding:10px 16px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #43362d;display:flex;flex-wrap:wrap;gap:8px}#t31 footer button:first-child{background:#ffc93c;color:#160e0a;border-color:#ffc93c}
#t31 textarea{width:100%;height:120px;box-sizing:border-box;font:14px Barlow,sans-serif;color:#fff;background:#120d0b;border:1px solid #5b4a3f;border-radius:8px;padding:8px;user-select:text;-webkit-user-select:text}
#t31pill{position:fixed;left:50%;transform:translateX(-50%);top:58px;z-index:23;width:min(560px,calc(100vw - 24px));box-sizing:border-box;background:rgba(27,21,18,.94);border:2px solid #ffc93c;border-radius:11px;padding:8px 10px;display:grid;grid-template-columns:1fr auto;gap:5px 10px;align-items:center;touch-action:none}
#t31pill.low{top:auto;bottom:14px}#t31pill.cut{top:auto;bottom:86px}
#t31pill b{font:700 15px/1.2 Barlow,sans-serif;color:#ffc93c}#t31pill p{margin:0;grid-column:1/-1;font:600 14px/1.3 Barlow,sans-serif;color:#fff}#t31pill .v{display:flex;gap:6px}#t31pill button{padding:6px 10px;min-height:32px}
@media (max-height:480px){#t31pill.low{bottom:4px}#t31pill{top:4px;width:min(430px,calc(100vw - 340px));padding:5px 8px}#t31pill p{font-size:13px}#t31pill b{font-size:13px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#t31pill button{padding:4px 8px;font-size:13px;min-height:30px}}
@media (max-width:520px){#t31pill{top:190px}}
body:has(#wire31:not([hidden])) #t31pill,body:has(#wire31:not([hidden])) #t31tab{display:none}`;document.head.append(st);
const mk=(t,x,c)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(c)e.className=c;return e},bt=(x,f,c,l)=>{const b=mk('button',x,c);b.type='button';if(l)b.setAttribute('aria-label',l);b.onclick=e=>{e.stopPropagation();b.blur();f(b)};return b};
const tab=bt('TEST',()=>show(),'','Open the test palette');tab.id='t31tab';const pn=mk('div');pn.id='t31';pn.hidden=true;pn.setAttribute('role','dialog');pn.setAttribute('aria-label','Test palette');const pl=mk('div');pl.id='t31pill';pl.hidden=true;document.body.append(tab,pn,pl);
for(const e of[tab,pn,pl])for(const ev of['pointerdown','pointermove','pointerup','mousedown','mouseup','touchstart','touchmove','touchend','wheel','click'])e.addEventListener(ev,q=>q.stopPropagation(),{passive:true});
const mark=(id,v)=>{const r=RES[id]||(RES[id]={});r.v=r.v===v?'':v;keep()};
const text=()=>{const o=['Gangheat: Ashlands v2.3 test results'],g={y:[],n:[],o:[]};for(const t of TESTS){const r=RES[t[0]]||{};g[r.v||'o'].push(t[1]+(r.note?': '+r.note:''))}if(g.n.length)o.push('','BROKEN',...g.n.map(x=>'- '+x));if(g.y.length)o.push('','WORKS',...g.y.map(x=>'- '+x));if(g.o.length)o.push('','NOT TESTED',...g.o.map(x=>'- '+x));return o.join('\n')};L.text=text;
let was=null;
function show(){if(!pn.hidden)return;if(mapOpen)toggleMap();was={p:paused,m:menu};if(state==='play'){paused=true}keys&&Object.keys(keys).forEach(k=>keys[k]=false);draw();pn.hidden=false;pl.hidden=true;tab.hidden=true}
function hide(go){pn.hidden=true;tab.hidden=false;if(!go&&was&&state==='play')paused=was.p;was=null;pill()}
function draw(y){const n=TESTS.filter(t=>(RES[t[0]]||{}).v).length;pn.innerHTML='';const box=mk('div',undefined,'in'),hd=mk('header'),ls=mk('div',undefined,'ls'),ft=mk('footer');
 hd.append(mk('h2','Test palette'),bt('Close',()=>hide()),mk('p',n+' of '+TESTS.length+' checked. A yellow button takes you there. Your saved game is not touched while you test.'));hd.lastChild.textContent=n+' of '+TESTS.length+' checked. Tap a button to go there, then mark it. Your saved game is not touched while you test.';
 for(const t of LIST){if(t.length===1){ls.append(mk('h3',t[0]));continue}const r=RES[t[0]]||{},w=mk('div',undefined,'r'),v=mk('div',undefined,'v'),g=mk('div',undefined,'g');
  v.append(bt('✓ Works',()=>{mark(t[0],'y');draw(ls.scrollTop)},r.v==='y'?'y':'',t[1]+' works'),bt('✗ Broken',()=>{mark(t[0],'n');draw(ls.scrollTop);if((RES[t[0]]||{}).v==='n'){const i=pn.querySelector('[data-n="'+t[0]+'"]');i&&i.focus({preventScroll:true})}},r.v==='n'?'n':'',t[1]+' is broken'));
  t[2].forEach((c,i)=>g.append(bt(c[0],()=>run(FLAT.findIndex(f=>f.id===t[0]&&f.i===i)),(r.seen||[]).includes(i)?'done':'')));w.append(mk('b',t[1]),v,g);
  if(r.v==='n'){const i=mk('input');i.dataset.n=t[0];i.placeholder='What went wrong?';i.setAttribute('aria-label','What went wrong with '+t[1]);i.value=r.note||'';i.oninput=()=>{r.note=i.value;keep()};w.append(i)}ls.append(w)}
 ft.append(bt('Copy results',b=>{const s=text(),ok=()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy results',1500)},no=()=>{let a=pn.querySelector('textarea');if(!a){a=mk('textarea');a.readOnly=true;a.setAttribute('aria-label','Test results');ft.append(a)}a.value=s;a.focus();a.select();let k=false;try{k=document.execCommand('copy')}catch(e){}if(k)ok()};try{navigator.clipboard.writeText(s).then(ok,no)}catch(e){no()}}),
  bt('Clear marks',b=>{if(!b.dataset.s){b.dataset.s=1;b.textContent='Clear them all?';return}RES={};keep();draw()}),bt('Finish testing',()=>location.reload()));
 box.append(hd,ls,ft);pn.append(box);if(y)ls.scrollTop=y}
function pill(){const f=FLAT[L.cur];if(!f||!pn.hidden){pl.hidden=true;return}const r=RES[f.id]||{};pl.innerHTML='';const v=mk('div',undefined,'v');v.append(bt('✓',()=>{mark(f.id,'y');pill()},r.v==='y'?'y':'',f.t+' works'),bt('✗',()=>{mark(f.id,'n');pill()},r.v==='n'?'n':'',f.t+' is broken'),bt('Again',()=>run(L.cur)),bt('Next',()=>run((L.cur+1)%FLAT.length)),bt('Hide',()=>{L.cur=null;pill()}));
 pl.append(mk('b',f.t+(f.c[0]==='Go'?'':' · '+f.c[0])),v,mk('p',f.c[1]));pl.hidden=false}
function run(i){const f=FLAT[i];if(!f)return false;L.cur=i;const r=RES[f.id]||(RES[f.id]={});r.seen=[...new Set([...(r.seen||[]),f.i])];keep();hide(true);try{f.c[2]();return true}catch(e){oops(f.id+'/'+f.i,e);toast('That button hit a problem: '+(e&&e.message),'#ff8a7a');return false}finally{pill()}}
setInterval(()=>{if(pl.hidden)return;const c=!!CUT.on,m=!c&&!!menu&&menu!=='map';pl.classList.toggle('cut',c);pl.classList.toggle('low',innerHeight<=480&&!c&&!!(M.act||window.SJOBS&&SJOBS.cur));pl.style.visibility=m?'hidden':''},150);
L.go=run;L.show=show;L.hide=hide;L.pill=pill;
addEventListener('keydown',e=>{if(e.code==='F7'){e.preventDefault();e.stopImmediatePropagation();pn.hidden?show():hide();return}if(!pn.hidden){if(e.code==='Escape'){e.preventDefault();hide()}e.stopImmediatePropagation()}},true);
addEventListener('keyup',e=>{if(!pn.hidden)e.stopImmediatePropagation()},true);
console.log('test31: ready, '+TESTS.length+' features, '+FLAT.length+' buttons');
})();
