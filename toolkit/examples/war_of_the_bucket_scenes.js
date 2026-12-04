// ===== THE WAR OF THE BUCKET (Modena vs Bologna, 1325) — HistoryWithinSeconds =====
const SEAL_Y=640;
const SUBS=window.SUBS_DATA;
const LON=11.1,LAT=44.55;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1]},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
tree=function(P,k,c,type){k=k||1;type=type||'broad';const v=Math.abs(Math.round((P.M[12]*7.3+P.M[14]*3.1)))%3;const tc=c||(type==='pine'?[.2,.42,.24]:[.36,.55,.24]);
 const key=type+v;const def=treeDef(type,v*3+1);
 const tm=propMesh('trunk'+key,trunkSDF(def),[-2,-.06,-2],[2,def.trunkH+1.8,2],.035);draw(tm,{P,s:[k,k,k],c:[.4,.28,.17],pat:2,patS:7});
 const cm=propMesh('can'+key,canopySDF(def,v*1.7),type==='pine'?[-1.5,.8,-1.5]:[-2.4,1.0,-2.4],type==='pine'?[1.5,4.6,1.5]:[2.4,4.0,2.4],.05);draw(cm,{P,s:[k,k,k],c:tc});};
// ---------- palettes ----------
const MOD_A=[.95,.76,.2],MOD_B=[.16,.3,.66];   // Modena: gold field, blue cross
const BOL_A=[.96,.95,.92],BOL_B=[.78,.14,.12];  // Bologna: white field, red cross
const METAL=[.62,.64,.68],MAIL=[.5,.52,.56];
// ---------- environments ----------
const DAY={sky:[.82,.85,.9],gnd:[.52,.48,.4],sunC:[.9,.82,.68],sunD:[-.45,.75,.5],fog:[.84,.86,.9],fogD:.004,skyTop:[.3,.52,.88],clouds:.45,toon:.15};
const D=o=>Object.assign({},DAY,o);
const SUNSET={sky:[.98,.78,.6],gnd:[.5,.42,.36],sunC:[1,.78,.52],sunD:[-.8,.32,.35],fog:[.95,.74,.6],fogD:.006,skyTop:[.38,.42,.75],clouds:.5,cloudC:[1,.75,.6],toon:.15};
const SS=o=>Object.assign({},SUNSET,o);
const DUSK={sky:[.62,.62,.82],gnd:[.42,.4,.46],sunC:[.82,.74,.8],sunD:[-.6,.5,.4],fog:[.5,.52,.7],fogD:.006,skyTop:[.18,.22,.48],clouds:.35,cloudC:[.7,.62,.8],toon:.15};
const DK=o=>Object.assign({},DUSK,o);
const LEG=o=>Object.assign({sky:[.95,.88,.76],gnd:[.55,.5,.42],sunC:[1,.94,.84],sunD:[-.35,.72,.6],fog:[.9,.84,.74],fogD:.005,skyTop:[.5,.56,.74],clouds:.35,cloudC:[.95,.88,.78],toon:.15,desat:.5},o);
const IN=o=>Object.assign({noSky:1,sky:[.95,.88,.78],gnd:[.5,.44,.36],sunC:[.78,.72,.64],sunD:[-.3,.85,.4],fog:[.5,.46,.4],fogD:.01,plC:[1,.88,.66],plR:10,toon:.12},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
// ---------- terrain ----------
let GK='';
const flatHF=()=>0;
function plainHF(x,z){return .35*Math.sin(x*.07+1)+.3*Math.cos(z*.06)+ss(40,110,-z)*14*(.6+.4*Math.sin(x*.03));}
function hillHF(x,z){const r2=x*x+z*z;return 9*Math.exp(-r2/260)+.3*Math.sin(x*.08)+ss(50,120,-z)*10;}
function ground(key,hf,c,box){if(GK!==key){setGrid(box[0],box[1],box[2],box[3],hf);GK=key;}draw(GRID,{c:c||[.5,.6,.3],pat:1,patS:1.1});}
// ---------- props ----------
function bucketSDF(){return(x,y,z)=>{const r=Math.hypot(x,z);const R=.15+.05*clamp(y/.34,0,1);const q=r-R;
 const wall=Math.max(Math.abs(q)-.014,-y,y-.34);const bot=Math.max(q,Math.abs(y-.012)-.012);return Math.min(wall,bot);};}
function bucket(P,o){o=o||{};const g=o.gold||0;const m=propMesh('bucket',bucketSDF(),[-.24,-.03,-.24],[.24,.38,.24],.012);
 draw(m,{P,c:[.62,.42,.22],pat:2,patS:9,gold:g});
 for(const[y,R]of[[.05,.158],[.27,.193]])draw(TUBE,{P,p:[0,y,0],s:[R,.035,R],c:[.22,.2,.2],g:.5,gold:g*.5});
 // inside darkness + handle (rope arc)
 draw(CYL,{P,p:[0,.3,0],s:[.18,.005,.18],c:[.2,.13,.07],noInk:1});
 const hr=o.handleUp===undefined?1:o.handleUp;for(let i=0;i<10;i++){const a0=i/10*Math.PI,a1=(i+1)/10*Math.PI;const f=a=>[Math.cos(a)*.2,.33+Math.sin(a)*.17*hr,0];lineC(P,f(a0),f(a1),.011,[.45,.36,.22],{noInk:1,gold:g*.6});}}
function well(P,o){o=o||{};draw(CYL,{P,p:[0,0,0],s:[.75,.85,.75],c:[.78,.74,.66],pat:6,patS:3});draw(TUBE,{P,p:[0,.85,0],s:[.8,.08,.8],c:[.7,.66,.6]});draw(CYL,{P,p:[0,.8,0],s:[.62,.02,.62],c:[.06,.08,.1],noInk:1});
 for(const sd of[-1,1])draw(BOX,{P,p:[sd*.72,1.4,0],s:[.1,1.3,.1],c:[.42,.28,.16],pat:2,patS:5});draw(CYL,{P,p:[0,2.0,0],r:[0,0,Math.PI/2],s:[.07,1.5,.07],c:[.45,.3,.18]});
 draw(BOX,{P,p:[0,2.15,0],r:[0,0,0],s:[1.7,.06,.5],c:[.5,.34,.2],pat:2});
 if(o.rope!==false)lineC(P,[0,2.0,0],[0,o.ropeY||1.45,0],.012,[.55,.45,.3],{noInk:1});
 if(o.bucket!==false)bucket(cxf(P,xf([0,(o.ropeY||1.45)-.5,0])),{gold:o.gold||0});}
function crossFlag(x,y,A,B){return(Math.abs(x-.5)<.12||Math.abs(y-.5)<.12)?B:A;}
// waving flag on a pole: P at pole base, faction 'M' or 'B'
function banner(P,fac,t,o){o=o||{};const h=o.h||3.2,w=o.w||1.1,fh=o.fh||.75;const A=fac==='M'?MOD_A:BOL_A,B=fac==='M'?MOD_B:BOL_B;
 lineC(P,[0,0,0],[0,h,0],.03,[.42,.3,.18]);draw(SPH,{P,p:[0,h+.03,0],s:[.05,.05,.05],c:[.85,.68,.25],g:.8});
 const NX=8,NY=5;for(let i=0;i<NX;i++)for(let j=0;j<NY;j++){const u=(i+.5)/NX,v=(j+.5)/NY;const wz=Math.sin(t*5+u*5+(o.ph||0))*.09*u;
  draw(BOX,{P,p:[.04+u*w,h-.06-v*fh,wz],r:[0,Math.cos(t*5+u*5)*.25*u,0],s:[w/NX+.005,fh/NY+.005,.02],c:crossFlag(u,v,A,B),noInk:1,gold:o.gold||0});}}
// ---------- people ----------
function helmet(HT,o){o=o||{};const g=o.gold||0;draw(SPH,{P:HT,p:[0,.055,-.005],s:[.122,.1,.128],c:METAL,g:.7,gold:g});draw(CYL,{P:HT,p:[0,.02,-.005],s:[.126,.014,.132],c:[.45,.46,.5],g:.6,noInk:1});
 if(o.nasal!==false)draw(BOX,{P:HT,p:[0,-.02,.125],s:[.016,.075,.012],c:METAL,g:.7,noInk:1});}
function kettle(HT,c){draw(SPH,{P:HT,p:[0,.06,0],s:[.115,.085,.12],c:c||[.5,.5,.52],g:.5});draw(CYL,{P:HT,p:[0,.04,0],s:[.19,.012,.19],c:c||[.5,.5,.52],g:.5});}
const SHT={};function shieldTex(fac){if(SHT[fac])return SHT[fac];const A=fac==='M'?'#f2c233':'#f4f2ec',B=fac==='M'?'#2a4ea8':'#c42420';
 SHT[fac]=mkCanvas(128,160,(g,w,h)=>{g.fillStyle=A;g.fillRect(0,0,w,h);g.fillStyle=B;g.fillRect(w/2-14,0,28,h);g.fillRect(0,h*.4-14,w,28);g.strokeStyle='#3a2a18';g.lineWidth=10;g.strokeRect(0,0,w,h);});return SHT[fac];}
function shield(P,fac,o){o=o||{};useTex('sh'+fac,shieldTex(fac));draw(BOX,{P,s:[.44,.56,.04],c:[.4,.28,.16],gold:o.gold});draw(QUAD,{P,p:[0,0,.022],s:[.42,.54,1],c:[1,1,1],tex:3,u:1,noInk:1,gold:o.gold});}
// pro: Modena professional soldier.  militia: Bolognese citizen soldier.
function soldier(P,i,fac,kind,o){o=o||{};const pro=kind==='pro';const A=fac==='M'?MOD_A:BOL_A,B=fac==='M'?MOD_B:BOL_B;
 const tun=pro?(i%2?mix3(B,[0,0,0],.1):mix3(A,[.4,.3,.1],.15)):[[.55,.4,.26],[.42,.36,.3],[.6,.5,.36],[.35,.38,.3],[.5,.3,.22]][i%5];
 const BN=person(P,Object.assign({coat:tun,shirt:pro?MAIL:[.85,.8,.68],sleeve:pro?MAIL:undefined,pants:pro?[.3,.3,.32]:[.4,.33,.25],shoes:[.25,.17,.1],belt:[.25,.17,.1],
  jacket:false,noVneck:1,longcoat:pro?1:0,hair:HAIRS[i%4],skin:SKINS[i%5==3?1:0],moustache:i%3==0,beard:pro&&i%4==1,seed:i*3+(fac==='M'?7:2)},o));
 const HT=cxf(boneXF(Object.assign({},P),BN,3),xf([0,1.615,0]));
 if(pro||o.helm)helmet(HT,{gold:o.gold});else if(i%3==0)kettle(HT,[.48,.46,.44]);else if(i%3==1)draw(SPH,{P:HT,p:[0,.05,-.01],s:[.112,.07,.118],c:[.55,.25,.2]});
 if(o.noArms)return BN;
 if(o.shield!==false&&(pro||i%2==0)){const SP=cxf(boneXF(Object.assign({},P),BN,5),xf([-.27,1.1,.16],[0,-.25,0]));shield(SP,fac,{gold:o.gold});}
 if(o.spear!==false){const wpn=pro?0:i%3;const sP=cxf(boneXF(Object.assign({},P),BN,8),xf([0,0,0]));
  if(wpn==1){lineC(P,[.32,.15,.18],[.32,2.0,.3],.02,[.48,.34,.2]);for(const dx of[-.05,0,.05])lineC(P,[.32+dx,1.95,.3],[.32+dx,2.25,.31],.008,[.4,.4,.42],{noInk:1});}
  else{lineC(P,[.32,.1,.18],[.32,o.spearH||2.6,.28],.02,[.48,.34,.2]);draw(CONE,{P,p:[.32,o.spearH||2.6,.28],s:[.04,.2,.04],c:METAL,g:.8});}}
 return BN;}
// cheap distant figure (for huge armies)
function farFig(P,c,t,ph,run){const b=run?Math.abs(Math.sin(t*6.2+ph))*.04:0;const sw=run?Math.sin(t*6.2+ph)*.25:0;
 for(const sd of[-1,1])lineC(P,[sd*.1,.85+b,0],[sd*.1,.02,sw*sd],.065,[.32,.28,.24]);
 draw(SPH,{P,p:[0,1.2+b,0],s:[.22,.4,.16],c});draw(SPH,{P,p:[0,1.62+b,0],s:[.1,.12,.1],c:[.9,.72,.58],noInk:1});draw(SPH,{P,p:[0,1.69+b,0],s:[.115,.08,.12],c:METAL,g:.6});
 for(const sd of[-1,1])lineC(P,[sd*.21,1.45+b,0],[sd*.25,.95+b,.08],.05,c,{noInk:1});
 lineC(P,[.25,.4+b,.1],[.25,2.5+b,.15],.018,[.45,.32,.2],{noInk:1});draw(CONE,{P,p:[.25,2.5+b,.15],s:[.035,.15,.035],c:METAL,g:.8,noInk:1});}
// ---------- horse ----------
function horseSDF(){return(x,y,z)=>{let d=SD.ell(x,y,z,[0,1.32,0],[.3,.34,.72]);d=SD.smin(d,SD.ell(x,y,z,[0,1.36,.5],[.28,.34,.3]),.14);d=SD.smin(d,SD.ell(x,y,z,[0,1.38,-.5],[.3,.33,.32]),.14);
 d=SD.smin(d,SD.rc(x,y,z,[0,1.5,.62],[0,2.02,.95],.2,.12),.12);d=SD.smin(d,SD.rc(x,y,z,[0,2.06,.98],[0,1.78,1.36],.12,.075),.06);
 for(const sd of[-1,1])d=SD.smin(d,SD.ell(x,y,z,[sd*.06,2.2,.96],[.03,.08,.03]),.02);return d;};}
function horse(P,o){o=o||{};const c=o.c||[.42,.27,.16],t=o.t||0,g=o.gallop||0,w=o.walk||0,ph=o.phase||0;
 const bob=g*.07*Math.sin(ph*2)+w*.02*Math.sin(ph*2);const H=cxf(P,xf([0,bob,0],[g*.05*Math.sin(ph),0,0]));
 draw(propMesh('horseB',horseSDF(),[-.45,.85,-.95],[.45,2.35,1.5],.028),{P:H,c,gold:o.gold});
 // eyes / muzzle
 for(const sd of[-1,1])draw(SPH,{P:H,p:[sd*.1,1.98,1.13],s:[.025,.025,.02],c:[.05,.04,.04],noInk:1});draw(SPH,{P:H,p:[0,1.74,1.38],s:[.08,.06,.06],c:mix3(c,[0,0,0],.35),noInk:1});
 // mane + tail
 const mc=o.mane||[.12,.08,.06];for(let i=0;i<8;i++){const u=i/7;draw(BOX,{P:H,p:[0,2.08-u*.5+.06,.95-u*.32],r:[-.9,0,0],s:[.05,.16,.1],c:mc,noInk:1});}
 const tw=Math.sin(ph*2)*.25*(g+w)+.1*Math.sin(t*2);lineC(H,[0,1.55,-.82],[tw*.4,1.05,-1.05-g*.25],.07,mc,{noInk:1});
 // legs: [x, z, phase offset]
 const sp=g?.55:(w?.3:0),amp=g?.75:(w?.4:0);
 for(const[sx,sz,off]of[[-.15,.55,0],[.15,.55,.5],[-.15,-.55,2.6],[.15,-.55,3.1]]){const a=Math.sin(ph+off)*amp;const lift=Math.max(0,Math.cos(ph+off))*(g?.35:.18)*(amp>0?1:0);
  const hip=[sx,1.18,sz];const knee=[sx,.66+lift*.4,sz+Math.sin(a)*.32];const hoof=[sx,.06+lift*.5,knee[2]+Math.sin(a+(sz>0?.8:-.8)*(amp>0?1:0))*.3-(sz>0?0:.04)];
  lineC(H,hip,knee,.075,c);lineC(H,knee,hoof,.05,c);draw(SPH,{P:H,p:knee,s:[.06,.06,.06],c});draw(CYL,{P:H,p:hoof,s:[.065,.07,.065],c:[.12,.1,.08]});}
 // saddle + cloth in faction colours
 if(o.fac){const A=o.fac==='M'?MOD_A:BOL_A,B=o.fac==='M'?MOD_B:BOL_B;for(const sd of[-1,1])draw(BOX,{P:H,p:[sd*.31,1.38,.05],s:[.02,.42,.75],c:A,noInk:0});
  for(const sd of[-1,1])draw(BOX,{P:H,p:[sd*.322,1.38,.05],s:[.01,.42,.12],c:B,noInk:1});draw(BOX,{P:H,p:[0,1.66,.05],s:[.62,.05,.72],c:A});}
 draw(BOX,{P:H,p:[0,1.72,.02],s:[.36,.1,.42],c:[.36,.2,.1]});
 // bridle
 lineC(H,[0,1.8,1.25],[0,1.72,.6],.012,[.2,.12,.08],{noInk:1});
 return H;}
function rider(H,i,fac,o){o=o||{};const P=cxf(H,xf([0,.86,.0]),{gold:o.gold});shield(cxf(H,xf([-.36,1.5,-.25],[0,-Math.PI/2,0],.8)),fac);const BN=soldier(P,i,fac,'pro',Object.assign({ride:1,spear:false,shield:false,armR:o.armR||[-1.0,0,.2],elbowR:o.elbowR===undefined?.9:o.elbowR,armL:[-.7,0,-.1],elbowL:1.2,head:[.1,0,0]},o));
 if(o.lance){const up=o.lanceUp;lineC(H,[.32,1.55,-.5],[.32,up?3.7:2.25,up?.2:2.6],.025,[.5,.36,.2]);draw(CONE,{P:H,p:[.32,up?3.7:2.25,up?.2:2.6],r:[up?0:1.25,0,0],s:[.04,.22,.04],c:METAL,g:.8});}
 return BN;}
// ---------- city architecture ----------
const BRICK=[.76,.42,.3],BRICK2=[.7,.38,.27];
function merlons(x0,x1,y,z,d,c){for(let x=x0;x<=x1;x+=1.1)draw(BOX,{p:[x,y+.35,z],s:[.6,.7,d],c,pat:3,patS:2});}
function cityWall(o){o=o||{};const z=o.z||-8,H=o.H||7;draw(BOX,{p:[0,H/2-1,z],s:[90,H+2,1.8],c:BRICK,pat:3,patS:1.3});merlons(-44,44,H,z,1.8,BRICK2);
 // gate tower
 draw(BOX,{p:[0,H/2+1,z],s:[7,H+6,4],c:BRICK2,pat:3,patS:1.3});merlons(-3.2,3.2,H+4,z+1.6,.6,BRICK2);merlons(-3.2,3.2,H+4,z-1.6,.6,BRICK2);
 draw(BOX,{p:[0,H*.32,z+2.02],s:[3.2,H*.64,.1],c:o.open?[.12,.1,.1]:[.34,.22,.12],pat:o.open?0:2,patS:4,noInk:o.open?1:0});
 draw(CYL,{p:[0,H*.64,z+2.02],r:[Math.PI/2,0,0],s:[1.6,.1,1.6],c:o.open?[.12,.1,.1]:[.34,.22,.12],clip:[0,1,0,-H*.64],noInk:o.open?1:0});
 draw(BOX,{p:[0,H*.64,z+2.08],s:[3.8,.25,.2],c:[.85,.78,.66]});
 // flanking round towers
 for(const sx of[-16,16]){draw(CYL,{p:[sx,-1,z],s:[2.6,H+4,2.6],c:BRICK,pat:3,patS:1.3});draw(CONE,{p:[sx,H+3,z],s:[3,3,3],c:[.42,.24,.18],pat:4});}
 // famous tall towers behind
 for(const[x,zz,h]of[[-6,-24,34],[-2.5,-26,26],[9,-30,30],[-14,-32,22]]){draw(BOX,{p:[x,h/2-1,z+zz],s:[2.4,h+2,2.4],c:mix3(BRICK,[.6,.5,.45],.25),pat:3,patS:1.2});merlons(x-.8,x+.8,h,z+zz,2.4,BRICK2);}
 // roofs behind wall
 const R=rnd(9);for(let i=0;i<14;i++){const x=-38+i*5.8;if(Math.abs(x)<5)continue;draw(BOX,{p:[x,H+.6,z-4-R()*3],r:[0,0,0],s:[4.6,2.2+R()*2,4],c:[.88,.72,.55],pat:6});draw(BOX,{p:[x,H+2.3+R(),z-4.5],r:[.5,0,0],s:[4.8,.3,3.2],c:[.62,.3,.2],pat:4});}
 if(o.flags)for(const x of[-16,16])banner(xf([x,H+6,z]),'B',o.t||0,{h:2.6});}
// ---------- museum gallery ----------
function gallery(o){o=o||{};draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.5,.36,.24],pat:2,patS:1.3});draw(BOX,{p:[0,3,-4],s:[30,7,.3],c:o.wall||[.16,.22,.38],pat:6,patS:.8});
 draw(BOX,{p:[0,.06,-3.82],s:[30,.12,.08],c:[.75,.58,.3],g:.6});
 // framed pictures (abstract landscapes) on the wall
 for(const x of[-3.4,3.4]){draw(BOX,{p:[x,2.4,-3.82],s:[1.6,1.1,.06],c:[.7,.52,.22],g:.6});draw(BOX,{p:[x,2.4,-3.78],s:[1.4,.9,.02],c:[.55,.62,.5],noInk:1});draw(BOX,{p:[x,2.2,-3.76],s:[1.4,.4,.02],c:[.45,.5,.32],noInk:1});}}
