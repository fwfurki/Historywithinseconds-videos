// ===== THE ANTIKYTHERA MECHANISM — HistoryWithinSeconds =====
const SEAL_Y=640;
const SUBS=window.SUBS_DATA;
const LON=23.3,LAT=35.87;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
const DAY={sky:[.84,.88,.94],gnd:[.55,.52,.46],sunC:[.92,.86,.74],sunD:[-.4,.8,.45],fog:[.84,.89,.95],fogD:.004,skyTop:[.28,.55,.92],clouds:.4,toon:.15};
const D=o=>Object.assign({},DAY,o);
const IN=o=>Object.assign({noSky:1,sky:[.92,.88,.8],gnd:[.5,.44,.36],sunC:[.74,.7,.62],sunD:[-.3,.85,.4],fog:[.5,.46,.4],fogD:.01,plC:[1,.92,.78],plR:12,toon:.12},o);
const BRONZE=[.78,.56,.26],CORR=[.36,.5,.4],CORR2=[.42,.48,.36];
// ---------- gear mesh (our own geometry) ----------
const GEARS=new Map();
function gearMesh(n){let m=GEARS.get(n);if(m)return m;const P=[],N=[],I=[];const S=n*4;const ri=.8,ro=1.0,rt=1.0+Math.min(.12,2.4/n);
 const out=i=>{const a=i/S*Math.PI*2;const ph=i%4;const r=(ph==1||ph==2)?rt:ro;return[Math.cos(a)*r,Math.sin(a)*r];};
 const inn=i=>{const a=i/S*Math.PI*2;return[Math.cos(a)*ri,Math.sin(a)*ri];};
 const quad=(a,b,c,d,nn)=>{const k=P.length/3;P.push(...a,...b,...c,...d);for(let j=0;j<4;j++)N.push(...nn);I.push(k,k+1,k+2,k,k+2,k+3);};
 const h=.5;for(let i=0;i<S;i++){const o0=out(i),o1=out(i+1),i0=inn(i),i1=inn(i+1);
  quad([i0[0],h,i0[1]],[i1[0],h,i1[1]],[o1[0],h,o1[1]],[o0[0],h,o0[1]],[0,1,0]);
  quad([o0[0],-h,o0[1]],[o1[0],-h,o1[1]],[i1[0],-h,i1[1]],[i0[0],-h,i0[1]],[0,-1,0]);
  const e=norm([o1[1]-o0[1],0,-(o1[0]-o0[0])]);quad([o0[0],h,o0[1]],[o1[0],h,o1[1]],[o1[0],-h,o1[1]],[o0[0],-h,o0[1]],[-e[0],0,-e[2]]);
  const a=(i+.5)/S*Math.PI*2;quad([i0[0],-h,i0[1]],[i1[0],-h,i1[1]],[i1[0],h,i1[1]],[i0[0],h,i0[1]],[-Math.cos(a),0,-Math.sin(a)]);}
 m=mesh(P,N,I);GEARS.set(n,m);return m;}
// gear lying in local XZ plane (axis = local Y). P frame; r radius; th thickness
function gear(P,o){o=o||{};const n=o.n||32,r=o.r||.1,th=o.th||r*.06,c=o.c||BRONZE,G=cxf(P,xf([0,0,0],[0,o.ang||0,0]));const gg=o.gold;
 draw(gearMesh(n),{P:G,s:[r,th,r],c,g:.55,gold:gg,noInk:o.noInk});
 draw(CYL,{P:G,p:[0,-th*.6,0],s:[r*.14,th*1.2,r*.14],c:mix3(c,[0,0,0],.15),g:.5,gold:gg,noInk:1});
 const sp=o.spokes===undefined?4:o.spokes;for(let i=0;i<sp;i++)draw(BOX,{P:G,r:[0,i*Math.PI/sp,0],s:[r*1.62,th*.9,r*.12],c,g:.55,gold:gg,noInk:1});}
// ---------- dial textures ----------
const FRONT=document.createElement('canvas');FRONT.width=512;FRONT.height=768;
function drawFront(sunA,moonA,o){o=o||{};const g=FRONT.getContext('2d');const w=512,h=768;const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#d9a85a');gr.addColorStop(1,'#a2732c');g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.strokeStyle='#6b4513';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);const cx0=256,cy0=400;
 // outer calendar ring + zodiac ring
 g.lineWidth=4;for(const r of[230,196,160]){g.beginPath();g.arc(cx0,cy0,r,0,6.283);g.stroke();}
 for(let i=0;i<365;i+=5){const a=i/365*6.283;const r0=i%30==0?200:216;g.lineWidth=i%30==0?3:1.5;g.beginPath();g.moveTo(cx0+Math.cos(a)*r0,cy0+Math.sin(a)*r0);g.lineTo(cx0+Math.cos(a)*228,cy0+Math.sin(a)*228);g.stroke();}
 for(let i=0;i<12;i++){const a=i/12*6.283;g.lineWidth=3;g.beginPath();g.moveTo(cx0+Math.cos(a)*160,cy0+Math.sin(a)*160);g.lineTo(cx0+Math.cos(a)*196,cy0+Math.sin(a)*196);g.stroke();
  const am=(i+.5)/12*6.283;g.save();g.translate(cx0+Math.cos(am)*178,cy0+Math.sin(am)*178);g.rotate(am+Math.PI/2);g.fillStyle='#4a2c08';g.font='700 18px Cinzel';g.textAlign='center';g.textBaseline='middle';g.fillText(['ΚΡΙΟΣ','ΤΑΥΡΟΣ','ΔΙΔΥΜΟΙ','ΚΑΡΚΙΝΟΣ','ΛΕΩΝ','ΠΑΡΘΕΝΟΣ','ΧΗΛΑΙ','ΣΚΟΡΠΙΟΣ','ΤΟΞΟΤΗΣ','ΑΙΓΟΚΕΡΩΣ','ΥΔΡΟΧΟΟΣ','ΙΧΘΥΕΣ'][i],0,0);g.restore();}
 // inscription bands top and bottom
 g.fillStyle='rgba(74,44,8,.75)';g.font='600 22px Cinzel';g.textAlign='center';g.fillText('ΗΛΙΟΣ · ΣΕΛΗΝΗ · ΑΣΤΕΡΕΣ',256,92);g.fillText('ΕΠΙΤΕΛΛΕΙ · ΔΥΝΕΙ',256,722);
 // pointers
 const ptr=(a,len,col,wd,ball)=>{g.strokeStyle=col;g.lineWidth=wd;g.lineCap='round';g.beginPath();g.moveTo(cx0,cy0);g.lineTo(cx0+Math.cos(a)*len,cy0+Math.sin(a)*len);g.stroke();if(ball){g.fillStyle=col;g.beginPath();g.arc(cx0+Math.cos(a)*len*.78,cy0+Math.sin(a)*len*.78,ball,0,6.283);g.fill();}};
 ptr(sunA,215,o.sunCol||'#ffd24a',9,20);ptr(moonA,190,'#eef0f4',7,15);
 g.fillStyle='#5a3a10';g.beginPath();g.arc(cx0,cy0,16,0,6.283);g.fill();}
