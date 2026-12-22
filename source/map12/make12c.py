# Stage c of the 1.2x preview: terrain-height lifts, furthest-point-from-sea marker, easier missions, landmarks.
import sys,re,json
src,dst=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf-8').read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    if n!=cnt: raise SystemExit('expected %d of %r, found %d'%(cnt,a[:80],n))
    s=s.replace(a,b)

# ---------- JS-aware brace matching ----------
def match(s,i):
    """s[i] is an opening bracket; return index of its partner."""
    op=s[i];cl={'{':'}','(':')','[':']'}[op];d=0;k=i;n=len(s)
    while k<n:
        c=s[k]
        if c in '\'"':
            q=c;k+=1
            while s[k]!=q:
                if s[k]=='\\':k+=1
                k+=1
        elif c=='`':
            k+=1
            while s[k]!='`':
                if s[k]=='\\':k+=1
                elif s[k]=='$' and s[k+1]=='{':k=match(s,k+1)
                k+=1
        elif c=='/' and s[k+1]=='*':k=s.index('*/',k+2)+1
        elif c in '{([':d+=1
        elif c in '})]':
            d-=1
            if d==0:return k
        k+=1
    raise ValueError('unbalanced')

VIS=re.compile(r'vis\(([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\.x,\1\.y\b')
def lift_ifs(t):
    """wrap every `if(...vis(A.x,A.y...)...){...}` block in a terrain lift at A"""
    out=[];k=0;n=len(t)
    while k<n:
        j=t.find('if(',k)
        if j<0:out.append(t[k:]);break
        if j>0 and (t[j-1].isalnum() or t[j-1] in '_$'):
            out.append(t[k:j+3]);k=j+3;continue
        pe=match(t,j+2);cond=t[j+3:pe];m=VIS.search(cond)
        if m and pe+1<n and t[pe+1]=='{':
            be=match(t,pe+1);inner=lift_ifs(t[pe+2:be]);a=m.group(1)
            out.append(t[k:pe+2]+'const __z=zIn('+a+'.x,'+a+'.y);try{'+inner+'}finally{zOut(__z)}}');k=be+1
        else:
            out.append(t[k:pe+1]);k=pe+1
    return ''.join(out)

def lift_fn_ifs(sig):
    """apply lift_ifs to the body of the function whose source starts with sig"""
    global s
    i=s.index(sig);b=s.index('{',i+len(sig)-1);e=match(s,b)
    body=lift_ifs(s[b+1:e]);s=s[:b+1]+body+s[e:]

def lift_fn(sig,xe,ye):
    """lift a whole function body at (xe,ye)"""
    global s
    i=s.index(sig);b=i+len(sig)-1;assert s[b]=='{';e=match(s,b)
    s=s[:b+1]+'const __z=zIn('+xe+','+ye+');try{'+s[b+1:e]+'}finally{zOut(__z)}'+s[e:]

