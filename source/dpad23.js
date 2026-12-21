/* dpad23: on phones and tablets, driving uses a D-pad instead of the joystick.
   Up = gas, down = brake and then reverse, left and right = steer, the same as W A S D or the arrow keys on a keyboard.
   Slide the thumb into a corner to gas (or brake) and steer at once. Two thumbs on the pad also work.
   It shows for anything you drive (cars, bikes, boats, the helicopter). On foot the joystick stays as it was.
   The pad feeds the same key state the keyboard uses, only while you hold it and only for that frame, so the keyboard, the bot's stick() and every mission check keep working. */
(function(){
const T=document.getElementById('touch');if(!T){console.warn('dpad23: no #touch');return}
const css=document.createElement('style');css.textContent=`
#dpad{position:absolute;left:max(12px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom));width:162px;height:162px;pointer-events:auto;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#dpad .dp{position:absolute;width:54px;height:54px;box-sizing:border-box;background:rgba(0,0,0,.4);border:3px solid rgba(255,255,255,.45);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.92);font:20px Anton,sans-serif;line-height:1;pointer-events:none}
#dpad .u{left:54px;top:0;border-radius:14px 14px 4px 4px;border-bottom:none}
#dpad .d{left:54px;bottom:0;border-radius:4px 4px 14px 14px;border-top:none}
#dpad .l{left:0;top:54px;border-radius:14px 4px 4px 14px;border-right:none}
#dpad .r{right:0;top:54px;border-radius:4px 14px 14px 4px;border-left:none}
#dpad .c{left:54px;top:54px;border:none;border-radius:0;background:rgba(0,0,0,.4)}
#dpad .dp.on{background:rgba(255,201,60,.9);color:#000;border-color:#fff}
#dpad .dp small{position:absolute;font:9px Barlow,sans-serif;letter-spacing:.04em;opacity:.75}
#dpad .u small{top:3px}#dpad .d small{bottom:3px}
#touch:not(.drivemode) #dpad{display:none}
#touch.drivemode #joy{display:none}`;
document.head.appendChild(css);
const pad=document.createElement('div');pad.id='dpad';pad.setAttribute('aria-label','Driving pad');
pad.innerHTML='<div class="dp u">&#9650;<small>GAS</small></div><div class="dp d">&#9660;<small>BRAKE</small></div><div class="dp l">&#9664;</div><div class="dp r">&#9654;</div><div class="dp c"></div>';
const joyEl=document.getElementById('joy');if(joyEl&&joyEl.nextSibling)T.insertBefore(pad,joyEl.nextSibling);else T.appendChild(pad);
const arm={u:pad.querySelector('.u'),d:pad.querySelector('.d'),l:pad.querySelector('.l'),r:pad.querySelector('.r')};
const DP={u:0,d:0,l:0,r:0,ptr:new Map(),mode:false};window.DPAD=DP;
function calc(){let u=0,d=0,l=0,r=0;for(const v of DP.ptr.values()){u|=v.u;d|=v.d;l|=v.l;r|=v.r}
 DP.u=u;DP.d=d;DP.l=l;DP.r=r;for(const k in arm)arm[k].classList.toggle('on',!!DP[k])}
/* 8 ways: straight up, down, left and right each take a 45 degree slice, and the four corners between them press two arms at once */
function zone(e){const b=pad.getBoundingClientRect(),dx=e.clientX-(b.left+b.width/2),dy=e.clientY-(b.top+b.height/2),L=Math.hypot(dx,dy),k=.383*L;
 if(L<10)return{u:0,d:0,l:0,r:0};return{u:dy<-k?1:0,d:dy>k?1:0,l:dx<-k?1:0,r:dx>k?1:0}}
function clear(){DP.ptr.clear();calc()}DP.clear=clear;
pad.addEventListener('pointerdown',e=>{e.preventDefault();try{pad.setPointerCapture(e.pointerId)}catch(_){}DP.ptr.set(e.pointerId,zone(e));calc();try{audioInit()}catch(_){}});
pad.addEventListener('pointermove',e=>{if(!DP.ptr.has(e.pointerId))return;e.preventDefault();DP.ptr.set(e.pointerId,zone(e));calc()});
const up=e=>{if(DP.ptr.delete(e.pointerId))calc()};
for(const ev of['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(ev,up);
addEventListener('blur',clear);document.addEventListener('visibilitychange',()=>{if(document.hidden)clear()});
pad.addEventListener('contextmenu',e=>e.preventDefault());
/* each frame: show the pad while driving, and pass what it holds to the game as the arrow keys */
const AK={u:'ArrowUp',d:'ArrowDown',l:'ArrowLeft',r:'ArrowRight'};
function driving(){return!!(TOUCH&&state==='play'&&P&&P.car&&P.alive)}
function relJoy(){joy.on=false;joy.x=0;joy.y=0;joy.m=0;const kn=document.getElementById('knob');if(kn)kn.style.transform=''}
const _u=update;update=function(dt){
 const dr=driving();if(dr!==DP.mode){DP.mode=dr;T.classList.toggle('drivemode',dr);if(dr)relJoy();else clear()}
 if(!dr)return _u.apply(this,arguments);
 if(joy.on)relJoy();/* a thumb still held on the hidden joystick from before you got in must not steer */
 if(!(DP.u|DP.d|DP.l|DP.r))return _u.apply(this,arguments);
 const was={};for(const k in AK){const n=AK[k];was[n]=keys[n];if(DP[k])keys[n]=true}
 try{return _u.apply(this,arguments)}finally{for(const n in was)keys[n]=was[n]}};
/* pausing or a mission clearing the controls also lets go of the pad */
if(typeof clearInput==='function'){const _ci=clearInput;clearInput=function(){clear();return _ci.apply(this,arguments)}}
console.log('dpad23: ready');
})();
