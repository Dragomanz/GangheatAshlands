/* ================= Final map pass (biome10): an Australian look with smooth biome edges =================
   One colour field covers the whole land, built once at load on a 128 px grid from the distance to the coast
   and how much rain each region gets, the way Australia works: a red centre, ochre and golden grass around it,
   savanna in the tropical north, a pale limestone plain along the Bight, and green country only near the
   east, south east and south west coasts. Forests, farms and vineyards fade into it instead of stopping at a line.
   The game's own terrain bits (TERR) are not touched, so roads, missions, traffic and driving work as before.
   Paint only: tiles and the maps change, nothing per frame. */
const BIO_S=192,BIO_W=Math.ceil(WW/BIO_S),BIO_H=Math.ceil(WH/BIO_S),BIO_A=new Float32Array(BIO_W*BIO_H),BIO_F=new Float32Array(BIO_W*BIO_H),BIO_N=new Float32Array(BIO_W*BIO_H);
let BIO_CV=null,BIO_GM=null,BIO_RM=null,BIO_OK=false;
const bioSS=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const bioHex=c=>{const v=parseInt(c.slice(1),16);return[v>>16,v>>8&255,v&255]};
const bioMix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
/* wet to dry: lush green, pasture, olive, golden grass, ochre, burnt orange, red sand, deep red */
const BIO_RAMP=[[0,'#4f8c40'],[.16,'#679a46'],[.3,'#8e9f4f'],[.42,'#b3a15b'],[.54,'#c48d4c'],[.66,'#c57340'],[.8,'#b95a31'],[.92,'#a94a2a'],[1,'#9b4127']].map(([a,c])=>[a,bioHex(c)]);
function bioRamp(a){const R=BIO_RAMP;if(a<=0)return R[0][1].slice();for(let i=1;i<R.length;i++)if(a<=R[i][0]){const t=(a-R[i-1][0])/(R[i][0]-R[i-1][0]);return bioMix(R[i-1][1],R[i][1],t*t*(3-2*t))}return R[R.length-1][1].slice()}
function bioAt(arr,x,y){let fx=x/BIO_S-.5,fy=y/BIO_S-.5;if(fx<0)fx=0;else if(fx>BIO_W-1.001)fx=BIO_W-1.001;if(fy<0)fy=0;else if(fy>BIO_H-1.001)fy=BIO_H-1.001;
 const i=fx|0,j=fy|0,u=fx-i,v=fy-j,o=j*BIO_W+i,a=arr[o],b=arr[o+1],c=arr[o+BIO_W],d=arr[o+BIO_W+1];
 return (a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v}
/* how dry the ground is (0 lush .. 1 red desert), and how thick the bush is (0..1) */
function bioA(x,y){return BIO_OK?bioAt(BIO_A,x,y):.3}
function bioF(x,y){return BIO_OK?bioAt(BIO_F,x,y):0}
function bioNorth(x,y){return BIO_OK?bioAt(BIO_N,x,y):0}
(function bioBuild(){try{
 const W=BIO_W,H=BIO_H,N=W*H,S=BIO_S,land=new Uint8Array(N),fr=new Float32Array(N),fm=new Float32Array(N),vn=new Float32Array(N),ts=new Float32Array(N),D=new Float32Array(N);
 /* how much of each cell is land, forest, farm, vineyard and old outback scrub */
 const k=S/MS;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){let l=0,f=0,m=0,v=0,t=0,c=0;for(let b=1;b<k;b+=3)for(let a=1;a<k;a+=3){const T=tAt(i*S+a*MS,j*S+b*MS);c++;if(T&1)l++;if(T&16)f++;if(T&32)m++;if(T&1024)v++;if(T&2048)t++}
  const o=j*W+i;land[o]=l*2>c?1:0;fr[o]=f/c;fm[o]=m/c;vn[o]=v/c;ts[o]=t/c;D[o]=land[o]?1e6:0}
 /* distance to the sea, in cells */
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const o=j*W+i;let v=D[o];if(i>0)v=Math.min(v,D[o-1]+1);if(j>0){v=Math.min(v,D[o-W]+1);if(i>0)v=Math.min(v,D[o-W-1]+1.414);if(i<W-1)v=Math.min(v,D[o-W+1]+1.414)}D[o]=v}
 for(let j=H-1;j>=0;j--)for(let i=W-1;i>=0;i--){const o=j*W+i;let v=D[o];if(i<W-1)v=Math.min(v,D[o+1]+1);if(j<H-1){v=Math.min(v,D[o+W]+1);if(i<W-1)v=Math.min(v,D[o+W+1]+1.414);if(i>0)v=Math.min(v,D[o+W-1]+1.414)}D[o]=v}
 /* soften the old hard-edged patches: box blur, a few passes, so they fade out over about a kilometre */
 const blur=(src,r,passes)=>{const a=Float32Array.from(src),b=new Float32Array(N),n=2*r+1,L=Math.max(W,H),line=new Float32Array(L+2*r);
  const run=(get,set,len)=>{for(let q=0;q<len+2*r;q++)line[q]=get(Math.min(len-1,Math.max(0,q-r)));let s=0;for(let q=0;q<n;q++)s+=line[q];for(let q=0;q<len;q++){set(q,s/n);s+=line[q+n]-line[q]}};
  for(let p=0;p<passes;p++){for(let j=0;j<H;j++){const o=j*W;run(i=>a[o+i],(i,v)=>{b[o+i]=v},W)}for(let i=0;i<W;i++)run(j=>b[j*W+i],(j,v)=>{a[j*W+i]=v},H)}return a};
 const frB=blur(fr,2,2),fmB=blur(fm,2,2),vnB=blur(vn,2,2),tsB=blur(ts,4,2),frW=blur(fr,5,2),fmW=blur(fm,5,2);
 const G=(x,y)=>Math.exp(-(x*x+y*y));
 /* how far inland the rain reaches at points round the coast, in blueprint units: wet in the east, south east and south west,
    a dry west coast and Bight where the red country meets the sea */
 const BIO_RAIN=[[45,32,6],[85,16,7],[112,30,6],[130,22,10],[150,55,15],[162,75,17],[168,100,16],[152,118,13],[125,118,8],[100,108,4],[70,104,2],[45,106,2.4],[22,102,6],[14,84,1.6],[16,64,1.2],[26,46,2.4],[95,70,5]];
 const cFarmW=bioHex('#7eac54'),cFarmD=bioHex('#c9b46a'),cForW=bioHex('#3d6e36'),cForD=bioHex('#5f7a3c'),cVine=bioHex('#6f9446'),cSav=bioHex('#b2a85e'),cNull=bioHex('#bfb38c'),cPil=bioHex('#9d4b2c'),cMang=bioHex('#3f6b40'),cOch=bioHex('#c79a55'),cIron=bioHex('#8a3820');
 const col=new Uint8ClampedArray(N*4),LUT=new Float32Array(257*3);for(let q=0;q<=256;q++){const c=bioRamp(q/256);LUT[q*3]=c[0];LUT[q*3+1]=c[1];LUT[q*3+2]=c[2]}
 const RN=BIO_RAIN.length,RU=BIO_RAIN.map(r=>r[0]),RV=BIO_RAIN.map(r=>r[1]),RK=BIO_RAIN.map(r=>r[2]);
 let r=0,gg=0,bb=0;const mix=(c,t)=>{if(t<=0)return;r+=(c[0]-r)*t;gg+=(c[1]-gg)*t;bb+=(c[2]-bb)*t};
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const o=j*W+i;
  /* sea cells that touch no land need no colour */
  if(!land[o]&&!(i>0&&land[o-1])&&!(i<W-1&&land[o+1])&&!(j>0&&land[o-W])&&!(j<H-1&&land[o+W]))continue;
  const x=(i+.5)*S,y=(j+.5)*S,u=x/300,v=y/300,d=D[o]*S/300;
  /* how far inland the rain reaches, in blueprint units (100 m each before the cities are magnified) */
  let kr=0,kw=0;for(let q=0;q<RN;q++){const du=u-RU[q],dv=v-RV[q],w=1/(du*du+dv*dv+30);kr+=RK[q]*w;kw+=w}kr=Math.max(1.6,kr/kw);
  /* a broad band of golden grass and ochre scrub between the green coast and the red heart */
  let a=Math.pow(Math.min(1,d/(2.6*kr)),.8);
  /* the heart of the continent is the reddest, with a slow wander so no line is straight */
  a+=.16*G((u-90)/48,(v-70)/30)+.12*tsB[o]-.55*frW[o]-.35*fmW[o]-.3*vnB[o];
  a+=(fbm(u/20,v/20,401)-.5)*.42+(vnoise(u/6,v/6,402)-.5)*.14;
  /* the dry west coast and the Bight stay dry right to the beach */
  a=Math.max(a,.5*G((u-15)/9,(v-66)/22),.46*G((u-68)/30,(v-103)/6));
  a=Math.max(0,Math.min(1,a));BIO_A[o]=a;
  const north=bioSS(44,20,v)*(1-bioSS(130,150,u)*.5);BIO_N[o]=north;
  const q=Math.round(a*256)*3;r=LUT[q];gg=LUT[q+1];bb=LUT[q+2];
  /* tropical north: savanna gold with a green tinge in the middle band */
  if(north>0)mix(cSav,.5*north*bioSS(.18,.36,a)*(1-bioSS(.7,.88,a)));
  /* the desert is not one red: ochre spinifex country in some places, dark iron-red sand in others */
  if(a>.6){const hv=fbm(u/13,v/13,405),dr=bioSS(.6,.85,a);mix(cOch,.38*dr*bioSS(.52,.75,hv));mix(cIron,.32*dr*bioSS(.52,.75,1-hv))}
  /* the Bight: a pale, treeless limestone plain with grey saltbush */
  mix(cNull,.62*G((u-66)/28,(v-102)/7.5)*bioSS(.25,.45,a));
  /* the north west: iron-red rock country right down to the sea */
  mix(cPil,.35*G((u-20)/11,(v-64)/16)*bioSS(.35,.6,a));
  /* mangroves along the tropical shore */
  if(d<1.6&&north>0)mix(cMang,.45*north*bioSS(1.6,.3,d));
  /* farms, vineyards and forests fade in over a few hundred metres, with ragged noisy edges */
  const nz=(vnoise(u/2.2,v/2.2,403)*.65+vnoise(u/1.05,v/1.05,406)*.35-.5)*.5;
  const mF=bioSS(.2,.75,fmB[o]+nz),mV=bioSS(.2,.75,vnB[o]+nz),mT=bioSS(.15,.7,frB[o]+nz*.8);
  if(mF>0){const t=bioSS(.18,.6,a);mix([cFarmW[0]+(cFarmD[0]-cFarmW[0])*t,cFarmW[1]+(cFarmD[1]-cFarmW[1])*t,cFarmW[2]+(cFarmD[2]-cFarmW[2])*t],.85*mF)}
  mix(cVine,.8*mV);
  if(mT>0){const t=bioSS(.25,.65,a);mix([cForW[0]+(cForD[0]-cForW[0])*t,cForW[1]+(cForD[1]-cForW[1])*t,cForW[2]+(cForD[2]-cForW[2])*t],.9*mT)}
  BIO_F[o]=Math.max(0,Math.min(1,(frB[o]-.04)*1.5+nz*.6*bioSS(0,.25,frB[o])));
  /* a little brightness wander so wide plains are never one flat colour */
  const lt=1+(vnoise(u/3.2,v/3.2,404)-.5)*.16;
  col[o*4]=r*lt;col[o*4+1]=gg*lt;col[o*4+2]=bb*lt;col[o*4+3]=land[o]?255:0}
 /* carry the land colour a little way out to sea, so smoothing never pulls blue into the beach */
 for(let pass=0;pass<4;pass++){const nxt=col.slice();for(let j=0;j<H;j++)for(let i=0;i<W;i++){const o=j*W+i;if(col[o*4+3])continue;let r=0,g=0,b=0,n=0;
  for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=i+di,b2=j+dj;if(a<0||b2<0||a>=W||b2>=H)continue;const q=(b2*W+a)*4;if(!col[q+3])continue;r+=col[q];g+=col[q+1];b+=col[q+2];n++}
  if(n){nxt[o*4]=r/n;nxt[o*4+1]=g/n;nxt[o*4+2]=b/n;nxt[o*4+3]=255;BIO_A[o]=BIO_A[o]||.3}}col.set(nxt)}
 const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
 BIO_CV=mk();{const g=BIO_CV.getContext('2d'),im=g.createImageData(W,H);im.data.set(col);g.putImageData(im,0,0)}
 /* masks for the two ground textures: grass where it is green, red sand and stones where it is dry */
 BIO_GM=mk();BIO_RM=mk();{const g1=BIO_GM.getContext('2d'),g2=BIO_RM.getContext('2d'),A=g1.createImageData(W,H),B=g2.createImageData(W,H);
  for(let o=0;o<N;o++){const a=BIO_A[o];A.data[o*4+3]=255*(1-bioSS(.3,.62,a));B.data[o*4+3]=255*bioSS(.42,.78,a);A.data[o*4]=A.data[o*4+1]=A.data[o*4+2]=B.data[o*4]=B.data[o*4+1]=B.data[o*4+2]=255}
  g1.putImageData(A,0,0);g2.putImageData(B,0,0)}
 BIO_OK=true}catch(e){console.log('biome build failed',e);BIO_OK=false}})();

