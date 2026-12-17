const{makeRec}=require('./rec.js');const R=require('./run.js');R.sb.__makeRec=makeRec;
R.run('__NULL=true;startGame(false)');
console.log(R.run(`(function(){const res=[];let t=1000;performance.now=()=>{return t};ctx=__makeRec({width:960,height:420});W=960;H=420;state='play';P.room=null;M.dark=1;
 for(let i=0;i<16;i++){t+=100;const a=A2DK;xScreen();res.push(a.toFixed(3)+'->'+A2DK.toFixed(3)+' t'+t+' kt'+A2DKt)}return res.join('\\n')})()`));
