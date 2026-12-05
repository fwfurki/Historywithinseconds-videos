// ===== COLONEL BLOOD STEALS THE CROWN JEWELS (London, 9 May 1671) — HistoryWithinSeconds =====
const SUBS=window.SUBS_DATA;
const LON=-0.076,LAT=51.508;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1]},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
tree=function(P,k,c,type){k=k||1;type=type||'broad';const v=Math.abs(Math.round((P.M[12]*7.3+P.M[14]*3.1)))%3;const tc=c||(type==='pine'?[.2,.42,.24]:[.3,.55,.26]);
 const key=type+v;const def=treeDef(type,v*3+1);
 const tm=propMesh('trunk'+key,trunkSDF(def),[-2,-.06,-2],[2,def.trunkH+1.8,2],.035);draw(tm,{P,s:[k,k,k],c:[.4,.28,.17],pat:2,patS:7});
 const cm=propMesh('can'+key,canopySDF(def,v*1.7),type==='pine'?[-1.5,.8,-1.5]:[-2.4,1.0,-2.4],type==='pine'?[1.5,4.6,1.5]:[2.4,4.0,2.4],.05);draw(cm,{P,s:[k,k,k],c:tc});};
// ---------- environments ----------
const DAY={sky:[.86,.88,.92],gnd:[.5,.5,.48],sunC:[.95,.88,.76],sunD:[-.45,.75,.5],fog:[.84,.88,.93],fogD:.004,skyTop:[.34,.55,.86],clouds:.6,toon:.14};
const D=o=>Object.assign({},DAY,o);
const DAWN={sky:[.98,.84,.7],gnd:[.5,.44,.4],sunC:[1,.84,.64],sunD:[-.7,.4,.45],fog:[.95,.84,.74],fogD:.005,skyTop:[.45,.55,.82],clouds:.5,cloudC:[1,.82,.7],toon:.14};
const DW=o=>Object.assign({},DAWN,o);
const IN=o=>Object.assign({noSky:1,sky:[.94,.88,.78],gnd:[.5,.42,.34],sunC:[.78,.72,.62],sunD:[-.3,.85,.4],fog:[.4,.36,.32],fogD:.012,plC:[1,.88,.66],plR:9,toon:.12},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
let GK='';const flatHF=()=>0;
function ground(key,hf,c,box,pat,ps){if(GK!==key){setGrid(box[0],box[1],box[2],box[3],hf);GK=key;}draw(GRID,{c:c||[.5,.6,.3],pat:pat||1,patS:ps||1.1});}
// ---------- regalia ----------
const GOLDC=[1,.78,.3],JEW=[[.85,.12,.15],[.15,.3,.85],[.1,.6,.3]];
function crown(P,o){o=o||{};const g=o.gold===undefined?1:o.gold;const fl=o.flat||0;const Q=cxf(P,xf([0,0,0],[0,0,0]));Q.M=mul(Q.M,new Float32Array([1+fl*.35,0,0,0,0,1-fl*.72,0,0,0,0,1+fl*.2,0,0,0,0,1]));
 draw(TUBE,{P:Q,p:[0,0,0],s:[.16,.07,.16],c:GOLDC,g:.9,gold:g});draw(TUBE,{P:Q,p:[0,.005,0],s:[.155,.065,.155],c:GOLDC,g:.9,gold:g});
 for(let i=0;i<8;i++){const a=i/8*6.283;draw(SPH,{P:Q,p:[Math.cos(a)*.162,.035,Math.sin(a)*.162],s:[.018,.018,.012],c:JEW[i%3],g:1,noInk:1});
  if(i%2==0){draw(BOX,{P:Q,p:[Math.cos(a)*.15,.1,Math.sin(a)*.15],r:[0,-a,0],s:[.012,.06,.05],c:GOLDC,g:.9,gold:g});draw(BOX,{P:Q,p:[Math.cos(a)*.15,.1,Math.sin(a)*.15],r:[0,-a,0],s:[.012,.025,.07],c:GOLDC,g:.9,gold:g});}
  else draw(SPH,{P:Q,p:[Math.cos(a)*.15,.09,Math.sin(a)*.15],s:[.025,.03,.025],c:GOLDC,g:.9,gold:g});}
 draw(SPH,{P:Q,p:[0,.07,0],s:[.14,.12,.14],c:[.42,.12,.4]});// velvet cap
 for(let k=0;k<2;k++){const R=cxf(Q,xf([0,0,0],[0,k*Math.PI/2,0]));for(let i=0;i<=8;i++){const a=Math.PI*i/8;draw(SPH,{P:R,p:[Math.cos(a)*.145,.12+Math.sin(a)*.12,0],s:[.016,.016,.016],c:GOLDC,g:.9,gold:g,noInk:1});}}
 draw(SPH,{P:Q,p:[0,.27,0],s:[.03,.03,.03],c:GOLDC,g:.9,gold:g});draw(BOX,{P:Q,p:[0,.31,0],s:[.012,.05,.012],c:GOLDC,g:.9,gold:g});draw(BOX,{P:Q,p:[0,.315,0],s:[.04,.012,.012],c:GOLDC,g:.9,gold:g});}
function orb(P,o){o=o||{};const g=o.gold===undefined?1:o.gold;draw(SPH,{P,p:[0,.1,0],s:[.1,.1,.1],c:GOLDC,g:.9,gold:g});draw(TUBE,{P,p:[0,.1,0],s:[.102,.012,.102],c:GOLDC,g:.9,gold:g});
 draw(TUBE,{P,p:[0,.1,0],r:[Math.PI/2,0,0],s:[.102,.012,.102],c:GOLDC,g:.9,gold:g});draw(SPH,{P,p:[0,.1,.1],s:[.015,.015,.01],c:JEW[0],g:1,noInk:1});
 draw(BOX,{P,p:[0,.24,0],s:[.016,.08,.016],c:GOLDC,g:.9,gold:g});draw(BOX,{P,p:[0,.25,0],s:[.05,.016,.016],c:GOLDC,g:.9,gold:g});}
function sceptre(P,o){o=o||{};const g=o.gold===undefined?1:o.gold;const cut=o.cut||0;// along +y, length .9
 draw(CYL,{P,p:[0,0,0],s:[.016,cut?.44:.82,.016],c:GOLDC,g:.9,gold:g});
 const T=cut?cxf(P,xf([o.dx||0,.46,0],[0,0,o.rz||0])):P;if(cut)draw(CYL,{P:T,p:[0,0,0],s:[.016,.38,.016],c:GOLDC,g:.9,gold:g});const y0=cut?.38:.82;
 draw(SPH,{P:T,p:[0,y0+.03,0],s:[.035,.04,.035],c:GOLDC,g:.9,gold:g});draw(SPH,{P:T,p:[0,y0+.09,0],s:[.03,.03,.03],c:[.85,.85,.95],g:1,noInk:1});draw(BOX,{P:T,p:[0,y0+.15,0],s:[.012,.06,.012],c:GOLDC,g:.9,gold:g});draw(BOX,{P:T,p:[0,y0+.16,0],s:[.04,.012,.012],c:GOLDC,g:.9,gold:g});
 for(const y of[.1,.3,.5])if(!cut||y<.44)draw(TUBE,{P,p:[0,y,0],s:[.022,.02,.022],c:GOLDC,g:.9,gold:g});}
// ---------- people (1670s) ----------
function headXF(P,BN){return cxf(boneXF(Object.assign({},P),BN,3),xf([0,1.615,0]));}
function chestXF(P,BN){return cxf(boneXF(Object.assign({},P),BN,1),xf([0,1.15,0]));}
function brim(HT,c,big){draw(CYL,{P:HT,p:[0,.07,0],s:[.14,big?.11:.13,.14],c:c||[.1,.08,.07]});draw(CYL,{P:HT,p:[0,.06,0],s:[big?.33:.28,.02,big?.33:.28],c:c||[.1,.08,.07]});}
function bands(P,BN){const C=chestXF(P,BN);draw(BOX,{P:C,p:[0,.27,.13],s:[.09,.12,.01],c:[.98,.98,.96],noInk:1});}
function G(P,g){return Object.assign({},P,{gold:g||0});}
function blood(P,o){o=o||{};P=G(P,o.gold);const BN=person(P,Object.assign({coat:[.1,.1,.12],longcoat:1,shirt:[.95,.95,.92],pants:[.1,.1,.12],shoes:[.08,.06,.05],hair:[.25,.16,.1],moustache:1,seed:3,noVneck:1},o));bands(P,BN);if(o.hat!==false)brim(headXF(P,BN),[.08,.07,.07],1);return BN;}
function edwards(P,o){o=o||{};P=G(P,o.gold);const BN=person(P,Object.assign({coat:[.45,.32,.2],longcoat:1,shirt:[.95,.94,.9],pants:[.3,.25,.2],hair:[.88,.87,.84],seed:21,worry:o.worry},o));return BN;}
function wife(P,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({female:1,dress:[.42,.2,.45],coat:[.42,.2,.45],hair:[.35,.22,.12],hairStyle:'bun',seed:31},o));}
function mrsE(P,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({female:1,dress:[.3,.4,.35],coat:[.3,.4,.35],hair:[.7,.68,.64],hairStyle:'bun',apron:[.95,.94,.9],seed:33},o));}
function daughter(P,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({female:1,dress:[.85,.6,.55],coat:[.85,.6,.55],hair:[.6,.4,.2],hairStyle:'long',seed:35},o));}
function nephew(P,o){o=o||{};P=G(P,o.gold);const BN=person(P,Object.assign({coat:[.25,.32,.5],longcoat:1,shirt:[.96,.96,.93],pants:[.2,.2,.24],hair:[.3,.2,.1],seed:41},o));if(o.hat)brim(headXF(P,BN),[.12,.1,.1]);return BN;}
function gang(P,i,o){o=o||{};P=G(P,o.gold);const BN=person(P,Object.assign({coat:[[.35,.28,.2],[.28,.3,.26],[.4,.24,.2]][i%3],longcoat:1,shirt:[.9,.88,.84],pants:[.2,.18,.16],hair:HAIRS[i%3],moustache:i%2,seed:50+i},o));if(o.hat!==false)brim(headXF(P,BN));return BN;}
function soldier(P,i,o){o=o||{};P=G(P,o.gold);const BN=person(P,Object.assign({coat:[.72,.14,.12],longcoat:1,shirt:[.95,.94,.9],pants:[.2,.2,.24],shoes:[.08,.06,.05],hair:HAIRS[i%3],seed:60+i},o));if(o.hat!==false)brim(headXF(P,BN),[.1,.08,.07]);return BN;}
function charles(P,o){o=o||{};P=G(P,o.gold);const BN=person(P,Object.assign({coat:[.62,.1,.14],longcoat:1,shirt:[.97,.96,.93],pants:[.2,.1,.12],shoes:[.1,.06,.05],hair:[.08,.06,.05],hairStyle:'long',moustache:1,seed:7},o));
 const C=chestXF(P,BN);draw(BOX,{P:C,p:[0,.05,.135],r:[0,0,.7],s:[.07,.5,.03],c:[.15,.3,.7],noInk:1});draw(BOX,{P:C,p:[0,.27,.13],s:[.12,.08,.012],c:[.98,.98,.96],noInk:1});
 return BN;}
