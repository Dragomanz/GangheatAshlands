/* ================= GEOGRAPHY: the Fire Coast, about 20 km west to east =================
   Written in blueprint units (1 unit = 100 m, 200 x 150 units), turned into the engine's pseudo latitude/longitude,
   projected, then gently magnified around each city so the streets fit. Mount Caldor smokes in the middle. */
const FCS=300;/* px per blueprint unit before the city magnification */
const SL_L=1112*FCS;
const LATK=SL_L,LONK=SL_L*.7206;
const LIN=(la,lo)=>[(lo-166)*LONK,(-la-40)*LATK];
const FC=(u,v)=>[-40-v*FCS/LATK,166+u*FCS/LONK];
const FCI=(la,lo)=>[(lo-166)*LONK/FCS,(-la-40)*LATK/FCS];
const FCA=a=>a.map(q=>Array.isArray(q)?FC(q[0],q[1]):q);
/* [u,v,rx units,ry units,rot] -> [la,lo,rx km,ry km,rot] */
const FB=a=>a.map(([u,v,rx,ry,rot])=>[...FC(u,v),rx/10,ry/10,rot||0]);
const CDEF=(id,n,u,v,nx,ny,r0,D,off)=>{const[la,lo]=FC(u,v);return{id,n,la,lo,nx,ny,r0,D,off:off||[0,0]}};
/* the seven cities keep the engine's old ids under new names */
const CITY_DEF=[
 CDEF('pic','Kestrel',79,22,5,4,.35,1300,[0,500]),
 CDEF('chc','Brightwater',173,80,8,6,.5,2000,[-500,0]),
 CDEF('gmn','Redwell',92,76,4,3,.3,900),
 CDEF('zqn','Marrin Bay',17,100,6,5,.4,1500,[500,0]),
 CDEF('dud','Yarrowgate',142,123,7,5,.45,1700,[0,-300]),
 CDEF('ivc','Halden',117,116,6,5,.4,1500,[0,-200]),
 CDEF('pso','Port Solano',170,107,13,10,.6,2800,[0,-200])];
/* the towns with a small street grid of their own */
const MINOR_DEF=[
 CDEF('nsn','Kingsmere',157,114,3,2,.2,500),CDEF('ble','Surfside',174,91,2,2,.15,380,[-200,0]),CDEF('kai','Palmer Point',155,56,2,2,.15,380),
 CDEF('wsz','Reefhaven',141,38,2,2,.15,380,[0,200]),CDEF('hkk','Cobalt Ridge',122,56,2,2,.15,380),CDEF('tiu','Crossway',111,107,3,2,.2,500,[0,-150]),
 CDEF('ash','Opal Hollow',100,96,2,2,.15,380),CDEF('oam','Silverback',132,100,2,2,.15,380),CDEF('wka','Copperhead',92,52,2,2,.15,380),
 CDEF('tea','Garrow Gorge',84,36,2,2,.15,380),CDEF('gor','Goldstone',38,92,2,2,.15,380),CDEF('alx','Ironvale',36,50,2,2,.15,380),
 CDEF('crm','Kimber Crossing',58,36,2,2,.15,380),CDEF('bal','Wrenport',153,142,2,2,.12,300,[0,-100])];
const KM0=LATK/111.2;
const WARPS=CITY_DEF.concat(MINOR_DEF).map(c=>{const[x,y]=LIN(c.la,c.lo);return{x,y,r0:c.r0*KM0,D:c.D,lam:Math.max(1400,c.D*2.4)}});
function warp(x,y){let dx=0,dy=0;for(const w of WARPS){const ex=x-w.x,ey=y-w.y,r=hyp(ex,ey);if(r<1e-6||r>w.lam*7)continue;const d=w.D*Math.tanh(r/w.r0)*Math.exp(-r/w.lam);dx+=ex/r*d;dy+=ey/r*d}return[x+dx,y+dy]}
function inCity(C,x,y,m){return!!C&&x>C.x0-m&&x<C.x0+C.w+m&&y>C.y0-m&&y<C.y0+C.h+m}
const PROJ0=(la,lo)=>{const[x,y]=LIN(la,lo);return warp(x,y)};

/* the mainland coast, clockwise from the far west */
const COAST_LL=FCA([[14,62],[18,52],[26,47],[35,42],[45,36],[55,30],[62,22],[70,19],[78,17],[86,14],[92,13],[97,15],[100,20],[102,30],[106,36],[110,40],[114,40],[118,38],[120,30],[122,24],[124,16],[126,10],[129,7],[132,6],[134,11],[136,18],[138,25],[140,32],[145,38],[150,45],[155,52],[160,58],[165,65],[170,72],[174,77],[176,80],[178,86],[178,92],[176,99],[174,104],[174,108],[172,112],[170,115],
 [167,118],[164,122],[161,127],[158,130],[152,132],[146,130],[142,127],[138,130],[130,128],[124,125],[118,122],[114,117],[112,112],[108,116],[106,120],[100,116],[96,108],[88,106],[80,104],[70,104],[62,104],[54,106],[46,108],[38,113],[30,118],[22,122],[18,119],[16,114],[14,106],[13,98],[12,90],[11,82],[12,72]]);
