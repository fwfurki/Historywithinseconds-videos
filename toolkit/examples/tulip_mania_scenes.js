// ===== TULIP MANIA (Holland, 1637) — HistoryWithinSeconds =====
const SEAL_Y=640;
const SUBS=window.SUBS_DATA;
const LON=4.64,LAT=52.38;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1],noShadow:1},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
const DAY={sky:[.84,.88,.94],gnd:[.55,.52,.46],sunC:[.92,.86,.74],sunD:[-.4,.8,.45],fog:[.84,.89,.95],fogD:.004,skyTop:[.32,.55,.9],clouds:.5,toon:.15};
const D=o=>Object.assign({},DAY,o);
const IN=o=>Object.assign({noSky:1,sky:[.92,.86,.76],gnd:[.5,.42,.34],sunC:[.74,.68,.58],sunD:[-.3,.85,.4],fog:[.5,.44,.38],fogD:.01,plC:[1,.9,.72],plR:12,toon:.12},o);
const SK=SKINS;
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
// ---------- textures (all our own drawings) ----------
function flameTex(base,fl,seed){return mkCanvas(512,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);const r=rnd(seed);
 for(let i=0;i<22;i++){const x=i/22*w+r()*10,top=h*(.08+r()*.35),wd=6+r()*14;g.fillStyle=fl;g.beginPath();g.moveTo(x-wd,h);g.bezierCurveTo(x-wd*.7,h*.6,x+wd*.4*(r()-.5),top+30,x+(r()-.5)*8,top);g.bezierCurveTo(x+wd*.5,top+40,x+wd*.8,h*.6,x+wd,h);g.closePath();g.fill();}
 g.strokeStyle=fl;g.lineWidth=2;for(let i=0;i<40;i++){const x=r()*w;g.beginPath();g.moveTo(x,h);g.lineTo(x+(r()-.5)*10,h*(.2+r()*.5));g.stroke();}});}
const FLR=flameTex('#f7f1e8','#b5132a',3),FLP=flameTex('#f7f1e8','#5d1d80',8);
const CONTRACT=mkCanvas(512,700,(g,w,h)=>{g.fillStyle='#efe3c8';g.fillRect(0,0,w,h);g.strokeStyle='#8a6a3a';g.lineWidth=6;g.strokeRect(14,14,w-28,h-28);g.fillStyle='#2a2118';g.textAlign='center';
 g.font='700 58px Cinzel';g.fillText('CONTRACT',256,96);g.fillRect(90,118,332,4);g.font='700 40px Montserrat';g.fillText('1 TULIP BULB',256,190);
 g.font='600 30px Montserrat';g.fillText('to be delivered in June',256,240);g.strokeStyle='rgba(42,33,24,.45)';g.lineWidth=3;for(let i=0;i<6;i++){g.beginPath();g.moveTo(60,300+i*44);g.lineTo(452-(i%3)*40,300+i*44);g.stroke();}
 g.strokeStyle='#2a2118';g.lineWidth=3;g.beginPath();g.moveTo(80,620);g.bezierCurveTo(130,560,170,660,220,600);g.bezierCurveTo(250,570,270,640,300,610);g.stroke();
 g.fillStyle='#b8862a';g.beginPath();g.arc(400,600,46,0,6.283);g.fill();g.fillStyle='#7a5512';g.font='700 40px Cinzel';g.fillText('T',400,614);});
const CT={key:'contract',c:CONTRACT};
// ---------- props ----------
function ltree(P,k,type){k=k||1;type=type||'broad';const v=Math.abs(Math.round((P.M[12]*7.3+P.M[14]*3.1)))%3;const key=type+v;const def=treeDef(type,v*3+1);
 const tm=propMesh('trunk'+key,trunkSDF(def),[-2,-.06,-2],[2,def.trunkH+1.8,2],.035);draw(tm,{P,s:[k,k,k],c:[.4,.28,.17],pat:2,patS:7});
 const cm=propMesh('can'+key,canopySDF(def,v*1.7),[-2.4,1.0,-2.4],[2.4,4.0,2.4],.05);draw(cm,{P,s:[k,k,k],c:[[.3,.52,.22],[.36,.56,.24],[.28,.48,.2]][v],g:.15});}
const STEM=[.28,.55,.22],LEAF=[.3,.6,.26];
function tulip(P,o){o=o||{};const k=o.k||1,h=(o.h||.44)*k,sw=o.sway||0,dr=o.droop||0,g=o.gold||0;
 draw(CYL,{P,p:[0,0,0],r:[0,0,sw],s:[.011*k,h,.011*k],c:STEM,gold:g*.4,noInk:o.lod});
 if(!o.noLeaf)for(const sd of[-1,1])draw(SPH,{P,p:[sd*.03*k,.12*k,sd*.01*k],r:[0,sd*.4+(o.ly||0),sd*.38],s:[.034*k*(o.leafK||1),.17*k*(o.leafK||1),.008*k],c:LEAF,noInk:o.lod});
 const H=cxf(P,xf([-Math.sin(sw)*h,Math.cos(sw)*h,0],[dr,0,sw]));
 if(o.lod){draw(SPH,{P:H,p:[0,.05*k,0],s:[.04*k,.065*k,.04*k],c:o.c||[.85,.15,.18],gold:g,noInk:1});return;}
 if(o.tex)useTex(o.tex.key,o.tex.c);const op=o.open===undefined?.18:o.open;
 for(let i=0;i<6;i++){const a=i*Math.PI/3+(i%2?0:.0);const inner=i%2;const pe=cxf(cxf(H,xf([0,0,0],[0,a,0])),xf([0,.055*k,(inner?.012:.02)*k],[op+(inner?-.1:0),0,0]));
  draw(SPH,{P:pe,s:[.034*k,.072*k,.016*k],c:o.c||[.85,.15,.18],tex:o.tex?2:0,gold:g});}}
function bulb(P,k,o){o=o||{};k=k||1;const c=o.c||[.72,.52,.32];draw(SPH,{P,p:[0,.07*k,0],s:[.085*k,.075*k,.085*k],c,g:.2,gold:o.gold});draw(CONE,{P,p:[0,.13*k,0],s:[.04*k,.07*k,.04*k],c:mix3(c,[.4,.25,.12],.3),gold:o.gold});
 for(let i=0;i<7;i++){const a=i*.9;draw(CYL,{P,p:[Math.cos(a)*.03*k,.012*k,Math.sin(a)*.03*k],r:[Math.PI-.3*Math.cos(a),0,.3*Math.sin(a)],s:[.004*k,.04*k,.004*k],c:[.85,.78,.62],noInk:1});}
 if(o.shoot)draw(CONE,{P,p:[0,.16*k,0],s:[.02*k,.1*k*o.shoot,.02*k],c:[.5,.7,.3]});}