// ---------- sets ----------
function stoneWall(x,z,w,h,yaw,c){draw(BOX,{p:[x,h/2,z],r:[0,yaw||0,0],s:[w,h,1.6],c:c||[.78,.74,.66],pat:6,patS:.8});
 const n=Math.floor(w/1.6);for(let i=0;i<n;i++){const u=(i+.5)/n-.5;const dx=Math.cos(yaw||0)*u*w,dz=-Math.sin(yaw||0)*u*w;if(i%2==0)draw(BOX,{p:[x+dx,h+.4,z+dz],r:[0,yaw||0,0],s:[.8,.8,1.6],c:c||[.78,.74,.66],pat:6,patS:.8});}}
function whiteTower(P){draw(BOX,{P,p:[0,9,0],s:[18,18,16],c:[.9,.88,.82],pat:6,patS:.7});
 for(const[x,z]of[[-9,-8],[9,-8],[-9,8],[9,8]]){draw(BOX,{P,p:[x,10,z],s:[2.6,20,2.6],c:[.9,.88,.82],pat:6,patS:.7});draw(CYL,{P,p:[x,20,z],s:[1.6,1.6,1.6],c:[.4,.44,.48]});draw(SPH,{P,p:[x,21.6,z],s:[1.6,2.0,1.6],c:[.4,.44,.48],g:.4});draw(CYL,{P,p:[x,23.4,z],s:[.08,1.6,.08],c:[.3,.3,.3]});}
 for(let i=0;i<6;i++)for(const y of[6,11,15]){draw(BOX,{P,p:[-6+i*2.4,y,8.02],s:[.7,1.4,.1],c:[.15,.14,.16]});draw(BOX,{P,p:[-6+i*2.4,y+.75,8.02],s:[.8,.12,.14],c:[.82,.8,.74]});}
 for(let i=0;i<9;i++)draw(BOX,{P,p:[-8+i*2,18.4,8],s:[1,.8,.6],c:[.9,.88,.82],pat:6});
 // flag
 draw(CYL,{P,p:[0,18,0],s:[.1,5,.1],c:[.3,.3,.3]});for(let i=0;i<6;i++){const u=i/6;draw(BOX,{P,p:[.3+u*2.4,22.3+Math.sin(TIME*5+u*4)*.08*u,0],s:[.42,1.4,.04],c:[.85,.85,.9],noInk:1});}draw(BOX,{P,p:[1.5,22.3,.03],s:[2.4,.25,.05],c:[.8,.15,.15],noInk:1});draw(BOX,{P,p:[1.5,22.3,.03],s:[.25,1.4,.05],c:[.8,.15,.15],noInk:1});}