# ===== 1. everything sits on the raised ground =====
# canopy crowns: each 512 square is drawn as four 256 cells, each bent to the ground under it like the ground tiles
rep("window.canopyDraw=function(){",
"""/* 1.2x preview: crowns follow the raised ground. A square is drawn as four ground cells, each stretched to the
   lifted corners exactly the way the ground tiles are, so crowns stay over their trunks on hills */
const cvLift=(cv,ax,ay)=>{if(typeof GGH==='undefined'||!GGH.on){ctx.drawImage(cv,ax,ay,CZ,CZ);return}
 const G=256,st=G/ELS,ss=cv.width/CZ,A=WMX.a,E=WMX.e,F=WMX.f,cx=cam.x,cy=cam.y;
 for(let dj=0;dj<2;dj++)for(let di=0;di<2;di++){const x0=ax+di*G,y0=ay+dj*G,ei=Math.round(x0/ELS),ej=Math.round(y0/ELS),sx=di*G*ss,sy=dj*G*ss;
  if(ei<0||ej<0||ei+st>=ELW||ej+st>=ELH){ctx.drawImage(cv,sx,sy,G*ss,G*ss,x0,y0,G,G);continue}
  const k=ej*ELW+ei,a=EL[k],b=EL[k+st],c=EL[k+st*ELW],d=EL[k+st*ELW+st];
  if(Math.max(a,b,c,d)<1.5){ctx.drawImage(cv,sx,sy,G*ss,G*ss,x0,y0,G,G);continue}
  const x1=x0+G,y1=y0+G,za=1+a*ZK,zb=1+b*ZK,zc=1+c*ZK,zd=1+d*ZK,
   p00x=cx+(x0-cx)*za,p00y=cy+(y0-cy)*za,p10x=cx+(x1-cx)*zb,p10y=cy+(y0-cy)*zb,p01x=cx+(x0-cx)*zc,p01y=cy+(y1-cy)*zc,p11x=cx+(x1-cx)*zd,p11y=cy+(y1-cy)*zd;
  const tw=Math.abs(p00x+p11x-p10x-p01x)+Math.abs(p00y+p11y-p10y-p01y);
  if(tw<2.5){const ux=(p10x-p00x+p11x-p01x)/2,uy=(p10y-p00y+p11y-p01y)/2,vx=(p01x-p00x+p11x-p10x)/2,vy=(p01y-p00y+p11y-p10y)/2,ox=(p00x+p10x+p01x+p11x)/4-(ux+vx)/2,oy=(p00y+p10y+p01y+p11y)/4-(uy+vy)/2;
   ctx.save();ctx.setTransform(A*ux/G,A*uy/G,A*vx/G,A*vy/G,A*ox+E,A*oy+F);ctx.drawImage(cv,sx-ss,sy-ss,(G+2)*ss,(G+2)*ss,-1,-1,G+2,G+2);ctx.restore()}
  else ggTri(cv,ss,sx,sy,G,.75,A,E,F,p00x,p00y,p10x,p10y,p01x,p01y,p11x,p11y)}};
window.canopyDraw=function(){""")
rep("else ctx.drawImage(c.cv,ax,ay,CZ,CZ)}","else cvLift(c.cv,ax,ay)}")
rep("for(const[i,j,c]of near)ctx.drawImage(c.cv,i*CZ,j*CZ,CZ,CZ);","for(const[i,j,c]of near)cvLift(c.cv,i*CZ,j*CZ);",2)
# the see-through circle round you sits where you are drawn
rep("const t=P.car||P,px=t.x,py=t.y,R1=P.car?110:80,R2=R1+45;","const t=P.car||P,__k=1+gz(t.x,t.y),px=cam.x+(t.x-cam.x)*__k,py=cam.y+(t.y-cam.y)*__k,R1=P.car?110:80,R2=R1+45;")
# the clip box round the near squares must hold their lifted crowns too
rep("ctx.save();ctx.beginPath();ctx.rect(bx0,by0,bx1-bx0,by1-by0);ctx.arc(px,py,R2,0,TAU,true);","ctx.save();ctx.beginPath();ctx.rect(bx0-900,by0-900,bx1-bx0+1800,by1-by0+1800);ctx.arc(px,py,R2,0,TAU,true);")
# lone trees and creek gums
rep("ggStampTree(ctx,ggTreeSprite(kd,cl,20,vv,1),x,y,r,0);","{const __z=zIn(x,y);try{ggStampTree(ctx,ggTreeSprite(kd,cl,20,vv,1),x,y,r,0)}finally{zOut(__z)}}")
# the world's own spots: statues, gulls, penguins, curiosities, villages, outback animals, kills
for sig in ['function eggsDrawGround(){','function eggsDrawAir(){','function eggsGround12(S){','function eggsAir12(S){','function ground(){const S=E.s;','function air(){const S=E.s;','function drawVillages(){']:
    lift_fn_ifs(sig)
for sig,xe,ye in [('function drawAn(a){','a.x','a.y'),('function drawCarc(c){','c.x','c.y'),('function drawDown(c){','c.x','c.y'),('function drawStatue(S,kind){','S?S.x:0','S?S.y:0')]:
    lift_fn(sig,xe,ye)

# canopy: no crowns where a mountain or landmark is painted over the ground's trees
rep("function crowns(i,j){","""let PKG=null;function inPkFoot(x,y){if(typeof PEAKS==='undefined')return false;if(!PKG){PKG=new Map();for(const p of PEAKS){let R,poly=null;
  if(p.lm==='crater')R=p.L.Rr+420;else if(p.lm==='mono'||p.lm==='wave')R=Math.max(p.L.len,p.L.wid)*.62;else{R=p.r*1.6;poly=peakPoly({...p,r:p.r*(p.lm?1.3:1.55)},p.lm?3:1)}
  const cx=p.lm==='crater'||p.lm==='mono'||p.lm==='wave'?p.L.x:p.x,cy=p.lm==='crater'||p.lm==='mono'||p.lm==='wave'?p.L.y:p.y,q={p,poly,R,cx,cy};
  for(let i=Math.floor((cx-R)/1024);i<=Math.floor((cx+R)/1024);i++)for(let j=Math.floor((cy-R)/1024);j<=Math.floor((cy+R)/1024);j++){const k=i*100003+j;let l=PKG.get(k);if(!l)PKG.set(k,l=[]);l.push(q)}}}
 const l=PKG.get(Math.floor(x/1024)*100003+Math.floor(y/1024));if(!l)return false;
 for(const q of l){if(Math.abs(x-q.cx)>q.R||Math.abs(y-q.cy)>q.R)continue;if(!q.poly){if(q.p.lm==='crater'){if(hyp(x-q.cx,y-q.cy)<q.R)return true;continue}
   const L=q.p.L,c=Math.cos(L.ang),s=Math.sin(L.ang),u=((x-L.x)*c+(y-L.y)*s)/(L.len*.58),v=(-(x-L.x)*s+(y-L.y)*c)/(L.wid*.58);if(Math.pow(Math.abs(u),2.7)+Math.pow(Math.abs(v),2.7)<1)return true;continue}
  let inside=false;const P2=q.poly;for(let a=0,b=P2.length-1;a<P2.length;b=a++){const[xa,ya]=P2[a],[xb,yb]=P2[b];if((ya>y)!==(yb>y)&&x<(xb-xa)*(y-ya)/(yb-ya)+xa)inside=!inside}if(inside)return true}
 return false}
function crowns(i,j){""")
rep("if(inRiver(x,y,r))continue;","if(inRiver(x,y,r))continue;if(inPkFoot(x,y))continue;")
rep("if(inRiver(x,y,12))continue;const rr2","if(inRiver(x,y,12))continue;if(inPkFoot(x,y))continue;const rr2")
rep("if(tAt(x,y)&(2|64))continue;\n   if(S.block&&S.block(x,y,12))continue;lone.push(","if(tAt(x,y)&(2|64))continue;if(inPkFoot(x,y))continue;\n   if(S.block&&S.block(x,y,12))continue;lone.push(")

