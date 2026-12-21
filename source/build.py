#!/usr/bin/env python3
"""Turn Eddy's GG engine (Southern Legacy) into Gangheat: Ashlands, Act 1."""
import re, sys, os
SRC = '/home/user/eng/engine.html'
OUT = '/home/user/eng/ashlands.html'
lines = open(SRC, encoding='utf-8').read().split('\n')
L = lambda n: n - 1  # 1-indexed -> 0-indexed

geo = open('/home/user/eng/geo.js', encoding='utf-8').read().rstrip('\n').split('\n')
missions = open('/home/user/eng/missions.js', encoding='utf-8').read().rstrip('\n').split('\n') if os.path.exists('/home/user/eng/missions.js') else None
if missions and os.path.exists('/home/user/eng/act2m.js'):
    missions += open('/home/user/eng/act2m.js', encoding='utf-8').read().rstrip('\n').split('\n')
    if os.path.exists('/home/user/eng/act3m.js'):
        missions += open('/home/user/eng/act3m.js', encoding='utf-8').read().rstrip('\n').split('\n')
        if os.path.exists('/home/user/eng/act4m.js'):
            missions += open('/home/user/eng/act4m.js', encoding='utf-8').read().rstrip('\n').split('\n')
            if os.path.exists('/home/user/eng/act5m.js'):
                missions += open('/home/user/eng/act5m.js', encoding='utf-8').read().rstrip('\n').split('\n')
                if os.path.exists('/home/user/eng/act6m.js'):
                    missions += open('/home/user/eng/act6m.js', encoding='utf-8').read().rstrip('\n').split('\n')
                    if os.path.exists('/home/user/eng/act7m.js'):
                        missions += open('/home/user/eng/act7m.js', encoding='utf-8').read().rstrip('\n').split('\n')
act2 = open('/home/user/eng/act2.js', encoding='utf-8').read().rstrip('\n') if os.path.exists('/home/user/eng/act2.js') else ''
extra = open('/home/user/eng/extra.js', encoding='utf-8').read().rstrip('\n') if os.path.exists('/home/user/eng/extra.js') else ''
look = open('/home/user/eng/look.js', encoding='utf-8').read().rstrip('\n') if os.path.exists('/home/user/eng/look.js') else ''

# ---- line splices (bottom first so numbers stay valid) ----
splices = []
splices.append((5774, 5807, []))            # test map script
splices.append((854, 860, []))             # Stewart Island road + Port Solano inset freeway
splices.append((288, 589, geo))            # NZ geography -> Fire Coast
splices.append((261, 261, []))             # window.SL_TEST=1
if missions:
    # MIS array: from 'const MIS=[' to the line before 'function openBrief'
    s = next(i for i, l in enumerate(lines) if l.startswith('const MIS=['))
    e = next(i for i, l in enumerate(lines) if l.startswith('function openBrief'))
    splices.append((s + 1, e, missions))
for a, b, new in sorted(splices, key=lambda t: -t[0]):
    lines[L(a):b] = new
html = '\n'.join(lines)

def rep(old, new, count=1):
    global html
    n = html.count(old)
    if n != count:
        sys.exit(f'PATCH FAIL ({n} found, want {count}): {old[:90]!r}')
    html = html.replace(old, new)

def resub(pat, new, count=1):
    global html
    html2, n = re.subn(pat, new, html, flags=re.S)
    if n != count:
        sys.exit(f'REGEX FAIL ({n}): {pat[:90]!r}')
    html = html2

# ---- coastline roughness for the Fire Coast ----
resub(r"function coastRough\(la,lo\)\{.*?return \.5\}", "function coastRough(la,lo){const[u,v]=FCI(la,lo);if(v<32)return .75;if(u<32)return .65;if(u>150&&v<70)return .7;if(v>118&&u>120)return .6;return .4}")

# ---- Port Solano is on the mainland now: its rooms (penthouse, shop interiors) move into the dark below the map ----
rep("const WW=WW0,WH=WH0;", "const WW=WW0,WH=WH0+5000;")
rep("const PSR={x:900,y:900,w:12600,h:10400};", "const PSR={x:900,y:WH0+400,w:4400,h:4200};")
resub(r"const PS_LAND=\[\[4300,10400\].*?\.map\(\(\[x,y\]\)=>PSV\(x,y\)\);", "const PS_LAND=[];")
resub(r"const PS_BAY=\[\{w:520.*?\];", "const PS_BAY=[];")
resub(r"const PSL_P=smoothPath\(PS_LAND\.flatMap.*?,true\);", "const PSL_P=new Path2D();")
rep("for(const C of CITIES){if(C.ps)continue;let best=null;const lim=C.minor?800:700;", "for(const C of CITIES){if(C.inset)continue;let best=null;const lim=C.minor?800:700;")
rep("for(const C of CITIES){if(C.ps||!H.nodes)continue;", "for(const C of CITIES){if(C.inset||!H.nodes)continue;")
rep("CITIES.some(C=>!C.ps&&inRect(C,n.x,n.y,300))))", "CITIES.some(C=>!C.inset&&inRect(C,n.x,n.y,300))))")
rep("CITIES.find(C=>!C.ps&&inRect(C,n.x,n.y,300))", "CITIES.find(C=>!C.inset&&inRect(C,n.x,n.y,300))")
rep("CITIES.push({id:'pso',n:'Port Solano',nx:16,ny:13,...CITY_META.pso,cx:PSR.x+7800,cy:PSR.y+6600});\n", "")
rep("if(C.ps&&tag==='ally')continue;", "")
rep("const inPS=(x,y)=>x>PSR.x-500&&x<PSR.x+PSR.w+500&&y>PSR.y-500&&y<PSR.y+PSR.h+500;", "const inPS=(x,y)=>false;")
rep("pick(inPS(x,y)?PS_TRAFFIC:", "pick(inCity(CBY.pso,x,y,900)?PS_TRAFFIC:")
rep("if(P.found[C.n]||C.ps&&!P.found[C.n]&&!inPS(P.x,P.y))continue;", "if(P.found[C.n])continue;")
rep("const mapHid=(x,y)=>inPS(P.x,P.y)?!inPS(x,y):inPS(x,y),mapHidC=C=>inPS(P.x,P.y)?!C.ps:!!C.ps;", "const mapHid=(x,y)=>isVoid(x,y),mapHidC=C=>false;")
rep("if(!N||N.C||!N.e.length||NODES[id].x<PSR.x+PSR.w+600&&NODES[id].y<PSR.y+PSR.h+600)continue;", "if(!N||N.C||!N.e.length)continue;")

# ---- city styling: Port Solano keeps its Aussie look, gets Nan's shop and its districts ----
rep("pso:{tall:[.28,.82],cbd:.42,turf:[],gangF:null,", "pso:{ally:'Nan',allyB:\"HALLORAN'S FISH & CHIPS\",allyC:'#2a9d8f',tall:[.2,.7],cbd:.38,turf:[],gangF:null,")
resub(r" pic:\{ally:'Aunty Mere',allyB:\"MERE'S\",", " pic:{ally:'Kez',allyB:\"KEZ'S\",")
rep("turf:[['Waikawa Road',.25,.3],['Ferry Terminal',.78,.75]]", "turf:[['Mangrove Docks',.25,.3],['Night Market',.78,.75]]")
rep("chc:{ally:'Tama',allyB:\"TAMA'S\"", "chc:{ally:'Ray',allyB:\"RAY'S\"")
rep("turf:[['Riccarton',.25,.55],['Sydenham',.55,.82],['Papanui',.42,.14],['New Brighton',.9,.35],['Hornby',.08,.78]]", "turf:[['Riverbend',.25,.55],['The Valley',.55,.82],['Casino Strip',.42,.14],['Wharf End',.9,.35],['Westgate',.08,.78]]")
rep("gmn:{ally:'Rāwiri',allyB:\"RĀWIRI'S\"", "gmn:{ally:'Dusty',allyB:\"DUSTY'S ROADHOUSE\"")
rep("turf:[['Cobden',.25,.15],['Blaketown',.82,.75]]", "turf:[['Rail Yards',.25,.15],['Roadhouse Row',.82,.75]]")
rep("zqn:{ally:'Sasha',allyB:\"SASHA'S\"", "zqn:{ally:'Shaz',allyB:\"SHAZ'S\"")
rep("turf:[['Frankton',.88,.55],['Fernhill',.12,.45]]", "turf:[['Mining Row',.88,.55],['Old Port',.12,.45]]")
rep("dud:{ally:'Fergus',allyB:\"FERGUS'S\"", "dud:{ally:'Bec',allyB:\"BEC'S\"")
rep("turf:[['North Dunedin',.5,.12],['South Dunedin',.55,.88],['Caversham',.18,.72]]", "turf:[['Laneways',.5,.12],['Docklands',.55,.88],['Brickworks',.18,.72]]")
rep("ivc:{ally:'The Big Boss',allyB:'BIG BOSS'", "ivc:{ally:'Vin',allyB:\"VIN'S\"")
rep("turf:[['Glengarry',.85,.25],['Windsor',.42,.15],['South City',.5,.88]]", "turf:[['Square Mile',.85,.25],['Port Halden',.42,.15],['Vine Hills',.5,.88]]")

# ---- countryside built from Fire Coast points ----
rep("{const C1=PJ(-43.531,172.637),C2=PJ(-43.903,171.747);", "{const C1=PJ(...FC(60,98)),C2=PJ(...FC(100,104));")
resub(r"for\(const\[n,la,lo,r\]of\[\['Aoraki / Mt Cook'.*?\['Mt Hutt',-43\.480,171\.530,380\]\]\)", "for(const[n,la,lo,r]of[['Mount Caldor',...FC(104,70),1150],['Snowy Peak',...FC(148,116),560]])")
resub(r"for\(const\[nm,la,lo\]of\[\[\"Arthur's Pass\",-42\.940,171\.562\].*?\['Moana',-42\.580,171\.482\]\]\)", "for(const[nm,la,lo]of[['Caldor Springs',...FC(97,74)],['Longplain',...FC(70,100)]])")
rep("let BUNGY=null;{const[x,y]=PJ(-45.009,168.886);", "let BUNGY=null;{const[x,y]=PJ(...FC(160,80));")
rep("{const[x,y]=PJ(-47.36,167.62);S.edge={x,y}}", "{const[x,y]=PJ(...FC(155,147.6));S.edge={x,y}}")
rep("const HELI_TOWNS=['Franz Josef / Waiau','Fox Glacier','Aoraki / Mt Cook','Milford Sound','Haast'];", "const HELI_TOWNS=['Caldor Springs','Coral Wall','Sentinel Rock'];")
resub(r"const TOWN_PROPS=\[\['Kaikōura'.*?\];", "const TOWN_PROPS=[['Bluewater Bay','Beach shack at Bluewater Bay',3500,90],['Caldor Springs','Cabin at Caldor Springs',3000,80],['Sentinel Rock','Hut at Sentinel Rock',2000,50],['Surfside','Surf shack in Surfside',4500,110],['Reefhaven','Bungalow in Reefhaven',5000,120],['Wrenport','Cottage in Wrenport',2500,60]];")
rep("RIVERS.filter(r=>['Arahura River','Taramakau River','Hokitika River','Grey River','Haast River'].includes(r.n))", "RIVERS.filter(r=>['Kestrel River','Marrin River','Snowmelt Creek','Brightwater River'].includes(r.n))")
rep("for(const[id,nm,fx,fy]of[['ivc','Invercargill Airport',-.25,.3],['chc','Christchurch Airport',-.12,.25],['zqn','Queenstown Airport',1.12,.85],['dud','Dunedin Airport',-.25,.9],['pso','Port Solano International',1.12,1.12]])",
    "for(const[id,nm,fx,fy]of[['ivc','Halden Airport',-.25,.3],['chc','Brightwater Airport',-.12,.25],['zqn','Marrin Bay Airport',1.12,.85],['dud','Yarrowgate Airport',-.25,.9],['pso','Port Solano International',-.2,.9]])")
