/* v2.4 graphics, part 2: the ground. What stands on every city block, street, park, beach and paddock */
(()=>{'use strict';
const LK=window.LOOK32;if(!LK||!LK.kit)return;const K=LK.kit,{R,F,C,D,P:PG,E,L,SH,SC,GL,col,dk,lt,mix,rgb,INK,stamp,sheet,oops}=K;
const rng=s=>{let a=(s|0)^0x9e3779b9;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const green=c=>{const p=rgb(c||'#000');return p&&p[1]>p[0]+14&&p[1]>p[2]+10};
/* ---------- what is in the way on a block ---------- */
function around(x,y,w,h){const out=[],i0=Math.floor((x-20)/RC),i1=Math.floor((x+w+20)/RC),j0=Math.floor((y-20)/RC),j1=Math.floor((y+h+20)/RC),seen=new Set(),bs=[];
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const l=RGRID.get(j*RWC+i);if(l)for(const o of l){if(seen.has(o))continue;seen.add(o);if(o.k==='b'){if(o.indoor||o.p32&&o.kind!=='shell')continue;out.push([o.x-3,o.y-3,o.w+6,o.h+6]);bs.push(o)}else if(o.k==='pb'){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const q of o.poly){a=Math.min(a,q[0]);b=Math.min(b,q[1]);c=Math.max(c,q[0]);d=Math.max(d,q[1])}out.push([a-3,b-3,c-a+6,d-b+6])}else if(o.k==='r')out.push([o.x-o.r-4,o.y-o.r-4,o.r*2+8,o.r*2+8]);else if(o.k==='t'&&!o.mount&&(o.cr||o.fount)){const r=(o.fount?32:o.cr*.7)+2;out.push([o.x-r,o.y-r,r*2,r*2])}}}
 {const a0=Math.floor((x-60)/DC),a1=Math.floor((x+w+60)/DC),b0=Math.floor((y-60)/DC),b1=Math.floor((y+h+60)/DC),sn=new Set();for(let j=b0;j<=b1;j++)for(let i=a0;i<=a1;i++){const l=DGRID.get(j*4096+i);if(l)for(const d of l){if(sn.has(d)||d.gone)continue;sn.add(d);
  if(d.t==='path'){out.push([d.x,d.y+LOT/2-13,LOT,26],[d.x+LOT/2-13,d.y,26,LOT]);continue}if(d.t==='tags'||d.t==='estate')continue;if(d.t==='ppath'){out.push(d.vt?[d.x+d.w/2-78,d.y,156,d.h]:[d.x,d.y+d.h/2-78,d.w,156]);continue}
  if(d.w&&d.h)out.push([d.x-4,d.y-4,d.w+8,d.h+8]);else{const q={tables:[100,14],barrels:[76,14],bus:[52,52],bins:[16,12],wline:[20,20],sign:[36,28],helipad:[86,86],plaza:[140,140],pond:[d.r+8,d.r+8],octagon:[(d.r||60)+6,(d.r||60)+6],carlot:[24,34],bike:[16,16],plane:[90,90]}[d.t]||[22,22];out.push([d.x-q[0],d.y-q[1],q[0]*2,q[1]*2])}}}}
 for(const z of ZONES)if(z&&z.x>x-40&&z.x<x+w+40&&z.y>y-40&&z.y<y+h+40)out.push([z.x-24,z.y-24,48,48]);
 for(const o of LAMPS29.all)if(o.x>x-20&&o.x<x+w+20&&o.y>y-20&&o.y<y+h+20)out.push([o.x-7,o.y-7,14,14]);
 for(const c of cars)if(c.keep&&!c.driver&&c.x>x-40&&c.x<x+w+40&&c.y>y-40&&c.y<y+h+40)out.push([c.x-24,c.y-24,48,48]);
 if(window.RAID32)for(const q of RAID32.list||[])if(q.doorAt&&q.doorAt.x>x-60&&q.doorAt.x<x+w+60&&q.doorAt.y>y-60&&q.doorAt.y<y+h+60)out.push([q.doorAt.x-46,q.doorAt.y-46,92,92]);
 return{occ:out,bs}}
const hit=(occ,x,y,w,h)=>{for(const o of occ)if(x<o[0]+o[2]&&x+w>o[0]&&y<o[1]+o[3]&&y+h>o[1])return true;return false};
/* ---------- one city block: B things painted into the ground, I things standing on it, T street trees ---------- */
const STREET=['bench','bin','hydrant','post','meter','power','papers','phone','aframe','bikes','stop','planter','pot','bin','meter','meter'];
/* how much of each thing stays in the calm sunny look: the useful and pretty things more, the clutter hardly */
const KEEP={pitl:.6,letter:.55,wild:.3,bush:.38,patio:.6,veg:.5,pool2:.7,bbq:.4,bath:.4,sand:.4,gnome:.2,tramp:.5,pot:.3,tuft:.2,swing:1,slide:1,merry:1,rug:.2,bench:.75,fern:.35,stump:.25,rock:.3,grass:.25,cafe:.45,skip:.4,crates:.12,pallet:.06,ac:.5,vend:.3,power:.3,cone:.03,planter:.35,bikes:.25,bin:.35,hydrant:.4,post:.3,meter:.12,shelter:1};
function block(L,w,h,kind){if(L._k32)return L._k32;const r=rng(L.x*31+L.y*17),X=L.x,Y=L.y,A=around(X,Y,w,h),occ=A.occ,k={bake:[],I:[],T:[],yards:[]};L._k32=k;
 const ri=n=>Math.floor(r()*n),free=(x,y,ww,hh)=>!hit(occ,x,y,ww,hh)&&!rectOnRoad(x,y,ww,hh,1);
 const put=(n,x,y,a=0,kk=1)=>{const v=LK.props[n][2];k.I.push({n:n+ri(v),x,y,a,k:kk})};
 /* place it if there is room (sizes turned with it), and keep that room */
 const calm=LK.look==='A',few=n=>!calm||r()<(KEEP[n]??.3);
 const place=(n,x,y,a=0,m=1,kk=1)=>{if(!few(n))return false;const p=LK.props[n],t=Math.abs(Math.sin(a))>.7,ww=(t?p[1]:p[0])*kk,hh=(t?p[0]:p[1])*kk;if(!free(x-ww/2-m,y-hh/2-m,ww+m*2,hh+m*2))return false;put(n,x,y,a,kk);occ.push([x-ww/2,y-hh/2,ww,hh]);return true};
 /* only what stands on this block counts, not the tower across the street */const on=b=>b.x<X+w&&b.x+b.w>X&&b.y<Y+h&&b.y+b.h>Y,big=!L.park&&A.bs.some(b=>on(b)&&b.deco!=='house'&&b.deco!=='shed'&&b.w*b.h>2500),gr=L.park||green(L._g0||L.g),houses=big?[]:A.bs.filter(b=>b.deco==='house'&&on(b)),inn=[X+SIDE,Y+SIDE,w-2*SIDE,h-2*SIDE],park=kind==='park'||kind!=='mall'&&gr&&!houses.length&&!big;
 k.kind=houses.length?'home':park?'park':'shop';k.bs=A.bs;
 /* houses: a yard each, with a drive, a path, garden beds and things to do outside */
 if(houses.length)for(const b of houses){const y={b,x0:inn[0],y0:inn[1],x1:inn[0]+inn[2],y1:inn[1]+inn[3]};
  for(const o of houses){if(o===b)continue;if(o.y<b.y+b.h&&o.y+o.h>b.y){if(o.x>=b.x+b.w)y.x1=Math.min(y.x1,(b.x+b.w+o.x)/2);else if(o.x+o.w<=b.x)y.x0=Math.max(y.x0,(o.x+o.w+b.x)/2)}else if(o.y>=b.y+b.h)y.y1=Math.min(y.y1,Math.max(b.y+b.h,(b.y+b.h+o.y)/2));else if(o.y+o.h<=b.y)y.y0=Math.max(y.y0,Math.min(b.y,(o.y+o.h+b.y)/2))}
  const d=[b.y-Y,X+w-b.x-b.w,Y+h-b.y-b.h,b.x-X];y.f=d.indexOf(Math.min(...d));y.t=r();k.yards.push(y);
  /* the drive and the path run from the house to the road */
  const hz=y.f%2===0,len=hz?b.w:b.h,dw=20,off=len>58?(r()<.5?6:len-dw-6):-1;
  if(off>=0){const q=hz?[b.x+off,y.f===0?Y:b.y+b.h,dw,y.f===0?b.y-Y:Y+h-b.y-b.h]:[y.f===1?b.x+b.w:X,b.y+off,y.f===1?X+w-b.x-b.w:b.x-X,dw];if(q[2]>4&&q[3]>4&&!hit(occ.filter(o=>!(o[0]===b.x-3&&o[1]===b.y-3)),q[0]+2,q[1]+2,q[2]-4,q[3]-4)){y.drive=q;occ.push(q)}
   const po=off===6?len-14:8,p2=hz?[b.x+po,y.f===0?Y+SIDE:b.y+b.h,7,Math.max(0,y.f===0?b.y-Y-SIDE:Y+h-SIDE-b.y-b.h)]:[y.f===1?b.x+b.w:X+SIDE,b.y+po,Math.max(0,y.f===1?X+w-SIDE-b.x-b.w:b.x-X-SIDE),7];y.path=p2;y.door=po+3.5;if(p2[2]>3&&p2[3]>3)occ.push(p2);
   const lx=hz?b.x+po+12:(y.f===1?X+w-SIDE-4:X+SIDE+4),ly=hz?(y.f===0?Y+SIDE+4:Y+h-SIDE-4):b.y+po+12;place('letter',lx,ly,hz?0:PI/2,0)}
  /* flowers and bushes against the front wall */
  for(let q=0;q<3;q++){const t=(q+.5)/3*len,bx=hz?b.x+t:(y.f===1?b.x+b.w+9:b.x-9),by=hz?(y.f===0?b.y-9:b.y+b.h+9):b.y+t;if(r()<.75)place(r()<.55?'wild':'bush',bx,by,0,-3,.8)}
  /* the back and side yards */
  const list=['tramp','patio','veg','pool2','bbq','bath','sand','bush','gnome','rug','veg','bush','pot','hay'].filter(n=>n!=='hay'&&n!=='rug'),want=2+ri(3);let got=0;
  for(let t=0;t<26&&got<want;t++){const n=list[ri(list.length)],p=LK.props[n],xx=y.x0+p[0]/2+r()*Math.max(1,y.x1-y.x0-p[0]),yy=y.y0+p[1]/2+r()*Math.max(1,y.y1-y.y0-p[1]);if(yy+p[1]/2>y.y1+1||xx+p[0]/2>y.x1+1)continue;if(place(n,xx,yy,0,2))got++}
  for(let t=0;t<7;t++)place(r()<.6?'tuft':'wild',y.x0+8+r()*(y.x1-y.x0-16),y.y0+8+r()*(y.y1-y.y0-16),0,-2,.7)}
 /* parks: flower beds, picnics, a playground */
 if(park){/* the playground: a sandpit on free lawn, clear of the paths, the pond and the trees, with the toys set out in it */
  if(r()<.65)for(let t=0;t<60&&!k.play;t++){const ww=t<30?112:98,hh=t<30?102:92,xx=inn[0]+8+r()*(inn[2]-16-ww),yy=inn[1]+8+r()*(inn[3]-16-hh);if(!free(xx,yy,ww,hh))continue;k.play=[xx,yy,ww,hh];put('swing',xx+ww/2,yy+21,0);put('slide',xx+25,yy+hh-32,0);put('merry',xx+ww-30,yy+hh-28,0);occ.push([xx-3,yy-3,ww+6,hh+6])}
  const n=Math.round(w*h/2600);for(let t=0;t<n*2.4;t++){const xx=inn[0]+12+r()*(inn[2]-24),yy=inn[1]+12+r()*(inn[3]-24),q=r();place(q<.34?'wild':q<.5?'bush':q<.6?'rug':q<.7?'bench':q<.78?'fern':q<.84?'stump':q<.9?'rock':'grass',xx,yy,q>=.6&&q<.7?[0,PI/2,PI,-PI/2][ri(4)]:0,q<.5?0:3,q>=.84&&q<.9?.7:1)}
  if(k.I.length)for(const d of decor)if(d.t==='pond'&&d.x>X&&d.x<X+w&&d.y>Y&&d.y<Y+h)for(let q=0;q<4;q++)k.I.push({n:'duck'+q%2,x:d.x+Math.cos(q*2.1)*d.r*.55,y:d.y+Math.sin(q*2.1)*d.r*.5,a:q*1.7,k:1,swim:1})}
 /* shops and yards: deliveries out the back, plants and tables out the front */
 if(!houses.length&&!park){const main=A.bs.filter(b=>b.w*b.h>2500);for(const b of main){const food=/FISH|TACO|BURGER|PIE|BAKERY|DELI|COFFEE|NOODLE|PIZZA|DUMPLING|PUB|SHACK|KEZ|RAY|DUSTY/i.test(b.label||'')||b.label==='food';
   const sides=[[b.y-Y,0],[X+w-b.x-b.w,1],[Y+h-b.y-b.h,2],[b.x-X,3]].sort((p,q)=>q[0]-p[0]),fr=L.front?({n:0,e:1,s:2,w:3})[L.front]:sides[0][1],bk=(fr+2)%4;b._fr32=fr;
   const along=(s,t,d)=>s===0?[b.x+t*b.w,b.y-d]:s===1?[b.x+b.w+d,b.y+t*b.h]:s===2?[b.x+t*b.w,b.y+b.h+d]:[b.x-d,b.y+t*b.h],an=[0,PI/2,PI,-PI/2];
   if(b.label&&b.hf<.4)for(const t of[.1,.9]){const[x,y]=along(fr,t,9);place('pot',x,y,0,-1)}
   if(food)for(let q=0;q<4;q++){const[x,y]=along(fr,.16+q*.23,30);place('cafe',x,y,0,-3,.86)}
   for(const s of[bk,(fr+1)%4,(fr+3)%4,fr])for(let q=0;q<3;q++){if(r()<.45)continue;const n=['skip','crates','pallet','ac','crates','vend','power','cone','bush','planter'][ri(10)],p=LK.props[n],[x,y]=along(s,.12+r()*.76,p[1]/2+3);place(n,x,y,n==='bush'||n==='cone'?0:an[s],0)}}
  for(let t=0;t<14;t++){const xx=inn[0]+8+r()*(inn[2]-16),yy=inn[1]+8+r()*(inn[3]-16),q=r();place(q<.2?'crates':q<.32?'pallet':q<.5?'cone':q<.62?'bush':q<.72?'planter':q<.8?'bikes':q<.9?'grass':'pot',xx,yy,0,3)}}
 /* the footpath: trees in pits, and the small things a street collects */
 const homes=k.kind==='home';for(let s=0;s<4;s++){const len=s%2?h:w,a=[0,PI/2,PI,-PI/2][s],at=(t,d)=>s===0?[X+t,Y+d]:s===1?[X+w-d,Y+t]:s===2?[X+t,Y+h-d]:[X+d,Y+t];let q=0;
  for(let t=50;t<len-46;t+=26+r()*12,q++){const tree=q%2===0;if(tree){const[x,y]=at(t,8.5);if(few('pitl')&&free(x-8,y-8,16,16)){put('pitl',x,y,0);occ.push([x-9,y-9,18,18]);const tk=r(),kd=homes?'':r()<.12?'palm':'';k.T.push({x,y,r:12.5+r()*4.5,v:ri(4),kind:kd,c:tk<.10?'#8f6fc4':tk<.17?'#d9785a':tk<.24?'#c9a63a':['#4f8a3a','#5c9440','#437c3a','#6a9a46'][ri(4)],s:r()*TAU});continue}}
   const n=homes?['bin','hydrant','power','post','meter','bush'][ri(6)]:STREET[ri(STREET.length)],p=LK.props[n],[x,y]=at(t,Math.max(4,p[1]/2+(n==='bench'?5:1)));place(n,x,y,a,0)}
  if(!homes&&!park&&r()<.24){const[x,y]=at(len*(.3+r()*.4),9);if(place('shelter',x,y,a+PI,-2)){k.bus=k.bus||[];k.bus.push([s,x,y])}}}
 k.I.sort((a,b)=>a.y-b.y);return k}
LK.block=(L,w,h,kd)=>block(L,w,h,kd);
/* ---------- the part of a block that is painted into the ground ---------- */
const VC=(c,a)=>{const p=rgb(col(c));return`rgba(${p[0]},${p[1]},${p[2]},${a})`};
function blockPaint(O,w,h,k){const g=ctx,S=K.S,X=O.x,Y=O.y,ix=X+SIDE,iy=Y+SIDE,iw=w-2*SIDE,ih=h-2*SIDE,sd=(X*7+Y*13)|0;K.g=g;g.save();g.lineCap='butt';g.lineJoin='round';
 g.save();g.beginPath();g.rect(ix,iy,iw,ih);g.clip();
 const lawn=(x,y,ww,hh,c,vt,q)=>{
  /* plain grass, no mowing lines (they read as a grid): one even green, soft light and dark drifts, and tufts */
  g.fillStyle=VC(c,S==='B'?1:.95);g.fillRect(x,y,ww,hh);
  for(let i=0;i<ww*hh/3400;i++){const px=x+h2(i,q,81)*ww,py=y+h2(i,q,82)*hh,r=26+h2(i,q,83)*44,l=h2(i,q,84)<.5,gd=g.createRadialGradient(px,py,0,px,py,r);gd.addColorStop(0,l?'rgba(214,232,120,.13)':'rgba(24,70,30,.13)');gd.addColorStop(1,l?'rgba(214,232,120,0)':'rgba(24,70,30,0)');g.fillStyle=gd;g.fillRect(px-r,py-r,r*2,r*2)}
  g.lineWidth=1;for(let i=0;i<ww*hh/210;i++){const px=x+h2(i,q,85)*ww,py=y+h2(i,q,86)*hh,a=h2(i,q,87)*6.28,l=2+h2(i,q,88)*2.6;g.strokeStyle=i%3?'rgba(26,66,22,.3)':'rgba(208,230,130,.26)';g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);g.stroke()}
  /* daisies and clover */for(let i=0;i<ww*hh/520;i++){const px=x+h2(i,q,71)*ww,py=y+h2(i,q,72)*hh,v=h2(i,q,73);g.fillStyle=v<.2?'rgba(255,255,255,.8)':v<.28?'rgba(255,214,70,.85)':v<.65?'rgba(20,50,10,.22)':'rgba(210,235,130,.24)';g.fillRect(px,py,v<.28?1.3:2.2,1.3)}};
 if(k.kind==='home'){const gc=['#6fa850','#7fb356','#67a04c','#8fb259','#75a85e'];
  for(const y of k.yards){const q=(y.b.x*3+y.b.y)|0;lawn(y.x0,y.y0,y.x1-y.x0,y.y1-y.y0,gc[Math.floor(y.t*gc.length)],q&1,q)}
  /* low hedges and borders between the yards: a line of leaves, not a wall */
  for(const y of k.yards)for(const[x0,y0,x1,y1,edge]of[[y.x1,y.y0,y.x1,y.y1,y.x1>=ix+iw-1],[y.x0,y.y1,y.x1,y.y1,y.y1>=iy+ih-1]]){if(edge)continue;const Ln=hyp(x1-x0,y1-y0),n=Math.floor(Ln/5.2);if(y.t<.5){for(let i=0;i<=n;i++){const x=lerp(x0,x1,i/n),yy=lerp(y0,y1,i/n);D(x+1.4,yy+1.8,3.6,'#223a1c')}for(let i=0;i<=n;i++){const x=lerp(x0,x1,i/n),yy=lerp(y0,y1,i/n);C(x,yy,3.3,i%3?'#4c8038':'#5b9142',.6)}}else{g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=2.6;g.beginPath();g.moveTo(x0+1.4,y0+1.8);g.lineTo(x1+1.4,y1+1.8);g.stroke();L([[x0,y0],[x1,y1]],'#e8e2d2',1.9);for(let i=0;i<=n;i+=2){const x=lerp(x0,x1,i/n),yy=lerp(y0,y1,i/n);D(x,yy,1.5,'#cfc7b2')}}}
  for(const y of k.yards){const b=y.b;/* a garden bed round the house */const m=6.5;g.fillStyle=VC('#5b4230',S==='B'?1:.8);K.g=g;g.beginPath();g.roundRect(b.x-m,b.y-m,b.w+m*2,b.h+m*2,4);g.fill();if(S==='B'){g.strokeStyle=INK;g.lineWidth=.9;g.stroke()}
   for(let i=0;i<(b.w+b.h)/5;i++){const u=h2(i,b.x|0,74),s=Math.floor(h2(i,b.y|0,75)*4),px=s%2?(s===1?b.x+b.w+3.4:b.x-3.4):b.x+u*b.w,py=s%2?b.y+u*b.h:(s===0?b.y-3.4:b.y+b.h+3.4),c=['#4f8a3c','#6aa148','#3f7a3a'][i%3];D(px+.6,py+.8,2.3,'#1f3218');D(px,py,2.1,c);if(i%2)D(px-.4,py-.5,1,['#ff5d8f','#ffd23f','#ffffff','#b06cff','#ff8a3d'][i%5])}
   if(y.path&&y.path[2]>3&&y.path[3]>3){const[x,yy,ww,hh]=y.path,vt=hh>ww,n=Math.max(1,Math.round((vt?hh:ww)/7.5));for(let i=0;i<n;i++){const q=(i+.5)/n;const px=vt?x+ww/2+(h2(i,sd,76)-.5)*1.6:x+q*ww,py=vt?yy+q*hh:yy+hh/2+(h2(i,sd,76)-.5)*1.6;E(px,py,vt?3.7:3,vt?3:3.7,h2(i,sd,77)-.5,i%2?'#cfc8ba':'#bdb5a5',.7)}}}}
 else if(k.kind==='park'){lawn(ix,iy,iw,ih,'#6fae52',(sd>>3)&1,sd);
  if(k.play){g.fillStyle=VC('#c9a46a',S==='B'?1:.85);g.beginPath();g.roundRect(...k.play,16);g.fill();if(S==='B'){g.strokeStyle=INK;g.lineWidth=1.2}else{g.strokeStyle='rgba(90,60,30,.5)';g.lineWidth=2}g.stroke()}
  /* mown edge and a border of flowers along the footpath */
  for(let i=0;i<(iw+ih)/3.4;i++){const s=i%4,u=h2(i,sd,78),px=s%2?(s===1?ix+iw-5:ix+5):ix+u*iw,py=s%2?iy+u*ih:(s===0?iy+5:iy+ih-5);D(px+.5,py+.7,2,'#23401c');D(px,py,1.9,i%3?'#4f8a3c':'#6aa148');if(i%5<2)D(px-.3,py-.4,1,['#ff5d8f','#ffd23f','#ffffff','#ff8a3d','#b06cff'][i%5+(i>>3)%3])}}
 else{/* yards of concrete: poured in bays, stained, cracked, with weeds in the joints */
  if(S==='B'){g.fillStyle=VC(O.g,1);g.fillRect(ix,iy,iw,ih)}const st=54;g.strokeStyle=S==='B'?'rgba(27,20,48,.28)':'rgba(0,0,0,.2)';g.lineWidth=S==='B'?1:1.3;g.beginPath();for(let x=ix+st;x<ix+iw-8;x+=st){g.moveTo(x,iy);g.lineTo(x,iy+ih)}for(let y=iy+st;y<iy+ih-8;y+=st){g.moveTo(ix,y);g.lineTo(ix+iw,y)}g.stroke();if(S==='A'){g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=.8;g.beginPath();for(let x=ix+st+1.2;x<ix+iw-8;x+=st){g.moveTo(x,iy);g.lineTo(x,iy+ih)}for(let y=iy+st+1.2;y<iy+ih-8;y+=st){g.moveTo(ix,y);g.lineTo(ix+iw,y)}g.stroke()}
  for(let i=0;i<6;i++){for(let j=0;j<6;j++){const v=h2(i,j,sd%977);if(v<.3){g.fillStyle=v<.15?'rgba(0,0,0,.07)':'rgba(255,255,255,.07)';g.fillRect(ix+i*st,iy+j*st,st,st)}}}
  for(let i=0;i<9;i++){const x=ix+h2(i,sd,79)*iw,y=iy+h2(i,sd,80)*ih,rr=5+h2(i,sd,81)*13,q=g.createRadialGradient(x,y,0,x,y,rr);q.addColorStop(0,S==='C'?'rgba(8,0,30,.42)':'rgba(16,14,20,.3)');q.addColorStop(1,'rgba(16,14,20,0)');g.fillStyle=q;g.fillRect(x-rr,y-rr,rr*2,rr*2)}
  g.strokeStyle='rgba(10,10,14,.34)';g.lineWidth=.9;for(let i=0;i<7;i++){let x=ix+h2(i,sd,82)*iw,y=iy+h2(i,sd,83)*ih,a=h2(i,sd,84)*TAU;g.beginPath();g.moveTo(x,y);for(let q=0;q<7;q++){a+=(h2(i,q,85)-.5)*1.5;x+=Math.cos(a)*8;y+=Math.sin(a)*8;g.lineTo(x,y)}g.stroke()}
  for(let i=0;i<46;i++){const vt=h2(i,sd,86)<.5,q=Math.floor(h2(i,sd,87)*(vt?iw:ih)/st)*st,u=h2(i,sd,88),x=vt?ix+q:ix+u*iw,y=vt?iy+u*ih:iy+q;for(let z=0;z<4;z++)K.g&&(g.strokeStyle=col(z%2?'#7aa548':'#567f34'),g.lineWidth=.8,g.beginPath(),g.moveTo(x,y),g.lineTo(x+(h2(i,z,89)-.5)*5,y-1.4-h2(i,z,90)*2.6),g.stroke())}
  /* a sheen of rain or neon on the ground */
  if(S==='C')for(let i=0;i<4;i++)GL(ix+h2(i,sd,91)*iw,iy+h2(i,sd,92)*ih,34+h2(i,sd,93)*30,['#ff4fa0','#ff8a3d','#38d6ff','#a45cff'][(i+sd)&3])
  /* a loading box and arrows on the bigger yards */}
 g.restore();
 /* the drives cross the footpath, with a dropped kerb */
 for(const y of k.yards)if(y.drive){const[x,yy,ww,hh]=y.drive,vt=y.f%2===0;K.g=g;g.fillStyle=VC(y.t<.6?'#c4beb2':'#8f8a84',1);g.fillRect(x,yy,ww,hh);g.strokeStyle=S==='B'?INK:'rgba(0,0,0,.25)';g.lineWidth=.9;g.strokeRect(x,yy,ww,hh);g.fillStyle='rgba(20,18,24,.13)';if(vt){g.fillRect(x+3.4,yy,3.6,hh);g.fillRect(x+ww-7,yy,3.6,hh)}else{g.fillRect(x,yy+3.4,ww,3.6);g.fillRect(x,yy+hh-7,ww,3.6)}g.fillStyle='rgba(16,14,20,.24)';g.beginPath();g.ellipse(x+ww/2,yy+hh/2,3.4,2.6,.4,0,TAU);g.fill();g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=.8;g.beginPath();const n=Math.floor((vt?hh:ww)/16);for(let i=1;i<n;i++){if(vt){g.moveTo(x,yy+i*16);g.lineTo(x+ww,yy+i*16)}else{g.moveTo(x+i*16,yy);g.lineTo(x+i*16,yy+hh)}}g.stroke()}
 /* the footpath: a brick edge, service covers, and yellow dots at the crossings */
 {const e=S==='B'?'#d98a5a':S==='A'?'#a9745a':'#b05a8a';g.strokeStyle=VC(e,S==='A'?.62:.85);g.lineWidth=3;g.strokeRect(ix-1.6,iy-1.6,iw+3.2,ih+3.2);g.strokeStyle=S==='B'?INK:'rgba(0,0,0,.24)';g.lineWidth=S==='B'?.9:.7;g.strokeRect(ix,iy,iw,ih);if(S==='A'){g.strokeStyle='rgba(60,30,20,.32)';g.lineWidth=3;g.setLineDash([.7,5]);g.strokeRect(ix-1.6,iy-1.6,iw+3.2,ih+3.2);g.setLineDash([])}
  for(const[cx,cy]of[[X,Y],[X+w,Y],[X,Y+h],[X+w,Y+h]]){const sx=cx===X?1:-1,sy=cy===Y?1:-1;for(const[a,b,c,d]of[[cx+sx*4,cy+sy*17,cx+sx*10,cy+sy*31],[cx+sx*17,cy+sy*4,cx+sx*31,cy+sy*10]]){const x0=Math.min(a,c),y0=Math.min(b,d),ww=Math.abs(a-c),hh=Math.abs(b-d);g.fillStyle=VC('#f0bf34',1);g.fillRect(x0,y0,ww,hh);if(S==='B'){g.strokeStyle=INK;g.lineWidth=.8;g.strokeRect(x0,y0,ww,hh)}g.fillStyle=S==='B'?'rgba(27,20,48,.5)':'rgba(110,70,0,.45)';for(let q=1.6;q<ww;q+=2.8)for(let z=1.6;z<hh;z+=2.8)g.fillRect(x0+q-.5,y0+z-.5,1.1,1.1)}}
  for(let i=0;i<10;i++){const s=i%4,u=46+h2(i,sd,94)*(w-92),px=s%2?(s===1?X+w-8:X+8):X+u,py=s%2?Y+Math.min(h-46,u):(s===0?Y+8:Y+h-8);if(h2(i,sd,95)<.45){R(px-2.6,py-2,5.2,4,'#8b8f94',.4,.5);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.4;g.beginPath();g.moveTo(px-2,py);g.lineTo(px+2,py);g.stroke()}else{g.fillStyle='rgba(30,26,34,.24)';for(let q=0;q<5;q++){g.beginPath();g.arc(px+(h2(i,q,96)-.5)*9,py+(h2(i,q,97)-.5)*8,.5+h2(i,q,98)*.5,0,TAU);g.fill()}}}}
 g.restore()}
