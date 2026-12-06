// ===== THE GHOST ARMY (23rd Headquarters Special Troops, 1944–45) — HistoryWithinSeconds =====
const SUBS=window.SUBS_DATA;
const LON=-0.6,LAT=49.1,LON2=6.6,LAT2=51.6;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1]},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
let GK='';
function ground(key,hf,c,box,pat,ps){if(GK!==key){setGrid(box[0],box[1],box[2],box[3],hf);GK=key;}draw(GRID,{c:c||[.5,.6,.3],pat:pat||1,patS:ps||1.1});}
function hexMesh(v){const F=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];const c=[0,0,0];v.forEach(p=>{c[0]+=p[0]/8;c[1]+=p[1]/8;c[2]+=p[2]/8;});const P=[],N=[],I=[];
 F.forEach(f=>{const b=P.length/3;const a=v[f[0]],bb=v[f[1]],cc=v[f[2]],dd=v[f[3]];let n=norm(cross(sub(cc,a),sub(dd,bb)));const fc=[(a[0]+cc[0])/2,(a[1]+cc[1])/2,(a[2]+cc[2])/2];if(n[0]*(fc[0]-c[0])+n[1]*(fc[1]-c[1])+n[2]*(fc[2]-c[2])<0)n=n.map(x=>-x);
  f.forEach(i=>{P.push(...v[i]);N.push(...n);});I.push(b,b+1,b+2,b,b+2,b+3,b,b+2,b+1,b,b+3,b+2);});return mesh(P,N,I);}
// gentle rolling French countryside
const hfC=(x,z)=>(1.2*Math.sin(x*.03+1)*Math.cos(z*.025)+.6*Math.sin(x*.07+z*.05))*ss(4,12,Math.abs(z));
const flatHF=()=>0;
// ---------- the (inflatable) Sherman-style tank: olive, seams, valve ----------
const OD=[.36,.4,.24],ODD=[.26,.29,.18];
const M_GLACIS=hexMesh([[-1.35,.95,1.2],[1.35,.95,1.2],[1.35,.95,-2.6],[-1.35,.95,-2.6],[-1.2,2.0,.2],[1.2,2.0,.2],[1.2,2.05,-2.7],[-1.2,2.05,-2.7]]);
function tank(P,o){o=o||{};const g=o.gold||0;const inf=o.inf===undefined?1:o.inf;// inflation 0..1
 const wob=o.rubber?(.012*Math.sin(TIME*3+(o.seed||0))):0;const Q=cxf(Object.assign({},P,{gold:g}),{M:new Float32Array([1+wob,0,0,0,0,Math.max(.06,inf)*(1-wob),0,0,0,0,1+wob,0,0,0,0,1]),R:xf([0,0,0]).R});Q.gold=g;
 const c=o.c||OD;
 // tracks + road wheels
 for(const sd of[-1,1]){draw(BOX,{P:Q,p:[sd*1.3,.55,-.6],s:[.55,1.0,5.6],c:[.18,.18,.17]});for(let i=0;i<6;i++)draw(CYL,{P:Q,p:[sd*1.6,.42,-2.9+i*.92],r:[0,0,Math.PI/2],s:[.36,.1,.36],c:[.28,.29,.26],noInk:1});
  draw(CYL,{P:Q,p:[sd*1.6,.75,2.0],r:[0,0,Math.PI/2],s:[.4,.1,.4],c:[.28,.29,.26],noInk:1});}
 draw(BOX,{P:Q,p:[0,1.05,-.6],s:[2.3,.55,5.4],c,g:o.rubber?.35:.15});draw(M_GLACIS,{P:Q,c,g:o.rubber?.35:.15});
 // turret
 draw(SPH,{P:Q,p:[0,2.25,-.9],s:[1.05,.55,1.15],c,g:o.rubber?.35:.15});draw(CYL,{P:Q,p:[0,2.0,-.9],s:[1.0,.3,1.05],c});
 draw(CYL,{P:Q,p:[0,2.35,.1],r:[Math.PI/2-.04,0,0],s:[.1,2.6,.1],c:ODD});draw(BOX,{P:Q,p:[0,2.3,.15],s:[.5,.45,.35],c});
 draw(CYL,{P:Q,p:[.35,2.75,-1.2],s:[.28,.12,.28],c:ODD});
 if(o.rubber){for(const sd of[-1,1])draw(BOX,{P:Q,p:[sd*1.16,1.05,-.6],s:[.02,.03,5.3],c:[.2,.22,.14],noInk:1});draw(CYL,{P:Q,p:[1.17,1.2,-2.6],r:[0,0,Math.PI/2],s:[.07,.08,.07],c:[.75,.75,.7],noInk:1});}}
function truck(P,o){o=o||{};const g=o.gold||0;const Q=Object.assign({},P,{gold:g});const c=o.c||OD;
 draw(BOX,{P:Q,p:[0,1.1,1.9],s:[2.0,1.3,1.6],c});draw(BOX,{P:Q,p:[0,1.95,1.6],s:[1.9,.6,1.0],c});draw(BOX,{P:Q,p:[0,1.95,2.12],s:[1.7,.45,.04],c:[.4,.5,.6],g:1,noInk:1});
 draw(BOX,{P:Q,p:[0,.9,2.75],s:[1.8,.8,.3],c:ODD});
 if(o.half){for(const sd of[-1,1])draw(BOX,{P:Q,p:[sd*.95,.5,-1.0],s:[.45,.85,3.0],c:[.18,.18,.17]});}
 else for(const z of[-1.7,-.6])for(const sd of[-1,1])draw(CYL,{P:Q,p:[sd*.98,.48,z],r:[0,0,Math.PI/2],s:[.48,.3,.48],c:[.12,.12,.12]});
 for(const sd of[-1,1])draw(CYL,{P:Q,p:[sd*.98,.48,2.1],r:[0,0,Math.PI/2],s:[.48,.3,.48],c:[.12,.12,.12]});
 draw(BOX,{P:Q,p:[0,1.15,-1.0],s:[2.1,.9,3.2],c});
 if(o.canvas!==false&&!o.speaker){draw(CYL,{P:Q,p:[0,1.6,-1.0],r:[Math.PI/2,0,0],s:[1.05,3.2,.7],c:[.42,.45,.3]});}
 if(o.speaker){const sp=cxf(Q,xf([0,2.0,-1.2],[0,o.yaw||0,0]));draw(CYL,{P:sp,p:[0,0,0],s:[.12,.6,.12],c:[.3,.3,.3]});draw(BOX,{P:sp,p:[0,.75,0],s:[1.4,.9,.9],c:[.3,.32,.26]});
  for(const sx of[-.38,.38])draw(CONE,{P:sp,p:[sx,.75,.45],r:[-Math.PI/2,0,0],s:[.4,.9,.4],c:[.22,.24,.2],gold:o.spkGold||0});}}
