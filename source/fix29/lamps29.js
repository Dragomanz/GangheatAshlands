/* ================= lamps29: street lights =================
   Street lights line every city street and the suburbs, spaced so that the whole city is lit, and they run along the
   highways too and more of them where a highway runs through a town.
   - far from you a light is only two flat PNG pictures (lamp_pole.png and lamp_head.png)
   - within NEAR of you it becomes a real object that a car can knock over: it falls the way the car was going, sparks, goes
     dark and stays down. It is put back up once you are well away
   - at night each standing light clears the darkness round it. Knock one over and that spot goes dark */
(function(){
'use strict';
if(typeof carWorld!=='function'||typeof canopyDraw!=='function'||typeof CITIES==='undefined'){console.warn('lamps29: hooks missing');return}
const Z=.105,LEN=62,ARM=17,G=400,NEAR=430,FAR=520,grid=new Map(),all=[],live=new Map(),key=(x,y)=>Math.floor(x/G)*100003+Math.floor(y/G);
const png=s=>{const i=new Image();i.src='data:image/png;base64,'+s;return i},POLE=png('@@lamp_pole.png@@'),HEAD=png('@@lamp_head.png@@');
const free=(x,y)=>{const t=tAt(x,y);return(t&1)&&!(t&(2|8|128|16384|32768))},road=(x,y)=>!!(tAt(x,y)&2);
function add(x,y,ax,ay,gap){/* beside the road, with the road right in front of it, and not on top of another one */
 if(!free(x,y)||!free(x-ax*3,y-ay*3)||!road(x+ax*16,y+ay*16))return false;const n=Math.ceil(gap/G);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)for(const o of grid.get(key(x+i*G,y+j*G))||[])if(hyp(o.x-x,o.y-y)<gap)return false;
 const o={x,y,a:Math.atan2(ay,ax),id:all.length};all.push(o);const k=key(x,y);let l=grid.get(k);if(!l)grid.set(k,l=[]);l.push(o);return true}
/* one side of a road: s is 1 or -1, d how far along */
const side=(e,d,s,off,gap)=>{const A=NODES[e.a];return add(A.x+e.ux*d-e.uy*off*s,A.y+e.uy*d+e.ux*off*s,e.uy*s,-e.ux*s,gap)};
const inCity=new Set();for(const C of CITIES)for(const id of C.nodeIds)inCity.add(id);
for(const id of inCity){const n=NODES[id];if(!n.e.length)continue;const o=HR+8;for(const[sx,sy]of[[-1,-1],[1,1]]){const x=n.x+sx*o,y=n.y+sy*o;if(((sx+sy)?1:0)===1&&road(x-sx*16,y))add(x,y,-sx,0,60);else if(road(x,y-sy*16))add(x,y,0,-sy,60);else add(x,y,-sx,0,60)}}
let nc=0,ns=0,nh=0;for(const e of EDGES){if(e.hw)continue;if(inCity.has(e.a)&&inCity.has(e.b)){/* one in the middle of each block, on alternate sides */if(e.len>240){const s=((NODES[e.a].x+NODES[e.a].y)/B|0)%2?1:-1;nc+=side(e,e.len/2,s,HR+8,110)||side(e,e.len/2,-s,HR+8,110)}}
 else if(e.sub&&!e.rural){const m=Math.max(1,Math.round(e.len/170));for(let k=0;k<m;k++)ns+=side(e,e.len*(k+.5)/m,(k+e.id)%2?1:-1,RUR/2+9,110)}}
for(const e of EDGES){if(!e.hw)continue;const A=NODES[e.a],mx=A.x+e.ux*e.len/2,my=A.y+e.uy*e.len/2,town=TOWNS.some(T=>hyp(T.x-mx,T.y-my)<850),gap=town?220:380,m=Math.max(1,Math.floor(e.len/gap));for(let k=0;k<m;k++){const d=e.len*(k+.5)/m,s=(k+e.id)%2?1:-1;nh+=side(e,d,s,HWW/2+10,gap*.8)||side(e,d,-s,HWW/2+10,gap*.8)}}
const L29=window.LAMPS29={all,live,hits:0,near,count:{city:nc,suburb:ns,highway:nh}};
function near(x0,y0,x1,y1){const out=[];for(let i=Math.floor(x0/G);i<=Math.floor(x1/G);i++)for(let j=Math.floor(y0/G);j<=Math.floor(y1/G);j++){const l=grid.get(i*100003+j);if(l)for(const o of l)if(o.x>x0&&o.x<x1&&o.y>y0&&o.y<y1){if(o.ok===undefined)o.ok=!solidB(o.x,o.y);if(o.ok)out.push(o)}}return out}
/* ---------- the real ones near you ---------- */
let wt=0;function wake(){const p=P.car||P;for(const o of near(p.x-NEAR,p.y-NEAR,p.x+NEAR,p.y+NEAR))if(!live.has(o)&&hyp(o.x-p.x,o.y-p.y)<NEAR)live.set(o,{o,st:0,t:0,fa:0,sl:0,rate:0,at:0});
 for(const[o,q]of live){const d=hyp(o.x-p.x,o.y-p.y);if(q.st?d>1500&&GT-q.at>40:d>FAR)live.delete(o)}}
function clang(v){if(!AC||muted||AC.state!=='running')return;try{const t=AC.currentTime;for(const[f,d,g]of[[310,.5,.1],[742,.35,.07],[1290,.25,.05],[2210,.16,.03]]){const o=AC.createOscillator(),q=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(f*R(.94,1.06),t);o.frequency.exponentialRampToValueAtTime(f*.93,t+d);q.gain.setValueAtTime(g*v,t);q.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(q);q.connect(busOf('skid'));o.start(t);o.stop(t+d+.02)}}catch(e){}}
function knock(q,c){const o=q.o,v=hyp(c.vx,c.vy);q.st=1;q.t=0;q.fa=v>10?Math.atan2(c.vy,c.vx):c.a;q.sl=Math.min(46,v*.09);q.rate=2.2+v*.007;q.at=GT;L29.hits++;c.vx*=.94;c.vy*=.94;
 const l=c===P.car?1:vol(o.x,o.y);for(let i=0;i<9;i++)part(o.x,o.y,c.vx*.3+R(-120,120),c.vy*.3+R(-120,120),R(.2,.45),2,pick(['#ffd27a','#fff3c4']),'spark');for(let i=0;i<4;i++)part(o.x,o.y,R(-40,40),R(-40,40),R(.4,.8),R(6,10),'#b9b4a8','dust');
 if(l>.05)clang(l);if(c===P.car)shake=Math.max(shake,Math.min(5,1.5+v*.008))}
{const _w=carWorld;carWorld=function(c){const r=_w.apply(this,arguments);const T=TY[c.t];if(!live.size||!T||T.boat||T.fly||c.air>0||c===P.car&&CHT.ghost||Math.abs(c.vx)+Math.abs(c.vy)<8)return r;
 const p=P.car||P;if(c!==p&&Math.abs(c.x-p.x)+Math.abs(c.y-p.y)>1600)return r;const fx=Math.cos(c.a),fy=Math.sin(c.a),hl=c.l/2+3,hw=c.w/2+3;
 for(const[o,q]of live){if(q.st)continue;const dx=o.x-c.x,dy=o.y-c.y;if(dx>90||dx<-90||dy>90||dy<-90)continue;if(Math.abs(dx*fx+dy*fy)<hl&&Math.abs(-dx*fy+dy*fx)<hw)knock(q,c)}return r}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);if(state!=='play'||P.room)return r;if((wt-=dt)<=0){wt=.12;wake()}
 for(const q of live.values())if(q.st&&q.t<1){q.t=Math.min(1,q.t+dt*q.rate*(.35+q.t));if(q.t>=1){const x=q.o.x+Math.cos(q.fa)*(q.sl+LEN),y=q.o.y+Math.sin(q.fa)*(q.sl+LEN);for(let i=0;i<7;i++)part(x,y,R(-90,90),R(-90,90),R(.2,.5),1.8,pick(['#dff1ff','#ffd27a']),'spark')}}return r}}
{const _s=startGame;startGame=function(){live.clear();return _s.apply(this,arguments)}}
/* ---------- drawing ---------- */
const night=()=>dark>.15;
/* far away: the two pictures, leaning away from the middle of the screen the way the buildings do */
function flat(o){const z=zIn(o.x,o.y);try{const dx=(o.x-cam.x)*Z,dy=(o.y-cam.y)*Z,l=hyp(dx,dy),n=night();ctx.save();ctx.translate(o.x,o.y);
 if(l>1){ctx.save();ctx.rotate(Math.atan2(dy,dx));ctx.drawImage(POLE,0,-2.2,l,4.4);ctx.restore()}ctx.translate(dx,dy);ctx.rotate(o.a);ctx.drawImage(HEAD,0,-5,28,10);if(n){ctx.fillStyle='#fff2c2';ctx.fillRect(16,-2.4,8,4.8)}ctx.restore()}finally{zOut(z)}}
