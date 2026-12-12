/* ================= THE ASHLANDS LOOK =================
   Inked comic portraits for the cast, Rusty's own portrait, a new dialogue box and the volcano key art on the title screen.
   Every portrait goes through bust(); a cast entry with ink:1 (or dog:1) is drawn here, anything else falls back to the old drawing. */
const INK='#1d1511';
function inkHead(g,hw,hh,fem){g.beginPath();g.moveTo(0,-hh);g.bezierCurveTo(hw*.8,-hh,hw*1.02,-hh*.62,hw,-hh*.14);g.bezierCurveTo(hw*.99,hh*.22,hw*.93,hh*.44,hw*(fem?.66:.8),hh*(fem?.72:.7));
 if(fem){g.quadraticCurveTo(hw*.36,hh*1.04,0,hh*1.05);g.quadraticCurveTo(-hw*.36,hh*1.04,-hw*.66,hh*.72)}
 else{g.quadraticCurveTo(hw*.56,hh*.98,hw*.24,hh*1.03);g.lineTo(-hw*.24,hh*1.03);g.quadraticCurveTo(-hw*.56,hh*.98,-hw*.8,hh*.7)}
 g.bezierCurveTo(-hw*.93,hh*.44,-hw*.99,hh*.22,-hw,-hh*.14);g.bezierCurveTo(-hw*1.02,-hh*.62,-hw*.8,-hh,0,-hh);g.closePath()}
