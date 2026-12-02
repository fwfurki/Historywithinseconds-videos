// ===== EMPEROR NORTON (San Francisco, 1859) — HistoryWithinSeconds =====
const SEAL_Y=640;
const SUBS=window.SUBS_DATA;
const LON=-122.42,LAT=37.77;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
const DAY={sky:[.86,.88,.92],gnd:[.55,.52,.46],sunC:[.92,.86,.74],sunD:[-.45,.75,.5],fog:[.86,.9,.95],fogD:.005,skyTop:[.3,.56,.9],clouds:.45,toon:.15};
const D=o=>Object.assign({},DAY,o);
const IN=o=>Object.assign({noSky:1,sky:[.92,.88,.8],gnd:[.5,.44,.36],sunC:[.76,.7,.62],sunD:[-.3,.85,.4],fog:[.5,.46,.4],fogD:.01,plC:[1,.92,.78],plR:12,toon:.12},o);
const BLUE=[.13,.2,.44],GOLDC=[.95,.72,.25];
// ---------- textures ----------
function signTex(txt,bg,fg){return mkCanvas(512,128,(g,w,h)=>{g.fillStyle=bg||'#2a3b2e';g.fillRect(0,0,w,h);g.strokeStyle='#e9d9a8';g.lineWidth=6;g.strokeRect(8,8,w-16,h-16);g.fillStyle=fg||'#f1e3b5';g.font='700 58px Cinzel';g.textAlign='center';g.textBaseline='middle';
 let f=58;while(g.measureText(txt).width>w-50&&f>20){f-=2;g.font=`700 ${f}px Cinzel`;}g.fillText(txt,w/2,h/2+3);});}
const SIGNS={news:signTex('NEWSPAPER','#3a2418'),dry:signTex('DRY GOODS','#2a3b2e'),hotel:signTex('HOTEL','#4a2020'),bank:signTex('BANK','#1f2f48'),cafe:signTex('RESTAURANT','#3b3020'),rice:signTex('RICE · TEA · SUGAR','#33261a'),saloon:signTex('BAKERY','#2b3a40'),assay:signTex('HARDWARE','#40301a')};
const LETTER=mkCanvas(512,700,(g,w,h)=>{g.fillStyle='#f3ead2';g.fillRect(0,0,w,h);g.strokeStyle='#a08a5a';g.lineWidth=4;g.strokeRect(14,14,w-28,h-28);g.fillStyle='#2a2118';g.textAlign='center';
 g.font='italic 600 30px Cinzel';g.fillText('San Francisco, 1859',256,80);g.font='600 30px Montserrat';['I, Joshua A. Norton,','declare and proclaim','myself'].forEach((l,i)=>g.fillText(l,256,170+i*46));
 g.font='700 46px Cinzel';g.fillStyle='#7a1a10';g.fillText('EMPEROR',256,350);g.font='700 32px Cinzel';g.fillStyle='#2a2118';g.fillText('of these',256,400);g.fillText('UNITED STATES',256,445);
 g.font='italic 700 44px Cinzel';g.fillText('Norton I.',300,600);g.strokeStyle='#2a2118';g.lineWidth=2;g.beginPath();g.moveTo(180,620);g.lineTo(440,620);g.stroke();});
const DECREE=mkCanvas(512,700,(g,w,h)=>{g.fillStyle='#f3ead2';g.fillRect(0,0,w,h);g.strokeStyle='#a08a5a';g.lineWidth=4;g.strokeRect(14,14,w-28,h-28);g.fillStyle='#2a2118';g.textAlign='center';
 g.font='700 56px Cinzel';g.fillText('DECREE',256,110);g.fillRect(120,135,272,4);g.font='600 34px Montserrat';['CONGRESS','IS HEREBY'].forEach((l,i)=>g.fillText(l,256,230+i*56));g.font='700 50px Cinzel';g.fillStyle='#7a1a10';g.fillText('DISSOLVED',256,370);
 g.fillStyle='#2a2118';g.font='italic 700 44px Cinzel';g.fillText('Norton I.',300,560);g.fillStyle='#b8862a';g.beginPath();g.arc(130,580,44,0,6.283);g.fill();});
const NOTE=mkCanvas(700,340,(g,w,h)=>{g.fillStyle='#e6dcc0';g.fillRect(0,0,w,h);g.strokeStyle='#4a5a3a';g.lineWidth=10;g.strokeRect(10,10,w-20,h-20);g.lineWidth=3;g.strokeRect(28,28,w-56,h-56);
 g.fillStyle='#2f3d26';g.textAlign='center';g.font='700 30px Cinzel';g.fillText('THE IMPERIAL GOVERNMENT',350,80);g.font='700 26px Cinzel';g.fillText('OF NORTON I',350,118);
 g.font='700 64px Cinzel';g.fillStyle='#7a5512';g.fillText('50 CENTS',350,210);g.fillStyle='#2f3d26';g.font='600 22px Montserrat';g.fillText('promises to pay the holder',350,262);
 for(const x of[90,610]){g.beginPath();g.arc(x,175,48,0,6.283);g.stroke();g.font='700 36px Cinzel';g.fillText('50',x,188);}});
const BOARD=document.createElement('canvas');BOARD.width=640;BOARD.height=480;
function drawBoard(up,crash){const g=BOARD.getContext('2d');g.fillStyle='#1f2a24';g.fillRect(0,0,640,480);g.strokeStyle='#7a5a32';g.lineWidth=18;g.strokeRect(9,9,622,462);
 g.fillStyle='#e8e4d8';g.font='700 44px Cinzel';g.textAlign='center';g.fillText('PRICE OF RICE',320,74);g.strokeStyle='rgba(232,228,216,.7)';g.lineWidth=4;g.beginPath();g.moveTo(70,110);g.lineTo(70,420);g.lineTo(590,420);g.stroke();
 const pts=[];const N=40;for(let i=0;i<=N;i++){const u=i/N;if(u>up+crash*.4)break;let y;if(u<=.7)y=380-300*Math.pow(u/.7,1.6);else y=80+(u-.7)/.3*300;if(u>.7&&crash<=0)break;pts.push([70+u*520,y]);}
 g.strokeStyle=crash>0?'#ff8a6a':'#ffd24a';g.lineWidth=9;g.lineJoin='round';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();
 if(pts.length){const[x,y]=pts[pts.length-1];g.fillStyle=crash>0?'#ff8a6a':'#ffd24a';g.beginPath();g.arc(x,y,13,0,6.283);g.fill();}}
// ---------- people ----------
function hatOn(P,BN,o){const H=boneXF(Object.assign({},P),BN,3);const c=o.c||[.12,.11,.12];const T=cxf(H,xf([0,1.7,-.005]));
 draw(CYL,{P:T,p:[0,-.02,0],s:[.17,.012,.18],c});draw(CYL,{P:T,p:[0,-.01,0],s:[.105,o.tall||.17,.11],c,gold:o.gold});draw(CYL,{P:T,p:[0,.005,0],s:[.108,.03,.113],c:o.band||[.05,.05,.05],noInk:1});
 if(o.feather){draw(SPH,{P:T,p:[-.07,.17,-.02],r:[0,0,.5],s:[.03,.13,.015],c:[.2,.45,.4],noInk:1});draw(CYL,{P:T,p:[-.105,.06,0],r:[0,0,Math.PI/2],s:[.03,.01,.03],c:GOLDC,g:.8,noInk:1});}}
