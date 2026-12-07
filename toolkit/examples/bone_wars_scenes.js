// ===== THE BONE WARS (Cope vs Marsh, 1868–1899) — HistoryWithinSeconds =====
const SUBS=window.SUBS_DATA;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1]},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
function G(P,g){return Object.assign({},P,{gold:g||0});}
const E_=(B,o)=>Object.assign({},B,o);
const SUN={sky:[.88,.9,.94],gnd:[.55,.5,.42],sunC:[1,.94,.82],sunD:[-.45,.75,.5],fog:[.85,.88,.94],fogD:.003,skyTop:[.28,.55,.92],clouds:.35,toon:.12};
const WEST={sky:[.92,.9,.88],gnd:[.62,.52,.4],sunC:[1,.93,.8],sunD:[-.5,.7,.45],fog:[.9,.86,.8],fogD:.004,skyTop:[.25,.52,.9],clouds:.3,toon:.12};
const DUSK={sky:[.95,.8,.66],gnd:[.5,.4,.32],sunC:[1,.78,.55],sunD:[-.8,.32,.4],fog:[.92,.74,.6],fogD:.005,skyTop:[.36,.42,.72],clouds:.5,cloudC:[1,.78,.62],toon:.12};
const JUR={sky:[.9,.94,.9],gnd:[.5,.55,.36],sunC:[1,.95,.82],sunD:[-.35,.8,.45],fog:[.82,.9,.88],fogD:.004,skyTop:[.25,.55,.9],clouds:.45,toon:.12};
const IN=o=>Object.assign({noSky:1,sky:[.84,.8,.74],gnd:[.5,.44,.38],sunC:[.78,.74,.66],sunD:[-.3,.85,.4],fog:[.4,.36,.32],fogD:.008,plC:[1,.9,.72],plR:9,toon:.12},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.5)*2.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
let GK='';function ground(key,hf,c,box,pat,ps){if(GK!==key){setGrid(box[0],box[1],box[2],box[3],hf);GK=key;}draw(GRID,{c:c||[.5,.6,.3],pat:pat||1,patS:ps||1.1});}
const flat=()=>0;
const BONE=[.92,.87,.74],FOSS=[.8,.7,.52],IRON=[.22,.22,.25];
// ---------- people ----------
const COPE={coat:[.17,.24,.42],shirt:[.95,.93,.88],pants:[.2,.2,.25],shoes:[.12,.1,.08],hair:[.24,.15,.08],moustache:1,seed:11};
const MARSH={coat:[.5,.36,.2],shirt:[.95,.93,.88],pants:[.3,.25,.2],shoes:[.12,.1,.08],hair:[.32,.22,.13],beard:1,moustache:1,seed:23};
function cope(P,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({},COPE,o.old?{hair:[.72,.7,.66],beard:1}:{},o));}
function marsh(P,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({},MARSH,o.old?{hair:[.8,.78,.74]}:{},o));}
const CREW=[{coat:[.55,.42,.28],hat:'flat',hatc:[.35,.28,.2],jacket:false,shirt:[.75,.62,.45]},{coat:[.35,.4,.5],hat:'bowler',hatc:[.15,.13,.12],jacket:false,shirt:[.62,.68,.78]},{coat:[.5,.3,.22],hat:'flat',hatc:[.5,.4,.28],jacket:false,shirt:[.86,.8,.68]},{coat:[.3,.35,.28],hat:'bowler',hatc:[.25,.2,.15],jacket:false,shirt:[.7,.55,.4]}];
function digger(P,i,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({pants:[.32,.3,.34],shoes:[.2,.15,.1],hair:HAIRS[i%4],seed:40+i,moustache:i%2},CREW[i%4],o));}
// ---------- bones ----------
function vert(P,p,k,g,c){c=c||BONE;draw(SPH,{P,p,s:[.12*k,.1*k,.1*k],c,g:.15,gold:g});draw(BOX,{P,p:[p[0],p[1]+.11*k,p[2]],s:[.05*k,.14*k,.03*k],c,gold:g,noInk:k<.7?1:0});
 draw(BOX,{P,p:[p[0],p[1]+.02*k,p[2]],s:[.03*k,.03*k,.24*k],c,gold:g,noInk:1});}
function skull(P,p,yaw,g,k){k=k||1;const Q=cxf(P,xf(p,[0,yaw,0],k));const o={P:Q,c:BONE,gold:g,g:.15};
 draw(SPH,Object.assign({},o,{p:[.2,.02,0],s:[.3,.12,.14]}));draw(SPH,Object.assign({},o,{p:[.24,-.08,0],s:[.29,.045,.1]}));draw(SPH,Object.assign({},o,{p:[-.02,.06,0],s:[.14,.12,.15]}));
 for(const sd of[-1,1])draw(SPH,{P:Q,p:[.08,.07,sd*.1],s:[.055,.045,.03],c:[.25,.2,.15],noInk:1});
 for(let i=0;i<7;i++)for(const sd of[-1,1])draw(CONE,{P:Q,p:[.1+i*.055,-.03,sd*(.075-i*.006)],r:[Math.PI,0,0],s:[.01,.045,.01],c:[.98,.96,.9],noInk:1,gold:g});}
const NECK=u=>[1.25+u*4.3,1.8+Math.sin(u*2.0)*1.15,0];
const TAIL=u=>[-1.25-u*1.9,1.75-u*.45,0];
// plesiosaur skeleton (Elasmosaurus). o.neckN: vertebrae shown; o.fix 0=skull on tail tip, 1=skull on neck tip, o.noSkull
function plesio(P,o){o=o||{};const g=o.gold||0,sg=o.skG||0;const nN=o.neckN===undefined?26:o.neckN;
 for(const[x,h]of[[-1.0,1.6],[.9,1.6],[3.6,2.6]]){draw(CYL,{P,p:[x,0,0],s:[.035,h,.035],c:IRON,g:.6});draw(CYL,{P,p:[x,0,0],s:[.32,.06,.32],c:IRON,g:.6});}
 for(let i=0;i<12;i++){const x=-1.25+i*.227;vert(P,[x,1.75+Math.sin(i/11*Math.PI)*.12,0],1,g);}
 for(let i=0;i<9;i++){const x=-.95+i*.24,amp=.55*Math.sin((i+1)/10*Math.PI)+.12;for(const sd of[-1,1]){let pv=null;for(let j=0;j<=5;j++){const a=j/5*2.3;const pt=[x-.03*j,1.78-(1-Math.cos(a))*amp*.85,sd*Math.sin(a)*(amp+.18)];if(pv)lineC(P,pv,pt,.022,BONE,{gold:g,noInk:1});pv=pt;}}}
 for(let i=0;i<nN;i++){const u=i/25;vert(P,NECK(u),.95-u*.45,g);}
 for(let i=0;i<12;i++){const u=i/11;vert(P,TAIL(u),.9-u*.55,g);}
 for(const[x,ff]of[[.75,1],[-.85,.85]])for(const sd of[-1,1]){let pv=[x,1.45,sd*.42];for(let j=1;j<=6;j++){const pt=[x-j*.16*ff,1.45-j*.05,sd*(.42+j*.25*ff)];lineC(P,pv,pt,.055-j*.006,BONE,{gold:g});pv=pt;}
  for(let d=0;d<3;d++)lineC(P,pv,[pv[0]-.35*ff+d*.05,pv[1]-.06,pv[2]+sd*(.1+d*.08)],.02,BONE,{gold:g,noInk:1});}
 draw(SPH,{P,p:[.8,1.45,0],s:[.35,.06,.5],c:BONE,gold:g,noInk:1});draw(SPH,{P,p:[-.85,1.45,0],s:[.35,.06,.48],c:BONE,gold:g,noInk:1});
 if(!o.noSkull){const f=o.fix||0;const a=TAIL(1.08),b=NECK(1.04);const p=[lerp(a[0],b[0],f),lerp(a[1],b[1],f)+Math.sin(f*Math.PI)*2.2,0];const yaw=lerp(Math.PI,Math.PI*2,ss(.3,.7,f));skull(P,p,yaw,sg);}}
