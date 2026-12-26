# fix33.py: the new lay of the cities (v2.4), put on top of a build made by source/fix32/fix32.py.
#   python3 fix33.py in.html out.html
# lay33.js   the turned cities: toMap / toFlat, the turning camera, both maps drawn the way the land lies
# geo33.js   new coasts, rivers and street plans
# wall33.js  the stone wall along the river in every city, which stops cars
# port33.js  the ports and the ships that come in and go out
# jobs33.js  the places in the missions that belong somewhere special in the new cities
# peaks33.js the mountains, and where it snows
# level33.js level ground for buildings on hills, free spots for road signs
# farms33.js sheds, tanks and wrecks you bump into
# pond33.js  ponds, pools and dams you wade through
# spots33.js the gantry, the Riders' clubhouse and the Mangrove Docks
import re,sys,os,json
here=os.path.dirname(os.path.abspath(__file__));src,out=sys.argv[1:3]
GEO=os.environ.get('GEO33')=='1' # only the land and the streets: for drawing the railways (tools/)
h=open(src,encoding='utf-8',newline='').read()
rd=lambda f:open(os.path.join(here,f),encoding='utf-8').read() if os.path.exists(os.path.join(here,f)) else ''
def rep(a,b,n=1):
    global h
    if GEO and not geo_: return
    if h.count(a)!=n: bad.append((h.count(a),a[:150]));return
    h=h.replace(a,b)
assert 'TURNS33' not in h
bad=[];geo_=False
# ---- the turned cities ----
g=rd('geo33.js')
if not g: rep("const GEO_COAST15=",rd('lay33.js')+"const GEO_COAST15=")
rep("const vis=(x,y,m)=>x>vx0-m&&x<vx1+m&&y>vy0-m&&y<vy1+m;","const vis=(x,y,m)=>{if(!(x>vx0-m&&x<vx1+m&&y>vy0-m&&y<vy1+m))return false;const T=TURN33;if(!T.a)return true;const u=x-cam.x,v=y-cam.y;return Math.abs(u*T.c-v*T.s)<T.hw+m&&Math.abs(u*T.s+v*T.c)<T.hh+m};")
rep(" vx0=cam.x-W/2/z;vx1=cam.x+W/2/z;vy0=cam.y-H/2/z;vy1=cam.y+H/2/z;\n"," if(!TURN33.raw){TURN33.raw=1;TURN33.hook()}TURN33.on=TURN33.sc=false;TURN33.view(z);TURN33.on=TURN33.a!==0;\n")
rep(" ctx.setTransform(DPR,0,0,DPR,0,0);\n if(WX.rain>.03&&!P.room){"," TURN33.on=false;ctx.setTransform(DPR,0,0,DPR,0,0);\n if(WX.rain>.03&&!P.room){")
rep(" if(typeof xScreen==='function')xScreen();"," if(typeof xScreen==='function')TURN33.screen(()=>xScreen());")
rep("catch(err){console.error(err);try{if(ctx.reset)","catch(err){console.error(err);TURN33.on=TURN33.sc=false;try{if(ctx.reset)")
for a in ("for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){if(i<0||j<0||i*CH>=WW||j*CH>=WH){ctx.fillStyle=SEA;","for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){if(i<0||j<0||i*CH>=WW||j*CH>=WH)continue;const c=RCH.get("):
    rep(a,a.replace("j++){if(","j++){if(TURN33.miss(i*CH,j*CH,CH))continue;if("))
rep("if(i>=i0&&i<=i1&&j>=j0&&j<=j1)continue;if(i<0||j<0||i*CH>=WW","if(i>=i0&&i<=i1&&j>=j0&&j<=j1&&!TURN33.miss(i*CH,j*CH,CH))continue;if(i<0||j<0||i*CH>=WW",2)
rep("if(ei+s>=ELW||ej+s>=ELH)continue;const k=ej*ELW+ei;","if(ei+s>=ELW||ej+s>=ELH||TURN33.a&&!vis((i+.5)*G,(j+.5)*G,G*1.3))continue;const k=ej*ELW+ei;")
rep("for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const key=i*4096+j;","for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(TURN33.miss(i*CS-30,j*CS-30,CS+60))continue;const key=i*4096+j;")
# ground and road tiles are painted the straight way, whatever the camera does
rep("function bjStep(J){const BK0=performance.now();try{return bjStep0(J)}finally{","function bjStep(J){const BK0=performance.now(),a33=TURN33.a;TURN33.a=0;try{return bjStep0(J)}finally{TURN33.a=a33;")
# floating words stay level
rep("function otext(t,x,y,fill,lw=4){txDraw(","function otext(t,x,y,fill,lw=4){if(TURN33.a&&(TURN33.on||TURN33.sc)){level33(x,y,()=>txDraw(String(t),x,y,fill,'rgba(0,0,0,.8)',lw,Math.max(2,DPR)));return}txDraw(")
rep("if(n)label(String(n),t.x,t.y,18,'#fff')}","if(n)level33(t.x,t.y,()=>label(String(n),t.x,t.y,18,'#fff'))}")
for f,a in (('drawChevron','x,y,col,txt'),('drawPin','x,y,col,icon,scale')):
    rep("function %s(%s){"%(f,a),"function %s(%s){if(!TURN33.on){%s0(%s);return}ctx.save();TURN33.up(x,y);try{%s0(%s)}finally{ctx.restore()}}\nfunction %s0(%s){"%(f,a,f,a,f,a,f,a))
# the glass over the world
rep("a7ease('a6meet',M.a6meet?1:0,1));if(k<=0||state!=='play')return;ctx.save();","a7ease('a6meet',M.a6meet?1:0,1));if(k<=0||state!=='play')return;TURN33.glass(()=>{ctx.save();")
rep("ctx.fillRect(0,0,W,bh);ctx.fillRect(0,H-bh,W,bh);ctx.restore()}}","ctx.fillRect(0,0,W,bh);ctx.fillRect(0,H-bh,W,bh);ctx.restore()})}}")
rep("+Math.sin(GT*3)*1.5;ctx.save();ctx.font='14px Anton, Impact, sans-serif';const s=TOUCH?'TALK':'E  TALK'","+Math.sin(GT*3)*1.5;ctx.save();TURN33.up(x,y);ctx.font='14px Anton, Impact, sans-serif';const s=TOUCH?'TALK':'E  TALK'")
rep("ctx.restore();T32.box=[x-w/2-14,y-26,w+28,52]}","ctx.restore();const r=TURN33.a?TURN33.R(x,y):[x,y];T32.box=[r[0]-w/2-14,r[1]-26,w+28,52]}")
rep("const z=WMX.a/DPR,Q=.5,w=Math.ceil(W*Q),h=Math.ceil(H*Q);if(!DK","const z=WMX.a/DPR,Q=.5,mX=TURN33.mx,mY=TURN33.my,w=Math.ceil((W+2*mX)*Q),h=Math.ceil((H+2*mY)*Q);if(!DK")
rep("const X=x=>(x*WMX.a+WMX.e)/DPR*Q,Y=y=>(y*WMX.a+WMX.f)/DPR*Q,q=z*Q","const X=x=>((x*WMX.a+WMX.e)/DPR+mX)*Q,Y=y=>((y*WMX.a+WMX.f)/DPR+mY)*Q,q=z*Q")
rep("ctx.imageSmoothingEnabled=true;ctx.drawImage(DK,0,0,W,H);","ctx.imageSmoothingEnabled=true;ctx.drawImage(DK,-mX,-mY,W+2*mX,H+2*mY);")
# places in the world on the screen
rep("aim=(GT-mouseT<2.5||mDown)&&!TOUCH?Math.atan2((my-H/2)/cam.z+cam.y-c.y,(mx-W/2)/cam.z+cam.x-c.x):c.a;","aim=(GT-mouseT<2.5||mDown)&&!TOUCH?TURN33.aim(c.x,c.y):c.a;")
rep("P.a=Math.atan2((my-H/2)/cam.z+cam.y-P.y,(mx-W/2)/cam.z+cam.x-P.x);","P.a=TURN33.aim(P.x,P.y);")
rep("const wx=(mx-W/2)/cam.z,wy=(my-H/2)/cam.z,d=hyp(wx,wy)||1","const wv=TURN33.V((mx-W/2)/cam.z,(my-H/2)/cam.z),wx=wv[0],wy=wv[1],d=hyp(wx,wy)||1")
rep("mx=W/2+(tx-cam.x)*cam.z;my=H/2+(ty-cam.y)*cam.z;","[mx,my]=TURN33.S(tx,ty);")
rep("const ax=W/2+(tg.x-cam.x)*cam.z,ay=H/2+(tg.y-cam.y)*cam.z,m=46;","const[ax,ay]=TURN33.S(tg.x,tg.y),m=46;")
rep("function edgeArrow(wx,wy,col){const ax=W/2+(wx-cam.x)*cam.z,ay=H/2+(wy-cam.y)*cam.z,m=58;","function edgeArrow(wx,wy,col){const[ax,ay]=TURN33.S(wx,wy),m=58;")
rep(" const sx=(P.x-cam.x)*cam.z+W/2,sy=(P.y-cam.y)*cam.z+H/2;"," const[sx,sy]=TURN33.S(P.x,P.y);")
rep("const o=s.o,sx=(o.x-cam.x)*cam.z+W/2,sy=(o.y-cam.y)*cam.z+H/2-(o.l?o.l*.5:16)*cam.z-26;","const o=s.o,sq=TURN33.S(o.x,o.y),sx=sq[0],sy=sq[1]-(o.l?o.l*.5:16)*cam.z-26;")
rep("const q={x:W/2+(g.x-cam.x)*cam.z,y:H/2+(g.y-26-cam.y)*cam.z};","const q0=TURN33.S(g.x,g.y),q={x:q0[0],y:q0[1]-26*cam.z};")
# the thumb stick points on the screen
rep("joy.x=x;joy.y=y;joy.m=Math.min(1,m);joy.on=true;","joy.sx=joy.x=x;joy.sy=joy.y=y;joy.m=Math.min(1,m);joy.on=true;TURN33.joy();")
rep("function stick(dx,dy,m){const l=hyp(dx,dy)||1;joy.on=true;","function stick(dx,dy,m){const l=hyp(dx,dy)||1;joy.on=true;joy.sx=undefined;")
rep(" const mi=moveIn();\n"," TURN33.joy();const mi=moveIn();\n")
# the big map
rep("ctx.drawImage(mapCv,ox,oy,WW*sc,WH*sc);ctx.drawImage(fogMap(),ox,oy,WW*sc,WH*sc);const mp=(x,y)=>[ox+x*sc,oy+y*sc];","RMAP33.draw(ctx,0,0,mapCv.width,mapCv.height,ox,oy,WW*sc,WH*sc);ctx.drawImage(fogMap(),ox,oy,WW*sc,WH*sc);const mp=(x,y)=>{const q=toMap(x,y);return[ox+q[0]*sc,oy+q[1]*sc]};")
rep("ctx.fillRect(a,b,Math.max(3,z.w*sc),Math.max(3,z.h*sc))}","quad33(ctx,mp,z.x,z.y,Math.max(3/sc,z.w),Math.max(3/sc,z.h))}")
rep("const[a,b]=mp(C.cx,C.y0),[,b2]=mp(C.cx,C.y0+C.h),w=ctx.measureText(C.n).width/2+3;","const cb0=box33(mp,C.x0,C.y0,C.w,C.h),a=(cb0[0]+cb0[2])/2,b=cb0[1],b2=cb0[3],w=ctx.measureText(C.n).width/2+3;")
rep("if(mapHidC(C))continue;const[a,b]=mp(C.x0,C.y0),[c,d]=mp(C.x0+C.w,C.y0+C.h);boxes.push([a,b,c,d])}","if(mapHidC(C))continue;boxes.push(box33(mp,C.x0,C.y0,C.w,C.h))}")
rep("{const[a,b]=mp(P.x,P.y);ctx.save();ctx.translate(a,b);ctx.rotate(P.a);","{const[a,b]=mp(P.x,P.y);ctx.save();ctx.translate(a,b);ctx.rotate(P.a+TURN33.at(P.x,P.y));")
rep("const wx=(x-FM.ox)/FM.sc,wy=(y-FM.oy)/FM.sc;if(wx<-500","const wq=toFlat((x-FM.ox)/FM.sc,(y-FM.oy)/FM.sc),wx=wq[0],wy=wq[1];if(wx<-500")
rep("const px=FM.ox+P.way.x*FM.sc,py=FM.oy+P.way.y*FM.sc;","const pq=toMap(P.way.x,P.way.y),px=FM.ox+pq[0]*FM.sc,py=FM.oy+pq[1]*FM.sc;")
rep("const scr=(qx,qy)=>hyp(FM.ox+qx*FM.sc-x,FM.oy+qy*FM.sc-y);","const scr=(qx,qy)=>{const q=toMap(qx,qy);return hyp(FM.ox+q[0]*FM.sc-x,FM.oy+q[1]*FM.sc-y)};")
rep("const[a,b]=mp(PS.lkp.x,PS.lkp.y),[a2]=mp(PS.lkp.x+PS.r,PS.lkp.y),r=Math.abs(a2-a);","const[a,b]=mp(PS.lkp.x,PS.lkp.y),[a2,b2]=mp(PS.lkp.x+PS.r,PS.lkp.y),r=Math.hypot(a2-a,b2-b);",2)
# the small map
rep("const cx=P.x,cy=P.y,span=clamp(2600","const mq=toMap(P.x,P.y),cx=mq[0],cy=mq[1],span=clamp(2600")
rep("const mp=(wx,wy)=>[mxp+S/2+(wx-cx)*sc,myp+S/2+(wy-cy)*sc];","const mp=(wx,wy)=>{const q=toMap(wx,wy);return[mxp+S/2+(q[0]-cx)*sc,myp+S/2+(q[1]-cy)*sc]};")
rep("ctx.fillRect(a,b,z.w*sc,z.h*sc)}\n if(typeof pmapMini","quad33(ctx,mp,z.x,z.y,z.w,z.h)}\n if(typeof pmapMini")
rep("ctx.save();ctx.translate(mxp+S/2,myp+S/2);ctx.rotate(P.a);","ctx.save();ctx.translate(mxp+S/2,myp+S/2);ctx.rotate(P.a+TURN33.at(P.x,P.y));")
rep("if(sw>N*.8){ctx.drawImage(mapCv,mx-sw/2,my-sw/2,sw,sw,dx,dy,S,S);","if(sw>N*.8){RMAP33.draw(ctx,mx-sw/2,my-sw/2,sw,sw,dx,dy,S,S);",2)
rep("g.fillRect(0,0,N,N);g.drawImage(mapCv,ox,oy,N,N,0,0,N,N);","g.fillRect(0,0,N,N);RMAP33.draw(g,ox,oy,N,N,0,0,N,N);")
rep("const D=FOGD;FOGD=null;","const D=fogBox33(FOGD);FOGD=null;")
rep("img.data[o+3]=FOG[k]?0:150}","img.data[o+3]=FOG[FX[k]]?0:150}")
rep("img=g.createImageData(FGX,FGY);for(let k=0;k<FOG.length;k++){","img=g.createImageData(FGX,FGY),FX=fogIx33();for(let k=0;k<FOG.length;k++){")
rep("g.fillStyle='#fff';g.fill(LAND_P);ISL_P.forEach(q=>g.fill(q));g.fill(PSL_P);return c})();","g.fillStyle='#fff';g.fill(land33());g.fill(PSL_P);return c})();")
rep("const col=typeof b.roof==='string'?b.roof:'#7d7568';","const col=typeof b.roof==='string'?b.roof:'#7d7568';if(RMAP33.roof(b,col)){if(typeof P!=='undefined'&&Math.abs(b.x-P.x)<2400&&Math.abs(b.y-P.y)<2400)MB.near=true;continue}")
rep("if(!o||o._mp||!(o.r>20))continue;o._mp=1;n++;","if(!o||o._mp||!(o.r>20))continue;o._mp=1;n++;if(RMAP33.roof({x:o.x,y:o.y,r:o.r},typeof o.col==='string'?o.col:'#8a8378'))continue;")
rep("const b=CAS.b;b._mp=1;n++;g.fillStyle='#3a0d18';g.fillRect(b.x,b.y,b.w,b.h);g.strokeStyle='#c9a227';g.lineWidth=24;g.strokeRect(b.x,b.y,b.w,b.h)}","const b=CAS.b;b._mp=1;n++;RMAP33.rigid(b.x+b.w/2,b.y+b.h/2,700,g=>{g.fillStyle='#3a0d18';g.fillRect(b.x,b.y,b.w,b.h);g.strokeStyle='#c9a227';g.lineWidth=24;g.strokeRect(b.x,b.y,b.w,b.h)})}")
# the flight on the map between two airports
rep("ctx.globalAlpha=.95;ctx.drawImage(mapCv,ox,oy,WW*sc,WH*sc);","ctx.globalAlpha=.95;RMAP33.draw(ctx,0,0,mapCv.width,mapCv.height,ox,oy,WW*sc,WH*sc);")
rep("const a={x:ox+CUT.from.x*sc,y:oy+CUT.from.y*sc},b={x:ox+CUT.to.x*sc,y:oy+CUT.to.y*sc},","const f3=toMap(CUT.from.x,CUT.from.y),t3=toMap(CUT.to.x,CUT.to.y),a={x:ox+f3[0]*sc,y:oy+f3[1]*sc},b={x:ox+t3[0]*sc,y:oy+t3[1]*sc},")
# the maps are made ready in the menu
rep(" L.p=.82;yield 1;\n"," L.p=.8;if(window.BIG24&&!BIG24.mapDone)look(pts[0],1);for(const _ of RMAP33.job()){L.p=Math.min(.86,L.p+.0006);yield 0}\n L.p=.86;yield 1;\n")
# ---- new coasts, rivers and street plans ----
if g:
    geo_=True;exec(rd('geo33.py'));geo_=False
else:
    rep("const GEO_COAST15=","/*G33*/addTurn(59383,38681,[[3500,32],[9000,0]]);\nconst GEO_COAST15=")
# ---- the railways beside the new highways (made by source/fix31/tools on the new land: GEO33=1, see README) ----
if g and not GEO:
    m=re.search(r'/\*RAIL31\*/.*?/\*ENDRAIL31\*/',h,flags=re.S)
    R=rd('rails33_data.js')
    if rd('stations33.json'):
        T=[json.loads(t) for t in re.findall(r'"t":(\[\[.*?\]\])',R)]
        for l,k,e,d in json.loads(rd('stations33.json'))['tun']: T[l][k][e]=d
        n=iter(T);R=re.sub(r'"t":\[\[.*?\]\]',lambda _:'"t":'+json.dumps(next(n),separators=(',',':')),R)
    if m: h=h[:m.start()]+'/*RAIL31*/'+R+'/*ENDRAIL31*/'+h[m.end():]
    else: bad.append((0,'RAIL31'))
# ---- Ned's hut stands in the bush, not in a city park ----
rep("S.ned=find(...PJ(-40.1072435,166.1797394),(x,y,t)=>(t&16)&&!bad(t)&&","S.ned=find(...PJ(-40.1072435,166.1797394),(x,y,t)=>(t&16)&&!(t&64)&&!nearCity(x,y,500)&&!bad(t)&&")
# ---- Laneway Rules: the minister's walk stays in the lanes this side of the river and never doubles back ----
rep("const pts=[roadPt(YG,.2,.3),roadPt(YG,.45,.22),roadPt(YG,.7,.3),roadPt(YG,.78,.6),roadPt(YG,.5,.72),roadPt(YG,.25,.65)];","const pts=[[2,1],[4,1],[6,1],[6,3],[4,3],[2,3]].map(q=>roadPt(YG,q[0]/10,q[1]/5));")
# ---- river mouths: the sand and the shadow of the banks fade out under the water, so no line across the river where the mouth begins ----
rep("[.6,'rgba(214,198,154,.85)'],[1,'rgba(190,180,150,0)']);ribbon(g,E,t=>W(t)+9+22*(1-t));g.fill();","[.6,'rgba(214,198,154,.85)'],[.84,'rgba(190,180,150,0)']);ribbon(g,E,t=>W(t)+9+22*(1-t));g.fill();")
rep("[edge+.05,'rgba(120,108,76,.35)'],[1,'rgba(40,60,45,.5)']);ribbon(g,E,t=>W(t)+3);g.fill();","[edge+.05,'rgba(120,108,76,.35)'],[.6,'rgba(70,80,58,.42)'],[.84,'rgba(40,60,45,0)']);ribbon(g,E,t=>W(t)+3);g.fill();")
rep("[Math.min(.96,edge+.4),'rgba(42,141,182,1)'],[1,'rgba(42,141,182,0)']);ribbon(g,E,W);g.fill();","[Math.min(.84,edge+.4),'rgba(42,141,182,1)'],[.84,'rgba(42,141,182,1)'],[1,'rgba(42,141,182,0)']);ribbon(g,E,W);g.fill();")
rep("[Math.min(.95,edge+.45),'rgba(34,121,159,1)'],[1,'rgba(34,121,159,0)']);","[Math.min(.84,edge+.34),'rgba(34,121,159,1)'],[.84,'rgba(34,121,159,1)'],[1,'rgba(34,121,159,0)']);")
rep("ribbon(g,E,t=>W(t)*(t<edge*.6?.0:1));g.fill();","ribbon(g,E,t=>W(t)*(t<edge*.6||t>.92?.0:1));g.fill();")
# sandbars and stones only above the mouth: the mouth's own water would cut them in half
rep("function d11Rivers(g,x0,y0,w,h){for(const R of D11_RIV){","const mth33=(R,k)=>{let m=R.mth;if(!m){m=R.mth=new Uint8Array(R.pts.length);R.pts.forEach((p,i)=>{for(const E of D11_EST){if(!E.run||p[0]<E.x0-200||p[0]>E.x1+200||p[1]<E.y0-200||p[1]>E.y1+200)continue;if(E.run.some(q=>hyp(q[0]-p[0],q[1]-p[1])<140)){m[i]=1;break}}})}return m[k]};\nfunction d11Rivers(g,x0,y0,w,h){for(const R of D11_RIV){")
rep("if(h2(i0,k,521)>.28)continue;","if(h2(i0,k,521)>.28||mth33(R,k)||CITIES.some(c=>P[k][0]>c.x0-600&&P[k][0]<c.x0+c.w+600&&P[k][1]>c.y0-600&&P[k][1]<c.y0+c.h+600))continue;")
rep("if(h2(i0,k,524)>.35)continue;","if(h2(i0,k,524)>.35||mth33(R,k))continue;")
# ---- the test bot: near its goal it drives straight there only if there is no river in between ----
rep("if(d>320&&d>dg+260){const ids=roadRoute(","let wet=false;for(let t=.1;t<1&&!wet;t+=.1)wet=inWaterAt(lerp(c.x,goal.x,t),lerp(c.y,goal.y,t));if(d>320&&d>dg+260||wet&&d>120){const ids=roadRoute(")
# on foot: six seconds without getting anywhere (a wide building in the way) and it takes the streets
rep(" /* not getting anywhere: sidestep, then follow the roads */\n"," if(!N.l6||GT-N.l6.t>6){const q=N.l6;N.l6={x:P.x,y:P.y,t:GT};if(q&&GT-q.t<9&&hyp(P.x-q.x,P.y-q.y)<110&&d>200&&!P.stun&&!N.fpath&&!o.watch&&M.act&&M.steps[M.si]&&(M.steps[M.si].k==='go'||M.steps[M.si].ref||d>420)&&!M.steps[M.si].fight&&!(typeof casIn==='function'&&CAS.R&&casIn(P.x,P.y,0)&&casIn(goal.x,goal.y,0))){const ids=roadRoute([P,goal]);if(ids.length>1){N.fpath=ids.map(i=>({x:NODES[i].x,y:NODES[i].y}));N.fpath.push({x:goal.x,y:goal.y});N.fpi=0}}}\n /* not getting anywhere: sidestep, then follow the roads */\n")
# following a car: round a corner it drives where that car drove instead of straight through the houses
rep("if(P.car){if(d<I.follow.near)go(o,0,{...I,vcap:Math.max(0,ov*.7),stop:false});else if(d>I.follow.far)go(o,0,{...I,stop:false});else go(o,0,{...I,vcap:ov*1.12+20,stop:false})}","if(P.car){let g=o;if(o.t&&TY[o.t]&&!TY[o.t].boat&&!TY[o.t].fly&&!TY[P.car.t].boat){const T=PB.A.crumb&&PB.A.crumb.o===o?PB.A.crumb:(PB.A.crumb={o,p:[]}),l=T.p[T.p.length-1];if(!l||hyp(l.x-o.x,l.y-o.y)>45)T.p.push({x:o.x,y:o.y});if(T.p.length>200)T.p.shift();let bi=-1,bd=420;T.p.forEach((q,i)=>{const e=D(q,P);if(e<=bd){bd=e;bi=i}});if(bi>0)T.p.splice(0,bi);if(bi>=0&&!los(P.x,P.y,o.x,o.y))g=T.p.find(q=>D(q,P)>105)||o}\n   if(d<I.follow.near)go(g,0,{...I,vcap:Math.max(0,ov*.7),stop:false});else if(d>I.follow.far)go(g,0,{...I,stop:false});else go(g,0,{...I,vcap:ov*1.12+20,stop:false})}")
# beside a river the bot goes back to the corner of the bridge, it doesn't cut across the bank; and it never backs into the water
rep(" let vc=1e9;{let acc=hyp(N.path[N.pi].x-c.x,N.path[N.pi].y-c.y);"," if(!boat){const wetTo=q=>{const e=hyp(q.x-c.x,q.y-c.y);for(let s=30;s<e;s+=25)if(inWaterAt(c.x+(q.x-c.x)*s/e,c.y+(q.y-c.y)*s/e))return true;return false};if(wetTo(look)){let j=-1,e=1e9;for(let i=Math.max(0,N.pi-3);i<=Math.min(N.pi,N.path.length-1);i++){const q=N.path[i],f=hyp(q.x-c.x,q.y-c.y);if(f>40&&f<e&&!wetTo(q)){e=f;j=i}}if(j>=0){N.pi=j;look=N.path[j]}else if(GT>(N.wetT||0)){N.wetT=GT+2;const g=nearestNode(c.x,c.y,900);if(g!=null&&g>=0&&NODES[g]&&!wetTo(NODES[g])){N.path.splice(N.pi,0,{x:NODES[g].x,y:NODES[g].y});look=N.path[N.pi]}}}}\n let vc=1e9;{let acc=hyp(N.path[N.pi].x-c.x,N.path[N.pi].y-c.y);")
rep(" if(N.us>0){N.us-=A.dt;"," if(N.us>0&&!T.boat&&inWaterAt(c.x-Math.cos(c.a)*(T.l/2+34),c.y-Math.sin(c.a)*(T.l/2+34)))N.us=0;\n if(N.us>0){N.us-=A.dt;")
# a convoy eases off while you're far behind it, and picks up again when you're back
rep("else if(s.k==='escort'){const c=M.ref;if(!c)return;const d=hyp(c.x-P.x,c.y-P.y);","else if(s.k==='escort'){const c=M.ref;if(!c)return;const d=hyp(c.x-P.x,c.y-P.y);if(c.ai&&c.ai.v){if(!c.ai.v0)c.ai.v0=c.ai.v;c.ai.v=c.ai.v0*(1-.5*clamp((d-550)/700,0,1))}")
# ---- the pond in a big park keeps clear of the path that bends round it ----
rep("const pond={t:'pond',x:S.x+S.w*(vt?.5:.3),y:S.y+S.h*(vt?.3:.5),r:rr(50,70)};","const pond={t:'pond',x:S.x+S.w*(vt?.5:.3),y:S.y+S.h*(vt?.3:.5),r:rr(50,70)};pond[vt?'x':'y']-=Math.min(pond.r-26,(vt?S.w:S.h)/2-SIDE-14-pond.r);")
# ---- only the cities are turned: mountains, hills, dunes, signs and names keep their shape on the maps ----
# rivers, roads, rails, blocks, roofs, ports and runways are not swung round dot by dot: RMAP33 draws them again, straight
rep(" yield;RIVERS.forEach((r,i)=>{if(r.bed)return;g.lineWidth=r.w+40;g.strokeStyle='#8e9a64';g.stroke(RIVER_P[i])});\n"," yield;if(!det){g.save();RMAP33.clip(g)}RIVERS.forEach((r,i)=>{if(r.bed)return;g.lineWidth=r.w+40;g.strokeStyle='#8e9a64';g.stroke(RIVER_P[i])});if(!det)g.restore();\n")
rep(" yield;RIVERS.forEach((r,i)=>{if(r.bed)return;if(det){g.lineWidth=r.w+18;"," yield;if(!det){g.save();RMAP33.clip(g)}RIVERS.forEach((r,i)=>{if(r.bed)return;if(det){g.lineWidth=r.w+18;")
rep("if(det){g.lineWidth=r.w;g.strokeStyle=gpats(g).water;g.stroke(RIVER_P[i])}});\n","if(det){g.lineWidth=r.w;g.strokeStyle=gpats(g).water;g.stroke(RIVER_P[i])}});if(!det)g.restore();\n")
rep(" g.strokeStyle='#8c7f6a';g.lineWidth=110;for(const e of EDGES){if(!e.rural)continue;"," g.save();RMAP33.clip(g);g.strokeStyle='#8c7f6a';g.lineWidth=110;for(const e of EDGES){if(!e.rural)continue;",2)
rep("for(const e of EDGES){if(!e.rural)continue;const A=NODES[e.a],Bn=NODES[e.b];g.beginPath();g.moveTo(A.x,A.y);g.lineTo(Bn.x,Bn.y);g.stroke()}","for(const e of EDGES){if(!e.rural)continue;const A=NODES[e.a],Bn=NODES[e.b],q=toMap(A.x,A.y),r=toMap(Bn.x,Bn.y);g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(r[0],r[1]);g.stroke()}",2)
rep("g.strokeStyle='#cbc4b6';g.lineWidth=ROAD*1.3;for(const S of SUBS){g.beginPath();S.pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}","g.strokeStyle='#cbc4b6';g.lineWidth=ROAD*1.3;for(const S of SUBS){g.beginPath();S.pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}g.restore();",2)
rep("g.lineCap='round';for(const[a,b]of routes){g.strokeStyle='rgba(10,30,60,.55)';g.lineWidth=4;g.setLineDash([]);g.beginPath();g.moveTo(a.x*S,a.y*S);g.lineTo(b.x*S,b.y*S);g.stroke();\n  g.strokeStyle='#f4f8ff';g.lineWidth=2;g.setLineDash([5,4]);g.beginPath();g.moveTo(a.x*S,a.y*S);g.lineTo(b.x*S,b.y*S);g.stroke();g.setLineDash([]);\n  const mx=(a.x+b.x)/2*S,my=(a.y+b.y)/2*S;g.fillStyle='#f4f8ff';g.strokeStyle='#123';g.lineWidth=1.5;g.beginPath();g.arc(mx,my,4.5,0,TAU);g.fill();g.stroke();g.fillStyle='#123';g.fillRect(mx-2.5,my-1,5,2.5)}",
    "for(const[a,b]of routes)RMAP33.line([a.x,a.y],[b.x,b.y],(g,A,B)=>{const k=1/S;g.lineCap='round';g.strokeStyle='rgba(10,30,60,.55)';g.lineWidth=4*k;g.setLineDash([]);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke();\n  g.strokeStyle='#f4f8ff';g.lineWidth=2*k;g.setLineDash([5*k,4*k]);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke();g.setLineDash([]);\n  const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;g.fillStyle='#f4f8ff';g.strokeStyle='#123';g.lineWidth=1.5*k;g.beginPath();g.arc(mx,my,4.5*k,0,TAU);g.fill();g.stroke();g.fillStyle='#123';g.fillRect(mx-2.5*k,my-k,5*k,2.5*k)});")
