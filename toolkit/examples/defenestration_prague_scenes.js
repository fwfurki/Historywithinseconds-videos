// ===== THE DEFENESTRATION OF PRAGUE (23 May 1618) — HistoryWithinSeconds =====
const SEAL_Y=640;
const SUBS=window.SUBS_DATA;
const LON=14.42,LAT=50.09;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
const FLM=[];function flFree(){while(FLM.length){const m=FLM.pop();gl.deleteVertexArray(m.vao);gl.deleteBuffer(m.pb);gl.deleteBuffer(m.nb);gl.deleteBuffer(m.ib);}}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1],noShadow:1},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
tree=function(P,k,c,type){k=k||1;type=type||'broad';const v=Math.abs(Math.round((P.M[12]*7.3+P.M[14]*3.1)))%3;const tc=c||(type==='pine'?[.2,.42,.24]:[.34,.56,.26]);
 const key=type+v;const def=treeDef(type,v*3+1);
 const tm=propMesh('trunk'+key,trunkSDF(def),[-2,-.06,-2],[2,def.trunkH+1.8,2],.035);draw(tm,{P,s:[k,k,k],c:[.4,.28,.17],pat:2,patS:7});
 const cm=propMesh('can'+key,canopySDF(def,v*1.7),type==='pine'?[-1.5,.8,-1.5]:[-2.4,1.0,-2.4],type==='pine'?[1.5,4.6,1.5]:[2.4,4.0,2.4],.05);draw(cm,{P,s:[k,k,k],c:tc});};
// ---------- environments: bright late-spring day ----------
const DAY={sky:[.8,.84,.9],gnd:[.5,.48,.42],sunC:[.86,.8,.68],sunD:[-.45,.78,.45],fog:[.82,.88,.95],fogD:.003,skyTop:[.26,.5,.9],clouds:.4,toon:.15};
const D=o=>Object.assign({},DAY,o);
const IN=o=>Object.assign({noSky:1,sky:[.82,.78,.72],gnd:[.46,.4,.34],sunC:[.66,.6,.52],sunD:[-.3,.8,.5],fog:[.4,.36,.32],fogD:.016,plC:[.95,.84,.66],plR:10,toon:.12},o);
const SPACE={bg:[.04,.07,.13],fog:[.04,.07,.13],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.55,.52,.48],sunD:[.8,.3,.5],ink:.8,inkFar:50};
const STONE=[.86,.82,.74],ROOF=[.42,.26,.2];
// ---------- terrain: castle hill sloping down to the moat ----------
let GK='';
function hillHF(x,z){const q=Math.max(0,z-8);return -Math.min(q*.9,9)+.25*Math.sin(x*.3)*ss(9,14,z);}
function flatHF(){return 0;}
function hill(){if(GK!=='H'){setGrid(-90,90,-60,120,hillHF);GK='H';}draw(GRID,{c:[.5,.62,.32],pat:1,patS:1.2});}
function flat(c,pat){if(GK!=='F'){setGrid(-120,120,-120,120,flatHF);GK='F';}draw(GRID,{c:c||[.5,.62,.32],pat:pat||1,patS:1.2});}
// castle wing: wall face at z=0 facing +z, windows; the window of the story at x=0, sill height WY
const WY=20;
function castle(o){o=o||{};const H=26;draw(BOX,{p:[0,H/2-2,-6],s:[44,H+4,12],c:STONE,pat:6,patS:.7});
 draw(BOX,{p:[0,H+3,-6],r:[0,0,0],s:[44,.6,12.6],c:[.7,.66,.6]});
 for(const sd of[-1,1])draw(BOX,{p:[0,H+3.3+2.2,-6+sd*3.1],r:[sd*.62,0,0],s:[44.4,.4,7.6],c:ROOF,pat:4,patS:1.2});
 for(let j=0;j<4;j++)for(let i=-7;i<=7;i++){const x=i*2.9,y=3+j*5.6;if(o.skip&&i===0&&j===3)continue;const op=(i===0&&j===3);
  draw(BOX,{p:[x,y,.02],s:[1.5,2.6,.1],c:op?[.1,.08,.07]:[.3,.38,.46],g:op?0:.8,noInk:op?0:1});draw(BOX,{p:[x,y-1.4,.15],s:[1.9,.18,.35],c:[.95,.93,.88]});draw(BOX,{p:[x,y+1.45,.1],s:[1.9,.3,.2],c:[.95,.93,.88]});
  if(!op){draw(BOX,{p:[x,y,.08],s:[.08,2.6,.04],c:[.95,.95,.92],noInk:1});draw(BOX,{p:[x,y+.3,.08],s:[1.5,.08,.04],c:[.95,.95,.92],noInk:1});}}
 // open window shutters on the story window
 const sw=o.shut===undefined?1:o.shut;for(const sd of[-1,1])draw(BOX,{p:[sd*(.75+.38*sw),WY+.2+0*0,.05+.38*(1-sw)*0],r:[0,sd*sw*1.3,0],s:[.06,2.5,.75],c:[.35,.25,.16],pat:2,patS:4});
 // corner tower
 draw(CYL,{p:[24,-3,-4],s:[4,H+6,4],c:STONE,pat:6});draw(CONE,{p:[24,H+3,-4],s:[4.6,7,4.6],c:ROOF,pat:4});}
function castleScene(o){hill();castle(o);for(let i=0;i<8;i++){const x=-24+i*7+(i%2)*2;if(Math.abs(x)<5)continue;tree(xf([x,hillHF(x,10+(i%3)*4),10+(i%3)*4]),1.2,null,i%3?'broad':'pine');}
 if(!o||o.heap!==false)dungHeap(xf([0,0,2.2]),1);}
function dungHeap(P,k){draw(SPH,{P,p:[0,0,0],s:[2.2*k,.9*k,1.6*k],c:[.4,.3,.18],pat:7,patS:2});draw(SPH,{P,p:[.6*k,.3*k,.2*k],s:[1.1*k,.6*k,.9*k],c:[.36,.27,.16],pat:7,patS:2});
 for(let i=0;i<6;i++)draw(BOX,{P,p:[Math.sin(i*1.9)*1.4*k,.55*k,Math.cos(i*1.3)*.9*k],r:[i,i*2,i*.5],s:[.5,.04,.06],c:[.85,.75,.4]});}
