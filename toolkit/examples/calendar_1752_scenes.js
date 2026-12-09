// ===== THE 11 DAYS BRITAIN DELETED (1752) — HistoryWithinSeconds =====
const SUBS=window.SUBS_DATA;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1]},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
function G(P,g){return Object.assign({},P,{gold:g||0});}
const E_=(B,o)=>Object.assign({},B,o);
const SUN={sky:[.9,.9,.92],gnd:[.55,.52,.45],sunC:[1,.95,.84],sunD:[-.4,.78,.55],fog:[.86,.88,.92],fogD:.003,skyTop:[.28,.55,.92],clouds:.35,toon:.12};
const IN=o=>Object.assign({noSky:1,sky:[.84,.8,.74],gnd:[.5,.44,.38],sunC:[.75,.7,.62],sunD:[-.3,.85,.4],fog:[.4,.36,.32],fogD:.008,plC:[1,.9,.72],plR:9,toon:.12},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.5)*2.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
let GK='';function ground(key,hf,c,box,pat,ps){if(GK!==key){setGrid(box[0],box[1],box[2],box[3],hf);GK=key;}draw(GRID,{c:c||[.5,.6,.3],pat:pat||1,patS:ps||1.1});}
const WOOD=[.5,.34,.2],PAPER=[.96,.93,.85],FLAME=[1,.78,.35];
// ---------- people ----------
const SLEEPER={coat:[.94,.92,.88],shirt:[.95,.93,.9],pants:[.94,.92,.88],shoes:[.85,.8,.75],hair:[.35,.24,.14],hat:'cap',hatc:[.92,.9,.86],jacket:false,seed:5};
const GEO=[{coat:[.2,.26,.42],shirt:[.95,.93,.88],pants:[.82,.78,.66]},{coat:[.45,.18,.15],shirt:[.95,.93,.88],pants:[.3,.26,.22]},{dress:[.35,.45,.6],hat:'wrap',hatc:[.95,.93,.88]},{coat:[.3,.36,.25],shirt:[.9,.86,.78],pants:[.35,.3,.25],hat:'bowler',hatc:[.15,.13,.12]},{dress:[.62,.35,.3],hat:'wrap',hatc:[.92,.88,.8]},{coat:[.4,.32,.22],shirt:[.88,.82,.7],pants:[.3,.28,.25],jacket:false}];
function geo(P,i,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({shoes:[.12,.1,.08],hair:HAIRS[i%4],seed:20+i*3,longcoat:1},GEO[i%6],o));}
// ---------- textures ----------
const TEXC=new Map();
function tileTex(top,num,style){const key='t|'+top+'|'+num+'|'+style;if(!TEXC.has(key)){TEXC.set(key,mkCanvas(256,256,(g,w,h)=>{const gold=style==='gold',dim=style==='dim';
 g.fillStyle=gold?'#ffe2a0':dim?'#cfc8bb':'#f7f1e3';g.fillRect(0,0,w,h);g.fillStyle=gold?'#c98a12':dim?'#6e6a64':'#0E1B2C';g.fillRect(0,0,w,62);
 g.fillStyle='#f7f1e3';g.font='700 34px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText(top,w/2,33);
 g.fillStyle=gold?'#5a3a05':dim?'#8a847a':'#1d1a16';g.font=`700 ${String(num).length>3?92:130}px Cinzel`;g.fillText(num,w/2,158);
 g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=6;g.strokeRect(3,3,w-6,h-6);}));}return key;}
// tile: P at bottom-centre, faces +z; 1 x 1 unit
function tile(P,top,num,style,o){o=o||{};const key=tileTex(top,num,style);draw(BOX,{P,p:[0,.5,-.04],s:[1,1,.08],c:style==='gold'?[.95,.75,.35]:[.9,.86,.78],gold:o.gold||0});
 useTex(key,TEXC.get(key));draw(QUAD,{P,p:[0,.5,.002],s:[.96,.96,1],c:[1,1,1],tex:3,noInk:1,gold:o.gold||0});}
function textTex(key,w,h,f){if(!TEXC.has(key))TEXC.set(key,mkCanvas(w,h,f));useTex(key,TEXC.get(key));}
// wall calendar page (big): shows weekday + day
function wallCal(P,wd,day,g){const key='wc|'+wd+'|'+day;textTex(key,300,400,(c,w,h)=>{c.fillStyle='#f7f1e3';c.fillRect(0,0,w,h);c.fillStyle='#0E1B2C';c.fillRect(0,0,w,70);c.fillStyle='#f7f1e3';c.font='700 34px Cinzel';c.textAlign='center';c.textBaseline='middle';c.fillText('SEPT 1752',w/2,37);
 c.fillStyle='#1d1a16';c.font='700 36px Montserrat';c.fillText(wd,w/2,120);c.font='700 190px Cinzel';c.fillStyle=g?'#b37a10':'#1d1a16';c.fillText(day,w/2,265);});
 draw(BOX,{P,p:[0,0,-.02],s:[.66,.86,.03],c:[.4,.28,.18]});draw(QUAD,{P,p:[0,0,.001],s:[.6,.8,1],c:[1,1,1],tex:3,noInk:1,gold:g||0});}
// parchment map of the Atlantic (lon -100..45, lat 20..65)
const MAPC=mkCanvas(2048,640,(g,w,h)=>{g.fillStyle='#e9dcbc';g.fillRect(0,0,w,h);g.fillStyle='#bcd3d6';g.fillRect(0,0,w,h);
 const X=lo=>(lo+100)/145*w,Y=la=>(65-la)/45*h;g.fillStyle='#efe3c8';g.strokeStyle='#6b5a3e';g.lineWidth=3;
 LAND.forEach(poly=>{g.beginPath();poly.forEach(([x,y],i)=>{i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y));});g.closePath();g.fill();g.stroke();});
 g.strokeStyle='rgba(80,90,100,.25)';g.lineWidth=2;for(let lo=-90;lo<=40;lo+=15){g.beginPath();g.moveTo(X(lo),0);g.lineTo(X(lo),h);g.stroke();}for(let la=25;la<=60;la+=10){g.beginPath();g.moveTo(0,Y(la));g.lineTo(w,Y(la));g.stroke();}
 g.strokeStyle='#8a6a2a';g.lineWidth=14;g.strokeRect(7,7,w-14,h-14);});
const MW=16,MH=5;function mpos(lon,lat){return[-MW/2+(lon+100)/145*MW,0,-MH/2+(65-lat)/45*MH];}
function mapTable(){draw(BOX,{p:[0,-.2,0],s:[MW+1.2,.4,MH+1.2],c:WOOD,pat:2,patS:1});useTex('map',MAPC);draw(QUAD,{p:[0,.003,0],r:[-Math.PI/2,0,0],s:[MW,MH,1],c:[.95,.93,.9],tex:3,u:1,noInk:1});
 draw(BOX,{p:[0,-.5,0],s:[60,.2,40],c:[.42,.3,.22],pat:2,patS:1.5});}
