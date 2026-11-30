// ===== THE THEFT OF THE MONA LISA (Paris, 1911) — HistoryWithinSeconds =====
const SEAL_Y=640;
const SUBS=window.SUBS_DATA;
const LON=2.35,LAT=48.86;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
const FLM=[];function flFree(){while(FLM.length){const m=FLM.pop();gl.deleteVertexArray(m.vao);gl.deleteBuffer(m.pb);gl.deleteBuffer(m.nb);gl.deleteBuffer(m.ib);}}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1],noShadow:1},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
// ---------- environments ----------
const DAY={sky:[.82,.86,.92],gnd:[.52,.5,.46],sunC:[.9,.84,.72],sunD:[-.4,.8,.45],fog:[.82,.87,.94],fogD:.003,skyTop:[.3,.52,.88],clouds:.45,toon:.15};
const D=o=>Object.assign({},DAY,o);
const IN=o=>Object.assign({noSky:1,sky:[.9,.86,.8],gnd:[.5,.44,.38],sunC:[.72,.68,.6],sunD:[-.2,.9,.3],fog:[.55,.5,.45],fogD:.01,plC:[1,.92,.78],plR:14,toon:.12},o);
const SPACE={bg:[.04,.07,.13],fog:[.04,.07,.13],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.55,.52,.48],sunD:[.8,.3,.5],ink:.8,inkFar:50};
const SK=SKINS;
// ---------- our own painted canvases (no real artwork reproduced) ----------
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
// the portrait: a simple stylised lady with a hazy landscape (our own drawing)
const PORT=mkCanvas(384,560,(g,w,h)=>{const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#9fb3a0');sky.addColorStop(.45,'#c9c08e');sky.addColorStop(1,'#6b5a35');g.fillStyle=sky;g.fillRect(0,0,w,h);
 g.fillStyle='rgba(80,100,90,.6)';g.beginPath();g.moveTo(0,200);g.quadraticCurveTo(80,150,140,210);g.lineTo(0,260);g.fill();g.beginPath();g.moveTo(w,190);g.quadraticCurveTo(300,140,250,220);g.lineTo(w,270);g.fill();
 g.fillStyle='#2a2216';g.beginPath();g.moveTo(40,h);g.quadraticCurveTo(60,330,192,300);g.quadraticCurveTo(324,330,344,h);g.fill();// dress
 g.fillStyle='#3a2a18';g.beginPath();g.ellipse(192,180,78,104,0,0,6.283);g.fill();// hair
 g.fillStyle='#d8b07a';g.beginPath();g.ellipse(192,186,56,76,0,0,6.283);g.fill();// face
 g.fillStyle='#d8b07a';g.beginPath();g.moveTo(150,300);g.quadraticCurveTo(192,330,234,300);g.lineTo(220,265);g.lineTo(164,265);g.fill();// neck/chest
 g.fillStyle='#3a2a18';g.fillRect(132,130,30,170);g.fillRect(222,130,30,170);
 for(const ex of[170,214]){g.fillStyle='#f0e2c8';g.beginPath();g.ellipse(ex,178,11,6,0,0,6.283);g.fill();g.fillStyle='#3a2414';g.beginPath();g.arc(ex+1,178,5,0,6.283);g.fill();}g.strokeStyle='#5a3a22';g.lineWidth=3;
 g.beginPath();g.moveTo(178,226);g.quadraticCurveTo(192,233,206,224);g.stroke();
 g.fillStyle='#d8b07a';g.beginPath();g.ellipse(170,470,60,26,-.2,0,6.283);g.fill();g.beginPath();g.ellipse(230,480,58,24,.15,0,6.283);g.fill();// hands
 const v=g.createRadialGradient(w/2,h/2,100,w/2,h/2,340);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(40,25,5,.45)');g.fillStyle=v;g.fillRect(0,0,w,h);});
const GEN=[0,1,2,3].map(i=>mkCanvas(256,192,(g,w,h)=>{const pal=[['#86a8c8','#7b9a5a','#4d6a3a'],['#d8a86a','#a8743a','#5a4a2a'],['#9ab0c0','#c8c0a0','#6a6a60'],['#c89870','#806048','#403020']][i];
 const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,pal[0]);gr.addColorStop(.6,pal[1]);gr.addColorStop(1,pal[2]);g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.fillStyle='rgba(40,40,30,.35)';for(let k=0;k<3;k++){g.beginPath();g.ellipse(40+k*80+i*10,h*.62,50,20+k*5,0,0,6.283);g.fill();}
 if(i==1){g.fillStyle='#4a3020';g.beginPath();g.ellipse(128,90,26,34,0,0,6.283);g.fill();g.fillRect(96,120,64,72);}}));
function framed(P,tex,w,h,o){o=o||{};const fc=o.fc||[.78,.58,.22];if(o.a===undefined){draw(BOX,{P,p:[0,0,.02],s:[w+.16,h+.16,.06],c:fc,g:.7,gold:o.gold});draw(BOX,{P,p:[0,0,.045],s:[w+.04,h+.04,.02],c:mix3(fc,[0,0,0],.3),noInk:1});}
 useTex(tex.key,tex.c);draw(QUAD,{P,p:[0,0,.06],s:[w,h,1],c:[.92,.92,.9],tex:3,u:1,a:o.a});}
const PT={key:'port',c:PORT};const GT=GEN.map((c,i)=>({key:'gen'+i,c}));
// ---------- the Louvre gallery ----------
const WALL=[.24,.34,.31],FLOOR=[.56,.4,.24];
function hooks(P,gold){for(const[x,y]of[[-.33,.52],[.33,.52],[-.33,-.52],[.33,-.52]]){draw(CYL,{P,p:[x,y,0],r:[Math.PI/2,0,0],s:[.025,.07,.025],c:[.25,.25,.27],gold});draw(SPH,{P,p:[x,y+.02,.07],s:[.035,.035,.035],c:[.25,.25,.27],gold});}}
// gallery: back wall at z=-4 facing +z, x in [-12,12]; the Mona Lisa spot at x=0, y=2.2
function gallery(o){o=o||{};draw(BOX,{p:[0,-.5,0],s:[30,1,20],c:FLOOR,pat:2,patS:1.4,g:.4});draw(BOX,{p:[0,4,-4.2],s:[30,8,.3],c:WALL,pat:6,patS:.9});
 for(const sd of[-1,1])draw(BOX,{p:[sd*12,4,2],s:[.3,8,13],c:WALL,pat:6,patS:.9});draw(BOX,{p:[0,.2,-4.0],s:[30,.4,.12],c:[.3,.18,.12]});draw(BOX,{p:[0,6.2,-4.0],s:[30,.3,.15],c:[.85,.7,.4],g:.5});
 draw(BOX,{p:[0,8.2,0],s:[30,.4,20],c:[.92,.9,.85]});draw(BOX,{p:[0,8.0,-1],s:[10,.05,8],c:[1,.98,.92],u:1,noInk:1});
 const sp=[[-7.5,2.6,1.9,1.4,0],[-4.2,2.4,1.4,1.9,1],[4.2,2.6,1.9,1.4,2],[7.5,2.4,1.6,2.0,3],[-10.4,2.6,1.2,1.6,1],[10.4,2.4,1.4,1.1,0]];
 for(const[x,y,w,h,i]of sp)framed(xf([x,y,-4.05]),GT[i],w,h);
 const g=o.gold||0;if(o.mona!==false&&o.mona!==undefined){framed(xf([0,2.2,-4.05]),PT,.77,1.06,{gold:g});}
 if(!o.mona||o.hooks)hooks(xf([0,2.2,-4.03]),g);
 for(const sd of[-1,1])draw(BOX,{p:[sd*3,.25,0],s:[2.4,.12,.6],c:[.35,.2,.12]}),draw(BOX,{p:[sd*3,.13,0],s:[2.2,.26,.4],c:[.25,.15,.1]});
 if(o.rope){for(let i=0;i<4;i++){const x=-1.8+i*1.2;draw(CYL,{p:[x,0,-2.4],s:[.05,.9,.05],c:[.8,.62,.25],g:.8});draw(SPH,{p:[x,.95,-2.4],s:[.08,.08,.08],c:[.85,.68,.28],g:.8});}for(let i=0;i<3;i++)lineC(xf([0,0,0]),[-1.8+i*1.2,.85,-2.4],[-.6+i*1.2,.85,-2.4],.03,[.5,.12,.14]);}}
// people of 1911
const HATS=['bowler','flat','cap','bowler'];
function visitor(P,i,o){const f=i%3==1;return person(P,Object.assign({female:f,coat:[[.2,.2,.26],[.35,.25,.2],[.25,.3,.28],[.4,.36,.3]][i%4],pants:[.18,.18,.2],dress:f?[[.45,.3,.4],[.3,.35,.5],[.55,.45,.35]][i%3]:undefined,hairStyle:f?'bun':undefined,hat:f?'none':HATS[i%4],hatc:[.12,.1,.1],moustache:!f&&i%2==0,hair:HAIRS[i%4],skin:SK[i%3==2?1:0],seed:40+i},o||{}));}
function peruggia(P,o){return person(P,Object.assign({coat:[.95,.94,.9],longcoat:1,pants:[.25,.22,.2],shirt:[.9,.9,.86],hat:'flat',hatc:[.2,.18,.16],moustache:1,hair:HAIRS[1],skin:SK[1],seed:13},o||{}));}
function guard(P,i,o){return person(P,Object.assign({coat:[.14,.16,.24],pants:[.14,.16,.24],hat:'cap',hatc:[.12,.14,.2],moustache:1,hair:HAIRS[3-(i%2)],seed:70+i},o||{}));}
function police(P,i,o){return person(P,Object.assign({coat:[.12,.14,.22],pants:[.12,.14,.22],longcoat:1,hat:'cap',hatc:[.1,.1,.16],moustache:i%2==0,hair:HAIRS[i%3],seed:80+i},o||{}));}
function detective(P,o){return person(P,Object.assign({coat:[.3,.28,.26],longcoat:1,pants:[.25,.24,.22],hat:'bowler',hatc:[.1,.1,.1],moustache:1,hair:HAIRS[0],seed:90},o||{}));}
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.3)*1.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R+10,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1});}}
function dust(t,c){for(let i=0;i<14;i++){const ph=(t*.05+i/14)%1;draw(SPHL,{p:[c[0]+Math.sin(i*2.3)*2.5,c[1]+ph*3,c[2]+Math.cos(i*1.7)*2],s:[.02,.02,.02],c:[1,.95,.8],u:1,a:.7,noInk:1,noShadow:1,id:0});}}
// ===================== SCENES =====================
function sGlobe(t){const k=ease(ss(0,1.9,t));env({...SPACE,eye:[0,0,lerp(5.4,2.9,k)],tgt:[0,0,0],fov:40});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.2,ss(.8,1.4,t));stars(80,40);}
// 2. crowds stare at an empty wall
function sWall(t){const k=ease(ss(0,4.8,t));const E=[lerp(-2.4,-.6,k),lerp(2.0,2.3,k),lerp(7.5,3.4,k)],TG=[0,lerp(1.8,2.1,k),-4];env(IN({eye:E,tgt:TG,fov:44,plP:[0,6,1],shadow:{c:[0,0,-1],r:7}}));gallery({mona:false,gold:.6,rope:1});
 for(let i=0;i<11;i++){const row=Math.floor(i/4),col=i%4;const x=-2.6+col*1.7+(row%2)*.8,z=-1.2+row*1.3;visitor(xf([x,0,z],[0,Math.PI+(x*.08),0]),i,{head:[-.05,(i%3-1)*.1,0]});}}
