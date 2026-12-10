// ===== THE REAL CASTAWAY: Alexander Selkirk (Juan Fernandez, 1704–1709) — HistoryWithinSeconds =====
const SEAL_Y=700;
const SUBS=window.SUBS_DATA;
const JLON=-78.83,JLAT=-33.64;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(Object.assign(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),{noShadow:1}),val,dig,cap,k);}
function G(P,g){return Object.assign({},P,{gold:g||0});}
const E_=(B,o)=>Object.assign({},B,o);
const TEXC=new Map();function textTex(key,w,h,f){if(!TEXC.has(key))TEXC.set(key,mkCanvas(w,h,f));useTex(key,TEXC.get(key));}
const SUN={sky:[.9,.92,.95],gnd:[.55,.56,.5],sunC:[1,.95,.84],sunD:[-.35,.8,.5],fog:[.84,.9,.96],fogD:.0022,skyTop:[.18,.48,.92],clouds:.35,toon:.12};
const GOLDHR={sky:[.95,.86,.78],gnd:[.6,.5,.4],sunC:[1,.86,.64],sunD:[.6,.35,.6],fog:[.98,.86,.72],fogD:.003,skyTop:[.3,.48,.84],clouds:.45,toon:.12};
const GREY={sky:[.74,.78,.84],gnd:[.42,.44,.46],sunC:[.86,.88,.92],sunD:[-.3,.75,.5],fog:[.66,.72,.8],fogD:.006,skyTop:[.32,.4,.55],clouds:.9,cloudC:[.72,.75,.8],toon:.12};
const NIGHT={sky:[.34,.4,.6],gnd:[.2,.2,.28],sunC:[.36,.42,.68],sunD:[-.3,.7,.5],fog:[.1,.13,.24],fogD:.006,skyTop:[.04,.07,.18],clouds:.15,cloudC:[.3,.35,.5],toon:.12};
const IN=o=>Object.assign({noSky:1,sky:[.86,.82,.76],gnd:[.5,.44,.38],sunC:[.78,.72,.62],sunD:[-.3,.85,.4],fog:[.4,.36,.32],fogD:.008,plC:[1,.9,.72],plR:9,toon:.12},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.2)*1.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
let GK='';function ground(key,hf,c,box,pat,ps){if(GK!==key){setGrid(box[0],box[1],box[2],box[3],hf);GK=key;}draw(GRID,{c:c||[.5,.6,.3],pat:pat||1,patS:ps||1.1});}
function sea(c){draw(BOX,{p:[0,-.5,0],s:[1600,1,1600],c:c||[.1,.4,.56],g:.6,pat:5,patS:.35,noShadow:1});}
const SKIN=SKINS[0];
function warship(P,o){o=o||{};brig(P,Object.assign({hull:[.2,.16,.12],bottom:[.55,.42,.3]},o));const S=HS,L=22,B=6.2;
 for(const sd of[-1,1])for(let i=0;i<9;i++){const z=-L/2+3.2+i*2.0,u=z/L+.5;const w=Math.max(S.bw(u),.05)*B/2;const y=S.top(u)-.95;
  draw(BOX,{P,p:[sd*(w+.03),y,z],s:[.06,.55,.6],c:[.08,.06,.05],noInk:1});draw(BOX,{P,p:[sd*(w+.02),y+.45,z],s:[.05,.12,1.9],c:[.85,.65,.25],noInk:1});}
}

// ---------- island terrain (shore at z≈0 near x=0; sea is +z) ----------
const IC=[0,-46];
function hfIsl(x,z){const dx=x-IC[0],dz=z-IC[1];const r=Math.hypot(dx*.85,dz);let h=(46-r)*.07;if(r<40)h+=(40-r)*(40-r)*.012;
 h+=14*Math.exp(-((dx+14)**2+(dz+8)**2)/140)+10*Math.exp(-((dx-15)**2+(dz-4)**2)/110);
 h+=.5*Math.sin(x*.23)*Math.cos(z*.19)*clamp((40-r)/8,0,1);return Math.max(h,-5);}
function sandY(x,z){const rr=Math.hypot((x-IC[0])/57.6,(z-IC[1])/49);return -.13+3.15*(1-rr);}
function gy(x,z){return Math.max(hfIsl(x,z),sandY(x,z));}
const TREES=(()=>{const r=rnd(7),o=[];for(let i=0;i<70;i++){const a=r()*6.28,d=6+r()*31;const x=IC[0]+Math.cos(a)*d/.85,z=IC[1]+Math.sin(a)*d;o.push([x,z,1.3+r()*.9]);}return o;})();
function island(key,o){o=o||{};ground(key||'isl',hfIsl,[.36,.56,.26],o.box||[-70,70,-110,12],1,1.2);
 draw(CONE,{p:[IC[0],-.13,IC[1]],s:[57.6,3.15,49],c:[.76,.64,.46],pat:7,patS:.9,noInk:1});sea(o.sea);
 for(const[x,z,k]of TREES){if(o.clear&&o.clear(x,z))continue;tree(xf([x,gy(x,z)-.2,z]),k,null,'broad');}
 if(!o.noBush){const r=rnd(9);for(let i=0;i<26;i++){const a=r()*6.28,d=34+r()*3.5;const x=IC[0]+Math.cos(a)*d/.85,z=IC[1]+Math.sin(a)*d;if(o.clear&&o.clear(x,z))continue;bush(xf([x,gy(x,z),z]),.9+r()*.6,[.3,.5,.24]);}}}
// ---------- people ----------
function headXF(P,BN){return cxf(boneXF(Object.assign({},P),BN,3),xf([0,1.615,0]));}
function tricorn(P,BN,c){const HT=headXF(P,BN);c=c||[.12,.1,.09];draw(CYL,{P:HT,p:[0,.05,0],s:[.13,.14,.13],c});draw(CYL,{P:HT,p:[0,.06,0],s:[.26,.018,.26],c});draw(CYL,{P:HT,p:[0,.075,0],s:[.135,.02,.135],c:[.75,.58,.25],noInk:1});}
function selkirk(P,o){o=o||{};const wild=o.wild;const base=wild?{coat:[.6,.5,.38],jacket:false,shirt:[.6,.5,.38],pants:[.55,.45,.34],shoes:SKIN,hair:[.32,.22,.14],beard:1,moustache:1,hat:'cap',hatc:[.55,.44,.32],seed:7}
 :{coat:[.18,.26,.44],jacket:true,shirt:[.95,.93,.88],pants:[.82,.78,.68],shoes:[.18,.13,.1],hair:[.32,.22,.14],seed:7};
 const BN=person(P,Object.assign(base,o));if(!wild&&!o.noHat)tricorn(P,BN);return BN;}
