// ===== THE LONGITUDE PROBLEM (1707 Scilly wreck -> John Harrison's H4) — HistoryWithinSeconds =====
const SEAL_Y=640;
const SUBS=window.SUBS_DATA;
const LON=-6.33,LAT=49.93;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
const DAY={sky:[.84,.88,.94],gnd:[.5,.52,.5],sunC:[.92,.86,.74],sunD:[-.4,.8,.45],fog:[.82,.88,.95],fogD:.0025,skyTop:[.3,.54,.9],clouds:.5,toon:.15};
const D=o=>Object.assign({},DAY,o);
const IN=o=>Object.assign({noSky:1,sky:[.92,.86,.76],gnd:[.5,.42,.34],sunC:[.74,.68,.58],sunD:[-.3,.85,.4],fog:[.5,.44,.38],fogD:.01,plC:[1,.9,.72],plR:12,toon:.12},o);
const STORM={sky:[.5,.56,.68],gnd:[.3,.32,.36],sunC:[.62,.66,.78],sunD:[.3,.7,.5],fog:[.34,.4,.5],fogD:.012,skyTop:[.12,.16,.28],clouds:1,cloudC:[.55,.58,.66],toon:.15};
const NIGHT={sky:[.5,.55,.7],gnd:[.3,.3,.36],sunC:[.6,.64,.8],sunD:[-.3,.7,.5],fog:[.1,.13,.22],fogD:.004,skyTop:[.05,.08,.18],clouds:.2,cloudC:[.4,.45,.6],toon:.15};
const SPACE={bg:[.04,.07,.13],fog:[.04,.07,.13],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.6,.58,.54],sunD:[.6,.4,.7],ink:.8,inkFar:50};
const SK=SKINS;
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
// ---------- warship: brig hull dressed as a 1700s navy ship ----------
function warship(P,o){o=o||{};brig(P,Object.assign({hull:[.2,.16,.12],bottom:[.55,.42,.3]},o));const S=HS,L=22,B=6.2;
 for(const sd of[-1,1])for(let i=0;i<9;i++){const z=-L/2+3.2+i*2.0,u=z/L+.5;const w=Math.max(S.bw(u),.05)*B/2;const y=S.top(u)-.95;
  draw(BOX,{P,p:[sd*(w+.03),y,z],s:[.06,.55,.6],c:[.08,.06,.05],noInk:1});draw(BOX,{P,p:[sd*(w+.02),y+.45,z],s:[.05,.12,1.9],c:[.85,.65,.25],noInk:1});}
 draw(SPH,{P,p:[0,S.top(0)+.9,-L/2-.1],s:[.25,.35,.25],c:[1,.85,.45],u:o.lamp?1:0,noShadow:1});
 draw(BOX,{P,p:[0,S.top(0)+1.6+18,-L/2+4],s:[.06,1.2,2.0],c:[.85,.2,.2],noInk:1});}
function sea(c){draw(BOX,{p:[0,-.5,0],s:[1400,1,1400],c:c||[.12,.36,.55],g:.6,pat:5,patS:.35});}
function rocks(cx0,cz0,n,seed,k){const r=rnd(seed);for(let i=0;i<n;i++){const x=cx0+(r()-.5)*14,z=cz0+(r()-.5)*8;rock(xf([x,-.6,z],[0,r()*6,0]),(k||1)*(1.2+r()*2.2),[.42,.4,.38],i+seed);}}
function foam(t,cx0,cz0,n){for(let i=0;i<n;i++){const ph=(t*.6+i*.37)%1;draw(SPH,{p:[cx0+Math.sin(i*2.7)*6,-.2+ph*.6,cz0+Math.cos(i*1.9)*3.5],s:[.9*(1-ph)+.2,.3,.9*(1-ph)+.2],c:[.95,.97,1],u:1,a:.7*(1-ph),noInk:1,noShadow:1});}}
function rain(t,c,R){for(let i=0;i<70;i++){const ph=(t*1.6+i*.137)%1;const p=[c[0]+Math.sin(i*2.3)*R,c[1]+(1-ph)*R*1.2,c[2]+Math.cos(i*1.7)*R];draw(CYL,{p,r:[.25,0,.1],s:[.008,.5,.008],c:[.85,.9,1],u:1,a:.6,noInk:1,noShadow:1,id:0});}}
function lighthouse(P,on){draw(FR,{P,p:[0,0,0],s:[1.6,9,1.6],c:[.92,.9,.86],pat:6,patS:2});draw(CYL,{P,p:[0,9,0],s:[1.3,.3,1.3],c:[.2,.2,.22]});draw(CYL,{P,p:[0,9.3,0],s:[.9,1.4,.9],c:on?[1,.92,.6]:[.7,.8,.85],u:on?1:0,g:.8});draw(CONE,{P,p:[0,10.7,0],s:[1.1,1,1.1],c:[.2,.2,.22]});}
// people of the 1700s
function sailor(P,i,o){return person(P,Object.assign({coat:[[.16,.2,.36],[.75,.72,.66],[.3,.3,.34],[.5,.36,.24]][i%4],jacket:i%2==0,pants:[.85,.82,.74],shirt:[.95,.94,.9],hat:['naval','cap','none','cap'][i%4],hatc:[.12,.12,.16],hair:HAIRS[i%3],moustache:i%3==1,skin:SK[i%4==3?1:0],seed:20+i},o||{}));}
function gent(P,i,o){return person(P,Object.assign({coat:[[.42,.18,.16],[.18,.22,.36],[.3,.28,.22],[.2,.3,.24]][i%4],longcoat:1,pants:[.25,.22,.2],shirt:[.97,.96,.94],tie:[.97,.96,.94],hair:HAIRS[3],hat:'none',seed:50+i},o||{}));}
function harrison(P,o){return person(P,Object.assign({coat:[.36,.26,.18],longcoat:1,pants:[.3,.24,.18],shirt:[.96,.95,.92],tie:[.96,.95,.92],hair:[.82,.8,.76],hat:'none',skin:SK[0],seed:93},o||{}));}
// ---------- clock faces & globe ----------
function clockCanvas(){return mkCanvas(512,512,()=>{});}
const CK=[clockCanvas(),clockCanvas(),clockCanvas()];
function drawClock(c,h,m,label,col){const g=c.getContext('2d');g.clearRect(0,0,512,512);g.fillStyle=col||'#f4ecd8';g.beginPath();g.arc(256,256,240,0,6.283);g.fill();g.strokeStyle='#2a2118';g.lineWidth=10;g.stroke();
 g.fillStyle='#2a2118';g.font='700 46px Cinzel';g.textAlign='center';g.textBaseline='middle';const R=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];
 for(let i=0;i<12;i++){const a=i/12*6.283;g.fillText(R[i],256+Math.sin(a)*190,256-Math.cos(a)*190);}
 for(let i=0;i<60;i++){const a=i/60*6.283;g.lineWidth=i%5?2:5;g.beginPath();g.moveTo(256+Math.sin(a)*222,256-Math.cos(a)*222);g.lineTo(256+Math.sin(a)*(i%5?212:204),256-Math.cos(a)*(i%5?212:204));g.stroke();}
 if(label){g.font='800 34px Montserrat';g.fillStyle='#9a6a12';g.fillText(label,256,340);}
 const ha=(h%12+m/60)/12*6.283,ma=m/60*6.283;g.lineCap='round';g.strokeStyle='#1b1712';g.lineWidth=14;g.beginPath();g.moveTo(256,256);g.lineTo(256+Math.sin(ha)*110,256-Math.cos(ha)*110);g.stroke();
 g.lineWidth=8;g.beginPath();g.moveTo(256,256);g.lineTo(256+Math.sin(ma)*170,256-Math.cos(ma)*170);g.stroke();g.fillStyle='#b8862a';g.beginPath();g.arc(256,256,16,0,6.283);g.fill();}