function plinth(){draw(CYL,{p:[0,0,0],s:[.6,.95,.6],c:[.88,.86,.82],pat:6,patS:2});draw(CYL,{p:[0,.95,0],s:[.68,.06,.68],c:[.94,.92,.88]});draw(CYL,{p:[0,0,0],s:[.68,.08,.68],c:[.94,.92,.88]});}
// ---------- map ----------
const ML0=10.55,ML1=11.75,MA0=44.05,MA1=44.95;
function mapXZ(lon,lat){return[((lon-ML0)/(ML1-ML0)-.5)*16,((MA1-lat)/(MA1-MA0)-.5)*12];}
const MAPC=mkCanvas(1024,768,(g,w,h)=>{g.fillStyle='#ead9b4';g.fillRect(0,0,w,h);const X=lo=>(lo-ML0)/(ML1-ML0)*w,Y=la=>(MA1-la)/(MA1-MA0)*h;
 // parchment mottling
 const R=rnd(5);for(let i=0;i<400;i++){g.fillStyle=`rgba(150,110,60,${R()*.05})`;g.beginPath();g.arc(R()*w,R()*h,10+R()*40,0,6.283);g.fill();}
 // Apennine hills (south)
 g.fillStyle='rgba(140,120,80,.35)';g.beginPath();g.moveTo(0,h);for(let i=0;i<=20;i++){const x=i/20*w;g.lineTo(x,h*.62-i*8+Math.sin(i*1.7)*18);}g.lineTo(w,h);g.closePath();g.fill();
 g.strokeStyle='rgba(110,85,50,.6)';g.lineWidth=2;for(let i=0;i<26;i++){const x=20+i*39,y=h*.72-i*7+((i*37)%30);g.beginPath();g.moveTo(x-16,y+12);g.lineTo(x,y-10);g.lineTo(x+16,y+12);g.stroke();}
 // river Po (north) and Panaro / Reno
 g.strokeStyle='#6f9fbf';g.lineWidth=9;g.beginPath();g.moveTo(0,h*.12);g.bezierCurveTo(w*.3,h*.05,w*.6,h*.2,w,h*.1);g.stroke();
 g.lineWidth=4;g.beginPath();g.moveTo(X(10.98),h);g.bezierCurveTo(X(11.0),Y(44.5),X(11.05),Y(44.7),X(11.1),h*.13);g.stroke();
 g.beginPath();g.moveTo(X(11.25),h);g.bezierCurveTo(X(11.27),Y(44.46),X(11.35),Y(44.62),X(11.5),h*.11);g.stroke();
 // the road between the cities (Via Emilia)
 g.strokeStyle='rgba(120,80,40,.75)';g.lineWidth=5;g.setLineDash([14,10]);g.beginPath();g.moveTo(X(10.6),Y(44.77));g.lineTo(X(10.93),Y(44.647));g.lineTo(X(11.343),Y(44.494));g.lineTo(X(11.7),Y(44.37));g.stroke();g.setLineDash([]);
 g.strokeStyle='#7a5a2a';g.lineWidth=12;g.strokeRect(6,6,w-12,h-12);
 g.fillStyle='rgba(90,60,30,.85)';g.font='700 34px Cinzel';g.textAlign='center';g.fillText('RIVER PO',w*.5,h*.085);});
