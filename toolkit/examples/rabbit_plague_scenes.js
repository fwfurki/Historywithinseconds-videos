// ===== 24 RABBITS THAT CONQUERED A CONTINENT (Australia, 1859) — HistoryWithinSeconds =====
const SUBS=window.SUBS_DATA;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(Object.assign(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),{noShadow:1}),val,dig,cap,k);}
function G(P,g){return Object.assign({},P,{gold:g||0});}
const E_=(B,o)=>Object.assign({},B,o);
const TEXC=new Map();function textTex(key,w,h,f){if(!TEXC.has(key))TEXC.set(key,mkCanvas(w,h,f));useTex(key,TEXC.get(key));}
const SUN={sky:[.92,.9,.88],gnd:[.6,.54,.44],sunC:[1,.95,.82],sunD:[-.4,.78,.55],fog:[.86,.88,.92],fogD:.003,skyTop:[.25,.52,.92],clouds:.3,toon:.12};
const GOLDHR={sky:[.95,.86,.78],gnd:[.6,.5,.4],sunC:[1,.84,.6],sunD:[.75,.35,.4],fog:[.98,.84,.68],fogD:.004,skyTop:[.32,.48,.82],clouds:.4,toon:.12};
const OUTBACK={sky:[.95,.9,.84],gnd:[.7,.5,.36],sunC:[1,.93,.8],sunD:[-.3,.8,.5],fog:[.92,.86,.78],fogD:.003,skyTop:[.2,.5,.95],clouds:.2,toon:.12};
const IN=o=>Object.assign({noSky:1,sky:[.86,.82,.76],gnd:[.5,.44,.38],sunC:[.78,.72,.62],sunD:[-.3,.85,.4],fog:[.4,.36,.32],fogD:.008,plC:[1,.9,.72],plR:9,toon:.12},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.5)*2.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
let GK='';function ground(key,hf,c,box,pat,ps){if(GK!==key){setGrid(box[0],box[1],box[2],box[3],hf);GK=key;}draw(GRID,{c:c||[.5,.6,.3],pat:pat||1,patS:ps||1.1});}
const WOOD=[.5,.34,.2],PAPER=[.96,.93,.85];
// ---------- rabbit (SDF, faces +z, ~1 unit long; scale ~.45) ----------
function rabbitSDF(){return(x,y,z)=>{let d=SD.ell(x,y,z,[0,.38,-.06],[.25,.25,.34]);
 for(const sd of[-1,1])d=SD.smin(d,SD.ell(x,y,z,[sd*.13,.3,-.2],[.13,.19,.2]),.08);
 d=SD.smin(d,SD.ell(x,y,z,[0,.44,.16],[.19,.2,.2]),.1);d=SD.smin(d,SD.ell(x,y,z,[0,.66,.32],[.15,.15,.18]),.08);d=SD.smin(d,SD.ell(x,y,z,[0,.6,.46],[.09,.08,.08]),.05);
 for(const sd of[-1,1]){d=SD.smin(d,SD.rc(x,y,z,[sd*.06,.76,.27],[sd*.11,1.12,.2],.055,.04),.03);
  d=SD.smin(d,SD.rc(x,y,z,[sd*.09,.32,.24],[sd*.09,.03,.3],.05,.04),.04);d=SD.smin(d,SD.ell(x,y,z,[sd*.13,.05,-.1],[.07,.05,.19]),.04);}
 return Math.max(d,-y);};}
function rabbit(P,o){o=o||{};const m=propMesh('rabbitA',rabbitSDF(),[-.36,-.02,-.5],[.36,1.2,.6],.02);const k=o.k||.45;const hop=o.hop===undefined?0:Math.abs(Math.sin(o.hop));
 const Q=cxf(P,xf([0,hop*.5*k,0],[-hop*.35+(o.sit?-.15:0),0,0],k));const c=o.c||[.56,.46,.36];draw(m,{P:Q,c,gold:o.gold||0,noShadow:o.lod?1:0});
 if(!o.lod){draw(SPH,{P:Q,p:[0,.42,-.42],s:[.09,.09,.09],c:[.96,.95,.92],noInk:1});for(const sd of[-1,1]){draw(SPH,{P:Q,p:[sd*.105,.7,.4],s:[.03,.035,.03],c:[.08,.06,.05],noInk:1});draw(SPH,{P:Q,p:[sd*.1,.96,.25],r:[0,0,sd*.1],s:[.02,.12,.03],c:[.85,.6,.58],noInk:1});}}}
const RC=[[.56,.46,.36],[.5,.42,.34],[.62,.52,.4],[.46,.38,.3],[.58,.5,.42]];
function herd(n,seed,area,t,o){o=o||{};const r=rnd(seed);for(let i=0;i<n;i++){const x=area[0]+r()*(area[1]-area[0]),z=area[2]+r()*(area[3]-area[2]);const yaw=r()*6.28;const ph=r()*6.28;const sp=o.still?0:(.6+r()*.8);
 const mv=o.still?0:((t*sp*.4+r())%1);const hp=o.still?0:(t*7+ph);const dx=Math.sin(yaw)*mv*1.2,dz=Math.cos(yaw)*mv*1.2;if(o.filter&&!o.filter(x,z,i))continue;const y=o.hf?o.hf(x+dx,z+dz):0;
 rabbit(xf([x+dx,y,z+dz],[0,yaw,0]),{k:(o.k||.45)*(.85+r()*.3),hop:hp,c:RC[i%5],lod:o.lod,gold:o.gold});}}
// ---------- other props ----------
function sheepSDF(){return(x,y,z)=>{let d=SD.ell(x,y,z,[0,.62,0],[.36,.3,.5]);d=d+.035*vnoise3(x*9,y*9,z*9);d=SD.smin(d,SD.ell(x,y,z,[0,.72,.55],[.12,.14,.18]),.05);
 for(const sd of[-1,1])for(const zz of[-.3,.3])d=SD.smin(d,SD.rc(x,y,z,[sd*.16,.45,zz],[sd*.16,0,zz],.05,.04),.03);return Math.max(d,-y);};}
