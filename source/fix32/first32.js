/* Makes the two still pictures the page opens with (first_wide.jpg, first_tall.jpg) from the title picture the game paints itself.
     node source/fix32/first32.js build.html outdir
   Run it again when the title picture changes. Needs Playwright with Chromium, and Python with Pillow for the last step. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
(async()=>{const[,,build,out]=process.argv,br=await chromium.launch();
 for(const[name,w,h,q]of[['first_wide',1440,900,66],['first_tall',640,1100,62]]){const p=await br.newPage({viewport:{width:w,height:h}});
  await p.goto('file://'+path.resolve(build));await p.waitForFunction(()=>window.FACE32&&window.FILM32&&typeof drawKeyArt==='function'&&document.readyState==='complete',null,{timeout:90000});
  await p.evaluate(([w,h])=>{FACE32.raw=1;const c=document.getElementById('keyart');c.parentNode.style.cssText='position:fixed;left:0;top:0;width:'+w+'px;height:'+h+'px;z-index:999';c.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:1;animation:none'},[w,h]);
  await p.waitForFunction(()=>{drawKeyArt(performance.now());return document.querySelector('#title .art').classList.contains('live')},null,{timeout:60000,polling:200});
  const d=await p.evaluate(()=>{drawKeyArt(performance.now());return document.getElementById('keyart').toDataURL('image/png')});fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(d.split(',')[1],'base64'));
  execFileSync('python3',['-c','import sys;from PIL import Image\nm=Image.open(sys.argv[1]).convert("RGBA");b=Image.new("RGBA",m.size,(8,7,11,255));b.alpha_composite(m);b.convert("RGB").save(sys.argv[2],quality=int(sys.argv[3]),optimize=True,progressive=True,subsampling=2)',path.join(out,name+'.png'),path.join(out,name+'.jpg'),String(q)]);
  console.log(name,fs.statSync(path.join(out,name+'.jpg')).size);await p.close()}
 await br.close()})();
