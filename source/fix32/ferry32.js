/* ================= ferry32: "Last Ferry" on a real ferry =================
   The Blackwater supply ferry lies at a wharf on the coast south of Yarrowgate. You sneak up the gangway, and the ship sails to
   Wrenhold with you, Rusty and the deckhands walking about on her deck. A black night and a very rough sea: apart from torches,
   a few lamps and the lightning there is nothing to see. The deck is a frame of its own (lx along the ship, ly to starboard):
   everything on board is carried along whenever she moves. */
(function(){
'use strict';
const IDX=typeof MIS==='undefined'?-1:MIS.findIndex(m=>m.n==='Last Ferry');
if(IDX<0||typeof FERRY32W==='undefined'||typeof xScreen!=='function'){console.warn('ferry32: hooks missing');return}
const L=window.FERRY32={err:{},ship:null},oops=(k,e)=>{if(!L.err[k])console.warn('ferry32 '+k,e);L.err[k]=String(e&&e.stack||e).slice(0,300)};
/* ---------- the way across ---------- */
/* n points from the shore out to sea, a is how she lies, side is where the gangway goes (1 starboard, -1 port) */
const BA={foot:{x:48800,y:47520},x:48884,y:47665,n:1.047,a:2.618,side:1},BB={foot:{x:54320,y:53760},x:54363,y:53922,n:1.309,a:-.262,side:-1};
const inland=(B,d,s=0)=>({x:B.foot.x-Math.cos(B.n)*d-Math.sin(B.n)*s,y:B.foot.y-Math.sin(B.n)*d+Math.cos(B.n)*s});
const KP=[[BA.x,BA.y],[49040,48010],[49330,48900],[49560,50050],[49640,51400],[49920,52900],[50860,54330],[52300,54980],[53450,54720],[54080,54300],[BB.x,BB.y]];
const WAY=[];{const g=i=>KP[clamp(i,0,KP.length-1)];let d=0,px=KP[0][0],py=KP[0][1];
 for(let i=0;i<KP.length-1;i++)for(let k=0;k<40;k++){const t=k/40,p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2),q=c=>.5*(2*p1[c]+(p2[c]-p0[c])*t+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*t*t+(3*p1[c]-p0[c]-3*p2[c]+p3[c])*t*t*t),x=q(0),y=q(1);d+=hyp(x-px,y-py);WAY.push({x,y,d});px=x;py=y}
 d+=hyp(BB.x-px,BB.y-py);WAY.push({x:BB.x,y:BB.y,d})}
const LEN=WAY[WAY.length-1].d,ss=v=>{v=clamp(v,0,1);return v*v*(3-2*v)},mixA=(a,b,k)=>a+ad(a,b)*k;
function at(d){d=clamp(d,0,LEN);let a=0,b=WAY.length-1;while(b-a>1){const m=(a+b)>>1;if(WAY[m].d<=d)a=m;else b=m}const p=WAY[a],q=WAY[b],f=(d-p.d)/Math.max(1e-6,q.d-p.d);return{x:lerp(p.x,q.x,f),y:lerp(p.y,q.y,f)}}
/* she comes off the wharf sideways, swings round, and lies alongside again at the other end */
function pose(d){const p=at(d),u=at(d-90),v=at(d+90);let a=Math.atan2(v.y-u.y,v.x-u.x);a=mixA(BA.a,a,ss((d-60)/900));a=mixA(a,BB.a,ss((d-(LEN-900))/840));return{x:p.x,y:p.y,a}}
const EA=.09,ease=f=>{f=clamp(f,0,1);const k=1/(1-EA);return k*(f<EA?f*f/(2*EA):f>1-EA?1-EA-(1-f)*(1-f)/(2*EA):f-EA/2)};
Object.assign(L,{BA,BB,LEN,pose,ease});
/* ---------- the ship ---------- */
const HW=224,HH=124,SPOTS=[[-172,-70,'the crates'],[-172,72,'the lifeboat'],[-30,62,'the rope locker'],[80,-68,'the fuel drums'],[80,70,'the life rafts']],DOOR=[136,0],BEAT=[[-206,-108],[206,-108],[206,108],[-206,108]];
const toW=(S,x,y)=>{const c=Math.cos(S.a),s=Math.sin(S.a);return{x:S.x+c*x-s*y,y:S.y+s*x+c*y}},toL=(S,x,y)=>{const c=Math.cos(S.a),s=Math.sin(S.a),dx=x-S.x,dy=y-S.y;return{x:c*dx+s*dy,y:-s*dx+c*dy}};
const onDeck=(S,x,y,m=0)=>{const q=toL(S,x,y);return Math.abs(q.x)<HW+8+m&&Math.abs(q.y)<HH+8+m};
function mkShip(B){return{x:B.x,y:B.y,a:B.a,d:B===BA?0:LEN,B,sail:false,v:0,wave:null,nextW:R(13,18),plank:1}}
const aboard=()=>L.ship&&L.ship.aboard;
FERRY32W=(x,y)=>{const S=L.ship;return!!(S&&S.aboard&&Math.abs(x-S.x)<420&&Math.abs(y-S.y)<420&&onDeck(S,x,y,30))};
/* move her, and everything on board with her */
function moveTo(S,x,y,a,s){const c0=Math.cos(S.a),s0=Math.sin(S.a),ox=S.x,oy=S.y,da=ad(S.a,a),c1=Math.cos(a),s1=Math.sin(a);
 const go=o=>{const dx=o.x-ox,dy=o.y-oy,lx=c0*dx+s0*dy,ly=-s0*dx+c0*dy;o.x=x+c1*lx-s1*ly;o.y=y+s1*lx+c1*ly};
 const bx=P.x,by=P.y;go(P);P.a+=da;{const vx=P.vx,vy=P.vy,c=Math.cos(da),q=Math.sin(da);P.vx=vx*c-vy*q;P.vy=vx*q+vy*c}cam.x+=P.x-bx;cam.y+=P.y-by;
 if(RUSTY&&!RUSTY.rm){go(RUSTY);RUSTY.a+=da}for(const g of s.hands.concat(s.search?[s.search.p]:[]))if(!g.rm){go(g);g.a+=da}
 for(const q of parts)if(q.f32)go(q);
 S.x=x;S.y=y;S.a=a;place(S,s)}
function place(S,s){s.spots.forEach((q,i)=>Object.assign(q,toW(S,SPOTS[i][0],SPOTS[i][1])));Object.assign(s.cabin,toW(S,...DOOR));s.beat.forEach((q,i)=>Object.assign(q,toW(S,...BEAT[i])))}
/* the rails, and the bridge you can't walk through */
function hold(S,o,r){const q=toL(S,o.x,o.y);let x=clamp(q.x,-HW+r,HW-r),y=clamp(q.y,-HH+r,HH-r);const x0=148-r,x1=208+r,y1=46+r;
 if(x>x0&&x<x1&&Math.abs(y)<y1){const l=x-x0,t=y1-Math.abs(y),m=x1-x;if(l<=t&&l<=m)x=x0;else if(t<=m)y=y<0?-y1:y1;else x=x1}
 if(x!==q.x||y!==q.y)Object.assign(o,toW(S,x,y))}
/* ---------- the mission ---------- */
const m=MIS[IDX];m.g=()=>inland(BA,96,40);m.gn='the wharf south of Yarrowgate';
m.brief="Silas is holding Monty in Blackwater Prison on Wrenhold, and the only way onto the island is the prison's supply ferry. Stow away with Rusty. It's a black night and a very rough sea. The deckhands search the deck the whole way across, so keep moving between hiding spots. If they find you once, it's over.";
const wild=()=>{WX.state='storm';WX.target=1;WX.t=420};
m.start=function(){nightFall(.98);wild();L.moor=null;L.ship=mkShip(BA)};
m.steps=()=>[
 a2talk(m.g(),'Fred',[['Fred',"That's the Blackwater supply boat. Bread, diesel and Silas's guards. It leaves in ten minutes.",'worried'],['Dez',"In this weather?"],['Fred',"In any weather. And you're on your own. They've got guns on the prison roof that'll knock a chopper out of the sky. I'll be on the radio.",'angry'],
  ['Fred',"The deckhands check the deck all the way over. They always look where somebody hid last time, so don't get comfortable.",''],['Rusty',"Woof."]]),
 {k:'go',x:BA.foot.x,y:BA.foot.y,r:34,txt:'Sneak up the gangway onto the ferry'},
 {k:'fn',hold:1,time:150,
  enter(s){const S=L.ship=L.ship||mkShip(BA);if(P.car){const c=P.car;c.driver=null;c.thr=0;c.vx=c.vy=0;P.car=null}
   s.spots=SPOTS.map(q=>({x:0,y:0,n:q[2]}));s.cabin={x:0,y:0};s.beat=BEAT.map(()=>({x:0,y:0}));s.hands=[];s.search=null;place(S,s);s.last=-1;s.now=-1;s.next=R(12,15);s.T0=M.timer;s.up=0;s.grace=4.5;s.from={x:P.x,y:P.y};S.aboard=true;
   const hand=(i,k)=>s.hands.push(xTrack(mkPed(s.beat[i].x,s.beat[i].y,{npc:true,keep:true,st:'walk',shirt:'#1d3a5a',hair:'#222',torch:1,lantern:1,wp:s.beat,wi:(i+1)%4,pause:0,k,xu:a5loop})));hand(0,0);if(DIFF.eN>1.05)hand(2,1);
   if(P.w!==0)P.w=0;P.vx=P.vy=0;P.swim=0;sfx('door');bigMsg('THE CROSSING','Hide. When they search, be somewhere else','#9fd0ff',2.6)},
  tgt(){const S=this.spots;if(!S)return null;let b=null,bd=1e9;for(let i=0;i<S.length;i++){if(i===this.last||(this.search&&i===this.search.i))continue;const d=hyp(S[i].x-P.x,S[i].y-P.y);if(d<bd){bd=d;b=S[i]}}return b?{x:b.x,y:b.y}:null},
  upd(s,dt){const S=L.ship;if(!S)return'The ferry left without you';a3calm(800);heat=0;P.swim=0;if(s.grace>0)s.grace-=dt;
   /* up the gangway, then the lines come off */
   if(s.up<1){s.up=Math.min(1,s.up+dt/1.5);const e=toW(S,0,S.B.side*100),f=s.up;P.x=lerp(s.from.x,e.x,f);P.y=lerp(s.from.y,e.y,f);P.vx=P.vy=0;P.a=Math.atan2(e.y-s.from.y,e.x-s.from.x);P.ph=(P.ph||0)+dt*14;if(RUSTY&&!RUSTY.inCar&&!RUSTY.rm){const b=clamp(f-.12,0,1);RUSTY.x=lerp(s.from.x,e.x,b)+10;RUSTY.y=lerp(s.from.y,e.y,b)+8}if(s.up>=1){S.sail=true;sfx('horn',.5);toast('The ferry is leaving','#9fd0ff')}return false}
   M.timer-=dt;const f=1-M.timer/s.T0;S.plank=Math.max(0,S.plank-dt*.8);
   const d0=S.d;S.d=LEN*ease(f);S.v=(S.d-d0)/Math.max(dt,1e-3);const p=pose(S.d),k=ss(f/.06)*ss((1-f)/.06);
   /* she rolls, yaws and slides about in the swell */
   const sw=Math.sin(GT*.83)*9*k,ya=(Math.sin(GT*.61)*.03+Math.sin(GT*1.37+1)*.014)*k;moveTo(S,p.x-Math.sin(p.a)*sw,p.y+Math.cos(p.a)*sw,p.a+ya,s);
   if(M.timer<=0)return true;
   waveUpd(S,s,dt,k);hold(S,P,8);if(RUSTY&&!RUSTY.inCar){if(!onDeck(S,RUSTY.x,RUSTY.y,20))Object.assign(RUSTY,{x:P.x+12,y:P.y+8});hold(S,RUSTY,8)}
   s.now=-1;for(let i=0;i<s.spots.length;i++)if(hyp(s.spots[i].x-P.x,s.spots[i].y-P.y)<22){s.now=i;break}
   const hid=s.now>=0;
   if(!(s.grace>0))for(const g of s.hands.concat(s.search?[s.search.p]:[])){if(g.rm||hid||s.search&&g===s.search.p&&(s.search.age=(s.search.age||0)+dt)<2.2)continue;/* out of a lit cabin: his eyes need two seconds */const d=hyp(P.x-g.x,P.y-g.y);if(d>110)continue;if(d>34&&Math.abs(ad(g.a,Math.atan2(P.y-g.y,P.x-g.x)))>.34)continue;say(g,'Oi! Stowaway!','#ffe08a');return'A deckhand found you'}
   if(foot(S,s,dt,k)===1)return'A deckhand found you';
   s.next-=dt;
   if(!s.search&&s.next<=0){const i=s.last>=0?s.last:s.now>=0?s.now:(Math.random()*s.spots.length)|0,c=s.cabin;
    s.search={i,t:0,phase:'go',p:xTrack(mkPed(c.x,c.y,{npc:true,keep:true,st:'walk',shirt:'#2a2a30',hair:'#111',torch:1,lantern:1,xu:()=>{}}))};say(s.search.p,'Search!','#ffe08a');sfx('star');toast('Search! They are checking '+s.spots[i].n,'#ff8a7a')}
   if(s.search){const Q=s.search,q=Q.p,t=Q.phase==='back'?s.cabin:s.spots[Q.i];if(Q.phase==='wait'){Q.t+=dt;q.a+=dt*3;if(s.now===Q.i&&hid){say(q,'Gotcha!','#ffe08a');return'They found you in '+s.spots[Q.i].n}if(Q.t>1.6)Q.phase='back'}
    else if(a3walk(q,t,Q.phase==='back'?60:52,dt,6)){if(Q.phase==='go'){Q.phase='wait';Q.t=0;if(s.now===Q.i&&hid){say(q,'Gotcha!','#ffe08a');return'They found you in '+s.spots[Q.i].n}}else{q.rm=true;s.search=null;s.last=s.now;s.next=R(13,17)}}}
   return false},
  txtf(){const Q=this.search,t=Math.max(0,Math.ceil((M.timer||0)*48/Math.max(1,this.T0||100)));return(Q?'Search on '+this.spots[Q.i].n+'! Be somewhere else':this.now>=0?'Hidden in '+this.spots[this.now].n+'. Next search soon':'Get to a hiding spot')+' · Wrenhold in '+t+' min'},
  done(){for(const g of this.hands||[])g.rm=true;if(this.search)this.search.p.rm=true;const S=L.ship;if(S){S.sail=false;S.v=0;S.B=BB;S.wave=null}}},
 {k:'cut',txt:'',enter(){const q=inland(BB,46);startCut({kind:'quay32',dur:4,dest:{x:q.x,y:q.y}});sfx('horn',.4)}},
 {k:'talk',lines:[['Dez',"Wrenhold. Rain, cliffs, and not one friendly face."],['Fred',"(on the radio) You're on. Good. The old keeper at the Cape Wren Light used to be a guard in there. Mack Dunleavy.",'smirk'],
  ['Fred',"(on the radio) Silas sacked him for feeding the prisoners. Mack hates Silas almost as much as I do.",''],['Rusty',"Woof!"]]}];
/* running on a wet, rolling deck: a second or so and your feet go from under you. Rusty growls when the crew come near, and
   if nobody quiets him somebody comes to look */
function foot(S,s,dt,k){const sp=hyp(P.vx,P.vy),run=sp>140||(keys.ShiftLeft||keys.ShiftRight||touchNos)&&sp>95;
 if(run&&P.stun<=0&&k>.5){s.run=(s.run||0)+dt;if(s.run>(s.runM||(s.runM=R(.8,1.5)))){s.run=0;s.runM=0;P.stun=.75;P.vx*=.5;P.vy*=.5;const a=S.a+PI/2;P.vx+=Math.cos(a)*R(-50,50);P.vy+=Math.sin(a)*R(-50,50);shake=Math.max(shake,3);sfx('punch',.3);sfx('splash',.25);for(let i=0;i<8;i++){part(P.x+R(-6,6),P.y+R(-6,6),R(-50,50),R(-50,50),.45,R(1.5,3.4),'#d6ebf4','foam');parts[parts.length-1].f32=1}if(!s.told){s.told=1;toast('The deck is wet and rolling. Walk, or you will slip','#ffc93c')}}}else s.run=Math.max(0,(s.run||0)-dt*1.5);
 if(!RUSTY||RUSTY.rm||RUSTY.inCar){s.gr=0;return 0}
 let g=null,gd=1e9;for(const q of s.hands.concat(s.search?[s.search.p]:[]))if(!q.rm){const d=hyp(q.x-RUSTY.x,q.y-RUSTY.y);if(d<gd){gd=d;g=q}}
 s.hush=Math.max(0,(s.hush||0)-dt);const bot=typeof PB!=='undefined'&&PB.on;
 if(g&&gd<135&&!(s.grace>0)){RUSTY.a+=ad(RUSTY.a,Math.atan2(g.y-RUSTY.y,g.x-RUSTY.x))*Math.min(1,dt*6);if(s.hush>0||bot)s.gr=Math.max(0,(s.gr||0)-dt*1.6);else{if(!s.gr)s.grN=0;s.gr=(s.gr||0)+dt/3.4;if((s.grT=(s.grT||0)-dt)<=0){s.grT=1.15;growl(.35+.5*s.gr)}if(!s.told2){s.told2=1;toast(TOUCH?'Rusty is growling. Tap CAR to quiet him':'Rusty is growling. Press E to quiet him','#ffc93c')}
   if(s.gr>=1){s.gr=0;s.hush=4;rustyBark();sfx('star');say(g,'What was that?','#ffe08a');let i=s.now,b=1e9;if(i<0)s.spots.forEach((q,j)=>{const d=hyp(q.x-P.x,q.y-P.y);if(d<b){b=d;i=j}});if(!s.search){s.last=i;s.next=0;toast('They heard Rusty!','#ff8a7a')}else{g.pause=0;g.a=Math.atan2(P.y-g.y,P.x-g.x);toast('They heard Rusty!','#ff8a7a')}}}}else s.gr=Math.max(0,(s.gr||0)-dt*.7);
 return 0}
/* a low growl, made here: two rough tones and a slow flutter */
function growl(v){try{if(!AC||muted)return;const t=AC.currentTime,g=AC.createGain(),f=AC.createBiquadFilter(),l=AC.createOscillator(),lg=AC.createGain();f.type='lowpass';f.frequency.value=420;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16*v,t+.12);g.gain.setValueAtTime(.16*v,t+.62);g.gain.exponentialRampToValueAtTime(.0001,t+.95);l.frequency.value=27;lg.gain.value=.09*v;l.connect(lg);lg.connect(g.gain);f.connect(g);g.connect(BUS&&BUS.sfx||MG);for(const h of[62,94]){const o=AC.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(h,t);o.frequency.linearRampToValueAtTime(h*.86,t+.95);o.connect(f);o.start(t);o.stop(t+1)}l.start(t);l.stop(t+1)}catch(e){oops('growl',e)}}
L.quiet=()=>{const s=M.steps&&M.steps[M.si];if(!aboard()||!s||!s.spots||s.up<1)return false;if(RUSTY&&!RUSTY.rm){if(hyp(RUSTY.x-P.x,RUSTY.y-P.y)<80){s.hush=5.5;L.pat=GT;sfx('blip',.35)}else toast('Rusty is too far away to hear you','#ffc93c')}return true};
{const _e=enterExit;enterExit=function(){if(state==='play'&&P.alive&&!CUT.on&&!TALK.on&&aboard()){L.quiet();return}return _e.apply(this,arguments)}}
/* lanterns swing as they walk */
if(typeof drawTorch==='function'){const _t=drawTorch;drawTorch=function(p){if(!p.lantern)return _t.apply(this,arguments);if(p.st==='down')return;const q=lamp(p);ctx.save();ctx.fillStyle='#17191d';ctx.beginPath();ctx.arc(q.x,q.y,4.6,0,TAU);ctx.fill();ctx.fillStyle='#ffd98a';ctx.beginPath();ctx.arc(q.x,q.y,3.2,0,TAU);ctx.fill();ctx.fillStyle='#fffbe6';ctx.beginPath();ctx.arc(q.x,q.y,1.5,0,TAU);ctx.fill();ctx.restore()}}
const lamp=p=>{const w=Math.sin((p.ph||0)*.9+GT*1.3)*.28;return{x:p.x+Math.cos(p.a+.35+w)*15,y:p.y+Math.sin(p.a+.35+w)*15}};
/* a big one comes over the side: it washes across the deck and shoves you along, unless you are tucked away. Deckhands hang on */
function waveUpd(S,s,dt,k){if(!S.wave){S.nextW-=dt;if(S.nextW<=0&&k>.9){S.nextW=R(15,23);if(s.now<0&&s.hands.some(g=>hyp(g.x-P.x,g.y-P.y)<170))return;S.wave={t:0,dir:Math.random()<.5?1:-1};toast('Big wave!','#9fd0ff')}else if(S.nextW<0)S.nextW=2;return}
 const w=S.wave,t0=w.t;w.t+=dt;if(t0<.9&&w.t>=.9){sfx('splash',.9);sfx('thunder',.25);shake=Math.max(shake,7);for(const g of s.hands)g.pause=Math.max(g.pause||0,1.1);
  for(let i=0;i<34;i++){const q=toW(S,R(-220,220),-w.dir*(HH+R(0,14))),c=Math.cos(S.a),n=Math.sin(S.a),v=w.dir*R(50,210),u=R(-30,30);part(q.x,q.y,c*u-n*v,n*u+c*v,R(.5,1.1),R(3,7),pick(['#e8f8ff','#cfe6f2']),'foam');parts[parts.length-1].f32=1}}
 if(w.t>.9&&w.t<1.7&&s.now<0){const v=w.dir*95*Math.sin((w.t-.9)/.8*PI),o=toL(S,P.x,P.y);o.y+=v*dt;Object.assign(P,toW(S,o.x,o.y))}
 if(w.t>2.6)S.wave=null}
