'use strict';
/* freeze finder, part two: time spent in each main part of the game, frame by frame. For a slow frame,
   the G overlay names the parts that took longest (phTake is called once per frame). */
const PHT={};
const PHX={u:0,r:0};
function phTake(jm){let out='';if(jm>18){const e=Object.entries(PHT).filter(q=>q[1]>=2).sort((a,b)=>b[1]-a[1]).slice(0,3);out='update '+PHX.u.toFixed(0)+', draw '+PHX.r.toFixed(0)+(e.length?', '+e.map(q=>q[0]+' '+q[1].toFixed(0)).join(', '):'')}for(const k in PHT)PHT[k]=0;PHX.u=PHX.r=0;return out}
/* the whole update and the whole drawing are timed apart from the named parts, so time that no named part explains still shows */
{for(const[n,k]of[['update','u'],['render','r']]){const f=window[n];if(typeof f!=='function')continue;window[n]=function(){const a=performance.now();try{return f.apply(this,arguments)}finally{PHX[k]+=performance.now()-a}}}}
{const PHN={playerUpd:'Dez',pedUpd:'people',carPhys:'car physics',aiDrive:'traffic',copDrive:'cops',boatAI:'boats',missionUpd:'mission',fogUpd:'fog',gpsUpd:'gps',weatherUpd:'weather',zonesUpd:'zones',turfUpd:'turf',trainUpd:'trains',sunUpd:'sun',jobUpd:'jobs',heliUpd:'heli',bulletUpd:'bullets',pickupUpd:'pickups',eggsUpd:'eggs',xUpd:'extras',callUpd:'calls',
  drawTerrain:'ground',drawRoads:'roads',drawB:'buildings',drawCar:'cars',drawPed:'people draw',drawPlayer:'Dez draw',drawTree:'trees',drawVolcLive:'volcano',drawBoatsLayer:'boats draw',hud:'hud',miniBlit:'minimap',callDraw:'phone',drawRouteWorld:'route',drawTrain:'train draw',
  ggRoofSprite:'new roofs',txSprite:'text pictures',turnPanel:'turn panel',ggRoofLight:'roof light',ggCarSprite:'new cars',ggTreeSprite:'new trees',ggShadowSprite:'new shadows',spawnTraffic:'spawn cars',spawnPed:'spawn people',lazyRun:'streets'};
 for(const n in PHN){const f=window[n];if(typeof f!=='function')continue;const lab=PHN[n];PHT[lab]=0;
  window[n]=function(){const a=performance.now();try{return f.apply(this,arguments)}finally{PHT[lab]+=performance.now()-a}}}}