// generic dinosaur skeleton for the museum hall. type 0 biped, 1 long-neck quadruped, 2 small quadruped
function dskel(P,k,type,g){const Q=cxf(P,xf([0,0,0],[0,0,0],k));const c=BONE;const hip=type===1?2.0:type===0?1.7:1.0;
 draw(BOX,{P:Q,p:[0,.1,0],s:[type===1?5.6:3.8,.2,1.6],c:[.75,.7,.62],pat:6,patS:2});
 const N=type===1?14:8,T=type===1?14:12;
 for(let i=0;i<10;i++){const x=-.9+i*.2;vert(Q,[x,hip+Math.sin(i/9*Math.PI)*.08,0],.9,g,c);}
 for(let i=0;i<N;i++){const u=i/(N-1);const p=type===1?[1.1+u*1.8,hip+u*1.6,0]:type===0?[1.1+u*.7,hip+u*.5,0]:[1.1+u*.6,hip-.1+u*.2,0];vert(Q,p,.8-u*.3,g,c);}
 for(let i=0;i<T;i++){const u=i/(T-1);vert(Q,[-1.1-u*(type===1?2.2:1.8),hip-u*(type===0?.5:1.1),0],.75-u*.5,g,c);}
 for(let i=0;i<7;i++){const x=-.6+i*.22;for(const sd of[-1,1]){let pv=null;for(let j=0;j<=4;j++){const a=j/4*2.2;const pt=[x,hip-(1-Math.cos(a))*.4,sd*Math.sin(a)*.45];if(pv)lineC(Q,pv,pt,.03,c,{gold:g,noInk:1});pv=pt;}}}
 const legs=type===0?[[-.7,.18,1]]:[[-.7,.2,1],[.85,.2,.9]];
 for(const[x,z,f]of legs)for(const sd of[-1,1]){const kn=[x+.25,hip*.5,sd*z];lineC(Q,[x,hip-.1,sd*z],kn,.07*f,c,{gold:g});lineC(Q,kn,[x-.05,.2,sd*z],.06*f,c,{gold:g});draw(SPH,{P:Q,p:[x+.08,.22,sd*z],s:[.16,.05,.1],c,gold:g});}
 if(type===0)for(const sd of[-1,1])lineC(Q,[1.0,hip-.1,sd*.2],[1.25,hip-.55,sd*.25],.035,c,{gold:g});
 const hp=type===1?[3.0,hip+1.7,0]:type===0?[1.95,hip+.6,0]:[1.8,hip+.12,0];skull(Q,hp,0,g,type===0?1.6:type===1?.9:1.1);}
// ---------- flesh dinosaurs (SDF meshes) ----------
function rotZ(x,y,a){const c=Math.cos(a),s=Math.sin(a);return[x*c-y*s,x*s+y*c];}
function legsSDF(d,x,y,z,list){for(const[ax,az,top,r1,r2]of list)for(const sd of[-1,1])d=SD.smin(d,SD.rc(x,y,z,[ax,top,sd*az],[ax+.05,.12,sd*az],r1,r2),.12);return d;}
function stegoSDF(){return(x,y,z)=>{let d=SD.ell(x,y,z,[-.1,1.65,0],[1.55,.95,.75]);
 d=SD.smin(d,SD.rc(x,y,z,[1.2,1.35,0],[2.3,.85,0],.4,.17),.3);d=SD.smin(d,SD.ell(x,y,z,[2.55,.82,0],[.34,.17,.15]),.12);
 d=SD.smin(d,SD.rc(x,y,z,[-1.3,1.75,0],[-3.7,1.05,0],.55,.07),.35);
 d=legsSDF(d,x,y,z,[[1.0,.42,1.2,.22,.17],[-.7,.48,1.5,.36,.22]]);return d;};}
function trikeSDF(){return(x,y,z)=>{let d=SD.ell(x,y,z,[0,1.45,0],[1.6,.95,.85]);
 d=SD.smin(d,SD.ell(x,y,z,[1.85,1.25,0],[.65,.5,.45]),.3);d=SD.smin(d,SD.ell(x,y,z,[2.45,1.0,0],[.25,.22,.17]),.1);
 const[qx,qy]=rotZ(x-1.5,y-1.85,-.55);d=SD.smin(d,SD.ell(qx,qy,z,[0,0,0],[.12,.85,.95]),.15);
 for(const sd of[-1,1])d=SD.smin(d,SD.rc(x,y,z,[2.05,1.55,sd*.25],[2.95,1.95,sd*.32],.1,.015),.06);
 d=SD.smin(d,SD.rc(x,y,z,[2.4,1.25,0],[2.65,1.55,0],.08,.015),.05);
 d=SD.smin(d,SD.rc(x,y,z,[-1.4,1.5,0],[-3.2,.9,0],.45,.06),.3);
 d=legsSDF(d,x,y,z,[[1.0,.48,1.2,.27,.2],[-.8,.5,1.4,.33,.24]]);return d;};}
function stego(P,g){const m=propMesh('stego',stegoSDF(),[-3.9,0,-1.0],[3.0,2.9,1.0],.045);draw(m,{P,c:[.46,.56,.3],pat:6,patS:3,gold:g});
 for(let i=0;i<9;i++){const x=1.3-i*.42,u=i/8;const y=1.6+Math.sin(u*Math.PI)*1.0+.25;const h=.3+Math.sin(u*Math.PI)*.35;for(const sd of[-1,1])draw(SPH,{P,p:[x+sd*.1,y+h*.5,sd*.08],r:[sd*.15,0,0],s:[.26+h*.3,h,.04],c:[.86,.5,.24],gold:g});}
 for(const sd of[-1,1])for(let j=0;j<2;j++)draw(CONE,{P,p:[-3.2-j*.3,1.2-j*.05,sd*.1],r:[sd*1.1,0,.5],s:[.06,.55,.06],c:[.92,.88,.76],gold:g});
 for(const sd of[-1,1])draw(SPH,{P,p:[2.62,.9,sd*.12],s:[.03,.03,.02],c:[.08,.06,.05],noInk:1});}
function trike(P,g){const m=propMesh('trike',trikeSDF(),[-3.4,0,-1.2],[3.1,3.0,1.2],.045);draw(m,{P,c:[.72,.52,.32],pat:6,patS:3,gold:g});
 for(const sd of[-1,1])draw(SPH,{P,p:[2.1,1.42,sd*.33],s:[.04,.04,.03],c:[.08,.06,.05],noInk:1});}