# the stamina ring round you sits where you are drawn
i=s.index("if(P.sta!==undefined&&P.sta<.995){");b=s.index('{',i+30);e=match(s,b)
s=s[:b+1]+'const __z=zIn(P.x,P.y);try{'+s[b+1:e]+'}finally{zOut(__z)}'+s[e:]

# ===== 2. the furthest point from the sea replaces the most isolated place =====
i=s.index("/* the most isolated place: the heart of the country.");j=s.index("console.log('iso23: most isolated place'",i);j=s.index("})();",j)+5
s=s[:i]+open('/tmp/sz/js/iso24.js',encoding='utf-8').read().strip()+s[j:]

# ===== 3. landmarks =====
rep("PEAKS.push({x,y,r,h:1,s:Math.floor(rnd()*1e6),n,rg:'named'})}}","PEAKS.push({x,y,r,h:1,s:Math.floor(rnd()*1e6),n,rg:'named'})}\n"+open('/tmp/sz/js/lm_peaks.js',encoding='utf-8').read()+"}")
# landmarks keep their shape where roads pass (they were placed clear of them)
rep("for(let i=PEAKS.length-1;i>=0;i--){const p=PEAKS[i];\n if(nearCity(p.x,p.y,p.r*.55+260)","for(let i=PEAKS.length-1;i>=0;i--){const p=PEAKS[i];if(p.lm)continue;\n if(nearCity(p.x,p.y,p.r*.55+260)")
rep("drawPeak=(0,eval)('('+ps+')')}","drawPeak=(0,eval)('('+ps+')')}\n"+open('/tmp/sz/js/lm_draw.js',encoding='utf-8').read()+"\n")

# the ground painter sends a whole rock or crater to its first peak only, with room for all of it
rep("for(const p of PEAKS){const m=p.r*1.8;if(p.x+m<x0||p.x-m>x0+w||p.y+m<y0||p.y-m>y0+h)continue;drawPeak(g,p,det);yield}",
 "for(const p of PEAKS){const U=p.L&&(p.lm==='mono'||p.lm==='wave'||p.lm==='crater');if(U&&p.lk)continue;const m=U?p.L.R+500:p.r*1.8,qx=U?p.L.x:p.x,qy=U?p.L.y:p.y;if(qx+m<x0||qx-m>x0+w||qy+m<y0||qy-m>y0+h)continue;drawPeak(g,p,det);yield}")
# 4WD tracks stop short of the landmarks instead of running over the rock
rep("TRAILS.length)}\ngeoTrails();\n","TRAILS.length)}\nif(typeof LMK!=='undefined'&&LMK.length&&typeof TRAILS!=='undefined'){const inL=(x,y)=>LMK.some(L=>Math.abs(x-L.x)<L.R+200&&hyp(x-L.x,y-L.y)<L.R+150);for(let i=TRAILS.length-1;i>=0;i--){const T=TRAILS[i],k=T.pts.findIndex(([x,y])=>inL(x,y));if(k<0)continue;T.pts=T.pts.slice(0,Math.max(0,k-1));if(T.pts.length<6)TRAILS.splice(i,1)}}\ngeoTrails();\n")

# easier missions: more room before an escort, a tail or Kessler counts as lost
rep("if(d>(s.farD||1800)){M.escortFar+=dt;if(M.escortFar>(s.farT||14))","if(d>(s.farD||1800)*(M.eased?1.25:1)){M.escortFar+=dt;if(M.escortFar>(s.farT||14)*(M.eased?1.5:1))")
rep("if(d>820){M.tailFar+=dt;if(M.tailFar>(s.lose||7))","if(d>820*(M.eased?1.2:1)){M.tailFar+=dt;if(M.tailFar>(s.lose||7)*(M.eased?1.4:1))")
rep("if(d>C2.ro+700)return'Kessler escaped the pit'","if(d>C2.ro+(M.eased?950:700))return'Kessler escaped the pit'")

# ===== 4. buildings, landmark notes, easier missions =====
k=s.rindex('</script>')
s=s[:k]+'</script>\n<script>\n'+open('/tmp/sz/js/end12c.js',encoding='utf-8').read()+'\n'+s[k:]

open(dst,'w',encoding='utf-8').write(s)
print('make12c ok',len(s))