function plane(P,o){o=o||{};const c=[.62,.64,.66];draw(SPH,{P,p:[0,0,0],s:[.55,.55,3.6],c});draw(BOX,{P,p:[0,-.05,.4],s:[8.6,.12,1.4],c});draw(BOX,{P,p:[0,.1,-3.1],s:[3,.08,.8],c});draw(BOX,{P,p:[0,.7,-3.2],s:[.08,1.2,.9],c});
 draw(SPH,{P,p:[0,.38,1.0],s:[.36,.3,.8],c:[.35,.45,.55],g:1,noInk:1});const sp=o.spin||0;for(let i=0;i<3;i++)draw(BOX,{P,p:[0,0,3.65],r:[0,0,sp+i*2.09],s:[.12,1.5,.04],c:[.2,.2,.2],noInk:1});}
// ---------- people ----------
function headXF(P,BN){return cxf(boneXF(Object.assign({},P),BN,3),xf([0,1.615,0]));}
function G(P,g){return Object.assign({},P,{gold:g||0});}
function helmet(HT){draw(SPH,{P:HT,p:[0,.06,-.005],s:[.135,.1,.145],c:[.32,.36,.22]});draw(CYL,{P:HT,p:[0,.04,0],s:[.15,.012,.16],c:[.3,.33,.2]});}
function gi(P,i,o){o=o||{};P=G(P,o.gold);const BN=person(P,Object.assign({coat:[.42,.43,.3],shirt:[.42,.43,.3],pants:[.4,.38,.28],shoes:[.25,.18,.12],hair:HAIRS[i%3],jacket:false,belt:[.55,.5,.35],seed:10+i,noVneck:1},o));if(o.helmet!==false)helmet(headXF(P,BN));return BN;}
function frenchman(P,i,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({coat:i?[.3,.35,.5]:[.45,.35,.25],shirt:[.92,.9,.85],pants:[.3,.28,.25],hair:HAIRS[(i+1)%3],hat:'flat',hatc:i?[.15,.15,.18]:[.35,.3,.25],moustache:i?1:0,seed:30+i},o));}
function bicycle(P){const c=[.15,.2,.35];for(const z of[.55,-.55])draw(TUBE,{P,p:[0,.36,z],r:[0,0,Math.PI/2],s:[.34,.04,.34],c:[.1,.1,.1]});
 lineC(P,[0,.36,-.55],[0,.75,-.1],.025,c);lineC(P,[0,.75,-.1],[0,.78,.42],.025,c);lineC(P,[0,.36,-.55],[0,.4,.05],.025,c);lineC(P,[0,.4,.05],[0,.75,-.1],.025,c);lineC(P,[0,.4,.05],[0,.78,.42],.025,c);lineC(P,[0,.78,.42],[0,.36,.55],.025,c);
 draw(BOX,{P,p:[0,.9,.45],s:[.5,.03,.03],c:[.1,.1,.1]});draw(BOX,{P,p:[0,.8,-.12],s:[.12,.04,.22],c:[.1,.08,.06]});}
// ---------- sets ----------
function countryside(o){o=o||{};ground('C',hfC,[.45,.6,.3],[-200,200,-200,200],1,1);road(-200,0,200,0,4.5,hfC,[.6,.53,.42]);
 for(let i=0;i<22;i++){const x=-80+i*7.5;if(Math.abs(x-(o.gap||999))<6)continue;bush(xf([x,hfC(x,-4),-4]),1.2);}
 for(let i=0;i<14;i++){const x=-70+i*11;bush(xf([x,hfC(x,5),5.5]),1.1);}
 house(xf([-18,groundY(hfC,-18,-14,7,6),-14]),{w:7,d:6,floors:2,style:'plaster',wall:[.88,.84,.74],roof:[.5,.3,.25]});house(xf([14,groundY(hfC,14,-18,6,5),-18],[0,.3,0]),{w:6,d:5,style:'plaster',wall:[.9,.86,.78],roof:[.45,.28,.24]});
 for(let i=0;i<8;i++){const x=-60+i*17,z=-30-(i%3)*12;tree(xf([x,hfC(x,z),z]),1.5);}
 for(let i=0;i<5;i++){const x=-40+i*20;fence(xf([x,hfC(x,-9),-9]),4);} }
