/* ===== peaks33: the ranges =====
   The mountains were cut-out shapes laid over each other, with ice on every one of them: left over from the first game, whose
   land had alps. A range is one piece of land now. Its height is worked out dot by dot: a long foot that rises out of the
   ground, a band of cliffs where the rock gets too steep for a car, spurs and gullies, and a top. Light comes from the
   north-west, like everywhere else. Red rock in the dry country, green slopes near the coast. Snow, and the cold that comes
   with it, only lies on the high country round Snowy Gap.
   Only the paint and the weather change: the peaks stand where they stood, with the same rock you can climb.
   fix33.py puts this part in before the big map is painted, and the part after the line EARLY / LATE at the end of the page. */
(function(){
if(typeof PEAKS==='undefined'||typeof ggBlitData!=='function'||typeof bioScratch!=='function'){console.warn('peaks33: hooks missing');return}
const L=PEAKS.filter(p=>!p.lm&&p.rg!=='named'),GC=1024,G=new Map(),W2=TAU;
const sm=(a,b,v)=>{v=(v-a)/(b-a);return v<=0?0:v>=1?1:v*v*(3-2*v)},rdg=v=>1-Math.abs(2*v-1);
const PK33=window.PK33={n:L.length};
/* where snow lies: 1 on the high country in the south-east, 0 everywhere else */
const alp=PK33.alp=(x,y)=>{const u=unPJ(x,y);return 1-sm(11,17,hyp(u[0]/FCS-150,u[1]/FCS-115.5))};
/* ---------- the height of the ranges ---------- */
for(const p of L){p.A33=p.r*(.42+.5*p.h);p.k33=p.s%61+.37;const R=p.r*1.8+90;for(let i=Math.floor((p.x-R)/GC);i<=Math.floor((p.x+R)/GC);i++)for(let j=Math.floor((p.y-R)/GC);j<=Math.floor((p.y+R)/GC);j++){const k=i*4099+j;let l=G.get(k);if(!l)G.set(k,l=[]);l.push(p)}}
const near=(x0,y0,x1,y1)=>{const o=new Set();for(let i=Math.floor(x0/GC);i<=Math.floor(x1/GC);i++)for(let j=Math.floor(y0/GC);j<=Math.floor(y1/GC);j++)for(const p of G.get(i*4099+j)||[]){const R=p.r*1.8+90;if(p.x+R>x0&&p.x-R<x1&&p.y+R>y0&&p.y-R<y1)o.add(p)}return[...o]};
const prof=q=>q>=1.55?0:q>.64?.34*Math.pow((1.55-q)/.91,1.55):q>.47?.34+.34*sm(.64,.47,q):.68+.32*Math.pow((.47-q)/.47,.85);
const Q=[0,0,0];
/* the noise round a peak, from a little table of its own; and a whole grid of noise at once: the same numbers as vnoise, much faster */
const tab=(s,x0,y0,x1,y1)=>{const i0=Math.floor(x0),j0=Math.floor(y0),n=Math.floor(x1)-i0+2,m=Math.floor(y1)-j0+2,T=new Float32Array(n*m);for(let j=0;j<m;j++)for(let i=0;i<n;i++)T[j*n+i]=h2(i0+i,j0+j,s);return{i0,j0,n,T}};
const tv=(t,x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v),T=t.T,k=(j-t.j0)*t.n+i-t.i0,p=T[k]+(T[k+1]-T[k])*a,q=T[k+t.n]+(T[k+t.n+1]-T[k+t.n])*a;return p+(q-p)*b};
function field(w,h,x0,y0,st,f,s,ox=0,oy=0){const t=tab(s,x0*f+ox,y0*f+oy,(x0+(w-1)*st)*f+ox,(y0+(h-1)*st)*f+oy),I=new Int32Array(w),U=new Float32Array(w),O=new Float32Array(w*h),T=t.T,n=t.n;for(let i=0;i<w;i++){const x=(x0+i*st)*f+ox,a=Math.floor(x),u=x-a;I[i]=a-t.i0;U[i]=u*u*(3-2*u)}
 for(let j=0;j<h;j++){const y=(y0+j*st)*f+oy,b=Math.floor(y),v=y-b,V=v*v*(3-2*v),R=(b-t.j0)*n,S2=R+n;for(let i=0,k=j*w;i<w;i++,k++){const a=I[i],u=U[i],p=T[R+a]+(T[R+a+1]-T[R+a])*u,q=T[S2+a]+(T[S2+a+1]-T[S2+a])*u;O[k]=p+(q-p)*V}}return O}
/* Q: height, share of the way up, and the height the rest of the game goes by. The small roughness is added later */
const Z=(x,y,ps)=>Zw(x+(vnoise(x*.0058,y*.0058,811)-.5)*84,y+(vnoise(x*.0058+9.7,y*.0058-4.2,812)-.5)*84,ps);
function Zw(ux,uy,ps){let z=0,f=0,hh=0;
 for(const p of ps){const px=p.X33===undefined?p.x:p.X33,py=p.X33===undefined?p.y:p.Y33,dx=ux-px,dy=uy-py,d2=dx*dx+dy*dy,M=p.r*1.8;if(d2>=M*M)continue;
  const d=Math.sqrt(d2)||1,c=dx/d,s=dy/d;const T1=p.t1||(p.t1=tab(821,p.k33-2.12,-2.12,p.k33+2.12,3)),T2=p.t2||(p.t2=tab(822,p.k33-4.72,-4.72,p.k33+4.72,6.5));let q=d/p.r;q*=1+(.52-rdg(tv(T1,c*2.1+p.k33,s*2.1+q*.45))*.66-rdg(tv(T2,c*4.7+p.k33,s*4.7+q*.9))*.34)*.5*sm(.04,.62,q);
  const v=prof(q),t=v*p.A33;if(t>0){if(z<=0){z=t;f=v}else{const k=26,m=Math.max(0,k-Math.abs(t-z))/k;if(t>z){z=t;f=v}z+=m*m*k*.25}}
  const g=1-d/(p.r*1.6);if(g>0){const e=p.h*Math.pow(g,1.15);if(e>hh)hh=e}}
 Q[0]=z;Q[1]=f;Q[2]=hh}
const rough=(x,y,z)=>{const e=Math.min(1,z/70);return e<=0?0:((rdg(vnoise(x*.0105,y*.0105,831))-.5)*30+(rdg(vnoise(x*.024,y*.024,832))-.5)*15)*e};
/* ---------- colours ---------- */
const WET=[[116,152,76],[76,116,60],[136,146,88],[150,139,118],[178,168,142]],DRY=[[186,106,66],[178,102,62],[180,98,62],[162,84,56],[210,130,88]];
const LX=-.5,LY=-.6,LZ=.626;let ST=0,SN=0;
/* one dot of paint. n, m: small and large patches; out: how much is covered. ST: how rocky, SN: how much snow */
function dot(D,o,f,hh,gx,gy,lap,cast,dry,wood,ak,n,m){const sl=Math.sqrt(gx*gx+gy*gy),sh=(-gx*LX-gy*LY+LZ)/Math.sqrt(1+sl*sl)/LZ,a=sm(.012,.1,f+(n-.5)*.05);ST=SN=0;if(a<=0){D[o+3]=0;return 0}
 const st=ST=sm(.46,.98,sl+(n-.5)*.3),k=sm(.05,.31,f+(m-.5)*.14),tp=sm(.7,.93,f)*(1-st*.7);let r=0,g=0,b=0;
 for(let q=0;q<2;q++){const w=q?dry:1-dry;if(w<=0)continue;const P=q?DRY:WET,A=P[0],B=P[1],M=P[2],C=P[3],T=P[4];
  let u=A[0]+(B[0]-A[0])*wood,v=A[1]+(B[1]-A[1])*wood,c=A[2]+(B[2]-A[2])*wood;u+=(M[0]-u)*k;v+=(M[1]-v)*k;c+=(M[2]-c)*k;u+=(C[0]-u)*st;v+=(C[1]-v)*st;c+=(C[2]-c)*st;u+=(T[0]-u)*tp;v+=(T[1]-v)*tp;c+=(T[2]-c)*tp;r+=u*w;g+=v*w;b+=c*w}
 /* layers in the red cliffs */if(dry>.3&&st>.05){const w=(Math.sin(f*52+n*2.2+m*3)*.5+.5);const q=w*w*.42*st*dry;r+=(222-r)*q;g+=(142-g)*q;b+=(94-b)*q}
 let lt=sh>1?1+(sh-1)*.5:.46+.54*(sh>0?sh:0);lt*=1-clamp(lap*.016,-.16,.3);lt*=1-cast*.24;lt*=.94+n*.12;r*=lt;g*=lt;b*=lt;
 if(lt<1){const q=(1-lt)*.34;r+=(r*.92+6-r)*q;b+=(b*.96+20-b)*q}
 if(ak>0){const s=SN=sm(.27,.315,hh+(m-.5)*.13+(n-.5)*.09-st*.085)*ak;if(s>0){const q=clamp(.12+.88*(sh>1?1+(sh-1)*.5:sh)*(1-cast*.2)*(1-clamp(lap*.014,-.12,.3)),0,1.08);r+=(174+(251-174)*q-r)*s;g+=(194+(252-194)*q-g)*s;b+=(224+(254-224)*q-b)*s}}
 D[o]=r;D[o+1]=g;D[o+2]=b;D[o+3]=a*255;return a}
/* ---------- rock ---------- */
/* broken faces of two sizes, each one tilted its own way and lit from the north-west; the edges of the picture fit together */
let ROCK=null;function* rock33(){const n=384,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d',{willReadFrequently:true}),I=g.createImageData(n,n),D=I.data,G2=[[8,881,.34],[19,891,.2]].map(([m,s,w])=>{const P=[];for(let j=0;j<m;j++)for(let i=0;i<m;i++){const a=h2(i,j,s+2)*W2,t=.25+h2(i,j,s+3)*.75;P.push([(i+.12+h2(i,j,s)*.76)*n/m,(j+.12+h2(i,j,s+1)*.76)*n/m,Math.cos(a)*t,Math.sin(a)*t])}return{m,w,c:n/m,P}});
 for(let y=0;y<n;y++){for(let x=0;x<n;x++){const k=W2/n,ux=x+3.2*Math.sin(y*k*7+1)+1.7*Math.sin((x+y)*k*13),uy=y+3.2*Math.sin(x*k*6+2)+1.7*Math.sin((x-y)*k*11);let v=.5;
   for(const q of G2){const ci=Math.floor(ux/q.c),cj=Math.floor(uy/q.c);let a=1e9,b=1e9,A=null,ax=0,ay=0;for(let j=cj-1;j<=cj+1;j++)for(let i=ci-1;i<=ci+1;i++){const wi=(i%q.m+q.m)%q.m,wj=(j%q.m+q.m)%q.m,p=q.P[wj*q.m+wi],dx=ux-p[0]-(i-wi)*q.c,dy=uy-p[1]-(j-wj)*q.c,d=Math.abs(dx)*.55+Math.abs(dy)*.55+Math.sqrt(dx*dx+dy*dy)*.6;if(d<a){b=a;a=d;A=p;ax=dx;ay=dy}else if(d<b)b=d}
    v+=q.w*(-(A[2]*.64+A[3]*.77)*.62+(ax*A[2]+ay*A[3])/q.c*.5);const e=b-a;if(e<2.6)v-=(1-e/2.6)*q.w*.55}
   v+=(h2(x,y,899)-.5)*.07;const o=(y*n+x)*4,t=clamp(v,.08,.92)*255;D[o]=D[o+1]=D[o+2]=t;D[o+3]=255}if(y%12===11&&bjOver())yield}
 g.putImageData(I,0,0);ROCK=c}
const rockPat=g=>{const p=g.createPattern(ROCK,'repeat');p.setTransform(new DOMMatrix([1.35,0,0,1.35,0,0]));return p};
/* the same rock laid over whatever is clipped, for the landmarks */
PK33.grain=(g,x,y,w,h,al)=>{if(!ROCK)for(const _ of rock33());g.save();g.globalCompositeOperation='overlay';g.globalAlpha=al;g.fillStyle=rockPat(g);g.fillRect(x,y,w,h);g.restore()};
/* a beach stays a beach where a mountain comes close: the green foot stops at the sand, only bare rock runs out over it.
   How much of every dot is sand, 0 to 1, soft at the back */
let SHC=null;function shore33(nw,nh,i0,j0,S){const c=SHC||(SHC=document.createElement('canvas'));c.width=nw;c.height=nh;const q=c.getContext('2d',{willReadFrequently:true});q.setTransform(1/S,0,0,1/S,.5-i0,.5-j0);q.globalCompositeOperation='lighter';q.lineJoin=q.lineCap='round';q.strokeStyle='rgba(255,255,255,.2)';for(const w of [150,158,166,174,182]){q.lineWidth=w;ggCoastStroke(q)}
 const D=q.getImageData(0,0,nw,nh).data,o=new Uint8Array(nw*nh);let any=false;for(let k=0;k<o.length;k++)if(D[k*4+3]){o[k]=D[k*4+3];any=true}return any?o:null}
/* ---------- a ground tile ---------- */
const UP=3,BW=[0,1/3,2/3].map(t=>[(1-t)**3/6,(3*t**3-6*t*t+4)/6,(-3*t**3+3*t*t+3*t+1)/6,t**3/6]);
/* a coarse picture made three times finer, without corners */
function finer(A,w,h,i1,j1,nw,nh){const T=new Float32Array(nw*h),o=new Float32Array(nw*nh);
 for(let i=0;i<nw;i++){const u=i1+i,a=Math.floor(u/UP),B=BW[u-a*UP],b0=B[0],b1=B[1],b2=B[2],b3=B[3];for(let j=0;j<h;j++){const k=j*w+a;T[j*nw+i]=A[k-1]*b0+A[k]*b1+A[k+1]*b2+A[k+2]*b3}}
 for(let j=0;j<nh;j++){const u=j1+j,a=Math.floor(u/UP),B=BW[u-a*UP],b0=B[0],b1=B[1],b2=B[2],b3=B[3],k=a*nw;for(let i=0;i<nw;i++)o[j*nw+i]=T[k-nw+i]*b0+T[k+i]*b1+T[k+nw+i]*b2+T[k+nw+nw+i]*b3}
 return o}
PK33.tile=function*(g,x0,y0,w,h){if(!near(x0-30,y0-30,x0+w+30,y0+h+30).length)return;const S=PK33.S||(CHS>.7?4:5),CS=S*UP,MG=Math.round(264/CS),all=near(x0-MG*CS-40,y0-MG*CS-40,x0+w+60,y0+h+60);
 const ci=Math.floor(x0/CS)-MG,cj=Math.floor(y0/CS)-MG,cw=Math.ceil(w/CS)+MG+5,ch=Math.ceil(h/CS)+MG+5,n0=cw*ch,z=new Float32Array(n0),f0=new Float32Array(n0),h0=new Float32Array(n0),c0=new Float32Array(n0),m0=new Float32Array(n0),d0=new Float32Array(n0),w0=new Float32Array(n0),a0=new Float32Array(n0);let any=false,cold=false;
 const X0=ci*CS,Y0=cj*CS,F2=(f,s,ox,oy)=>field(cw,ch,X0,Y0,CS,f,s,ox,oy),n1=F2(.0058,811),n2=F2(.0058,812,9.7,-4.2),n3=F2(.0105,831),n4=F2(.024,832),n5=F2(.0072,842);
 for(let j=0;j<ch;j++){const y=Y0+j*CS;for(let i=0;i<cw;i++){const x=X0+i*CS,k=j*cw+i;Zw(x+(n1[k]-.5)*84,y+(n2[k]-.5)*84,all);const e=Math.min(1,Q[0]/70);z[k]=Q[0]>0?Q[0]+((rdg(n3[k])-.5)*30+(rdg(n4[k])-.5)*15)*e:0;f0[k]=Q[1];h0[k]=Q[2];c0[k]=Math.max(z[k],i&&j?c0[k-cw-1]-CS*1.4142*.62:0);
   if(i>=MG-3&&j>=MG-3&&Q[1]>0){any=true;m0[k]=n5[k];d0[k]=bioSS(.34,.62,bioA(x,y));w0[k]=bioF(x,y);if((a0[k]=alp(x,y))>0)cold=true}else m0[k]=.5}if(j%8===7&&bjOver())yield}
 if(!any)return;for(let k=0;k<n0;k++)c0[k]=sm(1,18,c0[k]-z[k]);
 const i0=Math.floor(x0/S)-2,j0=Math.floor(y0/S)-2,nw=Math.ceil(w/S)+5,nh=Math.ceil(h/S)+5,i1=i0-ci*UP,j1=j0-cj*UP,up=A=>finer(A,cw,ch,i1,j1,nw,nh);
 if(bjOver())yield;const B=up(z),F=up(f0),K=up(h0),C=up(c0);if(bjOver())yield;const M=up(m0),Y=up(d0),O=up(w0),AK=cold?up(a0):null;yield;
 /* the small roughness, more of it on bare rock */
 const A=B.slice(),FF=(f,s)=>field(nw,nh,i0*S,j0*S,S,f,s),N=FF(.027,841),q3=FF(.083,843),q4=FF(.052,833),q5=FF(.105,834);if(bjOver())yield;for(let k=0;k<A.length;k++){N[k]=N[k]*.62+q3[k]*.38;const f=F[k];if(f>.05)A[k]+=((rdg(q4[k])-.5)*5+(q5[k]-.5)*2.6)*sm(.05,.42,f)}
 yield;const I=ggImData(nw,nh),R1=ggImData(nw,nh),R2=ggImData(nw,nh),R3=AK?ggImData(nw,nh):null,D=I.data,E1=R1.data,E2=R2.data,E3=R3&&R3.data,SL=new Float32Array(nw*nh),WS=new Uint8Array(nw*nh),SA=typeof ggCoastStroke==='function'&&NEARSHORE(x0,y0,w,h,260)?shore33(nw,nh,i0,j0,S):null;let rock=false,soft=false,white=false;
 for(let j=1;j<nh-1;j++){for(let i=1;i<nw-1;i++){const k=j*nw+i,f=F[k];if(f<.012)continue;const o=k*4,gx=(A[k+1]-A[k-1])/(2*S),gy=(A[k+nw]-A[k-nw])/(2*S),i3=i<4||i>nw-5?1:4,j3=(j<4||j>nh-5?1:4)*nw,lap=(A[k+i3]+A[k-i3]+A[k+j3]+A[k-j3])/4-A[k];
   let a=dot(D,o,f,K[k],gx,gy,lap,C[k],Y[k],O[k],AK?AK[k]:0,N[k],M[k]);if(a<=0)continue;if(SA&&SA[k]){a*=1-SA[k]/255*(1-sm(.2,.42,f+(N[k]-.5)*.08));D[o+3]=a*255;if(a<.004)continue}SL[k]=ST;const bare=Math.max(ST,sm(.3,.56,f)*.85)*(1-SN*.94);if(SN>.4)WS[k]=1;if(SN>.03){white=true;E3[o+3]=a*SN*255}
   if(bare>.03){rock=true;E1[o+3]=a*bare*255*(1-Y[k]*.42)}const s2=a*(1-bare)*(1-SN);if(s2>.03){soft=true;E2[o+3]=s2*255*(1-Y[k]*.75)}}
  if(j%8===7&&bjOver())yield}
 yield;g.save();g.clip(LAND_P);g.imageSmoothingEnabled=true;const put=(q,im)=>ggBlitData(q,im,3,(i0-.5)*S,(j0-.5)*S,nw*S,nh*S);put(g,I);
 /* tufts on the green slopes, cracks and grain on the rock */
 const tex=(pat,im,op,al)=>{const s=bioScratch(g);s.fillStyle=pat;s.fillRect(x0-8,y0-8,w+16,h+16);s.globalCompositeOperation='destination-in';s.imageSmoothingEnabled=true;put(s,im);s.globalCompositeOperation='source-over';g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation=op;g.globalAlpha=al;g.drawImage(BIO_SCR,0,0);g.restore()};
 if(soft)tex(gpats(g).grass1,R2,'source-over',.9);yield;if(rock){if(!ROCK)yield* rock33();tex(rockPat(g),R1,'overlay',.8)}yield;if(white)tex(gpats(g).snow,R3,'overlay',.55);yield;
 const at=(x,y)=>{const i=Math.round(x/S)-i0,j=Math.round(y/S)-j0;return i<2||j<2||i>=nw-2||j>=nh-2?-1:j*nw+i};
 g.restore();yield;
 /* scrub on the slopes, stones at the foot of the cliffs */
 const bu=[],tu=[],st=[],T=38;
 for(let i=Math.floor((x0-20)/T);i<=Math.floor((x0+w+20)/T);i++)for(let j=Math.floor((y0-20)/T);j<=Math.floor((y0+h+20)/T);j++){const r=h2(i,j,861);if(r>.62)continue;const x=(i+h2(i,j,862))*T,y=(j+h2(i,j,863))*T,k=at(x,y);if(k<0)continue;const f=F[k],t=tAt(x,y);if(f<.05||SA&&SA[k]>50&&f<.42||!(t&1)||t&(2|8|8192)||trailAt(x,y))continue;const dry=Y[k];
  if(SL[k]>.4){if(r<.24&&f<.6)st.push([x,y,2.5+h2(i,j,864)*5,h2(i,j,865),dry]);continue}
  if(WS[k]){if(r<.05)st.push([x,y,3+h2(i,j,864)*5,h2(i,j,865),dry]);continue}
  if(dry>.5){if(r<.36*(1-f))tu.push([x,y,2.2+h2(i,j,864)*3.2])}
  else if(r<.62*(1-sm(.2,.66,f))*(.45+.55*O[k]))bu.push([x,y,5+h2(i,j,864)*7,Math.floor(h2(i,j,865)*3),Math.floor(h2(i,j,866)*4)])}
 g.fillStyle='rgba(24,20,16,.32)';g.beginPath();for(const[x,y,r]of bu){g.moveTo(x+4+r,y+5);g.arc(x+4,y+5,r,0,W2)}for(const[x,y,r]of tu){g.moveTo(x+2+r,y+2);g.arc(x+2,y+2,r,0,W2)}for(const[x,y,r]of st){g.moveTo(x+2+r*1.1,y+3);g.ellipse(x+2,y+3,r*1.1,r*.85,0,0,W2)}g.fill();
 let c=0;for(const[x,y,r,q,v]of bu){ggStampTree(g,ggTreeSprite('',['#3f6b35','#4d7a3c','#5b7c40'][q],20,v,1),x,y,r,0);if(++c%60===0&&bjOver())yield}
 g.fillStyle='rgba(164,150,96,.88)';g.beginPath();for(const[x,y,r]of tu){g.moveTo(x+r,y);g.arc(x,y,r,0,W2)}g.fill();g.fillStyle='rgba(218,206,150,.45)';g.beginPath();for(const[x,y,r]of tu){g.moveTo(x+r*.25,y-r*.25);g.arc(x-r*.2,y-r*.25,r*.45,0,W2)}g.fill();
 for(const[x,y,r,a,d]of st){g.fillStyle=d>.5?'#a85c38':'#979083';g.beginPath();for(let q=0;q<7;q++){const b=a*6+q/7*W2,m=r*(.82+h2(q,Math.round(x),867)*.36);q?g.lineTo(x+Math.cos(b)*m,y+Math.sin(b)*m*.84):g.moveTo(x+Math.cos(b)*m,y+Math.sin(b)*m*.84)}g.closePath();g.fill();g.fillStyle=d>.5?'rgba(255,190,150,.4)':'rgba(255,250,238,.45)';g.beginPath();g.ellipse(x-r*.25,y-r*.28,r*.48,r*.3,a*6,0,W2);g.fill()}};
/* ---------- the big map ---------- */
PK33.map=function(g){const T=36,nx=Math.ceil(WW/T),ny=Math.ceil(WH/T),c=document.createElement('canvas');c.width=nx;c.height=ny;const cg=c.getContext('2d'),B=cg.createImageData(nx,ny),D=B.data,on=new Uint8Array(nx*ny),G2=new Map();
 for(const p of L){const q=toMap(p.x,p.y);p.X33=q[0];p.Y33=q[1]}
 for(const p of L){const R=p.r*1.8+90;for(let i=Math.floor((p.X33-R)/GC);i<=Math.floor((p.X33+R)/GC);i++)for(let j=Math.floor((p.Y33-R)/GC);j<=Math.floor((p.Y33+R)/GC);j++){const k=i*4099+j;let l=G2.get(k);if(!l)G2.set(k,l=[]);l.push(p)}
  /* the dots of the flat picture that a peak can reach, on turned ground too */
  let x0=p.x-R,x1=p.x+R,y0=p.y-R,y1=p.y+R;for(let k=0;k<24;k++){const q=toFlat(p.X33+Math.cos(k/24*W2)*R,p.Y33+Math.sin(k/24*W2)*R);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}
  for(let j=Math.max(0,Math.floor(y0/T));j<=Math.min(ny-1,y1/T);j++)for(let i=Math.max(0,Math.floor(x0/T));i<=Math.min(nx-1,x1/T);i++)on[j*nx+i]=1}
 const H=(x,y,l)=>{Z(x,y,l);return Q[0]>0?Q[0]+rough(x,y,Q[0]):0};
 try{for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(!on[j*nx+i])continue;const x=(i+.5)*T,y=(j+.5)*T,q=moved33(x,y)?toMap(x,y):[x,y],l=G2.get(Math.floor(q[0]/GC)*4099+Math.floor(q[1]/GC));if(!l)continue;
  const z=H(q[0],q[1],l),f=Q[1],hh=Q[2];if(f<=0)continue;const e=22,a=H(q[0]+e,q[1],l),b=H(q[0]-e,q[1],l),c2=H(q[0],q[1]+e,l),d=H(q[0],q[1]-e,l);
  dot(D,(j*nx+i)*4,f,hh,(a-b)/(2*e)*1.25,(c2-d)/(2*e)*1.25,(a+b+c2+d)/4-z,0,bioSS(.34,.62,bioA(x,y)),bioF(x,y),alp(x,y),.5,vnoise(x*.0072,y*.0072,842))}}finally{for(const p of L)delete p.X33}
 cg.putImageData(B,0,0);g.save();g.clip(LAND_P);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,0,0,nx*T,ny*T);g.restore()};
