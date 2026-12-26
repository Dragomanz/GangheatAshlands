# the pieces of the map maker that read the new street plans (run from fix33.py)
rep("const PJ=(la,lo)=>{const[x,y]=PROJ0(la,lo);return[x+SHX,y+SHY]};",rd('lay33.js')+rd('geo33.js')+"const PJ=(la,lo)=>{const[x,y]=PROJ0(la,lo);return toFlat(x+SHX,y+SHY)};")
rep("function unPJ(X,Y){X-=SHX;Y-=SHY;","function unPJ(X,Y){[X,Y]=toMap(X,Y);X-=SHX;Y-=SHY;")
rep("const COAST=GEO_COAST15.map(q=>PJ(q[0],q[1]));","const COAST=GEO_COAST15.map(q=>PJ(q[0],q[1]));shore33();")
rep("\ngeoRivers();\n","\ngeoRivers();rivers33();\n")
rep("const CBY={};CITIES.forEach(c=>CBY[c.id]=c);","cities33();const CBY={};CITIES.forEach(c=>CBY[c.id]=c);")
rep("for(const C of CITIES){if(C.inset)continue;let best=null;const lim=","for(const C of CITIES){if(C.inset||C.lay)continue;let best=null;const lim=")
rep("const x=C.x0+i*B,y=C.y0+j*B;const ok=okN(x,y);","const x=C.x0+i*B,y=C.y0+j*B;const ok=node33(C,i,j)&&okN(x,y);")
rep("if(C.nd[i][j]<0||C.nd[i+1][j]<0||C.nd[i][j+1]<0||C.nd[i+1][j+1]<0)continue;","if(!cell33(C,i,j)||C.nd[i][j]<0||C.nd[i+1][j]<0||C.nd[i][j+1]<0||C.nd[i+1][j+1]<0)continue;")
rep("dn:hyp((x+LOT/2-C.cx)/(C.w/2),(y+LOT/2-C.cy)/(C.h/2))};","dn:dn33(C,x+LOT/2,y+LOT/2)};")
rep("wet=cand.filter(c=>c.wet&&!c.cut);","wet=cand.filter(c=>c.wet&&!c.cut&&!C.lay);if(C.lay){for(const c of cand)if(c.wet&&!(C.lay.bridge||[]).includes((c.h?'h':'v')+c.i+','+c.j))c.cut=1;if(C.lay.sb!==undefined)cf.sb=C.lay.sb}")
rep("p:h.p.map(PJP)}));\nfunction endNode(s,near){if(s.c)return","p:road33(h.p)}));via33(HWYS);\nfunction endNode(s,near,to){if(s.c&&CBY[s.c].lay&&to&&to.c&&CBY[s.c].lay.gate[to.c]){const C=CBY[s.c],g=C.lay.gate[to.c],id=C.nd[g[0]][g[1]];if(id>=0&&NODES[id].e.length)return id;console.warn('gate33',s.c,to.c)}if(s.c)return")
rep("endNode(H.from,firstNear)","endNode(H.from,firstNear,H.to)",2)
rep("endNode(H.to,lastNear)","endNode(H.to,lastNear,H.from)",2)
# Port Solano's districts and towers on the new plan
rep("function psDistrict(x,y){const C=CBY.pso,fx=(x-C.x0)/C.w,fy=(y-C.y0)/C.h;return fx>.62&&fy<.42?'Harbourside':fx<.4&&fy<.4?'Northshore':fx>.58&&fy>.6?'Old Wharf':fx<.36?'Westfield Flats':fy>.62?'The Heights':'Downtown'}","function psDistrict(x,y){const C=CBY.pso,i=(x-C.x0)/400,j=(y-C.y0)/400;return j>=8.5?'The Heights':i>=14.12?(j>2.3?'Old Wharf':'Harbourside'):j<2?(i>=10?'Harbourside':'Northshore'):i<6.5?'Westfield Flats':'Downtown'}")
rep("const DT=window.DT21={cx:.58,cy:.4,rx:.34,ry:.33,lots:0};","const DT=window.DT21={cx:11.3/14,cy:4.7/11,rx:4/14,ry:3.6/11,lots:0};")
# streets on the edge of town grow out of the new outline, and keep off the ports
rep("(nearRoad(x,y,70)||nearCity(x,y,90)))return false}return true}","(nearRoad(x,y,70)||near33(x,y,90)))return false;if(inPort33(x,y,40))return false}return true}")
rep("const nodeAt=k=>horiz?C.nd[k][dy<0?0:C.ny]:C.nd[dx<0?0:C.nx][k];","const nodeAt=k=>C.lay?edge33(C,k,horiz,horiz?dy<0:dx<0):horiz?C.nd[k][dy<0?0:C.ny]:C.nd[dx<0?0:C.nx][k];")
# no double blocks in the middle of downtown
rep("if(!L1||!L2||L1.sb||L2.sb||deg.get(c.a)<3","if(!L1||!L2||L1.sb||L2.sb||C.ps&&Math.min(L1.dn,L2.dn)<.6||deg.get(c.a)<3")
# hidden opals, story places, beaches and weather stations that stood on ground which is now sea or street
rep("KIWIS.length=0;for(const[x,y,tr]of KB){let p={x,y};","KIWIS.length=0;for(const[x0,y0,tr]of KB){const[x,y]=opal33(x0,y0);let p={x,y};")
geo_=False
rep("mine(A4,'club',{x:49640,y:45840,","mine(A4,'club',{x:49204,y:45828,")
rep("mine(A4,'park',{x:49320,y:46880,","mine(A4,'park',{x:52080,y:45440,")
rep("const at={x:40830,y:40560};mine(A4,'ashby'","const at={x:41030,y:40735};mine(A4,'ashby'")
rep("{x:39960,y:39810,w:440,h:360,kind:'vine',p32:1,road:roadNear({x:40010,y:40330},500)}","{x:40376,y:40120,w:440,h:360,kind:'vine',p32:1,road:roadNear({x:40480,y:40640},500)}")
rep("mine(A5,'a6office2',{x:3940,y:34272,","mine(A5,'a6office2',{x:3930,y:34700,")
rep("['Brightwater Spit',62600,28800,1,0,","['Brightwater Spit',62000,29600,1,0,")
rep("['Yarrow Bells',47800,47700,-.1,1,","['Yarrow Bells',53000,47000,-1,.5,")
rep("['Marrin Point',3300,31300]","['Marrin Point',3635,31196]")
rep("['Solano Heads',58100,43500]","['Solano Heads',60687,43390]")
# the prison ferry lies at the pier in Yarrowgate's port
rep("const BA={foot:{x:48800,y:47520},x:48884,y:47665,n:1.047,a:2.618,side:1}","const BA={foot:{x:49618,y:46480},x:49450,y:46480,n:3.14159,a:1.5708,side:-1}")
rep("const KP=[[BA.x,BA.y],[49040,48010],[49330,48900],","const KP=[[BA.x,BA.y],[49400,47250],[49340,48050],[49360,48900],")
rep("m.gn='the wharf south of Yarrowgate'","m.gn='the pier in Yarrowgate'")
# stations: just outside each town, by the mouth of the tunnel (tools/stations.js)
if rd('stations33.json'):
    m=re.search(r"const PLAN=\[\[1,31920,.*?\]\];",h,flags=re.S)
    if m: h=h[:m.start()]+json.loads(rd('stations33.json'))['plan']+h[m.end():]
    elif not GEO: bad.append((0,'PLAN'))