const BACK=document.createElement('canvas');BACK.width=512;BACK.height=768;
function drawBack(pa,o){o=o||{};const g=BACK.getContext('2d');const w=512,h=768;const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#d4a256');gr.addColorStop(1,'#9c6c27');g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.strokeStyle='#6b4513';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);
 const spiral=(cx0,cy0,turns,r0,r1,cells,hi)=>{g.lineWidth=3;g.strokeStyle='#5a3a10';for(const off of[0,1]){g.beginPath();for(let i=0;i<=turns*120;i++){const u=i/(turns*120);const a=u*turns*6.283-1.57;const r=r0+(r1-r0)*u+off*((r1-r0)/turns);g.lineTo(cx0+Math.cos(a)*r,cy0+Math.sin(a)*r);}g.stroke();}
  for(let i=0;i<cells;i++){const u=i/cells;const a=u*turns*6.283-1.57;const r=r0+(r1-r0)*u;g.lineWidth=1.5;g.beginPath();g.moveTo(cx0+Math.cos(a)*r,cy0+Math.sin(a)*r);g.lineTo(cx0+Math.cos(a)*(r+(r1-r0)/turns),cy0+Math.sin(a)*(r+(r1-r0)/turns));g.stroke();
   if(i%7==3){const rr=r+(r1-r0)/turns*.5;const lit=hi!==undefined&&Math.abs(i-hi)<1;g.fillStyle=lit?'#fff3b0':'#4a2c08';g.font='700 16px Cinzel';g.textAlign='center';g.textBaseline='middle';g.fillText(i%2?'Σ':'Η',cx0+Math.cos(a)*rr,cy0+Math.sin(a)*rr);if(lit){g.strokeStyle='#fff3b0';g.lineWidth=3;g.beginPath();g.arc(cx0+Math.cos(a)*rr,cy0+Math.sin(a)*rr,14,0,6.283);g.stroke();g.strokeStyle='#5a3a10';}}}};
 spiral(256,215,5,40,160,47,o.hiTop);spiral(256,560,4,40,150,56,o.hi);
 // small olympiad dial
 g.strokeStyle='#5a3a10';g.lineWidth=3;g.beginPath();g.arc(256,385,46,0,6.283);g.stroke();for(let i=0;i<4;i++){const a=i/4*6.283;g.beginPath();g.moveTo(256,385);g.lineTo(256+Math.cos(a)*46,385+Math.sin(a)*46);g.stroke();}
 // spiral pointer
 const a=pa*6.283*4-1.57,r=40+110*pa;g.strokeStyle='#ffd24a';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(256,560);g.lineTo(256+Math.cos(a)*(r+20),560+Math.sin(a)*(r+20));g.stroke();g.fillStyle='#5a3a10';g.beginPath();g.arc(256,560,10,0,6.283);g.fill();}
const MOONT=mkCanvas(512,256,(g,w,h)=>{g.fillStyle='#e8ecf2';g.fillRect(0,0,w/2,h);g.fillStyle='#1a1c24';g.fillRect(w/2,0,w/2,h);});
// Greek inscription plate (hidden text)
const TEXTP=document.createElement('canvas');TEXTP.width=1024;TEXTP.height=640;
const GREEK='ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ';
function drawText(reveal){const g=TEXTP.getContext('2d');const gr=g.createLinearGradient(0,0,1024,640);gr.addColorStop(0,'#6f8a6c');gr.addColorStop(1,'#4b6450');g.fillStyle=gr;g.fillRect(0,0,1024,640);
 const r=rnd(11);for(let i=0;i<160;i++){g.fillStyle=`rgba(${r()>.5?'40,60,45':'140,160,120'},.25)`;g.beginPath();g.arc(r()*1024,r()*640,8+r()*40,0,6.283);g.fill();}
 g.font='700 30px Cinzel';g.textBaseline='middle';const r2=rnd(5);
 for(let l=0;l<14;l++){let x=30;const y=34+l*44;let line='';for(let k=0;k<44;k++)line+=GREEK[Math.floor(r2()*24)]+(r2()<.15?' ':'');
  for(let k=0;k<line.length;k++){const ch=line[k];const cw=g.measureText(ch).width;const vis=ss(reveal*1100-40,reveal*1100+40,x);const lit=1-vis;g.fillStyle=lit>.02?`rgba(255,200,80,${.35+.6*lit})`:'rgba(30,45,34,.55)';if(lit>.02){g.shadowColor='rgba(255,180,40,.9)';g.shadowBlur=14*lit;}g.fillText(ch,x,y);g.shadowBlur=0;x+=cw+4;if(x>990)break;}}
 // scan line
 const sx=reveal*1100-40;if(sx>0&&sx<1024){g.fillStyle='rgba(255,230,160,.65)';g.fillRect(sx-4,0,8,640);}}
// ---------- props ----------
function amphora(P,k,c){k=k||1;c=c||[.72,.42,.26];draw(SPH,{P,p:[0,.32*k,0],s:[.16*k,.26*k,.16*k],c,pat:6,patS:6});draw(CONE,{P,p:[0,.1*k,0],r:[Math.PI,0,0],s:[.09*k,.1*k,.09*k],c});
 draw(CYL,{P,p:[0,.52*k,0],s:[.055*k,.2*k,.055*k],c});draw(CYL,{P,p:[0,.71*k,0],s:[.07*k,.03*k,.07*k],c});for(const sd of[-1,1])draw(CYL,{P,p:[sd*.08*k,.6*k,0],r:[0,0,sd*.5],s:[.015*k,.13*k,.015*k],c});}
function caique(P,t,o){o=o||{};const hc=o.c||[.18,.36,.55];draw(SPH,{P,p:[0,.35,0],s:[1.2,.75,4.0],c:[.5,.34,.2],pat:2,patS:3});draw(BOX,{P,p:[0,.62,0],s:[2.36,.16,6.5],c:hc});
 draw(BOX,{P,p:[0,.62,0],s:[2.1,.12,6.4],c:[.72,.6,.42],pat:2,patS:2});draw(BOX,{P,p:[0,.75,0],s:[2.3,.14,.2],c:[.85,.82,.75]});
 for(const sd of[-1,1])draw(BOX,{P,p:[sd*1.12,.8,0],s:[.12,.3,6.0],c:[.9,.86,.76]});
 draw(CONE,{P,p:[0,.5,3.6],r:[Math.PI/2,0,0],s:[.9,1.4,.5],c:hc});draw(CYL,{P,p:[0,.6,4.6],r:[.6,0,0],s:[.06,1.2,.06],c:[.4,.3,.2]});
 draw(CYL,{P,p:[0,.6,.8],s:[.09,6.5,.09],c:[.45,.33,.2]});draw(CYL,{P,p:[0,3.6,.8],r:[Math.PI/2+.25,0,0],s:[.06,3.2,.06],c:[.45,.33,.2]});
 const sw=Math.sin(t*2.4)*.06;draw(BOX,{P:cxf(P,xf([0,4.3,-.2],[.25,0,sw])),p:[0,0,0],s:[.04,3.6,2.4],c:[.92,.86,.7],pat:2,patS:6});
 draw(BOX,{P,p:[0,1.05,-2.0],s:[1.4,.7,1.4],c:[.82,.78,.7],pat:6});draw(BOX,{P,p:[0,1.45,-2.0],s:[1.6,.08,1.6],c:[.5,.3,.18]});}
function sea(t,o){o=o||{};draw(BOX,{p:[0,-1,0],s:[600,1,600],c:o.c||[.12,.38,.5],pat:5,g:.6});}
function island(P,k){draw(SPH,{P,p:[0,-2,0],s:[22*k,9*k,14*k],c:[.5,.46,.36],pat:6,patS:.4});draw(SPH,{P,p:[3*k,3.5*k,1*k],s:[12*k,6*k,8*k],c:[.42,.48,.3],pat:1,patS:.5});draw(SPH,{P,p:[-7*k,1*k,3*k],s:[9*k,5*k,7*k],c:[.46,.44,.34],pat:6,patS:.5});}
function rain(t,c,n,R,o){o=o||{};for(let i=0;i<(n||80);i++){const ph=(t*1.7+i*.137)%1;const x=c[0]+Math.sin(i*2.3)*R,z=c[2]+Math.cos(i*1.7)*R*.7;draw(CYL,{p:[x,c[1]+(1-ph)*R*1.1,z],r:[.2,0,.15],s:[.006,.5,.006],c:[.85,.9,1],u:1,a:.45,noInk:1,noShadow:1,id:0});}}
function diver(P,o){o=o||{};const BN=person(P,Object.assign({coat:[.66,.6,.46],pants:[.66,.6,.46],shirt:[.66,.6,.46],jacket:false,noVneck:1,shoes:[.2,.2,.22],seed:5},o));const H=boneXF(Object.assign({},P),BN,3);
 draw(SPH,{P:H,p:[0,1.62,0],s:[.17,.18,.17],c:BRONZE,g:.8,gold:o.gold});draw(CYL,{P:H,p:[0,1.63,.13],r:[Math.PI/2,0,0],s:[.075,.06,.075],c:[.55,.4,.18],g:.6});draw(CYL,{P:H,p:[0,1.63,.17],r:[Math.PI/2,0,0],s:[.06,.01,.06],c:[.6,.85,.95],g:1,noInk:1});
 draw(CYL,{P:H,p:[0,1.44,0],s:[.22,.06,.2],c:BRONZE,g:.8});return H;}