// ---------- people: 17th-century dress ----------
const NOB=[[.16,.16,.2],[.35,.18,.16],[.2,.28,.22],[.3,.24,.18],[.22,.22,.32]];
function noble(P,i,o){const bid=person(P,Object.assign({coat:NOB[i%5],pants:[.14,.13,.13],longcoat:1,shirt:[.95,.94,.9],hat:i%2?'flat':'bowler',hatc:[.1,.09,.09],moustache:1,beard:i%3==0,hair:HAIRS[i%4],shoes:[.1,.08,.07],seed:20+i},o||{}));ruff(P,o&&o.noRuff);return bid;}
function ruff(P,no){if(no)return;}
function official(P,i,o){return noble(P,i,Object.assign({coat:[[.12,.12,.16],[.5,.12,.14],[.26,.2,.32]][i%3],hat:'none',hair:HAIRS[3-(i%2)],beard:1},o||{}));}
function townsman(P,i,o){return person(P,Object.assign({coat:[[.45,.32,.2],[.3,.38,.5],[.55,.5,.4],[.35,.4,.3]][i%4],pants:[.3,.26,.22],jacket:false,shirt:[.9,.88,.82],hat:i%2?'flat':'none',hatc:[.3,.22,.15],dress:i%3==1?[[.5,.28,.24],[.3,.4,.55]][i%2]:undefined,hairStyle:i%3==1?'bun':undefined,hair:HAIRS[i%4],seed:50+i},o||{}));}
function king(P,o){person(P,Object.assign({coat:[.1,.1,.12],pants:[.08,.08,.1],longcoat:1,shirt:[.95,.94,.9],hair:HAIRS[2],moustache:1,beard:1,seed:7},o||{}));
 const C=cxf(P,xf([0,(o&&o.sit)?1.3:1.79,0]));for(let i=0;i<8;i++){const a=i/8*6.283;draw(CONE,{P:C,p:[Math.sin(a)*.1,.06,Math.cos(a)*.1],s:[.025,.08,.025],c:[1,.78,.25],g:.8});}draw(CYL,{P:C,s:[.11,.05,.11],c:[1,.78,.25],g:.8});}
// falling person: tumbling pose
function faller(P,i,spin,o){const R=cxf(P,xf([0,.9,0],[spin,spin*.3,spin*.15]));official(cxf(R,xf([0,-.9,0])),i,Object.assign({armL:[-2.4,0,-.6],armR:[-2.4,0,.6],elbowL:.3,elbowR:.3,worry:1,mouthO:1},o||{}));}
// horse
function horseSDF(){return(x,y,z)=>{let d=SD.ell(x,y,z,[0,1.35,0],[.3,.36,.8]);d=SD.smin(d,SD.rc(x,y,z,[0,1.5,.6],[0,2.0,.98],.2,.13),.15);d=SD.smin(d,SD.rc(x,y,z,[0,2.05,1.0],[0,1.78,1.38],.13,.08),.06);return d;};}
function horse(P,o){o=o||{};const c=o.c||[.38,.24,.14];const m=propMesh('horse',horseSDF(),[-.5,.8,-1.0],[.5,2.4,1.6],.035);draw(m,{P,c});
 const w=o.walk||0,ph=o.phase||0;for(const[sx,sz,off]of[[-.15,.55,0],[.15,.55,Math.PI],[-.15,-.55,Math.PI*.5],[.15,-.55,Math.PI*1.5]]){const a=Math.sin(ph+off)*.5*w;
  const hip=[sx,1.15,sz];const knee=[sx,.6,sz+Math.sin(a)*.45];const foot=[sx,.04,knee[2]+Math.sin(a+.6*w)*.3];lineC(P,hip,knee,.07,c,{noShadow:0});lineC(P,knee,foot,.05,c,{noShadow:0});draw(CYL,{P,p:foot,s:[.07,.06,.07],c:[.15,.12,.1]});}
 lineC(P,[0,1.5,-.75],[0,.9,-1.0-Math.sin(ph)*.1*w],.07,[.15,.1,.06]);for(let i=0;i<5;i++)draw(SPH,{P,p:[0,2.05-i*.13,.92-i*.07],s:[.05,.07,.06],c:[.15,.1,.06]});
 draw(BOX,{P,p:[0,1.72,0],s:[.62,.1,.7],c:[.45,.12,.1]});}
// ===================== SCENES =====================
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.3)*1.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R+10,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1});}}
function sGlobe(t){const k=ease(ss(0,2.3,t));env({...SPACE,eye:[0,0,lerp(5.6,2.9,k)],tgt:[0,0,0],fov:40});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.6,ss(1.0,1.6,t));stars(80,40);}
// 2. cold open: three men fall from the castle window
function sThrow(t){const k=ease(ss(0,3.9,t));const E=[lerp(13,10,k),lerp(3,4,k),lerp(36,30,k)],TG=[0,lerp(12,9,k),0];env(D({eye:E,tgt:TG,fov:48,shadow:{c:[0,8,0],r:26}}));castleScene();
 for(let i=0;i<3;i++){const t0=.3+i*.9;const d=t-t0;if(d<0){continue;}const y=Math.max(1.3,WY-.8-4.9*d*d),z=1.2+Math.min(d,1.8)*.6;const P=cxf(xf([(i-1)*.7,y-.9,z]),xf([0,0,0]),{gold:.6});faller(P,i,d*3+i);}}
