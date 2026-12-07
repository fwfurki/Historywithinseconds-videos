// ===== THE FLANNAN ISLES MYSTERY (Eilean Mor, December 1900) — HistoryWithinSeconds =====
const SUBS=window.SUBS_DATA;
const LON=-7.59,LAT=58.29;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1]},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
function G(P,g){return Object.assign({},P,{gold:g||0});}
// ---------- environments ----------
const E_=(B,o)=>Object.assign({},B,o);
const GREY={sky:[.8,.83,.88],gnd:[.45,.46,.44],sunC:[.85,.84,.8],sunD:[-.4,.7,.5],fog:[.74,.78,.84],fogD:.0035,skyTop:[.42,.5,.62],clouds:.85,cloudC:[.86,.88,.92],toon:.12};
const STORM={sky:[.7,.74,.8],gnd:[.4,.42,.42],sunC:[.72,.74,.78],sunD:[-.3,.8,.5],fog:[.6,.65,.72],fogD:.005,skyTop:[.3,.36,.46],clouds:1,cloudC:[.62,.66,.72],toon:.12};
const DUSK={sky:[.92,.78,.7],gnd:[.42,.38,.38],sunC:[1,.78,.58],sunD:[-.8,.3,.3],fog:[.82,.7,.66],fogD:.003,skyTop:[.3,.36,.62],clouds:.6,cloudC:[1,.78,.66],toon:.12};
const NIGHT={sky:[.42,.48,.66],gnd:[.25,.27,.33],sunC:[.6,.66,.88],sunD:[.3,.7,.4],fog:[.22,.27,.4],fogD:.003,skyTop:[.06,.1,.24],clouds:.35,cloudC:[.36,.42,.58],toon:.12};
const IN=o=>Object.assign({noSky:1,sky:[.78,.76,.74],gnd:[.45,.42,.38],sunC:[.7,.72,.78],sunD:[-.6,.6,.4],fog:[.3,.3,.32],fogD:.01,plC:[1,.9,.75],plR:7,toon:.12},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.5)*2.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
function sea(c){draw(BOX,{p:[0,-.5,0],s:[3000,1,3000],c:c||[.1,.3,.38],g:.6,pat:5,patS:.35,noShadow:1});}
function rain(t,c,n,R,o){o=o||{};for(let i=0;i<(n||80);i++){const ph=(t*1.7+i*.137)%1;const x=c[0]+Math.sin(i*2.3)*R,z=c[2]+Math.cos(i*1.7)*R*.7;draw(CYL,{p:[x,c[1]+(1-ph)*R*1.1,z],r:[.25,0,.15],s:[(o.w||.006)*R/4,.5*R/4,(o.w||.006)*R/4],c:[.85,.9,1],u:1,a:.4,noInk:1,noShadow:1,id:0});}}
function foam(cx0,cz0,R,n,t,seed){const r=rnd(seed||5);for(let i=0;i<n;i++){const a=r()*6.28,rr=R+r()*6;const q=(t*.6+r())%1;draw(SPH,{p:[cx0+Math.cos(a)*rr,.2+q*1.6,cz0+Math.sin(a)*rr],s:[1.6+r()*2,.5+q,1.6+r()*2],c:[.95,.97,1],u:1,a:.45*(1-q),noInk:1,noShadow:1});}}
// ---------- the island (SDF mesh: steep cliffs, grassy top) ----------
const TOP=30;
function topH(x,z){const r=Math.hypot(x,z);return TOP-.0035*r*r+1.4*Math.sin(x*.07)*Math.cos(z*.05)*ss(14,30,r);}
function islandMesh(){return propMesh('isle',(x,y,z)=>{const th=Math.atan2(z,x);const R=48+7*Math.sin(3*th+.5)+4*Math.sin(7*th+1.3)+2*Math.sin(13*th);
 const d2=Math.hypot(x,z)-(R+(TOP-y)*.12);const d1=y-topH(x,z);let d=Math.max(d1,d2);d+=1.3*vnoise3(x*.09,y*.09,z*.09)*ss(-2,1,-d1)+.5*vnoise3(x*.3,y*.3,z*.3);return Math.max(d,-y-8);},[-72,-9,-72],[72,34,72],1.1);}
function island(o){o=o||{};draw(islandMesh(),{c:[.42,.56,.3],pat:1,patS:.8});
 // a few rocks/stacks around
 const r=rnd(11);for(let i=0;i<9;i++){const a=r()*6.28,R=58+r()*12;rock(xf([Math.cos(a)*R,-2,Math.sin(a)*R],[0,r()*6,0]),3+r()*4,[.42,.4,.38],i);}
 compound(o);}
// lighthouse compound on the summit: tower + keepers' cottage + wall + gate
const LH=[6,0,-4];
function lighthouse(P,o){o=o||{};const g=o.gold||0;const W1=[.96,.95,.92];
 draw(CYL,{P,p:[0,0,0],s:[2.4,1.0,2.4],c:[.7,.68,.64],pat:6,patS:2});
 draw(FR,{P,p:[0,1,0],s:[2.2,15,2.2],c:W1,pat:6,patS:1.5,gold:g});
 for(let i=0;i<3;i++)draw(BOX,{P,p:[0,4+i*4.2,1.95-i*.15],s:[.5,.8,.2],c:[.2,.24,.3],g:.9});
 draw(CYL,{P,p:[0,15.9,0],s:[2.2,.35,2.2],c:[.25,.27,.28]});draw(TUBE,{P,p:[0,16.25,0],s:[2.15,.7,2.15],c:[.2,.22,.24]});
 for(let i=0;i<16;i++){const a=i/16*6.28;draw(CYL,{P,p:[Math.cos(a)*2.15,16.25,Math.sin(a)*2.15],s:[.03,.7,.03],c:[.2,.22,.24],noInk:1});}
 draw(CYL,{P,p:[0,16.25,0],s:[1.4,2.4,1.4],c:o.lit?[1,.9,.6]:[.3,.38,.45],g:1,u:o.lit?1:0,a:o.lit?1:.85});
 for(let i=0;i<8;i++){const a=i/8*6.28;draw(BOX,{P,p:[Math.cos(a)*1.4,17.45,Math.sin(a)*1.4],r:[0,-a,0],s:[.08,2.4,.08],c:[.2,.22,.24],noInk:1});}
 draw(SPH,{P,p:[0,18.6,0],s:[1.55,1.0,1.55],c:[.22,.3,.26]});draw(CYL,{P,p:[0,19.4,0],s:[.15,.6,.15],c:[.2,.2,.2]});draw(SPH,{P,p:[0,20.05,0],s:[.22,.22,.22],c:[.2,.2,.2]});
 if(o.lit){const a=(o.beamA!==undefined?o.beamA:TIME*1.1);for(const sd of[0,Math.PI]){draw(CONE,{P,p:[0,17.4,0],r:[Math.PI/2,a+sd,0],s:[2.2,60,2.2],c:[1,.9,.6],u:1,a:.16*o.lit,add:1,noInk:1,noShadow:1,id:0});}
  draw(SPH,{P,p:[0,17.4,0],s:[.9,.9,.9],c:[1,.92,.65],u:1,noInk:1});}}