function bronzeMan(P,o){o=o||{};const B=[.38,.5,.4];return person(P,Object.assign({skin:B,coat:B,pants:B,shirt:B,shoes:B,hair:B,jacket:false,noVneck:1,shortSleeve:1,seed:3,armR:[-2.6,0,.25],elbowR:.15,head:[0,.3,0]},o));}
function lump(P,k,o){o=o||{};k=k||1;rock(cxf(P,xf([0,0,0]),{gold:o.gold}),k,o.c||CORR,o.seed||1);}
// the reconstructed mechanism: box upright, front face +z. size: w .2 h .32 d .1 (scale k)
function mech(P,o){o=o||{};const k=o.k||1;const M=cxf(P,xf([0,0,0],[0,0,0],k));const wood=[.55,.34,.18];
 draw(BOX,{P:M,p:[0,.16,0],s:[.22,.34,.11],c:wood,pat:2,patS:6,gold:o.gold});
 if(o.front!==false){drawFront(o.sunA||0,o.moonA||0,o);dynTex('mfront',FRONT);draw(QUAD,{P:M,p:[0,.16,.0555],s:[.2,.31,1],c:[1,1,1],tex:3,u:1,noInk:1});}
 if(o.back){drawBack(o.pa||0,o);dynTex('mback',BACK);draw(QUAD,{P:M,p:[0,.16,-.0555],r:[0,Math.PI,0],s:[.2,.31,1],c:[1,1,1],tex:3,u:1,noInk:1});}
 // moon ball on front
 if(o.front!==false){useTex('moonb',MOONT);const ma=o.moonA||0;draw(SPH,{P:M,p:[Math.cos(ma)*.0578,.1535-Math.sin(ma)*.0578,.066],r:[0,o.phase||0,0],s:[.011,.011,.011],c:[1,1,1],tex:2,g:.8,noInk:1});}
 // side crank on +x
 const ca=o.crank||0;const C=cxf(M,xf([.115,.16,0],[ca,0,0]));draw(CYL,{P:M,p:[.11,.16,0],r:[0,0,Math.PI/2],s:[.012,.03,.012],c:BRONZE,g:.7});
 draw(BOX,{P:C,p:[.03,0,.03],s:[.012,.012,.07],c:BRONZE,g:.7});draw(CYL,{P:C,p:[.03,0,.06],r:[0,0,Math.PI/2],s:[.012,.045,.012],c:[.4,.26,.14]});}
function pedestalRoom(o){o=o||{};draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:o.floor||[.78,.74,.68],pat:6,patS:1.2});draw(BOX,{p:[0,3,-4],s:[30,7,.3],c:o.wall||[.18,.24,.34],pat:6,patS:.8});}
function plinth(P,h){draw(BOX,{P,p:[0,h/2,0],s:[.7,h,.7],c:[.86,.84,.8],pat:6,patS:2});draw(BOX,{P,p:[0,h+.03,0],s:[.8,.06,.8],c:[.92,.9,.86]});draw(BOX,{P,p:[0,.05,0],s:[.82,.1,.82],c:[.8,.78,.74]});}
function greek(P,o){return person(P,Object.assign({coat:[.94,.92,.86],longcoat:1,jacket:false,noVneck:1,pants:[.94,.92,.86],shoes:[.45,.3,.18],shirt:[.94,.92,.86],beard:1,hair:HAIRS[1],seed:8,shortSleeve:1},o||{}));}
function bench(P,w,d){draw(BOX,{P,p:[0,.8,0],s:[w,.08,d],c:[.5,.34,.2],pat:2,patS:2});for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])draw(BOX,{P,p:[x*(w/2-.07),.4,z*(d/2-.07)],s:[.07,.8,.07],c:[.42,.28,.16]});}
// ===================== SCENES =====================
const SPACE={bg:[.04,.07,.13],fog:[.04,.07,.13],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.55,.52,.48],sunD:[.8,.3,.5],ink:.8,inkFar:50};
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.3)*1.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R+10,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1});}}
function sGlobe(t){const k=ease(ss(0,1.8,t));env({...SPACE,eye:[0,0,lerp(5.4,2.9,k)],tgt:[0,0,0],fov:40});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.2,ss(.8,1.4,t));stars(80,40);}
// 1. storm: sponge boat runs for shelter by the island
const STORM={sky:[.7,.74,.8],gnd:[.45,.45,.45],sunC:[.78,.78,.8],sunD:[-.3,.75,.5],fog:[.66,.71,.78],fogD:.006,skyTop:[.36,.44,.56],clouds:1,toon:.15};
function sStorm(t){const k=ease(ss(0,4.8,t));const E=[lerp(-9,-6,k),lerp(4.2,3.2,k),lerp(13,9.5,k)],TG=[0,1.6,0];env(Object.assign({},STORM,{eye:E,tgt:TG,fov:46,shadow:{c:[0,0,0],r:9}}));sea(t,{c:[.14,.34,.44]});
 const roll=Math.sin(t*1.9)*.09,pitch=Math.sin(t*1.3+1)*.06,bob=Math.sin(t*2.1)*.18;const B=xf([0,-.55+bob,0],[pitch,.5,roll]);caique(B,t);
 for(let i=0;i<4;i++)person(cxf(B,xf([[-.6,.5,-.5,.4][i],.68,[1.6,1.0,-.9,-3.0][i]],[0,[.3,-.4,2.6,0][i],0])),{coat:[[.25,.3,.42],[.5,.36,.24],[.88,.86,.8],[.3,.25,.2]][i],jacket:false,hat:i%2?'cap':'none',hatc:[.15,.15,.2],moustache:1,beard:i==1,hair:HAIRS[i%4],seed:20+i,armR:i==0?[-1.8,0,.3]:undefined,elbowR:i==0?.6:undefined,head:[-.1,0,0]});
 island(xf([24,0,-42]),1.2);rain(t,[E[0]+3,0,E[2]-6],120,9);
 for(let i=0;i<6;i++){const ph=(t*.5+i/6)%1;draw(SPH,{p:[-1.5+Math.sin(i*3)*1.5,-.6+ph*.8,3.6+Math.cos(i)*.8],s:[.25*(1-ph),.12*(1-ph),.25*(1-ph)],c:[.95,.97,1],u:1,a:.6*(1-ph),noInk:1,noShadow:1});}}
// 2. dive: helmet diver sinks to the wreck
const UW={noSky:1,bg:[.12,.42,.55],sky:[.55,.8,.9],gnd:[.3,.45,.45],sunC:[.75,.85,.85],sunD:[-.2,.95,.25],fog:[.12,.42,.55],fogD:.07,toon:.12,ao:.25};
function seabed(t){draw(BOX,{p:[0,-.5,0],s:[80,1,80],c:[.78,.72,.55],pat:7,patS:1.5});const r=rnd(7);for(let i=0;i<14;i++)rock(xf([-8+r()*16,-.05,-7+r()*9],[0,r()*6,0]),.4+r()*.6,[.5,.52,.46],i);
 for(let i=0;i<7;i++){const z=-3.5+i*.75;const a=Math.PI*.42;for(const sd of[-1,1])draw(BOX,{p:[sd*1.05,.45,z],r:[0,0,sd*(.5+i*.03)],s:[.18,1.3,.16],c:[.32,.25,.18],pat:2,patS:2});}
 draw(BOX,{p:[0,.12,-1.0],s:[.3,.24,6.2],c:[.3,.24,.17],pat:2,patS:2});
 for(let i=0;i<10;i++){const P=xf([-1.6+(i%5)*.75+(i>4?.3:0),0,-2+(i>4?1.4:0)+(i%2)*.3],[i%3?1.45:0,i*.8,0]);amphora(P,.9,[.66,.46,.32]);}
 for(let i=0;i<8;i++){const x=-5+i*1.4;draw(CONE,{p:[x,0,-5+Math.sin(i)*1.5],s:[.12,.5+.3*Math.sin(i*2),.12],c:[.3,.55,.3],noInk:1});}}
function shafts(t,c){for(let i=0;i<6;i++)draw(CYL,{p:[c[0]-3+i*1.3+Math.sin(t*.4+i)*.3,c[1],c[2]-1-i*.4],r:[0,0,.25],s:[.25+.1*(i%2),12,.25],c:[.9,1,1],u:1,a:.07,add:1,noInk:1,noShadow:1,id:0});}
function bubbles(t,c,n){for(let i=0;i<(n||16);i++){const ph=(t*.45+i/(n||16))%1;draw(SPHL,{p:[c[0]+Math.sin(i*2.1+ph*5)*.12,c[1]+ph*3.2,c[2]+Math.cos(i*1.3)*.1],s:[.035,.035,.035],c:[.9,1,1],u:1,a:.5,noInk:1,noShadow:1,id:0});}}
function sDive(t){const k=ease(ss(0,3.9,t));const E=[lerp(2.6,3.4,k),lerp(4.2,2.0,k),lerp(5.2,4.2,k)],TG=[0,lerp(2.2,.6,k),-1];env(Object.assign({},UW,{eye:E,tgt:TG,fov:46,shadow:{c:[0,0,-1],r:6}}));seabed(t);
 const dy=lerp(4.2,.02,ease(ss(0,3.2,t)));const H=diver(xf([.9,dy,.8],[0,-.6,0]),{armR:[-1.2,0,.3],elbowR:.5,armL:[-.5,0,-.2],head:[.35,0,0]});
 lineHose([.9,dy+1.8,.8],[1.2,10,1.5]);bubbles(t,[.9,dy+1.9,.85],14);shafts(t,[0,6,-1]);}