// ---------- sets ----------
function hall(o){o=o||{};draw(BOX,{p:[0,-.5,0],s:[40,1,30],c:[.58,.42,.28],pat:2,patS:1.2,g:.3});
 draw(BOX,{p:[0,5,-6],s:[40,10,.3],c:o.wall||[.9,.86,.76],pat:6,patS:1.5});if(!o.open)draw(BOX,{p:[-9,5,0],s:[.3,10,30],c:o.wall||[.9,.86,.76],pat:6,patS:1.5});else draw(BOX,{p:[12,5,0],s:[.3,10,30],c:o.wall||[.9,.86,.76],pat:6,patS:1.5});
 for(let i=0;i<5;i++){const x=-6+i*4;draw(BOX,{p:[x,3.6,-5.82],s:[1.8,3.6,.1],c:[.42,.3,.2]});draw(BOX,{p:[x,3.6,-5.78],s:[1.55,3.35,.05],c:[.97,.96,.9],u:1,noInk:1});
  draw(BOX,{p:[x,3.6,-5.74],s:[.06,3.35,.05],c:[.42,.3,.2],noInk:1});draw(BOX,{p:[x,3.6,-5.74],s:[1.55,.06,.05],c:[.42,.3,.2],noInk:1});
  draw(CYL,{p:[x+2,0,-5.4],s:[.28,8,.28],c:[.92,.9,.84],pat:6,patS:2});}
 draw(BOX,{p:[0,.35,-5.6],s:[40,.7,.15],c:[.45,.32,.22],pat:2});
 if(!o.open)for(let i=0;i<3;i++){const x=-8.4;draw(BOX,{p:[x,1+i*.9,-2+i*0],s:[.6,.05,3.5],c:[.45,.3,.18],pat:2});for(let j=0;j<5;j++)draw(SPH,{p:[x,1.12+i*.9,-3.4+j*.7],s:[.14,.1,.12],c:FOSS,noInk:1});}
 draw(BOX,{p:[5.5,.45,-3.4],s:[2.4,.9,1.1],c:[.45,.3,.18],pat:2,patS:3});draw(BOX,{p:[5.5,.92,-3.4],s:[2.5,.05,1.2],c:[.4,.26,.15]});
 for(let i=0;i<5;i++)draw(SPH,{p:[4.6+i*.42,1.0,-3.3+(i%2)*.2],s:[.12,.08,.1],c:BONE,noInk:1});crate(xf([7.4,0,-3.6]));crate(xf([7.4,.6,-3.6],[0,.4,0]));}
function badlands(){const hf=(x,z)=>.6*Math.sin(x*.07)*Math.cos(z*.05)+.3*Math.sin(x*.21+z*.13);
 ground('B',hf,[.82,.66,.46],[-150,150,-150,150],7,1.3);
 const B=[[-40,-60,14,9],[25,-70,18,12],[70,-30,12,8],[-80,-20,16,10],[0,-110,26,16],[55,-120,20,14],[-60,-100,22,15]];
 B.forEach(([x,z,r,h],i)=>rock(xf([x,-h*.35,z],[0,i*1.3,0]),r*.9,[.84,.62,.44],i));
 for(let i=0;i<40;i++){const r=rnd(i+5);const x=(r()-.5)*90,z=(r()-.5)*70;bush(xf([x,hf(x,z)-.1,z]),.45+r()*.3,[.55,.6,.45]);}
 return hf;}
function tent(P,c){draw(PRISM,{P,s:[2.2,1.7,2.8],c:c||[.94,.92,.86],pat:6,patS:4});draw(CYL,{P,p:[0,0,1.42],s:[.03,1.75,.03],c:[.45,.32,.2]});}
function flag(P,c){draw(CYL,{P,s:[.04,3.4,.04],c:[.45,.32,.2]});draw(BOX,{P,p:[.5,3.05,0],r:[0,0,Math.sin(TIME*4)*.06],s:[.95,.55,.03],c,noInk:1});}
function pick(P){draw(CYL,{P,p:[0,0,0],s:[.025,.95,.025],c:[.55,.38,.22]});draw(CONE,{P,p:[0,.95,0],r:[0,0,Math.PI/2],s:[.035,.35,.035],c:IRON,g:.6});draw(CONE,{P,p:[0,.95,0],r:[0,0,-Math.PI/2],s:[.035,.35,.035],c:IRON,g:.6});}
function boneBed(P,g,broken){const r=rnd(7);draw(SPH,{P,p:[0,.05,0],s:[2.4,.35,1.6],c:[.78,.62,.44],pat:6,patS:2});
 for(let i=0;i<9;i++){const x=(r()-.5)*3,z=(r()-.5)*1.8,a=r()*3;if(broken&&i<4)continue;draw(CYL,{P,p:[x,.32,z],r:[Math.PI/2,a,0],s:[.07,.7+r()*.6,.07],c:FOSS,gold:g});draw(SPH,{P,p:[x,.32,z],s:[.12,.1,.12],c:FOSS,gold:g,noInk:1});}
 for(let i=0;i<6;i++)vert(P,[-1+i*.3,.38,.5],.8,g,FOSS);}
function rail(x0,x1,z){for(const sd of[-1,1])draw(BOX,{p:[(x0+x1)/2,.12,z+sd*.72],s:[x1-x0,.1,.08],c:[.4,.38,.36],g:.6});for(let x=x0;x<x1;x+=.8)draw(BOX,{p:[x,.04,z],s:[.22,.08,2.0],c:[.4,.28,.18],noInk:1});}
function loco(P){const c=[.15,.17,.2];draw(CYL,{P,p:[-1.2,1.35,0],r:[0,0,Math.PI/2],s:[.65,3.2,.65],c,g:.5});draw(BOX,{P,p:[-2.6,1.9,0],s:[1.4,1.9,1.5],c:[.5,.18,.12]});draw(BOX,{P,p:[-2.6,2.9,0],s:[1.6,.12,1.7],c});
 draw(CYL,{P,p:[1.4,1.9,0],s:[.18,.9,.18],c});draw(CONE,{P,p:[1.4,2.8,0],r:[Math.PI,0,0],s:[.42,.45,.42],c});draw(SPH,{P,p:[.4,2.0,0],s:[.28,.24,.28],c:[.85,.68,.3],g:.8});
 draw(CONE,{P,p:[2.4,.35,0],r:[0,0,Math.PI/2],s:[.8,.7,.8],c:[.5,.18,.12]});
 for(const x of[-2.4,-1.2,0])for(const sd of[-1,1])draw(CYL,{P,p:[x,.6,sd*.75],r:[Math.PI/2,0,0],s:[.5,.1,.5],c:[.5,.18,.12]});
 for(let i=0;i<4;i++){const q=(TIME*.8+i/4)%1;draw(SPH,{P,p:[1.4-q*3,3.2+q*2,0],s:[.4+q*.9,.35+q*.7,.4+q*.9],c:[.9,.9,.9],a:.7*(1-q),noInk:1,noShadow:1});}}
function flatcar(P,g){draw(BOX,{P,p:[0,.85,0],s:[4.2,.18,1.7],c:[.42,.3,.2],pat:2,patS:3});for(const x of[-1.4,1.4])for(const sd of[-1,1])draw(CYL,{P,p:[x,.4,sd*.75],r:[Math.PI/2,0,0],s:[.38,.1,.38],c:IRON});
 for(let i=0;i<6;i++)crate(cxf(P,xf([-1.3+(i%3)*1.3,.94+Math.floor(i/3)*.6,0],[0,(i%2)*.2,0],1.3)),[.62,.48,.3]);if(g)draw(BOX,{P,p:[0,1.6,0],s:[4,1.2,.9],c:[1,.75,.3],a:.0001});}