function epaulettes(P,BN,gold){for(const b of[4,7]){const sd=b==4?-1:1;const S=boneXF(Object.assign({},P),BN,b);draw(SPH,{P:S,p:[sd*.2,1.45,0],s:[.075,.025,.07],c:GOLDC,g:.8,gold});for(let i=0;i<5;i++)draw(CYL,{P:S,p:[sd*(.25+.0),1.43,-.05+i*.025],s:[.006,.05,.006],r:[0,0,sd*.3],c:GOLDC,noInk:1});}}
// Norton: o.era 'merchant' | 'poor' | 'emperor'
function norton(P,o){o=o||{};const era=o.era||'emperor';const base={beard:1,moustache:1,hair:[.32,.28,.26],seed:7,skin:SKINS[0]};
 let c;if(era==='emperor')c={coat:BLUE,longcoat:1,noVneck:1,pants:[.12,.14,.22],belt:GOLDC,shirt:[.95,.94,.9]};else if(era==='merchant')c={coat:[.12,.12,.14],longcoat:1,shirt:[.97,.96,.94],tie:[.1,.1,.12],pants:[.2,.18,.18]};else c={coat:[.32,.3,.28],longcoat:1,shirt:[.8,.78,.72],tie:[.3,.2,.15],pants:[.3,.28,.26]};
 const BN=person(P,Object.assign({},base,c,o));if(o.hat!==false)hatOn(P,BN,{c:era==='emperor'?[.1,.1,.14]:[.12,.11,.12],tall:era==='emperor'?.2:.17,feather:era==='emperor',gold:o.hatGold});if(era==='emperor')epaulettes(P,BN,o.gold);return BN;}
function citizen(P,i,o){o=o||{};const fem=i%4==2;let BN;if(fem)BN=person(P,Object.assign({female:1,dress:[[.45,.2,.25],[.25,.35,.5],[.3,.4,.3],[.5,.42,.3]][i%4],coat:[.2,.2,.25],hairStyle:'bun',hair:HAIRS[i%4],seed:40+i},o));
 else{BN=person(P,Object.assign({coat:[[.2,.2,.24],[.4,.3,.22],[.25,.28,.35],[.3,.26,.2],[.18,.22,.2]][i%5],shirt:[.95,.94,.9],tie:[.1,.1,.12],pants:[[.25,.24,.28],[.35,.3,.25]][i%2],moustache:i%3!=1,beard:i%5==3,hair:HAIRS[i%4],skin:SKINS[i%7==5?1:0],seed:40+i},o));if(o.hat!==false&&i%3!=1)hatOn(P,BN,{c:[[.12,.11,.12],[.3,.24,.18],[.2,.2,.22]][i%3],tall:i%2?.13:.17});}return BN;}
function officer(P,i,o){const BN=person(P,Object.assign({coat:[.1,.12,.24],longcoat:1,noVneck:1,pants:[.1,.12,.2],belt:[.15,.12,.1],moustache:1,hair:HAIRS[(i||0)%4],seed:90+(i||0)},o||{}));const H=boneXF(Object.assign({},P),BN,3);const T=cxf(H,xf([0,1.7,0]));
 draw(CYL,{P:T,p:[0,-.02,0],s:[.115,.09,.12],c:[.1,.12,.22]});draw(CYL,{P:T,p:[0,-.02,.08],r:[.25,0,0],s:[.09,.012,.07],c:[.06,.06,.08]});draw(SPH,{P:T,p:[0,.04,.115],s:[.022,.022,.01],c:[.85,.75,.4],g:.8,noInk:1});return BN;}
// ---------- sets ----------
// false-front shop building, facade faces +z, width w
function shop(P,o){o=o||{};const w=o.w||5,h=o.h||6.4,d=6,wc=o.wall||[.72,.6,.46],tc=o.trim||[.92,.88,.78];
 draw(BOX,{P,p:[0,h/2,-d/2],s:[w,h,d],c:wc,pat:o.brick?3:2,patS:o.brick?2.2:2.5});draw(BOX,{P,p:[0,h+.35,-.15],s:[w,.7,.3],c:wc,pat:o.brick?3:2,patS:2.5});draw(BOX,{P,p:[0,h+.72,-.1],s:[w+.2,.12,.42],c:tc});
 draw(BOX,{P,p:[0,h*.5,.02],s:[w,.14,.1],c:tc});
 // upper windows
 for(let j=0;j<3;j++){const xx=-w/2+w*(j+.5)/3;draw(BOX,{P,p:[xx,h*.75,.02],s:[.8,1.3,.06],c:tc});draw(BOX,{P,p:[xx,h*.75,.05],s:[.64,1.14,.04],c:[.22,.3,.4],g:.9});draw(BOX,{P,p:[xx,h*.75,.07],s:[.04,1.14,.03],c:tc});}
 // shop windows + door
 for(const xx of[-w*.3,w*.3]){draw(BOX,{P,p:[xx,1.4,.02],s:[w*.28,1.7,.06],c:tc});draw(BOX,{P,p:[xx,1.45,.05],s:[w*.24,1.5,.04],c:[.3,.38,.45],g:.9});}
 draw(BOX,{P,p:[0,1.15,.02],s:[1.1,2.3,.06],c:tc});draw(BOX,{P,p:[0,1.1,.05],s:[.9,2.15,.05],c:o.doorC||[.35,.22,.14],pat:2,patS:5});
 // sign
 if(o.sign){useTex('sg_'+o.sign,SIGNS[o.sign]);draw(BOX,{P,p:[0,h*.5+.65,.05],s:[w*.8,.95,.08],c:[.3,.22,.14]});draw(QUAD,{P,p:[0,h*.5+.65,.1],s:[w*.76,.88,1],c:[1,1,1],tex:3,u:1,noInk:1});}
 // awning + boardwalk + posts
 draw(BOX,{P,p:[0,2.75,1.2],r:[-.2,0,0],s:[w,.08,2.4],c:o.awn||[.6,.5,.38],pat:2,patS:3});for(const x of[-w/2+.15,w/2-.15])draw(CYL,{P,p:[x,0,2.3],s:[.07,2.55,.07],c:[.45,.32,.2]});
 draw(BOX,{P,p:[0,.12,1.2],s:[w,.24,2.6],c:[.62,.48,.32],pat:2,patS:1.6});}
const SHOPC=[[.72,.6,.46],[.62,.42,.34],[.78,.72,.6],[.55,.5,.44],[.7,.5,.36],[.6,.58,.5]];
function street(t,o){o=o||{};draw(BOX,{p:[0,-.5,10],s:[200,1,40],c:[.62,.55,.44],pat:7,patS:1.2});const names=o.names||['dry','hotel','news','bank','cafe','saloon','assay','rice'];
 let x=-24;let i=0;while(x<24){const w=[5,4.4,5.4,4.8][i%4];shop(xf([x+w/2,0,0]),{w,h:[6.4,7.2,6.0,7.6][i%4],wall:SHOPC[i%6],brick:i%3==1,sign:names[i%names.length],awn:[[.6,.5,.38],[.55,.3,.25],[.35,.45,.4]][i%3]});x+=w+.05;i++;}
 if(!o.noLamps)for(let j=0;j<6;j++)lamppost(xf([-20+j*8,0,2.6]));for(let j=0;j<4;j++){barrel(xf([-17+j*11,.24,1.8]));if(j%2)crate(xf([-15.8+j*11,.24,1.9]));}
 // hills of SF across the street
 if(o.hills!==false){draw(SPH,{p:[-20,-4,60],s:[40,12,14],c:[.55,.6,.4],pat:1,patS:.4});draw(SPH,{p:[25,-5,62],s:[38,14,14],c:[.6,.62,.42],pat:1,patS:.4});}}