function lineHose(a,b){const d=sub(b,a),L=Math.hypot(...d);draw(CYL,{p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[.025,L,.025],c:[.2,.18,.16],noShadow:1});}
// 3. haul: bronze statue lifted onto the deck
function sHaul(t){const k=ease(ss(0,3.6,t));const E=[lerp(5.2,4.6,k),lerp(2.3,2.1,k),lerp(3.6,2.8,k)],TG=[1.3,lerp(1.0,1.45,k),0];env(D({eye:E,tgt:TG,fov:46,clouds:.75,skyTop:[.4,.55,.75],shadow:{c:[1,0,0],r:6}}));sea(t);
 const B=xf([-.4,-.55+Math.sin(t*1.6)*.06,0],[0,0,Math.sin(t*1.2)*.03]);caique(B,t);
 const ly=lerp(-1.6,.15,ease(ss(0,2.8,t)));bronzeMan(xf([1.75,ly,.3],[0,.5,0]),{});lineHose([1.75,ly+1.9,.3],[.9,4.6,.4]);draw(CYL,{p:[.9,.1,.4],s:[.05,4.5,.05],c:[.45,.33,.2]});
 for(let i=0;i<2;i++)person(cxf(B,xf([[.5,.1][i],.68,[.9,-.2][i]],[0,[1.9,1.4][i],0])),{coat:[[.25,.3,.42],[.5,.36,.24]][i],jacket:false,hat:'cap',hatc:[.15,.15,.2],moustache:1,seed:30+i,armR:[-2.0,0,.2],elbowR:.4,armL:[-1.8,0,-.2],elbowL:.5,head:[-.2,0,0]});
 for(let i=0;i<5;i++)amphora(cxf(B,xf([-.5+(i%3)*.32,.68,1.9+(i>2?.4:0)])),.8);
 for(let i=0;i<10;i++){const ph=(t*1.2+i/10)%1;draw(SPHL,{p:[1.75+Math.sin(i)*.3,ly+1.6-ph*1.8,.3+Math.cos(i)*.25],s:[.02,.04,.02],c:[.8,.95,1],u:1,a:.6,noInk:1,noShadow:1,id:0});}}
// 4. the ugly lump, ignored among treasures
function sLump(t){const k=ease(ss(0,3.0,t));const E=[lerp(1.3,.9,k),lerp(1.35,1.1,k),lerp(1.7,1.25,k)],TG=[0,.85,0];env(D({eye:E,tgt:TG,fov:42,desat:.4,clouds:.6,shadow:{c:[0,.8,0],r:2},dof:[Math.hypot(...sub(E,TG)),1.3]}));
 draw(BOX,{p:[0,-.5,0],s:[60,1,60],c:[.72,.6,.42],pat:2,patS:2});crate(xf([0,0,0],[0,0,0],1.2));draw(BOX,{p:[0,.79,0],s:[1.1,.04,.8],c:[.6,.45,.28],pat:2,patS:4});
 lump(xf([.05,.8,.05],[0,t*.15,0]),.3,{gold:.45});
 for(let i=0;i<3;i++)amphora(xf([-1.2+i*.45,0,-.6]),1.1);bronzeMan(xf([1.3,0,-1.3],[0,-.5,0]),{});
 person(xf([-1.3,0,-2.4],[0,2.4,0]),{coat:[.25,.3,.42],jacket:false,hat:'cap',hatc:[.15,.15,.2],moustache:1,seed:41,head:[0,.3,0]});sea(t);}
// 5. Athens museum, 1902: the lump crumbles on the table
function museumRoom(t){draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.72,.66,.58],pat:6,patS:1.4});draw(BOX,{p:[0,2.6,-3.2],s:[14,6,.25],c:[.9,.86,.76],pat:6});draw(BOX,{p:[-4.2,2.6,0],s:[.25,6,12],c:[.88,.84,.74],pat:6});
 for(const x of[-2.2,1.8]){draw(BOX,{p:[x,2.6,-3.05],s:[1.5,2.6,.06],c:[.95,.97,.98],u:1,noInk:1});draw(BOX,{p:[x,2.6,-3.0],s:[.06,2.6,.05],c:[.4,.3,.2]});draw(BOX,{p:[x,2.6,-3.0],s:[1.5,.06,.05],c:[.4,.3,.2]});draw(BOX,{p:[x,2.6,-3.08],s:[1.7,2.8,.04],c:[.4,.3,.2]});}
 for(let i=0;i<4;i++){draw(BOX,{p:[-4.0,.6+i*.7,-1.2],s:[.4,.05,3],c:[.45,.3,.18]});for(let j=0;j<4;j++)amphora(xf([-3.95,.62+i*.7,-2.3+j*.7]),.45,[.7,.48,.32]);}
 bronzeMan(xf([2.8,0,-2.3],[0,-.5,0]),{});}
function sMuseum(t){const k=ease(ss(0,4.6,t));const E=[lerp(-1.6,-.9,k),lerp(2.0,1.45,k),lerp(2.6,1.3,k)],TG=[.05,.9,-.55];env(IN({eye:E,tgt:TG,fov:44,plP:[0,3,0],plR:10,shadow:{c:[0,.5,-.6],r:3}}));museumRoom(t);
 bench(xf([0,0,-.6]),1.4,.8);const cr=ss(2.6,4.4,t);const L=xf([0,.84,-.55]);
 lump(cxf(L,xf([-.02-cr*.05,0,0],[0,0,cr*.1])),.2,{gold:.4,seed:1});if(cr>0){for(let i=0;i<4;i++){const ph=clamp(cr*1.4-i*.1,0,1);draw(SPH,{p:[.18+i*.03-(1-ph)*.1,.86+(1-ph)*.06,-.45+i*.06],s:[.025,.02,.025],c:CORR,noInk:1});}}
 person(xf([.95,0,-.75],[0,-1.57,0]),{coat:[.2,.2,.24],shirt:[.95,.95,.92],tie:[.1,.1,.12],moustache:1,hair:HAIRS[2],seed:50,lean:.35,head:[.5,0,0],armR:[-.8,0,.2],elbowR:1.0});}
// 6. close-up: the crack glows
function sCrack(t){const k=ease(ss(0,2.6,t));const E=[lerp(.6,.32,k),lerp(1.2,1.0,k),lerp(.75,.4,k)],TG=[0,.9,-.55];env(IN({eye:E,tgt:TG,fov:40,plP:[.3,1.6,0],plR:5,desat:.3,shadow:{c:[0,.85,-.55],r:.8},dof:[Math.hypot(...sub(E,TG)),.35]}));museumRoom(t);
 bench(xf([0,0,-.6]),1.4,.8);const sp=ease(ss(.3,2.4,t))*.06;lump(xf([-.03-sp,.84,-.55],[0,0,.12]),.2,{seed:1});lump(xf([.06+sp,.84,-.55],[0,2.2,-.14]),.14,{seed:2});
 const gl=ss(.4,1.8,t);gear(xf([.02,.92,-.52],[1.3,0,.3]),{n:40,r:.05,c:mix3(CORR,BRONZE,.5),gold:gl});}
// 7. a gear, then another, and another
function sGears(t){const k=ease(ss(0,3.3,t));const E=[lerp(.05,.0,k),lerp(1.25,1.18,k),lerp(.5,.62,k)],TG=[0,.92,-.55];env(IN({eye:E,tgt:TG,fov:40,plP:[0,1.8,.2],plR:5,desat:.45,shadow:{c:[0,.85,-.55],r:.9},dof:[Math.hypot(...sub(E,TG)),.5]}));museumRoom(t);bench(xf([0,0,-.6]),1.4,.8);
 const pos=[[-.11,.0],[.1,-.02],[-.01,.06]];const T0=[.1,1.2,2.25];
 for(let i=0;i<3;i++){const a=ss(T0[i],T0[i]+.4,t);const R=xf([pos[i][0]*(1+a*.25),.88,-.55+pos[i][1]],[-.5,i*1.3,.2*(i-1)]);
  lump(cxf(R,xf([0,-.02,0])),.09,{seed:i+1});if(a>0){const G=cxf(R,xf([0,.025+.02*a,0],[0,t*.3,0]));gear(cxf(G,xf([0,0,0]),{gold:.9*a}),{n:[48,36,24][i],r:[.06,.045,.035][i],c:mix3(CORR,BRONZE,.5),gold:.9*a});}}}