rep("const kind=R2.n==='TranzAlpine'?'tranz':R2.n==='Main North Line'?'coastal':R2.n==='Taieri Gorge Railway'?'gorge':'freight';", "const kind=R2.n==='The Red Line'?'tranz':R2.n==='East Coast Line'?'coastal':'freight';")
rep("name=C?C.n:R.n==='Taieri Gorge Railway'?'Middlemarch':'Station'", "name=C?C.n:'Station'")

# ---- place names: regions, seas, districts ----
s = html.index('const REGION_LL=[')
e = html.index('function regionName(x,y)')
html = html[:s] + ("const REGION_LL=[['The Top End',80,28,30],['Coral Coast',140,30,22],['The Red Centre',96,62,36],['Caldor Country',104,72,14],['Salt Country',116,90,16],['The Outback',60,70,30],"
    "['Goldstone Plains',42,96,22],['The Pinnacles',18,86,14],['Longplain',72,100,20],['Vine Hills',120,110,12],['Silver Country',134,102,16],['Snowy Gap',148,118,12],['Sunshine Coast',168,90,18],"
    "['Palmer Ranges',154,68,20],['Wrenhold',153,141,12],['The Fire Coast',100,80,200]].map(([n,u,v,r])=>{const[x,y]=PJ(...FC(u,v));return{n,x,y,r:r*FCS}});\n") + html[e:]
resub(r"const\[, la\]=\[0,40\+\(y-SHY\)/LATK\],lo=166\+\(x-SHX\)/LONK;.*?return'Pacific Ocean'\}",
      "const u=unPJ(x,y),uu=u[0]/FCS,vv=u[1]/FCS;if(vv<30)return'Coral Sea';if(vv>118&&uu>130&&uu<170)return'Wren Strait';if(vv>110)return'Southern Ocean';if(uu<40)return'Indian Ocean';return'Tasman Sea'}")
rep("return best?best.n:'South Island'}", "return best?best.n:'The Fire Coast'}")
rep("for(const C of CITIES)if(x>C.x0-200&&x<C.x0+C.w+200&&y>C.y0-200&&y<C.y0+C.h+200)return C.n;", "for(const C of CITIES)if(x>C.x0-200&&x<C.x0+C.w+200&&y>C.y0-200&&y<C.y0+C.h+200)return C.ps?C.n+' · '+psDistrict(x,y):C.n;")
rep("return fx>.62&&fy<.38?'The Yards':fx<.38&&fy<.45?'Palm Heights':fx>.6&&fy>.62?'Sunset Beach':fx<.42&&fy>.6?'Little Harbor':'Downtown'}",
    "return fx>.62&&fy<.42?'Harbourside':fx<.4&&fy<.4?'Northshore':fx>.58&&fy>.6?'Old Wharf':fx<.36?'Westfield Flats':fy>.62?'The Heights':'Downtown'}")

# ---- landmarks and shop names ----
rep("addRound({x:cx,y:cy,r:12,hf:.12,tiers:4,col:'#8a8a8a',n:'The Octagon'})", "addRound({x:cx,y:cy,r:12,hf:.12,tiers:4,col:'#8a8a8a',n:'Yarrowgate Square'})")
rep("n:'Invercargill Water Tower'", "n:'Halden Water Tower'")
rep("nm=C.id==='dud'?'FORSYTH BARR':", "nm=C.id==='dud'?'YARROWGATE OVAL':")
rep("food:{n:'KAI CART'", "food:{n:'TUCKER CART'")
rep("const FOODN={pic:['FISH & CHIPS'],chc:['SUPER SPUD','DUMPLING DEN'],gmn:['WHITEBAIT HUT'],zqn:['LAKESIDE BURGERS','PIE HUT'],dud:['CHEESE ROLLS','STUDENT CURRY'],ivc:['BLUFF OYSTERS','CHEESE ROLLS'],",
    "const FOODN={pic:['MANGO SHACK'],chc:['SURF BURGERS','DUMPLING DEN'],gmn:['ROADHOUSE PIES'],zqn:['PRAWN SHACK','PIE HUT'],dud:['LANEWAY COFFEE','NOODLE BAR'],ivc:['VINO & PIZZA','PIE CART'],")

# ---- saves and settings live apart from Southern Legacy ----
rep("const SAVE_KEY='gangheat_southern_1';", "const SAVE_KEY='gangheat_ashlands_1';")
html = html.replace("'gangheat_southern_gfx'", "'gangheat_ashlands_gfx'").replace("'gangheat_southern_mix'", "'gangheat_ashlands_mix'")

# ---- page text ----
rep("<title>TEST MAP · Gangheat: Southern Legacy</title>", "<title>Gangheat: Ashlands</title>\n<meta name=\"claude:search\" content=\"Gangheat: Ashlands is a top-down cartoon crime caper game in the browser. You play Dez, an ex-soldier back home in Port Solano with Rusty the kelpie, driving, sneaking and brawling through Act 1 of the story. Bright arcade look like a classic top-down open-world car game.\">\n<script>addEventListener('error',e=>{try{const d=document.getElementById('errbox')||document.body.appendChild(Object.assign(document.createElement('pre'),{id:'errbox'}));d.style.cssText='position:fixed;left:6px;bottom:6px;z-index:99999;max-width:90vw;max-height:40vh;overflow:auto;background:#300;color:#fdd;font:11px monospace;padding:6px;white-space:pre-wrap';d.textContent+=(e.message||e)+' @'+(e.lineno||'')+':'+(e.colno||'')+'\\n'+((e.error&&e.error.stack)||'').slice(0,600)+'\\n'}catch(_){}})</script>")
rep('<div class="kick">A South Island crime caper</div>', '<div class="kick">Ash falls. Blood follows.</div>')
rep('<span class="l2"><i>Southern Legacy</i></span>', '<span class="l2"><i>Ashlands</i></span>')
rep('<p class="sub">Picton to Bluff. Six cities, a secret run to Australia, and one gang to bring down: the Black Pawa.</p>', '<p class="sub">Dez is home. Monty is gone. One dog, one ute, and a whole volcano coast full of people who know where he went.</p>')
rep('<small>Cook Strait, bound for Picton</small>', '<small>Act 1 · Port Solano</small>')
rep('<span class="loc" id="tLoc">Christchurch</span>', '<span class="loc" id="tLoc">Port Solano</span>')
rep('<span>Hold to highlight Black Pawa members in red</span>', '<span>Hold to highlight gang members in red</span>')
rep('Take Pawa turf for income. Hidden dirt trails lead to pounamu.', 'Rusty barks when something hidden is close. Hidden dirt trails lead to opals.')
rep('<div class="who">Cook Strait · bound for Picton</div>\n    <h2>Southern Legacy</h2>', '<div class="who">Port Solano · Westfield Flats</div>\n    <h2>Ashlands</h2>')
rep("<p>Twenty years ago your dad, Marcus, brought down the Mongrol Mobs and the North Island went quiet.</p>", "<p>You're Dez Halloran: ex-army, twenty-four, home in Port Solano after six years away. Rusty, your red kelpie, came home with you.</p>")
rep("<p>Now the Black Pawa run the South, from the Marlborough Sounds to Bluff. Nobody has seen their boss and bragged about it after.</p>", "<p>Your best mate Monty texted at midnight: <i>Mate. I'm here. Beers tomorrow?</i> By morning he was gone. Taken off the Old Wharf.</p>")
rep("<p>You're Monty, Marcus's son. You and your girlfriend Frediricka are on the ferry to Picton, where Aunty Mere is waiting.</p>", "<p>There's a voicemail from 3:12 am. Mostly wind. One word: <b>Wrenhold</b>. Nan's at the shop. Start there.</p>")
html = html.replace("Gangheat: Southern Legacy v1.1", "Gangheat: Ashlands v0.1 · Act 1")
rep("<div class=\"who\">Gangheat: Southern Legacy · all 32 missions done</div>", "<div class=\"who\">Gangheat: Ashlands · Act 1 done</div>")
rep("<h1>The End<span>Family business</span></h1>", "<h1>Act 1<span>Get out of town</span></h1>")
rep("<p class=\"sub\">You crossed Cook Strait with Frediricka, found a grand-cousin you never knew about at the top of Viper Tower, and finished the Black Pawa where State Highway 1 runs out. The South Island is yours.</p>", "<p class=\"sub\">You broke out of Port Solano with Fred, Rusty and Pratt's file. The Outback and Kingsmere are open. Monty is out there somewhere, and so is Wrenhold.</p>")
rep("otext(AUS?'Port Solano · Australia':'South Island',pad,14,'#ffc93c',5);", "otext('The Fire Coast',pad,14,'#ffc93c',5);")
rep("bigMsg('FREE ROAM','The South Island is yours. Hunt down the hidden pounamu','#ffc93c',3.5)", "bigMsg('FREE ROAM','The Fire Coast is open. Hunt down the hidden opals','#ffc93c',3.5)")
rep("if(M.idx===0)bigMsg('GANGHEAT: SOUTHERN LEGACY','Picton, South Island · '+DIFF.n,'#ffc93c',3.5);", "if(M.idx===0)bigMsg('GANGHEAT: ASHLANDS','Port Solano · The Fire Coast · '+DIFF.n,'#ffc93c',3.5);")


# ---- Act 1 mission framework hooks ----
rep("if(M.timer<=0){failMission('Out of time');return}", "if(M.timer<=0){failMission(s.timeFail||'Out of time');return}")
rep(" else if(s.k==='fly'||s.k==='lift'){ok=!CUT.on&&M.cutDone}\n if(ok)stepDone(s)}", " else if(s.k==='fly'||s.k==='lift'){ok=!CUT.on&&M.cutDone}\n else if(s.k==='fn'){const r=s.upd(s,dt);if(typeof r==='string'){failMission(r);return}ok=!!r}\n if(ok)stepDone(s)}")
rep("const g=door(m.C,'ally'),d=hyp(P.x-g.x,P.y-g.y);", "const g=giverPt(m),d=hyp(P.x-g.x,P.y-g.y);")
rep("const g=door(MIS[M.idx].C,'ally');return{...g,giver:1}", "const g=giverPt(MIS[M.idx]);return{...g,giver:1}")
rep("const g=door(MIS[M.idx].C,'ally');if(vis(g.x,g.y,60))", "const g=giverPt(MIS[M.idx]);if(vis(g.x,g.y,60))")
rep("const d=door(g.C,'ally');if(vis(d.x,d.y,80))", "const d=giverPt(g);if(vis(d.x,d.y,80))")
rep("if(!m.auto){const g=door(m.C,'ally');if(P.car)", "if(!m.auto){const g=giverPt(m);if(P.car)")
rep(" const s=M.steps[M.si];if(!s)return null;if(s.ref&&P.car!==M.ref", " const s=M.steps[M.si];if(!s)return null;if(s.tgt)return s.tgt.call(s);if(s.ref&&P.car!==M.ref")
rep(" const s=M.steps[M.si];if(!s)return'';if(s.k==='choice')", " const s=M.steps[M.si];if(!s)return'';if(s.txtf)return s.txtf.call(s);if(s.k==='choice')")
rep("return'Next mission: meet '+MIS[M.idx].who+' in '+MIS[M.idx].C.n;", "return'Next mission: meet '+MIS[M.idx].who+' at '+(MIS[M.idx].gn||MIS[M.idx].C.n);")
rep("function pedUpd(p,dt){\n if(p.fred&&p.st==='follow')", "function pedUpd(p,dt){\n if(p.xu){p.xu(p,dt);return}\n if(p.fred&&p.st==='follow')")
rep("function drawPed(p,pl){\n ctx.save();", "function drawPed(p,pl){\n if(p.dog){drawDog(p);return}if(p.torch)drawTorch(p);\n ctx.save();")
rep("callUpd(dt);wanted(dt);missionUpd(dt);", "callUpd(dt);wanted(dt);missionUpd(dt);xUpd(dt);")
rep(" if(M.idx===0){const m=PIC.marina;P.x=m?m.x:PIC.cx;P.y=m?m.y:PIC.cy}\n else{const C=M.idx<MIS.length?MIS[M.idx].C:IVC,d=door(C,'ally'),o=C.sp.ally?FDIR[C.sp.ally.front]:{x:0,y:-1};P.x=d.x+o.x*40;P.y=d.y+o.y*40}",
    " {const g=giverPt(MIS[Math.min(M.idx,MIS.length-1)]);const q=nearestLand(g.x,g.y+40,200);P.x=q.x;P.y=q.y}")
