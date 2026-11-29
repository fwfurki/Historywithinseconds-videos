// ===== MANSA MUSA: THE KING WHO CRASHED GOLD (Cairo, 1324) — HistoryWithinSeconds =====
const SEAL_Y=640;
const SUBS=window.SUBS_DATA;
const LON=31.24,LAT=30.04;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
const FLM=[];function flFree(){while(FLM.length){const m=FLM.pop();gl.deleteVertexArray(m.vao);gl.deleteBuffer(m.pb);gl.deleteBuffer(m.nb);gl.deleteBuffer(m.ib);}}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1],noShadow:1},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
// ---------- environments: hot, bright desert light ----------
const DES={sky:[.92,.86,.76],gnd:[.7,.58,.42],sunC:[.95,.84,.66],sunD:[-.5,.72,.4],fog:[.96,.88,.74],fogD:.004,skyTop:[.32,.56,.9],clouds:.15,toon:.15};
const DS=o=>Object.assign({},DES,o);
const IN=o=>Object.assign({noSky:1,sky:[.86,.78,.64],gnd:[.5,.4,.3],sunC:[.66,.58,.46],sunD:[-.3,.8,.5],fog:[.42,.34,.26],fogD:.016,plC:[.95,.8,.55],plR:10,toon:.12},o);
const SPACE={bg:[.04,.07,.13],fog:[.04,.07,.13],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.55,.52,.48],sunD:[.8,.3,.5],ink:.8,inkFar:50};
const GOLDC=[1,.76,.24],SAND=[.93,.79,.55],SILV=[.82,.84,.88];
// ---------- terrain ----------
let GK='';
function duneHF(x,z){return 1.6*Math.sin(x*.07+.5)*Math.cos(z*.05)+.7*Math.sin((x+z)*.13)+.25*Math.sin(x*.4-z*.2)+ss(10,60,Math.hypot(x,z))*3.5*(.6+.4*Math.sin(x*.03));}
function flatHF(){return 0;}
function desert(){if(GK!=='D'){setGrid(-160,160,-160,160,duneHF);GK='D';}draw(GRID,{c:SAND,pat:6,patS:.6});}
function flat(c,pat){if(GK!=='F'){setGrid(-160,160,-160,160,flatHF);GK='F';}draw(GRID,{c:c||SAND,pat:pat||6,patS:.8});}
// ---------- people ----------
const ROBES=[[.95,.94,.9],[.3,.42,.7],[.78,.3,.2],[.9,.75,.4],[.25,.5,.42],[.6,.36,.55]];
function musa(P,o){o=o||{};return person(P,Object.assign({skin:SKINS[3],coat:[.97,.95,.9],pants:[.92,.9,.84],longcoat:1,shirt:[.97,.95,.9],sleeve:[.97,.95,.9],hat:'wrap',hatc:[.98,.96,.9],beard:1,hair:HAIRS[1],shoes:[.6,.4,.15],belt:[.85,.6,.12],seed:3},o));}
function malian(P,i,o){return person(P,Object.assign({skin:SKINS[2+(i%2)],coat:ROBES[i%6],pants:mix3(ROBES[i%6],[0,0,0],.2),longcoat:1,shirt:[.95,.93,.88],hat:i%3?'wrap':'none',hatc:[.95,.93,.88],hair:HAIRS[1],seed:40+i},o||{}));}
function cairene(P,i,o){return person(P,Object.assign({skin:SKINS[1],coat:[[.3,.45,.35],[.55,.45,.35],[.35,.38,.55],[.85,.82,.75]][i%4],pants:[.3,.28,.26],longcoat:1,hat:'wrap',hatc:[.96,.95,.92],beard:i%2,hair:HAIRS[i%3],seed:60+i},o||{}));}
function sultan(P,o){return person(P,Object.assign({skin:SKINS[1],coat:[.15,.42,.3],pants:[.12,.3,.22],longcoat:1,shirt:[.95,.9,.7],hat:'wrap',hatc:[.98,.98,.95],beard:1,hair:HAIRS[1],seed:11},o||{}));}
// ---------- camel (smooth SDF body + animated legs) ----------
function camelSDF(){return(x,y,z)=>{let d=SD.ell(x,y,z,[0,1.75,0],[.42,.42,.95]);d=SD.smin(d,SD.ell(x,y,z,[0,2.2,-.1],[.34,.36,.45]),.25);
 d=SD.smin(d,SD.rc(x,y,z,[0,1.85,.75],[0,2.45,1.25],.2,.12),.18);d=SD.smin(d,SD.rc(x,y,z,[0,2.5,1.25],[0,2.42,1.68],.15,.1),.08);
 d=SD.smin(d,SD.sph(x,y,z,[0,1.35,.55],.16),.2);return d;};}
function camel(P,o){o=o||{};const c=o.c||[.8,.62,.42];const m=propMesh('camel',camelSDF(),[-.7,1.0,-1.2],[.7,2.8,1.95],.04);draw(m,{P,c,gold:o.gold||0});
 const w=o.walk||0,ph=o.phase||0;
 for(const[sx,sz,off]of[[-.2,.65,0],[.2,.65,Math.PI],[-.2,-.65,Math.PI],[.2,-.65,0]]){const a=Math.sin(ph+off)*.32*w;const kn=Math.max(0,Math.sin(ph+off+1.2))*.5*w;
  const hip=[sx,1.5,sz];const knee=[sx,.8,sz+Math.sin(a)*.7];const foot=[sx,0.05,knee[2]+Math.sin(a+kn)*.75*(sz>0?1:-1)*.2];lineC(P,hip,knee,.09,c,{noShadow:0});lineC(P,knee,foot,.07,c,{noShadow:0});
  draw(SPH,{P,p:foot,s:[.12,.06,.15],c:mix3(c,[0,0,0],.2)});}
 // ears + eyes
 for(const sd of[-1,1]){draw(SPH,{P,p:[sd*.09,2.62,1.3],s:[.04,.07,.03],c});draw(SPH,{P,p:[sd*.12,2.52,1.45],s:[.025,.025,.025],c:[.08,.06,.05],noInk:1});}
 // saddle blanket + gold load bags
 draw(BOX,{P,p:[0,2.3,-.05],s:[.95,.12,1.1],c:o.blanket||[.75,.2,.18]});
 if(o.load!==false)for(const sd of[-1,1]){draw(SPH,{P,p:[sd*.52,1.85,-.1],s:[.22,.3,.32],c:[.62,.46,.28]});draw(SPH,{P,p:[sd*.52,2.15,-.1],s:[.12,.08,.12],c:GOLDC,gold:o.goldLoad===undefined?.8:o.goldLoad,g:.8});}
 if(o.rider)o.rider();}