function coins(P,n,o){o=o||{};for(let i=0;i<n;i++)draw(CYL,{P,p:[Math.sin(i*1.7)*.004,i*.012,Math.cos(i*2.3)*.004],s:[.045,.011,.045],c:[.95,.74,.25],g:.8,gold:o.gold,noInk:i%3!=0});}
function cushion(P,gold){draw(SPH,{P,p:[0,.05,0],s:[.32,.07,.32],c:[.16,.22,.5],g:.3});}
function table(P,w,d,c){c=c||[.45,.3,.18];draw(BOX,{P,p:[0,.78,0],s:[w,.07,d],c,pat:2,patS:2});for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])draw(BOX,{P,p:[x*(w/2-.08),.38,z*(d/2-.08)],s:[.08,.76,.08],c:mix3(c,[0,0,0],.2)});}
function benchS(P,w){draw(BOX,{P,p:[0,.45,0],s:[w,.06,.32],c:[.42,.28,.16],pat:2,patS:3});for(const x of[-1,1])draw(BOX,{P,p:[x*(w/2-.1),.22,0],s:[.06,.44,.28],c:[.36,.24,.14]});}
function mug(P){draw(CYL,{P,s:[.05,.13,.05],c:[.55,.52,.48],g:.4});draw(CYL,{P,p:[0,.13,0],s:[.046,.005,.046],c:[.9,.82,.6],noInk:1});}
function candle(P,t){draw(CYL,{P,s:[.022,.14,.022],c:[.95,.92,.82]});draw(SPH,{P,p:[0,.17+.004*Math.sin(t*13),0],s:[.013,.03,.013],c:[1,.85,.45],u:1,noShadow:1});}
function paper(P,o){o=o||{};const q=o.k||1;useTex(CT.key,CT.c);draw(QUAD,{P,p:[0,0,0],s:[.22*q,.3*q,1],c:[1,1,1],tex:3,u:1,gold:o.gold,noShadow:1});draw(BOX,{P,p:[0,0,-.003],s:[.22*q,.3*q,.004],c:[.9,.84,.7],gold:o.gold});}
// people of 1637: dark coats, white collars
function dman(P,i,o){return person(P,Object.assign({coat:[[.12,.12,.14],[.25,.18,.12],[.18,.2,.26],[.3,.26,.2]][i%4],pants:[[.12,.12,.14],[.2,.16,.12]][i%2],shirt:[.97,.96,.94],noVneck:0,hat:['flat','none','flat','cap'][i%4],hatc:[.1,.09,.08],moustache:i%3!=1,beard:i%3==0,hair:HAIRS[i%4],skin:SK[i%5==4?1:0],seed:30+i},o||{}));}
function dwoman(P,i,o){return person(P,Object.assign({female:1,dress:[[.2,.24,.4],[.4,.22,.2],[.24,.3,.22],[.15,.15,.18]][i%4],coat:[.15,.15,.18],apron:i%2==0?[.95,.94,.9]:undefined,hairStyle:'bun',hat:i%2?'wrap':'none',hatc:[.97,.96,.93],hair:HAIRS[(i+1)%4],seed:60+i},o||{}));}
// Dutch stepped-gable house, facade facing +z
function dHouse(P,o){o=o||{};const w=o.w||4.2,d=6,fl=o.fl||3,h=fl*2.6+.5,wc=o.wall||[.6,.3,.22],tc=o.trim||[.95,.93,.88],rc=o.roof||[.3,.26,.26];
 draw(BOX,{P,p:[0,-1+.2,0],s:[w+.1,2.4,d+.1],c:[.45,.43,.4],pat:6,patS:3});
 draw(BOX,{P,p:[0,.4+(h-.4)/2,0],s:[w,h-.4,d],c:wc,pat:3,patS:2.2});
 const gh=w*.8,st=o.steps||4;for(let i=0;i<st;i++){const sw=w*(1-i/st)-(i?.25:0);draw(BOX,{P,p:[0,h+gh*(i+.5)/st,d/2-.25],s:[sw,gh/st+.01,.5],c:wc,pat:3,patS:2.2});draw(BOX,{P,p:[0,h+gh*(i+1)/st+.04,d/2-.25],s:[sw+.12,.08,.58],c:tc});}
 draw(SPH,{P,p:[0,h+gh+.2,d/2-.25],s:[.14,.14,.14],c:tc});
 for(const sd of[-1,1])draw(BOX,{P,p:[sd*w/4,h+gh*.45,-.3],r:[0,0,sd*-Math.atan2(gh*.9,w/2)],s:[Math.hypot(w/2,gh*.9)+.1,.14,d-.6],c:rc,pat:4,patS:2.6});
 draw(BOX,{P,p:[0,h+gh*.55,d/2+.02],s:[.6,.75,.06],c:tc});draw(BOX,{P,p:[0,h+gh*.55,d/2+.05],s:[.46,.6,.04],c:[.2,.25,.32],g:.9});
 draw(BOX,{P,p:[0,h+gh*.85,d/2+.3],s:[.12,.12,.7],c:[.35,.22,.12]});
 for(let f=0;f<fl;f++){draw(BOX,{P,p:[0,.4+f*2.6,d/2+.03],s:[w+.04,.12,.08],c:tc});const nw=w>4.6?3:2;
  for(let j=0;j<nw;j++){const xx=-w/2+w*(j+.5)/nw;if(f===0&&j===nw-1&&o.door!==false)continue;const y=1.65+f*2.6;
   draw(BOX,{P,p:[xx,y,d/2+.03],s:[.9,1.4,.06],c:tc});draw(BOX,{P,p:[xx,y,d/2+.05],s:[.72,1.22,.04],c:[.2,.26,.34],g:.9});draw(BOX,{P,p:[xx,y,d/2+.075],s:[.05,1.22,.03],c:tc});draw(BOX,{P,p:[xx,y+.15,d/2+.075],s:[.72,.05,.03],c:tc});
   if(o.shut)for(const sd of[-1,1])draw(BOX,{P,p:[xx+sd*.6,y,d/2+.05],s:[.3,1.3,.05],c:o.shut,pat:2,patS:4});}}
 if(o.door!==false){const xx=w/2-w/(w>4.6?3:2)/2;draw(BOX,{P,p:[xx,1.1,d/2+.03],s:[1.05,2.0,.06],c:tc});draw(BOX,{P,p:[xx,1.07,d/2+.06],s:[.86,1.86,.05],c:o.doorC||[.2,.3,.22],pat:2,patS:5});draw(BOX,{P,p:[xx,.15,d/2+.4],s:[1.3,.3,.7],c:[.55,.52,.48],pat:6,patS:3});}}
const HC=[[.6,.3,.22],[.5,.24,.18],[.72,.42,.3],[.42,.2,.16],[.66,.5,.36],[.55,.28,.24]];
function windmill(P,t,o){o=o||{};draw(FR,{P,p:[0,0,0],s:[2.2,8,2.2],c:[.45,.4,.36],pat:2,patS:2});draw(CYL,{P,p:[0,2.6,0],s:[2.5,.15,2.5],c:[.35,.25,.15]});
 draw(SPH,{P,p:[0,8.1,0],s:[1.8,1.3,2.2],c:[.32,.3,.32],pat:4,patS:2});const S=cxf(P,xf([0,7.9,2.2],[0,0,t*(o.spd||.9)]));draw(CYL,{P:S,r:[Math.PI/2,0,0],p:[0,0,-.3],s:[.25,.6,.25],c:[.3,.2,.12]});
 for(let i=0;i<4;i++){const B=cxf(S,xf([0,0,.15],[0,0,i*Math.PI/2]));draw(BOX,{P:B,p:[0,3.4,0],s:[.18,6.8,.15],c:[.42,.3,.18]});draw(BOX,{P:B,p:[.55,4,-.02],s:[.9,5,.04],c:[.92,.88,.8],pat:2,patS:6});}
 draw(BOX,{P,p:[0,.9,1.2],s:[.9,1.8,.1],c:[.3,.22,.15],pat:2,patS:4});}
function boat(P,c){c=c||[.35,.22,.14];draw(SPH,{P,p:[0,.05,0],s:[.85,.45,2.6],c,pat:2,patS:3});draw(BOX,{P,p:[0,.42,0],s:[1.2,.06,3.4],c:[.55,.42,.28],pat:2,patS:3});draw(BOX,{P,p:[0,.6,-.9],s:[.9,.35,1.0],c:[.45,.3,.18],pat:2,patS:4});
 draw(CYL,{P,p:[0,.45,.6],s:[.06,3.4,.06],c:[.4,.3,.2]});draw(CYL,{P,p:[0,1.1,.6],r:[Math.PI/2,0,0],s:[.05,1.6,.05],c:[.4,.3,.2]});draw(CYL,{P,p:[0,1.25,.62],r:[Math.PI/2,0,0],s:[.12,1.5,.12],c:[.9,.86,.75],pat:2,patS:6});}