/* the old cut-outs are not drawn any more; landmarks and Mount Caldor keep their own look */
{const _d=drawPeak;drawPeak=function(g,p,det){if(!p.lm&&p.rg!=='named')return;return _d.apply(this,arguments)}}
})();
/* EARLY / LATE */
(function(){if(!window.PK33)return;const alp=PK33.alp;
/* no snow under your feet, on the roads or in the air of low or hot country */
{let off=0;for(const p of PEAKS){const r=p.r*1.6+MS*2;for(let j=Math.max(0,Math.floor((p.y-r)/MS));j<=Math.min(MH-1,(p.y+r)/MS);j++)for(let i=Math.max(0,Math.floor((p.x-r)/MS));i<=Math.min(MW-1,(p.x+r)/MS);i++){const k=j*MW+i;if(TERR[k]&512&&alp((i+.5)*MS,(j+.5)*MS)<.5){TERR[k]&=~512;off++}}}PK33.off=off}
if(typeof HPATHS!=='undefined')for(const h of HPATHS){if(!h.snow)continue;const s=new Path2D();let any=false;const I=h.H.nodes;for(let i=1;i<I.length;i++){const a=NODES[I[i-1]],b=NODES[I[i]];if(tAt((a.x+b.x)/2,(a.y+b.y)/2)&512){s.moveTo(a.x,a.y);s.lineTo(b.x,b.y);any=true}}h.snow=any?s:null}
if(typeof coldAt==='function'){const _c=coldAt;coldAt=function(x,y){const k=alp(x,y);return k<=0?0:k*_c.apply(this,arguments)}}
console.log('peaks33:',PK33.n,'peaks, snow taken off',PK33.off,'cells');
})();
