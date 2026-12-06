// ===== THE GIMLI GLIDER (Air Canada Flight 143, 23 July 1983) — HistoryWithinSeconds =====
const SUBS=window.SUBS_DATA;
const LON=-96.99,LAT=50.63;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1]},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
let GK='';const flatHF=()=>0;
function ground(key,hf,c,box,pat,ps){if(GK!==key){setGrid(box[0],box[1],box[2],box[3],hf);GK=key;}draw(GRID,{c:c||[.5,.6,.3],pat:pat||1,patS:ps||1.1});}
// ---------- generic meshes ----------
function smoothNormals(P,I){const N=new Array(P.length).fill(0);for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3;const u=[P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]],v=[P[c]-P[a],P[c+1]-P[a+1],P[c+2]-P[a+2]];const n=cross(u,v);for(const k of[a,b,c]){N[k]+=n[0];N[k+1]+=n[1];N[k+2]+=n[2];}}
 for(let k=0;k<N.length;k+=3){const l=Math.hypot(N[k],N[k+1],N[k+2])||1;N[k]/=l;N[k+1]/=l;N[k+2]/=l;}return N;}
// lathe along z: st=[[z,r,yoff],...]; arc a0..a1 (radians, 0 = +x, PI/2 = +y)
function latheMesh(st,seg,a0,a1){const P=[],I=[];a0=a0||0;a1=a1===undefined?Math.PI*2:a1;seg=seg||32;for(let i=0;i<st.length;i++){const[z,r,y,ry]=st[i];for(let j=0;j<=seg;j++){const a=a0+(a1-a0)*j/seg;P.push(Math.cos(a)*r,y+Math.sin(a)*(ry||r),z);}}
 for(let i=0;i<st.length-1;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;I.push(a,a+1,b,b,a+1,b+1);}
 const N=smoothNormals(P,I);// make outward
 for(let k=0;k<P.length;k+=3){const i=Math.floor(k/3/(seg+1));const cy=st[i][2];const ox=P[k],oy=P[k+1]-cy;if(N[k]*ox+N[k+1]*oy<0){N[k]*=-1;N[k+1]*=-1;N[k+2]*=-1;}}
 return mesh(P,N,I);}
// hexahedron with flat faces: v = 8 corners [x,y,z]: 0-3 bottom (ccw), 4-7 top
function hexMesh(v){const F=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];const c=[0,0,0];v.forEach(p=>{c[0]+=p[0]/8;c[1]+=p[1]/8;c[2]+=p[2]/8;});const P=[],N=[],I=[];
 F.forEach(f=>{const b=P.length/3;const a=v[f[0]],bb=v[f[1]],cc=v[f[2]],dd=v[f[3]];let n=norm(cross(sub(cc,a),sub(dd,bb)));const fc=[(a[0]+cc[0])/2,(a[1]+cc[1])/2,(a[2]+cc[2])/2];if(n[0]*(fc[0]-c[0])+n[1]*(fc[1]-c[1])+n[2]*(fc[2]-c[2])<0)n=n.map(x=>-x);
  f.forEach(i=>{P.push(...v[i]);N.push(...n);});I.push(b,b+1,b+2,b,b+2,b+3,b,b+2,b+1,b,b+3,b+2);});return mesh(P,N,I);}
// wing panel: root (x0,y0,zLead0,chord0,thick0) -> tip
function panel(x0,y0,zl0,c0,t0,x1,y1,zl1,c1,t1){return hexMesh([[x0,y0-t0/2,zl0],[x0,y0-t0/2,zl0-c0],[x1,y1-t1/2,zl1-c1],[x1,y1-t1/2,zl1],[x0,y0+t0/2,zl0],[x0,y0+t0/2,zl0-c0],[x1,y1+t1/2,zl1-c1],[x1,y1+t1/2,zl1]]);}
// ---------- the Boeing 767 (generic livery: white, grey belly, navy/gold tail; no logos) ----------
const FUS=[[24.3,.05,-.45],[24.0,.75,-.4],[23.4,1.45,-.3],[22.4,2.0,-.15],[21.0,2.4,-.04],[19.4,2.52,0],[-11,2.52,0],[-14.5,2.3,.2],[-18,1.8,.6],[-21,1.15,1.05],[-23.2,.55,1.45],[-24.3,.1,1.6]];
const M_FUS=latheMesh(FUS,36),M_BELLY=latheMesh(FUS.map(s=>[s[0],s[1]*1.004,s[2]]),20,Math.PI*1.12,Math.PI*1.88);
const M_WR=panel(2.2,-1.35,5.4,9.0,.75,23.8,1.0,-8.4,2.4,.22),M_WL=panel(-2.2,-1.35,5.4,9.0,.75,-23.8,1.0,-8.4,2.4,.22);
const M_HR=panel(.8,1.05,-15.8,5.2,.3,9.2,1.9,-21.4,2.0,.12),M_HL=panel(-.8,1.05,-15.8,5.2,.3,-9.2,1.9,-21.4,2.0,.12);
const M_FIN=hexMesh([[-.22,1.8,-12.5],[-.22,1.8,-22.6],[-.08,11.2,-24.2],[-.08,11.2,-21.0],[.22,1.8,-12.5],[.22,1.8,-22.6],[.08,11.2,-24.2],[.08,11.2,-21.0]]);
const M_FINS=hexMesh([[-.235,6.2,-17.2],[-.235,6.2,-23.1],[-.15,8.2,-23.5],[-.15,8.2,-19.6],[.235,6.2,-17.2],[.235,6.2,-23.1],[.15,8.2,-23.5],[.15,8.2,-19.6]]);
const M_NAC=latheMesh([[3.4,1.25,0],[3.0,1.42,0],[1.0,1.42,0],[-1.6,1.15,0],[-2.4,.85,0]],28);
const M_NACIN=latheMesh([[3.42,1.18,0],[2.4,1.16,0]],28);
const M_PLUG=latheMesh([[-1.9,.62,0],[-3.4,.05,0]],20);
const WHITE=[.95,.95,.96],BELLY=[.68,.7,.74],NAVY3=[.1,.16,.3],GOLD3=[1,.72,.2];
function engine(P,o){const g=o.gold||0;draw(M_NAC,{P,c:o.dark?[.35,.37,.42]:[.86,.87,.9],g:.5,gold:g});draw(M_NACIN,{P,c:[.2,.2,.22],noInk:1});
 draw(CYL,{P,p:[0,0,2.6],r:[Math.PI/2,0,0],s:[1.17,.05,1.17],c:[.16,.16,.18],noInk:1});
 const sp=o.spin||0;for(let i=0;i<14;i++){const a=i/14*6.283+sp;draw(BOX,{P,p:[Math.cos(a)*.62,Math.sin(a)*.62,2.68],r:[0,.5,a],s:[1.05,.2,.03],c:[.55,.56,.6],g:.6,noInk:1});}
 draw(SPH,{P,p:[0,0,2.75],s:[.32,.32,.5],c:[.45,.45,.5],g:.6});draw(BOX,{P,p:[.12,0,3.02],r:[0,0,sp],s:[.04,.2,.02],c:[.95,.95,.95],noInk:1,u:1});
 draw(M_PLUG,{P,c:[.4,.38,.36]});
 if(o.heat>0)for(let i=0;i<6;i++){const q=((TIME*2.2+i/6)%1);draw(SPH,{P,p:[(Math.sin(i*7)*.3)*q,(Math.cos(i*5)*.3)*q,-2.6-q*5],s:[.5+q*1.2,.5+q*1.2,.8+q],c:[.9,.92,.96],a:.08*o.heat*(1-q),u:1,noShadow:1,noInk:1});}}
