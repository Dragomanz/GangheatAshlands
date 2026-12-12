// Load the game page's scripts in node with a stub DOM and a software canvas, then run checks.
'use strict';
const fs=require('fs'),vm=require('vm');const{Path2D,makeCtx:mk0}=require('./soft.js');const NOOP=['fill','stroke','fillRect','strokeRect','fillText','strokeText','clearRect','drawImage','clip','putImageData'];function makeCtx(o){const c=mk0(o);for(const k of NOOP){const f=c[k];if(typeof f==='function')c[k]=function(){if(sb.__NULL)return;return f.apply(c,arguments)}}return c}
const file=process.argv[2]||'/home/user/eng/ashlands.html';
const html=fs.readFileSync(file,'utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
function el(tag){const ls={};const o={tagName:(tag||'div').toUpperCase(),style:{setProperty(){}},dataset:{},children:[],hidden:false,value:'',checked:false,
 classList:{_s:new Set(),add(...a){a.forEach(x=>this._s.add(x))},remove(...a){a.forEach(x=>this._s.delete(x))},toggle(x,f){(f??!this._s.has(x))?this._s.add(x):this._s.delete(x)},contains(x){return this._s.has(x)}},
 addEventListener(t,f){(ls[t]=ls[t]||[]).push(f)},removeEventListener(){},_ls:ls,dispatchEvent(){},
 appendChild(c){this.children.push(c);return c},append(...c){c.forEach(x=>this.children.push(x))},prepend(){},removeChild(){},remove(){},insertBefore(c){return c},replaceChildren(){},
 querySelector(){return el()},querySelectorAll(){return[]},closest(){return null},getBoundingClientRect(){return{left:0,top:0,width:800,height:600,right:800,bottom:600}},
 setAttribute(){},getAttribute(){return null},removeAttribute(){},focus(){},blur(){},click(){},scrollIntoView(){},
 textContent:'',innerHTML:'',innerText:'',parentNode:null,offsetWidth:800,offsetHeight:600,clientWidth:800,clientHeight:600};
 if(tag==='canvas'){o.width=300;o.height=150;let c=null;o.getContext=()=>c||(c=makeCtx(o));o.toDataURL=()=>'data:,';}
 return o}
const byId={};
const document={getElementById(id){return byId[id]||(byId[id]=el(id==='c'||id==='keyart'||/canvas|cv/i.test(id)?'canvas':'div'))},querySelector(s){return document.getElementById(s.replace(/^#/,''))},querySelectorAll(){return[]},
 createElement:t=>el(t),body:el('body'),documentElement:el('html'),addEventListener(){},removeEventListener(){},fonts:{ready:Promise.resolve(),load:()=>Promise.resolve()},hidden:false,visibilityState:'visible',activeElement:null};
const store={};const raf=[];
const sb={console,document,Path2D,setTimeout,clearTimeout,setInterval,clearInterval,Math,JSON,Date,
 navigator:{userAgent:'node',maxTouchPoints:0,vibrate(){}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},
 requestAnimationFrame:f=>{raf.push(f);return raf.length},cancelAnimationFrame(){},performance:{now:()=>Date.now()},matchMedia:()=>({matches:false,addEventListener(){},addListener(){}}),
 innerWidth:1200,innerHeight:800,devicePixelRatio:1,atob:s=>Buffer.from(s,'base64').toString('binary'),btoa:s=>Buffer.from(s,'binary').toString('base64'),
 Image:class{constructor(){this.width=1;this.height=1}},addEventListener(){},removeEventListener(){},location:{hash:'',search:'',href:'http://x/'},
 Uint8Array,Uint16Array,Uint32Array,Float32Array,Float64Array,Int16Array,Int32Array,Uint8ClampedArray,ArrayBuffer,DataView,Map,Set,WeakMap,Promise,Proxy,Symbol,Error,TypeError,
 screen:{width:1200,height:800},history:{replaceState(){}},getComputedStyle:()=>({getPropertyValue:()=>''})};
sb.CanvasRenderingContext2D=class{};sb.CanvasRenderingContext2D.prototype.roundRect=function(){};sb.OffscreenCanvas=undefined;sb.require=require;sb.__raf=raf;sb.DOMMatrix=class{constructor(){this.a=1;this.b=0;this.c=0;this.d=1;this.e=0;this.f=0}translateSelf(){return this}scaleSelf(){return this}rotateSelf(){return this}multiplySelf(){return this}scale(){return this}translate(){return this}rotate(){return this}multiply(){return this}inverse(){return this}};sb.Buffer=Buffer;sb.window=sb;sb.self=sb;sb.globalThis=sb;
vm.createContext(sb);
const t0=Date.now();let fail=0;
scripts.forEach((s,i)=>{try{vm.runInContext(s,sb,{filename:'script'+i+'.js'})}catch(e){fail++;console.log('SCRIPT',i,'ERROR',e&&e.stack?e.stack.split('\n').slice(0,6).join('\n'):e)}});
console.log('loaded in',Date.now()-t0,'ms, failures',fail);
module.exports={sb,raf,store,run:code=>vm.runInContext(code,sb)};
if(require.main===module&&process.argv[3]){const code=fs.readFileSync(process.argv[3],'utf8');try{vm.runInContext(code,sb,{filename:'check.js'})}catch(e){console.log('CHECK ERROR',e.stack)}}