// 3. the Mona Lisa is gone: hooks close-up with ghost outline
function sGone(t){const k=ease(ss(0,2.2,t));const E=[lerp(.5,.1,k),lerp(2.3,2.25,k),lerp(-1.2,-2.2,k)],TG=[0,2.2,-4];env(IN({eye:E,tgt:TG,fov:40,plP:[0,4,-1],shadow:{c:[0,2,-4],r:2},dof:[Math.hypot(...sub(E,TG)),1.2]}));gallery({mona:false,gold:.7});
 const a=.6*(1-ss(.2,1.6,t));if(a>0.01){framed(xf([0,2.2,-4.02]),PT,.77,1.06,{a});}}
// 4. for more than a day, nobody noticed: a guard walks past
function sQuiet(t){const k=ease(ss(0,2.8,t));const E=[lerp(4,3,k),lerp(1.9,2.1,k),lerp(5.5,4.5,k)],TG=[-.5,1.6,-3];env(IN({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,-2],r:7}}));gallery({mona:false});
 guard(xf([lerp(-4,2.2,t/2.85),0,-2.2],[0,Math.PI/2,0]),0,{walk:1,phase:t*6.2,head:[0,.4,0]});
 visitor(xf([-3.2,0,-1],[0,Math.PI*.85,0]),3,{});visitor(xf([4,0,-1.4],[0,Math.PI*1.1,0]),5,{});}
