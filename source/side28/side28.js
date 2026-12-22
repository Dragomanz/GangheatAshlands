/* ================= side28: the side-job core =================
   Shared by the prison break (prison28.js) and the cattle muster (muster28.js).
   One side job runs at a time. While it runs it owns the objective box, the yellow marker and the GPS line, in the
   same way a delivery shift does. Taking a mission, dying, or starting a new game ends it and tidies up.
   Also here: the people who hand the jobs out. They turn up when you are near, and walking up opens their menu. */
(function(){
'use strict';
if(typeof objText!=='function'||typeof ZONES==='undefined'||typeof BIG24==='undefined'){console.warn('side28: hooks missing');return}
const KEY='gangheat_ashlands_side',S={cur:null,contacts:[],sv:{},err:{}};window.SJOBS=S;
const oops=(k,e)=>{if(!S.err[k]){S.err[k]=1;console.warn('side28 '+k,e)}};S.oops=oops;
try{S.sv=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
S.save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S.sv))}catch(e){}save()};
const botOn=()=>typeof PB!=='undefined'&&PB.on;
/* why you can't start one right now, or null */
S.busy=()=>M.act?'Finish your mission first':JOB?'Finish your delivery shift first':S.cur?'You are already on a job':stars()>0?'Lose the cops first':null;
S.start=j=>{S.cur=j;P.gpsT=0;try{j.begin()}catch(e){oops('begin',e);S.end()}};
/* job over, for any reason: j.clean() must leave nothing behind */
S.end=()=>{const j=S.cur;if(!j)return;S.cur=null;P.gpsT=0;try{j.clean()}catch(e){oops('clean',e)}};
S.fail=(why)=>{if(!S.cur)return;S.end();bigMsg('JOB OVER',why,'#ff5a36',3);sfx('fail')};
/* stand a drawing on raised ground, the way the engine lifts cars */
S.onG=(x,y,f)=>{const z=typeof zIn==='function'?zIn(x,y):false;try{f()}finally{if(typeof zOut==='function')zOut(z)}};

/* ---------- objective, marker, GPS ---------- */
const on=()=>S.cur&&!M.act;
{const _t=objText;objText=function(){return on()?S.cur.text():_t.apply(this,arguments)}}
{const _t=objTarget;objTarget=function(){return on()?S.cur.target():_t.apply(this,arguments)}}
{const _g=gpsTargets;gpsTargets=function(){if(!on())return _g.apply(this,arguments);const t=S.cur.target();
  return{main:t?{x:t.x,y:t.y,kind:'job',r:t.r||0}:null,way:P.way?{x:P.way.x,y:P.way.y,kind:'way',name:P.way.name}:null,boat:P.car&&TY[P.car.t].boat}}}
{const _g=xGround;xGround=function(){_g.apply(this,arguments);if(state!=='play'||P.room)return;try{
  if(on()){if(S.cur.ground)S.cur.ground();const t=S.cur.target();if(t&&t.r&&vis(t.x,t.y,t.r+40))S.onG(t.x,t.y,()=>drawMarker({x:t.x,y:t.y,r:t.r},'#ffc93c',''))}
  else for(const c of S.contacts)if(c.live&&!M.act&&vis(c.x,c.y,60))S.onG(c.x,c.y,()=>drawMarker({x:c.x,y:c.y,r:26},'#c9b8ff',''))}catch(e){oops('ground',e)}}}
{const _h=hud;hud=function(){_h.apply(this,arguments);if(on()&&S.cur.hud&&!mapOpen&&P.alive&&!P.room)try{S.cur.hud()}catch(e){oops('hud',e)}}}
/* a labelled bar under the objective box, clear of the dialogue and of the thumbs on a phone */
/* menu rows: the stock .item text is dark on dark, so these say their colour */
S.item=(...a)=>{const b=addItem(...a);b.style.color='var(--bone)';return b};
S.bar=(txt,f,col)=>{const y=78,w=Math.min(220,W*.5);ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 14px Barlow, sans-serif';otext(txt,W/2,y,'#fff',4);
 ctx.fillStyle='rgba(0,0,0,.6)';rrect(ctx,W/2-w/2-2,y+12,w+4,12,6);ctx.fill();ctx.fillStyle=col;if(f>.02){rrect(ctx,W/2-w/2,y+14,w*clamp(f,0,1),8,4);ctx.fill()}};