/* ---------- the streets ---------- */
const arrow=(g,x,y,dir,kind)=>{g.save();g.translate(x,y);if(dir<0)g.rotate(PI);g.beginPath();g.rect(-13,-1.3,17,2.6);g.moveTo(4,-4.2);g.lineTo(13,0);g.lineTo(4,4.2);g.closePath();if(kind===1){g.rect(-6,-7,2.6,6);g.moveTo(-9,-6.4);g.lineTo(-4.7,-13);g.lineTo(-.4,-6.4);g.closePath()}else if(kind===2){g.rect(-6,1,2.6,6);g.moveTo(-9,6.4);g.lineTo(-4.7,13);g.lineTo(-.4,6.4);g.closePath()}g.fill();g.restore()};
function streetPaint(n,o,e){const g=ctx,S=K.S,Lx=hyp(o.x-n.x,o.y-n.y),a=HR+4,b=Lx-HR-4;if(b-a<60)return;const sd=e.id,v=i=>h2(sd,i,120);g.save();g.translate(n.x,n.y);g.rotate(Math.atan2(o.y-n.y,o.x-n.x));K.g=g;
 /* grime along the gutters, brighter down the middle of each lane */
 g.fillStyle=S==='C'?'rgba(6,0,24,.34)':'rgba(12,12,18,.2)';for(const y of[-HR+1,HR-6])g.fillRect(a,y,b-a,5);
 if(S==='A'){g.fillStyle='rgba(255,255,255,.035)';for(const y of[-LANE,LANE])g.fillRect(a,y-3,b-a,6)}
 /* double yellow lines by the corners, a white edge line between them */
 const ye=S==='A'?'rgba(240,190,50,.86)':S==='B'?'#ffcf2e':'rgba(255,170,60,.95)';g.fillStyle=ye;for(const y of[-HR+5,-HR+8,HR-6.4,HR-9.4])for(const[x,ww]of[[a+18,40],[b-58,40]])g.fillRect(x,y,ww,1.4);
 g.fillStyle=pats().paint;/* turn arrows before the lights: traffic keeps left */
 const k1=Math.floor(v(1)*3),k2=Math.floor(v(2)*3);arrow(g,b-46,-LANE,1,k1);arrow(g,a+46,LANE,-1,k2)
 /* a bike lane, or parking marks, down some streets */
 if(b-a<240);else if(v(4)<.34){g.fillStyle=S==='A'?'rgba(58,140,96,.62)':S==='B'?'#48c98a':'rgba(30,170,160,.42)';for(const y of[-HR+10,HR-20])g.fillRect(a+64,y,b-a-128,10);g.fillStyle='rgba(255,255,255,.72)';for(const y of[-HR+20,HR-21])g.fillRect(a+64,y,b-a-128,1.2);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1.1;for(const[x,y]of[[a+92,-HR+15],[b-92,HR-15]]){g.beginPath();g.arc(x-4,y,2.6,0,TAU);g.moveTo(x+6.6,y);g.arc(x+4,y,2.6,0,TAU);g.moveTo(x-4,y);g.lineTo(x-1,y-2.4);g.lineTo(x+3,y-2.4);g.lineTo(x+4,y);g.moveTo(x-1,y-2.4);g.lineTo(x+.6,y+.4);g.lineTo(x+3,y-2.4);g.stroke()}}
 else if(v(4)<.7){g.strokeStyle='rgba(255,255,255,.62)';g.lineWidth=1.3;g.beginPath();for(const sy of[-1,1]){const y=sy*(HR-13);g.moveTo(a+66,y);g.lineTo(b-66,y);for(let x=a+66;x<=b-65;x+=(b-a-132)/4){g.moveTo(x,y);g.lineTo(x,sy*(HR-2))}}g.stroke()}
 /* covers, patches, cracks, drips, skid marks and leaves in the gutter */
 for(let i=0;i<1;i++){if(v(9)<.4)break;const x=a+40+v(10+i)*(b-a-80),y=(v(12+i)-.5)*70;D(x+.5,y+.7,5.2,'#0d0d12');C(x,y,4.8,'#4b4e56',.8);g.strokeStyle=col('#7d828c');g.lineWidth=.6;g.beginPath();for(let q=-3;q<=3;q+=1.5){g.moveTo(x+q,y-Math.sqrt(14-q*q));g.lineTo(x+q,y+Math.sqrt(14-q*q))}g.stroke()}
 if(v(14)<.5&&b-a>260){const x=a+90+v(16)*(b-a-220),y=(v(18)<.5?-1:1)*LANE,ww=30+v(22)*30,hh=20,j=i=>(v(100+i)-.5)*4;g.beginPath();g.moveTo(x+j(0),y-hh/2+j(1));g.lineTo(x+ww+j(2),y-hh/2+j(3));g.lineTo(x+ww+j(4),y+hh/2+j(5));g.lineTo(x+j(6),y+hh/2+j(7));g.closePath();g.fillStyle=S==='B'?'rgba(27,20,60,.12)':'rgba(8,8,14,.13)';g.fill();g.strokeStyle='rgba(6,6,10,.2)';g.lineWidth=.9;g.stroke()}
 g.strokeStyle=S==='B'?'rgba(27,20,48,.42)':'rgba(6,6,10,.34)';for(let i=0;i<3;i++){let x=a+30+v(30+i)*(b-a-60),y=(v(36+i)-.5)*84,an=v(42+i)*TAU;g.lineWidth=.6+v(48+i)*.4;g.beginPath();g.moveTo(x,y);for(let q=0;q<8;q++){an+=(h2(sd,i*9+q,121)-.5)*1.7;x+=Math.cos(an)*7;y+=Math.sin(an)*5;if(Math.abs(y)>HR-4)break;g.lineTo(x,y);if(q===3){g.moveTo(x+Math.cos(an+1)*9,y+Math.sin(an+1)*7);g.lineTo(x,y)}}g.stroke()}
 for(let i=0;i<8;i++){const x=i<4?b-24-v(60+i)*70:a+24+v(60+i)*70,y=(i<4?-LANE:LANE)+(v(70+i)-.5)*8,rr=2+v(80+i)*5,q=g.createRadialGradient(x,y,0,x,y,rr);q.addColorStop(0,'rgba(4,4,10,.42)');q.addColorStop(1,'rgba(4,4,10,0)');g.fillStyle=q;g.fillRect(x-rr,y-rr,rr*2,rr*2)}
 if(v(90)<.5){g.strokeStyle='rgba(6,6,12,.27)';g.lineWidth=3;const x=a+60+v(91)*(b-a-200),y=(v(92)<.5?-1:1)*LANE;for(const q of[-7,7]){g.beginPath();g.moveTo(x,y+q);g.quadraticCurveTo(x+50,y+q,x+96,y+q+(v(93)-.5)*34);g.stroke()}}
 if(S!=='B'||v(94)<.5)for(let i=0;i<34;i++){const x=a+h2(sd,i,122)*(b-a),y=(i%2?1:-1)*(HR-1.6-h2(sd,i,123)*6);g.fillStyle=col(['#b5732e','#d09a3a','#8a5a2a','#7a8a3a'][i%4]);g.beginPath();g.ellipse(x,y,1.5,.8,h2(sd,i,124)*3,0,TAU);g.fill()}
 /* wet road: the lights of the town in it */
 if(S==='C'){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const x=a+h2(sd,i,125)*(b-a),y=(h2(sd,i,126)-.5)*78,rx=26+h2(sd,i,127)*50,ry=4+h2(sd,i,128)*8,p=rgb(['#ff4fa0','#ff7a3d','#38d6ff','#a45cff','#ffb347'][(i+sd)%5]);g.save();g.translate(x,y);g.scale(rx,ry);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,`rgba(${p},.30)`);q.addColorStop(1,`rgba(${p},0)`);g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()}g.restore()}
 else if(S==='A'&&v(95)<.3){const x=a+60+v(96)*(b-a-120),y=(v(97)<.5?-1:1)*(HR-12);const q=g.createLinearGradient(x-16,y-6,x+16,y+6);q.addColorStop(0,'rgba(150,190,225,.42)');q.addColorStop(.5,'rgba(215,232,245,.5)');q.addColorStop(1,'rgba(90,120,150,.4)');g.fillStyle=q;g.beginPath();g.ellipse(x,y,17,6,.08,0,TAU);g.ellipse(x+11,y+2,9,4,0,0,TAU);g.fill()}
 g.restore()}
