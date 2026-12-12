'use strict';
/* speed pass 8: fewer stalls while driving.
   1. The world-colour and hillshade layers were two or three brand new little canvases per ground tile (about 600 a minute
      when driving). They are now kept as plain pixel data and drawn through a few reused scratch canvases.
   2. The world-colour noise for a ground tile is worked out a few rows at a time, between other painting slices.
   3. Painting slices stop early once they have run for 3 ms (tree stamping used to run up to 19 ms in one go).
   4. The plain roads shown under a road tile that is still being painted used to stroke whole highways every frame;
      now each tile keeps the short pieces that cross it.
   5. The minimap no longer redraws the fog on the full-size island map; it builds its own small fog layer. */
let BJT=0;
const bjOver=()=>BJT>0&&performance.now()-BJT>3;
{const _b0=bjStep0;bjStep0=function(J){const p=BJT;BJT=performance.now();try{return _b0(J)}finally{BJT=p}}}

/* scratch canvases, reused (slot 0 and 1: world colour, 2: sea patches, 3: hillshade) */
const GGSCR=[];
function ggScratch(w,h,slot){let c=GGSCR[slot];if(!c){c=GGSCR[slot]=document.createElement('canvas');c.width=w;c.height=h}
 else if(c.width!==w||c.height!==h){c.width=w;c.height=h}return c}
function ggImData(w,h){return ggScratch(1,1,9).getContext('2d').createImageData(w,h)}
function ggBlitData(g,im,slot,x,y,w,h){const c=ggScratch(im.width,im.height,slot);c.getContext('2d').putImageData(im,0,0);g.drawImage(c,x,y,w,h)}

function ggMacroKey(x0,y0,w,h){const S=32,gx=Math.floor(x0/S)*S-S,gy=Math.floor(y0/S)*S-S,nw=Math.ceil((x0+w-gx)/S)+2,nh=Math.ceil((y0+h-gy)/S)+2;return{S,gx,gy,nw,nh,key:gx+','+gy+','+nw+','+nh}}
function* ggMacroPrep(x0,y0,w,h){const{S,gx,gy,nw,nh,key}=ggMacroKey(x0,y0,w,h);if(GGMC.has(key))return;
 const A=ggImData(nw,nh),B=ggImData(nw,nh);
 for(let j=0;j<nh;j++){for(let i=0;i<nw;i++){const x=gx+i*S,y=gy+j*S,dry=clamp((fbm(x*.00045,y*.00045,31)-.5)*3,-1,1),lt=(fbm(x*.0016+9,y*.0016-4,32)-.5)*2,o=(j*nw+i)*4;
   if(dry>0){A.data[o]=205;A.data[o+1]=190;A.data[o+2]=105;A.data[o+3]=dry*88}else{A.data[o]=25;A.data[o+1]=70;A.data[o+2]=25;A.data[o+3]=-dry*80}
   if(lt>0){B.data[o]=255;B.data[o+1]=255;B.data[o+2]=220;B.data[o+3]=lt*45}else{B.data[o+1]=20;B.data[o+3]=-lt*60}}
  if(j%4===3&&bjOver())yield}
 GGMC.set(key,{A,B});if(GGMC.size>160)GGMC.delete(GGMC.keys().next().value)}
ggMacro=function(g,x0,y0,w,h){const{S,gx,gy,nw,nh,key}=ggMacroKey(x0,y0,w,h);let E=GGMC.get(key);
 if(E&&!E.A)E=null;/* an old canvas entry */
 if(E){GGMC.delete(key);GGMC.set(key,E)}else{const it=ggMacroPrep(x0,y0,w,h);const pb=BJT;BJT=0;while(!it.next().done);BJT=pb;E=GGMC.get(key)}
 g.imageSmoothingEnabled=true;ggBlitData(g,E.A,0,gx-S/2,gy-S/2,nw*S,nh*S);ggBlitData(g,E.B,1,gx-S/2,gy-S/2,nw*S,nh*S)};