const JOUR=mkCanvas(256,340,(g,w,h)=>{g.fillStyle='#6b4a2e';g.fillRect(0,0,w,h);g.strokeStyle='#d9b26a';g.lineWidth=5;g.strokeRect(12,12,w-24,h-24);g.fillStyle='#ecd9a8';g.textAlign='center';g.font='700 26px Cinzel';
 g.fillText('TRANSACTIONS',w/2,90);g.font='600 18px Cinzel';g.fillText('AMERICAN',w/2,140);g.fillText('PHILOSOPHICAL',w/2,166);g.fillText('SOCIETY',w/2,192);g.font='700 30px Cinzel';g.fillText('1869',w/2,280);});
function journal(P,g){draw(BOX,{P,s:[.26,.04,.34],c:[.42,.29,.18],gold:g});useTex('jour',JOUR);draw(QUAD,{P,p:[0,.021,0],r:[-Math.PI/2,0,0],s:[.24,.32,1],c:[1,1,1],tex:3,noInk:1});}
const PAPER=mkCanvas(800,1100,(g,w,h)=>{g.fillStyle='#efe6d0';g.fillRect(0,0,w,h);g.fillStyle='#1d1a16';g.textAlign='center';g.font='700 76px Cinzel';g.fillText('NEW YORK HERALD',w/2,100);
 g.fillRect(30,125,w-60,5);g.font='600 26px "DejaVu Serif"';g.fillText('NEW YORK, SUNDAY, JANUARY 12, 1890',w/2,165);g.fillRect(30,182,w-60,3);
 g.font='800 62px "DejaVu Serif"';g.fillText('SCIENTISTS WAGE',w/2,270);g.fillText('BITTER WARFARE',w/2,345);g.font='italic 600 32px "DejaVu Serif"';g.fillText('Cope and Marsh, rival fossil hunters,',w/2,410);g.fillText('trade charges in public',w/2,450);
 for(const[x,lab]of[[200,'PROF. COPE'],[600,'PROF. MARSH']]){g.strokeStyle='#1d1a16';g.lineWidth=4;g.strokeRect(x-110,490,220,250);g.fillStyle='#d6ccb4';g.fillRect(x-106,494,212,242);g.fillStyle='#3a332a';g.beginPath();g.arc(x,580,48,0,7);g.fill();g.fillRect(x-70,640,140,96);g.fillStyle='#1d1a16';g.font='700 24px "DejaVu Serif"';g.fillText(lab,x,770);}
 g.fillStyle='#5a544a';const r=rnd(4);for(let c=0;c<3;c++)for(let l=0;l<11;l++){const x=40+c*250;g.fillRect(x,810+l*24,210*(.6+r()*.4),9);}});
function deskSet(o){o=o||{};draw(BOX,{p:[0,-.5,0],s:[12,1,12],c:[.48,.33,.22],pat:2,patS:1.3});draw(BOX,{p:[0,2.4,-2.2],s:[12,6,.2],c:o.wall||[.55,.42,.34],pat:6});
 for(let y=0;y<4;y++){draw(BOX,{p:[-2.2,.6+y*.6,-2.0],s:[2.2,.05,.4],c:[.4,.26,.15]});for(let b=0;b<9;b++)draw(BOX,{p:[-3.1+b*.22,.82+y*.6,-2.0],s:[.16,.36,.3],c:[[.5,.2,.15],[.2,.3,.4],[.35,.3,.2]][(b+y)%3],noInk:1});}
 draw(BOX,{p:[0,.78,0],s:[1.9,.07,1.0],c:[.42,.27,.15],pat:2,patS:3});for(const x of[-.85,.85])draw(BOX,{p:[x,.38,0],s:[.1,.76,.9],c:[.38,.24,.13]});
 draw(CYL,{p:[.7,.82,-.3],s:[.07,.12,.07],c:[.12,.12,.14],g:.8});draw(CYL,{p:[-.7,.82,-.3],s:[.09,.04,.09],c:[.85,.68,.3],g:.8});draw(CYL,{p:[-.7,.86,-.3],s:[.02,.25,.02],c:[.85,.68,.3],g:.8});draw(SPH,{p:[-.7,1.15,-.3],s:[.07,.09,.07],c:[1,.85,.5],u:1,noInk:1});}
// ================= SCENES =================
function sGlobe(t){const k=ease(ss(0,1.6,t));env({...SPACE,eye:[0,0,lerp(6.2,3.6,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),-75.16,39.95,(1-k)*2.0,ss(.6,1.2,t));stars(90,40);}
// 1. he rebuilds a sea monster from its bones (Cope places neck vertebrae)
function sBuild(t){const k=ease(ss(0,4.0,t));const E=[lerp(8.2,6.6,k),lerp(3.2,2.9,k),lerp(5.2,4.6,k)],TG=[2.6,1.8,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[2,5,3],plR:14,shadow:{c:[1,0,0],r:7}}));hall();
 const n=Math.floor(lerp(9,26,ss(.2,3.8,t)));plesio(xf([0,0,0]),{neckN:n,noSkull:t<2.6,fix:0});
 if(t<2.6){skull(xf([0,0,0]),[4.4,1.05,-1.0],.4,.5);}
 const lift=Math.sin(TIME*3.2);cope(xf([3.5,0,-1.15],[0,.9,0]),{gold:.55,armR:[-2.0-lift*.2,0,.25],elbowR:.4,armL:[-1.6,0,-.3],elbowL:.6,head:[-.35,.2,0]});
 for(let i=0;i<3;i++)vert(xf([0,0,0]),[4.7+i*.3,.95,-1.3],.8);draw(BOX,{p:[5.0,.45,-1.3],s:[1.4,.9,.7],c:[.45,.3,.18],pat:2,patS:3});}
// 2. ...with its head on the wrong end
function sWrong(t){const k=ease(ss(0,2.3,t));const E=[lerp(-7.6,-6.4,k),lerp(2.6,2.3,k),lerp(5.2,4.2,k)],TG=[lerp(-1.6,-2.6,k),1.5,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[-3,4,2.5],plR:12,shadow:{c:[-1,0,0],r:7},desat:.35,dof:[Math.hypot(...sub(E,TG)),4]}));hall();
 plesio(xf([0,0,0]),{fix:0,skG:.6});}
// 3. museum exhibit: Edward Drinker Cope
function gallery(wc){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.52,.38,.27],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:wc,pat:6});
 for(const sd of[-1,1])draw(BOX,{p:[sd*6,4,0],s:[.3,9,20],c:wc,pat:6});
 for(let i=0;i<3;i++){draw(BOX,{p:[-3.4+i*3.4,3.2,-5.8],s:[1.6,1.1,.08],c:[.75,.6,.25],g:.6});draw(BOX,{p:[-3.4+i*3.4,3.2,-5.75],s:[1.4,.9,.04],c:[[.85,.78,.6],[.7,.62,.45],[.8,.72,.55]][i],noInk:1});
  vert(xf([-3.4+i*3.4,3.2,-5.7]),[0,0,0],1.2+i*.2,0,[.6,.5,.38]);}}