function gate(P){draw(BOX,{P,p:[-3,4,0],s:[3,8,3],c:[.82,.78,.7],pat:6,patS:.8});draw(BOX,{P,p:[3,4,0],s:[3,8,3],c:[.82,.78,.7],pat:6,patS:.8});draw(BOX,{P,p:[0,6.8,0],s:[3.2,2.4,3],c:[.82,.78,.7],pat:6,patS:.8});
 for(const x of[-3,3])for(let i=0;i<3;i++)draw(BOX,{P,p:[x-1+i,8.4,0],s:[.6,.8,3],c:[.82,.78,.7],pat:6});for(const sd of[-1,1])draw(BOX,{P,p:[sd*1.4,2.6,-1.0],r:[0,sd*1.3,0],s:[1.5,5.2,.15],c:[.3,.2,.12],pat:2,patS:3});
 // portcullis bars (raised)
 for(let i=0;i<6;i++)draw(BOX,{P,p:[-1.25+i*.5,5.6,.9],s:[.07,1.6,.07],c:[.2,.2,.22]});}
function towerGrounds(t){ground('T',flatHF,[.48,.6,.32],[-120,120,-120,120],1,1.4);draw(BOX,{p:[0,.02,8],s:[5,.04,60],c:[.62,.58,.5],pat:7});
 whiteTower(xf([0,0,-26]));stoneWall(-24,-6,30,7,Math.PI/2);stoneWall(24,-6,30,7,Math.PI/2);gate(xf([0,0,14]));stoneWall(-12,14,18,7,0);stoneWall(12,14,18,7,0);
 for(let i=0;i<4;i++)tree(xf([-12+i*8,0,-2+(i%2)*3]),1.1);lamppost(xf([-3,0,6]),0);lamppost(xf([3,0,6]),0);}
// jewel room: stone vault, grille, table with red cloth
function jewelRoom(o){o=o||{};draw(BOX,{p:[0,-.5,0],s:[14,1,14],c:[.55,.5,.44],pat:6,patS:1.4});draw(BOX,{p:[0,2.5,-3.2],s:[10,5,.3],c:[.72,.66,.56],pat:6,patS:1.2});
 for(const sd of[-1,1])draw(BOX,{p:[sd*4,2.5,0],s:[.3,5,10],c:[.72,.66,.56],pat:6,patS:1.2});
 draw(BOX,{p:[0,4.8,-1],s:[8,.3,8],c:[.5,.36,.22],pat:2,patS:1.2});for(let i=0;i<4;i++)draw(BOX,{p:[0,4.55,-2.8+i*1.6],s:[8,.25,.3],c:[.4,.28,.16]});
 // display table
 draw(BOX,{p:[0,.45,-1.8],s:[2.4,.9,1.0],c:[.62,.1,.12]});draw(BOX,{p:[0,.92,-1.8],s:[2.5,.04,1.1],c:[.75,.14,.16]});
 if(!o.empty){crown(xf([-.6,.94,-1.8]),{gold:o.g||0});orb(xf([.15,.94,-1.8]),{gold:o.g||0});sceptre(xf([.8,.96,-2.0],[Math.PI/2-.2,0,0]),{gold:o.g||0});}
 // wooden grille in front
 if(!o.noGrille){for(let i=0;i<13;i++)draw(BOX,{p:[-1.8+i*.3,1.4,-.9],s:[.06,2.8,.06],c:[.4,.28,.16]});for(const y of[.2,1.4,2.7])draw(BOX,{p:[0,y,-.9],s:[3.8,.08,.08],c:[.4,.28,.16]});}
 // wall torches
 for(const x of[-3,3]){draw(BOX,{p:[x,2.4,-3],s:[.12,.4,.12],c:[.3,.2,.12]});draw(SPH,{p:[x,2.7,-2.95],s:[.12,.2,.12],c:[1,.75,.35],u:1,noInk:1});}}