rep("'#ffc93c',3.5);else bigMsg('WELCOME BACK',M.idx<MIS.length?'Next: '+MIS[M.idx].who+' in '+MIS[M.idx].C.n:'Free roam'", "'#ffc93c',3.5);else bigMsg('WELCOME BACK',M.idx<MIS.length?'Next: '+MIS[M.idx].who+' at '+(MIS[M.idx].gn||MIS[M.idx].C.n):'Free roam'")
rep("shirt:'#1d4e89',st:{stolen:0", "shirt:'#5b6838',st:{stolen:0")
rep("name:'Frediricka',armed:true,cd:1});return FRED}", "name:'Fred',armed:true,cd:1});return FRED}")
rep("(L.who==='Monty'?'':(P.car?'  ·  radio':'  ·  phone'))", "(L.who==='Dez'?'':(P.car?'  ·  radio':'  ·  phone'))")
rep("if(n.who!=='Monty')sfx('radio',.35)", "if(n.who!=='Dez')sfx('radio',.35)")
rep("c.every(l=>l[0]==='Monty'||l[0]==='Frediricka'||", "c.every(l=>l[0]==='Dez'||l[0]==='Nan'||")
rep("pso:[['food',.4,.5],['food',.65,.35],['food',.3,.8],['clothes',.55,.6],['barber',.45,.25],['pitstop',.15,.4],['gym',.75,.75],['dairy',.85,.3]]", "pso:[['food',.4,.5],['food',.65,.35],['food',.3,.8],['clothes',.55,.6],['barber',.45,.25],['pitstop',.15,.4],['gym',.18,.55],['dairy',.85,.3]]")
rep("const HELI_CITIES={chc:[.85,.15],zqn:[.8,.2],dud:[.1,.15]};", "const HELI_CITIES={chc:[.85,.15],zqn:[.8,.2],dud:[.1,.15],pso:[.88,.2]};")
rep("BB(40,100,220,170,.08,'#1e1b24','gang','PAWA')", "BB(40,100,220,170,.08,'#1e1b24','gang','VARGA')")
# ending: Silver Road instead of Stirling Point
rep("const sp=llLand(-46.6135,168.3595);P.x=sp.x;P.y=sp.y+30;", "const sp=nearestLand(P.x,P.y,400);P.x=sp.x;P.y=sp.y+30;")
rep("otext('STIRLING POINT',W/2", "otext('SILVER ROAD',W/2")
rep("otext('Bluff · the end of State Highway 1',W/2", "otext('Kingsmere · leaving Port Solano',W/2")
resub(r"const L=\[\[1\.2,5\.6,'The Duke is finished.*?\]\];\n ctx\.font='600 '\+\(W<520\?16:20\)",
 "const L=[[1.2,6.2,'Port Solano shrank in the mirror. Pratt\\'s sirens faded somewhere behind Kingsmere.'],[6.2,11.4,'Nan put a closed sign on the shop door and sat by the phone.'],[11.4,16.6,'Tony read Pratt\\'s file twice, then sent a copy to someone he trusted.'],[16.6,21.8,'Out past the Outback, the island of Wrenhold waited in the haze.'],[21.8,27.2,'Fred drove. Rusty slept. Dez read Monty\\'s last text one more time.'],[27.2,34.6,'Act 1 is done. Monty is still out there.']];\n ctx.font='600 '+(W<520?16:20)")
rep("const arms=[['NEW YORK 15008km','#ffc93c',-.4],['SYDNEY 2008km','#1fb5a8',.3],['CAPE REINGA 1401km','#ff5a36',-1.2],['SOUTH POLE 4810km','#f4f4f4',1.9],['WELLINGTON 1210km','#9fd0ff',-.9]];",
    "const SGK=n=>{const C=CITIES.find(c=>c.n.toLowerCase()===n.toLowerCase());let q=C?{x:C.x0+C.w/2,y:C.y0+C.h/2}:null;if(!q&&NAMED[n]){const[a,b]=PJ(...NAMED[n]);q={x:a,y:b}}if(!q||!END.spot)return n.toUpperCase();const d=geoM(END.spot.x,END.spot.y,q.x,q.y);return n.toUpperCase()+' '+(d<1000?Math.round(d/100)*100+'m':(d/1000).toFixed(1)+'km')};const arms=[[SGK('Port Solano'),'#ffc93c',-.4],[SGK('Silverback'),'#1fb5a8',.3],[SGK('Redwell'),'#ff5a36',-1.2],[SGK('Mount Caldor'),'#f4f4f4',1.9],['WRENHOLD ???','#9fd0ff',-.9]];")
rep("Free roam: find the hidden pounamu (", "Free roam: find the hidden opals (")

# ---- Act 1 bug fixes (polish pass 2) ----
rep("Object.assign(P,{gear:false,warm:1,hp:100,maxHp:100,hair:'#2b1b12',hs:'',", "Object.assign(P,{gear:false,warm:1,hp:100,maxHp:100,hair:'#24170f',hs:'buzz',")
rep("hs:sv.look.hs||''", "hs:sv.look.hs||'buzz'")
rep("function startGame(cont){", "function startGame(cont){if(MIS[0])MIS[0].auto=1;")
rep("['Pawa knocked out',", "['Gang members knocked out',")
rep("bigMsg('ALL POUNAMU FOUND','+$10,000. Sweet as!','#7cfc9a',4)", "bigMsg('ALL OPALS FOUND','+$10,000. Beauty!','#7cfc9a',4)")
rep("toast(`Pounamu ${n}/${KIWIS.length}  +$250`,'#7cfc9a')", "toast(`Opal ${n}/${KIWIS.length}  +$250`,'#7cfc9a')")
rep("'Newspaper: tip-off on a hidden kiwi'", "'Newspaper: tip-off on a hidden opal'")
rep("toast('A kiwi was spotted nearby. Waypoint set','#9fd0ff')", "toast('Someone spotted an opal nearby. Waypoint set','#9fd0ff')")
rep("'Ice block (+10 health)'", "'Icy pole (+10 health)'")
rep("'Hokey pokey ice cream (+18 health)'", "'Choc-top ice cream (+18 health)'")
rep("'My jandals!'", "'My thongs!'")
rep("dairy:{n:'DAIRY'", "dairy:{n:'DELI'")
rep("ACTK.dairy.col,'','DAIRY')", "ACTK.dairy.col,'','DELI')")
rep("n:'DAIRY',door", "n:'DELI',door")
rep("tt.textContent='Corner Dairy'", "tt.textContent='Corner Deli'")
rep("dairy:'Dairy'", "dairy:'Deli'")
rep("<span>v1.1</span>", "<span>v0.2 · Act 1</span>")
rep("bigMsg(m.n.toUpperCase(),m.who+' · '+m.C.n,'#ffc93c',2.4)", "bigMsg(m.n.toUpperCase(),m.who+' · '+(m.gn||m.C.n),'#ffc93c',2.4)")
rep("if(p.npc&&!p.fred&&!p.guard&&!p.seated&&!p.shopkeep)", "if(p.npc&&!p.fred&&!p.guard&&!p.seated&&!p.shopkeep&&!p.torch)", 2)
rep("label('♥',p.x,p.y-18,8,'#ff8fab')", "label('FRED',p.x,p.y-20,8,'#ffb3c7')", 2)
rep("fred:true,st:'follow',shirt:'#ff6fae',hair:'#6b4226',hs:'long',skin:'#c68642'", "fred:true,st:'follow',shirt:'#6e3f22',hair:'#3b2416',hs:'',skin:'#a8693d'")
rep("if(p.fred){ctx.fillStyle='#3d5a80';", "if(p.fred){ctx.fillStyle='#e6d6b8';", 2)
rep("All '+N+' easter eggs. +$5,000. Choice!'", "All '+N+' easter eggs. +$5,000. Beauty!'")
rep("pounamu left (the kiwi told you)", "opals left (on your map)")
rep("if(k.t==='kiwi'){ctx.fillStyle='rgba(255,255,255,'+(.3+Math.sin(GT*5)*.15)+')';circ(x,y,15);ctx.fillStyle='#7a5a36';ctx.beginPath();ctx.ellipse(x,y,9,7,0,0,TAU);ctx.fill();ctx.fillStyle='#5e4428';circ(x+7,y-3,3.5);ctx.strokeStyle='#d9c27a';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x+9,y-3);ctx.lineTo(x+16,y-1);ctx.stroke();ctx.strokeStyle='#d9c27a';ctx.beginPath();ctx.moveTo(x-2,y+6);ctx.lineTo(x-3,y+10);ctx.moveTo(x+2,y+6);ctx.lineTo(x+2,y+10);ctx.stroke();return}",
    "if(k.t==='kiwi'){ctx.fillStyle='rgba(255,255,255,'+(.3+Math.sin(GT*5)*.15)+')';circ(x,y,15);ctx.fillStyle='#1c2a3a';ctx.beginPath();ctx.ellipse(x,y,10,7.5,0,0,TAU);ctx.fill();ctx.fillStyle='#cfeeff';ctx.beginPath();ctx.ellipse(x,y,8.6,6.2,0,0,TAU);ctx.fill();const oc=['#3fd0c0','#ff6fae','#7cfc9a','#ffd166','#6c8cff'];for(let i=0;i<5;i++){const a=GT*1.5+i*1.26;ctx.fillStyle=oc[i];circ(x+Math.cos(a)*4,y+Math.sin(a)*2.6,1.9)}ctx.fillStyle='rgba(255,255,255,.9)';circ(x-3,y-2.4,1.5);return}")


# ---- distances match Dez and the cars: 1 unit = 1/9 m, the same scale the speedometer uses ----
resub(r"function geoM\(ax,ay,bx,by\)\{const d=hyp\(bx-ax,by-ay\);if\(d<1500\)return d;.*?GEOC\.pop\(\);return r\}", "const MPU=1/9;function geoM(ax,ay,bx,by){return hyp(bx-ax,by-ay)*MPU}")
# ---- the Ashlands look: fonts, colours, title screen ----
rep('<link href="https://fonts.googleapis.com/css2?family=Bungee&family=Rubik:wght@400;600;800&display=swap" rel="stylesheet">',
    '<link href="https://fonts.googleapis.com/css2?family=Anton&family=Barlow:wght@400;500;600;700;800&family=Saira+Stencil+One&display=swap" rel="stylesheet">')
rep('<div class="art" aria-hidden="true"><div class="glow"></div><div class="sun"></div><canvas id="keyart"></canvas></div>', '<div class="art" aria-hidden="true"><canvas id="keyart"></canvas></div>')
rep('<div id="title" class="ov">', '<style>\n' + open('/home/user/eng/look.css', encoding='utf-8').read() + '</style>\n<div id="title" class="ov">')
rep('Island map. Click a spot or a place name', 'Fire Coast map. Click a spot or a place name')
rep('Island map and GPS', 'Fire Coast map and GPS')
rep("'#2ec4b6','Black Pawa turf'", "'#2ec4b6','Varga turf'")
rep("['Pounamu',kiwiFound.size", "['Opals',kiwiFound.size", 2)
rep("Cops and the Black Pawa never", "Cops and the Varga gang never")

