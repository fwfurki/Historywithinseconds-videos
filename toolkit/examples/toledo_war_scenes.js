// ===== THE TOLEDO WAR (Ohio vs Michigan, 1835) — HistoryWithinSeconds =====
const SEAL_Y=640;
const SUBS=window.SUBS_DATA;
const LON=-83.55,LAT=41.66;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
const DAY={sky:[.86,.88,.92],gnd:[.55,.52,.46],sunC:[.92,.86,.74],sunD:[-.45,.75,.5],fog:[.86,.9,.95],fogD:.005,skyTop:[.3,.56,.9],clouds:.45,toon:.15};
const D=o=>Object.assign({},DAY,o);
const IN=o=>Object.assign({noSky:1,sky:[.92,.88,.8],gnd:[.5,.44,.36],sunC:[.76,.7,.62],sunD:[-.3,.85,.4],fog:[.5,.46,.4],fogD:.01,plC:[1,.92,.78],plR:12,toon:.12},o);
const OHC=[.72,.2,.18],MIC=[.18,.34,.68],GOLDC=[.95,.72,.25];
const FLAT=(x,z)=>0;
function tree2(P,k,c,type){k=k||1;type=type||'broad';const v=Math.abs(Math.round((P.M[12]*7.3+P.M[14]*3.1)))%3;const tc=c||(type==='pine'?[.2,.42,.24]:[.32,.56,.24]);
 const key=type+v;const def=treeDef(type,v*3+1);
 const tm=propMesh('trunk'+key,trunkSDF(def),[-2,-.06,-2],[2,def.trunkH+1.8,2],.035);draw(tm,{P,s:[k,k,k],c:[.4,.28,.17],pat:2,patS:7});
 const cm=propMesh('can'+key,canopySDF(def,v*1.7),type==='pine'?[-1.5,.8,-1.5]:[-2.4,1.0,-2.4],type==='pine'?[1.5,4.6,1.5]:[2.4,4.0,2.4],.05);draw(cm,{P,s:[k,k,k],c:tc,g:.15});}
// ================= MAP (lon -91..-79, lat 40.5..48.5) =================
const LON0=-91,LON1=-79,LAT0=40.5,LAT1=48.5,MW=3.2,MH=8*.371,MY=.92;
function mp(lon,lat,y){return[(lon-(LON0+LON1)/2)*MW/12,MY+(y||0),-(lat-(LAT0+LAT1)/2)*MH/8];}
const L_MICH=[[-87.8,41.62],[-87.2,41.62],[-86.6,41.9],[-86.25,42.4],[-86.2,43.0],[-86.45,43.6],[-86.5,44.2],[-86.1,44.8],[-85.6,45.2],[-85.0,45.75],[-84.75,45.85],[-85.5,46.08],[-86.6,45.9],[-87.0,45.6],[-87.6,45.1],[-87.6,44.6],[-87.95,43.8],[-87.85,43.0],[-87.8,42.4],[-87.6,42.0]];
const L_SUP=[[-92.1,46.7],[-90.4,46.6],[-89.0,46.9],[-88.0,47.3],[-87.6,47.4],[-87.0,46.8],[-86.0,46.65],[-85.0,46.75],[-84.6,46.5],[-84.6,47.0],[-85.0,47.9],[-86.5,48.7],[-88.3,48.8],[-89.5,48.1],[-90.8,47.4],[-91.9,46.9]];
const L_HUR=[[-84.75,45.85],[-83.5,45.9],[-83.6,46.15],[-82.5,46.15],[-81.2,46.0],[-80.5,45.6],[-80.0,44.8],[-80.6,44.6],[-81.4,44.9],[-81.7,44.0],[-81.7,43.3],[-82.4,43.0],[-82.5,43.6],[-83.4,44.0],[-83.9,43.65],[-83.3,44.6],[-83.4,45.1],[-84.1,45.5]];
const L_ERIE=[[-83.47,41.7],[-82.7,41.45],[-81.7,41.5],[-80.5,41.9],[-79.8,42.2],[-78.9,42.85],[-79.8,42.85],[-80.8,42.6],[-81.6,42.6],[-82.5,42.0],[-83.1,42.0],[-83.4,41.9]];
const L_STC=[[-82.9,42.35],[-82.5,42.35],[-82.45,42.6],[-82.75,42.65]];
const OLD_OFF=.35;// old maps put the lake's tip this far north (exaggerated for clarity)
const L_MICH_OLD=L_MICH.map(([x,y])=>[x,y+OLD_OFF*clamp((43.2-y)/(43.2-41.62),0,1)]);
const TRUE_LAT=41.62,OLD_LAT=41.62+OLD_OFF,TOL=[-83.55,41.67];
function makeMap(old){return mkCanvas(4096,3800,(g,w,h)=>{const P=(lo,la)=>[(lo-LON0)/12*w,(LAT1-la)/8*h];
 const poly=(pts,fill,stroke,lw)=>{g.beginPath();pts.forEach(([lo,la],i)=>{const[x,y]=P(lo,la);i?g.lineTo(x,y):g.moveTo(x,y);});g.closePath();if(fill){g.fillStyle=fill;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||8;g.stroke();}};
 // parchment land
 const gr=g.createRadialGradient(w/2,h/2,200,w/2,h/2,w*.75);gr.addColorStop(0,'#f1e6c8');gr.addColorStop(1,'#dcc9a0');g.fillStyle=gr;g.fillRect(0,0,w,h);
 const R=rnd(5);for(let i=0;i<2500;i++){g.fillStyle=`rgba(120,90,50,${R()*.05})`;g.beginPath();g.arc(R()*w,R()*h,2+R()*10,0,6.283);g.fill();}
 // state tints (undisputed parts)
 poly([[-84.82,40.4],[-80.52,40.4],[-80.52,41.95],[-82.7,41.45],[-83.47,41.7],[-84.82,TRUE_LAT]],'rgba(184,52,46,.22)');
 poly([[-87.6,OLD_LAT],[-83.4,OLD_LAT],[-83.1,42.05],[-83.0,42.35],[-82.45,42.95],[-82.4,43.2],[-82.4,46.2],[-87.6,46.2]],'rgba(46,88,174,.22)');
 poly([[-87.6,45.1],[-88.2,45.9],[-90.4,46.55],[-90.4,47.6],[-84.0,47.6],[-84.0,45.8],[-86.0,45.8]],'rgba(46,88,174,.13)');
 // lakes
 const lakes=[old?L_MICH_OLD:L_MICH,L_SUP,L_HUR,L_ERIE,L_STC];for(const L of lakes){poly(L,'#7fb6cf',null);}
 for(const L of lakes){for(let k=0;k<3;k++){g.save();g.beginPath();L.forEach(([lo,la],i)=>{const[x,y]=P(lo,la);i?g.lineTo(x,y):g.moveTo(x,y);});g.closePath();g.clip();g.strokeStyle=`rgba(255,255,255,${.25-k*.07})`;g.lineWidth=40+k*50;g.stroke();g.restore();}poly(L,null,'#3d5a6a',9);}
 // state lines (dashed, undisputed)
 g.setLineDash([30,22]);g.strokeStyle='rgba(80,60,40,.75)';g.lineWidth=7;const seg=(a,b)=>{g.beginPath();g.moveTo(...P(...a));g.lineTo(...P(...b));g.stroke();};
 seg([-84.82,40.4],[-84.82,TRUE_LAT]);seg([-87.53,40.4],[-87.53,41.62]);seg([-80.52,40.4],[-80.52,41.95]);seg([-87.6,45.1],[-88.2,45.9]);seg([-88.2,45.9],[-90.4,46.55]);g.setLineDash([]);
 // rivers: Maumee into Lake Erie at Toledo, Detroit river
 g.strokeStyle='#5f8ea4';g.lineWidth=12;g.beginPath();[[-85.1,41.08],[-84.6,41.25],[-84.1,41.38],[-83.75,41.55],[-83.47,41.7]].forEach(([lo,la],i)=>{const[x,y]=P(lo,la);i?g.lineTo(x,y):g.moveTo(x,y);});g.stroke();
 // labels
 const lab=(t,lo,la,sz,col,it)=>{g.font=`${it?'italic ':''}700 ${sz}px Cinzel`;g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(t,...P(lo,la));};
 lab('LAKE',-87.05,43.95,64,'#2d4a5a',1);lab('MICHIGAN',-87.05,43.62,64,'#2d4a5a',1);lab('LAKE SUPERIOR',-88.4,47.75,80,'#2d4a5a',1);lab('LAKE HURON',-82.2,44.75,70,'#2d4a5a',1);lab('LAKE ERIE',-81.2,42.15,62,'#2d4a5a',1);
 lab('OHIO',-82.6,40.85,130,'#7a2a22');lab('MICHIGAN',-84.6,43.2,110,'#22406e');lab('INDIANA',-86.3,40.9,90,'#6a5a44');lab('UPPER PENINSULA',-87.3,46.25,62,'#22406e');lab('CANADA',-80.4,43.9,90,'#6a5a44');
 // compass rose
 const[cxp,cyp]=P(-80.0,47.4);g.save();g.translate(cxp,cyp);g.strokeStyle='#6a4a22';g.lineWidth=6;g.beginPath();g.arc(0,0,150,0,6.283);g.stroke();g.fillStyle='#8a5a1a';
 for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(0,-170);g.lineTo(28,0);g.lineTo(-28,0);g.closePath();g.fill();}g.font='700 70px Cinzel';g.fillStyle='#4a3018';g.fillText('N',0,-215);g.restore();
 // frame
 g.strokeStyle='#6a4a22';g.lineWidth=30;g.strokeRect(15,15,w-30,h-30);g.lineWidth=6;g.strokeRect(60,60,w-120,h-120);
 if(old){g.font='italic 700 72px Cinzel';g.fillStyle='#6a4a22';g.textAlign='left';g.fillText('A New Map of the Lakes, c. 1800',140,h-150);}});}
