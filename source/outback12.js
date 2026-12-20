/* ================= OUTBACK LIFE AND NEW SECRETS (outback12) =================
   1) Nine new easter eggs around the Fire Coast, using the game's own secret list (EGG_LIST / eggFound),
      so they count on the pause screen, pay out and save with the game.
   2) A small Outback ecosystem: red kangaroos, emus, camels, dingoes that hunt the roos,
      wedge-tailed eagles that circle what's left, and animals that walk to the bores and dams to drink.
      Only the animals near the camera exist (at most ~26, 14 in fast mode), so it costs very little.
   Everything here uses Math.random, never the world seed, so the map, towns and missions don't move. */
(function(){
if(typeof EGG_LIST==='undefined'||typeof eggsUpd!=='function'){console.warn('outback12: egg hooks missing');return}
const NEW_EGGS=[
 {id:'banana',n:'The Big Banana',hint:'Brightwater is very proud of a piece of fruit'},
 {id:'ufo12',n:'Crop circle',hint:'Something came down in the wheat south of Longplain'},
 {id:'wreck',n:'The Rusty Maid',hint:'A ship never left a lonely beach on the west coast'},
 {id:'dino',n:'Dinosaur footprints',hint:'Big feet walked along the Kimberley shore a long time ago'},
 {id:'dropbear',n:'Drop bear',hint:'Walk under the gum trees in the eastern forest. Wear a helmet'},
 {id:'dish',n:'The Dish',hint:'Somebody near Silverback is listening to space'},
 {id:'minmin',n:'The Min Min light',hint:'Drive the Plenty Road after dark and chase the light',cash:1500},
 {id:'bottle',n:'Message in a bottle',hint:'Roo Island has a visitor who never left'},
 {id:'gaz',n:"Gaz's camp",hint:'The Gulf Road ends somewhere. Somebody lives there'}];
for(const e of NEW_EGGS)if(!EGG_LIST.some(q=>q.id===e.id))EGG_LIST.push(e);

const OB={spots:null,an:[],carc:[],eag:[],spawnT:0,hitMsg:0,koala:null,mm:null,camelMsg:0};
window.OB12=OB;OB.fn={};
const P2=(u,v)=>PJ(...FC(u,v));
const bad=t=>!(t&1)||(t&(2|8|64|128|512|8192|16384|32768));
function obFind(u,v,test,max=3600){const[x0,y0]=P2(u,v);for(let k=0;k<3000;k++){const a=k*2.399,d=Math.sqrt(k)*55;if(d>max)break;const x=x0+Math.cos(a)*d,y=y0+Math.sin(a)*d;if(test(x,y,tAt(x,y)))return{x,y}}return null}
function obCoast(u,v,dx,dy,back){let[x,y]=P2(u,v);if(!(tAt(x,y)&1))return null;for(let k=0;k<600;k++){const nx=x+dx*20,ny=y+dy*20;if(!(tAt(nx,ny)&1))return{x:x-dx*(back||0),y:y-dy*(back||0),dx,dy};x=nx;y=ny}return null}
const nodeXY=id=>({x:NODES[id].x,y:NODES[id].y});
function xroad(n){const H=(window.XROADS||[]).find(h=>h.n===n)||HWYS.find(h=>h.n===n);return H&&H.nodes&&H.nodes.length?H:null}
/* worked out once, the first time the game runs */
function obSpots(){if(OB.spots)return OB.spots;const S={};const T=f=>{try{f()}catch(e){console.warn('outback12 spot',e)}};
 T(()=>{const C=CITIES.find(c=>c.id==='chc');if(C)S.banana=freeSpot(C.x0-230,C.y0+C.h*.55,70)});
 T(()=>{S.ufo=obFind(72,103,(x,y,t)=>(t&32)&&!bad(t)&&!(tAt(x+140,y)&2)&&!(tAt(x-140,y)&2)&&!(tAt(x,y+140)&2)&&!(tAt(x,y-140)&2))});
 T(()=>{S.wreck=obCoast(24,66,-1,0,-10)});
 T(()=>{S.dino=obCoast(56,37,-.707,-.707,60)});
 T(()=>{S.koala=obFind(146,61,(x,y,t)=>(t&16)&&!bad(t)&&!(tAt(x+120,y)&2)&&!(tAt(x-120,y)&2))});
 T(()=>{const C=CITIES.find(c=>c.id==='oam');const u=C?C.cx/300:128,v=C?C.cy/300:101;S.dish=obFind(124,106,(x,y,t)=>!bad(t)&&!(t&16)&&!circOnRoad(x,y,160)&&!nearCity(x,y,500))});
 T(()=>{const H=xroad('SH9 Plenty Road');if(H){const m=nodeXY(H.nodes[Math.floor(H.nodes.length*.55)]);S.mm=m}});
 T(()=>{S.bottle=obCoast(103,125.6,0,1,30)});
 T(()=>{const H=xroad('SH12 Gulf Road');if(H){const a=nodeXY(H.nodes[H.nodes.length-1]),b=nodeXY(H.nodes[H.nodes.length-2]),l=hyp(a.x-b.x,a.y-b.y)||1;S.gaz={x:a.x+(a.y-b.y)/l*120+(a.x-b.x)/l*40,y:a.y-(a.x-b.x)/l*120+(a.y-b.y)/l*40,ux:(a.x-b.x)/l,uy:(a.y-b.y)/l}}});
 for(const k in S)if(S[k])S[k].built=false;OB.spots=S;console.log('outback12 spots',Object.keys(S).filter(k=>S[k]).join(','));return S}
window.obSpots=obSpots;
function obBuild(S){
 for(const[k,w,h,col]of[['banana',70,44,'#b9b2a4'],['dish',56,56,'#cfd4d8']]){const s=S[k];if(s&&!s.built&&hyp(s.x-cam.x,s.y-cam.y)<2600){s.built=true;addB(s.x-w/2,s.y-h/2,w,h,.025,col,'')}}}

/* ---------------- secrets: update ---------------- */
const lean=(x,y,hf)=>[(x-cam.x)*hf*.35,(y-cam.y)*hf*.35];
function eggs12(dt,S){const near=(s,r)=>s&&hyp(s.x-P.x,s.y-P.y)<r,onFoot=!P.car;
 if(near(S.banana,150))eggFound('banana');
 if(near(S.ufo,170)){if(!EGG.found.has('ufo12'))setTimeout(()=>{if(state==='play')toast("Somebody's going to need a tow truck. A very big one.",'#b8ffb0')},3600);eggFound('ufo12')}
 if(near(S.wreck,160)){if(!EGG.found.has('wreck'))setTimeout(()=>{if(state==='play')toast('The Rusty Maid ran aground in 1962. The captain blamed the GPS. There was no GPS.','#d8e8f0')},3600);eggFound('wreck')}
 if(near(S.dino,150))eggFound('dino');
 if(near(S.dish,170))eggFound('dish');
 if(S.gaz&&near(S.gaz,150)){const had=EGG.found.has('bottle');if(!EGG.found.has('gaz'))setTimeout(()=>{if(state==='play')toast(had?"Gaz reads the note from the bottle. \"Knew it was him. Still owes me an esky.\"":"Gaz waves from his chair. \"End of the road, mate. Grab a seat.\"",'#ffd9a0')},3600);eggFound('gaz')}
 if(S.bottle&&near(S.bottle,90)){if(!EGG.found.has('bottle'))setTimeout(()=>{if(state==='play')toast("The note says: \"Day 41 on Roo Island. Out of pies. Tell Gaz at the end of the Gulf Road I'm sorry about his esky.\"",'#cfe9ff')},3600);eggFound('bottle')}
 /* drop bear: walk under the gum tree */
 const K=S.koala;if(K){if(!OB.koala)OB.koala={st:'tree',t:0,x:K.x,y:K.y};const k=OB.koala;k.t+=dt;
  if(k.st==='tree'&&onFoot&&!P.room&&near(K,110)&&k.t>4){k.st='fall';k.t=0;k.fx=P.x+R(-14,14);k.fy=P.y+R(-14,14);sfx('whoosh')}
  else if(k.st==='fall'&&k.t>.55){k.st='ground';k.t=0;k.x=k.fx;k.y=k.fy;shake=Math.max(shake,7);sfx('punch',.7);for(let i=0;i<10;i++)part(k.x+R(-10,10),k.y+R(-8,8),R(-60,60),R(-50,40),R(.3,.6),R(2,3.4),'#8c8478','dust');
   bigMsg('DROP BEAR!','It was just a koala. It wanted a hug.','#c9b8ff',2.4)}
  else if(k.st==='ground'){if(k.t>2.5)eggFound('dropbear');if(k.t>7){k.st='climb';k.t=0}}
  else if(k.st==='climb'){k.x=lerp(k.x,K.x,Math.min(1,dt*1.5));k.y=lerp(k.y,K.y,Math.min(1,dt*1.5));if(hyp(k.x-K.x,k.y-K.y)<6){k.st='tree';k.t=0;k.x=K.x;k.y=K.y}}}
 /* Min Min light: only at night, it drifts away until you corner it */
 const M0=S.mm;if(M0){const night=dark>.35;let L=OB.mm;
  if(night&&!L&&hyp(M0.x-P.x,M0.y-P.y)<2600)L=OB.mm={x:M0.x+R(-500,500),y:M0.y+R(-500,500),t:0,ph:R(0,9),tire:0,gone:0};
  if(L){L.t+=dt;const d=hyp(L.x-P.x,L.y-P.y);
   if(L.gone){L.gone+=dt;if(L.gone>1.2)OB.mm=null}
   else if(!night||d>3600)OB.mm=null;
   else{L.tire=Math.min(1,L.tire+dt/45);const flee=d<900?(1-d/900)*(P.car?260:150)*(1-L.tire*.7):0,a=Math.atan2(L.y-P.y,L.x-P.x)+Math.sin(L.t*.7+L.ph)*.9;
    let vx=Math.cos(a)*flee+Math.cos(L.t*.4+L.ph)*30,vy=Math.sin(a)*flee+Math.sin(L.t*.53)*30;const hx=M0.x-L.x,hy=M0.y-L.y,hd=hyp(hx,hy);if(hd>1400){vx+=hx/hd*160;vy+=hy/hd*160}
    L.x+=vx*dt;L.y+=vy*dt;
    if(d<(EGG.found.has('minmin')?320:170)){L.gone=.01;sfx('whoosh',.6);if(!EGG.found.has('minmin')){eggFound('minmin');setTimeout(()=>{if(state==='play')toast('The Min Min light winked out. Nobody back in town will believe you.','#fff6c0')},3600)}}}}}}

/* ---------------- secrets: drawing ---------------- */
function sign(x,y,lines,col){if(!vis(x,y,120)||cam.z<.55)return;ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x-28+sunX*.06,y-4+sunY*.06,56,8);ctx.fillStyle='#5b4330';ctx.fillRect(x-24,y-2,3,6);ctx.fillRect(x+21,y-2,3,6);ctx.fillStyle=col||'#e9e1c9';ctx.fillRect(x-30,y-14,60,13);
 ctx.font='600 9px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';lines.forEach((l,i)=>otext(l,x,y-28-(lines.length-1-i)*12,'#fff',3))}
function eggsGround12(S){
 const U=S.ufo;if(U&&vis(U.x,U.y,260)){ctx.save();ctx.translate(U.x,U.y);
  ctx.strokeStyle='rgba(246,230,168,.55)';for(const[r,w]of[[210,22],[150,14],[96,10]]){ctx.lineWidth=w;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.stroke()}
  ctx.fillStyle='rgba(246,230,168,.45)';circ(0,0,44);for(let i=0;i<6;i++){const a=i/6*TAU;circ(Math.cos(a)*150,Math.sin(a)*150,16)}
  ctx.strokeStyle='rgba(50,40,30,.35)';ctx.lineWidth=26;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-330,-210);ctx.lineTo(-40,-26);ctx.stroke();ctx.lineCap='butt';
  ctx.rotate(-.55);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(6,8,40,22,0,0,TAU);ctx.fill();
  const g=ctx.createLinearGradient(0,-22,0,22);g.addColorStop(0,'#e7edf2');g.addColorStop(.6,'#8d98a3');g.addColorStop(1,'#59636c');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,40,22,0,0,TAU);ctx.fill();
  ctx.fillStyle='rgba(150,230,255,.75)';ctx.beginPath();ctx.ellipse(-4,-4,15,10,0,0,TAU);ctx.fill();
  for(let i=0;i<8;i++){const a=i/8*TAU,on=Math.sin(GT*5+i)>0;ctx.fillStyle=on?'#7dff7a':'#2c5a2a';circ(Math.cos(a)*33,Math.sin(a)*17,2.4)}
  ctx.restore();if(Math.random()<.08)part(U.x+R(-10,10),U.y+R(-6,6),R(-8,8),R(-30,-10),R(1.4,2.2),R(6,10),'#6c6a66','smoke')}
 const W=S.wreck;if(W&&vis(W.x,W.y,200)){ctx.save();ctx.translate(W.x,W.y);ctx.rotate(Math.atan2(W.dy,W.dx)+1.1);
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(8,8,92,26,0,0,TAU);ctx.fill();
  const g=ctx.createLinearGradient(0,-24,0,24);g.addColorStop(0,'#9a5a36');g.addColorStop(.5,'#6b3a22');g.addColorStop(1,'#4a2818');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-90,-14);ctx.lineTo(-10,-22);ctx.lineTo(-4,22);ctx.lineTo(-86,16);ctx.quadraticCurveTo(-100,0,-90,-14);ctx.fill();
  ctx.save();ctx.translate(14,6);ctx.rotate(.22);ctx.beginPath();ctx.moveTo(0,-22);ctx.lineTo(66,-14);ctx.quadraticCurveTo(92,0,66,14);ctx.lineTo(4,22);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#3a2014';ctx.lineWidth=3;for(let i=12;i<64;i+=12){ctx.beginPath();ctx.moveTo(i,-14);ctx.lineTo(i,14);ctx.stroke()}ctx.restore();
  ctx.fillStyle='#b8752e';for(let i=0;i<9;i++)circ(-80+i*9,((i*7)%11)-5,2.5);ctx.fillStyle='#3a2014';ctx.fillRect(-60,-6,22,12);ctx.fillStyle='#d9d2c0';ctx.font='700 7px Barlow, sans-serif';ctx.textAlign='center';
  ctx.restore();if(cam.z>.7){ctx.font='600 10px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext('THE RUSTY MAID · 1962',W.x,W.y-48,'#e8dccb',3)}
  if(Math.random()<.04)part(W.x+R(-60,60),W.y+R(-20,20),0,0,.9,6,'#fff','ripple')}
 const D=S.dino;if(D&&vis(D.x,D.y,260)){ctx.save();ctx.translate(D.x,D.y);ctx.rotate(Math.atan2(D.dy,D.dx));
  ctx.fillStyle='#8f7b63';ctx.beginPath();ctx.moveTo(-170,-30);ctx.lineTo(-60,-64);ctx.lineTo(90,-52);ctx.lineTo(170,-6);ctx.lineTo(120,52);ctx.lineTo(-40,60);ctx.lineTo(-160,30);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(60,48,36,.5)';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#a28c70';ctx.beginPath();ctx.moveTo(-120,-20);ctx.lineTo(-20,-44);ctx.lineTo(80,-30);ctx.lineTo(40,20);ctx.lineTo(-90,24);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(70,56,42,.35)';ctx.lineWidth=1.5;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(-150+i*50,-40+((i*17)%30));ctx.lineTo(-120+i*50,-10+((i*11)%30));ctx.stroke()}
  ctx.fillStyle='rgba(52,40,30,.8)';for(let i=0;i<7;i++){const x=-130+i*42,y=(i%2?18:-18);ctx.save();ctx.translate(x,y);
   ctx.beginPath();ctx.ellipse(0,0,8,6.5,0,0,TAU);ctx.fill();for(const a of[-.6,0,.6]){ctx.save();ctx.rotate(a);ctx.beginPath();ctx.moveTo(4,-3);ctx.lineTo(22,0);ctx.lineTo(4,3);ctx.closePath();ctx.fill();ctx.restore()}ctx.restore()}
  ctx.restore();if(cam.z>.7){ctx.font='600 10px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext('130 MILLION YEARS OLD · PLEASE DO NOT STAND IN THEM',D.x,D.y-74,'#f0e6d6',3)}}
 const B=S.bottle;if(B&&!EGG.found.has('bottle')&&vis(B.x,B.y,40)){ctx.save();ctx.translate(B.x,B.y);ctx.rotate(.6);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(1.5,1.5,8,3,0,0,TAU);ctx.fill();
  ctx.fillStyle='rgba(60,150,90,.9)';ctx.beginPath();ctx.ellipse(0,0,7,3,0,0,TAU);ctx.fill();ctx.fillRect(6,-1.2,5,2.4);ctx.fillStyle='#c9a46a';ctx.fillRect(10,-1.2,2,2.4);
  const gl=.5+.5*Math.sin(GT*3);ctx.fillStyle=`rgba(255,255,255,${gl})`;circ(-2,-1,1.4);ctx.restore()}
 const G=S.gaz;if(G&&vis(G.x,G.y,160)){const x=G.x,y=G.y;
  ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+4,y+4,40,22,0,0,TAU);ctx.fill();
  ctx.fillStyle='#3d6b4a';ctx.fillRect(x-36,y-14,30,12);ctx.fillStyle='#2f5539';ctx.fillRect(x-36,y-14,8,12);
  ctx.fillStyle='#6a6662';circ(x+14,y+8,11);ctx.fillStyle='#2b2622';circ(x+14,y+8,8);
  const fl=dark>.3?1:.4;ctx.fillStyle=`rgba(255,150,40,${.8*fl})`;circ(x+14,y+8,4+Math.sin(GT*9)*1.2);ctx.fillStyle=`rgba(255,230,120,${.9*fl})`;circ(x+14,y+8,2);
  if(dark>.3){const rg=ctx.createRadialGradient(x+14,y+8,2,x+14,y+8,90);rg.addColorStop(0,'rgba(255,160,60,.28)');rg.addColorStop(1,'rgba(255,160,60,0)');ctx.fillStyle=rg;circ(x+14,y+8,90)}
  ctx.fillStyle='#2f6fd1';ctx.fillRect(x-8,y+10,14,10);ctx.fillStyle='#f4f4f4';ctx.fillRect(x-8,y+10,14,3);
  ctx.fillStyle='#3b4f8a';ctx.fillRect(x-4,y-8,10,9);ctx.fillStyle='#1d2a4c';ctx.fillRect(x-4,y-8,10,3);
  if(Math.random()<.04)part(x+14,y+6,R(-6,6),R(-26,-12),R(1.5,2.4),R(4,7),'#8d8780','smoke');
  sign(G.x+G.ux*-60,G.y+G.uy*-60,['END OF THE ROAD','GAZ LIVES HERE · NO VISITORS (VISITORS WELCOME)'])}}