function mapTable(){draw(BOX,{p:[0,-.6,0],s:[19,1,15],c:[.42,.26,.14],pat:2,patS:1});useTex('map',MAPC);draw(QUAD,{p:[0,-.055,0],r:[-Math.PI/2,0,0],s:[16,12,1],c:[1,1,1],tex:3,u:1,noInk:1});
 draw(BOX,{p:[0,-.1,0],s:[16.2,.04,12.2],c:[.8,.7,.5]});}
// miniature walled city on the map
function miniCity(P,fac,o){o=o||{};const g=o.gold||0;const c=fac==='M'?[.9,.84,.72]:BRICK;
 for(let i=0;i<8;i++){const a=i/8*6.283;draw(BOX,{P,p:[Math.cos(a)*.75,.18,Math.sin(a)*.75],r:[0,-a,0],s:[.12,.36,.62],c,pat:3,patS:6,gold:g});draw(CYL,{P,p:[Math.cos(a+.39)*.8,0,Math.sin(a+.39)*.8],s:[.1,.5,.1],c,gold:g});}
 const R=rnd(fac==='M'?3:7);for(let i=0;i<9;i++){const x=(R()-.5)*1.0,z=(R()-.5)*1.0;draw(BOX,{P,p:[x,.15,z],s:[.22,.3,.22],c:[.92,.82,.66],gold:g});draw(BOX,{P,p:[x,.33,z],r:[0,0,.6],s:[.17,.17,.24],c:[.66,.32,.22],gold:g});}
 if(fac==='M'){draw(BOX,{P,p:[.1,.6,0],s:[.14,1.2,.14],c:[.92,.88,.8],gold:g});draw(CONE,{P,p:[.1,1.2,0],s:[.1,.4,.1],c:[.85,.8,.72],gold:g});}
 else for(const[x,z,h]of[[-.1,.05,1.5],[.12,-.05,1.15]])draw(BOX,{P,p:[x,h/2,z],s:[.12,h,.12],c:BRICK2,pat:3,patS:6,gold:g});
 banner(cxf(P,xf([.45,.1,.3],[0,0,0],.45)),fac,TIME,{h:2.6});}