/* the red desert ground: sand grains, iron stones (gibber), wind ripples, all see-through so the field colour shows */
const GT_REDSAND=gT(512,(g,n)=>{for(let i=0;i<3400;i++){const v=h2(i,1,941);g.fillStyle=v<.45?`rgba(110,40,18,${.1+v*.3})`:v<.9?`rgba(240,170,120,${(v-.45)*.32})`:'rgba(255,225,190,.35)';const s=1.5+h2(i,2,941)*2;g.fillRect(h2(i,3,941)*n,h2(i,4,941)*n,s,s)}
 g.lineCap='round';for(let i=0;i<60;i++){const x=h2(i,5,941)*n,y=h2(i,6,941)*n,L=40+h2(i,7,941)*80;for(const[ox,oy]of[[0,0],[-n,0],[0,-n],[-n,-n]]){g.strokeStyle='rgba(120,45,20,.16)';g.lineWidth=4;g.beginPath();g.moveTo(x+ox,y+oy);g.quadraticCurveTo(x+ox+L/2,y+oy+6,x+ox+L,y+oy+1);g.stroke();g.strokeStyle='rgba(255,200,150,.14)';g.lineWidth=2.5;g.beginPath();g.moveTo(x+ox,y+oy+4);g.quadraticCurveTo(x+ox+L/2,y+oy+10,x+ox+L,y+oy+5);g.stroke()}}
 for(let i=0;i<190;i++){const x=h2(i,8,941)*n,y=h2(i,9,941)*n,r=1.6+h2(i,10,941)*3.4,a=h2(i,11,941)*3;g.fillStyle='rgba(40,14,8,.4)';g.beginPath();g.ellipse(x+1,y+1.2,r,r*.7,a,0,TAU);g.fill();g.fillStyle=h2(i,12,941)<.6?'#6e2e1a':'#8a4526';g.beginPath();g.ellipse(x,y,r,r*.7,a,0,TAU);g.fill();g.fillStyle='rgba(255,210,170,.28)';g.beginPath();g.ellipse(x-r*.3,y-r*.3,r*.4,r*.25,a,0,TAU);g.fill()}});
