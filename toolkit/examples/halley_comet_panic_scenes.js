// ===== THE 1910 COMET PANIC (Halley's Comet) — HistoryWithinSeconds =====
const SEAL_Y=640;
const SUBS=window.SUBS_DATA;
const LON=-40,LAT=35;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
const GOLDC=[.95,.72,.25];
const FLAT=(x,z)=>0;
function tree2(P,k,c,type){k=k||1;type=type||'broad';const v=Math.abs(Math.round((P.M[12]*7.3+P.M[14]*3.1)))%3;const tc=c||(type==='pine'?[.2,.42,.24]:[.32,.56,.24]);
 const key=type+v;const def=treeDef(type,v*3+1);
 const tm=propMesh('trunk'+key,trunkSDF(def),[-2,-.06,-2],[2,def.trunkH+1.8,2],.035);draw(tm,{P,s:[k,k,k],c:[.4,.28,.17],pat:2,patS:7});
 const cm=propMesh('can'+key,canopySDF(def,v*1.7),type==='pine'?[-1.5,.8,-1.5]:[-2.4,1.0,-2.4],type==='pine'?[1.5,4.6,1.5]:[2.4,4.0,2.4],.05);draw(cm,{P,s:[k,k,k],c:tc,g:.15});}
// ---------- twilight (bright) environments ----------
const DUSK={noSky:1,bg:null,sky:[.78,.8,.95],gnd:[.45,.42,.5],sunC:[.86,.82,.86],sunD:[-.4,.7,.6],fog:[.3,.36,.6],fogD:.004,toon:.15};
const DK=o=>Object.assign({},DUSK,o);
const IN=o=>Object.assign({noSky:1,sky:[.95,.88,.78],gnd:[.5,.44,.36],sunC:[.78,.72,.64],sunD:[-.3,.85,.4],fog:[.5,.46,.4],fogD:.01,plC:[1,.88,.66],plR:10,toon:.12},o);
const SKYT=mkCanvas(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1c2a5e');gr.addColorStop(.55,'#3f5594');gr.addColorStop(.85,'#8a7fb0');gr.addColorStop(1,'#e6a77e');g.fillStyle=gr;g.fillRect(0,0,w,h);});
const SKYDAWN=mkCanvas(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#4f7fc8');gr.addColorStop(.6,'#9ab8e0');gr.addColorStop(.9,'#f4cf9a');gr.addColorStop(1,'#ffb978');g.fillStyle=gr;g.fillRect(0,0,w,h);});
// big gradient sky card far behind the target, facing the camera
function skyCard(E,TG,tex,key){const f=norm(sub(TG,E));const yaw=Math.atan2(f[0],f[2]);const p=[E[0]+Math.sin(yaw)*260,E[1]+60,E[2]+Math.cos(yaw)*260];useTex(key||'sky',tex||SKYT);
 draw(QUAD,{p,r:[0,yaw+Math.PI,0],s:[900,700,1],c:[1,1,1],tex:3,u:1,noInk:1,noShadow:1,id:0});}
function starsSky(E,TG,n){const f=norm(sub(TG,E));const yaw=Math.atan2(f[0],f[2]);const R=rnd(3);for(let i=0;i<(n||70);i++){const a=yaw+(R()-.5)*1.6,el=.25+R()*.9;const d=240;draw(SPHL,{p:[E[0]+Math.sin(a)*d,E[1]+Math.tan(el)*d*.6,E[2]+Math.cos(a)*d],s:[.35,.35,.35],c:[1,1,.95],u:1,noShadow:1,noInk:1,id:0});}}
// comet: head at c, tail along dir; k = size
function comet(c,dir,k,o){o=o||{};const d=norm(dir);const glow=o.gold===undefined?1:o.gold;
 draw(SPH,{p:c,s:[.18*k,.18*k,.18*k],c:[1,.98,.9],u:1,noShadow:1,noInk:1,gold:glow});
 draw(SPH,{p:c,s:[.28*k,.28*k,.28*k],c:[1,.95,.8],u:1,a:.22,add:1,noShadow:1,noInk:1});
 const N=o.n||40;for(let i=1;i<=N;i++){const u=i/N;const L=(o.len||9)*k;const w=(.22+u*.95)*k;const p=[c[0]+d[0]*L*u,c[1]+d[1]*L*u,c[2]+d[2]*L*u];
  draw(SPH,{p,s:[w,w,w],c:mix3([1,.9,.65],[.6,.75,1],u),u:1,a:.07*(1-u)+.012,add:1,noShadow:1,noInk:1});}}
function skyComet(E,TG,off,k){const f=norm(sub(TG,E));const yaw=Math.atan2(f[0],f[2]);const a=yaw+(off||0);const D=150;
 const c=[E[0]+Math.sin(a)*D,E[1]+52,E[2]+Math.cos(a)*D];comet(c,[Math.cos(yaw)*.9,.42,-Math.sin(yaw)*.9],(k||1)*5.5,{len:8});}
// ---------- people (1910) ----------
function hatOn(P,BN,o){const H=boneXF(Object.assign({},P),BN,3);const c=o.c||[.12,.11,.12];const T=cxf(H,xf([0,1.7,-.005]));
 if(o.bowler){draw(CYL,{P:T,p:[0,-.02,0],s:[.15,.012,.16],c});draw(SPH,{P:T,p:[0,-.01,0],s:[.108,.1,.114],c,gold:o.gold});return;}
 if(o.lady){draw(CYL,{P:T,p:[0,-.03,0],s:[.26,.015,.26],c});draw(SPH,{P:T,p:[0,0,0],s:[.12,.08,.12],c});draw(SPH,{P:T,p:[.1,.04,.05],s:[.06,.04,.05],c:o.flower||[.9,.5,.55],noInk:1});return;}
 draw(CYL,{P:T,p:[0,-.02,0],s:[.17,.012,.18],c});draw(CYL,{P:T,p:[0,-.01,0],s:[.105,o.tall||.14,.11],c,gold:o.gold});draw(CYL,{P:T,p:[0,.005,0],s:[.108,.03,.113],c:o.band||[.05,.05,.05],noInk:1});}
const COATS=[[.28,.26,.3],[.38,.3,.24],[.22,.26,.34],[.3,.32,.28],[.42,.36,.3],[.2,.2,.24]];
const DRESS=[[.55,.3,.38],[.3,.42,.6],[.4,.5,.38],[.62,.52,.36],[.5,.35,.55]];
function citizen(P,i,o){o=o||{};const fem=i%3==1;let BN;
 if(fem){BN=person(P,Object.assign({female:1,dress:DRESS[i%5],coat:mix3(DRESS[i%5],[1,1,1],.35),hairStyle:'bun',hair:HAIRS[i%4],seed:30+i},o));if(o.hat!==false)hatOn(P,BN,{lady:1,c:[[.9,.88,.82],[.3,.25,.3],[.55,.45,.35]][i%3]});}
 else{BN=person(P,Object.assign({coat:COATS[i%6],shirt:[.95,.94,.9],tie:[[.5,.15,.15],[.15,.2,.4],[.1,.1,.12]][i%3],pants:mix3(COATS[i%6],[0,0,0],.2),moustache:i%2==0,hair:HAIRS[i%4],skin:SKINS[i%7==5?1:0],seed:30+i},o));if(o.hat!==false)hatOn(P,BN,{bowler:i%2==0,c:[[.15,.13,.12],[.35,.28,.2],[.22,.22,.24]][i%3],tall:.12});}
 return BN;}
// ---------- sets ----------
function streetSet(o){o=o||{};draw(BOX,{p:[0,-.5,0],s:[200,1,200],c:[.5,.48,.46],pat:7,patS:1.2});road(-40,3.2,40,3.2,5,FLAT,[.42,.4,.4]);
 const W=[[.82,.74,.62],[.66,.44,.36],[.75,.7,.62],[.6,.55,.5],[.78,.62,.46]];for(let i=0;i<7;i++)house(xf([-15+i*5,0,-3.6]),{w:4.6,d:5,floors:2,style:i%3==1?'brick':'plaster',wall:W[i%5],roof:[.3,.28,.32]});
 for(const x of[-14,-8,8,14])lamppost(xf([x,0,.9]),1);for(let i=0;i<3;i++){barrel(xf([-9+i*7,0,.8]));}fence(xf([-18,0,.6]),5);}
// house interior with window
function room(o){o=o||{};draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.5,.36,.24],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.4],s:[12,5,.2],c:o.wall||[.78,.68,.56],pat:6});draw(BOX,{p:[-3,2.4,0],s:[.2,5,10],c:o.wall||[.76,.66,.54],pat:6});
 draw(BOX,{p:[0,.5,-2.25],s:[12,1,.06],c:[.45,.3,.18],pat:2});}
