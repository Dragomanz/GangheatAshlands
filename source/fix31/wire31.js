/* ================= wire31: hot-wiring =================
   WIRE31.open({name,win,lose,cancel,ok,hits}): join each wire to the plug with the same shape and colour, then hit SPARK while the needle is in the green.
   Three mistakes, or running out of time, sets off the alarm. The world keeps moving while you do it. Keys: 1 to 4, Space, Esc. */
(function(){
'use strict';
const L=window.WIRE31={on:null,err:{}};const oops=(k,e)=>{if(!L.err[k]){L.err[k]=1;console.warn('wire31 '+k,e)}};
const COL=['#e63946','#ffd23f','#3fa7ff','#41c96b'],SH=['circle','triangle','square','star'],VW=600,VH=400,XL=150,XR=450,Y=i=>112+i*56;
const st=document.createElement('style');st.textContent='#wire31{position:fixed;inset:0;z-index:22;display:flex;align-items:center;justify-content:center;background:rgba(6,6,10,.45);touch-action:none}#wire31[hidden]{display:none}#wire31 canvas{position:static;inset:auto;display:block;width:min(600px,96vw,calc(94vh * 1.5));aspect-ratio:3/2;height:auto;border-radius:16px;touch-action:none;cursor:pointer}';document.head.append(st);
const el=document.createElement('div');el.id='wire31';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-label','Hot-wire it: join the matching wires, then hit spark');const cv=document.createElement('canvas');cv.width=VW*2;cv.height=VH*2;el.append(cv);document.body.append(el);const g=cv.getContext('2d');
L.open=function(o){if(L.on)return false;const sock=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[sock[i],sock[j]]=[sock[j],sock[i]]}const wires=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[wires[i],wires[j]]=[wires[j],wires[i]]}
 L.on={o,wires,sock,join:[],bad:0,time:18,max:18,n:0,hits:o.hits||1,got:0,flash:0,z:R(.3,.7),zw:o.hits>1?.085:.11,msg:''};
 for(const k in keys)keys[k]=false;mDown=false;touchFire=false;el.hidden=false;sfx('door',.6);
 if(typeof PB!=='undefined'&&PB.on){finish('win')}return true};