rep("function polyFill(g,pts,dx=0,dy=0){g.beginPath();","function polyFill(g,pts,dx=0,dy=0){if(PW33){pts=pts.map(q=>PW33(q[0]+dx,q[1]+dy));dx=dy=0}g.beginPath();")
rep("const v=HGT[j*HGW+i];if(v<.24)continue;g.fillStyle=`rgba(242,246,250,","const v=(H33||HGT)[j*HGW+i];if(v<.24)continue;g.fillStyle=`rgba(242,246,250,")
rep("const n=fbm(x/1500,y/1500);","const m33=toMap(x,y),n=fbm(m33[0]/1500,m33[1]/1500);")
rep("if(t&4096)e+=340*ss(.2,.9,fbm(x/900+40,y/900));","if(t&4096)e+=340*ss(.2,.9,fbm(m33[0]/900+40,m33[1]/900));")
rep("+EL[k-ELW]+EL[k+ELW])/8}EL.set(T)}\n}\n","+EL[k-ELW]+EL[k+ELW])/8}EL.set(T)}\n EL33={D,DR,ss};\n}\n")
rep("const x=(i+.5)*S,y=(j+.5)*S,u=x/300,v=y/300,d=D[o]*S/300;","const q33=toMap((i+.5)*S,(j+.5)*S),x=q33[0],y=q33[1],u=x/300,v=y/300,d=D[o]*S/300;")
rep("const cs=[[x0,y0],[x0+w,y0],[x0,y0+h],[x0+w,y0+h]].map(([x,y])=>[x*BIO_DC","const cs=[[x0,y0],[x0+w,y0],[x0,y0+h],[x0+w,y0+h]].map(q=>toMap(q[0],q[1])).map(([x,y])=>[x*BIO_DC")
rep("x=q*BIO_DC-p*BIO_DSN,y=q*BIO_DSN+p*BIO_DC;","[x,y]=toFlat(q*BIO_DC-p*BIO_DSN,q*BIO_DSN+p*BIO_DC);")
rep(" /* the overview map and minimap: repaint them from the new terrain */\n"," /* the overview map and minimap: repaint them from the new terrain */\n {const d0=drawPeak;drawPeak=function(g,p,det){if(det)return d0(g,p,det);const L=(p.lm==='mono'||p.lm==='wave'||p.lm==='crater')&&p.L||p;real33(g,L.x,L.y,()=>d0(g,p,det),0,true)}}H33=heights33();\n")
rep("g.drawImage(GGHSH,0,0,WW/ELS,WH/ELS,0,0,WW,WH);g.restore()}}g.lineCap='round'","g.drawImage(relief33(),0,0,WW/ELS,WH/ELS,0,0,WW,WH);g.restore()}EL33=H33=null}g.lineCap='round'")
rep("if(!(typeof nearCity==='function'&&nearCity(x,y,600)))drawShield(g,x*S,y*S,1.15,n);","if(!(typeof nearCity==='function'&&nearCity(x,y,600)))RMAP33.put(x,y,(g,X,Y)=>drawShield(g,X,Y,1.15,n));")
rep("for(const V of I13.vill){const r=V.town?4.6:3.2;g.fillStyle='#fff5dc';g.strokeStyle='#3b2a1a';g.lineWidth=1.2;g.beginPath();g.arc(V.x*S,V.y*S,r,0,TAU);g.fill();g.stroke();","for(const V of I13.vill)RMAP33.put(V.x,V.y,(g,X,Y)=>{const r=V.town?4.6:3.2;g.fillStyle='#fff5dc';g.strokeStyle='#3b2a1a';g.lineWidth=1.2;g.beginPath();g.arc(X,Y,r,0,TAU);g.fill();g.stroke();")
rep("g.strokeText(V.n,V.x*S+r+4,V.y*S);g.fillStyle='#fff5dc';g.fillText(V.n,V.x*S+r+4,V.y*S)}","g.strokeText(V.n,X+r+4,Y);g.fillStyle='#fff5dc';g.fillText(V.n,X+r+4,Y)});")
rep("for(const B of I13.spots){const x=B.x*S,y=B.y*S;g.strokeStyle='#e9fbff';","for(const B of I13.spots)RMAP33.put(B.x,B.y,(g,x,y)=>{g.lineCap='round';g.strokeStyle='#e9fbff';")
rep("g.quadraticCurveTo(x+3,y-4,x+6,y+1);g.stroke()}\n g.restore()}catch(e){console.warn('islands13 map extras',e)}}","g.quadraticCurveTo(x+3,y-4,x+6,y+1);g.stroke()});\n g.restore()}catch(e){console.warn('islands13 map extras',e)}}")
rep("function mapLabel(g,P,x,y,txt,big){const S=MAPS;g.save();g.setTransform(1,0,0,1,0,0);","function mapLabel(g,P,x,y,txt,big){RMAP33.put(x,y,(g,x,y)=>{const S=1;g.save();")
rep("g.strokeText(txt,x*S,y*S+4);g.fillStyle='#fff1d6';g.fillText(txt,x*S,y*S+4);g.restore()}","g.strokeText(txt,x*S,y*S+4);g.fillStyle='#fff1d6';g.fillText(txt,x*S,y*S+4);g.restore()})}")
rep("function mapIcon(g,x,y,col,draw){const S=MAPS;g.save();g.setTransform(1,0,0,1,0,0);const X=x*S,Y=y*S;","function mapIcon(g,x,y,col,draw){RMAP33.put(x,y,(g,X,Y)=>{g.save();")
rep("g.fillStyle='#fff';g.lineWidth=1.3;draw(g,X,Y);g.restore()}","g.fillStyle='#fff';g.lineWidth=1.3;draw(g,X,Y);g.restore()})}")
rep("g.shadowOffsetX=1;g.shadowOffsetY=1.5;P.map(g);g.restore()}catch(e){g.restore()}}","g.shadowOffsetX=1;g.shadowOffsetY=1.5;const mx=(P.x0+P.x1)/2,my=(P.y0+P.y1)/2;real33(g,mx,my,()=>P.map(g),TURN33.at(mx,my));g.restore()}catch(e){g.restore()}}")
# ---- the ports ----
rep("else if(vnoise(i/22,1,513)>.7&&","else if(!(window.PORT33&&PORT33.calm(x,y,90))&&vnoise(i/22,1,513)>.7&&")
rep(" s.globalCompositeOperation='destination-in';s.lineWidth=9999;s.setLineDash([]);"," if(window.PORT33&&PORT33.fade)PORT33.fade(s,x0,y0,w,h);s.globalCompositeOperation='destination-in';s.lineWidth=9999;s.setLineDash([]);")
rep("c.surf=t&2?0:t&256?4:","c.surf=t&2||window.PORT33&&PORT33.paved(c.x,c.y)?0:t&256?4:")
s=''
# ---- the missions in the new cities ----
rep("s.boat=spawnCarRef('boat',w,0,'#c77dff');","s.boat=spawnCarRef('boat',QUAY33(),0,'#c77dff');")
rep("enter(){M.ref=spawnCarRef('jetboat',w,0,'#ff5a7a');","enter(){M.ref=spawnCarRef('jetboat',QUAY33(),0,'#ff5a7a');")
rep("const q=nearestWater(w.x+60,w.y+60,600)||w;s.dolly=mkCar('mobboat',","const q=QUAY33(1);s.dolly=mkCar('mobboat',")
rep("M.ref=spawnCarRef('mobboat',we,0,'#16161a');","M.ref=spawnCarRef('mobboat',QUAY33(2),0,'#16161a');")
# the tracks round Pratt's checkpoints keep 120 clear of every building: the country houses are solid now, and one stood in a bend
rep("return true;return false}))continue;const sc=a6clear(by);","return true;return false})||by.some((q,i)=>{const e=by[i+1];if(!e)return false;const n=Math.ceil(hyp(e.x-q.x,e.y-q.y)/30);for(let k=0;k<=n;k++){const x=lerp(q.x,e.x,k/n),y=lerp(q.y,e.y,k/n);if(NB.some(b=>hyp(Math.max(b.x-x,0,x-b.x-b.w),Math.max(b.y-y,0,y-b.y-b.h))<120))return true}return false}))continue;const sc=a6clear(by);")
rep("continue;a3ready(N,900);\n   let best=null;for(const sd of[1,-1])for(const off of[280,340,400]){","continue;a3ready(N,900);\n   const NB=buildings.filter(b=>Math.abs(b.x+b.w/2-N.x)<1000&&Math.abs(b.y+b.h/2-N.y)<1000);let best=null;for(const sd of[1,-1])for(const off of[280,340,400]){")
# boats on a route went straight for every third point of it, right through the corner of a quay: the courier's jet ski hung there and never got away.
# now two points are only joined over open water, and a corner is rounded before the next point counts
rep("const out=[];for(let i=3;i<pts.length;i+=3)out.push(pts[i]);out.push({x:b.x,y:b.y});return out}","const out=[],mg=Math.min(26,clr||12);for(let i=0;i<pts.length-1;){let j=Math.min(pts.length-1,i+3);while(j>i+1&&!a3open(pts[i].x,pts[i].y,pts[j].x,pts[j].y,mg))j--;out.push(pts[j]);i=j}out.push({x:b.x,y:b.y});return out}\nfunction a3open(x0,y0,x1,y1,m){const d=hyp(x1-x0,y1-y0)||1,n=Math.ceil(d/18),px=(y0-y1)/d*m,py=(x1-x0)/d*m;for(let k=0;k<=n;k++){const x=lerp(x0,x1,k/n),y=lerp(y0,y1,k/n);if(boatBlocked(x,y)||boatBlocked(x+px,y+py)||boatBlocked(x-px,y-py))return false}return true}")
rep("c.pi=c.pi||0;while(c.pi<path.length-1&&hyp(path[c.pi].x-c.x,path[c.pi].y-c.y)<120)c.pi++;const w=path[c.pi];","c.pi=c.pi||0;while(c.pi<path.length-1){if(c.pk!==c.pi){c.pk=c.pi;c.pt=GT}const q=path[c.pi],n=path[c.pi+1],d=hyp(q.x-c.x,q.y-c.y);if(d<45||d<120&&(GT-c.pt>3||a3open(c.x,c.y,n.x,n.y,16)))c.pi++;else break}const w=path[c.pi];")
# and your own jet ski was moored right in front of his, against the quay: it now lies clear of his course, a step from solid ground
rep("const m2=nearestWater(s.skiA.x-60,s.skiA.y+60,400)||s.skiA;","const m2=a3moor(s.skiA,s.ski)||nearestWater(s.skiA.x-60,s.skiA.y+60,400)||s.skiA;")
rep("/* point a boat at the next spot on its route; true when it has reached the end */","function a3moor(A,path){let best=null,bd=1e9;const R=[A,...path.slice(0,7)];for(let r=60;r<=220;r+=20)for(let k=0;k<20;k++){const x=A.x+Math.cos(k/20*TAU)*r,y=A.y+Math.sin(k/20*TAU)*r;if(hitWorld(x,y,22)||[[0,0],[24,0],[-24,0],[0,24],[0,-24]].some(([u,v])=>boatBlocked(x+u,y+v)))continue;\n let off=1e9;for(let i=1;i<R.length;i++){const a=R[i-1],b=R[i],dx=b.x-a.x,dy=b.y-a.y,t=clamp(((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);off=Math.min(off,hyp(a.x+dx*t-x,a.y+dy*t-y))}if(off<62)continue;\n let dry=99;for(let j=0;j<16;j++)for(const u of[28,40,54]){const X=x+Math.cos(j/16*TAU)*u,Y=y+Math.sin(j/16*TAU)*u;if(onGround(X,Y)&&!hitWorld(X,Y,8))dry=Math.min(dry,u)}if(dry>60)continue;const d=r+dry+hyp(x-P.x,y-P.y)*.3;if(d<bd){bd=d;best={x,y}}}return best}\n/* point a boat at the next spot on its route; true when it has reached the end */")
# his getaway car drove for thirteen seconds and then parked: it now laps the streets by the harbour until somebody stops it
rep("const path=roadRoute([s.land,s.far]);const c2=routeCar('sports',path,215,'#d62828');","const LP=[[.45,.42],[.45,.2],[.8,.2],[.8,.42]].map(q=>roadPt(BW,...q)),lap=roadRoute([...LP,LP[0]]);let path=roadRoute([s.land,s.far,LP[0]]);for(let k=0;k<9;k++)path=path.concat(lap.slice(1));const c2=routeCar('sports',path,215,'#d62828');")
# the courier: like the convoys, his ski and his car ease off while you are far behind (or still getting in), and on foot at the end the ground slows him like it slows you, and he tires
rep("if(s.leg==='ski'){const v=s.veh;if(v.dead)return'The courier died in the crash';","if(s.leg==='ski'){const v=s.veh;if(v.dead)return'The courier died in the crash';v.slowMul=.72*(1-.6*clamp((hyp(P.x-v.x,P.y-v.y)-(P.car===s.myski?900:350))/900,0,1));")
rep("if(s.leg==='car'){const v=s.veh;if(v.dead)return'The courier died in the crash';","if(s.leg==='car'){const v=s.veh;if(v.dead)return'The courier died in the crash';if(v.ai&&v.ai.mode==='route')v.ai.v=215*(1-.55*clamp((hyp(P.x-v.x,P.y-v.y)-(P.car&&!TY[P.car.t].boat?900:450))/900,0,1));")
rep("a3walk(p,t,d<120?150:120,dt,0);if(!onGround(p.x,p.y)){const n=nearestLand(p.x,p.y,200)","a3walk(p,t,(d<120?150:120)*ggGround(p.x,p.y)*(1-.3*clamp((s.legT-15)/40,0,1)),dt,0);if(!onGround(p.x,p.y)){const n=nearestLand(p.x,p.y,200)")
# stones in the rivers: real stones instead of flat round spots, and none in a town, where the river is a canal between two walls
rep("s.fillStyle='rgba(95,90,85,.8)';for(let k=3;k<P.length;k+=9){if(h2(i0,k,524)>.35||mth33(R,k))continue;","for(let k=3;k<P.length;k+=9){if(h2(i0,k,524)>.35||mth33(R,k)||CITIES.some(c=>P[k][0]>c.x0-300&&P[k][0]<c.x0+c.w+300&&P[k][1]>c.y0-300&&P[k][1]<c.y0+c.h+300))continue;")
rep("s.beginPath();s.arc(x-dy*o,y+dx*o,4+h2(i0,k,526)*5,0,TAU);s.fill();any=true}","const X=x-dy*o,Y=y+dx*o,r=4+h2(i0,k,526)*5,ro=h2(i0,k,532)*TAU;s.fillStyle='rgba(10,46,62,.38)';s.beginPath();s.ellipse(X+2,Y+3,r*1.2,r*.95,ro,0,TAU);s.fill();s.fillStyle='#79746b';s.beginPath();for(let q=0;q<7;q++){const b=ro+q/7*TAU,m=r*(.84+h2(i0*7+q,k,533)*.32);s[q?'lineTo':'moveTo'](X+Math.cos(b)*m,Y+Math.sin(b)*m*.84)}s.closePath();s.fill();s.fillStyle='rgba(228,223,210,.45)';s.beginPath();s.ellipse(X-r*.24,Y-r*.26,r*.46,r*.28,ro,0,TAU);s.fill();s.strokeStyle='rgba(235,248,252,.55)';s.lineWidth=1.2;s.beginPath();s.arc(X,Y,r*1.3,.6,2.3);s.stroke();any=true}")
# ---- seen on a walk round the whole country ----
# the name of the place you are in: "The Fire Coast" reached over the whole land and hid every other region
rep("let best=null,bd=1e9;for(const R of REGION_LL){const d=hyp(R.x-x,R.y-y)/R.r;if(d<bd){bd=d;best=R}}return best?best.n:'The Fire Coast'}","let best=null,bd=1;for(const R of REGION_LL){if(R.n==='The Fire Coast')continue;const d=hyp(R.x-x,R.y-y)/R.r;if(d<bd){bd=d;best=R}}return best?best.n:'The Fire Coast'}")
# an island's name only on the island: long ones reached over to the mainland
rep(" for(const I of ISLANDS)if(hyp(I.x-x,I.y-y)<I.r)return I.n;\n"," for(const I of ISLANDS)if(hyp(I.x-x,I.y-y)<I.r&&(!I.p||inPoly(x,y,I.p)))return I.n;\n")
# waves far off the beach: three faint lines that break up, not one hard white line round the whole coast (each line wiped out the one before it)
rep("for(const[d,al]of[[70,.5],[130,.3],[200,.18]]){s.globalCompositeOperation='source-over';s.lineWidth=2*d+13;s.strokeStyle='#fff';ggCoastStroke(s);s.globalCompositeOperation='destination-out';s.lineWidth=2*d;ggCoastStroke(s);","for(const[d,al]of[[200,.3],[130,.5],[70,.85]]){s.globalCompositeOperation='source-over';s.lineWidth=2*d+(d>150?7:d>100?9:12);s.strokeStyle='rgba(255,255,255,'+al+')';ggCoastStroke(s);s.globalCompositeOperation='destination-out';s.lineWidth=2*d;s.strokeStyle='#fff';ggCoastStroke(s);")
rep("s.fillStyle='rgba(255,255,255,.6)';s.fillRect(x0-50,y0-50,w+100,h+100);","s.fillStyle=surf33(s);s.fillRect(x0-50,y0-50,w+100,h+100);")
rep("function d11Coast(g,x0,y0,w,h){","""let SURFP33=null;/* where the far waves break: soft patches, the same in every tile */
function surf33(s){if(!SURFP33)SURFP33=gT(640,(g,n)=>{for(let i=0;i<54;i++){const x=h2(i,1,871)*n,y=h2(i,2,871)*n,r=46+h2(i,3,871)*74;for(const ox of[-n,0,n])for(const oy of[-n,0,n]){if(x+ox+r<0||x+ox-r>n||y+oy+r<0||y+oy-r>n)continue;const q=g.createRadialGradient(x+ox,y+oy,r*.25,x+ox,y+oy,r);q.addColorStop(0,'rgba(255,255,255,.62)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.arc(x+ox,y+oy,r,0,TAU);g.fill()}}});return s.createPattern(SURFP33,'repeat')}
function d11Coast(g,x0,y0,w,h){""")
# tyre tracks on the beach stay on the beach: on a narrow headland they ran out over the water
rep("if(sandy&&vnoise(i/30,3,661)>.45){run.push([x+nx*62,y+ny*62])}","if(sandy&&vnoise(i/30,3,661)>.45&&tAt(x+nx*62,y+ny*62)&tAt(x+nx*112,y+ny*112)&tAt(x+nx*62-ny*46,y+ny*62+nx*46)&tAt(x+nx*62+ny*46,y+ny*62-nx*46)&1&&!(run.length&&hyp(x+nx*62-run[run.length-1][0],y+ny*62-run[run.length-1][1])>110)){run.push([x+nx*62,y+ny*62])}")
# surf shops: the price under each board, and the name of the one you are standing at
rep("otext(p.b.n+(own?(SURF.eq===p.b.id?' · IN USE':' · OWNED'):' · $'+p.b.price),p.x,p.y+(sh.pads.indexOf(p)===1?42:30),'#fff',3)}}","otext(own?(SURF.eq===p.b.id?'IN USE':'OWNED'):'$'+p.b.price,p.x,p.y+29,'#fff',3);if(sh.pads.every(q=>q===p||hyp(P.x-q.x,P.y-q.y)>=hyp(P.x-p.x,P.y-p.y))&&hyp(P.x-p.x,P.y-p.y)<150){ctx.font='700 11px Barlow, sans-serif';otext(p.b.n,p.x,p.y-29,'#bdf3ff',3)}}}")
# the lifesavers' tower stood on the board rack, a towel under a price
rep("if(tw.y>-60&&tw.y<30&&Math.abs(tw.x)<80)tw.x=tw.x<0?-100:100;","if(tw.y>-60&&tw.y<30&&Math.abs(tw.x)<80)tw.x=tw.x<0?-100:100;if(tw.x>30&&tw.x<120&&tw.y>-90&&tw.y<18){tw.x=100;tw.y=22}")
rep("[[-92,26],[-70,72],[88,38],[70,82]].forEach(([x,y],k)=>{if(hyp(x-tw.x,y-tw.y)<30)return;","[[-94,20],[-90,74],[88,52],[52,86]].forEach(([x,y],k)=>{if(hyp(x-tw.x,y-tw.y)<36)return;")
# sandbars: a curved bank of sand along the inside of the river with a wet edge, not see-through ovals over each other
rep("const s=bioScratch(g);s.fillStyle='rgba(225,205,160,.85)';let any=false;","const s=bioScratch(g),bars=[];let any=false;")
rep("const[x,y,dx,dy]=P[k];if(x<x0-200||x>x0+w+200||y<y0-200||y>y0+h+200)continue;const sd=h2(i0,k,522)<.5?-1:1,o=R.w*.32*sd,L=60+h2(i0,k,523)*90;\n    s.beginPath();s.ellipse(x-dy*o,y+dx*o,L,R.w*.18,Math.atan2(dy,dx),0,TAU);s.fill();any=true}","""const[x,y]=P[k];if(x<x0-300||x>x0+w+300||y<y0-300||y>y0+h+300)continue;const sd=h2(i0,k,522)<.5?-1:1,L=1.8+h2(i0,k,523)*2.4,B=R.w*(.24+h2(i0,k,536)*.14),bar=[];
    for(let q=-14;q<=14;q++){const t=q/14,u=clamp(k+t*L,0,P.length-1.001),a=Math.floor(u),f=u-a,A=P[a],Z=P[a+1],nx=-lerp(A[3],Z[3],f)*sd,ny=lerp(A[2],Z[2],f)*sd;bar.push([lerp(A[0],Z[0],f),lerp(A[1],Z[1],f),nx,ny,B*Math.pow(1-t*t,.8)*(.82+vnoise(k*3.7+q*.33,i0,537)*.36)])}
    bars.push(bar);any=true}
   /* all of them in one colour after the other, so that two that meet become one: shallow water, wet sand, dry sand */
   for(const[e,c]of[[9,'rgba(150,196,180,.42)'],[4,'#b39f72'],[0,'#dcc894'],[-7,'#e8d8ab']]){s.fillStyle=c;s.beginPath();for(const b of bars){let on=false;b.forEach(([x,y,nx,ny],q)=>{const o=R.w*.5+12;on?s.lineTo(x+nx*o,y+ny*o):s.moveTo(x+nx*o,y+ny*o);on=true});for(let q=b.length-1;q>=0;q--){const[x,y,nx,ny,B]=b[q],o=R.w*.5+(B>0?4:12)-Math.max(0,B+(B>6?e:e*B/6));s.lineTo(x+nx*o,y+ny*o)}s.closePath()}s.fill()}""")
rep("s.globalCompositeOperation='destination-in';s.lineCap='round';s.lineJoin='round';s.lineWidth=R.w*.9;s.strokeStyle='#fff';s.stroke(RIVER_P[R.i]);","s.globalCompositeOperation='destination-in';s.lineCap='round';s.lineJoin='round';s.lineWidth=R.w*.985;s.strokeStyle='#fff';s.stroke(RIVER_P[R.i]);")
# the mountains: painted by peaks33.js, with snow only where it is cold
rep("if(det)yield* ggAlpineG(g,x0,y0,w,h);else for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const v=(H33||HGT)[j*HGW+i];","if(window.PK33){if(!det)PK33.map(g)}else if(det)yield* ggAlpineG(g,x0,y0,w,h);else for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const v=(H33||HGT)[j*HGW+i];")
rep(" yield;/* mountains */\n"," yield;/* mountains */\n if(det&&window.PK33)yield* PK33.tile(g,x0,y0,w,h);\n")
rep("cold=((h>.18||!!(tAt(cam.x,cam.y)&512))&&!inVolc(cam.x,cam.y))||on4;","cold=((h>.18||!!(tAt(cam.x,cam.y)&512))&&!inVolc(cam.x,cam.y)&&(!window.PK33||PK33.alp(cam.x,cam.y)>.4))||on4;")
rep("P.warm=Math.max(0,P.warm-dt*.008*e*e)","P.warm=Math.max(0,P.warm-dt*.008*e*e*(window.PK33?PK33.alp(P.x,P.y):1))")
rep(" /* the overview map and minimap: repaint them from the new terrain */\n",rd('peaks33.js').split('/* EARLY / LATE */')[0]+" /* the overview map and minimap: repaint them from the new terrain */\n")
# trees grow up the lower slopes
rep("poly=peakPoly({...p,r:p.r*(p.lm?1.3:1.55)},p.lm?3:1)","poly=peakPoly({...p,r:p.r*(p.lm?1.3:p.rg==='named'?1.55:1.12)},p.lm?3:1)")
# the big rocks: the stony ground round them fades out instead of ending in a see-through shape with a hard edge, and their sides are rock
rep(" const blob=(g,p,sc,k0,dx=0,dy=0)=>{const q=peakPoly({...p,r:p.r*sc},k0);polyFill(g,q,dx,dy)};"," const blob=(g,p,sc,k0,dx=0,dy=0)=>{const q=peakPoly({...p,r:p.r*sc},k0);polyFill(g,q,dx,dy)};\n const foot=(g,p,rgb,al,s0,k0,dx=0,dy=0,s1=.96)=>{const n=12;g.fillStyle=`rgba(${rgb},${1-Math.pow(1-al,1/n)})`;for(let i=0;i<n;i++)blob(g,p,lerp(s1,s0,Math.pow(i/(n-1),1.2)),k0,dx,dy)},grain=(g,p,al)=>{if(window.PK33&&PK33.grain)PK33.grain(g,p.x-p.r*1.6,p.y-p.r*1.6,p.r*3.2,p.r*3.2,al)};")
rep("g.fillStyle=cols.apron;path(g,outline(L,1.16,2));g.fill();\n  g.fillStyle='rgba(40,16,6,.3)';path(g,outline(L,1,1),ox,oy);g.fill();","for(let i=0;i<12;i++){g.fillStyle=cols.apron;path(g,outline(L,1+.2*Math.pow(i/11,1.2),2));g.fill()}\n  for(const q of[.985,1,1.015,1.03]){g.fillStyle='rgba(40,16,6,.095)';path(g,outline(L,q,1),ox,oy);g.fill()}")
rep("if(det){g.save();path(g,body);g.clip();cols.streaks(g,L);g.restore()}","if(det){g.save();path(g,body);g.clip();cols.streaks(g,L);if(window.PK33&&PK33.grain)PK33.grain(g,-L.len*.6,-L.len*.6,L.len*1.2,L.len*1.2,.34);g.restore()}")
rep("apron:'rgba(214,150,96,.55)'","apron:'rgba(214,150,96,.064)'")
rep("apron:'rgba(196,170,120,.5)'","apron:'rgba(196,170,120,.056)'")
rep("const r=p.r;g.fillStyle='rgba(212,150,98,.45)';blob(g,p,1.3,3);\n  g.fillStyle='rgba(40,16,6,.3)';blob(g,p,1,2,r*.18,r*.24);","const r=p.r;foot(g,p,stripes?'176,142,92':'206,132,84',.5,1.42,3);foot(g,p,'40,16,6',.32,1.05,2,r*.18,r*.24,.9);")
rep("gr.addColorStop(1,dark);g.fillStyle=gr;blob(g,p,1,2);\n  if(det&&stripes){","gr.addColorStop(1,dark);g.fillStyle=gr;blob(g,p,1,2);if(det){g.save();g.clip();grain(g,p,stripes?.3:.52);g.restore()}\n  if(det&&stripes){")
rep("function mesa(g,p,det){const r=p.r;g.fillStyle='rgba(180,110,64,.55)';blob(g,p,1.45,3);g.fillStyle='rgba(40,16,6,.32)';blob(g,p,1.05,2,r*.2,r*.26);\n  g.fillStyle='#7d3a1e';blob(g,p,1.08,2);g.fillStyle='#a44f27';blob(g,p,1,2,-r*.03,-r*.04);","function mesa(g,p,det){const r=p.r;foot(g,p,'184,108,62',.6,1.6,3);foot(g,p,'40,16,6',.34,1.1,2,r*.2,r*.26,.95);\n  g.fillStyle='#8a4322';blob(g,p,1.08,2);if(det){g.save();g.clip();grain(g,p,.7);g.restore()}g.fillStyle='#ac5630';blob(g,p,1,2,-r*.03,-r*.04);if(det){g.save();g.clip();grain(g,p,.6);g.restore()}")
rep("function spire(g,p,det){const r=p.r;g.fillStyle='rgba(30,60,30,.35)';blob(g,p,1.35,3);g.fillStyle='rgba(20,30,20,.35)';blob(g,p,.8,2,r*.3,r*.4);","function spire(g,p,det){const r=p.r;foot(g,p,'52,78,44',.5,1.4,3,0,0,.8);foot(g,p,'20,30,20',.4,.92,2,r*.3,r*.4,.7);")
# Iron Range Spring: real boulders round the pool
rep(""" g.fillStyle='rgba(60,20,10,.35)';g.beginPath();g.arc(x+14,y+16,r+150,0,TAU);g.fill();
 for(let k=0;k<34;k++){const a=k/34*TAU,gap=Math.abs(Math.atan2(Math.sin(a+PI/2),Math.cos(a+PI/2)))<.3;if(gap)continue;const rr=r+70+h2(k,1,701)*40,bx=x+Math.cos(a)*rr,by=y+Math.sin(a)*rr,s=44+h2(k,2,701)*26;""",""" {const q=g.createRadialGradient(x+8,y+10,r,x+8,y+10,r+190);q.addColorStop(0,'rgba(92,52,28,.5)');q.addColorStop(.45,'rgba(104,66,36,.3)');q.addColorStop(1,'rgba(104,66,36,0)');g.fillStyle=q;g.beginPath();g.arc(x+8,y+10,r+190,0,TAU);g.fill()}
 for(let k=0;k<0;k++){const a=0,rr=0,bx=0,by=0,s=0;""")