// ---------- architecture ----------
function block(P,w,h,d,c,o){o=o||{};draw(BOX,{P,p:[0,h/2,0],s:[w,h,d],c,pat:6,patS:1.2});draw(BOX,{P,p:[0,h+.1,0],s:[w+.2,.2,d+.2],c:mix3(c,[1,1,1],.15)});
 const nx=Math.max(1,Math.floor(w/1.8)),ny=Math.max(1,Math.floor(h/2.6));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=-w/2+(i+.5)*w/nx,y=1.5+j*2.6;if(y>h-.6)continue;
  draw(BOX,{P,p:[x,y,d/2+.01],s:[.55,1.0,.04],c:[.25,.18,.12],noInk:1});draw(SPH,{P,p:[x,y+.5,d/2+.01],s:[.28,.28,.03],c:[.25,.18,.12],noInk:1});}}
function minaret(P,h,c){c=c||[.92,.86,.74];draw(BOX,{P,p:[0,h*.25,0],s:[1.6,h*.5,1.6],c,pat:6});draw(CYL,{P,p:[0,h*.5,0],s:[.6,h*.35,.6],c,pat:6});draw(CYL,{P,p:[0,h*.82,0],s:[.95,.15,.95],c:mix3(c,[0,0,0],.15)});
 draw(CYL,{P,p:[0,h*.83,0],s:[.45,h*.12,.45],c,pat:6});draw(SPH,{P,p:[0,h*.95,0],s:[.5,.6,.5],c:[.4,.6,.5]});draw(CYL,{P,p:[0,h*.95+.5,0],s:[.04,.5,.04],c:GOLDC,g:.8});}
function dome(P,r,c){draw(CYL,{P,p:[0,0,0],s:[r*1.05,r*.6,r*1.05],c:c||[.92,.86,.74],pat:6});draw(SPH,{P,p:[0,r*.6,0],s:[r,r*.9,r],c:[.86,.78,.6]});}
function palmT(P,k){k=k||1;for(let i=0;i<6;i++)lineC(P,[Math.sin(i*.4)*.08*k,i*.7*k,0],[Math.sin(i*.4+.4)*.08*k,(i+1)*.7*k,0],.12*k,[.5,.38,.24],{noShadow:0});
 for(let i=0;i<9;i++){const a=i/9*6.283;draw(SPH,{P,p:[Math.cos(a)*1.0*k,4.1*k-.2*k,Math.sin(a)*1.0*k],r:[0,-a,.5],s:[1.1*k,.08*k,.3*k],c:[.28,.55,.25]});}}
function cairoCity(o){o=o||{};flat([.9,.78,.56]);const r=rnd(5);const C=[[.93,.86,.72],[.88,.78,.6],[.95,.9,.8],[.84,.72,.56]];
 for(let i=0;i<14;i++){const x=-30+i*4.6+(r()-.5),z=-14-r()*10;block(xf([x,0,z]),4,4+r()*5,4,C[i%4]);}
 for(let i=0;i<10;i++){const x=-24+i*5.2,z=-34-r()*6;block(xf([x,0,z]),5,6+r()*6,5,C[(i+1)%4]);}
 minaret(xf([-6,0,-22]),18);minaret(xf([9,0,-28]),22);dome(xf([2,9,-26]),3);dome(xf([-14,7,-20]),2.4);
 // city wall + gate
 for(const sd of[-1,1]){draw(BOX,{p:[sd*13,3,-6],s:[18,6,2],c:[.86,.74,.54],pat:6});draw(BOX,{p:[sd*4,4,-6],s:[3,8,3],c:[.84,.72,.52],pat:6});
  for(let i=0;i<8;i++)draw(BOX,{p:[sd*(6+i*2.2),6.35,-6],s:[1,.7,2],c:[.86,.74,.54]});}
 draw(BOX,{p:[0,7.2,-6],s:[5,1.6,2.6],c:[.84,.72,.52],pat:6}); draw(BOX,{p:[0,2.8,-6],s:[5,5.6,2.4],c:[.52,.42,.3],noInk:1});
 for(let i=0;i<6;i++){const x=-20+i*8+(i%2)*2;if(Math.abs(x)<5)continue;palmT(xf([x,0,-2-(i%3)*1.5]),.9+r()*.3);}}
// ---------- props ----------
function goldBag(P,k,g){k=k||1;draw(SPH,{P,p:[0,.16*k,0],s:[.16*k,.17*k,.16*k],c:[.6,.42,.22]});draw(CYL,{P,p:[0,.3*k,0],s:[.06*k,.06*k,.06*k],c:[.5,.34,.18]});draw(SPH,{P,p:[0,.37*k,0],s:[.08*k,.05*k,.08*k],c:GOLDC,gold:g===undefined?1:g,g:.8});}
function coin(p,r,c,g,o){draw(CYL,Object.assign({p,r:r||[0,0,0],s:[.06,.012,.06],c:c||GOLDC,gold:g||0,g:.85,noInk:1},o||{}));}
function nugget(P,k,g){draw(SPH,{P,s:[.12*k,.08*k,.1*k],r:[.3,.5,.2],c:GOLDC,gold:g,g:.85});draw(SPH,{P,p:[.05*k,.03*k,.02*k],s:[.07*k,.06*k,.07*k],c:GOLDC,gold:g,g:.85});}
function stall(P,c){draw(BOX,{P,p:[0,.45,0],s:[2.2,.9,1],c:[.5,.35,.22],pat:2,patS:2});for(const sx of[-1,1])for(const sz of[-1,1])lineC(P,[sx*1.05,0,sz*.45],[sx*1.05,2.3,sz*.45],.04,[.42,.3,.2],{noShadow:0});
 draw(BOX,{P,p:[0,2.35,0],r:[.12,0,0],s:[2.5,.05,1.4],c:c||[.85,.3,.22]});for(let i=0;i<5;i++)draw(SPH,{P,p:[-.8+i*.4,.98,0],s:[.15,.1,.15],c:[[.9,.5,.2],[.8,.7,.3],[.5,.6,.25],[.85,.2,.2],[.95,.85,.5]][i]});}