function sheep(P){const m=propMesh('sheepA',sheepSDF(),[-.5,-.02,-.62],[.5,1.0,.82],.025);draw(m,{P,c:[.94,.92,.86],pat:6,patS:6});draw(SPH,{P,p:[0,.72,.62],s:[.11,.12,.13],c:[.18,.15,.14]});}
function austin(P,o){o=o||{};return person(G(P,o.gold),Object.assign({coat:[.36,.3,.22],shirt:[.94,.92,.86],pants:[.42,.36,.28],shoes:[.2,.14,.1],hair:[.3,.2,.12],moustache:1,beard:1,hat:'bowler',hatc:[.25,.2,.15],longcoat:1,seed:11},o));}
function homestead(){house(xf([0,0,0]),{w:6,d:5,floors:1,style:'plaster',wall:[.9,.86,.76],roof:[.55,.3,.22],trim:[.95,.94,.9]});draw(BOX,{p:[0,1.25,2.9],s:[6.6,.1,1.6],c:[.55,.3,.22]});for(let i=0;i<5;i++)draw(CYL,{p:[-3+i*1.5,0,3.6],s:[.06,1.25,.06],c:[.92,.9,.86]});}
function gumTree(x,z,k){tree(xf([x,0,z]),k||1.2,[.42,.55,.38],'acacia');}
function windmill(P,t){for(const sx of[-1,1])for(const sz of[-1,1])draw(CYL,{P,p:[sx*.7,0,sz*.7],r:[-sz*.09,0,sx*.09],s:[.05,7.2,.05],c:[.55,.55,.58]});
 for(let i=0;i<4;i++)draw(BOX,{P,p:[0,1.2+i*1.6,0],s:[1.4-i*.25,.05,1.4-i*.25],c:[.55,.55,.58]});draw(BOX,{P,p:[0,7.3,0],s:[.4,.4,.8],c:[.5,.5,.52]});
 const Q=cxf(P,xf([0,7.3,.6],[0,0,t*2.5]));for(let i=0;i<12;i++)draw(BOX,{P:Q,p:[0,0,0],r:[0,0,i/12*Math.PI*2],s:[.18,3.0,.02],c:[.75,.76,.78],noShadow:1});draw(BOX,{P,p:[0,7.3,-1.2],s:[.05,1.0,1.4],c:[.72,.73,.75]});}
// ---------- terrain ----------
function hfHill(x,z){return 2.2*Math.exp(-((x)*(x)+(z+30)*(z+30))/500)+.3*Math.sin(x*.12)*Math.cos(z*.1);}
function hfFlat(x,z){return .2*Math.sin(x*.1)*Math.cos(z*.13);}
// ---------- Australia map (dynamic spread) ----------
const AU={lo0:112,lo1:155,la0:-44,la1:-10};const MW=15,MH=MW*(AU.la1-AU.la0)/((AU.lo1-AU.lo0)*.89);
const AX=(lo,w)=>(lo-AU.lo0)/(AU.lo1-AU.lo0)*w,AY=(la,h)=>(AU.la1-la)/(AU.la1-AU.la0)*h;
const AUBASE=mkCanvas(1600,Math.round(1600*MH/MW),(g,w,h)=>{g.fillStyle='#bcd3d6';g.fillRect(0,0,w,h);g.fillStyle='#efe3c8';g.strokeStyle='#6b5a3e';g.lineWidth=3;
 LAND.forEach(poly=>{g.beginPath();poly.forEach(([x,y],i)=>{i?g.lineTo(AX(x,w),AY(y,h)):g.moveTo(AX(x,w),AY(y,h));});g.closePath();g.fill();g.stroke();});
 g.strokeStyle='rgba(80,90,100,.18)';g.lineWidth=2;for(let lo=115;lo<155;lo+=5){g.beginPath();g.moveTo(AX(lo,w),0);g.lineTo(AX(lo,w),h);g.stroke();}for(let la=-40;la<-10;la+=5){g.beginPath();g.moveTo(0,AY(la,h));g.lineTo(w,AY(la,h));g.stroke();}});
const AUDYN=mkCanvas(AUBASE.width,AUBASE.height,()=>{});
const GEE=[144.36,-38.15];
function spreadMap(R){const g=AUDYN.getContext('2d'),w=AUDYN.width,h=AUDYN.height;g.drawImage(AUBASE,0,0);if(R>0){g.save();g.beginPath();LAND.forEach(poly=>{poly.forEach(([x,y],i)=>{i?g.lineTo(AX(x,w),AY(y,h)):g.moveTo(AX(x,w),AY(y,h));});g.closePath();});g.clip();
 const cx_=AX(GEE[0],w),cy_=AY(GEE[1],h),rp=R/(AU.lo1-AU.lo0)*w;const gr=g.createRadialGradient(cx_,cy_,Math.max(1,rp*.75),cx_,cy_,rp);gr.addColorStop(0,'rgba(130,84,44,.62)');gr.addColorStop(1,'rgba(130,84,44,0)');g.fillStyle=gr;g.beginPath();g.arc(cx_,cy_,rp,0,7);g.fill();
 const r=rnd(5);g.fillStyle='rgba(80,50,25,.75)';for(let i=0;i<900;i++){const a=r()*6.28,d=Math.sqrt(r())*rp*.95;g.beginPath();g.arc(cx_+Math.cos(a)*d,cy_+Math.sin(a)*d,3,0,7);g.fill();}
 g.strokeStyle='rgba(255,181,46,.9)';g.lineWidth=6;g.beginPath();g.arc(cx_,cy_,rp,0,7);g.stroke();g.restore();}
 g.strokeStyle='#8a6a2a';g.lineWidth=12;g.strokeRect(6,6,w-12,h-12);dynTex('audyn',AUDYN);}
