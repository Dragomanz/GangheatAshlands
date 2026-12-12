/* ================= GANGHEAT: ASHLANDS · ACT 3 (River Rackets) =================
   Brightwater. Tilly's cameras, Dolly's casino, the River Kings' boats, and the cash cage. */
const ACT_BREAK2=15;
const BW=CBY.chc;
const A3={};
function a3memo(k,f){return A3[k]||(A3[k]=f())}
/* build the city blocks near a point now, so clear-ground searches see every building */
function a3ready(p,r){lazyRun(p.x,p.y,r,1e9)}
function tillyPt(){return a3memo('tilly',()=>roadPt(BW,.25,.55))}
function casinoPt(){return a3memo('cas',()=>roadPt(BW,.42,.14))}
/* a landing spot by the water whose nearest road is on the same bank, so a car can drive away from it */
function a3dryLanding(at){const dry=(x0,y0,x1,y1)=>{for(let i=1;i<=24;i++){const x=lerp(x0,x1,i/24),y=lerp(y0,y1,i/24);if(inWaterAt(x,y)||hitWorld(x,y,8))return false}return true};
 for(let r=40;r<1600;r+=30)for(let k=0;k<20;k++){const a=k/20*TAU,x=at.x+Math.cos(a)*r,y=at.y+Math.sin(a)*r;if(!onGround(x,y)||inWaterAt(x,y)||hitWorld(x,y,16))continue;
  const N=NODES[nearestNode(x,y)];if(!N||hyp(N.x-x,N.y-y)>260||!dry(x,y,N.x,N.y))continue;if(!dry(x+40,y+50,N.x,N.y)&&!dry(x,y,x+40,y+50))continue;return{x,y}}
 return nearestLand(at.x,at.y,900)}
function wharfEndPt(){return a3memo('we',()=>roadPt(BW,.9,.35))}
/* Upriver starts on the river bank, so Dolly's gunboat is in the water and can move */
function wharfDockPt(){return a3memo('wd',()=>roadPt(BW,.5,1))}
/* the Crown Casino's floor: a patch of clear ground near the Casino Strip, drawn as carpet */
function floorPt(){return a3memo('floor',()=>{const c=casinoPt();a3ready(c,1700);const f=clearPt(c.x,c.y-250,150,140);return{x:f.x,y:f.y,w:280,h:300}})}
const inFloor=(F,x,y,pad)=>Math.abs(x-F.x)<F.w/2+(pad||0)&&Math.abs(y-F.y)<F.h/2+(pad||0);
function famGate(){return a3memo('fam',()=>{const w=wharfPt();return roadNear({x:w.x-460,y:w.y},600)})}
/* every road edge that crosses water near Brightwater */
function a3bridges(){return a3memo('br',()=>{const out=[];for(const e of EDGES){const a=NODES[e.a],b=NODES[e.b];if(!a||!b)continue;const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
  if(mx<BW.x0-1500||mx>BW.x0+BW.w+2500||my<BW.y0-1500||my>BW.y0+BW.h+1800)continue;let best=null;
  for(let q=.1;q<.95;q+=.05){const x=lerp(a.x,b.x,q),y=lerp(a.y,b.y,q);if(!boatBlocked(x,y)){best={x,y,id:e.id,a:Math.atan2(b.y-a.y,b.x-a.x)};break}}if(best)out.push(best)}return out})}
/* a water route for boats: a grid search that keeps off the banks */
function a3water(a,b,clr){const G=60,x0=Math.min(a.x,b.x)-1500,y0=Math.min(a.y,b.y)-1500,nx=Math.ceil((Math.abs(a.x-b.x)+3000)/G),ny=Math.ceil((Math.abs(a.y-b.y)+3000)/G);
 const ok=(i,j)=>{const x=x0+i*G,y=y0+j*G;if(boatBlocked(x,y))return false;if(clr)for(const[dx,dy]of[[clr,0],[-clr,0],[0,clr],[0,-clr]])if(boatBlocked(x+dx,y+dy))return false;return true};
 const prev=new Int32Array(nx*ny).fill(-2),si=Math.round((a.x-x0)/G),sj=Math.round((a.y-y0)/G),ti=Math.round((b.x-x0)/G),tj=Math.round((b.y-y0)/G);
 const q=[sj*nx+si];prev[q[0]]=-1;let h=0,found=-1;
 while(h<q.length){const k=q[h++],i=k%nx,j=(k/nx)|0;if(Math.abs(i-ti)<=1&&Math.abs(j-tj)<=1){found=k;break}
  for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const i2=i+di,j2=j+dj;if(i2<0||j2<0||i2>=nx||j2>=ny)continue;const k2=j2*nx+i2;if(prev[k2]!==-2||!ok(i2,j2))continue;prev[k2]=k;q.push(k2)}}
 if(found<0)return clr?a3water(a,b,0):[{x:b.x,y:b.y}];
 const pts=[];for(let k=found;k>=0;k=prev[k])pts.push({x:x0+(k%nx)*G,y:y0+((k/nx)|0)*G});pts.reverse();
 const out=[];for(let i=3;i<pts.length;i+=3)out.push(pts[i]);out.push({x:b.x,y:b.y});return out}