hillshade=function(g,x0,y0,w,h){const i0=Math.floor(x0/HGS)-1,j0=Math.floor(y0/HGS)-1,nw=Math.ceil(w/HGS)+3,nh=Math.ceil(h/HGS)+3,key=i0+','+j0+','+nw+','+nh;let E=GGHSC.get(key);
 if(E&&E.c!==undefined)E=null;
 if(E){GGHSC.delete(key);GGHSC.set(key,E)}else{const im=ggImData(nw,nh);let any=false;
  const hv=(i,j)=>i<0||j<0||i>=HGW||j>=HGH?0:HGT[j*HGW+i];
  for(let j=0;j<nh;j++)for(let i=0;i<nw;i++){const gi=i0+i,gj=j0+j,dx=hv(gi+1,gj)-hv(gi-1,gj),dy=hv(gi,gj+1)-hv(gi,gj-1),sh=clamp((dx+dy)*5.5,-.42,.32),o=(j*nw+i)*4;if(Math.abs(sh)<.006)continue;any=true;
   if(sh>0){im.data[o]=255;im.data[o+1]=248;im.data[o+2]=222;im.data[o+3]=sh*255}else{im.data[o]=18;im.data[o+1]=24;im.data[o+2]=44;im.data[o+3]=-sh*255}}
  E={im:any?im:null};GGHSC.set(key,E);if(GGHSC.size>160)GGHSC.delete(GGHSC.keys().next().value)}
 if(!E.im)return;g.imageSmoothingEnabled=true;ggBlitData(g,E.im,3,i0*HGS+HGS/2,j0*HGS+HGS/2,nw*HGS,nh*HGS)};

/* plain roads under an unfinished road tile: the pieces that cross the tile, built once per tile */
function plRuns(pts,X0,Y0,X1,Y1,p){let on=false;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];
  const hit=!((a[0]<X0&&b[0]<X0)||(a[0]>X1&&b[0]>X1)||(a[1]<Y0&&b[1]<Y0)||(a[1]>Y1&&b[1]>Y1));
  if(hit){if(!on){p.moveTo(a[0],a[1]);on=true}p.lineTo(b[0],b[1])}else on=false}}
const RQC=new Map();
function rqBuild(x0,y0,S){const k=x0+','+y0+','+S;let q=RQC.get(k);if(q){RQC.delete(k);RQC.set(k,q);return q}
 const m=300,X0=x0-m,Y0=y0-m,X1=x0+S+m,Y1=y0+S+m,rur=new Path2D(),hw=new Path2D(),sub=new Path2D(),rects=[];
 for(const r of RURP){if(r.x1<x0-80||r.x0>x0+S+80||r.y1<y0-80||r.y0>y0+S+80)continue;rur.moveTo(r.A.x,r.A.y);rur.lineTo(r.B.x,r.B.y)}
 for(const h of HPATHS){if(h.x1<x0-200||h.x0>x0+S+200||h.y1<y0-200||h.y0>y0+S+200)continue;plRuns(h.pts,X0,Y0,X1,Y1,hw)}
 for(const{S:Q}of SUBP){if(Q.x1<x0-200||Q.x0>x0+S+200||Q.y1<y0-200||Q.y0>y0+S+200)continue;if(Q.pts)plRuns(Q.pts,X0,Y0,X1,Y1,sub)}
 for(const C of CITIES){if(C.x0+C.w+200<x0||C.x0-200>x0+S||C.y0+C.h+200<y0||C.y0-200>y0+S)continue;
  for(const id of C.nodeIds){const n=NODES[id];if(!n.e.length||n.x<x0-B||n.x>x0+S+B||n.y<y0-B||n.y>y0+S+B)continue;for(const eid of n.e){const e=EDGES[eid];if(e.hw||e.sub||e.rural)continue;const o=NODES[other(e,id)];if(o.id<id)continue;rects.push(Math.min(n.x,o.x)-HR,Math.min(n.y,o.y)-HR,Math.abs(o.x-n.x)+ROAD,Math.abs(o.y-n.y)+ROAD)}}}
 q={rur,hw,sub,rects};RQC.set(k,q);if(RQC.size>48)RQC.delete(RQC.keys().next().value);return q}
drawRoadsQuick=function(x0,y0,S){const q=rqBuild(x0,y0,S);ctx.save();ctx.beginPath();ctx.rect(x0,y0,S,S);ctx.clip();ctx.lineCap='round';ctx.lineJoin='round';
 ctx.strokeStyle='#4b4a47';ctx.lineWidth=RUR;ctx.stroke(q.rur);
 ctx.strokeStyle='#3b3b43';ctx.lineWidth=HWW;ctx.stroke(q.hw);ctx.lineWidth=ROAD;ctx.stroke(q.sub);
 ctx.fillStyle='#3d3d44';const r=q.rects;for(let i=0;i<r.length;i+=4)ctx.fillRect(r[i],r[i+1],r[i+2],r[i+3]);
 ctx.restore()};

