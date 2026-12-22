# 1.2x preview bug sweep fixes (Dec 22). Applies to the current full preview page, whatever else it holds.
import sys,json
src,dst=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf-8').read()
if 'fix26:' in s: raise SystemExit('already applied')
def rep(a,b):
    global s
    n=s.count(a)
    if n!=1: raise SystemExit('expected 1 of %r, found %d'%(a[:70],n))
    s=s.replace(a,b)
# 1. the pounamu were written as fixed spots on the old 1x map: put each back at its own place on the 1.2x map
kb=json.load(open('/tmp/f26/kbnew.json'))
i=s.index('{const KB=[');j=s.index('];KIWIS.length=0',i)
s=s[:i]+'{/* fix26: spots moved to the 1.2x map */const KB='+json.dumps(kb,separators=(',',':'))+s[j+1:]
rep("if(!(tAt(x,y)&1)){for(let k=1;k<300;k++){const a=k*2.4,d=k*6,qx=x+Math.cos(a)*d,qy=y+Math.sin(a)*d;if(kiwiOK(qx,qy)){p={x:qx,y:qy};break}}}",
    "if(!(tAt(x,y)&1)||PEAKS.some(q=>Math.abs(q.x-x)<q.r&&hyp(q.x-x,q.y-y)<q.r*.6)){for(let k=1;k<300;k++){const a=k*2.4,d=k*6,qx=x+Math.cos(a)*d,qy=y+Math.sin(a)*d;if(kiwiOK(qx,qy)&&!PEAKS.some(q=>Math.abs(q.x-qx)<q.r&&hyp(q.x-qx,q.y-qy)<q.r*.6)){p={x:qx,y:qy};break}}}")
# 2. fences and outback houses keep off the landmarks (a fence ran straight across Starfall Crater)
rep("var LMK=[];","""var LMK=[];
/* fix26: is a point on a landmark (with a margin)? */
var lmFoot=function(x,y,m){for(const L of LMK){if(Math.abs(x-L.x)>L.R+m+200||Math.abs(y-L.y)>L.R+m+200)continue;
 if(L.k==='crater'){if(hyp(x-L.x,y-L.y)<L.Rr+420+m)return true;continue}
 if(L.k==='mono'||L.k==='wave'){const c=Math.cos(L.ang),s2=Math.sin(L.ang),u=Math.abs((x-L.x)*c+(y-L.y)*s2)/(L.len*.58+m),v=Math.abs(-(x-L.x)*s2+(y-L.y)*c)/(L.wid*.58+m);if(Math.pow(u,2.7)+Math.pow(v,2.7)<1)return true;continue}
 for(const q of L.parts)if(hyp(x-q.x,y-q.y)<q.r*1.35+m)return true}return false};""")
rep("p.push([px,py,d11Free(px,py,D11_BAD)])","p.push([px,py,d11Free(px,py,D11_BAD)&&!lmFoot(px,py,40)])")
rep("if(!d11Free(x+Math.cos(a)*q,y+Math.sin(a)*q,D11_BAD))return false","if(!d11Free(x+Math.cos(a)*q,y+Math.sin(a)*q,D11_BAD)||lmFoot(x+Math.cos(a)*q,y+Math.sin(a)*q,60))return false")

# 4. Starfall Crater: more detail (rays, boulders, gullies, scree, a cracked gypsum floor with trees in the middle)
i=s.index(' function crater(g,p,det){');j=s.index(' function mesa(g,p,det)',i)
s=s[:i]+' '+open('/tmp/f26/crater.js',encoding='utf-8').read().strip()+'\n'+s[j:]
# 5. the Table Hills move west, clear of the salt flat, and sit a little closer together
rep("at(111.61,88.71);put({k:'mesa'","at(103.31,86.38);put({k:'mesa'")
rep("scatter(x,y,4,950,260,400,53,1.25)","scatter(x,y,4,700,260,400,53,1.2)")
# 6. landmark names, the sea stack dots and the furthest-point marker stay off the map until you have been near
rep("for(const m of L){const[a,b]=mp(m.x,m.y);otext(m.n","for(const m of L){if(!m.seen&&typeof fogSeen==='function'&&!fogSeen(m.x,m.y))continue;const[a,b]=mp(m.x,m.y);otext(m.n")
rep("for(const q of ST){const[a,b]=mp(q.x,q.y);","for(const q of ST){if(typeof fogSeen==='function'&&!fogSeen(q.x,q.y))continue;const[a,b]=mp(q.x,q.y);")
rep("const mark=(mp,big)=>{const[a,b]=mp(S.x,S.y);","const mark=(mp,big)=>{if(!S.seen&&typeof fogSeen==='function'&&!fogSeen(S.x,S.y))return;const[a,b]=mp(S.x,S.y);")

