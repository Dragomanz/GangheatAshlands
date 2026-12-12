/* ================= GANGHEAT: ASHLANDS · ACT 4 (Old Money) =================
   Yarrowgate's laneways and Augustin Rook's secrets, the Snowy Gap, and Margaret Ashby's vineyards in Halden. */
const ACT_BREAK3=22;
const YG=CBY.dud,HD=CBY.ivc;
const A4={};
function a4memo(k,f){return A4[k]||(A4[k]=f())}
function kingsC(){return CITIES.find(c=>c.n==='Kingsmere')}
function rookPt(){return a4memo('rook',()=>roadPt(YG,.42,.42))}
function ashbyPt(){return a4memo('ashby',()=>roadPt(HD,.62,.32))}
function tillyKPt(){return a4memo('tk',()=>roadPt(kingsC(),.45,.55))}
function campPt(){return a4memo('camp',()=>roadPt(kingsC(),.8,.3))}
function haldenEndPt(){return a4memo('hend',()=>roadPt(HD,.75,.55))}
function ygDockPt(){return a4memo('dock',()=>roadPt(YG,.85,.9))}
/* a patch of clear ground near a point, drawn as a floor */
function a4floor(key,at,w,h,kind){return a4memo(key,()=>{a3ready(at,1700);const f=clearPt(at.x,at.y,h/2,w/2);return{x:f.x,y:f.y,w,h,kind}})}
function clubF(){return a4floor('club',roadPt(YG,.72,.68),300,300,'club')}
function parkF(){return a4floor('park',roadPt(YG,.55,.92),420,360,'park')}
function cellarF(){return a4floor('cellar',{x:ashbyPt().x+160,y:ashbyPt().y-260},320,300,'cellar')}
/* the Vine Hills: open ground just outside Halden, drawn as rows of vines */
function vineF(){return a4memo('vine',()=>{const p={x:HD.x0-260,y:HD.y0+HD.h*.55};a3ready(p,1800);
 for(let r=0;r<2200;r+=80)for(let k=0;k<14;k++){const a=k/14*TAU,x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;let ok=true;
  for(let i=-220;i<=220&&ok;i+=40)for(let j=-180;j<=180&&ok;j+=40){const px=x+i,py=y+j;if(!(tAt(px,py)&1)||inWaterAt(px,py)||hitWorld(px,py,12))ok=false}
  if(ok){const rd=roadNear({x,y},1200);return{x,y,w:440,h:360,kind:'vine',road:rd}}}
 const f=clearPt(p.x,p.y,180,220);return{x:f.x,y:f.y,w:440,h:360,kind:'vine',road:roadNear(f,1200)}})}
const inRect=(F,x,y,pad)=>F&&Math.abs(x-F.x)<F.w/2+(pad||0)&&Math.abs(y-F.y)<F.h/2+(pad||0);
const SILAS={shirt:'#2b2d42',hair:'#141414',skin:'#c98b5e',band:'#d7263d'};
/* the nodes of the Snowy Gap Road, Kingsmere end first */
function snowyPath(){return a4memo('snowy',()=>{const h=HWYS.find(q=>/Snowy Gap/.test(q.n));let pts=h?h.p.map(q=>Array.isArray(q)?{x:q[0],y:q[1]}:q):[];
 if(pts.length<2){const K=kingsC();pts=[{x:K.x0,y:K.y0+K.h},{x:YG.x0-1000,y:YG.y0+YG.h*.5}]}
 const a=nearestNode(pts[0].x,pts[0].y,900),b=nearestNode(pts[pts.length-1].x,pts[pts.length-1].y,900),ids=(a>=0&&b>=0&&astar(a,b))||[];return ids.map(i=>({x:NODES[i].x,y:NODES[i].y}))})}
function inSnowy(x,y){const L=snowyPath();for(let i=1;i<L.length;i++)if(distSeg(x,y,L[i-1].x,L[i-1].y,L[i].x,L[i].y)<650)return true;return false}
/* a walker that follows a list of points; true at the end */
function a4along(p,path,v,dt){p.pi=p.pi||0;while(p.pi<path.length-1&&hyp(path[p.pi].x-p.x,path[p.pi].y-p.y)<10)p.pi++;const w=path[p.pi];a3walk(p,w,v,dt,4);return p.pi>=path.length-1&&hyp(w.x-p.x,w.y-p.y)<10}
function nodePath(list){const ids=roadRoute(list);const out=ids.map(i=>({x:NODES[i].x,y:NODES[i].y}));return out.length?out:list}
/* someone who walks after you */
function a4follow(p,dt){if(p.st==='down')return;const tg=P.car||P,d=hyp(tg.x-p.x,tg.y-p.y);if(d>34)a3walk(p,{x:tg.x,y:tg.y},d>120?165:120,dt,30);else{p.vx=p.vy=0}}
/* Silas's man who walks to a spot, then shoots at whoever he's after */
function a4gunman(p,dt){if(p.st==='down')return;const T=p.tg&&!p.tg.rm?p.tg:null;if(!T)return;const tp=P.car||P,dP=hyp(tp.x-p.x,tp.y-p.y),dT=hyp(T.x-p.x,T.y-p.y);
 if(dT>p.stand)a3walk(p,T,p.v,dt,0);else{p.vx=p.vy=0}
 const foe=dP<260?tp:T;p.a+=ad(p.a,Math.atan2(foe.y-p.y,foe.x-p.x))*Math.min(1,dt*6);p.cd=(p.cd===undefined?R(1.2,2.4):p.cd)-dt;
 if(p.cd<=0&&!TALK.on&&P.alive){p.cd=R(1.5,2.5)/DIFF.eAcc;const d=foe===tp?dP:dT;if(d<330&&los(p.x,p.y,foe.x,foe.y)){const a=Math.atan2(foe.y-p.y,foe.x-p.x);
  if(foe===tp)fire(p.x+Math.cos(a)*10,p.y+Math.sin(a)*10,a,.14,3,'g');else{T.hp-=R(5,8)*DIFF.eAcc;T.flash=.15;part(T.x,T.y,R(-40,40),R(-40,40),.3,2,'#ff5a5a','spark');for(let k=0;k<4;k++)part(lerp(p.x,T.x,k/4),lerp(p.y,T.y,k/4),0,0,.08,1.5,'#ffe08a','spark')}
  sfx('shot',vol(p.x,p.y)*.7);p.shoot=.15}}}