// 8. thirty gears + tiny teeth
function sThirty(t){if(t<2.2){const k=ease(ss(0,2.2,t));const E=[0,0,lerp(2.4,2.0,k)],TG=[0,0,0];env({noSky:1,bg:[.1,.15,.22],fog:[.1,.15,.22],fogD:0,sky:[.9,.88,.8],gnd:[.4,.38,.36],sunC:[.8,.75,.65],sunD:[.3,.6,.8],eye:E,tgt:TG,fov:42,plP:[0,1,2],plC:[1,.9,.7],plR:5,shadow:false});
  const n=Math.floor(ss(.05,2.0,t)*30+.001);const r=rnd(4);for(let i=0;i<30;i++){const x=(r()-.5)*1.2,y=(r()-.5)*1.8+.15,z=(r()-.5)*.6;const rr=.04+r()*.09,nt=[16,24,32,40,48,64][i%6];if(i>=n)continue;const a=ss(i*.065,i*.065+.25,t);
   gear(xf([x,y,z],[1.25+r()*.3,r()*3,0],a),{n:nt,r:rr,c:mix3(CORR,BRONZE,.55),gold:.6,ang:t*(i%2?1:-1)*(.6+r())});}
  camPlaque(E,TG,1.7,0,.12,.15,n,2,'BRONZE GEARS');}
 else{const lt=t-2.2;const k=ease(ss(0,2.2,lt));const E=[lerp(.2,.15,k),.16,lerp(.3,.24,k)],TG=[.05,0,.06];env(IN({eye:E,tgt:TG,fov:38,plP:[.3,.6,.4],plR:3,shadow:{c:[0,0,0],r:.3},dof:[Math.hypot(...sub(E,TG)),.08],near:.01}));
  draw(BOX,{p:[0,-.02,0],s:[1,.04,1],c:[.25,.2,.16],pat:2,patS:6});gear(cxf(xf([0,.004,0],[0,lt*.15,0]),xf([0,0,0]),{gold:.15}),{n:120,r:.09,th:.004,c:mix3(CORR,BRONZE,.45),gold:.15,spokes:4});
  // ruler with mm ticks
  draw(BOX,{p:[.05,.006,.1],r:[0,.2,0],s:[.12,.004,.022],c:[.95,.93,.86],noInk:1});for(let i=0;i<=24;i++){const P=xf([.05,.0085,.1],[0,.2,0]);draw(BOX,{P,p:[-.06+i*.005,0,-.006+(i%5==0?-.002:0)],s:[.0006,.0006,i%5==0?.012:.007],c:[.1,.1,.1],noInk:1});}}}
// 9. what was it? a scholar puzzles over a fragment
function study(t){draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.5,.36,.24],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.2],s:[12,5,.2],c:[.84,.8,.7],pat:6});draw(BOX,{p:[-3,2.4,0],s:[.2,5,10],c:[.82,.78,.68],pat:6});
 for(let y=0;y<4;y++){draw(BOX,{p:[-1.4,.6+y*.6,-2.0],s:[2.4,.05,.4],c:[.42,.28,.16]});for(let b=0;b<11;b++)draw(BOX,{p:[-2.45+b*.21,.8+y*.6,-1.98],s:[.16,.34,.3],c:[[.5,.2,.18],[.2,.3,.45],[.3,.4,.25],[.6,.5,.3]][(b+y)%4]});}}
function sWhat(t){const k=ease(ss(0,1.4,t));const E=[lerp(.6,.4,k),lerp(1.6,1.5,k),lerp(1.5,1.2,k)],TG=[-.1,1.3,-.8];env(IN({eye:E,tgt:TG,fov:44,plP:[.4,2.2,.6],plR:6,shadow:{c:[0,.8,-.3],r:2}}));study(t);
 bench(xf([0,0,-.4]),1.4,.8);draw(CYL,{p:[.45,.84,-.6],s:[.08,.02,.08],c:[.2,.25,.2]});draw(CYL,{p:[.45,.84,-.6],s:[.012,.5,.012],c:[.2,.25,.2]});draw(FR,{p:[.45,1.3,-.5],r:[.8,0,0],s:[.1,.12,.1],c:[.2,.4,.3]});draw(SPH,{p:[.45,1.27,-.46],s:[.04,.04,.04],c:[1,.95,.8],u:1});
 const BN=person(xf([-.1,0,-1.05]),{coat:[.35,.3,.26],shirt:[.95,.95,.92],tie:[.5,.2,.15],hair:HAIRS[3],seed:61,armR:[-.95,0,.3],elbowR:.95,armL:[-.95,0,-.3],elbowL:.95,head:[.3,.15*Math.sin(t*2),0],worry:1});
 lump(cxf(xf([-.1,1.12,-.68],[-.4,t*.6,0]),xf([0,0,0]),{gold:.6}),.1,{gold:.6,seed:2});}
// 10. scanned for a century: CT ring with a rotating fragment, X-ray screen
const SCREEN=document.createElement('canvas');SCREEN.width=512;SCREEN.height=384;
function drawScreen(tt){const g=SCREEN.getContext('2d');g.fillStyle='#0d2a40';g.fillRect(0,0,512,384);g.save();g.beginPath();g.ellipse(256,192,170,130,.2,0,6.283);g.fillStyle='rgba(120,170,200,.28)';g.fill();g.clip();
 g.strokeStyle='rgba(230,250,255,1)';g.lineWidth=6;const gearc=(x,y,r,n,a)=>{g.beginPath();for(let i=0;i<=n*2;i++){const an=a+i/(n*2)*6.283;const rr=r*(i%2?1:.9);g.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr);}g.stroke();g.beginPath();g.arc(x,y,r*.15,0,6.283);g.stroke();for(let i=0;i<4;i++){const an=a+i*1.57;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(an)*r*.85,y+Math.sin(an)*r*.85);g.stroke();}};
 gearc(200,180,90,40,tt*.3);gearc(318,150,52,24,-tt*.5);gearc(300,260,38,18,tt*.7);g.restore();
 const sy=(tt*120)%384;g.fillStyle='rgba(120,255,200,.35)';g.fillRect(0,sy,512,4);g.fillStyle='rgba(150,230,255,.85)';g.font='700 26px Montserrat';g.fillText('CT SCAN',22,40);}
function sScan(t){const k=ease(ss(0,3.4,t));const E=[lerp(.9,.5,k),lerp(1.6,1.5,k),lerp(2.9,2.3,k)],TG=[.25,1.1,-.6];env(IN({eye:E,tgt:TG,fov:44,sky:[.92,.93,.95],sunC:[.85,.86,.88],plP:[0,3,1],plC:[1,1,1],plR:10,shadow:{c:[0,0,-.4],r:3}}));
 draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.7,.72,.74],pat:6,patS:1.6});draw(BOX,{p:[0,2.4,-2.4],s:[12,5,.2],c:[.7,.8,.88],pat:6});
 // CT ring
 draw(BOX,{p:[-.4,.45,-.6],s:[1.6,.9,.9],c:[.92,.93,.95],g:.4});draw(TUBE,{p:[-.4,1.25,-.6],r:[Math.PI/2,0,0],s:[.62,.7,.62],c:[.93,.94,.96],g:.5});draw(TUBE,{p:[-.4,1.25,-.6],r:[Math.PI/2,0,0],s:[.42,.72,.42],c:[.75,.78,.82],g:.5});
 
 draw(CYL,{p:[-.4,.92,-.6],s:[.14,.04,.14],c:[.3,.3,.32]});lump(cxf(xf([-.4,.98,-.6],[0,t*1.4,0]),xf([0,0,0]),{gold:.5}),.11,{gold:.5,seed:2});
 const sw=Math.sin(t*3)*.5+.5;draw(CYL,{p:[-.4,1.25,-.6],r:[Math.PI/2,0,0],s:[.42*sw+.02,.02,.42*sw+.02],c:[.6,1,.8],u:1,a:.25,add:1,noInk:1,noShadow:1});
 // monitor
 drawScreen(t);dynTex('scr',SCREEN);draw(BOX,{p:[1.05,1.25,-.75],r:[0,-.3,0],s:[.9,.68,.06],c:[.2,.2,.22]});draw(QUAD,{p:[1.04,1.25,-.71],r:[0,-.3,0],s:[.84,.62,1],c:[1,1,1],tex:3,u:1,noInk:1});draw(BOX,{p:[1.05,.45,-.75],s:[.9,.9,.5],c:[.85,.86,.88]});
 person(xf([1.5,0,-1.3],[0,-1.2,0]),{coat:[.96,.96,.95],longcoat:1,shirt:[.6,.7,.85],hair:HAIRS[0],seed:70,head:[.1,.3,0]});
 person(xf([1.6,0,-.1],[0,-1.9,0]),{female:1,coat:[.96,.96,.95],longcoat:1,dress:[.3,.35,.45],hairStyle:'bun',hair:HAIRS[2],seed:71,armR:[-1.0,0,.3],elbowR:.9,head:[0,-.3,0]});}