// 3. they get up and walk away
function sWalk(t){const k=ease(ss(0,1.8,t));const E=[lerp(6,5,k),lerp(2.4,2.4,k),lerp(13,11.5,k)],TG=[.8,1.0,3];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,3],r:8}}));castleScene();
 for(let i=0;i<3;i++){const s=ss(.2+i*.15,.7+i*.15,t);const P=xf([(i-1)*1.1+s*2.2+t*.6*s,lerp(.6,hillHF(0,3.8),s),lerp(2.6,3.8,s)],[0,1.3,0]);official(P,i,{walk:s>.5?1:0,phase:t*6+i,lean:(1-s)*.5,worry:1});}}
// 4. map: Bohemia inside the Habsburg lands
const MAPC=document.createElement('canvas');MAPC.width=1024;MAPC.height=1024;let MAPD=0;const ML0=2,ML1=30,MA0=40,MA1=58;
const BOH=[[12.1,50.3],[13,50.65],[14.3,51.05],[15.0,50.95],[16.3,50.65],[16.6,50.2],[16.3,49.6],[15.0,49.0],[14.7,48.6],[13.8,48.75],[12.9,49.35],[12.4,49.8]];
function mapXZ(lon,lat){const sx=(ML1-ML0),sy=(MA1-MA0)*1.5;const s=Math.max(sx,sy);return[((lon-ML0)/s-.5*sx/s)*20,((MA1-lat)*1.5/s-.5*sy/s)*20];}
function drawMap(){if(MAPD)return;MAPD=1;const g=MAPC.getContext('2d');g.fillStyle='#7fb3c9';g.fillRect(0,0,1024,1024);
 const sx=(ML1-ML0),sy=(MA1-MA0)*1.5,s=Math.max(sx,sy);const X=x=>((x-ML0)/s+.5-.5*sx/s)*1024,Y=y=>((MA1-y)*1.5/s+.5-.5*sy/s)*1024;
 g.fillStyle='#e8dcb6';g.strokeStyle='#6b5530';g.lineWidth=3;LAND.forEach(poly=>{g.beginPath();poly.forEach(([x,y],i)=>{i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y));});g.closePath();g.fill();g.stroke();});
 g.fillStyle='#f2b640';g.strokeStyle='#7a4a08';g.lineWidth=5;g.beginPath();BOH.forEach(([x,y],i)=>i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y)));g.closePath();g.fill();g.stroke();
 const lab=(t,lo,la,c,s)=>{g.font=`700 ${s||40}px Cinzel`;g.textAlign='center';g.fillStyle=c;g.fillText(t,X(lo),Y(la));};
 lab('BOHEMIA',14.6,49.35,'#5a3204',40);lab('PRAGUE',14.4,50.42,'#3a2a10',26);lab('VIENNA',16.4,47.6,'#3a3020',34);lab('HOLY ROMAN EMPIRE',9.5,52.6,'rgba(58,48,32,.7)',40);
 g.fillStyle='#3a2a10';g.beginPath();g.arc(X(14.42),Y(50.09),9,0,6.283);g.fill();g.beginPath();g.arc(X(16.37),Y(48.21),9,0,6.283);g.fill();}
function mapBase(){drawMap();useTex('mapP',MAPC);draw(QUAD,{p:[0,0,0],r:[-Math.PI/2,0,0],s:[20,20,1],c:[1,1,1],tex:3,u:1});}
function mapEnv(E,TG,o){env(Object.assign({noSky:1,bg:[.86,.84,.8],sky:[.85,.85,.85],gnd:[.6,.6,.6],sunC:[.6,.58,.54],sunD:[-.3,.9,.4],fog:[.86,.84,.8],fogD:.003,eye:E,tgt:TG,fov:44,shadow:false},o||{}));}
function sMap(t){const k=ease(ss(0,3.7,t));const c=mapXZ(14.5,lerp(51,50,k));const E=[c[0],lerp(26,17,k),c[1]+lerp(9,6,k)],TG=[c[0],0,c[1]];mapEnv(E,TG);mapBase();
 const p=mapXZ(14.42,50.09);const s=ss(.4,.9,t);draw(CONE,{p:[p[0],.8*s,p[1]],r:[Math.PI,0,0],s:[.18*s,.7*s,.18*s],c:[1,.72,.2],gold:1});}
// 5. Protestant town below a Habsburg castle
function square(){flat([.62,.58,.52],6);const r=rnd(4);const WC=[[.92,.82,.62],[.86,.6,.45],[.95,.9,.78],[.78,.62,.5],[.9,.78,.5]];
 for(let i=0;i<7;i++)house(xf([-15+i*5,0,-9],[0,0,0]),{w:4.8,d:6,floors:3,style:'plaster',wall:WC[i%5],roof:ROOF,trim:[.95,.94,.9],door:true});
 for(let i=0;i<4;i++)house(xf([-12,0,-3+i*5.2],[0,Math.PI/2,0]),{w:5,d:6,floors:3,style:'plaster',wall:WC[(i+2)%5],roof:ROOF,trim:[.95,.94,.9],door:true});
 // church with two spires
 draw(BOX,{p:[9,5,-14],s:[8,10,10],c:[.9,.86,.78],pat:6});for(const sd of[-1,1]){draw(BOX,{p:[9+sd*2.6,10,-9.5],s:[2.4,20,2.4],c:[.9,.86,.78],pat:6});draw(CONE,{p:[9+sd*2.6,20,-9.5],s:[1.9,7,1.9],c:[.2,.22,.24]});draw(SPH,{p:[9+sd*2.6,27.2,-9.5],s:[.25,.25,.25],c:[1,.8,.3],g:.8});}
 for(let i=0;i<4;i++)lamppost(xf([-6+i*5,0,1.5]));}