// 5. Monday, closed: the Louvre from outside
const SIGN=mkCanvas(512,200,(g,w,h)=>{g.fillStyle='#efe3c8';g.fillRect(0,0,w,h);g.strokeStyle='#2a2118';g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#2a2118';g.textAlign='center';g.textBaseline='middle';g.font='700 70px Cinzel';g.fillText('FERMÉ',256,78);g.font='600 34px Montserrat';g.fillText('CLOSED · MONDAY',256,148);});
function louvreWing(P,len){draw(BOX,{P,p:[0,5,0],s:[len,10,9],c:[.9,.85,.72],pat:6,patS:.7});draw(BOX,{P,p:[0,10.6,0],s:[len,1.4,8],c:[.38,.42,.46],pat:4,patS:1.2});
 for(let i=0;i<Math.floor(len/2.6);i++){const x=-len/2+1.3+i*2.6;for(const y of[2.6,6.6]){draw(BOX,{P,p:[x,y,4.52],s:[1.1,2.4,.06],c:[.25,.3,.36],g:.7,noInk:1});draw(BOX,{P,p:[x,y+1.45,4.55],s:[1.4,.25,.12],c:[.95,.92,.82]});}draw(BOX,{P,p:[x+1.3,5,4.55],s:[.3,10,.12],c:[.94,.9,.78]});}}
function sClosed(t){const k=ease(ss(0,2.65,t));const E=[lerp(-14,-9,k),lerp(2.6,3.2,k),lerp(46,37,k)],TG=[0,6.5,0];env(D({eye:E,tgt:TG,fov:44,sky:[.95,.86,.74],skyTop:[.4,.55,.85],sunC:[1,.86,.66],sunD:[.6,.35,.5],shadow:{c:[0,0,2],r:18}}));
 draw(BOX,{p:[0,-.5,0],s:[200,1,200],c:[.72,.68,.6],pat:6,patS:.8});louvreWing(xf([0,0,-4.5]),40);
 // pavilion
 draw(BOX,{p:[0,7,-4],s:[9,14,10],c:[.92,.87,.74],pat:6,patS:.7});draw(BOX,{p:[0,15.2,-4],s:[8,3,9],c:[.36,.4,.44],pat:4});draw(CONE,{p:[0,16.6,-4],s:[5.4,3,6],r:[0,Math.PI/4,0],c:[.36,.4,.44],pat:4});
 draw(BOX,{p:[0,2.2,1.02],s:[3.2,4.4,.1],c:[.3,.2,.12],pat:2,patS:2});draw(BOX,{p:[0,4.7,1.05],s:[4,.6,.2],c:[.95,.92,.82]});
 useTex('sign',SIGN);draw(QUAD,{p:[3.4,2.2,1.12],s:[2.8,1.1,1],c:[1,1,1],tex:3,u:1});for(let i=0;i<6;i++)lamppost(xf([-12+i*5+(i>2?4:0),0,4]));
 for(let i=0;i<2;i++){const x=-8+i*14+t*1.2*(i?-1:1);visitor(xf([x,0,6+i],[0,i?-Math.PI/2:Math.PI/2,0]),i+1,{walk:1,phase:t*6+i});}}
// 6. a man in a white smock walks through the empty galleries
function sSmock(t){const x=lerp(-7,-1.5,t/2.8);const k=ease(ss(0,2.8,t));const E=[x+lerp(3.6,3.0,k),lerp(1.9,2.0,k),lerp(4.6,4.0,k)],TG=[x+.4,1.4,-1.5];env(IN({eye:E,tgt:TG,fov:44,shadow:{c:[x,0,-1],r:7}}));gallery({mona:true});
 peruggia(cxf(xf([x,0,-1.6],[0,Math.PI/2,0]),xf([0,0,0]),{gold:.6}),{walk:1,phase:t*6.4});dust(t,[x,1,-1]);}
// 7. museum plinth: Peruggia
function plinthRoom(){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:FLOOR,pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:[.2,.24,.36],pat:6});
 framed(xf([-2.6,2.6,-5.8]),GT[0],1.6,1.2);framed(xf([2.6,2.6,-5.8]),GT[2],1.6,1.2);
 for(let i=0;i<4;i++){const x=-3+i*2;draw(CYL,{p:[x,0,2.4],s:[.06,.9,.06],c:[.75,.6,.25],g:.8});draw(SPH,{p:[x,.95,2.4],s:[.09,.09,.09],c:[.85,.68,.28],g:.8});}
 for(let i=0;i<3;i++)lineC(xf([0,0,0]),[-3+i*2,.85,2.4],[-1+i*2,.85,2.4],.03,[.5,.12,.14]);}
function sPlinth(t){const a=.7-t*.3;const R=lerp(6.0,5.2,ease(ss(0,2.4,t)));const E=[Math.sin(a)*R,lerp(2.4,2.1,ss(0,2.4,t)),Math.cos(a)*R],TG=[0,1.85,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,4.5,2.5],plC:[1,.9,.75],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));plinthRoom();
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 peruggia(cxf(xf([0,1.08,0],[0,t*.25,0]),xf([0,0,0]),{gold:.55}),{armR:[-.3,0,.15],elbowR:1.1});}
// 8. flashback: he helped build its glass case
function sCase(t){const k=ease(ss(0,2.8,t));const E=[lerp(2.4,1.8,k),lerp(1.9,1.8,k),lerp(3.4,2.7,k)],TG=[0,1.15,0];env(IN({eye:E,tgt:TG,fov:42,desat:.25,plP:[1,3,2],shadow:{c:[0,0,0],r:3},dof:[Math.hypot(...sub(E,TG)),1.4]}));
 draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.6,.5,.38],pat:2,patS:1.4});draw(BOX,{p:[0,3,-2.5],s:[12,6,.2],c:[.7,.62,.5],pat:6});draw(BOX,{p:[0,.45,0],s:[2.2,.9,1.2],c:[.45,.3,.18],pat:2,patS:2});
 const P=xf([0,1.42,-.1],[-.25,0,0]);framed(P,PT,.55,.76,{});
 // the glass box (case) being lowered over the painting
 const gy=lerp(.6,0,ease(ss(.2,2.0,t)));const G=cxf(P,xf([0,gy,.12]));draw(BOX,{P:G,p:[0,0,0],s:[.82,1.04,.02],c:[.75,.9,1],a:.32,u:1,noInk:1,noShadow:1});
 for(const[x,y,w,h]of[[0,.53,.84,.03],[0,-.53,.84,.03],[-.42,0,.03,1.08],[.42,0,.03,1.08]])draw(BOX,{P:G,p:[x,y,0],s:[w,h,.06],c:[.5,.36,.2]});
 peruggia(xf([.9,0,.3],[0,-1.3,0]),{armR:[-1.3,0,.3],elbowR:.4,armL:[-1.3,0,-.3],elbowL:.4,head:[.3,0,0]});
 for(let i=0;i<5;i++)draw(BOX,{p:[-1+i*.12,.92,.45],r:[0,i,0],s:[.1,.02,.02],c:[.6,.6,.62]});}
