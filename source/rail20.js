/* ===== rail20: railways go underground through cities (version 1.3) =====
   Where a line runs across a city it now dips into a cutting, passes under a concrete portal and runs in a tunnel
   until it comes out on the far side, so the track no longer cuts across blocks and buildings. Trains vanish into
   the portal and reappear at the other end. Goldstone keeps its surface line: the ore train mission ends in its yard. */
const RAIL_UNDER_SKIP={Goldstone:1},RPORT=[];
for(const R of RAILS){const T=[];let a=-1;const inC=(x,y)=>CITIES.some(C=>!RAIL_UNDER_SKIP[C.n]&&x>C.x0-160&&x<C.x0+C.w+160&&y>C.y0-160&&y<C.y0+C.h+160);
 for(let d=150;d<=R.len-150;d+=25){const p=railAt(R,d),u=inC(p.x,p.y);if(u&&a<0)a=d;if((!u||d+25>R.len-150)&&a>=0){if(d-a>=400)T.push([a+95,d-95]);a=-1}}
 R.tuns=T;for(const[a0,b0]of T){const p=railAt(R,a0),q=railAt(R,b0);RPORT.push({x:p.x,y:p.y,a:p.a},{x:q.x,y:q.y,a:q.a+Math.PI})}}
function railUnder(R,d){if(R.tun&&d>R.tun[0]&&d<R.tun[1])return true;if(R.tuns)for(const t of R.tuns)if(d>t[0]&&d<t[1])return true;return false}
function railPortals(){for(const q of RPORT){if(!vis(q.x,q.y,160))continue;ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.a);
 const g=ctx.createLinearGradient(-100,0,0,0);g.addColorStop(0,'rgba(14,12,10,0)');g.addColorStop(1,'rgba(14,12,10,.92)');ctx.fillStyle=g;ctx.fillRect(-100,-24,100,48);
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(-104,-31,104,7);ctx.fillRect(-104,28,104,7);ctx.fillStyle='#958f84';ctx.fillRect(-110,-34,110,8);ctx.fillRect(-110,26,110,8);
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(4,-44,22,92);ctx.fillStyle='#a8a296';ctx.fillRect(0,-46,20,92);ctx.fillStyle='#7a746a';ctx.fillRect(0,-46,4,92);
 ctx.fillStyle='#c9b458';ctx.fillRect(8,-40,5,80);ctx.restore()}}
