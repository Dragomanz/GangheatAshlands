/* ===== night33: mission one stays dark until it is over =====
   A day lasts six minutes, so whoever took their time on the Old Wharf had the sun come up in the middle of the sneaking. While
   the first mission runs the clock waits just after midnight; it goes on as soon as the mission ends. */
(()=>{'use strict';
if(typeof a2tod!=='function'||typeof MIS==='undefined'){console.warn('night33: hooks missing');return}
const _u=update;let g=0;update=function(){g=GT;const r=_u.apply(this,arguments);if(state==='play'&&!paused&&M.act&&M.act===MIS[0]&&!A2NF){const t=a2tod(),d=GT-g;if(d>0&&t<.6)DAYOFF+=d}return r};
})();
