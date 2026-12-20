# geo12: more shape to the island without moving any town, shop or mission.
# Bays are cut with extra channels (the coastline itself is unchanged), new islands sit inside the old world bounds,
# the two new ranges run on their own random seed, and the new roads are added after all the towns are generated.
# Usage: python3 geo12_patch.py index.html   (run once, on a page that doesn't have it yet)
import sys,os
def patch(s):
    def rep(a,b):
        nonlocal s
        assert s.count(a)==1,(a[:60],s.count(a))
        s=s.replace(a,b)
    # bays and sounds cut into the coast (the coastline itself is unchanged, so towns and missions stay put)
    # bays: spliced into the finished coastline (see geo12_bays.js), so the surf and beaches follow them
    rep("const COAST=coastDetail(COAST_LL,11,true);",
        open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'geo12_bays.js')).read()+"const COAST=geoBays(coastDetail(COAST_LL,11,true));")
    # islands
    rep("const ISLAND_LL=[{n:'Wrenhold',p:FCA([[146,137],[149,135.8],[152,135.5],[155,135.8],[157,136.5],[159.5,138.5],[161,141],[160,143.8],[158,146],[155,147.4],[152,148],[149.4,147.4],[147,146],[145.6,143.6],[145,141],[145.3,139]])}];",
        "const ISLAND_LL=[{n:'Wrenhold',p:FCA([[146,137],[149,135.8],[152,135.5],[155,135.8],[157,136.5],[159.5,138.5],[161,141],[160,143.8],[158,146],[155,147.4],[152,148],[149.4,147.4],[147,146],[145.6,143.6],[145,141],[145.3,139]])},\n"
        " {n:'Melba Island',p:FCA([[66,9.4],[69,8],[72.6,7.8],[76,8.6],[78.4,10],[77.6,12],[74.4,12.6],[71,12.4],[67.6,11.8]])},\n"
        " {n:'Gull Island',p:FCA([[111.4,25.6],[113.6,24.8],[115.8,25.8],[116.2,28.2],[114.6,29.8],[112.4,29.4],[111,27.6]])},\n"
        " {n:'Long Sand Island',p:FCA([[159.6,49.4],[161.8,49.2],[164.6,51.4],[167.6,54.2],[170.6,57.4],[173.4,60.6],[175.4,64],[176.2,67.6],[175.6,71.2],[174,73.2],[172.4,72.6],[171.6,70],[171,67],[169.6,64],[167.4,61],[165,57.6],[162.6,54.4],[160.6,52]])},\n"
        " {n:'Roo Island',p:FCA([[97.6,124.6],[101,123.6],[105.6,123.8],[108.6,125],[107.4,127.2],[102.4,127.8],[98.4,126.8]])}];")
    # new ranges in open country
    rep(" {n:'Pinnacle Hills',h:[.18,.35],r:[180,280],w:.25,step:.85,p:FCA([[22,92],[23,102],[24,112]])}];",
        " {n:'Pinnacle Hills',h:[.18,.35],r:[180,280],w:.25,step:.85,p:FCA([[22,92],[23,102],[24,112]])},\n"
        " {n:'Iron Range',extra:1,h:[.2,.4],r:[200,300],w:.3,step:.8,p:FCA([[33,61],[37,62.5],[41,64],[43,66]])},\n"
        " {n:'Ochre Range',extra:1,h:[.18,.36],r:[180,280],w:.28,step:.85,p:FCA([[53,85],[58,86],[63,86.6],[67,86]])}];")
    rep("{sd=4242;for(const Rg of RANGES){",
        "{sd=4242;let __sdx=null;for(const Rg of RANGES){if(Rg.extra&&__sdx===null){__sdx=sd;sd=777001}")
    rep(" /* Aoraki / Mt Cook", " if(__sdx!==null)sd=__sdx;\n /* Aoraki / Mt Cook")
    # stunt ramps are saved by their number, so the new roads get none (old saves keep their ramps)
    rep("for(const H of HWYS){const L=H.nodes;if(!L||L.length<10)continue;let done=0;","for(const H of HWYS){const L=H.nodes;if(!L||L.length<10||H.x)continue;let done=0;")
    # opals are saved by their number: keep the live game's opals exactly where they were (only nudged if now in water)
    rep("KIWIS.push({x,y,trail:1,id:KIWIS.length})}}","KIWIS.push({x,y,trail:1,id:KIWIS.length})}}\n{const KB=[[50144,24873],[47910,23052],[35620,33012],[37107,31572],[5422,31271],[7102,30243],[21517,8272],[24725,10362],[22892,7166],[22892,8250],[50819,22896],[49503,23696],[26194,23637],[26194,22837],[4183,30875],[5783,30475],[40042,37714],[41526,38514],[34312,35527],[34596,36211],[34606,17502],[26149,14667],[21894,30584],[30018,16459],[15671,12175],[13432,28575],[28732,28323],[19678,30739],[34209,25554],[40783,30908],[44402,16787],[30463,32232],[29761,12163],[36494,17454],[46296,34359],[6355,18777],[33881,31192],[51636,26770],[43714,14456],[49009,21323],[17847,7011,1],[45431,32761,1],[32580,27907,1]];KIWIS.length=0;for(const[x,y,tr]of KB){let p={x,y};if(!(tAt(x,y)&1)){for(let k=1;k<300;k++){const a=k*2.4,d=k*6,qx=x+Math.cos(a)*d,qy=y+Math.sin(a)*d;if(kiwiOK(qx,qy)){p={x:qx,y:qy};break}}}if(tr)p.trail=1;p.id=KIWIS.length;KIWIS.push(p)}}")
    rep("const ROADMASK=raster(", open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'geo12_roads.js')).read()+"const ROADMASK=raster(")
    # highways re-laid round the hills (geo13_hwy.js), before the road network is built
    rep("const HWY_NODES=[];",open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'geo13_hwy.js')).read()+"const HWY_NODES=[];")
    # every highway gets a state highway number, most important first
    rep("const HWYS=HWY_LL.map(", "{const SHN={'Coast Highway':'SH1 Coast Highway','Red Spine':'SH2 Red Spine','Outback Way':'SH3 Outback Way','Silver Road':'SH4 Silver Road','Goldstone Road':'SH5 Goldstone Road','Snowy Gap Road':'SH6 Snowy Gap Road','Caldor Road':'SH10 Caldor Road','Cobalt Track':'SH13 Cobalt Track','Salt Lake Track':'SH14 Salt Lake Track','Sentinel Track':'SH15 Sentinel Track','Coral Road':'SH16 Coral Road'};for(const h of HWY_LL)if(SHN[h.n])h.n=SHN[h.n]}\nconst HWYS=HWY_LL.map(")
    # rivers wander (geo13_rivers.js), before the land and water are drawn into the terrain map
    rep("const RIVERS=RIVER_LL.map(r=>({n:r.n,w:r.w,bed:r.bed||0,p:r.p.map(PJP)}));","const RIVERS=RIVER_LL.map(r=>({n:r.n,w:r.w,bed:r.bed||0,p:r.p.map(PJP)}));\n"+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'geo13_rivers.js')).read())
    # a new city on Long Sand Island (added after the map warp is worked out, so nothing else on the map moves)
    rep("const KM0=LATK/111.2;","const KM0=LATK/111.2;/*geo13 city*/")
    rep("const PROJ0=(la,lo)=>","MINOR_DEF.push(CDEF('lsi','Sandport',173.2,66.2,3,2,.2,500));\nconst PROJ0=(la,lo)=>")
    # seed checkpoints: after the steps the new land touches, the random sequence carries on exactly as in the live game
    rep("const HELI_TOWNS=['Caldor Springs'","sd=817718688;\nconst HELI_TOWNS=['Caldor Springs'")
    rep("{const ends=TRAILS.filter(","sd=3969488956;\n{const ends=TRAILS.filter(")
    # fit14: polygon buildings (kind 'pb') in the building pass, the base shading, the shadow pass and a paved apron
    rep("for(const o of vb)if(o.k==='b'||o.k==='r')tall.push(o);","for(const o of vb)if(o.k==='b'||o.k==='r'||o.k==='pb')tall.push(o);")
    rep("for(const b of tall){if(b.k==='b'){","for(const b of tall){if(b.k==='pb'){if(vis(b.cx,b.cy,b.rad*(1+b.hf)+b.hf*900))drawPolyB(b)}else if(b.k==='b'){")
    rep("ctx.fillStyle='rgba(8,10,20,.09)';ctx.beginPath();for(const b of vb){k=zk(b);if(b.k==='b'&&!b.indoor){ctx.rect(X(b.x-9),Y(b.y-9),(b.w+18)*k,(b.h+18)*k);ctx.rect(X(b.x-4),Y(b.y-4),(b.w+8)*k,(b.h+8)*k)}else if(b.k==='r')",
        "if(typeof polyAprons==='function')polyAprons(vb);ctx.fillStyle='rgba(8,10,20,.09)';ctx.beginPath();for(const b of vb){k=zk(b);if(b.k==='b'&&!b.indoor){ctx.rect(X(b.x-9),Y(b.y-9),(b.w+18)*k,(b.h+18)*k);ctx.rect(X(b.x-4),Y(b.y-4),(b.w+8)*k,(b.h+8)*k)}else if(b.k==='pb')polyAO(b,X,Y);else if(b.k==='r')")
    rep("for(const b of vb){if(b.k==='t'&&(b.mount||!b.cr))continue;k=zk(b);if(b.k==='b'){","for(const b of vb){if(b.k==='t'&&(b.mount||!b.cr))continue;k=zk(b);if(b.k==='pb'){FIT14.shq.push([b,k]);continue}if(b.k==='b'){")
    rep("ctx.fill();\n for(const p of peds)if(p.st==='down'&&vis(p.x,p.y,20))drawPed(p);","ctx.fill();if(typeof polyShadows==='function')polyShadows();\n for(const p of peds)if(p.st==='down'&&vis(p.x,p.y,20))drawPed(p);")
    # Eddy: the signpost with coloured arms that stood in the street at the end of every act looked weird, so it's gone
    rep("if(state==='ending'&&END.spot)drawSignpost(END.spot.x-60,END.spot.y-40);","")
    # rivers start as a trickle (geo13_taper.js), after the world is built and before the overview map is drawn
    rep("const MAPS=1/18,mapCv=document.createElement('canvas');","\n"+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'geo13_taper.js')).read()+"\n"+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'volc17.js')).read()+"\nconst MAPS=1/18,mapCv=document.createElement('canvas');")
    # climb15: stamina training at the gym
    rep("addItem(box,'Sprint training: run 5% faster',50,P.fit<6,()=>{buy(50,'You feel quicker on your feet');P.fit++;save();reMenu(kind,z)})",
        "addItem(box,'Sprint training: run 5% faster',50,P.fit<6,()=>{buy(50,'You feel quicker on your feet');P.fit++;save();reMenu(kind,z)});if(window.STAM)addItem(box,STAM.label(),STAM.cost(),STAM.lv()<STAM.max,()=>{buy(STAM.cost(),'Your lungs burn. You can go longer now');STAM.train();reMenu(kind,z)})")
    # buggy15: the dune buggy keeps almost all its speed off the road
    rep("if(c.surf===5){mx*=T.bike?.95:.88;grip*=.86;roll+=15}","if(T.buggy){if(c.surf===4){mx*=.8;grip*=.85}else if(c.surf>0){mx*=.95;grip*=.93;roll+=8}}else if(c.surf===5){mx*=T.bike?.95:.88;grip*=.86;roll+=15}")
    # canopy16: the forest canopy layer, above people and cars, below buildings
    rep("const tall=RTALL;tall.length=0;","if(typeof canopyDraw==='function')canopyDraw();const tall=RTALL;tall.length=0;")
    # cellar19: The Cellar is fairer. Each dog paces a shorter line, leaving a clear lane by the wall nearest the ledger,
    # and a dog has to keep catching the scent for about a second before it raises the alarm (the first sniff is a warning)
    rep("const dn=i===2?2:1;for(let k=0;k<dn;k++){const y=F.y+(k?8:-8),A={x:dn>1?(k?F.x+10:F.x-F.w/2+40):F.x-F.w/2+50,y},B={x:dn>1?(k?F.x+F.w/2-40:F.x-10):F.x+F.w/2-50,y};",
        "const dn=i===2?2:1;for(let k=0;k<dn;k++){const y=F.y+(k?8:-8),LN=[[[F.x-10,F.x+F.w/2-50]],[[F.x-F.w/2+50,F.x+10]],[[F.x-20,F.x+40],[F.x+40,F.x+F.w/2-30]]][i][k],A={x:LN[0],y},B={x:LN[1],y};")
    rep("for(const dg of s.dogs){const dR=typeof RUSTY!=='undefined'&&RUSTY&&!RUSTY.inCar?hyp(RUSTY.x-dg.x,RUSTY.y-dg.y):1e9;if(Math.min(hyp(tp.x-dg.x,tp.y-dg.y),dR)<60){say(dg,'WOOF!','#ffe08a');return'A guard dog smelled Rusty'}}",
        "{let sn=null;for(const dg of s.dogs){const dR=typeof RUSTY!=='undefined'&&RUSTY&&!RUSTY.inCar?hyp(RUSTY.x-dg.x,RUSTY.y-dg.y):1e9,dd=Math.min(hyp(tp.x-dg.x,tp.y-dg.y),dR);if(dd<26){say(dg,'WOOF!','#ffe08a');return'A guard dog smelled Rusty'}if(dd<60)sn=dg}"
        "if(sn){if(!(s.smell>0)){say(sn,'Grrr...','#ffe08a');toast('A dog caught a scent. Back off, quick','#ffb84a')}s.smell=(s.smell||0)+dt;M.a4smell=s.smell;if(s.smell>=1.1){say(sn,'WOOF!','#ffe08a');return'A guard dog smelled Rusty'}}else{s.smell=Math.max(0,(s.smell||0)-dt*.6);M.a4smell=s.smell}}")
    # rail20: railways go underground through cities
    rep("return{n:r.n,p,s,len:s[s.length-1],tun:tun?[t0,t1]:null,f:r.f,t:r.t}});","return{n:r.n,p,s,len:s[s.length-1],tun:tun?[t0,t1]:null,f:r.f,t:r.t}});\n"+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'rail20.js')).read())
    rep("if(T.R.tun&&d>T.R.tun[0]&&d<T.R.tun[1])","if(railUnder(T.R,d))")
    rep("if(R.tun&&d>R.tun[0]&&d<R.tun[1])continue;","if(railUnder(R,d))continue;")
    rep("const RAILP=RAILS.map(R2=>{const p=new Path2D();R2.p.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of R2.p){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}return{R:R2,p,x0,y0,x1,y1}});",
        "const RAILP=[];for(const R2 of RAILS){const cuts=[0];for(const t of(R2.tuns||[]))cuts.push(t[0],t[1]);cuts.push(R2.len);for(let c=0;c<cuts.length;c+=2){const a=cuts[c],b=cuts[c+1];if(b-a<20)continue;const pts=[[railAt(R2,a).x,railAt(R2,a).y]];for(let i=0;i<R2.p.length;i++)if(R2.s[i]>a&&R2.s[i]<b)pts.push(R2.p[i]);pts.push([railAt(R2,b).x,railAt(R2,b).y]);"
        "const p=new Path2D();pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of pts){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}RAILP.push({R:{p:pts,n:R2.n},p,x0,y0,x1,y1})}}")
    rep("for(const r of RAILP){if(r.x1<vx0-100||r.x0>vx1+100||r.y1<vy0-100||r.y0>vy1+100)continue;for(const q of plClip(r,r.R.p,120)){if(!q.R)q.R={p:q.pts};ggRail(q)}}",
        "for(const r of RAILP){if(r.x1<vx0-100||r.x0>vx1+100||r.y1<vy0-100||r.y0>vy1+100)continue;for(const q of plClip(r,r.R.p,120)){if(!q.R)q.R={p:q.pts};ggRail(q)}}railPortals();")
    # cellar19: you always go down the cellar stairs on foot (a car left the copying stuck)
    rep("if(!P.car){P.x=F.x+(i===2?-F.w/2+40:0);P.y=F.y+F.h/2-24;P.vx=P.vy=0}","if(P.car){P.car.driver=null;P.car.thr=0;P.car=null;toast('You leave the car at the door','#c9a0ff')}{P.x=F.x+(i===2?-F.w/2+40:0);P.y=F.y+F.h/2-24;P.vx=P.vy=0}")
    # volc17: Mount Caldor glows at night
    rep("if(heli&&play){ctx.globalAlpha=.55*L;","if(typeof volcNightGlow==='function')volcNightGlow(L);if(heli&&play){ctx.globalAlpha=.55*L;")
    return s
if __name__=='__main__':
  for p in sys.argv[1:]:
    s=open(p,encoding='utf-8').read();s=patch(s);open(p,'w',encoding='utf-8').write(s);print('patched',p)