rep(" g.fillStyle='#d9c39a';g.beginPath();g.arc(x,y,r+26,0,TAU);g.fill();\n g.strokeStyle='rgba(90,40,20,.55)';g.lineWidth=5;g.beginPath();g.arc(x,y,r+26,-PI/2+.32,-PI/2-.32+TAU);g.stroke();"," for(const[q,c]of[[34,'#cbb184'],[27,'#dcc79c'],[7,'#b99c6c']]){g.fillStyle=c;g.beginPath();for(let k=0;k<72;k++){const a=k/72*TAU,d=r+q*(.7+vnoise(Math.cos(a)*3.1+9,Math.sin(a)*3.1+9,702)*.62);k?g.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d):g.moveTo(x+Math.cos(a)*d,y+Math.sin(a)*d)}g.closePath();g.fill()}")
rep(" /* bubbles where the spring rises */\n",""" /* boulders round the pool, open where the creek runs out */
 {const B=[];for(const[n,d0,d1,s0,s1,q]of[[26,104,58,24,26,.72],[34,42,30,11,16,.74],[22,24,10,6,8,.6]])for(let k=0;k<n;k++){const a=(k+h2(k,n,703)*.8)/n*TAU;if(Math.abs(Math.atan2(Math.sin(a+PI/2),Math.cos(a+PI/2)))<.3+(d0>90?.1:0)||h2(k,n,704)>q)continue;const d=r+d0+h2(k,n,705)*d1;B.push([x+Math.cos(a)*d,y+Math.sin(a)*d,s0+h2(k,n,706)*s1,k*31+n])}
  B.sort((a,b)=>a[1]-b[1]);for(const[bx,by,s,k]of B)boulder33(g,bx,by,s,k)}
 /* bubbles where the spring rises */
""")
rep("function d11Spring(g,x0,y0,w,h){","""/* one red boulder: a shadow, broken faces lit from the north-west, a pale top */
function boulder33(g,x,y,s,k,C0){const n=7+Math.floor(h2(k,1,707)*3),P=[],a0=h2(k,2,707)*TAU,sq=.78+h2(k,3,707)*.2,hu=h2(k,4,707);for(let i=0;i<n;i++){const a=a0+(i+h2(k,10+i,707)*.55)/n*TAU,d=s*(.8+h2(k,30+i,707)*.32);P.push([Math.cos(a)*d,Math.sin(a)*d*sq])}
 const ring=(m,ox,oy)=>{g.beginPath();P.forEach(([u,v],i)=>i?g.lineTo(x+u*m+ox,y+v*m+oy):g.moveTo(x+u*m+ox,y+v*m+oy));g.closePath()},C=C0?C0.map(q=>q*lerp(.9,1.1,hu)):[lerp(150,184,hu),lerp(72,100,hu),lerp(44,62,hu)],ink=l=>`rgb(${C.map(q=>Math.round(clamp(q*l,0,255))).join(',')})`;
 for(const m of[1.12,1.02,.9]){g.fillStyle='rgba(34,16,8,.17)';ring(m,s*.2,s*.26);g.fill()}
 const tx=-s*.1,ty=-s*.12,T=P.map(([u,v],i)=>{const m=.5+h2(k,50+i,707)*.14;return[u*m+tx,v*m+ty]});
 for(let i=0;i<n;i++){const j=(i+1)%n,a=P[i],b=P[j],c=T[j],d=T[i],mx=a[0]+b[0],my=a[1]+b[1],l=hyp(mx,my)||1,lit=(-mx*.64-my*.77)/l;g.fillStyle=ink(.86+lit*.36+(h2(k,70+i,707)-.5)*.1);g.strokeStyle=g.fillStyle;g.lineWidth=1;g.beginPath();g.moveTo(x+a[0],y+a[1]);g.lineTo(x+b[0],y+b[1]);g.lineTo(x+c[0],y+c[1]);g.lineTo(x+d[0],y+d[1]);g.closePath();g.fill();g.stroke()}
 g.fillStyle=ink(1.2);g.beginPath();T.forEach(([u,v],i)=>i?g.lineTo(x+u,y+v):g.moveTo(x+u,y+v));g.closePath();g.fill();g.strokeStyle='rgba(60,24,12,.3)';g.lineWidth=Math.max(1,s*.05);const q=Math.floor(h2(k,5,707)*n),e=(q+Math.floor(n/2))%n;g.beginPath();g.moveTo(x+T[q][0],y+T[q][1]);g.lineTo(x+tx+s*(h2(k,6,707)-.5)*.3,y+ty+s*(h2(k,7,707)-.5)*.3);g.lineTo(x+T[e][0],y+T[e][1]);g.stroke()}
function d11Spring(g,x0,y0,w,h){""")
# The Needles: steep plugs of rock with columns down the sides and a scrubby ledge, not a flat star
rep(" window.lmStack=stack;",""" function plug33(g,p,det){const r=p.r,n=34,A=[],K=[],at=(x,y)=>PW33?PW33(x,y):[x,y];for(let i=0;i<n;i++){A.push((i+Hh(p.s,i,31)*.6)/n*TW);K.push(1+(Hh(p.s,Math.floor(i/4),32)-.5)*.26+(Hh(p.s,i,35)-.5)*.13)}
  foot(g,p,'52,78,44',.5,1.4,3,0,0,.8);foot(g,p,'16,26,18',.44,1,2,r*.3,r*.4,.7);
  const pt=(m,i,q)=>{const a=A[i%n],k=1+(K[i%n]-1)*q,o=(.86-m)*r;return at(p.x-o*.1+Math.cos(a)*r*m*k,p.y-o*.14+Math.sin(a)*r*m*k*.94)},
   ring=(m,q)=>{g.beginPath();for(let i=0;i<n;i++){const a=pt(m,i,q);i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1])}g.closePath()},
   wall=(m0,m1,q0,q1,C,s)=>{for(let i=0;i<n;i++){const a=pt(m0,i,q0),b=pt(m0,i+1,q0),c=pt(m1,i+1,q1),d=pt(m1,i,q1),e=(A[i]+A[(i+1)%n]+(i===n-1?TW:0))/2,l=.95-.36*(Math.cos(e)*.64+Math.sin(e)*.77)+(Hh(p.s,i,s)-.5)*.22;
    g.fillStyle=g.strokeStyle=`rgb(${C.map(v=>Math.round(v*l)).join(',')})`;g.lineWidth=1.2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.closePath();g.fill();g.stroke();
    if(det){g.strokeStyle='rgba(30,26,20,.28)';g.lineWidth=Math.max(1,r*.008);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(d[0],d[1]);g.stroke()}}},
   spots=(c,m0,m1,cols,s0,s1,q)=>{for(let i=0;i<c;i++){const a=Hh(p.s,i,q)*TW,d=r*(m0+(m1-m0)*Hh(p.s,i,q+1)),o=(.86-(m0+m1)/2)*r,z=s0+(s1-s0)*Hh(p.s,i,q+2),[x,y]=at(p.x-o*.1+Math.cos(a)*d,p.y-o*.14+Math.sin(a)*d*.94);g.fillStyle='rgba(20,24,14,.3)';g.beginPath();g.arc(x+z*.4,y+z*.45,z,0,TW);g.fill();g.fillStyle=cols[i%cols.length];g.beginPath();g.arc(x,y,z,0,TW);g.fill();g.fillStyle='rgba(255,255,230,.16)';g.beginPath();g.arc(x-z*.25,y-z*.3,z*.5,0,TW);g.fill()}};
  ring(.92,1);g.fillStyle='#5b6a45';g.fill();if(det)spots(54,.84,.98,['#6f7a4e','#556b3d','#8a8472','#48603a'],r*.02,r*.045,41);
  wall(.86,.62,1,.9,[134,124,108],33);ring(.625,.9);g.fillStyle='#6f7652';g.fill();if(det)spots(30,.5,.6,['#61793f','#7d8656','#4f6a38'],r*.018,r*.036,44);
  wall(.54,.33,.85,.7,[150,140,122],34);ring(.335,.7);g.fillStyle='#aaa18c';g.fill();
  if(det){g.save();ring(.87,1);g.clip();grain(g,p,.62);g.restore();spots(13,.02,.26,['#6c8246','#88905e','#59733c'],r*.016,r*.034,47)}}
 window.lmStack=stack;""")
rep("case'spire':return spire(g,p,det)","case'spire':return plug33(g,p,det)")
# billabongs: a pool with a muddy, reedy edge that narrows at both ends, not a piece of blue pipe; and never up a mountainside
rep(" if(ok)BILLA.push({k:i0+'/'+k,"," if(ok&&PEAKS.some(q=>hyp(q.x-bx,q.y-by)<q.r*1.15+L*1.2))ok=false;\n if(ok)for(let a=0;a<16&&ok;a++)for(const e of[L+90,L+230])if(!(tAt(bx+Math.cos(a/16*TAU)*e,by+Math.sin(a/16*TAU)*e)&9)){ok=false;break}\n if(ok)BILLA.push({k:i0+'/'+k,")
rep("""g.lineCap='round';g.lineWidth=58;g.strokeStyle='rgba(95,110,60,.6)';g.beginPath();g.arc(0,sd*L*.4,L,Math.PI*1.15,Math.PI*1.85);g.stroke();
   g.lineWidth=46;g.strokeStyle='#6f7d45';g.stroke();g.lineWidth=40;g.strokeStyle='#2f7f97';g.stroke();g.lineWidth=16;g.strokeStyle='rgba(20,78,104,.55)';g.stroke();g.lineWidth=3;""","""g.lineCap='round';const cy=sd*L*.4,edge=(t,w,q)=>{const e=Math.pow(Math.sin(Math.PI*(t*.98+.01)),.4)*w*(.86+.3*vnoise(k+t*7,i0*3+q,657)),m=(vnoise(k+t*5,i0+3.3,658)-.5)*9;return[L+m+e,L+m-e]},
    pool=(w,q)=>{g.beginPath();for(let s=0;s<=40;s++){const t=s/40,a=Math.PI*(1.14+.72*t),r=edge(t,w,q)[0];s?g.lineTo(Math.cos(a)*r,cy+Math.sin(a)*r):g.moveTo(Math.cos(a)*r,cy+Math.sin(a)*r)}for(let s=40;s>=0;s--){const t=s/40,a=Math.PI*(1.14+.72*t),r=edge(t,w,q)[1];g.lineTo(Math.cos(a)*r,cy+Math.sin(a)*r)}g.closePath();g.fill()};
   g.fillStyle='rgba(74,92,44,.14)';for(const w of[44,40,36,33,30])pool(w,1);g.fillStyle='#8a7a50';pool(25,2);g.fillStyle='#6d6a44';pool(22.5,2);g.fillStyle='#3f8c9b';pool(20.5,2);g.fillStyle='rgba(18,78,106,.24)';for(const w of[16,12.5,9,5.5])pool(w,3);
   g.lineWidth=1.8;for(let q=0;q<34;q++){const t=.04+h2(i0,k*7+q,659)*.92,a=Math.PI*(1.14+.72*t),r=edge(t,23,2)[q&1]+(h2(i0,k+q,660)-.5)*7,X=Math.cos(a)*r,Y=cy+Math.sin(a)*r;g.strokeStyle=q%3?'#5f7d3a':'#8f9a55';g.beginPath();for(let s=0;s<5;s++){const b=h2(q,k+s,661)*TAU,l=6+h2(q,k+s,662)*7;g.moveTo(X,Y);g.lineTo(X+Math.cos(b)*l,Y+Math.sin(b)*l)}g.stroke()}
   g.lineWidth=3;""")
rep("hint:'Big feet walked along the Kimberley shore a long time ago'","hint:'Big feet walked along the shore of the Top End a long time ago'")
# ---- rivers ----
# the deep water in a river fades in from the banks instead of being a dark stripe with a hard edge; rivers that are nowhere near the tile are skipped
rep("g.lineWidth=r.w*.45;g.strokeStyle='#22799f';g.stroke(RIVER_P[i]);if(det){g.lineWidth=r.w;","if(det){g.strokeStyle='rgba(24,104,144,.26)';for(const q of[.8,.64,.48,.3]){g.lineWidth=r.w*q;g.stroke(RIVER_P[i])}}else{g.lineWidth=r.w*.45;g.strokeStyle='#22799f';g.stroke(RIVER_P[i])}if(det){g.lineWidth=r.w;")
rep("r1.replace('if(r.bed)return;','if(r.bed||r.taper)return;')","r1.replace('if(r.bed)return;','if(r.bed||r.taper||det&&far33(r,x0,y0,w,h))return;')")
rep("r2.replace('if(r.bed)return;','if(r.bed||r.taper)return;')","r2.replace('if(r.bed)return;','if(r.bed||r.taper||det&&far33(r,x0,y0,w,h))return;')")
rep("g.fillStyle='#22799f';d11TaperPath(g,T,0,.45);g.fill();if(det){","if(det){g.fillStyle='rgba(24,104,144,.26)';for(const q of[.8,.64,.48,.3]){d11TaperPath(g,T,0,q);g.fill()}}else{g.fillStyle='#22799f';d11TaperPath(g,T,0,.45);g.fill()}if(det){")
rep("CHANNELS.forEach((c,i)=>{g.lineWidth=pass?Math.max(30,c.w-200):c.w;","CHANNELS.forEach((c,i)=>{if(pass&&det){g.strokeStyle='rgba(20,100,148,.28)';for(const q of[60,115,175,240,310]){g.lineWidth=Math.max(24,c.w-q);g.stroke(CHAN_P[i])}return}g.lineWidth=pass?Math.max(30,c.w-200):c.w;")
rep("LAKES.forEach((l,i)=>{const gl=GLACIAL.has(l.n);g.strokeStyle=pass?","LAKES.forEach((l,i)=>{const gl=GLACIAL.has(l.n);if(pass&&det){g.strokeStyle=gl?'rgba(36,150,176,.28)':'rgba(24,98,146,.28)';for(const q of[50,100,155,215,280]){g.lineWidth=Math.max(18,l.w-q);g.stroke(LAKE_P[i].p);g.lineWidth=Math.max(14,l.aw-q*.7);LAKE_P[i].arms.forEach(a=>g.stroke(a))}return}g.strokeStyle=pass?")
# the two gravel rivers: a bed that changes width, runs out to nothing at its head, with grass creeping in; shallow, clear water in it
rep("/* braided rivers: three wandering channels inside a wide gravel bed */","""/* a river's course as a chain of points on the curve the game paints */
function curve33(p,st){const o=[],n=p.length;if(n<3)return resample(p,st);const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],seg=(a,c,b)=>{for(let k=0;k<12;k++){const t=k/12,u=1-t;o.push([u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]])}};let s=p[0];for(let i=1;i<n-1;i++){const e=mid(p[i],p[i+1]);seg(s,p[i],e);s=e}o.push(s,p[n-1]);return resample(o,st)}
/* a strip along those points; half(s, whole length, side) is half its width there. e makes it wider all round */
function strip33(P,half,e=0){let tot=0;const S=[0],L=[],R=[];for(let i=1;i<P.length;i++)S.push(tot+=hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));P.forEach((q,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=hyp(dx,dy)||1,u=half(S[i],tot,0)+e,v=half(S[i],tot,1)+e;L.push([q[0]-dy/l*u,q[1]+dx/l*u]);R.push([q[0]+dy/l*v,q[1]-dx/l*v])});return{L,R,path:smoothPath(L.concat(R.slice().reverse()),true)}}
const bbox33=(P,m)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,y]of P){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>d)d=y}return[a-m,b-m,c+m,d+m]},off33=(B,x,y,w,h)=>B[2]<x||B[0]>x+w||B[3]<y||B[1]>y+h;
function far33(r,x,y,w,h){return off33(r.bb33||(r.bb33=bbox33(r.p,(r.bed||r.w)+90)),x,y,w,h)}
function bed33(r){if(r.bd33)return r.bd33;const P=curve33(r.p,40),half=(s,tot,k)=>r.bed/2*(.1+.9*Math.pow(clamp((tot-s)/1300,0,1),.6))*(.8+.18*vnoise(s/520+k*40,r.bed,971)+.1*vnoise(s/130+k*70,r.bed,972)),B=strip33(P,half),W=new Path2D();BRAIDS.forEach((b,i)=>{if(b.r===r)W.addPath(BRAID_P[i])});return r.bd33={i:B.path,o:strip33(P,half,13).path,o2:strip33(P,half,30).path,E:B.L.concat(B.R),W}}
/* braided rivers: three wandering channels inside a wide gravel bed */""")
rep("const P=resample(r.p,60);for(let k=0;k<3;k++){const ph=k*2.1+ri,ph2=k*1.3+ri*.7,out=[];let s=0;","const P=resample(r.p,60),tot=(P.length-1)*60;for(let k=0;k<3;k++){const ph=k*2.1+ri,ph2=k*1.3+ri*.7,out=[];let s=0;")
rep("*Math.min(1,s/300+.25);out.push([P[i][0]+nx*o,P[i][1]+ny*o])}BRAIDS.push(","*Math.min(1,s/300+.25)*Math.min(1,(tot-s)/1100+.03);if(tot-s<(k?260+k*420:130))break;out.push([P[i][0]+nx*o,P[i][1]+ny*o])}BRAIDS.push(")
rep("if(!r.bed)continue;g.lineWidth=r.bed+30;g.strokeStyle='#b8b3a2';g.stroke(RIVER_P[i]);g.lineWidth=r.bed;g.strokeStyle=det?gpats(g).gravel:'#d3ccbb';g.stroke(RIVER_P[i])}","""if(!r.bed||det&&far33(r,x0,y0,w,h))continue;const b=bed33(r);if(det){g.fillStyle='rgba(150,142,104,.4)';g.fill(b.o2)}g.fillStyle='#b8b3a2';g.fill(b.o);g.fillStyle=det?gpats(g).gravel:'#d3ccbb';g.fill(b.i);
  if(det){g.lineCap='round';for(const[c,z]of[['rgba(84,104,50,.75)',0],['rgba(150,150,84,.8)',1]]){g.strokeStyle=c;g.lineWidth=2;g.beginPath();b.E.forEach(([x,y],q)=>{if(x<x0-60||x>x0+w+60||y<y0-60||y>y0+h+60)return;for(let k=z;k<8;k+=2){const X=x+(h2(q,k,973)-.5)*52,Y=y+(h2(q,k,974)-.5)*52;for(let s=0;s<5;s++){const a=h2(q*9+k,s,975)*TAU,l=5+h2(q*9+k,s,976)*8;g.moveTo(X,Y);g.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l)}}});g.stroke()}}}""")
rep("yield;BRAIDS.forEach((b,i)=>{g.lineWidth=b.w+10;","yield;if(det){for(const r of RIVERS){if(!r.bed||far33(r,x0,y0,w,h))continue;const W=bed33(r).W;for(const[e,c]of[[38,'rgba(86,78,58,.15)'],[24,'rgba(86,78,58,.22)'],[10,'rgba(160,196,186,.75)'],[0,'#58adc8'],[-13,'rgba(32,118,162,.3)'],[-23,'rgba(32,118,162,.32)'],[-33,'rgba(26,100,144,.34)']]){g.lineWidth=Math.max(5,r.w*.9+e);g.strokeStyle=c;g.stroke(W)}g.lineWidth=r.w*.9;g.strokeStyle=gpats(g).water;g.stroke(W)}}else BRAIDS.forEach((b,i)=>{g.lineWidth=b.w+10;")
# dry creeks thin out at both ends instead of stopping in a round cap
rep(" g.lineWidth=c.w+26;g.strokeStyle='rgba(95,45,22,.28)';g.stroke(path);g.lineWidth=c.w;g.strokeStyle='#d6bf98';g.stroke(path);g.globalAlpha=.5;g.strokeStyle=gpats(g).gravel;g.stroke(path);g.globalAlpha=1;\n g.lineWidth=Math.max(6,c.w*.3);g.strokeStyle='rgba(240,225,195,.5)';g.stroke(path);",""" if(!c.st33){const P=curve33(c.p,36),W=q=>(s,tot,k)=>c.w/2*q*Math.pow(clamp(Math.min(s,tot-s)/620,0,1),.65)*(.78+.3*vnoise(s/230+k*31,c.s,977)+.14*vnoise(s/70+k*17,c.s,978)),soft=(s,tot,k)=>W(1)(s,tot,k)+13*clamp(Math.min(s,tot-s)/400,0,1);c.st33=[strip33(P,soft).path,strip33(P,W(1)).path,strip33(P,W(.34)).path]}
 const[Q0,Q1,Q2]=c.st33;g.fillStyle='rgba(95,45,22,.28)';g.fill(Q0);g.fillStyle='#d6bf98';g.fill(Q1);g.globalAlpha=.5;g.fillStyle=gpats(g).gravel;g.fill(Q1);g.globalAlpha=1;g.fillStyle='rgba(240,225,195,.5)';g.fill(Q2);""")
# a river that starts at its full width comes up between rocks, instead of ending like a pipe
rep("  /* reeds right at the water, gums a little back from it */\n  const reeds=[],gums=[];","""  for(const H of heads33())if(H.r===R.i&&H.x>x0-R.w-120&&H.x<x0+w+R.w+120&&H.y>y0-R.w-120&&H.y<y0+h+R.w+120)head33(g,H);
  /* reeds right at the water, gums a little back from it */
  const reeds=[],gums=[];""")
rep("function d11Rivers(g,x0,y0,w,h){","""let HEADS33=null;
function heads33(){if(HEADS33)return HEADS33;HEADS33=[];const ds=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy,t=l?clamp(((x-a[0])*dx+(y-a[1])*dy)/l,0,1):0;return hyp(a[0]+dx*t-x,a[1]+dy*t-y)};
 RIVERS.forEach((r,i)=>{if(r.bed||r.taper||r.creek||r.w<40)return;const P=r.p,n=P.length;for(const e of[0,1]){const a=e?P[n-1]:P[0],b=e?P[n-2]:P[1];let ok=true;for(let k=0;k<16&&ok;k++)for(const q of[.75,1.4])if(!(tAt(a[0]+Math.cos(k/16*TAU)*r.w*q,a[1]+Math.sin(k/16*TAU)*r.w*q)&9)){ok=false;break}
  if(ok&&RIVERS.some((R,j)=>j!==i&&R.p.some((c,k)=>k&&ds(a[0],a[1],R.p[k-1],c)<(R.bed||R.w)/2+r.w/2+60)))ok=false;if(!ok)continue;const l=hyp(a[0]-b[0],a[1]-b[1])||1;HEADS33.push({r:i,x:a[0],y:a[1],a:Math.atan2((a[1]-b[1])/l,(a[0]-b[0])/l),w:r.w})}});return HEADS33}
function head33(g,H){const{x,y,w,a:A}=H,q=g.createRadialGradient(x,y,0,x,y,w*.5);q.addColorStop(0,'rgba(12,66,100,.55)');q.addColorStop(1,'rgba(12,66,100,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,w*.5,0,TAU);g.fill();
 const B=[],GR=[140,134,120];for(let k=0;k<20;k++){const a=A+((k+h2(k,H.r,981)*.8)/20-.5)*4.3,d=w/2+2+h2(k,H.r,982)*30;B.push([x+Math.cos(a)*d,y+Math.sin(a)*d,11+h2(k,H.r,983)*21,k+H.r*50])}for(let k=0;k<30;k++){const a=A+((k+h2(k,H.r,984)*.9)/30-.5)*4.9,d=w/2-10+h2(k,H.r,985)*72;B.push([x+Math.cos(a)*d,y+Math.sin(a)*d,4.5+h2(k,H.r,986)*7,k+H.r*50+25])}
 g.strokeStyle='rgba(70,100,42,.8)';g.lineWidth=2.2;g.lineCap='round';g.beginPath();for(let k=0;k<26;k++){const a=A+(h2(k,H.r,987)-.5)*5.4,d=w/2+h2(k,H.r,988)*60,X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d;for(let s=0;s<6;s++){const b=h2(k,s,989)*TAU,l=7+h2(k,s,990)*8;g.moveTo(X,Y);g.lineTo(X+Math.cos(b)*l,Y+Math.sin(b)*l)}}g.stroke();
 B.sort((u,v)=>u[1]-v[1]);for(const b of B)boulder33(g,b[0],b[1],b[2],b[3],GR);
 g.fillStyle='rgba(235,248,252,.6)';for(let k=0;k<9;k++){const a=h2(k,H.r,991)*TAU,d=h2(k,H.r,992)*w*.26;g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,1.6+h2(k,H.r,993)*2,0,TAU);g.fill()}}
function d11Rivers(g,x0,y0,w,h){""")
# the torch in the pitch-dark missions: it was a flat disc with a hard rim, and what stood in it was as dark as the night outside. What it lights now shows its own colours, fading out softly
rep("ctx.fillStyle='rgba(255,220,140,'+(.06*e).toFixed(3)+')';ctx.beginPath();ctx.arc(sx,sy,rr*.7,0,TAU);ctx.fill()}","const GL=window.PLACES32&&PLACES32.glow,R1=rr*.95;if(GL){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.17*e*e;ctx.drawImage(GL('#ffd39a'),sx-R1,sy-R1,R1*2,R1*2);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}}")
rep("/* one shared easing helper: a level that moves","{const _r=render;render=function(){if(!(A2DK>0)||state!=='play'||P.room||TALK.on&&TALK.cine)return _r.apply(this,arguments);const d=dark;dark=d*(1-.8*A2DK*A2DK*(3-2*A2DK));try{return _r.apply(this,arguments)}finally{dark=d}}}\n/* one shared easing helper: a level that moves")
# the casino floor: the lights stayed out for the rest of the mission once anyone had talked in a cutscene, and by day the lifted roof still threw its shadow over the room
rep("CAS.a>.995||P.room||TALK.cine)","CAS.a>.995||P.room||TALK.on&&TALK.cine)")
rep("if(b.k==='b'){if(b.indoor)continue;const ox=sunX*b.hf","if(b.k==='b'){if(b.indoor||b.cas&&CAS.a<.5)continue;const ox=sunX*b.hf")
rep("k=zk(b);if(b.k==='b'&&!b.indoor){ctx.rect(X(b.x-9)","k=zk(b);if(b.k==='b'&&!b.indoor&&!(b.cas&&CAS.a<.5)){ctx.rect(X(b.x-9)")
# the same message again while it is still on screen: keep the one line up instead of stacking it five times (walking along the water's edge)
rep("function toast(t,col='#fff'){toasts.push(","function toast(t,col='#fff'){const q=/[$+]/.test(t)?null:toasts.find(o=>o.t===t);if(q){q.life=4.2;return}toasts.push(")
# dust and ash at night: they glowed as if it were noon
rep("function xScreen(){const now=performance.now()","const DN33=(...c)=>{const n=1-Math.min(.6,dark*.9);return c.map(v=>Math.round(v*n)).join(',')};\nfunction xScreen(){const now=performance.now()")
rep("g.addColorStop(0,'rgba(170,110,60,'+(.25*k).toFixed(3)+')');g.addColorStop(1,'rgba(150,95,50,'+","g.addColorStop(0,'rgba('+DN33(170,110,60)+','+(.25*k).toFixed(3)+')');g.addColorStop(1,'rgba('+DN33(150,95,50)+','+")
rep("ctx.strokeStyle='rgba(230,190,140,'+(.35*Math.min(1,k*1.3))","ctx.strokeStyle='rgba('+DN33(230,190,140)+','+(.35*Math.min(1,k*1.3))")
rep("g.addColorStop(0,'rgba(118,110,102,0)');g.addColorStop(1,'rgba(118,110,102,'+","const dc=DN33(118,110,102);g.addColorStop(0,'rgba('+dc+',0)');g.addColorStop(1,'rgba('+dc+','+")
rep("ctx.fillStyle='rgba(210,204,196,'+(.6*k)","ctx.fillStyle='rgba('+DN33(210,204,196)+','+(.6*k)")
# nothing on the screen sits on top of anything else: the arrows at the edge keep clear of the little map, the turn sign, the money and stars, the objective, the radio box
# and the buttons on a phone. The radio box used to cover the objective on an upright phone, and the turn sign and even you yourself on a phone held sideways
rep("function edgeArrow(wx,wy,col){",'''const HB33={box:null,o:null,s:0,ob:0,t:null,e:null},UI33={k:'',t:0,b:null,j:null};
const cbox33=()=>{const b=HB33.box;return b&&CALL.cur&&GT-b[4]<.3?b:null};
function ctl33(){if(!TOUCH)return null;const k=W+'|'+H;if(UI33.k!==k||GT-UI33.t>2||GT<UI33.t){let l=1e9,t=1e9,r=0,b=0;document.querySelectorAll('#touch .tb').forEach(e=>{const q=e.getBoundingClientRect();if(q.width){l=Math.min(l,q.left);t=Math.min(t,q.top);r=Math.max(r,q.right);b=Math.max(b,q.bottom)}});const e=document.getElementById('joy'),q=e&&e.getBoundingClientRect();if(UI33.k!==k)UI33.b=UI33.j=null;UI33.k=k;UI33.t=GT;if(r)UI33.b=[l,t,r,b];if(q&&q.width)UI33.j=[q.left,q.top,q.right,q.bottom]}return UI33}
function call33(bh,low){const f=GFX.show?34:0;if(low)return H-bh-10-f;if(!TOUCH)return H-bh-(H<620?14:28)-f;let y=Math.max(Math.min(H*.3,230),HB33.o?HB33.o[3]+6:0);if(y+bh>H/2-16){const U=ctl33();y=Math.min(H/2+44,U&&U.b?U.b[1]-bh-6:1e9)}return y}
/* the nearest spot where the arrow and its distance both stand clear of everything */
function arrow33(x,y,ca,sa){const S=clamp(Math.min(W,H)*.27,110,190),my=TOUCH?14:H-14-S,on=GPS.main&&!P.room,cb=cbox33(),U=ctl33(),R=[[14,TOUCH?0:my-(on?82:20),14+S+(TOUCH?36:0),TOUCH?my+S+(on?86:22):H],[W-164,0,W,HB33.s]];
 for(const r of[HB33.o,HB33.t,HB33.e,cb,U&&U.b,U&&U.j])if(r)R.push(r);
 const free=(u,v)=>{const a=u-ca*28,b=v-sa*28;for(const r of R)if(u>r[0]-19&&u<r[2]+19&&v>r[1]-19&&v<r[3]+19||a>r[0]-24&&a<r[2]+24&&b>r[1]-9&&b<r[3]+9)return false;return true};
 if(free(x,y))return[x,y];const X=[x],Y=[y];for(const r of R){X.push(r[0]-20,r[2]+20,r[0]-25+ca*28,r[2]+25+ca*28);Y.push(r[1]-20,r[3]+20,r[1]-10+sa*28,r[3]+10+sa*28)}
 let q=null,d=1e9;for(const u of X){if(u<22||u>W-22)continue;for(const v of Y){if(v<22||v>H-22)continue;const e=hyp(u-x,v-y);if(e<d&&hyp(u-W/2,v-H/2)>54&&free(u,v)){d=e;q=[u,v]}}}return q||[x,y]}
function edgeArrow(wx,wy,col){''')
rep("m+60-H/2)/sa),px=W/2+ca*k,py=H/2+sa*k;","m+60-H/2)/sa),[px,py]=arrow33(W/2+ca*k,H/2+sa*k,ca,sa);")
rep("mt-H/2)/sa),px=W/2+ca*k,py=H/2+sa*k;","mt-H/2)/sa),[px,py]=arrow33(W/2+ca*k,H/2+sa*k,ca,sa);")
rep("let oy=narrow?Math.max(statsBottom,TOUCH?myp+S+26+(GPS.main&&!P.room?66:0):0)+8:pad;","let oy=narrow?Math.max(statsBottom,TOUCH?myp+S+26+(GPS.main&&!P.room?66:0):0)+8:pad;const oy33=oy;HB33.ob=oy;")
rep("ctx.fillText(l,W/2,oy+9+i*21)});oy+=bh+6;","ctx.fillText(l,W/2,oy+9+i*21)});oy+=bh+6;HB33.ob=oy;")
rep("let ty2=narrow?oy+4:TOUCH?myp+S+28:pad;","HB33.s=statsBottom;HB33.o=ot?[W/2-(narrow?W/2-14:wideW/2),oy33,W/2+(narrow?W/2-14:wideW/2),oy]:null;const cb33=cbox33(),tx33=narrow?W/2:TOUCH?mxp+S+14:pad;let ty2=narrow?(cb33&&cb33[1]<H/2?cb33[3]+8:oy+4):TOUCH?HB33.ob+4:pad;")
rep("tAvail=narrow?W-28:Math.max(170,ot?W/2-wideW/2-pad-14:W*.45);","tAvail=narrow?W-28:TOUCH?Math.max(150,W/2-52-tx33):Math.max(170,ot?W/2-wideW/2-pad-14:W*.45);")
rep(" for(const t of toasts){ctx.globalAlpha=Math.min(1,t.life*2);"," const ty33=ty2;for(const t of toasts){ctx.globalAlpha=Math.min(1,t.life*2);")
rep("otext(l,narrow?W/2:pad,ty2,t.col,4);ty2+=21}ty2+=2}ctx.globalAlpha=1;","otext(l,tx33,ty2,t.col,4);ty2+=21}ty2+=2}ctx.globalAlpha=1;HB33.t=toasts.length?[narrow?W/2-tAvail*.42:tx33,ty33,narrow?W/2+tAvail*.42:tx33+tAvail,ty2-4]:null;")
rep("const low=TOUCH&&H<480,bw=Math.min(W-24,520,low?callEdge()-24:1e4);","const low=TOUCH&&H<480,U33=low?ctl33():null,lx33=U33&&U33.j?U33.j[2]+8:12,rx33=low?(U33&&U33.b?U33.b[0]:callEdge())-10:W-12,bw=Math.min(520,rx33-lx33);")
rep("bx=low?Math.max(12,Math.min(W/2-bw/2,callEdge()-12-bw)):W/2-bw/2,by=low?146:TOUCH?Math.min(H*.3,230):H-bh-(H<620?14:28);ctx.globalAlpha=a;","bx=low?clamp(W/2-bw/2,lx33,rx33-bw):W/2-bw/2,by=call33(bh,low);ctx.globalAlpha=a;HB33.box=[bx,by,bx+bw,by+bh,GT];")
rep("if(near){ctx.font='600 15px Barlow';otext('E  '","HB33.e=null;if(near){const ye=cb33?cb33[1]-16:H-40;HB33.e=[W/2-90,ye-10,W/2+90,ye+10];ctx.font='600 15px Barlow';otext('E  '")
rep("TY[near.t].n,W/2,H-40,'#fff',4)}}","TY[near.t].n,W/2,ye,'#fff',4)}}else HB33.e=null;")
# narrow phones: the DOG button lay over the ring of the stick
rep("#tbP{right:calc(max(18px,env(safe-area-inset-right)) + 170px);bottom:calc(max(26px,env(safe-area-inset-bottom)) + 180px)}","#tbP{right:calc(max(18px,env(safe-area-inset-right)) + 170px);bottom:calc(max(26px,env(safe-area-inset-bottom)) + 180px)}\n@media (max-width:400px){#tbD{bottom:calc(max(26px,env(safe-area-inset-bottom)) + 126px)}#tbP{bottom:calc(max(26px,env(safe-area-inset-bottom)) + 187px)}}\n@media (max-width:345px){#tbD{bottom:calc(max(26px,env(safe-area-inset-bottom)) + 142px)}#tbP{bottom:calc(max(26px,env(safe-area-inset-bottom)) + 203px)}}")
rep(" if(banner){ctx.globalAlpha="," if(banner&&!(TOUCH&&cb33&&cb33[1]<H*.6+18&&cb33[3]>H*.6-18)){ctx.globalAlpha=")
rep("otext(banner.t,TOUCH?W/2:W-pad,TOUCH?H*.6:H-pad-14,","otext(banner.t,TOUCH?W/2:W-pad,TOUCH?H*.6:cb33&&W-pad-ctx.measureText(banner.t).width<cb33[2]+12?cb33[1]-20:H-pad-14,")
# on top of the ore train the GPS still told you to turn right onto the highway
rep("/* one shared easing helper: a level that moves","if(typeof gpsUpd==='function'){const _g=gpsUpd;gpsUpd=function(){if(M.a6ride){GPS.main=GPS.way=null;GPS.tm=GPS.tw=0;return}return _g.apply(this,arguments)}}\n/* one shared easing helper: a level that moves")
# the engine, the sirens and the police helicopter kept on sounding behind the pause menu, the map and the shops; and your own helicopter made no sound at all
rep("/* one shared easing helper: a level that moves","{const _r=render;let q=false;render=function(){if(AC&&paused&&state==='play'){if(!q){q=true;try{for(const g of[engG,sirG,helG,LOOPS.engine])if(g)g.gain.setTargetAtTime(0,AC.currentTime,.1)}catch(e){}}}else q=false;return _r.apply(this,arguments)}}\n/* one shared easing helper: a level that moves")
rep("helG.gain.setTargetAtTime(heli&&on?.25*clamp(1-hyp(heli.x-cam.x,heli.y-cam.y)/1400,0,1):0,t,.2)","helG.gain.setTargetAtTime(Math.max(heli&&on?.25*clamp(1-hyp(heli.x-cam.x,heli.y-cam.y)/1400,0,1):0,on&&P.alive&&P.car&&P.car.t==='heli'&&!P.car.dead?.2:0),t,.2)")
# a save that got damaged or cut off (a full disk, a crash while saving) stopped the whole game from starting: whatever makes no sense in it is left out now
rep("function load(){try{return JSON.parse(localStorage.getItem(SAVE_KEY)||'null')}catch(e){return null}}","""function load(){try{const s=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(!s||typeof s!=='object'||Array.isArray(s))return null;
 for(const[k,b]of[['mi',999],['cash',1e12],['bungy',999]]){const v=Number(s[k]);s[k]=Number.isFinite(v)?Math.floor(clamp(v,0,b)):0}
 for(const k of['kw','eg','own','ammo','turf','props','ramps'])if(s[k]!=null&&!Array.isArray(s[k]))delete s[k];for(const k of['st','vis','found','look'])if(s[k]!=null&&(typeof s[k]!=='object'||Array.isArray(s[k])))delete s[k];
 for(const k of['fog','diff'])if(s[k]!=null&&typeof s[k]!=='string')delete s[k];for(const k of['mh','fit'])if(!Number.isFinite(Number(s[k])))delete s[k];if(s.ammo)s.ammo=s.ammo.map(v=>Math.max(0,Math.floor(Number(v))||0));return s}catch(e){return null}}""")