function compound(o){o=o||{};const y0=topH(LH[0],LH[2]);
 lighthouse(xf([LH[0],y0-.3,LH[2]]),{lit:o.lit,gold:o.lhGold,beamA:o.beamA});
 house(xf([-3,groundY(topH,-3,-3,10,6)-.2,-3]),{w:10,d:6,floors:1,style:'plaster',wall:[.93,.92,.88],roof:[.32,.34,.36],trim:[.94,.93,.89],doorC:[.25,.3,.36]});
 // stone wall with gate
 const wall=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.ceil(L/3);for(let i=0;i<n;i++){const t=(i+.5)/n;const x=lerp(x0,x1,t),z=lerp(z0,z1,t);draw(BOX,{p:[x,topH(x,z)+.5,z],r:[0,Math.atan2(x1-x0,z1-z0),0],s:[.5,1.5,L/n+.05],c:[.86,.85,.82],pat:6,patS:2});}};
 wall(-11,-11,14,-11);wall(14,-11,14,8);wall(-11,8,-11,-11);wall(-11,8,1,8);wall(4.5,8,14,8);
 gate(xf([2.75,topH(2.75,8)-.2,8]),o.gateOpen||0);}
function gate(P,open){for(const sd of[-1,1])draw(BOX,{P,p:[sd*1.9,1.1,0],s:[.6,2.2,.6],c:[.86,.85,.82],pat:6,patS:2});
 const GP=cxf(P,xf([-1.6,0,0],[0,-open*1.6,0]));for(let i=0;i<9;i++)draw(BOX,{P:GP,p:[.18+i*.36,.85,0],s:[.05,1.4,.05],c:[.18,.2,.22],g:.5});for(const y of[.3,1.4])draw(BOX,{P:GP,p:[1.6,y,0],s:[3.2,.07,.07],c:[.18,.2,.22],g:.5});}
// ---------- ships ----------
function steamer(P,o){o=o||{};const hc=o.hull||[.16,.17,.2];const roll=o.roll||0;const Q=cxf(P,xf([0,0,0],[0,0,roll]));
 draw(SPH,{P:Q,p:[0,.6,0],s:[2.4,1.8,10],c:hc});draw(BOX,{P:Q,p:[0,1.6,0],s:[4.2,.3,15],c:[.5,.4,.3],pat:2,patS:2});
 draw(BOX,{P:Q,p:[0,1.1,0],s:[4.4,1.2,14.6],c:hc});draw(BOX,{P:Q,p:[0,.75,0],s:[4.45,.25,14.7],c:o.band||[.55,.15,.12]});
 draw(BOX,{P:Q,p:[0,2.7,-.5],s:[2.8,2,4],c:[.92,.9,.84],pat:2,patS:3});for(let i=0;i<4;i++)draw(BOX,{P:Q,p:[1.42,2.9,-2+i*1],s:[.05,.5,.6],c:o.lights?[1,.85,.5]:[.25,.3,.38],u:o.lights?1:0,g:.8,noInk:1});
 draw(CYL,{P:Q,p:[0,3.6,.8],s:[.6,3,.6],c:o.funnel||[.15,.15,.15]});draw(CYL,{P:Q,p:[0,5.5,.8],s:[.62,.5,.62],c:[.75,.6,.2]});
 for(const z of[-5.5,5.8])draw(CYL,{P:Q,p:[0,1.7,z],s:[.08,7,.08],c:[.35,.28,.2]});
 for(let i=0;i<6;i++){const q=((TIME*.35+i/6)%1);draw(SPH,{P:Q,p:[0,6.4+q*4,.8-q*6],s:[.7+q*1.6,.6+q*1.2,.7+q*1.6],c:[.42,.42,.44],a:.55*(1-q),noInk:1,noShadow:1});}
 if(o.lights)draw(SPH,{P:Q,p:[0,8.6,-5.5],s:[.18,.18,.18],c:[1,.95,.8],u:1,noInk:1});}
// ---------- people (keepers in navy uniform) ----------
const KEEP={coat:[.13,.16,.26],shirt:[.9,.9,.88],pants:[.12,.14,.2],shoes:[.1,.08,.07],hat:'naval',hatc:[.1,.12,.18]};
function keeper(P,i,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({},KEEP,{hair:HAIRS[i%4],moustache:i%2?1:0,beard:i==2?1:0,seed:20+i},o));}
// ---------- interior ----------
function room(o){o=o||{};draw(BOX,{p:[0,-.5,0],s:[12,1,12],c:[.55,.4,.26],pat:2,patS:1.4,g:.3});
 draw(BOX,{p:[0,2,-3],s:[12,5,.2],c:[.8,.78,.72],pat:6,patS:1.2});draw(BOX,{p:[-3.5,2,0],s:[.2,5,12],c:[.78,.76,.7],pat:6,patS:1.2});draw(BOX,{p:[0,.35,-2.88],s:[12,.7,.05],c:[.42,.5,.55],pat:2,patS:3});
 // window with grey sea light
 draw(BOX,{p:[1.2,2.1,-2.88],s:[1.3,1.4,.08],c:[.94,.93,.9]});draw(BOX,{p:[1.2,2.1,-2.84],s:[1.1,1.2,.04],c:[.72,.8,.88],u:1,noInk:1});draw(BOX,{p:[1.2,2.1,-2.8],s:[.05,1.2,.03],c:[.94,.93,.9]});draw(BOX,{p:[1.2,2.1,-2.8],s:[1.1,.05,.03],c:[.94,.93,.9]});}
