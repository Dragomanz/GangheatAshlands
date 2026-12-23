/* draws the two street light pictures used far away: node mkpng.js (needs playwright). Writes lamp_pole.png and lamp_head.png */
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage();const r=await p.evaluate(()=>{const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g);return c.toDataURL('image/png')};
 const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
 return[mk(64,20,g=>{g.fillStyle='#3d434c';g.fillRect(0,1,64,18);g.fillStyle='#8b939e';g.fillRect(0,6,64,8)}),
 mk(112,40,g=>{g.scale(4,4);g.fillStyle='#3d434c';g.fillRect(0,3.4,17,3.2);g.fillStyle='#8b939e';g.fillRect(0,4.4,17,1.3);g.fillStyle='#2f343c';rr(g,12,.4,15,9.2,3.2);g.fillStyle='#cfd8de';rr(g,15,2.2,10,5.6,2.2)})]});
 fs.writeFileSync(__dirname+'/lamp_pole.png',Buffer.from(r[0].split(',')[1],'base64'));fs.writeFileSync(__dirname+'/lamp_head.png',Buffer.from(r[1].split(',')[1],'base64'));await b.close()})();