// 9. he lifts it off the wall, leaves the frame in a stairwell, walks out
function sLift(t){if(t<2.0){const k=ease(ss(0,2,t));const E=[lerp(2.4,1.8,k),lerp(2.1,2.0,k),lerp(1.2,.6,k)],TG=[0,1.9,-4];env(IN({eye:E,tgt:TG,fov:44,shadow:{c:[0,1,-3],r:4}}));
  const lf=ease(ss(.3,1.5,t));gallery({mona:false,hooks:1});const P=xf([lf*.3,2.2+lf*.12-lf*.6,-4.05+lf*1.0]);framed(P,PT,.77,1.06,{gold:.6});draw(BOX,{P,p:[0,0,.12],s:[.86,1.15,.02],c:[.75,.9,1],a:.25,u:1,noInk:1,noShadow:1});
  peruggia(xf([.55,0,-3.0+lf*.4],[0,Math.PI+.4,0]),{armR:[-2.3+lf*.8,0,.4],elbowR:.3,armL:[-2.3+lf*.8,0,-.4],elbowL:.3});}
 else{const lt=t-2.0;const k=ease(ss(0,2.3,lt));const E=[lerp(.35,.2,k),lerp(2.7,2.5,k),lerp(3.2,2.7,k)],TG=[0,.3,-1.4];env(IN({eye:E,tgt:TG,fov:44,sky:[.8,.78,.74],plP:[0,3.5,1],plR:8,shadow:{c:[0,0,0],r:4}}));
  // stairwell: steps going down along -z
  draw(BOX,{p:[0,-.5,0],s:[10,1,10],c:[.68,.64,.58],pat:6});for(let i=0;i<10;i++)draw(BOX,{p:[0,-.12-i*.25,-1-i*.32],s:[1.8,.25,.34],c:[.75,.72,.66],pat:6});draw(BOX,{p:[-1.0,1,0],s:[.15,6,10],c:[.82,.78,.7],pat:6});draw(BOX,{p:[1.0,1,0],s:[.15,6,10],c:[.82,.78,.7],pat:6});
  lineC(xf([0,0,0]),[.85,1,1],[.85,-1.6,-3.2],.03,[.35,.25,.15]);
  // empty frame + glass left behind on the steps
  const F=xf([-.4,.06,.4],[-1.35,.3,0]);draw(BOX,{P:F,p:[0,0,0],s:[.93,1.22,.06],c:[.78,.58,.22],g:.7});draw(BOX,{P:F,p:[0,0,.01],s:[.77,1.06,.08],c:[.68,.64,.58],pat:6});
  draw(BOX,{p:[.3,.05,.6],r:[0,.4,0],s:[.85,.02,1.1],c:[.75,.9,1],a:.35,u:1,noInk:1,noShadow:1});
  const z=lerp(-.2,-2.8,ss(.3,2.3,lt)),y=lerp(0,-.8,ss(.3,2.3,lt));const P=xf([.2,y,z],[0,Math.PI,0]);peruggia(cxf(P,xf([0,0,0]),{gold:.6}),{walk:1,phase:lt*6,armR:[-.25,0,.25],elbowR:1.3});
  draw(BOX,{P,p:[.28,1.15,.18],r:[0,0,.05],s:[.08,.8,.6],c:[.95,.94,.9],gold:.5});}}
// 10. a plumber opened the door
function sDoor(t){const k=ease(ss(0,2.35,t));const E=[lerp(2.0,1.6,k),lerp(1.9,1.8,k),lerp(4.2,3.6,k)],TG=[0,1.3,-1.3];env(IN({eye:E,tgt:TG,fov:44,plP:[-1,3,1],plR:8,shadow:{c:[0,0,-1],r:4}}));
 draw(BOX,{p:[0,-.5,0],s:[12,1,12],c:[.66,.62,.56],pat:6});draw(BOX,{p:[0,2.5,-1.6],s:[8,5,.25],c:[.8,.76,.68],pat:6});
 const da=lerp(0,1.3,ease(ss(.5,1.4,t)));const DP=xf([-.6,0,-1.45],[0,da,0]);draw(BOX,{P:DP,p:[.6,1.15,0],s:[1.2,2.3,.1],c:[.42,.28,.16],pat:2,patS:3});draw(SPH,{P:DP,p:[1.05,1.1,.08],s:[.05,.05,.05],c:[.85,.7,.3],g:.8});
 const lt=ss(.5,1.3,t);if(lt>0){draw(BOX,{p:[0,1.15,-1.6],s:[1.16,2.26,.05],c:[1,.96,.84],u:1,a:lt,noInk:1,noShadow:1});}
 person(xf([1.0,0,-.9],[0,-.6,0]),{coat:[.3,.36,.42],pants:[.28,.32,.38],jacket:false,shirt:[.75,.7,.6],hat:'cap',hatc:[.25,.22,.2],moustache:1,seed:21,armR:[-1.2,0,.3],elbowR:.3});draw(BOX,{p:[1.6,.15,-.6],s:[.6,.3,.3],c:[.5,.2,.15]});
 const z=lerp(.8,-1.2,ss(1.2,2.35,t));const P=xf([-.1,0,z],[0,Math.PI,0]);peruggia(cxf(P,xf([0,0,0]),{gold:.6}),{walk:t>1.2?1:0,phase:t*6,armR:[-.25,0,.25],elbowR:1.3});draw(BOX,{P,p:[.28,1.15,.18],s:[.08,.8,.6],c:[.95,.94,.9],gold:.5});}