// canal street: houses at z<=-5 facing +z, quay, water z in [-2,6]
function canal(t,o){o=o||{};draw(BOX,{p:[0,-.5,-14],s:[240,1,20],c:[.6,.56,.5],pat:6,patS:1.2});draw(BOX,{p:[0,-1.3,2],s:[240,.6,8.4],c:[.14,.32,.36],pat:5,g:.6});
 draw(BOX,{p:[0,-.5,12],s:[240,1,12],c:[.6,.56,.5],pat:6,patS:1.2});for(const z of[-2.25,6.25])draw(BOX,{p:[0,-.55,z],s:[240,1.1,.5],c:[.58,.52,.46],pat:3,patS:2});
 let x=-40;let i=0;while(x<40){const w=[4.2,3.8,4.8,4.0,3.6,4.6][i%6];dHouse(xf([x+w/2,0,-8.2]),{w,fl:3+(i%3==1?1:0),wall:HC[i%6],steps:3+(i%2),shut:i%3==2?[.2,.35,.25]:null});x+=w+.05;i++;}
 const r=rnd(5);for(let j=0;j<10;j++){const tx=-36+j*8+r()*2;ltree(xf([tx,0,-3.6]),.9+r()*.3);}
 for(let j=0;j<6;j++){barrel(xf([-30+j*11+r()*2,0,-4.4]));if(j%2)crate(xf([-28.6+j*11,0,-4.2]));}
 if(o.boats!==false){boat(xf([-6,-1.1,1.6],[0,Math.PI/2,0]));boat(xf([10,-1.1,3.2],[0,-Math.PI/2+.1,0]),[.25,.28,.32]);}
 // arched bridge
 if(o.bridge){const bx=o.bridge;for(let k=0;k<9;k++){const u=(k-4)/4;draw(BOX,{p:[bx,-.1+.9*(1-u*u),2+u*4.6],r:[Math.atan(-1.8*u*.9/4.6*2),0,0],s:[3.4,.5,1.1],c:[.6,.4,.32],pat:3,patS:2});}}}
// tavern interior: back wall z=-3, side wall x=-4.5
function tavern(t,o){o=o||{};draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.5,.36,.22],pat:2,patS:1.3});draw(BOX,{p:[0,2.4,-3.1],s:[14,5,.2],c:[.86,.8,.68],pat:6});draw(BOX,{p:[-4.6,2.4,1],s:[.2,5,12],c:[.84,.78,.66],pat:6});
 draw(BOX,{p:[0,.5,-2.98],s:[14,1,.06],c:[.42,.28,.16],pat:2,patS:3});for(let i=0;i<6;i++)draw(BOX,{p:[-4+i*1.9,3.3,0],s:[.22,.25,12],c:[.32,.2,.12],pat:2});
 // window with daylight
 draw(BOX,{p:[1.6,2.1,-2.98],s:[1.5,1.5,.06],c:[.98,.95,.85],u:1,noInk:1});for(let i=0;i<3;i++){draw(BOX,{p:[1.6-.5+i*.5,2.1,-2.94],s:[.04,1.5,.04],c:[.3,.22,.14]});draw(BOX,{p:[1.6,2.1-.5+i*.5,-2.94],s:[1.5,.04,.04],c:[.3,.22,.14]});}
 draw(BOX,{p:[1.6,2.1,-2.95],s:[1.7,1.7,.03],c:[.36,.24,.14]});
 // shelf with mugs and barrels
 draw(BOX,{p:[-4.45,1.9,-1.2],s:[.3,.05,2],c:[.4,.26,.15]});for(let i=0;i<5;i++)mug(xf([-4.42,1.93,-2+i*.4]));for(let i=0;i<3;i++)barrel(xf([-3.9,0,.4+i*.7]));
 if(o.fire!==false){draw(BOX,{p:[-1.8,.9,-2.9],s:[1.6,1.8,.3],c:[.5,.48,.45],pat:6,patS:2});draw(BOX,{p:[-1.8,.6,-2.75],s:[1,.9,.1],c:[.12,.08,.06]});draw(SPH,{p:[-1.8,.35,-2.7],s:[.28,.2+.03*Math.sin(t*9),.1],c:[1,.62,.2],u:1,noShadow:1});}}
function snow(t,c,n,R){for(let i=0;i<(n||60);i++){const ph=(t*.12+i/(n||60)*7.3)%1;draw(SPHL,{p:[c[0]+Math.sin(i*2.3)*R+Math.sin(t+i)*.3,c[1]+(1-ph)*R*.9,c[2]+Math.cos(i*1.7)*R*.7],s:[.008,.008,.008],c:[1,1,1],u:1,noInk:1,noShadow:1,id:0});}}
function petals(t,c){for(let i=0;i<10;i++){const ph=(t*.08+i/10)%1;draw(SPHL,{p:[c[0]+Math.sin(i*2.3+t*.4)*1.5,c[1]+ph*1.8,c[2]+Math.cos(i*1.7)*1.2],s:[.015,.015,.015],c:[1,.95,.8],u:1,a:.7,noInk:1,noShadow:1,id:0});}}
// ===================== SCENES =====================
const SPACE={bg:[.04,.07,.13],fog:[.04,.07,.13],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.55,.52,.48],sunD:[.8,.3,.5],ink:.8,inkFar:50};
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.3)*1.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R+10,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1});}}
function sGlobe(t){const k=ease(ss(0,1.8,t));env({...SPACE,eye:[0,0,lerp(5.4,2.9,k)],tgt:[0,0,0],fov:40});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.2,ss(.8,1.4,t));stars(80,40);}
// 1. one bulb on a cushion; coin stacks grow behind (10 years of wages)
function wroom(){draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.55,.4,.26],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.2],s:[12,5,.2],c:[.82,.76,.62],pat:6});
 draw(BOX,{p:[0,.5,-2.08],s:[12,1,.06],c:[.4,.26,.15],pat:2});draw(BOX,{p:[1.5,2.2,-2.08],s:[1.3,1.3,.05],c:[.95,.92,.82],u:1,noInk:1});draw(BOX,{p:[1.5,2.2,-2.06],s:[1.45,1.45,.03],c:[.35,.22,.12]});}
function sBulb(t){const k=ease(ss(0,4.1,t));const E=[lerp(1.6,.6,k),lerp(1.45,1.2,k),lerp(2.6,1.5,k)],TG=[-.05,.95,-.35];env(IN({eye:E,tgt:TG,fov:42,desat:.35,plP:[.5,2.6,1.4],plR:9,shadow:{c:[0,.8,0],r:2.5},dof:[Math.hypot(...sub(E,TG)),1.6]}));wroom();
 table(xf([0,0,-.3]),2.4,1.2);cushion(xf([.45,.81,.05]));bulb(cxf(xf([.45,.92,.05],[0,t*.3,0]),xf([0,0,0]),{gold:1}),1.4,{gold:1});
 const n=Math.floor(ss(.4,3.6,t)*10+.001);for(let i=0;i<10;i++){if(i>=n)break;const x=-.95+(i%5)*.24,z=-.5-Math.floor(i/5)*.22;coins(xf([x,.82,z]),10,{});}
 dman(xf([-.6,0,-1.4],[0,.25,0]),1,{coat:[.4,.32,.22],jacket:false,hat:'none',head:[.25,.3,0],worry:.6});
 for(let i=0;i<3;i++)draw(BOX,{p:[-1.05+i*.15,.83,.1],r:[0,.3*i,0],s:[.03,.02,.3],c:[.6,.45,.28]});
 if(t>.3)camPlaque(E,TG,1.6,.2,.3,.12,Math.min(10,Math.floor(ss(.4,3.6,t)*10+.001)),2,'YEARS OF WAGES');}
// 2. establishing: canal city
function sCanal(t){const k=ease(ss(0,3.3,t));const E=[lerp(-16,-7,k),lerp(7.5,5.5,k),lerp(22,18,k)],TG=[lerp(-3,3,k),3.2,-5];env(D({eye:E,tgt:TG,fov:46,shadow:{c:[E[0]+6,0,-4],r:16}}));canal(t,{bridge:8});
 for(let i=0;i<5;i++){const x=-12+i*3.2+t*1.3*(i%2?1:-1);(i%2?dwoman:dman)(xf([x,0,-4.4+(i%2)*.6],[0,i%2?Math.PI/2:-Math.PI/2,0]),i,{walk:1,phase:t*6.3+i});}
 windmill(xf([30,0,-22]),t);}