Object.assign(LOOKS,{
 Rook:{name:'Rook',shirt:'#3a1530',hair:'#bdbdbd',skin:'#e3b28a',hs:'slick',suit:1},
 Ashby:{name:'Ashby',shirt:'#6a8a5a',hair:'#eeeeee',skin:'#f0c8a8',hs:'bun'}});

MIS.push(
 /* ---------------- 23 · ROOK ---------------- */
 {n:'Laneway Rules',who:'Rook',C:YG,pay:3000,g:rookPt,gn:'Velvet Lane in Yarrowgate',outro:'Rook has another job. A blackmailer in the Docklands',
  brief:"Dez needs clean papers to get near Halden, and Augustin Rook sells them for favours. A minister is meeting someone he shouldn't in the laneways tonight. Follow him close enough to see, never close enough to be seen, and get three clear photos of the meetings.",
  steps:()=>{const r=rookPt();return[
   a2talk(r,'Rook',[['Rook',"Dez Halloran. Fred's soldier. I know everybody who walks through my laneways, and now I know you.",'smirk'],['Dez',"I need papers. Clean ones."],
    ['Rook',"Papers cost favours. There's a minister in town tonight, meeting a man he swore he'd never meet.",''],['Rook',"Follow him. Three photos of three meetings. If he so much as glances at you, the whole thing is over.",'smirk'],['Rusty',"Woof."]]),
   {k:'fn',enter(s){const pts=[roadPt(YG,.2,.3),roadPt(YG,.45,.22),roadPt(YG,.7,.3),roadPt(YG,.78,.6),roadPt(YG,.5,.72),roadPt(YG,.25,.65)];
     s.path=nodePath(pts);s.stops=[.24,.56,.86].map(f=>Math.max(2,Math.floor(s.path.length*f)));s.photos=0;s.meet=null;s.far=0;s.look=0;s.lookT=R(6,9);s.trail=[];s.trT=0;s.p=0;
     const a=s.path[0];s.min=xTrack(mkPed(a.x,a.y,{npc:true,keep:true,st:'walk',shirt:'#1d2533',hair:'#7a7a7a',skin:'#efc4a0',suit:1,name:'The minister'}));s.min.xu=()=>{};
     M.a4min=s.min;M.a4trail=s.trail;bigMsg('TAIL THE MINISTER','Stay out of his sight. Three photos','#ffc93c',2.6)},
    tgt(){const m=this.min;return m?{x:m.x,y:m.y}:null},
    upd(s,dt){a3calm(800);const m=s.min,tp=P.car||P,d=hyp(tp.x-m.x,tp.y-m.y);s.trT-=dt;if(s.trT<=0){s.trT=.4;s.trail.push({x:m.x,y:m.y});if(s.trail.length>120)s.trail.shift()}
     if(s.meet){const q=s.meet;q.t-=dt;m.a+=ad(m.a,Math.atan2(q.c.y-m.y,q.c.x-m.x))*Math.min(1,dt*5);m.vx=m.vy=0;
      const still=hyp(P.car?P.car.vx||0:P.vx||0,P.car?P.car.vy||0:P.vy||0)<30;
      if(!q.snap&&d<330&&d>55&&still&&(d<200||los(tp.x,tp.y,m.x,m.y))){s.p+=dt;if(s.p>=1.2){q.snap=1;s.p=0;s.photos++;M.a4flash=.35;sfx('pick');toast('Photo '+s.photos+' of 3. Clear shot','#7cfc9a')}}else s.p=Math.max(0,s.p-dt);
      if(q.t<=0){if(!q.snap)return'You missed a photo of the meeting';q.c.xu=(p2,dt2)=>{if(a3walk(p2,q.away,70,dt2,4))p2.rm=true};s.meet=null;if(s.photos>=3)return true;s.lookT=R(3,5)}}
     else{const v=58;if(s.look>0){s.look-=dt;m.vx=m.vy=0}else{const end=a4along(m,s.path,v,dt);if(end)return s.photos>=3?true:'The minister went home. You got '+s.photos+' of 3 photos';
       s.lookT-=dt;if(s.lookT<=0){s.lookT=R(6,10);s.look=1.7;m.a=Math.atan2(-(m.vy||0),-(m.vx||1));say(m,'...','#cfd2d8')}
       if(s.stops.length&&m.pi>=s.stops[0]){s.stops.shift();const h=Math.atan2(m.vy||0,m.vx||1),cx=m.x+Math.cos(h)*34,cy=m.y+Math.sin(h)*34;
        const c=xTrack(mkPed(cx,cy,{npc:true,keep:true,st:'idle',a:h+PI,shirt:pick(['#5a189a','#0b6e4f','#7a1530']),hair:'#1a1a1a'}));
        s.meet={c,t:15,snap:0,away:{x:cx+Math.cos(h)*400,y:cy+Math.sin(h)*400}};toast('He stopped. Get a photo. Stand still with a clear view','#ffc93c')}}}
     const half=s.look>0||s.meet?.6:.45,rng=s.look>0?230:s.meet?150:110;
     if(d<40)return'You walked right into him';
     if(d<rng&&Math.abs(ad(m.a,Math.atan2(tp.y-m.y,tp.x-m.x)))<half&&los(m.x,m.y,tp.x,tp.y))return'The minister saw you';
     M.a4cone=s.look>0||s.meet?{x:m.x,y:m.y,a:m.a,r:rng,half}:null;
     if(d>650){s.far+=dt;if(s.far>8)return'You lost the minister'}else s.far=0;return false},
    txtf(){return(this.meet?(this.p>0?'Taking the photo... '+Math.round(this.p/1.2*100)+'%':'Photograph the meeting. Stand still, clear view, not too close'):'Follow the minister. Never in his sight')+' · photos '+(this.photos||0)+'/3'},
    done(){M.a4cone=null;M.a4min=null;M.a4trail=null;if(this.min)this.min.rm=true}},
   {k:'go',...r,r:110,txt:'Take the photos to Rook in Velvet Lane'},
   a2talk(r,'Rook',[['Rook',"Oh, that's lovely. Look at his face in the second one.",'smile'],['Rook',"A minister who owes me is worth more than a hundred papers.",'smirk'],['Dez',"So I get mine?"],
    ['Rook',"Soon. First, somebody in the Docklands thinks he can blackmail me. That's my business, not his.",'angry']])]}},
 /* ---------------- 24 · ROOK ---------------- */
 {n:'Tram Lines',who:'Rook',C:YG,pay:3500,g:rookPt,gn:'Velvet Lane in Yarrowgate',outro:'Rook wants you at the Brickworks club tonight',
  brief:"A blackmailer has a memory card full of Rook's guests, and he's uploading it from his phone. Catch him along the tram line in the Docklands and grab the card before the upload finishes in two minutes.",
  steps:()=>{const r=rookPt(),dk=ygDockPt();return[
   a2talk(r,'Rook',[['Rook',"A little man with a big camera. He's sitting by the tram stop in the Docklands, sending my guests to the whole world.",'angry'],
    ['Rook',"The upload takes two minutes. Get the card before it finishes.",''],['Dez',"And the little man?"],['Rook',"Leave him breathing. Breathing men remember lessons.",'smirk']]),
   {k:'go',...dk,r:140,txt:'Get to the tram stop in the Docklands'},
   {k:'fn',hold:1,time:180,enter(s){const a=Math.atan2(dk.y-P.y,dk.x-P.x),q=roadNear({x:P.x+Math.cos(a)*340,y:P.y+Math.sin(a)*280},500);
     s.b=xTrack(mkPed(q.x,q.y,{npc:true,keep:true,st:'idle',shirt:'#c9a227',hair:'#3a2a1a',name:'The blackmailer'}));s.b.xu=()=>{};s.t=0;s.burst=2;s.rest=R(5,7);s.tram=0;s.node=nearestNode(q.x,q.y,600);s.prev=-1;
     if(P.car){toast('He ran into the laneways. Go on foot','#ffc93c')}bigMsg('CATCH THE BLACKMAILER','Two minutes until the upload finishes','#ffc93c',2.4);say(s.b,'Not today!','#ffe08a')},
    tgt(){return this.b?{x:this.b.x,y:this.b.y}:null},
    pick(s){const n=NODES[s.node];if(!n)return;let best=-1,bs=-1e9;for(const eid of n.e){const e=EDGES[eid],o=e.a===s.node?e.b:e.a;if(o===s.prev&&n.e.length>1)continue;const N=NODES[o];
      const sc=hyp(N.x-P.x,N.y-P.y)-hyp(n.x-P.x,n.y-P.y)+R(0,140)-(Math.abs(N.x-YG.x0-YG.w/2)>YG.w*.7||Math.abs(N.y-YG.y0-YG.h/2)>YG.h*.7?400:0);if(sc>bs){bs=sc;best=o}}if(best>=0){s.prev=s.node;s.node=best}},
    upd(s,dt){a3calm(800);M.timer-=dt;if(M.timer<=0)return'The upload finished';s.t+=dt;const b=s.b,tp=P.car||P,d=hyp(tp.x-b.x,tp.y-b.y);
     if(!P.car&&d<24){b.st='down';b.vx=b.vy=0;sfx('punch');M.a4flash=0;return true}
     if(P.car&&d<40){return'You ran him down. Rook wanted him breathing'}
     let v=s.rest>0?100:68;s.rest-=dt;if(s.rest<-1.6)s.rest=R(5,7);
     if(d<85&&s.burst<=0){s.burst=1.4;s.pick(s);say(b,'Back off!','#ffe08a')}if(s.burst>0){s.burst-=dt;v=168}
     if(!s.tram&&s.t>40&&d<500){s.tram=3;toast("He jumped onto a tram roof!",'#ffc93c')}if(s.tram>0){s.tram-=dt;v=180;if(s.tram<=0){s.tram=-1;s.rest=-1;toast('He jumped off, out of breath','#7cfc9a')}}
     const n=NODES[s.node];if(!n){s.node=nearestNode(b.x,b.y,600);return false}if(a3walk(b,n,v,dt,8))s.pick(s);b.ph=(b.ph||0)+v*dt*.16;return false},
    txtf(){return(P.car?'Get out and chase him on foot':'Catch the blackmailer')+' · the upload finishes in '+Math.max(0,Math.ceil(M.timer||0))+' s'},
    done(){if(this.b){this.b.xu=()=>{};this.b.st='down'}}},
   a2talk(dk,'Rook',[['Dez',"(on the phone) Got the card. He's having a little lie down."],['Rook',"(on the phone) Breathing?",''],['Dez',"Breathing."],['Rook',"(on the phone) Good. Come to the Brickworks tonight. Somebody's being rude in one of my clubs.",'smirk']])]}},
 /* ---------------- 25 · ROOK ---------------- */
 {n:'Club Night',who:'Rook',C:YG,pay:4000,g:rookPt,gn:'Velvet Lane in Yarrowgate',outro:'Rook needs someone kept alive at Seabreak',
  brief:"A rival crew has moved into Rook's warehouse club in the Brickworks. Clear them out with your fists. The club is packed, so no guns, and don't let the crowd see anyone lying on the floor. Rook's bouncers will carry them out.",
  start(){nightFall(.95)},
  steps:()=>{const r=rookPt();let F=null;return[
   a2talk(r,'Rook',[['Rook',"The Brickworks club. Six of them, red jackets, selling their rubbish on my dance floor.",'angry'],['Rook',"Two hundred guests who came to dance. Nobody sees a gun and nobody sees a body.",''],
    ['Dez',"And if they do?"],['Rook',"Then they panic, they run, and they never come back. Fists, Dez. My bouncers will carry the sleepers out the back.",'smirk']]),
   {k:'go',get x(){return clubF().x},get y(){return clubF().y+165},r:90,txt:'Get to the Brickworks club',enter(){F=clubF();M.a4F=F}},
   {k:'fn',enter(s){F=clubF();M.a4F=F;s.panic=0;s.list=[];const n=Math.round(30*Math.min(1,DIFF.eN));for(let k=0;k<n;k++)a3guest(F);
     const m=Math.max(4,Math.round(6*DIFF.eN));for(let k=0;k<m;k++){const x=F.x+R(-F.w/2+30,F.w/2-30),y=F.y+R(-F.h/2+40,F.h/2-30);
      s.list.push(xTrack(mkPed(x,y,{gang:true,mis:true,keep:true,armed:false,st:'walk',hp:30*DIFF.eHp,max:30*DIFF.eHp,shirt:'#b3001b',band:'#111',hair:'#1a1a1a',F,tx:x,ty:y,pause:R(0,3),v:R(22,30),xu:a3wander,rival:1})))}
     M.a4rivals=s.list;if(P.w!==0){P.w=0;toast('You put your gun away. Fists only in here','#ffc93c')}bigMsg('CLEAR THE CLUB','Red jackets. Fists only. Keep the crowd calm','#ffc93c',2.6)},
    tgt(){const l=(this.list||[]).filter(p=>p.st!=='down'&&!p.rm).sort((a,b)=>hyp(a.x-P.x,a.y-P.y)-hyp(b.x-P.x,b.y-P.y))[0];return l?{x:l.x,y:l.y}:null},
    upd(s,dt){a3calm(800);const F2=M.a4F;if(P.w!==0&&inRect(F2,P.x,P.y,40))return'You pulled a gun and the club panicked';const fr=fistRules();if(fr)return fr;
     const live=s.list.filter(p=>p.st!=='down'&&!p.rm);if(!live.length&&s.list.every(p=>p.rm||p.carried))return true;
     if(!s.angry&&live.some(p=>p.hp<p.max||hyp(p.x-P.x,p.y-P.y)<46)){s.angry=1;for(const p of live){p.xu=null;p.st='gchase'}toast('The red jackets know why you came','#ff8a7a')}
     let seen=0;for(const p of s.list){if(p.st!=='down'||p.rm)continue;p.downT=(p.downT||0)+dt;if(p.downT>1.5){p.rm=true;p.carried=1;toast('A bouncer carried one out the back','#7cfc9a');continue}
      for(const q of peds)if(q.shopkeep&&q.F===F2&&!q.rm&&hyp(q.x-p.x,q.y-p.y)<70){seen++;break}}
     s.panic=clamp(s.panic+(seen*.06-.06)*dt,0,1);if(s.panic>=1)return'The crowd saw a body and panicked';
     if(s.panic>.6&&!s.pw){s.pw=1;toast('The crowd is getting nervous. Fight away from the dancers','#ff8a7a')}if(s.panic<.3)s.pw=0;return false},
    txtf(){const n=(this.list||[]).filter(p=>p.st!=='down'&&!p.rm).length;return'Knock out the red jackets · fists only · '+n+' left · crowd '+(this.panic>.6?'nervous':this.panic>.25?'uneasy':'calm')+downsTxt()},
    done(){M.a4rivals=null;M.fists=0}},
   a2talk(r,'Rook',[['Rook',"Sit down, Dez. You've earned a drink and a secret.",'smile'],['Rook',"Silas doesn't want your Monty. Monty is the bait.",''],
    ['Rook',"Tony is too loved to shoot in the street. So Silas invites him to Blackwater, to bargain for his cousin. Tony goes. Tony doesn't come back.",'angry'],
    ['Dez',"And the Vipers go to whoever Silas likes."],['Rook',"Then Silas has the Vipers and the Kiwis both, and nobody in either country can say no to him again.",'worried'],
    ['Rook',"One more job and your papers are ready. Someone who knows Silas's books wants to talk to me.",'smirk']],{enter(){M.a4F=null}})]}},
 /* ---------------- 26 · ROOK ---------------- */
 {n:'Seabreak',who:'Rook',C:YG,pay:3500,g:rookPt,gn:'Velvet Lane in Yarrowgate',outro:'Your papers are ready. Tilly is waiting in Kingsmere',
  brief:"Rook's informant used to count Silas's money, and she's meeting Rook's people at the Seabreak fun park. Silas's men know. Keep her alive until Rook's car arrives.",
  steps:()=>{const r=rookPt();let F=null;return[
   a2talk(r,'Rook',[['Rook',"Her name is Wren. She counted money for Silas for six years, and now she wants out.",''],['Rook',"She's at Seabreak, by the big wheel. Silas has found her. My car needs time to get there.",'worried'],['Rook',"Keep her breathing until it does.",'']]),
   {k:'go',get x(){return parkF().x},get y(){return parkF().y+190},r:110,txt:'Get to the Seabreak fun park',enter(){F=parkF();M.a4F=F}},
   {k:'fn',hold:1,time:200,enter(s){F=parkF();M.a4F=F;s.at={x:F.x,y:F.y+20};s.list=[];s.sp=2;s.side=0;
     s.inf=xTrack(mkPed(s.at.x,s.at.y,{npc:true,keep:true,st:'idle',shirt:'#e9c46a',hair:'#6b4226',skin:'#efc4a0',name:'Wren'}));s.inf.hp=100;M.a4inf=s.inf;
     const n=Math.round(16*Math.min(1,DIFF.eN));for(let k=0;k<n;k++)a3guest(F);bigMsg('KEEP WREN ALIVE',"Silas's men are coming through the park",'#ffc93c',2.4)},
    tgt(){let b=null,bd=1e9;for(const p of this.list||[]){if(p.st==='down'||p.rm)continue;const d=hyp(p.x-this.at.x,p.y-this.at.y);if(d<bd){bd=d;b={x:p.x,y:p.y}}}return b||this.at},
    upd(s,dt){a3calm(900);if(heat>.9)heat=.9;M.timer-=dt;if(M.timer<=0)return true;s.sp-=dt;const inf=s.inf;
     if(inf.hp<=0){inf.st='down';return"Silas's men killed Wren"}
     const live=s.list.filter(p=>p.st!=='down'&&!p.rm);if(s.sp<=0&&live.length<Math.round(4*DIFF.eN)){s.sp=R(5,7)/DIFF.eN;s.side^=1;
      const a=(s.side?.2:PI+.2)+R(-.6,.6),q=nearestLand(s.at.x+Math.cos(a)*520,s.at.y+Math.sin(a)*520,300);
      s.list.push(xTrack(mkPed(q.x,q.y,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,...SILAS,tg:inf,stand:R(150,190),v:R(60,76),xu:a4gunman})));if(!s.side)toast("Silas's men coming past the rides",'#ff8a7a')}
     return false},
    txtf(){const n=(this.list||[]).filter(p=>p.st!=='down'&&!p.rm).length;return"Keep Wren alive until Rook's car comes · Wren "+Math.max(0,Math.round(this.inf?this.inf.hp:0))+'%'+(n?' · '+n+" of Silas's men":'')},
    done(){M.a4inf=null;for(const p of this.list||[])if(p.st!=='down'){p.mis=false;p.st='flee';p.t=6;p.fx=P.x;p.fy=P.y;p.xu=null}}},
   a2talk(r,'Rook',[['Wren',"(at the car) Every crew pays Silas, and Silas skims every crew. The money gets washed in Halden.",'worried'],['Rook',"(on the phone) Halden. Margaret Ashby's wine country.",''],
    ['Rook',"(on the phone) Your papers are ready, Dez. Tilly will meet you in Kingsmere. Take the mountain road. The coast is full of police.",'smirk']],{enter(){M.a4F=null}})]}},
 /* ---------------- 27 · TILLY ---------------- */
 {n:'Snowy Gap',who:'Tilly',C:kingsC(),pay:4000,g:tillyKPt,gn:'Kingsmere',refName:"Tilly's car",outro:'Margaret Ashby is hiring in Halden',
  brief:"The coast highway is full of police looking for you, so Tilly is driving over the Snowy Gap instead. Her car's heater is broken. Grab warm gear from the camping store if you want it, then drive the pass to Halden without sliding off the road.",
  steps:()=>{const t=tillyKPt(),L=snowyPath(),cps=[];for(const f of[.12,.4,.7,.98])if(L.length)cps.push(L[Math.min(L.length-1,Math.floor(L.length*f))]);const end=haldenEndPt();
   const snowTick=(s,dt)=>{a4snowTick(dt)};return[
   a2talk(t,'Tilly',[['Tilly',"Clean papers. You look very boring in the photo. Perfect.",'smirk'],['Tilly',"Every police car on the coast has your face. We go over the Snowy Gap.",'worried'],
    ['Tilly',"My heater's broken, by the way. The camping store's up the road if you want a warm jacket. Your choice.",'smirk'],['Dez',"Some choice."],['Rusty',"Woof!"]]),
   {k:'car',ref:1,enter(){const q=roadNear({x:t.x+60,y:t.y},300);M.ref=spawnCarRef('sedan',q,0,'#3a2a5c');M.ref.hp*=1.6;M.ref.max=M.ref.hp;M.a4noHeat=1},
    txt:"Get in Tilly's car",tick(){a4gearTick()}},
   ...cps.map((c,i)=>({k:'go',...c,r:150,ref:1,car:1,cp:i+1,txt:i?'Drive the Snowy Gap Road':'Drive to the Snowy Gap Road',
    enter(){if(i===0){M.a4snow=1;WX.state='light';WX.target=.8;WX.t=999}if(i===1){heat=Math.max(heat,1.6);lastSeen=GT;toast("Police behind you on the pass!",'#ff8a7a')}},
    tick(s,dt){a4gearTick();a4snowTick(dt);if(i>=1&&heat>2.05)heat=2.05}})),
   {k:'go',...end,r:160,ref:1,car:1,txt:'Get Tilly to Halden',enter(){M.a4snow=0;COLD.force=null;WX.target=0;WX.state='clear';WX.t=60},
    tick(){if(heat>1.05)heat=1.05},done(){heat=0;for(const c of cars)if(c.driver==='cop'&&!c.dead){c.chase=false;c.home=null;c.path=null;c.back=GT+60}M.a4noHeat=0}},
   a2talk(end,'Tilly',[['Tilly',"Halden. Vines, old money, and nobody looking at us.",'smile'],['Tilly',"Margaret Ashby runs this town. Sweet little lady. Bakes scones.",'smirk'],['Tilly',"And every crew's money goes through her cellars. Go and get a job with her.",'worried']])]}},
 /* ---------------- 28 · ASHBY ---------------- */
 {n:'A Very Good Year',who:'Ashby',C:HD,pay:5000,g:ashbyPt,gn:'the Ashby Estate in Halden',outro:'Margaret Ashby wants you at a meeting in the Vine Hills',
  brief:"Margaret Ashby needs a driver she can trust. Her wine truck is slow, top-heavy and worth a fortune, and hired guns on bikes want it. Guard it from the Vine Hills to the Yarrowgate docks. If it loses half its load, the deal is off.",
  steps:()=>{const a=ashbyPt(),V=vineF(),dk=ygDockPt();return[
   a2talk(a,'Ashby',[['Ashby',"Come in, dear, come in. You must be Tilly's friend. Scone?",'smile'],['Dez',"Thanks."],['Ashby',"My truck goes to the Yarrowgate docks today. The best vintage in ten years.",''],
    ['Ashby',"Some men on motorbikes think it belongs to them. It doesn't, dear.",'angry'],['Ashby',"Bring back half a truck and you bring back nothing.",'smirk']]),
   {k:'go',...V.road,r:180,car:1,txt:'Drive to the Vine Hills',enter(){M.a4F=V}},
   {k:'escort',from:V.road,to:dk,v:150,vt:'truck',vc:'#5a2a3a',tough:2.6,hostiles:2,total:Math.max(5,Math.round(7*DIFF.eN)),wave:7,farD:2400,farT:20,
    ht:()=>M.hostLeft<=1?'ute':'bike',hc:'#2b2d42',
    enter(){M.a4F=null;toast('Stay with the wine truck. Bikes in the rows','#ffc93c')},
    tick(s){const c=M.ref;if(!c||!c.maxHp)return;s.load=clamp(Math.round(c.hp/c.maxHp*100),0,100);if(s.load<50&&!s.failed){s.failed=1;failMission('The truck lost half its load')}},
    txtf(){const left=(M.hostLeft||0)+cars.filter(c=>c.hostile&&!c.dead).length;return"Guard Margaret's wine truck to the Yarrowgate docks · load "+(this.load??100)+'%'+(left?' · '+left+' riders left':'')}},
   a2talk(dk,'Ashby',[['Ashby',"(on the phone) Every bottle, they tell me. You lovely boy.",'smile'],['Ashby',"(on the phone) My grandsons are meeting some people in the vines tomorrow night. I'd like you there.",'']])]}},
 /* ---------------- 29 · ASHBY ---------------- */
 {n:'Harvest',who:'Ashby',C:HD,pay:5000,g:ashbyPt,gn:'the Ashby Estate in Halden',outro:'Tilly says tonight is the night for the cellars',
  brief:"The meeting in the Vine Hills was an ambush. Margaret's grandsons are trapped in the rows, and the vines are burning. Find both of them, get them to the car, and bring them home.",
  start(){nightFall(.97)},
  steps:()=>{const a=ashbyPt(),V=vineF();let car=null;return[
   a2talk(a,'Ashby',[['Ashby',"(on the phone) Dez! The meeting, it was a trap. They've set the rows on fire.",'worried'],['Ashby',"(on the phone) Hugh and Ollie are still out there. Please, dear. Bring my boys home.",'worried']]),
   {k:'go',...V.road,r:200,txt:'Get to the burning Vine Hills',enter(){M.a4F=V}},
   {k:'fn',enter(s){M.a4F=V;s.fires=[];s.fT=0;s.kids=[];const spots=[{x:V.x-V.w*.32,y:V.y-V.h*.28},{x:V.x+V.w*.3,y:V.y+V.h*.25}];
     for(const[i,p]of spots.entries()){const q=nearestLand(p.x,p.y,120);s.kids.push(xTrack(mkPed(q.x,q.y,{npc:true,keep:true,st:'cower',shirt:i?'#2a9d8f':'#e76f51',hair:'#c9a26b',skin:'#efc4a0',name:i?'Ollie':'Hugh',hp:100})))}
     M.a4kids=s.kids;for(let k=0;k<5;k++)s.fires.push({x:V.x+R(-V.w/2,V.w/2),y:V.y+R(-V.h/2,V.h/2),r:R(26,40)});M.a4fires=s.fires;
     const q=roadNear(V.road,300);car=spawnCarRef('ute',{x:q.x+30,y:q.y+30},0,'#4a5a3a');car.hp*=1.5;car.max=car.hp;s.car=car;M.a4car=car;
     const gm=[];for(let k=0;k<Math.max(2,Math.round(4*DIFF.eN));k++){const p=nearestLand(V.x+R(-V.w/2,V.w/2),V.y+(k%2?-1:1)*(V.h/2+40),160);gm.push({x:p.x,y:p.y,a:Math.atan2(V.y-p.y,V.x-p.x)-PI/2})}
     s.men=a3gunmen(gm,1);for(const m of s.men){Object.assign(m,SILAS);m.kings=0;m.rng=300}bigMsg('GET THE BOYS OUT','Hugh and Ollie are somewhere in the burning rows','#ff7a00',2.6)},
    tgt(){const k=(this.kids||[]).find(q=>!q.fol);if(k)return{x:k.x,y:k.y};return this.car?{x:this.car.x,y:this.car.y,car:1}:null},
    upd(s,dt){a3calm(900);if(heat>.9)heat=.9;s.fT-=dt;const V2=M.a4F;
     if(s.fT<=0&&s.fires.length<16){s.fT=R(3,4.5);const f=pick(s.fires);const a=R(0,TAU);s.fires.push({x:clamp(f.x+Math.cos(a)*70,V2.x-V2.w/2,V2.x+V2.w/2),y:clamp(f.y+Math.sin(a)*70,V2.y-V2.h/2,V2.y+V2.h/2),r:R(24,38)})}
     for(const f of s.fires)f.r=Math.min(58,f.r+dt*1.2);
     const inF=(x,y)=>s.fires.some(f=>hyp(f.x-x,f.y-y)<f.r);
     if(!P.car&&inF(P.x,P.y)){hurt(16*dt);if(!s.burnT||GT-s.burnT>3){s.burnT=GT;toast("You're in the fire!",'#ff7a00')}}
     for(const k of s.kids){if(!k.fol&&hyp(P.x-k.x,P.y-k.y)<40&&!P.car){k.fol=1;k.st='walk';k.xu=a4follow;say(k,'Help!','#ffe08a');toast(k.name+' is with you. Get him to the car','#7cfc9a')}
      if(inF(k.x,k.y)){k.hp-=12*dt;k.flash=.1}if(k.hp<=0){k.st='down';return k.name+' died in the fire'}}
     if(s.car.dead)return'The getaway car burned out';
     if(s.kids.every(k=>k.fol)&&hyp(P.x-s.car.x,P.y-s.car.y)<90&&s.kids.every(k=>hyp(k.x-s.car.x,k.y-s.car.y)<120))return true;return false},
    txtf(){const n=(this.kids||[]).filter(k=>k.fol).length;return n<2?'Find Hugh and Ollie in the burning rows · '+n+'/2 found':'Get the boys to the car · Hugh '+Math.round(this.kids[0].hp)+'% · Ollie '+Math.round(this.kids[1].hp)+'%'},
    done(){M.ref=this.car;for(const k of this.kids)k.xu=a4follow;}},
   {k:'car',ref:1,txt:'Get in the car with the boys',done(){for(const k of M.a4kids||[])k.rm=true;M.a4fires=null}},
   {k:'go',...a,r:120,ref:1,car:1,txt:'Get the boys home to the Ashby Estate',enter(){M.a4F=null}},
   a2talk(a,'Ashby',[['Ashby',"My boys. Oh, my boys.",'worried'],['Ashby',"Silas's men. In my own rows. He forgets who washes his money.",'angry'],
    ['Ashby',"You're family now, Dez. Anything you need. Anything at all.",'smile'],['Dez',"(to himself) Anything except a look in the cellar."]],{enter(){for(const k of M.a4kids||[])k.rm=true;M.a4kids=null}})]}},
 /* ---------------- 30 · TILLY ---------------- */
 {n:'The Cellar',who:'Tilly',C:HD,pay:8000,g:ashbyPt,gn:'the Ashby Estate in Halden',outro:'Act 4 done',
  brief:"Margaret's cellars hold no wine. Sneak down all three levels at night and copy the ledgers. Each one takes thirty seconds. The guards carry torches and their dogs will smell Rusty if he gets close. Get caught by a dog, or set off the alarm, and it's over.",
  start(){nightFall(.98)},
  steps:()=>{const a=ashbyPt(),C=cellarF();const lv=i=>a4cellarLevel(i);return[
   a2talk(a,'Tilly',[['Tilly',"(on the radio) Margaret's asleep. Her cellars aren't. I can hear machines down there.",'worried'],['Tilly',"(on the radio) Three levels. A ledger on each one. Hold my copier on each book for thirty seconds.",''],
    ['Tilly',"(on the radio) Torches and dogs. The dogs will smell Rusty if he gets close. Keep him close and keep moving.",'worried'],['Rusty',"(quietly) Wuf."]]),
   {k:'go',x:C.x,y:C.y+C.h/2+30,r:70,txt:'Sneak to the cellar door',enter(){M.a4F=null}},
   lv(0),lv(1),lv(2),
   {k:'go',x:a.x,y:a.y,r:110,txt:'Get out to the road',enter(){M.a4F=null;toast('All three ledgers copied. Get out','#7cfc9a')}},
   a2talk(a,'Tilly',[['Tilly',"(on the radio) Dez. These aren't wine books. Every crew's money, washed here, and Silas skims every one of them.",'angry'],
    ['Tilly',"(on the radio) If the bosses ever see this, they'll turn on him. All of them.",'smirk'],['Tilly',"(on the radio) And there's a Blackwater visitor log in here. One line. 'Hold the Kiwi until the cousin comes.'",'worried'],
    ['Dez',"Monty."],['Tilly',"(on the radio) There's a ferry to Wrenhold at dawn. Fred's already on it.",'']])]}});