function captain(P,o){const BN=person(P,Object.assign({coat:[.52,.16,.14],longcoat:1,shirt:[.97,.96,.94],tie:[.97,.96,.94],pants:[.22,.2,.2],shoes:[.12,.1,.08],hair:[.86,.85,.82],seed:31},o||{}));tricorn(P,BN,[.1,.08,.07]);return BN;}
function sailor(P,i,o){return person(P,Object.assign({coat:[[.3,.3,.36],[.75,.72,.66],[.5,.36,.24],[.2,.26,.4]][i%4],jacket:i%2==0,pants:[.85,.82,.74],shirt:[.95,.94,.9],hat:i%3==0?'cap':'none',hatc:[.55,.18,.15],hair:HAIRS[i%3],moustache:i%3==1,beard:i%4==2,seed:20+i},o||{}));}
function soldier(P,i,o){const BN=person(P,Object.assign({coat:[.78,.62,.3],jacket:true,pants:[.3,.26,.22],shirt:[.95,.93,.88],hair:HAIRS[1],moustache:1,seed:60+i},o||{}));const HT=headXF(P,BN);draw(CYL,{P:HT,p:[0,0,0],s:[.13,.13,.13],c:[.7,.7,.74],g:.8});draw(CYL,{P:HT,p:[0,.02,0],s:[.24,.015,.24],c:[.7,.7,.74],g:.8});return BN;}
// ---------- animals ----------
function goatSDF(){return(x,y,z)=>{let d=SD.ell(x,y,z,[0,.62,0],[.2,.2,.42]);d=SD.smin(d,SD.ell(x,y,z,[0,.74,.38],[.08,.12,.12]),.08);
 d=SD.smin(d,SD.ell(x,y,z,[0,.88,.5],[.08,.09,.15]),.05);d=SD.smin(d,SD.rc(x,y,z,[0,.8,.58],[0,.66,.62],.035,.012),.02);
 for(const sd of[-1,1]){for(const zz of[.28,-.3])d=SD.smin(d,SD.rc(x,y,z,[sd*.1,.55,zz],[sd*.1,.02,zz],.05,.026),.04);
  d=SD.smin(d,SD.rc(x,y,z,[sd*.045,.96,.44],[sd*.09,1.13,.28],.026,.01),.015);d=SD.smin(d,SD.ell(x,y,z,[sd*.12,.92,.44],[.07,.025,.035]),.01);}
 d=SD.smin(d,SD.rc(x,y,z,[0,.74,-.4],[0,.84,-.48],.03,.02),.02);return Math.max(d,-y);};}
function goat(P,o){o=o||{};const m=propMesh('goatS',goatSDF(),[-.3,-.02,-.6],[.3,1.2,.75],.016);const run=o.run===undefined?0:o.run;
 const Q=run?cxf(P,xf([0,Math.abs(Math.sin(run))*.25,0],[Math.sin(run)*.12,0,0])):P;draw(m,{P:Q,c:o.c||[.62,.5,.36],gold:o.gold||0});
 const FX=Object.assign({},Q,{noInk:1});for(const sd of[-1,1])draw(SPH,{P:FX,p:[sd*.065,.92,.58],s:[.016,.016,.016],c:[.08,.06,.05]});}
const GC=[[.62,.5,.36],[.88,.84,.76],[.4,.32,.24],[.72,.62,.48],[.3,.26,.22]];
function catSDF(){return(x,y,z)=>{let d=SD.ell(x,y,z,[0,.3,0],[.12,.12,.26]);d=SD.smin(d,SD.sph(x,y,z,[0,.42,.27],.11),.05);
 for(const sd of[-1,1]){d=SD.smin(d,SD.rc(x,y,z,[sd*.05,.5,.27],[sd*.07,.6,.26],.04,.008),.015);for(const zz of[.16,-.16])d=SD.smin(d,SD.rc(x,y,z,[sd*.06,.25,zz],[sd*.06,.02,zz],.035,.025),.03);}
 d=SD.smin(d,SD.rc(x,y,z,[0,.32,-.24],[0,.62,-.4],.03,.022),.03);return Math.max(d,-y);};}
function cat(P,o){o=o||{};const m=propMesh('catS',catSDF(),[-.2,-.02,-.5],[.2,.7,.42],.012);draw(m,{P,c:o.c||[.85,.55,.25],gold:o.gold||0});
 const FX=Object.assign({},P,{noInk:1});for(const sd of[-1,1]){draw(SPH,{P:FX,p:[sd*.045,.45,.37],s:[.022,.026,.012],c:[.62,.88,.32],u:o.night?1:0});draw(SPH,{P:FX,p:[sd*.045,.45,.382],s:[.008,.02,.005],c:[.05,.05,.05]});}}
const CATC=[[.85,.55,.25],[.3,.28,.27],[.9,.88,.84],[.55,.5,.44],[.78,.62,.42]];
function ratSDF(){return(x,y,z)=>{let d=SD.ell(x,y,z,[0,.09,0],[.07,.07,.13]);d=SD.smin(d,SD.rc(x,y,z,[0,.1,.1],[0,.07,.22],.055,.015),.03);
 for(const sd of[-1,1])d=SD.smin(d,SD.sph(x,y,z,[sd*.04,.16,.12],.026),.01);d=SD.smin(d,SD.rc(x,y,z,[0,.07,-.12],[0,.02,-.38],.016,.006),.01);return Math.max(d,-y);};}