function horse(P,t,w){const c=[.42,.28,.18];const ph=t*7*(w||0);draw(SPH,{P,p:[0,1.25,0],s:[.32,.36,.85],c});draw(CYL,{P,p:[0,1.4,.65],r:[-.7,0,0],s:[.14,.65,.16],c});draw(SPH,{P,p:[0,1.95,1.05],r:[.6,0,0],s:[.12,.14,.3],c});
 for(const[x,z,k]of[[-.18,.55,0],[.18,.55,Math.PI],[-.18,-.55,Math.PI],[.18,-.55,0]])draw(CYL,{P,p:[x,1.0,z],r:[Math.PI+.3*Math.sin(ph+k)*(w||0),0,0],s:[.06,1.0,.06],c:mix3(c,[0,0,0],.3)});}
function sea(o){o=o||{};draw(BOX,{p:[0,-1,0],s:[800,1,800],c:o.c||[.12,.38,.5],pat:5,g:.6});}
function ship(P,t,o){o=o||{};const hc=o.c||[.18,.16,.15];draw(SPH,{P,p:[0,.3,0],s:[1.6,1.1,6],c:hc,pat:2,patS:3});draw(BOX,{P,p:[0,.95,0],s:[3.0,.14,9.5],c:[.62,.5,.36],pat:2,patS:2});draw(BOX,{P,p:[0,.95,0],s:[3.2,.3,9.2],c:hc});
 for(const z of[-2.2,2.2]){draw(CYL,{P,p:[0,1,z],s:[.12,9,.12],c:[.4,.3,.2]});for(let k=0;k<3;k++){const y=3.2+k*2.1,sw=3.6-k*.8;draw(CYL,{P,p:[0,y+1.7,z],r:[0,0,Math.PI/2],s:[.05,sw,.05],c:[.4,.3,.2]});
  if(o.sails!==false)draw(BOX,{P,p:[0,y+.8,z+.12],s:[sw*.95,1.75,.05],c:[.94,.9,.8],pat:2,patS:6});}}
 draw(CYL,{P,p:[0,1.2,6],r:[1.1,0,0],s:[.08,3,.08],c:[.4,.3,.2]});if(o.cargo)for(let i=0;i<8;i++)draw(SPH,{P,p:[-.8+(i%4)*.5,1.2,-1+Math.floor(i/4)*.6],s:[.25,.18,.3],c:[.85,.8,.66],pat:2,patS:8});}
function sack(P,k){k=k||1;draw(SPH,{P,p:[0,.2*k,0],s:[.27*k,.2*k,.38*k],c:[.74,.62,.42],pat:2,patS:9});draw(CYL,{P,p:[0,.3*k,.34*k],r:[1.3,0,0],s:[.07*k,.1*k,.07*k],c:[.66,.55,.36],noInk:1});draw(TUBE,{P,p:[0,.28*k,.4*k],r:[1.3,0,0],s:[.075*k,.02*k,.075*k],c:[.4,.3,.2],noInk:1});}
function coins(P,n){for(let i=0;i<n;i++)draw(CYL,{P,p:[Math.sin(i*1.7)*.004,i*.012,Math.cos(i*2.3)*.004],s:[.045,.011,.045],c:[.95,.74,.25],g:.8,noInk:i%3!=0});}
function table(P,w,d,c){c=c||[.45,.3,.18];draw(BOX,{P,p:[0,.78,0],s:[w,.07,d],c,pat:2,patS:2});for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])draw(BOX,{P,p:[x*(w/2-.08),.38,z*(d/2-.08)],s:[.08,.76,.08],c:mix3(c,[0,0,0],.2)});}
function chair(P){draw(BOX,{P,p:[0,.45,0],s:[.45,.05,.45],c:[.4,.26,.15]});draw(BOX,{P,p:[0,.85,-.2],s:[.45,.8,.05],c:[.4,.26,.15]});for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])draw(BOX,{P,p:[x*.19,.22,z*.19],s:[.04,.45,.04],c:[.35,.22,.12]});}
function paperQ(P,tex,o){o=o||{};const q=o.k||1;useTex(tex.key,tex.c);draw(QUAD,{P,s:[.22*q,.3*q,1],c:[1,1,1],tex:3,u:1,gold:o.gold,noShadow:1,noInk:1});draw(BOX,{P,p:[0,0,-.003],s:[.22*q,.3*q,.004],c:[.9,.84,.7],gold:o.gold});}
function office(t){draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.5,.36,.22],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.4],s:[12,5,.2],c:[.78,.72,.58],pat:6});draw(BOX,{p:[-3.4,2.4,0],s:[.2,5,10],c:[.76,.7,.56],pat:6});
 draw(BOX,{p:[.8,2.1,-2.28],s:[1.6,1.6,.05],c:[.95,.95,.9],u:1,noInk:1});draw(BOX,{p:[.8,2.1,-2.25],s:[1.75,1.75,.03],c:[.35,.22,.12]});
 for(let y=0;y<3;y++){draw(BOX,{p:[-2.3,.7+y*.6,-2.1],s:[1.8,.05,.4],c:[.42,.28,.16]});for(let b=0;b<6;b++)draw(BOX,{p:[-3.0+b*.28,.82+y*.6,-2.08],s:[.24,.2,.32],c:[.88,.86,.78]});}}
// ===================== SCENES =====================
const SPACE={bg:[.04,.07,.13],fog:[.04,.07,.13],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.55,.52,.48],sunD:[.8,.3,.5],ink:.8,inkFar:50};
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.3)*1.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R+10,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1});}}
function sGlobe(t){const k=ease(ss(0,1.55,t));env({...SPACE,eye:[0,0,lerp(5.4,2.9,k)],tgt:[0,0,0],fov:40});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.2,ss(.7,1.3,t));stars(80,40);}
// 1. a broke man walks the boardwalk to the newspaper office
function sStreet(t){const x=lerp(-6.5,-1.6,ss(0,3.4,t)*.15+Math.min(t,3.4)/3.4*.85);const E=[lerp(x+3.0,x+2.4,ss(0,4,t)),lerp(2.7,2.3,ss(0,4,t)),lerp(8.6,7.4,ss(0,4,t))],TG=[x+.6,2.1,1.4];env(D({eye:E,tgt:TG,fov:46,shadow:{c:[x,0,1],r:8}}));street(t,{noLamps:1,names:['dry','hotel','bank','cafe','news','saloon','assay','rice']});
 const turn=ss(3.2,3.9,t);norton(cxf(xf([x,.24,1.4],[0,lerp(Math.PI/2,Math.PI,turn),0]),xf([0,0,0]),{gold:.5}),{era:'poor',walk:1-turn,phase:t*6.4,gold:.5,head:[.1,0,0]});
 for(let i=0;i<4;i++){const xx=4-t*1.2*(i%2?1:-1)+i*3-6;citizen(xf([xx,.24,1.0+(i%2)*.8],[0,i%2?-Math.PI/2:Math.PI/2,0]),i,{walk:1,phase:t*6+i});}
 horse(xf([lerp(8,2,t/4),0,6],[0,-Math.PI/2,0]),t,1);cart(xf([lerp(8,2,t/4)+1.8,0,6],[0,-Math.PI/2,0]));}