# ---- round of fixes: words on the screen, shops, secrets, boats ----
# words on a phone screen: the big message (MISSION PASSED, a new town, a secret) lay over the job, the notes and the buttons. Everything in the middle has its place now:
# the job, a clock or a boss bar, the big message, the notes, then the name of the place, always between the stick and the buttons
rep("narrow=wideW<300;","narrow=wideW<(TOUCH&&H<480&&W>H?200:300);")
rep("const cb33=cbox33(),tx33=narrow?W/2:TOUCH?mxp+S+14:pad;let ty2=narrow?(cb33&&cb33[1]<H/2?cb33[3]+8:oy+4):TOUCH?HB33.ob+4:pad;ctx.font='600 15px Barlow, sans-serif';ctx.textAlign=narrow?'center':'left';",
"const cb33=cbox33(),low33=TOUCH&&H<480&&!narrow,U3=TOUCH?ctl33():null,L33=low33&&U3&&U3.j?Math.max(mxp+S+14,U3.j[2]+8):mxp+S+14,R33=low33&&U3&&U3.b?U3.b[0]-10:W-bw-pad-14,mid33=low33?(L33+R33)/2:W/2,tx33=narrow?W/2:TOUCH?L33:pad;let ty2=narrow?(cb33&&cb33[1]<H/2?cb33[3]+8:oy+4):TOUCH?oy+4:pad;const B33=big?big33(low33?L33:0,low33?R33:W,mid33,narrow||TOUCH?ty2:oy+4):null;HB33.g=B33&&B33.box;ctx.font='600 15px Barlow, sans-serif';ctx.textAlign=narrow?'center':'left';")
rep("const tAvail=narrow?W-28:TOUCH?Math.max(150,W/2-52-tx33):","const tAvail=narrow?W-28:TOUCH?Math.max(150,R33-L33):")
rep("const ty33=ty2;for(const t of toasts){ctx.globalAlpha=Math.min(1,t.life*2);for(const l of narrow?wrap(t.t,W-28):ctx.measureText(t.t).width>tAvail?wrap(t.t,tAvail):[t.t]){otext(l,tx33,ty2,t.col,4);ty2+=21}ty2+=2}",
"const tb33=low33?(cb33?cb33[1]-4:H-8):1e9;let ty33=ty2;for(const t of toasts){ctx.globalAlpha=Math.min(1,t.life*2);for(const l of ctx.measureText(t.t).width>tAvail?wrap(t.t,tAvail):[t.t]){const g=HB33.g;if(g&&ty2+20>g[1]&&ty2<g[3]&&(narrow||tx33<g[2]&&tx33+tAvail>g[0])){if(ty33===ty2)ty33=g[3]+6;ty2=g[3]+6}if(ty2+18>tb33)break;otext(l,tx33,ty2,t.col,4);ty2+=21}ty2+=2}")
rep("if(P.car&&P.car.air>0){ctx.font='26px Anton, sans-serif';otext('AIR '+(P.car.airMax-P.car.air).toFixed(1)+'s',W/2,H*.28,'#ffc93c',5)}",
"if(P.car&&P.car.air>0){let y=Math.max(H*.28,oy+18);for(const b of[HB33.g,HB33.t,HB33.g])if(b&&b[0]<mid33+60&&b[2]>mid33-60&&b[1]<y+15&&b[3]>y-15)y=b[3]+18;ctx.font='26px Anton, sans-serif';otext('AIR '+(P.car.airMax-P.car.air).toFixed(1)+'s',mid33,y,'#ffc93c',5)}")
rep("otext('STOP HERE',W/2,H*.64,'#ffc93c',5)","otext('STOP HERE',mid33,lowY33(.64,U3,mid33,100),'#ffc93c',5)")
rep("otext('GET OUT OF THE WATER!',W/2,H*.7,","otext('GET OUT OF THE WATER!',mid33,lowY33(.7,U3,mid33,200),")
rep("otext(P.boxT>.4?'BOXED IN! MOVE!':'GETTING ARRESTED!',W/2,H*.72,","otext(P.boxT>.4?'BOXED IN! MOVE!':'GETTING ARRESTED!',mid33,lowY33(.72,U3,mid33,180),")
rep("if(banner&&!(TOUCH&&cb33&&cb33[1]<H*.6+18&&cb33[3]>H*.6-18)){ctx.globalAlpha=Math.min(1,banner.life*2);ctx.font=(banner.d?'24px':'20px')+' Anton, sans-serif';ctx.textAlign=TOUCH?'center':'right';otext(banner.t,TOUCH?W/2:W-pad,TOUCH?H*.6:",
"let by33=H*.6;if(banner&&TOUCH){ctx.font=(banner.d?'24px':'20px')+' Anton, sans-serif';const hw=ctx.measureText(banner.t).width/2,f=Math.max(HB33.t?HB33.t[3]:0,HB33.g?HB33.g[3]:0)+18,b=U3&&U3.b;by33=Math.max(by33,f);if(b&&mid33+hw>b[0]-6&&by33+14>b[1]-4&&by33-14<b[3])by33=b[1]-20>=f?b[1]-20:0;if(by33>H-14||cb33&&cb33[1]<by33+18&&cb33[3]>by33-18||M.hint||P.swim>0||P.arrT>0||P.boxT>.4)by33=0}\n if(banner&&by33){ctx.globalAlpha=Math.min(1,banner.life*2);ctx.font=(banner.d?'24px':'20px')+' Anton, sans-serif';ctx.textAlign=TOUCH?'center':'right';otext(banner.t,TOUCH?mid33:W-pad,TOUCH?by33:")
rep("if(big){const f=big.life/big.max,a=Math.min(1,big.life*2,(1-f)*8);ctx.globalAlpha=a;const sz=Math.min(54,W/12);ctx.font=sz+'px Anton, Impact, sans-serif';otext(big.t,W/2,H*.38,big.col,8);if(big.sub){ctx.font='600 17px Barlow, sans-serif';wrap(big.sub,Math.min(W-40,560)).forEach((l,i)=>otext(l,W/2,H*.38+sz*.75+i*22,'#fff',4))}ctx.globalAlpha=1}",
"if(big&&B33){const f=big.life/big.max;ctx.globalAlpha=Math.max(0,Math.min(1,big.life*2,(1-f)*8));ctx.font=B33.sz+'px Anton, Impact, sans-serif';otext(big.t,B33.cx,B33.y,big.col,8);ctx.font='600 '+B33.fs+'px Barlow, sans-serif';B33.sub.forEach((l,i)=>otext(l,B33.cx,B33.y+B33.sz*.55+B33.lh*(.55+i),'#fff',4));ctx.globalAlpha=1}")
rep("const cbox33=()=>{","""/* where the big message goes: between x0 and x1 (the whole screen, or the gap between the stick and the buttons), never above top */
function big33(x0,x1,cx,top){const w=Math.min(x1-x0-(x0?0:28),620);let sz=Math.min(54,W/12);ctx.font=sz+'px Anton, Impact, sans-serif';let tw=ctx.measureText(big.t).width;if(tw>w){sz*=w/tw;tw=w}const fs=x0?15:17,lh=fs+5;ctx.font='600 '+fs+'px Barlow, sans-serif';const sub=big.sub?wrap(big.sub,Math.min(w-12,560)):[],hw=Math.max(tw,...sub.map(s=>ctx.measureText(s).width))/2+8,y=x0?top+4+sz*.6:Math.max(H*.38,top+4+sz*.6);
 return{sz,fs,lh,sub,y,cx,box:[cx-hw,y-sz*.62,cx+hw,y+(sub.length?sz*.55+lh*(sub.length+.1):sz*.62)]}}
/* a warning in the lower half stays clear of the buttons */
const lowY33=(f,U,cx,w)=>{const y=H*f,b=U&&U.b;return b&&cx+w/2>b[0]-6&&y+13>b[1]-4?b[1]-20:y};
const cbox33=()=>{""")
rep("for(const r of[HB33.o,HB33.t,HB33.e,cb,U&&U.b,U&&U.j])if(r)R.push(r);","for(const r of[HB33.o,HB33.t,HB33.g,HB33.e,cb,U&&U.b,U&&U.j])if(r)R.push(r);")
# there is no map indoors or underground, so don't offer one
rep("otext(P.dist+(TOUCH?'':'  ·  M for map'),","otext(P.dist+(TOUCH||P.room||inside()||window.PLACES32&&PLACES32.under(P.x,P.y)?'':'  ·  M for map'),")
# a boat has no road to follow
rep("!tn||tn.dir==='straight'?'Follow the road':tn.dir==='uturn'","!tn||tn.dir==='straight'?(R.boat?'Stay on this course':'Follow the road'):tn.dir==='uturn'")
# seagulls took the floor of a shop for a beach, because there is no land outside its walls
rep("if((tt&1)&&!(tt&(2|16384))&&(!(tAt(x+130,y)&1)","if((tt&1)&&!(tt&(2|16384|32768))&&(!(tAt(x+130,y)&1)")
# shop floors: the pattern ran out into the doorway and left black holes there. The doorway has a floor of its own
rep("for(let x=((y/40)%2)*40;x<d.w;x+=80)ctx.fillRect(d.x+x,d.y+y,40,40)}","for(let x=((y/40)%2)*40;x<d.w;x+=80)ctx.fillRect(d.x+x,d.y+y,40,Math.min(40,d.h-y))}")
rep("ctx.fillStyle='#6b4430';rrect(ctx,d.x+d.w/2-60,d.y+d.h-46,120,40,6);ctx.fill();label('EXIT',","{const x=d.x+d.w/2-48,y=d.y+d.h,q=ctx.createLinearGradient(0,y,0,y+24);ctx.fillStyle=shade(F[0],-.3);ctx.fillRect(x,y,96,24);q.addColorStop(0,'rgba(0,0,0,.1)');q.addColorStop(1,'rgba(0,0,0,.85)');ctx.fillStyle=q;ctx.fillRect(x,y,96,24)}\n  ctx.fillStyle='#6b4430';rrect(ctx,d.x+d.w/2-60,d.y+d.h-46,120,40,6);ctx.fill();label('EXIT',")
# secrets: the dinosaur rock was a flat plank that stuck out over the sea. Now it is a shelf of rock that ends where the land ends
rep("const D=S.dino;if(D&&vis(D.x,D.y,260)){const __z=zIn(D.x,D.y);try{ctx.save();ctx.translate(D.x,D.y);ctx.rotate(Math.atan2(D.dy,D.dx));","const D=S.dino;if(D&&vis(D.x,D.y,260)){const __z=zIn(D.x,D.y);try{if(!D.poly)dinoRock(D);ctx.save();ctx.translate(D.x,D.y);ctx.rotate(D.ax);")
rep("ctx.fillStyle='#8f7b63';ctx.beginPath();ctx.moveTo(-170,-30);ctx.lineTo(-60,-64);ctx.lineTo(90,-52);ctx.lineTo(170,-6);ctx.lineTo(120,52);ctx.lineTo(-40,60);ctx.lineTo(-160,30);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(60,48,36,.5)';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#a28c70';ctx.beginPath();ctx.moveTo(-120,-20);ctx.lineTo(-20,-44);ctx.lineTo(80,-30);ctx.lineTo(40,20);ctx.lineTo(-90,24);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(70,56,42,.35)';ctx.lineWidth=1.5;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(-150+i*50,-40+((i*17)%30));ctx.lineTo(-120+i*50,-10+((i*11)%30));ctx.stroke()}",
"const rock=(k,c,dx=0,dy=0)=>{ctx.beginPath();D.poly.forEach(([x,y],i)=>i?ctx.lineTo(x*k+dx,y*k+dy):ctx.moveTo(x*k+dx,y*k+dy));ctx.closePath();ctx.fillStyle=c;ctx.fill()};ctx.lineJoin='round';rock(1.03,'rgba(40,30,20,.3)',3,4);rock(1,'#7f6a51');ctx.strokeStyle='rgba(58,44,32,.6)';ctx.lineWidth=2;ctx.stroke();rock(.93,'#927c61');rock(.8,'#a28c70');rock(.56,'rgba(190,170,138,.32)');ctx.strokeStyle='rgba(66,50,36,.42)';ctx.lineWidth=1.3;for(const c of D.crack){ctx.beginPath();c.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke()}ctx.fillStyle='rgba(70,54,38,.28)';for(const[x,y,r]of D.pits)circ(x,y,r);")
rep("otext('130 MILLION YEARS OLD · PLEASE DO NOT STAND IN THEM',D.x,D.y-74,'#f0e6d6',3)","otext('130 MILLION YEARS OLD · PLEASE DO NOT STAND IN THEM',D.x,D.y+D.low+14,'#f0e6d6',3)")
rep("const x=-130+i*42,y=(i%2?18:-18);ctx.save();ctx.translate(x,y);","const x=-122+i*40,y=(i%2?14:-14);ctx.save();ctx.translate(x,y);")
rep("function eggsGround12(S){","""function dinoRock(D){const reach=(a,m)=>{let r=0;while(r<m&&(tAt(D.x+Math.cos(a)*(r+12),D.y+Math.sin(a)*(r+12))&1))r+=5;return r};let ax=0,b=-1;for(let k=0;k<24;k++){const a=k/24*PI,v=Math.min(reach(a,190),reach(a+PI,190));if(v>b){b=v;ax=a}}
 D.ax=ax;D.poly=[];D.low=0;for(let k=0;k<38;k++){const t=k/38*TAU,ex=Math.cos(t)*170,ey=Math.sin(t)*64,a=Math.atan2(ey,ex),q=Math.min(hyp(ex,ey)*(.84+.18*h2(k,3,77)+.06*Math.sin(k*2.1)),reach(a+ax,200)),x=Math.cos(a)*q,y=Math.sin(a)*q;D.poly.push([x,y]);D.low=Math.max(D.low,x*Math.sin(ax)+y*Math.cos(ax))}
 D.crack=[];for(let i=0;i<8;i++){let x=-120+i*34+h2(i,1,78)*16,y=-26+h2(i,2,78)*14;const c=[[x,y]];for(let k=0;k<4;k++){x+=(h2(i,k+3,78)-.4)*22;y+=5+h2(i,k+9,78)*9;c.push([x,y])}D.crack.push(c)}D.pits=[];for(let i=0;i<46;i++){const t=h2(i,1,79)*TAU,q=Math.sqrt(h2(i,2,79))*.78,n=D.poly[Math.floor(((t/TAU)%1)*38)];D.pits.push([n[0]*q,n[1]*q,.8+h2(i,3,79)*1.6])}}
function eggsGround12(S){""")
# signs by the road: the words floated above an empty board
rep("function sign(x,y,lines,col){if(!vis(x,y,120)||cam.z<.55)return;ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x-28+sunX*.06,y-4+sunY*.06,56,8);ctx.fillStyle='#5b4330';ctx.fillRect(x-24,y-2,3,6);ctx.fillRect(x+21,y-2,3,6);ctx.fillStyle=col||'#e9e1c9';ctx.fillRect(x-30,y-14,60,13);\n ctx.font='600 9px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';lines.forEach((l,i)=>otext(l,x,y-28-(lines.length-1-i)*12,'#fff',3))}",
"""function sign(x,y,lines,col){if(!vis(x,y,140)||cam.z<.45)return;level33(x,y,()=>{ctx.font='700 8.5px Barlow, sans-serif';const w=Math.max(46,...lines.map(l=>ctx.measureText(l).width))+14,h=lines.length*10.5+7,t=y-9-h;
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x-w/2+sunX*.12,y-3+sunY*.12,w,7);ctx.fillStyle='#5b4330';ctx.fillRect(x-w*.34,t+3,4,h+8);ctx.fillRect(x+w*.34-4,t+3,4,h+8);ctx.fillStyle='rgba(0,0,0,.3)';rrect(ctx,x-w/2+1.5,t+2,w,h,2);ctx.fill();
 ctx.fillStyle=col||'#e9e1c9';rrect(ctx,x-w/2,t,w,h,2);ctx.fill();ctx.strokeStyle='rgba(40,28,18,.75)';ctx.lineWidth=1.2;ctx.stroke();ctx.fillStyle='#2a1f16';ctx.textAlign='center';ctx.textBaseline='middle';lines.forEach((l,i)=>ctx.fillText(l,x,t+9+i*10.5))})}""")