function rat(P){const m=propMesh('ratS',ratSDF(),[-.1,-.01,-.42],[.1,.22,.26],.007);draw(m,{P,c:[.44,.4,.38],noShadow:1});}
// ---------- props ----------
function musket(P,g){draw(CYL,{P,p:[0,.06,-.1],r:[Math.PI/2,0,0],s:[.022,1.15,.022],c:[.32,.32,.35],g:.8,gold:g});draw(BOX,{P,p:[0,.045,.1],s:[.07,.07,.95],c:[.45,.28,.14],gold:g});draw(BOX,{P,p:[0,.05,-.5],r:[.1,0,0],s:[.09,.16,.4],c:[.45,.28,.14],gold:g});draw(BOX,{P,p:[.045,.08,-.15],s:[.02,.05,.12],c:[.3,.3,.32],gold:g});}
function knife(P,g){draw(BOX,{P,p:[0,.02,.12],s:[.05,.01,.26],c:[.85,.86,.9],g:.9,gold:g});draw(BOX,{P,p:[0,.025,-.1],s:[.045,.04,.16],c:[.35,.22,.12],gold:g});}
function pot(P,g){draw(CYL,{P,p:[0,0,0],s:[.2,.22,.2],c:[.22,.22,.24],g:.7,gold:g});draw(CYL,{P,p:[0,.2,0],s:[.22,.03,.22],c:[.25,.25,.27],gold:g});for(const sd of[-1,1])draw(BOX,{P,p:[sd*.23,.17,0],s:[.05,.03,.06],c:[.25,.25,.27],gold:g});}
function bible(P,g){draw(BOX,{P,p:[0,.04,0],s:[.32,.08,.42],c:[.22,.12,.08],gold:g});draw(BOX,{P,p:[.005,.04,.005],s:[.3,.065,.405],c:[.95,.9,.78],noInk:1,gold:g});draw(BOX,{P,p:[0,.082,0],s:[.18,.005,.025],c:[.9,.7,.3],noInk:1,gold:g});}
function oars(P,t,n,sp){for(let r=0;r<n;r++){const a=Math.sin(t*(sp||3)+r*.5)*.45;for(const sd of[-1,1])lineC(P,[sd*.6,.5,-.6+r*1.2],[sd*2.3,-.15,-.6+r*1.2+a],.035,[.62,.46,.28]);}}
function rowers(P,t,n,i0){for(let r=0;r<n;r++){const a=Math.sin(t*3+r*.5);sailor(cxf(P,xf([0,-.28,-.6+r*1.2],[0,Math.PI,0])),i0+r,{sit:1,armR:[-1.1-a*.3,0,.25],armL:[-1.1-a*.3,0,-.25],elbowR:.5,elbowL:.5,lean:.15+a*.12});}}
// ================= SCENES =================
function sGlobe(t){const k=ease(ss(0,1.6,t));env({...SPACE,eye:[0,0,lerp(6.2,3.3,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),JLON,JLAT,(1-k)*2.2,ss(.5,1.2,t));stars(90,40);}
// 1. wide: one man left on the beach, the boat rows back to the ship
function sAlone(t){const k=ease(ss(0,3.35,t));const E=[lerp(30,18,k),lerp(26,12,k),lerp(48,34,k)],TG=[lerp(6,4,k),lerp(2,1.5,k),lerp(4,6,k)];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:1200,shadow:{c:[2,0,4],r:30}}));island();
 selkirk(G(xf([0,gy(0,-2),-2],[0,.5,0]),.7),{armR:[-2.6,0,.4],elbowR:.2,head:[0,.3,0]});
 const bp=[lerp(3,9,ss(0,3.3,t)),0,lerp(9,20,ss(0,3.3,t))];const BP=seaP(bp,.5,TIME,.3);boat(BP,{hull:[.55,.38,.22]});rowers(BP,t,2,0);oars(BP,t,2);
 warship(seaP([10,0,95],-.9,TIME,.6),{flap:.25});}
// 2. "and he was right": the ship, low in the water
function sRight(t){const k=ease(ss(0,1.3,t));const E=[lerp(-38,-33,k),lerp(5,4.5,k),lerp(32,28,k)],TG=[0,5,0];
 env(E_(GREY,{eye:E,tgt:TG,fov:44,far:1200,desat:.35,shadow:{c:[0,0,0],r:16}}));sea([.12,.34,.44]);
 warship(G(xf([0,-1.6-t*.3,0],[.08+t*.02,.4,.12]),.5),{flap:.3,torn:1});
 for(let i=0;i<14;i++){const ph=(TIME*.8+i*.13)%1;draw(SPH,{p:[Math.sin(i*2.4)*3.5,.1+ph*.4,Math.cos(i*1.7)*9],s:[.6*(1-ph)+.2,.15,.6*(1-ph)+.2],c:[.95,.97,1],u:1,a:.6*(1-ph),noInk:1,noShadow:1});}}
// 3. museum exhibit: Alexander Selkirk
function gallery(wc){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.52,.38,.27],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:wc,pat:6});
 for(const sd of[-1,1])draw(BOX,{p:[sd*6,4,0],s:[.3,9,20],c:wc,pat:6});
 for(let i=0;i<3;i++){draw(BOX,{p:[-3.4+i*3.4,3.2,-5.8],s:[1.6,1.1,.08],c:[.75,.6,.25],g:.6});draw(BOX,{p:[-3.4+i*3.4,3.2,-5.75],s:[1.4,.9,.04],c:[[.45,.62,.75],[.8,.72,.55],[.5,.66,.48]][i],noInk:1});}}
function sPlinth(t){const a=-.55+t*.3;const R=lerp(5.6,4.7,ease(ss(0,3.2,t)));const E=[Math.sin(a)*R,lerp(2.6,2.3,ss(0,3.2,t)),Math.cos(a)*R],TG=[0,1.95,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,4.5,2.5],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));gallery([.3,.4,.48]);
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 selkirk(G(xf([0,1.08,0],[0,t*.3,0]),.6),{armL:[-.3,0,-.15],elbowL:.3});
 draw(CYL,{p:[-1.6,0,.6],s:[.35,1.1,.35],c:[.85,.82,.76],pat:6});warship(xf([-1.6,1.25,.6],[0,.8+t*.2,0],.045),{flap:.1});}
// 4. the privateer off Chile
function hfCoast(x,z){const m=x+60+8*Math.sin(z*.03);return m<0?Math.min(40,-m*.55+6*Math.sin(z*.07)*Math.cos(x*.05)+4):-6+m*.0;}
function sPrivateer(t){const k=ease(ss(0,2.05,t));const z=lerp(-6,4,t/2.05);const E=[lerp(28,24,k),lerp(5,6.5,k),z+lerp(-26,-18,k)],TG=[-4,5,z+4];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:1500,shadow:{c:[0,0,z],r:18}}));ground('coast',hfCoast,[.5,.55,.36],[-260,-40,-200,200],1,1.4);sea();
 warship(seaP([0,0,z],0,TIME,.6),{flap:.35,foam:1});}
// 5. the hold is leaking
function sLeak(t){const rl=Math.sin(TIME*1.2)*.05;const R=xf([0,0,0],[0,0,rl]);const k=ease(ss(0,2.2,t));const E=[lerp(1.8,1.4,k),lerp(1.6,1.5,k),lerp(4.6,3.8,k)],TG=[-1.4,1.0,-.6];
 env(IN({eye:E,tgt:TG,fov:46,plP:[.5,2.6,1.2],plR:9,plC:[1,.86,.6],sky:[.78,.72,.62],shadow:{c:[0,0,0],r:4}}));
 draw(BOX,{P:R,p:[0,-.1,0],s:[8,.2,10],c:[.42,.3,.2],pat:2,patS:1.4});
 for(let i=0;i<7;i++){const z=-4+i*1.3;for(const sd of[-1,1])draw(BOX,{P:R,p:[sd*2.3,1.2,z],r:[0,0,sd*.18],s:[.18,2.6,.22],c:[.38,.26,.16]});draw(BOX,{P:R,p:[0,2.55,z],s:[4.8,.18,.22],c:[.38,.26,.16]});}
 for(const sd of[-1,1])draw(BOX,{P:R,p:[sd*2.45,1.2,0],r:[0,0,sd*.18],s:[.08,2.6,10],c:[.5,.36,.22],pat:2,patS:1.6});
 // water rising
 const wl=lerp(.05,.32,ss(0,2.2,t));draw(BOX,{P:R,p:[0,wl/2-.02,0],s:[4.6,wl,9.6],c:[.2,.45,.55],pat:5,patS:2,g:.6,a:.8,noShadow:1});
 // jets through the seams
 for(let i=0;i<5;i++){const z=-3+i*1.4,y=.7+((i*.37)%1)*1.2;const L=.5+.15*Math.sin(TIME*9+i);for(let j=0;j<16;j++){const u=j/16;draw(SPH,{P:R,p:[-2.25+u*L*1.3,y-u*u*.7,z+Math.sin(j*3+TIME*20)*.015],s:[.05-.02*u,.04,.05-.02*u],c:[.8,.93,1],u:1,a:.8,noInk:1,noShadow:1});}}
 // barrels + a sailor at the pump
 for(let i=0;i<3;i++)barrel(cxf(R,xf([1.6,0,-3.6+i*.7])),[.55,.38,.22]);
 const pa=Math.sin(TIME*5);draw(BOX,{P:R,p:[-.5,0,-2.6],s:[.4,1.1,.4],c:[.45,.32,.2]});draw(BOX,{P:R,p:[-.5,1.15+pa*.12,-2.6],r:[0,0,pa*.35],s:[1.4,.07,.07],c:[.4,.3,.2]});
 sailor(cxf(R,xf([-1.05,0,-2.6],[0,Math.PI/2,0])),1,{armR:[-1.5+pa*.3,0,.2],armL:[-1.5+pa*.3,0,-.2],elbowR:.6,elbowL:.6,lean:.2,worry:1});}
