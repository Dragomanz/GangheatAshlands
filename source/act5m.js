/* ================= GANGHEAT: ASHLANDS · ACT 5 (Blackwater) =================
   Wrenhold: the supply ferry, Mack Dunleavy and the Cape Wren Light, Blackwater Prison, Monty, and the long night at the lighthouse. */
const ACT_BREAK4=30;
const WRP=CBY.bal;
const A5={};
function a5memo(k,f){return A5[k]||(A5[k]=f())}
function wrenI(){return a5memo('isl',()=>ISLANDS.find(i=>i.n==='Wrenhold')||{x:45037,y:43882,r:2651})}
function onWren(x,y){const I=wrenI();return hyp(x-I.x,y-I.y)<I.r+400}
/* the Cape Wren Light: the tower, and the door Mack stands at */
function lampPt(){return a5memo('lamp',()=>{const L=LIGHTS.find(l=>l.n==='Cape Wren Light')||{x:47023,y:44841};a3ready(L,1400);return{x:L.x,y:L.y}})}
function lightPt(){return a5memo('light',()=>{const L=lampPt(),q=nearestLand(L.x-70,L.y+46,300);return{x:q.x,y:q.y}})}
/* Wrenport harbour: the last road node at the water, and the end of the wharf */
function harbourPt(){return a5memo('harb',()=>{a3ready({x:45526,y:45352},1400);const id=nearestNode(45526,45352,900);return id>=0?{x:NODES[id].x,y:NODES[id].y}:nearestLand(45526,45352,600)})}
function flarePt(){return a5memo('flare',()=>{const h=harbourPt(),w=nearestWater(h.x,h.y+120,900);const d=hyp(w.x-h.x,w.y-h.y)||1;let p={x:h.x,y:h.y};
 for(let t=0;t<=1;t+=.04){const x=lerp(h.x,w.x,t),y=lerp(h.y,w.y,t);if(!onGround(x,y)||inWaterAt(x,y))break;if(!hitWorld(x,y,10))p={x,y}}return p})}
function a5floor(key,at,w,h,kind){return a5memo(key,()=>{a3ready(at,1800);const f=clearPt(at.x,at.y,h/2,w/2);return{x:f.x,y:f.y,w,h,kind}})}
function deckF(){const d=ygDockPt();return a5floor('deck',{x:d.x,y:d.y-260},460,260,'deck')}
function prisonF(){return a5floor('prison',{x:44700,y:42950},560,420,'prison')}
function pumpF(){const p=prisonF();return a5floor('pump',{x:p.x-520,y:p.y+420},340,260,'pump')}
function cliffF(){const p=prisonF();return a5floor('cliff',{x:p.x-1050,y:p.y+560},320,540,'cliff')}
function tunnelPt(){const F=prisonF();return{x:F.x-F.w/2+44,y:F.y+F.h/2-40}}
function tunnelOut(){const F=prisonF();return a5memo('tout',()=>nearestLand(F.x-F.w/2-60,F.y+F.h/2+90,300))}
/* the cliff path below the lighthouse, Mack's end first */
function keeperPath(){return a5memo('kpath',()=>{const L=lampPt(),out=[];let x=L.x-60,y=L.y+80;const a0=Math.atan2(45050-L.y,45900-L.x);
 for(let k=0;k<7;k++){const a=a0+Math.sin(k*1.3)*.35,q=nearestLand(x,y,300);out.push({x:q.x,y:q.y});x=q.x+Math.cos(a)*165;y=q.y+Math.sin(a)*165}return out})}
function pathD(L,x,y){let b=1e9;for(let i=1;i<L.length;i++)b=Math.min(b,distSeg(x,y,L[i-1].x,L[i-1].y,L[i].x,L[i].y));return b}
/* the climb up the Blackwater cliffs: a zigzag of ledges, three overhangs the searchlights can't reach */
function climbRoute(){const F=cliffF(),x=F.x,y0=F.y-F.h/2,h=F.h;return[{x,y:y0+h-26},{x:x-100,y:y0+h-120},{x:x+92,y:y0+h-215},{x:x-92,y:y0+h-310},{x:x+84,y:y0+h-400},{x:x-20,y:y0+24}]}
function climbLights(){const F=cliffF(),y0=F.y-F.h/2-40;return[{x:F.x-70,y:y0,a0:PI/2,amp:.78,per:12,ph:0,r:620,half:.11},{x:F.x+80,y:y0,a0:PI/2,amp:.78,per:14.6,ph:3.1,r:620,half:.11}]}
const beamA=(b,t)=>b.a0+Math.sin(((t??GT)+b.ph)*TAU/b.per)*b.amp;
const OVERHANGS=[0,1,2,3,4];
const SILAS5={shirt:'#2b2d42',hair:'#141414',skin:'#c98b5e',band:'#d7263d'};
Object.assign(LOOKS,{
 Mack:{name:'Mack',shirt:'#2f4a5a',hair:'#d8d8d8',skin:'#e8b894',hs:'buzz'},
 Monty:{name:'Monty',shirt:'#2a6f97',hair:'#2b1b12',skin:'#e0ac69',hs:'side'}});
