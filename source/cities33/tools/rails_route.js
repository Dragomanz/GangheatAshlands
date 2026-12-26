const fs=require('fs');const X=JSON.parse(fs.readFileSync('ex.json'));const{w,h,G}=X,F=Uint8Array.from(X.f),N=w*h;
const CB={};for(const c of X.cities)CB[c.n]=c;const T={};for(const t of X.towns)T[t[0]]=t;
// distance to highway centre, up to 400
const HD=new Float32Array(N).fill(9e9);const seg=(x0,y0,x1,y1,R,fn)=>{const i0=Math.max(0,(Math.min(x0,x1)-R)/G|0),i1=Math.min(w-1,(Math.max(x0,x1)+R)/G|0),j0=Math.max(0,(Math.min(y0,y1)-R)/G|0),j1=Math.min(h-1,(Math.max(y0,y1)+R)/G|0),dx=x1-x0,dy=y1-y0,l=dx*dx+dy*dy||1;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=(i+.5)*G,y=(j+.5)*G,t=Math.max(0,Math.min(1,((x-x0)*dx+(y-y0)*dy)/l));fn(j*w+i,Math.hypot(x-x0-dx*t,y-y0-dy*t))}};
for(const H of X.hw){if(/^SH(5|14|15)/.test(H.n)&&0)continue;for(let i=1;i<H.p.length;i++)seg(...H.p[i-1],...H.p[i],420,(k,d)=>{if(d<HD[k])HD[k]=d})}
const SUB=new Uint8Array(N);for(const e of X.er){if(e[0]===1)seg(e[1],e[2],e[3],e[4],190,(k,d)=>{if(d<175)SUB[k]=1});}
const LK=new Uint8Array(N);for(const q of X.pk||[]){const r=q[2]*.8;for(let j=Math.max(0,(q[1]-r)/G|0);j<=Math.min(h-1,(q[1]+r)/G|0);j++)for(let i=Math.max(0,(q[0]-r)/G|0);i<=Math.min(w-1,(q[0]+r)/G|0);i++)if(Math.hypot((i+.5)*G-q[0],(j+.5)*G-q[1])<r)LK[j*w+i]=1}
const CT=new Int8Array(N).fill(-1);X.cities.forEach((c,q)=>{const m=150;for(let j=Math.max(0,(c.y0-m)/G|0);j<=Math.min(h-1,(c.y0+c.h+m)/G|0);j++)for(let i=Math.max(0,(c.x0-m)/G|0);i<=Math.min(w-1,(c.x0+c.w+m)/G|0);i++)CT[j*w+i]=q});
const cost=new Float32Array(N);for(let k=0;k<N;k++){const f=F[k],d=HD[k];let c;if(CT[k]>=0)c=1.6;else if(f&1&&!(f&2))c=1e9;else if(f&8)c=1e9;else if(f&4)c=d<80?16:7;else{c=d<118?5:d<172?1:d<240?1.9:d<420?2.6:3.4;if(f&2)c+=3.5;if(f&32)c+=.5;if(SUB[k])c+=6;if(LK[k])c+=5}cost[k]=c}
const BAD=new Uint8Array(N);for(let k=0;k<N;k++)if(F[k]&8||(F[k]&1&&!(F[k]&2)))BAD[k]=1;const DIL=new Uint8Array(N);for(let j=2;j<h-2;j++)for(let i=2;i<w-2;i++){const k=j*w+i;for(let a=-1;a<=1&&!DIL[k];a++)for(let b=-1;b<=1;b++)if(BAD[k+a*w+b]){DIL[k]=1;break}}
for(let k=0;k<N;k++)if(DIL[k]&&CT[k]<0&&cost[k]<1e8)cost[k]=F[k]&4?cost[k]:1e9;
const D8=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
function leg(a,b,okC){const si=a[0]/G|0,sj=a[1]/G|0,ti=b[0]/G|0,tj=b[1]/G|0;const m=130,i0=Math.max(1,Math.min(si,ti)-m),i1=Math.min(w-2,Math.max(si,ti)+m),j0=Math.max(1,Math.min(sj,tj)-m),j1=Math.min(h-2,Math.max(sj,tj)+m),W=i1-i0+1,H=j1-j0+1;const g=new Float32Array(W*H*8).fill(1e18),from=new Int32Array(W*H*8).fill(-1);
 let hk=[],hv=[];const push=(k,v)=>{let i=hk.length;hk.push(k);hv.push(v);while(i){const p=(i-1)>>1;if(hv[p]<=v)break;hk[i]=hk[p];hv[i]=hv[p];i=p}hk[i]=k;hv[i]=v};const pop=()=>{const r=hk[0],k=hk.pop(),v=hv.pop(),n=hk.length;if(n){let i=0;for(;;){let c=2*i+1;if(c>=n)break;if(c+1<n&&hv[c+1]<hv[c])c++;if(hv[c]>=v)break;hk[i]=hk[c];hv[i]=hv[c];i=c}hk[i]=k;hv[i]=v}return r};
 const hs=(i,j)=>Math.hypot(i-ti,j-tj);for(let d=0;d<8;d++){const s=((sj-j0)*W+si-i0)*8+d;g[s]=0;push(s,hs(si,sj))}const done=new Uint8Array(W*H*8);let end=-1;
 while(hk.length){const s=pop();if(done[s])continue;done[s]=1;const d=s&7,c=s>>3,i=c%W+i0,j=(c/W|0)+j0;if(i===ti&&j===tj){end=s;break}
  for(let q=-1;q<=1;q++){const e=(d+q+8)&7,ni=i+D8[e][0],nj=j+D8[e][1];if(ni<i0||ni>i1||nj<j0||nj>j1)continue;const k=nj*w+ni;let co=cost[k];if(co>1e8)continue;if(CT[k]>=0&&!okC.has(X.cities[CT[k]].n))continue;const L=e&1?1.4142:1,ns=((nj-j0)*W+ni-i0)*8+e,v=g[s]+L*co+(q?1.6:0)*(CT[k]>=0?2:1);if(v<g[ns]){g[ns]=v;from[ns]=s;push(ns,v+hs(ni,nj))}}}
 if(end<0)return null;const out=[];for(let s=end;s>=0;s=from[s]){const c=s>>3;out.push([(c%W+i0+.5)*G,((c/W|0)+j0+.5)*G])}return{p:out.reverse(),c:g[end]}}