function spark(p,s,a){draw(SPHL,{p,s:[s,s,s],c:[1,.85,.4],u:1,a,noShadow:1,noInk:1,id:0});}
// ===================== SCENES =====================
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.3)*1.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R+10,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1});}}
function sGlobe(t){const k=ease(ss(0,2.6,t));env({...SPACE,eye:[0,0,lerp(5.6,2.9,k)],tgt:[0,0,0],fov:40});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.6,ss(1.2,1.8,t));stars(80,40);}
// 2. hook: the king walks into Cairo, gold spilling behind him
function sGate(t){const k=ease(ss(0,2.5,t));const E=[lerp(2.6,1.6,k),lerp(2.8,2.0,k),lerp(11,6.5,k)],TG=[0,lerp(3.0,1.5,k),-3.5];env(DS({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,-3],r:14}}));cairoCity();
 const z=-5.0+t*1.3;musaG(xf([0,0,z]),{walk:1,phase:t*6.5});const P=xf([0,0,z]);
 for(let i=0;i<4;i++)malian(xf([(i%2?1.2:-1.2),0,z-1.8-Math.floor(i/2)*1.6]),i,{walk:1,phase:t*6.5+i});
 // gold coins bouncing on the ground behind him
 const r=rnd(9);for(let i=0;i<26;i++){const t0=r()*2.4;if(t>t0){const d=t-t0;const x=(r()-.5)*1.2,zz=z-.3-d*.2-r()*2;const y=Math.max(.012,1.2-9.8*d*d*.5+Math.abs(Math.sin(d*9))*.15*Math.exp(-d*3));coin([x,y,zz],[r()*3,r()*3,0],GOLDC,1);}else r(),r(),r(),r(),r();}
 for(let i=0;i<10;i++)spark([Math.sin(i*2.1+t)*1.2,.4+((t*.5+i*.13)%1)*2.2,z+Math.cos(i*1.7)*.8],.03,.8);}
// gold-highlight wrapper: render the hero with gold glow
function G(fn){return function(P,o){return fn(cxf(P,xf([0,0,0]),{gold:1}),o);};}
const musaG=(P,o)=>musa(cxf(P,xf([0,0,0]),{gold:.55}),o);
// 3. museum exhibit plinth
function gallery(){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.55,.42,.3],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:[.26,.32,.42],pat:6});
 for(const sd of[-1,1]){draw(BOX,{p:[sd*6,4,0],s:[.3,9,20],c:[.26,.32,.42],pat:6});}
 for(let i=0;i<4;i++){const x=-3+i*2;draw(CYL,{p:[x,0,2.4],s:[.06,.9,.06],c:[.75,.6,.25],g:.8});draw(SPH,{p:[x,.95,2.4],s:[.09,.09,.09],c:[.85,.68,.28],g:.8});}
 for(let i=0;i<3;i++)lineC(xf([0,0,0]),[-3+i*2,.85,2.4],[-1+i*2,.85,2.4],.03,[.55,.08,.1]);}
function sPlinth(t){const a=.9-t*.32;const R=lerp(6.4,5.6,ease(ss(0,5,t)));const E=[Math.sin(a)*R,lerp(2.4,2.1,ss(0,5,t)),Math.cos(a)*R],TG=[0,1.8,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,4.5,2.5],plC:[1,.88,.66],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));gallery();
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 musaG(xf([0,1.08,0],[0,t*.25,0]),{armR:[-.5,0,.25],elbowR:.9});const SP=xf([0,1.08,0],[0,t*.25,0]);
}
// 4. Mali gold fields: panning in a river
function sMine(t){const k=ease(ss(0,4.2,t));const E=[lerp(-4.5,-3.0,k),lerp(2.6,2.1,k),lerp(7,5.6,k)],TG=[.2,.6,0];
 env(Object.assign({},DES,{sky:[.86,.88,.8],fog:[.86,.9,.84],skyTop:[.3,.55,.9],eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:10}}));
 flat([.55,.48,.34],7);draw(BOX,{p:[2.5,.05,0],s:[5,.1,60],c:[.18,.42,.42],pat:5,g:.6,noShadow:1});
 for(let i=0;i<8;i++){tree(xf([-6-(i%3)*2.5,0,-14+i*4]),1.1,[.3,.52,.22],'acacia');}for(let i=0;i<5;i++)tree(xf([8+(i%2)*3,0,-12+i*6]),1.2,[.3,.5,.22],'acacia');
 for(let i=0;i<3;i++){const x=[1.2,2.6,.0][i],z=[.6,-1.2,-2.4][i];const bob=Math.sin(t*3+i)*.08;
  malian(xf([x,i==2?0:-.15,z],[0,[-.6,.4,-.2][i],0]),i+1,{lean:.55,armL:[-1.0,0,-.15],elbowL:.6,armR:[-1.0,0,.15],elbowR:.6,head:[.3,0,0],shortSleeve:1,longcoat:0,jacket:false,coat:ROBES[(i+2)%6],hat:'wrap'});
  const PP=cxf(xf([x,i==2?0:-.15,z],[0,[-.6,.4,-.2][i],0]),xf([0,.72+bob,.55]));draw(CYL,{P:PP,s:[.28,.06,.28],c:[.42,.3,.18]});
  for(let j=0;j<4;j++)draw(SPHL,{P:PP,p:[Math.sin(j*1.7)*.12,.07,Math.cos(j*2.3)*.12],s:[.025,.025,.025],c:GOLDC,gold:1,u:1,noInk:1});}
 // baskets of nuggets on the bank
 for(let b=0;b<2;b++){const P=xf([-1.2-b*.9,0,1.4-b*.6]);draw(CYL,{P,p:[0,0,0],s:[.32,.35,.32],c:[.62,.45,.25],pat:2,patS:5});for(let j=0;j<6;j++)nugget(cxf(P,xf([Math.sin(j*2)*.15,.36+j*.02,Math.cos(j*2.7)*.15])),.9,1);}
 for(let i=0;i<14;i++){const x=1.5+Math.sin(i*3.3)*1.6,z=Math.cos(i*2.1)*3;spark([x,.12,z],.03,.5+.5*Math.sin(t*6+i));}}