/* thrown off, given up or gone back to the menu: nobody is left standing in the sea */
{const _c=cleanup;cleanup=function(){const S=L.ship;const r=_c.apply(this,arguments);if(S)try{L.ship=null;for(const q of parts)q.f32=0;if(S.aboard&&onDeck(S,P.x,P.y,60)&&P.alive){const q=inland(BA,150,-60);P.x=q.x;P.y=q.y;P.vx=P.vy=0;P.swim=0;cam.x=P.x;cam.y=P.y;if(RUSTY&&!RUSTY.rm){RUSTY.x=P.x+16;RUSTY.y=P.y+10}if(state==='play')toast('They throw you back ashore at Yarrowgate','#ff8a7a')}else if(S.B===BB)L.moor=Object.assign(S,{aboard:false})}catch(e){oops('cleanup',e)}return r}}
{const _c=cutUpd;cutUpd=function(dt){const q=CUT.on&&CUT.kind==='quay32';_c.apply(this,arguments);if(q&&!CUT.on){L.fade=1;if(L.ship)L.ship.aboard=false;if(RUSTY&&!RUSTY.rm){RUSTY.x=P.x+18;RUSTY.y=P.y+12}}}}
/* ---------- every frame ---------- */
const mine=()=>state==='play'&&M.act===m;let bt=0;/* the ordinary night shade makes way for this one, so what the lamps do reach is clear */
{const _t=updTail;updTail=function(){const r=_t.apply(this,arguments);if(L.k>0&&state==='play'&&!P.room)dark*=1-.62*L.k;return r}}
/* the Antarctica signpost stood right where she ties up at Wrenhold: a little further along the shore */
const post=()=>{const e=typeof EGG!=='undefined'&&EGG.spots&&EGG.spots.edge;if(e&&hyp(e.x-BB.x,e.y-BB.y)<420){const q=inland(BB,34,-470),l=nearestLand(q.x,q.y,300);e.x=l.x;e.y=l.y}};
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{post();if(state!=='play'){if(!M.act){L.ship=null;L.moor=null}return r}
 if(mine()&&!paused){if(!(CUT.on||TALK.on))DAYOFF+=dt;wild();if((bt-=dt)<=0&&aboard()){bt=.5;for(const c of cars)if(!c.keep&&!c.mis&&hyp(c.x-L.ship.x,c.y-L.ship.y)<900&&TY[c.t].boat)c.rm=true}}
 if(L.fade>0)L.fade=Math.max(0,L.fade-dt*1.1);if(L.moor&&hyp(P.x-L.moor.x,P.y-L.moor.y)>1900)L.moor=null}catch(e){oops('tick',e)}return r}}