function mapTable(){draw(BOX,{p:[0,-.2,0],s:[MW+1.2,.4,MH+1.2],c:WOOD,pat:2,patS:1});draw(QUAD,{p:[0,.003,0],r:[-Math.PI/2,0,0],s:[MW,MH,1],c:[.95,.93,.9],tex:3,u:1,noInk:1});draw(BOX,{p:[0,-.5,0],s:[60,.2,50],c:[.42,.3,.22],pat:2,patS:1.5});}
function mp(lo,la){return[-MW/2+(lo-AU.lo0)/(AU.lo1-AU.lo0)*MW,0,-MH/2+(AU.la1-la)/(AU.la1-AU.la0)*MH];}
// ================= SCENES =================
function sGlobe(t){const k=ease(ss(0,1.5,t));env({...SPACE,eye:[0,0,lerp(6.2,3.4,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),GEE[0],GEE[1],(1-k)*2.0,ss(.4,1.1,t));stars(90,40);}
// 1. a gentleman who wanted hunting
function estate(){ground('est',hfFlat,[.44,.6,.3],[-70,70,-70,70],1,1.1);grass('estg',hfFlat,-12,12,-8,10,500,[.42,.62,.3],3);
 for(const[x,z,k]of[[-9,-12,1.3],[8,-14,1.5],[14,-4,1.1],[-15,-3,1.2],[-4,-22,1.4],[20,-24,1.3]])gumTree(x,z,k);fence(xf([0,0,-6]),16,{c:[.82,.78,.7]});}
function sHunter(t){const k=ease(ss(0,2.9,t));const E=[lerp(4.5,3.2,k),lerp(1.9,1.75,k),lerp(6.5,4.6,k)],TG=[-.2,1.45,0];
 env(E_(GOLDHR,{eye:E,tgt:TG,fov:42,far:900,shadow:{c:[0,0,0],r:7},dof:[Math.hypot(E[0],E[2]),5]}));estate();
 austin(xf([0,hfFlat(0,0),0],[0,.5,0]),{armR:[-.35,0,.15],elbowR:.5,head:[.1,-.35,0],gold:.5});draw(CYL,{p:[.42,0,.3],r:[0,0,.12],s:[.025,1.0,.025],c:[.3,.2,.12]});
 cow(xf([-3.2,hfFlat(-3.2,-1.5),-1.4],[0,1.2,0]),[.82,.78,.72]);}
// 2. ...he started a war: rabbits pour over the hill
function sWar(t){const k=ease(ss(0,2.7,t));const E=[lerp(-2,1,k),lerp(2.4,3.2,k),lerp(10,8.5,k)],TG=[0,.9,-10];
 env(E_(GOLDHR,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,-6],r:16},desat:.15}));ground('hill',hfHill,[.5,.6,.3],[-80,80,-80,60],1,1.1);
 austin(xf([0,hfHill(0,3),3],[0,Math.PI,0]),{gold:.55,armR:[-.2,0,.15],elbowR:.3});
 const n=Math.floor(ss(0,2.0,t)*220);const r=rnd(8);for(let i=0;i<n;i++){const x=-26+r()*52,z0=-26+r()*5;const z=z0+(t-i/220*2.0)*6*(.7+r()*.6);rabbit(xf([x,hfHill(x,z),z]),{k:.62,hop:t*8+i,c:RC[i%5],lod:z<-12?1:0});}}
// 3. museum exhibit: Thomas Austin
function gallery(wc){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.52,.38,.27],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:wc,pat:6});
 for(const sd of[-1,1])draw(BOX,{p:[sd*6,4,0],s:[.3,9,20],c:wc,pat:6});
 for(let i=0;i<3;i++){draw(BOX,{p:[-3.4+i*3.4,3.2,-5.8],s:[1.6,1.1,.08],c:[.75,.6,.25],g:.6});draw(BOX,{p:[-3.4+i*3.4,3.2,-5.75],s:[1.4,.9,.04],c:[[.55,.7,.5],[.8,.72,.55],[.6,.66,.78]][i],noInk:1});}}
function sPlinth(t){const a=-.6+t*.35;const R=lerp(5.6,4.8,ease(ss(0,2.2,t)));const E=[Math.sin(a)*R,lerp(2.6,2.3,ss(0,2.2,t)),Math.cos(a)*R],TG=[0,1.95,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,4.5,2.5],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));gallery([.36,.44,.38]);
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 austin(xf([0,1.08,0],[0,t*.3,0]),{gold:.55,armR:[-.5,0,.3],elbowR:1.2});rabbit(xf([.55,1.08,.35],[0,.8,0]),{k:.4,sit:1});}
// 4. his farm near Geelong; missing England
function sFarm(t){const k=ease(ss(0,2.1,t));const E=[lerp(-7,-4.5,k),lerp(3.2,2.6,k),lerp(15,12.5,k)],TG=[-1.8,2.2,4];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,0],r:12}}));estate();homestead();
 const r=rnd(4);for(let i=0;i<9;i++)sheep(xf([-9+r()*7,hfFlat(0,0),2+r()*6],[0,r()*6,0],.9));
 austin(xf([-2.4,0,5.6],[0,-.5,0]),{gold:.45,head:[-.25,.3,0]});
 // daydream of England: small green hedge frame + thought cloud
 const a=ss(.3,.8,t);if(a>0){const P=xf([-1.6,4.0+Math.sin(TIME*2)*.08,5.2],[0,-.3,0],a);for(let i=0;i<7;i++){const an=i/7*6.28;draw(SPH,{P,p:[Math.cos(an)*1.1,Math.sin(an)*.6,0],s:[.5,.45,.3],c:[.98,.98,.98],noInk:1});}
  draw(SPH,{P,p:[0,0,0],s:[1.2,.7,.32],c:[.98,.98,.98],noInk:1});draw(QUAD,{P,p:[0,0,.33],s:[1.7,.9,1],c:[1,1,1],tex:3,noInk:1});textTex('eng',512,270,(g,w,h)=>{g.fillStyle='#f6f4ee';g.fillRect(0,0,w,h);g.fillStyle='#7fb069';g.fillRect(0,150,w,120);g.fillStyle='#5d8a4b';for(let i=0;i<9;i++){g.beginPath();g.arc(30+i*60,150,30,Math.PI,0);g.fill();}
   g.fillStyle='#a57a50';g.beginPath();g.ellipse(330,205,38,22,0,0,7);g.fill();g.beginPath();g.ellipse(360,170,18,26,.3,0,7);g.fill();g.fillStyle='#1d1a16';g.font='700 44px Cinzel';g.textAlign='center';g.fillText('ENGLAND',w/2,80);});draw(QUAD,{P,p:[0,0,.33],s:[1.7,.9,1],c:[1,1,1],tex:3,noInk:1});
  for(let i=0;i<3;i++)draw(SPH,{p:[-2.3+i*.2,2.35+i*.4,5.6-i*.1],s:[.12+i*.05,.12+i*.05,.08],c:[.98,.98,.98],noInk:1});}}