// 5. the route on a map: Mali -> Cairo -> Mecca
const MAPC=document.createElement('canvas');MAPC.width=1024;MAPC.height=1024;let MAPD=0;const ML0=-20,ML1=46,MA0=-4,MA1=42;
function mapXZ(lon,lat){return[((lon-ML0)/(ML1-ML0)-.5)*20,((MA1-lat)/(MA1-MA0)-.5)*20*(MA1-MA0)/(ML1-ML0)];}
function drawMap(){if(MAPD)return;MAPD=1;const g=MAPC.getContext('2d');g.fillStyle='#e6d3a8';g.fillRect(0,0,1024,1024);
 const X=x=>(x-ML0)/(ML1-ML0)*1024,Y=y=>(MA1-y)/(MA1-MA0)*1024*(MA1-MA0)/(ML1-ML0)+ (1024-1024*(MA1-MA0)/(ML1-ML0))/2;
 g.fillStyle='#7fb3c9';g.fillRect(0,0,1024,1024);
 g.fillStyle='#ead9ad';g.strokeStyle='#6b5530';g.lineWidth=3;LAND.forEach(poly=>{g.beginPath();poly.forEach(([x,y],i)=>{i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y));});g.closePath();g.fill();g.stroke();});
 // Sahara sand tint + Niger river + Nile
 const gr=g.createRadialGradient(X(10),Y(22),20,X(10),Y(22),330);gr.addColorStop(0,'rgba(226,170,90,.55)');gr.addColorStop(1,'rgba(226,170,90,0)');g.fillStyle=gr;g.fillRect(0,0,1024,1024);
 g.strokeStyle='#3d7fa6';g.lineWidth=6;g.beginPath();[[-10.5,10.5],[-8,12.6],[-4,14.5],[-1,16.8],[1,15.5],[4,13.5],[6.5,9],[6.3,4.5]].forEach(([x,y],i)=>i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y)));g.stroke();
 g.beginPath();[[32.5,15.5],[33,19],[31.5,22],[32.8,26],[31.2,30],[31,31.4]].forEach(([x,y],i)=>i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y)));g.stroke();
 const lab=(t,lo,la,c,s)=>{g.font=`700 ${s||40}px Cinzel`;g.textAlign='center';g.fillStyle=c;g.fillText(t,X(lo),Y(la));};
 lab('SAHARA',9,23,'#7a4e18',90);lab('MALI',-6,7.5,'#9a5f08',84);lab('EGYPT',28.5,25,'#3a3020',64);lab('ARABIA',44,27,'#3a3020',54);lab('CAIRO',24.5,32.6,'#3a3020',54);lab('MECCA',41,17.6,'#3a3020',54);}
const ROUTE=[[-8.4,11.4],[-5,15.5],[-1,19.5],[4,24],[11,26],[19,28],[25,29.5],[31.2,30.0],[33.5,28.2],[36.5,25.5],[39.8,21.4]];
function sMap(t){drawMap();useTex('mapM',MAPC);const k=ease(ss(0,5.6,t));const c=mapXZ(lerp(8,23,k),lerp(18,22,k));const E=[c[0]+lerp(-1,.5,k),lerp(38,31,k),c[1]+lerp(12,9,k)],TG=[c[0],0,c[1]-.2];
 env({noSky:1,bg:[.86,.82,.72],sky:[.85,.85,.85],gnd:[.6,.6,.6],sunC:[.6,.58,.54],sunD:[-.3,.9,.4],fog:[.86,.82,.72],fogD:.003,eye:E,tgt:TG,fov:44,shadow:false});
 draw(QUAD,{p:[0,0,0],r:[-Math.PI/2,0,0],s:[20,20,1],c:[1,1,1],tex:3,u:1});
 const prog=ss(.6,5.4,t)*(ROUTE.length-1);let last=null;for(let i=0;i<ROUTE.length-1;i++){if(prog<=i)break;const f=Math.min(1,prog-i);const a=mapXZ(...ROUTE[i]),b=mapXZ(...ROUTE[i+1]);const e=[lerp(a[0],b[0],f),lerp(a[1],b[1],f)];
  lineC(xf([0,0,0]),[a[0],.06,a[1]],[e[0],.06,e[1]],.16,GOLDC,{gold:1,u:1});last=e;}
 const s0=mapXZ(-8.4,11.4);draw(CYL,{p:[s0[0],.05,s0[1]],s:[.5,.05,.5],c:GOLDC,gold:1});
 if(last){const P=xf([last[0],.1,last[1]],[0,Math.atan2(1,0),0],.75);camel(P,{walk:1,phase:t*7,goldLoad:1});}
 for(const [lo,la,th] of[[31.2,30.0,3.8],[39.8,21.4,5.2]]){const p=mapXZ(lo,la);const s=ss(th,th+.4,t);if(s>0){draw(CYL,{p:[p[0],.05,p[1]],s:[.55*s,.05,.55*s],c:[.95,.95,.92]});draw(CONE,{p:[p[0],1.0*s,p[1]],r:[Math.PI,0,0],s:[.24*s,.9*s,.24*s],c:GOLDC,gold:1});}}}
// 6. the caravan crossing the dunes
function sCaravan(t){const k=ease(ss(0,5,t));const E=[lerp(-9,-6,k),lerp(5,3.6,k)+duneHF(-7,4),lerp(9,7,k)+t*1.1],TG=[0,1.8+duneHF(0,t*1.1),t*1.1-2];
 env(DS({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,t*1.1-3],r:16}}));desert();
 for(let i=0;i<9;i++){const z=t*1.1+3-i*3.6,x=Math.sin(i*.7)*.8;const y=duneHF(x,z);camel(xf([x,y,z],[0,0,0]),{walk:1,phase:t*6+i*1.3,blanket:[[.75,.2,.18],[.2,.35,.6],[.85,.6,.15]][i%3],goldLoad:i==1?1:.5});
  if(i%2==0){const px=x+1.3,pz=z+.6;malian(xf([px,duneHF(px,pz),pz]),i,{walk:1,phase:t*6.5+i});}}
 for(let i=0;i<10;i++){const z=t*1.1-28-i*3.6,x=Math.sin(i*.9+3)*1.4;camel(xf([x,duneHF(x,z),z]),{walk:1,phase:t*6+i,goldLoad:.3});}
 const r=rnd(3);for(let i=0;i<30;i++){const x=(r()-.5)*14,z=t*1.1+(r()-.5)*16;draw(SPHL,{p:[x+((t*2+i*.3)%3),duneHF(x,z)+.2+r()*.6,z],s:[.04,.02,.04],c:[.95,.85,.65],u:1,a:.5,noShadow:1,noInk:1});}}