function clockQuad(P,ci,key,s,h,m,label,col,o){drawClock(CK[ci],h,m,label,col);dynTex(key,CK[ci]);draw(QUAD,Object.assign({P,p:[0,0,0],s:[s,s,1],c:[1,1,1],tex:3,u:1,noShadow:1},o||{}));}
function ring(G,pts,r,c,o){for(let i=0;i<pts.length-1;i++)lineC(G,pts[i],pts[i+1],r,c,Object.assign({u:1,noInk:1},o||{}));}
function latPts(la,n){const out=[];const y=Math.sin(la),R=Math.cos(la);for(let i=0;i<=n;i++){const a=i/n*6.283;out.push([Math.cos(a)*R*1.005,y*1.005,Math.sin(a)*R*1.005]);}return out;}
function lonPts(lo,n,a0,a1){const out=[];a0=a0===undefined?-Math.PI/2:a0;a1=a1===undefined?Math.PI/2:a1;for(let i=0;i<=n;i++){const la=lerp(a0,a1,i/n);out.push([-Math.cos(la)*Math.cos(lo)*1.006,Math.sin(la)*1.006,Math.cos(la)*Math.sin(lo)*1.006]);}return out;}
// earth frame: G local y = earth axis; (lon,lat) faces +z when yaw=(90-lon)deg, tilt=lat
function earth(P,yaw,tilt){useTex('land',LANDTEX);const G=cxf(cxf(P,xf([0,0,0],[tilt,0,0])),xf([0,0,0],[0,yaw,0]));draw(SPH,{P:G,s:[1,1,1],c:[1,1,1],tex:2});draw(SPH,{P,s:[1.06,1.06,1.06],c:[.6,.85,1],a:.15,u:1,noInk:1});return G;}
function gpos(lo,la){lo*=Math.PI/180;la*=Math.PI/180;return[-Math.cos(la)*Math.cos(lo),Math.sin(la),Math.cos(la)*Math.sin(lo)];}
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.3)*1.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R+10,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
// ---------- Harrison's timekeepers ----------
function gearW(P,p,r,a,c){draw(CYL,{P,p,r:[Math.PI/2,0,a],s:[r,.02,r],c:c||[.86,.66,.26],g:.85});for(let i=0;i<8;i++){const b=a+i*.785;draw(BOX,{P,p:[p[0]+Math.cos(b)*r*.55,p[1]+Math.sin(b)*r*.55,p[2]+.012],r:[0,0,b],s:[r*.9,.02,.01],c:[.6,.44,.16],noInk:1});}}
function H1(P,t,g){const B=[.86,.66,.26];draw(BOX,{P,p:[0,.02,0],s:[.9,.04,.6],c:[.4,.28,.16],pat:2});for(const[x,z]of[[-.4,-.25],[.4,-.25],[-.4,.25],[.4,.25]])draw(CYL,{P,p:[x,0,z],s:[.02,.75,.02],c:B,g:.9,gold:g});
 draw(BOX,{P,p:[0,.75,0],s:[.85,.03,.55],c:B,g:.9,gold:g});const a=Math.sin(t*5)*.6;for(const sd of[-1,1]){const A=cxf(P,xf([sd*.2,.62,0],[0,sd*a,0]));lineC(A,[-.3,0,0],[.3,0,0],.012,B,{g:.9,gold:g});for(const e of[-1,1])draw(SPH,{P:A,p:[e*.3,0,0],s:[.07,.07,.07],c:B,g:.9,gold:g});}
 gearW(P,[-.15,.35,.26],.12,t,B);gearW(P,[.12,.4,.26],.09,-t*1.3,B);draw(CYL,{P,p:[0,.45,.27],r:[Math.PI/2,0,0],s:[.1,.01,.1],c:[.95,.93,.86]});}
function H3(P,t,g){const B=[.86,.66,.26];draw(BOX,{P,p:[0,.02,0],s:[.5,.04,.36],c:B,g:.9,gold:g});draw(BOX,{P,p:[0,.62,0],s:[.5,.04,.36],c:B,g:.9,gold:g});for(const[x,z]of[[-.23,-.16],[.23,-.16],[-.23,.16],[.23,.16]])draw(CYL,{P,p:[x,0,z],s:[.015,.62,.015],c:B,g:.9,gold:g});
 for(const sd of[-1,1]){const W=cxf(P,xf([sd*.11,.38,0],[0,0,Math.sin(t*4)*.8*sd]));draw(CYL,{P:W,r:[Math.PI/2,0,0],s:[.1,.012,.1],c:B,g:.9,gold:g});for(let i=0;i<4;i++)lineC(W,[0,0,0],[Math.cos(i*1.57)*.1,Math.sin(i*1.57)*.1,0],.006,[.6,.44,.16],{g:.9});}
 gearW(P,[0,.16,.17],.07,t*2,B);draw(CYL,{P,p:[0,.5,.17],r:[Math.PI/2,0,0],s:[.07,.01,.07],c:[.95,.93,.86]});}