/* posts with reflectors and gravel along the highways, once per road */
function hwyPosts(h){if(h._po32)return h._po32;const out=[];let acc=0,sd=0;for(let i=1;i<h.pts.length;i++){const[x0,y0]=h.pts[i-1],[x1,y1]=h.pts[i],l=hyp(x1-x0,y1-y0);if(l<.01)continue;const ux=(x1-x0)/l,uy=(y1-y0)/l;for(let d=60-acc;d<l;d+=60){sd++;const x=x0+ux*d,y=y0+uy*d;for(const s of[-1,1]){const px=x-uy*s*(HWW/2+17),py=y+ux*s*(HWW/2+17);if(!onRoad(px,py)&&(tAt(px,py)&1))out.push([px,py,Math.atan2(uy,ux),(sd%2)*2+(s>0?1:0)])}}acc=(acc+l)%60}return h._po32=out}
/* ---------- all of it, tile by tile ---------- */
{const _d=drawRoadsStaticG;drawRoadsStaticG=function*(){if(!LK.on){yield*_d();return}K.S=LK.look;for(const C of CITIES){if(C.x0+C.w+400<vx0||C.x0-400>vx1||C.y0+C.h+400<vy0||C.y0-400>vy1)continue;for(const l of C.lots)LK.ownLot(l);for(const l of C.verge)LK.ownLot(l)}for(const s of SUPERS)LK.ownLot(s);
 /* the look's colours are in the lots already (see set); the painter underneath draws the bones */
 yield*_d();K.S=LK.look;
 try{for(const C of CITIES){if(C.x0+C.w+200<vx0||C.x0-200>vx1||C.y0+C.h+200<vy0||C.y0-200>vy1)continue;
   for(const l of C.lots){if(!vis(l.x+LOT/2,l.y+LOT/2,LOT))continue;const k=block(l,LOT,LOT);yield;blockPaint(l,LOT,LOT,k);yield}
   for(const s of SUPERS){if(s.C!==C||!vis(s.x+s.w/2,s.y+s.h/2,s.w+s.h))continue;const k=block(s,s.w,s.h,s.kind);yield;blockPaint(s,s.w,s.h,k);yield}
   for(const id of C.nodeIds){const n=NODES[id];if(!vis(n.x,n.y,B+40))continue;for(const eid of n.e){const e=EDGES[eid];if(e.hw||e.sub||e.rural)continue;const o=NODES[other(e,id)];if(o.id<id||!o.C)continue;streetPaint(n,o,e)}}yield}
  for(const h of HPATHS){if(!h.pts||h.x1<vx0-60||h.x0>vx1+60||h.y1<vy0-60||h.y0>vy1+60)continue;const g=ctx;K.g=g;for(const[x,y,a,q]of hwyPosts(h)){if(!vis(x,y,8))continue;SC(x,y,1.3,4);C(x,y,1.7,'#f4f4f0',.6);D(x,y,.8,q&1?'#e0483b':'#ffb52e')}}
 }catch(e){oops('ground',e)}}}