function crown(P,g){for(let i=0;i<10;i++){const a=i/10*6.283;draw(BOX,{P,p:[Math.cos(a)*.3,.15,Math.sin(a)*.3],r:[0,-a,0],s:[.04,.3,.2],c:[.98,.78,.25],g:.9,gold:g});draw(CONE,{P,p:[Math.cos(a)*.3,.3,Math.sin(a)*.3],s:[.05,.16,.05],c:[.98,.78,.25],g:.9,gold:g});}
 draw(TUBE,{P,p:[0,0,0],s:[.32,.08,.32],c:[.95,.72,.2],g:.9,gold:g});for(let i=0;i<5;i++){const a=i/5*6.283;draw(SPH,{P,p:[Math.cos(a)*.325,.05,Math.sin(a)*.325],s:[.035,.035,.035],c:[.2,.4,.9],g:1,noInk:1});}}
function tiara(P,g){draw(SPH,{P,p:[0,.3,0],s:[.25,.46,.25],c:[.96,.95,.92],g:.4,gold:g});for(const y of[.06,.24,.42])draw(TUBE,{P,p:[0,y,0],s:[.27-y*.18,.05,.27-y*.18],c:[.98,.78,.25],g:.9,gold:g});
 draw(SPH,{P,p:[0,.76,0],s:[.05,.05,.05],c:[.98,.78,.25],g:.9,gold:g});
 // crossed keys in front
 for(const sd of[-1,1]){const K=cxf(P,xf([0,-.25,.35],[0,0,sd*.55]));draw(CYL,{P:K,p:[0,-.3,0],s:[.025,.6,.025],c:sd>0?[.98,.78,.25]:[.85,.86,.9],g:.9});draw(TUBE,{P:K,p:[0,.3,0],r:[Math.PI/2,0,0],s:[.08,.03,.08],c:sd>0?[.98,.78,.25]:[.85,.86,.9],g:.9});draw(BOX,{P:K,p:[.05,-.25,0],s:[.08,.1,.03],c:sd>0?[.98,.78,.25]:[.85,.86,.9],g:.9});}}
// ================= SCENES =================
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.5)*2.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
// 0. globe → northern Italy
function sGlobe(t){const k=ease(ss(0,1.6,t));env({...SPACE,eye:[0,0,lerp(6.2,3.0,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.0,ss(.7,1.3,t));stars(90,40);}
// 1. hook: the battlefield after the fight, at dusk — dropped shields and banners
function fieldDressing(t,o){const R=rnd(11);for(let i=0;i<14;i++){const x=(R()-.5)*16,z=-2-R()*14;const y=plainHF(x,z);
  if(i%3==0)shield(xf([x,y+.05,z],[-Math.PI/2+.1,R()*6,0]),i%2?'B':'M');else if(i%3==1)draw(SPH,{p:[x,y+.06,z],s:[.13,.1,.14],c:METAL,g:.7,clip:[0,1,0,-y]});
  else lineC(xf([x,y,z]),[0,.05,0],[1.6*Math.cos(i),.15,1.6*Math.sin(i)],.02,[.48,.34,.2]);}
 for(let i=0;i<3;i++){const x=-5+i*5,z=-5-i*3;const P=xf([x,plainHF(x,z),z],[0,0,.5+i*.25*(i%2?-1:1)]);banner(P,i==1?'M':'B',t+i,{h:2.6});}}
function sHook(t){const k=ease(ss(0,1.8,t));const E=[lerp(-3,-1.5,k),lerp(1.3,1.9,k),lerp(6,4.5,k)],TG=[0,.8,-6];
 env(SS({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,-6],r:12},bloom:.35}));ground('P',plainHF,[.55,.56,.3],[-80,80,-140,40]);
 fieldDressing(t);for(let i=0;i<6;i++){const x=-22+i*9,z=-24-(i%2)*6;tree(xf([x,plainHF(x,z),z]),1.3,null,i%3?'broad':'pine');}
 horse(xf([2.6,plainHF(2.6,-6),-6],[0,-1.2,0]),{t,c:[.5,.36,.24],mane:[.2,.12,.08],fac:'B'});
 shield(xf([.5,plainHF(.5,1.4)+.06,1.4],[-Math.PI/2+.2,.5,0]),'B');draw(SPH,{p:[-.6,plainHF(-.6,1.8)+.05,1.8],s:[.14,.11,.15],c:METAL,g:.7});lineC(xf([-1.6,plainHF(-1.6,0),0]),[0,.05,0],[2.6,.12,-.8],.022,[.48,.34,.2]);
 for(let i=0;i<5;i++){const x=-3+i*1.6,z=-1-i*.9;draw(SPH,{p:[x,plainHF(x,z)+.4+((t*.3+i*.2)%1)*2,z-4],s:[.6,.5,.6],c:[.75,.7,.68],a:.12,u:1,noInk:1,noShadow:1,id:0});}
 camPlaque(E,TG,4.2,.0,1.05,.42,Math.round(2000*ease(ss(.1,1.4,t))),4,'DIED IN ONE BATTLE');}
// 2. the prize: a plain wooden bucket on a museum plinth
function sPrize(t,o){o=o||{};const a=.4+t*.22;const R=lerp(2.6,1.9,ease(ss(0,3.7,t)));const E=[Math.sin(a)*R,lerp(1.6,1.45,ease(ss(0,3.7,t))),Math.cos(a)*R],TG=[0,1.15,0];
 env(IN({eye:E,tgt:TG,fov:42,sky:[.75,.75,.88],sunC:[.6,.6,.7],fog:[.1,.12,.24],plP:[0,3.4,1],plC:[1,.9,.7],plR:5,shadow:{c:[0,.6,0],r:1.5},bloom:.35,dof:[Math.hypot(...sub(E,TG)),1.2]}));
 gallery();plinth();const g=o.nogold?lerp(.9,0,ss(0,.6,t)):.9;bucket(xf([0,1.01,0],[0,t*.3,0]),{gold:g});
 draw(CONE,{p:[0,3.6,0],r:[Math.PI,0,0],s:[.9,1.6,.9],c:[1,.95,.8],u:1,a:o.nogold?.03:.08,add:1,noInk:1,noShadow:1});
 // velvet ropes
 for(const sx of[-1.3,1.3]){draw(CYL,{p:[sx,0,.9],s:[.04,.9,.04],c:[.75,.58,.3],g:.8});draw(SPH,{p:[sx,.92,.9],s:[.06,.06,.06],c:[.75,.58,.3],g:.8});}
 for(let i=0;i<10;i++){const u=i/9;draw(SPH,{p:[-1.3+u*2.6,.85-Math.sin(u*Math.PI)*.18,.9],s:[.035,.035,.035],c:[.6,.1,.12],noInk:1});}}
function sNotTrue(t){sPrize(t+2.3,{nogold:1});}
// 3. map of the two cities
function sMap(t){let E,TG;const m=mapXZ(10.93,44.647),b=mapXZ(11.343,44.494);
 if(t<2.5){const k=ease(ss(0,2.5,t));E=[lerp(0,1,k),lerp(20,14,k),lerp(4,7,k)];TG=[(m[0]+b[0])/2*k,0,(m[1]+b[1])/2*k];}
 else if(t<5){const k=ease(ss(2.5,5,t));E=[lerp(1,m[0]+1.5,k),lerp(14,4.5,k),lerp(7,m[1]+5.5,k)];TG=[lerp((m[0]+b[0])/2,m[0],k),lerp(0,.6,k),lerp((m[1]+b[1])/2,m[1],k)];}
 else if(t<6.9){const k=ease(ss(5,6.9,t));E=[m[0]+1.5+k*.5,4.5,m[1]+5.5-k*.4];TG=[m[0],.8,m[1]];}
 else{const k=ease(ss(6.9,8.7,t));E=[b[0]+lerp(-1,1.2,k),4.4,b[1]+5.2];TG=[b[0],.8,b[1]];}
 env({noSky:1,bg:[.86,.84,.8],sky:[.95,.92,.86],gnd:[.62,.58,.52],sunC:[.66,.62,.56],sunD:[-.3,.9,.4],fog:[.86,.84,.8],fogD:.004,eye:E,tgt:TG,fov:42,shadow:false,ao:0,toon:.12});mapTable();
 const sm=t>2.6&&t<6.9?.8:0,sb=t>2.6&&t<5?.0:(t>=6.9?.8:0);miniCity(xf([m[0],0,m[1]]),'M',{gold:sm});miniCity(xf([b[0],0,b[1]]),'B',{gold:sb});
 // rivalry spark between them
 const sp=ss(2.6,3.4,t)*(1-ss(4.6,5,t));if(sp>0)for(let i=0;i<14;i++){const u=i/13;const p=[lerp(m[0],b[0],u),.35+Math.sin(u*Math.PI)*.8+.08*Math.sin(t*20+i),lerp(m[1],b[1],u)];draw(SPHL,{p,s:[.07,.07,.07].map(v=>v*sp),c:[1,.6,.2],u:1,noShadow:1,noInk:1,gold:1});}
 const kc=ss(5.1,5.6,t);if(kc>0)crown(xf([m[0],1.9+.05*Math.sin(t*3),m[1]],[0,t*.8,0],1.4*kc),1);
 const kt=ss(7.0,7.5,t);if(kt>0)tiara(xf([b[0],1.7+.05*Math.sin(t*3),b[1]],[0,-.4,0],1.6*kt),1);
 // map labels
 }
// 4. the legend: night raid on Bologna's well (sepia "legend" look)
function square(t,o){o=o||{};ground('F',flatHF,[.6,.56,.5],[-60,60,-60,60]);draw(BOX,{p:[0,.01,0],s:[30,.02,30],c:[.62,.58,.52],pat:6,patS:.8});
 const W=[[.82,.6,.46],[.86,.74,.58],[.78,.52,.4],[.88,.8,.66]];for(let i=0;i<6;i++)house(xf([-12.5+i*5,0,-7]),{w:4.6,d:5,floors:3,style:i%2?'brick':'plaster',wall:W[i%4],roof:[.6,.3,.2]});
 for(let i=0;i<3;i++)house(xf([-10,0,-1+i*5],[0,Math.PI/2,0]),{w:4.6,d:5,floors:2,style:'plaster',wall:W[(i+1)%4],roof:[.6,.3,.2]});
 draw(BOX,{p:[7,15,-12],s:[2.6,32,2.6],c:mix3(BRICK,[.6,.5,.45],.25),pat:3,patS:1.2});merlons(6.2,7.8,30.8,-12,2.6,BRICK2);
 barrel(xf([-6,0,1.5]));cart(xf([5,0,-2],[0,.4,0]));for(const x of[-4,4])lamppost(xf([x,0,-3.6]),1);}
function sRaid(t){let E,TG;if(t<2.2){const k=ease(ss(0,2.2,t));E=[lerp(4.5,3.4,k),lerp(2.4,2.0,k),lerp(7,5.6,k)];TG=[0,1.1,0];}else{const k=ease(ss(2.2,4.2,t));E=[lerp(-2.4,-2.0,k),1.4,lerp(2.6,2.2,k)];TG=[.3,1.15,-.1];}
 env(LEG({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,0],r:6},plP:[-3,3,2],plC:[1,.8,.5],plR:7}));square(t);
 const grab=ss(2.0,2.9,t),run=ss(3.0,3.4,t);well(xf([0,0,0]),{bucket:false,ropeY:grab>0?2.0:1.45});
 const bx=lerp(0,.35,grab)+run*(t-3)*2.2,by=lerp(.95,1.0,grab);bucket(xf([bx+(grab>0?0:0),grab>0?by:.95,grab>0?.45:0],[0,0,grab*.4]),{gold:.9});
 // raiders in dark cloaks
 for(let i=0;i<2;i++){const sneak=1-run;const x=i==0?lerp(2.4,.45,ss(0,1.8,t))+run*(t-3)*2.2:lerp(3.4,1.6,ss(.2,2,t))+run*(t-3)*2.2,z=i==0?.8:1.6;
  const P=xf([x,0,z],[0,run>0?Math.PI/2:-Math.PI/2+(i==0?.4*grab:0),0]);
  const BN=person(P,{coat:[.22,.2,.28],longcoat:1,shirt:[.3,.3,.34],pants:[.18,.18,.2],moustache:i==0,seed:40+i,walk:t<1.8||run>0?1:0,phase:t*(run>0?11:5)+i,lean:run>0?.3:.22*sneak,
   armR:i==0&&grab>0&&run==0?[-1.4,0,.15]:undefined,elbowR:i==0&&grab>0?.6:undefined,head:[.1,0,0]});
  const HT=cxf(boneXF(Object.assign({},P),BN,3),xf([0,1.615,0]));draw(SPH,{P:HT,p:[0,.03,-.05],s:[.135,.135,.12],c:[.22,.2,.28]});}}