function sTown(t){const k=ease(ss(0,3.6,t));const E=[lerp(-2,1,k),lerp(2.4,3.2,k),lerp(14,12,k)],TG=[2,lerp(2.6,5,k),-6];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,-3],r:16}}));square();
 for(let i=0;i<10;i++){const z=-4+(i%3)*2.4,x=-8+i*1.9;townsman(xf([x+Math.sin(t*.6+i)*.4*(i%2),0,z],[0,i*.7,0]),i,{walk:i%2,phase:t*6+i});}
 // the Habsburg ruler on a balcony (gold)
 const B=xf([-0,6.2,-5.9]);draw(BOX,{P:B,p:[0,-.1,0],s:[3.2,.2,1.3],c:[.9,.88,.82]});for(let i=0;i<7;i++)draw(CYL,{P:B,p:[-1.4+i*.47,0,.55],s:[.05,.7,.05],c:[.92,.9,.84]});draw(BOX,{P:B,p:[0,.72,.55],s:[3.2,.08,.1],c:[.92,.9,.84]});
 king(cxf(B,xf([0,0,0]),{gold:.6}),{armR:[-1.6,0,.4],elbowR:.2});
 for(const sd of[-1,1])draw(BOX,{p:[sd*1.2,4.6,-5.95],s:[.8,2.2,.05],c:[.95,.85,.3]});}
// 6. the Letter of Majesty (1609)
const LET=document.createElement('canvas');LET.width=512;LET.height=640;(()=>{const g=LET.getContext('2d');const gr=g.createLinearGradient(0,0,0,640);gr.addColorStop(0,'#f6ecd2');gr.addColorStop(1,'#e4d2a8');g.fillStyle=gr;g.fillRect(0,0,512,640);
 g.fillStyle='#5a3a1a';g.font='700 40px Cinzel';g.textAlign='center';g.fillText('LETTER',256,80);g.fillText('OF MAJESTY',256,126);g.font='700 30px Cinzel';g.fillText('1609',256,172);
 g.strokeStyle='rgba(90,58,26,.55)';g.lineWidth=3;for(let i=0;i<10;i++){g.beginPath();g.moveTo(60,220+i*30);g.lineTo(452-((i*37)%60),220+i*30);g.stroke();}
 g.fillStyle='#5a3a1a';g.font='italic 700 30px Cinzel';g.fillText('freedom of religion',256,560);})();
function sLetter(t){useTex('letter',LET);const k=ease(ss(0,4.2,t));const E=[lerp(-.9,-.3,k),lerp(1.9,1.55,k),lerp(1.4,1.0,k)],TG=[0,.8,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[.6,1.8,.6],plR:5,shadow:{c:[0,0,0],r:2},dof:[Math.hypot(...sub(E,TG)),.6]}));
 draw(BOX,{p:[0,-.5,0],s:[10,1,10],c:[.5,.36,.24],pat:2,patS:1.5});draw(BOX,{p:[0,.38,0],s:[1.8,.76,1.2],c:[.42,.26,.15],pat:2,patS:2});
 draw(QUAD,{p:[0,.771,0],r:[-Math.PI/2,0,.08],s:[.52,.65,1],c:[.8,.77,.7],tex:3,u:1});
 const sl=ss(.8,1.4,t);draw(CYL,{p:[.12,.775+(1-sl)*.25,.26],s:[.07*Math.max(sl,.01)+.0,.012,.07*Math.max(sl,.01)],c:[.75,.12,.1],gold:sl>.9?.5:0});
 draw(CYL,{p:[.7,.77,-.3],s:[.06,.1,.06],c:[.2,.2,.22]});lineC(xf([0,0,0]),[.7,.85,-.3],[.55,1.15,-.45],.008,[.95,.95,.9]);
 draw(CYL,{p:[-.6,.77,-.3],s:[.06,.18,.06],c:[.95,.92,.82]});draw(SPH,{p:[-.6,1.0,-.3],s:[.025,.05,.025],c:[1,.8,.4],u:1,noInk:1});}
// 7. churches closed
function church(P,doorA){draw(BOX,{P,p:[0,3,0],s:[6,6,8],c:[.92,.88,.8],pat:6});draw(BOX,{P,p:[0,7.2,0],r:[0,0,0],s:[.1,.1,.1],c:ROOF});
 for(const sd of[-1,1])draw(BOX,{P,p:[sd*1.6,7.4,0],r:[0,0,sd*-.75],s:[4.4,.25,8.4],c:ROOF,pat:4});draw(BOX,{P,p:[0,9,4.2],s:[1.6,6,1.6],c:[.92,.88,.8],pat:6});draw(CONE,{P,p:[0,12,4.2],s:[1.2,3.5,1.2],c:[.2,.24,.22]});
 draw(BOX,{P,p:[0,1.4,4.02],s:[2.2,2.8,.05],c:[.12,.1,.08],noInk:1});
 for(const sd of[-1,1]){const H=cxf(P,xf([sd*1.1,1.4,4.05],[0,sd*doorA,0]));draw(BOX,{P:H,p:[-sd*.55,0,0],s:[1.1,2.8,.12],c:[.45,.28,.15],pat:2,patS:3});}}
function sChurch(t){const k=ease(ss(0,2.5,t));const E=[lerp(8,6,k),lerp(3.2,3.0,k),lerp(25,21,k)],TG=[0,4.6,2];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,3],r:10}}));flat();
 const dA=lerp(1.3,0,ease(ss(.2,1.0,t)));church(xf([0,0,0]),dA);
 // the guard nails a plank across the closed doors
 const pl=ss(1.0,1.5,t);if(pl>0)draw(BOX,{p:[0,1.6+(1-pl)*.8,4.18],r:[0,0,.25],s:[2.8,.25,.08],c:[.6,.45,.28]});
 person(xf([1.6,0,4.8],[0,-2.3,0]),{coat:[.6,.12,.12],pants:[.2,.2,.24],hat:'flat',hatc:[.15,.12,.1],seed:3,armR:[-1.6-Math.max(0,Math.sin(t*12))*.4*ss(1.4,1.6,t),0,.3],elbowR:.4});
 for(let i=0;i<5;i++)townsman(xf([-3+i*1.4,0,8+(i%2)*.8],[0,Math.PI+(i-2)*.15,0]),i,{worry:1});
 for(let i=0;i<4;i++)tree(xf([-9+i*6+(i>1?6:0),0,-4]),1.2);}
