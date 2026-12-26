/* ---------- heads, front on with a slight turn to the right, the way the cast has always been drawn. 0,0 middle of the head, crown -231, chin +231 ---------- */
(function(){'use strict';
const A=ART,{hx,cl,lp,ss,mx,css,lift,rng,cv,spline,path,brush,contour,blob}=A,PI=Math.PI,TAU=PI*2;
const INK=A.INK=[27,20,18];
const FX=A.FX=18;/* how far the features sit towards the side they look to */
A.HW=f=>181*(f.jaw||1);
/* outline: far side first (right), chin, near side, crown. n: share of half width, y */
const MALE=[[0,-234],[.33,-231],[.62,-215],[.85,-178],[.965,-122],[1,-64],[.995,-28],[.985,10],[.965,46],[.925,88],[.86,126],[.755,160],[.60,192],[.42,219],[.28,233],[.20,237],[0,238]];
const FEM=[[0,-234],[.33,-231],[.62,-215],[.85,-178],[.965,-122],[1,-64],[.99,-28],[.978,8],[.952,44],[.90,82],[.81,118],[.672,154],[.49,188],[.305,216],[.155,231],[0,235]];
A.headPts=f=>{const hw=A.HW(f),B=f.fem?FEM:MALE,ch=f.chin||0,fat=f.fat||0,sq=f.square||0,tw=y=>y>0?9*cl(y/236):0,P=[],pt=([n,y],sd)=>{let w=n;if(y>60&&y<215)w+=fat*.07*Math.sin((y-60)/155*PI)+sq*.05*Math.sin(cl((y-70)/145)*PI);const y2=y>90?y+ch*(y-90)/146:y;return[sd*hw*w*(sd>0?.975:1)+tw(y2),y2]};for(const q of B)P.push(pt(q,1));for(const q of B.slice(1,-1).reverse())P.push(pt(q,-1));return P};
A.earPts=(f,sd)=>{const hw=A.HW(f),x=sd*hw*.985-(sd<0?0:4),w=sd<0?1:.66;return[[x+sd*-8*w,-44],[x+sd*16*w,-52],[x+sd*38*w,-34],[x+sd*42*w,0],[x+sd*36*w,36],[x+sd*20*w,68],[x+sd*2*w,78],[x-sd*14,60],[x-sd*14,-20]]};
/* eyes in the old shape: a lens under a heavy lid */
A.eyes=f=>{const m=f.fem?1:0,s=f.eyeS||1,y=-14+(f.eyeY||0),h=(f.eyeH||1)*(m?1.06:1),tl=f.eyeT===undefined?(m?5:3):f.eyeT,nr=-52+(f.eyeG||0),fr=91-(f.eyeG||0),a=46*s,b=40*s;
 return[{I:[nr+a,y+1],O:[nr-a,y+2-tl],u:[[nr-a*.52,y-18*h-tl*.6],[nr,y-25*h],[nr+a*.52,y-18*h]],l:[[nr+a*.5,y+12*h],[nr,y+16*h],[nr-a*.5,y+12*h]],c:[nr,y-1],r:21*s,rx:21*s,d:1,w:a*2},{I:[fr-b,y+1],O:[fr+b,y+1-tl],u:[[fr+b*.52,y-18*h-tl*.6],[fr,y-25*h],[fr-b*.52,y-18*h]],l:[[fr-b*.5,y+12*h],[fr,y+16*h],[fr+b*.5,y+12*h]],c:[fr,y-1],r:21*s,rx:19.4*s,d:-1,w:b*2}]};
const SK=A.SK=f=>{const s=hx(f.skin),d=(s[0]+s[1]+s[2])/765,dk=d<.45;return{s,d,dk,rose:mx(s,dk?'#b03c30':'#eb5a64',.42),shade:mx(s,dk?'#2a0f12':'#6a2a22',dk?.36:.31),deep:mx(s,'#2c0b12',.72),dark:mx(s,'#4a1a18',.36),lite:mx(s,dk?'#ffcf96':'#fff6dc',dk?.26:.42),ink:mx(s,INK,.93)}};
const hwOf=f=>A.HW(f),FN={l:-9,w:.86};
/* shadow and light shapes, laid down by hand. k -1: lamp on the left, shade on the right */
const shapes=(f,k)=>{const m=f.fem?1:0,o=f.old||0,hw=hwOf(f),nl=(f.nose||(f.fem?FN:{})).l||0,S=[],L=[],R=k<0?1:-1,H=x=>FX*.8+R*hw*x;/* H: across the face towards the shade */
 S.push([[[H(.30),-250],[H(.44),-196],[H(.54),-140],[H(.55),-96],[H(.60),-58],[H(.61),-22],[H(.63),20],[H(.57),62],[H(.47),104],[H(.40),146],[H(.30),188],[H(.14),250],[H(1.5),260],[H(1.5),-250]],1]);
 /* light bounced back into the shade side */L.push([[[H(.74),14],[H(.90),0],[H(.92),50],[H(.80),92],[H(.68),84]],.20]);
 /* eye sockets */for(const[x,w]of[[-52,64],[91,56]])S.push([[[x-w,-34],[x-w*.7,-66],[x,-74],[x+w*.7,-64],[x+w*.95,-34],[x+w*.6,-8],[x+w*.8,4],[x,8],[x-w*.8,4],[x-w*.7,-14]],.46]);
 /* nose: one crisp wedge */{const n=FX*1.3,t=nl;S.push([[[n+R*2,-34],[n+R*11,-8],[n+R*22,24],[n+R*30,50+t],[n+R*28,70+t],[n+R*15,84+t],[n-R*2,89+t],[n+R*4,64+t],[n+R*2,16]],1]);S.push([[[n+R*16,82+t],[n+R*40,70+t],[n+R*50,84+t],[n+R*34,103+t],[n+R*6,103+t]],.50]);L.push([[[n-R*4,-26],[n-R*1,0],[n+R*1,38],[n-R*2,62+t],[n-R*9,64+t],[n-R*10,36],[n-R*9,0]],.50])}
 /* under the lip, under the jaw */S.push([[[-26+FX,186],[FX,192],[FX+34,188],[FX+42,198],[FX+4,208],[FX-34,199]],.75]);S.push([[[-hw*1.2,120],[-hw*.80,150],[-hw*.45,196],[0,212],[hw*.45,198],[hw*.82,150],[hw*1.2,120],[hw*1.2,260],[-hw*1.2,260]],.42]);
 /* cheekbone hollow */const g=f.gaunt===undefined?(m?0:.30):f.gaunt;if(g)for(const sd of[-1,1])S.push([[[sd*hw*1.0,34],[sd*hw*.82,66],[sd*hw*.60+FX*.4,96],[sd*hw*.50+FX*.4,136],[sd*hw*.66,150],[sd*hw*.86,126],[sd*hw*1.02,90]],g]);
 L.push([[[H(-.50),-112],[H(-.22),-121],[H(.10),-118],[H(.16),-108],[H(-.06),-106],[H(-.36),-101]],.22]);L.push([[[H(-.84),30],[H(-.66),20],[H(-.46),24],[H(-.36),34],[H(-.54),40],[H(-.74),44]],m?.16:.12]);L.push([[[FX-R*26,206],[FX-R*8,202],[FX+R*4,212],[FX-R*8,222],[FX-R*24,220]],.40]);
 return{S,L}};
const hatch=A.hatch=(g,p,n,len,an,w,col,al,seed=3)=>{const R=rng(seed),s=spline(p,10);for(let i=0;i<n;i++){const q=s[((i+.2+R()*.6)/n*(s.length-1))|0],l=len*(.55+R()*.7),a=an+(R()-.5)*.16;brush(g,[[q[0]-Math.cos(a)*l*.35,q[1]-Math.sin(a)*l*.35],[q[0]+Math.cos(a)*l*.2,q[1]+Math.sin(a)*l*.2+1],[q[0]+Math.cos(a)*l*.65,q[1]+Math.sin(a)*l*.65]],w*(.7+R()*.6),col,{al,a:.1,b:.8,n:3})}};
A.paintEars=(g,f)=>{const c=SK(f);for(const sd of[1,-1]){const E=A.earPts(f,sd),e=path(E),hw=hwOf(f),x=sd*hw*.985-(sd<0?0:4),w=sd<0?1:.66;g.fillStyle=css(mx(c.s,c.rose,.22));g.fill(e);g.save();g.clip(e);g.fillStyle=css(c.shade,.9);g.fill(path([[x+sd*4*w,-20],[x+sd*20*w,-28],[x+sd*28*w,-10],[x+sd*24*w,22],[x+sd*10*w,42],[x-sd*4,34],[x-sd*10,0]]));g.restore();brush(g,[[x+sd*2*w,-30],[x+sd*20*w,-37],[x+sd*30*w,-18],[x+sd*29*w,14],[x+sd*18*w,46]],6,c.ink,{al:.85});brush(g,[[x+sd*6*w,-8],[x+sd*16*w,6],[x+sd*8*w,24]],5.5,c.ink,{al:.85})}};
A.paintHead=(g,f)=>{const c=SK(f),P=A.headPts(f),hp=path(P),m=f.fem?1:0,o=f.old||0,R=rng(f.seed||3),hw=hwOf(f);g.fillStyle=css(c.s);g.fill(hp);g.save();g.clip(hp);
 /* a little warmth in the middle of the face */blob(g,FX*1.3+4,64,46,34,c.rose,.40);for(const sd of[-1,1])blob(g,sd*hw*.52+FX,66,62,38,c.rose,m?.26:.24);blob(g,FX,-150,150,56,c.lite,.14);
 /* rosy cheeks */if(m||f.blush){for(const sd of[-1,1]){g.fillStyle=css(c.dk?'#c23a40':'#f0606e',c.dk?.26:.30);g.beginPath();g.ellipse(sd*hw*.52+FX,70,47,25,sd*-.10,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,'+(c.dk?.10:.20)+')';g.beginPath();g.ellipse(sd*hw*.52+FX-6,62,20,6,sd*-.14,0,TAU);g.fill()}}
 if(f.tired){for(const x of[-52,91])blob(g,x,12,44,13,mx(c.dark,'#5a3468',.4),.5*f.tired)}
 if(f.freckles)for(let i=0;i<40;i++){const x=FX+(R()-.5)*hw*1.4,y=34+R()*44;g.fillStyle=css(mx(c.s,'#8a3a1a',.6),.55);g.beginPath();g.arc(x,y,2.2+R()*1.6,0,TAU);g.fill()}
 g.restore();return{P,hp,c}};
A.toneHead=(lit,f,k,q,B,hp,c,li)=>{const{S,L}=shapes(f,k),kc=hx(li.keyc||'#fff0d8');const mk=(arr,col,op,crisp,soft)=>{const s=A.layer(q,B,g=>{g.fillStyle=css(col);for(const[p,a]of arr){g.globalAlpha=a;g.fill(path(p,true,true,6))}});const g=lit.getContext('2d');g.save();g.setTransform(q,0,0,q,B.x*q,B.y*q);g.clip(hp);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation=op;const z=A.soft(s.c,10*q);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.globalAlpha=soft;g.drawImage(z,0,0,lit.width,lit.height);g.globalAlpha=crisp;g.drawImage(s.c,0,0);g.restore()};
 const am=hx(li.amb||'#80688c'),sh=mx(c.shade,am,.10).map((v,i)=>Math.min(255,v/Math.max(1,c.s[i])*255));mk(S,sh,'multiply',.80,.22);const hi=c.lite.map((v,i)=>Math.max(0,v-c.s[i])*kc[i]/255*1.2);mk(L,hi,'lighter',.62,.30)};
/* ink on the face that does not move */
A.inkFace=(g,f,k,c)=>{const m=f.fem?1:0,o=f.old||0,ns=f.nose||(m?FN:{}),nl=ns.l||0,nw=ns.w||1,I=c.ink,R=k<0?1:-1,n=FX*1.3,hw=hwOf(f),ln=(p,w,a,e)=>{if(a>.03)brush(g,p,w,I,Object.assign({al:Math.min(1,a),a:.3,b:.35},e||{}))};
 /* nose: the long line down one side, and the wings underneath */
 ln([[n+R*7,-20],[n+R*15,2],[n+R*25,30],[n+R*28,54+nl],[n+R*20,76+nl]],m?8:9.4,1,{a:.45,b:.18,min:.12});
 ln([[n-R*26*nw,68+nl],[n-R*21*nw,80+nl],[n-R*9,83+nl],[n+R*1,87+nl],[n+R*11,84+nl],[n+R*20*nw,78+nl],[n+R*25*nw,68+nl]],m?7:8.4,1,{a:.16,b:.16,min:.3});if(!m)ln([[n-R*31*nw,52+nl],[n-R*33*nw,64+nl],[n-R*26*nw,74+nl]],4.6,.40);
 if(ns.hump)ln([[n-R*5,-8],[n-R*8,8],[n-R*4,22]],5,.4*ns.hump);
 ln([[FX-6,106],[FX-7,122]],4,.26);ln([[FX+12,106],[FX+13,122]],4,.26);
 /* under the eyes */const br=mx(c.s,c.ink,.62);for(const[x,w]of[[-52,30],[91,26]])brush(g,[[x-w,20],[x,28],[x+w,20]],4.6,br,{al:.55+(f.tired||0)*.4+o*.2,a:.4,b:.4});
 const q=Math.max(0,o-.1)/.9;if(q>0){/* the years */
  ln([[-66+FX,-138],[FX-6,-150],[66+FX,-140]],5,.62*q);ln([[-52+FX,-116],[FX-4,-126],[54+FX,-117]],4.6,.55*q);
  ln([[-108,-28],[-124,-36],[-138,-46]],5,.62*q);ln([[-108,-12],[-126,-10],[-140,-4]],5,.62*q);ln([[142,-28],[152,-36],[162,-44]],4.6,.55*q);ln([[142,-12],[154,-9],[163,-4]],4.6,.5*q);
  ln([[FX-46,78],[FX-70,104],[FX-80,136],[FX-78,172]],6,.66*q,{a:.5,b:.5});ln([[FX+50,78],[FX+72,104],[FX+80,136],[FX+77,170]],5.6,.60*q,{a:.5,b:.5});ln([[-80,40],[-50,46],[-18,38]],4,.36*q);ln([[62,40],[92,46],[116,40]],4,.32*q)}
 if(f.gaunt)for(const sd of[-1,1])ln([[sd*hw*.86,60],[sd*hw*.66,86],[sd*hw*.56,124]],5,.4*f.gaunt+.12);
 if(!m&&f.frown!==0){ln([[FX-7,-76],[FX-10,-60],[FX-5,-46]],4.4,.40+(f.frown||0))}
 /* chin */ln([[FX-24,212],[FX,220],[FX+24,212]],5,.5,{a:.4,b:.4});if(f.dimple)ln([[FX,214],[FX+2,228]],5,.6);
 if(f.scar){const s=[[-90,-142],[-70,-84],[-40,-6]],t=[[-36,14],[-32,28],[-29,44]];for(const p of[s,t]){brush(g,p,11.5,mx(c.s,'#ffdccf',.72),{a:.10,b:.4,min:.25});brush(g,p.map(z=>[z[0]+4,z[1]]),3,mx(c.s,'#7a2a28',.70),{al:.8,a:.1,b:.3})}for(const[x,y]of[[-85,-122],[-74,-94],[-62,-62]])brush(g,[[x-12,y+4],[x+1,y],[x+13,y-3]],4.2,mx(c.s,'#7a2a28',.75),{al:.85,a:.3,b:.3})}
 if(f.mole){g.fillStyle=css(c.deep);g.beginPath();g.arc(f.mole[0],f.mole[1],5,0,TAU);g.fill()}if(f.postink)f.postink(g,c)};
/* a day's beard: flat tint with a crisp edge and a scatter of dots */
A.beardZone=f=>{const hw=hwOf(f);return[[-hw*1.02,10],[-hw*.90,34],[-hw*.70,74],[-hw*.46,100],[-hw*.26+FX,112],[FX,106],[hw*.26+FX,112],[hw*.48,100],[hw*.72,74],[hw*.90,34],[hw*1.02,10],[hw*1.1,150],[hw*.5,250],[-hw*.5,250],[-hw*1.1,150]]};
A.stubble=(g,f,c,hp,q,B,amt)=>{const R=rng(17),bc=mx(f.beardc||f.hair||'#2a1c14',c.s,.05),z=A.beardZone(f),P=path(z),hw=hwOf(f);g.save();g.clip(hp);g.save();g.clip(P);g.fillStyle=css(mx(bc,c.s,.45),.40*Math.min(1.5,amt));g.fillRect(-300,0,600,300);const M=cv(420,280),mg=M.getContext('2d',{willReadFrequently:true});mg.translate(210,0);mg.fill(P);const d=mg.getImageData(0,0,420,280).data;for(let i=0;i<amt*1150;i++){const x=(R()-.5)*2*hw,y=24+R()*220,p=((y|0)*420+((x+210)|0))*4+3;if(!d[p])continue;const r=.9+R()*.9;g.fillStyle=css(mx(bc,INK,.4),.30+R()*.40);g.beginPath();g.ellipse(x,y,r*.85,r*1.35,(R()-.5)*.8,0,TAU);g.fill()}g.restore();g.restore()};
A.headRel=()=>[];
})();