function parlour(){draw(BOX,{p:[0,-.5,0],s:[14,1,14],c:[.5,.34,.2],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-3],s:[10,5,.3],c:[.62,.46,.3],pat:2,patS:1.1});
 for(const sd of[-1,1])draw(BOX,{p:[sd*4,2.4,0],s:[.3,5,10],c:[.62,.46,.3],pat:2,patS:1.1});
 // fireplace
 draw(BOX,{p:[2,1,-2.8],s:[1.6,2,.4],c:[.7,.66,.6],pat:6});draw(BOX,{p:[2,.6,-2.6],s:[1,1.1,.1],c:[.08,.06,.05]});draw(SPH,{p:[2,.3,-2.55],s:[.3,.2,.1],c:[1,.6,.2],u:1,noInk:1});
 // window
 draw(BOX,{p:[-2,2.2,-2.84],s:[1.4,1.6,.05],c:[.85,.92,1],u:1,noInk:1});draw(BOX,{p:[-2,2.2,-2.82],s:[.06,1.6,.06],c:[.3,.2,.12]});draw(BOX,{p:[-2,2.2,-2.82],s:[1.4,.06,.06],c:[.3,.2,.12]});
 // table + chairs
 draw(BOX,{p:[0,.75,-.6],s:[1.6,.06,.9],c:[.45,.3,.17],pat:2});for(const[x,z]of[[-.7,-.95],[.7,-.95],[-.7,-.25],[.7,-.25]])draw(BOX,{p:[x,.37,z],s:[.06,.74,.06],c:[.38,.25,.14]});
 draw(CYL,{p:[-.3,.86,-.6],s:[.05,.12,.05],c:[.85,.85,.8],g:.6});draw(CYL,{p:[.3,.82,-.7],s:[.12,.03,.12],c:[.9,.88,.8]});}
function throneRoom(){draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.5,.44,.36],pat:6,patS:1.2});draw(BOX,{p:[0,.01,1],s:[1.6,.02,10],c:[.5,.1,.12]});
 draw(BOX,{p:[0,4,-4],s:[14,8,.3],c:[.58,.55,.5],pat:6});for(const x of[-3.5,3.5]){draw(CYL,{p:[x,0,-3.4],s:[.35,7,.35],c:[.85,.8,.7],pat:6});}
 draw(BOX,{p:[0,.2,-3],s:[3,.4,2],c:[.62,.1,.12]});
 // throne + canopy
 draw(BOX,{p:[0,.85,-3.2],s:[1.0,.9,.8],c:[.55,.1,.12]});draw(BOX,{p:[0,1.9,-3.55],s:[1.0,2.2,.15],c:[.6,.1,.14]});draw(BOX,{p:[0,3.0,-3.55],s:[1.1,.15,.2],c:GOLDC,g:.8});
 draw(BOX,{p:[0,4.3,-3.1],s:[2.4,.2,1.4],c:[.55,.1,.14]});for(const sd of[-1,1])draw(BOX,{p:[sd*1.15,3.3,-2.45],s:[.05,1.9,.05],c:GOLDC,g:.8});
 for(const x of[-5,5])draw(BOX,{p:[x,3.5,-3.8],s:[1.4,3,.05],c:[.2,.25,.55]});}
// ================= SCENES =================
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.5)*2.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
function sGlobe(t){const k=ease(ss(0,1.8,t));env({...SPACE,eye:[0,0,lerp(6.2,3.6,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.0,ss(.7,1.3,t));stars(90,40);}
// 1. hook: a parson walks toward the Tower gate, the crown's glint under his cloak
function sHook(t){let E,TG;const wz=lerp(-6,6,t/5);const P=xf([.6,0,wz]);
 if(t<2.4){const k=ease(ss(0,2.4,t));E=[lerp(9,7,k),lerp(14,10,k),lerp(40,34,k)];TG=[0,7,-6];}
 else{const k=ease(ss(2.4,5,t));E=[lerp(2.4,1.8,k),1.6,wz+lerp(3.6,2.8,k)];TG=[.6,1.1,wz];}
 env(D({eye:E,tgt:TG,fov:44,shadow:{c:t<2.4?[0,0,0]:[.6,0,wz],r:t<2.4?30:4},dof:t>2.4?[Math.hypot(...sub(E,TG)),1.2]:null}));towerGrounds(t);
 blood(P,{walk:1,phase:t*6.5,head:[.1,-.2,0]});
 // crown's edge peeking under the cloak
 crown(cxf(P,xf([.1,.98,.06],[.25,0,.25],.75)),{gold:1,flat:.5});
 for(let i=0;i<2;i++)soldier(xf([-1.8+i*3.6,0,13],[0,Math.PI,0]),i,{});}
// 2. ... and the King rewarded him
function sReward(t){const k=ease(ss(0,2.1,t));const E=[lerp(-1.2,-.4,k),lerp(2.2,2.0,k),lerp(4.6,3.6,k)],TG=[0,1.5,-3];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,4,0],plR:9,sunC:[.62,.58,.54],shadow:{c:[0,0,-2],r:5},bloom:.3}));throneRoom();
 charles(xf([0,.4,-3.0]),{sit:1,armR:[-1.0,0,.3],elbowR:.4,head:[.1,0,0]});
 // a gold purse floats from the King's hand
 const q=ss(.4,1.8,t);const pp=[lerp(.35,.6,q),lerp(1.3,1.7,q),lerp(-2.6,-1.6,q)];draw(SPH,{p:pp,s:[.12,.14,.12],c:[.55,.36,.2],gold:.8});draw(CYL,{p:[pp[0],pp[1]+.12,pp[2]],s:[.05,.06,.05],c:[.5,.32,.18]});
 for(let i=0;i<5;i++){const c=ss(.8+i*.15,1.6+i*.15,t);if(c>0)draw(CYL,{p:[pp[0]+(i-2)*.08,pp[1]+.2+c*.3,pp[2]+.05],r:[Math.PI/2,0,t*3+i],s:[.04,.008,.04],c:GOLDC,g:.9,gold:1,noInk:1});}}