function bed(P,mess){draw(BOX,{P,p:[0,.45,0],s:[.95,.12,2],c:[.3,.25,.2],pat:2,patS:3});for(const[x,z]of[[-.45,-.95],[.45,-.95],[-.45,.95],[.45,.95]])draw(CYL,{P,p:[x,0,z],s:[.04,.45,.04],c:[.2,.2,.22]});
 draw(BOX,{P,p:[0,.85,-.97],s:[.95,.8,.06],c:[.3,.25,.2],pat:2,patS:3});draw(BOX,{P,p:[0,.6,0],s:[.85,.18,1.9],c:[.92,.9,.84]});
 draw(SPH,{P,p:[0,.75,-.7],s:[.32,.1,.2],c:[.96,.95,.9]});
 // rumpled blanket: tilted, bunched
 draw(SPH,{P,p:[mess?.15:0,.74,mess?.35:.3],r:[0,mess?.4:0,mess?.15:0],s:[.5,.12,mess?.75:.9],c:[.55,.2,.18],pat:2,patS:8});if(mess)draw(SPH,{P,p:[-.2,.8,.7],r:[.3,.6,0],s:[.32,.14,.3],c:[.55,.2,.18]});}
function wallClock(P,swing,g){draw(BOX,{P,p:[0,0,0],s:[.5,1.3,.18],c:[.42,.24,.12],pat:2,patS:4,gold:g});draw(CYL,{P,p:[0,.35,.1],r:[Math.PI/2,0,0],s:[.2,.03,.2],c:[.96,.94,.86],gold:g});
 for(let i=0;i<12;i++){const a=i/12*6.28;draw(BOX,{P,p:[Math.sin(a)*.16,.35+Math.cos(a)*.16,.12],r:[0,0,-a],s:[.012,.04,.01],c:[.1,.1,.1],noInk:1});}
 draw(BOX,{P,p:[.035,.38,.13],r:[0,0,-.9],s:[.012,.1,.01],c:[.1,.1,.1],noInk:1});draw(BOX,{P,p:[-.03,.3,.13],r:[0,0,2.6],s:[.012,.14,.01],c:[.1,.1,.1],noInk:1});
 draw(BOX,{P,p:[0,-.3,.1],s:[.32,.6,.02],c:[.3,.38,.42],g:1,noInk:1});const PP=cxf(P,xf([0,.05,.11],[0,0,swing]));draw(BOX,{P:PP,p:[0,-.25,0],s:[.015,.5,.01],c:[.75,.6,.25],noInk:1});draw(CYL,{P:PP,p:[0,-.52,0],r:[Math.PI/2,0,0],s:[.07,.015,.07],c:[.85,.68,.28],g:.8,noInk:1});}
function oilskin(P,g,sway){const Q=cxf(G(P,g),xf([0,0,0],[sway||0,0,(sway||0)*.5]));draw(CYL,{P:Q,p:[0,-.05,0],r:[Math.PI/2,0,0],s:[.03,.12,.03],c:[.3,.2,.12]});
 draw(FR,{P:Q,p:[0,-1.25,.08],s:[.38,1.2,.24],c:[.78,.6,.18],g:.5});draw(SPH,{P:Q,p:[0,-.12,.08],s:[.26,.12,.18],c:[.78,.6,.18],g:.5});
 for(const sd of[-1,1])draw(FR,{P:Q,p:[sd*.27,-.95,.1],r:[0,0,sd*.12],s:[.1,.85,.1],c:[.74,.56,.16],g:.5});draw(SPH,{P:Q,p:[0,-.02,.0],s:[.2,.13,.18],c:[.78,.6,.18],g:.5});for(let i=0;i<5;i++)draw(SPH,{P:Q,p:[0,-.35-i*.3,.33+i*.022],s:[.035,.035,.02],c:[.2,.16,.1],noInk:1});for(const sd of[-1,1])draw(BOX,{P:Q,p:[sd*.2,-1.3,.3+.03],r:[-.06,0,0],s:[.2,.03,.04],c:[.55,.42,.12],noInk:1});draw(TUBE,{P:Q,p:[0,-2.05,.08],s:[.62,.06,.34],c:[.6,.45,.12],noInk:1});}
