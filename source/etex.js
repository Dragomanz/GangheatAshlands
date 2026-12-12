/* ===== Eddy's textures: city grass, concrete, footpaths, roads, gravel, roofs, the hospital and police station, and people ===== */
const EIM={};let ETPAT=null,ETN=0;
function eImg(k,src){try{const im=new Image();im.onload=()=>{EIM[k]=im;ETN++;eSwap()};im.src=src}catch(e){}}
/* repaint an existing texture canvas with one of Eddy's tiles, tiled at its own size so it stays sharp */
function eFill(cv,im){if(!cv||!cv.getContext||!im)return;const g=cv.getContext('2d'),n=Math.min(256,cv.width);g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,cv.width,cv.height);
 for(let y=0;y<cv.height;y+=n)for(let x=0;x<cv.width;x+=n)g.drawImage(im,x,y,n,n);g.restore()}
function eSwap(){const T=k=>EIM['t_'+k];if(!(T('asph')&&T('hwy')&&T('chip')&&T('pave')&&T('gravel')&&T('grass')&&T('conc'))||eSwap.done)return;eSwap.done=1;
 try{eFill(GT_ASPH,T('asph'));eFill(GT_HWYA,T('hwy'));eFill(GT_CHIP,T('chip'));eFill(GT_PAVE,T('pave'));eFill(GT_GRAVEL,T('gravel'));
  if(typeof TX_ASPH!=='undefined')eFill(TX_ASPH,T('asph'));if(typeof TX_HWY!=='undefined')eFill(TX_HWY,T('hwy'));if(typeof TX_CHIP!=='undefined')eFill(TX_CHIP,T('chip'));if(typeof TX_PAVE!=='undefined')eFill(TX_PAVE,T('pave'))}catch(e){}
 const c=document.createElement('canvas').getContext('2d');try{ETPAT={grass:c.createPattern(T('grass'),'repeat'),conc:c.createPattern(T('conc'),'repeat'),dirt:EIM.t_dirt?c.createPattern(EIM.t_dirt,'repeat'):null}}catch(e){ETPAT=null}
 PAT=null;GPAT=null;if(typeof GRAILP!=='undefined')GRAILP=null;
 if(typeof CHUNKS!=='undefined'){for(const q of CHUNKS.values())if(q.cv&&CVPOOL.length<8)CVPOOL.push(q.cv);CHUNKS.clear()}
 if(typeof RCH!=='undefined'){for(const q of RCH.values())if(q.cv&&CVPOOL.length<8)CVPOOL.push(q.cv);RCH.clear()}}
