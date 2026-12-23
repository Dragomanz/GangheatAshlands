/* ================= pay29: rent =================
   Your properties pay two and a half times the rent they did. (Shifts, surfing, hides, stunts, discoveries, opals and car sales
   are raised where they are paid, in fix29.py; the prison break and the muster in side28.) */
try{for(const q of PROPS)if(!q.r29){q.r29=1;q.inc=Math.round(q.inc*2.5/10)*10}console.log('pay29: ready')}catch(e){console.warn('pay29',e)}
