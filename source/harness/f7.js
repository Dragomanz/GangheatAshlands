const log=(...a)=>console.log(...a);
(function(){let T=1000;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){log('ERR',e.message,e.stack.split('\n')[1])}}}}
__NULL=true;startGame(false);frames(5);
TALK.on=true;TALK.lines=[['Rook',"(on the phone) Halden. Margaret Ashby's wine country.",''],['Fred',"(on the radio) On the roof.",''],['Dez','Hi','']];TALK.i=0;TALK.t=0;TALK.cine=null;frames(3);
log('talk',JSON.stringify(TALK.lines.map(L=>[L[1],L.via])));TALK.i=1;frames(2);TALK.on=false;M.talkDone=true;frames(2);
const R={pts:[[P.x,P.y],[P.x+900,P.y],[P.x+900,P.y+1500]]};log('slice',routeSlice(R,3000).length,'GGH',GGH.on);
const F=officeF();M.a6F=F;P.x=F.x;P.y=F.y;log('inside',inside(),'room',P.room);frames(3);log('gps',GPS.main,GPS.way);toggleMap();log('mapOpen',mapOpen);
M.a6F=null;log('inside after',inside());
let b=null;for(let y=P.y-2000;y<P.y+2000&&!b;y+=30)for(let x=P.x-2000;x<P.x+2000;x+=30)if(hitWorld(x,y,1)){b={x,y};break}
log('bld',b&&Math.round(b.x),b&&Math.round(b.y));if(b){cheatTeleport(b.x,b.y);log('tp',Math.round(P.x),Math.round(P.y),'hit',!!hitWorld(P.x,P.y,14),'dist',Math.round(hyp(P.x-b.x,P.y-b.y)))}
M.a6F=F;P.x=F.x;P.y=F.y;const px=P.x;cheatTeleport(px+3000,P.y);log('tp indoors moved',P.x!==px);M.a6F=null;
frames(30);log('done');
})();