/* no route card for a few steps across the deck */
if(typeof gpsUpd==='function'){const _g=gpsUpd;gpsUpd=function(){if(aboard()){GPS.main=GPS.way=null;GPS.tm=GPS.tw=0;return}return _g.apply(this,arguments)}}
{const _g=ggCam;ggCam=function(){const q=_g.apply(this,arguments);if(aboard()&&L.ship.sail){const k=ss(L.ship.v/60);q[2]*=1.04+.022*Math.sin(GT*1.05)*k;q[0]+=Math.sin(GT*.83)*5*k;q[1]+=Math.cos(GT*.7)*6*k}return q}}
/* ---------- drawing ---------- */
let SPR=null;if(window.LOST33)LOST33.add(()=>{SPR=DK=DG=TC=null});
function sprite(){if(SPR)return SPR;const cv=document.createElement('canvas'),K=2;cv.width=700*K;cv.height=300*K;const g=cv.getContext('2d');g.scale(K,K);g.translate(330,150);
 const hull=(e)=>{g.beginPath();g.moveTo(-306+e,-124+e);g.quadraticCurveTo(-312+e,0,-306+e,124-e);g.quadraticCurveTo(-300+e,138-e,-280,138-e);g.lineTo(226,138-e);g.bezierCurveTo(280,132-e,326-e,70,350-e*1.4,0);g.bezierCurveTo(326-e,-70,280,-132+e,226,-138+e);g.lineTo(-280,-138+e);g.quadraticCurveTo(-300+e,-138+e,-306+e,-124+e);g.closePath()};
 hull(0);g.fillStyle='#14171c';g.fill();hull(4);g.fillStyle='#7a2b22';g.fill();hull(7);g.fillStyle='#d9d6cc';g.fill();hull(11);g.fillStyle='#4a5058';g.fill();
 /* the plating fore and aft */
 g.save();hull(11);g.clip();g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;for(let x=-300;x<350;x+=26){g.beginPath();g.moveTo(x,-140);g.lineTo(x,140);g.stroke()}for(let k=0;k<70;k++){g.fillStyle=`rgba(${h2(k,1,5)>.5?'20,12,8':'150,90,50'},${.05+h2(k,2,5)*.1})`;g.beginPath();g.ellipse(-300+h2(k,3,5)*640,-130+h2(k,4,5)*260,4+h2(k,5,5)*20,2+h2(k,6,5)*7,h2(k,7,5)*3,0,TAU);g.fill()}g.restore();
 /* the open deck: wet planks */
 g.fillStyle='#6d563c';g.fillRect(-230,-126,456,252);for(let y=-126,i=0;y<126;y+=9,i++){g.fillStyle=`rgba(${i%2?'0,0,0':'255,230,190'},${.03+h2(i,1,8)*.07})`;g.fillRect(-230,y,456,9);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(-230,y,456,1);for(let k=0;k<4;k++)g.fillRect(-230+h2(i,k,9)*450,y,1,9)}
 g.fillStyle='rgba(20,40,60,.22)';for(let k=0;k<16;k++){g.beginPath();g.ellipse(-210+h2(k,1,6)*420,-110+h2(k,2,6)*220,14+h2(k,3,6)*34,5+h2(k,4,6)*10,0,0,TAU);g.fill()}
 g.strokeStyle='#e0b53a';g.lineWidth=2;g.setLineDash([12,8]);g.strokeRect(-140,-112,264,224);g.setLineDash([]);
 g.fillStyle='rgba(235,230,215,.5)';g.font='700 21px Barlow, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('BLACKWATER SUPPLY',-46,0);
 /* aft: winch, funnel vents, coils of rope */
 g.fillStyle='#22262c';g.fillRect(-286,-34,34,68);g.fillStyle='#8a8f96';for(const y of[-22,0,22])g.fillRect(-282,y-6,26,12);for(const y of[-92,92]){g.strokeStyle='#b79a63';g.lineWidth=4;for(const r of[7,12,17]){g.beginPath();g.arc(-268,y,r,0,TAU);g.stroke()}}
 /* forward: lashed containers and the anchor winch */
 const box=(x,y,w,h,c)=>{g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+4,y+5,w,h);g.fillStyle=c;g.fillRect(x,y,w,h);g.fillStyle='rgba(0,0,0,.18)';for(let k=4;k<w;k+=8)g.fillRect(x+k,y,2,h);g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=1.5;g.strokeRect(x,y,w,h)};
 box(236,-88,46,34,'#a4452f');box(236,-46,46,34,'#2f5f6b');box(236,-4,46,34,'#8a7a3a');box(236,38,46,34,'#4c6a3a');g.fillStyle='#22262c';g.beginPath();g.arc(312,0,11,0,TAU);g.fill();g.strokeStyle='#9aa0a8';g.lineWidth=3;g.stroke();
 /* the bridge */
 g.fillStyle='rgba(0,0,0,.4)';g.fillRect(152,-40,62,92);g.fillStyle='#e6e1d3';g.fillRect(148,-46,60,92);g.fillStyle='#c9c3b2';g.fillRect(154,-40,48,80);g.fillStyle='#ffd98a';g.fillRect(201,-38,6,76);g.fillStyle='#e6e1d3';for(const y of[-22,-6,10,26])g.fillRect(201,y,6,3);g.fillStyle='#6b2c22';g.fillRect(148,-9,5,18);g.fillStyle='#b8342a';g.beginPath();g.arc(172,-20,11,0,TAU);g.fill();g.fillStyle='#17191d';g.beginPath();g.arc(172,-20,7,0,TAU);g.fill();g.strokeStyle='#8a8f96';g.lineWidth=2;g.beginPath();g.moveTo(184,24);g.lineTo(184,4);g.moveTo(174,14);g.lineTo(194,14);g.stroke();
 /* rails, with a gap on both sides for the gangway */
 g.strokeStyle='#f0ede2';g.lineWidth=2.4;const rail=(x0,y0,x1,y1)=>{g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();const l=hyp(x1-x0,y1-y0);g.fillStyle='#f0ede2';for(let k=0;k<=l;k+=24){g.beginPath();g.arc(lerp(x0,x1,k/l),lerp(y0,y1,k/l),2.4,0,TAU);g.fill()}};
 for(const y of[-128,128]){rail(-230,y,-18,y);rail(18,y,226,y)}rail(-231,-128,-231,128);rail(227,-128,227,-50);rail(227,50,227,128);
 /* the five hiding places */
 const cr=(x,y,c)=>{g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-9,y-7,22,20);g.fillStyle=c;g.fillRect(x-11,y-10,22,20);g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=1.4;g.strokeRect(x-11,y-10,22,20);g.beginPath();g.moveTo(x-11,y-10);g.lineTo(x+11,y+10);g.stroke()};
 const[a,b,c,d,e]=SPOTS;for(const[x,y]of[[-14,-12],[13,-13],[-14,13],[14,12]])cr(a[0]+x,a[1]+y,'#8b6438');
 for(const q of[b,e]){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(q[0]+3,q[1]+5,36,17,0,0,TAU);g.fill();g.fillStyle=q===b?'#e8622f':'#f0912f';g.beginPath();g.ellipse(q[0],q[1],35,16,0,0,TAU);g.fill();g.fillStyle=q===b?'#f4efe2':'#c9701c';g.beginPath();g.ellipse(q[0],q[1],28,10.5,0,0,TAU);g.fill();g.fillStyle=q===b?'#b9572c':'#f0912f';for(const x of[-12,0,12])g.fillRect(q[0]+x-2,q[1]-10,4,20)}
 g.fillStyle='#3f372a';g.fillRect(c[0]-20,c[1]-18,40,36);g.strokeStyle='#1c1812';g.lineWidth=2;g.strokeRect(c[0]-20,c[1]-18,40,36);g.strokeStyle='#c9b48a';g.lineWidth=3;for(const r of[5,10]){g.beginPath();g.arc(c[0],c[1],r,0,TAU);g.stroke()}
 for(const[x,y]of[[-16,-12],[4,-15],[18,1],[-17,9],[3,15]]){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(d[0]+x+3,d[1]+y+4,9.5,0,TAU);g.fill();g.fillStyle='#8d2d26';g.beginPath();g.arc(d[0]+x,d[1]+y,9.5,0,TAU);g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=1.4;g.beginPath();g.arc(d[0]+x,d[1]+y,6.6,0,TAU);g.stroke()}
 return SPR=cv}
