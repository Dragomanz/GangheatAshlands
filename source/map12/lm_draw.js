/* 1.2x preview: how each landmark is painted into the ground tiles and the map. A peak that is part of a landmark
   paints only its own share, so the pieces meet without overlaps. */
{const TW=Math.PI*2,Hh=(a,b,c)=>{const h=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return h-Math.floor(h)};
 /* a long rock outline in the rock's own frame (x along it), a squared-off ellipse with a little wobble */
 const outline=(L,sc,k0)=>{const a=L.len/2*sc,b=L.wid/2*sc,pts=[];for(let i=0;i<64;i++){const t=i/64*TW,c=Math.cos(t),s=Math.sin(t),e=2.7,
   w=1+.035*Math.sin(t*3+k0)+.025*Math.sin(t*7+k0*2),x=Math.sign(c)*Math.pow(Math.abs(c),2/e)*a*w,y=Math.sign(s)*Math.pow(Math.abs(s),2/e)*b*w;pts.push([x,y])}return pts};
 const path=(g,pts,dx=0,dy=0)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x+dx,y+dy):g.moveTo(x+dx,y+dy));g.closePath()};
 const blob=(g,p,sc,k0,dx=0,dy=0)=>{const q=peakPoly({...p,r:p.r*sc},k0);polyFill(g,q,dx,dy)};
 /* the sun is in the north-west: shadows fall south-east */
 function slabRock(g,p,det,L,cols){const ca=Math.cos(L.ang),sa=Math.sin(L.ang);g.save();g.translate(L.x,L.y);g.rotate(L.ang);
  const sx=L.wid*.16,sy=L.wid*.22,ox=sx*ca+sy*sa,oy=-sx*sa+sy*ca;/* the world shadow offset in the rock's frame */
  g.fillStyle=cols.apron;path(g,outline(L,1.16,2));g.fill();
  g.fillStyle='rgba(40,16,6,.3)';path(g,outline(L,1,1),ox,oy);g.fill();
  const body=outline(L,1,1);const lx=-ca-sa,ly=sa-ca;/* north-west in the rock's frame */
  let gr=g.createLinearGradient(lx*L.wid*.6,ly*L.wid*.6,-lx*L.wid*.6,-ly*L.wid*.6);gr.addColorStop(0,cols.lit);gr.addColorStop(.45,cols.base);gr.addColorStop(1,cols.dark);
  g.fillStyle=gr;path(g,body);g.fill();
  if(det){g.save();path(g,body);g.clip();cols.streaks(g,L);g.restore()}
  g.strokeStyle=cols.edge;g.lineWidth=Math.max(3,L.wid*.012);path(g,body);g.stroke();g.restore()}
 const MONO={apron:'rgba(214,150,96,.55)',lit:'#e5874e',base:'#c55a2c',dark:'#8a3519',edge:'rgba(90,30,12,.55)',
  streaks(g,L){const a=L.len/2,b=L.wid/2;g.lineCap='round';
   for(let i=0;i<16;i++){const y=-b+(i+.5)/16*2*b,w=2+Hh(i,1,3)*5;g.strokeStyle=`rgba(95,30,12,${.18+Hh(i,2,3)*.2})`;g.lineWidth=w;g.beginPath();g.moveTo(-a,y);
    for(let x=-a;x<=a;x+=a/8)g.lineTo(x,y+Math.sin(x/a*3+i)*b*.05);g.stroke()}
   for(let i=0;i<26;i++){const x=(Hh(i,4,5)-.5)*2*a*.92,y=(Hh(i,6,5)-.5)*2*b*.9,r=6+Hh(i,7,5)*18;g.fillStyle='rgba(60,20,8,.45)';g.beginPath();g.ellipse(x,y,r*1.4,r,Hh(i,8,5)*3,0,TW);g.fill()}
   g.fillStyle='rgba(255,220,170,.12)';g.beginPath();g.ellipse(-a*.1,-b*.25,a*.75,b*.3,0,0,TW);g.fill()}};
 const WAVE={apron:'rgba(196,170,120,.5)',lit:'#c9b28a',base:'#a8916a',dark:'#6e604c',edge:'rgba(60,50,40,.5)',
  streaks(g,L){const a=L.len/2,b=L.wid/2;for(let i=0;i<60;i++){const x=-a+(i+.5)/60*2*a,c=Hh(i,9,1);g.strokeStyle=c<.4?'rgba(60,52,44,.45)':c<.7?'rgba(150,80,40,.4)':'rgba(230,220,200,.3)';
   g.lineWidth=3+Hh(i,10,1)*7;g.beginPath();g.moveTo(x,-b);g.quadraticCurveTo(x+b*.25,0,x,b);g.stroke()}
   g.fillStyle='rgba(30,24,20,.45)';g.beginPath();g.ellipse(0,b*.72,a*.96,b*.3,0,0,TW);g.fill()}};
 function dome(g,p,det,base,lit,dark,stripes){const r=p.r;g.fillStyle='rgba(212,150,98,.45)';blob(g,p,1.3,3);
  g.fillStyle='rgba(40,16,6,.3)';blob(g,p,1,2,r*.18,r*.24);
  const gr=g.createRadialGradient(p.x-r*.35,p.y-r*.4,r*.1,p.x,p.y,r*1.1);gr.addColorStop(0,lit);gr.addColorStop(.6,base);gr.addColorStop(1,dark);g.fillStyle=gr;blob(g,p,1,2);
  if(det&&stripes){
   for(let k=1;k<7;k++){const f=1-k/7.5;g.fillStyle=k%2?'rgba(52,44,40,.55)':'rgba(232,140,70,.5)';blob(g,{...p,x:p.x-r*.12*(1-f),y:p.y-r*.14*(1-f)},f,2)}}
  else if(det){g.strokeStyle='rgba(80,28,10,.35)';g.lineWidth=Math.max(2,r*.02);for(let k=0;k<7;k++){const a=Hh(p.s,k,9)*TW;g.beginPath();g.moveTo(p.x+Math.cos(a)*r*.25,p.y+Math.sin(a)*r*.25);g.lineTo(p.x+Math.cos(a+.2)*r*.9,p.y+Math.sin(a+.2)*r*.9);g.stroke()}}}
 function egg(g,p,det){const r=p.r;g.fillStyle='rgba(40,16,6,.32)';g.beginPath();g.ellipse(p.x+r*.3,p.y+r*.38,r*1.05,r*.8,0,0,TW);g.fill();
  const gr=g.createRadialGradient(p.x-r*.35,p.y-r*.4,r*.1,p.x,p.y,r*1.05);gr.addColorStop(0,'#e48a52');gr.addColorStop(.6,'#b5552d');gr.addColorStop(1,'#6e2c14');g.fillStyle=gr;
  g.beginPath();g.ellipse(p.x,p.y,r,r*(.8+Hh(p.s,1,1)*.2),Hh(p.s,2,1)*3,0,TW);g.fill();
  if(det&&Hh(p.s,3,1)<.35){g.strokeStyle='rgba(40,14,6,.8)';g.lineWidth=Math.max(2,r*.08);const a=Hh(p.s,4,1)*3;g.beginPath();g.moveTo(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r);g.lineTo(p.x-Math.cos(a)*r,p.y-Math.sin(a)*r);g.stroke()}}
 function crater(g,p,det){const L=p.L,R=L.Rr,x=L.x,y=L.y;g.save();
  let gr=g.createRadialGradient(x,y,R,x,y,R+480);gr.addColorStop(0,'rgba(170,110,70,.55)');gr.addColorStop(1,'rgba(170,110,70,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,R+480,0,TW);g.fill();
  g.fillStyle='#9a5634';g.beginPath();g.arc(x,y,R+150,0,TW);g.fill();
  gr=g.createLinearGradient(x-R,y-R,x+R,y+R);gr.addColorStop(0,'#5e2e18');gr.addColorStop(.5,'#8a4a2a');gr.addColorStop(1,'#c27a4a');g.fillStyle=gr;g.beginPath();g.arc(x,y,R-90,0,TW);g.fill();
  gr=g.createRadialGradient(x+R*.08,y+R*.1,R*.1,x,y,R-300);gr.addColorStop(0,'#f1ead6');gr.addColorStop(1,'#d9ccae');g.fillStyle=gr;g.beginPath();g.arc(x,y,R-300,0,TW);g.fill();
  g.strokeStyle='rgba(255,230,190,.35)';g.lineWidth=18;g.beginPath();g.arc(x,y,R+80,Math.PI*.95,Math.PI*1.75);g.stroke();
  if(det){for(let i=0;i<60;i++){const a=Hh(i,1,7)*TW,d=Math.sqrt(Hh(i,2,7))*(R-330),r=6+Hh(i,3,7)*10;g.fillStyle='rgba(110,120,70,.55)';g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,r,0,TW);g.fill()}}
  g.restore()}
 function mesa(g,p,det){const r=p.r;g.fillStyle='rgba(180,110,64,.55)';blob(g,p,1.45,3);g.fillStyle='rgba(40,16,6,.32)';blob(g,p,1.05,2,r*.2,r*.26);
  g.fillStyle='#7d3a1e';blob(g,p,1.08,2);g.fillStyle='#a44f27';blob(g,p,1,2,-r*.03,-r*.04);
  const gr=g.createLinearGradient(p.x-r,p.y-r,p.x+r,p.y+r);gr.addColorStop(0,'#e0a66a');gr.addColorStop(1,'#c07e4a');g.fillStyle=gr;blob(g,p,.86,2,-r*.05,-r*.06);
  if(det){for(let i=0;i<30;i++){const a=Hh(p.s,i,3)*TW,d=Math.sqrt(Hh(p.s,i,4))*r*.7;g.fillStyle='rgba(150,140,70,.6)';g.beginPath();g.arc(p.x-r*.05+Math.cos(a)*d,p.y-r*.06+Math.sin(a)*d,5+Hh(p.s,i,5)*6,0,TW);g.fill()}}}
 function stack(g,p,det){const r=p.r;g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=Math.max(4,r*.16);g.beginPath();g.ellipse(p.x,p.y,r*1.3,r*1.15,0,0,TW);g.stroke();
  g.fillStyle='rgba(10,40,60,.3)';g.beginPath();g.ellipse(p.x+r*.45,p.y+r*.55,r,r*.85,0,0,TW);g.fill();
  g.fillStyle='#a5814d';g.beginPath();g.ellipse(p.x+r*.1,p.y+r*.12,r,r*.9,Hh(p.s,1,2),0,TW);g.fill();
  const gr=g.createRadialGradient(p.x-r*.3,p.y-r*.35,r*.1,p.x,p.y,r);gr.addColorStop(0,'#f2dca6');gr.addColorStop(1,'#cfa86a');g.fillStyle=gr;g.beginPath();g.ellipse(p.x-r*.05,p.y-r*.06,r*.86,r*.78,Hh(p.s,1,2),0,TW);g.fill();
  if(det){g.fillStyle='rgba(120,150,80,.6)';g.beginPath();g.ellipse(p.x-r*.1,p.y-r*.15,r*.4,r*.3,0,0,TW);g.fill()}}
 function spire(g,p,det){const r=p.r;g.fillStyle='rgba(30,60,30,.35)';blob(g,p,1.35,3);g.fillStyle='rgba(20,30,20,.35)';blob(g,p,.8,2,r*.3,r*.4);
  g.fillStyle='#4f5a3e';blob(g,p,.86,2);const gr=g.createLinearGradient(p.x-r,p.y-r,p.x+r*.8,p.y+r*.8);gr.addColorStop(0,'#b9b3a4');gr.addColorStop(.45,'#857f72');gr.addColorStop(.55,'#615b52');gr.addColorStop(1,'#3e3a35');g.fillStyle=gr;blob(g,p,.66,4,-r*.04,-r*.05);
  if(det){g.strokeStyle='rgba(30,28,24,.45)';g.lineWidth=Math.max(2,r*.025);for(let k=0;k<11;k++){const a=k/11*TW+Hh(p.s,k,3)*.4;g.beginPath();g.moveTo(p.x-r*.04+Math.cos(a)*r*.12,p.y-r*.05+Math.sin(a)*r*.12);g.lineTo(p.x+Math.cos(a)*r*.6,p.y+Math.sin(a)*r*.6);g.stroke()}
   g.fillStyle='rgba(70,110,50,.8)';for(let k=0;k<6;k++){const a=Hh(p.s,k,8)*TW;g.beginPath();g.arc(p.x-r*.05+Math.cos(a)*r*.2,p.y-r*.06+Math.sin(a)*r*.2,r*.06,0,TW);g.fill()}}}
 window.lmStack=stack;
 const _dp=drawPeak;
 drawPeak=function(g,p,det){if(!p.lm)return _dp(g,p,det);if((p.lm==='mono'||p.lm==='wave'||p.lm==='crater')&&p.lk)return;try{
  switch(p.lm){case'mono':return slabRock(g,p,det,p.L,MONO);case'wave':return slabRock(g,p,det,p.L,WAVE);
   case'dome':return dome(g,p,det,'#b54e2a','#e07c48','#7a2e14',false);case'hive':return dome(g,p,det,'#c8763a','#eaa060','#5a3a26',true);
   case'egg':return egg(g,p,det);case'spire':return spire(g,p,det);case'crater':return crater(g,p,det);case'mesa':return mesa(g,p,det);case'stack':return}}catch(e){if(!drawPeak.err){drawPeak.err=1;console.warn('landmark paint',e)}}}}