// 11. the thumbprint on the glass
const THB=mkCanvas(512,512,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='rgba(255,190,70,.95)';g.lineWidth=7;for(let i=0;i<14;i++){g.beginPath();g.ellipse(256,256+i*2,30+i*14,44+i*15,0,Math.PI*(1.05+i*.01),Math.PI*(2.95-i*.012));g.stroke();}
 g.beginPath();g.moveTo(170,330);g.quadraticCurveTo(256,250,340,340);g.stroke();});
function sThumb(t){const k=ease(ss(0,1.35,t));const E=[lerp(.15,.05,k),lerp(1.2,.85,k),lerp(.55,.35,k)],TG=[.05,0,.05];env(IN({eye:E,tgt:TG,fov:40,plP:[.5,1.5,1],shadow:false}));
 draw(BOX,{p:[0,-.5,0],s:[6,1,6],c:[.42,.3,.2],pat:2,patS:3});draw(BOX,{p:[0,.03,0],r:[0,.3,0],s:[.85,.02,1.1],c:[.75,.9,1],a:.35,u:1,noInk:1,noShadow:1});
 useTex('thb',THB);const a=ss(.1,.6,t);draw(QUAD,{p:[.05,.045,.05],r:[-Math.PI/2,0,.3],s:[.34*a+.001,.34*a+.001,1],c:[1,.85,.5],tex:3,u:1,a:.95});}
// 12. police files: his card is there, never checked
const CARD=mkCanvas(512,320,(g,w,h)=>{g.fillStyle='#efe3c8';g.fillRect(0,0,w,h);g.strokeStyle='#b8862a';g.lineWidth=6;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#2a2118';g.font='700 46px Cinzel';g.textAlign='left';g.fillText('PERUGGIA, V.',34,70);
 g.strokeStyle='rgba(42,33,24,.4)';g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.moveTo(34,120+i*34);g.lineTo(290,120+i*34);g.stroke();}
 for(let j=0;j<2;j++){g.strokeStyle='#2a2118';g.lineWidth=2;g.strokeRect(320+j*90,110,80,120);g.strokeStyle='rgba(42,33,24,.7)';for(let i=0;i<7;i++){g.beginPath();g.ellipse(360+j*90,175,10+i*4,16+i*5,0,Math.PI,2*Math.PI);g.stroke();}}});
function cabinet(P){for(let r=0;r<5;r++)for(let c=0;c<4;c++){draw(BOX,{P,p:[-1.2+c*.8,.4+r*.5,0],s:[.76,.46,.9],c:[.48,.36,.22],pat:2,patS:4});draw(BOX,{P,p:[-1.2+c*.8,.42+r*.5,.46],s:[.26,.08,.04],c:[.85,.7,.35],g:.8,noInk:1});}}
function sFiles(t){const k=ease(ss(0,3.3,t));const E=[lerp(2.8,.5,k),lerp(2.0,1.9,k),lerp(4.4,1.9,k)],TG=[-.25,1.5,-.1];env(IN({eye:E,tgt:TG,fov:44,plP:[0,3,1.5],plR:8,shadow:{c:[0,0,0],r:4}}));
 draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.5,.42,.32],pat:2,patS:1.4});draw(BOX,{p:[0,3,-1.2],s:[12,6,.2],c:[.72,.68,.58],pat:6});
 cabinet(xf([-2.5,0,-.6]));cabinet(xf([.9,0,-.6]));
 // one drawer pulled out, the card glows, a detective walks past
 const dr=xf([-.3,1.42,-.6+.5]);draw(BOX,{P:dr,p:[0,0,0],s:[.76,.46,.9],c:[.48,.36,.22],pat:2,patS:4});useTex('card',CARD);draw(QUAD,{P:dr,p:[0,.32,-.05],r:[-.3,0,0],s:[.55,.34,1],c:[.95,.92,.85],tex:3,u:1,gold:.6});
 detective(xf([lerp(2.6,-1.6,t/3.4),0,1.4],[0,-Math.PI/2,0]),{walk:1,phase:t*6.2});}
// 13. they questioned Picasso instead
function sPicasso(t){const k=ease(ss(0,2.5,t));const E=[lerp(-1.9,-1.4,k),lerp(1.9,1.75,k),lerp(-3.0,-2.4,k)],TG=[-.25,1.1,.8];env(IN({eye:E,tgt:TG,fov:44,plP:[0,2.6,.4],plC:[1,.88,.6],plR:6,shadow:{c:[0,0,0],r:3}}));
 draw(BOX,{p:[0,-.5,0],s:[12,1,12],c:[.46,.36,.26],pat:2,patS:1.4});draw(BOX,{p:[0,2.5,2.6],s:[8,5,.2],c:[.6,.58,.52],pat:6});draw(BOX,{p:[0,.75,0],s:[1.6,.08,.9],c:[.4,.26,.15],pat:2,patS:2});for(const[x,z]of[[-.7,-.38],[.7,-.38],[-.7,.38],[.7,.38]])draw(BOX,{p:[x,.37,z],s:[.08,.74,.08],c:[.35,.22,.12]});
 lineC(xf([0,0,0]),[.3,2.6,0],[.3,1.9,0],.01,[.1,.1,.1]);draw(CONE,{p:[.3,1.75,0],s:[.22,.18,.22],c:[.2,.3,.25]});draw(SPH,{p:[.3,1.74,0],s:[.07,.07,.07],c:[1,.9,.6],u:1});
 for(const sd of[-1,1])draw(BOX,{p:[sd*.25,.45,sd*.9],s:[.5,.06,.5],c:[.35,.22,.12]});
 person(cxf(xf([-.25,0,.9],[0,Math.PI,0]),xf([0,0,0]),{gold:.55}),{sit:1,coat:[.22,.3,.52],jacket:false,shirt:[.9,.9,.86],pants:[.2,.2,.22],hair:HAIRS[1],skin:SK[1],seed:15,armR:[-1.1,0,.2],elbowR:.8,head:[.05,Math.sin(t*2)*.15,0]});
 detective(xf([.25,0,-.9],[0,0,0]),{sit:1,armL:[-1.2,0,-.2],elbowL:.6,armR:[-1.5,0,.3],elbowR:.3});}