/* one level of Margaret's cellars: torch guards, dogs, a ledger to copy, and the stairs down */
function a4cellarLevel(i){return{k:'fn',lvl:i,enter(s){const F=cellarF();s.F=F;M.a4F=F;M.a4lvl=i;s.p=0;s.spots=0;s.copied=false;
  const L=[{x:F.x-F.w/2+40,y:F.y-F.h/2+40},{x:F.x+F.w/2-40,y:F.y-F.h/2+40},{x:F.x,y:F.y-F.h/2+40}][i],S=[{x:F.x+F.w/2-34,y:F.y-F.h/2+34},{x:F.x-F.w/2+34,y:F.y-F.h/2+34},{x:F.x+F.w/2-34,y:F.y+F.h/2-34}][i];
  s.ledger=L;s.stairs=S;M.a4ledger=L;M.a4stairs=null;M.a4copy=0;
  if(!P.car){P.x=F.x+(i===2?-F.w/2+40:0);P.y=F.y+F.h/2-24;P.vx=P.vy=0}if(typeof RUSTY!=='undefined'&&RUSTY&&!RUSTY.inCar){RUSTY.x=P.x+14;RUSTY.y=P.y+8}
  const far=(p,d)=>hyp(p.x-L.x,p.y-L.y)>d&&hyp(p.x-S.x,p.y-S.y)>60;
  const pickP=()=>{for(let k=0;k<40;k++){const q={x:F.x+R(-F.w/2+30,F.w/2-30),y:F.y+R(-F.h/2+60,F.h/2-50)};if(far(q,155))return q}return{x:F.x,y:F.y}};
  const segD=(A,B,q)=>{const vx=B.x-A.x,vy=B.y-A.y,l=vx*vx+vy*vy||1,u=clamp(((q.x-A.x)*vx+(q.y-A.y)*vy)/l,0,1);return hyp(A.x+vx*u-q.x,A.y+vy*u-q.y)};
  const pickSeg=()=>{let A,B;for(let k=0;k<60;k++){A=pickP();B=pickP();if(segD(A,B,L)>140&&segD(A,B,S)>80&&hyp(A.x-B.x,A.y-B.y)>80)break}return[A,B]};
  s.guards=[];for(let k=0;k<Math.max(1,Math.round((i===2?3:2)*Math.min(1,DIFF.eN)));k++){const[A,B]=pickSeg();s.guards.push(xTrack(mkPed(A.x,A.y,{npc:true,keep:true,st:'walk',shirt:'#2a2a22',hair:'#111',torch:1,wp:[A,B],wi:1,pause:R(0,2),alert:0,xu:patrolUpd,wi0:k})))}
  s.dogs=[];const dn=i===2?2:1;for(let k=0;k<dn;k++){const y=F.y+(k?8:-8),A={x:dn>1?(k?F.x+10:F.x-F.w/2+40):F.x-F.w/2+50,y},B={x:dn>1?(k?F.x+F.w/2-40:F.x-10):F.x+F.w/2-50,y};
   const dg=xTrack(mkPed(A.x,A.y,{npc:true,keep:true,dog:1,st:'walk',name:'Guard dog',wp:[A,B],wi:1,pause:R(0,1),xu:a4dogUpd}));s.dogs.push(dg)}
  M.a4guards=s.guards;M.a4dogs=s.dogs;s.route=22;if(P.w!==0)P.w=0;bigMsg('CELLAR LEVEL '+(i+1),i===0?'Copy the ledger. Mind the torches and the dogs':'Another ledger. More dogs','#c9a0ff',2.2)},
 tgt(){return this.copied?{x:this.stairs.x,y:this.stairs.y}:{x:this.ledger.x,y:this.ledger.y}},
 upd(s,dt){a3calm(700);const F=s.F,tp=P.car||P;
  for(const dg of s.dogs){const dR=typeof RUSTY!=='undefined'&&RUSTY&&!RUSTY.inCar?hyp(RUSTY.x-dg.x,RUSTY.y-dg.y):1e9;if(Math.min(hyp(tp.x-dg.x,tp.y-dg.y),dR)<60){say(dg,'WOOF!','#ffe08a');return'A guard dog smelled Rusty'}}
  s.route-=dt;if(s.route<=0){s.route=R(18,24);for(const g of s.guards){const A=g.wp[0],B=g.wp[1];g.wp=[B,A]}}
  for(const g of s.guards){if(g.rm)continue;const d=hyp(tp.x-g.x,tp.y-g.y);if(d>115)continue;if(d>30&&Math.abs(ad(g.a,Math.atan2(tp.y-g.y,tp.x-g.x)))>.32)continue;if(!los(g.x,g.y,tp.x,tp.y))continue;
   if(GT-(s.spotT||-99)<3)continue;s.spotT=GT;s.spots++;g.alert=2.6;say(g,'Who goes there?','#ffe08a');sfx('star');if(s.spots>=3)return'The alarm went off';toast(s.spots>=2?"Seen again! Once more and the alarm goes":'A torch caught you. Careful','#ff8a7a')}
  if(!s.copied){const still=!P.car&&hyp(P.vx||0,P.vy||0)<40;if(hyp(P.x-s.ledger.x,P.y-s.ledger.y)<28&&still){s.p+=dt;if(s.p>=30){s.copied=true;M.a4ledger=null;M.a4stairs=s.stairs;sfx('pick');toast('Ledger '+(s.lvl+1)+' copied. Head for the '+(s.lvl<2?'stairs down':'way out'),'#7cfc9a')}}M.a4copy=s.p/45}
  else if(hyp(P.x-s.stairs.x,P.y-s.stairs.y)<26)return true;return false},
 txtf(){return(this.copied?(this.lvl<2?'Get to the stairs down':'Get to the way out'):this.p>0?'Copying the ledger... '+Math.round(this.p/30*100)+'%':'Copy the ledger. Stand still at the desk')+' · level '+(this.lvl+1)+'/3 · keep Rusty away from the dogs'},
 done(){for(const g of this.guards||[])g.rm=true;for(const d of this.dogs||[])d.rm=true;M.a4guards=null;M.a4dogs=null;M.a4ledger=null;M.a4stairs=null;M.a4copy=0}}}