# ---- Mount Caldor as a real volcano, Salt Country's dry salt flats (textures Eddy picks: 1, 2 or 3) ----
SALT_TEX, ROCK_TEX = 1, 3
import base64
from PIL import Image as _PI
def _tex(name):
    p = '/home/user/eng/tex/%s.png' % name
    im = _PI.open(p).convert('RGB').resize((1, 1), _PI.BOX)
    r, g, b = im.getpixel((0, 0))
    return 'data:image/png;base64,' + base64.b64encode(open(p, 'rb').read()).decode(), '#%02x%02x%02x' % (r, g, b)
_s, _sc = _tex('salt%d' % SALT_TEX)
_r, _rc = _tex('rock%d' % ROCK_TEX)
rep("{const SNOW=.3;for(let j=0;j<MH;j++)for(let i=0;i<MW;i++){const k=j*MW+i;if(!(TERR[k]&1))continue;",
    "const VOLC=(()=>{const[x,y]=PJ(...FC(104,70));const R=5*FCS;return{x,y,R,rc:R*.2,lava:R*.13}})(),SALTF=(()=>{const[x,y]=PJ(...FC(117,91));return{x,y,rx:9*FCS,ry:5*FCS,rot:-.15}})(),inVolc=(x,y,m)=>hyp(x-VOLC.x,y-VOLC.y)<VOLC.R*(m||1.25);"
    "{const SNOW=.3;for(let j=0;j<MH;j++)for(let i=0;i<MW;i++){const k=j*MW+i;if(!(TERR[k]&1))continue;if(inVolc((i+.5)*MS,(j+.5)*MS))continue;")
rep("cold=h>.18||!!(tAt(cam.x,cam.y)&512);", "cold=(h>.18||!!(tAt(cam.x,cam.y)&512))&&!inVolc(cam.x,cam.y);")
rep("function* paintTerrainG(g,x0,y0,w,h,det){", "function* paintTerrainG0(g,x0,y0,w,h,det){")
rep("function paintTerrain(g,x0,y0,w,h,det){", "function* paintTerrainG(g,x0,y0,w,h,det){yield* paintTerrainG0(g,x0,y0,w,h,det);paintFeat(g,x0,y0,w,h,det)}\nfunction paintTerrain(g,x0,y0,w,h,det){")
rep("const MAPS=1/18,mapCv=", "const TEX_SALT='%s',TEX_ROCK='%s',SALT_COL='%s',ROCK_COL='%s';\n%s\nconst MAPS=1/18,mapCv=" % (_s, _r, _sc, _rc, open('/home/user/eng/feat.js', encoding='utf-8').read()))
rep("drawTerrain();drawBoatsLayer();drawRoads();", "drawTerrain();drawVolcLive();drawBoatsLayer();drawRoads();")
rep(" for(const q of parts){if(q.type!=='smoke'||!vis(q.x,q.y,40))continue;", " drawVolcSmoke();for(const q of parts){if(q.type!=='smoke'||!vis(q.x,q.y,40))continue;")

# ---- shop fixes: Fire Coast names for leftover NZ items, and the new Army Surplus shop in Port Solano ----
rep("['Hāngī box (full health)',18,999]", "['Family feast box (full health)',18,999]")
rep("tt.textContent=z.n||'Kai Cart';", "tt.textContent=z.n||'Takeaway';")
rep("(CTR.z.n||'Kai Cart')", "(CTR.z.n||'Takeaway')")
rep("['Black rugby jersey','#1b1b1f',120],['Checked bush shirt','#b23a48',90]", "['Black footy jersey','#1b1b1f',120],['Flannel work shirt','#b23a48',90],['Army green tee','#5b6838',50]")
rep("const CUTS=[['Fresh fade','#2b1b12','buzz',30]", "const CUTS=[['Army buzz','#24170f','buzz',25],['Fresh fade','#2b1b12','buzz',30]")
rep("buy(4,'Hokey pokey!')", "buy(4,'Choc-top!')")
rep("{n:'Kahu Shotgun',", "{n:'Brumby Shotgun',")
rep("{n:'Kahu shotgun + 16 shells',", "{n:'Brumby shotgun + 16 shells',")
rep("tt.textContent='Kawarau Bridge Bungy';sub.textContent=cash+' · The world\\'s first commercial bungy. 43 metres down to the river.'", "tt.textContent='Gorge Bungy';sub.textContent=cash+' · 43 metres down to the river.'")
rep("'Alpine gear: puffer, beanie and gloves'", "'Mountain gear: puffer, beanie and gloves'")
rep("buy(400,'Warm as toast up the mountains')", "buy(400,'Warm as toast up on the peaks')")
rep("without Alpine gear (Threads Clothing, $400)", "without mountain gear (Threads Clothing, $400)")
rep("'Cold up here, but your Alpine gear has you covered'", "'Cold up here, but your mountain gear has you covered'")
rep("Alpine gear from Threads Clothing keeps y", "Mountain gear from Threads Clothing keeps y")
rep("const SHOPK=['guns','food','clothes','barber','gym','dairy','bikes']", "const SHOPK=['guns','food','clothes','barber','gym','dairy','bikes','surplus']")
rep("bikes:{n:'MOTO',col:'#d65a1f',g:'#9a9ca3',b:[40,110,220,170],hf:.07,deco:'ac'}};", "bikes:{n:'MOTO',col:'#d65a1f',g:'#9a9ca3',b:[40,110,220,170],hf:.07,deco:'ac'},surplus:{n:'ARMY SURPLUS',col:'#5b6838',g:'#a39f8a',b:[40,80,220,170],hf:.07,deco:'ac'}};")
rep("['gym',.18,.55],['dairy',.85,.3]]", "['gym',.18,.55],['dairy',.85,.3],['surplus',.6,.82]]")
rep("bikes:{wall:'#3a3a40',counter:'#1d1b22',keep:'#e63946'}};", "bikes:{wall:'#3a3a40',counter:'#1d1b22',keep:'#e63946'},surplus:{wall:'#4a5236',counter:'#6b5a3e',keep:'#5b6838'}};")
rep(" else if(k==='bikes'){addD({t:'bike',x:r.x+130", " else if(k==='surplus'){fx(20,150,46,230,'rack','#3d4530');fx(r.w-66,150,46,230,'rack','#3d4530');for(const[x,y]of[[140,250],[196,250],[140,320],[r.w-246,280],[r.w-190,280],[r.w-218,340]])fx(x,y,50,50,'','#6b5a3e')}\n else if(k==='bikes'){addD({t:'bike',x:r.x+130")
rep("bikes:['#5a5e66','#4e525a','tiles']};", "bikes:['#5a5e66','#4e525a','tiles'],surplus:['#5b5546','#4f4a3d','planks']};")
rep("dairy:'COUNTER',bikes:'SALES'}", "dairy:'COUNTER',bikes:'SALES',surplus:'QUARTERMASTER'}")
rep("bikes:['#ff8fab','M'],", "bikes:['#ff8fab','M'],surplus:['#b5c97a','A'],")
rep("bikes:'Motorbike shop',", "bikes:'Motorbike shop',surplus:'Army surplus',")
rep("const ACT_MENU={food:1,clothes:1,barber:1,gym:1,dairy:1,bikes:1};", "const ACT_MENU={food:1,clothes:1,barber:1,gym:1,dairy:1,bikes:1,surplus:1};")
rep("if(p.npc&&!p.fred&&!p.guard&&!p.seated&&!p.shopkeep", "if(p.shopkeep&&p.kname)label(p.kname,p.x,p.y-24,11,'#cfe3a0');if(p.npc&&!p.fred&&!p.guard&&!p.seated&&!p.shopkeep", 2)
# touch button for Rusty, and the key in the controls list
rep('<button class="tb sm" id="tbW" aria-label="Switch weapon">GUN</button>', '<button class="tb sm" id="tbW" aria-label="Switch weapon">GUN</button>\n  <button class="tb sm" id="tbD" aria-label="Send Rusty">DOG</button>')
rep("#tbP{right:", "#tbD{right:calc(max(18px,env(safe-area-inset-right)) + 176px);bottom:calc(max(26px,env(safe-area-inset-bottom)) + 96px);background:#7a3a1c}\n#tbP{right:")
rep("<kbd>Q</kbd><span>Switch weapon</span>\n      <kbd>H</kbd>", "<kbd>Q</kbd><span>Switch weapon</span>\n      <kbd>V</kbd><span>Send Rusty at the nearest enemy</span>\n      <kbd>H</kbd>")
rep("<kbd>GUN</kbd><span>Switch weapon</span>", "<kbd>GUN</kbd><span>Switch weapon</span>\n      <kbd>DOG</kbd><span>Send Rusty at the nearest enemy</span>")
rep("tap('#tbM',toggleMap);", "tap('#tbM',toggleMap);tap('#tbD',()=>{if(!paused&&state==='play'&&typeof rustySic==='function')rustySic()});")

rep("addItem(box,'Repair',c.hp<c.max?rc:0,c.hp<c.max,", "addItem(box,c.hp<c.max?'Repair':'Repair (not needed)',c.hp<c.max?rc:null,c.hp<c.max,")
# ---- Act 2: The Red Spine (framework hooks for its missions, its screen effects and its own ending) ----
rep("const c=routeCar('ute',path,s.v||200,'#d65a1f','ai');c.tow=1;", "const c=routeCar(s.vt||'ute',path,s.v||200,s.vc||'#d65a1f','ai');c.tow=s.vt?0:1;")
rep("spawnGangCar({mis:true,col:s.k==='escort'?'#3a3f6b':null})", "spawnGangCar({mis:true,t:typeof s.ht==='function'?s.ht():s.ht,col:s.hc||(s.k==='escort'?'#3a3f6b':null)})")
rep("if(M.timer!==null&&s.k!=='survive'&&!CUT.on&&!TALK.on){", "if(M.timer!==null&&s.k!=='survive'&&!s.hold&&!CUT.on&&!TALK.on){")
rep("if(M.tailFar>7)", "if(M.tailFar>(s.lose||7))")
rep("if(c.ai&&c.ai.arrived){ok=true;M.tailEnd=", "if(c.ai&&(c.ai.arrived||hyp(c.x-s.to.x,c.y-s.to.y)<260)){c.ai.v=0;c.ai.arrived=true;ok=true;M.tailEnd=")
rep("failMission('They got away')", "failMission(s.escFail||'They got away')")
rep("if(M.idx>=MIS.length){startEnding();return}", "if(M.idx>=MIS.length||M.idx===ACT_BREAK||M.idx===ACT_BREAK2||(typeof ACT_BREAK3!=='undefined'&&M.idx===ACT_BREAK3)||(typeof ACT_BREAK4!=='undefined'&&M.idx===ACT_BREAK4)||(typeof ACT_BREAK5!=='undefined'&&M.idx===ACT_BREAK5)){startEnding();return}")
rep("function startEnding(){state='ending';", "function startEnding(){state='ending';END.act=typeof ACT_BREAK5!=='undefined'&&M.idx>ACT_BREAK5?6:typeof ACT_BREAK4!=='undefined'&&M.idx>ACT_BREAK4?5:typeof ACT_BREAK3!=='undefined'&&M.idx>ACT_BREAK3?4:M.idx>ACT_BREAK2?3:M.idx>ACT_BREAK?2:1;")
rep("otext('SILVER ROAD',", "otext(ENDTX().place,")
rep("otext('Kingsmere · leaving Port Solano',", "otext(ENDTX().sub,")
resub(r"const L=\[\[1\.2,6\.2,'Port Solano shrank.*?\]\];", "const L=ENDTX().L;")
resub(r"const arms=\[\[SGK\('Port Solano'\).*?\]\];", "const arms=ENDTX(SGK).arms;")
rep("function showEndCard(){END.card=true;", "function showEndCard(){END.card=true;endCardText();")
rep("['Missions',MIS.length+' / '+MIS.length]", "['Missions',Math.min(M.idx,MIS.length)+' / '+MIS.length]")
rep("bigMsg('FREE ROAM','The Fire Coast is open. Hunt down the hidden opals','#ffc93c',3.5);save()}", "{const T=ENDTX();bigMsg(T.roam[0],T.roam[1],'#ffc93c',4.5)}save()}")
rep("for(const k of pickups)drawPickup(k);", "for(const k of pickups)drawPickup(k);if(typeof xGround==='function')xGround();")
rep("if(VIG&&!GFX.lite)ctx.drawImage(VIG,0,0,W,H);", "if(typeof xScreen==='function')xScreen();if(VIG&&!GFX.lite)ctx.drawImage(VIG,0,0,W,H);")
rep("for(const c of cars){if(c.wreck||!c.driver||TY[c.t].fly||!vis(c.x,c.y,160))continue;", "for(const c of cars){if(c.wreck||!c.driver||TY[c.t].fly||(c===P.car&&M.noLights)||!vis(c.x,c.y,160))continue;")
rep("if(state==='play'&&!TALK.on&&!CUT.on&&!P.room){drawRouteWorld(GPS.way);", "if(state==='play'&&!TALK.on&&!CUT.on&&!P.room&&!M.noMap){drawRouteWorld(GPS.way);")
rep("\n else{\n ctx.save();rrect(ctx,mxp,myp,S,S,14);ctx.fillStyle='#0b3a55';ctx.fill();ctx.clip();\n miniBlit(cx,cy,span,mxp,myp,S);",
    "\n else if(M.noMap){ctx.save();rrect(ctx,mxp,myp,S,S,14);ctx.fillStyle='#7a5432';ctx.fill();ctx.strokeStyle='#000';ctx.lineWidth=3;ctx.stroke();ctx.restore();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='14px Anton, sans-serif';otext('DUST STORM',mxp+S/2,myp+S*.44,'#ffd8a0',4);ctx.font='600 12px Barlow, sans-serif';otext('No map. Follow the road',mxp+S/2,myp+S*.6,'#fff',3)}\n else{\n ctx.save();rrect(ctx,mxp,myp,S,S,14);ctx.fillStyle='#0b3a55';ctx.fill();ctx.clip();\n miniBlit(cx,cy,span,mxp,myp,S);")
