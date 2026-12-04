// ===== THE GREAT HANOI RAT HUNT (1902) — HistoryWithinSeconds =====
const SEAL_Y=640;
const SUBS=window.SUBS_DATA;
const LON=105.85,LAT=21.03;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1]},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
tree=function(P,k,c,type){k=k||1;type=type||'broad';const v=Math.abs(Math.round((P.M[12]*7.3+P.M[14]*3.1)))%3;const tc=c||(type==='pine'?[.2,.42,.24]:[.3,.55,.26]);
 const key=type+v;const def=treeDef(type,v*3+1);
 const tm=propMesh('trunk'+key,trunkSDF(def),[-2,-.06,-2],[2,def.trunkH+1.8,2],.035);draw(tm,{P,s:[k,k,k],c:[.4,.28,.17],pat:2,patS:7});
 const cm=propMesh('can'+key,canopySDF(def,v*1.7),type==='pine'?[-1.5,.8,-1.5]:[-2.4,1.0,-2.4],type==='pine'?[1.5,4.6,1.5]:[2.4,4.0,2.4],.05);draw(cm,{P,s:[k,k,k],c:tc});};
// ---------- environments: humid tropical daylight ----------
const DAY={sky:[.86,.88,.88],gnd:[.52,.5,.42],sunC:[.95,.86,.7],sunD:[-.4,.78,.5],fog:[.88,.9,.88],fogD:.005,skyTop:[.36,.58,.86],clouds:.55,toon:.15};
const D=o=>Object.assign({},DAY,o);
const EVE={sky:[.98,.8,.62],gnd:[.5,.42,.36],sunC:[1,.82,.6],sunD:[-.7,.45,.4],fog:[.95,.8,.66],fogD:.006,skyTop:[.42,.5,.8],clouds:.45,cloudC:[1,.8,.66],toon:.15};
const EV=o=>Object.assign({},EVE,o);
const IN=o=>Object.assign({noSky:1,sky:[.95,.88,.78],gnd:[.5,.44,.36],sunC:[.8,.74,.66],sunD:[-.3,.85,.4],fog:[.5,.46,.4],fogD:.01,plC:[1,.88,.66],plR:10,toon:.12},o);
const SEW=o=>Object.assign({noSky:1,sky:[.62,.66,.62],gnd:[.36,.34,.3],sunC:[.45,.48,.46],sunD:[-.2,.9,.3],fog:[.16,.2,.2],fogD:.03,plC:[1,.78,.45],plR:7,toon:.12},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
let GK='';const flatHF=()=>0;
function ground(key,hf,c,box,pat){if(GK!==key){setGrid(box[0],box[1],box[2],box[3],hf);GK=key;}draw(GRID,{c:c||[.5,.6,.3],pat:pat||1,patS:1.1});}
// ---------- rat ----------
function ratSDF(){return(x,y,z)=>{let d=SD.ell(x,y,z,[0,.085,-.02],[.068,.068,.13]);d=SD.smin(d,SD.ell(x,y,z,[0,.09,.1],[.048,.05,.07]),.03);
 d=SD.smin(d,SD.ell(x,y,z,[0,.078,.165],[.024,.024,.045]),.02);for(const sd of[-1,1])d=SD.smin(d,SD.ell(x,y,z,[sd*.035,.14,.095],[.022,.026,.008]),.008);return Math.max(d,-y+.01);};}
function rat(P,o){o=o||{};const t=o.t||0,run=o.run||0,ph=o.phase||0;const c=o.c||[.44,.38,.34];const g=o.gold||0;
 const b=run*Math.abs(Math.sin(ph))*.025;const H=cxf(P,xf([0,b,0],[run*.08*Math.sin(ph*2),0,0]));
 draw(propMesh('ratB',ratSDF(),[-.11,0,-.18],[.11,.2,.25],.008),{P:H,c,gold:g});
 const FX=Object.assign({},H,{noInk:1});for(const sd of[-1,1]){draw(SPH,{P:FX,p:[sd*.028,.112,.145],s:[.011,.011,.011],c:[.03,.02,.02],g:1});draw(SPH,{P:FX,p:[sd*.036,.14,.1],s:[.014,.017,.004],c:[.85,.62,.6]});}
 draw(SPH,{P:FX,p:[0,.08,.21],s:[.01,.009,.008],c:[.9,.55,.55]});
 for(const[sx,sz,off]of[[-.045,.08,0],[.045,.08,Math.PI],[-.05,-.07,Math.PI],[.05,-.07,0]]){const a=Math.sin(ph+off)*.035*run;draw(SPH,{P:FX,p:[sx,.012,sz+a],s:[.02,.012,.028],c:[.86,.64,.6]});}
 if(!o.noTail){let p0=[0,.07,-.14];for(let i=1;i<=8;i++){const u=i/8;const p1=[Math.sin(t*6+u*3+ph)*.03*u+(o.curl||0)*u*u*.12,.05-u*.04,-.14-u*.26];lineC(H,p0,p1,.009*(1-u*.6),[.82,.62,.58],{noInk:1,gold:g*.6});p0=p1;}}
 else draw(SPH,{P:FX,p:[0,.075,-.148],s:[.016,.016,.01],c:[.78,.58,.55],gold:g});}
// many rats scurrying along a path f(u)->[x,y,z,yaw]
function ratRun(n,t,f,o){o=o||{};const R=rnd(o.seed||5);for(let i=0;i<n;i++){const off=R(),sp=.12+R()*.12;const u=((t*sp+off)%1);const q=f(u,i,R);if(!q)continue;
 rat(xf([q[0],q[1],q[2]],[0,q[3],0],o.k||1),{t,run:1,phase:t*22+i,noTail:o.noTail?(o.noTail===true||i%o.noTail==0):0,c:[[.44,.38,.34],[.36,.32,.3],[.5,.44,.38]][i%3]});}}
// ---------- people ----------
function nonla(HT0,c){const HT=cxf(HT0,xf([0,0,-.02],[-.28,0,0]));draw(CONE,{P:HT,p:[0,.03,0],s:[.28,.2,.28],c:c||[.9,.82,.58],pat:2,patS:14});draw(TUBE,{P:HT,p:[0,.035,0],s:[.27,.01,.27],c:[.75,.66,.44],noInk:1});}
function pith(HT){draw(SPH,{P:HT,p:[0,.06,-.005],s:[.13,.11,.15],c:[.96,.95,.9]});draw(SPH,{P:HT,p:[0,.03,-.005],s:[.2,.03,.23],c:[.94,.93,.88]});draw(CYL,{P:HT,p:[0,.03,0],s:[.135,.02,.155],c:[.5,.45,.35],noInk:1});}
function headXF(P,BN){return cxf(boneXF(Object.assign({},P),BN,3),xf([0,1.615,0]));}
// Vietnamese worker / townsperson
const VCOAT=[[.28,.3,.45],[.55,.42,.3],[.2,.22,.26],[.62,.55,.42],[.4,.32,.28]];
function local(P,i,o){o=o||{};const fem=o.female!==undefined?o.female:(i%3==1);let BN;
 if(fem)BN=person(P,Object.assign({female:1,coat:[[.62,.3,.36],[.3,.42,.55],[.8,.72,.5]][i%3],shirt:[.95,.94,.9],pants:[.12,.1,.1],longcoat:1,jacket:true,noVneck:1,hairStyle:'bun',hair:HAIRS[1],skin:[.88,.7,.55],seed:30+i},o));
 else BN=person(P,Object.assign({coat:VCOAT[i%5],shirt:[.9,.88,.82],pants:i%2?[.85,.82,.74]:[.18,.16,.15],jacket:false,noVneck:1,shortSleeve:o.work?1:0,hair:HAIRS[1],skin:[.86,.66,.5],seed:30+i},o));
 if(o.hat!==false)nonla(headXF(P,BN));return BN;}
function french(P,i,o){o=o||{};const BN=person(P,Object.assign({coat:[.95,.94,.9],shirt:[.97,.97,.95],tie:[.15,.15,.2],pants:[.94,.93,.88],shoes:[.3,.2,.12],moustache:1,hair:HAIRS[i%3==0?2:0],seed:50+i},o));if(o.hat!==false)pith(headXF(P,BN));return BN;}
// ---------- architecture ----------
const OCHRE=[.95,.8,.45],SHUT=[.25,.48,.36];
function villa(P,o){o=o||{};house(P,{w:o.w||7,d:6,floors:2,style:'plaster',wall:o.wall||OCHRE,roof:[.66,.3,.2],trim:[.96,.94,.86],door:SHUT});}
function tubeHouse(P,i){const c=[[.86,.76,.6],[.78,.68,.56],[.9,.84,.7],[.74,.6,.5]][i%4];draw(BOX,{P,p:[0,2.4,0],s:[3,4.8,6],c,pat:6,patS:1.5});draw(BOX,{P,p:[0,4.85,0],r:[0,0,0],s:[3.2,.1,6.2],c:[.62,.32,.22]});
 for(const sd of[-1,1])draw(BOX,{P,p:[0,5.4,sd*1.5],r:[sd*.5,0,0],s:[3.3,.15,3.4],c:[.6,.3,.2],pat:4,patS:2});
 draw(BOX,{P,p:[0,1.1,3.02],s:[2.2,2.2,.05],c:[.35,.22,.14],pat:2,patS:4});draw(BOX,{P,p:[0,3.6,3.02],s:[1.6,1.1,.05],c:SHUT});draw(BOX,{P,p:[0,3.0,3.2],s:[3.0,.08,.4],c:[.4,.26,.15]});
 // shop awning
 draw(BOX,{P,p:[0,2.45,3.5],r:[.35,0,0],s:[3,.05,1.1],c:[[.75,.25,.2],[.3,.5,.4],[.85,.7,.3],[.3,.4,.6]][i%4]});}
function boulevard(t){ground('F',flatHF,[.6,.58,.52],[-70,70,-70,70],7);draw(BOX,{p:[0,.01,1.5],s:[120,.02,5],c:[.68,.62,.52],pat:7,patS:1});
 for(let i=0;i<5;i++)villa(xf([-18+i*9,0,-6]),{wall:[OCHRE,[.96,.9,.76],[.92,.72,.52]][i%3]});
 for(let i=0;i<8;i++){const x=-21+i*6;tree(xf([x,0,-1.6]),1.1,null,'broad');}for(const x of[-12,0,12])lamppost(xf([x,0,4.3]),0);}
function oldQuarter(t){ground('F',flatHF,[.6,.58,.52],[-70,70,-70,70],7);draw(BOX,{p:[0,.01,1],s:[120,.02,4],c:[.62,.58,.5],pat:7,patS:1});
 for(let i=0;i<9;i++)tubeHouse(xf([-12+i*3.05,0,-4.5]),i);for(let i=0;i<9;i++)tubeHouse(xf([-12+i*3.05,0,9.5],[0,Math.PI,0]),i+2);
 barrel(xf([-3,0,-.6]));crate(xf([2.4,0,-.8]));crate(xf([2.9,0,-.7]),[.6,.45,.3]);for(const x of[-6,6])draw(CYL,{p:[x,0,-.8],s:[.4,.5,.4],c:[.5,.36,.26],pat:2});}
// ================= SCENES =================
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.5)*2.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
function sGlobe(t){const k=ease(ss(0,1.7,t));env({...SPACE,eye:[0,0,lerp(6.2,3.0,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.0,ss(.7,1.3,t));stars(90,40);}
// 1. hook: tailless rats in the Old Quarter
function sHook(t){let E,TG;if(t<2.7){const k=ease(ss(0,2.7,t));E=[lerp(-1.8,-1.2,k),lerp(1.05,.9,k),lerp(3.6,3.0,k)];TG=[.5,.75,-.6];}else{const k=ease(ss(2.7,5.7,t));const rx=lerp(-1.5,1.6,k);E=[rx-.55,.28,1.25];TG=[rx+.25,.1,.4];}
 env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:7},dof:t>2.7?[1.0,.6]:null}));oldQuarter(t);
 if(t<2.7){const P=xf([1.8,0,-1.4],[0,-.5,0]);local(P,1,{armR:[-1.6,-.3,.3],elbowR:.2,head:[.3,-.3,0],mouthO:1});const P2=xf([.2,0,-2],[0,.3,0]);french(P2,0,{head:[.35,.2,0],worry:1});
  ratRun(5,t,(u,i)=>[lerp(-4,5,u),0,.4+i*.22,Math.PI/2],{noTail:true,seed:3,k:1.25});}
 else{const k=ss(2.7,5.7,t);const rx=lerp(-1.5,1.6,ease(k));rat(xf([rx+.25,0,.4],[0,Math.PI/2,0],1.0),{t,run:1,phase:t*22,noTail:1,gold:.9});
  ratRun(3,t,(u,i)=>[lerp(-3,4,u),0,-.2-i*.25,Math.PI/2],{noTail:true,seed:9});}}