// 5. the ship from England
function sShip(t){const k=ease(ss(0,2.4,t));const E=[lerp(26,22,k),lerp(8,6,k),lerp(22,28,k)],TG=[0,4.5,lerp(2,6,k)];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,0],r:16}}));draw(BOX,{p:[0,-.5,0],s:[600,1,600],c:[.12,.36,.5],pat:5,patS:.3,g:.6,noShadow:1});
 brig(seaP([0,0,t*2.0],0,TIME,.6),{flap:.35});const P=seaP([0,0,t*2.0],0,TIME,.6);for(let i=0;i<3;i++){const Q=cxf(P,xf([-.4+i*.45,1.4,-3.5]));draw(BOX,{P:Q,p:[0,.2,0],s:[.42,.4,.42],c:[.62,.46,.28],pat:2,patS:5});}}
// 6. Christmas Day: 24 arrive at the dock
function dock(){draw(BOX,{p:[0,-.6,-30],s:[300,1,120],c:[.14,.38,.5],pat:5,patS:.3,g:.6,noShadow:1});draw(BOX,{p:[0,-.2,8],s:[40,1,14],c:[.55,.4,.26],pat:2,patS:1.4});
 for(let i=0;i<9;i++)draw(CYL,{p:[-16+i*4,-2,1.2],s:[.22,2.2,.22],c:[.4,.3,.2]});for(let i=0;i<4;i++){crate(xf([-6+i*.8,.3,5+(i%2)*.7]));barrel(xf([5+i*.7,.3,6]));}
 house(xf([-10,.3,11]),{w:6,d:5,floors:2,style:'brick',wall:[.62,.42,.3]});house(xf([4,.3,12]),{w:7,d:5,floors:2,style:'plaster',wall:[.88,.84,.74]});lamppost(xf([0,.3,3]));}
function cage(P,open){draw(BOX,{P,p:[0,.05,0],s:[1.2,.1,.8],c:[.5,.36,.22],pat:2,patS:4});for(const sx of[-1,1])for(const sz of[-1,1])draw(BOX,{P,p:[sx*.57,.4,sz*.37],s:[.06,.7,.06],c:[.5,.36,.22]});
 draw(BOX,{P,p:[0,.78,0],s:[1.2,.06,.8],c:[.5,.36,.22],pat:2,patS:4});for(let i=0;i<9;i++)draw(CYL,{P,p:[-.5+i*.125,.1,-.37],s:[.012,.68,.012],c:[.35,.3,.25]});
 const P2=cxf(P,xf([0,.1,.37],[-(open||0)*1.5,0,0]));for(let i=0;i<9;i++)draw(CYL,{P:P2,p:[-.5+i*.125,0,0],s:[.012,.68,.012],c:[.35,.3,.25]});draw(BOX,{P:P2,p:[0,.68,0],s:[1.2,.05,.05],c:[.5,.36,.22]});}
function sDock(t){const k=ease(ss(0,3,t));const E=[lerp(-3.5,-2.5,k),lerp(2.3,1.8,k),lerp(10,8,k)],TG=[0,.8,4.2];
 env(E_(SUN,{eye:E,tgt:TG,fov:42,far:900,shadow:{c:[0,0,5],r:8}}));dock();const op=ease(ss(.5,1.2,t));cage(xf([0,.3,4.2],[0,.2,0]),op);
 const n=Math.round(lerp(4,24,ss(.4,2.7,t)));const r=rnd(12);for(let i=0;i<n;i++){const a=r()*3.0-1.5+.2,d=.6+r()*2.6*(.3+.7*ss(1.0,3,t));rabbit(xf([Math.sin(a)*d,.3,4.2+Math.cos(a)*d],[0,a+r(),0]),{k:.36,hop:TIME*6+i,c:RC[i%5]});}
 camPlaque(E,TG,5.0,0,.8,.38,Math.round(24*ss(.4,2.7,t)),2,'RABBITS');
 // Christmas wreath on the post
 for(let i=0;i<12;i++){const an=i/12*6.28;draw(SPH,{p:[Math.cos(an)*.3,1.95+Math.sin(an)*.3,3.15],s:[.11,.11,.08],c:[.2,.45,.24]});}draw(SPH,{p:[0,1.66,3.2],s:[.08,.06,.05],c:[.75,.15,.15]});}
// 7. the letter: "could do little harm"
const LETTER=mkCanvas(800,560,(g,w,h)=>{g.fillStyle='#f2e8d0';g.fillRect(0,0,w,h);g.fillStyle='#3a2a18';g.font='italic 40px "DejaVu Serif"';g.fillText('Barwon Park, 1859',60,80);
 g.fillStyle='rgba(58,42,24,.55)';for(let i=0;i<4;i++)g.fillRect(60,130+i*42,600-i*60,5);g.fillStyle='#7a4a0e';g.font='italic 700 44px "DejaVu Serif"';g.fillText('"...a few rabbits could',60,360);g.fillText('do little harm..."',60,420);
 g.fillStyle='rgba(58,42,24,.5)';g.fillRect(60,470,380,5);});
