/* ================= sound29 =================
   - all sound stops when the tab is hidden, closed or put to sleep (the rain loop carried on by itself, because the
     game that turns it down stops running first), and comes back when you do
   - tyre screeches: many different ones made from the recording (short chirps, slides, long wails, heavy vehicles),
     a gravel slide off the road, and other cars screech too when they brake hard or slide near you */
(function(){
'use strict';
if(typeof sfx!=='function'||typeof audioTick!=='function'){console.warn('sound29: hooks missing');return}
const quiet=()=>document.hidden||quiet.gone;
function sleep(){try{if(AC&&AC.state==='running')AC.suspend().catch(()=>{})}catch(e){}}
function wake(){quiet.gone=false;try{if(AC&&AC.state!=='running'&&AC.state!=='closed'&&!document.hidden)AC.resume().catch(()=>{})}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)sleep();else wake()});
addEventListener('pagehide',()=>{quiet.gone=true;sleep()});addEventListener('pageshow',wake);
document.addEventListener('freeze',sleep);document.addEventListener('resume',wake);
/* ---------- screeches ---------- */
/* name: [shortest, longest, slowest, fastest, filter, frequency, loudness, pitch at the end] */
const KIND={chirp:[.16,.34,1.2,1.5,'highpass',900,.42,.92],yelp:[.3,.55,1.02,1.3,'bandpass',1900,.5,.8],slide:[.7,1.1,.88,1.12,'peaking',1300,.4,.9],
 wail:[1,1.6,1.05,1.22,'peaking',2300,.34,.72],low:[.7,1.3,.58,.74,'lowpass',2300,.5,.88],scrub:[.45,.9,.74,.9,'bandpass',1100,.55,1.06]};
let last='',lastAt=-1;const LOG=window.SKID29={n:0,kinds:{}};
function play(k,v){const b=BUF.skid,K=KIND[k];if(!b||!K)return false;const t=AC.currentTime,d=R(K[0],K[1]),r=R(K[2],K[3]);let o=0;
 for(let q=0;q<6;q++){o=Math.random()*Math.max(0,b.duration-d*r-.05);if(Math.abs(o-lastAt)>.5)break}lastAt=o;
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),a=Math.min(.05,d*.2),L=K[6]*v;s.buffer=b;s.playbackRate.setValueAtTime(r,t);s.playbackRate.linearRampToValueAtTime(r*K[7],t+d);
 f.type=K[4];f.frequency.value=K[5]*R(.85,1.15);f.Q.value=K[4]==='bandpass'?.8:.7;if(K[4]==='peaking')f.gain.value=5;
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(L,t+a);g.gain.setValueAtTime(L,t+d*.55);g.gain.linearRampToValueAtTime(.0001,t+d);
 s.connect(f);f.connect(g);g.connect(busOf('skid'));s.start(t,o);s.stop(t+d+.05);LOG.n++;LOG.kinds[k]=(LOG.kinds[k]||0)+1;return true}
/* stones thrown about under a sliding car */
function gravel(v){const t=AC.currentTime,d=R(.35,.7),s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise;f.type='bandpass';f.frequency.value=R(420,900);f.Q.value=.6;
 g.gain.setValueAtTime(.22*v,t);for(let q=0;q<7;q++)g.gain.linearRampToValueAtTime((.08+Math.random()*.2)*v,t+d*(q+1)/9);g.gain.linearRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(busOf('skid'));s.start(t,Math.random(),d+.05);LOG.n++;LOG.kinds.gravel=(LOG.kinds.gravel||0)+1}
function skidKind(list){let k,q=0;do{k=pick(list)}while(k===last&&list.length>1&&++q<8);last=k;return k}
window.skid29=function(list,v){if(!AC||muted||quiet()||v<.03)return;try{if(list==='gravel')gravel(v);else play(skidKind(list),v)}catch(e){}};
{const _s=sfx;sfx=function(k,v){if(quiet())return;if(k!=='skid'||!AC||muted||!BUF.skid)return _s.apply(this,arguments);
 v=v===undefined?1:v;const c=P.car,T=c&&TY[c.t],heavy=T&&(T.m||1)>=2;
 skid29(heavy?['low','scrub','slide']:v<.45?['chirp','scrub','yelp']:c&&c.drift?['slide','wail','slide','yelp']:['slide','yelp','chirp','wail','scrub'],v)}}
/* other cars, and you on loose ground */
let any=0;
{const _cp=carPhys;carPhys=function(c,dt){const v0=hyp(c.vx,c.vy);const r=_cp.apply(this,arguments);if(!AC||state!=='play'||dt<=0)return r;const T=TY[c.t];if(!T||T.boat||T.fly||c.air>0)return r;
 if(c===P.car){if(c.surf>0&&c.surf<6&&c.surf!==4&&!c.snow&&(c.slip||0)>95&&GT-(c.gvT||-9)>.45){c.gvT=GT;skid29('gravel',clamp((c.slip||0)/260,.35,1))}return r}
 if(!c.driver||c.surf!==0&&!c.snow||GT-(c.skT||-9)<2.4||GT-any<.35)return r;
 c.dv29=(c.dv29||0)*.85+Math.max(0,(v0-hyp(c.vx,c.vy))/dt)*.15;const slide=(c.slip||0)>85&&v0>110,brake=c.dv29>430&&v0>130;if(!slide&&!brake)return r;
 const l=vol(c.x,c.y)*(c.chase||c.hostile?.85:.6);if(l<.08)return r;c.skT=any=GT;skid29((T.m||1)>=2?['low','scrub']:slide?['slide','yelp','wail']:['chirp','yelp','scrub'],l);return r}}
console.log('sound29: ready');
})();
