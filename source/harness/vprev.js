const fs=require('fs');const{makeRec}=require('./rec.js');const R=require('./run.js');const out='/tmp/vprev';fs.mkdirSync(out,{recursive:true});R.sb.__makeRec=makeRec;
function shot(name,code){R.sb.__g=makeRec({width:960,height:420});R.run(code);fs.writeFileSync(out+'/'+name+'.json',JSON.stringify({w:960,h:420,bg:'#202028',ops:R.sb.__g.ops,clips:R.sb.__g.clips}))}
R.run('__NULL=true;startGame(false)');
const lines={nan:"['Nan',\"Eat something before you go out there.\",'']",vale:"['Vale',\"(on the phone) The readings are wrong. Somebody buried the reports.\",'']",fred:"['Fred',\"(on the radio) I'm on the casino roof in this rain.\",'']",valeplain:"['Vale',\"The volcano isn't sleeping, Dez.\",'']"};
for(const k in lines)shot(k,`(function(){ctx=__g;W=960;H=420;GT=7;TOUCH=false;TALK.on=true;TALK.cine=null;TALK.lines=[${lines[k]}];TALK.i=0;TALK.t=30;drawTalk()})()`);