// 3. Thomas Blood: the exhibit
function gallery(){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.5,.4,.3],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:[.3,.16,.18],pat:6});
 for(const sd of[-1,1])draw(BOX,{p:[sd*6,4,0],s:[.3,9,20],c:[.3,.16,.18],pat:6});
 for(let i=0;i<4;i++){const x=-3+i*2;draw(CYL,{p:[x,0,2.4],s:[.06,.9,.06],c:[.75,.6,.25],g:.8});draw(SPH,{p:[x,.95,2.4],s:[.09,.09,.09],c:[.85,.68,.28],g:.8});}
 for(let i=0;i<3;i++)lineC(xf([0,0,0]),[-3+i*2,.85,2.4],[-1+i*2,.85,2.4],.03,[.55,.08,.1]);}
function sExhibit(t){const a=-.6+t*.35;const R=lerp(5.6,4.9,ease(ss(0,2.2,t)));const E=[Math.sin(a)*R,lerp(2.5,2.2,ss(0,2,t)),Math.cos(a)*R],TG=[0,1.95,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,4.5,2.5],plC:[1,.88,.66],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));gallery();
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 blood(xf([0,1.08,0],[0,t*.3,0]),{gold:.55,armR:[-.3,0,.3],elbowR:1.2,head:[.1,0,0]});
 draw(CONE,{p:[0,4,0],r:[Math.PI,0,0],s:[.9,1.6,.9],c:[1,.95,.8],u:1,a:.08,add:1,noInk:1,noShadow:1});}
// 4. the visit: "parson" and "wife" view the jewels; old keeper shows them
function sVisit(t){const k=ease(ss(0,6.1,t));let E,TG;
 if(t<3.6){E=[lerp(2.6,1.8,k),lerp(2.2,2.0,k),lerp(4.2,3.6,k)];TG=[0,1.2,-1.2];}else{const k2=ease(ss(3.6,6.1,t));E=[lerp(.4,.1,k2),1.5,lerp(.1,-.2,k2)];TG=[-.5,1.0,-1.8];}
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,3.6,.5],plR:9,shadow:{c:[0,1,-1],r:4},dof:t>3.6?[1.6,1]:null}));jewelRoom({g:t>3.6?.8:.25});
 blood(xf([-.4,0,.2],[0,Math.PI,0]),{head:[.15,0,0]});wife(xf([.4,0,.25],[0,Math.PI,0]),{head:[.2,-.2,0]});
 edwards(xf([1.6,0,-.2],[0,-.9,0]),{armR:[-1.3,0,.5],elbowR:.3,head:[.1,-.3,0]});}
// 5. she fakes an illness
function sFaint(t){const k=ease(ss(0,1.2,t));const E=[lerp(1.8,1.5,k),1.5,lerp(2.4,2.0,k)],TG=[0,1.0,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,3.6,.5],plR:9,shadow:{c:[0,1,0],r:3}}));jewelRoom({noGrille:0});
 wife(xf([0,0,.3],[0,.6,0]),{lean:.5*ss(0,.6,t),armR:[-.6,0,-.3],elbowR:1.6,armL:[-.6,0,.3],elbowL:1.6,head:[.4,0,0],mouthO:1,gold:.6});
 blood(xf([-.6,0,.4],[0,1.0,0]),{armR:[-.8,0,.2],elbowR:.4,head:[.2,.3,0]});
 edwards(xf([.9,0,-.1],[0,-1.2,0]),{armR:[-1.0,0,.3],armL:[-1.0,0,-.3],elbowR:.4,elbowL:.4,worry:1,head:[.1,-.2,0]});}
// 6. upstairs: family helps her, friendship begins (handshake)
function sFriends(t){const k=ease(ss(0,3,t));const E=[lerp(-2.4,-1.8,k),lerp(1.8,1.7,k),lerp(2.8,2.4,k)],TG=[.2,1.2,-.6];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,3.5,1],plR:8,shadow:{c:[0,1,-.6],r:3.5},sunC:[.85,.76,.6]}));parlour();
 if(t<1.55){wife(xf([-.7,0,-.25],[0,.3,0]),{sit:1,head:[.1,0,0]});mrsE(xf([0,0,.35],[0,-2.4,0]),{armR:[-1.3,0,.2],elbowR:.4,gold:.6});draw(CYL,{p:[-.35,1.2,0],s:[.05,.08,.05],c:[.85,.85,.82],g:.6});}
 else{const h=ss(1.6,2.4,t);const shake=Math.sin(t*14)*.08*h;
  blood(xf([-.45,0,.1],[0,1.2,0]),{hat:false,armR:[-1.25+shake,0,.1],elbowR:.3,head:[.1,0,0]});
  edwards(xf([.45,0,.1],[0,-1.9,0]),{armR:[-1.25-shake,0,.1],elbowR:.3,head:[.1,0,0],gold:.5});
  wife(xf([-1.3,0,-.5],[0,.6,0]),{sit:1});mrsE(xf([1.4,0,-.6],[0,-.7,0]),{});}}
// 7. the "nephew" offered to the daughter
function sMatch(t){const k=ease(ss(0,3.55,t));const E=[lerp(.4,.1,k),lerp(1.75,1.7,k),lerp(4.4,3.8,k)],TG=[.3,1.3,-.4];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,3.5,1],plR:8,shadow:{c:[0,1,-.6],r:3.5},sunC:[.85,.76,.6],dof:[3,1.6]}));parlour();
 blood(xf([-1.1,0,-.2],[0,.7,0]),{hat:false,armR:[-1.0,0,-.6],elbowR:.4,head:[.1,.3,0]});
 const show=ss(.8,1.6,t);if(show>0)nephew(xf([lerp(-2.4,-.4,show),0,-.6],[0,.5,0]),{gold:.8,walk:show<1?1:0,phase:t*6});
 daughter(xf([.9,0,-.4],[0,-.7,0]),{head:[.1,-.2,0]});edwards(xf([1.6,0,.3],[0,-1.4,0]),{head:[.1,.2,0]});}