// 7–8. the Sultan's court
function court(){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.88,.82,.7],pat:6,patS:.9});draw(BOX,{p:[0,.01,0],s:[3.2,.02,9],c:[.62,.16,.14],noInk:1});
 for(let i=0;i<9;i++)draw(BOX,{p:[0,.022,-4+i],s:[2.8,.005,.08],c:[.95,.75,.3],noInk:1});
 for(const sd of[-1,1])for(let i=0;i<5;i++){const z=-6+i*3;draw(CYL,{p:[sd*4,0,z],s:[.35,6,.35],c:[.95,.92,.85],pat:6});draw(BOX,{p:[sd*4,6.1,z],s:[.9,.3,.9],c:[.9,.82,.6]});}
 draw(BOX,{p:[0,4,-7.5],s:[14,8,.4],c:[.9,.84,.72],pat:6});for(let i=0;i<3;i++){draw(BOX,{p:[-3+i*3,3.4,-7.25],s:[1.6,3,.05],c:[.35,.5,.62]});draw(SPH,{p:[-3+i*3,4.9,-7.25],s:[.8,.8,.05],c:[.35,.5,.62]});}
 for(const sd of[-1,1])draw(BOX,{p:[sd*7,4,0],s:[.4,8,16],c:[.88,.82,.7],pat:6});
 draw(BOX,{p:[0,.3,-5.2],s:[3,.6,2],c:[.75,.65,.45],pat:6});draw(BOX,{p:[0,1.15,-5.7],s:[1.4,1.6,.3],c:[.75,.55,.2],g:.7});draw(BOX,{p:[0,.85,-5.3],s:[1.4,.3,.9],c:[.2,.45,.35]});}
function courtCast(t,nod,bow){sultan(xf([0,.62,-5.25]),{sit:1,armR:[-.4,0,.1],elbowR:.6,head:[.05,0,0]});
 for(let i=0;i<4;i++){const sd=i%2?1:-1;const z=-3.5+Math.floor(i/2)*1.6;cairene(xf([sd*2.2,0,z],[0,-sd*1.2,0]),i,{armR:i==0?[-1.0-.3*Math.sin(t*4),0,.3]:undefined,elbowR:i==0?.3:undefined});}
 for(let i=0;i<3;i++)malian(xf([(i==1?2.2:-2.2)-(i==2?.9:0),0,2.0+(i%2)*.4],[0,Math.PI,0]),i+2,{});}
function sCourt(t){const k=ease(ss(0,4,t));const E=[lerp(1.9,1.2,k),lerp(2.7,2.3,k),lerp(5.6,4.4,k)],TG=[0,1.3,-3.2];env(IN({eye:E,tgt:TG,fov:44,plP:[0,5,0],plR:14,shadow:{c:[0,0,-2],r:8}}));court();courtCast(t);
 musaG(xf([0,0,.6],[0,Math.PI,0]),{});}
function sRefuse(t){const sh=t<1.1;const lt=sh?t:t-1.1;
 if(sh){const E=[1.4,1.85,-1.4],TG=[0,1.62,.6];env(IN({eye:E,tgt:TG,fov:34,plP:[0,4,-1],plR:12,shadow:{c:[0,0,0],r:4},dof:[2.4,1.5]}));court();courtCast(t);
  musaG(xf([0,0,.6],[0,Math.PI,0]),{head:[0,Math.sin(lt*11)*.35*ss(0,.15,lt)*(1-ss(.9,1.1,lt)),0]});return;}
 const k=ease(ss(0,3,lt));const E=[lerp(-3.0,-2.5,k),lerp(2.0,1.8,k),lerp(-1.4,-.8,k)],TG=[0,1.05,.6];env(IN({eye:E,tgt:TG,fov:44,plP:[0,5,1],plR:12,shadow:{c:[0,0,0],r:5},bloom:1}));court();courtCast(t);
 const b=ease(ss(.5,1.6,lt));musaG(xf([0,0,.6],[0,Math.PI,0]),{lean:b*.85,head:[b*.3-(1-b)*.25,0,0],armL:[-.3-b*1.0,0,-.2],elbowL:.3,armR:[-.3-b*1.0,0,.2],elbowR:.3});
 // shaft of light from above
 const a=ss(0,.8,lt);draw(CONE,{p:[0,6,.6],r:[0,0,0],s:[1.2,6,1.2],c:[1,.85,.5],u:1,a:.18*a,noShadow:1,noInk:1});}
// 9–10. giving gold away
function sGive(t){const k=ease(ss(0,3.4,t));const E=[lerp(-3.6,-2.6,k),lerp(2.2,1.9,k),lerp(4.2,3.4,k)],TG=[0,1.2,0];env(DS({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:7}}));cairoCity();
 musaG(xf([-.7,0,0],[0,1.3,0]),{armR:[-1.25,0,.1],elbowR:.25});
 for(let i=0;i<3;i++){const P=xf([.8+i*.9,0,-.4-i*.8],[0,-1.6+i*.2,0]);cairene(P,i,{armR:[-1.0*ss(.3+i*.9,.8+i*.9,t),0,.2],elbowR:.5,armL:[-1.0*ss(.3+i*.9,.8+i*.9,t),0,-.2],elbowL:.5});
  const s=ss(.2+i*.9,.9+i*.9,t);if(s>0){const a=[-.1,1.25,.05],b=[.8+i*.9-.45,1.15,-.4-i*.8];const p=[lerp(a[0],b[0],s),lerp(a[1],b[1],s)+Math.sin(s*Math.PI)*.4,lerp(a[2],b[2],s)];goldBag(xf(p),.9,1);}}
 for(let i=0;i<14;i++){const ph=(t*.8+i/14)%1;spark([.2+Math.sin(i*1.3)*1.2,1.0+ph*1.5,Math.cos(i*2.1)*.6],.03,1-ph);}}
function sMarket(t){const sh=t<1.4?0:1;const lt=sh?t-1.4:t;
 if(!sh){const E=[lerp(3.4,2.8,lt/1.4),2.0,5.8],TG=[0,1.1,-.3];env(DS({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:6}}));cairoCity();stall(xf([.6,0,-.8]),[.3,.45,.7]);stall(xf([-2.0,0,-1.2],[0,.3,0]),[.85,.3,.22]);
  cairene(xf([.6,0,-1.6]),3,{armR:[-1.1,0,.2],elbowR:.4});musaG(xf([.2,0,1.0],[0,Math.PI-.2,0]),{armR:[-1.2,0,.1],elbowR:.2});
  const r=rnd(4);for(let i=0;i<10;i++){const d=(lt*1.4+i*.1)%1;coin([lerp(.1,.6,d)+(r()-.5)*.3,lerp(1.3,.95,d)+Math.sin(d*3.14)*.3,lerp(.7,-.6,d)],[d*6,i,0],GOLDC,1);}return;}
 const k=ease(ss(0,2.3,lt));const E=[lerp(-1,1,k),lerp(7,6,k),lerp(11,9,k)],TG=[0,.8,-1];env(DS({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,-1],r:12}}));cairoCity();
 for(let i=0;i<3;i++)stall(xf([-5+i*5,0,-3.5]),[[.3,.45,.7],[.85,.3,.22],[.25,.55,.4]][i]);
 musaG(xf([0,0,0],[0,Math.PI,0]),{armR:[-2.3,0,.4],elbowR:.2,armL:[-2.3,0,-.4],elbowL:.2});
 for(let i=0;i<14;i++){const a=i/14*6.283,R=2.4+(i%3)*.8;cairene(xf([Math.sin(a)*R,0,Math.cos(a)*R*.7-.4],[0,a+Math.PI,0]),i,{armR:[-1.6,0,.2],elbowR:.3});}
 const r=rnd(8);for(let i=0;i<40;i++){const d=((lt*.9+r())%1);const a=r()*6.28,R=r()*3.2;draw(CYL,{p:[Math.sin(a)*R*d,2.4+2.4*d-6*d*d,Math.cos(a)*R*d],r:[d*8,i,0],s:[.06,.012,.06],c:GOLDC,gold:1,g:.85,noInk:1,noShadow:1});}}