let BIO_RP=null;const bioRedPat=g=>BIO_RP&&BIO_RP.g===g?BIO_RP.p:(BIO_RP={g,p:g.createPattern(GT_REDSAND,'repeat')}).p;
let BIO_SCR=null;
function bioScratch(g){const W=g.canvas.width,H=g.canvas.height;if(!BIO_SCR)BIO_SCR=document.createElement('canvas');if(BIO_SCR.width!==W||BIO_SCR.height!==H){BIO_SCR.width=W;BIO_SCR.height=H}const s=BIO_SCR.getContext('2d');s.setTransform(1,0,0,1,0,0);s.globalCompositeOperation='source-over';s.globalAlpha=1;s.clearRect(0,0,W,H);s.setTransform(g.getTransform());return s}
/* lay a texture only where a mask says so: paint it on a scratch canvas, cut it to the mask, then copy it across */
function bioMasked(g,x0,y0,w,h,mask,fill){const s=bioScratch(g);fill(s);s.globalCompositeOperation='destination-in';s.imageSmoothingEnabled=true;s.drawImage(mask,x0/BIO_S,y0/BIO_S,w/BIO_S,h/BIO_S,x0,y0,w,h);s.globalCompositeOperation='source-over';
 g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(BIO_SCR,0,0);g.restore()}
