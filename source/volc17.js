/* ================= Mount Caldor, version 1.2 =================
   A proper stratovolcano instead of a flat grey disc:
   - shaded relief: a concave cone lit from the north west, with ridges and gullies that wander down it,
     pale ash near the top, dark basalt lower down and brown ash at the foot
   - a wide jagged crater with stepped walls stained yellow by sulphur, breached where the lava spills out
   - a lava lake covered in black crust plates with glowing gaps between them
   - the lava flows: dark levees, a glowing channel that cools from yellow to dull red as it runs downhill,
     crust rafts riding on it and a glowing lobed toe at the end
   - old black flows from past eruptions, thrown boulders, steam vents with sulphur, burnt trees at the foot
   - live: the lake breathes, bubbles swell and burst, spatter flies, glow pulses run down the flows,
     a bigger dark plume, steam from the vents, ash falling downwind, and an orange glow at night
   The gameplay numbers (VOLC, VFLOWS, the peak) are unchanged; only the lake now burns across its full width. */
(function(){
if(typeof VOLC==='undefined'||typeof paintVolc!=='function')return;
window.VOLC17=1;const V=VOLC,R=V.R,RIM=560,LAKE=255,FLOOR=335,E=R*1.24,N=1280,CS=2*E/N,TAU2=Math.PI*2;
const rimF=a=>RIM*(1+.05*Math.sin(a*5+1.3)+.035*Math.sin(a*11+.4)+.02*Math.sin(a*23+2.1)),edgeF=a=>{let w=1;for(let k=1;k<=4;k++)w+=Math.sin(a*(k*2+1)+7.3*k*1.7)*.035/k;return w*R};
const AB=4096,RIMT=new Float32Array(AB+1),EDGT=new Float32Array(AB+1);for(let k=0;k<=AB;k++){const a=k/AB*Math.PI*2-Math.PI;RIMT[k]=rimF(a);EDGT[k]=edgeF(a)}
const rimR=a=>RIMT[((a+Math.PI)/(Math.PI*2)*AB+.5)|0],edgeR=a=>EDGT[((a+Math.PI)/(Math.PI*2)*AB+.5)|0];
/* value noise that wraps round in x every P cells, so nothing breaks where the angle goes from -180 to 180 degrees */
const pnoise=(x,y,s,P)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),i0=((i%P)+P)%P,i1=(i0+1)%P;return(h2(i0,j,s)*(1-u)+h2(i1,j,s)*u)*(1-v)+(h2(i0,j+1,s)*(1-u)+h2(i1,j+1,s)*u)*v};
const pnoise2=(x,y,s,P)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),i0=((i%P)+P)%P,i1=(i0+1)%P,j0=((j%P)+P)%P,j1=(j0+1)%P;return(h2(i0,j0,s)*(1-u)+h2(i1,j0,s)*u)*(1-v)+(h2(i0,j1,s)*(1-u)+h2(i1,j1,s)*u)*v};
const sstep=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const angD=(a,b)=>{let d=a-b;while(d>Math.PI)d-=TAU2;while(d<-Math.PI)d+=TAU2;return d};
/* the angle at which each lava flow crosses the rim, so the rim can be breached there */
const BREACH=VFLOWS.map(f=>{let best=f[0],bd=1e9;for(const p of f){const d=Math.abs(hyp(p[0]-V.x,p[1]-V.y)-RIM);if(d<bd){bd=d;best=p}}return Math.atan2(best[1]-V.y,best[0]-V.x)});
/* old flows from past eruptions, away from the live ones */
const OLDA=[.45,1.3,3.05,4.5,6.05];

function H(x,y,r,a,rr,er){let h;RV=.5;
 if(r>=rr){const t=Math.min(1,(r-rr)/(er*1.03-rr));h=(1-t)*Math.sqrt(1-t)*Math.sqrt(Math.sqrt(1-t))+.03*Math.exp(-Math.pow((r-rr)/85,2));
  const env=Math.pow(Math.sin(Math.PI*Math.min(1,t*1.12)),.8),A=(a+Math.PI)/TAU2,wp=(pnoise(A*6,r*.0016,70,6)-.5)*.9;
  const rg=(f,fr,s2)=>{const v=1-Math.abs(pnoise(A*f+wp,r*fr,s2,f)*2-1);return v*v};
  const rv=rg(14,.0013,71)*.13+rg(33,.0026,69)*.05+rg(70,.005,68)*.016;RV=rv/.196;h+=rv*env;
  h+=(vnoise(x*.012,y*.012,72)-.5)*.018*(1-t*.5)+(vnoise(x*.04,y*.04,73)-.5)*.006}
 else{const u=r/rr,fl=FLOOR/rr;if(u<=fl)h=(r<LAKE+10?.585:.6)+(vnoise(x*.03,y*.03,74)-.5)*.006;
  else{const w=(u-fl)/(1-fl),s=w*3,st=Math.floor(s),ws=(st+sstep(.25,1,s-st))/3,w2=.55*ws+.45*w;h=.6+.4*Math.pow(w2,1.25)+(vnoise(x*.02,y*.02,75)-.5)*.012+.03*Math.exp(-Math.pow((r-rr)/70,2))}}
 if(r>RIM-520&&r<RIM+520)for(const b of BREACH){let d=a-b;if(d>Math.PI)d-=TAU2;else if(d<-Math.PI)d+=TAU2;d*=r;if(d>-260&&d<260){const q=d/75,w=(r-RIM)/170;h-=.1*Math.exp(-q*q-w*w)}}
 return h}