/* minimap: its own small fog layer, so the full-size island fog picture is only redrawn when the big map opens */
const MFOG=document.createElement('canvas');MFOG.width=MFOG.height=MINI.N;
miniBlit=function(cx,cy,span,dx,dy,S){const N=MINI.N,mx=cx*MAPS,my=cy*MAPS,sw=span*MAPS;
 if(sw>N*.8){ctx.drawImage(mapCv,mx-sw/2,my-sw/2,sw,sw,dx,dy,S,S);ctx.drawImage(fogMap(),mx-sw/2,my-sw/2,sw,sw,dx,dy,S,S);return}
 if((MINI.gen!==fogGen&&GT-(MINI.t||0)>(GFX.lite?2.5:.5))||Math.abs(mx-MINI.x)>N/2-sw/2-8||Math.abs(my-MINI.y)>N/2-sw/2-8){MINI.x=mx;MINI.y=my;MINI.gen=fogGen;MINI.t=GT;
  const g=MINI.cv.getContext('2d'),ox=Math.round(mx-N/2),oy=Math.round(my-N/2);MINI.ox=ox;MINI.oy=oy;g.fillStyle='#0b3a55';g.fillRect(0,0,N,N);g.drawImage(mapCv,ox,oy,N,N,0,0,N,N);
  const f=MFOG.getContext('2d'),fc=fogCanvas(),FS=FGS*MAPS,si0=Math.max(0,Math.floor(ox/FS)-1),sj0=Math.max(0,Math.floor(oy/FS)-1),si1=Math.min(FGX,Math.ceil((ox+N)/FS)+2),sj1=Math.min(FGY,Math.ceil((oy+N)/FS)+2);
  f.globalCompositeOperation='source-over';f.clearRect(0,0,N,N);f.imageSmoothingEnabled=true;
  if(si1>si0&&sj1>sj0){f.drawImage(fc,si0,sj0,si1-si0,sj1-sj0,si0*FS-ox,sj0*FS-oy,(si1-si0)*FS,(sj1-sj0)*FS);
   f.globalCompositeOperation='destination-in';f.drawImage(LANDMASK,ox,oy,N,N,0,0,N,N);f.globalCompositeOperation='source-over';g.drawImage(MFOG,0,0)}}
 ctx.drawImage(MINI.cv,mx-sw/2-MINI.ox,my-sw/2-MINI.oy,sw,sw,dx,dy,S,S)};