const MAP_T=makeMap(false),MAP_O=makeMap(true);
function mapTable(old,o){o=o||{};useTex(old?'mapO':'mapT',old?MAP_O:MAP_T);
 draw(QUAD,{p:[0,MY,0],r:[-Math.PI/2,0,0],s:[MW,MH,1],c:[.97,.97,.97],tex:3,u:1,noInk:1,noShadow:1,id:2});
 draw(BOX,{p:[0,MY-.036,0],s:[MW+.3,.06,MH+.3],c:[.42,.27,.15],pat:2,patS:2});draw(BOX,{p:[0,MY-.09,0],s:[MW+.5,.08,MH+.5],c:[.36,.22,.12],pat:2,patS:2});
 for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])draw(BOX,{p:[x*(MW/2+.05),(MY-.1)/2,z*(MH/2+.05)],s:[.14,MY-.1,.14],c:[.33,.2,.11],pat:2,patS:4});
 if(o.room!==false){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.5,.36,.22],pat:2,patS:1.2});draw(BOX,{p:[0,3,-4.2],s:[30,7,.3],c:[.62,.5,.4],pat:6,patS:1});}}
// border line on map (thin raised bar), from lon a to b at lat, progress 0..1
function mapLine(lat,lonA,lonB,prog,c,o){o=o||{};if(prog<=0)return;const a=mp(lonA,lat,.006),b=mp(lonA+(lonB-lonA)*prog,lat,.006);const L=b[0]-a[0];
 draw(BOX,{p:[(a[0]+b[0])/2,a[1],a[2]],s:[Math.abs(L),.008,o.w||.014],c,g:.5,gold:o.gold,u:o.u,noInk:1,noShadow:1});
 if(o.head){draw(SPH,{p:[b[0],b[1]+.01,b[2]],s:[.02,.02,.02],c,u:1,gold:o.gold,noShadow:1});}}
function stripQuad(c,a,gold){const A=mp(-84.82,OLD_LAT,.004),B=mp(-83.5,TRUE_LAT,.004);draw(BOX,{p:[(A[0]+B[0])/2,A[1],(A[2]+B[2])/2],s:[B[0]-A[0],.004,B[2]-A[2]],c,a,u:1,noInk:1,noShadow:1,gold});}
function pin(P,c,k,gold){k=k||1;draw(CYL,{P,p:[0,0,0],s:[.006*k,.11*k,.006*k],c:[.3,.3,.32],g:.6});draw(SPH,{P,p:[0,.11*k,0],s:[.024*k,.024*k,.024*k],c,g:.7,gold});}
function flagPin(P,c,k,rise){k=k||1;const h=.16*k*rise;draw(CYL,{P,p:[0,0,0],s:[.004*k,h,.004*k],c:[.35,.25,.15]});if(rise>.6)draw(BOX,{P,p:[.035*k,h-.025*k,0],r:[0,0,.04*Math.sin(TIME*6)],s:[.07*k,.045*k,.003*k],c,g:.3});}
function townBlocks(P,k,gold){const R=rnd(9);for(let i=0;i<9;i++){const x=(R()-.5)*.09,z=(R()-.5)*.06;draw(BOX,{P,p:[x*k,.008*k,z*k],s:[.014*k,.016*k+R()*.01*k,.014*k],c:[.85,.78,.66],gold});draw(PRISM,{P,p:[x*k,.016*k+.005*k,z*k],s:[.015*k,.008*k,.015*k],c:[.55,.3,.25],gold});}}
// ================= PEOPLE =================
function hatOn(P,BN,o){const H=boneXF(Object.assign({},P),BN,3);const c=o.c||[.12,.11,.12];const T=cxf(H,xf([0,1.7,-.005]));
 if(o.cap){draw(CYL,{P:T,p:[0,-.02,0],s:[.115,.1,.12],c});draw(CYL,{P:T,p:[0,-.02,.08],r:[.25,0,0],s:[.09,.012,.07],c:[.06,.06,.08]});return;}
 draw(CYL,{P:T,p:[0,-.02,0],s:[.17,.012,.18],c});draw(CYL,{P:T,p:[0,-.01,0],s:[.105,o.tall||.17,.11],c,gold:o.gold});draw(CYL,{P:T,p:[0,.005,0],s:[.108,.03,.113],c:o.band||[.05,.05,.05],noInk:1});}
const COATS=[[.32,.26,.2],[.24,.26,.3],[.4,.34,.26],[.28,.3,.24],[.36,.28,.22],[.22,.22,.26]];
function musketCarry(P){draw(CYL,{P,p:[.3,.55,.06],r:[0,0,.06],s:[.022,1.25,.022],c:[.45,.3,.17]});draw(CYL,{P,p:[.3,1.55,.06],r:[0,0,.06],s:[.012,.28,.012],c:[.4,.4,.42],g:.7});}
function musketAim(P,BN){const Hn=boneXF(Object.assign({},P),BN,9);draw(CYL,{P:Hn,p:[.25,.95,.03],r:[Math.PI,0,0],s:[.022,1.0,.022],c:[.45,.3,.17]});draw(CYL,{P:Hn,p:[.25,-.05,.03],r:[Math.PI,0,0],s:[.012,.32,.012],c:[.4,.4,.42],g:.7});}
function militia(P,i,o){o=o||{};const side=o.side;const BN=person(P,Object.assign({coat:COATS[i%6],longcoat:i%2,shirt:[.93,.91,.86],pants:[[.3,.28,.25],[.25,.25,.3],[.4,.36,.3]][i%3],moustache:i%3==0,beard:i%4==1,hair:HAIRS[i%4],skin:SKINS[i%5==3?1:0],seed:20+i},o));
 // sash in side colour
 if(side){const S=boneXF(Object.assign({},P),BN,1);draw(BOX,{P:S,p:[0,1.18,.0],r:[0,0,.75],s:[.62,.07,.3],c:side,noInk:1});}
 if(o.hat!==false)hatOn(P,BN,{c:[[.12,.11,.12],[.3,.24,.18],[.2,.2,.22]][i%3],tall:i%2?.12:.16,cap:i%3==2});
 if(o.aim)musketAim(P,BN);else if(o.musket!==false)musketCarry(P);return BN;}
function banner(P,c,t,k){k=k||1;draw(CYL,{P,p:[0,0,0],s:[.03*k,3.2*k,.03*k],c:[.45,.32,.2]});draw(SPH,{P,p:[0,3.22*k,0],s:[.06*k,.06*k,.06*k],c:GOLDC,g:.8});
 for(let j=0;j<6;j++){const u=j/6;draw(BOX,{P,p:[(.05+u*1.0+.085)*k,2.75*k+.08*Math.sin(t*4-u*5)*u*k,.1*Math.sin(t*3-u*4)*u*k],r:[0,.3*Math.cos(t*3-u*4)*u,0],s:[.18*k,.75*k,.02*k],c,g:.2,noInk:j>0});}}
