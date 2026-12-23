/* ================= touch29: a DRIFT button on phones and tablets =================
   It is the handbrake (X on a keyboard). It shows while you drive anything with wheels: hold it and steer to slide. */
(function(){
'use strict';
const T=document.getElementById('touch');if(!T){console.warn('touch29: no #touch');return}
const st=document.createElement('style');st.textContent=`#tbH{right:calc(max(18px,env(safe-area-inset-right)) + 90px);bottom:calc(max(26px,env(safe-area-inset-bottom)) - 14px);width:58px;height:58px;font-size:12px;background:#ffc93c;color:#14161c}
#tbH.on{background:#fff}#touch:not(.wheels) #tbH{display:none}#touch.wheels #tbE{bottom:calc(max(26px,env(safe-area-inset-bottom)) + 48px)}#touch.wheels #tbW{bottom:calc(max(26px,env(safe-area-inset-bottom)) + 134px)}`;document.head.appendChild(st);
const b=document.createElement('button');b.className='tb';b.id='tbH';b.textContent='DRIFT';b.setAttribute('aria-label','Drift (handbrake)');T.appendChild(b);
const H=window.DRIFTBTN={on:false};const off=()=>{H.on=false;b.classList.remove('on')};
b.addEventListener('pointerdown',e=>{e.preventDefault();H.on=true;b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(_){}});for(const ev of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,off);b.addEventListener('contextmenu',e=>e.preventDefault());addEventListener('blur',off);
let was=false;const _u=update;update=function(dt){const c=P&&P.car,w=!!(TOUCH&&state==='play'&&c&&P.alive&&TY[c.t]&&!TY[c.t].boat&&!TY[c.t].fly);if(w!==was){was=w;T.classList.toggle('wheels',w);if(!w)off()}
 if(!w||!H.on)return _u.apply(this,arguments);const k=keys.KeyX;keys.KeyX=true;try{return _u.apply(this,arguments)}finally{keys.KeyX=k}};
if(typeof clearInput==='function'){const _c=clearInput;clearInput=function(){off();return _c.apply(this,arguments)}}
console.log('touch29: ready');
})();