function sLetter(t){const k=ease(ss(0,2.9,t));const E=[lerp(.9,.35,k),lerp(2.1,1.75,k),lerp(1.8,1.25,k)],TG=[.05,.85,.05];
 env(IN({eye:E,tgt:TG,fov:42,plP:[.6,2.0,1],plR:6,plC:[1,.86,.6],sky:[.8,.74,.64],shadow:{c:[0,.8,0],r:2}}));
 draw(BOX,{p:[0,-.1,0],s:[12,.2,12],c:[.45,.3,.2],pat:2});draw(BOX,{p:[0,2.4,-1.8],s:[12,5,.2],c:[.5,.42,.32],pat:6});
 draw(BOX,{p:[0,.78,0],s:[2.4,.07,1.3],c:[.42,.27,.15],pat:2,patS:3});for(const x of[-1.1,1.1])draw(BOX,{p:[x,.38,0],s:[.1,.76,1.2],c:[.38,.24,.13]});
 useTex('letter',LETTER);draw(QUAD,{p:[0,.82,.08],r:[-Math.PI/2,0,.1],s:[.9,.63,1],c:[1,1,1],tex:3,noInk:1,gold:.25});
 const qa=Math.sin(TIME*5)*.03;draw(CONE,{p:[.42+qa,.95,.2],r:[.5,0,-.7],s:[.03,.45,.012],c:[.95,.93,.88]});draw(CYL,{p:[.55,.82,-.35],s:[.08,.1,.08],c:[.12,.12,.14],g:.8});
 draw(CYL,{p:[-.8,.82,-.3],s:[.08,.02,.08],c:[.75,.6,.3],g:.8});draw(CYL,{p:[-.8,.84,-.3],s:[.035,.25,.035],c:[.96,.94,.88]});draw(SPH,{p:[-.8,1.13,-.3],s:[.03,.06,.03].map(v=>v*(1+.15*Math.sin(TIME*19))),c:[1,.78,.35],u:1,noInk:1,noShadow:1});
 cage(xf([.9,.82,-.35],[0,-.4,0],.4),0);rabbit(xf([.9,.86,-.35],[0,-.2,0]),{k:.26,sit:1});}
// 8. Australia was perfect: golden grassland
function plains(key){ground(key||'pl',hfFlat,[.62,.6,.34],[-90,90,-90,90],1,1.2);grass((key||'pl')+'g',hfFlat,-20,20,-24,8,700,[.72,.66,.38],5);
 for(const[x,z,k]of[[-12,-18,1.4],[9,-22,1.6],[18,-8,1.2],[-20,-6,1.3],[-4,-35,1.5],[25,-30,1.4],[-30,-26,1.5]])gumTree(x,z,k);}
function sLand(t){const k=ease(ss(0,2.4,t));const E=[lerp(-14,-10,k),lerp(7,4,k),lerp(16,13,k)],TG=[0,0,-4];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,-4],r:14}}));plains();herd(30,3,[-10,10,-12,4],t,{hf:hfFlat});}
// 9. burrow cutaway: babies all year round
const BURC=mkCanvas(1024,512,(g,w,h)=>{g.fillStyle='#8a6440';g.fillRect(0,0,w,h);const r=rnd(2);for(let i=0;i<500;i++){g.fillStyle=`rgba(${60+r()*40},${40+r()*30},${20+r()*20},.35)`;g.fillRect(r()*w,r()*h,6,4);}
 g.strokeStyle='#3b2a1a';g.lineCap='round';g.lineJoin='round';g.lineWidth=46;g.beginPath();g.moveTo(140,0);g.quadraticCurveTo(170,160,300,230);g.lineTo(520,260);g.quadraticCurveTo(700,250,820,330);g.stroke();g.beginPath();g.moveTo(520,260);g.quadraticCurveTo(560,360,470,420);g.stroke();g.beginPath();g.moveTo(880,0);g.quadraticCurveTo(860,180,820,330);g.stroke();
 g.fillStyle='#3b2a1a';for(const[x,y,rx,ry]of[[300,240,95,60],[820,340,110,66],[470,420,100,62]]){g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();}g.fillStyle='rgba(200,170,110,.35)';for(const[x,y]of[[300,270],[820,375],[470,452]]){g.beginPath();g.ellipse(x,y,70,18,0,0,7);g.fill();}});
function sBurrow(t){const k=ease(ss(0,2.85,t));const E=[lerp(-1.5,1.2,k),lerp(-.6,-.9,k),lerp(10,9,k)],TG=[0,-1.15,0];
 env(IN({noSky:0,eye:E,tgt:TG,fov:44,far:900,sky:[.9,.9,.92],gnd:[.55,.52,.45],sunC:[1,.95,.84],sunD:[-.3,.8,.6],fog:[.9,.88,.84],fogD:.002,bg:[.93,.9,.84],shadow:{c:[0,-1,0],r:8}}));
 draw(BOX,{p:[0,-1.6,-1],s:[8,3.2,2],c:[.54,.39,.25],pat:7,patS:1.2});draw(BOX,{p:[0,.06,-1],s:[8,.12,2],c:[.62,.6,.34],pat:1});useTex('bur',BURC);draw(QUAD,{p:[0,-1.6,.005],s:[8,3.2,1],c:[1,1,1],tex:3,noInk:1});
 grass('burg',(x,z)=>.12,-4,4,-2,0,120,[.72,.66,.38],7);rabbit(xf([-2.4,.12,-1.2],[0,.6,0]),{k:.5,hop:TIME*5});
 const CH=[[-1.66,-1.6],[1.9,-2.0],[-.33,-2.53]];const months=Math.floor(ss(.2,2.7,t)*12);
 CH.forEach(([x,y],j)=>{rabbit(xf([x-.25,y-.15,.25],[0,.4,0]),{k:.42,c:RC[j],sit:1,gold:.35});const nk=clamp(months-j*3,0,5);for(let i=0;i<nk;i++)rabbit(xf([x+.1+i*.18,y-.15,.3+(i%2)*.1],[0,-.5+i,0]),{k:.2,c:[.62,.55,.48],sit:1});});
 // month ring as small 3D tiles
 for(let i=0;i<12;i++){const on=i<months;draw(BOX,{p:[-3.3+i*.6,.7,0],s:[.46,.36,.06],c:on?[1,.74,.28]:[.6,.58,.55],u:on?1:0,noInk:1});}
 textTex('mon',1024,64,(g,w,h)=>{g.fillStyle='#1d1a16';g.font='700 34px Montserrat';g.textAlign='center';'JFMAMJJASOND'.split('').forEach((c,i)=>g.fillText(c,(i+.5)/12*w,44));});draw(QUAD,{p:[0,.7,.04],s:[7.2,.4,1],c:[1,1,1],tex:3,noInk:1,u:1,a:.999});}