// 14. ...and Peruggia, twice
function room(o){o=o||{};draw(BOX,{p:[0,-.5,0],s:[12,1,12],c:[.55,.4,.26],pat:2,patS:1.6});draw(BOX,{p:[0,2,-2],s:[8,4,.2],c:[.82,.74,.58],pat:6});draw(BOX,{p:[-2.4,2,0],s:[.2,4,8],c:[.82,.74,.58],pat:6});
 draw(BOX,{p:[.2,3.4,-.6],r:[-.5,0,0],s:[8,.2,3.4],c:[.6,.45,.3],pat:2,patS:2});
 draw(BOX,{p:[1.2,2.2,-1.88],s:[1,1.1,.05],c:[.7,.85,1],u:1,noInk:1});draw(BOX,{p:[1.2,2.2,-1.86],s:[.06,1.1,.06],c:[.95,.95,.9]});draw(BOX,{p:[1.2,1.6,-1.82],s:[1.2,.08,.2],c:[.95,.95,.9]});
 draw(BOX,{p:[-1.6,.3,-1.2],s:[1.2,.6,2],c:[.5,.35,.22],pat:2});draw(BOX,{p:[-1.6,.64,-1.2],s:[1.1,.12,1.9],c:[.9,.88,.82]});
 draw(BOX,{p:[.9,.6,.2],s:[1.1,.06,.7],c:[.45,.3,.18],pat:2,patS:2});for(const[x,z]of[[.4,-.1],[1.4,-.1],[.4,.5],[1.4,.5]])draw(BOX,{p:[x,.3,z],s:[.06,.6,.06],c:[.4,.26,.15]});}
function trunk(P,open,gold){draw(BOX,{P,p:[0,.3,0],s:[1.2,.6,.65],c:[.42,.28,.16],pat:2,patS:3});for(const x of[-.45,.45])draw(BOX,{P,p:[x,.3,0],s:[.06,.62,.67],c:[.3,.3,.32]});
 const L=cxf(P,xf([0,.6,-.33],[-open*1.7,0,0]));draw(BOX,{P:L,p:[0,.06,.33],s:[1.2,.12,.66],c:[.45,.3,.17],pat:2,patS:3});
 if(open>0.3){const fb=ss(.5,1,open);draw(BOX,{P,p:[0,.5+fb*.2,0],r:[-fb*.4,0,0],s:[1.1,.03,.58],c:[.5,.34,.2]});if(fb>.2){draw(BOX,{P,p:[0,.42,0],s:[.9,.06,.5],c:[.92,.9,.84],gold});}}}
function sTwice(t){const k=ease(ss(0,2.1,t));const E=[lerp(3.6,3.2,k),lerp(2.2,2.0,k),lerp(-1.8,-1.4,k)],TG=[.1,1.2,.5];env(IN({eye:E,tgt:TG,fov:50,plP:[1,2.5,1],plR:7,shadow:{c:[0,0,0],r:4}}));room();trunk(xf([-1.4,0,.9],[0,.3,0]),0,0);
 peruggia(cxf(xf([-.4,0,-.2],[0,.6,0]),xf([0,0,0]),{gold:.5}),{coat:[.5,.42,.32],longcoat:0,hat:'none',armR:[-.4,0,.3],elbowR:.4});detective(xf([.7,0,1.2],[0,-2.3,0]),{armR:[-1.0,0,.2],elbowR:1.0,head:[0,-.5*Math.sin(t*1.5),0]});
 if(t>.25)camPlaque(E,TG,2.4,0,.58,.19,Math.min(2,Math.floor(ss(.3,1.4,t)*2+.001)),1,'TIMES QUESTIONED');}
// 15. two years in a trunk with a false bottom
function sTrunk(t){const k=ease(ss(0,4.3,t));const E=[lerp(.2,-.4,k),lerp(2.0,1.6,k),lerp(3.6,2.8,k)],TG=[-1.4,.45,.9];env(IN({eye:E,tgt:TG,fov:44,plP:[-1,2.5,1.8],plR:7,shadow:{c:[-1.4,0,.9],r:3},dof:[Math.hypot(...sub(E,TG)),1.2]}));room();
 trunk(xf([-1.4,0,.9],[0,.3,0]),ease(ss(.3,2.4,t)),.6);dust(t,[-1.4,.3,.9]);
 if(t>2.2)camPlaque(E,TG,2.2,0,.5,.18,Math.min(2,Math.floor(ss(2.4,3.6,t)*2+.001)),1,'YEARS HIDDEN');}
// 16. Florence, 1913: the dealer calls the police
function dome(P){draw(BOX,{P,p:[0,5,0],s:[10,10,10],c:[.92,.88,.78],pat:6});draw(CYL,{P,p:[0,10,0],s:[4.6,3,4.6],c:[.9,.86,.76],pat:6});draw(SPH,{P,p:[0,13,0],s:[4.6,6,4.6],c:[.78,.4,.26],pat:4,patS:1.5});
 for(let i=0;i<8;i++){const a=i/8*6.283;lineC(P,[Math.sin(a)*4.6,13,Math.cos(a)*4.6],[Math.sin(a)*1,18.6,Math.cos(a)*1],.12,[.95,.93,.88]);}draw(CYL,{P,p:[0,18.6,0],s:[.8,1.4,.8],c:[.95,.93,.88]});draw(SPH,{P,p:[0,20.2,0],s:[.35,.35,.35],c:[.9,.75,.35],g:.8});
 draw(BOX,{P,p:[9,9,4],s:[3,18,3],c:[.92,.88,.8],pat:6});draw(BOX,{P,p:[9,18.4,4],s:[3.4,.8,3.4],c:[.85,.8,.7]});}