function deckSet(t,o){o=o||{};const rl=Math.sin(t*.9)*.03;const R=xf([0,0,0],[rl*.4,0,rl]);sea();
 draw(BOX,{P:R,p:[0,1.2,0],s:[6.4,1.6,16],c:[.2,.16,.12],g:.3});draw(BOX,{P:R,p:[0,2.02,0],s:[6,.06,15.8],c:[.66,.52,.36],pat:2,patS:1.4});
 for(const sd of[-1,1]){draw(BOX,{P:R,p:[sd*3.05,2.5,0],s:[.18,1,16],c:[.3,.2,.12],pat:2,patS:2});draw(BOX,{P:R,p:[sd*3.05,3.03,0],s:[.3,.08,16],c:[.62,.46,.26]});
  for(let i=0;i<3;i++){const C=cxf(R,xf([sd*2.6,2.05,-4+i*4],[0,sd*Math.PI/2,0]));draw(CYL,{P:C,p:[0,.35,0],r:[Math.PI/2,0,0],s:[.16,1.3,.16],c:[.12,.12,.13],g:.5});for(const w of[-1,1])draw(CYL,{P:C,p:[w*.25,.15,.2],r:[0,0,Math.PI/2],s:[.15,.06,.15],c:[.4,.26,.14]});draw(BOX,{P:C,p:[0,.18,.25],s:[.5,.2,.8],c:[.4,.26,.14]});}}
 draw(CYL,{P:R,p:[0,2,-3.2],s:[.28,16,.28],c:[.58,.44,.28]});draw(CYL,{P:R,p:[-4,9,-3.2],r:[0,0,-Math.PI/2],s:[.14,8,.14],c:[.5,.38,.24]});if(!o.noSail)draw(BOX,{P:R,p:[0,7,-3.0],s:[7.4,4.6,.08],c:[.95,.92,.82],pat:2,patS:8});
 for(const sd of[-1,1])for(let i=0;i<5;i++)lineC(R,[sd*3,3,-5+i*.5],[sd*.3,12,-3.2],.02,[.15,.12,.1]);for(let i=0;i<3;i++)barrel(cxf(R,xf([-2.2,2.05,3+i*.6])));return R;}
// 6. on deck: the warning
function sArgue(t){const k=ease(ss(0,3.9,t));const E=[lerp(2.6,1.9,k),lerp(3.75,3.65,k),lerp(6.2,5.0,k)],TG=[0,3.35,.6];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:1200,shadow:{c:[0,2,1],r:6},dof:[4.8,5]}));const R=deckSet(TIME);
 const pt=Math.sin(TIME*3)*.15;selkirk(G(cxf(R,xf([1.0,2.05,1.4],[0,-2.2,0])),.6),{armR:[-1.2+pt,0,.6],elbowR:.3,worry:1});
 captain(cxf(R,xf([-.7,2.05,-.1],[0,.75,0])),{armL:[-.2,0,-.2],elbowL:1.2,armR:[-.2,0,.2],elbowR:1.2,head:[0,.35*Math.sin(TIME*4),0]});
 sailor(cxf(R,xf([-2.3,2.05,-2.8],[0,.6,0])),2,{});}
// 7. "then leave me here": the island off the side
function sLeaveMe(t){const k=ease(ss(0,2.85,t));const E=[lerp(-1.0,-.5,k),lerp(3.95,3.85,k),lerp(2.6,2.2,k)],TG=[lerp(8.5,9.5,k),3.4,lerp(-4.4,-5.2,k)];
 env(E_(SUN,{eye:E,tgt:TG,fov:42,far:1500,shadow:{c:[1,2,0],r:6}}));const R=deckSet(TIME,{noSail:1});
 selkirk(G(cxf(R,xf([2.2,2.05,.6],[0,Math.PI/2-.25,0])),.7),{armR:[-1.55,0,.05],elbowR:.05,head:[0,.1,0]});
 draw(CONE,{p:[150,-.4,-95],s:[60,34,50],c:[.3,.5,.26],pat:1,patS:.3});draw(CONE,{p:[175,-.4,-78],s:[42,24,36],c:[.34,.52,.28],pat:1,patS:.3});draw(CONE,{p:[128,-.4,-104],s:[30,14,26],c:[.32,.5,.27],pat:1,patS:.3});}
// 8. rowed ashore: 670 km from Chile
function sRow(t){const k=ease(ss(0,3.1,t));const bz=lerp(30,22,t/3.1);const BP=seaP([1,0,bz],Math.PI,TIME,.35);
 const E=[lerp(7,5,k),lerp(3.2,2.6,k),bz+lerp(9,7.5,k)],TG=[0,lerp(1.5,4,k),bz-12];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:1200,shadow:{c:[1,0,bz],r:8}}));island();boat(BP,{hull:[.55,.38,.22]});rowers(BP,t,2,0);oars(BP,t,2);
 selkirk(G(cxf(BP,xf([0,-.28,1.75],[0,Math.PI,0])),.6),{sit:1,head:[0,0,0]});draw(BOX,{P:BP,p:[0,.12,-1.75],s:[.7,.45,.45],c:[.5,.34,.2],pat:2,patS:4});
 camPlaque(E,TG,6.4,-.62,1.12,.4,Math.round(670*ss(.3,2.6,t)),3,'KM FROM CHILE');}