function eggsAir12(S){
 const Bn=S.banana;if(Bn&&vis(Bn.x,Bn.y,180)){const[ox,oy]=lean(Bn.x,Bn.y,.12);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(Bn.x+sunX*.6,Bn.y+sunY*.6,66,22,-.2,0,TAU);ctx.fill();
  ctx.save();ctx.translate(Bn.x+ox,Bn.y+oy-6);ctx.rotate(-.2);ctx.scale(1.3,1.3);const g=ctx.createLinearGradient(0,-26,0,16);g.addColorStop(0,'#fff27a');g.addColorStop(.55,'#f2cf2a');g.addColorStop(1,'#b8901a');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-54,-10);ctx.quadraticCurveTo(0,22,54,-14);ctx.quadraticCurveTo(60,-4,50,6);ctx.quadraticCurveTo(0,52,-50,10);ctx.quadraticCurveTo(-62,0,-54,-10);ctx.fill();ctx.fillStyle='rgba(255,255,200,.45)';ctx.beginPath();ctx.moveTo(-44,-6);ctx.quadraticCurveTo(0,20,44,-10);ctx.quadraticCurveTo(0,28,-44,-2);ctx.fill();
  ctx.strokeStyle='rgba(150,110,20,.6)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-46,0);ctx.quadraticCurveTo(0,30,48,-3);ctx.stroke();
  ctx.fillStyle='#5a4220';ctx.save();ctx.translate(55,-12);ctx.rotate(-.5);ctx.fillRect(-2,-4,12,7);ctx.restore();ctx.fillStyle='#2b2016';circ(-56,0,4);ctx.restore();
  if(cam.z>.7){ctx.font='600 11px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext('BRIGHTWATER · THE BIG BANANA',Bn.x,Bn.y+44,'#fff',3)}}
 const Ds=S.dish;if(Ds&&vis(Ds.x,Ds.y,220)){const[ox,oy]=lean(Ds.x,Ds.y,.16),a=GT*.05,sq=.72+.18*Math.sin(GT*.13);ctx.fillStyle='rgba(0,0,0,.14)';ctx.beginPath();ctx.ellipse(Ds.x+sunX*.9,Ds.y+sunY*.9,76*sq,76,a,0,TAU);ctx.fill();
  ctx.save();ctx.translate(Ds.x+ox,Ds.y+oy-10);ctx.rotate(a);const g=ctx.createRadialGradient(-14,-14,6,0,0,80);g.addColorStop(0,'#ffffff');g.addColorStop(.7,'#dfe4e8');g.addColorStop(1,'#a9b2b9');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,78*sq,78,0,0,TAU);ctx.fill();
  ctx.strokeStyle='#8b959d';ctx.lineWidth=2;for(const r of[.35,.7]){ctx.beginPath();ctx.ellipse(0,0,78*sq*r,78*r,0,0,TAU);ctx.stroke()}for(let i=0;i<8;i++){const b=i/8*TAU;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(b)*78*sq,Math.sin(b)*78);ctx.stroke()}
  ctx.strokeStyle='#5e676e';ctx.lineWidth=3;for(const b of[0,2.1,4.2]){ctx.beginPath();ctx.moveTo(Math.cos(b)*60*sq,Math.sin(b)*60);ctx.lineTo(-10,-14);ctx.stroke()}ctx.fillStyle='#4c545a';circ(-10,-14,6);
  ctx.fillStyle=(dark>.3&&Math.sin(GT*3)>0)?'#ff3b3b':'#6b2222';circ(-10,-14,2.4);ctx.restore();
  if(cam.z>.7){ctx.font='600 11px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext('THE DISH · STILL LISTENING',Ds.x,Ds.y+96,'#fff',3)}}
 const K=S.koala;if(K&&vis(K.x,K.y,140)){const[ox,oy]=lean(K.x,K.y,.14);ctx.fillStyle='rgba(0,0,0,.22)';circ(K.x+sunX*.5,K.y+sunY*.5,44);
  ctx.fillStyle='#4c6a3a';circ(K.x+ox,K.y+oy,46);ctx.fillStyle='#5f7f47';circ(K.x+ox-10,K.y+oy-12,30);ctx.fillStyle='#7d9a5c';circ(K.x+ox-16,K.y+oy-18,14);
  sign(K.x+70,K.y+56,['DROP BEARS ACTIVE','WEAR A HELMET'],'#f2d64b');
  const k=OB.koala;if(k){let x,y,s=1;if(k.st==='tree'){x=K.x+ox+12;y=K.y+oy+4}else if(k.st==='fall'){const f=Math.min(1,k.t/.55);x=lerp(K.x+ox+12,k.fx,f);y=lerp(K.y+oy+4,k.fy,f)-Math.sin(f*PI)*24;s=1.3-f*.3}else{x=k.x;y=k.y}
   if(k.st!=='tree'){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x+2,y+3,8,5,0,0,TAU);ctx.fill()}
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#8f9397';circ(0,0,7);ctx.fillStyle='#a7abaf';circ(0,-6,5.5);ctx.fillStyle='#cfd2d4';circ(-5,-10,3);circ(5,-10,3);ctx.fillStyle='#2b2b2b';ctx.beginPath();ctx.ellipse(0,-5,1.8,2.4,0,0,TAU);ctx.fill();ctx.restore()}}
 const L=OB.mm;if(L&&vis(L.x,L.y,120)){const f=L.gone?Math.max(0,1-L.gone/1.2):Math.min(1,L.t/2),p=.8+.2*Math.sin(GT*6+L.ph),h=18+Math.sin(GT*1.3)*6;
  ctx.save();ctx.globalCompositeOperation='lighter';const rg=ctx.createRadialGradient(L.x,L.y-h,1,L.x,L.y-h,70*p);rg.addColorStop(0,`rgba(255,250,210,${.95*f})`);rg.addColorStop(.2,`rgba(255,236,150,${.45*f})`);rg.addColorStop(1,'rgba(255,220,120,0)');ctx.fillStyle=rg;circ(L.x,L.y-h,70*p);
  ctx.fillStyle=`rgba(255,240,180,${.18*f})`;ctx.beginPath();ctx.ellipse(L.x,L.y,30,12,0,0,TAU);ctx.fill();ctx.restore()}}

/* ================= OUTBACK ECOSYSTEM ================= */
const SP={roo:{r:7,walk:70,run:330,scare:300,scareCar:460,body:'#b5653a'},emu:{r:7,walk:55,run:270,scare:260,scareCar:380,body:'#5a4c40'},
 camel:{r:13,walk:34,run:110,scare:120,scareCar:200,body:'#c49a5c'},dingo:{r:6,walk:75,run:300,scare:220,scareCar:320,body:'#c98a3e'}};
function obOK(x,y){const t=tAt(x,y);if(bad(t)||(t&4096))return false;if(typeof inVolc==='function'&&inVolc(x,y,1.7))return false;
 if(typeof SALTF!=='undefined'){const dx=x-SALTF.x,dy=y-SALTF.y,c=Math.cos(-SALTF.rot),s=Math.sin(-SALTF.rot),u=(dx*c-dy*s)/SALTF.rx,v=(dx*s+dy*c)/SALTF.ry;if(u*u+v*v<1.1)return false}
 return true}
const dry=(x,y)=>typeof bioA==='function'?bioA(x,y):.5;
function obSpawn(vr){const a=Math.random()*TAU,r=R(vr*.75,vr+500),x=cam.x+Math.cos(a)*r,y=cam.y+Math.sin(a)*r;if(!obOK(x,y))return;const A=dry(x,y);if(A<.52)return;
 const q=Math.random();let k,n;if(A>.72&&q<.22){k='camel';n=RI(2,4)}else if(q<.34){k='dingo';n=RI(1,2)}else if(q<.58){k='emu';n=RI(2,4)}else{k='roo';n=RI(3,6)}
 const cap=GFX&&GFX.lite?14:26;for(let i=0;i<n&&OB.an.length<cap;i++){const px=x+R(-90,90),py=y+R(-90,90);if(!obOK(px,py))continue;
  OB.an.push({k,x:px,y:py,a:R(0,TAU),st:'graze',t:R(0,4),ph:R(0,9),thirst:R(0,240),tgt:null,sp:SP[k],hop:0,eat:0})}}
function obNearWater(x,y){let best=null,bd=2400;for(const w of(typeof D11_WATER!=='undefined'?D11_WATER:[])){const d=hyp(w.x-x,w.y-y);if(d<bd){bd=d;best=w}}return best}
function obKill(a,how){const i=OB.an.indexOf(a);if(i>=0)OB.an.splice(i,1);OB.carc.push({x:a.x,y:a.y,a:a.a,k:a.k,t:0,max:how==='car'?60:110});if(OB.carc.length>8)OB.carc.shift()}
function obUpd(dt){if(state!=='play'||!P.alive||P.room||(typeof VEGG!=='undefined'&&VEGG.in)){return}
 const vr=viewR?viewR():1200;OB.spawnT-=dt;if(OB.spawnT<=0){OB.spawnT=.6;if(dry(cam.x,cam.y)>.45)obSpawn(vr)}
 const car=P.car,cs=car?hyp(car.vx||0,car.vy||0):0;
 for(let i=OB.an.length-1;i>=0;i--){const a=OB.an[i],S=a.sp;const dP=hyp(a.x-P.x,a.y-P.y);if(dP>vr+1100){OB.an.splice(i,1);continue}
  a.t-=dt;a.ph+=dt*(a.st==='run'?11:a.st==='walk'?5:1);a.thirst+=dt;
  /* scared of you */
  const sr=car&&cs>40?S.scareCar:S.scare;if(dP<sr&&a.st!=='eat'){a.st='run';a.t=R(1.4,2.6);const away=Math.atan2(a.y-P.y,a.x-P.x);a.a+=ad(a.a,away+R(-.5,.5))*Math.min(1,dt*6)}
  else if(a.k==='roo'){let dg=null;for(const b of OB.an)if(b.k==='dingo'&&b.st==='run'&&Math.abs(b.x-a.x)<320&&hyp(b.x-a.x,b.y-a.y)<320){dg=b;break}if(dg){a.st='run';a.t=1.5;const away=Math.atan2(a.y-dg.y,a.x-dg.x);a.a+=ad(a.a,away)*Math.min(1,dt*4)}}
  if(a.k==='dingo'&&a.st!=='run'&&a.st!=='eat'&&dP>260){if(!a.prey||!OB.an.includes(a.prey)){a.prey=null;if(Math.random()<dt*.15){let best=null,bd=650;for(const b of OB.an)if(b.k==='roo'){const d=hyp(b.x-a.x,b.y-a.y);if(d<bd){bd=d;best=b}}if(best){a.prey=best;a.st='hunt';a.t=R(7,11)}}}}
  if(a.st==='hunt'){const b=a.prey;if(!b||!OB.an.includes(b)||a.t<=0){a.st='walk';a.prey=null;a.t=R(2,4)}else{const d=hyp(b.x-a.x,b.y-a.y);a.a+=ad(a.a,Math.atan2(b.y-a.y,b.x-a.x))*Math.min(1,dt*5);if(d<14){obKill(b,'dingo');a.st='eat';a.t=R(10,16);a.prey=null}}}
  if(a.st==='eat'&&(a.t<=0||dP<200)){a.st='run';a.t=1.5}
  if(a.t<=0&&a.st!=='hunt'){
   if(a.thirst>200&&!a.tgt){const w=obNearWater(a.x,a.y);if(w)a.tgt={x:w.x+R(-40,40),y:w.y+R(-40,40),drink:1}}
   if(a.tgt){const d=hyp(a.tgt.x-a.x,a.tgt.y-a.y);if(d<30){a.st='graze';a.t=R(6,10);a.thirst=0;a.tgt=null}else{a.st='walk';a.t=R(2,3);a.a=Math.atan2(a.tgt.y-a.y,a.tgt.x-a.x)}}
   else if(a.st==='graze'){a.st='walk';a.t=R(1.5,4);a.a+=R(-1.2,1.2)}else{a.st='graze';a.t=R(2,6)}}
  const v=a.st==='run'?S.run:a.st==='hunt'?S.run*.95:a.st==='walk'?S.walk:0;
  if(a.k==='roo'&&v>0){a.hop=Math.abs(Math.sin(a.ph))}else a.hop*=.8;
  if(v>0){const nx=a.x+Math.cos(a.a)*v*dt,ny=a.y+Math.sin(a.a)*v*dt;if(obOK(nx,ny)||(tAt(nx,ny)&2)){a.x=nx;a.y=ny}else{a.a+=PI*.7+R(-.4,.4);if(a.st==='walk')a.tgt=null}}
  /* a car hitting the wildlife */
  if(car&&cs>120&&dP<S.r+18&&!(TY[car.t]&&TY[car.t].fly&&(car.alt||0)>.02)){if(a.k==='camel'){car.vx*=-.25;car.vy*=-.25;shake=Math.max(shake,9);sfx('punch',.8);a.st='run';a.t=2;a.a=Math.atan2(a.y-P.y,a.x-P.x);
    if(GT-OB.camelMsg>30){OB.camelMsg=GT;toast('You hit a camel. The camel is fine. Your car is not so sure.','#ffd9a0')}if(car.hp!==undefined)car.hp=Math.max(1,car.hp-8)}
   else{shake=Math.max(shake,4);sfx('punch',.5);for(let k=0;k<8;k++)part(a.x+R(-6,6),a.y+R(-6,6),R(-80,80),R(-80,80),R(.3,.6),R(2,3.5),'#7a5a3a','dust');obKill(a,'car');
    if(GT-OB.hitMsg>60){OB.hitMsg=GT;toast(a.k==='roo'?'Roo strike! Watch the road out here.':'You hit an emu. It looked very surprised.','#ffd9a0')}if(car.hp!==undefined)car.hp=Math.max(1,car.hp-3)}}}
 for(let i=OB.carc.length-1;i>=0;i--){const c=OB.carc[i];c.t+=dt;if(c.t>c.max||hyp(c.x-cam.x,c.y-cam.y)>vr+2400)OB.carc.splice(i,1)}
 /* wedge-tailed eagles circle what's left, or just ride the hot air */
 const cap=dry(cam.x,cam.y)>.5?(OB.carc.length?3:1):0;
 if(OB.eag.length<cap&&Math.random()<dt*.3){const c=OB.carc.length?OB.carc[RI(0,OB.carc.length-1)]:null,cx=c?c.x:cam.x+R(-500,500),cy=c?c.y:cam.y+R(-400,400);OB.eag.push({cx,cy,c,r:R(90,170),a:R(0,TAU),w:R(.35,.6)*(Math.random()<.5?1:-1),alt:1,t:0,land:0})}
 for(let i=OB.eag.length-1;i>=0;i--){const e=OB.eag[i];e.t+=dt;if(e.c&&!OB.carc.includes(e.c))e.c=null;
  if(e.c&&e.t>12&&!e.land&&hyp(P.x-e.c.x,P.y-e.c.y)>380)e.land=1;if(e.land&&hyp(P.x-e.cx,P.y-e.cy)<300)e.land=0;
  e.alt=lerp(e.alt,e.land?0:1,Math.min(1,dt*.8));e.r=lerp(e.r,e.land?14:e.r,Math.min(1,dt*.5));e.a+=e.w*dt*(e.land?.1:1);
  if(e.t>60||hyp(e.cx-cam.x,e.cy-cam.y)>vr+1500)OB.eag.splice(i,1)}}

/* ---------------- ecosystem: drawing ---------------- */
function drawAn(a){if(!vis(a.x,a.y,30))return;const h=a.hop*7;ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(a.x+2+h*.4,a.y+3+h*.6,a.sp.r*1.7,a.sp.r*1.05,a.a,0,TAU);ctx.fill();
 ctx.save();ctx.translate(a.x,a.y-h);ctx.rotate(a.a);const s=(a.k==='camel'?1.1:1.35)+a.hop*.1;ctx.scale(s,s);
 if(a.k==='roo'){ctx.strokeStyle='#8e4c2a';ctx.lineWidth=2.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-5,0);ctx.quadraticCurveTo(-12,Math.sin(a.ph)*2,-17,0);ctx.stroke();
  ctx.fillStyle='#9c5a3c';ctx.beginPath();ctx.ellipse(0,0,7,4.2,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(45,22,12,.55)';ctx.lineWidth=.9;ctx.stroke();ctx.fillStyle='#e3bc98';ctx.beginPath();ctx.ellipse(1,0,4,2.4,0,0,TAU);ctx.fill();
  ctx.fillStyle='#a75a32';ctx.beginPath();ctx.ellipse(8,0,3.4,2.4,0,0,TAU);ctx.fill();ctx.fillStyle='#8e4c2a';ctx.beginPath();ctx.ellipse(6.5,-2.4,1.8,1,-.6,0,TAU);ctx.ellipse(6.5,2.4,1.8,1,.6,0,TAU);ctx.fill();ctx.fillStyle='#2b1c14';circ(11,0,.9)}
 else if(a.k==='emu'){const st=a.st==='run'||a.st==='walk'?Math.sin(a.ph)*3:0;ctx.strokeStyle='#3a2e26';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(-4+st,-5);ctx.moveTo(0,2);ctx.lineTo(-4-st,5);ctx.stroke();
  ctx.fillStyle='#4e4238';ctx.beginPath();ctx.ellipse(-1,0,7,5.4,0,0,TAU);ctx.fill();ctx.fillStyle='#5f5246';for(let i=0;i<5;i++)circ(-5+i*2.2,((i*3)%5)-2,1.6);
  ctx.strokeStyle='#6d6a7a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(5,0);ctx.lineTo(10,Math.sin(a.ph*.5)*1.5);ctx.stroke();ctx.fillStyle='#3a3440';circ(10.5,Math.sin(a.ph*.5)*1.5,2);ctx.fillStyle='#2a2420';ctx.fillRect(12,-.5+Math.sin(a.ph*.5)*1.5,2.4,1)}
 else if(a.k==='camel'){ctx.fillStyle='#b78c52';ctx.beginPath();ctx.ellipse(0,0,14,6,0,0,TAU);ctx.fill();ctx.fillStyle='#c9a064';circ(-1,0,6.4);ctx.fillStyle='#d4ad72';circ(-2,-1,3.4);
  ctx.strokeStyle='#b78c52';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(12,0);ctx.quadraticCurveTo(18,Math.sin(a.ph*.4)*2,21,0);ctx.stroke();ctx.fillStyle='#a87e48';ctx.beginPath();ctx.ellipse(23,0,4,2.6,0,0,TAU);ctx.fill();
  ctx.strokeStyle='#7a5a34';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(-18,Math.sin(a.ph)*1.5);ctx.stroke()}
 else{ctx.strokeStyle='#c98a3e';ctx.lineWidth=2.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(-11,Math.sin(a.ph)*2);ctx.stroke();ctx.fillStyle='#f4ead8';circ(-11,Math.sin(a.ph)*2,1.3);
  ctx.fillStyle='#d49444';ctx.beginPath();ctx.ellipse(0,0,6.4,3.2,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(60,30,10,.5)';ctx.lineWidth=.8;ctx.stroke();ctx.fillStyle='#e8c99a';ctx.beginPath();ctx.ellipse(1.5,0,3,1.8,0,0,TAU);ctx.fill();
  ctx.fillStyle='#c98a3e';ctx.beginPath();ctx.ellipse(7,0,2.8,2.2,0,0,TAU);ctx.fill();ctx.beginPath();ctx.moveTo(9,-1.2);ctx.lineTo(12,0);ctx.lineTo(9,1.2);ctx.fill();ctx.fillStyle='#8a5a26';ctx.beginPath();ctx.moveTo(6,-2);ctx.lineTo(5,-4);ctx.lineTo(7.5,-2.2);ctx.moveTo(6,2);ctx.lineTo(5,4);ctx.lineTo(7.5,2.2);ctx.fill()}
 ctx.restore()}
function drawCarc(c){if(!vis(c.x,c.y,30))return;const f=Math.min(1,(c.max-c.t)/8);ctx.save();ctx.globalAlpha=f;ctx.translate(c.x,c.y);ctx.rotate(c.a+1.2);
 ctx.fillStyle='rgba(70,30,20,.35)';ctx.beginPath();ctx.ellipse(0,0,10,6,0,0,TAU);ctx.fill();ctx.fillStyle=c.k==='emu'?'#4e4238':c.k==='camel'?'#b78c52':'#9a5532';ctx.beginPath();ctx.ellipse(0,0,6,3.4,0,0,TAU);ctx.fill();
 ctx.fillStyle='#e8ddd0';for(let i=0;i<3;i++)ctx.fillRect(-3+i*2.4,-2.6,1,5.2);ctx.restore()}
function drawEagles(ground){for(const e of OB.eag){const x=e.cx+Math.cos(e.a)*e.r,y=e.cy+Math.sin(e.a)*e.r,dir=e.a+(e.w>0?PI/2:-PI/2);
 if(ground){if(e.alt>.2&&vis(x,y,60)){ctx.fillStyle=`rgba(0,0,0,${.12+.08*(1-e.alt)})`;ctx.save();ctx.translate(x+sunX*1.5*e.alt,y+sunY*1.5*e.alt);ctx.rotate(dir);ctx.beginPath();ctx.ellipse(0,0,4,13,0,0,TAU);ctx.fill();ctx.restore()}continue}
 if(!vis(x,y,60))continue;const s=1.2+e.alt*1.4,yy=y-e.alt*30;drawBird(x,yy,dir,s,'#3a2a1e','#2a1e14',e.alt>.3?Math.sin(GT*.8+e.cx)*.35:null,'#d8b070')}}

/* ---------------- hooks ---------------- */
const _u=eggsUpd;eggsUpd=function(dt){_u.apply(this,arguments);try{if(state!=='play'||!P.alive)return;const S=obSpots();obBuild(S);eggs12(dt,S);obUpd(dt)}catch(e){if(!OB.err){OB.err=1;console.warn('outback12',e)}}};
const _g=eggsDrawGround;eggsDrawGround=function(){_g.apply(this,arguments);try{if(P.room)return;const S=OB.spots;if(S)eggsGround12(S);for(const c of OB.carc)drawCarc(c);for(const a of OB.an)drawAn(a);drawEagles(true)}catch(e){if(!OB.err2){OB.err2=1;console.warn('outback12 draw',e)}}};
const _a=eggsDrawAir;eggsDrawAir=function(){_a.apply(this,arguments);try{if(P.room)return;const S=OB.spots;if(S)eggsAir12(S);drawEagles(false)}catch(e){if(!OB.err3){OB.err3=1;console.warn('outback12 air',e)}}};
Object.assign(OB.fn,{obSpawn,obOK,dry,obUpd});console.log('outback12: '+NEW_EGGS.length+' secrets, ecosystem on');
})();