function sWarLegend(t){const k=ease(ss(0,3.4,t));const E=[lerp(-11,-8,k),lerp(3.2,4.4,k),lerp(20,16,k)],TG=[0,5,-8];
 env(D({eye:E,tgt:TG,fov:48,desat:.5,sky:[.95,.88,.76],skyTop:[.5,.56,.74],shadow:{c:[0,0,-4],r:14}}));ground('P',plainHF,[.55,.58,.3],[-80,80,-140,40]);cityWall({open:1,flags:1,t});
 // herald on the wall shouting
 person(xf([-3.5,7,-7.3]),{coat:BOL_B,shirt:BOL_A,pants:[.9,.9,.88],hat:'flat',hatc:BOL_B,seed:5,armR:[-2.6,0,.4],elbowR:.3,armL:[-1.0,0,-.2],elbowL:1.2,mouthO:1});
 banner(xf([-2.6,7,-7.3]),'B',t,{h:2.0,w:.8,fh:.55});
 // soldiers pouring out of the gate
 for(let i=0;i<10;i++){const z=-6+((t*1.4+i*1.1)%9);const x=(i%3-1)*.9;if(z>2.6)continue;soldier(xf([x,0,z]),i,'B','mil',{walk:1,phase:t*6.5+i,shield:false});}}
// 5. the real spark: castle of Monteveglio on its hill
function castleM(t,o){o=o||{};const y0=9;draw(CYL,{p:[0,y0-1.5,0],s:[4.6,3.2,4.6],c:[.82,.76,.64],pat:6,patS:1.4});
 for(let i=0;i<16;i++){const a=i/16*6.283;draw(BOX,{p:[Math.cos(a)*4.4,y0+1.95,Math.sin(a)*4.4],r:[0,-a,0],s:[.5,.7,.7],c:[.82,.76,.64],pat:6,patS:2});}
 draw(BOX,{p:[.6,y0+3,-.6],s:[3,7,3],c:[.86,.8,.7],pat:6,patS:1.6});for(const[dx,dz]of[[-1,-1],[1,-1],[-1,1],[1,1]])draw(BOX,{p:[.6+dx*1.25,y0+6.85,-.6+dz*1.25],s:[.5,.7,.5],c:[.86,.8,.7]});
 for(let i=0;i<3;i++)draw(BOX,{p:[.6,y0+1.5+i*1.8,.92],s:[.35,.6,.06],c:[.12,.1,.1],noInk:1});
 draw(CYL,{p:[-2.6,y0-1,1.6],s:[1.1,6.5,1.1],c:[.84,.78,.68],pat:6,patS:2});draw(CONE,{p:[-2.6,y0+5.5,1.6],s:[1.35,2,1.35],c:[.6,.3,.22],pat:4});
 // church
 draw(BOX,{p:[2.4,y0+.8,2.2],s:[2.4,2.6,1.6],c:[.92,.86,.74],pat:6});draw(BOX,{p:[2.4,y0+2.4,2.2],r:[0,0,0],s:[2.5,.3,1.7],c:[.62,.32,.22]});
 // flag on keep: Bologna's lowers, Modena's rises
 const sw=o.sw||0;const fy=y0+6.5;lineC(xf([.6,fy,-.6]),[0,0,0],[0,4,0],.04,[.42,.3,.18]);
 const bY=lerp(3.2,.3,ss(0,.5,sw)),mY=lerp(.3,3.2,ss(.5,1,sw));if(sw<.5)banner(xf([.6,fy+bY-3.2,-.6]),'B',t,{h:3.2,w:1.3,fh:.85});else banner(xf([.6,fy+mY-3.2,-.6]),'M',t,{h:3.2,w:1.3,fh:.85,gold:.6});}
function sCastle(t){const a=-.4+t*.12;const R=lerp(30,24,ease(ss(0,5.9,t)));const E=[Math.sin(a)*R,lerp(9,12,ease(ss(0,5.9,t))),Math.cos(a)*R],TG=[0,lerp(9,13,ease(ss(0,5.9,t))),0];
 env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,8,0],r:14}}));ground('H',hillHF,[.52,.6,.3],[-90,90,-140,60]);castleM(t,{sw:ss(2.2,4.2,t)});
 for(let i=0;i<10;i++){const a2=i/10*6.283+.3,r=12+(i%3)*3;const x=Math.cos(a2)*r,z=Math.sin(a2)*r;tree(xf([x,hillHF(x,z)-.1,z]),1.1,null,i%3==2?'pine':'broad');}
 // vineyards rows on the slope
 for(let i=0;i<7;i++){const x=-9+i*3,z=11+(i%2)*2;bush(xf([x,hillHF(x,z),z]),1.1);}
 // Modenese troops at the gate
 for(let i=0;i<5;i++){const x=-2+i*.9,z=5.1;soldier(xf([x,hillHF(x,z),z],[0,Math.PI*.1,0]),i,'M','pro',{shield:false});}}