// 2. the editor reads the letter
function sLetter(t){const k=ease(ss(0,3.3,t));const E=[lerp(1.3,.35,k),lerp(1.6,1.32,k),lerp(1.5,.55,k)],TG=[lerp(.0,.12,k),lerp(1.05,1.2,k),-.25];env(IN({eye:E,tgt:TG,fov:44,plP:[.5,2.4,.8],plR:7,shadow:{c:[0,.8,-.5],r:2.5},dof:k>.5?[Math.hypot(...sub(E,TG)),.6]:null}));office(t);
 table(xf([0,0,-.6]),1.6,.9);chair(xf([0,0,-1.25]));citizen(xf([0,0,-1.2]),0,{sit:1,hat:false,coat:[.95,.94,.9],shirt:[.95,.94,.9],tie:[.1,.1,.12],armR:[-1.2,0,.25],elbowR:1.5,armL:[-1.2,0,-.25],elbowL:1.5,head:[.3,0,0],mouthO:t>2});
 paperQ(cxf(xf([.12,1.2,-.25],[-.25,0,0]),xf([0,0,0]),{gold:.5}),{key:'letter',c:LETTER},{gold:.5,k:1.3});
 for(let i=0;i<5;i++)draw(BOX,{p:[-.5+i*.05,.82,-.6],r:[0,.1*i,0],s:[.22,.006,.3],c:[.95,.93,.86]});}
// 3. printed as a joke: the press stamps, the typesetters laugh
function press(P,t){const c=[.18,.18,.2];draw(BOX,{P,p:[0,.5,0],s:[1.4,1,1],c,g:.4});for(const sd of[-1,1])draw(BOX,{P,p:[sd*.6,1.4,0],s:[.15,1.8,.3],c,g:.4});draw(BOX,{P,p:[0,2.3,0],s:[1.4,.25,.4],c,g:.4});
 const y=1.15+.25*Math.abs(Math.sin(t*2.2));draw(BOX,{P,p:[0,y,0],s:[1.0,.12,.8],c:[.3,.3,.32],g:.6});draw(CYL,{P,p:[0,y+.06,0],s:[.06,2.2-y,.06],c:[.5,.45,.35],g:.7});draw(BOX,{P,p:[0,1.02,0],s:[1.0,.04,.8],c:[.96,.94,.88]});
 draw(CYL,{P:cxf(P,xf([.8,1.4,0],[t*2.2,0,0])),r:[0,0,Math.PI/2],s:[.5,.06,.5],c:[.4,.35,.3],g:.5});}
function sPress(t){const k=ease(ss(0,2.4,t));const E=[lerp(-2.4,-1.8,k),lerp(2.1,1.9,k),lerp(3.4,2.8,k)],TG=[0,1.1,-.6];env(IN({eye:E,tgt:TG,fov:46,plP:[0,2.6,.6],plR:8,shadow:{c:[0,0,-.6],r:3}}));office(t);
 press(xf([.2,0,-.9]),t);for(let i=0;i<4;i++)draw(BOX,{p:[-.8,.6+i*.008,-.4],r:[0,.05*i,0],s:[.6,.006,.45],c:[.96,.94,.88]});table(xf([-.8,-.2,-.4]),.9,.7);
 for(let i=0;i<2;i++)citizen(xf([[-1.1,1.4][i],0,[-.9,-.2][i]],[0,[.6,-1.0][i],0]),i+2,{hat:false,apron:[.9,.88,.8],jacket:false,head:[-.35+.15*Math.sin(t*9+i),0,.1*Math.sin(t*7)],mouthO:1,armL:[-.3,0,-.6+.2*Math.sin(t*8)],elbowL:1.8});
 const ph=(t*1.1)%1;paperQ(xf([lerp(.2,-.6,ph),1.1+Math.sin(ph*Math.PI)*.5,-.6],[-1.2,0,0]),{key:'letter',c:LETTER},{k:1.4});}
// 4. museum exhibit: Joshua Norton on a turning plinth
function sPlinth(t){const a=.5-t*.3;const R=lerp(3.6,3.0,ease(ss(0,2.3,t)));const E=[Math.sin(a)*R,1.7,Math.cos(a)*R],TG=[0,1.45,0];
 env(IN({eye:E,tgt:TG,fov:44,sky:[.7,.72,.8],sunC:[.55,.55,.6],fog:[.16,.2,.28],plP:[0,3.4,1],plC:[1,.88,.66],plR:5,shadow:{c:[0,.5,0],r:1.5},bloom:.25}));
 draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.7,.66,.6],pat:6,patS:1.2});draw(BOX,{p:[0,3,-4],s:[30,7,.3],c:[.18,.24,.34],pat:6,patS:.8});
 draw(CYL,{p:[0,0,0],s:[.7,.4,.7],c:[.86,.84,.8],pat:6,patS:2});draw(CYL,{p:[0,.4,0],s:[.76,.05,.76],c:[.92,.9,.86]});
 norton(cxf(xf([0,.45,0],[0,t*.35-.3,0]),xf([0,0,0]),{gold:.7}),{era:'emperor',gold:.7,armR:[-.2,0,.1],elbowR:.3,head:[0,0,0]});
 draw(CONE,{p:[0,3.6,0],r:[Math.PI,0,0],s:[.9,1.6,.9],c:[1,.95,.8],u:1,a:.07,add:1,noInk:1,noShadow:1});}
// 5. once a rich merchant: the wharf
function wharf(t,o){o=o||{};sea();draw(BOX,{p:[0,-.4,-4],s:[60,.8,8],c:[.55,.42,.28],pat:2,patS:1.2});for(let i=0;i<20;i++)draw(CYL,{p:[-28+i*3,-1.5,-.1],s:[.18,1.5,.18],c:[.35,.25,.16]});
 for(let i=0;i<4;i++){const xx=-14+i*8;draw(BOX,{p:[xx,2.2,-7],s:[7,5,5],c:[[.6,.42,.3],[.5,.46,.4],[.66,.56,.42],[.55,.38,.3]][i],pat:i%2?3:2,patS:2});draw(BOX,{p:[xx,4.9,-7],r:[0,0,0],s:[7.4,.3,5.4],c:[.3,.26,.24]});draw(BOX,{p:[xx,1.4,-4.47],s:[2.2,2.8,.06],c:[.3,.2,.12],pat:2,patS:4});}
 if(o.ship!==false)ship(xf([o.sx||3,-.6,4.2],[0,Math.PI/2,Math.sin(t)*.02]),t,{cargo:o.cargo});
 for(let i=0;i<6;i++){crate(xf([-6+i*2.3,0,-2.8+(i%2)*.6]));if(i%2)barrel(xf([-5.2+i*2.3,0,-2.2]));}}
function sMerchant(t){const k=ease(ss(0,2.15,t));const E=[lerp(-3.4,-2.6,k),lerp(1.9,1.75,k),lerp(4.4,3.6,k)],TG=[-.6,1.4,-1.2];env(D({eye:E,tgt:TG,fov:46,shadow:{c:[-1,0,-1],r:7}}));wharf(t,{sx:5});
 norton(cxf(xf([-.6,0,-1.3],[0,.5,0]),xf([0,0,0]),{gold:.55}),{era:'merchant',gold:.55,armR:[-.4,0,.6],elbowR:1.4,head:[-.1,.2,0]});
 for(let i=0;i<2;i++)citizen(xf([[-2.2,1.2][i],0,[-1.6,-2.0][i]],[0,[.8,-.6][i],0]),i+5,{armR:[-1.2,0,.2],elbowR:.4,head:[0,.3*(i?1:-1),0]});
 coins(xf([-1.5,.67,-2.8]),14);coins(xf([-1.35,.67,-2.75]),9);}
