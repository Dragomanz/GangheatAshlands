#!/usr/bin/env python3
"""v2.3: trains, stations, the ride, skyscrapers, map icons, dev tools and more. Run after ../fix30 and before side28/fast28.py:
     python3 fix31.py ../../index.html [out.html]
   Small changes inside the engine (each must match exactly once, or was made already), then the *31.js scripts are put in
   just before </body>. Running it again replaces them."""
import re,sys,os
here=os.path.dirname(os.path.abspath(__file__));src=sys.argv[1];out=sys.argv[2] if len(sys.argv)>2 else src
h=open(src,encoding='utf-8',newline='').read()
def rep(a,b,n=1):
    global h
    if a in b and h.count(b)==n:return
    if h.count(a)==n:h=h.replace(a,b)
    else:assert h.count(a)==0 and h.count(b)>=n,(h.count(a),h.count(b),a[:100])
# 12. police are a bit slower, in cars and on foot
rep("let mx=T.max*(1+(c.tune||0)*.1)*(c.slowMul||1)*(c.turbo?1.9:1),acc=T.acc*(1+(c.tune||0)*.08)*(c.turbo?2:1),","let mx=T.max*(1+(c.tune||0)*.1)*(c.slowMul||1)*(c.turbo?1.9:1)*(c.driver==='cop'?.88:1),acc=T.acc*(1+(c.tune||0)*.08)*(c.turbo?2:1)*(c.driver==='cop'?.9:1),")
rep("sp=d>150?122:96;","sp=d>150?110:88;")
# 13. Snowy Gap: it only snows while you are on the pass, and when you leave the cold the snow stops instead of turning into rain
rep("const h=hAt(cam.x,cam.y),cold=((h>.18||!!(tAt(cam.x,cam.y)&512))&&!inVolc(cam.x,cam.y))||!!M.a4snow;WX.cold=cold;WX.snow+=((cold?1:0)-WX.snow)*Math.min(1,dt*.5);",
    "const h=hAt(cam.x,cam.y),on4=!!M.a4snow&&inSnowy(cam.x,cam.y),cold=((h>.18||!!(tAt(cam.x,cam.y)&512))&&!inVolc(cam.x,cam.y))||on4;if(M.a4snow){WX.target=on4?.8:0;WX.state=on4?'light':'clear';WX.t=99}"
    "if(WX.cold&&!cold){WX.dry31=2.5;WX.target=0;WX.state='clear';WX.t=Math.max(WX.t||0,60)}WX.cold=cold;if(cold)WX.dry31=0;else if(WX.dry31>0){WX.dry31-=dt;WX.rain*=Math.max(0,1-dt*3)}WX.snow+=((cold?1:0)-WX.snow)*Math.min(1,dt*(cold?.5:.7));")
# 14. armour plating: three times the strength, and it stops more than half of every hit
rep("'Armour plating: +50% toughness (this car)',300,!c.plate,()=>{buy(300,'Plated up');c.plate=1;c.max*=1.5;c.hp=c.max;","'Armour plating: 7 times as tough (this car)'+(c.plate?' (fitted)':''),300,!c.plate,()=>{buy(300,'Plated up. It will take a beating now');c.plate=1;c.max*=3;c.armor=(c.armor||1)*.43;c.hp=c.max;")
# 15. two towers a city: see sky_lots31.js, which has to run before any city block is built
SK=os.path.join(here,'sky_lots31.js')
h=re.sub(r'/\*SKY31\*/.*?/\*ENDSKY31\*/\n','',h,flags=re.S)
if os.path.exists(SK):
    K='/*ENDBANK29*/\n';assert h.count(K)==1;h=h.replace(K,K+'/*SKY31*/'+open(SK,encoding='utf-8').read()+'/*ENDSKY31*/\n')