// ================= SCENES =================
const SPACE={bg:[.04,.07,.13],fog:[.04,.07,.13],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.55,.52,.48],sunD:[.8,.3,.5],ink:.8,inkFar:50};
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.3)*1.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R+10,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1});}}
function sGlobe(t){const k=ease(ss(0,1.55,t));env({...SPACE,eye:[0,0,lerp(5.4,2.9,k)],tgt:[0,0,0],fov:40});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.2,ss(.7,1.3,t));stars(80,40);}
// field with two lines of militia and a border stake
function field(t,o){o=o||{};draw(BOX,{p:[0,-.5,0],s:[300,1,300],c:[.46,.62,.3],pat:1,patS:1});grass('fld',FLAT,-14,14,-10,10,900,[.44,.62,.28],4);
 for(let i=0;i<8;i++)tree2(xf([-16+i*4.5,0,-14-(i%2)*3]),1.3+(i%3)*.2,null,'broad');for(let i=0;i<5;i++)tree2(xf([-14+i*7,0,16+(i%2)*2]),1.2,null,'broad');}
function sArmies(t){const k=ease(ss(0,2.85,t));const E=[lerp(1.6,.6,k),lerp(3.6,3.0,k),lerp(7.4,6.2,k)],TG=[0,1.0,-1.6];env(D({eye:E,tgt:TG,fov:48,shadow:{c:[0,0,-1],r:8}}));field(t);
 // border stake in the middle
 draw(BOX,{p:[0,.6,0],s:[.14,1.2,.14],c:[.85,.8,.68],pat:2,patS:5,gold:.6});draw(PRISM,{p:[0,1.2,0],s:[.16,.12,.16],c:[.85,.8,.68],gold:.6});
 for(let i=0;i<7;i++){militia(xf([-2.4+i*.8,0,-4.2-(i%2)*.5],[0,0,0]),i,{side:OHC,head:[0,0,0]});militia(xf([-2.4+i*.8,0,1.4+(i%2)*.5],[0,Math.PI,0]),i+6,{side:MIC});}
 banner(xf([-3.3,0,-4.6],[0,0,0]),OHC,t);banner(xf([2.9,0,1.9],[0,Math.PI,0]),MIC,t);}
// old map on a desk under a magnifier
const QUILLC=[.98,.98,.96];
function sMapDesk(t){const k=ease(ss(0,2.1,t));const tip=mp(-87.2,OLD_LAT,0);const E=[tip[0]+lerp(.5,.2,k),MY+lerp(1.5,1.0,k),tip[2]+lerp(1.3,.8,k)],TG=[tip[0],MY,tip[2]-.1];
 env(IN({eye:E,tgt:TG,fov:44,plP:[tip[0]+.5,MY+1.6,tip[2]+.6],plR:5,shadow:{c:tip,r:1.2},dof:[Math.hypot(...sub(E,TG)),.5]}));mapTable(true);
 // magnifier
 const mx=tip[0]+lerp(.25,0,k),mz=tip[2]+lerp(.2,.02,k);draw(TUBE,{p:[mx,MY+.12,mz],s:[.13,.02,.13],c:[.7,.52,.2],g:.8});draw(CYL,{p:[mx,MY+.125,mz],s:[.125,.004,.125],c:[.85,.92,1],a:.25,u:1,noShadow:1});
 draw(CYL,{p:[mx+.17,MY+.08,mz+.1],r:[0,0,1.2],s:[.018,.2,.018],c:[.35,.22,.12]});
 // candle + inkwell
 draw(CYL,{p:[tip[0]-.55,MY,tip[2]-.55],s:[.04,.12,.04],c:[.95,.92,.85]});draw(SPH,{p:[tip[0]-.55,MY+.15,tip[2]-.55],s:[.015,.03,.015],c:[1,.85,.4],u:1});draw(CYL,{p:[tip[0]+.4,MY,tip[2]-.35],s:[.05,.06,.05],c:[.1,.1,.12],g:.6});
 // glowing tip marker
 draw(SPH,{p:[tip[0],MY+.01,tip[2]],s:[.025,.006,.025],c:GOLDC,u:1,gold:1,noShadow:1});}
// the 1787 rule: a line due east from the lake's tip
function sRule(t){const k=ease(ss(0,5,t));const lineP=ss(1.2,4.6,t);const lonNow=-87.2+(-83.45+87.2)*lineP;const f=mp(lerp(-87.2,lonNow,.6),41.8,0);
 const E=[lerp(mp(-87.2,0)[0]-.2,f[0]+.1,k),MY+lerp(1.5,1.25,k),mp(0,TRUE_LAT)[2]+lerp(1.2,1.0,k)],TG=[lerp(mp(-87.2,0)[0],f[0],k),MY,mp(0,42.2)[2]];
 env(IN({eye:E,tgt:TG,fov:44,plP:[E[0],MY+2.2,E[2]],plR:6,shadow:{c:TG,r:2}}));mapTable(false);
 const tip=mp(-87.2,TRUE_LAT,0);draw(SPH,{p:[tip[0],MY+.01,tip[2]],s:[.03,.008,.03],c:GOLDC,u:1,gold:1,noShadow:1});
 mapLine(TRUE_LAT,-87.2,-83.45,lineP,GOLDC,{gold:1,head:1,w:.016});
 // brass straightedge sliding along
 const r0=mp(-87.4,TRUE_LAT,0),r1=mp(-83.3,TRUE_LAT,0);const rs=ss(.2,1.2,t);draw(BOX,{p:[(r0[0]+r1[0])/2,MY+.012,r0[2]+.035+(1-rs)*.25],s:[r1[0]-r0[0],.012,.045],c:[.85,.66,.3],g:.8,a:rs<1?.99:1});
 pin(xf(mp(...TOL,0)),[.9,.9,.92],.8);}
// old maps: tip drawn too far north -> line passes north of Toledo
function sOld(t){const k=ease(ss(0,3.4,t));const tol=mp(...TOL,0);const c=mp(-85.2,42.0,0);const E=[c[0]+lerp(-.15,.1,k),MY+lerp(2.3,2.05,k),c[2]+lerp(1.4,1.2,k)],TG=[c[0],MY,c[2]-.05];
 env(IN({eye:E,tgt:TG,fov:44,plP:[E[0],MY+2,E[2]],plR:6,shadow:{c:TG,r:1.6},desat:.15}));mapTable(true);
 const tip=mp(-87.2,OLD_LAT,0);draw(SPH,{p:[tip[0],MY+.01,tip[2]],s:[.03,.008,.03],c:OHC,u:1,noShadow:1});
 mapLine(OLD_LAT,-87.2,-83.4,ss(.3,2.2,t),OHC,{head:1,w:.016});pin(xf(tol),[.9,.9,.92],.8,0);townBlocks(xf(mp(TOL[0]-.08,TOL[1]-.04,0)),1,0);}
// measured properly: strip claimed by both
function sStrip(t){const k=ease(ss(0,3.7,t));const tol=mp(...TOL,0);const c=mp(-84.1,41.8,0);const E=[lerp(c[0]-.3,c[0]+.15,k),MY+lerp(1.15,.9,k),c[2]+lerp(.9,.7,k)],TG=[c[0],MY,c[2]];
 env(IN({eye:E,tgt:TG,fov:44,plP:[E[0],MY+2,E[2]],plR:6,shadow:{c:TG,r:1.6}}));mapTable(false);
 mapLine(OLD_LAT,-87.2,-83.4,1,OHC,{w:.014});mapLine(TRUE_LAT,-87.2,-83.45,ss(.0,1.4,t),MIC,{head:1,w:.014});
 const a=ss(1.2,1.9,t);if(a>0)stripQuad(GOLDC,.25+.25*a+.1*Math.sin(TIME*5)*a,a);
 flagPin(xf(mp(-84.4,41.79,0)),OHC,1.1,ss(1.6,2.0,t));flagPin(xf(mp(-84.0,41.73,0)),MIC,1.1,ss(1.9,2.3,t));
 pin(xf(tol),GOLDC,.8,.6);
 camPlaque(E,TG,.55,.0,.07,.065,Math.min(468,468*ss(2.0,3.4,t)),3,'SQUARE MILES');}
// Toledo: a busy port at the river mouth
function sea(o){o=o||{};draw(BOX,{p:[0,-1,0],s:[800,1,800],c:o.c||[.16,.42,.5],pat:5,g:.6});}
function ship(P,t,o){o=o||{};const hc=o.c||[.18,.16,.15];draw(SPH,{P,p:[0,.3,0],s:[1.4,1.0,5],c:hc,pat:2,patS:3});draw(BOX,{P,p:[0,.92,0],s:[2.6,.14,8],c:[.62,.5,.36],pat:2,patS:2});draw(BOX,{P,p:[0,.92,0],s:[2.8,.3,7.8],c:hc});
 for(const z of[-1.8,1.8]){draw(CYL,{P,p:[0,1,z],s:[.11,7.5,.11],c:[.4,.3,.2]});for(let kk=0;kk<2;kk++){const y=3.0+kk*2.2,sw=3.2-kk*.8;draw(CYL,{P,p:[0,y+1.7,z],r:[0,0,Math.PI/2],s:[.05,sw,.05],c:[.4,.3,.2]});
  draw(BOX,{P,p:[0,y+.8,z+.12],s:[sw*.95,1.75,.05],c:[.96,.94,.88]});}}}