function glow(lon,lat,r,a,c){if(a<=0)return;const p=mpos(lon,lat);draw(CYL,{p:[p[0],.01,p[2]],s:[r,.01,r],c:c||[1,.7,.15],u:1,a:a*.55,noInk:1,noShadow:1});draw(TUBE,{p:[p[0],.0,p[2]],s:[r,.03,r],c:[.95,.6,.1],u:1,a,noInk:1,noShadow:1});}
function pin(lon,lat,h,c,g){const p=mpos(lon,lat);draw(CYL,{p:[p[0],0,p[2]],s:[.025,h,.025],c:[.3,.25,.2]});draw(SPH,{p:[p[0],h,p[2]],s:[.09,.09,.09],c:c||[1,.71,.18],gold:g||0});}
// clock face
const CLOCKC=mkCanvas(512,512,(g,w,h)=>{g.fillStyle='#f7f1e3';g.beginPath();g.arc(256,256,250,0,7);g.fill();g.strokeStyle='#3a2a18';g.lineWidth=10;g.stroke();
 g.fillStyle='#1d1a16';g.font='700 54px Cinzel';g.textAlign='center';g.textBaseline='middle';const R=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];
 R.forEach((s,i)=>{const a=i/12*Math.PI*2-Math.PI/2;g.fillText(s,256+Math.cos(a)*195,256+Math.sin(a)*195);});
 for(let i=0;i<60;i++){const a=i/60*Math.PI*2;g.lineWidth=i%5?2:6;g.beginPath();g.moveTo(256+Math.cos(a)*238,256+Math.sin(a)*238);g.lineTo(256+Math.cos(a)*(i%5?226:214),256+Math.sin(a)*(i%5?226:214));g.stroke();}});
// ---------- sets ----------
function bedroom(o){o=o||{};draw(BOX,{p:[0,-.1,0],s:[8,.2,8],c:[.55,.38,.24],pat:2,patS:1.3});draw(BOX,{p:[0,1.6,-2.5],s:[8,3.4,.2],c:o.wall||[.55,.62,.55],pat:6,patS:2});draw(BOX,{p:[-2.6,1.6,0],s:[.2,3.4,8],c:o.wall||[.55,.62,.55],pat:6,patS:2});
 draw(BOX,{p:[0,.5,-2.38],s:[8,1,.05],c:[.92,.9,.84]});draw(BOX,{p:[-2.48,.5,0],s:[.05,1,8],c:[.92,.9,.84]});
 // bed
 draw(BOX,{p:[0,.3,-1.0],s:[1.6,.3,2.2],c:[.45,.28,.16],pat:2,patS:3});draw(BOX,{p:[0,.52,-1.0],s:[1.5,.16,2.1],c:[.96,.95,.92]});draw(BOX,{p:[0,.95,-2.15],s:[1.7,1.3,.1],c:[.45,.28,.16],pat:2,patS:3});
 for(const sx of[-.8,.8])for(const sz of[-2.1,.1])draw(CYL,{p:[sx,0,sz],s:[.05,sz<-2?1.9:.9,.05],c:[.45,.28,.16]});
 draw(SPH,{p:[0,.66,-1.75],s:[.5,.1,.22],c:[.98,.97,.95],noInk:1});if(!o.noBlanket)draw(BOX,{p:[0,.86,-.45],s:[1.55,.12,1.3],c:o.blanket||[.62,.3,.25],pat:6,patS:4});else draw(BOX,{p:[.2,.63,-.4],r:[0,.3,0],s:[1.2,.1,1.0],c:o.blanket||[.62,.3,.25],pat:6,patS:4});
 // side table + candle
 draw(BOX,{p:[1.25,.35,-1.9],s:[.6,.7,.5],c:[.45,.28,.16],pat:2,patS:3});draw(CYL,{p:[1.25,.7,-1.9],s:[.08,.02,.08],c:[.75,.6,.3],g:.8});draw(CYL,{p:[1.25,.72,-1.9],s:[.03,.2,.03],c:[.96,.94,.88]});
 if(o.candle)draw(SPH,{p:[1.25,.97,-1.9],s:[.025,.05,.025].map(v=>v*(1+.15*Math.sin(TIME*19))),c:FLAME,u:1,noInk:1,noShadow:1});
 // window
 draw(BOX,{p:[-2.47,1.8,-.5],s:[.06,1.5,1.1],c:[.92,.9,.84]});draw(BOX,{p:[-2.44,1.8,-.5],s:[.04,1.34,.94],c:o.night?[.08,.1,.22]:[.85,.9,1],u:1,noInk:1});
 draw(BOX,{p:[-2.42,1.8,-.5],s:[.03,1.34,.04],c:[.92,.9,.84]});draw(BOX,{p:[-2.42,1.8,-.5],s:[.03,.04,.94],c:[.92,.9,.84]});
 wallCal(xf([1.3,1.8,-2.38]),o.wd,o.day,o.calG);}
function london(hf){ground('lon',hf||((x,z)=>0),[.42,.5,.32],[-80,80,-80,80],1,1);road(-40,2,40,2,4,null,[.5,.48,.45]);
 const H=[[-14,-6,'brick',[.62,.32,.24]],[-8.5,-6,'brick',[.55,.3,.22]],[-3,-6,'plaster',[.9,.86,.76]],[2.5,-6,'brick',[.6,.36,.26]],[8,-6,'brick',[.5,.28,.2]],[13.5,-6,'plaster',[.88,.84,.72]],[-11,10,'brick',[.58,.3,.22]],[-5,10,'plaster',[.86,.82,.7]],[1,10,'brick',[.6,.34,.24]],[7,10,'brick',[.52,.3,.22]]];
 H.forEach(([x,z,st,c],i)=>house(xf([x,0,z],[0,z>0?Math.PI:0,0]),{w:5,d:5,floors:2,style:st,wall:c,roof:[.3,.3,.33],trim:[.95,.93,.88]}));
 for(let i=0;i<5;i++)lamppost(xf([-12+i*6,0,-1.2]));}
// orbit set
function orbitSet(){env_keep=1;}
function sunBall(){draw(SPH,{p:[0,0,0],s:[1.3,1.3,1.3],c:[1,.85,.4],u:1,noInk:1});}
function ring(R,c,a){for(let i=0;i<120;i++){const an=i/120*Math.PI*2;draw(SPHL,{p:[Math.cos(an)*R,0,Math.sin(an)*R],s:[.035,.035,.035],c:c||[.7,.75,.9],u:1,a:a||1,noInk:1,noShadow:1});}}
function earthAt(an,R){const p=[Math.cos(an)*R,0,Math.sin(an)*R];globe3D(xf(p,[0,0,0],.45),0,30,TIME*2,0);return p;}
function blossom(x,z,k){draw(CYL,{p:[x,0,z],s:[.18*k,2.2*k,.18*k],c:[.4,.28,.18],pat:2,patS:4});const r=rnd(Math.round(x*7+z*3+50));
 for(let i=0;i<9;i++){const a=i/9*6.28,e=r()*.8;draw(SPH,{p:[x+Math.cos(a)*1.0*k,(2.6+e*.9)*k,z+Math.sin(a)*1.0*k],s:[.9*k,.75*k,.9*k],c:[.4,.6,.3],pat:1,patS:3});}
 draw(SPH,{p:[x,3.3*k,z],s:[1.1*k,.9*k,1.1*k],c:[.42,.62,.32],pat:1,patS:3});for(let i=0;i<46;i++){const a=r()*6.28,e=r()*1.3-.2;draw(SPH,{p:[x+Math.cos(a)*1.55*k*Math.cos(e),(3.0+Math.sin(e)*1.1)*k,z+Math.sin(a)*1.55*k*Math.cos(e)],s:[.14*k,.14*k,.14*k],c:[1,.8,.88],noInk:1});}}
