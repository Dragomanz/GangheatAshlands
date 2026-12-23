/* ================= bank29: points and the bank =================
   Drifts and jumps earn points, and they add up. A bank in the big cities swaps them for cash: 10 points = $1, in tens only.
   A drift gives the points it always showed; a jump gives 10 points a metre. The total is saved with the game (P.st.pts). */
(function(){
'use strict';
if(typeof ggDriftEnd!=='function'||typeof landCar!=='function'){console.warn('bank29: hooks missing');return}
const JUMP=10,TEN=10,pts=()=>P.st.pts|0,fmt=n=>n.toLocaleString();
const BANK=window.BANK29={banks:[],give(n){if(!(n>0))return;P.st.pts=pts()+n;P.st.ptsAll=(P.st.ptsAll|0)+n;if(pts()>=TEN&&!P.st.ptsTip){P.st.ptsTip=1;toast('Swap your points for cash at a bank: 10 points = $1','#9fe8c0')}}};
{const _e=ggDriftEnd;ggDriftEnd=function(c){const s=c.dScore||0;if(c!==P.car||s<.8)return _e.apply(this,arguments);const n=Math.round(s*100),_t=toast;try{toast=function(m,k){return _t(m+' · '+fmt(pts()+n)+' in all',k)};_e.apply(this,arguments)}finally{toast=_t}BANK.give(n)}}
{const _l=landCar;landCar=function(c){if(c!==P.car||!c.ramp||inWaterAt(c.x,c.y))return _l.apply(this,arguments);const n=Math.round(hyp(c.x-c.airX,c.y-c.airY)/2.5)*JUMP,_t=toast,say='+'+fmt(n)+' pts · '+fmt(pts()+n)+' in all';let told=false;
 try{toast=function(m,k){if(/^Jump: /.test(m)){told=true;m+=' · '+say}return _t(m,k)};_l.apply(this,arguments)}finally{toast=_t}if(!told)toast(say,'#ffc93c');BANK.give(n)}}
/* the buildings themselves are placed by bank_lots29.js, which has to run before any city block is built */
for(const q of window.BANKLOTS29||[])BANK.banks.push(q);
if(typeof ZNAME!=='undefined')ZNAME.bank='Bank';if(typeof ZI!=='undefined')ZI.bank=['#9fe8c0','$'];if(typeof ACT_MENU!=='undefined')ACT_MENU.bank=1;
/* ---------- the counter ---------- */
{const _z=zonesUpd;zonesUpd=function(dt){const was=P.inZone;_z.apply(this,arguments);const z=P.inZone;if(z&&z!==was&&z.t==='bank'&&!menu&&state==='play'){if(P.car)toast('Hop out to go in to the bank','#9fe8c0');else openMenu('bank',z)}}}
{const _o=openMenu;openMenu=function(kind,z){if(kind!=='bank')return _o.apply(this,arguments);if(menu)return;menu=kind;paused=true;const box=$('#mList');box.innerHTML='';const p=pts(),most=Math.floor(p/TEN)*TEN,left=p-most;
 $('#mTitle').textContent='Ashlands Bank';$('#mSub').textContent='Cash: $'+P.cash.toLocaleString()+' · Points: '+fmt(p)+' · 10 points = $1, in tens only'+(p?'':'. Drift or jump a car to earn some');
 const swap=n=>{if(n<TEN||n%TEN||n>pts())return;const $$=n/TEN;P.st.pts=pts()-n;P.cash+=$$;P.st.earned=(P.st.earned||0)+$$;sfx('buy');toast('Swapped '+fmt(n)+' points for $'+fmt($$),'#7cfc9a');save();menu=null;openMenu('bank',z)};
 const add=(t,ok,fn)=>{const b=addItem(box,t,null,ok,fn);if(b)b.style.color='var(--bone)'};
 for(const n of[10,100,1000])add('Swap '+fmt(n)+' points for $'+fmt(n/TEN),p>=n,()=>swap(n));
 add(most?'Swap all you can: '+fmt(most)+' points for $'+fmt(most/TEN)+(left?' ('+left+' left over)':''):'Swap all you can (you need at least 10 points)',most>0,()=>swap(most));
 showOv('#menu',true);const b=box.querySelector('button:not([disabled])')||$('#mClose');b.focus({preventScroll:true})}}
/* the total is on the pause screen too */
{const _p=togglePause;togglePause=function(){const r=_p.apply(this,arguments);if(menu==='pause'){const g=$('#prog');if(g){const d=document.createElement('div'),e=document.createElement('b');e.textContent=fmt(pts());d.append(e,'Points');g.append(d)}}return r}}
console.log('bank29: '+BANK.banks.length+' banks');
})();