function H4(P,t,o){o=o||{};const g=o.gold||0;const k=o.k||1;draw(CYL,{P,r:[Math.PI/2,0,0],p:[0,0,-.012*k],s:[.066*k,.024*k,.066*k],c:[.86,.86,.88],g:1,gold:g});draw(CYL,{P,r:[Math.PI/2,0,0],p:[0,0,.012*k],s:[.06*k,.004*k,.06*k],c:[.75,.75,.78],g:1,gold:g});
 draw(CYL,{P,p:[0,.064*k,0],s:[.008*k,.014*k,.008*k],c:[.8,.8,.82],g:1,gold:g});draw(SPH,{P,p:[0,.082*k,0],s:[.012*k,.009*k,.012*k],c:[.8,.8,.82],g:1,gold:g});
 for(let i=0;i<10;i++){const a=i/10*Math.PI;lineC(P,[Math.cos(a)*.025*k,.09*k+Math.sin(a)*.02*k,0],[Math.cos(a+.314)*.025*k,.09*k+Math.sin(a+.314)*.02*k,0],.0025*k,[.8,.8,.82],{g:1,noInk:1});}
 const s=t*(o.spd||1);clockQuad(cxf(P,xf([0,0,.0165*k])),o.ci||0,'h4face'+(o.ci||0),.106*k,o.h===undefined?10:o.h,o.m===undefined?(s*60)%60:o.m,'',o.face||'#f6f2e6');}
// ---------- scenes ----------
function sGlobe(t){const k=ease(ss(0,2.2,t));env({...SPACE,eye:[0,0,lerp(5.4,2.9,k)],tgt:[0,0,0],fov:40});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.2,ss(1,1.6,t));stars(80,40);}
// 1. stormy night: the fleet heads for the rocks
function sStorm(t){const k=ease(ss(0,3.6,t));const E=[lerp(-62,-50,k),lerp(14,11,k),lerp(-46,-30,k)],TG=[0,5,lerp(10,22,k)];env({...STORM,eye:E,tgt:TG,fov:46,shadow:{c:[0,0,12],r:30}});sea([.1,.26,.36]);
 const z=lerp(0,8,t/3.6);warship({...seaP([0,0,z],0,t*1.3,2.2)},{flap:.35,set:[1,1,0,0,0],lamp:1});warship({...seaP([14,0,z-16],.1,t*1.3+1,2.2)},{flap:.35,set:[1,1,0,0,0],lamp:1});warship({...seaP([-14,0,z-30],.05,t*1.3+2,2.2)},{flap:.35,set:[1,1,0,0,0],lamp:1});
 rocks(6,44,9,3,1.3);foam(t,6,42,10);rain(t,E,6);
 lighthouse(xf([16,1,58]),1);rock(xf([16,-1,58]),5,[.45,.42,.4],9);}
// 2. wrecked on the rocks off Scilly, counter of sailors lost
function sWreck(t){const k=ease(ss(0,4.2,t));const E=[lerp(30,22,k),lerp(9,11,k),lerp(-6,-14,k)],TG=[0,3,10];env({...STORM,eye:E,tgt:TG,fov:46,desat:.35,shadow:{c:[0,0,10],r:30}});sea([.1,.26,.36]);
 const tilt=.35;warship(cxf(xf([2,-1.4,10],[0,.5,tilt]),xf([0,0,0])),{set:[0,0,0,0,0],torn:1,flap:.4});warship(cxf(xf([-14,-1.6,22],[0,-.3,-.3]),xf([0,0,0])),{set:[1,0,0,0,0],torn:1,flap:.4});
 rocks(4,8,10,7,1.2);rocks(-12,20,6,11,1.1);foam(t,4,8,10);foam(t,-12,20,7);rain(t,E,7);
 if(t>.4)camPlaque(E,TG,4.5,0,.35,.3,Math.round(1400*ease(ss(.5,3.6,t))),4,'SAILORS LOST');}
// 3. the captain's chart: where are we?
function cabin(t,roll){const R=xf([0,0,0],[0,0,roll||0]);draw(BOX,{P:R,p:[0,-.5,0],s:[12,1,12],c:[.5,.36,.22],pat:2,patS:1.3});draw(BOX,{P:R,p:[0,2,-2.4],s:[10,4,.2],c:[.55,.4,.26],pat:2,patS:1.2});draw(BOX,{P:R,p:[-3,2,0],s:[.2,4,10],c:[.55,.4,.26],pat:2,patS:1.2});
 for(let i=0;i<3;i++){draw(BOX,{P:R,p:[-1.5+i*1.5,2.2,-2.28],s:[.9,.7,.06],c:[.5,.6,.75],u:1,noInk:1});draw(BOX,{P:R,p:[-1.5+i*1.5,2.2,-2.25],s:[1.0,.8,.04],c:[.35,.24,.14]});}
 for(let i=0;i<5;i++)draw(BOX,{P:R,p:[-2+i,3.4,0],s:[.2,.2,10],c:[.35,.24,.14]});return R;}
const CHART=mkCanvas(700,500,(g,w,h)=>{g.fillStyle='#e9dcb8';g.fillRect(0,0,w,h);g.strokeStyle='rgba(90,74,42,.35)';g.lineWidth=2;for(let i=0;i<12;i++){g.beginPath();g.moveTo(i*60,0);g.lineTo(i*60,h);g.stroke();}for(let i=0;i<9;i++){g.beginPath();g.moveTo(0,i*60);g.lineTo(w,i*60);g.stroke();}
 g.fillStyle='#c9b98a';g.strokeStyle='#5a4a2a';g.lineWidth=4;g.beginPath();g.moveTo(420,0);g.bezierCurveTo(470,120,560,160,700,180);g.lineTo(700,0);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(560,330);g.bezierCurveTo(600,300,650,320,640,360);g.bezierCurveTo(620,390,570,380,560,330);g.fill();g.stroke();
 g.strokeStyle='#2a2118';g.setLineDash([12,10]);g.lineWidth=4;g.beginPath();g.moveTo(60,420);g.lineTo(380,250);g.stroke();g.setLineDash([]);
 g.font='700 30px Cinzel';g.fillStyle='#2a2118';g.fillText('?',395,240);g.fillText('?',300,330);g.fillText('?',470,300);g.strokeStyle='#8a6a3a';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);});