// 2. rewind: the timeline spins back
function sRewind(t){const k=ease(ss(0,1.5,t));const E=[lerp(-1,2,k),lerp(.5,9,k),lerp(2,5.5,k)],TG=[0,0,-.5];env(D({eye:E,tgt:TG,fov:46,desat:.5*(1-k)+.2,shadow:{c:[0,0,0],r:9}}));oldQuarter(t);
 ratRun(4,-t*3,(u,i)=>[lerp(-4,5,u),0,.2+i*.2,Math.PI/2],{noTail:true,seed:3});}
// 3. map: French Indochina
const ML0=96,ML1=118,MA0=6,MA1=27;
function mapXZ(lon,lat){const s=Math.max(ML1-ML0,MA1-MA0);return[((lon-ML0)/s-.5*(ML1-ML0)/s)*18,((MA1-lat)/s-.5*(MA1-MA0)/s)*18];}
const MAPC=mkCanvas(1024,1024,(g,w,h)=>{const s=Math.max(ML1-ML0,MA1-MA0);const X=x=>((x-ML0)/s+.5-.5*(ML1-ML0)/s)*w,Y=y=>((MA1-y)/s+.5-.5*(MA1-MA0)/s)*h;
 g.fillStyle='#86b8cf';g.fillRect(0,0,w,h);
 g.fillStyle='#ead9b4';g.strokeStyle='#6b5530';g.lineWidth=3;LAND.forEach(poly=>{g.beginPath();poly.forEach(([x,y],i)=>{i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y));});g.closePath();g.fill();g.stroke();});
 // French Indochina (approximate outline of Vietnam, Laos, Cambodia)
 const FI=[[102.1,22.4],[103.5,22.7],[105.3,23.3],[106.7,22.8],[108.0,21.6],[106.7,20.7],[105.8,19.1],[106.5,18.1],[107.4,16.6],[108.8,15.4],[109.3,13.5],[109.2,11.6],[107.8,10.6],[106.6,10.4],[105.1,8.6],[104.6,10.4],[103.0,10.8],[102.4,12.4],[102.6,13.8],[100.1,18.2],[101.2,19.5],[100.5,20.2],[101.6,21.2]];
 g.fillStyle='rgba(242,182,64,.55)';g.strokeStyle='#7a4a08';g.lineWidth=4;g.beginPath();FI.forEach(([x,y],i)=>i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y)));g.closePath();g.fill();g.stroke();
 g.font='700 30px Cinzel';g.textAlign='center';g.fillStyle='#5a3204';g.fillText('FRENCH',X(104.6),Y(15.8));g.fillText('INDOCHINA',X(104.6),Y(15.8)+36);
 g.fillStyle='#3a3020';g.font='700 34px Cinzel';g.fillText('CHINA',X(104),Y(25.2));
 g.font='700 24px Cinzel';g.fillText('HONG KONG',X(114.17),Y(22.3)+34);g.beginPath();g.arc(X(114.17),Y(22.3),8,0,6.283);g.fill();
 g.fillText('HANOI',X(105.85)-56,Y(21.03)-10);});
