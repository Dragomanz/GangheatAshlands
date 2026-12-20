/* ===== cellar19: a fairer Cellar (version 1.3) =====
   - Rusty keeps right at your heels while you sneak through the cellars, instead of trailing behind where a dog can smell him
   - each guard dog shows a faint ring on the floor for how close it can smell, glowing amber as it catches the scent
   - (in geo12_patch) dogs pace shorter lines with a clear lane by the wall, and a sniff has to last about a second */
(function(){
if(typeof rustyUpd!=='function'){console.warn('cellar19: hooks missing');return}
const sneaking=()=>typeof M!=='undefined'&&M&&M.a4dogs&&M.a4F&&!P.car;
{const _r=rustyUpd;rustyUpd=function(p,dt){if(!sneaking()||p.task||p.inCar)return _r(p,dt);
  const tx=P.x-Math.cos(P.a)*13,ty=P.y-Math.sin(P.a)*13,d=hyp(tx-p.x,ty-p.y);
  if(d>120){p.x=tx;p.y=ty}else if(d>2){const a=Math.atan2(ty-p.y,tx-p.x),sp=Math.min(d/dt,Math.max(160,d*9));p.a+=ad(p.a,a)*Math.min(1,dt*10);p.x+=Math.cos(a)*sp*dt;p.y+=Math.sin(a)*sp*dt;p.ph=(p.ph||0)+sp*dt*.22}
  else p.a+=ad(p.a,P.a)*Math.min(1,dt*4)}}
if(typeof eggsDrawGround==='function'){const _g=eggsDrawGround;eggsDrawGround=function(){_g.apply(this,arguments);try{if(!M||!M.a4dogs)return;const k=Math.min(1,(M.a4smell||0)/1.1);
  for(const d of M.a4dogs){if(d.rm||!vis(d.x,d.y,80))continue;ctx.save();ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.strokeStyle=k>0?`rgba(255,${Math.round(180-120*k)},60,${.45+.4*k})`:'rgba(255,220,150,.28)';ctx.beginPath();ctx.arc(d.x,d.y,60,0,TAU);ctx.stroke();
   ctx.setLineDash([]);ctx.fillStyle=`rgba(255,150,60,${.05+.12*k})`;ctx.fill();ctx.restore()}}catch(e){}}}
console.log('cellar19: ready');
})();