// 3. flower stall ignored; everyone heads into the tavern
function sStall(t){const k=ease(ss(0,3.8,t));const E=[lerp(3.4,2.4,k),lerp(2.3,2.1,k),lerp(2.4,1.6,k)],TG=[lerp(-.4,-.9,k),1.2,-4.2];env(D({eye:E,tgt:TG,fov:46,desat:.3,shadow:{c:[0,0,-4],r:8}}));canal(t,{boats:false});
 // stall at x=-1.5, z=-3.6
 const SP=xf([-1.6,0,-3.3],[0,.25,0]);draw(BOX,{P:SP,p:[0,.75,0],s:[1.8,.08,.8],c:[.5,.35,.2],pat:2,patS:3});for(const[x,z]of[[-.85,-.35],[.85,-.35],[-.85,.35],[.85,.35]])draw(BOX,{P:SP,p:[x,.37,z],s:[.07,.74,.07],c:[.4,.28,.16]});
 for(const x of[-.85,.85])draw(BOX,{P:SP,p:[x,1.5,-.35],s:[.06,1.5,.06],c:[.4,.28,.16]});draw(BOX,{P:SP,p:[0,2.25,0],r:[.35,0,0],s:[2.0,.05,1.0],c:[.9,.86,.75],pat:2,patS:6});
 const cols=[[.9,.15,.18],[.98,.82,.15],[.95,.5,.6],[.95,.45,.12]];for(let i=0;i<12;i++){const x=-.7+(i%6)*.28,z=-.2+Math.floor(i/6)*.32;draw(CYL,{P:SP,p:[x,.79,z],s:[.08,.12,.08],c:[.66,.38,.24]});tulip(cxf(SP,xf([x,.9,z])),{k:.8,c:cols[i%4],sway:Math.sin(t*1.5+i)*.05});}
 dwoman(cxf(SP,xf([.3,0,-.9],[0,0,0])),1,{armR:[-.9,0,.2],elbowR:.8,head:[0,.4*Math.sin(t*.9),0]});
 for(let i=0;i<4;i++){const x=lerp(6+i*1.4,1.4+i*.5,ss(0,3.8,t)*.9);dman(xf([x,0,-4.2+(i%2)*.4],[0,-Math.PI/2-.3,0]),i+1,{walk:1,phase:t*6.2+i*1.3});}
 // tavern sign on the house behind
 draw(BOX,{p:[2.6,3.1,-4.7],s:[.08,.08,.9],c:[.2,.16,.12]});draw(BOX,{p:[2.6,2.7,-4.35],s:[.06,.6,.8],c:[.85,.7,.35],g:.6,gold:.7});}
// 4. winter: bulbs under the snowy ground (cutaway)
function sWinter(t){const k=ease(ss(0,2.6,t));const E=[lerp(1.6,.9,k),lerp(1.1,.75,k),lerp(3.2,2.4,k)],TG=[0,.0,0];env(D({eye:E,tgt:TG,fov:44,sky:[.88,.9,.95],skyTop:[.55,.65,.82],clouds:.8,sunC:[.82,.84,.9],shadow:{c:[0,0,-1],r:4}}));
 // soil block: top at y=0, front face at z=0.0
 draw(BOX,{p:[0,-.8,-4],s:[16,1.6,8],c:[.38,.26,.16],pat:7,patS:2});draw(BOX,{p:[0,.04,-4],s:[16,.1,8],c:[.97,.98,1],g:.3});draw(BOX,{p:[0,-.5,-60],s:[200,1.1,104],c:[.96,.97,1],g:.2});draw(BOX,{p:[0,-1.7,-3],s:[16,.2,10],c:[.3,.2,.12]});
 for(let i=0;i<7;i++){const x=-1.5+i*.5;bulb(cxf(xf([x,-.42,.05]),xf([0,0,0]),{gold:.7}),1.3,{gold:.7,shoot:.4+.2*Math.sin(i)});draw(SPH,{p:[x,-.2,-.3-i%2*.4],s:[.05,.02,.05],c:[.98,.98,1]});}
 dwoman(xf([1.8,0,-2.4],[0,-.6,0]),3,{coat:[.3,.25,.22],longcoat:1});snow(t,[0,0,-.6],140,2.4);}
// 5. tavern: traders trade paper promises
function sTavern(t){const k=ease(ss(0,3.6,t));const E=[lerp(2.9,2.2,k),lerp(1.6,1.45,k),lerp(-.3,-.8,k)],TG=[0,1.0,-1.0];env(IN({eye:E,tgt:TG,fov:44,plP:[.4,2.6,.6],plR:9,shadow:{c:[0,0,-1],r:4}}));tavern(t);
 table(xf([0,0,-1]),1.8,.9);benchS(xf([0,0,-1.75]),1.8);benchS(xf([0,0,-.25]),1.8);
 dman(xf([-.5,0,-1.65]),0,{sit:1,armR:[-1.2,0,.2],elbowR:1.1});dman(xf([.55,0,-1.65]),2,{sit:1,armL:[-1.2,0,-.2],elbowL:1.0,head:[0,-.3,0]});
 dman(xf([.1,0,-.35],[0,Math.PI,0]),3,{sit:1,armR:[-1.25,0,.25],elbowR:.7});
 mug(xf([-.7,.815,-.8]));mug(xf([.75,.815,-1.2]));candle(xf([.0,.815,-1.3]),t);coins(xf([.45,.815,-.85]),6,{});
 const hp=ss(1.2,2.6,t);const P=xf([lerp(-.35,.3,hp),.95+Math.sin(hp*Math.PI)*.12,-1.05],[-1.2,0,lerp(.2,-.2,hp)]);paper(cxf(P,xf([0,0,0]),{gold:.8}),{gold:.8});
 paper(xf([-.1,.82,-.7],[-Math.PI/2,0,.4]));}
// 6. the wind trade: contracts swirl in the wind past a windmill
function sWind(t){const k=ease(ss(0,2.5,t));const E=[lerp(-5,-3.5,k),lerp(1.6,1.9,k),lerp(9,7.5,k)],TG=[2,lerp(4.5,5.5,k),-6];env(D({eye:E,tgt:TG,fov:48,clouds:.65,shadow:{c:[0,0,-4],r:12}}));
 draw(BOX,{p:[0,-.5,0],s:[200,1,200],c:[.45,.6,.3],pat:1,patS:1});windmill(xf([3,0,-8]),t*2.2,{spd:1.3});
 for(let j=0;j<6;j++)for(let i=0;i<14;i++)tulip(xf([-6+i*.7+(j%2)*.3,0,2-j*.8]),{lod:1,k:1.4,c:[[.9,.15,.18],[.98,.82,.15]][j%2]});
 for(let i=0;i<9;i++){const ph=(t*.32+i/9)%1;const a=i*2.1+t*(1.2+i*.1);const P=xf([-3+ph*7+Math.sin(a)*.8,1+ph*5+Math.cos(a*1.3)*.6,1-ph*5],[a,a*.7,a*1.3]);paper(cxf(P,xf([0,0,0]),{gold:.5}),{gold:.5,k:2.2});}
 dman(xf([-1.6,0,3.4],[0,.5,0]),0,{armR:[-2.5,0,.6],elbowR:.3,head:[-.3,0,0]});}
// 7. a chain of resales: each one pays more (coin piles grow)
function sChain(t){const k=ease(ss(0,4.9,t));const E=[lerp(6.0,5.2,k),lerp(2.3,2.0,k),lerp(-.4,-1.2,k)],TG=[lerp(-.6,.6,k),1.15,-3.7];env(D({eye:E,tgt:TG,fov:46,desat:.45,shadow:{c:[0,0,-3.6],r:7}}));canal(t,{boats:false});
 const N=5;const hop=t/.95;for(let i=0;i<N;i++){const x=-3.4+i*1.7;(i%2?dwoman:dman)(xf([x,0,-3.8],[0,.5,0]),i,{armR:Math.abs(hop-i)<.7?[-1.3,0,-.4]:[-.2,0,.1],elbowR:.5,head:[0,.3,0]});
  draw(CYL,{p:[x+.5,0,-3.2],s:[.22,.04,.22],c:[.42,.3,.2]});coins(xf([x+.5,.04,-3.2]),3+i*5,{});}
 const h=clamp(hop,0,N-1),i0=Math.floor(h),f=ease(h-i0);const x=-3.4+(i0+f)*1.7+.35;const P=xf([x,1.25+Math.sin(f*Math.PI)*.35,-3.45],[0,.5,Math.sin(t*3)*.15]);paper(cxf(P,xf([0,0,0]),{gold:1}),{gold:1,k:1.4});}