// 10. farms meant endless food
function sCrops(t){const k=ease(ss(0,2.2,t));const E=[lerp(4,2.5,k),lerp(1.5,1.2,k),lerp(6,4.5,k)],TG=[0,.4,0];
 env(E_(SUN,{eye:E,tgt:TG,fov:42,far:900,shadow:{c:[0,0,0],r:6},dof:[4,4]}));ground('crop',(x,z)=>0,[.68,.6,.3],[-60,60,-60,60],7,1);
 for(let i=0;i<14;i++)draw(BOX,{p:[0,.04,-14+i*2],s:[40,.08,.9],c:[.55,.44,.28],pat:7,noShadow:1});const r=rnd(6);
 for(let i=0;i<90;i++){const x=-6+r()*10,z=-12+Math.floor(r()*14)*2;draw(CONE,{p:[x,0,z],s:[.12,.6+r()*.3,.12],c:[.45,.66,.3]});}
 for(let i=0;i<9;i++){const x=-1.5+r()*3,z=-2+r()*3;const munch=Math.sin(TIME*14+i)*.04;rabbit(xf([x,0,z],[munch,r()*6,0]),{k:.42,c:RC[i%5],hop:i%3?0:TIME*6+i});}
 fence(xf([0,0,-16]),14,{c:[.82,.78,.7]});}
// 11. almost nothing hunted them
function sNoPred(t){const k=ease(ss(0,2.1,t));const E=[lerp(-3,-1.5,k),lerp(4,6,k),lerp(9,8,k)],TG=[0,.5,0];
 env(E_(GOLDHR,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,0],r:9}}));plains('pl2');
 herd(14,21,[-5,5,-4,3],t,{hf:hfFlat,still:1});const r=rnd(4);for(let i=0;i<5;i++)rabbit(xf([-3+i*1.4,hfFlat(0,0),2.5],[0,r()*.6-.3,0]),{k:.45,c:RC[i],sit:1});
 // an empty "predator" silhouette: a rock with a question mark-like perch
 rock(xf([4.5,0,-3]),1.4,null,1);}
// 12/13. the map: spread
function sMapSpread(t){const R=lerp(0,22,ss(.2,5.6,t));spreadMap(R);const g=mp(GEE[0],GEE[1]);const k=ease(ss(0,5.6,t));
 const E=[g[0]+lerp(1.5,-1,k),lerp(7,13,k),g[2]+lerp(5,9,k)],TG=[lerp(g[0],g[0]-2.5,k),0,lerp(g[2],g[2]-2.5,k)];
 env(IN({eye:E,tgt:TG,fov:40,plP:[TG[0],6,TG[2]+3],plR:16,plC:[1,.95,.85],sky:[.9,.86,.8],shadow:{c:TG,r:8}}));mapTable();
 draw(CYL,{p:[g[0],0,g[2]],s:[.025,.55,.025],c:[.3,.25,.2]});draw(SPH,{p:[g[0],.55,g[2]],s:[.11,.11,.11],c:[1,.71,.18],gold:.6});
 camPlaque(E,TG,6.2,.72,.94,.4,Math.round(100*ss(.4,1.6,t)),3,'KM PER YEAR');}
function sMapFill(t){const R=lerp(22,46,ss(0,3.4,t));spreadMap(R);const k=ease(ss(0,3.6,t));const E=[0,lerp(15,17,k),lerp(10,11,k)],TG=[0,0,-.6];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,7,3],plR:18,plC:[1,.95,.85],sky:[.9,.86,.8],shadow:{c:TG,r:9}}));mapTable();
 camPlaque(E,TG,6.2,.72,.94,.4,Math.round(lerp(1859,1909,ss(0,3.3,t))),4,'YEAR');}
// 14. the fence
function hfDesert(x,z){return .25*Math.sin(x*.13)*Math.cos(z*.09)+.12*Math.sin(x*.4+z*.2);}
function desert(key){ground(key||'des',hfDesert,[.78,.46,.3],[-120,120,-160,80],7,1.1);const r=rnd(31);for(let i=0;i<40;i++){const x=-60+r()*120,z=-140+r()*200;if(Math.abs(x)<3)continue;bush(xf([x,hfDesert(x,z),z]),.8+r()*.6,[.52,.6,.38]);}
 for(let i=0;i<6;i++){const x=-50+r()*100,z=-120+r()*140;if(Math.abs(x)<6)continue;gumTree(x,z,1+r()*.4);}}
function fenceLine(z0,z1,built){const zEnd=lerp(z0,z1,built);for(let z=z0;z>zEnd;z-=2.5){draw(CYL,{p:[0,hfDesert(0,z)-.2,z],s:[.07,1.4,.07],c:[.45,.33,.22],pat:2,patS:5});}
 const L=Math.abs(zEnd-z0);if(L>.1)for(let i=0;i<5;i++)draw(CYL,{p:[0,.15+i*.25,z0],r:[-Math.PI/2,0,0],s:[.012,L,.012],c:[.6,.6,.62],noShadow:1});
 const nz=Math.min(60,Math.floor(L/.4));for(let i=0;i<nz;i++){const z=z0-i*.4;draw(CYL,{p:[0,.1,z],s:[.006,1.05,.006],c:[.6,.6,.62],noShadow:1,noInk:1});}}
