/* v2.4: the new graphics. Three looks for the world on one shared layer of detail, all switchable while you play:
     LOOK32.set('now' | 'A' | 'B' | 'C')      A sunny and real, B comic book, C neon sunset
   What each one adds to 'now': street furniture, gardens, driveways, road markings, awnings, plants and stones out of town
   (all placed once from a fixed seed), roofs and walls with real detail, new trees and new ground textures.
   Flat things are painted into the cached ground tiles, standing things are stamped from one sprite sheet. */
(()=>{'use strict';
if(typeof drawRoadsStaticG!=='function'||typeof ggRoof!=='function'){console.warn('look32: hooks missing');return}
const LK=window.LOOK32={look:'now',cast:'now',on:false,err:{},names:{now:'As it was',A:'Sunny',B:'Comic book',C:'Neon sunset'}};
const oops=(k,e)=>{if(!LK.err[k])console.warn('look32 '+k,e);LK.err[k]=String(e&&e.stack||e).slice(0,300)};
let S='A',g=null;/* the look being painted, and where */
const INK='#1b1430';
/* ---------- colour ---------- */
const HX=new Map(),rgb=c=>{let r=HX.get(c);if(r)return r;let m=/^#([0-9a-f]{6})$/i.exec(c),v;if(m){v=parseInt(m[1],16);r=[v>>16,v>>8&255,v&255]}else if((m=/^#([0-9a-f]{3})$/i.exec(c)))r=[...m[1]].map(q=>parseInt(q+q,16));else r=null;HX.set(c,r);return r};
const hex=(r,q,b)=>'#'+[r,q,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const p=rgb(a),q=rgb(b);return p&&q?hex(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t):a};
function sat(c,ks,kl){const p=rgb(c);if(!p)return c;const l=p[0]*.3+p[1]*.59+p[2]*.11;return hex((l+(p[0]-l)*ks)*kl[0]+kl[1],(l+(p[1]-l)*ks)*kl[0]+kl[1],(l+(p[2]-l)*ks)*kl[0]+kl[1])}
const GC={A:new Map(),B:new Map(),C:new Map()};
/* every colour goes through here once per look */
function col(c){const M=GC[S];let r=M.get(c);if(r!==undefined)return r;const p=rgb(c);
 if(!p)r=c;else if(S==='A')r=sat(c,.76,[.965,5]);else if(S==='B')r=sat(c,1.55,[1.02,14]);
 else r=hex(p[0]*.68+18,p[1]*.54+8,p[2]*.72+48);
 if(M.size>900)M.clear();M.set(c,r);return r}
const dk=(c,t)=>mix(c,S==='C'?'#120428':S==='B'?'#2a1a5e':'#10131c',t),lt=(c,t)=>mix(c,S==='C'?'#ffb27a':'#ffffff',t);
/* ---------- the pencil: shapes that know which look they are in ---------- */
const box=(x,y,w,h,r)=>{g.beginPath();r?g.roundRect(x,y,w,h,Math.min(r,w/2,h/2)):g.rect(x,y,w,h)};
function fin(c,k=1){g.fillStyle=col(c);g.fill();if(S==='B'){g.strokeStyle=INK;g.lineWidth=.95*k;g.stroke()}else{g.strokeStyle=S==='A'?'rgba(12,14,22,.34)':'rgba(10,0,34,.62)';g.lineWidth=.42*k;g.stroke()}}
const R=(x,y,w,h,c,r=0,k=1)=>{box(x,y,w,h,r);fin(c,k);
  if(w>3&&h>3){g.fillStyle=S==='B'?'rgba(255,255,255,.5)':S==='A'?'rgba(255,255,255,.2)':'rgba(255,150,90,.38)';g.fillRect(x+.7,y+.7,w-1.6,Math.min(1,h*.16));g.fillRect(x+.7,y+.7,Math.min(.9,w*.14),h-1.6);g.fillStyle=S==='B'?'rgba(40,20,90,.24)':'rgba(0,0,0,.16)';g.fillRect(x+.8,y+h-h*.24,w-1.6,h*.24-.5)}},
 F=(x,y,w,h,c)=>{g.fillStyle=col(c);g.fillRect(x,y,w,h)},
 C=(x,y,r,c,k=1)=>{g.beginPath();g.arc(x,y,r,0,TAU);fin(c,k);if(r>1.8){g.fillStyle=S==='B'?'rgba(255,255,255,.55)':S==='A'?'rgba(255,255,255,.22)':'rgba(255,150,90,.42)';g.beginPath();g.arc(x-r*.32,y-r*.34,r*.34,0,TAU);g.fill()}},
 D=(x,y,r,c)=>{g.fillStyle=col(c);g.beginPath();g.arc(x,y,r,0,TAU);g.fill()},
 P=(p,c,k=1)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();fin(c,k)},
 E=(x,y,a,b,t,c,k=1)=>{g.beginPath();g.ellipse(x,y,a,b,t,0,TAU);fin(c,k)},
 L=(p,c,w)=>{const go=()=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()};if(S==='B'){g.strokeStyle=INK;g.lineWidth=w+1.3;go()}g.strokeStyle=col(c);g.lineWidth=w;go()},
 /* the shadow under something z units tall: soft in A, a flat shape in B, long and violet in C */
 SH=(x,y,w,h,z=3,r=2)=>{g.fillStyle=S==='A'?'rgba(14,18,34,.20)':S==='B'?'rgba(38,24,92,.36)':'rgba(14,0,48,.36)';if(S==='B'){box(x+z*.55,y+z*.7,w,h,r);g.fill()}else{const k=S==='C'?1.7:1;for(const q of[.45,1]){box(x+z*.5*q*k,y+z*.62*q,w+z*.12*q,h+z*.12*q,r+q);g.fill()}}},
 SC=(x,y,r,z=3)=>{g.fillStyle=S==='A'?'rgba(14,18,34,.20)':S==='B'?'rgba(38,24,92,.36)':'rgba(14,0,48,.36)';const k=S==='C'?1.7:1;for(const q of S==='B'?[1]:[.45,1]){g.beginPath();g.arc(x+z*.5*q*k,y+z*.62*q,r*(1+.04*q),0,TAU);g.fill()}},
 GL=(x,y,r,c)=>{if(S!=='C')return;const q=g.createRadialGradient(x,y,0,x,y,r),p=rgb(c);q.addColorStop(0,`rgba(${p},.55)`);q.addColorStop(1,`rgba(${p},0)`);g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.restore()};
/* ---------- the things themselves: [width, depth, how many kinds, painter]. "Front" is up the page ---------- */
const FLO=['#ff5d8f','#ffd23f','#ffffff','#ff8a3d','#b06cff','#ff4757','#7ec8ff'];
const leafy=(x,y,r,c,s)=>{D(x+r*.18,y+r*.24,r,dk(c,.5));for(let k=0;k<6;k++){const a=k/6*TAU+s;D(x+Math.cos(a)*r*.45,y+Math.sin(a)*r*.45,r*.62,k<3?dk(c,.12):c)}if(S==='B'){g.strokeStyle=INK;g.lineWidth=.8;for(let k=0;k<6;k++){const a=k/6*TAU+s;g.beginPath();g.arc(x+Math.cos(a)*r*.45,y+Math.sin(a)*r*.45,r*.62,a-1,a+1);g.stroke()}}D(x-r*.25,y-r*.3,r*.42,lt(c,.22));D(x-r*.3,y-r*.36,r*.2,lt(c,.4))};
const blooms=(x,y,w,h,n,s,c)=>{for(let k=0;k<n;k++){const px=x+h2(k,s,1)*w,py=y+h2(k,s,2)*h,f=c||FLO[Math.floor(h2(k,s,3)*FLO.length)];D(px+.35,py+.45,1.15,'#2c4a22');D(px,py,1.1,f);D(px-.1,py-.1,.42,f==='#ffffff'?'#ffd23f':'#fff3c0')}};
const PR={
 bench:[28,12,2,v=>{SH(-12,-3.5,24,8,4);for(const x of[-10,8])R(x,-3.6,2,8,'#4a4e57');for(let k=0;k<3;k++)R(-12,-3+k*2.4,24,1.9,v?'#b57b45':'#8d5f3a',.6,.8);R(-12,3.9,24,1.7,v?'#9b6637':'#74492a',.6,.8)}],
 bin:[9,9,3,v=>{SC(0,0,3.6,4);C(0,0,3.6,['#2f7d4f','#3d4656','#d0552f'][v]);C(0,0,2.3,'#1c2028',.6);R(-3.2,-.8,6.4,1.6,['#54b57c','#69768c','#ff8b5e'][v],.6,.6)}],
 hydrant:[8,8,1,()=>{SC(0,0,2.4,3);R(-3.4,-.9,6.8,1.8,'#c92f2f',.7,.7);C(0,0,2.3,'#e2403a');C(0,0,1.1,'#ffb199',.5)}],
 post:[11,10,1,()=>{SH(-4,-3.4,8,7,5);R(-4,-3.4,8,7,'#d6263a',1.6);F(-2.9,-2.3,5.8,1.2,'#5a0d18');F(-2.6,.4,5.2,1.6,'#ffe9c9')}],
 meter:[6,6,1,()=>{SC(0,0,1.6,5);C(0,0,1.7,'#7b8696');D(0,-.3,.8,'#1f2b3a')}],
 power:[14,10,2,v=>{SH(-6,-3.6,12,7.4,4);R(-6,-3.6,12,7.4,v?'#7e8f76':'#98a0a8',.7);L([[0,-3],[0,3.2]],'#59615a',.6);F(2,-.8,1.2,1.8,'#ffd23f')}],
 papers:[12,8,2,v=>{for(const[x,c]of[[-4.6,'#2f6fd0'],[.6,'#e8b021']]){SH(x,-2.6,4.4,5.4,3);R(x,-2.6,4.4,5.4,c,.6);F(x+.8,-1.6,2.8,2,'#f3efe4')}}],
 phone:[13,13,1,()=>{SH(-5,-5,10,10,7);R(-5,-5,10,10,'#d6263a',.8);R(-3.6,-3.6,7.2,7.2,'#9fd3e6',.6,.6);L([[0,-3.4],[0,3.4]],'#fff',.6);L([[-3.4,0],[3.4,0]],'#fff',.6);GL(0,0,16,'#ff6a8a')}],
 aframe:[11,10,3,v=>{SH(-4,-2.6,8,5.4,3);R(-4,-2.6,8,2.6,['#26323f','#e4572e','#2a9d6f'][v],.4,.8);R(-4,.1,8,2.6,['#3b4a5a','#ff7a4d','#44c08d'][v],.4,.8);F(-2.8,1,5.6,.7,'#fff')}],
 bikes:[30,14,2,v=>{for(let k=0;k<3;k++){const x=-9+k*9,c=['#e0483b','#2f7fd6','#35b37a','#f2b62c'][(k+v)%4];SH(x-1,-5,2.4,10,2);L([[x,-5.4],[x,5.4]],'#20242c',1.3);L([[x,-3],[x,3]],c,1.7);L([[x-2.6,-2.6],[x+2.6,-2.6]],'#c9ced6',.9);E(x,3,1,1.7,0,'#1d1d22',.5)}L([[-13,0],[13,0]],'#aab3bd',1)}],
 shelter:[50,20,2,v=>{SH(-22,-6.5,44,13,8);R(-22,-6.5,44,13,v?'#2f8f83':'#3a6ea5',1.6);for(let k=0;k<5;k++)R(-20+k*8.2,-5,7.2,10,v?'#8ddbd0':'#a9cdea',.6,.6);R(-22,4.4,44,2.1,'#e9edf0',.6,.7);R(16,-6,5,11.8,'#ffd23f',.5,.8);F(17,-4,3,1,'#26323f');F(17,-2,3,1,'#26323f');GL(0,0,34,'#ffd27a')}],
 stop:[8,8,1,()=>{SC(0,0,1.3,7);C(0,0,1.2,'#7b8696',.6);R(-2.8,-3.6,5.6,4,'#ffd23f',.6,.8);F(-1.8,-2.6,3.6,.9,'#1f2b3a')}],
 pitl:[17,17,3,v=>{R(-7.5,-7.5,15,15,'#c9c2b4',1.4,.8);R(-6,-6,12,12,'#5b4230',1,.6);for(let k=0;k<16;k++)D(-5+h2(k,v,5)*10,-5+h2(k,v,6)*10,.7+h2(k,v,7)*.6,['#7a5a40','#46321f','#8d6a48'][k%3]);blooms(-5.4,-5.4,10.8,10.8,v?9:0,v+4);if(!v)for(let k=0;k<4;k++)leafy([-4,4,-4,4][k],[-4,-4,4,4][k],2,'#4f8a3c',k)}],
 planter:[28,12,3,v=>{SH(-12,-4,24,8,4);R(-12,-4,24,8,['#b06a48','#8c8f94','#6f5540'][v],1.2);R(-10.6,-2.7,21.2,5.4,'#4a3422',.8,.5);for(let k=0;k<6;k++)leafy(-9+k*3.6,h2(k,v,8)*2-1,2.3,['#4f9a44','#3f8a4a','#6ba53f'][(k+v)%3],k);blooms(-10,-2.6,20,5.2,12,v+9)}],
 pot:[12,12,4,v=>{SC(0,0,4,4);C(0,0,4,['#c2683f','#3b6ea8','#e8e2d2','#6b4a7a'][v]);D(0,0,2.9,'#46321f');leafy(0,0,4.2,['#4f9a44','#6ba53f','#3f8a4a','#5b9a5a'][v],v);if(v%2)blooms(-3,-3,6,6,6,v+20)}],
 cafe:[34,34,4,v=>{const c=['#e0483b','#2f7fd6','#f2b62c','#2a9d6f'][v];for(let k=0;k<4;k++){const a=k*PI/2+.78;SC(Math.cos(a)*9.5,Math.sin(a)*9.5,2.7,2);C(Math.cos(a)*9.5,Math.sin(a)*9.5,2.7,'#6a4a33')}SC(0,0,11,7);for(let k=0;k<8;k++){g.beginPath();g.moveTo(0,0);g.arc(0,0,11,k*PI/4,(k+1)*PI/4);g.closePath();g.fillStyle=col(k%2?'#fbf4e6':c);g.fill()}g.strokeStyle=S==='B'?INK:'rgba(0,0,0,.3)';g.lineWidth=S==='B'?1:.5;g.beginPath();g.arc(0,0,11,0,TAU);g.stroke();g.beginPath();for(let k=0;k<8;k++){g.moveTo(0,0);g.lineTo(Math.cos(k*PI/4)*11,Math.sin(k*PI/4)*11)}g.lineWidth*=.5;g.stroke();g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.arc(0,0,11,.1,PI*.95);g.closePath();g.fill();C(0,0,1.2,'#fff',.5);GL(0,0,20,'#ffb35a')}],
 crates:[24,20,3,v=>{const A=[[-9,-6],[0,-7],[-6,1],[4,2]].slice(0,3+v%2);for(const[x,y]of A){SH(x,y,8.4,8,4);R(x,y,8.4,8,v===2?'#3f6fb0':'#b98a52',.5);L([[x+.8,y+.8],[x+7.6,y+7.2]],v===2?'#2f568c':'#8b6236',.8);L([[x+.6,y+4],[x+7.8,y+4]],v===2?'#2f568c':'#8b6236',.7)}}],
 pallet:[22,18,2,v=>{for(let q=0;q<=v;q++){const o=q*1.6;SH(-8+o,-6-o,16,12,2);for(let k=0;k<5;k++)R(-8+o,-6-o+k*2.5,16,1.9,q?'#c79a63':'#a87c4a',.2,.7)}}],
 skip:[36,20,3,v=>{const c=['#2f8f57','#c8772e','#3f6fb0'][v];SH(-15,-7,30,14,7);R(-15,-7,30,14,c,1);R(-13,-5.2,26,10.4,'#2b2d31',.6,.7);for(let k=0;k<12;k++)E(-11+h2(k,v,30)*22,-3.6+h2(k,v,31)*7,2+h2(k,v,32)*1.8,1.4+h2(k,v,33),h2(k,v,34)*3,['#e8e2d2','#8d6a48','#1d1d22','#6a88a8','#b0543a','#d9c26a'][k%6],.5);R(-15.8,-3,1.8,6,dk(c,.4),.3,.5);R(14,-3,1.8,6,dk(c,.4),.3,.5)}],
 cone:[8,8,1,()=>{SC(0,0,2.4,3);R(-3,-3,6,6,'#d9531e',.8);C(0,0,2,'#ff8a3d',.7);C(0,0,1.2,'#fff',.4);D(0,0,.6,'#d9531e')}],
 bollard:[6,6,2,v=>{SC(0,0,1.8,4);C(0,0,1.9,v?'#ffd23f':'#454b56');C(0,0,.9,v?'#26262b':'#aeb6c2',.4)}],
 vend:[13,11,2,v=>{SH(-5,-4,10,8,6);R(-5,-4,10,8,v?'#2f6fd0':'#d6263a',.8);F(-4,2.2,8,1.4,'#fff3c9');GL(0,5,16,v?'#5ab0ff':'#ff6a6a')}],
 ac:[16,13,1,()=>{SH(-6,-4.6,12,9.2,3);R(-6,-4.6,12,9.2,'#c5cbd2',.8);C(-1.6,0,3.5,'#3a4048',.6);L([[-5,0],[1.8,0]],'#8b939e',.5);L([[-1.6,-3.4],[-1.6,3.4]],'#8b939e',.5)}],
 /* gardens */
 letter:[7,7,3,v=>{SC(0,0,1.4,4);R(-2,-2.6,4,5.2,['#f2f2ee','#26323f','#c94b3f'][v],.7,.8);F(-1.3,-2,2.6,.7,'#111')}],
 tramp:[38,38,1,()=>{SC(0,0,15,5);C(0,0,15.4,'#2f7fd6');C(0,0,12.6,'#22262e',.7);for(let k=0;k<20;k++){const a=k/20*TAU;L([[Math.cos(a)*12.8,Math.sin(a)*12.8],[Math.cos(a)*14.4,Math.sin(a)*14.4]],'#dfe6ee',.4)}g.fillStyle='rgba(255,255,255,.09)';g.beginPath();g.ellipse(-3,-3,7,5,-.6,0,TAU);g.fill()}],
 pool2:[30,30,2,v=>{SC(0,0,11,2);C(0,0,11.6,v?'#ff8fb3':'#4fb0e8');C(0,0,9,'#5fd6ee',.6);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=.7;g.beginPath();g.arc(-1,-1,5,3.4,5.2);g.moveTo(5,2);g.arc(1,1,4.4,.4,1.8);g.stroke();E(3,-3,2.2,1.7,.5,'#ffd23f',.7);D(4.6,-3.6,.8,'#ff8a3d')}],
 veg:[30,20,2,v=>{SH(-12,-7,24,14,1);R(-12,-7,24,14,'#8d6338',.6);R(-10.8,-5.8,21.6,11.6,'#4a3220',.4,.5);for(let r=0;r<3;r++)for(let k=0;k<7;k++){const x=-9+k*3,y=-3.8+r*3.8;if((r+v)%3===0){D(x,y,1.4,'#5fae4a');D(x-.3,y-.3,.6,'#c4ec8f')}else if((r+v)%3===1){D(x,y,1.2,'#3f8a3a');D(x+.4,y+.2,.8,'#e23b2e')}else{L([[x-1,y+1],[x,y-1.2],[x+1,y+1]],'#7cc25a',.6)}}}],
 bbq:[18,13,1,()=>{SH(-7,-4,14,8,5);R(-7,-4,14,8,'#33373f',1.2);R(-5,-2.8,7,5.6,'#17181c',.5,.5);for(let k=0;k<4;k++)L([[-4.4+k*1.7,-2.4],[-4.4+k*1.7,2.4]],'#8b939e',.35);E(-3.4,-.8,1,.7,.3,'#a5522c',.3);E(-1,.9,1,.7,.8,'#a5522c',.3);R(3,-3,3.4,6,'#a87c4a',.4,.6);GL(-1.4,0,9,'#ff7a2a')}],
 patio:[40,34,3,v=>{const t=['#a87c4a','#e8e8e4','#5b6470'][v];for(const[x,y,w,h]of[[-13,-4,5,8],[8,-4,5,8],[-4,-13,8,5],[-4,8,8,5]]){SH(x,y,w,h,2);R(x,y,w,h,lt(t,.1),1)}SH(-7,-7,14,14,4);R(-7,-7,14,14,t,v===1?7:1);C(-2,1,1.5,'#fff',.4);C(3,-2,1.1,'#ffd23f',.4);D(-2,1,.7,'#d08a4a')}],
 bath:[14,14,1,()=>{SC(0,0,4.6,5);C(0,0,5,'#cfc8b8');C(0,0,3.7,'#6cc6da',.5);D(-1,-1.4,.9,'#7a5a40');D(-1.6,-2,.5,'#d0552f')}],
 gnome:[7,7,1,()=>{SC(0,0,1.7,3);C(0,0,1.8,'#2f6fd0',.6);C(0,-.5,1.3,'#ffe0c0',.4);P([[-1.4,-.8],[1.4,-.8],[0,-3.2]],'#d6263a',.6)}],
 sand:[28,26,1,()=>{R(-11,-10,22,20,'#a87c4a',1);R(-9.6,-8.6,19.2,17.2,'#ecd9a2',.8,.5);for(let k=0;k<20;k++)D(-8+h2(k,1,40)*16,-7+h2(k,2,40)*14,.4,'#cdb67a');C(4,3,2,'#e0483b',.6);D(4,3,1.2,'#ecd9a2');L([[-6,-3],[-2,1]],'#2f7fd6',1);P([[-2.4,2.6],[-.2,1.6],[-1,.2]],'#ffd23f',.5)}],
 swing:[52,30,1,()=>{SH(-20,-3,40,3,8);L([[-21,-9],[-21,9]],'#e0483b',1.6);L([[21,-9],[21,9]],'#e0483b',1.6);L([[-21,0],[21,0]],'#ffd23f',2);for(const x of[-10,2,13]){L([[x-2.4,0],[x-2.4,4]],'#aab3bd',.5);L([[x+2.4,0],[x+2.4,4]],'#aab3bd',.5);R(x-3,3.6,6,2,'#26262b',.6,.6)}}],
 slide:[24,48,1,()=>{SH(-6,-20,12,40,6);R(-6.5,-20,13,12,'#2f7fd6',1);R(-5,-18.6,10,9,'#5ab0ff',.6,.6);R(-4.4,-8,8.8,27,'#ffd23f',2);R(-2.6,-7,5.2,25,'#ffe88a',1.4,.4)}],
 merry:[34,34,1,()=>{SC(0,0,13,4);for(let k=0;k<6;k++){g.beginPath();g.moveTo(0,0);g.arc(0,0,13,k*PI/3,(k+1)*PI/3);g.closePath();fin(['#e0483b','#ffd23f','#2f7fd6'][k%3],.7)}for(let k=0;k<6;k++)L([[0,0],[Math.cos(k*PI/3)*12,Math.sin(k*PI/3)*12]],'#e9edf0',.9);C(0,0,2.2,'#e9edf0')}],
 rug:[32,26,3,v=>{const c=['#e0483b','#2f7fd6','#35a56a'][v];g.save();g.rotate(.12);SH(-12,-9,24,18,1);R(-12,-9,24,18,c,.6);g.fillStyle='rgba(255,255,255,.42)';for(let k=0;k<4;k++){g.fillRect(-12,-7.4+k*4.6,24,1.8);g.fillRect(-10+k*6,-9,1.8,18)}R(-8,-5,7,5,'#a87c4a',1,.7);C(4,2,1.8,'#fff',.4);D(4,2,1,'#d0552f');C(6,-4,1.1,'#ffd23f',.4);g.restore()}],
 duck:[9,9,2,v=>{E(.4,.6,2.6,1.7,0,'#8fd0dc',.1);E(-.2,0,2.4,1.6,0,v?'#8a6a48':'#f4f4ee',.6);C(1.8,-.2,1,v?'#2f7d4f':'#f4f4ee',.5);D(3,-.2,.5,'#ff9a2e')}],
 /* plants */
 tuft:[13,11,8,v=>{const c=['#5f8f3a','#74a245','#4b7a34','#8aa54a','#b7a45a','#c9a55c','#a88a48','#7d6a3a'][v];g.lineCap='round';const n=11;D(.6,1.2,3,dk(c,.62));for(let k=0;k<n;k++){const a=-PI/2+(k/(n-1)-.5)*2.5,l=3.4+h2(k,v,50)*2.6,x=(k/(n-1)-.5)*4;g.strokeStyle=col(k%3===0?dk(c,.25):k%3===1?c:lt(c,.22));g.lineWidth=.75;g.beginPath();g.moveTo(x,1.6);g.quadraticCurveTo(x+Math.cos(a)*l*.4,1-l*.55,x+Math.cos(a)*l,1.4+Math.sin(a)*l);g.stroke()}}],
 grass:[26,18,6,v=>{const c=['#5f8f3a','#74a245','#4b7a34','#b7a45a','#c9a55c','#a88a48'][v];for(let q=0;q<5;q++){const X=-8+h2(q,v,51)*16,Y=-4+h2(q,v,52)*9;for(let k=0;k<6;k++){const a=-PI/2+(k/5-.5)*2.1,l=2+h2(k,q+v*9,53)*2.4;g.strokeStyle=col(k%2?c:k%3?lt(c,.2):dk(c,.3));g.lineWidth=.65;g.beginPath();g.moveTo(X+(k-2.5)*.6,Y);g.lineTo(X+(k-2.5)*.6+Math.cos(a)*l,Y+Math.sin(a)*l);g.stroke()}}}],
 wild:[24,18,7,v=>{const c=['#ff5d8f','#ffd23f','#ffffff','#ff8a3d','#b06cff','#ff4757','#7ec8ff'][v];for(let k=0;k<16;k++){const x=-8.4+h2(k,v,54)*17,y=-5.6+h2(k,v,55)*11.4;L0(x,y+1.6,x+.3,y,dk('#4b7a34',.1),.5)}blooms(-9,-6.4,18,12,16,v+60,c)}],
 bush:[22,20,7,v=>{const c=['#4b7d35','#5f8f3a','#3c6e3a','#7a8f45','#8a8a4a','#6a7a4a','#a0703c'][v];SC(0,1,6.5,4);leafy(-2.6,.6,4.6,c,v);leafy(3,-.4,4,lt(c,.05),v+1);leafy(.4,2.4,3.6,dk(c,.1),v+2);if(v<3)blooms(-5,-4,10,8,v*4,v+70)}],
 fern:[20,20,2,v=>{const c=v?'#4f8f3c':'#3d7a3a';for(let k=0;k<9;k++){const a=k/9*TAU+v*.4,l=7.4+h2(k,v,56)*1.4,x=Math.cos(a)*l,y=Math.sin(a)*l;g.strokeStyle=col(k%2?c:lt(c,.15));g.lineWidth=.8;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(x*.5-y*.12,y*.5+x*.12,x,y);g.stroke();for(let q=.25;q<.95;q+=.14){const px=x*q,py=y*q,w=2.3*(1-q*.75);L0(px,py,px+Math.cos(a+1.1)*w,py+Math.sin(a+1.1)*w,k%2?c:lt(c,.15),.6);L0(px,py,px+Math.cos(a-1.1)*w,py+Math.sin(a-1.1)*w,k%2?c:lt(c,.15),.6)}}D(0,0,1,dk(c,.4))}],
 spin:[22,20,3,v=>{const c=['#c3a65a','#a89a55','#d0b36a'][v];SC(0,1,5.6,2);D(0,.8,5,dk(c,.45));for(let k=0;k<44;k++){const a=k/44*TAU+h2(k,v,57)*.2,l=4.6+h2(k,v,58)*3;L0(Math.cos(a)*.8,Math.sin(a)*.8,Math.cos(a)*l,Math.sin(a)*l*.92,[dk(c,.22),c,lt(c,.28)][k%3],.55)}}],
 rock:[26,22,9,v=>{const c=['#8f8d86','#a19c90','#7b7a78','#b5653c','#a4532f','#c67a4c','#b9b4a6','#8a8078','#6d6a70'][v],n=7,q=[];for(let k=0;k<n;k++){const a=k/n*TAU+h2(k,v,59)*.5,r=6+h2(k,v,60)*3.6;q.push([Math.cos(a)*r,Math.sin(a)*r*.82])}g.fillStyle=S==='B'?'rgba(38,24,92,.36)':'rgba(12,14,24,.3)';g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0]+2.2,p[1]+2.8):g.moveTo(p[0]+2.2,p[1]+2.8));g.fill();P(q,c);P([q[3],q[4],q[5],q[6],[1,.4],[-1.5,1.8]],lt(c,.24),.4);P([q[0],q[1],q[2],[-.4,1.6],[1,.4]],dk(c,.26),.4);if(v%2)for(let k=0;k<5;k++)D(-4+h2(k,v,61)*8,-3+h2(k,v,62)*6,.7,dk(c,.35))}],
 peb:[22,16,4,v=>{for(let k=0;k<9;k++){const x=-8+h2(k,v,63)*16,y=-5+h2(k,v,64)*10,r=.8+h2(k,v,65)*1.5,c=[['#8f8d86','#a9a498'],['#b5653c','#d08a5c'],['#d8cfb8','#b9b09a'],['#6d6a70','#85828a']][v][k%2];D(x+.5,y+.7,r,'#22242a');E(x,y,r,r*.8,k,c,.5)}}],
 log:[44,18,2,v=>{SH(-17,-3.6,34,7.4,4,3);R(-17,-3.6,34,7.4,v?'#8d8478':'#7a5a3c',3);for(let k=0;k<5;k++)L([[-15+k*2,-2+k*1.05],[12-k*2,-2+k*1.05]],v?'#6f675c':'#5a4029',.5);E(17,0,1.9,3.6,0,'#c9a26a',.7);E(17,0,1,2,0,'#a87c4a',.3);L([[-4,-3.4],[-7,-7.4]],v?'#8d8478':'#7a5a3c',1.6);if(!v){D(-9,-2,1.8,'#5f8f3a');D(-7,-2.6,1.3,'#7cae4a');D(4,2.4,1.5,'#5f8f3a')}}],
 stump:[18,17,1,()=>{SC(0,0,5.4,4);for(let k=0;k<5;k++)E(Math.cos(k*1.26)*5,Math.sin(k*1.26)*5,2.4,1.5,k*1.26,'#6a4a2f',.6);C(0,0,5,'#7a5a3c');C(0,0,3.9,'#d0a870',.5);g.strokeStyle=col('#a87c4a');g.lineWidth=.4;for(const r of[1,2,3]){g.beginPath();g.arc(0,0,r,0,TAU);g.stroke()}}],
 shroom:[14,12,2,v=>{for(const[x,y,r]of[[-2.6,.6,2.2],[1.6,-1,2.8],[3.4,2.4,1.6]]){SC(x,y,r*.9,2);C(x,y,r,v?'#d6a35c':'#d6263a',.8);if(!v)for(let k=0;k<4;k++)D(x+Math.cos(k*1.7)*r*.5,y+Math.sin(k*1.7)*r*.5,.42,'#fff')}}],
 mound:[24,24,2,v=>{const c=v?'#a4532f':'#b9774a';SC(0,0,7,8);C(0,0,7.4,c);C(-1,-1,4.8,lt(c,.12),.4);C(-1.6,-1.8,2.4,lt(c,.26),.3);for(let k=0;k<8;k++)D(Math.cos(k)*5,Math.sin(k)*5,.6,dk(c,.35))}],
 bone:[18,14,1,()=>{SH(-3,-3,6,6,2);E(0,0,2.8,3.6,0,'#efe6d2');D(-1.1,-.4,.8,'#3a3230');D(1.1,-.4,.8,'#3a3230');L([[-2.4,-2.4],[-5.6,-3.4],[-6.8,-1.4]],'#efe6d2',1.1);L([[2.4,-2.4],[5.6,-3.4],[6.8,-1.4]],'#efe6d2',1.1)}],
 hay:[24,24,1,()=>{SC(0,0,8,6);C(0,0,8.4,'#d9b85a');g.strokeStyle=col('#a8842e');g.lineWidth=.6;g.beginPath();for(let k=0;k<44;k++){const a=k*.5,r=k*.18;g[k?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.stroke()}],
 /* the beach */
 shell:[14,12,3,v=>{if(v===0){P(Array.from({length:10},(_,k)=>{const a=k*PI/5-PI/2,r=k%2?1.6:4;return[Math.cos(a)*r,Math.sin(a)*r]}),'#ff8a4d',.8);D(0,0,.7,'#ffd9a0')}else if(v===1){for(const[x,y,c]of[[-3,0,'#fff1e4'],[1,2,'#f7b9b0'],[3,-2,'#e8d2b8']]){E(x+.4,y+.5,1.7,1.3,.4,'#a08a62',.1);E(x,y,1.7,1.3,.4,c,.5)}}else{L([[-5,1],[-2,-1],[1,1],[5,-1]],'#4a5a2f',1.2);L([[-3,2],[0,0],[3,2]],'#5f6f3a',1)}}],
 drift:[36,14,1,()=>{SH(-14,-2,28,4,2);L([[-14,1],[-4,-1],[6,.6],[14,-1.6]],'#c9bda6',3);L([[2,0],[6,-5]],'#c9bda6',1.6);L([[-12,.6],[10,-.4]],'#a0937c',.5)}],
 towel:[40,34,4,v=>{const c=['#ff5d8f','#2f9fd6','#ffb52e','#35b37a'][v];SH(-15,-7,11,20,1);R(-15,-7,11,20,c,.6);for(let k=0;k<4;k++)F(-15,-4.6+k*5,11,1.6,'#fff');SC(5,-2,10.5,9);for(let k=0;k<8;k++){g.beginPath();g.moveTo(5,-2);g.arc(5,-2,10.5,k*PI/4,(k+1)*PI/4);g.closePath();g.fillStyle=col(k%2?'#fff8ea':c);g.fill()}g.strokeStyle=S==='B'?INK:'rgba(0,0,0,.3)';g.lineWidth=S==='B'?1:.5;g.beginPath();g.arc(5,-2,10.5,0,TAU);g.stroke();g.fillStyle='rgba(0,0,0,.13)';g.beginPath();g.arc(5,-2,10.5,.1,PI*.95);g.closePath();g.fill();C(5,-2,1.1,'#fff',.4)}],
 castle:[18,18,1,()=>{SH(-5,-5,10,10,4);R(-5,-5,10,10,'#dcc383',1);for(const[x,y]of[[-5,-5],[5,-5],[-5,5],[5,5]])C(x,y,2.2,'#e8d29a',.7);C(0,0,2.6,'#ecd9a2',.7);P([[0,-2],[3.4,-3],[0,-4]],'#e0483b',.5)}],
 /* roof things (used by the roof painter) */
 post2:[5,5,2,v=>{SC(0,0,1.2,3);R(-1.2,-1.2,2.4,2.4,v?'#ffb52e':'#f4f4f0',.4,.7);D(0,0,.6,'#e0483b')}]};
function L0(x0,y0,x1,y1,c,w){g.strokeStyle=col(c);g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}
/* ---------- the sprite sheet: every prop in the look being used, 3 pixels to a unit ---------- */
const AS=3,SHEET={};if(window.LOST33)LOST33.add(()=>{for(const k in SHEET)delete SHEET[k]});
function sheet(){let q=SHEET[S];if(q)return q;const cv=document.createElement('canvas');cv.width=2048;cv.height=1800;const G=cv.getContext('2d'),m={};let x=2,y=2,rh=0;const og=g;g=G;
 const L_=Object.entries(PR).flatMap(([n,p])=>Array.from({length:p[2]},(_,v)=>[n,v,p])).sort((a,b)=>b[2][1]-a[2][1]);
 for(const[n,v,p]of L_){const w=Math.ceil((p[0]+8)*AS),h=Math.ceil((p[1]+8)*AS);if(x+w>2046){x=2;y+=rh+2;rh=0}if(y+h>cv.height){oops('sheet','full at '+n);break}
  G.save();G.beginPath();G.rect(x,y,w,h);G.clip();G.translate(x+w/2,y+h/2);G.scale(AS,AS);G.lineCap='round';G.lineJoin='round';try{p[3](v)}catch(e){oops('prop '+n,e)}G.restore();
  m[n+v]=[x,y,w,h,w/AS,h/AS];x+=w+2;rh=Math.max(rh,h)}
 g=og;return SHEET[S]={cv,m}}
LK.sheet=sheet;LK.props=PR;
/* one prop on the current canvas */
function stamp(c,Q,o,x,y){const m=Q.m[o.n];if(!m)return;const k=o.k||1,w=m[4]*k,h=m[5]*k;if(o.a){c.save();c.translate(x,y);c.rotate(o.a);c.drawImage(Q.cv,m[0],m[1],m[2],m[3],-w/2,-h/2,w,h);c.restore()}else c.drawImage(Q.cv,m[0],m[1],m[2],m[3],x-w/2,y-h/2,w,h)}
LK.kit={R:(...a)=>R(...a),F,C,D,P,E,L,SH,SC,GL,col,dk,lt,mix,rgb,hex,leafy,blooms,INK,stamp,sheet,oops,get S(){return S},set S(v){S=v},get g(){return g},set g(v){g=v}};
})();