function road(x0,z0,x1,z1,w,hfn,c){const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz),n=Math.ceil(L/.7);for(let i=0;i<n;i++){const t=(i+.5)/n;const x=x0+dx*t,z=z0+dz*t;draw(BOX,{p:[x,(hfn?hfn(x,z):0)-.02,z],r:[0,Math.atan2(dx,dz),0],s:[w,.14,L/n+.25],c:c||[.62,.54,.42],pat:7,patS:1.2,noShadow:1,noInk:1});}}
// ================= SCENES =================
function sGlobe(t){const k=ease(ss(0,1.25,t));env({...SPACE,eye:[0,0,lerp(6.2,3.6,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),-.13,51.5,(1-k)*2.0,ss(.4,1.0,t));stars(90,40);}
// 1. going to sleep on Wednesday 2 September (night, candle out)
function sBed(t){const k=ease(ss(0,2.4,t));const E=[lerp(2.5,2.1,k),lerp(2.3,2.1,k),lerp(2.4,1.9,k)],TG=[.3,.8,-1.2];const lit=t<1.3?1:0;
 env(IN({eye:E,tgt:TG,fov:46,plP:[1.25,1.1,-1.6],plR:lit?6:2.5,plC:[1,.78,.45],sky:lit?[.42,.38,.4]:[.22,.24,.36],gnd:[.25,.22,.24],sunC:[.25,.3,.5],fog:[.05,.05,.1],fogD:.02,shadow:{c:[0,0,-1],r:3}}));
 bedroom({wd:'WEDNESDAY',day:'2',night:1,candle:lit,calG:.35});
 person(xf([.0,.74,-.05],[-Math.PI/2,0,0]),Object.assign({},SLEEPER,{armR:[-.15,0,.12],elbowR:.4,armL:[-.15,0,-.12],elbowL:.4}));
 if(!lit&&t<2.2){const q=(t-1.3)/.9;for(let i=0;i<5;i++)draw(SPH,{p:[1.25+Math.sin(q*6+i)*.05,1.0+q*.5+i*.06,-1.9],s:[.03+q*.04,.03+q*.04,.03+q*.04],c:[.8,.8,.8],a:.4*(1-q),noInk:1,noShadow:1});}}
// 2. ...and waking up on Thursday the 14th (sunlight)
function sWake(t){const k=ease(ss(0,1.67,t));const E=[lerp(-.6,-.3,k),lerp(1.8,1.7,k),lerp(2.6,2.2,k)],TG=[1.0,1.2,-1.4];const up=ease(ss(.2,1.2,t));
 env(IN({eye:E,tgt:TG,fov:46,plP:[-1.8,2.0,-.5],plR:8,plC:[1,.93,.75],sky:[.92,.9,.86],sunC:[.9,.85,.7],shadow:{c:[0,0,-1],r:3}}));
 bedroom({wd:'THURSDAY',day:'14',calG:.6,noBlanket:1});draw(BOX,{p:[-1.6,1.2,-.5],r:[0,0,.6],s:[2.2,.05,1.0],c:[1,.95,.8],u:1,a:.18,add:1,noInk:1,noShadow:1});
 const st=ease(ss(.5,1.3,t));person(xf([lerp(1.0,1.15,st),lerp(.05,0,st),lerp(-1.0,-.6,st)],[0,lerp(Math.PI/2,Math.PI*.82,st),0]),Object.assign({},SLEEPER,{sit:st<.5?1:0,armR:[-1.9*up,0,.2],elbowR:1.6,armL:[-.3,0,-.1],elbowL:.3,head:[-.15*st,0,0],mouthO:st>.7?1:0}));}
// 3. close-up: pages 3..13 fly off, 14 lands
function sFlip(t){const k=ease(ss(0,1.71,t));const E=[lerp(1.0,1.2,k),1.85,lerp(-.4,-.9,k)],TG=[1.3,1.8,-2.38];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,2.4,-.5],plR:6,plC:[1,.93,.75],sky:[.92,.9,.86],shadow:false}));bedroom({wd:'THURSDAY',day:'14',calG:t>1.2?.6:0});
 const n=Math.floor(ss(0,1.1,t)*12);for(let i=n;i<12;i++){if(i>=11)break;const d=i+3;const key='wc|'+'?'+'|'+d;wallCal(xf([1.3,1.8,-2.36+.0005*(11-i)]),'',String(d),0);}
 for(let j=0;j<4;j++){const ph=(t*11-j)/1;const q=(ph%1+1)%1;if(t>1.1)break;draw(BOX,{p:[1.3+q*.8,1.8-q*q*1.2,-2.3+q*.6],r:[q*2,q*3,q*1.5],s:[.6,.8,.005],c:PAPER,noInk:1});}}
// 4. 1752, London
function sLondon(t){const k=ease(ss(0,1.64,t));const E=[lerp(-17,-14,k),lerp(2.2,4.4,k),lerp(1.2,1.6,k)],TG=[0,2.2,lerp(1.4,1.0,k)];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,-2],r:16}}));london();
 for(let i=0;i<4;i++)geo(xf([-6+i*2.6+t*1.1*(i%2?1:-1),0,.8+(i%2)*1.6],[0,i%2?Math.PI/2:-Math.PI/2,0]),i,{walk:1,phase:TIME*6.5+i});
 cart(xf([3-t*1.4,0,3.2],[0,-Math.PI/2,0]));}
// 5. Britain and its American colonies (map)
function sMap(t){const k=ease(ss(0,3.6,t));const cx_=lerp(2.6,-4.4,k);const E=[cx_+.6,lerp(7.5,8.0,k),6.2],TG=[cx_,0,-.2];
 env(IN({eye:E,tgt:TG,fov:40,plP:[cx_,5,2],plR:14,plC:[1,.95,.85],sky:[.9,.86,.8],shadow:{c:[cx_,0,0],r:6}}));mapTable();
 const a1=ss(.1,.6,t),a2=ss(1.8,2.4,t);glow(-2,54,.75,.55*a1);glow(-77,38,1.0,.55*a2);glow(-72,42,.7,.45*a2);glow(-80,34,.7,.45*a2);pin(-.13,51.5,.55,null,.6);pin(-75.2,40,.55,null,.6*a2);
 const q=ss(.4,3.3,t);const sp=[lerp(1.2,-3.2,q),.08,lerp(-.2,.3,q)];draw(BOX,{p:sp,r:[0,-1.65,0],s:[.32,.1,.1],c:[.45,.3,.2]});draw(PRISM,{p:[sp[0],.13,sp[2]],r:[0,-1.65,0],s:[.2,.25,.02],c:PAPER});}