/* the base colour of the land */
function bioBase(g,x0,y0,w,h){if(!BIO_OK){g.fillStyle=GRASS;g.fillRect(x0,y0,w,h);return}g.imageSmoothingEnabled=true;const m=BIO_S*2;
 g.drawImage(BIO_CV,(x0-m)/BIO_S,(y0-m)/BIO_S,(w+2*m)/BIO_S,(h+2*m)/BIO_S,x0-m,y0-m,w+2*m,h+2*m)}
/* long parallel sand dunes across the red heart, running roughly east to west, breaking and joining */
const BIO_DA=-.16,BIO_DC=Math.cos(BIO_DA),BIO_DSN=Math.sin(BIO_DA),BIO_DSP=440;
function bioDunes(g,x0,y0,w,h,det){if(!BIO_OK)return;const cs=[[x0,y0],[x0+w,y0],[x0,y0+h],[x0+w,y0+h]].map(([x,y])=>[x*BIO_DC+y*BIO_DSN,-x*BIO_DSN+y*BIO_DC]);
 const q0=Math.min(...cs.map(c=>c[0]))-200,q1=Math.max(...cs.map(c=>c[0]))+200,p0=Math.min(...cs.map(c=>c[1]))-300,p1=Math.max(...cs.map(c=>c[1]))+300,dq=det?40:160;
 const k0=Math.floor(p0/BIO_DSP),k1=Math.ceil(p1/BIO_DSP);const L=[[],[],[],[]];
 for(let k=k0;k<=k1;k++){let prev=null;for(let q=Math.floor(q0/dq)*dq;q<=q1;q+=dq){const p=k*BIO_DSP+110*Math.sin(q/1900+k*1.3)+120*(vnoise(q/1100,k*.61,411)-.5),x=q*BIO_DC-p*BIO_DSN,y=q*BIO_DSN+p*BIO_DC;
   const s=bioSS(.64,.84,bioA(x,y))*bioSS(.3,.55,vnoise(q/2600,k*.7,412))*(1-bioSS(.4,.8,bioF(x,y)));const lv=s<.12?-1:Math.min(3,Math.floor(s*4));
   if(prev&&lv>=0&&prev[2]>=0)L[Math.min(lv,prev[2])].push(prev[0],prev[1],x,y);prev=[x,y,lv]}}
 g.lineCap='round';
 for(let lv=0;lv<4;lv++){const s=L[lv];if(!s.length)continue;const al=(lv+1)/4;
  g.beginPath();for(let i=0;i<s.length;i+=4){g.moveTo(s[i]+18,s[i+1]+34);g.lineTo(s[i+2]+18,s[i+3]+34)}g.lineWidth=det?90:150;g.strokeStyle=`rgba(95,30,12,${.13*al})`;g.stroke();
  g.beginPath();for(let i=0;i<s.length;i+=4){g.moveTo(s[i]-6,s[i+1]-10);g.lineTo(s[i+2]-6,s[i+3]-10)}g.lineWidth=det?46:110;g.strokeStyle=`rgba(255,196,140,${.15*al})`;g.stroke();
  if(det){g.beginPath();for(let i=0;i<s.length;i+=4){g.moveTo(s[i],s[i+1]);g.lineTo(s[i+2],s[i+3])}g.lineWidth=5;g.strokeStyle=`rgba(255,220,180,${.22*al})`;g.stroke()}}}