// 11. the catch: more gold = each piece worth less
function sCatch(t){const k=ease(ss(0,4.2,t));const E=[lerp(.8,.2,k),lerp(2.3,2.5,k),lerp(3.4,3.8,k)],TG=[0,1.1,-.3];env(IN({eye:E,tgt:TG,fov:44,plP:[.5,3,1.5],plR:8,shadow:{c:[0,0,0],r:3}}));
 draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.6,.48,.34],pat:2,patS:1.4});draw(BOX,{p:[0,2.5,-2.5],s:[12,5,.2],c:[.85,.76,.6],pat:6});
 draw(BOX,{p:[0,.4,0],s:[2.6,.8,1.3],c:[.42,.28,.16],pat:2,patS:2});
 const n=Math.floor(lerp(1,90,Math.pow(ss(.6,3.6,t),1.6)));const glow=lerp(1,.15,ss(1.8,3.8,t));const r=rnd(12);
 for(let i=0;i<n;i++){const a=r()*6.28,R=Math.sqrt(i/90)*1.0;const y=.82+Math.max(0,.25-R*.25)*Math.min(1,i/40);nugget(xf([Math.cos(a)*R*1.1,y,Math.sin(a)*R*.5],[0,r()*6,0]),1.1,i==0?1:glow*.6);}
 cairene(xf([0,0,-1.1]),2,{worry:1,armR:[-.9,0,.4],elbowR:1.2,head:[.25,0,0]});}
// 12. the balance scale: 1 mithqal of gold vs silver coins
function scaleRig(P,tilt,nS,gg){draw(BOX,{P,p:[0,.04,0],s:[.9,.08,.6],c:[.45,.3,.18],pat:2,patS:3});draw(CYL,{P,p:[0,.08,0],s:[.06,1.5,.06],c:[.8,.62,.25],g:.8});draw(SPH,{P,p:[0,1.6,0],s:[.09,.09,.09],c:[.85,.66,.28],g:.8});
 const B=cxf(P,xf([0,1.6,0],[0,0,tilt]));draw(BOX,{P:B,p:[0,0,0],s:[1.8,.05,.05],c:[.85,.66,.28],g:.8});
 for(const sd of[-1,1]){const tip=[sd*.88,0,0];const wp=[P.M[12]+Math.cos(tilt)*sd*.88,P.M[13]+1.6+Math.sin(tilt)*sd*.88,P.M[14]];const pan=[wp[0],wp[1]-.7,wp[2]];
  for(const[dx,dz]of[[.18,0],[-.09,.15],[-.09,-.15]])lineC(xf([0,0,0]),[pan[0]+dx,pan[1]+.02,pan[2]+dz],wp,.006,[.4,.4,.4]);
  draw(CYL,{p:pan,s:[.24,.03,.24],c:[.82,.64,.28],g:.8});
  if(sd<0){coin([pan[0],pan[1]+.045,pan[2]],[0,0,0],GOLDC,gg);draw(CYL,{p:[pan[0],pan[1]+.035,pan[2]],s:[.075,.02,.075],c:GOLDC,gold:gg,g:.9,noInk:1});}
  else for(let i=0;i<nS;i++){const col=Math.floor(i/9),row=i%9;draw(CYL,{p:[pan[0]+[-.1,.1,0][col],pan[1]+.04+row*.026,pan[2]+[.05,.05,-.11][col]],s:[.065,.012,.065],c:SILV,g:.9,noInk:1});}}}
function sScale(t){const sh=t<4.1?0:1;const lt=sh?t-4.1:t;
 const nS=t<1.2?0:(t<5.2?Math.min(25,Math.floor(ss(1.2,4.6,t)*25+.001)):Math.max(22,25-Math.floor(ss(6.2,6.9,t)*3+.001)));
 const tilt=t<1.2?-.18:(nS>=25?0:(nS>22?0:(t>6.2?-.06*ss(6.3,6.9,t):-.18*(1-nS/25))));
 const tl=(t>6.2&&t<9)?-.06*ss(6.3,6.9,t):tilt;
 const k=ease(ss(0,4,lt));const E=sh?[lerp(2.0,1.6,k),lerp(2.0,1.9,k),lerp(3.2,2.8,k)]:[lerp(-1.2,-.6,k),lerp(2.2,2.0,k),lerp(4.4,3.8,k)],TG=sh?[.5,1.65,0]:[0,1.7,0];env(IN({eye:E,tgt:TG,fov:44,plP:[.5,3,1.5],plR:8,shadow:{c:[0,0,0],r:3}}));
 draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.6,.48,.34],pat:2,patS:1.4});draw(BOX,{p:[0,2.5,-2.0],s:[12,5,.2],c:[.85,.76,.6],pat:6});draw(BOX,{p:[0,.37,0],s:[2.8,.74,1.2],c:[.42,.28,.16],pat:2,patS:2});
 scaleRig(xf([0,.74,0]),tl,nS,1);
 // removed coins slide away to the side
 if(t>6.2){const s=ss(6.2,7.0,t);for(let i=0;i<3;i++)draw(CYL,{p:[lerp(.88,1.25,s),.84+.02*i,lerp(0,.35,s)],s:[.065,.012,.065],c:SILV,g:.9,noInk:1});}
 if(sh||t>1.2)camPlaque(E,TG,2.6,0,.36,.21,nS,2,'SILVER COINS');}