function wheelSet(P,x,z,n,y){for(let i=0;i<n;i++)for(const sx of[-.42,.42]){draw(CYL,{P,p:[x+sx,y,z+(n>1?(i-.5)*1.25:0)],r:[0,0,Math.PI/2],s:[.55,.32,.55],c:[.12,.12,.13]});draw(CYL,{P,p:[x+sx*1.02,y,z+(n>1?(i-.5)*1.25:0)],r:[0,0,Math.PI/2],s:[.26,.34,.26],c:[.7,.7,.72],noInk:1});}}
function jet(P,o){o=o||{};const g=o.gold||0;const Q=Object.assign({},P,{gold:g});
 draw(M_FUS,{P:Q,c:WHITE,g:.45});draw(M_BELLY,{P:Q,c:BELLY,g:.4,noInk:1});
 // cheatline: navy + gold band along the windows (our own livery)
 for(const sd of[-1,1]){draw(BOX,{P:Q,p:[sd*2.49,.05,4],s:[.04,.28,30],c:NAVY3,noInk:1});draw(BOX,{P:Q,p:[sd*2.5,-.17,4],s:[.04,.08,30],c:GOLD3,noInk:1});}
 // windows
 for(const sd of[-1,1])for(let i=0;i<54;i++){const z=17.6-i*.55;if(Math.abs(z-15.3)<.4||Math.abs(z+9)<.4)continue;draw(BOX,{P:Q,p:[sd*2.515,.62,z],s:[.03,.34,.24],c:o.lit?[1,.9,.6]:[.12,.16,.24],u:o.lit?1:0,noInk:1,noShadow:1});}
 // doors
 for(const sd of[-1,1])for(const z of[15.3,-9]){draw(BOX,{P:Q,p:[sd*2.52,.3,z],s:[.02,1.9,.95],c:[.8,.8,.82],noInk:1});draw(BOX,{P:Q,p:[sd*2.525,.3,z],s:[.02,1.98,1.02],c:[.5,.52,.56],noInk:1,a:.5});}
 // cockpit windows
 for(const sd of[-1,1]){draw(BOX,{P:Q,p:[sd*.55,.95,21.55],r:[-.55,sd*.32,0],s:[.85,.5,.04],c:[.1,.14,.22],g:1,noInk:1});draw(BOX,{P:Q,p:[sd*1.45,.85,20.95],r:[-.3,sd*.95,0],s:[.7,.45,.04],c:[.1,.14,.22],g:1,noInk:1});}
 // wings + flaps + winglet tip
 draw(M_WR,{P:Q,c:[.86,.87,.9],g:.4});draw(M_WL,{P:Q,c:[.86,.87,.9],g:.4});
 for(const sd of[-1,1])draw(BOX,{P:Q,p:[sd*3.4,-1.2,1.0],s:[2.6,1.2,7.6],c:[.82,.83,.86]});// wing-body fairing
 draw(M_HR,{P:Q,c:[.86,.87,.9]});draw(M_HL,{P:Q,c:[.86,.87,.9]});
 draw(M_FIN,{P:Q,c:NAVY3,g:.3});draw(M_FINS,{P:Q,c:GOLD3,g:.5,noInk:1});
 // engines on pylons
 for(const sd of[-1,1]){const x=sd*8.0,y=-2.55,z=4.6;draw(BOX,{P:Q,p:[x,-1.6,z-1.4],r:[0,0,0],s:[.4,1.2,4.8],c:[.84,.85,.88]});
  engine(cxf(Q,xf([x,y,z])),{spin:o.spin||0,heat:o.heat||0,gold:o.engGold||0});}
 // landing gear
 if(o.gear){const nc=o.noseCollapse||0;
  for(const sd of[-1,1]){const x=sd*2.9;lineC(Q,[x,-1.6,-.2],[x,-4.25,-.2],.18,[.75,.75,.78]);draw(BOX,{P:Q,p:[x,-4.35,-.2],s:[.5,.18,1.5],c:[.4,.4,.42]});wheelSet(Q,x,-.2,2,-4.6);}
  if(nc<1){const ny=lerp(-4.6,-2.6,nc);lineC(Q,[0,-1.9,19.2],[0,ny+.3,19.2+nc*.6],.14,[.75,.75,.78]);wheelSet(Q,0,19.2+nc*.6,1,ny);}}
 // ram air turbine (emergency propeller)
 if(o.rat){const RP=cxf(Q,xf([1.6,-2.4,1.5],[0,0,0],1.7));lineC(RP,[0,1,0],[0,-.55,.15],.07,[.6,.6,.62]);draw(SPH,{P:RP,p:[0,-.6,.35],s:[.14,.14,.22],c:[.85,.85,.88]});
  for(const k of[0,1])draw(BOX,{P:RP,p:[0,-.6,.45],r:[0,0,(o.ratSpin||0)+k*Math.PI],s:[.07,.85,.03],c:[.25,.25,.28],gold:1});}
 // nav lights
 draw(SPH,{P:Q,p:[23.9,1.05,-8.6],s:[.12,.12,.12],c:[.2,1,.3],u:1,noInk:1});draw(SPH,{P:Q,p:[-23.9,1.05,-8.6],s:[.12,.12,.12],c:[1,.2,.2],u:1,noInk:1});}
// ---------- environments ----------
const EVE={sky:[.88,.86,.84],gnd:[.56,.5,.46],sunC:[1,.86,.66],sunD:[-.6,.45,.55],fog:[.9,.86,.82],fogD:.0016,skyTop:[.3,.48,.82],clouds:.35,cloudC:[1,.9,.8],toon:.12};
const DAY={sky:[.86,.88,.92],gnd:[.52,.52,.48],sunC:[.95,.9,.78],sunD:[-.45,.75,.5],fog:[.84,.88,.93],fogD:.003,skyTop:[.32,.54,.88],clouds:.55,toon:.12};
const LATE={sky:[.9,.86,.8],gnd:[.55,.5,.44],sunC:[1,.84,.64],sunD:[-.7,.38,.4],fog:[.94,.86,.78],fogD:.003,skyTop:[.36,.52,.84],clouds:.45,cloudC:[1,.86,.74],toon:.12};
const E_=(B,o)=>Object.assign({},B,o);
const IN=o=>Object.assign({noSky:1,sky:[.9,.88,.86],gnd:[.45,.42,.4],sunC:[.75,.72,.68],sunD:[-.3,.85,.4],fog:[.3,.32,.36],fogD:.01,plC:[1,.92,.8],plR:6,toon:.12},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
// cloud deck (puffy, scrolls past to show speed)
const CL=(()=>{const r=rnd(11);const a=[];for(let i=0;i<70;i++)a.push([(r()-.5)*900,(r()-.5)*900,10+r()*22,r()]);return a;})();
function cloudDeck(y,scroll,cx0,cz0){for(const[x,z,s,v]of CL){let zz=((z+scroll)%900+900)%900-450;const X=x+cx0,Z=zz+cz0;draw(SPH,{p:[X,y+v*6,Z],s:[s*1.6,s*.45,s*1.2],c:[.98,.96,.95],noInk:1,noShadow:1});draw(SPH,{p:[X+s*.6,y+v*6+s*.15,Z+s*.3],s:[s*.9,s*.4,s*.8],c:[1,.98,.96],noInk:1,noShadow:1});}}
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.5)*2.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
// ---------- textures ----------
function panelTex(state){// state: 'on','off','blank','kg'
 return mkCanvas(512,256,(g,w,h)=>{g.fillStyle='#0b0f14';g.fillRect(0,0,w,h);if(state==='off')return;
  g.strokeStyle='#3a4552';g.lineWidth=6;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#9fb3c8';g.font='700 34px Montserrat';g.textAlign='left';g.fillText('FUEL QTY',30,52);
  if(state!=='kg'){g.textAlign='right';g.fillStyle='#9fb3c8';g.font='800 44px Montserrat';g.fillText('KG',w-30,56);}
  g.textAlign='center';g.font='800 96px Montserrat';
  if(state==='kg'){g.fillStyle='#FFB52E';g.font='900 120px Montserrat';g.fillText('KG',w/2,190);}else if(state==='blank'){g.fillStyle='#6f7c8a';g.fillText('– – – – –',w/2,170);}else{g.fillStyle='#7CFFB0';g.fillText('22,300',w/2,170);}});}