function inkDots(g,x0,y0,x1,y1,step,r,c){g.fillStyle=c;g.beginPath();let row=0;for(let y=y0;y<y1;y+=step,row++)for(let x=x0+(row%2?step/2:0);x<x1;x+=step){g.moveTo(x+r,y);g.arc(x,y,r,0,TAU)}g.fill()}
function inkStroke(g,w){g.strokeStyle=INK;g.lineWidth=w||4;g.stroke()}
/* clothes: each draws inside the clipped torso; sw half shoulder width, top the collar line, nw half neck width, sd the shadow side */
const INK_TOPS={
 army(g,c,sw,top,nw,col,skin,sd){const tee=c.under||'#6f7068';g.fillStyle=tee;g.beginPath();g.moveTo(-nw-14,top-8);g.lineTo(nw+14,top-8);g.lineTo(sw*.2,top+320);g.lineTo(-sw*.2,top+320);g.closePath();g.fill();
  g.strokeStyle=shade(tee,-.25);g.lineWidth=5;g.beginPath();g.ellipse(0,top-4,nw+6,12,0,0,PI);g.stroke();
  if(c.tags){g.strokeStyle='#b9bcc2';g.lineWidth=1.8;g.beginPath();g.moveTo(-nw+2,top-2);g.quadraticCurveTo(-4,top+48,8,top+56);g.moveTo(nw-2,top-2);g.quadraticCurveTo(10,top+40,8,top+56);g.stroke();
   for(const[dx,dy,a]of[[2,60,-.2],[12,64,.25]]){g.save();g.translate(dx,top+dy);g.rotate(a);g.fillStyle='#d9dce1';rrect(g,-7,-10,14,22,4);g.fill();inkStroke(g,2);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-4,-4,8,1.6);g.fillRect(-4,0,8,1.6);g.fillRect(-4,4,6,1.6);g.restore()}}
  for(const s2 of[-1,1]){g.fillStyle=col;g.beginPath();g.moveTo(s2*(nw+12),top-12);g.lineTo(s2*(nw+34),top+40);g.lineTo(s2*sw*.26,top+320);g.lineTo(s2*sw*1.2,top+320);g.lineTo(s2*sw*1.2,top-20);g.closePath();g.fill();
   g.beginPath();g.moveTo(s2*(nw+12),top-12);g.lineTo(s2*(nw+34),top+40);g.lineTo(s2*sw*.26,top+320);inkStroke(g,3.4);
   g.fillStyle=shade(col,.1);g.beginPath();g.moveTo(s2*(nw+8),top-14);g.lineTo(s2*(nw+46),top-6);g.lineTo(s2*(nw+40),top+38);g.lineTo(s2*(nw+26),top+30);g.closePath();g.fill();inkStroke(g,3);
   const px=s2*sw*.55;g.fillStyle=shade(col,-.06);g.beginPath();g.rect(px-24,top+62,48,54);g.fill();inkStroke(g,2.6);g.fillStyle=shade(col,.08);g.beginPath();g.moveTo(px-26,top+58);g.lineTo(px+26,top+58);g.lineTo(px+26,top+76);g.lineTo(px,top+82);g.lineTo(px-26,top+76);g.closePath();g.fill();inkStroke(g,2.6);g.fillStyle=INK;gcirc(g,px,top+74,2.6);
   g.fillStyle=shade(col,-.1);g.beginPath();g.rect(s2*sw*.62-14,top+2,28,16);g.fill();inkStroke(g,2)}
  if(c.patch){g.fillStyle='#2f3524';g.beginPath();g.rect(-sw*.98,top+40,30,22);g.fill();inkStroke(g,2);g.fillStyle='#d9c27a';g.beginPath();for(let k=0;k<5;k++){const a=-PI/2+k*TAU*2/5;g.lineTo(-sw*.98+15+Math.cos(a)*7,top+51+Math.sin(a)*7)}g.closePath();g.fill()}},
 para(g,c,sw,top,nw,col){g.fillStyle=shade(col,-.12);g.fillRect(-3,top-10,6,330);g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(0,top-10);g.lineTo(0,top+330);g.stroke();
  for(const yy of[top+140,top+176]){g.fillStyle='#d8f04a';g.fillRect(-sw*1.2,yy,sw*2.4,18);g.fillStyle='#cfd6dc';g.fillRect(-sw*1.2,yy+6,sw*2.4,6);g.beginPath();g.rect(-sw*1.2,yy,sw*2.4,18);inkStroke(g,2.4)}
  g.fillStyle='#f4f4f0';g.beginPath();g.rect(-sw*.66,top+58,52,20);g.fill();inkStroke(g,2);g.fillStyle='#1f6b4a';g.font='bold 9px Barlow, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('NURSE',-sw*.66+26,top+68.5);
  g.fillStyle='#c22d2d';g.fillRect(-sw*.66-14,top+62,9,3);g.fillRect(-sw*.66-11,top+59,3,9);
  g.fillStyle='#202224';g.beginPath();g.rect(sw*.48,top+24,22,38);g.fill();inkStroke(g,2.4);g.fillRect(sw*.48+15,top+6,4,20);g.fillStyle='#e0553a';gcirc(g,sw*.48+7,top+32,2.6);
  g.fillStyle=shade(col,.1);for(const s2 of[-1,1]){g.beginPath();g.moveTo(s2*(nw+2),top-14);g.lineTo(s2*(nw+30),top-8);g.lineTo(s2*(nw+18),top+22);g.lineTo(s2*4,top+10);g.closePath();g.fill();inkStroke(g,2.6)}},
 apron(g,c,sw,top,nw,col){g.fillStyle='#f6f2ea';g.beginPath();g.moveTo(-nw-6,top-8);g.lineTo(nw+6,top-8);g.lineTo(0,top+60);g.closePath();g.fill();inkStroke(g,2.4);
  g.fillStyle=shade(col,-.1);for(let k=0;k<3;k++)gcirc(g,k%2?5:-5,top+76+k*36,4);
  const ap=c.apron||'#eef3f6',ax=sw*.46;g.fillStyle=ap;g.beginPath();g.moveTo(-ax+6,top+70);g.lineTo(ax-6,top+70);g.lineTo(ax,top+330);g.lineTo(-ax,top+330);g.closePath();g.fill();
  g.save();g.clip();g.fillStyle='rgba(42,110,170,.55)';for(let x=-ax;x<ax;x+=16)g.fillRect(x,top+60,6,280);g.restore();g.beginPath();g.moveTo(-ax+6,top+70);g.lineTo(ax-6,top+70);g.lineTo(ax,top+330);g.lineTo(-ax,top+330);g.closePath();inkStroke(g,3);
  g.strokeStyle='#e9ecef';g.lineWidth=9;g.beginPath();g.moveTo(-ax+12,top+72);g.lineTo(-nw-10,top-8);g.moveTo(ax-12,top+72);g.lineTo(nw+10,top-8);g.stroke();g.strokeStyle=INK;g.lineWidth=1.6;g.beginPath();g.moveTo(-ax+7,top+72);g.lineTo(-nw-15,top-8);g.moveTo(-ax+17,top+72);g.lineTo(-nw-5,top-8);g.moveTo(ax-7,top+72);g.lineTo(nw+15,top-8);g.moveTo(ax-17,top+72);g.lineTo(nw+5,top-8);g.stroke();
  g.fillStyle='#e8a33a';g.beginPath();g.ellipse(-14,top+112,16,8,0,0,TAU);g.fill();g.beginPath();g.moveTo(1,top+112);g.lineTo(11,top+104);g.lineTo(11,top+120);g.closePath();g.fill();g.fillStyle=INK;gcirc(g,-22,top+110,1.8)},
 bomber(g,c,sw,top,nw,col){g.fillStyle='#ece6da';g.beginPath();g.moveTo(-nw-10,top-8);g.lineTo(nw+10,top-8);g.lineTo(16,top+320);g.lineTo(-16,top+320);g.closePath();g.fill();
  g.fillStyle=col;for(const s2 of[-1,1]){g.beginPath();g.moveTo(s2*(nw+8),top+4);g.lineTo(s2*24,top+320);g.lineTo(s2*sw*1.2,top+320);g.lineTo(s2*sw*1.2,top-20);g.closePath();g.fill();g.beginPath();g.moveTo(s2*(nw+8),top+4);g.lineTo(s2*24,top+320);inkStroke(g,3)}
  g.strokeStyle='#c9a24a';g.lineWidth=2;g.beginPath();g.moveTo(-26,top+40);g.lineTo(-24,top+320);g.stroke();
  g.fillStyle=c.fleece||'#efe3c9';for(const s2 of[-1,1]){g.beginPath();g.moveTo(s2*(nw-2),top-16);g.bezierCurveTo(s2*(nw+40),top-24,s2*(nw+62),top+4,s2*(nw+50),top+44);g.bezierCurveTo(s2*(nw+30),top+50,s2*(nw+16),top+30,s2*(nw+4),top+6);g.closePath();g.fill();inkStroke(g,3);
   g.strokeStyle='rgba(120,90,50,.45)';g.lineWidth=1.6;for(let k=0;k<5;k++){g.beginPath();g.arc(s2*(nw+20+k*6),top-6+k*8,4,0,PI);g.stroke()}}
  g.fillStyle='#e2b84a';g.beginPath();g.moveTo(-sw*.62,top+78);g.quadraticCurveTo(-sw*.5,top+70,-sw*.36,top+78);g.quadraticCurveTo(-sw*.5,top+76,-sw*.62,top+78);g.fill();g.beginPath();g.moveTo(-sw*.64,top+76);g.lineTo(-sw*.82,top+70);g.lineTo(-sw*.66,top+82);g.moveTo(-sw*.34,top+76);g.lineTo(-sw*.16,top+70);g.lineTo(-sw*.32,top+82);g.fill();gcirc(g,-sw*.49,top+77,5);
  g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=5;g.beginPath();g.moveTo(-sw*.9,top+40);g.quadraticCurveTo(-sw*.7,top+120,-sw*.8,top+220);g.stroke()},
 suit(g,c,sw,top,nw,col){g.fillStyle=CV(c.shirtc)||'#f4f4f4';g.beginPath();g.moveTo(-nw-8,top-8);g.lineTo(nw+8,top-8);g.lineTo(0,top+150);g.closePath();g.fill();inkStroke(g,2.4);
  g.strokeStyle=shade(CV(c.shirtc)||'#f4f4f4',-.3);g.lineWidth=1.6;g.beginPath();g.moveTo(0,top+20);g.lineTo(0,top+140);g.stroke();
  if(c.chain){g.strokeStyle='#e9c46a';g.lineWidth=4;g.beginPath();g.moveTo(-nw+2,top-2);g.quadraticCurveTo(0,top+50,nw-2,top-2);g.stroke();g.strokeStyle='#9a7a2a';g.lineWidth=1;g.stroke()}
  g.fillStyle=col;for(const s2 of[-1,1]){g.beginPath();g.moveTo(s2*(nw+6),top-10);g.lineTo(s2*4,top+150);g.lineTo(s2*4,top+330);g.lineTo(s2*sw*1.2,top+330);g.lineTo(s2*sw*1.2,top-20);g.closePath();g.fill();
   g.fillStyle=shade(col,.14);g.beginPath();g.moveTo(s2*(nw+6),top-10);g.lineTo(s2*(nw+30),top+64);g.lineTo(s2*(nw+46),top+60);g.lineTo(s2*14,top+150);g.lineTo(s2*4,top+150);g.closePath();g.fill();inkStroke(g,3);g.fillStyle=col}
  if(c.pin){g.fillStyle='#46b04a';g.beginPath();g.moveTo(-nw-34,top+44);g.quadraticCurveTo(-nw-26,top+34,-nw-30,top+52);g.quadraticCurveTo(-nw-36,top+62,-nw-26,top+66);g.lineTo(-nw-27,top+62);g.quadraticCurveTo(-nw-32,top+58,-nw-26,top+50);g.quadraticCurveTo(-nw-22,top+36,-nw-34,top+44);g.fill();g.fillStyle='#ffd166';gcirc(g,-nw-31,top+42,1.6)}
  g.fillStyle=c.pocket||'#9b5de5';g.beginPath();g.moveTo(sw*.42,top+66);g.lineTo(sw*.42+14,top+58);g.lineTo(sw*.42+24,top+66);g.closePath();g.fill();g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(sw*.36,top+68);g.lineTo(sw*.72,top+68);g.stroke()},
 singlet(g,c,sw,top,nw,col,skin){g.fillStyle=col;g.beginPath();g.moveTo(-nw-14,top-6);g.quadraticCurveTo(0,top+44,nw+14,top-6);g.lineTo(nw+22,top-14);g.quadraticCurveTo(sw*.42,top+80,sw*.62,top+120);g.lineTo(sw*.62,top+330);g.lineTo(-sw*.62,top+330);g.lineTo(-sw*.62,top+120);g.quadraticCurveTo(-sw*.42,top+80,-nw-22,top-14);g.closePath();g.fill();inkStroke(g,3.2);
  g.strokeStyle=shade(skin,-.3);g.lineWidth=2.4;for(const s2 of[-1,1]){g.beginPath();g.moveTo(s2*sw*.88,top+40);g.quadraticCurveTo(s2*sw*.8,top+110,s2*sw*.66,top+130);g.stroke()}
  if(c.tattoo){const tx=-sw*.84;g.strokeStyle=c.tattoo;g.lineWidth=3;g.beginPath();for(let k=0;k<=10;k++){const x=tx-18+k*5,y=top+60+(k%2?-6:6);k?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.beginPath();for(let k=0;k<=10;k++){const x=tx-18+k*5,y=top+78+(k%2?6:-6);k?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
   g.fillStyle=c.tattoo;g.beginPath();g.moveTo(tx+2,top+86);g.lineTo(tx+10,top+110);g.lineTo(tx+2,top+134);g.lineTo(tx-6,top+110);g.closePath();g.fill()}},
 hiviz(g,c,sw,top,nw,col){g.fillStyle='#6d7278';g.beginPath();g.moveTo(-nw-10,top-8);g.lineTo(nw+10,top-8);g.lineTo(sw*.3,top+330);g.lineTo(-sw*.3,top+330);g.closePath();g.fill();
  g.fillStyle=col;for(const s2 of[-1,1]){g.beginPath();g.moveTo(s2*(nw+12),top-10);g.lineTo(s2*16,top+330);g.lineTo(s2*sw*1.2,top+330);g.lineTo(s2*sw*1.2,top-20);g.closePath();g.fill();g.beginPath();g.moveTo(s2*(nw+12),top-10);g.lineTo(s2*16,top+330);inkStroke(g,3)}
  for(const yy of[top+120,top+160]){g.fillStyle='#dfe3e7';g.fillRect(-sw*1.2,yy,sw*1.2-18,9);g.fillRect(18,yy,sw*1.2,9)}
  g.fillStyle='#202224';g.beginPath();g.rect(sw*.4,top+56,30,10);g.fill()},
 tee(g,c,sw,top,nw,col){g.strokeStyle=shade(col,-.3);g.lineWidth=6;g.beginPath();g.ellipse(0,top-2,nw+10,13,0,0,PI);g.stroke()}};
/* hair that sits behind the head */
function inkHairBack(g,c,hw,hh,hair){const hs=CV(c.hs);
 if(hs==='pony'){g.fillStyle=hair;g.beginPath();g.moveTo(-hw*.6,-hh*.6);g.bezierCurveTo(-hw*1.5,-hh*.6,-hw*1.6,hh*.6,-hw*1.2,hh*1.9);g.quadraticCurveTo(-hw*1.05,hh*1.2,-hw*.7,hh*.6);g.closePath();g.fill();inkStroke(g,3.4)}
 if(hs==='bob'){g.fillStyle=shade(hair,-.12);g.beginPath();g.moveTo(-hw*1.1,-hh*.5);g.bezierCurveTo(-hw*1.24,hh*.2,-hw*1.2,hh*.7,-hw*.9,hh*.95);g.lineTo(hw*.9,hh*.95);g.bezierCurveTo(hw*1.2,hh*.7,hw*1.24,hh*.2,hw*1.1,-hh*.5);g.closePath();g.fill();inkStroke(g,3.4)}}
/* hair and hats in front */
function inkHair(g,c,hw,hh,hair,skin,sd,fx){const hs=CV(c.hs),lite=shade(hair,.18);g.lineJoin='round';
 if(hs==='buzz'){g.save();inkHead(g,hw,hh,c.fem);g.clip();g.fillStyle=mixc(hair,skin,.55);g.beginPath();g.moveTo(-hw-4,-hh*.02);g.lineTo(-hw*.9,-hh*.34);g.lineTo(-hw*.6,-hh*.5);g.lineTo(hw*.6,-hh*.5);g.lineTo(hw*.9,-hh*.34);g.lineTo(hw+4,-hh*.02);g.lineTo(hw+4,-hh-4);g.lineTo(-hw-4,-hh-4);g.closePath();g.fill();
  g.fillStyle=hair;g.beginPath();g.moveTo(-hw*.86,-hh*.46);g.quadraticCurveTo(-hw*.5,-hh*.66,0,-hh*.6);g.quadraticCurveTo(hw*.5,-hh*.66,hw*.86,-hh*.46);g.lineTo(hw*.92,-hh-6);g.lineTo(-hw*.92,-hh-6);g.closePath();g.fill();
  inkDots(g,-hw,-hh,hw,-hh*.5,6,1.1,'rgba(255,255,255,.12)');g.restore();g.beginPath();g.moveTo(-hw*.86,-hh*.46);g.quadraticCurveTo(-hw*.5,-hh*.66,0,-hh*.6);g.quadraticCurveTo(hw*.5,-hh*.66,hw*.86,-hh*.46);g.strokeStyle=shade(hair,-.2);g.lineWidth=2;g.stroke();return}
 if(hs==='slick'){const slickP=()=>{g.beginPath();g.moveTo(-hw*1.04,-hh*.06);g.bezierCurveTo(-hw*1.12,-hh*.9,-hw*.6,-hh*1.2,0,-hh*1.18);g.bezierCurveTo(hw*.6,-hh*1.2,hw*1.12,-hh*.9,hw*1.04,-hh*.06);g.lineTo(hw*.9,-hh*.1);g.lineTo(hw*.86,-hh*.44);g.quadraticCurveTo(hw*.3,-hh*.68,0,-hh*.6);g.quadraticCurveTo(-hw*.3,-hh*.68,-hw*.86,-hh*.44);g.lineTo(-hw*.9,-hh*.1);g.closePath()};g.fillStyle=hair;slickP();g.fill();
  g.save();g.clip();if(c.grey){g.fillStyle=c.grey;for(const s2 of[-1,1]){g.beginPath();g.ellipse(s2*hw*.95,-hh*.3,hw*.2,hh*.36,0,0,TAU);g.fill()}}g.strokeStyle=lite;g.lineWidth=2;for(let k=-4;k<=4;k++){g.beginPath();g.moveTo(k*8,-hh*.6);g.quadraticCurveTo(k*12,-hh*.9,k*16,-hh*1.2);g.stroke()}g.restore();slickP();inkStroke(g,3.6);return}
 if(hs==='bun'){g.fillStyle=hair;g.beginPath();g.arc(0,-hh*1.08,17,0,TAU);g.fill();inkStroke(g,3.2);const bunP=()=>{g.beginPath();g.moveTo(-hw*1.02,-hh*.02);const n=9;for(let k=0;k<=n;k++){const a=PI+k/n*PI,x=Math.cos(a)*hw*1.1,y=-hh*.32+Math.sin(a)*hh*.78;g.quadraticCurveTo(Math.cos(a-PI/n/2)*hw*1.24,-hh*.32+Math.sin(a-PI/n/2)*hh*.92,x,y)}g.lineTo(hw*1.02,-hh*.02);g.lineTo(hw*.88,-hh*.3);g.quadraticCurveTo(hw*.4,-hh*.5,hw*.1,-hh*.62);g.quadraticCurveTo(-hw*.5,-hh*.6,-hw*.88,-hh*.3);g.closePath()};g.fillStyle=hair;bunP();g.fill();
  g.save();g.clip();g.strokeStyle=shade(hair,-.18);g.lineWidth=1.8;for(let k=0;k<12;k++){const x=-hw+k*hw*.18,y=-hh*.7+Math.sin(k*1.7)*hh*.12;g.beginPath();g.arc(x,y,6,PI*.2,PI*1.3);g.stroke()}g.restore();bunP();inkStroke(g,3.4);return}
 if(hs==='pony'||hs==='bob'){const bob=hs==='bob',hp=()=>{g.beginPath();g.moveTo(-hw*1.06,bob?hh*.3:-hh*.04);g.bezierCurveTo(-hw*1.12,-hh*.9,-hw*.6,-hh*1.14,0,-hh*1.1);g.bezierCurveTo(hw*.6,-hh*1.14,hw*1.12,-hh*.9,hw*1.06,bob?hh*.3:-hh*.04);
  if(bob){g.lineTo(hw*.92,hh*.3);g.quadraticCurveTo(hw*.94,-hh*.2,hw*.7,-hh*.42);g.quadraticCurveTo(hw*.1,-hh*.3,-hw*.5,-hh*.2);g.quadraticCurveTo(-hw*.86,-hh*.3,-hw*.9,hh*.3)}
  else{g.lineTo(hw*.9,-hh*.12);g.quadraticCurveTo(hw*.82,-hh*.5,hw*.3,-hh*.6);g.lineTo(0,-hh*.66);g.lineTo(-hw*.3,-hh*.6);g.quadraticCurveTo(-hw*.82,-hh*.5,-hw*.9,-hh*.12)}g.closePath()};g.fillStyle=hair;hp();g.fill();
  g.save();g.clip();g.strokeStyle='rgba(255,255,255,.1)';g.lineWidth=2;for(let k=-3;k<=3;k++){g.beginPath();g.moveTo(k*12+4,-hh*1.1);g.quadraticCurveTo(k*14,-hh*.8,k*17,-hh*.45);g.stroke()}g.restore();hp();inkStroke(g,3.4);return}
 if(hs==='cap'){const cc=CV(c.cap)||'#f4a261';g.fillStyle=mixc(hair,skin,.4);for(const s2 of[-1,1]){g.beginPath();g.moveTo(s2*hw*1.02,-hh*.36);g.lineTo(s2*hw*.84,-hh*.36);g.lineTo(s2*hw*.9,hh*.06);g.lineTo(s2*hw*1.0,hh*.06);g.closePath();g.fill()}
  g.fillStyle=cc;g.beginPath();g.moveTo(-hw*1.06,-hh*.3);g.bezierCurveTo(-hw*1.1,-hh*.96,-hw*.6,-hh*1.16,0,-hh*1.14);g.bezierCurveTo(hw*.6,-hh*1.16,hw*1.1,-hh*.96,hw*1.06,-hh*.3);g.closePath();g.fill();inkStroke(g,3.4);
  g.fillStyle=shade(cc,-.22);g.beginPath();g.moveTo(-hw*1.1,-hh*.32);g.quadraticCurveTo(fx,-hh*.5,hw*1.1,-hh*.32);g.quadraticCurveTo(fx,-hh*.08,-hw*1.1,-hh*.32);g.fill();inkStroke(g,3.2);
  g.fillStyle='#f4f4f0';g.beginPath();g.rect(-13,-hh*.9,26,16);g.fill();inkStroke(g,1.8);g.fillStyle=shade(cc,-.3);g.fillRect(-8,-hh*.86,16,8);return}}
function inkBust(g,c,o){if(c.dog)return dogBust(g,c,o);
 const t=o.t||0,ex=o.expr||'',key=o.key||-1,sd=-key,skin=CV(c.skin),hair=CV(c.hair)||'#222',col=CV(c.col)||'#555',fem=!!c.fem,big=c.big?1.14:1;
 const oo=Object.assign({},o);if(o.talk&&!o.mouth){const n=Math.floor(t*TYPE_CPS);oo.mouth=Math.max(.15,Math.abs(Math.sin(t*15+(c.ph||0))))*.75}
 const F=faceState(oo,ex),hw=44*(c.jaw||1),hh=56,yw=F.yw,fx=yw*hw*.32;
 g.save();g.translate(o.x,o.y+Math.sin(t*1.6+(c.ph||0))*1.1*o.s);g.scale(o.s*(o.flip?-1:1),o.s);g.lineJoin='round';g.lineCap='round';
 inkHairBack(g,c,hw,hh,hair);
 /* torso */
 const sw=124*big,top=84,nw=20*(c.neck||1),br=1+Math.sin(t*1.6+(c.ph||0))*.01;g.save();g.scale(1,br);
 const torso=()=>{g.beginPath();g.moveTo(-nw-6,top-8);g.bezierCurveTo(-sw*.55,top-6,-sw*.96,top+8,-sw,top+70);g.lineTo(-sw-6,top+330);g.lineTo(sw+6,top+330);g.lineTo(sw,top+70);g.bezierCurveTo(sw*.96,top+8,sw*.55,top-6,nw+6,top-8);g.closePath()};
 torso();g.fillStyle=c.top==='singlet'?skin:col;g.fill();g.save();torso();g.clip();(INK_TOPS[c.top]||INK_TOPS.tee)(g,c,sw,top,nw,col,skin,sd);
 g.fillStyle='rgba(30,12,40,.3)';g.beginPath();g.moveTo(sd*sw*.5,top-20);g.quadraticCurveTo(sd*sw*.66,top+120,sd*sw*.56,top+340);g.lineTo(sd*sw*1.3,top+340);g.lineTo(sd*sw*1.3,top-20);g.closePath();g.fill();g.save();g.clip();inkDots(g,sd>0?sw*.5:-sw*1.2,top-10,sd>0?sw*1.2:-sw*.5,top+330,9,1.7,'rgba(20,8,30,.22)');g.restore();
 g.restore();torso();inkStroke(g,4.4);g.restore();
 /* neck */
 g.fillStyle=skin;g.beginPath();g.moveTo(-nw+1,hh*.5);g.lineTo(-nw,top+2);g.quadraticCurveTo(0,top+14,nw,top+2);g.lineTo(nw-1,hh*.5);g.closePath();g.fill();g.save();g.clip();g.fillStyle=shade(skin,-.26);g.beginPath();g.moveTo(-nw-4,hh*.4);g.lineTo(nw+4,hh*.4);g.lineTo(nw+4,hh*1.12);g.quadraticCurveTo(0,hh*1.3,-nw-4,hh*1.12);g.closePath();g.fill();g.fillRect(sd>0?nw*.3:-nw-4,hh*.4,nw*.75,top);g.restore();
 g.strokeStyle=INK;g.lineWidth=3.4;g.beginPath();g.moveTo(-nw+1,hh*.6);g.lineTo(-nw,top-2);g.moveTo(nw-1,hh*.6);g.lineTo(nw,top-2);g.stroke();
 if(c.top==='singlet'||c.top==='army'){g.strokeStyle=shade(skin,-.3);g.lineWidth=2;g.beginPath();g.moveTo(-8,top+8);g.lineTo(-4,top+18);g.moveTo(8,top+8);g.lineTo(4,top+18);g.stroke()}
 /* head */
 const nod=o.talk?0:Math.pow(Math.max(0,Math.sin(t*1.25+(c.ph||0)*2)),10)*5;g.save();g.translate(0,nod);g.rotate((o.tilt||0)+Math.sin(t*2.3+(c.ph||0))*(o.talk?.02+F.mouth*.012:.006));
 const earX=hw*.98,eo=-fx*.35;for(const s2 of[-1,1]){const far=s2*yw>0;g.fillStyle=s2===sd?shade(skin,-.2):skin;g.beginPath();g.ellipse(s2*earX+eo,4,far?6:9,14,0,0,TAU);g.fill();inkStroke(g,3);g.strokeStyle=shade(skin,-.35);g.lineWidth=2;g.beginPath();g.arc(s2*(earX+1)+eo,5,far?2.5:4,-PI/2,PI/2,s2<0);g.stroke()}
 if(c.earring){g.strokeStyle=c.earring;g.lineWidth=2.6;for(const s2 of[-1,1]){g.beginPath();if(fem)g.arc(s2*earX+eo,22,5,0,TAU);else g.arc(s2*earX+eo,18,2,0,TAU);g.stroke()}}
 inkHead(g,hw,hh,fem);g.fillStyle=skin;g.fill();g.save();inkHead(g,hw,hh,fem);g.clip();
 /* hard cel shadow on the far side, under the brow and below the cheekbone */
 g.fillStyle=shade(skin,-.2);g.beginPath();g.moveTo(sd*hw*.2+fx,-hh*1.2);g.quadraticCurveTo(sd*hw*.5+fx,-hh*.4,sd*hw*.42+fx,hh*.1);g.quadraticCurveTo(sd*hw*.3+fx,hh*.7,sd*hw*.05+fx,hh*1.2);g.lineTo(sd*hw*1.4,hh*1.3);g.lineTo(sd*hw*1.4,-hh*1.3);g.closePath();g.fill();
 g.fillStyle='rgba(60,20,20,.16)';for(const s2 of[-1,1]){g.beginPath();g.ellipse(s2*17+fx,-11,15,9,0,0,TAU);g.fill()}
 g.fillStyle=shade(skin,-.14);g.beginPath();g.moveTo(-hw,hh*.78);g.quadraticCurveTo(0,hh*.6,hw,hh*.78);g.lineTo(hw,hh*1.3);g.lineTo(-hw,hh*1.3);g.closePath();g.globalAlpha=.6;g.fill();g.globalAlpha=1;
 if(fem||c.blush){g.fillStyle='rgba(235,90,100,.22)';for(const s2 of[-1,1]){g.beginPath();g.ellipse(s2*hw*.52+fx,hh*.3,11,6,0,0,TAU);g.fill()}}
 const bd=c.beard;if(bd==='stubble'||bd==='short'){g.fillStyle=bd==='short'?hair:mixc(hair,skin,.55);g.globalAlpha=bd==='short'?1:.5;g.beginPath();g.moveTo(-hw*1.02,hh*.02);g.quadraticCurveTo(-hw*.86,hh*.9,fx,hh*1.12);g.quadraticCurveTo(hw*.86,hh*.9,hw*1.02,hh*.02);g.lineTo(hw*.8,hh*.12);g.quadraticCurveTo(hw*.46,hh*.5,fx+16,hh*.47);g.lineTo(fx-16,hh*.47);g.quadraticCurveTo(-hw*.46,hh*.5,-hw*.8,hh*.12);g.closePath();g.fill();g.globalAlpha=1;
  if(bd==='stubble'){g.fillStyle=shade(hair,-.1);g.beginPath();for(let k=0;k<140;k++){const x=(h2(k,3,7)-.5)*hw*1.9,y=hh*(.25+h2(k,5,7)*.8);if(Math.abs(x)>hw*(1.05-(y/hh-.2)*.45))continue;g.moveTo(x+.7,y);g.arc(x,y,.7,0,TAU)}g.globalAlpha=.28;g.fill();g.globalAlpha=1}
  else{g.strokeStyle=INK;g.lineWidth=2.4;g.beginPath();g.moveTo(-hw*.8,hh*.12);g.quadraticCurveTo(-hw*.46,hh*.5,fx-16,hh*.47);g.lineTo(fx+16,hh*.47);g.quadraticCurveTo(hw*.46,hh*.5,hw*.8,hh*.12);g.stroke()}}
 if(c.age){g.strokeStyle='rgba(60,25,15,.4)';g.lineWidth=1.6;g.beginPath();g.moveTo(-16+fx,-hh*.62);g.quadraticCurveTo(fx,-hh*.67,16+fx,-hh*.62);g.moveTo(-12+fx,-hh*.53);g.quadraticCurveTo(fx,-hh*.57,12+fx,-hh*.53);for(const s2 of[-1,1]){g.moveTo(s2*31+fx,-7);g.lineTo(s2*37+fx,-10);g.moveTo(s2*31+fx,-2);g.lineTo(s2*37+fx,0);g.moveTo(s2*11+fx*1.2,20);g.quadraticCurveTo(s2*21+fx,30,s2*19+fx,44)}g.stroke()}
 /* eyes */
 const blink=((t+(c.ph||0)*3.1)%3.9)<.13,sac=(h2(Math.floor((t+(c.ph||0))/1.3),7,(c.ph||0)*10)-.5)*1.6,open=blink?.06:F.open,look=clamp(F.look+sac*.5,-1.4,1.4)*3;
 for(const s2 of[-1,1]){const far=s2*yw>0,ew=10*(far?1-Math.abs(yw)*.45:1),eh=5.2,cx=s2*17+fx*(far?1.25:1),cy=-4,op=open*(ex==='smirk'&&s2>0&&!blink?.78:1);
  g.save();g.beginPath();g.moveTo(cx-ew,cy);g.quadraticCurveTo(cx,cy-eh*1.9*op,cx+ew,cy-1);g.quadraticCurveTo(cx,cy+eh*1.25*op,cx-ew,cy);g.closePath();g.fillStyle='#f4efe6';g.fill();g.clip();
  const ix=cx+look+fx*.08,iy=cy;g.fillStyle=c.eye;gcirc(g,ix,iy,eh*1.05);g.fillStyle=INK;gcirc(g,ix,iy,eh*.5);g.fillStyle='#fff';gcirc(g,ix-1.8,iy-1.8,1.5);g.fillStyle='rgba(40,15,10,.3)';g.fillRect(cx-ew,cy-eh*2.2,ew*2,eh*1.2);g.restore();
  g.strokeStyle=INK;g.lineWidth=fem?3.4:2.8;g.beginPath();g.moveTo(cx-ew-1.5,cy+.5);g.quadraticCurveTo(cx,cy-eh*1.9*op-1.2,cx+ew+1.2,cy-1.2);g.stroke();
  if(fem&&!blink){g.lineWidth=2;g.beginPath();g.moveTo(cx+s2*ew,cy-.8);g.lineTo(cx+s2*(ew+5),cy-4.5);g.stroke()}
  g.strokeStyle='rgba(60,25,15,.45)';g.lineWidth=1.3;g.beginPath();g.moveTo(cx-ew*.6,cy+eh*1.45);g.quadraticCurveTo(cx,cy+eh*1.9,cx+ew*.6,cy+eh*1.45);g.stroke()}
 if(c.scar){g.strokeStyle='#efc7b2';g.lineWidth=3.2;g.beginPath();g.moveTo(-26+fx,-34);g.lineTo(-14+fx,-1);g.stroke();g.strokeStyle='rgba(90,30,20,.6)';g.lineWidth=1.2;g.beginPath();for(let k=1;k<4;k++){const x=-26+fx+k*3,y=-34+k*8.3;g.moveTo(x-4,y+1);g.lineTo(x+4,y-1)}g.stroke()}
 /* brows */
 const th=c.browW||5.4;g.fillStyle=CV(c.brow)||INK;for(const s2 of[-1,1]){const bi=s2<0?0:3,inY=F.br[bi]-1,outY=F.br[bi+1]-1,mid=F.br[bi+2]-1,ix=s2*6+fx,ox=s2*29+fx*1.1,mx2=s2*18+fx;
  if(c.scar&&s2<0){g.beginPath();g.moveTo(ix,inY-th*.6);g.quadraticCurveTo(s2*14+fx,mid-th*.7,s2*16+fx,mid-th*.5);g.lineTo(s2*16+fx,mid+th*.45);g.quadraticCurveTo(s2*12+fx,mid+th*.5,ix,inY+th*.5);g.closePath();g.fill();
   g.beginPath();g.moveTo(s2*21+fx,mid-th*.55);g.quadraticCurveTo(s2*25+fx,mid-th*.4,ox,outY-th*.25);g.quadraticCurveTo(s2*25+fx,mid+th*.4,s2*21+fx,mid+th*.4);g.closePath();g.fill();continue}
  g.beginPath();g.moveTo(ix,inY-th*.6);g.quadraticCurveTo(mx2,mid-th*.75,ox,outY-th*.2);g.quadraticCurveTo(mx2,mid+th*.5,ix,inY+th*.5);g.closePath();g.fill()}
 if(c.glasses){g.strokeStyle=INK;g.lineWidth=2.6;g.fillStyle='rgba(200,230,255,.16)';for(const s2 of[-1,1]){g.beginPath();g.ellipse(s2*17+fx,-4,13,11,0,0,TAU);g.fill();g.stroke()}g.beginPath();g.moveTo(-4+fx,-7);g.quadraticCurveTo(fx,-10,4+fx,-7);g.moveTo(-30+fx,-6);g.lineTo(-hw+eo,-2);g.moveTo(30+fx,-6);g.lineTo(hw+eo,-2);g.stroke();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.8;for(const s2 of[-1,1]){g.beginPath();g.moveTo(s2*17+fx-7,-9);g.lineTo(s2*17+fx-3,-13);g.stroke()}}
 /* nose */
 const nx=fx*1.3;g.fillStyle=shade(skin,-.22);g.beginPath();g.moveTo(nx+sd*1,-6);g.lineTo(nx+sd*9,17);g.lineTo(nx,21);g.closePath();g.fill();
 g.strokeStyle=INK;g.lineWidth=2.4;g.beginPath();g.moveTo(nx+sd*2,-2);g.quadraticCurveTo(nx+sd*9,12,nx+sd*4,20);g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(nx-7,19);g.quadraticCurveTo(nx-3,23,nx,22);g.moveTo(nx+7,19);g.quadraticCurveTo(nx+3,23,nx,22);g.stroke();
 /* mouth */
 const mx=fx*1.2,my=37,lip=c.lip||shade(skin,-.3),mo=F.mouth,curve=F.curve,mw=F.mw;
 if(mo>.06||ex==='shock'){const oh=ex==='shock'&&mo<.06?7:2+mo*10,ow=mw*(1-mo*.15);g.fillStyle='#3a1312';g.beginPath();g.ellipse(mx,my+oh*.3,ow,oh*.8,0,0,TAU);g.fill();g.save();g.clip();g.fillStyle='#f4f0e6';g.fillRect(mx-ow,my+oh*.3-oh*.8,ow*2,Math.min(4,oh*.55));g.fillStyle='#c4565e';g.beginPath();g.ellipse(mx,my+oh*1.05,ow*.6,oh*.35,0,0,TAU);g.fill();g.restore();g.beginPath();g.ellipse(mx,my+oh*.3,ow,oh*.8,0,0,TAU);inkStroke(g,2.6);if(fem){g.strokeStyle=lip;g.lineWidth=2;g.stroke()}}
 else{const lc=ex==='smirk'?-curve*1.8:-curve,rc=-curve;if(fem){g.fillStyle=lip;g.beginPath();g.moveTo(mx-mw,my+lc);g.quadraticCurveTo(mx,my-5,mx+mw,my+rc);g.quadraticCurveTo(mx,my+9+Math.max(0,curve*.5),mx-mw,my+lc);g.fill()}
  g.strokeStyle=INK;g.lineWidth=2.8;g.beginPath();g.moveTo(mx-mw,my+lc);g.quadraticCurveTo(mx,my+(curve>0?curve*.6:-curve*.2),mx+mw,my+rc);g.stroke();
  g.strokeStyle=shade(lip,-.1);g.lineWidth=2;g.beginPath();g.moveTo(mx-mw*.4,my+8);g.quadraticCurveTo(mx,my+10,mx+mw*.4,my+8);g.stroke();
  if(ex==='angry'){g.fillStyle='#f4f0e6';g.fillRect(mx-mw*.4,my-1.2,mw*.8,2.4)}}
 g.strokeStyle='rgba(60,25,15,.35)';g.lineWidth=1.6;g.beginPath();g.moveTo(mx-5,my+18);g.quadraticCurveTo(mx,my+21,mx+5,my+18);g.stroke();
 /* rim light on the shadow side */
 g.save();g.translate(-sd*5,0);inkHead(g,hw,hh,fem);g.strokeStyle=o.rim||c.tag||'#fff';g.lineWidth=4;g.globalAlpha=.42;g.stroke();g.restore();
 g.restore();inkHead(g,hw,hh,fem);inkStroke(g,4.2);
 inkHair(g,c,hw,hh,hair,skin,sd,fx);
 if(c.aviators){for(const s2 of[-1,1]){g.fillStyle='#1d2a33';g.beginPath();g.moveTo(s2*6+fx,-hh*.86);g.lineTo(s2*30+fx,-hh*.9);g.quadraticCurveTo(s2*30+fx,-hh*.66,s2*18+fx,-hh*.62);g.quadraticCurveTo(s2*6+fx,-hh*.64,s2*6+fx,-hh*.86);g.fill();g.strokeStyle='#d9b45a';g.lineWidth=2.4;g.stroke();g.fillStyle='rgba(160,210,255,.45)';g.beginPath();g.moveTo(s2*12+fx,-hh*.84);g.lineTo(s2*20+fx,-hh*.86);g.lineTo(s2*12+fx,-hh*.72);g.closePath();g.fill()}g.strokeStyle='#d9b45a';g.lineWidth=2.4;g.beginPath();g.moveTo(-6+fx,-hh*.84);g.lineTo(6+fx,-hh*.84);g.stroke()}
 g.restore();g.restore()}
/* Rusty: a red kelpie, front on */
function dogBust(g,c,o){const t=o.t||0,ex=o.expr||'',F=faceState(o,ex),yw=F.yw,fx=yw*30,key=o.key||-1,sd=-key,red='#b9592b',redD='#8c3f1c',tan='#e2a66a',cream='#f2d7b0';
 const talk=o.talk?Math.max(.1,Math.abs(Math.sin(t*12))):0,pant=!talk&&ex!=='angry'&&ex!=='sad'?.5+Math.sin(t*7)*.2:0;
 g.save();g.translate(o.x,o.y+Math.sin(t*2.2)*1.3*o.s);g.scale(o.s*(o.flip?-1:1),o.s);g.lineJoin='round';g.lineCap='round';
 const chest=()=>{g.beginPath();g.moveTo(-34,30);g.bezierCurveTo(-62,56,-86,100,-94,170);g.lineTo(-100,340);g.lineTo(100,340);g.lineTo(94,170);g.bezierCurveTo(86,100,62,56,34,30);g.closePath()};
 chest();g.fillStyle=red;g.fill();g.save();chest();g.clip();g.fillStyle=tan;g.beginPath();g.ellipse(0,170,50,104,0,0,TAU);g.fill();g.strokeStyle=redD;g.lineWidth=2;for(let k=0;k<9;k++){g.beginPath();g.moveTo(-90+k*22,120+(k%3)*30);g.lineTo(-84+k*22,140+(k%3)*30);g.stroke()}
 g.fillStyle='rgba(40,10,20,.3)';g.fillRect(sd>0?50:-140,0,90,360);g.restore();chest();inkStroke(g,4.4);
 g.strokeStyle='#4b5a2e';g.lineWidth=14;g.beginPath();g.moveTo(-46,58);g.quadraticCurveTo(0,82,46,58);g.stroke();g.strokeStyle=INK;g.lineWidth=2.4;g.beginPath();g.moveTo(-48,51);g.quadraticCurveTo(0,75,48,51);g.moveTo(-45,65);g.quadraticCurveTo(0,89,45,65);g.stroke();
 g.save();g.translate(4,92+Math.sin(t*3)*1.5);g.rotate(Math.sin(t*2.6)*.12);g.fillStyle='#d9dce1';rrect(g,-8,-4,16,24,4);g.fill();inkStroke(g,2.2);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-4,4,8,1.6);g.fillRect(-4,8,8,1.6);g.restore();
 const perk=ex==='sad'||ex==='worried'?.45:ex==='angry'?.6:ex==='shock'?1.12:1;
 for(const s2 of[-1,1]){g.save();g.translate(s2*26+fx*.5,-38);g.rotate(s2*(.3+(1-perk)*1.1)+Math.sin(t*3+s2)*.03);g.beginPath();g.moveTo(-15,12);g.quadraticCurveTo(-16,-32,s2*4,-58*perk);g.quadraticCurveTo(16,-30,16,12);g.closePath();g.fillStyle=red;g.fill();inkStroke(g,3.6);
  g.beginPath();g.moveTo(-8,8);g.quadraticCurveTo(-8,-24,s2*3,-44*perk);g.quadraticCurveTo(9,-22,9,8);g.closePath();g.fillStyle='#e8b393';g.fill();g.restore()}
 const head=()=>{g.beginPath();g.moveTo(0,-50);g.bezierCurveTo(32,-50,50,-34,50,-8);g.bezierCurveTo(50,12,38,24,28,34);g.quadraticCurveTo(20,58,0,60);g.quadraticCurveTo(-20,58,-28,34);g.bezierCurveTo(-38,24,-50,12,-50,-8);g.bezierCurveTo(-50,-34,-32,-50,0,-50);g.closePath()};
 head();g.fillStyle=red;g.fill();g.save();head();g.clip();g.fillStyle=redD;g.beginPath();g.moveTo(sd*16+fx,-60);g.quadraticCurveTo(sd*36+fx,0,sd*14+fx,64);g.lineTo(sd*70,64);g.lineTo(sd*70,-60);g.closePath();g.globalAlpha=.55;g.fill();g.globalAlpha=1;
 g.fillStyle=tan;g.beginPath();g.moveTo(fx*1.1-14,0);g.quadraticCurveTo(fx*1.1-30,40,fx*1.2,62);g.quadraticCurveTo(fx*1.1+30,40,fx*1.1+14,0);g.quadraticCurveTo(fx*1.1,-6,fx*1.1-14,0);g.fill();
 g.fillStyle=cream;g.beginPath();g.ellipse(fx*1.2,46,18,12,0,0,TAU);g.fill();
 const by=(F.br[1]+19)*.5;g.fillStyle=tan;for(const s2 of[-1,1]){g.beginPath();g.ellipse(s2*19+fx,-25+by,6,4,s2*-.3,0,TAU);g.fill()}
 const blink=((t+1.7)%4.2)<.14,look=clamp(F.look,-1.4,1.4)*2.5;for(const s2 of[-1,1]){const cx=s2*19+fx*(s2*yw>0?1.2:1),cy=-9,ew=9,op=blink?.08:F.open*.95;g.save();g.beginPath();g.moveTo(cx-ew,cy+1);g.quadraticCurveTo(cx,cy-12*op,cx+ew,cy-1);g.quadraticCurveTo(cx,cy+9*op,cx-ew,cy+1);g.closePath();g.fillStyle='#f0e6d2';g.fill();g.clip();g.fillStyle='#6b3a14';gcirc(g,cx+look,cy,6.4);g.fillStyle=INK;gcirc(g,cx+look,cy,3.6);g.fillStyle='#fff';gcirc(g,cx+look-2,cy-2.2,1.8);g.restore();
  g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(cx-ew-1,cy+1.5);g.quadraticCurveTo(cx,cy-12*op-1,cx+ew+1,cy-1);g.stroke()}
 g.restore();head();inkStroke(g,4.2);
 g.save();g.translate(-sd*5,0);head();g.restore();
 const nx=fx*1.3;g.fillStyle=INK;g.beginPath();g.moveTo(nx-12,28);g.quadraticCurveTo(nx,22,nx+12,28);g.quadraticCurveTo(nx+10,38,nx,40);g.quadraticCurveTo(nx-10,38,nx-12,28);g.fill();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.ellipse(nx-4,28,4,2,0,0,TAU);g.fill();
 const mo=Math.max(talk,pant);g.strokeStyle=INK;g.lineWidth=2.6;g.beginPath();g.moveTo(nx,40);g.lineTo(nx,45);g.stroke();
 if(mo>.08){const oh=4+mo*12;g.fillStyle='#4a1514';g.beginPath();g.moveTo(nx-16,45);g.quadraticCurveTo(nx,45+oh*2,nx+16,45);g.quadraticCurveTo(nx,49,nx-16,45);g.fill();inkStroke(g,2.4);if(pant>talk||ex==='smile'){g.fillStyle='#e86f7a';g.beginPath();g.moveTo(nx-7,48);g.quadraticCurveTo(nx-8,52+oh*1.6,nx,54+oh*1.6);g.quadraticCurveTo(nx+8,52+oh*1.6,nx+7,48);g.closePath();g.fill();inkStroke(g,2);g.strokeStyle='rgba(120,30,40,.5)';g.lineWidth=1.4;g.beginPath();g.moveTo(nx,49);g.lineTo(nx,50+oh*1.2);g.stroke()}}
 else{g.beginPath();g.moveTo(nx-14,44);g.quadraticCurveTo(nx-6,49,nx,45);g.quadraticCurveTo(nx+6,49,nx+14,44);g.stroke()}
 g.fillStyle=INK;for(const s2 of[-1,1])for(let k=0;k<3;k++)gcirc(g,nx+s2*(10+k*4),42-k*3+(k%2),1.1);
 g.restore()}