const DAY={sky:[.86,.88,.92],gnd:[.52,.52,.46],sunC:[.95,.9,.78],sunD:[-.45,.75,.5],fog:[.84,.88,.93],fogD:.004,skyTop:[.32,.54,.88],clouds:.55,toon:.12};
const DAWN={sky:[.98,.86,.74],gnd:[.5,.45,.4],sunC:[1,.84,.64],sunD:[-.7,.38,.45],fog:[.95,.86,.76],fogD:.004,skyTop:[.42,.55,.84],clouds:.5,cloudC:[1,.84,.72],toon:.12};
const NIGHT={sky:[.42,.48,.66],gnd:[.25,.27,.33],sunC:[.55,.62,.85],sunD:[.3,.7,.4],fog:[.24,.29,.42],fogD:.006,skyTop:[.08,.12,.28],clouds:.2,cloudC:[.4,.45,.6],toon:.12};
const E_=(B,o)=>Object.assign({},B,o);
const IN=o=>Object.assign({noSky:1,sky:[.9,.86,.8],gnd:[.45,.4,.34],sunC:[.75,.7,.62],sunD:[-.3,.85,.4],fog:[.3,.28,.25],fogD:.01,plC:[1,.88,.66],plR:6,toon:.12},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.5)*2.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
// field of decoys
const FIELD=(()=>{const r=rnd(5);const a=[];for(let i=0;i<24;i++)a.push([(i%6)*9-22+r()*2,-14-Math.floor(i/6)*10+r()*2,r()*.6-.3,i%5==4?1:0]);return a;})();
function decoyField(o){o=o||{};for(let i=0;i<FIELD.length;i++){const[x,z,y,tr]=FIELD[i];const P=xf([x,hfC(x,z)+.02,z],[0,y,0]);if(tr)truck(P,{gold:o.gold||0});else tank(P,{rubber:1,seed:i,gold:o.gold||0,inf:o.inf?o.inf(i):1});}}
// ================= SCENES =================
function sGlobe(t){const k=ease(ss(0,1.9,t));env({...SPACE,eye:[0,0,lerp(6.2,3.6,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.0,ss(.7,1.3,t));stars(90,40);}
// 1. two men cycle down a country road
function sCyclists(t){const x=lerp(-14,-6,t/2.75);const k=ease(ss(0,2.75,t));const E=[x+lerp(5,3.5,k),hfC(x,2)+lerp(2.6,2.0,k),lerp(7.5,6,k)],TG=[x+1.5,hfC(x,0)+1.2,0];
 env(E_(DAY,{eye:E,tgt:TG,fov:44,shadow:{c:[x,0,0],r:10}}));countryside();
 for(let i=0;i<2;i++){const bx=x-i*2.2,bz=.6-i*.9,by=hfC(bx,bz);const P=xf([bx,by,bz],[0,Math.PI/2,0]);bicycle(P);frenchman(cxf(P,xf([0,.08,-.1])),i,{ride:1,armR:[-1.0,0,.15],armL:[-1.0,0,-.15],elbowR:.3,elbowL:.3,head:[0,0,0]});}
 tank(xf([12,hfC(12,-1)+.02,-1],[0,-.4,0]),{});}
// 2. four soldiers lift the "40-ton" tank and turn it
function sLift(t){const k=ease(ss(0,3.4,t));const E=[lerp(-1,0,k),lerp(2.5,2.7,k),lerp(13.5,12,k)],TG=[7,1.6,-1.5];
 env(E_(DAY,{eye:E,tgt:TG,fov:44,shadow:{c:[6,0,-1],r:10}}));countryside();
 const lift=ss(.4,1.2,t)*(1-ss(2.9,3.4,t)),yaw=-.4+lerp(0,1.3,ease(ss(1.1,2.9,t)));const TX=[8,hfC(8,-1.5)+lift*1.1,-1.5];
 tank(xf(TX,[0,yaw,0]),{gold:.55});
 for(let i=0;i<4;i++){const a=yaw+[.0,Math.PI,1.57,-1.57][i];const off=[[0,0,3.4],[0,0,-3.6],[1.8,0,-.6],[-1.8,0,-.6]][i];const ca=Math.cos(yaw),sa=Math.sin(yaw);const px=TX[0]+off[0]*ca+off[2]*sa,pz=TX[2]-off[0]*sa+off[2]*ca;
  gi(xf([px,hfC(px,pz),pz],[0,Math.atan2(TX[0]-px,TX[2]-pz),0]),i,{armR:[-1.2-lift*.9,0,.25],armL:[-1.2-lift*.9,0,-.25],elbowR:.3,elbowL:.3,walk:ss(1.1,1.3,t)*(1-ss(2.7,2.9,t))*.6,phase:TIME*6+i});}
 for(let i=0;i<2;i++){const bx=-.5-i*1.6,bz=.8;const P=xf([bx,hfC(bx,bz),bz],[0,Math.PI/2,0]);bicycle(P);frenchman(xf([bx,hfC(bx,bz),bz+.6],[0,2.4,0]),i,{head:[.1,0,0],mouthO:1});}}
// 3. "Americans are very strong."
function sStrong(t){const k=ease(ss(0,3.7,t));const E=[lerp(-2.6,-2.3,k),1.7,lerp(2.9,2.5,k)],TG=[1.0,1.45,-.3];
 env(E_(DAY,{eye:E,tgt:TG,fov:42,shadow:{c:[0,0,0],r:6},dof:[Math.hypot(...sub(E,TG)),2.2]}));countryside();
 tank(xf([7,hfC(7,-3),-3],[0,.9,0]),{});
 gi(xf([1.2,hfC(1.2,-.3),-.3],[0,-1.1,0]),0,{gold:.45,armR:[-.3,0,.6],elbowR:1.4,armL:[-.2,0,-.2],head:[0,.2,0],mouthO:t>1.6&&t<3.3&&Math.sin(t*16)>0});
 frenchman(xf([-.5,hfC(-.5,.2),.2],[0,1.2,0]),0,{head:[.05,-.2,0]});frenchman(xf([-1.1,hfC(-1.1,-.6),-.6],[0,1.4,0]),1,{head:[.05,-.1,0]});
 const P=xf([-1.6,hfC(-1.6,.6),.6],[0,Math.PI/2,0]);bicycle(P);}
// 4. the truth: rubber and air (inflates with a compressor)
function sReveal(t){const a=lerp(.5,1.5,ease(ss(0,3.8,t)));const R=10.5;const E=[Math.sin(a)*R,lerp(3.2,2.6,t/3.8),Math.cos(a)*R],TG=[0,1.2,0];
 env(E_(DAY,{eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:8}}));ground('F',flatHF,[.45,.6,.3],[-120,120,-120,120],1,1);
 for(let i=0;i<8;i++)tree(xf([-30+i*8,0,-22-(i%2)*6]),1.4);
 const inf=t<1.0?.12:lerp(.12,1,ease(ss(1.0,2.8,t)));tank(xf([0,0,0]),{rubber:1,inf,gold:1});
 // compressor + hose
 draw(BOX,{p:[-3.6,.45,-1.0],s:[1.0,.8,.7],c:[.55,.2,.12]});draw(CYL,{p:[-3.6,.6,-.65],r:[Math.PI/2,0,0],s:[.22,.2,.22],c:[.2,.2,.2]});lineC(xf([0,0,0]),[-3.1,.3,-1.0],[-1.2,.6,-2.2],.05,[.12,.12,.12]);
 gi(xf([-4.2,0,.2],[0,2.2,0]),1,{armR:[-1.2,0,.3],elbowR:.8,head:[.2,0,0]});}
// 5. title over a field of decoys at dawn
function sTitle(t){const k=ease(ss(0,2.2,t));const E=[lerp(-30,-26,k),lerp(14,10,k),lerp(10,6,k)],TG=[0,0,-30];
 env(E_(DAWN,{eye:E,tgt:TG,fov:44,shadow:{c:[0,0,-28],r:30},desat:.15}));ground('C',hfC,[.45,.6,.3],[-200,200,-200,200],1,1);
 for(let i=0;i<8;i++){const x=-60+i*17,z=-60-(i%3)*12;tree(xf([x,hfC(x,z),z]),1.5);}decoyField({gold:.35});
 for(let i=0;i<10;i++){const q=((TIME*.05+i*.1)%1);draw(SPH,{p:[-30+i*7,1+q*2,-20-i*3],s:[6,1.2,4],c:[1,.95,.9],a:.12,noInk:1,noShadow:1});}}
// 6. the men: an artist soldier as a museum exhibit
function gallery(){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.5,.4,.3],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:[.25,.3,.22],pat:6});
 for(const sd of[-1,1])draw(BOX,{p:[sd*6,4,0],s:[.3,9,20],c:[.25,.3,.22],pat:6});
 for(let i=0;i<4;i++){const x=-3+i*2;draw(CYL,{p:[x,0,2.4],s:[.06,.9,.06],c:[.75,.6,.25],g:.8});draw(SPH,{p:[x,.95,2.4],s:[.09,.09,.09],c:[.85,.68,.28],g:.8});}
 // framed paintings on the wall
 const C=[[.85,.6,.3],[.3,.5,.7],[.5,.65,.35]];for(let i=0;i<3;i++){draw(BOX,{p:[-3.4+i*3.4,3.2,-5.8],s:[1.6,1.1,.08],c:[.75,.6,.25],g:.6});draw(BOX,{p:[-3.4+i*3.4,3.2,-5.75],s:[1.4,.9,.04],c:C[i],noInk:1});}}