// 6. eleven days, deleted by law: September 1752 tiles
const SEPWD=['TUE','WED','THU','FRI','SAT','SUN','MON'];
function sDeleted(t){const k=ease(ss(0,2.9,t));const E=[lerp(.3,0,k),lerp(3.4,3.1,k),lerp(20.5,18.5,k)],TG=[0,2.9,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,5,4],plR:14,plC:[1,.95,.85],sky:[.88,.86,.82],fog:[.2,.22,.3],shadow:{c:[0,2,0],r:7}}));
 draw(BOX,{p:[0,3,-.3],s:[9,6.6,.2],c:[.2,.26,.38],pat:6,patS:2});draw(BOX,{p:[0,-.1,0],s:[30,.2,20],c:[.5,.36,.24],pat:2});
 textTex('sep1752',1024,128,(g,w,h)=>{g.fillStyle='#0E1B2C';g.fillRect(0,0,w,h);g.fillStyle='#FFB52E';g.font='700 80px Cinzel';g.textAlign='center';g.textBaseline='middle';g.fillText('SEPTEMBER 1752',w/2,68);});
 draw(QUAD,{p:[0,5.9,-.19],s:[8,1,1],c:[1,1,1],tex:3,noInk:1});
 const fly=ss(.5,1.8,t),close=ease(ss(1.9,2.8,t));
 for(let d=1;d<=30;d++){const gone=d>=3&&d<=13;let idx=d-1;if(d>=14)idx=lerp(d-1,d-12,close);const col=idx%7,row=Math.floor(idx/7);
  let p=[-3.3+col*1.1,4.6-row*1.1,-.1];if(Math.floor(lerp(d-1,d-12,close))!==Math.round(idx)&&d>=14){}
  if(d>=14&&close>0&&close<1){const a=d-1,b=d-12;const pa=[-3.3+(a%7)*1.1,4.6-Math.floor(a/7)*1.1],pb=[-3.3+(b%7)*1.1,4.6-Math.floor(b/7)*1.1];p=[lerp(pa[0],pb[0],close),lerp(pa[1],pb[1],close)+Math.sin(close*Math.PI)*.4,-.1];}
  let r=[0,0,0];if(gone){if(fly<=0){}else{const rr=rnd(d*7);const q=clamp(fly*1.4-(d-3)*.04,0,1);p=[p[0]+(rr()-.5)*q*6,p[1]+q*2-q*q*7,p[2]+q*4];r=[q*5*rr(),q*4,q*3];if(q>=1)continue;}}
  tile(xf([p[0],p[1]-.5,p[2]],r),SEPWD[(d>=14?d-12:d-1)%7],String(d),gone?'dim':(d===2||d===14)&&t>2.6?'gold':'');}}
// 7. why? a tiny error: eleven minutes (clock)
function sClock(t){const k=ease(ss(0,4.35,t));const E=[lerp(1.0,.2,k),lerp(2.1,2.0,k),lerp(8.5,6.8,k)],TG=[0,2.0,0];
 env(IN({eye:E,tgt:TG,fov:42,plP:[.5,3,2.5],plR:9,plC:[1,.92,.78],sky:[.86,.82,.76],fog:[.3,.28,.3],shadow:{c:[0,2,0],r:3}}));
 draw(BOX,{p:[0,2,-.6],s:[10,8,.2],c:[.32,.24,.2],pat:2,patS:1.2});draw(CYL,{p:[0,2,-.45],r:[Math.PI/2,0,0],s:[1.25,.2,1.25],c:[.6,.42,.2],g:.7});
 useTex('clock',CLOCKC);draw(QUAD,{p:[0,2,-.2],s:[2.2,2.2,1],c:[1,1,1],tex:3,noInk:1});
 const m=lerp(0,11,ease(ss(1.2,3.6,t)));for(let i=0;i<Math.ceil(m*3);i++){const a=-(i/3)/60*Math.PI*2;draw(BOX,{p:[Math.sin(-a)*.5,2+Math.cos(a)*.5,-.19],r:[0,0,a],s:[.06,1.0,.005],c:[1,.72,.2],u:1,a:.45,add:1,noInk:1,noShadow:1});}
 const ma=-m/60*Math.PI*2;draw(BOX,{p:[Math.sin(-ma)*.42,2+Math.cos(ma)*.42,-.17],r:[0,0,ma],s:[.05,.9,.02],c:[.12,.1,.08],noInk:1});draw(BOX,{p:[.3,2.17,-.17],r:[0,0,-1.05],s:[.07,.6,.02],c:[.12,.1,.08],noInk:1});draw(CYL,{p:[0,2,-.2],r:[Math.PI/2,0,0],s:[.07,.04,.07],c:[.75,.55,.2],g:.8});}
// 8. museum exhibit: Julius Caesar
function gallery(wc){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.52,.38,.27],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:wc,pat:6});
 for(const sd of[-1,1])draw(BOX,{p:[sd*6,4,0],s:[.3,9,20],c:wc,pat:6});
 for(let i=0;i<3;i++){draw(BOX,{p:[-3.4+i*3.4,3.2,-5.8],s:[1.6,1.1,.08],c:[.75,.6,.25],g:.6});draw(BOX,{p:[-3.4+i*3.4,3.2,-5.75],s:[1.4,.9,.04],c:[[.85,.78,.6],[.7,.62,.45],[.8,.72,.55]][i],noInk:1});}}
function plinthShot(t,who,wc,a0){const a=a0+t*.33;const R=lerp(5.4,4.8,ease(ss(0,2.6,t)));const E=[Math.sin(a)*R,lerp(2.5,2.3,ss(0,2.6,t)),Math.cos(a)*R],TG=[0,1.95,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,4.5,2.5],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));gallery(wc);
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 who(xf([0,1.08,0],[0,t*.3,0]));}
function caesar(P){P=G(P,.55);person(P,{coat:[.96,.94,.9],shirt:[.96,.94,.9],pants:[.96,.94,.9],shoes:[.55,.38,.22],longcoat:1,jacket:false,hair:[.3,.22,.15],seed:3,armR:[-.6,0,.35],elbowR:1.2,head:[-.1,0,0]});
 draw(BOX,{P,p:[.05,1.15,.02],r:[0,0,.75],s:[.1,.95,.3],c:[.62,.16,.18]});}
