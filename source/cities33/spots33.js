/* ================= spots33: places the missions talk about that were not there =================
   Jarrah's gantry over the Westlander: there was none to see, and the place where you wait for the train was still the one from
   before the rails were laid again, a paddock five hundred steps from the line. The Dust Riders' clubhouse was an empty bit of
   street, and the Mangrove Docks had no dock. */
(function(){
'use strict';
if(typeof gantryPt!=='function'||typeof westR!=='function'||!westR()||typeof onHill32!=='function'||typeof mkCar!=='function'){console.warn('spots33: hooks missing');return}
/* the street lamps ask where every mission starts long before the new rails and stations exist, and both answers were remembered */
delete A6.gantry;delete A6.a7yard;
const Q=railAt(westR(),GANTRY_D),ca=Math.cos(Q.a),sa=Math.sin(Q.a);let S=0;
const side=()=>S||(S=gantryPt().s),at=(u,v)=>[Q.x+ca*u-sa*v*S,Q.y+sa*u+ca*v*S];
const poly=(q,c)=>{ctx.fillStyle=c;ctx.beginPath();q.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill()};
const box=(u0,v0,u1,v1,c)=>poly([at(u0,v0),at(u1,v0),at(u1,v1),at(u0,v1)],c);
const bar=(a,b,w,c,d)=>{ctx.lineCap='butt';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=c||'#343a42';ctx.lineWidth=w;ctx.stroke();ctx.strokeStyle=d||'#8b939e';ctx.lineWidth=w*.42;ctx.stroke()};
const U=26,V=33;/* the four posts: u along the track, v out from it */
/* the platform to wait on, its steps and the footings: under people and cars */
function ground(){const kx=sunX*.05,ky=sunY*.05,sh=q=>[q[0]+kx,q[1]+ky];
 ctx.globalAlpha=.8;poly([at(-U-4,V+4),at(U+4,V+4),at(U+4,V+36),at(-U-4,V+36)].map(sh),`rgba(10,12,24,${sunA})`);
 ctx.strokeStyle=`rgba(10,12,24,${sunA})`;ctx.lineWidth=5;ctx.beginPath();for(const u of[-U,U]){const a=at(u,-V),b=at(u,V);ctx.moveTo(a[0]+kx*2.4,a[1]+ky*2.4);ctx.lineTo(b[0]+kx*2.4,b[1]+ky*2.4)}ctx.stroke();ctx.globalAlpha=1;
 for(const u of[-U,U])for(const v of[-V,V]){box(u-6,v-6,u+6,v+6,'#6f6c64');box(u-4.6,v-4.6,u+4.6,v+4.6,'#9b978c')}
 box(-U-5,V+3,U+5,V+37,'#23272d');box(-U-3.4,V+4.6,U+3.4,V+35.4,'#565d66');
 ctx.strokeStyle='rgba(22,26,32,.55)';ctx.lineWidth=1;ctx.beginPath();for(let u=-U;u<=U;u+=4){const a=at(u,V+9),b=at(u,V+35);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1])}for(let v=V+13;v<V+35;v+=7){const a=at(-U-3,v),b=at(U+3,v);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1])}ctx.stroke();
 /* the edge to mind */
 box(-U-3.4,V+4.6,U+3.4,V+9,'#e2b23a');for(let u=-U-2;u<U;u+=8)poly([at(u,V+9),at(u+4,V+9),at(u+7,V+4.6),at(u+3,V+4.6)],'#22252a');
 for(let k=0;k<4;k++){box(U+5+k*5,V+12,U+10.4+k*5,V+32,'#23272d');box(U+5.6+k*5,V+12.8,U+9.8+k*5,V+31.2,['#7b838d','#6b727c','#5b626b','#4b5159'][k])}
 bar(at(-U-4,V+36),at(U+4,V+36),3);bar(at(-U-4,V+10),at(-U-4,V+36),3);for(const u of[-U-4,-U/3,U/3,U+4]){const q=at(u,V+36);ctx.fillStyle='#c9ced4';circ(q[0],q[1],2)}}
/* the frame over the line: above the wagons that pass under it */
function air(){const K=.055,top=(u,v)=>{const q=at(u,v);return[q[0]+(q[0]-cam.x)*K,q[1]+(q[1]-cam.y)*K]};
 for(const u of[-U,U])for(const v of[-V,V])bar(at(u,v),top(u,v),5);
 for(let k=0;k<4;k++){const a=-V+k*V/2,b=a+V/2,s=k%2?1:-1;bar(top(-U*s,a),top(U*s,b),2.4,'#3d434c','#767e89')}
 for(const v of[-V,V])bar(top(-U,v),top(U,v),4);for(const u of[-U,U]){bar(top(u,-V-3),top(u,V+3),6.4);const q=top(u,V+3),w=top(u,-V-3);ctx.fillStyle='#2b2f36';circ(q[0],q[1],3.4);circ(w[0],w[1],3.4)}
 const l=top(0,0),on=GT%1.6<.9;if(on){ctx.fillStyle='rgba(255,80,50,.22)';circ(l[0],l[1],10)}ctx.fillStyle='#2b2f36';circ(l[0],l[1],4.6);ctx.fillStyle=on?'#ff5a3c':'#7a2a20';circ(l[0],l[1],2.8)}
