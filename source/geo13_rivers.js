/* rivers that wander: between their original bends, the stretches well away from towns, cities and river mouths
   get extra meander bends, so they wind across the plains and the hills grow up around them.
   The original bends are kept, so rivers through towns are exactly as they were. No random numbers. */
/* new rivers running inland from the new bays, winding round the ranges */
const GEO_NEW_RIVERS=[{n:'Fitzroy River',w:100,p:FCA([[38.2,45.8],[42,49],[46,52],[50,55.5],[53,59]])},{n:'Gascoyne River',w:80,p:FCA([[14.6,77],[19,75.5],[24,75],[29,76.5],[34,76]])},
 {n:'Mitchell River',w:90,p:FCA([[123,32.9],[126,34.5],[129,36.5],[131.5,39.5]])},{n:'Blackwood River',w:70,p:FCA([[22.4,117.6],[24.6,114.5],[27.5,112.5],[30,110.5]])},
 {n:'Goyder River',w:70,p:FCA([[95.5,19.4],[95.8,23],[94.5,26.5],[93,29.5]])},{n:'Wenlock River',w:70,p:FCA([[135.2,20.6],[132.5,22],[129.5,21.5],[127,23]])}];
for(const r of GEO_NEW_RIVERS)RIVERS.push({n:r.n,w:r.w,bed:0,p:r.p.map(PJP)});
function geoRivers(){const Z=CITY_DEF.concat(MINOR_DEF).map(d=>{const[x,y]=PJ(d.la,d.lo);return{x:x+d.off[0],y:y+d.off[1],r:Math.max(d.nx,d.ny)*240+1500}}).concat(TOWN_LL.map(t=>{const[x,y]=PJ(t[1],t[2]);return{x,y,r:900}}));
 const free=(x,y)=>{let f=1e9;for(const z of Z)f=Math.min(f,hyp(z.x-x,z.y-y)-z.r);return f};
 let n=0;RIVERS.forEach((Rv,ri)=>{const V=Rv.p,out=[V[0]];let s0=0;
  for(let i=0;i<V.length-1;i++){const a=V[i],b=V[i+1],L=hyp(b[0]-a[0],b[1]-a[1]);
   if(i>0&&free(a[0],a[1])>0&&free(b[0],b[1])>0&&s0>1500&&L>900){const nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L,amp=(Rv.bed?.7:1)*(170+Rv.w*1.7),lam=2300+Rv.w*5,m=Math.max(2,Math.round(L/260));
    for(let k=1;k<m;k++){const t=k/m,x=lerp(a[0],b[0],t),y=lerp(a[1],b[1],t),s=s0+L*t,env=Math.sin(PI*t),fz=clamp(free(x,y)/1000,0,1);
     const o=amp*env*fz*(Math.sin(TAU*s/lam+ri*1.7)*.75+(vnoise(s/950,ri*3+1,91)-.5)*1.1);out.push([x+nx*o,y+ny*o])}n++}
   out.push(b);s0+=L}
  Rv.p=out});console.log('geo13 rivers given meanders:',n,'stretches')}
geoRivers();