if(!LOOKS.Fred)LOOKS.Fred={name:'Fred',shirt:'#6e3f22',hair:'#3b2416',hs:'',skin:'#a8693d'};
/* someone on Dez's side who stands their ground and shoots Silas's men */
function a5shooter(p,dt){if(p.st==='down')return;p.vx=p.vy=0;p.cd=(p.cd===undefined?1:p.cd)-dt;let foe=null,fd=p.rng||300;
 for(const q of peds)if((q.gang||q.guard)&&q.mis&&q.st!=='down'&&!q.npc){const d=hyp(q.x-p.x,q.y-p.y);if(d<fd){fd=d;foe=q}}
 if(foe){p.a+=ad(p.a,Math.atan2(foe.y-p.y,foe.x-p.x))*Math.min(1,dt*8);if(p.cd<=0&&los(p.x,p.y,foe.x,foe.y)){p.cd=R(1.1,1.7);const a=Math.atan2(foe.y-p.y,foe.x-p.x);fire(p.x+Math.cos(a)*10,p.y+Math.sin(a)*10,a,.08,10,'p');p.shoot=.08;sfx('shot',vol(p.x,p.y)*.6)}}}
/* a patrol in the dark: torch guards who swap ends now and then */
function a5guards(F,n,keepAway){const segD=(A,B,q)=>{const vx=B.x-A.x,vy=B.y-A.y,l=vx*vx+vy*vy||1,u=clamp(((q.x-A.x)*vx+(q.y-A.y)*vy)/l,0,1);return hyp(A.x+vx*u-q.x,A.y+vy*u-q.y)};
 const pickP=()=>({x:F.x+R(-F.w/2+40,F.w/2-40),y:F.y+R(-F.h/2+50,F.h/2-50)});const list=[];
 for(let k=0;k<n;k++){let A,B;for(let t=0;t<80;t++){A=pickP();B=pickP();if(hyp(A.x-B.x,A.y-B.y)>120&&keepAway.every(q=>segD(A,B,q)>q.r))break}
  list.push(xTrack(mkPed(A.x,A.y,{npc:true,keep:true,st:'walk',shirt:'#3a4048',hair:'#111',torch:1,wp:[A,B],wi:1,pause:R(0,2),alert:0,xu:patrolUpd})))}return list}
/* torch guards: true the moment one sees you (with a three second grace between sightings) */
function a5spotted(list,tp,s){for(const g of list||[]){if(g.rm)continue;const d=hyp(tp.x-g.x,tp.y-g.y);if(d>115)continue;if(d>30&&Math.abs(ad(g.a,Math.atan2(tp.y-g.y,tp.x-g.x)))>.32)continue;if(!los(g.x,g.y,tp.x,tp.y))continue;
  if(GT-(s.spotT||-99)<3)continue;s.spotT=GT;g.alert=2.6;say(g,'Who goes there?','#ffe08a');sfx('star');return g}return null}
/* a deckhand walking the edge of the ferry deck */
function a5loop(p,dt){if(p.pause>0){p.pause-=dt;p.a+=Math.sin(GT*1.3+p.k)*dt*1.2;return}const t=p.wp[p.wi],d=hyp(t.x-p.x,t.y-p.y);if(d<8){p.wi=(p.wi+1)%p.wp.length;if(Math.random()<.5)p.pause=R(.8,2);return}
 const a=Math.atan2(t.y-p.y,t.x-p.x);p.a+=ad(p.a,a)*Math.min(1,dt*5);p.x+=Math.cos(a)*48*dt;p.y+=Math.sin(a)*48*dt;p.ph=(p.ph||0)+48*dt*.16}
/* weak Monty shuffles after Dez */
function a5weak(p,dt){if(p.st==='down')return;const d=hyp(P.x-p.x,P.y-p.y);if(d>34&&d<260)a3walk(p,P,d>120?88:66,dt,30);else{p.vx=p.vy=0}}