/* ---------- out of town: grass, flowers, stones and whatever the sea leaves ---------- */
const SC2={CS:150,m:new Map(),im:null};
/* the colour of the ground, from the island map */
function gcol(x,y){/* the mine, the prison and the rest are drawn on the map a little later: look again then */if(SC2.im&&!SC2.fin&&window.BIG24&&BIG24.mapDone){SC2.im=null;SC2.m.clear()}if(!SC2.im)SC2.fin=!window.BIG24||BIG24.mapDone;let M=SC2.im;if(!M){const c=document.createElement('canvas'),k=.5;c.width=Math.ceil(mapCv.width*k);c.height=Math.ceil(mapCv.height*k);const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(mapCv,0,0,c.width,c.height);M=SC2.im={d:q.getImageData(0,0,c.width,c.height).data,w:c.width,h:c.height,k:MAPS*k}}
 const i=clamp(Math.floor(x*M.k),0,M.w-1),j=clamp(Math.floor(y*M.k),0,M.h-1),o=(j*M.w+i)*4;return[M.d[o],M.d[o+1],M.d[o+2]]}
function near32(x,y){for(const p of window.PLACES32?PLACES32.list:[]){const r=(p.r||p.R||260)+60;if(Math.abs(p.x-x)<r&&Math.abs(p.y-y)<r)return true}return false}
/* nothing grows on concrete, gravel yards or the water of a dam: roadhouses, the prison and the solar farm are bare, elsewhere the colour of the ground tells */
const yard=(x,y,r,q,b)=>{const p=(window.BIG24?BIG24.places:[]).find(p=>{const m=p.id==='prison'?220:0;return x>p.x0-m&&x<p.x1+m&&y>p.y0-m&&y<p.y1+m});if(p&&(/^(rh\d|prison|solar)$/.test(p.id)||p.pit&&hyp((x-p.pit.x)/p.pit.rx,(y-p.pit.y)/p.pit.ry)<1.03||Math.max(r,q,b)-Math.min(r,q,b)<40))return true;return b>=r-6&&b>=q-14&&!(r>205&&q>205)};
function biome(x,y){const t=tAt(x,y);if(typeof AIRPORTS!=='undefined'&&AIRPORTS.some(A=>Math.abs(x-A.x)<590&&Math.abs(y-A.y)<86))return'';if((biome.pads||(biome.pads=decor.filter(d=>d.t==='helipad'))).some(d=>hyp(x-d.x,y-d.y)<112))return'';if(!(t&1)||t&(2|8|64|128|256|8192|16384|32768))return'';if(t&512)return'snow';if(window.inPkFoot&&inPkFoot(x,y)){/* up on a mountain: no ferns in the snow */const[r,q]=gcol(x,y);return r>q+34?'':'peak'}if(t&16)return'forest';if(t&1024)return'';if(t&32)return'farm';if(hyp(x-VOLC.x,y-VOLC.y)<VOLC.R+60&&[[0,0],[30,0],[-30,0],[0,30],[0,-30]].some(q=>onLava(x+q[0],y+q[1])))return'';const[r,q,b]=gcol(x,y),s=r-q;
 if(yard(x,y,r,q,b)&&!(t&4096))return'';if(t&4096)return r>q+16?'redrock':'rock';if(r>205&&q>205&&b>196||r-b<26&&r>q)return'snow';if(r>205&&q>185&&b>140)return'sand';if(r>q+34&&r>b+50)return'red';if(r>q+4&&r>140)return'dry';return t&32?'farm':'green'}