function mapEnv(E,TG){env({noSky:1,bg:[.86,.84,.8],sky:[.95,.92,.86],gnd:[.62,.58,.52],sunC:[.66,.62,.56],sunD:[-.3,.9,.4],fog:[.86,.84,.8],fogD:.003,eye:E,tgt:TG,fov:42,shadow:false,ao:0,toon:.12});
 draw(BOX,{p:[0,-.6,0],s:[21,1,21],c:[.42,.26,.14],pat:2,patS:1});useTex('map',MAPC);draw(QUAD,{p:[0,-.055,0],r:[-Math.PI/2,0,0],s:[18,18,1],c:[1,1,1],tex:3,u:1,noInk:1});}
function star3(P,g){for(let i=0;i<5;i++){draw(BOX,{P,p:[0,0,0],r:[0,i/5*6.283,0],s:[.1,.08,.55],c:[.98,.76,.22],g:.9,gold:g});}}
function sCapital(t){const h=mapXZ(LON,LAT);const k=ease(ss(0,3,t));const E=[lerp(h[0]+1,h[0]+.4,k),lerp(16,9,k),lerp(h[1]+9,h[1]+6.5,k)],TG=[lerp(h[0]+1,h[0],k),0,lerp(h[1]+2.5,h[1]+.6,k)];mapEnv(E,TG);
 const s=ss(.3,.9,t);star3(xf([h[0],.15+.05*Math.sin(t*4),h[1]],[0,t,0],s*1.3),1);draw(CONE,{p:[h[0],1.6*s,h[1]],r:[Math.PI,0,0],s:[.2*s,1.2*s,.2*s],c:[1,.72,.2],gold:1});}
function sPlague(t){const h=mapXZ(LON,LAT),hk=mapXZ(114.17,22.3);const k=ease(ss(0,5,t));const mx=(h[0]+hk[0])/2;const E=[lerp(mx+1,mx,k),lerp(17,19,k),lerp(h[1]+11,h[1]+9,k)],TG=[mx,0,lerp(h[1]+1.5,h[1]+.8,k)];mapEnv(E,TG);
 star3(xf([h[0],.15,h[1]],[0,t,0],1.1),.6);
 // plague spreading from Hong Kong: pulsing ring + dots drifting along the coast
 const sp=ss(1.8,4.8,t);for(let r=0;r<3;r++){const q=((t*.6+r/3)%1);draw(TUBE,{p:[hk[0],.05,hk[1]],s:[.3+q*2.2,.04,.3+q*2.2],c:[.85,.25,.2],u:1,a:.7*(1-q),noInk:1,noShadow:1});}
 draw(SPH,{p:[hk[0],.1,hk[1]],s:[.3,.15,.3],c:[.85,.25,.2],g:.5});
 const R=rnd(4);for(let i=0;i<24;i++){const u=R(),j=R();if(u>sp)continue;const p=[lerp(hk[0],h[0]+.8,u)+(j-.5)*1.5,.08,lerp(hk[1],h[1],u)+(R()-.5)*1.2];draw(SPHL,{p,s:[.11,.11,.11],c:[.85,.25,.2],u:1,noShadow:1,noInk:1});}
 // a steamship carrying rats along the coast
 const sh=ss(.5,4.5,t);const sp2=[lerp(hk[0]-.4,h[0]+2.2,sh),.12,lerp(hk[1]+.4,h[1]+1.3,sh)];const yaw=Math.atan2(h[0]-hk[0],h[1]-hk[1]);
 draw(SPH,{p:sp2,r:[0,yaw,0],s:[.22,.12,.6],c:[.2,.2,.22]});draw(BOX,{p:[sp2[0],.25,sp2[2]],r:[0,yaw,0],s:[.22,.12,.3],c:[.95,.94,.9]});draw(CYL,{p:[sp2[0],.3,sp2[2]],s:[.05,.25,.05],c:[.75,.25,.2]});
 for(let i=0;i<5;i++){const q=(t*.8+i*.2)%1;draw(SPH,{p:[sp2[0]+Math.sin(yaw)*-.2*q,.58+q*.5,sp2[2]-Math.cos(yaw)*.2*q],s:[.06+q*.1,.06+q*.1,.06+q*.1],c:[.6,.6,.62],a:.5*(1-q),u:1,noInk:1,noShadow:1,id:0});}}