function sChart(t){const rl=Math.sin(t*1.4)*.05;const k=ease(ss(0,2.85,t));const E=[lerp(1.6,1.1,k),lerp(2.3,2.1,k),lerp(2.2,1.6,k)],TG=[0,.95,-.2];env(IN({eye:E,tgt:TG,fov:44,plP:[.2,2.2,.4],plR:6,shadow:{c:[0,0,0],r:3}}));const R=cabin(t,rl);
 draw(BOX,{P:R,p:[0,.8,-.2],s:[1.6,.06,1.0],c:[.42,.28,.16],pat:2,patS:2});for(const[x,z]of[[-.7,-.6],[.7,-.6],[-.7,.2],[.7,.2]])draw(BOX,{P:R,p:[x,.4,z],s:[.08,.8,.08],c:[.36,.24,.14]});
 useTex('chart',CHART);draw(QUAD,{P:R,p:[0,.835,-.2],r:[-Math.PI/2,0,0],s:[1.3,.93,1],c:[1,1,1],tex:3,u:1});
 const LP=cxf(R,xf([.5,2.6,-.2],[0,0,-rl*3]));lineC(LP,[0,0,0],[0,-.6,0],.006,[.2,.2,.2]);draw(BOX,{P:LP,p:[0,-.72,0],s:[.18,.24,.18],c:[.3,.3,.32],g:.6});draw(SPH,{P:LP,p:[0,-.72,0],s:[.07,.09,.07],c:[1,.85,.45],u:1,noShadow:1});
 sailor(cxf(R,xf([-.2,0,-.95])),0,{coat:[.16,.2,.36],longcoat:1,hat:'none',hair:[.8,.78,.74],moustache:0,armR:[-1.0,0,.3],elbowR:1.0,armL:[-1.0,0,-.3],elbowL:1.0,lean:.2,head:[.5,0,0],worry:1});
 sailor(cxf(R,xf([.85,0,-.7],[0,-.7,0])),2,{head:[.3,0,0],worry:1});}
// 4. latitude: measure the sun at noon
function deckSet(t,o){o=o||{};const rl=Math.sin(t*.9)*.03;const R=xf([0,0,0],[rl*.4,0,rl]);sea();
 draw(BOX,{P:R,p:[0,1.2,0],s:[6.4,1.6,16],c:[.2,.16,.12],g:.3});draw(BOX,{P:R,p:[0,2.02,0],s:[6,.06,15.8],c:[.66,.52,.36],pat:2,patS:1.4});
 for(const sd of[-1,1]){draw(BOX,{P:R,p:[sd*3.05,2.5,0],s:[.18,1,16],c:[.3,.2,.12],pat:2,patS:2});draw(BOX,{P:R,p:[sd*3.05,3.03,0],s:[.3,.08,16],c:[.62,.46,.26]});
  for(let i=0;i<3;i++){const C=cxf(R,xf([sd*2.6,2.05,-4+i*4],[0,sd*Math.PI/2,0]));draw(CYL,{P:C,p:[0,.35,0],r:[Math.PI/2,0,0],s:[.16,1.3,.16],c:[.12,.12,.13],g:.5});for(const w of[-1,1])draw(CYL,{P:C,p:[w*.25,.15,.2],r:[0,0,Math.PI/2],s:[.15,.06,.15],c:[.4,.26,.14]});draw(BOX,{P:C,p:[0,.18,.25],s:[.5,.2,.8],c:[.4,.26,.14]});}}
 draw(CYL,{P:R,p:[0,2,-3.2],s:[.28,16,.28],c:[.58,.44,.28]});draw(CYL,{P:R,p:[-4,9,-3.2],r:[0,0,-Math.PI/2],s:[.14,8,.14],c:[.5,.38,.24]});if(!o.noSail)draw(BOX,{P:R,p:[0,7,-3.0],s:[7.4,4.6,.08],c:[.95,.92,.82],pat:2,patS:8});
 for(const sd of[-1,1])for(let i=0;i<5;i++)lineC(R,[sd*3,3,-5+i*.5],[sd*.3,12,-3.2],.02,[.15,.12,.1]);for(let i=0;i<3;i++)barrel(cxf(R,xf([2.2,2.05,3+i*.6])));return R;}
function sSun(t){const k=ease(ss(0,2.2,t));const E=[lerp(1.9,1.4,k),lerp(3.0,2.9,k),lerp(2.9,2.3,k)],TG=[-.35,lerp(3.9,4.2,k),-.3];env(D({eye:E,tgt:TG,fov:46,sunD:[-.45,.75,-.5],shadow:{c:[0,2,0],r:6}}));const R=deckSet(t,{noSail:1});
 const P=cxf(R,xf([-.2,2.05,.4],[0,Math.PI+.5,0]));sailor(P,0,{coat:[.16,.2,.36],longcoat:1,hat:'none',hair:[.8,.78,.74],armR:[-2.3,0,.15],elbowR:.4,armL:[-2.1,0,-.1],elbowL:.6,head:[-.55,0,0]});
 const Q=cxf(P,xf([0,1.95,.38],[-.9,0,0]));lineC(Q,[0,0,0],[0,.55,0],.014,[.4,.28,.16],{noInk:0,gold:.7});draw(BOX,{P:Q,p:[0,.28,.06],s:[.34,.025,.025],c:[.4,.28,.16],gold:.7});draw(CYL,{P:Q,p:[0,.5,0],r:[Math.PI/2,0,0],s:[.12,.01,.12],c:[.85,.66,.26],g:.9,gold:.7});
 draw(SPH,{p:[-3.2,8.6,-3.6],s:[.6,.6,.6],c:[1,.95,.7],u:1,noShadow:1});}
function onDk(SP,x,z,yaw){return cxf(SP,xf([x,HS.deckY(z/22+.5),z],[0,yaw||0,0]));}
function sLat(t){const k=ease(ss(0,1.8,t));env({...SPACE,eye:[0,lerp(.4,.6,k),lerp(3.4,3.0,k)],tgt:[0,.1,0],fov:40});const G=earth(xf([0,0,0]),Math.PI/2+.3-t*.1,.35);
 for(let i=0;i<7;i++){const la=(-60+i*20)*Math.PI/180;const a=ss(i*.15,i*.15+.4,t);if(a<=0)continue;ring(G,latPts(la,64),.006,[1,.75,.25],{gold:1});}
 draw(SPH,{p:[3,3,-3],s:[.4,.4,.4],c:[1,.95,.7],u:1,noShadow:1});stars(60,40);}
// 5. longitude: east or west? needs a clock
function sLon(t){const k=ease(ss(0,3.8,t));env({...SPACE,eye:[lerp(.3,-.2,k),.35,lerp(3.2,3.6,k)],tgt:[lerp(0,.25,k),.1,0],fov:40});const G=earth(xf([0,0,0]),Math.PI/2+.3+t*.15,.35);
 for(let i=0;i<12;i++){const lo=i*30*Math.PI/180;const a=ss(i*.08,i*.08+.4,t);if(a<=0)continue;ring(G,lonPts(lo,40),.006,[1,.75,.25],{gold:1});}
 if(t>1.6){const a=ease(ss(1.6,2.4,t));const P=xf([lerp(1.2,.5,a),lerp(-.2,.08,a),1.2],[0,-.3,0]);clockQuad(P,0,'lonclk',.5*a+.01,10,(t*40)%60,'',null,{gold:.6});draw(CYL,{P,p:[0,0,-.08],r:[Math.PI/2,0,0],s:[.28*a+.01,.05,.28*a+.01],c:[.8,.62,.25],g:.9,gold:.6});}
 stars(60,40);}