function sFence(t){const k=ease(ss(0,5.4,t));const E=[lerp(5,3,k),lerp(2.0,3.2,k),lerp(8,4,k)],TG=[0,.8,lerp(-4,-14,k)];
 env(E_(OUTBACK,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,-8],r:16}}));desert();fenceLine(10,-170,ss(0,3.5,t)*.9+.1);
 const zw=lerp(10,-20,ss(0,3.5,t));for(let i=0;i<3;i++){const sw=Math.sin(TIME*4+i*2);person(xf([1.0+(i%2)*.6,hfDesert(1,zw+i*2),zw+2+i*2.2],[0,-1.2+i*.3,0]),{coat:[.75,.7,.58],jacket:false,shirt:[.75,.7,.58],pants:[.42,.36,.3],hat:'flat',hatc:[.6,.5,.35],shoes:[.25,.18,.12],seed:50+i*5,armR:[-1.2-sw*.4,0,.2],elbowR:.6+sw*.3,armL:[-1.0-sw*.3,0,-.2],elbowL:.6,lean:.25});
  draw(CYL,{p:[.6+(i%2)*.6,.8+sw*.15,zw+2.3+i*2.2],r:[.3,0,.6],s:[.025,1.0,.025],c:[.45,.32,.2]});}
 camPlaque(E,TG,6.4,-.6,1.08,.4,Math.round(3256*ss(.6,4.6,t)),4,'KM OF FENCE');}
// 15. twist: rabbits already on the other side
function sTwist(t){const k=ease(ss(0,4,t));const E=[lerp(8,-4,k),lerp(2.2,4.2,k),lerp(4,6,k)],TG=[lerp(0,-4,k),.5,-6];
 env(E_(OUTBACK,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[-3,0,-6],r:14}}));desert('des');fenceLine(30,-170,1);
 const a=ss(.8,2.2,t);if(a>0)herd(Math.floor(30*a),41,[-10,-1.5,-10,3],t,{hf:hfDesert,gold:.35,k:.55});herd(8,42,[2,7,-10,0],t,{hf:hfDesert});}
// 16. 600 million (late 1940s)
function sMillions(t){const k=ease(ss(0,4,t));const E=[lerp(-20,-12,k),lerp(16,9,k),lerp(26,18,k)],TG=[0,0,-6];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,-6],r:20}}));plains('pl3');herd(340,51,[-22,22,-30,8],t,{hf:hfFlat,lod:1,k:.5});
 camPlaque(E,TG,7,0,1.18,.45,Math.round(600*ss(.3,3,t)),3,'MILLION');}
// 17. the virus: a 1950 lab
function sLab(t){const k=ease(ss(0,3.8,t));const E=[lerp(2.8,2.0,k),lerp(2.0,1.8,k),lerp(4.4,3.4,k)],TG=[0,1.15,-.3];
 env(IN({eye:E,tgt:TG,fov:42,plP:[.5,2.8,1.4],plR:8,plC:[1,.96,.9],sky:[.92,.92,.94],shadow:{c:[0,0,0],r:4}}));
 draw(BOX,{p:[0,-.1,0],s:[12,.2,12],c:[.75,.75,.72],pat:6});draw(BOX,{p:[0,2.4,-1.8],s:[12,5,.2],c:[.52,.64,.62],pat:6});
 draw(BOX,{p:[0,.9,0],s:[2.6,.08,1.1],c:[.9,.9,.88]});for(const x of[-1.2,1.2])draw(BOX,{p:[x,.45,0],s:[.1,.9,1.0],c:[.55,.58,.6]});
 // microscope
 draw(BOX,{p:[-.6,.98,.05],s:[.3,.06,.36],c:[.18,.2,.22]});draw(BOX,{p:[-.6,1.25,-.08],r:[.25,0,0],s:[.07,.5,.08],c:[.18,.2,.22]});draw(CYL,{p:[-.6,1.25,.05],r:[-.3,0,0],s:[.05,.35,.05],c:[.25,.27,.3],g:.7});
 // flasks
 for(let i=0;i<4;i++){const x=.2+i*.25;draw(CYL,{p:[x,.94,.1],s:[.07,.22,.07],c:[.85,.92,.95],a:.55,noInk:1});draw(CYL,{p:[x,.94,.1],s:[.06,.09+.03*i,.06],c:[[.9,.4,.4],[.4,.7,.9],[.9,.8,.3],[.5,.85,.5]][i],noInk:1});}
 person(xf([-.25,0,-.7],[0,.25,0]),{coat:[.88,.88,.86],longcoat:1,shirt:[.9,.9,.92],tie:[.2,.25,.4],pants:[.3,.3,.34],shoes:[.15,.12,.1],hair:[.25,.2,.15],seed:61,armR:[-.9,0,.3],elbowR:1.0,armL:[-.7,0,-.3],elbowL:.9,head:[.3,0,0]});
 cage(xf([1.25,.94,-.45],[0,-.3,0],.45),0);rabbit(xf([1.25,.98,-.45],[0,-.2,0]),{k:.28,sit:1});}
// 18. most vanish; 19. survivors breed back
function fieldN(t,n,seed,gold){plains('pl3');herd(n,51,[-22,22,-30,8],t,{hf:hfFlat,lod:1,k:.5,gold});}
function sFewer(t){const k=ease(ss(0,1.75,t));const E=[lerp(-12,-10,k),lerp(9,8,k),lerp(18,16,k)],TG=[0,0,-6];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,-6],r:18},desat:lerp(0,.5,ss(0,1.2,t))}));const n=Math.round(lerp(340,45,ease(ss(.1,1.3,t))));fieldN(t,n,61);
 camPlaque(E,TG,7,0,1.18,.45,Math.round(lerp(600,100,ease(ss(.1,1.4,t)))),3,'MILLION');}
function sBred(t){const k=ease(ss(0,2.04,t));const E=[lerp(-10,-8,k),lerp(8,7,k),lerp(16,15,k)],TG=[0,0,-6];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,-6],r:18},desat:lerp(.5,0,ss(0,1,t))}));const n=Math.round(lerp(45,230,ease(ss(.1,1.9,t))));fieldN(t,n,61);}
// 20. today: 150 million
function sToday(t){const k=ease(ss(0,4.4,t));const E=[lerp(-16,-10,k),lerp(5,4,k),lerp(14,12,k)],TG=[0,1.4,-4];
 env(E_(GOLDHR,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,-4],r:16}}));plains('pl4');windmill(xf([6,0,-8],[0,-.6,0]),TIME);draw(CYL,{p:[3.5,0,-7],s:[1.4,1.2,1.4],c:[.6,.62,.65],g:.6});
 fence(xf([-2,0,-3],[0,.2,0]),14,{c:[.6,.55,.48]});herd(60,71,[-12,10,-12,4],t,{hf:hfFlat,lod:1,k:.48});
 camPlaque(E,TG,6.6,-.55,1.1,.42,Math.round(150*ss(.3,2.6,t)),3,'MILLION TODAY');}