// 4. French Quarter boulevard → sewer cutaway
function sewerCut(t,o){o=o||{};// soil block cut open along z=0 (camera looks from +z)
 const TY=-3.2,TR=1.4;draw(BOX,{p:[0,-.5,-4],s:[60,1,8],c:[.5,.42,.32],pat:7,patS:1});// street slab top layer
 draw(BOX,{p:[0,-1.4,-4],s:[60,1.8,8],c:[.55,.4,.28],pat:7,patS:.8});draw(BOX,{p:[0,TY-TR-1.5,-4],s:[60,3,8],c:[.5,.36,.25],pat:7,patS:.8});
 // tunnel: back wall, floor, vault (brick)
 draw(BOX,{p:[0,TY,-6],s:[60,2*TR+.6,.4],c:[.62,.36,.26],pat:3,patS:1.6});draw(BOX,{p:[0,TY-TR-.05,-3],s:[60,.3,6],c:[.5,.32,.24],pat:3,patS:1.6});
 draw(BOX,{p:[0,TY+TR+.2,-3],s:[60,.4,6],c:[.6,.35,.25],pat:3,patS:1.6});
 // water channel
 draw(BOX,{p:[0,TY-TR+.15,-3.4],s:[60,.05,1.6],c:[.24,.34,.3],pat:5,g:.6});
 // soil frame on the cut face (sections above and below the tunnel)
 draw(BOX,{p:[0,TY+TR+1.1,-.02],s:[60,1.4,.06],c:[.56,.42,.3],pat:7,patS:.8});draw(BOX,{p:[0,TY-TR-1.0,-.02],s:[60,1.6,.06],c:[.5,.36,.25],pat:7,patS:.8});
 draw(BOX,{p:[0,TY+TR+.3,-.01],s:[60,.25,.08],c:[.66,.36,.26],pat:3,patS:2});draw(BOX,{p:[0,TY-TR-.15,-.01],s:[60,.25,.08],c:[.66,.36,.26],pat:3,patS:2});
 // pipes from the villas down into the sewer (cut in half)
 for(const x of(o.pipes||[-6,3,12])){draw(CYL,{p:[x,TY+TR+.35,.02],s:[.2,2.9-.35,.2],c:[.5,.5,.54],g:.6});draw(BOX,{p:[x,-.15,-1],s:[.36,.3,2.1],c:[.5,.5,.54],g:.6});}
 // lanterns
 for(const x of[-9,0,9])draw(SPH,{p:[x,TY+TR-.2,-5.7],s:[.12,.16,.12],c:[1,.82,.45],u:1,noInk:1});}
function villaRow(){for(let i=0;i<4;i++)villa(xf([-12+i*9,0,-5]),{wall:[OCHRE,[.96,.9,.76],[.92,.72,.52]][i%3]});draw(BOX,{p:[0,.01,1],s:[60,.02,3],c:[.68,.62,.52],pat:7});for(let i=0;i<6;i++)tree(xf([-14+i*6,0,-.6]),1.0);}
function sQuarter(t){let E,TG;if(t<3.1){const k=ease(ss(0,3.1,t));E=[lerp(-8,-4,k),lerp(3.5,2.6,k),lerp(13,11,k)];TG=[0,3,-5];}else{const k=ease(ss(3.1,6.4,t));E=[lerp(-1,1,k),lerp(2.5,.2,k),lerp(17,15,k)];TG=[lerp(0,1,k),lerp(1.8,-1.6,k),-2];}
 env(D({eye:E,tgt:TG,fov:46,shadow:{c:[0,0,-3],r:12}}));
 if(t<3.1){boulevard(t);french(xf([-2,0,1.6],[0,.6,0]),0,{walk:1,phase:t*6});french(xf([-1.2,0,1.3],[0,.4,0]),2,{female:1,dress:[.95,.92,.88],hat:false,walk:1,phase:t*6+1});}
 else{villaRow();sewerCut(t);for(let i=0;i<3;i++)french(xf([-3+i*2.5,0,1],[0,.5,0]),i,{});
  // flush: water drop travelling down the pipe
  for(const x of[-6,3,12]){const q=((t-3.1)*.8+x*.1)%1;draw(SPH,{p:[x,lerp(-.3,-1.7,q),.25],s:[.1,.14,.1],c:[.5,.7,.9],u:1,noInk:1});}}}
// 5. the rats' paradise inside the sewer
function sParadise(t){const k=ease(ss(0,3.4,t));const E=[lerp(-3,-1.5,k),-2.7,lerp(4.5,3.2,k)],TG=[lerp(1,0,k),-3.6,-3.5];
 env(SEW({eye:E,tgt:TG,fov:46,plP:[0,-2.2,-2],shadow:{c:[0,-4,-3],r:5},bloom:.3}));sewerCut(t,{pipes:[-6,3]});
 ratRun(26,t,(u,i,R)=>[lerp(-7,7,u),-4.45+.0,-2.4-(i%5)*.45,Math.PI/2*(i%2?1:-1)],{seed:7});
 // rats in the pipe mouth and on the ledge
 for(let i=0;i<5;i++)rat(xf([2.5+i*.3,-4.45,-5.2+(i%2)*.4],[0,-1+i*.5,0]),{t,phase:i});
 // glinting eyes in the dark far end
 for(let i=0;i<10;i++)draw(SPHL,{p:[-6+i*1.3,-4.3+(i%3)*.08,-5.6],s:[.03,.03,.03],c:[1,.85,.4],u:1,noInk:1,noShadow:1});}