// ================= SCENES =================
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
function stars(n,R,c0){const r=rnd(3);c0=c0||[0,0,0];for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.5)*2.4;draw(SPHL,{p:[c0[0]+Math.cos(a)*Math.cos(e)*R,c0[1]+Math.sin(e)*R,c0[2]+Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
// 0. globe with the comet streaking past
function sGlobe(t){const k=ease(ss(0,1.5,t));env({...SPACE,eye:[0,0,lerp(6.4,3.6,k)],tgt:[0,0,0],fov:40,bloom:.4});globe3D(xf([0,0,0]),LON,LAT,(1-k)*1.6,0);stars(90,40);
 comet([lerp(-2.4,1.2,ease(ss(0,1.5,t))),lerp(2.2,1.3,ease(ss(0,1.5,t))),-1.0],[-1,.5,-.3],.55,{len:7});}
// 1. a family seals the windows and keyholes; the comet through the window
function sSeal(t){let E,TG;if(t<2.9){const k=ease(ss(0,2.9,t));E=[lerp(1.6,1.1,k),1.6,lerp(2.6,2.0,k)];TG=[-.2,1.4,-2.2];}else{const k=ease(ss(2.9,5.4,t));E=[lerp(-.1,-.4,k),1.5,lerp(2.0,1.6,k)];TG=[-2.5,1.05,-.4];}
 env(IN({eye:E,tgt:TG,fov:46,plP:[.5,2.8,.5],shadow:{c:[-1,.5,-1.5],r:3.2},bloom:.25}));room({});
 // window with night sky + comet outside
 draw(BOX,{p:[-.3,1.65,-2.32],s:[1.5,1.7,.06],c:[.92,.9,.84]});useTex('sky',SKYT);draw(QUAD,{p:[-.3,1.65,-2.28],s:[1.32,1.52,1],c:[1,1,1],tex:3,u:1,noInk:1});
 comet([-.62,2.05,-2.27],[1,.5,0],.06,{len:9,n:14});draw(BOX,{p:[-.3,1.65,-2.26],s:[.05,1.52,.03],c:[.92,.9,.84]});draw(BOX,{p:[-.3,1.65,-2.26],s:[1.32,.05,.03],c:[.92,.9,.84]});
 // paper strips being pasted over the window edges
 const pst=ss(.4,2.4,t);for(let j=0;j<4;j++){const L=pst*1.5;const a=j<2;draw(BOX,{p:a?[-.3,j?2.48:.82,-2.255]:[j==2?-1.0:.4,1.65,-2.255],s:a?[L,.1,.01]:[.1,L*1.1,.01],c:[.96,.94,.86],noInk:1,gold:.5});}
 citizen(cxf(xf([.15,0,-1.75],[0,Math.PI+.15,0]),xf([0,0,0]),{gold:.5}),0,{gold:.5,hat:false,jacket:false,armR:[-2.4,0,.3],elbowR:.6,armL:[-2.0,0,-.4],elbowL:.9,head:[-.25,0,0]});
 // door + keyhole stuffed by a woman (second shot)
 draw(BOX,{p:[-2.88,1.1,-.6],s:[.06,2.2,1.0],c:[.42,.28,.16],pat:2,patS:4});draw(SPH,{p:[-2.83,1.0,-.25],s:[.03,.03,.03],c:[.85,.7,.3],g:.8});
 const stuff=ss(3.4,4.6,t);draw(BOX,{p:[-2.84,.9,-.25],s:[.03,.08*stuff+.001,.05*stuff+.001],c:[.95,.93,.88],gold:.8,noInk:1});
 citizen(cxf(xf([-2.4,0,-.25],[0,-Math.PI/2,0]),xf([0,0,0]),{gold:.5}),1,{gold:.5,hat:false,lean:.35,armR:[-1.2,0,.1],elbowR:.4,armL:[-1.0,0,-.1],elbowL:.6,head:[.3,0,0]});
 draw(CYL,{p:[1.6,.0,-1.2],s:[.3,.75,.3],c:[.4,.26,.15]});draw(CYL,{p:[1.6,.78,-1.2],s:[.04,.2,.04],c:[1,.85,.5],u:1});}
// 2. space: Halley's Comet on its long orbit
function sun(p,k){draw(SPH,{p,s:[k,k,k],c:[1,.85,.45],u:1,noShadow:1,noInk:1});}
function orbitDots(f,n,c,prog){for(let i=0;i<n;i++){const u=i/n;if(u>prog)break;const p=f(u);draw(SPHL,{p,s:[.05,.05,.05],c:c||GOLDC,u:1,noShadow:1,noInk:1});}}
const ORB=u=>{const a=u*Math.PI*2;return[Math.sin(a)*2.6,0,Math.cos(a)*9-7.6];};// sun at origin near perihelion end
function sOrbitIntro(t){const k=ease(ss(0,4.6,t));const E=[0,lerp(30,26,k),lerp(-2,-1,k)],TG=[0,0,-6.5];env({...SPACE,eye:E,tgt:TG,up:[0,0,-1],fov:44,bloom:.6});stars(140,60,E);
 sun([0,0,0],.55);// earth's near-circular orbit
 for(let i=0;i<60;i++){const a=i/60*6.283;draw(SPHL,{p:[Math.cos(a)*2.2,0,Math.sin(a)*2.2],s:[.03,.03,.03],c:[.5,.7,1],u:1,noShadow:1,noInk:1});}
 const ea=t*.3;globe3D(xf([Math.cos(ea)*2.2,0,Math.sin(ea)*2.2],[0,0,0],.22),LON,LAT,t,0);
 orbitDots(ORB,120,GOLDC,ss(.2,3.0,t));const u=.62+ss(0,4.6,t)*.2;const c=ORB(u);comet(c,norm(c),.45,{len:6});}
// 3. Earth will pass through the tail
function sTail(t){const k=ease(ss(0,3.7,t));const E=[lerp(1.0,.4,k),lerp(.6,.3,k),lerp(8.5,7.2,k)],TG=[-.4,.6,0];env({...SPACE,eye:E,tgt:TG,fov:44,bloom:.5});stars(140,50);
 globe3D(xf([0,0,0],[0,0,0],.8),LON,LAT,t*.2,0);const hx=lerp(-2.4,-1.7,k);comet([hx,2.6,-1.5],[.75,-.45,.45],.55,{len:9});}
// 4. Yerkes Observatory: dome at twilight, then the spectroscope
function observatory(t){draw(BOX,{p:[0,-.5,0],s:[200,1,200],c:[.42,.52,.36],pat:1,patS:1});road(-30,7,30,7,3,FLAT,[.5,.46,.4]);
 draw(BOX,{p:[0,2.2,0],s:[10,4.4,4.5],c:[.78,.66,.5],pat:3,patS:2});draw(BOX,{p:[0,4.6,0],s:[10.4,.4,4.9],c:[.85,.78,.66]});
 for(let i=0;i<6;i++)draw(BOX,{p:[-4+i*1.6,2.2,2.27],s:[.6,1.4,.06],c:[1,.85,.55],u:1,noInk:1});
 draw(CYL,{p:[3.2,0,0],s:[2.2,5.8,2.2],c:[.8,.68,.52],pat:3,patS:2});const op=ss(.3,1.6,t);
 draw(SPH,{p:[3.2,5.8,0],s:[2.35,2.35,2.35],c:[.78,.8,.84],g:.4,clip:[0,-1,0,-5.8]});draw(BOX,{p:[3.2,7.4,1.1],r:[-.6,0,0],s:[.7*op+.01,1.6,1.4],c:[.08,.08,.12],noInk:1});
 draw(CYL,{p:[3.2,6.4,.5],r:[-.65,0,0],s:[.32,3.2,.32],c:[.25,.28,.4],g:.5});
 for(let i=0;i<6;i++)tree2(xf([-12+i*4.8,0,-7-(i%2)*2]),1.2,[.2,.38,.26],'broad');}
function sYerkesOut(t){const k=ease(ss(0,2.4,t));const E=[lerp(-6,-4,k),lerp(3,4,k),lerp(16,13,k)],TG=[1.5,4,0];env(DK({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,0],r:10}}));skyCard(E,TG);starsSky(E,TG,60);observatory(t);skyComet(E,TG,.15,1);}
const SPEC=['#7b3fe4','#3f52e4','#3fa4e4','#3fe48a','#e4e43f','#e4a03f','#e4503f'];
function sSpectro(t){const k=ease(ss(0,5.3,t));const E=[lerp(1.6,1.1,k),lerp(1.7,1.55,k),lerp(2.4,1.8,k)],TG=[-.1,1.15,-.6];
 env(IN({eye:E,tgt:TG,fov:44,sky:[.85,.85,.95],plP:[.4,2.6,.6],plC:[.95,.9,.85],shadow:{c:[0,.8,-.6],r:2},bloom:.35,wall:0}));room({wall:[.4,.42,.55]});
 // bench + instrument
 draw(BOX,{p:[0,.8,-.6],s:[2.4,.08,1.0],c:[.4,.26,.15],pat:2,patS:2});draw(BOX,{p:[0,.4,-.6],s:[2.3,.75,.9],c:[.34,.22,.12],pat:2});
 draw(CYL,{p:[-.9,1.0,-.6],r:[0,0,Math.PI/2],s:[.07,.5,.07],c:[.7,.55,.25],g:.8});// collimator
 draw(PRISM,{p:[-.3,.84,-.6],s:[.22,.22,.18],c:[.85,.92,1],g:1});
 const on=ss(.6,1.6,t);draw(BOX,{p:[-.62,1.0,-.6],s:[.6,.012,.012],c:[1,1,.95],u:1,noShadow:1,noInk:1});
 // fan of colours onto a screen
 for(let i=0;i<7;i++){const a=-.18+i*.06;const L=.95*on;draw(BOX,{p:[-.3+Math.cos(a)*L/2+.1,1.0,-.6+Math.sin(a)*L/2],r:[0,-a,0],s:[L,.012,.02],c:hex(SPEC[i]),u:1,noShadow:1,noInk:1});}
 draw(BOX,{p:[.75,1.05,-.6],s:[.04,.5,.6],c:[.95,.95,.92]});for(let i=0;i<7;i++){const a=-.18+i*.06;draw(BOX,{p:[.72,1.0,-.6+Math.tan(a)*1.05],s:[.01,.18,.055],c:hex(SPEC[i]),u:1,gold:i==2?ss(2.6,3.4,t):0,noInk:1});}
 citizen(xf([-.75,0,-1.35],[0,.3,0]),3,{hat:false,coat:[.95,.95,.94],longcoat:1,armR:[-1.0,0,.2],elbowR:1.2,head:[.35,0,0]});
 // poison flask appears near the cyan line
 const fl=ss(4.2,5.0,t);if(fl>0){draw(SPH,{p:[.55,1.45,-.3],s:[.09*fl,.09*fl,.09*fl],c:[.3,.85,.6],g:.9,gold:.6});draw(CYL,{p:[.55,1.52,-.3],s:[.03*fl,.1*fl,.03*fl],c:[.3,.85,.6],g:.9});}}
function hex(h){return[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];}
// 5. Flammarion on a plinth
function flammarion(P,o){return person(P,Object.assign({coat:[.18,.16,.2],longcoat:1,shirt:[.95,.94,.9],tie:[.1,.1,.12],pants:[.2,.2,.24],hair:[.42,.4,.38],beard:1,moustache:1,seed:9},o||{}));}
function sFlam(t){const a=.5-t*.25;const R=lerp(3.5,2.9,ease(ss(0,3,t)));const E=[Math.sin(a)*R,1.75,Math.cos(a)*R],TG=[0,1.45,0];
 env(IN({eye:E,tgt:TG,fov:44,sky:[.72,.72,.86],sunC:[.6,.6,.7],fog:[.1,.12,.24],plP:[0,3.4,1],plC:[1,.9,.7],plR:5,shadow:{c:[0,.5,0],r:1.5},bloom:.3}));
 draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.5,.4,.32],pat:2,patS:1.3});draw(BOX,{p:[0,3,-4],s:[30,7,.3],c:[.14,.18,.34],pat:6,patS:.8});
 // starry painted wall: little stars + comet
 const R2=rnd(7);for(let i=0;i<40;i++)draw(SPHL,{p:[(R2()-.5)*10,1+R2()*4.5,-3.83],s:[.03,.03,.01],c:[1,.95,.8],u:1,noInk:1,noShadow:1});comet([-2.2,3.6,-3.8],[1,.35,0],.25,{len:9,n:16});
 draw(CYL,{p:[0,0,0],s:[.7,.4,.7],c:[.86,.84,.8],pat:6,patS:2});draw(CYL,{p:[0,.4,0],s:[.76,.05,.76],c:[.92,.9,.86]});
 flammarion(cxf(xf([0,.45,0],[0,t*.25-.3,0]),xf([0,0,0]),{gold:.4}),{gold:.4,armR:[-1.3,0,.5],elbowR:1.0,head:[-.15,0,0],mouthO:t>2&&t<4.5});
 draw(CONE,{p:[0,3.6,0],r:[Math.PI,0,0],s:[.9,1.6,.9],c:[1,.95,.8],u:1,a:.07,add:1,noInk:1,noShadow:1});}