function sCaesar(t){plinthShot(t,caesar,[.55,.3,.25],-.5);}
// 9. a year = 365 and a quarter days (orbit)
function orbitEnv(E,TG){env({...SPACE,eye:E,tgt:TG,fov:42,bloom:.5,sunD:[0,.6,1]});stars(120,60);}
function sOrbit(t){const k=ease(ss(0,4,t));const E=[lerp(-1,1,k),lerp(6.5,6,k),lerp(12.5,11.5,k)],TG=[0,-1.2,0];orbitEnv(E,TG);sunBall();ring(4.2);
 const an=lerp(0,Math.PI*2,ss(.2,3.7,t))+Math.PI/2;earthAt(an,4.2);const mk=[0,0,4.2];draw(CYL,{p:mk,s:[.03,.9,.03],c:[1,.75,.3],u:1});draw(BOX,{p:[.2,.8,4.2],s:[.4,.24,.02],c:[1,.75,.3],u:1});
 camPlaque(E,TG,7,0,.95,.42,Math.round(365*ss(.2,3.7,t)),3,'DAYS');}
// 10. but the real year is 11 minutes shorter: Earth arrives before the calendar ends
function sShort(t){const k=ease(ss(0,3.4,t));const E=[lerp(2.5,1.2,k),lerp(2.5,1.4,k),lerp(7.6,5.6,k)],TG=[0,0,4.2];orbitEnv(E,TG);sunBall();ring(4.2);
 const real=Math.PI/2,cal=Math.PI/2+.16;const an=lerp(Math.PI/2-1.2,real,ease(ss(0,1.4,t)));earthAt(an,4.2);
 draw(CYL,{p:[Math.cos(real)*4.2,0,Math.sin(real)*4.2],s:[.03,.8,.03],c:[.4,.75,1],u:1});draw(CYL,{p:[Math.cos(cal)*4.2,0,Math.sin(cal)*4.2],s:[.03,.8,.03],c:[1,.75,.3],u:1});
 if(t>1.5)for(let i=0;i<10;i++){const a=lerp(real,cal,i/9);draw(SPHL,{p:[Math.cos(a)*4.2,.85,Math.sin(a)*4.2],s:[.05,.05,.05],c:[1,.75,.3],u:1,noInk:1});}}
// 11. adds up to a whole day every ~130 years
function sStack(t){const k=ease(ss(0,4.7,t));const E=[lerp(-1.2,.3,k),lerp(2.4,2.2,k),lerp(7.8,7.0,k)],TG=[-.3,1.3,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,4,3],plR:12,plC:[1,.95,.85],sky:[.88,.86,.82],fog:[.2,.22,.3],shadow:{c:[0,0,0],r:5}}));
 draw(BOX,{p:[0,-.1,0],s:[30,.2,20],c:[.5,.36,.24],pat:2});draw(BOX,{p:[0,3,-2],s:[30,7,.2],c:[.2,.26,.38],pat:6,patS:2});
 const p=ss(.2,4.0,t);const n=Math.floor(p*130);
 for(let i=0;i<n;i++){const col=i%10,row=Math.floor(i/10);draw(BOX,{p:[-1.75+col*.19,.09+row*.19,-.4],s:[.16,.16,.16],c:[.86,.82,.74],noInk:1});}
 const h=Math.max(.02,p);draw(BOX,{p:[.85,h*.4,0],s:[.8,h*.8,.8],c:[1,.74,.28],g:.6,gold:.7});
 if(p>=1)tile(xf([.85,.85,0],[0,0,0],.8),'+1','DAY','gold',{gold:.5});
 camPlaque(E,TG,6.5,0,.85,.45,n,3,'YEARS');}
// 12. by the 1500s: 10 days out of step with the seasons
function sSeasons(t){const k=ease(ss(0,4.1,t));const E=[lerp(-1.5,-.3,k),lerp(2.2,2.0,k),lerp(8.5,7.2,k)],TG=[1.0,1.7,0];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,0],r:10}}));ground('fld',(x,z)=>.2*Math.sin(x*.2)*Math.cos(z*.15),[.45,.62,.3],[-80,80,-80,80],1,1.1);
 blossom(-3.5,-5,1.2);blossom(4.5,-6,1.0);for(let i=0;i<6;i++){const r=rnd(i+5);tree(xf([-20+i*8,0,-20-r()*6]),1+r()*.3,null,'pine');}
 fence(xf([0,0,2.4]),8);const SIGN=t<1.6?'21':String(21-Math.round(10*ss(1.6,3.2,t)));
 draw(CYL,{p:[2,0,0],s:[.06,1.6,.06],c:WOOD});const key=tileTex('MARCH',SIGN,t>3.2?'gold':'');draw(BOX,{p:[2,2.0,0],s:[1.3,1.3,.1],c:WOOD});useTex(key,TEXC.get(key));draw(QUAD,{p:[2,2.0,.06],s:[1.2,1.2,1],c:[1,1,1],tex:3,noInk:1});
 geo(xf([.3,0,.6],[0,.6,0]),5,{armR:[-1.4,0,.2],elbowR:.3,head:[.1,-.4,0],gold:.4});}
// 13. museum exhibit: Pope Gregory XIII
function gregory(P){P=G(P,.55);person(P,{coat:[.97,.96,.94],shirt:[.97,.96,.94],pants:[.97,.96,.94],shoes:[.6,.15,.15],longcoat:1,jacket:false,hair:[.88,.86,.82],beard:1,hat:'cap',hatc:[.97,.96,.94],seed:9,armR:[-.5,0,.3],elbowR:1.3,head:[-.1,0,0]});
 draw(SPH,{P,p:[0,1.38,-.02],s:[.3,.14,.2],c:[.7,.12,.15]});}
function sGregory(t){plinthShot(t,gregory,[.42,.32,.45],.4);}
// 14. ten days cut out: October 1582
function sCut(t){const k=ease(ss(0,2.4,t));const E=[lerp(.3,0,k),lerp(3.4,3.1,k),lerp(20.5,18.5,k)],TG=[0,2.9,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,5,4],plR:14,plC:[1,.95,.85],sky:[.88,.86,.82],fog:[.2,.22,.3],shadow:{c:[0,2,0],r:7}}));
 draw(BOX,{p:[0,3,-.3],s:[9,6.6,.2],c:[.32,.22,.36],pat:6,patS:2});draw(BOX,{p:[0,-.1,0],s:[30,.2,20],c:[.5,.36,.24],pat:2});
 textTex('oct1582',1024,128,(g,w,h)=>{g.fillStyle='#0E1B2C';g.fillRect(0,0,w,h);g.fillStyle='#FFB52E';g.font='700 80px Cinzel';g.textAlign='center';g.textBaseline='middle';g.fillText('OCTOBER 1582',w/2,68);});
 draw(QUAD,{p:[0,5.9,-.19],s:[8,1,1],c:[1,1,1],tex:3,noInk:1});
 const fly=ss(.6,1.5,t),close=ease(ss(1.5,2.2,t));const WD=['MON','TUE','WED','THU','FRI','SAT','SUN'];
 for(let d=1;d<=31;d++){const gone=d>=5&&d<=14;const a=d-1,b=d>=15?d-11:a;const pa=[-3.3+(a%7)*1.1,4.6-Math.floor(a/7)*1.1],pb=[-3.3+(b%7)*1.1,4.6-Math.floor(b/7)*1.1];
  let p=[lerp(pa[0],pb[0],close),lerp(pa[1],pb[1],close)+Math.sin(close*Math.PI)*.4,-.1];let r=[0,0,0];
  if(gone&&fly>0){const rr=rnd(d*7);const q=clamp(fly*1.4-(d-5)*.04,0,1);p=[pa[0]+(rr()-.5)*q*6,pa[1]+q*2-q*q*7,-.1+q*4];r=[q*5*rr(),q*4,q*3];if(q>=1)continue;}
  tile(xf([p[0],p[1]-.5,p[2]],r),WD[b%7],String(d),gone?'dim':(d===4||d===15)&&t>2.0?'gold':'');}
 const sxp=lerp(-4.5,4.5,ease(ss(0,.9,t)));const op=Math.abs(Math.sin(TIME*14))*.35;if(t<1.2){for(const sd of[-1,1])draw(BOX,{p:[sxp,3.9+.0,.6],r:[0,0,sd*op],s:[1.8,.1,.05],c:[.75,.78,.82],g:.9,gold:.4});
 for(const sd of[-1,1])draw(TUBE,{p:[sxp-1.0,3.9+sd*.2,.6],r:[Math.PI/2,0,0],s:[.2,.05,.2],c:[.15,.15,.18]});}}