// 11. the answer: gears fly together into the reconstruction
function sBuild(t){const k=ease(ss(0,3.6,t));const a=-.7+k*.9;const R=lerp(2.3,1.9,k);const E=[Math.sin(a)*R,lerp(.75,.6,k),Math.cos(a)*R],TG=[0,.36,0];
 env({noSky:1,bg:[.12,.17,.26],fog:[.12,.17,.26],fogD:0,sky:[.95,.9,.82],gnd:[.42,.38,.34],sunC:[.85,.78,.66],sunD:[.3,.7,.6],eye:E,tgt:TG,fov:40,plP:[.4,1,1],plC:[1,.9,.75],plR:4,shadow:{c:[0,.2,0],r:.6},bloom:.4});
 draw(CYL,{p:[0,-.06,0],s:[.5,.06,.5],c:[.3,.3,.34],g:.3});const as=ease(ss(.2,2.6,t));
 mech(xf([0,0,0],[0,0,0],2*Math.max(as,.02)),{sunA:-1.2+t*.4,moonA:-2+t*1.2,gold:ss(2.6,3.2,t)*.3});
 const r=rnd(9);for(let i=0;i<12;i++){const sx=(r()-.5)*2.5,sy=r()*1.4+.3,sz=(r()-.5)*1.5;const tx=(r()-.5)*.25,ty=.15+r()*.5,tz=(r()-.5)*.1;const p=ss(.1+i*.08,1.4+i*.1,t);if(p>=1)continue;
  gear(xf([lerp(sx,tx,ease(p)),lerp(sy,ty,ease(p)),lerp(sz,tz,ease(p))],[1.2+i,i,0]),{n:[24,32,48][i%3],r:.04+r()*.05,c:BRONZE,gold:.7,ang:t*2});}}
// 12. crank turns: pointers race; sun & moon move in the sky behind
function sCrank(t){const k=ease(ss(0,4.1,t));const E=[lerp(.8,1.0,k),lerp(1.45,1.4,k),lerp(1.35,1.1,k)],TG=[.1,1.3,0];
 env(D({eye:E,tgt:TG,fov:44,sky:[.98,.86,.7],fog:[.98,.86,.7],skyTop:[.3,.45,.78],clouds:.3,sunD:[-.6,.5,-.6],shadow:{c:[0,1,0],r:1.2}}));
 draw(BOX,{p:[0,-.5,0],s:[200,1,200],c:[.82,.78,.66],pat:6,patS:1});for(let i=0;i<8;i++)draw(CYL,{p:[-3+i*.9,0,-3.5],s:[.18,2.6,.18],c:[.92,.9,.84],pat:6});draw(BOX,{p:[0,2.7,-3.5],s:[8,.3,.5],c:[.92,.9,.84],pat:6});
 draw(BOX,{p:[0,.5,0],s:[1.2,1.0,.8],c:[.88,.84,.76],pat:6});draw(BOX,{p:[0,1.02,0],s:[1.3,.06,.9],c:[.92,.9,.84]});
 const ca=t*3.2;mech(xf([0,1.05,0],[0,.35,0],2),{crank:ca,sunA:-1.2+t*.5,moonA:-2+t*6.7,phase:t*2});
 // hand on crank
 const BN=greek(xf([.95,0,-.25],[0,-1.4,0]),{armL:[-1.3+.2*Math.sin(ca),0,-.3],elbowL:.6,head:[.35,.2,0]});
 // sky bodies (far)
 const sa=-.5+t*.06,ma=1.0+t*.45;draw(SPH,{p:[Math.cos(sa)*30-10,10+Math.sin(sa)*12,-40],s:[1.8,1.8,1.8],c:[1,.85,.4],u:1});draw(SPH,{p:[Math.cos(ma)*24-2,12+Math.sin(ma)*6,-38],s:[1.3,1.3,1.3],c:[.95,.96,1],u:1});}
// 13. moon-phase ball, phases behind
function sMoon(t){const k=ease(ss(0,2.3,t));const E=[lerp(.12,.05,k),1.18,lerp(.62,.5,k)],TG=[0,1.2,0];env({noSky:1,bg:[.06,.1,.2],fog:[.06,.1,.2],fogD:0,sky:[.9,.9,.95],gnd:[.4,.4,.45],sunC:[.9,.88,.84],sunD:[.4,.5,.8],eye:E,tgt:TG,fov:40,plP:[.4,1.6,1],plC:[1,.95,.85],plR:4,shadow:false});
 stars(60,20);useTex('moonb',MOONT);draw(SPH,{p:[0,1.2,0],r:[0,t*1.6,0],s:[.07,.07,.07],c:[1,1,1],tex:2,g:.8,gold:.4});draw(TUBE,{p:[0,1.2,0],r:[Math.PI/2,0,0],s:[.09,.02,.09],c:BRONZE,g:.7});
 for(let i=0;i<5;i++){draw(SPH,{p:[-.6+i*.3,1.55,-1.2],r:[0,1.57+(i-2)*.8,0],s:[.09,.09,.09],c:[1,1,1],tex:2,u:1});}}
// 14. eclipse: back spiral dial, the sun is covered in the sky behind
function sEclipse(t){const k=ease(ss(0,2.2,t));const E=[lerp(-.35,-.25,k),1.25,lerp(.35,.2,k)],TG=[0,1.45,-2];const ec=ss(.6,1.8,t);
 env({noSky:1,bg:mix3([.55,.7,.9],[.08,.1,.2],ec),fog:mix3([.55,.7,.9],[.08,.1,.2],ec),fogD:0,sky:[.92,.88,.82],gnd:[.45,.42,.4],sunC:[.85,.8,.7],sunD:[-.3,.6,-.7],eye:E,tgt:TG,fov:42,plP:[0,1.6,-.2],plC:[1,.9,.75],plR:3,shadow:false,bloom:.6});
 mech(xf([-.38,.62,-.9],[0,Math.PI+.15,0],2),{back:1,front:false,pa:.2+ss(0,1.6,t)*.25,hi:Math.floor(lerp(11,25,ss(0,1.6,t)))});
 draw(SPH,{p:[.6,2.9,-8],s:[.7,.7,.7],c:[1,.82,.4],u:1});draw(SPH,{p:[.6,2.9,-8],s:[.95,.95,.95],c:[1,.9,.6],u:1,a:.35*ec,add:1,noInk:1});draw(SPH,{p:[lerp(-1.2,.6,ease(ec)),lerp(2.5,2.9,ease(ec)),-7.6],s:[.69,.69,.69],c:[.05,.05,.08],u:1,noInk:1});}