// 13. the historian writes, 12 years later
function sHist(t){const k=ease(ss(0,4.4,t));const E=[lerp(3.4,2.9,k),lerp(2.1,1.9,k),lerp(2.2,1.8,k)],TG=[.1,.95,.2];
 env(IN({eye:E,tgt:TG,fov:44,plP:[.5,1.6,.4],plC:[1,.78,.45],plR:5,fog:[.25,.2,.16],fogD:.03,shadow:{c:[0,0,0],r:3},bloom:1}));
 draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.5,.38,.26],pat:2,patS:1.4});draw(BOX,{p:[0,2.5,-1.6],s:[10,5,.2],c:[.78,.68,.52],pat:6});
 for(let s=0;s<4;s++)for(let b=0;b<9;b++)draw(BOX,{p:[-2.4+b*.32,.9+s*.5,-1.35],s:[.24,.38,.3],c:[[.55,.25,.18],[.3,.35,.5],[.6,.5,.3],[.25,.4,.3]][(b+s)%4]});
 for(let s=0;s<5;s++)draw(BOX,{p:[-1.1,.68+s*.5,-1.35],s:[3,.04,.4],c:[.42,.28,.16]});
 draw(BOX,{p:[.2,.38,0],s:[1.4,.76,.8],c:[.42,.28,.16],pat:2,patS:2});draw(BOX,{p:[.25,.77,.05],r:[0,.15,0],s:[.5,.01,.36],c:[.95,.9,.78],noInk:1});
 draw(BOX,{p:[.25,.21,1.0],s:[.5,.42,.45],c:[.4,.26,.15],pat:2,patS:3});const wr=Math.sin(t*9)*.05;cairene(xf([.25,-.5,1.0],[0,Math.PI,0]),1,{sit:1,armR:[-.9+wr,0,.15],elbowR:.9,armL:[-.8,0,-.2],elbowL:1.0,head:[.35,0,0]});
 lineC(xf([0,0,0]),[.12,.78,.2],[.02,.92,.3],.008,[.95,.95,.9]);
 draw(CYL,{p:[.75,.77,-.1],s:[.07,.12,.07],c:[.75,.55,.2],g:.7});draw(SPH,{p:[.75,.95,-.1],s:[.03,.06,.03],c:[1,.8,.4],u:1,noInk:1});
 // writing appears: lines on the page
 const n=Math.floor(ss(.5,4,t)*6);for(let i=0;i<n;i++)draw(BOX,{p:[.25+(-.12+i*.0)*0,.776,-.05+i*.045],r:[0,.15,0],s:[.36,.002,.008],c:[.2,.15,.1],noInk:1});}
// 14. the 1375 map with an African king holding gold
const ATL=document.createElement('canvas');ATL.width=1024;ATL.height=1024;let ATLD=0;
function drawAtlas(){if(ATLD)return;ATLD=1;const g=ATL.getContext('2d');const gr=g.createRadialGradient(512,512,100,512,512,720);gr.addColorStop(0,'#f3e4bf');gr.addColorStop(1,'#c9a86a');g.fillStyle=gr;g.fillRect(0,0,1024,1024);
 const L0=-20,L1=40,A0=0,A1=52;const X=x=>(x-L0)/(L1-L0)*1024,Y=y=>(A1-y)/(A1-A0)*1024;
 g.strokeStyle='rgba(120,70,30,.25)';g.lineWidth=2;for(let i=0;i<16;i++){const a=i/16*6.283;g.beginPath();g.moveTo(512,600);g.lineTo(512+Math.cos(a)*900,600+Math.sin(a)*900);g.stroke();}
 g.fillStyle='rgba(222,196,140,.95)';g.strokeStyle='#7a4a1e';g.lineWidth=4;LAND.forEach(poly=>{g.beginPath();poly.forEach(([x,y],i)=>{i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y));});g.closePath();g.fill();g.stroke();});
 g.fillStyle='rgba(60,110,150,.25)';
 // our own simple seated-king icon in West Africa
 const kx=X(-4),ky=Y(14);g.save();g.translate(kx,ky);g.fillStyle='#7a2a1a';g.fillRect(-40,-10,80,70);g.fillStyle='#3a2a20';g.beginPath();g.arc(0,-34,22,0,6.283);g.fill();
 g.fillStyle='#e0a820';g.beginPath();g.moveTo(-22,-52);g.lineTo(-22,-68);g.lineTo(-11,-58);g.lineTo(0,-72);g.lineTo(11,-58);g.lineTo(22,-68);g.lineTo(22,-52);g.closePath();g.fill();
 g.strokeStyle='#3a2a20';g.lineWidth=9;g.beginPath();g.moveTo(30,0);g.lineTo(62,-20);g.stroke();g.fillStyle='#ffc93a';g.beginPath();g.arc(70,-26,15,0,6.283);g.fill();g.strokeStyle='#8a5a08';g.lineWidth=3;g.stroke();
 g.strokeStyle='#3a2a20';g.lineWidth=7;g.beginPath();g.moveTo(-30,0);g.lineTo(-48,-50);g.stroke();g.fillStyle='#e0a820';g.beginPath();g.arc(-48,-56,7,0,6.283);g.fill();g.restore();
 g.font='italic 700 30px Cinzel';g.fillStyle='#5a3010';g.textAlign='center';g.fillText('REX MELLI',kx,ky+100);
 g.font='700 36px Cinzel';g.fillText('1375',880,960);}
function sAtlas(t){drawAtlas();useTex('atlas',ATL);const sh=t<2.6?0:1;const lt=sh?t-2.6:t;
 const kxz=[(-4-(-20))/60*3-1.5,((52-14)/52)*3-1.5];
 if(!sh){const k=ease(ss(0,2.6,lt));const E=[lerp(-.6,-.3,k),lerp(3.6,3.0,k),lerp(2.6,2.0,k)],TG=[0,.8,-.1];env(IN({eye:E,tgt:TG,fov:44,plP:[.8,2.2,1],plC:[1,.8,.5],plR:6,shadow:{c:[0,0,0],r:3}}));}
 else{const k=ease(ss(0,3.4,lt));const E=[kxz[0]+lerp(.3,.1,k),lerp(2.3,1.7,k),kxz[1]+lerp(1.5,.9,k)],TG=[kxz[0]+.05,.8,kxz[1]];env(IN({eye:E,tgt:TG,fov:40,plP:[.8,2.2,1],plC:[1,.8,.5],plR:6,shadow:{c:[0,0,0],r:3}}));}
 draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.5,.38,.26],pat:2,patS:1.4});draw(BOX,{p:[0,.38,0],s:[3.6,.76,3.6],c:[.4,.26,.15],pat:2,patS:2});
 const un=ease(ss(0,1.6,t));draw(QUAD,{p:[0,.775,0],r:[-Math.PI/2,0,0],s:[3*Math.max(.05,un),3,1],c:[.78,.74,.66],tex:3,u:1});
 draw(CYL,{p:[1.5*Math.max(.05,un),.82,0],r:[Math.PI/2,0,0],s:[.06,1.55,.06],c:[.85,.75,.55]});draw(CYL,{p:[-1.5*Math.max(.05,un),.82,0],r:[Math.PI/2,0,0],s:[.06,1.55,.06],c:[.85,.75,.55]});
 draw(CYL,{p:[1.4,.77,1.2],s:[.08,.25,.08],c:[.95,.92,.82]});draw(SPH,{p:[1.4,1.08,1.2],s:[.03,.06,.03],c:[1,.8,.4],u:1,noInk:1});
 if(sh){const g=.5+.5*Math.sin(t*4);draw(SPH,{p:[kxz[0]+.13,.78,kxz[1]-.05],s:[.05,.01,.05],c:GOLDC,gold:1,u:1,a:.6*g,noInk:1,noShadow:1});}}