// 15. the new leap-year rule
function sLeap(t){const k=ease(ss(0,2.28,t));const E=[lerp(1,0,k),2.0,lerp(17,15.5,k)],TG=[0,1.3,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,4,3],plR:14,plC:[1,.95,.85],sky:[.88,.86,.82],fog:[.2,.22,.3],shadow:{c:[0,0,0],r:6}}));draw(BOX,{p:[0,-.1,0],s:[30,.2,20],c:[.5,.36,.24],pat:2});draw(BOX,{p:[0,3,-1.5],s:[30,7,.2],c:[.32,.22,.36],pat:6,patS:2});
 [1600,1700,1800,1900,2000].forEach((y,i)=>{const leap=y%400===0;const a=ss(.2+i*.25,.5+i*.25,t);const P=xf([-2.8+i*1.4,.5+(1-a)*2,0],[0,0,0],1.2);tile(P,leap?'LEAP DAY':'NO LEAP',String(y),leap?'gold':'dim',{gold:leap?.4:0});
  if(!leap&&a>.9){for(const sd of[-1,1])draw(BOX,{p:[-2.8+i*1.4,1.1,.1],r:[0,0,sd*.8],s:[1.2,.1,.04],c:[.2,.2,.25],noInk:1});}});}
// 16. Catholic countries switched; Britain held out for 170 years
function sEurope(t){const k=ease(ss(0,4.0,t));const cx_=lerp(3.6,3.0,k);const E=[cx_+.3,lerp(7.2,5.6,k),lerp(6.0,4.6,k)],TG=[cx_,0,-.4];
 env(IN({eye:E,tgt:TG,fov:40,plP:[cx_,5,2],plR:14,plC:[1,.95,.85],sky:[.9,.86,.8],shadow:{c:[cx_,0,0],r:5}}));mapTable();
 const C=[[-4,40,.6],[-8,39.6,.35],[2,46.5,.6],[12.5,42.8,.5],[19,52,.55],[14,47.6,.35]];C.forEach(([lo,la,r],i)=>glow(lo,la,r,.6*ss(.1+i*.12,.5+i*.12,t)));
 const p=mpos(-2,54);draw(CYL,{p:[p[0],.01,p[2]],s:[.5,.01,.5],c:[.25,.28,.35],a:.45,noInk:1,noShadow:1});pin(-.13,51.5,.45,[.55,.58,.65],0);
 if(t>.9)camPlaque(E,TG,3.2,-.42,.1,.3,Math.round(170*ss(1.4,3.9,t)),3,'YEARS');}
// 17. by then the gap had grown to eleven days
function sGap(t){const k=ease(ss(0,2.5,t));const E=[lerp(-.6,.4,k),lerp(2.4,2.3,k),lerp(19,17,k)],TG=[0,1.8,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,4,3],plR:14,plC:[1,.95,.85],sky:[.88,.86,.82],fog:[.2,.22,.3],shadow:{c:[0,1,0],r:7}}));draw(BOX,{p:[0,-.1,0],s:[30,.2,20],c:[.5,.36,.24],pat:2});draw(BOX,{p:[0,3,-1.5],s:[30,7,.2],c:[.2,.26,.38],pat:6,patS:2});
 const sl=ease(ss(.2,1.5,t))*11;for(let i=0;i<6;i++){tile(xf([-2.75+i*1.1,2.6,0]),'EUROPE',String(14+i),i===0?'gold':'');tile(xf([-2.75+i*1.1,.8,0]),'BRITAIN',String(3+i),i===0?'gold':'');}
 textTex('eurlab',512,96,(g,w,h)=>{g.fillStyle='#FFB52E';g.font='700 60px Cinzel';g.textAlign='left';g.textBaseline='middle';g.fillText('SAME DAY:',10,50);});
 const a=ss(1.2,1.8,t);if(a>0){draw(BOX,{p:[-2.75,2.05,.08],s:[.1,2.5,.04],c:[1,.75,.3],u:1,a,noInk:1});}}
// 18. Parliament skipped them
function lordsHall(){draw(BOX,{p:[0,-.1,0],s:[20,.2,20],c:[.42,.28,.18],pat:2,patS:1.2});draw(BOX,{p:[0,3,-4],s:[20,7,.2],c:[.5,.34,.2],pat:2,patS:1.5});
 for(const sd of[-1,1])draw(BOX,{p:[sd*5,3,0],s:[.2,7,12],c:[.5,.34,.2],pat:2,patS:1.5});
 for(let i=0;i<6;i++){draw(BOX,{p:[-4.4+i*1.76,4.2,-3.88],s:[1.3,2.2,.05],c:[.85,.75,.45],noInk:1});draw(BOX,{p:[-4.4+i*1.76,4.2,-3.86],s:[1.1,2.0,.04],c:[.62,.18,.18],noInk:1});}
 for(const sd of[-1,1])for(let r=0;r<2;r++){draw(BOX,{p:[sd*(2.6+r*.9),.25+r*.3,0],s:[.7,.5+r*.6,6],c:[.62,.14,.15],pat:6,patS:3});}
 draw(BOX,{p:[0,.45,-2.6],s:[1.6,.9,.9],c:[.45,.28,.16],pat:2});draw(BOX,{p:[0,.92,-2.6],s:[1.7,.05,1],c:[.38,.22,.12]});}