const TX={off:panelTex('off'),blank:panelTex('blank'),kg:panelTex('kg'),on:panelTex('on')};
function efisTex(on){return mkCanvas(256,256,(g,w,h)=>{g.fillStyle='#0b0f14';g.fillRect(0,0,w,h);if(!on)return;g.save();g.beginPath();g.arc(128,128,108,0,7);g.clip();g.fillStyle='#3d8fd1';g.fillRect(0,0,256,128);g.fillStyle='#8a5a2b';g.fillRect(0,128,256,128);g.restore();
 g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(40,128);g.lineTo(216,128);g.stroke();g.strokeStyle='#FFB52E';g.lineWidth=8;g.beginPath();g.moveTo(70,128);g.lineTo(110,128);g.lineTo(128,145);g.lineTo(146,128);g.lineTo(186,128);g.stroke();});}
const EF_ON=efisTex(1),EF_OFF=efisTex(0);
function texQuad(key,c,P,o){useTex(key,c);draw(QUAD,Object.assign({P,c:[1,1,1],tex:1,u:1,noInk:1,noShadow:1},o||{}));}
function dynQuad(key,c,P,o){dynTex(key,c);draw(QUAD,Object.assign({P,c:[1,1,1],tex:1,u:1,noInk:1,noShadow:1},o||{}));}
// ---------- people ----------
function headXF(P,BN){return cxf(boneXF(Object.assign({},P),BN,3),xf([0,1.615,0]));}
function G(P,g){return Object.assign({},P,{gold:g||0});}
function pilot(P,i,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({coat:[.08,.1,.18],shirt:[.97,.97,.97],pants:[.08,.1,.18],tie:[.06,.06,.1],hair:i?[.3,.2,.12]:[.55,.5,.45],moustache:i?0:1,hat:o.noHat?'none':'naval',seed:5+i*11,shoes:[.05,.05,.06]},o));}
function crew(P,i,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({coat:[.95,.6,.15],shirt:[.95,.6,.15],pants:[.2,.25,.4],jacket:false,hat:'cap',hatc:[.15,.2,.35],hair:HAIRS[i%3],seed:20+i},o));}
function civ(P,i,o){o=o||{};P=G(P,o.gold);const C=[[.85,.3,.3],[.25,.5,.8],[.95,.8,.3],[.3,.65,.4],[.7,.45,.75],[.95,.95,.9]];const fem=i%3==1;
 return person(P,Object.assign(fem?{female:1,dress:C[i%6],coat:C[i%6],hair:HAIRS[i%3],hairStyle:'long',seed:40+i}:{coat:C[i%6],shirt:C[(i+2)%6],jacket:false,shortSleeve:1,pants:[.25,.3,.45],hair:HAIRS[i%3],seed:40+i},o));}
// ---------- sets ----------
function apron(t){ground('AP',flatHF,[.62,.62,.6],[-200,200,-200,200],6,.25);
 for(let i=-6;i<=6;i++)draw(BOX,{p:[i*12,.02,30],s:[.25,.02,8],c:[.95,.82,.25],noInk:1,noShadow:1});
 // terminal
 draw(BOX,{p:[0,5,-60],s:[120,10,14],c:[.8,.78,.74],pat:6});draw(BOX,{p:[0,6.5,-52.9],s:[118,4,.2],c:[.3,.42,.55],g:1,noInk:1});draw(BOX,{p:[0,10.4,-60],s:[122,.8,15],c:[.5,.5,.52]});
 draw(BOX,{p:[40,14,-56],s:[5,8,5],c:[.85,.84,.8],pat:6});draw(BOX,{p:[40,19,-56],s:[7,2.5,7],c:[.3,.45,.6],g:1});}
function fuelTruck(P){draw(BOX,{P,p:[0,1.6,4],s:[2.5,2.2,2.2],c:[.95,.8,.2]});draw(BOX,{P,p:[0,2.1,5.05],s:[2.3,.9,.1],c:[.2,.3,.4],g:1,noInk:1});
 draw(CYL,{P,p:[0,1.9,-3.5],r:[Math.PI/2,0,0],s:[1.25,6.6,1.25],c:[.9,.9,.88],g:.5});draw(BOX,{P,p:[0,.75,0],s:[2.4,.5,9],c:[.3,.3,.32]});
 for(const z of[3.6,-1.5,-3])for(const sx of[-1.15,1.15])draw(CYL,{P,p:[sx,.55,z],r:[0,0,Math.PI/2],s:[.55,.35,.55],c:[.12,.12,.12]});
 draw(BOX,{P,p:[0,1.9,-3.5],s:[2.6,.25,.4],c:[.95,.8,.2],noInk:1});}
function cockpit(o){o=o||{};// pilots face +z; windshield at z~1.3
 draw(BOX,{p:[0,0,0],s:[3.2,.1,4],c:[.25,.26,.3]});
 draw(BOX,{p:[0,.85,1.15],s:[2.6,.9,.5],c:[.22,.24,.28]});draw(BOX,{p:[0,1.38,1.0],r:[-.5,0,0],s:[2.6,.08,.6],c:[.26,.28,.32]});
 // glareshield + windshield frame
 draw(BOX,{p:[0,1.45,1.35],s:[2.6,.12,.35],c:[.12,.12,.14]});
 for(const x of[-1.25,-.4,.4,1.25])draw(BOX,{p:[x,1.95,1.55],r:[-.35,0,0],s:[.1,1.1,.1],c:[.3,.31,.35]});draw(BOX,{p:[0,2.5,1.75],s:[2.7,.12,.3],c:[.3,.31,.35]});
 // overhead & side walls
 draw(BOX,{p:[0,2.65,.6],s:[2.8,.15,2.4],c:[.35,.36,.4]});for(const sd of[-1,1])draw(BOX,{p:[sd*1.5,1.4,.2],s:[.15,2.6,3],c:[.4,.41,.45]});
 // screens (EFIS) + fuel panel in the middle
 const on=o.on!==false;for(const x of[-.95,-.55,.55,.95]){texQuad(on?'efon':'efoff',on?EF_ON:EF_OFF,xf([x,.95,.895],[0,Math.PI,0]),{s:[.34,.34,1]});}
 useTex('fp_'+(o.fuel||'blank'),TX[o.fuel||'blank']);draw(QUAD,{p:[0,.93,.895],r:[0,Math.PI,0],s:[.56,.28,1],c:[1,1,1],tex:1,u:1,noInk:1,noShadow:1,gold:o.fuelGold||0});
 // throttle pedestal
 draw(BOX,{p:[0,.5,.35],s:[.36,.6,.9],c:[.2,.21,.24]});for(const sx of[-.06,.06])draw(BOX,{p:[sx,.84,.4],r:[-.4,0,0],s:[.035,.13,.035],c:[.85,.85,.85]});
 // seats
 for(const sd of[-1,1]){draw(BOX,{p:[sd*.75,.42,-.35],s:[.6,.12,.6],c:[.2,.2,.24]});draw(BOX,{p:[sd*.75,.95,-.7],r:[.12,0,0],s:[.6,1.0,.14],c:[.2,.2,.24]});}
 // yokes
 for(const sd of[-1,1]){draw(BOX,{p:[sd*.75,.75,.55],s:[.06,.5,.06],c:[.15,.15,.17]});draw(BOX,{p:[sd*.75,1.0,.5],s:[.42,.06,.06],c:[.15,.15,.17]});}}
function cockpitCrew(o){o=o||{};pilot(xf([-.75,0,-.38]),0,{sit:1,armR:o.armRP||[-1.0,0,.15],elbowR:o.elRP||.6,armL:[-1.0,0,-.15],elbowL:.6,head:o.headP||[0,0,0],worry:o.worry,gold:o.gP});
 pilot(xf([.75,0,-.38]),1,{sit:1,armR:o.armRQ||[-1.0,0,.15],elbowR:o.elRQ||.6,armL:o.armLQ||[-1.0,0,-.15],elbowL:o.elLQ||.6,head:o.headQ||[0,0,0],worry:o.worry,gold:o.gQ});}
function car(P,c,num){draw(BOX,{P,p:[0,.5,0],s:[1.7,.45,4],c,g:.7});draw(SPH,{P,p:[0,.78,-.2],s:[.75,.42,1.2],c:[.15,.2,.28],g:1});draw(BOX,{P,p:[0,.72,-1.9],s:[1.6,.08,.4],c});
 for(const x of[-.85,.85])for(const z of[1.3,-1.3])draw(CYL,{P,p:[x,.34,z],r:[0,0,Math.PI/2],s:[.34,.25,.34],c:[.1,.1,.1]});
 draw(BOX,{P,p:[.86,.55,.1],s:[.02,.36,.8],c:[.97,.97,.95],noInk:1});}