// 9. what he took: musket, knife, pot, Bible
function sKit(t){const k=ease(ss(0,3.3,t));const E=[lerp(.3,0,k),lerp(2.0,1.75,k),lerp(1.2,.85,k)],TG=[0,.1,-1.42];
 env(E_(GOLDHR,{eye:E,tgt:TG,fov:42,far:900,shadow:{c:[0,0,-1],r:4},dof:[2.9,4]}));island('islN',{box:[-24,24,-30,8],noBush:1});
 const yb=gy(0,-1.3)+.02;const ap=[0,.94,1.65,2.4];const f=[musket,knife,pot,bible];const ps=[[-.22,-1.75,Math.PI/2+.1],[-.38,-1.15,.5],[.02,-1.25,0],[.4,-1.15,-.3]];
 for(let i=0;i<4;i++){const a=ss(ap[i],ap[i]+.25,t);if(a<=0)continue;const g=ss(ap[i],ap[i]+.2,t)*(1-ss(ap[i]+.9,ap[i]+1.5,t))*.9;f[i](xf([ps[i][0],yb+(1-a)*.5,ps[i][1]],[0,ps[i][2],0],i==0?.7:1),g);}
 for(let i=0;i<6;i++)draw(SPH,{p:[-1.6+i*.55,yb,-2.2+Math.sin(i)*.2],s:[.08,.03,.06],c:[.9,.88,.82],noInk:1});
 // his feet + sea chest behind
}
// 10. too late: the ship sails away
function sTooLate(t){const k=ease(ss(0,2.55,t));const E=[lerp(-1.8,-1.2,k),lerp(1.6,1.75,k),lerp(-6.5,-4.5,k)],TG=[.5,1.6,12];
 env(E_(GOLDHR,{eye:E,tgt:TG,fov:44,far:1500,shadow:{c:[0,0,3],r:8}}));island('isl2');
 const sx=lerp(1.2,1.0,t),sz=lerp(.8,2.6,ss(0,1.8,t));const wv=Math.sin(TIME*7);
 selkirk(G(xf([sx,gy(sx,sz)-(sz>0?.25:0),sz],[0,Math.PI+.1,0]),.7),{walk:ss(0,1.8,t)*(1-ss(1.8,2.2,t)),phase:t*6.5,armR:[-2.7+wv*.3,0,.5],elbowR:.3,armL:[-2.5-wv*.3,0,-.5],elbowL:.3});
 warship(seaP([14,0,lerp(70,82,t/2.55)],.25,TIME,.6),{flap:.4});
 for(let i=0;i<8;i++){const ph=(TIME*.5+i*.125)%1;draw(SPH,{p:[sx+Math.sin(i*2)*.6,.02,sz+Math.cos(i*2)*.6],s:[.25+ph*.6,.02,.25+ph*.6],c:[.95,.97,1],u:1,a:.5*(1-ph),noInk:1,noShadow:1});}}
// 11. night: the rats
const FIRE=[-1.8,-4.4],SEAT=[.7,-6.3];
function camp(t,o){o=o||{};island('islC',{box:[-24,24,-30,8],noBush:o.noBush});const y=gy(FIRE[0],FIRE[1]);
 hut(xf([-4.6,gy(-4.6,-9)-.1,-9],[0,.3,0]),{});
 for(let i=0;i<5;i++){const a=i/5*6.28;draw(BOX,{p:[FIRE[0]+Math.cos(a)*.22,y+.08,FIRE[1]+Math.sin(a)*.22],r:[0,a,.9],s:[.06,.5,.06],c:[.32,.2,.12]});}
 for(let i=0;i<8;i++){const ph=(TIME*1.6+i*.125)%1;draw(SPH,{p:[FIRE[0]+Math.sin(i*2.3+TIME)*.08*ph,y+.25+ph*.7,FIRE[1]+Math.cos(i*1.9)*.08*ph],s:[.14*(1-ph)+.03,.22*(1-ph)+.04,.14*(1-ph)+.03],c:[1,.62+.3*(1-ph),.2],u:1,a:.9*(1-ph),noInk:1,noShadow:1});}
 draw(SPH,{p:[FIRE[0],y+.25,FIRE[1]],s:[.25,.18,.25],c:[1,.75,.3],u:1,noInk:1,noShadow:1});
 const ys=gy(SEAT[0],SEAT[1]);draw(CYL,{p:[SEAT[0],ys+.18,SEAT[1]-.05],r:[0,0,Math.PI/2],s:[.2,1.4,.2],c:[.42,.3,.2],pat:2,patS:4});return ys;}
const NENV=(E,TG)=>E_(NIGHT,{fog:[.06,.08,.16],fogD:.035,eye:E,tgt:TG,fov:44,far:900,plP:[FIRE[0],gy(FIRE[0],FIRE[1])+.9,FIRE[1]],plC:[1,.7,.35],plR:8,bloom:.6,shadow:false});
function seated(ys,o){const yaw=Math.atan2(FIRE[0]-SEAT[0],FIRE[1]-SEAT[1]);return selkirk(G(xf([SEAT[0],ys+.0,SEAT[1]+.1],[0,yaw,0]),o.g||.5),Object.assign({sit:1,noHat:1},o));}
function sRats(t){const k=ease(ss(0,3.3,t));const E=[lerp(3.6,3.0,k),lerp(1.75,1.6,k),lerp(-2.6,-3.1,k)],TG=[lerp(.2,.5,k),.75,-6.1];
 env(NENV(E,TG));const ys=camp(t);stars(120,300);
 seated(ys,{head:[.55,0,.2],armR:[-.3,0,.1],elbowR:1.3,armL:[-.3,0,-.1],elbowL:1.3,g:.45});
 const r=rnd(5);const ft=[SEAT[0]+.35,SEAT[1]+.5];for(let i=0;i<7;i++){const a=r()*2.4-.2,d=lerp(4,.35+r()*.35,ease(ss(.1+i*.12,2.2+i*.1,t)));
  const x=ft[0]+Math.cos(a)*d,z=ft[1]+Math.sin(a)*d;const yaw=Math.atan2(ft[0]-x,ft[1]-z)+Math.sin(TIME*12+i)*.15;rat(xf([x,gy(x,z)+.01,z],[0,yaw,0],1.1));}}
// 12. so he tamed wild cats
function sCats(t){const k=ease(ss(0,2.05,t));const E=[lerp(-.9,-.5,k),lerp(1.75,1.65,k),lerp(-2.0,-2.5,k)],TG=[.55,.75,-6.1];
 env(NENV(E,TG));const ys=camp(t);stars(120,300);
 seated(ys,{armR:[-.6,0,.3],elbowR:1.0,head:[.25,-.2,0],g:.2});
 const ps=[[.0,-5.7,1.2],[1.3,-5.8,-1.1],[.3,-5.2,2.6],[1.2,-5.1,-2.4],[-.4,-6.3,1.8]];ps.forEach((p,i)=>{const a=ss(.1+i*.15,.5+i*.15,t);if(a<=0)return;cat(xf([p[0],gy(p[0],p[1]),p[1]],[0,p[2],0],.9*a),{c:CATC[i],gold:.55,night:1});});
 const r=rnd(5);for(let i=0;i<5;i++){const a=r()*1.2-1.9;const d=lerp(.8,5,ease(ss(.2,1.5,t)));const x=SEAT[0]+Math.cos(a)*d,z=SEAT[1]+.5+Math.sin(a)*d;rat(xf([x,gy(x,z)+.01,z],[0,Math.atan2(Math.cos(a),Math.sin(a)),0],1.1));}}