// 8. 9 May: dawn, four men arrive at the Tower
function sArrive(t){const k=ease(ss(0,3.35,t));const zz=lerp(23,18.5,t/3.35);const E=[lerp(4.2,3.4,k),2.2,zz+lerp(5.5,4.5,k)],TG=[-.1,1.4,zz-1.5];
 env(DW({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,18],r:10}}));towerGrounds(t);
 const z=lerp(23,18.5,t/3.35);const z_=z;blood(xf([0,0,z],[0,Math.PI,0]),{walk:1,phase:t*6.5,gold:.6});nephew(xf([-.9,0,z+.6],[0,Math.PI,0]),{walk:1,phase:t*6.5+1,hat:1});
 gang(xf([.9,0,z+.7],[0,Math.PI,0]),0,{walk:1,phase:t*6.5+2});gang(xf([0,0,z+1.5],[0,Math.PI,0]),1,{walk:1,phase:t*6.5+3});
 // horses waiting by the wall
 for(let i=0;i<2;i++){const P=xf([6+i*1.6,0,20],[0,-.4,0]);cow(P,[.42,.28,.18]);}}
// 9. keeper tied up (non-graphic): shadowy, then keeper bound on the floor
function sTied(t){const k=ease(ss(0,3.7,t));const E=t<1.7?[lerp(2.4,2.1,k),lerp(1.9,1.9,k),lerp(2.6,2.3,k)]:[lerp(1.8,1.5,k),lerp(2.3,2.1,k),lerp(2.8,2.5,k)],TG=t<1.7?[0,1.1,-.3]:[-.8,.4,-.2];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,3.6,.5],plR:9,desat:.35,shadow:{c:[0,1,-1],r:4}}));jewelRoom({noGrille:1});
 if(t<1.7){edwards(xf([0,0,-.3],[0,.4,0]),{worry:1,mouthO:1,armR:[-1.6,0,.4],armL:[-1.6,0,-.4],elbowR:.6,elbowL:.6,head:[-.1,0,0]});
  gang(xf([.9,0,.6],[0,-2.6,0]),0,{armR:[-1.3,0,.2],elbowR:.4});nephew(xf([-.9,0,.5],[0,2.6,0]),{armL:[-1.3,0,-.2],elbowL:.4,hat:1});}
 else{// lying on the floor, rope loops, gag; the gang turns to the table
  const P=xf([.2,.12,.2],[0,.3,Math.PI/2]);edwards(P,{armR:[-.1,0,.3],armL:[-.1,0,-.3],head:[0,0,0],worry:1});
  for(const dx of[.45,.85,1.25]){const RP=cxf(xf([.2,.12,.2],[0,.3,0]),xf([-dx,.13,0],[0,0,Math.PI/2]));draw(TUBE,{P:RP,s:[.17,.035,.17],c:[.75,.65,.45],noInk:1});}
  gang(xf([-.4,0,-1.2],[0,Math.PI,0]),0,{armR:[-1.3,0,.2],elbowR:.4});blood(xf([.6,0,-1.2],[0,Math.PI,0]),{armR:[-1.3,0,.2],elbowR:.4});}}
// 10. the mallet flattens the crown
function mallet(P){draw(CYL,{P,p:[0,0,0],s:[.025,.5,.025],c:[.55,.4,.25]});draw(CYL,{P,p:[-.12,.5,0],r:[0,0,Math.PI/2],s:[.08,.24,.08],c:[.5,.36,.22],pat:2,patS:6});}
function sFlatten(t){const k=ease(ss(0,2.2,t));const E=[lerp(.9,.7,k),lerp(1.55,1.45,k),lerp(-.8,-1.0,k)],TG=[-.6,.98,-1.8];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,3,0],plR:8,shadow:{c:[-.6,1,-1.8],r:1.5},dof:[Math.hypot(...sub(E,TG)),.6]}));jewelRoom({noGrille:1,empty:1});
 const hits=[.5,1.1,1.7];let fl=0;for(const h of hits)fl+=ss(h-.05,h,t)/3;
 crown(xf([-.6,.94,-1.8]),{gold:1,flat:fl});orb(xf([.15,.94,-1.8]),{gold:0});
 const sw=t<2?.5+.5*Math.cos(((t-.0)%.6)/.6*6.283):1;const MP=xf([-.6,.98+.05,-1.6],[lerp(-.1,-1.5,sw),0,0]);mallet(cxf(MP,xf([0,0,0],[0,0,0])));
 blood(xf([-.6,0,-.95],[0,Math.PI,0]),{hat:false,armR:[-2.0+sw*.8,0,.1],elbowR:.3});}
// 11. orb down the trousers
function sOrb(t){const k=ease(ss(0,2.8,t));const E=[lerp(2.9,2.6,k),lerp(1.6,1.5,k),lerp(2.8,2.4,k)],TG=[0,1.05,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,3,1],plR:8,shadow:{c:[0,1,0],r:2}}));jewelRoom({noGrille:1,empty:1});
 const q=ss(.4,2.0,t);gang(xf([0,0,0],[0,.5,0]),2,{armR:[-1.0+q*.4,0,.4],elbowR:.8,head:[.45,0,0],hat:false});
 orb(xf([lerp(.3,.12,q),lerp(1.05,.85,q),lerp(.15,.12,q)],[0,0,0],.9),{gold:1});}