rep("function toggleMap(){if(state!=='play'||(menu&&menu!=='map'))return;", "function toggleMap(){if(state!=='play'||(menu&&menu!=='map'))return;if(!mapOpen&&M.noMap){toast('The dust is too thick to read a map. Follow the road','#d9a066');return}")
rep("<span>v0.2 · Act 1</span>", "<span>v0.7 · Act 6</span>")
# ---- map fixes: old saves' fog no longer smears into stripes, unexplored land is dimmed not flat grey, city names don't overlap ----
rep("fog:fogStr(),", "fog:FGX+':'+fogStr(),")
rep("function fogLoad(str){FOG.fill(0);if(str)for(", "function fogLoad(str){FOG.fill(0);const fm=str&&/^(\\d+):/.exec(str);if(str&&!(fm&&+fm[1]===FGX)){for(const C of CITIES)if(P.found&&P.found[C.n])fogReveal(C.cx,C.cy,Math.max(C.w,C.h)/2+1500);str=''}else if(fm)str=str.slice(fm[0].length);if(str)for(")
rep("if(sv.fog)fogLoad(sv.fog);if(sv.found)P.found=sv.found;", "if(sv.found)P.found=sv.found;fogLoad(sv.fog||'');")
rep("img.data[o]=118;img.data[o+1]=122;img.data[o+2]=128;img.data[o+3]=FOG[k]?0:236", "img.data[o]=30;img.data[o+1]=36;img.data[o+2]=46;img.data[o+3]=FOG[k]?0:150")
rep("['#767a80','Not explored yet']", "['#5a5f58','Not explored yet']")
rep("for(const C of CITIES){if(mapHidC(C))continue;const[a,b]=mp(C.cx,C.y0),w=ctx.measureText(C.n).width/2+3;boxes.push([a-w,b-24,a+w,b-4])}}",
    "const cb=[];for(const C of CITIES){if(mapHidC(C))continue;const[a,b]=mp(C.cx,C.y0),[,b2]=mp(C.cx,C.y0+C.h),w=ctx.measureText(C.n).width/2+3;let pick=null;for(const[x,y]of[[a,b-14],[a,b2+14],[a+w+6,b-14],[a-w-6,b-14],[a+w+6,b2+14],[a-w-6,b2+14],[a,b-36],[a,b2+36]]){const q=[x-w,y-10,x+w,y+10];if(!cb.some(r=>q[0]<r[2]&&q[2]>r[0]&&q[1]<r[3]&&q[3]>r[1])){pick=[x,y,q];break}}if(!pick)pick=[a,b-14,[a-w,b-24,a+w,b-4]];cb.push(pick[2]);boxes.push(pick[2]);C._lp=[pick[0],pick[1]]}}")
resub(r"const\[a,b\]=mp\(C\.cx,C\.y0\);ctx\.font=\(W<600\?'12px':'16px'\)\+' (\w+), sans-serif';otext\(C\.n,a,b-14,P\.visited\[C\.id\]\?'#fff':'#c9c3b5',4\);C\._lab=\[a,b-14\]\}",
    r"const[a,b]=C._lp||(([x,y])=>[x,y-14])(mp(C.cx,C.y0));ctx.font=(W<600?'12px':'16px')+' \1, sans-serif';otext(C.n,a,b,P.visited[C.id]?'#fff':'#c9c3b5',4);C._lab=[a,b]}")

# ---- Eddy's textures: lots get his grass and concrete, his hospital and police tops replace the drawn cross and star ----
rep("ctx.fillStyle=C.ps?'#6fb257':'#62a352';ctx.fillRect(L.x+SIDE,L.y+SIDE,LOT-2*SIDE,LOT-2*SIDE);", "ctx.fillStyle=C.ps?'#6fb257':'#62a352';ctx.fillRect(L.x+SIDE,L.y+SIDE,LOT-2*SIDE,LOT-2*SIDE);eLot(C.ps?'#6fb257':'#62a352',L.x+SIDE,L.y+SIDE,LOT-2*SIDE,LOT-2*SIDE);")
rep("ctx.fillStyle=L.g;ctx.fillRect(L.x+SIDE,L.y+SIDE,LOT-2*SIDE,LOT-2*SIDE);", "ctx.fillStyle=L.g;ctx.fillRect(L.x+SIDE,L.y+SIDE,LOT-2*SIDE,LOT-2*SIDE);eLot(L.g,L.x+SIDE,L.y+SIDE,LOT-2*SIDE,LOT-2*SIDE);")
rep("ctx.fillStyle=S.g;ctx.fillRect(S.x+SIDE,S.y+SIDE,S.w-2*SIDE,S.h-2*SIDE);", "ctx.fillStyle=S.g;ctx.fillRect(S.x+SIDE,S.y+SIDE,S.w-2*SIDE,S.h-2*SIDE);eLot(S.g,S.x+SIDE,S.y+SIDE,S.w-2*SIDE,S.h-2*SIDE);")
rep("if(dc==='hospital'){", "if((dc==='hospital'||dc==='police')&&b._et){}else if(dc==='hospital'){")
rep("const MAPS=1/18,mapCv=", "function eLot(){}\nconst MAPS=1/18,mapCv=")

# ---- speed: fewer pixels, the vignette moved to the page, smaller tile-painting slices, cheaper hills ----
rep("cap=b>1.25?(px>1.1e6?1.25:px>6e5?1.5:b):b;return Math.max(b>=1.5?1:.75,cap*GFX.rs)}", "cap=b>1.1?(px>1.1e6?1:px>6e5?1.2:Math.min(b,1.5)):b;return Math.max(b>=1.5?.7:.6,cap*GFX.rs)}")
rep("if(typeof xScreen==='function')xScreen();if(VIG&&!GFX.lite)ctx.drawImage(VIG,0,0,W,H);", "if(typeof xScreen==='function')xScreen();")
rep("if(need.length){need.sort(bjNear);bjRun(need,BAKE0+(state==='title'?3:5))}", "if(need.length){need.sort(bjNear);bjRun(need,BAKE0+3)}")
rep("if(need.length){need.sort(bjNear);bjRun(need,BAKE0+7)}", "if(need.length){need.sort(bjNear);bjRun(need,BAKE0+4.5)}")
rep("if(performance.now()<BAKE0+4&&state!=='title'){const t=bjAhead(CHUNKS,'t',i0,i1,j0,j1);if(t)bjRun([bjNew('t',t[0],t[1])],BAKE0+4.5,4);", "if(performance.now()<BAKE0+2.5&&state!=='title'){const t=bjAhead(CHUNKS,'t',i0,i1,j0,j1);if(t)bjRun([bjNew('t',t[0],t[1])],BAKE0+3,3);")
rep("if(performance.now()<BAKE0+4.5){const r=bjAhead(RCH,'r',i0,i1,j0,j1);if(r)bjRun([bjNew('r',r[0],r[1])],BAKE0+5,4)}", "if(performance.now()<BAKE0+3){const r=bjAhead(RCH,'r',i0,i1,j0,j1);if(r)bjRun([bjNew('r',r[0],r[1])],BAKE0+3.5,3)}")
rep("function drawRoads(){const want=GFX.mode==='fast'?.6:1;", "function drawRoads(){const want=GFX.mode==='fast'?.6:GFX.mode==='high'?1:.75;")
rep("const GGH={on:true,G:128,", "const GGH={on:true,G:256,")
rep("const cv=$('#c');let ctx=cv.getContext('2d');", "const cv=$('#c');let ctx=cv.getContext('2d',{alpha:false});")
rep("if(twist<1.2){ctx.setTransform(", "if(twist<2.5){ctx.setTransform(")
rep("const rc=RCH.get(ci+','+cj);if(!rc||!q.road)continue;const rs=rc.cv.width/CH;ggTri(", "const rc=RCH.get(ci+','+cj);if(!rc||!q.road)continue;const rs=rc.cv.width/CH;if(Math.abs(p00x+p11x-p10x-p01x)+Math.abs(p00y+p11y-p10y-p01y)<.6){ctx.setTransform(A*ax/G,A*ay/G,A*bx/G,A*by/G,A*ox+E,A*oy+F);ctx.drawImage(rc.cv,(x0-ci*CH)*rs,(y0-cj*CH)*rs,G*rs,G*rs,0,0,G,G);continue}ggTri(")