function plinthShot(t,who,wc,a0){const a=a0+t*.33;const R=lerp(5.4,4.8,ease(ss(0,2.6,t)));const E=[Math.sin(a)*R,lerp(2.5,2.3,ss(0,2.6,t)),Math.cos(a)*R],TG=[0,1.95,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,4.5,2.5],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));gallery(wc);
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 who(xf([0,1.08,0],[0,t*.3,0]),{gold:.55,armR:[-.3,0,.4],elbowR:1.3,head:[-.1,0,0]});}
function sCopeX(t){plinthShot(t,cope,[.25,.32,.45],-.6);}
// 4. his friend Marsh spots it; the skull flies to the right end
function sPoint(t){const k=ease(ss(0,3.1,t));const E=[lerp(-10.5,-10,k),lerp(3.6,4.4,k),lerp(4.6,5.6,k)],TG=[lerp(-.5,1.4,k),lerp(1.7,2.4,k),0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[-3,5,4],plR:18,shadow:{c:[-1,0,0],r:9}}));hall({open:1});
 const f=ease(ss(1.3,2.9,t));plesio(xf([0,0,0]),{fix:f,skG:.8});
 const w=ss(0,1.0,t);marsh(xf([lerp(-6.4,-4.6,w),0,lerp(3.6,1.6,w)],[0,lerp(2.4,1.75,w),0]),{gold:.55,walk:1-w,phase:TIME*6.5,armR:w>.8?[-1.5,0,-.15]:undefined,elbowR:w>.8?.05:undefined,head:[0,.15,0]});
 cope(xf([-2.6,0,-1.4],[0,-1.1,0]),{worry:1,head:[-.1,0,0]});}
function sMarshX(t){plinthShot(t,marsh,[.42,.3,.22],.5);}
// 5. Cope buys up every copy of the journal
function sJournal(t){const k=ease(ss(0,3.6,t));const E=[lerp(1.7,1.3,k),lerp(2.0,1.85,k),lerp(3.0,2.5,k)],TG=[-.35,1.05,.1];
 env(IN({eye:E,tgt:TG,fov:44,plP:[.5,2.8,1.5],plR:8,shadow:{c:[0,0,0],r:2.5}}));deskSet({wall:[.3,.36,.48]});
 draw(BOX,{p:[.55,.25,.55],s:[.8,.5,.55],c:[.55,.4,.25],pat:2,patS:4});draw(BOX,{p:[.55,.51,.55],s:[.84,.03,.6],c:[.4,.28,.16]});
 const n=Math.floor(lerp(2,14,ss(.2,3.4,t)));for(let i=0;i<n;i++)journal(xf([.4+(i%2)*.3,.52+Math.floor(i/2)*.045,.55],[0,(i%3)*.2-.2,0]));
 for(let i=0;i<5;i++){const q=(TIME*.9+i/5)%1;journal(xf([lerp(-1.6,.5,q),.9+Math.sin(q*Math.PI)*.8,lerp(.9,.55,q)],[Math.sin(q*6)*.4,q*2,0]));}
 for(let i=0;i<Math.max(0,8-n/2);i++)journal(xf([-.45,.83+i*.045,.1],[0,.1*i,0]));
 const sw=Math.sin(TIME*5);cope(xf([-.2,0,.75],[0,2.4,0]),{gold:.55,armR:[-1.2+sw*.3,0,.2],elbowR:.6,armL:[-1.0-sw*.3,0,-.2],elbowL:.7,head:[.3,0,0],worry:1});}
// 6. too late: the two men turn their backs and walk apart
function sApart(t){const k=ease(ss(0,3.0,t));const E=[lerp(0,0,k),lerp(2.0,2.6,k),lerp(5.5,7.8,k)],TG=[0,1.5,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,4,3],plR:12,shadow:{c:[0,0,0],r:6},desat:.3}));hall();plesio(xf([-1,0,-2.2],[0,0,0],.8),{fix:1});
 const w=ss(.9,3.0,t);const turn=ss(.5,1.0,t);
 cope(xf([-.55-w*1.6,0,.6],[0,lerp(Math.PI/2,-Math.PI/2,turn),0]),{gold:.5,walk:w>0&&w<1?1:0,phase:TIME*6.3,head:[-.1,0,0]});
 marsh(xf([.55+w*1.6,0,.6],[0,lerp(-Math.PI/2,Math.PI/2,turn),0]),{gold:.5,walk:w>0&&w<1?1:0,phase:TIME*6.3+1,head:[-.1,0,0]});
 draw(BOX,{p:[0,.002,.6],s:[.04,.004,6],c:[1,.75,.3],u:1,a:ss(.4,1.2,t)*.8,noInk:1,noShadow:1});}
// 7. THE BONE WARS: the badlands from above, two camps
function sWars(t){const k=ease(ss(0,2.2,t));const E=[lerp(-6,-3,k),lerp(13,10,k),lerp(24,20,k)],TG=[0,.5,-3];
 env(E_(WEST,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,-4],r:26}}));const hf=badlands();
 camp(-5.5,-6,[.95,.7,.2],hf);camp(5.5,-6,[.16,.24,.45],hf);}
function camp(x,z,fc,hf){const y=hf(x,z);tent(xf([x,y-.05,z],[0,.3,0]));tent(xf([x+3,hf(x+3,z-2)-.05,z-2],[0,-.2,0]));flag(xf([x+1.5,y,z+2.5]),fc);
 boneBed(xf([x+.5,hf(x+.5,z+5)-.1,z+5]));for(let i=0;i<3;i++)digger(xf([x-1+i*1.4,hf(x-1+i*1.4,z+6.5),z+6.5],[0,Math.PI,0]),i,{armR:[-1.4+Math.sin(TIME*4+i)*.6,0,.2],elbowR:.3,armL:[-1.4+Math.sin(TIME*4+i)*.6,0,-.2],elbowL:.3,lean:.2});}
// 8. Out West: rival dig crews swing picks
function sCrews(t){const x=lerp(-3.2,3.6,t/4.6);const k=ease(ss(0,4.6,t));const E=[x-1.5,lerp(2.8,2.5,k),lerp(6.2,5.4,k)],TG=[x,1.0,-1];
 env(E_(WEST,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[x,0,0],r:10}}));const hf=badlands();
 boneBed(xf([-3,hf(-3,0)-.15,0]),.4);boneBed(xf([4,hf(4,-.5)-.15,-.5],[0,.6,0]));
 for(let i=0;i<4;i++){const xx=[-3.8,-2.3,2.2,3.7][i],zz=[1.3,1.4,1.2,1.0][i];const sw=Math.sin(TIME*3.2+i*1.7);
  const P=xf([xx,hf(xx,-1.9),-1.9],[0,(i<2?.35:-.35),0]);digger(P,i,{gold:i<2?.35:0,armR:[-1.2-sw*1.0,0,.15],elbowR:.2,armL:[-1.2-sw*1.0,0,-.15],elbowL:.2,lean:.15+sw*.1});
  pick(cxf(P,xf([0,1.38,.0],[-1.2-sw*1.0,0,0])));}
 flag(xf([-6.5,hf(-6.5,-2),-2]),[.95,.7,.2]);flag(xf([7.5,hf(7.5,-2.5),-2.5]),[.16,.24,.45]);tent(xf([-8,hf(-8,-4),-4],[0,.4,0]));tent(xf([9,hf(9,-4.5),-4.5],[0,-.4,0]));
 for(let i=0;i<8;i++){const q=(TIME*.4+i/8)%1;draw(SPH,{p:[-3+(i%2)*7+q*.6,.4+q*1.6,.5],s:[.2+q*.5,.15+q*.3,.2+q*.5],c:[.86,.74,.58],a:.5*(1-q),noInk:1,noShadow:1});}}