rep("sign(G.x+G.ux*-60,G.y+G.uy*-60,['END OF THE ROAD','GAZ LIVES HERE · NO VISITORS (VISITORS WELCOME)'])","sign(G.x+G.ux*-118,G.y+G.uy*-118,['END OF THE ROAD','GAZ LIVES HERE','NO VISITORS','(VISITORS WELCOME)'])")
# the drop bear's gum tree looked like three green plates: it gets leaves like every other tree
rep("ctx.fillStyle='#4c6a3a';circ(K.x+ox,K.y+oy,46);ctx.fillStyle='#5f7f47';circ(K.x+ox-10,K.y+oy-12,30);ctx.fillStyle='#7d9a5c';circ(K.x+ox-16,K.y+oy-18,14);",
"ctx.strokeStyle='#8d7f6c';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(K.x,K.y);ctx.lineTo(K.x+ox,K.y+oy);ctx.stroke();ctx.lineCap='butt';ggStampTree(ctx,ggTreeSprite('','#5f7f47',36,1,2),K.x+ox,K.y+oy,54,0);")
# phones held sideways: the gun, the car and its speed were hidden behind the MAP button, and the stick covered the directions. The figures are packed tighter there
rep("ctx.font=`${W<480?22:28}px Anton, Impact, sans-serif`;otext('$'+String(Math.floor(P.cashShown)).padStart(8,'0'),x,y,'#7cfc9a',5);y+=W<480?30:36;",
"const ti33=TOUCH&&W>H&&H<412;ctx.font=`${W<480?22:ti33?24:28}px Anton, Impact, sans-serif`;otext('$'+String(Math.floor(P.cashShown)).padStart(8,'0'),x,y,'#7cfc9a',5);y+=W<480?30:ti33?29:36;")
# (after training at the gym the health bar grew out over the edge of the screen: it keeps its length now, with a mark at 100)
rep("bar(x-bw,y,bw*P.maxHp/100*.8+bw*.2,11,P.hp/P.maxHp,P.hp<30&&Math.floor(GT*4)%2?'#fff':'#ff5a5a','#4a1010');y+=16;if(P.ar>0){bar(x-bw,y,bw,7,P.ar/100,'#5ab0ff','#10305a');y+=12}",
"bar(x-bw,y,bw,11,P.hp/P.maxHp,P.hp<30&&Math.floor(GT*4)%2?'#fff':'#ff5a5a','#4a1010');if(P.maxHp>100){ctx.fillStyle='rgba(255,226,170,.9)';ctx.fillRect(x-bw+bw*100/P.maxHp-1,y,2,11)}y+=ti33?15:16;if(P.ar>0){bar(x-bw,y,bw,7,P.ar/100,'#5ab0ff','#10305a');y+=ti33?11:12}")
rep("bar(x-bw,y,bw,6,P.nos,P.nosOn?'#ffffff':'#7fd4ff','#123a4a');y+=12;","bar(x-bw,y,bw,6,P.nos,P.nosOn?'#ffffff':'#7fd4ff','#123a4a');y+=ti33?9:12;")
rep("for(let k=0;k<5;k++)star(x-12-(4-k)*26,y+14,11,k<s?(fl?'#fff3b0':'#ffc93c'):'rgba(0,0,0,.35)');y+=32;if(s>0&&typeof PS!=='undefined'&&PS.mode==='search'){",
"for(let k=0;k<5;k++)star(x-(ti33?10:12)-(4-k)*(ti33?21:26),y+(ti33?11:14),ti33?8.5:11,k<s?(fl?'#fff3b0':'#ffc93c'):'rgba(0,0,0,.35)');y+=ti33?22:32;if(ti33)y=tight33(x,y,bw,s);else{if(s>0&&typeof PS!=='undefined'&&PS.mode==='search'){")
rep("bar(x-80,y+2,80,5,P.car.hp/P.car.max,P.car.hp<P.car.max*.35?'#ff5a36':'#d9d6cf','#333');y+=14}\n const statsBottom=y,","bar(x-80,y+2,80,5,P.car.hp/P.car.max,P.car.hp<P.car.max*.35?'#ff5a36':'#d9d6cf','#333');y+=14}}\n const statsBottom=y,")
rep("function hud(){\n","""/* one line for a phone held sideways: the police looking for you, or the car and its speed (with the gun beside it if there is room), or the gun */
function tight33(x,y,bw,s){const F=z=>ctx.font='600 '+z+'px Barlow, sans-serif',am=P.w>0?(typeof ggMag==='function'?ggMag(P.w)+' | '+Math.max(0,P.ammo[P.w]-ggMag(P.w)):String(P.ammo[P.w])):'',gun=WP[P.w].n+(am?'  '+am:''),gc=P.rel?'#ffb03a':'#fff';ctx.textAlign='right';ctx.textBaseline='top';
 if(s>0&&typeof PS!=='undefined'&&PS.mode==='search'){const f=clamp(PS.out/(3+s*1.3),0,1);F(12);otext(f>0?'LOSING THEM…':'LEAVE THE AREA',x-2,y,'#9fd0ff',3);if(f>0){const w=bw-ctx.measureText('LOSING THEM…').width-14;ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(x-bw,y+5,w,5);ctx.fillStyle='#7cfc9a';ctx.fillRect(x-bw,y+5,w*f,5)}}
 else if(P.car){F(13);const t=TY[P.car.t].n+'  '+Math.round(Math.abs(P.car.spd)*.4)+' km/h',w=ctx.measureText(t).width;otext(t,x,y,'#ffc93c',4);const g=[gun,am].find(q=>q&&ctx.measureText(q).width<bw+8-w-12);if(g)otext(g,x-w-12,y,gc,4);bar(x-36,y+18,36,4,P.car.hp/P.car.max,P.car.hp<P.car.max*.35?'#ff5a36':'#d9d6cf','#333')}
 else{F(13);otext(gun,x,y,gc,4)}
 return y+(P.car?26:17)}
function hud(){
""")
rep("ctx.font='600 13px Barlow, sans-serif';ctx.textAlign='left';ctx.textBaseline='top';otext(P.dist+(TOUCH||P.room","ctx.font='600 13px Barlow, sans-serif';ctx.textAlign='left';ctx.textBaseline='top';if(!(ti33&&GPS.main&&!P.room))otext(P.dist+(TOUCH||P.room")
rep("if(!P.room)turnPanel(mxp,TOUCH?myp+S+26:myp-82,S);","if(!P.room)turnPanel(mxp,TOUCH?myp+S+(ti33?8:26):myp-82,S,ti33?52:56);")
rep("function turnPanel(x,y,S){","function turnPanel(x,y,S,PH=56){")
rep("const w=S,h=56;ctx.fillStyle='rgba(16,14,24,.88)';rrect(ctx,x,y,w,h,12);","const w=S,h=PH;ctx.fillStyle='rgba(16,14,24,.88)';rrect(ctx,x,y,w,h,12);")
# directions that did not fit on the card were cut off in the middle ("Turn", "Turn right onto"): a shorter wording is used instead
rep("ctx.textAlign='left';ctx.textBaseline='top';const tx=x+54;ctx.font='600 15px Barlow, sans-serif';\n const what=R.straight?(R.boat?'Head across the water':P.car&&TY[P.car.t].fly?'Fly straight there':'Head straight there'):!tn||tn.dir==='straight'?(R.boat?'Stay on this course':'Follow the road'):tn.dir==='uturn'?'Turn around':(tn.dir==='left'?'Turn left':'Turn right')+(tn.name?' onto '+tn.name:'');",
"ctx.textAlign='left';ctx.textBaseline='top';const tx=x+(w<150?48:54),tl=tn&&tn.dir==='left'?'Turn left':'Turn right',say33=R.straight?(R.boat?['Head across the water','By water']:P.car&&TY[P.car.t].fly?['Fly straight there','Fly there']:['Head straight there','Straight on']):!tn||tn.dir==='straight'?(R.boat?['Stay on this course','Straight on']:['Follow the road','Straight on']):tn.dir==='uturn'?['Turn around','Go back']:tn.name?[tl+' onto '+tn.name,'Onto '+tn.name,tl]:[tl];ctx.font='600 12px Barlow, sans-serif';const what=say33.find(q=>ctx.measureText(q).width<=x+w-5-tx)||say33[say33.length-1];ctx.font='600 15px Barlow, sans-serif';")
rep("ctx.font='600 12px Barlow, sans-serif';const ws=wrap(what,w-60);otext(ws[0],tx,y+26,col,3);","ctx.font='600 12px Barlow, sans-serif';otext(what,tx,y+(PH<56?24:26),col,3);")
# a note is never split in two by the big message, and never runs in under the buttons
rep("const tb33=low33?(cb33?cb33[1]-4:H-8):1e9;let ty33=ty2;for(const t of toasts){ctx.globalAlpha=Math.min(1,t.life*2);for(const l of ctx.measureText(t.t).width>tAvail?wrap(t.t,tAvail):[t.t]){const g=HB33.g;if(g&&ty2+20>g[1]&&ty2<g[3]&&(narrow||tx33<g[2]&&tx33+tAvail>g[0])){if(ty33===ty2)ty33=g[3]+6;ty2=g[3]+6}if(ty2+18>tb33)break;otext(l,tx33,ty2,t.col,4);ty2+=21}ty2+=2}",
"const tb33=low33?(cb33?cb33[1]-4:H-8):narrow&&TOUCH&&U3&&U3.b?Math.min(U3.b[1]-4,cb33&&cb33[1]>=H/2?cb33[1]-4:1e9):1e9;let ty33=ty2;for(const t of toasts){const ls=ctx.measureText(t.t).width>tAvail?wrap(t.t,tAvail):[t.t],g=HB33.g;if(g&&ty2+ls.length*21>g[1]&&ty2<g[3]&&(narrow||tx33<g[2]&&tx33+Math.max(...ls.map(l=>ctx.measureText(l).width))>g[0])){if(ty33===ty2)ty33=g[3]+6;ty2=g[3]+6}if(ty2+ls.length*21-3>tb33)break;ctx.globalAlpha=Math.min(1,t.life*2);for(const l of ls){otext(l,tx33,ty2,t.col,4);ty2+=21}ty2+=2}")
# the smallest phones: the DOG button touched the accelerator
rep("#touch.drivemode #joy{display:none}`;","#touch.drivemode #joy{display:none}\n@media (max-width:380px){#touch.drivemode #tbD{right:calc(max(18px,env(safe-area-inset-right)) + 167px)}}`;")
# the dinosaur sign was painted on the ground, so bushes stood on it. It hangs above them now
rep("if(cam.z>.7){ctx.font='600 10px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext('130 MILLION YEARS OLD · PLEASE DO NOT STAND IN THEM',D.x,D.y+D.low+14,'#f0e6d6',3)}","")
rep("function eggsAir12(S){","function eggsAir12(S){\n const D0=S.dino;if(D0&&D0.poly&&cam.z>.7&&vis(D0.x,D0.y,240)){const __z=zIn(D0.x,D0.y);try{ctx.font='600 10px Barlow, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';otext('130 MILLION YEARS OLD · PLEASE DO NOT STAND IN THEM',D0.x,D0.y+D0.low+14,'#f0e6d6',3)}finally{zOut(__z)}}")
# ---- phones: things that asked for keys a phone does not have ----
# the safe in Iron Crown only listened to Space, F and the mouse, so on a phone it could not be opened at all
rep("const press=!!(keys.Space||keys.KeyF||mDown);","const press=!!(keys.Space||keys.KeyF||mDown||touchFire);")
rep("txtf(){if(M.a6dial)return'Press Space when","txtf(){if(M.a6dial)return(TOUCH?'Tap FIRE':'Press Space')+' when")
# a phone has no mouse to aim with: while FIRE is held the gun turns to the nearest enemy, those in front first (three planes had to be shot down with a gun that only pointed straight ahead)
rep("const WP=[{n:'Fists',rate:.35},","""/* the angle to the nearest enemy within r and the cone round a, or null when there is nobody (or a mouse) */
function aim33(x,y,a,cone,r,list){if(!TOUCH)return null;let b=null,bd=1e9;const up=P.car&&TY[P.car.t].fly&&(P.car.alt||0)>.05,
 t=(q,v)=>{const dx=q.x-x,dy=q.y-y,d=hyp(dx,dy);if(d>r||d<1)return;const k=v?d/950:0,g=Math.atan2(dy+(q.vy||0)*k,dx+(q.vx||0)*k),o=Math.abs(ad(a,g));if(o>cone)return;const s=d*(1+o*.8);if(s<bd&&(up||los(x,y,q.x,q.y))){bd=s;b=g}};
 if(list)for(const q of list)t(q,0);
 else{for(const p of peds)if(sicFoe(p))t(p,1);for(const c of cars)if(c!==P.car&&!c.dead&&!c.wreck&&(c.chase||c.hostile||M.refs&&M.refs.includes(c)||M.a6foes&&M.a6foes.includes(c)))t(c,1)}
 return b}
const reach33=()=>P.w?P.w===3?230:470:60;
const WP=[{n:'Fists',rate:.35},""")
rep("aim=(GT-mouseT<2.5||mDown)&&!TOUCH?TURN33.aim(c.x,c.y):c.a;","aim=(GT-mouseT<2.5||mDown)&&!TOUCH?TURN33.aim(c.x,c.y):aim33(c.x,c.y,c.a,PI,w===3?210:480)??c.a;")
rep(" if((GT-mouseT<2.5||mDown)&&!TOUCH)P.a=TURN33.aim(P.x,P.y);\n else if(want||sp>20){"," let q33=null;if((GT-mouseT<2.5||mDown)&&!TOUCH)P.a=TURN33.aim(P.x,P.y);\n else if(TOUCH&&touchFire&&!P.hunt&&(q33=aim33(P.x,P.y,P.a,PI,reach33()))!==null)P.a+=ad(P.a,q33)*Math.min(1,dt*16);\n else if(want||sp>20){")
rep("{const _at=attack;attack=function(){if(P.w===0)return _at();ggGun()}}","{const _at=attack;attack=function(){if(TOUCH&&!P.hunt){const q=aim33(P.x,P.y,P.a,PI,reach33());if(q!==null)P.a=q}if(P.w===0)return _at();ggGun()}}")
rep(" HT.ammo--;P.fireCd=r.rate;P.flash=.07;const ca=Math.cos(P.a)"," if(TOUCH){const O=OBo(),q=aim33(P.x,P.y,P.a,.5,r.scope?860:480,O&&O.an||[]);if(q!==null)P.a=q}HT.ammo--;P.fireCd=r.rate;P.flash=.07;const ca=Math.cos(P.a)")
rep("bigMsg('UP AND AWAY','Shoot down three of Silas\\'s planes. Aim with the mouse',","bigMsg('UP AND AWAY','Shoot down three of Silas\\'s planes. '+(TOUCH?'Hold FIRE and the gun finds them':'Aim with the mouse'),")
# swapping between Dez and Monty was only on the Y key: on a phone you tap your mate
rep("addEventListener('keydown',e=>{if(e.code!=='KeyY'||e.repeat||state!=='play'||!MONTY||MONTY.rm||P.car||P.room||!P.alive||TALK.on||CUT.on)return;\n const m=MONTY","function swap33(){if(state!=='play'||paused||menu||mapOpen||!MONTY||MONTY.rm||MONTY.inCar||P.car||P.room||!P.alive||TALK.on||CUT.on)return;\n const m=MONTY")
rep("cam.x=P.x;cam.y=P.y;sfx('blip');toast('You are '+A5ME.n+' now. Press Y to swap back','#ffc93c')});","""cam.x=P.x;cam.y=P.y;sfx('blip');toast('You are '+A5ME.n+' now. '+(TOUCH?'Tap '+(A5ME.n==='Dez'?'Monty':'Dez'):'Press Y')+' to swap back','#ffc93c')}
addEventListener('keydown',e=>{if(e.code==='KeyY'&&!e.repeat&&!(e.target&&e.target.tagName==='INPUT'))swap33()});
addEventListener('pointerdown',e=>{if(!TOUCH||e.target!==cv||state!=='play'||!MONTY||MONTY.rm||P.car||P.room)return;const T=window.TALK32,b=T&&T.at&&T.box,x=e.clientX,y=e.clientY;if(b&&x>b[0]&&x<b[0]+b[2]&&y>b[1]&&y<b[1]+b[3])return;const[u,v]=TURN33.S(MONTY.x,MONTY.y);if(hyp(x-u,y-v)<34)swap33()},true);""")
rep("outro:\"Tilly's phone trick is yours. Press T to drop a wanted star\"","get outro(){return\"Tilly's phone trick is yours. \"+(TOUCH?'Tap RADIO':'Press T')+' to drop a wanted star'}")
rep("I put a trick on your phone. Press T and I'll scramble the police radios.","I put a trick on your phone. \"+(TOUCH?'Tap RADIO':'Press T')+\" and I'll scramble the police radios.")
rep("outro:'Monty is free. Press Y to swap between Dez and Monty'","get outro(){return'Monty is free. '+(TOUCH?'Tap him':'Press Y')+' to swap between Dez and Monty'}")
rep("until dawn. Press Y to swap between Dez and Monty.\"","until dawn. \"+(TOUCH?'Tap Monty':'Press Y')+\" to swap between Dez and Monty.\"")
rep("'Every hidden stone is on your map now. Press M to look.'","'Every hidden stone is on your map now. '+(TOUCH?'Tap MAP':'Press M')+' to look.'")
rep("'Press M to see the opals']","'The opals are on your map']")
rep("buy(R0.price,'Bought the '+R0.n+'. Press Q to switch to it')","buy(R0.price,'Bought the '+R0.n+'. '+(TOUCH?'Tap GUN':'Press Q')+' to switch to it')")
rep("buy(c.price,'Bought the '+c.n+'. Press Z in the Outback to use it, Shift+Z to change calls')","buy(c.price,'Bought the '+c.n+(TOUCH?'. Tap CALL in the Outback to use it, hold it to change calls':'. Press Z in the Outback to use it, Shift+Z to change calls'))")
rep("toast(HT.calls.length?'Press Shift+Z to pick a call':","toast(HT.calls.length?(TOUCH?'Hold CALL':'Press Shift+Z')+' to pick a call':")

# ---- panels that used to stand on top of other things ----
# the job, then whatever belongs under it (the train or plane you took, on a phone; a named bar; the dial of the safe), then the notes
rep(" // minimap\n const mq=toMap(P.x,P.y)",""" HB33.p=HB33.q=null;{const U=TOUCH?ctl33():null,low=TOUCH&&H<480&&!narrow,x0=low?(U&&U.j?Math.max(mxp+S+14,U.j[2]+8):mxp+S+14):narrow?14:W/2-wideW/2,x1=low?(U&&U.b?U.b[0]-10:W-bw-pad-14):narrow?W-14:W/2+wideW/2,cx=(x0+x1)/2,c0=cbox33();HB33.m=cx;HB33.yb=!TOUCH&&c0&&c0[1]>H/2?Math.min(H-74,c0[1]-58):H-74;
  if(TOUCH&&!big&&pan33()){HB33.p={cx,y:oy+26,w:Math.min(300,x1-x0-26)};oy+=76}
  const B=M.a6tension!=null&&!P.room?['TENSION AT THE TABLE',M.a6tension/100,M.a6tension>70?'#ff5a5a':M.a6tension>40?'#ffc93c':'#7cfc9a']:HB33.b&&GT-HB33.b[3]<.25&&GT>=HB33.b[3]?HB33.b:null;if(B){bar33(B[0],B[1],B[2],cx,oy+9,Math.min(220,x1-x0-20));oy+=36}
  if(M.a6dial&&!P.room)dial33(M.a6dial,cx,oy+8,low?H-8:U&&U.b?U.b[1]-6:c0&&c0[1]>H/2?c0[1]-6:H-14)}
 // minimap
 const mq=toMap(P.x,P.y)""")
rep("/* a warning in the lower half stays clear of the buttons */","""const pan33=()=>!!(window.TRAIN31&&TRAIN31.T&&!TRAIN31.wire||P.car&&TY[P.car.t].plane&&P.car.hot31&&!(window.WIRE31&&WIRE31.on));
function bar33(t,f,col,x,y,w){ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 14px Barlow, sans-serif';otext(t,x,y,'#fff',4);ctx.fillStyle='rgba(0,0,0,.6)';rrect(ctx,x-w/2-2,y+12,w+4,12,6);ctx.fill();f=clamp(f,0,1);if(f>.02){ctx.fillStyle=col;rrect(ctx,x-w/2,y+14,w*f,8,4);ctx.fill()}}
/* the dial of the safe, between the job and the bottom of the free space */
function dial33(D,cx,top,yb){const R0=clamp((yb-top-60)/2,34,70),cy=clamp(H*.62,top+R0+18,Math.max(top+R0+18,yb-R0-42)),lw=R0<50?9:12;ctx.save();ctx.fillStyle='rgba(10,10,14,.82)';ctx.beginPath();ctx.arc(cx,cy,R0+18,0,TAU);ctx.fill();ctx.strokeStyle='#55585e';ctx.lineWidth=lw;ctx.beginPath();ctx.arc(cx,cy,R0,0,TAU);ctx.stroke();
 const w=.32-D.dial*.05;ctx.strokeStyle='#7cfc9a';ctx.beginPath();ctx.arc(cx,cy,R0,D.win-w-PI/2,D.win+w-PI/2);ctx.stroke();ctx.strokeStyle='#f2c12e';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(D.ndl-PI/2)*(R0+8),cy+Math.sin(D.ndl-PI/2)*(R0+8));ctx.stroke();
 for(let k=0;k<3;k++){ctx.fillStyle=k<D.miss?'#ff5a5a':'#3a3a40';ctx.beginPath();ctx.arc(cx-20+k*20,cy+R0*.42,6,0,TAU);ctx.fill()}ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 13px Barlow, sans-serif';otext('DIAL '+(D.dial+1)+' OF 3 · '+(TOUCH?'FIRE':'SPACE'),cx,cy+R0+32,'#fff',3);ctx.restore();HB33.q=[cx-R0-18,cy-R0-18,cx+R0+18,cy+R0+42]}
/* a warning in the lower half stays clear of the buttons */""")
# both were drawn on the glass that turns with the map, so in a turned city the bar lay slantwise and the dial stood beside its place
rep(" const D=M.a6dial;if(D){const cx=W/2,cy=H*.62,R0=70;"," const D=null;if(D){const cx=W/2,cy=H*.62,R0=70;")
rep(" if(M.a6tension!=null){const w=220,x=W/2-w/2,y=74,t=clamp(M.a6tension/100,0,1);ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(x-4,y-4,w+8,18);ctx.fillStyle=t>.7?'#ff5a5a':t>.4?'#ffc93c':'#7cfc9a';ctx.fillRect(x,y,w*t,10);ctx.textAlign='center';ctx.font='600 12px Barlow, sans-serif';otext('TENSION AT THE TABLE',W/2,y+26,'#fff',3)}\n","")
rep("const tb33=low33?(cb33?cb33[1]-4:H-8):narrow&&TOUCH&&U3&&U3.b?Math.min(U3.b[1]-4,cb33&&cb33[1]>=H/2?cb33[1]-4:1e9):1e9;","const tb33=Math.min(HB33.q&&(narrow||low33)?HB33.q[1]-4:1e9,low33?(cb33?cb33[1]-4:H-8):narrow&&TOUCH&&U3&&U3.b?Math.min(U3.b[1]-4,cb33&&cb33[1]>=H/2?cb33[1]-4:1e9):1e9);")
rep("for(const r of[HB33.o,HB33.t,HB33.g,HB33.e,cb,U&&U.b,U&&U.j])if(r)R.push(r);","for(const r of[HB33.o,HB33.t,HB33.g,HB33.e,HB33.q,HB33.w&&GT-HB33.w[4]<.3?HB33.w:null,cb,U&&U.b,U&&U.j])if(r)R.push(r);")
rep("function callDraw(){const L=CALL.cur;if(!L||state!=='play'||TALK.on||CUT.on||mapOpen)return;","function callDraw(){const L=CALL.cur;if(!L||state!=='play'||TALK.on||CUT.on||mapOpen||M.a6dial&&TOUCH)return;")
# the bars of the side jobs
rep("S.bar=(txt,f,col)=>{const y=78,w=Math.min(220,W*.5);ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 14px Barlow, sans-serif';otext(txt,W/2,y,'#fff',4);\n ctx.fillStyle='rgba(0,0,0,.6)';rrect(ctx,W/2-w/2-2,y+12,w+4,12,6);ctx.fill();ctx.fillStyle=col;if(f>.02){rrect(ctx,W/2-w/2,y+14,w*clamp(f,0,1),8,4);ctx.fill()}};","S.bar=(txt,f,col)=>{HB33.b=[txt,f,col,GT]};")
# the train and the plane you took
rep(" const y0=TOUCH?(W<600?236:78):H-74;\n if(T&&!L.wire&&!(TOUCH&&big)){const w=Math.min(300,W*.62),x=W/2-w/2;"," const q33=HB33.p,y0=q33?q33.y:HB33.yb??H-74,cx33=q33?q33.cx:W/2;\n if(T&&!L.wire&&(q33||!TOUCH)){const w=q33?q33.w:Math.min(300,W*.62),x=cx33-w/2;")
rep("otext(Math.round(Math.abs(T.sp)*.42)+' km/h'+(T.sp<-2?' reverse':''),W/2,y0-4,'#fff',4);","otext(Math.round(Math.abs(T.sp)*.42)+' km/h'+(T.sp<-2?' reverse':''),cx33,y0-4,'#fff',4);")
rep(":'End of the line ahead',W/2,y0+15,'#ffe2a0',3);",":'End of the line ahead',cx33,y0+15,'#ffe2a0',3);")
rep("otext(t.ok?(TOUCH?'CAR':'E')+': hijack the train':P.car?'Match its speed to climb across':'Too fast to climb on',W/2,H-(TOUCH?(H<500?84:150):74),","otext(t.ok?(TOUCH?'CAR':'E')+': hijack the train':P.car?'Match its speed to climb across':'Too fast to climb on',TOUCH?HB33.m??W/2:W/2,TOUCH?lowY33(1-(H<500?84:150)/H,ctl33(),HB33.m??W/2,230):HB33.yb??H-74,")
rep("if(isP(c)&&c.hot31&&!WIRE31.on){const w=Math.min(300,W*.62),x=W/2-w/2,y0=TOUCH?(W<600?236:78):H-74,v=Math.abs(c.spd),up=c.alt>.02;","const q33=HB33.p;if(isP(c)&&c.hot31&&!WIRE31.on&&(q33||!TOUCH)){const cx33=q33?q33.cx:W/2,w=q33?q33.w:Math.min(300,W*.62),x=cx33-w/2,y0=q33?q33.y:HB33.yb??H-74,v=Math.abs(c.spd),up=c.alt>.02;")
rep("(up?' · '+Math.round(c.alt*9)*100+' m':''),W/2,y0-4,'#fff',4);","(up?' · '+Math.round(c.alt*9)*100+' m':''),cx33,y0-4,'#fff',4);")
rep("v<UP?'Take-off at '+Math.round(UP*.9)+' km/h':'',W/2,y0+15,","v<UP?'Take-off at '+Math.round(UP*.9)+' km/h':'',cx33,y0+15,")
rep("otext('CAR: hijack the plane',W/2,H-(H<500?84:150),'#ffc93c',4)","otext('CAR: hijack the plane',HB33.m??W/2,lowY33(1-(H<500?84:150)/H,ctl33(),HB33.m??W/2,200),'#ffc93c',4)")
# the warmth bar lay behind the stick and the buttons on a phone held upright, and other warnings are written above it now
rep("const w=170,x=W/2-w/2,y=H-96,lo=P.warm<.25,","const w=170,U3=TOUCH?ctl33():null,cx3=TOUCH?HB33.m??W/2:W/2,x=cx3-w/2,c3=cbox33(),y=TOUCH?U3&&U3.b&&x+w>U3.b[0]-6&&H-80>U3.b[1]?U3.b[1]-22:H-96:Math.min(H-96,c3&&c3[1]>H/2?c3[1]-22:1e9,pan33()?(HB33.yb??H-74)-42:1e9),lo=P.warm<.25,")
rep("(lo?'HYPOTHERMIA':'WARMTH'),W/2,y-3,lo?'#ff9f9f':'#d6ecff',3);","(lo?'HYPOTHERMIA':'WARMTH'),cx3,y-3,lo?'#ff9f9f':'#d6ecff',3);HB33.w=[x-4,y-20,x+w+4,y+12,GT];")
rep("return b&&cx+w/2>b[0]-6&&y+13>b[1]-4?b[1]-20:y};","let r=b&&cx+w/2>b[0]-6&&y+13>b[1]-4?b[1]-20:y;const q=HB33.w;if(q&&GT-q[4]<.3&&r+13>q[1]&&r-13<q[3])r=q[1]-16;return r};")
rep("if(by33>H-14||cb33&&cb33[1]<by33+18","const q=HB33.w;if(by33&&q&&GT-q[4]<.3&&by33+15>q[1]&&by33-15<q[3])by33=q[1]-18>=f?q[1]-18:0;if(by33>H-14||cb33&&cb33[1]<by33+18")
# the seaplane was called a Squirrel (a helicopter) on screen, and the airboat a jet boat
rep("const reach33=()=>","const vn33=c=>typeof A6!=='undefined'&&c===A6.sea||M.a6sea&&c===M.a6sea?'Seaplane':c.t==='jetboat'&&c.col==='#3a5a40'?'Airboat':TY[c.t].n;\nconst reach33=()=>")
rep("TY[P.car.t].n+'  '","vn33(P.car)+'  '",2)
rep("banner={t:TY[best.t].n","banner={t:vn33(best)")
rep("+TY[near.t].n","+vn33(near)")
# names, health bars and marks over people and vehicles lay slantwise in the cities with slanted streets
rep("if(p.boss)label(p.name,p.x,p.y-H*1.25,11,'#ffd166');if(p.shopkeep&&p.kname)label(p.kname,p.x,p.y-H-4,11,'#cfe3a0');if(p.npc&&!p.fred&&!p.guard&&!p.seated&&!p.shopkeep&&!p.torch)label('!',p.x,p.y-H-3,12,'#ffc93c');if(p.fred&&state==='play')label('FRED',p.x,p.y-H-1,8,'#ffb3c7')}};","if(p.boss||p.shopkeep||p.npc||p.fred)level33(p.x,p.y,()=>{if(p.boss)label(p.name,p.x,p.y-H*1.25,11,'#ffd166');if(p.shopkeep&&p.kname)label(p.kname,p.x,p.y-H-4,11,'#cfe3a0');if(p.npc&&!p.fred&&!p.guard&&!p.seated&&!p.shopkeep&&!p.torch)label('!',p.x,p.y-H-3,12,'#ffc93c');if(p.fred&&state==='play')label('FRED',p.x,p.y-H-1,8,'#ffb3c7')})}};")
rep("if(down){if(p.t>0)for(let i=0;i<3;i++){const a=GT*4+i*TAU/3;star(p.x+Math.cos(a)*8,p.y-14+Math.sin(a)*3,2.6,'#ffc93c',true)}return}","if(down){if(p.t>0)level33(p.x,p.y,()=>{for(let i=0;i<3;i++){const a=GT*4+i*TAU/3;star(p.x+Math.cos(a)*8,p.y-14+Math.sin(a)*3,2.6,'#ffc93c',true)}});return}")
rep("if(p.alarm>0&&!lie){ctx.save();ctx.translate(0,20-H-2);alarmMark(p);ctx.restore()}","if(p.alarm>0&&!lie)level33(p.x,p.y,()=>{ctx.save();ctx.translate(0,20-H-2);alarmMark(p);ctx.restore()})")
rep("hyp(p.x-P.x,p.y-P.y)<220)label(p.kname,p.x,p.y-26,9,'rgba(255,224,138,.85)')","hyp(p.x-P.x,p.y-P.y)<220)level33(p.x,p.y,()=>label(p.kname,p.x,p.y-26,9,'rgba(255,224,138,.85)'))")
rep("label('WOOF!',p.x,p.y-16-(1.1-p.bark)*10,10,'#ffe08a')","level33(p.x,p.y,()=>label('WOOF!',p.x,p.y-16-(1.1-p.bark)*10,10,'#ffe08a'))")
rep("const p=M.a4inf;ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(p.x-16,p.y-24,32,5);ctx.fillStyle=p.hp>50?'#7cfc9a':p.hp>25?'#ffc93c':'#ff5a5a';ctx.fillRect(p.x-16,p.y-24,32*clamp(p.hp/100,0,1),5)}","const p=M.a4inf;level33(p.x,p.y,()=>{ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(p.x-16,p.y-24,32,5);ctx.fillStyle=p.hp>50?'#7cfc9a':p.hp>25?'#ffc93c':'#ff5a5a';ctx.fillRect(p.x-16,p.y-24,32*clamp(p.hp/100,0,1),5)})}")
rep("ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(L.x-30,L.y-46,60,7);ctx.fillStyle=L.hp>L.max*.5?'#7cfc9a':L.hp>L.max*.25?'#ffc93c':'#ff5a5a';ctx.fillRect(L.x-30,L.y-46,60*clamp(L.hp/L.max,0,1),7);","level33(L.x,L.y,()=>{ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(L.x-30,L.y-46,60,7);ctx.fillStyle=L.hp>L.max*.5?'#7cfc9a':L.hp>L.max*.25?'#ffc93c':'#ff5a5a';ctx.fillRect(L.x-30,L.y-46,60*clamp(L.hp/L.max,0,1),7)});")
rep("label('LAMP ROOM',L.x,L.y-56,10,'#fff6c8')","level33(L.x,L.y,()=>label('LAMP ROOM',L.x,L.y-56,10,'#fff6c8'))")
rep("label(ok?'AMMO':'AMMO '+Math.ceil(M.a5ct)+'s',c.x,c.y-20,9,ok?'#7cfc9a':'#bbb')","level33(c.x,c.y,()=>label(ok?'AMMO':'AMMO '+Math.ceil(M.a5ct)+'s',c.x,c.y-20,9,ok?'#7cfc9a':'#bbb'))")
rep("label('FERRY',q.x,q.y-42,11,'#9fd0ff')","level33(q.x,q.y,()=>label('FERRY',q.x,q.y-42,11,'#9fd0ff'))")
rep("ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(T.x-26,T.y-26,52,6);ctx.fillStyle=T.hp>T.max*.5?'#7cfc9a':T.hp>T.max*.25?'#ffc93c':'#ff5a5a';ctx.fillRect(T.x-26,T.y-26,52*clamp(T.hp/T.max,0,1),6);label('DRIVES',T.x,T.y-32,9,'#9fd0ff')}","level33(T.x,T.y,()=>{ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(T.x-26,T.y-26,52,6);ctx.fillStyle=T.hp>T.max*.5?'#7cfc9a':T.hp>T.max*.25?'#ffc93c':'#ff5a5a';ctx.fillRect(T.x-26,T.y-26,52*clamp(T.hp/T.max,0,1),6);label('DRIVES',T.x,T.y-32,9,'#9fd0ff')})}")
rep("label('CHECKPOINT',cp.x,cp.y-60,10,'#ff8a7a')","level33(cp.x,cp.y,()=>label('CHECKPOINT',cp.x,cp.y-60,10,'#ff8a7a'))")
rep("label('SEAPLANE',A6.sea.x,A6.sea.y-34,10,'#9fd0ff')","level33(A6.sea.x,A6.sea.y,()=>label('SEAPLANE',A6.sea.x,A6.sea.y-34,10,'#9fd0ff'))")
rep("label('AIRBOAT',A6.boat.x,A6.boat.y-26,10,'#7cfc9a')","level33(A6.boat.x,A6.boat.y,()=>label('AIRBOAT',A6.boat.x,A6.boat.y-26,10,'#7cfc9a'))")
rep("label(p.kname||p.name||'',p.x,p.y-30,10,'rgba(255,224,138,'+a.toFixed(2)+')')}label('DEZ',P.x,P.y-30,10,'rgba(255,201,60,'+a.toFixed(2)+')')}}","level33(p.x,p.y,()=>label(p.kname||p.name||'',p.x,p.y-30,10,'rgba(255,224,138,'+a.toFixed(2)+')'))}level33(P.x,P.y,()=>label('DEZ',P.x,P.y-30,10,'rgba(255,201,60,'+a.toFixed(2)+')'))}}")
rep("label(c.ally,c.x,c.y-40,10,'#7cfc9a')","level33(c.x,c.y,()=>label(c.ally,c.x,c.y-40,10,'#7cfc9a'))")
rep("label('CONVOY',c.x,c.y-40,10,'#ffc93c')","level33(c.x,c.y,()=>label('CONVOY',c.x,c.y-40,10,'#ffc93c'))")
rep("{label('DOLLY',D.x,D.y-36,10,'#ff5a7a');ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(D.x-24,D.y-28,48,5);ctx.fillStyle='#ff5a7a';ctx.fillRect(D.x-24,D.y-28,48*clamp(D.hp/D.max,0,1),5)}","level33(D.x,D.y,()=>{label('DOLLY',D.x,D.y-36,10,'#ff5a7a');ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(D.x-24,D.y-28,48,5);ctx.fillStyle='#ff5a7a';ctx.fillRect(D.x-24,D.y-28,48*clamp(D.hp/D.max,0,1),5)})")
rep("ctx.fillStyle='#1d1b22';ctx.fillRect(b.x-30,b.y-38,60,7);ctx.fillStyle=f>.5?'#7cfc9a':f>.25?'#ffc93c':'#ff5a36';ctx.fillRect(b.x-29,b.y-37,58*f,5);label('BAR',b.x,b.y-48,11,'#ffd8a0')}","level33(b.x,b.y,()=>{ctx.fillStyle='#1d1b22';ctx.fillRect(b.x-30,b.y-38,60,7);ctx.fillStyle=f>.5?'#7cfc9a':f>.25?'#ffc93c':'#ff5a36';ctx.fillRect(b.x-29,b.y-37,58*f,5);label('BAR',b.x,b.y-48,11,'#ffd8a0')})}")
rep("label('WARM GEAR',c.x,c.y-40,11,'#9fd8ff')","level33(c.x,c.y,()=>label('WARM GEAR',c.x,c.y-40,11,'#9fd8ff'))")
rep("label('SAFE',S.x,S.y-30,10,'#f2c12e')","level33(S.x,S.y,()=>label('SAFE',S.x,S.y-30,10,'#f2c12e'))")
# the bar of a train you are breaking belongs under the job like the other bars
rep("if(sh){ctx.font='600 14px Barlow, sans-serif';otext('Train '+Math.ceil(100*sh.hp/sh.max)+'%',W/2,TOUCH?84:80,'#fff',4);bar(W/2-90,TOUCH?94:90,180,sh.hp/sh.max,'#ff8a2b')}","if(sh)HB33.b=['Train '+Math.ceil(100*sh.hp/sh.max)+'%',sh.hp/sh.max,'#ff8a2b',GT];")
rep(" if(down&&p.t>0){for(let k=0;k<3;k++){const a=GT*4+k*TAU/3;star(Math.cos(a)*8,-14+Math.sin(a)*3,2.6,'#ffc93c',true)}}\n ctx.restore();"," if(down&&p.t>0)level33(0,0,()=>{for(let k=0;k<3;k++){const a=GT*4+k*TAU/3;star(Math.cos(a)*8,-14+Math.sin(a)*3,2.6,'#ffc93c',true)}});\n ctx.restore();",2)
rep(" if(!down&&p.alarm>0&&typeof alarmMark==='function')alarmMark(p);\n if(down)return;\n if(p.boss){label(p.name,p.x,p.y-26,11,'#ffd166')}if(p.shopkeep&&p.kname)label(p.kname,p.x,p.y-24,11,'#cfe3a0');\n if(p.npc&&!p.fred&&!p.guard&&!p.seated&&!p.shopkeep&&!p.torch){label('!',p.x,p.y-22,12,'#ffc93c')}if(p.fred&&state==='play'){label('FRED',p.x,p.y-20,8,'#ffb3c7')}};\n})();"," if(!down&&p.alarm>0&&typeof alarmMark==='function')level33(p.x,p.y,()=>alarmMark(p));\n if(down)return;\n if(p.boss||p.shopkeep||p.npc||p.fred)level33(p.x,p.y,()=>{if(p.boss)label(p.name,p.x,p.y-26,11,'#ffd166');if(p.shopkeep&&p.kname)label(p.kname,p.x,p.y-24,11,'#cfe3a0');\n if(p.npc&&!p.fred&&!p.guard&&!p.seated&&!p.shopkeep&&!p.torch)label('!',p.x,p.y-22,12,'#ffc93c');if(p.fred&&state==='play')label('FRED',p.x,p.y-20,8,'#ffb3c7')})};\n})();")
rep("function alarmMark(p){const a=clamp(p.alarm,0,1),pop=1+Math.max(0,a-.8)*2.5;ctx.save();","function alarmMark(p){level33(p.x,p.y,()=>alarmMark0(p))}\nfunction alarmMark0(p){const a=clamp(p.alarm,0,1),pop=1+Math.max(0,a-.8)*2.5;ctx.save();")
# the forecast window did not fit a phone: two of the four choices were out of sight
rep("@media(max-width:430px){#wx32 .g{grid-template-columns:1fr}#wx32 .o{min-height:60px}}'","@media(max-width:430px){#wx32 .g{grid-template-columns:1fr}#wx32 .o{min-height:60px}}@media(max-width:430px) and (max-height:760px){#wx32 .b{padding:10px 14px}#wx32 canvas.rd{width:auto;max-width:100%;height:17vh;margin-left:auto;margin-right:auto}#wx32 .g{gap:8px}#wx32 .o{padding:6px 10px;min-height:56px!important}}@media(max-height:420px) and (min-width:540px){#wx32 .b{width:min(760px,96vw);display:grid;grid-template-columns:minmax(0,40%) 1fr;column-gap:12px;align-content:start}#wx32 .h{grid-column:1/-1;margin-bottom:8px}#wx32 canvas.rd{grid-column:1;grid-row:2;width:100%;height:auto;margin:0;align-self:start;box-sizing:border-box}#wx32 .g{grid-column:2;grid-row:2/span 2;grid-template-columns:1fr;gap:7px}#wx32 .o{min-height:54px!important;padding:4px 10px}#wx32 p{grid-column:1;grid-row:3;margin:0}}'")
# the list of controls was missing half of the phone's buttons, and three keys
rep("      <kbd>Stick</kbd><span>Walk, or point where you want to go</span>\n      <kbd>CAR</kbd><span>Get in or out, talk, enter shops</span>\n      <kbd>FIRE</kbd><span>Shoot, on foot or from a vehicle</span>\n      <kbd>NOS</kbd><span>Nitro boost</span>\n      <kbd>GUN</kbd><span>Switch weapon</span>\n      <kbd>DOG</kbd><span>Send Rusty at the nearest enemy</span>\n      <kbd>MAP</kbd><span>Fire Coast map and GPS</span>","      <kbd>Stick</kbd><span>Walk, swim, or drive a hijacked train</span>\n      <kbd>Arrows</kbd><span>Gas, brake and steer when you drive, sail or fly</span>\n      <kbd>CAR</kbd><span>Get in or out, talk, enter shops</span>\n      <kbd>FIRE</kbd><span>Shoot, on foot or from a vehicle. It aims at the nearest enemy</span>\n      <kbd>RUN</kbd><span>Sprint on foot</span>\n      <kbd>NOS</kbd><span>Nitro when driving</span>\n      <kbd>DRIFT</kbd><span>Handbrake</span>\n      <kbd>GUN</kbd><span>Switch weapon</span>\n      <kbd>DOG</kbd><span>Send Rusty at the nearest enemy</span>\n      <kbd>MAP</kbd><span>Fire Coast map. Tap a spot or a place name to set the GPS</span>\n      <kbd>RADIO</kbd><span>Tilly's trick: drop a wanted star, once she has given it to you</span>\n      <kbd>CALL</kbd><span>Animal call when you hunt. Hold it to change calls</span>\n      <kbd>II</kbd><span>Pause</span>\n      <kbd>Monty</kbd><span>Tap him to swap between Dez and Monty</span>")
rep("      <kbd>R</kbd><span>Hold to highlight gang members in red</span>\n      <kbd>P</kbd><span>Pause &nbsp; <kbd>N</kbd>","      <kbd>R</kbd><span>Reload. Hold to highlight gang members in red</span>\n      <kbd>Y</kbd><span>Swap between Dez and Monty, once he is free</span>\n      <kbd>T</kbd><span>Tilly's radio trick: drop a wanted star</span>\n      <kbd>Z</kbd><span>Animal call when you hunt. <kbd>Shift</kbd> + <kbd>Z</kbd> changes calls</span>\n      <kbd>P</kbd><span>Pause &nbsp; <kbd>N</kbd>")
# on a phone held sideways the title was taller than the screen: the word GANGHEAT stood above the top edge, and the loading bar was hidden
rep("@media (max-height:440px){#title.new32 .foot{display:none}}","@media (max-height:480px) and (min-width:500px){div#title .side{justify-content:center;width:min(640px,100%);padding:8px clamp(22px,5vw,72px) 34px;gap:7px}div#title .kick{font-size:11px}div#title .logo .l1{font-size:clamp(46px,16vh,70px)}div#title .logo .l2{font-size:clamp(18px,6vh,27px);margin-top:9px}div#title .sub{font-size:13.5px;line-height:1.4;max-width:50ch}div#title .mm{gap:0;margin-top:0}div#title .mm button{flex-direction:row;align-items:baseline;gap:14px;padding:clamp(4px,1.4vh,8px) 16px clamp(4px,1.4vh,8px) 44px}div#title .mm button b{font-size:clamp(22px,6.6vh,29px)}div#title .mm button small{font-size:11px}div#title .foot{padding:8px clamp(22px,5vw,72px)}}@media (max-height:300px){div#title.new32 .foot,div#title .sub{display:none}}")
rep("@media (max-height:300px){div#title.new32 .foot,div#title .sub{display:none}}","@media (max-height:300px){div#title.new32 .foot,div#title .sub{display:none}}div#title .mm button.pri:hover b,div#title .mm button.pri:focus b{color:#160e0a}")
# the TALK sign and the "break in" lines stood beside the person in a slanted city, now that the names are upright: straight above
rep("const x=(p.x*WMX.a+WMX.e)/DPR,y=(p.y*WMX.a+WMX.f)/DPR-30-(p.pal32?16:0)+Math.sin(GT*3)*1.5;ctx.save();TURN33.up(x,y);","const x=(p.x*WMX.a+WMX.e)/DPR,y0=(p.y*WMX.a+WMX.f)/DPR,y=y0-30-(p.pal32?16:0)+Math.sin(GT*3)*1.5;ctx.save();TURN33.up(x,y0);")
rep("const r=TURN33.a?TURN33.R(x,y):[x,y];T32.box=","const r=TURN33.a?TURN33.R(x,y0):[x,y0];r[1]+=y-y0;T32.box=")
rep("otext(t,X(P.x),Y(P.y)-34,'#ffe6a3',4)","otext(t,X(P.x)-34*TURN33.s,Y(P.y)-34*TURN33.c,'#ffe6a3',4)",2)
rep("otext(t,X(P.x),Y(P.y)-34,k==='shut'?","otext(t,X(P.x)-34*TURN33.s,Y(P.y)-34*TURN33.c,k==='shut'?")
# things on the footpath and cars: a parked car never stands on a parasol or a bench, and one that drives in sends it flying;
# people walk under the parasols; the doors and spots of the story stay clear (a new game began with the ute on top of a parasol)
rep("L._k32=k;\n","L._k32=k;k.r=[X,Y,w,h];\n")
rep("k.I.push({n:n+ri(v),x,y,a,k:kk})};","k.I.push({n:n+ri(v),b:n,x,y,a,k:kk})};")
rep(""" for(const o of LAMPS29.all)if(o.x>x-20&&o.x<x+w+20&&o.y>y-20&&o.y<y+h+20)out.push([o.x-7,o.y-7,14,14]);
""",""" for(const o of LAMPS29.all)if(o.x>x-20&&o.x<x+w+20&&o.y>y-20&&o.y<y+h+20)out.push([o.x-7,o.y-7,14,14]);
 for(const q of story33())if(q[0]>x-60&&q[0]<x+w+60&&q[1]>y-60&&q[1]<y+h+60)out.push([q[0]-q[2],q[1]-q[3],q[2]*2,q[3]*2]);
""")
rep("/* ---------- what is in the way on a block ---------- */","""/* where the story puts people and cars: the door of everyone who hands out a job (you start a new game at one), and the cars that wait outside */
let ST33=null;const story33=()=>{if(ST33)return ST33;const o=[];try{for(const m of MIS){const g=giverPt(m);if(g)o.push([g.x,g.y+20,28,46])}
 for(const C of CITIES){const s=C.sp||{};if(s.ally){const p=lp(s.ally,60,50);o.push([p.x,p.y,34,34])}if(s.police)for(const u of[100,180]){const p=lp(s.police,u,60);o.push([p.x,p.y,34,34])}for(const l of C.acts||[])if(l.sp==='bikes'){const p=lp(l,LOT/2,24);o.push([p.x,p.y,24,24])}}}catch(e){oops('story',e)}return ST33=o};
/* ---------- what is in the way on a block ---------- */""")
rep("function props(){const z=cam.z||1;","""/* a car on the footpath: whatever stands there is knocked away, or was never there if the car is parked on the spot. A block that has been out of sight for a while is tidy again */
const SOFT33=/^(tuft|grass|wild|bush|fern|rug|pitl|peb|sand|pool2|veg|bath)$/,TIN33=/^(bin|hydrant|post|meter|power|papers|phone|stop|skip|vend|ac|bikes|bbq|shelter|merry|swing|slide|letter)$/,fly33=[],rnd=(a,b)=>a+Math.random()*(b-a);
function topple33(o,c,v){o.gone=GT||1;if(v<14)return;if(fly33.length>24)fly33.shift();fly33.push({o,t0:GT,vx:c.vx*.42+rnd(-22,22),vy:c.vy*.42+rnd(-22,22),s:rnd(-5,5)});const tin=TIN33.test(o.b);
 for(let i=0;i<5;i++)part(o.x,o.y,c.vx*.25+rnd(-90,90),c.vy*.25+rnd(-90,90),rnd(.2,.5),tin?2:rnd(5,8),tin?'#ffe2a0':'#b9b4a8',tin?'spark':'dust');sfx('crash',vol(o.x,o.y)*.4*Math.min(1,v/160));if(c===P.car)shake=Math.max(shake,Math.min(3,v*.012))}
function clear33(KB){for(const k of KB){if(k.vt===undefined||GT-k.vt>25||GT<k.vt)for(const o of k.I)o.gone=0;k.vt=GT}
 for(const c of cars){if(c.x<vx0-60||c.x>vx1+60||c.y<vy0-60||c.y>vy1+60)continue;const T=TY[c.t];if(!T||T.boat||T.fly&&(c.alt||0)>.05||c.air>0||c.on32||c.sink!==undefined)continue;const fx=Math.cos(c.a),fy=Math.sin(c.a),hl=(c.l||44)/2,hw=(c.w||22)/2,v=hyp(c.vx||0,c.vy||0);
  for(const k of KB){const q=k.r;if(!q||c.x<q[0]-30||c.x>q[0]+q[2]+30||c.y<q[1]-30||c.y>q[1]+q[3]+30)continue;
   for(const o of k.I){if(o.gone||!o.b||SOFT33.test(o.b))continue;const dx=o.x-c.x,dy=o.y-c.y;if(dx>70||dx<-70||dy>70||dy<-70)continue;const p=LK.props[o.b],s=o.k||1,r=Math.min(p[0],p[1])*.3*s,m=Math.max(0,Math.max(p[0],p[1])*.42*s-r),w=p[0]>=p[1],a=o.a||0,ca=w?Math.cos(a):-Math.sin(a),sa=w?Math.sin(a):Math.cos(a);
    for(const t of m>2?[0,-1,1]:[0]){const x=dx+ca*m*t,y=dy+sa*m*t;if(Math.abs(x*fx+y*fy)<hl+r&&Math.abs(-x*fy+y*fx)<hw+r){topple33(o,c,v);break}}}}}}
/* the cafe tables with parasols: people go under them, and you can see yourself through the cloth */
let TB33=[],TL33=-1;function shade33(KB){const Q=sheet(),me=!P.car&&P.alive,one=(o,x,y)=>{if(x<vx0-20||x>vx1+20||y<vy0-20||y>vy1+20)return;const r=16*(o.k||1),mine=me&&hyp(P.x-x,P.y-y)<r;if(!mine&&!peds.some(p=>!p.rm&&!p.inCar&&Math.abs(p.x-x)<r&&Math.abs(p.y-y)<r&&p.st!=='down'))return;ctx.save();if(mine)ctx.globalAlpha*=.5;stamp(ctx,Q,o,x,y);ctx.restore()};
 for(const k of KB)for(const o of k.I)if(o.b==='cafe'&&!o.gone)one(o,o.x,o.y);
 if(TL33!==decor.length){TL33=decor.length;TB33=decor.filter(d=>d.t==='tables')}for(const d of TB33)if(!d.gone&&d.x>vx0-130&&d.x<vx1+130&&d.y>vy0-40&&d.y<vy1+40)for(let k=-2;k<=2;k++)one({n:'cafe'+((k+4)%4),k:.98},d.x+k*40,d.y)}
function props(){const z=cam.z||1;""")
rep(" for(const k of blocksIn())for(const o of k.I){if(o.x<vx0-26||"," const KB=blocksIn();clear33(KB);for(const k of KB)for(const o of k.I){if(o.gone||o.x<vx0-26||")
rep(" if(z<.42||typeof P!=='undefined'&&P.room)return;const CS=SC2.CS,",""" for(let i=fly33.length;i--;){const f=fly33[i],t=(GT-f.t0)/.8;if(t>=1||t<0){fly33.splice(i,1);continue}const e=t*(1-t*.45);c.save();c.globalAlpha*=1-t*t;stamp(c,Q,{n:f.o.n,a:(f.o.a||0)+f.s*t+.001,k:(f.o.k||1)*(1+Math.sin(t*PI)*.25)},f.o.x+f.vx*e,f.o.y+f.vy*e);c.restore()}
 if(z<.42||typeof P!=='undefined'&&P.room)return;const CS=SC2.CS,""")