function sArtist(t){const a=-.5+t*.3;const R=lerp(5.6,4.9,ease(ss(0,2.4,t)));const E=[Math.sin(a)*R,lerp(2.5,2.25,ss(0,2,t)),Math.cos(a)*R],TG=[0,1.95,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,4.5,2.5],plC:[1,.88,.66],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));gallery();
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 const P=xf([0,1.08,0],[0,t*.25,0]);const BN=gi(P,2,{gold:.55,armR:[-1.0,0,.35],elbowR:1.3,armL:[-.9,0,-.4],elbowL:1.2,head:[.25,0,0],helmet:false});
 // sketchbook + brush in hands
 draw(BOX,{P:cxf(P,xf([.0,1.18,.33],[-.9,0,0])),s:[.34,.24,.02],c:[.95,.93,.86],gold:.5});draw(CYL,{P:cxf(P,xf([.18,1.25,.3],[.4,0,.5])),s:[.012,.2,.012],c:[.5,.3,.15]});
 draw(CONE,{p:[0,4,0],r:[Math.PI,0,0],s:[.9,1.6,.9],c:[1,.95,.8],u:1,a:.08,add:1,noInk:1,noShadow:1});
 if(t>1.2)camPlaque(E,TG,5,0,-1.15,.36,Math.round(1100*ss(1.3,3.2,t)),4,'MEN');}
// 7. their job: fool the enemy (view from the enemy side: a "seen" army)
function sJob(t){const k=ease(ss(0,4.15,t));const E=[lerp(30,22,k),lerp(30,24,k),lerp(40,30,k)],TG=[0,0,-28];
 env(E_(DAY,{eye:E,tgt:TG,fov:44,shadow:{c:[0,0,-28],r:34}}));ground('C',hfC,[.45,.6,.3],[-200,200,-200,200],1,1);
 for(let i=0;i<8;i++){const x=-60+i*17,z=-70-(i%3)*12;tree(xf([x,hfC(x,z),z]),1.5);}
 // half real-looking, then the ghosts show through
 const gh=ss(2.2,3.2,t);decoyField({gold:gh*.8});
 if(gh<1)for(let i=0;i<6;i++)gi(xf([-12+i*4,hfC(-12+i*4,-8),-8],[0,2.6,0]),i,{});}
// 8. trick one: sight — rubber tanks set up overnight
function sSetup(t){const k=ease(ss(0,4.25,t));const E=[lerp(-12,-9,k),lerp(4,3,k),lerp(8,5,k)],TG=[0,1,-6];
 env(E_(NIGHT,{eye:E,tgt:TG,fov:44,shadow:{c:[0,0,-6],r:12},plP:[2,3,-3],plC:[1,.85,.55],plR:10}));ground('C',hfC,[.4,.52,.3],[-200,200,-200,200],1,1);
 for(let i=0;i<6;i++){const x=-40+i*14,z=-34-(i%2)*8;tree(xf([x,hfC(x,z),z]),1.5);}
 for(let i=0;i<3;i++){const inf=ss(.4+i*.9,1.6+i*.9,t);tank(xf([-6+i*6,hfC(-6+i*6,-6),-6],[0,.2,0]),{rubber:1,inf:Math.max(.08,inf),seed:i,gold:inf>.05&&inf<1?.8:.3});}
 for(let i=0;i<4;i++){const x=-7+i*4.5,z=-2.5;gi(xf([x,hfC(x,z),z],[0,Math.PI+.2*(i%2),0]),i,{armR:[-.9,0,.3],elbowR:.7,armL:[-.9,0,-.3],elbowL:.7,head:[.3,0,0]});}
 draw(SPH,{p:[2,3,-3],s:[.15,.15,.15],c:[1,.85,.5],u:1,noInk:1});lineC(xf([0,0,0]),[2,0,-3],[2,3,-3],.04,[.3,.3,.3]);
 for(let i=0;i<40;i++){const r=rnd(i+1);draw(SPHL,{p:[(r()-.5)*120,25+r()*30,-60-r()*40],s:[.15,.15,.15],c:[1,1,1],u:1,noInk:1,noShadow:1});}}