function sToledo(t){const k=ease(ss(0,4,t));const E=[lerp(-16,-11,k),lerp(13,8,k),lerp(26,21,k)],TG=[lerp(-3,-1,k),lerp(1,2,k),-6];env(D({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,-2],r:14}}));
 sea({c:[.14,.44,.5]});draw(BOX,{p:[0,-.5,-30],s:[200,1.6,44],c:[.5,.62,.34],pat:1,patS:.8});// land behind
 draw(BOX,{p:[0,.1,-6.5],s:[44,.5,6],c:[.6,.46,.3],pat:2,patS:1.2});for(let i=0;i<22;i++)draw(CYL,{p:[-21+i*2,-1.4,-3.4],s:[.16,1.7,.16],c:[.35,.25,.16]});
 // piers
 for(const px of[-8,4]){draw(BOX,{p:[px,.15,-1],s:[2.2,.3,6],c:[.62,.48,.32],pat:2,patS:1.5});for(let i=0;i<4;i++)for(const sd of[-1,1])draw(CYL,{p:[px+sd*1,-1.3,-3+i*1.6],s:[.13,1.6,.13],c:[.35,.25,.16]});}
 const WH=[[.62,.42,.32],[.74,.66,.52],[.55,.45,.38],[.7,.56,.4],[.6,.52,.46]];for(let i=0;i<7;i++){house(xf([-15+i*5,.35,-11.5]),{w:4.2,d:5,floors:2,style:i%2?'brick':'wood',wall:WH[i%5],roof:[.3,.26,.26]});}
 for(let i=0;i<6;i++){house(xf([-13+i*5.4,.35,-18]),{w:4,d:4.5,floors:1+(i%2),style:'plaster',wall:WH[(i+2)%5],roof:[.42,.28,.24]});}
 for(let i=0;i<8;i++){crate(xf([-12+i*3,.35,-7.5]));if(i%2)barrel(xf([-11+i*3,.35,-7.2]));}
 ship(xf([lerp(4,1,t/4),-.6,5.5],[0,Math.PI/2,Math.sin(t*1.2)*.02]),t,{c:[.22,.18,.16]});ship(xf([lerp(12,9,t/4),-.6,9],[0,-Math.PI/2+.2,Math.sin(t+1)*.02]),t,{c:[.16,.2,.26]});
 for(let i=0;i<6;i++){const x=-10+i*3.4+((t*1.2*(i%2?1:-1))%3);militia(xf([x,.35,-6.2+(i%2)*.8],[0,i%2?Math.PI/2:-Math.PI/2,0]),i,{musket:false,walk:1,phase:t*6+i,hat:i%2==0});}
 for(let i=0;i<4;i++)lamppost(xf([-12+i*8,.35,-4.3]));}
// museum plinths
function gallery(o){o=o||{};draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.58,.42,.28],pat:2,patS:1.3});draw(BOX,{p:[0,3,-4],s:[30,7,.3],c:o.wall||[.24,.3,.42],pat:6,patS:.8});
 // framed map on the wall
 useTex('mapT',MAP_T);draw(BOX,{p:[o.mx||-1.6,2.3,-3.82],s:[2.0,1.9,.06],c:[.5,.34,.16]});draw(QUAD,{p:[o.mx||-1.6,2.3,-3.78],s:[1.8,1.7,1],c:[1,1,1],tex:3,u:1,noInk:1});}
function plinth(P){draw(CYL,{P,p:[0,0,0],s:[.7,.4,.7],c:[.86,.84,.8],pat:6,patS:2});draw(CYL,{P,p:[0,.4,0],s:[.76,.05,.76],c:[.92,.9,.86]});}
function mason(P,o){const BN=person(P,Object.assign({coat:[.12,.14,.2],longcoat:1,shirt:[.97,.96,.94],tie:[.92,.9,.86],pants:[.22,.22,.26],hair:[.12,.08,.06],seed:3,skin:SKINS[0]},o||{}));return BN;}
function lucas(P,o){const BN=person(P,Object.assign({coat:[.12,.16,.32],longcoat:1,noVneck:1,shirt:[.95,.94,.9],pants:[.85,.82,.74],belt:GOLDC,hair:[.78,.76,.74],moustache:0,seed:5,skin:SKINS[0]},o||{}));
 for(const b of[4,7]){const sd=b==4?-1:1;const S=boneXF(Object.assign({},P),BN,b);draw(SPH,{P:S,p:[sd*.2,1.45,0],s:[.075,.025,.07],c:GOLDC,g:.8,gold:P.gold});}
 return BN;}
function sMason(t){const a=.4-t*.32;const R=lerp(3.4,2.9,ease(ss(0,2.5,t)));const E=[Math.sin(a)*R,1.75,Math.cos(a)*R],TG=[0,1.45,0];
 env(IN({eye:E,tgt:TG,fov:44,sky:[.7,.72,.8],sunC:[.6,.58,.6],fog:[.16,.2,.28],plP:[0,3.4,1],plC:[1,.9,.7],plR:5,shadow:{c:[0,.5,0],r:1.5},bloom:.2}));gallery({wall:[.22,.3,.44]});
 plinth(xf([0,0,0]));mason(cxf(xf([0,.45,0],[0,t*.35-.35,0]),xf([0,0,0]),{gold:.7}),{gold:.7,armR:[-.15,0,.12],elbowR:.4,head:[0,0,0]});
 draw(CONE,{p:[0,3.6,0],r:[Math.PI,0,0],s:[.9,1.6,.9],c:[1,.95,.8],u:1,a:.07,add:1,noInk:1,noShadow:1});}
function sLucas(t){const a=-.4+t*.3;const R=lerp(3.4,2.9,ease(ss(0,2.2,t)));const E=[Math.sin(a)*R,1.75,Math.cos(a)*R],TG=[0,1.45,0];
 env(IN({eye:E,tgt:TG,fov:44,sky:[.72,.7,.68],sunC:[.62,.58,.54],fog:[.28,.18,.16],plP:[0,3.4,1],plC:[1,.9,.7],plR:5,shadow:{c:[0,.5,0],r:1.5},bloom:.2}));gallery({wall:[.44,.24,.22],mx:1.6});
 plinth(xf([0,0,0]));lucas(cxf(xf([0,.45,0],[0,-t*.3+.3,0]),xf([0,0,0]),{gold:.7}),{gold:.7,armL:[-.2,0,-.1],elbowL:1.3,head:[0,0,0]});
 draw(CONE,{p:[0,3.6,0],r:[Math.PI,0,0],s:[.9,1.6,.9],c:[1,.95,.8],u:1,a:.07,add:1,noInk:1,noShadow:1});}
function sStare(t){const k=ease(ss(0,1.55,t));const a=lerp(.55,.75,k);const E=[Math.sin(a)*4.2,lerp(1.6,1.75,k),Math.cos(a)*4.2],TG=[0,1.6,0];
 env(IN({eye:E,tgt:TG,fov:46,sky:[.72,.72,.74],sunC:[.6,.58,.58],fog:[.2,.18,.22],plP:[0,3.4,1.5],plC:[1,.9,.7],plR:6,shadow:{c:[0,.5,0],r:2.5}}));
 draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.58,.42,.28],pat:2,patS:1.3});draw(BOX,{p:[-4,3,-4],s:[8,7,.3],c:[.22,.3,.44],pat:6,patS:.8});draw(BOX,{p:[4,3,-4],s:[8,7,.3],c:[.44,.24,.22],pat:6,patS:.8});
 plinth(xf([-.95,0,0]));plinth(xf([.95,0,0]));mason(cxf(xf([-.95,.45,0],[0,Math.PI/2-.2,0]),xf([0,0,0]),{gold:.5}),{gold:.5,armR:[-.2,0,.15],elbowR:.5,head:[0,0,0],worry:1});
 lucas(cxf(xf([.95,.45,0],[0,-Math.PI/2+.2,0]),xf([0,0,0]),{gold:.5}),{gold:.5,armL:[-.1,0,-.15],elbowL:.4,armR:[-.1,0,.15],elbowR:.4,worry:1});}