/* the tree pictures the countryside uses (118 kinds), made while the intro and title are showing rather than mid-drive */
const TREEWARM=[["","#45803c",20,3,1],["","#255024",20,0,1],["","#3a7135",20,1,1],["","#2f5f2c",20,0,1],["","#2a5427",20,2,1],["pine","#1f5a33",20,0,1],["pine","#1f5a33",20,3,1],["cab","#6f9a3a",20,0,1],["pine","#1f5a33",20,2,1],["pine","#1f5a33",20,1,1],["cab","#6f9a3a",20,3,1],["cab","#6f9a3a",20,2,1],["cab","#6f9a3a",20,1,1],["","#4d8c3c",20,1,1],["","#4d8c3c",20,0,1],["","#3c7a35",20,1,1],["","#3c7a35",20,3,1],["","#4d8c3c",20,2,1],["","#3c7a35",20,2,1],["","#4d8c3c",20,3,1],["","#3c7a35",20,0,1],["cab","#5e7a35",20,2,1],["cab","#5e7a35",20,1,1],["","#5e7a35",20,0,1],["cab","#5e7a35",20,3,1],["","#5e7a35",20,1,1],["cab","#5e7a35",20,0,1],["","#5e7a35",20,2,1],["","#5e7a35",20,3,1],["pine","#1b4f2d",14,3,3],["","#3d7d36",18,2,3],["cab","#6f9a3a",14,3,3],["pine","#1f5a33",14,2,3],["pine","#24603a",14,3,3],["pine","#1f5a33",14,3,3],["pine","#24603a",18,3,3],["","#4a9445",18,2,3],["pine","#1b4f2d",14,1,3],["","#3a8a3f",18,2,3],["pine","#24603a",14,2,3],["cab","#6f9a3a",14,1,3],["pine","#1f5a33",14,0,3],["","#3d7d36",22,1,3],["pine","#1b4f2d",18,1,3],["pine","#1b4f2d",14,2,3],["pine","#1f5a33",14,1,3],["pine","#1b4f2d",18,0,3],["","#4a9445",22,2,3],["","#2b6e35",22,2,3],["","#2f7a3a",18,3,3],["cab","#6f9a3a",10,1,3],["","#2f7a3a",22,2,3],["pine","#24603a",14,0,3],["pine","#24603a",14,1,3],["cab","#6f9a3a",14,2,3],["pine","#1f5a33",18,3,3],["","#4a9445",22,0,3],["pine","#1f5a33",18,2,3],["pine","#1b4f2d",14,0,3],["","#3a8a3f",22,0,3],["","#4a9445",18,1,3],["","#3a8a3f",22,2,3],["","#3a8a3f",14,0,3],["pine","#24603a",18,2,3],["","#3d7d36",18,0,3],["","#3d7d36",18,1,3],["cab","#6f9a3a",14,0,3],["","#3d7d36",22,3,3],["","#2b6e35",22,1,3],["","#2b6e35",18,3,3],["","#3d7d36",18,3,3],["","#3d7d36",22,0,3],["","#2f7a3a",14,1,3],["pine","#1b4f2d",18,2,3],["","#2f7a3a",18,0,3],["","#2b6e35",22,3,3],["","#2b6e35",18,1,3],["","#4a9445",18,3,3],["","#4a9445",18,0,3],["","#3a8a3f",18,3,3],["","#4a9445",22,3,3],["","#2f7a3a",18,1,3],["","#2f7a3a",22,1,3],["","#4a9445",14,3,3],["","#2f7a3a",18,2,3],["","#2f7a3a",22,3,3],["","#3a8a3f",22,1,3],["","#2b6e35",14,3,3],["","#4a9445",14,2,3],["","#3a8a3f",18,0,3],["pine","#1f5a33",18,1,3],["","#3d7d36",14,2,3],["pine","#1f5a33",18,0,3],["","#3d7d36",14,3,3],["","#2b6e35",18,2,3],["pine","#24603a",18,1,3],["pine","#1b4f2d",18,3,3],["","#2f7a3a",14,3,3],["","#2f7a3a",22,0,3],["palm","#3f8f3a",18,1,3],["cab","#6f9a3a",10,3,3],["","#2b6e35",14,2,3],["","#3d7d36",14,0,3],["cab","#6f9a3a",10,0,3],["","#2b6e35",18,0,3],["","#3a8a3f",22,3,3],["cab","#6f9a3a",10,2,3],["","#3a8a3f",18,1,3],["","#4a9445",14,0,3],["palm","#3f8f3a",22,1,3],["palm","#3f8f3a",18,0,3],["","#2b6e35",22,0,3],["","#3d7d36",22,2,3],["","#2b6e35",14,0,3],["","#3a8a3f",14,3,3],["pine","#24603a",18,0,3],["","#2b6e35",14,1,3],["","#3a8a3f",14,1,3]];
{const _u=update;update=function(){const r=_u.apply(this,arguments);
 if(TREEWARM.length&&(state==='title'||window.INTRO&&window.INTRO.on)){const t0=performance.now();while(TREEWARM.length&&performance.now()-t0<6){const a=TREEWARM.shift();try{ggTreeSprite(a[0],a[1],a[2],a[3],a[4])}catch(e){}}}
 return r};window.update=update}

/* 6. If one painting slice is held up for a long time (the graphics chip is behind), stop painting new tiles for a
      moment so the game keeps moving; tiles not painted yet show the plain map and roads meanwhile. */
let BJHOLD=0;
{const _s=bjStep;bjStep=function(J){const t=performance.now(),r=_s(J),d=performance.now()-t;if(d>45&&!WARM.on&&state!=='title')BJHOLD=performance.now()+Math.min(2500,d*2);return r}}
{const _r=bjRun;bjRun=function(list,until,max){if(performance.now()<BJHOLD)return;return _r(list,until,max)}}