let RELIEF=null,OLDM=null,RV=0;
function oldMask(){const M=512,c=document.createElement('canvas');c.width=c.height=M;const g=c.getContext('2d');g.scale(M/(2*E),M/(2*E));g.translate(E,E);g.fillStyle='#fff';
 OLDA.forEach((a0,oi)=>{let a=a0;const len=R*(.8+h2(oi,1,816)*.25);for(let r=RIM*1.02;r<=len;r+=30){a+=(vnoise(r*.004,oi*7,817)-.5)*.05;const t=(r-RIM)/(len-RIM),w=75+t*85+(vnoise(r*.01,oi,818)-.5)*50;
   for(let q=0;q<3;q++){const o=(h2(oi,r|0,830+q)-.5)*w*.7;g.beginPath();g.arc(Math.cos(a)*r-Math.sin(a)*o,Math.sin(a)*r+Math.cos(a)*o,w*(.6+h2(oi,r|0,833+q)*.35),0,TAU2);g.fill()}}
  for(let k=0;k<4;k++){const b=a0+(h2(oi,k,821)-.5)*.3,d=len-40+h2(oi,k,819)*120;g.beginPath();g.ellipse(Math.cos(b)*d,Math.sin(b)*d,50+h2(oi,k,820)*50,30+h2(oi,k,822)*30,b+h2(oi,k,823),0,TAU2);g.fill()}});
 const D=g.getImageData(0,0,M,M).data,m=new Float32Array(M*M),o=new Float32Array(M*M);for(let k=0;k<M*M;k++)m[k]=D[k*4+3]/255;
 for(let j=2;j<M-2;j++)for(let i=2;i<M-2;i++){let s2=0;for(let dj=-2;dj<=2;dj++)for(let di=-2;di<=2;di++)s2+=m[(j+dj)*M+i+di];o[j*M+i]=s2/25}
 return(x,y)=>{const fx=(x+E)/(2*E)*M-.5,fy=(y+E)/(2*E)*M-.5,i=Math.floor(fx),j=Math.floor(fy);if(i<0||j<0||i>=M-1||j>=M-1)return 0;const u=fx-i,v=fy-j;return(o[j*M+i]*(1-u)+o[j*M+i+1]*u)*(1-v)+(o[(j+1)*M+i]*(1-u)+o[(j+1)*M+i+1]*u)*v}}