function sParl(t){const k=ease(ss(0,1.81,t));const E=[lerp(-1.3,-.9,k),lerp(2.4,2.2,k),lerp(4.6,4.0,k)],TG=[0,1.25,-1.6];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,4.5,1.5],plR:12,plC:[1,.92,.78],sky:[.88,.84,.78],shadow:{c:[0,0,-1],r:6}}));lordsHall();
 for(const sd of[-1,1])for(let i=0;i<4;i++)geo(xf([sd*2.6,.5,-2+i*1.3],[0,-sd*Math.PI/2,0]),i+(sd>0?2:0),{sit:1,hair:[.92,.9,.86],hairStyle:'long',armR:i===1?[-2.4,0,.2]:undefined,elbowR:i===1?.2:undefined});
 geo(xf([0,0,-1.6],[0,.15,0]),0,{gold:.55,hair:[.92,.9,.86],armR:[-1.5,0,.3],elbowR:.3,head:[-.05,0,0]});
 const st=ss(.9,1.2,t);draw(BOX,{p:[.45,.95+(1-st)*.4,-2.5],s:[.5,.04,.7],c:PAPER,noInk:1});if(st>=1)draw(CYL,{p:[.45,.98,-2.5],s:[.16,.02,.16],c:[.7,.12,.12],gold:.6});}
// 19. legend: angry crowds
const BANNER=mkCanvas(1024,400,(g,w,h)=>{g.fillStyle='#efe3c8';g.fillRect(0,0,w,h);g.strokeStyle='#5a3a10';g.lineWidth=10;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#1d1a16';g.font='700 110px "DejaVu Serif"';g.textAlign='center';g.textBaseline='middle';g.fillText('GIVE US OUR',w/2,130);g.fillText('ELEVEN DAYS',w/2,280);});
function crowdScene(t,desat,E,TG){env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,desat,shadow:{c:[0,0,-1],r:12}}));london();
 for(const sd of[-1,1])draw(CYL,{p:[sd*1.55,0,-1.0],s:[.05,3.7,.05],c:WOOD});useTex('banner',BANNER);draw(QUAD,{p:[0,3.05,-1.0],s:[3.0,1.17,1],c:[1,1,1],tex:3,noInk:1});
 for(let i=0;i<10;i++){const x=-2.4+(i%5)*1.2+(i>4?.6:0),z=i>4?1.6:.3;const sh=desat>.5?0:Math.max(0,Math.sin(TIME*5+i*1.3));
  geo(xf([x,0,z],[0,(i%3-1)*.25,0]),i,{armR:[-2.6+(1-sh)*.4,0,.15],elbowR:.3+sh*.2,mouthO:sh>.4?1:0,head:[-.15,0,0]});}}
function sCrowd(t){const k=ease(ss(0,4.42,t));const E=[lerp(-1.5,.8,k),lerp(2.0,2.4,k),lerp(6.6,6.0,k)],TG=[0,2.0,-1];crowdScene(t,0,E,TG);}
function sMyth(t){const k=ease(ss(0,3.53,t));const E=[lerp(.8,.4,k),lerp(2.4,7.5,k),lerp(6.0,6.6,k)],TG=[0,1.6,-1];crowdScene(t,lerp(.3,.95,ss(.2,1.2,t)),E,TG);}
// 20. one trace survives: desk, ledger, magnifier
const LEDGER=mkCanvas(800,560,(g,w,h)=>{g.fillStyle='#f2e8d0';g.fillRect(0,0,w,h);g.fillStyle='#d9ccb0';g.fillRect(w/2-4,0,8,h);g.fillStyle='#3a2a18';g.font='700 40px Cinzel';g.textAlign='center';g.fillText('TAX YEAR',w*.25,70);g.fillText('ENDS',w*.75,70);
 g.font='700 74px Cinzel';g.fillStyle='#9a6a12';g.fillText('5 APRIL',w*.75,190);g.font='600 26px "DejaVu Serif"';g.fillStyle='#5a4a3a';for(let i=0;i<9;i++){g.fillRect(40,120+i*42,300*(.6+.4*((i*37)%10)/10),6);}});
function desk(){draw(BOX,{p:[0,-.1,0],s:[12,.2,12],c:[.45,.3,.2],pat:2});draw(BOX,{p:[0,2.4,-1.8],s:[12,5,.2],c:[.32,.38,.32],pat:6});
 draw(BOX,{p:[0,.78,0],s:[2.2,.07,1.2],c:[.42,.27,.15],pat:2,patS:3});for(const x of[-1,1])draw(BOX,{p:[x,.38,0],s:[.1,.76,1.1],c:[.38,.24,.13]});
 useTex('ledger',LEDGER);draw(BOX,{p:[0,.83,.05],s:[1.0,.03,.7],c:[.5,.2,.15]});draw(QUAD,{p:[0,.85,.05],r:[-Math.PI/2,0,0],s:[.96,.66,1],c:[1,1,1],tex:3,noInk:1});
 draw(CYL,{p:[.8,.82,-.3],s:[.07,.12,.07],c:[.12,.12,.14],g:.8});lineC(null,[.8,.9,-.3],[.95,1.2,-.4],.01,[.95,.92,.85]);}
function sTrace(t){const k=ease(ss(0,1.98,t));const E=[lerp(.9,.5,k),lerp(1.8,1.6,k),lerp(1.6,1.2,k)],TG=[.1,.85,.05];
 env(IN({eye:E,tgt:TG,fov:42,plP:[.3,2.2,1],plR:7,plC:[1,.88,.66],sky:[.75,.7,.62],shadow:{c:[0,.8,0],r:2}}));desk();
 const mp=[lerp(-.6,.22,ease(ss(.2,1.4,t))),.95,lerp(.4,.05,ease(ss(.2,1.4,t)))];draw(TUBE,{p:mp,s:[.18,.03,.18],c:[.75,.55,.2],g:.8,gold:.5});draw(CYL,{p:mp,s:[.17,.01,.17],c:[.85,.92,1],a:.3,noInk:1});lineC(null,[mp[0]-.18,mp[1],mp[2]+.05],[mp[0]-.45,mp[1]-.02,mp[2]+.2],.02,[.35,.22,.12]);}
// 21. Britain's tax year ends on 5 April
function sTaxOffice(t){const k=ease(ss(0,3.07,t));const E=[lerp(2.6,2.0,k),lerp(2.0,1.8,k),lerp(3.6,3.0,k)],TG=[0,1.1,-.4];
 env(IN({eye:E,tgt:TG,fov:44,plP:[.5,2.6,1.2],plR:8,plC:[1,.9,.72],sky:[.85,.8,.72],shadow:{c:[0,0,0],r:3}}));desk();
 {const sp=Math.max(0,Math.sin(TIME*4));geo(xf([0,0,-.75],[0,0,0]),3,{hat:'none',armR:[-.75-sp*.5,0,.15],elbowR:.4+sp*.4,armL:[-.6,0,-.2],elbowL:.6,head:[.35,0,0],lean:.15});draw(CYL,{p:[.18,.86+sp*.25,-.2],s:[.06,.12,.06],c:[.35,.22,.12]});}
 const key=tileTex('APRIL','5','gold');draw(BOX,{p:[1.4,2.0,-1.68],s:[.9,.9,.05],c:WOOD});useTex(key,TEXC.get(key));draw(QUAD,{p:[1.4,2.0,-1.65],s:[.84,.84,1],c:[1,1,1],tex:3,noInk:1,gold:.4});}