function pegRow(P,coat,g,sway){draw(BOX,{P,p:[0,0,0],s:[1.8,.14,.05],c:[.45,.3,.18],pat:2,patS:4});for(let i=0;i<3;i++){const x=-.6+i*.6;draw(CYL,{P,p:[x,0,.08],r:[Math.PI/2,0,0],s:[.03,.12,.03],c:[.35,.22,.12]});if(coat[i])oilskin(cxf(P,xf([x,.02,.12])),g,sway);}}
// ================= SCENES =================
function sGlobe(t){const k=ease(ss(0,2.3,t));env({...SPACE,eye:[0,0,lerp(6.2,3.5,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.0,ss(.8,1.4,t));stars(90,40);}
// 1. the clue: one coat on its peg (hook)
function hall(){room();draw(BOX,{p:[2.5,2,0],s:[.2,5,12],c:[.88,.86,.8],pat:6,patS:1.2});
 draw(BOX,{p:[-1.2,1.2,-2.86],s:[1.2,2.3,.08],c:[.94,.93,.89]});draw(BOX,{p:[-1.2,1.15,-2.82],s:[1.0,2.15,.05],c:[.28,.32,.38],pat:2,patS:5});}
function sCoat(t){const k=ease(ss(0,2.9,t));const E=[lerp(1.2,.5,k),lerp(1.7,1.55,k),lerp(2.6,1.7,k)],TG=[-.05,1.25,-2.7];
 env(IN({eye:E,tgt:TG,fov:40,plP:[.8,2.4,-1],plC:[.75,.68,.56],plR:5,shadow:{c:[0,1.3,-2.7],r:1.6},desat:.3,dof:[Math.hypot(...sub(E,TG)),.8]}));hall();
 pegRow(xf([0,1.9,-2.78]),[0,1,0],.45,.03*Math.sin(TIME*1.3));draw(BOX,{p:[1.6,.45,-2.5],s:[.5,.9,.5],c:[.4,.28,.18],pat:2,patS:4});}
// 2. December 1900, Eilean Mor: aerial orbit of the island
function sIsland(t){const a=lerp(2.2,2.75,ease(ss(0,3.4,t)));const R=lerp(150,120,ease(ss(0,3.4,t)));const E=[Math.cos(a)*R,lerp(70,55,t/3.4),Math.sin(a)*R],TG=[0,16,0];
 env(E_(GREY,{eye:E,tgt:TG,fov:44,far:1500,shadow:{c:[0,20,0],r:70}}));sea();island({lhGold:.5});foam(0,0,52,26,TIME,3);
 for(let i=0;i<6;i++){const q=(TIME*.15+i/6)%1;const x=-40+q*90,y=36+Math.sin(i*2+TIME)*3;draw(BOX,{p:[x,y,-20+i*8],r:[0,0,Math.sin(TIME*6+i)*.5],s:[.9,.06,.25],c:[.95,.95,.95],noInk:1});}}
// 3. 20 miles west of the Outer Hebrides: high aerial, distant coast
function sFar(t){const k=ease(ss(0,4.1,t));const E=[lerp(-60,-120,k),lerp(110,320,k),lerp(160,330,k)],TG=[lerp(0,120,k),0,lerp(0,-60,k)];
 env(E_(GREY,{eye:E,tgt:TG,fov:46,far:4000,fogD:.0009,shadow:{c:[0,20,0],r:70}}));sea();island({lhGold:.6});
 // the distant coastline of Lewis (east), and a dashed gold line toward it
 draw(BOX,{p:[900,-8,-200],r:[0,.35,0],s:[220,26,2600],c:[.4,.52,.32],pat:1,patS:.5});for(let i=0;i<6;i++)rock(xf([800,-10,-1200+i*450],[0,i,0]),40,[.45,.5,.35],i+20);
 const n=Math.floor(20*ss(.6,2.6,t));for(let i=0;i<n;i++){draw(BOX,{p:[60+i*40,2,-12-i*9],r:[0,1.35,0],s:[3,1.2,16],c:[1,.72,.2],u:1,noInk:1,noShadow:1});}
 if(t>1.4)camPlaque(E,TG,lerp(90,150,k),lerp(10,16,k),-lerp(4,7,k),lerp(7,11,k),Math.round(20*ss(1.5,3,t)),2,'MILES OUT TO SEA');}
// 4. the brand-new lighthouse at dusk, beam sweeping (museum label)
function sLight(t){const a=lerp(.4,1.1,ease(ss(0,3.6,t)));const R=44;const c=[LH[0],topH(LH[0],LH[2]),LH[2]];const E=[c[0]+Math.cos(a)*R,c[1]+lerp(8,12,t/3.6),c[2]+Math.sin(a)*R],TG=[c[0]-2,c[1]+9,c[2]];
 env(E_(DUSK,{eye:E,tgt:TG,fov:44,far:900,shadow:{c,r:24},bloom:.5}));sea([.12,.28,.38]);island({lit:1,lhGold:.6,beamA:TIME*.9});}
// 5. 15 Dec 1900, night: a passing steamer sees no light
function sSteamer(t){const z=lerp(-60,-10,t/4.6);const k=ease(ss(0,4.6,t));const E=[lerp(36,30,k),lerp(13,12,k),z+lerp(44,38,k)],TG=[-60,4,z-50];
 env(E_(NIGHT,{eye:E,tgt:TG,fov:44,far:1600,fogD:.0018,shadow:{c:[0,0,z],r:20},bloom:.4}));sea([.06,.16,.24]);
 steamer(xf([0,0,z],[0,0,0]),{lights:1,roll:.04*Math.sin(TIME*1.4)});
 const IP=xf([-260,0,-260]);draw(islandMesh(),{P:IP,c:[.2,.24,.22],pat:1,patS:.8});lighthouse(cxf(IP,xf([LH[0],topH(LH[0],LH[2])-.3,LH[2]])),{gold:ss(1.5,2.5,t)*.9});
 // lookout on deck
 keeper(xf([1.2,1.75,z+4],[0,-2.3,0]),3,{coat:[.2,.18,.16],hat:'cap',hatc:[.15,.15,.15],head:[0,-.3,0],armR:[-1.4,0,.3],elbowR:1.6});
 for(let i=0;i<50;i++){const r=rnd(i+3);draw(SPHL,{p:[-600+r()*600,140+r()*120,-500-r()*300],s:[.7,.7,.7],c:[1,1,1],u:1,noInk:1,noShadow:1});}}
// 6. the light is out: close on the dark lantern
function sDark(t){const k=ease(ss(0,1.6,t));const c=[LH[0],topH(LH[0],LH[2])-.3,LH[2]];const E=[c[0]+lerp(9,7.5,k),c[1]+lerp(17,17.8,k),c[2]+lerp(9,7.5,k)],TG=[c[0],c[1]+17,c[2]];
 env(E_(NIGHT,{eye:E,tgt:TG,fov:42,far:900,shadow:{c:TG,r:8},desat:.2}));sea([.06,.16,.24]);island({lhGold:.8});rain(TIME,[TG[0]+3,TG[1]-6,TG[2]+3],70,10);}
// 7. storms keep the relief boat away (Hesperus in heavy seas) — counter of days
function sStorm(t){const k=ease(ss(0,3.6,t));const E=[lerp(-24,-20,k),lerp(7,6,k),lerp(20,16,k)],TG=[0,3,0];
 env(E_(STORM,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,0],r:16}}));sea([.12,.26,.32]);
 const roll=.18*Math.sin(TIME*1.5),pitch=.08*Math.sin(TIME*1.1);steamer(xf([0,.3*Math.sin(TIME*1.5),0],[pitch,.4,0]),{hull:[.15,.18,.24],band:[.85,.75,.3],funnel:[.85,.7,.2],roll});
 for(let i=0;i<40;i++){const r=rnd(i+7);const x=-60+r()*90,z=-60+r()*80;const q=.5+.5*Math.sin(TIME*1.3+i);draw(SPH,{p:[x,.02,z],s:[1.2+r(),.12*q+.02,.5],r:[0,r()*3,0],c:[.92,.95,.98],noInk:1,noShadow:1});}
 rain(TIME,[E[0]*.6,2,E[2]*.6],90,14);
 if(t>.6)camPlaque(E,TG,18,-1.4,-1.4,1.5,Math.round(11*ss(.8,3.2,t)),2,'DAYS OF STORMS');}