// 21. back to one Christmas delivery
function sCrate(t){const k=ease(ss(0,3.5,t));const E=[lerp(.8,-1.5,k),lerp(1.4,2.4,k),lerp(6.3,9.5,k)],TG=[0,.9,4.2];
 env(E_(GOLDHR,{eye:E,tgt:TG,fov:40,far:900,shadow:{c:[0,0,5],r:7},desat:.2}));dock();cage(G(xf([0,.3,4.2],[0,.2,0]),.6),.0);
 const r=rnd(14);for(let i=0;i<6;i++)rabbit(xf([-.35+(i%3)*.3,.4,4.0+Math.floor(i/3)*.3],[0,.2+r(),0]),{k:.26,sit:1,c:RC[i%5],gold:.4});}
// archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 cage(xf([.1,.93,1.25],[0,.4+t*.15,0],.4),0);rabbit(xf([.1,.97,1.25],[0,.5+t*.15,0]),{k:.22,sit:1});}
// ---------- timeline ----------
const S=[[0,1.66,sGlobe],[1.66,4.56,sHunter],[4.56,7.33,sWar],[7.33,10.0,sPlinth],[10.0,12.12,sFarm],[12.12,14.55,sShip],[14.55,17.6,sDock],[17.6,20.54,sLetter],
 [20.54,22.95,sLand],[22.95,25.8,sBurrow],[25.8,28.0,sCrops],[28.0,30.1,sNoPred],[30.1,35.78,sMapSpread],[35.78,39.47,sMapFill],[39.47,44.9,sFence],[44.9,48.9,sTwist],
 [48.9,53.0,sMillions],[53.0,56.88,sLab],[56.88,58.63,sFewer],[58.63,60.67,sBred],[60.67,65.07,sToday],[65.07,68.6,sCrate],[68.6,75.4,sArchive]];
const END=75.4;
const YP=y=>(y-1850)/(2030-1850);
const RIB=[[1.66,YP(1859),'1859'],[14.55,YP(1859),'25 DEC 1859'],[20.54,YP(1860),'1860s'],[35.78,YP(1909),'BY 1909'],[39.47,YP(1901),'1901–1907'],[48.9,YP(1948),'LATE 1940s'],[53.0,YP(1950),'1950'],[60.67,YP(2026),'TODAY'],[65.07,YP(1859),'1859']];
function overlays(T,fn,lt){const al=ss(1.66,2.1,T)*(1-ss(68.3,68.6,T));
 let pl='VICTORIA',yr='AUSTRALIA · 1859';if(T>=12.12&&T<14.55){pl='AT SEA';yr='FROM ENGLAND';}if(T>=30.1&&T<39.47){pl='AUSTRALIA';yr='1859–1909';}if(T>=39.47&&T<48.9){pl='WESTERN AUSTRALIA';yr='1901–1907';}if(T>=48.9&&T<65.07){pl='AUSTRALIA';yr=T<60.67?'1940s–1950s':'TODAY';}
 badge(pl,yr,pl==='AT SEA'?60:134,-28,T,al);ribbon(T,RIB,['1850','TODAY'],al);
 seal(1,'THE GIFT',7.35,T);seal(2,'THE INVASION',20.56,T);seal(3,'THE WAR',39.49,T);
 if(fn===sHunter)tag('VICTORIA, AUSTRALIA',W/2,420,2.0,4.4,T,{size:38});
 if(fn===sPlinth)museum('THOMAS AUSTIN','settler near Geelong','1815–1871',560,1000,8.5,9.95,T,'r');
 if(fn===sFarm)tag('MISSING ENGLAND',W/2,420,10.3,12.0,T,{size:40});
 if(fn===sShip)tag('WILD RABBITS FROM ENGLAND',W/2,420,12.3,14.4,T,{size:34});
 if(fn===sDock)tag('CHRISTMAS DAY, 1859',W/2,420,14.8,17.5,T,{size:38});
 if(fn===sBurrow)tag('BABIES ALL YEAR ROUND',W/2,420,23.2,25.7,T,{size:38});
 if(fn===sCrops)tag('ENDLESS FOOD',W/2,420,26.0,27.9,T,{size:42});
 if(fn===sNoPred)tag('FEW PREDATORS',W/2,420,28.2,30.0,T,{size:42});
 if(fn===sMapSpread)tag('FASTEST MAMMAL SPREAD EVER',W/2,420,32.6,35.6,T,{size:32});
 if(fn===sMapFill)tag('ALMOST THE WHOLE CONTINENT',W/2,420,36.4,39.3,T,{size:32});
 if(fn===sFence)tag('THE RABBIT-PROOF FENCE',W/2,420,39.8,44.8,T,{size:36});
 if(fn===sTwist)bigText([['ALREADY',80,PARCH],['ACROSS',110,GOLD]],46.6,48.8,T,600);
 if(fn===sLab)tag('MYXOMATOSIS VIRUS, 1950',W/2,420,54.4,56.8,T,{size:34});
 if(fn===sBred)tag('THE SURVIVORS BRED BACK',W/2,420,58.8,60.6,T,{size:34});
 if(fn===sCrate)tag('IT ALL STARTED HERE',W/2,420,65.6,68.5,T,{size:38});
 if(fn===sArchive){archiveCard([['THE COST'],'Rabbits still cost Australian farms','about $200 million every year.','Scientists still release new viruses','to keep their numbers down.'],68.9,T);{const a=ss(73.1,73.7,T);if(a>0){cx.fillStyle=`rgba(14,27,44,${a})`;cx.fillRect(0,0,W,H);}}outro(73.1,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