/* dry claypans: pale cracked mud flats dotted through the desert */
function bioPans(g,x0,y0,w,h,det){const C=2600,i0=Math.floor((x0-700)/C),i1=Math.floor((x0+w+700)/C),j0=Math.floor((y0-700)/C),j1=Math.floor((y0+h+700)/C);
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){if(h2(i,j,421)>.42)continue;const x=(i+.15+h2(i,j,422)*.7)*C,y=(j+.15+h2(i,j,423)*.7)*C;if(bioA(x,y)<.7||tAt(x,y)&(2|64|8192)||!(tAt(x,y)&1))continue;
  const rx=170+h2(i,j,424)*380,ry=rx*(.35+h2(i,j,425)*.4),a=h2(i,j,426)*Math.PI;if(x+rx<x0||x-rx>x0+w||y+rx<y0||y-rx>y0+h)continue;
  g.save();g.translate(x,y);g.rotate(a);g.fillStyle='rgba(120,50,25,.25)';g.beginPath();g.ellipse(0,0,rx*1.12,ry*1.18,0,0,TAU);g.fill();
  const gr=g.createRadialGradient(0,0,0,0,0,rx);gr.addColorStop(0,'rgba(236,220,196,.85)');gr.addColorStop(.75,'rgba(214,180,150,.75)');gr.addColorStop(1,'rgba(190,140,105,.0)');g.fillStyle=gr;g.scale(1,ry/rx);g.beginPath();g.arc(0,0,rx,0,TAU);g.fill();
  if(det){g.strokeStyle='rgba(140,95,70,.35)';g.lineWidth=2.5;g.beginPath();for(let k=0;k<26;k++){const b=h2(i*31+k,j,427)*TAU,r=Math.sqrt(h2(i,j*31+k,428))*rx*.8,l=20+h2(k,i+j,429)*40,cx=Math.cos(b)*r,cy=Math.sin(b)*r,c2=h2(k,j,430)*TAU;g.moveTo(cx,cy);g.lineTo(cx+Math.cos(c2)*l,cy+Math.sin(c2)*l);g.lineTo(cx+Math.cos(c2+1.2)*l*1.5,cy+Math.sin(c2+1.2)*l*1.5)}g.stroke()}
  g.restore()}}
/* dry creeks: sandy beds that wander across the outback and savanna, lined with river red gums */
const BIO_CREEKS=[];
(function(){if(!BIO_OK)return;let made=0;for(let k=0;k<400&&made<24;k++){let x=h2(k,1,481)*WW,y=h2(k,2,481)*WH0;const a0=bioA(x,y);if(a0<.45||a0>.93||!(tAt(x,y)&1)||(tAt(x,y)&(64|2)))continue;
  if(BIO_CREEKS.some(c=>Math.hypot(c.p[0][0]-x,c.p[0][1]-y)<3200))continue;
  let ang=h2(k,3,481)*TAU;const n=40+Math.floor(h2(k,4,481)*60),p=[[x,y]];
  for(let i=0;i<n;i++){ang+=(vnoise(i*.18,k*3.1,482)-.5)*.9;x+=Math.cos(ang)*150;y+=Math.sin(ang)*150;const t=tAt(x,y);if(!(t&1)||(t&(64|8|512|16384))||bioA(x,y)<.3)break;p.push([x,y])}
  if(p.length<18)continue;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[a,b]of p){x0=Math.min(x0,a);y0=Math.min(y0,b);x1=Math.max(x1,a);y1=Math.max(y1,b)}
  BIO_CREEKS.push({p,w:26+h2(k,5,481)*34,s:k,x0:x0-200,y0:y0-200,x1:x1+200,y1:y1+200});made++}})();
function bioCreeks(g,x0,y0,w,h,det){for(const c of BIO_CREEKS){if(c.x1<x0||c.x0>x0+w||c.y1<y0||c.y0>y0+h)continue;
 const path=c.path||(c.path=smoothPath(c.p,false));g.lineCap='round';g.lineJoin='round';
 if(!det){g.lineWidth=80;g.strokeStyle="rgba(214,182,130,.7)";g.stroke(path);continue}
 g.lineWidth=c.w+26;g.strokeStyle='rgba(95,45,22,.28)';g.stroke(path);g.lineWidth=c.w;g.strokeStyle='#d6bf98';g.stroke(path);g.globalAlpha=.5;g.strokeStyle=gpats(g).gravel;g.stroke(path);g.globalAlpha=1;
 g.lineWidth=Math.max(6,c.w*.3);g.strokeStyle='rgba(240,225,195,.5)';g.stroke(path);
 /* gums along both banks */
 const pts=[];for(let i=1;i<c.p.length;i++){const[ax,ay]=c.p[i-1],[bx,by]=c.p[i],L=Math.hypot(bx-ax,by-ay),nx=-(by-ay)/L,ny=(bx-ax)/L;for(let f=0;f<1;f+=.34){const q=i*3+Math.round(f*3);if(h2(c.s,q,483)>.72)continue;const sd=h2(c.s,q,484)<.5?-1:1,off=c.w/2+8+h2(c.s,q,485)*16,x=ax+(bx-ax)*f+nx*off*sd,y=ay+(by-ay)*f+ny*off*sd;if(x<x0-30||x>x0+w+30||y<y0-30||y>y0+h+30)continue;if(tAt(x,y)&(2|64))continue;pts.push([x,y,7+h2(c.s,q,486)*6,q])}}
 g.fillStyle='rgba(40,20,10,.3)';g.beginPath();for(const[x,y,r]of pts){g.moveTo(x+6+r,y+7);g.arc(x+6,y+7,r,0,TAU)}g.fill();
 for(const[x,y,r,q]of pts)ggStampTree(g,ggTreeSprite('',['#5d7c47','#6a8550','#56733f'][q%3],20,q&3,1),x,y,r*1.1,0)}}