// 6. the Earth turns 15 degrees every hour
function sTurn(t){const k=ease(ss(0,3,t));env({...SPACE,eye:[0,lerp(2.6,2.2,k),lerp(2.2,2.4,k)],tgt:[0,0,0],fov:42});const yaw=t*.35;const G=earth(xf([0,0,0]),yaw,0);
 for(let i=0;i<24;i++){const lo=i*15*Math.PI/180;ring(G,lonPts(lo,24,0,Math.PI/2),.004,i==0||i==1?[1,.75,.25]:[1,1,1],{gold:i<2?1:0,a:i<2?1:.6});}
 const W=[];for(let i=0;i<=8;i++){const lo=i/8*15*Math.PI/180;W.push(lo);}const wa=ss(.3,1.0,t);
 if(wa>0)for(let j=1;j<5;j++){const la=j*18*Math.PI/180;ring(G,W.map(lo=>[-Math.cos(la)*Math.cos(lo)*1.01,Math.sin(la)*1.01,Math.cos(la)*Math.sin(lo)*1.01]),.008,[1,.75,.25],{gold:1});}
 draw(SPH,{p:[4,1,-2],s:[.4,.4,.4],c:[1,.95,.7],u:1,noShadow:1});stars(60,40);}
// 7. local noon on deck vs London time: two clocks
function sNoon(t){const k=ease(ss(0,3.3,t));const E=[lerp(.6,.25,k),lerp(3.5,3.3,k),lerp(3.2,2.3,k)],TG=[0,3.0,-.2];env(D({eye:E,tgt:TG,fov:46,sunD:[0,1,-.1],shadow:{c:[0,2,0],r:5}}));const R=deckSet(t);
 draw(BOX,{P:R,p:[0,2.5,-.4],s:[1.6,.9,.6],c:[.42,.28,.16],pat:2,patS:2});
 sailor(cxf(R,xf([-1.2,2.05,-.6],[0,.5,0])),1,{head:[-.5,0,0],armR:[-2.6,0,.2],elbowR:.3});
 const a=ease(ss(.4,1.1,t));if(a>0){const C1=cxf(R,xf([-.4,3.3,-.15]));const C2=cxf(R,xf([.42,3.3,-.15]));for(const C of[C1,C2])draw(CYL,{P:C,p:[0,0,-.1],r:[Math.PI/2,0,0],s:[.36*a+.01,.06,.36*a+.01],c:[.45,.3,.18]});
  clockQuad(C1,0,'ck1',.64*a+.01,12,0,'SHIP',null);clockQuad(C2,1,'ck2',.64*a+.01,lerp(12,15,ss(1.4,2.6,t)),0,'LONDON',null,{gold:ss(2.2,2.8,t)*.8});}
 draw(SPH,{p:[0,40,-10],s:[2.4,2.4,2.4],c:[1,.95,.7],u:1,noShadow:1});}
function sDiff(t){const k=ease(ss(0,3.4,t));env({...SPACE,eye:[lerp(-.6,-.2,k),lerp(1.6,1.8,k),lerp(3.6,3.3,k)],tgt:[-.15,.55,0],fov:40});const G=earth(xf([0,0,0]),Math.PI/2+.35,.6);
 ring(G,lonPts(0,40,0,Math.PI/2),.012,[1,.75,.25],{gold:1});ring(G,lonPts(-45*ss(.4,1.8,t)*Math.PI/180,40,0,Math.PI/2),.012,[1,1,1]);
 const n=Math.max(2,Math.round(16*ss(.4,1.8,t)));const arc=[];for(let i=0;i<=n;i++){const lo=-45*ss(.4,1.8,t)*Math.PI/180*i/n;const la=51.5*Math.PI/180;arc.push([-Math.cos(la)*Math.cos(lo)*1.03,Math.sin(la)*1.03,Math.cos(la)*Math.sin(lo)*1.03]);}ring(G,arc,.016,[1,.75,.25],{gold:1});
 const LP=gpos(0,51.5);draw(SPH,{P:G,p:LP.map(v=>v*1.02),s:[.04,.04,.04],c:[1,.75,.25],u:1,gold:1});const s2=gpos(-45*ss(.4,1.8,t),51.5);draw(CONE,{P:G,p:s2.map(v=>v*1.02),s:[.03,.08,.03],c:[.95,.95,.95],u:1});
 stars(60,40);}
// 8. rolling ship ruins the pendulum clock
function sRoll(t){const rl=Math.sin(t*2.2)*.16;const k=ease(ss(0,3.1,t));const E=[lerp(1.8,1.2,k),lerp(1.8,1.7,k),lerp(2.4,1.7,k)],TG=[-.6,1.6,-2.0];env(IN({eye:E,tgt:TG,fov:46,plP:[0,2.6,.5],plR:7,shadow:{c:[0,0,-1],r:4}}));const R=cabin(t,rl);
 const CP=cxf(R,xf([-.6,0,-2.1]));const WC=[.38,.24,.14];draw(BOX,{P:CP,p:[0,1.1,-.13],s:[.55,2.2,.04],c:mix3(WC,[0,0,0],.3)});for(const sd of[-1,1])draw(BOX,{P:CP,p:[sd*.255,1.1,0],s:[.04,2.2,.3],c:WC,pat:2,patS:3});draw(BOX,{P:CP,p:[0,1.85,.13],s:[.55,.7,.04],c:WC,pat:2,patS:3});draw(BOX,{P:CP,p:[0,.2,.13],s:[.55,.4,.04],c:WC,pat:2,patS:3});draw(BOX,{P:CP,p:[0,2.22,0],s:[.6,.06,.34],c:WC});draw(BOX,{P:CP,p:[0,.95,.14],s:[.47,1.1,.01],c:[.85,.9,1],a:.12,u:1,noInk:1,noShadow:1});
 const stop=t>2.0;const pa=stop?.22:clamp(Math.sin(t*6)*.12-rl*1.4,-.28,.28);const PP=cxf(CP,xf([0,1.55,0],[0,0,pa]));lineC(PP,[0,0,0],[0,-.85,0],.008,[.85,.66,.26],{g:.9});draw(CYL,{P:PP,p:[0,-.9,0],r:[Math.PI/2,0,0],s:[.1,.02,.1],c:[.86,.66,.26],g:.9});
 clockQuad(cxf(CP,xf([0,1.85,.16])),0,'rollclk',.42,4,stop?17:(t*90)%60,'',stop?'#d8d0bc':null,{gold:0});
 sailor(cxf(R,xf([.6,0,-1.2],[0,-.6,0])),3,{armR:[-1.0,0,.4],elbowR:.4,head:[0,-.5,0],worry:1});}