// 8. ten sales in a single day: clock spins, contract zips table to table
function wallClock(P,t,sp){draw(CYL,{P,r:[Math.PI/2,0,0],s:[.42,.06,.42],c:[.95,.92,.84]});draw(CYL,{P,r:[Math.PI/2,0,0],p:[0,0,-.01],s:[.47,.05,.47],c:[.4,.26,.14]});
 for(let i=0;i<12;i++){const a=i/12*6.283;draw(BOX,{P,p:[Math.sin(a)*.35,Math.cos(a)*.35,.04],r:[0,0,-a],s:[.025,.07,.01],c:[.15,.12,.1],noInk:1});}
 const hA=t*sp/12,mA=t*sp;draw(BOX,{P,p:[Math.sin(hA)*.1,Math.cos(hA)*.1,.05],r:[0,0,-hA],s:[.035,.22,.01],c:[.1,.08,.06],noInk:1});draw(BOX,{P,p:[Math.sin(mA)*.15,Math.cos(mA)*.15,.06],r:[0,0,-mA],s:[.025,.32,.01],c:[.1,.08,.06],noInk:1});}
function sCount(t){const k=ease(ss(0,3.3,t));const E=[lerp(.3,1.2,k),lerp(2.6,2.4,k),lerp(4.6,4.1,k)],TG=[0,1.3,-1.2];env(IN({eye:E,tgt:TG,fov:46,plP:[0,2.8,.6],plR:10,shadow:{c:[0,0,-1],r:5}}));tavern(t,{fire:false});
 wallClock(xf([-.2,2.75,-2.95]),t,9);const TB=[[-2.2,-1.4],[0,-1.4],[2.2,-1.4],[-1.1,.4],[1.1,.4]];
 TB.forEach(([x,z],i)=>{table(xf([x,0,z]),1.3,.8);for(const sd of[-1,1])dman(xf([x+sd*.45,0,z-.65],[0,0,0]),i+sd+2,{sit:1,armR:[-1.1,0,.2],elbowR:.9,head:[0,Math.sin(t*2+i)*.25,0]});benchS(xf([x,0,z-.75]),1.3);});
 const hop=ss(.2,3.1,t)*9;const i0=Math.floor(Math.min(hop,8.999)),f=ease(hop-i0);const a=TB[[0,1,2,4,3,0,1,2,4,3][i0]],b=TB[[1,2,4,3,0,1,2,4,3,0][i0]];
 const P=xf([lerp(a[0],b[0],f),.95+Math.sin(f*Math.PI)*.9,lerp(a[1],b[1],f)+.05],[-1.1,t*4,0]);paper(cxf(P,xf([0,0,0]),{gold:1}),{gold:1});
 if(t>.2)camPlaque(E,TG,2.6,0,.62,.2,Math.min(10,1+Math.floor(hop+.001)),2,'SALES IN ONE DAY');}
// 9. the flamed tulip close-up (studio orbit)
function sFlame(t){const a=.5-t*.18;const R=lerp(.95,.72,ease(ss(0,5,t)));const E=[Math.sin(a)*R,lerp(.7,.62,ss(0,5,t)),Math.cos(a)*R],TG=[0,.55,0];
 env({noSky:1,bg:[.93,.88,.78],sky:[.95,.92,.86],gnd:[.6,.55,.5],sunC:[.75,.7,.62],sunD:[-.4,.7,.6],fog:[.93,.88,.78],fogD:.0,eye:E,tgt:TG,fov:38,plP:[.6,1.4,1],plC:[1,.95,.85],plR:5,shadow:{c:[0,0,0],r:1.2},dof:[R,1.0]});
 draw(CYL,{p:[0,-.2,0],s:[.9,.2,.9],c:[.85,.8,.72],pat:6});draw(CYL,{p:[0,0,0],s:[.14,.16,.14],c:[.66,.38,.24],g:.3});draw(CYL,{p:[0,.16,0],s:[.13,.005,.13],c:[.25,.18,.12],noInk:1});
 tulip(cxf(xf([0,.16,0],[0,t*.15,0]),xf([0,0,0]),{gold:.5}),{k:.85,h:.36,leafK:.55,tex:{key:'flr',c:FLR},gold:.5,open:.25,sway:Math.sin(t*.8)*.03});
 if(t>2.2){const b=ease(ss(2.2,3.4,t));tulip(xf([-.45,lerp(-.4,.0,b),-.4]),{k:.8,h:.4,tex:{key:'flp',c:FLP},open:.2,noLeaf:1});tulip(xf([.42,lerp(-.4,.0,b),-.45]),{k:.75,h:.42,tex:{key:'flr',c:FLR},open:.2,noLeaf:1});}
 petals(t,[0,.2,0]);}
// 10. grower puzzled in the spring field: one striped flower among plain ones
function sGrower(t){const k=ease(ss(0,2.4,t));const E=[lerp(2.6,2.0,k),lerp(1.7,1.4,k),lerp(3.2,2.6,k)],TG=[.2,.6,0];env(D({eye:E,tgt:TG,fov:44,desat:.35,shadow:{c:[0,0,0],r:5}}));
 draw(BOX,{p:[0,-.5,0],s:[200,1,200],c:[.42,.58,.28],pat:1,patS:1});for(let j=0;j<6;j++)draw(BOX,{p:[0,.02,-j*.9+1.2],s:[30,.06,.5],c:[.4,.28,.18],pat:7});
 for(let j=0;j<6;j++)for(let i=0;i<22;i++){const x=-6+i*.55,z=1.2-j*.9;if(Math.abs(x)<.3&&j==1)continue;const near=Math.hypot(x-E[0],z-E[2])<4.5;tulip(xf([x,0,z]),{lod:!near,k:1.1,c:[[.9,.15,.18],[.98,.82,.15],[.95,.48,.15]][j%3],sway:Math.sin(t*1.4+i)*.04});}
 tulip(cxf(xf([0,0,.3]),xf([0,0,0]),{gold:.8}),{k:1.3,tex:{key:'flr',c:FLR},gold:.8,sway:Math.sin(t)*.03});
 dman(xf([-.8,0,-.2],[0,.9,0]),3,{coat:[.35,.3,.22],jacket:false,apron:[.9,.87,.78],hat:'flat',armR:[-2.4,0,.5],elbowR:2.0,head:[.35,.25*Math.sin(t*1.2),0],worry:.8});
 windmill(xf([-8,0,-16]),t);}
// 11. the Haarlem auction (wide, then close on the auctioneer)
function auctionRoom(t){tavern(t,{fire:false});table(xf([0,0,-2.0]),2.0,.8,[.38,.24,.14]);cushion(xf([.5,.815,-2.0]));draw(BOX,{p:[-.5,.83,-2.0],s:[.5,.05,.35],c:[.4,.26,.14]});
 for(let r=0;r<3;r++){benchS(xf([0,0,.2+r*1.1]),3.4);}}
function crowd(t,o){o=o||{};for(let i=0;i<12;i++){const r=Math.floor(i/4),c=i%4;const x=-1.35+c*.9+(r%2)*.12;const P=xf([x,0,.32+r*1.1],[0,Math.PI+(x*.05),0]);
 const arms=o.cross?{armR:[-1.0,0,-.9],elbowR:1.6,armL:[-1.0,0,.9],elbowL:1.6}:(o.bid&&i%3==1?{armR:[-2.8,0,.3],elbowR:.2}:{});(i%3==2?dwoman:dman)(P,i,Object.assign({sit:1,head:[o.down&&i%2?.35:-.05,o.look?Math.sin(t*1.3+i)*.35:0,0]},arms));}}