// 9. spies and stolen fossils
function sSpy(t){const k=ease(ss(0,2.2,t));const A=t<.95;const E=A?[lerp(-.35,-.6,t),1.65,lerp(-.45,-.6,t)]:[lerp(-1.7,-1.5,k),lerp(1.45,1.4,k),lerp(1.5,1.2,k)],TG=A?[-2.3,1.5,-1.0]:[1.0,1.5,-6.5];
 env(E_(WEST,{eye:E,tgt:TG,fov:42,far:900,shadow:{c:[0,0,-2],r:9}}));const hf=badlands();
 rock(xf([-1.6,hf(-1.6,-2.0)-.25,-2.0],[0,.4,0]),1.1,[.72,.56,.4],1);
 const SP=xf([-2.3,hf(-2.3,-.9),-.9],[0,2.63,0]);digger(SP,1,{gold:.5,lean:.2,armR:[-1.55,0,-.1],elbowR:1.5,armL:[-1.5,0,.25],elbowL:1.6,head:[.05,0,0]});
 lineC(SP,[.03,1.62,.1],[.02,1.66,.62],.035,[.75,.6,.3],{g:.8});
 camp(4,-12,[.16,.24,.45],hf);
 const w=ss(.3,2.2,t);digger(xf([lerp(5,2.6,w),hf(3,-7),-7],[0,-Math.PI/2,0]),2,{walk:1,phase:TIME*6,armR:[-1.2,0,.3],elbowR:1.2,armL:[-1.2,0,-.3],elbowL:1.2});crate(xf([lerp(5,2.6,w)-.35,hf(3,-7)+.95,-7],[0,0,0],.55));}
// 10. ...and smashed bones so the rival couldn't have them
function sSmash(t){const k=ease(ss(0,3.5,t));const E=[lerp(2.4,1.9,k),lerp(1.8,1.6,k),lerp(3.6,3.0,k)],TG=[-.4,.75,.3];
 env(E_(WEST,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,0],r:5},desat:.2}));const hf=badlands();
 const ph=(TIME*1.4)%1;const up=ph<.65?ease(ph/.65):1-ss(.65,.8,ph);const hitT=Math.floor(TIME*1.4)/1.4+.8/1.4;
 boneBed(xf([0,hf(0,0)-.2,0],[0,0,0],.7),.6,t>1.2);
 const P=xf([-.9,hf(-.9,.6),.6],[0,1.9,0]);digger(P,3,{gold:.4,armR:[lerp(-.55,-2.9,up),0,.08],elbowR:.1,armL:[lerp(-.55,-2.9,up),0,-.08],elbowL:.1,lean:.3-up*.3});
 const a=lerp(-.55,-2.9,up);const dv=[0,-Math.cos(a),-Math.sin(a)];const hand=[0,1.4+dv[1]*.62,dv[2]*.62],tip=[0,1.4+dv[1]*1.45,dv[2]*1.45];
 lineC(P,hand,tip,.03,[.55,.38,.22]);draw(BOX,{P,p:tip,r:[a,0,0],s:[.22,.13,.13],c:IRON,g:.6});
 const dt=(TIME*1.4)%1-.8;if(dt>0&&dt<.2){const q=dt/.2;for(let i=0;i<10;i++){const r=rnd(i+Math.floor(TIME*1.4)*13);draw(SPH,{p:[-.19+(r()-.5)*q*1.2,.4+q*(.4+r()*.5),.36+(r()-.5)*q*1.2],s:[.05,.04,.04],c:FOSS,noInk:1,noShadow:1});}
  draw(SPH,{p:[-.19,.4,.36],s:[.3+q*.6,.2+q*.4,.3+q*.6],c:[.88,.78,.62],a:.6*(1-q),noInk:1,noShadow:1});}}
// 11. the twist: the race worked — trains full of fossils head east
function sTrain(t){const x=lerp(-4,6,t/3.1);const k=ease(ss(0,3.1,t));const E=[x+lerp(-6,-4,k),lerp(3.4,3.0,k),lerp(9,8,k)],TG=[x+1,1.4,0];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[x,0,0],r:12}}));ground('P',(a,b)=>.15*Math.sin(a*.1)*Math.cos(b*.12),[.62,.6,.36],[-150,150,-150,150],1,1.1);
 rail(-80,80,0);loco(xf([x+4.2,0,0]));for(let i=0;i<3;i++)flatcar(xf([x-.6-i*4.6,0,0]),1);
 for(let i=0;i<3;i++)draw(BOX,{p:[x-.6-i*4.6,1.6,0],s:[4,1.3,1.7],c:[1,.75,.3],u:1,a:.08+.05*PULSE,add:1,noInk:1,noShadow:1});
 for(let i=0;i<8;i++){const r=rnd(i+2);tree(xf([-60+i*16+r()*6,0,-18-r()*10]),1.2+r()*.4);}
 signpost(xf([x+12,0,-2.2]));}
// 12. North America knew about 18 dinosaur species
function museumHall(){draw(BOX,{p:[0,-.5,0],s:[60,1,40],c:[.78,.72,.62],pat:6,patS:1});draw(BOX,{p:[0,7,-10],s:[60,15,.3],c:[.88,.84,.74],pat:6,patS:1.2});
 for(let i=0;i<8;i++){const x=-21+i*6;draw(CYL,{p:[x,0,-9],s:[.45,12,.45],c:[.93,.9,.84],pat:6,patS:2});draw(BOX,{p:[x+3,6.5,-9.8],s:[2.4,5,.1],c:[.98,.97,.92],u:1,noInk:1});}
 draw(BOX,{p:[0,12.2,-9],s:[60,.6,1.4],c:[.85,.8,.7]});}
const SKP=[[-5,-4,0],[1,-5.5,1],[6.5,-3.5,2],[-9,-1,2],[-2,1.5,0],[4,1.5,1],[10,0,0],[-12,-6,1],[12,-6,0],[-8,3.5,1],[8,4,2],[0,-8,1]];
function sEighteen(t){const k=ease(ss(0,4.8,t));const E=[lerp(-3,-1.5,k),lerp(3.4,3.1,k),lerp(10.5,9.5,k)],TG=[-.5,1.9,-3];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,10,4],plR:30,plC:[1,.95,.85],sky:[.9,.88,.84],shadow:{c:[0,0,-2],r:14}}));museumHall();
 for(let i=0;i<3;i++){const[x,z,ty]=SKP[i];dskel(xf([x,0,z],[0,.3*(i-1),0]),1.0,ty,0);}
 if(t>.4)camPlaque(E,TG,6,.5,-.3,.7,Math.round(18*ss(.6,3.4,t)),2,'KNOWN SPECIES');}
// 13. racing to publish first, they named more than 100
function sHundred(t){const k=ease(ss(0,3.5,t));const E=[lerp(-1.5,1,k),lerp(3.1,5.0,k),lerp(9.5,17,k)],TG=[0,2.0,-2.5];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,10,4],plR:30,plC:[1,.95,.85],sky:[.9,.88,.84],shadow:{c:[0,0,-2],r:16}}));museumHall();
 const n=3+Math.floor(9*ss(.2,2.6,t));for(let i=0;i<12;i++){if(i>=n)continue;const[x,z,ty]=SKP[i];const pop=i<3?1:ss(0,.25,t-(.2+(i-3)*.27));dskel(xf([x,0,z],[0,.3*((i%3)-1),0],Math.max(.01,pop)),1.0,ty,i>=3?.45:0);}
 camPlaque(E,TG,6,.5,-.3,.7,Math.round(lerp(18,100,ss(.2,2.8,t))),3,'SPECIES');}