// 8. Joseph Moore climbs the steps (museum label)
function cliffSet(o){o=o||{};// a local close set at the landing: cliff wall, steps, railing
 draw(BOX,{p:[0,-.5,0],s:[600,1,600],c:[.12,.3,.36],g:.6,pat:5,patS:.6,noShadow:1});
 const r=rnd(4);for(let i=0;i<14;i++){const x=-28+i*4.2;rock(xf([x,-3,-6-r()*3],[0,r()*6,0]),7+r()*3,[.45,.42,.4],i+3);}
 for(let i=0;i<10;i++){const x=-24+i*5;rock(xf([x,6,-12-r()*4],[0,r()*6,0]),9+r()*3,[.48,.45,.42],i+40);}
 // concrete landing + steps climbing the cliff
 draw(BOX,{p:[2,1.2,-.6],s:[6,.6,3.2],c:[.7,.68,.64],pat:6,patS:2});
 for(let i=0;i<26;i++)draw(BOX,{p:[5.5+i*.55,1.5+i*.42,-2.4-i*.1],s:[.55,.42,1.6],c:[.72,.7,.66],pat:6,patS:2});
 const bend=o.bent||0;for(let i=0;i<7;i++){const x=-.6+i*.9;const tw=bend*(i>1&&i<6?Math.sin(i*1.7)*.6:0);draw(CYL,{p:[x,2.0,.95],r:[tw,0,tw*.6],s:[.04,1.0,.04],c:[.22,.24,.26],g:.5});}
 if(!bend)draw(BOX,{p:[2.1,2.95,.95],s:[5.6,.06,.06],c:[.22,.24,.26],g:.5});else{lineC(xf([0,0,0]),[-.6,2.95,.95],[1.4,2.4,1.6],.035,[.22,.24,.26]);lineC(xf([0,0,0]),[1.4,2.4,1.6],[3.3,3.2,.6],.035,[.22,.24,.26]);lineC(xf([0,0,0]),[3.3,3.2,.6],[4.8,2.95,.95],.035,[.22,.24,.26]);}
 for(let i=0;i<10;i++){const x=6+i*1.4;draw(CYL,{p:[x,2.6+i*1.07,-1.6],s:[.035,.9,.035],c:[.22,.24,.26],g:.5});}}
function sMoore(t){const k=ease(ss(0,3.2,t));const s=lerp(4,13,t/3.2);const px=5.5+s*.55,py=1.5+s*.42+.2,pz=-2.4-s*.1;
 const E=[px-lerp(6,5,k),py+lerp(1.5,2.5,k),pz+lerp(8,7,k)],TG=[px+1,py+1.2,pz];
 env(E_(GREY,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[px,py,pz],r:10}}));cliffSet();
 keeper(xf([px,py,pz],[0,Math.PI/2+.2,0]),0,{gold:.6,walk:1,phase:TIME*5.5,lean:.15});
 const r=rnd(9);for(let i=0;i<5;i++){const q=(TIME*.12+i/5)%1;draw(BOX,{p:[px-10+q*30,py+8+Math.sin(TIME*2+i)*2,pz-8-i*3],r:[0,0,Math.sin(TIME*6+i)*.5],s:[.7,.05,.2],c:[.95,.95,.95],noInk:1});}}
// 9. gate and door shut
function sGate(t){const k=ease(ss(0,2.1,t));const y=topH(2.75,12);const E=[lerp(4.5,3.5,k),y+lerp(2.4,2.1,k),lerp(17,15,k)],TG=[2.5,y+1.4,4];
 env(E_(GREY,{eye:E,tgt:TG,fov:42,far:900,shadow:{c:[2.5,y,6],r:12}}));sea();island({lhGold:0});
 keeper(xf([2.6,topH(2.6,11),lerp(13,11.2,ease(ss(0,1.6,t)))],[0,Math.PI,0]),0,{walk:1-ss(1.2,1.6,t),phase:TIME*5.5,armR:t>1.6?[-1.1,0,.2]:undefined,elbowR:t>1.6?.6:undefined});
 // highlight gate + door in gold
 draw(BOX,{p:[2.75,topH(2.75,8)+1,8],s:[3.4,2.2,.4],c:[1,.8,.3],u:1,a:.12*PULSE+.05,add:1,noInk:1,noShadow:1});}
