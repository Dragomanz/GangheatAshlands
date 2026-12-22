import json,sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf-8').read()
E=json.load(open('/tmp/sz/export300.json'))
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:60],s.count(a));s=s.replace(a,b)
# 1) the map 1.5x bigger: more blueprint pixels per unit; cities keep their size
rep('const FCS=300;','const FCS=360;/* 1.2x preview (was 300) */')
# 2) the coast: the finished v1.5 coast, bays included, carried over point by point through its real positions
coast=json.dumps(E['coast'],separators=(',',':'))
rep('const COAST=geoBays(coastDetail(COAST_LL,11,true));',
    '/* 1.2x preview: the v1.5 coast with its nine bays, carried over by real position so it grows with the map */\nconst GEO_COAST15='+coast+';\nconst COAST=GEO_COAST15.map(q=>PJ(q[0],q[1]));console.log("1.2x coast carried over",COAST.length);')
# 3) Spring Creek: search the same patch of the Iron Range, now further out
sp=E['spring']
rep('let best=null;for(let x=9700;x<=11200;x+=40)for(let y=18700;y<=19600;y+=40){',
    'let best=null;const SB=['+','.join('PJ(%s,%s)'%(a,b) for a,b in sp)+'],sx0=Math.min(...SB.map(q=>q[0])),sx1=Math.max(...SB.map(q=>q[0])),sy0=Math.min(...SB.map(q=>q[1])),sy1=Math.max(...SB.map(q=>q[1]));for(let x=sx0;x<=sx1;x+=40)for(let y=sy0;y<=sy1;y+=40){')
# 4) Ned's hut: same spot in the eastern forest, now further from Kingsmere
n=E['ned']
rep("S.ned=find(C.cx-3200,C.cy+600,","S.ned=find(...PJ(%s,%s),"%(n[0],n[1]))
open(dst,'w',encoding='utf-8').write(s);print('written',len(s))