// 14. Stegosaurus and Triceratops
function sDinos(t){const k=ease(ss(0,2.8,t));const E=[lerp(4,-1,k),lerp(2.6,2.4,k),lerp(10,10.5,k)],TG=[lerp(2.5,-1.5,k),1.6,0];
 env(E_(JUR,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,0],r:10}}));ground('J',(a,b)=>.3*Math.sin(a*.15)*Math.cos(b*.1),[.45,.6,.3],[-150,150,-150,150],1,1.1);
 stego(xf([3.2,-.05,-.5],[0,-.5,0]),t<1.3?.45:0);trike(xf([-3.0,-.05,-.3],[0,.5,0]),t>=1.3?.45:0);
 for(let i=0;i<10;i++){const r=rnd(i+9);tree(xf([-26+i*6+r()*3,0,-12-r()*10]),1.4+r()*.6,null,i%3?'pine':'broad');}
 for(let i=0;i<6;i++){const r=rnd(i+30);rock(xf([-8+r()*16,0,2+r()*3]),.4+r()*.3,[.6,.58,.52],i);}}
// 15. 1890: the feud hits the front page
function sHerald(t){const k=ease(ss(0,4.2,t));const E=[0,lerp(1.6,1.5,k),lerp(3.4,2.6,k)],TG=[0,1.3,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,3,2],plR:10,shadow:{c:[0,0,0],r:4},desat:.1}));
 draw(BOX,{p:[0,-.5,0],s:[14,1,14],c:[.5,.42,.34],pat:2});draw(BOX,{p:[0,3,-3],s:[14,7,.2],c:[.55,.52,.48],pat:3,patS:1.5});
 for(let i=0;i<3;i++){const x=-3+i*3;draw(CYL,{p:[x,1.1,-2],r:[0,0,Math.PI/2],s:[.45,2.2,.45],c:[.2,.2,.22],g:.6});draw(BOX,{p:[x,.5,-2],s:[2.4,1,1.2],c:[.25,.25,.28],g:.4});}
 for(let i=0;i<20;i++)draw(BOX,{p:[-1.2+(i%4)*.05,.02+i*.01,.8],s:[.55,.01,.75],c:[.92,.9,.85],noInk:1});
 const sp=ss(0,1.3,t);useTex('paper',PAPER);const P=xf([0,1.32,lerp(-2,.6,sp)],[0,(1-sp)*Math.PI*4,0],lerp(.2,1,sp));draw(QUAD,{P,s:[.8,1.1,1],c:[1,1,1],tex:3,noInk:1,gold:t>1.4?.25:0});}
// 16. it ruined them both: an abandoned dig at dusk
function sRuin(t){const k=ease(ss(0,1.9,t));const E=[lerp(4,3,k),lerp(2.2,2.0,k),lerp(6,5,k)],TG=[0,.9,0];
 env(E_(DUSK,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,0],r:8},desat:.35}));const hf=badlands();
 boneBed(xf([0,hf(0,0)-.2,0]),0,true);draw(PRISM,{p:[-2.5,hf(-2.5,-2)-.05,-2],r:[0,0,.35],s:[2.2,1.1,2.8],c:[.82,.78,.7],pat:6,patS:4});
 pick(xf([1.2,hf(1.2,.8)-.3,.8],[.4,0,.3]));crate(xf([-1.4,hf(-1.4,1),1],[.2,.5,.3]));draw(CYL,{p:[1.8,hf(1.8,-1),-1],r:[0,0,Math.PI/2],s:[.27,.85,.27],c:[.55,.36,.2]});
 for(let i=0;i<6;i++){const q=(TIME*.3+i/6)%1;draw(SPH,{p:[-4+q*9,.3+Math.sin(q*9)*.1,-1+i*.4],s:[.4,.15,.25],c:[.85,.7,.55],a:.35*(1-q),noInk:1,noShadow:1});}}
// 17. Marsh died in 1899 with just $186
function sBroke(t){const k=ease(ss(0,5.0,t));const E=[lerp(.7,.4,k),lerp(1.3,1.25,k),lerp(-1.8,-1.55,k)],TG=[-.3,1.05,.6];
 env(IN({eye:E,tgt:TG,fov:44,plP:[.4,2.6,1.4],plR:7,plC:[1,.85,.62],shadow:{c:[0,0,0],r:2.5},desat:.2}));deskSet({wall:[.48,.36,.28]});
 draw(SPH,{p:[.3,.86,.15],s:[.13,.08,.1],c:[.45,.3,.18],gold:.6});for(let i=0;i<3;i++)draw(CYL,{p:[.5+i*.07,.825,.2],s:[.04,.008,.04],c:[.95,.75,.25],g:.9,gold:.6,noInk:1});
 draw(BOX,{p:[-.2,.825,.15],r:[0,.3,0],s:[.5,.02,.35],c:[.92,.88,.78],noInk:1});
 marsh(xf([.05,-.02,.95],[0,Math.PI,0]),{old:1,sit:1,armR:[-.7,0,-.1],elbowR:1.2,armL:[-.6,0,.15],elbowL:1.3,head:[.35,0,0],worry:1});
 draw(BOX,{p:[0,.25,1.05],s:[.6,.06,.55],c:[.38,.24,.13]});
 if(t>.6)camPlaque(E,TG,1.6,-.26,-.05,.24,Math.round(186*ss(.8,3.4,t)),3,'DOLLARS LEFT');}
// 18. Cope left his own body to science
const WILL=mkCanvas(512,680,(g,w,h)=>{g.fillStyle='#efe3c8';g.fillRect(0,0,w,h);g.fillStyle='#2a2118';g.textAlign='center';g.font='700 40px Cinzel';g.fillText('LAST WISHES',w/2,80);g.fillRect(100,100,w-200,3);
 g.font='600 34px "DejaVu Serif"';['Body','donated','to science','','Skeleton','kept for study'].forEach((s,i)=>g.fillText(s,w/2,180+i*60));g.font='700 64px "DejaVu Serif"';g.fillText('\u2192',w/2,600);});
function sBody(t){const k=ease(ss(0,3.4,t));const E=[lerp(-.9,-.5,k),lerp(1.45,1.4,k),lerp(-1.8,-1.5,k)],TG=[0,.95,.4];
 env(IN({eye:E,tgt:TG,fov:44,plP:[.3,2.4,1.2],plR:7,shadow:{c:[0,0,0],r:2.2}}));deskSet({wall:[.3,.36,.48]});
 useTex('will',WILL);draw(QUAD,{p:[-.05,.822,-.05],r:[-Math.PI/2,0,Math.PI-.1],s:[.36,.48,1],c:[1,1,1],tex:3,noInk:1,gold:.3});
 const w=Math.sin(TIME*7)*.03;cope(xf([0,-.02,.95],[0,Math.PI,0]),{old:1,gold:.45,sit:1,armR:[-.65+w,0,-.1],elbowR:1.25,armL:[-.55,0,.2],elbowL:1.35,head:[.4,0,0]});
 draw(BOX,{p:[0,.25,1.05],s:[.6,.06,.55],c:[.38,.24,.13]});}