// 12. sawing the sceptre
function sSaw(t){const k=ease(ss(0,2.6,t));const E=[lerp(1.1,.8,k),lerp(2.0,1.8,k),lerp(1.7,1.4,k)],TG=[0,.9,-.3];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,3,1],plR:8,shadow:{c:[0,1,0],r:1.5}}));jewelRoom({noGrille:1,empty:1});
 draw(BOX,{p:[0,.75,-.2],s:[1.2,.06,.6],c:[.45,.3,.17],pat:2});draw(BOX,{p:[0,.37,-.2],s:[1.1,.72,.5],c:[.38,.25,.14],pat:2});
 const cut=t>2.2;sceptre(xf([-.35,.8,-.2],[0,0,-Math.PI/2]),{gold:1,cut:cut?1:0,dx:cut?-.04:0,rz:cut?.15:0});
 const sx=Math.sin(t*12)*.08;draw(BOX,{p:[.1+sx,.85,-.2],s:[.32,.07,.006],c:[.7,.72,.75],g:1});draw(BOX,{p:[.32+sx,.87,-.2],s:[.12,.1,.04],c:[.45,.3,.18]});
 for(let i=0;i<8;i++){const q=(t*2+i*.125)%1;draw(SPHL,{p:[.1+(q-.5)*.1,.82-q*.15,-.2+(i%3-1)*.04],s:[.008,.008,.008],c:[1,.85,.4],u:1,noInk:1});}
 nephew(xf([.25,0,-.75],[0,0,0]),{armR:[-1.3,0,-.3],elbowR:.9+sx*2,head:[.6,0,0]});}
// 13. the son comes home
function sSon(t){const k=ease(ss(0,2.9,t));const E=[lerp(1.8,1.2,k),lerp(1.9,1.7,k),lerp(5,7,k)],TG=[0,1.5,14];
 env(DW({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,12],r:8}}));towerGrounds(t);
 const z=lerp(17.5,11.5,t/2.9);soldier(xf([0,0,z],[0,Math.PI,0]),0,{walk:1,phase:t*6.5,gold:.6,armL:[-.2,0,-.1],elbowL:.4});
 draw(BOX,{p:[.32,.5,z+.05],s:[.25,.35,.5],c:[.5,.36,.22],pat:2});}
// 14. "Treason!"
function sShout(t){const k=ease(ss(0,3.25,t));const E=[lerp(2.3,1.9,k),lerp(1.7,1.65,k),lerp(2.6,2.2,k)],TG=[0,1.3,-.3];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,3.6,.5],plR:9,shadow:{c:[0,1,-1],r:3}}));jewelRoom({noGrille:1,empty:1});
 const P=xf([0,0,-.3],[0,.5,0]);edwards(P,{mouthO:1,worry:1,armR:[-2.5,0,.4],elbowR:.4,armL:[-1.4,0,-.4],elbowL:.6,head:[-.2,0,0],gold:.35});
}
// 15. caught at the gate
function sCaught(t){const k=ease(ss(0,1.5,t));const E=[lerp(4,3.4,k),lerp(2.4,2.1,k),lerp(9,8,k)],TG=[0,1.2,13.5];
 env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,13],r:8}}));towerGrounds(t);
 const st=ss(0,.5,t);blood(xf([0,0,lerp(12,12.7,st)],[0,Math.PI*.9,0]),{armR:[-.6,0,.6],armL:[-.6,0,-.6],head:[-.15,0,0],gold:.6,hat:false});
 soldier(xf([.7,0,12.6],[0,-1.2,0]),1,{armR:[-1.3,0,.3],elbowR:.3});soldier(xf([-.7,0,13.1],[0,1.9,0]),2,{armL:[-1.3,0,-.3],elbowL:.3});
 const f=ss(.2,1.0,t);crown(xf([lerp(.1,.5,f),lerp(1.0,.08,f*f),lerp(12.3,11.7,f)],[f*2,0,f],.8),{gold:1,flat:1});}
// 16. refuses to talk to anyone but the King
function sRefuse(t){const k=ease(ss(0,3.2,t));const E=[lerp(-1.6,-1.2,k),lerp(1.5,1.45,k),lerp(2.4,2.0,k)],TG=[0,1.15,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[1.5,2.6,1],plR:7,sunC:[.6,.6,.66],fog:[.25,.24,.26],shadow:{c:[0,1,0],r:2.5}}));
 draw(BOX,{p:[0,-.5,0],s:[10,1,10],c:[.5,.48,.44],pat:6,patS:1.4});draw(BOX,{p:[0,2.4,-1.4],s:[8,5,.3],c:[.62,.6,.55],pat:6});
 draw(BOX,{p:[1.6,2.2,-1.22],s:[.7,.8,.05],c:[.85,.9,1],u:1,noInk:1});for(let i=0;i<4;i++)draw(BOX,{p:[1.36+i*.16,2.2,-1.18],s:[.03,.8,.03],c:[.2,.2,.22]});
 draw(BOX,{p:[0,.24,-.6],s:[1.2,.48,.5],c:[.45,.4,.35],pat:6});
 blood(xf([0,.02,-.55]),{sit:1,hat:false,armR:[-.6,0,-.5],armL:[-.6,0,.5],elbowR:1.5,elbowL:1.5,head:[0,-.6+.3*ss(.8,1.4,t),0],gold:.5});
 for(let i=0;i<5;i++)draw(TUBE,{p:[-.02+i*.012,.9,-.28],r:[Math.PI/2,0,i*.6],s:[.05,.012,.05],c:[.4,.4,.44],g:.8,noInk:1});
 soldier(xf([1.1,0,.6],[0,-2.4,0]),0,{armR:[-1.0,0,.2],elbowR:.8,head:[.1,0,0],mouthO:t<1.6});}