/* a guard dog walking its line */
function a4dogUpd(p,dt){if(p.pause>0){p.pause-=dt;p.vx=p.vy=0;return}const t=p.wp[p.wi],d=hyp(t.x-p.x,t.y-p.y);if(d<8){p.wi^=1;p.pause=R(1.6,3);return}
 const a=Math.atan2(t.y-p.y,t.x-p.x);p.a=a;p.vx=Math.cos(a)*44;p.vy=Math.sin(a)*44;p.x+=p.vx*dt;p.y+=p.vy*dt;p.ph=(p.ph||0)+44*dt*.16}
/* Tilly's camping store on the way to the pass */
function a4gearTick(){if(P.gear||P.car)return;const c=campPt();if(hyp(P.x-c.x,P.y-c.y)<50){P.gear=true;sfx('pick');toast('Warm gear on. Your hands will thank you','#7cfc9a')}}
/* the pass: ice, a broken heater, frozen hands, and a long drop off the road */
function a4snowTick(dt){if(!M.a4snow)return;const tp=P.car||P,inS=inSnowy(tp.x,tp.y);COLD.force=inS?1:null;
 if(inS&&P.car&&!P.gear)P.warm=Math.max(0,P.warm-dt*.011);
 if(P.warm<.22)return failMission("Dez's hands froze on the wheel");
 if(inS&&P.car&&!nearRoad(P.x,P.y,70)){M.a4off=(M.a4off||0)+dt;if(M.a4off>2.2){M.a4off=0;return failMission('You slid off the road')}}else M.a4off=0}