// 13. chasing goats barefoot
function hfHill(x,z){return 3+z*-.22+.6*Math.sin(x*.3)*Math.cos(z*.25);}
function sGoats(t){const run=t;const sx=lerp(-1,3.5,run/3.7);const k=ease(ss(0,3.7,t));const E=[sx+lerp(-1.5,0,k),hfHill(sx,6)+1.6,lerp(9.5,8.2,k)],TG=[sx+1.2,hfHill(sx+2,0)+.8,0];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[sx,hfHill(sx,0),0],r:9}}));ground('hill',hfHill,[.42,.6,.3],[-40,40,-40,30],1,1.1);grass('hillg',hfHill,-10,14,-6,6,600,[.46,.64,.3],3);sea();
 for(const[x,z,kk]of[[-8,-10,1.5],[10,-12,1.7],[16,-6,1.4],[-14,-4,1.6],[4,-16,1.8]])tree(xf([x,hfHill(x,z)-.2,z]),kk,null,'broad');
 for(let i=0;i<4;i++){const gx=sx+2.2+i*.9+Math.sin(i*3)*.4,gz=-.6+(i%2)*1.1;goat(xf([gx,hfHill(gx,gz),gz],[0,Math.PI/2+Math.sin(TIME*2+i)*.1,0]),{run:TIME*9+i*1.3,c:GC[i],gold:i==0?.4:0});}
 selkirk(G(xf([sx,hfHill(sx,0),0],[0,Math.PI/2,0]),.6),{wild:1,coat:[.42,.36,.3],shirt:[.85,.8,.7],pants:[.42,.36,.3],hat:'none',walk:1.6,phase:TIME*10,lean:.3,armR:[-.9,0,.2],elbowR:.4});}
// 14. clothes made of goatskin
function sSkins(t){const k=ease(ss(0,1.2,t));const E=[lerp(3.4,2.6,k),lerp(2.2,2.0,k),lerp(4.2,3.4,k)],TG=[0,1.35,-2.2];
 env(E_(SUN,{eye:E,tgt:TG,fov:42,far:900,shadow:{c:[0,0,-2],r:5},dof:[4,4]}));island('isl3',{box:[-24,24,-30,8],noBush:1});
 const y=gy(0,-2.2);selkirk(G(xf([0,y,-2.2],[0,.55,0]),.8),{wild:1,armR:[-.3,0,.2],elbowR:.8,head:[0,.15,0]});goat(xf([1.1,gy(1.1,-2.9),-2.9],[0,-.4,0],.9),{c:GC[1]});}
// 15. hiding from Spanish ships
function sHide(t){const k=ease(ss(0,3.1,t));const E=[lerp(3.4,2.6,k),lerp(2.0,2.3,k),lerp(1.2,.4,k)],TG=[-1.4,2.5,-8.4];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:1500,shadow:{c:[-1,0,-7],r:10}}));island('isl4',{clear:(x,z)=>Math.abs(x+1)<7&&z>-16});
 warship(seaP([30,0,30],1.2,TIME,.5),{flap:.15,hull:[.45,.35,.16]});
 const tx=-3.2,tz=-9.4;const ty=gy(tx,tz);tree(xf([tx,ty-.2,tz]),2.3,[.3,.52,.24],'broad');draw(CYL,{p:[tx+.1,ty+2.0,tz+.1],r:[0,0,-1.35],s:[.15,1.9,.15],c:[.42,.3,.2],pat:2,patS:4});
 selkirk(G(xf([tx+1.25,ty+1.72,tz+.3],[0,.2,0]),.85),{wild:1,sit:1,head:[.2,-.5,0],armL:[-.4,0,-.4],elbowL:.4});
 for(let i=0;i<3;i++){const x=lerp(.6,-.3,ss(0,3,t))+i*1.0,z=-6.6+(i%2)*.7;soldier(xf([x,gy(x,z),z],[0,-1.9+.5*Math.sin(TIME*.8+i*2),0]),i,{walk:.6,phase:TIME*5+i,head:[0,Math.sin(TIME*1.5+i)*.6,0]});}
 boat(seaP([2,0,6],.3,TIME,.2),{hull:[.55,.38,.22]});}
// 16. the twist: the Cinque Ports sinks
function sSink(t){const k=ease(ss(0,3.8,t));const E=[lerp(-30,-24,k),lerp(5,4,k),lerp(22,18,k)],TG=[0,lerp(4,1,k),0];const dpt=lerp(0,10.5,ease(ss(.2,3.8,t)));
 env(E_(GREY,{eye:E,tgt:TG,fov:44,far:1200,desat:.3,shadow:{c:[0,0,0],r:16}}));sea([.12,.34,.44]);
 warship(G(xf([0,-1.5-dpt,0],[-.12-ss(.5,3.5,t)*.35,.5,.18]),.55),{flap:.4,torn:1});
 for(let i=0;i<18;i++){const ph=(TIME*.9+i*.11)%1;draw(SPH,{p:[Math.sin(i*2.4)*4,.1+ph*.5,Math.cos(i*1.7)*10],s:[.7*(1-ph)+.25,.18,.7*(1-ph)+.25],c:[.95,.97,1],u:1,a:.65*(1-ph),noInk:1,noShadow:1});}
 const BP=seaP([-10,0,lerp(10,16,t/3.8)],2.6,TIME,.3);boat(BP,{hull:[.55,.38,.22]});rowers(BP,t,2,1);oars(BP,t,2);}
// 17. survivors: a Spanish prison in Lima
function sPrison(t){const k=ease(ss(0,2.75,t));const E=[lerp(.6,-.4,k),lerp(1.55,1.45,k),lerp(4.4,3.5,k)],TG=[0,1.1,-1.2];
 env(IN({eye:E,tgt:TG,fov:44,desat:.25,plP:[1.8,3.4,-1.6],plR:7,plC:[1,.92,.78],sky:[.72,.7,.68],shadow:{c:[0,0,-1],r:4}}));
 draw(BOX,{p:[0,-.1,0],s:[10,.2,10],c:[.55,.5,.44],pat:6});draw(BOX,{p:[0,2,-2.6],s:[8,4.2,.3],c:[.62,.58,.52],pat:3,patS:1.2});for(const sd of[-1,1])draw(BOX,{p:[sd*3,2,0],s:[.3,4.2,6],c:[.6,.56,.5],pat:3,patS:1.2});
 draw(BOX,{p:[1.6,2.7,-2.44],s:[.8,.6,.05],c:[.95,.93,.85],u:1,noInk:1});for(let i=0;i<4;i++)draw(CYL,{p:[1.3+i*.2,2.4,-2.42],s:[.02,.6,.02],c:[.2,.2,.22]});
 draw(BOX,{p:[0,.22,-2.05],s:[4,.44,.5],c:[.5,.36,.22],pat:2,patS:3});for(let i=0;i<3;i++)sailor(xf([-1.4+i*1.1,0,-1.9],[0,.15-i*.15,0]),i,{sit:1,worry:1,head:[.25,0,0],armR:[-.4,0,.2],elbowR:1.2,armL:[-.4,0,-.2],elbowL:1.2});
 // iron bars in front
 for(let i=0;i<9;i++)draw(CYL,{p:[-2+i*.5,0,1.0],s:[.03,3.2,.03],c:[.18,.18,.2],g:.8});draw(BOX,{p:[0,2.9,1.0],s:[4.6,.08,.08],c:[.18,.18,.2]});draw(BOX,{p:[0,.4,1.0],s:[4.6,.08,.08],c:[.18,.18,.2]});}
