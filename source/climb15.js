/* ===== climb15: climbing the peaks, and stamina training (round 4) =====
   - The rock core of each mountain used to be an invisible wall. On foot you can now climb it: going up is
     slow and eats stamina, and the steep top keeps sliding you back down, faster when you're worn out.
     Cars, bikes and people other than you are still kept off the rock.
   - It gets colder the higher you climb (on top of the cold the game already has), so Warmth drops near the top.
   - The gym (Iron Gym) has Stamina training: up to 10 sessions. Each one makes sprinting and climbing
     drain stamina slower and refill it faster. Saved in its own key, so old saves are untouched. */
(function(){
if(typeof ggFoot!=='function'||typeof playerUpd!=='function'||typeof PEAKS==='undefined'){console.warn('climb15: hooks missing');return}
const KEY='gangheat_ashlands_stam',MAX=10;const ST={lv:0,slipT:0,told:0};
try{ST.lv=clamp(+(localStorage.getItem(KEY)||0)||0,0,MAX)}catch(e){}
const drainK=()=>1+.3*ST.lv,fillK=()=>1+.08*ST.lv;
window.STAM={lv:()=>ST.lv,max:MAX,cost:()=>60+ST.lv*20,
 label:()=>'Stamina training: last longer sprinting and climbing ('+ST.lv+'/'+MAX+')',
 train(){if(ST.lv>=MAX)return false;ST.lv++;try{localStorage.setItem(KEY,String(ST.lv))}catch(e){}if(typeof P.sta==='number')P.sta=1;return true}};

/* stamina: sprinting and climbing drain it slower, resting fills it faster, the more you've trained */
const _gf=ggFoot;ggFoot=function(dt,mi){const b=P.sta;const r=_gf.apply(this,arguments);
 if(typeof b==='number'&&typeof P.sta==='number'&&isFinite(P.sta)){const d=P.sta-b;if(d<0)P.sta=b+d/drainK();else if(d>0)P.sta=Math.min(1,b+d*fillK())}return r};

/* the rock cores (the old invisible walls) */
const MT=[];for(const p of PEAKS)query(p.x,p.y,1,o=>{if(o.mount&&o.pk===p&&!MT.includes(o))MT.push(o)});
const MC=1024,MG=new Map();for(const m of MT){const x0=Math.floor((m.x-m.r-300)/MC),x1=Math.floor((m.x+m.r+300)/MC),y0=Math.floor((m.y-m.r-300)/MC),y1=Math.floor((m.y+m.r+300)/MC);for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const k=j*65536+i;let l=MG.get(k);if(!l)MG.set(k,l=[]);l.push(m)}}
const nearM=(x,y)=>MG.get(Math.floor(y/MC)*65536+Math.floor(x/MC))||[];
window.CLIMB15=ST;ST.n=MT.length;

const _pu=playerUpd;playerUpd=function(dt){
 if(state!=='play'||!P.alive||P.car||P.room||(typeof I13!=='undefined'&&I13.surf))return _pu.apply(this,arguments);
 const near=[];for(const m of nearM(P.x,P.y))if(Math.abs(m.x-P.x)<m.r+120&&Math.abs(m.y-P.y)<m.r+120){near.push([m,m.r]);m.r=-1e9}
 const ox=P.x,oy=P.y;try{_pu.apply(this,arguments)}finally{for(const[m,r]of near)m.r=r}
 if(!near.length||!P.alive||P.car)return;
 /* how far up the rock you are: 0 at its foot, 1 at the summit */
 let e=0,M0=null;for(const[m,r]of near){const k=clamp(1-hyp(P.x-m.x,P.y-m.y)/(r*1.1),0,1);if(k>e){e=k;M0=m}}
 if(!M0||e<=0){ST.slipT=0;return}
 const r0=near.find(q=>q[0]===M0)[1],ux=P.x-M0.x,uy=P.y-M0.y,ul=hyp(ux,uy)||1,nx=ux/ul,ny=uy/ul,dx=P.x-ox,dy=P.y-oy,up=-(dx*nx+dy*ny);
 /* climbing is slow going; walking across or down the rock is a little easier */
 const f=up>0?Math.max(.6,1-.4*e):Math.max(.7,1-.3*e);P.x=ox+dx*f;P.y=oy+dy*f;
 if(up>0){P.sta=Math.max(0,P.sta-dt*(.03+.12*e)/drainK());P.staCd=Math.max(P.staCd||0,.7)}
 /* the slope keeps pulling you down: a little while you climb, more when you stop, a lot when you're spent */
 const spent=P.sta<.05||P.winded,climbing=up>0&&hyp(dx,dy)>dt*8,sl=(10+45*e*e)*(climbing?.25:1)*(spent?2.4:1);
 P.x+=nx*sl*dt;P.y+=ny*sl*dt;if(P.vx!==undefined){P.vx+=nx*sl*dt*2;P.vy+=ny*sl*dt*2}
 ST.slipT=spent&&e>.25?ST.slipT+dt:0;
 if(e>.3&&Math.random()<dt*(spent?10:3))part(P.x-nx*6+R(-4,4),P.y-ny*6+R(-4,4),nx*R(20,50),ny*R(20,50),.6,R(2,3.5),'#b9b4ad','dust');
 if(spent&&e>.3&&GT-ST.told>20){ST.told=GT;toast(ST.lv<MAX?'Too tired to hold on. Train your stamina at the gym':'Too tired to hold on. Rest a moment','#cfe9ff')}
 /* thin cold air near the top */
 if(!P.gear&&!(TALK&&TALK.on))P.warm=Math.max(0,P.warm-dt*.008*e*e)};
console.log('climb15: peaks',MT.length,'stamina level',ST.lv);
})();