function plank(S,k){const x=S.B.side*132,l=52+34*(1-k);if(k<=.02)return;ctx.save();ctx.globalAlpha=Math.min(1,k*3);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(-9,S.B.side>0?x+3:x-l+3,22,l);ctx.fillStyle='#9a8a6a';ctx.fillRect(-11,S.B.side>0?x:x-l,22,l);ctx.fillStyle='rgba(0,0,0,.35)';for(let q=3;q<l;q+=7)ctx.fillRect(-11,S.B.side>0?x+q:x-q-2,22,2);ctx.fillStyle='#e8e2d6';for(const s of[-12,10])ctx.fillRect(s,S.B.side>0?x:x-l,2,l);ctx.restore()}
function wharf(B){const c=Math.cos(B.n),s=Math.sin(B.n);if(!vis(B.foot.x,B.foot.y,260))return;const z=zIn(B.foot.x,B.foot.y);ctx.save();ctx.translate(B.foot.x,B.foot.y);ctx.rotate(B.n);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(-74,-150,94,306);ctx.fillStyle='#6f5a40';ctx.fillRect(-78,-154,94,306);ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=1.4;for(let y=-154;y<152;y+=11){ctx.beginPath();ctx.moveTo(-78,y);ctx.lineTo(16,y);ctx.stroke()}
 ctx.fillStyle='#22252a';for(const y of[-140,-60,60,138]){ctx.beginPath();ctx.arc(8,y,6,0,TAU);ctx.fill()}ctx.fillStyle='#3a3f46';for(const y of LAMP)ctx.fillRect(-72,y-3,6,6);ctx.fillStyle='#ffe2a0';for(const y of LAMP){ctx.beginPath();ctx.arc(-60,y,5,0,TAU);ctx.fill()}ctx.restore();zOut(z)}