function buildRelief(){OLDM=oldMask();
 /* the shape and colours are worked out on a coarse grid, then spread to the fine grid with a rocky grain, and lit */
 const NH=N/3|0,CH=2*E/NH,M=NH*NH,hc=new Float32Array(M),Zc=new Float32Array(M),CR=new Float32Array(M),CG=new Float32Array(M),CB=new Float32Array(M),CA=new Float32Array(M),CL=new Float32Array(M);
 const OLD=[40,34,32],ASH=[152,142,132],MID=[96,86,80],BAS=[72,63,58],LASH=[122,112,102],FOOT=[92,76,63],WALL=[92,76,68],OXW=[118,80,62],FL=[40,31,28],SUL=[188,172,96];
 let cr,cg,cb;const set=p=>{cr=p[0];cg=p[1];cb=p[2]},mx=(p,t)=>{cr+=(p[0]-cr)*t;cg+=(p[1]-cg)*t;cb+=(p[2]-cb)*t},mx2=(p,q,t)=>{cr=p[0]+(q[0]-p[0])*t;cg=p[1]+(q[1]-p[1])*t;cb=p[2]+(q[2]-p[2])*t};
 const IR=new Float32Array(M),IG=new Float32Array(M),IB=new Float32Array(M);
 /* near the rim both the outside and the crater colours are kept, so the fine pass can cut the rim sharply and smoothly */
 const outCol=(x,y,r,a,t,o)=>{if(t<.35)mx2(ASH,MID,t/.35);else if(t<.8){mx2(MID,BAS,(t-.35)/.45);const pa=vnoise(x*.0045,y*.0045,76);if(pa>.55)mx(LASH,Math.min(1,(pa-.55)*3)*.6)}else mx2(BAS,FOOT,Math.min(1,(t-.8)/.2));
   if(t<.3){const su=Math.max(0,pnoise((a+Math.PI)/TAU2*25,r*.01,77,25)-.7)*1.6*(1-t/.3);if(su>0)mx(SUL,Math.min(.22,su))}
   if(o>0)mx(OLD,sstep(.2,.55,o));const ao=.78+.34*RV*(t<1?1:0)+(t<1?0:.12);cr*=ao;cg*=ao;cb*=ao};
 const inCol=(r,a,w)=>{if(w<=0){set(FL);if(r<LAKE+70){const q=1-Math.max(0,r-LAKE)/70;cr+=90*q;cg+=28*q}}
   else{mx2(WALL,OXW,(.5+.5*Math.sin(w*3*Math.PI))*.75);const tt=Math.min(1,w*2.5);cr=FL[0]+(cr-FL[0])*tt;cg=FL[1]+(cg-FL[1])*tt;cb=FL[2]+(cb-FL[2])*tt;
    if(w>.4){const su=Math.max(0,pnoise((a+Math.PI)/TAU2*31,r*.012,78,31)-.66)*1.8;if(su>0)mx(SUL,Math.min(.25,su))}
    if(w>.78)mx(ASH,Math.min(1,(w-.78)/.22)*.55)}};
 for(let j=0;j<NH;j++){const y=-E+(j+.5)*CH;for(let i=0;i<NH;i++){const x=-E+(i+.5)*CH,k=j*NH+i,r=Math.sqrt(x*x+y*y),a=Math.atan2(y,x),rr=rimR(a),er=edgeR(a),o=OLDM(x,y);
  hc[k]=H(x,y,r,a,rr,er)+(o>0?.018*sstep(.15,.6,o):0);let al=1,cl=1;const t=(r-rr)/(er-rr),fl=FLOOR/rr,u=r/rr,w=u<=fl?0:Math.min(1,(u-fl)/(1-fl));
  Zc[k]=r>=rr?t:w-1;
  if(r>=rr-40){outCol(x,y,r,a,Math.max(0,t),o);CR[k]=cr;CG[k]=cg;CB[k]=cb;const F=r/er;if(F>1){const f=(F-1)/.15;al=Math.max(0,1-f)*.9;cl=Math.max(0,1-f*1.6)}}
  if(r<rr+40){inCol(r,a,w);IR[k]=cr;IG[k]=cg;IB[k]=cb}
  if(r<rr-40){CR[k]=IR[k];CG[k]=IG[k];CB[k]=IB[k]}else if(r>=rr+40){IR[k]=CR[k];IG[k]=CG[k];IB[k]=CB[k]}
  CA[k]=al*255;CL[k]=cl}}
 const G=256,grain=new Float32Array(G*G);for(let j=0;j<G;j++)for(let i=0;i<G;i++)grain[j*G+i]=(pnoise2(i/8,j/8,85,32)-.5)*.6+(pnoise2(i/4,j/4,86,64)-.5)*.3+(h2(i,j,87)-.5)*.1;
 const SC=N/NH,I0=new Int32Array(N),UU=new Float32Array(N);for(let i=0;i<N;i++){const f=Math.min(NH-1.001,Math.max(0,(i+.5)/SC-.5));I0[i]=f|0;UU[i]=f-(f|0)}
 const Lx=-.58,Ly=-.58,Lz=.57,Ll=Math.hypot(Lx,Ly,Lz),L0=Lz/Ll,HC=700/(2*CH),GX=new Float32Array(M),GY=new Float32Array(M);
 for(let j=0;j<NH;j++)for(let i=0;i<NH;i++){const k=j*NH+i;GX[k]=(hc[k+(i<NH-1?1:0)]-hc[k-(i>0?1:0)])*HC;GY[k]=(hc[k+(j<NH-1?NH:0)]-hc[k-(j>0?NH:0)])*HC}
 const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),im=g.createImageData(N,N),D=new Uint8ClampedArray(N*N*4),GS=700/(2*CS);
 for(let j=0;j<N;j++){const jb=I0[j]*NH,v=UU[j],gj=((j*7)&255)*G,gr0=(j&255)*G,grn=((j+1)&255)*G,grp=((j-1)&255)*G,y=-E+(j+.5)*CS;for(let i=0;i<N;i++){const k=j*N+i,x=-E+(i+.5)*CS,u=UU[i],k0=jb+I0[i],a00=(1-u)*(1-v),a10=u*(1-v),a01=(1-u)*v,a11=u*v;
  const z=Zc[k0]*a00+Zc[k0+1]*a10+Zc[k0+NH]*a01+Zc[k0+NH+1]*a11,ga=(z<0?.007:z<1?.005*(1-z*.5):.002)*GS,gi=gr0+(i&255),ii=gr0+((i+1)&255),im1=gr0+((i-1)&255);
  const hx=GX[k0]*a00+GX[k0+1]*a10+GX[k0+NH]*a01+GX[k0+NH+1]*a11+(grain[ii]-grain[im1])*ga,hy=GY[k0]*a00+GY[k0+1]*a10+GY[k0+NH]*a01+GY[k0+NH+1]*a11+(grain[grn+(i&255)]-grain[grp+(i&255)])*ga;let lum=(-hx*Lx-hy*Ly+Lz)/(Math.sqrt(hx*hx+hy*hy+1)*Ll)/L0;lum=lum<.32?.32:lum>1.55?1.55:lum;
  const cl=CL[k0]*a00+CL[k0+1]*a10+CL[k0+NH]*a01+CL[k0+NH+1]*a11,rp=Math.sqrt(x*x+y*y),cw=rp>RIM*1.2?0:sstep(-4,4,rimR(Math.atan2(y,x))-rp);lum=(1+(lum-1)*cl)*(1-cw)+(.62*lum+.22)*cw;
  const n=grain[gj+((i*13)&255)]*10,q=k*4;
  let fr=CR[k0]*a00+CR[k0+1]*a10+CR[k0+NH]*a01+CR[k0+NH+1]*a11,fg=CG[k0]*a00+CG[k0+1]*a10+CG[k0+NH]*a01+CG[k0+NH+1]*a11,fb=CB[k0]*a00+CB[k0+1]*a10+CB[k0+NH]*a01+CB[k0+NH+1]*a11;
  if(cw>0){fr+=(IR[k0]*a00+IR[k0+1]*a10+IR[k0+NH]*a01+IR[k0+NH+1]*a11-fr)*cw;fg+=(IG[k0]*a00+IG[k0+1]*a10+IG[k0+NH]*a01+IG[k0+NH+1]*a11-fg)*cw;fb+=(IB[k0]*a00+IB[k0+1]*a10+IB[k0+NH]*a01+IB[k0+NH+1]*a11-fb)*cw}
  D[q]=fr*lum+n;D[q+1]=fg*lum+n;D[q+2]=fb*lum+n;D[q+3]=CA[k0]*a00+CA[k0+1]*a10+CA[k0+NH]*a01+CA[k0+NH+1]*a11}}
 im.data.set(D);g.putImageData(im,0,0);return c}