/* every portrait goes through here now */
const _oldBust=bust;
bust=function(g,c,o){if(c&&(c.ink||c.dog))return inkBust(g,c,o);return _oldBust(g,c,o)};
/* the cast of Act 1 */
Object.assign(CAST,{
 Dez:{ink:1,tag:'#ffb238',skin:'#d9a26e',eye:'#4f6a3f',brow:'#24170f',hair:'#24170f',hs:'buzz',beard:'stubble',scar:1,top:'army',col:'#5b6838',under:'#7a7b72',tags:1,patch:1,jaw:1.02,lip:'#9a5a46',ph:.3},
 Mia:{ink:1,tag:'#7fe0c0',skin:'#d9a26e',eye:'#4f6a3f',brow:'#24170f',hair:'#24170f',hs:'pony',tie:'#7fe0c0',top:'para',col:'#2f5446',fem:1,jaw:.86,earring:'#cfd6dc',lip:'#a24a4e',ph:3.4},
 Nan:{ink:1,tag:'#5ec8d8',skin:'#efc4a0',eye:'#3b6b9a',brow:'#9c958c',hair:'#d9d5cf',hs:'bun',top:'apron',col:'#2a8f9a',glasses:1,age:1,fem:1,lip:'#b46a5a',jaw:.88,ph:1.1},
 Fred:{ink:1,tag:'#ff8fab',skin:'#a8693d',eye:'#3f6b3a',brow:'#2b170c',hair:'#3b2416',hs:'bob',aviators:1,top:'bomber',col:'#6e3f22',fem:1,lip:'#b0123f',earring:'#e2b84a',jaw:.86,ph:1.7},
 Tony:{ink:1,tag:'#c77dff',skin:'#d39a66',eye:'#3b2a1a',brow:'#1a1a1a',hair:'#1c1c1c',grey:'#a9a9a9',hs:'slick',beard:'stubble',top:'suit',col:'#1f1d26',shirtc:'#5e2a86',chain:1,pin:1,pocket:'#c77dff',age:1,jaw:1.06,ph:6.3},
 Turbo:{ink:1,tag:'#ff6b6b',skin:'#8d5524',eye:'#2a1a10',brow:'#111',hair:'#111111',hs:'buzz',beard:'short',top:'singlet',col:'#18181c',tattoo:'#1b2a3a',big:1,neck:1.35,jaw:1.12,browW:5.4,lip:'#5e3420',ph:2.2},
 Kel:{ink:1,tag:'#f4a261',skin:'#e3ad7c',eye:'#4a4a4a',brow:'#5a5048',hair:'#5a5048',hs:'cap',cap:'#2f4f6f',top:'hiviz',col:'#ff8c1a',beard:'stubble',age:1,jaw:1.04,ph:4.6},
 Rusty:{dog:1,tag:'#e8833a',ph:.8}});