const cc=n=>{const c=CB[n];return c?[c.cx,c.cy]:T[n].slice(1)};
const inset=(n,to)=>{const c=CB[n],q=cc(to),dx=q[0]-c.cx,dy=q[1]-c.cy,k=Math.min((c.w/2-150)/Math.abs(dx||1),(c.h/2-150)/Math.abs(dy||1));return[c.cx+dx*k*.6,c.cy+dy*k*.6]};
const LINES=[['The Red Line',['Crossway','Opal Hollow','Redwell','Copperhead','Garrow Gorge','Kestrel']],['Westlander',['Marrin Bay','Goldstone','Longplain Roadhouse','Crossway']],['East Coast Line',['Halden','Yarrowgate','Kingsmere','Port Solano','Surfside','Brightwater']]];
module.exports={X,F,HD,cost,CB,T,CT,w,h,G,SUB,LK,BAD,DIL,LINES,leg,cc,inset};
if(require.main===module){const out={};for(const[n,st]of LINES){let p=[];const ok=new Set(st);for(let i=1;i<st.length;i++){const a=i===1?inset(st[0],st[1]):cc(st[i-1]),b=i===st.length-1?inset(st[i],st[i-1]):cc(st[i]);const t=Date.now(),r=leg(a,b,ok);if(!r){console.log('NO',st[i-1],st[i]);continue}console.log(st[i-1],'->',st[i],r.p.length,r.c|0,Date.now()-t+'ms');p=p.concat(p.length?r.p.slice(1):r.p)}out[n]=p}
fs.writeFileSync('route0.json',JSON.stringify(out))}
