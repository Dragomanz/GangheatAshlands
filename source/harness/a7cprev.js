const fs=require('fs');const{makeRec}=require('./rec.js');
const R=require('./run.js');const out='/tmp/a7cprev';fs.mkdirSync(out,{recursive:true});R.sb.__makeRec=makeRec;
function shot(name,w,h,code){R.sb.__g=makeRec({width:w,height:h});R.run(code);fs.writeFileSync(out+'/'+name+'.json',JSON.stringify({w,h,bg:'#000',ops:R.sb.__g.ops,clips:R.sb.__g.clips}))}
for(const[k,LN]of[['endA','A7EPI_A'],['endB','A7EPI_B'],['arrest','A7END_A'],['calloway',null]])for(const[sh,li]of[['wide',0],['cu',1]])shot(k+'-'+sh,960,540,`(function(){const sc=SCENES['${k}'];let lines=${LN||'null'};if(!lines){const m=MIS.find(q=>q.n==='The Convoy');lines=m.steps().find(s=>s.cine==='${k}').lines}
 ctx=__g;W=960;H=540;GT=7;CINE.shots=[];CINE.shots[${li}]='${sh}';CINE.st={};SETS[sc.set](__g,W,H);
 const lay=cineLayout(sc,lines,${li},1.5);if(lay.bg!=='full')bokeh(sc,1.5,lay.bg==='blur');
 for(const a of lay.A){if(a.chair){chair(ctx,a);continue}const c=CAST[a.n];if(!c)continue;if(a.back){backBust(ctx,c,{x:a.x,y:a.y,s:a.s,rim:sc.rim,side:a.side});continue}bust(ctx,c,{x:a.x,y:a.y,s:a.s,yw:a.yw,talk:false,expr:a.expr,t:1.5,key:sc.key,rim:sc.rim,keyc:sc.keyc,look:a.look,st:{},dt:.016})}
 cineFX(sc,1.5);ctx.fillStyle=sc.tint;ctx.fillRect(0,0,W,H);const bh=cineBars(1);titleCard(sc,2,bh);const L=lines[${li}];const c=CAST[L[0]];cineSub(L[0],L[1],9,bh,c?c.tag:'#ffc93c')})()`);
console.log('done');