function tent(P,c){draw(CONE,{P,p:[0,0,0],s:[1.6,1.8,1.6],c:c||[.9,.5,.2]});}
function trailer(P,c){draw(BOX,{P,p:[0,1.3,0],s:[2.4,2.2,5],c:c||[.92,.9,.84]});draw(BOX,{P,p:[1.21,1.5,.5],s:[.02,.7,1.6],c:[.3,.42,.55],g:1,noInk:1});draw(BOX,{P,p:[0,1.0,0],s:[2.42,.2,5.02],c:[.4,.55,.75],noInk:1});
 for(const sx of[-1.25,1.25])draw(CYL,{P,p:[sx,.4,0],r:[0,0,Math.PI/2],s:[.4,.25,.4],c:[.1,.1,.1]});}
// Gimli strip: runway along z, guardrail down the middle (x=0), lake to the east
const RWW=46;
function gimliField(o){o=o||{};ground('GF',flatHF,[.5,.62,.32],[-300,300,-400,400],1,1);
 draw(BOX,{p:[0,.03,0],s:[RWW,.06,700],c:[.56,.56,.54],pat:6,patS:.3,noShadow:1});
 for(let i=-30;i<30;i++)draw(BOX,{p:[-RWW/4,.07,i*12],s:[.4,.02,5],c:[.92,.92,.9],noInk:1,noShadow:1});
 // guardrail (drag strip divider)
 for(let i=-40;i<=40;i++){draw(BOX,{p:[0,.45,i*4],s:[.08,.35,4],c:[.75,.76,.78],g:.6});draw(BOX,{p:[0,.25,i*4+2],s:[.1,.5,.1],c:[.5,.5,.52]});}
 // lake far east
 draw(BOX,{p:[260,.01,0],s:[300,.02,900],c:[.18,.42,.6],pat:5,g:.6,noShadow:1,noInk:1});
 if(o.trees!==false)for(let i=0;i<10;i++)tree(xf([-60-(i%3)*9,0,-160+i*34]),2.2);}
function raceDay(t){for(let i=0;i<4;i++)car(xf([10+(i%2)*4,0,-20+i*7],[0,i%2?.3:-.2,0]),[[.9,.2,.2],[.2,.5,.9],[.95,.75,.15],[.2,.7,.35]][i]);
 for(let i=0;i<5;i++)tent(xf([30+(i%2)*5,0,-30+i*9]),[[.9,.5,.2],[.3,.6,.85],[.85,.3,.35]][i%3]);
 for(let i=0;i<3;i++)trailer(xf([38,0,-6+i*10],[0,.1,0]));
 for(let i=0;i<10;i++){const x=16+(i%5)*2.4,z=-4+Math.floor(i/5)*3.2+(i%2)*.6;civ(xf([x,0,z],[0,-1.2+(i%3)*.4,0]),i,{head:[o_look(t),0,0]});}}
function o_look(t){return -.35;}
// ================= SCENES =================
function sGlobe(t){const k=ease(ss(0,2.0,t));env({...SPACE,eye:[0,0,lerp(6.2,3.6,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.0,ss(.8,1.4,t));stars(90,40);}
// 1. cruise at 41,000 ft above the clouds, evening light
function sCruise(t){const k=ease(ss(0,3.05,t));const E=[lerp(-62,-50,k),lerp(16,9,k),lerp(92,74,k)],TG=[0,-1,lerp(-2,2,k)];
 env(E_(EVE,{eye:E,tgt:TG,fov:40,far:1500,shadow:{c:[0,0,0],r:30},fogD:.0011}));cloudDeck(-140,TIME*70,0,0);
 jet(xf([0,0,0],[.02,0,0]),{spin:TIME*40,heat:1});}
// 2. orbit: brand-new 767
function sOrbit(t){const a=lerp(.35,1.25,ease(ss(0,2.85,t)));const R=58;const E=[Math.sin(a)*R,lerp(10,4,t/2.85),Math.cos(a)*R],TG=[0,0,0];
 env(E_(EVE,{eye:E,tgt:TG,fov:40,far:1500,shadow:{c:[0,0,0],r:30},fogD:.0011}));cloudDeck(-140,TIME*70,0,0);jet(xf([0,0,0]),{spin:TIME*40,heat:1,gold:.35});}
// 3. both engines go silent: close-up of the left engine spinning down
function sEngines(t){const k=ease(ss(0,3.1,t));const E=[lerp(-17,-15,k),lerp(-3.4,-3.0,k),lerp(19,16,k)],TG=[-8,-2.6,5];
 const sp=t<1.0?TIME*40:40*(TIME-t+1.0)+(1-Math.exp(-(t-1.0)*1.2))*14;const off=ss(1.0,2.6,t);
 env(E_(EVE,{eye:E,tgt:TG,fov:38,far:1500,shadow:{c:[-8,-2,3],r:12},fogD:.0011,dof:[Math.hypot(...sub(E,TG)),8]}));cloudDeck(-140,TIME*70,0,0);
 jet(xf([0,0,0]),{spin:sp,heat:1-off,engGold:off});}
// 4. silence: the jet glides on, propeller-less
function sQuestion(t){const k=ease(ss(0,2.3,t));const E=[lerp(30,44,k),lerp(-6,-3,k),lerp(52,70,k)],TG=[0,-1,0];
 env(E_(EVE,{eye:E,tgt:TG,fov:40,far:1500,shadow:{c:[0,0,0],r:30},fogD:.0011,desat:.25}));cloudDeck(-140,TIME*55,0,0);jet(xf([0,0,0],[-.05,0,0]),{spin:2.3,gold:.5});}
// 5. rewind to the airport: camera rushes backward
function sRewind(t){const k=ease(ss(0,1.6,t));const E=[lerp(60,30,k),lerp(30,7,k),lerp(70,42,k)],TG=[0,2.5,6];
 env(E_(DAY,{eye:E,tgt:TG,fov:42,shadow:{c:[0,0,4],r:34}}));apron(t);jet(xf([0,5.15,0]),{gear:1});fuelTruck(xf([-12,0,10],[0,.35,0]));}
// 6. the fuel gauge is blank
function sGauge(t){const k=ease(ss(0,2.1,t));const E=[lerp(.25,.05,k),lerp(1.55,1.45,k),lerp(-.45,-.15,k)],TG=[0,.95,.9];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,2,.2],plR:4,shadow:{c:[0,1,.5],r:2},noSky:0,fog:[.84,.88,.93],skyTop:[.32,.54,.88],dof:[Math.hypot(...sub(E,TG)),.6]}));cockpit({fuel:'blank',fuelGold:.9});}
// 7. dipstick under the wing
function sDipstick(t){const k=ease(ss(0,2.05,t));const sx=-14.5,sz=-4.6;const E=[lerp(-20.5,-19.5,k),lerp(1.3,1.5,k),lerp(-12.5,-11.5,k)],TG=[-14.6,2.6,-4.6];
 env(E_(DAY,{eye:E,tgt:TG,fov:44,shadow:{c:[-14,0,-4],r:10},dof:[Math.hypot(...sub(E,TG)),4]}));apron(t);jet(xf([0,5.15,0]),{gear:1});fuelTruck(xf([-12,0,10],[0,.35,0]));
 const pull=ss(.3,1.4,t);const wy=5.15-1.35+(14.5-2.2)/21.6*2.35-.3;
 const yw=-2.5;crew(xf([sx+.18,0,sz+.24],[0,yw,0]),0,{armR:[-2.5,0,.15],elbowR:.35,armL:[-2.5,0,-.15],elbowL:.35,head:[-.45,0,0],gold:.4});
 lineC(xf([0,0,0]),[sx,Math.min(wy-.1,wy-.6-pull*1.9),sz],[sx,wy,sz],.04,[.85,.85,.88],{gold:1});
 crew(xf([-10,0,2],[0,2.6,0]),1,{armR:[-1.2,0,.3],elbowR:.8});}