// 18. 4 years later: the Duke arrives
function sDuke(t){const k=ease(ss(0,2.25,t));const E=[lerp(-7,-6,k),lerp(6.5,5.8,k),lerp(-14,-12.5,k)],TG=[4,1.5,30];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:1500,shadow:{c:[0,0,0],r:20}}));island('isl5',{clear:(x,z)=>z>-26&&Math.abs(x+4)<12});
 brig(seaP([10,0,lerp(52,44,t/2.25)],-2.6,TIME,.6),{hull:[.24,.18,.12],bottom:[.55,.42,.3],flap:.3,foam:.6});
 brig(seaP([-14,0,lerp(70,64,t/2.25)],-2.8,TIME,.6),{hull:[.3,.22,.14],bottom:[.55,.42,.3],flap:.3});
 selkirk(G(xf([-4.2,gy(-4.2,-4.2),-4.2],[0,.3,0]),.7),{wild:1,armR:[-2.8+.3*Math.sin(TIME*8),0,.3],elbowR:.2});
 camPlaque(E,TG,7,.0,1.25,.44,Math.round(4*ss(.2,1.4,t)),1,'YEARS ALONE');}
// 19. the rescuers find a wild man in goatskins
function sFound(t){const k=ease(ss(0,3.05,t));const E=[lerp(-3.0,-2.4,k),lerp(2.0,1.85,k),lerp(4.2,3.4,k)],TG=[.5,1.2,-2.5];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,-2],r:7}}));island('isl6',{box:[-30,30,-30,10],noBush:1});
 boat(xf([4.2,-.12,2.2],[.04,2.6,.05]),{hull:[.55,.38,.22]});
 selkirk(G(xf([-.5,gy(-.5,-3.1),-3.1],[0,1.3,0]),.75),{wild:1,armR:[-.6,0,.4],elbowR:.4,walk:ss(0,1,t)*(1-ss(1,1.6,t)),phase:t*6});
 for(let i=0;i<3;i++){const x=lerp(2.4,1.0,ss(0,2,t))+i*.55,z=-2.0-i*.7;sailor(xf([x,gy(x,z),z],[0,-1.75,0]),i,{walk:(1-ss(1.6,2.2,t))*.8,phase:t*6+i,mouthO:i==0?1:0,armR:i==0?[-1.6,0,.3]:[0,0,.1],elbowR:i==0?.3:.1});}
 goat(xf([-1.5,gy(-1.5,-4),-4],[0,.9,0],.9),{c:GC[1]});}
// 20. London, 1719: a castaway novel
const BOOKC=mkCanvas(600,840,(g,w,h)=>{g.fillStyle='#5a2e1e';g.fillRect(0,0,w,h);g.strokeStyle='#d9a441';g.lineWidth=10;g.strokeRect(30,30,w-60,h-60);g.lineWidth=3;g.strokeRect(48,48,w-96,h-96);
 g.fillStyle='#f0d38a';g.textAlign='center';g.font='700 78px Cinzel';g.fillText('ROBINSON',w/2,250);g.fillText('CRUSOE',w/2,345);g.fillStyle='#d9a441';g.fillRect(150,395,300,5);
 // small island + palm emblem (own drawing)
 g.fillStyle='#d9a441';g.beginPath();g.ellipse(w/2,620,120,26,0,0,7);g.fill();g.fillRect(w/2-6,500,12,120);for(let i=0;i<5;i++){g.beginPath();g.ellipse(w/2+Math.cos(i*1.25)*50,505+Math.sin(i*1.25)*10,60,12,i*1.25,0,7);g.fill();}
 g.font='700 44px Cinzel';g.fillText('1719',w/2,740);});
function study(){draw(BOX,{p:[0,-.1,0],s:[12,.2,12],c:[.45,.3,.2],pat:2});draw(BOX,{p:[0,2.4,-1.8],s:[12,5,.2],c:[.62,.52,.4],pat:6});
 draw(BOX,{p:[1.6,2.2,-1.68],s:[1.1,1.4,.05],c:[.9,.94,1],u:1,noInk:1});for(const dx of[0])draw(BOX,{p:[1.6+dx,2.2,-1.64],s:[.06,1.4,.04],c:[.35,.25,.15]});draw(BOX,{p:[1.6,2.2,-1.64],s:[1.1,.06,.04],c:[.35,.25,.15]});
 draw(BOX,{p:[0,.78,0],s:[2.6,.07,1.3],c:[.42,.27,.15],pat:2,patS:3});for(const x of[-1.2,1.2])draw(BOX,{p:[x,.38,0],s:[.1,.76,1.2],c:[.38,.24,.13]});
 for(let i=0;i<4;i++)draw(BOX,{p:[-.95,.86+i*.07,-.3],r:[0,.1*i,0],s:[.42,.065,.56],c:[[.3,.4,.3],[.5,.3,.2],[.25,.3,.45],[.6,.5,.3]][i]});
 draw(CYL,{p:[.85,.82,-.35],s:[.08,.02,.08],c:[.75,.6,.3],g:.8});draw(CYL,{p:[.85,.84,-.35],s:[.035,.28,.035],c:[.96,.94,.88]});draw(SPH,{p:[.85,1.16,-.35],s:[.03,.06,.03].map(v=>v*(1+.15*Math.sin(TIME*19))),c:[1,.78,.35],u:1,noInk:1,noShadow:1});
 draw(CYL,{p:[.5,.82,-.4],s:[.07,.09,.07],c:[.12,.12,.14],g:.8});draw(CONE,{p:[.55,.95,-.35],r:[.3,0,-.5],s:[.025,.4,.01],c:[.95,.93,.88]});}
function book(P,g,open){useTex('bookc',BOOKC);draw(BOX,{P,p:[0,.04,0],s:[.6,.08,.84],c:[.35,.18,.1],gold:g});draw(BOX,{P,p:[.01,.04,0],s:[.58,.065,.82],c:[.96,.93,.84],noInk:1});
 draw(QUAD,{P,p:[0,.082,0],r:[-Math.PI/2,0,0],s:[.58,.82,1],c:[1,1,1],tex:3,noInk:1,gold:g});}
function sBook(t){const k=ease(ss(0,3.65,t));const E=[lerp(-1.2,-.4,k),lerp(2.2,1.75,k),lerp(2.4,1.3,k)],TG=[0,.85,0];
 env(IN({eye:E,tgt:TG,fov:42,plP:[.6,2.2,1],plR:7,plC:[1,.88,.66],sky:[.86,.8,.7],shadow:{c:[0,.8,0],r:2}}));study();book(xf([0,.82,.05],[0,-.12,0]),.35);}