// militia marching on a dirt road
function sMarch(t){const k=ease(ss(0,1.9,t));const E=[lerp(4.2,3.4,k),lerp(1.3,1.6,k),lerp(4.5,3.2,k)],TG=[0,1.3,-.5];env(D({eye:E,tgt:TG,fov:48,shadow:{c:[0,0,0],r:8}}));
 draw(BOX,{p:[0,-.5,0],s:[300,1,300],c:[.46,.62,.3],pat:1,patS:1});road(-30,0,30,0,3.2,FLAT);fence(xf([0,0,-2.4]),24);grass('mr',FLAT,-14,14,-9,-2.7,500,[.44,.62,.28],7);
 for(let i=0;i<5;i++)tree2(xf([-14+i*7,0,-8-(i%2)*2]),1.3,null,'broad');
 for(let i=0;i<10;i++){const r=i%2,c=Math.floor(i/2);const x=-6+c*1.3+t*1.35;militia(xf([x,0,-.45+r*.9],[0,Math.PI/2,0]),i,{side:MIC,walk:1,phase:t*6.6+(r?0:.1)});}
 banner(xf([-7.4+t*1.35,0,0],[0,Math.PI/2,0]),MIC,t,.9);
}
// survey crew shot over
function theodolite(P){for(let i=0;i<3;i++){const a=i/3*6.28;draw(CYL,{P,p:[Math.cos(a)*.18,0,Math.sin(a)*.18],r:[Math.sin(a)*.18,0,-Math.cos(a)*.18],s:[.02,1.25,.02],c:[.55,.4,.25]});}
 draw(CYL,{P,p:[0,1.22,0],s:[.07,.06,.07],c:[.7,.55,.25],g:.8});draw(CYL,{P,p:[0,1.38,0],r:[0,0,Math.PI/2],s:[.04,.3,.04],c:[.7,.55,.25],g:.8});}
function smokePuff(p,age){if(age<0||age>2.2)return;const s=.12+age*.32;for(let j=0;j<4;j++){const a=j*1.9;const f=1-ss(1.2,2.2,age);draw(SPH,{p:[p[0]+Math.cos(a)*s*.6,p[1]+age*.35+Math.sin(j*2.3)*s*.3,p[2]+Math.sin(a)*s*.5],s:[s*(.8+.1*j)*f,s*.7*f,s*.8*f],c:[.93,.93,.92],noShadow:1,noInk:1});}}
function sSurvey(t){let E,TG;if(t<2.6){const k=ease(ss(0,2.6,t));E=[lerp(-3.2,-2.5,k),1.5,lerp(4.2,3.5,k)];TG=[.2,1.1,0];}else{const k=ease(ss(2.6,4.9,t));E=[lerp(2.2,3.4,k),lerp(1.7,2.2,k),lerp(4.6,5.6,k)];TG=[lerp(.5,0,k),1.4,-1.5];}
 env(D({eye:E,tgt:TG,fov:48,shadow:{c:[0,0,-1],r:9}}));field(t);
 const duck=ss(2.8,3.2,t);
 theodolite(xf([.3,0,.2]));militia(xf([.3,0,.55],[0,Math.PI+.2,0]),2,{musket:false,hat:true,lean:duck*.6,head:[.1,0,0],armR:t<2.8?[-1.3,0,.3]:[-2.6,0,.5],elbowR:t<2.8?1.4:1.8,armL:t<2.8?undefined:[-2.6,0,-.5],elbowL:1.8,gold:.5,coat:[.62,.55,.42],longcoat:0});
 // chain man + flag rod
 militia(xf([-1.5,0,-.4],[0,.8,0]),4,{musket:false,lean:duck*.7,armR:[-.8,0,.2],elbowR:.6,coat:[.58,.5,.4],longcoat:0});draw(CYL,{p:[1.7,0,-.6],s:[.02,1.8,.02],c:[.85,.2,.2]});draw(BOX,{p:[1.85,1.65,-.6],s:[.3,.2,.01],c:[.95,.95,.9]});
 // Michigan militia in the tree line, muskets raised high
 for(let i=0;i<5;i++){const P=xf([-3+i*1.5,0,-5.2-(i%2)*.4],[0,0,0]);const BN=militia(P,i+3,{side:MIC,aim:1,armR:[-2.5,0,-.15],elbowR:.1});
  const f0=2.5+i*.12;if(t>f0&&t<f0+.12)draw(SPH,{p:[-3+i*1.5+.25,2.9,-4.6-(i%2)*.4],s:[.16,.16,.16],c:[1,.85,.4],u:1,noShadow:1});smokePuff([-3+i*1.5+.25,3.0,-4.5-(i%2)*.4],t-f0);}}
// tavern brawl
function tavern(){draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.48,.33,.2],pat:2,patS:1.4});draw(BOX,{p:[0,2.2,-3],s:[12,4.4,.2],c:[.6,.45,.3],pat:2,patS:1.2});draw(BOX,{p:[-3.6,2.2,0],s:[.2,4.4,10],c:[.58,.43,.28],pat:2,patS:1.2});
 draw(BOX,{p:[0,4.3,0],s:[12,.2,10],c:[.4,.28,.17],pat:2});for(let i=0;i<4;i++)draw(BOX,{p:[-3+i*2,4.1,0],s:[.22,.22,10],c:[.32,.2,.12]});
 // bar counter + shelves
 draw(BOX,{p:[-1,.55,-2.2],s:[4.2,1.1,.7],c:[.42,.26,.14],pat:2,patS:3});draw(BOX,{p:[-1,1.12,-2.2],s:[4.4,.08,.8],c:[.5,.32,.18]});
 for(let y=0;y<2;y++){draw(BOX,{p:[-1,1.9+y*.55,-2.82],s:[3.6,.05,.3],c:[.4,.26,.15]});for(let b=0;b<9;b++)draw(CYL,{p:[-2.6+b*.4,1.93+y*.55,-2.8],s:[.05,.22,.05],c:[[.2,.45,.25],[.55,.3,.15],[.3,.3,.35]][(b+y)%3],g:.7});}
 for(let i=0;i<3;i++)barrel(xf([2.4,0,-2.4+i*.9]));
 // lanterns
 for(const x of[-2,1])draw(BOX,{p:[x,3.4,-.5],s:[.22,.3,.22],c:[1,.85,.5],u:1});
 // table + stools
 draw(CYL,{p:[1.3,.72,.8],s:[.5,.05,.5],c:[.45,.3,.18]});draw(CYL,{p:[1.3,0,.8],s:[.06,.72,.06],c:[.35,.22,.12]});draw(CYL,{p:[1.3,.78,.8],s:[.04,.1,.04],c:[.9,.85,.6],g:.6});}
function stickney(P,o){return person(P,Object.assign({coat:[.45,.3,.2],jacket:false,shirt:[.88,.84,.74],pants:[.3,.26,.22],hair:[.45,.3,.15],seed:61,skin:SKINS[0]},o||{}));}
function deputy(P,o){const BN=person(P,Object.assign({coat:[.2,.22,.3],longcoat:1,shirt:[.95,.94,.9],pants:[.25,.24,.26],moustache:1,hair:[.2,.14,.1],seed:62},o||{}));const S=boneXF(Object.assign({},P),BN,1);
 draw(CYL,{P:S,p:[-.1,1.28,.14],r:[Math.PI/2,0,0],s:[.045,.01,.045],c:[.95,.78,.3],g:.9,noInk:1});return BN;}