// 8. Canada goes metric: speed sign, then the jet's display in KG
const SIGN=mkCanvas(512,640,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.strokeStyle='#111';g.lineWidth=14;g.strokeRect(14,14,w-28,h-28);g.fillStyle='#111';g.textAlign='center';g.font='800 64px Montserrat';g.fillText('MAXIMUM',w/2,120);g.font='800 230px Montserrat';g.fillText('100',w/2,370);g.font='800 90px Montserrat';g.fillText('km/h',w/2,520);});
const FLAG=mkCanvas(512,256,(g,w,h)=>{g.fillStyle='#d52b1e';g.fillRect(0,0,128,256);g.fillRect(384,0,128,256);g.fillStyle='#fff';g.fillRect(128,0,256,256);g.fillStyle='#d52b1e';g.save();g.translate(256,132);g.scale(1.05,1.05);
 g.beginPath();const pts=[[0,-95],[14,-66],[30,-72],[22,-30],[52,-58],[58,-44],[84,-48],[72,-16],[86,-10],[38,24],[44,44],[8,38],[8,80],[-8,80],[-8,38],[-44,44],[-38,24],[-86,-10],[-72,-16],[-84,-48],[-58,-44],[-52,-58],[-22,-30],[-30,-72],[-14,-66]];pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.restore();});
function sMetric(t){if(t<2.0){const k=ease(ss(0,2.0,t));const E=[lerp(3.2,2.4,k),lerp(2.6,2.4,k),lerp(10.5,9,k)],TG=[2.0,3.2,-5];
  env(E_(DAY,{eye:E,tgt:TG,fov:44,shadow:{c:[1,0,-3],r:10}}));ground('RD',flatHF,[.48,.62,.32],[-150,150,-150,150],1,1.2);road(-200,0,200,0,7,null,[.4,.4,.42]);
  lineC(xf([0,0,0]),[0,0,-4.5],[0,2.0,-4.5],.06,[.6,.6,.62]);texQuad('sign',SIGN,xf([0,2.65,-4.45]),{s:[1.3,1.62,1],gold:.6,u:0});
  lineC(xf([0,0,0]),[3,0,-6],[3,6.4,-6],.06,[.75,.75,.78]);texQuad('flag',FLAG,xf([4.25,5.7,-6],[0,0,Math.sin(TIME*3)*.02]),{s:[2.4,1.2,1],u:0});
  for(let i=0;i<6;i++)tree(xf([-14+i*6,0,-16-(i%2)*4]),1.2);car(xf([lerp(-25,25,t/2.0),0,-1.6],[0,Math.PI/2,0]),[.3,.45,.7]);}
 else{const k=ease(ss(2.0,4.05,t));const E=[lerp(.3,.1,k),lerp(1.5,1.4,k),lerp(-.4,-.1,k)],TG=[0,.95,.9];
  env(IN({eye:E,tgt:TG,fov:40,plP:[0,2,.2],plR:4,shadow:{c:[0,1,.5],r:2},noSky:0,fog:[.84,.88,.93],dof:[Math.hypot(...sub(E,TG)),.5]}));cockpit({fuel:'kg',fuelGold:1});}}
// 9. the clipboard math
function clipTex(t){return mkCanvas(768,1024,(g,w,h)=>{g.fillStyle='#f6f1e4';g.fillRect(0,0,w,h);
 g.fillStyle='#1b2a44';g.font='700 46px Montserrat';g.textAlign='left';g.fillText('FUEL LOAD',50,110);
 g.font='700 64px Montserrat';g.fillText('litres × 1.77',60,300);
 const a1=ss(2.9,3.4,t);if(a1>0){g.globalAlpha=a1;g.fillStyle='#c77d00';g.font='800 72px Montserrat';g.fillText('= POUNDS',60,460);g.globalAlpha=1;}
 const a2=ss(4.9,5.4,t);if(a2>0){g.globalAlpha=a2;g.fillStyle='#1b2a44';g.font='800 64px Montserrat';g.fillText('KILOGRAMS?',60,640);g.strokeStyle='#b3261e';g.lineWidth=10;g.beginPath();g.moveTo(50,618);g.lineTo(60+(w-160)*ss(5.0,5.6,t),618);g.stroke();
  g.fillStyle='#2a6b3a';g.font='700 52px Montserrat';g.fillText('needs × 0.8',60,800);g.globalAlpha=1;}
 // gold ring around 1.77
 const r=ss(.6,1.4,t);if(r>0){g.strokeStyle='#FFB52E';g.lineWidth=8;g.beginPath();g.ellipse(470,280,130,62,0,0,6.283*r);g.stroke();}});}
function sClip(t){const k=ease(ss(0,6.25,t));const E=[0,lerp(2.0,1.85,k),lerp(.55,.48,k)],TG=[0,.43,-.02];
 env(IN({eye:E,tgt:TG,fov:40,plP:[.5,2.4,1],plR:5,shadow:{c:[0,.8,0],r:1.5},noSky:1,sky:[.95,.93,.9],dof:[Math.hypot(...sub(E,TG)),.5]}));
 draw(BOX,{p:[0,.38,0],s:[2.2,.08,1.4],c:[.55,.38,.22],pat:2,patS:3});draw(BOX,{p:[0,-.5,0],s:[8,1,8],c:[.4,.42,.45],pat:6});draw(BOX,{p:[0,2,-2],s:[8,5,.2],c:[.75,.78,.8],pat:6});
 const CP=xf([0,.43,-.05],[-Math.PI/2,0,.04]);draw(BOX,{P:CP,p:[0,0,-.012],s:[.66,.84,.02],c:[.5,.35,.2]});dynQuad('clip',clipTex(t),CP,{s:[.6,.78,1]});draw(BOX,{P:CP,p:[0,.38,.02],s:[.22,.06,.03],c:[.75,.75,.78],g:1});
 lineC(xf([0,0,0]),[.42,.43,.15],[.3,.45,-.05],.012,[.15,.3,.6]);}
// 10. a pound vs a kilogram on a balance scale
function sScale(t){const k=ease(ss(0,2.55,t));const E=[lerp(-.7,-.3,k),lerp(1.9,1.75,k),lerp(4.9,4.4,k)],TG=[0,1.2,0];
 env(IN({eye:E,tgt:TG,fov:42,plP:[0,3,1.5],plR:7,shadow:{c:[0,1,0],r:2.5},sky:[.95,.92,.86],fog:[.3,.25,.22]}));
 draw(BOX,{p:[0,-.5,0],s:[10,1,10],c:[.45,.32,.2],pat:2,patS:1.2});draw(BOX,{p:[0,2.5,-2.4],s:[10,6,.2],c:[.18,.24,.36],pat:6});
 draw(BOX,{p:[0,.35,0],s:[1.9,.7,.8],c:[.5,.34,.2],pat:2});const tilt=lerp(0,.32,ease(ss(.3,1.3,t)));
 draw(CYL,{p:[0,.7,0],s:[.05,.9,.05],c:GOLD3,g:.9});const BP=xf([0,1.62,0],[0,0,tilt]);draw(BOX,{P:BP,s:[1.6,.06,.06],c:GOLD3,g:.9});draw(SPH,{p:[0,1.62,0],s:[.07,.07,.07],c:GOLD3,g:.9});
 const pts=[];for(const sd of[-1,1]){const px=Math.cos(tilt)*sd*.78,yy=1.62+sd*Math.sin(tilt)*.78;lineC(xf([0,0,0]),[px,yy,0],[px,yy-.45,0],.008,[.4,.4,.4]);draw(CYL,{p:[px,yy-.47,0],s:[.3,.03,.3],c:GOLD3,g:.9});
  if(sd<0){draw(BOX,{p:[px,yy-.33,0],s:[.26,.26,.26],c:[.35,.36,.4],g:.6,gold:.5});}else{draw(BOX,{p:[px,yy-.385,0],s:[.15,.15,.15],c:[.35,.36,.4],g:.6});}pts.push([px,yy-.2,0]);}
 window._sc=pts;}