// 6. newsboy with the headline
const NEWS=mkCanvas(512,700,(g,w,h)=>{g.fillStyle='#efe9da';g.fillRect(0,0,w,h);g.fillStyle='#1a1a1a';g.textAlign='center';g.font='700 44px Cinzel';g.fillText('EVENING EXTRA',256,70);g.fillRect(30,90,452,5);
 g.font='900 70px Montserrat';['COMET\'S','POISON','TAIL!'].forEach((l,i)=>g.fillText(l,256,190+i*78));g.fillRect(30,410,452,3);g.fillStyle='#555';for(let i=0;i<10;i++){g.fillRect(40+(i%2)*230,440+Math.floor(i/2)*44,200,12);g.fillRect(40+(i%2)*230,460+Math.floor(i/2)*44,170,10);}});
function paperQ(P,tex,o){o=o||{};const q=o.k||1;useTex(tex.key,tex.c);draw(QUAD,{P,s:[.22*q,.3*q,1],c:[1,1,1],tex:3,u:1,gold:o.gold,noShadow:1,noInk:1});draw(BOX,{P,p:[0,0,-.003],s:[.22*q,.3*q,.004],c:[.9,.88,.8],gold:o.gold});}
function sNews(t){const k=ease(ss(0,1.8,t));const E=[lerp(1.9,1.4,k),1.6,lerp(7.6,6.6,k)],TG=[1.0,1.7,2.4];env(DK({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,2],r:5}}));skyCard(E,TG);streetSet();skyComet(E,TG,.25,.7);
 const BN=citizen(xf([1,0,2.4],[0,0,0]),2,{bowler:false,armR:[-2.2,0,.3+.15*Math.sin(t*8)],elbowR:.8,mouthO:1,jacket:false,coat:[.4,.32,.25],shirt:[.85,.8,.7]});
 paperQ(xf([.9,2.25+.04*Math.sin(t*8),2.55],[0,0,.05*Math.sin(t*8)]),{key:'news',c:NEWS},{k:1.8,gold:.6});
 for(let i=0;i<3;i++)citizen(xf([-.6+i*1.5,0,3.6+(i%2)*.4],[0,Math.PI+(i-1)*.3,0]),i+3,{head:[.1,0,0]});}