// 9. 1714: Parliament offers the prize
const SCROLL=mkCanvas(512,700,(g,w,h)=>{g.fillStyle='#efe3c8';g.fillRect(0,0,w,h);g.strokeStyle='#8a6a3a';g.lineWidth=8;g.strokeRect(16,16,w-32,h-32);g.fillStyle='#2a2118';g.textAlign='center';g.font='700 52px Cinzel';g.fillText('LONGITUDE',256,110);g.fillText('ACT',256,170);
 g.font='700 64px Cinzel';g.fillStyle='#9a6a12';g.fillText('1714',256,260);g.fillStyle='#2a2118';g.font='700 36px Montserrat';g.fillText('A REWARD FOR',256,350);g.fillText('FINDING LONGITUDE',256,396);g.fillText('AT SEA',256,442);
 g.strokeStyle='rgba(42,33,24,.4)';g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.moveTo(70,500+i*36);g.lineTo(440,500+i*36);g.stroke();}g.fillStyle='#b8862a';g.beginPath();g.arc(390,630,40,0,6.283);g.fill();});
function hall(){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.6,.55,.5],pat:6,patS:1.5});draw(BOX,{p:[0,4,-5],s:[20,9,.3],c:[.75,.66,.5],pat:2,patS:.9});for(let i=0;i<6;i++){draw(CYL,{p:[-6+i*2.4,0,-4.2],s:[.35,7,.35],c:[.92,.9,.84],pat:6});draw(BOX,{p:[-6+i*2.4,7,-4.2],s:[.9,.3,.9],c:[.9,.88,.82]});}
 for(let r=0;r<3;r++)draw(BOX,{p:[0,.3+r*.4,-3.0+r*.7],s:[14,.4,.6],c:[.3,.42,.3],pat:2,patS:2});}
function sPrize(t){const k=ease(ss(0,3.2,t));const E=[lerp(-1.6,-.6,k),lerp(2.2,2.0,k),lerp(5.6,4.4,k)],TG=[0,1.9,0];env(IN({eye:E,tgt:TG,fov:44,plP:[0,4,2],plR:12,shadow:{c:[0,0,0],r:6}}));hall();
 for(let i=0;i<8;i++){const r=Math.floor(i/4);gent(xf([-2.8+(i%4)*1.9,.4+r*.4,-2.7+r*.7]),i,{sit:1,head:[-.1,0,0]});}
 const u=ease(ss(.2,1.2,t));const up=ease(ss(1.5,2.1,t))*3;useTex('scroll',SCROLL);draw(QUAD,{p:[0,lerp(2.9,2.35,u)+up,.6],s:[.9,1.23*u+.01,1],c:[1,1,1],tex:3,u:1,gold:.5,noShadow:1});for(const sd of[-1,1])draw(CYL,{p:[0,lerp(2.9,2.35,u)+up+sd*(.62*u),.62],r:[0,0,Math.PI/2],s:[.05,.5,.05],c:[.5,.34,.18]});
 if(t>1.6)camPlaque(E,TG,3.0,0,.05,.3*ease(ss(1.6,2.0,t))+.01,Math.round(20000*ease(ss(1.9,2.75,t))),5,'POUNDS PRIZE');}
// 10. astronomers expect to win (night observatory)
function sStars(t){const k=ease(ss(0,2.1,t));const E=[lerp(4,3.2,k),lerp(1.6,1.8,k),lerp(4,3.0,k)],TG=[0,1.6,0];env({...NIGHT,eye:E,tgt:TG,fov:46,plP:[1,3,2.5],plC:[1,.88,.65],plR:11,shadow:{c:[0,0,0],r:5}});
 draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.55,.5,.46],pat:6,patS:1.5});for(let i=0;i<9;i++)draw(BOX,{p:[-4+i,.5,-3],s:[.18,1,.18],c:[.7,.66,.6]});draw(BOX,{p:[0,1.05,-3],s:[9,.12,.25],c:[.7,.66,.6]});
 const TP=xf([0,0,-.5]);for(let i=0;i<3;i++){const a=i*2.09;lineC(TP,[Math.sin(a)*.5,0,Math.cos(a)*.5],[0,1.3,0],.025,[.4,.28,.16]);}const T2=cxf(TP,xf([0,1.35,0],[-.75,.3,0]));draw(CYL,{P:T2,p:[0,-.6,0],s:[.09,1.9,.09],c:[.86,.66,.26],g:.9,gold:.5});draw(CYL,{P:T2,p:[0,1.3,0],s:[.12,.08,.12],c:[.3,.25,.2]});
 gent(xf([-.5,0,-1.1],[0,.6,0]),1,{armR:[-1.6,0,.2],elbowR:.8,head:[-.5,.3,0]});gent(xf([.9,0,.2],[0,-.8,0]),2,{armR:[-2.6,0,.2],elbowR:.2,head:[-.6,0,0]});gent(xf([-1.3,0,.5],[0,.9,0]),3,{head:[-.4,0,0]});
 draw(SPH,{p:[-10,22,-26],s:[1.6,1.6,1.6],c:[.96,.95,.86],u:1,noShadow:1});stars(140,60);}
// 11. museum plinth: John Harrison
function sPlinth(t){const a=.75-t*.25;const R=lerp(5.8,5.0,ease(ss(0,4.3,t)));const E=[Math.sin(a)*R,lerp(2.4,2.15,ss(0,4,t)),Math.cos(a)*R],TG=[0,1.85,0];
 env(IN({eye:E,tgt:TG,fov:40,sky:[.9,.86,.8],plP:[0,4.5,2.5],plC:[1,.92,.78],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));
 draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.5,.38,.26],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:[.2,.26,.36],pat:6});for(const x of[-2.6,2.6]){draw(BOX,{p:[x,2.6,-5.8],s:[1.4,1.1,.06],c:[.78,.58,.22],g:.7});draw(BOX,{p:[x,2.6,-5.76],s:[1.2,.9,.04],c:[.5,.6,.7]});}
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 harrison(cxf(xf([0,1.08,0],[0,t*.25,0]),xf([0,0,0]),{gold:.55}),{hair:[.55,.42,.3]});}
// 12. workshop: H1, H3 ... and the small H4
function workshop(){draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.55,.4,.26],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.2],s:[14,5,.2],c:[.76,.66,.5],pat:2,patS:1.1});draw(BOX,{p:[-4,2.4,0],s:[.2,5,12],c:[.76,.66,.5],pat:2,patS:1.1});
 draw(BOX,{p:[0,.85,-1.2],s:[6,.08,1.1],c:[.5,.34,.2],pat:2,patS:2});draw(BOX,{p:[0,.42,-1.2],s:[5.9,.84,1.0],c:[.42,.28,.16],pat:2,patS:2});
 draw(BOX,{p:[0,2.2,-2.08],s:[5,.05,.3],c:[.4,.26,.15]});for(let i=0;i<8;i++)draw(BOX,{p:[-2.2+i*.6,2.0,-2.05],s:[.06,.4,.04],c:[.6,.6,.62],g:.7});
 draw(BOX,{p:[2.4,2.2,-2.08],s:[1.2,1.2,.05],c:[.95,.9,.76],u:1,noInk:1});draw(BOX,{p:[2.4,2.2,-2.06],s:[1.35,1.35,.03],c:[.35,.22,.12]});}