const lay=f=>{if(P.room||!vis(Q.x,Q.y,140))return;side();const z=typeof zIn==='function'&&zIn(Q.x,Q.y);ctx.save();try{f()}finally{ctx.restore();if(typeof zOut==='function')zOut(z)}};
{const _o=onHill32;onHill32=function(){const r=_o.apply(this,arguments);lay(ground);return r}}
{const _c=canopyDraw;window.canopyDraw=canopyDraw=function(){const r=_c.apply(this,arguments);if((cam.z||1)>.28)lay(air);return r}}
window.GANTRY33={x:Q.x,y:Q.y};
/* ---------- the Mangrove Docks: a jetty beside Croc's airboat ---------- */
if(typeof docksPt==='function'&&typeof writePier==='function')try{const d=docksPt(),w=nearestWater(d.x,d.y-60,600),a=Math.atan2(w.y-d.y,w.x-d.x),ux=Math.cos(a),uy=Math.sin(a);
 /* on whichever side of the boat has open water, and never where the boat lies */
 let b=null;for(const s of[1,-1])for(const o of[58,70,84]){const x=d.x-uy*o*s,y=d.y+ux*o*s;let n=0;for(let t=30;t<=170;t+=20)if(inWaterAt(x+ux*t,y+uy*t))n++;if(!b||n>b.n)b={x,y,n}}
 if(b&&b.n>4){let t0=0;while(t0>-70&&inWaterAt(b.x+ux*t0,b.y+uy*t0))t0-=8;const x1=b.x+ux*(t0-26),y1=b.y+uy*(t0-26),x2=b.x+ux*150,y2=b.y+uy*150;writePier(x1,y1,x2,y2,34);PIERS.push({x1,y1,x2,y2,w:34})}}catch(e){console.warn('spots33 docks',e)}
/* ---------- the Dust Riders' clubhouse, across the footpath from where Cutter meets you ---------- */
{const L=window.PLACES32,B=L&&L.B;if(B&&typeof riderClub==='function'){const c=riderClub(),X=c.x-8,Y=c.y+172,WOOD=['#3e2c22','#4c382c','#5f4838','#543e30'],night=()=>dark>.15;
 const neon=(t,x,y,s,k)=>{ctx.save();ctx.font=`${s}px Anton, Impact, sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';if(!GFX.lite&&night()){ctx.shadowColor=k;ctx.shadowBlur=12}ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=s/5;ctx.strokeText(t,x,y);ctx.fillStyle=k;ctx.fillText(t,x,y);ctx.restore()};
 L.add({id:'club33',n:"The Dust Riders' clubhouse",x:X,y:Y,walk:1,drive:1,zone:[-128,-120,128,86],area:[-128,-120,128,86],clear:[[-130,-122,130,88]],path:[[[[0,-60],[0,-112]],54,0,1]],
  solid:[[70,-84,40,15]],
  boxes:[{x:-98,y:-18,w:196,h:94,hf:.09,wall:WOOD,win:{gap:36,rows:1,lit:.8,off:'#262c32'},rk:2,roof(g,w,h){B.iron(g,w,h,'#5a4a42',false,16);B.rr(g,w/2-66,12,132,30,3,'rgba(20,12,10,.88)');g.strokeStyle='#b8322a';g.lineWidth=2;g.strokeRect(w/2-63,15,126,24);B.text(g,'CLUBHOUSE',w/2,h*.68,13,'#f0e4cc','#2a1814');B.vent(g,14,h-26,18);B.fan(g,w-28,h*.72,9)},
    top(rx,ry,s,b){neon('DUST RIDERS',rx+b.w*s/2,ry+27.5*s,17*s,'#ff6a4a')}}],
  lamps:[[-60,-36,110],[60,-36,110],[0,-92,110,'#ffb870']],
  crowd:{F:{x:X+10,y:Y-74,w:190,h:56},n:4,when:()=>true},yk:1.7,yr:[-140,-126,140,96],
  land(g){B.tracks(g,[[L.by.club33.path[0][0],54]],'#b8744c')},
  yard(g){for(let k=8;k>0;k--){g.fillStyle='rgba(176,104,66,.1)';rrect(g,-112-k*2,-104-k,224+k*4,186+k*2,28);g.fill()}B.rr(g,-112,-104,224,186,22,'#b8744c');g.save();rrect(g,-112,-104,224,186,22);g.clip();B.grain(g,-112,-104,224,186,700,['rgba(255,226,190,.14)','rgba(80,40,20,.14)'],1,4.4,77);for(const[x,y,r]of[[-56,-74,20],[-18,-62,15],[40,-66,16]])B.stain(g,x,y,r,'rgba(50,30,20,.16)');g.restore();
   /* the porch, with barrels, a bench and a pile of tyres */B.rect(g,-100,-20,200,5,'rgba(0,0,0,.26)');B.planks(g,-98,-44,196,26,'#73523a',7);B.rect(g,-98,-46,196,2.4,'#4a3222');for(const x of[-94,-46,46,94]){B.disc(g,x+2,-43,3.4,'rgba(0,0,0,.3)');B.disc(g,x,-45,3.2,'#4a3222')}B.barrel(g,-84,-31,7);B.barrel(g,-68,-32,7,'#6a4a30');B.sh(g,70,-84,40,15);B.planks(g,70,-84,40,15,'#8a6236',5);
   for(const[x,y]of[[94,-62],[104,-58],[97,-52]]){B.disc(g,x+1.4,y+2,6.4,'rgba(0,0,0,.28)');B.disc(g,x,y,6.2,'#26282c');B.disc(g,x,y,2.8,'#b8744c')}}});
 if(typeof parked==='function'){const _p=parked;parked=function(){const r=_p.apply(this,arguments);for(const x of[-80,-56,-32]){const q=mkCar('bike',X+x,Y-74,-PI/2,null);q.keep=true;q.parked=true}return r}}}}
window.SPOTS33=1;
})();