function sFlorence(t){if(t<1.9){const k=ease(ss(0,1.9,t));const E=[lerp(-48,-42,k),lerp(18,17,k),lerp(72,62,k)],TG=[0,9,0];env(D({eye:E,tgt:TG,fov:44,sky:[.95,.86,.74],sunC:[1,.86,.66],shadow:{c:[0,0,0],r:30}}));
  draw(BOX,{p:[0,-.5,0],s:[300,1,300],c:[.7,.64,.54],pat:6});dome(xf([0,0,0]));const r=rnd(7);for(let i=0;i<26;i++){const a=r()*6.28,d=14+r()*20;const x=Math.cos(a)*d,z=Math.sin(a)*d;if(z>18&&x<-10)continue;draw(BOX,{p:[x,2.5,z],s:[5,5+r()*3,5],c:[.92,.82,.66],pat:6});draw(BOX,{p:[x,5.8+r()*.1,z],s:[5.4,.5,5.4],c:[.72,.38,.26],pat:4});}}
 else{const lt=t-1.9;const k=ease(ss(0,3.2,lt));const E=[lerp(2.4,1.8,k),lerp(2.0,1.9,k),lerp(3.6,3.0,k)],TG=[0,1.2,-.3];env(IN({eye:E,tgt:TG,fov:44,sky:[.9,.86,.78],plP:[0,2.8,1],plR:8,shadow:{c:[0,0,0],r:4}}));
  draw(BOX,{p:[0,-.5,0],s:[12,1,12],c:[.6,.36,.26],pat:6,patS:1.2});draw(BOX,{p:[0,2.2,-1.8],s:[8,4.4,.2],c:[.9,.84,.7],pat:6});draw(BOX,{p:[-1.6,2.2,0],s:[.2,4.4,8],c:[.9,.84,.7],pat:6});
  draw(BOX,{p:[0,.3,-.6],s:[1.6,.6,1.1],c:[.85,.82,.78]});framed(xf([0,.75,-.6],[-1.2,0,0]),PT,.5,.69,{gold:.6});
  peruggia(xf([-.9,0,-.3],[0,.9,0]),{coat:[.3,.28,.26],longcoat:0,armR:[-.8,0,.2],elbowR:.6});person(xf([.9,0,-.1],[0,-1.0,0]),{coat:[.18,.18,.2],pants:[.18,.18,.2],tie:[.5,.2,.15],moustache:1,beard:1,hair:HAIRS[3],seed:31,head:[.3,0,0]});
  person(xf([.6,0,-1.2],[0,-.5,0]),{coat:[.25,.22,.2],pants:[.2,.2,.2],moustache:1,hair:HAIRS[2],seed:32});
  const pz=lerp(3.5,.9,ss(1.6,3.0,lt));for(let i=0;i<2;i++)police(xf([.2+i*.8,0,pz+i*.4],[0,Math.PI,0]),i,{walk:lt>1.6&&lt<3?1:0,phase:lt*6+i});}}
// 17. "for Italy": he is hailed by a crowd
function sItaly(t){const k=ease(ss(0,2.4,t));const E=[lerp(-.8,-.3,k),lerp(3.8,3.4,k),lerp(6.6,5.6,k)],TG=[0,1.2,0];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:8}}));
 draw(BOX,{p:[0,-.5,0],s:[80,1,80],c:[.74,.66,.54],pat:6,patS:1});for(let i=0;i<6;i++){draw(BOX,{p:[-10+i*4,3.5,-6],s:[3.9,7,4],c:[[.92,.82,.66],[.9,.76,.6],[.94,.88,.74]][i%3],pat:6});draw(BOX,{p:[-10+i*4,7.2,-6],s:[4.2,.4,4.3],c:[.72,.38,.26],pat:4});for(let j=0;j<2;j++)draw(BOX,{p:[-10.8+i*4+j*1.6,4.6,-3.98],s:[.7,1.2,.05],c:[.3,.4,.3],noInk:1});}
 peruggia(cxf(xf([0,0,0],[0,.15,0]),xf([0,0,0]),{gold:.6}),{coat:[.3,.28,.26],longcoat:0,armR:[-2.6,0,.4],elbowR:.2});
 for(let i=0;i<8;i++){const x=-3+i*.85,z=1.6+(i%2)*.8;const up=Math.sin(t*5+i)>0;visitor(xf([x,0,z],[0,Math.PI+x*.1,0]),i,{armR:up?[-2.8,0,.3]:[-.3,0,.1],elbowR:.2});}}
// 18. its face filled newspapers around the world
const NEWS=['MONA LISA STOLEN!','LA JOCONDE VOLÉE!','WHERE IS SHE?','THE LOUVRE ROBBED','MISSING: MONA LISA','STILL NO TRACE'].map((hd,i)=>mkCanvas(512,640,(g,w,h)=>{g.fillStyle='#f2ecdc';g.fillRect(0,0,w,h);g.fillStyle='#1b1712';g.font='700 40px Cinzel';g.textAlign='center';g.fillText(['THE DAILY HERALD','LE PETIT JOURNAL','THE MORNING POST','LA GAZETTE','THE EVENING STAR','IL CORRIERE'][i],256,58);
 g.fillRect(30,74,452,4);g.font='900 '+(hd.length>16?40:46)+'px Montserrat';g.fillText(hd,256,130);g.drawImage(PORT,156,160,200,292);g.strokeStyle='#1b1712';g.lineWidth=3;g.strokeRect(156,160,200,292);
 g.fillStyle='rgba(27,23,18,.5)';for(let j=0;j<10;j++){g.fillRect(30,470+j*16,180+((j*37)%40),6);g.fillRect(270,470+j*16,200-((j*23)%50),6);}}));
function sNews(t){const k=ease(ss(0,4.6,t));const E=[0,lerp(.2,.0,k),lerp(4.4,5.6,k)],TG=[0,0,0];env({noSky:1,bg:[.86,.82,.74],sky:[.9,.9,.88],gnd:[.6,.58,.54],sunC:[.6,.58,.54],sunD:[-.2,.6,.8],fog:[.86,.82,.74],fogD:.0,eye:E,tgt:TG,fov:40,shadow:false});
 for(let i=0;i<6;i++){const st=.2+i*.55;const a=ease(ss(st,st+.7,t));if(a<=0)continue;const ang=i*1.05+t*.15;const r=lerp(4,1.05+(i%2)*.25,a);const P=xf([Math.cos(ang)*r*.75,Math.sin(ang)*r*1.1,-i*.02],[0,0,(1-a)*4+Math.sin(i*3)*.25]);
  useTex('news'+i,NEWS[i]);draw(QUAD,{P,p:[0,0,0],s:[1.0,1.25,1],c:[.95,.95,.92],tex:3,u:1});}
 draw(QUAD,{p:[0,0,-.5],s:[30,30,1],c:[.86,.82,.74],u:1,noInk:1});}
