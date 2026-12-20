/* ================= ISLANDS, FERRIES, SURFING AND HIGHWAY SIGNS (islands13) =================
   1) State highway shields on the map and green shield signs along every numbered highway.
   2) Car ferries: Brightwater <-> Sandport, Kestrel <-> Melba Island, the Gulf Road beach <-> Gull Island,
      Roo Island Ferry Road <-> Roo Island. Drive or walk onto the marker, pay the fare, ride across.
      Each route has a ferry sailing back and forth that you can see. (The story's Wrenhold ferry is left as it is.)
   3) Little settlements on the islands: Melba Bay, Pearl Cove, Kingscote, the Cape Moreton campground, lighthouses.
   4) Surfing: surf shops in Surfside and Sandport sell three boards; four surf breaks roll in big waves you can ride.
   Built after the world, with the world seed saved and put back, so nothing else moves. */
(function(){
if(typeof HWYS==='undefined'||typeof eggsUpd!=='function'){console.warn('islands13: hooks missing');return}
const I13={signs:[],ferries:[],vill:[],lights:[],spots:[],shops:[],t:0,built:false,ride:null,err:0};window.I13=I13;
const P2=(u,v)=>PJ(...FC(u,v));
const landAt=(x,y)=>{const t=tAt(x,y);return(t&1)&&!(t&(8|16384))};
/* walk from a point on land toward the sea until the shore */
function shoreFrom(u,v,dx,dy){let[x,y]=P2(u,v);const l=hyp(dx,dy);dx/=l;dy/=l;if(!landAt(x,y)){for(let k=0;k<200&&!landAt(x,y);k++){x-=dx*20;y-=dy*20}}
 for(let k=0;k<600;k++){if(!landAt(x+dx*20,y+dy*20))return{x,y,nx:-dx,ny:-dy};x+=dx*20;y+=dy*20}return null}

/* ---------------- 1) highway shields ---------------- */
const shNum=n=>{const m=/^SH(\d+)/.exec(n||'');return m?+m[1]:0};
function shieldPath(g,x,y,s){g.beginPath();g.moveTo(x-11*s,y-10*s);g.lineTo(x+11*s,y-10*s);g.lineTo(x+11*s,y+2*s);g.quadraticCurveTo(x+10*s,y+9*s,x,y+12*s);g.quadraticCurveTo(x-10*s,y+9*s,x-11*s,y+2*s);g.closePath()}
function drawShield(g,x,y,s,n){shieldPath(g,x+1.2*s,y+1.6*s,s);g.fillStyle='rgba(0,0,0,.35)';g.fill();shieldPath(g,x,y,s);g.fillStyle='#1f6b3a';g.fill();g.lineWidth=2*s;g.strokeStyle='#f3d04a';g.stroke();
 g.fillStyle='#fff';g.font=`700 ${Math.round((n>9?10:12)*s)}px Barlow, Arial, sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(n),x,y+.5*s)}
function buildSigns(){const seen=new Map();
 for(const H of HWYS){const n=shNum(H.n);if(!n||!H.nodes||H.nodes.length<2)continue;const pts=H.nodes.map(id=>NODES[id]).filter(Boolean);let acc=0,next=1600;
  for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],L=hyp(b.x-a.x,b.y-a.y);if(!L)continue;
   while(acc+L>=next){const t=(next-acc)/L,x=lerp(a.x,b.x,t),y=lerp(a.y,b.y,t),ux=(b.x-a.x)/L,uy=(b.y-a.y)/L;next+=4200;
    if(typeof nearCity==='function'&&nearCity(x,y,250))continue;const sx=x-uy*96,sy=y+ux*96;if(!landAt(sx,sy))continue;
    I13.signs.push({x:sx,y:sy,n,name:H.n.replace(/^SH\d+\s*/,''),a:Math.atan2(uy,ux)})}acc+=L}
  /* one shield per highway number on each stretch of the overview map */
  if(!seen.has(n))seen.set(n,[]);seen.get(n).push(pts)}
 /* overview map */
 try{const g=mapCv.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);const S=MAPS;
  for(const[n,lists]of seen){for(const pts of lists){let tot=0;for(let i=1;i<pts.length;i++)tot+=hyp(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);
    const k=Math.max(1,Math.round(tot/9000));for(let q=0;q<k;q++){let want=tot*(q+.5)/k,acc=0;for(let i=1;i<pts.length;i++){const L=hyp(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);if(acc+L>=want){const t=(want-acc)/(L||1),x=lerp(pts[i-1].x,pts[i].x,t),y=lerp(pts[i-1].y,pts[i].y,t);if(!(typeof nearCity==='function'&&nearCity(x,y,600)))drawShield(g,x*S,y*S,1.15,n);break}acc+=L}}}}
  g.restore()}catch(e){console.warn('islands13 map shields',e)}}
function drawSigns(){if(cam.z<.45)return;for(const s of I13.signs){if(!vis(s.x,s.y,60))continue;
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(s.x-2+sunX*.08,s.y+sunY*.08,4,14);ctx.fillStyle='#8a8f94';ctx.fillRect(s.x-1.5,s.y-2,3,16);
 drawShield(ctx,s.x,s.y-16,1.05,s.n);if(cam.z>.8){ctx.font='600 9px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext(s.name.toUpperCase(),s.x,s.y+22,'#e9f3ec',3)}}}

/* ---------------- 2) ferries ---------------- */
const ROUTES=[
 {n:'Sandport',a:[171.6,74.6,0,-1],b:[171.6,68.6,-1,0],fare:40,wa:'BRIGHTWATER',wb:'SANDPORT'},
 {n:'Melba Island',a:[80,20,0,-1],b:[72,10.4,0,1],fare:50,wa:'KESTREL',wb:'MELBA ISLAND'},
 {n:'Gull Island',a:[105.4,37.6,1,-1],b:[113.6,27.6,-1,1],fare:50,wa:'GULF ROAD',wb:'GULL ISLAND'},
 {n:'Roo Island',a:[103,116.4,0,1],b:[103,125.4,0,-1],fare:60,wa:'MAINLAND',wb:'ROO ISLAND'},
 {n:'Gannet Bay',a:[144.4,124.4,0,1],b:[150.6,137.0,0,-1],fare:60,wa:'YARROWGATE',wb:'GANNET BAY, WRENHOLD'}];
function buildFerries(){for(const R of ROUTES){const A=shoreFrom(R.a[0],R.a[1],R.a[2],R.a[3]),B=shoreFrom(R.b[0],R.b[1],R.b[2],R.b[3]);if(!A||!B){console.warn('ferry route skipped',R.n);continue}
  const wA=nearestWater(A.x-A.nx*120,A.y-A.ny*120,700),wB=nearestWater(B.x-B.nx*120,B.y-B.ny*120,700);
  /* the pad sits a little inland from the shore */
  const pa={x:A.x+A.nx*70,y:A.y+A.ny*70},pb={x:B.x+B.nx*70,y:B.y+B.ny*70};
  I13.ferries.push({R,A,B,pa,pb,wA,wB,t:Math.random(),dir:1,hold:0})}}
function ferryUpd(dt){if(I13.amb)stepShuttle(I13.amb,dt);const tp=P.car||P,moving=P.car&&Math.abs(P.car.spd||0)>40;
 for(const F of I13.ferries){/* the ferry you can see shuttles across, resting at each end */
  const L=hyp(F.wB.x-F.wA.x,F.wB.y-F.wA.y)||1;if(F.hold>0)F.hold-=dt;else{F.t+=F.dir*dt*150/L;if(F.t>=1||F.t<=0){F.t=clamp(F.t,0,1);F.dir*=-1;F.hold=8}}
  if(CUT.on||!P.alive||!ferryOk())continue;
  let near=false;for(const[pad,end]of[[F.pa,0],[F.pb,1]]){const d=hyp(tp.x-pad.x,tp.y-pad.y);if(d<120)near=true;if(d<55&&!moving){F.wait=(F.wait||0)+dt;if(F.wait>1.3){F.wait=-3;rideFerry(F,end)}}}
  if(!near&&F.wait)F.wait=0}}
/* the ferry runs during a calm mission too, but not mid-chase, mid-race, on a clock or with cops on you */
function ferryOk(){if(heat>=2)return false;if(!M.act)return true;return !(M.timer!=null||M.tail||M.racers||M.mtrain||M.hostiles>0||M.runTo)}
function rideFerry(F,end){if(P.cash<F.R.fare){toast(`The ferry costs $${F.R.fare}`,'#ffb0a0');return}P.cash-=F.R.fare;sfx('buy');
 const from=end?F.wB:F.wA,to=end?F.wA:F.wB,dest=end?F.pa:F.pb,dShore=end?F.A:F.B;
 I13.ride={car:P.car||null,dest:{x:dest.x+dShore.nx*60,y:dest.y+dShore.ny*60},a:Math.atan2(dShore.ny,dShore.nx)};
 startCut({kind:'ferry',dur:7,from,to,dest:I13.ride.dest,title:end?F.R.wa:F.R.wb,sub:'Car ferry · $'+F.R.fare})}
function ferryArrive(){const r=I13.ride;if(!r||CUT.on)return;I13.ride=null;const c=r.car;if(c&&!c.rm&&P.car===c){c.x=r.dest.x;c.y=r.dest.y;c.a=r.a;c.vx=c.vy=0;c.spd=0;P.x=c.x;P.y=c.y}}
/* the Wrenhold story ferry: you can now see it crossing Wren Strait all day (riding it still opens with the story) */
function buildStoryFerry(){if(I13.ferries.some(F=>F.R.n==='Gannet Bay'))return;if(typeof a5ferryPts!=='function'||typeof nearestWater!=='function')return;const[a,b]=a5ferryPts();
 const wA=nearestWater(a.x,a.y+80,900),wB=nearestWater(b.x,b.y+80,900);if(!wA||!wB)return;I13.amb={wA,wB,t:.3,dir:1,hold:0}}
function stepShuttle(F,dt){const L=hyp(F.wB.x-F.wA.x,F.wB.y-F.wA.y)||1;if(F.hold>0)F.hold-=dt;else{F.t+=F.dir*dt*170/L;if(F.t>=1||F.t<=0){F.t=clamp(F.t,0,1);F.dir*=-1;F.hold=10}}}
function drawShuttle(F,sc){const x=lerp(F.wA.x,F.wB.x,F.t),y=lerp(F.wA.y,F.wB.y,F.t);if(vis(x,y,300)&&!(CUT.on&&CUT.kind==='ferry'))drawFerry(x,y,Math.atan2(F.wB.y-F.wA.y,F.wB.x-F.wA.x)+(F.dir<0?PI:0),sc)}
function drawFerries(){if(I13.amb)drawShuttle(I13.amb,.8);for(const F of I13.ferries){const x=lerp(F.wA.x,F.wB.x,F.t),y=lerp(F.wA.y,F.wB.y,F.t);if(vis(x,y,260)&&!(CUT.on&&CUT.kind==='ferry'))drawFerry(x,y,Math.atan2(F.wB.y-F.wA.y,F.wB.x-F.wA.x)+(F.dir<0?PI:0),.62)}}
function drawPads(){for(const F of I13.ferries)for(const[p,sh,lab]of[[F.pa,F.A,F.R.wb],[F.pb,F.B,F.R.wa]]){if(!vis(p.x,p.y,140))continue;
 ctx.fillStyle='#8d8f8c';ctx.save();ctx.translate(sh.x,sh.y);ctx.rotate(Math.atan2(sh.ny,sh.nx));ctx.fillRect(-150,-46,230,92);ctx.fillStyle='#6e706d';for(let k=-140;k<80;k+=24)ctx.fillRect(k,-46,2,92);ctx.fillStyle='#3b3d3c';ctx.fillRect(-152,-48,4,96);ctx.restore();
 ctx.strokeStyle=`rgba(159,208,255,${.5+.3*Math.sin(GT*4)})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y,34,0,TAU);ctx.stroke();
 if(cam.z>.6){ctx.font='600 10px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext('CAR FERRY TO '+lab,p.x,p.y-48,'#cfe9ff',3)}}}

/* ---------------- 3) island settlements ---------------- */
const VILL=[
 {n:'Melba Bay',at:[72,10.6],houses:7,shops:[['BAIT & TACKLE','#5b7f8c'],['MELBA PUB','#8c5b3c']],light:[77.6,9.6],sheds:2},
 {n:'Pearl Cove',at:[113.8,27.4],houses:4,shops:[['PEARL FARM','#d9d2c0']],light:null,sheds:3},
 {n:'Kingscote',at:[102.8,125.4],houses:9,shops:[['GENERAL STORE','#b5532f'],['ROO ISLAND PUB','#6d597a']],light:[98.4,125.6],sheds:2,sheep:1},
 {n:'Gannet Bay',at:[150.6,137.0],houses:12,shops:[['FERRY TERMINAL','#2f5d7c'],['GANNET BAY HOTEL','#7a4a3a'],['FISH & CHIPS','#c9a43a'],['SERVO','#b5532f']],light:[152.2,136.2],sheds:3,town:1},
 {n:'Cape Moreton',at:[162,50.8],houses:2,shops:[['CAMP KIOSK','#4f7a4a']],light:[160.4,49.8],tents:7}];
function addBsafe(...a){const s=sd;const b=addB(...a);sd=s;return b}
function buildVillages(){for(const V of VILL){const[cx,cy]=P2(...V.at);const out={n:V.n,x:cx,y:cy,b:[]};let placed=0;
  const spot=(r,w,h)=>{for(let k=0;k<220;k++){const a=k*2.4+V.n.length,d=60+k*9,x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d;if(d>r)break;
   if(!landAt(x,y)||!landAt(x+w,y+h)||!landAt(x-w,y-h)||!landAt(x+w,y-h)||!landAt(x-w,y+h))continue;if(!freeAt(x,y,Math.max(w,h)+16))continue;if(out.b.some(q=>Math.abs(q.x-x)<q.w/2+w+20&&Math.abs(q.y-y)<q.h/2+h+20))continue;return{x,y}}return null};
  for(const[lab,col]of V.shops){const p=spot(900,46,34);if(!p)continue;addBsafe(p.x-46,p.y-34,92,68,.06,col,'ac',lab);out.b.push({x:p.x,y:p.y,w:92,h:68});placed++}
  for(let i=0;i<V.houses;i++){const p=spot(1100,26,22);if(!p)continue;const w=46+((i*13)%14),h=40+((i*7)%10);addBsafe(p.x-w/2,p.y-h/2,w,h,.04,ROOFS.house[(i*3+V.n.length)%ROOFS.house.length],'house');out.b.push({x:p.x,y:p.y,w,h});placed++}
  for(let i=0;i<(V.sheds||0);i++){const p=spot(1200,40,26);if(!p)continue;addBsafe(p.x-40,p.y-26,80,52,.05,'#8b939a','');out.b.push({x:p.x,y:p.y,w:80,h:52});placed++}
  if(V.light){const L=shoreFrom(V.light[0],V.light[1],V.light[0]-V.at[0],V.light[1]-V.at[1]);if(L)I13.lights.push({x:L.x+L.nx*60,y:L.y+L.ny*60,n:V.n})}
  out.tents=[];for(let i=0;i<(V.tents||0);i++){const a=i*1.9,d=90+i*30;const x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d;if(landAt(x,y))out.tents.push({x,y,c:['#e76f51','#2a9d8f','#f4a261','#457b9d','#e9c46a'][i%5],a:a})}
  if(V.sheep&&typeof sheep!=='undefined'){for(let i=0;i<10;i++){const x=cx+300+Math.cos(i)*160,y=cy-200+Math.sin(i*1.7)*120;if(landAt(x,y))sheep.push({x,y,a:i,t:i*.3,down:0})}}
  I13.vill.push(out);console.log('islands13 village',V.n,placed,'buildings')}}
function drawLights(){for(const L of I13.lights){if(!vis(L.x,L.y,400))continue;const[ox,oy]=[(L.x-cam.x)*.18*.35,(L.y-cam.y)*.18*.35];
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(L.x+sunX*.9,L.y+sunY*.9,16,10,0,0,TAU);ctx.fill();
 ctx.fillStyle='#e9ecef';circ(L.x+ox*.5,L.y+oy*.5,13);ctx.fillStyle='#d7263d';circ(L.x+ox,L.y+oy,10);ctx.fillStyle='#fff7c2';circ(L.x+ox,L.y+oy,5);
 if(dark>.25){const a=GT*1.2;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,dark)*.35;const g=ctx.createRadialGradient(L.x+ox,L.y+oy,4,L.x+ox,L.y+oy,380);g.addColorStop(0,'rgba(255,245,190,.9)');g.addColorStop(1,'rgba(255,245,190,0)');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(L.x+ox,L.y+oy);ctx.arc(L.x+ox,L.y+oy,380,a-.16,a+.16);ctx.closePath();ctx.fill();ctx.restore()}
 if(cam.z>.7){ctx.font='600 10px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext(L.n.toUpperCase()+' LIGHT',L.x,L.y+28,'#fff',3)}}}
function drawVillages(){for(const V of I13.vill){if(!vis(V.x,V.y,1300))continue;for(const t of V.tents){if(!vis(t.x,t.y,20))continue;ctx.save();ctx.translate(t.x,t.y);ctx.rotate(t.a);ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(-9,-7,20,16);
  ctx.fillStyle=t.c;ctx.beginPath();ctx.moveTo(-10,-8);ctx.lineTo(10,-8);ctx.lineTo(10,8);ctx.lineTo(-10,8);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-10,0);ctx.lineTo(10,0);ctx.stroke();ctx.restore()}
  if(cam.z>.55&&vis(V.x,V.y,300)){ctx.font='700 13px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext(V.n.toUpperCase(),V.x,V.y-150,'#f4f1e8',3)}}}

/* ---------------- 4) surfing ---------------- */
const BOARDS=[{id:'foam',n:'FOAMIE',price:150,spd:240,big:.35,col:'#7cd2f0'},{id:'short',n:'SHORTBOARD',price:450,spd:330,big:.65,col:'#ff7a3d'},{id:'gun',n:'BIG-WAVE GUN',price:900,spd:380,big:1,col:'#f4f1e8'}];
const SURF={own:[],eq:null};I13.SURF=SURF;try{Object.assign(SURF,JSON.parse(localStorage.getItem('gangheat_ashlands_surf')||'{}'))}catch(e){}
const surfSave=()=>{try{localStorage.setItem('gangheat_ashlands_surf',JSON.stringify({own:SURF.own,eq:SURF.eq}))}catch(e){}};
const BREAKS=[{n:'Surfside Point',u:172,v:90,dx:1,dy:0,big:1,per:7},{n:'Sandport Back Beach',u:174,v:64,dx:1,dy:.3,big:.8,per:8},{n:'Bluewater Bay',u:38,v:110,dx:0,dy:1,big:.55,per:9},{n:'Marrin Reef',u:20,v:97,dx:-1,dy:0,big:.9,per:7.5}];
function buildSurf(){for(const B of BREAKS){const s=shoreFrom(B.u,B.v,B.dx,B.dy);if(!s)continue;I13.spots.push({...B,x:s.x,y:s.y,nx:s.nx,ny:s.ny,tx:-s.ny,ty:s.nx,W:1300,D:1300,waves:[],next:1})}
 for(const[id,u,v,dx,dy]of[['ble',172,90,1,0],['lsi',173.6,64.6,1,.3]]){const C=CBY[id];if(!C)continue;const s=shoreFrom(u,v,dx,dy);let p=null;
  for(let k=0;k<260&&s;k++){const a=k*2.4,d=200+k*10,x=s.x+s.nx*260+Math.cos(a)*d,y=s.y+s.ny*260+Math.sin(a)*d;if(landAt(x,y)&&landAt(x+70,y+50)&&landAt(x-70,y-50)&&freeAt(x,y,90)&&!circOnRoad(x,y,80)){p={x,y};break}}
  if(!p)continue;addBsafe(p.x-60,p.y-40,120,80,.06,'#2a9d8f','ac','SURF SHOP');I13.shops.push({x:p.x,y:p.y,pads:BOARDS.map((b,i)=>({b,x:p.x-56+i*56,y:p.y+86}))})}}
window.inBreakDbg=()=>{const b=inBreak(P.x,P.y);return b?{out:Math.round(b.out),along:Math.round(b.along)}:null};
const inBreak=(x,y)=>{for(const S of I13.spots){const dx=x-S.x,dy=y-S.y,along=dx*S.tx+dy*S.ty,out=-(dx*S.nx+dy*S.ny);if(Math.abs(along)<S.W/2&&out>-40&&out<S.D)return{S,along,out}}return null};
function surfShops(dt){for(const sh of I13.shops)for(const p of sh.pads){const d=hyp(P.x-p.x,P.y-p.y);if(P.car||d>26){p.t=0;continue}p.t=(p.t||0)+dt;if(p.t<1||p.t>50)continue;p.t=99;const b=p.b;
  if(SURF.own.includes(b.id)){SURF.eq=b.id;surfSave();toast(b.n+' ready. Walk into the surf at a break to paddle out','#bdf3ff')}
  else if(P.cash>=b.price){P.cash-=b.price;SURF.own.push(b.id);SURF.eq=b.id;surfSave();sfx('buy');bigMsg('NEW BOARD',b.n+' · -$'+b.price,'#7cd2f0',2.6);setTimeout(()=>{if(state==='play')toast('Surf breaks: Surfside Point, Sandport Back Beach, Bluewater Bay, Marrin Reef','#bdf3ff')},2700)}
  else toast(`The ${b.n} costs $${b.price}`,'#ffb0a0')}}
function waveUpd(dt){for(const S of I13.spots){if(hyp(S.x-cam.x,S.y-cam.y)>4000){S.waves.length=0;continue}S.next-=dt;
  if(S.next<=0){S.next=S.per*(0.85+Math.random()*.3);const h=S.big*(0.6+Math.random()*.55);S.waves.push({d:S.D,h,sp:170+120*h,ph:Math.random()*9})}
  for(const w of S.waves)w.d-=w.sp*dt;S.waves=S.waves.filter(w=>w.d>-30)}}
function surfStart(br){const b=BOARDS.find(q=>q.id===SURF.eq);I13.surf={S:br.S,b,st:'paddle',vx:0,vy:0,a:Math.atan2(-br.S.ny,-br.S.nx),score:0,ride:0,t:0};P.swim=0;toast('Paddling out on your '+b.n+'. Catch a wave as it reaches you, then ride it with left and right','#bdf3ff')}
function surfUpd(dt){const s=I13.surf,S=s.S,mi=moveIn();s.t+=dt;const bz=inBreak(P.x,P.y);
 if(!inWaterAt(P.x,P.y)){/* back on the sand */if(s.st==='ride')surfEnd(true);I13.surf=null;return}
 if(!bz){/* drifted out of the break: paddle normally */}
 const out=bz?bz.out:999;
 if(s.st==='paddle'){s.vx=lerp(s.vx,mi.x*s.b.spd*.32,Math.min(1,dt*3));s.vy=lerp(s.vy,mi.y*s.b.spd*.32,Math.min(1,dt*3));
  for(const w of S.waves){if(Math.abs(out-w.d)<34&&(mi.x*S.nx+mi.y*S.ny)>.35){const big=w.h>s.b.big+.15;if(big&&Math.random()<.6){surfWipe('That wave was too big for a '+s.b.n);return}s.st='ride';s.w=w;s.score=0;s.ride=0;sfx('whoosh',.7);break}}}
 if(s.st==='ride'){const w=s.w;if(!S.waves.includes(w)||w.d<60){surfEnd(true);s.st='paddle';return}
  const lat=(mi.x*S.tx+mi.y*S.ty);s.lat=lerp(s.lat||0,lat*s.b.spd,Math.min(1,dt*2.5));const turn=Math.abs(lat-(s.pl||0));s.pl=lat;s.score+=dt*(10+Math.abs(s.lat)*.05)*(1+w.h)+turn*4;s.ride+=dt;
  if(turn>1.6&&w.h>.8&&Math.random()<.2){surfWipe('Wipeout!');return}
  /* stay on the face of the wave */
  const tgtOut=w.d-12;const push=(out-tgtOut);s.vx=S.tx*s.lat+S.nx*(w.sp+push*2);s.vy=S.ty*s.lat+S.ny*(w.sp+push*2);if(Math.random()<.5)part(P.x-s.vx*.03,P.y-s.vy*.03,R(-30,30),R(-30,30),.5,R(2,4),'#ffffff','foam')}
 P.x+=s.vx*dt;P.y+=s.vy*dt;const sp=hyp(s.vx,s.vy);if(sp>8)s.a=Math.atan2(s.vy,s.vx);P.a=s.a;P.swim=0}
function surfEnd(ok){const s=I13.surf;if(!s||s.st!=='ride')return;const pts=Math.round(s.score);if(pts>5){const pay=Math.min(500,pts*3);P.cash+=pay;bigMsg(pts>150?'MASSIVE RIDE':pts>60?'GREAT RIDE':'NICE RIDE',pts+' points · +$'+pay,'#7cd2f0',2.4);
 const best=+(localStorage.getItem('gangheat_ashlands_surfbest')||0);if(pts>best){try{localStorage.setItem('gangheat_ashlands_surfbest',pts)}catch(e){}setTimeout(()=>{if(state==='play')toast('New best ride: '+pts+' points','#bdf3ff')},2500)}}}
function surfWipe(msg){const s=I13.surf;s.st='paddle';s.vx=s.vy=0;splash(P.x,P.y,14);sfx('splash',.9);shake=Math.max(shake,5);toast(msg,'#bdf3ff');if(typeof hurt==='function')hurt(4)}
function drawWaves(){for(const S of I13.spots){if(!vis(S.x,S.y,S.W))continue;
  /* the break: a sandy bottom shows through and foam lines roll in */
  for(const w of S.waves){const cx=S.x-S.nx*w.d,cy=S.y-S.ny*w.d,half=S.W/2,curve=60;const fx=t=>cx+S.tx*t-S.nx*curve*(1-(t/half)**2),fy=t=>cy+S.ty*t-S.ny*curve*(1-(t/half)**2);
   ctx.lineCap='round';ctx.strokeStyle=`rgba(10,70,100,${.18+.22*w.h})`;ctx.lineWidth=18+30*w.h;ctx.beginPath();for(let t=-half;t<=half;t+=60){const x=fx(t)-S.nx*14,y=fy(t)-S.ny*14;t===-half?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke();
   ctx.strokeStyle=`rgba(255,255,255,${.55+.35*Math.min(1,w.h)})`;ctx.lineWidth=5+9*w.h;ctx.beginPath();for(let t=-half;t<=half;t+=40){const x=fx(t)+Math.sin(t*.05+GT*3+w.ph)*3,y=fy(t)+Math.cos(t*.04+GT*2.6)*3;t===-half?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke();
   if(w.d<260){ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=20;ctx.beginPath();for(let t=-half;t<=half;t+=50){const x=fx(t)+S.nx*20,y=fy(t)+S.ny*20;t===-half?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}}
  ctx.lineCap='butt';if(cam.z>.6&&vis(S.x,S.y,200)){ctx.font='700 11px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext(S.n.toUpperCase()+' · SURF BREAK',S.x+S.nx*60,S.y+S.ny*60,'#bdf3ff',3)}}
 for(const sh of I13.shops)for(const p of sh.pads){if(!vis(p.x,p.y,60))continue;const own=SURF.own.includes(p.b.id);ctx.strokeStyle=own?'rgba(124,252,154,.8)':'rgba(189,243,255,.8)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(p.x,p.y,20,0,TAU);ctx.stroke();
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-.5);ctx.fillStyle=p.b.col;ctx.beginPath();ctx.ellipse(0,0,15,5,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=1;ctx.stroke();ctx.restore();
  if(cam.z>.7){ctx.font='600 9px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext(p.b.n+(own?(SURF.eq===p.b.id?' · IN USE':' · OWNED'):' · $'+p.b.price),p.x,p.y+30,'#fff',3)}}
 const s=I13.surf;if(s){ctx.save();ctx.translate(P.x,P.y);ctx.rotate(s.a);ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(2,2,17,6,0,0,TAU);ctx.fill();ctx.fillStyle=s.b.col;ctx.beginPath();ctx.ellipse(0,0,17,5.6,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(14,0);ctx.stroke();ctx.restore();
  if(s.st==='ride'){ctx.font='700 14px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext(Math.round(s.score)+' PTS',P.x,P.y-34,'#bdf3ff',3)}}}

/* ---------------- hooks ---------------- */
/* ferry routes, island villages and surf breaks on the overview map */
function mapExtras(){try{const g=mapCv.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);const S=MAPS;
 const routes=I13.ferries.map(F=>[F.wA,F.wB]);if(I13.amb)routes.push([I13.amb.wA,I13.amb.wB]);
 g.lineCap='round';for(const[a,b]of routes){g.strokeStyle='rgba(10,30,60,.55)';g.lineWidth=4;g.setLineDash([]);g.beginPath();g.moveTo(a.x*S,a.y*S);g.lineTo(b.x*S,b.y*S);g.stroke();
  g.strokeStyle='#f4f8ff';g.lineWidth=2;g.setLineDash([5,4]);g.beginPath();g.moveTo(a.x*S,a.y*S);g.lineTo(b.x*S,b.y*S);g.stroke();g.setLineDash([]);
  const mx=(a.x+b.x)/2*S,my=(a.y+b.y)/2*S;g.fillStyle='#f4f8ff';g.strokeStyle='#123';g.lineWidth=1.5;g.beginPath();g.arc(mx,my,4.5,0,TAU);g.fill();g.stroke();g.fillStyle='#123';g.fillRect(mx-2.5,my-1,5,2.5)}
 for(const V of I13.vill){const r=V.town?4.6:3.2;g.fillStyle='#fff5dc';g.strokeStyle='#3b2a1a';g.lineWidth=1.2;g.beginPath();g.arc(V.x*S,V.y*S,r,0,TAU);g.fill();g.stroke();
  g.font='600 11px Barlow, sans-serif';g.textAlign='left';g.textBaseline='middle';g.lineWidth=3;g.strokeStyle='rgba(10,25,40,.8)';g.strokeText(V.n,V.x*S+r+4,V.y*S);g.fillStyle='#fff5dc';g.fillText(V.n,V.x*S+r+4,V.y*S)}
 for(const B of I13.spots){const x=B.x*S,y=B.y*S;g.strokeStyle='#e9fbff';g.lineWidth=1.6;g.beginPath();g.moveTo(x-6,y+1);g.quadraticCurveTo(x-3,y-4,x,y+1);g.quadraticCurveTo(x+3,y-4,x+6,y+1);g.stroke()}
 g.restore()}catch(e){console.warn('islands13 map extras',e)}}
/* the story ferry to Wrenhold used to sail straight over the island to Wrenport on the south coast.
   It now crosses the strait to Gannet Bay on the north coast, on the same water as the car ferry,
   with the same story rules (open after mission 31, not during a mission). */
function storyFerryToGannet(){const F=I13.ferries.find(F=>F.R.n==='Gannet Bay');if(!F||typeof a5ferryTick!=='function'||typeof ygDockPt!=='function')return;
 const land=()=>({x:F.pb.x+F.B.nx*60,y:F.pb.y+F.B.ny*60});
 /* a second marker beside the car-ferry ring, so the two don't overlap */
 const sp=()=>({x:F.pb.x-F.B.ny*90,y:F.pb.y+F.B.nx*90});I13.storyPad=sp;
 a5ferryTick=function(dt){if(M.act||M.idx<31||CUT.on||!P.alive||P.room){M.a5fT=0;return}const a=ygDockPt(),b=sp(),tp=P.car||P;
  let at=null;if(hyp(tp.x-a.x,tp.y-a.y)<40)at=0;else if(hyp(tp.x-b.x,tp.y-b.y)<40)at=1;
  if(at===null||(P.car&&Math.abs(P.car.spd)>40)){M.a5fT=0;return}M.a5fT=(M.a5fT||0)+dt;
  if(M.a5fT>1.5){M.a5fT=0;const from=at?F.wB:F.wA,to=at?F.wA:F.wB,dest=at?nearestLand(a.x,a.y-40,200):land();if(P.car){P.car.driver=null;P.car=null}
   startCut({kind:'ferry',dur:6,from,to,dest,title:at?'YARROWGATE':'GANNET BAY',sub:at?'The ferry back to the mainland':'The Wrenhold ferry'})}};
 const back=()=>!M.act&&!JOB&&M.idx>=36&&M.idx<MIS.length&&onWren(P.x,P.y);
 const _t=objText;objText=function(){if(back())return'Take the ferry back to the mainland (stand on the marker at Gannet Bay)';return _t()};
 const _g=objTarget;objTarget=function(){if(back()){const q=sp();return{x:q.x,y:q.y,giver:1}}return _g()}}
function drawStoryPad(){if(!I13.storyPad||M.idx<31)return;const p=I13.storyPad();if(!vis(p.x,p.y,80))return;ctx.strokeStyle=`rgba(255,201,60,${.5+.3*Math.sin(GT*4)})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y,30,0,TAU);ctx.stroke();
 if(cam.z>.6){ctx.font='600 10px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext('FOOT FERRY TO YARROWGATE',p.x,p.y-44,'#ffe6a3',3)}}
function buildAll(){if(I13.built)return;I13.built=true;const s0=sd;try{buildSigns();buildFerries();buildVillages();buildSurf();buildStoryFerry();mapExtras();storyFerryToGannet()}catch(e){console.warn('islands13 build',e)}sd=s0;
 console.log('islands13: signs',I13.signs.length,'ferries',I13.ferries.length,'villages',I13.vill.length,'lights',I13.lights.length,'breaks',I13.spots.length,'surf shops',I13.shops.length)}
buildAll();
const _pu=playerUpd;playerUpd=function(dt){try{if(state==='play'&&P.alive&&!P.car&&!CUT.on){
  if(I13.surf){P.hurt=Math.max(0,P.hurt-dt);P.hitCd-=dt;P.fireCd-=dt;surfUpd(dt);if(I13.surf)return}
  else if(SURF.eq&&inWaterAt(P.x,P.y)){const bz=inBreak(P.x,P.y);if(bz){surfStart(bz);return}}}}catch(e){if(!I13.err++)console.warn('islands13 surf',e)}
 return _pu.apply(this,arguments)};
const _u=eggsUpd;eggsUpd=function(dt){_u.apply(this,arguments);try{if(state!=='play'||!P.alive)return;ferryUpd(dt);ferryArrive();waveUpd(dt);if(!P.car)surfShops(dt)}catch(e){if(!I13.err++)console.warn('islands13 upd',e)}};
const _g=eggsDrawGround;eggsDrawGround=function(){_g.apply(this,arguments);try{if(P.room)return;drawPads();drawStoryPad();drawWaves();drawVillages()}catch(e){if(!I13.err++)console.warn('islands13 draw',e)}};
const _a=eggsDrawAir;eggsDrawAir=function(){_a.apply(this,arguments);try{if(P.room)return;drawFerries();drawLights();drawSigns()}catch(e){if(!I13.err++)console.warn('islands13 air',e)}};
/* ferries and surfing also need to keep running while a ferry trip plays */
})();