// 6. hiring the hunters
function manhole(P,open){draw(CYL,{P,p:[0,.0,0],s:[.5,.03,.5],c:[.15,.15,.16],noInk:1});if(open)draw(CYL,{P,p:[.8,.02,.3],s:[.5,.04,.5],c:[.35,.35,.38],g:.6});else draw(CYL,{P,p:[0,.02,0],s:[.5,.04,.5],c:[.35,.35,.38],g:.6});}
function sHire(t){let E,TG;if(t<3.6){const k=ease(ss(0,3.6,t));E=[lerp(-.4,-.9,k),lerp(1.8,1.65,k),lerp(-2.6,-2.4,k)];TG=[.8,1.2,1.0];}else{const k=ease(ss(3.6,7.4,t));E=[lerp(-2,-1.2,k),-2.8,lerp(3.4,2.8,k)];TG=[.8,-3.6,-3];}
 if(t<3.6){env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:6}}));boulevard(t);manhole(xf([.6,.02,1.4]),1);
  draw(BOX,{p:[-1.2,.75,.2],s:[1.4,.06,.7],c:[.45,.3,.18],pat:2});for(const[x,z]of[[-1.8,-.1],[-.6,-.1],[-1.8,.5],[-.6,.5]])draw(BOX,{p:[x,.37,z],s:[.06,.74,.06],c:[.38,.24,.12]});
  french(xf([-1.2,0,-.45]),0,{armR:[-1.2,0,.2],elbowR:.8,head:[.2,.3,0],mouthO:t>.4&&t<1.6});
  // coins on the table
  for(let i=0;i<6;i++)draw(CYL,{p:[-1.0+i*.04,.79+i*.0,.25],s:[.04,.01,.04],c:[.95,.75,.3],g:.9,gold:.8,noInk:1});
  for(let i=0;i<5;i++){const P=xf([-.4+i*.75,0,1.0+(i%2)*.4],[0,Math.PI+(i-2)*.25,0]);local(P,i*2,{female:false,work:1,head:[.1,0,0],armL:i==4?[-.4,0,-.2]:undefined});}
  // lantern held by one worker
  draw(BOX,{p:[2.6,.9,1.5],s:[.14,.2,.14],c:[1,.85,.5],u:1});}
 else{env(SEW({eye:E,tgt:TG,fov:44,plP:[.4,-2.6,-2.6],plR:5,shadow:{c:[0,-4,-3],r:4},bloom:.35}));sewerCut(t,{pipes:[-6]});
  for(let i=0;i<2;i++){const P=xf([-.6+i*1.8,-4.6,-3.2+i*.5],[0,.6-i*1.1,0]);local(P,i*2,{female:false,work:1,lean:.4,armR:[-1.0,0,.1],elbowR:.4,armL:[-.8,0,-.1],elbowL:.6});
   draw(BOX,{p:[-.6+i*1.8+.35,-3.6,-2.8+i*.5],s:[.14,.2,.14],c:[1,.85,.5],u:1});}
  ratRun(10,t,(u,i)=>[lerp(-6,6,u),-4.45,-3.4-(i%4)*.4,Math.PI/2],{seed:2});
  // sack + wicker trap
  draw(SPH,{p:[1.6,-4.3,-2.4],s:[.3,.32,.28],c:[.72,.62,.42],pat:6,patS:4});draw(BOX,{p:[.6,-4.4,-2.2],s:[.5,.3,.3],c:[.62,.5,.3],pat:2,patS:14});}}
// 7. the counting yard: plaque rolling up
function sCount(t){const k=ease(ss(0,6,t));const E=[lerp(4,6,k),lerp(2,4.5,k),lerp(6,9,k)],TG=[0,1.2,-1];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,-1],r:8}}));
 ground('F',flatHF,[.6,.58,.52],[-70,70,-70,70],7);villa(xf([0,0,-7]),{w:12});
 // sacks piling up
 const n=Math.floor(6+28*ss(.3,5.5,t));const R=rnd(6);for(let i=0;i<n;i++){const x=-3+R()*4.5,z=-3+R()*2.5,y=(i%8)*.12;draw(SPH,{p:[x,.25+y,z],s:[.28,.25,.3],c:[.72,.62,.42],pat:6,patS:4});}
 draw(BOX,{p:[2.4,.75,0],s:[1.4,.06,.7],c:[.45,.3,.18],pat:2});draw(BOX,{p:[2.4,.37,0],s:[1.3,.7,.6],c:[.38,.24,.12],pat:2});
 french(xf([2.4,0,-.65]),1,{armR:[-1.1,0,.2],elbowR:1.2+.15*Math.sin(t*8),head:[.4,0,0]});draw(BOX,{p:[2.3,.8,.05],s:[.5,.03,.35],c:[.95,.92,.82]});
 for(let i=0;i<4;i++){const P=xf([-1+i*1.1,0,1.4],[0,Math.PI+.4,0]);local(P,i*2+1,{female:false,work:1,armR:[-1.2,0,.2],elbowR:.6});draw(SPH,{p:[-1+i*1.1+.3,.9,1.0],s:[.2,.22,.2],c:[.72,.62,.42],pat:6,patS:4});}
 camPlaque(E,TG,5,0,.75,.6,Math.round(20000*ease(ss(1.6,5.4,t))),5,'RATS IN ONE DAY');}
// 8. not enough: rats still pouring from a drain
function sNotEnough(t){const k=ease(ss(0,1.1,t));const E=[lerp(1.6,1.2,k),.6,lerp(2.6,2.2,k)],TG=[0,.2,0];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:4}}));oldQuarter(t);
 draw(BOX,{p:[0,.25,-1.0],s:[1.2,.5,.1],c:[.5,.48,.44],pat:6});draw(BOX,{p:[0,.12,-.94],s:[.8,.22,.05],c:[.06,.06,.07],noInk:1});
 ratRun(14,t*1.5,(u,i)=>{const a=(i/14-.5)*2.4;return[Math.sin(a)*u*2.5,0,-.9+Math.cos(a)*u*2.5,a];},{seed:12});}