/* world-space light and shade, warm in the desert, so wide plains never repeat */
const BIOMC=new Map();
function* bioMacroPrep(x0,y0,w,h){const S=64,gx=Math.floor(x0/S)*S-S,gy=Math.floor(y0/S)*S-S,nw=Math.ceil((x0+w-gx)/S)+2,nh=Math.ceil((y0+h-gy)/S)+2,key=gx+','+gy+','+nw+','+nh;if(BIOMC.has(key))return;
 const B=ggImData(nw,nh);
 for(let j=0;j<nh;j++){for(let i=0;i<nw;i++){const x=gx+i*S,y=gy+j*S,lt=(vnoise(x*.0016+9,y*.0016-4,32)*.7+vnoise(x*.0034,y*.0034,34)*.3-.5)*2,dry=bioA(x,y),o=(j*nw+i)*4,pt=(vnoise(x*.0005,y*.0005,433)-.5)*2;
   if(lt>0){B.data[o]=255;B.data[o+1]=dry>.55?225:255;B.data[o+2]=dry>.55?185:220;B.data[o+3]=lt*42}else{B.data[o]=dry>.55?70:0;B.data[o+1]=dry>.55?18:20;B.data[o+2]=dry>.55?6:0;B.data[o+3]=-lt*(dry>.55?34:58)}
   if(dry<.5&&pt>.2){B.data[o]=40;B.data[o+1]=80;B.data[o+2]=30;B.data[o+3]=Math.max(B.data[o+3],(pt-.2)*70*(1-dry*2))}}
  if(j%6===5&&bjOver())yield}
 BIOMC.set(key,{B,gx,gy,nw,nh,S});if(BIOMC.size>120)BIOMC.delete(BIOMC.keys().next().value)}
/* the driest and greenest ground in a box, so a tile skips layers it has none of */
function bioRange(x0,y0,w,h){let lo=1,hi=0;const i0=Math.max(0,Math.floor(x0/BIO_S)-1),i1=Math.min(BIO_W-1,Math.ceil((x0+w)/BIO_S)+1),j0=Math.max(0,Math.floor(y0/BIO_S)-1),j1=Math.min(BIO_H-1,Math.ceil((y0+h)/BIO_S)+1);
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const a=BIO_A[j*BIO_W+i];if(a<lo)lo=a;if(a>hi)hi=a}return[lo,hi]}
/* the textured layers of a tile: grass, red sand, light and shade, claypans, dunes */
function* bioDetailG(g,x0,y0,w,h){if(!BIO_OK){const P2=gpats(g);g.fillStyle=P2.grass2;g.fill(LAND_P);g.fillStyle=P2.grass1;g.fill(LAND_P);return}
 const P2=gpats(g),[lo,hi]=bioRange(x0,y0,w,h);
 if(lo<.62){if(hi<.3){g.fillStyle=P2.grass2;g.fill(LAND_P);g.fillStyle=P2.grass1;g.fill(LAND_P)}else bioMasked(g,x0,y0,w,h,BIO_GM,s=>{s.fillStyle=P2.grass2;s.fillRect(x0,y0,w,h);s.fillStyle=P2.grass1;s.fillRect(x0,y0,w,h)})}
 yield;if(hi>.42){if(lo>.78){g.fillStyle=bioRedPat(g);g.fill(LAND_P)}else bioMasked(g,x0,y0,w,h,BIO_RM,s=>{s.fillStyle=bioRedPat(s);s.fillRect(x0,y0,w,h)})}
 yield;yield* bioMacroPrep(x0,y0,w,h);{const S=64,gx=Math.floor(x0/S)*S-S,gy=Math.floor(y0/S)*S-S,nw=Math.ceil((x0+w-gx)/S)+2,nh=Math.ceil((y0+h-gy)/S)+2,E=BIOMC.get(gx+','+gy+','+nw+','+nh);if(E){g.imageSmoothingEnabled=true;ggBlitData(g,E.B,1,gx-S/2,gy-S/2,nw*S,nh*S)}}
 yield;if(hi>.62){bioPans(g,x0,y0,w,h,true);bioDunes(g,x0,y0,w,h,true)}bioCreeks(g,x0,y0,w,h,true);
 yield;if(hi>.32)bioScrub(g,x0,y0,w,h)}
