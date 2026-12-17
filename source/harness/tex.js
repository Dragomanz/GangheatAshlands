const log=(...a)=>console.log(...a);
let T=1000,errs=0;function frames(n,ms=16){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=ms;for(const f of q){try{f(T)}catch(e){if(errs++<15)log('FRAME ERR',e.stack.split('\n').slice(0,4).join(' | '))}}}}
startGame(false);frames(5);
const fake=(w,h)=>({width:w,height:h,naturalWidth:w,naturalHeight:h,complete:true});
for(const k of ['grass','gravel','dirt','asph','hwy','chip','pave','conc','slab'])EIM['t_'+k]=fake(256,256);
EIM.people=fake(420,420);EIM.roofs=fake(1024,1024);for(const k of Object.keys(ETEX.faces))EIM['f_'+k]=fake(200,150);ETN+=20;
eSwap();log('swapped',!!eSwap.done,'ETPAT',!!ETPAT,'pitch',EROOF.pitch.length,'flat',EROOF.flat.length,'rows',JSON.stringify(EPROW));
let nr=0,nt=0;const decos={};const er=eRoof;eRoof=function(...a){const r=er(...a);if(r)nr++;nt++;const d=a[0].deco||'-';decos[d]=(decos[d]||0)+(r?1:0);return r};
let np=0;const dp=_eDrawPed;
// walk through every city
for(const C of CITIES){P.x=C.cx;P.y=C.cy;for(const o of [{cop:1},{gang:1},{guard:1},{}]){const q=nearestLand(P.x+40,P.y+30,200);const p=mkPed(q.x,q.y,Object.assign({npc:true,keep:true,st:'walk'},o));p.vx=20;p.vy=5}
 frames(40);}
log('roof calls',nt,'drawn with Eddy roofs',nr);
log('drawn by deco',JSON.stringify(decos));
// knocked out ped
const q=peds.find(p=>p.cop);if(q){q.st='down';q.fade=1;q.t=2;frames(20)}
// night
if(typeof nightFall==='function')nightFall(.9,1);frames(30);
log('errors',errs);