// 9. the reward poster, then the tail counter
const POSTER=mkCanvas(512,700,(g,w,h)=>{g.fillStyle='#f3ead2';g.fillRect(0,0,w,h);g.strokeStyle='#2a2118';g.lineWidth=10;g.strokeRect(16,16,w-32,h-32);g.fillStyle='#2a2118';g.textAlign='center';
 g.font='700 46px Cinzel';g.fillText('VILLE DE HANOI',w/2,96);g.fillRect(60,120,w-120,4);g.font='900 92px Montserrat';g.fillStyle='#a3261c';g.fillText('PRIME',w/2,240);
 g.fillStyle='#2a2118';g.font='800 64px Montserrat';g.fillText('1 CENT',w/2,350);g.font='700 52px Montserrat';g.fillText('PAR RAT',w/2,420);g.font='600 30px Montserrat';g.fillText('(reward: 1 cent per rat)',w/2,480);
 // rat silhouette
 g.beginPath();g.ellipse(w/2,585,70,34,0,0,6.283);g.fill();g.beginPath();g.ellipse(w/2+78,575,34,24,0,0,6.283);g.fill();g.lineWidth=6;g.beginPath();g.moveTo(w/2-66,592);g.quadraticCurveTo(w/2-150,620,w/2-170,560);g.stroke();});
function sReward(t){let E,TG;if(t<4.3){const k=ease(ss(0,4.3,t));E=[lerp(-1.4,-.6,k),lerp(1.8,1.75,k),lerp(4.4,3.3,k)];TG=[.3,1.6,-.2];}else{const k=ease(ss(4.3,6.9,t));E=[lerp(1.3,1.0,k),lerp(1.55,1.4,k),lerp(1.0,.8,k)];TG=[-.05,.88,-.15];}
 if(t<4.3){E=[lerp(-.4,.1,ease(ss(0,4.3,t))),lerp(2.0,1.9,ease(ss(0,4.3,t))),lerp(4.6,3.6,ease(ss(0,4.3,t)))];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,-1],r:5}}));oldQuarter(t);noticeBoard();useTex('post',POSTER);draw(QUAD,{p:[.3,1.75,-.16],s:[1.0,1.37,1],c:[1,1,1],tex:3,u:1,noInk:1,gold:ss(1,1.6,t)*.5});
  for(let i=0;i<4;i++){const P=xf([[-1.9,-1.2,1.6,2.3][i],0,.2+(i%2)*.5],[0,Math.PI+[-.5,-.3,.3,.5][i],0]);local(P,i,{head:[-.15,0,0],armR:i==2?[-2.2,0,.3]:undefined,elbowR:i==2?.3:undefined});}}
 else{env(IN({eye:E,tgt:TG,fov:44,plP:[0,2.4,.6],plR:6,shadow:{c:[0,.8,0],r:2}}));draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.5,.36,.22],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.4],s:[12,5,.2],c:[.85,.78,.62],pat:6});
  draw(BOX,{p:[0,.8,-.2],s:[1.8,.08,.7],c:[.45,.28,.15],pat:2,patS:2});draw(BOX,{p:[0,.4,-.2],s:[1.7,.75,.6],c:[.38,.24,.12],pat:2});
  french(xf([0,0,-.9]),1,{armR:[-1.2,0,.2],elbowR:.9,head:[.35,0,0]});
  // basket of tails (thin strings) + coin
  draw(CYL,{p:[-.5,.84,-.2],s:[.22,.14,.22],c:[.7,.56,.32],pat:2,patS:14});for(let i=0;i<9;i++){const a=i*.7;lineC(xf([-.5,.98,-.2]),[Math.cos(a)*.1,0,Math.sin(a)*.1],[Math.cos(a)*.22,.08+.03*Math.sin(i),Math.sin(a)*.22],.008,[.78,.58,.55],{noInk:1});}
  const hand=ss(4.5,5.3,t);local(xf([.2,0,.75],[0,Math.PI,0]),3,{female:false,armR:[-1.2,0,.1],elbowR:.3,head:[.25,0,0]});
  tailObj(xf([lerp(.25,0,hand),.85,lerp(.35,-.05,hand)],[0,.6,0]),.9);
  const cn=ss(5.4,6.0,t);if(cn>0)draw(CYL,{p:[lerp(-.1,.15,cn),.86+Math.sin(cn*Math.PI)*.15,lerp(-.3,.2,cn)],r:[cn*6,0,0],s:[.06,.012,.06],c:[.98,.78,.3],g:.9,gold:1});}}
// 10. the mistake: freeze on the tail
function sMistake(t){const k=ease(ss(0,1.7,t));const E=[lerp(.7,.45,k),lerp(1.3,1.15,k),lerp(.9,.55,k)],TG=[0,.88,-.1];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,2.4,.6],plR:6,desat:.5,shadow:{c:[0,.8,0],r:2},dof:[Math.hypot(...sub(E,TG)),.4]}));draw(BOX,{p:[0,-.5,0],s:[16,1,16],c:[.5,.36,.22],pat:2,patS:1.4});draw(BOX,{p:[0,2.4,-2.4],s:[12,5,.2],c:[.85,.78,.62],pat:6});
 draw(BOX,{p:[0,.8,-.2],s:[1.8,.08,.7],c:[.45,.28,.15],pat:2,patS:2});tailObj(xf([0,.85,-.05],[0,.6,0]),1);
 draw(CYL,{p:[-.5,.84,-.2],s:[.22,.14,.22],c:[.7,.56,.32],pat:2,patS:14});}
// 11. release: tailless rat let go in an alley, babies follow
function sRelease(t){const k=ease(ss(0,4.9,t));const E=[lerp(1.2,.9,k),lerp(1.3,1.15,k),lerp(3.8,3.5,k)],TG=[lerp(0,.2,k),.3,lerp(.2,.8,k)];env(EV({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:4}}));oldQuarter(t);
 const op=ss(.4,1.0,t);// cage
 draw(BOX,{p:[0,.15,0],s:[.5,.3,.35],c:[.7,.58,.36],pat:2,patS:16});draw(BOX,{p:[.26,.15+op*.12,0],r:[0,0,-op*1.3],s:[.02,.3,.35],c:[.65,.52,.3],pat:2,patS:16});
 local(xf([-.6,0,-.3],[0,.9,0]),4,{female:false,lean:.6,armR:[-1.0,0,.1],elbowR:.3,head:[.4,0,0],mouthO:0});
 const out=ss(1.0,2.6,t);rat(xf([lerp(.3,.5,out),0,lerp(0,1.5,out)],[0,out>0?0:Math.PI/2,0],1.1),{t,run:out>0&&out<1?1:0,phase:t*22,noTail:1,gold:.8});
 // babies appear (more rats)
 const bb=ss(3.0,4.6,t);for(let i=0;i<8;i++){if(i/8>bb)break;const a=i*.8;rat(xf([.5+Math.cos(a)*(.3+i*.06),0,1.5+Math.sin(a)*(.25+i*.05)],[0,a+t,0],.55),{t,run:1,phase:t*20+i,noTail:0});}}