// 10. beds unmade
function sBeds(t){const k=ease(ss(0,1.6,t));const E=[lerp(1.8,1.4,k),lerp(2.2,2.0,k),lerp(3.6,3.0,k)],TG=[-.6,.7,-.8];
 env(IN({eye:E,tgt:TG,fov:44,plP:[.5,2.6,0],plR:7,shadow:{c:[-.6,.5,-.8],r:3},desat:.25}));room();
 for(let i=0;i<3;i++)bed(G(xf([-2.6+i*1.3,0,-1.7]),i==1?.6:.4),1);
 draw(BOX,{p:[1.8,.4,-2.4],s:[.6,.8,.5],c:[.45,.3,.18],pat:2,patS:4});}
// 11. the clock had stopped
function sClock(t){const k=ease(ss(0,1.8,t));const E=[lerp(1.1,.5,k),lerp(2.0,2.05,k),lerp(.4,-.4,k)],TG=[-.1,1.95,-2.85];
 env(IN({eye:E,tgt:TG,fov:40,plP:[.4,2.6,-1.6],plC:[.55,.5,.42],plR:4,shadow:{c:[0,2,-2.8],r:1.2},desat:.3,dof:[Math.hypot(...sub(E,TG)),.6]}));room();
 wallClock(xf([-.1,2.05,-2.84]),0,.35);draw(BOX,{p:[1.2,1.1,-2.6],s:[1.2,.06,.5],c:[.45,.3,.18],pat:2,patS:4});draw(CYL,{p:[1.0,1.22,-2.6],s:[.08,.18,.08],c:[.8,.8,.82],g:.6});}
// 12. one set of oilskins still on its peg (two pegs empty)
function sPegs(t){const k=ease(ss(0,3.3,t));const E=[lerp(-1.8,.2,k),lerp(1.8,1.6,k),lerp(1.6,1.9,k)],TG=[0,1.3,-2.7];
 env(IN({eye:E,tgt:TG,fov:42,plP:[.8,2.4,-1],plC:[.75,.68,.56],plR:5,shadow:{c:[0,1.3,-2.7],r:1.8},desat:.35}));hall();
 pegRow(xf([0,1.9,-2.78]),[0,1,0],.5,0);
 // ghost outlines of the two missing coats
 for(const x of[-.6,.6])draw(FR,{p:[x,.7,-2.62],s:[.36,1.15,.2],c:[1,.85,.5],u:1,a:.08+.05*PULSE,add:1,noInk:1,noShadow:1});
}
// 13. someone ran outside into the storm without his coat (silhouette from behind)
function sRun(t){const k=ease(ss(0,4.2,t));const y0=topH(0,4);const E=[lerp(9.5,8.5,k),y0+lerp(3,2.6,k),lerp(-1.5,.5,k)],TG=[.5,y0+1.1,6.5];
 env(E_(STORM,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[1,y0,4],r:14}}));sea([.12,.26,.32]);island({gateOpen:ss(1.6,2.2,t)});
 const p=ss(.3,4.2,t);const x=lerp(0,2.75,ss(0,.55,p))+ss(.6,1,p)*1.5,z=lerp(.6,8,ss(0,.6,p))+ss(.6,1,p)*4;const yaw=p<.6?Math.atan2(2.75,7.4):.35;
 keeper(xf([x,topH(x,z),z],[0,yaw,0]),2,{gold:.6,jacket:false,coat:[.92,.92,.9],hat:false,walk:1.4,phase:TIME*8,lean:.2,armR:[.3,0,.2],armL:[-.5,0,-.2]});
 rain(TIME,[3,y0-2,5],120,10);
 draw(BOX,{p:[0,topH(0,0)+1.05,.08],s:[.8,1.6,.05],c:[1,.85,.55],u:1,noInk:1});}
// 14. the three keepers as museum exhibits — then the plinths stand empty
function gallery(){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.5,.4,.3],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:[.2,.26,.34],pat:6});
 for(const sd of[-1,1])draw(BOX,{p:[sd*7,4,0],s:[.3,9,20],c:[.2,.26,.34],pat:6});}
function sKeepers(t){const a=-.25+t*.1;const R=lerp(8.6,7.6,ease(ss(0,4.9,t)));const E=[Math.sin(a)*R,lerp(2.6,2.3,ss(0,4,t)),Math.cos(a)*R],TG=[0,1.6,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,4.5,3],plC:[1,.88,.66],plR:14,shadow:{c:[0,0,0],r:5},sky:[.8,.8,.82]}));gallery();
 const fade=ss(3.6,4.6,t);
 for(let i=0;i<3;i++){const x=(i-1)*1.25,zz=i==1?.4:-1.4;draw(CYL,{p:[x,0,zz],s:[.75,.9,.75],c:[.85,.82,.76],pat:6});draw(CYL,{p:[x,.9,zz],s:[.82,.08,.82],c:[.9,.87,.8]});
  const on=ss(.1+i*1.2,.5+i*1.2,t);if(on>0&&fade<1){const P=xf([x,.98,0],[0,(i-1)*.25+t*.2,0]);const sc=on*(1-fade);if(sc>.02)keeper(xf([x,.98,zz],[0,(i-1)*-.2,0],sc),i,{gold:.6});}
  }}
// 15. the west landing: twisted railings
function sLanding(t){const k=ease(ss(0,2.9,t));const E=[lerp(-3,-1.5,k),lerp(4.2,3.6,k),lerp(7.5,6.2,k)],TG=[2,2.3,.5];
 env(E_(GREY,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[2,1,0],r:8}}));cliffSet({bent:1});
 for(let i=0;i<5;i++){const r=rnd(i+30);rock(xf([-1+r()*6,1.5,-.8+r()*.6],[0,r()*6,0]),.5+r()*.4,[.5,.47,.44],i+70);}
 draw(BOX,{p:[2.1,2.6,1.3],s:[6,1.8,.8],c:[1,.8,.3],u:1,a:.1+.05*PULSE,add:1,noInk:1,noShadow:1});}
