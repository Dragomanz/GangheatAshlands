/* ---------- Ashlands cutscenes: new sets, scenes, and which talks play as cutscenes ---------- */
(function(){
const planks=(g,w,h,y0,vx,vy,col,gap)=>{g.fillStyle=col;g.fillRect(0,y0,w,h-y0);g.strokeStyle=gap;g.lineWidth=Math.max(1.5,w*.003);
 for(let i=-14;i<=14;i++){const bx=w*.5+i*w*.09;g.beginPath();g.moveTo(vx+(bx-vx)*((y0-vy)/(h-vy)),y0);g.lineTo(bx,h);g.stroke()}
 for(let k=1;k<7;k++){const y=y0+(h-y0)*Math.pow(k/7,1.6);g.globalAlpha=.35;g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();g.globalAlpha=1}};
const stars=(g,w,h,n,top,seed)=>{g.fillStyle='#fff';for(let i=0;i<n;i++){g.globalAlpha=.2+h2(i,1,seed)*.7;g.fillRect(h2(i,2,seed)*w,h2(i,3,seed)*h*top,1.5,1.5)}g.globalAlpha=1};
const txt=(g,s,x,y,px,col,font,al)=>{g.font=`${Math.round(px)}px ${font||'Anton, Impact, sans-serif'}`;g.textAlign=al||'center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)};
Object.assign(SETS,{
 /* the Old Wharf at night, Port Solano and Viper Tower across the water */
 wharf(g,w,h){g.fillStyle=gfill(g,0,0,0,h*.5,[[0,'#060818'],[.6,'#161d45'],[1,'#3b2d5c']]);g.fillRect(0,0,w,h);stars(g,w,h,90,.35,21);
  const tx=w*.66,tw=w*.05;rglow(g,tx+tw/2,h*.2,w*.16,'rgba(180,108,255,1)',.35);
  skyline(g,w,h,h*.47,30,11,['#10152d','#161c3a','#0d1128'],'rgba(255,214,140,.6)',h*.17);
  g.fillStyle='#24113a';g.fillRect(tx,h*.07,tw,h*.4);g.fillStyle='#3a1d5c';g.fillRect(tx,h*.07,tw*.18,h*.4);
  g.fillStyle='rgba(214,170,255,.75)';for(let y=h*.1;y<h*.46;y+=h*.018)for(let x=tx+tw*.25;x<tx+tw-3;x+=tw*.22)if(h2(Math.floor(x),Math.floor(y),5)<.5)g.fillRect(x,y,tw*.1,h*.007);
  g.fillStyle='#ff3040';gcirc(g,tx+tw/2,h*.065,w*.004);rglow(g,tx+tw/2,h*.065,w*.02,'rgba(255,60,60,1)',.7);
  g.fillStyle=gfill(g,0,h*.47,0,h*.62,[[0,'#121a3e'],[1,'#05070f']]);g.fillRect(0,h*.47,w,h*.15);
  for(let i=0;i<90;i++){const x=h2(i,4,9)*w,y=h*(.475+h2(i,5,9)*.13),l=w*(.006+h2(i,6,9)*.03);g.fillStyle=Math.abs(x-tx-tw/2)<tw?'rgba(190,120,255,.35)':'rgba(255,200,120,.2)';g.fillRect(x,y,l,Math.max(1,h*.003))}
  planks(g,w,h,h*.6,w*.5,h*.3,'#2a1e16','#140d09');
  g.fillStyle='#120c08';for(const bx of[.36,.7]){g.fillRect(w*bx,h*.56,w*.022,h*.07);g.fillStyle='#1d140e';g.fillRect(w*bx,h*.555,w*.022,h*.012);g.fillStyle='#120c08'}
  g.fillStyle='#0d0d12';g.fillRect(w*.145,h*.18,w*.009,h*.46);g.fillRect(w*.13,h*.18,w*.04,h*.012);
  rglow(g,w*.15,h*.2,w*.2,'rgba(255,190,110,1)',.5);g.fillStyle='#ffe2b0';gcirc(g,w*.15,h*.2,w*.007);
  g.fillStyle='rgba(255,190,110,.12)';g.beginPath();g.ellipse(w*.18,h*.8,w*.22,h*.1,0,0,TAU);g.fill();
  rglow(g,w*1.02,h*.56,w*.14,'rgba(80,130,255,1)',.22);rglow(g,w*.98,h*.6,w*.1,'rgba(255,50,60,1)',.14)},
 /* inside Halloran's Fish & Chips, Pratt's wanted face on the telly */
 shop(g,w,h){g.fillStyle=gfill(g,0,0,0,h,[[0,'#e8d9b8'],[1,'#b9a37a']]);g.fillRect(0,0,w,h);
  g.strokeStyle='rgba(80,60,30,.1)';g.lineWidth=1;for(let y=h*.34;y<h;y+=h*.045){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}for(let x=0;x<w;x+=w*.035){g.beginPath();g.moveTo(x,h*.34);g.lineTo(x,h);g.stroke()}
  g.fillStyle='#fffbe8';g.fillRect(w*.25,h*.01,w*.5,h*.012);rglow(g,w*.5,h*.02,w*.35,'rgba(255,255,235,1)',.25);
  const mx=w*.32,my=h*.06,mw=w*.4,mh=h*.28;g.fillStyle='#6b4a2a';g.fillRect(mx-w*.006,my-w*.006,mw+w*.012,mh+w*.012);g.fillStyle='#1c1a17';g.fillRect(mx,my,mw,mh);
  txt(g,"HALLORAN'S",mx+mw/2,my+mh*.15,mh*.17,'#ffc93c');
  const menu=[["FISH 'N' CHIPS",'$9'],['POTATO SCALLOPS','$1'],['CHIKO ROLL','$4'],['PINEAPPLE FRITTER','$2'],['DIM SIMS','$1.50']];
  menu.forEach(([a,b],i)=>{const y=my+mh*(.36+i*.13);txt(g,a,mx+mw*.06,y,mh*.075,'#f4eedd','600 Barlow, sans-serif','left');txt(g,b,mx+mw*.94,y,mh*.075,'#ffc93c','600 Barlow, sans-serif','right')});
  const tvx=w*.77,tvy=h*.07,tvw=w*.2,tvh=h*.17;g.fillStyle='#111';g.fillRect(tvx-6,tvy-6,tvw+12,tvh+12);g.fillStyle=gfill(g,0,tvy,0,tvy+tvh,[[0,'#2c5fd0'],[1,'#173a8a']]);g.fillRect(tvx,tvy,tvw,tvh);
  g.fillStyle='#d9a26e';g.beginPath();g.ellipse(tvx+tvw*.32,tvy+tvh*.45,tvw*.09,tvh*.2,0,0,TAU);g.fill();g.fillStyle='#2a2018';g.fillRect(tvx+tvw*.2,tvy+tvh*.62,tvw*.24,tvh*.25);
  g.fillStyle='#d7263d';g.fillRect(tvx,tvy+tvh*.74,tvw,tvh*.2);txt(g,'WANTED · PORT SOLANO POLICE',tvx+tvw*.5,tvy+tvh*.84,tvh*.1,'#fff','600 Barlow, sans-serif');
  txt(g,'DES. HALLORAN',tvx+tvw*.72,tvy+tvh*.4,tvh*.12,'#fff');rglow(g,tvx+tvw/2,tvy+tvh/2,w*.18,'rgba(70,120,255,1)',.25);
  g.fillStyle='#0f1a34';g.fillRect(w*.03,h*.3,w*.2,h*.17);g.fillStyle='rgba(255,200,120,.7)';for(let i=0;i<14;i++)g.fillRect(w*(.04+h2(i,1,3)*.18),h*(.38+h2(i,2,3)*.07),w*.004,h*.006);
  g.strokeStyle='#5a4128';g.lineWidth=w*.006;g.strokeRect(w*.03,h*.3,w*.2,h*.17);g.beginPath();g.moveTo(w*.13,h*.3);g.lineTo(w*.13,h*.47);g.stroke();
  txt(g,'OPEN',w*.08,h*.34,h*.04,'#ff3b4a');rglow(g,w*.08,h*.34,w*.06,'rgba(255,50,70,1)',.35);
  for(const x of[.36,.5,.64]){g.fillStyle='#3a3a3a';g.fillRect(w*x-w*.002,h*.36,w*.004,h*.06);g.fillStyle='#222';g.beginPath();g.moveTo(w*x-w*.03,h*.44);g.lineTo(w*x+w*.03,h*.44);g.lineTo(w*x+w*.018,h*.415);g.lineTo(w*x-w*.018,h*.415);g.fill();rglow(g,w*x,h*.47,w*.1,'rgba(255,140,40,1)',.45)}
  g.fillStyle=gfill(g,0,h*.46,0,h*.58,[[0,'rgba(255,220,170,.55)'],[1,'rgba(255,170,90,.35)']]);g.fillRect(w*.26,h*.46,w*.48,h*.11);
  g.fillStyle='#d9962e';for(let i=0;i<16;i++){g.beginPath();g.ellipse(w*(.29+h2(i,7,2)*.42),h*(.52+h2(i,8,2)*.04),w*.018,h*.012,h2(i,9,2),0,TAU);g.fill()}
  g.fillStyle=gfill(g,0,h*.57,0,h,[[0,'#a7aeb6'],[.15,'#6a7179'],[1,'#3c4148']]);g.fillRect(0,h*.57,w,h*.43);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,h*.57,w,h*.006)},
 /* the outback at midday: red dirt, a road train at the truck stop */
 outback(g,w,h){g.fillStyle=gfill(g,0,0,0,h*.5,[[0,'#2f6cc6'],[.7,'#9cc8ec'],[1,'#f3dcb4']]);g.fillRect(0,0,w,h);rglow(g,w*.86,h*.06,w*.25,'rgba(255,250,225,1)',.75);
  ridge(g,w,h,h*.47,h*.07,'#b76a4c',3.1,2.4);ridge(g,w,h,h*.5,h*.035,'#c2703f',5.3,3);
  g.fillStyle=gfill(g,0,h*.5,0,h,[[0,'#cf6c33'],[1,'#8a3a1b']]);g.fillRect(0,h*.5,w,h*.5);g.fillStyle='rgba(255,230,190,.25)';g.fillRect(0,h*.495,w,h*.012);
  g.fillStyle='#4a4440';g.beginPath();g.moveTo(w*.54,h*.5);g.lineTo(w*.57,h*.5);g.lineTo(w*.98,h);g.lineTo(w*.18,h);g.fill();
  g.strokeStyle='#ecd27c';g.lineWidth=w*.004;g.setLineDash([h*.04,h*.05]);g.beginPath();g.moveTo(w*.555,h*.505);g.lineTo(w*.58,h);g.stroke();g.setLineDash([]);
  const tb=h*.505;g.fillStyle='#b9bcc0';for(let k=0;k<3;k++){g.fillRect(w*(.08+k*.1),tb-h*.06,w*.093,h*.05)}g.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<3;k++)g.fillRect(w*(.08+k*.1),tb-h*.016,w*.093,h*.006);
  g.fillStyle='#b8282c';g.fillRect(w*.38,tb-h*.075,w*.05,h*.065);g.fillStyle='#8a1c20';g.fillRect(w*.38,tb-h*.04,w*.06,h*.03);g.fillStyle='#9fd0f0';g.fillRect(w*.405,tb-h*.07,w*.02,h*.022);
  g.fillStyle='#d8d8d8';g.fillRect(w*.37,tb-h*.11,w*.006,h*.04);g.fillStyle='#1a1a1a';for(let k=0;k<10;k++)gcirc(g,w*(.09+k*.037),tb-h*.006,h*.008);
  g.fillStyle='#3a2c22';g.fillRect(w*.8,h*.2,w*.008,h*.3);g.fillRect(w*.86,h*.2,w*.008,h*.3);g.fillStyle='#f2efe6';g.fillRect(w*.76,h*.17,w*.16,h*.09);g.strokeStyle='#b8282c';g.lineWidth=w*.004;g.strokeRect(w*.76,h*.17,w*.16,h*.09);
  txt(g,'SILVER ROAD',w*.84,h*.198,h*.03,'#b8282c');txt(g,'ROADHOUSE · DIESEL',w*.84,h*.237,h*.022,'#333','600 Barlow, sans-serif');
  for(let i=0;i<50;i++){const y=h*(.52+h2(i,1,4)*.46),x=h2(i,2,4)*w,r=w*(.006+h2(i,3,4)*.02)*(y/h);const f=(y-h*.5)/(h*.5);if(x>w*(.54-.36*f)-r*2&&x<w*(.57+.41*f)+r*2)continue;g.fillStyle=h2(i,5,4)<.5?'#b5a35a':'#8f8a48';g.beginPath();g.ellipse(x,y,r*1.6,r*.7,0,0,TAU);g.fill()}
  g.fillStyle='rgba(255,240,210,.12)';g.fillRect(0,h*.47,w,h*.04)},
 /* Hollis's dugout under Opal Hollow, lanterns and colour in the rock */
 opal(g,w,h){g.fillStyle='#1b0f07';g.fillRect(0,0,w,h);
  rglow(g,w*.2,h*.32,w*.5,'rgba(190,100,45,1)',.6);rglow(g,w*.8,h*.3,w*.48,'rgba(200,110,50,1)',.55);
  for(let i=0;i<260;i++){const x=h2(i,1,6)*w,y=h2(i,2,6)*h,r=w*(.01+h2(i,3,6)*.04);g.globalAlpha=.18;g.fillStyle=['#7d4526','#5a2f18','#9a5a32','#3d200e'][i%4];g.beginPath();g.ellipse(x,y,r,r*.55,h2(i,4,6)*3,0,TAU);g.fill()}g.globalAlpha=1;
  {const gr=g.createRadialGradient(w*.5,h*.4,0,w*.5,h*.4,w*.12);gr.addColorStop(0,'#050201');gr.addColorStop(.7,'#140a04');gr.addColorStop(1,'rgba(27,15,7,0)');g.fillStyle=gr;g.beginPath();g.moveTo(w*.4,h*.62);g.lineTo(w*.4,h*.32);g.quadraticCurveTo(w*.5,h*.16,w*.6,h*.32);g.lineTo(w*.6,h*.62);g.fill();g.strokeStyle='#3a2212';g.lineWidth=w*.012;g.beginPath();g.moveTo(w*.4,h*.62);g.lineTo(w*.4,h*.3);g.lineTo(w*.6,h*.3);g.lineTo(w*.6,h*.62);g.stroke()}
  g.fillStyle='#4a2c16';for(const x of[.16,.82]){g.fillRect(w*x,h*.08,w*.03,h*.62)}g.fillRect(w*.12,h*.06,w*.76,h*.035);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(w*.12,h*.09,w*.76,h*.008);
  for(const[x,y]of[[.21,.3],[.79,.28]]){g.strokeStyle='#2a1a0e';g.lineWidth=2;g.beginPath();g.moveTo(w*x,h*.095);g.lineTo(w*x,y*h-h*.025);g.stroke();g.fillStyle='#2a1a0e';g.fillRect(w*x-w*.012,h*y-h*.025,w*.024,h*.05);g.fillStyle='#ffd590';g.fillRect(w*x-w*.008,h*y-h*.018,w*.016,h*.034);rglow(g,w*x,h*y,w*.12,'rgba(255,190,100,1)',.7)}
  const oc=['#5ad1ff','#7dffb0','#ff7ad9','#ffd166','#8f7dff'];for(let i=0;i<40;i++){const x=h2(i,7,8)*w,y=h*(.1+h2(i,8,8)*.55);if(Math.abs(x-w*.5)<w*.14)continue;const c=oc[i%5];rglow(g,x,y,w*.012,c,.7);g.fillStyle=c;g.fillRect(x-1.5,y-1,3,2)}
  g.fillStyle=gfill(g,0,h*.68,0,h,[[0,'#3a2213'],[1,'#22130a']]);g.fillRect(0,h*.68,w,h*.32);g.fillStyle='rgba(255,200,140,.06)';g.beginPath();g.ellipse(w*.5,h*.74,w*.4,h*.05,0,0,TAU);g.fill()},
 /* the Redwell rail yards at midnight, Fred's helicopter coming down */
 railyard(g,w,h){g.fillStyle=gfill(g,0,0,0,h*.52,[[0,'#05060d'],[.7,'#1c1430'],[1,'#4a2a1a']]);g.fillRect(0,0,w,h);stars(g,w,h,60,.3,33);
  for(const x of[.06,.33,.58,.94]){g.fillStyle='#0b0b10';g.fillRect(w*x,h*.12,w*.006,h*.38);g.fillRect(w*x-w*.02,h*.12,w*.046,h*.012);rglow(g,w*x,h*.13,w*.13,'rgba(255,160,60,1)',.45);g.fillStyle='#ffd08a';g.fillRect(w*x-w*.016,h*.125,w*.038,h*.006)}
  for(let k=0;k<7;k++){const x=w*(-.02+k*.15),wy=h*.38;g.fillStyle='#141218';g.fillRect(x,wy,w*.14,h*.12);g.fillStyle='rgba(255,150,60,.3)';g.fillRect(x,wy,w*.14,h*.004);g.fillStyle='#0a0a0d';gcirc(g,x+w*.03,wy+h*.12,h*.012);gcirc(g,x+w*.11,wy+h*.12,h*.012);if(k%2){g.fillStyle='#2a1a12';g.beginPath();g.moveTo(x+w*.01,wy);g.quadraticCurveTo(x+w*.07,wy-h*.05,x+w*.13,wy);g.fill()}}
  g.fillStyle=gfill(g,0,h*.5,0,h,[[0,'#1d1510'],[1,'#0c0907']]);g.fillRect(0,h*.5,w,h*.5);
  for(const off of[-.36,-.24,.24,.36]){g.strokeStyle='#7a6f66';g.lineWidth=w*.004;g.beginPath();g.moveTo(w*.5+off*w*.05,h*.5);g.lineTo(w*.5+off*w*2.2,h);g.stroke()}
  g.strokeStyle='rgba(60,45,35,.9)';for(let k=1;k<12;k++){const f=Math.pow(k/12,1.8),y=h*.5+h*.5*f;g.lineWidth=1+f*4;g.beginPath();g.moveTo(w*.5-w*.04-f*w*.9,y);g.lineTo(w*.5+w*.04+f*w*.9,y);g.stroke()}
  g.fillStyle='#0a0a0c';g.save();g.translate(w*.16,h*.56);g.rotate(-.12);g.fillRect(-w*.09,-h*.07,w*.18,h*.09);g.fillRect(w*.05,-h*.1,w*.05,h*.05);g.restore();rglow(g,w*.18,h*.53,w*.09,'rgba(255,110,30,1)',.6);
  g.fillStyle='rgba(90,85,95,.3)';for(let i=0;i<8;i++){g.beginPath();g.ellipse(w*(.17+i*.012),h*(.47-i*.05),w*(.03+i*.012),h*(.03+i*.01),0,0,TAU);g.fill()}
  const hx=w*.78,hy=h*.15;g.fillStyle='rgba(255,250,215,.1)';g.beginPath();g.moveTo(hx-w*.01,hy+h*.03);g.lineTo(hx+w*.01,hy+h*.03);g.lineTo(hx+w*.12,h*.62);g.lineTo(hx-w*.12,h*.62);g.fill();
  g.fillStyle='rgba(255,250,215,.12)';g.beginPath();g.ellipse(hx,h*.62,w*.13,h*.04,0,0,TAU);g.fill();
  g.fillStyle='#0c0c12';g.beginPath();g.ellipse(hx,hy,w*.045,h*.03,0,0,TAU);g.fill();g.fillRect(hx,hy-h*.008,w*.08,h*.012);g.fillRect(hx+w*.075,hy-h*.025,w*.008,h*.03);
  g.strokeStyle='rgba(200,200,220,.35)';g.lineWidth=2;g.beginPath();g.moveTo(hx-w*.09,hy-h*.04);g.lineTo(hx+w*.09,hy-h*.04);g.stroke();g.fillStyle='#ff3040';gcirc(g,hx+w*.08,hy,w*.003)},
 /* Silver Road at night, Port Solano and the police lights falling behind */
 silverroad(g,w,h){g.fillStyle=gfill(g,0,0,0,h*.5,[[0,'#04061a'],[.8,'#16204a'],[1,'#3b2f5a']]);g.fillRect(0,0,w,h);stars(g,w,h,140,.42,44);
  rglow(g,w*.5,h*.5,w*.35,'rgba(255,170,90,1)',.35);skyline(g,w,h,h*.5,22,7,['#0f1430','#141a38'],'rgba(255,214,140,.5)',h*.06);
  g.fillStyle='#200f33';g.fillRect(w*.53,h*.405,w*.012,h*.095);g.fillStyle='#ff3040';gcirc(g,w*.536,h*.402,w*.002);
  g.fillStyle='#0d0c10';g.fillRect(0,h*.5,w,h*.5);g.fillStyle='#1c1b20';g.beginPath();g.moveTo(w*.48,h*.5);g.lineTo(w*.52,h*.5);g.lineTo(w*.95,h);g.lineTo(w*.05,h);g.fill();
  g.strokeStyle='#d9d2a0';g.lineWidth=w*.004;g.setLineDash([h*.03,h*.04]);g.beginPath();g.moveTo(w*.5,h*.505);g.lineTo(w*.5,h);g.stroke();g.setLineDash([]);
  for(let i=0;i<4;i++){const x=w*(.47+i*.02);rglow(g,x,h*.505,w*.03,i%2?'rgba(60,110,255,1)':'rgba(255,40,50,1)',.7)}
  g.fillStyle='rgba(255,230,180,.06)';g.beginPath();g.moveTo(w*.44,h*.5);g.lineTo(w*.56,h*.5);g.lineTo(w*.9,h);g.lineTo(w*.1,h);g.fill();
  for(let i=0;i<30;i++){const x=h2(i,1,2)*w,y=h*(.52+h2(i,2,2)*.45);if(x>w*.06&&x<w*.94&&Math.abs(x-w*.5)<(y-h*.5)/(h*.5)*w*.46)continue;g.fillStyle='#1a1a14';g.beginPath();g.ellipse(x,y,w*.02*(y/h),h*.01*(y/h),0,0,TAU);g.fill()}},
 /* Velvet Lane: Rook's laneway club, red velvet booths and a lamp on every table */
 velvet(g,w,h){g.fillStyle=gfill(g,0,0,0,h,[[0,'#12060c'],[.55,'#2a0c18'],[1,'#0c0408']]);g.fillRect(0,0,w,h);
  for(let k=0;k<7;k++){const x=w*(.06+k*.145);g.fillStyle='rgba(90,20,40,.55)';g.fillRect(x,h*.18,w*.1,h*.36);g.fillStyle='rgba(140,40,70,.35)';g.fillRect(x,h*.18,w*.1,h*.03)}
  for(let k=0;k<5;k++){const x=w*(.12+k*.19),y=h*.3;rglow(g,x,y,w*.08,'rgba(255,190,110,1)',.35);g.fillStyle='#e0c070';gcirc(g,x,y,w*.008)}
  g.fillStyle=gfill(g,0,h*.55,0,h,[[0,'#3a0f1e'],[1,'#12040a']]);g.fillRect(0,h*.55,w,h*.45);
  for(const bx of[.18,.5,.82]){g.fillStyle='#1a0810';g.beginPath();g.ellipse(w*bx,h*.72,w*.08,h*.03,0,0,TAU);g.fill();rglow(g,w*bx,h*.66,w*.05,'rgba(255,200,120,1)',.45);g.fillStyle='#e0c070';g.fillRect(w*bx-w*.004,h*.64,w*.008,h*.07)}
  g.strokeStyle='rgba(224,192,112,.25)';g.lineWidth=Math.max(1,w*.002);g.beginPath();g.moveTo(0,h*.55);g.lineTo(w,h*.55);g.stroke();
  txt(g,'VELVET LANE',w*.5,h*.1,h*.05,'rgba(255,120,170,.75)')},
 /* Brightwater River in a storm: the last bridge behind, the speedboat, Fred's chopper light in the rain */
 riverstorm(g,w,h){g.fillStyle=gfill(g,0,0,0,h*.5,[[0,'#04050b'],[.7,'#10162a'],[1,'#1c2440']]);g.fillRect(0,0,w,h);
  rglow(g,w*.3,h*.42,w*.3,'rgba(201,160,255,1)',.22);skyline(g,w,h,h*.45,26,7,['#0b0f1f','#121830','#0a0d1a'],'rgba(255,214,140,.45)',h*.13);
  g.fillStyle='#090b14';g.fillRect(w*.05,h*.4,w*.5,h*.025);for(let k=0;k<6;k++)g.fillRect(w*(.08+k*.09),h*.42,w*.012,h*.08);
  for(let k=0;k<6;k++){rglow(g,w*(.08+k*.09),h*.405,w*.03,'rgba(255,200,120,1)',.5)}
  g.fillStyle=gfill(g,0,h*.48,0,h,[[0,'#121a30'],[1,'#04060c']]);g.fillRect(0,h*.48,w,h*.52);
  g.strokeStyle='rgba(160,190,255,.12)';g.lineWidth=1.5;for(let k=0;k<40;k++){const y=h*(.5+h2(k,1,9)*.5),x=h2(k,2,9)*w,l=w*(.04+h2(k,3,9)*.08)*(y/h);g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y);g.stroke()}
  const hx=w*.74,hy=h*.12;g.fillStyle='rgba(255,250,215,.09)';g.beginPath();g.moveTo(hx-w*.01,hy+h*.03);g.lineTo(hx+w*.01,hy+h*.03);g.lineTo(hx+w*.16,h*.75);g.lineTo(hx-w*.14,h*.75);g.fill();
  g.fillStyle='#0a0a10';g.beginPath();g.ellipse(hx,hy,w*.045,h*.025,0,0,TAU);g.fill();g.fillRect(hx,hy-h*.004,w*.08,h*.008);g.fillRect(hx-w*.08,hy-h*.04,w*.16,h*.005);rglow(g,hx,hy+h*.02,w*.04,'rgba(255,60,60,1)',.6);
  g.fillStyle='#1a0a10';g.beginPath();g.moveTo(w*.3,h*.8);g.lineTo(w*.75,h*.78);g.lineTo(w*.8,h*.72);g.lineTo(w*.34,h*.74);g.closePath();g.fill();g.fillStyle='#d7263d';g.fillRect(w*.34,h*.74,w*.44,h*.012);
  g.fillStyle='rgba(255,255,255,.25)';for(let k=0;k<10;k++){g.beginPath();g.ellipse(w*(.28-k*.025),h*(.8+k*.004),w*.02,h*.006,0,0,TAU);g.fill()}},
 /* Blackwater cell block, the alarms going */
 cellblock(g,w,h){g.fillStyle=gfill(g,0,0,0,h,[[0,'#0c0d12'],[.6,'#1a1c24'],[1,'#08080c']]);g.fillRect(0,0,w,h);
  const vx=w*.5,vy=h*.42;g.fillStyle='#14161c';g.beginPath();g.moveTo(0,0);g.lineTo(vx-w*.08,vy-h*.08);g.lineTo(vx-w*.08,vy+h*.1);g.lineTo(0,h);g.fill();g.beginPath();g.moveTo(w,0);g.lineTo(vx+w*.08,vy-h*.08);g.lineTo(vx+w*.08,vy+h*.1);g.lineTo(w,h);g.fill();
  g.strokeStyle='rgba(150,160,175,.45)';g.lineWidth=Math.max(2,w*.004);for(let k=0;k<14;k++){const f=k/14,xl=lerp(0,vx-w*.08,f),xr=lerp(w,vx+w*.08,f),t0=lerp(0,vy-h*.08,f),b0=lerp(h,vy+h*.1,f);g.beginPath();g.moveTo(xl,t0+(b0-t0)*.12);g.lineTo(xl,b0-(b0-t0)*.1);g.stroke();g.beginPath();g.moveTo(xr,t0+(b0-t0)*.12);g.lineTo(xr,b0-(b0-t0)*.1);g.stroke()}
  for(let k=0;k<4;k++){const f=.2+k*.2;rglow(g,vx,lerp(h*.02,vy-h*.08,f),w*.09*(1-f*.6),'rgba(255,40,40,1)',.35)}
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,h*.86,w,h*.14)},
 /* the Cape Wren Light at dawn */
 capewren(g,w,h){g.fillStyle=gfill(g,0,0,0,h*.6,[[0,'#24304f'],[.55,'#a76a6a'],[1,'#ffb36b']]);g.fillRect(0,0,w,h);stars(g,w,h,40,.2,77);rglow(g,w*.78,h*.6,w*.25,'rgba(255,200,120,1)',.5);
  g.fillStyle=gfill(g,0,h*.58,0,h,[[0,'#3a4a66'],[1,'#0c1220']]);g.fillRect(0,h*.58,w,h*.42);g.strokeStyle='rgba(255,210,160,.25)';g.lineWidth=1.5;for(let k=0;k<30;k++){const y=h*(.6+h2(k,1,5)*.3),x=h2(k,2,5)*w,l=w*(.03+h2(k,3,5)*.06);g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y);g.stroke()}
  g.fillStyle='#141a14';g.beginPath();g.moveTo(0,h*.62);g.lineTo(w*.3,h*.56);g.lineTo(w*.42,h*.64);g.lineTo(w*.42,h);g.lineTo(0,h);g.fill();
  const tx=w*.2,tw=w*.05;g.fillStyle='#e8e2d6';g.beginPath();g.moveTo(tx-tw*.6,h*.58);g.lineTo(tx-tw*.4,h*.2);g.lineTo(tx+tw*.4,h*.2);g.lineTo(tx+tw*.6,h*.58);g.fill();g.fillStyle='#b23a48';g.fillRect(tx-tw*.5,h*.34,tw,h*.04);g.fillRect(tx-tw*.55,h*.48,tw*1.1,h*.04);
  g.fillStyle='#22262c';g.fillRect(tx-tw*.55,h*.14,tw*1.1,h*.06);rglow(g,tx,h*.17,w*.05,'rgba(255,245,200,1)',.8)},
 /* the Caldor observatory at night: the mountain glowing behind the glass, the drums scratching */
 observatory(g,w,h){g.fillStyle=gfill(g,0,0,0,h,[[0,'#120a10'],[.5,'#2a1416'],[1,'#0c0808']]);g.fillRect(0,0,w,h);stars(g,w,h,30,.25,41);
  const mx=w*.68;g.fillStyle='#1a1010';g.beginPath();g.moveTo(w*.3,h*.62);g.lineTo(mx-w*.06,h*.26);g.lineTo(mx+w*.06,h*.26);g.lineTo(w*1.05,h*.62);g.fill();rglow(g,mx,h*.26,w*.12,'rgba(255,90,30,1)',.8);
  g.strokeStyle='rgba(255,120,40,.7)';g.lineWidth=Math.max(2,w*.004);for(const dx of[-.03,.01,.04]){g.beginPath();g.moveTo(mx+w*dx,h*.27);g.quadraticCurveTo(mx+w*dx*2,h*.45,mx+w*dx*3.2,h*.6);g.stroke()}
  g.fillStyle='rgba(40,30,30,.85)';g.fillRect(0,0,w*.06,h);g.fillRect(w*.94,0,w*.06,h);g.fillRect(0,0,w,h*.05);g.fillRect(w*.47,0,w*.02,h*.62);
  g.fillStyle='#1c1a1c';g.fillRect(0,h*.62,w,h*.38);g.fillStyle='#2a2628';g.fillRect(w*.08,h*.66,w*.84,h*.08);
  for(let k=0;k<4;k++){const x=w*(.12+k*.2),y=h*.67;g.fillStyle='#d8d4cc';g.fillRect(x,y,w*.14,h*.05);g.strokeStyle='#c4381c';g.lineWidth=Math.max(1.5,w*.002);g.beginPath();for(let i=0;i<=40;i++){const xx=x+i/40*w*.14,yy=y+h*.025+Math.sin(i*.9+k)*h*.02*(i/40)*(1+k*.4);i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}
  rglow(g,w*.5,h*.7,w*.3,'rgba(255,80,30,1)',.18);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,h*.86,w,h*.14)}
});
Object.assign(SCENES,{
 tonycall:{set:'penthouse',cast:['Tony'],key:1,rim:'#b46cff',tint:'rgba(60,10,90,.2)',seat:'Tony',keyc:'#d9b3ff',title:['VIPER TOWER','Tony on the phone · the night Silas called'],bokeh:['#c77dff','#ffd27a']},
 rook1:{set:'velvet',cast:['Rook','Dez'],key:1,rim:'#e0c070',tint:'rgba(60,10,30,.2)',keyc:'#ffd9a8',title:['VELVET LANE','Yarrowgate · the laneway club, after midnight'],bokeh:['#ffb35c','#ff5a8a','#e0c070']},
 ledger:{set:'riverstorm',cast:['Fred','Dez','Rusty'],key:-1,rim:'#9fd0ff',tint:'rgba(10,20,60,.22)',rain:1,keyc:'#cfe0ff',title:['BRIGHTWATER RIVER','Past the last bridge · Friday night, in the rain'],bokeh:['#c9a0ff','#ffd27a','#ff3b3b']},
 wharf:{set:'wharf',cast:['Dez','Rusty'],key:-1,rim:'#ffc27a',tint:'rgba(20,30,80,.16)',keyc:'#ffd9a8',title:['THE OLD WHARF','Port Solano · 1 am'],bokeh:['#ffd27a','#c77dff','#ffb35c']},
 tony1:{set:'penthouse',cast:['Tony','Dez'],key:1,rim:'#b46cff',tint:'rgba(60,10,90,.16)',guards:1,seat:'Tony',keyc:'#d9b3ff',title:['VIPER TOWER','Floor 88 · the boss of the Vipers'],bokeh:['#ffd27a','#c77dff','#ffe9b0']},
 wanted:{set:'shop',cast:['Nan','Dez','Fred'],key:-1,rim:'#ffd59a',tint:'rgba(255,190,120,.05)',keyc:'#fff0d6',title:["HALLORAN'S",'Fish & chips on the Old Wharf · dawn'],bokeh:['#ff9a3c','#ffd27a']},
 out:{set:'silverroad',cast:['Fred','Dez','Rusty'],key:1,rim:'#ff5a5a',tint:'rgba(10,20,60,.2)',keyc:'#a9c4ff',title:['SILVER ROAD','Past Kingsmere · heading for the Outback'],bokeh:['#ff3b3b','#3b7bff','#ffd27a']},
 jarrah1:{set:'outback',cast:['Fred','Jarrah','Dez'],key:1,rim:'#fff1c8',tint:'rgba(255,160,80,.06)',dust:1,keyc:'#fff2d6',title:['THE RED SPINE','Silver Road truck stop · midday']},
 hollis:{set:'opal',cast:['Hollis','Dez'],key:-1,rim:'#ffb35c',tint:'rgba(40,15,5,.18)',keyc:'#ffc27a',title:['OPAL HOLLOW',"Hollis's dugout · forty metres down"],bokeh:['#5ad1ff','#ff7ad9','#7dffb0','#ffd166']},
 monty:{set:'cellblock',cast:['Monty','Dez','Rusty'],key:1,rim:'#ff5a5a',tint:'rgba(60,5,10,.18)',keyc:'#ffd0c0',title:['BLACKWATER PRISON','Cell nine · the lights come back'],bokeh:['#ff3b3b','#ffd27a']},
 lightdawn:{set:'capewren',cast:['Mack','Monty','Dez','Rusty'],key:1,rim:'#ffc27a',tint:'rgba(255,160,90,.08)',keyc:'#fff0d6',title:['THE CAPE WREN LIGHT','Wrenhold · dawn'],bokeh:['#ffd27a','#ffb36b']},
 vale:{set:'observatory',cast:['Vale','Dez'],key:1,rim:'#ff7a3c',tint:'rgba(80,20,10,.18)',keyc:'#ffd0b0',title:['CALDOR SPRINGS','The foot of Mount Caldor · ash on the wind'],bokeh:['#ff7a3c','#ffd27a']},
 seismo:{set:'observatory',cast:['Vale'],key:-1,rim:'#ff5a36',tint:'rgba(120,20,10,.22)',keyc:'#ffc0a0',title:['CALDOR OBSERVATORY','Every needle off the scale'],bokeh:['#ff5a36','#ffae5c']},
 blackwater:{set:'railyard',cast:['Fred','Jarrah','Dez'],key:1,rim:'#ffae5c',tint:'rgba(30,15,40,.18)',dust:1,keyc:'#ffd0a0',title:['REDWELL RAIL YARDS','The black truck · midnight'],bokeh:['#ffae5c','#fff2c8']}
});
/* which talks play as cutscenes: mission, the start of its first line, scene */
const CINES=[['Beers Tomorrow',"Monty's phone. Half buried",'wharf'],['Back Door',"So you're Dez.",'tony1'],
 ['Get Out of Town','Every copper in Port Solano','wanted'],['Get Out of Town',"We're out!",'out'],
 ['Road Train',"Tank's dry.",'jarrah1'],['Down the Hole',"Mine's mine again.",'hollis'],["Riders' Reckoning",'Touchdown!','blackwater'],
 ['Family Business','Dez. Silas called','tonycall'],['Cash Cage','(on the radio) I see you','ledger'],['Club Night','Sit down, Dez.','rook1'],
 ['Blackwater','Took your time','monty'],['Hold the Light',"Dawn. We're still here",'lightdawn'],
 ['Buried Reports',"You're Dez? Tilly said",'vale'],['Show the Books',"(on the phone) Dez, it's Vale",'seismo']];
const miss=[];
for(const[mn,start,key]of CINES){const m=MIS.find(q=>q.n===mn);if(!m||typeof m.steps!=='function'){miss.push(mn);continue}const f=m.steps;
 m.steps=function(){const arr=f.apply(this,arguments);if(Array.isArray(arr))for(const s of arr)if(s&&s.k==='talk'&&s.lines&&s.lines[0]&&String(s.lines[0][1]).startsWith(start)){s.cine=key;break}return arr}}
if(miss.length)console.warn('cutscenes: missing missions',miss);
window.ASH_CINES=CINES;
})();