// 15. ending: the king on a dune at sunset, gold dust blowing away
function sEnd(t){const k=ease(ss(0,3.8,t));const E=[lerp(-3,-2.3,k),lerp(1.5,1.7,k)+duneHF(0,5),lerp(4.4,3.4,k)],TG=[0,1.6+duneHF(0,0),0];
 env(Object.assign({},DES,{sky:[.95,.7,.5],fog:[.98,.72,.48],skyTop:[.35,.4,.75],sunC:[1,.72,.45],sunD:[.6,.25,-.6],clouds:.3,cloudC:[1,.75,.55],eye:E,tgt:TG,fov:44,bloom:1,shadow:{c:[0,0,0],r:8}}));desert();
 musaG(xf([0,duneHF(0,0),0],[0,-.5,0]),{});camel(xf([2.6,duneHF(2.6,-2.8),-2.8],[0,-1.4,0]),{load:false});
 const r=rnd(5);for(let i=0;i<60;i++){const d=(t*.35+r())%1;spark([d*6-.2+r()*.5,duneHF(0,0)+.8+r()*1.2+d*1.4,(r()-.5)*1.5-d*2],.025,(1-d)*.9);}}
// 16. archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 const P=xf([0,.93,1.2],[0,.5+t*.2,0],1.0);for(let i=0;i<7;i++)nugget(cxf(P,xf([Math.sin(i*2)*.18,.04+(i>4?.06:0),Math.cos(i*2.7)*.14])),1.2,.7);}
// ---------- timeline ----------
const S=[[0,3.3,sGlobe],[3.3,5.8,sGate],[5.8,10.95,sPlinth],[10.95,15.4,sMine],[15.4,21.25,sMap],[21.25,26.35,sCaravan],[26.35,30.5,sCourt],[30.5,34.75,sRefuse],[34.75,38.3,sGive],[38.3,42.0,sMarket],[42.0,46.4,sCatch],[46.4,54.6,sScale],[54.6,59.2,sHist],[59.2,65.35,sAtlas],[65.35,69.1,sEnd],[69.1,77.2,sArchive]];
const END=77.2;
const RIB=[[3.4,.24,'1324'],[54.7,.36,'c. 1336'],[59.3,.75,'1375']];
function overlays(T,fn,lt){
 badge('CAIRO','AD 1324',LON,LAT,T,ss(3.0,3.6,T)*(1-ss(68.8,69.1,T)));
 ribbon(T,RIB,['1300','1400'],ss(3.2,3.6,T)*(1-ss(68.8,69.1,T)));
 if(fn===sGlobe)bigText([['1324',120,GOLD]],.3,3.25,T,560);
 seal(1,'THE KING',5.85,T);seal(2,'THE JOURNEY',15.45,T);seal(3,'THE GIFTS',34.8,T);seal(4,'THE CRASH',42.05,T);
 if(fn===sGate)tag('A KING ARRIVES IN CAIRO',W/2,420,3.5,5.7,T,{size:38});
 if(fn===sPlinth)museum('MANSA MUSA','King of the Mali Empire','RULED c. 1312–1337',W/2+40,1060,7.2,10.8,T,'l');
 if(fn===sMine)tag('MALI: RIVERS FULL OF GOLD',W/2,420,11.4,15.3,T,{size:34});
 if(fn===sMap){tag('MALI → CAIRO → MECCA',W/2,420,16.3,21.1,T,{size:36});}
 if(fn===sCaravan)tag('ACROSS THE SAHARA',W/2,420,21.6,26.2,T,{size:38});
 if(fn===sCourt){museum('THE SULTAN','Ruler of Egypt','AL-NASIR MUHAMMAD',W/2,1000,26.8,29.4,T,'l');}
 if(fn===sRefuse){if(lt<1.1)tag('HE REFUSES',W/2,420,30.6,31.55,T,{size:40});else tag('HE BOWS ONLY TO GOD',W/2,420,31.8,34.6,T,{size:38});}
 if(fn===sGive)tag('GOLD FOR OFFICIALS',W/2,420,35.6,38.2,T,{size:38});
 if(fn===sMarket){if(lt<1.4)tag('GOLD FOR MERCHANTS',W/2,420,38.4,39.6,T,{size:38});else tag('GOLD FOR EVERYONE',W/2,420,39.8,41.9,T,{size:38});}
 if(fn===sCatch){tag('MORE GOLD IN TOWN...',W/2,420,43.3,44.9,T,{size:38});tag('...EACH PIECE WORTH LESS',W/2,420,45.0,46.3,T,{size:36});}
 if(fn===sScale){tag('1 MITHQAL OF GOLD (≈4 g)',W/2,420,47.0,50.4,T,{size:34,f:MF});if(T>51.8)tag('AFTER: ONLY 22 OR LESS',W/2,420,51.9,54.5,T,{size:36});}
 if(fn===sHist)museum('AL-UMARI','Historian in Cairo','1300–1349',W/2+60,1000,55.2,58.9,T,'r');
 if(fn===sAtlas){tag('CATALAN ATLAS, 1375',W/2,420,59.6,61.7,T,{size:36});if(lt>2.6)tag('"KING OF MALI" HOLDING GOLD',W/2,420,62.0,65.2,T,{size:30,f:MF});}
 if(fn===sArchive){archiveCard([['A MOSQUE STILL STANDING'],'On his way home, Musa brought back','scholars and an architect. The mud','mosque he ordered in Timbuktu,','around 1327, still stands today.'],69.4,T);outro(74.8,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;flFree();cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