// 9. ...for enemy planes to photograph (viewfinder)
function sPhoto(t){const px=lerp(-40,30,t/3.55);const E=[px,60,-10],TG=[px+6,0,-24];
 env(E_(DAY,{eye:E,tgt:TG,fov:40,shadow:{c:[0,0,-24],r:40},far:900}));ground('C',hfC,[.45,.6,.3],[-200,200,-200,200],1,1);
 for(let i=0;i<10;i++){const x=-80+i*17,z=-60-(i%3)*12;tree(xf([x,hfC(x,z),z]),1.5);}decoyField({gold:.45});
 for(let i=0;i<14;i++){const x=-70+i*11;bush(xf([x,hfC(x,5),5.5]),1.1);}road(-200,0,200,0,4.5,hfC,[.6,.53,.42]);
 window._shutter=ss(2.0,2.08,t)*(1-ss(2.08,2.4,t));}
// 10. trick two: sound — a speaker truck
function sSound(t){const k=ease(ss(0,4.15,t));const E=[lerp(12,10,k),lerp(3.4,3.0,k),lerp(6,4.5,k)],TG=[0,2.2,1];
 env(E_(NIGHT,{eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:10},plP:[3,3,3],plC:[.9,.8,.6],plR:9,bloom:.3}));ground('C',hfC,[.4,.52,.3],[-200,200,-200,200],1,1);
 for(let i=0;i<6;i++){const x=-40+i*14,z=-24-(i%2)*8;tree(xf([x,hfC(x,z),z]),1.5);}
 const P=xf([0,hfC(0,0),0],[0,.6,0]);truck(P,{half:1,speaker:1,yaw:-.6,spkGold:1});
 const SP=cxf(P,xf([0,2.75,-.55],[0,-.6,0]));for(let i=0;i<5;i++){const q=((TIME*.8+i/5)%1);draw(TUBE,{P:SP,p:[0,0,.6+q*12],r:[Math.PI/2,0,0],s:[.6+q*5,.06,.6+q*5],c:[1,.75,.25],u:1,a:.7*(1-q),noInk:1,noShadow:1});}
 gi(xf([2.4,hfC(2.4,1.6),1.6],[0,-2.2,0]),0,{armR:[-1.0,0,.2],elbowR:1.2,head:[.1,0,0]});
 for(let i=0;i<40;i++){const r=rnd(i+3);draw(SPHL,{p:[(r()-.5)*120,25+r()*30,-60-r()*40],s:[.15,.15,.15],c:[1,1,1],u:1,noInk:1,noShadow:1});}}
// 11. heard 15 miles away: the rings sweep the landscape (top view)
function sRings(t){const k=ease(ss(0,4.35,t));const h=lerp(40,190,k);const E=[0,h,h*.35],TG=[0,0,0];
 env(E_(DAY,{eye:E,tgt:TG,fov:58,far:1500,fogD:.0010,shadow:{c:[0,0,0],r:120}}));ground('C2',hfC,[.45,.6,.3],[-400,400,-400,400],1,.4);
 for(let i=0;i<30;i++){const r=rnd(i+9);const x=(r()-.5)*500,z=(r()-.5)*500;tree(xf([x,hfC(x,z),z]),3);}
 for(let i=0;i<8;i++){const r=rnd(i+40);const x=(r()-.5)*300,z=(r()-.5)*300;house(xf([x,groundY(hfC,x,z,7,6),z]),{w:7,d:6,style:'plaster'});}
 truck(xf([0,hfC(0,0),0],[0,.6,0],2.5),{half:1,speaker:1,spkGold:1});
 const R=h*.42*ss(.0,.6,t);for(let i=0;i<3;i++){const rr=R*(1-i*.28);if(rr>1){draw(CYL,{p:[0,1.5+i*.1,0],s:[rr,.05,rr],c:[1,.72,.2],u:1,a:.2,noInk:1,noShadow:1});}}}
// 12. trick three: radio — fake messages
function sRadio(t){const k=ease(ss(0,3.55,t));const E=[lerp(1.6,1.2,k),lerp(1.6,1.5,k),lerp(2.4,2.0,k)],TG=[0,1.0,-.2];
 env(IN({eye:E,tgt:TG,fov:42,plP:[.3,2.2,.6],plC:[1,.85,.6],plR:5,shadow:{c:[0,1,0],r:2.5}}));
 // tent interior
 draw(BOX,{p:[0,-.5,0],s:[8,1,8],c:[.4,.35,.26],pat:7});draw(BOX,{p:[0,1.5,-1.6],r:[.2,0,0],s:[6,4,.1],c:[.45,.48,.32]});for(const sd of[-1,1])draw(BOX,{p:[sd*2.2,1.5,0],r:[0,0,sd*.2],s:[.1,4,6],c:[.45,.48,.32]});
 draw(BOX,{p:[0,.72,-.6],s:[1.6,.06,.8],c:[.45,.32,.2],pat:2});for(const[x,z]of[[-.7,-.9],[.7,-.9],[-.7,-.3],[.7,-.3]])draw(BOX,{p:[x,.36,z],s:[.06,.72,.06],c:[.38,.26,.16]});
 // radio set
 draw(BOX,{p:[-.2,.98,-.8],s:[.8,.45,.35],c:[.3,.34,.24]});for(let i=0;i<4;i++)draw(CYL,{p:[-.5+i*.18,1.0,-.62],r:[Math.PI/2,0,0],s:[.05,.03,.05],c:[.12,.12,.12],noInk:1});draw(BOX,{p:[.05,1.08,-.62],s:[.18,.1,.01],c:[1,.85,.5],u:1,noInk:1});
 // morse key
 const tap=(Math.sin(TIME*22)>.3&&Math.sin(TIME*3.1)>-.2)?1:0;draw(BOX,{p:[.35,.77,-.35],s:[.18,.04,.08],c:[.2,.2,.2]});draw(BOX,{p:[.35,.8-tap*.015,-.35],r:[0,0,0],s:[.14,.015,.03],c:[.75,.6,.3],g:1,gold:1});
 gi(xf([.2,-.38,.25],[0,Math.PI,0]),1,{sit:1,helmet:false,armR:[-.8,0,-.1],elbowR:.9+tap*.1,armL:[-.8,0,.2],elbowL:1.0,head:[.35,0,0],gold:.5});
 // headphones
 draw(BOX,{p:[.2,1.47,.25],s:[.24,.03,.04],c:[.15,.15,.15]});}