// 6. bet everything on rice: coins pushed across, sacks stacked
function sRice(t){const k=ease(ss(0,2.6,t));const E=[lerp(2.6,2.1,k),lerp(2.0,1.85,k),lerp(2.9,2.3,k)],TG=[-.2,1.1,-.6];env(IN({eye:E,tgt:TG,fov:46,plP:[.5,2.8,1],plR:9,shadow:{c:[0,0,-.4],r:3}}));
 draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.5,.38,.26],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.6],s:[12,5,.2],c:[.7,.6,.46],pat:2,patS:1.2});
 for(let i=0;i<14;i++){const x=-2.4+(i%7)*.55,y=Math.floor(i/7)*.42;sack(xf([x,y,-2.0],[0,(i%3)*.2,0]),1.1);}for(let i=0;i<6;i++)sack(xf([1.6+(i%3)*.55,Math.floor(i/3)*.42,-1.4],[0,i,0]),1.1);
 table(xf([0,0,-.4]),1.4,.8);const push=ease(ss(.5,1.8,t));for(let j=0;j<5;j++)coins(xf([lerp(-.45,.35,push)+j*.03-.06,.815,-.45+(j%2)*.12]),8+j*2);
 norton(cxf(xf([-.95,0,-.45],[0,Math.PI/2,0]),xf([0,0,0]),{gold:.5}),{era:'merchant',gold:.5,armR:[-1.1,0,.15],elbowR:.4,head:[.3,0,0],lean:.15});
 citizen(xf([.95,0,-.45],[0,-Math.PI/2,0]),3,{armL:[-1.0,0,-.2],elbowL:.6,head:[.25,0,0]});}
// 7. famine abroad: prices soar on the board
function sPrice(t){const k=ease(ss(0,2.5,t));const E=[lerp(-.6,-.3,k),lerp(1.8,1.75,k),lerp(2.8,2.2,k)],TG=[0,1.8,-2.3];env(IN({eye:E,tgt:TG,fov:44,plP:[0,3,0],plR:9,shadow:{c:[0,0,-1.5],r:4}}));
 draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.5,.38,.26],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.6],s:[12,5,.2],c:[.76,.68,.54],pat:6});
 drawBoard(ss(.1,2.4,t),0);dynTex('board',BOARD);draw(BOX,{p:[0,2.0,-2.45],s:[2.1,1.6,.08],c:[.4,.28,.16]});draw(QUAD,{p:[0,2.0,-2.4],s:[2.0,1.5,1],c:[1,1,1],tex:3,u:1,noInk:1});
 for(let i=0;i<5;i++)citizen(xf([-1.4+i*.7,0,-1.0+(i%2)*.35],[0,Math.PI+(i-2)*.12,0]),i,{armR:i%2?[-2.6,0,.3]:undefined,elbowR:.3,head:[-.25,0,0]});}
// 8. his shipload from Peru docks
function sShip(t){const k=ease(ss(0,2.4,t));const E=[lerp(-3.0,-2.6,k),lerp(2.4,2.2,k),lerp(-3.6,-3.0,k)],TG=[2,1.8,3.5];env(D({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,0],r:9}}));wharf(t,{sx:lerp(7,3,ease(ss(0,2.2,t))),cargo:1});
 norton(cxf(xf([-.4,0,-.6],[0,.6,0]),xf([0,0,0]),{gold:.55}),{era:'merchant',gold:.55,armR:[-2.2,0,.6],elbowR:.3,armL:[-2.2,0,-.6],elbowL:.3,head:[-.2,0,0]});
 for(let i=0;i<5;i++)sack(xf([-2.6+i*.55,0,-1.6]),1);}
// 9. more ships sail in
function sShips(t){const k=ease(ss(0,1.6,t));const E=[lerp(-12,-10,k),lerp(7,6,k),lerp(-6,-4,k)],TG=[2,1.5,16];env(D({eye:E,tgt:TG,fov:48,shadow:false}));wharf(t,{ship:false});
 for(let i=0;i<4;i++){const z=10+i*5.5;ship(xf([lerp(18,-4+i*3.5,ease(ss(0,1.6,t))),-.6,z],[0,-Math.PI/2+.15,0]),t,{cargo:1,c:[[.2,.18,.16],[.35,.24,.16],[.16,.2,.26],[.3,.28,.24]][i]});}
 draw(SPH,{p:[30,-6,90],s:[60,16,20],c:[.5,.56,.4],pat:1,patS:.3});}
// 10. the price collapses
function sCrash(t){const k=ease(ss(0,1.5,t));const E=[lerp(.2,0,k),lerp(1.9,2.0,k),lerp(2.0,1.6,k)],TG=[0,1.95,-2.3];env(IN({eye:E,tgt:TG,fov:44,desat:.3,plP:[0,3,0],plR:9,shadow:false}));
 draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.5,.38,.26],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.6],s:[12,5,.2],c:[.76,.68,.54],pat:6});
 drawBoard(1,ss(.05,1.3,t));dynTex('board',BOARD);draw(BOX,{p:[0,2.0,-2.45],s:[2.1,1.6,.08],c:[.4,.28,.16]});draw(QUAD,{p:[0,2.0,-2.4],s:[2.0,1.5,1],c:[1,1,1],tex:3,u:1,noInk:1});
 for(let i=0;i<3;i++)citizen(xf([-.8+i*.8,0,-.6],[0,Math.PI,0]),i+1,{armR:[-2.8,0,.4],elbowR:.8,armL:[-2.8,0,-.4],elbowL:.8,head:[-.3,0,0]});}
// 11. lawsuits pile up; bankrupt
function sBroke(t){const k=ease(ss(0,2.9,t));const E=[lerp(1.6,1.2,k),lerp(1.9,1.7,k),lerp(2.0,1.5,k)],TG=[0,1.0,-.6];env(IN({eye:E,tgt:TG,fov:44,desat:.35,plP:[.4,2.4,.6],plR:7,shadow:{c:[0,.8,-.6],r:2.4}}));office(t);
 table(xf([0,0,-.6]),1.6,.9);chair(xf([0,0,-1.25]));norton(xf([0,0,-1.2]),{era:'poor',sit:1,hat:false,lean:.3,armR:[-1.15,0,.2],elbowR:.5,armL:[-1.15,0,-.2],elbowL:.5,head:[.6,0,0],worry:1});
 const n=Math.floor(ss(.1,2.6,t)*6+.001);for(let s=0;s<n;s++)for(let i=0;i<14;i++)draw(BOX,{p:[-.55+s*.22,.82+i*.012,-.35+(s%2)*.08],r:[0,.05*Math.sin(i+s),0],s:[.2,.008,.28],c:[.96,.94,.88]});
 draw(CYL,{p:[.55,.82,-.5],s:[.05,.01,.05],c:[.95,.74,.25],g:.8});}
// 12. a new job: the uniform
function sDress(t){const k=ease(ss(0,2.2,t));const E=[lerp(1.6,1.1,k),lerp(1.7,1.65,k),lerp(2.4,1.8,k)],TG=[0,1.35,-.4];env(IN({eye:E,tgt:TG,fov:44,plP:[.3,2.6,.8],plR:8,shadow:{c:[0,0,-.4],r:3},bloom:.25}));
 draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.55,.4,.28],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.0],s:[12,5,.2],c:[.7,.62,.66],pat:6});draw(BOX,{p:[-2.2,2.4,0],s:[.2,5,10],c:[.68,.6,.64],pat:6});
 draw(BOX,{p:[-1.4,.3,-1.4],s:[1.2,.6,2.0],c:[.85,.82,.76]});draw(BOX,{p:[-1.4,.65,-1.6],s:[1.1,.15,1.6],c:[.6,.35,.3]});
 // mirror
 draw(BOX,{p:[1.2,1.4,-1.92],s:[.9,1.9,.06],c:[.45,.3,.16]});draw(BOX,{p:[1.2,1.4,-1.88],s:[.78,1.76,.03],c:[.75,.85,.92],g:1});
 norton(cxf(xf([.3,0,-.6],[0,.35,0]),xf([0,0,0]),{gold:.6}),{era:'emperor',gold:.6,hatGold:.6,armR:[-.6,0,.4],elbowR:1.7,armL:[-.4,0,-.3],elbowL:.6,head:[0,.4,0]});}