# 3. no frostbite in the red centre: its hills are hot red rock with no snow
k=s.rindex('</script>')
if 'life12:' in s:
    L=s.index('/* ================= life12:');k=s.rindex('</script>',0,L)
s=s[:k]+"""</script>
<script>
/* fix26: the red centre's hills carry no snow, so they are not cold either */
(function(){if(typeof coldAt==='function'&&typeof bioA==='function'){const _c=coldAt;coldAt=function(x,y){if(!(tAt(x,y)&512)&&bioA(x,y)>.45)return 0;return _c(x,y)}}
/* fix26: two fitted towers cut from one lot by a thin diagonal gap, at different heights, drew as one roof with a slanted
   tower wall across it. Such a pair now becomes one building over both, at the taller height. */
let merged=0;
if(typeof genLot==='function'&&typeof buildings!=='undefined'){
 const ar=A=>{let a=0;for(let i=0;i<A.length;i++){const p=A[i],q=A[(i+1)%A.length];a+=p[0]*q[1]-q[0]*p[1]}return Math.abs(a/2)};
 const hull=P=>{P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of P){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of P.slice().reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}return lo.slice(0,-1).concat(up.slice(0,-1))};
 const merge=n0=>{const nb=[];for(let k=Math.max(0,n0);k<buildings.length;k++){const b=buildings[k];if(b&&b.k==='pb'&&!b.m26)nb.push(b)}
  for(let i=0;i<nb.length;i++)for(let j=i+1;j<nb.length;j++){const a=nb[i],b=nb[j];if(a.m26||b.m26)continue;if(a.x>b.x+b.w+40||b.x>a.x+a.w+40||a.y>b.y+b.h+40||b.y>a.y+a.h+40)continue;
   const H=hull(a.poly.concat(b.poly)),ha=ar(H);if(ha<1||(ar(a.poly)+ar(b.poly))/ha<.84)continue;
   const big=ar(a.poly)>=ar(b.poly)?a:b,hf=Math.max(a.hf,b.hf);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of H){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
   for(const o of[a,b])Object.assign(o,{poly:H.map(q=>q.slice()),x:x0,y:y0,w:x1-x0,h:y1-y0,cx:(x0+x1)/2,cy:(y0+y1)/2,rad:hyp(x1-x0,y1-y0)/2,hf,roof:big.roof,wall:big.wall,side:big.side,rim:big.rim,deco:big.deco,acs:big.acs,m26:1});merged++}};
 const _gl=genLot;genLot=function(){const n0=buildings.length;const r=_gl.apply(this,arguments);try{merge(n0)}catch(e){}return r};
 try{merge(0)}catch(e){}}
window.FIX26={merged:()=>merged};console.log('fix26: ready')})();
"""+s[k:]
# 7. the map thread's removal of the old dirt tracks, kept just before life12 (which stays last)
nt=open('/mnt/project-files/gangheat-map-1.2x/no-trails/notrails25.js',encoding='utf-8').read().strip()
if 'notrails25:' not in s:
    if 'life12:' in s:
        L=s.index('/* ================= life12:');k=s.rindex('</script>',0,L)
    else: k=s.rindex('</script>')
    s=s[:k]+'</script>\n<script>\n'+nt+'\n'+s[k:]
open(dst,'w',encoding='utf-8').write(s)
print('fix26 ok',len(s))