function finish(how){const w=L.on;if(!w)return;L.on=null;el.hidden=true;for(const k in keys)keys[k]=false;try{if(w.o[how])w.o[how]()}catch(e){oops(how,e)}}
L.close=()=>{L.on=null;el.hidden=true};L.cancel=()=>finish('cancel');
function bad(t){const w=L.on;w.bad++;w.flash=.45;w.msg=t;w.time-=2;sfx('crash',.35);shake=Math.max(shake,4);if(P.hp>12&&!CHT.god)P.hp-=4;for(let i=0;i<8;i++)part(P.x+R(-8,8),P.y+R(-8,8),R(-120,120),R(-120,120),R(.2,.4),2,'#fff3a0','spark');if(w.bad>=3)finish('lose')}
/* join the lit wire to plug i */
L.pick=function(i){const w=L.on;if(!w||w.join.length>=4||w.join.includes(i))return;if(w.sock[i]===w.wires[w.join.length]){w.join.push(i);w.msg='';sfx('pick',.6);if(w.join.length===4)w.n=0}else bad('Wrong plug!')};
L.needle=w=>.5-.5*Math.cos(w.n);
L.spark=function(){const w=L.on;if(!w||w.join.length<4)return;const p=L.needle(w);if(Math.abs(p-w.z)<=w.zw){w.got++;sfx('star',.6);if(w.got>=w.hits){finish('win');return}w.z=R(.15,.85);w.msg='Once more!'}else bad('No spark!')};
/* ---------- input ---------- */
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH]};
for(const ev of['pointerup','pointermove','mousedown','mouseup','touchstart','touchmove','touchend','click'])el.addEventListener(ev,e=>e.stopPropagation(),{passive:true});
el.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();const w=L.on;if(!w)return;const[x,y]=at(e);if(x>VW-62&&y<58&&y>0&&x<VW){finish('cancel');return}if(w.join.length<4){let b=-1,bd=30;for(let i=0;i<4;i++){const d=Math.abs(y-Y(i));if(x>330&&x<VW&&d<bd){bd=d;b=i}}if(b>=0)L.pick(b)}else if(y>60&&y<VH&&x>0&&x<VW)L.spark()});
addEventListener('keydown',e=>{if(!L.on||paused||menu||mapOpen)return;const k=e.code,d=/^(Digit|Numpad)([1-4])$/.exec(k);if(d||/^(Space|Enter|Escape|KeyE|KeyF|KeyW|KeyA|KeyS|KeyD|Arrow\w+)$/.test(k)){e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(d)L.pick(d[2]-1);else if(k==='Space'||k==='Enter')L.spark();else if(k==='Escape'||k==='KeyE')finish('cancel')}},true);
/* ---------- running and drawing ---------- */
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);const w=L.on;if(!w)return r;try{if(state!=='play'||!P.alive||TALK.on||CUT.on||w.o.ok&&!w.o.ok()){L.close();return r}w.time-=dt;w.flash=Math.max(0,w.flash-dt);if(w.join.length===4)w.n+=dt*(w.hits>1?2.7:2.3);if(w.time<=0)finish('lose')}catch(e){oops('tick',e);L.close()}return r}}
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{if(L.on){el.hidden=paused||!!menu||mapOpen;if(!el.hidden)draw(L.on)}else if(!el.hidden)el.hidden=true}catch(e){oops('draw',e)}return r}}
function shape(i,x,y,r){g.beginPath();if(i===0)g.arc(x,y,r,0,TAU);else if(i===1){g.moveTo(x,y-r*1.1);g.lineTo(x+r*1.05,y+r*.8);g.lineTo(x-r*1.05,y+r*.8)}else if(i===2)g.rect(x-r*.88,y-r*.88,r*1.76,r*1.76);else for(let k=0;k<10;k++){const a=-PI/2+k*PI/5,q=k%2?r*.5:r*1.2;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath()}
const txt=(s,x,y,f,c,al='center')=>{g.font=f;g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)};
const rope=(x0,y0,x1,y1,c,sag,w=9)=>{const p=()=>{g.beginPath();g.moveTo(x0,y0);g.bezierCurveTo(x0+90,y0+sag,x1-90,y1+sag,x1,y1);g.stroke()};g.lineCap='round';g.strokeStyle='#0b0b0e';g.lineWidth=w+4;p();g.strokeStyle=c;g.lineWidth=w;p();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=w*.25;p()};
function draw(w){g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,VW,VH);
 /* the open panel under the controls */
 g.fillStyle='#2a2723';g.beginPath();g.roundRect(0,0,VW,VH,16);g.fill();g.fillStyle='#15130f';g.beginPath();g.roundRect(14,72,VW-28,VH-86,10);g.fill();g.strokeStyle='#5b5348';g.lineWidth=2;g.stroke();
 for(const[x,y]of[[9,9],[VW-9,VH-9],[9,VH-9]]){g.fillStyle='#8b8272';g.beginPath();g.arc(x+(x<50?5:-5),y+(y<50?5:-5),4,0,TAU);g.fill()}
 txt('HOT-WIRE THE '+w.o.name.toUpperCase(),24,25,'24px Anton, Impact, sans-serif','#ffc93c','left');
 const f=clamp(w.time/w.max,0,1);g.fillStyle='#0b0a08';g.beginPath();g.roundRect(24,46,330,12,6);g.fill();if(f>.02){g.fillStyle=f>.5?'#7cfc9a':f>.25?'#ffc93c':'#ff5a36';g.beginPath();g.roundRect(24,46,330*f,12,6);g.fill()}
 for(let i=0;i<3;i++){g.fillStyle=i<w.bad?'#ff4a3a':'#4a443a';g.beginPath();g.arc(388+i*26,52,8,0,TAU);g.fill()}txt('X',VW-32,30,'24px Anton, Impact, sans-serif','#fff');g.strokeStyle='#5b5348';g.lineWidth=2;g.beginPath();g.roundRect(VW-52,10,40,40,8);g.stroke();
 const n=w.join.length,done=n===4;
 for(let i=0;i<4;i++){const c=w.wires[i],y=Y(i);/* loom on the left */g.fillStyle='#3a352c';g.beginPath();g.roundRect(28,y-17,62,34,6);g.fill();g.fillStyle=COL[c];shape(c,58,y,10);g.fill();
  if(i<n){const s=Y(w.join[i]);rope(90,y,XR-14,s,COL[c],10)}else{const lit=i===n,wob=lit?Math.sin(GT*7)*7:0;rope(90,y,XL+52+(lit?26:0),y+(lit?wob:8),COL[c],lit?-6:12);if(lit){g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.roundRect(26,y-20,66,40,8);g.stroke();g.fillStyle='#e6b566';g.beginPath();g.arc(XL+80,y+wob,5,0,TAU);g.fill()}}}
 for(let i=0;i<4;i++){const c=w.sock[i],y=Y(i),used=w.join.includes(i);g.globalAlpha=done||!used?1:.75;g.fillStyle='#3a352c';g.beginPath();g.roundRect(XR-20,y-22,124,44,8);g.fill();g.strokeStyle=used?COL[c]:'#8b8272';g.lineWidth=2;g.stroke();g.fillStyle='#0b0a08';g.beginPath();g.arc(XR+2,y,11,0,TAU);g.fill();if(used){g.fillStyle=COL[c];g.beginPath();g.arc(XR+2,y,7,0,TAU);g.fill()}g.fillStyle=COL[c];shape(c,XR+42,y,11);g.fill();if(!TOUCH)txt(i+1,XR+82,y+1,'22px Anton, Impact, sans-serif','#fff');g.globalAlpha=1}
 if(!done)txt(w.msg||(TOUCH?'Tap the plug that matches the lit wire':'Press the number of the plug that matches the lit wire'),VW/2,VH-38,'600 18px Barlow, sans-serif',w.msg?'#ff8a7a':'#fff');
 else{g.fillStyle='rgba(12,11,9,.86)';g.beginPath();g.roundRect(14,72,VW-28,VH-86,10);g.fill();const x=70,W2=460,y=190,p=L.needle(w);g.fillStyle='#5a2320';g.beginPath();g.roundRect(x,y-22,W2,44,10);g.fill();g.fillStyle='#2fbf63';g.fillRect(x+(w.z-w.zw)*W2,y-22,w.zw*2*W2,44);g.strokeStyle='#8b8272';g.lineWidth=2;g.beginPath();g.roundRect(x,y-22,W2,44,10);g.stroke();
  g.fillStyle='#fff';g.fillRect(x+p*W2-3,y-34,6,68);txt('SPARK IT',VW/2,120,'34px Anton, Impact, sans-serif','#ffc93c');txt(w.msg||((TOUCH?'Tap':'Press Space')+' when the needle is in the green'),VW/2,262,'600 20px Barlow, sans-serif',w.msg&&w.msg[0]==='N'?'#ff8a7a':'#fff');if(w.hits>1)for(let i=0;i<w.hits;i++){g.fillStyle=i<w.got?'#ffe04a':'#4a443a';g.beginPath();g.arc(VW/2-14+i*28,310,9,0,TAU);g.fill()}}
 if(w.flash>0){g.strokeStyle=`rgba(255,246,170,${w.flash*2})`;g.lineWidth=3;for(let k=0;k<4;k++){g.beginPath();let x=R(180,420),y=R(100,320);g.moveTo(x,y);for(let j=0;j<5;j++){x+=R(-34,34);y+=R(-28,28);g.lineTo(x,y)}g.stroke()}}}
console.log('wire31: ready');
})();