// 13. the decree: quill writes, then the Capitol ignores it
function sDecree(t){if(t<1.7){const k=ease(ss(0,1.7,t));const E=[lerp(.55,.35,k),lerp(1.45,1.32,k),lerp(.4,.15,k)],TG=[.05,.85,-.35];env(IN({eye:E,tgt:TG,fov:42,plP:[.4,2,.4],plR:5,shadow:{c:[0,.8,-.4],r:1.2},dof:[Math.hypot(...sub(E,TG)),.4]}));office(t);
  table(xf([0,0,-.5]),1.4,.8);paperQ(xf([.05,.818,-.35],[-Math.PI/2,0,0]),{key:'decree',c:DECREE},{k:1.3,gold:.4});const qx=.12+.06*Math.sin(t*9),qz=-.32+.04*Math.sin(t*4);draw(CONE,{p:[qx,.83,qz],r:[.6,0,-.3],s:[.01,.32,.03],c:[.98,.98,.96],noInk:1});draw(CYL,{p:[-.35,.815,-.6],s:[.05,.07,.05],c:[.1,.1,.12],g:.6});}
 else{const lt=t-1.7;const k=ease(ss(0,1.8,lt));const E=[lerp(-4,-3,k),lerp(2.2,2.6,k),lerp(16,14,k)],TG=[0,5,0];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:14}}));capitol();
  const ph=lt/1.8;paperQ(xf([lerp(-2.4,1.5,ph),lerp(3.2,2.0,ph)+Math.sin(lt*4)*.3,lerp(9,7,ph)],[lt*2,lt,lt*1.5]),{key:'decree',c:DECREE},{k:2.8,gold:.5});}}
function capitol(){draw(BOX,{p:[0,-.5,0],s:[200,1,200],c:[.45,.62,.32],pat:1,patS:1});draw(BOX,{p:[0,.1,4],s:[6,.2,10],c:[.82,.8,.76],pat:6});
 draw(BOX,{p:[0,1.6,-2],s:[22,3.2,5],c:[.94,.93,.9],pat:6,patS:1.5});for(let i=0;i<12;i++)draw(CYL,{p:[-3.3+i*.6,0,.6],s:[.16,3.8,.16],c:[.97,.96,.94]});draw(BOX,{p:[0,4,.4],s:[7.6,.5,1.2],c:[.95,.94,.92]});draw(PRISM,{p:[0,4.25,.4],s:[7.6,1.2,1.2],c:[.95,.94,.92]});
 draw(BOX,{p:[0,3.6,-2],s:[23,.4,5.4],c:[.92,.91,.88]});draw(CYL,{p:[0,3.6,-2],s:[3.2,2.4,3.2],c:[.95,.94,.92],pat:6,patS:2});for(let i=0;i<16;i++){const a=i/16*6.283;draw(CYL,{p:[Math.cos(a)*3.3,3.6,-2+Math.sin(a)*3.3],s:[.12,2.4,.12],c:[.98,.97,.95]});}
 draw(SPH,{p:[0,6.0,-2],s:[3.0,3.2,3.0],c:[.96,.95,.93],pat:6,patS:2});draw(CYL,{p:[0,9.0,-2],s:[.6,1.2,.6],c:[.95,.94,.92]});draw(SPH,{p:[0,10.4,-2],s:[.35,.35,.35],c:[.9,.88,.84]});
 for(const sd of[-1,1])for(let i=0;i<5;i++)tree(xf([sd*(8+i*3),0,6+(i%2)*2]),1.2);}
// 14. San Francisco plays along: hats tipped as he passes
function sPlay(t){const x=lerp(-1.5,1.2,t/2);const k=ease(ss(0,2,t));const E=[lerp(x-3.2,x-2.6,k),1.8,lerp(5.4,4.8,k)],TG=[x+.4,1.4,1.4];env(D({eye:E,tgt:TG,fov:46,shadow:{c:[x,0,1],r:7}}));street(t,{names:['bank','hotel','cafe','dry','news','assay']});
 norton(cxf(xf([x,.24,1.4],[0,Math.PI/2,0]),xf([0,0,0]),{gold:.55}),{era:'emperor',gold:.55,walk:.8,phase:t*5.5});
 for(let i=0;i<4;i++){const cxp=-.6+i*1.3;const bow=ss(i*.35,i*.35+.5,t)*(1-ss(i*.35+1.2,i*.35+1.6,t));citizen(xf([cxp+.8,.24,2.4],[0,Math.PI+.25,0]),i,{lean:bow*.45,armR:i%4==2?undefined:[-2.2*bow,0,.3],elbowR:1.6*bow,head:[.3*bow,-.6,0]});}}
// 15. inspecting the streets (tracking side shot)
function sInspect(t){const stop=ss(1.5,1.9,t)*(1-ss(3.0,3.4,t));const xx=-3+ (t<1.7?t:t<3.2?1.7+(t-1.7)*.15:1.925+(t-3.2))*1.0;const E=[xx+1.2,lerp(1.6,1.75,ss(0,4,t)),6.4],TG=[xx+.3,1.3,2.6];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[xx,0,2.6],r:7}}));street(t,{names:['cafe','assay','bank','hotel','saloon','news']});
 norton(cxf(xf([xx,0,3.0],[0,Math.PI/2-stop*1.3,0]),xf([0,0,0]),{gold:.6}),{era:'emperor',gold:.6,walk:1-stop,phase:t*5.8,armR:stop>.5?[-1.4,0,.2]:undefined,elbowR:.3,head:[stop*.25,0,0]});
 for(let i=0;i<2;i++)citizen(xf([xx+3+i*1.2,.24,1.4],[0,-Math.PI/2+.4,0]),i+6,{head:[0,.5,0]});}
// 16. a restaurant accepts his money
function sRest(t){const k=ease(ss(0,2.8,t));const E=[lerp(1.5,.9,k),lerp(1.6,1.35,k),lerp(1.4,.85,k)],TG=[.1,1.0,-.45];env(IN({eye:E,tgt:TG,fov:44,plP:[.3,2.6,.8],plR:8,shadow:{c:[0,.8,-.4],r:2.2},dof:k>.6?[Math.hypot(...sub(E,TG)),.9]:null}));
 draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.45,.3,.2],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.4],s:[12,5,.2],c:[.62,.32,.26],pat:6});draw(BOX,{p:[0,.6,-2.28],s:[12,1.2,.06],c:[.4,.26,.15],pat:2});
 table(xf([0,0,-.5]),1.1,.8,[.5,.33,.2]);draw(BOX,{p:[0,.82,-.5],s:[1.12,.01,.82],c:[.96,.95,.92],noInk:1});draw(CYL,{p:[-.3,.82,-.6],s:[.14,.015,.14],c:[.96,.96,.94]});draw(SPH,{p:[-.3,.85,-.6],s:[.08,.03,.06],c:[.6,.35,.2]});
 chair(xf([-.6,0,-.55],[0,Math.PI/2,0]));norton(xf([-.62,0,-.55],[0,Math.PI/2,0]),{era:'emperor',sit:1,hat:false,armR:[-1.3,0,.1],elbowR:.4});
 citizen(xf([.75,0,-.35],[0,-Math.PI/2,0]),2,{female:0,hat:false,apron:[.97,.96,.94],jacket:false,coat:[.95,.94,.9],armL:[-1.3,0,-.1],elbowL:.4,head:[.2,0,0]});
 const hp=ease(ss(.4,1.8,t));paperQ(cxf(xf([lerp(-.15,.22,hp),1.0,-.38],[-.2,-Math.PI/2*0,0]),xf([0,0,0]),{gold:.7}),{key:'note',c:NOTE},{k:1.3,gold:.7});}
