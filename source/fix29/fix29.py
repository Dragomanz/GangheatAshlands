#!/usr/bin/env python3
"""v2.2 fixes. Run after side28/add28.py and before side28/fast28.py:
     python3 fix29.py ../../index.html [out.html]
   Small changes inside the engine (each must match exactly once, or was made already), then the *29.js scripts are put in
   just before </body>. Running it again replaces them."""
import re,sys,os
here=os.path.dirname(os.path.abspath(__file__));src=sys.argv[1];out=sys.argv[2] if len(sys.argv)>2 else src
h=open(src,encoding='utf-8',newline='').read()
def rep(a,b,n=1):
    global h
    if a in b and h.count(b)==n:return
    if h.count(a)==n:h=h.replace(a,b)
    else:assert h.count(a)==0 and h.count(b)>=n,(h.count(a),h.count(b),a[:100])
# 1. water on land: a canvas left half painted kept its mask ("only paint inside this coast"), and the next tile painted on it
#    only came out inside that mask. Every canvas is wiped clean before it is used again. A tile whose painting fails is tried again.
rep("CVPOOL.splice(k,1);const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,n,n);return c}","CVPOOL.splice(k,1);const g=c.getContext('2d');if(g.reset)g.reset();else c.width=n;return c}")
rep(" catch(e){console.error(e);done=true}\n J.started=true;J.coast=GG_COAST;"," catch(e){done=true;const n=BJERR[J.k]=(BJERR[J.k]||0)+1;if(n<300){GG_COAST=pc;BJ.delete(J.k);if(CVPOOL.length<16)CVPOOL.push(J.cv);return true}if(n===300)console.error(e)}\n J.started=true;J.coast=GG_COAST;")
rep("function bjStep0(J){const pc=GG_COAST;","const BJERR={};\nfunction bjStep0(J){const pc=GG_COAST;")
# 2. rain: cloudy weather made rain noise with no rain to speak of, and the noise trailed on long after a shower
rep("WX.state==='cloudy'?.3:0;","0;")
rep("WX.rain+=(WX.target-WX.rain)*Math.min(1,dt*.12);","WX.rain+=(WX.target-WX.rain)*Math.min(1,dt*(WX.target<WX.rain?.3:.12));")
rep("(WX.state==='cloudy'?.05:0)","(WX.state==='cloudy'?.1:0)")
rep("real=LOOPS.rain&&LOOPS.rain2,rv=rv0;","real=LOOPS.rain&&LOOPS.rain2,rv=rv0<.06?0:rv0;")
# 3. the casino roof: once fully lifted it was bumped back a little every other frame
rep("CAS.a=want<CAS.a?Math.max(0,CAS.a-dt*3.2):Math.min(1,CAS.a+dt*3.2)","CAS.a=want<CAS.a?Math.max(want,CAS.a-dt*3.2):want>CAS.a?Math.min(want,CAS.a+dt*3.2):want",2)
rep("!P.room&&!P.car&&casIn(P.x,P.y,4);","!P.room&&!P.car&&casIn(P.x,P.y,CAS.a<.5?16:4);")
# 5. forest: canopy16 gets a height for its crowns and a list of tall trees
rep("S={on:true,made:0};window.CANOPY=S;","S={on:true,made:0,lift:0};window.CANOPY=S;")
rep(" out.lone=lone;return out}"," out.lone=lone;out.tall=S.tall?S.tall(x0,y0,CZ,(x,y,r)=>!(S.block&&S.block(x,y,r))&&!inRiver(x,y,r)&&!inPkFoot(x,y)):[];return out}")
rep("const L=crowns(i,j),lone=L.lone;c=L.length?{i,j,L,k:0,cv:null,n:L.length,done:false,lone}:{n:0,done:true,lone};","const L=crowns(i,j),lone=L.lone,tall=L.tall;c=L.length?{i,j,L,k:0,cv:null,n:L.length,done:false,lone,tall}:{n:0,done:true,lone,tall};")
rep("todo=[],lones=[];","todo=[],lones=[],talls=[];")
rep("if(c.lone&&c.lone.length)lones.push(c.lone);","if(c.lone&&c.lone.length)lones.push(c.lone);if(c.tall&&c.tall.length)talls.push(c.tall);")
rep(" /* lone trees and creek gums: only a few per square,"," if(S.under)S.under(talls,x0,y0,x1,y1);\n /* lone trees and creek gums: only a few per square,")
rep("const cvLift=(cv,ax,ay)=>{if(typeof GGH==='undefined'||!GGH.on){ctx.drawImage(cv,ax,ay,CZ,CZ);return}","const cvLift=(cv,ax,ay)=>{const LK=1+S.lift,fx=x=>cam.x+(x-cam.x)*LK,fy=y=>cam.y+(y-cam.y)*LK;if(typeof GGH==='undefined'||!GGH.on){ctx.drawImage(cv,fx(ax),fy(ay),CZ*LK,CZ*LK);return}")
rep("{ctx.drawImage(cv,sx,sy,G*ss,G*ss,x0,y0,G,G);continue}","{ctx.drawImage(cv,sx,sy,G*ss,G*ss,fx(x0),fy(y0),G*LK,G*LK);continue}",2)
rep("const x1=x0+G,y1=y0+G,za=1+a*ZK,zb=1+b*ZK,zc=1+c*ZK,zd=1+d*ZK,\n   p00x=cx+(x0-cx)*za,p00y=cy+(y0-cy)*za","const x1=x0+G,y1=y0+G,za=LK+a*ZK,zb=LK+b*ZK,zc=LK+c*ZK,zd=LK+d*ZK,\n   p00x=cx+(x0-cx)*za,p00y=cy+(y0-cy)*za")
rep("if(ax<px+R2&&ax+CZ>px-R2&&ay<py+R2&&ay+CZ>py-R2)near.push(e)","if(ax<px+R2+40&&ax+CZ>px-R2-40&&ay<py+R2+40&&ay+CZ>py-R2-40)near.push(e)")
# trees on the ground reach a little over the edge of their tile, so none is cut off there
rep("b0=Math.floor(y0/S),b1=Math.ceil((y0+h)/S),TC=[","b0=Math.floor(y0/S)-1,b1=Math.ceil((y0+h)/S)+1,TC=[");rep("const S=30,a0=Math.floor(x0/S),a1=Math.ceil((x0+w)/S),","const S=30,a0=Math.floor(x0/S)-1,a1=Math.ceil((x0+w)/S)+1,")
# 4. stadium floodlights
rep("ctx.fillStyle=`rgba(16,14,52,${dk})`;ctx.fillRect(vx0-20,vy0-20,vx1-vx0+40,vy1-vy0+40);","ctx.fillStyle=`rgba(16,14,52,${dk})`;if(!(typeof night29==='function'&&night29(dk,vx0-20,vy0-20,vx1-vx0+40,vy1-vy0+40)))ctx.fillRect(vx0-20,vy0-20,vx1-vx0+40,vy1-vy0+40);")
# 9. better pay for everything that isn't a mission
rep("const pay=20+Math.ceil(JOB.t*1.5);","const pay=70+Math.ceil(JOB.t*4);")
rep("P.cash+=60;JOB.earned+=60;","P.cash+=250;JOB.earned+=250;");rep("including a $60 shift bonus","including a $250 shift bonus")
rep("const pay=6+CTR.order.length*3+Math.ceil(CTR.ot);","const pay=Math.round((6+CTR.order.length*3+Math.ceil(CTR.ot))*2.5);")
rep("const pay=Math.min(500,pts*3);","const pay=Math.min(1200,pts*7);")
rep("const HIDE={roo:60,emu:80,dingo:90,camel:260}","const HIDE={roo:150,emu:200,dingo:225,camel:600}")
rep("P.cash+=300;P.st.jumps++","P.cash+=600;P.st.jumps++");rep("'+$300 · '+d+'m jump'","'+$600 · '+d+'m jump'")
rep("const b=C.minor?60:200;P.cash+=b;","const b=C.minor?150:400;P.cash+=b;")
rep("P.found[T.n]=1;P.cash+=25;toast('Discovered '+T.n+'  +$25'","P.found[T.n]=1;P.cash+=75;toast('Discovered '+T.n+'  +$75'")
rep("P.cash+=250;const n=kiwiFound.size;","P.cash+=500;const n=kiwiFound.size;");rep("  +$250`,'#7cfc9a')","  +$500`,'#7cfc9a')")
rep("Math.round((T.max||200)*1.1*(c.tune?","Math.round((T.max||200)*1.7*(c.tune?")
# street lights: the night glow at street corners now comes from the lights themselves; fallen ones are drawn under the cars
rep("ctx.globalAlpha=.5*L;for(const C of CITIES){","ctx.globalAlpha=.5*L;if(typeof glow29==='function')glow29();else for(const C of CITIES){")
rep("ctx.lineTo(s[2],s[3])}ctx.stroke()}}","ctx.lineTo(s[2],s[3])}ctx.stroke()}if(typeof LAMPS29!=='undefined')LAMPS29.ground()}")
# banks: see bank_lots29.js
K=" ZONES.push(z);HT.shops.push({C,L,z})}\n";BL='/*BANK29*/'+open(os.path.join(here,'bank_lots29.js'),encoding='utf-8').read()+'/*ENDBANK29*/\n'
h=re.sub(r'/\*BANK29\*/.*?/\*ENDBANK29\*/\n','',h,flags=re.S);assert h.count(K)==1;h=h.replace(K,K+BL)
# version label: Beta before the bot has played all the missions, Alpha after
rep('v2.1 Alpha · Act 7','v2.2 Alpha · Act 7',2)
A,B='<!-- fix29 -->','<!-- /fix29 -->'
h=re.sub(re.escape(A)+r'.*?'+re.escape(B)+r'\n?','',h,flags=re.S)
js=''.join('<script>\n'+open(os.path.join(here,f),encoding='utf-8').read().strip()+'\n</script>\n' for f in('sound29.js','drift29.js','boat29.js','river29.js','stadium29.js','forest29.js','pay29.js','lamps29.js','touch29.js','bank29.js'))
import base64
js=re.sub(r'@@(\w+\.png)@@',lambda m:base64.b64encode(open(os.path.join(here,m[1]),'rb').read()).decode(),js)
i=h.rindex('</body>');h=h[:i]+A+'\n'+js+B+'\n'+h[i:]
open(out,'w',encoding='utf-8',newline='').write(h);print('wrote',out,len(h))