/* Dez on the street: olive shirt, dark buzz cut */
P.shirt='#5b6838';P.hair='#24170f';P.hs='buzz';

/* ---------- the dialogue box: an inked panel with a name tab and a live portrait ---------- */
const TALKLOOK={st:{},lt:0};
drawTalk=function(){if(TALK.cine&&drawCine())return;const L=TALK.lines[Math.min(TALK.i,TALK.lines.length-1)];if(!L)return;
 const c=CAST[L[0]],tag=c?c.tag:'#ffb238',bw=Math.min(W-20,760),bh=TOUCH?124:138,bx=W/2-bw/2,by=H-bh-(TOUCH?150:26),cut=16,n=Math.floor(TALK.t*TYPE_CPS),typing=n<L[1].length;
 const dt=clamp(GT-(TALKLOOK.lt||GT),0,.1);TALKLOOK.lt=GT;
 const panel=(x,y,w,h,k)=>{ctx.beginPath();ctx.moveTo(x+k,y);ctx.lineTo(x+w,y);ctx.lineTo(x+w,y+h-k);ctx.lineTo(x+w-k,y+h);ctx.lineTo(x,y+h);ctx.lineTo(x,y+k);ctx.closePath()};
 ctx.save();ctx.fillStyle='rgba(0,0,0,.5)';panel(bx+6,by+7,bw,bh,cut);ctx.fill();
 const pg=ctx.createLinearGradient(0,by,0,by+bh);pg.addColorStop(0,'rgba(38,29,24,.96)');pg.addColorStop(1,'rgba(19,14,12,.96)');ctx.fillStyle=pg;panel(bx,by,bw,bh,cut);ctx.fill();
 ctx.save();panel(bx,by,bw,bh,cut);ctx.clip();ctx.strokeStyle='rgba(255,255,255,.035)';ctx.lineWidth=10;ctx.beginPath();for(let x=bx-bh;x<bx+bw;x+=34){ctx.moveTo(x,by+bh);ctx.lineTo(x+bh,by)}ctx.stroke();ctx.fillStyle=tag;ctx.fillRect(bx,by,bw,4);ctx.restore();
 panel(bx,by,bw,bh,cut);ctx.strokeStyle='#000';ctx.lineWidth=3;ctx.stroke();
 const ps=bh-22,px=bx+11,py=by+11;
 if(c){ctx.save();panel(px,py,ps,ps,10);ctx.clip();const bg=ctx.createRadialGradient(px+ps*.5,py+ps*.35,4,px+ps*.5,py+ps*.5,ps*.8);bg.addColorStop(0,mixc(tag,'#2a1d18',.45));bg.addColorStop(1,'#140e0c');ctx.fillStyle=bg;ctx.fillRect(px,py,ps,ps);
  ctx.fillStyle='rgba(0,0,0,.18)';for(let k=0;k<ps;k+=7)ctx.fillRect(px,py+k,ps,2);
  const st=TALKLOOK.st[L[0]]||(TALKLOOK.st[L[0]]={});bust(ctx,c,{x:px+ps/2,y:py+ps*(c.dog?.52:.6),s:ps/(c.dog?160:142),yw:.15,talk:typing,mouth:typing?visemeAt(L[1],n)*(.8+.2*Math.sin(GT*31)):0,expr:L[2]||'',t:GT,key:-1,rim:tag,look:.6,st,dt});ctx.restore();
  panel(px,py,ps,ps,10);ctx.strokeStyle=tag;ctx.lineWidth=2.5;ctx.stroke()}
 const tx=bx+(c?ps+28:22),tw=bw-(tx-bx)-20,nm=L[0].toUpperCase();ctx.font='20px Anton, Impact, sans-serif';const nw2=ctx.measureText(nm).width+26;
 ctx.fillStyle=tag;ctx.beginPath();ctx.moveTo(tx-8,by-13);ctx.lineTo(tx-8+nw2+10,by-13);ctx.lineTo(tx-8+nw2,by+15);ctx.lineTo(tx-18,by+15);ctx.closePath();ctx.fill();ctx.strokeStyle='#000';ctx.lineWidth=2.5;ctx.stroke();
 ctx.fillStyle='#140d0a';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(nm,tx+2,by+2);
 ctx.textBaseline='top';ctx.font='600 17px Barlow, Rubik, sans-serif';wrap(L[1].slice(0,n),tw).forEach((l,i)=>otext(l,tx,by+28+i*22,'#f6efe4',3));
 if(!typing){const a=.5+.5*Math.sin(GT*6);ctx.globalAlpha=.4+.6*a;ctx.fillStyle=tag;ctx.beginPath();const ax=bx+bw-24,ay=by+bh-22;ctx.moveTo(ax-7,ay-5+a*2);ctx.lineTo(ax+7,ay-5+a*2);ctx.lineTo(ax,ay+4+a*2);ctx.closePath();ctx.fill();ctx.globalAlpha=1;
  ctx.textAlign='right';ctx.font='600 12px Barlow, Rubik, sans-serif';otext(TOUCH?'Tap':'E / Space',ax-14,ay-9,'rgba(246,239,228,.75)',3)}
 ctx.restore()};

