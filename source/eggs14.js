/* ===== eggs14: five more secrets (round 4) =====
   Uses the game's own secret list (EGG_LIST / eggFound), like outback12. Spots are worked out once, at runtime,
   from the terrain, so nothing in the generated world (cities, missions, buildings) moves.
   1) Thylacine: a striped dog-like animal in the Wrenhold forest, seen only at dusk or night.
   2) Bunyip: a river bend south-west of Silverback that growls at night.
   3) The Big Merino: a giant sheep in the southern farmland.
   4) Ned's armour: a bush hut in the eastern forest with a bucket helmet on the wall.
   5) Lasseter's Reef: a gold-flecked quartz reef by the Ochre Range. Pays out once. */
(function(){
if(typeof EGG_LIST==='undefined'||typeof eggsUpd!=='function'){console.warn('eggs14: egg hooks missing');return}
const NEW=[
 {id:'thylacine',n:'The thylacine',hint:'Something striped still walks the Wrenhold forest at dusk'},
 {id:'bunyip',n:'The bunyip',hint:'A river bend south-west of Silverback growls after dark'},
 {id:'merino',n:'The Big Merino',hint:'The southern farmland has a very large sheep'},
 {id:'kelly',n:"Ned's armour",hint:'A bush hut in the eastern forest keeps an iron secret'},
 {id:'lasseter',n:"Lasseter's Reef",hint:'Somewhere by the Ochre Range is the reef nobody could find',cash:2500}];
for(const e of NEW)if(!EGG_LIST.some(q=>q.id===e.id))EGG_LIST.push(e);

const E={s:null,th:null,bun:{t:0,roar:0},err:0};window.E14=E;
const bad=t=>!(t&1)||(t&(2|8|128|512|8192|16384|32768));
function find(x0,y0,test,max=4000){for(let k=0;k<4000;k++){const a=k*2.399,d=Math.sqrt(k)*50;if(d>max)break;const x=x0+Math.cos(a)*d,y=y0+Math.sin(a)*d;if(test(x,y,tAt(x,y)))return{x,y}}return null}
const clear=(x,y,r)=>{for(let k=0;k<8;k++){const a=k/8*TAU;if(bad(tAt(x+Math.cos(a)*r,y+Math.sin(a)*r)))return false}return true};
const farFromTowns=(x,y,r)=>!CITIES.some(c=>hyp(c.cx-x,c.cy-y)<r)&&!TOWNS.some(t=>hyp(t.x-x,t.y-y)<r*.6);
const city=id=>CITIES.find(c=>c.id===id);
function spots(){if(E.s)return E.s;const S={};const T=f=>{try{f()}catch(e){console.warn('eggs14 spot',e)}};
 /* thylacine: deep forest on Wrenhold, away from Wrenport */
 T(()=>{const W=wrenI(),wp=city('bal');S.th=find(W.x-W.r*.35,W.y-W.r*.2,(x,y,t)=>(t&16)&&!bad(t)&&clear(x,y,160)&&(!wp||hyp(wp.cx-x,wp.cy-y)>1600)&&onWren(x,y),W.r)});
 /* bunyip: a quiet river bend south-west of Silverback */
 T(()=>{const C=city('oam')||{cx:38315,cy:30168};const w=find(C.cx-2200,C.cy+2400,(x,y,t)=>(t&8)&&!(t&2)&&farFromTowns(x,y,1400),9000);
  if(w){const b=find(w.x,w.y,(x,y,t)=>!bad(t)&&hyp(x-w.x,y-w.y)>70&&clear(x,y,40),400);if(b)S.bun={x:w.x,y:w.y,bx:b.x,by:b.y}}});
 /* Big Merino: farmland between Halden and Yarrowgate */
 T(()=>{const a=city('ivc')||{cx:33854,cy:35269},b=city('dud')||{cx:40984,cy:37572};
  S.mer=find(lerp(a.cx,b.cx,.4),lerp(a.cy,b.cy,.4),(x,y,t)=>(t&32)&&!bad(t)&&clear(x,y,120)&&!circOnRoad(x,y,120)&&farFromTowns(x,y,900),5000)});
 /* Ned's hut: eastern forest, south-west of Kingsmere */
 T(()=>{const C=city('nsn')||{cx:45465,cy:35438};S.ned=find(C.cx-3200,C.cy+600,(x,y,t)=>(t&16)&&!bad(t)&&clear(x,y,110)&&!circOnRoad(x,y,90)&&farFromTowns(x,y,1200),5000)});
 /* Lasseter's Reef: in the open country beside the Ochre Range */
 T(()=>{const R0=RANGES.find(r=>r.n==='Ochre Range');let cx=15190,cy=26103;if(R0){cx=0;cy=0;for(const[x,y]of R0.p){cx+=x;cy+=y}cx/=R0.p.length;cy/=R0.p.length}
  S.las=find(cx+900,cy+700,(x,y,t)=>!bad(t)&&!(t&(16|32))&&clear(x,y,90)&&!circOnRoad(x,y,200)&&farFromTowns(x,y,1500)&&!PEAKS.some(p=>hyp(p.x-x,p.y-y)<p.r*1.1+60),4000)});
 for(const k in S)if(S[k])S[k].built=false;E.s=S;console.log('eggs14 spots',Object.keys(S).filter(k=>S[k]).join(','));return S}
window.e14Spots=spots;

/* solid bits are added once you get near, with the random stream put back, so nothing else changes */
function build(S){const add=(s,x,y,w,h,hf,col,kind)=>{if(s&&!s.built&&hyp(s.x-cam.x,s.y-cam.y)<2600){s.built=true;const k=sd;addB(x-w/2,y-h/2,w,h,hf,col,kind||'');sd=k}};
 if(S.mer)add(S.mer,S.mer.x+8,S.mer.y+10,104,36,.012,'#9f998a');
 if(S.ned)add(S.ned,S.ned.x,S.ned.y,64,48,.05,'#6b5138')}

function upd(dt){const S=spots();build(S);const near=(s,r)=>s&&hyp(s.x-P.x,s.y-P.y)<r,later=(id,msg,col)=>{if(!EGG.found.has(id))setTimeout(()=>{if(state==='play')toast(msg,col)},3600)};
 if(near(S.mer,240)){later('merino','Fifteen metres of concrete wool. The gift shop is in its belly.','#fff2d8');eggFound('merino')}
 if(near(S.ned,130)&&!P.car){later('kelly','The helmet has a dent from 1880. "Such is life," says the note under it.','#e0d6c8');eggFound('kelly')}
 if(near(S.las,140)){later('lasseter','You found the reef Lasseter swore was out here. The gold is real.','#ffe27a');eggFound('lasseter')}
 /* thylacine: comes out at dusk, trots off when you get close, gone if you lose it */
 const Ts=S.th;if(Ts){const dusk=dark>.18;let A=E.th;
  if(dusk&&!A&&hyp(Ts.x-P.x,Ts.y-P.y)<2400)A=E.th={x:Ts.x+R(-300,300),y:Ts.y+R(-300,300),a:R(0,TAU),t:0,run:0,gone:0,seen:0};
  if(A){A.t+=dt;const d=hyp(A.x-P.x,A.y-P.y);
   if(A.gone){A.gone+=dt;if(A.gone>1.5)E.th=null}
   else if(!dusk||d>3200)E.th=null;
   else{if(d<480)A.run=Math.min(1,A.run+dt*2);else A.run=Math.max(0,A.run-dt*.5);
    const flee=Math.atan2(A.y-P.y,A.x-P.x),wander=A.a+Math.sin(A.t*.6)*.8,tgt=A.run>.2?flee+Math.sin(A.t*2)*.4:wander;
    A.a+=Math.atan2(Math.sin(tgt-A.a),Math.cos(tgt-A.a))*Math.min(1,dt*3);const sp=A.run>.2?210:38;
    let nx=A.x+Math.cos(A.a)*sp*dt,ny=A.y+Math.sin(A.a)*sp*dt;if(!onWren(nx,ny)||bad(tAt(nx,ny))){A.a+=PI*.6;nx=A.x;ny=A.y}A.x=nx;A.y=ny;
    if(hyp(Ts.x-A.x,Ts.y-A.y)>1800)A.a=Math.atan2(Ts.y-A.y,Ts.x-A.x);
    if(d<300&&vis(A.x,A.y,0)){A.seen+=dt;if(A.seen>1.2&&!EGG.found.has('thylacine')){eggFound('thylacine');later('thylacine','A thylacine. Everyone says they are gone. You know better.','#e8d0a8')}}
    if(A.run>.9&&d>700&&Math.random()<dt*.5)A.gone=.01}}}
 /* bunyip: at night, stand by the water and the billabong answers */
 const B=S.bun;if(B){const b=E.bun;b.t+=dt;if(b.roar>0)b.roar-=dt;
  if(dark>.35&&near(B,260)&&b.roar<=0&&!P.room){b.roar=8;sfx('whoosh',.9);shake=Math.max(shake,6);
   for(let i=0;i<14;i++)part(B.x+R(-30,30),B.y+R(-20,20),R(-60,60),R(-70,-10),R(.4,.9),R(2,4),'#cfe6ff','splash');
   if(!EGG.found.has('bunyip')){bigMsg('THE BUNYIP!','Something big just went under. Best not to swim here.','#9fd0ff',2.6);eggFound('bunyip')}}}}

/* ---------------- drawing ---------------- */
const lean=(x,y,hf)=>[(x-cam.x)*hf*.35,(y-cam.y)*hf*.35];
function label(t,x,y,col){if(cam.z>.7){ctx.font='600 11px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext(t,x,y,col||'#fff',3)}}
function ground(){const S=E.s;if(!S)return;
 /* bunyip billabong: reeds, a dead gum, and at night two eyes and rings on the water */
 const B=S.bun;if(B&&vis(B.x,B.y,260)){ctx.strokeStyle='#5f7d3e';ctx.lineWidth=2;for(let i=0;i<22;i++){const a=i*2.3,r=70+((i*37)%40),x=B.x+Math.cos(a)*r,y=B.y+Math.sin(a)*r*.7;if(inWaterAt(x,y))continue;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.sin(GT+i)*2,y-12);ctx.stroke()}
  ctx.strokeStyle='#d9d4c8';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(B.bx,B.by);ctx.lineTo(B.bx+26,B.by-30);ctx.lineTo(B.bx+44,B.by-36);ctx.moveTo(B.bx+26,B.by-30);ctx.lineTo(B.bx+18,B.by-56);ctx.stroke();ctx.lineCap='butt';
  if(dark>.35){const ph=(GT*.6)%1;ctx.strokeStyle=`rgba(200,230,255,${.35*(1-ph)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(B.x,B.y,20+ph*70,12+ph*40,0,0,TAU);ctx.stroke();
   const blink=Math.sin(GT*1.3)>-.92;if(blink){const al=.6+.3*Math.sin(GT*3);ctx.fillStyle=`rgba(255,200,70,${al*.25})`;circ(B.x-11,B.y-2,10);circ(B.x+11,B.y-2,10);ctx.fillStyle=`rgba(255,220,100,${al})`;circ(B.x-11,B.y-2,4.4);circ(B.x+11,B.y-2,4.4);ctx.fillStyle='#1b1206';ctx.fillRect(B.x-12,B.y-5,2,6);ctx.fillRect(B.x+10,B.y-5,2,6)}}}
 /* Lasseter's Reef: a band of white quartz with gold that catches the light */
 const L=S.las;if(L&&vis(L.x,L.y,160)){ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(L.x+sunX*.4,L.y+sunY*.4,80,24,.35,0,TAU);ctx.fill();
  ctx.save();ctx.translate(L.x,L.y);ctx.rotate(.35);for(let i=0;i<9;i++){const x=-70+i*17,h=10+((i*7)%9);ctx.fillStyle=i%2?'#ece7da':'#d8d2c2';ctx.beginPath();ctx.moveTo(x-9,6);ctx.lineTo(x-4,-h);ctx.lineTo(x+7,-h+3);ctx.lineTo(x+10,6);ctx.fill()}
  for(let i=0;i<7;i++){const x=-60+i*21,tw=.5+.5*Math.sin(GT*3+i*1.7);ctx.fillStyle=`rgba(255,${190+tw*50|0},40,${.6+tw*.4})`;circ(x,-3+(i%3)*3,2.2+tw*1.3)}ctx.restore();
  if(EGG.found.has('lasseter'))label("LASSETER'S REEF",L.x,L.y+30,'#ffe27a')}
 /* Ned's hut: slab walls, a tin roof drawn in the air layer, and a dirt yard */
 const N=S.ned;if(N&&vis(N.x,N.y,140)){ctx.fillStyle='rgba(120,92,60,.45)';ctx.beginPath();ctx.ellipse(N.x,N.y+40,70,30,0,0,TAU);ctx.fill();
  ctx.fillStyle='#4a3a2a';ctx.fillRect(N.x+40,N.y+30,22,3);ctx.fillRect(N.x+44,N.y+26,3,10);ctx.fillRect(N.x+56,N.y+26,3,10)}}
function air(){const S=E.s;if(!S)return;
 /* the Big Merino */
 const M=S.mer;if(M&&vis(M.x,M.y,200)){const[ox,oy]=lean(M.x,M.y,.16);ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(M.x+sunX*.1+6,M.y+sunY*.1+12,74,32,0,0,TAU);ctx.fill();
  ctx.save();ctx.translate(M.x+ox,M.y+oy-8);
  ctx.fillStyle='#3a3530';for(const[x,y]of[[-40,22],[-18,30],[24,30],[44,22]])ctx.fillRect(x-5,y-10,10,18);
  const g=ctx.createRadialGradient(-14,-20,8,0,0,80);g.addColorStop(0,'#fffaf0');g.addColorStop(.7,'#e6dcc6');g.addColorStop(1,'#bcb19a');ctx.fillStyle=g;
  for(let i=0;i<16;i++){const a=i/16*TAU;circ(Math.cos(a)*50,Math.sin(a)*26,16)}ctx.beginPath();ctx.ellipse(0,0,58,32,0,0,TAU);ctx.fill();
  ctx.strokeStyle='rgba(150,135,110,.35)';ctx.lineWidth=1.2;for(let i=0;i<9;i++){ctx.beginPath();ctx.arc(-34+i*9,-4+(i%3)*8,6,0,PI*1.4);ctx.stroke()}
  ctx.fillStyle='#d7cbb2';ctx.beginPath();ctx.ellipse(66,-8,20,15,.2,0,TAU);ctx.fill();ctx.fillStyle='#3a3530';circ(76,-12,2.6);ctx.fillStyle='#c9b89a';ctx.beginPath();ctx.ellipse(58,-24,9,4,-.7,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(70,4,9,4,.7,0,TAU);ctx.fill();
  ctx.strokeStyle='#bfae86';ctx.lineWidth=4;ctx.beginPath();ctx.arc(60,-6,13,-2.2,.4);ctx.stroke();ctx.restore();
  label('THE BIG MERINO',M.x,M.y+58)}
 /* Ned's hut roof and the armour by the door */
 const N=S.ned;if(N&&vis(N.x,N.y,140)){const[ox,oy]=lean(N.x,N.y,.06);ctx.fillStyle='#8b8f92';ctx.fillRect(N.x-38+ox,N.y-30+oy,76,56);ctx.strokeStyle='rgba(60,60,60,.35)';ctx.lineWidth=1;for(let x=-34;x<38;x+=8){ctx.beginPath();ctx.moveTo(N.x+x+ox,N.y-30+oy);ctx.lineTo(N.x+x+ox,N.y+26+oy);ctx.stroke()}
  ctx.fillStyle='#b4542f';ctx.fillRect(N.x-38+ox,N.y-30+oy,76,4);
  const hx=N.x+ox*.5+14,hy=N.y+oy*.5+34;ctx.fillStyle='#55585b';ctx.beginPath();ctx.ellipse(hx,hy,11,9,0,0,TAU);ctx.fill();ctx.fillStyle='#222';ctx.fillRect(hx-8,hy-2,16,3);ctx.fillStyle='#6d7174';ctx.fillRect(hx-10,hy+7,20,8);
  if(EGG.found.has('kelly'))label('SUCH IS LIFE',N.x,N.y+62,'#e0d6c8')}
 /* the thylacine */
 const A=E.th;if(A&&vis(A.x,A.y,40)){const fade=A.gone?Math.max(0,1-A.gone/1.5):Math.min(1,A.t);ctx.save();ctx.globalAlpha=fade;ctx.translate(A.x,A.y);ctx.rotate(A.a);
  const step=Math.sin(A.t*(A.run>.2?16:6))*3;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(2,4,18,6,0,0,TAU);ctx.fill();
  ctx.fillStyle='#5a4733';ctx.fillRect(-14,-6+step*.3,3,4);ctx.fillRect(8,3-step*.3,3,4);ctx.fillRect(-14,3-step*.3,3,4);ctx.fillRect(8,-6+step*.3,3,4);
  ctx.fillStyle='#b48a58';ctx.beginPath();ctx.ellipse(0,0,16,5.5,0,0,TAU);ctx.fill();ctx.fillStyle='#4a3826';for(let i=0;i<6;i++)ctx.fillRect(-12+i*3.6,-5,1.6,10*(.4+.6*(i>1&&i<5)));
  ctx.fillStyle='#b48a58';ctx.beginPath();ctx.ellipse(17,0,6,4,0,0,TAU);ctx.fill();ctx.fillRect(20,-1.5,6,3);ctx.fillStyle='#8d6a42';ctx.beginPath();ctx.moveTo(15,-3);ctx.lineTo(13,-8);ctx.lineTo(18,-4);ctx.fill();ctx.beginPath();ctx.moveTo(15,3);ctx.lineTo(13,8);ctx.lineTo(18,4);ctx.fill();
  ctx.strokeStyle='#9d7648';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-15,0);ctx.lineTo(-27,Math.sin(A.t*4)*2);ctx.stroke();ctx.lineCap='butt';
  if(dark>.5){ctx.fillStyle='rgba(255,230,140,.9)';circ(21,-2,1.4);circ(21,2,1.4)}ctx.restore()}}

const _u=eggsUpd;eggsUpd=function(dt){_u.apply(this,arguments);try{if(state==='play'&&P.alive&&!P.room)upd(dt)}catch(e){if(!E.err++)console.warn('eggs14 upd',e)}};
const _g=eggsDrawGround;eggsDrawGround=function(){_g.apply(this,arguments);try{if(!P.room)ground()}catch(e){if(!E.e2){E.e2=1;console.warn('eggs14 draw',e)}}};
const _a=eggsDrawAir;eggsDrawAir=function(){_a.apply(this,arguments);try{if(!P.room)air()}catch(e){if(!E.e3){E.e3=1;console.warn('eggs14 air',e)}}};
E.fn={spots,upd};
spots();
})();