/* point a boat at the next spot on its route; true when it has reached the end */
function a3follow(c,path){if(!c.ai)c.ai={mode:'flee'};c.pi=c.pi||0;while(c.pi<path.length-1&&hyp(path[c.pi].x-c.x,path[c.pi].y-c.y)<120)c.pi++;const w=path[c.pi];c.ai.wp=w;c.ai.wt=5;return c.pi>=path.length-1&&hyp(w.x-c.x,w.y-c.y)<170}
function a3boat(t,p,a,col,o){const c=mkCar(t,p.x,p.y,a||0,'gang',col);c.keep=true;c.mis=true;c.ai={mode:'flee'};Object.assign(c,o||{});(M.a3cars=M.a3cars||[]).push(c);return c}
function a3drop(c){const k=cars.indexOf(c);if(k>=0)cars.splice(k,1);if(P.car===c){P.car=null}}
/* a River King who stands on a bridge and shoots at you */
function a3gunU(p,dt){if(p.st==='down')return;const tg=P.car||P,d=hyp(tg.x-p.x,tg.y-p.y);p.vx=p.vy=0;if(d<520)p.a+=ad(p.a,Math.atan2(tg.y-p.y,tg.x-p.x))*Math.min(1,dt*6);p.cd=(p.cd===undefined?R(1,2.5):p.cd)-dt;
 if(d<(p.rng||330)&&p.cd<=0&&P.alive&&!TALK.on){p.cd=R(1.4,2.4)/DIFF.eAcc;if(los(p.x,p.y,tg.x,tg.y)){const a=Math.atan2(tg.y-p.y,tg.x-p.x);fire(p.x+Math.cos(a)*10,p.y+Math.sin(a)*10,a,.13,3,'g');sfx('shot',vol(p.x,p.y)*.7);p.shoot=.15}}}
function a3gunmen(list,per){const out=[];for(const b of list)for(let k=0;k<per;k++){const o=(k-(per-1)/2)*26;out.push(xTrack(mkPed(b.x+Math.cos(b.a)*o,b.y+Math.sin(b.a)*o,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,shirt:'#0f3b57',band:'#ffd23f',kings:1,xu:a3gunU,a:b.a+PI/2})))}return out}
/* a boat that shoots back */
function a3boatGun(c,dt,rng){if(c.dead)return;c.gcd=(c.gcd===undefined?R(1,3):c.gcd)-dt;const tg=P.car||P,d=hyp(tg.x-c.x,tg.y-c.y);
 if(d<rng&&c.gcd<=0&&P.alive&&!TALK.on){c.gcd=R(1.6,2.6)/DIFF.eAcc;const a=Math.atan2(tg.y-c.y,tg.x-c.x);fire(c.x+Math.cos(a)*24,c.y+Math.sin(a)*24,a,.14,3,'g');sfx('shot',vol(c.x,c.y)*.6)}}
/* people who walk about the casino floor */
function a3wander(p,dt){if(p.st==='down')return;const F=p.F;if(p.pause>0){p.pause-=dt;p.vx=p.vy=0;return}
 const dx=p.tx-p.x,dy=p.ty-p.y,d=hyp(dx,dy);if(d<8){p.pause=R(1.5,5.5);p.tx=F.x+R(-F.w/2+16,F.w/2-16);p.ty=F.y+R(-F.h/2+40,F.h/2-16);return}
 const v=p.v||30;p.a=Math.atan2(dy,dx);p.vx=dx/d*v;p.vy=dy/d*v;p.x+=p.vx*dt;p.y+=p.vy*dt;p.ph=(p.ph||0)+v*dt*.16}
/* walk straight at a spot, sliding along walls; true when there */
function a3walk(p,t,v,dt,stop){const dx=t.x-p.x,dy=t.y-p.y,d=hyp(dx,dy);if(d<(stop||6)){p.vx=p.vy=0;return true}p.a=Math.atan2(dy,dx);p.vx=dx/d*v;p.vy=dy/d*v;p.x+=p.vx*dt;p.y+=p.vy*dt;p.ph=(p.ph||0)+v*dt*.16;
 const h=hitWorld(p.x,p.y,6);if(h){p.x+=h.nx*h.p;p.y+=h.ny*h.p}return false}
/* a player bullet passing close to someone */
/* keep the local gangs out of a mission fight unless they're part of it */
function a3calm(r){for(const p of peds){if(!p.gang||p.mis||p.st==='down')continue;const d=hyp(p.x-P.x,p.y-P.y);if(d>r)continue;p.calm=GT+1;if(p.st==='gchase'||d<90){p.st='flee';p.t=5;p.fx=P.x;p.fy=P.y}}}
function a3shot(p,r){for(const b of bullets){if(b.owner!=='p')continue;if(distSeg(p.x,p.y,b.px,b.py,b.x,b.y)<(r||14))return true}return false}
const GUEST_SH=['#7a1530','#1d3557','#2a9d8f','#e9c46a','#264653','#8a2f5a','#f4f1ea','#3a2a1a','#b5651d','#5a189a','#0b6e4f','#c1121f'];
function a3guest(F,o){const x=F.x+R(-F.w/2+16,F.w/2-16),y=F.y+R(-F.h/2+40,F.h/2-16);return xTrack(mkPed(x,y,{npc:true,keep:true,shopkeep:1,st:'walk',F,tx:x,ty:y,pause:R(0,4),v:R(22,34),xu:a3wander,shirt:pick(GUEST_SH),...(o||{})}))}
Object.assign(LOOKS,{
 Tilly:{name:'Tilly',shirt:'#3a2a5c',hair:'#14110f',skin:'#e0b48c',hs:'bun'},
 Dolly:{name:'Dolly',shirt:'#7a1530',hair:'#e8d6a8',skin:'#efc4a0',hs:'bun',suit:1},
 Tony:{name:'Tony',shirt:'#15151b',hair:'#1c1c1c',skin:'#d39a66',hs:'buzz',suit:1}});
const KINGS={shirt:'#0f3b57',hair:'#1a1a1a',skin:'#c98b5e'};