// 12. rat farm outside the city
function hutV(P){hut(P,{wall:[.78,.66,.46],roof:[.8,.7,.42]});}
function sFarm(t){const k=ease(ss(0,3,t));const E=[lerp(4.2,3.4,k),lerp(1.9,1.5,k),lerp(4.6,3.8,k)],TG=[1.2,.6,0];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:7},sunC:[1,.88,.7]}));
 ground('R',(x,z)=>.08*Math.sin(x*.5)*Math.cos(z*.4),[.55,.66,.32],[-70,70,-70,70]);
 // rice paddies (water + rows)
 for(let i=0;i<3;i++)draw(BOX,{p:[-8+i*7,.03,-8],s:[6,.04,5],c:[.3,.45,.42],pat:5,g:.6});
 for(let i=0;i<3;i++)for(let r=0;r<8;r++)for(let c2=0;c2<6;c2++)draw(CONE,{p:[-10.4+i*7+c2*.9,.04,-10+r*.6],s:[.06,.25,.06],c:[.45,.7,.3],noInk:1,noShadow:1});
 hutV(xf([-2.5,0,-2]));for(let i=0;i<4;i++)tree(xf([-12+i*7,0,-14]),1.2,[.3,.55,.25],'acacia');
 // stacked cages full of rats
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){const x=.6+i*.7,y=j*.45,z=0;cage(xf([x,y,z]),.5);
  for(let q=0;q<2;q++)rat(xf([x-.12+q*.22,.02+y,z+.05],[0,q*2+t*.5,0],.55),{t,phase:i+q});}
 local(xf([2.8,0,.6],[0,-.8,0]),5,{female:false,armR:[-.5,0,.1],elbowR:1.2,head:[.2,-.3,0]});
 // farmer feeding: bowl of rice
 draw(CYL,{p:[2.4,.02,.9],s:[.15,.06,.15],c:[.9,.88,.8]});}
// 13. the reward is scrapped
function sScrapped(t){const k=ease(ss(0,1.8,t));const E=[lerp(-.6,-.2,k),1.8,lerp(3.8,3.2,k)],TG=[.3,1.4,-.2];noticeBoard();env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,-1],r:5},desat:.25}));oldQuarter(t);
 const f=ss(.6,1.6,t);useTex('post',POSTER);const P=xf([.3,lerp(1.75,.15,f*f),-.16+f*.5],[-f*1.3,0,f*.6]);draw(QUAD,{P,s:[1.0,1.37,1],c:[1,1,1],tex:3,u:1,noInk:1});draw(BOX,{P,p:[0,0,-.01],s:[1.04,1.41,.02],c:[.9,.85,.7]});
 // red "cancelled" bar stamped across
 if(f<.05)draw(BOX,{p:[.3,1.75,-.13],r:[0,0,.5],s:[1.2,.16,.01],c:[.8,.15,.12],u:1,noInk:1});}
// 14. 1903: plague reaches Hanoi anyway — quiet street, quarantine flag
function sPlague03(t){const k=ease(ss(0,3.2,t));const E=[lerp(-3,-2,k),lerp(2.4,2.0,k),lerp(5.4,4.6,k)],TG=[.8,2.1,-1.4];env(EV({eye:E,tgt:TG,fov:46,desat:.35,shadow:{c:[0,0,-1],r:8}}));oldQuarter(t);
 // yellow quarantine flags
 for(const x of[-.9,1.6]){lineC(xf([x,2.2,-1.2]),[0,0,0],[.9,.6,0],.03,[.4,.3,.2]);for(let i=0;i<8;i++){const u=i/8;draw(BOX,{p:[x+.9+u*.8,2.55+Math.sin(t*4+u*4)*.03,-1.2+Math.sin(t*5+u*5)*.04*u],s:[.105,.6,.015],c:[.98,.82,.18],noInk:1,gold:.6});}}
 // a doctor in white with a mask walks the empty street
 french(xf([lerp(-2,1,ss(0,3.2,t)),0,.6],[0,Math.PI/2,0]),2,{walk:1,phase:t*5.5,coat:[.97,.97,.97],longcoat:1,hat:false});
 rat(xf([2.5-t*.6,0,1.4],[0,-Math.PI/2,0],1),{t,run:1,phase:t*22,noTail:1});}
// 15. the lesson: a coin feeding more and more rats
function sLesson(t){const a=.6+t*.25;const R=lerp(3.2,4.2,ease(ss(0,3.3,t)));const E=[Math.sin(a)*R,lerp(1.4,2.2,ease(ss(0,3.3,t))),Math.cos(a)*R],TG=[0,.6,0];
 env(IN({eye:E,tgt:TG,fov:44,sky:[.8,.78,.86],sunC:[.66,.62,.7],fog:[.14,.14,.2],plP:[0,3,1],plC:[1,.9,.7],plR:7,shadow:{c:[0,.5,0],r:2.5},bloom:.4}));
 draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.42,.32,.24],pat:2,patS:1.3});
 draw(CYL,{p:[0,0,0],s:[.6,.9,.6],c:[.88,.86,.82],pat:6,patS:2});draw(CYL,{p:[0,.9,0],s:[.68,.06,.68],c:[.94,.92,.88]});
 const CP=xf([0,1.3,0],[0,a+.5*Math.sin(t*2),0]);draw(CYL,{P:CP,r:[Math.PI/2,0,0],p:[0,0,-.025],s:[.32,.05,.32],c:[.98,.78,.3],g:.9,gold:1});useTex('coin',COIN);for(const sd of[-1,1])draw(QUAD,{P:CP,p:[0,0,sd*.028],r:[0,sd<0?Math.PI:0,0],s:[.5,.5,1],c:[1,1,1],tex:3,u:1,noInk:1,gold:.6});
 const n=Math.floor(4+30*ss(.3,3.0,t));for(let i=0;i<n;i++){const ang=i*2.4,r=1.0+(i%6)*.32;rat(xf([Math.cos(ang+t*.4)*r,0,Math.sin(ang+t*.4)*r],[0,-ang-t*.4,0],.9),{t,run:1,phase:t*20+i,noTail:i%2==0});}}
// archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 useTex('post',POSTER);draw(QUAD,{p:[-.3,.94,1.2],r:[-Math.PI/2,0,.25],s:[.42,.58,1],c:[1,1,1],tex:3,u:1,noInk:1});rat(xf([.45,.93,1.25],[0,-.6,0],1.2),{t,noTail:1,gold:.3});}
// ---------- timeline ----------
const S=[[0,1.75,sGlobe],[1.75,7.45,sHook],[7.45,8.95,sRewind],[8.95,11.9,sCapital],[11.9,18.35,sQuarter],[18.35,21.65,sParadise],[21.65,26.8,sPlague],[26.8,34.15,sHire],
 [34.15,40.2,sCount],[40.2,41.3,sNotEnough],[41.3,48.15,sReward],[48.15,49.85,sMistake],[49.85,54.8,sRelease],[54.8,57.75,sFarm],[57.75,59.6,sScrapped],[59.6,62.75,sPlague03],[62.75,66.2,sLesson],[66.2,74.0,sArchive]];
const END=74.0;
const YP=y=>(y-1890)/25;
const RIB=[[1.8,YP(1902.5),'1902'],[7.5,YP(1902.05),'EARLY 1902'],[26.85,YP(1902.3),'APRIL 1902'],[34.2,YP(1902.45),'JUNE 1902'],[59.65,YP(1903.2),'1903']];
function overlays(T,fn,lt){const al=ss(1.75,2.25,T)*(1-ss(65.9,66.2,T));
 badge('HANOI','FRENCH INDOCHINA · 1902',LON,LAT,T,al);ribbon(T,RIB,['1890','1915'],al);
 seal(1,'THE SEWERS',11.95,T);seal(2,'THE HUNT',26.85,T);seal(3,'THE TWIST',48.2,T);
 if(fn===sHook)tag(T<4.45?'HANOI · 1902':'NO TAIL',W/2,420,1.9,7.4,T,{size:42});
 if(fn===sRewind)bigText([['REWIND',100,GOLD]],7.5,8.9,T,560);
 if(fn===sCapital)tag('CAPITAL OF FRENCH INDOCHINA',W/2,420,9.1,11.85,T,{size:32});
 if(fn===sQuarter)tag(T<15.0?'THE FRENCH QUARTER':'NEW SEWERS + FLUSH TOILETS',W/2,420,12.1,18.3,T,{size:34});
 if(fn===sParadise)tag('A PARADISE FOR RATS',W/2,420,18.5,21.6,T,{size:38});
 if(fn===sPlague)tag(T<23.9?'RATS CAN SPREAD PLAGUE':'PLAGUE · HONG KONG, 1894',W/2,420,21.8,26.75,T,{size:34});
 if(fn===sHire)tag(T<30.4?'HIRED RAT HUNTERS':'PAID PER RAT',W/2,420,27.0,34.1,T,{size:38});
 if(fn===sNotEnough)tag('NOT ENOUGH',W/2,420,40.3,41.25,T,{size:42});
 if(fn===sReward)tag(T<45.6?'1 CENT PER RAT':'PROOF: THE TAIL',W/2,420,41.5,48.1,T,{size:40});
 if(fn===sMistake)tag('THE MISTAKE',W/2,420,48.3,49.8,T,{size:42});
 if(fn===sRelease)tag(T<52.8?'CUT THE TAIL, FREE THE RAT':'MORE RATS = MORE TAILS',W/2,420,50.0,54.75,T,{size:32});
 if(fn===sFarm)tag('RAT FARMS',W/2,420,55.0,57.7,T,{size:42});
 if(fn===sScrapped)tag('REWARD CANCELLED',W/2,420,57.9,59.55,T,{size:40});
 if(fn===sPlague03)tag('PLAGUE REACHES HANOI · 1903',W/2,420,59.8,62.7,T,{size:32});
 if(fn===sLesson)tag('REWARD THE WRONG THING...',W/2,420,62.9,66.1,T,{size:34});
 if(fn===sArchive){archiveCard([['THE RAT EFFECT'],'Historian Michael Vann found','this story in French files.','He calls it "the rat effect":','a reward that makes','the problem worse.'],66.4,T);outro(72.0,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
function tailObj(P,g){let p0=[0,0,0];for(let i=1;i<=18;i++){const u=i/18;const p1=[Math.sin(u*2.6)*.07,0,-u*.3];lineC(P,p0,p1,.012*(1-u*.65),[.82,.6,.56],{noInk:1,gold:g});p0=p1;}}
function cage(P,g){const c=[.7,.56,.32];for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])draw(BOX,{P,p:[x*.28,.2,z*.2],s:[.04,.4,.04],c,gold:g});for(const y of[.01,.4]){draw(BOX,{P,p:[0,y,-.2],s:[.6,.03,.03],c,gold:g});draw(BOX,{P,p:[0,y,.2],s:[.6,.03,.03],c,gold:g});draw(BOX,{P,p:[-.28,y,0],s:[.03,.03,.4],c,gold:g});draw(BOX,{P,p:[.28,y,0],s:[.03,.03,.4],c,gold:g});}
 draw(BOX,{P,p:[0,.41,0],s:[.6,.02,.44],c:[.75,.62,.38],pat:2,patS:16});draw(BOX,{P,p:[0,0,0],s:[.6,.02,.44],c:[.6,.48,.3]});for(let i=0;i<7;i++)draw(BOX,{P,p:[-.24+i*.08,.2,.2],s:[.012,.4,.012],c,noInk:1,gold:g});for(let i=0;i<7;i++)draw(BOX,{P,p:[-.24+i*.08,.2,-.2],s:[.012,.4,.012],c,noInk:1});}
const COIN=mkCanvas(256,256,(g,w,h)=>{g.fillStyle='#f2c24c';g.beginPath();g.arc(128,128,126,0,6.283);g.fill();g.strokeStyle='#a8761c';g.lineWidth=10;g.beginPath();g.arc(128,128,112,0,6.283);g.stroke();
 g.fillStyle='#8a5a10';g.textAlign='center';g.textBaseline='middle';g.font='900 110px Montserrat';g.fillText('1',128,112);g.font='800 40px Montserrat';g.fillText('CENT',128,190);});

function noticeBoard(){for(const sx of[-.35,.95])draw(BOX,{p:[sx,1.2,-.22],s:[.08,2.4,.08],c:[.42,.28,.16],pat:2,patS:5});draw(BOX,{p:[.3,1.75,-.22],s:[1.5,1.7,.06],c:[.5,.34,.2],pat:2,patS:3});draw(BOX,{p:[.3,2.65,-.15],r:[.3,0,0],s:[1.7,.06,.35],c:[.45,.3,.18]});}