function bar(x0,y0,x1,y1,w){ctx.strokeStyle='#3d434c';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle='#8b939e';ctx.lineWidth=w*.4;ctx.stroke()}
function solid(q){const o=q.o,z=zIn(o.x,o.y);try{const e=q.t*q.t,s=Math.sin(e*PI/2),h=Math.cos(e*PI/2),cf=Math.cos(q.fa),sf=Math.sin(q.fa),bx=o.x+cf*q.sl*q.t,by=o.y+sf*q.sl*q.t,gx=bx+cf*LEN*s,gy=by+sf*LEN*s,k=1+Z*h,tx=cam.x+(gx-cam.x)*k,ty=cam.y+(gy-cam.y)*k,ca=Math.cos(o.a),sa=Math.sin(o.a),hx=tx+ca*ARM,hy=ty+sa*ARM,lit=night()&&!q.st;ctx.lineCap='butt';
 ctx.fillStyle=q.st?'#2b2f36':'#565d67';circ(o.x,o.y,3.6);bar(bx,by,tx,ty,4.4);bar(tx,ty,hx,hy,3.2);
 ctx.save();ctx.translate(hx,hy);ctx.rotate(o.a);ctx.fillStyle='#2f343c';rrect(ctx,-5,-4.6,15,9.2,3.2);ctx.fill();ctx.fillStyle=lit?'#fff2c2':q.st?'#6d7379':'#cfd8de';rrect(ctx,-2,-2.8,10,5.6,2.2);ctx.fill();ctx.restore()}finally{zOut(z)}}