// 16. the rope box, 33 m above the sea, smashed
function sBox(t){const k=ease(ss(0,3.6,t));const E=[lerp(-4,-6,k),lerp(4,15,k),lerp(10,14,k)],TG=[6,lerp(3,14,k),-3];
 env(E_(GREY,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[6,10,-3],r:14}}));cliffSet({bent:1});
 // the smashed box on the ledge high up + ropes strewn down the rocks
 const B=[9,15.3,-4.4];draw(BOX,{p:[B[0],B[1],B[2]],r:[.3,.4,.5],s:[1.4,.15,1],c:[.6,.45,.28],pat:2,patS:3,gold:1});draw(BOX,{p:[B[0]+.9,B[1]-.2,B[2]+.4],r:[.8,.1,1.2],s:[1.2,.12,.5],c:[.6,.45,.28],pat:2,patS:3,gold:1});
 draw(BOX,{p:[B[0]-.8,B[1]-.4,B[2]+.2],r:[1.1,.5,.2],s:[.9,.12,.6],c:[.6,.45,.28],pat:2,patS:3,gold:1});
 for(let i=0;i<12;i++){const a=[B[0]-i*.6,B[1]-i*1.1,B[2]+Math.sin(i)*.5],b=[B[0]-(i+1)*.6,B[1]-(i+1)*1.1,B[2]+Math.sin(i+1)*.5];lineC(xf([0,0,0]),a,b,.06,[.75,.62,.4],{gold:.6});}
 // height marker: dashed gold line down to the sea
 const n=Math.floor(15*ss(1.0,2.6,t));for(let i=0;i<n;i++)draw(BOX,{p:[11.5,15.3-i*1.05,-3],s:[.12,.6,.12],c:[1,.72,.2],u:1,noInk:1,noShadow:1});
 if(t>1.2)camPlaque(E,TG,lerp(9,13,k),-.8,1.3,lerp(1.0,1.3,k),Math.round(33*ss(1.3,2.8,t)),2,'METRES ABOVE SEA');}
// 17. the verdict: a giant wave sweeps the landing
function sWave(t){const k=ease(ss(0,4.2,t));const E=[lerp(-44,-40,k),lerp(12,13,k),lerp(-6,-3,k)],TG=[2,5,5];
 env(E_(STORM,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[2,2,-2],r:16}}));cliffSet();
 const w=ss(.5,2.5,t),back=ss(2.7,4.2,t);const wz=lerp(46,3,w)+back*14;const wh=lerp(3,15,w)*(1-back*.75);
 const gone=t>2.3;if(!gone)for(let i=0;i<3;i++)keeper(xf([.6+i*1.4,1.5,-.6+(i%2)*.4],[0,.2,0]),i,{gold:.7,armR:[-1.2,0,.2],elbowR:.6,armL:[-1.1,0,-.2],elbowL:.6,worry:1,jacket:i!=2,coat:i==2?[.92,.92,.9]:undefined,hat:i==2?false:'naval'});
 draw(SPH,{p:[2,0,wz],s:[22,wh,7],c:[.2,.42,.5],g:.7,pat:5,patS:.6,noShadow:1});draw(SPH,{p:[2,wh*.85,wz-3],s:[21,wh*.25,3.5],c:[.95,.97,1],noInk:1,noShadow:1});
 for(let i=0;i<24;i++){const r=rnd(i+50);const q=(TIME*.9+r())%1;draw(SPH,{p:[-14+r()*32,wh*(.7+q*.4),wz-4-r()*3],s:[.6+r()*.6,.5+r()*.4,.6+r()*.6],c:[.96,.98,1],noInk:1,noShadow:1});}
 rain(TIME,[-20,6,0],80,14);}
// 18. the creepy diary entries: invented later (logbook, a gold "MYTH" stamp)
const LOG=mkCanvas(1024,640,(g,w,h)=>{g.fillStyle='#efe3c8';g.fillRect(0,0,w,h);g.fillStyle='#d9c9a4';g.fillRect(w/2-3,0,6,h);
 g.strokeStyle='#3a2a1a';g.lineWidth=3;const r=rnd(7);for(let s=0;s<2;s++)for(let l=0;l<13;l++){let x=s*w/2+40,y=60+l*42;g.beginPath();g.moveTo(x,y);while(x<s*w/2+w/2-40-r()*60){x+=6;g.lineTo(x,y+Math.sin(x*.4+l)*6*r()+(r()-.5)*3);}g.stroke();}
 g.strokeStyle='rgba(120,160,190,.5)';g.lineWidth=1;for(let l=0;l<14;l++){g.beginPath();g.moveTo(0,48+l*42);g.lineTo(w,48+l*42);g.stroke();}});
const MYTH=mkCanvas(512,256,(g,w,h)=>{g.strokeStyle='#c8860e';g.lineWidth=14;g.beginPath();g.roundRect(14,14,w-28,h-28,30);g.stroke();g.fillStyle='#c8860e';g.font='900 120px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText('MYTH',w/2,h/2+6);});
function sDiary(t){const k=ease(ss(0,4.2,t));const E=[lerp(.5,.1,k),lerp(2.3,2.0,k),lerp(1.7,1.3,k)],TG=[0,.5,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[.6,2.2,.8],plC:[1,.85,.6],plR:5,shadow:{c:[0,.8,0],r:1.4},sky:[.9,.86,.8]}));
 draw(BOX,{p:[0,.38,0],s:[2.4,.08,1.6],c:[.45,.3,.17],pat:2,patS:3});draw(BOX,{p:[0,-.5,0],s:[8,1,8],c:[.35,.3,.26],pat:2});
 draw(BOX,{p:[0,.44,0],s:[1.08,.05,.7],c:[.32,.18,.1]});useTex('log',LOG);draw(QUAD,{p:[0,.47,0],r:[-Math.PI/2,0,0],s:[1.0,.62,1],c:[1,1,1],tex:3,noInk:1});
 // candle
 draw(CYL,{p:[.75,.42,-.35],s:[.05,.25,.05],c:[.95,.93,.86]});draw(SPH,{p:[.75,.72,-.35],s:[.025,.05,.025],c:[1,.8,.4],u:1,noInk:1});
 // stamp comes down
 const st=ss(1.4,1.75,t);const sy=lerp(1.3,.5,st);draw(CYL,{p:[.2,sy,.05],s:[.09,.04,.09],c:[.7,.55,.25],g:.8});draw(CYL,{p:[.2,sy+.04,.05],s:[.03,.16,.03],c:[.35,.22,.12]});draw(SPH,{p:[.2,sy+.22,.05],s:[.06,.06,.06],c:[.35,.22,.12]});
 if(t>1.75){useTex('myth',MYTH);draw(QUAD,{p:[-.12,.476,.02],r:[-Math.PI/2,0,.2],s:[.42,.21,1],c:[1,1,1],tex:3,noInk:1,u:1,a:ss(1.75,1.9,t)});}}