const ISLAND_LL=[{n:'Wrenhold',p:FCA([[146,137],[149,135.8],[152,135.5],[155,135.8],[157,136.5],[159.5,138.5],[161,141],[160,143.8],[158,146],[155,147.4],[152,148],[149.4,147.4],[147,146],[145.6,143.6],[145,141],[145.3,139]])}];
/* harbours and inlets: water carved out of the land */
const CHAN_LL=[{n:'Kestrel Harbour',w:260,p:FCA([[84,24],[86,19],[87,14]])},{n:'Yarrowgate Bay',w:300,p:FCA([[143,127],[144,129],[144,132]])}];
/* lakes */
const LAKE_LL=[];
const LAKE_BLOBS=[];
/* rivers, mouth first. bed>0 = a wide dry gravel bed you can drive across */
const RIVER_LL=[
 {n:'Brightwater River',w:150,p:FCA([[177,83],[171,82],[166,78],[160,80],[152,74]])},
 {n:'Snowmelt Creek',w:110,p:FCA([[121,123],[122,110],[128,104],[138,106],[147,114]])},
 {n:'Gap River',w:90,p:FCA([[143,127],[145,121],[148,116]])},
 {n:'Marrin River',w:110,p:FCA([[13,101],[19,101],[24,99],[30,98]])},
 {n:'Kestrel River',w:120,p:FCA([[73,16],[76,24],[84,32],[90,40]])},
 {n:'Dry Creek',w:50,bed:360,p:FCA([[109,38],[108,46],[110,54]])},
 {n:'Kimber Creek',w:50,bed:320,p:FCA([[56,28],[58,36],[60,46]])}];
/* mountains: peaks scattered along ridgelines (r size px, h height 0..1, w spread km); area:1 fills a polygon */
const RANGE_LL=[
 {n:'Eastern Ranges',h:[.45,.82],r:[220,380],w:.5,step:.7,p:FCA([[134,30],[138,38],[142,44],[146,52],[150,60],[153,70],[156,80],[157,90],[158,98],[155,106],[152,112]])},
 {n:'Snowy Tops',area:1,h:[.55,.9],r:[230,380],p:FCA([[142,112],[148,110],[154,114],[152,121],[146,122]])},
 {n:'Sentinel Hills',h:[.22,.45],r:[200,320],w:.3,step:.8,p:FCA([[72,80],[79,79.5],[86,79]])},
 {n:'Ash Ridge',h:[.22,.46],r:[200,320],w:.3,step:.8,p:FCA([[112,77],[120,75.5],[128,74]])},
 {n:'Pinnacle Hills',h:[.18,.35],r:[180,280],w:.25,step:.85,p:FCA([[22,92],[23,102],[24,112]])}];
/* low rolling hills (soft relief, no big buildings) */
const HILL_LL=FB([[167,112,4,3],[120,110,6,4],[97,74,4,3],[150,140,5,4],[16,84,4,4],[70,101,6,2]]).map(q=>q.slice(0,4));
const GLACIER_LL=[];
/* ground cover: [lat,lon,rx km,ry km,rot] */
const FOREST_LL=FB([[80,26,10,6,0],[96,20,6,8,0],[60,30,8,5,20],[44,42,6,5,0],[124,20,5,7,0],[132,12,4,5,0],[163,95,6,10,0],[160,70,6,6,0],[152,140,6,4,0],[28,110,5,4,0],[150,125,5,3,0]]);
const FOREST_STRIP=[{w:.9,p:FCA([[146,50],[150,60],[154,72],[157,84],[158,96]])}];
const FOREST_POLY=[FCA([[40,44],[52,36],[62,26],[74,20],[86,16],[96,16],[100,24],[100,32],[90,32],[78,32],[66,38],[54,44],[44,50]]),
 FCA([[158,62],[166,68],[172,76],[170,86],[166,96],[162,102],[158,100],[158,86],[156,74]])];
const FARM_POLY=[FCA([[60,98],[80,97],[96,100],[104,104],[98,110],[86,104],[72,103],[62,103]]),
 FCA([[26,92],[36,88],[48,89],[56,94],[52,103],[40,106],[30,104],[24,99]]),
 FCA([[124,112],[134,108],[146,108],[150,118],[140,120],[130,119]])];