// 17. 1867: an officer leads him away
function sArrest(t){const x=lerp(1.0,-1.6,t/4.05);const k=ease(ss(0,4,t));const E=[lerp(3.0,2.4,k),1.8,lerp(7.6,7.0,k)],TG=[x,1.3,3.1];env(D({eye:E,tgt:TG,fov:46,desat:.3,clouds:.8,skyTop:[.45,.58,.78],shadow:{c:[x,0,1.5],r:7}}));street(t,{names:['hotel','bank','news','dry','cafe']});
 norton(cxf(xf([x,0,3.1],[0,-Math.PI/2,0]),xf([0,0,0]),{gold:.5}),{era:'emperor',gold:.5,walk:.7,phase:t*5,head:[.2,.4,0],worry:1});
 officer(xf([x+.55,0,3.5],[0,-Math.PI/2,0]),0,{walk:.7,phase:t*5+Math.PI,armR:[-.9,0,-.6],elbowR:.5});
 for(let i=0;i<3;i++)citizen(xf([-2.6+i*1.1,.24,2.5],[0,Math.PI*.8,0]),i+3,{head:[0,.5,0],mouthO:1});}
// 18. the public is furious
function sFurious(t){const k=ease(ss(0,1.9,t));const E=[lerp(-.8,-.2,k),lerp(1.9,1.8,k),lerp(6.4,5.6,k)],TG=[0,1.45,1.3];env(D({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,1],r:6}}));street(t,{names:['news','bank','hotel']});
 for(let i=0;i<9;i++){const r=Math.floor(i/3),c=i%3;const up=.5+.5*Math.sin(t*6+i*1.7);citizen(xf([-1.4+c*1.4+(r%2)*.5,.24,.9+r*.7],[0,.0+(c-1)*.2,0]),i,{armR:[-2.9+up*.3,0,.3],elbowR:.4+up*.4,armL:i%2?[-1.2,0,-.2]:undefined,elbowL:1.4,mouthO:1,worry:1,head:[-.1,0,0]});}}
// 19. freed; officers salute
function sSalute(t){const x=lerp(-1.6,1.6,t/3.5);const k=ease(ss(0,3.5,t));const E=[lerp(-2.0,-1.0,k),1.8,lerp(7.2,6.6,k)],TG=[x*.5+.2,1.35,2.4];env(D({eye:E,tgt:TG,fov:46,shadow:{c:[x,0,1.5],r:7}}));street(t,{names:['bank','hotel','dry','news']});
 norton(cxf(xf([x,0,3.2],[0,Math.PI/2,0]),xf([0,0,0]),{gold:.6}),{era:'emperor',gold:.6,walk:.8,phase:t*5.4,head:[-.1,0,0]});
 for(let i=0;i<3;i++){const ox=-.6+i*1.4;const sal=ss(1.4+i*.5-.6,1.4+i*.5,t)*(1-ss(3.2,3.5,t)*.0);officer(xf([ox,.24,1.6],[0,.15,0]),i,{armR:[-2.4*sal,0,-.5*sal],elbowR:2.2*sal,head:[0,-.3,0]});}}
// 20. the bridge decree: hilltop, a gold blueprint across the bay
function bay(t){sea({c:[.14,.4,.52]});draw(SPH,{p:[0,-14,-6],s:[30,16,12],c:[.48,.58,.34],pat:1,patS:.4});draw(SPH,{p:[0,-10,170],s:[120,16,30],c:[.5,.6,.38],pat:1,patS:.3});draw(SPH,{p:[-20,-4,95],s:[14,7,8],c:[.52,.6,.36],pat:1,patS:.4});
 for(let i=0;i<8;i++)draw(BOX,{p:[-30+i*8,.2,150],s:[2.5,2+i%3,2],c:[.8,.76,.7]});}
const BX0=[-6,0,26],BX1=[6,0,150];
function bridgeAt(u){return[lerp(BX0[0],BX1[0],u),0,lerp(BX0[2],BX1[2],u)];}
function bridge(prog,o){o=o||{};const L=Math.hypot(BX1[0]-BX0[0],BX1[2]-BX0[2]);const yaw=Math.atan2(BX1[0]-BX0[0],BX1[2]-BX0[2]);const st=o.ghost?{u:1,a:.6,noInk:1,noShadow:1,c:[1,.74,.22]}:{c:[.46,.48,.52],g:.3};
 const segs=40;for(let i=0;i<segs;i++){const u=(i+.5)/segs;if(u>prog)break;const p=bridgeAt(u);draw(BOX,Object.assign({p:[p[0],4.5,p[2]],r:[0,yaw,0],s:[3,.5,L/segs+.05]},st));}
 const towers=[.12,.3,.48,.66,.84];for(const u of towers){if(u>prog)continue;const p=bridgeAt(u);for(const sd of[-1,1])draw(BOX,Object.assign({p:[p[0]+sd*1.4*Math.cos(yaw),-1,p[2]-sd*1.4*Math.sin(yaw)],r:[0,yaw,0],s:[.7,14.5,.9]},st));for(const yy of[8,12.8])draw(BOX,Object.assign({p:[p[0],yy,p[2]],r:[0,yaw,0],s:[3.5,.5,.6]},st));}
 for(let j=0;j<towers.length-1;j++){if(towers[j+1]>prog)break;for(let m=0;m<8;m++){const u0=lerp(towers[j],towers[j+1],m/8),u1=lerp(towers[j],towers[j+1],(m+1)/8);const sag=(q)=>13-7*(1-Math.pow(2*(q-towers[j])/(towers[j+1]-towers[j])-1,2));
   const a=bridgeAt(u0),b=bridgeAt(u1);for(const sd of[-1,1]){const off=[sd*1.4*Math.cos(yaw),0,-sd*1.4*Math.sin(yaw)];const A=[a[0]+off[0],sag(u0),a[2]+off[2]],B=[b[0]+off[0],sag(u1),b[2]+off[2]];const d=sub(B,A),Ld=Math.hypot(...d);
    draw(CYL,Object.assign({p:A,r:[Math.acos(clamp(d[1]/Ld,-1,1)),Math.atan2(d[0],d[2]),0],s:[.08,Ld,.08]},st,o.ghost?{}:{c:[.5,.52,.56]}));}}}
 if(o.cars){for(let i=0;i<10;i++){const u=((o.t*.04+i/10)%1)*prog;const p=bridgeAt(u);const sd=i%2?1:-1;draw(BOX,{p:[p[0]+sd*.6*Math.cos(yaw),5.0,p[2]-sd*.6*Math.sin(yaw)],r:[0,yaw,0],s:[.7,.5,1.4],c:[[.2,.2,.22],[.5,.15,.12],[.15,.25,.4],[.3,.35,.25]][i%4],g:.6});}}}
function sIdea(t){const k=ease(ss(0,4.8,t));const E=[lerp(-2.4,-2.7,k),lerp(4.0,4.4,k),lerp(-7.6,-8.0,k)],TG=[lerp(-1.0,1,k),lerp(3.4,4.6,k),lerp(-3.2,40,k)];env(D({eye:E,tgt:TG,fov:48,shadow:{c:[0,2,-4],r:6},fogD:.003}));bay(t);
 norton(cxf(xf([-1.4,1.95,-4.6],[0,.15,0]),xf([0,0,0]),{gold:.6}),{era:'emperor',gold:.6,armR:[-1.7,0,.1],elbowR:.1,head:[0,.1,0]});
 bridge(ss(1.2,4.3,t),{ghost:1});}