function sWork(t){const k=ease(ss(0,3.2,t));const E=[lerp(-1.3,1.6,k),lerp(1.95,1.5,k),lerp(1.6,.4,k)],TG=[lerp(-1.3,1.6,k),lerp(1.2,1.05,k),-1.2];env(IN({eye:E,tgt:TG,fov:44,plP:[0,2.6,.8],plR:9,shadow:{c:[0,0,-1],r:4},dof:[Math.hypot(...sub(E,TG)),1.4]}));workshop();
 H1(xf([-2.0,.89,-1.2]),t,0);H3(xf([-.6,.89,-1.2]),t,0);H3(xf([.4,.89,-1.2]),t+1,0);draw(SPH,{p:[1.6,.92,-1.15],s:[.22,.05,.22],c:[.16,.22,.5],g:.3});
 H4(cxf(xf([1.6,1.02,-1.15],[-.6,t*.3,0]),xf([0,0,0]),{gold:.8}),t,{k:1.3,gold:.8});}
// 13. the voyage to Jamaica
function sVoyage(t){const k=ease(ss(0,3.35,t));const E=[lerp(-28,-20,k),lerp(4,6,k),lerp(14,24,k)],TG=[0,7,lerp(0,6,k)];env(D({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,0],r:24}}));sea();
 const SP=seaP([0,0,t*2.2],.15,t,.6);warship(SP,{hull:[.18,.2,.3],set:[1,1,1,1,0],flap:.05,jibs:1,main:1});draw(SPH,{p:[-60,40,140],s:[6,6,6],c:[1,.95,.75],u:1,noShadow:1});
 const r=rnd(4);for(let i=0;i<5;i++){draw(SPH,{p:[-80+r()*160,-.4,60+r()*120],s:[3,.5,3],c:[.95,.97,1],u:1,a:.5,noInk:1});}}
// 14. five seconds off
function sFive(t){const k=ease(ss(0,2.5,t));const E=[lerp(.04,0,k),lerp(.07,.03,k),lerp(.46,.38,k)],TG=[0,.04,0];env(IN({eye:E,tgt:TG,fov:40,plP:[.3,.5,.6],plR:3,shadow:false,dof:[Math.hypot(...sub(E,TG)),.1]}));
 draw(BOX,{p:[0,0,-.05],s:[3,3,.02],c:[.16,.22,.5],g:.3});H4(xf([0,0,0]),t,{k:1,gold:.4,m:(5+t*1.5)%60,h:10});
 if(t>.25)camPlaque(E,TG,.3,0,.075,.02,Math.min(5,Math.floor(ss(.3,1.4,t)*5+.001)),2,'SECONDS OFF');}
// 15. the Board refuses to pay in full
function sBoard(t){const k=ease(ss(0,2.75,t));const E=[lerp(2.6,2.0,k),lerp(2.2,2.0,k),lerp(3.4,2.6,k)],TG=[-.2,1.3,-1.0];env(IN({eye:E,tgt:TG,fov:46,desat:.3,plP:[0,3,0],plR:9,shadow:{c:[0,0,-1],r:5}}));
 draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.45,.32,.2],pat:2,patS:1.4});draw(BOX,{p:[0,2.6,-3],s:[14,5.4,.2],c:[.5,.42,.32],pat:2,patS:1});draw(BOX,{p:[-4,2.6,0],s:[.2,5.4,12],c:[.5,.42,.32],pat:2,patS:1});
 for(const x of[-1.6,1.6]){draw(BOX,{p:[x,2.6,-2.88],s:[1.3,1.6,.05],c:[.78,.58,.22],g:.7});draw(BOX,{p:[x,2.6,-2.85],s:[1.1,1.4,.04],c:[.4,.35,.3]});}
 draw(BOX,{p:[0,.8,-1.8],s:[3.6,.08,.9],c:[.32,.2,.12],pat:2,patS:2});draw(BOX,{p:[0,.4,-1.8],s:[3.5,.8,.8],c:[.28,.18,.1],pat:2,patS:2});
 for(let i=0;i<4;i++)gent(xf([-1.2+i*.8,0,-2.45]),i,{sit:1,head:[0,Math.sin(t*3.2+i)*.35*ss(.4,.8,t),0],armR:[-1.1,0,.2],elbowR:1.1});
 harrison(cxf(xf([.2,0,-.3],[0,Math.PI,0]),xf([0,0,0]),{gold:.5}),{armR:[-1.2,0,.2],elbowR:.9,lean:.05});H4(xf([.32,1.15,-.62],[-.4,Math.PI,0]),t,{k:.9});}
// 16. finally paid in 1773
function sPaid(t){const k=ease(ss(0,3.9,t));const E=[lerp(-2.2,-1.4,k),lerp(1.9,1.75,k),lerp(2.6,1.9,k)],TG=[0,1.25,-.4];env(IN({eye:E,tgt:TG,fov:44,plP:[0,2.8,.6],plR:8,shadow:{c:[0,0,0],r:4}}));workshop();
 harrison(cxf(xf([-.45,0,-.3],[0,.9,0]),xf([0,0,0]),{gold:.5}),{lean:.12,armR:[-1.2,0,.2],elbowR:.6,armL:[-1.1,0,-.2],elbowL:.6,head:[.15,0,0]});
 gent(xf([.6,0,-.2],[0,-1.2,0]),1,{armR:[-1.2,0,-.2],elbowR:.5});const hp=ease(ss(.6,2.2,t));const BP=xf([lerp(.25,-.05,hp),1.05,-.25]);draw(SPH,{P:BP,s:[.16,.18,.16],c:[.55,.42,.26],g:.2,gold:.6});draw(CYL,{P:BP,p:[0,.15,0],s:[.06,.08,.06],c:[.5,.38,.22]});
 for(let i=0;i<12;i++)draw(CYL,{p:[-1+i*.04,.9+Math.floor(i/4)*.012,-1.0],s:[.04,.012,.04],c:[.95,.74,.25],g:.8,noInk:1});}
