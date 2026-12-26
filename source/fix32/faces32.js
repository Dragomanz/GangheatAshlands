/* ================= faces32: the new drawn people outside the cutscenes too =================
   The box for small talk, the calls and the title picture show the same people as the films do, and everybody you stop in the
   street gets a face drawn the same way, made up from what they wear. They are drawn small, in the background, by film32's
   workers. Where there are no workers the older portraits stay. */
(function(){
'use strict';
const F=window.FILM32;if(!F||!F.parts||typeof bust!=='function'||typeof CAST==='undefined'){console.warn('faces32: hooks missing');return}
const A=F.A,{want,full,drop,REC,isDead}=F.parts,FC=window.FACE32={err:{},on:true},oops=(k,e)=>{if(!FC.err[k])console.warn('faces32 '+k,e);FC.err[k]=String(e&&e.stack||e).slice(0,300)};
const cl=A.cl,val=v=>typeof v==='function'?v():v,num=n=>{let a=7;for(const c of n)a=(a*31+c.charCodeAt(0))>>>0;return a};
/* one plain lamp for the small pictures, the mountain for the title */
const LAMP={id:'box',keyc:'#fff2dc',amb:'#6e5f7c',rim:'#ffd9ac'},FIRE={id:'title',keyc:'#ffbe8c',amb:'#5a3350',rim:'#ff7a2c'};
const NM=new WeakMap(),nameOf=c=>{let n=NM.get(c);if(n&&CAST[n]===c)return n;for(const k in CAST)NM.set(CAST[k],k);n=NM.get(c);return n&&CAST[n]===c?n:null};
/* a drawn person out of the notes on somebody in the street */
const SP=new WeakMap(),spec=(n,c)=>{let f=SP.get(c);if(f)return f;const s=num(n+(val(c.col)||'')+(val(c.hair)||'')),r=k=>h2(s%9973,k*7+1,411),hs=val(c.hs)||'side',hat=val(c.hat),fem=!!(c.fem||c.lash||c.lashes||/^(long|bun|pony|bob)$/.test(hs)),old=c.age?.55+r(1)*.35:0,hair=old>.7&&r(2)<.6?'#cfcac2':val(c.hair)||'#2a1a12',dark=A.hx(hair).reduce((a,b)=>a+b,0)<300;
 const H=hat?'cap':hs==='buzz'?'buzz':hs==='slick'?'slick':hs==='bun'?(old?'bun':'pony'):hs==='pony'?'pony':hs==='bob'?'bob':fem?(r(3)<.62?'long':'bob'):r(3)<.22?'curly':r(3)<.80?'part':'slick',top={jacket:'bomber',flannel:'bomber',cardigan:'coat',suit:'suit',singlet:'singlet',hiviz:'hiviz'}[c.top]||'tee',col=val(c.jacket)&&top!=='tee'?val(c.jacket):val(c.col)||'#4a6a8a';
 f={st:1,id:n+'#'+s%9973,seed:1+s%97,ph:val(c.ph)||r(4)*6,hs:H,hair,hairHi:dark?'#a07c5c':'#fff0d0',skin:val(c.skin)||'#d9a26e',eye:c.eye||'#4a3420',brow:A.css(A.mx(A.hx(hair),'#140d0c',dark?.25:.45)),top,col,plain:1,badge:0,shirtc:r(5)<.5?'#f2eee6':'#cfd6dc',fleece:r(6)<.4?'#e8dcc4':A.css(A.mx(A.hx(col),'#fff',.28)),fem:fem?1:0,lashes:fem?1:0,lip:fem?['#b4566e','#a8484e','#c2685c'][s%3]:c.lip||'#94584a',jaw:(fem?.85:.97)+r(7)*.10,square:fem?0:r(8)*.7,fat:r(9)<.28?.3+r(9)*1.6:0,gaunt:r(10)<.2?.4:0,freckles:r(11)<.16?1:0,old};
 if(hat)f.cap=typeof hat==='string'?hat:'#2f4f6f';if(!fem){const b=c.beard;if(b==='full'||b==='short')f.beard=1;else if(b)f.stubble=.9}if(c.glasses)f.glasses={r:1};if(c.earring&&fem)f.earring=c.earring;SP.set(c,f);return f};
/* the pieces for somebody, as fine as they will be shown */
const STEP=[.34,.5,.72,1],get=(n,c,px,li,key,poses)=>{const q=STEP.find(v=>v>=px*.95)||1;let p;if(F.PLAIN[n]&&li!==FIRE)F.dress();if(c.dog)p=want('dog',n,key,li,'',{h:q,b:q});else p=want('p',n,key,li,'',{h:q,b:Math.max(.34,q*.86)},poses||[],/* the title is a poster: it stays as it is */li===FIRE&&F.PLAIN[n]||(A.PEOPLE[n]?undefined:spec(n,c)));
 if(!p.small){p.small=1;p.born=performance.now();const l=[...REC.values()].filter(o=>o.small&&o!==p&&o.li!==FIRE&&o.wait<=0).sort((a,b)=>b.used-a.used);for(const o of l.slice(TOUCH?5:9))drop(o)}return p};
/* o is what the older portraits were given: where the head is, how big, the mood, the mouth */
const U=.262,STS=new WeakMap();
const draw=(g,c,o)=>{const n=nameOf(c);if(!n||n==='The Duke')return false;const m=g.getTransform(),k=o.s*(c.dog?.225:o.poses?U:U*.86),px=k*Math.hypot(m.a,m.b),p=get(n,c,px,o.li||LAMP,o.key<0?-1:1,o.poses);if(p.bad)return false;
 if(!full(p)){/* a shape in the shadow until the drawing is there */if(o.li===FIRE){T.miss=1;return true}if(performance.now()-p.born>6000)return false;g.save();g.globalAlpha*=.55;g.fillStyle='#120c12';g.beginPath();g.ellipse(o.x,o.y,48*o.s,58*o.s,0,0,Math.PI*2);g.fill();g.beginPath();g.ellipse(o.x,o.y+128*o.s,104*o.s,66*o.s,0,0,Math.PI*2);g.fill();g.restore();return true}
 const now=performance.now();if(!p.seen)p.seen=now;const a=o.li===FIRE?1:cl((now-p.seen)/180);let st=o.st32||STS.get(c);if(!st)STS.set(c,st={});const dt=o.dt||cl((now-(st.at||now))/1000,.001,.1);st.at=now;const mo=o.talk?o.mouth||cl(.25+.55*Math.sin(now*.013)*Math.sin(now*.031+2)):0;
 g.save();g.globalAlpha*=a;g.lineCap=g.lineJoin='round';const w={x:o.x,y:o.y,s:k,dir:1,t:o.t||GT,dt,mood:o.expr||'',st};
 if(c.dog)A.drawDog(g,p,{...w,y:o.y+6*o.s,talk:[mo,0,0],barking:false,look:[cl((o.look||0)*.3,-.5,.5),0]});
 else A.drawPerson(g,p,{...w,y:o.poses?o.y:o.y-17*o.s,bust:!o.poses,pose:o.pose||'down',talk:[mo,0,.2*mo],emph:!!o.emph,look:[cl((o.look||0)*.12,-.4,.4),0],yaw:o.yaw||0,lean:0});g.restore();return true};
const _b=bust;bust=function(g,c,o){if(FC.on&&F.on&&c&&!isDead())try{if(draw(g,c,o))return}catch(e){oops('draw',e);FC.on=false}return _b.apply(this,arguments)};
/* ready before they are needed: whoever is about to ring, and whoever you stop next to */
const soon=n=>{const c=CAST[n];if(c&&FC.on&&F.on&&!isDead())try{get(n,c,(c.dog?.225:U)*.82*DPR,LAMP,-1)}catch(e){oops('soon',e)}};
{const _c=callSay;callSay=function(l){const r=_c.apply(this,arguments);if(state==='play'&&l)for(const n of new Set(l.map(q=>q[0])))soon(n);return r}}
{const _u=update;let nt=0,last=null,held=0;update=function(dt){const r=_u.apply(this,arguments);if((nt-=dt)<0){nt=.15;try{const T=window.TALK32,p=state==='play'&&!TALK.on&&!P.car&&T&&T.near&&T.near();if(p&&p===last&&!p.pal32){if(++held===2)soon(T.face(p))}else{last=p||null;held=0}}catch(e){oops('near',e)}}return r}}

/* ---------- the title: Mount Caldor over the coast, Dez and Rusty in front ---------- */
const K=A.KIT,T={t:0,last:0,c:null,ck:'',st:{D:{},R:{}},b:0,bt:3};
/* where everything goes: a wide picture beside the menu, or a tall one above it */
const plan=(w,h)=>w<h*.8?{tall:1,u:Math.min(w/640,h/1500),vx:w*.46,hy:h*.335,D:[w*.665,h*.215,h/1000],R:[w*.27,h*.300,h/1130],end:[.33,.50]}:{u:h/1000,vx:w*.60,hy:h*.60,D:[w*.60+h*.063,h*.445,h/525],R:[w*.60-h*.325,h*.745,h/608],end:[.80,1]};
/* the ash: heaps of round puffs, lit from under by the fire */
const plume=(g,x,y,R)=>{const P=[];for(let i=0;i<120;i++){const v=i/119,y1=y-16-Math.pow(v,.86)*520,sp=26+v*230;P.push([x+(R()-.5)*2*sp+v*v*150,y1+(R()-.5)*34,26+v*92*(.55+R()*.6),v])}
 P.sort((a,b)=>b[3]-a[3]);for(const[X,Y,r,v]of P){const fire=Math.pow(1-v,1.5),c=A.mx(A.mx('#3b2530','#241a26',v),'#a8452c',fire*.55);g.fillStyle=A.css(A.mx(c,'#0c060c',.55));g.beginPath();g.arc(X,Y,r+3,0,7);g.fill();g.fillStyle=A.css(c);g.beginPath();g.arc(X,Y,r,0,7);g.fill();g.save();g.beginPath();g.arc(X,Y,r,0,7);g.clip();
  g.fillStyle=A.css(A.mx(c,'#0e0810',.42));g.beginPath();g.arc(X+r*.16,Y-r*.50,r*.98,0,7);g.fill();g.fillStyle=A.css(A.mx(c,'#ff8a3c',.20+fire*.60));g.beginPath();g.arc(X-r*.10,Y+r*.02,r*1.02,0,7);g.arc(X-r*.02,Y-r*.26,r*1.02,0,7,true);g.fill('evenodd');g.restore()}};
const dim=(g,w,h,m,fn,c,a)=>{const t=document.createElement('canvas');t.width=w;t.height=h;const z=t.getContext('2d');z.setTransform(m);z.lineCap=z.lineJoin='round';fn(z);z.setTransform(1,0,0,1,0,0);z.globalCompositeOperation='source-atop';z.globalAlpha=a;z.fillStyle=c;z.fillRect(0,0,w,h);g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(t,0,0);g.restore();t.width=1};
const back=(g,w,h)=>{const L=plan(w,h),u=L.u,vx=L.vx,veil=(y,H,st)=>{const q=g.createLinearGradient(0,y,0,y+H);for(const[p,c]of st)q.addColorStop(p,c);g.fillStyle=q;g.fillRect(-1600,y,3200,H)};g.save();g.lineCap=g.lineJoin='round';g.translate(vx,L.hy);g.scale(u,u);
 K.sky(g,[[0,'#0f0817'],[.34,'#33101f'],[.66,'#8c2c1e'],[.88,'#e8702a'],[1,'#ffb85a']],-640,40);K.stars(g,150,-420,11);
 {const q=g.createRadialGradient(0,-330,20,0,-330,640);q.addColorStop(0,'rgba(255,196,110,.85)');q.addColorStop(.3,'rgba(255,120,50,.50)');q.addColorStop(1,'rgba(255,80,30,0)');g.fillStyle=q;g.fillRect(-1600,-1000,3200,1100)}plume(g,0,-350,A.rng(17));K.volcano(g,0,60,700,430,'#33161f',{smoke:0,lava:1});
 /* far hills, then the coast with its lights and the sea that shows the fire again */K.ridge(g,-1500,1500,84,74,'#4a1d22',{seed:4,n:24,k:'soft',ln:0,fn:q=>.35+.5*Math.sin(q*11+1)});veil(-60,150,[[0,'rgba(255,140,60,0)'],[1,'rgba(255,130,60,.32)']]);
 K.ridge(g,-1500,1500,118,64,'#2c121c',{seed:9,n:30,k:'soft',ln:0,fn:q=>.3+.6*Math.abs(Math.sin(q*9))});{const R=A.rng(21);for(let i=0;i<150;i++){const x=(R()-.5)*1500,y=92+R()*24;g.fillStyle=['#ffd98a','#ffe9b8','#ffb56a'][i%3];g.globalAlpha=.35+R()*.6;g.fillRect(x,y,2.6,2.6)}g.globalAlpha=1}
 K.sea(g,118,262,'#4a1f2a',{hz:.30,n:120,seed:3,gl:[0,'#ff9a48',.75]});
 /* the near ground */K.ridge(g,-1500,1500,310,66,'#1c0e14',{seed:14,n:18,k:'soft',ln:0,fn:q=>.45+.4*Math.sin(q*7+2)});g.fillStyle='#170b11';g.fillRect(-1500,300,3000,200);
 dim(g,w,h,g.getTransform(),z=>{K.gum(z,L.tall?(w*.97-vx)/u:430,330,.66,{tc:'#3a2024',lc:'#3a2420',seed:5});K.gum(z,L.tall?(w*.02-vx)/u:-630,340,.52,{tc:'#3a2024',lc:'#3a2420',seed:11})},'#170b12',.62);
 {const R=A.rng(5);for(let i=0;i<34;i++)K.tuft(g,(R()-.5)*1500,318+R()*70,34+R()*30,'#2a1519',9,i)}
 /* warm haze low down, dark at the top */veil(-240,460,[[0,'rgba(255,120,50,0)'],[.7,'rgba(255,120,50,.14)'],[1,'rgba(255,120,50,0)']]);g.restore()};
{const c=document.createElement('style');c.textContent='@media (max-height:480px){#intro .card{padding:13px 22px 0;width:min(730px,100%)}#intro .tip{margin:4px 0!important}#intro .card h2{font-size:27px;margin:2px 0 4px}#intro .card p{font-size:14px;line-height:1.32;margin:5px 0}#intro .btns{position:sticky;bottom:0;margin:0 -22px;padding:5px 22px 12px;background:#1b1411}#intro .btns button{margin:0}}@media (max-height:440px){#title.new32 .foot{display:none}}@media (max-width:820px) and (orientation:portrait){#title.new32 .shade{background:linear-gradient(180deg,rgba(8,5,5,0) 24%,rgba(8,5,5,.35) 44%,rgba(8,5,5,.45) 100%)}}';document.head.appendChild(c)}
/* The page opens with a still copy of this picture (made with first32.js, put in by fix33.py), long before any of this has loaded. The moving one
   takes over once Dez and Rusty are drawn; where it can't be drawn, the still one stays */
const live=v=>{T.up=v;const e=document.querySelector('#title .art');if(e)e.classList.toggle('live',!!v)};
drawKeyArt=function(now){if(!FC.on||!F.on||isDead())return;try{title(now)}catch(e){oops('title',e);FC.on=false;live(0)}};
const title=now=>{const cv=document.getElementById('keyart');if(!cv)return;const r=cv.getBoundingClientRect();if(r.width<10||r.height<10)return;
 const dpr=Math.min(TOUCH?1.5:2,window.devicePixelRatio||1,Math.sqrt(2.2e6/(r.width*r.height))),w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const dt=T.last?Math.min(.05,(now-T.last)/1000):0;T.last=now;T.t+=dt;const t=T.t,g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 const k=w+'x'+h;if(T.ck!==k){const c=document.createElement('canvas');c.width=w;c.height=h;back(c.getContext('2d'),w,h);T.c=c;T.ck=k}g.drawImage(T.c,0,0);
 const L=plan(w,h),u=L.u,vx=L.vx,top=L.hy-370*u,fh=u*1000;
 g.save();g.globalCompositeOperation='lighter';const gl=(x,y,R,a,c)=>{const q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-R,y-R,R*2,R*2)},beat=.5+.5*Math.sin(t*1.7)*Math.sin(t*.9+1);gl(vx,top,fh*.20,.30+.26*beat,'255,120,40');gl(vx,top,fh*.07,.45+.3*beat,'255,210,120');
 /* now and then lightning runs through the ash */if((T.bt-=dt)<0){T.bt=2.5+Math.random()*5;T.b=.22;const p=[[vx+(Math.random()-.5)*fh*.10,top-fh*.03]];for(let i=0;i<7;i++){const q=p[p.length-1];p.push([q[0]+(Math.random()-.45)*fh*.10,q[1]-fh*(.02+Math.random()*.035)])}T.bp=p}if(T.b>0){T.b-=dt;const a=T.b>.14||T.b<.08?1:.25;g.strokeStyle=`rgba(255,214,220,${.85*a})`;g.lineWidth=2.4*u*2;g.lineJoin='round';g.beginPath();T.bp.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();gl(T.bp[3][0],T.bp[3][1],fh*.22,.30*a,'255,170,190')}
 for(let i=0;i<64;i++){const sp=.03+h2(i,1,5)*.05,f=(t*sp+h2(i,2,5))%1,x=vx+(h2(i,3,5)-.5)*w*.5+Math.sin(t*1.3+i)*w*.02+f*w*.2,y=L.hy+fh*.14-f*fh*.85,a=Math.sin(f*Math.PI),z=(1.1+(i%3)*.7)*u*1.6;g.fillStyle=`rgba(255,${140+(i%5)*18},60,${a*.9})`;g.beginPath();g.arc(x,y,z,0,Math.PI*2);g.fill()}g.restore();
 /* the two of them */T.miss=0;bust(g,CAST.Rusty,{x:L.R[0],y:L.R[1],s:L.R[2],t:t+2,key:1,li:FIRE,expr:'smile',look:1.1,dt,st32:T.st.R});bust(g,CAST.Dez,{x:L.D[0],y:L.D[1],s:L.D[2],t,key:1,li:FIRE,poses:[['cross',0]],pose:'cross',expr:'',look:-.8,dt,st32:T.st.D});
 /* ash comes down in front */g.fillStyle='rgba(226,206,198,.42)';for(let i=0;i<54;i++){const f=(t*(.02+h2(i,4,6)*.03)+h2(i,5,6))%1,x=(h2(i,6,6)*w+Math.sin(t*.8+i)*20*u+f*w*.1)%w;g.beginPath();g.arc(x,f*h,(1+(i%3)*.6)*u*1.5,0,Math.PI*2);g.fill()}
 if(L.tall)g.globalCompositeOperation='destination-out';let fd=g.createLinearGradient(0,h*L.end[0],0,h*L.end[1]);fd.addColorStop(0,L.tall?'rgba(0,0,0,0)':'rgba(13,7,9,0)');fd.addColorStop(1,L.tall?'rgba(0,0,0,1)':'rgba(13,7,9,.97)');g.fillStyle=fd;g.fillRect(0,h*L.end[0],w,h*(1-L.end[0])+1);if(FC.raw&&!L.tall){g.globalCompositeOperation='source-over';if(!T.up&&!T.miss)live(1);return}g.globalCompositeOperation='destination-out';fd=g.createLinearGradient(0,0,w*(L.tall?.02:.26),0);fd.addColorStop(0,'rgba(0,0,0,1)');fd.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=fd;g.fillRect(0,0,w*.26,h);if(L.tall){/* the menu stands on something dark */g.globalCompositeOperation='destination-over';g.fillStyle='rgba(11,7,8,.93)';g.fillRect(0,0,w,h)}g.globalCompositeOperation='source-over';if(!T.up&&!T.miss)live(1)};
if(window.LOST33)LOST33.add(()=>{T.c=null;T.ck='';live(0)});
/* the title people are not needed once you play */
{const _s=startGame;startGame=function(){const r=_s.apply(this,arguments);try{for(const p of [...REC.values()])if(p.small&&p.li===FIRE&&p.wait<=0)drop(p);if(T.c){T.c.width=1;T.c=null;T.ck=''}live(0);}catch(e){oops('start',e)}return r}}
})();