// 8. museum plinth: Ferdinand
function gallery(){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.5,.4,.3],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:[.36,.18,.18],pat:6});
 for(let i=0;i<4;i++){const x=-3+i*2;draw(CYL,{p:[x,0,2.4],s:[.06,.9,.06],c:[.75,.6,.25],g:.8});draw(SPH,{p:[x,.95,2.4],s:[.09,.09,.09],c:[.85,.68,.28],g:.8});}
 for(let i=0;i<3;i++)lineC(xf([0,0,0]),[-3+i*2,.85,2.4],[-1+i*2,.85,2.4],.03,[.2,.2,.5]);}
function sFerd(t){const a=-.8+t*.3;const R=lerp(6.2,5.4,ease(ss(0,3.5,t)));const E=[Math.sin(a)*R,lerp(2.4,2.1,ss(0,3.5,t)),Math.cos(a)*R],TG=[0,1.8,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,4.5,2.5],plC:[1,.9,.75],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));gallery();
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 king(cxf(xf([0,1.08,0],[0,-t*.25,0]),xf([0,0,0]),{gold:.55}),{armL:[-.3,0,-.15],elbowL:1.2});}
// 9. 23 May 1618: nobles storm up to the castle
function sStorm(t){const k=ease(ss(0,4.2,t));const E=[lerp(-2,-1,k),lerp(2.6,3.0,k),lerp(21,13,k)],TG=[0,2.2,0];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,4],r:16}}));flat([.66,.62,.56],6);
 castle({});draw(BOX,{p:[0,1.6,.1],s:[2.6,3.2,.3],c:[.3,.2,.12],pat:2,patS:2});draw(BOX,{p:[0,3.4,.2],s:[3.2,.4,.4],c:STONE});
 for(let i=0;i<12;i++){const row=Math.floor(i/3),col=i%3;const z=lerp(14,3.2,ss(0,4.2,t))+row*1.3,x=(col-1)*1.0+Math.sin(row)*.3;noble(xf([x,0,z],[0,Math.PI,0]),i,{walk:1,phase:t*7+i,armR:i==1?[-2.4,0,.3]:undefined,elbowR:i==1?.2:undefined});}}
// 10. the chancellery room: the accusation
function room(){draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.58,.42,.28],pat:2,patS:1.3});draw(BOX,{p:[0,2.5,-3],s:[12,5,.25],c:[.9,.86,.78],pat:6});
 for(const sd of[-1,1])draw(BOX,{p:[sd*5,2.5,0],s:[.25,5,12],c:[.9,.86,.78],pat:6});draw(BOX,{p:[0,5.0,0],s:[12,.2,12],c:[.55,.4,.26],pat:2});
 // the window (open) on the back wall
 draw(BOX,{p:[0,2.2,-2.86],s:[1.3,2.3,.05],c:[.7,.85,1],u:1,noInk:1});draw(BOX,{p:[0,1.0,-2.75],s:[1.6,.15,.4],c:[.95,.93,.88]});for(const sd of[-1,1])draw(BOX,{p:[sd*.85,2.2,-2.78],s:[.2,2.5,.3],c:[.95,.93,.88]});
 draw(BOX,{p:[-2.4,.4,-1.2],s:[2.2,.8,1],c:[.4,.25,.14],pat:2,patS:2});draw(BOX,{p:[-2.4,.81,-1.2],s:[2.3,.04,1.1],c:[.2,.4,.3]});
 for(let i=0;i<3;i++)draw(BOX,{p:[-3.1+i*.7,.82,-1.0],r:[0,i*.4,0],s:[.3,.01,.4],c:[.95,.92,.85],noInk:1});}
function sRoom(t){const sh=t<2.6?0:1;const lt=sh?t-2.6:t;
 if(!sh){const k=ease(ss(0,2.6,lt));const E=[lerp(2.6,2.2,k),lerp(2.0,1.9,k),lerp(5.2,4.5,k)],TG=[-.4,1.4,-1];env(IN({eye:E,tgt:TG,fov:44,plP:[0,3.8,0],plR:10,shadow:{c:[0,0,0],r:5}}));}
 else{const k=ease(ss(0,2.8,lt));const E=[lerp(-1.4,-1.0,k),lerp(1.75,1.7,k),lerp(2.2,1.7,k)],TG=[-.6,1.5,-1.2];env(IN({eye:E,tgt:TG,fov:40,plP:[0,3.8,0],plR:10,shadow:{c:[0,0,0],r:4},dof:[Math.hypot(...sub(E,TG)),1.2]}));}
 room();official(xf([-1.2,0,-1.6],[0,.5,0]),0,{worry:1},);official(xf([.2,0,-1.9],[0,-.2,0]),1,{worry:1});
 for(let i=0;i<5;i++){const x=-1.8+i*.95,z=1.4+(i%2)*.6;noble(xf([x,0,z],[0,Math.PI+(x*.12),0]),i,{armR:i%2?[-1.5,0,.2]:undefined,elbowR:.1,head:[.05,0,0]});}}
// 11. they push them out of the window (outside view)
function sPush(t){const k=ease(ss(0,3.2,t));const E=[lerp(4.5,3.6,k),WY+lerp(-2.5,-1.8,k),lerp(11,9,k)],TG=[0,WY-.6,0];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,WY,0],r:8}}));castleScene();
 // nobles' arms + the governor tipping out over the sill
 for(let i=0;i<2;i++){const d=t-(.9+i*.9);if(d<0){if(i==0)official(xf([0,WY-1.32,.35]),0,{worry:1,mouthO:1,armL:[-2.6,0,-.5],armR:[-2.6,0,.5],elbowL:.3,elbowR:.3});continue;}
  const y=WY-1.32-4.9*d*d,z=.35+d*1.4;if(y<WY-14)continue;faller(xf([(i-.5)*.5,y,z]),i,d*3.2+i*.5);}
 noble(xf([.35,WY-1.32,.12]),1,{armR:[-1.6,0,.1],armL:[-1.6,0,-.1],elbowR:.1,elbowL:.1});}
