// A tiny software 2D canvas: enough of Path2D / fill / stroke / getImageData for the engine's terrain rasters.
'use strict';
const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
const ap=(m,x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];
class Path2D{constructor(p){this.subs=[];this.cur=null;if(p&&p.subs)for(const s of p.subs)this.subs.push({pts:s.pts.slice(),closed:s.closed})}
 _pt(x,y){if(!this.cur){this.cur={pts:[],closed:false};this.subs.push(this.cur)}this.cur.pts.push([x,y])}
 _last(){return this.cur&&this.cur.pts.length?this.cur.pts[this.cur.pts.length-1]:[0,0]}
 moveTo(x,y){this.cur={pts:[[x,y]],closed:false};this.subs.push(this.cur)}
 lineTo(x,y){this._pt(x,y)}
 closePath(){if(this.cur){this.cur.closed=true;const f=this.cur.pts[0];this.cur={pts:[f.slice()],closed:false};this.subs.push(this.cur)}}
 quadraticCurveTo(cx,cy,x,y){const[x0,y0]=this._last();const n=8;for(let i=1;i<=n;i++){const t=i/n,u=1-t;this._pt(u*u*x0+2*u*t*cx+t*t*x,u*u*y0+2*u*t*cy+t*t*y)}}
 bezierCurveTo(c1x,c1y,c2x,c2y,x,y){const[x0,y0]=this._last();const n=10;for(let i=1;i<=n;i++){const t=i/n,u=1-t;this._pt(u*u*u*x0+3*u*u*t*c1x+3*u*t*t*c2x+t*t*t*x,u*u*u*y0+3*u*u*t*c1y+3*u*t*t*c2y+t*t*t*y)}}
 arcTo(x1,y1,x2,y2){this._pt(x1,y1)}
 arc(cx,cy,r,a0,a1,ccw){this.ellipse(cx,cy,r,r,0,a0,a1,ccw)}
 ellipse(cx,cy,rx,ry,rot,a0,a1,ccw){let d=a1-a0;if(ccw){if(d>0)d-=Math.PI*2}else if(d<0)d+=Math.PI*2;if(Math.abs(a1-a0)>=Math.PI*2-1e-9)d=ccw?-Math.PI*2:Math.PI*2;
  const n=Math.max(12,Math.ceil(Math.abs(d)/(Math.PI*2)*48)),c=Math.cos(rot),s=Math.sin(rot);for(let i=0;i<=n;i++){const a=a0+d*i/n,ex=Math.cos(a)*rx,ey=Math.sin(a)*ry;this._pt(cx+ex*c-ey*s,cy+ex*s+ey*c)}}
 rect(x,y,w,h){this.moveTo(x,y);this.lineTo(x+w,y);this.lineTo(x+w,y+h);this.lineTo(x,y+h);this.closePath()}
 roundRect(x,y,w,h){this.rect(x,y,w,h)}
 addPath(p){for(const s of p.subs)this.subs.push({pts:s.pts.slice(),closed:s.closed});this.cur=null}}