// 6. the armies
function sArmy(t){const k=ease(ss(0,3.1,t));const E=[lerp(9,13,k),lerp(2.6,8,k),lerp(10,16,k)],TG=[0,lerp(1.4,1,k),lerp(-2,-10,k)];
 env(D({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,-4],r:16},fogD:.006}));ground('P',plainHF,[.55,.6,.3],[-80,80,-140,40]);
 // near ranks (detailed)
 for(let r=0;r<3;r++)for(let c=0;c<5;c++){const x=-2.4+c*1.2+(r%2)*.3,z=1-r*1.6+((t*1.3)%1.6)*0;soldier(xf([x,plainHF(x,z),z+t*1.1],[0,0,0]),r*5+c,'B','mil',{walk:1,phase:t*6.2+c*.7+r});}
 // banners
 for(const x of[-3,3])banner(xf([x,0,-1+t*1.1]),'B',t,{h:3.4});
 // the huge column fading into the distance (cheap figures)
 for(let r=0;r<34;r++)for(let c=0;c<9;c++){const x=-4.4+c*1.1+(r%2)*.3,z=-4-r*1.5+t*1.1;const P=xf([x,plainHF(x,z),z]);farFig(P,[[.55,.4,.26],[.42,.36,.3],[.6,.5,.36],[.78,.2,.16]][(r*3+c)%4],t,r+c,1);}
 for(let r=0;r<34;r+=6)banner(xf([5.2,0,-6-r*1.5+t*1.1]),'B',t+r,{h:3.4});
 camPlaque(E,TG,7.5,0,1.45,.75,Math.round(30000*ease(ss(.2,2.4,t))),5,'BOLOGNA\'S ARMY');}
function sSmall(t){const k=ease(ss(0,2.5,t));const E=[lerp(-8,-6.5,k),lerp(3,2.4,k),lerp(9,7.5,k)],TG=[0,1.6,0];
 env(D({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,0],r:9}}));ground('P',plainHF,[.55,.6,.3],[-80,80,-140,40]);
 for(let i=0;i<4;i++){const x=-2.2+i*1.5,z=1.2;const H=horse(xf([x,plainHF(x,z),z+t*.6],[0,0,0]),{t,walk:1,phase:t*4+i,fac:'M',c:[[.42,.27,.16],[.2,.16,.14],[.55,.4,.26],[.32,.2,.12]][i]});rider(H,i,'M',{lance:1,lanceUp:1,gold:0});}
 for(let r=0;r<2;r++)for(let c=0;c<5;c++){const x=-2.4+c*1.2,z=-1.5-r*1.4;soldier(xf([x,plainHF(x,z),z+t*.6]),c+r*5,'M','pro',{walk:1,phase:t*5.5+c});}
 banner(xf([3.6,0,-.4+t*.6]),'M',t,{h:3.6});
 camPlaque(E,TG,7,0,1.55,.75,Math.round(7000*ease(ss(.1,1.6,t))),5,'MODENA\'S ARMY');}
// 7. militia vs professionals
function sMilitia(t){const k=ease(ss(0,3.8,t));const E=[lerp(2.4,-.6,k),1.7,lerp(4.8,4.2,k)],TG=[lerp(.4,-.4,k),1.3,0];
 env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:6},desat:.0}));ground('P',plainHF,[.55,.6,.3],[-80,80,-140,40]);
 for(let i=0;i<7;i++){const x=-3.6+i*1.15+(i%2)*.15,z=(i%3)*.35-.4;soldier(xf([x,plainHF(x,z),z],[0,(i%3-1)*.25,0]),i,'B','mil',{seed:i*5,head:[i%2?.2:-.1,(i%3-1)*.3,0],mouthO:i==2?1:0,lean:i==4?.15:0,gold:0});}
 barrel(xf([2.8,0,-1.4]));cart(xf([-3.4,0,-2.4],[0,.6,0]));for(let i=0;i<3;i++)tree(xf([-8+i*8,plainHF(-8+i*8,-12),-12]),1.2);}
function sPros(t){const k=ease(ss(0,2.4,t));const E=[lerp(-3.2,-2.2,k),lerp(1.5,1.6,k),lerp(4.4,3.6,k)],TG=[.2,1.35,0];
 env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:6},desat:.4}));ground('P',plainHF,[.55,.6,.3],[-80,80,-140,40]);
 for(let r=0;r<2;r++)for(let c=0;c<6;c++){const x=-2.8+c*.95,z=-r*1.1;soldier(cxf(xf([x,plainHF(x,z),z]),xf([0,0,0]),{gold:r==0?.55:.3}),c+r*6,'M','pro',{gold:r==0?.55:.3,seed:c*3+r});}
 banner(xf([3.4,0,-.5]),'M',t,{h:3.4,gold:.5});}
// 8. Zappolino at sunset: the charge
function battleGround(){ground('Z',(x,z)=>plainHF(x,z)+3*Math.exp(-((x-30)**2+(z+30)**2)/300),[.6,.58,.3],[-90,90,-150,50]);
 for(let i=0;i<7;i++){const x=-30+i*10,z=-40-(i%2)*8;tree(xf([x,plainHF(x,z),z]),1.4,[.5,.5,.22],i%2?'pine':'broad');}}
function sZap(t){const k=ease(ss(0,1.85,t));const E=[lerp(-20,-16,k),lerp(12,9,k),lerp(26,22,k)],TG=[0,1,-4];
 env(SS({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,-4],r:20},bloom:.3}));battleGround();
 for(let r=0;r<4;r++)for(let c=0;c<14;c++){const x=-9+c*1.3,z=-12-r*1.3;farFig(xf([x,plainHF(x,z),z],[0,Math.PI,0]),[[.6,.5,.36],[.78,.2,.16],[.5,.4,.3]][(r+c)%3],t,0,0);}
 for(const x of[-6,0,6])banner(xf([x,plainHF(x,-14),-14]),'B',t+x,{h:3.6});
 for(let c=0;c<6;c++){const x=-6+c*2.4,z=4;const H=horse(xf([x,plainHF(x,z),z],[0,Math.PI,0]),{t,fac:'M',c:[.42,.27,.16]});rider(H,c,'M',{lance:1,lanceUp:1});}
 banner(xf([8,plainHF(8,6),6]),'M',t,{h:3.6});}
function sCharge(t){const x0=t*7.5;const E=[lerp(4.5,2.5,ss(0,2.6,t)),lerp(1.1,1.5,ss(0,2.6,t)),-9.5-x0],TG=[-.5,1.5,-2.5-x0];
 env(SS({eye:E,tgt:TG,fov:48,shadow:{c:[0,0,-6-x0],r:12},bloom:.35}));battleGround();
 for(let c=0;c<6;c++){const x=-4.5+c*1.6+(c%2)*.3,z=-2-x0-(c%3)*1.4;const H=horse(xf([x,plainHF(x,z),z],[0,Math.PI,0]),{t,gallop:1,phase:t*11+c*.9,fac:'M',c:[[.42,.27,.16],[.2,.16,.14],[.55,.4,.26]][c%3],gold:c==2?.4:0});
  rider(H,c,'M',{lance:1,lanceX:0,lanceUp:0,armR:[-.6,0,.15],elbowR:.4,gold:c==2?.4:0});}
 // dust
 const R=rnd(8);for(let i=0;i<14;i++){const z=-.5-x0+R()*5,x=-5+R()*10;const age=(t*2+R())%1;draw(SPH,{p:[x,plainHF(x,z)+.1+age*.3,z+age*1.2],s:[.2+age*.3,.12+age*.15,.2+age*.3],c:[.62,.52,.4],a:.2*(1-age),noInk:1,noShadow:1,id:0});}}
// 9. the rout
function sRout(t){const k=ease(ss(0,4.1,t));const E=[lerp(6,8,k),lerp(2.6,4.2,k),lerp(-2,2,k)],TG=[lerp(0,-1,k),1,lerp(-9,-12,k)];
 env(DK({eye:E,tgt:TG,fov:46,sky:mix3([.95,.75,.6],[.6,.62,.85],k),sunC:mix3([1,.8,.55],[.8,.75,.85],k),shadow:{c:[0,0,-10],r:12}}));battleGround();
 for(let i=0;i<12;i++){const z0=-6-(i%4)*1.4,x=-4+(i%6)*1.5;const z=z0-t*3.2;soldier(xf([x,plainHF(x,z),z],[0,Math.PI+(i%3-1)*.2,0]),i,'B','mil',{walk:1,phase:t*10+i,lean:.25,spear:false,shield:false,mouthO:1});}
 // dropped gear in their wake
 const R=rnd(4);for(let i=0;i<8;i++){const x=-5+R()*9,z=-6-R()*6;if(z>-6-t*3.2+2)continue;shield(xf([x,plainHF(x,z)+.04,z],[-Math.PI/2,R()*6,0]),'B');}
 const fb=ss(1.4,2.2,t);const BP=xf([1.5,plainHF(1.5,-8),-8],[0,0,-fb*1.35]);banner(BP,'B',t,{h:3.2});
 for(let c=0;c<4;c++){const x=-3+c*2,z=4-t*3.8;const H=horse(xf([x,plainHF(x,z),z],[0,Math.PI,0]),{t,gallop:1,phase:t*11+c,fac:'M'});rider(H,c,'M',{lance:1,lanceUp:1});}}