/* city lots: lawns get Eddy's grass, bare lots his concrete, laid over the lot's own colour so each still looks a little different */
const ELOTK=new Map();
function eLot(col,x,y,w,h){if(!ETPAT)return;let k=ELOTK.get(col);if(k===undefined){k='';const m=/^#([0-9a-f]{6})$/i.exec(col||'');if(m){const v=parseInt(m[1],16),r=v>>16,g=v>>8&255,b=v&255;if(g>r+14&&g>b+10)k='grass';else if(Math.abs(r-g)<22&&Math.abs(g-b)<26&&r>110)k='conc';else if(r>g&&g>b&&r>120)k='dirt'}ELOTK.set(col,k)}
 const p=k&&ETPAT[k];if(!p)return;ctx.save();ctx.globalAlpha=k==='grass'?.62:k==='conc'?.7:.45;ctx.fillStyle=p;ctx.fillRect(x,y,w,h);ctx.restore()}
/* roofs: the nearest colour from Eddy's roof sheet, pitched roofs for houses and flat ones for the rest */
const EROOF={flat:[],pitch:[]};
function eHex(c){const m=/^#([0-9a-f]{6})$/i.exec(c||'');if(!m)return null;const v=parseInt(m[1],16);return[v>>16,v>>8&255,v&255]}
function eRoofPick(b){if(b._er)return b._er;if(b._er===null&&b._erT===ETN)return null;b._erT=ETN;b._er=null;const L=b.label||'',dc=b.deco||'';
 if(dc==='hospital'&&EIM.f_hospital)return b._er={im:EIM.f_hospital,face:1};
 if(dc==='police'&&EIM.f_police)return b._er={im:EIM.f_police,face:1};
 if(/FERRY/i.test(L)&&EIM.f_b3)return b._er={im:EIM.f_b3,face:1};
 if(!EIM.roofs||!(dc===''||dc==='ac'||dc==='house'||dc==='shed'))return null;
 const pool=dc==='house'||dc==='shed'?EROOF.pitch:EROOF.flat,c=eHex(b.roof);if(!c||!pool.length)return null;
 const ds=pool.map((r,i)=>[(r.c[0]-c[0])**2+(r.c[1]-c[1])**2+(r.c[2]-c[2])**2,i]).sort((a,z)=>a[0]-z[0]),pickN=Math.min(3,ds.length),h=((b.x*7+b.y*13)|0)>>>0;
 const r=pool[ds[h%pickN][1]];return b._er={im:r.im||EIM.roofs,sx:r.x,sy:r.y,sw:r.w,sh:r.h}}
function eRoof(b,rx,ry,rw,rh){if(b.indoor)return false;const R=eRoofPick(b);if(!R)return false;
 const sw=R.sw||R.im.naturalWidth,sh=R.sh||R.im.naturalHeight,sx=R.sx||0,sy=R.sy||0,rot=!R.face&&(rw>=rh)!==(sw>=sh);
 if(rot){ctx.save();ctx.translate(rx+rw/2,ry+rh/2);ctx.rotate(Math.PI/2);ctx.drawImage(R.im,sx,sy,sw,sh,-rh/2,-rw/2,rh,rw);ctx.restore()}else ctx.drawImage(R.im,sx,sy,sw,sh,rx,ry,rw,rh);
if(typeof dark==='number'&&dark>.05){ctx.fillStyle=`rgba(8,10,28,${Math.min(.62,dark*.7)})`;ctx.fillRect(rx,ry,rw,rh)}if(R.face)b._et=1;return true}
const _eGGRoof=ggRoof;ggRoof=function(b,rx,ry,rw,rh){if(eRoof(b,rx,ry,rw,rh))return true;return _eGGRoof(b,rx,ry,rw,rh)};
/* people: Eddy's civilians, coppers, gang and guards, standing, walking and knocked out (the sprites face up the screen) */
const EPROW={};
const _eDrawPed=drawPed;drawPed=function(p,pl){const im=EIM.people;
 if(!im||pl||p.dog||p.fred||p.name||p.boss||p.seated||p.torch||p.look||p.st==='cower'||p.st==='dodge'||(typeof RUSTY!=='undefined'&&p===RUSTY))return _eDrawPed(p,pl);
 if(p.eRow===undefined){p.eRow=p.cop?EPROW.cop:(p.guard||p.suit)?EPROW.guard:p.gang?EPROW.gang:EPROW['civ'+(1+(((p.x*3+p.y*5)|0)>>>0)%3)];if(p.eRow===undefined)p.eRow=-1}
 if(p.eRow<0)return _eDrawPed(p,pl);
 const down=p.st==='down',spd=hyp(p.vx||0,p.vy||0),col=down?5:spd>2?1+(Math.floor((p.ph||0)*.9)%4+4)%4:0,bs=p.kid?.7:1,S=44*bs;
 ctx.save();ctx.translate(p.x,p.y);if(down)ctx.globalAlpha=clamp(p.fade,0,1);
 ctx.save();ctx.rotate((p.a||0)+Math.PI/2);ctx.drawImage(im,col*70,p.eRow*70,70,70,-S/2,-S/2,S,S);if(p.flash>0){ctx.globalAlpha=.5;ctx.globalCompositeOperation='lighter';ctx.drawImage(im,col*70,p.eRow*70,70,70,-S/2,-S/2,S,S)}ctx.restore();
 if(down&&p.t>0){for(let k=0;k<3;k++){const a=GT*4+k*TAU/3;star(Math.cos(a)*8,-14+Math.sin(a)*3,2.6,'#ffc93c',true)}}
 ctx.restore();if(!down&&p.alarm>0&&typeof alarmMark==='function')alarmMark(p)};
/* load everything */
(()=>{if(typeof ETEX==='undefined')return;
 for(const k of ['grass','gravel','dirt','asph','hwy','chip','pave','conc','slab'])if(ETEX[k])eImg('t_'+k,ETEX[k]);
 ETEX.peopleRows.forEach((k,i)=>EPROW[k]=i);eImg('people',ETEX.people);
 for(const[k,src]of Object.entries(ETEX.faces))eImg('f_'+k,src);
 for(const r of ETEX.roofs)(r.p?EROOF.pitch:EROOF.flat).push(r);
 eImg('roofs',ETEX.roofAtlas);
 /* three of Eddy's building tops join the roof pools too */
 const extra=[['b1',1],['b2',1],['b4',0]];let n=0;const chk=setInterval(()=>{let all=true;for(const[k,pt]of extra){const im=EIM['f_'+k];if(!im){all=false;continue}if(!im._in){im._in=1;const c=document.createElement('canvas').getContext('2d');let avg=[128,128,128];try{c.canvas.width=c.canvas.height=1;c.drawImage(im,0,0,1,1);avg=[...c.getImageData(0,0,1,1).data].slice(0,3)}catch(e){}(pt?EROOF.pitch:EROOF.flat).push({im,x:0,y:0,w:im.naturalWidth,h:im.naturalHeight,c:avg})}}if(all||++n>40)clearInterval(chk)},250)})();

/* the screen-edge shading is a page layer now, so the canvas does not repaint it every frame */
(()=>{try{const c=document.getElementById('c');if(!c||!c.insertAdjacentElement)return;const v=document.createElement('div');v.id='vigcss';
 v.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:1;will-change:transform;display:none;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 58%,rgba(10,8,20,.34) 100%)';
 c.insertAdjacentElement('afterend',v);setInterval(()=>{const on=state==='play'&&!P.room&&!GFX.lite;const d=on?'block':'none';if(v.style.display!==d)v.style.display=d},300)}catch(e){}})();