function makeCtx(cv){
 const st={m:[1,0,0,1,0,0],lw:1,stack:[]};let path=new Path2D();
 const W=()=>cv.width,H=()=>cv.height;let buf=null;const B=()=>{if(!buf||buf.w!==W()||buf.h!==H()){buf=new Uint8Array(W()*H());buf.w=W();buf.h=H()}return buf};
 let val=255;const colVal=c=>{if(typeof c!=='string')return 255;c=c.trim().toLowerCase();if(c==='#000'||c==='#000000'||c==='black'||c.startsWith('rgba(0,0,0')||c==='rgb(0,0,0)')return 0;return 255};
 const ctx={canvas:cv,
  get lineWidth(){return st.lw},set lineWidth(v){st.lw=v},
  set fillStyle(v){ctx._fs=v},get fillStyle(){return ctx._fs},set strokeStyle(v){ctx._ss=v},get strokeStyle(){return ctx._ss},
  globalCompositeOperation:'source-over',
  save(){st.stack.push({m:st.m.slice(),lw:st.lw,fs:ctx._fs,ss:ctx._ss,gco:ctx.globalCompositeOperation})},
  restore(){const s=st.stack.pop();if(s){st.m=s.m;st.lw=s.lw;ctx._fs=s.fs;ctx._ss=s.ss;ctx.globalCompositeOperation=s.gco}},
  setTransform(a,b,c,d,e,f){if(typeof a==='object')st.m=[a.a,a.b,a.c,a.d,a.e,a.f];else st.m=[a,b,c,d,e,f]},
  resetTransform(){st.m=[1,0,0,1,0,0]},
  transform(a,b,c,d,e,f){st.m=mul(st.m,[a,b,c,d,e,f])},
  scale(x,y){st.m=mul(st.m,[x,0,0,y,0,0])},translate(x,y){st.m=mul(st.m,[1,0,0,1,x,y])},rotate(a){const c=Math.cos(a),s=Math.sin(a);st.m=mul(st.m,[c,s,-s,c,0,0])},
  beginPath(){path=new Path2D()},moveTo(x,y){path.moveTo(x,y)},lineTo(x,y){path.lineTo(x,y)},closePath(){path.closePath()},quadraticCurveTo(...a){path.quadraticCurveTo(...a)},bezierCurveTo(...a){path.bezierCurveTo(...a)},
  arc(...a){path.arc(...a)},ellipse(...a){path.ellipse(...a)},rect(...a){path.rect(...a)},arcTo(...a){path.arcTo(...a)},roundRect(...a){path.rect(...a)},
  fillRect(x,y,w,h){const p=new Path2D();p.rect(x,y,w,h);ctx.fill(p)},
  clearRect(x,y,w,h){const v=ctx._fs;ctx._fs='#000';ctx.fillRect(x,y,w,h);ctx._fs=v},
  fill(p){if(!(p instanceof Path2D))p=path;val=colVal(ctx._fs);if(ctx.globalCompositeOperation==='destination-out')val=0;const b=B(),w=W(),h=H();
   const edges=[];for(const s of p.subs){const q=s.pts.map(([x,y])=>ap(st.m,x,y));if(q.length<2)continue;for(let i=0;i<q.length;i++){const a=q[i],c=q[(i+1)%q.length];if(a[1]!==c[1])edges.push(a[1]<c[1]?[a[0],a[1],c[0],c[1],1]:[c[0],c[1],a[0],a[1],-1])}}
   if(!edges.length)return;let y0=Infinity,y1=-Infinity;for(const e of edges){y0=Math.min(y0,e[1]);y1=Math.max(y1,e[3])}
   const j0=Math.max(0,Math.floor(y0)),j1=Math.min(h-1,Math.ceil(y1));
   for(let j=j0;j<=j1;j++){const yc=j+.5,xs=[];for(const e of edges)if(yc>=e[1]&&yc<e[3]){xs.push([e[0]+(yc-e[1])/(e[3]-e[1])*(e[2]-e[0]),e[4]])}
    if(!xs.length)continue;xs.sort((a,b)=>a[0]-b[0]);let wn=0;for(let k=0;k<xs.length-1;k++){wn+=xs[k][1];if(wn!==0){const i0=Math.max(0,Math.ceil(xs[k][0]-.5)),i1=Math.min(w-1,Math.floor(xs[k+1][0]-.5));for(let i=i0;i<=i1;i++)b[j*w+i]=val}}}},
  stroke(p){if(!(p instanceof Path2D))p=path;val=colVal(ctx._ss);if(ctx.globalCompositeOperation==='destination-out')val=0;const b=B(),w=W(),h=H();const sc=Math.sqrt(Math.abs(st.m[0]*st.m[3]-st.m[1]*st.m[2])),r=Math.max(.5,st.lw*sc/2);
   for(const s of p.subs){const q=s.pts.map(([x,y])=>ap(st.m,x,y));if(s.closed&&q.length>1)q.push(q[0]);if(q.length===1)q.push(q[0]);
    for(let k=0;k<q.length-1;k++){const[ax,ay]=q[k],[bx,by]=q[k+1];const i0=Math.max(0,Math.floor(Math.min(ax,bx)-r)),i1=Math.min(w-1,Math.ceil(Math.max(ax,bx)+r)),j0=Math.max(0,Math.floor(Math.min(ay,by)-r)),j1=Math.min(h-1,Math.ceil(Math.max(ay,by)+r));
     const dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1e-9,r2=r*r;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const px=i+.5,py=j+.5;let t=((px-ax)*dx+(py-ay)*dy)/l2;t=t<0?0:t>1?1:t;const ex=px-ax-dx*t,ey=py-ay-dy*t;if(ex*ex+ey*ey<=r2)b[j*w+i]=val}}}},
  getImageData(x,y,w,h){const b=B(),W0=W(),d=new Uint8ClampedArray(w*h*4);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=b[(y+j)*W0+(x+i)]||0;const o=(j*w+i)*4;d[o]=d[o+1]=d[o+2]=v;d[o+3]=255}return{data:d,width:w,height:h}},
  measureText(t){return{width:String(t).length*7}},
  createLinearGradient(){return{addColorStop(){}}},createRadialGradient(){return{addColorStop(){}}},createPattern(){return{setTransform(){}}},
  drawImage(){},putImageData(){},clip(){},fillText(){},strokeText(){},setLineDash(){},createImageData(w,h){return{data:new Uint8ClampedArray(w*h*4),width:w,height:h}},isPointInPath(){return false}};
 return new Proxy(ctx,{get(t,k){if(k in t)return t[k];if(typeof k==="string"&&/^[a-z]/.test(k)&&!/^(then|toJSON)$/.test(k))return function(){return k==="createPattern"||k.startsWith("create")?{addColorStop(){},setTransform(){}}:k==="measureText"?{width:10}:undefined};return undefined},set(t,k,v){t[k]=v;return true}});}
module.exports={Path2D,makeCtx};
