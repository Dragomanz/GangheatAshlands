/* highways that wind round the hills: where a highway's line between two waypoints runs into mountains,
   it is re-laid along the easiest way through (a cost map built from the peaks), then smoothed.
   Stretches near towns and cities are left exactly as they were. Deterministic: no random numbers. */
function geoHwyRoute(){const CS=110,out=[];let moved=0;
 const TP=TOWN_LL.map(t=>PJ(t[1],t[2])),nearTown=(x,y,m)=>CITIES.some(C=>x>C.x0-m&&x<C.x0+C.w+m&&y>C.y0-m&&y<C.y0+C.h+m)||TP.some(T=>hyp(T[0]-x,T[1]-y)<m);
 const pk=(x,y)=>{let c=0;for(const p of PEAKS){const R=p.r*1.2+120;if(Math.abs(p.x-x)>R||Math.abs(p.y-y)>R)continue;const d=hyp(p.x-x,p.y-y);if(d<R){const f=1-d/R;c+=(1.5+10*p.h)*f*f}}return c};
 const conflict=(a,b)=>{const L=hyp(b[0]-a[0],b[1]-a[1]);let hits=0;for(let d=0;d<=L;d+=60){const x=lerp(a[0],b[0],d/L),y=lerp(a[1],b[1],d/L);if(pk(x,y)>2.5)hits++}return hits>=3};
 const endPt=e=>e.c?[CBY[e.c].cx,CBY[e.c].cy]:(e.j||e.pt);
 for(const H of HWYS){if(!H.p)continue;const pts=[endPt(H.from),...H.p,endPt(H.to)];const np=[];
  for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];if(i>0)np.push(a);
   if(!conflict(a,b))continue;
   /* A* on a local grid */
   const x0=Math.min(a[0],b[0])-2600,y0=Math.min(a[1],b[1])-2600,W=Math.ceil((Math.abs(b[0]-a[0])+5200)/CS),Hh=Math.ceil((Math.abs(b[1]-a[1])+5200)/CS);if(W*Hh>220000)continue;
   const cost=new Float32Array(W*Hh);for(let j=0;j<Hh;j++)for(let k=0;k<W;k++){const x=x0+k*CS,y=y0+j*CS,t=tAt(x,y);let c=1+pk(x,y);if(!(t&1)&&!(t&8))c+=400;else if(t&(8|128))c+=8;if(t&16384)c+=900;c+=nearTown(x,y,300)?40:0;cost[j*W+k]=c}
   const id=(p)=>{const k=clamp(Math.round((p[0]-x0)/CS),0,W-1),j=clamp(Math.round((p[1]-y0)/CS),0,Hh-1);return j*W+k};
   const s=id(a),g=id(b),G=new Float64Array(W*Hh).fill(1e18),from=new Int32Array(W*Hh).fill(-1),done=new Uint8Array(W*Hh);G[s]=0;
   const heap=[[0,s]];const push=(f,n)=>{heap.push([f,n]);let i2=heap.length-1;while(i2>0){const p2=(i2-1)>>1;if(heap[p2][0]<=heap[i2][0])break;[heap[p2],heap[i2]]=[heap[i2],heap[p2]];i2=p2}};
   const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let i2=0;for(;;){const l=i2*2+1,r=l+1;let m=i2;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r<heap.length&&heap[r][0]<heap[m][0])m=r;if(m===i2)break;[heap[m],heap[i2]]=[heap[i2],heap[m]];i2=m}}return top};
   const gk=g%W,gj=(g/W)|0,hcost=n=>hyp(n%W-gk,((n/W)|0)-gj);
   const DIRS=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414],[2,1,2.236],[1,2,2.236],[-2,1,2.236],[-1,2,2.236],[2,-1,2.236],[1,-2,2.236],[-2,-1,2.236],[-1,-2,2.236]];
   let it=0;while(heap.length&&it++<400000){const[,n]=pop();if(done[n])continue;done[n]=1;if(n===g)break;const k=n%W,j=(n/W)|0;
    for(const[dx,dy,dl]of DIRS){const k2=k+dx,j2=j+dy;if(k2<0||j2<0||k2>=W||j2>=Hh)continue;const m=j2*W+k2;if(done[m])continue;const c=G[n]+dl*(cost[n]+cost[m])*.5;if(c<G[m]){G[m]=c;from[m]=n;push(c+hcost(m),m)}}}
   if(from[g]<0)continue;const path=[];for(let n=g;n!==-1;n=from[n])path.push([x0+(n%W)*CS,y0+((n/W)|0)*CS]);path.reverse();
   /* simplify (keeps the bends), then space the new waypoints out */
   const rdp=(P,eps)=>{if(P.length<3)return P;let dm=0,im=0;const A=P[0],B=P[P.length-1],L=hyp(B[0]-A[0],B[1]-A[1])||1;for(let q=1;q<P.length-1;q++){const d=Math.abs((B[0]-A[0])*(A[1]-P[q][1])-(A[0]-P[q][0])*(B[1]-A[1]))/L;if(d>dm){dm=d;im=q}}return dm>eps?rdp(P.slice(0,im+1),eps).slice(0,-1).concat(rdp(P.slice(im),eps)):[A,B]};
   /* smooth the bends (Chaikin), give up if the way round is a long detour, then space the waypoints evenly */
   let sp=rdp(path,90);for(let r=0;r<3;r++){const q=[sp[0]];for(let i2=0;i2<sp.length-1;i2++){const A=sp[i2],B=sp[i2+1];q.push([A[0]*.75+B[0]*.25,A[1]*.75+B[1]*.25],[A[0]*.25+B[0]*.75,A[1]*.25+B[1]*.75])}q.push(sp[sp.length-1]);sp=q}
   let len=0;for(let i2=1;i2<sp.length;i2++)len+=hyp(sp[i2][0]-sp[i2-1][0],sp[i2][1]-sp[i2-1][1]);if(len>hyp(b[0]-a[0],b[1]-a[1])*1.3)continue;
   const keep=[];let acc=0,lastd=0;for(let i2=1;i2<sp.length;i2++){acc+=hyp(sp[i2][0]-sp[i2-1][0],sp[i2][1]-sp[i2-1][1]);if(acc-lastd<460)continue;lastd=acc;const p=sp[i2];if(len-acc<460)break;if(nearTown(p[0],p[1],900))continue;keep.push(p)}
   if(keep.length){np.push(...keep);moved++;out.push(H.n)}}
  H.p=np}
 console.log('geo13 highways re-laid round the hills:',moved,'stretches',[...new Set(out)].join(', '));}
geoHwyRoute();
