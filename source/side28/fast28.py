#!/usr/bin/env python3
"""Faster loading. Run LAST, on the finished page:  python3 fast28.py ../../index.html [out.html]
   The game used to draw 22 map-wide shapes at every start (land, water, rivers, roads, trails...), read each whole picture back,
   and then look at all 16 million map squares to use it. The answers never change, so they are worked out here once, in a real
   browser (bake28.js, needs node and playwright), and stored in the page as runs of squares. If the map changes, run this again.
   Afterwards bake28.js checks that the baked page ends up with exactly the same map as the live one."""
import re,sys,os,subprocess
here=os.path.dirname(os.path.abspath(__file__));src=sys.argv[1];out=sys.argv[2] if len(sys.argv)>2 else src
h=open(src,encoding='utf-8',newline='').read()
A,B='/*BAKE28*/','/*ENDBAKE28*/'
def rep(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a[:90]);h=h.replace(a,b)
RUN=lambda m:f'for(let Q_=mRuns({m}),q_=0;q_<Q_.length;q_+=2)for(let i=Q_[q_],e_=i+Q_[q_+1];i<e_;i++)'
if A not in h:
    m=re.search(r'function raster\(draw\)\{.*\}\n',h);assert m
    live=m.group(0).rstrip('\n').replace('function raster(draw)','function rasterLive(draw)')
    h=h[:m.start()]+A+"const BAKED=null;"+B+"\n"+live+"""
let BKI=0;
/* the squares a mask covers, as [start,length,start,length...] */
function mRuns(m){if(m.runs)return m.runs;const r=[];for(let i=0;i<m.length;i++)if(m[i]){const s=i;while(i<m.length&&m[i])i++;r.push(s,i-s)}return m.runs=r}
function raster(draw){const k=BKI++;if(!BAKED||BAKED.mw!==MW||BAKED.mh!==MH||!BAKED.m[k]){const m=rasterLive(draw);if(window.BAKE_REC)window.BAKE_REC(m);return m}
 const s=atob(BAKED.m[k]),n=s.length,m=new Uint8Array(MW*MH),r=[];let i=0,at=0;const v=()=>{let x=0,sh=0,c;do{c=s.charCodeAt(i++);x|=(c&127)<<sh;sh+=7}while(c&128);return x};
 while(i<n){at+=v();const l=v();r.push(at,l);m.fill(1,at,at+l);at+=l}m.runs=r;return m}
"""+h[m.end():]
    rep('function orBits(m,bit,andBit,notBit){for(let i=0;i<m.length;i++)if(m[i]&&','function orBits(m,bit,andBit,notBit){'+RUN('m')+'if(')
    h=h.replace('if((!andBit||(TERR[i]&andBit))&&!(notBit','if((!andBit||(TERR[i]&andBit))&&!(notBit')
    rep('for(let i=0;i<TERR.length;i++)if(land[i]&&!wet[i])TERR[i]=1',RUN('land')+'if(!wet[i])TERR[i]=1')
    rep('for(let i=0;i<m.length;i++)if(m[i])TERR[i]=16384;',RUN('m')+'TERR[i]=16384;')
    rep('for(let i=0;i<fl.length;i++)if(fl[i])TERR[i]=1|32768',RUN('fl')+'TERR[i]=1|32768')
    a='for(let i=0;i<m.length;i++)if(m[i]&&(TERR[i]&1)&&!(TERR[i]&2))TRAILM[i]=1';assert h.count(a)==2
    h=h.replace(a,RUN('m')+'if((TERR[i]&1)&&!(TERR[i]&2))TRAILM[i]=1')
    rep('for(let i=0;i<TERR.length;i++)if(M[i]&&(TERR[i]&1)&&!(TERR[i]&(2|64|32768|16384))){TERR[i]=8;n++}',RUN('M')+'if((TERR[i]&1)&&!(TERR[i]&(2|64|32768|16384))){TERR[i]=8;n++}')
    rep('for(let i=0;i<TERR.length;i++)if(oldM[i]&&!newM[i]&&(TERR[i]&8))',RUN('oldM')+'if(!newM[i]&&(TERR[i]&8))')
    rep('for(let i=0;i<TERR.length;i++){if(pool[i]){TERR[i]=8;n++}else if(M[i]&&(TERR[i]&1)',RUN('pool')+'{TERR[i]=8;n++}'+RUN('M')+'{if(!pool[i]&&(TERR[i]&1)')
    rep('for(let j=0;j<MH;j++)for(let i=0;i<MW;i++){const k=j*MW+i;if(!(TERR[k]&1))continue;if(inVolc((i+.5)*MS,(j+.5)*MS))continue;if(HGT[((j*MS/HGS)|0)*HGW+((i*MS/HGS)|0)]>SNOW)TERR[k]|=512}',
        'const hc=new Int32Array(MW);for(let i=0;i<MW;i++)hc[i]=(i*MS/HGS)|0;let lr=-1,any=false;for(let j=0;j<MH;j++){const hr=((j*MS/HGS)|0)*HGW;if(hr!==lr){lr=hr;any=false;for(let c=0;c<=hc[MW-1];c++)if(HGT[hr+c]>SNOW){any=true;break}}if(!any)continue;'
        'for(let i=0;i<MW;i++){if(!(HGT[hr+hc[i]]>SNOW))continue;const k=j*MW+i;if((TERR[k]&1)&&!inVolc((i+.5)*MS,(j+.5)*MS))TERR[k]|=512}}')
else:h=re.sub(re.escape(A)+r'.*?'+re.escape(B),lambda _:A+'const BAKED=null;'+B,h,flags=re.S)
live=os.path.abspath(out)+'.live.html';open(live,'w',encoding='utf-8',newline='').write(h)
try:
    r=subprocess.run(['node',os.path.join(here,'bake28.js'),'bake',live],capture_output=True,text=True)
    assert r.returncode==0 and r.stdout.startswith('{'),r.stderr[-800:]
    j=r.stdout.strip();assert h.count(A+'const BAKED=null;'+B)==1
    h2=h.replace(A+'const BAKED=null;'+B,A+'const BAKED='+j+';'+B)
    tmp=os.path.abspath(out)+'.baked.html';open(tmp,'w',encoding='utf-8',newline='').write(h2)
    c=subprocess.run(['node',os.path.join(here,'bake28.js'),'check',os.path.abspath(src) if A not in open(src,encoding='utf-8').read() else live,tmp],capture_output=True,text=True)
    print(c.stdout,c.stderr[-600:]);assert c.returncode==0,'the baked map is different: nothing written'
    os.replace(tmp,out);print('wrote',out,len(h2),'baked shapes',len(j))
finally:
    for f in(live,os.path.abspath(out)+'.baked.html'):
        if os.path.exists(f):os.remove(f)