// 13. ...in the style of real operators: radio waves from the antenna to the enemy listener far away
function sMorse(t){const k=ease(ss(0,2.1,t));const E=[lerp(-8,-6,k),lerp(4,3.4,k),lerp(14,12,k)],TG=[6,3,-6];
 env(E_(DAWN,{eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:16}}));ground('C',hfC,[.45,.6,.3],[-200,200,-200,200],1,1);
 for(let i=0;i<6;i++){const x=-40+i*14,z=-30-(i%2)*8;tree(xf([x,hfC(x,z),z]),1.5);}
 // tent + antenna
 draw(CONE,{p:[-2,hfC(-2,0),0],r:[0,.78,0],s:[2.2,2.2,2.2],c:[.45,.48,.32]});lineC(xf([0,0,0]),[0,hfC(0,0),0],[0,hfC(0,0)+7,0],.05,[.3,.3,.3]);
 for(let i=0;i<5;i++){const q=((TIME*.7+i/5)%1);const c=[0,hfC(0,0)+6.8,0];draw(TUBE,{p:[c[0]+q*20,c[1]-q*3,c[2]-q*20],r:[Math.PI/2,-.785,0],s:[.5+q*4,.05,.5+q*4],c:[1,.75,.25],u:1,a:.6*(1-q),noInk:1,noShadow:1});}
 // dots and dashes flying
 for(let i=0;i<14;i++){const q=((TIME*.35+i/14)%1);draw(BOX,{p:[q*24,hfC(0,0)+6.5-q*3+Math.sin(i)*.6,-q*24],r:[0,-.78,0],s:[i%3?.18:.6,.18,.18],c:[1,.8,.3],u:1,noInk:1,noShadow:1});}}
// 14. fake patches sewn on
const PATCH=mkCanvas(256,256,(g,w,h)=>{g.fillStyle='#2b3a26';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.strokeStyle='#FFB52E';g.lineWidth=12;g.stroke();g.fillStyle='#e9e2c8';g.font='900 120px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText('?',128,138);});
function sPatch(t){const k=ease(ss(0,2.6,t));const E=[lerp(.9,.7,k),lerp(1.95,1.85,k),lerp(1.4,1.2,k)],TG=[0,1.25,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[.6,2.2,1.2],plR:5,shadow:{c:[0,1.2,0],r:1},dof:[Math.hypot(...sub(E,TG)),.6]}));
 draw(BOX,{p:[0,-.5,0],s:[8,1,8],c:[.4,.35,.26]});draw(BOX,{p:[0,2,-2],s:[8,5,.1],c:[.45,.48,.32]});
 draw(BOX,{p:[0,1.08,0],s:[1.4,.06,.9],c:[.45,.32,.2],pat:2});for(const[x,z]of[[-.6,-.35],[.6,-.35],[-.6,.35],[.6,.35]])draw(BOX,{p:[x,.53,z],s:[.06,1.06,.06],c:[.38,.26,.16]});
 draw(CYL,{p:[0,1.22,0],r:[0,0,Math.PI/2],s:[.13,.8,.13],c:[.42,.43,.3]});
 useTex('patch',PATCH);draw(QUAD,{p:[.12,1.3,.1],r:[-.7,0,0],s:[.18,.18,1],c:[1,1,1],tex:3,gold:.8});
 // second patch waiting on the table
 const q=(TIME*1.6)%1;const nx=.12+Math.cos(q*6.28)*.08,ny=1.36+Math.sin(q*6.28)*.03;lineC(xf([0,0,0]),[nx,ny,.15],[nx+.05,ny+.12,.3],.004,[.85,.85,.88]);lineC(xf([0,0,0]),[nx+.05,ny+.12,.3],[nx+.3,ny+.25,.4],.0025,[.95,.85,.5]);
 gi(xf([.15,-.38,.85],[0,Math.PI,0]),3,{sit:1,helmet:false,armR:[-1.1,0,-.1],elbowR:1.0,armL:[-1.0,0,.2],elbowL:1.1,head:[.45,0,0]});}
// 15. March 1945, the river Rhine
function rhineSet(o){o=o||{};ground('R',(x,z)=>.4*Math.sin(x*.05)+(Math.abs(z)<30?-2:0),[.45,.58,.3],[-300,300,-300,300],1,.8);
 draw(BOX,{p:[0,-.6,0],s:[600,.1,60],c:[.2,.38,.48],pat:5,g:.6,noShadow:1,noInk:1});
 for(let i=0;i<10;i++){const x=-140+i*30;tree(xf([x,0,-48-(i%2)*8]),1.6);tree(xf([x+12,0,46+(i%2)*6]),1.6);}}
function sRhine(t){const k=ease(ss(0,3.5,t));const E=[lerp(-40,-25,k),lerp(16,12,k),lerp(78,66,k)],TG=[0,0,0];
 env(E_(DAWN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,0],r:60}}));rhineSet();
 for(let i=0;i<5;i++)house(xf([-60+i*12,0,-62]),{w:6,d:5,style:'plaster'});
 for(let i=0;i<8;i++)tank(xf([-30+i*9,0,40+(i%2)*6],[0,Math.PI,0]),{rubber:1,seed:i});
 for(let i=0;i<3;i++){const x=lerp(-50,40,((t/3.5)*.3+i*.33)%1);draw(BOX,{p:[x,-.4,(i-1)*8],s:[3,.5,1.2],c:[.4,.35,.28]});}}
// 16. 1,100 men pretend to be two divisions
function sFake(t){const k=ease(ss(0,3.8,t));const E=[lerp(30,20,k),lerp(16,12,k),lerp(78,68,k)],TG=[0,1,44];
 env(E_(DAWN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,46],r:40}}));rhineSet();
 const r=rnd(7);for(let i=0;i<30;i++){const x=-60+(i%10)*12+r()*3,z=38+Math.floor(i/10)*9+r()*2;if(i%4==3)truck(xf([x,0,z],[0,Math.PI+r()*.4,0]),{gold:.5});else tank(xf([x,0,z],[0,Math.PI+r()*.4,0]),{rubber:1,seed:i,gold:.5});}
 // speaker trucks and radio masts
 truck(xf([30,0,46],[0,-.5,0]),{half:1,speaker:1,spkGold:1});lineC(xf([0,0,0]),[-30,0,60],[-30,9,60],.08,[.3,.3,.3]);
 if(t>.5)camPlaque(E,TG,34,0,5.5,3.2,Math.round(2*ss(.8,1.6,t)),1,'DIVISIONS');}