const LAMP=[-120,118];
const rnd=(i,j,k)=>h2(i&1023,j&1023,k);
/* a wild sea: long swells and breaking crests running with the wind */
function sea(S){const wa=.62,cx=Math.cos(wa),cy=Math.sin(wa),G=104,t=GT,dr=t*46,X0=vx0-120,X1=vx1+120,Y0=vy0-120,Y1=vy1+120;ctx.save();ctx.lineCap='round';
 const mx=(vx0+vx1)/2,my=(vy0+vy1)/2,rad=hyp(vx1-vx0,vy1-vy0)/2+140,u0=mx*cx+my*cy,v0=-mx*cy+my*cx;
 for(let i=Math.floor((u0-rad-t*70)/170);i<=(u0+rad-t*70)/170;i++){const u=i*170+t*70+Math.sin(i*2.1)*30;ctx.beginPath();let on=false;for(let v=-rad;v<=rad;v+=70){const w=u+Math.sin((v0+v)*.011+i*1.7+t*.4)*26,x=w*cx-(v0+v)*cy,y=w*cy+(v0+v)*cx,ok=x>X0-60&&x<X1+60&&y>Y0-60&&y<Y1+60&&inWaterAt(x-cx*50,y-cy*50)&&inWaterAt(x+cx*50,y+cy*50)&&inWaterAt(x-cy*50,y+cx*50)&&inWaterAt(x+cy*50,y-cx*50);if(ok)on?ctx.lineTo(x,y):ctx.moveTo(x,y);on=ok}ctx.strokeStyle='rgba(4,16,30,.34)';ctx.lineWidth=64;ctx.stroke();ctx.strokeStyle='rgba(150,195,220,.13)';ctx.lineWidth=20;ctx.stroke()}
 const ox=cx*dr,oy=cy*dr;for(let i=Math.floor((X0-ox)/G);i<=(X1-ox)/G;i++)for(let j=Math.floor((Y0-oy)/G);j<=(Y1-oy)/G;j++){const x=i*G+ox+rnd(i,j,1)*G,y=j*G+oy+rnd(i,j,2)*G,f=((t*(.28+rnd(i,j,3)*.2)+rnd(i,j,4))%1),a=Math.sin(f*PI);if(a<.08||!inWaterAt(x,y)||!inWaterAt(x+36,y)||!inWaterAt(x-36,y))continue;const l=22+rnd(i,j,5)*44,b=10+a*12;
  ctx.strokeStyle=`rgba(232,246,252,${.72*a})`;ctx.lineWidth=2+4.5*a;ctx.beginPath();ctx.moveTo(x+cy*l,y-cx*l);ctx.quadraticCurveTo(x+cx*b*1.7,y+cy*b*1.7,x-cy*l,y+cx*l);ctx.stroke();ctx.strokeStyle=`rgba(200,226,238,${.3*a})`;ctx.lineWidth=8*a+3;ctx.beginPath();ctx.moveTo(x+cy*l*.7-cx*9,y-cx*l*.7-cy*9);ctx.quadraticCurveTo(x+cx*b*.7,y+cy*b*.7,x-cy*l*.7-cx*9,y+cx*l*.7-cy*9);ctx.stroke()}
 if(S&&S.sail&&S.v>5){/* the wake she has left behind */const k=clamp(S.v/90,0,1);for(let q=22;q>=0;q--){const d=S.d-250-q*30;if(d<0)continue;const p=pose(d);if(!vis(p.x,p.y,160))continue;const f=1-q/23;ctx.fillStyle=`rgba(225,240,248,${.34*f*k})`;for(const e of[-1,0,1]){const o=e*(58+q*4)+Math.sin(q*3+t*2+e)*9;ctx.beginPath();ctx.ellipse(p.x-Math.sin(p.a)*o,p.y+Math.cos(p.a)*o,20+q*.6,13+rnd(q,e+2,7)*10,p.a,0,TAU);ctx.fill()}}}
 ctx.restore()}