/* small things on the ground: spinifex hummocks in the desert, saltbush on the plain, termite mounds in the tropical north */
function bioScrub(g,x0,y0,w,h){const S=56,i0=Math.floor(x0/S),i1=Math.ceil((x0+w)/S),j0=Math.floor(y0/S),j1=Math.ceil((y0+h)/S),sp=[],sb=[],tm=[];
 for(let i=i0;i<i1;i++)for(let j=j0;j<j1;j++){const r=h2(i,j,441);if(r>.62)continue;const x=i*S+h2(i,j,442)*S,y=j*S+h2(i,j,443)*S,a=bioA(x,y);if(a<.32)continue;const t=tAt(x,y);if(!(t&1)||(t&(2|8|64|128|512|8192))||trailAt(x,y))continue;
  const nb=bioNorth(x,y);
  if(a>.55){if(r<.62*bioSS(.55,.75,a)){const n=1+Math.floor(h2(i,j,448)*3);for(let q=0;q<n;q++)sp.push([x+(h2(i,j,450+q)-.5)*22,y+(h2(i,j,460+q)-.5)*22,2.4+h2(i,j,444+q)*3.2])}}
  else if(r<.3)sb.push([x,y,4+h2(i,j,445)*4]);
  if(nb>.4&&a>.35&&a<.72&&r<.045)tm.push([x,y,3+h2(i,j,446)*3])}
 g.fillStyle='rgba(70,25,10,.22)';g.beginPath();for(const[x,y,r]of sp){g.moveTo(x+2+r,y+2);g.arc(x+2,y+2,r,0,TAU)}g.fill();
 g.fillStyle='rgba(160,150,96,.82)';g.beginPath();for(const[x,y,r]of sp){g.moveTo(x+r,y);g.arc(x,y,r,0,TAU)}g.fill();
 g.fillStyle='rgba(215,205,150,.35)';g.beginPath();for(const[x,y,r]of sp){g.moveTo(x-r*.2+r*.45,y-r*.25);g.arc(x-r*.2,y-r*.25,r*.45,0,TAU)}g.fill();
 g.fillStyle='#8f9a72';g.beginPath();for(const[x,y,r]of sb){g.moveTo(x+r,y);g.arc(x,y,r,0,TAU)}g.fill();
 for(const[x,y,r]of tm){g.fillStyle='rgba(40,15,5,.4)';g.beginPath();g.ellipse(x+r*1.6,y+r*.8,r*2.2,r*.8,.3,0,TAU);g.fill();g.fillStyle='#b0643a';g.beginPath();g.ellipse(x,y,r,r*1.15,0,0,TAU);g.fill();g.fillStyle='rgba(255,210,170,.4)';g.beginPath();g.arc(x-r*.3,y-r*.3,r*.45,0,TAU);g.fill()}}
/* farm paddocks: green and irrigated where it is wet, wheat and stubble where it is dry */
const BIO_FW=['#86b25a','#9cbc5e','#7aa84f','#b9c46a','#a8b85a','#6f9d47','#c2c87a','#8fb35b','#d1c27a'],BIO_FD=['#d8c27a','#c9ad62','#e0cf8e','#b9a05a','#cfb874','#a7a45c','#e3d49a','#c2a15e','#9fae5e'];
function bioPaddock(x,y,r){const a=bioA(x,y),k=Math.floor(r*9);return h2(Math.floor(x/260),Math.floor(y/260),447)<bioSS(.15,.55,a)?BIO_FD[k]:BIO_FW[k]}
/* trees in open country: plenty where it is green, scattered savanna gums, then the odd mulga or desert oak in the red */
function bioTreeSkip(x,y,r){const a=bioA(x,y);return r>1-.85*bioSS(.62,.95,a)}
function bioTreeCi(x,y,r){const a=bioA(x,y);return a>.6?3:a>.38?2:Math.floor(r*2)}