// 11. the tank only half full; brass counter of the fuel aboard
function sTank(t){const k=ease(ss(0,3.5,t));const E=[lerp(-34,-29,k),lerp(9,8,k),lerp(42,36,k)],TG=[-8,4.5,8];
 env(E_(DAY,{eye:E,tgt:TG,fov:42,shadow:{c:[-8,0,6],r:26}}));apron(t);jet(xf([0,5.15,0]),{gear:1});fuelTruck(xf([-12,0,10],[0,.35,0]));
 // giant glass gauge: fuel rises to less than half of the gold NEEDED line
 const GP=xf([-15,0,18]);const lvl=.45*ease(ss(.3,2.4,t));const Hh=8;
 draw(CYL,{P:GP,p:[0,0,0],s:[2.4,.3,2.4],c:[.3,.32,.36]});draw(CYL,{P:GP,p:[0,.3+Hh*lvl/2,0],s:[2.15,Math.max(.02,Hh*lvl/2),2.15],c:[1,.68,.2],gold:1});
 draw(CYL,{P:GP,p:[0,.3,0],s:[2.3,Hh,2.3],c:[.85,.92,1],a:.22,g:1,noShadow:1});draw(CYL,{P:GP,p:[0,.3+Hh,0],s:[2.4,.25,2.4],c:[.3,.32,.36]});
 draw(TUBE,{P:GP,p:[0,.3+Hh*.98,0],s:[2.36,.12,2.36],c:[1,.8,.3],u:1,noInk:1});
 window._tk=[cxf(GP,xf([0,.3+Hh*.98,0])).M.slice(12,15),cxf(GP,xf([0,.3+Hh*lvl,0])).M.slice(12,15)];
 if(t>.4)camPlaque(E,TG,24,0,-1.3,2.4,Math.round(10100*ss(.5,2.8,t)),5,'KG ON BOARD');}
// 12. screens go dark
function sDark(t){const off=t>.5;const fl=off&&!(t<.75&&Math.sin(t*90)>0);let E,TG;
 let fv=44;if(t<.95){E=[0,1.75,-1.35];TG=[0,1.1,1.0];fv=66;}else{const k=ease(ss(.95,1.85,t));E=[lerp(-.85,-.8,k),1.8,lerp(2.25,2.05,k)];TG=[-.75,1.5,-.4];}
 env(IN({eye:E,tgt:TG,fov:fv,plP:[0,2.2,.6],plR:off?3:4,plC:off?[.62,.66,.8]:[1,.92,.8],shadow:{c:[0,1,0],r:2},noSky:0,fog:[.9,.86,.82],skyTop:[.3,.48,.82],sunC:[1,.86,.66],sunD:[-.6,.45,-.55]}));
 cockpit({on:!fl,fuel:'off'});cockpitCrew({worry:1,headP:[.15,.3,0],headQ:[.15,-.3,0],gP:t>.95?.4:0});}
// 13. a giant glider: 69 people, RAT spinning
function sGlider(t){const k=ease(ss(0,3.35,t));const E=[lerp(14,20,k),lerp(-9,-7,k),lerp(20,30,k)],TG=[0,-1.5,2];
 env(E_(LATE,{eye:E,tgt:TG,fov:42,far:1500,shadow:{c:[0,0,0],r:30},fogD:.0012}));cloudDeck(-90,TIME*45,0,0);
 jet(xf([0,0,0],[-.06,0,0]),{spin:2.3,rat:1,ratSpin:TIME*18,lit:1});
 if(t>.3)camPlaque(E,TG,16,1.4,3.3,1.15,Math.round(69*ss(.4,1.8,t)),2,'PEOPLE ON BOARD');}
// 14. Captain Bob Pearson: museum exhibit + glider model
function gallery(){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.5,.4,.3],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:[.16,.22,.34],pat:6});
 for(const sd of[-1,1])draw(BOX,{p:[sd*6,4,0],s:[.3,9,20],c:[.16,.22,.34],pat:6});
 for(let i=0;i<4;i++){const x=-3+i*2;draw(CYL,{p:[x,0,2.4],s:[.06,.9,.06],c:[.75,.6,.25],g:.8});draw(SPH,{p:[x,.95,2.4],s:[.09,.09,.09],c:[.85,.68,.28],g:.8});}
 for(let i=0;i<3;i++)lineC(xf([0,0,0]),[-3+i*2,.85,2.4],[-1+i*2,.85,2.4],.03,[.1,.16,.3]);}
function sailplane(P,g){draw(SPH,{P,s:[.12,.12,.8],c:[.97,.97,.97],gold:g});draw(BOX,{P,p:[0,.06,.1],s:[2.6,.02,.16],c:[.97,.97,.97],gold:g});draw(BOX,{P,p:[0,.2,-.72],s:[.02,.3,.14],c:[.97,.97,.97],gold:g});draw(BOX,{P,p:[0,.33,-.75],s:[.5,.02,.1],c:[.97,.97,.97],gold:g});draw(SPH,{P,p:[0,.08,.3],s:[.08,.06,.18],c:[.2,.3,.45],g:1,noInk:1});}
function sPearson(t){const a=-.5+t*.32;const R=lerp(5.4,4.7,ease(ss(0,2.4,t)));const E=[Math.sin(a)*R,lerp(2.5,2.25,ss(0,2,t)),Math.cos(a)*R],TG=[0,1.95,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,4.5,2.5],plC:[1,.88,.66],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));gallery();
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 pilot(xf([0,1.08,0],[0,t*.3,0]),0,{gold:.55,armR:[-.3,0,.3],elbowR:1.2,head:[.1,0,0]});
 sailplane(xf([1.5,2.9+Math.sin(TIME)*.05,-1.5],[.1,.6+Math.sin(TIME*.5)*.1,-.15],1.2),.6);
 draw(CONE,{p:[0,4,0],r:[Math.PI,0,0],s:[.9,1.6,.9],c:[1,.95,.8],u:1,a:.08,add:1,noInk:1,noShadow:1});}
// 15. map table: Winnipeg too far, Gimli close
const GEO={lon0:-99.6,lon1:-93.0,lat0:49.4,lat1:52.4};
function gx_(lon){return (lon-GEO.lon0)/(GEO.lon1-GEO.lon0);}function gy_(lat){return 1-(lat-GEO.lat0)/(GEO.lat1-GEO.lat0);}
const LAKEW=[[-96.95,50.38],[-96.7,50.42],[-96.45,50.6],[-96.35,50.9],[-96.6,51.3],[-96.55,51.65],[-96.25,52.0],[-96.3,52.45],[-97.7,52.45],[-97.4,52.0],[-97.05,51.6],[-97.05,51.2],[-96.92,50.9],[-97.0,50.6]];
const LAKEM=[[-98.2,50.25],[-98.0,50.6],[-98.35,51.1],[-98.8,51.5],[-99.1,51.4],[-98.8,50.9],[-98.5,50.4]];
function mapTex(t){return mkCanvas(1024,1024,(g,w,h)=>{g.fillStyle='#dfe8c9';g.fillRect(0,0,w,h);g.fillStyle='rgba(120,150,90,.15)';for(let i=0;i<60;i++){g.beginPath();g.arc((i*137)%w,(i*271)%h,30+(i%5)*12,0,7);g.fill();}
 for(const L of[LAKEW,LAKEM]){g.beginPath();L.forEach(([lo,la],i)=>{const X=gx_(lo)*w,Y=gy_(la)*h;i?g.lineTo(X,Y):g.moveTo(X,Y);});g.closePath();g.fillStyle='#6fb2dc';g.fill();g.strokeStyle='#3a7aa6';g.lineWidth=4;g.stroke();}
 // small lakes near Red Lake
 g.fillStyle='#6fb2dc';for(const[lo,la,r]of[[-93.9,51.05,18],[-94.4,50.8,14],[-93.5,50.6,12],[-94.9,51.4,16]]){g.beginPath();g.ellipse(gx_(lo)*w,gy_(la)*h,r*1.4,r,0,0,7);g.fill();}
 g.strokeStyle='rgba(90,90,90,.5)';g.setLineDash([14,10]);g.lineWidth=4;g.beginPath();g.moveTo(gx_(-95.15)*w,0);g.lineTo(gx_(-95.15)*w,h);g.stroke();g.setLineDash([]);
 g.fillStyle='#5a5a5a';g.font='700 30px Montserrat';g.textAlign='center';g.fillText('MANITOBA',gx_(-98.4)*w,gy_(49.6)*h);g.fillText('ONTARIO',gx_(-94.1)*w,gy_(49.6)*h);
 const P=[['WINNIPEG',-97.14,49.9],['GIMLI',-96.99,50.63],['RED LAKE',-93.8,51.03]];
 for(const[n,lo,la]of P){const X=gx_(lo)*w,Y=gy_(la)*h;g.beginPath();g.arc(X,Y,13,0,7);g.fillStyle=n==='GIMLI'?'#FFB52E':'#1b2a44';g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();
  g.font='800 40px Montserrat';g.fillStyle='#1b2a44';g.textAlign=n==='RED LAKE'?'right':'left';g.fillText(n,X+(n==='RED LAKE'?10:24),Y+(n==='RED LAKE'?-30:14));}
 // route lines
 const rx=gx_(-93.8)*w,ry=gy_(51.03)*h;const q=ss(.1,.8,t);
 const wx=gx_(-97.14)*w,wy=gy_(49.9)*h;g.strokeStyle='#1b2a44';g.lineWidth=7;g.setLineDash([18,14]);g.beginPath();g.moveTo(rx,ry);g.lineTo(lerp(rx,wx,q),lerp(ry,wy,q));g.stroke();g.setLineDash([]);
 if(t>.9){const a=ss(.9,1.2,t);g.globalAlpha=a;g.strokeStyle='#b3261e';g.lineWidth=12;const cx2=wx+(rx-wx)*.35,cy2=wy+(ry-wy)*.35;g.beginPath();g.moveTo(cx2-26,cy2-26);g.lineTo(cx2+26,cy2+26);g.moveTo(cx2+26,cy2-26);g.lineTo(cx2-26,cy2+26);g.stroke();g.globalAlpha=1;}});}