// 17. he died three years later: the empty chair
function sEmpty(t){const k=ease(ss(0,1.9,t));const E=[lerp(1.4,1.1,k),lerp(1.6,1.5,k),lerp(1.8,1.4,k)],TG=[-.2,.95,-.8];env(IN({eye:E,tgt:TG,fov:44,desat:.35,sky:[.85,.7,.55],sunC:[.75,.55,.38],plP:[.3,1.6,-.4],plC:[1,.75,.45],plR:4,shadow:{c:[0,0,-1],r:3}}));workshop();
 const C=xf([-.3,0,-.45]);draw(BOX,{P:C,p:[0,.45,0],s:[.5,.06,.5],c:[.42,.28,.16],pat:2,patS:3});for(const[x,z]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]])draw(BOX,{P:C,p:[x,.22,z],s:[.05,.45,.05],c:[.36,.24,.14]});draw(BOX,{P:C,p:[0,.85,.23],s:[.5,.8,.05],c:[.42,.28,.16],pat:2,patS:3});
 draw(CYL,{p:[.2,.89,-1.0],s:[.03,.18,.03],c:[.95,.92,.82]});draw(SPH,{p:[.2,1.1,-1.0],s:[.018,.04,.018],c:[1,.85,.45],u:1,noShadow:1});H4(xf([-.4,.94,-1.0],[-1.3,0,0]),t,{k:1.1,gold:.6});}
// 18. ships stopped getting lost: a fleet sails safely past the lighthouse
function sFleet(t){const k=ease(ss(0,3.6,t));const E=[lerp(-70,-58,k),lerp(6,14,k),lerp(-30,-14,k)],TG=[6,5,34];env(D({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,30],r:30}}));sea();
 for(let i=0;i<3;i++){const SP=seaP([-6+i*14,0,10+i*16+t*2],0,t+i,.5);warship(SP,{hull:[[.18,.2,.3],[.2,.16,.12],[.25,.22,.18]][i],set:[1,1,1,1,0],flap:.05,jibs:1,main:1});}
 rocks(34,40,8,3,1.3);lighthouse(xf([36,1,44]),0);rock(xf([36,-1,44]),5,[.45,.42,.4],9);}
// 19. archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});H4(xf([0,1.0,1.25],[-.5,.3,0]),t,{k:1.2});}
// ---------- timeline ----------
const S=[[0,2.45,sGlobe],[2.45,6.05,sStorm],[6.05,10.3,sWreck],[10.3,13.15,sChart],[13.15,15.35,sSun],[15.35,17.15,sLat],[17.15,20.95,sLon],[20.95,23.95,sTurn],[23.95,27.3,sNoon],[27.3,30.75,sDiff],[30.75,33.9,sRoll],[33.9,37.1,sPrize],[37.1,39.2,sStars],[39.2,43.5,sPlinth],[43.5,46.7,sWork],[46.7,50.05,sVoyage],[50.05,52.6,sFive],[52.6,55.35,sBoard],[55.35,59.3,sPaid],[59.3,61.2,sEmpty],[61.2,64.85,sFleet],[64.85,72.6,sArchive]];
const END=72.6;
const RIB=[[2.5,.0875,'22 OCT 1707'],[34.0,.175,'1714'],[39.4,.4,'1730s – 1750s'],[46.8,.775,'1761 – 1762'],[55.5,.9125,'1773'],[59.4,.95,'1776']];
function ribbon2(T){ribbon(T,RIB,['1700','1780'],ss(2.3,2.8,T)*(1-ss(64.5,64.85,T)));}
function overlays(T,fn,lt){
 badge('BRITAIN','1707 – 1776',LON,LAT,T,ss(2.3,2.8,T)*(1-ss(64.5,64.85,T)));
 ribbon2(T);
 if(fn===sGlobe)bigText([['1707',120,GOLD]],.2,2.4,T,560);
 seal(1,'THE PROBLEM',13.3,T);seal(2,'THE CARPENTER',39.36,T);seal(3,'THE FIGHT',52.75,T);
 if(fn===sStorm)tag('4 WARSHIPS',W/2,420,2.9,5.95,T,{size:40});
 if(fn===sWreck)tag('ISLES OF SCILLY',W/2,420,6.3,10.2,T,{size:40});
 if(fn===sChart)tag('WHERE ARE WE?',W/2,420,10.6,13.1,T,{size:40});
 if(fn===sSun)tag('NORTH–SOUTH: USE THE SUN',W/2,420,14.4,15.3,T,{size:30,f:MF});
 if(fn===sLat)tag('LATITUDE = EASY',W/2,420,15.5,17.1,T,{size:38});
 if(fn===sLon)tag(T<19.0?'EAST–WEST?':'NEEDS A CLOCK',W/2,420,17.3,20.9,T,{size:40});
 if(fn===sTurn)tag('15° = 1 HOUR',W/2,420,21.2,23.9,T,{size:44});
 if(fn===sNoon)tag('NOON HERE · 3 PM IN LONDON',W/2,420,25.4,27.25,T,{size:28,f:MF});
 if(fn===sDiff)tag('3 HOURS = 45° WEST',W/2,420,28.4,30.7,T,{size:38});
 if(fn===sRoll)tag('PENDULUM CLOCKS FAIL AT SEA',W/2,420,31.0,33.85,T,{size:28,f:MF});
 if(fn===sStars)tag('ASTRONOMERS',W/2,420,37.3,39.15,T,{size:40});
 if(fn===sPlinth)museum('JOHN HARRISON','Carpenter & clockmaker','1693 – 1776',W/2-40,1010,39.6,43.4,T,'r');
 if(fn===sWork)tag(T<45.3?'H1 · H2 · H3: BIG SEA CLOCKS':'H4: A LARGE POCKET WATCH',W/2,420,43.7,46.65,T,{size:28,f:MF});
 if(fn===sVoyage)tag('ENGLAND → JAMAICA',W/2,420,47.0,50.0,T,{size:40,f:MF});
 if(fn===sBoard)tag('REFUSED: PAY IN FULL',W/2,420,53.1,55.3,T,{size:36});
 if(fn===sPaid)tag('FINALLY PAID, AGED ~80',W/2,420,55.7,59.25,T,{size:34,f:MF});
 if(fn===sFleet)tag('NO MORE LOST SHIPS',W/2,420,61.8,64.8,T,{size:38});
 if(fn===sArchive){archiveCard([['THE WATCH TODAY'],"Harrison's H4 still survives.",'You can see it at the Royal','Observatory in Greenwich, London.'],65.1,T);outro(70.4,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;flFree();cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 if(fn===sStorm||fn===sWreck){const f=Math.max(0,1-Math.abs(((T*1.0)%3.1)-.4)/.12);if(f>0)flash(f*.35);}
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