// 15. Olympia: the games dial
function sOly(t){const k=ease(ss(0,2.8,t));const E=[lerp(-4,-2.6,k),lerp(2.2,1.9,k),lerp(6.4,5.2,k)],TG=[0,1.5,0];env(D({eye:E,tgt:TG,fov:46,sky:[.94,.88,.76],fog:[.94,.88,.76],skyTop:[.3,.55,.9],shadow:{c:[0,0,0],r:8}}));
 draw(BOX,{p:[0,-.5,0],s:[200,1,200],c:[.58,.66,.38],pat:1,patS:1});draw(BOX,{p:[0,-.48,0],s:[40,1,5],c:[.86,.76,.58],pat:7,patS:1});for(const sd of[-1,1])draw(BOX,{p:[0,0,sd*4.2],r:[sd*.35,0,0],s:[40,1.6,3],c:[.5,.62,.34],pat:1,patS:1});
 for(let i=0;i<4;i++){const x=lerp(-2.6,2.2,t/2.85)+i*.5;person(xf([x,0,-1.4+i*.8],[0,Math.PI/2,0]),{coat:[.9,.88,.82],jacket:false,noVneck:1,shortSleeve:1,pants:[.9,.88,.82],shirt:[.9,.88,.82],shoes:SKINS[i%2?1:0],skin:SKINS[i%2?1:0],hair:HAIRS[i],walk:1.5,phase:t*10+i,seed:80+i});}
 for(let i=0;i<9;i++)person(xf([-6+i*1.5,.65,-4.3],[.3,0,0]),{sit:1,coat:[[.9,.88,.82],[.6,.3,.25],[.3,.4,.6]][i%3],jacket:false,seed:90+i,head:[0,.6*Math.sin(t+i),0],armR:i%3==0?[-2.6,0,.3]:undefined,elbowR:.2});
 for(let i=0;i<6;i++)tree(xf([-14+i*5.5,0,-9]),1.5,undefined,'broad');
 // floating olympiad dial (4 years)
 const DP=xf([-.2,2.55,1.2],[0,-.45,0]);draw(CYL,{P:DP,r:[Math.PI/2,0,0],p:[0,0,-.07],s:[.6,.06,.6],c:BRONZE,g:.7});useTex('olyd',OLYD);draw(QUAD,{P:DP,p:[0,0,.0],s:[1.1,1.1,1],c:[1,1,1],tex:3,u:1,noInk:1});
 const pa=Math.floor(ss(.4,2.4,t)*3.999)*Math.PI/2*-1+-(ss(.4,2.4,t)*3.999%1>.8?ease((ss(.4,2.4,t)*3.999%1-.8)/.2):0)*Math.PI/2;draw(BOX,{P:cxf(DP,xf([0,0,.03],[0,0,pa])),p:[0,.2,0],s:[.04,.4,.02],c:[1,.82,.3],g:.8,gold:.8});}
const OLYD=mkCanvas(512,512,(g,w,h)=>{g.fillStyle='#c99a45';g.beginPath();g.arc(256,256,250,0,6.283);g.fill();g.strokeStyle='#5a3a10';g.lineWidth=10;g.stroke();
 g.lineWidth=6;for(let i=0;i<4;i++){const a=i/4*6.283-Math.PI/4;g.beginPath();g.moveTo(256,256);g.lineTo(256+Math.cos(a)*250,256+Math.sin(a)*250);g.stroke();}
 g.fillStyle='#3a2408';g.font='700 40px Cinzel';g.textAlign='center';g.textBaseline='middle';['OLYMPIA','NEMEA','ISTHMIA','PYTHIA'].forEach((n,i)=>{const a=i/4*6.283-Math.PI/2;g.save();g.translate(256+Math.cos(a)*150,256+Math.sin(a)*150);g.fillText(n,0,0);g.restore();});
 g.fillStyle='#5a3a10';g.beginPath();g.arc(256,256,22,0,6.283);g.fill();});
// 16. hidden text glows as the scan passes
function sText(t){const k=ease(ss(0,4.5,t));const E=[lerp(-.2,.2,k),lerp(.1,.06,k),lerp(1.05,.85,k)],TG=[lerp(-.08,.08,k),0,0];env({noSky:1,bg:[.08,.1,.12],fog:[.08,.1,.12],fogD:0,sky:[.9,.9,.85],gnd:[.4,.4,.4],sunC:[.7,.7,.65],sunD:[.2,.5,.9],eye:E,tgt:TG,fov:40,plP:[0,.4,.6],plC:[1,.9,.7],plR:3,shadow:false,bloom:.5,dof:[Math.hypot(...sub(E,TG)),.25]});
 drawText(ss(.2,4.2,t));dynTex('txt',TEXTP);draw(BOX,{p:[0,0,-.012],s:[1.0,.64,.02],c:CORR2});draw(QUAD,{p:[0,0,.0],s:[.98,.62,1],c:[1,1,1],tex:3,u:1,noInk:1});}
// 17. the exhibit: fragments on a turning plinth
function sExhibit(t){const a=.6-t*.25;const R=lerp(2.4,1.9,ease(ss(0,2.1,t)));const E=[Math.sin(a)*R,1.45,Math.cos(a)*R],TG=[0,1.12,0];
 env(IN({eye:E,tgt:TG,fov:42,sky:[.7,.72,.8],sunC:[.5,.5,.55],fog:[.16,.2,.28],plP:[0,2.6,.6],plC:[1,.88,.66],plR:4,shadow:{c:[0,1,0],r:1.2},bloom:.3}));pedestalRoom();plinth(xf([0,0,0]),1.0);
 draw(BOX,{p:[0,1.25,0],s:[.62,.5,.62],c:[.85,.95,1],a:.12,u:1,noInk:1,noShadow:1});const P=xf([0,1.06,0],[0,t*.3,0]);
 lump(cxf(P,xf([-.08,0,0],[0,0,.3])),.15,{gold:.6,seed:1});lump(cxf(P,xf([.1,0,.05],[0,1,-.2])),.08,{gold:.6,seed:2});lump(cxf(P,xf([0,0,-.12],[0,2,.1])),.06,{gold:.6,seed:3});
 gear(cxf(P,xf([-.08,.09,0],[-.7,0,.3])),{n:48,r:.06,c:mix3(CORR,BRONZE,.4),gold:.6});
 for(const x of[-2.4,2.4]){plinth(xf([x,0,-1.8]),.9);amphora(xf([x,.93,-1.8]),.7);}draw(CONE,{p:[0,3.4,.0],r:[Math.PI,0,0],s:[.6,1.2,.6],c:[1,.95,.8],u:1,a:.08,add:1,noInk:1,noShadow:1});}