function sMap(t){const k=ease(ss(0,1.8,t));const E=[lerp(.1,0,k),lerp(3.9,3.6,k),lerp(1.3,1.1,k)],TG=[0,.42,-.05];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,2.4,.8],plR:5,shadow:{c:[0,.8,0],r:1.6},sky:[.95,.92,.86]}));
 draw(BOX,{p:[0,.38,0],s:[2.4,.08,2.2],c:[.45,.3,.17],pat:2,patS:3});draw(BOX,{p:[0,-.5,0],s:[8,1,8],c:[.35,.36,.4],pat:6});
 dynQuad('map',mapTex(t),xf([0,.425,0],[-Math.PI/2,0,0]),{s:[1.7,1.7,1]});
 const u=ss(0,1.7,t);const lo=lerp(-93.8,-95.4,u),la=lerp(51.03,50.85,u);const X=(gx_(lo)-.5)*1.7,Z=(gy_(la)-.5)*1.7;jet(xf([X,.48,Z],[0,-Math.PI/2-.12,0],.0042),{gold:.8});}
// 16. Quintal remembers Gimli
function sQuintal(t){const k=ease(ss(0,3.3,t));const E=[lerp(.85,.8,k),1.8,lerp(2.2,2.0,k)],TG=[.75,1.5,-.4];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,2.2,.6],plR:3.5,plC:[.75,.76,.88],shadow:{c:[0,1,0],r:2},noSky:0,fog:[.92,.86,.8],skyTop:[.34,.5,.84],sunC:[1,.86,.66],sunD:[-.6,.45,-.55],dof:[Math.hypot(...sub(E,TG)),1.2]}));
 cockpit({on:false,fuel:'off'});const pt=ss(1.0,1.6,t);cockpitCrew({gQ:.6,armRQ:[lerp(-1.0,-1.9,pt),0,lerp(.15,.25,pt)],elRQ:lerp(.6,.05,pt),headQ:[.05,-.4*(1-pt),0],headP:[.1,.5,0]});}
// 17. the old air force base from above, beside the lake
function sBase(t){const k=ease(ss(0,1.6,t));const E=[lerp(-130,-115,k),lerp(85,70,k),lerp(150,125,k)],TG=[0,0,-20];
 env(E_(LATE,{eye:E,tgt:TG,fov:40,far:1500,fogD:.0007,shadow:{c:[0,0,-20],r:150}}));gimliField({trees:true});
 draw(BOX,{p:[-40,.035,-60],r:[0,.9,0],s:[40,.06,360],c:[.54,.54,.52],pat:6,patS:.3,noShadow:1});
 for(let i=0;i<4;i++){draw(BOX,{p:[-80,5,-120+i*30],s:[22,10,26],c:[.7,.68,.62],pat:6});draw(CYL,{p:[-80,10,-120+i*30],r:[Math.PI/2,0,0],s:[11,26,4],c:[.55,.56,.58]});}
 raceDay(t);}
// 18. now a racetrack, full of families; the jet appears in the sky
function sRace(t){const k=ease(ss(0,3.5,t));const E=[lerp(25,24,k),lerp(1.7,1.6,k),lerp(16,13,k)],TG=[lerp(8,4,k),lerp(7,12,k),-120];
 env(E_(LATE,{eye:E,tgt:TG,fov:44,far:1500,shadow:{c:[16,0,0],r:24}}));gimliField();raceDay(t);
 const jz=lerp(-230,-150,t/3.5);jet(xf([-4,lerp(40,28,t/3.5),jz],[.1,0,.04]),{gear:1,gold:.7});}
// 19. too high: the side-slip
function sSlip(t){const u=t/4.25;const jz=lerp(-260,-90,u),jy=lerp(70,16,ease(u));const yaw=.38*ss(.3,1.2,t)*(1-ss(3.4,4.2,t)),roll=-.32*ss(.3,1.2,t)*(1-ss(3.4,4.2,t));
 const E=[lerp(-90,-70,u),lerp(30,14,u),jz+lerp(70,40,u)],TG=[-4,jy,jz];
 env(E_(LATE,{eye:E,tgt:TG,fov:40,far:1500,shadow:{c:[-4,jy-10,jz],r:60}}));gimliField();
 jet(xf([-4,jy,jz],[-.12+(.08*(1-ss(3.4,4.2,t))),yaw,roll]),{gear:1,gold:.7,rat:1,ratSpin:TIME*18});
 // track arrow on the ground (where it is really going)
 const a=ss(1.2,1.8,t)*(1-ss(3.6,4.1,t));if(a>0)for(let i=0;i<6;i++)draw(BOX,{p:[-4,jy-6,jz+8+i*4],s:[.6,.1,2.4],c:[1,.72,.2],u:1,a:.7*a,noInk:1,noShadow:1});}
// 20. touchdown: the nose wheel collapses, sparks
function sTouch(t){const z=lerp(-40,30,1-Math.pow(1-ss(0,2.9,t),1.6));const nc=ss(.55,.95,t);const pitch=lerp(-.07,.105,nc);
 const E=[-40,3.8,lerp(84,76,t/2.9)],TG=[-8,2.6,z+15];
 env(E_(LATE,{eye:E,tgt:TG,fov:44,far:1500,shadow:{c:[-8,0,z],r:40},bloom:.5}));gimliField();raceDay(t);
 const yc=5.15;jet(xf([-8,yc+(t<.3?(.3-t)*3:0),z],[pitch,0,0]),{gear:1,noseCollapse:nc,gold:.5});
 if(nc>.6){const nz=z+23.5*Math.cos(pitch);for(let i=0;i<50;i++){const q=((TIME*2.6+i*.137)%1);const ang=i*2.4;draw(SPHL,{p:[-8+Math.sin(ang)*q*3,.25+q*2.4*(1-q)*2,nz-q*10],s:[.16,.16,.16],c:[1,.8-.3*q,.35],u:1,noInk:1,noShadow:1});}
  for(let i=0;i<6;i++){const q=((TIME*.8+i/6)%1);draw(SPH,{p:[-8+Math.sin(i*3)*1.5,.8+q*4,nz-4-q*14],s:[1.2+q*3,1+q*2,1.4+q*3],c:[.75,.74,.72],a:.25*(1-q),noInk:1,noShadow:1});}}}
