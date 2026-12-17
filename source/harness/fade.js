const{makeRec}=require('./rec.js');const R=require('./run.js');R.sb.__makeRec=makeRec;
R.run('__NULL=true;startGame(false)');
const out=R.run(`(function(){const res=[];let t=1000;performance.now=()=>t;ctx=__makeRec({width:960,height:420});W=960;H=420;state='play';P.room=null;
 const stopA=()=>{const o=ctx.ops.filter(o=>JSON.stringify(o).includes('rgba(3,3,6'));const s=JSON.stringify(o[o.length-1]||'');const m=s.match(/rgba\\(3,3,6,([0-9.]+)\\)/);return m?m[1]:'none'};
 M.dark=1;for(let i=0;i<14;i++){t+=100;xScreen();res.push('in dark='+M.dark+' '+((i+1)*.1).toFixed(1)+'s A='+A2DK.toFixed(2)+' edge='+stopA())}
 M.dark=0;for(let i=0;i<12;i++){t+=100;xScreen();res.push('out '+((i+1)*.1).toFixed(1)+'s A='+A2DK.toFixed(2)+' edge='+stopA())}
 return res.join('\\n')})()`);
console.log(out);