function sTavern(t){let E,TG;if(t<3.1){const k=ease(ss(0,3.1,t));E=[lerp(1.4,1.0,k),1.65,lerp(3.8,3.1,k)];TG=[.1,1.3,-.5];}else if(t<6.4){const k=ease(ss(3.1,6.4,t));E=[lerp(.3,.2,k),1.5,lerp(2.6,2.1,k)];TG=[.15,1.25,-.45];}else{const k=ease(ss(6.4,7.3,t));E=[lerp(.8,.6,k),1.6,2.4];TG=[0,1.3,-.4];}
 env(IN({eye:E,tgt:TG,fov:46,sky:[.95,.86,.72],plP:[0,3.2,.4],plC:[1,.85,.6],plR:9,shadow:{c:[0,.5,-.4],r:3.4},bloom:.2}));tavern();
 // scuffle: the two men shove; at ~4.1 a quick lunge; deputy steps back holding his side; 6.5 he straightens (he lived)
 const sh=Math.sin(t*7)*(1-ss(3.6,3.9,t))*(t>.6?1:0);const lunge=ss(3.9,4.2,t)*(1-ss(4.5,5.0,t));const back=ss(4.1,4.6,t);const ok=ss(6.5,7.0,t);
 stickney(cxf(xf([-.25+lunge*.2+sh*.05,0,-.4],[0,Math.PI/2-.2,0]),xf([0,0,0]),{gold:.6}),{gold:.6,armR:[-1.2-lunge*.4,0,.3],elbowR:.6-lunge*.4,armL:[-1.2+sh*.3,0,-.4],elbowL:.9,lean:.15+lunge*.2,head:[.1,0,0],mouthO:t>3.8&&t<5});
 if(t>3.7&&t<5.6){const BN2=null;draw(BOX,{p:[.1+lunge*.25,1.12,-.25],r:[0,0,-.3],s:[.08,.016,.012],c:[.85,.86,.9],g:.9,noInk:1});}
 deputy(xf([.55+back*.25-sh*.05,0,-.45],[0,-Math.PI/2+.25*back*(1-ok),0]),{armL:back>.2&&ok<.5?[-.5,0,-.2]:[-1.1+sh*.3,0,-.3],elbowL:back>.2&&ok<.5?1.8:.8,armR:[-1.0,0,.3],elbowR:.8,lean:.25*back*(1-ok),worry:back>.2&&ok<.8,head:[.1*back,0,0]});
 for(let i=0;i<3;i++)militia(xf([-2.4+i*.7,0,-1.3+(i%2)*.4],[0,Math.PI*.6-i*.2,0]),i+8,{musket:false,hat:i!=1,mouthO:t>3.8,armR:[-1.8,0,.3],elbowR:.4,head:[0,0,0]});
 militia(xf([-1,0,-2.75]),11,{musket:false,hat:false,apron:[.95,.94,.9],jacket:false,coat:[.92,.9,.86],head:[0,0,0],mouthO:t>4,armR:[-1.2,0,.2],elbowR:1.4});}
// Andrew Jackson + the balance of votes
function jackson(P,o){const BN=person(P,Object.assign({coat:[.08,.08,.1],longcoat:1,shirt:[.97,.96,.94],tie:[.95,.94,.92],pants:[.1,.1,.12],hair:[.9,.9,.88],seed:71,skin:SKINS[0]},o||{}));
 const H=boneXF(Object.assign({},P),BN,3);draw(SPH,{P:H,p:[0,1.75,-.04],s:[.11,.06,.1],c:[.86,.86,.84],gold:P.gold});return BN;}
function office(){draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.5,.34,.2],pat:2,patS:1.4});draw(BOX,{p:[0,2.6,-3],s:[12,5.2,.2],c:[.86,.84,.76],pat:6});draw(BOX,{p:[-3.4,2.6,0],s:[.2,5.2,10],c:[.84,.82,.74],pat:6});
 // tall windows with drapes
 for(const x of[-1.6,1.6]){draw(BOX,{p:[x,2.4,-2.88],s:[1.2,2.6,.05],c:[.85,.92,1],u:1,noInk:1});draw(BOX,{p:[x,2.4,-2.86],s:[1.3,2.7,.03],c:[.95,.95,.92]});for(const sd of[-1,1])draw(BOX,{p:[x+sd*.8,2.5,-2.8],s:[.4,3.2,.1],c:[.55,.15,.15],pat:6,patS:3});}
 draw(BOX,{p:[0,.75,-.9],s:[1.8,.08,.9],c:[.38,.22,.12],pat:2,patS:2});draw(BOX,{p:[0,.38,-.9],s:[1.7,.7,.8],c:[.34,.2,.1],pat:2,patS:2});
 draw(BOX,{p:[.3,.8,-.85],s:[.3,.01,.4],c:[.96,.94,.88],noInk:1});draw(CYL,{p:[-.5,.79,-.9],s:[.05,.06,.05],c:[.1,.1,.12],g:.6});
 // flag
 draw(CYL,{p:[2.4,0,-2.2],s:[.03,2.6,.03],c:[.6,.45,.2]});for(let j=0;j<7;j++)draw(BOX,{p:[2.47,2.3-j*.08,-2.2],s:[.05,.08,.9],c:j%2?[.95,.95,.94]:[.7,.15,.15],noInk:1});draw(BOX,{p:[2.47,2.18,-2.43],s:[.051,.32,.44],c:[.15,.2,.45],noInk:1});}
function sJackson(t){const k=ease(ss(0,2.8,t));const E=[lerp(1.8,1.2,k),lerp(1.8,1.7,k),lerp(2.8,2.0,k)],TG=[0,1.45,-1.4];
 env(IN({eye:E,tgt:TG,fov:44,sky:[.95,.93,.88],sunC:[.85,.82,.76],plP:[.5,3,.5],plC:[1,.95,.85],plR:9,shadow:{c:[0,.5,-1.2],r:3}}));office();
 jackson(cxf(xf([0,0,-1.55],[0,-.15,0]),xf([0,0,0]),{gold:.65}),{gold:.65,armR:[-.6,0,.2],elbowR:1.2,armL:[-.25,0,-.1],elbowL:.3,head:[0,0,0]});}
function scaleBeam(P,tilt,o){const c=[.85,.66,.3];draw(CYL,{P,p:[0,0,0],s:[.5,.12,.5],c:[.4,.26,.14],pat:2});draw(CYL,{P,p:[0,.12,0],s:[.05,1.9,.05],c,g:.8});draw(SPH,{P,p:[0,2.05,0],s:[.09,.09,.09],c,g:.8});
 const B=cxf(P,xf([0,2.0,0],[0,0,tilt]));draw(BOX,{P:B,p:[0,0,0],s:[2.2,.06,.06],c,g:.8});
 const pans=[];for(const sd of[-1,1]){const tip=[sd*1.08*Math.cos(tilt),2.0+sd*1.08*Math.sin(tilt),0];const Pp=cxf(P,xf([tip[0],tip[1]-.7,0]));
  for(let i=0;i<3;i++){const a=i/3*6.28;const q=[Math.cos(a)*.32,0,Math.sin(a)*.32];const d=[-q[0],.7,-q[2]];const L=Math.hypot(...d);draw(CYL,{P:Pp,p:q,r:[Math.acos(d[1]/L),Math.atan2(d[0],d[2]),0],s:[.008,L,.008],c:[.5,.5,.52],noInk:1});}
  draw(CYL,{P:Pp,p:[0,-.04,0],s:[.38,.05,.38],c,g:.8,gold:sd<0?o.goldL:0});pans.push(Pp);}return pans;}
function sScale(t){const k=ease(ss(0,4.9,t));const E=[lerp(-.4,.3,k),lerp(1.7,1.8,k),lerp(5.4,4.8,k)],TG=[0,1.25,0];
 env(IN({eye:E,tgt:TG,fov:46,sky:[.95,.93,.88],sunC:[.85,.82,.76],plP:[0,3.2,1.5],plC:[1,.95,.85],plR:9,shadow:{c:[0,.5,0],r:3},bloom:.15}));office();
 const n=Math.floor(ss(.2,1.8,t)*21);const tilt=-.28*ss(.3,2.0,t)+.02*Math.sin(t*3)*(1-ss(2,3,t));const pans=scaleBeam(xf([0,0,.2],[0,0,0],.75),tilt,{goldL:ss(.5,1.5,t)});
 for(let i=0;i<n;i++){const a=i*2.4,r=.04+(i%5)*.05;draw(BOX,{P:pans[0],p:[Math.cos(a)*r,.0+Math.floor(i/5)*.03+.01,Math.sin(a)*r],r:[0,a,0],s:[.18,.012,.12],c:[.97,.95,.88],gold:.4});}
 // empty right pan: Michigan (territory)
 jackson(xf([-1.5,0,-1.6],[0,.5,0]),{armR:[-1.2,0,.4],elbowR:.3,head:[0,.3,0]});}