// 21. the jet stops; slides at the back, racers with extinguishers
function sStop(t){const k=ease(ss(0,2.05,t));const E=[lerp(-44,-48,k),lerp(9,11,k),lerp(78,82,k)],TG=[-8,2,26];
 env(E_(LATE,{eye:E,tgt:TG,fov:42,far:1500,shadow:{c:[-6,0,28],r:40}}));gimliField();
 const z=30,pitch=.105,yc=5.15;jet(xf([-8,yc,z],[pitch,0,0]),{gear:1,noseCollapse:1,gold:.4});
 for(const sd of[-1,1]){const P=xf([-8+sd*3.6,2.2,z-9.0],[0,0,sd*.9]);draw(BOX,{P,s:[.2,3.8,1.2],c:[1,.85,.2],g:.4});}
 for(let i=0;i<4;i++){const P=xf([lerp(10,-3,ss(0,2,t))+i*1.5,0,48+i*1.6],[0,-1.9,0]);civ(P,i,{walk:1,phase:TIME*7+i});draw(CYL,{P,p:[.3,.55,.1],s:[.11,.45,.11],c:[.85,.15,.15]});}
 for(let i=0;i<6;i++){const q=((TIME*.6+i/6)%1);draw(SPH,{p:[-8+Math.sin(i*3)*1.2,.6+q*5,z+22-q*6],s:[1+q*2.5,1+q*2,1+q*2.5],c:[.85,.85,.84],a:.25*(1-q),noInk:1,noShadow:1});}}
// 22. nobody died: wide calm shot
function sNobody(t){const k=ease(ss(0,1.3,t));const E=[lerp(-60,-70,k),lerp(24,30,k),lerp(80,90,k)],TG=[-6,2,26];
 env(E_(LATE,{eye:E,tgt:TG,fov:40,far:1500,shadow:{c:[-6,0,26],r:50}}));gimliField();jet(xf([-8,5.15,30],[.105,0,0]),{gear:1,noseCollapse:1,gold:.3});
 for(let i=0;i<14;i++)civ(xf([6+(i%7)*1.6,0,36+Math.floor(i/7)*2],[0,-1.6,0]),i);}
// 23. it flew for almost 25 more years
function sLater(t){const k=ease(ss(0,3.25,t));const E=[lerp(-70,-50,k),lerp(12,4,k),lerp(60,78,k)],TG=[0,0,lerp(-2,3,k)];
 env(E_(DAY,{eye:E,tgt:TG,fov:40,far:1500,shadow:{c:[0,0,0],r:30},fogD:.0012}));cloudDeck(-120,TIME*70,0,0);jet(xf([0,0,0],[.03,0,.05*Math.sin(TIME)]),{spin:TIME*40,heat:1,gold:.6});}
// archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 draw(CYL,{p:[0,.93,1.2],s:[.03,.25,.03],c:[.3,.3,.32]});jet(xf([0,1.25,1.2],[.05,.6+t*.25,0],.022),{gold:.5});}
// ---------- timeline ----------
const S=[[0,2.6,sGlobe],[2.6,5.65,sCruise],[5.65,8.5,sOrbit],[8.5,11.6,sEngines],[11.6,13.9,sQuestion],[13.9,15.5,sRewind],[15.5,17.6,sGauge],[17.6,19.65,sDipstick],
 [19.65,23.7,sMetric],[23.7,29.95,sClip],[29.95,32.5,sScale],[32.5,36.0,sTank],[36.0,37.85,sDark],[37.85,41.2,sGlider],[41.2,44.8,sPearson],[44.8,46.6,sMap],
 [46.6,49.9,sQuintal],[49.9,51.5,sBase],[51.5,55.0,sRace],[55.0,59.25,sSlip],[59.25,62.15,sTouch],[62.15,64.2,sStop],[64.2,65.5,sNobody],[65.5,68.75,sLater],[68.75,77.0,sArchive]];
const END=77.0;
const YP=y=>(y-1980)/30;
const RIB=[[2.6,YP(1983.55),'23 JULY 1983'],[65.5,YP(2008),'2008']];
function overlays(T,fn,lt){const al=ss(2.6,3.1,T)*(1-ss(68.4,68.75,T));
 badge('GIMLI','CANADA · 1983',LON,LAT,T,al);ribbon(T,RIB,['1980','2010'],al);
 seal(1,'THE MISTAKE',13.95,T);seal(2,'THE GLIDE',36.05,T);seal(3,'THE LANDING',55.05,T);
 if(fn===sCruise)tag('41,000 FEET',W/2,420,3.0,5.6,T,{size:46});
 if(fn===sOrbit)museum('FLIGHT 143','Boeing 767 · almost new','Montreal → Edmonton',560,960,5.9,8.4,T,'r');
 if(fn===sEngines)tag(T<10.2?'LEFT ENGINE: OFF':'BOTH ENGINES: OFF',W/2,420,9.3,11.55,T,{size:42});
 if(fn===sQuestion)bigText([['OUT OF',96,PARCH],['FUEL?',130,GOLD]],11.8,13.85,T,620);
 if(fn===sRewind)tag('EARLIER THAT DAY',W/2,420,14.2,15.45,T,{size:42});
 if(fn===sGauge)tag('FUEL GAUGES: BROKEN',W/2,420,15.7,17.55,T,{size:40});
 if(fn===sDipstick)tag('MEASURED BY HAND',W/2,420,17.8,19.6,T,{size:42});
 if(fn===sMetric)tag(T<21.65?'CANADA GOES METRIC':'THIS JET: KILOGRAMS',W/2,420,T<21.65?19.85:21.8,T<21.65?21.6:23.65,T,{size:40});
 if(fn===sClip)tag('THE CONVERSION',W/2,420,23.9,25.6,T,{size:42});
 if(fn===sScale){const p0=proj(window._sc?window._sc[0]:[0,0,0]),p1=proj(window._sc?window._sc[1]:[0,0,0]);tag('1 KG',p0[0],p0[1]-150,30.2,32.45,T,{size:44,pointer:1});tag('1 POUND',p1[0],p1[1]-150,30.4,32.45,T,{size:40,pointer:1});}
 if(fn===sTank&&window._tk){const a=proj(window._tk[0]);tag('NEEDED: 22,300 KG',a[0],a[1]-70,33.4,35.95,T,{size:36,pointer:1});}
 if(fn===sDark)tag('POWER GONE',W/2,420,36.6,37.8,T,{size:44});
 if(fn===sGlider)tag('EMERGENCY PROPELLER',W/2,420,38.1,40.0,T,{size:38});
 if(fn===sPearson)museum('BOB PEARSON','Captain · glider pilot','hobby: gliding',560,1000,41.6,44.7,T,'r');
 if(fn===sMap)tag('WINNIPEG: TOO FAR',W/2,420,45.4,46.55,T,{size:40});
 if(fn===sQuintal)museum('MAURICE QUINTAL','First Officer','once served at Gimli',560,1000,46.9,49.8,T,'r');
 if(fn===sBase)tag('GIMLI · OLD AIR BASE',W/2,420,50.0,51.45,T,{size:40});
 if(fn===sRace)tag('NOW: A RACETRACK',W/2,420,51.7,54.95,T,{size:42});
 if(fn===sSlip)tag('THE SIDE-SLIP',W/2,420,56.4,59.2,T,{size:44});
 if(fn===sTouch)tag('NOSE WHEEL COLLAPSES',W/2,420,59.5,62.1,T,{size:38});
 if(fn===sStop)tag('STOPPED',W/2,420,62.4,64.15,T,{size:46});
 if(fn===sNobody)bigText([['NOBODY',100,PARCH],['DIED',120,GOLD]],64.3,65.45,T,620);
 if(fn===sLater)tag('FLEW UNTIL 2008',W/2,420,65.8,68.7,T,{size:42});
 if(fn===sArchive){archiveCard([['THE "GIMLI GLIDER"'],'With no engine power, the jet glided','for about 17 minutes and landed','safely with all 69 people on board.','That is how it got its nickname.'],69.0,T);{const a=ss(74.6,75.2,T);if(a>0){cx.fillStyle=`rgba(14,27,44,${a})`;cx.fillRect(0,0,W,H);}}outro(74.6,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