function sTitle(t){const k=ease(ss(0,1.65,t));const E=[lerp(.05,0,k),lerp(1.75,1.55,k),lerp(.9,.7,k)],TG=[0,.86,.02];
 env(IN({eye:E,tgt:TG,fov:40,plP:[.4,2.0,.8],plR:6,plC:[1,.88,.66],sky:[.86,.8,.7],shadow:{c:[0,.8,0],r:2},dof:[.85,1]}));study();book(xf([0,.82,.05],[0,-.12,0]),.6+.2*Math.sin(TIME*3));}
// 21. today: Robinson Crusoe Island
const SIGNC=mkCanvas(1024,300,(g,w,h)=>{g.fillStyle='#f2ead6';g.fillRect(0,0,w,h);g.strokeStyle='#2f5d3a';g.lineWidth=14;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#1d3d26';g.textAlign='center';g.font='700 66px Cinzel';g.fillText('ISLA',w/2,110);g.fillText('ROBINSON CRUSOE',w/2,205);g.font='600 34px Montserrat';g.fillText('CHILE',w/2,265);});
function sToday(t){const k=ease(ss(0,4.3,t));const E=[lerp(-3.5,-1.5,k),lerp(2.2,3.6,k),lerp(4.6,8.5,k)],TG=[lerp(-.8,1.5,k),lerp(1.8,2.6,k),lerp(-2.5,-6,k)];
 env(E_(GOLDHR,{eye:E,tgt:TG,fov:44,far:1200,shadow:{c:[0,0,-6],r:16}}));island('isl7',{clear:(x,z)=>z>-22&&Math.abs(x)<16});
 for(const[x,z,w,c]of[[-9,-13,5,[.92,.88,.78]],[-2,-16,4.5,[.86,.7,.55]],[5,-14,5,[.9,.9,.86]],[11,-17,4,[.7,.8,.86]]])house(xf([x,gy(x,z),z],[0,.1,0]),{w,d:4,floors:1,style:'wood',wall:c,roof:[.62,.3,.22]});
 for(let i=0;i<3;i++)boat(seaP([-6+i*5,0,6+i],.4*i,TIME+i,.2),{hull:[[.9,.9,.92],[.3,.5,.7],[.85,.4,.3]][i]});
 const sy=gy(-.8,-2.6);draw(CYL,{p:[-1.8,sy,-2.6],s:[.07,1.4,.07],c:[.4,.3,.2]});draw(CYL,{p:[.2,sy,-2.6],s:[.07,1.4,.07],c:[.4,.3,.2]});
 draw(BOX,{p:[-.8,sy+1.75,-2.62],s:[2.3,.72,.08],c:[.4,.3,.2],gold:.4});useTex('sign',SIGNC);draw(QUAD,{p:[-.8,sy+1.75,-2.57],s:[2.2,.64,1],c:[1,1,1],tex:3,noInk:1,gold:.4});}
// archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 bible(xf([-.35,.93,1.2],[0,.3,0]),0);musket(xf([.35,.93,1.25],[0,1.4+t*.05,0],.7),0);}
// ---------- timeline ----------
const S=[[0,1.7,sGlobe],[1.7,5.05,sAlone],[5.05,6.35,sRight],[6.35,9.9,sPlinth],[9.9,11.95,sPrivateer],[11.95,14.15,sLeak],[14.15,18.05,sArgue],[18.05,20.9,sLeaveMe],
 [20.9,24.0,sRow],[24.0,27.3,sKit],[27.3,29.85,sTooLate],[29.85,33.15,sRats],[33.15,35.2,sCats],[35.2,38.9,sGoats],[38.9,40.1,sSkins],[40.1,43.2,sHide],
 [43.2,47.0,sSink],[47.0,49.75,sPrison],[49.75,52.0,sDuke],[52.0,55.05,sFound],[55.05,58.7,sBook],[58.7,60.35,sTitle],[60.35,64.65,sToday],[64.65,72.0,sArchive]];
const END=72.0;
const YP=y=>(y-1700)/(2030-1700);
const RIB=[[1.7,YP(1704),'1704'],[49.75,YP(1709),'2 FEB 1709'],[55.05,YP(1719),'1719'],[60.35,YP(2026),'TODAY']];
function overlays(T,fn,lt){const al=ss(1.7,2.1,T)*(1-ss(64.4,64.65,T));
 let pl='JUAN FERNANDEZ',yr='PACIFIC · 1704',lo=JLON,la=JLAT;
 if(fn===sPrivateer||fn===sLeak||fn===sArgue||fn===sRight||fn===sPlinth){pl='OFF CHILE';yr='1704';lo=-72;la=-33;}
 if(fn===sSink){pl='PACIFIC';yr='SOON AFTER';}if(fn===sPrison){pl='LIMA, PERU';yr='SPANISH PRISON';lo=-77;la=-12;}
 if(fn===sDuke||fn===sFound){yr='2 FEB 1709';}if(fn===sBook||fn===sTitle){pl='LONDON';yr='1719';lo=-.1;la=51.5;}if(fn===sToday){pl='ROBINSON CRUSOE IS.';yr='TODAY';}
 badge(pl,yr,lo,la,T,al);ribbon(T,RIB,['1700','TODAY'],al);
 seal(1,'THE WARNING',11.97,T);seal(2,'ALONE',29.87,T);seal(3,'THE TWIST',43.22,T);seal(4,'THE LEGEND',55.07,T);
 if(fn===sPlinth)museum('ALEXANDER SELKIRK','Scottish sailing master','1676–1721',560,1000,6.7,9.85,T,'r');
 if(fn===sPrivateer)tag('LICENSED TO RAID ENEMY SHIPS',W/2,420,10.1,11.9,T,{size:34});
 if(fn===sArgue)museum('THOMAS STRADLING','captain of the Cinque Ports',null,560,1000,16.2,18.0,T,'r');
  if(fn===sTooLate)bigText([['TOO',90,PARCH],['LATE',120,GOLD]],28.85,29.8,T,700);
 if(fn===sHide)tag('BRITAIN WAS AT WAR WITH SPAIN',W/2,420,40.3,43.1,T,{size:32});
 if(fn===sPrison)tag('PRISONERS OF SPAIN',W/2,420,47.2,49.65,T,{size:38});
 if(fn===sFound)tag('RESCUED',W/2,420,52.3,54.95,T,{size:44});
 if(fn===sToday)tag('RENAMED IN 1966',W/2,420,60.6,64.5,T,{size:40});
 if(fn===sArchive){archiveCard([['ONE LAST TWIST'],'Chile named a different island','after Selkirk: Alejandro Selkirk Island,','180 km away. He never lived there.'],64.9,T);{const a=ss(69.3,69.65,T);if(a>0){cx.fillStyle=`rgba(14,27,44,${a})`;cx.fillRect(0,0,W,H);}}outro(69.55,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