function ship(S){if(!vis(S.x,S.y,430))return;ctx.save();ctx.translate(S.x,S.y);ctx.rotate(S.a);const t=GT,run=S.sail?clamp(S.v/90,0,1):0;
 /* white water along the hull */
 ctx.fillStyle='rgba(6,14,24,.45)';ctx.beginPath();ctx.ellipse(6,10,362,160,0,0,TAU);ctx.fill();
 for(const s of[-1,1])for(const[o,w,a]of[[5,13,.3],[3,5,.75]]){ctx.strokeStyle=`rgba(236,248,252,${a*(.7+.3*run)})`;ctx.lineWidth=w;ctx.lineJoin='round';ctx.beginPath();for(let x=-312;x<=352;x+=12){const e=x>226?138*Math.sqrt(Math.max(0,1-(x-226)/126)):138,p=Math.sin(x*.045+t*(2+3*run)+s)*3.4+Math.sin(x*.11+t*(3+5*run)+s*2)*2.4;x===-312?ctx.moveTo(x,s*(e+o+p)):ctx.lineTo(x,s*(e+o+p))}ctx.stroke()}
 if(run>.05){ctx.fillStyle=`rgba(240,250,255,${.55*run})`;for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(356,0);ctx.quadraticCurveTo(300,s*(118+Math.sin(t*3)*8),196,s*(184+Math.sin(t*2.2)*12));ctx.quadraticCurveTo(262,s*120,340,0);ctx.fill()}}
 plank(S,S.plank===undefined?1:S.plank);ctx.drawImage(sprite(),-330,-150,700,300);
 /* a sheet of water running over the deck */
 const w=S.wave;if(w&&w.t>.75){const f=clamp((w.t-.75)/1.1,0,1),a=Math.sin(Math.min(1,f)*PI*.9)*.75*(1-ss((w.t-1.7)/.9)),y=lerp(-150,110,f)*w.dir;ctx.save();ctx.beginPath();ctx.rect(-306,-136,540,272);ctx.clip();const g=ctx.createLinearGradient(0,y-110*w.dir,0,y+18*w.dir);g.addColorStop(0,'rgba(190,220,235,0)');g.addColorStop(.8,`rgba(200,228,240,${.6*a})`);g.addColorStop(1,`rgba(250,254,255,${a})`);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-310,y-120*w.dir);ctx.lineTo(-310,y);for(let x=-310;x<=240;x+=22)ctx.lineTo(x,y+Math.sin(x*.06+t*5)*8+Math.sin(x*.021+2)*12);ctx.lineTo(240,y-120*w.dir);ctx.closePath();ctx.fill();ctx.restore()}
 ctx.restore()}
{const _x=xGround;xGround=function(){_x.apply(this,arguments);if(state!=='play'||P.room)return;try{const S=L.ship||L.moor||(M.idx===IDX&&!M.act&&hyp(P.x-BA.x,P.y-BA.y)<1800?(L.idle=L.idle||mkShip(BA)):null);if(!S&&!(M.idx>=IDX))return;
 if(mine()||L.moor&&L.k>.02)if(aboard()||vis(S.x,S.y,900))sea(S);wharf(BA);wharf(BB);if(S)ship(S)}catch(e){oops('ground',e)}}}