/* ---------- swap the new layers into the terrain painter ---------- */
(function(){if(!BIO_OK)return;try{
 let src=paintTerrainG0.toString(),n=0;const swap=(a,b)=>{const i=src.indexOf(a);if(i<0){console.log('biome10: no match for',a.slice(0,60));return false}src=src.slice(0,i)+b+src.slice(i+a.length);n++;return true};
 /* the flat fills with hard edges become the smooth colour field */
 const s0=src.indexOf("yield;g.fillStyle=GRASS;g.fill(LAND_P);"),s1=src.indexOf("g.fillStyle='rgba(70,60,30,.08)';g.fill(HILL_P);");
 if(s0<0||s1<0)throw new Error('base fills not found');src=src.slice(0,s0)+"yield;g.save();g.clip(LAND_P);bioBase(g,x0,y0,w,h);if(!det){bioDunes(g,x0,y0,w,h,false);bioCreeks(g,x0,y0,w,h,false)}\n "+src.slice(s1);
 swap("if(det)yield* ggMacroPrep(x0,y0,w,h);if(det){const P2=gpats(g);g.fillStyle=P2.grass2;g.fill(LAND_P);g.fillStyle=P2.grass1;g.fill(LAND_P);g.save();g.clip(LAND_P);ggMacro(g,x0,y0,w,h);g.restore()}","if(det)yield* bioDetailG(g,x0,y0,w,h);");
 swap("const r=h2(i,j,7),col=FC[Math.floor(r*FC.length)];","const r=h2(i,j,7),col=bioPaddock(cx,cy,r);");
 swap("if(!(t&2048)||(t&2))continue;","{const a=bioA(x,y);if(a<.34||a>.64||(t&2))continue}");
 swap("if(T0(x,y)&2048)g.fillRect(x,y,10,4)","{const a=bioA(x,y);if(a>.34&&a<.7)g.fillRect(x,y,10,4)}");
 swap("if(!(t&16)||(t&(2|64|128))||!(t&1)||trailAt(x,y))continue;","if(h2(i,j,16)>bioF(x,y)||(t&(2|64|128))||!(t&1)||trailAt(x,y))continue;");
 swap("if((t&32)&&r>.06)continue;","if((t&32)&&r>.06)continue;if(bioTreeSkip(x,y,h2(i,j,93+k)))continue;");
 swap("(t&2048)?2:Math.floor(h2(i,j,83+k)*2)","bioTreeCi(x,y,h2(i,j,83+k))");
 swap("ggTreeSprite(ci===2&&h2(Math.round(x),Math.round(y),8)<.5?'cab':'',['#3c7a35','#4d8c3c','#5e7a35'][ci]","ggTreeSprite(ci>=2&&h2(Math.round(x),Math.round(y),8)<.5?'cab':'',['#3c7a35','#4d8c3c','#5e7a35','#868a5c'][ci]");
 swap("tr.push([x,y,8+h2(i,j,73+k)*8,","tr.push([x,y,(bioA(x,y)>.6?5:8)+h2(i,j,73+k)*8,");
 paintTerrainG0=(0,eval)('('+src+')');console.log('biome10: terrain painter swapped,',n,'of 9 detail swaps');
 /* the hills and ranges of the red centre are red rock, and carry no snow */
 let ps=drawPeak.toString();const pr="const rock=h>.62?'#8c8378':h>.42?'#857c62':'#6f8148',foot=h>.42?'#7d8a52':'#6c8a44';";
 if(ps.includes(pr)){ps=ps.replace(pr,"const _a=bioA(p.x,p.y),_d=bioSS(.45,.7,_a),rock=_d>.5?(h>.42?'#8b4c33':'#9a5a3a'):h>.62?'#8c8378':h>.42?'#857c62':'#6f8148',foot=_d>.5?'#a8653d':_a>.35?'#9a8a55':h>.42?'#7d8a52':'#6c8a44';").replace("if(h>.36){","if(h>.36&&_a<.45){").replace("if(ra>0){","if(ra>0&&_a<.5){");drawPeak=(0,eval)('('+ps+')')}
 /* the overview map and minimap: repaint them from the new terrain */
 const g=mapCv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,mapCv.width,mapCv.height);g.setTransform(MAPS,0,0,MAPS,0,0);{const on=GGH_ON;GGH_ON=false;paintTerrain(g,0,0,WW,WH,false);GGH_ON=on;if(GGH.on){g.save();g.clip(LAND_P);g.globalAlpha=.45;g.imageSmoothingEnabled=true;g.drawImage(GGHSH,0,0,WW/ELS,WH/ELS,0,0,WW,WH);g.restore()}}g.lineCap='round';g.lineJoin='round';
 g.strokeStyle='#8c7f6a';g.lineWidth=110;for(const e of EDGES){if(!e.rural)continue;const A=NODES[e.a],Bn=NODES[e.b];g.beginPath();g.moveTo(A.x,A.y);g.lineTo(Bn.x,Bn.y);g.stroke()}
 for(const R2 of RAILS){g.beginPath();R2.p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineWidth=70;g.strokeStyle='#5b4636';g.setLineDash([180,140]);g.stroke();g.setLineDash([])}
 for(const H of HWYS){if(!H.nodes||H.nodes.length<2)continue;g.beginPath();H.nodes.forEach((id,i)=>{const nd=NODES[id];i?g.lineTo(nd.x,nd.y):g.moveTo(nd.x,nd.y)});g.lineWidth=170;g.strokeStyle='#3c3a36';g.stroke();g.lineWidth=110;g.strokeStyle=/^SH\d/.test(H.n)?'#f1dc8f':'#e6e0cf';g.stroke()}
 for(const C of CITIES){g.fillStyle='#cbc4b6';for(const e of EDGES){if(e.hw||e.sub||e.rural)continue;const A=NODES[e.a];if(A.C!==C)continue;const Bn=NODES[e.b];g.fillRect(Math.min(A.x,Bn.x)-HR,Math.min(A.y,Bn.y)-HR,Math.abs(Bn.x-A.x)+ROAD,Math.abs(Bn.y-A.y)+ROAD)}
  for(const L of C.lots){g.fillStyle=L.park?'#6aa557':L.turf?'#5fae95':L.sp?'#e7e0d2':C.ps?'#b7b1c4':'#a9a294';g.fillRect(L.x+10,L.y+10,LOT-20,LOT-20)}for(const L of C.verge){g.fillStyle='#6aa557';g.fillRect(L.x+10,L.y+10,LOT-20,LOT-20)}}
 for(const S of SUPERS){g.fillStyle=S.kind==='park'?'#6aa557':S.kind==='houses'?'#9fb08a':'#a9a294';g.fillRect(S.x+10,S.y+10,S.w-20,S.h-20)}
 g.strokeStyle='#cbc4b6';g.lineWidth=ROAD*1.3;for(const S of SUBS){g.beginPath();S.pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}
 g.setTransform(1,0,0,1,0,0);
 /* the trees you can drive into: grey-green mulga and desert oak in the red, olive savanna gums in the dry grass */
 if(typeof trees!=='undefined')for(const t of trees){if(t.palm||t.kind==='pine'||t.fount)continue;const a=bioA(t.x,t.y),hv=h2(Math.round(t.x),Math.round(t.y),471);
  if(a>.6){t.c=['#7f8656','#8a8c5e','#76804f','#8e8a5a'][Math.floor(hv*4)];if(t.kind===''&&t.cr>14)t.cr*=.8}else if(a>.4)t.c=['#5f7a3c','#6b8040','#738348','#58743a'][Math.floor(hv*4)]}
 /* throw away any tiles painted the old way */
 if(typeof CHUNKS!=='undefined'){for(const c of CHUNKS.values())if(c.cv&&CVPOOL.length<8)CVPOOL.push(c.cv);CHUNKS.clear()}
 if(typeof BJ!=='undefined')BJ.clear();if(typeof GGMC!=='undefined')GGMC.clear();
 }catch(e){console.log('biome10 swap failed',e)}})();