// 17. map: fake crossing vs the real crossing
function rhineMap(t){return mkCanvas(1024,1024,(g,w,h)=>{g.fillStyle='#dfe8c9';g.fillRect(0,0,w,h);
 g.strokeStyle='#6fb2dc';g.lineWidth=70;g.lineCap='round';g.beginPath();g.moveTo(560,-40);g.bezierCurveTo(460,250,640,420,520,560);g.bezierCurveTo(420,700,560,860,480,1080);g.stroke();
 g.fillStyle='#1b2a44';g.font='800 44px Montserrat';g.textAlign='center';g.fillText('RHINE',700,140);
 const a1=ss(.2,.7,t);g.globalAlpha=a1;g.fillStyle='#FFB52E';g.beginPath();g.arc(330,640,70,0,7);g.fill();g.fillStyle='#1b2a44';g.font='800 38px Montserrat';g.fillText('FAKE ARMY',330,750);
 g.globalAlpha=ss(.8,1.3,t);g.fillStyle='#2c6a3f';g.beginPath();g.arc(330,250,70,0,7);g.fill();g.fillStyle='#1b2a44';g.fillText('REAL CROSSING',330,150);
 g.strokeStyle='#2c6a3f';g.lineWidth=14;g.beginPath();g.moveTo(400,260);g.lineTo(400+260*ss(1.0,1.8,t),300);g.stroke();
 g.globalAlpha=1;g.setLineDash([16,12]);g.strokeStyle='#555';g.lineWidth=6;g.beginPath();g.moveTo(220,320);g.lineTo(220,600);g.stroke();g.setLineDash([]);
 g.fillStyle='#555';g.font='700 34px Montserrat';g.save();g.translate(180,460);g.rotate(-Math.PI/2);g.fillText('MILES APART',0,0);g.restore();});}
function sMapR(t){const k=ease(ss(0,2.05,t));const E=[lerp(.1,0,k),lerp(3.9,3.6,k),lerp(1.3,1.1,k)],TG=[0,.42,-.05];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,2.4,.8],plR:5,shadow:{c:[0,.8,0],r:1.6},sky:[.95,.92,.86]}));
 draw(BOX,{p:[0,.38,0],s:[2.4,.08,2.2],c:[.45,.3,.17],pat:2,patS:3});draw(BOX,{p:[0,-.5,0],s:[8,1,8],c:[.35,.36,.4],pat:6});
 dynTex('rmap',rhineMap(t));draw(QUAD,{p:[0,.425,0],r:[-Math.PI/2,0,0],s:[1.7,1.7,1],c:[1,1,1],tex:1,u:1,noInk:1,noShadow:1});
 for(let i=0;i<3;i++)tank(xf([-.4+i*.1,.43,.21],[0,Math.PI,0],.028),{rubber:1,gold:.8});}
// 18. the real army crosses: boats and a pontoon bridge, little resistance
function sCross(t){const k=ease(ss(0,2.9,t));const E=[lerp(-30,-22,k),lerp(8,6,k),lerp(45,40,k)],TG=[0,0,0];
 env(E_(DAWN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,0],r:40}}));rhineSet();
 for(let i=0;i<10;i++){draw(BOX,{p:[12,-.35,-27+i*6],s:[3,.5,5.6],c:[.35,.38,.3]});}draw(BOX,{p:[12,-.05,0],s:[4,.12,60],c:[.45,.38,.28],pat:2});
 for(let i=0;i<3;i++){const z=lerp(26,-24,((t/2.9)*.6+i*.25)%1);truck(xf([12,0,z],[0,Math.PI,0]),{});}
 for(let i=0;i<4;i++){const z=lerp(24,-22,(t/2.9*.5+i*.22)%1);const x=-14+i*5;const P=xf([x,-.45,z],[0,Math.PI,0]);draw(BOX,{P,p:[0,0,0],s:[1.6,.4,4],c:[.35,.38,.3]});
  for(let j=0;j<3;j++)gi(cxf(P,xf([0,-.45,-1+j*.9])),j+i,{sit:1,armR:[-.8,0,.2],elbowR:.6});}}
// 19. lives saved (estimate)
function sLives(t){const k=ease(ss(0,4.35,t));const E=[lerp(-11,-8,k),lerp(3.8,3.4,k),lerp(43,41,k)],TG=[0,2.5,26];
 env(E_(DAWN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,32],r:14},bloom:.2}));rhineSet();
 for(let i=0;i<8;i++){const x=lerp(-14,-6,t/4.35)+i*1.7;gi(xf([x,0,33+(i%2)*.8],[0,Math.PI/2,0]),i,{walk:1,phase:TIME*6.5+i});}
 if(t>.2)camPlaque(E,TG,16,0,2.6,1.7,Math.round(15000*ss(.4,2.6,t)),5,'LIVES SAVED (EST.)');}
// 20. kept secret: decoys folded into crates and locked away
function sSecret(t){const k=ease(ss(0,3.6,t));const E=[lerp(3.2,2.6,k),lerp(2.4,2.1,k),lerp(4.4,3.8,k)],TG=[0,.9,0];
 env(IN({eye:E,tgt:TG,fov:42,plP:[0,3,1],plR:8,shadow:{c:[0,0,0],r:3}}));draw(BOX,{p:[0,-.5,0],s:[12,1,12],c:[.42,.4,.36],pat:6});draw(BOX,{p:[0,2.5,-3],s:[12,6,.2],c:[.5,.48,.42],pat:3});
 for(let i=0;i<3;i++){const x=-1.4+i*1.4;draw(BOX,{p:[x,.5,-.8],s:[1.2,1.0,1.0],c:[.45,.4,.25],pat:2,patS:3});}
 // the lid closes on the middle crate full of folded rubber
 const lid=ss(.6,1.6,t);draw(BOX,{p:[0,1.0,.2],s:[1.2,.06,1.0],c:[.5,.45,.28],pat:2,patS:3});for(let i=0;i<3;i++)draw(BOX,{p:[0,.55+i*.13,.2],s:[1.0,.12,.85],c:OD,g:.35,gold:.5});
 const LP=xf([0,1.03,-.3],[-(1-lid)*1.6,0,0]);draw(BOX,{P:LP,p:[0,0,.5],s:[1.22,.07,1.02],c:[.5,.45,.28],pat:2,patS:3});
 for(const sd of[-1,1])draw(BOX,{p:[sd*.6,.6,.2],s:[.03,1.0,1.02],c:[.5,.45,.28],pat:2,patS:3});draw(BOX,{p:[0,.6,.71],s:[1.22,1.0,.03],c:[.5,.45,.28],pat:2,patS:3});
 if(lid>.95){draw(BOX,{p:[0,.85,.74],s:[.16,.18,.06],c:[.75,.6,.25],g:1,gold:1});draw(TUBE,{p:[0,.97,.74],r:[Math.PI/2,0,0],s:[.06,.03,.06],c:[.6,.6,.62]});}}
// archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 tank(xf([0,.93,1.2],[0,.6+t*.25,0],.12),{rubber:1,gold:.5});}
// ---------- timeline ----------
const S=[[0,2.45,sGlobe],[2.45,5.2,sCyclists],[5.2,8.6,sLift],[8.6,12.3,sStrong],[12.3,16.1,sReveal],[16.1,18.3,sTitle],[18.3,23.2,sArtist],[23.2,27.35,sJob],
 [27.35,31.6,sSetup],[31.6,35.15,sPhoto],[35.15,39.3,sSound],[39.3,43.65,sRings],[43.65,47.2,sRadio],[47.2,49.3,sMorse],[49.3,51.9,sPatch],[51.9,55.4,sRhine],
 [55.4,59.2,sFake],[59.2,61.25,sMapR],[61.25,64.15,sCross],[64.15,68.5,sLives],[68.5,72.1,sSecret],[72.1,80.0,sArchive]];
const END=80.0;
const YP=y=>(y-1940)/60;
const RIB=[[2.45,YP(1944.5),'1944'],[51.95,YP(1945.2),'MARCH 1945'],[68.6,YP(1996),'1996']];
function overlays(T,fn,lt){const al=ss(2.45,2.95,T)*(1-ss(71.8,72.1,T));
 if(T<51.9)badge('FRANCE','WORLD WAR II · 1944',LON,LAT,T,al);else badge('RIVER RHINE','GERMANY · 1945',LON2,LAT2,T,al);
 ribbon(T,RIB,['1940','2000'],al);
 seal(1,'SIGHT',27.4,T);seal(2,'SOUND',35.2,T);seal(3,'RADIO',43.7,T);
 if(fn===sCyclists)tag('NORMANDY, 1944',W/2,420,2.7,5.15,T,{size:42});
 if(fn===sLift)bigText([['A 40-TON',84,PARCH],['TANK?',120,GOLD]],6.6,8.55,T,640);
 if(fn===sStrong)tag('"VERY STRONG"',W/2,420,10.2,12.25,T,{size:44});
 if(fn===sReveal)tag(T<14.6?'MADE OF RUBBER':'FILLED WITH AIR',W/2,420,13.2,16.05,T,{size:42});
 if(fn===sTitle)bigText([['THE GHOST',100,PARCH],['ARMY',140,GOLD]],16.2,18.25,T,600);
 if(fn===sArtist)museum('THE GHOST ARMY','artists · designers · sound experts','U.S. Army, 1944–45',560,960,18.6,23.1,T,'r');
 if(fn===sJob)tag('MISSION: FAKE AN ARMY',W/2,420,23.4,27.3,T,{size:38});
 if(fn===sSetup)tag('INFLATED OVERNIGHT',W/2,420,29.5,31.55,T,{size:40});
 if(fn===sPhoto){const a=1;cx.save();cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=6;const L=90,x0=140,y0=560,x1=940,y1=1220;for(const[x,y,dx,dy]of[[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]]){cx.beginPath();cx.moveTo(x,y+dy*L);cx.lineTo(x,y);cx.lineTo(x+dx*L,y);cx.stroke();}
  cx.beginPath();cx.moveTo(W/2-40,(y0+y1)/2);cx.lineTo(W/2+40,(y0+y1)/2);cx.moveTo(W/2,(y0+y1)/2-40);cx.lineTo(W/2,(y0+y1)/2+40);cx.stroke();cx.restore();
  tag('ENEMY SPY PLANE VIEW',W/2,420,31.8,35.1,T,{size:38});flash(window._shutter*.8);}
 if(fn===sSound)tag('RECORDED TANK NOISE',W/2,420,37.3,39.25,T,{size:40});
 if(fn===sRings)tag('HEARD 15 MILES AWAY',W/2,420,40.9,43.6,T,{size:40});
 if(fn===sRadio)tag('FAKE RADIO MESSAGES',W/2,420,45.6,47.15,T,{size:38});
 if(fn===sMorse)tag('COPYING REAL OPERATORS',W/2,420,47.3,49.25,T,{size:36});
 if(fn===sPatch)tag('FAKE UNIT PATCHES',W/2,420,49.5,51.85,T,{size:40});
 if(fn===sRhine)tag('THE RIVER RHINE',W/2,420,53.6,55.35,T,{size:42});
 if(fn===sFake)tag('1,100 MEN',W/2,420,55.6,59.15,T,{size:44});
 if(fn===sCross)tag('LITTLE RESISTANCE',W/2,420,61.5,64.1,T,{size:42});
 if(fn===sLives)tag('UP TO 30,000',W/2,420,66.2,68.45,T,{size:44});
 if(fn===sSecret)tag('SECRET UNTIL 1996',W/2,420,68.8,72.05,T,{size:42});
 if(fn===sArchive){archiveCard([['THE GHOST ARMY'],'Its story stayed secret until 1996.','In 2022, the U.S. Congress awarded','its soldiers the Congressional Gold','Medal, a top civilian honor.'],72.4,T);{const a=ss(77.6,78.2,T);if(a>0){cx.fillStyle=`rgba(14,27,44,${a})`;cx.fillRect(0,0,W,H);}}outro(77.6,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