/* ---------- title key art: Mount Caldor at dusk, Dez and Rusty in front ---------- */
const KA={t:0,last:0,cache:null,ck:''};
function kaBack(g,w,h){const sky=g.createLinearGradient(0,0,0,h*.68);sky.addColorStop(0,'#160d16');sky.addColorStop(.45,'#4a1820');sky.addColorStop(.8,'#c2471f');sky.addColorStop(1,'#ff9a45');g.fillStyle=sky;g.fillRect(0,0,w,h);
 g.fillStyle='rgba(255,230,200,.6)';for(let i=0;i<40;i++){const x=h2(i,1,9)*w,y=h2(i,2,9)*h*.3;g.fillRect(x,y,1.4,1.4)}
 const vx=w*.6,base=h*.66,top=h*.22,rim=w*.06;
 const pl=g.createLinearGradient(0,base-h*.06,0,h*.8);pl.addColorStop(0,'#4a1f1a');pl.addColorStop(1,'#1a0c0b');g.fillStyle=pl;g.beginPath();g.moveTo(-10,h+10);g.lineTo(-10,base);for(let x=0;x<=w+10;x+=w/16)g.lineTo(x,base-h*(.03+.025*Math.sin(x*.013)+.02*h2(x|0,3,4)));g.lineTo(w+10,h+10);g.lineTo(-10,h+10);g.closePath();g.fill();
 const vg=g.createLinearGradient(0,top,0,base);vg.addColorStop(0,'#2a1214');vg.addColorStop(1,'#140a0b');g.fillStyle=vg;g.beginPath();g.moveTo(vx-w*.62,base+4);g.quadraticCurveTo(vx-w*.2,base-h*.12,vx-rim,top);g.lineTo(vx-rim*.4,top+h*.012);g.lineTo(vx+rim*.3,top-h*.006);g.lineTo(vx+rim,top+h*.004);g.quadraticCurveTo(vx+w*.22,base-h*.14,vx+w*.7,base+4);g.closePath();g.fill();
 g.strokeStyle='rgba(255,120,60,.18)';g.lineWidth=2;g.beginPath();g.moveTo(vx-rim,top);g.quadraticCurveTo(vx-w*.2,base-h*.12,vx-w*.62,base+4);g.stroke();
 const cg=g.createRadialGradient(vx,top,2,vx,top,w*.16);cg.addColorStop(0,'rgba(255,170,80,.85)');cg.addColorStop(.3,'rgba(255,90,30,.35)');cg.addColorStop(1,'rgba(255,60,20,0)');g.fillStyle=cg;g.beginPath();g.arc(vx,top,w*.16,0,TAU);g.fill();
 g.fillStyle='#0d0808';g.beginPath();g.moveTo(-10,h*.8);for(let x=0;x<=w+10;x+=w/12)g.lineTo(x,h*(.76+.02*Math.sin(x*.02+1))+h2(x|0,8,2)*h*.01);g.lineTo(w+10,h+10);g.lineTo(-10,h+10);g.closePath();g.fill();
 const tx=w*.94,ty=h*.79;g.strokeStyle='#0d0808';g.lineWidth=w*.012;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx-w*.01,ty-h*.12,tx+w*.02,ty-h*.26);g.moveTo(tx-w*.002,ty-h*.12);g.quadraticCurveTo(tx-w*.04,ty-h*.16,tx-w*.07,ty-h*.2);g.stroke();g.fillStyle='#0d0808';
 for(const[cx,cy,r]of[[.02,-.27,.05],[-.07,-.21,.04],[-.03,-.25,.04],[.05,-.22,.035]]){g.beginPath();g.ellipse(tx+w*cx,ty+h*cy,w*r,h*r*.6,0,0,TAU);g.fill()}}