rep("K.S=LK.look;const me=P.car||P;for(const k of blocksIn())for(const t of k.T){","K.S=LK.look;const me=P.car||P,KB=blocksIn();shade33(KB);for(const k of KB)for(const t of k.T){")
# the row of cafe tables in front of a shop stands on the block like everything else: the door and the parked car stay clear, and a car can knock them over
rep("const out=[],i0=Math.floor((x-20)/RC),","const out=[],tabs=[],i0=Math.floor((x-20)/RC),")
rep("sn.add(d);\n  if(d.t==='path')","sn.add(d);if(d.t==='tables'&&d.x>x&&d.x<x+w&&d.y>y&&d.y<y+h)tabs.push(d);\n  if(d.t==='path')")
rep(" return{occ:out,bs}}"," return{occ:out,bs,tabs}}")
rep("L._k32=k;k.r=[X,Y,w,h];\n","""L._k32=k;k.r=[X,Y,w,h];
 for(const d of A.tabs){d.b33=1;for(let q=-2;q<=2;q++){const x=d.x+q*40;if(!story33().some(s=>Math.abs(s[0]-x)<s[2]+10&&Math.abs(s[1]-d.y)<s[3]+10))k.I.push({n:'cafe'+((q+4)%4),b:'cafe',x,y:d.y,a:0,k:.98})}}
""")
rep("drawDecor=function(d){const f=LK.on&&DP[d.t];","drawDecor=function(d){if(d.b33&&LK.on)return;const f=LK.on&&DP[d.t];")
rep("for(const d of TB33)if(!d.gone&&","for(const d of TB33)if(!d.gone&&!d.b33&&")
# phone aim help: the smugglers' boats, getaway cars and convoy trucks count as targets, a car that waits for you does not, and the police come after everybody the mission is about
rep("function aim33(x,y,a,cone,r,list){","""const foe33=c=>{if(c===P.car||c.dead||c.wreck||c.rm||c===M.tail||c===M.ref||c.courier&&TY[c.t].boat)return false;return!!(c.chase||c.hostile||c.mis&&/^(gang|kess|iron)$/.test(c.driver||'')||M.refs&&M.refs.includes(c)&&(c.toll!==undefined||c.cv&&!c.cv.stop)||M.a6foes&&M.a6foes.includes(c))};
function aim33(x,y,a,cone,r,list){""")
rep(" t=(q,v)=>{const dx=q.x-x,"," t=(q,v,w)=>{const dx=q.x-x,")
rep("const s=d*(1+o*.8);if(s<bd","const s=d*(1+o*.8)*(w||1);if(s<bd")
rep("else{for(const p of peds)if(sicFoe(p))t(p,1);for(const c of cars)if(c!==P.car&&!c.dead&&!c.wreck&&(c.chase||c.hostile||M.refs&&M.refs.includes(c)||M.a6foes&&M.a6foes.includes(c)))t(c,1)}","else{for(const p of peds)if(sicFoe(p))t(p,1,p.cop?2.6:1);for(const c of cars)if(foe33(c))t(c,1,c.driver==='cop'||c.chase?2.6:1)}")
# the test bot walks into the casino and out of it through the door
rep(" if(window.PLACES32){const q=PLACES32.way(P,w);if(q)w=q}let ta="," if(window.PLACES32){const q=PLACES32.way(P,w);if(q)w=q}if(CAS.R){const F=floorPt(),I=q=>Math.abs(q.x-F.x)<F.w/2+26&&q.y>F.y-F.h/2-26&&q.y<F.y+F.h/2+30,a=I(P),b=I(w),yo=F.y+F.h/2+58,yi=F.y+F.h/2-18,al=Math.abs(P.x-F.x)<20;if(a!==b)w=b?{x:F.x,y:al&&P.y>yi&&P.y<yo+30?yi:yo}:{x:F.x,y:al&&P.y>yi-40?yo:yi}}let ta=")
# the test bot walks round parked cars too, its own included (it left the car in the casino doorway and then pushed against it)
rep(" let best=null,bc=1e9;for(const off of[0,.35,-.35,.7,-.7,1.05,-1.05,1.45,-1.45,1.9,-1.9,2.5,-2.5,PI]){"," const CB=cars.filter(c=>c!==goal&&c!==M.ref&&!c.rm&&!TY[c.t].boat&&!((c.alt||0)>.05)&&Math.abs(c.x-P.x)<100&&Math.abs(c.y-P.y)<100&&hyp(c.x-goal.x,c.y-goal.y)>c.l/2+36),inC=(x,y,m)=>CB.some(c=>{const X=x-c.x,Y=y-c.y,u=Math.cos(c.a),v=Math.sin(c.a);return Math.abs(X*u+Y*v)<c.l/2+m&&Math.abs(-X*v+Y*u)<c.w/2+m}),onC=CB.length&&inC(P.x,P.y,9);\n let best=null,bc=1e9;for(const off of[0,.35,-.35,.7,-.7,1.05,-1.05,1.45,-1.45,1.9,-1.9,2.5,-2.5,PI]){")
rep("  if(blockedAt(x1,y1,o))continue;let cost=Math.abs(off)*12;if(d>42&&blockedAt(P.x+Math.cos(a)*34,P.y+Math.sin(a)*34,o))cost+=25;","  if(blockedAt(x1,y1,o)||CB.length&&(onC?inC(x1,y1,6):inC(x1,y1,9)))continue;let cost=Math.abs(off)*12;if(d>42&&(blockedAt(P.x+Math.cos(a)*34,P.y+Math.sin(a)*34,o)||CB.length&&inC(P.x+Math.cos(a)*34,P.y+Math.sin(a)*34,8)))cost+=25;")
# the test bot gets out of the car before it goes into the casino with the bugs
rep("function wiretap(s,I){","function wiretap(s,I){if(P.car){wantFoot();return}")
# the parked car at Ray's in Brightwater stood under the roof of the left wing: into the yard with it
rep("const A=C.sp.ally;if(A){const p=lp(A,60,50);","const A=C.sp.ally;if(A){const p=lp(A,C===BW?100:60,50);")
rep("if(s.ally){const p=lp(s.ally,60,50);","if(s.ally){const p=lp(s.ally,C===BW?100:60,50);")
# older iPhones and iPads (before iOS 16) and old Firefox have no roundRect at all, also not on Path2D (square glasses, hands): real round corners for them
rep("if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h)};",
"for(const C of[window.CanvasRenderingContext2D,window.OffscreenCanvasRenderingContext2D,window.Path2D])if(C&&!C.prototype.roundRect)C.prototype.roundRect=function(x,y,w,h,r){r=Array.isArray(r)?+r[0]||0:+r||0;if(w<0){x+=w;w=-w}if(h<0){y+=h;h=-h}r=Math.max(0,Math.min(r,w/2,h/2));this.moveTo(x+r,y);this.lineTo(x+w-r,y);this.arcTo(x+w,y,x+w,y+r,r);this.lineTo(x+w,y+h-r);this.arcTo(x+w,y+h,x+w-r,y+h,r);this.lineTo(x+r,y+h);this.arcTo(x,y+h,x,y+h-r,r);this.lineTo(x,y+r);this.arcTo(x,y,x+r,y,r);this.closePath()};")
# mission people never start inside a wall (the cities have more buildings now): the nearest free spot instead. The torchers walk in a straight line, so they come from a side where nothing stands in the way
rep("function xTrack(p){(M.xp=M.xp||[]).push(p);return p}",
"function free33(x,y,m,far){m=m||7;const ok=(a,b)=>onGround(a,b)&&!isVoid(a,b)&&!hitWorld(a,b,m);if(ok(x,y))return{x,y};for(let r=12;r<(far||420);r+=12)for(let k=0,n=Math.max(8,Math.round(r/9));k<n;k++){const a=k/n*TAU,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(ok(px,py))return{x:px,y:py}}return{x,y}}\n"
"function shove33(q,a,d){let x=q.x,y=q.y;for(let k=0;k<d;k+=8){const u=x+Math.cos(a)*8,v=y+Math.sin(a)*8;if(hitWorld(u,v,7)||inWaterAt(u,v)&&!inWaterAt(x,y))break;x=u;y=v}q.x=x;q.y=y}\n"
"function way33(c,r,end){let best=null,bn=1e9;const a0=R(0,TAU);for(let k=0;k<36;k++){const a=a0+k*2.39996,q=free33(c.x+Math.cos(a)*r,c.y+Math.sin(a)*r,8,120),D=hyp(q.x-c.x,q.y-c.y);let n=D<r*.6?9:0;for(let d=end||60;d<D;d+=10)if(hitWorld(c.x+(q.x-c.x)*d/D,c.y+(q.y-c.y)*d/D,6))n++;if(!n)return q;if(n<bn){bn=n;best=q}}return best}\n"
"function xTrack(p){if(p&&p.st&&!p.room&&!P.room&&!p.on32){const w=hitWorld(p.x,p.y,5);if(w&&w.p>3){const q=free33(p.x,p.y);p.x=q.x;p.y=q.y}}(M.xp=M.xp||[]).push(p);return p}")
rep("s.tsp=R(16,21);const a=R(0,TAU),q=nearestLand(rh.x+Math.cos(a)*520,rh.y+Math.sin(a)*520,200);","s.tsp=R(16,21);const q=way33(rh,520);")
# somebody pushed back when you go down stops at a wall and at the water
rep("if(q.st!=='down'&&!q.rm){const a=Math.atan2(q.y-P.y,q.x-P.x);q.x+=Math.cos(a)*80;q.y+=Math.sin(a)*80}","if(q.st!=='down'&&!q.rm)shove33(q,Math.atan2(q.y-P.y,q.x-P.x),80)")
rep("if(q.st!=='down'&&!q.rm&&q.gang){const a=Math.atan2(q.y-P.y,q.x-P.x);q.x+=Math.cos(a)*60;q.y+=Math.sin(a)*60}","if(q.st!=='down'&&!q.rm&&q.gang)shove33(q,Math.atan2(q.y-P.y,q.x-P.x),60)")
# a boat's crew far from any shore: overboard with a splash (they stood on the water)
rep("else{p.st='flee';p.t=R(3,5);p.fx=P.x;p.fy=P.y}return p}\nfunction splash(","else{p.st='flee';p.t=R(3,5);p.fx=P.x;p.fy=P.y}if(inWaterAt(p.x,p.y)){splash(p.x,p.y,12);p.rm=true}return p}\nfunction splash(")
rep("{const q=nearestLand(c.x,c.y,800);mkPed(q.x,q.y,{st:'flee',t:4,fx:c.x,fy:c.y,cop:c.driver==='cop'});c.driver=null}","{const q=nearestLand(c.x,c.y,800);if(inWaterAt(q.x,q.y))splash(c.x+9,c.y+9,10);else mkPed(q.x,q.y,{st:'flee',t:4,fx:c.x,fy:c.y,cop:c.driver==='cop'});c.driver=null}")
# the parked buggy at Sunshine Coast touched the wall of the surf shop
rep("const c=mkCar('buggy',s.x,s.y,R(0,TAU),null);c.keep=true;c.parked=true}}","const z=free33(s.x,s.y,22,240),c=mkCar('buggy',z.x,z.y,R(0,TAU),null);c.keep=true;c.parked=true}}")
# somebody you talk to never stands in the sea or in a wall (Mack at the Cape Wren Light stood in the water beside the path)
rep("if(s.npc)M.npc=mkPed(s.nx??s.x,s.ny??s.y,{st:'idle',npc:true,keep:true,...(s.look||{})})}","if(s.npc){const z=stand33(s.nx??s.x,s.ny??s.y);M.npc=mkPed(z.x,z.y,{st:'idle',npc:true,keep:true,...(s.look||{})})}}")
rep("function shove33(q,a,d){","function stand33(x,y){const deck=(a,b)=>onGround(a,b)&&!isVoid(a,b)||FERRY32W!==null&&FERRY32W(a,b),round=(a,b,m,f)=>{for(let k=0;k<8;k++)if(!f(a+Math.cos(k*PI/4)*m,b+Math.sin(k*PI/4)*m))return false;return true};if(P.room||!inWaterAt(x,y)&&!isVoid(x,y)&&!hitWorld(x,y,7)&&round(x,y,6,(a,b)=>!inWaterAt(a,b)))return{x,y};for(let r=10;r<170;r+=10)for(let k=0,n=Math.max(10,Math.round(r/5));k<n;k++){const a=k/n*TAU,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r;if(deck(u,v)&&!hitWorld(u,v,7)&&round(u,v,14,deck)&&hyp(u-P.x,v-P.y)>24&&los(P.x,P.y,u,v))return{x:u,y:v}}return{x,y}}\nfunction shove33(q,a,d){")
# torch guards and guard dogs that cannot get to the end of their round (a rack or a wall in the way) turn back; dogs walk where nothing stands, not through the barrels
rep(" const t=p.wp[p.wi],d=hyp(t.x-p.x,t.y-p.y);if(d<10){p.wi^=1;p.pause=R(1.2,2.6);return}\n"," const t=p.wp[p.wi],d=hyp(t.x-p.x,t.y-p.y);if(d<10||held33(p,d,dt)){p.wi^=1;p.pause=R(1.2,2.6);p.sd=1e9;return}\n")
rep("function patrolUpd(p,dt){","function held33(p,d,dt){if(!(d>(p.sd===undefined?1e9:p.sd)-3)){p.sd=d;p.sT=0;return false}return(p.sT=(p.sT||0)+dt)>1.2}\nfunction line33(x0,x1,y){for(let d=0;d<=96;d+=6)for(const s of[1,-1]){let ok=true;for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x+=8)if(hitWorld(x,y+d*s,9)){ok=false;break}if(ok)return y+d*s}return y}\nfunction patrolUpd(p,dt){")
rep("const t=p.wp[p.wi],d=hyp(t.x-p.x,t.y-p.y);if(d<8){p.wi^=1;p.pause=R(1.6,3);return}","const t=p.wp[p.wi],d=hyp(t.x-p.x,t.y-p.y);if(d<8||held33(p,d,dt)){p.wi^=1;p.pause=R(1.6,3);p.sd=1e9;return}")
rep("p.x+=p.vx*dt;p.y+=p.vy*dt;p.ph=(p.ph||0)+44*dt*.16}\n/* Tilly's camping store","p.x+=p.vx*dt;p.y+=p.vy*dt;p.ph=(p.ph||0)+44*dt*.16;const h=hitWorld(p.x,p.y,6);if(h){p.x+=h.nx*h.p;p.y+=h.ny*h.p}}\n/* Tilly's camping store")
rep("[[F.x-20,F.x+40],[F.x+40,F.x+F.w/2-30]]][i][k],A={x:LN[0],y},B={x:LN[1],y};","[[F.x-20,F.x+40],[F.x+40,F.x+F.w/2-30]]][i][k],y3=line33(LN[0],LN[1],y),A={x:LN[0],y:y3},B={x:LN[1],y:y3};")
# the snow pass: a warning first when you leave the road, and four seconds to get back (it failed after two without a word); three times as long while a police car is pushing you
rep("M.a4off=(M.a4off||0)+dt;if(M.a4off>2.2){M.a4off=0;return failMission('You slid off the road')}}else M.a4off=0}","if(!M.a4off){toast('Off the road! Get back on it, quick','#ff8a7a');sfx('blip')}M.a4off=(M.a4off||0)+dt*(cars.some(c=>c.chase&&!c.dead&&c!==P.car&&hyp(c.x-P.x,c.y-P.y)<85)?.33:1);if(M.a4off>4){M.a4off=0;return failMission('You slid off the road')}}else M.a4off=0}")
# guests stroll round the casino floor, not through the roulette tables and the slot machines
rep("if(d<8){p.pause=R(1.5,5.5);p.tx=F.x+R(-F.w/2+16,F.w/2-16);p.ty=F.y+R(-F.h/2+40,F.h/2-16);return}","if(d<8){p.pause=R(1.5,5.5);{const w=hitWorld(p.x,p.y,5);if(w&&w.p>3){const z=free33(p.x,p.y);p.x=z.x;p.y=z.y}}for(let k=0;k<18;k++){p.tx=F.x+R(-F.w/2+16,F.w/2-16);p.ty=F.y+R(-F.h/2+40,F.h/2-16);if(clr33(p.x,p.y,p.tx,p.ty))return}p.tx=p.x;p.ty=p.y;return}")
rep("function shove33(q,a,d){","function clr33(x,y,X,Y){const D=hyp(X-x,Y-y)||1;for(let d=0;d<=D;d+=9)if(hitWorld(x+(X-x)*d/D,y+(Y-y)*d/D,6))return false;return true}\nfunction shove33(q,a,d){")
# a mission car appears in a free lane: a passing car that is on that very spot is taken away (a toll truck stood on top of a ute)
rep(" for(const c of cars){\n  if(TY[c.t].fly){heliPhys(c,dt);"," room33();for(const c of cars){\n  if(TY[c.t].fly){heliPhys(c,dt);")
rep("function shove33(q,a,d){","function room33(){let n=0;for(const c of cars)if(c.mis&&!c.rm33){c.rm33=1;for(const q of cars)if(q!==c&&q!==P.car&&!q.mis&&!q.keep&&q!==M.ref&&q.ai&&q.ai.mode==='traffic'&&hyp(q.x-c.x,q.y-c.y)<(q.l+c.l)*.45){q.rm=true;n++}}if(n)cars=cars.filter(c=>!c.rm)}\nfunction shove33(q,a,d){")
# Roadhouse Brawl: the torchers stop in front of the bar, not in it (it is a solid thing in the yard of a real roadhouse now, see jobs33.js)
rep("if(d>46){p.x+=dx/d*58*dt;p.y+=dy/d*58*dt;p.vx=dx/d*58;p.vy=dy/d*58}","if(d>58){p.x+=dx/d*58*dt;p.y+=dy/d*58*dt;p.vx=dx/d*58;p.vy=dy/d*58}")
# somebody who gets out of a car that stands against a building steps out beside it, not into the wall
rep("q=onGround(x,y)?{x,y}:nearestLand(x,y);\n const cop=c.driver==='cop',gang=c.driver==='gang';const p=mkPed(","q0=onGround(x,y)?{x,y}:nearestLand(x,y),q=inWaterAt(q0.x,q0.y)?q0:free33(q0.x,q0.y,7,160);\n const cop=c.driver==='cop',gang=c.driver==='gang';const p=mkPed(")
# on foot, within a block of the goal, the GPS keeps quiet (it sent you round by road to a bar a few steps away); it stays on when water lies between
rep("function gpsUpd(dt){","function foot33(T){const d=hyp(T.x-P.x,T.y-P.y);if(d>420)return false;for(let k=24;k<d;k+=24)if(inWaterAt(P.x+(T.x-P.x)*k/d,P.y+(T.y-P.y)*k/d))return false;return true}\nfunction gpsUpd(dt){")
rep("k==='main'&&T.kind!=='way'){GPS[k]=null;continue}","k==='main'&&T.kind!=='way'||k==='main'&&T.kind==='mission'&&!P.car&&foot33(T)){GPS[k]=null;continue}")
# a car that bumps or pins somebody never pushes them into a wall or through a thin one
rep("function shove33(q,a,d){","function slide33(q,dx,dy){const n=Math.ceil(hyp(dx,dy)/4)||1,x=q.x,y=q.y,in0=!!hitWorld(x,y,6),w0=inWaterAt(x,y);for(let k=1;k<=n;k++){const u=x+dx*k/n,v=y+dy*k/n;if(!in0&&hitWorld(u,v,6)||!w0&&inWaterAt(u,v))return;q.x=u;q.y=v}}\nfunction shove33(q,a,d){")
rep("hurt(sp2*.06);P.x+=c.vx*.08;P.y+=c.vy*.08;sfx('punch')}\n    if(ex<ey){const s=Math.sign(lx)||1;P.x+=ca*s*ex;P.y+=sa*s*ex}else{const s=Math.sign(ly)||1;P.x+=-sa*s*ey;P.y+=ca*s*ey}}}","hurt(sp2*.06);slide33(P,c.vx*.08,c.vy*.08);sfx('punch')}\n    if(ex<ey){const s=Math.sign(lx)||1;slide33(P,ca*s*ex,sa*s*ex)}else{const s=Math.sign(ly)||1;slide33(P,-sa*s*ey,ca*s*ey)}}}")
rep("push=c.w/2+5-Math.abs(ly);p.x+=-sa*s*push;p.y+=ca*s*push}}}","push=c.w/2+5-Math.abs(ly);slide33(p,-sa*s*push,ca*s*push)}}}")
# the ticket office said "Train to Crossway, change at Crossway": the change-over points are the two stations themselves, and never the one you start from or go to
rep("const HUB=[0,31920,1780];function route(A,B){if(A.R===B.R)return[[A.R,A.d,B.d]];const ia=RAILS.indexOf(A.R),ib=RAILS.indexOf(B.R),X=ia===2?'Halden':'Crossway',Y=ib===2&&ia!==2?'Crossway':X,l=[];","const HUB=[0,31920,1780];['Crossway','Halden'].forEach((n,i)=>{const s=STATIONS.find(q=>q.n===n);if(s)HUB[i+1]=s.d});function route(A,B){if(A.R===B.R)return[[A.R,A.d,B.d]];const ia=RAILS.indexOf(A.R),ib=RAILS.indexOf(B.R),Y=(ia===2?['Halden','Crossway']:ib===2?['Crossway','Halden']:['Crossway']).find(n=>n!==A.n&&n!==B.n)||null,l=[];")
rep("l.x=l.length>1?Y:null;return l}L.route=route;","l.x=Y;return l}L.route=route;")
# the diagonal streets are only painted where they cut a block in two. Everywhere else a finished block (a shop, homes, a stadium, a park) is
# painted over them, but traffic, GPS, the map and the street lamps still thought the street went on there: those pieces are gone
rep(" /* 4. drop small road fragments that lead nowhere */",""" {const out=[];for(const S of SUBS.splice(0)){if(!S.city){out.push(S);continue}const C=S.C,V=new Set(C.verge.map(L=>L.i+','+L.j)),cut=(x,y)=>V.has(Math.floor((x-C.x0)/B)+','+Math.floor((y-C.y0)/B)),on=n=>{for(let k=1;k<S.pts.length;k++)if(distSeg(n.x,n.y,S.pts[k-1][0],S.pts[k-1][1],S.pts[k][0],S.pts[k][1])<16)return true;return false};
   for(const e of live()){if(!e.sub)continue;const A=NODES[e.a],Q=NODES[e.b];if(Math.max(A.x,Q.x)<S.x0-60||Math.min(A.x,Q.x)>S.x1+60||Math.max(A.y,Q.y)<S.y0-60||Math.min(A.y,Q.y)>S.y1+60)continue;if(on(A)&&on(Q)&&!cut((A.x+Q.x)/2,(A.y+Q.y)/2))kill(e.id)}
   let run=[];const flush=()=>{if(run.length>1)out.push({...S,pts:run,ids:[],x0:Math.min(...run.map(q=>q[0])),y0:Math.min(...run.map(q=>q[1])),x1:Math.max(...run.map(q=>q[0])),y1:Math.max(...run.map(q=>q[1]))});run=[]};for(const q of S.pts)if(cut(q[0],q[1]))run.push(q);else flush();flush()}
  SUBS.push(...out)}
 /* 4. drop small road fragments that lead nowhere */""")
