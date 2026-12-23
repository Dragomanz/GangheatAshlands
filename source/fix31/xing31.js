/* ================= xing31: level crossings =================
   Wherever a line has to cross a road: the road carries on over the rails on rubber panels, with stop lines and painted RAIL X,
   red and white booms, crossbucks and flashing red lights with a bell. When a train is coming the lights start, the booms come
   down and the traffic stops and waits. You can drive through the booms, and they snap. Traffic waits until they are
   up again, and they only come down for a train that is really on its way. */
(function(){
'use strict';
if(!window.RAIL31||typeof EDGES==='undefined'){console.warn('xing31: hooks missing');return}
const L=window.XING31={list:[],err:{},broken:0};const oops=(k,e)=>{if(!L.err[k]){L.err[k]=1;console.warn('xing31 '+k,e)}};
const inTown=(x,y)=>CITIES.some(C=>x>C.x0-20&&x<C.x0+C.w+20&&y>C.y0-20&&y<C.y0+C.h+20);
/* find them: every place a road and a line meet above ground */
{const C=600,g=new Map();for(const e of EDGES){const A=NODES[e.a],B=NODES[e.b];for(let i=Math.floor((Math.min(A.x,B.x)-10)/C);i<=Math.floor((Math.max(A.x,B.x)+10)/C);i++)for(let j=Math.floor((Math.min(A.y,B.y)-10)/C);j<=Math.floor((Math.max(A.y,B.y)+10)/C);j++){const k=j*4096+i;let l=g.get(k);if(!l)g.set(k,l=[]);l.push(e)}}
 for(const R of RAILS)for(const[a,b]of R.top31||[])for(let d=a;d<b;d+=20){const p=railAt(R,d),q=railAt(R,Math.min(b,d+20));for(const e of g.get(Math.floor(p.y/C)*4096+Math.floor(p.x/C))||[]){const A=NODES[e.a],B=NODES[e.b],rx=q.x-p.x,ry=q.y-p.y,sx=B.x-A.x,sy=B.y-A.y,D=rx*sy-ry*sx;if(!D)continue;const t=((A.x-p.x)*sy-(A.y-p.y)*sx)/D,u=((A.x-p.x)*ry-(A.y-p.y)*rx)/D;if(t<0||t>=1||u<0||u>=1)continue;const x=p.x+rx*t,y=p.y+ry*t;if(inTown(x,y))continue;
   if(L.list.some(o=>o.R===R&&hyp(o.x-x,o.y-y)<46))continue;L.list.push({R,d:d+20*t,x,y,e,ux:e.ux,uy:e.uy,ta:p.a,W:e.hw?HWW:RUR,hw:!!e.hw,on:0,arm:0,t:0,bk:[0,0]})}}}
/* each side: s=1 for cars driving along +u, -1 for the other way. They keep left, so the boom stands on their left */
for(const X of L.list){const nx=-Math.sin(X.ta),ny=Math.cos(X.ta);X.n=[nx,ny];X.sd=[1,-1].map(s=>{const ux=X.ux*s,uy=X.uy*s,lx=uy,ly=-ux,un=ux*nx+uy*ny,ln=lx*nx+ly*ny,m=X.W/2+13;let k=0;const sg=Math.sign(un)||1;for(const l of[-X.W*.1,m])k=Math.max(k,(37+l*ln*sg)/Math.max(.25,Math.abs(un)));k=clamp(k,40,190);
  const px=X.x-ux*k+lx*m,py=X.y-uy*k+ly*m;return{s,ux,uy,lx,ly,k,m,px,py,ok:!(tAt(px,py)&(2|8192))&&!!(tAt(px,py)&1),len:X.W/2+9}});X.cl=Math.max(X.sd[0].k,X.sd[1].k)}
const G=1200,cell=new Map();for(const X of L.list){const k=Math.floor(X.x/G)+Math.floor(X.y/G)*4096;let l=cell.get(k);if(!l)cell.set(k,l=[]);l.push(X)}
L.near=(x,y,r)=>{const o=[];for(let i=Math.floor((x-r)/G);i<=Math.floor((x+r)/G);i++)for(let j=Math.floor((y-r)/G);j<=Math.floor((y+r)/G);j++){const l=cell.get(i+j*4096);if(l)for(const X of l)if(Math.abs(X.x-x)<r&&Math.abs(X.y-y)<r)o.push(X)}return o};
if(window.LAMPS29)for(const o of LAMPS29.all)for(const X of L.near(o.x,o.y,260))for(const q of X.sd)if(hyp(o.x-q.px,o.y-q.py)<34)o.ok=false;
/* ---------- is a train coming? ---------- */
const need=X=>{for(const T of TRAINS){if(T.R!==X.R||T.wreck)continue;const sp=Math.abs(T.sp===undefined?(T.wait>0?0:T.v):T.sp),dir=(T.sp<0?-1:1)*T.dir,len=(T.n||0)*80+70,nose=T.d+(T.sp<0?-T.dir*len:0),to=(X.d-nose)*dir;if(to<=40&&to>-len-60)return true;if(to>0&&sp>12&&to<Math.max(260,sp*4.6)&&!halts(T,nose,dir,to))return true}return false};
/* a train that is about to pull up at a platform short of the road is not coming yet */
const halts=(T,nose,dir,to)=>{if(T.drv||T.mis||T.coast||!window.TRAIN31||!TRAIN31.stops)return false;for(const sd of TRAIN31.stops(T)){if(T.last===sd)continue;const at=(sd-T.d)*T.dir+((T.n||0)*80+12)/2;if(at>-40&&at<to-30)return true}return false};
/* an ordinary driver, not chasing, not shoved into the boom by you */
const calm=c=>c.driver==='ai'&&!(c.rage>0)&&!(c.lastHitByPlayer&&GT-c.lastHitByPlayer<1.5);
const at=(X,q,c)=>{if(Math.abs(c.x-X.x)>260||Math.abs(c.y-X.y)>260)return false;const dx=c.x-(X.x-q.ux*q.k),dy=c.y-(X.y-q.uy*q.k),f=dx*q.ux+dy*q.uy,l=dx*q.lx+dy*q.ly;return Math.abs(f)<c.l/2+3&&l>-c.w/2-4&&l<q.m};
let act=[],tk=0,bell=0;
function upd(dt){act=L.near(cam.x,cam.y,1900);tk+=dt;let nd=1e9,nx=null;for(const X of act){const w=need(X);if(w){X.off=0;if(!X.on){X.on=1;X.t=0}}else if(X.on){X.off=(X.off||0)+dt;if(X.off>1.1)X.on=0}X.t+=dt;let under=false;if(X.on&&X.t>1.1&&X.arm<.6)for(const c of cars)if(calm(c)&&X.sd.some(q=>q.ok&&at(X,q,c)))under=true;X.arm=clamp(X.arm+(X.on&&X.t>1.1?(under&&X.t<6?0:dt/1.5):X.on?0:-dt/1.7),0,1);if(X.on){const d=hyp(X.x-cam.x,X.y-cam.y);if(d<nd){nd=d;nx=X}}
   for(let i=0;i<2;i++)if(X.bk[i]>0){X.bk[i]-=dt;if(X.bk[i]<=0&&hyp(X.x-cam.x,X.y-cam.y)<1500)X.bk[i]=2}
   if(X.arm>.55)for(const c of cars){if((c.alt||0)>.02||c.air>0||Math.abs(c.x-X.x)>260||Math.abs(c.y-X.y)>260||Math.abs(c.spd)<25)continue;X.sd.forEach((q,i)=>{if(!q.ok||X.bk[i]>0)return;const dx=c.x-(X.x-q.ux*q.k),dy=c.y-(X.y-q.uy*q.k),f=dx*q.ux+dy*q.uy,l=dx*q.lx+dy*q.ly;if(Math.abs(f)<c.l/2+3&&l>-c.w/2-4&&l<q.m){if(calm(c)){const v=c.vx*q.ux+c.vy*q.uy;if(f<-c.l*.2&&v>0){c.vx-=q.ux*v;c.vy-=q.uy*v;c.spd=0;c.x-=q.ux*Math.max(0,f+c.l/2+3);c.y-=q.uy*Math.max(0,f+c.l/2+3)}return}snap(X,i,c)}})}}
 if(nx&&nd<950){bell-=dt;if(bell<=0){bell=.36;L.dings=(L.dings||0)+1;if(window.TRAIN31&&TRAIN31.note){const g=.05*Math.pow(1-nd/950,1.6);TRAIN31.note(1180,.22,g,'triangle');TRAIN31.note(1770,.14,g*.5,'sine')}}}}
function snap(X,i,c){X.bk[i]=40;L.broken++;const q=X.sd[i],v=c.spd;c.hp-=3;if(c===P.car){shake=Math.max(shake,4);sfx('crash',.5);P.st.booms=(P.st.booms|0)+1}else sfx('crash',vol(X.x,X.y)*.4);for(let k=0;k<9;k++){const l=q.m-k*q.len/9,x=X.x-q.ux*q.k+q.lx*l,y=X.y-q.uy*q.k+q.ly*l;part(x,y,c.vx*.5+R(-60,60),c.vy*.5+R(-60,60),R(.5,1.1),R(2.5,5),k%2?'#d7263d':'#f4f4f0','spark')}}
/* traffic: how far to the line for a car driving along (ux,uy), or -1 when it may go */
L.stop=(c,ux,uy)=>{for(const X of act){const dx=X.x-c.x,dy=X.y-c.y;if(dx*dx+dy*dy>260000)continue;const al=Math.abs(X.ux*ux+X.uy*uy);if(al<.9)continue;const f=dx*ux+dy*uy,l=Math.abs(-dx*uy+dy*ux);if(l>X.W*.7)continue;const q=X.ux*ux+X.uy*uy>0?X.sd[0]:X.sd[1],to=f-q.k-14-c.l/2;if(to<-16||to>460)continue;
  if(X.on||X.arm>.25){/* too close to pull up when the lights start: carry on */if(X.on&&X.arm<.05&&X.t<1.1&&to<c.spd*c.spd/520)continue;return Math.max(0,to)}/* and never queue across the rails */for(const o of cars){if(o===c||o.dead||Math.abs(o.spd)>30)continue;const ox=o.x-X.x,oy=o.y-X.y,g=ox*ux+oy*uy;if(g>-q.k&&g<q.k+75&&Math.abs(-ox*uy+oy*ux)<X.W*.5&&(-ox*uy+oy*ux)*(-(c.x-X.x)*uy+(c.y-X.y)*ux)>0)return Math.max(0,to)}}return-1};
/* ---------- the road over the rails, painted into the road picture ---------- */
L.ground=()=>{for(const X of L.near(cam.x,cam.y,1e5))if(vis(X.x,X.y,420))try{panel(X)}catch(e){oops('ground',e)}};
function panel(X){const{ux,uy,W}=X,ra=Math.atan2(uy,ux),sn=Math.abs(Math.sin(X.ta-ra))||.3,co=Math.cos(X.ta-ra)/sn*Math.sign(Math.sin(X.ta-ra));ctx.save();ctx.translate(X.x,X.y);ctx.rotate(ra);ctx.lineCap='butt';ctx.lineJoin='miter';
 /* a slanted band across the road: |v| from the rails, along the line */
 const band=(a,b,w,c)=>{ctx.fillStyle=c;ctx.beginPath();const p=(v,h)=>{ctx.lineTo(v/sn+h*co,h)};p(a,-w);p(b,-w);p(b,w);p(a,w);ctx.closePath();ctx.fill()};
 band(-27,27,W/2+5,'#8a8479');band(-25,25,W/2,'#35363c');
 for(const[a,b]of[[-24,-10.5],[-3.6,3.6],[10.5,24]]){band(a,b,W/2-1,'#26272c');ctx.save();ctx.beginPath();for(const[v,h]of[[a,-W/2],[b,-W/2],[b,W/2],[a,W/2]])ctx.lineTo(v/sn+h*co,h);ctx.closePath();ctx.clip();ctx.strokeStyle='rgba(255,255,255,.07)';ctx.lineWidth=1;ctx.beginPath();for(let h=-W/2;h<W/2;h+=6){ctx.moveTo(a/sn+h*co,h);ctx.lineTo(b/sn+h*co,h)}ctx.stroke();ctx.strokeStyle='rgba(0,0,0,.5)';ctx.lineWidth=1.2;ctx.beginPath();for(let h=-W/2;h<=W/2;h+=24){ctx.moveTo(a/sn+h*co,h);ctx.lineTo(b/sn+h*co,h)}ctx.stroke();ctx.restore()}
 for(const v of[-7,7]){band(v-3,v+3,W/2,'#17181b');band(v-1.7,v+1.7,W/2,'#7b8087');band(v-.7,v+.7,W/2,'#e9edf0')}
 for(const s of[-1,1])band(s*25-1,s*25+1,W/2-2,'#d9b43c');
 ctx.restore();
 for(const q of X.sd){ctx.save();ctx.translate(X.x-q.ux*q.k,X.y-q.uy*q.k);ctx.rotate(Math.atan2(q.uy,q.ux));/* local x: ahead, local -y: the driver's left */
  ctx.fillStyle='#ecebe4';ctx.globalAlpha=.9;ctx.fillRect(-16,-W/2+5,6,W/2-8);if(X.hw){for(let v=-W/2+6;v<-6;v+=9)ctx.fillRect(-26,v,4,5);/* RAIL X on the way in */ctx.save();ctx.translate(-104,-W/4-1);ctx.lineWidth=4.4;ctx.strokeStyle='#ecebe4';ctx.beginPath();ctx.moveTo(-26,-15);ctx.lineTo(26,15);ctx.moveTo(-26,15);ctx.lineTo(26,-15);ctx.stroke();ctx.rotate(PI/2);ctx.fillStyle='#ecebe4';ctx.font='900 17px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('R',-14,1);ctx.fillText('R',14,1);ctx.restore()}
  ctx.globalAlpha=1;ctx.restore();
  if(q.ok){ctx.fillStyle='#9c968a';ctx.fillRect(q.px-9,q.py-9,18,18);ctx.fillStyle='#b9b3a6';ctx.fillRect(q.px-7.5,q.py-7.5,15,15)}}
 }
/* ---------- masts, lights and booms, standing up ---------- */
const up=(x,y,z)=>[cam.x+(x-cam.x)*(1+z),cam.y+(y-cam.y)*(1+z)];
function posts(){const night=dark>.18;for(const X of act){if(!vis(X.x,X.y,330))continue;const on=typeof zIn==='function'?zIn(X.x,X.y):false;try{const fl=X.on&&((X.t*1.9)%1<.5);
  X.sd.forEach((q,i)=>{if(!q.ok)return;const A=X.arm,bx=q.px,by=q.py,seg=(l,z)=>up(bx-q.lx*l,by-q.ly*l,z);
   /* the boom swings up beside the mast: its tip rises as it comes in towards the post */
   const br=X.bk[i]>0,ln=br?11:q.len,ang=(1-A)*1.42,z0=.03,N=br?1:7,tip=k=>{const l=k*ln/N;return seg(6+l*Math.cos(ang),z0+l*Math.sin(ang)*.0021)};
   ctx.strokeStyle='rgba(10,12,30,.28)';ctx.lineWidth=5;ctx.lineCap='butt';ctx.beginPath();{const a=tip(0),b=tip(N),o=4+Math.sin(ang)*26;ctx.moveTo(a[0]+4,a[1]+4);ctx.lineTo(b[0]+o,b[1]+o)}ctx.stroke();
   /* mast */const b0=[bx,by],t=up(bx,by,.085);ctx.strokeStyle='#2c2e34';ctx.lineWidth=5.4;ctx.beginPath();ctx.moveTo(b0[0],b0[1]);ctx.lineTo(t[0],t[1]);ctx.stroke();ctx.strokeStyle='#c9ccd0';ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(b0[0],b0[1]);ctx.lineTo(t[0],t[1]);ctx.stroke();
   /* gear box and counterweight */const g=up(bx,by,.02);ctx.save();ctx.translate(g[0],g[1]);ctx.rotate(Math.atan2(q.uy,q.ux));ctx.fillStyle='#1f2126';rrect(ctx,-6.5,-7,13,14,2);ctx.fill();ctx.fillStyle='#8b9097';rrect(ctx,-5.2,-5.8,10.4,11.6,1.6);ctx.fill();ctx.restore();
   for(let k=0;k<N;k++){const a=tip(k),b=tip(k+1);ctx.strokeStyle='#23242a';ctx.lineWidth=6.2;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();ctx.strokeStyle=k%2?'#f6f4ee':'#d8232f';ctx.lineWidth=4.4;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
   if(!br)for(const k of[N*.45,N])if(X.on){const a=tip(k);ctx.fillStyle=fl===(k===N)?'#ff4a3a':'#5a1512';circ(a[0],a[1],2.4)}
   /* crossbuck and the two lamps, facing the road */const lx=q.lx,ly=q.ly,h=up(bx,by,.062);for(const s of[-1,1]){const x=h[0]+lx*s*8.5,y=h[1]+ly*s*8.5,lit=X.on&&(s>0)===fl;ctx.fillStyle='#101114';circ(x,y,5.6);ctx.fillStyle=lit?'#ff3b2c':'#5b1613';circ(x,y,3.7);if(lit){ctx.fillStyle='#ffd0c4';circ(x,y,1.6)}}
   ctx.save();ctx.translate(t[0],t[1]);ctx.rotate(Math.atan2(ly,lx));for(const r of[.55,-.55]){ctx.save();ctx.rotate(r);ctx.fillStyle='#15161a';rrect(ctx,-15,-3.2,30,6.4,1.4);ctx.fill();ctx.fillStyle='#f7f5ee';rrect(ctx,-14,-2.3,28,4.6,1);ctx.fill();ctx.fillStyle='#d8232f';ctx.fillRect(-14,-2.3,3,4.6);ctx.fillRect(11,-2.3,3,4.6);ctx.restore()}ctx.restore();
   if(X.on&&typeof lampGlow31==='undefined'&&(night||fl)){ctx.save();ctx.globalCompositeOperation='lighter';const x=h[0]+lx*(fl?8.5:-8.5),y=h[1]+ly*(fl?8.5:-8.5),r=night?46:20,gr=ctx.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,'rgba(255,60,40,'+(night?.55:.35)+')');gr.addColorStop(1,'rgba(255,40,20,0)');ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore()}})}finally{if(typeof zOut==='function')zOut(on)}}}
{const _u=trainUpd;trainUpd=function(dt){_u.apply(this,arguments);try{upd(dt)}catch(e){oops('upd',e)}}}
{const _a=eggsDrawAir;eggsDrawAir=function(){try{posts()}catch(e){oops('draw',e)}_a.apply(this,arguments)}}
L.need=need;L.snap=snap;Object.defineProperty(L,'act',{get:()=>act});
console.log('xing31: '+L.list.length+' level crossings');
})();
