function crater(g,p,det){const L=p.L,R=L.Rr,x=L.x,y=L.y;g.save();
  /* the ejecta blanket: rock thrown out by the impact, in rays */
  let gr=g.createRadialGradient(x,y,R,x,y,R+520);gr.addColorStop(0,'rgba(170,110,70,.6)');gr.addColorStop(1,'rgba(170,110,70,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,R+520,0,TW);g.fill();
  if(det){for(let i=0;i<26;i++){const a=i/26*TW+Hh(i,1,11)*.2,l=R+180+Hh(i,2,11)*380,w=.03+Hh(i,3,11)*.04;g.fillStyle=`rgba(${Hh(i,4,11)<.5?'190,130,85':'120,70,40'},${.18+Hh(i,5,11)*.18})`;g.beginPath();g.moveTo(x+Math.cos(a-w)*(R+60),y+Math.sin(a-w)*(R+60));g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.lineTo(x+Math.cos(a+w)*(R+60),y+Math.sin(a+w)*(R+60));g.closePath();g.fill()}
   for(let i=0;i<90;i++){const a=Hh(i,6,12)*TW,d=R+170+Math.pow(Hh(i,7,12),1.6)*420,r=4+Hh(i,8,12)*11,bx=x+Math.cos(a)*d,by=y+Math.sin(a)*d;g.fillStyle='rgba(30,14,6,.3)';g.beginPath();g.ellipse(bx+r*.35,by+r*.45,r,r*.75,0,0,TW);g.fill();g.fillStyle=Hh(i,9,12)<.5?'#8a5434':'#a86a42';g.beginPath();g.ellipse(bx,by,r,r*.8,Hh(i,10,12)*3,0,TW);g.fill()}}
  /* the raised rim, lit from the north-west */
  gr=g.createLinearGradient(x-R,y-R,x+R,y+R);gr.addColorStop(0,'#b36b40');gr.addColorStop(1,'#874a2b');g.fillStyle=gr;g.beginPath();g.arc(x,y,R+150,0,TW);g.fill();
  /* the inner wall: shaded on the north-west side, sunlit on the south-east */
  gr=g.createLinearGradient(x-R,y-R,x+R,y+R);gr.addColorStop(0,'#55291a');gr.addColorStop(.5,'#83462a');gr.addColorStop(1,'#c98552');g.fillStyle=gr;g.beginPath();g.arc(x,y,R-90,0,TW);g.fill();
  if(det){/* gullies and scree fans down the inner wall */for(let i=0;i<44;i++){const a=i/44*TW+Hh(i,1,13)*.1,r0=R-100,r1=R-290-Hh(i,2,13)*40,lit=Math.cos(a-Math.PI/4)>0;
    g.strokeStyle=lit?'rgba(90,45,22,.35)':'rgba(25,10,4,.4)';g.lineWidth=3+Hh(i,3,13)*4;g.beginPath();g.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);g.quadraticCurveTo(x+Math.cos(a+.03)*(r0+r1)/2,y+Math.sin(a+.03)*(r0+r1)/2,x+Math.cos(a)*r1,y+Math.sin(a)*r1);g.stroke();
    if(Hh(i,4,13)<.45){g.fillStyle=lit?'rgba(220,170,120,.35)':'rgba(120,80,55,.35)';g.beginPath();g.moveTo(x+Math.cos(a)*(r1+30),y+Math.sin(a)*(r1+30));g.lineTo(x+Math.cos(a-.05)*(r1-25),y+Math.sin(a-.05)*(r1-25));g.lineTo(x+Math.cos(a+.05)*(r1-25),y+Math.sin(a+.05)*(r1-25));g.closePath();g.fill()}}
   /* boulders along the crest */for(let i=0;i<70;i++){const a=Hh(i,1,14)*TW,d=R+40+(Hh(i,2,14)-.5)*120,r=5+Hh(i,3,14)*12,bx=x+Math.cos(a)*d,by=y+Math.sin(a)*d;g.fillStyle='rgba(30,14,6,.35)';g.beginPath();g.ellipse(bx+r*.3,by+r*.4,r,r*.75,0,0,TW);g.fill();g.fillStyle='#9a5c38';g.beginPath();g.ellipse(bx,by,r,r*.8,0,0,TW);g.fill();g.fillStyle='rgba(255,220,180,.25)';g.beginPath();g.ellipse(bx-r*.25,by-r*.3,r*.45,r*.35,0,0,TW);g.fill()}}
  /* the floor: a white gypsum pan */
  const F=R-300;gr=g.createRadialGradient(x+R*.08,y+R*.1,R*.1,x,y,F);gr.addColorStop(0,'#f4eedc');gr.addColorStop(1,'#d6c8a8');g.fillStyle=gr;g.beginPath();g.arc(x,y,F,0,TW);g.fill();
  g.strokeStyle='rgba(255,230,190,.35)';g.lineWidth=18;g.beginPath();g.arc(x,y,R+80,Math.PI*.95,Math.PI*1.75);g.stroke();
  if(det){g.save();g.beginPath();g.arc(x,y,F,0,TW);g.clip();
   /* faint rings where old floodwater dried */for(let k=1;k<6;k++){g.strokeStyle=`rgba(150,130,95,${.08+k*.02})`;g.lineWidth=4;g.beginPath();g.arc(x+k*6,y+k*7,F*(1-k*.13),0,TW);g.stroke()}
   /* cracks in the dried pan */g.strokeStyle='rgba(140,120,90,.35)';g.lineWidth=1.6;g.beginPath();for(let i=0;i<120;i++){const a=Hh(i,1,15)*TW,d=Math.sqrt(Hh(i,2,15))*F,cx=x+Math.cos(a)*d,cy=y+Math.sin(a)*d;let px=cx,py=cy;g.moveTo(px,py);for(let s=0;s<3;s++){const b=Hh(i,3+s,15)*TW;px+=Math.cos(b)*22;py+=Math.sin(b)*22;g.lineTo(px,py)}}g.stroke();
   /* a clump of desert trees and saltbush in the middle, where water sinks */for(let i=0;i<34;i++){const a=Hh(i,1,16)*TW,d=Math.pow(Hh(i,2,16),.8)*F*.38,r=7+Hh(i,3,16)*14,bx=x+R*.05+Math.cos(a)*d,by=y+R*.06+Math.sin(a)*d;g.fillStyle='rgba(40,40,20,.25)';g.beginPath();g.arc(bx+r*.3,by+r*.4,r,0,TW);g.fill();g.fillStyle=Hh(i,4,16)<.5?'#6e7a45':'#8a9455';g.beginPath();g.arc(bx,by,r,0,TW);g.fill()}
   for(let i=0;i<70;i++){const a=Hh(i,1,17)*TW,d=Math.sqrt(Hh(i,2,17))*(F-20),r=4+Hh(i,3,17)*6;g.fillStyle='rgba(120,128,80,.55)';g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,r,0,TW);g.fill()}
   g.restore()}
  g.restore()}