// 12. the secretary goes next
function sFab(t){const k=ease(ss(0,2.6,t));const E=[lerp(-5,-4,k),WY+lerp(-4,-3,k),lerp(10,8,k)],TG=[0,WY-1.5,0];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,WY,0],r:10}}));castleScene();
 const d=t-.5;if(d<0)official(xf([0,WY-1.32,.35]),2,{worry:1,mouthO:1});else{const y=WY-1.32-4.9*d*d;if(y>WY-16)faller(cxf(xf([0,y,.35+d*1.4]),xf([0,0,0]),{gold:.5}),2,d*3);}}
// 13. all three survived: they sit up in the heap
function sLand(t){const k=ease(ss(0,2.6,t));const E=[lerp(3.4,2.8,k),lerp(2.4,2.0,k),lerp(7.6,6.4,k)],TG=[0,.9,2.2];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,2],r:6}}));castleScene();
 for(let i=0;i<3;i++){const up=ss(.3+i*.35,1.2+i*.35,t);official(xf([(i-1)*1.2,.55+up*.25,2.6+(i%2)*.3],[0,(i-1)*.4,0]),i,{sit:1,lean:-.6*(1-up),worry:1,head:[0,Math.sin(t*3+i)*.3,0]});}
 for(let i=0;i<6;i++){const a=t*4+i;spark([Math.cos(a)*.35-1.2+(i%3)*1.2,2.25+Math.sin(a*2)*.05,2.6+Math.sin(a)*.35],.04);}}
function spark(p,s){draw(SPHL,{p,s:[s,s,s],c:[1,.9,.4],u:1,noShadow:1,noInk:1,id:0});}
// 14. the Catholic story: angels
function sAngels(t){const k=ease(ss(0,2.3,t));const E=[lerp(2.6,2.2,k),WY-8+lerp(1,-1,k),lerp(7.5,6.5,k)],TG=[0,WY-8-t*1.0,1.2];env(D({eye:E,tgt:TG,fov:44,bloom:1,shadow:false}));castleScene();
 const y=WY-8.5-t*1.0;official(cxf(xf([0,y,1.2],[0,0,-.12]),xf([0,0,0]),{gold:.5}),0,{armL:[-1.2,0,-.5],armR:[-1.2,0,.5],head:[-.2,0,0]});
 for(const sd of[-1,1]){const fl=Math.sin(t*3)*.2;const W=xf([sd*.9,y+1.4,1.0],[0,0,sd*(.5+fl)]);for(let j=0;j<5;j++)draw(SPH,{P:W,p:[sd*j*.18,-j*.1,0],s:[.32-j*.04,.1,.12],c:[1,.97,.88],u:1,a:.85,noInk:1,noShadow:1});}
 draw(CONE,{p:[0,y+6,1.2],s:[1.4,6,1.4],c:[1,.9,.6],u:1,a:.18,noInk:1,noShadow:1});
 for(let i=0;i<10;i++){const ph=(t*.4+i*.1)%1;draw(SPHL,{p:[Math.sin(i*2.3)*1.6,y+2.5-ph*3,1.2+Math.cos(i*1.7)*.8],s:[.08,.02,.04],r:[0,i,ph*3],c:[1,1,1],u:1,noInk:1,noShadow:1,id:0});}}
// 15. the Protestant story: a pile of dung
function sDung(t){const k=ease(ss(0,2.8,t));const E=[lerp(-3.2,-2.6,k),lerp(1.6,1.4,k),lerp(6.2,5.0,k)],TG=[0,.9,2.2];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,2],r:6}}));castleScene({heap:false});
 const sq=1-.18*Math.exp(-Math.max(0,t-.7)*6)*Math.sin(Math.max(0,t-.7)*25);dungHeap(xf([0,0,2.2],[0,0,0],1),1*sq);
 const d=t;const y=Math.max(.9,6-9.8*d*d*.5);official(xf([0,y-.9+(y<=.91?-.25:0),2.4],[0,0,y<=.91?0:d*2]),1,{worry:1,mouthO:1,sit:y<=.91?1:0,armL:[-2.2,0,-.5],armR:[-2.2,0,.5]});
 if(t>.7){const s=ss(.7,1.3,t);for(let i=0;i<10;i++){const a=i/10*6.283;draw(SPH,{p:[Math.cos(a)*s*1.3,1+Math.sin(s*3.1)*.8-.3*s,2.4+Math.sin(a)*s*.9],s:[.09,.07,.09],c:[.38,.28,.16],noShadow:1});}}
 for(let i=0;i<5;i++){const a=t*7+i*1.3;draw(SPHL,{p:[Math.cos(a)*.8,1.6+Math.sin(a*1.7)*.3,2.2+Math.sin(a)*.6],s:[.035,.035,.035],c:[.1,.1,.1],noShadow:1,noInk:1,id:0});}}
// 16. Fabricius rides to Vienna
function sRide(t){const k=ease(ss(0,3,t));const z=t*7;const E=[lerp(-5,-4,k),lerp(2.0,2.4,k),z+lerp(5,3,k)],TG=[0,1.6,z+.5];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,z],r:10}}));flat();
 draw(BOX,{p:[0,.02,40],s:[4,.04,140],c:[.62,.55,.42],pat:7,patS:3,noShadow:1});
 for(let i=0;i<18;i++){const zz=-10+i*7;tree(xf([(i%2?6:-6)+Math.sin(i)*2,0,zz]),1.1,null,i%3?'broad':'pine');}
 const P=xf([.3,0,z],[0,0,0]);horse(P,{walk:1,phase:t*10});official(cxf(cxf(P,xf([0,0,0]),{gold:.5}),xf([0,1.05,.05])),2,{sit:1,lean:.3,armR:[-.9,0,.1],elbowR:.8,armL:[-.9,0,-.1],elbowL:.8});
 for(let i=0;i<8;i++){const ph=(t*1.5+i/8)%1;draw(SPHL,{p:[.3+Math.sin(i*2)*.4,.2+ph*.5,z-1-ph*2],s:[.3*ph+.05,.2*ph+.05,.3*ph+.05],c:[.8,.72,.58],u:1,a:.5*(1-ph),noInk:1,noShadow:1,id:0});}}