// 10. at Bologna's walls: the mocking horse race
function sWalls(t){let E,TG;const lead=lerp(16,-14,ss(2.2,5.2,t));if(t<2.2){const k=ease(ss(0,2.2,t));E=[lerp(-10,-8,k),lerp(3,4,k),lerp(14,12,k)];TG=[0,3.5,-8];}else{E=[lead+1.5,2.4,13];TG=[lead-1.5,2.6,-1];}
 env(D({eye:E,tgt:TG,fov:48,sky:[.95,.86,.72],sunC:[1,.86,.66],sunD:[-.6,.5,.5],shadow:{c:[0,0,-4],r:16}}));ground('P',plainHF,[.55,.6,.3],[-80,80,-140,40]);cityWall({open:t<2.2,flags:1,t});
 road(-40,2,40,2,4,plainHF,[.62,.54,.42]);
 if(t<2.2){for(let i=0;i<8;i++){const z=lerp(4,-5.2,ss(0,2.2,t+i*.15))+(i%3);const x=(i%3-1)*.8;if(z<-5.4)continue;soldier(xf([x,plainHF(x,z),z],[0,Math.PI,0]),i,'B','mil',{walk:1,phase:t*11+i,lean:.3,spear:false,shield:false});}}
 else{for(let c=0;c<3;c++){const x=lead-c*2.4+(c==1?.9:0),z=2.2+c*1.1;const H=horse(xf([x,plainHF(x,z),z],[0,-Math.PI/2,0]),{t,gallop:1,phase:t*12+c*1.7,fac:'M',c:[[.92,.9,.86],[.42,.27,.16],[.2,.16,.14]][c],gold:c==0?.45:0});rider(H,c,'M',{armR:[-2.6,0,.3],elbowR:.3,gold:c==0?.45:0});}
  // Modenese crowd cheering behind the course, in front of the wall
  for(let i=0;i<7;i++){const x=-9+i*3,z=-2.2-(i%2)*.7;soldier(xf([x,plainHF(x,z),z]),i,'M','pro',{shield:false,spear:false,armR:[-2.8,0,.3],elbowR:.4,armL:i%2?[-2.6,0,-.3]:undefined,elbowL:.4,mouthO:1});}
  for(const x of[-11,10])banner(xf([x,0,-3]),'M',t+x,{h:3.4});
  // Bolognese watching from the wall
  for(let i=0;i<5;i++)person(xf([-6+i*2.6,7,-7.4]),{coat:[[.55,.4,.26],[.78,.2,.16],[.42,.36,.3]][i%3],seed:60+i,head:[.2,-.3,0],worry:1});}}
// 11. the souvenir: a bucket from a well outside the gate
function sWell(t){let E,TG;if(t<2.5){const k=ease(ss(0,2.5,t));E=[lerp(-1.4,-.9,k),lerp(1.8,1.6,k),lerp(4.8,3.9,k)];TG=[.75,1.5,.3];}else{const k=ease(ss(2.5,4.7,t));E=[lerp(-2.5,-1,k),2.4,lerp(9.5,10.5,k)];TG=[lerp(1,4.5,k),1.6,1];}
 env(D({eye:E,tgt:TG,fov:44,sky:[.95,.86,.72],sunC:[1,.86,.66],sunD:[-.6,.5,.5],shadow:{c:[0,0,0],r:7}}));ground('P',plainHF,[.55,.6,.3],[-80,80,-140,40]);
 draw(BOX,{p:[0,6,-20],s:[60,14,1.8],c:BRICK,pat:3,patS:1.3});merlons(-29,29,13,-20,1.8,BRICK2);for(let i=0;i<4;i++)tree(xf([-12+i*7,plainHF(-12+i*7,-10),-10]),1.2);
 const grab=ss(.6,1.6,t),lift=ss(1.6,2.4,t);well(xf([0,0,0]),{bucket:false,ropeY:grab>0?2.0:1.45});
 const SP=xf([.9,0,.6],[0,-Math.PI/2+.3,0]);
 if(t<2.5){const SP2=xf([.95,0,.9],[0,-Math.PI/2-.5,0]);const BN=soldier(SP2,1,'M','pro',{shield:false,spear:false,armR:[lerp(-1.25,-2.9,lift),0,.1],elbowR:lerp(.3,.15,lift),armL:[-.4,0,-.2],elbowL:.6,mouthO:lift>.5,head:[lerp(.2,-.3,lift),0,0],gold:.0});
  if(grab<1){bucket(xf([0,.95,0]),{gold:.95});}else{const HB=boneXF(Object.assign({},SP2),BN,9);bucket(cxf(HB,xf([.25,.36,.0])),{gold:.95});}
  for(let i=0;i<3;i++)soldier(xf([1.9+i*.8,0,-.6+i*.6],[0,-Math.PI/2-.4,0]),i+3,'M','pro',{shield:false,spear:false,mouthO:1,head:[-.1,0,0]});
  horse(xf([-2,0,-1.4],[0,.7,0]),{t,fac:'M'});}
 else{const x=lerp(0,8,ss(2.6,4.7,t));const H=horse(xf([x,plainHF(x,.8),.8],[0,Math.PI/2,0]),{t,walk:1,phase:t*5,fac:'M'});rider(H,1,'M',{armR:[-2.6,0,.2],elbowR:.3});
  bucket(cxf(H,xf([-.35,1.2,-.25])),{gold:.95});
  for(let i=0;i<3;i++){const H2=horse(xf([x-2.4-i*2,plainHF(x-2.4-i*2,1.8+i%2),1.8+(i%2)],[0,Math.PI/2,0]),{t,walk:1,phase:t*5+i,fac:'M',c:[[.2,.16,.14],[.55,.4,.26],[.42,.27,.16]][i]});rider(H2,i+2,'M',{lance:1,lanceUp:1});}}}
// 12. three centuries later: the poet's study
const BOOK=mkCanvas(512,700,(g,w,h)=>{g.fillStyle='#7a2a1e';g.fillRect(0,0,w,h);g.strokeStyle='#e6c068';g.lineWidth=8;g.strokeRect(24,24,w-48,h-48);g.strokeRect(40,40,w-80,h-80);
 g.fillStyle='#f0d080';g.textAlign='center';g.font='700 64px Cinzel';g.fillText('LA SECCHIA',w/2,240);g.fillText('RAPITA',w/2,320);g.fillRect(140,360,w-280,4);g.font='600 34px Cinzel';g.fillText('The Stolen Bucket',w/2,420);g.font='700 40px Cinzel';g.fillText('1622',w/2,560);});
const PAGE=mkCanvas(512,700,(g,w,h)=>{g.fillStyle='#f1e6c8';g.fillRect(0,0,w,h);g.strokeStyle='rgba(60,40,20,.75)';g.lineWidth=3;for(let i=0;i<16;i++){const y=60+i*38;g.beginPath();g.moveTo(50,y);for(let x=50;x<w-50-(i%4)*30;x+=12)g.lineTo(x,y+Math.sin(x*.3+i)*4);g.stroke();}
 g.strokeStyle='#9a6a12';g.lineWidth=5;g.beginPath();g.ellipse(390,600,40,30,0,0,6.283);g.stroke();});
function study(t){draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.5,.34,.2],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.4],s:[12,5,.2],c:[.82,.7,.54],pat:6});draw(BOX,{p:[-3,2.4,0],s:[.2,5,10],c:[.8,.68,.52],pat:6});
 // window with daylight
 draw(BOX,{p:[1.6,2.1,-2.32],s:[1.4,1.7,.06],c:[.85,.92,1],u:1,noInk:1});draw(BOX,{p:[1.6,2.1,-2.28],s:[.06,1.7,.04],c:[.4,.26,.15]});draw(BOX,{p:[1.6,2.1,-2.28],s:[1.4,.06,.04],c:[.4,.26,.15]});
 // shelves of books
 for(let y=0;y<4;y++){draw(BOX,{p:[-2.85,.6+y*.55,-.4],s:[.3,.04,2.4],c:[.42,.28,.16]});for(let b=0;b<9;b++)draw(BOX,{p:[-2.82,.78+y*.55,-1.4+b*.25],s:[.22,.32,.18],c:[[.55,.2,.15],[.2,.3,.45],[.6,.5,.3],[.25,.4,.25]][(b+y)%4]});}
 // desk
 draw(BOX,{p:[0,.78,-1.2],s:[1.8,.08,.9],c:[.45,.28,.15],pat:2,patS:2});for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])draw(BOX,{p:[x*.8,.38,-1.2+z*.38],s:[.08,.76,.08],c:[.38,.24,.12]});
 draw(CYL,{p:[-.6,.82,-1.4],s:[.05,.2,.05],c:[.95,.92,.85]});draw(SPH,{p:[-.6,1.07,-1.4],s:[.025,.05,.025],c:[1,.8,.4],u:1,noInk:1});
 draw(CYL,{p:[.55,.82,-1.45],s:[.06,.08,.06],c:[.1,.1,.12],g:.8});}