// 18. the gap: a long gallery of empty plinths, a medieval clock at the far end
const CLOCKF=mkCanvas(512,512,(g,w,h)=>{g.fillStyle='#1d3a6a';g.beginPath();g.arc(256,256,250,0,6.283);g.fill();g.strokeStyle='#e8c060';g.lineWidth=10;g.stroke();
 g.fillStyle='#e8c060';g.font='700 34px Cinzel';g.textAlign='center';g.textBaseline='middle';for(let i=0;i<24;i++){const a=i/24*6.283-1.57;g.fillText(['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][i%12],256+Math.cos(a)*215,256+Math.sin(a)*215);}
 g.strokeStyle='#e8c060';g.lineWidth=4;g.beginPath();g.arc(256,256,180,0,6.283);g.stroke();g.beginPath();g.arc(256,300,110,0,6.283);g.stroke();g.fillStyle='#f4d27a';g.beginPath();g.arc(256,256,22,0,6.283);g.fill();g.beginPath();g.moveTo(256,256);g.lineTo(380,150);g.lineWidth=10;g.strokeStyle='#f4d27a';g.stroke();});
function sGap(t){const k=ease(ss(0,5.3,t));const z=lerp(6,-24,k);const E=[.6,1.6,z],TG=[0,1.5,z-8];
 env(IN({eye:E,tgt:TG,fov:44,fog:[.2,.22,.3],fogD:.025,sky:[.75,.75,.82],sunC:[.55,.55,.6],plP:[0,3,z-3],plC:[1,.9,.72],plR:9,shadow:false}));
 draw(BOX,{p:[0,-.5,-20],s:[8,1,80],c:[.76,.72,.66],pat:6,patS:1.2});for(const sd of[-1,1])draw(BOX,{p:[sd*3.2,3,-20],s:[.3,7,80],c:[.24,.28,.38],pat:6,patS:.8});
 for(let i=0;i<14;i++){const zz=-i*3.2;for(const sd of[-1,1]){plinth(xf([sd*1.8,0,zz]),.9);}draw(BOX,{p:[0,5.5,zz],s:[6,.2,.3],c:[.5,.4,.3]});}
 // first plinth (ancient) has the mechanism
 lump(xf([1.8,.95,0]),.12,{gold:.5,seed:1});
 // medieval clock tower face at far end
 useTex('clockf',CLOCKF);draw(BOX,{p:[0,3,-44.5],s:[6.4,8,1],c:[.6,.52,.42],pat:3,patS:1});draw(CYL,{p:[0,3.2,-43.95],r:[Math.PI/2,0,0],s:[2.4,.1,2.4],c:[.85,.7,.35],g:.6,gold:ss(3.5,5,t)});draw(QUAD,{p:[0,3.2,-43.75],s:[4.4,4.4,1],c:[1,1,1],tex:3,u:1,noInk:1});
 if(t>.3)camPlaque(E,TG,2.3,0,-.08,.18,Math.floor(ss(.4,4.8,t)*1000+.001),4,'YEARS');}
// 19. someone knew: an ancient Greek workshop
function sWorkshop(t){const k=ease(ss(0,2.2,t));const E=[lerp(2.4,2.0,k),lerp(1.75,1.6,k),lerp(2.6,2.2,k)],TG=[-.05,1.1,-.6];
 env(IN({eye:E,tgt:TG,fov:44,sky:[.86,.8,.7],sunC:[.8,.72,.6],sunD:[-.6,.6,.5],fog:[.55,.48,.38],plP:[.4,2.4,.8],plC:[.9,.8,.62],plR:6,shadow:{c:[0,.8,-.3],r:2.5}}));
 draw(BOX,{p:[0,-.5,0],s:[14,1,14],c:[.72,.62,.48],pat:6,patS:1.4});draw(BOX,{p:[0,2.4,-2.0],s:[10,5,.2],c:[.92,.86,.74],pat:6});draw(BOX,{p:[-2.6,2.4,0],s:[.2,5,8],c:[.9,.84,.72],pat:6});
 draw(BOX,{p:[.8,2.2,-1.92],s:[1.4,1.6,.05],c:[1,.95,.82],u:1,noInk:1});
 bench(xf([0,0,-.6]),1.6,.8);mech(xf([.35,.84,-.7],[0,-.3,0],1.6),{sunA:-1,moonA:2});for(let i=0;i<4;i++)gear(xf([-.4+i*.14,.85,-.45],[0,i,0]),{n:[24,32,40,48][i],r:.035+i*.008,c:BRONZE,gold:.3});
 for(let i=0;i<5;i++)draw(BOX,{p:[-.6+i*.07,.84,-.9],r:[0,.2*i,0],s:[.015,.015,.18],c:[.4,.4,.42]});amphora(xf([-1.8,0,-1.4]),1.2);
 greek(cxf(xf([-.15,0,-1.3]),xf([0,0,0]),{gold:.3}),{lean:.4,armR:[-.8,0,.15],elbowR:1.0,armL:[-.8,0,-.15],elbowL:1.0,head:[.45,.2*Math.sin(t*1.5),0]});
 for(let i=0;i<6;i++){const ph=(t*.15+i/6)%1;draw(SPHL,{p:[.8+Math.sin(i*2)*.4,1+ph*1.6,-1+Math.cos(i)*.3],s:[.006,.006,.006],c:[1,.95,.8],u:1,a:.6,noInk:1,noShadow:1,id:0});}}
// 20. that knowledge sank: the box tumbles down to the seabed
function sSink(t){const k=ease(ss(0,2.5,t));const y=lerp(5.2,.25,ease(ss(0,2.3,t)));const E=[lerp(1.4,2.2,k),lerp(4.6,1.6,k),lerp(2.8,3.2,k)],TG=[0,lerp(4.0,.6,k),-.3];
 env(Object.assign({},UW,{bg:mix3([.12,.42,.55],[.05,.18,.28],k),fog:mix3([.12,.42,.55],[.05,.18,.28],k),eye:E,tgt:TG,fov:44,desat:lerp(.1,.55,k),shadow:{c:[0,0,0],r:5}}));seabed(t);shafts(t,[0,6,-1]);
 mech(xf([0,y,-.3],[t*.7,t*.4,.3],2.2),{sunA:-1,moonA:2,gold:.5*(1-k)});bubbles(t,[0,y+.5,-.3],10);}
// 21. the archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 lump(xf([.35,.94,1.2]),.1,{seed:1});gear(xf([-.3,.95,1.25],[0,.4,0]),{n:40,r:.08,c:mix3(CORR,BRONZE,.5)});}
// ---------- timeline ----------
const S=[[0,1.9,sGlobe],[1.9,6.75,sStorm],[6.75,10.7,sDive],[10.7,14.3,sHaul],[14.3,17.4,sLump],[17.4,22.0,sMuseum],[22.0,24.7,sCrack],[24.7,28.0,sGears],[28.0,32.35,sThirty],[32.35,33.7,sWhat],[33.7,37.1,sScan],[37.1,40.8,sBuild],[40.8,45.0,sCrank],[45.0,47.35,sMoon],[47.35,49.55,sEclipse],[49.55,52.4,sOly],[52.4,57.0,sText],[57.0,59.1,sExhibit],[59.1,64.5,sGap],[64.5,66.75,sWorkshop],[66.75,69.3,sSink],[69.3,76.5,sArchive]];
const END=76.5;
const YP=y=>(y+200)/2230;
const RIB=[[2.0,YP(1900),'1900'],[17.5,YP(1902),'1902'],[33.8,YP(2005),'1950s – 2000s'],[37.2,YP(-100),'c. 100 BC'],[59.4,YP(1350),'1300s AD'],[64.6,YP(-100),'c. 100 BC']];
function overlays(T,fn,lt){
 badge('ANTIKYTHERA','GREECE · 1900',LON,LAT,T,ss(1.8,2.3,T)*(1-ss(69.0,69.3,T)));
 ribbon(T,RIB,['200 BC','2030'],ss(1.8,2.3,T)*(1-ss(69.0,69.3,T)));
 if(fn===sGlobe)bigText([['1900',120,GOLD]],.2,1.85,T,560);
 seal(1,'THE WRECK',2.0,T);seal(2,'THE ANSWER',37.2,T);seal(3,'THE MYSTERY',57.1,T);
 if(fn===sStorm)tag('SPONGE DIVERS, 1900',W/2,420,3.3,6.6,T,{size:38});
 if(fn===sDive)tag('A 2,000-YEAR-OLD WRECK',W/2,420,7.2,10.6,T,{size:36});
 if(fn===sHaul)tag('BRONZE STATUES',W/2,420,11.0,14.2,T,{size:40});
 if(fn===sLump)tag('A CORRODED LUMP',W/2,420,14.6,17.3,T,{size:40});
 if(fn===sMuseum)tag('NATIONAL MUSEUM, ATHENS',W/2,420,17.8,21.9,T,{size:34});
 if(fn===sGears)tag(T<25.9?'A GEAR':T<27.0?'ANOTHER':'AND ANOTHER',W/2,420,24.8,27.95,T,{size:42});
 if(fn===sThirty&&lt>2.2)tag('EACH TOOTH ≈ 1 MILLIMETRE',W/2,420,30.4,32.3,T,{size:32,f:MF});
 if(fn===sWhat)tag('WHAT WAS IT?',W/2,420,32.45,33.65,T,{size:44});
 if(fn===sScan)tag('X-RAYS & CT SCANS',W/2,420,34.0,37.0,T,{size:40});
 if(fn===sBuild)tag('A COMPUTER OF THE SKY',W/2,420,38.3,40.75,T,{size:38});
 if(fn===sCrank){tag('TURN THE HANDLE...',W/2,420,41.0,42.8,T,{size:38});tag('SUN & MOON POSITIONS',W/2,420,42.9,44.95,T,{size:36});}
 if(fn===sMoon)tag('MOON PHASE',W/2,420,45.2,47.3,T,{size:42});
 if(fn===sEclipse)tag('ECLIPSE PREDICTIONS',W/2,420,47.5,49.5,T,{size:38});
 if(fn===sOly)tag('OLYMPIC GAMES DIAL',W/2,420,49.7,52.35,T,{size:38});
 if(fn===sText){tag('HIDDEN ENGRAVED TEXT',W/2,420,52.6,55.4,T,{size:36});tag('A USER MANUAL',W/2,420,55.5,56.95,T,{size:42});}
 if(fn===sExhibit)museum('ANTIKYTHERA MECHANISM','82 fragments, Athens','built over 2,000 years ago',W/2+40,1010,57.5,59.05,T,'l');
 if(fn===sGap)tag('NOTHING LIKE IT FOR 1,000+ YEARS',W/2,420,59.5,64.4,T,{size:30,f:MF});
 if(fn===sWorkshop)tag('SOMEONE KNEW HOW',W/2,420,64.7,66.7,T,{size:40});
 if(fn===sArchive){archiveCard([['TODAY'],'Its 82 surviving pieces are kept','in a museum in Athens, Greece.','Scientists are still decoding','them, more than 120 years later.'],69.6,T);outro(74.6,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