// 21. people laughed
function sLaugh(t){const k=ease(ss(0,1.4,t));const E=[lerp(.4,0,k),1.75,lerp(5.6,5.0,k)],TG=[0,1.4,1.2];env(D({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,1],r:5}}));street(t,{names:['cafe','hotel','bank']});
 for(let i=0;i<5;i++)citizen(xf([-1.6+i*.8,.24,1.1+(i%2)*.5],[0,(i-2)*.25,0]),i+2,{mouthO:1,head:[-.3+.12*Math.sin(t*10+i),.2*(i-2)*.3,.1*Math.sin(t*8+i)],armL:[-.5,0,-.5],elbowL:1.8,lean:-.1+.08*Math.sin(t*9+i)});}
// 22. 1936: the bridge opens
function sBridge(t){const k=ease(ss(0,2.9,t));const E=[lerp(-16,-12,k),lerp(14,10,k),lerp(-4,6,k)],TG=[lerp(0,2,k),5,lerp(40,60,k)];env(D({eye:E,tgt:TG,fov:48,shadow:false,fogD:.003}));bay(t);bridge(1,{cars:1,t});
 }
// 23. 1880: thousands come to say goodbye
function sGoodbye(t){const k=ease(ss(0,4.4,t));const E=[lerp(-7,-4,k),lerp(4.5,3.4,k),lerp(9,7,k)],TG=[lerp(-2,1,k),1.2,1];env(D({eye:E,tgt:TG,fov:46,desat:.25,clouds:.9,skyTop:[.5,.6,.75],shadow:{c:[0,0,1],r:12}}));street(t,{names:['hotel','bank','news','cafe','dry','assay']});
 for(let i=0;i<34;i++){const r=i%3,c=Math.floor(i/3);const x=-14+c*1.4+r*.3+t*.45;if(x>14)continue;citizen(xf([x,0,4.2+r*.8],[0,Math.PI/2,0]),i,{walk:.45,phase:t*3.5+i,head:[.3,0,0],hat:false,armR:i%2?[-.5,0,.1]:undefined,elbowR:1.2});}
 for(let i=0;i<8;i++)citizen(xf([-12+i*3.1,.24,1.6],[0,Math.PI,0]),i+50,{hat:false,head:[.3,0,0]});}
// 24. archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 paperQ(xf([-.3,.94,1.2],[-Math.PI/2,0,.3]),{key:'note',c:NOTE},{k:1.2});paperQ(xf([.35,.94,1.25],[-Math.PI/2,0,-.2]),{key:'letter',c:LETTER});}
// ---------- timeline ----------
const S=[[0,1.65,sGlobe],[1.65,5.65,sStreet],[5.65,9.05,sLetter],[9.05,11.5,sPress],[11.5,13.85,sPlinth],[13.85,16.0,sMerchant],[16.0,18.65,sRice],[18.65,21.15,sPrice],[21.15,23.6,sShip],[23.6,25.2,sShips],[25.2,26.75,sCrash],[26.75,29.75,sBroke],[29.75,31.95,sDress],[31.95,36.95,sDecree],[36.95,38.95,sPlay],[38.95,43.1,sInspect],[43.1,45.95,sRest],[45.95,50.0,sArrest],[50.0,51.9,sFurious],[51.9,55.4,sSalute],[55.4,60.2,sIdea],[60.2,61.55,sLaugh],[61.55,64.5,sBridge],[64.5,68.9,sGoodbye],[68.9,76.2,sArchive]];
const END=76.2;
const YP=y=>(y-1840)/100;
const RIB=[[1.8,YP(1859),'1859'],[13.9,YP(1850),'EARLY 1850s'],[26.8,YP(1856),'1856'],[29.8,YP(1859),'1859'],[46.0,YP(1867),'1867'],[55.5,YP(1872),'1870s'],[61.6,YP(1936),'1936'],[64.6,YP(1880),'1880']];
function overlays(T,fn,lt){
 badge('SAN FRANCISCO','USA · 1859',LON,LAT,T,ss(1.6,2.1,T)*(1-ss(68.6,68.9,T)));
 ribbon(T,RIB,['1840','1940'],ss(1.6,2.1,T)*(1-ss(68.6,68.9,T)));
 if(fn===sGlobe)bigText([['1859',120,GOLD]],.15,1.6,T,560);
 seal(1,'THE FALL',13.95,T);seal(2,'THE EMPEROR',29.85,T);seal(3,'THE TWIST',55.5,T);
 if(fn===sStreet)tag('SAN FRANCISCO, 1859',W/2,700,2.0,5.55,T,{size:36});
 if(fn===sLetter)tag('"EMPEROR OF THESE UNITED STATES"',W/2,420,6.4,8.95,T,{size:28,f:MF});
 if(fn===sPress)tag('PRINTED AS A JOKE',W/2,420,9.3,11.4,T,{size:40});
 if(fn===sPlinth)museum('JOSHUA NORTON','Businessman, San Francisco','c. 1818 – 1880',W/2+40,1010,11.8,13.8,T,'l');
 if(fn===sMerchant)tag('A RICH MERCHANT',W/2,420,15.0,15.95,T,{size:40});
 if(fn===sRice)tag('HE BETS IT ALL ON RICE',W/2,420,16.2,18.6,T,{size:36});
 if(fn===sPrice)tag('FAMINE IN CHINA: PRICES SOAR',W/2,420,18.9,21.1,T,{size:30,f:MF});
 if(fn===sShip)tag('A HUGE SHIPLOAD FROM PERU',W/2,420,21.4,23.55,T,{size:32});
 if(fn===sShips)tag('MORE SHIPS ARRIVE',W/2,420,23.7,25.15,T,{size:40});
 if(fn===sCrash)tag('PRICE COLLAPSES',W/2,420,25.3,26.7,T,{size:40});
 if(fn===sBroke)tag(T<28.6?'YEARS OF LAWSUITS':'BANKRUPT',W/2,420,26.95,29.7,T,{size:40});
 if(fn===sDress)tag('A NEW JOB',W/2,420,30.9,31.9,T,{size:42});
 if(fn===sDecree)tag(T<35.6?'EMPEROR NORTON I: "DISSOLVE CONGRESS"':'CONGRESS IGNORED HIM',W/2,420,32.2,36.9,T,{size:T<35.6?26:36,f:T<35.6?MF:CF});
 if(fn===sPlay)tag('THE CITY PLAYS ALONG',W/2,420,37.1,38.9,T,{size:38});
 if(fn===sInspect)tag('INSPECTING HIS STREETS',W/2,420,39.4,43.0,T,{size:36});
 if(fn===sRest)tag('HIS OWN MONEY',W/2,420,43.4,45.9,T,{size:40});
 if(fn===sArrest)tag('ARRESTED AS "INSANE"',W/2,420,46.4,49.9,T,{size:36});
 if(fn===sFurious)tag('THE PUBLIC IS FURIOUS',W/2,420,50.1,51.85,T,{size:36});
 if(fn===sSalute)tag('FREED, AND SALUTED',W/2,420,52.4,55.35,T,{size:38});
 if(fn===sIdea)tag('DECREE: A BRIDGE TO OAKLAND',W/2,420,57.6,60.1,T,{size:32});
 if(fn===sLaugh)tag('PEOPLE LAUGHED',W/2,420,60.3,61.5,T,{size:40});
 if(fn===sBridge)tag('1936: THE BAY BRIDGE OPENS',W/2,420,61.8,64.45,T,{size:32});
 if(fn===sGoodbye)tag('THOUSANDS SAID GOODBYE',W/2,420,66.6,68.85,T,{size:34});
 if(fn===sArchive){archiveCard([['THE 1870 CENSUS'],'When the U.S. counted every person','in 1870, it wrote down','Joshua Norton\'s job as:','"EMPEROR"'],69.2,T);outro(74.2,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