/* what grows where: name, how often, which kinds (first, how many) */
const PICK={green:[['grass',.36,0,3],['wild',.17,0,7],['tuft',.18,0,4],['bush',.10,0,4],['rock',.05,0,3],['peb',.03,0,1],['fern',.03,0,2],['log',.015,0,2],['stump',.01,0,1],['shroom',.015,0,2]],
 farm:[['grass',.42,0,3],['wild',.14,0,7],['tuft',.2,0,4],['hay',.05,0,1],['peb',.03,0,1]],
 dry:[['grass',.3,3,3],['tuft',.24,4,4],['spin',.14,0,3],['rock',.08,6,2],['bush',.08,3,3],['peb',.05,2,1],['log',.02,1,1],['bone',.01,0,1]],
 red:[['spin',.36,0,3],['rock',.13,3,3],['tuft',.12,4,4],['peb',.12,1,1],['mound',.05,0,2],['bush',.07,4,3],['log',.02,1,1],['bone',.012,0,1]],
 rock:[['rock',.34,0,3],['peb',.3,3,1],['tuft',.15,4,4],['bush',.05,4,2]],redrock:[['rock',.34,3,3],['peb',.3,1,1],['spin',.15,0,3]],
 sand:[['shell',.3,0,3],['drift',.05,0,1],['peb',.12,2,1],['towel',.05,0,4],['castle',.03,0,1],['tuft',.1,5,2]],
 snow:[['rock',.16,0,3],['peb',.08,3,1]],peak:[['rock',.1,0,3],['peb',.07,3,1]],forest:[['fern',.12,0,2],['shroom',.05,0,2],['log',.03,0,2]]};
