/* ---------- loading in the menu ----------
   While the main menu is up, everything the first minutes need is made ready: the streets and
   yards round the place you start (the saved one too), the big map, the trees, and the pictures of the first
   cutscene. The menu picture covers the screen, so all of it happens out of sight. The bar in the menu shows how far
   it is; you can press play at any time, and whatever is left then loads as it always did.
     LOAD32.p 0..1   LOAD32.done   LOAD32.what */
(function(){
'use strict';
const L=window.LOAD32={p:0,done:false,what:'',err:null};
if(typeof render!=='function'||!window.INTRO||typeof WARM==='undefined')return;
const bar=document.createElement('span');bar.id='ld32';bar.setAttribute('role','status');bar.innerHTML='<i><b></b></i><em></em>';
{const s=document.createElement('style');s.textContent='.mix .mrow .mmute,.mix .mrow .mmute:hover{color:#f4efe6!important}.foot .load{white-space:nowrap}#ld32{display:inline-flex;align-items:center;gap:10px;min-width:230px}#ld32 i{display:block;width:96px;height:5px;background:rgba(255,241,214,.16);border-radius:3px;overflow:hidden}#ld32 b{display:block;height:100%;width:100%;background:#ff9d2e;transform-origin:0 50%;transform:scaleX(0);transition:transform .25s linear}#ld32 em{font-style:normal}#ld32.ok b{background:#7cc9a0}@media (max-width:700px){#ld32{min-width:0}#ld32 i{width:64px}}';document.head.appendChild(s);
 const f=document.querySelector('#title .foot');if(f)f.insertBefore(bar,f.children[1]||null)}
const show=()=>{if(L.done&&L.at){const e=document.getElementById('tLoc'),c=L.city||(L.city=(cityAt(L.at.x,L.at.y,2500)||{}).n);if(e&&c&&e.textContent!==c)e.textContent=c}const t=L.done?'Ready to play':(L.what||'Loading the map')+' '+Math.round(L.p*100)+'%';if(bar._t===t)return;bar._t=t;bar.lastChild.textContent=t;bar.firstChild.firstChild.style.transform='scaleX('+L.p.toFixed(3)+')';bar.classList.toggle('ok',L.done);const T=document.getElementById('title');if(T)T.classList.toggle('wait',!L.done)};L.show=show;
const _r=render;
/* one picture of the start, drawn behind the menu */
const look=(q,z)=>{const c=[cam.x,cam.y,cam.z];cam.x=q.x;cam.y=q.y;cam.z=z;try{_r()}finally{cam.x=c[0];cam.y=c[1];cam.z=c[2]}};
function*job(){
 L.what='Loading the map';while(!INTRO.done){L.p=.4*INTRO.p;yield 0}
 let sv=null;try{sv=load()}catch(e){}
 const at=i=>{const g=giverPt(MIS[Math.min(i,MIS.length-1)]);return nearestLand(g.x,g.y+40,200)},idx=sv?clamp(sv.mi||0,0,MIS.length-1):0,pts=[at(idx)];L.at=pts[0];if(sv){const q=at(0);if(hyp(q.x-pts[0].x,q.y-pts[0].y)>1200)pts.push(q)}
 /* yards, gardens and street trees */
 if(window.LOOK32&&LOOK32.on)for(const q of pts){const list=[];for(const C of CITIES){if(C.x0-2600>q.x||C.x0+C.w+2600<q.x||C.y0-2600>q.y||C.y0+C.h+2600<q.y)continue;for(const l of C.lots)if(hyp(l.x+150-q.x,l.y+150-q.y)<2600)list.push(l)}
  for(let i=0;i<list.length;i++){const l=list[i];if(!lazyNear(Math.floor(l.x/CH),Math.floor(l.y/CH))){const k=LOOK32.block(l,LOT,LOT);for(const t of k.T)ggTreeSprite(t.kind,t.kind==='palm'?'#5c9440':t.c,t.r>15?18:14,t.v,3)}L.p=.4+.15*(i+1)/list.length;yield 0}}
 L.p=.55;
 /* the streets as you will see them, until every tile in view is painted */
 for(const q of pts)for(const z of[1,.72]){for(let k=0;k<26;k++){WARM.on=true;WARM.t0=performance.now();WARM.tok=WARM.rok=0;look(q,z);const ok=WARM.tok&&WARM.rok;WARM.on=false;L.p=Math.min(.75,L.p+.012);yield 1;if(ok)break}}
 L.p=.75;L.what='Loading the game';yield 0;
 /* the big map opens at once the first time too */
 {const s=[P.x,P.y,P.zone];try{for(const k of['found','visited'])if(!P[k])P[k]={};P.x=pts[0].x;P.y=pts[0].y;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);drawFullMap()}catch(e){L.err=String(e).slice(0,200)}finally{ctx.restore();P.x=s[0];P.y=s[1];P.zone=s[2]}}
 L.p=.82;yield 1;
 /* the first cutscene */
 if(window.FILM32&&FILM32.on&&FILM32.plan){const m=MIS[idx],a=m&&m.steps(),s=a&&a.find(s=>s&&s.k==='talk'&&s.cine);if(s&&FILM32.usable(s.cine)){const S=FILM32.plan(s.cine,s.lines);if(S){FILM32.gather(S);const t0=performance.now();while(!FILM32.ready(S)&&performance.now()-t0<9000){L.p=Math.min(.99,L.p+.0014);yield 1}}}}
 L.p=1}
let it=null,bad=0;
const step=()=>{if(!it)it=job();const u=performance.now()+24;for(;;){const r=it.next();if(r.done){L.done=true;L.p=1;return}if(r.value===1||performance.now()>u)return}};
const cover=()=>{ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle='#08070b';ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore()};
/* once all is ready the camera idles over the place you will start, so what was loaded stays loaded */
const idle=()=>{const q=L.at,t=performance.now()/1000;if(q){cam.x=q.x+Math.cos(t*.06)*150;cam.y=q.y+Math.sin(t*.05)*100}_r()};
render=function(){
 if(state!=='title')return _r.apply(this,arguments);
 const k=document.getElementById('title'),menu=k&&!k.hidden;
 if(!L.done){try{step()}catch(e){L.done=true;L.err=String(e&&e.stack||e).slice(0,300);console.warn('load32',e)}if(menu)cover();else idle()}else idle();show()};
/* pressed play already: the loading is over */
{const _s=startGame;startGame=function(){const ok=L.done&&!L.err;L.done=true;const r=_s.apply(this,arguments);if(ok)WARM.on=false;/* nothing left to rush */return r}}
})();