/* ---------- the dark ---------- */
let DK=null,DG=null;L.k=0;let kt=0;
{const _x=xScreen;xScreen=function(){_x.apply(this,arguments);try{dim()}catch(e){oops('dark',e)}}}
function dim(){const now=performance.now(),dt=Math.min(.1,Math.max(0,(now-kt)/1000));kt=now;const want=mine()?1:0;L.k=want>L.k?Math.min(1,L.k+dt/1.4):Math.max(want,L.k-dt/5);if(state!=='play'){L.k=0;L.fade=0;return}if(P.room||L.k<=.01){fade();return}
 const z=WMX.a/DPR,Q=.5,w=Math.ceil(W*Q),h=Math.ceil(H*Q);if(!DK||DK.width!==w||DK.height!==h){DK=document.createElement('canvas');DK.width=w;DK.height=h;DG=DK.getContext('2d')}
 const S=L.ship||L.moor,g=DG,sea=aboard()?1:0;L.s=(L.s||0)+(sea-(L.s||0))*Math.min(1,dt*1.5);const X=x=>(x*WMX.a+WMX.e)/DPR*Q,Y=y=>(y*WMX.a+WMX.f)/DPR*Q,q=z*Q,bolt=clamp((WX.flash||0)*1.1,0,1);
 g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);g.fillStyle=`rgba(1,3,9,${lerp(.9,.985,L.s)*ss(L.k)*(1-.72*bolt)})`;g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-out';
 const hole=(x,y,r,a)=>{const sx=X(x),sy=Y(y),R0=r*q;if(sx<-R0||sy<-R0||sx>w+R0||sy>h+R0)return;const G=g.createRadialGradient(sx,sy,0,sx,sy,R0);G.addColorStop(0,`rgba(0,0,0,${a})`);G.addColorStop(.35,`rgba(0,0,0,${a*.72})`);G.addColorStop(.7,`rgba(0,0,0,${a*.24})`);G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(sx-R0,sy-R0,R0*2,R0*2)};
 /* what is lit on board stays on board: the water beyond the rail gets only a glimmer */
 const deck=f=>{if(!S)return f();g.save();g.beginPath();[[-306,-134],[-306,134],[226,134],[290,122],[334,60],[346,0],[334,-60],[290,-122],[226,-134]].forEach((v,i)=>{const p=toW(S,v[0],v[1]);i?g.lineTo(X(p.x),Y(p.y)):g.moveTo(X(p.x),Y(p.y))});g.closePath();g.clip();f();g.restore()};
 const o=P.car||P;if(L.s>.5&&S){deck(()=>hole(o.x,o.y,165,.9));hole(o.x,o.y,175,.34)}else hole(o.x,o.y,lerp(300,165,L.s),lerp(.86,.9,L.s));if(P.car){cone(P.car.x,P.car.y,P.car.a,420,.42,.85)}
 function cone(x,y,a,l,hf,al){const sx=X(x),sy=Y(y),R0=l*q;if(sx<-R0||sy<-R0||sx>w+R0||sy>h+R0)return;const G=g.createRadialGradient(sx,sy,2,sx,sy,R0);G.addColorStop(0,`rgba(0,0,0,${al})`);G.addColorStop(.6,`rgba(0,0,0,${al*.6})`);G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.beginPath();g.moveTo(sx,sy);g.arc(sx,sy,R0,a-hf,a+hf);g.closePath();g.fill()}
 for(const p of peds)if(p.lantern&&!p.rm&&p.st!=='down'){const u=lamp(p),fl=1+.05*Math.sin(GT*9+(p.k||0)*2);deck(()=>{hole(u.x,u.y,150*fl,.95);cone(p.x,p.y,p.a,150,.5,.45)});hole(u.x,u.y,120*fl,.22)}
 for(const p of peds)if(p.torch&&!p.lantern&&!p.rm&&p.st!=='down'){cone(p.x,p.y,p.a,195,.46,.92);hole(p.x,p.y,46,.6)}
 if(M.npc&&!M.npc.rm)hole(M.npc.x,M.npc.y,70,.5);
 for(const B of[BA,BB])for(const y of LAMP){const c=Math.cos(B.n),s=Math.sin(B.n);hole(B.foot.x-c*60-s*y,B.foot.y-s*60+c*y,175,.72)}
 if(S){const sw=1+.12*Math.sin(GT*2.3)+.06*Math.sin(GT*7.1);for(const[x,y,r,a]of[[-250,0,140,.55],[212,0,140,.7],[140,0,74,.6],[322,0,60,.4]]){const p=toW(S,x,y);deck(()=>hole(p.x,p.y,r*sw,a));hole(p.x,p.y,r*sw,.12)}for(const u of SPOTS){const p=toW(S,u[0],u[1]);deck(()=>hole(p.x,p.y,54,.42))}}
 ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.imageSmoothingEnabled=true;ctx.drawImage(DK,0,0,W,H);
 /* the few lights there are, warm on top of the dark, and rings on the hiding places */
 if(S){const V=(x,y)=>{const p=toW(S,x,y);return[(p.x*WMX.a+WMX.e)/DPR,(p.y*WMX.a+WMX.f)/DPR]},dot=(x,y,c,r,a)=>{const[u,v]=V(x,y),G=ctx.createRadialGradient(u,v,0,u,v,r*z);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(.25,`rgba(${c},${a*.35})`);G.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=G;ctx.fillRect(u-r*z,v-r*z,r*2*z,r*2*z)},K=ss(L.k);
  for(const p of peds)if(p.lantern&&!p.rm){const u=lamp(p),a=(u.x*WMX.a+WMX.e)/DPR,b=(u.y*WMX.a+WMX.f)/DPR,G=ctx.createRadialGradient(a,b,0,a,b,130*z);G.addColorStop(0,`rgba(255,214,130,${.5*K})`);G.addColorStop(.12,`rgba(255,190,96,${.24*K})`);G.addColorStop(.5,`rgba(255,170,80,${.09*K})`);G.addColorStop(1,'rgba(255,160,70,0)');ctx.fillStyle=G;ctx.fillRect(a-130*z,b-130*z,260*z,260*z)}
  dot(286,-112,'255,60,50',26,.8*K);dot(286,112,'70,255,120',26,.8*K);dot(212,0,'255,206,120',80,.34*K);dot(-250,0,'255,190,110',70,.3*K);dot(140,0,'255,190,110',34,.35*K);
  const s=M.steps&&M.steps[M.si];
  if(aboard()&&s&&s.spots&&RUSTY&&!RUSTY.rm&&!RUSTY.inCar){const u=(RUSTY.x*WMX.a+WMX.e)/DPR,v=(RUSTY.y*WMX.a+WMX.f)/DPR;ctx.textAlign='center';ctx.textBaseline='middle';if(s.gr>.02){const f=clamp(s.gr,0,1);ctx.font=`italic 700 ${12+6*f}px Barlow, sans-serif`;otext('grrr'+'r'.repeat(Math.round(f*4)),u+Math.sin(GT*38)*1.6*f,v-22*z-6,f>.6?'#ff8a7a':'#ffe08a',4);ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=6;ctx.beginPath();ctx.arc(u,v,17*z,0,TAU);ctx.stroke();ctx.strokeStyle=f>.6?'#ff5a4a':'#ffc93c';ctx.lineWidth=3;ctx.beginPath();ctx.arc(u,v,17*z,-PI/2,-PI/2+TAU*f);ctx.stroke()}else if(L.pat&&GT-L.pat<1.1){ctx.globalAlpha=clamp((1.1-(GT-L.pat))*2,0,1);ctx.font='700 13px Barlow, sans-serif';otext('Shh, boy',u,v-20*z-6,'#9fe8c0',4);ctx.globalAlpha=1}}
  if(aboard()&&s&&s.spots&&S.sail)for(let i=0;i<5;i++){const[u,v]=V(SPOTS[i][0],SPOTS[i][1]),bad=s.search&&s.search.i===i&&s.search.phase!=='back';ctx.strokeStyle=bad?`rgba(255,90,70,${.55+.4*Math.sin(GT*9)})`:s.now===i?'rgba(124,252,154,.8)':`rgba(159,208,255,${.3+.14*Math.sin(GT*3+i)})`;ctx.lineWidth=bad?3:2;ctx.beginPath();ctx.arc(u,v,22*z,0,TAU);ctx.stroke()}}
 ctx.restore();if(aboard())tilt(S);fade()}
