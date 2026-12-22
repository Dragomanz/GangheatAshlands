# 1.2x preview, round 2: on top of make12.py output. Mission spots carried over, a lighthouse town at the cape, iso marker.
import json,sys,re
src,dst=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf-8').read()
LL=json.load(open('/tmp/sz/litll.json'))
def rep(a,b,count=None):
    global s
    n=s.count(a);assert n>=1,(a,n)
    if count is not None:assert n==count,(a,n,count)
    s=s.replace(a,b)
def pj(x,y):la,lo=LL['%s,%s'%(int(float(x)),int(float(y)))];return 'PJ(%r,%r)'%(la,lo)
# --- mission spots written as fixed map positions in v1.6: carried to the same real place on the bigger map
pat=re.compile(r'\[\s*(\d{4,5})\s*,\s*(\d{4,5})\s*\]|\{\s*x\s*:\s*(\d{4,5})\s*,\s*y\s*:\s*(\d{4,5})|\(\s*(\d{4,5})\s*,\s*(\d{4,5})\s*([,)])')
def lift_block(name_start,name_end):
    global s
    i=s.index(name_start);j=s.index(name_end,i) if name_end else len(s)
    blk=s[i:j];n=[0]
    def f(m):
        if m.group(1):n[0]+=1;return pj(m.group(1),m.group(2))
        if m.group(3):
            x,y=m.group(3),m.group(4)
            if int(y)>=48120:return m.group(0)  # below-the-map rooms: handled separately
            n[0]+=1;return '{x:%s[0],y:%s[1]'%(pj(x,y),pj(x,y))
        n[0]+=1;return '(...%s%s'%(pj(m.group(5),m.group(6)),m.group(7))
    blk2=pat.sub(f,blk);s=s[:i]+blk2+s[j:];return n[0]
tot=0
for a in ['act3m','act5m','act6m']:pass
# find the mission source blocks by unique markers
markers=[("function a3water","{n:'"),]
# simpler: lift inside each known function/statement text
for frag in ["s.start=nearestWater(50250,24620,800)||nearestWater(51100,24850,1500);s.exit={x:55200,y:24400}",
             "s.exit={x:53900,y:25000}","s.skiB=nearestWater(51150,24850,1200)",
             "ISLANDS.find(i=>i.n==='Wrenhold')||{x:45037,y:43882","LIGHTS.find(l=>l.n==='Cape Wren Light')||{x:47023,y:44841",
             "a3ready({x:45526,y:45352},1400);const id=nearestNode(45526,45352,900);return id>=0?{x:NODES[id].x,y:NODES[id].y}:nearestLand(45526,45352,600)",
             "a5floor('prison',{x:44700,y:42950}","a3ready({x:28615,y:22320},1200);return a6node(28615,22320,900)",
             "a3ready({x:5200,y:30560},900);return nearestLand(5200,30560,400)",
             "a6shore(20900,5450,900)","a6floor('air',{x:24300,y:5900"]:
    assert s.count(frag)==1,(frag,s.count(frag))
    i=s.index(frag);n=[0]
    def f(m):
        if m.group(1):return pj(m.group(1),m.group(2))
        if m.group(3):p=pj(m.group(3),m.group(4));return '{x:%s[0],y:%s[1]'%(p,p)
        return '(...%s%s'%(pj(m.group(5),m.group(6)),m.group(7))
    new=pat.sub(f,frag);s=s[:i]+new+s[i+len(frag):];tot+=1
# the Croc Country buoy course
i=s.index("function crocCourse(){return a6memo('course',()=>{const raw=[");j=s.index("]];",i)+2
blk=s[i:j];blk2=re.sub(r'\[(\d{4,5}),(\d{4,5})\]',lambda m:pj(m.group(1),m.group(2)),blk);s=s[:i]+blk2+s[j:];tot+=1
# Bridge Job: only the bridges east of the marina
rep("a3bridges().filter(b=>b.x>49900)","a3bridges().filter(b=>b.x>%s[0])"%pj(49900,24800),1)
# Viper Tower rooms sit in the dark strip below the map, which moves down with the map
for a in ["y:51850,w:900,h:560}","roof:{x:3950,y:49350,","pent:{x:3950,y:50300,"]:pass
rep("y:51850,","y:51850+(WH-53120),",4)
rep("roof:{x:3950,y:49350,","roof:{x:3950,y:49350+(WH-53120),",1)
rep("pent:{x:3950,y:50300,","pent:{x:3950,y:50300+(WH-53120),",1)
print('mission spots carried over:',tot)
# Brightwater keeps its size, so on the bigger map the river ends up south of it; move the city 330 south so the river runs through it as in v1.6
rep("CDEF('chc','Brightwater',173,80,8,6,.5,2000,[-500,0])","CDEF('chc','Brightwater',173,80,8,6,.5,2000,[-500,330])",1)
# --- Tern Point: a lighthouse town at the northern cape and a road from Reefhaven
rep("['The Pinnacles',...FC(17,84)]];","['The Pinnacles',...FC(17,84)],['Tern Point',...FC(131.09,9.62)]];",1)
rep("['Solano Heads Light',...FC(177,96)]];","['Solano Heads Light',...FC(177,96)],['Tern Point Light',...FC(131.25,6.67)]];",1)
rep(" {n:'Gannet Bay Road',f:'bal',t:{pt:FC(150.6,137.4)},p:FCA([[150.4,139.4]])}];",
    " {n:'Gannet Bay Road',f:'bal',t:{pt:FC(150.6,137.4)},p:FCA([[150.4,139.4]])},\n {n:'Tern Point Road',f:'wsz',t:{pt:FC(131.1,10.4)},p:FCA([[134.19,32.83],[129.91,26.48],[130.27,18.81],[131.12,13.6]])}];",1)
# --- the most isolated place, worked out last
iso=open('/tmp/sz/src/iso23.js').read()
i=s.rfind('</body>');s=s[:i]+'<script>\n'+iso+'\n</script>\n'+s[i:]
open(dst,'w',encoding='utf-8').write(s);print('written',len(s))
# --- round 2b: fairness for the longer distances (only these two missions)
s=open(dst,encoding='utf-8').read()
def rep2(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
rep2("if(a3follow(v,s.ski)||s.legT>70){","if(a3follow(v,s.ski)||s.legT>84){/* 1.2x: the river leg is longer */")
rep2("if(v.hp<v.max*.55||s.legT>150){","if(v.hp<v.max*.55||s.legT>180){")
rep2("roadRoute([c,{x:29639,y:22065}])","roadRoute([c,{x:VOLC.x-811,y:VOLC.y+575}])/* 1.2x: the road up meets the volcano where it did in v1.6 */")
vr=open('/tmp/sz/src/vroad12.js').read()
i=s.rfind('<script>\n/* the most isolated place');assert i>0
s=s[:i]+'<script>\n'+vr+'\n</script>\n'+s[i:]
open(dst,'w',encoding='utf-8').write(s);print('fairness tweaks in')