/* ---------- vector detail, built once in world coordinates ---------- */
function crPts(P,step){const out=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)],L=hyp(p2[0]-p1[0],p2[1]-p1[1]),n=Math.max(1,Math.ceil(L/step));
  for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t,f=d=>.5*(2*p1[d]+(-p0[d]+p2[d])*t+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*t2+(-p0[d]+3*p1[d]-3*p2[d]+p3[d])*t3);out.push([f(0),f(1)])}}
 out.push(P[P.length-1].slice());return out}
function polyAround(cx,cy,r,n,s,rough){const p=new Path2D();for(let k=0;k<n;k++){const a=k/n*TAU2,rr=r*(1-rough+h2(s,k,811)*rough*2);k?p.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr):p.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}p.closePath();return p}
function clipHalf(poly,px,py,nx,ny,c){const out=[];for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length],da=A[0]*nx+A[1]*ny-c,db=B[0]*nx+B[1]*ny-c;if(da<=0)out.push(A);if((da<=0)!==(db<=0)){const t=da/(da-db);out.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}}return out}
let VX=null;
function buildVec(){const X={flows:[],old:[],plates:[],open:[],vents:[],bombs:[],trees:[],stains:[],spat:[]};
 /* live flows, smoothed */
 VFLOWS.forEach((f,fi)=>{const p=crPts(f,22),n=p.length,line=new Path2D();p.forEach(([x,y],i)=>i?line.lineTo(x,y):line.moveTo(x,y));
  const chunks=[];for(let i=0;i<n-1;i+=3){const t=i/(n-1),q=new Path2D();q.moveTo(p[i][0],p[i][1]);for(let k=i+1;k<=Math.min(n-1,i+3);k++)q.lineTo(p[k][0],p[k][1]);chunks.push({q,t})}
  const rafts=[];for(let i=4;i<n-2;i++){const t=i/(n-1);if(t<.3||h2(fi,i,812)>t*.7)continue;const dx=p[i+1][0]-p[i-1][0],dy=p[i+1][1]-p[i-1][1],l=hyp(dx,dy)||1,o=(h2(fi,i,813)-.5)*18;
   rafts.push(polyAround(p[i][0]-dy/l*o,p[i][1]+dx/l*o,3+h2(fi,i,814)*4+t*3,6,fi*100+i,.35))}
  const e=p[n-1],d0=p[n-2],ea=Math.atan2(e[1]-d0[1],e[0]-d0[0]),toe=[];for(let k=0;k<5;k++){const a=ea+(k-2)*.55,r=30+h2(fi,k,815)*26;toe.push([e[0]+Math.cos(a)*r*.8,e[1]+Math.sin(a)*r*.8,r])}
  X.flows.push({p,line,chunks,rafts,toe})});
 /* old flows: black tongues that widen and end in lobes */
 OLDA.forEach((a0,oi)=>{let a=a0;const c=[],len=R*(.82+h2(oi,1,816)*.25);for(let r=RIM*1.02;r<=len;r+=40){a+=(vnoise(r*.004,oi*7,817)-.5)*.05;c.push([V.x+Math.cos(a)*r,V.y+Math.sin(a)*r,r])}
  const n=c.length,L=[],Rt=[];c.forEach(([x,y,r],i)=>{const t=i/(n-1),w=40+t*110+(vnoise(i*.3,oi,818)-.5)*40,ax=Math.cos(a0),ay=Math.sin(a0);L.push([x-ay*w,y+ax*w]);Rt.push([x+ay*w,y-ax*w])});
  const P=new Path2D();L.forEach(([x,y],i)=>i?P.lineTo(x,y):P.moveTo(x,y));for(let i=Rt.length-1;i>=0;i--)P.lineTo(Rt[i][0],Rt[i][1]);P.closePath();
  const e=c[n-1];for(let k=0;k<6;k++){const b=a0+(k-2.5)*.4,d=70+h2(oi,k,819)*90;P.addPath(polyAround(e[0]+Math.cos(b)*d,e[1]+Math.sin(b)*d,60+h2(oi,k,820)*50,10,oi*31+k,.18))}
  const rope=new Path2D();for(let i=2;i<n-1;i+=2){const[x,y]=c[i],w=30+i/(n-1)*70;rope.moveTo(x+Math.cos(a0+1.4)*w,y+Math.sin(a0+1.4)*w);rope.quadraticCurveTo(x+Math.cos(a0)*w*.5,y+Math.sin(a0)*w*.5,x+Math.cos(a0-1.4)*w,y+Math.sin(a0-1.4)*w)}
  X.old.push({P,rope})});
 /* lava lake plates: a rough Voronoi of points in the lake */
 const pts=[];for(let k=0;k<2000&&pts.length<80;k++){const a=h2(k,1,821)*TAU2,d=Math.sqrt(h2(k,2,821))*(LAKE-8),x=Math.cos(a)*d,y=Math.sin(a)*d;if(pts.every(q=>hyp(q[0]-x,q[1]-y)>27))pts.push([x,y])}
 pts.forEach(([x,y],pi)=>{let poly=[];for(let k=0;k<10;k++){const a=k/10*TAU2;poly.push([x+Math.cos(a)*70,y+Math.sin(a)*70])}
  for(const q of pts){if(q[0]===x&&q[1]===y)continue;const dx=q[0]-x,dy=q[1]-y,l=hyp(dx,dy);if(l>150)continue;const nx=dx/l,ny=dy/l,gap=1.2+h2(pi,1,822)*2.6;poly=clipHalf(poly,x,y,nx,ny,(x+q[0])/2*nx+(y+q[1])/2*ny-gap)}
  if(poly.length<3)return;const P=new Path2D();poly.forEach(([a,b],i)=>i?P.lineTo(V.x+a,V.y+b):P.moveTo(V.x+a,V.y+b));P.closePath();(h2(pi,2,823)<.07?X.open:X.plates).push({P,s:pi})});
 /* spatter cones and small vents on the crater floor */
 for(let k=0;k<9;k++){const a=h2(k,1,824)*TAU2,d=LAKE+25+h2(k,2,824)*55;X.spat.push([V.x+Math.cos(a)*d,V.y+Math.sin(a)*d,8+h2(k,3,824)*10])}
 /* steam vents with sulphur: on the upper cone and on the crater walls */
 for(let k=0;k<16;k++){const a=k/16*TAU2+h2(k,1,825)*.35,inside=k%3===0,d=inside?FLOOR+40+h2(k,2,825)*(RIM-FLOOR-90):RIM*1.1+h2(k,2,825)*320;if(BREACH.some(b=>Math.abs(angD(a,b))<.2))continue;X.vents.push({x:V.x+Math.cos(a)*d,y:V.y+Math.sin(a)*d,s:k})}
 /* thrown boulders */
 for(let k=0;k<110;k++){const a=h2(k,1,546)*TAU2,d=RIM*1.1+h2(k,2,546)*(R*1.05-RIM*1.1);X.bombs.push({x:V.x+Math.cos(a)*d,y:V.y+Math.sin(a)*d,r:5+h2(k,3,546)*(18-d/R*8),a,c:h2(k,4,546)})}
 /* burnt trees where the ash meets the bush */
 return X}