# ---- speed pass 2: no slow colour-blend fills, flat ground and lighter crowds in Lite and Fast, a real Fast mode, and game time on the G overlay ----
rep("ctx.save();ctx.globalCompositeOperation='saturation';ctx.fillStyle=`rgba(128,128,128,${Math.min(.85,t*.8+f*.3)})`;ctx.fillRect(0,0,W,H);\n ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(120,175,235,${t*.28+f*.1})`;ctx.fillRect(0,0,W,H);", "ctx.save();ctx.fillStyle=`rgba(150,178,210,${Math.min(.62,t*.45+f*.2)})`;ctx.fillRect(0,0,W,H);")
rep("function coldScreen(){const t=COLD.v,f=clamp(Math.max((COLD.v-.55)/.45*(P.gear?.5:1),(.85-P.warm)/.6),0,1);if(t<.01&&f<.01)return;", "function coldScreen(){const t=COLD.v,f=clamp(Math.max((COLD.v-.55)/.45*(P.gear?.5:1),(.85-P.warm)/.6),0,1);if(t<.06&&f<.01)return;")
rep("if(f>0){ctx.globalCompositeOperation='screen';ctx.fillStyle=`rgba(190,220,255,${f*.16})`;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over'}", "")
rep("const GGH={on:true,G:256,", "let GGH_ON=true;const GGH={get on(){return GGH_ON&&!GFX.lite},set on(v){GGH_ON=v},G:256,")
rep("if(GFX.mode==='fast')return Math.min(b,1);", "if(GFX.mode==='fast')return .75;")
rep("function setGfx(m){GFX.mode=m;GFX.rs=1;GFX.ceil=1;", "function setGfx(m){GFX.mode=m;GFX.rs=1;GFX.ceil=1;GFX.lite=m==='fast';")
rep("if(g==='high'||g==='fast'||g==='auto')GFX.mode=g}catch(e){}", "if(g==='high'||g==='fast'||g==='auto')GFX.mode=g}catch(e){}GFX.lite=GFX.mode==='fast';")
rep("*DIFF.traffic),civ=", "*DIFF.traffic*(GFX.lite?.6:1)),civ=")
rep("if(peds.length<(inCity?(big2?46:40):8))", "if(peds.length<(inCity?(big2?46:40):8)*(GFX.lite?.6:1))")
rep("if(fps<54){PERF.good=0;if(++PERF.slow>=2){", "if(fps<54){PERF.good=0;if(fps<42&&!GFX.lite){GFX.lite=true;PERF.cool=1}if(++PERF.slow>=1){")
rep("try{if(!paused){update(dt);bungyUpd(dt)}", "const J0=performance.now();try{if(!paused){update(dt);bungyUpd(dt)}")
rep("render();if(state==='title'&&!document.getElementById('title').hidden)drawKeyArt(now)}catch(err)", "render();FPSM.js=(FPSM.js||0)*.92+(performance.now()-J0)*.08;if(state==='title'&&!document.getElementById('title').hidden)drawKeyArt(now)}catch(err)")
rep("S.ms.toFixed(1)+' ms · worst '", "S.ms.toFixed(1)+' ms · game '+(FPSM.js||0).toFixed(1)+' ms'+(GFX.lite?' · lite':'')+' · worst '")

rep("const g=mapCv.getContext('2d'),pts=[[PSR.x", "const t1=document.createElement('canvas');t1.width=t1.height=1;const g=t1.getContext('2d'),pts=[[PSR.x")
rep("const d=g.getImageData(Math.round(x*MAPS),Math.round(y*MAPS),1,1).data;r+=d[0]", "g.clearRect(0,0,1,1);g.drawImage(mapCv,Math.round(x*MAPS),Math.round(y*MAPS),1,1,0,0,1,1);const d=g.getImageData(0,0,1,1).data;r+=d[0]")

# ---- speed pass 3: paint the streets before play starts, lighter tiles in Lite, fewer tiles kept, a steadier Auto ----
rep("const CH=1024,CHS=.5,CHUNKS=new Map();let chunkBudget=2,", "const CH=1024,CHUNKS=new Map();let CHS=.5,chunkBudget=2,")
rep("if(kind==='t'){cv=poolCv(CH*CHS);", "if(kind==='t'){CHS=GFX.lite?.375:.5;cv=poolCv(CH*CHS);")
rep("J={k,kind,i,j,cv,g,it,coast:null,started:false,seen:GT,rcs:RCS};", "J={k,kind,i,j,cv,g,it,coast:null,started:false,seen:GT,rcs:RCS,chs:CHS};")
rep("function bjStep(J){const pc=GG_COAST;if(J.started)GG_COAST=J.coast;", "function bjStep(J){const pc=GG_COAST;if(J.started)GG_COAST=J.coast;if(J.kind==='t')CHS=J.chs;")
rep("img=ch?ch.cv:mapCv,ss=ch?CHS:MAPS,sx=ch?(x0-ci*CH)*CHS:x0*MAPS,sy=ch?(y0-cj*CH)*CHS:y0*MAPS;", "img=ch?ch.cv:mapCv,cs=ch?ch.cv.width/CH:MAPS,ss=cs,sx=ch?(x0-ci*CH)*cs:x0*MAPS,sy=ch?(y0-cj*CH)*cs:y0*MAPS;")
rep("const want=GFX.mode==='fast'?.6:GFX.mode==='high'?1:.75;if(want!==RCS){RCS=want;RCH.clear()}", "const want=GFX.mode==='high'?1:GFX.lite?.5:GFX.mode==='fast'?.6:.75;if(want!==RCS){RCS=want}")
rep("tilePut(CHUNKS,40,", "tilePut(CHUNKS,24,")
rep("tilePut(RCH,20,", "tilePut(RCH,16,")
html = html.replace("CVPOOL.length<8", "CVPOOL.length<12")
# the first few seconds of play paint everything on screen and the ring around it, under the title card
rep("const PERF={t0:0,", "const WARM={on:false,t0:0};const PERF={t0:0,")
rep("if(need.length){need.sort(bjNear);bjRun(need,BAKE0+3)}", "const wb=WARM.on?32:3;if(need.length){need.sort(bjNear);bjRun(need,BAKE0+wb,WARM.on?80:10)}\n if(WARM.on){let t=null;for(let r=0;r<12&&performance.now()<BAKE0+wb;r++){t=bjAhead(CHUNKS,'t',i0,i1,j0,j1);if(!t)break;bjRun([bjNew('t',t[0],t[1])],BAKE0+wb,80)}if(!need.length&&!bjAhead(CHUNKS,'t',i0,i1,j0,j1))WARM.tok=1}")
rep("if(need.length){need.sort(bjNear);bjRun(need,BAKE0+4.5)}", "const rb=WARM.on?performance.now()+28:BAKE0+4.5;if(need.length){need.sort(bjNear);bjRun(need,rb,WARM.on?80:10)}\n if(WARM.on){for(let r=0;r<12&&performance.now()<rb;r++){const t=bjAhead(RCH,'r',i0,i1,j0,j1);if(!t)break;bjRun([bjNew('r',t[0],t[1])],rb,80)}if(!need.length&&!bjAhead(RCH,'r',i0,i1,j0,j1))WARM.rok=1}")
rep("function render(){fpsTick();", "function render(){fpsTick();if(WARM.on&&(state!=='play'||WARM.tok&&WARM.rok&&performance.now()-WARM.t0>1500||performance.now()-WARM.t0>7000)){WARM.on=false;FPSM.t.length=0;FPSM.cache=null;PERF.t0=0}WARM.tok=WARM.rok=0;")
rep("if(TOUCH)showOv('#touch',true)}\nlet PICKED_DIFF", "WARM.on=true;WARM.t0=performance.now();if(TOUCH)showOv('#touch',true)}\nlet PICKED_DIFF")
rep("if(GFX.mode!=='auto'||paused||document.hidden||state==='title'&&GT<2)return;", "if(GFX.mode!=='auto'||paused||document.hidden||WARM.on||state==='title'&&GT<2)return;")
# once Auto has turned the light effects on, they stay on, so the tiles are not painted twice
rep("if(GFX.lite&&PERF.good>=20){GFX.lite=false;PERF.good=0}", "")
# the corner map redraws its fog less often in Lite
rep("if((MINI.gen!==fogGen&&GT-(MINI.t||0)>.5)", "if((MINI.gen!==fogGen&&GT-(MINI.t||0)>(GFX.lite?2.5:.5))")

# Auto remembers what it settled on, so the next visit starts there instead of finding it again
rep("GFX.mode=g}catch(e){}GFX.lite=GFX.mode==='fast';", "GFX.mode=g}catch(e){}GFX.lite=GFX.mode==='fast';try{const a=JSON.parse(localStorage.getItem('gangheat_auto')||'null');if(GFX.mode==='auto'&&a){GFX.lite=!!a.lite;GFX.rs=Math.max(.6,Math.min(1,+a.rs||1));GFX.ceil=Math.min(1,GFX.rs+.1)}}catch(e){}")
rep("function setGfx(m){GFX.mode=m;", "{const _pt=perfTick;perfTick=function(n){const a=GFX.lite,b=GFX.rs;_pt(n);if(GFX.mode==='auto'&&(a!==GFX.lite||b!==GFX.rs))try{localStorage.setItem('gangheat_auto',JSON.stringify({lite:GFX.lite,rs:GFX.rs}))}catch(e){}}}\nfunction setGfx(m){try{localStorage.removeItem('gangheat_auto')}catch(e){}GFX.mode=m;")

# ---- speed pass 4: streets settle before their roads are painted, more tiles kept, a freeze finder, the Gang Heat Studios opening ----
# A new house or yard used to wipe the painted road tiles around it, so walking into a suburb repainted the same roads again and again.
# Now the houses and yards around a road tile are all built first, a few milliseconds a frame, and the tile is painted once.
rep("function bjRun(list,until,max){let first=true,n=0;max=max||10;for(const J of list){while(true){", "function bjRun(list,until,max){let first=true,n=0;max=max||10;for(const J of list){if(!J)continue;while(true){")
rep("function roadDirty(x0,y0,x1,y1){", "function lazyNear(i,j){if(!lazyLeft)return 0;let n=0;for(let b=j-1;b<=j+1;b++)for(let a=i-1;a<=i+1;a++){const q=LAZY.get(b*4096+a);if(q)n+=q.length}return n}\nfunction rjNew(i,j,until){if(BJ.has('r'+i+','+j)||!lazyNear(i,j))return bjNew('r',i,j);const u=until||performance.now()+(WARM.on||window.INTRO&&window.INTRO.on?30:4);\n while(lazyNear(i,j)&&performance.now()<u)lazyRun((i+.5)*CH,(j+.5)*CH,CH*1.49,1);return lazyNear(i,j)?null:bjNew('r',i,j)}\nfunction roadDirty(x0,y0,x1,y1){")
rep("else{drawRoadsQuick(i*CH,j*CH,CH);need.push(bjNew('r',i,j))}}", "else{drawRoadsQuick(i*CH,j*CH,CH);const J=rjNew(i,j);if(J)need.push(J)}}")
rep("if(!t)break;bjRun([bjNew('r',t[0],t[1])],rb,80)}", "if(!t)break;bjRun([rjNew(t[0],t[1],rb)],rb,80)}")
rep("if(r)bjRun([bjNew('r',r[0],r[1])],BAKE0+3.5,3)", "if(r)bjRun([rjNew(r[0],r[1],BAKE0+3.5)],BAKE0+3.5,3)")
# keep more painted tiles, so streets you walked through are still ready when you come back
rep("tilePut(CHUNKS,24,", "tilePut(CHUNKS,40,")
rep("tilePut(RCH,16,", "tilePut(RCH,32,")
html = html.replace("CVPOOL.length<12", "CVPOOL.length<16")
# Dez's shading: the same few colour blends are reused instead of being made again every frame
rep("function drawPlayer(p,pl){", "const GPCM=new Map();function GPC(k,mk){let g=GPCM.get(k);if(!g){if(GPCM.size>160)GPCM.clear();g=mk();GPCM.set(k,g)}return g}\nfunction drawPlayer(p,pl){")
rep("const sg=ctx.createRadialGradient(2+sunX*.014,3+sunY*.014,1,2+sunX*.014,3+sunY*.014,11);sg.addColorStop(0,'rgba(0,0,0,.34)');sg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.ellipse(2+sunX*.014,3+sunY*.014,10,11,0,0,TAU);ctx.fill();",
    "{const ox=2+sunX*.014,oy=3+sunY*.014;ctx.translate(ox,oy);ctx.fillStyle=GPC('psh',()=>{const g=ctx.createRadialGradient(0,0,1,0,0,11);g.addColorStop(0,'rgba(0,0,0,.34)');g.addColorStop(1,'rgba(0,0,0,0)');return g});ctx.beginPath();ctx.ellipse(0,0,10,11,0,0,TAU);ctx.fill();ctx.translate(-ox,-oy)}")