const shore=(x,y)=>{for(const d of[70,180,320])for(let q=0;q<10;q++){const t=tAt(x+Math.cos(q*TAU/10)*d,y+Math.sin(q*TAU/10)*d);if(!(t&(1|2|4|8|128|16384)))return true}return false};
function cell(i,j){const k=i*4096+j;let c=SC2.m.get(k);if(c){SC2.m.delete(k);SC2.m.set(k,c);return c}c=[];const CS=SC2.CS,n=12;
 for(let q=0;q<n;q++){if(LK.look==='A'&&q>4)break;const x=(i+h2(i*31+q,j,131))*CS,y=(j+h2(i*31+q,j,132))*CS,bm=biome(x,y);if(!bm)continue;const T=PICK[bm];let v=h2(i*31+q,j,133),pk=null;for(const t of T){if((v-=t[1])<0){pk=t;break}}if(!pk)continue;
  if(bm==='sand'&&pk[0]!=='peb'&&pk[0]!=='tuft'&&!shore(x,y))continue;/* no towels and sandcastles in the desert */const[nm,,v0,vn]=pk,vv=v0+Math.floor(h2(i*31+q,j,134)*vn);if(near32(x,y)||circOnRoad(x,y,16)||window.PORT33&&PORT33.paved(x,y,20)||window.LEVEL33&&LEVEL33.bare(x,y,24))continue;
  if(nm==='hay'&&h2(i,j,135)<.6)continue;
  /* plants grow in company: two or three more beside it */const m=nm==='grass'||nm==='wild'||nm==='tuft'||nm==='spin'||nm==='fern'?2+Math.floor(h2(i*31+q,j,136)*3):1,sc=.8+h2(i*31+q,j,137)*.5;
  for(let z=0;z<m;z++){const xx=x+(z?(h2(q,z+i,138)-.5)*46:0),yy=y+(z?(h2(q,z+j,139)-.5)*38:0);if(z&&(biome(xx,yy)!==bm||circOnRoad(xx,yy,10)||window.PORT33&&PORT33.paved(xx,yy,12)||window.LEVEL33&&LEVEL33.bare(xx,yy,16)))continue;c.push({n:nm+vv,x:xx,y:yy,a:nm==='rock'||nm==='peb'||nm==='log'||nm==='shell'||nm==='drift'?h2(q,i+z,140)*TAU:0,k:sc*(z?.8:1)*(nm==='rock'&&h2(q,j,141)<.12?1.9:1),s:nm==='peb'||nm==='grass'||nm==='shell'||nm==='tuft'?1:0})}}
 c.sort((a,b)=>a.y-b.y);SC2.m.set(k,c);if(SC2.m.size>900)SC2.m.delete(SC2.m.keys().next().value);return c}