/* ---------- the loop, and everything that ends a job early ---------- */
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);if(state!=='play'||botOn())return r;try{contactsUpd(dt)}catch(e){oops('contacts',e)}
  let j=S.cur;/* these two end it even while someone is talking */
  if(j&&M.act){S.end();j=null}else if(j&&!P.alive){S.end();toast(j.name+': job over','#ff8a7a');j=null}
  if(j&&!TALK.on&&!CUT.on&&!paused){if(typeof CALL!=='undefined')CALL.free=Math.max(CALL.free,30);
   try{j.upd(Math.min(dt,.05))}catch(e){oops('upd',e);S.end()}}return r}}
{const _s=startMission;startMission=function(){if(S.cur){const n=S.cur.name;S.end();toast(n+' called off: you took a mission','#ffd166')}return _s.apply(this,arguments)}}
{const _d=startDelivery;startDelivery=function(){if(S.cur){toast('Finish the job you are on first','#ffd166');return}return _d.apply(this,arguments)}}
{const _g=startGame;startGame=function(cont){S.end();for(const c of S.contacts){if(c.ped)c.ped.rm=true;c.ped=null;c.live=false}if(!cont&&!botOn()){S.sv={};try{localStorage.removeItem(KEY)}catch(e){}}return _g.apply(this,arguments)}}

/* ---------- the people who give the jobs ---------- */
/* c: {id,name,x,y,look,title,menu(box,sub)} */
S.contact=c=>{const z={t:c.id,C:null,x:c.x-44,y:c.y-44,w:88,h:88,n:c.title,side28:1};c.z=z;ZONES.push(z);S.contacts.push(c);if(typeof ACT_MENU!=='undefined')ACT_MENU[c.id]=1;
 if(typeof ZI!=='undefined')ZI[c.id]=['#c9b8ff',c.icon||'!'];if(typeof ZNAME!=='undefined')ZNAME[c.id]=c.title;return c};
let ct=0;function contactsUpd(dt){ct-=dt;if(ct>0)return;ct=.5;for(const c of S.contacts){const d=hyp(cam.x-c.x,cam.y-c.y),want=d<2200&&!(S.cur&&S.cur.id===c.id&&S.cur.hideContact);
  if(want&&!c.live){c.live=true;c.ped=mkPed(c.x+20,c.y-10,{npc:true,keep:true,st:'idle',name:c.name,...c.look})}
  else if(c.live&&(!want&&(d>3400||S.cur))){c.live=false;if(c.ped)c.ped.rm=true;c.ped=null}}}
{const _z=zonesUpd;zonesUpd=function(){const was=P.inZone,r=_z.apply(this,arguments);try{const z=P.inZone;if(z&&z!==was&&z.side28&&state==='play'&&!menu&&!botOn()&&!M.act&&!S.cur){
  if(P.car)toast('Hop out to talk to '+S.contacts.find(c=>c.z===z).name,'#c9b8ff');else openMenu(z.t,z)}}catch(e){oops('zone',e)}return r}}
{const _o=openMenu;openMenu=function(kind,z){const c=S.contacts.find(q=>q.id===kind);if(!c)return _o.apply(this,arguments);if(menu)return;
  menu=kind;paused=true;const box=$('#mList');box.innerHTML='';$('#mTitle').textContent=c.title;c.menu(box,$('#mSub'));
  showOv('#menu',true);const f=box.querySelector('button:not([disabled])')||$('#mClose');f.focus({preventScroll:true})}}
console.log('side28: ready');
})();