function drawKeyArt(now){const cv=document.getElementById('keyart');if(!cv)return;const r=cv.getBoundingClientRect();if(r.width<10||r.height<10)return;
 const dpr=Math.min(1.25,window.devicePixelRatio||1),w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const dt=KA.last?Math.min(.05,(now-KA.last)/1000):0;KA.last=now;KA.t+=dt;const t=KA.t,g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);
 if(KA.nocache)kaBack(g,w,h);else{const k=w+'x'+h;if(KA.ck!==k){KA.cache=document.createElement('canvas');KA.cache.width=w;KA.cache.height=h;kaBack(KA.cache.getContext('2d'),w,h);KA.ck=k}g.drawImage(KA.cache,0,0)}
 const vx=w*.6,top=h*.22;
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const fl=.5+.5*Math.sin(t*(1.3+i*.4)+i*2);g.strokeStyle=`rgba(255,${110+i*12},40,${.25+.35*fl})`;g.lineWidth=w*.004;g.beginPath();let x=vx+(i-2)*w*.015,y=top+h*.006;g.moveTo(x,y);for(let k=1;k<9;k++){x+=(i-2)*w*.012+(h2(i,k,3)-.5)*w*.02;y+=h*.045*(1-k*.05);g.lineTo(x,y)}g.stroke()}g.restore();
 for(let i=0;i<22;i++){const f=((t*.04+i/22)%1),x=vx+f*w*.38+Math.sin(t*.4+i)*w*.02,y=top-h*.02-f*h*.34,r2=w*(.04+f*.11),a=Math.min(1,f*8)*(1-f)*.75;const sg=g.createRadialGradient(x,y+r2*.4,r2*.1,x,y,r2);sg.addColorStop(0,`rgba(${Math.round(150-f*80)},${Math.round(80-f*30)},${Math.round(60-f*20)},${a})`);sg.addColorStop(.7,`rgba(60,40,40,${a*.6})`);sg.addColorStop(1,'rgba(40,25,25,0)');g.fillStyle=sg;g.beginPath();g.arc(x,y,r2,0,TAU);g.fill()}
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<60;i++){const sp=.03+h2(i,1,5)*.05,f=(t*sp+h2(i,2,5))%1,x=(vx+(h2(i,3,5)-.5)*w*.5+Math.sin(t*1.3+i)*w*.02+f*w*.2),y=top+h*.5-f*h*.8,a=Math.sin(f*PI);g.fillStyle=`rgba(255,${150+(i%5)*15},60,${a*.85})`;g.fillRect(x,y,2+(i%3),2+(i%3))}g.restore();
 g.fillStyle='rgba(200,190,185,.35)';for(let i=0;i<50;i++){const f=(t*(.02+h2(i,4,6)*.03)+h2(i,5,6))%1,x=(h2(i,6,6)*w+Math.sin(t*.8+i)*20+f*w*.1)%w,y=f*h;g.fillRect(x,y,1.6,1.6)}
 const s=Math.min(h/620,w/470);
 bust(g,CAST.Rusty,{x:w*.33,y:h*.8,s:s*.75,yw:-.22,t:t+2,key:-1,rim:'#ff8a3c',expr:'smile',look:1.2,dt});
 bust(g,CAST.Dez,{x:w*.64,y:h*.58,s,yw:-.12,t,key:-1,rim:'#ff7a2c',expr:'',look:-.6,dt});
 g.save();g.globalCompositeOperation='destination-out';let fd=g.createLinearGradient(0,h*.82,0,h);fd.addColorStop(0,'rgba(0,0,0,0)');fd.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=fd;g.fillRect(0,h*.82,w,h*.18);
 fd=g.createLinearGradient(0,0,w*.24,0);fd.addColorStop(0,'rgba(0,0,0,1)');fd.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=fd;g.fillRect(0,0,w*.24,h);g.restore()}