function sAuction(t){if(t<3.4){const k=ease(ss(0,3.4,t));const E=[lerp(-2.6,-1.6,k),lerp(2.6,2.3,k),lerp(4.6,4.0,k)],TG=[0,1.1,-1.2];env(IN({eye:E,tgt:TG,fov:46,plP:[0,3,-.5],plR:10,shadow:{c:[0,0,-.5],r:5}}));auctionRoom(t);crowd(t,{bid:t<2.2});
  person(xf([0,0,-2.6]),{coat:[.12,.12,.14],shirt:[.97,.96,.94],moustache:1,beard:1,hat:'flat',hatc:[.1,.09,.08],seed:9,armR:[-2.6,0,.3],elbowR:.4});bulb(cxf(xf([BX,2.15,-2.4]),xf([0,0,0]),{gold:1}),1.3,{gold:1});}
 else{const lt=t-3.4;const k=ease(ss(0,2.7,lt));const E=[lerp(.9,.6,k),lerp(1.7,1.75,k),lerp(.2,-.6,k)],TG=[0,1.65,-2.6];env(IN({eye:E,tgt:TG,fov:40,plP:[.5,2.8,-1],plR:8,shadow:{c:[0,0,-2],r:3},dof:[Math.hypot(...sub(E,TG)),1.2]}));auctionRoom(t);
  person(xf([0,0,-2.6]),{coat:[.12,.12,.14],shirt:[.97,.96,.94],moustache:1,beard:1,hat:'flat',hatc:[.1,.09,.08],seed:9,armR:[-2.6,0,.3],elbowR:.4,head:[-.1,.3*Math.sin(lt*1.5),0]});bulb(cxf(xf([BX,2.15,-2.4]),xf([0,0,0]),{gold:1}),1.3,{gold:1});}}
const BX=.3;
// 12. silence: nobody bids
function sSilence(t){const k=ease(ss(0,2.6,t));const E=[lerp(-.4,.3,k),lerp(1.8,1.7,k),lerp(-2.0,-1.7,k)],TG=[0,1.0,1.4];env(IN({eye:E,tgt:TG,fov:46,desat:.4,plP:[0,3,0],plR:10,shadow:{c:[0,0,1],r:4}}));auctionRoom(t);crowd(t,{down:1,look:1});
 if(t>.3)camPlaque(E,TG,2.2,0,.25,.18,0,1,'BIDS');}
// 13. panic spreads town to town (table map)
const TOWNS=[['HAARLEM',4.64,52.38,0,'right'],['AMSTERDAM',4.9,52.37,.35,'left'],['LEIDEN',4.49,52.16,.55,'left'],['ALKMAAR',4.75,52.63,.7,'left'],['UTRECHT',5.12,52.09,.95,null],['ENKHUIZEN',5.29,52.7,1.15,null],['ROTTERDAM',4.48,51.92,1.25,'left']];
const MAPC=document.createElement('canvas');MAPC.width=900;MAPC.height=1100;
function mapXY(lo,la){return[(lo-3.85)/(5.65-3.85)*900,(52.98-la)/(52.98-51.82)*1100];}
const SEA=[[3.0,51.0],[4.0,51.0],[4.0,51.9],[4.12,51.99],[4.25,52.11],[4.4,52.23],[4.5,52.33],[4.56,52.45],[4.6,52.6],[4.65,52.78],[4.72,52.93],[4.8,53.5],[3.0,53.5]];
const ZZ=[[4.85,53.5],[4.95,52.95],[5.0,52.8],[5.32,52.73],[5.12,52.62],[5.08,52.5],[5.0,52.42],[5.22,52.34],[5.45,52.3],[6.5,52.35],[6.5,53.5]];
function drawMap(tt){const g=MAPC.getContext('2d');g.fillStyle='#e9dcb8';g.fillRect(0,0,900,1100);
 const poly=(P,fc)=>{g.beginPath();P.forEach(([x,y],i)=>{const[X,Y]=mapXY(x,y);i?g.lineTo(X,Y):g.moveTo(X,Y);});g.closePath();g.fillStyle=fc;g.fill();g.strokeStyle='#5a4a2a';g.lineWidth=4;g.stroke();};
 poly(SEA,'#9cc6dc');poly(ZZ,'#9cc6dc');{const[X,Y]=mapXY(4.66,52.3);g.beginPath();g.ellipse(X,Y,60,70,-.5,0,6.283);g.fillStyle='#9cc6dc';g.fill();g.stroke();}
 g.fillStyle='rgba(90,74,42,.5)';g.font='italic 600 34px Cinzel';g.textAlign='center';{const[X,Y]=mapXY(4.15,52.55);g.fillText('NORTH SEA',X,Y);}
 const[hx,hy]=mapXY(4.64,52.38);for(let r=0;r<3;r++){const rr=((tt*.55+r/3)%1);g.strokeStyle=`rgba(60,40,20,${.6*(1-rr)})`;g.lineWidth=6;g.beginPath();g.arc(hx,hy,rr*800,0,6.283);g.stroke();}
 TOWNS.forEach(([n,lo,la,d,al])=>{const[X,Y]=mapXY(lo,la);const hit=ss(d,d+.25,tt);g.fillStyle=hit>.5?'#4a4038':'#ffb52e';g.beginPath();g.arc(X,Y,18,0,6.283);g.fill();g.strokeStyle='#2a2118';g.lineWidth=3;g.stroke();
  if(hit>.5){g.strokeStyle='#f0e6d0';g.lineWidth=5;g.beginPath();g.moveTo(X-9,Y-9);g.lineTo(X+9,Y+9);g.moveTo(X+9,Y-9);g.lineTo(X-9,Y+9);g.stroke();}
  g.fillStyle='#2a2118';g.font='700 36px Cinzel';g.textAlign=al||'center';g.fillText(n,X+(al==='right'?-28:al==='left'?28:0),Y+(al?12:-30));});
 g.strokeStyle='#8a6a3a';g.lineWidth=14;g.strokeRect(7,7,886,1086);}
function sMap(t){const k=ease(ss(0,2.45,t));const E=[lerp(.3,0,k),lerp(2.6,2.2,k),lerp(1.3,1.1,k)],TG=[0,.8,-.05];env(IN({eye:E,tgt:TG,fov:42,plP:[.3,2.4,.8],plR:6,shadow:{c:[0,.8,0],r:2}}));
 draw(BOX,{p:[0,-.5,0],s:[12,1,12],c:[.5,.36,.22],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.2],s:[12,5,.2],c:[.82,.76,.62],pat:6});table(xf([0,0,0]),1.8,1.4);
 drawMap(t*.9);dynTex('mapdyn',MAPC);draw(QUAD,{p:[0,.82,0],r:[-Math.PI/2,0,0],s:[1.0,1.22,1],c:[1,1,1],tex:3,u:1});candle(xf([.75,.815,-.5]),t);}
// 14. contracts become worthless paper: thrown into the canal
function sWorthless(t){const k=ease(ss(0,3.4,t));const E=[lerp(3.4,4.4,k),lerp(2.6,3.2,k),lerp(5.4,6.6,k)],TG=[0,1.0,0];env(D({eye:E,tgt:TG,fov:44,desat:.5,clouds:.8,skyTop:[.5,.6,.75],shadow:{c:[0,0,-2],r:8}}));canal(t,{boats:false});
 dman(xf([0,0,-2.7],[0,.2,0]),0,{armR:[-2.9+Math.max(0,.6-t)*2,0,.4],elbowR:.2,armL:[-2.6,0,-.4],elbowL:.3});
 for(let i=0;i<10;i++){const ph=clamp((t-.15-i*.06)/2.4,0,1);const a=i*1.9;const x=Math.sin(a)*1.2*ph+(i-5)*.15*ph,y=2.0+ph*1.6-ph*ph*3.9,z=-2.6+ph*2.4+Math.cos(a)*.4*ph;
  const P=xf([x,Math.max(y,-.98),z],[a+t*(1+i*.2)*(y>-.98?1:0),a,t*(.6+i*.1)*(y>-.98?1:0)+(y>-.98?0:Math.PI/2)]);paper(cxf(P,xf([0,0,0]),{gold:Math.max(0,.9-ph*1.1)}),{gold:Math.max(0,.9-ph*1.1)});}
 for(let i=0;i<3;i++)dman(xf([-3.4+i*.9,0,-4.0],[0,-Math.PI/2,0]),i+2,{walk:1,phase:t*6+i,head:[.3,0,0]});}
