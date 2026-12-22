/* used by fast28.py.  node bake28.js bake page.html  -> the map shapes as JSON
                       node bake28.js check a.html b.html -> exit 1 unless both pages build the same map */
const {chromium}=require('playwright');const [,,cmd,a,b]=process.argv;
(async()=>{const br=await chromium.launch();
const open=async f=>{const p=await br.newPage({viewport:{width:1280,height:800}});await p.addInitScript(()=>{window.__M=[];window.BAKE_REC=m=>{const r=mRuns(m);let s='',at=0;const v=x=>{while(x>127){s+=String.fromCharCode(x&127|128);x>>>=7}s+=String.fromCharCode(x)};for(let q=0;q<r.length;q+=2){v(r[q]-at);v(r[q+1]);at=r[q]+r[q+1]}window.__M.push(btoa(s))}});
 await p.goto('file://'+f,{waitUntil:'load',timeout:180000});return p};
let code=0;
if(cmd==='bake'){const p=await open(a);process.stdout.write(JSON.stringify(await p.evaluate(()=>({mw:MW,mh:MH,m:window.__M}))))}
else{const sum=()=>{const h=x=>{let v=2166136261;for(let i=0;i<x.length;i++)v=Math.imul(v^x[i],16777619);return v>>>0},t=s=>h(new TextEncoder().encode(s));
  return{terrain:h(TERR),trails:h(TRAILM),roadmask:h(ROADMASK),heights:h(new Uint8Array(HGT.buffer)),rivers:t(JSON.stringify(RIVERS.map(r=>[r.p,r.w]))),trailLines:t(JSON.stringify(TRAILS.map(r=>r.pts))),roads:t(JSON.stringify(NODES.map(n=>[n.x,n.y]))),bridges:BRIDGES.length}};
 const A=await(await open(a)).evaluate(sum),B=await(await open(b)).evaluate(sum);for(const k in A){const same=A[k]===B[k];console.log((same?'same ':'DIFFERENT ')+k,A[k],B[k]);if(!same)code=1}}
await br.close();process.exit(code)})();
