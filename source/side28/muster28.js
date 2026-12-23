/* ================= muster28: Rusty musters the cattle at Mulga Downs =================
   Merv has a dozen head loose in the west paddock. Rusty is a kelpie, so he does the work: he runs out wide,
   gets behind the mob and brings the cattle to you. You walk ahead and lead them to the yards.
   V (or the DOG button) tells him to steady, and again to work. If he pushes too long the mob gets stirred up and bolts,
   so ease him off when the bar runs high. He only works within whistle range of you. */
(function(){
'use strict';
if(typeof SJOBS==='undefined')return;const S=SJOBS,ST=BIG24.places.find(p=>p.id==='station');if(!ST||!ST.yards||!ST.dams)return;
const YD=ST.yards,DAM=ST.dams[3];
/* the pen is the long bottom section of the painted yards, with a gate in its south rail and two wing fences to funnel them in */
const PEN={x:YD.x,y:YD.y+YD.h*.58,w:YD.w,h:YD.h*.42},GX=PEN.x+PEN.w/2,GY=PEN.y+PEN.h,GW=66;
const WING=[[GX-GW,GY,GX-GW-170,GY+190],[GX+GW,GY,GX+GW+170,GY+190]];
const HEAD=12,TIME=160,PER=150,ALL=800,WHISTLE=950,COL=['#6a3f28','#6a3f28','#2a2420','#cbb490'];
const D=(a,b)=>hyp(a.x-b.x,a.y-b.y);
function moo(x,y,v){const d=hyp(x-P.x,y-P.y);if(d<900)sfx('moa',(v||.6)*(1-d/900))}

const J={id:'muster',name:'The muster',hideContact:0,
 begin(){J.t=TIME*(DIFF.time||1);J.t0=J.t;J.stir=0;J.bolt=0;J.work=true;J.far=0;J.cows=[];J.pen=0;
  const cx=DAM[0]+620,cy=DAM[1]-60;for(let k=0,n=0;k<400&&n<HEAD;k++){const x=cx+R(-230,230),y=cy+R(-170,170);if(!onGround(x,y)||inWaterAt(x,y)||hitWorld(x,y,16)||J.cows.some(c=>hyp(c.x-x,c.y-y)<30))continue;J.cows.push({x,y,a:R(0,TAU),v:0,ph:R(0,9),col:COL[n%4],w:R(0,3),wa:R(0,TAU),bx:0,by:0,in:0});n++}
  J.head=J.cows.length;if(!RUSTY||RUSTY.rm)rustySpawn();
  bigMsg('THE MUSTER','Get out to the mob, then lead them back to the yards','#c9b8ff',3.2);
  callSay([['Merv',"They're over by the west dam. Let the dog do the running. He knows more about it than you do.",'smirk']],1)},
 clean(){J.cows=[];if(RUSTY&&!RUSTY.rm){RUSTY.xu=rustyUpd;RUSTY.task=null}},
 text(){const tm=Math.floor(J.t/60)+':'+String(Math.floor(J.t%60)).padStart(2,'0');
  const s=J.bolt>0?'They bolted! Let them settle':J.far?'Rusty can\'t hear you. Get closer to the mob':!J.work?(TOUCH?'Rusty is holding. Tap DOG to send him':'Rusty is holding. Press V to send him'):!J.lead?'Rusty is gathering the mob':D(P,{x:GX,y:GY})<560?'Stay by the gate. Rusty will put them in':'Walk to the yards. Rusty brings them to you';
  return s+' · '+J.pen+'/'+J.head+' penned · '+tm},
 target(){const m=J.mob();if(!m)return null;const d=D(P,m);if(d>WHISTLE*.8)return{x:m.x,y:m.y};return{x:GX,y:GY+250,r:44}},
 mob(){let x=0,y=0,n=0;for(const c of J.cows)if(!c.in){x+=c.x;y+=c.y;n++}return n?{x:x/n,y:y/n,n}:null},
 toggle(){J.work=!J.work;rustyBark();sfx('blip',.6);toast(J.work?'"Go round, Rusty!"':'"Steady, Rusty."','#ffc93c')},
 upd(dt){J.t-=dt;const m=J.mob();if(!m){done(true);return}if(J.t<=0){done(false);return}
  J.far=D(P,m)>WHISTLE;if(RUSTY.rm||peds.indexOf(RUSTY)<0)rustySpawn();RUSTY.xu=dogUpd;RUSTY.task=null;RUSTY.inCar=false;
  /* how stirred up they are: Rusty close in, a car, or gunfire winds them up; a breather settles them */
  const act=J.work&&!J.far&&J.bolt<=0;let press=0;for(const c of J.cows)if(!c.in){const d=D(RUSTY,c);if(d<150)press=Math.max(press,1-d/220)}
  const loud=P.car&&Math.abs(P.car.spd||0)>120&&D(P,m)<420;
  J.stir=clamp(J.stir+(act&&press?dt*.088*(.5+press)*(DIFF.eN||1):-dt*.17)+(loud?dt*.22:0)+(P.w>0&&P.flash>0&&D(P,m)<700?dt*4:0),0,1);
  if(J.bolt>0)J.bolt-=dt;else if(J.stir>=1){J.bolt=2.6;J.stir=.3;J.work=false;moo(m.x,m.y,1);for(const c of J.cows)if(!c.in){const a=Math.atan2(c.y-RUSTY.y,c.x-RUSTY.x)+R(-1.1,1.1);c.bx=Math.cos(a);c.by=Math.sin(a)}bigMsg('THEY BOLTED','Too much pressure. Steady Rusty before the bar fills','#ff8a7a',2.2);sfx('fail',.5)}
  J.lead=m.n&&J.cows.every(c=>c.in||D(c,m)<230);
  for(const c of J.cows)cowUpd(c,m,dt);
  const n=J.cows.filter(c=>c.in).length;if(n>J.pen){J.pen=n;sfx('pick',.6);if(n<J.cows.length&&n%3===0)toast(n+' in the yard','#7cfc9a')}},
 ground(){drawYard();for(const c of J.cows)if(vis(c.x,c.y,30))S.onG(c.x,c.y,()=>cow(c))},
 hud(){const s=J.stir;S.bar(J.bolt>0?'BOLTED':(s>.72?'Getting stirred up: ':'Mob is calm: ')+(J.work?(TOUCH?'DOG to steady':'V to steady'):(TOUCH?'DOG to send him':'V to send him')),s,s>.72?'#ff5a36':s>.45?'#ffc93c':'#7cfc9a');
  /* point at the mob when it is off screen and the main marker is on the yards */
  const m=J.mob();if(m&&D(P,m)<=WHISTLE*.8)edgeArrow(m.x,m.y,'#e0a070')}};

/* ---------- Rusty at work: gather the stragglers first, then get behind the mob and bring it to you ---------- */
function dogUpd(p,dt){p.bark=Math.max(0,p.bark-dt);p.wag+=dt*12;const m=J.mob();if(!m||S.cur!==J)return rustyUpd(p,dt);
 let tx,ty,sp=0,face=m;
 if(J.far){tx=P.x-Math.cos(P.a)*30;ty=P.y-Math.sin(P.a)*30;const d=hyp(tx-p.x,ty-p.y);sp=d>200?260:d>20?150:0;face=P}
 else if(!J.work||J.bolt>0){/* drop back a little and wait */let near=null,nd=1e9;for(const c of J.cows)if(!c.in){const d=D(c,p);if(d<nd){nd=d;near=c}}if(near&&nd<190){const a=Math.atan2(p.y-near.y,p.x-near.x);tx=p.x+Math.cos(a)*60;ty=p.y+Math.sin(a)*60;sp=120}}
 else{let f=null,fd=0;for(const c of J.cows)if(!c.in){const d=D(c,m);if(d>fd){fd=d;f=c}}
  const lim=95+m.n*7;let hx,hy,back;/* where the pressure should send them */
  if(fd>lim*1.7&&f){const a=Math.atan2(f.y-m.y,f.x-m.x);hx=f.x;hy=f.y;tx=f.x+Math.cos(a)*62;ty=f.y+Math.sin(a)*62;back=a}
  else{const g=goal(m),a=Math.atan2(m.y-g.y,m.x-g.x),b=Math.min(fd,lim*1.7)+66;hx=m.x;hy=m.y;tx=m.x+Math.cos(a)*b;ty=m.y+Math.sin(a)*b;back=a;
   /* he weaves side to side behind them, as a kelpie does */
   const w=Math.sin(GT*1.5)*Math.min(70,20+m.n*5);tx-=Math.sin(a)*w;ty+=Math.cos(a)*w}
  /* run round the outside, never through the middle */
  const r=hyp(tx-hx,ty-hy)+24,pa=Math.atan2(p.y-hy,p.x-hx),da=ad(pa,back),pd=hyp(p.x-hx,p.y-hy);
  if(Math.abs(da)>.6&&pd<r+260){const na=pa+Math.sign(da)*.5,rr=Math.max(r+34,Math.min(pd,r+80));tx=hx+Math.cos(na)*rr;ty=hy+Math.sin(na)*rr}
  const d=hyp(tx-p.x,ty-p.y);sp=d>120?285:d>30?170:d>8?80:0;if(Math.random()<dt*.35)p.bark=.9}
 if(sp){const a=Math.atan2(ty-p.y,tx-p.x),ox=p.x,oy=p.y;p.a+=ad(p.a,a)*Math.min(1,dt*10);const s=Math.min(sp*dt,hyp(tx-p.x,ty-p.y));p.x+=Math.cos(a)*s;p.y+=Math.sin(a)*s;p.ph+=s*.22;const h=hitWorld(p.x,p.y,5);if(h){p.x+=h.nx*h.p;p.y+=h.ny*h.p}if(inWaterAt(p.x,p.y)){p.x=ox;p.y=oy}}
 else p.a+=ad(p.a,Math.atan2(face.y-p.y,face.x-p.x))*Math.min(1,dt*5)}

/* where he takes them: to you, or once you are down by the yards, round to the mouth of the wings and then through the gate */
function goal(m){if(D(P,{x:GX,y:GY})>560)return P;const deep=m.y-GY,dx=m.x-GX,side=dx<0?-1:1;
 if(deep>-60&&deep<330&&Math.abs(dx)<GW-4+Math.max(0,deep)*.89)return{x:GX,y:GY-60};/* inside the funnel */
 if(deep<205)return{x:GX+side*(GW+260),y:GY+300};/* beside the yards: down past the end of the wing first */
 return{x:GX,y:GY+340}}
/* ---------- cattle ---------- */
function cowUpd(c,m,dt){let vx=0,vy=0;const add=(x,y,k)=>{const d=hyp(x,y)||1;vx+=x/d*k;vy+=y/d*k};
 for(const q of J.cows)if(q!==c){const dx=c.x-q.x,dy=c.y-q.y,d=hyp(dx,dy);if(d<27)add(dx||.1,dy,(27-d)*3.4)}
 if(c.in){/* mill about at the back of the pen */
  c.w-=dt;if(c.w<0){c.w=R(2,6);c.tx=PEN.x+R(24,PEN.w-24);c.ty=PEN.y+R(16,PEN.h-34)}if(c.tx!==undefined&&hyp(c.tx-c.x,c.ty-c.y)>12)add(c.tx-c.x,c.ty-c.y,26)}
 else if(J.bolt>0){add(c.bx,c.by,175)}
 else{const dr=D(c,RUSTY),dp=D(c,P);let push=0;
  if(dr<185&&!J.far){push=(185-dr)/185;add(c.x-RUSTY.x,c.y-RUSTY.y,(J.work?125:45)*(.35+push))}
  if(P.car&&dp<130+Math.abs(P.car.spd||0)*.4)add(c.x-P.x,c.y-P.y,130);else if(!P.car&&dp<40)add(c.x-P.x,c.y-P.y,50);
  if(hyp(m.x-c.x,m.y-c.y)>55)add(m.x-c.x,m.y-c.y,push?34:14);
  /* once they are in the mouth of the wings they can see the gate and keep going */
  if(c.y>GY-14&&c.y<GY+185&&Math.abs(c.x-GX)<GW+(c.y-GY)*.85&&(push||J.work))add(GX-c.x,GY-34-c.y,48);
  if(!push){c.w-=dt;if(c.w<0){c.w=R(2,6);c.wa=R(0,TAU);c.wk=Math.random()<.45}if(c.wk)add(Math.cos(c.wa),Math.sin(c.wa),13)}}
 const v=Math.min(hyp(vx,vy),J.bolt>0&&!c.in?180:92);c.v+=(v-c.v)*Math.min(1,dt*4);
 if(v>4)c.a+=ad(c.a,Math.atan2(vy,vx))*Math.min(1,dt*(c.v>50?5:3));if(c.v<3)return;
 const ox=c.x,oy=c.y,ma=v>4?Math.atan2(vy,vx):c.a;c.x+=Math.cos(ma)*c.v*dt;c.y+=Math.sin(ma)*c.v*dt;c.ph+=c.v*dt*.16;
 const h=hitWorld(c.x,c.y,11);if(h){c.x+=h.nx*h.p;c.y+=h.ny*h.p}if(inWaterAt(c.x,c.y)){c.x=ox;c.y=oy}
 if(c.in){c.x=clamp(c.x,PEN.x+15,PEN.x+PEN.w-15);c.y=clamp(c.y,PEN.y+12,PEN.y+PEN.h-14);return}
 for(const[x1,y1,x2,y2]of WING){const dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy,u=clamp(((c.x-x1)*dx+(c.y-y1)*dy)/L,0,1),px=x1+dx*u,py=y1+dy*u,d=hyp(c.x-px,c.y-py);
  if(d<12){const sd=(ox-x1)*dy-(oy-y1)*dx>0?1:-1,l=Math.sqrt(L);c.x=px+dy/l*sd*12;c.y=py-dx/l*sd*12;
   /* cattle run along a rail: down to the gate on the inside, out round the end on the outside */
   if(v>12){const k=(Math.abs(c.x-GX)<Math.abs(px-GX)?-1:1)*70*dt/l;c.x+=dx*k;c.y+=dy*k}}}
 /* in through the gate, or put back outside the nearest rail */
 if(Math.abs(c.x-GX)<GW-6&&c.y>PEN.y){if(c.y<GY-12){c.in=1;c.w=0;moo(c.x,c.y,.5)}}
 else if(c.x>YD.x-10&&c.x<YD.x+YD.w+10&&c.y>YD.y-10&&c.y<GY+10){const e=[c.x-YD.x+10,YD.x+YD.w+10-c.x,c.y-YD.y+10,GY+10-c.y],k=e.indexOf(Math.min(...e));const sl=v>12?60*dt:0;if(k===0){c.x=YD.x-10;c.y+=sl}else if(k===1){c.x=YD.x+YD.w+10;c.y+=sl}else if(k===2){c.y=YD.y-10;c.x+=c.x<GX?-sl:sl}else{c.y=GY+10;c.x+=c.x<GX?-sl:sl}}
 if(Math.random()<dt*.02)moo(c.x,c.y,.35)}
function cow(c){const s=Math.sin(c.ph*1.5)*Math.min(3.5,c.v*.08);ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.fillStyle='rgba(0,0,0,.24)';ctx.beginPath();ctx.ellipse(3,4,15,8.5,0,0,TAU);ctx.fill();
 ctx.fillStyle='#2a1c14';for(const[x,y,k]of[[8,-6,1],[8,6,-1],[-9,-6,-1],[-9,6,1]]){ctx.beginPath();ctx.ellipse(x+s*k,y,3.4,2,0,0,TAU);ctx.fill()}
 ctx.strokeStyle=c.col;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-12,0);ctx.quadraticCurveTo(-17,Math.sin(GT*2+c.ph)*3,-19,Math.sin(GT*2+c.ph)*5);ctx.stroke();
 ctx.fillStyle=c.col;ctx.beginPath();ctx.ellipse(0,0,13.5,7.6,0,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(14,0,5.4,4,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.17)';ctx.beginPath();ctx.ellipse(-2,-2.6,8,3,0,0,TAU);ctx.fill();
 ctx.fillStyle='#e8dfcc';ctx.beginPath();ctx.ellipse(17.5,0,2.2,2.6,0,0,TAU);ctx.fill();ctx.strokeStyle='#e6e0d2';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(12.5,-3.5);ctx.lineTo(14.5,-7.5);ctx.moveTo(12.5,3.5);ctx.lineTo(14.5,7.5);ctx.stroke();ctx.restore()}
function rail(x1,y1,x2,y2){const n=Math.max(1,Math.round(hyp(x2-x1,y2-y1)/42));ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x1+3,y1+5);ctx.lineTo(x2+3,y2+5);ctx.stroke();ctx.strokeStyle='#cfd4d8';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
 ctx.fillStyle='#7c858b';for(let k=0;k<=n;k++)ctx.fillRect(x1+(x2-x1)*k/n-3,y1+(y2-y1)*k/n-3,6,6)}
function drawYard(){if(!vis(GX,GY,460))return;S.onG(GX,GY,()=>{ctx.fillStyle='#a88660';ctx.fillRect(GX-GW,GY-4,GW*2,8);
  rail(PEN.x,PEN.y,PEN.x+PEN.w,PEN.y);rail(PEN.x,PEN.y,PEN.x,GY);rail(PEN.x+PEN.w,PEN.y,PEN.x+PEN.w,GY);rail(PEN.x,GY,GX-GW,GY);rail(GX+GW,GY,PEN.x+PEN.w,GY);for(const w of WING)rail(...w)})}

function done(all){const n=J.pen,left=Math.max(0,Math.floor(J.t)),pay=n*PER+(all?ALL+left*3:0),used=Math.round(J.t0-J.t);if(all&&(!S.sv.mu||used<S.sv.mu))S.sv.mu=used;if(n)S.sv.mun=(S.sv.mun||0)+1;
 P.cash+=pay;P.st.earned=(P.st.earned||0)+pay;S.end();S.save();
 if(all){bigMsg('ALL YARDED','+$'+pay.toLocaleString()+' · '+Math.floor(used/60)+':'+String(used%60).padStart(2,'0')+(S.sv.mu===used?', your best yet':''),'#7cfc9a',3.6);sfx('pass');rustyBark();callSay([['Merv',"That dog's wasted on you. Any time you want to sell him, ring me.",'smile'],['Rusty',"Woof!"]],1.2)}
 else{bigMsg("SUN'S DOWN",n?n+' of '+J.head+' penned. +$'+pay:'None in the yard. Merv keeps his money',n?'#ffc93c':'#ff5a36',3.2);sfx(n?'pick':'fail')}}
if(typeof CAST!=='undefined')CAST.Merv={...CAST.Kel,tag:'#e0a070',hair:'#cfcac0',col:'#a33b2b',hiviz:0};
S.contact({id:'muster',name:'Merv',x:YD.x+YD.w+120,y:GY+70,icon:'M',title:'Mulga Downs: Merv',look:{shirt:'#a33b2b',hair:'#cfcac0',hat:'#8a7a52',skin:'#d9a06a'},
 menu(box,sub){const b=S.busy();sub.textContent=b?b+', then come back.':"A dozen head got out by the west dam. Is that a kelpie? Send him round them and walk them back to the yards. "+(TOUCH?'The DOG button':'V')+" steadies him and sends him again. Push too hard and they bolt."+(S.sv.mu?' Your best: '+Math.floor(S.sv.mu/60)+':'+String(S.sv.mu%60).padStart(2,'0')+'.':'');
  S.item(box,'Start the muster: $'+PER+' a head, $'+ALL+' more for the lot',null,!b,()=>{closeMenu();S.start(J)})}});
/* V and the DOG button both call rustySic(): during a muster they steady him or send him round */
{const _r=rustySic;rustySic=function(){if(S.cur!==J)return _r.apply(this,arguments);if(state!=='play'||paused||menu||!P.alive)return;if(J.bolt>0){toast('Let them settle first','#ffd166');return}J.toggle()}}
S.MU=J;J.pts={GX,GY,PEN};
console.log('muster28: ready');
})();