// 15. 1927: Dorothy Cayley in the lab
function lab(t){draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.62,.6,.56],pat:6,patS:1.6});draw(BOX,{p:[0,2.4,-2.4],s:[12,5,.2],c:[.88,.88,.82],pat:6});draw(BOX,{p:[-3.4,2.4,0],s:[.2,5,10],c:[.86,.86,.8],pat:6});
 draw(BOX,{p:[.9,2.3,-2.28],s:[1.8,1.8,.05],c:[.72,.84,.96],u:1,noInk:1});draw(BOX,{p:[.9,2.3,-2.22],s:[1.8,.04,.04],c:[.9,.9,.86]});draw(BOX,{p:[.9,2.3,-2.26],s:[1.95,1.95,.03],c:[.9,.9,.86]});draw(BOX,{p:[.9,2.3,-2.22],s:[.05,1.8,.04],c:[.9,.9,.86]});
 draw(BOX,{p:[0,.85,-1.2],s:[3.6,.08,1.0],c:[.3,.3,.32],g:.5});draw(BOX,{p:[0,.42,-1.2],s:[3.5,.84,.95],c:[.55,.42,.28],pat:2,patS:2});
 const MP=xf([-.3,.89,-1.2]);draw(BOX,{P:MP,p:[0,.02,0],s:[.22,.04,.28],c:[.12,.12,.14],g:.6});draw(BOX,{P:MP,p:[0,.2,-.09],r:[.2,0,0],s:[.06,.34,.06],c:[.15,.15,.18],g:.6});draw(BOX,{P:MP,p:[0,.14,0],s:[.14,.02,.14],c:[.2,.2,.22]});
 draw(CYL,{P:MP,p:[0,.2,.0],s:[.035,.2,.035],c:[.18,.18,.2],g:.8});draw(CYL,{P:MP,p:[0,.38,-.02],r:[.35,0,0],s:[.03,.16,.03],c:[.18,.18,.2],g:.8});
 for(let i=0;i<4;i++){const x=.5+i*.32;draw(CYL,{p:[x,.89,-1.4],s:[.07,.1,.07],c:[.66,.38,.24]});tulip(xf([x,.99,-1.4]),{k:.7,tex:i%2?{key:'flr',c:FLR}:undefined,c:[.9,.15,.18]});}
 for(let i=0;i<3;i++){draw(CYL,{p:[-1.3+i*.22,.89,-1.5],s:[.05,.18,.05],c:[.7,.88,.95],a:.5,u:1,noInk:1,noShadow:1});draw(CYL,{p:[-1.3+i*.22,.89,-1.5],s:[.045,.08,.045],c:[[.4,.8,.5],[.9,.7,.3],[.5,.6,.9]][i],u:1,noInk:1});}
 draw(BOX,{p:[2.6,1.5,-2.0],s:[1.2,3,.5],c:[.5,.38,.25],pat:2,patS:2});for(let y=0;y<4;y++)for(let b=0;b<5;b++)draw(BOX,{p:[2.15+b*.2,.6+y*.7,-1.9],s:[.16,.5,.3],c:[[.5,.2,.18],[.2,.3,.45],[.3,.4,.25]][(b+y)%3]});}
function cayley(P,o){return person(P,Object.assign({female:1,coat:[.97,.97,.95],longcoat:1,dress:[.3,.3,.36],hairStyle:'bun',hair:HAIRS[2],seed:77},o||{}));}
function sLab(t){if(t<2.75){const k=ease(ss(0,2.75,t));const E=[lerp(2.6,2.0,k),lerp(2.0,1.8,k),lerp(2.8,2.2,k)],TG=[-.2,1.2,-1.2];env(IN({eye:E,tgt:TG,fov:44,sky:[.92,.92,.9],sunC:[.85,.85,.82],plP:[.5,3,0],plC:[1,.98,.92],plR:10,shadow:{c:[0,0,-1],r:4}}));lab(t);
  cayley(cxf(xf([-.3,0,-.5],[0,Math.PI,0]),xf([0,0,0]),{gold:.55}),{lean:.25,armR:[-1.2,0,-.2],elbowR:1.2,armL:[-1.2,0,.2],elbowL:1.2,head:[.35,0,0]});}
 else{const lt=t-2.75;const k=ease(ss(0,2.95,lt));const E=[lerp(2.0,1.6,k),lerp(1.5,1.4,k),lerp(.7,.35,k)],TG=[.5,1.1,-1.3];env(IN({eye:E,tgt:TG,fov:40,sky:[.92,.92,.9],sunC:[.85,.85,.82],plP:[.5,3,0],plC:[1,.98,.92],plR:10,shadow:{c:[0,0,-1],r:3},dof:[Math.hypot(...sub(E,TG)),.8]}));lab(t);
  cayley(xf([-.3,0,-.5],[0,Math.PI,0]),{lean:.25,armR:[-1.2,0,-.2],elbowR:1.2,armL:[-1.2,0,.2],elbowL:1.2,head:[.35,0,0]});
  for(let i=0;i<4;i++){const x=.5+i*.32;tulip(cxf(xf([x,.99,-1.4]),xf([0,0,0]),{gold:i%2?.7:0}),{k:.7,tex:i%2?{key:'flr',c:FLR}:undefined,c:[.9,.15,.18],gold:i%2?.7:0});}}}
// 16. aphids carry the virus into the plant (macro)
function aphid(P,t,s){const B=cxf(P,xf([0,0,0]));draw(SPH,{P:B,p:[0,0,0],s:[.022,.016,.034],c:[.45,.72,.3],g:.5});draw(SPH,{P:B,p:[0,.002,.03],s:[.012,.011,.012],c:[.38,.6,.25]});
 for(let i=0;i<3;i++)for(const sd of[-1,1]){const w=Math.sin(t*14+i*2+sd)*.3;draw(CYL,{P:B,p:[sd*.015,-.004,-.012+i*.013],r:[0,0,sd*(1.9+w*.2)],s:[.0018,.024,.0018],c:[.25,.4,.18],noInk:1});}
 for(const sd of[-1,1])draw(CYL,{P:B,p:[sd*.005,.006,.04],r:[1.2,0,sd*.4],s:[.0015,.03,.0015],c:[.25,.4,.18],noInk:1});}
function sAphid(t){const k=ease(ss(0,4,t));const E=[lerp(.6,.42,k),lerp(.4,.46,k),lerp(.72,.52,k)],TG=[0,lerp(.3,.38,k),0];env(D({eye:E,tgt:TG,fov:40,clouds:.6,dof:[Math.hypot(...sub(E,TG)),.18],shadow:{c:[0,.3,0],r:.6},fogD:.0}));
 draw(BOX,{p:[0,-.5,0],s:[40,1,40],c:[.42,.58,.28],pat:1,patS:3});for(let i=0;i<10;i++)tulip(xf([-1.5+i*.35,0,-1.2-(i%2)*.5]),{k:1.1,lod:1,c:[.9,.15,.18]});
 const striped=t>2.1;tulip(xf([0,0,0]),{k:1.15,tex:striped?{key:'flr',c:FLR}:undefined,c:[.88,.14,.17],gold:striped?.6:0});
 for(let i=0;i<3;i++){const y=.15+i*.07+Math.sin(t*.8+i)*.006;{const a=.75+(i-1)*.7;aphid(xf([Math.sin(a)*.019,.3+i*.05+Math.sin(t*.8+i)*.006,Math.cos(a)*.019],[-1.4,a,0],.7),t+i,1);}}
 for(let i=0;i<14;i++){const ph=((t*.35+i/14)%1);const y=.22+ph*.32;if(y>.5)continue;draw(SPHL,{p:[Math.sin(i*2.1+ph*6)*.009,y,.011+Math.cos(i)*.003],s:[.0045,.0045,.0045],c:[1,.75,.2],u:1,gold:1,noInk:1,noShadow:1});}
 if(t>1.9&&t<2.5){const a=1-Math.abs(t-2.2)/.3;draw(SPH,{p:[0,.52,0],s:[.09*a,.09*a,.09*a],c:[1,.9,.6],u:1,a:.5*a,noInk:1,noShadow:1});}}