// 17. the King pardons him: scroll + £500 a year plaque
function sPardon(t){let E,TG;if(t<2.6){const k=ease(ss(0,2.6,t));E=[lerp(2.4,1.8,k),lerp(2.0,1.8,k),lerp(2.0,1.4,k)];TG=[0,1.3,-2.6];}else{const k=ease(ss(2.6,5.3,t));E=[lerp(-1.8,-2.6,k),lerp(2.4,2.8,k),lerp(3.2,4.4,k)];TG=[0,1.2,-2.4];}
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,4,0],plR:12,shadow:{c:[0,0,-2],r:5},bloom:.25}));throneRoom();
 charles(xf([0,.4,-3.0]),{sit:1,armR:[-1.1,0,.2],elbowR:.3,head:[.25,0,0]});blood(xf([0,0,-1.6],[0,Math.PI,0]),{hat:false,sit:0,lean:.5,head:[.3,0,0],gold:.5});
 // pardon scroll
 const q=ss(.3,1.4,t);const SP=xf([lerp(.35,.15,q),lerp(1.3,1.55,q),lerp(-2.6,-2.1,q)],[0,0,Math.PI/2]);draw(CYL,{P:SP,p:[0,-.2,0],s:[.04,.4,.04],c:[.96,.92,.78],gold:.8});draw(CYL,{P:SP,p:[.02,-.02,.02],r:[Math.PI/2,0,0],s:[.05,.01,.05],c:[.75,.12,.12],noInk:1});
 if(t>2.6)camPlaque(E,TG,3.2,0,.62,.32,Math.round(500*ss(2.8,4.6,t)),3,'POUNDS A YEAR');}
// 18. nobody knows why
function sWhy(t){const k=ease(ss(0,1.4,t));const E=[0,lerp(2.6,3.4,k),lerp(4.6,7.5,k)],TG=[0,1.4,-2];env(IN({eye:E,tgt:TG,fov:44,plP:[0,4,0],plR:12,desat:.3,shadow:{c:[0,0,-2],r:6}}));throneRoom();
 charles(xf([0,.4,-3.0]),{sit:1,head:[.1,0,0]});blood(xf([0,0,-1.4],[0,Math.PI,0]),{hat:false,lean:.6,armR:[-.3,0,.5]});}
// archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 crown(xf([0,.94,1.2],[0,t*.3,0],1.4),{gold:.5});}
// ---------- timeline ----------
const S=[[0,1.85,sGlobe],[1.85,7.0,sHook],[7.0,9.5,sReward],[9.5,11.65,sExhibit],[11.65,18.15,sVisit],[18.15,19.85,sFaint],[19.85,23.3,sFriends],[23.3,27.35,sMatch],
 [27.35,31.15,sArrive],[31.15,35.35,sTied],[35.35,38.05,sFlatten],[38.05,41.35,sOrb],[41.35,44.4,sSaw],[44.4,47.75,sSon],[47.75,51.5,sShout],[51.5,53.5,sCaught],[53.5,57.2,sRefuse],[57.2,62.9,sPardon],[62.9,64.9,sWhy],[64.9,73.0,sArchive]];
const END=73.0;
const YP=y=>(y-1660)/30;
const RIB=[[1.9,YP(1671.35),'MAY 1671'],[11.7,YP(1671.25),'APRIL 1671'],[27.4,YP(1671.35),'9 MAY 1671'],[57.25,YP(1671.6),'AUGUST 1671']];
function overlays(T,fn,lt){const al=ss(1.85,2.35,T)*(1-ss(64.6,64.9,T));
 badge('LONDON','ENGLAND · 1671',LON,LAT,T,al);ribbon(T,RIB,['1660','1690'],al);
 seal(1,'THE PLAN',11.7,T);seal(2,'THE HEIST',27.4,T);seal(3,'THE TWIST',57.25,T);
 if(fn===sHook)tag(T<4.3?'TOWER OF LONDON':'THE KING\'S CROWN',W/2,420,2.0,6.9,T,{size:40});
 if(fn===sReward)tag('REWARDED?!',W/2,420,8.2,9.45,T,{size:46});
 if(fn===sExhibit)museum('THOMAS BLOOD','Irish adventurer','c. 1618–1680',560,1000,9.7,11.6,T,'r');
 if(fn===sVisit){tag(T<15.5?'DISGUISED AS A PRIEST':'A FAKE WIFE',W/2,420,12.9,18.1,T,{size:36});museum('TALBOT EDWARDS','Keeper of the jewels','aged 77',560,1000,13.0,15.2,T,'r');}
 if(fn===sFaint)tag('FAKE ILLNESS',W/2,420,18.25,19.8,T,{size:42});
 if(fn===sFriends)tag('NEW FRIENDS',W/2,420,20.0,23.2,T,{size:42});
 if(fn===sMatch)tag('THE "NEPHEW"',W/2,420,23.5,27.3,T,{size:42});
 if(fn===sArrive)tag('DAWN · 9 MAY 1671',W/2,420,28.8,31.1,T,{size:38});
 if(fn===sTied)tag('THE KEEPER IS TIED UP',W/2,420,31.3,35.3,T,{size:36});
 if(fn===sFlatten)tag('CROWN: FLATTENED',W/2,420,35.5,38.0,T,{size:40});
 if(fn===sOrb)tag('ORB: IN THE TROUSERS',W/2,420,38.2,41.3,T,{size:38});
 if(fn===sSaw)tag('SCEPTRE: SAWN IN HALF',W/2,420,41.5,44.35,T,{size:36});
 if(fn===sSon)tag('THE KEEPER\'S SON',W/2,420,44.6,47.7,T,{size:40});
 if(fn===sShout)bigText([['TREASON!',110,GOLD]],48.9,51.4,T,640);
 if(fn===sCaught)tag('CAUGHT',W/2,420,51.6,53.45,T,{size:46});
 if(fn===sRefuse)tag('"ONLY THE KING"',W/2,420,53.7,57.15,T,{size:42});
 if(fn===sPardon)museum('CHARLES II','King of England','1630–1685',560,1000,57.9,59.8,T,'r');
 if(fn===sPardon&&T>59.9)tag('PARDONED',W/2,420,60.0,62.85,T,{size:44});
 if(fn===sWhy)tag('NOBODY KNOWS WHY',W/2,420,63.0,64.85,T,{size:40});
 if(fn===sArchive){archiveCard([['THE CROWN JEWELS TODAY'],'After Blood\'s attempt, the jewels','got a permanent armed guard.','They are still kept and guarded','at the Tower of London.'],65.2,T);outro(71.1,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