LK.biome=biome;
/* standing things: blocks in view, then the country cells in view */
const seen=[];LK.count=0;
function blocksIn(){seen.length=0;for(const C of CITIES){if(C.x0+C.w+200<vx0||C.x0-200>vx1||C.y0+C.h+200<vy0||C.y0-200>vy1)continue;for(const l of C.lots)if(l.x<vx1+20&&l.x+LOT>vx0-20&&l.y<vy1+20&&l.y+LOT>vy0-20&&l._k32)seen.push(l._k32);for(const s of SUPERS)if(s.C===C&&s.x<vx1+20&&s.x+s.w>vx0-20&&s.y<vy1+20&&s.y+s.h>vy0-20&&s._k32)seen.push(s._k32)}return seen}
function props(){const z=cam.z||1;LK.count=0;if(z<.3)return;K.S=LK.look;const Q=sheet(),small=z>=.62&&!GFX.lite,c=ctx;
 for(const k of blocksIn())for(const o of k.I){if(o.x<vx0-26||o.x>vx1+26||o.y<vy0-26||o.y>vy1+26)continue;LK.count++;if(o.swim){const a=GT*.12+o.a;stamp(c,Q,{n:o.n,a:Math.sin(a)*1.4+o.a,k:1},o.x+Math.sin(a)*8,o.y+Math.cos(a*1.3)*6)}else stamp(c,Q,o,o.x,o.y)}
 if(z<.42||typeof P!=='undefined'&&P.room)return;const CS=SC2.CS,i0=Math.floor((vx0-30)/CS),i1=Math.floor((vx1+30)/CS),j0=Math.floor((vy0-30)/CS),j1=Math.floor((vy1+30)/CS);let made=0;const c0=performance.now();
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const key=i*4096+j;if(!SC2.m.has(key)){if(made&&performance.now()-c0>PT33.see()*.5)continue;made++}for(const o of cell(i,j)){if(o.s&&!small)continue;const e=1+gz(o.x,o.y),x=cam.x+(o.x-cam.x)*e,y=cam.y+(o.y-cam.y)*e;if(x<vx0-24||x>vx1+24||y<vy0-24||y>vy1+24)continue;LK.count++;stamp(c,Q,o,x,y)}}}
{const _d=drawRoads;drawRoads=function(){_d.apply(this,arguments);if(LK.on&&!(typeof P!=='undefined'&&P.room))try{props()}catch(e){oops('props',e)}}}
/* street trees: over the people, thinner when you are under one */
{const _c=canopyDraw;window.canopyDraw=canopyDraw=function(){if(LK.on&&!P.room&&(cam.z||1)>.28)try{K.S=LK.look;const me=P.car||P;for(const k of blocksIn())for(const t of k.T){if(t.x<vx0-30||t.x>vx1+30||t.y<vy0-30||t.y>vy1+30)continue;LK.tree(t,hyp(t.x-me.x,t.y-me.y)<t.r+12?.42:1)}}catch(e){oops('trees',e)}return _c.apply(this,arguments)}}
/* blocks are worked out a few at a time as you come near, so nothing stalls */
LK.warm=(x,y,R0,n=3)=>{const go=typeof n==='function'?n:()=>n-->0,L=[];for(const C of CITIES){if(C.x0-R0>x||C.x0+C.w+R0<x||C.y0-R0>y||C.y0+C.h+R0<y)continue;for(const l of C.lots)if(!l._k32&&Math.abs(l.x+150-x)<R0&&Math.abs(l.y+150-y)<R0)L.push([hyp(l.x+150-x,l.y+150-y),l,0]);for(const s of SUPERS)if(s.C===C&&!s._k32&&Math.abs(s.x+s.w/2-x)<R0+200&&Math.abs(s.y+s.h/2-y)<R0+200)L.push([hyp(s.x+s.w/2-x,s.y+s.h/2-y),s,1])}
 /* the nearest first */
 if(L.length>1)L.sort((a,b)=>a[0]-b[0]);for(const[,l,big]of L){if(lazyNear(Math.floor(l.x/CH),Math.floor(l.y/CH)))continue;if(!go())return;if(big)block(l,l.w,l.h,l.kind);else block(l,LOT,LOT)}};
})();