function paintCaldor(g,det){if(!RELIEF){RELIEF=buildRelief();VX=buildVec()}const X=VX;
 g.save();g.globalAlpha=1;g.drawImage(RELIEF,V.x-E,V.y-E,2*E,2*E);g.lineCap='round';g.lineJoin='round';
 /* old flows */
 if(det)for(const o of X.old){g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=2.5;g.stroke(o.rope)}
 /* live flows: scorched ground, levees, glowing channel cooling downhill, rafts, toe */
 for(const f of X.flows){g.strokeStyle='rgba(22,14,11,.45)';g.lineWidth=200;g.stroke(f.line);g.strokeStyle='#1c1310';g.lineWidth=104;g.stroke(f.line);
  if(det){g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=90;g.stroke(f.line)}
  for(const c of f.chunks){const t=c.t;g.strokeStyle=`rgb(${Math.round(128-48*t)},${Math.round(30-12*t)},${Math.round(12-4*t)})`;g.lineWidth=54-6*t;g.stroke(c.q)}
  for(const c of f.chunks){const t=c.t;g.strokeStyle=`rgb(${Math.round(232-70*t)},${Math.round(92-58*t)},${Math.round(30-16*t)})`;g.lineWidth=34-8*t;g.stroke(c.q)}
  for(const c of f.chunks){if(c.t>.8)continue;const t=c.t/.8;g.strokeStyle=`rgb(255,${Math.round(196-110*t)},${Math.round(90-60*t)})`;g.lineWidth=13-6*t;g.stroke(c.q)}
  if(det){for(const c of f.chunks){if(c.t>.3)continue;g.strokeStyle=`rgba(255,240,170,${.75*(1-c.t/.3)})`;g.lineWidth=4;g.stroke(c.q)}
   g.fillStyle='#2a1913';for(const P of f.rafts)g.fill(P);g.strokeStyle='rgba(255,150,60,.55)';g.lineWidth=1.6;for(const P of f.rafts)g.stroke(P)}
  for(const[x,y,r]of f.toe){g.fillStyle='#1c1310';g.beginPath();g.arc(x,y,r+12,0,TAU2);g.fill()}
  for(const[x,y,r]of f.toe){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'#f06a22');gr.addColorStop(.7,'#a8300f');gr.addColorStop(1,'#3a1a10');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU2);g.fill()}
  if(det)for(const[x,y,r]of f.toe){g.fillStyle='rgba(30,18,14,.85)';for(let k=0;k<4;k++){const a=h2(x|0,k,826)*TAU2,d=r*.5*h2(y|0,k,827);g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,r*.28,0,TAU2);g.fill()}}}
 /* crater floor spatter cones */
 for(const[x,y,r]of X.spat){g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.arc(x+4,y+5,r*1.3,0,TAU2);g.fill();g.fillStyle='#3a2620';g.beginPath();g.arc(x,y,r*1.3,0,TAU2);g.fill();g.fillStyle='#ff8a30';g.beginPath();g.arc(x,y,r*.35,0,TAU2);g.fill()}
 /* the lava lake */
 {const x=V.x,y=V.y;g.fillStyle='#120b09';g.beginPath();g.arc(x,y,LAKE+16,0,TAU2);g.fill();
  const gr=g.createRadialGradient(x,y,0,x,y,LAKE);gr.addColorStop(0,'#ffe08a');gr.addColorStop(.35,'#ff9a26');gr.addColorStop(.8,'#e4501a');gr.addColorStop(1,'#8a240e');g.fillStyle=gr;g.beginPath();g.arc(x,y,LAKE,0,TAU2);g.fill();
  g.save();g.beginPath();g.arc(x,y,LAKE-4,0,TAU2);g.clip();
  for(const pl of X.plates){const s=pl.s;g.fillStyle=s%3===0?'#3a2016':s%3===1?'#2e1a13':'#24140f';g.fill(pl.P)}
  if(det){g.strokeStyle='rgba(255,170,70,.45)';g.lineWidth=1.4;for(const pl of X.plates)g.stroke(pl.P);g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=6;for(const pl of X.plates)g.stroke(pl.P)}
  g.restore();g.strokeStyle='rgba(255,210,110,.85)';g.lineWidth=7;g.beginPath();g.arc(x,y,LAKE-2,0,TAU2);g.stroke()}
 if(det){/* sulphur round the vents */
  for(const v of X.vents){g.fillStyle='rgba(218,192,62,.55)';g.beginPath();for(let q=0;q<9;q++){const b=h2(v.s,q,552)*TAU2,dd=6+h2(v.s,q,553)*20;g.moveTo(v.x+Math.cos(b)*dd+5,v.y+Math.sin(b)*dd);g.arc(v.x+Math.cos(b)*dd,v.y+Math.sin(b)*dd,3+h2(v.s,q,554)*5,0,TAU2)}g.fill();
   g.fillStyle='rgba(250,240,190,.35)';g.beginPath();g.arc(v.x,v.y,11,0,TAU2);g.fill();g.fillStyle='#1e1512';g.beginPath();g.arc(v.x,v.y,4.5,0,TAU2);g.fill()}
  /* boulders */
  for(const b of X.bombs){g.fillStyle='rgba(15,10,8,.38)';g.beginPath();g.ellipse(b.x+5,b.y+6,b.r,b.r*.75,b.a,0,TAU2);g.fill();g.fillStyle=b.c<.5?'#3d3532':'#544a45';g.beginPath();g.ellipse(b.x,b.y,b.r,b.r*.75,b.a,0,TAU2);g.fill();g.fillStyle='rgba(255,240,225,.2)';g.beginPath();g.ellipse(b.x-b.r*.3,b.y-b.r*.3,b.r*.4,b.r*.28,b.a,0,TAU2);g.fill()}
  /* burnt trees */
  if(!X.treesOk&&typeof d11Free==='function'){X.treesOk=1;for(let k=0;k<110;k++){const a=h2(k,1,547)*TAU2,d=edgeR(a)*(.98+h2(k,2,547)*.13),x=V.x+Math.cos(a)*d,y=V.y+Math.sin(a)*d;if(d11Free(x,y,2|64))X.trees.push([x,y,k])}}
  g.strokeStyle='#3a3330';g.lineWidth=2.4;g.beginPath();for(const[x,y,k]of X.trees)for(let q=0;q<5;q++){const b=q/5*TAU2+h2(k,q,548);g.moveTo(x,y);g.lineTo(x+Math.cos(b)*(8+h2(k,q,549)*7),y+Math.sin(b)*(8+h2(k,q,549)*7))}g.stroke();
  g.fillStyle='#2b2422';for(const[x,y]of X.trees){g.beginPath();g.arc(x,y,3,0,TAU2);g.fill()}}
 g.restore()}