// 7. comet pills, then gas masks
const PILLS=mkCanvas(512,160,(g,w,h)=>{g.fillStyle='#2c3e6a';g.fillRect(0,0,w,h);g.strokeStyle='#f0d68a';g.lineWidth=8;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#f6e6b4';g.textAlign='center';g.textBaseline='middle';g.font='900 58px Montserrat';g.fillText('COMET PILLS',w/2,h/2-10);g.font='700 26px Montserrat';g.fillText('25¢ · PROTECTION FROM THE TAIL',w/2,h/2+42);});
const MASKS=mkCanvas(512,160,(g,w,h)=>{g.fillStyle='#4a2a20';g.fillRect(0,0,w,h);g.strokeStyle='#f0d68a';g.lineWidth=8;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#f6e6b4';g.textAlign='center';g.textBaseline='middle';g.font='900 64px Montserrat';g.fillText('GAS MASKS',w/2,h/2+4);});
function stall(P,tex,key){draw(BOX,{P,p:[0,.5,0],s:[2.2,1.0,.8],c:[.55,.38,.22],pat:2,patS:3});draw(BOX,{P,p:[0,1.02,0],s:[2.3,.06,.9],c:[.6,.42,.25]});
 for(const sd of[-1,1])draw(CYL,{P,p:[sd*1.05,0,-.35],s:[.05,2.6,.05],c:[.45,.3,.18]});for(let j=0;j<5;j++)draw(BOX,{P,p:[-.9+j*.45,2.55,0],r:[-.25,0,0],s:[.45,.05,1.3],c:j%2?[.95,.92,.86]:[.75,.25,.22]});
 useTex(key,tex);draw(BOX,{P,p:[0,2.1,-.36],s:[1.7,.55,.04],c:[.3,.22,.14]});draw(QUAD,{P,p:[0,2.1,-.33],s:[1.62,.5,1],c:[1,1,1],tex:3,u:1,noInk:1});}
function pillBox(P,gold){draw(BOX,{P,s:[.1,.05,.07],c:[.92,.8,.45],gold});draw(BOX,{P,p:[0,.026,0],s:[.1,.004,.07],c:[.35,.45,.75],noInk:1,gold});}
function gasmask(P,BN){const H=boneXF(Object.assign({},P),BN,3);draw(SPH,{P:H,p:[0,1.6,.1],s:[.1,.08,.07],c:[.25,.27,.24],g:.4});draw(CYL,{P:H,p:[0,1.55,.17],r:[Math.PI/2,0,0],s:[.04,.08,.04],c:[.4,.42,.38],g:.6});
 for(const sd of[-1,1])draw(SPH,{P:H,p:[sd*.04,1.65,.12],s:[.025,.025,.01],c:[.75,.85,.9],g:1,noInk:1});}
function sPills(t){const mask=t>3.6;let E,TG;if(!mask){const k=ease(ss(0,3.6,t));E=[lerp(-1.2,-.7,k),1.9,lerp(4.8,3.9,k)];TG=[0,1.3,-.4];}else{const k=ease(ss(3.6,5.7,t));E=[lerp(1.2,.9,k),1.65,lerp(3.6,3.0,k)];TG=[.3,1.45,.0];}
 env(DK({eye:E,tgt:TG,fov:46,sunC:[.95,.9,.86],shadow:{c:[0,0,0],r:5}}));skyCard(E,TG);streetSet();skyComet(E,TG,-.2,.6);
 if(!mask){stall(xf([0,0,-.4]),PILLS,'pills');for(let i=0;i<8;i++)pillBox(xf([-.8+i*.22,1.08,-.3]),.4);
  citizen(xf([0,0,-1.0]),0,{hat:false,apron:[.95,.94,.9],armR:[-1.5,0,.2],elbowR:.4,mouthO:t>1&&t<3,head:[0,0,0]});
  const hand=ss(1.2,2.2,t);pillBox(xf([lerp(0,.1,hand),lerp(1.15,1.3,hand),lerp(-.3,.35,hand)]),.8);
  for(let i=0;i<3;i++)citizen(xf([-.9+i*.9,0,.6+(i%2)*.3],[0,Math.PI+(i-1)*.2,0]),i+1,{armR:i==1?[-1.4,0,.2]:undefined,elbowR:.3,head:[.1,0,0]});}
 else{stall(xf([1.2,0,-1.4],[0,-.3,0]),MASKS,'masks');const P0=xf([0,0,.2],[0,.5,0]);const BN=citizen(P0,0,{armR:[-1.6,0,.2],elbowR:2.0,armL:[-1.6,0,-.2],elbowL:2.0});gasmask(P0,BN);
  const P1=xf([.9,0,-.2],[0,-.3,0]);const B1=citizen(P1,1,{hat:true});gasmask(P1,B1);}}
// 8. comet insurance office
const INS=mkCanvas(768,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(240,210,130,1)';g.textAlign='center';g.textBaseline='middle';g.font='900 80px Montserrat';g.fillText('COMET',w/2,80);g.font='900 64px Montserrat';g.fillText('INSURANCE',w/2,165);g.fillRect(150,215,w-300,6);});
const POLICY=mkCanvas(512,700,(g,w,h)=>{g.fillStyle='#f3ead2';g.fillRect(0,0,w,h);g.strokeStyle='#8a6a3a';g.lineWidth=10;g.strokeRect(18,18,w-36,h-36);g.fillStyle='#2a2118';g.textAlign='center';g.font='700 46px Cinzel';g.fillText('POLICY',256,100);
 g.font='600 30px Montserrat';['Protection against','HALLEY\'S COMET','25 cents a week'].forEach((l,i)=>g.fillText(l,256,220+i*70));g.fillStyle='#8a1a10';g.beginPath();g.arc(370,560,60,0,6.283);g.fill();});
function sInsure(t){const k=ease(ss(0,3.7,t));const E=[lerp(2.4,1.7,k),lerp(1.8,1.6,k),lerp(4.4,3.6,k)],TG=[-.2,1.4,-1];env(IN({eye:E,tgt:TG,fov:46,plP:[0,2.8,.8],shadow:{c:[0,.5,-1],r:3}}));room({wall:[.62,.7,.62]});
 // shop window with gold lettering
 draw(BOX,{p:[-.2,2.0,-2.3],s:[2.6,1.8,.05],c:[.35,.45,.6],g:1});useTex('ins',INS);draw(QUAD,{p:[-.2,2.1,-2.26],s:[2.2,.75,1],c:[1,1,1],tex:3,u:1,a:.99,noInk:1,gold:.5});
 draw(BOX,{p:[0,.78,-.9],s:[1.8,.08,.9],c:[.38,.22,.12],pat:2});draw(BOX,{p:[0,.38,-.9],s:[1.7,.7,.8],c:[.34,.2,.1],pat:2});
 citizen(xf([0,0,-1.6]),0,{coat:[.2,.2,.25],armR:[-1.2,0,.2],elbowR:.5+.4*Math.max(0,Math.sin(t*5))*ss(1.6,2,t)*(1-ss(2.6,3,t)),head:[.2,0,0]});
 paperQ(xf([.15,.83,-.75],[-Math.PI/2,0,.2]),{key:'policy',c:POLICY},{k:1.2,gold:.5});
 citizen(xf([.2,0,.25],[0,Math.PI,0]),1,{armR:[-.9,0,.2],elbowR:.3});for(let i=0;i<5;i++)draw(CYL,{p:[-.5+i*.03,.83,-.7],s:[.03,.004+i*.005,.03],c:[.9,.75,.3],g:.8});}
// 9. hiding in a cellar, then a rooftop comet party
function sHide(t){const k=ease(ss(0,1.25,t));const E=[lerp(3.4,3.0,k),lerp(2.6,2.4,k),lerp(4.4,4.0,k)],TG=[0,.6,0];env(DK({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,0],r:5}}));skyCard(E,TG);
 draw(BOX,{p:[0,-.5,0],s:[200,1,200],c:[.42,.5,.36],pat:1,patS:1});house(xf([0,0,-3.2]),{w:6,d:5,floors:2,style:'wood',wall:[.82,.76,.64],roof:[.3,.28,.32]});
 draw(BOX,{p:[0,.12,.3],r:[-.15,0,0],s:[1.4,.12,1.3],c:[.3,.2,.14]});draw(BOX,{p:[0,.9,.0],r:[-1.3,0,0],s:[.7,.06,1.3],c:[.42,.28,.16],pat:2});draw(BOX,{p:[.0,.02,.35],s:[1.2,.06,1.1],c:[.06,.06,.08]});
 const d=ss(.0,1.2,t);citizen(xf([0,-.9*d,.4],[0,Math.PI,0]),2,{hat:false});citizen(xf([.6,-.3*d,.9],[0,Math.PI-.3,0]),1,{hat:false,armR:[-1,0,.3],elbowR:.5});skyComet(E,TG,0,.7);}
function sParty(t){const k=ease(ss(0,2.6,t));const E=[lerp(-2.6,-1.8,k),lerp(2.4,2.2,k),lerp(4.6,3.8,k)],TG=[.3,1.9,-1];env(DK({eye:E,tgt:TG,fov:48,plP:[0,3.2,0],plC:[1,.85,.6],plR:6,shadow:{c:[0,.5,0],r:4},bloom:.4}));skyCard(E,TG);starsSky(E,TG,50);
 // roof deck
 draw(BOX,{p:[0,0,0],s:[8,.3,6],c:[.5,.38,.26],pat:2,patS:1.2});for(const sd of[-1,1])draw(BOX,{p:[0,.55,sd*2.9],s:[8,.06,.06],c:[.85,.82,.76]});for(let i=0;i<14;i++)for(const sd of[-1,1])draw(BOX,{p:[-3.8+i*.58,.35,sd*2.9],s:[.05,.5,.05],c:[.85,.82,.76]});
 for(let i=0;i<12;i++){const x=-3.6+i*.65;draw(SPHL,{p:[x,2.3-Math.sin(i/11*Math.PI)*.35,-2.9],s:[.06,.06,.06],c:[[1,.85,.5],[1,.6,.5],[.7,.9,1]][i%3],u:1,noShadow:1,noInk:1});}
 // telescope
 for(let i=0;i<3;i++){const a=i/3*6.28;draw(CYL,{p:[1.4+Math.cos(a)*.2,.15,-.6+Math.sin(a)*.2],r:[Math.sin(a)*.2,0,-Math.cos(a)*.2],s:[.02,1.1,.02],c:[.5,.35,.2]});}draw(CYL,{p:[1.4,1.3,-.6],r:[-.9,0,.4],s:[.07,.9,.07],c:[.75,.6,.3],g:.8});
 for(let i=0;i<6;i++){const ang=Math.PI*.9+(i-2.5)*.35;const P=xf([-1.6+i*.75,.15,-.6+(i%2)*.7],[0,ang,0]);const cheer=i%2?ss(1.0,1.4,t):0;
  citizen(P,i,{armR:[-1.4-cheer*1.2,0,.25],elbowR:1.4-cheer,head:[-.35,0,0],mouthO:i%3==0});
  draw(CYL,{P,p:[.28,1.18+cheer*.5,.25],s:[.025,.08,.025],c:[.9,.85,.6],g:.9,noInk:1});}
 comet([E[0]+30,E[1]+38,E[2]-110],[1,.4,0],4.5,{len:9});}
// 10. nothing happens: dawn on the same street
function sDawn(t){const k=ease(ss(0,2.1,t));const E=[lerp(-1.4,-1.0,k),lerp(1.5,1.7,k),lerp(4.2,3.8,k)],TG=[8,lerp(5.5,4.2,k),2.0];const day=ss(.6,1.6,t);
 env({noSky:1,sky:mix3([.78,.8,.95],[.95,.92,.86],day),gnd:[.5,.46,.42],sunC:mix3([.8,.78,.85],[1,.9,.75],day),sunD:[-.6,.4,.6],fog:mix3([.3,.36,.6],[.75,.8,.9],day),fogD:.004,eye:E,tgt:TG,fov:46,shadow:{c:[0,0,0],r:8},toon:.15});
 skyCard(E,TG,day>.5?SKYDAWN:SKYT,day>.5?'dawn':'sky');streetSet();
 if(day<.5)skyComet(E,TG,.2,.7);
 const op=ss(1.2,1.9,t);citizen(xf([1.6,0,2.6],[0,-1.3,0]),0,{hat:false,jacket:false,armR:[-2.8*op,0,.4],elbowR:.3,armL:[-2.8*op,0,-.4],elbowL:.3,head:[-.2*op,0,0]});
 for(let i=0;i<4;i++){const ph=(t*1.3+i*.4)%2;draw(SPHL,{p:[3+i*.5+ph*2,4+ph*.8+Math.sin(t*9+i)*.1,0],s:[.08,.03,.12],c:[.2,.2,.22],noShadow:1});}}
// 11. the tail is spread unimaginably thin
function sThin(t){const k=ease(ss(0,5.8,t));const E=[0,lerp(.4,.1,k),lerp(14,2.2,k)],TG=[0,0,0];env({...SPACE,eye:E,tgt:TG,fov:44,bloom:.5});stars(140,60,E);
 const R=rnd(13);const fade=1-ss(.8,2.4,t);
 // dense-looking tail from afar
 if(fade>0)comet([-6,1,-6],[1,0,.3],1.3,{len:12,n:30});
 // close-up: a few lonely particles + a reference box
 const n=ss(1.6,3.0,t);if(n>0){for(let i=0;i<12;i++){const p=[(R()-.5)*3,(R()-.5)*3,(R()-.5)*3];draw(SPHL,{p,s:[.03,.03,.03],c:[.9,.95,1],u:1,gold:.7,noShadow:1,noInk:1});}
  const e=1.2,c=[.95,.72,.25];for(const[a,b]of[[[-1,-1,-1],[1,-1,-1]],[[-1,1,-1],[1,1,-1]],[[-1,-1,1],[1,-1,1]],[[-1,1,1],[1,1,1]],[[-1,-1,-1],[-1,1,-1]],[[1,-1,-1],[1,1,-1]],[[-1,-1,1],[-1,1,1]],[[1,-1,1],[1,1,1]],[[-1,-1,-1],[-1,-1,1]],[[1,-1,-1],[1,-1,1]],[[-1,1,-1],[-1,1,1]],[[1,1,-1],[1,1,1]]]){
   const m=[(a[0]+b[0])/2*e,(a[1]+b[1])/2*e,(a[2]+b[2])/2*e];const s=[Math.abs(a[0]-b[0])*e+.02,Math.abs(a[1]-b[1])*e+.02,Math.abs(a[2]-b[2])*e+.02];draw(BOX,{p:m,s,c,u:1,a:n*.9,noShadow:1,noInk:1});}}
 // Earth sails through, untouched
 const ep=ss(3.3,5.8,t);if(ep>0)globe3D(xf([lerp(-3.5,.0,ep),-.2,lerp(-6,-1.4,ep)],[0,0,0],.9),LON,LAT,t*.3,0);}
// 12. Mark Twain: porch at dusk; his birthplace in 1835
function twain(P,o){const BN=person(P,Object.assign({coat:[.95,.95,.93],longcoat:0,shirt:[.97,.97,.95],tie:[.9,.9,.88],pants:[.94,.94,.92],hair:[.95,.95,.94],moustache:1,seed:12},o||{}));
 const H=boneXF(Object.assign({},P),BN,3);draw(SPH,{P:H,p:[0,1.74,-.04],s:[.115,.06,.11],c:[.9,.9,.9]});draw(SPH,{P:H,p:[0,1.6,.1],s:[.07,.025,.03],c:[.96,.96,.95],noInk:1});return BN;}
function rocker(P,a){const R=cxf(P,xf([0,0,0],[a,0,0]));const c=[.45,.3,.18];for(const sd of[-1,1]){draw(BOX,{P:R,p:[sd*.25,.06,0],s:[.04,.05,.9],c});draw(BOX,{P:R,p:[sd*.25,.3,.05],s:[.04,.45,.04],c});draw(BOX,{P:R,p:[sd*.25,.75,-.25],r:[-.2,0,0],s:[.04,.9,.04],c});}
 draw(BOX,{P:R,p:[0,.5,0],s:[.55,.05,.5],c,pat:2,patS:4});draw(BOX,{P:R,p:[0,.95,-.3],r:[-.2,0,0],s:[.55,.6,.04],c,pat:2,patS:4});return R;}
function porch(o){draw(BOX,{p:[0,-.5,0],s:[200,1,200],c:[.4,.5,.36],pat:1,patS:1});house(xf([0,0,-3.4]),{w:9,d:5,floors:2,style:'wood',wall:[.86,.82,.72],roof:[.32,.3,.34]});
 draw(BOX,{p:[0,.3,-.2],s:[8,.12,2.8],c:[.6,.46,.32],pat:2,patS:1.4});for(let i=0;i<5;i++)draw(CYL,{p:[-3.8+i*1.9,.3,1.1],s:[.1,2.5,.1],c:[.95,.94,.9]});draw(BOX,{p:[0,2.85,-.2],s:[8.2,.15,3],c:[.4,.36,.38]});
 for(let i=0;i<20;i++)draw(BOX,{p:[-3.8+i*.4,.62,1.12],s:[.04,.5,.04],c:[.95,.94,.9]});draw(BOX,{p:[0,.9,1.12],s:[8,.06,.08],c:[.95,.94,.9]});
 for(let i=0;i<4;i++)tree2(xf([-9+i*6,0,-8-(i%2)*2]),1.3,[.24,.42,.28],'broad');draw(BOX,{p:[-2.5,1.6,-.92],s:[.3,.4,.3],c:[1,.85,.5],u:1});}
function sTwainPorch(t){const k=ease(ss(0,2.5,t));const E=[lerp(2.5,2.0,k),lerp(1.75,1.65,k),lerp(3.8,3.1,k)],TG=[0,1.15,0];env(DK({eye:E,tgt:TG,fov:46,plP:[-1,2.4,.6],plC:[1,.85,.6],plR:5,shadow:{c:[0,.5,0],r:4}}));skyCard(E,TG);starsSky(E,TG,40);porch();
 const a=.08*Math.sin(t*1.6);const R=rocker(xf([0,.36,.1],[0,.5,0]),a);twain(cxf(R,xf([0,-.3,0]),{gold:.25}),{gold:.25,sit:1,armR:[-.9,0,.1],elbowR:.6,armL:[-.9,0,-.1],elbowL:.6,head:[-.25,-.4,0]});
 skyComet(E,TG,-.25,.8);}
function sBirth(t){const k=ease(ss(0,2.9,t));const E=[lerp(-5,-3.4,k),lerp(2,2.8,k),lerp(9,8,k)],TG=[0,2.6,0];env(DK({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,0],r:7}}));skyCard(E,TG);starsSky(E,TG,70);
 draw(BOX,{p:[0,-.5,0],s:[200,1,200],c:[.42,.52,.36],pat:1,patS:1});house(xf([0,0,0]),{w:4.4,d:3.6,floors:1,style:'wood',wall:[.62,.48,.34],roof:[.34,.3,.28]});
 fence(xf([0,0,3]),8,{c:[.6,.5,.38]});for(let i=0;i<5;i++)tree2(xf([-9+i*4.5,0,-6-(i%2)*2]),1.2,[.22,.4,.26],i%2?'pine':'broad');draw(BOX,{p:[-.8,1.2,1.82],s:[.6,.6,.05],c:[1,.85,.5],u:1,noInk:1});
 comet([E[0]+20,E[1]+44,E[2]-110],[1,.35,.1],5.5,{len:9});}
function sQuote(t){const k=ease(ss(0,2.4,t));const E=[lerp(2.6,2.0,k),lerp(1.5,1.45,k),lerp(2.1,1.7,k)],TG=[0,1.12,0];env(DK({eye:E,tgt:TG,fov:44,plP:[-1,2.4,.6],plC:[1,.85,.6],plR:5,shadow:{c:[0,.5,0],r:2.5},dof:[Math.hypot(...sub(E,TG)),1.0]}));skyCard(E,TG);porch();
 const R=rocker(xf([0,.36,.1],[0,.5,0]),.06*Math.sin(t*1.6));twain(cxf(R,xf([0,-.3,0]),{gold:.25}),{gold:.25,sit:1,armR:[-1.3,0,.3],elbowR:1.6,armL:[-.9,0,-.1],elbowL:.6,head:[-.1,.1,0],mouthO:t>.4&&t<1.6});
 // pipe
 }
// 13. April 20, 1910: perihelion
function sPeri(t){const k=ease(ss(0,4.4,t));const E=[lerp(1.5,0,k),lerp(9,11,k),lerp(4,3,k)],TG=[0,0,-.5];env({...SPACE,eye:E,tgt:TG,up:[0,0,-1],fov:44,bloom:.7});stars(140,60,E);sun([0,0,0],.5);
 orbitDots(ORB,140,[.85,.65,.3],1);const u=lerp(.9,1.04,ss(0,4.4,t));const c=ORB(u%1);comet(c,norm(c),.42,{len:5});}
// 14. empty rocking chair
function sEmpty(t){const k=ease(ss(0,2.1,t));const E=[lerp(2.2,1.8,k),lerp(1.6,1.5,k),lerp(4.0,3.4,k)],TG=[0,1.0,0];env(DK({eye:E,tgt:TG,fov:44,plP:[-1,2.4,.6],plC:[1,.85,.6],plR:5,desat:.35,shadow:{c:[0,.5,0],r:3}}));skyCard(E,TG);starsSky(E,TG,50);porch();
 cxf(xf([0,0,0]),xf([0,0,0]));const R=rocker(cxf(xf([0,.36,.1],[0,.5,0]),xf([0,0,0]),{gold:.5}),.07*Math.sin(t*1.4)*Math.exp(-t*.3));skyComet(E,TG,-.2,.8);
 // hat left on the chair
 draw(CYL,{p:[.0,.95,.15],s:[.17,.012,.18],c:[.95,.95,.93]});draw(SPH,{p:[.0,.96,.15],s:[.11,.08,.11],c:[.95,.95,.93]});}
// archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 paperQ(xf([-.3,.94,1.2],[-Math.PI/2,0,.3]),{key:'news',c:NEWS},{k:1.2});paperQ(xf([.35,.94,1.25],[-Math.PI/2,0,-.2]),{key:'policy',c:POLICY});}
// ---------- timeline ----------
const S=[[0,1.6,sGlobe],[1.6,6.95,sSeal],[6.95,11.55,sOrbitIntro],[11.55,15.2,sTail],[15.2,17.6,sYerkesOut],[17.6,22.95,sSpectro],[22.95,28.5,sFlam],[28.5,30.3,sNews],[30.3,36.0,sPills],[36.0,39.75,sInsure],
 [39.75,40.95,sHide],[40.95,43.55,sParty],[43.55,45.6,sDawn],[45.6,51.5,sThin],[51.5,54.0,sTwainPorch],[54.0,56.95,sBirth],[56.95,62.3,sQuote],[62.3,67.2,sPeri],[67.2,69.6,sEmpty],[69.6,77.4,sArchive]];
const END=77.4;
const YP=y=>(y-1830)/90;
const RIB=[[1.7,YP(1910),'MAY 1910'],[7.0,YP(1910),'1910'],[15.3,YP(1910),'FEBRUARY 1910'],[28.6,YP(1910),'SPRING 1910'],[39.8,YP(1910),'MAY 1910'],[54.1,YP(1835),'1835'],[57.0,YP(1909),'1909'],[62.4,YP(1910),'20 APRIL 1910'],[67.3,YP(1910),'21 APRIL 1910']];
function overlays(T,fn,lt){
 badge('HALLEY\'S COMET','WORLDWIDE · 1910',LON,LAT,T,ss(1.6,2.1,T)*(1-ss(69.3,69.6,T)));
 ribbon(T,RIB,['1830','1920'],ss(1.6,2.1,T)*(1-ss(69.3,69.6,T)));
 if(fn===sGlobe)bigText([['1910',120,GOLD]],.15,1.6,T,560);
 seal(1,'THE COMET',7.05,T);seal(2,'THE PANIC',28.55,T);seal(3,'THE TWIST',51.55,T);
 if(fn===sSeal)tag(T<4.4?'SEALING THE WINDOWS':'STUFFING THE KEYHOLES',W/2,420,1.9,6.9,T,{size:38});
 if(fn===sOrbitIntro)tag('RETURNS ABOUT EVERY 76 YEARS',W/2,420,8.3,11.5,T,{size:34});
 if(fn===sTail)tag('EARTH WILL PASS THROUGH THE TAIL',W/2,420,11.8,15.1,T,{size:30});
 if(fn===sYerkesOut)tag('YERKES OBSERVATORY',W/2,420,15.4,17.55,T,{size:38});
 if(fn===sSpectro)tag(T<20.0?'SPLITTING THE COMET\'S LIGHT':'CYANOGEN: A POISON GAS',W/2,420,17.8,22.9,T,{size:34});
 if(fn===sFlam)museum('CAMILLE FLAMMARION','French astronomer','1842 – 1925',W/2+40,1010,23.2,26.4,T,'l');
 if(fn===sFlam)tag('"IN THEORY..."',W/2,420,25.4,28.4,T,{size:40});
 if(fn===sPills)tag(T<33.9?'COMET PILLS: SUGAR + QUININE':'GAS MASKS',W/2,420,30.6,35.9,T,{size:34});
 if(fn===sInsure)tag('LOS ANGELES',W/2,420,36.3,39.7,T,{size:40});
 if(fn===sHide)tag('SOME HID',W/2,420,39.85,40.9,T,{size:40});
 if(fn===sParty)tag('ROOFTOP COMET PARTIES',W/2,420,41.1,43.5,T,{size:36});
 if(fn===sDawn)tag('NOTHING HAPPENED',W/2,420,44.7,45.55,T,{size:40});
 if(fn===sThin)tag(T<48.7?'THE TAIL IS ALMOST EMPTY SPACE':'FAR TOO THIN TO HARM ANYONE',W/2,420,46.0,51.4,T,{size:32});
 if(fn===sTwainPorch)museum('MARK TWAIN','American author','1835 – 1910',W/2+40,1010,52.4,53.95,T,'l');
 if(fn===sBirth)tag('FLORIDA, MISSOURI · 1835',W/2,420,54.2,56.9,T,{size:34});
 if(fn===sQuote)tag('"I EXPECT TO GO OUT WITH IT"',W/2,420,60.0,62.25,T,{size:32,f:MF});
 if(fn===sPeri)tag('20 APRIL 1910: CLOSEST TO THE SUN',W/2,420,62.6,67.1,T,{size:30});
 if(fn===sEmpty)tag('21 APRIL 1910',W/2,420,67.4,69.5,T,{size:42});
 if(fn===sArchive){archiveCard([['NEXT VISIT: 2061'],'Halley\'s Comet swings back','about every 76 years.','Its next visit to our skies','is expected in 2061.'],69.8,T);outro(75.3,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