// 19. the truth is colder: calm grey sea, the light burning again, slow pull back
function sEnd(t){const k=ease(ss(0,4.9,t));const E=[lerp(-80,-150,k),lerp(30,60,k),lerp(90,170,k)],TG=[0,18,0];
 env(E_(DUSK,{eye:E,tgt:TG,fov:44,far:1500,shadow:{c:[0,20,0],r:70},bloom:.5,desat:.15}));sea([.1,.26,.36]);island({lit:1,beamA:TIME*.8});
 for(let i=0;i<4;i++){const q=(TIME*.1+i/4)%1;draw(BOX,{p:[-60+q*120,40+i*3,-30+i*12],r:[0,0,Math.sin(TIME*5+i)*.5],s:[1.2,.08,.3],c:[.95,.95,.95],noInk:1});}}
// archive: shelf + a small lighthouse model on the desk
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 lighthouse(xf([.4,.93,1.3],[0,t*.3,0],.028),{lit:1,gold:.3,beamA:TIME});}
// ---------- timeline ----------
const S=[[0,2.5,sGlobe],[2.5,5.75,sCoat],[5.75,8.85,sIsland],[8.85,12.95,sFar],[12.95,16.55,sLight],[16.55,21.2,sSteamer],[21.2,22.6,sDark],[22.6,26.3,sStorm],
 [26.3,29.45,sMoore],[29.45,31.55,sGate],[31.55,33.2,sBeds],[33.2,35.0,sClock],[35.0,38.3,sPegs],[38.3,42.45,sRun],[42.45,47.4,sKeepers],[47.4,50.2,sLanding],
 [50.2,53.95,sBox],[53.95,58.1,sWave],[58.1,62.5,sDiary],[62.5,67.4,sEnd],[67.4,75.5,sArchive]];
const END=75.5;
const DY=d=>(d-1)/30;
const RIB=[[5.75,DY(1),'DECEMBER 1900'],[16.6,DY(15),'15 DEC 1900'],[22.65,DY(26),'26 DEC 1900'],[58.2,1,'DECADES LATER']];
function overlays(T,fn,lt){const al=ss(2.5,3.0,T)*(1-ss(67.1,67.4,T));
 badge('EILEAN MOR','SCOTLAND · 1900',LON,LAT,T,al);
 ribbon(T,RIB,['1 DEC','31 DEC'],al);
 seal(1,'THE DARK LIGHT',16.6,T);seal(2,'THE CLUES',29.5,T);seal(3,'THE TWIST',47.45,T);
 if(fn===sCoat)bigText([['THREE MEN',84,PARCH],['VANISHED',120,GOLD]],2.6,5.6,T,960);
 if(fn===sIsland)tag('EILEAN MOR · FLANNAN ISLES',W/2,420,6.0,8.8,T,{size:38});
 if(fn===sFar)tag('WEST OF THE OUTER HEBRIDES',W/2,420,9.2,12.9,T,{size:36});
 if(fn===sLight)museum('FLANNAN ISLES LIGHT','lighthouse · 23 m tall','first lit Dec 1899',560,900,13.3,16.4,T,'r');
 if(fn===sSteamer)tag('A PASSING STEAMER',W/2,420,18.0,21.1,T,{size:40});
 if(fn===sDark)tag('THE LIGHT IS OUT',W/2,420,21.3,22.55,T,{size:42});
 if(fn===sStorm)tag('RELIEF BOAT DELAYED',W/2,420,22.8,26.2,T,{size:40});
 if(fn===sMoore)museum('JOSEPH MOORE','relief keeper','arrives 26 Dec 1900',560,900,26.5,29.35,T,'r');
 if(fn===sGate)tag('GATE AND DOOR SHUT',W/2,420,30.7,31.5,T,{size:40});
 if(fn===sBeds)tag('BEDS UNMADE',W/2,420,31.7,33.15,T,{size:42});
 if(fn===sClock)tag('CLOCK STOPPED',W/2,420,33.3,34.95,T,{size:42});
 if(fn===sPegs)tag('ONE COAT LEFT',W/2,420,35.2,38.25,T,{size:42});
 if(fn===sRun)tag('NO COAT, IN A STORM',W/2,420,40.4,42.4,T,{size:40});
 if(fn===sKeepers){const nm=T<43.6?'JAMES DUCAT':T<44.9?'THOMAS MARSHALL':T<46.2?'DONALD MacARTHUR':'NEVER FOUND';tag(nm,W/2,420,42.55,47.3,T,{size:40});}
 if(fn===sLanding)tag('WEST LANDING',W/2,420,47.9,50.15,T,{size:42});
 if(fn===sBox)tag('ROPE BOX SMASHED',W/2,420,51.0,53.9,T,{size:40});
 if(fn===sWave)tag('A GIANT WAVE',W/2,420,55.0,58.0,T,{size:44});
 if(fn===sDiary)tag(T<60.5?'THE "DIARY" ENTRIES?':'INVENTED DECADES LATER',W/2,420,58.3,62.4,T,{size:38});
 if(fn===sArchive){archiveCard([['FLANNAN ISLES'],'In 1971 the lighthouse became','automatic, so no keeper has had','to live on the island since.'],67.7,T);{const a=ss(73.0,73.6,T);if(a>0){cx.fillStyle=`rgba(14,27,44,${a})`;cx.fillRect(0,0,W,H);}}outro(73.0,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