// the deal on the map: strip to Ohio, UP to Michigan
function sDeal(t){let E,TG;const tol=mp(...TOL,0);const up=mp(-87.4,46.3,0);
 if(t<2.0){const k=ease(ss(0,2,t));E=[tol[0]-.2,MY+lerp(.9,.8,k),tol[2]+lerp(.8,.65,k)];TG=[tol[0]-.2,MY,tol[2]-.05];}
 else{const k=ease(ss(1.8,3.2,t));const m=Math.sin(k*Math.PI);E=[lerp(tol[0]-.2,up[0]+.2,k),MY+lerp(.8,1.5,k)+m*.9,lerp(tol[2]+.65,up[2]+1.0,k)];TG=[lerp(tol[0]-.2,up[0],k),MY,lerp(tol[2]-.05,up[2],k)];}
 env(IN({eye:E,tgt:TG,fov:44,plP:[E[0],MY+2.2,E[2]],plR:7,shadow:{c:TG,r:2}}));mapTable(false);
 const oh=ss(.2,1.0,t);stripQuad(mix3(GOLDC,OHC,oh),.45,0);mapLine(OLD_LAT,-87.2,-83.4,1,MIC,{w:.014});
 flagPin(xf(mp(-84.2,41.78,0)),OHC,1.1,1);pin(xf(tol),OHC,.8,0);townBlocks(xf(mp(TOL[0]-.08,TOL[1]-.04,0)),1,0);
 // UP glows + snow
 const g=ss(2.2,3.2,t);if(g>0){const pts=[[-87.6,45.1],[-88.2,45.9],[-90.3,46.5],[-89.0,46.85],[-88.0,47.2],[-87.1,46.75],[-86.0,46.6],[-85.0,46.72],[-84.6,46.45],[-84.1,46.2],[-84.75,45.9],[-85.5,46.1],[-86.6,45.9],[-87.0,45.6]];
  const c=mp(-87,46.2,.01);draw(SPH,{p:c,s:[.75*g,.004,.22*g],r:[0,.12,0],c:[.8,.9,1],a:.35,u:1,noShadow:1,noInk:1});
  const R=rnd(11);for(let i=0;i<90;i++){const lo=-90+R()*5.6,la=45.9+R()*1.1;const p=mp(lo,la,0);const yy=(.45-((t*.18+R())%1)*.45);draw(SPHL,{p:[p[0],MY+yy,p[2]],s:[.006,.006,.006],c:[1,1,1],u:1,noShadow:1,noInk:1});}
  flagPin(xf(mp(-87.5,46.35,0)),MIC,1.4,ss(2.6,3.2,t));}}
// frozen wilderness
function sWild(t){const k=ease(ss(0,3,t));const E=[lerp(-2,1,k),lerp(1.8,2.2,k),lerp(7,5.5,k)],TG=[lerp(-1,.5,k),1.8,-4];
 env(D({eye:E,tgt:TG,fov:48,sky:[.88,.9,.96],fog:[.86,.9,.96],fogD:.02,skyTop:[.55,.66,.82],clouds:.85,sunC:[.8,.82,.88],shadow:{c:[0,0,-3],r:10}}));
 draw(BOX,{p:[0,-.5,0],s:[300,1,300],c:[.94,.95,.98],pat:6,patS:.6});const R=rnd(21);
 for(let i=0;i<30;i++){const x=(R()-.5)*30,z=-2-R()*22;if(Math.abs(x)<1.2&&z>-5)continue;tree2(xf([x,0,z]),1.1+R()*.6,[.18,.36,.24],'pine');}
 for(let i=0;i<6;i++)rock(xf([(R()-.5)*14,0,-1-R()*6]),.6+R()*.5,[.86,.88,.92],i);
 // lone figure
 militia(xf([.3,0,-1.5],[0,.3,0]),3,{musket:false,longcoat:1,coat:[.3,.24,.2],walk:.6,phase:t*4,head:[.1,0,0]});
 for(let i=0;i<220;i++){const x=(R()-.5)*14+E[0],z=E[2]-2-R()*12;const y=((R()*6-t*1.3)%6+6)%6;draw(SPHL,{p:[x+Math.sin(t+i)*.3,y,z],s:[.025,.025,.025],c:[1,1,1],u:1,noShadow:1,noInk:1,id:0});}}
// copper strike, then iron
function miner(P,i,o){const BN=person(P,Object.assign({coat:[.45,.36,.26],jacket:false,shirt:[[.55,.35,.25],[.35,.4,.5],[.6,.55,.45]][i%3],pants:[.3,.28,.25],beard:i%2,moustache:1,hair:HAIRS[i%4],seed:80+i},o||{}));hatOn(P,BN,{c:[.35,.28,.2],tall:.1});return BN;}
function pick(P,BN){const H=boneXF(Object.assign({},P),BN,9);draw(CYL,{P:H,p:[.25,.6,.05],s:[.018,.55,.018],c:[.5,.35,.2]});draw(BOX,{P:H,p:[.25,.58,.05],s:[.04,.03,.4],c:[.45,.45,.48],g:.7});}
function sMine(t){const iron=t>3.2;let E,TG;if(!iron){const k=ease(ss(0,3.2,t));E=[lerp(2.2,1.4,k),lerp(1.7,1.6,k),lerp(4.4,3.6,k)];TG=[-.1,1.15,-1.2];}else{const k=ease(ss(3.2,4.5,t));E=[lerp(-1.8,-1.4,k),1.9,lerp(4.0,3.4,k)];TG=[1.0,.8,-.2];}
 env(D({eye:E,tgt:TG,fov:46,sky:[.88,.9,.94],fog:[.85,.88,.92],skyTop:[.4,.58,.85],clouds:.6,shadow:{c:[0,0,-1],r:6}}));
 draw(BOX,{p:[0,-.5,0],s:[300,1,300],c:[.6,.58,.5],pat:7,patS:1});draw(BOX,{p:[0,1.6,-2.6],s:[12,4.2,2.2],c:[.5,.47,.44],pat:6,patS:1.2});for(let i=0;i<5;i++)rock(xf([-4+i*2,0,-1.5]),.9+(i%2)*.4,[.54,.5,.46],i);
 for(let i=0;i<8;i++)tree2(xf([-8+i*2.3,3.6,-3.6-(i%2)]),1.1,[.18,.36,.24],'pine');
 // copper vein reveal
 const rev=ss(.9,2.2,t);for(let j=0;j<26;j++){const u=j/25;if(u>rev||j%3==1)continue;const x=-.9+u*1.5+.03*Math.sin(j*5.1),y=.7+u*.7+Math.sin(u*9)*.08+.04*Math.cos(j*3.7);draw(SPHL,{p:[x,y,-1.5],s:[.045+.025*Math.abs(Math.sin(j*3.1)),.035,.02],c:[.88,.48,.22],g:.9,gold:.8,noShadow:1,noInk:1});}
 const sw=Math.max(0,Math.sin(t*4.2));const BN=miner(xf([.85,0,-.75],[0,Math.PI+.6,0]),0,{armR:[-2.6+sw*1.6,0,.15],elbowR:.4,armL:[-2.4+sw*1.4,0,-.1],elbowL:.5,lean:.1+sw*.15,gold:.4});pick(xf([.85,0,-.75],[0,Math.PI+.6,0]),BN);
 miner(xf([-1.6,0,-.3],[0,Math.PI*.8,0]),1,{armR:[-1.3,0,.2],elbowR:.6,head:[.2,0,0]});
 // iron ore cart
 if(iron){cart(xf([1.9,0,.2],[0,.3,0]),[.45,.33,.22]);const R=rnd(4);for(let i=0;i<16;i++)draw(SPHL,{p:[1.9+(R()-.5)*.9,.95+R()*.25,.2+(R()-.5)*1.4],s:[.14,.11,.13],c:[.42,.24,.2],g:.4,gold:iron?.5:0});}
 for(let i=0;i<2;i++)miner(xf([2.6,0,-.6+i*1.1],[0,-Math.PI/2,0]),i+2,{armR:[-1.2,0,.2],elbowR:.5,armL:[-1.2,0,-.2],elbowL:.5,head:[.1,0,0]});
 // sparks on strike
 const ph=(t*4.2/Math.PI)%2;if(ph<.25)for(let i=0;i<6;i++)draw(SPHL,{p:[-.2+Math.sin(i*2)*.15,1.1+ph*.6+i*.03,-1.35],s:[.02,.02,.02],c:[1,.8,.4],u:1,noShadow:1,noInk:1});}
// a copper boom town, 40-year plaque
function headframe(P){const c=[.5,.36,.22];for(const sd of[-1,1]){draw(BOX,{P,p:[sd*.9,3,0],r:[0,0,-sd*.15],s:[.22,6.2,.22],c,pat:2,patS:4});draw(BOX,{P,p:[sd*.9,3,1.2],r:[0,0,-sd*.15],s:[.22,6.2,.22],c,pat:2,patS:4});}
 for(let y=1;y<6;y+=1.4)draw(BOX,{P,p:[0,y,.6],s:[2.0-y*.15,.16,1.4],c,pat:2,patS:4});draw(CYL,{P,p:[0,6.1,.6],r:[0,0,Math.PI/2],s:[.5,.3,.5],c:[.3,.3,.32],g:.6});}