function poet(P,o){return person(P,Object.assign({coat:[.18,.14,.16],shirt:[.95,.94,.9],pants:[.15,.13,.14],hair:[.2,.15,.1],beard:1,moustache:1,longcoat:1,seed:21},o||{}));}
function sPoet(t){let E,TG;if(t<3.4){const k=ease(ss(0,3.4,t));E=[lerp(2.4,1.8,k),lerp(1.8,1.7,k),lerp(2.2,1.6,k)];TG=[0,1.15,-1.2];}else{const k=ease(ss(3.4,6.6,t));E=[lerp(.9,.35,k),lerp(1.6,1.32,k),lerp(-.2,-.75,k)];TG=[.05,.82,-1.15];}
 env(IN({eye:E,tgt:TG,fov:44,plP:[.4,2.4,.4],plR:7,shadow:{c:[0,.8,-1],r:2.5},bloom:.25,dof:t>3.4?[Math.hypot(...sub(E,TG)),.5]:null}));study(t);
 draw(BOX,{p:[0,.45,-1.95],s:[.5,.05,.5],c:[.4,.26,.15]});draw(BOX,{p:[0,.5,-.77],s:[1.66,.5,.04],c:[.4,.25,.13],pat:2,patS:3});
 poet(cxf(xf([0,-.36,-1.9]),xf([0,0,0]),{gold:.35}),{sit:1,gold:.35,armR:[-.95,0,.15],elbowR:.7+.08*Math.sin(t*6),armL:[-.9,0,-.15],elbowL:.75,head:[.4,0,0]});
 // the book (open → title page)
 const op=ss(4.0,4.8,t);useTex('page',PAGE);draw(QUAD,{p:[-.18,.83,-1.15],r:[-Math.PI/2,0,0],s:[.28,.36,1],c:[1,1,1],tex:3,u:1,noInk:1});
 useTex('book',BOOK);draw(QUAD,{p:[.14,.835+.001,-1.15],r:[-Math.PI/2,0,0],s:[.28,.36,1],c:[1,1,1],tex:3,u:1,noInk:1,gold:op*.5});draw(BOX,{p:[0,.815,-1.15],s:[.6,.02,.38],c:[.5,.18,.12]});
 // quill
 lineC(xf([.35,.84,-1.0]),[0,0,0],[.08,.25,-.1],.01,[.95,.95,.92],{noInk:1});}
// 13. today: the bucket in Modena
function sToday(t){const k=ease(ss(0,2.3,t));const E=[lerp(1.2,.7,k),lerp(1.8,1.6,k),lerp(4.2,3.2,k)],TG=[0,1.35,0];
 env(IN({eye:E,tgt:TG,fov:44,sky:[.95,.92,.88],plP:[0,3,1],plC:[1,.94,.82],shadow:{c:[0,.6,0],r:2},bloom:.3}));
 draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.72,.62,.5],pat:6,patS:1});draw(BOX,{p:[0,2.6,-2.4],s:[12,5.4,.2],c:[.9,.82,.66],pat:6});
 // arched window showing the Ghirlandina tower outside
 draw(BOX,{p:[-1.8,2.6,-2.3],s:[1.2,2.2,.05],c:[.7,.84,1],u:1,noInk:1});draw(BOX,{p:[-1.8,2.6,-2.27],s:[.25,2.2,.03],c:[.92,.88,.8],u:1,noInk:1});
 draw(BOX,{p:[-1.6,2.7,-2.26],s:[.22,1.8,.02],c:[.9,.86,.78],noInk:1});draw(CONE,{p:[-1.6,3.6,-2.26],s:[.13,.6,.02],c:[.85,.8,.72],noInk:1});
 // display case
 draw(BOX,{p:[0,.5,0],s:[.9,1,.9],c:[.4,.26,.15],pat:2,patS:3});draw(BOX,{p:[0,1.5,0],s:[.86,1.0,.86],c:[.85,.95,1],a:.08,u:1,noShadow:1,noInk:1,id:0});
 for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])draw(BOX,{p:[x*.43,1.5,z*.43],s:[.025,1.0,.025],c:[.75,.58,.3],g:.8});draw(BOX,{p:[0,2.0,0],s:[.9,.04,.9],c:[.4,.26,.15]});
 lineC(xf([0,0,0]),[0,1.98,0],[0,1.62,0],.008,[.4,.32,.2],{noInk:1});bucket(xf([0,1.05,0],[0,.4+t*.1,0]),{gold:.8});
 for(let i=0;i<2;i++)person(xf([-1.6+i*3.0,0,-.6+i*.3],[0,(i?-1:1)*1.2,0]),{coat:[[.3,.45,.65],[.75,.35,.3],[.35,.5,.35]][i],jacket:false,shirt:[.95,.95,.95],pants:[[.2,.25,.4],[.3,.3,.32],[.6,.5,.4]][i],female:i==1,hairStyle:i==1?'bun':undefined,seed:70+i,head:[.15,0,0]});}
// archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 bucket(xf([.4,.93,1.2],[0,.5,0]),{gold:.3});useTex('book',BOOK);draw(QUAD,{p:[-.35,.94,1.2],r:[-Math.PI/2,0,.25],s:[.28,.36,1],c:[1,1,1],tex:3,u:1,noInk:1});}
// ---------- timeline ----------
const S=[[0,1.6,sGlobe],[1.6,3.4,sHook],[3.4,7.1,sPrize],[7.1,15.8,sMap],[15.8,20.0,sRaid],[20.0,23.35,sWarLegend],[23.35,24.65,sNotTrue],[24.65,30.55,sCastle],
 [30.55,33.65,sArmy],[33.65,36.15,sSmall],[36.15,39.95,sMilitia],[39.95,42.35,sPros],[42.35,44.2,sZap],[44.2,46.8,sCharge],[46.8,50.95,sRout],[50.95,56.15,sWalls],[56.15,60.8,sWell],[60.8,67.4,sPoet],[67.4,69.7,sToday],[69.7,77.5,sArchive]];
const END=77.5;
const YP=y=>(y-1300)/730;
const RIB=[[1.7,YP(1325),'1325'],[15.9,YP(1325),'THE LEGEND'],[24.7,YP(1325),'SEPTEMBER 1325'],[42.4,YP(1325),'NOVEMBER 1325'],[60.9,YP(1622),'1622'],[67.5,YP(2026),'TODAY']];
function overlays(T,fn,lt){const al=ss(1.6,2.1,T)*(1-ss(69.4,69.7,T));
 badge('MODENA · BOLOGNA','ITALY · 1325',LON,LAT,T,al);ribbon(T,RIB,['1300','2030'],al);
 seal(1,'THE RIVALS',7.2,T);seal(2,'THE TRUTH',23.4,T);seal(3,'THE BATTLE',42.4,T);
 if(fn===sPrize)museum('THE BUCKET','Plain wooden well bucket','Taken in 1325',W/2+40,1010,4.6,7.0,T,'l');
 if(fn===sMap){bigText([['ITALY',90,PARCH],['1325',120,GOLD]],8.4,9.7,T,470);tag('MODENA',W*.3,860,10.0,13.9,T,{size:40,pointer:1});tag('BOLOGNA',W*.7,860,10.0,12.0,T,{size:40,pointer:1});
  tag('BACKS THE EMPEROR',W/2,420,12.2,13.95,T,{size:36});tag('BACKS THE POPE',W/2,420,14.1,15.75,T,{size:36});tag('BOLOGNA',W*.5,860,14.1,15.75,T,{size:40,pointer:1});}
 if(fn===sRaid)tag('THE LEGEND...',W/2,420,15.9,19.9,T,{size:40});
 if(fn===sWarLegend)tag('...BOLOGNA GOES TO WAR',W/2,420,20.1,23.3,T,{size:34});
 if(fn===sNotTrue)tag('NOT WHAT HAPPENED',W/2,420,23.5,24.6,T,{size:38});
 if(fn===sCastle)tag('MONTEVEGLIO CASTLE',W/2,420,26.9,30.5,T,{size:38});
 if(fn===sMilitia)tag('PART-TIME CITIZEN SOLDIERS',W/2,420,36.4,39.9,T,{size:32});
 if(fn===sPros)tag('HARDENED PROFESSIONALS',W/2,420,40.1,42.3,T,{size:34});
 if(fn===sZap)tag('ZAPPOLINO',W/2,420,42.6,44.15,T,{size:44});
 if(fn===sCharge)tag('CHARGE AT SUNSET',W/2,420,44.4,46.75,T,{size:38});
 if(fn===sRout)tag('BOLOGNA\'S ARMY RUNS',W/2,420,47.2,50.9,T,{size:36});
 if(fn===sWalls)tag(T<53.2?'BOLOGNA\'S WALLS':'A MOCKING HORSE RACE',W/2,420,51.1,56.1,T,{size:36});
 if(fn===sWell)tag('THE SOUVENIR',W/2,420,57.0,60.7,T,{size:40});
 if(fn===sPoet){museum('ALESSANDRO TASSONI','Italian poet','1565 – 1635',W/2+40,1010,61.0,63.9,T,'l');tag('"THE STOLEN BUCKET"',W/2,420,64.2,67.3,T,{size:38});}
 if(fn===sToday)tag('MODENA · TODAY',W/2,420,67.5,69.65,T,{size:40});
 if(fn===sArchive){archiveCard([['A TROPHY, NOT A CAUSE'],'Modena kept the bucket','as a trophy of its victory.','About 700 years later, it is','still on display in Modena.'],69.9,T);outro(75.4,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
