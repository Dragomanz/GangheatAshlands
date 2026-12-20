/* ================= EXTRA OUTBACK ROADS (added late so the towns, shops and missions keep their places) ================= */
{const XHWY_LL=[
 {n:'SH8 Gunbarrel Road',f:'gor',t:'alx',p:FCA([[44,84],[47,74],[47.5,64],[44,56]])},
 {n:'SH7 Tanami Track',f:'gmn',t:'crm',p:FCA([[84,68],[76,58],[68,48],[62,41]])},
 {n:'SH9 Plenty Road',f:'gmn',t:{j:FC(118,84)},p:FCA([[100,80],[110,83]])},
 {n:'SH12 Gulf Road',f:'wka',t:{pt:FC(105.6,37.4)},p:FCA([[97,46],[101.5,42.5]])},
 {n:'SH11 Ochre Loop',f:'ash',t:{j:FC(82,83)},p:FCA([[94,92],[88,88]])},
 {n:'Roo Island Ferry Road',f:{j:FC(100,105)},t:{pt:FC(103,117)},p:FCA([[101.5,111]])},
 {n:'Gannet Bay Road',f:'bal',t:{pt:FC(150.6,137.4)},p:FCA([[150.4,139.4]])}];
 const XH=XHWY_LL.filter(h=>(typeof h.f!=='string'||CBY[h.f])&&(typeof h.t!=='string'||CBY[h.t])).map(h=>({n:h.n,from:end(h.f),to:end(h.t),p:h.p.map(PJP),x:1}));
 for(const H of XH){const inC=(e,p)=>e.c&&(C=>p[0]>C.x0-150&&p[0]<C.x0+C.w+150&&p[1]>C.y0-150&&p[1]<C.y0+C.h+150)(CBY[e.c]);H.p=H.p.filter(p=>!inC(H.from,p)&&!inC(H.to,p));
  for(let it=0;it<5;it++)for(const p of H.p){const v=seaPush(p[0],p[1],260);if(v){const l=hyp(v[0],v[1])||1;p[0]+=v[0]/l*90;p[1]+=v[1]/l*90}}}
 const isNew=new Set();
 XH.forEach(H=>{if(H.from.c&&cityNodeNear(CBY[H.from.c],0,0)<0||H.to.c&&cityNodeNear(CBY[H.to.c],0,0)<0){console.warn('XROAD NO NODES',H.n);return}
  const hi=HWYS.length;HWYS.push(H);
  const firstNear=H.p[0]||(H.to.j||H.to.pt||[CBY[H.to.c].cx,CBY[H.to.c].cy]);
  const a=endNode(H.from,firstNear),A=NODES[a];const lastNear=H.p.length?H.p[H.p.length-1]:[A.x,A.y];const b=endNode(H.to,lastNear),Bn=NODES[b];
  const wp=crSample([[A.x,A.y],...H.p,[Bn.x,Bn.y]],60);let prev=a;const list=[a];let acc=0;
  for(let k=1;k<wp.length;k++){acc+=hyp(wp[k][0]-wp[k-1][0],wp[k][1]-wp[k-1][1]);const last=k===wp.length-1;if(!last&&acc<330)continue;
   if(!last&&hyp(Bn.x-wp[k][0],Bn.y-wp[k][1])<200)continue;acc=0;const id=last?b:addNode(wp[k][0],wp[k][1],null);if(id===prev)continue;
   /* a junction wherever the new road crosses an older highway or farm road */
   const P0=NODES[prev],P1=NODES[id],xs=[];
   for(const eid of hwEdgesNear(P0.x,P0.y,P1.x,P1.y,[])){if(isNew.has(eid))continue;const e=EDGES[eid];if(e.a===prev||e.b===prev||e.a===id||e.b===id)continue;const EA=NODES[e.a],EB=NODES[e.b];const q=segX(P0.x,P0.y,P1.x,P1.y,EA.x,EA.y,EB.x,EB.y);if(q&&q.t>.04&&q.t<.96&&q.u>.04&&q.u<.96)xs.push({eid,q})}
   xs.sort((p,q)=>p.q.t-q.q.t);
   for(const{eid,q}of xs){const n=splitEdge(eid,q.x,q.y);const e=EDGES[addEdge(prev,n,true)];e.H=hi;isNew.add(e.id);list.push(n);prev=n}
   const e=EDGES[addEdge(prev,id,true)];e.H=hi;isNew.add(e.id);if(!NODES[id].C&&!list.includes(id))nodeGridAdd(id);prev=id;list.push(id)}
  H.nodes=list;
  console.log('xroad',H.n,list.length)});
 NG.clear();NODES.forEach(n=>{if(n.e.length)nodeGridAdd(n.id)});
 window.XROADS=XH}