# whoever you meet for a mission waits on the footpath beside you, facing you: in about twenty missions they stood in the traffic lane
rep("function clr33(x,y,X,Y){","function curb33(q){if(P.room||!onRoad(q.x,q.y))return q;const ok=(u,v)=>{if(!onGround(u,v)||isVoid(u,v)||inWaterAt(u,v)||tAt(u,v)&8192||hitWorld(u,v,9)||hyp(u-P.x,v-P.y)<28)return false;for(let k=0;k<8;k++)if(onRoad(u+Math.cos(k*PI/4)*9,v+Math.sin(k*PI/4)*9))return false;for(const c of cars)if(hyp(c.x-u,c.y-v)<c.l*.5+8)return false;return los(P.x,P.y,u,v)};for(let r=8;r<150;r+=8)for(let k=0,n=Math.max(10,Math.round(r/5));k<n;k++){const a=k/n*TAU,u=q.x+Math.cos(a)*r,v=q.y+Math.sin(a)*r;if(ok(u,v))return{x:u,y:v}}return q}\nfunction clr33(x,y,X,Y){")
rep("if(s.npc){const z=stand33(s.nx??s.x,s.ny??s.y);M.npc=mkPed(z.x,z.y,{st:'idle',npc:true,keep:true,","if(s.npc){const z=curb33(stand33(s.nx??s.x,s.ny??s.y));M.npc=mkPed(z.x,z.y,{st:'idle',npc:true,keep:true,a:Math.atan2(P.y-z.y,P.x-z.x),")
# the Redwell rail yards: the station is called Redwell Central now, so the meeting had ended up at a crossroads beside the bank
rep("const S=STATIONS.find(s=>s.n==='Redwell');if(S){a3ready(S,900);return nearestLand(S.x+70,S.y+70,300)}","const S=STATIONS.find(s=>s.n==='Redwell'||s.n==='Redwell Central');if(S){a3ready(S,900);const f=S.front;if(f){const D=hyp(f.x-S.x,f.y-S.y)||1;return free33(f.x+(f.x-S.x)/D*130,f.y+(f.y-S.y)/D*130,20)}return nearestLand(S.x+70,S.y+70,300)}")
# the test bot in The Convoy: from the station the shortest way to Marrin Bay is not the one the trucks take, so it aims for the road just ahead of them
rep("I.shootCar=nt;I.cfoes=[nt]}else{I.to={x:e.x,y:e.y};I.r=60;I.stop=false}}","I.shootCar=nt;I.cfoes=[nt]}else{if(!s.bq||GT>s.bqT){const q=nt?a7along(s.L,Math.min(s.len,nt.cv.d+700)):e;s.bq={x:q.x,y:q.y};s.bqT=GT+4}I.to=s.bq;I.r=60;I.stop=false}}")
# Riders' Reckoning spoke of the same rail yards and sent you to a street in front of a school: both missions meet at the station now
rep("function railYard(){return a2memo('yard',()=>roadPt(GMN,.12,.2))}","function railYard(){return yardPt()}")
# the gangs that come for you in a fight step: none of them starts inside a building either
rep("function spawnGangAt(at,n,boss,o={}){const list=[];","function wall34(q){if(P.room)return q;const w=hitWorld(q.x,q.y,6);return w&&w.p>3?free33(q.x,q.y):q}\nfunction spawnGangAt(at,n,boss,o={}){const list=[];")
rep("r=R(60,150),q=nearestLand(at.x+Math.cos(a)*r,at.y+Math.sin(a)*r);\n  const look=o.rival","r=R(60,150),q=wall34(nearestLand(at.x+Math.cos(a)*r,at.y+Math.sin(a)*r));\n  const look=o.rival")
rep(" if(boss){const q=nearestLand(at.x,at.y);list.push("," if(boss){const q=wall34(nearestLand(at.x,at.y));list.push(")
rep("if(s.boss2){const q=nearestLand(at.x+70,at.y+50);","if(s.boss2){const q=wall34(nearestLand(at.x+70,at.y+50));")
rep("function spawnBoxer(name,at,hp,o){const q=nearestLand(at.x+R(-50,50),at.y+R(-50,50),200);","function spawnBoxer(name,at,hp,o){const q=wall34(nearestLand(at.x+R(-50,50),at.y+R(-50,50),200));")
# the vehicle a mission gives you never appears on top of another one: boats moored at that quay (Upriver, Family Business) and cars passing on that spot make room
rep("function spawnCarRef(t,p,a,col,o={}){const q=TY[t].boat?nearestWater(p.x,p.y,800):p;const c=mkCar(t,q.x,q.y,a||0,null,col);c.keep=true;Object.assign(c,o);return c}",
"function spawnCarRef(t,p,a,col,o={}){const W=!!TY[t].boat,q=W?nearestWater(p.x,p.y,800):p;const c=mkCar(t,q.x,q.y,a||0,null,col);c.keep=true;Object.assign(c,o);cars=cars.filter(b=>b===c||b===P.car||b===M.ref||b.mis||b.driver==='player'||!!TY[b.t].boat!==W||!W&&b.keep||hyp(b.x-c.x,b.y-c.y)>=(W?75:(b.l+c.l)*.45));return c}")
# the Big Banana stood with one corner of its pedestal in the river (the river has moved): on dry ground beside a road now, clear of water and buildings
rep("function obSpots(){if(OB.spots)return OB.spots;","function fruit33(x,y){for(let k=0;k<2600;k++){const a=k*2.399,d=Math.sqrt(k)*24,u=x+Math.cos(a)*d,v=y+Math.sin(a)*d;let ok=true,rd=false;for(let r=0;r<=96&&ok;r+=12)for(let j=0;j<(r?16:1)&&ok;j++){const t=tAt(u+Math.cos(j*TAU/16)*r,v+Math.sin(j*TAU/16)*r);if(!(t&1)||t&(2|8|128|256|8192|16384))ok=false}if(!ok||hitWorld(u,v,100))continue;for(let j=0;j<24&&!rd;j++)for(const r of[120,150,180])if(onRoad(u+Math.cos(j*TAU/24)*r,v+Math.sin(j*TAU/24)*r))rd=true;if(rd)return{x:u,y:v}}return null}\nfunction obSpots(){if(OB.spots)return OB.spots;")
rep("if(C)S.banana=freeSpot(C.x0-230,C.y0+C.h*.55,70)","if(C)S.banana=fruit33(C.x0-230,C.y0+C.h*.55)||freeSpot(C.x0-230,C.y0+C.h*.55,70)")
# Spring Creek joins the Fitzroy River: its stony edge ran on into the big river, and the bank of the river shut the mouth of the creek. All banks are painted first and then all the water, narrow before wide; the creek is not a river mouth at the sea; and its stones and reeds stop where it ends
rep("g.lineWidth=r.w+6;g.strokeStyle='rgba(40,60,45,.55)';g.stroke(RIVER_P[i])}g.lineWidth=r.w;g.strokeStyle='#2a8db6';g.stroke(RIVER_P[i]);if(det)","g.lineWidth=r.w+6;g.strokeStyle='rgba(40,60,45,.55)';g.stroke(RIVER_P[i])}});rivOrd33(i=>{const r=RIVERS[i];if(r.bed)return;g.lineWidth=r.w;g.strokeStyle='#2a8db6';g.stroke(RIVER_P[i]);if(det)")
rep("function* drawRoadsStaticG(){","function rivOrd33(f){if(!rivOrd33.o||rivOrd33.o.length!==RIVERS.length)rivOrd33.o=RIVERS.map((r,i)=>i).sort((a,b)=>RIVERS[a].w-RIVERS[b].w||a-b);for(const i of rivOrd33.o)f(i)}\nfunction* drawRoadsStaticG(){")
rep("const e2=\"g.strokeStyle=gpats(g).water;g.stroke(RIVER_P[i])}});\",k2=src.indexOf(e2,j2);","src=src.replace('const r=RIVERS[i];if(r.bed)return;','const r=RIVERS[i];if(r.bed||r.taper||det&&far33(r,x0,y0,w,h))return;');const e2=\"g.strokeStyle=gpats(g).water;g.stroke(RIVER_P[i])}});\",k2=src.indexOf(e2,j2);")
rep("RIVERS.forEach((r,i)=>{if(r.bed||r.taper||r.p.length<2)return;const P=d11Smooth(r.p,30);","RIVERS.forEach((r,i)=>{if(r.bed||r.taper||r.creek||r.p.length<2)return;const P=d11Smooth(r.p,30);")
rep("const D11_RIV=RIVERS.map((r,i)=>{if(r.bed)return null;const pts=d11Smooth(r.p,40);","const D11_RIV=RIVERS.map((r,i)=>{if(r.bed)return null;const pts=d11Smooth(r.p,40);if(r.creek){const q=pts.findIndex(p=>RIVERS.some(z=>z!==r&&!z.bed&&!z.taper&&z.w>r.w&&z.p.some((a,k)=>k&&distSeg(p[0],p[1],z.p[k-1][0],z.p[k-1][1],a[0],a[1])<z.w/2+10)));if(q>4)pts.length=q}")
# sandbars were measured in points of the river's line, which are not evenly spaced: some were squeezed into lumps, and one at the start of a line was cut off straight. In real distance now, and only where the whole bar fits
rep("L=1.8+h2(i0,k,523)*2.4,B=R.w*(.24+h2(i0,k,536)*.14),bar=[];","L=(1.8+h2(i0,k,523)*2.4)*40,B=R.w*(.24+h2(i0,k,536)*.14),bar=[],S33=along33(R);if(S33[k]<L+20||S33[P.length-1]-S33[k]<L+20)continue;")
rep("u=clamp(k+t*L,0,P.length-1.001),a=Math.floor(u)","u=at33(S33,k,t*L),a=Math.floor(u)")
rep("function d11Rivers(g,x0,y0,w,h){","""/* how far along the river each of its points is, and the point (with a fraction) that is d further on than point k */
function along33(R){if(R.s33)return R.s33;const S=[0],P=R.pts;for(let k=1;k<P.length;k++)S.push(S[k-1]+hyp(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));return R.s33=S}
function at33(S,k,d){const s=S[k]+d;let i=Math.min(k,S.length-2);while(i>0&&S[i]>s)i--;while(i<S.length-2&&S[i+1]<s)i++;return clamp(i+(s-S[i])/(S[i+1]-S[i]||1),0,S.length-1.001)}
function d11Rivers(g,x0,y0,w,h){""")
# a car that is shoved over a river wall or the rail of a bridge is set back on the road instead of going under (wall33.js)
rep("if(c.sink===undefined&&!TY[c.t].boat&&c.air<=0&&inWaterAt(c.x,c.y))sinkStart(c);","if(c.sink===undefined&&!TY[c.t].boat&&c.air<=0&&inWaterAt(c.x,c.y)&&!(window.WALL33&&WALL33.hold(c)))sinkStart(c);")
# the little street from each railway station: where it met the highway at an angle, its square end stuck out onto the road or left a gap. It is cut along the edge of the road it joins now, and no street lamp stands in its mouth
rep("if(S.path){const line=(w,c,d,k=-14)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineJoin='miter';if(d)ctx.setLineDash(d);ctx.beginPath();const n=S.path.length-1;S.path.forEach((q,i)=>{if(!i)ctx.moveTo(q[0],q[1]);else if(i<n)ctx.lineTo(q[0],q[1]);else{const o=S.path[i-1],l=hyp(q[0]-o[0],q[1]-o[1])||1;ctx.lineTo(q[0]+(q[0]-o[0])/l*k,q[1]+(q[1]-o[1])/l*k)}});ctx.stroke();ctx.setLineDash([])};ctx.lineCap='butt';line(50,'#a59c8d',0,-9);line(42,'#3f4049',0,3);line(1.8,'rgba(240,236,220,.75)',[16,14])}",
 "if(S.path){const E=end33(S),{o,ux,uy}=E,n=S.path.length-1,at_=(off,s)=>[o[0]+ux*s-uy*off,o[1]+uy*s+ux*off],line=(w,c,d)=>{const sl=E.len(w/2),sr=E.len(-w/2),s0=d?(sl+sr)/2-9:Math.min(sl,sr);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineJoin='miter';if(d)ctx.setLineDash(d);ctx.beginPath();S.path.forEach((q,i)=>{if(!i)ctx.moveTo(q[0],q[1]);else if(i<n)ctx.lineTo(q[0],q[1])});ctx.lineTo(...at_(0,s0));ctx.stroke();ctx.setLineDash([]);if(!d&&Math.abs(sl-sr)>.4)fillP([at_(w/2,s0-1),at_(w/2,sl),at_(-w/2,sr),at_(-w/2,s0-1)],c)};ctx.lineCap='butt';line(50,'#a59c8d');line(42,'#3f4049');line(1.8,'rgba(240,236,220,.75)',[16,14])}")
