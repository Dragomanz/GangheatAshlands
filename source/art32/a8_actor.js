/* ---------- a living person: keeps the drawn pieces, and moves them ---------- */
(function(){'use strict';
const A=ART,{hx,cl,lp,ss,mx,css,rng,cv}=A,PI=Math.PI,TAU=PI*2;
A.K=.97;A.DY=6;
/* get the pieces for one person in one light. steps are queued so a slow phone can do a little each frame */
A.cache=new Map();
A.person=(id,f,key,q,li,side)=>{const k=[id,key,q.toFixed(2),li.id||'',side].join('|');let p=A.cache.get(k);if(p){p.used=A.tick;return p}p={id,f,key,q,li,side,arms:{},used:A.tick||0,ready:0,todo:[]};A.cache.set(k,p);return p};
A.prep=(p,full)=>{A.FLIP=p.side==='m';if(!p.head){p.head=A.build(p.f,p.key,p.q,p.li,p.side);return 1}if(!p.body){p.body=A.buildBody(p.f,p.key,p.qb||Math.min(p.q,1.4),p.li,full===undefined||full);return 1}return 0};
/* sounds to mouth shapes: [open, round, wide] */
const VIS={a:[.85,0,.1],e:[.52,0,.5],i:[.42,0,.7],o:[.72,.9,0],u:[.38,1,0],y:[.34,0,.5],w:[.22,1,0],r:[.30,.5,0],l:[.36,0,.2],h:[.36,0,0],m:[0,0,0],b:[0,.1,0],p:[0,.1,0],f:[.10,0,.2],v:[.10,0,.2],t:[.22,0,.2],d:[.24,0,.2],s:[.14,0,.5],z:[.14,0,.5],c:[.18,.1,.3],k:[.28,0,.2],g:[.28,0,.2],n:[.20,0,.2],j:[.2,.5,0],q:[.2,.8,0],x:[.16,0,.4]};
A.viseme=(s,i)=>{const c=(s[i]||' ').toLowerCase();return VIS[c]||[0,0,0]};
/* o:{x,y,s (pixels per unit),dir 1 right -1 left, t, dt, mood, talk:{o,rd,wd}, st, pose, look:[x,y], full} */
A.drawPerson=(g,p,o)=>{const f=p.f,st=o.st,dt=Math.min(.1,o.dt||.016),t=o.t,M=A.MOOD[o.mood||'']||A.MOOD[''],ez=(k,v,sp)=>{st[k]=st[k]===undefined?v:st[k]+(v-st[k])*(1-Math.exp(-dt*sp));return st[k]};
 while(A.prep(p));
 /* face: everything eases into place */const F={bi:ez('bi',M.bi,9),bm:ez('bm',M.bm,9),bo:ez('bo',M.bo,9),fb:ez('fb',M.fb||0,8),cv:ez('cv',M.cv,8),mw:ez('mw',M.mw,8),sq:ez('sq',M.sq||0,8),ck:ez('ck',M.ck||0,8),te:M.te&&!(o.talk&&o.talk[0]>.05)?1:0,sd:M.sd||0,emphB:ez('eb',o.emph?9:0,10)},op=ez('op',M.op,9);
 /* blinks */if(st.bl===undefined)st.bl=1+Math.random()*3;st.bl-=dt;if(st.bl<-.16)st.bl=(Math.random()<.16?.18:1.6+Math.random()*3.6);const bk=st.bl<0?1-Math.sin(cl(-st.bl/.16)*PI):1;const eo=ez('eo',M.o*(f.lidk||1),10)*bk;
 /* eyes drift and dart */if(st.sa===undefined||(st.sa-=dt)<0){st.sa=.5+Math.random()*1.8;st.gx=(Math.random()-.5)*.26;st.gy=(Math.random()-.5)*.16}const lx=ez('lx',(o.look?o.look[0]:.15)+st.gx,22),ly=ez('ly',(o.look?o.look[1]:0)+st.gy,22);
 /* mouth */const T=o.talk||[0,0,0],mo=ez('mo',Math.max(op,T[0]),T[0]>(st.mo||0)?34:22),rd=ez('rd',T[1],20),wd=ez('wd',T[2],20);
 /* head: slow drift, nods on stressed words, tilt with the mood */const ph=f.ph||0,nod=ez('nod',o.emph?1:0,o.emph?16:6),tilt=ez('tilt',({smirk:.045,sad:.05,worried:-.03,shock:-.03,smile:.03,angry:.02})[o.mood]||0,4)+Math.sin(t*.7+ph)*.010+Math.sin(t*1.9+ph)*(T[0]>0||mo>.1?.012:.003),drop=ez('drop',({sad:14,angry:8,worried:5,shock:-6})[o.mood]||0,4),yaw=ez('yaw',(o.yaw||0)+Math.sin(t*.53+ph*2)*.030+(mo>.05?Math.sin(t*1.35+ph)*.035:0),6);
 const br=Math.sin(t*1.7+ph),lean=ez('lean',({angry:.030,shock:-.035,worried:.010})[o.mood]||0,3.5)+(o.lean||0);
 g.save();g.translate(o.x,o.y);g.scale(o.s*(o.dir||1),o.s);g.translate(0,900);g.rotate(lean+Math.sin(t*.5+ph)*.004);g.translate(0,-900);
 const hd=p.head,B=hd.B,hr=()=>{g.translate(-34,196+drop*.4);g.rotate(tilt+nod*.028);g.translate(34,-196+nod*7+drop*.6-br*1.6)};
 /* hair behind */if(hd.back){g.save();hr();g.drawImage(hd.back,-B.x,-B.y,B.w,B.h);g.restore()}if(hd.tail){hd.tail(g,st,t,hr,dt)}
 /* body and arms */const bd=p.body,BB=bd.B,pose=A.POSES[o.pose||'down']||A.POSES.down,K=A.K,arm=s=>{const z=pose[s],q=st[s]||(st[s]=z.slice(0,2).concat([z[2],z[3],z[4],z[6]||1]));const e=1-Math.exp(-dt*(o.snap||7.5));if(st[s+'p']!==o.pose){st[s+'p']=o.pose;st[s+'w']=0}st[s+'w']+=dt;for(const i of[0,1,2,4])q[i]+=(z[i]-q[i])*e;q[5]+=((z[6]||1)-q[5])*e;if(Math.hypot(z[0]-q[0],z[1]-q[1])<260||z[3]!=='grip'&&q[3]!=='grip'&&Math.hypot(z[0]-q[0],z[1]-q[1])<420)q[3]=z[3];
   const live=o.pose&&o.pose!=='down'?1:.25,w=[q[0]+Math.sin(t*1.5+ph+(s==='f'?2:0))*5*live,q[1]+Math.sin(t*2.1+ph)*4*live+(o.emph&&live===1?-16*nod:0)-br*2,q[2],q[3],q[4]+Math.sin(t*1.8+ph)*.03*live+(live===1?nod*-.10:0),z[5],0,z[3]==='grip'&&q[3]==='grip'?(o.hold||A.INHAND[o.pose]||'phone'):0,q[5]];return w};
 const n=arm('n'),fr=arm('f');const bod=fn=>{g.save();g.translate(0,A.DY);g.translate(-20,240);g.scale(K,K);g.translate(20,-240);fn();g.restore()};
 bod(()=>{if(!o.bust&&!fr[5])A.drawArm(g,p,'f',fr);g.save();g.translate(0,1300);g.scale(1+br*.0015,1+br*.0035);g.translate(0,-1300);g.drawImage(bd.c,-BB.x,-BB.y,BB.w,BB.h);g.restore();if(!o.bust&&fr[5])A.drawArm(g,p,'f',fr)});
 /* head: put together on its own little canvas so it can turn */const mt=g.getTransform(),px=Math.hypot(mt.a,mt.b),hs=cl(px,.12,p.q*1.35),cw=Math.ceil(B.w*hs),ch=Math.ceil(B.h*hs);let hc=st.hc;if(!hc||hc.width<cw||hc.height<ch||hc.width>cw*1.6){hc=st.hc=cv(cw+8,ch+8);st.hg=hc.getContext('2d')}const h=st.hg;h.setTransform(1,0,0,1,0,0);h.clearRect(0,0,hc.width,hc.height);h.setTransform(hs,0,0,hs,B.x*hs,B.y*hs);h.lineCap=h.lineJoin='round';h.imageSmoothingEnabled=true;h.imageSmoothingQuality='high';
 A.drawHead(h,hd,{...F,mw:F.mw*(1+wd*.10),key:p.key,o:eo,lx,ly,mo,rd,jaw:mo*15,yaw});g.save();hr();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(hc,0,0,cw,ch,-B.x,-B.y,cw/hs,ch/hs);g.restore();
 if(!o.bust)bod(()=>A.drawArm(g,p,'n',n));g.restore()};
/* the head turned a little: strips of the drawing slide as they would round a ball */
const SL=[-290,-196,-172,-146,-116,-84,-50,-16,18,52,84,114,140,162,184,290],Z=x=>{const u=(x+4)/188;return u<=-1||u>=1?0:150*Math.sqrt(1-u*u)};A.turnX=(x,y)=>x+y*Z(x);
const strips=(g,im,b,yaw,y0,y1,d0,d1)=>{const q=b.q,B=b.B,sy=(y0+B.y)*q,sh=(y1-y0)*q;if(Math.abs(yaw)<.002){g.drawImage(im,0,sy,B.w*q,sh,-B.x,d0,B.w,d1-d0);return}for(let i=0;i<SL.length-1;i++){const a=SL[i],c=SL[i+1],X0=A.turnX(a,yaw),X1=A.turnX(c,yaw),sx=(a+B.x)*q,sw=(c-a)*q;g.drawImage(im,sx,sy,Math.min(sw+1,B.w*q-sx),sh,X0,d0,(X1-X0)*(1+1/sw),d1-d0)}};
A.drawHead=(g,b,s)=>{const f=b.f,B=b.B,yaw=s.yaw||0,jo=s.jaw||0,yM=146,chin=228+(f.chin||0),bot=B.h-B.y;
 if(b.ear)g.drawImage(b.ear,-B.x-yaw*22,-B.y,B.w,B.h);
 if(jo>.2){strips(g,b.skin,b,yaw,-B.y,yM,-B.y,yM+.4);strips(g,b.skin,b,yaw,yM,chin,yM,chin+jo);strips(g,b.skin,b,yaw,chin,bot,chin+jo,bot+jo)}else strips(g,b.skin,b,yaw,-B.y,bot,-B.y,bot);
 const S={...s,ink:b.c.ink,lite:b.c.lite},E=b.E||(b.E=A.eyes(f)),at=(x,fn)=>{g.save();const dx=A.turnX(x,yaw)-x,k=(A.turnX(x+20,yaw)-A.turnX(x-20,yaw))/40;g.translate(x+dx,0);g.scale(k,1);g.translate(-x,0);fn();g.restore()};
 if(!f.noEyes){at(-52,()=>A.eye(g,E[0],f,{...S,lid:b.lid[0],dim:s.key>0?'#c4aab0':null}));at(91,()=>A.eye(g,E[1],f,{...S,lid:b.lid[1],dim:s.key<0?'#c4aab0':null}))}
 at(21,()=>A.mouth(g,f,{...S,o:s.mo,lit:b.lipLit}));if(!f.noBrow){at(-56,()=>A.brow(g,f,s,true));at(92,()=>A.brow(g,f,s,false))}
 if(f.glasses)at(20,()=>A.glasses(g,f,f.glasses,s.key));if(b.front)strips(g,b.front,b,yaw*(b.brim?1.15:.8),-B.y,bot,-B.y,bot);if(f.over2)f.over2(g,b,S)};
})();