MIS.push(
 /* ---------------- 16 · TILLY ---------------- */
 {n:'Static',who:'Tilly',C:BW,pay:1500,g:tillyPt,gn:"Tilly's flat in Riverbend",outro:"Tilly's phone trick is yours. Press T to drop a wanted star",
  brief:"The money from the black truck is stamped with a crown, the River Kings' mark. Fred knows a hacker in Brightwater who can trace it. Tilly Nguyen is mid-hack, and the Kings know where she lives. Hold the stairwell until she's done.",
  start(){fredGone()},
  steps:()=>{const t=tillyPt();return[
   a2talk(t,'Tilly',[['Fred',"(on the radio) Tilly's above the noodle bar. Be nice. She bites.",'smirk'],['Tilly',"You're Fred's soldier. Good. I need four minutes and nobody through that door.",'worried'],
    ['Dez',"Who's coming?"],['Tilly',"River Kings. Up the stairs and over the roofs. They don't like me reading their money.",'angry'],['Tilly',"I'm tracing the crown stamp now. Keep them off my door.",''],['Rusty',"Woof!"]]),
   {k:'fn',hold:1,time:240,tick(){if(heat>.9)heat=.9},enter(s){s.at=t;s.sp=1.5;s.side=0;s.list=[];s.tilly=xTrack(mkPed(t.x+18,t.y-26,{npc:true,keep:true,shopkeep:1,st:'idle',...LOOKS.Tilly}));bigMsg('HOLD THE STAIRS','Nobody reaches Tilly\'s door','#ffc93c',2.4)},
    tgt(){let b=null,bd=1e9;for(const p of this.list||[]){if(p.st==='down'||p.rm)continue;const d=hyp(p.x-this.at.x,p.y-this.at.y);if(d<bd){bd=d;b={x:p.x,y:p.y}}}return b||this.at},
    upd(s,dt){a3calm(900);M.timer-=dt;if(M.timer<=0)return true;s.sp-=dt;
     const live=s.list.filter(p=>p.st!=='down'&&!p.rm);if(s.sp<=0&&live.length<Math.round(5*DIFF.eN)){s.sp=R(3.6,5)/DIFF.eN;s.side^=1;
      const a=(s.side?.4:PI+.4)+R(-.5,.5),r=s.side?430:520,q=nearestLand(t.x+Math.cos(a)*r,t.y+Math.sin(a)*r,260);
      s.list.push(xTrack(mkPed(q.x,q.y,{gang:true,st:'idle',keep:true,mis:true,armed:false,hp:28*DIFF.eHp,...KINGS,band:'#ffd23f',v:R(56,74)*(.85+.15*DIFF.eN),xu:(p2,dt2)=>{if(p2.st!=='down')a3walk(p2,t,p2.v,dt2,0)}})));if(!s.side)toast('River Kings coming over the roof','#ff8a7a')}
     for(const p of s.list){if(p.st==='down'||p.rm)continue;if(hyp(p.x-t.x,p.y-t.y)<38)return"The River Kings got to Tilly's door"}
     return false},
    txtf(){const n=(this.list||[]).filter(p=>p.st!=='down'&&!p.rm).length;return"Hold the stairwell until Tilly's done"+(n?' · '+n+' River Kings coming':'')},
    done(){for(const p of this.list||[])if(p.st!=='down'){p.mis=false;p.st='flee';p.t=6;p.fx=P.x;p.fy=P.y;p.xu=null}}},
   a2talk(t,'Tilly',[['Tilly',"Done. And you're still breathing. Nice.",'smile'],['Tilly',"The crown stamp traces to one place. The Crown Casino on the Casino Strip. Dolly Marchetti's place.",'worried'],
    ['Tilly',"Here. I put a trick on your phone. Press T and I'll scramble the police radios. Every couple of minutes, not more.",'smirk'],['Dez',"Dolly Marchetti. Who's she?"],['Tilly',"Queen of the River Kings. And she's hiring muscle.",'smirk']])]}},
 /* ---------------- 17 · DOLLY ---------------- */
 {n:'House Rules',who:'Dolly',C:BW,pay:2500,g:casinoPt,gn:'the Crown Casino on the Casino Strip',outro:'Dolly wants you at Wharf End tonight',
  brief:"Dolly Marchetti wants a new bodyguard, and she's testing you. Someone in her casino tonight is a hitman. Find him among the guests and take him down quietly. No guns on her floor.",
  steps:()=>{const c=casinoPt();let F=null;return[
   a2talk(c,'Dolly',[['Dolly',"So you're the soldier Tilly won't shut up about.",'smirk'],['Dez',"I hear you need muscle."],['Dolly',"I need eyes. Somebody's paid a man to kill me tonight, on my own floor.",'angry'],
    ['Dolly',"Find him before he finds me. And no guns in my casino. Guns are bad for business.",'smirk']]),
   {k:'go',get x(){return floorPt().x},get y(){return floorPt().y+165},r:90,txt:'Go into the Crown Casino',enter(){F=floorPt();M.a3F=F;M.a3sign='THE CROWN CASINO'}},
   {k:'fn',enter(s){F=floorPt();M.a3F=F;s.t=0;s.warn=0;s.dolly=xTrack(mkPed(F.x,F.y-F.h/2+26,{npc:true,keep:true,shopkeep:1,st:'idle',a:PI/2,...LOOKS.Dolly}));
     const n=Math.round(40*Math.min(1,DIFF.eN));for(let k=0;k<n;k++)a3guest(F);
     s.hit=xTrack(mkPed(F.x+R(-80,80),F.y+F.h/2-20,{keep:true,st:'walk',hp:22*DIFF.eHp,shirt:'#6b6f78',hair:'#2a2a2a',F:{x:F.x,y:F.y+F.h/4,w:F.w,h:F.h/2},tx:F.x,ty:F.y+F.h/4,pause:2,v:28,hitman:1,xu:a3wander}));
     if(P.w!==0){P.w=0;toast('You put your gun away. No guns on the floor','#ffc93c')}bigMsg('FIND THE HITMAN','Forty guests. One of them is here for Dolly','#ffc93c',2.6)},
    tgt(){return M.a3mark?{x:M.a3mark.x,y:M.a3mark.y}:this.dolly?{x:this.dolly.x,y:this.dolly.y+40}:null},
    upd(s,dt){a3calm(700);s.t+=dt;const h=s.hit,F2=M.a3F;
     if(P.w!==0&&inFloor(F2,P.x,P.y,30))return'You drew a gun in the casino';
     if(h.st==='down'||h.rm)return true;
     if(s.t>40&&!h.go){h.go=1;h.xu=(p,dt2)=>{if(p.st==='down')return;const tx=s.dolly.x+Math.sin(GT*1.3)*30,ty=s.dolly.y+20;a3walk(p,{x:tx,y:ty},10,dt2,0)};toast("Tilly: Somebody's walking toward Dolly and not stopping",'#c9a0ff')}
     if(s.t>14&&!s.h1){s.h1=1;toast("Tilly: I'm on the cameras. He hasn't played a single hand",'#c9a0ff')}
     if(s.t>28&&!s.h2){s.h2=1;toast("Tilly: Grey jacket. Watch who never sits down",'#c9a0ff')}
     if(s.t>45&&!M.a3mark){M.a3mark=h;toast("Tilly: Got him. He's ringed in red",'#c9a0ff')}
     if(hyp(h.x-s.dolly.x,h.y-s.dolly.y)<34)return'The hitman reached Dolly';return false},
    txtf(){return'Find the hitman among the guests and knock him out · fists only'},
    done(){M.a3mark=null}},
   a2talk(c,'Dolly',[['Dolly',"Quietly, too. My guests didn't spill a drink.",'smile'],['Dolly',"You're hired, soldier. Bodyguard pays well and asks few questions.",'smirk'],
    ['Dez',"What's in the back room?"],['Dolly',"That's a question. I said few.",'angry'],['Dolly',"Come to Wharf End after dark. There's work on the water.",'smirk']],{done(){M.a3F=null}})]}},
 /* ---------------- 18 · DOLLY ---------------- */
 {n:'Upriver',who:'Dolly',C:BW,pay:3000,g:wharfDockPt,gn:'Wharf End in Brightwater',refName:'the gunboat',outro:'Dolly has another job for you',
  brief:"A rival crew is running boats down the Brightwater River tonight, right under Dolly's nose. Take her gunboat and sink all five before they reach open water. They've put gunmen on the bridges.",
  start(){nightFall(.97)},
  steps:()=>{const we=wharfDockPt();return[
   a2talk(we,'Dolly',[['Dolly',"Somebody's running boats down my river without paying me. Five tonight.",'angry'],['Dolly',"Take my gunboat. Sink them before they reach the sea.",''],
    ['Dolly',"They've got men on the bridges. Keep your head down under the spans.",'worried'],['Dez',"And if two get away?"],['Dolly',"Then I find a new bodyguard.",'smirk']]),
   {k:'car',ref:1,boat:1,enter(){M.ref=spawnCarRef('mobboat',we,0,'#16161a');M.ref.hp*=1.6;M.ref.max=M.ref.hp},txt:"Get in Dolly's gunboat"},
   {k:'fn',fight:1,enter(s){s.start=nearestWater(50250,24620,800)||nearestWater(51100,24850,1500);s.exit={x:55200,y:24400};s.path=a3water(s.start,s.exit,40);s.boats=[];s.made=0;s.sunk=0;s.esc=0;s.sp=4;
     const br=a3bridges().filter(b=>b.x>49900);s.guns=a3gunmen(br,Math.max(1,Math.round(2*DIFF.eN)));bigMsg('SINK THE BOATS','Five boats. Two get away and it\'s over','#ffc93c',2.4)},
    tgt(){let b=null,bd=1e9;for(const c of this.boats||[]){if(c.dead||c.gone)continue;const d=hyp(c.x-P.x,c.y-P.y);if(d<bd){bd=d;b={x:c.x,y:c.y}}}return b||this.start},
    upd(s,dt){s.sp-=dt;if(s.made<5&&s.sp<=0&&s.boats.filter(c=>!c.dead&&!c.gone).length<2){s.sp=R(12,16)/Math.max(.75,DIFF.eN);s.made++;const c=a3boat('boat',s.start,0,'#2b2b33',{slowMul:.5,hp:70*DIFF.eHp,max:70*DIFF.eHp});s.boats.push(c);toast('Boat '+s.made+' of 5 is on the river','#ff8a7a')}
     for(const c of s.boats){if(c.gone||c.counted)continue;if(c.dead){c.counted=1;s.sunk++;toast('Sunk! ('+s.sunk+'/5)','#7cfc9a');continue}
      if(a3follow(c,s.path)){c.gone=1;c.counted=1;s.esc++;a3drop(c);toast('A boat got away ('+s.esc+'/2)','#ff8a7a');if(s.esc>=2)return'Two boats got away'}else a3boatGun(c,dt,240)}
     return s.made>=5&&s.boats.every(c=>c.counted)},
    txtf(){return'Sink the smuggling boats · sunk '+(this.sunk||0)+'/5 · got away '+(this.esc||0)+'/2'},
    done(){for(const c of this.boats||[])if(!c.dead)a3drop(c)}},
   {k:'talk',lines:[['Dolly',"(on the radio) Five boats, five wrecks. I heard it from the casino roof.",'smile'],['Dolly',"Bring my boat back in one piece, and come and see me tomorrow.",'smirk']]}]}},
 /* ---------------- 19 · DOLLY ---------------- */
 {n:'Bridge Job',who:'Dolly',C:BW,pay:3000,g:casinoPt,gn:'the Crown Casino on the Casino Strip',outro:'Tilly needs you on the Casino Strip',
  brief:"A courier stole Dolly's ledger key and he's running. He'll go on foot, then by jet ski, then in a stolen car. Stay on him across the bridges and bring him back alive. Don't shoot him.",
  steps:()=>{const c=casinoPt();return[
   a2talk(c,'Dolly',[['Dolly',"One of my couriers just walked out with a key that isn't his.",'angry'],['Dolly',"He's heading for the river. I want him alive, soldier. Dead men don't tell me who paid them.",''],['Dez',"Alive. Got it."],['Tilly',"(on the phone) I've got him on camera by the bridges. Go!",'smirk']]),
   {k:'fn',enter(s){const mar=BW.marina,ang=Math.atan2(mar.ey-P.y,mar.ex-P.x);a3ready({x:(P.x+mar.ex)/2,y:(P.y+mar.ey)/2},1600);const S0=roadNear({x:P.x+Math.cos(ang)*170,y:P.y+Math.sin(ang)*170},500),MR=roadNear({x:mar.ex,y:mar.ey},500);
     s.foot=roadRoute([S0,MR]).map(id=>({x:NODES[id].x,y:NODES[id].y}));s.foot.push({x:mar.ex,y:mar.ey});
     s.skiA=nearestWater(mar.x,mar.y,500);s.skiB=nearestWater(51150,24850,1200);s.land=a3dryLanding(s.skiB);{const w2=nearestWater(s.land.x,s.land.y,700);if(w2&&!boatBlocked(w2.x,w2.y))s.skiB=w2}
     if(!s.land)s.land=nearestLand(s.skiB.x,s.skiB.y,900);s.ski=a3water(s.skiA,s.skiB,30);s.far=wharfEndPt();
     const q=s.foot[0];s.cur=xTrack(mkPed(q.x,q.y,{keep:true,st:'walk',hp:40*DIFF.eHp,shirt:'#ffd23f',hair:'#3a2a1a',courier:1,pi:0}));s.leg='foot';s.legT=0;
     s.cur.xu=(p,dt)=>{if(p.st==='down')return;if(s.leg!=='foot'&&s.leg!=='run')return;const d=hyp(P.x-p.x,P.y-p.y);
      if(s.leg==='foot'){const w=s.foot[p.pi];const v=d<90?178:d>300?118:150;if(a3walk(p,w,v,dt,10)){if(p.pi<s.foot.length-1)p.pi++;else s.toSki=1}}
      else{const a=Math.atan2(p.y-P.y,p.x-P.x),t={x:p.x+Math.cos(a)*80,y:p.y+Math.sin(a)*80};a3walk(p,t,d<120?150:120,dt,0);if(!onGround(p.x,p.y)){const n=nearestLand(p.x,p.y,200);p.x=n.x;p.y=n.y}}};
     bigMsg('CATCH THE COURIER','Alive. Don\'t shoot him','#ffc93c',2.4)},
    tgt(){const s=this;if(s.leg==='ski'&&s.myski&&P.car!==s.myski&&hyp(P.x-s.myski.x,P.y-s.myski.y)<700)return{x:s.myski.x,y:s.myski.y,car:1};if(s.leg==='car'&&s.mycar&&!P.car&&hyp(P.x-s.mycar.x,P.y-s.mycar.y)<500)return{x:s.mycar.x,y:s.mycar.y,car:1};const o=s.veh&&!s.veh.dead?s.veh:s.cur;return o?{x:o.x,y:o.y}:null},
    upd(s,dt){const p=s.cur;s.legT+=dt;
     if((s.leg==='foot'||s.leg==='run')&&a3shot(p,15))return"You shot the courier. Dolly wanted him alive";
     if((s.leg==='foot'||s.leg==='run')&&p.st==='down'){bigMsg('GOT HIM','The courier is out cold','#7cfc9a',2);return true}
     if(s.leg==='foot'&&s.toSki){s.leg='ski';s.legT=0;p.hidden=1;p.rm=true;const v=a3boat('jetski',s.skiA,0,'#ffd23f',{slowMul:.72,hp:90,max:90});v.courier=1;s.veh=v;
      const m2=nearestWater(s.skiA.x-60,s.skiA.y+60,400)||s.skiA;s.myski=spawnCarRef('jetski',m2,0,'#1fb5a8');(M.a3cars=M.a3cars||[]).push(s.myski);s.myski.keep=true;bigMsg('JET SKI!','He\'s on the water. Grab the other jet ski','#ffc93c',2.2)}
     if(s.leg==='ski'){const v=s.veh;if(v.dead)return'The courier died in the crash';
      if(a3follow(v,s.ski)||s.legT>70){s.leg='car';s.legT=0;a3drop(v);const path=roadRoute([s.land,s.far]);const c2=routeCar('sports',path,215,'#d62828');c2.keep=true;c2.mis=true;c2.hp*=1.1;c2.max=c2.hp;c2.courier=1;s.veh=c2;
       const pk=nearestLand(s.land.x+40,s.land.y+50,300);s.mycar=mkCar('sports',pk.x,pk.y,0,null,'#1fb5a8');s.mycar.keep=true;(M.a3cars=M.a3cars||[]).push(s.mycar);bigMsg('STOLEN CAR','He took a car. Take one too, and stop his','#ffc93c',2.4)}}
     if(s.leg==='car'){const v=s.veh;if(v.dead)return'The courier died in the crash';
      if(v.hp<v.max*.55||s.legT>150){s.leg='run';s.legT=0;v.ai=null;v.driver=null;v.thr=0;v.keep=false;const q=nearestLand(v.x+Math.cos(v.a+PI/2)*30,v.y+Math.sin(v.a+PI/2)*30,200);
       p.rm=false;p.hidden=0;p.x=q.x;p.y=q.y;p.st='walk';if(peds.indexOf(p)<0)peds.push(p);s.veh=null;bigMsg('ON FOOT','He bailed out. Knock him down','#ffc93c',2)}}
     const o=s.veh||p;if(geoM(P.x,P.y,o.x,o.y)>300)return'The courier got away';return false},
    txtf(){const s=this,o=s.veh||s.cur,m=o?Math.round(geoM(P.x,P.y,o.x,o.y)):0,tail=' · '+m+'m ahead (300m and he\'s gone)';
     if(s.leg==='foot')return'Chase the courier on foot and knock him down. Don\'t shoot'+tail;if(s.leg==='ski')return(P.car===s.myski?'Follow him on the jet ski':'Grab the jet ski and follow him')+tail;
     if(s.leg==='car')return'Stop his car. Shoot the car, not the man'+tail;return'Knock the courier down'+tail},
    done(){if(this.veh)this.veh.keep=false}},
   {k:'talk',lines:[['Dez',"Got your courier, Dolly. Breathing, mostly.",''],['Dolly',"(on the phone) Ha! Bring him round the back. I'll have a little chat with him.",'smirk'],['Tilly',"(on the phone) Dez, call me. Dolly's back room is bigger than she lets on.",'worried']]}]}},
 /* ---------------- 20 · TILLY ---------------- */
 {n:'Wiretap',who:'Tilly',C:BW,pay:2500,g:tillyPt,gn:"Tilly's flat in Riverbend",outro:'Tony is calling',
  brief:"Tilly wants ears inside the Crown Casino. Plant four bugs on the floor. The cameras sweep every eight seconds and the guards keep changing their routes. Don't get caught with a bug in your hand.",
  steps:()=>{const t=tillyPt();return[
   a2talk(t,'Tilly',[['Tilly',"Dolly keeps a cash cage behind the floor. Every Friday it fills up with Silas's cut, then it goes south by boat.",'worried'],['Dez',"Silas. Of course it's Silas."],
    ['Tilly',"I want ears in there before we touch it. Four bugs. The cameras sweep every eight seconds. Stay out of the light cones.",''],['Tilly',"And the guards change routes. Get seen three times and you're done.",'worried']]),
   {k:'go',get x(){return floorPt().x},get y(){return floorPt().y+165},r:90,txt:'Get to the Crown Casino',enter(){M.a3F=floorPt();M.a3sign='THE CROWN CASINO'}},
   {k:'fn',enter(s){const F=floorPt();M.a3F=F;s.F=F;s.p=0;s.spots=0;
     M.a3bugs=[[-96,-96],[96,-96],[-60,108],[60,108]].map(([dx,dy])=>({x:F.x+dx,y:F.y+dy,on:false}));
     M.a3cams=[[0,-F.h/2+4,PI/2],[-F.w/2+4,10,0],[F.w/2-4,10,PI]].map(([dx,dy,a],i)=>({x:F.x+dx,y:F.y+dy,a0:a,a:a,ph:i*2.7,r:190,half:.3}));
     const n=Math.round(14*Math.min(1,DIFF.eN));for(let k=0;k<n;k++)a3guest(F);
     s.guards=[];for(let k=0;k<Math.max(2,Math.round(2*DIFF.eN));k++){const A=s.pick(F),B=s.pick(F);s.guards.push(xTrack(mkPed(A.x,A.y,{npc:true,keep:true,st:'walk',shirt:'#1c1c22',hair:'#111',torch:1,wp:[A,B],wi:1,pause:R(0,2),alert:0,xu:patrolUpd,wi0:k})))}
     M.a3guards=s.guards;s.route=20;if(P.w!==0)P.w=0;bigMsg('PLANT THE BUGS','Stay out of the camera cones','#ffc93c',2.4)},
    pick(F){return{x:F.x+R(-F.w/2+20,F.w/2-20),y:F.y+R(-F.h/2+40,F.h/2-20)}},
    tgt(){const b=(M.a3bugs||[]).filter(q=>!q.on).sort((a,b2)=>hyp(a.x-P.x,a.y-P.y)-hyp(b2.x-P.x,b2.y-P.y))[0];return b||null},
    upd(s,dt){a3calm(700);const F=s.F;
     for(const c of M.a3cams){c.a=c.a0+Math.sin((GT+c.ph)*TAU/8)*.95;if(P.car)continue;const d=hyp(P.x-c.x,P.y-c.y);if(d>24&&d<c.r&&Math.abs(ad(c.a,Math.atan2(P.y-c.y,P.x-c.x)))<c.half&&los(c.x,c.y,P.x,P.y))return'A camera saw you'}
     s.route-=dt;if(s.route<=0){s.route=R(16,22);for(const g of s.guards){g.wp=[s.pick(F),s.pick(F)];g.wi=0}toast('The guards are changing routes','#ffc93c')}
     for(const g of s.guards){if(g.rm)continue;const d=hyp(P.x-g.x,P.y-g.y);if(d>115)continue;if(d>30&&Math.abs(ad(g.a,Math.atan2(P.y-g.y,P.x-g.x)))>.32)continue;if(!los(g.x,g.y,P.x,P.y))continue;
      if(GT-(s.spotT||-99)<3)continue;s.spotT=GT;s.spots++;g.alert=2.6;say(g,"Hey! You there!",'#ffe08a');sfx('star');if(s.spots>=3)return'A guard caught you carrying a bug';toast(s.spots>=2?"Spotted! Once more and it's over":'Spotted! Careful','#ff8a7a')}
     const b=M.a3bugs.find(q=>!q.on&&hyp(q.x-P.x,q.y-P.y)<30);const still=!P.car&&hyp(P.vx||0,P.vy||0)<40;if(b&&still){s.p+=dt;if(s.p>=1.6){b.on=true;s.p=0;sfx('pick');toast('Bug planted ('+M.a3bugs.filter(q=>q.on).length+'/4)','#7cfc9a')}}else s.p=Math.max(0,s.p-dt*2);
     return M.a3bugs.every(q=>q.on)},
    txtf(){const n=M.a3bugs?M.a3bugs.filter(q=>q.on).length:0;return(this.p>0?'Planting... '+Math.round(this.p/1.6*100)+'%':'Plant the bugs. Stand still on each spot')+' ('+n+'/4) · stay out of the camera cones'},
    done(){M.a3cams=null;M.a3guards=null}},
   {k:'go',...t,r:110,txt:"Get back to Tilly's flat",enter(){M.a3F=null;M.a3bugs=null}},
   a2talk(t,'Tilly',[['Tilly',"I can hear everything. Dolly's counting room. The cage. Even the kitchen radio.",'smile'],['Tilly',"Friday night the cage is full. Ninety seconds of dark is all I can give you.",'worried'],['Dez',"Then we do it Friday."]])]}},
 /* ---------------- 21 · TONY ---------------- */
 {n:'Family Business',who:'Tony',C:PSO,pay:4000,g:tillyPt,gn:"Tilly's flat in Riverbend",outro:'Tilly says the cage is full. It\'s Friday',
  brief:"Tony's on the phone. Silas has summoned him to Wrenhold to talk about family, and Tony knows what that means. Get his family to his boat at the Port Solano docks before Silas's men lock the gates.",
  steps:()=>{const t=tillyPt(),g=famGate();return[
   {k:'talk',lines:[['Tony',"Dez. Silas called. He wants me on Wrenhold to talk about family.",'worried'],['Dez',"That's not a talk, Tony."],['Tony',"No. My family's at the Port Solano docks. Six of them, two are kids. Get them on my boat before his men lock the gates.",'angry'],
    ['Tony',"Whatever you're doing in Brightwater, do it faster.",'angry'],['Rusty',"Woof!"]]},
   {k:'go',...g,r:130,txt:"Get to Tony's family at the Port Solano docks"},
   {k:'fn',fight:1,time:270,timeFail:"Silas's men locked the gates",enter(s){const w=wharfPt();s.boat=spawnCarRef('boat',w,0,'#c77dff');(M.a3cars=M.a3cars||[]).push(s.boat);s.dock=nearestLand(s.boat.x,s.boat.y,300);s.fam=[];
     const looks=[{shirt:'#5e2a86',hair:'#1c1c1c',hs:'bun'},{shirt:'#2a9d8f',hair:'#3a2a1a',hs:'long'},{shirt:'#e9c46a',hair:'#1c1c1c',kid:1},{shirt:'#ff8fab',hair:'#3a2a1a',kid:1,hs:'bun'},{shirt:'#264653',hair:'#b0b0b0'},{shirt:'#8a2f5a',hair:'#d9d5cf',hs:'bun'}];
     looks.forEach((L2,i)=>{const a=i/6*TAU,q=nearestLand(g.x+Math.cos(a)*40,g.y+Math.sin(a)*40,160);const f=xTrack(mkPed(q.x,q.y,{npc:true,keep:true,shopkeep:1,st:'walk',fam:1,k:i,skin:'#d39a66',...L2}));
      f.xu=(p,dt)=>{if(p.safe){p.vx=p.vy=0;return}const ahead=p.k===0?null:s.fam[p.k-1],home=hyp(P.x-s.dock.x,P.y-s.dock.y)<150||(ahead&&ahead.safe),lead=home?s.dock:p.k===0?P:ahead,gap=home?0:p.k===0?46:30;if(P.car&&p.k===0){p.vx=p.vy=0;return}const d=hyp(lead.x-p.x,lead.y-p.y);if(d>gap)a3walk(p,lead,Math.min(150,60+d*1.4)*(p.kid?.92:1),dt,gap);else{p.vx=p.vy=0}
       if(hyp(p.x-s.dock.x,p.y-s.dock.y)<70){p.safe=1;toast((p.kid?'A kid':'Tony\'s family')+' is aboard','#7cfc9a')}};s.fam.push(f)});
     s.grab=[];s.sp=6;s.guns=spawnGangAt(s.dock,2,null,{guards:true});for(const p of s.guns){p.hp=Math.ceil(p.hp*.7);xTrack(p)}bigMsg('GET THEM OUT','Lead Tony\'s family to his boat on foot','#ffc93c',2.6)},
    tgt(){const s=this;if(P.car)return s.fam&&s.fam[0]?{x:s.fam[0].x,y:s.fam[0].y}:null;const gr=(s.grab||[]).find(p=>p.st!=='down'&&!p.rm&&hyp(p.x-P.x,p.y-P.y)<420);return gr?{x:gr.x,y:gr.y}:s.dock},
    upd(s,dt){a3calm(900);s.sp-=dt;const live=s.grab.filter(p=>p.st!=='down'&&!p.rm);
     if(s.sp<=0&&live.length<Math.round(2*DIFF.eN)){s.sp=R(8,11)/DIFF.eN;const a=R(0,TAU),q=nearestLand(P.x+Math.cos(a)*420,P.y+Math.sin(a)*420,250);s.grab.push(xTrack(mkPed(q.x,q.y,{gang:true,st:'idle',keep:true,mis:true,armed:false,hp:26*DIFF.eHp,shirt:'#1b1b1f',hair:'#111',band:'#1fbf8f',xu:(p2,dt2)=>{if(p2.st==='down')return;const f=p2.tg;if(f)a3walk(p2,f,64,dt2,0)}})));toast("One of Silas's men is going for the family",'#ff8a7a')}
     for(const p of s.grab){if(p.st==='down'||p.rm)continue;let tg=null,bd=1e9;for(const f of s.fam){if(f.safe)continue;const d=hyp(f.x-p.x,f.y-p.y);if(d<bd){bd=d;tg=f}}p.tg=tg;if(!tg)continue;if(bd<24)return"Silas's men grabbed one of Tony's family"}
     return s.fam.every(f=>f.safe)},
    txtf(){const s=this,n=(s.fam||[]).filter(f=>f.safe).length;if(P.car)return"Get out and lead Tony's family on foot ("+n+'/6 aboard)';return"Lead Tony's family to his boat ("+n+'/6 aboard). Stop anyone who goes for them'},
    done(){for(const p of this.grab||[])if(p.st!=='down'){p.mis=false;p.xu=null;p.st='flee';p.t=6;p.fx=P.x;p.fy=P.y}}},
   {k:'talk',lines:[['Tony',"(on the phone) They're aboard? All six?",'worried'],['Dez',"All six. The little one wants to know if Rusty can come."],['Tony',"Ha. Not this time. Thank you, soldier. I'll owe you for the rest of my life.",'smile'],
    ['Tony',"Now go. Silas will hear about this by morning. Hit him where it hurts.",'angry']]}]}},
 /* ---------------- 22 · TILLY ---------------- */
 {n:'Cash Cage',who:'Tilly',C:BW,pay:25000,g:tillyPt,gn:"Tilly's flat in Riverbend",refName:'the speedboat',
  brief:"Friday night. The cage is full of Silas's money. Tilly kills the lights for ninety seconds, Fred lands on the roof in the rain, and you and Rusty go in through the kitchens. Out by speedboat down the river, past the River Kings on the bridges.",
  start(){nightFall(.97);WX.state='storm';WX.target=1;WX.t=420},
  steps:()=>{const t=tillyPt();let F=null;return[
   a2talk(t,'Tilly',[['Tilly',"Friday. The cage is full. Ninety seconds of dark, starting when you're at the kitchen door.",'worried'],['Fred',"(on the radio) I'm on the casino roof in this rain. Lovely night for it.",'smirk'],
    ['Tilly',"Crack the cage, grab the four bags, and get out before the lights come back. They're heavy, so you'll be slow.",''],['Tilly',"There's a car at the kitchen door and a speedboat at the marina. Down the river, out to sea.",'smirk'],['Dez',"Rusty. Quiet now."],['Rusty',"...woof."]]),
   {k:'go',get x(){return floorPt().x},get y(){return floorPt().y+170},r:60,txt:'Get to the casino kitchen door',enter(){F=floorPt();M.a3F=F;M.a3sign='THE CROWN CASINO'}},
   {k:'fn',fight:1,time:135,timeFail:'The lights came back on',enter(s){F=floorPt();M.a3F=F;M.dark=1;s.cage={x:F.x-96,y:F.y-108};s.door={x:F.x,y:F.y+F.h/2+20};s.p=0;s.open=false;M.a3bags=0;M.a3cage=s.cage;
     const cq=nearestLand(s.door.x+70,s.door.y+50,260);s.car=mkCar('sedan',cq.x,cq.y,0,null,'#1d1d22');s.car.keep=true;(M.a3cars=M.a3cars||[]).push(s.car);
     bigMsg('LIGHTS OUT','Ninety seconds. Crack the cage','#c9a0ff',2.4)},
    tgt(){const s=this;if(!s.open)return s.cage;const b=(M.a3bagList||[]).find(q=>!q.got);return b||s.door},
    upd(s,dt){a3calm(800);const F2=M.a3F;
     if(!s.open){if(hyp(P.x-s.cage.x,P.y-s.cage.y)<44&&!P.car){s.p+=dt;if(s.p>=6){s.open=true;sfx('pick');bigMsg('CAGE OPEN','Grab all four bags','#7cfc9a',1.8);
       M.a3bagList=[[-30,-6],[-6,18],[22,-4],[0,-30]].map(([dx,dy])=>({x:s.cage.x+dx+40,y:s.cage.y+dy+40,got:false}));
       s.guards=spawnGangAt({x:F2.x+80,y:F2.y-60},3,null,{guards:true});for(const p of s.guards){p.hp=Math.ceil(p.hp*.7);xTrack(p)};toast('Torches on the floor. Guards are coming','#ff8a7a')}}else s.p=Math.max(0,s.p-dt)}
     else{for(const b of M.a3bagList){if(!b.got&&!P.car&&hyp(P.x-b.x,P.y-b.y)<28){b.got=true;M.a3bags++;sfx('pick');toast('Bag '+M.a3bags+' of 4. Heavy','#ffc93c')}}
      if(M.a3bags>=4&&!inFloor(F2,P.x,P.y,0))return true}
     return false},
    txtf(){const s=this;if(!s.open)return s.p>0?'Cracking the cage... '+Math.round(s.p/6*100)+'%':'Find the cash cage in the dark';if((M.a3bags||0)<4)return'Grab the bags ('+(M.a3bags||0)+'/4)';return'Get out through the kitchen door before the lights come back'},
    done(){M.dark=0;M.a3cage=null}},
   {k:'go',get x(){return BW.marina.ex},get y(){return BW.marina.ey},r:110,txt:'Get the bags to the speedboat at Brightwater Marina',enter(){M.a3F=null;toast("Car's at the kitchen door. Bags go in the back",'#c9a0ff')}},
   {k:'car',ref:1,boat:1,enter(){M.ref=spawnCarRef('jetboat',BW.marina,PI,'#d7263d');M.ref.hp*=2.4;M.ref.max=M.ref.hp;M.a3bags=0},txt:'Get in the speedboat'},
   {k:'fn',fight:1,enter(s){const st=nearestWater(BW.marina.x,BW.marina.y,500)||BW.marina;s.exit={x:53900,y:25000};s.path=a3water(st,s.exit,30);M.a3route=s.path;
     s.guns=a3gunmen(a3bridges(),Math.max(1,Math.round(DIFF.eN)));s.chase=[];s.sp=8;bigMsg('DOWN THE RIVER','Out to sea. The Kings are on the bridges','#ffc93c',2.4)},
    tgt(){const s=this;for(const w of s.path||[])if(w.x>P.x+150)return w;return s.exit},
    upd(s,dt){s.sp-=dt;if(s.sp<=0&&s.chase.filter(c=>!c.dead).length<Math.round(2*DIFF.eN)&&P.car===M.ref){s.sp=R(14,20);const q=nearestWater(P.x-Math.cos(P.car.a)*500,P.y-Math.sin(P.car.a)*500,600);if(q){const c=a3boat('mobboat',q,P.car.a,'#0f3b57',{hp:90*DIFF.eHp,max:90*DIFF.eHp,leash:260});s.chase.push(c);toast('River Kings boat behind you','#ff8a7a')}}
     for(const c of s.chase)a3boatGun(c,dt,260);
     return hyp(P.x-s.exit.x,P.y-s.exit.y)<420||P.x>s.exit.x-80},
    txtf(){return P.car===M.ref?'Take the speedboat down the river and out to sea':'Get back in the speedboat'},
    done(){M.a3route=null;for(const c of this.chase||[])a3drop(c)}},
   {k:'talk',lines:[['Fred',"(on the radio) I see you! Pull alongside, I'll drop the ladder.",'shock'],['Dez',"Four bags of Silas's money. And a book at the bottom of the last one.",''],
    ['Tilly',"(on the phone) A ledger? Read it to me.",'worried'],['Dez',"Rice. Bandages. Padlocks. Blackwater Prison, Wrenhold. Paid through a winery in Halden.",'angry'],
    ['Fred',"Halden. That's wine country, down south.",'worried'],['Dez',"Then that's where Silas keeps his money clean. And that's where we go next."],['Rusty',"Woof!"]]}]}}
);