// 19. today: his skull on a museum shelf in Philadelphia
function sSkull(t){const k=ease(ss(0,4.0,t));const E=[lerp(1.4,.5,k),lerp(1.7,1.6,k),lerp(4.2,2.0,k)],TG=[0,1.45,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,2.6,1],plR:6,plC:[1,.92,.78],sky:[.8,.8,.82],shadow:{c:[0,1,0],r:2},dof:[Math.hypot(...sub(E,TG)),1.6]}));
 draw(BOX,{p:[0,-.5,0],s:[14,1,14],c:[.62,.6,.58],pat:6});draw(BOX,{p:[0,3,-1],s:[14,7,.2],c:[.82,.82,.8],pat:6});
 for(const x of[-2.4,0,2.4]){for(const sx of[-1.05,1.05])draw(BOX,{p:[x+sx,1.6,-.55],s:[.06,3.2,.8],c:[.55,.58,.6],g:.5});
  for(let y=0;y<4;y++){draw(BOX,{p:[x,.5+y*.8,-.55],s:[2.1,.04,.8],c:[.6,.62,.65],g:.5});if(!(x===0&&y===1))for(let b=0;b<3;b++)draw(BOX,{p:[x-.6+b*.6,.75+y*.8,-.55],s:[.5,.42,.6],c:[.78,.7,.56],pat:2,patS:6});}}
 skull3(xf([0,1.36,-.4],[0,.35,0]),.8);draw(BOX,{p:[0,1.62,-.4],s:[.5,.5,.5],c:[.9,.95,1],a:.12,noInk:1,noShadow:1});}
function skull3(P,g){const o={P,c:[.9,.84,.7],gold:g,g:.2};draw(SPH,Object.assign({},o,{p:[0,.12,-.02],s:[.1,.11,.12]}));draw(SPH,Object.assign({},o,{p:[0,.05,.06],s:[.085,.08,.08]}));
 draw(BOX,Object.assign({},o,{p:[0,-.01,.07],s:[.11,.04,.07]}));for(const sd of[-1,1])draw(SPH,{P,p:[sd*.035,.06,.125],s:[.026,.024,.015],c:[.2,.16,.12],noInk:1});draw(SPH,{P,p:[0,.025,.14],s:[.012,.018,.01],c:[.25,.2,.15],noInk:1});
 for(let i=0;i<6;i++)draw(BOX,{P,p:[-.03+i*.012,-.025,.12],s:[.009,.016,.006],c:[.96,.94,.88],noInk:1});draw(BOX,{P,p:[0,-.08,.0],s:[.16,.02,.2],c:[.3,.25,.2]});}
// archive shelf ending
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 journal(xf([.3,.95,1.3],[0,.6+t*.25,0],1.3),.4);}
// ---------- timeline ----------
const S=[[0,1.7,sGlobe],[1.7,5.65,sBuild],[5.65,8.1,sWrong],[8.1,10.9,sCopeX],[10.9,14.0,sPoint],[14.0,16.5,sMarshX],[16.5,20.25,sJournal],[20.25,23.2,sApart],
 [23.2,25.45,sWars],[25.45,29.95,sCrews],[29.95,32.2,sSpy],[32.2,35.7,sSmash],[35.7,38.8,sTrain],[38.8,43.6,sEighteen],[43.6,47.05,sHundred],[47.05,49.9,sDinos],
 [49.9,54.2,sHerald],[54.2,55.9,sRuin],[55.9,61.1,sBroke],[61.1,64.55,sBody],[64.55,68.7,sSkull],[68.7,77.0,sArchive]];
const END=77.0;
const YP=y=>(y-1860)/45;
const RIB=[[1.7,YP(1868),'1868'],[25.45,YP(1877),'1870s'],[49.9,YP(1890),'1890'],[55.9,YP(1899),'1899']];
function overlays(T,fn,lt){const al=ss(1.7,2.2,T)*(1-ss(68.4,68.7,T));
 if(T<25.45)badge('PHILADELPHIA','PENNSYLVANIA · 1868',-75.16,39.95,T,al);
 else if(T<49.9)badge('WYOMING','THE AMERICAN WEST · 1870s',-106.1,41.9,T,al);
 else if(T<54.2)badge('NEW YORK','USA · 1890',-74.0,40.7,T,al);
 else if(T<64.55)badge('UNITED STATES','1890s',-77,39,T,al);
 else badge('PHILADELPHIA','TODAY',-75.16,39.95,T,al);
 ribbon(T,RIB,['1860','1905'],al*(T<61.1?1:0)*(1-ss(60.8,61.1,T)));
 seal(1,'THE MISTAKE',5.7,T);seal(2,'THE WAR',23.25,T);seal(3,'THE TWIST',35.75,T);seal(4,'THE PRICE',54.25,T);
 if(fn===sBuild)tag('A GIANT SEA REPTILE',W/2,420,2.2,5.5,T,{size:38});
 if(fn===sWrong)bigText([['HEAD ON',90,PARCH],['THE TAIL!',110,GOLD]],6.9,8.0,T,540);
 if(fn===sCopeX)museum('EDWARD DRINKER COPE','fossil hunter · Philadelphia','1840–1897',560,960,8.3,10.85,T,'r');
 if(fn===sPoint)tag(T<12.3?'HIS FRIEND SPOTS IT':'THE HEAD GOES HERE',W/2,420,11.0,13.9,T,{size:38});
 if(fn===sMarshX)museum('OTHNIEL C. MARSH','fossil hunter · Yale','1831–1899',560,960,14.2,16.45,T,'r');
 if(fn===sJournal)tag('BUYING UP EVERY COPY',W/2,420,16.7,20.1,T,{size:38});
 if(fn===sApart)tag('FRIENDS NO MORE',W/2,420,20.5,23.1,T,{size:40});
 if(fn===sWars)bigText([['THE',70,PARCH],['BONE WARS',110,GOLD]],23.4,25.4,T,560);
 if(fn===sCrews)tag('RIVAL DIG CREWS',W/2,420,25.7,29.8,T,{size:40});
 if(fn===sSpy)tag('SPIES & STOLEN FOSSILS',W/2,420,30.1,32.1,T,{size:36});
 if(fn===sSmash)tag('SMASHED, SO THE RIVAL GETS NOTHING',W/2,420,32.5,35.6,T,{size:28});
 if(fn===sTrain)tag('TONS OF FOSSILS HEAD EAST',W/2,420,37.0,38.7,T,{size:34});
 if(fn===sDinos){tag('STEGOSAURUS',W/2,420,47.2,48.45,T,{size:42});tag('TRICERATOPS',W/2,420,48.55,49.85,T,{size:42});}
 if(fn===sHundred)tag('MORE THAN 100 NEW SPECIES',W/2,420,45.2,47.0,T,{size:34});
 if(fn===sBroke)tag('O. C. MARSH, 1899',W/2,420,56.1,58.4,T,{size:38});
 if(fn===sBody)tag('E. D. COPE, 1897',W/2,420,61.3,64.4,T,{size:38});
 if(fn===sSkull)tag('PENN MUSEUM · PHILADELPHIA',W/2,420,65.0,68.6,T,{size:32});
 if(fn===sArchive){archiveCard([['THE BONE WARS'],'Two rivals raced to beat','each other to new dinosaurs.','That race gave the world','Stegosaurus and Triceratops.'],68.9,T);{const a=ss(74.4,75.0,T);if(a>0){cx.fillStyle=`rgba(14,27,44,${a})`;cx.fillRect(0,0,W,H);}}outro(74.4,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