// 17. beautiful but sick: glass planter cutaway, bulb shrinks, flower droops
function sDying(t){const k=ease(ss(0,3.4,t));const E=[lerp(1.1,.8,k),lerp(1.1,1.0,k),lerp(2.9,2.45,k)],TG=[0,.72,0];env(IN({eye:E,tgt:TG,fov:42,plP:[.4,1.8,1.2],plR:6,shadow:{c:[0,.3,0],r:1.4}}));
 draw(BOX,{p:[0,-.5,0],s:[12,1,12],c:[.55,.4,.26],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.2],s:[12,5,.2],c:[.82,.76,.62],pat:6});table(xf([0,-.5,0]),1.6,.9);
 // planter: wood frame, soil, glass front at z=.2
 draw(BOX,{p:[0,.48,-.05],s:[.9,.46,.46],c:[.5,.34,.2],pat:7,patS:3});for(const sd of[-1,1])draw(BOX,{p:[sd*.47,.48,0],s:[.05,.5,.52],c:[.5,.34,.2],pat:2,patS:4});draw(BOX,{p:[0,.24,0],s:[.99,.04,.52],c:[.5,.34,.2]});
 const dr=ease(ss(.4,3.2,t));const shr=1-.45*dr;bulb(cxf(xf([-.05,.3,.21]),xf([0,0,0]),{gold:.6}),1.7*shr,{gold:.6,c:mix3([.72,.52,.32],[.4,.32,.24],dr)});
 bulb(xf([.25,.3,.21]),.45,{c:[.7,.55,.36]});
 tulip(xf([0,.71,.02]),{k:.9,tex:{key:'flr',c:FLR},droop:dr*.9,sway:-dr*.25,open:.18+dr*.25});
 draw(BOX,{p:[0,.48,.26],s:[.92,.48,.01],c:[.8,.92,1],a:.07,u:1,noInk:1,noShadow:1});}
// 18. callback: the precious bulb, now just a sick onion
function sFinal(t){const k=ease(ss(0,3.3,t));const E=[lerp(.5,1.3,k),lerp(1.2,1.6,k),lerp(1.3,2.6,k)],TG=[.2,.9,-.3];env(IN({eye:E,tgt:TG,fov:42,desat:lerp(.2,.7,k),plP:[.5,2.6,1.4],plR:9,shadow:{c:[0,.8,0],r:2.5}}));wroom();
 table(xf([0,0,-.3]),2.4,1.2);cushion(xf([.45,.81,.05]));const g=lerp(1,.0,ss(.5,2.8,t));bulb(cxf(xf([.45,.92,.05],[0,t*.2,0]),xf([0,0,0]),{gold:g}),1.4,{gold:g});
 for(let i=0;i<10;i++){const x=-.95+(i%5)*.24,z=-.5-Math.floor(i/5)*.22;coins(xf([x,.82,z]),10,{});}
 for(let i=0;i<3;i++)paper(xf([-.6+i*.25,.825,.1+i*.05],[-Math.PI/2,0,.3*i-.3]));}
// 19. archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 draw(CYL,{p:[.3,.93,1.25],s:[.07,.1,.07],c:[.66,.38,.24]});tulip(xf([.3,1.03,1.25]),{k:.6,tex:{key:'flr',c:FLR}});paper(xf([-.35,.94,1.25],[-Math.PI/2,0,.3]));}
// ---------- timeline ----------
const S=[[0,1.9,sGlobe],[1.9,6.05,sBulb],[6.05,9.35,sCanal],[9.35,13.15,sStall],[13.15,15.75,sWinter],[15.75,19.35,sTavern],[19.35,21.85,sWind],[21.85,26.75,sChain],[26.75,30.05,sCount],[30.05,35.1,sFlame],[35.1,37.5,sGrower],[37.5,43.65,sAuction],[43.65,46.3,sSilence],[46.3,48.75,sMap],[48.75,52.15,sWorthless],[52.15,57.85,sLab],[57.85,61.9,sAphid],[61.9,65.3,sDying],[65.3,68.6,sFinal],[68.6,76.5,sArchive]];
const END=76.5;
const RIB=[[2.0,.12,'1636 – 1637'],[13.2,.1,'WINTER 1636'],[37.6,.13,'3 FEB 1637'],[52.2,.98,'1927']];
function ribbon2(T){ribbon(T,RIB,['1600','1930'],ss(1.8,2.3,T)*(1-ss(68.3,68.6,T)));}
function overlays(T,fn,lt){
 badge('HOLLAND','1637',LON,LAT,T,ss(1.8,2.3,T)*(1-ss(68.3,68.6,T)));
 ribbon2(T);
 if(fn===sGlobe)bigText([['1637',120,GOLD]],.2,1.85,T,560);
 seal(1,'THE MANIA',6.2,T);seal(2,'THE CRASH',37.62,T);seal(3,'THE SECRET',52.25,T);
 if(fn===sBulb)tag('ONE TULIP BULB',W/2,420,2.1,5.95,T,{size:40});
 if(fn===sCanal)tag('HOLLAND, 1637',W/2,420,7.5,9.25,T,{size:40});
 if(fn===sStall)tag('NOT BUYING FLOWERS',W/2,420,10.9,13.05,T,{size:38});
 if(fn===sWinter)tag('BULBS UNDERGROUND IN WINTER',W/2,420,13.35,15.7,T,{size:30});
 if(fn===sTavern)tag('PAPER PROMISES',W/2,420,16.0,19.3,T,{size:40});
 if(fn===sWind)tag('"WINDHANDEL" = WIND TRADE',W/2,420,19.55,21.8,T,{size:30,f:MF});
 if(fn===sChain)tag('RESOLD FOR MORE, AGAIN AND AGAIN',W/2,420,22.6,26.7,T,{size:28,f:MF});
 if(fn===sFlame)museum('"BROKEN" TULIPS','Flame-striped petals','the most prized of all',W/2+40,1010,30.5,34.9,T,'l');
 if(fn===sGrower)tag('WHAT CAUSED THE STRIPES?',W/2,420,35.3,37.45,T,{size:32});
 if(fn===sAuction&&lt<3.4)tag('A TULIP AUCTION, HAARLEM',W/2,420,38.9,40.85,T,{size:32});
 if(fn===sSilence)tag('NO ONE BIDS',W/2,420,44.0,46.25,T,{size:40});
 if(fn===sMap)tag('PANIC SPREADS',W/2,420,46.5,48.7,T,{size:40});
 if(fn===sWorthless)tag('WORTHLESS PAPER',W/2,420,49.4,52.1,T,{size:40});
 if(fn===sLab&&lt<2.75)museum('DOROTHY CAYLEY','Plant scientist, England','solved it in 1927',W/2+40,1010,52.9,55.0,T,'l');
 if(fn===sAphid)tag(T<60.0?'A VIRUS':'CARRIED BY APHIDS',W/2,420,58.05,61.85,T,{size:40});
 if(fn===sDying)tag('BEAUTIFUL, BUT DYING',W/2,420,62.6,65.25,T,{size:38});
 if(fn===sArchive){archiveCard([['AFTER THE CRASH'],'Historians later found almost no one','went bankrupt from the crash.','What broke was trust: buyers','simply refused to pay.'],68.9,T);outro(74.2,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
