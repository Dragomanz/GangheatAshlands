/* ================= jobs33: where the missions happen in the new cities =================
   Most places in the missions are found by the shape of a city (a part of its streets, a shop, the nearest shore), so they moved
   with the cities by themselves. This file names the ones that belong somewhere special now. */
(function(){
'use strict';
if(typeof PORTS33==='undefined'||!PORTS33.length||typeof wharfPt!=='function'){console.warn('jobs33: hooks missing');return}
const at=(id,u,v)=>{const w=PORTS33.find(q=>q.id===id).at(u,v);return{x:w[0],y:w[1]}};
/* the Old Wharf in Port Solano is the boardwalk beside the fish market, and boats leave from the small jetty there */
const WHARF=at('pso',2640,596);{const o=wharfPt;wharfPt=()=>M.wharf=WHARF;for(const m of MIS)if(m.g===o)m.g=wharfPt}if(typeof A3!=='undefined')delete A3.fam;
window.QUAY33=(n=0)=>n===2?at('chc',1742,592):n?at('pso',2640,985):at('pso',2712,884);
/* Dolly's gunboat lies at the jetty of Wharf End in Brightwater, and the river runs out beside it */
if(typeof wharfDockPt==='function'){const D=at('chc',1744,476);const o=wharfDockPt;wharfDockPt=()=>D;/* her missions start there too */for(const m of MIS)if(m.g===o)m.g=wharfDockPt}
/* four beats round the place where Rusty digs, none of them with a torch on it */
const BEATS=[[2480,405,2800,405],[2840,420,2840,620],[2480,200,2900,200],[3000,200,3000,600]];
{const _c=copPatrol;copPatrol=function(w,n){const l=_c.apply(this,arguments);if(w===M.wharf)l.forEach((c,k)=>{const b=BEATS[k%4],A=at('pso',b[0],b[1]),B=at('pso',b[2],b[3]);c.wp=[A,B];c.wi=1;c.x=A.x;c.y=A.y;c.a=Math.atan2(B.y-A.y,B.x-A.x)});return l}}
/* chasing the courier on foot: no slipping into a clothes shop on the way */
if(typeof enterShop==='function'){const _e=enterShop;enterShop=function(){const s=M.act&&M.steps&&M.steps[M.si];if(state==='play'&&s&&(s.leg==='foot'||s.leg==='run')&&!P.room){if(GT>(P.shutT||0)){P.shutT=GT+3;toast("Not now. He's getting away",'#ff8a7a')}return}return _e.apply(this,arguments)}}
/* the harbour is inside Port Solano: Pratt's roadblocks are for people who leave by road */
if(typeof prbBox==='function')prbBox=function(){const C=PSO,m=520;return{x0:C.x0-m,y0:C.y0-m,x1:C.x0+C.w+3200,y1:C.y0+C.h+m}};
/* ---------- the Riders' roadhouse, on the open ground at the east edge of Redwell ----------
   Cutter's bar used to be a counter standing in the middle of a street, with the traffic queueing behind it. */
const RHX=32700,RHY=27560,RH={x:RHX,y:RHY+10};
{const L=window.PLACES32,B=L&&L.B;if(B&&typeof roadhousePt==='function'){roadhousePt=()=>RH;
 const WOOD=['#4a3222','#5c4030','#76543a','#684a34'],DIRT='#b8744c',LIT=['#ffe7a0','#ffb35c','#ffe7a0','#ff8f6a'],night=()=>dark>.15,up=(x,y,k)=>[RHX+x+(RHX+x-cam.x)*k,RHY+y+(RHY+y-cam.y)*k];
 const neon=(t,x,y,s,c)=>{ctx.save();ctx.font=`${s}px Anton, Impact, sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';if(!GFX.lite&&night()){ctx.shadowColor=c;ctx.shadowBlur=14}ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=s/5;ctx.strokeText(t,x,y);if(night())ctx.globalAlpha*=.86+.14*Math.sin(GT*11)*Math.sin(GT*2.7);ctx.fillStyle=c;ctx.fillText(t,x,y);ctx.restore()};
 const bench=(g,x,y)=>{B.sh(g,x-20,y-13,40,27);B.planks(g,x-20,y-13,40,6,'#7a5232',3);B.planks(g,x-20,y+8,40,6,'#7a5232',3);B.planks(g,x-22,y-6,44,13,'#9a6c42',4.4);B.disc(g,x-10,y,2.6,'#e8dcc0');B.disc(g,x+7,y-1,2.2,'#c9a227');B.disc(g,x+12,y+2,2.2,'#e8dcc0')};
 const T=[[-86,86],[88,98],[4,132]];
 L.add({id:'rider',n:"The Riders' Roadhouse",x:RHX,y:RHY,walk:1,drive:1,zone:[-134,-158,134,170],area:[-134,-158,134,170],clear:[[-134,-160,134,172]],path:[[[[-40,34],[-100,32],[-150,30]],46,0,1]],
  solid:[[-50,-4,100,26]].concat(T.map(q=>[q[0]-21,q[1]-13,42,27])),
  boxes:[{x:-112,y:-152,w:224,h:94,hf:.1,wall:WOOD,win:{gap:37,rows:1,lit:.85,off:'#2c3438'},rk:2,roof(g,w,h){B.iron(g,w,h,'#7c3f2c',false,16);B.rr(g,w/2-74,h/2+4,148,30,3,'rgba(24,14,10,.86)');g.strokeStyle='#c9a227';g.lineWidth=2;g.strokeRect(w/2-71,h/2+7,142,24);B.text(g,'THE DUST RIDERS',w/2,h*.26,13,'#f4ead2','#3a1c12');B.vent(g,16,12,20);B.fan(g,w-30,h*.7,9)},
    top(rx,ry,s,b){neon('ROADHOUSE',rx+b.w*s/2,ry+(b.h/2+19.5)*s,19*s,'#ff9a4a')}}],
  lamps:[[-70,-40,110],[70,-40,110],[0,14,130,'#ffb870'],[-86,86,90],[88,98,90],[4,132,80],[-132,4,80,'#ff9a5a']],
  crowd:{F:{x:RHX,y:RHY+74,w:230,h:170},n:6,when:()=>true},yk:1.7,yr:[-150,-70,150,190],
  land(g){B.tracks(g,[[L.by.rider.path[0][0],46]],DIRT)},
  yard(g){for(let k=9;k>0;k--){g.fillStyle='rgba(176,104,66,.1)';rrect(g,-128-k*2,-50,256+k*4,212+k*2.4,34);g.fill()}B.rr(g,-126,-50,252,208,26,DIRT);g.save();rrect(g,-126,-50,252,208,26);g.clip();B.grain(g,-126,-50,252,208,900,['rgba(255,226,190,.14)','rgba(80,40,20,.14)'],1,4.4,331);for(const[x,y,r]of[[-40,60,24],[50,54,18],[-98,40,16],[30,96,14]])B.stain(g,x,y,r,'rgba(70,36,20,.1)');g.restore();
   /* the veranda, with barrels and a jukebox against the wall */B.rect(g,-114,-34,228,6,'rgba(0,0,0,.26)');B.planks(g,-112,-60,224,28,'#8a6236',7);B.rect(g,-112,-34,224,2.4,'#5a3c22');for(const x of[-108,-54,0,54,106]){B.disc(g,x+2,-34,3.4,'rgba(0,0,0,.3)');B.disc(g,x,-36,3.2,'#5a3c22')}B.barrel(g,-92,-49,7);B.barrel(g,-76,-51,7);B.barrel(g,92,-49,7,'#6a4a30');B.rr(g,-12,-58,24,7,2,'#2a2018');B.sh(g,44,-58,18,11);B.rr(g,44,-58,18,11,4,'#a2342c');B.rr(g,47,-56,12,6,2,'#ffd87a');
   /* the bar outside, and its stools */B.sh(g,-50,-4,100,26);B.rect(g,-50,-4,100,26,'#6b3e1e');B.rect(g,-50,-4,100,7,'#8a5530');for(let k=0;k<5;k++)B.rect(g,-40+k*18,-12,5,10,['#3a7d44','#c9a227','#7a2a2a','#3a5a8a','#c9a227'][k]);for(const x of[-34,-12,12,34]){B.disc(g,x+1.5,33,5,'rgba(0,0,0,.28)');B.disc(g,x,31,4.8,'#2c2420');B.disc(g,x,31,3.4,'#8a2f2f')}
   for(const q of T)bench(g,q[0],q[1]);/* old tyres along the drive, a fire drum */for(let k=0;k<4;k++)for(const y of[4,60]){B.disc(g,-128+k*13+1.6,y+2.4,5,'rgba(0,0,0,.28)');B.disc(g,-128+k*13,y,4.8,'#efe8dc');B.disc(g,-128+k*13,y,2.1,'#8a4a2c')}B.barrel(g,106,30,8,'#5a4a40');B.disc(g,106,30,5,'#2a1a10')},
  out(){const f=.7+.3*Math.sin(GT*9)*Math.sin(GT*5.3);for(let k=0;k<3;k++){ctx.fillStyle=['rgba(255,120,40,.8)','rgba(255,190,70,.85)','rgba(255,240,190,.8)'][k];circ(RHX+106+Math.sin(GT*7+k*2)*1.2,RHY+30+Math.cos(GT*6+k)*1.1,(4.6-k*1.4)*(.8+f*.3))}},
  tops(){/* strings of lights from the roof to two poles, and the sign by the road */const n=night();
   for(const[a,b,c,d]of[[-108,-60,-120,132],[108,-60,120,132],[-120,132,120,132]]){let q0=null;for(let k=0;k<=14;k++){const f=k/14,q=up(lerp(a,c,f),lerp(b,d,f)+Math.sin(f*PI)*9,.075);if(q0){ctx.strokeStyle='rgba(40,28,22,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(...q0);ctx.lineTo(...q);ctx.stroke()}ctx.fillStyle=n?LIT[k%4]:'#e8dcc0';circ(q[0],q[1],n?2.3:1.7);q0=q}}
   for(const x of[-120,120]){const q=up(x,132,.075);ctx.strokeStyle='#4a3222';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(RHX+x,RHY+132);ctx.lineTo(...q);ctx.stroke()}
   const s=up(-132,2,.11);ctx.strokeStyle='#5a3c22';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(RHX-132,RHY+2);ctx.lineTo(...s);ctx.stroke();ctx.fillStyle='#2a1a12';rrect(ctx,s[0]-27,s[1]-11,54,20,3);ctx.fill();ctx.strokeStyle='#c9a227';ctx.lineWidth=1.4;rrect(ctx,s[0]-25,s[1]-9,50,16,2);ctx.stroke();neon('OPEN',s[0],s[1]-.6,11,'#7cfc9a')}});
 /* two of the Riders' bikes stand beside the veranda */
 if(typeof parked==='function'){const _p=parked;parked=function(){const r=_p.apply(this,arguments);for(const x of[-102,-82]){const c=mkCar('bike',RHX+x,RHY-14,-PI/2,null);c.keep=true;c.parked=true}return r}}}}
})();