const FARM_LL=FB([[106,112,4,3,0],[140,118,4,3,0]]);
const VINE_LL=FB([[119.5,110,6,4,0],[26,104,4,3,20],[130,114,3,2,0]]);
/* the outback: red-gold scrub across the middle of the map */
const TUSSOCK_POLY=[FCA([[42,58],[54,50],[66,44],[80,40],[96,40],[110,44],[124,46],[136,48],[142,58],[146,72],[146,86],[140,96],[128,98],[114,98],[104,92],[96,92],[84,94],[70,94],[58,90],[46,86],[38,80],[34,70]])];
/* towns along the highways: [name, lat, lon, flags]  j = wharf, l = lighthouse */
const TOWN_LL=[['Bluewater Bay',...FC(40,109),'j'],['Longplain Roadhouse',...FC(70,100)],['Caldor Springs',...FC(97.4,73)],['Sentinel Rock',...FC(76,86)],['Coral Wall',...FC(150,42),'j'],['The Pinnacles',...FC(17,84)]];
const LIGHT_LL=[['Cape Wren Light',...FC(159,145)],['Kestrel Head Light',...FC(92,14)],['Marrin Point Light',...FC(12,86)],['Solano Heads Light',...FC(177,96)]];
/* highways: from/to = city id, 'j' junction on an earlier highway, or 'pt' dead end. p = waypoints (town names or [lat,lon]) */
const HWY_LL=[
 /* the coast loop */
 {n:'Coast Highway',f:'zqn',t:'tiu',p:FCA([[26,107],[32,109],'Bluewater Bay',[48,106],[56,103],[64,101],'Longplain Roadhouse',[80,101],[90,103],[100,105]])},
 {n:'Coast Highway',f:'tiu',t:'ivc',p:[]},
 {n:'Coast Highway',f:'ivc',t:'dud',p:FCA([[124,119],[130,121],[136,122]])},
 {n:'Coast Highway',f:'dud',t:'pso',p:FCA([[150,124],[156,122],[160,118],[163,113]])},
 {n:'Coast Highway',f:'pso',t:'ble',p:FCA([[172,100]])},
 {n:'Coast Highway',f:'ble',t:'chc',p:FCA([[174,86]])},
 {n:'Coast Highway',f:'chc',t:'kai',p:FCA([[168,72],[164,66],[160,61]])},
 {n:'Coast Highway',f:'kai',t:'wsz',p:FCA([[150,50],[146,44]])},
 {n:'Coast Highway',f:'wsz',t:'pic',p:FCA([[134,42],[128,44],[120,46],[112,46],[104,40],[98,34],[92,30],[86,26]])},
 {n:'Coast Highway',f:'pic',t:'crm',p:FCA([[72,26],[66,30]])},
 {n:'Coast Highway',f:'crm',t:'alx',p:FCA([[50,40],[44,44]])},
 {n:'Coast Highway',f:'alx',t:'zqn',p:FCA([[28,56],[22,62],[18,72],[16,82],'The Pinnacles',[16,92]])},
 /* the Red Spine through the middle */
 {n:'Red Spine',f:'pic',t:'tea',p:FCA([[82,30]])},
 {n:'Red Spine',f:'tea',t:'wka',p:FCA([[88,44]])},
 {n:'Red Spine',f:'wka',t:'gmn',p:FCA([[92,60],[92,68]])},
 {n:'Red Spine',f:'gmn',t:'ash',p:FCA([[95,84],[98,90]])},
 {n:'Red Spine',f:'ash',t:'tiu',p:FCA([[104,100],[108,104]])},
 /* back roads */
 {n:'Goldstone Road',f:'zqn',t:'gor',p:FCA([[24,97],[30,95]])},
 {n:'Goldstone Road',f:'gor',t:{j:FC(70,100)},p:FCA([[48,94],[56,97],[64,99]])},
 {n:'Outback Way',f:'wka',t:'hkk',p:FCA([[100,53],[108,55],[115,56]])},
 {n:'Outback Way',f:'hkk',t:'kai',p:FCA([[130,56],[140,57],[148,56]])},
 {n:'Silver Road',f:'tiu',t:'oam',p:FCA([[116,105],[122,103],[127,101]])},
 {n:'Silver Road',f:'oam',t:'nsn',p:FCA([[138,101],[146,104],[152,108]])},
 {n:'Silver Road',f:'nsn',t:'pso',p:FCA([[161,110]])},
 {n:'Snowy Gap Road',f:'nsn',t:{j:FC(136,122)},p:FCA([[154,116],[150,118],[145,121],[140,123]])},
 {n:'Caldor Road',f:'gmn',t:{pt:FC(101,72)},p:FCA([[96,74],'Caldor Springs'])},
 {n:'Sentinel Track',f:'gmn',t:{pt:FC(77,86)},p:FCA([[86,80],[82,83]])},
 {n:'Salt Lake Track',f:'ash',t:{pt:FC(110,94)},p:FCA([[105,95]])},
 {n:'Cobalt Track',f:'hkk',t:{pt:FC(118,84)},p:FCA([[121,64],[120,74]])},
 {n:'Coral Road',f:'wsz',t:{pt:FC(150,42)},p:FCA([[145,40]])}];
/* railways */
const RAIL_LL=[
 {n:'The Red Line',f:'tiu',t:'pic',p:FCA([[104,96],[98,88],[95,80],[94,68],[90,56],[88,44],[84,32]])},
 {n:'Westlander',f:'zqn',t:'tiu',p:FCA([[26,95],[36,93],[48,93],[60,96],[74,99],[88,102],[100,104]])},
 {n:'East Coast Line',f:'ivc',t:'chc',p:FCA([[128,119],[140,121],[152,120],[160,116],[167,112],[171,100],[172,92]])}];