paintVolc=paintCaldor;

/* the whole lake burns, not only its middle */
{const _ol=onLava;onLava=function(x,y){if(hyp(x-V.x,y-V.y)<LAKE-6)return true;return _ol(x,y)}}

/* ---------- live ---------- */
const STEAM=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(250,250,245,.9)');gr.addColorStop(.5,'rgba(240,240,235,.35)');gr.addColorStop(1,'rgba(240,240,235,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return c})();
const POP=new Array(8).fill(-1);
drawVolcLive=function(){if(!vis(V.x,V.y,R*.5+900))return;const t=GT;if(!VX)return;ctx.save();ctx.globalCompositeOperation='lighter';
 const pulse=.22+.12*Math.sin(t*1.7)+.05*Math.sin(t*5.3);let gr=ctx.createRadialGradient(V.x,V.y,0,V.x,V.y,LAKE*1.35);gr.addColorStop(0,`rgba(255,170,60,${pulse})`);gr.addColorStop(.75,`rgba(255,110,30,${pulse*.5})`);gr.addColorStop(1,'rgba(255,90,20,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(V.x,V.y,LAKE*1.35,0,TAU2);ctx.fill();
 /* bubbles that swell and burst */
 for(let k=0;k<8;k++){const per=1.5+h2(k,1,801)*1.6,ph0=t/per+h2(k,2,801),cyc=Math.floor(ph0),ph=ph0-cyc,a=h2(k,cyc,802)*TAU2,d=Math.sqrt(h2(k,cyc,803))*LAKE*.85,x=V.x+Math.cos(a)*d,y=V.y+Math.sin(a)*d;
  if(ph<.82){const r=4+ph/.82*16;ctx.fillStyle='rgba(255,226,140,.55)';ctx.beginPath();ctx.arc(x,y,r,0,TAU2);ctx.fill()}
  else{const q=(ph-.82)/.18;ctx.strokeStyle=`rgba(255,220,130,${.7*(1-q)})`;ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,20+q*26,0,TAU2);ctx.stroke();
   if(POP[k]!==cyc&&vis(x,y,200)){POP[k]=cyc;for(let s=0;s<6;s++){const b=Math.random()*TAU2,sp=60+Math.random()*120;part(x,y,Math.cos(b)*sp,Math.sin(b)*sp,.7+Math.random()*.5,3+Math.random()*3,Math.random()<.5?'#ffb02e':'#ff6a1a','ember')}}}}
 /* glow pulses running down each flow */
 for(const f of VX.flows){const p=f.p,n=p.length;for(let q=0;q<3;q++){const k=((t*.18+q/3)%1),i=Math.floor(k*(n-1)),pt=p[i],a=(.32+.12*Math.sin(t*3+i))*(1-k*.6);ctx.fillStyle=`rgba(255,190,80,${a})`;ctx.beginPath();ctx.arc(pt[0],pt[1],22-k*8,0,TAU2);ctx.fill()}}
 ctx.restore()};
{const _sm=drawVolcSmoke;let last=-1;
 drawVolcSmoke=function(){_sm();if(!VX||!vis(V.x,V.y,3200))return;const t=GT,dt=last<0?0:clamp(t-last,0,.1);last=t;
  /* a darker plume column over the lake */
  if(VSMOKE.length<85&&Math.random()<dt*3)VSMOKE.push({x:V.x+(Math.random()-.5)*LAKE*1.2,y:V.y+(Math.random()-.5)*LAKE*1.2,r:90+Math.random()*70,l:0,L:11+Math.random()*6,s:Math.random()*.35});
  /* steam from the vents */
  for(const v of VX.vents){if(!vis(v.x,v.y,160))continue;for(let q=0;q<3;q++){const ph=(t*.35+q/3+h2(v.s,q,828))%1,s=26+ph*70;ctx.globalAlpha=.32*(1-ph)*Math.min(1,ph*6);ctx.drawImage(STEAM,v.x+ph*40-s/2,v.y-ph*60-s/2,s,s)}}
  ctx.globalAlpha=1;
  /* ash falling downwind */
  const d=hyp(cam.x-V.x-900,cam.y-V.y+500);if(d<3400){const W=ctx.canvas.width/cam.z,Hh=ctx.canvas.height/cam.z,x0=cam.x-W/2,y0=cam.y-Hh/2,amt=Math.min(1,(3400-d)/1400);
   ctx.fillStyle='#4a4440';const n=Math.round(90*amt);for(let k=0;k<n;k++){const sp=20+h2(k,1,829)*30,x=x0+(((h2(k,2,829)*W+t*sp*1.6)%W)+W)%W,y=y0+(((h2(k,3,829)*Hh-t*sp*.7+Math.sin(t+k)*20)%Hh)+Hh)%Hh;ctx.globalAlpha=.25+.3*h2(k,4,829);ctx.fillRect(x,y,2.4,2.4)}ctx.globalAlpha=1}}}
/* at night the lake and the flows light up the mountain */
window.volcNightGlow=function(L){if(!VX||!vis(V.x,V.y,R+600))return;const t=GT;ctx.globalAlpha=(.75+.1*Math.sin(t*1.7))*L;ctx.drawImage(GW_FIRE,V.x-LAKE*3.2,V.y-LAKE*3.2,LAKE*6.4,LAKE*6.4);
 for(const f of VX.flows){const p=f.p,n=p.length;for(let i=0;i<n;i+=6){const k=i/(n-1);if(!vis(p[i][0],p[i][1],200))continue;ctx.globalAlpha=.55*L*(1-k*.55);ctx.drawImage(GW_FIRE,p[i][0]-110,p[i][1]-110,220,220)}}
 ctx.globalAlpha=1};
console.log('volc17: Mount Caldor rebuilt, flows',VFLOWS.length,'breaches',BREACH.map(b=>b.toFixed(2)).join(' '));
})();