// 17. the emperor makes him a noble: "von Hohenfall"
const ARMS=document.createElement('canvas');ARMS.width=512;ARMS.height=640;(()=>{const g=ARMS.getContext('2d');g.fillStyle='rgba(0,0,0,0)';g.clearRect(0,0,512,640);
 g.fillStyle='#1d3a7a';g.beginPath();g.moveTo(60,40);g.lineTo(452,40);g.lineTo(452,330);g.quadraticCurveTo(452,520,256,600);g.quadraticCurveTo(60,520,60,330);g.closePath();g.fill();g.strokeStyle='#f2c14a';g.lineWidth=16;g.stroke();
 // our own simple emblem: a tower window with a downward arrow
 g.fillStyle='#efe3c8';g.fillRect(186,120,140,220);g.fillStyle='#1d3a7a';g.fillRect(226,160,60,80);g.fillStyle='#f2c14a';g.beginPath();g.moveTo(256,270);g.lineTo(256,430);g.lineWidth=22;g.strokeStyle='#f2c14a';g.stroke();
 g.beginPath();g.moveTo(206,400);g.lineTo(256,470);g.lineTo(306,400);g.closePath();g.fill();})();
function sNoble(t){const sh=t<2.6?0:1;const lt=sh?t-2.6:t;
 if(!sh){const k=ease(ss(0,2.6,lt));const E=[lerp(3.0,2.5,k),lerp(1.9,1.7,k),lerp(3.4,2.9,k)],TG=[0,1.1,0];env(IN({eye:E,tgt:TG,fov:44,plP:[0,4,1],plR:12,shadow:{c:[0,0,0],r:4}}));}
 else{const k=ease(ss(0,3.3,lt));const E=[lerp(-.6,-.3,k),lerp(2.6,2.8,k),lerp(5.4,4.6,k)],TG=[0,2.7,-1.8];env(IN({eye:E,tgt:TG,fov:44,plP:[0,4,1],plR:12,shadow:{c:[0,0,0],r:4},bloom:1}));}
 draw(BOX,{p:[0,-.5,0],s:[20,1,20],c:[.72,.62,.5],pat:6,patS:1});draw(BOX,{p:[0,.01,0],s:[2,.02,6],c:[.6,.12,.14],noInk:1});draw(BOX,{p:[0,3,-2.6],s:[12,6,.25],c:[.86,.8,.68],pat:6});
 draw(BOX,{p:[0,.25,-1.5],s:[2.4,.5,1.2],c:[.7,.6,.45]});draw(BOX,{p:[0,1.25,-1.95],s:[1.2,1.7,.25],c:[.65,.15,.15],g:.4});
 king(xf([0,.42,-1.55]),{sit:1,armR:[-1.5+.35*Math.sin(Math.min(lt,2.5)*4)*(sh?0:1),0,.3],elbowR:.1});
 // sword from the emperor's right hand to Fabricius' shoulder
 if(!sh){lineC(xf([0,0,0]),[-.32,1.45,-.95],[-.15,1.4,.1],.02,[.85,.85,.9],{g:.9});}
 official(cxf(xf([0,0,.5],[0,Math.PI,0]),xf([0,0,0]),{gold:.5}),2,{sit:1,lean:.4,head:[.3,0,0]});draw(BOX,{p:[0,.28,.75],s:[.6,.1,.6],c:[.3,.25,.2]});
 if(sh){useTex('arms',ARMS);const s=ease(ss(0,.6,lt));draw(QUAD,{p:[0,3.75,-2.45],s:[1.3*s,1.6*s,1],c:[.85,.85,.85],tex:3,u:1});}}
// 18. but that window started something worse
function sWindow(t){const k=ease(ss(0,3,t));const E=[lerp(3,1.5,k),WY+lerp(-1,0,k),lerp(15,10,k)],TG=[0,WY,0];const dk=ss(.6,2.6,t);
 env(D({eye:E,tgt:TG,fov:44,desat:.5*dk,sky:mix3([.8,.84,.9],[.5,.5,.55],dk),fog:mix3([.82,.88,.95],[.5,.52,.56],dk),skyTop:mix3([.26,.5,.9],[.25,.28,.36],dk),clouds:.4+.5*dk,sunC:mix3([.86,.8,.68],[.5,.5,.52],dk),shadow:{c:[0,WY,0],r:6}}));castleScene({shut:1-ss(.5,1.6,t)*.8});}
// 19. the Thirty Years' War spreads across the map
function sWar(t){const k=ease(ss(0,5,t));const c=mapXZ(lerp(14,11,k),lerp(50,50.5,k));const E=[c[0],lerp(14,24,k),c[1]+lerp(5,9,k)],TG=[c[0],0,c[1]];mapEnv(E,TG);mapBase();
 const pts=[[14.4,50],[11,50.5],[9,49],[13,52.5],[8,51.5],[16,48.5],[10,53],[7,50]];pts.forEach(([lo,la],i)=>{const s=ss(.3+i*.4,1.6+i*.4,t);if(s<=0)return;const p=mapXZ(lo,la);
  draw(CYL,{p:[p[0],.02+i*.001,p[1]],s:[1.6*s,.01,1.6*s],c:[.35,.15,.1],u:1,a:.42,noInk:1,noShadow:1});
  for(let j=0;j<4;j++){const ph=(t*.5+j*.25+i*.13)%1;draw(SPHL,{p:[p[0]+Math.sin(j+i)*.2,ph*2.2+.2,p[1]+Math.cos(j*2+i)*.2],s:[.25+ph*.5,.25+ph*.5,.25+ph*.5],c:[.35,.33,.32],u:1,a:.45*(1-ph),noInk:1,noShadow:1,id:0});}});
 if(t>.8)camPlaque(E,TG,3.4,0,-.28,.3,Math.round(30*ease(ss(1.0,4.6,t))),2,'YEARS OF WAR');}