function sCopper(t){const k=ease(ss(0,3.4,t));const E=[lerp(-9,-6,k),lerp(4.5,3.2,k),lerp(14,11,k)],TG=[0,3,0];env(D({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,0],r:14},clouds:.5}));
 draw(BOX,{p:[0,-.5,0],s:[300,1,300],c:[.52,.6,.36],pat:1,patS:1});road(-30,4,30,4,3,FLAT);headframe(xf([-2,0,-3]));
 draw(CYL,{p:[4,0,-4],s:[.6,7,.6],c:[.55,.3,.22],pat:3,patS:2});house(xf([4.5,0,-6.5]),{w:5,d:4,floors:2,style:'brick',wall:[.62,.36,.28],roof:[.3,.26,.26]});
 for(let i=0;i<6;i++){const a=((t*.35+i/6)%1);const s=.5+a*2.2;draw(SPH,{p:[4+a*2,7.2+a*5,-4-a],s:[s,s*.8,s],c:[.9,.9,.9],a:.55*(1-a),noShadow:1,noInk:1});}
 for(let i=0;i<7;i++)house(xf([-14+i*3.6,0,-9-(i%2)*.5],[0,0,0]),{w:3,d:3.6,floors:1,style:'wood',wall:[[.8,.74,.62],[.62,.5,.4],[.72,.7,.66]][i%3],roof:[.34,.28,.26]});
 for(let i=0;i<10;i++)tree2(xf([-18+i*4,0,-10-(i%2)*2]),1.3,[.18,.36,.24],'pine');
 cart(xf([lerp(-6,-2,t/3.5),0,4],[0,Math.PI/2,0]));
 for(let i=0;i<4;i++)miner(xf([-4+i*2.2+t*.9*(i%2?1:-1),0,4.8],[0,i%2?Math.PI/2:-Math.PI/2,0]),i,{walk:1,phase:t*6+i});
 camPlaque(E,TG,4.5,0,.55,.7,Math.min(40,40*ss(.6,2.6,t)),2,'YEARS AS No. 1');}
// final: lost a city, won a treasure
function sFinal(t){const k=ease(ss(0,3.2,t));const c=mp(-85.6,44.1,0);const E=[c[0]+lerp(.2,0,k),MY+lerp(2.4,3.2,k),c[2]+lerp(2.6,2.3,k)],TG=[c[0],MY,c[2]-.15];
 env(IN({eye:E,tgt:TG,fov:44,plP:[E[0],MY+3,E[2]],plR:9,shadow:false,bloom:.2}));mapTable(false);
 stripQuad(OHC,.45*(1-ss(.0,1.5,t)*.5),0);pin(xf(mp(...TOL,0)),[.55,.55,.58],1.6,0);
 const g=ss(1.2,2.2,t);const up=mp(-87,46.2,.012);draw(SPH,{p:up,s:[.75,.006,.22],r:[0,.12,0],c:GOLDC,a:.5*g,u:1,gold:g,noShadow:1,noInk:1});
 for(let i=0;i<6;i++)draw(SPH,{p:mp(-89.4+i*.9,46.2+Math.sin(i)*.25,.03),s:[.03,.02,.03],c:i%2?[.95,.55,.25]:[.45,.28,.24],g:.7,gold:g});}
// archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 useTex('mapO',MAP_O);draw(QUAD,{p:[0,.94,1.2],r:[-Math.PI/2,0,.15],s:[1.0,.93,1],c:[1,1,1],tex:3,noInk:1});}
// ---------- timeline ----------
const S=[[0,1.6,sGlobe],[1.6,4.45,sArmies],[4.45,6.55,sMapDesk],[6.55,11.7,sRule],[11.7,15.2,sOld],[15.2,19.0,sStrip],[19.0,23.1,sToledo],[23.1,25.65,sMason],[25.65,27.9,sLucas],[27.9,29.45,sStare],
 [29.45,31.35,sMarch],[31.35,36.3,sSurvey],[36.3,43.65,sTavern],[43.65,46.45,sJackson],[46.45,51.4,sScale],[51.4,55.55,sDeal],[55.55,58.6,sWild],[58.6,63.1,sMine],[63.1,66.6,sCopper],[66.6,69.8,sFinal],[69.8,77.7,sArchive]];
const END=77.7;
const YP=y=>(y-1780)/110;
const RIB=[[1.7,YP(1835),'1835'],[6.6,YP(1787),'1787 LAW'],[11.8,YP(1800),'OLD MAPS'],[15.3,YP(1835),'1835'],[31.4,YP(1835),'APRIL 1835'],[36.4,YP(1835.5),'JULY 1835'],[43.7,YP(1836),'1836'],[58.7,YP(1844),'1840s'],[63.2,YP(1867),'1847–1887']];
function overlays(T,fn,lt){
 badge('TOLEDO STRIP','OHIO vs MICHIGAN',LON,LAT,T,ss(1.6,2.1,T)*(1-ss(69.5,69.8,T)));
 ribbon(T,RIB,['1780','1890'],ss(1.6,2.1,T)*(1-ss(69.5,69.8,T)));
 if(fn===sGlobe)bigText([['1835',120,GOLD]],.15,1.6,T,560);
 seal(1,'THE MISTAKE',6.65,T);seal(2,'THE "WAR"',29.5,T);seal(3,'THE TWIST',58.65,T);
 if(fn===sArmies){tag('OHIO',290,430,1.9,4.4,T,{size:44,color:'#7a2a22'});tag('MICHIGAN',790,430,2.0,4.4,T,{size:44,color:'#22406e'});}
 if(fn===sMapDesk)tag('A MISTAKE ON A MAP',W/2,420,4.7,6.5,T,{size:40});
 if(fn===sRule)tag(T<9.2?'1787 LAW: THE BORDER RUNS':'DUE EAST FROM THE LAKE\'S TIP',W/2,420,7.6,11.6,T,{size:36});
 if(fn===sOld)tag(T<13.6?'OLD MAPS: TIP TOO FAR NORTH':'TOLEDO LANDS IN OHIO',W/2,420,12.0,15.1,T,{size:34});
 if(fn===sStrip)tag(T<17.2?'THE TRUE LINE IS FURTHER SOUTH':'CLAIMED BY BOTH STATES',W/2,420,15.4,18.9,T,{size:32});
 if(fn===sToledo)tag('TOLEDO: A BOOMING PORT',W/2,420,19.3,23.0,T,{size:36});
 if(fn===sMason)museum('STEVENS T. MASON','Governor of Michigan, age 23','1811 – 1843',W/2+40,1010,23.3,25.55,T,'l');
 if(fn===sLucas)museum('ROBERT LUCAS','Governor of Ohio, ex-general','1781 – 1853',W/2-40,1010,25.85,27.8,T,'r');
 if(fn===sStare)tag('NEITHER BACKED DOWN',W/2,420,28.0,29.4,T,{size:38});
 if(fn===sMarch)tag('BOTH SIDES RAISE MILITIAS',W/2,420,29.9,31.3,T,{size:34});
 if(fn===sSurvey)tag(T<33.9?'OHIO SURVEYORS':'SHOTS FIRED... OVERHEAD',W/2,420,31.6,34.9,T,{size:36});
 if(fn===sSurvey)tag('NOBODY WAS HIT',W/2,420,35.0,36.25,T,{size:40});
 if(fn===sTavern){museum('TWO STICKNEY','His brother was named "One"','Toledo, July 1835',W/2-40,980,37.4,40.0,T,'r');tag('THE ONLY WOUND: A PENKNIFE',W/2,420,40.3,42.6,T,{size:32});tag('THE DEPUTY SURVIVED',W/2,420,42.8,43.6,T,{size:36});}
 if(fn===sJackson)museum('ANDREW JACKSON','7th U.S. President','1767 – 1845',W/2+40,1010,43.9,46.35,T,'l');
 if(fn===sScale){tag('OHIO: VOTES IN 1836',300,460,46.8,51.3,T,{size:34,color:'#7a2a22'});tag('MICHIGAN: NO VOTES',780,460,49.0,51.3,T,{size:34,color:'#22406e'});}
 if(fn===sDeal)tag(T<53.4?'OHIO KEEPS TOLEDO':'MICHIGAN GETS THE UPPER PENINSULA',W/2,420,51.6,55.5,T,{size:T<53.4?40:28});
 if(fn===sWild)tag('"PERPETUAL SNOWS" — DETROIT PAPER',W/2,420,56.0,58.5,T,{size:28,f:MF});
 if(fn===sMine)tag(T<61.8?'COPPER!':'THEN IRON',W/2,420,59.4,63.0,T,{size:46});
 if(fn===sCopper)tag('TOP U.S. COPPER STATE, 1847–1887',W/2,420,63.4,66.5,T,{size:30});
 if(fn===sFinal){tag('LOST: A CITY',W/2,420,66.9,68.2,T,{size:40});tag('WON: A TREASURE',W/2,420,68.3,69.75,T,{size:40});}
 if(fn===sArchive){archiveCard([['JANUARY 1837'],'Congress let Michigan become','a state only after it gave','Toledo to Ohio and took','the Upper Peninsula instead.'],70.0,T);outro(75.6,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