let TC=null;const CALM=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches;
/* what is on the screen so far (the world, not the writing) leans over as she rolls */
function tilt(S){const k=S.sail?ss(S.v/60):0,w=S.wave&&S.wave.t>.7?Math.sin(clamp((S.wave.t-.7)/1.6,0,1)*PI)*S.wave.dir*.022:0;L.roll=(Math.sin(GT*.83)*.02+Math.sin(GT*1.41+.7)*.008+w)*k;if(CALM||Math.abs(L.roll)<5e-4)return;const c=ctx.canvas;if(!TC||TC.width!==c.width||TC.height!==c.height){TC=document.createElement('canvas');TC.width=c.width;TC.height=c.height}
 const g=TC.getContext('2d',{alpha:false});g.drawImage(c,0,0);const a=Math.abs(L.roll),e=Math.cos(a)+Math.sin(a)*Math.max(c.width/c.height,c.height/c.width);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.translate(c.width/2,c.height/2);ctx.rotate(L.roll);ctx.scale(e,e);ctx.drawImage(TC,-c.width/2,-c.height/2);ctx.restore()}
function fade(){if(!(L.fade>0))return;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle=`rgba(0,0,0,${ss(L.fade)})`;ctx.fillRect(0,0,W,H);ctx.restore()}
{const _d=drawCut;drawCut=function(){if(CUT.kind!=='quay32')return _d.apply(this,arguments);const T=CUT.t,sm=W<520;ctx.fillStyle=`rgba(0,0,0,${ss(T/.9)})`;ctx.fillRect(0,0,W,H);const a=clamp(Math.min((T-.8)/.6,(CUT.dur-T)/.5),0,1);if(a>0){ctx.globalAlpha=a;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=(sm?34:58)+'px Anton, Impact, sans-serif';otext('WRENHOLD',W/2,H*.44,'#ffc93c',7);ctx.font='600 '+(sm?15:19)+'px Barlow, sans-serif';otext('The middle of the night. Nobody saw you get off',W/2,H*.44+(sm?36:52),'#fff',4);ctx.globalAlpha=1}}}
console.log('ferry32: ready, '+Math.round(LEN)+' units across');
})();
