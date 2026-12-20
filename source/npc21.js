/* npc21: every person in the world uses Eddy's people sprites.
   The sheet only had rows for plain civilians, coppers, gang and guards, so story characters
   (Nan, Fred, Tony, bosses, shopkeepers with names), seated, cowering, diving and torch-carrying
   people still fell back to the old drawn figures. Here they all use the sheet: named characters
   get the civilian sprite recoloured to their own shirt, hair (or hat) and skin, suits use the
   guard row and torch coppers the copper row. */
(function(){
if(typeof drawPed!=='function'||typeof EIM==='undefined')return;
const N21={base:null,cls:null,ref:null,cache:new Map(),fail:false};
const hex=c=>{if(typeof c!=='string')return null;let m=c.trim();if(m[0]!=='#')return null;m=m.slice(1);if(m.length===3)m=m.split('').map(x=>x+x).join('');if(m.length!==6)return null;const v=parseInt(m,16);return isNaN(v)?null:[v>>16&255,v>>8&255,v&255]};
function hls(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,l,s]}
/* classify the second civilian row (red shirt, grey hair, navy jeans): 1 shirt, 2 hair, 3 skin, 4 pants */
function init(){if(N21.base||N21.fail)return!!N21.base;const im=EIM.people;if(!im||!im.complete||!im.naturalWidth)return false;
 try{const cv=document.createElement('canvas');cv.width=420;cv.height=70;const g=cv.getContext('2d');g.drawImage(im,0,70,420,70,0,0,420,70);const d=g.getImageData(0,0,420,70);
  const n=420*70,cl=new Uint8Array(n),lum=new Float32Array(n),sum=[0,0,0,0,0],cnt=[0,0,0,0,0];
  for(let i=0;i<n;i++){const r=d.data[i*4],gg=d.data[i*4+1],b=d.data[i*4+2],a=d.data[i*4+3];lum[i]=.3*r+.59*gg+.11*b;if(a<30)continue;const[h,l,s]=hls(r,gg,b);let c=0;
   if(s>.4&&(h>330||h<12)&&l>.2)c=1;else if(h>=20&&h<=48&&s>.3&&l>.35)c=3;else if((s<.12&&l>.45)||(h>=200&&h<=250&&l>.45))c=2;else if(h>=200&&h<=240&&l<.35&&l>.06)c=4;
   cl[i]=c;if(c){sum[c]+=lum[i];cnt[c]++}}
  N21.ref=sum.map((s,i)=>cnt[i]?s/cnt[i]:128);N21.cls=cl;N21.lum=lum;N21.base=d;return true}catch(e){N21.fail=true;return false}}
function recol(p){const shirt=hex(p.shirt)||[200,60,70],skin=hex(p.skin)||[224,172,105],pants=hex(p.pants)||[44,68,102];
 let hair=hex(p.hat)||(p.hs==='bald'?skin:hex(p.hair))||[60,40,25];
 const k=shirt+'|'+hair+'|'+skin+'|'+pants;let c=N21.cache.get(k);if(c)return c;if(!init())return null;
 const cv=document.createElement('canvas');cv.width=420;cv.height=70;const g=cv.getContext('2d'),o=g.createImageData(420,70),src=N21.base.data,dst=o.data,T=[null,shirt,hair,skin,pants];
 for(let i=0;i<420*70;i++){const j=i*4,c2=N21.cls[i];if(!c2){dst[j]=src[j];dst[j+1]=src[j+1];dst[j+2]=src[j+2];dst[j+3]=src[j+3];continue}
  const t=T[c2],f=Math.min(1.7,N21.lum[i]/N21.ref[c2]),tl=.3*t[0]+.59*t[1]+.11*t[2],lift=tl<40?(40-tl)*.5*(f-.8):0;
  dst[j]=Math.max(0,Math.min(255,t[0]*f+lift));dst[j+1]=Math.max(0,Math.min(255,t[1]*f+lift));dst[j+2]=Math.max(0,Math.min(255,t[2]*f+lift));dst[j+3]=src[j+3]}
 g.putImageData(o,0,0);c={cv,y:0};N21.cache.set(k,c);if(N21.cache.size>60)N21.cache.delete(N21.cache.keys().next().value);return c}
window.N21=N21;
const _dp=drawPed;
drawPed=function(p,pl){const im=EIM.people;
 if(!p||!im||pl||p.dog||(typeof VEGG!=='undefined'&&VEGG.charles&&p===VEGG.charles)||(typeof RUSTY!=='undefined'&&p===RUSTY))return _dp.apply(this,arguments);
 const story=!!(p.name||p.fred||p.boss||p.kname||p.seated||p.look);
 const plain=!story&&!p.torch&&p.st!=='cower'&&p.st!=='dodge';if(plain)return _dp.apply(this,arguments);/* Eddy's own code already draws these */
 const R=typeof EPROW!=='undefined'?EPROW:{};let src=null;
 if(p.cop||p.torch)src={cv:im,y:(R.cop??3)*70};else if(p.guard||p.suit)src={cv:im,y:(R.guard??5)*70};
 else if(p.gang&&!p.name&&!p.boss)src={cv:im,y:(R.gang??4)*70};
 else src=recol(p)||{cv:im,y:(R['civ'+(1+(((p.x*3+p.y*5)|0)>>>0)%3)]??0)*70};
 if(p.torch&&typeof drawTorch==='function')drawTorch(p);
 const down=p.st==='down',lie=p.st==='dodge'&&(p.dive>0||p.lie>0),spd=Math.hypot(p.vx||0,p.vy||0),cower=p.st==='cower';
 const col=down||lie?5:spd>2?1+(Math.floor((p.ph||0)*.9)%4+4)%4:0,bs=(p.boss?1.35:p.kid?.7:1)*(cower?.86:1),S=44*bs;
 ctx.save();ctx.translate(p.x,p.y);if(down)ctx.globalAlpha=clamp(p.fade,0,1);
 ctx.save();ctx.rotate((p.a||0)+Math.PI/2);
 if(p.seated){ctx.fillStyle='#4a1d66';rrect(ctx,-13,2,26,12,5);ctx.fill();ctx.fillStyle='#6b2c91';rrect(ctx,-10,-6,20,16,5);ctx.fill()}
 if(cower)ctx.translate(Math.sin(GT*31+(p.ph||0))*.7,0);
 ctx.drawImage(src.cv,col*70,src.y,70,70,-S/2,-S/2,S,S);
 if(p.flash>0){ctx.globalAlpha=.5;ctx.globalCompositeOperation='lighter';ctx.drawImage(src.cv,col*70,src.y,70,70,-S/2,-S/2,S,S)}
 ctx.restore();
 if(down&&p.t>0){for(let k=0;k<3;k++){const a=GT*4+k*TAU/3;star(Math.cos(a)*8,-14+Math.sin(a)*3,2.6,'#ffc93c',true)}}
 ctx.restore();
 if(p.st==='phone'){ctx.strokeStyle='rgba(159,208,255,.85)';ctx.lineWidth=1.5;for(let k=1;k<=2;k++){ctx.beginPath();ctx.arc(p.x,p.y-12,k*4+((GT*4)%1)*2,-2.4,-.7);ctx.stroke()}}
 if(!down&&p.alarm>0&&typeof alarmMark==='function')alarmMark(p);
 if(down)return;
 if(p.boss){label(p.name,p.x,p.y-26,11,'#ffd166')}if(p.shopkeep&&p.kname)label(p.kname,p.x,p.y-24,11,'#cfe3a0');
 if(p.npc&&!p.fred&&!p.guard&&!p.seated&&!p.shopkeep&&!p.torch){label('!',p.x,p.y-22,12,'#ffc93c')}if(p.fred&&state==='play'){label('FRED',p.x,p.y-20,8,'#ffb3c7')}};
})();
