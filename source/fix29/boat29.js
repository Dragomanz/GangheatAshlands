/* ================= boat29: a boat under a bridge =================
   Your boat still shows faintly through the deck. The thick flashing yellow frame is gone: just a thin, still line. */
boatsUnderBridges=function(){for(const c of cars){if(!TY[c.t].boat||c.dead||!vis(c.x,c.y,60)||!underBridge(c))continue;const mine=c===P.car;
 ctx.save();ctx.globalAlpha=mine?.5:.3;drawCar(c);ctx.restore();
 if(mine){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);const l=c.l/2+1,w=c.w/2+1;ctx.beginPath();ctx.moveTo(-l,-w);ctx.lineTo(l*.45,-w);ctx.quadraticCurveTo(l*.9,-w*.7,l,0);ctx.quadraticCurveTo(l*.9,w*.7,l*.45,w);ctx.lineTo(-l,w);ctx.closePath();ctx.strokeStyle='rgba(235,245,255,.3)';ctx.lineWidth=1.2;ctx.stroke();ctx.restore()}}};