const seen=m=>{const z=cam.z||1,w=(typeof W!=='undefined'?W:1280)/2/z+m,h=(typeof H!=='undefined'?H:720)/2/z+m;return near(cam.x-w,cam.y-h,cam.x+w,cam.y+h)};
/* fallen ones lie on the road, under the cars; standing ones are above them */
L29.ground=function(){if(P.room)return;for(const q of live.values())if(q.st&&q.t>=1&&vis(q.o.x,q.o.y,160))solid(q)};
const _c=canopyDraw;window.canopyDraw=canopyDraw=function(){const r=_c.apply(this,arguments);if(P.room||(cam.z||1)<.3)return r;for(const o of seen(70)){const q=live.get(o);if(!q)flat(o);else if(!(q.st&&q.t>=1))solid(q)}return r};
/* ---------- light ---------- */
const lit=function*(m){for(const o of seen(m)){const q=live.get(o);if(q&&q.st)continue;const k=1+gz(o.x,o.y),x=o.x+Math.cos(o.a)*(ARM+12),y=o.y+Math.sin(o.a)*(ARM+12);yield[cam.x+(x-cam.x)*k,cam.y+(y-cam.y)*k]}};
const POOL=document.createElement('canvas');POOL.width=POOL.height=96;{const g=POOL.getContext('2d'),q=g.createRadialGradient(48,48,2,48,48,48);q.addColorStop(0,'rgba(0,0,0,.92)');q.addColorStop(.35,'rgba(0,0,0,.62)');q.addColorStop(.7,'rgba(0,0,0,.2)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,96,96)}
const MK=document.createElement('canvas'),mg=MK.getContext('2d'),RAD=330;
/* the darkness, with a soft hole for every light: drawn small and stretched, so it costs almost nothing */
window.night29=function(dk,x,y,w,h){if(!night())return false;const L=lit(RAD),first=L.next(),st=window.stadHole29;if(first.done&&!(st&&st(null,x,y,w,h)))return false;
 const s=200/w,mw=200,mh=Math.max(1,Math.ceil(h*s)),on=Math.min(1,(dark-.15)/.2);if(MK.width!==mw||MK.height!==mh){MK.width=mw;MK.height=mh}
 mg.setTransform(1,0,0,1,0,0);mg.globalCompositeOperation='copy';mg.globalAlpha=1;mg.fillStyle='rgb(16,14,52)';mg.fillRect(0,0,mw,mh);mg.globalCompositeOperation='destination-out';mg.globalAlpha=on;mg.setTransform(s,0,0,s,-x*s,-y*s);
 if(!first.done){mg.drawImage(POOL,first.value[0]-RAD,first.value[1]-RAD,RAD*2,RAD*2);for(const[a,b]of L)mg.drawImage(POOL,a-RAD,b-RAD,RAD*2,RAD*2)}
 if(st)st(mg,x,y,w,h);mg.globalAlpha=1;mg.setTransform(1,0,0,1,0,0);/* never quite as bright as day */mg.globalCompositeOperation='destination-over';mg.fillStyle='rgba(16,14,52,.27)';mg.fillRect(0,0,mw,mh);
 ctx.save();ctx.globalAlpha=dk;ctx.imageSmoothingEnabled=true;ctx.drawImage(MK,x,y,mw/s,mh/s);ctx.restore();return true};
/* a warm touch right under each one */
window.glow29=function(){const a=ctx.globalAlpha;ctx.globalAlpha=a*.42;for(const[x,y]of lit(90))ctx.drawImage(GW_WARM,x-70,y-70,140,140);ctx.globalAlpha=a};
console.log('lamps29: '+all.length+' street lights',JSON.stringify(L29.count));
})();