geo_=True
rep("t:{j:FC(136,122)},p:FCA([[154,116],[150,118],[145,121],[140,123]])}","t:'dud',p:FCA([[154,116],[150,118]])}")
# the grids of farm roads keep their shape on the map
rep("let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of poly){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}\n const cx=(x0+x1)/2,cy=(y0+y1)/2,span=hyp(x1-x0,y1-y0)/2,ni=","let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of poly){const[x,y]=toMap(q[0],q[1]);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}\n const cx=(x0+x1)/2,cy=(y0+y1)/2,span=hyp(x1-x0,y1-y0)/2,ni=")
rep("const pos=(i,j)=>[cx+ca*i*s1-sa*j*s2,cy+sa*i*s1+ca*j*s2];","const pos=(i,j)=>toFlat(cx+ca*i*s1-sa*j*s2,cy+sa*i*s1+ca*j*s2);")
rep("{const C1=PJ(...FC(60,98)),C2=PJ(...FC(100,104));sd=777;","{const C1=toMap(...PJ(...FC(60,98))),C2=toMap(...PJ(...FC(100,104)));sd=777;")
# the boat jetties are in the ports
rep("'hkk'].includes(C.id))continue;let best=null,bs=1e9;\n","'hkk'].includes(C.id))continue;let best=mar33(C),bs=best?-1e9:1e9;\n")
rep("const{d,shore,open}=best,len=Math.min(170,open*20*.55),","const{d,shore,open}=best,len=best.len||Math.min(170,open*20*.55),")