function sTaxMath(t){const k=ease(ss(0,4.3,t));const E=[lerp(-.6,.4,k),lerp(2.2,2.1,k),lerp(16.5,15,k)],TG=[0,1.3,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,4,3],plR:14,plC:[1,.95,.85],sky:[.88,.86,.82],fog:[.2,.22,.3],shadow:{c:[0,1,0],r:7}}));draw(BOX,{p:[0,-.1,0],s:[30,.2,20],c:[.5,.36,.24],pat:2});draw(BOX,{p:[0,3,-1.5],s:[30,7,.2],c:[.2,.26,.38],pat:6,patS:2});
 const D=[['MAR','25'],['MAR','26'],['MAR','27'],['MAR','28'],['MAR','29'],['MAR','30'],['MAR','31'],['APR','1'],['APR','2'],['APR','3'],['APR','4'],['APR','5']];
 const n=Math.floor(ss(.9,3.4,t)*11);D.forEach(([m_,d],i)=>{const row=i<6?0:1,col=i<6?i:i-6;const x=-2.9+col*1.16,y=row?.3:1.75;const lit=i===0||i<=n;
  tile(xf([x,y,0]),m_,d,i===0?'gold':(i===11&&n>=11)?'gold':lit?'':'dim',{gold:(i===0&&t<1.2)||(i===11&&n>=11)?.5:0});});}
// archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 tile(xf([.2,.93,1.3],[-.5,.4+t*.15,0],.5),'SEPT','14','gold',{gold:.4});}
// ---------- timeline ----------
const S=[[0,1.3,sGlobe],[1.3,3.73,sBed],[3.73,5.4,sWake],[5.4,7.11,sFlip],[7.11,8.75,sLondon],[8.75,12.38,sMap],[12.38,15.28,sDeleted],[15.28,19.63,sClock],[19.63,22.36,sCaesar],
 [22.36,26.37,sOrbit],[26.37,29.78,sShort],[29.78,34.53,sStack],[34.53,38.67,sSeasons],[38.67,41.0,sGregory],[41.0,43.4,sCut],[43.4,45.68,sLeap],[45.68,50.6,sEurope],[50.6,53.27,sGap],
 [53.27,55.9,sParl],[55.9,60.32,sCrowd],[60.32,63.85,sMyth],[63.85,65.83,sTrace],[65.83,68.9,sTaxOffice],[68.9,73.4,sTaxMath],[73.4,81.2,sArchive]];
const END=81.2;
const YP=y=>(y+50)/2050;
const RIB=[[1.3,YP(1752),'2 SEPT 1752'],[3.73,YP(1752),'14 SEPT 1752'],[19.63,YP(-45),'45 BC'],[34.53,YP(1500),'1500s'],[38.67,YP(1582),'1582'],[45.68,YP(1582),'1582–1752'],[50.6,YP(1752),'1752'],[65.83,YP(2026),'TODAY']];
function overlays(T,fn,lt){const al=ss(1.3,1.8,T)*(1-ss(73.1,73.4,T));
 let pl='LONDON',yr='BRITAIN · 1752';if(T>=19.63&&T<34.53){pl='ROME';yr='JULIAN CALENDAR';}else if(T>=34.53&&T<45.68){pl='ROME';yr='1582';}else if(T>=45.68&&T<50.6){pl='EUROPE';yr='1582–1752';}else if(T>=63.85){pl='BRITAIN';yr='TODAY';}
 const ll={LONDON:[-.13,51.5],ROME:[12.5,41.9],EUROPE:[10,48],BRITAIN:[-2,54]}[pl];badge(pl,yr,ll[0],ll[1],T,al);
 ribbon(T,RIB,['50 BC','AD 2000'],al);
 seal(1,'THE ERROR',15.3,T);seal(2,'THE FIX',38.7,T);seal(3,'THE SKIP',50.62,T);seal(4,'THE TRACE',63.87,T);
 if(fn===sBed)tag('WEDNESDAY, 2 SEPTEMBER',W/2,420,1.5,3.6,T,{size:36});
 if(fn===sFlip)tag('THURSDAY, 14 SEPTEMBER',W/2,420,5.9,7.0,T,{size:36});
 if(fn===sMap){tag('BRITAIN',W/2,420,8.9,10.4,T,{size:40});tag('+ ITS AMERICAN COLONIES',W/2,420,10.5,12.3,T,{size:34});}
 if(fn===sDeleted)bigText([['11 DAYS',110,GOLD],['DELETED',80,PARCH]],13.6,15.2,T,380);
 if(fn===sClock)tag('JUST 11 MINUTES',W/2,420,17.5,19.5,T,{size:40});
 if(fn===sCaesar)museum('JULIUS CAESAR','his calendar from 45 BC','100–44 BC',560,960,19.9,22.3,T,'r');
 if(fn===sOrbit)tag('1 YEAR = 365¼ DAYS?',W/2,420,22.7,26.2,T,{size:38});
 if(fn===sShort)tag('REAL YEAR: 11 MINUTES SHORTER',W/2,420,26.6,29.7,T,{size:30});
 if(fn===sStack)tag('+1 EXTRA DAY ≈ EVERY 130 YEARS',W/2,420,30.0,34.4,T,{size:30});
 if(fn===sSeasons)tag('10 DAYS OUT OF STEP',W/2,420,35.4,38.5,T,{size:38});
 if(fn===sGregory)museum('POPE GREGORY XIII','fixed the calendar in 1582','pope 1572–1585',560,960,39.9,40.95,T,'r');
 if(fn===sCut)tag('10 DAYS CUT: 4 OCT → 15 OCT',W/2,420,41.2,43.3,T,{size:32});
 if(fn===sLeap)tag('NEW LEAP-YEAR RULE',W/2,420,43.6,45.6,T,{size:38});
 if(fn===sEurope){tag('CATHOLIC COUNTRIES SWITCH',W/2,420,45.8,47.0,T,{size:32});tag('BRITAIN HOLDS OUT',W/2,420,47.1,50.5,T,{size:38});}
 if(fn===sGap)tag('11 DAYS APART',W/2,420,51.9,53.2,T,{size:40});
 if(fn===sParl)tag('PARLIAMENT: SKIP THEM',W/2,420,53.5,55.8,T,{size:36});
 if(fn===sCrowd)tag('THE LEGEND',W/2,420,56.1,58.2,T,{size:40});
 if(fn===sMyth)bigText([['PROBABLY',80,PARCH],['A MYTH',110,GOLD]],61.0,63.8,T,980);
 if(fn===sTaxOffice)tag('UK TAX YEAR ENDS: 5 APRIL',W/2,420,66.0,68.8,T,{size:34});
 if(fn===sTaxMath)tag(T<70.3?'OLD NEW YEAR: 25 MARCH':'+ 11 LOST DAYS = 5 APRIL',W/2,420,69.0,73.3,T,{size:32});
 if(fn===sArchive){archiveCard([['THE LAST TO SWITCH'],'Russia kept the old calendar','until 1918. So its 1917','"October Revolution" happened','in November on our calendar.'],73.6,T);{const a=ss(79.0,79.6,T);if(a>0){cx.fillStyle=`rgba(14,27,44,${a})`;cx.fillRect(0,0,W,H);}}outro(79.0,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