# map icons: icons31.js draws them, the letters stay as a fallback
rep(" for(const q of ZONES){if(q.hidden||!fogSeen(q.x,q.y))continue;const[a,b]=mp(q.x+q.w/2,q.y+q.h/2);if(a<mxp"," if(window.ICON31)ICON31.mini(mp,mxp,myp,S);else for(const q of ZONES){if(q.hidden||!fogSeen(q.x,q.y))continue;const[a,b]=mp(q.x+q.w/2,q.y+q.h/2);if(a<mxp")
rep("for(const q of ZONES){if(q.C!==C||q.hidden||","if(!window.ICON31)for(const q of ZONES){if(q.C!==C||q.hidden||")
rep(" for(const C of CITIES){const known=P.found[C.n]||fogSeen(C.cx,C.cy);"," if(window.ICON31)ICON31.big(mp);\n for(const C of CITIES){const known=P.found[C.n]||fogSeen(C.cx,C.cy);")
rep("['#ffc93c','Gun shop'],['#7cfc9a','Respray'],['#ff8c42','Food & jobs'],['#ff8fab','Shops & services'],['#9fd0ff','Coach, station, airport'],['#ffd23f','Stunt jump']];","['#ffd23f','Stunt jump'],...(window.ICON31?ICON31.leg:[])];")
rep("ctx.fillStyle=c;ctx.fillRect(lx,ly+3,10,10);otext(t,lx+16,ly,'#fff',3);","if(c[0]==='@')ICON31.draw(c.slice(1),lx+4,ly+8,18);else{ctx.fillStyle=c;ctx.fillRect(lx,ly+3,10,10)}otext(t,lx+16,ly,'#fff',3);")
# places outside the cities (stations, roadhouses, side jobs) can be found on the big map too
# the railways run beside the highways: rails31_data.js holds the new lines (made by the scripts in tools/), rails31.js lays them,
# xing31.js puts level crossings where they meet a road. The overview map draws the new lines straight away
h=re.sub(r'/\*RAIL31\*/.*?/\*ENDRAIL31\*/\n','',h,flags=re.S)
K='/* ===== rail20: railways go underground';assert h.count(K)==1;h=h.replace(K,'/*RAIL31*/'+open(os.path.join(here,'rails31_data.js'),encoding='utf-8').read()+'/*ENDRAIL31*/\n'+K)
rep("for(const R2 of RAILS){g.beginPath();R2.p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineWidth=70;","for(const R2 of window.RAILS31||RAILS){g.beginPath();R2.p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineWidth=70;",2)
rep("ctx.strokeStyle='#4b4038';ctx.stroke()}\n yield;ctx.lineCap='butt';for(const p of PIERS)","ctx.strokeStyle='#4b4038';ctx.stroke()}if(window.XING31)XING31.ground();\n yield;ctx.lineCap='butt';for(const p of PIERS)")
rep(" /* GG: follow the car in front at a safe gap"," if(window.XING31&&(c.driver==='ai'||ai.mode!=='flee'&&ai.mode!=='route')){const q=XING31.stop(c,ux,uy);if(q>=0){spT=Math.min(spT,Math.max(0,q*1.5));c.gw=true;if(q<3)spT=0}}\n /* GG: follow the car in front at a safe gap")
# the ore train keeps its nine thousand steps into Goldstone on the new line, and stops short of the tunnel there
rep("function goldD(){return a6memo('goldD',()=>railNear(westR(),GDS.x0+400,GDS.y0+400))}\nconst GANTRY_D=14600;","function goldD(){return a6memo('goldD',()=>window.RAIL31?7830:railNear(westR(),GDS.x0+400,GDS.y0+400))}\nconst GANTRY_D=window.RAILS31?16730:14600;")
# leftovers from the last game (New Zealand): what you can still see or hear in this one
rep("kind:id==='dud'?'baldwin':'city',done:false","kind:'city',done:false")
h=h.replace("label('INTERISLANDER',","label('COAST FERRIES',")
rep("""return cityAt(x,y,300)?psDistrict(x,y):'Port Solano, Australia'}""","""return cityAt(x,y,300)?psDistrict(x,y):'Port Solano'}""")
for a,b in [("'Ya egg!','Watch it, bro!','You munter!'","'Ya drongo!','Watch it, mate!','You galah!'"),("'Unreal, bro!']","'Unreal, mate!']"),("'Learn to drive!','Ya egg!'","'Learn to drive!','Ya drongo!'"),("'Soz, bro!'","'Sorry, cobber!'"),("'Hello, 111?'","'Hello, triple zero?'"),("'Get it on video!','Mean!'","'Get it on video!','Ripper!'")]:rep(a,b)
rep("'A kea just nicked your windscreen wiper!'","'A cockatoo just nicked your windscreen wiper!'")
rep("drawBird(K.x,K.y,K.a,1.7,'#5f7a3a','#4a6230',null,'#3a3a2a')","drawBird(K.x,K.y,K.a,1.7,'#f7f6ef','#e4e4da',null,'#ffd83a')")
rep("drawBird(K.x,K.y,K.a,1.8,'#5f7a3a',Math.sin(K.ph)>0?'#ff7a1a':'#4a6230',K.ph,'#3a3a2a')","drawBird(K.x,K.y,K.a,1.8,'#f7f6ef',Math.sin(K.ph)>0?'#fff3a8':'#e4e4da',K.ph,'#ffd83a')")
rep("g.addColorStop(0,'#8a6440');g.addColorStop(1,'#4a3220');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(-2,0,22,14,0,0,TAU);ctx.fill();\n  ctx.strokeStyle='#5a3e24';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(16,0);ctx.quadraticCurveTo(28,-4,34,0);ctx.stroke();ctx.fillStyle='#5a3e24';circ(35,0,5);ctx.fillStyle='#c9b48a';ctx.fillRect(39,-1.2,6,2.4);",
    "g.addColorStop(0,'#3a3640');g.addColorStop(1,'#121015');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(-2,0,22,14,0,0,TAU);ctx.fill();\n  ctx.strokeStyle='#2f6fd0';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(16,0);ctx.quadraticCurveTo(28,-4,34,0);ctx.stroke();ctx.fillStyle='#d7263d';circ(25,3.4,2.6);circ(28,4.4,2);ctx.fillStyle='#4d9be6';circ(35,0,5);ctx.fillStyle='#8a6a3c';ctx.beginPath();ctx.ellipse(35,0,5.6,2,0,0,TAU);ctx.fill();ctx.fillStyle='#22201f';ctx.fillRect(39,-1.2,6,2.4);")