// 20. ending: the three walk away down the hill
function sEnd(t){const k=ease(ss(0,4,t));const E=[lerp(5,3.5,k),lerp(2.8,2.1,k),lerp(13,10.5,k)+t],TG=[0,1.2,5+t];
 env(D({eye:E,tgt:TG,fov:44,sky:[.95,.8,.66],fog:[.98,.84,.7],skyTop:[.36,.5,.85],sunC:[1,.82,.6],sunD:[.6,.35,.6],bloom:1,shadow:{c:[0,0,6],r:18}}));castleScene();
 for(let i=0;i<3;i++){const z=4+t*1.0+i*.3,x=(i-1)*1.0+t*.2;official(cxf(xf([x,hillHF(x,z),z],[0,.15,0]),xf([0,0,0]),{gold:.45}),i,{walk:1,phase:t*6.5+i*2});}}
// 21. archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 // a tiny window model on the desk
 const P=xf([0,.93,1.2],[0,.5+t*.2,0]);draw(BOX,{P,p:[0,.25,0],s:[.5,.5,.12],c:STONE,pat:6});draw(BOX,{P,p:[0,.28,.05],s:[.2,.28,.04],c:[.1,.08,.07],noInk:1});
 for(const sd of[-1,1])draw(BOX,{P,p:[sd*.14,.28,.1],r:[0,sd*1.2,0],s:[.02,.28,.1],c:[.35,.25,.16]});}
// ---------- timeline ----------
const S=[[0,2.9,sGlobe],[2.9,6.8,sThrow],[6.8,8.5,sWalk],[8.5,12.3,sMap],[12.3,15.95,sTown],[15.95,20.35,sLetter],[20.35,22.85,sChurch],[22.85,26.4,sFerd],[26.4,30.9,sStorm],[30.9,36.3,sRoom],[36.3,39.6,sPush],[39.6,42.6,sFab],[42.6,45.3,sLand],[45.3,47.7,sAngels],[47.7,50.8,sDung],[50.8,53.7,sRide],[53.7,59.6,sNoble],[59.6,62.65,sWindow],[62.65,67.95,sWar],[67.95,72.0,sEnd],[72.0,80.4,sArchive]];
const END=80.4;
const RIB=[[3.0,.0,'23 MAY 1618'],[16.0,-.3,'1609'],[23.0,-.03,'1617'],[26.5,0,'23 MAY 1618'],[62.8,1,'1648']];
function ribbon2(T){const keys=RIB.map(([a,p,l])=>[a,(p+.3)/1.3,l]);ribbon(T,keys,['1609','1648'],ss(2.7,3.2,T)*(1-ss(71.7,72.0,T)));}
function overlays(T,fn,lt){
 badge('PRAGUE','1618',LON,LAT,T,ss(2.6,3.2,T)*(1-ss(71.7,72.0,T)));
 ribbon2(T);
 if(fn===sGlobe)bigText([['1618',120,GOLD]],.3,2.85,T,560);
 seal(1,'THE CAUSE',8.55,T);seal(2,'THE WINDOW',26.45,T);seal(3,'THE STORIES',42.65,T);seal(4,'THE WAR',59.65,T);
 if(fn===sThrow){tag('PRAGUE CASTLE',W/2,420,3.1,4.9,T,{size:38});tag('ABOUT 20 METRES DOWN',W/2,420,5.0,6.75,T,{size:34});}
 if(fn===sWalk)tag('...AND THEY WALK AWAY',W/2,420,6.9,8.45,T,{size:36});
 if(fn===sMap)tag('BOHEMIA = TODAY\'S CZECH REPUBLIC',W/2,420,9.4,12.25,T,{size:28,f:MF});
 if(fn===sTown){tag('PROTESTANT PEOPLE',W/2,420,12.5,14.0,T,{size:36});tag('CATHOLIC HABSBURG RULERS',W/2,420,14.1,15.9,T,{size:32});}
 if(fn===sLetter)tag('A PROMISE: FREEDOM OF RELIGION',W/2,420,17.2,20.3,T,{size:28,f:MF});
 if(fn===sChurch)tag('PROTESTANT CHURCHES CLOSED',W/2,420,20.6,22.8,T,{size:30});
 if(fn===sFerd)museum('FERDINAND II','Strict Catholic king','1578–1637',W/2+40,1060,23.3,26.3,T,'l');
 if(fn===sStorm)tag('PROTESTANT NOBLES MARCH IN',W/2,420,28.2,30.8,T,{size:30});
 if(fn===sRoom){if(lt<2.6)tag('"YOU BROKE THE PROMISE"',W/2,420,31.2,33.4,T,{size:34});else{museum('MARTINIC & SLAVATA','Royal governors','',W/2-40,1040,33.6,36.2,T,'r');}}
 if(fn===sPush)tag('OUT THE WINDOW',W/2,420,37.9,39.5,T,{size:38});
 if(fn===sFab)museum('FABRICIUS','Their secretary','',W/2+60,300+0*0+600,39.9,42.5,T,'l');
 if(fn===sLand)tag('ALL THREE SURVIVED',W/2,420,43.6,45.2,T,{size:38});
 if(fn===sAngels)tag('CATHOLIC STORY: ANGELS',W/2,420,45.5,47.6,T,{size:34});
 if(fn===sDung)tag('PROTESTANT STORY: DUNG',W/2,420,47.9,50.7,T,{size:34});
 if(fn===sRide)tag('PRAGUE → VIENNA',W/2,420,51.1,53.6,T,{size:38});
 if(fn===sNoble){bigText([['VON HOHENFALL',92,GOLD]],56.6,59.5,T,560);if(T>58.1)tag('"OF THE HIGH FALL"',W/2,720,58.1,59.5,T,{size:40});}
 if(fn===sWar)tag("THE THIRTY YEARS' WAR, 1618–1648",W/2,420,63.0,67.9,T,{size:28,f:MF});
 if(fn===sArchive){archiveCard([['THE WINDOW IS STILL THERE'],'The room in Prague Castle where it','happened survives. Visitors can stand','at the same window and look down.'],72.3,T);outro(78.0,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;flFree();cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
