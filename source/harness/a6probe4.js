(()=>{const L=(...a)=>console.log(...a);
let s='';for(let y=1500;y<=10500;y+=300){let row=String(y).padStart(6)+' ';for(let x=17000;x<=29000;x+=300){row+=boatBlocked(x,y)?(onGround(x,y)?'#':'b'):'.'}s+=row+'\n'}L(s);
const V=VOLC;let best=[];for(let i=0;i<NODES.length;i++){const d=hyp(NODES[i].x-V.x,NODES[i].y-V.y);if(d<1700)best.push([d|0,i,NODES[i].x|0,NODES[i].y|0])}best.sort((a,b)=>a[0]-b[0]);L('volc nodes',JSON.stringify(best.slice(0,12)));
const p=roadRoute([{x:28615,y:22320},{x:best[0][2],y:best[0][3]}]);L('route',p.length,JSON.stringify(p.map(i=>[NODES[i].x|0,NODES[i].y|0])));
})();
