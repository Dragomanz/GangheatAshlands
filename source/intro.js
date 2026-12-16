'use strict';
/* ================= GANG HEAT STUDIOS OPENING =================
   The studio card plays (CSS only, so it stays smooth while the page works). Meanwhile the game builds the
   streets around where play will start and paints their ground and road tiles, so the first minutes of play
   don't stop to paint. A click or a key skips the card; whatever is left keeps loading quietly on the title. */
window.INTRO={on:false,done:false,p:0,t0:performance.now()};
function* introJob(){
 const w0=performance.now(),tex=()=>(typeof eSwap!=='function'||eSwap.done)&&(!TEXI.salt||TEXI.salt.complete)&&(!TEXI.rock||TEXI.rock.complete);
 while(!tex()&&performance.now()-w0<3500)yield 'wait';
 window.INTRO.p=.05;
 /* unpack every picture once now, so the first time one is drawn isn't in the middle of play */
 const ims=[];try{if(typeof EIM==='object'&&EIM)for(const k in EIM)if(EIM[k]&&EIM[k].naturalWidth)ims.push(EIM[k])}catch(e){}
 if(TEXI.salt)ims.push(TEXI.salt);if(TEXI.rock)ims.push(TEXI.rock);
 const sc=document.createElement('canvas');sc.width=sc.height=4;const sg=sc.getContext('2d');
 for(const im of ims){try{sg.drawImage(im,0,0,4,4)}catch(e){}yield}
 window.INTRO.p=.1;
 /* where play will start: the saved spot first, then the first mission */
 const pts=[];
 const add=idx=>{try{const g=giverPt(MIS[Math.min(idx,MIS.length-1)]),q=nearestLand(g.x,g.y+40,200);if(isFinite(q.x)&&isFinite(q.y)&&!pts.some(o=>hyp(o.x-q.x,o.y-q.y)<1200))pts.push(q)}catch(e){}};
 let sv=null;try{sv=load()}catch(e){}if(sv)add(clamp(sv.mi||0,0,MIS.length));add(0);
 for(const q of pts){let g=0;while(lazyRun(q.x,q.y,2600,4)&&g++<4000)yield}
 window.INTRO.p=.2;
 RCS=GFX.mode==='high'?1:GFX.lite?.5:GFX.mode==='fast'?.6:.75;
 const list=[];
 pts.forEach((q,pi)=>{const ci=Math.floor(q.x/CH),cj=Math.floor(q.y/CH),R=pi?1:2;
  for(let j=cj-R;j<=cj+R;j++)for(let i=ci-R;i<=ci+R;i++){if(i<0||j<0||i*CH>=WW||j*CH>=WH||list.some(e=>e.i===i&&e.j===j))continue;list.push({i,j,d:hyp((i+.5)*CH-q.x,(j+.5)*CH-q.y)+pi*1e6})}});
 /* then the whole town each start point is in, so the first missions never stop to paint a street */
 const room=Math.min(typeof tileCap==='function'?tileCap(CHUNKS,Math.round(CH*(GFX.lite?.375:.5))):40,typeof tileCap==='function'?tileCap(RCH,Math.round(CH*RCS)):32)-2;
 pts.forEach((q,pi)=>{let C=null,bd=1e18;try{for(const c of CITIES){const dx=Math.max(c.x0-q.x,0,q.x-(c.x0+c.w)),dy=Math.max(c.y0-q.y,0,q.y-(c.y0+c.h)),dd=hyp(dx,dy);if(dd<bd){bd=dd;C=c}}}catch(e){}
  if(!C||bd>3000)return;
  for(let j=Math.floor(C.y0/CH);j<=Math.floor((C.y0+C.h)/CH);j++)for(let i=Math.floor(C.x0/CH);i<=Math.floor((C.x0+C.w)/CH);i++){if(list.length>=room)return;
   if(i<0||j<0||i*CH>=WW||j*CH>=WH||list.some(e=>e.i===i&&e.j===j))continue;list.push({i,j,d:hyp((i+.5)*CH-q.x,(j+.5)*CH-q.y)+2e6+pi*1e6})}});
 list.sort((a,b)=>a.d-b.d);
 const tot=list.length*2||1;let n=0;
 for(const e of list){const k=e.i+','+e.j;
  if(!CHUNKS.has(k)){const J=bjNew('t',e.i,e.j);let g=0;while(!bjStep(J)&&g++<400){J.seen=GT;yield}}
  n++;window.INTRO.p=.2+.8*n/tot;
  if(!RCH.has(k)){let J=null,g=0;while(!(J=rjNew(e.i,e.j,performance.now()+18))&&g++<400)yield;if(J){g=0;while(!bjStep(J)&&g++<400){J.seen=GT;yield}}}
  n++;window.INTRO.p=.2+.8*n/tot}
 if(typeof TREEWARM!=='undefined')while(TREEWARM.length){const a=TREEWARM.shift();try{ggTreeSprite(a[0],a[1],a[2],a[3],a[4])}catch(e){}yield}
 window.INTRO.p=1}
(function(){
 const I=window.INTRO;let el=null;try{el=document.getElementById('ghs')}catch(e){}
 /* start the card's animations only now, when the page can finally paint: on a slow PC the scripts above can take long enough that the card would otherwise have played (and hidden itself) before the first frame was shown */
 try{if(el){el.classList.add('go');I.t0=performance.now()}}catch(e){}
 let it=null;try{it=introJob()}catch(e){console.error(e);I.done=true}
 const bar=el&&el.querySelector?el.querySelector('.bar i'):null;
 I.on=!!el;
 function end(){if(!I.on)return;I.on=false;try{el.classList.add('out');const rm=()=>{try{el.remove()}catch(e){}};if(typeof setTimeout==='function')setTimeout(rm,800);else rm()}catch(e){}}
 I.end=end;
 function skip(e){if(!I.on)return;if(e){try{e.stopPropagation();e.preventDefault()}catch(x){}}if(performance.now()-I.t0>900)end()}
 try{addEventListener('keydown',skip,true);if(el)el.addEventListener('pointerdown',skip)}catch(e){}
 /* starting a game any other way ends the card too */
 {const sg=startGame;startGame=function(){end();return sg.apply(this,arguments)}}
 function tick(){
  const busy=I.on?30:state==='title'?10:0;
  if(it&&!I.done&&busy){const u=performance.now()+busy;try{while(performance.now()<u){const r=it.next();if(r.done){I.done=true;break}if(r.value==='wait')break}}catch(e){console.error(e);I.done=true}}
  if(bar)try{bar.style.transform='scaleX('+I.p.toFixed(3)+')'}catch(e){}
  const t=performance.now()-I.t0;if(I.on&&(I.done&&t>7500||t>45000))end();
  if(I.on||!I.done&&state==='title')requestAnimationFrame(tick)}
 requestAnimationFrame(tick)})();