MIS.push(
 /* ---------------- 31 · FRED ---------------- */
 {n:'Last Ferry',who:'Fred',C:YG,pay:2000,g:ygDockPt,gn:'the Yarrowgate docks',outro:'Find the lighthouse keeper, Mack Dunleavy, on Cape Wren',
  brief:"Silas is holding Monty in Blackwater Prison on Wrenhold, and the only way onto the island is the prison's supply ferry. Stow away with Rusty. The deckhands search the deck the whole way across, so keep moving between hiding spots. If they find you once, it's over.",
  start(){nightFall(.96)},
  steps:()=>{const d=ygDockPt();return[
   a2talk(d,'Fred',[['Fred',"That's the Blackwater supply boat. Bread, diesel and Silas's guards. It leaves in ten minutes.",'worried'],['Dez',"You're not coming."],
    ['Fred',"Can't. They've got guns on the prison roof that'll knock a chopper out of the sky. I'll be on the radio.",'angry'],
    ['Fred',"The deckhands check the deck all the way over. They always look where somebody hid last time, so don't get comfortable.",''],['Rusty',"Woof."]]),
   {k:'go',get x(){return deckF().x},get y(){return deckF().y+deckF().h/2-30},r:60,txt:'Sneak onto the ferry deck',enter(){M.a5F=deckF()}},
   {k:'fn',hold:1,time:150,enter(s){const F=deckF();M.a5F=F;s.F=F;const x0=F.x-F.w/2,y0=F.y-F.h/2;
     s.spots=[{x:x0+58,y:y0+60,n:'the crates'},{x:x0+58,y:y0+F.h-58,n:'the lifeboat'},{x:F.x-30,y:F.y+62,n:'the rope locker'},{x:x0+F.w-150,y:y0+62,n:'the fuel drums'},{x:x0+F.w-150,y:y0+F.h-60,n:'the life rafts'}];M.a5spots=s.spots;
     s.cabin={x:x0+F.w-46,y:F.y};s.last=-1;s.now=-1;s.next=R(12,15);s.search=null;s.found=0;
     const C=[{x:x0+24,y:y0+22},{x:x0+F.w-24,y:y0+22},{x:x0+F.w-24,y:y0+F.h-22},{x:x0+24,y:y0+F.h-22}];
     s.hands=[xTrack(mkPed(C[0].x,C[0].y,{npc:true,keep:true,st:'walk',shirt:'#1d3a5a',hair:'#222',torch:1,wp:C,wi:1,pause:0,k:0,xu:a5loop}))];
     if(DIFF.eN>1.05)s.hands.push(xTrack(mkPed(C[2].x,C[2].y,{npc:true,keep:true,st:'walk',shirt:'#1d3a5a',hair:'#222',torch:1,wp:C,wi:3,pause:0,k:1,xu:a5loop})));
     if(!P.car){P.x=F.x-F.w/2+60;P.y=F.y+F.h/2-60;P.vx=P.vy=0}if(typeof RUSTY!=='undefined'&&RUSTY&&!RUSTY.inCar){RUSTY.x=P.x+12;RUSTY.y=P.y+8}if(P.w!==0)P.w=0;
     bigMsg('THE CROSSING','Hide. When they search, be somewhere else','#9fd0ff',2.6)},
    tgt(){const S=this.spots;if(!S)return null;let b=null,bd=1e9;for(let i=0;i<S.length;i++){if(i===this.last||(this.search&&i===this.search.i))continue;const d=hyp(S[i].x-P.x,S[i].y-P.y);if(d<bd){bd=d;b=S[i]}}return b?{x:b.x,y:b.y}:null},
    upd(s,dt){a3calm(800);heat=0;M.timer-=dt;if(M.timer<=0)return true;const tp=P.car||P,F=s.F;
     if(!inRect(F,tp.x,tp.y,30))return'You went over the side';
     s.now=-1;for(let i=0;i<s.spots.length;i++)if(hyp(s.spots[i].x-tp.x,s.spots[i].y-tp.y)<22){s.now=i;break}
     const hid=s.now>=0&&!P.car;
     for(const g of s.hands.concat(s.search?[s.search.p]:[])){if(g.rm||hid)continue;const d=hyp(tp.x-g.x,tp.y-g.y);if(d>110)continue;if(d>28&&Math.abs(ad(g.a,Math.atan2(tp.y-g.y,tp.x-g.x)))>.34)continue;if(!los(g.x,g.y,tp.x,tp.y))continue;say(g,'Oi! Stowaway!','#ffe08a');return'A deckhand found you'}
     s.next-=dt;
     if(!s.search&&s.next<=0){const i=s.last>=0?s.last:s.now>=0?s.now:(Math.random()*s.spots.length)|0;const c=s.cabin;
      s.search={i,t:0,phase:'go',p:xTrack(mkPed(c.x,c.y,{npc:true,keep:true,st:'walk',shirt:'#2a2a30',hair:'#111',torch:1,xu:()=>{}}))};say(s.search.p,'Search!','#ffe08a');sfx('star');toast('Search! They are checking '+s.spots[i].n,'#ff8a7a')}
     if(s.search){const S=s.search,p=S.p,t=S.phase==='back'?s.cabin:s.spots[S.i];if(S.phase==='wait'){S.t+=dt;p.a+=dt*3;if(s.now===S.i&&hid){say(p,'Gotcha!','#ffe08a');return'They found you in '+s.spots[S.i].n}if(S.t>1.6)S.phase='back'}
      else if(a3walk(p,t,S.phase==='back'?60:52,dt,6)){if(S.phase==='go'){S.phase='wait';S.t=0;if(s.now===S.i&&hid){say(p,'Gotcha!','#ffe08a');return'They found you in '+s.spots[S.i].n}}else{p.rm=true;s.search=null;s.last=s.now;s.next=R(13,17)}}}
     return false},
    txtf(){const S=this.search,m=Math.max(0,Math.ceil((M.timer||0)*48/Math.max(1,150*DIFF.time*TIMER_K)));return(S?'Search on '+this.spots[S.i].n+'! Be somewhere else':this.now>=0?'Hidden in '+this.spots[this.now].n+'. Next search soon':'Get to a hiding spot')+' · Wrenhold in '+m+' min'},
    done(){for(const g of this.hands||[])g.rm=true;if(this.search)this.search.p.rm=true;M.a5spots=null}},
   {k:'cut',txt:'',enter(){const a=nearestWater(d.x,d.y,900),h=harbourPt(),b=nearestWater(h.x,h.y+120,900);M.a5F=null;startCut({kind:'ferry',dur:7,from:a,to:b,dest:{x:h.x,y:h.y},title:'WRENHOLD',sub:'The Blackwater supply ferry · dawn'})}},
   {k:'talk',lines:[['Dez',"Wrenhold. Rain, cliffs, and not one friendly face."],['Fred',"(on the radio) You're on. Good. The old keeper at the Cape Wren Light used to be a guard in there. Mack Dunleavy.",'smirk'],
    ['Fred',"(on the radio) Silas sacked him for feeding the prisoners. Mack hates Silas almost as much as I do.",''],['Rusty',"Woof!"]]}]}},

 /* ---------------- 32 · MACK ---------------- */
 {n:'The Keeper',who:'Mack',C:WRP,pay:1500,g:harbourPt,gn:'Wrenport harbour',outro:'Mack has a way in. The old pump house below the prison',
  brief:"Mack Dunleavy keeps the Cape Wren Light. Find the lighthouse in the fog without a map. A prison patrol is out looking for the stowaway, so expect company on the cliff path. Stay on the path, and don't let them get to Mack.",
  start(){nightFall(.9);WX.state='rain';WX.target=.8;WX.t=420},
  steps:()=>{const l=lightPt();return[
   {k:'talk',lines:[['Dez',"Fog like soup. The lighthouse is east, on the cape. Somewhere."],['Rusty',"Woof."]]},
   {k:'go',x:l.x,y:l.y,r:70,txt:'Find the Cape Wren Light in the fog',enter(){M.a5fog=1;M.noMap=1},done(){M.a5fog=0;M.noMap=0}},
   a2talk(l,'Mack',[['Mack',"Stop there. That's far enough, son. Who sent you?",'angry'],['Dez',"Fred. Silas has my cousin in Blackwater."],
    ['Mack',"Silas. Hah. Then we've got the same problem. I guarded that place for eleven years.",'smirk'],['Mack',"Hang on. Torches on the cliff path. That's a prison patrol, and they're looking for you.",'worried'],
    ['Mack',"Keep to the path. It's a long way down, and the rocks don't care whose side you're on.",'']]),
   {k:'fn',fight:1,enter(s){const L=keeperPath();s.L=L;M.a5path=L;const m=L[0];s.mack=xTrack(mkPed(m.x,m.y,{npc:true,keep:true,shopkeep:1,kname:'MACK',st:'idle',...LOOKS.Mack,armed:true,rng:260,xu:a5shooter}));s.mack.hp=100;M.a4inf=s.mack;
     s.list=[];s.left=Math.max(4,Math.round(6*DIFF.eN));s.sp=2;s.off=0;bigMsg('THE CLIFF PATH','Stop the patrol. Stay on the path','#ffc93c',2.4)},
    tgt(){let b=null,bd=1e9;for(const p of this.list||[]){if(p.st==='down'||p.rm)continue;const d=hyp(p.x-P.x,p.y-P.y);if(d<bd){bd=d;b={x:p.x,y:p.y}}}return b||(this.L?this.L[this.L.length-1]:null)},
    upd(s,dt){a3calm(800);if(heat>.9)heat=.9;const m=s.mack;if(m.hp<=0){m.st='down';return'Mack went down'}
     const tp=P.car||P,od=pathD(s.L,tp.x,tp.y);if(od>58){s.off+=dt;if(s.off>.7)return'You slipped off the cliff path';if(s.off<dt*1.5)toast('Careful! Back onto the path','#ff8a7a')}else s.off=0;
     s.sp-=dt;const live=s.list.filter(p=>p.st!=='down'&&!p.rm);
     if(s.left>0&&s.sp<=0&&live.length<Math.round(3*DIFF.eN)){s.sp=R(3,5);s.left--;const e=s.L[s.L.length-1],q=nearestLand(e.x+R(-30,30),e.y+R(-30,30),120);
      s.list.push(xTrack(mkPed(q.x,q.y,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,shirt:'#3a4048',hair:'#111',band:'#ffd23f',tg:m,stand:R(120,170),v:R(56,70),xu:a4gunman})))}
     return s.left<=0&&!live.length},
    txtf(){const n=(this.list||[]).filter(p=>p.st!=='down'&&!p.rm).length+(this.left||0);return'Stop the prison patrol · '+n+' left · Mack '+Math.max(0,Math.round(this.mack?this.mack.hp:0))+'% · stay on the path'},
    done(){M.a5path=null;M.a4inf=null}},
   a2talk(l,'Mack',[['Mack',"Not bad, son. Not bad at all.",'smirk'],['Mack',"Here. My old shotgun and a box of shells. It's done me no good up here.",''],
    ['Mack',"Blackwater runs on one generator, down in the old pump house below the cliffs. Kill the power and the cell block goes black for four minutes.",''],['Dez',"Four minutes is a lot."],['Mack',"Not in there it isn't.",'worried']],
    {done(){P.own[3]=1;P.ammo[3]=(P.ammo[3]||0)+16;toast("Mack's shotgun and 16 shells. The lighthouse is your safehouse now",'#7cfc9a')}})]}},

 /* ---------------- 33 · MACK ---------------- */
 {n:'Pump House',who:'Mack',C:WRP,pay:3000,g:lightPt,gn:'the Cape Wren Light',outro:'The power is ready to cut. Mack has drawn the tunnels',
  brief:"Climb the Blackwater cliffs before the tide comes in. The prison searchlights sweep the rocks, so wait under the overhangs. Then rig the generator in the pump house without being seen three times. Nobody gets hurt tonight, or the guards will know something's wrong.",
  start(){nightFall(.97)},
  steps:()=>{const l=lightPt();let F=null;return[
   a2talk(l,'Mack',[['Mack',"The pump house sits on a shelf below the prison wall. Only way up is the cliff, and the tide covers the bottom in a few minutes.",''],
    ['Mack',"Two searchlights on the wall. They swing slow. Wait under the overhangs, then move.",'worried'],['Mack',"Three switches in there. Set them so the power fails later, when we want it to. And no rough stuff. A guard with a sore head means a guard who talks.",'']]),
   {k:'go',get x(){return climbRoute()[0].x},get y(){return climbRoute()[0].y+40},r:70,txt:'Get to the bottom of the Blackwater cliffs',enter(){M.a5F=cliffF()}},
   {k:'fn',hold:1,time:200,enter(s){F=cliffF();M.a5F=F;s.R=climbRoute();s.B=climbLights();M.a5route=s.R;M.a5beams=s.B;s.off=0;s.top=false;if(P.w!==0)P.w=0;
     if(P.car){P.car.driver=null;P.car.thr=0;P.car=null}P.x=s.R[0].x;P.y=s.R[0].y;P.vx=P.vy=0;bigMsg('THE CLIFF','Climb before the tide. Wait under the overhangs','#9fd0ff',2.4)},
    tgt(){const R2=this.R;if(!R2)return null;let i=0,bd=1e9;for(let k=0;k<R2.length;k++){const d=hyp(R2[k].x-P.x,R2[k].y-P.y);if(d<bd){bd=d;i=k}}const n=R2[Math.min(R2.length-1,i+1)];return{x:n.x,y:n.y}},
    upd(s,dt){a3calm(700);heat=0;M.timer-=dt;if(M.timer<=0)return'The tide came in';const tp=P.car||P;
     if(P.car)return'You need both hands for this';
     if(pathD(s.R,tp.x,tp.y)>42){s.off+=dt;if(s.off>.6)return'You slipped off the rocks';if(s.off<dt*1.5)toast('Slipping! Back onto the ledge','#ff8a7a')}else s.off=0;
     let safe=false;for(const i of OVERHANGS)if(hyp(s.R[i].x-tp.x,s.R[i].y-tp.y)<22)safe=true;
     if(!safe)for(const b of s.B){const d=hyp(tp.x-b.x,tp.y-b.y);if(d<b.r&&Math.abs(ad(beamA(b),Math.atan2(tp.y-b.y,tp.x-b.x)))<b.half)return'A searchlight caught you'}
     const e=s.R[s.R.length-1];return hyp(tp.x-e.x,tp.y-e.y)<24},
    txtf(){return'Climb the cliff before the tide · stand under an overhang when a light comes'},
    done(){M.a5route=null;M.a5beams=null}},
   {k:'go',get x(){return pumpF().x},get y(){return pumpF().y+pumpF().h/2-20},r:60,txt:'Get into the pump house',enter(){M.a5F=pumpF()}},
   {k:'fn',enter(s){F=pumpF();M.a5F=F;const x0=F.x-F.w/2,y0=F.y-F.h/2;s.sw=[{x:x0+36,y:y0+36},{x:x0+F.w-36,y:y0+36},{x:F.x,y:F.y+12}];s.on=[0,0,0];s.p=0;s.spots=0;M.a5sw=s.sw;M.a5swOn=s.on;
     s.guards=a5guards(F,Math.max(1,Math.round(2*Math.min(1,DIFF.eN))),s.sw.map(q=>({...q,r:70})));M.a5guards=s.guards;if(P.w!==0)P.w=0;
     if(!P.car){P.x=F.x;P.y=F.y+F.h/2-22;P.vx=P.vy=0}bigMsg('THE PUMP HOUSE','Three switches. Seen three times and the guards are warned','#c9a0ff',2.4)},
    tgt(){const S=this.sw;if(!S)return null;let b=null,bd=1e9;for(let i=0;i<3;i++){if(this.on[i])continue;const d=hyp(S[i].x-P.x,S[i].y-P.y);if(d<bd){bd=d;b=S[i]}}return b?{x:b.x,y:b.y}:null},
    upd(s,dt){a3calm(700);heat=0;if(P.w!==0)P.w=0;const tp=P.car||P;
     if(a5spotted(s.guards,tp,s)){s.spots++;if(s.spots>=3)return'The guards were warned';toast(s.spots===1?'A torch caught you. Two more and the guards are warned':'Caught again. Once more and the guards are warned','#ff8a7a')}
     const still=!P.car&&hyp(P.vx||0,P.vy||0)<40;let at=-1;for(let i=0;i<3;i++)if(!s.on[i]&&hyp(P.x-s.sw[i].x,P.y-s.sw[i].y)<24)at=i;
     if(at>=0&&still){s.p+=dt;if(s.p>=2){s.on[at]=1;s.p=0;sfx('pick');toast('Switch '+s.on.filter(Boolean).length+' of 3 set','#7cfc9a')}}else s.p=Math.max(0,s.p-dt*2);
     return s.on.every(Boolean)},
    txtf(){const n=(this.on||[]).filter(Boolean).length;return(this.p>0?'Setting the switch...':'Set the generator switches. Stand still at each one')+' · '+n+'/3'+(this.spots?' · seen '+this.spots+' of 3':'')},
    done(){for(const g of this.guards||[])g.rm=true;M.a5guards=null;M.a5sw=null}},
   {k:'go',get x(){return tunnelOut().x},get y(){return tunnelOut().y},r:80,txt:'Get clear of the prison',enter(){M.a5F=null}},
   {k:'talk',lines:[['Mack',"(on the radio) Lights on the wall just flickered. That's you. Good work, son.",'smirk'],['Mack',"(on the radio) Come back to the light. I've drawn the tunnels on the back of a tide chart. Tomorrow night we go in.",''],
    ['Fred',"(on the radio) Tony's boat sails at sunset, Dez. Silas will have him by morning.",'worried']]}]}},

 /* ---------------- 34 · MACK ---------------- */
 {n:'Blackwater',who:'Mack',C:WRP,pay:10000,g:lightPt,gn:'the Cape Wren Light',outro:'Monty is free. Press Y to swap between Dez and Monty',
  brief:"Mack kills the power. You get one blackout, about four minutes, to slip through the cell block in the dark and reach Monty. Every time a torch catches you, you lose time. When the lights come back, the whole prison wakes up. Get Monty out through the tunnel alive.",
  start(){nightFall(.98);WX.state='rain';WX.target=.6;WX.t=420},
  steps:()=>{const l=lightPt();let F=null;const turboAt=()=>{const F2=prisonF();return{x:F2.x+40,y:F2.y}},cell=()=>{const F2=prisonF();return{x:F2.x+F2.w/2-50,y:F2.y-F2.h/2+52}};
   const sneak=(goal,first)=>({k:'fn',hold:1,...(first?{time:330}:{}),enter(s){F=prisonF();M.a5F=F;M.dark=1;s.goal=goal();if(first){M.a5guards=a5guards(F,Math.max(2,Math.round(3*Math.min(1.2,DIFF.eN))),[{...turboAt(),r:90},{...cell(),r:90},{...tunnelPt(),r:90}]);
      if(!P.car){const t=tunnelPt();P.x=t.x;P.y=t.y;P.vx=P.vy=0}bigMsg('BLACKOUT','The power is off. Find '+(first?'your way through':'Monty'),'#c9a0ff',2.4)}else{M.timer=M.a5bo||60}s.spots=0},
     tgt(){return this.goal},
     upd(s,dt){a3calm(700);heat=0;M.timer-=dt;if(M.timer<=0)return'The power came back before you reached Monty';const tp=P.car||P;
      if(a5spotted(M.a5guards,tp,s)){s.spots++;M.timer-=15*DIFF.time*TIMER_K;toast('A torch caught you! The guards are shouting. You lost time','#ff8a7a')}
      return hyp(tp.x-s.goal.x,tp.y-s.goal.y)<30},
     txtf(){return(first?'Sneak through the dark cell block':"Get to Monty's cell")+' · keep out of the torches'},
     done(){M.a5bo=M.timer}});
   return[
   a2talk(l,'Mack',[['Mack',"Tide chart. Tunnels on the back. This one comes up behind the laundry, in the old cell block.",''],['Mack',"When I pull the power you get four minutes of dark. Every torch that sees you, they start shouting, and you lose time.",'worried'],
    ['Dez',"And Turbo? He's Silas's man in there."],['Mack',"Then you'd better hope he's having a slow night.",'']]),
   {k:'go',get x(){return tunnelOut().x},get y(){return tunnelOut().y},r:70,txt:"Get to Mack's tunnel below the prison",enter(){M.a5F=prisonF()}},
   sneak(turboAt,true),
   {k:'talk',npc:1,get nx(){return turboAt().x+24},get ny(){return turboAt().y},look:LOOKS.Turbo,lines:[['Turbo',"Dez.",'angry'],['Dez',"Turbo. Same corridor, same war. Your call, mate."],
    ['Turbo',"I read the visitor log. 'Hold the Kiwi until the cousin comes.' Silas is using you both to catch Tony.",'worried'],['Turbo',"Cell nine. Go. Before I change my mind.",''],['Dez',"Thanks, brother."]]},
   sneak(cell,false),
   {k:'talk',npc:1,get nx(){return cell().x+18},get ny(){return cell().y-6},look:LOOKS.Monty,lines:[['Monty',"Took your time, mate.",'smirk'],['Dez',"Look at the state of you."],['Monty',"You should see the other guy. Actually, he's fine. Get me out of here.",'smirk'],['Rusty',"Woof!"]]},
   {k:'fn',fight:1,enter(s){F=prisonF();M.a5F=F;M.dark=0;for(const g of M.a5guards||[])g.rm=true;M.a5guards=null;const c=cell();
     s.monty=xTrack(mkPed(c.x+16,c.y+10,{npc:true,keep:true,shopkeep:1,kname:'MONTY',st:'idle',...LOOKS.Monty,xu:a5weak}));s.monty.hp=140;M.a4inf=s.monty;
     s.list=[];s.left=Math.max(4,Math.round(7*DIFF.eN));s.sp=3;s.exit=tunnelPt();sfx('star');bigMsg('THE LIGHTS ARE BACK','Get Monty to the tunnel','#ff5a5a',2.4)},
    tgt(){return this.exit},
    upd(s,dt){a3calm(800);if(heat>.9)heat=.9;const m=s.monty;if(m.hp<=0){m.st='down';return"Monty didn't make it"}
     s.sp-=dt;const live=s.list.filter(p=>p.st!=='down'&&!p.rm);const F2=s.F||prisonF();
     if(s.left>0&&s.sp<=0&&live.length<Math.round(3*DIFF.eN)){s.sp=R(4,6);s.left--;const q=nearestLand(F2.x+R(-F2.w/2+40,F2.w/2-40),F2.y-F2.h/2-60,200);
      s.list.push(xTrack(mkPed(q.x,q.y,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,shirt:'#3a4048',hair:'#111',band:'#ffd23f',tg:m,stand:R(150,190),v:R(56,70),xu:a4gunman})))}
     return hyp(P.x-s.exit.x,P.y-s.exit.y)<30&&hyp(m.x-s.exit.x,m.y-s.exit.y)<70},
    txtf(){return'Get Monty to the tunnel · Monty '+Math.max(0,Math.round(this.monty?this.monty.hp:0))+'% · stay close, he can barely walk'},
    done(){if(this.monty)this.monty.rm=true;M.a4inf=null;M.a5F=null}},
   {k:'go',get x(){return tunnelOut().x},get y(){return tunnelOut().y},r:80,txt:'Out through the tunnel',enter(){M.a5F=null}},
   {k:'talk',lines:[['Dez',"Listen. Rotors."],['Monty',"That's Silas. He was up on the roof the whole time, watching.",'angry'],['Silas',"(over the prison speakers) Run along, boys. Tony's boat docks at dawn. Then I won't need either of you.",'smirk'],
    ['Monty',"Then we stop the boat.",''],['Mack',"(on the radio) Come to the light. Both of you. And bring that daft dog.",'smirk']]}]}},

 /* ---------------- 35 · TONY ---------------- */
 {n:'Turn Back',who:'Tony',C:WRP,pay:5000,g:lightPt,gn:'the Cape Wren Light (Tony calls)',outro:'Mack says Silas will come for the lighthouse tonight',
  brief:"Tony is sailing into Silas's trap, and his phone is off. Take Mack's ute across the island to Wrenport harbour with Silas's men hunting you, and fire a flare from the end of the wharf before Tony's boat docks.",
  start(){nightFall(.18)},
  steps:()=>{const l=lightPt();return[
   {k:'talk',lines:[['Tony',"(on the phone) Halloran. I'm an hour out of Wrenhold. Silas says he has family business for me.",''],['Dez',"It's a trap, Tony. He used Monty to get you here. Monty's with me now."],
    ['Tony',"(on the phone) Then I'm turning ar... (static)",'worried'],['Mack',"Phones die out past the headland. Take my ute. Fire a flare off the end of the wharf. He'll know what it means.",'']]},
   {k:'car',ref:1,txt:"Get in Mack's ute",enter(){const q=nearestLand(l.x-40,l.y+60,200);M.ref=spawnCarRef('ute',q,PI,'#2f4a5a');M.act.refName="Mack's ute"}},
   {k:'go',get x(){return harbourPt().x},get y(){return harbourPt().y},r:90,time:150,timeFail:"Tony's boat docked",txt:'Get to Wrenport harbour before Tony docks',
    enter(s){const h=harbourPt(),f=flarePt();M.a5tot=M.timer;const st=waterPtNear(f.x,f.y,1500,2000)||nearestWater(f.x,f.y+1500,1500);
     const b=mkCar('boat',st.x,st.y,0,null,'#15151b');b.keep=true;b.mis=true;M.a5boat=b;M.a5bA=st;M.a5bB=nearestWater(f.x,f.y,400);
     s.list=[];const mid=[{x:lerp(l.x,h.x,.35),y:lerp(l.y,h.y,.35)-60},{x:lerp(l.x,h.x,.7),y:lerp(l.y,h.y,.7)+60}];
     for(const m of mid){const q=nearestLand(m.x,m.y,300);for(let k=0;k<Math.max(1,Math.round(2*DIFF.eN));k++){const r=nearestLand(q.x+R(-50,50),q.y+R(-50,50),120);s.list.push(xTrack(mkPed(r.x,r.y,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,...SILAS5,rng:300,xu:a3gunU})))}}
     M.hostiles=Math.max(1,Math.round(2*Math.min(1.2,DIFF.eN)));M.hostT=6;bigMsg('TURN HIM BACK',"Silas's men are hunting you. Get to the harbour",'#ffc93c',2.4)}},
   {k:'fn',add:1,timeFail:"Tony's boat docked",enter(s){M.hostiles=0;for(const c of cars)if(c.hostile){c.hostile=false;c.mis=true;c.keep=false}s.p=0;s.f=flarePt();toast("Out of the ute. Fire the flare from the end of the wharf",'#ffc93c')},tgt(){return this.f},
    upd(s,dt){const still=!P.car&&hyp(P.vx||0,P.vy||0)<40;if(still&&hyp(P.x-s.f.x,P.y-s.f.y)<34){s.p+=dt;if(s.p>=1.5){M.a5flare={x:P.x,y:P.y,t:GT};sfx('star');bigMsg('FLARE!','Red over the harbour','#ff5a5a',2.4);return true}}else s.p=0;return false},
    txtf(){return P.car?'Get out and run to the end of the wharf':this.p>0?'Lighting the flare...':'Fire the flare from the end of the wharf · stand still'}},
   {k:'talk',lines:[['Dez',"Come on, Tony. Turn."],['Monty',"He's turning! Look at that wake.",'smirk'],['Tony',"(on the radio) I see your flare, Halloran. I owe you. Both of you.",''],
    ['Tony',"(on the radio) Silas won't like this. He'll come for you tonight, wherever you're hiding.",'worried']],enter(){}}]}},

 /* ---------------- 36 · MACK ---------------- */
 {n:'Hold the Light',who:'Mack',C:WRP,pay:5000,g:lightPt,gn:'the Cape Wren Light',outro:'Tony is on your side now',
  brief:"Silas is sending four boats of his men for the lighthouse. Hold the Cape Wren Light until dawn with Monty, Mack and Rusty. Ammo is short, so grab more from the crate at the lighthouse door. If the lamp room falls, it's over.",
  start(){nightFall(.96);WX.state='storm';WX.target=1;WX.t=420},
  steps:()=>{const l=lightPt();return[
   a2talk(l,'Mack',[['Mack',"Boats. Four of them, coming round the cape with no lights on.",'worried'],['Monty',"How long till sunrise?",''],['Mack',"Long enough. There's a crate of ammo by the door. Make it last.",''],
    ['Dez',"Nobody touches that lamp."],['Rusty',"Woof!"]]),
   {k:'fn',fight:1,hold:1,time:360,enter(s){const L=lampPt();s.lamp={x:L.x,y:L.y,hp:220,max:220,flash:0};M.a5lamp=s.lamp;s.crate=nearestLand(l.x+34,l.y+10,120);M.a5crate=s.crate;s.ct=0;M.a5ct=0;
     s.mack=xTrack(mkPed(l.x-20,l.y-10,{npc:true,keep:true,shopkeep:1,kname:'MACK',st:'idle',...LOOKS.Mack,rng:320,xu:a5shooter}));s.list=[];s.boats=[];s.made=0;s.sp=5;s.n=4;
     bigMsg('HOLD THE LIGHT','Until dawn. Four boats','#ffc93c',2.6)},
    tgt(){let b=null,bd=1e9;for(const p of this.list||[]){if(p.st==='down'||p.rm)continue;const d=hyp(p.x-this.lamp.x,p.y-this.lamp.y);if(d<bd){bd=d;b={x:p.x,y:p.y}}}
     if(!b)for(const c of this.boats||[])if(!c.dead&&!c.landed){b={x:c.x,y:c.y};break}return b||{x:this.lamp.x,y:this.lamp.y+40}},
    upd(s,dt){a3calm(900);if(heat>.9)heat=.9;M.timer-=dt;const L=s.lamp;if(L.flash>0)L.flash-=dt;if(L.hp<=0)return'The lamp room fell';
     s.ct-=dt;M.a5ct=s.ct;if(s.ct<=0&&!P.car&&hyp(P.x-s.crate.x,P.y-s.crate.y)<34){s.ct=25;P.own[1]=1;P.own[2]=1;P.ammo[1]=(P.ammo[1]||0)+24;P.ammo[2]=(P.ammo[2]||0)+60;sfx('pick');toast('Ammo! 24 pistol rounds and 60 for the SMG','#7cfc9a')}
     const full=360*DIFF.time*TIMER_K;s.sp-=dt;
     if(s.made<s.n&&(s.sp<=0||(s.made>0&&M.timer<full*(1-s.made/(s.n+.6))))){s.made++;s.sp=full/(s.n+.6);const st=waterPtNear(L.x,L.y,700,1000)||nearestWater(L.x+900,L.y,1500),land=nearestWater(L.x,L.y,500);
      const c=mkCar('mobboat',st.x,st.y,Math.atan2(land.y-st.y,land.x-st.x),'gang','#16161a');c.keep=true;c.mis=true;c.hp=c.max=150*DIFF.eHp;c.ai={mode:'flee'};c.path=[land];c.landed=0;s.boats.push(c);
      toast('Boat '+s.made+' of '+s.n+' coming in','#ff8a7a')}
     for(const c of s.boats){if(c.dead)continue;if(!c.landed){if(a3follow(c,c.path)||hyp(c.x-L.x,c.y-L.y)<420){c.landed=1;if(c.ai)c.ai.wt=0;const n=Math.max(2,Math.round(3*DIFF.eN));
        for(let k=0;k<n;k++){const q=nearestLand(c.x+R(-40,40),c.y+R(-40,40),400);s.list.push(xTrack(mkPed(q.x,q.y,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,...SILAS5,tg:L,stand:R(110,160),v:R(58,72),xu:a4gunman})))}}}
      else a3boatGun(c,dt,300)}
     if(M.timer<=0){if(s.made>=s.n&&!s.list.some(p=>p.st!=='down'&&!p.rm&&hyp(p.x-L.x,p.y-L.y)<400))return true;M.timer=0}return false},
    txtf(){const n=(this.list||[]).filter(p=>p.st!=='down'&&!p.rm).length;const sec=Math.max(0,Math.ceil(M.timer||0));return(sec>0?'Hold the light until dawn':'Dawn! Clear the last of them')+' · lamp '+Math.max(0,Math.round(this.lamp?this.lamp.hp/this.lamp.max*100:0))+'%'+(n?' · '+n+" of Silas's men":'')+' · boats '+(this.made||0)+'/'+(this.n||4)},
    done(){for(const c of this.boats||[]){c.keep=false;c.mis=false}if(this.mack)this.mack.rm=true;M.a5lamp=null;M.a5crate=null}},
   {k:'talk',lines:[['Monty',"Dawn. We're still here.",'smirk'],['Mack',"Eleven years I kept that lamp lit for Silas. Felt good to keep it lit against him.",'smirk'],
    ['Tony',"(on the radio) Halloran. My boats are off the cape. Silas ran when he saw them.",''],['Tony',"(on the radio) You saved my life and my family's. Whatever you need, the Vipers are with you.",''],
    ['Dez',"What I need is Silas."],['Rusty',"Woof!"]]}]}}
);