rep("const tg=ctx.createLinearGradient(-5,0,5,0);tg.addColorStop(0,shade(sh,-.32));tg.addColorStop(.55,sh);tg.addColorStop(1,shade(sh,.18));",
    "const tg=GPC('pt'+sh,()=>{const g=ctx.createLinearGradient(-5,0,5,0);g.addColorStop(0,shade(sh,-.32));g.addColorStop(.55,sh);g.addColorStop(1,shade(sh,.18));return g});")
rep("const hg=ctx.createRadialGradient(2.4,-1,0,1.4,0,4.2);hg.addColorStop(0,shade(sk,.12));hg.addColorStop(1,shade(sk,-.12));",
    "const hg=GPC('ph'+sk,()=>{const g=ctx.createRadialGradient(2.4,-1,0,1.4,0,4.2);g.addColorStop(0,shade(sk,.12));g.addColorStop(1,shade(sk,-.12));return g});")
rep("const g=ctx.createRadialGradient(cx-1,-1,0,cx,0,r+.5);g.addColorStop(0,hl);g.addColorStop(1,hcol);",
    "const g=GPC('pc'+cx+','+r+hl+hcol,()=>{const q=ctx.createRadialGradient(cx-1,-1,0,cx,0,r+.5);q.addColorStop(0,hl);q.addColorStop(1,hcol);return q});")
rep("const g=ctx.createRadialGradient(-.6,-1.2,0,-.2,0,4.6);g.addColorStop(0,shade(p.hat,.25));g.addColorStop(1,p.hat);",
    "const g=GPC('pa'+p.hat,()=>{const q=ctx.createRadialGradient(-.6,-1.2,0,-.2,0,4.6);q.addColorStop(0,shade(p.hat,.25));q.addColorStop(1,p.hat);return q});")
# freeze finder: the G overlay also shows the slowest frame of the game's own code in the last 5 seconds and what it was busy with,
# so a freeze can be told apart from the browser's own drawing
rep("function lazyRun(cx,cy,r,budget){if(!lazyLeft)return 0;", "function lazyRun(cx,cy,r,budget){if(!lazyLeft)return 0;const LZ0=performance.now();try{return lazyRun0(cx,cy,r,budget)}finally{FPSM.lz=(FPSM.lz||0)+performance.now()-LZ0}}\nfunction lazyRun0(cx,cy,r,budget){")
rep("function bjStep(J){const pc=GG_COAST;", "function bjStep(J){const BK0=performance.now();try{return bjStep0(J)}finally{FPSM.bk=(FPSM.bk||0)+performance.now()-BK0}}\nfunction bjStep0(J){const pc=GG_COAST;")
rep("FPSM.js=(FPSM.js||0)*.92+(performance.now()-J0)*.08;", "{const jn=performance.now(),jm=jn-J0,jt=FPSM.jt||(FPSM.jt=[]);FPSM.js=(FPSM.js||0)*.92+jm*.08;jt.push([jn,jm,FPSM.bk||0,FPSM.lz||0]);FPSM.bk=FPSM.lz=0;while(jt.length&&jn-jt[0][0]>5000)jt.shift()}")
rep("const J0=performance.now();try{if(!paused)", "FPSM.bk=FPSM.lz=0;const J0=performance.now();try{if(!paused)")
rep("W/2,H-18,S.fps>=55?'#7cfc9a':'#ff8a7a',3)}}", "W/2,H-18,S.fps>=55?'#7cfc9a':'#ff8a7a',3);\n  {let w=null;for(const q of FPSM.jt||[])if(!w||q[1]>w[1])w=q;const ua=navigator.userAgent||'',br=/Edg\\//.test(ua)?'Edge':/Firefox\\//.test(ua)?'Firefox':/Chrome\\//.test(ua)?'Chrome':/Safari\\//.test(ua)?'Safari':'browser';\n   otext('game worst '+(w?w[1].toFixed(0):0)+' ms (tiles '+(w?w[2].toFixed(0):0)+', streets '+(w?w[3].toFixed(0):0)+') · '+br+' · '+(window.devicePixelRatio||1)+'x',W/2,H-34,'#ffe08a',3)}}}")
# the opening plays over the title while the city near where play starts is built and painted; the game's own frames wait for it
rep("function frame(now){if(now-lastDraw<1000/60-2){requestAnimationFrame(frame);return}", "function frame(now){if(now-lastDraw<1000/60-2){requestAnimationFrame(frame);return}if(window.INTRO&&window.INTRO.on&&state==='title'){requestAnimationFrame(frame);return}")
INTRO_HTML = open('/home/user/eng/intro.html', encoding='utf-8').read().strip()
rep("<body>", "<body>\n" + INTRO_HTML)

# ---- speed pass 5: roof pictures. Each building's roof is painted into its own little picture the first time it is seen.
# Only 150 were kept, so walking around threw them away and painted them again nonstop (260 in 25 seconds), and every roof
# was repainted each time the sun moved a notch. Now 400 are kept, a new one is only painted while the frame has time,
# and the sun is followed in 16 steps instead of 32 ----
rep("if(GGRF.map.size>150)", "if(GGRF.map.size>400)")
rep("if(GGRF.budget<=0||(GGRF.budget<2&&!ggSprOk()))return null;GGRF.budget--;", "if(GGRF.budget<=0||!(GGRF.budget<2?ggSprOk():typeof BAKE0==='undefined'||performance.now()-BAKE0<11||GT-(GGRF.last||0)>.07))return null;GGRF.budget--;GGRF.last=GT;")
rep("const a=Math.round(Math.atan2(-sunY,-sunX)/TAU*32),dq=Math.round(dark*10);GGLK.k=a*100+dq;GGLK.lx=Math.cos(a/32*TAU);GGLK.ly=Math.sin(a/32*TAU);GGLK.dk=1-dq/10*.9;",
    "const a=Math.round(Math.atan2(-sunY,-sunX)/TAU*16),dq=Math.round(dark*6);GGLK.k=a*100+dq;GGLK.lx=Math.cos(a/16*TAU);GGLK.ly=Math.sin(a/16*TAU);GGLK.dk=1-dq/6*.9;")
# the freeze finder also names the slowest parts of the game's slowest frame
rep("jt.push([jn,jm,FPSM.bk||0,FPSM.lz||0]);", "jt.push([jn,jm,FPSM.bk||0,FPSM.lz||0,typeof phTake==='function'?phTake(jm):'']);")
rep("' ms (tiles '+(w?w[2].toFixed(0):0)+', streets '+(w?w[3].toFixed(0):0)+') · '", "' ms (tiles '+(w?w[2].toFixed(0):0)+', streets '+(w?w[3].toFixed(0):0)+(w&&w[4]?', '+w[4]:'')+') · '")

# ---- speed pass 6: Eddy's G shots named the HUD (up to 67 ms) and traffic (23 ms), but the game code itself runs fast in tests,
# so the freezes look like the browser cleaning up memory and making new pictures in the middle of a frame. Fewer throwaway pictures:
# the spare-canvas pool kept ground and street tiles together and threw a canvas away whenever the sizes didn't match,
# changing text (distances, timers, the G line) was turned into a new picture after only 3 frames, and two small helper
# pictures were made from scratch every time a ground tile was painted ----
def swapfn(start, end, new):
    global html
    i = html.find(start); assert i >= 0 and html.find(start, i+1) < 0, start
    j = html.find(end, i); assert j > i, end
    html = html[:i] + new + html[j:]
rep("const CVPOOL=[];function poolCv(n){const c=CVPOOL.pop();if(c&&c.width===n){c.getContext('2d').setTransform(1,0,0,1,0,0);c.getContext('2d').clearRect(0,0,n,n);return c}",
    "const CVPOOL=[];function poolCv(n){for(let k=CVPOOL.length-1;k>=0;k--){const c=CVPOOL[k];if(c.width!==n)continue;CVPOOL.splice(k,1);const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,n,n);return c}")
rep("if(CVPOOL.length<16)CVPOOL.push(M.get(old).cv);", "if(CVPOOL.length>=20)CVPOOL.shift();CVPOOL.push(M.get(old).cv);")
rep("const n=(TXSEEN.get(k)||0)+1;if(n<3){", "const n=(TXSEEN.get(k)||0)+1;if(n<(t.length>48?1e9:12)){")
rep("if(TXB.n>=6)return null;", "if(TXB.n>=2)return null;")
swapfn("function ggMacro(g,x0,y0,w,h){", "\n/* the high country",
r"""const GGMC=new Map();
function ggMacro(g,x0,y0,w,h){const S=32,gx=Math.floor(x0/S)*S-S,gy=Math.floor(y0/S)*S-S,nw=Math.ceil((x0+w-gx)/S)+2,nh=Math.ceil((y0+h-gy)/S)+2,key=gx+','+gy+','+nw+','+nh;let E=GGMC.get(key);
 if(E){GGMC.delete(key);GGMC.set(key,E)}else{const mk=()=>{const c=document.createElement('canvas');c.width=nw;c.height=nh;return c},c1=mk(),c2=mk(),g1=c1.getContext('2d'),g2=c2.getContext('2d'),A=g1.createImageData(nw,nh),B=g2.createImageData(nw,nh);
 for(let j=0;j<nh;j++)for(let i=0;i<nw;i++){const x=gx+i*S,y=gy+j*S,dry=clamp((fbm(x*.00045,y*.00045,31)-.5)*3,-1,1),lt=(fbm(x*.0016+9,y*.0016-4,32)-.5)*2,o=(j*nw+i)*4;
  if(dry>0){A.data[o]=205;A.data[o+1]=190;A.data[o+2]=105;A.data[o+3]=dry*88}else{A.data[o]=25;A.data[o+1]=70;A.data[o+2]=25;A.data[o+3]=-dry*80}
  if(lt>0){B.data[o]=255;B.data[o+1]=255;B.data[o+2]=220;B.data[o+3]=lt*45}else{B.data[o+1]=20;B.data[o+3]=-lt*60}}
 g1.putImageData(A,0,0);g2.putImageData(B,0,0);E={c1,c2};GGMC.set(key,E);if(GGMC.size>160)GGMC.delete(GGMC.keys().next().value)}
 g.imageSmoothingEnabled=true;g.drawImage(E.c1,gx-S/2,gy-S/2,nw*S,nh*S);g.drawImage(E.c2,gx-S/2,gy-S/2,nw*S,nh*S)}""")
swapfn("function hillshade(g,x0,y0,w,h){", "\nlet GG_COAST=null;",
r"""const GGHSC=new Map();
function hillshade(g,x0,y0,w,h){const i0=Math.floor(x0/HGS)-1,j0=Math.floor(y0/HGS)-1,nw=Math.ceil(w/HGS)+3,nh=Math.ceil(h/HGS)+3,key=i0+','+j0+','+nw+','+nh;let E=GGHSC.get(key);
 if(E){GGHSC.delete(key);GGHSC.set(key,E)}else{let c=document.createElement('canvas');c.width=nw;c.height=nh;const cg=c.getContext('2d'),im=cg.createImageData(nw,nh);let any=false;
 const hv=(i,j)=>i<0||j<0||i>=HGW||j>=HGH?0:HGT[j*HGW+i];
 for(let j=0;j<nh;j++)for(let i=0;i<nw;i++){const gi=i0+i,gj=j0+j,dx=hv(gi+1,gj)-hv(gi-1,gj),dy=hv(gi,gj+1)-hv(gi,gj-1),sh=clamp((dx+dy)*5.5,-.42,.32),o=(j*nw+i)*4;if(Math.abs(sh)<.006)continue;any=true;
  if(sh>0){im.data[o]=255;im.data[o+1]=248;im.data[o+2]=222;im.data[o+3]=sh*255}else{im.data[o]=18;im.data[o+1]=24;im.data[o+2]=44;im.data[o+3]=-sh*255}}
 if(any)cg.putImageData(im,0,0);else c=null;E={c};GGHSC.set(key,E);if(GGHSC.size>160)GGHSC.delete(GGHSC.keys().next().value)}
 if(!E.c)return;g.imageSmoothingEnabled=true;g.drawImage(E.c,i0*HGS+HGS/2,j0*HGS+HGS/2,nw*HGS,nh*HGS)}""")