// 19. home again: 120,000 visitors in two days
function sReturn(t){const k=ease(ss(0,5.2,t));const E=[lerp(1.6,.4,k),lerp(2.6,2.4,k),lerp(8.5,6.2,k)],TG=[0,2.0,-4];env(IN({eye:E,tgt:TG,fov:44,plP:[0,6,1],shadow:{c:[0,0,-1],r:8}}));gallery({mona:true,gold:.45,rope:1});
 for(let i=0;i<22;i++){const row=Math.floor(i/6),col=i%6;const x=-4+col*1.6+(row%2)*.8,z=-1.0+row*1.15;visitor(xf([x,0,z],[0,Math.PI+(x*.06),0]),i,{head:[-.05,0,0],armR:(i%7==3)?[-2.6,0,.3]:undefined,elbowR:.2});}
 if(t>.6)camPlaque(E,TG,4.0,0,1.0,.3,Math.round(120000*ease(ss(.9,4.2,t))),6,'VISITORS IN 2 DAYS');}
// 20. the most famous painting on Earth
function sFamous(t){const k=ease(ss(0,4.2,t));const E=[lerp(.3,0,k),lerp(2.3,2.2,k),lerp(2.0,-1.9,k)],TG=[0,2.2,-4];env(IN({eye:E,tgt:TG,fov:40,plP:[0,4,-1],shadow:{c:[0,2,-4],r:3},dof:[Math.hypot(...sub(E,TG)),1.5]}));gallery({mona:true,gold:.4,rope:1});
 for(let i=0;i<10;i++){const x=-2.2+(i%5)*1.1,z=-1.6+Math.floor(i/5)*1.0;if(Math.abs(x-E[0])<.6&&z>E[2]-1)continue;visitor(xf([x,0,z],[0,Math.PI,0]),i+3,{});}}
// 21. archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 const P=xf([0,1.12,1.2],[-.2,.4+t*.12,0]);framed(P,PT,.2,.27,{});}
// ---------- timeline ----------
const S=[[0,2.05,sGlobe],[2.05,6.9,sWall],[6.9,9.1,sGone],[9.1,11.95,sQuiet],[11.95,14.6,sClosed],[14.6,17.4,sSmock],[17.4,19.8,sPlinth],[19.8,22.6,sCase],[22.6,26.95,sLift],[26.95,29.25,sDoor],[29.25,30.6,sThumb],[30.6,33.9,sFiles],[33.9,36.45,sPicasso],[36.45,38.5,sTwice],[38.5,42.9,sTrunk],[42.9,48.0,sFlorence],[48.0,50.45,sItaly],[50.45,55.0,sNews],[55.0,60.3,sReturn],[60.3,64.5,sFamous],[64.5,72.5,sArchive]];
const END=72.5;
const RIB=[[2.1,.06,'AUGUST 1911'],[9.15,.03,'TUE 22 AUG 1911'],[12.0,0,'MON 21 AUG 1911'],[19.85,-.12,'BEFORE THE THEFT'],[22.65,0,'MON 21 AUG 1911'],[33.95,.07,'SEPTEMBER 1911'],[38.55,.4,'1911 – 1913'],[42.95,.84,'DECEMBER 1913'],[55.05,1,'1914']];
function ribbon2(T){const keys=RIB.map(([a,p,l])=>[a,(p+.15)/1.15,l]);ribbon(T,keys,['1911','1914'],ss(1.8,2.3,T)*(1-ss(64.2,64.5,T)));}
function overlays(T,fn,lt){
 badge('PARIS','1911',LON,LAT,T,ss(1.8,2.3,T)*(1-ss(64.2,64.5,T)));
 ribbon2(T);
 if(fn===sGlobe)bigText([['1911',120,GOLD]],.2,2.0,T,560);
 seal(1,'THE THEFT',11.98,T);seal(2,'THE HUNT',29.3,T);seal(3,'THE TWIST',50.5,T);
 if(fn===sWall)tag('THE LOUVRE, PARIS',W/2,420,2.4,4.6,T,{size:38});
 if(fn===sWall)tag('4 IRON HOOKS',W/2,420,4.8,6.85,T,{size:38});
 if(fn===sGone)tag('THE MONA LISA IS GONE',W/2,420,7.1,9.05,T,{size:34});
 if(fn===sQuiet)tag('NOBODY NOTICED',W/2,420,9.9,11.9,T,{size:38});
 if(fn===sSmock)tag('A MAN IN A WHITE SMOCK',W/2,420,14.9,17.35,T,{size:32});
 if(fn===sPlinth)museum('VINCENZO PERUGGIA','Italian handyman','once worked at the Louvre',W/2-40,1030,17.7,19.75,T,'r');
 if(fn===sCase)tag('HE HELPED BUILD ITS GLASS CASE',W/2,420,20.1,22.55,T,{size:28,f:MF});
 if(fn===sLift&&lt<2)tag('OFF THE WALL',W/2,420,22.8,24.55,T,{size:38});
 if(fn===sLift&&lt>=2)tag('FRAME LEFT IN THE STAIRWELL',W/2,420,24.7,26.9,T,{size:30});
 if(fn===sDoor)tag('A PLUMBER OPENS THE DOOR',W/2,420,27.2,29.2,T,{size:30});
 if(fn===sThumb)tag('HIS THUMBPRINT',W/2,420,29.45,30.55,T,{size:38});
 if(fn===sFiles)tag('HIS PRINTS WERE ON FILE',W/2,420,30.9,33.85,T,{size:32});
 if(fn===sPicasso)museum('PABLO PICASSO','Young painter, questioned','later cleared',W/2+40,1030,34.2,36.4,T,'l');
 if(fn===sTrunk)tag('A TRUNK WITH A FALSE BOTTOM',W/2,420,38.9,40.6,T,{size:30});
 if(fn===sFlorence&&lt<1.9)tag('FLORENCE, ITALY',W/2,420,43.1,44.75,T,{size:38});
 if(fn===sFlorence&&lt>=1.9)tag('THE DEALER CALLS THE POLICE',W/2,420,45.1,47.95,T,{size:30});
 if(fn===sItaly)tag('HIS CLAIM: FOR ITALY',W/2,420,48.2,50.4,T,{size:36});
 if(fn===sNews)tag('NEWS AROUND THE WORLD',W/2,420,50.9,54.95,T,{size:34});
 if(fn===sReturn)tag('BACK AT THE LOUVRE',W/2,420,55.2,57.0,T,{size:36});
 if(fn===sFamous)tag('THE MOST FAMOUS PAINTING ON EARTH',W/2,420,60.6,64.45,T,{size:26,f:MF});
 if(fn===sArchive){archiveCard([['THE THIEF'],'Peruggia got one year and 15 days','in prison, but served about 7 months.','Many Italians called him a hero.'],64.8,T);outro(70.2,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;flFree();cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
