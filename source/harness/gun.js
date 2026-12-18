const log=(...a)=>console.log(...a);
(function(){let T=1000,E=0;function frames(n){for(let i=0;i<n;i++){const q=__raf.splice(0);T+=16;for(const f of q){try{f(T)}catch(e){E++;if(E<6)log('ERR',e.message,(e.stack||'').split('\n').slice(1,4).join(' | '))}}}}
__NULL=true;startGame(false);frames(5);
log('M.idx',M.idx,'state',state,'menu',menu,'paused',paused,'talk',TALK.on,'cut',CUT.on);M.idx=40;menu=null;paused=false;TALK.on=false;CUT.on=false;frames(5);log('after',menu,paused,TALK.on,CUT.on,!!M.act);
const gz=ZONES.filter(z=>z.t==='enter');log('enter zones',gz.length,[...new Set(gz.map(z=>z.shop))].join(','));
function tryShop(z){P.alive=true;P.hp=100;heat=0;if(P.car){P.car.driver=null;P.car=null}
 menu=null;paused=false;const d=z.door;P.x=d.x;P.y=d.y;P.inZone=null;frames(3);
 if(!P.room){P.x=z.x+z.w/2;P.y=z.y+z.h/2;P.inZone=null;frames(3)}
 if(!P.room)return 'never entered menu='+menu+' paused='+paused+' talk='+TALK.on+' cut='+CUT.on+' alive='+P.alive+' inZone='+(P.inZone&&P.inZone.t);
 const r=SHOP_ROOMS[P.room.k];const ez=r.exitZ;let t=0;keys.KeyS=true;
 while(P.room&&t<8){frames(1);t+=.016}const t0=t;let re=0;for(let i=0;i<90;i++){frames(1);if(P.room)re++}keys.KeyS=false;for(let i=0;i<60;i++){frames(1);if(P.room)re++}if(!P.room&&re)return 'RE-ENTERED for '+re+' frames';if(P.room&&t0<8)return 'RE-ENTERED and stayed in';
 return P.room?('STUCK at '+Math.round(P.x-r.x)+','+Math.round(P.y-r.y)+' room h '+r.h+' exitZ y '+Math.round(ez.y-r.y)+' inZone '+(P.inZone&&P.inZone.t)+' menu '+menu+' paused '+paused):('out in '+t.toFixed(1)+'s')}
for(const z of gz){const res=tryShop(z);if(res.indexOf('out')!==0||z.shop==='guns')log(z.shop,(z.C&&z.C.n)||'',Math.round(z.x),Math.round(z.y),res)}
log('errors',E);
})();
