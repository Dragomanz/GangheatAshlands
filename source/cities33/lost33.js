/* ================= lost33: after a hiccup of the graphics chip everything is painted again =================
   The ground, the roads, roofs, trees, cars, people, trains and writing are painted once and kept as pictures in the memory of the
   graphics chip. Now and then Windows restarts that chip's driver: after sleep, when its memory runs short, when a screen is plugged
   in. The browser then hands every picture back empty, and the game went on using the empty ones: missing roads, half buildings, bare
   ground, for as long as you played. Now each place that keeps pictures says how to let go of them (LOST33.add, which stands at
   the very top of the page), and when the browser reports a restart they are all let go and painted again in the next few frames.
   Small pictures made while the page is read are kept in ordinary memory instead, where nothing happens to them.
     LOST33.n   how often it has happened      LOST33.go()   do it now */
(function(){
'use strict';
const L=window.LOST33;L.err={};L.at=[];
const oops=(k,e)=>{if(!L.err[k])console.warn('lost33 '+k,e);L.err[k]=String(e&&e.stack||e).slice(0,300)};
/* the page has been read: from here on pictures live on the graphics chip again */
const late=()=>{L.early=0;HTMLCanvasElement.prototype.getContext=L.g0;RCV=null/* 63 MB that only the reading needed */};
if(document.readyState==='loading')addEventListener('DOMContentLoaded',late);else late();
/* ---------- what the main program keeps ---------- */
L.add(()=>{/* patterns and textures */PAT=null;GPAT=null;GRAILP=null;GRAINP=null;BIO_RP=null;GGRP.clear();GGWG.clear();
 /* what the ground is mixed from */GGMC.clear();GGHSC.clear();GMASK=null;GSB=null;BIO_SCR=null;GGSCR.length=0;
 /* cars, bikes, boats, aircraft, trees, roofs, writing, clouds */GGCS.cache.clear();GGCS.shadow.clear();GGB.clear();GGAIR.clear();GGT.clear();GGRF.map.clear();TXC.clear();TXSEEN.clear();CLOUD32.length=0;N21.cache.clear();
 /* the screen itself */VDK=null;COLD.fcv=null;KA.ck='';for(const k in SETC)delete SETC[k];resize();
 /* the fog on the maps */fogDrawn=-1;fogMapG=-1;FOGD=null;MINI.x=-1e9});
/* ---------- the big map: fifty million bytes, far too slow to paint again, so a packed copy waits in ordinary memory ---------- */
const MB=window.MB33,M=L.map={blob:null,busy:0};
const copy=()=>{if(M.blob||M.busy||!MB||window.LOAD32&&!LOAD32.done||!RMAP33.ok||window.BIG24&&!BIG24.mapDone)return;M.busy=1;const v=MB.v++;mapCv.toBlob(b=>{M.busy=0;if(b&&b.size>2e4)M.blob=b;else M.v=v},'image/webp',.96)};
{const t=setInterval(()=>{try{copy();if(M.blob)clearInterval(t)}catch(e){oops('copy',e);clearInterval(t)}},900)}
let job=0;const back=()=>{const g=mapCv.getContext('2d'),j=++job;M.busy=0;if(!M.blob){/* not packed yet: at least the land */g.setTransform(MAPS,0,0,MAPS,0,0);paintTerrain(g,0,0,WW,WH,false);g.setTransform(1,0,0,1,0,0);again();return}
 createImageBitmap(M.blob).then(im=>{if(j===job){g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='copy';g.drawImage(im,0,0);g.restore();again()}im.close()}).catch(e=>oops('map',e))};
L.add(back);
/* roofs that were put on it after the copy was made */
const again=()=>{for(const l of[buildings,typeof rounds!=='undefined'?rounds:[]])for(const b of l)if(b&&b._mp===MB.v)b._mp=0;MB.bi=MB.ri=0;MINI.x=-1e9};
/* ---------- the few pictures that are used again instead of made anew ----------
   The browser does not hand everything back at once: each picture comes back, empty, half a second after somebody first tried to paint on it. So these five paint themselves
   again when their own turn comes, and a little later somebody looks whether they really did */
const turn=(c,f)=>c.addEventListener('contextrestored',()=>{try{f()}catch(e){oops('turn',e)}}),fog=()=>{fogDrawn=-1;fogMapG=-1;MINI.x=-1e9};
turn(mapCv,back);turn(MINI.cv,fog);turn(MFOG,fog);turn(fogCv,fog);turn(fogMapC,fog);
const one=document.createElement('canvas').getContext('2d',{willReadFrequently:true}),blank=c=>{one.clearRect(0,0,1,1);one.drawImage(c,c.width>>1,c.height>>1,1,1,0,0,1,1);return!one.getImageData(0,0,1,1).data[3]};
const after=()=>{for(const ms of[700,1700,3500,7000])setTimeout(()=>{try{fog();if(blank(mapCv))back()}catch(e){oops('after',e)}},ms)};
/* ---------- all of it at once ---------- */
L.go=why=>{const t=performance.now();if(L.last&&t-L.last<350)return;L.last=t;L.n++;L.why=why;L.at.push(t);while(L.at.length>6)L.at.shift();for(const f of L.l)try{f()}catch(e){oops('drop',e)}
 CVPOOL.length=0;if(PT33)PT33.burst=5;probe();after();
 /* the third time in ten minutes: the chip has too much to hold. Simpler ground and a plain picture size from now on */
 if(L.at.length>2&&t-L.at[L.at.length-3]<6e5&&GFX.mode==='auto'){GFX.lite=true;GFX.lf=2;GFX.ceil=GFX.rs=Math.min(GFX.rs,1);resize()}};
cv.addEventListener('contextrestored',()=>L.go('restored'));
/* a browser that says nothing: when you come back to the page, look whether a small test picture is still there */
let pr=null;const probe=()=>{pr=document.createElement('canvas');pr.width=pr.height=256;const g=pr.getContext('2d');g.fillStyle='#4c8';g.fillRect(0,0,256,256)};
const look=()=>{try{if(!pr)return probe();const c=document.createElement('canvas');c.width=c.height=1;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(pr,0,0,1,1);if(!g.getImageData(0,0,1,1).data[3])L.go('silent')}catch(e){oops('look',e)}};
for(const[o,e]of[[document,'visibilitychange'],[window,'focus']])o.addEventListener(e,()=>{if(!document.hidden)setTimeout(look,600)});
})();