# ---- speed pass 7: Eddy's plain-Chrome G shots were 60 fps with no hitches, except 270 ms stalls inside "roads".
#      Each road tile stroked the whole 25 km railways (with a sleeper dash every 12 units, so thousands of dashes)
#      and whole highways, for every tile they came near. Now only the stretch that crosses the tile is drawn,
#      with the dash pattern carried on from where it would have been. Tiles also stay in memory longer. ----
rep("function* drawRoadsStaticG(){",
 "/* long roads and railways: only the stretch that crosses the tile being painted is drawn. Stroking, and above all dashing,\n"
 "   a whole 25 km line for every tile froze the game for a quarter of a second. d is how far along the line the stretch starts,\n"
 "   so the dashes line up with the next tile's. */\n"
 "function plClip(o,pts,m){if(!o._cd){const c=[0];for(let i=1;i<pts.length;i++)c.push(c[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));o._cd=c}\n"
 " const key=vx0+','+vy0+','+vx1+','+vy1+','+m;if(o._ck===key)return o._cv;\n"
 " const a=vx0-m,b=vy0-m,c=vx1+m,d=vy1+m,runs=[];let s=-1;\n"
 " for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i],hit=!((p[0]<a&&q[0]<a)||(p[0]>c&&q[0]>c)||(p[1]<b&&q[1]<b)||(p[1]>d&&q[1]>d));\n"
 "  if(hit){if(s<0)s=i-1}else if(s>=0){runs.push([s,i-1]);s=-1}}\n"
 " if(s>=0)runs.push([s,pts.length-1]);\n"
 " const out=runs.map(([i0,i1])=>{const p=new Path2D(),sl=pts.slice(i0,i1+1);p.moveTo(sl[0][0],sl[0][1]);for(let i=1;i<sl.length;i++)p.lineTo(sl[i][0],sl[i][1]);return{p,pts:sl,d:o._cd[i0]}});\n"
 " o._ck=key;o._cv=out;return out}\n"
 "function* drawRoadsStaticG(){")
rep("for(const r of RAILP){if(r.x1<vx0-100||r.x0>vx1+100||r.y1<vy0-100||r.y0>vy1+100)continue;ggRail(r)}",
    "for(const r of RAILP){if(r.x1<vx0-100||r.x0>vx1+100||r.y1<vy0-100||r.y0>vy1+100)continue;for(const q of plClip(r,r.R.p,120)){if(!q.R)q.R={p:q.pts};ggRail(q)}}")
rep("ctx.setLineDash([5,7]);ctx.lineWidth=27;", "ctx.setLineDash([5,7]);ctx.lineDashOffset=r.d||0;ctx.lineWidth=27;")
rep("ctx.lineDashOffset=-1.2;ctx.setLineDash([1.2,10.8]);", "ctx.lineDashOffset=(r.d||0)-1.2;ctx.setLineDash([1.2,10.8]);")
rep("const hv=HPATHS.filter(h=>!(h.x1<vx0-200||h.x0>vx1+200||h.y1<vy0-200||h.y0>vy1+200));",
    "const hv=[];for(const h of HPATHS){if(h.x1<vx0-200||h.x0>vx1+200||h.y1<vy0-200||h.y0>vy1+200)continue;"
    "for(const q of plClip(h,h.pts,HWW+130)){if(q.sh===undefined){q.sh=h.sh;q.snow=null;if(h.snow){const sp=new Path2D();let any=false;"
    "for(let i=1;i<q.pts.length;i++){const m=q.pts[i-1],n=q.pts[i];if(tAt((n[0]+m[0])/2,(n[1]+m[1])/2)&512){sp.moveTo(m[0],m[1]);sp.lineTo(n[0],n[1]);any=true}}if(any)q.snow=sp}}hv.push(q)}}")
rep("yield;for(const h of hv){ctx.setLineDash([30,26]);ctx.lineWidth=3.2;", "yield;for(const h of hv){ctx.setLineDash([30,26]);ctx.lineDashOffset=h.d;ctx.lineWidth=3.2;")
rep("ctx.lineDashOffset=-27;ctx.lineWidth=2.6;", "ctx.lineDashOffset=h.d-27;ctx.lineWidth=2.6;")
# keep more tiles: as many as fit in about 80 MB of ground and 110 MB of streets, at least the old 40 and 32, at most 64
rep("function tilePut(M,cap,i,j,cv){M.set(i+','+j,{cv,used:GT});if(M.size>cap){",
    "function tileCap(M,n){return Math.max(M===RCH?32:40,Math.min(64,Math.floor((M===RCH?11e7:8e7)/(n*n*4))))}\n"
    "function tilePut(M,cap,i,j,cv){M.set(i+','+j,{cv,used:GT});cap=Math.max(cap,tileCap(M,cv&&cv.width||512));if(M.size>cap){")

# ---- extra systems (Rusty, sneaking, the Act 1 lock, titles) go in their own script before </body> ----
if extra:
    rep("</body>", "<script>\n" + extra + "\n</script>\n</body>")
if look:
    rep("</body>", "<script>\n" + look + "\n</script>\n</body>")
if act2:
    rep("</body>", "<script>\n" + act2 + "\n</script>\n</body>")
if os.path.exists('/home/user/eng/act3.js'):
    rep("</body>", "<script>\n" + open('/home/user/eng/act3.js', encoding='utf-8').read() + "\n</script>\n</body>")
rep("otext('GANGHEAT: SOUTHERN LEGACY',W/2,H*.4-", "otext('GANGHEAT: ASHLANDS',W/2,H*.4-")
if os.path.exists('/home/user/eng/act4.js'):
    rep("</body>", "<script>\n" + open('/home/user/eng/act4.js', encoding='utf-8').read() + "\n</script>\n</body>")
if os.path.exists('/home/user/eng/act5.js'):
    rep("</body>", "<script>\n" + open('/home/user/eng/act5.js', encoding='utf-8').read() + "\n</script>\n</body>")
if os.path.exists('/home/user/eng/act6.js'):
    rep("for(const p of peds){if(p.st==='down'||p.npc||Math.abs(p.x-w.x)>50", "for(const p of peds){if(p.st==='down'||p.npc||p.train||Math.abs(p.x-w.x)>50")
    rep("if(!P.car&&P.alive&&Math.abs(P.x-w.x)<50&&Math.abs(P.y-w.y)<50){const dx=P.x-w.x", "if(!(T.ride&&M.a6ride)&&!P.car&&P.alive&&Math.abs(P.x-w.x)<50&&Math.abs(P.y-w.y)<50){const dx=P.x-w.x")
    rep("</body>", "<script>\n" + open('/home/user/eng/act6.js', encoding='utf-8').read() + "\n</script>\n</body>")
rep(" const s=M.steps[M.si];if(!s)return;if(s.tick)s.tick(s,dt);", " const s=M.steps[M.si];if(!s)return;if(s.tick){s.tick(s,dt);if(!M.act||M.steps[M.si]!==s)return}")
rep("cold=(h>.18||!!(tAt(cam.x,cam.y)&512))&&!inVolc(cam.x,cam.y);", "cold=((h>.18||!!(tAt(cam.x,cam.y)&512))&&!inVolc(cam.x,cam.y))||!!M.a4snow;")
if os.path.exists('/home/user/eng/etex.js') and os.path.exists('/home/user/eng/etex_data.js'):
    rep("</body>", "<script>\n" + open('/home/user/eng/etex_data.js', encoding='utf-8').read() + open('/home/user/eng/etex.js', encoding='utf-8').read() + "\n</script>\n</body>")

# ---- speed pass 8: driving stalls ----
if os.path.exists('/home/user/eng/speed8.js'):
    rep("if(++_n%120===0)yield", "if(++_n%120===0||(_n%6===0&&bjOver()))yield", 2)
    rep("GGCB.n=2", "GGCB.n=1")
    rep("yield;if(det){const P2=gpats(g);g.fillStyle=P2.grass2", "yield;if(det)yield* ggMacroPrep(x0,y0,w,h);if(det){const P2=gpats(g);g.fillStyle=P2.grass2")
    rep("nh=Math.ceil((y0+h-gy)/S)+2,c=document.createElement('canvas');c.width=nw;c.height=nh;const cg=c.getContext('2d'),im=cg.createImageData(nw,nh);\n  for(let j=0;j<nh;j++)for(let i=0;i<nw;i++){const v=(fbm(", "nh=Math.ceil((y0+h-gy)/S)+2,c=ggScratch(nw,nh,2);const cg=c.getContext('2d'),im=cg.createImageData(nw,nh);\n  for(let j=0;j<nh;j++)for(let i=0;i<nw;i++){const v=(fbm(")
    rep("</body>", "<script>\n" + open('/home/user/eng/speed8.js', encoding='utf-8').read() + "\n</script>\n</body>")
if os.path.exists('/home/user/eng/prof.js'):
    rep("</body>", "<script>\n" + open('/home/user/eng/prof.js', encoding='utf-8').read() + "\n</script>\n</body>")
if os.path.exists('/home/user/eng/intro.js'):
    rep("</body>", "<script>\n" + open('/home/user/eng/intro.js', encoding='utf-8').read() + "\n</script>\n</body>")
rep("</body>", "<script>\n" + open('/home/user/eng/cutscenes.js', encoding='utf-8').read() + "\n</script>\n</body>")
rep("</body>", "<script>\n" + open('/home/user/eng/devtools.js', encoding='utf-8').read() + "\n</script>\n</body>")
rep("</body>", "<script>\n" + open('/home/user/eng/playbot.js', encoding='utf-8').read() + "\n</script>\n</body>")
if os.path.exists('/home/user/eng/fix7.js'):
    rep("</body>", "<script>\n" + open('/home/user/eng/fix7.js', encoding='utf-8').read() + "\n</script>\n</body>")

if os.path.exists('/home/user/eng/act7.js'):
    rep("</body>", "<script>\n" + open('/home/user/eng/act7.js', encoding='utf-8').read() + "\n</script>\n</body>")
    rep("<span>v0.7 · Act 6</span>", "<span>v0.8 · Act 7</span>")
rep("'Counter: buy · Door: leave'", "'Counter: buy · Door or E: leave'")
if os.path.exists('/home/user/eng/biome10.js'):
    rep("</body>", "<script>\n" + open('/home/user/eng/biome10.js', encoding='utf-8').read() + "\n</script>\n</body>")
# the final map, version 1.5: each file below is appended in this order (see README.md)
for extra in ['detail11.js', 'outback12.js', 'islands13.js', 'eggs14.js', 'fit14.js', 'climb15.js', 'buggy15.js', 'canopy16.js',
              'rivers18.js', 'cellar19.js', 'npc21.js', 'downtown21.js', 'hunt22.js', 'v15.js', 'dealer15.js', 'perf16.js', 'dpad23.js', 'ready22.js']:
    if os.path.exists('/home/user/eng/' + extra):
        rep("</body>", "<script>\n" + open('/home/user/eng/' + extra, encoding='utf-8').read() + "\n</script>\n</body>")
if os.path.exists('/home/user/eng/geo12_patch.py'):
    import importlib.util
    _sp = importlib.util.spec_from_file_location('geo12', '/home/user/eng/geo12_patch.py'); _g = importlib.util.module_from_spec(_sp); _sp.loader.exec_module(_g)
    html = _g.patch(html)
html = html.replace('Bungee', 'Anton').replace('Rubik', 'Barlow')
open(OUT, 'w', encoding='utf-8').write(html)
print('ok', len(html))