rep("otext(toPS?'FLYING TO PORT SOLANO':'FLYING HOME',W/2,","otext('FLYING TO '+apN(CUT.to).toUpperCase(),W/2,")
rep("otext(toPS?'Invercargill → Port Solano, Australia':'Port Solano → Invercargill, New Zealand',W/2,","otext(apN(CUT.from)+' → '+apN(CUT.to),W/2,")
rep("const toPS=CUT.to.x<PSR.x+PSR.w&&CUT.to.y<PSR.y+PSR.h;ctx.textAlign","const apN=q=>{let b=null,d=1e9;for(const A of AIRPORTS){const e=hyp(A.x-q.x,A.y-q.y);if(e<d){d=e;b=A}}return b?b.n.replace(/ International| Airport/g,''):'?'};ctx.textAlign")
rep("ctx.strokeRect(ox+PSR.x*sc,oy+PSR.y*sc,PSR.w*sc,PSR.h*sc);ctx.setLineDash([]);ctx.font='600 13px Barlow, sans-serif';ctx.textAlign='left';ctx.textBaseline='top';otext('AUSTRALIA',ox+PSR.x*sc+8,oy+(PSR.y+PSR.h)*sc+6,'#e8e2d6',3);","ctx.setLineDash([]);")
rep("return 'Sweet as: patched up'}","return 'Good as gold: patched up'}")
rep("return 'Churr: +$1,000'}","return 'Beauty: +$1,000'}")
rep("return 'Skux: fresh paint for everyone'}};","return 'Flash as: fresh paint for everyone'}};\nCHEATS.GOODASGOLD=CHEATS.SWEETAS;CHEATS.BEAUTY=CHEATS.CHURR;CHEATS.FLASHAS=CHEATS.SKUX;")
rep("through Act 1 of the story","through all seven acts of the story")
rep("""/* VOICE: loud, sunny Kiwi road-trip crime caper; cartoon, never gritty
   IDEA: a top-down crime cartridge set on the whole South Island, from Picton to Bluff, with a detour to Australia
   PICTURE: the live island itself, full screen: alps, braided rivers, highways, rooftops leaning away""","""/* VOICE: loud, sunny Australian road-trip crime caper; cartoon, never gritty
   IDEA: a top-down crime cartridge set on the whole Fire Coast, from Port Solano to the red centre, under a volcano
   PICTURE: the live coast itself, full screen: red desert, rainforest, rivers, highways, rooftops leaning away""")