rep("const onPath=(x,y,r)=>{for(const S of L.list){const p=S.path;if(!p)continue;","""/* how long the last stretch is on each side, so that it ends exactly at the edge of the road it joins */
function end33(S){if(S.end33)return S.end33;const n=S.path.length-1,q=S.path[n],o=S.path[n-1],l=hyp(q[0]-o[0],q[1]-o[1])||1,ux=(q[0]-o[0])/l,uy=(q[1]-o[1])/l;let e=null,bd=130,len=()=>l;
 for(const k of EDGES){const a=NODES[k.a],b=NODES[k.b];if(!a||!b||a===b)continue;const d=distSeg(q[0],q[1],a.x,a.y,b.x,b.y);if(d<bd){bd=d;e=k}}
 if(e){const a=NODES[e.a],b=NODES[e.b],L_=hyp(b.x-a.x,b.y-a.y)||1,s=(o[0]-a.x)*-(b.y-a.y)+(o[1]-a.y)*(b.x-a.x)>0?1:-1,nx=-(b.y-a.y)/L_*s,ny=(b.x-a.x)/L_*s,k=-(ux*nx+uy*ny),hw=edgeW(e)/2-1;if(k>.3)len=off=>clamp(((o[0]-uy*off-a.x)*nx+(o[1]+ux*off-a.y)*ny-hw)/k,l-90,l+90)}
 return S.end33={o,ux,uy,len}}
if(window.LAMPS29)for(const o of LAMPS29.all)for(const S of L.list)if(S.path&&S.path.some((q,i)=>i&&distSeg(o.x,o.y,S.path[i-1][0],S.path[i-1][1],q[0],q[1])<36))o.ok=false;
const onPath=(x,y,r)=>{for(const S of L.list){const p=S.path;if(!p)continue;""")
# Hold the Light: the four boats let their men off as soon as they were 420 pixels from the lamp, far out at sea: the men popped up on the shore or stood in deep water. A boat comes in to the shore first, on the beach to the left or right of the rocks
rep("land=nearestWater(L.x,L.y,500);","land=landing33(L,st);")
rep("if(!c.landed){if(a3follow(c,c.path)||hyp(c.x-L.x,c.y-L.y)<420){c.landed=1;","if(!c.landed){if(ashore33(c,L,dt)){c.landed=1;")
rep("const q=nearestLand(c.x+R(-40,40),c.y+R(-40,40),400);s.list.push(xTrack(mkPed(q.x,q.y,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,...SILAS5,tg:L,","const q=nearestLand(c.x+R(-40,40),c.y+R(-40,40),700);s.list.push(xTrack(mkPed(q.x,q.y,{gang:true,st:'idle',keep:true,mis:true,hp:26*DIFF.eHp,...SILAS5,tg:L,")
rep("function a3follow(c,path){","""/* a boat with men on board is at the shore: land within 100 pixels, or it can't get any closer */
function landing33(L,st){let b=null,bd=1e9;for(let r=190;r<=310;r+=20)for(let a=0;a<TAU;a+=.12){const x=L.x+Math.cos(a)*r,y=L.y+Math.sin(a)*r;if(boatBlocked(x,y))continue;const q=nearestLand(x,y,60);if(!onGround(q.x,q.y))continue;const d=hyp(x-st.x,y-st.y)+(a3open(st.x,st.y,x,y,16)?0:800);if(d<bd){bd=d;b={x,y}}}return b||nearestWater(L.x,L.y,500)}
function ashore33(c,L,dt){a3follow(c,c.path);if(hyp(c.x-L.x,c.y-L.y)>420)return false;c.w33=(c.w33||0)+dt;const q=nearestLand(c.x,c.y,100);return onGround(q.x,q.y)||c.w33>9}
function a3follow(c,path){""")
# Silas's men who walk to a spot and shoot from there went straight at it, through the sea if need be, and stood in the water. At the water's edge they follow the shore now, or shoot from there if they are near enough
rep("if(dT>p.stand)a3walk(p,T,p.v,dt,0);else{p.vx=p.vy=0}","if(dT>p.stand||deep33(p.x,p.y))dry33(p,T,p.v,dt);else{p.vx=p.vy=0}")
rep("function a4gunman(p,dt){","""/* water more than a step from the shore */
const deep33=(x,y)=>inWaterAt(x,y)&&inWaterAt(x+11,y)&&inWaterAt(x-11,y)&&inWaterAt(x,y+11)&&inWaterAt(x,y-11);
function dry33(p,T,v,dt){const x=p.x,y=p.y,a=Math.atan2(T.y-y,T.x-x),wet=b=>deep33(x+Math.cos(b)*14,y+Math.sin(b)*14);p.sT33=(p.sT33||0)+dt;
 if(deep33(x,y)){const l=nearestLand(x,y,300),d=hyp(l.x-x,l.y-y);if(d>1){a3walk(p,{x:l.x+(l.x-x)/d*16,y:l.y+(l.y-y)/d*16},v,dt,0);return}}
 if(!wet(a)){if((p.sF33=(p.sF33||0)+dt)>1.5)p.sh33=0;a3walk(p,T,v,dt,0);return}p.sF33=0;
 if(hyp(T.x-x,T.y-y)<230&&los(x,y,T.x,T.y)){p.vx=p.vy=0;return}
 if(!p.sh33||p.sT33>14){const s=p.sh33;p.sT33=0;p.sh33=s?-s:1;if(!s)for(let k=.2;k<3.1;k+=.2){const l=wet(a-k),r=wet(a+k);if(l&&r)continue;p.sh33=r?-1:1;break}}
 for(let k=.2;k<3.1;k+=.2){const b=a+p.sh33*k;if(!wet(b)){a3walk(p,{x:x+Math.cos(b)*60,y:y+Math.sin(b)*60},v,dt,0);return}}p.vx=p.vy=0}
function a4gunman(p,dt){""")
# someone you drove up to talks to you while the world stands still; afterwards the car shot on at its old speed (off the cliff in The Keeper). It stands still now
rep("TALK.cine=s.cine||null;TALK.ct=0;M.talkDone=false;if(P.car){P.car.thr=0;P.car.steer=0}","TALK.cine=s.cine||null;TALK.ct=0;M.talkDone=false;if(P.car){P.car.thr=0;P.car.steer=0;if(s.npc&&!(P.car.alt>0))P.car.vx=P.car.vy=P.car.spd=0}")
# the test bot drove along the cliff path of The Keeper instead of getting out
rep("'The Keeper'(s,I){if(s.k!=='fn'||!s.L)return;I.veh='foot';I.custom=keeperBot}","'The Keeper'(s,I){if(s.k!=='fn'||!s.L)return;I.veh='foot';I.custom=P.car?wantFoot:keeperBot}")
# Snowy Gap: the drive to Halden is a fifth longer than it was and goes through a city with corners, with the police ramming all the way; Tilly's car can take more, and one star is enough on the pass (further down). No snow bank on a single stretch of the road
rep("M.ref=spawnCarRef('sedan',q,0,'#3a2a5c');M.ref.hp*=1.6;","M.ref=spawnCarRef('sedan',q,0,'#3a2a5c');M.ref.hp*=2.6;")
# Upriver: the boats came past Dolly's gunboat from the start of the river, now it lies near the end; they are a little slower
rep("const c=a3boat('boat',s.start,0,'#2b2b33',{slowMul:.5,","const c=a3boat('boat',s.start,0,'#2b2b33',{slowMul:.44,")
# the highway over the Snowy Gap shot up to a point and sharply back down (82 degrees, on snow, right before the river): now it swings round the hills
rep("\ngeoHwyRoute();\n","""
/* two waypoints of the Snowy Gap Road: a smooth bend, clear of the railway */
function bend33(){const H=HWYS.find(h=>/Snowy Gap/.test(h.n));if(H)for(const p of H.p)for(const[x,y,u,v]of[[51838,42236,52075,42550],[51452,42603,51422,42583]])if(hyp(p[0]-x,p[1]-y)<40){p[0]=u;p[1]=v;break}}
geoHwyRoute();bend33();
""")
rep("a4gearTick();a4snowTick(dt);if(i>=1&&heat>2.05)heat=2.05}","a4gearTick();a4snowTick(dt);if(i>=1&&heat>1.05)heat=1.05}")
rep("if(tAt((n.x+m.x)/2,(n.y+m.y)/2)&512){snow.moveTo","if(tAt((n.x+m.x)/2,(n.y+m.y)/2)&512&&!/Snowy Gap/.test(H.n)){snow.moveTo")
# a hat belongs to whoever bought it: it stays with Dez when you change over to Monty, and the save keeps the right one
rep("of['shirt','hair','hs','skin']","of['shirt','hair','hs','skin','hat']",5)
rep("const LOOK=['shirt','hair','hs','skin'];","const LOOK=['shirt','hair','hs','skin','hat'];")
rep("for(const k of LOOK){was[k]=P[k];if(src[k]!=null)P[k]=src[k]}","for(const k of LOOK){was[k]=P[k];if(src[k]!=null||k==='hat')P[k]=src[k]||(k==='hs'?src[k]:null)}")
# ---- everything is painted before you see it, on slow computers too (see ahead33.js) ----
# painting gets a share of each frame's length, not the few milliseconds a slow computer had long used up by then
rep("const bakeOk=()=>","""const PT33={ft:16.7,last:0,ms:0,gen:1,free:0,jump:0,burst:0,tick(){const n=performance.now(),d=n-this.last;this.last=n;this.ms=0;if(d>4&&d<400)this.ft+=(Math.min(80,d)-this.ft)*.06},
 /* what is in view and not painted yet: up to half a frame, more in the frame after the camera jumps somewhere else */see(){return this.jump?260:Math.max(10,Math.min(34,this.ft*.55))},
 /* what comes next */next(){return Math.max(3.5,Math.min(13,this.ft*.24))},
 /* small pictures: roofs, trees, cars */ok(){return this.ms<(this.jump?200:Math.max(9,Math.min(26,this.ft*.4)))},add(t0){this.ms+=performance.now()-t0}};
const bakeOk=()=>""")
rep("BAKE0=performance.now();bjTidy();if(BJV.px!==null){BJV.x=BJV.x*.85+(cam.x-BJV.px)*.15;BJV.y=BJV.y*.85+(cam.y-BJV.py)*.15}","BAKE0=performance.now();PT33.tick();bjTidy();PT33.jump=BJV.px!==null&&Math.abs(cam.x-BJV.px)+Math.abs(cam.y-BJV.py)>700?1:0;if(PT33.jump)BJV.x=BJV.y=0;else if(BJV.px!==null){BJV.x=BJV.x*.85+(cam.x-BJV.px)*.15;BJV.y=BJV.y*.85+(cam.y-BJV.py)*.15}")
rep("const wb=WARM.on?32:3;if(need.length){need.sort(bjNear);bjRun(need,BAKE0+wb,WARM.on?80:10)}","const wb=WARM.on?32:PT33.see();if(need.length){need.sort(bjNear);bjRun(need,BAKE0+wb,400)}")
rep("const rb=WARM.on?performance.now()+28:BAKE0+4.5;if(need.length){need.sort(bjNear);bjRun(need,rb,WARM.on?80:10)}","const rb=performance.now()+(WARM.on?28:PT33.see());if(need.length){need.sort(bjNear);bjRun(need,rb,400)}")
# every slice of a square used to copy the whole square (a road square: forty-five copies of 6.5 MB, nine tenths of its cost). Now every sixteenth slice does, and the last
rep("BJF.drawImage(J.cv,0,0,1,1);","J.n=(J.n||0)+1;if(done||J.n%16===0)BJF.drawImage(J.cv,0,0,1,1);")
# when the graphics chip fell behind, painting stopped altogether for up to two and a half seconds and the plain map showed instead. Now only the squares out of view wait, for a moment
rep("if(d>45&&!WARM.on&&state!=='title')BJHOLD=performance.now()+Math.min(2500,d*2);","if(d>70&&!WARM.on&&state!=='title')BJHOLD=performance.now()+Math.min(250,d);")
rep("{const _r=bjRun;bjRun=function(list,until,max){if(performance.now()<BJHOLD)return;return _r(list,until,max)}}","{const _r=bjRun;bjRun=function(list,until,max,later){if(later&&performance.now()<BJHOLD)return;return _r(list,until,max)}}")
# big road squares: room for what is in view and what comes next, and fewer spare canvases lying about
rep("function tileCap(M,n){return Math.max(M===RCH?(n>1100?20:32):40,","function tileCap(M,n){return Math.max(M===RCH?(n>1100?(TOUCH?20:26):32):40,")
rep("if(cv&&cv.width>1100)cap=20;","if(cv&&cv.width>1100)cap=TOUCH?20:26;")
rep("if(CVPOOL.length>=20)CVPOOL.shift();","if(CVPOOL.length>=8)CVPOOL.shift();")
# small pictures: always the first one in a frame, and then as long as their share lasts (they used to stop 7 ms after the frame began)
rep("function ggSprOk(){return typeof BAKE0==='undefined'||performance.now()-BAKE0<7}","function ggSprOk(){return PT33.free||PT33.ok()}")
rep("if(GGCB.t!==GT){GGCB.t=GT;GGCB.n=1}if(GGCB.n<=0||(GGCB.n<2&&!ggSprOk())){","if(GGCB.t!==GT){GGCB.t=GT;GGCB.n=0}if(GGCB.n>0&&!ggSprOk()){")
rep("GGCB.n--;","GGCB.n++;const pt0=performance.now();")
rep("s={cv,pad};GGCS.cache.set(k,s);if(GGCS.cache.size>320)GGCS.cache.delete(GGCS.cache.keys().next().value);return s}","s={cv,pad};GGCS.cache.set(k,s);if(GGCS.cache.size>320)GGCS.cache.delete(GGCS.cache.keys().next().value);PT33.add(pt0);return s}")
rep("if(GGRF.t!==GT){GGRF.t=GT;GGRF.budget=2}","if(GGRF.t!==GT){GGRF.t=GT;GGRF.budget=30}")
rep("if(GGRF.budget<=0||!(GGRF.budget<2?ggSprOk():typeof BAKE0==='undefined'||performance.now()-BAKE0<11||GT-(GGRF.last||0)>.07))return null;GGRF.budget--;GGRF.last=GT;","if(GGRF.budget<=0||GGRF.budget<30&&!ggSprOk())return null;GGRF.budget--;GGRF.last=GT;const pt0=performance.now();")
rep("if(GGRF.map.size>400)GGRF.map.delete(GGRF.map.keys().next().value);return s}","if(GGRF.map.size>400)GGRF.map.delete(GGRF.map.keys().next().value);PT33.add(pt0);return s}")
rep("if(GGT_F.t!==GT){GGT_F.t=GT;GGT_F.n=2}const have=GGT.has(tk);if(!have&&(GGT_F.n<=0||(GGT_F.n<2&&!ggSprOk())))","if(GGT_F.t!==GT){GGT_F.t=GT;GGT_F.n=0}const have=GGT.has(tk);if(!have&&GGT_F.n>0&&!ggSprOk())")
rep("if(!have)GGT_F.n--;const s2=ggTreeSprite(kind,t.c,Rb,v,3);","const pt0=have?0:performance.now(),s2=ggTreeSprite(kind,t.c,Rb,v,3);if(!have){GGT_F.n++;PT33.add(pt0)}")
# forests: more crowns a frame while a square in view is unfinished
rep("newLeft=3;const list=[]","newLeft=PT33.ft>24?6:4;const list=[]")
rep("budget=missing?100:50;","budget=missing?(PT33.ft>24?320:200):PT33.ft>24?90:50;")
# ---- after a hiccup of the graphics chip everything is painted again: see lost33.js ----
rep("<script>addEventListener('error',","""<script>/* whatever paints a picture once and keeps it says here how to let go of it: see lost33.js */
window.LOST33={n:0,l:[],early:1,add(f){this.l.push(f)}};
{const g0=LOST33.g0=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){return LOST33.early&&t==='2d'&&!o&&!this.gpu&&!this.id&&!this.isConnected&&this.width*this.height<1.2e6?g0.call(this,t,{willReadFrequently:true}):g0.apply(this,arguments)}}</script>
<script>addEventListener('error',""")
rep("const d=document.createElement('canvas');d.width=d.height=n;return d}","const d=document.createElement('canvas');d.gpu=1;d.width=d.height=n;return d}")
rep("const BJF=(()=>{const c=document.createElement('canvas');","const BJF=(()=>{const c=document.createElement('canvas');c.gpu=1;")
rep("MINI.cv.width=MINI.cv.height=MINI.N;","MINI.cv.width=MINI.cv.height=MINI.N;MINI.cv.gpu=1;")
rep("MFOG.width=MFOG.height=MINI.N;","MFOG.width=MFOG.height=MINI.N;MFOG.gpu=1;")
# the coast and the fog on the map at half the size: a hundred million bytes of graphics memory less
rep("const FQ=window.matchMedia&&matchMedia('(pointer:coarse)').matches?2:1;","const FQ=2;")
rep("const g=c.getContext('2d');g.scale(MAPS/FQ,MAPS/FQ);g.fillStyle='#fff';","const g=c.getContext('2d',{willReadFrequently:true});g.scale(MAPS/FQ,MAPS/FQ);g.fillStyle='#fff';")
rep("const MB={bi:0,","const MB=window.MB33={v:1,bi:0,")
rep("if(!b||b._mp||b.indoor)continue;b._mp=1;","if(!b||b._mp||b.indoor)continue;b._mp=MB.v;");rep("if(!o||o._mp||!(o.r>20))continue;o._mp=1;","if(!o||o._mp||!(o.r>20))continue;o._mp=MB.v;")
rep("const SPR=new Map();function sprite(kind,part_,k){","const SPR=new Map();LOST33.add(()=>SPR.clear());function sprite(kind,part_,k){")
rep("let WR=null;function wreckPic(){","let WR=null;LOST33.add(()=>{WR=null});function wreckPic(){")
rep("const Q=3,U0=170,V00=22,ART=new Map();","const Q=3,U0=170,V00=22,ART=new Map();LOST33.add(()=>ART.clear());")
rep("const S=3,SPR=new Map();","const S=3,SPR=new Map();LOST33.add(()=>SPR.clear());")
rep("const _id=inkDots,INKPAT=new Map();","const _id=inkDots,INKPAT=new Map();LOST33.add(()=>INKPAT.clear());")
rep("const LB={cv:null,g:null,real:null};","const LB={cv:null,g:null,real:null};LOST33.add(()=>{if(!LB.real)LB.cv=null});")
rep("const PF={n:0,ms:0,grain:null};","const PF={n:0,ms:0,grain:null};LOST33.add(()=>{PF.grain=null});")
rep("S.reset=function(){for(const o of cache.values())","LOST33.add(()=>{cache.clear();pool.length=0});\nS.reset=function(){for(const o of cache.values())")
rep("PT33.jump=BJV.px!==null&&Math.abs(cam.x-BJV.px)+Math.abs(cam.y-BJV.py)>700?1:0;","PT33.jump=PT33.burst>0||BJV.px!==null&&Math.abs(cam.x-BJV.px)+Math.abs(cam.y-BJV.py)>700?1:0;if(PT33.burst>0)PT33.burst--;")
# ---- the opening: the new title picture is on the screen from the first moment ----
# There used to be a black screen while the page was read and then the old studio card for as long as the map took to load; the new title came last. Now the title itself opens the page, with a still
# copy of its picture (fix32/first_wide.jpg and first_tall.jpg, made by fix32/first32.js) and a loading line where the menu will be. The menu opens as soon as the page has run, and the rest loads behind it
import base64
pack=lambda f,t:'data:'+t+';base64,'+base64.b64encode(open(os.path.join(here,'..','fix32',f),'rb').read()).decode();still=lambda f:pack(f,'image/jpeg');letters=lambda f:pack(f,'font/woff2')
i=h.index('<div id="ghs"');h=h[:i]+h[h.index('<canvas id="c"></canvas>',i):]
rep("html,body{margin:0;height:100%;background:#0b2b40;","html,body{margin:0;height:100%;background:#08070b;")
rep('<div id="title" class="ov">\n  <div class="art" aria-hidden="true"><canvas id="keyart"></canvas></div>',"""<style>
.art0{position:absolute;inset:0;background:url("""+still('first_wide.jpg')+""") 60% 0/auto 100% no-repeat;-webkit-mask-image:linear-gradient(90deg,transparent,#000 26%);mask-image:linear-gradient(90deg,transparent,#000 26%);--gx:60%;--gy:23%}
@media (min-width:821px) and (max-aspect-ratio:1176/1000),(max-width:820px) and (max-aspect-ratio:4/5){.art0{background:url("""+still('first_tall.jpg')+""") 46% 0/cover no-repeat;-webkit-mask-image:none;mask-image:none;--gx:46%;--gy:9%}}
/* the letters of the two big words are in the page, so they stand there at once and not first in a thin stand-in (a few letters each of Anton and Saira Stencil One,
   copyright 2020 The Anton Project Authors and 2019 The Saira Stencil Project Authors, SIL Open Font License 1.1, https://scripts.sil.org/OFL) */
@font-face{font-family:GH1;font-display:block;src:url("""+letters('first_gangheat.woff2')+""") format('woff2')}@font-face{font-family:GH2;font-display:block;src:url("""+letters('first_ashlands.woff2')+""") format('woff2')}
.logo .l1{font-family:GH1,Anton,Impact,sans-serif}.logo .l2{font-family:GH2,'Saira Stencil One',Anton,Impact,sans-serif}
/* the crater glows and sparks fly while the page is still busy: these run by themselves */
.art0 u{position:absolute;left:var(--gx);top:var(--gy);width:44vh;height:44vh;margin:-22vh 0 0 -22vh;border-radius:50%;background:radial-gradient(circle,rgba(255,170,80,.55),rgba(255,110,40,.22) 34%,rgba(255,90,30,0) 68%);animation:a0glow 1.9s ease-in-out infinite alternate}
.art0 i{position:absolute;left:var(--gx);top:var(--gy);width:3px;height:3px;border-radius:50%;background:#ffb04a;box-shadow:-9vh 6vh #ff9a3c,6vh 12vh 0 1px #ffc25a,13vh 2vh #ff8a34,-15vh 17vh #ffb04a,19vh 21vh 0 1px #ff9a3c,-3vh 26vh #ffd07a,-22vh 30vh #ff8a34,10vh 33vh #ffb04a;opacity:0;animation:a0fly 6s linear infinite}
.art0 i:nth-of-type(2){animation-delay:-2s}.art0 i:nth-of-type(3){animation-delay:-4s}
@keyframes a0glow{from{opacity:.12}to{opacity:.85}}@keyframes a0fly{0%{transform:translate(0,9vh);opacity:0}25%{opacity:.9}70%{opacity:.7}100%{transform:translate(7vh,-22vh);opacity:0}}
#title.new32 #keyart{animation:none;opacity:0;transition:opacity .6s}#title.new32 .art.live #keyart{opacity:1}#title .art.live .art0{visibility:hidden;transition:visibility 0s .7s}
#title.wait{background:#08070b}.mm{position:relative}
#title.boot .mm button,#title.boot .foot .desk{visibility:hidden}#title:not(.boot) .mm{animation:mmIn .5s cubic-bezier(.2,.8,.2,1) both}@keyframes mmIn{from{opacity:0;transform:translateX(-16px)}}
.bl{display:none;position:absolute;left:0;top:8px;width:min(340px,100%)}.boot .bl{display:block}.bl b{display:block;font:700 13px/1 Barlow,system-ui,sans-serif;letter-spacing:.26em;text-transform:uppercase;color:var(--ash,#cfc4b8);margin:0 0 14px}
.bl i{display:block;height:5px;border-radius:3px;background:rgba(255,241,214,.16);overflow:hidden}.bl s{display:block;width:36%;height:100%;border-radius:3px;background:linear-gradient(90deg,#ff6a1a,#ffc24a);animation:blGo 1.5s ease-in-out infinite alternate}@keyframes blGo{from{transform:translateX(-12%)}to{transform:translateX(190%)}}
</style>
<div id="title" class="ov new32 boot wait">
  <div class="art" aria-hidden="true"><div class="art0"><u></u><i></i><i></i><i></i></div><canvas id="keyart"></canvas></div>""")
rep('<nav class="mm" id="mm" aria-label="Main menu">','<nav class="mm" id="mm" aria-label="Main menu">\n      <div class="bl" role="status"><b>Loading the Fire Coast</b><i><s></s></i></div>')
# the lines of the menu keep their places: Continue is there from the start for whoever has a save
rep('<div id="intro" class="ov" hidden>',"<script>try{if(localStorage.getItem('"+re.search(r"SAVE_KEY='([^']+)'",h).group(1)+"'))document.getElementById('bCont').hidden=false}catch(e){}</script>\n"+'<div id="intro" class="ov" hidden>')
i=h.index("(function(){\n const I=window.INTRO;let el=null;");j=h.index(" requestAnimationFrame(tick)})();",i)
h=h[:i]+"""(function(){
 const I=window.INTRO,T=document.getElementById('title');let it=null;try{it=introJob()}catch(e){console.error(e);I.done=true}
 /* on: the menu may be up, but the game itself stands still, so loading gets nearly all the time there is */
 I.on=true;I.t0=performance.now();I.end=()=>{I.on=false};
 const ready=()=>{if(!T||!T.classList.contains('boot'))return;T.classList.remove('boot');if(!T.hidden&&!menu)titleFocus()};
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',()=>requestAnimationFrame(ready));else requestAnimationFrame(ready);
 {const sg=startGame;startGame=function(){I.on=false;return sg.apply(this,arguments)}}
 function tick(){
  const busy=I.on?30:state==='title'?10:0;
  if(it&&!I.done&&busy){const u=performance.now()+busy;try{while(performance.now()<u){const r=it.next();if(r.done){I.done=true;break}if(r.value==='wait')break}}catch(e){console.error(e);I.done=true}}
  const Q=window.LOAD32;if(Q&&Q.show&&!Q.done){Q.p=Math.max(Q.p,.4*I.p);Q.show()}
  if(I.on&&(I.done||performance.now()-I.t0>45000))I.on=false;
  if(I.on||!I.done&&state==='title')requestAnimationFrame(tick)}
"""+h[j:]
rep("if(window.INTRO&&window.INTRO.on&&state==='title'){requestAnimationFrame(frame);return}lastDraw=now;","if(window.INTRO&&window.INTRO.on&&state==='title'){if(window.FACE32&&now-(INTRO.ka||0)>90&&!document.getElementById('title').hidden){INTRO.ka=now;try{drawKeyArt(now)}catch(e){}}requestAnimationFrame(frame);return}lastDraw=now;")
# the title picture moves a little less often while there is still something to load
rep("if(state==='title'&&!document.getElementById('title').hidden)drawKeyArt(now)}catch(err)","if(state==='title'&&!document.getElementById('title').hidden&&window.INTRO&&(!window.LOAD32||LOAD32.done||now-(INTRO.ka||0)>70)){INTRO.ka=now;drawKeyArt(now)}}catch(err)")
# the name of the place in the corner of the menu is the one you will start in, also while things load (it followed the camera of the old title)
rep("const el=typeof document!=='undefined'&&document.getElementById('tLoc');if(el)el.textContent=S.C.n}","}")
# which mission a save is at stands on a line of its own (it ran into the word Continue); on a short upright phone the line above the name would lie across the faces
rep(".foot{font:600 12px Barlow,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--ash)}",".foot{font:600 12px Barlow,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--ash)}#bCont{flex-direction:column;align-items:flex-start;gap:3px}#contInfo{min-height:1.25em;white-space:nowrap}@media (max-width:820px) and (max-aspect-ratio:4/5) and (max-height:760px){.kick{display:none}}")
# the name of the version, as the player sees it
rep("v2.4 Alpha · Act 7","V.1B",2)
# ---- nights are a little darker (the lamps are as bright as they were), and mission one stays dark to its end: see night33.js ----
rep("dk=Math.min(.75,dark+cl);","dk=Math.min(.78,dark*1.1+cl);")
rep("if(lit){const k=Math.min(.75,d+wr*.16),i=Math.min(.75,(d+wr*.16)*a);","if(lit){const k=Math.min(.78,d*1.1+wr*.16),i=Math.min(.78,(d*1.1+wr*.16)*a);")
rep("const k=Math.min(.75,d+wr*.16),inn=","const k=Math.min(.78,d*1.1+wr*.16),inn=");rep("dark=Math.max(0,i-wr*a*.16);TT=","dark=Math.max(0,i-wr*a*.16)/1.1;TT=")
# Toll Road: the truck that runs was home after three quarters of a minute, and nobody stuck behind a car for a moment ever saw it again. It has a longer way to go, and its driver eases off once he can't see you any more
rep("const far=cMid(TIUC),path=roadRoute([{x:c.x,y:c.y},far]);const n=routeCar('truck',path,235,c.col,'ai')","const far=cMid(TIUC),path=roadRoute([{x:c.x,y:c.y},far,cMid(PSO)]);const n=routeCar('truck',path,235,c.col,'ai')")
rep("else if(c.ai&&c.ai.arrived)return'The runaway truck got away';continue}","else if(c.ai){if(c.ai.arrived)return'The runaway truck got away';const off=d>640;c.ai.v=off?150:235;if(off&&!s.eased){s.eased=1;toast(\"He thinks he's lost you. Catch him up\",'#9fd0ff')}}continue}")
# Dolly's dock is at the river mouth now, halfway down the smugglers' old course: they set out further upriver, so there is still a whole river to catch them on
rep("s.start=nearestWater(...PJ(-40.07332092,166.21397981),800)||","s.start=nearestWater(57300,27900,400)||nearestWater(...PJ(-40.07332092,166.21397981),800)||")
# the test bot inside the casino: it is already through the door, so it doesn't go round by the streets
# paved edges of the water, bridges and shore roads have a kerb: it holds a car that slides or rolls against it (one at full tilt still flies in).
# The new quays are longer than the old ones and Fred's ute kept rolling off them in mission 2.
rep("c.vx=fx*vf+rx*vr;c.vy=fy*vf+ry*vr;c.x+=c.vx*dt;c.y+=c.vy*dt;c.spd=vf;c.slip=slip;","c.vx=fx*vf+rx*vr;c.vy=fy*vf+ry*vr;c.x+=c.vx*dt;c.y+=c.vy*dt;c.spd=vf;c.slip=slip;if(vf>4||vf<-4||slip>4||slip<-4)kerb33(c,dt);")
rep("function carPhys(c,dt){","""const KERB33=(x,y)=>{if(tAt(x,y)&66)return true;for(let i=0;i<8;i++){const a=i*PI/4;if(tAt(x+Math.cos(a)*78,y+Math.sin(a)*78)&2)return true}if(typeof PORTS33!=='undefined')for(const p of PORTS33){const q=p.pl&&p.pl.zone;if(q&&x>p.pl.x+q[0]-60&&x<p.pl.x+q[2]+60&&y>p.pl.y+q[1]-60&&y<p.pl.y+q[3]+60)return true}return false};
function kerb33(c,dt){if(c.sink!==undefined||c.air>0||(c.alt||0)>.02||TY[c.t].boat||TY[c.t].fly||c.on32)return;const v=Math.hypot(c.vx,c.vy);if(v<4)return;const m=17,ux=c.vx/v*m,uy=c.vy/v*m;if(!inWaterAt(c.x+ux,c.y+uy)&&!inWaterAt(c.x,c.y))return;
 const px=c.x-c.vx*dt,py=c.y-c.vy*dt;if(inWaterAt(px,py)||!KERB33(px,py))return;const sx=Math.sign(c.vx)*m,sy=Math.sign(c.vy)*m,bx=inWaterAt(px+sx,py),by=inWaterAt(px,py+sy),both=!bx&&!by;let h=0;
 if(bx||both)h=Math.max(h,Math.abs(c.vx));if(by||both)h=Math.max(h,Math.abs(c.vy));if(h>350)return;if(bx||both){c.x=px;c.vx*=-.22}if(by||both){c.y=py;c.vy*=-.22}if(h>60&&!(c.kb33>GT)){c.kb33=GT+.35;sfx('crash',vol(c.x,c.y)*clamp(h/700,.08,.45));if(c===P.car)shake=Math.max(shake,Math.min(5,h/60))}}
function carPhys(c,dt){""")
rep("if(N.fst>=3&&!N.fpath&&d>200){","if(N.fst>=3&&!N.fpath&&d>200&&!(typeof casIn==='function'&&CAS.R&&casIn(P.x,P.y,0)&&casIn(goal.x,goal.y,0))){")
# nobody puts an umbrella up over a dog, and nobody holds one up while they ride along in a car
rep("for(const p of peds){if(p.cop||p.mis||p.st!=='walk'&&p.st!=='idle'||!p.npc&&!p.civ&&p.xu||!vis(p.x,p.y,20))continue;const h=h2(","for(const p of peds){if(p.dog||p.inCar||p.cop||p.mis||p.st!=='walk'&&p.st!=='idle'||!p.npc&&!p.civ&&p.xu||!vis(p.x,p.y,20))continue;const h=h2(")
# fists only means fists: while such a fight is on, a passing car shoves the fighters aside instead of knocking them out (Turbo kept getting run over)
rep("if(sp>75&&!p.npc&&cl>55&&","if(sp>75&&!p.npc&&!(M.fists&&p.mis&&p.gang)&&cl>55&&")
# Pratt's Patch: outside the station you stood there on foot, or in a shot-up car, with two cops already beside you, and .8 s of that is an arrest.
# Tony leaves his own car at the kerb now, and in this one mission it takes them twice as long to get hold of you.
rep("{n:\"Pratt's Patch\",who:'Tony',C:PSO,pay:1200,","{n:\"Pratt's Patch\",who:'Tony',C:PSO,pay:1200,arrT:1.6,boxT:4.5,maxHeat:2.05,")
rep("Stay close to it, then fight past two guards on the way out.\"","Stay close to it, then fight past two guards on the way out. Tony's own car waits at the kerb.\"")
rep("{k:'lose',txt:'Lose the cops',tick(){if(heat>2.05)heat=2.05}},","{k:'lose',txt:'Lose the cops',...getaway33(()=>cs),tick(){if(heat>2.05)heat=2.05}},")
# two police cars stand right where you have to go: whoever bumped one was arrested at the desk before the file was copied. Inside, nobody looks for you.
# And two stars stay two stars there: a third one flashed up for a moment and brought a helicopter that wouldn't leave.
rep("enter(s){s.p=0;s.need=Math.round(25*TIMER_K);toast(\"Drive's in. Stay close while it copies\",'#ffc93c')}","enter(s){s.p=0;s.need=Math.round(25*TIMER_K);const hot=stars()>0;heat=0;P.arrT=0;for(const c of cars)if(c.driver==='cop'&&!c.dead){c.chase=false;c.home=null;c.path=null;c.back=GT+40}toast(hot?\"Drive's in. Nobody looks for you at their own front desk\":\"Drive's in. Stay close while it copies\",'#ffc93c')}")
rep("heat=Math.min(5.99,heat+(w?base:base*.45)*mult)","heat=Math.min(M.act&&M.act.maxHeat||5.99,heat+(w?base:base*.45)*mult)")
rep("P.arrT>(P.car?1.3:.8)","P.arrT>(P.car?1.3:M.act&&M.act.arrT||.8)")
rep("\"Every car he's got is on you. Don't bring them here.\"","\"My car's at the kerb. Every car he's got is on you, so don't bring them here.\"")
rep("function roadNear(p,r){","""/* a car left at the kerb nearest to a door: it shows as the goal until you sit in it */
function getaway33(at){const on=s=>{const c=s.getaway;return c&&!c.dead&&!c.wreck&&!c.rm&&!P.car&&hyp(c.x-P.x,c.y-P.y)<600?c:null};return{
 enter(s){s.getaway=null;const p=at(),q=nearestEdgePt(p.x,p.y,420);if(!q)return;const e=EDGES[q.e],n=Math.hypot(p.x-q.x,p.y-q.y)||1,nx=(p.x-q.x)/n,ny=(p.y-q.y)/n;
  for(const f of[78,-78,108,-108,138,-138,0]){const x=q.x+e.ux*f+nx*36,y=q.y+e.uy*f+ny*36;if(!onGround(x,y)||hitWorld(x,y,12)||cars.some(c=>!c.rm&&(c.driver||c===P.car)&&hyp(c.x-x,c.y-y)<48))continue;
   const c=spawnCarRef('sports',{x,y},Math.atan2(nx,-ny),'#2a2733');c.hp*=1.8;c.max=c.hp;(M.a3cars=M.a3cars||[]).push(c);s.getaway=c;toast("Tony's car is at the kerb. Take it and go",'#7cfc9a');return}},
 tgt(){const c=on(this);if(c)return{x:c.x,y:c.y,car:1};const f=this.tgt;this.tgt=null;try{return objTarget()}finally{this.tgt=f}},
 txtf(){return on(this)?"Get in Tony's car and lose the cops":'Lose the cops'}}}
function roadNear(p,r){""")
# Bridge Job: on the last stretch the courier runs out of breath a little sooner
rep("(1-.3*clamp((s.legT-15)/40,0,1))","(1-.36*clamp((s.legT-8)/26,0,1))")
# ... and the test bot drove straight at him, into the wall in between, and stood there: it only drives at him when it can see him, goes round by road when he is far, and gets out when he is near
rep("if(s.leg==='run'&&s.cur&&s.cur.st!=='down'&&(P.car?!P.car.dead&&isLand(P.car)&&D(s.cur,P)>45:D(s.cur,P)>520)){I.veh='car';I.fight='none';I.to={x:s.cur.x,y:s.cur.y};if(P.car)I.custom=()=>{",
 "const see=s.leg==='run'&&s.cur&&los(P.x,P.y,s.cur.x,s.cur.y),far=s.cur?D(s.cur,P):0;if(s.leg==='run'&&s.cur&&s.cur.st!=='down'&&(P.car?!P.car.dead&&isLand(P.car)&&far>45&&(see||far>480):far>520&&(PB.A.lift33=findVeh(isLand,far>1100?700:260)))){I.veh='car';I.fight='none';I.to={x:s.cur.x,y:s.cur.y};if(P.car&&see)I.custom=()=>{")
# you get your breath back while you sit in something: after a minute behind the wheel you were still as winded as when you got in
rep("P.x=c.x;P.y=c.y;P.a=c.a;P.swim=0;if(c.wreck||c.rm)P.car=null;","P.x=c.x;P.y=c.y;P.a=c.a;P.swim=0;P.sta=Math.min(1,(P.sta??1)+dt*.22);if(c.wreck||c.rm)P.car=null;")
for f in ['wall33.js','port33.js','jobs33.js','farms33.js','level33.js','pond33.js','spots33.js','ahead33.js','night33.js','lost33.js',
  # the big side missions: what they share, then one file each
  'epic33.js','portjob33.js','saltrace33.js','cyclone33.js','fire33.js','contest33.js',
  # the street by Turbo's gym is shut while he fights
  'shut33.js']:
    if rd(f) and not GEO: s+='<script>\n'+rd(f)+'</script>\n'
if not GEO: s+='<script>\n'+rd('peaks33.js').split('/* EARLY / LATE */')[1]+'</script>\n'
i=h.rindex('</body>');h=h[:i]+'<!-- cities33 -->\n'+s+'<!-- /cities33 -->\n'+h[i:]
for q in bad: print('MISSING',q)
assert not bad
# the baked map squares belong to the old land: source/side28/fast28.py bakes them again afterwards
h=re.sub(r'/\*BAKE28\*/.*?/\*ENDBAKE28\*/',lambda _:'/*BAKE28*/const BAKED=null;/*ENDBAKE28*/',h,flags=re.S)
open(out,'w',encoding='utf-8',newline='').write(h);print('cities ok',len(h))