rep("deep sea #0f4f73, pōhutukawa red #d7263d","deep sea #0f4f73, desert pea red #d7263d")
# the switches at the top of the dev menu had dark writing on dark buttons
rep("text-align:left;background:'+(CHT[k]?'#1f8f84':'#34313c');","text-align:left;color:#fff;background:'+(CHT[k]?'#1f8f84':'#34313c');")
# the writing on every shop, coach and airport menu was dark on dark
rep(".item{background:#2a211c}.who",".item{background:#2a211c;color:var(--bone,#f6efe6)}.who")
# the hidden indoor rooms showed as a black box in the corner of the flight map
rep("ctx.drawImage(mapCv,ox,oy,WW*sc,WH*sc);ctx.globalAlpha=1;","ctx.drawImage(mapCv,ox,oy,WW*sc,WH*sc);ctx.globalAlpha=1;ctx.drawImage(mapCv,4,4,2,2,ox+(PSR.x-500)*sc,oy+(PSR.y-500)*sc,(PSR.w+1000)*sc,(PSR.h+1000)*sc);")
# and the pass ends at the town: the road was counted as snowy all the way through the streets of Yarrowgate
rep("function inSnowy(x,y){const L=snowyPath()","function inSnowy(x,y){if(nearCity(x,y,0))return false;const L=snowyPath()")
# mission 38, The Books: the way round a checkpoint never runs over the railway or through a station
rep("if(!by.every(ok))continue;const sc=a6clear(by);","if(!by.every(ok)||window.RAIL31&&by.some((q,i)=>{const b=by[i+1];if(!b)return false;const n=Math.ceil(hyp(b.x-q.x,b.y-q.y)/16);for(let k=0;k<=n;k++)if(RAIL31.on(q.x+(b.x-q.x)*k/n,q.y+(b.y-q.y)*k/n,46))return true;return false}))continue;const sc=a6clear(by);")
# phones held sideways: the RADIO button sat on top of the wanted stars
rep("#tbC{right:calc(max(18px,env(safe-area-inset-right)) + 102px);bottom:calc(max(26px,env(safe-area-inset-bottom)) - 20px)}}`;","#tbC{right:calc(max(18px,env(safe-area-inset-right)) + 102px);bottom:calc(max(26px,env(safe-area-inset-bottom)) - 20px)}}\n@media (max-height:480px){#tbR{right:calc(max(18px,env(safe-area-inset-right)) + 232px);bottom:calc(max(26px,env(safe-area-inset-bottom)) + 178px)}}`;")
# version label: Beta before the bot has played all the missions, Alpha after
rep('v2.3 Beta · Act 7','v2.3 Alpha · Act 7',2)
# blasts can knock the street lights over as well
rep('const L29=window.LAMPS29={all,live,hits:0,near,','const L29=window.LAMPS29={all,live,hits:0,near,knock:(q,c)=>knock(q,c),')
# forget only the forest squares near one spot (a blast burnt a hole there)
rep("S.reset=function(){for(const o of cache.values())if(o&&o.cv&&pool.length<8)pool.push(o.cv);cache.clear()};","S.reset=function(){for(const o of cache.values())if(o&&o.cv&&pool.length<8)pool.push(o.cv);cache.clear()};\nS.drop=(x,y,r)=>{for(let i=Math.floor((x-r)/CZ);i<=Math.floor((x+r)/CZ);i++)for(let j=Math.floor((y-r)/CZ);j<=Math.floor((y+r)/CZ);j++)cache.delete(j*65536+i)};")
A,B='<!-- fix31 -->\n','<!-- /fix31 -->\n'
h=re.sub(re.escape(A)+'.*?'+re.escape(B),'',h,flags=re.S)
s=A
for f in ['rails31.js','blast31.js','wire31.js','train31.js','plane31.js','xing31.js','stations31.js','journey31.js','sky31.js','icons31.js','eggs31.js','dev31.js']:
    p=os.path.join(here,f)
    if os.path.exists(p):s+='<script>\n'+open(p,encoding='utf-8').read()+'</script>\n'
s+=B
# the test palette goes into preview builds only: TEST31=1 fix31.py in.html out.html
h=re.sub('<!-- test31 -->\n.*?<!-- /test31 -->\n','',h,flags=re.S)
if os.environ.get('TEST31'):s+='<!-- test31 -->\n<script>\n'+open(os.path.join(here,'test31.js'),encoding='utf-8').read()+'</script>\n<!-- /test31 -->\n'
i=h.rindex('</body>');h=h[:i]+s+h[i:]
open(out,'w',encoding='utf-8',newline='').write(h);print('ok',len(h))
